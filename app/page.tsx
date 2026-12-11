import Link from "next/link";
export default function HomePage() {
 return <>
  <header className="dark"><a className="brand" href="/">STILLMA <span>間</span></a><nav className="nav"><a href="#approach">Approach</a><a href="/kanso-suites">Kanso Suites</a><a href="/kanso-suites/kyselova-5">Kyselova 5</a></nav><div className="right"><a className="lang" href="/cs">CZ</a><a href="/kanso-suites#contact">Enquire</a></div></header>
  <main>
   <section className="hero"><div className="hero-content"><div className="eyebrow">STILLMA · A considered way of living</div><h1>Experience<br/>less. Live more.</h1><p>Thoughtful spaces. A quieter pace. Room to feel at home, wherever you stay.</p><Link className="link" href="/kanso-suites">Discover Kanso Suites ↗</Link></div></section>
   <section className="content" id="approach"><div className="grid"><div><div className="kicker">Our point of view</div><h2 className="display">Space to slow down.<br/>Space to feel more.</h2></div><p className="lead">STILLMA is shaped by the idea that a good space does not ask for attention. It gives it back. We bring together simplicity, considered details and a sense of calm — creating places that make everyday life feel a little lighter.</p></div>
    <div className="feature"><div className="visual"></div><div><div className="kicker">A place by STILLMA</div><h2>The art of staying lightly.</h2><p>Kanso Suites brings the STILLMA philosophy into the places where you stay. Considered interiors, honest materials and the comfort of having just what you need.</p><Link className="link" href="/kanso-suites">Explore Kanso Suites ↗</Link></div></div>
   </section>
   <section className="content band"><blockquote>“Less, but with intention.<br/>Space, but with feeling.”</blockquote></section>
  </main><footer><a className="brand" href="/">STILLMA</a><span>© 2026 STILLMA</span><a href="/kanso-suites">Kanso Suites</a></footer>
 </>;
}