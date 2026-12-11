"use client";

import { useEffect, useState } from "react";
import type { Locale } from "./site";

function localISO(date: Date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

function pragueTodayISO() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Prague",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "01";
  return get("year") + "-" + get("month") + "-" + get("day");
}

function fromISO(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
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
  en: {
    in: "Move in", out: "Move out", prev: "Previous month", next: "Next month",
    choose: "Select your dates", hint: "Select a move-in date, then an end date at least one month later.",
    min: "The minimum rental term is one month.", button: "Prepare email enquiry",
    missing: "Choose both dates to continue.", emailSubject: "Kanso Suites — rental enquiry",
    mailNote: "This opens your email app with the selected dates. Availability is confirmed individually; this is not an instant booking.",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  cs: {
    in: "Začátek nájmu", out: "Konec nájmu", prev: "Předchozí měsíc", next: "Další měsíc",
    choose: "Vyberte termín", hint: "Nejprve vyberte začátek nájmu, poté konec alespoň o měsíc později.",
    min: "Minimální doba nájmu je jeden měsíc.", button: "Připravit e-mailovou poptávku",
    missing: "Pro pokračování vyberte obě data.", emailSubject: "Kanso Suites — poptávka nájmu",
    mailNote: "Otevře se váš e-mailový klient s vybraným termínem. Dostupnost potvrdíme individuálně; nejde o okamžitou rezervaci.",
    days: ["Po", "Út", "St", "Čt", "Pá", "So", "Ne"],
  },
  de: {
    in: "Einzug", out: "Auszug", prev: "Vorheriger Monat", next: "Nächster Monat",
    choose: "Zeitraum auswählen", hint: "Wählen Sie zuerst den Einzug und danach den Auszug mindestens einen Monat später.",
    min: "Die Mindestmietdauer beträgt einen Monat.", button: "Mietanfrage per E-Mail vorbereiten",
    missing: "Bitte wählen Sie beide Daten aus.", emailSubject: "Kanso Suites — Mietanfrage",
    mailNote: "Ihr E-Mail-Programm öffnet sich mit dem ausgewählten Zeitraum. Die Verfügbarkeit wird individuell bestätigt; es handelt sich nicht um eine Sofortbuchung.",
    days: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
  },
};

const monthNames = {
  en: ["January","February","March","April","May","June","July","August","September","October","November","December"],
  cs: ["leden","únor","březen","duben","květen","červen","červenec","srpen","září","říjen","listopad","prosinec"],
  de: ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],
};

export function AvailabilityCalendar({ locale }: { locale: Locale }) {
  const [ready, setReady] = useState(false);
  const [today, setToday] = useState("");
  const [month, setMonth] = useState(() => new Date(2026, 0, 1));
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const copy = text[locale];

  useEffect(() => {
    const currentDay = pragueTodayISO();
    const currentDate = fromISO(currentDay);
    setToday(currentDay);
    setMonth(new Date(currentDate.getFullYear(), currentDate.getMonth(), 1));
    setReady(true);
  }, []);

  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);
  const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const offset = (firstDay.getDay() + 6) % 7;
  const cells: Array<number | null> = [...Array(offset).fill(null), ...Array.from({ length: count }, (_, index) => index + 1)];
  const minEnd = start ? localISO(addMonth(start)) : "";
  const valid = Boolean(start && end && end >= minEnd);
  const monthKey = localISO(month).slice(0, 7);
  const previousDisabled = !ready || monthKey <= today.slice(0, 7);

  const displayDate = (value: string) => value
    ? fromISO(value).toLocaleDateString(locale === "cs" ? "cs-CZ" : locale === "de" ? "de-DE" : "en-GB", {
        day: "numeric", month: "short", year: "numeric",
      })
    : "—";

  function choose(day: number) {
    const value = localISO(new Date(month.getFullYear(), month.getMonth(), day));
    if (value < today) return;
    if (!start || end || value <= start) {
      setStart(value);
      setEnd("");
      return;
    }
    if (value >= minEnd) setEnd(value);
  }

  function changeMonth(delta: number) {
    setMonth(new Date(month.getFullYear(), month.getMonth() + delta, 1));
  }

  const body = [
    locale === "cs" ? "Dobrý den," : locale === "de" ? "Guten Tag," : "Hello,",
    "",
    locale === "cs" ? "mám zájem o nájem apartmánu Kanso Suites, Kyselova 5." : locale === "de" ? "ich interessiere mich für das Apartment Kanso Suites, Kyselova 5." : "I am interested in renting Kanso Suites, Kyselova 5.",
    (locale === "cs" ? "Začátek: " : locale === "de" ? "Einzug: " : "Move-in: ") + start,
    (locale === "cs" ? "Konec: " : locale === "de" ? "Auszug: " : "Move-out: ") + end,
    "",
    locale === "cs" ? "Prosím o potvrzení dostupnosti a konečné nabídky nájemného a služeb." : locale === "de" ? "Bitte bestätigen Sie die Verfügbarkeit und senden Sie mir das endgültige Mietangebot einschließlich Nebenkosten." : "Please confirm availability and send me the final rental offer, including services.",
    "",
    locale === "cs" ? "Děkuji." : locale === "de" ? "Vielen Dank." : "Thank you.",
  ].join("\n");

  const href = "mailto:petr@stillma.com?subject=" + encodeURIComponent(copy.emailSubject) + "&body=" + encodeURIComponent(body);

  if (!ready) return <div className="st-calendar-card" aria-busy="true" />;

  return (
    <div className="st-calendar-card">
      <div className="st-calendar-head">
        <div><span className="st-calendar-label">{copy.choose}</span><p>{copy.hint}</p></div>
        <div className="st-calendar-nav">
          <button type="button" onClick={() => changeMonth(-1)} aria-label={copy.prev} disabled={previousDisabled}>‹</button>
          <strong>{monthNames[locale][month.getMonth()]} {month.getFullYear()}</strong>
          <button type="button" onClick={() => changeMonth(1)} aria-label={copy.next}>›</button>
        </div>
      </div>
      <div className="st-calendar-grid">
        {copy.days.map(day => <span className="st-calendar-weekday" key={day}>{day}</span>)}
        {cells.map((day, index) => {
          if (!day) return <span className="st-calendar-empty" key={"empty-" + index} />;
          const value = localISO(new Date(month.getFullYear(), month.getMonth(), day));
          const disabled = value < today || Boolean(start && !end && value > start && value < minEnd);
          const isStart = value === start;
          const isEnd = value === end;
          const inRange = start && end && value > start && value < end;
          return (
            <button
              type="button"
              key={value}
              disabled={disabled}
              onClick={() => choose(day)}
              className={"st-calendar-day" + (isStart ? " is-start" : "") + (isEnd ? " is-end" : "") + (inRange ? " is-range" : "")}
              aria-pressed={isStart || isEnd}
              aria-label={value}
            >
              {day}
            </button>
          );
        })}
      </div>
      <div className="st-calendar-selection">
        <div><span>{copy.in}</span><strong>{displayDate(start)}</strong></div>
        <i>→</i>
        <div><span>{copy.out}</span><strong>{displayDate(end)}</strong></div>
      </div>
      <p className="st-calendar-min">{copy.min}</p>
      <a
        className={"st-calendar-submit" + (!valid ? " is-disabled" : "")}
        href={valid ? href : "#"}
        onClick={(event) => { if (!valid) event.preventDefault(); }}
        aria-disabled={!valid}
        tabIndex={valid ? 0 : -1}
      >
        {copy.button}<span>↗</span>
      </a>
      {!valid ? <p className="st-calendar-foot">{copy.missing}</p> : <p className="st-calendar-foot">{copy.mailNote}</p>}
    </div>
  );
}