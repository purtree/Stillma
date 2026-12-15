import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { localeFromHeaders, localeHosts } from "../lib/routing";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/newsreader/wght-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.stillma.com"),
  title: { default: "STILLMA — Experience less. Live more.", template: "%s — STILLMA" },
  description: "A family brand from Prague. Explore the furnished apartment for rent at Kanso Suites.",
  applicationName: "STILLMA",
  openGraph: {
    type: "website",
    siteName: "STILLMA",
    title: "STILLMA — Experience less. Live more.",
    description: "Discover Kanso Suites, a furnished apartment for rent in Prague for a month or longer.",
    url: "https://www.stillma.com/",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "STILLMA — Experience less. Live more." }],
  },
  twitter: { card: "summary_large_image", title: "STILLMA — Experience less. Live more.", images: ["/og-image.jpg"] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f8f6f0" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const language = localeFromHeaders(await headers());
  const skipLabel = { en: "Skip to content", cs: "Přejít k obsahu", de: "Zum Inhalt springen" }[language];
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${localeHosts[language]}/#website`,
    name: "STILLMA",
    url: `${localeHosts[language]}/`,
    inLanguage: language,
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
