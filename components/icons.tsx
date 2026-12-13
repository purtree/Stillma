export function ArrowIcon({ diagonal = true }: { diagonal?: boolean }) {
  return (
    <svg className="st-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {diagonal ? <path d="M6 18 18 6M6 6h12v12" /> : <path d="M4 12h15m-6-6 6 6-6 6" />}
    </svg>
  );
}

export function ChevronIcon({ direction = "right" }: { direction?: "right" | "left" | "down" }) {
  const paths = { right: "m9 5 7 7-7 7", left: "m15 5-7 7 7 7", down: "m5 9 7 7 7-7" };
  return <svg className="st-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={paths[direction]} /></svg>;
}

export function MenuIcon({ open = false }: { open?: boolean }) {
  return <svg className="st-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" focusable="false"><path d={open ? "m6 6 12 12M6 18 18 6" : "M3 8h18M3 16h18"} /></svg>;
}
