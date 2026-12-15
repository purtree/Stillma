"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowIcon, ChevronIcon } from "./icons";
import type { Locale } from "../lib/routing";
import { rentalContact } from "../lib/contacts";
import s from "./rental-form.module.css";

const enquiryEmail = rentalContact.email;
const dateLocales = { cs: "cs-CZ", en: "en-GB", de: "de-DE" };
const durations = [1, 3, 6, 12] as const;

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

// Use calendar months. An enquiry starting on 31 January can end on 28/29 February.
function endAfter(value: string, months: number) {
  const date = parseDate(value);
  if (!date) return "";
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + months);
  const lastDay = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
  date.setUTCDate(Math.min(day, lastDay));
  return date.getUTCFullYear() > 9999 ? "" : isoDate(date);
}

const text = {
  cs: {
    choose: "Termín nájmu", intro: "Zadejte obě data nebo si vyberte délku nájmu. Minimum je jeden měsíc.",
    lengths: ["1 měsíc", "3 měsíce", "6 měsíců", "1 rok"], length: "Délka nájmu",
    in: "Začátek nájmu", out: "Konec nájmu", residents: "Počet osob", optional: "nepovinné",
    message: "Vzkaz", messageHint: "Třeba kdy by se vám hodila prohlídka.",
    earliest: "Nájem může skončit nejdříve", emptyDate: "doplnit datum",
    startMissing: "Vyberte začátek nájmu.", endMissing: "Zvolte datum nebo délku nájmu.",
    dateInvalid: "Zadejte platné datum.", past: "Vyberte dnešní nebo pozdější datum.",
    residentsInvalid: "Zadejte kladné celé číslo nebo nechte pole prázdné.",
    fix: "Zkontrolujte prosím označená pole.", button: "Připravit e-mail", copy: "Kopírovat text",
    mailNote: "Zprávu si zkontrolujete a odešlete ve své e-mailové aplikaci.",
    emailAction: "Pokud se aplikace neotevřela, zkopírujte si text do e-mailu. Formulář sám nic neodesílá.",
    copied: `Text je zkopírovaný. Vložte ho do e-mailu pro ${enquiryEmail}.`,
    copyFailed: "Zkopírujte prosím označený text ručně.",
    direct: "Napsat přímo", draft: "Náhled e-mailu", draftLabel: "Text zprávy",
    to: "Komu", subjectLabel: "Předmět", subject: "Kyselova 5 — zájem o pronájem bytu",
    greeting: "Dobrý den, pane Urbánku,", request: "mám zájem o pronájem bytu v Kyselově 5.",
    confirm: "Je byt v tomto termínu volný? Prosím o upřesnění měsíčního nájmu a služeb zahrnutých v ceně.", thanks: "Děkuji.",
    calendar: "Vybrat v kalendáři", calendarNote: "Volný termín vám potvrdí Vlastimil Urbánek e-mailem. Kalendář nezobrazuje obsazenost.",
    chooseStart: "Vyberte začátek nájmu.", chooseEnd: "Vyberte konec nájmu, nejdříve", selected: "Vybraný termín",
    prev: "Předchozí měsíc", next: "Další měsíc", clear: "Vymazat termín",
    days: ["Po", "Út", "St", "Čt", "Pá", "So", "Ne"],
  },
  en: {
    choose: "Rental dates", intro: "Enter both dates or choose a rental term. The minimum is one month.",
    lengths: ["1 month", "3 months", "6 months", "1 year"], length: "Rental term",
    in: "Move-in date", out: "Move-out date", residents: "Number of people", optional: "optional",
    message: "Message", messageHint: "For example, when would you like to view the flat?",
    earliest: "The earliest move-out date is", emptyDate: "add date",
    startMissing: "Choose a move-in date.", endMissing: "Choose a date or a rental term.",
    dateInvalid: "Enter a valid date.", past: "Choose today or a later date.",
    residentsInvalid: "Enter a whole number of 1 or more, or leave this field blank.",
    fix: "Please check the highlighted fields.", button: "Prepare email", copy: "Copy message",
    mailNote: "You’ll review and send the message in your email app.",
    emailAction: "If your email app didn’t open, copy the message into an email. Nothing has been sent automatically.",
    copied: `Message copied. Paste it into an email to ${enquiryEmail}.`,
    copyFailed: "Please copy the selected text manually.",
    direct: "Email directly", draft: "Preview email", draftLabel: "Message text",
    to: "To", subjectLabel: "Subject", subject: "Kyselova 5 — rental enquiry",
    greeting: "Dear Mr Urbánek,", request: "I’m interested in renting the flat at Kyselova 5.",
    confirm: "Is the flat available for these dates? Could you confirm the monthly rent and what it includes?", thanks: "Thank you.",
    calendar: "Choose on a calendar", calendarNote: "Vlastimil Urbánek will confirm availability by email. This calendar only helps you select dates.",
    chooseStart: "Choose a move-in date.", chooseEnd: "Choose a move-out date on or after", selected: "Selected dates",
    prev: "Previous month", next: "Next month", clear: "Clear dates",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  de: {
    choose: "Mietzeitraum", intro: "Geben Sie beide Daten ein oder wählen Sie die Mietdauer. Die Mindestdauer beträgt einen Monat.",
    lengths: ["1 Monat", "3 Monate", "6 Monate", "1 Jahr"], length: "Mietdauer",
    in: "Einzugsdatum", out: "Auszugsdatum", residents: "Personenzahl", optional: "optional",
    message: "Nachricht", messageHint: "Wann hätten Sie Zeit für eine Besichtigung?",
    earliest: "Das früheste Auszugsdatum ist der", emptyDate: "Datum ergänzen",
    startMissing: "Wählen Sie ein Einzugsdatum.", endMissing: "Wählen Sie ein Datum oder die Mietdauer.",
    dateInvalid: "Geben Sie ein gültiges Datum ein.", past: "Wählen Sie heute oder einen späteren Tag.",
    residentsInvalid: "Geben Sie eine ganze Zahl ab 1 ein oder lassen Sie das Feld leer.",
    fix: "Bitte überprüfen Sie die markierten Felder.", button: "E-Mail vorbereiten", copy: "Text kopieren",
    mailNote: "Sie prüfen und versenden die Nachricht in Ihrem E-Mail-Programm.",
    emailAction: "Falls sich Ihr E-Mail-Programm nicht öffnet, kopieren Sie den Text in eine E-Mail. Es wurde nichts automatisch versendet.",
    copied: `Text kopiert. Fügen Sie ihn in eine E-Mail an ${enquiryEmail} ein.`,
    copyFailed: "Bitte kopieren Sie den markierten Text manuell.",
    direct: "Direkt schreiben", draft: "E-Mail-Vorschau", draftLabel: "Nachrichtentext",
    to: "An", subjectLabel: "Betreff", subject: "Kyselova 5 — Mietanfrage",
    greeting: "Guten Tag, Herr Urbánek,", request: "ich interessiere mich für die Wohnung in der Kyselova 5.",
    confirm: "Ist die Wohnung in diesem Zeitraum frei? Bitte teilen Sie mir die monatliche Miete und die enthaltenen Nebenkosten mit.", thanks: "Vielen Dank.",
    calendar: "Im Kalender auswählen", calendarNote: "Vlastimil Urbánek bestätigt die Verfügbarkeit per E-Mail. Der Kalender zeigt keine Belegung an.",
    chooseStart: "Wählen Sie das Einzugsdatum.", chooseEnd: "Wählen Sie das Auszugsdatum, frühestens am", selected: "Gewählter Zeitraum",
    prev: "Vorheriger Monat", next: "Nächster Monat", clear: "Auswahl löschen",
    days: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
  },
};

export function AvailabilityCalendar({ locale }: { locale: Locale }) {
  const id = useId();
  const copy = text[locale];
  const [today, setToday] = useState("");
  const [month, setMonth] = useState("");
  const [start, setStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const [duration, setDuration] = useState<number | null>(null);
  const [residents, setResidents] = useState("");
  const [message, setMessage] = useState("");
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const startRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLInputElement>(null);
  const residentsRef = useRef<HTMLInputElement>(null);
  const draftRef = useRef<HTMLTextAreaElement>(null);
  const focusDate = useRef("");
  const daysRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (focusDate.current) {
      daysRef.current?.querySelector<HTMLButtonElement>(`[data-date="${focusDate.current}"]`)?.focus({ preventScroll: true });
      focusDate.current = "";
    }
  }, [month, start]);

  const minEnd = endAfter(start, 1);
  const end = duration ? endAfter(start, duration) : customEnd;
  const dateFormat = new Intl.DateTimeFormat(dateLocales[locale], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const formatDate = (value: string) => {
    const date = parseDate(value);
    return date ? dateFormat.format(date) : copy.emptyDate;
  };

  function getErrors(currentDay: string) {
    return {
      start: !start ? copy.startMissing : !parseDate(start) || !minEnd ? copy.dateInvalid : start < currentDay ? copy.past : "",
      end: !end ? copy.endMissing : !parseDate(end) ? copy.dateInvalid : minEnd && end < minEnd ? `${copy.earliest} ${formatDate(minEnd)}.` : "",
      residents: residents && (!/^[1-9]\d*$/.test(residents) || !Number.isSafeInteger(Number(residents))) ? copy.residentsInvalid : "",
    };
  }

  const errors = getErrors(today);
  // Validate entered values on change. Inserting a message on blur would move the button being clicked.
  const startError = attempted || start ? errors.start : "";
  const endError = (attempted || end) && !(duration && errors.start) ? errors.end : "";
  const residentsError = errors.residents;
  const body = [
    copy.greeting, "", copy.request, "",
    `${copy.in}: ${formatDate(start)}`,
    `${copy.out}: ${formatDate(end)}`,
    ...(residents ? [`${copy.residents}: ${residents}`] : []),
    "", copy.confirm,
    ...(message.trim() ? ["", message.trim()] : []),
    "", copy.thanks,
  ].join("\n");
  const emailHref = `mailto:${enquiryEmail}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`;

  function updateStart(value: string) {
    setStart(value);
    setStatus("");
    if (parseDate(value) && value >= today) {
      const earliest = endAfter(value, 1);
      setMonth((!duration && earliest && end < earliest ? earliest : value).slice(0, 7));
    }
  }

  function chooseDuration(months: number) {
    setStatus("");
    setCustomEnd("");
    setDuration(duration === months ? null : months);
    if (duration !== months && errors.start) startRef.current?.focus();
  }

  function clearDates() {
    setStart("");
    setCustomEnd("");
    setDuration(null);
    setMonth(today.slice(0, 7));
    setStatus("");
    setAttempted(false);
    startRef.current?.focus();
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
      await navigator.clipboard.writeText(body);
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
    if (!minEnd || start < currentDay || !errors.end || value <= start) {
      setStart(value);
      setCustomEnd("");
      setAttempted(false);
      if (!duration) {
        const earliest = endAfter(value, 1);
        if (!earliest) return;
        focusDate.current = earliest;
        setMonth(earliest.slice(0, 7));
      }
    } else if (value >= minEnd) {
      setCustomEnd(value);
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
    return <p className={s.card}>{copy.direct} <a href={`mailto:${enquiryEmail}`}>{enquiryEmail}</a></p>;
  }

  const firstDay = parseDate(month + "-01")!;
  const daysInMonth = new Date(Date.UTC(firstDay.getUTCFullYear(), firstDay.getUTCMonth() + 1, 0)).getUTCDate();
  const offset = (firstDay.getUTCDay() + 6) % 7;
  const cells: Array<number | null> = [...Array(offset).fill(null), ...Array.from({ length: daysInMonth }, (_, index) => index + 1)];
  const monthLabel = new Intl.DateTimeFormat(dateLocales[locale], { month: "long", year: "numeric", timeZone: "UTC" }).format(firstDay);
  const selectedDates = errors.start || errors.end ? "" : `${formatDate(start)} – ${formatDate(end)}`;

  return (
    <div className={s.card}>
      <form method="dialog" className={s.form} noValidate onSubmit={prepareEmail} aria-labelledby={`${id}-title`}>
        <div>
          <h3 id={`${id}-title`}>{copy.choose}</h3>
          <p id={`${id}-intro`}>{copy.intro}</p>
        </div>
        <div className={s.dates}>
          <div className={s.field}>
            <label htmlFor={`${id}-start`}>{copy.in}</label>
            <input ref={startRef} id={`${id}-start`} name="move-in" type="date" required min={today} value={start}
              onChange={(event) => updateStart(event.target.value)}
              aria-invalid={Boolean(startError)} aria-describedby={startError ? `${id}-start-error` : `${id}-intro`} />
            {startError && <p className={s.error} id={`${id}-start-error`}>{startError}</p>}
          </div>
          <div className={s.field}>
            <label htmlFor={`${id}-end`}>{copy.out}</label>
            <input ref={endRef} id={`${id}-end`} name="move-out" type="date" required min={minEnd || today} value={end}
              onChange={(event) => { setCustomEnd(event.target.value); setDuration(null); setStatus(""); }}
              aria-invalid={Boolean(endError)} aria-describedby={endError ? `${id}-end-error` : `${id}-minimum`} />
            {endError && <p className={s.error} id={`${id}-end-error`}>{endError}</p>}
          </div>
        </div>
        <div className={s.shortcuts} role="group" aria-label={copy.length}>
          {durations.map((months, index) => (
            <button type="button" key={months} aria-pressed={duration === months}
              disabled={Boolean(start && !errors.start && !endAfter(start, months))}
              onClick={() => chooseDuration(months)}>{copy.lengths[index]}</button>
          ))}
        </div>
        <p id={`${id}-minimum`} className={s.hint} aria-live="polite">
          {selectedDates ? `${copy.selected} · ${selectedDates}` : !errors.start && !endError ? `${copy.earliest} ${formatDate(minEnd)}.` : duration ? copy.chooseStart : null}
        </p>
        <div className={s.selector}>
          <details className={s.details}>
            <summary>{copy.calendar}<ChevronIcon direction="down" /></summary>
            <p>{copy.calendarNote}</p>
            <div className={s.navigation}>
              <button type="button" onClick={() => changeMonth(-1)} aria-label={copy.prev} disabled={month <= today.slice(0, 7)}><ChevronIcon direction="left" /></button>
              <strong aria-live="polite">{monthLabel}</strong>
              <button type="button" onClick={() => changeMonth(1)} aria-label={copy.next} disabled={month === "9999-12"}><ChevronIcon /></button>
            </div>
            <p className={s.step} aria-live="polite">{selectedDates || (!errors.start ? `${copy.chooseEnd} ${formatDate(minEnd)}.` : copy.chooseStart)}</p>
            <div className={s.grid} ref={daysRef} role="group" aria-label={`${copy.calendar} · ${monthLabel}`}>
              {copy.days.map((day) => <span key={day} aria-hidden="true">{day}</span>)}
              {cells.map((day, index) => {
                if (!day) return <span key={`empty-${index}`} aria-hidden="true" />;
                const value = `${month}-${String(day).padStart(2, "0")}`;
                const isStart = value === start;
                const isEnd = value === end;
                const inRange = start && end && value > start && value < end;
                const disabled = value < today || Boolean(!errors.start && errors.end && value > start && value < minEnd);
                return (
                  <button type="button" key={value} data-date={value} disabled={disabled} onClick={() => chooseCalendarDate(value)}
                    className={inRange ? s.range : undefined} aria-pressed={isStart || isEnd}
                    aria-current={value === today ? "date" : undefined}
                    aria-label={`${formatDate(value)}${isStart ? `, ${copy.in}` : isEnd ? `, ${copy.out}` : ""}`}>{day}</button>
                );
              })}
            </div>
          </details>
          {(start || end || duration) && <button className={s.clear} type="button" onClick={clearDates}>{copy.clear}</button>}
        </div>
        <div className={s.other}>
          <div className={s.field}>
            <label htmlFor={`${id}-residents`}>{copy.residents} <span>({copy.optional})</span></label>
            <input ref={residentsRef} id={`${id}-residents`} name="residents" type="text" inputMode="numeric"
              value={residents} onChange={(event) => { setResidents(event.target.value); setStatus(""); }}
              aria-invalid={Boolean(residentsError)} aria-describedby={residentsError ? `${id}-residents-error` : undefined} />
            {residentsError && <p className={s.error} id={`${id}-residents-error`}>{residentsError}</p>}
          </div>
          <div className={s.field}>
            <label htmlFor={`${id}-message`}>{copy.message} <span>({copy.optional})</span></label>
            <textarea id={`${id}-message`} name="message" rows={2} maxLength={1000} value={message} placeholder={copy.messageHint}
              onChange={(event) => { setMessage(event.target.value); setStatus(""); }} />
          </div>
        </div>
        <div>
          <div className={s.actions}>
            <button className={s.primary} type="submit" aria-describedby={`${id}-mail-note`}>{copy.button}<ArrowIcon /></button>
            <button className={s.secondary} type="button" onClick={copyDraft}>{copy.copy}</button>
          </div>
          <p id={`${id}-mail-note`} className={s.note}>{copy.mailNote}</p>
          <p className={s.status} role="status" aria-atomic="true">{status}</p>
        </div>
      </form>
      <details className={s.details} open={draftOpen} onToggle={(event) => setDraftOpen(event.currentTarget.open)}>
        <summary>{copy.draft}<ChevronIcon direction="down" /></summary>
        <p>{copy.to} · <a href={`mailto:${enquiryEmail}`}>{enquiryEmail}</a></p>
        <p>{copy.subjectLabel} · {copy.subject}</p>
        <textarea ref={draftRef} aria-label={copy.draftLabel} rows={12} value={body} readOnly />
      </details>
    </div>
  );
}
