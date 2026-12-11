import Link from "next/link";
import { AvailabilityCalendar } from "./availability-calendar";

export type Locale = "en" | "cs" | "de";

const paths = {
  en: { home: "/", collection: "/kanso-suites", property: "/kanso-suites/kyselova-5" },
  cs: { home: "/cs", collection: "/cs/kanso-suites", property: "/cs/kanso-suites/kyselova-5" },
  de: { home: "/de", collection: "/de/kanso-suites", property: "/de/kanso-suites/kyselova-5" },
};

const nav = {
  en: { collection: "Apartments", property: "Kyselova 5", enquire: "Enquire" },
  cs: { collection: "Apartmány", property: "Kyselova 5", enquire: "Poptat nájem" },
  de: { collection: "Wohnungen", property: "Kyselova 5", enquire: "Anfrage" },
};

type PageKind = "home" | "collection" | "property";
const localePagePaths: Record<PageKind, Record<Locale, string>> = {
  home: { en: "/", cs: "/cs", de: "/de" },
  collection: { en: "/kanso-suites", cs: "/cs/kanso-suites", de: "/de/kanso-suites" },
  property: { en: "/kanso-suites/kyselova-5", cs: "/cs/kanso-suites/kyselova-5", de: "/de/kanso-suites/kyselova-5" },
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
      <nav className="st-nav" aria-label="Main navigation">
        <Link href={p.collection}>{n.collection}</Link>
        <Link href={p.property}>{n.property}</Link>
      </nav>
      <div className="st-header-end">
        <div className="st-languages" aria-label="Language">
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
    en: { line: "A considered place to call your own.", note: "Residential rentals · Prague, Czech Republic", terms: "Rental principles" },
    cs: { line: "Promyšlený prostor, který můžete nazývat svým.", note: "Nájemní bydlení · Praha, Česká republika", terms: "Principy pronájmu" },
    de: { line: "Ein durchdachter Ort, den Sie Ihr Zuhause nennen können.", note: "Wohnraummiete · Prag, Tschechische Republik", terms: "Mietgrundsätze" },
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
    eyebrow: "STILLMA · KANSO SUITES",
    title: <>Space to<br /><em>settle in.</em></>,
    lead: "Fully furnished homes for one month and longer. Thoughtfully put together, ready for everyday life from the day you arrive.",
    primary: "Explore the apartments",
    secondary: "How we rent",
    introLabel: "A different kind of flexibility",
    introTitle: <>Not a night away.<br />A place to live.</>,
    introText: "Kanso Suites offers furnished residential rentals for people who need a proper home in Prague for a little longer: a project, a new chapter, a move between places, or simply time to decide what comes next.",
    noteTitle: "The essentials are already here.",
    noteText: "A real kitchen, considered storage, a comfortable bed and the everyday things that make a place work. Bring your suitcase; the apartment is prepared for normal living, not a hotel-style visit.",
    locationLabel: "First address · Prague 8",
    locationTitle: "Kyselova 5",
    locationText: "A calm, practical base in Kobylisy, with the city within easy reach and everyday services close by.",
    termsTitle: "Independent living, without hotel routines.",
    termsText: "There is no reception, daily housekeeping or linen service. You have your own apartment and your own rhythm. We can recommend an independent cleaner when needed.",
    cta: "See Kyselova 5",
  },
  cs: {
    eyebrow: "STILLMA · KANSO SUITES",
    title: <>Prostor,<br /><em>kde se zabydlíte.</em></>,
    lead: "Plně zařízené byty k nájmu na měsíc a déle. Promyšlené do každodenního života a připravené k okamžitému užívání.",
    primary: "Prohlédnout apartmány",
    secondary: "Jak pronajímáme",
    introLabel: "Jiný druh flexibility",
    introTitle: <>Ne na pár nocí.<br />Na skutečný život.</>,
    introText: "Kanso Suites nabízí zařízené byty k bydlení pro ty, kteří potřebují v Praze plnohodnotné zázemí na delší dobu: kvůli práci, změně životní situace, stěhování nebo přechodnému období mezi dvěma domovy.",
    noteTitle: "To podstatné už je na místě.",
    noteText: "Plnohodnotná kuchyň, promyšlené úložné prostory, pohodlná postel a vybavení pro běžný den. Stačí si přivézt osobní věci. Byt je připravený k normálnímu bydlení, ne na hotelovou návštěvu.",
    locationLabel: "První adresa · Praha 8",
    locationTitle: "Kyselova 5",
    locationText: "Klidné a praktické zázemí v Kobylisích, s dobrou dostupností města a službami pro každodenní život v okolí.",
    termsTitle: "Vlastní bydlení, bez hotelového režimu.",
    termsText: "Neprovozujeme recepci, pravidelný úklid ani výměnu ložního prádla. Máte svůj byt a vlastní rytmus. Na požádání můžeme doporučit nezávislou úklidovou službu.",
    cta: "Prohlédnout Kyselovu 5",
  },
  de: {
    eyebrow: "STILLMA · KANSO SUITES",
    title: <>Raum zum<br /><em>Ankommen.</em></>,
    lead: "Voll möblierte Wohnungen zur Miete ab einem Monat. Durchdacht für den Alltag und vom ersten Tag an bezugsbereit.",
    primary: "Apartments entdecken",
    secondary: "So vermieten wir",
    introLabel: "Eine andere Art von Flexibilität",
    introTitle: <>Nicht für ein paar Nächte.<br />Ein Zuhause auf Zeit.</>,
    introText: "Kanso Suites bietet möblierte Mietwohnungen für Menschen, die für längere Zeit ein richtiges Zuhause in Prag benötigen – für ein Projekt, einen beruflichen Wechsel, einen Umzug oder eine Übergangsphase.",
    noteTitle: "Das Wesentliche ist bereits da.",
    noteText: "Eine vollwertige Küche, durchdachter Stauraum, ein bequemes Bett und alles, was den Alltag leichter macht. Sie bringen Ihre persönlichen Dinge mit. Die Wohnung ist zum Wohnen vorbereitet, nicht für einen Hotelaufenthalt.",
    locationLabel: "Erste Adresse · Prag 8",
    locationTitle: "Kyselova 5",
    locationText: "Ein ruhiger, praktischer Ausgangspunkt in Kobylisy – mit guter Anbindung an die Stadt und alltäglicher Infrastruktur in der Nähe.",
    termsTitle: "Eigenständig wohnen, ohne Hotelroutine.",
    termsText: "Es gibt keine Rezeption, keine tägliche Reinigung und keinen Wäschewechsel. Sie haben Ihre eigene Wohnung und Ihren eigenen Rhythmus. Auf Wunsch empfehlen wir eine unabhängige Reinigungskraft.",
    cta: "Kyselova 5 ansehen",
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
    eyebrow: "A STILLMA COLLECTION",
    title: "Kanso Suites",
    lead: "Furnished residential apartments in Prague. A thoughtful setting for the months when you need somewhere that feels like yours.",
    blockTitle: "Simplicity is not a look. It is a way of making room.",
    blockText: "Kanso takes its cue from the Japanese idea of kanso: simplicity without excess. We apply it to the practical details of a home — the flow of a room, useful storage, comfortable materials and the absence of things that get in the way.",
    points: [["Space", "A clear layout and room for the routines of everyday life."], ["Material", "Warm wood, tactile surfaces and a restrained natural palette."], ["Use", "Fully furnished and ready to move into, with no hotel-style services attached."]],
    rentTitle: "A monthly home, not a serviced stay.",
    rentText: "Minimum rental term: one month. Each apartment is let under an individual residential lease. Rent is quoted monthly; services and utilities are shown separately in the rental proposal.",
    cta: "View Kyselova 5",
  },
  cs: {
    eyebrow: "KOLEKCE STILLMA",
    title: "Kanso Suites",
    lead: "Zařízené byty k nájmu v Praze. Promyšlené zázemí pro měsíce, kdy potřebujete místo, které můžete nazývat svým domovem.",
    blockTitle: "Jednoduchost není styl. Je to prostor pro podstatné.",
    blockText: "Kanso vychází z japonského principu kanso — jednoduchosti bez přebytků. Přenášíme ho do praktických detailů domova: přirozeného pohybu prostorem, užitečných úložných míst, příjemných materiálů a absence věcí, které překážejí.",
    points: [["Prostor", "Čistá dispozice a místo pro každodenní rytmus."], ["Materiál", "Teplé dřevo, příjemné struktury a střídmá přírodní paleta."], ["Užívání", "Plně zařízený byt připravený k nastěhování, bez hotelových služeb."]],
    rentTitle: "Měsíční nájem, ne servisované ubytování.",
    rentText: "Minimální doba nájmu je jeden měsíc. Každý byt se pronajímá na základě individuální nájemní smlouvy. Nájemné je stanoveno měsíčně; služby a energie jsou v nabídce uvedeny samostatně.",
    cta: "Prohlédnout Kyselovu 5",
  },
  de: {
    eyebrow: "EINE KOLLEKTION VON STILLMA",
    title: "Kanso Suites",
    lead: "Möblierte Mietwohnungen in Prag. Ein durchdachtes Zuhause für die Monate, in denen Sie einen Ort brauchen, der sich nach Ihrem eigenen anfühlt.",
    blockTitle: "Einfachheit ist kein Stil. Sie schafft Platz für das Wesentliche.",
    blockText: "Kanso orientiert sich am japanischen Prinzip der Einfachheit ohne Überfluss. Wir übertragen es auf die praktischen Details eines Zuhauses: klare Wege, nützlichen Stauraum, angenehme Materialien und den Verzicht auf alles, was im Alltag stört.",
    points: [["Raum", "Ein klarer Grundriss und Platz für alltägliche Routinen."], ["Material", "Warmes Holz, fühlbare Oberflächen und eine ruhige Naturpalette."], ["Nutzung", "Voll möbliert und bezugsbereit – ohne Hotelservices."]],
    rentTitle: "Monatliche Miete statt betreuter Unterkunft.",
    rentText: "Die Mindestmietdauer beträgt einen Monat. Jede Wohnung wird auf Grundlage eines individuellen Wohnraummietvertrags vermietet. Die Miete wird monatlich angegeben; Betriebskosten und Energie werden im Angebot separat ausgewiesen.",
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
        <section className="st-kanso-rent">
          <div className="st-kanso-rent-photo" role="img" aria-label="Details of the Kanso Suites interior" />
          <div><div className="st-eyebrow">{locale === "cs" ? "01 / KYSELOVA · PRAHA 8" : locale === "de" ? "01 / KYSELOVA · PRAG 8" : "01 / KYSELOVA · PRAGUE 8"}</div><h2>{c.rentTitle}</h2><p>{c.rentText}</p><Link className="st-link-dark" href={p.property}>{c.cta}<span>↗</span></Link></div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}

const gallery = [
  ["Living, in balance", "Obývací prostor", "Wohnbereich", "0% 0%"],
  ["The kitchen", "Kuchyň", "Küche", "25% 0%"],
  ["A place to gather", "Jídelní kout", "Essbereich", "50% 0%"],
  ["The bedroom", "Ložnice", "Schlafzimmer", "75% 0%"],
  ["Bathroom details", "Koupelna", "Badezimmer", "100% 0%"],
  ["A softer morning", "Světlo a materiál", "Licht und Material", "0% 100%"],
  ["A quiet corner", "Klidný kout", "Eine ruhige Ecke", "25% 100%"],
  ["The hallway", "Předsíň", "Flur", "50% 100%"],
  ["Living details", "Detail obývací části", "Details im Wohnbereich", "75% 100%"],
  ["Everyday textures", "Materiály", "Materialien", "100% 100%"],
] as const;

function PhotoGallery({ locale }: { locale: Locale }) {
  const label = locale === "cs" ? "Vybrané fotografie apartmánu" : locale === "de" ? "Ausgewählte Fotos der Wohnung" : "Selected apartment photographs";
  return (
    <div className="st-photo-grid" aria-label={label}>
      {gallery.map((item, index) => {
        const name = item[locale === "cs" ? 1 : locale === "de" ? 2 : 0];
        return <figure className={"st-photo-card st-photo-card--" + index} key={item[0]}>
          <div className="st-photo" role="img" aria-label={name} style={{ backgroundPosition: item[3] }} />
          <figcaption><span>0{index + 1}</span><strong>{name}</strong></figcaption>
        </figure>;
      })}
    </div>
  );
}

const propertyCopy = {
  en: {
    eyebrow: "KANSO SUITES · PRAGUE 8 · KOBYLISY",
    title: "Kyselova 5",
    lead: "A fully furnished home, ready for everyday life. Available for residential rent from one month.",
    facts: [["25.44 m²", "Interior area"], ["1+kk", "Studio layout"], ["160 × 200 cm", "Double bed"], ["Move-in ready", "Furnished"]],
    introLabel: "A place to settle in",
    introTitle: "A small footprint.<br />A thoughtful everyday.",
    introText: "Kyselova 5 is a carefully arranged studio in Prague 8. The apartment is furnished and equipped for normal day-to-day use, so you can arrive with your personal belongings rather than setting up a home from scratch.",
    features: [["Sleep", "A 160 × 200 cm bed and a calm, separate-feeling sleeping zone."], ["Cook", "A fitted kitchen for everyday meals, not just a kettle and a minibar."], ["Store", "Built-in storage and considered furniture to keep the room clear."], ["Live", "A comfortable living corner, dining space and television."], ["Wash", "A private bathroom with shower and washing-machine provision."], ["Arrive", "Furnished, equipped and prepared for immediate use."]],
    priceTitle: "A better monthly rate for longer leases.",
    priceLead: "Indicative base rent for Kyselova 5. The final offer is confirmed before signing and reflects the agreed lease term.",
    priceRows: [["1–2 months", "21,900 Kč", "per month"], ["3–5 months", "19,900 Kč", "save 9%"], ["6–11 months", "18,900 Kč", "save 14%"], ["12 months+", "17,900 Kč", "save 18%"]],
    priceNote: "Base rent only. Building services and utilities are billed separately as monthly advances and settled under the lease. No extra cleaning or linen fee is built into the rent.",
    calendarTitle: "Choose your intended dates.",
    calendarText: "Send us a rental enquiry with your planned move-in and move-out dates. This calendar is an enquiry tool, not a live availability feed or instant booking. We confirm availability personally.",
    termsTitle: "A residential lease. Your own home.",
    termsLead: "Kanso Suites is offered for residential rent, not as a hotel, guesthouse or serviced accommodation. The relationship is documented in an individual lease agreement.",
    terms: [["Minimum term", "One full month. Longer leases receive a lower monthly base rent."], ["Furniture & equipment", "The apartment is handed over furnished and equipped, with an inventory and handover record."], ["Rent & bills", "Rent is paid monthly in advance. Services and energy advances are stated separately in the contract and settled in accordance with applicable rules."], ["Security deposit", "A refundable security deposit equal to one month's base rent is proposed, subject to the final lease agreement."], ["Cleaning & linen", "No regular or end-of-month cleaning, linen change, reception or hotel service is provided. The tenant looks after day-to-day cleaning. We can recommend an independent cleaner on request; any service is arranged and paid for separately."], ["Care & repairs", "The tenant and landlord meet their respective maintenance and repair obligations under Czech law and the signed lease."] ],
    noHotel: "No reception · No daily housekeeping · No linen service · No breakfast",
    footerNote: "Monthly residential rental · Prague 8",
    enquiry: "Enquire about this apartment",
  },
  cs: {
    eyebrow: "KANSO SUITES · PRAHA 8 · KOBYLISY",
    title: "Kyselova 5",
    lead: "Plně zařízený byt připravený pro každodenní život. K nájmu k bydlení od jednoho měsíce.",
    facts: [["25,44 m²", "Podlahová plocha"], ["1+kk", "Dispozice"], ["160 × 200 cm", "Manželská postel"], ["Připraveno", "Plně zařízeno"]],
    introLabel: "Místo, kde se zabydlíte",
    introTitle: "Malý prostor.<br />Promyšlený každý den.",
    introText: "Kyselova 5 je pečlivě uspořádaná garsonka v Praze 8. Byt je plně zařízený a vybavený pro běžné každodenní užívání. Přijet můžete s osobními věcmi, nikoli se seznamem nákupů do nového bytu.",
    features: [["Spánek", "Postel 160 × 200 cm a klidně oddělená spací zóna."], ["Vaření", "Kuchyňská linka a vybavení pro běžné vaření."], ["Úložné prostory", "Vestavěné skříně a nábytek, díky kterým zůstává prostor přehledný."], ["Každodenní život", "Obývací kout, jídelní místo a televize."], ["Koupelna", "Vlastní koupelna se sprchou a prostorem pro pračku."], ["Nastěhování", "Plně zařízeno, vybaveno a připraveno k okamžitému užívání."]],
    priceTitle: "Delší nájem, výhodnější měsíční cena.",
    priceLead: "Orientační základní nájemné pro Kyselovu 5. Konečná nabídka se potvrdí před podpisem smlouvy podle dohodnuté délky nájmu.",
    priceRows: [["1–2 měsíce", "21 900 Kč", "měsíčně"], ["3–5 měsíců", "19 900 Kč", "sleva 9 %"], ["6–11 měsíců", "18 900 Kč", "sleva 14 %"], ["12 měsíců a více", "17 900 Kč", "sleva 18 %"]],
    priceNote: "Jde o základní nájemné. Zálohy na služby domu a energie se stanoví samostatně ve smlouvě a vyúčtují podle příslušných pravidel. Úklid ani výměna prádla nejsou v nájmu zahrnuty.",
    calendarTitle: "Vyberte si předpokládané termíny.",
    calendarText: "Pošlete nám poptávku s plánovaným začátkem a koncem nájmu. Kalendář slouží k nezávazné poptávce, není napojený na živou dostupnost a nevytváří okamžitou rezervaci. Dostupnost potvrdíme osobně.",
    termsTitle: "Nájem bytu. Vlastní domov.",
    termsLead: "Kanso Suites nabízí byty k nájmu za účelem bydlení, nikoli jako hotel, penzion nebo servisované ubytování. Vztah se sjednává individuální nájemní smlouvou.",
    terms: [["Minimální doba", "Jeden celý měsíc. Při delším nájmu se snižuje měsíční základní nájemné."], ["Vybavení a předání", "Byt se předává plně zařízený a vybavený, včetně inventáře a předávacího protokolu."], ["Nájemné a platby", "Nájemné se hradí měsíčně předem. Zálohy na služby a energie jsou ve smlouvě uvedeny odděleně a vyúčtovávají se podle příslušných pravidel."], ["Jistota", "Navrhovaná vratná jistota činí jedno měsíční základní nájemné; konečné podmínky budou uvedeny v nájemní smlouvě."], ["Úklid a prádlo", "Není zajištěn průběžný ani závěrečný úklid, výměna ložního prádla, recepce ani jiné hotelové služby. O běžný úklid se stará nájemce. Na požádání můžeme doporučit nezávislou úklidovou službu; případná služba se sjednává a hradí samostatně."], ["Péče a opravy", "Nájemce i pronajímatel plní své povinnosti týkající se údržby a oprav podle českých právních předpisů a uzavřené nájemní smlouvy."]],
    noHotel: "Bez recepce · Bez každodenního úklidu · Bez výměny prádla · Bez snídaní",
    footerNote: "Nájem k bydlení · Praha 8",
    enquiry: "Poptat tento byt",
  },
  de: {
    eyebrow: "KANSO SUITES · PRAG 8 · KOBYLISY",
    title: "Kyselova 5",
    lead: "Voll möbliert und für den Alltag vorbereitet. Wohnraummiete ab einem Monat.",
    facts: [["25,44 m²", "Wohnfläche"], ["1+kk", "Studio"], ["160 × 200 cm", "Doppelbett"], ["Bezugsbereit", "Möbliert"]],
    introLabel: "Ein Ort zum Ankommen",
    introTitle: "Kompakter Raum.<br />Durchdacht im Alltag.",
    introText: "Kyselova 5 ist ein sorgfältig eingerichtetes Studio in Prag 8. Die Wohnung ist vollständig möbliert und für den normalen Alltag ausgestattet. Sie bringen Ihre persönlichen Dinge mit – nicht erst eine Einkaufsliste für die Einrichtung.",
    features: [["Schlafen", "Ein Bett mit 160 × 200 cm und ein ruhiger Schlafbereich."], ["Kochen", "Eine Einbauküche für alltägliche Mahlzeiten."], ["Stauraum", "Einbauschränke und durchdachte Möbel halten den Raum übersichtlich."], ["Wohnen", "Eine gemütliche Sitzecke, ein Essplatz und ein Fernseher."], ["Bad", "Eigenes Bad mit Dusche und Anschlussmöglichkeit für eine Waschmaschine."], ["Einzug", "Voll möbliert, ausgestattet und sofort nutzbar."]],
    priceTitle: "Länger mieten. Monatlich weniger zahlen.",
    priceLead: "Orientierungswert für die Nettokaltmiete der Wohnung Kyselova 5. Das endgültige Angebot wird vor Vertragsunterzeichnung anhand der vereinbarten Mietdauer bestätigt.",
    priceRows: [["1–2 Monate", "21.900 CZK", "pro Monat"], ["3–5 Monate", "19.900 CZK", "9 % sparen"], ["6–11 Monate", "18.900 CZK", "14 % sparen"], ["12 Monate+", "17.900 CZK", "18 % sparen"]],
    priceNote: "Grundmiete. Betriebskosten und Energie werden als monatliche Vorauszahlungen separat im Mietvertrag ausgewiesen und nach den geltenden Regeln abgerechnet. Reinigung und Wäschewechsel sind nicht enthalten.",
    calendarTitle: "Wählen Sie Ihren gewünschten Zeitraum.",
    calendarText: "Senden Sie uns eine Mietanfrage mit Ihrem geplanten Einzugs- und Auszugsdatum. Der Kalender ist ein Anfrageformular, keine Live-Verfügbarkeitsanzeige und keine Sofortbuchung. Wir bestätigen die Verfügbarkeit persönlich.",
    termsTitle: "Wohnraummiete. Ihr eigenes Zuhause.",
    termsLead: "Kanso Suites wird zur Wohnraummiete angeboten – nicht als Hotel, Pension oder Serviced Apartment. Das Mietverhältnis wird in einem individuellen Mietvertrag geregelt.",
    terms: [["Mindestdauer", "Ein voller Monat. Bei längerer Mietdauer sinkt die monatliche Grundmiete."], ["Möblierung & Übergabe", "Die Wohnung wird möbliert und ausgestattet mit Inventarliste und Übergabeprotokoll übergeben."], ["Miete & Nebenkosten", "Die Miete wird monatlich im Voraus bezahlt. Betriebskosten und Energie werden im Vertrag separat ausgewiesen und nach den geltenden Regeln abgerechnet."], ["Kaution", "Vorgesehen ist eine rückzahlbare Kaution in Höhe einer monatlichen Grundmiete; die endgültigen Bedingungen stehen im Mietvertrag."], ["Reinigung & Wäsche", "Es gibt keine laufende oder abschließende Reinigung, keinen Wäschewechsel, keine Rezeption und keine Hoteldienstleistungen. Die laufende Reinigung übernimmt der Mieter selbst. Auf Anfrage empfehlen wir eine unabhängige Reinigungskraft; diese wird separat vereinbart und bezahlt."], ["Pflege & Reparaturen", "Mieter und Vermieter erfüllen ihre jeweiligen Pflichten zu Instandhaltung und Reparaturen nach tschechischem Recht und dem unterschriebenen Mietvertrag."]],
    noHotel: "Keine Rezeption · Keine tägliche Reinigung · Kein Wäschewechsel · Kein Frühstück",
    footerNote: "Wohnraummiete · Prag 8",
    enquiry: "Wohnung anfragen",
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
          <div className="st-property-hero-image" role="img" aria-label="Kanso Suites apartment interior" />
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
          <div className="st-pricing-side"><div className="st-eyebrow">{locale === "cs" ? "KANSO SUITES · MĚSÍČNÍ NÁJEM" : locale === "de" ? "KANSO SUITES · MONATLICHE MIETE" : "KANSO SUITES · MONTHLY RENT"}</div><h2>{c.priceTitle}</h2><p>{c.priceLead}</p><p className="st-price-location">{locale === "cs" ? "Kyselova 5 · Praha 8 · 25,44 m²" : locale === "de" ? "Kyselova 5 · Prag 8 · 25,44 m²" : "Kyselova 5 · Prague 8 · 25.44 m²"}</p></div>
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
