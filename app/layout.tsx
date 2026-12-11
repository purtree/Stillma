import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.stillma.com"),
  title: { default: "STILLMA — Furnished residential rentals", template: "%s — STILLMA" },
  description: "Fully furnished residential apartments for one month and longer. Kanso Suites by STILLMA, Prague.",
  applicationName: "STILLMA",
  openGraph: {
    type: "website",
    siteName: "STILLMA",
    title: "STILLMA — A considered place to call your own",
    description: "Furnished residential rentals in Prague, from one month.",
    url: "https://www.stillma.com",
    images: [{ url: "/images/kyselova-hero.webp", width: 1800, height: 1200, alt: "Kanso Suites — Kyselova 5" }],
  },
  twitter: { card: "summary_large_image", title: "STILLMA — Kanso Suites", images: ["/images/kyselova-hero.webp"] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f3f0e9" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
