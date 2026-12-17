"use client";
import MiniSearch from "minisearch";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ShapeIcon, LevelBadge } from "./marks";
import type { Nature, Niveau } from "@/lib/types";

interface Doc { id: string; t: string; r: string; h: string; k: "concept" | "famille" | "sous-branche" | "page"; f?: number; n?: Nature; l?: Niveau; ctx?: string }

/** Recherche instantanée (Ctrl+K) sur les concepts, familles, sous-branches et pages. */
export function Search() {
  const dlg = useRef<HTMLDialogElement>(null);
  const [docs, setDocs] = useState<Doc[] | null>(null);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);

  const open = useCallback(async () => {
    dlg.current?.showModal();
    if (!docs) { const r = await fetch("/recherche.json"); setDocs(await r.json()); }
  }, [docs]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open(); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const ms = useMemo(() => {
    if (!docs) return null;
    const m = new MiniSearch<Doc>({
      fields: ["t", "r", "ctx"], storeFields: ["t", "r", "h", "k", "f", "n", "l", "ctx"],
      searchOptions: { boost: { t: 4, ctx: 1 }, prefix: true, fuzzy: 0.2 },
      processTerm: (term) => term.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""),
    });
    m.addAll(docs);
    return m;
  }, [docs]);

  const results = useMemo(() => (ms && q.trim() ? (ms.search(q.trim()) as unknown as Doc[]).slice(0, 12) : []), [ms, q]);
  useEffect(() => setSel(0), [q]);

  const go = (d?: Doc) => { if (d) window.location.href = d.h; };

  return (
    <>
      <button className="icon-btn" onClick={open} aria-label="Rechercher (Ctrl+K)">
        <span aria-hidden="true">🔍</span><span className="txt">Rechercher</span><kbd>Ctrl K</kbd>
      </button>
      <dialog ref={dlg} className="search-dialog" onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }} aria-label="Recherche">
        <div className="search-box">
          <input
            autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher un concept, une famille…"
            aria-label="Rechercher" role="combobox" aria-expanded={results.length > 0} aria-controls="search-results"
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
              if (e.key === "Enter") go(results[sel]);
            }}
          />
          {q.trim() && (
            results.length ? (
              <ul className="search-results" id="search-results" role="listbox">
                {results.map((d, i) => (
                  <li key={d.id}>
                    <a href={d.h} role="option" aria-selected={i === sel} onMouseEnter={() => setSel(i)}>
                      {d.k === "concept" && d.n ? <ShapeIcon nature={d.n} fam={d.f} size={22} /> : <span className="fnum" style={{ background: d.f ? `var(--c${d.f})` : "var(--muted)" }}>{d.f ?? "•"}</span>}
                      <span style={{ flex: 1 }}><b>{d.t}</b><small>{d.ctx}</small></span>
                      {d.l && <LevelBadge niveau={d.l} />}
                    </a>
                  </li>
                ))}
              </ul>
            ) : <div className="search-empty">{docs ? "Aucun résultat." : "Chargement…"}</div>
          )}
        </div>
      </dialog>
    </>
  );
}
