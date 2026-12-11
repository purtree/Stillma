import Link from "next/link";
export default function NotFound() {
  return (
    <main className="section">
      <div className="container">
        <div className="eyebrow">404 · STILLMA</div>
        <h1 className="display" style={{ marginTop: 24 }}>Diese Seite ist nicht verfügbar.</h1>
        <p className="body-lead">Die gesuchte Seite wurde möglicherweise verschoben.</p>
        <Link className="text-link text-link--dark" href="/">Zurück zu STILLMA <span className="text-link__arrow">↗</span></Link>
      </div>
    </main>
  );
}
