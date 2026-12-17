import type { Metadata } from "next";
import { Crumbs } from "@/components/Chrome";
import { getAllConcepts, readJson } from "@/lib/content";

export const metadata: Metadata = {
  title: "Glossaire de l'analyse des marchés, de A à Z",
  description: "Les termes de l'économie et des marchés expliqués en une phrase simple, avec le terme anglais et un lien vers la fiche complète.",
  alternates: { canonical: "/glossaire" },
};

type Entry = { terme: string; anglais?: string; definition: string; fiche?: string };
const ancre = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const lettre = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/^[«"'(\s]+/, "")[0]?.toUpperCase() ?? "#";

export default function GlossairePage() {
  const concepts = getAllConcepts();
  const manual = readJson<Entry[]>("glossaire.json");
  // Les concepts déjà résumés alimentent aussi le glossaire automatiquement.
  const auto: Entry[] = concepts.filter((c) => c.resume && !manual.some((m) => m.fiche === c.slug)).map((c) => ({ terme: c.titre, anglais: c.anglais, definition: c.resume, fiche: c.slug }));
  const entries = [...manual, ...auto].sort((a, b) => a.terme.localeCompare(b.terme, "fr", { sensitivity: "base" }));
  const href = (slug?: string) => { const c = slug ? concepts.find((x) => x.slug === slug) : undefined; return c ? `/${c.famille}/${c.slug}` : undefined; };
  const letters = [...new Set(entries.map((e) => lettre(e.terme)))];
  return (
    <main className="page narrow">
      <Crumbs items={[{ label: "Glossaire" }]} />
      <h1 className="page-title">Glossaire</h1>
      <p className="lead">Chaque terme en une phrase simple, avec son nom anglais quand on le croise souvent. Le glossaire s&apos;enrichit à chaque lot de fiches.</p>
      <p className="muted">{entries.length} termes pour l&apos;instant. Astuce : <kbd>Ctrl K</kbd> pour chercher dans tout le site.</p>
      <nav className="letters" aria-label="Lettres">{letters.map((l) => <a key={l} href={`#lettre-${l}`}>{l}</a>)}</nav>
      <dl className="gloss">
        {entries.map((e, i) => {
          const l = lettre(e.terme), first = i === 0 || lettre(entries[i - 1].terme) !== l;
          const h = href(e.fiche);
          return (
            <div key={e.terme} id={ancre(e.terme)}>
              {first && <span id={`lettre-${l}`} className="label" style={{ display: "block", marginBottom: 8 }}>{l}</span>}
              <dt>{h ? <a href={h}>{e.terme}</a> : e.terme}{e.anglais && <i>{e.anglais}</i>}</dt>
              <dd>{e.definition}{h && <> <a href={h}>Lire la fiche →</a></>}</dd>
            </div>
          );
        })}
      </dl>
    </main>
  );
}
