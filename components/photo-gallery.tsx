"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import type { Locale } from "../lib/routing";
import { ArrowIcon, ChevronIcon, MenuIcon } from "./icons";
import s from "./gallery.module.css";

function photo(src: string, cs: string, en: string, de: string, ja: string, width = 1600, height = 1066) {
  return { src, cs, en, de, ja, width, height, portrait: width < height };
}

type Photo = ReturnType<typeof photo>;

const sofa = photo("/images/living-sofa-detail.avif", "Rohová pohovka", "Corner sofa", "Ecksofa", "コーナーソファ");
const dining = photo("/images/dining-perspective.avif", "Jídelní kout", "Dining area by the window", "Essecke", "ダイニングスペース");
const study = photo("/images/workspace.avif", "Pracovna", "Study", "Arbeitszimmer", "書斎");
const bedroom = photo("/images/bedroom-detail.avif", "Pohled od okna do ložnice", "Bedroom viewed from the window", "Schlafzimmer vom Fenster aus gesehen", "窓側から見た寝室");
const sauna = photo("/images/sauna-refreshed.webp", "Infrasauna", "Infrared sauna", "Infrarotsauna", "赤外線サウナ", 1066, 1600);
const bathroom = photo("/images/bathroom-suite-refreshed.webp", "Koupelna", "Bathroom", "Badezimmer", "バスルーム");

// Each row pairs photographs with complementary proportions. The room tour
// also defines the reading order for the full gallery and its lightbox.
const selection = [[sofa, dining, study], [bedroom, sauna, bathroom]];
const rooms = {
  living: [
    [photo("/images/living-room.avif", "Obývací pokoj", "Living room", "Wohnzimmer", "リビング"),
      photo("/images/living-room-portrait.avif", "Průhled do kuchyně", "View into the kitchen", "Blick in die Küche", "リビングから見たキッチン", 1066, 1600),
      photo("/images/balcony.avif", "Balkon", "Balcony", "Balkon", "バルコニー")],
    [photo("/images/living-sofa.avif", "Posezení", "Seating area", "Sitzecke", "リビングのソファ"),
      sofa,
      photo("/images/living-tv-angle.avif", "Pohled z pohovky", "View from the sofa", "Blick vom Sofa", "ソファからの眺め")],
    [photo("/images/living-tv-front.avif", "Pohled ke dveřím", "View towards the door", "Blick zur Tür", "リビングから見た出入り口"),
      photo("/images/living-media.avif", "Televizní stolek", "TV cabinet", "TV-Board", "テレビボード"),
      photo("/images/wall-detail.avif", "Detail stěrky", "Textured wall", "Wandstruktur", "壁の質感")],
  ],
  kitchen: [
    [photo("/images/kitchen-dining.avif", "Kuchyň s jídelním koutem", "Kitchen and dining area", "Küche mit Essplatz", "ダイニングキッチン"),
      photo("/images/kitchen-portrait.avif", "Jídelní stůl", "Dining table", "Esstisch", "ダイニングテーブル", 1066, 1600)],
    [photo("/images/kitchen-detail.avif", "Kuchyňská linka", "Kitchen worktop", "Küchenzeile", "キッチンの作業台"),
      dining,
      photo("/images/dining-alt.avif", "Pohled do obývacího pokoje", "View into the living room", "Blick ins Wohnzimmer", "キッチンから見たリビング")],
  ],
  study: [
    [study, photo("/images/workspace-door.avif", "Křeslo v pracovně", "Reading corner", "Leseecke", "書斎の読書スペース")],
  ],
  bedroom: [
    [photo("/images/bedroom.avif", "Ložnice", "Bedroom", "Schlafzimmer", "寝室"), bedroom],
  ],
  bath: [
    [bathroom, sauna],
    [photo("/images/bathroom-sauna-refreshed.webp", "Koupelna s pračkou a sušičkou", "Washing machine and tumble dryer", "Waschmaschine und Trockner", "洗濯機と乾燥機"),
      photo("/images/bathroom-vanity.avif", "Umyvadlo", "Washbasin", "Waschtisch", "洗面台", 1066, 1600)],
    [photo("/images/bathroom-wide.avif", "Pohled ze sprchy", "View from the shower", "Blick aus der Dusche ins Bad", "シャワーブースから見たバスルーム", 1600, 1088),
      photo("/images/shower.avif", "Sprcha", "Shower", "Dusche", "シャワーブース", 1066, 1600),
      photo("/images/toilet.avif", "Samostatné WC", "Separate toilet", "Separates WC", "独立したトイレ", 1066, 1600)],
  ],
  hall: [
    [photo("/images/hallway-bench.avif", "Předsíň", "Entrance hall", "Flur", "玄関ホール", 1066, 1600),
      photo("/images/hallway-entry.avif", "Vchod", "Entrance", "Eingang", "玄関", 1066, 1600),
      photo("/images/wardrobe.avif", "Vestavěné skříně", "Built-in cupboards", "Einbauschränke", "玄関の収納", 1066, 1600)],
  ],
};

const albums = { selection, ...rooms, all: Object.values(rooms).flat() };
type Album = keyof typeof albums;
const filters = Object.keys(albums) as Album[];
const fullTour = albums.all.flat();
const highlightsFirst = [...new Set([...selection.flat(), ...fullTour])];

const ui = {
  ja: {
    close: "ギャラリーを閉じる", previous: "前の写真", next: "次の写真", count: "/", open: "写真を拡大",
    title: "Kyselova 5の写真", choose: "写真を選ぶ", showAll: `写真をすべて見る（全${fullTour.length}枚）`,
    showLess: "ピックアップに戻る", original: "元のサイズで見る", newTab: "新しいタブで開きます", filter: "部屋を選ぶ",
    albums: { selection: "ピックアップ", living: "リビング・バルコニー", kitchen: "キッチン", study: "書斎", bedroom: "寝室", bath: "バスルーム・サウナ", hall: "玄関", all: "すべて" },
  },
  cs: {
    close: "Zavřít galerii", previous: "Předchozí fotografie", next: "Další fotografie", count: "z", open: "Zvětšit",
    title: "Kyselova 5 – fotografie bytu", choose: "Vybrat fotografii", showAll: `Zobrazit všech ${fullTour.length} fotografií`,
    showLess: "Zpět na výběr", original: "Plné rozlišení", newTab: "otevře se na nové kartě", filter: "Vybrat místnost",
    albums: { selection: "Výběr", living: "Obývací pokoj a balkon", kitchen: "Kuchyň", study: "Pracovna", bedroom: "Ložnice", bath: "Koupelna a infrasauna", hall: "Předsíň", all: "Vše" },
  },
  de: {
    close: "Galerie schließen", previous: "Vorheriges Foto", next: "Nächstes Foto", count: "von", open: "Vergrößern",
    title: "Fotos der Wohnung in der Kyselova 5", choose: "Foto auswählen", showAll: `Alle ${fullTour.length} Fotos ansehen`,
    showLess: "Zurück zur Auswahl", original: "Volle Auflösung", newTab: "öffnet sich in einem neuen Tab", filter: "Raum wählen",
    albums: { selection: "Auswahl", living: "Wohnzimmer und Balkon", kitchen: "Küche", study: "Arbeitszimmer", bedroom: "Schlafzimmer", bath: "Bad und Sauna", hall: "Flur", all: "Alle" },
  },
  en: {
    close: "Close gallery", previous: "Previous photo", next: "Next photo", count: "of", open: "Enlarge photo",
    title: "Photos of the apartment at Kyselova 5", choose: "Choose a photo", showAll: `View all ${fullTour.length} photos`,
    showLess: "Back to highlights", original: "View full size", newTab: "opens in a new tab", filter: "Choose a room",
    albums: { selection: "Highlights", living: "Living room and balcony", kitchen: "Kitchen", study: "Study", bedroom: "Bedroom", bath: "Bathroom and sauna", hall: "Entrance hall", all: "All" },
  },
};

function variant(item: Photo, width: number) {
  return item.src.replace(".avif", `-${width}.avif`);
}

function sourceSet(item: Photo) {
  if (item.src.endsWith(".webp")) return undefined;
  const mid = item.portrait ? 960 : 1200;
  return `${variant(item, 640)} 640w, ${variant(item, mid)} ${mid}w, ${item.src} ${item.width}w`;
}

type Viewer = { photos: Photo[]; start: number; opener: HTMLElement | null };

export function PhotoGallery({ locale }: { locale: Locale }) {
  const [album, setAlbum] = useState<Album>("selection");
  const [viewer, setViewer] = useState<Viewer | null>(null);
  const controls = useRef<HTMLDivElement>(null);
  const labels = ui[locale];
  const rows = albums[album];
  const photos = album === "selection" ? highlightsFirst : rows.flat();

  // A direct link promising the whole album must also work on reload and Back.
  useEffect(() => {
    function syncAlbum() {
      if (window.location.hash === "#gallery-all") setAlbum("all");
      if (window.location.hash === "#gallery") setAlbum("selection");
    }
    syncAlbum();
    window.addEventListener("hashchange", syncAlbum);
    return () => window.removeEventListener("hashchange", syncAlbum);
  }, []);

  useEffect(() => {
    function fromHero(event: Event) {
      const start = fullTour.findIndex(item => item.src === (event as CustomEvent<string>).detail);
      if (start < 0) return;
      const opener = (event.target instanceof Element && event.target.closest("button, a")) || document.activeElement;
      setViewer({ photos: fullTour, start, opener: opener instanceof HTMLElement ? opener : null });
    }
    window.addEventListener("stillma:photo", fromHero);
    return () => window.removeEventListener("stillma:photo", fromHero);
  }, []);

  function toggleAll() {
    setAlbum(album === "all" ? "selection" : "all");
    requestAnimationFrame(() => {
      const group = controls.current;
      if (!group) return;
      const selected = group.querySelector<HTMLElement>('button[aria-pressed="true"]');
      (selected?.offsetWidth ? selected : group.querySelector("select"))?.focus({ preventScroll: true });
      group.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }

  return (
    <div className={s.gallery}>
      <div className={s.filters} ref={controls} role="group" aria-label={labels.filter}>
        {filters.map(key => (
          <button type="button" key={key} aria-pressed={key === album} aria-controls="st-photo-grid" onClick={() => setAlbum(key)}>
            {labels.albums[key]}{key === "all" && ` (${fullTour.length})`}
          </button>
        ))}
        <label className={s.mobileFilter}>
          <span>{labels.filter}</span>
          <select value={album} aria-controls="st-photo-grid" onChange={event => setAlbum(event.target.value as Album)}>
            {filters.map(key => <option key={key} value={key}>{labels.albums[key]} ({albums[key].flat().length})</option>)}
          </select>
          <ChevronIcon direction="down" />
        </label>
        <span className={s.sr} role="status">{locale === "ja"
          ? `${labels.albums[album]}、全${fullTour.length}枚中${rows.flat().length}枚を表示`
          : `${labels.albums[album]} · ${rows.flat().length} ${labels.count} ${fullTour.length}`}</span>
      </div>
      <div id="st-photo-grid" role="group" aria-label={labels.title}>
        {rows.map(row => {
          const mobileLead = row.length === 3 && !row[0].portrait;
          return (
            <div className={`${s.row} ${mobileLead ? s.lead : ""}`} key={row[0].src}>
              {row.map(item => (
                <a key={item.src} href={item.src} aria-haspopup="dialog" aria-label={locale === "ja" ? `${item.ja}の写真を拡大` : `${labels.open} · ${item[locale]}`}
                  className={`${s.tile} ${item.portrait ? s.portrait : ""}`}
                  onClick={event => {
                    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
                    event.preventDefault();
                    setViewer({ photos, start: photos.indexOf(item), opener: event.currentTarget });
                  }}>
                  <span className={s.frame}>
                    <img src={item.src} srcSet={sourceSet(item)} sizes="auto, (max-width: 700px) 100vw, (max-width: 1460px) 70vw, 980px"
                      width={item.width} height={item.height} alt={item[locale]} loading="lazy" decoding="async" />
                  </span>
                  <span className={s.caption}>{item[locale]}
                    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                      <path d="M8 3H3v5m9-5h5v5M3 12v5h5m4 0h5v-5" />
                    </svg>
                  </span>
                </a>
              ))}
            </div>
          );
        })}
      </div>
      <button type="button" className={s.more} aria-controls="st-photo-grid" aria-expanded={album === "all"} onClick={toggleAll}>
        {album === "all" ? labels.showLess : labels.showAll}
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <path d="M2 10h16" />{album !== "all" && <path d="M10 2v16" />}
        </svg>
      </button>
      {viewer && <Lightbox locale={locale} viewer={viewer} close={() => setViewer(null)} />}
    </div>
  );
}

function Lightbox({ locale, viewer, close }: { locale: Locale; viewer: Viewer; close: () => void }) {
  const { photos, start, opener } = viewer;
  const [index, setIndex] = useState(start);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const labels = ui[locale];
  const current = photos[index];

  useEffect(() => {
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element?.showModal();
    closeButton.current?.focus({ preventScroll: true });
    return () => {
      element?.close();
      document.body.style.overflow = previousOverflow;
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [opener]);

  useEffect(() => {
    const reel = strip.current;
    const active = reel?.querySelector<HTMLButtonElement>('[aria-current="true"]');
    if (!reel || !active) return;
    if (reel.contains(document.activeElement)) active.focus({ preventScroll: true });
    reel.scrollLeft = active.offsetLeft - (reel.clientWidth - active.offsetWidth) / 2;
  }, [index]);

  function step(direction: number) {
    setIndex(value => (value + direction + photos.length) % photos.length);
  }

  function swipe(event: TouchEvent) {
    const startPoint = touch.current;
    touch.current = null;
    const end = event.changedTouches[0];
    if (!startPoint || !end || event.touches.length) return;
    const dx = end.clientX - startPoint.x;
    const dy = end.clientY - startPoint.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx > 0 ? -1 : 1);
  }

  return (
    <dialog className={s.dialog} ref={dialog} aria-label={labels.title}
      onCancel={event => { event.preventDefault(); close(); }}
      onClick={event => { if (event.target === event.currentTarget) close(); }}
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        switch (event.key) {
          case "ArrowLeft": step(-1); break;
          case "ArrowRight": step(1); break;
          case "Home": setIndex(0); break;
          case "End": setIndex(photos.length - 1); break;
          default: return;
        }
        event.preventDefault();
      }}>
      <div className={s.bar}>
        <div className={s.title} aria-live="polite" aria-atomic="true">
          <span aria-hidden={locale === "ja"}>{index + 1} {labels.count} {photos.length}</span>
          {locale === "ja" && <span className={s.sr}>全{photos.length}枚中{index + 1}枚目、</span>}
          {current[locale]}
        </div>
        <a href={current.src} target="_blank" rel="noopener noreferrer" aria-label={`${labels.original} (${labels.newTab})`} title={labels.original}>
          <span>{labels.original}</span><ArrowIcon />
        </a>
        <button type="button" ref={closeButton} aria-label={labels.close} onClick={close}><MenuIcon open /></button>
      </div>
      <div className={s.stage}
        onTouchStart={event => {
          const point = event.touches.length === 1 ? event.touches[0] : null;
          touch.current = point ? { x: point.clientX, y: point.clientY } : null;
        }}
        onTouchEnd={swipe} onTouchCancel={() => { touch.current = null; }}
        onClick={event => { if (event.target === event.currentTarget) close(); }}>
        <img key={current.src} src={current.src} alt={current[locale]} width={current.width} height={current.height} fetchPriority="high" />
      </div>
      <button className={s.prev} type="button" onClick={() => step(-1)} aria-label={labels.previous}><ChevronIcon direction="left" /></button>
      <div className={s.strip} ref={strip} role="group" aria-label={labels.choose}>
        {photos.map((item, i) => (
          <button type="button" key={item.src} aria-label={item[locale]} tabIndex={i === index ? 0 : -1}
            aria-current={i === index ? "true" : undefined} onClick={() => setIndex(i)}>
            <img src={variant(item, 320)} alt="" width={item.width} height={item.height} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      <button className={s.next} type="button" onClick={() => step(1)} aria-label={labels.next}><ChevronIcon /></button>
    </dialog>
  );
}
