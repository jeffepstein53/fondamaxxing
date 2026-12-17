import type { Nature, Niveau } from "@/lib/types";
import { NATURES, NIVEAUX } from "@/lib/types";
import { iconScale, shapeGeom, type ShapeEl } from "@/lib/shapes";

export function ShapeEl({ el, ...rest }: { el: ShapeEl } & React.SVGProps<SVGElement>) {
  const p = rest as React.SVGProps<SVGCircleElement & SVGRectElement & SVGPolygonElement>;
  if (el.tag === "circle") return <circle cx={el.cx} cy={el.cy} r={el.r} {...(p as React.SVGProps<SVGCircleElement>)} />;
  if (el.tag === "rect") return <rect x={el.x} y={el.y} width={el.width} height={el.height} rx={el.rx} {...(p as React.SVGProps<SVGRectElement>)} />;
  return <polygon points={el.points} {...(p as React.SVGProps<SVGPolygonElement>)} />;
}

/** Icône de forme (nature) à la couleur de la famille. */
export function ShapeIcon({ nature, fam, size = 20, filled = false, title }: { nature: Nature; fam?: number; size?: number; filled?: boolean; title?: string }) {
  const color = fam ? `var(--c${fam})` : "var(--text)";
  const c = size / 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden={title ? undefined : true} role={title ? "img" : undefined}>
      {title && <title>{title}</title>}
      <ShapeEl
        el={shapeGeom(nature, c, c, iconScale(nature, size))}
        style={{ fill: filled ? color : `color-mix(in srgb, ${color} var(--tint), var(--surface))`, stroke: color }}
        strokeWidth={1.8}
      />
    </svg>
  );
}

export function LevelBadge({ niveau }: { niveau: Niveau }) {
  const l = NIVEAUX[niveau];
  return <span className="lvl" style={{ background: `var(--lv${l.lettre})` }} aria-hidden="true">{l.lettre}</span>;
}

export function LevelChip({ niveau }: { niveau: Niveau }) {
  return (
    <span className="chip" title={`Niveau : ${NIVEAUX[niveau].label}`}>
      <LevelBadge niveau={niveau} />
      <span className="txt">{NIVEAUX[niveau].label}</span>
    </span>
  );
}

export function NatureChip({ nature, fam, filled }: { nature: Nature; fam: number; filled?: boolean }) {
  return (
    <span className="chip" title={`Nature : ${NATURES[nature].label}`}>
      <ShapeIcon nature={nature} fam={fam} size={18} filled={filled} />
      <span className="txt">{NATURES[nature].label}</span>
    </span>
  );
}

export function EssChip() {
  return (
    <span className="chip gold" title="Concept essentiel">
      <span className="star" aria-hidden="true">★</span>
      <span className="txt">Essentiel</span>
    </span>
  );
}

export function FamNum({ n }: { n: number }) {
  return <span className="fnum" style={{ background: `var(--c${n})` }} aria-hidden="true">{n}</span>;
}

export function FamChip({ n, nom, href }: { n: number; nom: string; href?: string }) {
  const inner = (<><FamNum n={n} /><span>{nom}</span></>);
  return href ? <a className="chip" href={href}>{inner}</a> : <span className="chip">{inner}</span>;
}
