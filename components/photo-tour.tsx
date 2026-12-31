"use client";

import { useRef, useState, type ReactNode } from "react";
import { ArrowIcon } from "./icons";
import { Photo } from "./photography";

type Frame = { name: string; alt: string };

export function HomeTour({ frames, previous, next, url, place }: {
  frames: Frame[]; previous: string; next: string; url: string; place: string;
}) {
  const [active, setActive] = useState(0);
  const frame = frames[active];
  const touch = useRef<{ x: number; y: number } | null>(null);
  const step = (direction: number) => setActive(i => (i + direction + frames.length) % frames.length);
  return (
    <figure className="home-tour" data-cover={active === 0} onKeyDown={e => {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    }}>
      <a className="home-visual zoom" href={url}
        onTouchStart={e => {
          touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
        }}
        onTouchCancel={() => { touch.current = null; }}
        onTouchEnd={e => {
          if (touch.current !== null) {
            const delta = e.changedTouches[0].clientX - touch.current.x;
            const dy = e.changedTouches[0].clientY - touch.current.y;
            if (Math.abs(delta) > Math.max(50, Math.abs(dy) * 1.3)) step(delta > 0 ? -1 : 1);
          }
          touch.current = null;
        }}>
        <Photo key={active} {...frame} priority sizes="(max-width: 760px) 100vw, (max-width: 1540px) 66vw, 930px" />
      </a>
      <figcaption className="picture-key">
        <a href={url}>{place} <ArrowIcon /></a>
        <div className="tour-controls">
          <div aria-hidden="true" className="frame-track">{frames.map((f, index) =>
            <i key={f.name} data-active={index === active}/>)}</div>
          <span aria-live="polite" aria-atomic="true">0{active + 1} <span>/</span> 0{frames.length}<span className="sr-only"> {frame.alt}</span></span>
          <button type="button" onClick={() => step(-1)} aria-label={previous}><ArrowIcon diagonal={false} /></button>
          <button type="button" onClick={() => step(1)} aria-label={next}><ArrowIcon diagonal={false} /></button>
        </div>
      </figcaption>
    </figure>
  );
}

export function OpenPhoto({ src, children, label }: { src: string; children: ReactNode; label: string }) {
  return (
    <button type="button" className="zoom" aria-haspopup="dialog" aria-label={label} onClick={event => {
      event.currentTarget.focus({ preventScroll: true });
      event.currentTarget.dispatchEvent(new CustomEvent("stillma:photo", { detail: src, bubbles: true }));
    }}>
      {children}
    </button>
  );
}
