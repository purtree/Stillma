import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { hostnameFromHeaders, localeFromHostname, localeHosts } from "../lib/routing";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const locale = localeFromHostname(hostnameFromHeaders(await headers()));
  if (!locale) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${localeHosts[locale]}/sitemap.xml`,
  };
}
