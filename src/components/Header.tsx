"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Search } from "./Search";
import { ThemeSelect } from "./ThemeSelect";

const LINKS = [
  { href: "/", label: "Carte" },
  { href: "/domaine", label: "Le domaine" },
  { href: "/parcours", label: "Parcours" },
  { href: "/glossaire", label: "Glossaire" },
  { href: "/progression", label: "Progression" },
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const current = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/"));
  return (
    <header className="site-header">
      <a className="skip" href="#contenu">Aller au contenu</a>
      <a className="brand" href="/" aria-label="Fondamaxxing, retour à la carte">Fondama<b>xxing</b></a>
      <nav className={`nav${open ? " open" : ""}`} aria-label="Navigation principale">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} aria-current={current(l.href) ? "page" : undefined}>{l.label}</a>
        ))}
      </nav>
      <div className="header-tools">
        <Search />
        <ThemeSelect />
        <button className="icon-btn burger" aria-expanded={open} aria-label="Menu" onClick={() => setOpen((o) => !o)}>☰</button>
      </div>
    </header>
  );
}
