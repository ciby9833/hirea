import { NextResponse } from "next/server";
import { site } from "@/lib/site";

export const runtime = "nodejs";

type Payload = {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  interest?: string;
  message?: string;
  companyWebsite?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max = 2000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  // Honeypot — bots fill hidden fields, people do not.
  if (clean(body.companyWebsite)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 160);
  const message = clean(body.message, 4000);

  if (!name || !message || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Missing or invalid fields" }, { status: 422 });
  }

  const enquiry = {
    name,
    email,
    company: clean(body.company, 160),
    phone: clean(body.phone, 60),
    interest: clean(body.interest, 60),
    message,
    receivedAt: new Date().toISOString(),
  };

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_INBOX ?? site.email;

  // Without a mail provider configured the lead still lands in the server log,
  // so a fresh deployment never silently drops an enquiry.
  if (!apiKey) {
    console.info("[contact] new enquiry (no RESEND_API_KEY configured)", enquiry);
    return NextResponse.json({ ok: true, delivered: false });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM ?? "HGB Website <onboarding@resend.dev>",
        to: [to],
        reply_to: enquiry.email,
        subject: `New enquiry — ${enquiry.name}${enquiry.company ? ` (${enquiry.company})` : ""}`,
        text: [
          `Name: ${enquiry.name}`,
          `Email: ${enquiry.email}`,
          `Company: ${enquiry.company || "—"}`,
          `Phone/WeChat: ${enquiry.phone || "—"}`,
          `Interest: ${enquiry.interest || "—"}`,
          "",
          enquiry.message,
        ].join("\n"),
      }),
    });

    if (!response.ok) {
      console.error("[contact] provider rejected the message", await response.text(), enquiry);
      return NextResponse.json({ error: "Delivery failed" }, { status: 502 });
    }

    return NextResponse.json({ ok: true, delivered: true });
  } catch (error) {
    console.error("[contact] delivery threw", error, enquiry);
    return NextResponse.json({ error: "Delivery failed" }, { status: 502 });
  }
}
