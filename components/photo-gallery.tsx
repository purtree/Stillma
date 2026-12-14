"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import type { Locale } from "./site";

const gallery = [
  { cs: "Obývací pokoj", de: "Wohnbereich", en: "Living room", src: "/images/living-room.avif", width: 1600, height: 1066 },
  { cs: "Sedačka a posezení", de: "Sofa und Sitzecke", en: "Sofa and lounge area", src: "/images/living-sofa.avif", width: 1600, height: 1066 },
  { cs: "Obývací pokoj – detail", de: "Wohnbereich – Detail", en: "Living room detail", src: "/images/living-sofa-detail.avif", width: 1600, height: 1066 },
  { cs: "Obývací pokoj s televizí", de: "Wohnbereich mit Fernseher", en: "Living room with TV", src: "/images/living-tv-angle.avif", width: 1600, height: 1066 },
  { cs: "TV a obývací stěna", de: "TV- und Medienbereich", en: "TV and media area", src: "/images/living-tv-front.avif", width: 1600, height: 1066 },
  { cs: "TV koutek", de: "TV-Ecke", en: "TV corner", src: "/images/living-media.avif", width: 1600, height: 1066 },
  { cs: "Obývací pokoj – pohled z boku", de: "Wohnbereich – Seitenansicht", en: "Living room – side view", src: "/images/living-room-portrait.avif", width: 1066, height: 1600 },
  { cs: "Pracovna – pohled ke dveřím", de: "Arbeitszimmer – Blick zur Tür", en: "Workspace – view towards the door", src: "/images/workspace-door.avif", width: 1600, height: 1066 },
  { cs: "Detail povrchu stěny", de: "Detail der Wandoberfläche", en: "Wall finish detail", src: "/images/wall-detail.avif", width: 1600, height: 1066 },
  { cs: "Jídelní kout", de: "Essbereich", en: "Dining area", src: "/images/dining-perspective.avif", width: 1600, height: 1066 },
  { cs: "Jídelna – další pohled", de: "Essbereich – weitere Perspektive", en: "Dining area – another view", src: "/images/dining-alt.avif", width: 1600, height: 1066 },
  { cs: "Kuchyně a jídelna", de: "Küche und Essbereich", en: "Kitchen and dining", src: "/images/kitchen-dining.avif", width: 1600, height: 1066 },
  { cs: "Kuchyně – detail", de: "Küche – Detail", en: "Kitchen detail", src: "/images/kitchen-detail.avif", width: 1600, height: 1066 },
  { cs: "Kuchyně z jídelní části", de: "Küche aus dem Essbereich", en: "Kitchen from the dining area", src: "/images/kitchen-portrait.avif", width: 1066, height: 1600 },
  { cs: "Balkon", de: "Balkon", en: "Balcony", src: "/images/balcony.avif", width: 1600, height: 1066 },
  { cs: "Ložnice", de: "Schlafzimmer", en: "Bedroom", src: "/images/bedroom.avif", width: 1600, height: 1066 },
  { cs: "Ložnice – pohled ke skříni", de: "Schlafzimmer – Blick zum Schrank", en: "Bedroom – view towards the wardrobe", src: "/images/bedroom-detail.avif", width: 1600, height: 1066 },
  { cs: "Pracovna / relaxační místnost", de: "Arbeits- und Entspannungszimmer", en: "Workspace & relaxation room", src: "/images/workspace.avif", width: 1600, height: 1066 },
  { cs: "Koupelna", de: "Badezimmer", en: "Bathroom", src: "/images/bathroom-suite-refreshed.webp", width: 1600, height: 1066 },
  { cs: "Umyvadlová část", de: "Waschtischbereich", en: "Vanity area", src: "/images/bathroom-vanity.avif", width: 1066, height: 1600 },
  { cs: "Koupelna – další pohled", de: "Badezimmer – weitere Perspektive", en: "Bathroom – another view", src: "/images/bathroom-wide.avif", width: 1600, height: 1088 },
  { cs: "Sprchový kout", de: "Dusche", en: "Shower", src: "/images/shower.avif", width: 1066, height: 1600 },
  { cs: "Soukromá infrasauna", de: "Private Infrarotsauna", en: "Private infrared sauna", src: "/images/sauna-refreshed.webp", width: 1066, height: 1600 },
  { cs: "Koupelna a prádelní kout", de: "Bad und Hauswirtschaftsbereich", en: "Bathroom and laundry area", src: "/images/bathroom-sauna-refreshed.webp", width: 1600, height: 1066 },
  { cs: "Samostatná toaleta", de: "Separates WC", en: "Separate toilet", src: "/images/toilet.avif", width: 1066, height: 1600 },
  { cs: "Předsíň", de: "Eingangsbereich", en: "Entrance hall", src: "/images/hallway-bench.avif", width: 1066, height: 1600 },
  { cs: "Vstupní prostor", de: "Flur", en: "Hallway", src: "/images/hallway-entry.avif", width: 1066, height: 1600 },
  { cs: "Vestavěné úložné prostory", de: "Einbauschränke", en: "Built-in storage", src: "/images/wardrobe.avif", width: 1066, height: 1600 },
] as const;

const overviewSources = [
  "/images/living-room.avif", "/images/bedroom.avif", "/images/kitchen-dining.avif",
  "/images/workspace.avif", "/images/sauna-refreshed.webp", "/images/bathroom-suite-refreshed.webp", "/images/balcony.avif",
];

const ui = {
  cs: {
    close: "Zavřít galerii", previous: "Předchozí fotografie", next: "Následující fotografie", count: "z", open: "Otevřít fotografii",
    title: "Fotografie apartmánu Kyselova 5", choose: "Vybrat fotografii", showAll: "Zobrazit všech 28 fotografií", showLess: "Zobrazit výběr místností",
    preview: "Sedm pohledů pro první představu.", all: "Všechny místnosti a detaily bytu.", original: "Otevřít fotografii samostatně", newTab: "otevře se na nové kartě",
  },
  de: {
    close: "Galerie schließen", previous: "Vorheriges Foto", next: "Nächstes Foto", count: "von", open: "Foto öffnen",
    title: "Fotos des Apartments Kyselova 5", choose: "Foto auswählen", showAll: "Alle 28 Fotos ansehen", showLess: "Raumauswahl anzeigen",
    preview: "Sieben Ansichten für einen ersten Eindruck.", all: "Alle Räume und Details der Wohnung.", original: "Foto in einem neuen Tab öffnen", newTab: "öffnet in einem neuen Tab",
  },
  en: {
    close: "Close gallery", previous: "Previous photo", next: "Next photo", count: "of", open: "Open photo",
    title: "Photographs of the Kyselova 5 apartment", choose: "Choose a photo", showAll: "View all 28 photos", showLess: "Show room overview",
    preview: "Seven views to get a feel for the apartment.", all: "Every room and the details in between.", original: "Open image in a new tab", newTab: "opens in a new tab",
  },
} as const;

function Arrow({ direction = "right" }: { direction?: "right" | "left" | "diagonal" }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
      {direction === "diagonal" ? <path d="M6 18 18 6M6 6h12v12" /> : direction === "left" ? <path d="m14 5-7 7 7 7" /> : <path d="m10 5 7 7-7 7" />}
    </svg>
  );
}

type GalleryPhoto = (typeof gallery)[number];
const variant = (photo: GalleryPhoto, width: number) => photo.src.endsWith(".webp") ? photo.src : photo.src.replace(".avif", `-${width}.avif`);
const sourceSet = (photo: GalleryPhoto) => {
  if (photo.src.endsWith(".webp")) return undefined;
  const mediumWidth = photo.width >= 1200 ? 1200 : 960;
  return `${variant(photo, 640)} 640w, ${variant(photo, mediumWidth)} ${mediumWidth}w, ${photo.src} ${photo.width}w`;
};

export function PhotoGallery({ locale }: { locale: Locale }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const activeThumbRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const labels = ui[locale];
  const isOpen = activeIndex !== null;
  const current = activeIndex === null ? null : gallery[activeIndex];
  const overview = overviewSources.map((src) => gallery.find((item) => item.src === src)!);
  const visiblePhotos = expanded ? gallery : overview;

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (dialog && !dialog.open) dialog.showModal();
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setActiveIndex(null);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const direction = event.key === "ArrowLeft" ? -1 : 1;
        setActiveIndex((value) => value === null ? null : (value + direction + gallery.length) % gallery.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      dialog?.close();
      document.body.style.overflow = previousOverflow;
      if (openerRef.current?.isConnected) openerRef.current.focus({ preventScroll: true });
      openerRef.current = null;
    };
  }, [isOpen]);

  useEffect(() => {
    if (activeIndex === null || !thumbsRef.current || !activeThumbRef.current) return;
    const strip = thumbsRef.current;
    const thumbRect = activeThumbRef.current.getBoundingClientRect();
    const stripRect = strip.getBoundingClientRect();
    strip.scrollLeft += thumbRect.left - stripRect.left - (stripRect.width - thumbRect.width) / 2;
  }, [activeIndex]);

  const step = (direction: -1 | 1) => {
    setActiveIndex((value) => value === null ? null : (value + direction + gallery.length) % gallery.length);
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    const end = event.changedTouches[0];
    if (!start || !end) return;
    const distanceX = end.clientX - start.x;
    const distanceY = end.clientY - start.y;
    if (Math.abs(distanceX) > 55 && Math.abs(distanceX) > Math.abs(distanceY) * 1.5) {
      step(distanceX > 0 ? -1 : 1);
    }
  };

  return (
    <>
      <div className="st-photo-grid" id="st-photo-grid" ref={gridRef} role="group" aria-label={labels.title}>
        {visiblePhotos.map((item, position) => {
          const index = gallery.indexOf(item);
          return (
            <figure className={"st-photo-card st-photo-card--" + position} key={item.src}>
              <button
                type="button"
                className="st-photo-trigger"
                onClick={(event) => {
                  openerRef.current = event.currentTarget;
                  setActiveIndex(index);
                }}
                aria-label={labels.open + ": " + item[locale]}
                aria-haspopup="dialog"
              >
                <img
                  className={"st-photo " + (position === 0 ? "st-photo--hero" : "st-photo--tile")}
                  src={variant(item, 640)}
                  srcSet={sourceSet(item)}
                  sizes={position === 0
                    ? "(max-width: 1248px) calc(100vw - 48px), 1200px"
                    : "(max-width: 500px) calc((100vw - 60px) / 2), (max-width: 1248px) calc((100vw - 88px) / 3), 387px"}
                  width={item.width}
                  height={item.height}
                  alt={item[locale]}
                  loading="lazy"
                  decoding="async"
                />
                <span className="st-photo-zoom" aria-hidden="true"><Arrow direction="diagonal" /></span>
              </button>
              <figcaption><span>{String(position + 1).padStart(2, "0")}</span><strong>{item[locale]}</strong></figcaption>
            </figure>
          );
        })}
      </div>
      <div className="st-gallery-controls">
        <p className="st-gallery-note">{expanded ? labels.all : labels.preview}</p>
        <button
          type="button"
          className="st-gallery-toggle"
          aria-expanded={expanded}
          aria-controls="st-photo-grid"
          onClick={() => {
            setExpanded(!expanded);
            if (expanded) requestAnimationFrame(() => gridRef.current?.scrollIntoView({ block: "start" }));
          }}
        >
          {expanded ? labels.showLess : labels.showAll}<Arrow direction="diagonal" />
        </button>
      </div>

      {activeIndex !== null && current && (
        <dialog
          className="st-lightbox"
          ref={dialogRef}
          aria-labelledby="st-lightbox-title"
          onCancel={(event) => { event.preventDefault(); setActiveIndex(null); }}
          onClick={(event) => { if (event.target === event.currentTarget) setActiveIndex(null); }}
        >
          <div className="st-lightbox-panel">
            <div className="st-lightbox-top">
              <span id="st-lightbox-title">{current[locale]}</span>
              <span className="st-lightbox-counter" aria-live="polite" aria-atomic="true">{activeIndex + 1} {labels.count} {gallery.length}</span>
              <button ref={closeRef} type="button" className="st-lightbox-close" onClick={() => setActiveIndex(null)} aria-label={labels.close}>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false"><path d="m6 6 12 12M6 18 18 6" /></svg>
              </button>
            </div>
            <div
              className="st-lightbox-stage"
              onTouchStart={(event) => {
                const touch = event.touches.length === 1 ? event.touches[0] : null;
                touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
              }}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={() => { touchStart.current = null; }}
            >
              <button type="button" className="st-lightbox-arrow st-lightbox-prev" onClick={() => step(-1)} aria-label={labels.previous}><Arrow direction="left" /></button>
              <img
                key={current.src}
                className="st-lightbox-image"
                src={current.src}
                srcSet={sourceSet(current)}
                sizes="(max-width: 500px) calc(100vw - 24px), (max-width: 1248px) calc(100vw - 160px), 1088px"
                width={current.width}
                height={current.height}
                alt={current[locale]}
                decoding="async"
              />
              <button type="button" className="st-lightbox-arrow st-lightbox-next" onClick={() => step(1)} aria-label={labels.next}><Arrow direction="right" /></button>
            </div>
            <div className="st-lightbox-thumbs" ref={thumbsRef} role="group" aria-label={labels.choose}>
              {gallery.map((item, index) => (
                <button
                  type="button"
                  key={item.src}
                  ref={index === activeIndex ? activeThumbRef : undefined}
                  className={"st-lightbox-thumb" + (index === activeIndex ? " is-active" : "")}
                  onClick={() => setActiveIndex(index)}
                  aria-label={item[locale]}
                  aria-current={index === activeIndex ? "true" : undefined}
                >
                  <img src={variant(item, 320)} alt="" width={item.width} height={item.height} loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
            <a className="st-lightbox-original" href={current.src} target="_blank" rel="noopener noreferrer" aria-label={`${labels.original} (${labels.newTab})`}>
              {labels.original}<Arrow direction="diagonal" />
            </a>
          </div>
        </dialog>
      )}
    </>
  );
}
