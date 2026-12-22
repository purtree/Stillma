"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale, PageKind } from "../lib/routing";
import type { editorialCopy } from "./editorial-copy";
import { ArrowIcon, MenuIcon } from "./icons";

type HeaderProps = {
  locale: Locale;
  page: PageKind;
  links: Record<PageKind, string>;
  languages: Record<Locale, string>;
  labels: (typeof editorialCopy)[Locale]["nav"];
  enquire: string;
};

const languageNames = { cs: "CZ · Čeština", de: "DE · Deutsch", en: "EN · English", ja: "日本語" };

export function Header({ locale, page, links, languages, labels: n, enquire }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const isHome = page === "home";
  const nav = [
    [links.collection, "Kanso Suites"],
    isHome ? ["#approach", n.approach] : [links.property, "Kyselova 5"],
    [isHome ? "#story" : links.home + "#story", n.story]
  ];
  const cta = isHome ? "#contact" : page === "property" ? "#availability" : links.property + "#availability";
  const ctaTitle = isHome ? n.contact : enquire;

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    }
    function onOutside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    const wide = window.matchMedia("(min-width: 951px)");
    const reset = () => setOpen(false);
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
  }, [open]);

  return (
    <header ref={header} id="top" className="mast wrap">
      <a href={links.home} className="wordmark" onClick={() => setOpen(false)}>
        <img src="/brand/stillma/stillma-logo-ink.svg" width="206" height="36" alt="STILLMA" />
      </a>
      <nav className="mast-nav" aria-label={n.label}>
        {nav.map(([url, name]) => <a key={url} href={url} aria-current={url === links[page] ? "page" : undefined}>{name}</a>)}
      </nav>
      <div className="mast-end">
        <nav className="languages" aria-label={n.language}>
          {(["cs", "en", "de", "ja"] as const).map(language => <a key={language} href={languages[language]} lang={language} hrefLang={language} aria-label={languageNames[language]} aria-current={language === locale ? "page" : undefined}>{language === "cs" ? "CZ" : language === "ja" ? "日本語" : language.toUpperCase()}</a>)}
        </nav>
        <a className="mast-action" href={cta}>{ctaTitle}<ArrowIcon /></a>
        <button ref={toggle} type="button" className="menu-toggle" aria-label={open ? n.close : n.open} aria-expanded={open} aria-controls="small-menu" onClick={() => setOpen(v => !v)}><MenuIcon open={open} /></button>
      </div>
      <nav id="small-menu" hidden={!open} className="small-menu" aria-label={n.label}>
        {[...nav, [cta, ctaTitle]].map(([url, name]) => <a key={url} href={url} onClick={() => setOpen(false)}>{name}<ArrowIcon /></a>)}
      </nav>
    </header>
  );
}
