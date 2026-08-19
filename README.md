# Hirea Group Bhuana (HGB) — Website

Multilingual marketing site for HGB, a one-stop human resources and corporate
compliance consultancy for the Indonesian market.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript** and
**Tailwind CSS v4**. No UI framework, no runtime CSS-in-JS — everything is
statically rendered.

## Getting started

```bash
npm install
npm run dev
```

## Internationalisation

Four locales, English is the fallback for everything else:

| Locale | Code | URL prefix | `<html lang>` | hreflang |
| ------ | ---- | ---------- | ------------- | -------- |
| English | `en` | `/en` | `en` | `en` |
| Bahasa Indonesia | `id` | `/id` | `id` | `id` |
| 简体中文 | `zh` | `/zh` | `zh-Hans` | `zh-Hans` |
| Tiếng Việt | `vi` | `/vi` | `vi` | `vi` |

**Detection order** (`proxy.ts`):

1. An explicit locale already in the URL — remembered in the `hgb_locale` cookie.
2. The `hgb_locale` cookie from a previous visit.
3. The browser's `Accept-Language` header, q-weights honoured. `zh-CN`, `zh-TW`,
   `zh-Hans` etc. all resolve to `zh`; the legacy `in` code resolves to `id`.
4. **English**, for any environment we do not support.

Every locale is prefixed, including English, so each page has exactly one
canonical URL per language and a complete set of `hreflang` alternates.

### Editing copy

All text lives in `i18n/locales/{en,id,zh,vi}.ts`. `en.ts` is the source of
truth: its shape is exported as the `Dictionary` type, so the other three files
fail type-checking if a key is missing or misspelled. Run `npx tsc --noEmit`
after editing.

Adding a locale: add the code to `i18n/config.ts`, create the dictionary file,
register it in `i18n/dictionaries.ts`. Routing, the sitemap, hreflang tags and
the language switcher all follow automatically.

## SEO

- Per-locale `<title>`, description and keywords, with a brand title template.
- Canonical URL and full `hreflang` set (including `x-default` → English) on
  every page.
- JSON-LD: `ProfessionalService`, `WebSite`, `Service` (per service page),
  `FAQPage` and `BreadcrumbList`.
- `sitemap.xml` — 44 URLs with `xhtml:link` alternates; `robots.txt`.
- Open Graph image generated at build from `app/[locale]/opengraph-image.tsx`.
- Every page is statically prerendered (SSG); FAQ answers ship in the HTML
  inside `<details>`, so they are crawlable without JavaScript.

## Environment variables

| Variable | Required | Purpose |
| -------- | -------- | ------- |
| `NEXT_PUBLIC_SITE_URL` | **Yes, in production** | Absolute base for canonical, hreflang, OG and sitemap URLs. Defaults to `https://hireagroupbhuana.com`. |
| `RESEND_API_KEY` | No | Enables contact-form email delivery via Resend. |
| `CONTACT_INBOX` | No | Where enquiries are sent. Defaults to the address in `lib/site.ts`. |
| `CONTACT_FROM` | No | Verified sender address for Resend. |

**Contact form:** `POST /api/contact` validates the payload and screens a
honeypot field. With `RESEND_API_KEY` set it sends the enquiry by email. Without
it, the enquiry is written to the server log and the form still confirms to the
visitor — so a fresh deployment never silently drops a lead, but **email
delivery must be configured before launch**.

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for pushing to GitHub and running the site in
production behind Nginx with PM2. `scripts/deploy.sh` performs a server-side
update (pull → install → build → zero-downtime reload).

## Business details

Company name, contact address, phone/WeChat and the service list live in
`lib/site.ts`. Changing `serviceSlugs` there updates the navigation menu, the
services grid, the footer, the sitemap and the service detail routes together.
