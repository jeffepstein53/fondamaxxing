"use client";
import { useEffect, useState } from "react";

export const THEMES = [
  { id: "atlas", label: "Atlas" },
  { id: "clair", label: "Clair" },
  { id: "sombre", label: "Sombre" },
  { id: "marches", label: "Salle des marchés" },
  { id: "neo", label: "Néo-pédago" },
] as const;

export const THEME_KEY = "fondamaxxing:theme";

/** Script exécuté avant l'affichage : applique le thème choisi sans flash. */
export const THEME_SCRIPT = `try{var t=localStorage.getItem("${THEME_KEY}");if(["atlas","clair","sombre","marches","neo"].indexOf(t)>-1)document.documentElement.dataset.theme=t}catch(e){}`;

export function ThemeSelect() {
  const [theme, setTheme] = useState("atlas");
  useEffect(() => { setTheme(document.documentElement.dataset.theme || "atlas"); }, []);
  const change = (t: string) => {
    setTheme(t);
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem(THEME_KEY, t); } catch {}
    window.dispatchEvent(new CustomEvent("fondamaxxing:theme", { detail: t }));
  };
  return (
    <label>
      <span className="sr-only">Thème</span>
      <select className="theme-select" value={theme} onChange={(e) => change(e.target.value)} aria-label="Choisir le thème">
        {THEMES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
      </select>
    </label>
  );
}
