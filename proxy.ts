import { NextRequest, NextResponse } from "next/server";

type Locale = "en" | "cs" | "de";

const domainLocale: Record<string, Locale> = {
  "www.stillma.com": "en",
  "stillma.com": "en",
  "www.stillma.cz": "cs",
  "stillma.cz": "cs",
  "www.stillma.de": "de",
  "stillma.de": "de",
};

const localeDomain: Record<Locale, string> = {
  en: "www.stillma.com",
  cs: "www.stillma.cz",
  de: "www.stillma.de",
};

function stripLocale(pathname: string, locale: Locale) {
  return pathname.slice(locale.length + 1) || "/";
}

function routePath(pathname: string) {
  const lower = pathname.toLowerCase();
  if (lower === "/kanso-suites/kyselova" || lower === "/kanso-suites/kyselova-5") {
    return "/kanso-suites/Kyselova";
  }
  return pathname;
}

function internalPath(pathname: string) {
  const lower = pathname.toLowerCase();
  if (lower === "/kanso-suites/kyselova") return "/kanso-suites/kyselova-5";
  return pathname;
}

function redirectTo(request: NextRequest, host: string, pathname: string) {
  const destination = request.nextUrl.clone();
  destination.protocol = "https:";
  destination.hostname = host;
  destination.port = "";
  destination.pathname = pathname;
  return NextResponse.redirect(destination, 308);
}

function rewriteWithLocale(request: NextRequest, locale: Locale, pathname: string) {
  const destination = request.nextUrl.clone();
  destination.pathname = pathname;
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-stillma-locale", locale);
  return NextResponse.rewrite(destination, { request: { headers: requestHeaders } });
}

function rewriteToLocale(request: NextRequest, locale: "cs" | "de", pathname: string) {
  const path = internalPath(pathname);
  return rewriteWithLocale(request, locale, `/${locale}${path === "/" ? "" : path}`);
}

export function proxy(request: NextRequest) {
  const hostname = request.nextUrl.hostname.toLowerCase();
  const pathname = request.nextUrl.pathname;
  const locale = domainLocale[hostname];

  if (!locale) {
    if (pathname === "/en" || pathname.startsWith("/en/")) {
      return rewriteWithLocale(request, "en", internalPath(routePath(stripLocale(pathname, "en"))));
    }

    for (const language of ["cs", "de"] as const) {
      if (pathname === `/${language}` || pathname.startsWith(`/${language}/`)) {
        const childPath = routePath(stripLocale(pathname, language));
        const normalized = internalPath(childPath);
        return rewriteWithLocale(request, language, `/${language}${normalized === "/" ? "" : normalized}`);
      }
    }

    const canonical = routePath(pathname);
    if (canonical !== pathname) return redirectTo(request, hostname, canonical);
    const normalized = internalPath(pathname);
    if (normalized !== pathname) {
      return rewriteWithLocale(request, "en", normalized);
    }
    return NextResponse.next();
  }

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return redirectTo(request, localeDomain.en, routePath(stripLocale(pathname, "en")));
  }

  // Country-language prefixes are never exposed in public URLs.
  if (pathname === "/cs" || pathname.startsWith("/cs/")) {
    if (locale !== "cs") return redirectTo(request, localeDomain.cs, routePath(stripLocale(pathname, "cs")));
    return redirectTo(request, localeDomain.cs, routePath(stripLocale(pathname, "cs")));
  }
  if (pathname === "/de" || pathname.startsWith("/de/")) {
    if (locale !== "de") return redirectTo(request, localeDomain.de, routePath(stripLocale(pathname, "de")));
    return redirectTo(request, localeDomain.de, routePath(stripLocale(pathname, "de")));
  }

  const canonical = routePath(pathname);
  if (canonical !== pathname) {
    return redirectTo(request, localeDomain[locale], canonical);
  }

  // The memorable public property URL maps to the existing internal route.
  if (locale === "cs" || locale === "de") {
    return rewriteToLocale(request, locale, pathname);
  }
  const normalized = internalPath(pathname);
  if (normalized !== pathname) {
    const destination = request.nextUrl.clone();
    destination.pathname = normalized;
    return NextResponse.rewrite(destination);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/|api/|images/|favicon.ico|icon.svg|robots.txt|sitemap.xml).*)"],
};
