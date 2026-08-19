import { NextRequest, NextResponse } from "next/server";
import {
  LOCALE_COOKIE,
  isLocale,
  locales,
  localeFromAcceptLanguage,
  resolveLocale,
} from "./i18n/config";

const PUBLIC_FILE = /\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|txt|xml|webmanifest|json|woff2?)$/i;

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/sitemap.xml" ||
    pathname === "/robots.txt" ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const segments = pathname.split("/");
  const maybeLocale = segments[1];

  // Already on a localised URL — remember the choice so the next visit is instant.
  if (isLocale(maybeLocale)) {
    const response = NextResponse.next();
    if (request.cookies.get(LOCALE_COOKIE)?.value !== maybeLocale) {
      response.cookies.set(LOCALE_COOKIE, maybeLocale, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
      });
    }
    return response;
  }

  // An explicit choice from a previous visit always wins over the browser setting.
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale =
    (cookieLocale && resolveLocale(cookieLocale)) ??
    localeFromAcceptLanguage(request.headers.get("accept-language"));

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    // Everything except Next internals, the API and files with an extension.
    "/((?!_next/static|_next/image|api|favicon.ico|.*\\..*).*)",
  ],
};

export const supportedLocales = locales;
