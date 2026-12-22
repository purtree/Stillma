import { NextRequest, NextResponse } from "next/server";
import { localeFromHostname, localeHosts, type Locale } from "./lib/routing";

function publicPath(pathname: string) {
  const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  if (/^\/kanso-suites\/kyselova(?:-5)?$/i.test(path)) return "/kanso-suites/Kyselova";
  return path;
}

function internalPath(pathname: string) {
  return pathname === "/kanso-suites/Kyselova" ? "/kanso-suites/kyselova-5" : pathname;
}

function redirect(request: NextRequest, pathname: string, origin?: string) {
  const destination = request.nextUrl.clone();
  if (origin) {
    const canonical = new URL(origin);
    destination.protocol = canonical.protocol;
    destination.host = canonical.host;
    destination.port = "";
  }
  destination.pathname = pathname;
  return NextResponse.redirect(destination, 308);
}

function route(request: NextRequest, locale: Locale, pathname: string) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-stillma-locale", locale);
  const page = internalPath(pathname);
  const destination = request.nextUrl.clone();
  destination.pathname = locale === "en" ? page : `/${locale}${page === "/" ? "" : page}`;
  if (destination.pathname === request.nextUrl.pathname) {
    return NextResponse.next({ request: { headers: requestHeaders } });
  }
  return NextResponse.rewrite(destination, { request: { headers: requestHeaders } });
}

export function proxy(request: NextRequest) {
  const hostname = request.nextUrl.hostname.toLowerCase();
  const pathname = request.nextUrl.pathname;
  // Public files must be served unchanged on every language domain.
  if (/\.[^/]+$/.test(pathname)) return NextResponse.next();

  const domainLanguage = localeFromHostname(hostname);
  const prefix = pathname.match(/^\/(en|cs|de|ja)(?=\/|$)/);
  const prefixedLanguage = prefix?.[1] as Locale | undefined;
  const unprefixedPath = prefix ? pathname.slice(prefix[0].length) || "/" : pathname;
  const canonicalPath = publicPath(unprefixedPath);

  if (domainLanguage) {
    const locale = prefixedLanguage ?? domainLanguage;
    const origin = localeHosts[locale];
    const canonicalHost = new URL(origin).hostname;
    const localizedPath = locale === "ja" ? "/ja" + (canonicalPath === "/" ? "" : canonicalPath) : canonicalPath;
    if (hostname !== canonicalHost || pathname !== localizedPath) {
      return redirect(request, localizedPath, origin);
    }
    return route(request, locale, canonicalPath);
  }

  // Keep the host, scheme and port on local and Vercel preview URLs.
  const locale = prefixedLanguage ?? "en";
  const previewPath = prefix ? `${prefix[0]}${canonicalPath === "/" ? "" : canonicalPath}` : canonicalPath;
  if (previewPath !== pathname) return redirect(request, previewPath);
  return route(request, locale, canonicalPath);
}

export const config = {
  matcher: ["/((?!_next/|api/|images/|favicon.ico|icon.svg|og-image.jpg|robots.txt|sitemap.xml).*)"],
};
