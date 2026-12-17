import { hierarchy, tree, type HierarchyPointNode } from "d3-hierarchy";
import type { ConceptLite, FamilleLite } from "@/lib/types";
import { halfW } from "@/lib/shapes";

/**
 * Disposition de la carte : arbre horizontal à deux ailes.
 * Familles 1 à 6 à droite (de haut en bas), 7 à 12 à gauche (de bas en haut),
 * pour lire la carte dans le sens des aiguilles d'une montre.
 * Les étiquettes restent horizontales : la carte reste lisible même entièrement dépliée.
 */
export const S = 14; // taille des formes de concept
const ROW = 40;
const COL_FAM = 300;   // centre des pastilles de famille
const COL_SUB = 500;   // bord intérieur des pastilles de sous-branche
const COL_CON = 850;   // centre des formes de concept
export const CENTER_W = 236, CENTER_H = 60, CENTER_W_SMALL = 176;

export type Kind = "center" | "fam" | "sub" | "concept";
export interface LNode {
  id: string;
  kind: Kind;
  x: number; y: number;
  side: 1 | -1;
  fam: number;
  sub?: string;
  label: string;
  w: number; // largeur de la pastille (fam, sub) ou du libellé (concept)
  count?: number; // concepts cachés (+N)
  open?: boolean;
  ghost?: boolean;
  c?: ConceptLite;
}
export interface LEdge { id: string; kind: "fam" | "sub" | "concept"; x1: number; y1: number; x2: number; y2: number; fam: number; dim?: boolean; ghost?: boolean; to: string }

type Datum = { id: string; kind: Kind | "root"; children?: Datum[] };

export interface LayoutInput {
  familles: FamilleLite[];
  bySub: Map<string, ConceptLite[]>; // clé "n:slug"
  countFam: Map<number, number>;
  openFam: Set<number>;
  openSub: Set<string>;
  hidden: Set<number>;
  measure: (text: string, size: number, weight: number) => number;
  oneSide?: boolean; // téléphone : toutes les familles dans une seule colonne
}

export const subKey = (n: number, slug: string) => `${n}:${slug}`;

export function famPillWidth(label: string, tag: string, ghost: boolean, measure: LayoutInput["measure"]) {
  return 38 + measure(label, 15, ghost ? 600 : 700) + 12 + (ghost ? 22 : measure(tag, 12, 700) + 22);
}
export function subPillWidth(label: string, tag: string, measure: LayoutInput["measure"]) {
  return 16 + measure(label, 14, 600) + 10 + measure(tag, 11.5, 700) + 18;
}

export function computeLayout(inp: LayoutInput) {
  const { familles, bySub, openFam, openSub, hidden, measure } = inp;
  const nodes: LNode[] = [];
  const edges: LEdge[] = [];
  const centerW = inp.oneSide ? CENTER_W_SMALL : CENTER_W;
  const COL_F = inp.oneSide ? 250 : COL_FAM;
  nodes.push({ id: "center", kind: "center", x: 0, y: 0, side: 1, fam: 0, label: "Fondamaxxing", w: centerW });

  const sides: { side: 1 | -1; fams: FamilleLite[] }[] = inp.oneSide
    ? [{ side: 1, fams: familles }]
    : [
        { side: 1, fams: familles.filter((f) => f.n <= 6) },
        { side: -1, fams: familles.filter((f) => f.n > 6).reverse() },
      ];

  for (const { side, fams } of sides) {
    const data: Datum = {
      id: "root" + side, kind: "root",
      children: fams.map((f) => ({
        id: "f" + f.n, kind: "fam",
        children: !hidden.has(f.n) && openFam.has(f.n)
          ? f.subs.map((s) => ({
              id: "s" + subKey(f.n, s.slug), kind: "sub",
              children: openSub.has(subKey(f.n, s.slug)) ? (bySub.get(subKey(f.n, s.slug)) ?? []).map((c) => ({ id: "c" + c.s, kind: "concept" as Kind })) : [],
            }))
          : [],
      })),
    };
    const root = hierarchy<Datum>(data);
    tree<Datum>()
      .nodeSize([ROW, 1])
      .separation((a, b) => {
        if (a.depth === 1 && b.depth === 1) return 1.45;
        if (a.parent === b.parent) return a.depth === 3 ? 1 : 1.12;
        return a.depth === 3 ? 1.6 : 1.5;
      })(root);

    const byId = new Map<string, LNode>();
    (root.descendants() as HierarchyPointNode<Datum>[]).forEach((d) => {
      if (d.depth === 0) return;
      const y = d.x;
      const id = d.data.id;
      if (d.depth === 1) {
        const n = Number(id.slice(1));
        const f = familles.find((q) => q.n === n)!;
        const ghost = hidden.has(n), open = openFam.has(n) && !ghost;
        const tag = open ? "−" : "+" + (inp.countFam.get(n) ?? 0);
        const w = famPillWidth(f.court, tag, ghost, measure);
        const node: LNode = { id, kind: "fam", x: side * COL_F, y, side, fam: n, label: f.court, w, count: inp.countFam.get(n), open, ghost };
        nodes.push(node); byId.set(id, node);
        edges.push({ id: "e" + id, kind: "fam", x1: side * centerW / 2, y1: 0, x2: node.x - side * w / 2, y2: y, fam: n, ghost, to: id });
      } else if (d.depth === 2) {
        const [n, slug] = id.slice(1).split(":");
        const f = familles.find((q) => q.n === Number(n))!;
        const s = f.subs.find((q) => q.slug === slug)!;
        const list = bySub.get(subKey(f.n, slug)) ?? [];
        const open = openSub.has(subKey(f.n, slug));
        const tag = open ? "−" : "+" + list.length;
        const w = subPillWidth(s.nom, tag, measure);
        const node: LNode = { id, kind: "sub", x: side * (COL_SUB + w / 2), y, side, fam: f.n, sub: slug, label: s.nom, w, count: list.length, open };
        nodes.push(node); byId.set(id, node);
        const parent = byId.get(d.parent!.data.id)!;
        edges.push({ id: "e" + id, kind: "sub", x1: parent.x + side * parent.w / 2, y1: parent.y, x2: side * COL_SUB, y2: y, fam: f.n, to: id });
      } else if (d.depth === 3) {
        const parent = byId.get(d.parent!.data.id)!;
        const c = (bySub.get(subKey(parent.fam, parent.sub!)) ?? []).find((q) => "c" + q.s === id)!;
        const w = measure(c.t, 14.5, c.e ? 700 : 500);
        const node: LNode = { id, kind: "concept", x: side * COL_CON, y, side, fam: parent.fam, sub: parent.sub, label: c.t, w, c };
        nodes.push(node);
        edges.push({ id: "e" + id, kind: "concept", x1: parent.x + side * parent.w / 2, y1: parent.y, x2: node.x - side * (halfW(c.n, S) + 2), y2: y, fam: parent.fam, to: id });
      }
    });
  }
  return { nodes, edges, centerW };
}

/** Rectangle englobant d'un ensemble de nœuds (pour le cadrage). */
export function bbox(nodes: LNode[]) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const n of nodes) {
    let x1: number, x2: number;
    const h = n.kind === "concept" ? 34 : n.kind === "center" ? CENTER_H : 32;
    if (n.kind === "concept") {
      const hw = halfW(n.c!.n, S) + 14;
      x1 = n.side > 0 ? n.x - hw : n.x - hw - n.w - 14;
      x2 = n.side > 0 ? n.x + hw + n.w + 14 : n.x + hw;
    } else { x1 = n.x - n.w / 2; x2 = n.x + n.w / 2; }
    minX = Math.min(minX, x1); maxX = Math.max(maxX, x2);
    minY = Math.min(minY, n.y - h / 2 - 6); maxY = Math.max(maxY, n.y + h / 2 + 6);
  }
  return { minX, minY, maxX, maxY };
}
