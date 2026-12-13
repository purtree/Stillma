"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "../lib/routing";
import { stillmaHomeCopy } from "./stillma-home-copy";
import s from "./stillma-home.module.css";

const languageNames = { cs: "Čeština", en: "English", de: "Deutsch" };

export function StillmaHomeHeader({ locale, home, languages }: { locale: Locale; home: string; languages: Record<Locale, string> }) {
  const c = stillmaHomeCopy[locale].navigation;
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    const closeOutside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnResize = () => { if (window.innerWidth > 900) setOpen(false); };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    window.addEventListener("resize", closeOnResize);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
      window.removeEventListener("resize", closeOnResize);
    };
  }, [open]);

  return (
    <header className={s.header} ref={header} id="top">
      <Link href={home} className={s.brandLink} aria-label={c.home} onClick={() => setOpen(false)}>
        <img src="/brand/stillma/stillma-wordmark-ink.svg" width="160" height="30" alt="STILLMA" />
      </Link>
      <nav className={s.desktopNav} aria-label={c.label}>
        <a href="#approach">{c.approach}</a>
        <a href="#living">{c.living}</a>
        <a href="#story">{c.story}</a>
      </nav>
      <div className={s.headerEnd}>
        <nav className={s.languages} aria-label={c.language}>
          {(["cs", "en", "de"] as const).map(language => <a key={language} href={languages[language]} lang={language} hrefLang={language} aria-label={languageNames[language]} aria-current={language === locale ? "page" : undefined}>{language === "cs" ? "CZ" : language.toUpperCase()}</a>)}
        </nav>
        <a href="#contact" className={s.headerContact}>{c.contact}<span aria-hidden="true">↗</span></a>
        <button ref={toggle} className={s.menuToggle} type="button" aria-label={open ? c.close : c.open} aria-expanded={open} aria-controls="stillma-navigation" onClick={() => setOpen(!open)}>
          <span className={open ? s.menuOpen : undefined} aria-hidden="true"><i /><i /></span>
        </button>
      </div>
      {open && <nav id="stillma-navigation" className={s.mobileNav} aria-label={c.label}>
        <a href="#approach" onClick={() => setOpen(false)}>{c.approach}<span aria-hidden="true">↗</span></a>
        <a href="#living" onClick={() => setOpen(false)}>{c.living}<span aria-hidden="true">↗</span></a>
        <a href="#story" onClick={() => setOpen(false)}>{c.story}<span aria-hidden="true">↗</span></a>
        <a href="#contact" onClick={() => setOpen(false)}>{c.contact}<span aria-hidden="true">↗</span></a>
      </nav>}
    </header>
  );
}
