"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowIcon } from "./icons";

export function PropertyNav({ links, enquire }: {links: [string, string][]; enquire: string}) {
  const marker = useRef<HTMLDivElement>(null);
  const [sticky, setSticky] = useState(false);
  useEffect(() => {
    if (!marker.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      setSticky(entry.boundingClientRect.top < 0 && !entry.isIntersecting);
    }, { rootMargin: "0px 0px 200% 0px" });
    observer.observe(marker.current);
    return () => observer.disconnect();
  }, []);
  return <>
    <div ref={marker} className="nav-marker" aria-hidden="true" />
    <div className={"property-dock" + (sticky ? " pinned" : "")}>
      <nav className="wrap" aria-label="Kyselova 5">
        <a className="return" href="#top">Kyselova 5 <ArrowIcon diagonal={false} /></a>
        <div>{links.map(([href, label]) => <a href={href} key={href}>{label}</a>)}</div>
        <a href="#availability">{enquire}<ArrowIcon /></a>
      </nav>
    </div>
  </>;
}
