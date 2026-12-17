"use client";
import { toggleLearned, useUserState } from "@/lib/store";
import type { Nature } from "@/lib/types";
import { ShapeIcon } from "./marks";

/** Puce « ✓ Appris », visible seulement si le concept est marqué appris. */
export function LearnedChip({ slug }: { slug: string }) {
  const { learned } = useUserState();
  if (!learned.includes(slug)) return null;
  return <span className="chip done" title="Appris"><span aria-hidden="true">✓</span><span className="txt">Appris</span></span>;
}

/** Icône de forme, pleine si le concept est appris. */
export function LiveShapeIcon({ slug, nature, fam, size }: { slug: string; nature: Nature; fam: number; size?: number }) {
  const { learned } = useUserState();
  return <ShapeIcon nature={nature} fam={fam} size={size} filled={learned.includes(slug)} />;
}

export function LearnButton({ slug }: { slug: string }) {
  const { learned } = useUserState();
  const done = learned.includes(slug);
  return (
    <button className={done ? "btn" : "btn ghost"} onClick={() => toggleLearned(slug)} aria-pressed={done}>
      {done ? "✓ Appris · retirer" : "✓ Marquer comme appris"}
    </button>
  );
}

/** Barre de progression d'un ensemble de concepts. */
export function ProgressFor({ slugs, fam, label = true }: { slugs: string[]; fam?: number; label?: boolean }) {
  const { learned } = useUserState();
  const n = slugs.filter((s) => learned.includes(s)).length;
  const pct = slugs.length ? Math.round((100 * n) / slugs.length) : 0;
  return (
    <div style={{ ["--fc" as string]: fam ? `var(--c${fam})` : undefined }}>
      {label && <div style={{ fontSize: 14.5, marginBottom: 6 }}><b>{n}</b> / {slugs.length} appris · {pct} %</div>}
      <div className="pbar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Progression"><span style={{ width: `${pct}%` }} /></div>
    </div>
  );
}
