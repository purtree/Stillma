import type { Locale } from "../lib/routing";
import { rentalContact, brandContact } from "../lib/contacts";
import { stillmaHomeCopy } from "./stillma-home-copy";
import { Photo } from "./photography";
import { pageFrame } from "./site-frame";
import { ArrowIcon } from "./icons";

export async function StillmaHome({ locale }: { locale: Locale }) {
  const h = stillmaHomeCopy[locale];
  const { c, links, header, footer } = await pageFrame(locale, "home");
  const way = "https://www.kansoway.com" + h.wayPath;
  return (
    <div className="holding">
      {header}
      <main id="main-content" tabIndex={-1}>
        <section className="panorama">
          <picture>
            <img src="/brand/stillma/oak-1774.webp"
              srcSet="/brand/stillma/oak-960.webp 960w, /brand/stillma/oak-1774.webp 1774w"
              sizes="(max-width: 760px) max(100vw, 112svh), 126vw"
              width="1774" height="887" fetchPriority="high" alt=""/>
          </picture>
          <div className="wrap">
            <h1 lang="en" translate="no">Experience less.<br/><em>Live more.</em></h1>
            <a className="explore" href="#projects" aria-label={h.projects}>
              <ArrowIcon diagonal={false}/>
            </a>
          </div>
        </section>

        <section className="wrap portfolio" id="projects">
          <h2 className="sr-only">{h.projects}</h2>
          <div className="brands">
            <a id="living" href={links.collection}>
              <small><span aria-hidden="true">01</span>{h.suitesCategory}</small>
              <h3 translate="no">Kanso Suites <ArrowIcon /></h3>
              <div className="zoom"><Photo name="living-sofa-detail" alt={c.alt.sofa}/></div>
              <p>{h.suites}</p>
              <span>{h.suitesLink}</span>
            </a>
            <a href={way} hrefLang={locale === "ja" ? "en" : locale}>
              <small><span aria-hidden="true">02</span>{h.wayCategory}</small>
              <h3 translate="no">Kanso Way <ArrowIcon /></h3>
              <div className="zoom"><img src="/brand/stillma/kanso-way.webp" alt="" width="1536" height="1024" loading="lazy"/></div>
              <p>{h.way}</p>
              <span>{h.wayLink}</span>
            </a>
          </div>
        </section>
        <section id="about">
          <div className="wrap group-grid space">
            <div>
              <small>{h.about} &nbsp; / &nbsp; {h.family}</small>
              <h2>{h.together}</h2>
            </div>
            <div>
              <p>{h.intro}</p>
              <p>{h.aboutBody}</p>
              <h3>{h.mission}</h3>
              <p>{h.missionBody}</p>
              <h3>{h.vision}</h3>
              <p>{h.visionBody}</p>
            </div>
          </div>
        </section>
        <section id="story" className="wrap group-grid space">
          <div>
            <small>{h.roots} &nbsp; / &nbsp; 2001</small>
            <h2>{h.story}</h2>
          </div>
          <div>
            {h.paragraphs.map(p => <p key={p}>{p}</p>)}
            <p className="byline">{brandContact.name}</p>
          </div>
        </section>
        <section className="wrap principle" id="approach">
          <Photo name="dining-alt" alt={c.alt.dining}/>
          <div>
            <img className="ma" alt="" src="/brand/stillma/stillma-mark-ink.svg" width="60" height="60" loading="lazy"/>
            <small>{h.why}</small>
            <h2>{h.simple}</h2>
            <p>{h.meaning}</p>
            <p>{h.example}</p>
          </div>
        </section>
        <section className="wrap directory space" id="contact">
          <h2>{h.contact}</h2>
          {([[h.collaboration, brandContact], [c.rentLabel, rentalContact]] as const).map(([label, person]) =>
            <div key={person.email}>
              <small>{label}</small>
              <h3>{person.name}</h3>
              <a className="line-link" href={"mailto:" + person.email}>{person.email}<ArrowIcon /></a>
            </div>
          )}
        </section>
      </main>
      {footer}
    </div>
  );
}
