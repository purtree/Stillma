import Link from "next/link";
import { headers } from "next/headers";

const copy = {
  en: {
    eyebrow: "404 · STILLMA",
    title: "This page is not here.",
    body: "The page you are looking for may have moved.",
    home: "Back to STILLMA",
  },
  cs: {
    eyebrow: "404 · STILLMA",
    title: "Tahle stránka tu není.",
    body: "Hledanou stránku se nepodařilo najít nebo byla přesunuta.",
    home: "Zpět na STILLMA",
  },
  de: {
    eyebrow: "404 · STILLMA",
    title: "Diese Seite ist nicht verfügbar.",
    body: "Die gesuchte Seite wurde möglicherweise verschoben.",
    home: "Zurück zu STILLMA",
  },
} as const;

export default async function NotFound() {
  const requestHeaders = await headers();
  const rawHost = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "";
  const hostname = rawHost.split(",")[0].trim().split(":")[0].toLowerCase();
  const routedLanguage = requestHeaders.get("x-stillma-locale");
  const locale = routedLanguage === "cs" || routedLanguage === "de" || routedLanguage === "en"
    ? routedLanguage
    : hostname.endsWith(".cz") ? "cs" : hostname.endsWith(".de") ? "de" : "en";
  const c = copy[locale];

  return (
    <main className="st-section" lang={locale}>
      <div className="st-section-number">{c.eyebrow}</div>
      <h1 style={{ fontFamily: "var(--st-serif)", fontWeight: 400, fontSize: "clamp(48px, 8vw, 88px)", lineHeight: 1.02, letterSpacing: "-.05em", margin: "42px 0 24px" }}>{c.title}</h1>
      <p style={{ maxWidth: 480, color: "var(--st-muted)", lineHeight: 1.9 }}>{c.body}</p>
      <Link className="st-link-dark" href="/">{c.home}<span>↗</span></Link>
    </main>
  );
}
