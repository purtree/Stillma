import type { Locale } from "../lib/routing";

type HomeText = {
  description: string;
  label: string;
  intro: string;
  explore: string;
  philosophy: string;
  approach: string;
  approachBody: string;
  living: string;
  apartment: string;
  story: string;
  paragraphs: string[];
  contact: string;
  collaboration: string;
  previous: string;
  next: string;
};

export const stillmaHomeCopy: Record<Locale, HomeText> = {
  cs: {
    description: "První byt Kanso Suites najdete v Praze 8 u metra Ládví. Poznejte rodinnou značku STILLMA a prohlédněte si interiér s pracovnou, balkonem a vlastní infrasaunou.",
    label: "Rodinná značka z Prahy",
    intro: "V pražských Kobylisích jsme zařídili první byt Kanso Suites. Pronajmout si ho můžete na měsíc i déle.",
    explore: "Objevit Kanso Suites",
    philosophy: "Co se vejde na prázdný stůl?",
    approach: "Ráno dva hrnky kávy. Odpoledne rozečtená kniha. Večer večeře pro čtyři.",
    approachBody: "Japonský znak ma v našem logu pro nás znamená volný prostor. U stolu jsme vybrali dřevo, tvar i světlo nad ním. Co bude na desce, necháváme na vás.",
    living: "Bydlení v Praze",
    apartment: "Za dveřmi pracovny můžete nechat rozdělanou práci. Na balkoně je místo pro dva a v koupelně vlastní infrasauna.",
    story: "Začalo to u táty.",
    paragraphs: [
      "V roce 2001 začal můj táta Vlastimil Urbánek vykupovat a prodávat prázdné tiskové kazety, aby se daly znovu použít. Tím položil základy našeho rodinného podnikání.",
      "Když dnes vybírám stůl do bytu, zajímá mě i to, jestli půjde za pár let opravit. Právě v tomhle na tátu navazuju. Ve STILLMA chci dávat přednost věcem, které nám budou dlouho sloužit."
    ],
    contact: "Komu napsat?",
    collaboration: "STILLMA a spolupráce",
    previous: "Předchozí fotografie",
    next: "Další fotografie",
  },
  en: {
    description: "Meet STILLMA, a family brand from Prague. Explore Kanso Suites, a furnished apartment near Ládví with a study, a balcony and a private infrared sauna.",
    label: "A family brand from Prague",
    intro: "Our first Kanso Suites apartment is in Kobylisy, Prague. You can rent it fully furnished for a month or longer.",
    explore: "Discover Kanso Suites",
    philosophy: "What fits on an empty table?",
    approach: "Two cups of coffee in the morning. An open book in the afternoon. Dinner for four in the evening.",
    approachBody: "The Japanese character in our logo, ma, stands for the space we leave open. We chose the wood, the shape of the table and the light above it. What goes on the table is up to you.",
    living: "Living in Prague",
    apartment: "Close the study door at the end of the working day. There’s room for two on the balcony and a private infrared sauna in the bathroom.",
    story: "It started with my dad.",
    paragraphs: [
      "In 2001 my dad, Vlastimil Urbánek, began buying and selling empty printer cartridges so they could be used again. That was the start of our family business.",
      "When I choose a table for an apartment today, I want to know whether I’ll be able to repair it a few years down the line. That’s what I’ve taken from my dad’s work into STILLMA. I want to choose things we can keep using for years."
    ],
    contact: "Get in touch",
    collaboration: "STILLMA and partnerships",
    previous: "Previous photograph",
    next: "Next photograph",
  },
  de: {
    description: "STILLMA ist eine Prager Familienmarke. Entdecken Sie Kanso Suites und unsere möblierte Wohnung mit Arbeitszimmer, Balkon und Infrarotsauna nahe der Metro Ládví.",
    label: "Eine Familienmarke aus Prag",
    intro: "Unsere erste Wohnung von Kanso Suites liegt in Prag-Kobylisy. Sie können sie möbliert für einen Monat oder länger mieten.",
    explore: "Kanso Suites entdecken",
    philosophy: "Was passt auf einen leeren Tisch?",
    approach: "Morgens zwei Tassen Kaffee. Nachmittags ein aufgeschlagenes Buch. Abends ein Essen zu viert.",
    approachBody: "Das japanische Zeichen Ma in unserem Logo steht für den Freiraum, den wir lassen. Wir haben das Holz, die Form des Tisches und die Leuchte darüber ausgesucht. Was auf dem Tisch liegt, entscheiden Sie.",
    living: "Wohnen in Prag",
    apartment: "Nach Feierabend machen Sie die Tür zum Arbeitszimmer zu. Auf dem Balkon ist Platz für zwei, und im Bad gibt es eine eigene Infrarotsauna.",
    story: "Mit meinem Vater fing es an.",
    paragraphs: [
      "Im Jahr 2001 begann mein Vater Vlastimil Urbánek, leere Druckerpatronen zur Wiederverwendung an- und zu verkaufen. Damit legte er den Grundstein für unser Familienunternehmen.",
      "Wenn ich heute einen Tisch für eine Wohnung aussuche, möchte ich wissen, ob er sich in ein paar Jahren noch reparieren lässt. Darin folge ich meinem Vater. Bei STILLMA möchte ich Dinge auswählen, die uns lange gute Dienste leisten."
    ],
    contact: "Schreiben Sie uns",
    collaboration: "STILLMA und Zusammenarbeit",
    previous: "Vorheriges Foto",
    next: "Nächstes Foto",
  },
  ja: {
    description: "プラハで家族が営むブランド、STILLMA。地下鉄Ládví駅近くの家具付き賃貸住宅 Kanso Suites は、書斎とバルコニー、専用の赤外線サウナを備えています。ご入居は1か月から。",
    label: "プラハで家族が営むブランド",
    intro: "プラハのKobylisy地区に、Kanso Suites の最初の一戸をしつらえました。家具付きで、ひと月からお住まいいただけます。",
    explore: "Kanso Suites を見る",
    philosophy: "何もないテーブルに、何を置きますか？",
    approach: "朝は、コーヒーを二杯。午後は、読みかけの本を一冊。夜は、四人分の夕食を。",
    approachBody: "ロゴにあしらった「間（ま）」は、暮らしに残しておきたい余白です。テーブルの木材と形、その上を照らす明かりは、私たちが選びました。そこに何を置くかは、住む人にお任せします。",
    living: "プラハで暮らす",
    apartment: "仕事の続きは、書斎の扉の向こうに。バルコニーには二人分の椅子を、浴室には専用の赤外線サウナを用意しました。",
    story: "始まりは、父でした。",
    paragraphs: [
      "2001年、父の Vlastimil Urbánek は、使い終えたプリンターのカートリッジを買い取り、もう一度使えるようにと販売を始めました。それが私たち家族の仕事の始まりです。",
      "今、私が住まいに置くテーブルを選ぶとき、気にかけているのは、何年か先に壊れても直せるかどうかです。そんなところに、父の仕事とのつながりを感じます。STILLMA でも、手をかけながら長く使えるものを選んでいきたいと思っています。"
    ],
    contact: "お問い合わせ",
    collaboration: "STILLMA・協業のご相談",
    previous: "前の写真",
    next: "次の写真",
  }
};
