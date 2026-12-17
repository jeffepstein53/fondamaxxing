// Importe l'arborescence validée (docs/phase-2/03-arborescence-complete.md)
// et crée les fichiers de contenu :
//   - content/taxonomy.json            familles et sous-branches
//   - content/concepts/<famille>/<slug>.md   un fichier par concept (métadonnées)
//
// Ne remplace JAMAIS un fichier de concept existant (les fiches rédigées sont protégées).
// Usage : node scripts/import-arborescence.mjs
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SRC = path.join(ROOT, "docs/phase-2/03-arborescence-complete.md");
const OUT = path.join(ROOT, "content");

const NATURE = { "○": "concept", "△": "theorie", "▢": "methode", "⬡": "indicateur", "◇": "piege", "⬭": "evenement", "⬠": "acteur" };
const NIVEAU = { "🟢": "debutant", "🟠": "intermediaire", "🔴": "expert" };
const SHORT = {
  fondations: "Fondations", microeconomie: "Microéconomie", macroeconomie: "Macroéconomie",
  "monnaie-et-taux": "Monnaie et taux", "marches-et-instruments": "Marchés", geopolitique: "Géopolitique",
  "matieres-premieres": "Matières premières", "analyse-technique": "Analyse technique",
  "finance-comportementale": "Finance comportementale", "risque-et-portefeuille": "Risque et portefeuille",
  "donnees-et-actualite": "Données et actualité", "histoire-et-cadre": "Histoire et cadre",
};

const lines = fs.readFileSync(SRC, "utf8").split("\n");
const families = [];
const concepts = [];
let fam = null, sub = null, expectIntro = false;

for (const raw of lines) {
  const line = raw.trimEnd();
  let m;
  if ((m = line.match(/^## (\d+)\. (.+?) · `\/([^`]+)`/))) {
    fam = { n: Number(m[1]), slug: m[3], nom: m[2], court: SHORT[m[3]] ?? m[2], intro: "", sousBranches: [] };
    families.push(fam); sub = null; expectIntro = true; continue;
  }
  if (expectIntro && /^\*[^*].*\*$/.test(line)) {
    fam.intro = line.slice(1, -1).replace(/\*\*/g, ""); expectIntro = false; continue;
  }
  if ((m = line.match(/^### (\d+)\.(\d+) (.+?) · `\/([^`]+)`/))) {
    const slug = m[4].split("/")[1];
    sub = { slug, nom: m[3], ordre: Number(m[2]) };
    fam.sousBranches.push(sub); expectIntro = false; continue;
  }
  if (line.startsWith("## ")) { fam = null; sub = null; continue; }
  if (fam && sub && (m = line.match(/^- (.*?)\*\*(.+?)\*\* · `\/([^`]+)`/))) {
    const marks = m[1];
    const nature = Object.entries(NATURE).find(([k]) => marks.includes(k))?.[1];
    const niveau = Object.entries(NIVEAU).find(([k]) => marks.includes(k))?.[1];
    if (!nature || !niveau) throw new Error("Repères manquants : " + line);
    const [famSlug, slug] = m[3].split("/");
    if (famSlug !== fam.slug) throw new Error("Famille incohérente : " + line);
    concepts.push({
      slug, titre: m[2], famille: fam.slug, sousBranche: sub.slug, nature, niveau,
      essentiel: marks.includes("★"),
      ordre: concepts.filter((c) => c.sousBranche === sub.slug && c.famille === fam.slug).length + 1,
    });
  }
}

// Contrôles
const seen = new Set();
for (const c of concepts) { if (seen.has(c.slug)) throw new Error("Doublon : " + c.slug); seen.add(c.slug); }
for (const f of families) for (const s of f.sousBranches) if (seen.has(s.slug)) throw new Error("Sous-branche = concept : " + s.slug);

fs.mkdirSync(OUT, { recursive: true });
const taxonomy = {
  domaine: { nom: "Fondamaxxing", slug: "domaine" },
  familles: families.map((f) => ({ ...f, sousBranches: f.sousBranches.map(({ slug, nom, ordre }) => ({ slug, nom, ordre })) })),
};
fs.writeFileSync(path.join(OUT, "taxonomy.json"), JSON.stringify(taxonomy, null, 2) + "\n");

let created = 0, kept = 0;
const q = (s) => JSON.stringify(s);
for (const c of concepts) {
  const dir = path.join(OUT, "concepts", c.famille);
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, c.slug + ".md");
  if (fs.existsSync(file)) { kept++; continue; }
  const fm = [
    "---",
    `titre: ${q(c.titre)}`,
    `sousBranche: ${c.sousBranche}`,
    `ordre: ${c.ordre}`,
    `nature: ${c.nature}`,
    `niveau: ${c.niveau}`,
    `essentiel: ${c.essentiel}`,
    `resume: ""`,
    `prerequis: []`,
    `lies: []`,
    `statut: a-rediger`,
    "---",
    "",
  ].join("\n");
  fs.writeFileSync(file, fm);
  created++;
}
console.log(`Familles : ${families.length} · sous-branches : ${families.reduce((a, f) => a + f.sousBranches.length, 0)} · concepts : ${concepts.length}`);
console.log(`Fichiers créés : ${created} · déjà présents (conservés) : ${kept}`);
