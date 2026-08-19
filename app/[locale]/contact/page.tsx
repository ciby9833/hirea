import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact-form";
import { ClockIcon, GlobeIcon, MailIcon, PhoneIcon } from "@/components/icons";
import { PageHeader } from "@/components/sections/page-header";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { JsonLd, breadcrumbSchema, buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return buildMetadata({
    locale,
    path: "contact",
    title: dict.meta.contact.title,
    description: dict.meta.contact.description,
  });
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const dict = getDictionary(typedLocale);

  const details = [
    {
      icon: MailIcon,
      label: dict.contact.emailLabel,
      value: site.email,
      href: `mailto:${site.email}`,
      note: null as string | null,
    },
    {
      icon: PhoneIcon,
      label: dict.contact.phoneLabel,
      value: site.phoneDisplay,
      href: `tel:${site.phone}`,
      note: dict.contact.phoneNote,
    },
    {
      icon: ClockIcon,
      label: dict.contact.hoursLabel,
      value: dict.contact.hoursValue,
      href: null,
      note: null,
    },
    {
      icon: GlobeIcon,
      label: dict.contact.languagesLabel,
      value: dict.contact.languagesValue,
      href: null,
      note: null,
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow={dict.contact.eyebrow}
        title={dict.contact.title}
        subtitle={dict.contact.subtitle}
        locale={typedLocale}
        crumbs={[
          { name: dict.nav.home, path: "" },
          { name: dict.nav.contact, path: "contact" },
        ]}
      />

      <section className="bg-page py-16 sm:py-24">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <div data-reveal="">
              <div className="rounded-3xl border border-ink-100 bg-page-tint p-8">
                <h2 className="font-display text-lg font-bold text-ink-900">
                  {dict.contact.infoTitle}
                </h2>

                <div className="mt-6 flex items-center gap-4 rounded-2xl bg-white p-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-brand-800 font-display text-lg font-bold text-white">
                    {dict.contact.contactName.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-display text-base font-bold text-ink-900">
                      {dict.contact.contactName}
                    </span>
                    <span className="block text-xs text-ink-500">{dict.contact.contactRole}</span>
                  </span>
                </div>

                <ul className="mt-6 space-y-5">
                  {details.map((detail) => {
                    const Icon = detail.icon;
                    return (
                      <li key={detail.label} className="flex gap-4">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600">
                          <Icon className="h-4.5 w-4.5" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-400">
                            {detail.label}
                          </span>
                          {detail.href ? (
                            <a
                              href={detail.href}
                              className="mt-1 block break-words text-sm font-semibold text-ink-800 transition hover:text-brand-700"
                            >
                              {detail.value}
                            </a>
                          ) : (
                            <span className="mt-1 block break-words text-sm font-semibold text-ink-800">
                              {detail.value}
                            </span>
                          )}
                          {detail.note && (
                            <span className="mt-0.5 block text-xs text-ink-400">{detail.note}</span>
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div data-reveal="" style={{ ["--reveal-delay" as string]: "100ms" }}>
              <ContactForm dict={dict} email={site.email} />
            </div>
          </div>
        </div>
      </section>

      <JsonLd
        data={breadcrumbSchema(typedLocale, [
          { name: dict.nav.home, path: "" },
          { name: dict.nav.contact, path: "contact" },
        ])}
      />
    </>
  );
}
