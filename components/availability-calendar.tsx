"use client";
import { useMemo, useState } from "react";
import type { Locale } from "./site";

function localISO(date: Date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}
function fromISO(value: string) {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}
function addMonth(value: string) {
  const date = fromISO(value);
  const day = date.getDate();
  date.setDate(1);
  date.setMonth(date.getMonth() + 1);
  const last = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  date.setDate(Math.min(day, last));
  return date;
}
const text = {
  en: { in: "Move in", out: "Move out", prev: "Previous month", next: "Next month", choose: "Select your dates", hint: "Select a move-in date, then an end date at least one month later.", min: "The minimum rental term is one month.", button: "Send rental enquiry", missing: "Choose both dates to continue.", emailSubject: "Kanso Suites — rental enquiry", days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] },
  cs: { in: "Začátek nájmu", out: "Konec nájmu", prev: "Předchozí měsíc", next: "Další měsíc", choose: "Vyberte termín", hint: "Nejprve vyberte začátek nájmu, poté konec alespoň o měsíc později.", min: "Minimální doba nájmu je jeden měsíc.", button: "Odeslat poptávku", missing: "Pro pokračování vyberte obě data.", emailSubject: "Kanso Suites — poptávka nájmu", days: ["Po", "Út", "St", "Čt", "Pá", "So", "Ne"] },
  de: { in: "Einzug", out: "Auszug", prev: "Vorheriger Monat", next: "Nächster Monat", choose: "Zeitraum auswählen", hint: "Wählen Sie zuerst den Einzug und danach den Auszug mindestens einen Monat später.", min: "Die Mindestmietdauer beträgt einen Monat.", button: "Mietanfrage senden", missing: "Bitte wählen Sie beide Daten aus.", emailSubject: "Kanso Suites — Mietanfrage", days: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"] },
};
const monthNames = {
  en: ["January","February","March","April","May","June","July","August","September","October","November","December"],
  cs: ["leden","únor","březen","duben","květen","červen","červenec","srpen","září","říjen","listopad","prosinec"],
  de: ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],
};

export function AvailabilityCalendar({ locale }: { locale: Locale }) {
  const copy = text[locale];
  const today = useMemo(() => localISO(new Date()), []);
  const [month, setMonth] = useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); });
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);
  const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const offset = (firstDay.getDay() + 6) % 7;
  const cells: Array<number | null> = [...Array(offset).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];
  const minEnd = start ? localISO(addMonth(start)) : "";
  const valid = Boolean(start && end && end >= minEnd);
  const displayDate = (v: string) => v ? fromISO(v).toLocaleDateString(locale === "cs" ? "cs-CZ" : locale === "de" ? "de-DE" : "en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—";

  function choose(day: number) {
    const value = localISO(new Date(month.getFullYear(), month.getMonth(), day));
    if (value < today) return;
    if (!start || end || value <= start) { setStart(value); setEnd(""); return; }
    if (value >= localISO(addMonth(start))) setEnd(value);
  }
  function changeMonth(delta: number) {
    setMonth(new Date(month.getFullYear(), month.getMonth() + delta, 1));
  }
  const body = [
    locale === "cs" ? "Dobrý den," : locale === "de" ? "Guten Tag," : "Hello,",
    "",
    locale === "cs" ? "mám zájem o nájem apartmánu Kanso Suites, Kyselova 5." : locale === "de" ? "ich interessiere mich für die Mietwohnung Kanso Suites, Kyselova 5." : "I am interested in renting Kanso Suites, Kyselova 5.",
    (locale === "cs" ? "Začátek: " : locale === "de" ? "Einzug: " : "Move-in: ") + start,
    (locale === "cs" ? "Konec: " : locale === "de" ? "Auszug: " : "Move-out: ") + end,
    "",
    locale === "cs" ? "Prosím o potvrzení dostupnosti a konečné nabídky nájemného a záloh na služby." : locale === "de" ? "Bitte bestätigen Sie die Verfügbarkeit und senden Sie mir das endgültige Mietangebot einschließlich Betriebskostenvorauszahlungen." : "Please confirm availability and send me the final rental offer, including service and utility advances.",
    "",
    locale === "cs" ? "Děkuji." : locale === "de" ? "Vielen Dank." : "Thank you.",
  ].join("\n");
  const href = "mailto:petr@stillma.com?subject=" + encodeURIComponent(copy.emailSubject) + "&body=" + encodeURIComponent(body);

  return (
    <div className="st-calendar-card">
      <div className="st-calendar-head">
        <div><span className="st-calendar-label">{copy.choose}</span><p>{copy.hint}</p></div>
        <div className="st-calendar-nav">
          <button type="button" onClick={() => changeMonth(-1)} aria-label={copy.prev}>‹</button>
          <strong>{monthNames[locale][month.getMonth()]} {month.getFullYear()}</strong>
          <button type="button" onClick={() => changeMonth(1)} aria-label={copy.next}>›</button>
        </div>
      </div>
      <div className="st-calendar-grid">
        {copy.days.map(day => <span className="st-calendar-weekday" key={day}>{day}</span>)}
        {cells.map((day, i) => {
          if (!day) return <span className="st-calendar-empty" key={"empty-" + i} />;
          const value = localISO(new Date(month.getFullYear(), month.getMonth(), day));
          const disabled = value < today || Boolean(start && !end && value > start && value < minEnd);
          const isStart = value === start;
          const isEnd = value === end;
          const inRange = start && end && value > start && value < end;
          return <button type="button" key={value} disabled={disabled} onClick={() => choose(day)} className={"st-calendar-day" + (isStart ? " is-start" : "") + (isEnd ? " is-end" : "") + (inRange ? " is-range" : "")}>{day}</button>;
        })}
      </div>
      <div className="st-calendar-selection">
        <div><span>{copy.in}</span><strong>{displayDate(start)}</strong></div>
        <i>→</i>
        <div><span>{copy.out}</span><strong>{displayDate(end)}</strong></div>
      </div>
      <p className="st-calendar-min">{copy.min}</p>
      <a className={"st-calendar-submit" + (!valid ? " is-disabled" : "")} href={valid ? href : "#"} onClick={e => { if (!valid) e.preventDefault(); }} aria-disabled={!valid}>{copy.button}<span>↗</span></a>
      {!valid ? <p className="st-calendar-foot">{copy.missing}</p> : <p className="st-calendar-foot">{locale === "cs" ? "Poptávka je nezávazná; nájem vzniká až podpisem smlouvy." : locale === "de" ? "Die Anfrage ist unverbindlich; das Mietverhältnis entsteht erst mit Vertragsunterzeichnung." : "The enquiry is non-binding; the tenancy begins only after the lease is signed."}</p>}
    </div>
  );
}
