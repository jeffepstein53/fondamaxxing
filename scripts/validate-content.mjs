// Contrôle du contenu, lancé avant chaque construction du site (npm run build).
// Bloque la construction si une fiche est incohérente ou si un lien interne est cassé.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const C = path.join(ROOT, "content");
const errors = [];
const warn = [];
const err = (m) => errors.push(m);

const RESERVED = ["domaine", "parcours", "glossaire", "progression", "guide-de-lecture", "a-propos", "avertissement", "recherche.json", "sitemap.xml", "robots.txt"];
const NATURES = ["concept", "theorie", "methode", "indicateur", "piege", "evenement", "acteur"];
const NIVEAUX = ["debutant", "intermediaire", "expert"];

const tax = JSON.parse(fs.readFileSync(path.join(C, "taxonomy.json"), "utf8"));
const fams = new Map();
for (const f of tax.familles) {
  if (RESERVED.includes(f.slug)) err(`Famille « ${f.slug} » : nom d'adresse réservé`);
  if (fams.has(f.slug)) err(`Famille en double : ${f.slug}`);
  fams.set(f.slug, f);
  const subs = new Set();
  for (const s of f.sousBranches) { if (subs.has(s.slug)) err(`Sous-branche en double dans ${f.slug} : ${s.slug}`); subs.add(s.slug); }
}

const concepts = new Map();
for (const f of tax.familles) {
  const dir = path.join(C, "concepts", f.slug);
  if (!fs.existsSync(dir)) { err(`Dossier manquant : content/concepts/${f.slug}`); continue; }
  for (const file of fs.readdirSync(dir).filter((x) => x.endsWith(".md"))) {
    const slug = file.slice(0, -3);
    const rel = `content/concepts/${f.slug}/${file}`;
    let parsed;
    try { parsed = matter(fs.readFileSync(path.join(dir, file), "utf8")); } catch (e) { err(`${rel} : en-tête illisible (${e.message})`); continue; }
    const d = parsed.data;
    if (concepts.has(slug)) err(`${rel} : adresse déjà utilisée par ${concepts.get(slug).rel}`);
    if (f.sousBranches.some((s) => s.slug === slug)) err(`${rel} : même adresse qu'une sous-branche`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) err(`${rel} : nom de fichier invalide (minuscules, chiffres, tirets)`);
    if (!d.titre) err(`${rel} : titre manquant`);
    if (!f.sousBranches.some((s) => s.slug === d.sousBranche)) err(`${rel} : sous-branche inconnue « ${d.sousBranche} »`);
    if (!NATURES.includes(d.nature)) err(`${rel} : nature invalide « ${d.nature} »`);
    if (!NIVEAUX.includes(d.niveau)) err(`${rel} : niveau invalide « ${d.niveau} »`);
    if (typeof d.essentiel !== "boolean") err(`${rel} : « essentiel » doit valoir true ou false`);
    if (!Array.isArray(d.prerequis ?? [])) err(`${rel} : « prerequis » doit être une liste`);
    if (!Array.isArray(d.lies ?? [])) err(`${rel} : « lies » doit être une liste`);
    if (d.statut === "redige" && parsed.content.trim().length < 200) err(`${rel} : marquée « redige » mais le texte est vide ou très court`);
    concepts.set(slug, { slug, fam: f.slug, rel, d, body: parsed.content });
  }
}

// Prérequis et liens entre fiches
for (const c of concepts.values()) {
  for (const p of c.d.prerequis ?? []) { if (!concepts.has(p)) err(`${c.rel} : prérequis inconnu « ${p} »`); if (p === c.slug) err(`${c.rel} : se cite comme son propre prérequis`); }
  for (const p of c.d.lies ?? []) if (!concepts.has(p)) err(`${c.rel} : concept lié inconnu « ${p} »`);
}
// Prérequis circulaires
const state = new Map();
const visit = (slug, chain) => {
  if (state.get(slug) === 2) return;
  if (state.get(slug) === 1) { err(`Prérequis circulaires : ${[...chain, slug].join(" → ")}`); return; }
  state.set(slug, 1);
  for (const p of concepts.get(slug)?.d.prerequis ?? []) if (concepts.has(p)) visit(p, [...chain, slug]);
  state.set(slug, 2);
};
for (const s of concepts.keys()) visit(s, []);

// Liens internes dans les textes
const profils = JSON.parse(fs.readFileSync(path.join(C, "parcours.json"), "utf8")).map((p) => p.slug);
const routeExists = (href) => {
  const p = href.split("#")[0].split("?")[0].replace(/\/$/, "") || "/";
  if (p === "/" || RESERVED.some((r) => p === "/" + r)) return true;
  const parts = p.slice(1).split("/");
  if (parts[0] === "parcours" && parts.length === 2) return profils.includes(parts[1]);
  const f = fams.get(parts[0]);
  if (!f) return false;
  if (parts.length === 1) return true;
  if (parts.length !== 2) return false;
  return f.sousBranches.some((s) => s.slug === parts[1]) || concepts.get(parts[1])?.fam === f.slug;
};
const checkLinks = (text, where) => {
  for (const m of text.matchAll(/\]\((\/[^)\s]*)\)/g)) if (!routeExists(m[1])) err(`${where} : lien interne cassé ${m[1]}`);
};
for (const c of concepts.values()) checkLinks(c.body, c.rel);
for (const f of ["domaine.md"]) if (fs.existsSync(path.join(C, f))) checkLinks(fs.readFileSync(path.join(C, f), "utf8"), `content/${f}`);

// Glossaire
for (const e of JSON.parse(fs.readFileSync(path.join(C, "glossaire.json"), "utf8"))) {
  if (!e.terme || !e.definition) err(`glossaire.json : entrée incomplète ${JSON.stringify(e).slice(0, 60)}`);
  if (e.fiche && !concepts.has(e.fiche)) err(`glossaire.json : fiche inconnue « ${e.fiche} » (terme « ${e.terme} »)`);
}

const written = [...concepts.values()].filter((c) => c.d.statut === "redige").length;
const withResume = [...concepts.values()].filter((c) => c.d.resume).length;
console.log(`Contenu : ${fams.size} familles · ${concepts.size} concepts · ${written} fiches rédigées · ${withResume} résumés`);
warn.forEach((w) => console.warn("⚠ " + w));
if (errors.length) {
  console.error(`\n✖ ${errors.length} erreur(s) dans le contenu :`);
  errors.forEach((e) => console.error("  - " + e));
  process.exit(1);
}
console.log("✔ Contenu valide : aucune erreur, aucun lien interne cassé.");
