import type { Locale } from "../lib/routing";
import { rentalContact, brandContact } from "../lib/contacts";
import { stillmaHomeCopy } from "./stillma-home-copy";
import { HomeTour } from "./photo-tour";
import { Photo } from "./photography";
import { MoveIn } from "./move-in";
import { pageFrame } from "./site-frame";
import { ArrowIcon } from "./icons";

export async function StillmaHome({ locale }: { locale: Locale }) {
  const h = stillmaHomeCopy[locale];
  const { c, links, header, footer } = await pageFrame(locale, "home");
  const frames = [
    {name: "dining-alt", alt: c.alt.dining},
    {name: "workspace", alt: c.alt.workspace},
    {name: "living-sofa-detail", alt: c.alt.sofa},
    {name: "bedroom", alt: c.alt.bedroom}
  ];
  return (
    <>
      {header}
      <main id="main-content" tabIndex={-1}>
        <section className="home-lead wrap" aria-labelledby="home-title">
          <div className="home-heading">
            <p className="kicker">{h.label}</p>
            {locale === "ja" ? (
              <h1 id="home-title">余白のある、<br/>豊かな暮らし。</h1>
            ) : (
              <h1 id="home-title" lang="en">Experience less.<br/><em>Live more.</em></h1>
            )}
          </div>
          <HomeTour frames={frames} url={links.property} previous={h.previous} next={h.next} place={"Kyselova 5  ·  " + c.city + (locale === "ja" ? "8区" : " 8")} />
          <div className="home-body">
            <p>{h.intro}</p>
            <a className="action" href={links.collection}>{h.explore}<ArrowIcon diagonal={false}/></a>
          </div>
          <a className="down" href="#approach"><ArrowIcon diagonal={false}/>{c.nav.approach}</a>
        </section>

        <section id="approach" className="approach space" aria-labelledby="approach-heading">
          <div className="wrap approach-grid">
            <div className="approach-copy">
              <p className="kicker">{c.nav.approach}</p>
              <h2 id="approach-heading">{h.philosophy}</h2>
              <p className="quote">{h.approach}</p>
              <p className="prose">{h.approachBody}</p>
            </div>
            <figure className="detail-pair">
              <Photo name="kitchen-portrait" alt={c.alt.detail} portrait sizes="(max-width:760px) 65vw, 36vw"/>
              <Photo name="kitchen-detail" alt={c.alt.kitchen} sizes="(max-width:760px) 50vw, 30vw"/>
            </figure>
          </div>
        </section>

        <section className="home-suite" id="living" aria-labelledby="suite-title">
          <a href={links.property} className="zoom" aria-label={c.collection.see}><Photo name="living-room" alt={c.alt.living} sizes="(max-width:760px) 100vw, 65vw" /></a>
          <div className="home-suite-copy">
            <p className="kicker">{h.living}</p>
            <h2 id="suite-title">Kanso <em>Suites</em></h2>
            <p>{h.apartment}</p>
            <MoveIn locale={locale} />
            <a className="line-link" href={links.property}>{c.collection.see}<ArrowIcon /></a>
          </div>
        </section>

        <section className="wrap story space" id="story" aria-labelledby="story-title">
          <div>
            <p className="kicker">{c.nav.story}</p>
            <h2 id="story-title">{h.story}</h2>
            <img className="monogram" src="/brand/stillma/stillma-mark-blue.svg" loading="lazy" alt="" width="62" height="62" />
          </div>
          <div className="story-text">
            {h.paragraphs.map(p => <p key={p}>{p}</p>)}
            <p className="signature">Petr Urbánek</p>
          </div>
        </section>

        <section id="contact" className="wrap contact" aria-labelledby="contact-title">
          <h2 id="contact-title">{h.contact}</h2>
          {([[rentalContact,c.rentLabel],[brandContact,h.collaboration]] as const).map(([person, role]) => (
            <div key={person.email}>
              <p className="micro">{role}</p>
              <h3>{person.name}</h3>
              <a className="line-link" href={"mailto:" + person.email}>{person.email}<ArrowIcon /></a>
            </div>
          ))}
        </section>
      </main>
      {footer}
    </>
  );
}
