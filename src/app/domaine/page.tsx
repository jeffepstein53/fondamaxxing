import type { Metadata } from "next";
import { Crumbs } from "@/components/Chrome";
import { FamNum } from "@/components/marks";
import { Toc } from "@/components/Toc";
import { getAllConcepts, getFamilles, readContentFile, readJson } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import matter from "gray-matter";

export const metadata: Metadata = {
  title: "Le domaine : les fondements de l'analyse des marchés",
  description: "Ce que recouvre Fondamaxxing : à quoi ça sert, d'où ça vient, les 12 familles de notions, ce que tu sauras faire à chaque niveau et par où commencer.",
  alternates: { canonical: "/domaine" },
};

type Profil = { slug: string; titre: string; emoji: string; pour: string };
type Entry = { terme: string; anglais?: string; definition: string; fiche?: string; depart?: boolean };

export default async function DomainePage() {
  const { content } = matter(readContentFile("domaine.md"));
  const md = await renderMarkdown(content);
  const fams = getFamilles();
  const concepts = getAllConcepts();
  const profils = readJson<Profil[]>("parcours.json");
  const gloss = readJson<Entry[]>("glossaire.json").filter((e) => e.depart);
  const href = (slug?: string) => { const c = slug ? concepts.find((x) => x.slug === slug) : undefined; return c ? `/${c.famille}/${c.slug}` : undefined; };

  const slots: Record<string, React.ReactNode> = {
    familles: (
      <div className="grid-cards" style={{ margin: "16px 0" }}>
        {fams.map((f) => {
          const n = concepts.filter((c) => c.famille === f.slug).length;
          return (
            <a key={f.slug} href={`/${f.slug}`} className="card" style={{ textDecoration: "none", color: "var(--text)", borderTop: `5px solid var(--c${f.n})` }}>
              <h3 style={{ display: "flex", gap: 8, alignItems: "center" }}><FamNum n={f.n} />{f.nom}</h3>
              <p className="muted" style={{ margin: "4px 0 6px", fontSize: 15.5, lineHeight: 1.5 }}>{f.intro}</p>
              <small className="muted">{n} concepts · {f.sousBranches.length} sous-branches</small>
            </a>
          );
        })}
      </div>
    ),
    parcours: (
      <div className="grid-cards" style={{ margin: "16px 0" }}>
        <a href="/parcours" className="card" style={{ textDecoration: "none", color: "var(--text)" }}><h3>🧭 Parcours général</h3><p className="muted" style={{ margin: 0, fontSize: 15.5 }}>Toutes les notions, du niveau zéro à expert, dans l&apos;ordre des prérequis.</p></a>
        {profils.map((p) => (
          <a key={p.slug} href={`/parcours/${p.slug}`} className="card" style={{ textDecoration: "none", color: "var(--text)" }}><h3>{p.emoji} {p.titre}</h3><p className="muted" style={{ margin: 0, fontSize: 15.5 }}>{p.pour}</p></a>
        ))}
      </div>
    ),
    glossaire: (
      <dl className="gloss" style={{ margin: "16px 0" }}>
        {gloss.map((e) => (
          <div key={e.terme}>
            <dt>{href(e.fiche) ? <a href={href(e.fiche)}>{e.terme}</a> : e.terme}{e.anglais && <i>{e.anglais}</i>}</dt>
            <dd>{e.definition}</dd>
          </div>
        ))}
      </dl>
    ),
  };

  return (
    <main className="page">
      <Crumbs items={[{ label: "Le domaine" }]} />
      <header className="fiche-head">
        <p className="label">La page du domaine</p>
        <h1 className="page-title">Fondamaxxing : les fondements de l&apos;analyse des marchés 🧭</h1>
        <div className="actions"><a className="btn" href="/parcours">Commencer le parcours</a><a className="btn ghost" href="/">Explorer la carte</a></div>
      </header>
      <div className="fiche-layout">
        <Toc items={md.toc} />
        <article className="prose" style={{ maxWidth: 860 }}>
          {md.parts.map((p, i) => ("html" in p ? <div key={i} dangerouslySetInnerHTML={{ __html: p.html }} /> : <div key={i}>{slots[p.slot]}</div>))}
        </article>
      </div>
    </main>
  );
}
