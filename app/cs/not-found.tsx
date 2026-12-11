import Link from "next/link";
export default function NotFound() {
  return (
    <main className="section">
      <div className="container">
        <div className="eyebrow">404 · STILLMA</div>
        <h1 className="display" style={{ marginTop: 24 }}>Tahle stránka tu není.</h1>
        <p className="body-lead">Hledanou stránku se nepodařilo najít nebo byla přesunuta.</p>
        <Link className="text-link text-link--dark" href="/">Zpět na STILLMA <span className="text-link__arrow">↗</span></Link>
      </div>
    </main>
  );
}
