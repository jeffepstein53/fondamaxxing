import type { ConceptMeta, Niveau } from "./types";
import { NIVEAUX } from "./types";
import { LEARN_ORDER } from "./content";

export interface Etape { c: ConceptMeta; palier: 0 | 1 | 2 | 3 }

export const PALIERS = [
  { n: 0, titre: "Palier 0 · Niveau zéro", texte: "Les bases indispensables, sans aucun prérequis. Commence ici si tu pars de rien." },
  { n: 1, titre: "Palier 1 · Débutant", texte: "Comprendre comment fonctionnent l'économie, la monnaie et les marchés." },
  { n: 2, titre: "Palier 2 · Intermédiaire", texte: "Pratiquer : lire l'actualité, analyser, appliquer des méthodes, gérer le risque." },
  { n: 3, titre: "Palier 3 · Expert", texte: "Les nuances, les modèles avancés et les débats que maîtrisent les professionnels." },
] as const;

/**
 * Ordonne les concepts du novice à l'expert en respectant les prérequis :
 * - palier = niveau du concept, relevé si un prérequis est d'un palier supérieur ;
 * - à l'intérieur d'un palier : tri topologique, puis ordre des familles, des sous-branches et des concepts.
 */
export function ordonner(concepts: ConceptMeta[], subOrder: (c: ConceptMeta) => number): Etape[] {
  const bySlug = new Map(concepts.map((c) => [c.slug, c]));
  const palierOf = new Map<string, number>();
  const base = (c: ConceptMeta) => (c.famille === "fondations" && c.niveau === "debutant" ? 0 : NIVEAUX[c.niveau as Niveau].rang);
  const visiting = new Set<string>();
  const palier = (c: ConceptMeta): number => {
    if (palierOf.has(c.slug)) return palierOf.get(c.slug)!;
    if (visiting.has(c.slug)) return base(c);
    visiting.add(c.slug);
    let p = base(c);
    for (const s of c.prerequis) { const q = bySlug.get(s); if (q) p = Math.max(p, palier(q)); }
    visiting.delete(c.slug);
    palierOf.set(c.slug, p);
    return p;
  };
  concepts.forEach(palier);

  const key = (c: ConceptMeta) => [palierOf.get(c.slug)!, LEARN_ORDER.indexOf(c.famille), subOrder(c), c.ordre];
  const cmp = (a: ConceptMeta, b: ConceptMeta) => { const ka = key(a), kb = key(b); for (let i = 0; i < ka.length; i++) if (ka[i] !== kb[i]) return ka[i] - kb[i]; return 0; };

  // Tri topologique stable : on place un concept dès que ses prérequis présents sont placés.
  const sorted = [...concepts].sort(cmp);
  const placed = new Set<string>();
  const out: Etape[] = [];
  const pending = [...sorted];
  while (pending.length) {
    const i = pending.findIndex((c) => c.prerequis.every((p) => !bySlug.has(p) || placed.has(p)));
    const c = pending.splice(i === -1 ? 0 : i, 1)[0];
    placed.add(c.slug);
    out.push({ c, palier: palierOf.get(c.slug) as 0 | 1 | 2 | 3 });
  }
  return out;
}

/** Ajoute récursivement les prérequis manquants à une sélection de concepts. */
export function avecPrerequis(selection: ConceptMeta[], tous: ConceptMeta[]): ConceptMeta[] {
  const bySlug = new Map(tous.map((c) => [c.slug, c]));
  const set = new Map(selection.map((c) => [c.slug, c]));
  const stack = [...selection];
  while (stack.length) {
    const c = stack.pop()!;
    for (const s of c.prerequis) { const q = bySlug.get(s); if (q && !set.has(s)) { set.set(s, q); stack.push(q); } }
  }
  return [...set.values()];
}
