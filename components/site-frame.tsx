import { headers } from "next/headers";
import { hostnameFromHeaders, localeFromHostname, publicPageUrl, sitePaths, type Locale, type PageKind } from "../lib/routing";
import { rentalContact as person } from "../lib/contacts";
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
  const header = <Header locale={locale} page={page} links={links} languages={languages} labels={n} enquire={c.enquire} />;
  const footer = (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-row">
          <a href={links.home} className="foot-brand">
            <img src="/brand/stillma/stillma-logo-paper.svg" loading="lazy" width="206" height="36" alt="STILLMA" />
            <span lang="en">Experience less. Live more.</span>
          </a>
          <nav aria-label={n.label}>
            <a href={links.collection}>Kanso Suites</a>
            <a href={links.property}>Kyselova 5</a>
            <a href={links.home + "#contact"}>{n.contact}</a>
          </nav>
          <div className="foot-mail">
            <p>{c.rentLabel}</p>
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
