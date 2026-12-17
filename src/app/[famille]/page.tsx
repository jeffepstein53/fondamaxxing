import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Crumbs } from "@/components/Chrome";
import { ConceptList } from "@/components/ConceptRow";
import { FamNum } from "@/components/marks";
import { ProgressFor } from "@/components/client-marks";
import { FAMILY_PREREQS, getConceptsOfFamille, getConceptsOfSub, getFamille, getFamilles } from "@/lib/content";
import { NIVEAUX, type Niveau } from "@/lib/types";

export const dynamicParams = false;
export function generateStaticParams() {
  return getFamilles().map((f) => ({ famille: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ famille: string }> }): Promise<Metadata> {
  const f = getFamille((await params).famille);
  if (!f) return {};
  return { title: `${f.nom} : toutes les notions, du débutant à l'expert`, description: f.intro, alternates: { canonical: `/${f.slug}` } };
}

export default async function FamillePage({ params }: { params: Promise<{ famille: string }> }) {
  const f = getFamille((await params).famille);
  if (!f) notFound();
  const all = getConceptsOfFamille(f.slug);
  const prereqs = FAMILY_PREREQS[f.slug].map((s) => getFamille(s)!);
  const byLevel = (l: Niveau) => all.filter((c) => c.niveau === l).length;
  return (
    <main className="page" style={{ ["--fc" as string]: `var(--c${f.n})` }}>
      <Crumbs items={[{ label: f.nom }]} />
      <header className="fam-banner">
        <div className="chips"><span className="chip"><FamNum n={f.n} />Famille {f.n} sur 12</span></div>
        <h1 className="page-title">{f.nom}</h1>
        <p className="lead">{f.intro}</p>
        <div className="stats">
          <span><b>{all.length}</b> concepts</span>
          <span><b>{all.filter((c) => c.essentiel).length}</b> essentiels <span className="star">★</span></span>
          <span><b>{f.sousBranches.length}</b> sous-branches</span>
          {(Object.keys(NIVEAUX) as Niveau[]).map((l) => (
            <span key={l}><span className="lvl" style={{ background: `var(--lv${NIVEAUX[l].lettre})`, display: "inline-grid", verticalAlign: "-4px" }}>{NIVEAUX[l].lettre}</span> <b>{byLevel(l)}</b> {NIVEAUX[l].label.toLowerCase()}</span>
          ))}
        </div>
        <div style={{ maxWidth: 520, marginTop: 16 }}><ProgressFor slugs={all.map((c) => c.slug)} fam={f.n} /></div>
        <div className="actions" style={{ marginTop: 16 }}>
          <a className="btn" href={`/?famille=${f.slug}`}>Voir la branche sur la carte</a>
          <a className="btn ghost" href="/parcours">Parcours conseillé</a>
        </div>
      </header>

      <section className="section">
        <h2>Avant de commencer</h2>
        {prereqs.length ? (
          <p>Pour profiter pleinement de cette famille, mieux vaut avoir parcouru les notions débutantes de :{" "}
            {prereqs.map((p, i) => (<span key={p.slug}>{i > 0 && ", "}<a href={`/${p.slug}`}><FamNum n={p.n} /> {p.nom}</a></span>))}.
          </p>
        ) : <p>Aucun prérequis : tu peux commencer cette famille dès maintenant.</p>}
      </section>

      <section className="section">
        <h2>Ordre d&apos;apprentissage conseillé</h2>
        <p className="muted">Suis les sous-branches dans l&apos;ordre. Dans chacune, les concepts sont rangés du plus simple au plus avancé ; les concepts essentiels ★ sont ceux à ne jamais sauter.</p>
        {f.sousBranches.map((s, i) => {
          const items = getConceptsOfSub(f.slug, s.slug);
          return (
            <div key={s.slug}>
              <div className="subhead">
                <h3>{f.n}.{i + 1} {s.nom}</h3>
                <a href={`/${f.slug}/${s.slug}`}>Page de la sous-branche →</a>
              </div>
              <ConceptList items={items} />
            </div>
          );
        })}
      </section>
    </main>
  );
}
