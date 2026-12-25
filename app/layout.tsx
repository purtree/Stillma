import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { localeFromHeaders, publicPageUrl } from "../lib/routing";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/newsreader/wght-italic.css";
import "./globals.css";
import "./brands.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.stillma.com"),
  title: { default: "STILLMA — Experience less. Live more.", template: "%s — STILLMA" },
  description: "STILLMA is the family business behind Kanso Suites and Kanso Way in Prague.",
  icons: {
    icon: [
      { url: "/brand/stillma/favicon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/brand/stillma/favicon.svg", sizes: "any", type: "image/svg+xml" },
    ],
    apple: [{ url: "/brand/stillma/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  applicationName: "STILLMA",
  openGraph: {
    type: "website",
    siteName: "STILLMA",
    title: "STILLMA — Experience less. Live more.",
    description: "STILLMA is the family business behind Kanso Suites and Kanso Way in Prague.",
    url: "https://www.stillma.com/",
    images: [{ url: "/brand/stillma/og-stillma.png", width: 1200, height: 630, alt: "STILLMA — Experience less. Live more." }],
  },
  twitter: { card: "summary_large_image", title: "STILLMA — Experience less. Live more.", images: ["/brand/stillma/og-stillma.png"] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f8f6f0" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const language = localeFromHeaders(await headers());
  const skipLabel = { en: "Skip to content", cs: "Přejít k obsahu", de: "Zum Inhalt springen", ja: "本文へ移動" }[language];
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": publicPageUrl(language, "home") + "#website",
    name: "STILLMA",
    url: publicPageUrl(language, "home"),
    inLanguage: language,
    publisher: {
      "@type": "Organization",
      "@id": "https://www.stillma.com/#stillma",
      name: "STILLMA",
      brand: [
        { "@type": "Brand", name: "Kanso Suites", url: publicPageUrl(language, "collection"), logo: "https://www.stillma.com/brand/kanso-suites-avatar.png" },
        { "@type": "Brand", name: "Kanso Way", url: "https://www.kansoway.com/" },
      ],
      url: "https://www.stillma.com/",
      logo: "https://www.stillma.com/brand/stillma/stillma-ma.png",
    },
  };

  return (
    <html lang={language}>
      <body>
        <a className="st-skip-link" href="#main-content">{skipLabel}</a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
