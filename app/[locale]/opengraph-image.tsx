import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — Indonesia HR, EOR and compliance services`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Latin-only on purpose: the OG renderer ships a Latin font, so localised
 * headlines would fall back to blank glyphs in Chinese and would look broken.
 */
export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0a234d 0%, #0a4fbe 55%, #0b63e5 100%)",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 22,
              background: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 800,
              color: "#0a4fbe",
            }}
          >
            H
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 34, fontWeight: 800, letterSpacing: -0.5 }}>HIREA</span>
            <span style={{ fontSize: 18, color: "#bfdbfe", letterSpacing: 3 }}>GROUP BHUANA</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <span style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.12, letterSpacing: -1.5 }}>
            Build your team in Indonesia,
            <br />
            without the guesswork.
          </span>
          <span style={{ fontSize: 27, color: "#bfdbfe", lineHeight: 1.4 }}>
            EOR · HR outsourcing · Recruitment · PT PMA setup · Visas · Tax compliance
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 22 }}>
          <span style={{ width: 56, height: 5, background: "#f4801f", borderRadius: 999 }} />
          <span style={{ color: "#dbeafe" }}>{site.email}</span>
        </div>
      </div>
    ),
    size,
  );
}
