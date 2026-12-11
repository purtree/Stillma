import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://www.stillma.com"),
  title: { default: "STILLMA — Experience less. Live more.", template: "%s — STILLMA" },
  description: "STILLMA creates considered spaces and thoughtful stays. Discover Kanso Suites in Prague.",
  openGraph: { type: "website", siteName: "STILLMA", title: "STILLMA — Experience less. Live more.", description: "A quieter way to stay.", url: "https://www.stillma.com", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "STILLMA" }] },
  twitter: { card: "summary_large_image", title: "STILLMA — Experience less. Live more.", images: ["/og-image.jpg"] }
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f5f2ec" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
