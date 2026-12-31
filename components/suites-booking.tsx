import type { Locale } from "../lib/routing";
import { ArrowIcon } from "./icons";
import { DatesForm } from "./dates-form";

export const suitesCopy = {
  cs: {
    morning: "Ráno u okna.", evening: "Večer v sauně.", dates: "Vybrat termín", gallery: (n: number) => `Všech ${n} fotek`,
    body: "Zařízený byt u metra Ládví se samostatnou pracovnou, balkonem a vlastní infrasaunou.",
    arrival: "Nastěhování", length: "Délka nájmu", guests: "Počet osob", people: ["1 osoba", "2 osoby"],
    periods: ["1 měsíc", "3 měsíce", "6 měsíců", "12 měsíců"], send: "Přejít k formuláři",
    platform: "Rezervovat přes Flatio", note: "Na portálu Flatio si termín vyberete znovu. Ceny a podmínky se mohou lišit od přímého pronájmu.",
    features: [
      ["5. patro s výtahem", "Vstup do domu je bezbariérový. Do bytu vedou bezpečnostní dveře s bezpečnostním zámkem."],
      ["Vybavení pro dva", "Ložní prádlo a ručníky jsou připravené pro dvě osoby. Wi-Fi je v ceně nájmu."],
    ],
  },
  en: {
    morning: "Morning coffee.", evening: "Evening sauna.", dates: "Choose dates", gallery: (n: number) => `All ${n} photos`,
    body: "A furnished apartment near Ládví metro station with a separate study, a balcony and a private infrared sauna.",
    arrival: "Move-in date", length: "Rental period", guests: "People", people: ["1 person", "2 people"],
    periods: ["1 month", "3 months", "6 months", "12 months"], send: "Continue to enquiry",
    platform: "Book on Flatio", note: "If you book on Flatio, you’ll need to select your dates there. The platform’s prices and terms apply.",
    features: [
      ["Fifth floor with lift", "The entrance to the building is step-free. The apartment has a security door and lock."],
      ["Essentials for two", "You’ll find bed linen and towels for two, a washing machine, a tumble dryer and a stick vacuum cleaner. Wi-Fi is included in the rent."],
    ],
  },
  de: {
    morning: "Morgens Kaffee.", evening: "Abends Sauna.", dates: "Zeitraum wählen", gallery: (n: number) => `Alle ${n} Fotos`,
    body: "Möblierte Wohnung nahe der Metrostation Ládví mit separatem Arbeitszimmer, Balkon und eigener Infrarotsauna.",
    arrival: "Einzug", length: "Mietdauer", guests: "Personen", people: ["1 Person", "2 Personen"],
    periods: ["1 Monat", "3 Monate", "6 Monate", "12 Monate"], send: "Weiter zur Anfrage",
    platform: "Über Flatio buchen", note: "Auf Flatio wählen Sie den Mietzeitraum erneut aus. Dort gelten die Preise und Bedingungen der Plattform.",
    features: [
      ["5. Stock mit Aufzug", "Der Hauseingang ist stufenlos. Die Wohnung hat eine Sicherheitstür mit Sicherheitsschloss."],
      ["Für zwei eingerichtet", "Bettwäsche und Handtücher für zwei Personen liegen bereit. Waschmaschine, Trockner und Stielstaubsauger stehen Ihnen zur Verfügung. WLAN ist in der Miete enthalten."],
    ],
  },
  ja: {
    morning: "朝は窓辺で。", evening: "夜はサウナで。", dates: "日程を選ぶ", gallery: (n: number) => `写真をすべて見る（${n}枚）`,
    body: "地下鉄Ládví駅の近くにある、書斎とバルコニー、専用の赤外線サウナを備えた住まいです。",
    arrival: "入居希望日", length: "入居期間", guests: "入居人数", people: ["1名", "2名"],
    periods: ["1か月", "3か月", "6か月", "1年"], send: "問い合わせに進む",
    platform: "Flatioで予約する", note: "Flatioで日程を選び直してください。予約にはFlatioに表示される料金と条件が適用されます。",
    features: [
      ["5階・エレベーターあり", "建物の入口に段差はありません。エレベーターでは「5」を押してください。玄関には防犯ドアと防犯錠を備えています。"],
      ["暮らしに必要なもの", "洗濯機、衣類乾燥機、スティック掃除機のほか、2名分の寝具とタオルをご用意しています。Wi-Fiの利用料は月額に含まれます。"],
    ],
  }
};

export function PlatformLink({ locale }: { locale: Locale }) {
  return <a className="line-link" href="https://www.flatio.cz/pronajem/bytu/137660-praha_8-kobylisy"
    target="_blank" rel="noopener noreferrer" hrefLang="cs">{suitesCopy[locale].platform}<ArrowIcon /></a>;
}

export function BookingBar({locale, property, earliest}: {locale: Locale; property: string; earliest: string}) {
  const t = suitesCopy[locale];
  return (
    <DatesForm action={property + "#availability"}>
      <label><span>{t.arrival}</span><input type="date" name="moveIn" min={earliest} max="9998-12-31" defaultValue={earliest} required /></label>
      <label><span>{t.length}</span><select name="months">
        {[1,3,6,12].map((v,i) => <option value={v} key={v}>{t.periods[i]}</option>)}
      </select></label>
      <label><span>{t.guests}</span><select name="guests">
        {t.people.map((value,i) => <option value={i+1} key={value}>{value}</option>)}
      </select></label>
      <button className="action" type="submit">{t.send}<ArrowIcon diagonal={false}/></button>
    </DatesForm>
  );
}
