"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale, PageKind } from "../lib/routing";
import type { editorialCopy } from "./editorial-copy";
import { SuitesMark } from "./suites-mark";
import { ArrowIcon, ChevronIcon, MenuIcon } from "./icons";

type HeaderProps = {
  locale: Locale;
  page: PageKind;
  links: Record<PageKind, string>;
  languages: Record<Locale, string>;
  labels: (typeof editorialCopy)[Locale]["nav"];
  enquire: string;
  nav: [string, string][];
};

const languageNames = { cs: "CZ · Čeština", de: "DE · Deutsch", en: "EN · English", ja: "日本語" };

export function Header({ locale, page, links, languages, labels: n, enquire, nav }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [languageOpen, showLanguages] = useState(false);
  const languageButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const isHome = page === "home";
  const cta = isHome ? "#contact" : page === "property" ? "#availability" : links.property + "#availability";
  const ctaTitle = isHome ? n.contact : enquire;

  useEffect(() => {
    if (!open && !languageOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") { reset(); (languageOpen ? languageButton : toggle).current?.focus(); }
    }
    function onOutside(event: Event) {
      if (!header.current?.contains(event.target as Node)) reset();
    }
    const wide = window.matchMedia("(min-width: 951px)");
    function reset() { setOpen(false); showLanguages(false); }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    wide.addEventListener("change", reset);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      wide.removeEventListener("change", reset);
    };
  }, [open, languageOpen]);

  return (
    <header ref={header} id="top" className="mast wrap" onClick={e => { if ((e.target as Element).closest("a")) { showLanguages(false); setOpen(false); }}}>
      <a href={isHome ? links.home : links.collection} className="wordmark">
        {isHome ? <img src="/brand/stillma/stillma-logo-paper.svg" width="206" height="36" alt="STILLMA" /> : <SuitesMark />}
      </a>
      <nav className="mast-nav" aria-label={n.label}>
        {nav.map(([url, name]) => <a key={url} href={url} aria-current={url === links[page] ? "page" : undefined}>{name}</a>)}
      </nav>
      <div className="mast-end">
        <nav className="languages" aria-label={n.language}>
          <button type="button" ref={languageButton} className="lang-toggle" aria-expanded={languageOpen} aria-controls="lang-list" aria-label={n.language} onClick={() => {setOpen(false);showLanguages(!languageOpen)}}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" aria-hidden="true">
              <circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.3" ry="10"/><path d="M2 12h20"/>
            </svg>
            {locale === "cs" ? "CZ" : locale.toUpperCase()}<ChevronIcon direction="down"/>
          </button>
          <div id="lang-list" hidden={!languageOpen}>
          {(["cs", "en", "de", "ja"] as const).map(language => <a key={language} href={languages[language]} lang={language} hrefLang={language} aria-label={languageNames[language]} aria-current={language === locale ? "page" : undefined}>{languageNames[language]}</a>)}
          </div>
        </nav>
        <a className="mast-action" href={cta}>{ctaTitle}<ArrowIcon /></a>
        <button ref={toggle} type="button" className="menu-toggle" aria-label={open ? n.close : n.open} aria-expanded={open} aria-controls="small-menu" onClick={() => {showLanguages(false);setOpen(v => !v)}}><MenuIcon open={open} /></button>
      </div>
      <nav id="small-menu" hidden={!open} className="small-menu" aria-label={n.label}>
        {[...nav, [cta, ctaTitle]].map(([url, name]) => <a key={url} href={url} >{name}<ArrowIcon /></a>)}
      </nav>
    </header>
  );
}
