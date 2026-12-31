import { rentalContact as person } from "../lib/contacts";
import { localeHosts, publicPageUrl, type Locale } from "../lib/routing";
import { AvailabilityCalendar } from "./availability-calendar";
import { PhotoGallery } from "./photo-gallery";
import { address, editorialCopy, mapURL, routeURL, photoCount, kyselovaAreaM2 } from "./editorial-copy";
import { MoveIn } from "./move-in";
import { ArrowIcon } from "./icons";
import { pageFrame, Rent } from "./site-frame";
import { Photo } from "./photography";
import { PropertyNav } from "./property-nav";
import { stillmaHomeCopy } from "./stillma-home-copy";
import { BookingBar, PlatformLink, suitesCopy } from "./suites-booking";
import { earliestMoveIn, pragueTodayISO } from "../lib/rental-dates";
import { HomeTour, OpenPhoto } from "./photo-tour";

export type { Locale } from "../lib/routing";

function Facts({locale}: {locale: Locale}) {
  const c = editorialCopy[locale];
  return <ul className="facts">{[`${kyselovaAreaM2} m²`, c.size, c.minimum].map(f => <li key={f}>{f}</li>)}</ul>;
}

function DirectContact() {
  return <a className="line-link" href={"mailto:" + person.email + "?subject=Kanso%20Suites%20%E2%80%93%20Kyselova%205"}>{person.email}<ArrowIcon /></a>;
}

const viewing = {
  cs: ["Domluvit prohlídku", "Prohlídka bytu", "Dobrý den, pane Urbánku,\n\nmám zájem o pronájem bytu na adrese Kyselova 5 v Praze 8. Bylo by možné domluvit si prohlídku?\n\nDěkuji."],
  en: ["Arrange a viewing", "Viewing request", "Dear Mr Urbánek,\n\nI’m interested in renting the apartment at Kyselova 5. When would be a good time to come and see it?\n\nThank you."],
  de: ["Besichtigung anfragen", "Besichtigung", "Guten Tag, Herr Urbánek,\n\nich interessiere mich für die Wohnung in der Kyselova 5. Wann wäre eine Besichtigung möglich?\n\nVielen Dank."],
  ja: ["内見のご相談（英文メール）"],
} as const;

function ViewingLink({ locale }: { locale: Locale }) {
  const [, subject, body] = viewing[locale === "ja" ? "en" : locale];
  const query = "subject=" + encodeURIComponent("Kyselova 5 – " + subject) + "&body=" + encodeURIComponent(body);
  return <a className="line-link" href={`mailto:${person.email}?${query}`}>{viewing[locale][0]}<ArrowIcon /></a>;
}

function Breadcrumbs({ locale, detail = false }: { locale: Locale; detail?: boolean }) {
  const links = [
    { name: "STILLMA", item: publicPageUrl(locale, "home") },
    { name: "Kanso Suites", item: publicPageUrl(locale, "collection") },
  ];
  if (detail) links.push({ name: "Kyselova 5", item: publicPageUrl(locale, "property") });
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: links.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g,"\\u003c") }} />;
}

export async function KansoPage({ locale }: { locale: Locale }) {
  const { c, links, header, footer } = await pageFrame(locale, "collection");
  const s = c.collection;
  const h = stillmaHomeCopy[locale];
  const t = suitesCopy[locale];
  const frames = [
    { name:"kitchen-dining", alt:c.alt.kitchen },
    { name:"living-room", alt:c.alt.living }, { name:"workspace", alt:c.alt.workspace },
    { name:"balcony", alt:c.alt.balcony }, { name:"bathroom-suite-refreshed", alt:c.alt.sauna },
    { name:"bedroom", alt:c.alt.bedroom }
  ];
  return (
    <>
      {header}
      <main id="main-content" tabIndex={-1}>
        <Breadcrumbs locale={locale} />
        <section className="showcase" aria-labelledby="collection-title">
          <div className="suite-intro">
            <p className="kicker">
              {c.city}{locale === "ja" ? "8区" : " 8"} · Kobylisy<span> · {c.minimum}</span>
            </p>
            <h1 id="collection-title">
              <span className="sr-only">Kanso Suites · {s.title}. </span>
              {t.morning}<br/><em>{t.evening}</em>
            </h1>
            <p className="statement">{t.body}</p>
            <Rent locale={locale}/>
            <a className="line-link" href={links.property}>{s.see}<ArrowIcon diagonal={false}/></a>
          </div>
          <HomeTour frames={frames} previous={h.previous} next={h.next} url={links.property + "#gallery-all"} place={t.gallery(photoCount)} />
          <div className="suite-peek">
            <div>
              <p className="peek-meta">{kyselovaAreaM2} m² · {c.minimum}</p>
              <a className="apartment-link" href={links.property}>Kyselova 5 <ArrowIcon/></a>
              <Rent locale={locale}/>
              <a className="line-link" href="#move-in">{t.dates}<ArrowIcon diagonal={false}/></a>
            </div>
            <a className="zoom" href="#sauna" aria-label={c.alt.sauna}>
              <Photo name="sauna-refreshed" portrait alt={c.alt.sauna}/>
            </a>
          </div>
          <BookingBar locale={locale} property={links.property} earliest={earliestMoveIn(pragueTodayISO())} />
        </section>
        <section className="wrap apartment space" id="apartments" aria-labelledby="listing-title">
          <a className="zoom" href={links.property} aria-label={s.see}>
            <Photo name="bedroom" alt={c.alt.bedroom} />
          </a>
          <div>
            <p className="kicker">{c.city}{locale === "ja" ? "8区" : " 8"} · Kobylisy</p>
            <h2 id="listing-title">Kyselova 5</h2>
            <p className="prose">{s.listing}</p>
            <Facts locale={locale} />
            <Rent locale={locale} />
            <MoveIn locale={locale} />
            <div className="contact-actions"><a className="action" href={links.property}>{c.view}<ArrowIcon diagonal={false} /></a>
            <PlatformLink locale={locale}/></div>
            <p className="platform-note">{t.note}</p>
          </div>
        </section>
        <section className="kanso-note space" id="approach" aria-labelledby="principle-title">
          <div className="wrap">
            <div className="section-lead">
              <h2 id="principle-title">{s.why}</h2>
              <p className="prose">{s.meaning}</p>
            </div>
            <div className="vignettes">
              {s.examples.map(([title, body], i) => <article key={title} id={i === 2 ? "sauna" : undefined}>
                <Photo name={["workspace", "wardrobe", "sauna-refreshed"][i]} alt={[c.alt.workspace,c.alt.entry,c.alt.sauna][i]} portrait={i !== 0} sizes="(max-width:760px) 96vw, 35vw" />
                <h3>{title}</h3>
                <p className="prose">{body}</p>
              </article>)}
            </div>
          </div>
        </section>
        <section className="wrap contact-band space" id="contact">
          <div><p className="kicker">{c.rentLabel}</p><h2>{s.ask}</h2></div>
          <div><p className="prose">{c.contact}</p>
            <div className="contact-actions"><a className="action" href={links.property + "#availability"}>{c.enquire}<ArrowIcon /></a><DirectContact /></div>
          </div>
        </section>
      </main>
      {footer}
    </>
  );
}

function ApartmentSchema({ locale }: { locale: Locale }) {
  const url = publicPageUrl(locale, "property");
  const data = {
    "@context": "https://schema.org",
    "@type": "Apartment",
    "@id": url + "#apartment",
    name: "Kyselova 5 · Kanso Suites",
    url,
    description: editorialCopy[locale].property.desc,
    image: ["living-room.webp", "workspace.avif", "bedroom.avif"].map(f => localeHosts[locale] + "/images/" + f),
    address: { "@type":"PostalAddress", streetAddress:address, addressLocality:"Praha 8", postalCode:"182 00", addressCountry:"CZ" },
    // Address point from RÚIAN 22369121, converted from S-JTSK to WGS84.
    geo: { "@type": "GeoCoordinates", latitude: 50.127512, longitude: 14.466602 },
    hasMap: mapURL,
    amenityFeature: editorialCopy[locale].property.features.slice(3,5).map(([name]) => ({
      "@type": "LocationFeatureSpecification", name, value: true,
    })),
    floorSize: { "@type":"QuantitativeValue", value: kyselovaAreaM2, unitCode:"MTK" },
    floorLevel: "5",
    occupancy: { "@type":"QuantitativeValue", maxValue:2 },
    numberOfRooms: 3,
    numberOfBedrooms: 1,
    leaseLength: { "@type":"QuantitativeValue", minValue:1, unitCode:"MON" }
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g,"\\u003c") }} />;
}

export async function PropertyPage({ locale }: { locale: Locale }) {
  const { c, links, header, footer } = await pageFrame(locale, "property");
  const p = c.property;
  return (
    <>
      {header}
      <main id="main-content" tabIndex={-1}>
        <Breadcrumbs locale={locale} detail />
        <section className="wrap property-top" aria-labelledby="property-title">
          <div className="property-heading">
            <div>
              <p className="trail micro"><a href={links.collection}>Kanso Suites</a> <span>/</span> {c.city}{locale === "ja" ? "8区" : " 8"} · Kobylisy</p>
              <h1 id="property-title">Kyselova 5</h1>
              <p>{p.desc}</p>
              <div className="key-facts">
                <Facts locale={locale} />
                <MoveIn locale={locale} />
              </div>
            </div>
            <div className="summary">
              <a href="#pricing"><Rent locale={locale}/></a>
              <a className="action" href="#availability">{c.enquire}<ArrowIcon /></a>
            </div>
          </div>
          <div className="property-pics">
            <OpenPhoto src="/images/living-room.avif" label={c.alt.living}>
              <Photo name="living-room" priority alt={c.alt.living} sizes="(max-width: 760px) 100vw, 68vw" />
            </OpenPhoto>
            <OpenPhoto src="/images/bedroom.avif" label={c.alt.bedroom}>
              <Photo name="bedroom" alt={c.alt.bedroom} sizes="(max-width: 760px) 45vw, 33vw" />
            </OpenPhoto>
            <OpenPhoto src="/images/kitchen-dining.avif" label={c.alt.kitchen}>
              <Photo name="kitchen-dining" alt={c.alt.kitchen} sizes="(max-width: 760px) 45vw, 33vw" />
            </OpenPhoto>
            <a className="photo-jump" href="#gallery-all">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor"><path d="M1 1h5.5v5.5H1zM9.5 1H15v5.5H9.5zM1 9.5h5.5V15H1zM9.5 9.5H15V15H9.5z"/></svg>
              {c.photos} ({photoCount})
            </a>
          </div>
        </section>
        <div className="property-guide">
          <PropertyNav links={[["#gallery", c.photos], ["#rooms", c.rooms], ["#location", c.location], ["#pricing", c.priceLabel]]} enquire={c.enquire} />
          <section className="wrap gallery-section space" id="gallery" aria-labelledby="gallery-title">
            <h2 id="gallery-title"><span id="gallery-all">{p.tour}</span></h2>
            <PhotoGallery locale={locale} />
          </section>
          <section id="rooms" className="wrap rooms" aria-labelledby="rooms-title">
            <div>
              <p className="kicker">Kyselova 5 · {kyselovaAreaM2} m²</p>
              <h2 id="rooms-title">{c.rooms}</h2>
            </div>
            <div className="feature-list">
              {[...p.features, ...suitesCopy[locale].features].map(([title, body]) => <article key={title}><h3>{title}</h3><p className="prose">{body}</p></article>)}
            </div>
          </section>
          <section className="location" id="location" aria-labelledby="location-title">
            <Photo name="balcony" alt={c.alt.balcony}/>
            <div className="location-copy">
              <p className="kicker">{c.location}</p>
              <h2 id="location-title">{p.neighbourhood}</h2>
              <p>{p.transport}</p>
              <p>{p.park}</p>
              <address>{address}, 182 00 Praha 8</address>
              <div className="contact-actions">
                <a className="line-link" href={mapURL} target="_blank" rel="noopener noreferrer">{c.map}<ArrowIcon /></a>
                <a className="line-link" href={routeURL} target="_blank" rel="noopener noreferrer">{c.route}<ArrowIcon /></a>
              </div>
            </div>
          </section>
          <section className="wrap price space" id="pricing" aria-labelledby="price-title">
            <div>
              <h2 className="kicker" id="price-title">{c.priceLabel}</h2>
              <Rent locale={locale}/>
              <p className="prose">{p.cost}</p>
              <div className="rent-actions">
                <a className="line-link" href="#availability">{c.enquire}<ArrowIcon /></a>
                <ViewingLink locale={locale} />
              </div>
            </div>
            <div className="answers" id="rental-terms">
              {p.faq.map(([q, a]) => <details key={q}>
                <summary>{q}<span aria-hidden="true" /></summary>
                <p className="prose">{a}</p>
              </details>)}
            </div>
          </section>
        </div>
        <section className="enquire space" id="availability" aria-labelledby="enquiry-title">
          <div className="wrap enquiry-inner">
            <div className="enquiry-intro">
              <p className="kicker">{c.rentLabel}</p>
              <h2 id="enquiry-title">{p.ask}</h2>
              <MoveIn locale={locale} />
              <p className="prose">{c.contact}</p>
              <DirectContact />
              <p className="prose">{p.dates}</p>
              <aside className="platform">
                <PlatformLink locale={locale} />
                <p className="platform-note">{suitesCopy[locale].note}</p>
              </aside>
            </div>
            <AvailabilityCalendar locale={locale} />
          </div>
        </section>
        <ApartmentSchema locale={locale} />
      </main>
      {footer}
    </>
  );
}
