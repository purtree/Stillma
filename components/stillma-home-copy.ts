import type { Locale } from "../lib/routing";

type HomeCopy = {
  description: string;
  navigation: { label: string; home: string; approach: string; living: string; story: string; contact: string; language: string; open: string; close: string };
  hero: { label: string; lead: string; link: string; note: string; scroll: string };
  approach: { label: string; title: string; introduction: string; principles: { title: string; text: string }[] };
  living: { label: string; title: string; text: string; detail: string; link: string; caption: string; photoAlt: string; facts: string[] };
  story: { label: string; title: string; paragraphs: string[]; year: string; yearLabel: string };
  contact: { label: string; title: string; text: string; signoff: string };
  footer: { location: string; top: string; privacy: string; privacyText: string; copyright: string };
};

export const stillmaHomeCopy: Record<Locale, HomeCopy> = {
  cs: {
    description: "STILLMA. Méně věcí k řešení, více prostoru pro vlastní život. Poznejte náš přístup a Kanso Suites — zařízené bydlení v Praze na měsíc i déle.",
    navigation: { label: "Hlavní navigace", home: "STILLMA — úvodní stránka", approach: "Náš přístup", living: "Bydlení", story: "Náš příběh", contact: "Napište mi", language: "Jazyk webu", open: "Otevřít navigaci", close: "Zavřít navigaci" },
    hero: { label: "Prostor pro vlastní život", lead: "Ráno, které nemusí začít ve spěchu. Místo, kde se dá soustředit i vypnout. STILLMA začíná u obyčejných věcí, které dělají den příjemnější.", link: "Poznejte Kanso Suites", note: "Čas. Prostor. Pozornost.", scroll: "O něco méně. A o to víc." },
    approach: {
      label: "Náš přístup",
      title: "Nechat místo\ntomu podstatnému.",
      introduction: "Nemusíte vyplnit každou volnou chvíli. Ani každý kout. Zajímá nás, co vám usnadní den — a co už v něm být nemusí.",
      principles: [
        { title: "Vlastní tempo", text: "Někdy potřebujete pracovat. Jindy si uvařit, číst nebo chvíli nic neplánovat. Dobré místo nechává tyhle volby na vás." },
        { title: "Jednoduchost, která funguje", text: "Stůl, u kterého se dá opravdu pracovat. Kuchyň pro běžné vaření. Dost místa na vlastní věci. Začínáme tím, co používáte každý den." },
        { title: "Péče na delší dobu", text: "Při výběru se ptáme, jak věci obstojí v každodenním používání, jak se o ně pečuje a zda je půjde opravit. Dobrý dojem má vydržet i po prvním dni." },
      ],
    },
    living: { label: "STILLMA v každodenním životě", title: "Bydlet.\nPo svém.", text: "Kanso Suites je naše značka zařízeného bydlení v Praze na měsíc i déle. Pro chvíle, kdy chcete mít vlastní zázemí a usadit se v novém rytmu.", detail: "V Kyselově 5 v Kobylisích najdete samostatnou kuchyň, pracovnu, balkon a vlastní infrasaunu. Prostor pro obyčejný den i večer, na který se těšíte.", link: "Prohlédnout Kanso Suites", caption: "Kyselova 5 · Praha 8", photoAlt: "Jídelní stůl a kuchyň v apartmánu Kyselova 5 v Praze", facts: ["Praha", "Od jednoho měsíce", "Vlastní zázemí"] },
    story: { label: "Za STILLMA", title: "Rodinné kořeny.\nVlastní směr.", paragraphs: ["Jmenuji se Petr Urbánek a stojím za STILLMA. Navazuji na rodinné podnikání, které začalo v roce 2001 hledáním dalšího využití pro věci, které ještě nemusely dosloužit.", "STILLMA tomu dává vlastní směr. Záleží mi na tom, aby věci dobře sloužily a domluva byla osobní a srozumitelná. Dnes tenhle přístup uplatňuji v zařízeném bydlení Kanso Suites."], year: "2001", yearLabel: "Začátek rodinného podnikání" },
    contact: { label: "Přímý kontakt", title: "Napište mi,\nco vás zajímá.", text: "K dotazu na bydlení připište i přibližný termín. Pokud vás zajímá STILLMA nebo chcete navrhnout spolupráci, stačí pár řádků.", signoff: "Petr Urbánek · STILLMA" },
    footer: { location: "Z Prahy, po svém.", top: "Zpět nahoru", privacy: "Cookies a kontakt", privacyText: "Na této stránce nepoužíváme analytické ani reklamní cookies. Odkaz na e-mail otevře váš poštovní program; zprávu odešlete až vy sami.", copyright: "Všechna práva vyhrazena." },
  },
  en: {
    description: "STILLMA. Less to manage, more room for life. Discover our approach and Kanso Suites — furnished living in Prague for a month or longer.",
    navigation: { label: "Main navigation", home: "STILLMA home", approach: "Our approach", living: "Living", story: "Our story", contact: "Get in touch", language: "Website language", open: "Open navigation", close: "Close navigation" },
    hero: { label: "Room for life, your way", lead: "A morning without the rush. A place to focus, or switch off. STILLMA starts with the ordinary things that make a day feel better.", link: "Discover Kanso Suites", note: "Time. Space. Attention.", scroll: "A little less. Room for more." },
    approach: {
      label: "Our approach",
      title: "Leave room\nfor what matters.",
      introduction: "Not every free moment needs a plan. Not every corner needs filling. We look at what makes your day easier — and what you can happily do without.",
      principles: [
        { title: "Your own pace", text: "Some days call for work. Others for cooking, reading or making no plans at all. A good place leaves those choices to you." },
        { title: "Simplicity that works", text: "A desk you can actually work at. A kitchen for everyday cooking. Space for your own belongings. We start with the things you use every day." },
        { title: "Care that lasts", text: "When choosing something, we ask how it will stand up to daily use, how to look after it and whether it can be repaired. A good first impression should last beyond the first day." },
      ],
    },
    living: { label: "STILLMA in everyday life", title: "Make room.\nFeel at home.", text: "Kanso Suites is our furnished living brand in Prague, for a month or longer. A base of your own when you need time to settle into a new rhythm.", detail: "At Kyselova 5 in Kobylisy, you’ll find a separate kitchen, a study, a balcony and a private infrared sauna. Room for an ordinary day and an evening to look forward to.", link: "Explore Kanso Suites", caption: "Kyselova 5 · Prague 8", photoAlt: "Dining table and kitchen at the Kyselova 5 apartment in Prague", facts: ["Prague", "One month or longer", "A place of your own"] },
    story: { label: "Behind STILLMA", title: "Family roots.\nOur own direction.", paragraphs: ["I’m Petr Urbánek, the person behind STILLMA. I build on a family business that began in 2001, finding further uses for things that still had life left in them.", "STILLMA gives that background its own direction. I care about how things work in daily life and about clear, personal communication. Today, I put that into practice through Kanso Suites."], year: "2001", yearLabel: "Family business roots" },
    contact: { label: "Direct contact", title: "Write to me.", text: "If you’re asking about an apartment, include your approximate dates. For questions about STILLMA or an idea for working together, a few lines are enough.", signoff: "Petr Urbánek · STILLMA" },
    footer: { location: "From Prague, in our own way.", top: "Back to top", privacy: "Cookies and contact", privacyText: "This page does not use analytics or advertising cookies. Email links open your email application; you choose when to send the message.", copyright: "All rights reserved." },
  },
  de: {
    description: "STILLMA. Weniger organisieren, mehr Raum zum Leben. Entdecken Sie unseren Ansatz und Kanso Suites — möbliertes Wohnen in Prag ab einem Monat.",
    navigation: { label: "Hauptnavigation", home: "STILLMA — Startseite", approach: "Unser Ansatz", living: "Wohnen", story: "Unsere Geschichte", contact: "Kontakt", language: "Sprache der Website", open: "Navigation öffnen", close: "Navigation schließen" },
    hero: { label: "Raum für Ihr eigenes Leben", lead: "Ein Morgen ohne Eile. Ein Ort zum Konzentrieren und Abschalten. STILLMA beginnt bei den alltäglichen Dingen, die einen Tag angenehmer machen.", link: "Kanso Suites entdecken", note: "Zeit. Raum. Aufmerksamkeit.", scroll: "Etwas weniger. Mehr Raum fürs Leben." },
    approach: {
      label: "Unser Ansatz",
      title: "Platz lassen\nfür das Wesentliche.",
      introduction: "Nicht jede freie Stunde braucht einen Plan. Nicht jede Ecke muss gefüllt sein. Uns interessiert, was Ihren Alltag leichter macht — und worauf Sie gut verzichten können.",
      principles: [
        { title: "Ihr eigener Rhythmus", text: "Manchmal steht Arbeit an. Manchmal möchten Sie kochen, lesen oder einfach nichts vorhaben. Ein guter Ort lässt Ihnen diese Wahl." },
        { title: "Einfachheit, die funktioniert", text: "Ein Tisch, an dem Sie wirklich arbeiten können. Eine Küche zum täglichen Kochen. Platz für Ihre eigenen Dinge. Wir beginnen bei dem, was Sie jeden Tag nutzen." },
        { title: "Sorgfalt, die bleibt", text: "Bei der Auswahl fragen wir uns, wie sich Dinge im Alltag bewähren, wie man sie pflegt und ob sie sich reparieren lassen. Ein guter Eindruck soll länger als einen Tag halten." },
      ],
    },
    living: { label: "STILLMA im Alltag", title: "Wohnen.\nAuf Ihre Art.", text: "Kanso Suites ist unsere Marke für möbliertes Wohnen in Prag ab einem Monat. Für Zeiten, in denen Sie ein Zuhause auf Zeit suchen und in einem neuen Rhythmus ankommen möchten.", detail: "In Kyselova 5 in Kobylisy erwarten Sie eine separate Küche, ein Arbeitszimmer, ein Balkon und eine eigene Infrarotsauna. Raum für den Alltag und für einen Abend, auf den Sie sich freuen.", link: "Kanso Suites kennenlernen", caption: "Kyselova 5 · Prag 8", photoAlt: "Esstisch und Küche im Apartment Kyselova 5 in Prag", facts: ["Prag", "Ab einem Monat", "Ein Zuhause auf Zeit"] },
    story: { label: "Hinter STILLMA", title: "Familiäre Wurzeln.\nEin eigener Weg.", paragraphs: ["Ich bin Petr Urbánek und stehe hinter STILLMA. Unser Familienunternehmen begann 2001 damit, Dinge weiterzunutzen, die noch nicht ausgedient hatten.", "Mit STILLMA gehe ich einen eigenen Weg. Mir ist wichtig, dass Dinge im Alltag gut funktionieren und dass Absprachen klar und persönlich bleiben. Heute setze ich diesen Ansatz mit Kanso Suites um."], year: "2001", yearLabel: "Beginn des Familienunternehmens" },
    contact: { label: "Direkter Kontakt", title: "Schreiben Sie mir.", text: "Wenn Sie wegen einer Wohnung anfragen, nennen Sie bitte Ihren ungefähren Zeitraum. Für Fragen zu STILLMA oder eine Idee zur Zusammenarbeit genügen ein paar Zeilen.", signoff: "Petr Urbánek · STILLMA" },
    footer: { location: "Aus Prag. Auf unsere Art.", top: "Nach oben", privacy: "Cookies und Kontakt", privacyText: "Auf dieser Seite verwenden wir keine Analyse- oder Werbe-Cookies. E-Mail-Links öffnen Ihr E-Mail-Programm; Sie entscheiden selbst, wann Sie die Nachricht versenden.", copyright: "Alle Rechte vorbehalten." },
  },
};
