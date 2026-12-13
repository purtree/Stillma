import type { Metadata } from "next";
import { localeHosts, publicPageUrl, type Locale, type PageKind } from "../lib/routing";

type Page = "home" | "kanso" | "property";

const copy: Record<Page, Record<Locale, { title: string; description: string }>> = {
  home: {
    en: {
      title: "STILLMA — Experience less. Live more.",
      description: "STILLMA brings together projects with roots in 2001. Meet Kanso Suites: furnished apartments in Prague for a month or longer.",
    },
    cs: {
      title: "STILLMA — Experience less. Live more.",
      description: "STILLMA spojuje značky a projekty s kořeny v roce 2001. Poznejte Kanso Suites: zařízené apartmány v Praze na měsíc i déle.",
    },
    de: {
      title: "STILLMA — Experience less. Live more.",
      description: "STILLMA verbindet Marken und Projekte mit Wurzeln im Jahr 2001. Entdecken Sie Kanso Suites: möblierte Apartments in Prag ab einem Monat.",
    },
  },
  kanso: {
    en: {
      title: "Kanso Suites — furnished apartments in Prague | STILLMA",
      description: "Stay a month or longer with Kanso Suites. Explore Kyselova 5: a furnished 65 m² apartment in Prague 8 with a balcony, workspace and infrared sauna.",
    },
    cs: {
      title: "Kanso Suites — zařízené apartmány v Praze | STILLMA",
      description: "Bydlení v Praze na měsíc i déle. Prohlédněte si Kyselovu 5: zařízený apartmán 3+1, 65 m², s balkonem, pracovnou a vlastní infrasaunou.",
    },
    de: {
      title: "Kanso Suites — möblierte Apartments in Prag | STILLMA",
      description: "Wohnen in Prag ab einem Monat. Entdecken Sie Kyselova 5: ein möbliertes 65-m²-Apartment mit Balkon, Arbeitszimmer und privater Infrarotsauna.",
    },
  },
  property: {
    en: {
      title: "Kyselova 5 — furnished 65 m² apartment in Prague 8 | Kanso Suites",
      description: "Furnished 65 m² apartment with a separate kitchen, workspace, balcony and private infrared sauna. From CZK 39,990 a month including services. Minimum one month.",
    },
    cs: {
      title: "Kyselova 5 — zařízený apartmán 3+1 v Praze 8 | Kanso Suites",
      description: "Zařízený apartmán 3+1, 65 m², s balkonem, pracovnou a vlastní infrasaunou. Praha 8, blízko metra. Od 39 990 Kč měsíčně včetně služeb, na měsíc i déle.",
    },
    de: {
      title: "Kyselova 5 — möbliertes Apartment in Prag 8 | Kanso Suites",
      description: "65 m² mit separater Küche, Arbeitszimmer, Balkon und privater Infrarotsauna. Ab 39.990 CZK monatlich inklusive Nebenkosten. Mindestmietdauer: ein Monat.",
    },
  },
};

const localeTag: Record<Locale, string> = { en: "en_GB", cs: "cs_CZ", de: "de_DE" };
const imageAlt: Record<Locale, string> = {
  en: "Living room at Kyselova 5, Kanso Suites, Prague 8",
  cs: "Obývací pokoj apartmánu Kyselova 5, Kanso Suites, Praha 8",
  de: "Wohnzimmer in Kyselova 5, Kanso Suites, Prag 8",
};

export function buildPageMetadata(locale: Locale, page: Page): Metadata {
  const current = copy[page][locale];
  const kind: PageKind = page === "kanso" ? "collection" : page;
  const canonical = publicPageUrl(locale, kind);
  const image = localeHosts[locale] + (page === "home" ? "/og-image.jpg" : "/images/living-room.webp");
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
        alt: page === "home" ? "STILLMA — Experience less. Live more." : imageAlt[locale],
        ...(page === "home" ? { width: 1200, height: 630 } : {}),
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
