export type Locale = "en" | "cs" | "de";
export type PageKind = "home" | "collection" | "property";

export const localeHosts: Record<Locale, string> = {
  en: "https://www.stillma.com",
  cs: "https://www.stillma.cz",
  de: "https://www.stillma.de",
};

export const publicPaths: Record<PageKind, string> = {
  home: "/",
  collection: "/kanso-suites",
  property: "/kanso-suites/Kyselova",
};

export function publicPageUrl(locale: Locale, page: PageKind) {
  return localeHosts[locale] + publicPaths[page];
}

export function sitePaths(locale: Locale, onPublicDomain: boolean): Record<PageKind, string> {
  const prefix = onPublicDomain || locale === "en" ? "" : `/${locale}`;
  return {
    home: prefix || "/",
    collection: prefix + publicPaths.collection,
    property: prefix + publicPaths.property,
  };
}

export function hostnameFromHeaders(requestHeaders: { get(name: string): string | null }) {
  const rawHost = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "";
  return rawHost.split(",")[0].trim().split(":")[0].toLowerCase();
}

export function localeFromHostname(hostname: string): Locale | undefined {
  if (hostname === "www.stillma.cz" || hostname === "stillma.cz") return "cs";
  if (hostname === "www.stillma.de" || hostname === "stillma.de") return "de";
  if (hostname === "www.stillma.com" || hostname === "stillma.com") return "en";
  return undefined;
}

export function localeFromHeaders(requestHeaders: { get(name: string): string | null }): Locale {
  const routedLanguage = requestHeaders.get("x-stillma-locale");
  if (routedLanguage === "cs" || routedLanguage === "de" || routedLanguage === "en") return routedLanguage;
  return localeFromHostname(hostnameFromHeaders(requestHeaders)) ?? "en";
}
