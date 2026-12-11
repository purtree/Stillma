import type { Metadata } from "next";

type Locale = "en" | "cs" | "de";
type Page = "home" | "kanso" | "property";

const origin: Record<Locale, string> = {
  en: "https://www.stillma.com",
  cs: "https://www.stillma.cz",
  de: "https://www.stillma.de",
};

const path: Record<Page, string> = {
  home: "/",
  kanso: "/kanso-suites",
  property: "/kanso-suites/Kyselova",
};

const copy: Record<Page, Record<Locale, { title: string; description: string; image: string }>> = {
  home: {
    en: {
      title: "STILLMA — Experience less. Live more.",
      description: "A group of ventures and brands with roots dating back to 2001, guided by circular economy, sustainability and purposeful simplicity.",
      image: "/og-image.jpg",
    },
    cs: {
      title: "STILLMA — Experience less. Live more.",
      description: "Skupina podniků, značek a projektů s kořeny v roce 2001. Cirkulární ekonomika, udržitelnost a promyšlená jednoduchost.",
      image: "/og-image.jpg",
    },
    de: {
      title: "STILLMA — Experience less. Live more.",
      description: "Eine Gruppe von Unternehmen, Marken und Projekten mit Wurzeln im Jahr 2001. Kreislaufwirtschaft, Nachhaltigkeit und bewusste Einfachheit.",
      image: "/og-image.jpg",
    },
  },
  kanso: {
    en: {
      title: "Kanso Suites — furnished monthly apartments in Prague — STILLMA",
      description: "A STILLMA brand inspired by the Japanese principle of kanso: simplicity without excess. Fully furnished apartments for monthly and longer stays in Prague.",
      image: "/images/living-room.webp",
    },
    cs: {
      title: "Kanso Suites — promyšlené bydlení v Praze — STILLMA",
      description: "Značka skupiny STILLMA inspirovaná japonským principem kanso — jednoduchostí bez přebytků. Zařízené apartmány pro měsíční a delší pobyty v Praze.",
      image: "/images/living-room.webp",
    },
    de: {
      title: "Kanso Suites — möblierte Apartments in Prag — STILLMA",
      description: "Eine Marke von STILLMA, inspiriert vom japanischen Prinzip Kanso: Einfachheit ohne Überfluss. Möblierte Apartments für monatliche und längere Aufenthalte in Prag.",
      image: "/images/living-room.webp",
    },
  },
  property: {
    en: {
      title: "Kyselova 5 — 65 m² furnished 3+1 apartment in Prague 8 — STILLMA",
      description: "Fully furnished 65 m², 3+1 apartment with a balcony and private infrared sauna, close to the metro in Prague 8. From CZK 39,990 per month including services. Minimum stay one month.",
      image: "/images/living-room.webp",
    },
    cs: {
      title: "Kyselova 5 — apartmán 3+1, 65 m², Praha 8 — STILLMA",
      description: "Kompletně zařízený apartmán 3+1 o rozloze 65 m² s balkonem a vlastní infrasaunou, blízko metra v Praze 8. Od 39 990 Kč měsíčně včetně služeb. Minimální doba nájmu jeden měsíc.",
      image: "/images/living-room.webp",
    },
    de: {
      title: "Kyselova 5 — 65 m² Apartment mit 3+1-Grundriss in Prag 8 — STILLMA",
      description: "Voll möbliertes 65 m² großes Apartment mit 3+1-Grundriss, Balkon und privater Infrarotsauna nahe der Metro in Prag 8. Ab 39.990 CZK pro Monat inklusive Nebenkosten. Mindestmietdauer: ein Monat.",
      image: "/images/living-room.webp",
    },
  },
};

const localeTag: Record<Locale, string> = { en: "en_US", cs: "cs_CZ", de: "de_DE" };

export function buildPageMetadata(locale: Locale, page: Page): Metadata {
  const current = copy[page][locale];
  const pageUrl = (language: Locale) => origin[language] + path[page] + (page === "home" ? "/" : "");
  const canonical = pageUrl(locale);
  const languages = {
    en: pageUrl("en"),
    "cs-CZ": pageUrl("cs"),
    "de-DE": pageUrl("de"),
    "x-default": pageUrl("en"),
  };
  const image = origin.en + current.image;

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
      images: [{ url: image, alt: page === "property" ? "Kanso Suites — Kyselova 5 apartment" : "STILLMA — Experience less. Live more." }],
    },
    twitter: {
      card: "summary_large_image",
      title: current.title,
      description: current.description,
      images: [image],
    },
  };
}
