import { accommodationContact } from "../lib/contacts";
import Link from "next/link";
import { headers } from "next/headers";
import { AvailabilityCalendar } from "./availability-calendar";
import { PhotoGallery } from "./photo-gallery";
import { editorialCopy } from "./editorial-copy";
import { Header } from "./site-header";
import { ArrowIcon } from "./icons";
import { hostnameFromHeaders, localeFromHostname, publicPageUrl, sitePaths, type Locale, type PageKind } from "../lib/routing";

export type { Locale } from "../lib/routing";

async function navigation(locale: Locale, page: PageKind = "home") {
  const requestHeaders = await headers();
  const publicDomain = Boolean(localeFromHostname(hostnameFromHeaders(requestHeaders)));
  const links = sitePaths(locale, publicDomain);
  const languages = Object.fromEntries((["cs", "de", "en"] as const).map(language => [language, publicDomain ? publicPageUrl(language, page) : sitePaths(language, false)[page]])) as Record<Locale, string>;
  return { links, languages };
}

export async function SiteHeader({ locale, dark = false, page = "home" }: { locale: Locale; dark?: boolean; page?: PageKind }) {
  const { links, languages } = await navigation(locale, page);
  return <Header locale={locale} dark={dark} page={page} links={links} languages={languages} />;
}

export async function SiteFooter({ locale }: { locale: Locale }) {
  const { links } = await navigation(locale);
  const c = editorialCopy[locale];
  return (
    <footer className="st-footer">
      <div className="st-footer-main">
        <div className="st-footer-brand"><Link href={links.home} className="st-wordmark" aria-label={c.shared.navigation.home}>STILLMA <span aria-hidden="true">間</span></Link><p>Experience less. Live more.</p><small>{c.shared.footerLine}</small></div>
        <nav className="st-footer-links" aria-label={c.shared.usefulLinks}>
          <span className="st-eyebrow">{c.shared.usefulLinks}</span>
          <Link href={links.collection}>Kanso Suites</Link>
          <Link href={links.property}>Kyselova 5</Link>
          <Link href={links.home + "#approach"}>{c.shared.navigation.philosophy}</Link>
        </nav>
        <div className="st-footer-contact"><span className="st-eyebrow">{c.shared.emailLabel}</span><a href={`mailto:${accommodationContact.email}`}>{accommodationContact.email}<ArrowIcon /></a><Link href={links.property + "#availability"}>{c.shared.primaryCTA}</Link></div>
      </div>
      <div className="st-footer-bottom"><span>© {new Date().getFullYear()} STILLMA</span><span>{c.home.heritage}</span><span>Prague · 間</span></div>
    </footer>
  );
}

function ApartmentPhoto({ name = "living-room", alt, className = "", priority = false, sizes = "(max-width: 760px) 100vw, 55vw" }: { name?: string; alt: string; className?: string; priority?: boolean; sizes?: string }) {
  return <img className={"st-apartment-photo " + className} src={"/images/" + name + ".avif"} srcSet={"/images/" + name + "-640.avif 640w, /images/" + name + "-1200.avif 1200w, /images/" + name + ".avif 1600w"} sizes={sizes} width={1600} height={1066} alt={alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" />;
}

function SectionLabel({ number, children }: { number?: string; children: React.ReactNode }) {
  return <div className="st-section-label">{number && <span aria-hidden="true">{number}</span>}<span>{children}</span></div>;
}

function Principles({ items }: { items: { title: string; text: string }[] }) {
  return <div className="st-principles">{items.map((item, index) => <article key={item.title}><span className="st-item-number" aria-hidden="true">0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>;
}

const labels = {
  cs: { rooms: "Místnosti a vybavení", photos: "Fotografie", location: "Lokalita", price: "Nájem", enquiry: "Poptávka", philosophy: "Náš přístup", about: "O STILLMA", collection: "Bydlení v Praze", viewPhotos: "Prohlédnout fotografie", apartment: "Apartmán", localNav: "Na této stránce", brand: "Značka STILLMA", study: "Pracovna", month: "Od jednoho měsíce", form: "Váš termín", questions: "Před nastěhováním", prague: "Praha" },
  en: { rooms: "Rooms and furnishings", photos: "Photographs", location: "Location", price: "Rent", enquiry: "Enquire", philosophy: "Our approach", about: "About STILLMA", collection: "Living in Prague", viewPhotos: "View photographs", apartment: "Apartment", localNav: "On this page", brand: "A STILLMA brand", study: "The study", month: "One month or longer", form: "Your dates", questions: "Before moving in", prague: "Prague" },
  de: { rooms: "Räume und Ausstattung", photos: "Fotografien", location: "Lage", price: "Miete", enquiry: "Anfrage", philosophy: "Unser Ansatz", about: "Über STILLMA", collection: "Wohnen in Prag", viewPhotos: "Fotos ansehen", apartment: "Apartment", localNav: "Auf dieser Seite", brand: "Eine Marke von STILLMA", study: "Das Arbeitszimmer", month: "Ab einem Monat", form: "Ihr Zeitraum", questions: "Vor dem Einzug", prague: "Prag" },
};

export async function HomePage({ locale }: { locale: Locale }) {
  const { home: c, shared: s } = editorialCopy[locale];
  const { links } = await navigation(locale);
  const l = labels[locale];
  return (
    <>
      <SiteHeader locale={locale} dark page="home" />
      <main id="main-content" tabIndex={-1}>
        <section className="st-home-hero" aria-labelledby="home-title">
          <ApartmentPhoto alt={s.photoAlt.living} className="st-hero-photo" priority sizes="max(100vw, 1441px)" />
          <div className="st-hero-shade" aria-hidden="true" />
          <div className="st-hero-copy st-shell">
            <p className="st-eyebrow">{c.eyebrow}</p>
            <h1 id="home-title">Experience less.<br /><em>Live more.</em></h1>
            <p className="st-hero-lead">{c.lead}</p>
            <div className="st-hero-links"><Link className="st-link-light" href={links.collection}>{s.learnMore}<ArrowIcon /></Link><a className="st-text-link-light" href="#approach">{s.navigation.philosophy}</a></div>
          </div>
          <div className="st-hero-index" aria-hidden="true"><span>01</span><i />STILLMA / KANSO SUITES</div>
        </section>

        <section className="st-section st-home-project" aria-labelledby="home-project-title">
          <SectionLabel number="01">{c.projectLabel}</SectionLabel>
          <div className="st-editorial-split">
            <div className="st-project-photo"><ApartmentPhoto name="kitchen-dining" alt={s.photoAlt.kitchen} sizes="(max-width: 760px) calc(112.6vw - 54px), 900px" /><span className="st-photo-label">Kyselova 5 · {l.prague} 8</span></div>
            <div className="st-editorial-copy"><p className="st-eyebrow">{l.brand}</p><h2 id="home-project-title">Kanso<br /><em>Suites.</em></h2><p>{c.projectText}</p><div className="st-inline-facts"><span>65 m²</span><span>3+1</span><span>{l.month}</span></div><Link className="st-link-dark" href={links.property}>{s.viewApartment}<ArrowIcon /></Link></div>
          </div>
        </section>

        <section className="st-section st-approach" id="approach" aria-labelledby="approach-title">
          <SectionLabel number="02">{l.philosophy}</SectionLabel>
          <div className="st-section-intro"><h2 id="approach-title">{c.introTitle}</h2><p>{c.introText}</p></div>
          <Principles items={c.principles} />
        </section>

        <section className="st-section st-about" aria-labelledby="about-title">
          <div><p className="st-eyebrow">{l.about}</p><h2 id="about-title">{c.aboutTitle}</h2></div>
          <div><p>{c.aboutText}</p><p className="st-heritage"><span aria-hidden="true">2001</span>{c.heritage}</p></div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

export async function KansoPage({ locale }: { locale: Locale }) {
  const { collection: c, shared: s } = editorialCopy[locale];
  const { links } = await navigation(locale, "collection");
  const l = labels[locale];
  return (
    <>
      <SiteHeader locale={locale} dark page="collection" />
      <main id="main-content" tabIndex={-1}>
        <section className="st-collection-hero" aria-labelledby="collection-title">
          <div className="st-collection-copy"><p className="st-eyebrow">{l.brand} · {l.prague}</p><h1 id="collection-title">Kanso<br /><em>Suites.</em></h1><p>{c.lead}</p><Link className="st-link-light" href="#apartments">{s.viewApartment}<ArrowIcon /></Link></div>
          <div className="st-collection-photo"><ApartmentPhoto name="living-room" alt={s.photoAlt.living} priority sizes="(max-width: 500px) max(100vw, 451px), (max-width: 760px) max(100vw, 571px), max(50vw, 1200px)" /><span>KANSO / 001</span></div>
        </section>

        <section className="st-section st-listing-section" id="apartments" aria-labelledby="listing-title">
          <SectionLabel number="01">{c.listingLabel}</SectionLabel>
          <article className="st-apartment-listing">
            <Link href={links.property} className="st-listing-photo" aria-label={s.viewApartment}><ApartmentPhoto name="kitchen-dining" alt={s.photoAlt.kitchen} sizes="(max-width: 760px) calc(112.6vw - 54px), 720px" /><span className="st-image-link-icon"><ArrowIcon /></span></Link>
            <div className="st-listing-copy"><p className="st-eyebrow">Kobylisy · {l.prague} 8</p><h2 id="listing-title">Kyselova 5</h2><div className="st-inline-facts"><span>65 m²</span><span>3+1</span><span>{l.month}</span></div><p>{c.listingText}</p><div className="st-listing-price"><strong>{s.priceFrom}</strong><span>{s.pricePeriod}</span></div><Link className="st-link-dark" href={links.property}>{s.viewApartment}<ArrowIcon /></Link></div>
          </article>
        </section>

        <section className="st-section st-collection-story" aria-labelledby="collection-story-title"><SectionLabel number="02">{l.collection}</SectionLabel><div className="st-section-intro"><h2 id="collection-story-title">{c.introTitle}</h2><p>{c.introText}</p></div><Principles items={c.principles} /></section>
        <section className="st-section st-kanso-note" aria-labelledby="kanso-principle"><span className="st-kanji" aria-hidden="true">間</span><div><p className="st-eyebrow">Kanso / 簡素</p><h2 id="kanso-principle">{c.philosophyTitle}</h2><p>{c.philosophyText}</p><Link className="st-link-dark" href={links.home + "#approach"}>{s.navigation.philosophy}<ArrowIcon /></Link></div></section>
        <section className="st-contact-band"><div><p className="st-eyebrow">Kanso Suites · {l.prague}</p><h2>{s.contactTitle}</h2><p>{s.contactText}</p></div><Link className="st-button st-button--light" href={links.property + "#availability"}>{s.primaryCTA}<ArrowIcon /></Link></section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

export async function PropertyPage({ locale }: { locale: Locale }) {
  const { property: c, shared: s } = editorialCopy[locale];
  const { links } = await navigation(locale, "property");
  const l = labels[locale];
  return (
    <>
      <SiteHeader locale={locale} dark page="property" />
      <main id="main-content" tabIndex={-1}>
        <section className="st-property-hero" aria-labelledby="property-title">
          <ApartmentPhoto alt={s.photoAlt.living} className="st-hero-photo" priority sizes="max(100vw, 1441px)" />
          <div className="st-hero-shade" aria-hidden="true" />
          <div className="st-hero-copy st-shell"><Link className="st-property-back" href={links.collection}>Kanso Suites</Link><p className="st-eyebrow">{c.locationLabel}</p><h1 id="property-title">Kyselova 5<span>.</span></h1><p className="st-hero-lead">{c.lead}</p><div className="st-hero-links"><a className="st-button st-button--light" href="#availability">{s.primaryCTA}<ArrowIcon /></a><a className="st-link-light" href="#gallery">{l.viewPhotos}<ArrowIcon /></a></div></div>
          <div className="st-property-hero-caption" aria-hidden="true">KANSO SUITES / 001</div>
        </section>

        <dl className="st-facts">{c.facts.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
        <nav className="st-property-nav" aria-label={l.localNav}><a href="#gallery">{l.photos}</a><a href="#rooms">{l.rooms}</a><a href="#location">{l.location}</a><a href="#pricing">{l.price}</a><a href="#availability">{l.enquiry}<ArrowIcon /></a></nav>

        <section className="st-section st-property-intro" aria-labelledby="property-intro-title"><SectionLabel number="01">Kyselova 5 · {l.apartment}</SectionLabel><div className="st-section-intro"><h2 id="property-intro-title">{c.introTitle}</h2><p>{c.introText}</p></div></section>

        <section className="st-gallery-section" id="gallery" aria-labelledby="gallery-title"><div className="st-gallery-heading"><div><p className="st-eyebrow">KANSO / 001 · {l.photos}</p><h2 id="gallery-title">{s.galleryTitle}</h2></div><p>{s.galleryIntro}</p></div><PhotoGallery locale={locale} /></section>

        <section className="st-section st-rooms" id="rooms" aria-labelledby="rooms-title"><SectionLabel number="02">{l.rooms}</SectionLabel><div className="st-rooms-heading"><h2 id="rooms-title">{locale === "cs" ? "Místo pro váš den." : locale === "de" ? "Raum für Ihren Alltag." : "Room for your day."}</h2><p>{s.oneMonth}</p></div><div className="st-feature-grid">{c.features.map((feature, index) => <article key={feature.title}><span className="st-item-number" aria-hidden="true">0{index + 1}</span><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div></section>

        <section className="st-location" id="location" aria-labelledby="location-title"><div className="st-location-photo"><ApartmentPhoto name="workspace" alt={s.photoAlt.work} sizes="(max-width: 760px) 100vw, max(50vw, 900px)" /><span className="st-photo-label">{l.study} · Kyselova 5</span></div><div className="st-location-copy"><p className="st-eyebrow">{l.location}</p><h2 id="location-title">{c.locationTitle}</h2><p>{c.locationText}</p><address>Kyselova 1188/5<br />182 00 Praha 8 · Kobylisy</address><a className="st-link-dark" href="https://www.google.com/maps/search/?api=1&amp;query=Kyselova%201188%2F5%2C%20182%2000%20Praha%208%2C%20Czechia" target="_blank" rel="noopener noreferrer">{s.mapLink}<ArrowIcon /></a></div></section>

        <section className="st-pricing" id="pricing" aria-labelledby="price-title"><div><p className="st-eyebrow">Kanso Suites · Kyselova 5</p><h2 id="price-title">{s.priceTitle}</h2><p>{s.oneMonth}</p><a className="st-link-light" href="#availability">{s.primaryCTA}<ArrowIcon /></a></div><div className="st-price-card"><p className="st-price-value">{s.priceFrom}</p><p className="st-price-period">{s.pricePeriod}</p><p className="st-price-note">{s.priceNote}</p></div></section>

        <section className="st-section st-process" aria-labelledby="process-title"><SectionLabel number="03">Kanso Suites · {l.enquiry}</SectionLabel><h2 id="process-title">{s.processTitle}</h2><Principles items={s.process} /></section>

        <section className="st-section st-faq" id="rental-terms" aria-labelledby="faq-title"><div><p className="st-eyebrow">{l.questions}</p><h2 id="faq-title">{s.faqTitle}</h2></div><div className="st-faq-list">{s.faq.map(item => <details key={item.question} name="rental-faq"><summary><span>{item.question}</span><span className="st-plus" aria-hidden="true" /></summary><p>{item.answer}</p></details>)}<p className="st-terms-legal">{s.rentalNote}</p></div></section>

        <section className="st-calendar-section" id="availability" aria-labelledby="enquiry-title"><div className="st-enquiry-intro"><p className="st-eyebrow">Kanso Suites · {l.form}</p><h2 id="enquiry-title">{s.contactTitle}</h2><p>{s.contactText}</p><a className="st-contact-email" href={`mailto:${accommodationContact.email}`}>{accommodationContact.email}<ArrowIcon /></a><p className="st-enquiry-note">{s.enquiryNote}</p></div><AvailabilityCalendar locale={locale} /></section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
