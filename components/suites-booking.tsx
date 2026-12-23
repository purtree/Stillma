import type { Locale } from "../lib/routing";
import { ArrowIcon } from "./icons";
import { DatesForm } from "./dates-form";

export const suitesCopy = {
  cs: {
    label: "Bydlení od jednoho měsíce", title: "Doma", city: "v Praze.",
    body: "Zařízený byt u metra Ládví s vlastní pracovnou, balkonem a infrasaunou. Od 39 990 Kč měsíčně včetně služeb.",
    arrival: "Nastěhování", length: "Délka nájmu", guests: "Počet osob", people: ["1 osoba", "2 osoby"],
    periods: ["1 měsíc", "3 měsíce", "6 měsíců", "12 měsíců"], send: "Poptat termín",
    platform: "Rezervovat přes Flatio", note: "Na Flatio si termín vyberete znovu. Platí tam ceny a podmínky portálu.",
    features: [
      ["Páté patro s výtahem", "V domě je bezbariérový přístup. Byt má bezpečnostní vstupní dveře i bezpečnostní zámek."],
      ["Připraveno pro dva", "Wi-Fi v ceně, myčka, kávovar, pračka, sušička a tyčový vysavač. Ložní prádlo a ručníky jsou připravené pro dvě osoby."],
    ],
  },
  en: {
    label: "Monthly rentals", title: "At home", city: "in Prague.",
    body: "A furnished apartment near Ládví metro with a separate study, balcony and private infrared sauna. From CZK 39,990 per month including service charges.",
    arrival: "Move-in date", length: "Rental period", guests: "Occupants", people: ["1 person", "2 people"],
    periods: ["1 month", "3 months", "6 months", "12 months"], send: "Request dates",
    platform: "Book on Flatio", note: "Select your dates again on Flatio. The platform’s rates and terms apply.",
    features: [
      ["Fifth floor with lift", "There is step-free access to the building and a security door and lock at the apartment."],
      ["Ready for two", "Wi-Fi is included. There’s a dishwasher, coffee maker, washing machine, dryer and stick vacuum, with towels and bed linen for two."],
    ],
  },
  de: {
    label: "Wohnen ab einem Monat", title: "Zu Hause", city: "in Prag.",
    body: "Möblierte Wohnung nahe der Metro Ládví mit Arbeitszimmer, Balkon und eigener Infrarotsauna. Ab 39.990 CZK monatlich inklusive Nebenkosten.",
    arrival: "Einzug", length: "Mietdauer", guests: "Personen", people: ["1 Person", "2 Personen"],
    periods: ["1 Monat", "3 Monate", "6 Monate", "12 Monate"], send: "Termin anfragen",
    platform: "Über Flatio buchen", note: "Bitte wählen Sie Ihren Zeitraum auf Flatio erneut aus. Es gelten die Preise und Bedingungen des Portals.",
    features: [
      ["Fünfte Etage mit Aufzug", "Das Gebäude ist stufenlos zugänglich. Die Wohnung hat eine Sicherheitstür mit Sicherheitsschloss."],
      ["Für zwei eingerichtet", "WLAN ist inklusive. Spülmaschine, Kaffeemaschine, Waschmaschine, Trockner und Stielstaubsauger sowie Bettwäsche und Handtücher für zwei sind vorhanden."],
    ],
  },
  ja: {
    label: "1か月からの家具付き賃貸", title: "プラハで", city: "暮らす。",
    body: "地下鉄Ládví駅の近く。書斎、バルコニー、専用の赤外線サウナがある住まいです。月額39,990 CZKから（諸費用込み）。",
    arrival: "入居希望日", length: "契約期間", guests: "入居人数", people: ["1名", "2名"],
    periods: ["1か月", "3か月", "6か月", "12か月"], send: "空き状況を問い合わせる",
    platform: "Flatioで予約する", note: "Flatioで改めて日程を選択してください。料金と条件はFlatioの表示に従います。",
    features: [
      ["エレベーターあり", "段差のない建物の入口から、エレベーターで「5」と表示された階へ。玄関には防犯ドアと防犯錠を備えています。"],
      ["お二人分の備え", "Wi-Fiは料金に含まれます。食洗機、コーヒーメーカー、洗濯機、乾燥機、スティック掃除機のほか、お二人分の寝具とタオルがあります。"],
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
