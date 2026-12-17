import type { ConceptMeta } from "@/lib/types";
import { EssChip, LevelChip } from "./marks";
import { LearnedChip, LiveShapeIcon } from "./client-marks";

/** Ligne de concept : mêmes repères que sur la carte (forme, niveau, essentiel, appris). */
export function ConceptRow({ c, order, showResume = true }: { c: ConceptMeta; order?: number; showResume?: boolean }) {
  return (
    <a className={`crow${c.essentiel ? " ess" : ""}`} href={`/${c.famille}/${c.slug}`}>
      {order !== undefined && <span className="order">{order}</span>}
      <LiveShapeIcon slug={c.slug} nature={c.nature} fam={c.familleN} size={24} />
      <span className="t">
        <b>{c.titre}</b>
        {showResume && c.resume && <small>{c.resume}</small>}
      </span>
      <span className="marks">
        <LevelChip niveau={c.niveau} />
        {c.essentiel && <EssChip />}
        <LearnedChip slug={c.slug} />
      </span>
    </a>
  );
}

export function ConceptList({ items, numbered = true }: { items: ConceptMeta[]; numbered?: boolean }) {
  return (
    <ol className="clist">
      {items.map((c, i) => (
        <li key={c.slug}><ConceptRow c={c} order={numbered ? i + 1 : undefined} /></li>
      ))}
    </ol>
  );
}
