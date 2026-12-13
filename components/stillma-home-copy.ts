import type { Locale } from "../lib/routing";

type HomeCopy = {
  description: string;
  navigation: { label: string; home: string; approach: string; living: string; story: string; contact: string; language: string; open: string; close: string };
  hero: { label: string; lead: string; link: string; caption: string; photoAlt: string; scroll: string };
  approach: { label: string; title: string; introduction: string; principles: { title: string; text: string }[] };
  living: { label: string; title: string; text: string; detail: string; link: string; caption: string; photoAlt: string; facts: string[] };
  story: { label: string; title: string; paragraphs: string[]; year: string; yearLabel: string };
  contact: { label: string; title: string; text: string; operatorRole: string; brandRole: string };
  footer: { location: string; top: string; privacy: string; privacyText: string; copyright: string };
};

export const stillmaHomeCopy: Record<Locale, HomeCopy> = {
  "cs": {
    "description": "STILLMA je značka pro bydlení a každodenní život. Věci vybíráme s rozmyslem a zajímá nás, jak slouží. Poznejte náš přístup a Kanso Suites v Praze.",
    "navigation": {
      "label": "Hlavní navigace",
      "home": "STILLMA — úvodní stránka",
      "approach": "Náš přístup",
      "living": "Bydlení",
      "story": "Náš příběh",
      "contact": "Napište nám",
      "language": "Jazyk webu",
      "open": "Otevřít navigaci",
      "close": "Zavřít navigaci"
    },
    "hero": {
      "label": "Bydlení a každodenní život",
      "lead": "Dobře bydlet, věci vybírat s rozmyslem a mít čas i na něco jiného než povinnosti. Na tom stojí STILLMA.",
      "link": "Prohlédnout Kanso Suites",
      "caption": "Kanso Suites · Kyselova 5 · Praha",
      "photoAlt": "Křeslo, dřevěný pracovní stůl a denní světlo v apartmánu Kyselova 5",
      "scroll": "Náš přístup"
    },
    "approach": {
      "label": "Náš přístup",
      "title": "Bydlení, věci\na vlastní čas.",
      "introduction": "Při zařizování bytu i při běžném nákupu si dáváme čas. Zajímá nás, co budeme opravdu používat a jak se o to budeme starat.",
      "principles": [
        {
          "title": "Bydlet po svém",
          "text": "Dobré bydlení poznáte v běžném dni: při vaření, práci nebo obyčejném večeru doma. Záleží na dispozici i na drobnostech — kam dáte své věci, kde se pohodlně posadíte a jak se vám uklízí."
        },
        {
          "title": "Vybírat a starat se",
          "text": "Chceme vědět, kdo věc vyrobil, z čeho je a jak se o ni starat. Když dobře slouží, má cenu ji používat dál. A když je potřeba, zkusit nejdřív opravu."
        },
        {
          "title": "Vlastní čas",
          "text": "Práce a povinnosti dokážou zaplnit celý den. Chceme, aby vedle nich zbyl čas na společné jídlo, procházku nebo odpoledne bez plánu. Každý ho může strávit po svém."
        }
      ]
    },
    "living": {
      "label": "Bydlení od STILLMA",
      "title": "V Praze.\nNa měsíc i déle.",
      "text": "Pod značkou Kanso Suites nabízíme zařízené bydlení v Praze od jednoho měsíce. S vlastní kuchyní a místem na práci, odpočinek i vaše věci.",
      "detail": "V Kyselově 5 v Kobylisích najdete samostatnou kuchyň, pracovnu, balkon a vlastní infrasaunu.",
      "link": "Prohlédnout Kanso Suites",
      "caption": "Kyselova 5 · Praha 8",
      "photoAlt": "Jídelní stůl a kuchyň v apartmánu Kyselova 5 v Praze",
      "facts": [
        "Praha",
        "Od jednoho měsíce",
        "Vlastní zázemí"
      ]
    },
    "story": {
      "label": "Kdo za tím stojí",
      "title": "Začalo to\nv rodině.",
      "paragraphs": [
        "Základy našeho rodinného podnikání položil v roce 2001 můj táta Vlastimil Urbánek, když začal s výkupem a prodejem prázdných tiskových kazet pro další využití. Jmenuji se Petr Urbánek a na jeho práci navazuji značkou STILLMA. Táta je zároveň provozovatelem ubytování Kanso Suites.",
        "Pořád mi dává smysl nejdřív přemýšlet, co už máme a jak to může dál sloužit. S tímhle pohledem buduji STILLMA. A mám rád, když se lidé domluví přímo a vědí, s kým jednají."
      ],
      "year": "2001",
      "yearLabel": "Začátek rodinného podnikání"
    },
    "contact": {
      "label": "Přímý kontakt",
      "title": "Napište nám,\nco vás zajímá.",
      "text": "S bydlením vám pomůže Vlastimil. Ohledně STILLMA nebo spolupráce napište Petrovi.",
      "operatorRole": "Provozovatel ubytování Kanso Suites",
      "brandRole": "STILLMA a spolupráce"
    },
    "footer": {
      "location": "Praha",
      "top": "Zpět nahoru",
      "privacy": "Cookies a kontakt",
      "privacyText": "Na této stránce nepoužíváme analytické ani reklamní cookies. Odkaz na e-mail otevře váš poštovní program; zprávu odešlete až vy sami.",
      "copyright": "Všechna práva vyhrazena."
    }
  },
  "en": {
    "description": "STILLMA is a brand for homes and everyday life. We care about what we choose and how it works. Explore our approach and Kanso Suites in Prague.",
    "navigation": {
      "label": "Main navigation",
      "home": "STILLMA home",
      "approach": "Our approach",
      "living": "Living",
      "story": "Our story",
      "contact": "Get in touch",
      "language": "Website language",
      "open": "Open navigation",
      "close": "Close navigation"
    },
    "hero": {
      "label": "Homes and everyday life",
      "lead": "Live comfortably, choose things with care and make time for more than work and chores. That’s the idea behind STILLMA.",
      "link": "Explore Kanso Suites",
      "caption": "Kanso Suites · Kyselova 5 · Prague",
      "photoAlt": "Armchair, wooden desk and daylight at the Kyselova 5 apartment",
      "scroll": "Our approach"
    },
    "approach": {
      "label": "Our approach",
      "title": "Homes, everyday things\nand time of your own.",
      "introduction": "Whether we’re furnishing a home or buying something small, we take our time. We think about what we’ll actually use and how we’ll look after it.",
      "principles": [
        {
          "title": "A home that works for you",
          "text": "You get to know a home while cooking, working or spending an ordinary evening there. The layout matters, as do the details: where you put your things, where you sit comfortably and how easy it is to clean."
        },
        {
          "title": "Choose and look after it",
          "text": "We want to know who made something, what it’s made from and how to care for it. If it still works well, it’s worth keeping. If it breaks, we want to try repairing it first."
        },
        {
          "title": "Time of your own",
          "text": "Work and chores can fill a whole day. We want room alongside them for a meal together, a walk or an afternoon with no plans. What you do with that time is up to you."
        }
      ]
    },
    "living": {
      "label": "Living with STILLMA",
      "title": "In Prague.\nFor a month or longer.",
      "text": "Through Kanso Suites, we offer furnished living in Prague for a month or longer. With your own kitchen and space to work, rest and keep your belongings.",
      "detail": "At Kyselova 5 in Kobylisy, you’ll find a separate kitchen, a study, a balcony and a private infrared sauna.",
      "link": "Explore Kanso Suites",
      "caption": "Kyselova 5 · Prague 8",
      "photoAlt": "Dining table and kitchen at the Kyselova 5 apartment in Prague",
      "facts": [
        "Prague",
        "One month or longer",
        "A place of your own"
      ]
    },
    "story": {
      "label": "The people behind STILLMA",
      "title": "It began\nwith family.",
      "paragraphs": [
        "My dad, Vlastimil Urbánek, started our family business in 2001, buying and selling empty printer cartridges for reuse. I’m Petr, and I’m building on his work with STILLMA. My dad also runs the accommodation at Kanso Suites.",
        "I still think it makes sense to look at what we already have and how it can keep serving a purpose. That’s the thinking I bring to STILLMA. I also like dealing with people directly and knowing who I’m talking to."
      ],
      "year": "2001",
      "yearLabel": "Our family business began"
    },
    "contact": {
      "label": "Direct contact",
      "title": "Get in touch.",
      "text": "For questions about staying with Kanso Suites, contact Vlastimil. For STILLMA and working together, contact Petr.",
      "operatorRole": "Kanso Suites accommodation operator",
      "brandRole": "STILLMA & collaboration"
    },
    "footer": {
      "location": "Prague",
      "top": "Back to top",
      "privacy": "Cookies and contact",
      "privacyText": "This page does not use analytics or advertising cookies. Email links open your email application; you choose when to send the message.",
      "copyright": "All rights reserved."
    }
  },
  "de": {
    "description": "STILLMA ist eine Marke für Wohnen und Alltag. Uns interessiert, was wir auswählen und wie es sich nutzen lässt. Lernen Sie Kanso Suites in Prag kennen.",
    "navigation": {
      "label": "Hauptnavigation",
      "home": "STILLMA — Startseite",
      "approach": "Unser Ansatz",
      "living": "Wohnen",
      "story": "Unsere Geschichte",
      "contact": "Kontakt",
      "language": "Sprache der Website",
      "open": "Navigation öffnen",
      "close": "Navigation schließen"
    },
    "hero": {
      "label": "Wohnen und Alltag",
      "lead": "Gut wohnen, Dinge mit Bedacht auswählen und Zeit für mehr als Arbeit und Pflichten haben. Das ist die Idee hinter STILLMA.",
      "link": "Kanso Suites ansehen",
      "caption": "Kanso Suites · Kyselova 5 · Prag",
      "photoAlt": "Sessel, Holzschreibtisch und Tageslicht im Apartment Kyselova 5",
      "scroll": "Unser Ansatz"
    },
    "approach": {
      "label": "Unser Ansatz",
      "title": "Wohnen, Dinge\nund Zeit für sich.",
      "introduction": "Ob wir eine Wohnung einrichten oder eine Kleinigkeit kaufen: Wir nehmen uns Zeit. Uns interessiert, was wir tatsächlich nutzen werden und wie wir es pflegen können.",
      "principles": [
        {
          "title": "Wohnen, wie es Ihnen passt",
          "text": "Eine Wohnung lernt man beim Kochen, Arbeiten oder an einem ganz gewöhnlichen Abend kennen. Der Grundriss zählt, ebenso die kleinen Dinge: Wo verstauen Sie Ihre Sachen, wo sitzen Sie bequem und wie leicht lässt sich sauber machen?"
        },
        {
          "title": "Auswählen und pflegen",
          "text": "Wir möchten wissen, wer etwas hergestellt hat, woraus es besteht und wie man es pflegt. Was gut funktioniert, möchten wir weiter nutzen. Und wenn etwas kaputtgeht, möchten wir zuerst eine Reparatur versuchen."
        },
        {
          "title": "Eigene Zeit",
          "text": "Arbeit und Pflichten können den ganzen Tag füllen. Daneben soll Zeit bleiben: für ein gemeinsames Essen, einen Spaziergang oder einen Nachmittag ohne Plan. Was Sie damit anfangen, entscheiden Sie selbst."
        }
      ]
    },
    "living": {
      "label": "Wohnen mit STILLMA",
      "title": "In Prag.\nAb einem Monat.",
      "text": "Unter der Marke Kanso Suites bieten wir möbliertes Wohnen in Prag ab einem Monat an. Mit eigener Küche und Platz zum Arbeiten, Ausruhen und für Ihre Sachen.",
      "detail": "In der Kyselova 5 in Kobylisy finden Sie eine separate Küche, ein Arbeitszimmer, einen Balkon und eine eigene Infrarotsauna.",
      "link": "Kanso Suites ansehen",
      "caption": "Kyselova 5 · Prag 8",
      "photoAlt": "Esstisch und Küche im Apartment Kyselova 5 in Prag",
      "facts": [
        "Prag",
        "Ab einem Monat",
        "Ein Zuhause auf Zeit"
      ]
    },
    "story": {
      "label": "Wer hinter STILLMA steht",
      "title": "Es begann\nin der Familie.",
      "paragraphs": [
        "Mein Vater Vlastimil Urbánek begann 2001 mit dem An- und Verkauf leerer Druckerkartuschen zur Wiederverwendung und legte damit den Grundstein für unser Familienunternehmen. Ich bin Petr und knüpfe mit STILLMA an seine Arbeit an. Mein Vater betreibt außerdem die Unterkünfte von Kanso Suites.",
        "Ich finde es nach wie vor sinnvoll, zuerst zu schauen, was wir schon haben und wie es uns weiter dienen kann. Mit diesem Gedanken baue ich STILLMA auf. Mir ist außerdem wichtig, sich direkt verständigen zu können und zu wissen, mit wem man spricht."
      ],
      "year": "2001",
      "yearLabel": "Beginn des Familienunternehmens"
    },
    "contact": {
      "label": "Direkter Kontakt",
      "title": "Schreiben Sie uns.",
      "text": "Bei Fragen zum Wohnen bei Kanso Suites hilft Ihnen Vlastimil weiter. Für STILLMA und eine Zusammenarbeit wenden Sie sich an Petr.",
      "operatorRole": "Betreiber der Unterkünfte von Kanso Suites",
      "brandRole": "STILLMA & Zusammenarbeit"
    },
    "footer": {
      "location": "Prag",
      "top": "Nach oben",
      "privacy": "Cookies und Kontakt",
      "privacyText": "Auf dieser Seite verwenden wir keine Analyse- oder Werbe-Cookies. E-Mail-Links öffnen Ihr E-Mail-Programm; Sie entscheiden selbst, wann Sie die Nachricht versenden.",
      "copyright": "Alle Rechte vorbehalten."
    }
  }
};
