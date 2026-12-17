import type { Nature } from "./types";

/**
 * Géométrie des 7 formes (Phase 3). Renvoie un élément SVG sous forme de
 * description, pour être utilisé à la fois par la carte et par les icônes.
 */
export type ShapeEl =
  | { tag: "circle"; cx: number; cy: number; r: number }
  | { tag: "rect"; x: number; y: number; width: number; height: number; rx: number }
  | { tag: "polygon"; points: string };

const f = (v: number) => Number(v.toFixed(2));

export function shapeGeom(type: Nature, x: number, y: number, s: number): ShapeEl {
  switch (type) {
    case "concept":
      return { tag: "circle", cx: x, cy: y, r: s };
    case "methode":
      return { tag: "rect", x: f(x - s), y: f(y - s), width: f(2 * s), height: f(2 * s), rx: f(s * 0.36) };
    case "evenement":
      return { tag: "rect", x: f(x - s * 1.6), y: f(y - s * 0.82), width: f(s * 3.2), height: f(s * 1.64), rx: f(s * 0.82) };
    case "theorie":
      return { tag: "polygon", points: pts([[x, y - s * 1.25], [x + s * 1.2, y + s * 0.85], [x - s * 1.2, y + s * 0.85]]) };
    case "piege":
      return { tag: "polygon", points: pts([[x, y - s * 1.32], [x + s * 1.2, y], [x, y + s * 1.32], [x - s * 1.2, y]]) };
    case "indicateur": {
      const p: [number, number][] = [];
      for (let k = 0; k < 6; k++) { const a = (Math.PI / 180) * (60 * k); p.push([x + s * 1.13 * Math.cos(a), y + s * 1.13 * Math.sin(a)]); }
      return { tag: "polygon", points: pts(p) };
    }
    case "acteur": {
      const p: [number, number][] = [];
      for (let k = 0; k < 5; k++) { const a = (Math.PI / 180) * (-90 + 72 * k); p.push([x + s * 1.18 * Math.cos(a), y + s * 1.18 * Math.sin(a)]); }
      return { tag: "polygon", points: pts(p) };
    }
  }
}

function pts(p: [number, number][]) {
  return p.map(([a, b]) => `${f(a)},${f(b)}`).join(" ");
}

/** Demi-largeur et demi-hauteur visuelles d'une forme de taille s. */
export function halfW(t: Nature, s: number) {
  return t === "evenement" ? s * 1.6 : t === "indicateur" ? s * 1.13 : t === "piege" || t === "theorie" ? s * 1.2 : t === "acteur" ? s * 1.12 : s;
}
export function halfH(t: Nature, s: number) {
  return t === "piege" ? s * 1.32 : t === "theorie" ? s * 1.25 : t === "evenement" ? s * 0.82 : t === "acteur" ? s * 1.18 : s;
}

/** Taille d'icône adaptée pour que toutes les formes paraissent de même poids. */
export function iconScale(t: Nature, size: number) {
  const s = size / 2 - 2.5;
  return t === "evenement" ? s * 0.6 : t === "piege" || t === "theorie" ? s * 0.78 : s * 0.88;
}
