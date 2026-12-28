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
    nav: { approach: "Náš přístup", story: "Náš příběh", contact: "Kontakt", label: "Hlavní navigace", language: "Výběr jazyka", open: "Otevřít nabídku", close: "Zavřít nabídku", top: "Zpět nahoru", privacy: "Soukromí a cookies", privacyText: "Tento web nepoužívá analytické ani reklamní cookies. Údaje z formuláře zůstávají v prohlížeči, dokud je nezkopírujete nebo neotevřete návrh zprávy v e-mailové aplikaci. E-mail odešlete sami." },
    city: "Praha", rentLabel: "Pronájem a prohlídky", contact: "Chcete si byt prohlédnout nebo se zeptat na podmínky nájmu? Napište Vlastimilu Urbánkovi.",
    enquire: "Zeptat se na termín", view: "Prohlédnout si byt", from: "Od 39 990 Kč", perMonth: "měsíčně včetně služeb", minimum: "Na měsíc i déle", size: "3+1", priceLabel: "Cena a podmínky",
    photos: "Fotografie", rooms: "Vybavení bytu", location: "Okolí", map: "Otevřít v Mapách Google", route: "Naplánovat cestu",
    collection: {
      title: "Zařízený byt v Praze na měsíc i déle",
      why: "Co znamená kanso?",
      meaning: "Kanso je japonský výraz pro jednoduchost. Když jsme zařizovali byt v Kyselově ulici, začali jsme tím, jak v něm bude vypadat obyčejný den.",
      examples: [
        ["Po práci stačí zavřít dveře", "Notebook i poznámky můžete nechat v pracovně. U jídelního stolu v kuchyni je místo na večeři."],
        ["Každá věc má své místo", "Kabát pověsíte v předsíni, oblečení uložíte do vestavěných skříní. Na drobnosti máte zásuvky v ložnici."],
        ["Chvíle pro sebe", "Večer si můžete zajít do vlastní infrasauny nebo si na balkoně v křesle přečíst pár stránek."]
      ],
      listing: "Kromě ložnice je v bytě i samostatná pracovna. Z obývacího pokoje vyjdete na balkon a v koupelně najdete vlastní infrasaunu.",
      see: "Prohlédnout si byt", ask: "Máte už vybraný termín?"
    },
    property: {
      desc: "Zařízený byt 3+1 u metra Ládví má samostatnou pracovnu, balkon a vlastní infrasaunu.", tour: "Prohlídka bytu", features: [
        ["Obývací pokoj a balkon", "V obývacím pokoji je rohová pohovka a televize. Přímo z pokoje vyjdete na balkon se dvěma křesly a stolkem."],
        ["Samostatná kuchyň", "K dispozici máte varnou desku, troubu, myčku, kávovar, rychlovarnou konvici i nádobí. U okna stojí kulatý jídelní stůl."],
        ["Ložnice", "Po obou stranách dvoulůžka jsou lampičky na čtení. Na oblečení a osobní věci máte v ložnici zásuvky."],
        ["Pracovna", "V samostatném pokoji je psací stůl u okna, pracovní židle a křeslo na čtení."],
        ["Koupelna a infrasauna", "V koupelně najdete sprchový kout, umyvadlo se skříňkou, infrasaunu, pračku a sušičku. Toaleta je samostatná."],
        ["Předsíň", "Na kabáty a boty je tu dost místa ve vestavěných skříních. U dveří jsou věšáky a lavice na přezouvání."]
      ],
      neighbourhood: "Kobylisy, Praha 8", transport: "Ke stanici metra Ládví dojdete pěšky. Linka C vás bez přestupu doveze na Florenc, na hlavní nádraží i k Národnímu muzeu. V okolí sídlí také několik ústavů Akademie věd ČR.", park: "Do nedalekého Ďáblického háje můžete vyrazit na procházku nebo si tam zaběhat.", cost: "Nejkratší doba nájmu je jeden měsíc. Před podpisem smlouvy vám Vlastimil Urbánek potvrdí cenu, pošle rozpis služeb a sdělí, zda bude potřeba složit vratnou kauci a v jaké výši.",
      faq: [
        ["Můžu si pronajmout celý byt jen na měsíc?", "Ano. I při nájmu na jeden měsíc máte celý byt včetně pracovny a infrasauny jen pro sebe."],
        ["Co je v ceně?", "Měsíční částka zahrnuje nájemné, služby i Wi-Fi. Přesnou částku pro zvolený termín, rozpis služeb a platební podmínky dostanete písemně."],
        ["Můžu si byt nejdřív prohlédnout?", "Ano, stačí napsat Vlastimilu Urbánkovi, kdy by se vám prohlídka hodila. Datum nastěhování zatím znát nemusíte."],
        ["Jak probíhá předání bytu?", "Nejdřív se domluvíme na termínu a podmínkách nájmu a podepíšeme smlouvu. Při předání společně projdeme byt a stav vybavení zaznamenáme do předávacího protokolu."],
        ["Je v ceně i úklid?", "Běžný i závěrečný úklid, praní a výměnu ložního prádla si zajišťujete sami. V bytě je k dispozici tyčový vysavač. Na přání vám doporučíme nezávislou úklidovou službu."],
        ["Jak zjistím, jestli je byt volný?", "Napište nám, kdy se chcete nastěhovat a na jak dlouho. Vlastimil vám e-mailem potvrdí, zda je byt volný. Výběrem termínu ve formuláři se k ničemu nezavazujete."]
      ],
      ask: "Kdy se chcete nastěhovat?", dates: "Ve formuláři si můžete připravit nezávaznou poptávku. Pokud ještě neznáte přesné datum, stačí nám e-mail s přibližným termínem a délkou nájmu.",
    },
    alt: { dining: "Pohled od kulatého jídelního stolu do obývacího pokoje", kitchen: "Kuchyň s dřevěnými skříňkami a jídelním stolem u okna", workspace: "Pracovna s křeslem a psacím stolem u okna", living: "Obývací pokoj s výhledem na balkon", sofa: "Olivově zelená rohová pohovka v obývacím pokoji", bedroom: "Ložnice s dvoulůžkem a lampičkami na čtení", balcony: "Křesla a stolek na balkoně s výhledem na Kobylisy", sauna: "Dřevěná infrasauna v koupelně", detail: "Jídelní stůl zblízka", entry: "Vestavěné skříně v předsíni" }
  },
  en: {
    nav: { approach: "Our approach", story: "Our story", contact: "Contact", label: "Main navigation", language: "Language", open: "Open menu", close: "Close menu", top: "Back to top", privacy: "Privacy and cookies", privacyText: "We don’t use analytics or advertising cookies. Your details stay in your browser until you copy the message or open it in your email app. You choose when to send it." },
    city: "Prague", rentLabel: "Rental enquiries", contact: "Email Vlastimil Urbánek to ask about renting the apartment or to arrange a viewing.",
    enquire: "Enquire", view: "View apartment", from: "From CZK 39,990", perMonth: "per month including service charges", minimum: "1 month minimum", size: "1 bedroom + study", priceLabel: "Rent and terms",
    photos: "Photos", rooms: "Amenities", location: "Neighbourhood", map: "Open in Google Maps", route: "Get directions",
    collection: {
      title: "A boutique apartment in Prague for a month or longer.",
      why: "What does kanso mean?",
      meaning: "Kanso is Japanese for simplicity. At Kyselova 5, we started by thinking about where you’d work, where you’d put your things and how you’d spend an evening at home.",
      examples: [
        ["A door you can close", "At the end of the day, leave your laptop and notes on the desk in the study. The kitchen table is free for dinner."],
        ["Room to unpack", "Hang your coat by the front door. There’s a built-in wardrobe in the hall and a set of drawers in the bedroom."],
        ["An evening at home", "Behind the glass door in the bathroom is your own infrared sauna. Afterwards, take a seat on the balcony for a little fresh air."]
      ],
      listing: "There’s a round table by the kitchen window and a balcony off the living room. The study is separate from the bedroom, and the bathroom has its own infrared sauna.",
      see: "Explore Kyselova 5", ask: "Have dates in mind?"
    },
    property: {
      desc: "A furnished one-bedroom apartment near Ládví metro station with a separate study, a balcony and a private infrared sauna.", tour: "Explore the apartment", features: [
        ["Living room and balcony", "The living room has a corner sofa and a TV. It opens onto a balcony with two chairs and a small table."],
        ["Separate kitchen", "There’s an oven, a hob, a dishwasher, a coffee machine and a kettle. The round dining table sits by the window."],
        ["Bedroom", "A double bed with a reading light on each side and drawers for your clothes."],
        ["Study", "A desk and office chair by the window, plus an armchair for reading."],
        ["Bathroom and infrared sauna", "The bathroom has a shower, a washbasin with storage underneath and a private infrared sauna. The toilet is separate."],
        ["Entrance hall", "Built-in cupboards, coat hooks and a bench for taking off your shoes."]
      ],
      neighbourhood: "Kobylisy, Prague 8", transport: "Walk to Ládví metro station and take line C straight to Florenc, Hlavní nádraží (Prague’s main railway station) and Muzeum. Several research institutes of the Czech Academy of Sciences are nearby.", park: "For a walk or a run, head to the nearby woods of Ďáblický háj.", cost: "You can rent the apartment for a month or longer. Before you sign the tenancy agreement, Vlastimil will confirm the total price, give you a breakdown of the service charges and let you know if you’ll need to pay a refundable deposit.",
      faq: [
        ["Can I rent the whole apartment for one month?", "Yes. You’ll have the entire apartment to yourself, including the study and infrared sauna. The shortest tenancy is one month. We don’t offer nightly stays."],
        ["What’s included in the monthly price?", "The price covers rent, service charges and Wi-Fi. You’ll receive a written offer with a breakdown of the charges, payment instructions and the total for your dates."],
        ["Can I view the apartment first?", "Yes. Email Vlastimil Urbánek with a time that suits you. You don’t need to know your exact move-in date yet."],
        ["What happens when I move in?", "Once we’ve agreed on dates and terms, we’ll sign the tenancy agreement. When you move in, we’ll walk through the apartment together, check the inventory and review the handover report."],
        ["Who takes care of cleaning?", "You take care of cleaning and laundry during your tenancy, including changing the bed linen. The rent doesn’t cover a final clean when you move out. We can recommend an independent cleaner."],
        ["How do I check availability?", "Email Vlastimil with your preferred move-in date and how long you’d like to rent the apartment. He’ll confirm availability by email. Choosing dates in the form doesn’t reserve the apartment or commit you to anything."]
      ],
      ask: "When would you like to move in?", dates: "Use the form to draft an enquiry. If your dates are still flexible, you can email Vlastimil directly.",
    },
    alt: { dining: "Round dining table with a view into the living room", kitchen: "Kitchen with wooden cupboards and a dining table", workspace: "Study with an armchair and a desk by the window", living: "Living room opening onto the balcony", sofa: "Olive-green sofa in the living room", bedroom: "Bedroom with a double bed and reading lights", balcony: "Chairs and a small table on the balcony overlooking Kobylisy", sauna: "Wooden infrared sauna in the bathroom", detail: "Close-up of the dining table", entry: "Built-in cupboards in the entrance hall" }
  },
  de: {
    nav: { approach: "Unser Ansatz", story: "Unsere Geschichte", contact: "Kontakt", label: "Hauptnavigation", language: "Sprache", open: "Menü öffnen", close: "Menü schließen", top: "Nach oben", privacy: "Datenschutz und Cookies", privacyText: "Diese Website verwendet keine Cookies für Werbung oder Analysen. Ihre Angaben bleiben im Browser, bis Sie den Text kopieren oder den Entwurf in Ihrem E-Mail-Programm öffnen. Sie versenden die E-Mail selbst." },
    city: "Prag", rentLabel: "Fragen zur Wohnung", contact: "Für eine Besichtigung oder Fragen zum Mietvertrag wenden Sie sich direkt an Vlastimil Urbánek.",
    enquire: "Mietanfrage", view: "Wohnung ansehen", from: "Ab 39.990 CZK", perMonth: "pro Monat inkl. Nebenkosten", minimum: "Ab 1 Monat", size: "3 Zimmer", priceLabel: "Miete und Konditionen",
    photos: "Fotos", rooms: "Ausstattung", location: "Umgebung", map: "In Google Maps öffnen", route: "Route planen",
    collection: {
      title: "Möbliert wohnen in Prag ab einem Monat.",
      why: "Was bedeutet Kanso?",
      meaning: "Kanso (簡素) bedeutet auf Japanisch „Einfachheit“. In der Kyselova 5 haben wir die Räume so eingerichtet, dass Sie in Ruhe arbeiten und nach Feierabend abschalten können.",
      examples: [
        ["Nach Feierabend", "Laptop und Notizen bleiben im Arbeitszimmer. Sie schließen einfach die Tür. Der Tisch am Küchenfenster bleibt frei fürs Abendessen."],
        ["Platz für Ihre Sachen", "Mäntel und Taschen hängen Sie im Flur auf. Für Ihre Kleidung gibt es dort Einbauschränke und im Schlafzimmer zusätzliche Schubladen."],
        ["Ein Abend zu Hause", "Im Bad haben Sie Ihre eigene Infrarotsauna. Danach können Sie den Abend auf dem Balkon ausklingen lassen."]
      ],
      listing: "In der Küche steht der runde Esstisch direkt am Fenster. Vom Wohnzimmer aus geht es auf den Balkon. Neben dem Schlafzimmer gibt es ein separates Arbeitszimmer, im Bad eine eigene Infrarotsauna.",
      see: "Kyselova 5 ansehen", ask: "Wann möchten Sie einziehen?"
    },
    property: {
      desc: "Die möblierte Wohnung nahe der Metrostation Ládví hat ein separates Arbeitszimmer, einen Balkon und eine eigene Infrarotsauna.", tour: "Rundgang durch die Wohnung", features: [
        ["Wohnzimmer und Balkon", "Im Wohnzimmer stehen ein Ecksofa und ein Fernseher. Direkt davor liegt der Balkon mit zwei Sesseln und einem kleinen Tisch."],
        ["Separate Küche", "Die Küche ist mit Kochfeld, Backofen, Spülmaschine, Kaffeemaschine, Wasserkocher und Geschirr ausgestattet. Der runde Esstisch steht am Fenster."],
        ["Schlafzimmer", "Auf jeder Seite des Doppelbetts steht eine Leselampe. In den Schubladen ist Platz für Ihre Kleidung."],
        ["Arbeitszimmer", "Am Fenster stehen ein Schreibtisch und ein Bürostuhl. Zum Lesen können Sie es sich im Sessel bequem machen."],
        ["Bad und Infrarotsauna", "Im Bad finden Sie eine Dusche, einen Waschtisch mit Unterschrank und eine Infrarotsauna. Das WC ist separat."],
        ["Flur", "Neben den Einbauschränken und der Garderobe steht eine Bank, auf der Sie sich in Ruhe die Schuhe anziehen können."]
      ],
      neighbourhood: "Kobylisy, Prag 8", transport: "Die Metrostation Ládví erreichen Sie zu Fuß. Von dort bringt Sie die Linie C ohne Umsteigen zu den Stationen Florenc, Hlavní nádraží (Hauptbahnhof) und Muzeum. Mehrere Institute der Tschechischen Akademie der Wissenschaften liegen ebenfalls in der Nähe.", park: "Im nahe gelegenen Wald Ďáblický háj können Sie spazieren gehen oder joggen.", cost: "Sie können die Wohnung ab einem Monat mieten. Vor Vertragsabschluss nennt Ihnen Vlastimil die genaue Miete, schlüsselt die Nebenkosten auf und teilt Ihnen mit, ob eine Kaution anfällt.",
      faq: [
        ["Kann ich die ganze Wohnung für einen Monat mieten?", "Ja, Sie mieten die gesamte Wohnung einschließlich Arbeitszimmer und Infrarotsauna. Die Mindestlaufzeit des Mietvertrags beträgt einen Monat. Einzelne Übernachtungen sind nicht möglich."],
        ["Was ist im Preis enthalten?", "Die Monatsmiete umfasst Nebenkosten und WLAN. Im schriftlichen Angebot für Ihren Mietzeitraum finden Sie den genauen Preis, eine Aufstellung der Nebenkosten und die Zahlungsbedingungen."],
        ["Kann ich die Wohnung vorher besichtigen?", "Ja. Schlagen Sie Vlastimil Urbánek per E-Mail einen Termin vor. Sie können die Wohnung auch besichtigen, wenn Ihr Einzugstermin noch offen ist."],
        ["Wie läuft die Wohnungsübergabe ab?", "Sobald wir uns über die Mietdauer und die Bedingungen einig sind, unterschreiben wir den Mietvertrag. Bei der Übergabe sehen wir uns die Wohnung und die Einrichtung gemeinsam an und gehen das Übergabeprotokoll durch."],
        ["Wer kümmert sich um die Reinigung?", "Sie übernehmen die laufende Reinigung, den Wäschewechsel und die Endreinigung selbst. Auf Wunsch empfehlen wir Ihnen einen unabhängigen Reinigungsdienst."],
        ["Wie erfahre ich, ob die Wohnung frei ist?", "Teilen Sie uns mit, wann Sie ungefähr einziehen und wie lange Sie bleiben möchten. Vlastimil gibt Ihnen per E-Mail Bescheid, ob die Wohnung frei ist. Ihre Anfrage ist unverbindlich."]
      ],
      ask: "Wann möchten Sie einziehen?", dates: "Wenn Ihre Termine feststehen, können Sie die Anfrage im Formular vorbereiten. Andernfalls genügt eine kurze E-Mail.",
    },
    alt: { dining: "Runder Esstisch mit Blick ins Wohnzimmer", kitchen: "Küche mit Holzschränken und Esstisch", workspace: "Arbeitszimmer mit Sessel und Schreibtisch am Fenster", living: "Wohnzimmer mit Blick auf den Balkon", sofa: "Olivgrünes Sofa im Wohnzimmer", bedroom: "Schlafzimmer mit Doppelbett und Leselampen", balcony: "Sessel und kleiner Tisch auf dem Balkon mit Blick auf Kobylisy", sauna: "Infrarotsauna aus Holz im Bad", detail: "Nahaufnahme des Esstischs", entry: "Einbauschränke im Flur" }
  },
  ja: {
    nav: {
      approach: "私たちの考え方", story: "家族の歩み", contact: "お問い合わせ",
      label: "メインナビゲーション", language: "言語を選ぶ", open: "メニューを開く", close: "メニューを閉じる", top: "ページの先頭へ",
      privacy: "プライバシーとCookie",
      privacyText: "当サイトでは、アクセス解析や広告用のCookieを使用していません。フォームに入力した内容は、コピーするかメールアプリで開くまでブラウザ内にとどまります。メールはご自身で送信してください。"
    },
    city: "プラハ", rentLabel: "入居・内見のご相談",
    contact: "ご入居や内見については、Vlastimil Urbánekまでメールでお問い合わせください。",
    enquire: "問い合わせる", view: "物件の詳細を見る", from: "月額39,990 CZK〜", perMonth: "諸費用込み",
    minimum: "1か月から", size: "寝室＋書斎", priceLabel: "賃料と契約条件",
    photos: "写真", rooms: "間取りと設備", location: "周辺環境", map: "Google マップで見る", route: "経路を調べる",
    collection: {
      title: "プラハで1か月から借りられる家具付きの住まい。",
      why: "「簡素」に込めた思い",
      meaning: "Kanso Suitesの名前は、日本語の「簡素」に由来します。仕事をする場所も、荷物の置き場も、ひと息つける場所も、毎日の過ごし方を思い浮かべながら整えました。",
      examples: [
        ["仕事を終えたら", "パソコンやノートは書斎の机に広げたまま、扉を閉めてキッチンへ。窓辺の丸いテーブルは、食事のために空けておけます。"],
        ["荷ほどき", "コートやバッグは玄関のフックに。衣類は玄関の造り付けの収納や、寝室の引き出しにしまえます。"],
        ["夜のひととき", "浴室のガラス扉の奥には、専用の赤外線サウナがあります。体が温まったら、バルコニーの椅子でひと休み。"]
      ],
      listing: "窓辺に丸い食卓のあるキッチンと、バルコニーに面したリビング。寝室のほかに、仕事に集中できる書斎があります。浴室には専用の赤外線サウナを備えています。",
      see: "Kyselova 5を見る", ask: "いつごろの入居をご希望ですか？"
    },
    property: {
      desc: "地下鉄C線のLádví駅近くにある家具付きの住まいです。寝室とは別に書斎があり、バルコニーと専用の赤外線サウナも備えています。",
      tour: "写真で見る室内",
      features: [
        ["リビングとバルコニー", "L字型のソファとテレビがあるリビングから、テーブルと椅子が二脚並ぶバルコニーに出られます。"],
        ["独立したキッチン", "コンロ、オーブン、食洗機、コーヒーメーカー、電気ケトル、食器を備えています。窓辺には丸い食卓があります。"],
        ["寝室", "ダブルベッドの両側に読書灯があり、衣類をしまえる引き出しも備えています。"],
        ["書斎", "窓辺にデスクとワークチェアを置きました。読書用のアームチェアもあります。"],
        ["浴室と赤外線サウナ", "シャワーブースと収納付きの洗面台、専用の赤外線サウナがあります。トイレは独立しています。"],
        ["玄関", "造り付けの収納とコート掛け、靴の脱ぎ履きに便利なベンチがあります。"]
      ],
      neighbourhood: "プラハ8区・Kobylisy",
      transport: "最寄りのLádví駅までは歩いて行けます。地下鉄C線でFlorenc駅、プラハ中央駅（Hlavní nádraží）、Muzeum駅まで乗り換えなし。近くにはチェコ科学アカデミーの研究所もあります。",
      park: "散歩やジョギングには、近くの森「Ďáblický háj」がおすすめです。",
      cost: "契約期間は1か月からです。ご希望の期間の総額や諸費用の内訳、保証金の有無と金額は、ご契約前にVlastimil Urbánekからお知らせします。",
      faq: [
        ["1か月だけでも借りられますか？", "はい。賃貸借契約は1か月からで、書斎やサウナも含めて住戸全体をお貸しします。1泊単位ではお貸ししていません。"],
        ["表示の月額には何が含まれますか？", "家賃と諸費用に加え、Wi-Fiの利用料も含まれています。ご希望の期間の総額や内訳、お支払い方法は書面でお知らせします。"],
        ["契約前に内見できますか？", "はい。入居日が決まっていなくても内見できます。ご希望の日時をVlastimil Urbánekまでメールでお知らせください。"],
        ["入居までの流れは？", "入居期間と条件を確認し、賃貸借契約を結びます。引き渡しの際には、確認書に沿って室内や備品の状態を一緒に確認します。"],
        ["掃除や洗濯は自分でするのですか？", "はい。日々の掃除や洗濯は入居者の方にお願いしています。定期清掃や退去時の清掃、シーツなどの交換は家賃に含まれません。ご希望に応じて外部の清掃業者をご紹介します。"],
        ["空き状況を確認するには？", "おおよその入居日とご希望の期間をお知らせください。Vlastimil Urbánekが空き状況を確認し、メールでお返事します。お問い合わせの段階では、予約も契約も成立しません。"]
      ],
      ask: "いつごろの入居をご希望ですか？",
      dates: "日程がお決まりの方は、フォームで英文メールを作成できます。日程が未定の方は、直接メールでご相談ください。"
    },
    alt: {
      dining: "丸い食卓の向こうに見えるリビング", kitchen: "木製の収納棚と食卓のあるキッチン",
      workspace: "窓辺のデスクと読書用の椅子がある書斎", living: "バルコニーに面したリビング",
      sofa: "リビングのオリーブグリーンのソファ", bedroom: "ダブルベッドの両側に読書灯を備えた寝室",
      balcony: "Kobylisyの街並みを望むバルコニーの椅子とテーブル", sauna: "浴室にある木製の赤外線サウナ",
      detail: "ダイニングテーブルのクローズアップ", entry: "玄関の造り付けの収納"
    }
  }
};
