"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowIcon, ChevronIcon } from "./icons";
import type { Locale } from "../lib/routing";
import { rentalContact } from "../lib/contacts";
import { isoDate, parseDate, endAfter, earliestMoveIn, pragueTodayISO } from "../lib/rental-dates";
import { validEmail } from "../lib/enquiry";
import { enquiryCopy } from "./enquiry-copy";
import s from "./rental-form.module.css";

const enquiryEmail = rentalContact.email;
const dateLocales = { cs: "cs-CZ", en: "en-GB", de: "de-DE", ja: "ja-JP" };
const durations = [1, 3, 6, 12] as const;

// Only carry the three public fields from the rental search into the enquiry.
function readSearch(search: string, today: string) {
  const values = new URLSearchParams(search);
  const single = (key: string) => values.getAll(key).length === 1 ? values.get(key) || "" : "";
  const requested = single("moveIn");
  const guests = single("guests");
  const months = single("months");
  const start = requested >= earliestMoveIn(today) && endAfter(requested, 1) ? requested : "";
  const duration = durations.find(n => String(n) === months && (!start || endAfter(start, n))) ?? null;
  return { start, duration, residents: guests === "2" ? "2" : "1" };
}

const text = {
  cs: {
    choose: "Termín nájmu", intro: "Vyberte datum nastěhování a délku nájmu. Konec nájmu můžete zadat i ručně. Nejkratší doba nájmu je jeden měsíc.",
    lengths: ["1 měsíc", "3 měsíce", "6 měsíců", "1 rok"], length: "Délka nájmu",
    in: "Začátek nájmu", out: "Konec nájmu", residents: "Počet osob", optional: "nepovinné",
    message: "Vzkaz", messageHint: "Napište nám třeba, kdy by se vám hodila prohlídka.",
    earliest: (date: string) => `Nájem může skončit nejdříve ${date}.`, emptyDate: "doplnit datum",
    startMissing: "Vyberte začátek nájmu.", endMissing: "Vyberte délku nájmu nebo zadejte datum ukončení.",
    dateInvalid: "Zadejte platné datum.", past: (date: string) => `Nájem může začít nejdříve ${date}.`,
    residentsInvalid: "Vyberte jednu nebo dvě osoby.",
    fix: "Zkontrolujte prosím označená pole.", button: "Připravit e-mail", copy: "Kopírovat text",
    mailNote: "Formulář připraví návrh zprávy. Zkontrolujete ji a odešlete ve své e-mailové aplikaci.",
    emailAction: "Pokud se aplikace neotevřela, zkopírujte si text do e-mailu. Formulář sám nic neodesílá.",
    copied: `Text je zkopírovaný. Vložte ho do e-mailu na adresu ${enquiryEmail}.`,
    copyFailed: "Zkopírujte prosím označený text ručně.",
    direct: "Napsat přímo", draft: "Náhled e-mailu", draftLabel: "Text zprávy",
    to: "Komu", subjectLabel: "Předmět", subject: "Kyselova 5 — zájem o pronájem bytu",
    greeting: "Dobrý den, pane Urbánku,", request: "mám zájem o pronájem bytu na adrese Kyselova 5 v Praze 8.",
    confirm: "Je byt v tomto termínu volný? Prosím o potvrzení měsíční ceny a přehled služeb, které jsou v ní zahrnuté.", thanks: "Děkuji.",
    calendar: "Vybrat v kalendáři", calendarNote: "Kalendář slouží jen k výběru termínu. Vlastimil Urbánek vám e-mailem potvrdí, zda je byt volný.",
    chooseStart: "Vyberte začátek nájmu.", chooseEnd: (date: string) => `Vyberte konec nájmu, nejdříve ${date}.`, selected: "Vybraný termín",
    prev: "Předchozí měsíc", next: "Další měsíc", clear: "Vymazat termín",
    days: ["Po", "Út", "St", "Čt", "Pá", "So", "Ne"],
  },
  en: {
    choose: "Rental dates", intro: "Choose your move-in date, then select a rental period or enter your move-out date. The minimum rental period is one month.",
    lengths: ["1 month", "3 months", "6 months", "12 months"], length: "Rental period",
    in: "Move-in date", out: "Move-out date", residents: "Number of people", optional: "optional",
    message: "Message", messageHint: "Let us know if you’d like to arrange a viewing.",
    earliest: (date: string) => `The earliest move-out date is ${date}.`, emptyDate: "date to be confirmed",
    startMissing: "Choose a move-in date.", endMissing: "Choose a move-out date or select a rental period.",
    dateInvalid: "Enter a valid date.", past: (date: string) => `Choose a move-in date on or after ${date}.`,
    residentsInvalid: "Select one or two people.",
    fix: "Please check the highlighted fields.", button: "Open email app", copy: "Copy message",
    mailNote: "You can review the message in your email app before you send it.",
    emailAction: "If your email app didn’t open, copy the message and paste it into a new email. Nothing has been sent.",
    copied: `Message copied. Paste it into an email to ${enquiryEmail}.`,
    copyFailed: "Please copy the selected text manually.",
    direct: "Email Vlastimil at", draft: "Preview email", draftLabel: "Message text",
    to: "To", subjectLabel: "Subject", subject: "Kyselova 5 — rental enquiry",
    greeting: "Dear Mr Urbánek,", request: "I’m interested in renting the apartment at Kyselova 5.",
    confirm: "Is the apartment available for these dates? Could you also confirm the monthly rent and what it includes?", thanks: "Thank you.",
    calendar: "Choose dates on the calendar", calendarNote: "Use the calendar to suggest dates. Vlastimil Urbánek will confirm availability by email.",
    chooseStart: "Choose a move-in date.", chooseEnd: (date: string) => `Choose a move-out date on or after ${date}.`, selected: "Selected dates",
    prev: "Previous month", next: "Next month", clear: "Clear dates",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  de: {
    choose: "Mietzeitraum", intro: "Geben Sie Ihr Einzugsdatum an und wählen Sie die Mietdauer oder das Auszugsdatum. Die Mindestmietdauer beträgt einen Monat.",
    lengths: ["1 Monat", "3 Monate", "6 Monate", "1 Jahr"], length: "Mietdauer",
    in: "Einzugsdatum", out: "Auszugsdatum", residents: "Personenzahl", optional: "optional",
    message: "Nachricht", messageHint: "Wann hätten Sie Zeit für eine Besichtigung?",
    earliest: (date: string) => `Sie können frühestens am ${date} ausziehen.`, emptyDate: "Datum ergänzen",
    startMissing: "Wählen Sie ein Einzugsdatum.", endMissing: "Wählen Sie ein Auszugsdatum oder die Mietdauer.",
    dateInvalid: "Geben Sie ein gültiges Datum ein.", past: (date: string) => `Sie können frühestens am ${date} einziehen.`,
    residentsInvalid: "Wählen Sie eine oder zwei Personen aus.",
    fix: "Bitte überprüfen Sie die markierten Felder.", button: "E-Mail vorbereiten", copy: "Text kopieren",
    mailNote: "In Ihrem E-Mail-Programm können Sie die Nachricht prüfen und abschicken.",
    emailAction: "Falls sich Ihr E-Mail-Programm nicht geöffnet hat, kopieren Sie den Text in eine E-Mail. Das Formular verschickt keine Nachrichten.",
    copied: `Text kopiert. Fügen Sie ihn in eine E-Mail an ${enquiryEmail} ein.`,
    copyFailed: "Bitte kopieren Sie den markierten Text manuell.",
    direct: "Schreiben Sie uns an", draft: "E-Mail-Vorschau", draftLabel: "Nachrichtentext",
    to: "An", subjectLabel: "Betreff", subject: "Kyselova 5 — Mietanfrage",
    greeting: "Guten Tag, Herr Urbánek,", request: "ich interessiere mich für die Wohnung in der Kyselova 5.",
    confirm: "Ist die Wohnung in diesem Zeitraum frei? Wie hoch ist die monatliche Miete und welche Nebenkosten sind darin enthalten?", thanks: "Vielen Dank.",
    calendar: "Im Kalender auswählen", calendarNote: "Der Kalender dient nur zur Auswahl des Zeitraums. Vlastimil Urbánek teilt Ihnen per E-Mail mit, ob die Wohnung frei ist.",
    chooseStart: "Wählen Sie das Einzugsdatum.", chooseEnd: (date: string) => `Wählen Sie den ${date} oder einen späteren Tag als Auszugsdatum.`, selected: "Gewählter Zeitraum",
    prev: "Vorheriger Monat", next: "Nächster Monat", clear: "Auswahl löschen",
    days: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
  },
  ja: {
    choose: "ご希望の入居期間", intro: "入居希望日を選び、入居期間か退去予定日のいずれかを指定してください。最短の入居期間は1か月です。",
    lengths: ["1か月", "3か月", "6か月", "1年"], length: "入居期間",
    in: "入居希望日", out: "退去予定日", residents: "入居人数", optional: "任意",
    message: "ご質問・ご要望", messageHint: "内見のご希望日時などを英語でご記入ください。",
    earliest: (date: string) => `退去予定日は${date}以降でご指定ください。`, emptyDate: "日付を入力",
    startMissing: "入居希望日をお選びください。", endMissing: "退去予定日または入居期間をお選びください。",
    dateInvalid: "正しい日付を入力してください。", past: (date: string) => `入居希望日は${date}以降でご指定ください。`,
    residentsInvalid: "1名または2名をお選びください。",
    fix: "エラーのある項目をご確認ください。", button: "英文メールを作成", copy: "本文をコピー",
    mailNote: "お問い合わせのメールは英語で作成されます。ご記入のメッセージは翻訳されません。メールアプリで内容を確認してから送信してください。",
    emailAction: "メールは自動で送信されません。メールアプリが開かない場合は、本文をコピーして新規メールに貼り付けてください。",
    copied: `本文をコピーしました。${enquiryEmail}宛てのメールに貼り付けてください。`,
    copyFailed: "選択中の本文を手動でコピーしてください。",
    direct: "メールでのお問い合わせ", draft: "英文メールの下書き", draftLabel: "英文メールの本文",
    to: "宛先", subjectLabel: "件名",
    calendar: "カレンダーから選ぶ", calendarNote: "カレンダーには空き状況は表示されません。ご希望の日程を確認し、Vlastimil Urbánekがメールでお返事します。",
    chooseStart: "入居希望日をお選びください。", chooseEnd: (date: string) => `${date}以降の退去予定日をお選びください。`, selected: "ご希望の期間",
    prev: "前月", next: "翌月", clear: "日付をクリア",
    days: ["月", "火", "水", "木", "金", "土", "日"],
  },
};

export function AvailabilityCalendar({ locale, mode = "draft" }: {
  locale: Locale; mode?: "draft" | "owner" | "team" | "preview";
}) {
  const direct = mode !== "draft";
  const send = enquiryCopy[locale];
  const [email, setEmail] = useState("");
  const [checkEmail, setCheckEmail] = useState(false);
  const emailError = checkEmail && !validEmail(email.trim());
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const busy = useRef(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (sent) confirmation.current?.focus();
  }, [sent]);
  const id = useId();
  const copy = text[locale];
  const mailLocale = locale === "ja" ? "en" : locale;
  const mail = text[mailLocale];
  const [today, setToday] = useState("");
  const [month, setMonth] = useState("");
  const [start, setStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const [duration, setDuration] = useState<number | null>(null);
  const [residents, setResidents] = useState("1");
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
      const firstMonth = earliestMoveIn(currentDay).slice(0, 7);
      setToday(currentDay);
      setMonth((current) => current >= firstMonth ? current : firstMonth);
    }
    function onVisibilityChange() {
      if (document.visibilityState === "visible") refreshToday();
    }
    // The collection uses a fragment so the search stays out of server logs.
    const prefix = "#availability?";
    let frame = 0;
    function applySearch() {
      if (busy.current) return;
      setSent(false);
      setFailed(false);
      const { hash, search } = window.location;
      const fromFragment = hash.startsWith(prefix);
      const currentDay = pragueTodayISO();
      const fields = readSearch(fromFragment ? hash.slice(prefix.length) : search, currentDay);
      setToday(currentDay);
      setMonth((fields.start || earliestMoveIn(currentDay)).slice(0, 7));
      setStart(fields.start);
      setDuration(fields.duration);
      setResidents(fields.residents);
      setCustomEnd("");
      setStatus("");
      setAttempted(false);
      if (fromFragment) {
        window.cancelAnimationFrame(frame);
        frame = window.requestAnimationFrame(() => {
          document.getElementById("availability")?.scrollIntoView({ block: "start", behavior: "instant" });
        });
      }
    }
    function onHashChange() {
      if (window.location.hash.startsWith(prefix)) applySearch();
    }
    applySearch();
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("focus", refreshToday);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", onHashChange);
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

  const minStart = earliestMoveIn(today);
  const minMonth = minStart.slice(0, 7);
  const minEnd = endAfter(start, 1);
  const end = duration ? endAfter(start, duration) : customEnd;
  const dateFormatter = (language: Locale) => {
    const formatter = new Intl.DateTimeFormat(dateLocales[language], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
    return (value: string) => {
      const date = parseDate(value);
      return date ? formatter.format(date) : text[language].emptyDate;
    };
  };
  const formatDate = dateFormatter(locale);
  const mailDate = mailLocale === locale ? formatDate : dateFormatter(mailLocale);

  function getErrors(currentDay: string) {
    const earliest = earliestMoveIn(currentDay);
    return {
      start: !start ? copy.startMissing : !parseDate(start) || !minEnd ? copy.dateInvalid : start < earliest ? copy.past(formatDate(earliest)) : "",
      end: !end ? copy.endMissing : !parseDate(end) ? copy.dateInvalid : minEnd && end < minEnd ? copy.earliest(formatDate(minEnd)) : "",
      residents: residents === "1" || residents === "2" ? "" : copy.residentsInvalid,
    };
  }

  const errors = getErrors(today);
  // Validate entered values on change. Inserting a message on blur would move the button being clicked.
  const startError = attempted || start ? errors.start : "";
  const endError = (attempted || end) && !(duration && errors.start) ? errors.end : "";
  const residentsError = errors.residents;
  const body = [
    mail.greeting, "", mail.request, "",
    `${mail.in}: ${mailDate(start)}`,
    `${mail.out}: ${mailDate(end)}`,
    `${mail.residents}: ${residents}`,
    "", mail.confirm,
    ...(message.trim() ? ["", message.trim()] : []),
    "", mail.thanks,
  ].join("\n");
  const emailHref = `mailto:${enquiryEmail}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`;

  function updateStart(value: string) {
    setStart(value);
    setStatus("");
    if (parseDate(value) && value >= minStart) {
      if (duration && !endAfter(value, duration)) setDuration(null);
      const earliest = endAfter(value, 1);
      setMonth((!duration && earliest && end < earliest ? earliest : value).slice(0, 7));
    }
  }

  function chooseDuration(months: number) {
    setStatus("");
    setCustomEnd("");
    const next = duration === months ? null : months;
    setDuration(next);
    if (!errors.start) setMonth((next ? start : minEnd).slice(0, 7));
    if (duration !== months && errors.start) startRef.current?.focus();
  }

  function clearDates() {
    setStart("");
    setCustomEnd("");
    setDuration(null);
    setMonth(minMonth);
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

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current || sent || !validateAction()) return;
    if (!direct) {
      setStatus(copy.emailAction);
      window.location.href = emailHref;
      return;
    }
    setCheckEmail(true);
    if (!validEmail(email.trim())) {
      setStatus(copy.fix);
      emailRef.current?.focus();
      return;
    }
    if (mode === "preview") {
      setStatus(send.tested);
      return;
    }
    const website = new FormData(event.currentTarget).get("website");
    busy.current = true;
    setPending(true);
    setFailed(false);
    setStatus("");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const result = await fetch("/api/enquiry", {
        method: "POST", headers: { "Content-Type": "application/json" },
        credentials: "omit", referrerPolicy: "origin", redirect: "error",
        signal: controller.signal,
        body: JSON.stringify({ start, end, residents, email: email.trim(), message, locale, website }),
      });
      if (result.status !== 200 || (await result.json())?.ok !== true) {
        setFailed(true);
        setStatus(result.status === 429 ? send.limited : send.failed);
        return;
      }
      setSent(true);
      setEmail("");
      setMessage("");
    } catch {
      setFailed(true);
      setStatus(send.failed);
    } finally {
      clearTimeout(timeout);
      busy.current = false;
      setPending(false);
    }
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
    const earliestStart = earliestMoveIn(currentDay);
    if (value < earliestStart) return;
    setStatus("");
    if (!minEnd || start < earliestStart || !errors.end || value <= start) {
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
    if (nextMonth >= minMonth && date.getUTCFullYear() <= 9999) setMonth(nextMonth);
  }

  if (!today || !month) {
    return <p className={s.card}>{copy.direct} <a href={`mailto:${enquiryEmail}`}>{enquiryEmail}</a></p>;
  }

  const firstDay = parseDate(month + "-01")!;
  const daysInMonth = new Date(Date.UTC(firstDay.getUTCFullYear(), firstDay.getUTCMonth() + 1, 0)).getUTCDate();
  const offset = (firstDay.getUTCDay() + 6) % 7;
  const cells: Array<number | null> = [...Array(offset).fill(null), ...Array.from({ length: daysInMonth }, (_, index) => index + 1)];
  const monthLabel = new Intl.DateTimeFormat(dateLocales[locale], { month: "long", year: "numeric", timeZone: "UTC" }).format(firstDay);
  const selectedDates = errors.start || errors.end ? "" : [formatDate(start), formatDate(end)].join(locale === "ja" ? "〜" : " – ");

  if (sent) return (
    <div className={s.card} ref={confirmation} role="status" tabIndex={-1}>
      <h3>{send.title}</h3>
      <p>{selectedDates}</p>
      <p className={s.note}>{send.sent}</p>
    </div>
  );

  return (
    <div className={s.card}>
      <form method="dialog" noValidate onSubmit={submit} aria-busy={pending} aria-labelledby={`${id}-title`}>
        <fieldset className={s.form} disabled={pending}>
          <div>
            <h3 id={`${id}-title`}>{copy.choose}</h3>
            <p id={`${id}-intro`}>{copy.intro}</p>
            {mode === "preview" && <p id={`${id}-mail-note`} className={s.status}>{send.demo}</p>}
          </div>
          <div className={s.dates}>
            <div className={s.field}>
              <label htmlFor={`${id}-start`}>{copy.in}</label>
              <input ref={startRef} id={`${id}-start`} name="move-in" type="date" required min={minStart} max="9999-11-30" value={start}
                onChange={(event) => updateStart(event.target.value)}
                aria-invalid={Boolean(startError)} aria-describedby={startError ? `${id}-start-error` : `${id}-intro`} />
              {startError && <p className={s.error} id={`${id}-start-error`}>{startError}</p>}
            </div>
            <div className={s.field}>
              <label htmlFor={`${id}-end`}>{copy.out}</label>
              <input ref={endRef} id={`${id}-end`} name="move-out" type="date" required max="9999-12-31" min={errors.start ? endAfter(minStart, 1) : minEnd} value={end}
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
            {selectedDates ? `${copy.selected} · ${selectedDates}` : !errors.start && !endError ? copy.earliest(formatDate(minEnd)) : duration && !startError ? copy.chooseStart : null}
          </p>
          <div className={s.selector}>
            <details className={s.details}>
              <summary>{copy.calendar}<ChevronIcon direction="down" /></summary>
              <p>{copy.calendarNote}</p>
              <div className={s.navigation}>
                <button type="button" onClick={() => changeMonth(-1)} aria-label={copy.prev} disabled={month <= minMonth}><ChevronIcon direction="left" /></button>
                <strong aria-live="polite">{monthLabel}</strong>
                <button type="button" onClick={() => changeMonth(1)} aria-label={copy.next} disabled={month === "9999-12"}><ChevronIcon /></button>
              </div>
              <p className={s.step} aria-live="polite">{selectedDates || (!errors.start ? copy.chooseEnd(formatDate(minEnd)) : copy.chooseStart)}</p>
              <div className={s.grid} ref={daysRef} role="group" aria-label={`${copy.calendar} · ${monthLabel}`}>
                {copy.days.map((day) => <span key={day} aria-hidden="true">{day}</span>)}
                {cells.map((day, index) => {
                  if (!day) return <span key={`empty-${index}`} aria-hidden="true" />;
                  const value = `${month}-${String(day).padStart(2, "0")}`;
                  const isStart = value === start;
                  const isEnd = value === end;
                  const inRange = start && end && value > start && value < end;
                  const choosingStart = !minEnd || start < minStart || !errors.end || value <= start;
                  const disabled = value < minStart || (choosingStart ? !endAfter(value, duration || 1) : value < minEnd);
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
            <fieldset className={s.people}>
              <legend>{copy.residents}</legend>
              <div className={s.count}>
                {["1", "2"].map(n => (
                  <label key={n}>
                    <input type="radio" name="residents" value={n} ref={n === "1" ? residentsRef : undefined}
                      checked={residents === n} onChange={() => { setResidents(n); setStatus(""); }} />
                    <span>{n}</span>
                  </label>
                ))}
              </div>
              {residentsError && <p className={s.error} role="alert">{residentsError}</p>}
            </fieldset>
            <div className={s.field}>
              <label htmlFor={`${id}-message`}>{copy.message} <span>({copy.optional})</span></label>
              <textarea id={`${id}-message`} name="message" rows={2} maxLength={1000} value={message} placeholder={copy.messageHint}
                onChange={(event) => { setMessage(event.target.value); setStatus(""); }} />
            </div>
          </div>
          {direct && <div className={s.field}>
            <label htmlFor={`${id}-email`}>{send.email}</label>
            <input ref={emailRef} id={`${id}-email`} type="email" autoComplete={mode === "preview" ? "off" : "email"}
              required maxLength={254} value={email} autoCapitalize="none" spellCheck={false}
              onChange={event => { setEmail(event.target.value); setStatus(""); }}
              aria-invalid={emailError} aria-describedby={emailError ? `${id}-email-error` : `${id}-mail-note`} />
            {emailError && <p id={`${id}-email-error`} className={s.error}>{send.invalid}</p>}
            <div className={s.trap} aria-hidden="true">
              <input name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            {mode !== "preview" && <p id={`${id}-mail-note`} className={s.note}>{send.note} {mode === "team" && send.cc}</p>}
            {mode !== "preview" && <details className={s.details}>
              <summary>{send.privacy}<ChevronIcon direction="down" /></summary>
              <p>{send.info}</p><p>{send.transfer}</p>
              {mode === "team" && <p>{send.ai}</p>}
              <a href={`mailto:${enquiryEmail}`}>{enquiryEmail}</a>
            </details>}
          </div>}
          <div>
            <div className={s.actions}>
              <button disabled={pending} className={s.primary} type="submit" aria-describedby={`${id}-mail-note`}>
                {pending ? send.progress : mode === "preview" ? send.try : direct ? send.send : copy.button}<ArrowIcon />
              </button>
              <button className={s.secondary} type="button" onClick={copyDraft}>{copy.copy}</button>
            </div>
            {!direct && <p id={`${id}-mail-note`} className={s.note}>{copy.mailNote}</p>}
            <p className={s.status} role="status" aria-atomic="true">{status}</p>
            {failed && <p className={s.note}>{copy.direct} <a href={emailHref}>{enquiryEmail}</a></p>}
          </div>
        </fieldset>
      </form>
      <details className={s.details} open={draftOpen} onToggle={(event) => setDraftOpen(event.currentTarget.open)}>
        <summary>{direct ? send.alternative : copy.draft}<ChevronIcon direction="down" /></summary>
        <p>{copy.to} · <a href={`mailto:${enquiryEmail}`}>{enquiryEmail}</a></p>
        <p>{copy.subjectLabel} · <span lang={mailLocale}>{mail.subject}</span></p>
        <textarea ref={draftRef} lang={mailLocale} aria-label={copy.draftLabel} rows={12} value={body} readOnly />
      </details>
    </div>
  );
}
