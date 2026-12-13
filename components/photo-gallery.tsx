"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import type { Locale } from "./site";

const gallery = [
  { cs: "Obývací pokoj", de: "Wohnbereich", en: "Living room", src: "/images/living-room.avif" },
  { cs: "Sedačka a posezení", de: "Sofa und Sitzecke", en: "Sofa and lounge area", src: "/images/living-sofa.avif" },
  { cs: "Obývací pokoj – detail", de: "Wohnbereich – Detail", en: "Living room detail", src: "/images/living-sofa-detail.avif" },
  { cs: "Obývací pokoj s televizí", de: "Wohnbereich mit Fernseher", en: "Living room with TV", src: "/images/living-tv-angle.avif" },
  { cs: "TV a obývací stěna", de: "TV- und Medienbereich", en: "TV and media area", src: "/images/living-tv-front.avif" },
  { cs: "Obývací pokoj – pohled od okna", de: "Wohnbereich – Blick vom Fenster", en: "Living room from the window", src: "/images/living-window.avif" },
  { cs: "TV koutek", de: "TV-Ecke", en: "TV corner", src: "/images/living-media.avif" },
  { cs: "Obývací pokoj – pohled z boku", de: "Wohnbereich – Seitenansicht", en: "Living room – side view", src: "/images/living-room-portrait.avif" },
  { cs: "Relaxační kout", de: "Entspannungsecke", en: "Relaxation corner", src: "/images/living-corner.avif" },
  { cs: "Obývací pokoj a jídelna", de: "Wohn- und Essbereich", en: "Living and dining area", src: "/images/living-dining-wide.avif" },
  { cs: "Jídelní kout", de: "Essbereich", en: "Dining area", src: "/images/dining-perspective.avif" },
  { cs: "Jídelna – další pohled", de: "Essbereich – weitere Perspektive", en: "Dining area – another view", src: "/images/dining-alt.avif" },
  { cs: "Kuchyně a jídelna", de: "Küche und Essbereich", en: "Kitchen and dining", src: "/images/kitchen-dining.avif" },
  { cs: "Kuchyně – detail", de: "Küche – Detail", en: "Kitchen detail", src: "/images/kitchen-detail.avif" },
  { cs: "Kuchyně z jídelní části", de: "Küche aus dem Essbereich", en: "Kitchen from the dining area", src: "/images/kitchen-portrait.avif" },
  { cs: "Balkon", de: "Balkon", en: "Balcony", src: "/images/balcony.avif" },
  { cs: "Ložnice", de: "Schlafzimmer", en: "Bedroom", src: "/images/bedroom.avif" },
  { cs: "Ložnice – povlečená postel", de: "Schlafzimmer – bezogenes Bett", en: "Bedroom – made bed", src: "/images/bedroom-detail.avif" },
  { cs: "Pracovna / relaxační místnost", de: "Arbeits- und Entspannungszimmer", en: "Workspace & relaxation room", src: "/images/workspace.avif" },
  { cs: "Koupelna", de: "Badezimmer", en: "Bathroom", src: "/images/bathroom-suite.avif" },
  { cs: "Umyvadlová část", de: "Waschtischbereich", en: "Vanity area", src: "/images/bathroom-vanity.avif" },
  { cs: "Koupelna – další pohled", de: "Badezimmer – weitere Perspektive", en: "Bathroom – another view", src: "/images/bathroom-wide.avif" },
  { cs: "Sprchový kout", de: "Dusche", en: "Shower", src: "/images/shower.avif" },
  { cs: "Soukromá infrasauna", de: "Private Infrarotsauna", en: "Private infrared sauna", src: "/images/sauna.avif" },
  { cs: "Koupelna a prádelní kout", de: "Bad und Hauswirtschaftsbereich", en: "Bathroom and laundry area", src: "/images/bathroom-sauna.avif" },
  { cs: "Samostatná toaleta", de: "Separates WC", en: "Separate toilet", src: "/images/toilet.avif" },
  { cs: "Předsíň", de: "Eingangsbereich", en: "Entrance hall", src: "/images/hallway-bench.avif" },
  { cs: "Vstupní prostor", de: "Flur", en: "Hallway", src: "/images/hallway-entry.avif" },
  { cs: "Vestavěné úložné prostory", de: "Einbauschränke", en: "Built-in storage", src: "/images/wardrobe.avif" },
] as const;

const ui = {
  cs: { close: "Zavřít galerii", previous: "Předchozí fotografie", next: "Následující fotografie", count: "z", open: "Otevřít fotografii" },
  de: { close: "Galerie schließen", previous: "Vorheriges Foto", next: "Nächstes Foto", count: "von", open: "Foto öffnen" },
  en: { close: "Close gallery", previous: "Previous photo", next: "Next photo", count: "of", open: "Open photo" },
} as const;

export function PhotoGallery({ locale }: { locale: Locale }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const labels = ui[locale];
  const isOpen = activeIndex !== null;
  const current = activeIndex === null ? null : gallery[activeIndex];
  const name = (item: (typeof gallery)[number]) => item[locale];

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setActiveIndex(null);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((value) => value === null ? null : (value + gallery.length - 1) % gallery.length);
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((value) => value === null ? null : (value + 1) % gallery.length);
        return;
      }
      if (event.key === "Tab") {
        const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable?.length) {
          event.preventDefault();
          panelRef.current?.focus();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      (openerRef.current ?? previouslyFocused)?.focus();
      openerRef.current = null;
    };
  }, [isOpen]);

  const step = (direction: -1 | 1) => {
    setActiveIndex((value) => value === null ? null : (value + direction + gallery.length) % gallery.length);
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (distance > 55) step(-1);
    else if (distance < -55) step(1);
  };

  return (
    <>
      <div className="st-photo-grid" aria-label={
        locale === "cs" ? "Fotografie apartmánu Kyselova 5" :
        locale === "de" ? "Fotos des Apartments Kyselova 5" :
        "Photographs of the Kyselova 5 apartment"
      }>
        {gallery.map((item, index) => (
          <figure className={"st-photo-card st-photo-card--" + index} key={item.en}>
            <button
              type="button"
              className="st-photo-trigger"
              onClick={(event) => {
                openerRef.current = event.currentTarget;
                setActiveIndex(index);
              }}
              aria-label={labels.open + ": " + name(item)}
            >
              <img
                className={"st-photo " + (index === 0 ? "st-photo--hero" : "st-photo--tile")}
                src={item.src}
                alt={name(item)}
                loading="lazy"
                decoding="async"
              />
              <span className="st-photo-zoom" aria-hidden="true">↗</span>
            </button>
            <figcaption><span>{String(index + 1).padStart(2, "0")}</span><strong>{name(item)}</strong></figcaption>
          </figure>
        ))}
      </div>

      {activeIndex !== null && current && (
        <div
          className="st-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="st-lightbox-title"
          onClick={() => setActiveIndex(null)}
        >
          <div className="st-lightbox-panel" ref={panelRef} tabIndex={-1} onClick={(event) => event.stopPropagation()}>
            <div className="st-lightbox-top">
              <span id="st-lightbox-title">{name(current)}</span>
              <span className="st-lightbox-counter" aria-live="polite">{activeIndex + 1} {labels.count} {gallery.length}</span>
              <button ref={closeRef} type="button" className="st-lightbox-close" onClick={() => setActiveIndex(null)} aria-label={labels.close}>×</button>
            </div>

            <div
              className="st-lightbox-stage"
              onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null; }}
              onTouchEnd={handleTouchEnd}
            >
              <button type="button" className="st-lightbox-arrow st-lightbox-prev" onClick={() => step(-1)} aria-label={labels.previous}>‹</button>
              <img
                className={"st-lightbox-image " + (activeIndex === 0 ? "st-lightbox-image--hero" : "st-lightbox-image--tile")}
                src={current.src}
                alt={name(current)}
              />
              <button type="button" className="st-lightbox-arrow st-lightbox-next" onClick={() => step(1)} aria-label={labels.next}>›</button>
            </div>

            <div className="st-lightbox-thumbs" aria-label={locale === "cs" ? "Vybrat fotografii" : locale === "de" ? "Foto auswählen" : "Choose a photo"}>
              {gallery.map((item, index) => (
                <button
                  type="button"
                  key={item.en}
                  className={"st-lightbox-thumb" + (index === activeIndex ? " is-active" : "")}
                  onClick={() => setActiveIndex(index)}
                  aria-label={name(item)}
                  aria-current={index === activeIndex ? "true" : undefined}
                >
                  <img src={item.src} alt="" loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}