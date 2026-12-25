import Link from "next/link";
import { headers } from "next/headers";
import { hostnameFromHeaders, localeFromHeaders, localeFromHostname, sitePaths } from "../lib/routing";

const copy = {
  en: {
    title: "We couldn’t find this page.",
    body: "The link may be out of date. Visit the STILLMA homepage or explore our apartment in Prague.",
    home: "Back to STILLMA",
    property: "Explore Kyselova 5",
  },
  cs: {
    title: "Stránku jsme nenašli.",
    body: "Odkaz už možná neplatí. Můžete se vrátit na úvodní stránku nebo si prohlédnout byt v Praze.",
    home: "Zpět na STILLMA",
    property: "Prohlédnout si byt",
  },
  ja: {
    title: "ページが見つかりませんでした",
    body: "STILLMAのトップページに戻るか、プラハの物件「Kyselova 5」をご覧ください。",
    home: "STILLMAのトップへ",
    property: "Kyselova 5を見る",
  },
  de: {
    title: "Seite nicht gefunden",
    body: "Sie können zur Startseite von STILLMA zurückkehren oder sich die Wohnung in Prag ansehen.",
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
