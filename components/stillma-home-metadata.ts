import type { Metadata, Viewport } from "next";
import { localeHosts, publicPageUrl, type Locale } from "../lib/routing";
import { stillmaHomeCopy } from "./stillma-home-copy";

const localeTags: Record<Locale, string> = { cs: "cs_CZ", en: "en_GB", de: "de_DE", ja: "ja_JP" };

export const stillmaHomeViewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#102f40" };

export function stillmaHomeMetadata(locale: Locale): Metadata {
  const title = {
    ja: "STILLMA｜プラハの家族が育てる Kanso Suites と Kanso Way",
    cs: "STILLMA | Rodinná skupina z Prahy – Kanso Suites a Kanso Way",
    en: "STILLMA | A family group from Prague – Kanso Suites and Kanso Way",
    de: "STILLMA | Prager Familiengruppe – Kanso Suites und Kanso Way",
  }[locale];
  const description = stillmaHomeCopy[locale].description;
  const canonical = publicPageUrl(locale, "home");
  const image = `${localeHosts[locale]}/brand/stillma/og-stillma.png`;
  return {
    metadataBase: new URL(localeHosts[locale]),
    title: { absolute: title },
    description,
    alternates: { canonical, languages: { en: publicPageUrl("en", "home"), cs: publicPageUrl("cs", "home"), de: publicPageUrl("de", "home"), ja: publicPageUrl("ja", "home"), "x-default": publicPageUrl("en", "home") } },
    openGraph: { type: "website", siteName: "STILLMA", title, description, url: canonical, locale: localeTags[locale], alternateLocale: Object.values(localeTags).filter(tag => tag !== localeTags[locale]), images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
