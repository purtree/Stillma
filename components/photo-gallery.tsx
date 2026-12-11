"use client";

import { useEffect, useState } from "react";
import type { Locale } from "./site";

const gallery = [
  { cs: "Obývací pokoj", de: "Wohnbereich", en: "Living room", position: "0% 0%" },
  { cs: "Kuchyně a jídelna", de: "Küche und Essbereich", en: "Kitchen and dining", position: "50% 0%" },
  { cs: "Ložnice", de: "Schlafzimmer", en: "Bedroom", position: "100% 0%" },
  { cs: "Soukromá infrasauna", de: "Private Infrarotsauna", en: "Private infrared sauna", position: "0% 100%" },
  { cs: "Koupelna", de: "Badezimmer", en: "Bathroom", position: "50% 100%" },
  { cs: "Balkon", de: "Balkon", en: "Balcony", position: "100% 100%" },
] as const;

const ui = {
  cs: { close: "Zavřít galerii", previous: "Předchozí fotografie", next: "Následující fotografie", count: "z" },
  de: { close: "Galerie schließen", previous: "Vorheriges Foto", next: "Nächstes Foto", count: "von" },
  en: { close: "Close gallery", previous: "Previous photo", next: "Next photo", count: "of" },
} as const;

export function PhotoGallery({ locale }: { locale: Locale }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const labels = ui[locale];
  const current = activeIndex === null ? null : gallery[activeIndex];
  const name = (item: (typeof gallery)[number]) => item[locale];

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowLeft") {
        setActiveIndex((value) => value === null ? null : (value + gallery.length - 1) % gallery.length);
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((value) => value === null ? null : (value + 1) % gallery.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex]);

  const step = (direction: -1 | 1) => {
    setActiveIndex((value) => value === null ? null : (value + direction + gallery.length) % gallery.length);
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
              onClick={() => setActiveIndex(index)}
              aria-label={name(item)}
            >
              {index === 0 ? (
                <img
                  className="st-photo st-photo--hero"
                  src="/images/living-room.webp"
                  alt={name(item)}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <span
                  className="st-photo st-photo--tile"
                  role="img"
                  aria-label={name(item)}
                  style={{ backgroundPosition: item.position }}
                />
              )}
              <span className="st-photo-zoom" aria-hidden="true">↗</span>
            </button>
            <figcaption><span>0{index + 1}</span><strong>{name(item)}</strong></figcaption>
          </figure>
        ))}
      </div>

      {activeIndex !== null && current && (
        <div
          className="st-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={name(current)}
          onClick={() => setActiveIndex(null)}
        >
          <div className="st-lightbox-panel" onClick={(event) => event.stopPropagation()}>
            <div className="st-lightbox-top">
              <span>{name(current)}</span>
              <span className="st-lightbox-counter">{activeIndex + 1} {labels.count} {gallery.length}</span>
              <button type="button" className="st-lightbox-close" onClick={() => setActiveIndex(null)} aria-label={labels.close}>×</button>
            </div>

            <div className="st-lightbox-stage">
              <button type="button" className="st-lightbox-arrow st-lightbox-prev" onClick={() => step(-1)} aria-label={labels.previous}>‹</button>
              {activeIndex === 0 ? (
                <img className="st-lightbox-image st-lightbox-image--hero" src="/images/living-room.webp" alt={name(current)} />
              ) : (
                <div
                  className="st-lightbox-image st-lightbox-image--tile"
                  role="img"
                  aria-label={name(current)}
                  style={{ backgroundPosition: current.position }}
                />
              )}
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
                  {index === 0 ? (
                    <img src="/images/living-room.webp" alt="" />
                  ) : (
                    <span style={{ backgroundPosition: item.position }} />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}