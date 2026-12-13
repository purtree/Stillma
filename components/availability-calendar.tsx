"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowIcon, ChevronIcon } from "./icons";
import type { Locale } from "./site";
import { accommodationContact } from "../lib/contacts";

const enquiryEmail = accommodationContact.email;
const dateLocales = { cs: "cs-CZ", en: "en-GB", de: "de-DE" };

function isoDate(date: Date) {
  return [date.getUTCFullYear(), String(date.getUTCMonth() + 1).padStart(2, "0"), String(date.getUTCDate()).padStart(2, "0")].join("-");
}

function parseDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(value + "T12:00:00Z");
  return Number.isNaN(date.getTime()) || isoDate(date) !== value ? null : date;
}

function pragueTodayISO() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Prague", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

// One calendar month, clamped to the last day of the following month.
// For example, 31 January ends on 28/29 February, not after a fixed night count.
function minimumEndISO(value: string) {
  const date = parseDate(value);
  if (!date) return "";
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + 1);
  const lastDay = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
  date.setUTCDate(Math.min(day, lastDay));
  return date.getUTCFullYear() > 9999 ? "" : isoDate(date);
}

const text = {
  cs: {
    choose: "Váš termín", intro: "Zvolte začátek a konec nájmu. Minimální doba je jeden měsíc.",
    in: "Začátek nájmu", out: "Konec nájmu", residents: "Počet osob", optional: "nepovinné",
    message: "Chcete se na něco zeptat?", messageHint: "Napište, co je pro vás při výběru bydlení důležité.",
    earliest: "Nejdřívější konec nájmu:", emptyDate: "doplnit datum",
    startMissing: "Vyberte začátek nájmu.", endMissing: "Vyberte konec nájmu.",
    dateInvalid: "Zadejte platné datum.", past: "Začátek nájmu nemůže být v minulosti.",
    short: "Konec nájmu musí být nejdříve", residentsInvalid: "Uveďte celé číslo od 1, nebo pole ponechte prázdné.",
    fix: "Zkontrolujte prosím označená pole.", button: "Připravit e-mail", copy: "Zkopírovat poptávku",
    mailNote: "Otevře se vaše e-mailová aplikace s připravenou zprávou. Zprávu odešlete sami. Dostupnost potvrdíme v odpovědi.",
    emailAction: "Pokud se e-mailová aplikace neotevřela, zkopírujte si poptávku nebo napište na uvedenou adresu. Nic se automaticky neodeslalo.",
    copied: `Poptávka je zkopírovaná. Vložte ji do svého e-mailu a odešlete na ${enquiryEmail}.`,
    copyFailed: "Automatické kopírování není dostupné. Text níže můžete označit a zkopírovat ručně.",
    direct: "Můžete nám napsat i bez přesného termínu:", draft: "Náhled zprávy a ruční kopírování", draftLabel: "Text poptávky",
    to: "Komu", subjectLabel: "Předmět", subject: "Kanso Suites — poptávka nájmu Kyselova 5",
    greeting: "Dobrý den,", request: "mám zájem o pronájem apartmánu Kanso Suites, Kyselova 5.",
    confirm: "Prosím o potvrzení dostupnosti, konečné ceny a rozsahu zahrnutých služeb.", thanks: "Děkuji.",
    calendar: "Vybrat termín v kalendáři", calendarNote: "Kalendář slouží pouze k výběru termínu a nezobrazuje aktuální obsazenost.",
    chooseStart: "Vyberte začátek nájmu.", chooseEnd: "Nyní vyberte konec nájmu, nejdříve", selected: "Vybraný termín:",
    prev: "Předchozí měsíc", next: "Další měsíc", clear: "Vymazat termín", loading: "Připravujeme výběr termínu…",
    days: ["Po", "Út", "St", "Čt", "Pá", "So", "Ne"],
  },
  en: {
    choose: "Your dates", intro: "Choose your move-in and move-out dates. The minimum rental term is one month.",
    in: "Move-in date", out: "Move-out date", residents: "Number of people", optional: "optional",
    message: "Anything you would like to ask?", messageHint: "Tell us what matters to you when choosing a home.",
    earliest: "Earliest move-out date:", emptyDate: "add date",
    startMissing: "Choose a move-in date.", endMissing: "Choose a move-out date.",
    dateInvalid: "Enter a valid date.", past: "The move-in date cannot be in the past.",
    short: "The earliest move-out date is", residentsInvalid: "Enter a whole number of 1 or more, or leave this field empty.",
    fix: "Please check the highlighted fields.", button: "Prepare email", copy: "Copy enquiry",
    mailNote: "This opens your email app with a prepared message. You send it yourself. We confirm availability in our reply.",
    emailAction: "If your email app did not open, copy the enquiry or write to the address below. Nothing has been sent automatically.",
    copied: `Enquiry copied. Paste it into your email and send it to ${enquiryEmail}.`,
    copyFailed: "Automatic copying is unavailable. Select the text below and copy it manually.",
    direct: "You can also write without exact dates:", draft: "Preview the message or copy it manually", draftLabel: "Enquiry text",
    to: "To", subjectLabel: "Subject", subject: "Kanso Suites — Kyselova 5 rental enquiry",
    greeting: "Hello,", request: "I am interested in renting Kanso Suites, Kyselova 5.",
    confirm: "Please confirm availability, the final price and the included services.", thanks: "Thank you.",
    calendar: "Choose dates in the calendar", calendarNote: "This calendar only selects dates. It does not show live availability.",
    chooseStart: "Choose your move-in date.", chooseEnd: "Now choose a move-out date, no earlier than", selected: "Selected dates:",
    prev: "Previous month", next: "Next month", clear: "Clear dates", loading: "Preparing the date selector…",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  de: {
    choose: "Ihr Zeitraum", intro: "Wählen Sie Ihr Ein- und Auszugsdatum. Die Mindestmietdauer beträgt einen Monat.",
    in: "Einzugsdatum", out: "Auszugsdatum", residents: "Personenzahl", optional: "optional",
    message: "Haben Sie Fragen?", messageHint: "Schreiben Sie uns, was Ihnen bei der Wohnungssuche wichtig ist.",
    earliest: "Frühestes Auszugsdatum:", emptyDate: "Datum ergänzen",
    startMissing: "Wählen Sie ein Einzugsdatum.", endMissing: "Wählen Sie ein Auszugsdatum.",
    dateInvalid: "Geben Sie ein gültiges Datum ein.", past: "Das Einzugsdatum darf nicht in der Vergangenheit liegen.",
    short: "Das früheste Auszugsdatum ist der", residentsInvalid: "Geben Sie eine ganze Zahl ab 1 ein oder lassen Sie das Feld leer.",
    fix: "Bitte überprüfen Sie die markierten Felder.", button: "E-Mail vorbereiten", copy: "Anfrage kopieren",
    mailNote: "Ihr E-Mail-Programm öffnet sich mit einer vorbereiteten Nachricht. Sie versenden die Nachricht selbst. Wir bestätigen die Verfügbarkeit in unserer Antwort.",
    emailAction: "Falls sich Ihr E-Mail-Programm nicht geöffnet hat, kopieren Sie die Anfrage oder schreiben Sie an die angegebene Adresse. Es wurde nichts automatisch versendet.",
    copied: `Anfrage kopiert. Fügen Sie den Text in Ihre E-Mail ein und senden Sie diese an ${enquiryEmail}.`,
    copyFailed: "Automatisches Kopieren ist nicht verfügbar. Markieren Sie den Text unten und kopieren Sie ihn manuell.",
    direct: "Sie können uns auch ohne genaue Daten schreiben:", draft: "Nachricht ansehen oder manuell kopieren", draftLabel: "Text der Anfrage",
    to: "An", subjectLabel: "Betreff", subject: "Kanso Suites — Mietanfrage Kyselova 5",
    greeting: "Guten Tag,", request: "ich interessiere mich für die Wohnung Kanso Suites, Kyselova 5.",
    confirm: "Bitte bestätigen Sie die Verfügbarkeit, den endgültigen Preis und die enthaltenen Nebenkosten.", thanks: "Vielen Dank.",
    calendar: "Zeitraum im Kalender auswählen", calendarNote: "Der Kalender dient nur zur Datumsauswahl. Er zeigt keine aktuelle Belegung an.",
    chooseStart: "Wählen Sie Ihr Einzugsdatum.", chooseEnd: "Wählen Sie nun Ihr Auszugsdatum, frühestens am", selected: "Ausgewählter Zeitraum:",
    prev: "Vorheriger Monat", next: "Nächster Monat", clear: "Auswahl löschen", loading: "Datumsauswahl wird vorbereitet…",
    days: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
  },
};

export function AvailabilityCalendar({ locale }: { locale: Locale }) {
  const id = useId();
  const copy = text[locale];
  const [today, setToday] = useState("");
  const [month, setMonth] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [residents, setResidents] = useState("");
  const [message, setMessage] = useState("");
  const [attempted, setAttempted] = useState(false);
  const [touched, setTouched] = useState({ start: false, end: false, residents: false });
  const [status, setStatus] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const startRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLInputElement>(null);
  const residentsRef = useRef<HTMLInputElement>(null);
  const draftRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    function refreshToday() {
      const currentDay = pragueTodayISO();
      setToday(currentDay);
      setMonth((current) => current && current >= currentDay.slice(0, 7) ? current : currentDay.slice(0, 7));
    }
    function onVisibilityChange() {
      if (document.visibilityState === "visible") refreshToday();
    }
    refreshToday();
    window.addEventListener("focus", refreshToday);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.removeEventListener("focus", refreshToday);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  const minEnd = minimumEndISO(start);
  const formatDate = (value: string) => {
    const date = parseDate(value);
    return date ? new Intl.DateTimeFormat(dateLocales[locale], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date) : copy.emptyDate;
  };

  function getErrors(currentDay: string) {
    return {
      start: !start ? copy.startMissing : !parseDate(start) || !minEnd ? copy.dateInvalid : start < currentDay ? copy.past : "",
      end: !end ? copy.endMissing : !parseDate(end) ? copy.dateInvalid : minEnd && end < minEnd ? `${copy.short} ${formatDate(minEnd)}.` : "",
      residents: residents && (!/^[1-9]\d*$/.test(residents) || !Number.isSafeInteger(Number(residents))) ? copy.residentsInvalid : "",
    };
  }

  const errors = getErrors(today);
  const startError = attempted || touched.start ? errors.start : "";
  const endError = attempted || touched.end ? errors.end : "";
  const residentsError = attempted || touched.residents ? errors.residents : "";
  const body = [
    copy.greeting, "", copy.request,
    `${copy.in}: ${formatDate(start)}`,
    `${copy.out}: ${formatDate(end)}`,
    ...(residents ? [`${copy.residents}: ${residents}`] : []),
    ...(message.trim() ? ["", message.trim()] : []),
    "", copy.confirm, "", copy.thanks,
  ].join("\n");
  const emailHref = `mailto:${enquiryEmail}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(body)}`;
  const draft = `${copy.to}: ${enquiryEmail}\n${copy.subjectLabel}: ${copy.subject}\n\n${body}`;

  function updateStart(value: string) {
    setStart(value);
    setStatus("");
    if (parseDate(value) && value >= today) setMonth(value.slice(0, 7));
  }

  function validateAction() {
    const currentDay = pragueTodayISO();
    if (currentDay !== today) setToday(currentDay);
    setAttempted(true);
    const currentErrors = getErrors(currentDay);
    const firstError = currentErrors.start ? startRef : currentErrors.end ? endRef : currentErrors.residents ? residentsRef : null;
    if (firstError) {
      setStatus(copy.fix);
      firstError.current?.focus();
      return false;
    }
    return true;
  }

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validateAction()) return;
    setStatus(copy.emailAction);
    window.location.href = emailHref;
  }

  async function copyDraft() {
    if (!validateAction()) return;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(draft);
      setStatus(copy.copied);
    } catch {
      setStatus(copy.copyFailed);
      setDraftOpen(true);
      window.setTimeout(() => {
        draftRef.current?.focus();
        draftRef.current?.select();
      }, 0);
    }
  }

  function chooseCalendarDate(value: string) {
    const currentDay = pragueTodayISO();
    setToday(currentDay);
    if (value < currentDay) return;
    setStatus("");
    if (!parseDate(start) || end || value <= start) {
      setStart(value);
      setEnd("");
      setTouched({ start: true, end: false, residents: touched.residents });
      setAttempted(false);
    } else if (minEnd && value >= minEnd) {
      setEnd(value);
      setTouched((current) => ({ ...current, end: true }));
    }
  }

  function changeMonth(delta: number) {
    const date = parseDate(month + "-01");
    if (!date) return;
    date.setUTCMonth(date.getUTCMonth() + delta);
    const nextMonth = isoDate(date).slice(0, 7);
    if (nextMonth >= today.slice(0, 7) && date.getUTCFullYear() <= 9999) setMonth(nextMonth);
  }

  if (!today || !month) {
    return (
      <div className="st-calendar-card">
        <p className="st-calendar-label" role="status">{copy.loading}</p>
        <p className="st-enquiry-direct">{copy.direct} <a href={`mailto:${enquiryEmail}`}>{enquiryEmail}</a></p>
      </div>
    );
  }

  const firstDay = parseDate(month + "-01")!;
  const daysInMonth = new Date(Date.UTC(firstDay.getUTCFullYear(), firstDay.getUTCMonth() + 1, 0)).getUTCDate();
  const offset = (firstDay.getUTCDay() + 6) % 7;
  const cells: Array<number | null> = [...Array(offset).fill(null), ...Array.from({ length: daysInMonth }, (_, index) => index + 1)];
  const monthLabel = new Intl.DateTimeFormat(dateLocales[locale], { month: "long", year: "numeric", timeZone: "UTC" }).format(firstDay);

  return (
    <div className="st-calendar-card">
      <form className="st-enquiry-form" noValidate onSubmit={prepareEmail} aria-labelledby={`${id}-title`}>
        <div className="st-calendar-head">
          <div><h3 className="st-calendar-label" id={`${id}-title`}>{copy.choose}</h3><p id={`${id}-intro`}>{copy.intro}</p></div>
        </div>
        <div className="st-enquiry-fields">
          <div className="st-field">
            <label htmlFor={`${id}-start`}>{copy.in}</label>
            <input ref={startRef} id={`${id}-start`} name="move-in" type="date" required min={today} value={start} onChange={(event) => updateStart(event.target.value)} onBlur={() => setTouched((current) => ({ ...current, start: true }))} aria-invalid={Boolean(startError)} aria-describedby={`${id}-intro${startError ? ` ${id}-start-error` : ""}`} />
            {startError && <p className="st-field-error" id={`${id}-start-error`}>{startError}</p>}
          </div>
          <div className="st-field">
            <label htmlFor={`${id}-end`}>{copy.out}</label>
            <input ref={endRef} id={`${id}-end`} name="move-out" type="date" required min={minEnd || today} value={end} onChange={(event) => { setEnd(event.target.value); setStatus(""); }} onBlur={() => setTouched((current) => ({ ...current, end: true }))} aria-invalid={Boolean(endError)} aria-describedby={`${id}-minimum${endError ? ` ${id}-end-error` : ""}`} />
            <p className="st-field-hint" id={`${id}-minimum`}>{minEnd ? `${copy.earliest} ${formatDate(minEnd)}` : copy.intro}</p>
            {endError && <p className="st-field-error" id={`${id}-end-error`}>{endError}</p>}
          </div>
        </div>
        <details className="st-calendar-disclosure">
          <summary>{copy.calendar}<ChevronIcon direction="down" /></summary>
          <p className="st-calendar-foot">{copy.calendarNote}</p>
          <div className="st-calendar-nav">
            <button type="button" onClick={() => changeMonth(-1)} aria-label={copy.prev} disabled={month <= today.slice(0, 7)}><ChevronIcon direction="left" /></button>
            <strong aria-live="polite">{monthLabel}</strong>
            <button type="button" onClick={() => changeMonth(1)} aria-label={copy.next} disabled={month === "9999-12"}><ChevronIcon /></button>
          </div>
          <p className="st-calendar-foot" aria-live="polite">{start && end ? `${copy.selected} ${formatDate(start)} – ${formatDate(end)}` : minEnd ? `${copy.chooseEnd} ${formatDate(minEnd)}.` : copy.chooseStart}</p>
          <div className="st-calendar-grid" role="group" aria-label={`${copy.calendar}: ${monthLabel}`}>
            {copy.days.map((day) => <span className="st-calendar-weekday" key={day} aria-hidden="true">{day}</span>)}
            {cells.map((day, index) => {
              if (!day) return <span className="st-calendar-empty" key={`empty-${index}`} aria-hidden="true" />;
              const value = `${month}-${String(day).padStart(2, "0")}`;
              const isStart = value === start;
              const isEnd = value === end;
              const inRange = start && end && value > start && value < end;
              const disabled = value < today || Boolean(minEnd && !end && value > start && value < minEnd);
              return <button type="button" key={value} disabled={disabled} onClick={() => chooseCalendarDate(value)} className={`st-calendar-day${isStart ? " is-start" : ""}${isEnd ? " is-end" : ""}${inRange ? " is-range" : ""}${value === today ? " is-today" : ""}`} aria-pressed={isStart || isEnd} aria-current={value === today ? "date" : undefined} aria-label={`${formatDate(value)}${isStart ? `, ${copy.in}` : isEnd ? `, ${copy.out}` : ""}`}>{day}</button>;
            })}
          </div>
          {(start || end) && <button className="st-copy-button" type="button" onClick={() => { setStart(""); setEnd(""); setStatus(""); setAttempted(false); setTouched((current) => ({ ...current, start: false, end: false })); }}>{copy.clear}</button>}
        </details>
        <div className="st-field">
          <label htmlFor={`${id}-residents`}>{copy.residents} <span>({copy.optional})</span></label>
          <input ref={residentsRef} id={`${id}-residents`} name="residents" type="number" inputMode="numeric" min="1" step="1" value={residents} onChange={(event) => { setResidents(event.target.value); setStatus(""); }} onBlur={() => setTouched((current) => ({ ...current, residents: true }))} aria-invalid={Boolean(residentsError)} aria-describedby={residentsError ? `${id}-residents-error` : undefined} />
          {residentsError && <p className="st-field-error" id={`${id}-residents-error`}>{residentsError}</p>}
        </div>
        <div className="st-field">
          <label htmlFor={`${id}-message`}>{copy.message} <span>({copy.optional})</span></label>
          <textarea id={`${id}-message`} name="message" rows={3} maxLength={1000} value={message} onChange={(event) => { setMessage(event.target.value); setStatus(""); }} aria-describedby={`${id}-message-hint`} />
          <p className="st-field-hint" id={`${id}-message-hint`}>{copy.messageHint}</p>
        </div>
        <p className="st-calendar-foot" id={`${id}-mail-note`}>{copy.mailNote}</p>
        <div className="st-enquiry-actions">
          <button className="st-calendar-submit" type="submit" aria-describedby={`${id}-mail-note`}>{copy.button}<ArrowIcon /></button>
          <button className="st-copy-button" type="button" onClick={copyDraft}>{copy.copy}</button>
        </div>
        <p className="st-enquiry-status" role="status" aria-live="polite" aria-atomic="true">{status}</p>
      </form>
      <p className="st-enquiry-direct">{copy.direct}<br /><a href={`mailto:${enquiryEmail}`}>{enquiryEmail}</a></p>
      <details className="st-draft-disclosure" open={draftOpen} onToggle={(event) => setDraftOpen(event.currentTarget.open)}>
        <summary>{copy.draft}<ChevronIcon direction="down" /></summary>
        <label htmlFor={`${id}-draft`}>{copy.draftLabel}</label>
        <textarea className="st-draft-text" ref={draftRef} id={`${id}-draft`} rows={12} value={draft} readOnly />
      </details>
    </div>
  );
}
