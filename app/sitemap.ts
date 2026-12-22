import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { hostnameFromHeaders, localeFromHostname, publicPageUrl, type Locale, type PageKind } from "../lib/routing";

const pages: { page: PageKind; priority: number }[] = [
  { page: "home", priority: 1 },
  { page: "collection", priority: 0.8 },
  { page: "property", priority: 0.9 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const domain = localeFromHostname(hostnameFromHeaders(await headers())) ?? "en";
  const locales: Locale[] = domain === "en" ? ["en", "ja"] : [domain];
  return locales.flatMap(locale => pages.map(({ page, priority }) => ({
    url: publicPageUrl(locale, page),
    lastModified: "2026-12-22",
    changeFrequency: "monthly",
    priority,
    alternates: {
      languages: {
        en: publicPageUrl("en", page),
        cs: publicPageUrl("cs", page),
        de: publicPageUrl("de", page),
        ja: publicPageUrl("ja", page),
        "x-default": publicPageUrl("en", page),
      },
    },
  })));
}
