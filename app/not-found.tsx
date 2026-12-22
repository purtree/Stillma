import Link from "next/link";
import { headers } from "next/headers";
import { hostnameFromHeaders, localeFromHeaders, localeFromHostname, sitePaths } from "../lib/routing";

const copy = {
  en: {
    title: "We couldn’t find this page.",
    body: "We couldn’t find that address. You can return to STILLMA or take a look at the apartment in Prague.",
    home: "Back to STILLMA",
    property: "Explore Kyselova 5",
  },
  cs: {
    title: "Tuhle stránku jsme nenašli.",
    body: "Na této adrese jsme nic nenašli. Můžete se vrátit na úvodní stránku nebo si prohlédnout byt v Praze.",
    home: "Zpět na STILLMA",
    property: "Prohlédnout Kyselovu 5",
  },
  ja: {
    title: "ページが見つかりませんでした",
    body: "STILLMAのトップページ、またはプラハの賃貸物件のページからお探しください。",
    home: "STILLMAのトップへ",
    property: "Kyselova 5を見る",
  },
  de: {
    title: "Diese Seite haben wir nicht gefunden.",
    body: "Unter dieser Adresse haben wir nichts gefunden. Sie können zur Startseite zurückkehren oder sich die Wohnung in Prag ansehen.",
    home: "Zurück zu STILLMA",
    property: "Kyselova 5 ansehen",
  },
} as const;

export default async function NotFound() {
  const requestHeaders = await headers();
  const locale = localeFromHeaders(requestHeaders);
  const onPublicDomain = !!localeFromHostname(hostnameFromHeaders(requestHeaders));
  const links = sitePaths(locale, onPublicDomain);
  const c = copy[locale];

  return (
    <main id="main-content" tabIndex={-1} className="st-section st-not-found" lang={locale}>
      <div className="st-eyebrow">404 · STILLMA</div>
      <h1>{c.title}</h1>
      <p>{c.body}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px 36px", marginTop: 32 }}>
        <Link className="st-link-dark" href={links.home}>{c.home}<span aria-hidden="true">↗</span></Link>
        <Link className="st-link-dark" href={links.property}>{c.property}<span aria-hidden="true">↗</span></Link>
      </div>
    </main>
  );
}
