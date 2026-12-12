import Link from "next/link";
import { AvailabilityCalendar } from "./availability-calendar";
import { PhotoGallery } from "./photo-gallery";

export type Locale = "en" | "cs" | "de";

const paths = {
  en: { home: "/", collection: "/kanso-suites", property: "/kanso-suites/kyselova-5" },
  cs: { home: "/cs", collection: "/cs/kanso-suites", property: "/cs/kanso-suites/kyselova-5" },
  de: { home: "/de", collection: "/de/kanso-suites", property: "/de/kanso-suites/kyselova-5" },
};

const nav = {
  en: { collection: "Apartments", property: "Kyselova 5", enquire: "Enquire", main: "Main navigation", language: "Language" },
  cs: { collection: "Apartmány", property: "Kyselova 5", enquire: "Poptat nájem", main: "Hlavní navigace", language: "Jazyk" },
  de: { collection: "Wohnungen", property: "Kyselova 5", enquire: "Anfrage", main: "Hauptnavigation", language: "Sprache" },
};

type PageKind = "home" | "collection" | "property";
const localePagePaths: Record<PageKind, Record<Locale, string>> = {
  home: { en: "/en", cs: "/cs", de: "/de" },
  collection: { en: "/en/kanso-suites", cs: "/cs/kanso-suites", de: "/de/kanso-suites" },
  property: { en: "/en/kanso-suites/Kyselova", cs: "/cs/kanso-suites/Kyselova", de: "/de/kanso-suites/Kyselova" },
};

export function SiteHeader({ locale, dark = false, page = "home" }: { locale: Locale; dark?: boolean; page?: PageKind }) {
  const p = paths[locale];
  const n = nav[locale];
  const languagePaths = localePagePaths[page];
  return (
    <header className={"st-header" + (dark ? " st-header--dark" : "")}>
      <Link href={p.home} className="st-wordmark" aria-label="STILLMA home">
        STILLMA <span>間</span>
      </Link>
      <nav className="st-nav" aria-label={n.main}>
        <Link href={p.collection}>{n.collection}</Link>
        <Link href={p.property}>{n.property}</Link>
      </nav>
      <div className="st-header-end">
        <div className="st-languages" aria-label={n.language}>
          <Link className={locale === "cs" ? "is-current" : ""} href={languagePaths.cs}>CZ</Link>
          <Link className={locale === "de" ? "is-current" : ""} href={languagePaths.de}>DE</Link>
          <Link className={locale === "en" ? "is-current" : ""} href={languagePaths.en}>EN</Link>
        </div>
        <Link className="st-header-cta" href={p.property + "#availability"}>{n.enquire}<span>↗</span></Link>
      </div>
    </header>
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const p = paths[locale];
  const copy = {
    en: { line: "Experience less. Live more.", note: "A group of ventures and brands · Since 2001", terms: "Our philosophy" },
    cs: { line: "Experience less. Live more.", note: "Skupina značek a projektů · Od roku 2001", terms: "Naše filozofie" },
    de: { line: "Experience less. Live more.", note: "Eine Gruppe von Marken und Projekten · Seit 2001", terms: "Unsere Philosophie" },
  }[locale];
  return (
    <footer className="st-footer">
      <div>
        <Link href={p.home} className="st-wordmark">STILLMA <span>間</span></Link>
        <p>{copy.line}</p>
      </div>
      <div className="st-footer-right">
        <span>{copy.note}</span>
        <Link href={p.property + "#rental-terms"}>{copy.terms} ↗</Link>
        <small>© 2026 STILLMA</small>
      </div>
    </footer>
  );
}

const homeCopy = {
  en: {
    eyebrow: "STILLMA · EST. 2001",
    title: <>Experience less.<br /><em>Live more.</em></>,
    lead: "A group of ventures and brands united by a shared belief: less excess, more meaning. Rooted in circular thinking, sustainability and purposeful simplicity.",
    primary: "Discover Kanso Suites",
    secondary: "Our philosophy",
    groupEyebrow: "A shared way of thinking",
    groupTitle: <>Different ventures.<br /><em>One common ground.</em></>,
    groupText: "STILLMA brings together brands and projects across different fields. What connects them is a long-term perspective: circular economy, responsible use of resources, sustainability and the belief that thoughtful simplicity can create more value with less.",
    groupYear: "Our roots go back to 2001.",
    brandsLabel: "The current STILLMA brand",
    brands: ["Kanso Suites"],
    introLabel: "The STILLMA approach",
    introTitle: <>Make room for<br /><em>what matters.</em></>,
    introText: "We look for ways to make things work better with less waste and less unnecessary complexity. We value what already exists, choose with care and think about the full life of the things we create, use and pass on.",
    noteTitle: "Experience less. Live more.",
    noteText: "Not less experience. Less noise. Less waste. Less that gets in the way — and more space for the things that matter.",
    locationLabel: "A STILLMA brand · Prague 8",
    locationTitle: "Kanso Suites",
    locationText: "A considered approach to living away from home: fully furnished apartments, thoughtful interiors and practical comfort. Discover the 65 m² apartment at Kyselova 5, close to the metro.",
    termsTitle: "The Kanso philosophy",
    termsText: "Kanso is simplicity without excess. It is not about empty rooms or a passing interior trend; it is about making deliberate choices, keeping what is useful and creating calm, functional spaces that serve everyday life.",
    cta: "Explore Kanso Suites",
  },
  cs: {
    eyebrow: "STILLMA · OD ROKU 2001",
    title: <>Experience less.<br /><em>Live more.</em></>,
    lead: "Skupina podniků, značek a projektů, které spojuje společné přesvědčení: méně přebytků, více smyslu. Stavíme na cirkulární ekonomice, udržitelnosti a promyšlené jednoduchosti.",
    primary: "Objevte Kanso Suites",
    secondary: "Naše filozofie",
    groupEyebrow: "Společný způsob přemýšlení",
    groupTitle: <>Různé projekty.<br /><em>Jedna společná filozofie.</em></>,
    groupText: "STILLMA zastřešuje značky a projekty z různých oblastí. Spojuje je dlouhodobý pohled: cirkulární ekonomika, odpovědné využívání zdrojů, udržitelnost a přesvědčení, že promyšlená jednoduchost dokáže přinášet větší hodnotu s menším množstvím prostředků.",
    groupYear: "Naše kořeny sahají do roku 2001.",
    brandsLabel: "Aktuální značka skupiny STILLMA",
    brands: ["Kanso Suites"],
    introLabel: "Přístup STILLMA",
    introTitle: <>Vytváříme prostor<br /><em>pro podstatné.</em></>,
    introText: "Hledáme způsoby, jak dělat věci lépe, s menším množstvím odpadu a zbytečné složitosti. Vážíme si toho, co už existuje, rozhodujeme se uvážlivě a přemýšlíme o celém životním cyklu věcí, které vytváříme, používáme a předáváme dál.",
    noteTitle: "Experience less. Live more.",
    noteText: "Ne méně zážitků. Méně hluku. Méně odpadu. Méně věcí, které překážejí — a více prostoru pro to, na čem záleží.",
    locationLabel: "Značka skupiny STILLMA · Praha 8",
    locationTitle: "Kanso Suites",
    locationText: "Promyšlený přístup k bydlení: plně zařízené apartmány, klidné interiéry a praktické pohodlí. Objevte apartmán o rozloze 65 m² v Kyselově ulici, v blízkosti metra.",
    termsTitle: "Filozofie Kanso",
    termsText: "Kanso znamená jednoduchost bez přebytků. Nejde o prázdné místnosti ani o přechodný interiérový trend. Jde o vědomý výběr, ponechání toho, co má smysl, a vytváření klidných, funkčních prostorů pro každodenní život.",
    cta: "Prohlédnout Kanso Suites",
  },
  de: {
    eyebrow: "STILLMA · SEIT 2001",
    title: <>Experience less.<br /><em>Live more.</em></>,
    lead: "Eine Gruppe von Unternehmen, Marken und Projekten mit einer gemeinsamen Überzeugung: weniger Überfluss, mehr Sinn. Unsere Grundlage sind Kreislaufwirtschaft, Nachhaltigkeit und bewusste Einfachheit.",
    primary: "Kanso Suites entdecken",
    secondary: "Unsere Philosophie",
    groupEyebrow: "Eine gemeinsame Denkweise",
    groupTitle: <>Unterschiedliche Projekte.<br /><em>Ein gemeinsamer Anspruch.</em></>,
    groupText: "STILLMA vereint Marken und Projekte aus unterschiedlichen Bereichen. Was sie verbindet, ist eine langfristige Perspektive: Kreislaufwirtschaft, verantwortungsvoller Umgang mit Ressourcen, Nachhaltigkeit und die Überzeugung, dass durchdachte Einfachheit mit weniger mehr Wert schaffen kann.",
    groupYear: "Unsere Wurzeln reichen bis 2001 zurück.",
    brandsLabel: "Die aktuelle Marke von STILLMA",
    brands: ["Kanso Suites"],
    introLabel: "Der STILLMA-Ansatz",
    introTitle: <>Raum schaffen für<br /><em>das Wesentliche.</em></>,
    introText: "Wir suchen nach Wegen, Dinge mit weniger Abfall und unnötiger Komplexität besser zu machen. Wir schätzen Bestehendes, wählen bewusst und denken an den gesamten Lebenszyklus dessen, was wir schaffen, nutzen und weitergeben.",
    noteTitle: "Experience less. Live more.",
    noteText: "Nicht weniger Erlebnisse. Weniger Lärm. Weniger Verschwendung. Weniger, was im Weg steht — und mehr Raum für das, was zählt.",
    locationLabel: "Eine Marke von STILLMA · Prag 8",
    locationTitle: "Kanso Suites",
    locationText: "Ein bewusster Ansatz für das Wohnen auf Zeit: voll möblierte Apartments, durchdachte Innenräume und praktischer Komfort. Entdecken Sie das 65 m² große Apartment in der Kyselova 5, nahe der Metro.",
    termsTitle: "Die Kanso-Philosophie",
    termsText: "Kanso bedeutet Einfachheit ohne Überfluss. Es geht weder um leere Räume noch um einen kurzlebigen Einrichtungstrend, sondern um bewusste Entscheidungen, das Wesentliche zu bewahren und ruhige, funktionale Räume für den Alltag zu schaffen.",
    cta: "Kanso Suites entdecken",
  },
};



export function HomePage({ locale }: { locale: Locale }) {
  const c = homeCopy[locale];
  const p = paths[locale];
  return (
    <div lang={locale}>
      <SiteHeader locale={locale} dark page="home"/>
      <main>
        <section className="st-home-hero">
          <div className="st-home-hero-image" role="img" aria-label="Natural, warm interior of a Kanso Suites apartment" />
          <div className="st-home-hero-shade" />
          <div className="st-home-hero-copy">
            <div className="st-eyebrow">{c.eyebrow}</div>
            <h1>{c.title}</h1>
            <p>{c.lead}</p>
            <div className="st-hero-links">
              <Link className="st-link-light" href={p.property}>{c.primary}<span>↗</span></Link>
              <a className="st-text-link-light" href="#approach">{c.secondary}</a>
            </div>
          </div>
          <div className="st-hero-index"><span>01</span><i /> {locale === "cs" ? "PRAHA · NÁJEM NA MĚSÍC I DÉLE" : locale === "de" ? "PRAG · LANGZEITMIETE" : "PRAGUE · LONGER LIVING"}</div>
          <div className="st-hero-vertical">STILLMA / 間</div>
        </section>

        <section className="st-section st-intro" id="approach">
          <div className="st-section-number">01 — {c.introLabel}</div>
          <div className="st-intro-grid">
            <h2>{c.introTitle}</h2>
            <p>{c.introText}</p>
          </div>
          <div className="st-rule-note"><span>間</span><p>{c.noteTitle}<br /><small>{c.noteText}</small></p></div>
        </section>

        <section className="st-group-story">
          <div className="st-section-number">02 — {c.groupEyebrow}</div>
          <div className="st-group-story-grid">
            <div><h2>{c.groupTitle}</h2><p>{c.groupText}</p></div>
            <div className="st-group-year"><strong>2001</strong><span>{c.groupYear}</span></div>
          </div>
          <div className="st-group-brands">
            <div className="st-eyebrow">{c.brandsLabel}</div>
            <div className="st-brand-list">
              {c.brands.map((brand, index) => <div className="st-brand-item" key={brand}><span>0{index + 1}</span>{brand === "Kanso Suites" ? <Link href={p.collection}>{brand} ↗</Link> : <strong>{brand}</strong>}</div>)}
            </div>
          </div>
        </section>

        <section className="st-property-teaser">
          <div className="st-teaser-photo" role="img" aria-label="A warm furnished living space at Kyselova 5" />
          <div className="st-teaser-copy">
            <div className="st-eyebrow">{c.locationLabel}</div>
            <h2>{c.locationTitle}</h2>
            <p>{c.locationText}</p>
            <Link className="st-link-dark" href={p.property}>{c.cta}<span>↗</span></Link>
          </div>
          <div className="st-teaser-index">KANSO / 001</div>
        </section>

        <section className="st-section st-quiet-note">
          <div className="st-section-number">02 — {locale === "cs" ? "PRINCIP KANSO" : locale === "de" ? "DAS KANSO-PRINZIP" : "THE KANSO PRINCIPLE"}</div>
          <h2>{c.termsTitle}</h2>
          <p>{c.termsText}</p>
          <Link className="st-link-dark" href={p.property + "#rental-terms"}>{c.secondary}<span>↗</span></Link>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}

const kansoCopy = {
  en: {
    eyebrow: "A STILLMA BRAND",
    title: "Kanso Suites",
    lead: "Furnished apartments in Prague for monthly and longer stays. A calmer, more considered way to feel at home.",
    blockTitle: "Simplicity is not emptiness. It makes room for what matters.",
    blockText: "Kanso takes its cue from the Japanese aesthetic principle of kanso: simplicity without excess. It is not minimalism for its own sake. It means choosing useful things, honest materials and details that serve everyday life — while avoiding waste, clutter and unnecessary complexity.",
    points: [["Space", "A clear layout, a sense of calm and room for the routines of everyday life."], ["Material", "Natural textures and considered choices designed to last."], ["Use", "Comfortable, fully furnished homes prepared for real everyday living."]],
    rentTitle: "A monthly home, not a hotel stay.",
    rentText: "Minimum rental term: one month. Longer stays and individual terms are arranged by agreement. Kanso Suites is part of STILLMA, a group guided by circular thinking, sustainability and purposeful simplicity.",
    cta: "View Kyselova 5",
  },
  cs: {
    eyebrow: "ZNAČKA SKUPINY STILLMA",
    title: "Kanso Suites",
    lead: "Zařízené apartmány v Praze pro měsíční a delší pobyty. Klidnější a promyšlenější způsob, jak se cítit jako doma.",
    blockTitle: "Jednoduchost není prázdnota. Vytváří prostor pro podstatné.",
    blockText: "Kanso vychází z japonského estetického principu kanso — jednoduchosti bez přebytků. Nejde o minimalismus pro minimalismus samotný. Znamená vybírat užitečné věci, poctivé materiály a detaily, které slouží každodennímu životu, a omezovat odpad, zahlcení a zbytečnou složitost.",
    points: [["Prostor", "Přehledná dispozice, klid a prostor pro každodenní rytmus."], ["Materiál", "Přírodní struktury a promyšlený výběr věcí, které vydrží."], ["Užívání", "Pohodlné, plně zařízené apartmány připravené pro skutečný každodenní život."]],
    rentTitle: "Měsíční bydlení, ne hotelový pobyt.",
    rentText: "Minimální doba nájmu je jeden měsíc. Delší pobyty a individuální podmínky sjednáváme po dohodě. Kanso Suites je součástí skupiny STILLMA, kterou spojuje cirkulární přístup, udržitelnost a promyšlená jednoduchost.",
    cta: "Prohlédnout Kyselovu 5",
  },
  de: {
    eyebrow: "EINE MARKE VON STILLMA",
    title: "Kanso Suites",
    lead: "Möblierte Apartments in Prag für monatliche und längere Aufenthalte. Eine ruhigere, bewusstere Art, sich zuhause zu fühlen.",
    blockTitle: "Einfachheit ist keine Leere. Sie schafft Platz für das Wesentliche.",
    blockText: "Kanso orientiert sich am japanischen ästhetischen Prinzip der Einfachheit ohne Überfluss. Es geht nicht um Minimalismus um seiner selbst willen. Gemeint sind nützliche Dinge, ehrliche Materialien und Details, die den Alltag unterstützen — mit weniger Verschwendung, Unordnung und unnötiger Komplexität.",
    points: [["Raum", "Ein klarer Grundriss, Ruhe und Platz für alltägliche Routinen."], ["Material", "Natürliche Oberflächen und bewusste Entscheidungen, die Bestand haben."], ["Nutzung", "Komfortable, voll möblierte Apartments für den echten Alltag."]],
    rentTitle: "Ein Zuhause auf Zeit, kein Hotelaufenthalt.",
    rentText: "Die Mindestmietdauer beträgt einen Monat. Längere Aufenthalte und individuelle Bedingungen werden nach Vereinbarung getroffen. Kanso Suites ist Teil von STILLMA — einer Gruppe, die Kreislaufdenken, Nachhaltigkeit und bewusste Einfachheit verbindet.",
    cta: "Kyselova 5 ansehen",
  },
};



export function KansoPage({ locale }: { locale: Locale }) {
  const c = kansoCopy[locale];
  const p = paths[locale];
  return (
    <div lang={locale}>
      <SiteHeader locale={locale} dark page="collection"/>
      <main>
        <section className="st-kanso-hero">
          <div className="st-eyebrow">{c.eyebrow}</div>
          <h1>{c.title}<span>間</span></h1>
          <p>{c.lead}</p>
          <Link className="st-link-light" href={p.property}>{c.cta}<span>↗</span></Link>
        </section>
        <section className="st-section st-kanso-intro">
          <div className="st-section-number">01 — {locale === "cs" ? "MYŠLENKA" : locale === "de" ? "DIE IDEE" : "THE IDEA"}</div>
          <h2>{c.blockTitle}</h2>
          <p>{c.blockText}</p>
        </section>
        <section className="st-principles">
          {c.points.map((point, index) => (
            <article key={point[0]}><span>0{index + 1}</span><h3>{point[0]}</h3><p>{point[1]}</p></article>
          ))}
        </section>
        <section className="st-kanso-photo-story">
          <div className="st-kanso-photo-story-head">
            <div className="st-eyebrow">{locale === "cs" ? "KANSO / 001 · SKUTEČNÉ FOTOGRAFIE" : locale === "de" ? "KANSO / 001 · ECHTE FOTOGRAFIEN" : "KANSO / 001 · REAL PHOTOGRAPHS"}</div>
            <h2>{locale === "cs" ? "Prostor, který můžete poznat." : locale === "de" ? "Ein Raum, den Sie kennenlernen können." : "A space you can get to know."}</h2>
          </div>
          <div className="st-kanso-photo-grid">
            <figure><img src="/images/kyselova-kitchen.webp" alt={locale === "cs" ? "Kuchyň a jídelní kout apartmánu Kyselova 5" : locale === "de" ? "Küche und Essbereich des Apartments Kyselova 5" : "Kitchen and dining area at Kyselova 5"} loading="lazy" decoding="async" /><figcaption>{locale === "cs" ? "Kuchyň a jídelní kout" : locale === "de" ? "Küche und Essbereich" : "Kitchen and dining"}</figcaption></figure>
            <figure><img src="/images/kyselova-bedroom.webp" alt={locale === "cs" ? "Ložnice apartmánu Kyselova 5" : locale === "de" ? "Schlafzimmer des Apartments Kyselova 5" : "Bedroom at Kyselova 5"} loading="lazy" decoding="async" /><figcaption>{locale === "cs" ? "Samostatná ložnice" : locale === "de" ? "Separates Schlafzimmer" : "Separate bedroom"}</figcaption></figure>
            <figure><img src="/images/kyselova-sauna.webp" alt={locale === "cs" ? "Soukromá infrasauna v apartmánu" : locale === "de" ? "Private Infrarotsauna im Apartment" : "Private infrared sauna in the apartment"} loading="lazy" decoding="async" /><figcaption>{locale === "cs" ? "Soukromá infrasauna" : locale === "de" ? "Private Infrarotsauna" : "Private infrared sauna"}</figcaption></figure>
          </div>
        </section>
        <section className="st-kanso-rent">
          <div className="st-kanso-rent-photo" role="img" aria-label="Bedroom of the Kanso Suites apartment at Kyselova 5" />
          <div><div className="st-eyebrow">{locale === "cs" ? "01 / KYSELOVA · PRAHA 8" : locale === "de" ? "01 / KYSELOVA · PRAG 8" : "01 / KYSELOVA · PRAGUE 8"}</div><h2>{c.rentTitle}</h2><p>{c.rentText}</p><Link className="st-link-dark" href={p.property}>{c.cta}<span>↗</span></Link></div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}



const propertyCopy = {
  en: {
    eyebrow: "KANSO SUITES · PRAGUE 8 · KOBYLISY · BY THE METRO",
    title: "Kyselova 5",
    lead: "A fully furnished 65 m², 3+1 apartment with a balcony and private infrared sauna. Ready to move into, for one month or longer.",
    facts: [["65 m²", "Interior area"], ["3+1", "Layout"], ["Balcony", "Outdoor space"], ["Infrared sauna", "Private relaxation"]],
    introLabel: "Room to settle in",
    introTitle: "Comfort, privacy.<br />Everything close by.",
    introText: "Kyselova 5 is a generous 65 m² apartment in Prague 8, close to the metro. Its 3+1 layout offers separate rooms for privacy and shared time, while the balcony and private infrared sauna add space to unwind. The apartment is completely furnished and prepared for everyday living from the day you arrive.",
    features: [["Space", "A 3+1 layout with separate rooms for rest, work and time together."], ["Kitchen", "A separate kitchen and dining area, equipped for everyday use."], ["Sauna", "A private infrared sauna for a quiet moment to recharge."], ["Balcony", "A balcony that extends the living space outdoors."], ["Furnished", "Completely furnished and equipped, ready to move into."], ["Location", "A practical Prague 8 address close to the metro."]],
    priceTitle: "A fully equipped apartment by the metro.",
    priceLead: "Monthly rent starts at CZK 39,990, including services. Longer stays and individual terms are arranged by agreement.",
    priceRows: [["From CZK 39,990", "per month · services included", "longer stays by agreement"]],
    priceNote: "The monthly price starts at CZK 39,990 and includes services. The exact scope of included services, rental dates and terms will be confirmed in the individual offer and agreement.",
    calendarTitle: "Planning a stay in Prague?",
    calendarText: "Choose your intended move-in and move-out dates and send us a non-binding enquiry. Longer stays are available by individual agreement. This calendar is an enquiry tool, not a live availability feed or instant booking; we confirm availability personally.",
    termsTitle: "Your own space in Prague.",
    termsLead: "Kanso Suites offers a fully furnished apartment for monthly and longer stays. Enjoy separate rooms, a balcony, an infrared sauna and a convenient location close to the metro. Each rental is arranged individually.",
    terms: [["Minimum term", "One full month. Longer stays and individual rental conditions are arranged by agreement."], ["Furniture & equipment", "The apartment is handed over completely furnished and equipped, with an inventory and handover record."], ["Rent & services", "The monthly price starts at CZK 39,990 and includes services. The exact scope and payment terms are stated in the individual offer and agreement."], ["Security deposit", "Any agreed security deposit, including its amount and conditions, will be stated in the final rental agreement."], ["Cleaning & linen", "No regular or end-of-month cleaning, linen change, reception or hotel service is provided. The tenant looks after day-to-day cleaning. We can recommend an independent cleaner on request; any service is arranged and paid for separately."], ["Care & repairs", "The tenant and landlord meet their respective maintenance and repair obligations under Czech law and the signed lease."]],
    noHotel: "No reception · No daily housekeeping · No linen service · No breakfast",
    footerNote: "65 m² · 3+1 · Prague 8 · by the metro",
    enquiry: "Enquire about this apartment",
  },
  cs: {
    eyebrow: "KANSO SUITES · PRAHA 8 · KOBYLISY · U METRA",
    title: "Kyselova 5",
    lead: "Kompletně zařízený apartmán 3+1 o rozloze 65 m² s balkonem a vlastní infrasaunou. Připravený k nastěhování, na měsíc i déle.",
    facts: [["65 m²", "Podlahová plocha"], ["3+1", "Dispozice"], ["Balkon", "Venkovní prostor"], ["Infrasauna", "Soukromý relax"]],
    introLabel: "Prostor, kde se zabydlíte",
    introTitle: "Pohodlí, soukromí.<br />Vše na dosah.",
    introText: "Kyselova 5 nabízí 65 m² prostoru v Praze 8, v blízkosti metra. Dispozice 3+1 přináší oddělené místnosti pro soukromí, práci i společný čas. Balkon a vlastní infrasauna přidávají místo k odpočinku. Apartmán je kompletně zařízený a vybavený, připravený pro každodenní život od prvního dne.",
    features: [["Prostor", "Dispozice 3+1 nabízí samostatné místnosti pro odpočinek, práci i společný čas."], ["Kuchyně", "Oddělená kuchyň s jídelním prostorem a vybavením pro běžný provoz."], ["Infrasauna", "Vlastní infrasauna pro chvíle klidu a odpočinku."], ["Balkon", "Balkon rozšiřuje obytný prostor o příjemné místo venku."], ["Vybavení", "Kompletně zařízeno a vybaveno, připraveno k nastěhování."], ["Lokalita", "Praktická adresa v Praze 8 v blízkosti metra."]],
    priceTitle: "Plně vybavený apartmán u metra.",
    priceLead: "Měsíční nájemné od 39 990 Kč včetně služeb. Delší pobyty a individuální podmínky sjednáváme po dohodě.",
    priceRows: [["Od 39 990 Kč", "měsíčně · včetně služeb", "delší pobyty po dohodě"]],
    priceNote: "Měsíční nájemné začíná na 39 990 Kč a zahrnuje služby. Přesný rozsah zahrnutých služeb, termín a podmínky potvrdíme v individuální nabídce a smlouvě.",
    calendarTitle: "Hledáte místo pro delší pobyt v Praze?",
    calendarText: "Vyberte předpokládané datum příjezdu a odjezdu a pošlete nám nezávaznou poptávku. Delší pobyty jsou možné po individuální dohodě. Kalendář slouží k poptávce, není napojený na živou dostupnost a nevytváří okamžitou rezervaci. Dostupnost potvrdíme osobně.",
    termsTitle: "Váš vlastní prostor v Praze.",
    termsLead: "Kanso Suites nabízí kompletně zařízený apartmán pro měsíční a delší pobyty. Užijte si samostatné místnosti, balkon, infrasaunu a praktickou polohu u metra. Každý pronájem sjednáváme individuálně.",
    terms: [["Minimální doba", "Jeden celý měsíc. Delší pobyty a individuální podmínky pronájmu sjednáváme po dohodě."], ["Vybavení a předání", "Apartmán se předává kompletně zařízený a vybavený, včetně inventáře a předávacího protokolu."], ["Nájemné a služby", "Měsíční nájemné začíná na 39 990 Kč a zahrnuje služby. Přesný rozsah a platební podmínky budou uvedeny v individuální nabídce a smlouvě."], ["Jistota", "Případná jistota a její výše i podmínky budou sjednány v nájemní smlouvě."], ["Úklid a prádlo", "Není zajištěn průběžný ani závěrečný úklid, výměna ložního prádla, recepce ani jiné hotelové služby. O běžný úklid se stará nájemce. Na požádání můžeme doporučit nezávislou úklidovou službu; případná služba se sjednává a hradí samostatně."], ["Péče a opravy", "Nájemce i pronajímatel plní své povinnosti týkající se údržby a oprav podle českých právních předpisů a uzavřené nájemní smlouvy."]],
    noHotel: "Bez recepce · Bez každodenního úklidu · Bez výměny prádla · Bez snídaní",
    footerNote: "65 m² · 3+1 · Praha 8 · u metra",
    enquiry: "Poptat tento apartmán",
  },
  de: {
    eyebrow: "KANSO SUITES · PRAG 8 · KOBYLISY · AN DER METRO",
    title: "Kyselova 5",
    lead: "Ein vollständig möbliertes 65 m² großes Apartment mit 3+1-Aufteilung, Balkon und privater Infrarotsauna. Bezugsfertig für einen Monat oder länger.",
    facts: [["65 m²", "Wohnfläche"], ["3+1", "Grundriss"], ["Balkon", "Außenbereich"], ["Infrarotsauna", "Private Entspannung"]],
    introLabel: "Raum zum Ankommen",
    introTitle: "Komfort, Privatsphäre.<br />Alles in Reichweite.",
    introText: "Kyselova 5 bietet 65 m² Wohnraum in Prag 8, nahe der Metro. Der 3+1-Grundriss schafft getrennte Räume für Privatsphäre, Arbeit und gemeinsame Zeit. Balkon und private Infrarotsauna bieten zusätzlichen Raum zum Entspannen. Das Apartment ist vollständig möbliert und für den Alltag vom ersten Tag an vorbereitet.",
    features: [["Raum", "Eine 3+1-Aufteilung mit separaten Zimmern für Erholung, Arbeit und gemeinsame Zeit."], ["Küche", "Eine separate Küche mit Essbereich und Ausstattung für den Alltag."], ["Infrarotsauna", "Eine private Infrarotsauna für ruhige Momente und Erholung."], ["Balkon", "Der Balkon erweitert den Wohnraum um einen Platz im Freien."], ["Ausstattung", "Vollständig möbliert und ausgestattet, sofort bezugsbereit."], ["Lage", "Eine praktische Adresse in Prag 8, nahe der Metro."]],
    priceTitle: "Ein komplett ausgestattetes Apartment an der Metro.",
    priceLead: "Die monatliche Miete beginnt bei 39.990 CZK inklusive Services. Längere Aufenthalte und individuelle Bedingungen nach Vereinbarung.",
    priceRows: [["Ab 39.990 CZK", "pro Monat · inklusive Services", "längere Aufenthalte nach Vereinbarung"]],
    priceNote: "Der monatliche Preis beginnt bei 39.990 CZK und umfasst Services. Der genaue Umfang der enthaltenen Leistungen, der Zeitraum und die Bedingungen werden im individuellen Angebot und Vertrag bestätigt.",
    calendarTitle: "Planen Sie einen längeren Aufenthalt in Prag?",
    calendarText: "Wählen Sie Ihr voraussichtliches Ein- und Auszugsdatum und senden Sie uns eine unverbindliche Anfrage. Längere Aufenthalte sind nach individueller Vereinbarung möglich. Der Kalender ist ein Anfrageformular, keine Live-Verfügbarkeitsanzeige und keine Sofortbuchung.",
    termsTitle: "Ihr eigener Raum in Prag.",
    termsLead: "Kanso Suites bietet ein vollständig möbliertes Apartment für monatliche und längere Aufenthalte. Genießen Sie separate Räume, einen Balkon, eine Infrarotsauna und die praktische Lage nahe der Metro. Jede Vermietung wird individuell vereinbart.",
    terms: [["Mindestdauer", "Ein voller Monat. Längere Aufenthalte und individuelle Mietbedingungen werden nach Vereinbarung getroffen."], ["Möblierung & Übergabe", "Das Apartment wird vollständig möbliert und ausgestattet, mit Inventarliste und Übergabeprotokoll übergeben."], ["Miete & Services", "Der monatliche Preis beginnt bei 39.990 CZK und umfasst Services. Der genaue Umfang und die Zahlungsbedingungen werden im individuellen Angebot und Vertrag festgelegt."], ["Kaution", "Eine gegebenenfalls vereinbarte Kaution sowie ihre Höhe und Bedingungen werden im Mietvertrag festgelegt."], ["Reinigung & Wäsche", "Es gibt keine laufende oder abschließende Reinigung, keinen Wäschewechsel, keine Rezeption und keine Hoteldienstleistungen. Die laufende Reinigung übernimmt der Mieter selbst. Auf Anfrage empfehlen wir eine unabhängige Reinigungskraft; diese wird separat vereinbart und bezahlt."], ["Pflege & Reparaturen", "Mieter und Vermieter erfüllen ihre jeweiligen Pflichten zu Instandhaltung und Reparaturen nach tschechischem Recht und dem unterschriebenen Mietvertrag."]],
    noHotel: "Keine Rezeption · Keine tägliche Reinigung · Kein Wäschewechsel · Kein Frühstück",
    footerNote: "65 m² · 3+1 · Prag 8 · an der Metro",
    enquiry: "Apartment anfragen",
  },
};



export function PropertyPage({ locale }: { locale: Locale }) {
  const c = propertyCopy[locale];
  const p = paths[locale];
  return (
    <div lang={locale}>
      <SiteHeader locale={locale} dark page="property"/>
      <main>
        <section className="st-property-hero">
          <div className="st-property-hero-image" role="img" aria-label="Furnished living room of the Kanso Suites apartment at Kyselova 5" />
          <div className="st-property-hero-shade" />
          <div className="st-property-hero-copy">
            <div className="st-eyebrow">{c.eyebrow}</div>
            <h1>{c.title}<span>.</span></h1>
            <p>{c.lead}</p>
          </div>
          <div className="st-property-hero-caption"><span>KANSO SUITES / 001</span><span>STILLMA · 間</span></div>
        </section>

        <section className="st-facts">
          {c.facts.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
        </section>

        <section className="st-section st-property-intro">
          <div className="st-section-number">01 — {c.introLabel}</div>
          <div className="st-intro-grid">
            <h2 dangerouslySetInnerHTML={{ __html: c.introTitle }} />
            <p>{c.introText}</p>
          </div>
        </section>

        <section className="st-gallery-section">
          <div className="st-gallery-heading"><div><div className="st-eyebrow">{locale === "cs" ? "KANSO / 001 · FOTOGRAFIE" : locale === "de" ? "KANSO / 001 · FOTOGRAFIEN" : "KANSO / 001 · PHOTOGRAPHY"}</div><h2>{locale === "cs" ? "Pohled dovnitř." : locale === "de" ? "Ein Blick hinein." : "A closer look."}</h2></div><p>{locale === "cs" ? "Skutečný prostor, skutečné materiály. Bez ilustračních fotografií." : locale === "de" ? "Der echte Raum, echte Materialien. Keine Symbolfotos." : "The actual space, real materials. No stock imagery."}</p></div>
          <PhotoGallery locale={locale} />
        </section>

        <section className="st-section st-feature-list">
          <div className="st-section-number">02 — {locale === "cs" ? "PŘIPRAVENO K BYDLENÍ" : locale === "de" ? "BEREIT ZUM WOHNEN" : "READY FOR EVERYDAY LIFE"}</div>
          <div className="st-feature-intro"><h2>{locale === "cs" ? "Vše na svém místě." : locale === "de" ? "Alles hat seinen Platz." : "Everything in its place."}</h2><p>{locale === "cs" ? "Není třeba nic zařizovat. Byt je připravený pro každodenní užívání od prvního dne." : locale === "de" ? "Sie müssen nichts mehr einrichten. Die Wohnung ist vom ersten Tag an für den Alltag vorbereitet." : "There is no need to furnish it yourself. The apartment is ready for everyday use from the first day."}</p></div>
          <div className="st-feature-grid">{c.features.map(([label, text], i) => <article key={label}><span>0{i + 1}</span><h3>{label}</h3><p>{text}</p></article>)}</div>
        </section>

        <section className="st-pricing" id="pricing">
          <div className="st-pricing-side"><div className="st-eyebrow">{locale === "cs" ? "KANSO SUITES · MĚSÍČNÍ NÁJEM" : locale === "de" ? "KANSO SUITES · MONATLICHE MIETE" : "KANSO SUITES · MONTHLY RENT"}</div><h2>{c.priceTitle}</h2><p>{c.priceLead}</p><p className="st-price-location">{locale === "cs" ? "Kyselova 5 · Praha 8 · 65 m² · 3+1" : locale === "de" ? "Kyselova 5 · Prag 8 · 65 m² · 3+1" : "Kyselova 5 · Prague 8 · 65 m² · 3+1"}</p></div>
          <div className="st-price-table">
            {c.priceRows.map((row, i) => <div className={"st-price-row" + (i === 0 ? " st-price-row--first" : "")} key={row[0]}><span>{row[0]}</span><strong>{row[1]}</strong><small>{row[2]}</small></div>)}
            <p>{c.priceNote}</p>
          </div>
        </section>

        <section className="st-calendar-section" id="availability">
          <div><div className="st-eyebrow">{locale === "cs" ? "KANSO / 001 · POPTÁVKA TERMÍNU" : locale === "de" ? "KANSO / 001 · MIETANFRAGE" : "KANSO / 001 · AVAILABILITY REQUEST"}</div><h2>{c.calendarTitle}</h2><p>{c.calendarText}</p></div>
          <AvailabilityCalendar locale={locale} />
        </section>

        <section className="st-section st-terms" id="rental-terms">
          <div className="st-section-number">03 — {locale === "cs" ? "PODMÍNKY PRONÁJMU" : locale === "de" ? "MIETBEDINGUNGEN" : "RENTAL PRINCIPLES"}</div>
          <div className="st-terms-heading"><h2>{c.termsTitle}</h2><p>{c.termsLead}</p></div>
          <div className="st-no-hotel">{c.noHotel}</div>
          <div className="st-terms-list">{c.terms.map(([label, text], i) => <article key={label}><span>0{i + 1}</span><h3>{label}</h3><p>{text}</p></article>)}</div>
          <p className="st-terms-legal">{locale === "cs" ? "Tento přehled shrnuje základní principy nabídky. Konkrétní práva a povinnosti, účel nájmu, výši plateb, jistotu, dobu nájmu a jeho skončení upraví vždy individuální nájemní smlouva podle českého práva." : locale === "de" ? "Diese Übersicht beschreibt die Grundsätze des Angebots. Die konkreten Rechte und Pflichten, der Mietzweck, Zahlungen, Kaution, Mietdauer und Beendigung werden im individuellen Mietvertrag nach tschechischem Recht geregelt." : "This overview summarises the offer. The specific rights and obligations, residential purpose, payments, deposit, lease term and termination are governed by the individual lease agreement under Czech law."}</p>
        </section>
        <section className="st-final-cta"><div className="st-eyebrow">{c.footerNote}</div><h2>{c.enquiry}</h2><a className="st-link-light" href="#availability">{locale === "cs" ? "Vybrat termín" : locale === "de" ? "Zeitraum auswählen" : "Choose dates"}<span>↗</span></a></section>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
