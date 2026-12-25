import { headers } from "next/headers";
import { hostnameFromHeaders, localeFromHostname, publicPageUrl, sitePaths, type Locale, type PageKind } from "../lib/routing";
import { stillmaHomeCopy } from "./stillma-home-copy";
import { SuitesMark } from "./suites-mark";
import { brandContact, rentalContact } from "../lib/contacts";
import { Header } from "./site-header";
import { ArrowIcon } from "./icons";
import { editorialCopy } from "./editorial-copy";

export async function pageFrame(locale: Locale, page: PageKind) {
  const publicHost = !!localeFromHostname(hostnameFromHeaders(await headers()));
  const links = sitePaths(locale, publicHost);
  const languagePath = (lang: Locale) => publicHost ? publicPageUrl(lang, page) : sitePaths(lang, false)[page];
  const languages = { cs: languagePath("cs"), en: languagePath("en"), de: languagePath("de"), ja: languagePath("ja") };
  const c = editorialCopy[locale];
  const n = c.nav;
  const h = stillmaHomeCopy[locale];
  const home = page === "home";
  const person = home ? brandContact : rentalContact;
  const detail = page === "property" ? "" : links.property;
  const faq = { cs: "Časté dotazy", en: "FAQs", de: "Häufige Fragen", ja: "よくある質問" }[locale];
  const parent = { cs: "Součást skupiny STILLMA", en: "By STILLMA", de: "Eine Marke von STILLMA", ja: "STILLMAについて" }[locale];
  const nav: [string,string][] = home
    ? [["#projects", h.projects], ["#about", h.about], ["#story", c.nav.story], ["#approach", h.why]]
    : [[links.property, "Kyselova 5"], [detail + "#gallery", c.photos], [detail + "#location", c.location], [detail + "#rental-terms", faq]];
  const header = <Header locale={locale} page={page} nav={nav} links={links} languages={languages} labels={n} enquire={c.enquire} />;
  const footer = (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-row">
          <div className="foot-brand">
            {home ? <a href={links.home}><img src="/brand/stillma/stillma-logo-paper.svg" loading="lazy" width="206" height="36" alt="STILLMA" /></a> : <a href={links.collection}><SuitesMark inverted /></a>}
            {home ? <p lang="en" translate="no">Experience less. Live more.</p> : <a className="parent" href={links.home}>{parent} <ArrowIcon /></a>}
          </div>
          <nav aria-label={n.label}>
            <a translate="no" href={links.collection}>Kanso Suites</a>
            <a translate="no" href={links.property}>Kyselova 5</a>
            {home ? <a translate="no" href={"https://www.kansoway.com" + h.wayPath}>Kanso Way <ArrowIcon /></a> : <a href={detail + "#availability"}>{c.enquire}</a>}
          </nav>
          <div className="foot-mail">
            <p>{home ? h.collaboration : c.rentLabel}</p>
            <span>{person.name}</span>
            <a href={"mailto:" + person.email}>{person.email}<ArrowIcon /></a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} STILLMA</span>
          <details><summary>{n.privacy}</summary><p>{n.privacyText}</p></details>
          <a href="#top">{n.top}<ArrowIcon diagonal={false} /></a>
        </div>
      </div>
    </footer>
  );
  return { c, links, header, footer };
}

export function Rent({ locale }: { locale: Locale }) {
  const c = editorialCopy[locale];
  return <p className="rent"><strong>{c.from}</strong><span>{c.perMonth}</span></p>;
}
