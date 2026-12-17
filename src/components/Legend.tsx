import { NATURES, type Nature } from "@/lib/types";
import { ShapeEl, ShapeIcon } from "./marks";
import { shapeGeom } from "@/lib/shapes";

/** Légende complète du système de repérage (carte + guide de lecture). */
export function Legend({ familles, linkFamilies = false }: { familles: { n: number; nom: string; slug: string }[]; linkFamilies?: boolean }) {
  const box = (w: number, h: number, children: React.ReactNode) => <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">{children}</svg>;
  return (
    <div className="legend">
      <h4>Couleur + numéro = famille</h4>
      <div className="fams">
        {familles.map((f) => {
          const inner = (<><span className="fnum" style={{ background: `var(--c${f.n})` }}>{f.n}</span><i style={{ background: `var(--c${f.n})` }} />{f.nom}</>);
          return linkFamilies ? <a key={f.n} className="fam" href={`/${f.slug}`}>{inner}</a> : <div key={f.n} className="fam">{inner}</div>;
        })}
      </div>
      <div className="lrow" style={{ marginTop: 8 }}>
        {box(64, 22, <><rect x="2" y="3" width="60" height="16" rx="8" style={{ fill: "color-mix(in srgb, var(--c3) var(--tintSub), var(--surface))", stroke: "var(--c3)" }} strokeWidth="1.4" /><text x="32" y="15" textAnchor="middle" fontSize="9.5" fontWeight="600" style={{ fill: "var(--c3)" }}>Inflation…</text></>)}
        <span>Sous-branche : même couleur, en plus clair</span>
      </div>
      <h4>Forme = nature de la notion</h4>
      {(Object.keys(NATURES) as Nature[]).map((k) => (
        <div key={k} className="lrow"><ShapeIcon nature={k} size={24} />{NATURES[k].label}</div>
      ))}
      <h4>Badge = niveau</h4>
      <div className="lrow"><span className="lvl" style={{ background: "var(--lvD)" }}>D</span>Débutant <span className="muted">(vert)</span></div>
      <div className="lrow"><span className="lvl" style={{ background: "var(--lvI)" }}>I</span>Intermédiaire <span className="muted">(orange)</span></div>
      <div className="lrow"><span className="lvl" style={{ background: "var(--lvE)" }}>E</span>Expert <span className="muted">(rouge)</span></div>
      <h4>Autres repères</h4>
      <div className="lrow">
        {box(34, 28, <><ShapeEl el={shapeGeom("concept", 15, 15, 7.5)} style={{ fill: "color-mix(in srgb, var(--text) 10%, var(--surface))", stroke: "var(--text)" }} strokeWidth={1.6} /><ShapeEl el={shapeGeom("concept", 15, 15, 11.5)} style={{ fill: "none", stroke: "var(--gold)" }} strokeWidth={2.4} /><text x="28" y="11" fontSize="11" fontWeight="700" textAnchor="middle" style={{ fill: "var(--gold)" }}>★</text></>)}
        <span><b>Essentiel</b> : contour doré + étoile</span>
      </div>
      <div className="lrow">
        {box(34, 28, <><ShapeEl el={shapeGeom("concept", 14, 14, 7.5)} style={{ fill: "var(--text)", stroke: "var(--text)" }} strokeWidth={1.6} /><circle cx="24" cy="21" r="6" style={{ fill: "var(--text)", stroke: "var(--surface)" }} strokeWidth="1.5" /><path d="M21.3,21 l1.9,2 l3.5,-3.8" fill="none" style={{ stroke: "var(--surface)" }} strokeWidth="1.6" strokeLinecap="round" /></>)}
        <span><b>Appris</b> : forme pleine + coche</span>
      </div>
      <div className="lrow">
        {box(34, 28, <><line x1="3" y1="14" x2="26" y2="14" style={{ stroke: "var(--muted)" }} strokeWidth="2" strokeDasharray="0.1 5" strokeLinecap="round" /><path d="M25,9 L32,14 L25,19 z" style={{ fill: "var(--muted)" }} /></>)}
        <span><b>Prérequis</b> : pointillés fléchés, « à voir avant »</span>
      </div>
      <div className="lrow">
        {box(34, 28, <><rect x="2" y="6" width="30" height="16" rx="8" style={{ fill: "var(--surface)", stroke: "var(--muted)" }} strokeWidth="1.4" strokeDasharray="4 3" /><text x="17" y="18" textAnchor="middle" fontSize="10" style={{ fill: "var(--muted)" }}>⊘</text></>)}
        <span><b>Branche masquée</b> : pointillés gris, restaurable</span>
      </div>
      <div className="lrow">
        {box(34, 28, <><rect x="2" y="6" width="30" height="16" rx="8" style={{ fill: "var(--c5)" }} /><text x="17" y="18" textAnchor="middle" fontSize="9.5" fontWeight="700" style={{ fill: "var(--onfam)" }}>+60</text></>)}
        <span><b>Branche repliée</b> : nombre de concepts cachés</span>
      </div>
    </div>
  );
}
