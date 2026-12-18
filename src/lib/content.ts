import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Concept, ConceptLite, ConceptMeta, Famille, FamilleLite } from "./types";
import { typoDeep, typoFr } from "./typo";

const CONTENT = path.join(process.cwd(), "content");

/** Adresses réservées : aucune famille ne peut porter ces noms. */
export const RESERVED = ["domaine", "parcours", "glossaire", "progression", "guide-de-lecture", "a-propos", "avertissement", "recherche.json", "sitemap.xml", "robots.txt"];

/** Ordre d'apprentissage conseillé des familles (validé en Phase 2). */
export const LEARN_ORDER = [
  "fondations", "microeconomie", "macroeconomie", "monnaie-et-taux", "marches-et-instruments",
  "risque-et-portefeuille", "finance-comportementale", "analyse-technique", "geopolitique",
  "matieres-premieres", "donnees-et-actualite", "histoire-et-cadre",
];

let _tax: { familles: Famille[] } | null = null;
export function getTaxonomy() {
  if (!_tax) _tax = typoDeep(JSON.parse(fs.readFileSync(path.join(CONTENT, "taxonomy.json"), "utf8")));
  return _tax!;
}
export const getFamilles = () => getTaxonomy().familles;
export const getFamille = (slug: string) => getFamilles().find((f) => f.slug === slug);
export const getFamilleN = (n: number) => getFamilles().find((f) => f.n === n)!;

let _all: Concept[] | null = null;
function loadAll(): Concept[] {
  if (_all) return _all;
  const out: Concept[] = [];
  for (const fam of getFamilles()) {
    const dir = path.join(CONTENT, "concepts", fam.slug);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir).filter((x) => x.endsWith(".md"))) {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const { data, content } = matter(raw);
      out.push({
        slug: file.replace(/\.md$/, ""),
        titre: typoFr(String(data.titre)),
        famille: fam.slug,
        familleN: fam.n,
        sousBranche: String(data.sousBranche),
        ordre: Number(data.ordre ?? 99),
        nature: data.nature,
        niveau: data.niveau,
        essentiel: Boolean(data.essentiel),
        resume: typoFr(String(data.resume ?? "")),
        prerequis: (data.prerequis ?? []) as string[],
        lies: (data.lies ?? []) as string[],
        statut: data.statut === "redige" ? "redige" : "a-rediger",
        emoji: data.emoji ? String(data.emoji) : undefined,
        anglais: data.anglais ? String(data.anglais) : undefined,
        body: content.trim(),
      });
    }
  }
  const famIdx = (c: Concept) => c.familleN;
  const subIdx = (c: Concept) => getFamilleN(c.familleN).sousBranches.findIndex((s) => s.slug === c.sousBranche);
  out.sort((a, b) => famIdx(a) - famIdx(b) || subIdx(a) - subIdx(b) || a.ordre - b.ordre);
  _all = out;
  return out;
}

export const getAllConcepts = (): ConceptMeta[] => loadAll();
export const getConcept = (slug: string) => loadAll().find((c) => c.slug === slug);
export const getConceptsOfSub = (famille: string, sub: string) => loadAll().filter((c) => c.famille === famille && c.sousBranche === sub);
export const getConceptsOfFamille = (famille: string) => loadAll().filter((c) => c.famille === famille);
export const conceptHref = (c: Pick<ConceptMeta, "famille" | "slug">) => `/${c.famille}/${c.slug}`;

export function toLite(c: ConceptMeta): ConceptLite {
  return { s: c.slug, t: c.titre, f: c.familleN, b: c.sousBranche, o: c.ordre, n: c.nature, l: c.niveau, e: c.essentiel, r: c.resume, p: c.prerequis, w: c.statut === "redige" };
}
export function famillesLite(): FamilleLite[] {
  return getFamilles().map((f) => ({ n: f.n, slug: f.slug, nom: f.nom, court: f.court, intro: f.intro, subs: f.sousBranches.map((s) => ({ slug: s.slug, nom: s.nom })) }));
}

/** Concepts qui ont ce concept comme prérequis. */
export const getDependants = (slug: string) => loadAll().filter((c) => c.prerequis.includes(slug));

export function readContentFile(rel: string) {
  const file = path.join(CONTENT, rel);
  return fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
}
export function readJson<T>(rel: string): T {
  return typoDeep(JSON.parse(fs.readFileSync(path.join(CONTENT, rel), "utf8")) as T);
}

/** Familles à connaître avant d'aborder une famille (prérequis entre familles, validés en Phase 2). */
export const FAMILY_PREREQS: Record<string, string[]> = {
  fondations: [],
  microeconomie: ["fondations"],
  macroeconomie: ["fondations", "microeconomie"],
  "monnaie-et-taux": ["macroeconomie"],
  "marches-et-instruments": ["fondations", "monnaie-et-taux"],
  geopolitique: ["macroeconomie"],
  "matieres-premieres": ["marches-et-instruments", "geopolitique"],
  "analyse-technique": ["fondations", "marches-et-instruments"],
  "finance-comportementale": [],
  "risque-et-portefeuille": ["fondations"],
  "donnees-et-actualite": ["macroeconomie", "monnaie-et-taux"],
  "histoire-et-cadre": ["macroeconomie", "monnaie-et-taux"],
};

export const subIndex = (c: ConceptMeta) => getFamilleN(c.familleN).sousBranches.findIndex((s) => s.slug === c.sousBranche);
