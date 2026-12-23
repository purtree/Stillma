import type { Metadata } from "next";
import { kyselovaAreaM2 } from "../components/editorial-copy";
import { localeHosts, publicPageUrl, type Locale, type PageKind } from "../lib/routing";

type Page = "kanso" | "property";
const copy = {
  kanso: {
    ja: {title: "Kanso Suites｜プラハで1か月から暮らせる家具付き賃貸", description: "プラハ8区の地下鉄Ládví駅から徒歩圏内。独立した書斎とバルコニー、専用の赤外線サウナを備えた住まいをご紹介します。"},
    cs: {title: "Kanso Suites | Designový apartmán v Praze na měsíc i déle", description: "Hledáte ubytování v Praze na měsíc nebo déle? Prohlédněte si zařízený byt k pronájmu v Kobylisích s pracovnou, balkonem a vlastní infrasaunou."},
    en: {title: "Kanso Suites | Boutique apartment in Prague near Ládví", description: "Looking for monthly accommodation in Prague? Rent a furnished apartment in Kobylisy with a private study, balcony and infrared sauna, a short walk from the metro."},
    de: {title: "Kanso Suites | Möbliertes Design-Apartment in Prag", description: "Wohnen auf Zeit in Prag ab einem Monat. Entdecken Sie die Wohnung in Kobylisy mit separatem Arbeitszimmer, Balkon und Infrarotsauna nahe der Metro Ládví."},
  },
  property: {
    ja: {title: "Kyselova 5｜プラハ8区、書斎付きの家具付き賃貸住宅", description: `地下鉄Ládví駅近くの${kyselovaAreaM2}㎡の住まい。寝室と書斎が独立し、専用の赤外線サウナもあります。月額39,990 CZKから（諸費用込み）。賃貸期間は1か月から。`},
    cs: {title: "Pronájem bytu 3+1 u metra Ládví, Praha 8 | Kyselova 5", description: `Zařízený byt ${kyselovaAreaM2} m² v Kobylisích s pracovnou, balkonem a vlastní infrasaunou. Nájem od 39 990 Kč měsíčně včetně služeb. Prohlédněte si všech 28 fotografií.`},
    en: {title: "Furnished flat for rent in Prague 8 | Kyselova 5, Ládví", description: `Rent a ${kyselovaAreaM2} m² one-bedroom apartment with a separate study, balcony and private infrared sauna from CZK 39,990 per month including service charges. One month minimum.`},
    de: {title: "3-Zimmer-Wohnung in Prag 8 mieten | Kyselova 5, Ládví", description: `Möblierte ${kyselovaAreaM2} m² in Kobylisy mit Arbeitszimmer, Balkon und eigener Infrarotsauna. Ab 39.990 CZK monatlich inklusive Nebenkosten. Mietdauer ab einem Monat.`}
  }
};

const localeTag: Record<Locale, string> = { en: "en_GB", cs: "cs_CZ", de: "de_DE", ja: "ja_JP" };
const imageAlt: Record<Locale, string> = {
  ja: "プラハ8区、Kyselova 5のリビングルーム",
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
