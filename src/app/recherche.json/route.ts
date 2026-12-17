import { getAllConcepts, getFamilles } from "@/lib/content";

export const dynamic = "force-static";

/** Index de recherche (chargé à la première ouverture de la recherche). */
export function GET() {
  const fams = getFamilles();
  const docs = [
    ...fams.map((f) => ({ id: "f:" + f.slug, t: f.nom, r: f.intro, h: `/${f.slug}`, k: "famille", f: f.n, ctx: `Famille ${f.n}` })),
    ...fams.flatMap((f) => f.sousBranches.map((s) => ({ id: `s:${f.slug}/${s.slug}`, t: s.nom, r: "", h: `/${f.slug}/${s.slug}`, k: "sous-branche", f: f.n, ctx: `Sous-branche · ${f.nom}` }))),
    ...getAllConcepts().map((c) => {
      const f = fams.find((x) => x.slug === c.famille)!;
      const s = f.sousBranches.find((x) => x.slug === c.sousBranche)!;
      return { id: "c:" + c.slug, t: c.titre, r: c.resume, h: `/${c.famille}/${c.slug}`, k: "concept", f: f.n, n: c.nature, l: c.niveau, ctx: `${f.nom} › ${s.nom}` };
    }),
    ...[
      ["Le domaine", "/domaine"], ["Parcours conseillé", "/parcours"], ["Glossaire", "/glossaire"], ["Ma progression", "/progression"],
      ["Guide de lecture et légende", "/guide-de-lecture"], ["À propos", "/a-propos"], ["Avertissement", "/avertissement"],
    ].map(([t, h]) => ({ id: "p:" + h, t, r: "", h, k: "page", ctx: "Page" })),
  ];
  return Response.json(docs);
}
