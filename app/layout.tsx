import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.stillma.com"),
  title: { default: "STILLMA — Experience less. Live more.", template: "%s — STILLMA" },
  description: "A group of ventures and brands guided by circular economy, sustainability and purposeful simplicity. Roots dating back to 2001.",
  applicationName: "STILLMA",
  openGraph: {
    type: "website",
    siteName: "STILLMA",
    title: "STILLMA — Experience less. Live more.",
    description: "Circular economy, sustainability and purposeful simplicity across a growing family of brands and ventures.",
    url: "https://www.stillma.com/",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "STILLMA — Experience less. Live more." }],
  },
  twitter: { card: "summary_large_image", title: "STILLMA — Experience less. Live more.", images: ["/og-image.jpg"] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f3f0e9" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const requestHeaders = await headers();
  const rawHost = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "";
  const hostname = rawHost.split(",")[0].trim().split(":")[0].toLowerCase();
  const routedLanguage = requestHeaders.get("x-stillma-locale");
  const language = routedLanguage === "cs" || routedLanguage === "de" || routedLanguage === "en"
    ? routedLanguage
    : hostname.endsWith(".cz") ? "cs" : hostname.endsWith(".de") ? "de" : "en";

  return <html lang={language}><body>{children}</body></html>;
}
