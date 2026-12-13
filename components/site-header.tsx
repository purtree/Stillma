"use client";

import { accommodationContact } from "../lib/contacts";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "../lib/routing";
import { ArrowIcon, MenuIcon } from "./icons";

type HeaderProps = {
  locale: Locale;
  dark?: boolean;
  page: "home" | "collection" | "property";
  links: { home: string; collection: string; property: string };
  languages: Record<Locale, string>;
};

const labels = {
  cs: { home: "STILLMA – úvodní stránka", navigation: "Hlavní navigace", language: "Jazyk webu", apartments: "Kanso Suites", approach: "Náš přístup", enquire: "Poptat nájem", open: "Otevřít navigaci", close: "Zavřít navigaci", contact: "Napište nám" },
  en: { home: "STILLMA home", navigation: "Main navigation", language: "Website language", apartments: "Kanso Suites", approach: "Our approach", enquire: "Enquire", open: "Open navigation", close: "Close navigation", contact: "Get in touch" },
  de: { home: "STILLMA – Startseite", navigation: "Hauptnavigation", language: "Sprache der Website", apartments: "Kanso Suites", approach: "Unser Ansatz", enquire: "Mietanfrage", open: "Navigation öffnen", close: "Navigation schließen", contact: "Kontakt" },
};
const languageNames = { cs: "Čeština", de: "Deutsch", en: "English" };

export function Header({ locale, dark = false, page, links, languages }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const c = labels[locale];

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    }
    function onPointer(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onPointer); };
  }, [open]);

  return (
    <header ref={header} className={"st-header" + (dark ? " st-header--dark" : "")}>
      <Link href={links.home} className="st-wordmark" aria-label={c.home} onClick={() => setOpen(false)}>STILLMA <span aria-hidden="true">間</span></Link>
      <nav className="st-nav" aria-label={c.navigation}>
        <Link href={links.collection} aria-current={page === "collection" ? "page" : undefined}>{c.apartments}</Link>
        <Link href={links.property} aria-current={page === "property" ? "page" : undefined}>Kyselova 5</Link>
        <Link href={links.home + "#approach"}>{c.approach}</Link>
      </nav>
      <div className="st-header-end">
        <nav className="st-languages" aria-label={c.language}>
          {(["cs", "de", "en"] as const).map(language => <a key={language} href={languages[language]} lang={language} hrefLang={language} aria-label={languageNames[language]} aria-current={language === locale ? "page" : undefined}>{language === "cs" ? "CZ" : language.toUpperCase()}</a>)}
        </nav>
        <Link className="st-header-cta" href={links.property + "#availability"}>{c.enquire}<ArrowIcon /></Link>
        <button ref={toggle} type="button" className="st-menu-toggle" aria-label={open ? c.close : c.open} aria-expanded={open} aria-controls="st-mobile-navigation" onClick={() => setOpen(value => !value)}><MenuIcon open={open} /></button>
      </div>
      {open && <nav id="st-mobile-navigation" className="st-mobile-nav" aria-label={c.navigation}>
        <Link href={links.collection} onClick={() => setOpen(false)}>{c.apartments}<ArrowIcon /></Link>
        <Link href={links.property} onClick={() => setOpen(false)}>Kyselova 5<ArrowIcon /></Link>
        <Link href={links.home + "#approach"} onClick={() => setOpen(false)}>{c.approach}<ArrowIcon /></Link>
        <Link href={links.property + "#availability"} onClick={() => setOpen(false)}>{c.enquire}<ArrowIcon /></Link>
        <a className="st-mobile-contact" href={`mailto:${accommodationContact.email}`}>{accommodationContact.email}</a>
      </nav>}
    </header>
  );
}
