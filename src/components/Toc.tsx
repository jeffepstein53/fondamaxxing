"use client";
import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/markdown";

/** Sommaire cliquable ; la section en cours de lecture est mise en évidence. */
export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (vis[0]) setActive(vis[0].target.id);
    }, { rootMargin: "-80px 0px -65% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  const list = (
    <ol>{items.map((i) => <li key={i.id}><a href={`#${i.id}`} className={active === i.id ? "on" : undefined}>{i.text}</a></li>)}</ol>
  );
  return (
    <nav className="toc" aria-label="Sommaire">
      <div className="desk"><span className="label">Sommaire</span>{list}</div>
      <details className="mob"><summary>Sommaire</summary>{list}</details>
    </nav>
  );
}
