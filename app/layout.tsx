import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.stillma.com"),
  title: { default: "STILLMA — Experience less. Live more.", template: "%s — STILLMA" },
  description: "A group of brands and ventures guided by circular economy, sustainability and purposeful simplicity. Roots dating back to 2001.",
  applicationName: "STILLMA",
  openGraph: {
    type: "website",
    siteName: "STILLMA",
    title: "STILLMA — Experience less. Live more.",
    description: "Circular economy, sustainability and purposeful simplicity across a growing family of brands and ventures."
    url: "https://www.stillma.com",
    images: [{ url: "/images/living-room.webp", width: 1800, height: 1200, alt: "Kanso Suites — Kyselova 5" }],
  },
  twitter: { card: "summary_large_image", title: "STILLMA — Kanso Suites", images: ["/images/living-room.webp"] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f3f0e9" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
