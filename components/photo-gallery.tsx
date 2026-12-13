"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import type { Locale } from "./site";

const gallery = [
  { cs: "Obývací pokoj", de: "Wohnbereich", en: "Living room", src: "/images/living-room.avif" },
  { cs: "Sedačka a posezení", de: "Sofa und Sitzecke", en: "Sofa and lounge area", src: "zip:living-sofa.avif" },
  { cs: "Obývací pokoj – detail", de: "Wohnbereich – Detail", en: "Living room detail", src: "zip:living-sofa-detail.avif" },
  { cs: "Obývací pokoj s televizí", de: "Wohnbereich mit Fernseher", en: "Living room with TV", src: "zip:living-tv-angle.avif" },
  { cs: "TV a obývací stěna", de: "TV- und Medienbereich", en: "TV and media area", src: "zip:living-tv-front.avif" },
  { cs: "Obývací pokoj – pohled od okna", de: "Wohnbereich – Blick vom Fenster", en: "Living room from the window", src: "zip:living-window.avif" },
  { cs: "TV koutek", de: "TV-Ecke", en: "TV corner", src: "zip:living-media.avif" },
  { cs: "Obývací pokoj – pohled z boku", de: "Wohnbereich – Seitenansicht", en: "Living room – side view", src: "zip:living-room-portrait.avif" },
  { cs: "Relaxační kout", de: "Entspannungsecke", en: "Relaxation corner", src: "zip:living-corner.avif" },
  { cs: "Obývací pokoj a jídelna", de: "Wohn- und Essbereich", en: "Living and dining area", src: "zip:living-dining-wide.avif" },
  { cs: "Jídelní kout", de: "Essbereich", en: "Dining area", src: "zip:dining-perspective.avif" },
  { cs: "Jídelna – další pohled", de: "Essbereich – weitere Perspektive", en: "Dining area – another view", src: "zip:dining-alt.avif" },
  { cs: "Kuchyně a jídelna", de: "Küche und Essbereich", en: "Kitchen and dining", src: "/images/kitchen-dining.avif" },
  { cs: "Kuchyně – detail", de: "Küche – Detail", en: "Kitchen detail", src: "zip:kitchen-detail.avif" },
  { cs: "Kuchyně z jídelní části", de: "Küche aus dem Essbereich", en: "Kitchen from the dining area", src: "zip:kitchen-portrait.avif" },
  { cs: "Balkon", de: "Balkon", en: "Balcony", src: "/images/balcony.avif" },
  { cs: "Ložnice", de: "Schlafzimmer", en: "Bedroom", src: "/images/bedroom.avif" },
  { cs: "Ložnice – povlečená postel", de: "Schlafzimmer – bezogenes Bett", en: "Bedroom – made bed", src: "zip:bedroom-detail.avif" },
  { cs: "Pracovna / relaxační místnost", de: "Arbeits- und Entspannungszimmer", en: "Workspace & relaxation room", src: "/images/workspace.avif" },
  { cs: "Koupelna", de: "Badezimmer", en: "Bathroom", src: "/images/bathroom-suite.avif" },
  { cs: "Umyvadlová část", de: "Waschtischbereich", en: "Vanity area", src: "zip:bathroom-vanity.avif" },
  { cs: "Koupelna – další pohled", de: "Badezimmer – weitere Perspektive", en: "Bathroom – another view", src: "zip:bathroom-wide.avif" },
  { cs: "Sprchový kout", de: "Dusche", en: "Shower", src: "zip:shower.avif" },
  { cs: "Soukromá infrasauna", de: "Private Infrarotsauna", en: "Private infrared sauna", src: "/images/sauna.avif" },
  { cs: "Koupelna a prádelní kout", de: "Bad und Hauswirtschaftsbereich", en: "Bathroom and laundry area", src: "zip:bathroom-sauna.avif" },
  { cs: "Samostatná toaleta", de: "Separates WC", en: "Separate toilet", src: "zip:toilet.avif" },
  { cs: "Předsíň", de: "Eingangsbereich", en: "Entrance hall", src: "zip:hallway-bench.avif" },
  { cs: "Vstupní prostor", de: "Flur", en: "Hallway", src: "zip:hallway-entry.avif" },
  { cs: "Vestavěné úložné prostory", de: "Einbauschränke", en: "Built-in storage", src: "zip:wardrobe.avif" },
] as const;


function extractGalleryZip(buffer: ArrayBuffer): Record<string, string> {
  const view = new DataView(buffer);
  let eocd = buffer.byteLength - 22;
  const minOffset = Math.max(0, buffer.byteLength - 65557);
  while (eocd >= minOffset && view.getUint32(eocd, true) !== 0x06054b50) eocd -= 1;
  if (eocd < minOffset) throw new Error("Gallery archive directory is missing.");
  const entries = view.getUint16(eocd + 10, true);
  let cursor = view.getUint32(eocd + 16, true);
  const decoder = new TextDecoder();
  const sources: Record<string, string> = {};
  for (let i = 0; i < entries; i += 1) {
    if (view.getUint32(cursor, true) !== 0x02014b50) throw new Error("Gallery archive entry is invalid.");
    const method = view.getUint16(cursor + 10, true);
    const size = view.getUint32(cursor + 20, true);
    const nameLength = view.getUint16(cursor + 28, true);
    const extraLength = view.getUint16(cursor + 30, true);
    const commentLength = view.getUint16(cursor + 32, true);
    const localOffset = view.getUint32(cursor + 42, true);
    const name = decoder.decode(new Uint8Array(buffer, cursor + 46, nameLength));
    if (method !== 0) throw new Error("Gallery images must use stored ZIP entries.");
    if (view.getUint32(localOffset, true) !== 0x04034b50) throw new Error("Gallery image header is invalid.");
    const localNameLength = view.getUint16(localOffset + 26, true);
    const localExtraLength = view.getUint16(localOffset + 28, true);
    const dataOffset = localOffset + 30 + localNameLength + localExtraLength;
    const bytes = buffer.slice(dataOffset, dataOffset + size);
    sources[name] = URL.createObjectURL(new Blob([bytes], { type: "image/avif" }));
    cursor += 46 + nameLength + extraLength + commentLength;
  }
  return sources;
}

const ui = {
  cs: { close: "Zavřít galerii", previous: "Předchozí fotografie", next: "Následující fotografie", count: "z", open: "Otevřít fotografii" },
  de: { close: "Galerie schließen", previous: "Vorheriges Foto", next: "Nächstes Foto", count: "von", open: "Foto öffnen" },
  en: { close: "Close gallery", previous: "Previous photo", next: "Next photo", count: "of", open: "Open photo" },
} as const;

export function PhotoGallery({ locale }: { locale: Locale }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [extraSources, setExtraSources] = useState<Record<string, string>>({});
  useEffect(() => {
    let cancelled = false;
    let urls: string[] = [];
    fetch("/images/gallery-extras.zip", { cache: "force-cache" })
      .then((response) => {
        if (!response.ok) throw new Error("Gallery images could not be loaded.");
        return response.arrayBuffer();
      })
      .then((buffer) => {
        const sources = extractGalleryZip(buffer);
        if (cancelled) {
          Object.values(sources).forEach((url) => URL.revokeObjectURL(url));
          return;
        }
        urls = Object.values(sources);
        setExtraSources(sources);
      })
      .catch((error) => console.error("STILLMA gallery:", error));
    return () => {
      cancelled = true;
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const labels = ui[locale];
  const isOpen = activeIndex !== null;
  const current = activeIndex === null ? null : gallery[activeIndex];
  const name = (item: (typeof gallery)[number]) => item[locale];
  const imageSrc = (src: string) => src.startsWith("zip:") ? (extraSources[src.slice(4)] ?? "") : src;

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
                src={imageSrc(item.src)}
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
                src={imageSrc(current.src)}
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