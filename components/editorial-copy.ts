export type EditorialLocale = "cs" | "en" | "de";

type TextItem = { title: string; text: string };
type Question = { question: string; answer: string };

type EditorialCopy = {
  home: {
    eyebrow: string;
    lead: string;
    introTitle: string;
    introText: string;
    principles: TextItem[];
    projectLabel: string;
    projectText: string;
    aboutTitle: string;
    aboutText: string;
    heritage: string;
  };
  collection: {
    lead: string;
    introTitle: string;
    introText: string;
    principles: TextItem[];
    listingText: string;
    listingLabel: string;
    philosophyTitle: string;
    philosophyText: string;
  };
  property: {
    lead: string;
    introTitle: string;
    introText: string;
    features: TextItem[];
    locationTitle: string;
    locationText: string;
    locationLabel: string;
    facts: { value: string; label: string }[];
  };
  shared: {
    primaryCTA: string;
    viewApartment: string;
    learnMore: string;
    galleryTitle: string;
    galleryIntro: string;
    priceTitle: string;
    priceFrom: string;
    pricePeriod: string;
    priceNote: string;
    oneMonth: string;
    processTitle: string;
    process: TextItem[];
    faqTitle: string;
    faq: Question[];
    contactTitle: string;
    contactText: string;
    emailLabel: string;
    footerLine: string;
    usefulLinks: string;
    rentalNote: string;
    mapLink: string;
    directEmail: string;
    enquiryNote: string;
    navigation: {
      home: string;
      apartments: string;
      philosophy: string;
      contact: string;
      main: string;
      language: string;
      skip: string;
      backToApartments: string;
    };
    photoAlt: {
      living: string;
      kitchen: string;
      bedroom: string;
      work: string;
    };
  };
};

// Published offer facts are taken from the existing site. Unconfirmed details
// such as capacity, internet speed, parking and included appliances are omitted.
export const editorialCopy: Record<EditorialLocale, EditorialCopy> = {
  cs: {
    home: {
      eyebrow: "STILLMA · OD ROKU 2001",
      lead: "STILLMA zastřešuje značky a projekty s dlouhodobým pohledem. V Kanso Suites se náš přístup promítá do zařízeného bydlení v Praze: užitečné věci, klidné interiéry a místo pro běžný den.",
      introTitle: "Jednoduchost v každodenním životě.",
      introText: "Stůl, u kterého se dá pracovat. Kuchyň, kde si uvaříte večeři. Pokoj, kde můžete zavřít dveře a odpočinout si. Právě u takových detailů pro nás začíná dobré bydlení.",
      principles: [
        { title: "Vybírat s rozmyslem", text: "U každé věci se ptáme, jak bude sloužit. Funkce, pohodlí a možnost dalšího používání jsou pro nás součástí jednoho rozhodnutí." },
        { title: "Pečovat o to, co máme", text: "Zajímá nás život věcí i po jejich pořízení: údržba, oprava a další využití. Tak chápeme odpovědné zacházení se zdroji." },
        { title: "Nechat prostor životu", text: "Interiér má dát místo vašim návykům. Ranní kávě, práci u stolu i večeru, kdy už nic neplánujete." },
      ],
      projectLabel: "BYDLENÍ V PRAZE · KANSO SUITES",
      projectText: "Zařízené bydlení od jednoho měsíce. V Kyselově 5 najdete 65 m² se samostatnou ložnicí, pracovnou, kuchyní, balkonem a vlastní infrasaunou.",
      aboutTitle: "Za STILLMA.",
      aboutText: "STILLMA je společné zázemí pro značky a projekty z různých oblastí. Spojuje je zájem o to, jak se věci používají, jak dlouho vydrží a co se s nimi stane dál. Na tomto webu představujeme Kanso Suites, naši značku zařízeného bydlení.",
      heritage: "Naše kořeny sahají do roku 2001.",
    },
    collection: {
      lead: "Zařízené bydlení v Praze od jednoho měsíce. Vlastní kuchyň, samostatné místnosti a prostor žít po svém.",
      introTitle: "Na měsíc. Na delší kapitolu.",
      introText: "Na pracovní projekt, při stěhování nebo mezi dvěma adresami. Nájem sjednáváme od jednoho měsíce; jeho délku a podmínky domluvíme podle vašich plánů a dostupnosti apartmánu.",
      principles: [
        { title: "Vlastní rytmus", text: "Kuchyň na běžné vaření, místo k práci a samostatná ložnice. Zázemí pro dny, které mají svůj obvyklý průběh." },
        { title: "Zařízené bydlení", text: "Nábytek a vybavení už jsou na místě. Konkrétní inventář je součástí předání apartmánu." },
        { title: "Přímá domluva", text: "Napište nám, kdy chcete přijet a na jak dlouho. Dostupnost, cenu a podmínky potvrdíme pro váš konkrétní termín." },
      ],
      listingLabel: "APARTMÁN KANSO SUITES · PRAHA 8",
      listingText: "Kyselova 5 v Kobylisích: obývací pokoj, ložnice a samostatná pracovna, k tomu oddělená kuchyň, balkon a infrasauna. Celkem 65 m² v blízkosti metra.",
      philosophyTitle: "Co pro nás znamená Kanso.",
      philosophyText: "Kanso je japonský princip jednoduchosti. V bydlení si ho překládáme prakticky: dobře využitý prostor, vybavení s jasným účelem a dost místa pro člověka, který v něm žije.",
    },
    property: {
      lead: "Zařízený byt 3+1 v pražských Kobylisích. 65 m², balkon, samostatná pracovna a vlastní infrasauna. K pronájmu od jednoho měsíce.",
      introTitle: "Každá část dne má své místo.",
      introText: "Obývací pokoj, samostatná ložnice a pracovna tvoří tři pokoje bytu; kuchyň je zvlášť. Můžete tak zavřít dveře za pracovním dnem a večer strávit jinde než u počítače. K bytu patří také balkon a vlastní infrasauna.",
      features: [
        { title: "Obývací pokoj", text: "Pohovka, televize a místo, kde můžete posedět nebo strávit společný večer." },
        { title: "Ložnice", text: "Samostatný pokoj na spaní, oddělený od pracovního a obývacího prostoru." },
        { title: "Pracovna", text: "Pokoj s pracovním stolkem a pohodlným křeslem. Místo pro váš notebook i chvíli s knihou." },
        { title: "Kuchyň a jídelna", text: "Oddělená kuchyň s jídelním prostorem a vybavením pro každodenní vaření." },
        { title: "Balkon", text: "Vlastní venkovní prostor přímo u bytu. Místo, kam můžete na chvíli vyjít během dne." },
        { title: "Koupelna a infrasauna", text: "Koupelna se sprchou, vlastní infrasauna a samostatná toaleta." },
      ],
      locationTitle: "Kobylisy, Praha 8.",
      locationLabel: "KYSELOVA 5 · PRAHA 8 · U METRA",
      locationText: "Apartmán se nachází v Kyselově ulici v pražských Kobylisích, v blízkosti metra. Přesnou polohu najdete na mapě; snadno si tak ověříte cestu do práce nebo na místa, kam budete pravidelně jezdit.",
      facts: [
        { value: "65 m²", label: "Plocha bytu" },
        { value: "3+1", label: "Tři pokoje a kuchyň" },
        { value: "Balkon", label: "Vlastní místo venku" },
        { value: "Infrasauna", label: "Součást apartmánu" },
      ],
    },
    shared: {
      primaryCTA: "Poptat termín",
      viewApartment: "Prohlédnout Kyselovu 5",
      learnMore: "Poznat Kanso Suites",
      galleryTitle: "Projděte si byt.",
      galleryIntro: "Obývací pokoj, ložnice i samostatná pracovna. Otevřete fotografii a prohlédněte si jednotlivé místnosti zblízka.",
      priceTitle: "Nájem a podmínky.",
      priceFrom: "Od 39 990 Kč",
      pricePeriod: "za měsíc, včetně služeb",
      priceNote: "Konečnou cenu, rozsah zahrnutých služeb, případnou jistotu a platební podmínky potvrdíme v nabídce pro váš termín.",
      oneMonth: "Minimální doba nájmu: jeden měsíc.",
      processTitle: "Jak se domluvíme.",
      process: [
        { title: "Napište nám svůj termín", text: "Vyberte začátek a konec nájmu nebo nám napište přímo. Přidejte, pro kolik osob bydlení hledáte a co potřebujete vědět." },
        { title: "Potvrdíme nabídku", text: "Ověříme dostupnost a pošleme cenu s rozsahem služeb a podmínkami. Prostor je i pro vaše otázky." },
        { title: "Domluvíme předání", text: "Po dohodě na podmínkách následuje nájemní smlouva a předání bytu s inventářem a předávacím protokolem." },
      ],
      faqTitle: "Co je dobré vědět předem.",
      faq: [
        { question: "Na jak dlouho si mohu byt pronajmout?", answer: "Minimální doba nájmu je jeden celý měsíc. Delší nájem domlouváme individuálně podle požadovaného termínu a dostupnosti bytu." },
        { question: "Co zahrnuje uvedená cena?", answer: "Nájemné začíná na 39 990 Kč za měsíc včetně služeb. Jejich přesný rozsah, konečnou cenu a platební podmínky uvedeme v nabídce a nájemní smlouvě." },
        { question: "Zarezervuji byt výběrem termínu?", answer: "Výběrem termínu připravíte nezávaznou e-mailovou poptávku. Kalendář nezobrazuje aktuální obsazenost a sám byt nerezervuje. Dostupnost vám potvrdíme osobně." },
        { question: "Je byt zařízený?", answer: "Ano. Byt se předává zařízený a vybavený, s inventářem a předávacím protokolem. Máte-li požadavek na konkrétní vybavení, napište ho do poptávky." },
        { question: "Jak je to s úklidem a ložním prádlem?", answer: "Běžný úklid zajišťuje nájemce. Průběžný ani závěrečný úklid, výměna prádla, recepce a snídaně nejsou součástí nabídky. Na přání můžeme doporučit nezávislou úklidovou službu; domluva i úhrada probíhají samostatně." },
        { question: "Skládá se vratná jistota?", answer: "Případnou jistotu, její výši a podmínky domluvíme předem a uvedeme v nájemní smlouvě." },
      ],
      contactTitle: "Kdy se chcete nastěhovat?",
      contactText: "Ubytování provozuje Vlastimil Urbánek. Napište mu předpokládaný termín, délku nájmu a počet osob. Ozvat se můžete i bez přesného data.",
      emailLabel: "Provozovatel ubytování · Vlastimil Urbánek",
      footerLine: "Značky a projekty s dlouhodobým pohledem.",
      usefulLinks: "Užitečné odkazy",
      rentalNote: "Tento přehled popisuje nabídku. Konkrétní podmínky, platby, případnou jistotu, péči o byt, dobu nájmu a jeho skončení upravuje individuální nájemní smlouva.",
      mapLink: "Zobrazit na mapě",
      directEmail: "Napsat přímo e-mailem",
      enquiryNote: "Nezávazná poptávka. Dostupnost potvrdíme v odpovědi.",
      navigation: {
        home: "STILLMA – úvodní stránka", apartments: "Apartmány", philosophy: "Náš přístup", contact: "Kontakt", main: "Hlavní navigace", language: "Jazyk", skip: "Přejít na obsah", backToApartments: "Vše o Kanso Suites",
      },
      photoAlt: {
        living: "Obývací pokoj apartmánu Kyselova 5 s pohovkou a televizí",
        kitchen: "Samostatná kuchyň s jídelním prostorem v Kyselově 5",
        bedroom: "Samostatná ložnice v apartmánu Kyselova 5",
        work: "Pracovna s pracovním stolkem a křeslem v Kyselově 5",
      },
    },
  },
  en: {
    home: {
      eyebrow: "STILLMA · SINCE 2001",
      lead: "STILLMA brings together brands and projects with a long view. At Kanso Suites, that means furnished homes in Prague, useful things and room for everyday life.",
      introTitle: "Simplicity in everyday life.",
      introText: "A table where you can work. A kitchen for making dinner. A room where you can close the door and rest. For us, a good home begins with these ordinary details.",
      principles: [
        { title: "Choose with care", text: "We start by asking how something will be used. Function, comfort and its useful life all belong in the same decision." },
        { title: "Look after what we have", text: "We consider what happens after a purchase: maintenance, repair and further use. This is how we think about using resources responsibly." },
        { title: "Leave room for living", text: "A home should make room for your routines. Morning coffee, a day at the desk or an evening with nothing planned." },
      ],
      projectLabel: "LIVING IN PRAGUE · KANSO SUITES",
      projectText: "Furnished homes for a month or longer. At Kyselova 5, 65 m² includes a separate bedroom, study, kitchen, balcony and private infrared sauna.",
      aboutTitle: "Behind STILLMA.",
      aboutText: "STILLMA is a shared home for brands and projects in different fields. We take an interest in how things are used, how long they last and what comes next. Here, we introduce Kanso Suites, our furnished rental brand.",
      heritage: "Our roots go back to 2001.",
    },
    collection: {
      lead: "Furnished homes in Prague for a month or longer. Your own kitchen, separate rooms and space for your daily routine.",
      introTitle: "A month. Or your next chapter.",
      introText: "For a work project, a move to Prague or the time between two addresses. Rentals start at one month. We agree the length and terms around your plans and the apartment’s availability.",
      principles: [
        { title: "Your daily routine", text: "A kitchen for everyday cooking, a place to work and a separate bedroom. The basics for getting on with life in Prague." },
        { title: "Already furnished", text: "Furniture and equipment are in place. The apartment’s inventory forms part of the handover." },
        { title: "A direct conversation", text: "Tell us when you would like to move in and for how long. We confirm availability, price and terms for your dates." },
      ],
      listingLabel: "A KANSO SUITES APARTMENT · PRAGUE 8",
      listingText: "Kyselova 5 in Kobylisy: a living room, bedroom and separate study, plus a kitchen, balcony and infrared sauna. A 65 m² apartment close to the metro.",
      philosophyTitle: "What Kanso means to us.",
      philosophyText: "Kanso is a Japanese principle of simplicity. We put it into practice through useful space, furniture with a clear purpose and room for the person who lives there.",
    },
    property: {
      lead: "A furnished apartment in Prague’s Kobylisy district. 65 m² with a balcony, separate study and private infrared sauna. Available to rent for a month or longer.",
      introTitle: "A place for each part of the day.",
      introText: "The apartment has a living room, separate bedroom and study, with a kitchen of its own. This is what the Czech layout term 3+1 means: three rooms plus a separate kitchen. Close the study door at the end of the day, spend the evening in the living room or step out onto the balcony.",
      features: [
        { title: "Living room", text: "A sofa, television and space to sit down or spend an evening together." },
        { title: "Bedroom", text: "A separate room for sleeping, away from the living and working areas." },
        { title: "Study", text: "A room with a desk and a comfortable armchair. Space for your laptop or a quiet hour with a book." },
        { title: "Kitchen and dining", text: "A separate kitchen with a dining area and equipment for everyday cooking." },
        { title: "Balcony", text: "Your own outdoor space directly off the apartment, for a break during the day." },
        { title: "Bathroom and sauna", text: "A bathroom with a shower, a private infrared sauna and a separate toilet." },
      ],
      locationTitle: "Kobylisy, Prague 8.",
      locationLabel: "KYSELOVA 5 · PRAGUE 8 · NEAR THE METRO",
      locationText: "The apartment is on Kyselova street in Kobylisy, Prague 8, close to the metro. Open the map to see the address and check your route to work or the places you will visit regularly.",
      facts: [
        { value: "65 m²", label: "Apartment area" },
        { value: "3+1", label: "Three rooms + kitchen" },
        { value: "Balcony", label: "Private outdoor space" },
        { value: "Infrared sauna", label: "Inside the apartment" },
      ],
    },
    shared: {
      primaryCTA: "Enquire about dates",
      viewApartment: "View Kyselova 5",
      learnMore: "Meet Kanso Suites",
      galleryTitle: "Look around the apartment.",
      galleryIntro: "The living room, bedroom and separate study. Open a photograph to take a closer look at each room.",
      priceTitle: "Rent and terms.",
      priceFrom: "From CZK 39,990",
      pricePeriod: "per month, including services",
      priceNote: "We confirm the final price, included services, any deposit and payment terms in the offer for your dates.",
      oneMonth: "Minimum rental term: one month.",
      processTitle: "How to arrange your rental.",
      process: [
        { title: "Tell us your dates", text: "Choose your move-in and move-out dates or email us directly. Let us know how many people the apartment is for and what you would like to ask." },
        { title: "Receive your offer", text: "We check availability and send the price, included services and terms. You can ask us about anything you would like to clarify." },
        { title: "Arrange the handover", text: "Once the terms are agreed, we arrange the lease and handover, including an inventory and handover record." },
      ],
      faqTitle: "Before you get in touch.",
      faq: [
        { question: "How long can I rent the apartment for?", answer: "The minimum rental term is one full month. Longer rentals are arranged individually, depending on your dates and the apartment’s availability." },
        { question: "What does the advertised price include?", answer: "Rent starts at CZK 39,990 per month, including services. We set out the exact scope of those services, the final price and payment terms in your offer and lease." },
        { question: "Does choosing dates reserve the apartment?", answer: "Choosing dates prepares a non-binding email enquiry. The calendar does not show live availability or reserve the apartment. We confirm availability personally." },
        { question: "Is the apartment furnished?", answer: "Yes. It is handed over furnished and equipped, with an inventory and handover record. If you need a particular item, mention it in your enquiry." },
        { question: "What about cleaning and bed linen?", answer: "Tenants look after day-to-day cleaning. Ongoing or final cleaning, linen changes, reception and breakfast are not part of the offer. We can recommend an independent cleaner on request; that service is arranged and paid for separately." },
        { question: "Is there a security deposit?", answer: "Any security deposit, its amount and conditions are agreed in advance and included in the lease." },
      ],
      contactTitle: "When would you like to move in?",
      contactText: "Vlastimil Urbánek runs the accommodation. Write to him with your dates, intended rental length and number of people. You can also get in touch without exact dates.",
      emailLabel: "Accommodation operator · Vlastimil Urbánek",
      footerLine: "Brands and projects with a long view.",
      usefulLinks: "Useful links",
      rentalNote: "This overview describes the offer. The individual lease sets out the agreed terms, payments, any deposit, care of the apartment, rental period and termination.",
      mapLink: "View on the map",
      directEmail: "Email us directly",
      enquiryNote: "A non-binding enquiry. We confirm availability in our reply.",
      navigation: {
        home: "STILLMA home", apartments: "Apartments", philosophy: "Our approach", contact: "Contact", main: "Main navigation", language: "Language", skip: "Skip to content", backToApartments: "About Kanso Suites",
      },
      photoAlt: {
        living: "Living room at Kyselova 5 with a sofa and television",
        kitchen: "Separate kitchen and dining area at Kyselova 5",
        bedroom: "Separate bedroom in the Kyselova 5 apartment",
        work: "Study with a desk and armchair at Kyselova 5",
      },
    },
  },
  de: {
    home: {
      eyebrow: "STILLMA · SEIT 2001",
      lead: "STILLMA vereint Marken und Projekte, die langfristig denken. Bei Kanso Suites wird daraus möbliertes Wohnen in Prag: nützliche Dinge, ruhige Räume und Platz für den Alltag.",
      introTitle: "Einfachheit im Alltag.",
      introText: "Ein Tisch zum Arbeiten. Eine Küche, in der das Abendessen entsteht. Ein Zimmer, dessen Tür man schließen kann, um zur Ruhe zu kommen. Für uns beginnt gutes Wohnen bei diesen alltäglichen Details.",
      principles: [
        { title: "Mit Bedacht auswählen", text: "Wir fragen zuerst, wie etwas genutzt wird. Funktion, Komfort und Nutzungsdauer gehören für uns zu derselben Entscheidung." },
        { title: "Bestehendes pflegen", text: "Wir denken über den Kauf hinaus: an Pflege, Reparatur und weitere Nutzung. So verstehen wir den verantwortungsvollen Umgang mit Ressourcen." },
        { title: "Raum zum Leben lassen", text: "Ein Zuhause soll Platz für Ihre Gewohnheiten bieten. Für den Kaffee am Morgen, die Arbeit am Schreibtisch oder einen Abend ohne Pläne." },
      ],
      projectLabel: "WOHNEN IN PRAG · KANSO SUITES",
      projectText: "Möbliertes Wohnen ab einem Monat. In der Kyselova 5 finden Sie auf 65 m² ein separates Schlafzimmer, ein Arbeitszimmer, eine Küche, einen Balkon und eine private Infrarotsauna.",
      aboutTitle: "Hinter STILLMA.",
      aboutText: "STILLMA ist das gemeinsame Dach für Marken und Projekte aus verschiedenen Bereichen. Uns interessiert, wie Dinge genutzt werden, wie lange sie halten und was danach mit ihnen geschieht. Hier stellen wir Kanso Suites vor, unsere Marke für möbliertes Wohnen.",
      heritage: "Unsere Wurzeln reichen bis 2001 zurück.",
    },
    collection: {
      lead: "Möbliertes Wohnen in Prag ab einem Monat. Eine eigene Küche, separate Zimmer und Platz für Ihren Alltag.",
      introTitle: "Für einen Monat. Oder einen neuen Abschnitt.",
      introText: "Für ein berufliches Projekt, den Umzug nach Prag oder die Zeit zwischen zwei Wohnungen. Die Mindestmietdauer beträgt einen Monat. Dauer und Bedingungen stimmen wir mit Ihnen je nach Ihren Plänen und der Verfügbarkeit ab.",
      principles: [
        { title: "Ihr eigener Rhythmus", text: "Eine Küche zum täglichen Kochen, ein Arbeitsplatz und ein separates Schlafzimmer. Alles, um den Alltag in Prag einzurichten." },
        { title: "Bereits eingerichtet", text: "Möbel und Ausstattung sind vor Ort. Eine Inventarliste gehört zur Wohnungsübergabe." },
        { title: "Direkt miteinander sprechen", text: "Schreiben Sie uns, wann und wie lange Sie bleiben möchten. Wir bestätigen Verfügbarkeit, Preis und Bedingungen für Ihren Zeitraum." },
      ],
      listingLabel: "EIN APARTMENT VON KANSO SUITES · PRAG 8",
      listingText: "Kyselova 5 in Kobylisy: Wohnzimmer, Schlafzimmer und separates Arbeitszimmer, dazu Küche, Balkon und Infrarotsauna. Insgesamt 65 m² in der Nähe der Metro.",
      philosophyTitle: "Was Kanso für uns bedeutet.",
      philosophyText: "Kanso ist ein japanisches Prinzip der Einfachheit. Für das Wohnen übersetzen wir es ganz praktisch: sinnvoll genutzter Raum, Möbel mit einer klaren Aufgabe und Platz für den Menschen, der dort lebt.",
    },
    property: {
      lead: "Eine möblierte Wohnung im Prager Stadtteil Kobylisy. 65 m² mit Balkon, separatem Arbeitszimmer und privater Infrarotsauna. Zur Miete ab einem Monat.",
      introTitle: "Ein Platz für jeden Teil des Tages.",
      introText: "Die Wohnung hat ein Wohnzimmer, ein separates Schlafzimmer und ein Arbeitszimmer; die Küche liegt in einem eigenen Raum. Dafür steht die tschechische Bezeichnung 3+1: drei Zimmer und eine separate Küche. Nach der Arbeit können Sie die Tür zum Arbeitszimmer schließen und den Abend im Wohnzimmer oder auf dem Balkon verbringen.",
      features: [
        { title: "Wohnzimmer", text: "Ein Sofa, ein Fernseher und Platz zum Zusammensitzen oder für einen gemeinsamen Abend." },
        { title: "Schlafzimmer", text: "Ein eigener Raum zum Schlafen, getrennt vom Wohn- und Arbeitsbereich." },
        { title: "Arbeitszimmer", text: "Ein Zimmer mit Schreibtisch und bequemem Sessel. Platz für Ihren Laptop oder eine ruhige Stunde mit einem Buch." },
        { title: "Küche und Essbereich", text: "Eine separate Küche mit Essbereich und Ausstattung für das tägliche Kochen." },
        { title: "Balkon", text: "Ein eigener Außenbereich direkt an der Wohnung, um zwischendurch nach draußen zu gehen." },
        { title: "Bad und Sauna", text: "Ein Badezimmer mit Dusche, eine private Infrarotsauna und eine separate Toilette." },
      ],
      locationTitle: "Kobylisy, Prag 8.",
      locationLabel: "KYSELOVA 5 · PRAG 8 · NAHE DER METRO",
      locationText: "Die Wohnung liegt in der Kyselova-Straße in Kobylisy, Prag 8, in der Nähe der Metro. Auf der Karte sehen Sie die genaue Lage und können Ihren Weg zur Arbeit oder zu anderen regelmäßigen Zielen prüfen.",
      facts: [
        { value: "65 m²", label: "Wohnfläche" },
        { value: "3+1", label: "Drei Zimmer und Küche" },
        { value: "Balkon", label: "Eigener Außenbereich" },
        { value: "Infrarotsauna", label: "In der Wohnung" },
      ],
    },
    shared: {
      primaryCTA: "Zeitraum anfragen",
      viewApartment: "Kyselova 5 ansehen",
      learnMore: "Kanso Suites kennenlernen",
      galleryTitle: "Sehen Sie sich um.",
      galleryIntro: "Wohnzimmer, Schlafzimmer und separates Arbeitszimmer. Öffnen Sie ein Foto, um die einzelnen Räume genauer anzusehen.",
      priceTitle: "Miete und Bedingungen.",
      priceFrom: "Ab 39.990 CZK",
      pricePeriod: "pro Monat, inklusive Nebenkosten",
      priceNote: "Den endgültigen Preis, den Umfang der enthaltenen Nebenkosten, eine mögliche Kaution und die Zahlungsbedingungen bestätigen wir im Angebot für Ihren Zeitraum.",
      oneMonth: "Mindestmietdauer: ein Monat.",
      processTitle: "So vereinbaren wir Ihre Miete.",
      process: [
        { title: "Nennen Sie uns Ihren Zeitraum", text: "Wählen Sie Ein- und Auszugsdatum oder schreiben Sie uns direkt. Teilen Sie uns die Personenzahl und Ihre Fragen mit." },
        { title: "Sie erhalten ein Angebot", text: "Wir prüfen die Verfügbarkeit und senden Ihnen Preis, enthaltene Nebenkosten und Bedingungen. Offene Fragen klären wir mit Ihnen." },
        { title: "Wir vereinbaren die Übergabe", text: "Nach der Einigung folgen Mietvertrag und Wohnungsübergabe mit Inventarliste und Übergabeprotokoll." },
      ],
      faqTitle: "Gut zu wissen.",
      faq: [
        { question: "Wie lange kann ich die Wohnung mieten?", answer: "Die Mindestmietdauer beträgt einen vollen Monat. Längere Mietzeiten vereinbaren wir individuell, abhängig vom gewünschten Zeitraum und der Verfügbarkeit." },
        { question: "Was ist im angegebenen Preis enthalten?", answer: "Die Miete beginnt bei 39.990 CZK pro Monat inklusive Nebenkosten. Deren genauen Umfang, den endgültigen Preis und die Zahlungsbedingungen halten wir im Angebot und im Mietvertrag fest." },
        { question: "Reserviere ich die Wohnung mit der Datumsauswahl?", answer: "Mit der Datumsauswahl bereiten Sie eine unverbindliche E-Mail-Anfrage vor. Der Kalender zeigt keine aktuelle Belegung an und reserviert die Wohnung nicht. Wir bestätigen die Verfügbarkeit persönlich." },
        { question: "Ist die Wohnung möbliert?", answer: "Ja. Die Wohnung wird möbliert und ausgestattet übergeben, mit Inventarliste und Übergabeprotokoll. Wenn Sie eine bestimmte Ausstattung benötigen, erwähnen Sie dies bitte in Ihrer Anfrage." },
        { question: "Wie ist es mit Reinigung und Bettwäsche?", answer: "Die laufende Reinigung übernimmt der Mieter. Regelmäßige Reinigung, Endreinigung, Wäschewechsel, Rezeption und Frühstück sind nicht Teil des Angebots. Auf Wunsch können wir eine unabhängige Reinigungskraft empfehlen; deren Leistung wird separat vereinbart und bezahlt." },
        { question: "Ist eine Kaution erforderlich?", answer: "Eine mögliche Kaution sowie ihre Höhe und Bedingungen vereinbaren wir im Voraus und halten sie im Mietvertrag fest." },
      ],
      contactTitle: "Wann möchten Sie einziehen?",
      contactText: "Die Unterkunft wird von Vlastimil Urbánek betrieben. Schreiben Sie ihm Ihren Zeitraum, die gewünschte Mietdauer und die Personenzahl. Sie können sich auch ohne genaue Daten melden.",
      emailLabel: "Betreiber der Unterkunft · Vlastimil Urbánek",
      footerLine: "Marken und Projekte mit langfristigem Blick.",
      usefulLinks: "Nützliche Links",
      rentalNote: "Diese Übersicht beschreibt das Angebot. Der individuelle Mietvertrag regelt die vereinbarten Bedingungen, Zahlungen, eine mögliche Kaution, die Pflege der Wohnung, die Mietdauer und die Beendigung.",
      mapLink: "Auf der Karte ansehen",
      directEmail: "Direkt per E-Mail schreiben",
      enquiryNote: "Unverbindliche Anfrage. Wir bestätigen die Verfügbarkeit in unserer Antwort.",
      navigation: {
        home: "STILLMA Startseite", apartments: "Apartments", philosophy: "Unser Ansatz", contact: "Kontakt", main: "Hauptnavigation", language: "Sprache", skip: "Zum Inhalt springen", backToApartments: "Über Kanso Suites",
      },
      photoAlt: {
        living: "Wohnzimmer der Kyselova 5 mit Sofa und Fernseher",
        kitchen: "Separate Küche mit Essbereich in der Kyselova 5",
        bedroom: "Separates Schlafzimmer in der Wohnung Kyselova 5",
        work: "Arbeitszimmer mit Schreibtisch und Sessel in der Kyselova 5",
      },
    },
  },
};
