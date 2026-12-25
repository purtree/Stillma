import type { Metadata } from "next";
import { kyselovaAreaM2 } from "../components/editorial-copy";
import { localeHosts, publicPageUrl, type Locale, type PageKind } from "../lib/routing";

type Page = "kanso" | "property";
const copy = {
  kanso: {
    ja: {title: "Kanso Suites｜プラハで1か月から借りられる家具付き賃貸", description: "プラハ8区の地下鉄Ládví駅近くで、書斎とバルコニー、専用の赤外線サウナを備えた家具付きの住まいをご紹介します。"},
    cs: {title: "Kanso Suites | Designový apartmán v Praze na měsíc i déle", description: "Hledáte ubytování v Praze na měsíc nebo déle? V Kobylisích u metra Ládví nabízíme zařízený byt s pracovnou, balkonem a vlastní infrasaunou."},
    en: {title: "Kanso Suites | Boutique apartment in Prague near Ládví", description: "Rent a furnished apartment in Prague’s Kobylisy district for a month or longer. Enjoy a separate study, a balcony and a private infrared sauna near Ládví metro."},
    de: {title: "Kanso Suites | Möbliert wohnen in Prag ab einem Monat", description: "Wohnen auf Zeit in Prag. Entdecken Sie unsere Wohnung in Kobylisy nahe der Metrostation Ládví mit eigenem Arbeitszimmer, Balkon und Infrarotsauna."},
  },
  property: {
    ja: {title: "Kyselova 5｜プラハ8区の家具付き賃貸・書斎とサウナ完備", description: `地下鉄Ládví駅近く。広さは${kyselovaAreaM2}㎡で、寝室のほかに書斎とバルコニー、専用の赤外線サウナがあります。月額39,990 CZKから（諸費用込み）。1か月から借りられます。`},
    cs: {title: "Pronájem bytu 3+1 u metra Ládví, Praha 8 | Kyselova 5", description: `Zařízený byt 3+1 (${kyselovaAreaM2} m²) v Kobylisích má pracovnu, balkon a vlastní infrasaunu. Pronájem na měsíc i déle od 39 990 Kč měsíčně včetně služeb.`},
    en: {title: "Furnished apartment for rent in Prague 8 | Kyselova 5, Ládví", description: `A ${kyselovaAreaM2} m² apartment with one bedroom, a study, a balcony and a private infrared sauna. From CZK 39,990 a month including service charges. Minimum one month.`},
    de: {title: "3-Zimmer-Wohnung in Prag 8 mieten | Kyselova 5, Ládví", description: `Möblierte Wohnung in Kobylisy (${kyselovaAreaM2} m²) mit Arbeitszimmer, Balkon und eigener Infrarotsauna. Ab 39.990 CZK pro Monat inklusive Nebenkosten. Mindestmietdauer ein Monat.`}
  }
};

const localeTag: Record<Locale, string> = { en: "en_GB", cs: "cs_CZ", de: "de_DE", ja: "ja_JP" };
const imageAlt: Record<Locale, string> = {
  ja: "プラハ8区、Kyselova 5のリビング",
  en: "Living room at Kyselova 5 in Prague 8",
  cs: "Obývací pokoj v bytě na adrese Kyselova 5, Praha 8",
  de: "Wohnzimmer der Wohnung in der Kyselova 5, Prag 8",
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
    ja: publicPageUrl("ja", kind),
    "x-default": publicPageUrl("en", kind),
  };

  return {
    applicationName: "Kanso Suites",
    icons: {
      icon: [
        { url: "/brand/kanso-suites-96.png", sizes: "96x96", type: "image/png" },
        { url: "/brand/kanso-suites.svg?v=ks", sizes: "any", type: "image/svg+xml" },
      ],
      apple: [{ url: "/brand/kanso-suites.png?v=ks", sizes: "180x180", type: "image/png" }],
    },
    title: { absolute: current.title },
    description: current.description,
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      siteName: "Kanso Suites",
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
