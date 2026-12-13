import Link from "next/link";
import { headers } from "next/headers";
import { hostnameFromHeaders, localeFromHostname, publicPageUrl, sitePaths, type Locale } from "../lib/routing";
import { stillmaHomeCopy } from "./stillma-home-copy";
import { StillmaHomeHeader } from "./stillma-home-header";
import { accommodationContact, brandContact } from "../lib/contacts";
import s from "./stillma-home.module.css";

function Arrow({ down = false }: { down?: boolean }) {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={down ? s.arrowDown : undefined}><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.3" /></svg>;
}

function Lines({ children }: { children: string }) {
  return <>{children.split("\n").map((line, index) => <span key={index}>{line}</span>)}</>;
}

export async function StillmaHome({ locale }: { locale: Locale }) {
  const c = stillmaHomeCopy[locale];
  const onPublicDomain = Boolean(localeFromHostname(hostnameFromHeaders(await headers())));
  const links = sitePaths(locale, onPublicDomain);
  const languages = Object.fromEntries((["cs", "en", "de"] as const).map(language => [language, onPublicDomain ? publicPageUrl(language, "home") : sitePaths(language, false).home])) as Record<Locale, string>;

  return (
    <div className={s.site}>
      <StillmaHomeHeader locale={locale} home={links.home} languages={languages} />
      <main id="main-content" tabIndex={-1}>
        <section className={s.hero} aria-labelledby="home-title">
          <div className={s.heroIntro}>
            <p className={s.smallLabel}>{c.hero.label}</p>
            <h1 className={s.heroTitle} id="home-title" lang="en"><span>Experience less<span className={s.clay}>.</span></span><span>Live more<span className={s.clay}>.</span></span></h1>
          </div>
          <figure className={s.heroVisual}>
            <Link href={links.property} aria-label={c.hero.caption}>
              <img src="/images/workspace.avif" srcSet="/images/workspace-640.avif 640w, /images/workspace-1200.avif 1200w, /images/workspace.avif 1600w" sizes="(max-width: 760px) calc(112.6vw - 54px), (min-width: 1800px) 977px, 82vw" width="1600" height="1066" alt={c.hero.photoAlt} loading="eager" fetchPriority="high" decoding="async" />
              <span className={s.photoArrow}><Arrow /></span>
            </Link>
            <figcaption>{c.hero.caption}</figcaption>
          </figure>
          <div className={s.heroBottom}>
            <p className={s.heroLead}>{c.hero.lead}</p>
            <Link href={links.collection} className={s.textLink}>{c.hero.link}<Arrow /></Link>
          </div>
          <a href="#approach" className={s.scrollLink}><span>{c.hero.scroll}</span><Arrow down /></a>
        </section>

        <section id="approach" className={s.approach} aria-labelledby="approach-title">
          <div className={s.sectionHeading}>
            <p className={s.sectionLabel}><span aria-hidden="true">01</span>{c.approach.label}</p>
            <h2 id="approach-title"><Lines>{c.approach.title}</Lines></h2>
            <p className={s.introduction}>{c.approach.introduction}</p>
            <img className={s.spaceMark} src="/brand/stillma/stillma-mark-blue.svg" width="72" height="72" alt="" aria-hidden="true" loading="lazy" />
          </div>
          <div className={s.principles}>
            {c.approach.principles.map((principle, index) => <article key={principle.title}>
              <span className={s.principleIndex} aria-hidden="true">0{index + 1}</span>
              <div><h3>{principle.title}</h3><p>{principle.text}</p></div>
            </article>)}
          </div>
        </section>

        <section id="living" className={s.living} aria-labelledby="living-title">
          <div className={s.livingTop}><p className={s.sectionLabel}><span aria-hidden="true">02</span>{c.living.label}</p><p className={s.livingBrand}>Kanso Suites <span>by STILLMA</span></p></div>
          <div className={s.livingGrid}>
            <div className={s.livingCopy}>
              <h2 id="living-title"><Lines>{c.living.title}</Lines></h2>
              <p>{c.living.text}</p>
              <p className={s.livingDetail}>{c.living.detail}</p>
              <Link href={links.collection} className={s.lightLink}>{c.living.link}<Arrow /></Link>
            </div>
            <figure className={s.livingPhoto}>
              <Link href={links.property} aria-label={c.living.caption}>
                <img src="/images/kitchen-dining.avif" srcSet="/images/kitchen-dining-640.avif 640w, /images/kitchen-dining-1200.avif 1200w, /images/kitchen-dining.avif 1600w" sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1100px) 55vw, 800px" width="1600" height="1066" alt={c.living.photoAlt} loading="lazy" decoding="async" />
                <span className={s.photoArrow}><Arrow /></span>
              </Link>
              <figcaption><span>{c.living.caption}</span><span>KANSO / 001</span></figcaption>
            </figure>
          </div>
          <ul className={s.livingFacts} aria-label={c.navigation.living}>{c.living.facts.map(fact => <li key={fact}>{fact}</li>)}</ul>
        </section>

        <section id="story" className={s.story} aria-labelledby="story-title">
          <div>
            <p className={s.sectionLabel}><span aria-hidden="true">03</span>{c.story.label}</p>
            <h2 id="story-title"><Lines>{c.story.title}</Lines></h2>
          </div>
          <div className={s.storyCopy}>
            {c.story.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <div className={s.origin}><span>{c.story.year}</span><p>{c.story.yearLabel}</p></div>
          </div>
        </section>

        <section id="contact" className={s.contact} aria-labelledby="contact-title">
          <div className={s.contactHeading}><p className={s.smallLabel}>{c.contact.label}</p><h2 id="contact-title"><Lines>{c.contact.title}</Lines></h2></div>
          <div className={s.contactCopy}>
            <p>{c.contact.text}</p>
            <div className={s.contactPerson}>
              <h3>{accommodationContact.name}</h3>
              <p className={s.contactRole}>{c.contact.operatorRole}</p>
              <a href={`mailto:${accommodationContact.email}`} className={s.email}>{accommodationContact.email}<Arrow /></a>
            </div>
            <div className={s.contactPerson}>
              <h3>{brandContact.name}</h3>
              <p className={s.contactRole}>{c.contact.brandRole}</p>
              <a href={`mailto:${brandContact.email}`} className={s.email}>{brandContact.email}<Arrow /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.footerTop}><p lang="en">Experience less. Live more.</p><a href="#top">{c.footer.top}<Arrow /></a></div>
        <Link href={links.home} className={s.footerWordmark} aria-label={c.navigation.home}><img src="/brand/stillma/stillma-wordmark-ink.svg" width="1600" height="300" alt="STILLMA" loading="lazy" /></Link>
        <div className={s.footerBottom}><span>© {new Date().getFullYear()} STILLMA</span><p>{c.footer.location}</p><Link href={links.collection}>Kanso Suites<Arrow /></Link></div>
        <details className={s.privacy}><summary>{c.footer.privacy}</summary><p>{c.footer.privacyText}</p></details>
      </footer>
    </div>
  );
}
