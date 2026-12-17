"use client";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { ConceptLite, FamilleLite, Niveau } from "@/lib/types";
import { NATURES, NIVEAUX } from "@/lib/types";
import { setState, toggleLearned, useUserState } from "@/lib/store";
import { halfH, halfW, shapeGeom } from "@/lib/shapes";
import { ShapeEl, ShapeIcon, FamNum, LevelChip, EssChip } from "../marks";
import { Legend } from "../Legend";
import { bbox, CENTER_H, CENTER_W, computeLayout, S, subKey, type LEdge, type LNode } from "./layout";

type Sel = { kind: "center" } | { kind: "fam"; n: number } | { kind: "sub"; key: string } | { kind: "concept"; slug: string } | null;
type VB = { x: number; y: number; w: number; h: number };

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const LEVEL_OPTS: { id: "all" | Niveau; label: string }[] = [
  { id: "all", label: "Tous" }, { id: "debutant", label: "Débutant" }, { id: "intermediaire", label: "Interm." }, { id: "expert", label: "Expert" },
];

export default function MindMap({ familles, concepts }: { familles: FamilleLite[]; concepts: ConceptLite[] }) {
  const st = useUserState();
  const svgRef = useRef<SVGSVGElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 1200, h: 800 });
  const [vb, setVb] = useState<VB | null>(null);
  const [sel, setSel] = useState<Sel>(null);
  const [q, setQ] = useState("");
  const [theme, setTheme] = useState("atlas");
  const [fontKey, setFontKey] = useState(0);
  const [showPre, setShowPre] = useState(false);
  const pendingAnchor = useRef<{ id: string; x: number; y: number } | null>(null);
  const pendingFocus = useRef<string | null>(null);
  const didInit = useRef(false);

  /* ---------- Données ---------- */
  const bySub = useMemo(() => {
    const m = new Map<string, ConceptLite[]>();
    for (const c of concepts) { const k = subKey(c.f, c.b); if (!m.has(k)) m.set(k, []); m.get(k)!.push(c); }
    for (const l of m.values()) l.sort((a, b) => a.o - b.o);
    return m;
  }, [concepts]);
  const countFam = useMemo(() => { const m = new Map<number, number>(); concepts.forEach((c) => m.set(c.f, (m.get(c.f) ?? 0) + 1)); return m; }, [concepts]);
  const bySlug = useMemo(() => new Map(concepts.map((c) => [c.s, c])), [concepts]);
  const famByN = useMemo(() => new Map(familles.map((f) => [f.n, f])), [familles]);

  /* ---------- Mesure du texte (polices réelles du thème) ---------- */
  const measure = useMemo(() => {
    const ctx = typeof document !== "undefined" ? document.createElement("canvas").getContext("2d") : null;
    const family = typeof document !== "undefined" ? getComputedStyle(document.body).fontFamily : "sans-serif";
    return (text: string, size: number, weight: number) => {
      if (!ctx) return text.length * size * 0.55;
      ctx.font = `${weight} ${size}px ${family}`;
      return ctx.measureText(text).width;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fontKey]);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "atlas");
    const onTheme = () => { setTheme(document.documentElement.dataset.theme || "atlas"); setFontKey((k) => k + 1); };
    window.addEventListener("fondamaxxing:theme", onTheme);
    document.fonts?.ready.then(() => setFontKey((k) => k + 1));
    return () => window.removeEventListener("fondamaxxing:theme", onTheme);
  }, []);

  /* ---------- Recherche et filtres ---------- */
  const matches = useMemo(() => {
    const t = norm(q.trim());
    if (t.length < 2) return null;
    return new Set(concepts.filter((c) => norm(c.t).includes(t) || norm(c.r).includes(t)).map((c) => c.s));
  }, [q, concepts]);
  const filtering = st.level !== "all" || st.essOnly || !!matches;
  const visible = useCallback((c: ConceptLite) => (st.level === "all" || c.l === st.level) && (!st.essOnly || c.e) && (!matches || matches.has(c.s)), [st.level, st.essOnly, matches]);

  const hidden = useMemo(() => new Set(st.hidden), [st.hidden]);
  const openFam = useMemo(() => {
    const s = new Set(st.openFam);
    if (matches) matches.forEach((slug) => s.add(bySlug.get(slug)!.f));
    return s;
  }, [st.openFam, matches, bySlug]);
  const openSub = useMemo(() => {
    const s = new Set(st.openSub);
    if (matches) matches.forEach((slug) => { const c = bySlug.get(slug)!; s.add(subKey(c.f, c.b)); });
    return s;
  }, [st.openSub, matches, bySlug]);

  /* ---------- Disposition ---------- */
  const layout = useMemo(
    () => computeLayout({ familles, bySub, countFam, openFam, openSub, hidden, measure, oneSide: size.w < 700 }),
    [familles, bySub, countFam, openFam, openSub, hidden, measure, size.w < 700],
  );
  const nodeById = useMemo(() => new Map(layout.nodes.map((n) => [n.id, n])), [layout]);

  /* ---------- Caméra ---------- */
  useLayoutEffect(() => {
    const el = boxRef.current; if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el); setSize({ w: el.clientWidth, h: el.clientHeight });
    return () => ro.disconnect();
  }, []);

  // Zone utile de l'écran (sans la barre d'outils, la légende ouverte et le bas).
  const legendShown = (st.legendOpen ?? size.w > 1000) && size.w > 760;
  const insets = useMemo(() => ({ top: size.w < 760 ? 118 : 70, bottom: size.w < 760 ? 120 : 56, left: size.w < 760 ? 8 : 16, right: legendShown ? 330 : size.w < 760 ? 8 : 64 }), [size.w, legendShown]);
  const fitTo = useCallback((nodes: LNode[], maxScale = 1.1): VB => {
    const b = bbox(nodes);
    const areaW = Math.max(200, size.w - insets.left - insets.right), areaH = Math.max(200, size.h - insets.top - insets.bottom);
    const scale = Math.min(areaW / (b.maxX - b.minX + 40), areaH / (b.maxY - b.minY + 30), maxScale);
    const w = size.w / scale, h = size.h / scale;
    const cx = (b.minX + b.maxX) / 2, cy = (b.minY + b.maxY) / 2;
    return { x: cx - (insets.left + areaW / 2) / scale, y: cy - (insets.top + areaH / 2) / scale, w, h };
  }, [size, insets]);

  const anim = useRef<number | null>(null);
  const animateTo = useCallback((target: VB, ms = 380) => {
    if (anim.current) cancelAnimationFrame(anim.current);
    const from = vbRef.current ?? target;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3);
      setVb({ x: from.x + (target.x - from.x) * e, y: from.y + (target.y - from.y) * e, w: from.w + (target.w - from.w) * e, h: from.h + (target.h - from.h) * e });
      if (k < 1) anim.current = requestAnimationFrame(step);
    };
    anim.current = requestAnimationFrame(step);
  }, []);
  const vbRef = useRef<VB | null>(null);
  useEffect(() => { vbRef.current = vb; }, [vb]);

  // Garde le rapport largeur/hauteur de la vue égal à celui de l'écran.
  useEffect(() => {
    setVb((v) => { if (!v) return v; const h = v.w * (size.h / size.w); return { ...v, y: v.y + (v.h - h) / 2, h }; });
  }, [size]);

  const centerOn = useCallback((id: string, readable = true) => {
    const n = nodeById.get(id); if (!n || !vbRef.current) return;
    const v = vbRef.current;
    const w = readable ? Math.min(v.w, size.w * 1.05) : v.w, scale = size.w / w, h = size.h / scale;
    const dx = n.kind === "concept" ? n.side * (n.w / 2) : 0;
    const areaW = size.w - insets.left - insets.right;
    const areaH = size.h - insets.top - insets.bottom - (size.w < 760 ? size.h * 0.35 : 0); // place pour l'aperçu sur mobile
    animateTo({ x: n.x + dx - (insets.left + areaW / 2) / scale, y: n.y - (insets.top + areaH / 2) / scale, w, h });
  }, [nodeById, size, insets, animateTo]);

  const reveal = useCallback((subset: LNode[], keep: LNode) => {
    const v = vbRef.current; if (!v) return;
    const b = bbox(subset);
    let scale = size.w / v.w;
    const areaW = size.w - insets.left - insets.right, areaH = size.h - insets.top - insets.bottom;
    const need = Math.min(areaW / (b.maxX - b.minX + 40), areaH / (b.maxY - b.minY + 30));
    if (need < scale) scale = Math.max(need, 0.5);
    const w = size.w / scale, h = size.h / scale;
    // Position actuelle de l'élément gardé à l'écran, conservée si possible.
    let x = v.x + (v.w - w) * ((keep.x - v.x) / v.w), y = v.y + (v.h - h) * ((keep.y - v.y) / v.h);
    const ax1 = x + insets.left / scale, ax2 = x + (size.w - insets.right) / scale;
    const ay1 = y + insets.top / scale, ay2 = y + (size.h - insets.bottom) / scale;
    if (b.maxX - b.minX <= ax2 - ax1) { if (b.maxX > ax2) x += b.maxX - ax2; else if (b.minX < ax1) x += b.minX - ax1; }
    else x += (keep.side > 0 ? b.minX - ax1 : b.maxX - ax2);
    if (b.maxY - b.minY <= ay2 - ay1) { if (b.maxY > ay2) y += b.maxY - ay2; else if (b.minY < ay1) y += b.minY - ay1; }
    else y = keep.y - (insets.top + areaH / 2) / scale;
    if (Math.abs(x - v.x) > 1 || Math.abs(y - v.y) > 1 || Math.abs(w - v.w) > 1) animateTo({ x, y, w, h }, 420);
  }, [size, insets, animateTo]);

  // Première vue + paramètres d'adresse (?focus=, ?famille=, ?niveau=)
  useEffect(() => {
    if (didInit.current || size.w < 10) return;
    didInit.current = true;
    const p = new URLSearchParams(window.location.search);
    const niveau = p.get("niveau");
    if (niveau && ["debutant", "intermediaire", "expert"].includes(niveau)) setState({ level: niveau as Niveau });
    const focus = p.get("focus"), famille = p.get("famille");
    setVb(fitTo(layout.nodes));
    if (focus && bySlug.has(focus)) {
      const c = bySlug.get(focus)!;
      setState((s) => ({ hidden: s.hidden.filter((h) => h !== c.f), openFam: [...new Set([...s.openFam, c.f])], openSub: [...new Set([...s.openSub, subKey(c.f, c.b)])] }));
      pendingFocus.current = "c" + focus; setSel({ kind: "concept", slug: focus });
    } else if (famille) {
      const f = familles.find((x) => x.slug === famille);
      if (f) { setState((s) => ({ hidden: s.hidden.filter((h) => h !== f.n), openFam: [...new Set([...s.openFam, f.n])] })); pendingFocus.current = "f" + f.n; setSel({ kind: "fam", n: f.n }); }
    }
  }, [size, layout, fitTo, bySlug, familles]);

  // Après chaque nouvelle disposition : garder l'élément cliqué à la même place, ou centrer la cible.
  useLayoutEffect(() => {
    const a = pendingAnchor.current;
    if (a) {
      pendingAnchor.current = null;
      const n = nodeById.get(a.id);
      const v0 = vbRef.current;
      if (n && v0) {
        const v1 = { ...v0, x: v0.x + (n.x - a.x), y: v0.y + (n.y - a.y) };
        setVb(v1); vbRef.current = v1;
        // Montrer ce qui vient d'être déplié (panoramique, et dézoom si nécessaire).
        const subset = layout.nodes.filter((m) =>
          m.id === n.id ||
          (n.kind === "fam" && n.open && m.fam === n.fam && (m.kind === "sub" || m.kind === "concept")) ||
          (n.kind === "sub" && n.open && m.kind === "concept" && m.fam === n.fam && m.sub === n.sub));
        if (subset.length > 1) requestAnimationFrame(() => reveal(subset, n));
      }
    }
    if (pendingFocus.current && nodeById.has(pendingFocus.current)) {
      const id = pendingFocus.current; pendingFocus.current = null;
      requestAnimationFrame(() => centerOn(id));
    }
  }, [layout, nodeById, centerOn, reveal]);

  /* ---------- Actions ---------- */
  const anchor = (id: string) => { const n = nodeById.get(id); if (n) pendingAnchor.current = { id, x: n.x, y: n.y }; };
  const toggleFam = (n: number) => {
    anchor("f" + n);
    setState((s) => ({ openFam: s.openFam.includes(n) ? s.openFam.filter((x) => x !== n) : [...s.openFam, n] }));
  };
  const toggleSub = (key: string) => {
    anchor("s" + key);
    setState((s) => ({ openSub: s.openSub.includes(key) ? s.openSub.filter((x) => x !== key) : [...s.openSub, key] }));
  };
  const openAllSubs = (n: number) => {
    anchor("f" + n);
    const keys = famByN.get(n)!.subs.map((s) => subKey(n, s.slug));
    setState((s) => ({ openFam: [...new Set([...s.openFam, n])], openSub: [...new Set([...s.openSub, ...keys])] }));
  };
  const hideFam = (n: number) => { anchor("f" + n); setState((s) => ({ hidden: [...new Set([...s.hidden, n])] })); setSel({ kind: "fam", n }); };
  const restoreFam = (n: number) => { anchor("f" + n); setState((s) => ({ hidden: s.hidden.filter((x) => x !== n) })); };
  const goToConcept = (slug: string) => {
    const c = bySlug.get(slug); if (!c) return;
    setState((s) => ({ hidden: s.hidden.filter((h) => h !== c.f), openFam: [...new Set([...s.openFam, c.f])], openSub: [...new Set([...s.openSub, subKey(c.f, c.b)])] }));
    pendingFocus.current = "c" + slug; setSel({ kind: "concept", slug });
    if (nodeById.has("c" + slug)) { pendingFocus.current = null; centerOn("c" + slug); }
  };
  const collapseAll = () => { setState({ openFam: [], openSub: [] }); setSel(null); setTimeout(() => setVb(null), 0); };
  const expandAll = () => {
    setState({ hidden: [], openFam: familles.map((f) => f.n), openSub: familles.flatMap((f) => f.subs.map((s) => subKey(f.n, s.slug))) });
    setTimeout(() => setVb(null), 0);
  };
  const wasOneSide = useRef(size.w < 700);
  useEffect(() => { const o = size.w < 700; if (o !== wasOneSide.current) { wasOneSide.current = o; if (didInit.current) setVb(null); } }, [size.w]);
  // Recadrage automatique quand la vue est réinitialisée
  useEffect(() => { if (!vb && didInit.current) setVb(fitTo(layout.nodes)); }, [vb, layout, fitTo]);

  const activate = (n: LNode) => {
    if (n.kind === "center") setSel({ kind: "center" });
    else if (n.kind === "fam") { if (!n.ghost) toggleFam(n.fam); setSel({ kind: "fam", n: n.fam }); }
    else if (n.kind === "sub") { const k = subKey(n.fam, n.sub!); toggleSub(k); setSel({ kind: "sub", key: k }); }
    else setSel({ kind: "concept", slug: n.c!.s });
  };

  /* ---------- Déplacement, zoom, pincement ---------- */
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const drag = useRef<{ x: number; y: number; vb: VB; moved: boolean; dist?: number } | null>(null);
  const zoomAt = useCallback((factor: number, sx: number, sy: number) => {
    setVb((v) => {
      if (!v) return v;
      const minW = size.w / 2.2, maxW = Math.max(size.w * 14, 2000);
      const w = Math.min(Math.max(v.w * factor, minW), maxW), k = w / v.w;
      const px = v.x + (sx / size.w) * v.w, py = v.y + (sy / size.h) * v.h;
      return { x: px - (px - v.x) * k, y: py - (py - v.y) * k, w, h: v.h * k };
    });
  }, [size]);
  useEffect(() => {
    const el = svgRef.current; if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (anim.current) cancelAnimationFrame(anim.current);
      const r = el.getBoundingClientRect();
      zoomAt(Math.exp(e.deltaY * (e.ctrlKey ? 0.01 : 0.0015)), e.clientX - r.left, e.clientY - r.top);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt]);
  const onPointerDown = (e: React.PointerEvent) => {
    if (anim.current) cancelAnimationFrame(anim.current);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (vb) drag.current = { x: e.clientX, y: e.clientY, vb, moved: false };
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      drag.current = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, vb: vb!, moved: true, dist: Math.hypot(a.x - b.x, a.y - b.y) };
    }
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId) || !drag.current) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const d = drag.current;
    if (pointers.current.size >= 2 && d.dist) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const r = svgRef.current!.getBoundingClientRect();
      const k = d.dist / dist;
      const w = Math.min(Math.max(d.vb.w * k, size.w / 2.2), Math.max(size.w * 14, 2000)), kk = w / d.vb.w;
      const sx = (a.x + b.x) / 2 - r.left, sy = (a.y + b.y) / 2 - r.top;
      const px = d.vb.x + (sx / size.w) * d.vb.w, py = d.vb.y + (sy / size.h) * d.vb.h;
      setVb({ x: px - (px - d.vb.x) * kk, y: py - (py - d.vb.y) * kk, w, h: d.vb.h * kk });
      return;
    }
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.moved && Math.abs(dx) + Math.abs(dy) > 5) { d.moved = true; svgRef.current?.classList.add("dragging"); try { svgRef.current?.setPointerCapture(e.pointerId); } catch {} }
    if (d.moved) { const s = d.vb.w / size.w; setVb({ ...d.vb, x: d.vb.x - dx * s, y: d.vb.y - dy * s }); }
  };
  const onPointerUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    svgRef.current?.classList.remove("dragging");
    if (pointers.current.size === 0) setTimeout(() => { drag.current = null; }, 0);
  };
  const wasDrag = () => !!drag.current?.moved;

  const fullscreen = () => {
    const el = boxRef.current; if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen(); else el.requestFullscreen?.();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSel(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* ---------- Rendu ---------- */
  const straight = theme === "marches";
  const edgePath = (e: { x1: number; y1: number; x2: number; y2: number }) => {
    const mx = (e.x1 + e.x2) / 2;
    return straight ? `M${e.x1},${e.y1} H${mx} V${e.y2} H${e.x2}` : `M${e.x1},${e.y1} C${mx},${e.y1} ${mx},${e.y2} ${e.x2},${e.y2}`;
  };
  const selId = sel?.kind === "concept" ? "c" + sel.slug : sel?.kind === "fam" ? "f" + sel.n : sel?.kind === "sub" ? "s" + sel.key : sel?.kind === "center" ? "center" : null;
  const learned = useMemo(() => new Set(st.learned), [st.learned]);

  // Liens de prérequis entre concepts visibles
  const prereqLinks = useMemo(() => {
    const out: { id: string; d: string; hot: boolean; dim: boolean }[] = [];
    for (const n of layout.nodes) {
      if (n.kind !== "concept") continue;
      for (const p of n.c!.p) {
        const a = nodeById.get("c" + p); if (!a) continue;
        const hot = selId === n.id; // seulement « à voir avant » le concept sélectionné
        if (!hot && !showPre) continue;
        const ka = halfH(a.c!.n, S) + 6, kb = halfH(n.c!.n, S) + 10;
        const dirY = Math.sign(n.y - a.y) || 1;
        let d: string;
        if (a.side === n.side && Math.abs(a.x - n.x) < 1) {
          const bulge = a.x - n.side * (60 + Math.min(120, Math.abs(n.y - a.y) * 0.15));
          d = `M${a.x},${a.y + dirY * ka} Q${bulge},${(a.y + n.y) / 2} ${n.x},${n.y - dirY * kb}`;
        } else d = `M${a.x},${a.y} C${(a.x + n.x) / 2},${a.y} ${(a.x + n.x) / 2},${n.y} ${n.x},${n.y}`;
        out.push({ id: p + ">" + n.c!.s, d, hot, dim: filtering && !(visible(a.c!) && visible(n.c!)) });
      }
    }
    return out;
  }, [layout, nodeById, selId, filtering, visible, showPre]);

  // La scène ne dépend pas de la caméra : déplacer la carte ne redessine pas les nœuds.
  const scene = useMemo(() => (
    <>
        {/* Liens de structure */}
        {layout.edges.map((e: LEdge) => {
          const c = e.kind === "concept" ? bySlug.get(e.to.slice(1)) : undefined;
          const dim = !!(c && filtering && !visible(c));
          return (
            <path key={e.id} className="medge" d={edgePath(e)} fill="none"
              style={{ stroke: e.ghost ? "var(--muted)" : `var(--c${e.fam})` }}
              strokeWidth={e.kind === "fam" ? 3.2 : e.kind === "sub" ? 2.2 : 1.5}
              strokeOpacity={e.ghost ? 0.35 : dim ? 0.12 : e.kind === "fam" ? 0.55 : 0.62}
              strokeDasharray={e.ghost ? "3 6" : undefined} />
          );
        })}

        {/* Prérequis */}
        {prereqLinks.map((l) => (
          <path key={l.id} d={l.d} fill="none" className="medge" style={{ stroke: l.hot ? "var(--accent)" : "var(--muted)" }}
            strokeWidth={l.hot ? 2.6 : 2} strokeDasharray="0.1 5.5" strokeLinecap="round" markerEnd="url(#pre-arrow)" opacity={l.dim ? 0.15 : 1} />
        ))}

        {/* Nœuds */}
        {layout.nodes.map((n) => {
          const common = {
            className: `mnode${selId === n.id ? " sel" : ""}`,
            style: { transform: `translate(${n.x}px, ${n.y}px)` },
            tabIndex: 0, role: "button" as const,
            onClick: (e: React.MouseEvent) => { e.stopPropagation(); if (!wasDrag()) activate(n); },
            onDoubleClick: n.kind === "concept" ? () => { window.location.href = `/${famByN.get(n.fam)!.slug}/${n.c!.s}`; } : undefined,
            onKeyDown: (e: React.KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(n); } },
          };
          if (n.kind === "center") {
            return (
              <g key={n.id} {...common} aria-label="Fondamaxxing : présentation du domaine">
                <rect className="ring" x={-n.w / 2 - 6} y={-CENTER_H / 2 - 6} width={n.w + 12} height={CENTER_H + 12} rx={20} fill="none" style={{ stroke: "var(--accent)" }} strokeWidth={2} strokeDasharray="5 4" />
                <rect x={-n.w / 2} y={-CENTER_H / 2} width={n.w} height={CENTER_H} rx={16} style={{ fill: "var(--center)" }} />
                <text y={n.w < CENTER_W ? 7 : 9} textAnchor="middle" fontSize={n.w < CENTER_W ? 20 : 26} fontWeight={700} style={{ fill: "var(--oncenter)", fontFamily: "var(--fh)" }}>Fondamaxxing</text>
              </g>
            );
          }
          if (n.kind === "fam") {
            const tag = n.ghost ? "⊘" : n.open ? "−" : "+" + n.count;
            const bw = measure(tag, 12, 700) + 12;
            const f = famByN.get(n.fam)!;
            return (
              <g key={n.id} {...common} aria-label={`Famille ${n.fam} : ${f.nom}${n.ghost ? ", masquée" : n.open ? ", dépliée" : `, repliée, ${n.count} concepts`}`} aria-expanded={n.ghost ? undefined : n.open}>
                <rect className="ring" x={-n.w / 2 - 6} y={-22} width={n.w + 12} height={44} rx={22} fill="none" style={{ stroke: "var(--accent)" }} strokeWidth={2} strokeDasharray="5 4" />
                {n.ghost ? (
                  <>
                    <rect x={-n.w / 2} y={-16} width={n.w} height={32} rx={16} style={{ fill: "var(--surface)", stroke: "var(--muted)" }} strokeWidth={1.6} strokeDasharray="5 4" />
                    <circle cx={-n.w / 2 + 19} r={11} style={{ fill: `color-mix(in srgb, var(--c${n.fam}) 45%, var(--surface))` }} />
                    <text x={-n.w / 2 + 19} y={4.3} textAnchor="middle" fontSize={12} fontWeight={700} style={{ fill: "var(--text)", fontFamily: "var(--font-inter)" }}>{n.fam}</text>
                    <text x={-n.w / 2 + 38} y={5.3} fontSize={15} fontWeight={600} style={{ fill: "var(--muted)", fontFamily: "var(--ft)" }}>{n.label}</text>
                    <text x={n.w / 2 - 14} y={5} textAnchor="middle" fontSize={14} style={{ fill: "var(--muted)" }}>⊘</text>
                  </>
                ) : (
                  <>
                    <rect x={-n.w / 2} y={-16} width={n.w} height={32} rx={16} style={{ fill: `var(--c${n.fam})` }} />
                    <circle cx={-n.w / 2 + 19} r={11} style={{ fill: "var(--onfam)" }} />
                    <text x={-n.w / 2 + 19} y={4.3} textAnchor="middle" fontSize={12} fontWeight={700} style={{ fill: `var(--c${n.fam})`, fontFamily: "var(--font-inter)" }}>{n.fam}</text>
                    <text x={-n.w / 2 + 38} y={5.3} fontSize={15} fontWeight={700} style={{ fill: "var(--onfam)", fontFamily: "var(--ft)" }}>{n.label}</text>
                    <rect x={n.w / 2 - bw - 6} y={-10} width={bw} height={20} rx={10} style={{ fill: "var(--onfam)" }} opacity={0.92} />
                    <text x={n.w / 2 - bw / 2 - 6} y={4.2} textAnchor="middle" fontSize={12} fontWeight={700} style={{ fill: `var(--c${n.fam})`, fontFamily: "var(--font-inter)" }}>{tag}</text>
                  </>
                )}
              </g>
            );
          }
          if (n.kind === "sub") {
            const tag = n.open ? "−" : "+" + n.count;
            const bw = measure(tag, 11.5, 700) + 10;
            const list = bySub.get(subKey(n.fam, n.sub!)) ?? [];
            const dim = filtering && !list.some(visible);
            return (
              <g key={n.id} {...common} className={common.className + (dim ? " dim" : "")} aria-label={`Sous-branche ${n.label}${n.open ? ", dépliée" : `, repliée, ${n.count} concepts`}`} aria-expanded={n.open}>
                <rect className="ring" x={-n.w / 2 - 5} y={-19} width={n.w + 10} height={38} rx={19} fill="none" style={{ stroke: "var(--accent)" }} strokeWidth={2} strokeDasharray="5 4" />
                <rect x={-n.w / 2} y={-14} width={n.w} height={28} rx={14} style={{ fill: `color-mix(in srgb, var(--c${n.fam}) var(--tintSub), var(--surface))`, stroke: `var(--c${n.fam})` }} strokeWidth={1.6} />
                <text x={-n.w / 2 + 16} y={5} fontSize={14} fontWeight={600} style={{ fill: `var(--c${n.fam})`, fontFamily: "var(--ft)" }}>{n.label}</text>
                <rect x={n.w / 2 - bw - 5} y={-9} width={bw} height={18} rx={9} style={{ fill: `var(--c${n.fam})` }} />
                <text x={n.w / 2 - bw / 2 - 5} y={4} textAnchor="middle" fontSize={11.5} fontWeight={700} style={{ fill: "var(--onfam)", fontFamily: "var(--font-inter)" }}>{tag}</text>
              </g>
            );
          }
          // Concept
          const c = n.c!;
          const isLearned = learned.has(c.s);
          const dim = filtering && !visible(c);
          const hw = halfW(c.n, S), hh = halfH(c.n, S);
          const lx = n.side > 0 ? hw + 14 : -(hw + 14);
          const lvl = NIVEAUX[c.l].lettre;
          const hitX = n.side > 0 ? -hw - 8 : -(hw + 16 + n.w);
          return (
            <g key={n.id} {...common} className={common.className + (dim ? " dim" : "")}
              aria-label={`${c.t}, ${NATURES[c.n].label}, niveau ${NIVEAUX[c.l].label}${c.e ? ", essentiel" : ""}${isLearned ? ", appris" : ""}`}>
              <rect className="hit" x={hitX} y={-20} width={hw * 2 + n.w + 24} height={40} />
              <ShapeEl el={shapeGeom(c.n, 0, 0, S + 10)} className="ring" fill="none" style={{ stroke: "var(--accent)" }} strokeWidth={2} strokeDasharray="4 3" />
              {c.e && <ShapeEl el={shapeGeom(c.n, 0, 0, S + 5)} fill="none" style={{ stroke: "var(--gold)" }} strokeWidth={2.6} />}
              <ShapeEl el={shapeGeom(c.n, 0, 0, S)} style={{ fill: isLearned ? `var(--c${n.fam})` : `color-mix(in srgb, var(--c${n.fam}) var(--tint), var(--surface))`, stroke: `var(--c${n.fam})` }} strokeWidth={2.2} />
              <circle cx={hw + 3} cy={-hh - 1} r={8.5} style={{ fill: `var(--lv${lvl})`, stroke: "var(--surface)" }} strokeWidth={1.8} />
              <text x={hw + 3} y={-hh + 2.7} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#fff" style={{ fontFamily: "var(--font-inter)" }}>{lvl}</text>
              {c.e && <text x={-hw - 4} y={-hh + 3} textAnchor="middle" fontSize={14} fontWeight={700} style={{ fill: "var(--gold)", stroke: "var(--mapbg)", strokeWidth: 3, paintOrder: "stroke" }}>★</text>}
              {isLearned && (
                <>
                  <circle cx={hw + 3} cy={hh + 1} r={8.5} style={{ fill: "var(--text)", stroke: "var(--surface)" }} strokeWidth={1.8} />
                  <path d={`M${hw - 0.8},${hh + 1.3} l2.6,2.7 l4.8,-5.2`} fill="none" style={{ stroke: "var(--surface)" }} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </>
              )}
              <text x={lx} y={5} textAnchor={n.side > 0 ? "start" : "end"} fontSize={14.5} fontWeight={c.e ? 700 : 500}
                style={{ fill: "var(--text)", fontFamily: "var(--ft)", stroke: "var(--mapbg)", strokeWidth: 4, paintOrder: "stroke" }}>{c.t}</text>
            </g>
          );
        })}
    </>
    // eslint-disable-next-line react-hooks/exhaustive-deps
  ), [layout, prereqLinks, selId, learned, filtering, visible, straight, measure, bySub, bySlug, famByN]);

  const learnedCount = concepts.filter((c) => learned.has(c.s)).length;
  const viewBox = vb ? `${vb.x} ${vb.y} ${vb.w} ${vb.h}` : `-600 -400 1200 800`;
  const legendOpen = st.legendOpen ?? size.w > 1000;
  const nothingOpen = st.openFam.length === 0 && !matches;

  return (
    <div className="map-page" ref={boxRef}>
      <svg
        ref={svgRef} className="map-svg" viewBox={viewBox} role="application" aria-label="Carte interactive de Fondamaxxing"
        onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}
        onClick={(e) => { if (e.target === svgRef.current && !wasDrag()) setSel(null); }}
      >
        <defs>
          <marker id="pre-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: "var(--muted)" }} />
          </marker>
        </defs>

        {scene}
      </svg>

      {/* Barre d'outils */}
      <div className="map-toolbar">
        <div className="seg" role="group" aria-label="Filtrer par niveau">
          {LEVEL_OPTS.map((o) => (
            <button key={o.id} aria-pressed={st.level === o.id} onClick={() => setState({ level: o.id })} title={o.id === "all" ? "Tous les niveaux" : NIVEAUX[o.id as Niveau].label}>
              {o.id !== "all" && <span className="lvl" style={{ background: `var(--lv${NIVEAUX[o.id as Niveau].lettre})` }}>{NIVEAUX[o.id as Niveau].lettre}</span>}
              <span className={o.id === "all" ? undefined : "txt"}>{o.label}</span>
            </button>
          ))}
        </div>
        <button className="tbtn" aria-pressed={st.essOnly} onClick={() => setState({ essOnly: !st.essOnly })} title="Afficher en priorité les concepts essentiels">
          <span className="star">★</span><span className="txt">Essentiels</span>
        </button>
        <input className="map-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="🔍 Chercher sur la carte…" aria-label="Chercher sur la carte"
          onKeyDown={(e) => { if (e.key === "Enter" && matches?.size) goToConcept([...matches][0]); }} />
        {matches && <span className="tbtn" aria-live="polite">{matches.size} résultat{matches.size > 1 ? "s" : ""}</span>}
        <button className="tbtn" aria-pressed={showPre} onClick={() => setShowPre((v) => !v)} title="Afficher tous les liens de prérequis (sinon, seulement ceux du concept sélectionné)">
          <span aria-hidden="true">┄▸</span><span className="txt">Prérequis</span>
        </button>
        <button className="tbtn" onClick={collapseAll} title="Replier toutes les branches"><span aria-hidden="true">⊖</span><span className="txt">Tout replier</span></button>
        <button className="tbtn" onClick={expandAll} title="Déplier toutes les branches"><span aria-hidden="true">⊕</span><span className="txt">Tout déplier</span></button>
        {st.hidden.length > 0 && (
          <button className="tbtn" onClick={() => setState({ hidden: [] })}>👁 {st.hidden.length} masquée{st.hidden.length > 1 ? "s" : ""} · Restaurer</button>
        )}
        <span className="map-spacer" />
        <a className="map-progress" href="/progression">
          Appris : <b>{learnedCount}</b> / {concepts.length}
          <div className="pbar"><span style={{ width: `${(100 * learnedCount) / concepts.length}%` }} /></div>
        </a>
      </div>

      {nothingOpen && !sel && (
        <div className="map-tip">👆 Clique sur une famille pour voir ses branches. Tu débutes ? Commence par <button onClick={() => { toggleFam(1); setSel({ kind: "fam", n: 1 }); }}>1 · Fondations</button></div>
      )}

      {/* Légende */}
      <aside className={`map-legend${legendOpen ? "" : " closed"}`} aria-label="Légende">
        <div className="lhead">
          <strong>Légende</strong>
          <button onClick={() => setState({ legendOpen: !legendOpen })} aria-expanded={legendOpen}>{legendOpen ? "Masquer ▴" : "▾"}</button>
        </div>
        {legendOpen && <Legend familles={familles} linkFamilies />}
      </aside>

      {/* Zoom */}
      <div className="map-zoom">
        <button onClick={() => zoomAt(1 / 1.3, size.w / 2, size.h / 2)} aria-label="Zoomer" title="Zoomer">+</button>
        <button onClick={() => zoomAt(1.3, size.w / 2, size.h / 2)} aria-label="Dézoomer" title="Dézoomer">−</button>
        <button onClick={() => animateTo(fitTo(layout.nodes))} aria-label="Recentrer" title="Tout voir">⟲</button>
        <button onClick={fullscreen} aria-label="Plein écran" title="Plein écran">⛶</button>
      </div>
      <a className="map-foot" href="/avertissement">⚠ Contenu éducatif<span className="long">, pas un conseil en investissement</span></a>

      {sel && renderPreview(sel)}
    </div>
  );

  /* ---------- Carte d'aperçu ---------- */
  function renderPreview(sel: NonNullable<Sel>) {
    const close = <button className="close" onClick={() => setSel(null)} aria-label="Fermer l'aperçu">×</button>;
    if (sel.kind === "center") {
      return (
        <div className="map-preview" role="dialog" aria-label="Aperçu du domaine">
          {close}
          <h2>Fondamaxxing</h2>
          <p>La carte des fondements de l'analyse des marchés : comprendre pourquoi les prix bougent, du niveau zéro au niveau expert.</p>
          <div className="actions">
            <a className="btn small" href="/domaine">Ouvrir la page du domaine →</a>
            <a className="btn ghost small" href="/parcours">Parcours conseillé</a>
          </div>
        </div>
      );
    }
    if (sel.kind === "fam") {
      const f = famByN.get(sel.n)!;
      const list = concepts.filter((c) => c.f === f.n);
      const nl = list.filter((c) => learned.has(c.s)).length;
      const ghost = hidden.has(f.n);
      return (
        <div className="map-preview" role="dialog" aria-label={`Aperçu de la famille ${f.nom}`}>
          {close}
          <div className="chips"><span className="chip"><FamNum n={f.n} />Famille {f.n}</span></div>
          <h2>{f.nom}</h2>
          <p>{f.intro}</p>
          <p className="pre">{list.length} concepts · {list.filter((c) => c.e).length} essentiels · {f.subs.length} sous-branches · {nl} appris</p>
          <div className="actions">
            {ghost ? (
              <button className="btn small" onClick={() => restoreFam(f.n)}>👁 Restaurer la branche</button>
            ) : (
              <>
                <a className="btn small" href={`/${f.slug}`}>Ouvrir la page →</a>
                <button className="btn ghost small" onClick={() => openAllSubs(f.n)}>Tout déplier</button>
                <button className="btn ghost small" onClick={() => hideFam(f.n)}>Masquer la branche</button>
              </>
            )}
          </div>
        </div>
      );
    }
    if (sel.kind === "sub") {
      const [n, slug] = sel.key.split(":");
      const f = famByN.get(Number(n))!;
      const s = f.subs.find((x) => x.slug === slug)!;
      const list = bySub.get(sel.key) ?? [];
      return (
        <div className="map-preview" role="dialog" aria-label={`Aperçu de la sous-branche ${s.nom}`}>
          {close}
          <div className="chips"><a className="chip" href={`/${f.slug}`}><FamNum n={f.n} />{f.nom}</a></div>
          <h2>{s.nom}</h2>
          <p className="pre">{list.length} concepts · {list.filter((c) => c.e).length} essentiels · {list.filter((c) => learned.has(c.s)).length} appris</p>
          <div className="actions">
            <a className="btn small" href={`/${f.slug}/${s.slug}`}>Ouvrir la sous-branche →</a>
          </div>
        </div>
      );
    }
    const c = bySlug.get(sel.slug);
    if (!c) return null;
    const f = famByN.get(c.f)!;
    const s = f.subs.find((x) => x.slug === c.b)!;
    const isL = learned.has(c.s);
    return (
      <div className="map-preview" role="dialog" aria-label={`Aperçu : ${c.t}`}>
        {close}
        <div className="chips"><a className="chip" href={`/${f.slug}`}><FamNum n={f.n} />{f.nom}</a></div>
        <h2>{c.t}</h2>
        <div className="chips">
          <span className="chip"><ShapeIcon nature={c.n} fam={c.f} size={18} filled={isL} />{NATURES[c.n].label}</span>
          <LevelChip niveau={c.l} />
          {c.e && <EssChip />}
          {isL && <span className="chip done">✓ Appris</span>}
        </div>
        <p>{c.r || <span className="muted">Résumé à venir : cette fiche est en cours de rédaction.</span>}</p>
        {c.p.length > 0 && (
          <p className="pre"><b style={{ color: "var(--text)" }}>┄ À voir avant :</b>{" "}
            {c.p.map((p, i) => <span key={p}>{i > 0 && ", "}<button onClick={() => goToConcept(p)}>{bySlug.get(p)?.t ?? p}</button></span>)}
          </p>
        )}
        {(() => {
          const deps = concepts.filter((x) => x.p.includes(c.s));
          return deps.length ? (
            <p className="pre"><b style={{ color: "var(--text)" }}>Ouvre la voie vers :</b>{" "}
              {deps.slice(0, 6).map((d, i) => <span key={d.s}>{i > 0 && ", "}<button onClick={() => goToConcept(d.s)}>{d.t}</button></span>)}
              {deps.length > 6 && <> et {deps.length - 6} autres</>}
            </p>
          ) : null;
        })()}
        <p className="pre">Sous-branche : <a href={`/${f.slug}/${s.slug}`}>{s.nom}</a></p>
        <div className="actions">
          <a className="btn small" href={`/${f.slug}/${c.s}`}>Ouvrir la fiche →</a>
          <button className="btn ghost small" onClick={() => toggleLearned(c.s)}>{isL ? "Retirer « appris »" : "✓ Marquer appris"}</button>
          <button className="btn ghost small" onClick={() => hideFam(c.f)}>Masquer la branche</button>
        </div>
      </div>
    );
  }
}
