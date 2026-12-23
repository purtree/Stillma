import type { Locale } from "../lib/routing";

export const photoCount = 28;
export const kyselovaAreaM2 = 63;
export const address = "Kyselova 1188/5";
export const mapURL = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address + ", 182 00 Praha 8, Czechia");
export const routeURL = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(address + ", 182 00 Praha 8, Czechia") + "&travelmode=transit";

type Pair = [string, string];
type Copy = {
  nav: { approach: string; story: string; contact: string; label: string; language: string; open: string; close: string; top: string; privacy: string; privacyText: string };
  city: string; rentLabel: string; contact: string; enquire: string; view: string;
  from: string; perMonth: string; minimum: string; size: string; priceLabel: string;
  photos: string; rooms: string; location: string; map: string; route: string;
  collection: { title: string; why: string; meaning: string; examples: Pair[]; listing: string; see: string; ask: string };
  property: { desc: string; tour: string; features: Pair[]; neighbourhood: string; transport: string; park: string; cost: string; faq: Pair[]; ask: string; dates: string; };
  alt: { dining: string; kitchen: string; workspace: string; living: string; sofa: string; bedroom: string; balcony: string; sauna: string; detail: string; entry: string };
};
export const editorialCopy: Record<Locale, Copy> = {
  cs: {
    nav: { approach: "Náš přístup", story: "Náš příběh", contact: "Kontakt", label: "Hlavní navigace", language: "Jazyk", open: "Otevřít menu", close: "Zavřít menu", top: "Zpět nahoru", privacy: "Soukromí a cookies", privacyText: "Web nepoužívá analytické ani reklamní cookies. Údaje z formuláře zůstávají ve vašem prohlížeči, dokud je sami nezkopírujete nebo nepředáte poštovní aplikaci. E-mail odesíláte vy." },
    city: "Praha", rentLabel: "Dotazy k pronájmu", contact: "Máte-li zájem o pronájem bytu nebo o prohlídku, napište prosím Vlastimilu Urbánkovi.",
    enquire: "Poptat pronájem", view: "Prohlédnout byt", from: "Od 39 990 Kč", perMonth: "měsíčně včetně služeb", minimum: "Od 1 měsíce", size: "3+1", priceLabel: "Nájem a podmínky",
    photos: "Fotografie", rooms: "Vybavení", location: "Okolí", map: "Otevřít v Mapách Google", route: "Naplánovat cestu",
    collection: {
      title: "Designový apartmán v Praze k pronájmu od jednoho měsíce.",
      why: "Co znamená Kanso?",
      meaning: "Japonské slovo kanso znamená jednoduchost. U nás v Kyselově začíná tím, že před večeří nemusíte ze stolu sklízet počítač.",
      examples: [
        ["Když zavřete dveře pracovny", "Notebook i poznámky mohou zůstat na stole. V kuchyni je druhý stůl, u kterého se můžete rovnou posadit k večeři."],
        ["Kam s věcmi z kufru", "Kabáty a tašky můžete pověsit v předsíni. Na oblečení je tu vestavěná skříň a v ložnici další zásuvky."],
        ["Večer doma", "Za skleněnými dveřmi v koupelně je vlastní infrasauna. O pár kroků dál čeká na balkoně dvojice křesel."]
      ],
      listing: "Kuchyň s kulatým stolem, samostatná pracovna a ložnice. Z obývacího pokoje vyjdete přímo na balkon. V koupelně najdete i vlastní infrasaunu.",
      see: "Prohlédnout Kyselovu 5", ask: "Zajímá vás konkrétní termín?"
    },
    property: {
      desc: "Zařízený byt 3+1 u metra Ládví se samostatnou pracovnou, balkonem a vlastní infrasaunou.", tour: "Projděte si byt", features: [
        ["Obývací pokoj a balkon", "Rohová pohovka, televize a vstup na balkon se dvěma křesly a stolkem."],
        ["Samostatná kuchyň", "Trouba, varná deska, pracovní plocha a kulatý jídelní stůl u okna."],
        ["Ložnice", "Dvoulůžko s lampičkami na obou stranách a úložný prostor se zásuvkami."],
        ["Pracovna", "Stůl u okna, pracovní židle a křeslo na čtení v samostatném pokoji."],
        ["Koupelna a infrasauna", "Sprchový kout, umyvadlo se zásuvkami a vlastní infrasauna. Toaleta je zvlášť."],
        ["Předsíň", "Vestavěné skříně, věšáky a lavice na přezouvání."]
      ],
      neighbourhood: "Kobylisy, Praha 8", transport: "Na metro Ládví dojdete pěšky. Linkou C se bez přestupu dostanete na Florenc, hlavní nádraží i k Muzeu. Nedaleko bytu sídlí také několik ústavů Akademie věd ČR.", park: "Na procházku nebo na běh můžete zamířit do nedalekého Ďáblického háje.", cost: "Minimální doba nájmu je jeden měsíc. Přesnou cenu, rozpis služeb a případnou vratnou jistotu vám Vlastimil potvrdí před podpisem smlouvy.",
      faq: [
        ["Hledám ubytování v Praze na měsíc. Můžu si pronajmout celý byt?", "Ano. Na měsíc i déle si pronajmete celý byt v Kobylisích včetně pracovny a infrasauny. Nájem sjednáváme na základě nájemní smlouvy. Jednotlivé noci nenabízíme."],
        ["Co je v ceně?", "Částka zahrnuje nájemné a služby spojené s užíváním bytu. Jejich rozsah, způsob úhrady a konečnou cenu pro váš termín dostanete v písemné nabídce."],
        ["Můžu si byt nejdřív prohlédnout?", "Napište přímo Vlastimilu Urbánkovi a navrhněte, kdy by vám prohlídka vyhovovala. Přesné datum nastěhování zatím znát nemusíte."],
        ["Jak probíhá předání bytu?", "Po domluvě na termínu a podmínkách podepíšeme nájemní smlouvu. Při předání společně projdeme byt, jeho vybavení i předávací protokol."],
        ["Kdo se stará o úklid?", "O běžný úklid a praní se stará nájemce. Pravidelný úklid, závěrečný úklid ani výměna prádla nejsou součástí nájmu. Na požádání můžeme doporučit nezávislou úklidovou službu."],
        ["Jak zjistím, jestli je byt volný?", "Stačí poslat přibližné datum nastěhování a délku nájmu. Dostupnost potvrdí Vlastimil e-mailem. Výběr termínu ve formuláři je nezávazný."]
      ],
      ask: "Kdy se chcete nastěhovat?", dates: "Znáte už termín? Připravte si zprávu ve formuláři. Pokud ho zatím jen odhadujete, stačí napsat přímo.",
    },
    alt: { dining: "Kulatý jídelní stůl a průhled do obývacího pokoje", kitchen: "Kuchyň s dřevěnými skříňkami u jídelního stolu", workspace: "Pracovna s křeslem a stolem u okna", living: "Obývací pokoj s výhledem na balkon", sofa: "Olivově zelená pohovka v obývacím pokoji", bedroom: "Ložnice s dvoulůžkem a lampičkami", balcony: "Křesla a stolek na balkoně s výhledem na Kobylisy", sauna: "Dřevěná infrasauna v koupelně", detail: "Jídelní stůl zblízka", entry: "Vestavěné skříně v předsíni" }
  },
  en: {
    nav: { approach: "Our approach", story: "Our story", contact: "Contact", label: "Main navigation", language: "Language", open: "Open menu", close: "Close menu", top: "Back to top", privacy: "Privacy and cookies", privacyText: "This site uses no analytics or advertising cookies. The details you enter in the form stay in your browser until you copy them or open a draft in your email app. You decide when to send it." },
    city: "Prague", rentLabel: "Rental enquiries", contact: "If you’d like to rent the apartment or arrange a viewing, please email Vlastimil Urbánek.",
    enquire: "Rental enquiry", view: "View apartment", from: "From CZK 39,990", perMonth: "per month including service charges", minimum: "1 month minimum", size: "1 bedroom + study", priceLabel: "Rent and terms",
    photos: "Photos", rooms: "Rooms", location: "Neighbourhood", map: "Open in Google Maps", route: "Plan your journey",
    collection: {
      title: "A boutique apartment in Prague for a month or longer.",
      why: "What does Kanso mean?",
      meaning: "Kanso means simplicity in Japanese. At Kyselova, it’s as simple as leaving your work on the desk when you sit down to dinner.",
      examples: [
        ["Close the study door", "Leave your laptop and notes on the desk. There’s a separate table in the kitchen, ready for dinner."],
        ["Unpack your suitcase", "Hang coats and bags by the front door. There’s a built-in wardrobe in the hall and extra drawers in the bedroom."],
        ["An evening at home", "Behind the glass door in the bathroom is your own infrared sauna. A few steps away, there are two chairs out on the balcony."]
      ],
      listing: "The apartment has a kitchen with a round dining table, a separate study and a bedroom. The living room opens onto the balcony, and the bathroom has its own infrared sauna.",
      see: "Explore Kyselova 5", ask: "Have dates in mind?"
    },
    property: {
      desc: "A furnished one-bedroom apartment near Ládví metro with a separate study, balcony and private infrared sauna.", tour: "Explore the apartment", features: [
        ["Living room and balcony", "A corner sofa, a TV and a door onto the balcony, where there are two chairs and a small table."],
        ["Separate kitchen", "An oven, hob and worktop, with a round dining table by the window."],
        ["Bedroom", "A double bed with a reading light on each side and drawers for your clothes."],
        ["Study", "A desk and chair by the window, with a separate armchair for reading."],
        ["Bathroom and infrared sauna", "A shower, a basin with drawers underneath and a private infrared sauna. The toilet is separate."],
        ["Entrance hall", "Built-in cupboards, coat hooks and a bench for taking off your shoes."]
      ],
      neighbourhood: "Kobylisy, Prague 8", transport: "You can walk to Ládví metro station. Line C takes you straight to Florenc, Hlavní nádraží (the main railway station) and Muzeum. Several research institutes of the Czech Academy of Sciences are nearby.", park: "For a walk or a run, head to the nearby woods of Ďáblický háj.", cost: "The minimum rental period is one month. Before you sign the tenancy agreement, Vlastimil will confirm the final price, give you a breakdown of service charges and let you know if a refundable deposit is required.",
      faq: [
        ["Can I rent the whole apartment for one month?", "Yes. The lease covers the entire apartment in Kobylisy, including the study and infrared sauna. The minimum rental term is one month. We do not offer nightly bookings."],
        ["What’s included in the price?", "The monthly price includes rent and service charges. Your written offer will list the charges covered, how to pay and the final price for your dates."],
        ["Can I view the apartment first?", "Email Vlastimil Urbánek with a time that would suit you. You don’t need to know your exact move-in date yet."],
        ["What happens when I move in?", "Once we’ve agreed on dates and terms, we’ll sign the tenancy agreement. At the handover, we’ll walk through the apartment together and check the inventory and handover report."],
        ["Who takes care of cleaning?", "As the tenant, you look after day-to-day cleaning and laundry. Regular cleaning, end-of-tenancy cleaning and linen changes are not included. We can recommend an independent cleaner on request."],
        ["How do I check availability?", "Send your approximate move-in date and how long you’d like to rent the apartment. Vlastimil will confirm availability by email. Choosing dates in the form doesn’t commit you to anything."]
      ],
      ask: "When would you like to move in?", dates: "If you know your dates, use the form to draft an email. If you’re still working them out, feel free to email us directly.",
    },
    alt: { dining: "Round dining table with a view into the living room", kitchen: "Kitchen with wooden cupboards beside the dining table", workspace: "Study with an armchair and a desk by the window", living: "Living room looking out onto the balcony", sofa: "Olive green sofa in the living room", bedroom: "Bedroom with a double bed and reading lights", balcony: "Chairs and a small table on the balcony overlooking Kobylisy", sauna: "Wooden infrared sauna in the bathroom", detail: "Close-up of the dining table", entry: "Built-in cupboards in the entrance hall" }
  },
  de: {
    nav: { approach: "Unser Ansatz", story: "Unsere Geschichte", contact: "Kontakt", label: "Hauptnavigation", language: "Sprache", open: "Menü öffnen", close: "Menü schließen", top: "Nach oben", privacy: "Datenschutz und Cookies", privacyText: "Diese Website verwendet keine Analyse- oder Werbe-Cookies. Ihre Eingaben bleiben im Browser, bis Sie sie kopieren oder einen Entwurf in Ihrem E-Mail-Programm öffnen. Sie entscheiden selbst, wann Sie die Nachricht versenden." },
    city: "Prag", rentLabel: "Fragen zur Miete", contact: "Wenn Sie die Wohnung mieten oder besichtigen möchten, schreiben Sie bitte an Vlastimil Urbánek.",
    enquire: "Mietanfrage", view: "Wohnung ansehen", from: "Ab 39.990 CZK", perMonth: "pro Monat inkl. Nebenkosten", minimum: "Ab 1 Monat", size: "3 Zimmer", priceLabel: "Miete und Konditionen",
    photos: "Fotos", rooms: "Ausstattung", location: "Umgebung", map: "In Google Maps öffnen", route: "Route planen",
    collection: {
      title: "Ein möbliertes Design-Apartment in Prag ab einem Monat.",
      why: "Was bedeutet Kanso?",
      meaning: "Das japanische Wort Kanso bedeutet Einfachheit. In der Kyselova zeigt sie sich zum Beispiel darin, was Sie abends einfach liegen lassen können.",
      examples: [
        ["Nach Feierabend", "Laptop und Notizen bleiben auf dem Schreibtisch. In der Küche können Sie sich direkt zum Abendessen an den Tisch setzen."],
        ["Den Koffer auspacken", "Mäntel und Taschen finden an den Haken im Flur Platz. Für Ihre Kleidung gibt es dort einen Einbauschrank und im Schlafzimmer weitere Schubladen."],
        ["Ein Abend zu Hause", "Hinter der Glastür im Bad liegt Ihre eigene Infrarotsauna. Ein paar Schritte weiter stehen zwei Sessel auf dem Balkon."]
      ],
      listing: "Eine Küche mit rundem Esstisch, ein separates Arbeitszimmer und ein Schlafzimmer. Vom Wohnzimmer aus gelangen Sie direkt auf den Balkon. Im Bad gibt es eine eigene Infrarotsauna.",
      see: "Kyselova 5 ansehen", ask: "Haben Sie schon einen Zeitraum im Blick?"
    },
    property: {
      desc: "Möblierte Wohnung mit Arbeitszimmer, Balkon und eigener Infrarotsauna nahe der Metrostation Ládví.", tour: "Rundgang durch die Wohnung", features: [
        ["Wohnzimmer und Balkon", "Ecksofa, Fernseher und Zugang zum Balkon mit zwei Sesseln und einem kleinen Tisch."],
        ["Separate Küche", "Backofen, Kochfeld und Arbeitsfläche. Am Fenster steht ein runder Esstisch."],
        ["Schlafzimmer", "Doppelbett mit Leselampen auf beiden Seiten und Schubladen für Ihre Kleidung."],
        ["Arbeitszimmer", "Ein eigenes Zimmer mit Schreibtisch am Fenster, Schreibtischstuhl und Lesesessel."],
        ["Bad und Infrarotsauna", "Dusche, Waschbecken mit Unterschrank und eigene Infrarotsauna. Das WC ist separat."],
        ["Flur", "Einbauschränke, Garderobenhaken und eine Bank zum Schuhewechseln."]
      ],
      neighbourhood: "Kobylisy, Prag 8", transport: "Die Metrostation Ládví erreichen Sie zu Fuß. Mit der Linie C fahren Sie ohne Umsteigen nach Florenc, zum Hauptbahnhof (Hlavní nádraží) und zur Station Muzeum. In der Nähe liegen auch mehrere Institute der Tschechischen Akademie der Wissenschaften.", park: "Zum Spazierengehen oder Joggen bietet sich das nahe Waldgebiet Ďáblický háj an.", cost: "Die Mindestmietdauer beträgt einen Monat. Vor Vertragsabschluss nennt Ihnen Vlastimil die genaue Miete, schlüsselt die Nebenkosten auf und klärt mit Ihnen, ob eine Kaution anfällt.",
      faq: [
        ["Kann ich die ganze Wohnung für einen Monat mieten?", "Ja. Sie mieten die gesamte Wohnung in Kobylisy einschließlich Arbeitszimmer und Infrarotsauna. Der Mietvertrag läuft mindestens einen Monat. Einzelne Übernachtungen bieten wir nicht an."],
        ["Was ist im Preis enthalten?", "Der monatliche Betrag umfasst die Miete und die Nebenkosten. Im schriftlichen Angebot finden Sie die enthaltenen Nebenkosten, die Zahlungsbedingungen und den endgültigen Preis für Ihren Mietzeitraum."],
        ["Kann ich die Wohnung vorher besichtigen?", "Schreiben Sie direkt an Vlastimil Urbánek und schlagen Sie einen passenden Besichtigungstermin vor. Den genauen Einzugstermin müssen Sie dafür noch nicht kennen."],
        ["Wie läuft die Wohnungsübergabe ab?", "Sobald wir uns über Zeitraum und Konditionen einig sind, unterzeichnen wir den Mietvertrag. Bei der Übergabe gehen wir gemeinsam durch die Wohnung und prüfen die Ausstattung und das Übergabeprotokoll."],
        ["Wer kümmert sich um die Reinigung?", "Während der Mietzeit kümmern Sie sich selbst um die Reinigung und die Wäsche. Regelmäßige Reinigung, Endreinigung und Wäschewechsel sind im Preis nicht enthalten. Auf Wunsch empfehlen wir Ihnen einen unabhängigen Reinigungsdienst."],
        ["Wie erfahre ich, ob die Wohnung frei ist?", "Schicken Sie uns Ihren ungefähren Einzugstermin und die gewünschte Mietdauer. Vlastimil bestätigt die Verfügbarkeit per E-Mail. Die Auswahl der Daten im Formular ist unverbindlich."]
      ],
      ask: "Wann möchten Sie einziehen?", dates: "Sie kennen Ihren Mietzeitraum schon? Dann können Sie Ihre E-Mail im Formular vorbereiten. Sonst schreiben Sie uns einfach direkt.",
    },
    alt: { dining: "Runder Esstisch mit Blick ins Wohnzimmer", kitchen: "Küche mit Holzschränken am Esstisch", workspace: "Arbeitszimmer mit Sessel und Schreibtisch am Fenster", living: "Wohnzimmer mit Blick auf den Balkon", sofa: "Olivgrünes Sofa im Wohnzimmer", bedroom: "Schlafzimmer mit Doppelbett und Leselampen", balcony: "Sessel und kleiner Tisch auf dem Balkon mit Blick auf Kobylisy", sauna: "Infrarotsauna aus Holz im Bad", detail: "Nahaufnahme des Esstischs", entry: "Einbauschränke im Flur" }
  },
  ja: {
    nav: {
      approach: "私たちの考え方", story: "家族の歩み", contact: "お問い合わせ",
      label: "メインナビゲーション", language: "言語を選ぶ", open: "メニューを開く", close: "メニューを閉じる", top: "ページの先頭へ",
      privacy: "プライバシーとCookie",
      privacyText: "当サイトでは、アクセス解析や広告のためのCookieは使用していません。フォームの入力内容は、コピーするかメールアプリで下書きを開くまで、お使いのブラウザ内にとどまります。メールはご自身で内容を確認してから送信してください。"
    },
    city: "プラハ", rentLabel: "入居・内見のご相談",
    contact: "ご入居や内見については、Vlastimil Urbánek までメールでお問い合わせください。",
    enquire: "入居のご相談", view: "物件の詳細を見る", from: "月額39,990 CZK〜", perMonth: "諸費用込み",
    minimum: "1か月から", size: "寝室＋書斎", priceLabel: "賃料と契約条件",
    photos: "写真", rooms: "間取り・設備", location: "周辺環境", map: "Google マップで見る", route: "経路を調べる",
    collection: {
      title: "プラハで、ひと月から暮らせる家具付きの住まい。",
      why: "「簡素」ということ",
      meaning: "たとえば、夕食のたびにパソコンを片づけなくていいこと。Kanso Suites の名前に込めた「簡素」は、そんな日々の小さな工夫に表れています。",
      examples: [
        ["書斎の扉を閉めて", "パソコンもノートも、机に広げたままで。キッチンには、夕食を並べるための丸いテーブルがあります。"],
        ["荷ほどきのあと", "コートやバッグは玄関のフックへ。衣類は、玄関の造り付けの収納と寝室の引き出しにしまえます。"],
        ["夜のひととき", "浴室のガラス扉の奥には、専用の赤外線サウナ。体が温まったら、椅子が二脚並ぶバルコニーでひと休み。"]
      ],
      listing: "丸い食卓のあるキッチン。寝室とは別に、窓辺に机を置いた書斎があります。リビングからはバルコニーへ。浴室には専用の赤外線サウナを備えています。",
      see: "Kyselova 5 を見る", ask: "入居のご希望はいつ頃ですか？"
    },
    property: {
      desc: "地下鉄C線Ládví駅近くの家具付き賃貸住宅。独立した書斎とバルコニー、専用の赤外線サウナがあります。",
      tour: "写真で見る室内",
      features: [
        ["リビングとバルコニー", "リビングにはL字型のソファとテレビ。バルコニーには小さなテーブルと椅子が二脚あります。"],
        ["独立したキッチン", "オーブンとコンロ、調理台を備え、窓辺には丸いダイニングテーブルを置きました。"],
        ["寝室", "ダブルベッドの両側に読書灯があり、衣類をしまえる引き出しも備えています。"],
        ["書斎", "窓辺のデスクとワークチェアのほかに、読書用の一人掛けの椅子があります。"],
        ["浴室と赤外線サウナ", "シャワーブース、収納付きの洗面台、専用の赤外線サウナがあります。トイレは別室です。"],
        ["玄関", "造り付けの収納とコート掛け、靴の脱ぎ履きに便利なベンチがあります。"]
      ],
      neighbourhood: "プラハ8区・Kobylisy",
      transport: "地下鉄C線のLádví駅まで徒歩圏内です。Florenc駅、プラハ中央駅（Hlavní nádraží）、Muzeum駅へは乗り換えなしで行けます。近隣にはチェコ科学アカデミーの研究所がいくつかあります。",
      park: "散歩やジョギングには、近くの森「Ďáblický háj」がおすすめです。",
      cost: "契約期間は1か月からです。ご希望の期間の総額と諸費用の内訳、保証金の有無や金額は、ご契約前に Vlastimil Urbánek からお知らせします。",
      faq: [
        ["1か月だけでも借りられますか？", "はい。書斎や赤外線サウナを含む住戸全体を、1か月から賃貸借契約でお貸ししています。1泊単位のご利用は承っていません。"],
        ["月額料金には何が含まれますか？", "賃料と、住まいの利用に伴う諸費用が含まれます。具体的な内訳、お支払い方法、ご希望の期間の総額は書面でご案内します。"],
        ["契約前に内見できますか？", "はい。内見のご希望日時を Vlastimil Urbánek までメールでお知らせください。入居日がまだ決まっていなくても構いません。"],
        ["入居時の引き渡しはどのように行いますか？", "期間や条件について合意したうえで、賃貸借契約を結びます。引き渡しの際には、室内を一緒に見て回り、設備や備品の状態を引き渡し確認書と照らし合わせます。"],
        ["掃除や洗濯はどうすればよいですか？", "日々の掃除や洗濯は入居者ご自身にお願いしています。定期清掃、退去時の清掃、リネンの交換は料金に含まれません。ご希望の方には外部の清掃業者をご紹介できます。"],
        ["空き状況はどうすれば分かりますか？", "おおよその入居日とご希望の期間をお知らせください。Vlastimil Urbánek が空き状況を確認し、メールでお返事します。フォームで日付を選んだだけで契約が成立することはありません。"]
      ],
      ask: "ご入居の希望時期はいつですか？",
      dates: "日程がお決まりなら、フォームでお問い合わせのメールを作成できます。まだおおよその時期しか分からない場合は、直接メールでご相談ください。"
    },
    alt: {
      dining: "丸い食卓の向こうに見えるリビング", kitchen: "食卓のそばに木製の収納棚が並ぶキッチン",
      workspace: "窓辺のデスクと読書用の椅子がある書斎", living: "バルコニーに面したリビング",
      sofa: "リビングのオリーブグリーンのソファ", bedroom: "ダブルベッドの両側に読書灯を備えた寝室",
      balcony: "Kobylisyの街並みを望むバルコニーの椅子とテーブル", sauna: "浴室にある木製の赤外線サウナ",
      detail: "ダイニングテーブルを間近から見た様子", entry: "玄関の造り付けの収納"
    }
  }
};
