"use client";
import { useRef, useState } from "react";
import { exportState, importState, resetProgress, useUserState } from "@/lib/store";
import type { ConceptLite, FamilleLite } from "@/lib/types";
import { NIVEAUX } from "@/lib/types";
import { ShapeIcon, LevelBadge } from "./marks";

const pct = (n: number, t: number) => (t ? Math.round((100 * n) / t) : 0);
const pctTxt = (n: number, t: number) => { const v = t ? (100 * n) / t : 0; return v > 0 && v < 10 ? v.toLocaleString("fr-FR", { maximumFractionDigits: 1 }) : String(Math.round(v)); };
const pl = (n: number, s: string, p = s + "s") => (n > 1 ? p : s);

export function ProgressionView({ concepts, familles }: { concepts: ConceptLite[]; familles: FamilleLite[] }) {
  const { learned } = useUserState();
  const L = new Set(learned);
  const done = concepts.filter((c) => L.has(c.s));
  const ess = concepts.filter((c) => c.e);
  const essDone = ess.filter((c) => L.has(c.s));
  const nextEss = ess.filter((c) => !L.has(c.s)).slice(0, 8);
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");
  const famSlug = (n: number) => familles.find((f) => f.n === n)!.slug;

  const download = () => {
    const blob = new Blob([exportState()], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "fondamaxxing-progression.json"; a.click();
    URL.revokeObjectURL(a.href);
  };
  const upload = async (f?: File) => {
    if (!f) return;
    try { importState(await f.text()); setMsg("Progression importée."); } catch { setMsg("Ce fichier n'est pas une sauvegarde Fondamaxxing valide."); }
  };

  return (
    <>
      <div className="grid-cards">
        <div className="card">
          <div className="label">Progression globale</div>
          <div className="bignum" style={{ margin: "10px 0 6px" }}>{pctTxt(done.length, concepts.length)} %</div>
          <p className="muted" style={{ margin: "0 0 10px" }}>{done.length} {pl(done.length, "concept appris", "concepts appris")} sur {concepts.length}</p>
          <div className="pbar"><span style={{ width: `${pct(done.length, concepts.length)}%` }} /></div>
        </div>
        <div className="card">
          <div className="label">Concepts essentiels <span className="star">★</span></div>
          <div className="bignum" style={{ margin: "10px 0 6px" }}>{pctTxt(essDone.length, ess.length)} %</div>
          <p className="muted" style={{ margin: "0 0 10px" }}>{essDone.length} {pl(essDone.length, "essentiel maîtrisé", "essentiels maîtrisés")} sur {ess.length}</p>
          <div className="pbar" style={{ ["--fc" as string]: "var(--gold)" }}><span style={{ width: `${pct(essDone.length, ess.length)}%` }} /></div>
        </div>
        <div className="card">
          <div className="label">Par niveau</div>
          <div className="ptable" style={{ marginTop: 12 }}>
            {(Object.keys(NIVEAUX) as (keyof typeof NIVEAUX)[]).map((l) => {
              const all = concepts.filter((c) => c.l === l), n = all.filter((c) => L.has(c.s)).length;
              return (
                <div key={l} className="prow" style={{ gridTemplateColumns: "130px 1fr 50px" }}>
                  <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}><LevelBadge niveau={l} />{NIVEAUX[l].label}</span>
                  <div className="pbar" style={{ ["--fc" as string]: `var(--lv${NIVEAUX[l].lettre})` }}><span style={{ width: `${pct(n, all.length)}%` }} /></div>
                  <span className="pct">{pct(n, all.length)} %</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <section className="section">
        <h2>Par famille</h2>
        <div className="card ptable">
          {familles.map((f) => {
            const all = concepts.filter((c) => c.f === f.n), n = all.filter((c) => L.has(c.s)).length;
            return (
              <div key={f.n} className="prow">
                <a href={`/${f.slug}`} style={{ display: "inline-flex", gap: 8, alignItems: "center", color: "var(--text)" }}>
                  <span className="fnum" style={{ background: `var(--c${f.n})` }}>{f.n}</span>{f.nom}
                </a>
                <div className="pbar" style={{ ["--fc" as string]: `var(--c${f.n})` }}><span style={{ width: `${pct(n, all.length)}%` }} /></div>
                <span className="pct">{n}/{all.length}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section">
        <h2>Prochains essentiels à apprendre</h2>
        {nextEss.length ? (
          <ol className="clist">
            {nextEss.map((c) => (
              <li key={c.s}><a className="crow ess" href={`/${famSlug(c.f)}/${c.s}`}><ShapeIcon nature={c.n} fam={c.f} size={24} /><span className="t"><b>{c.t}</b></span><span className="marks"><LevelBadge niveau={c.l} /></span></a></li>
            ))}
          </ol>
        ) : <p>Bravo : tous les concepts essentiels sont marqués appris. 🎉</p>}
      </section>

      <section className="section">
        <h2>Sauvegarder ma progression</h2>
        <p className="muted">Ta progression est stockée uniquement dans ce navigateur, sans compte. Pour la retrouver sur un autre appareil, exporte-la puis importe le fichier.</p>
        <div className="actions">
          <button className="btn" onClick={download}>⬇ Exporter (fichier)</button>
          <button className="btn ghost" onClick={() => file.current?.click()}>⬆ Importer</button>
          <input ref={file} type="file" accept="application/json" hidden onChange={(e) => upload(e.target.files?.[0])} />
          <button className="btn ghost" onClick={() => { if (confirm("Effacer toute ta progression ?")) { resetProgress(); setMsg("Progression remise à zéro."); } }}>Remettre à zéro</button>
        </div>
        {msg && <p role="status">{msg}</p>}
      </section>
    </>
  );
}
