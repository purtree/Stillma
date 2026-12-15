import type { Metadata } from "next";
import { localeHosts, publicPageUrl, type Locale, type PageKind } from "../lib/routing";

type Page = "kanso" | "property";
const copy = {
  kanso: {
    cs: {title: "Kanso Suites – pronájem zařízeného bytu v Praze | STILLMA", description: "Zařízené bydlení v Praze na měsíc i déle. Seznamte se s Kanso Suites a prohlédněte si byt 3+1 s pracovnou, balkonem a infrasaunou v Kobylisích."},
    en: {title: "Kanso Suites – furnished apartment for rent in Prague | STILLMA", description: "Rent a furnished home in Prague for a month or longer. Discover Kanso Suites and explore our apartment with a private study, balcony and infrared sauna."},
    de: {title: "Kanso Suites – möblierte Wohnung in Prag mieten | STILLMA", description: "Wohnen in Prag ab einem Monat. Entdecken Sie Kanso Suites und unsere möblierte Wohnung in Kobylisy mit Arbeitszimmer, Balkon und eigener Infrarotsauna."},
  },
  property: {
    cs: {title: "Kyselova 5 – pronájem bytu 3+1 v Praze 8 | Kanso Suites", description: "Zařízený byt 3+1, 65 m² u metra Ládví. Samostatná pracovna, balkon a vlastní infrasauna. Od 39 990 Kč měsíčně včetně služeb. Nájem od jednoho měsíce."},
    en: {title: "Kyselova 5 – furnished 65 m² apartment in Prague 8 | Kanso Suites", description: "Rent a furnished 65 m² apartment near Ládví metro with a separate study, balcony and private infrared sauna. From CZK 39,990 per month including service charges."},
    de: {title: "Kyselova 5 – möblierte 3-Zimmer-Wohnung in Prag 8 | Kanso Suites", description: "65 m² nahe der Metrostation Ládví mit Arbeitszimmer, Balkon und eigener Infrarotsauna. Ab 39.990 CZK monatlich inklusive Nebenkosten. Mietdauer ab einem Monat."}
  }
};

const localeTag: Record<Locale, string> = { en: "en_GB", cs: "cs_CZ", de: "de_DE" };
const imageAlt: Record<Locale, string> = {
  en: "Living room at Kyselova 5, Kanso Suites, Prague 8",
  cs: "Obývací pokoj bytu Kyselova 5, Kanso Suites, Praha 8",
  de: "Wohnzimmer in Kyselova 5, Kanso Suites, Prag 8",
};

export function buildPageMetadata(locale: Locale, page: Page): Metadata {
  const current = copy[page][locale];
  const kind: PageKind = page === "kanso" ? "collection" : page;
  const canonical = publicPageUrl(locale, kind);
  const image = localeHosts[locale] + "/images/living-room.webp";
  const languages = {
    en: publicPageUrl("en", kind),
    cs: publicPageUrl("cs", kind),
    de: publicPageUrl("de", kind),
    "x-default": publicPageUrl("en", kind),
  };

  return {
    title: { absolute: current.title },
    description: current.description,
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      siteName: "STILLMA",
      title: current.title,
      description: current.description,
      url: canonical,
      locale: localeTag[locale],
      alternateLocale: Object.values(localeTag).filter((tag) => tag !== localeTag[locale]),
      images: [{
        url: image,
        alt: imageAlt[locale],
      }],
    },
    twitter: {
      card: "summary_large_image",
      title: current.title,
      description: current.description,
      images: [image],
    },
  };
}
