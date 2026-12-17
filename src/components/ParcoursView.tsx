import { ConceptRow } from "./ConceptRow";
import { ProgressFor } from "./client-marks";
import { PALIERS, type Etape } from "@/lib/parcours";

/** Affiche un parcours ordonné, palier par palier, avec numérotation continue. */
export function ParcoursView({ etapes }: { etapes: Etape[] }) {
  let k = 0;
  return (
    <>
      <div className="card" style={{ maxWidth: 620 }}>
        <ProgressFor slugs={etapes.map((e) => e.c.slug)} />
      </div>
      {PALIERS.map((p) => {
        const list = etapes.filter((e) => e.palier === p.n);
        if (!list.length) return null;
        return (
          <section key={p.n} className="palier" id={`palier-${p.n}`}>
            <h2>{p.titre} <span className="muted" style={{ fontSize: 16, fontWeight: 400 }}>· {list.length} étapes</span></h2>
            <p>{p.texte}</p>
            <ol className="clist">
              {list.map((e) => { k++; return <li key={e.c.slug}><ConceptRow c={e.c} order={k} showResume={false} /></li>; })}
            </ol>
          </section>
        );
      })}
    </>
  );
}
