import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Crumbs } from "@/components/Chrome";
import { ConceptList, ConceptRow } from "@/components/ConceptRow";
import { EssChip, FamChip, FamNum, LevelChip, NatureChip } from "@/components/marks";
import { LearnButton, LearnedChip, ProgressFor } from "@/components/client-marks";
import { Toc } from "@/components/Toc";
import { getConcept, getConceptsOfSub, getDependants, getFamille, getFamilles, getConceptsOfFamille } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { parcoursGeneral } from "@/lib/parcours-general";
import { NATURES, NIVEAUX, type ConceptMeta } from "@/lib/types";

type P = { params: Promise<{ famille: string; slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return getFamilles().flatMap((f) => [
    ...f.sousBranches.map((s) => ({ famille: f.slug, slug: s.slug })),
    ...getConceptsOfFamille(f.slug).map((c) => ({ famille: f.slug, slug: c.slug })),
  ]);
}

function resolve(famille: string, slug: string) {
  const f = getFamille(famille);
  if (!f) return null;
  const sub = f.sousBranches.find((s) => s.slug === slug);
  if (sub) return { kind: "sub" as const, f, sub };
  const c = getConcept(slug);
  if (c && c.famille === f.slug) return { kind: "concept" as const, f, c, sub: f.sousBranches.find((s) => s.slug === c.sousBranche)! };
  return null;
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { famille, slug } = await params;
  const r = resolve(famille, slug);
  if (!r) return {};
  if (r.kind === "sub") {
    return { title: `${r.sub.nom} · ${r.f.nom}`, description: `Les notions de « ${r.sub.nom} » (${r.f.nom}), dans l'ordre conseillé, du débutant à l'expert.`, alternates: { canonical: `/${famille}/${slug}` } };
  }
  const c = r.c;
  return {
    title: `${c.titre} : explication simple et complète`,
    description: c.resume || `${c.titre} (${r.f.nom}) expliqué simplement : définition, fonctionnement, exemples réels, méthode et erreurs à éviter.`,
    alternates: { canonical: `/${famille}/${slug}` },
    openGraph: { type: "article", title: c.titre },
  };
}

export default async function Page({ params }: P) {
  const { famille, slug } = await params;
  const r = resolve(famille, slug);
  if (!r) notFound();
  if (r.kind === "sub") return <SubPage f={r.f} sub={r.sub} />;
  return <ConceptPage c={getConcept(r.c.slug)!} f={r.f} sub={r.sub} />;
}

type Fam = NonNullable<ReturnType<typeof getFamille>>;

function SubPage({ f, sub }: { f: Fam; sub: Fam["sousBranches"][number] }) {
  const items = getConceptsOfSub(f.slug, sub.slug);
  const idx = f.sousBranches.findIndex((s) => s.slug === sub.slug);
  const prev = f.sousBranches[idx - 1], next = f.sousBranches[idx + 1];
  return (
    <main className="page" style={{ ["--fc" as string]: `var(--c${f.n})` }}>
      <Crumbs items={[{ href: `/${f.slug}`, label: f.nom }, { label: sub.nom }]} />
      <header className="fam-banner">
        <div className="chips"><FamChip n={f.n} nom={f.nom} href={`/${f.slug}`} /><span className="chip">Sous-branche {f.n}.{idx + 1}</span></div>
        <h1 className="page-title">{sub.nom}</h1>
        <div className="stats"><span><b>{items.length}</b> concepts</span><span><b>{items.filter((c) => c.essentiel).length}</b> essentiels <span className="star">★</span></span></div>
        <div style={{ maxWidth: 520, marginTop: 14 }}><ProgressFor slugs={items.map((c) => c.slug)} fam={f.n} /></div>
      </header>
      <section className="section">
        <h2>Dans l&apos;ordre conseillé</h2>
        <ConceptList items={items} />
      </section>
      <nav className="pager" aria-label="Sous-branches voisines">
        {prev ? <a href={`/${f.slug}/${prev.slug}`}><small>← Sous-branche précédente</small>{prev.nom}</a> : <span />}
        {next && <a className="next" href={`/${f.slug}/${next.slug}`}><small>Sous-branche suivante →</small>{next.nom}</a>}
      </nav>
    </main>
  );
}

async function ConceptPage({ c, f, sub }: { c: NonNullable<ReturnType<typeof getConcept>>; f: Fam; sub: Fam["sousBranches"][number] }) {
  const prereqs = c.prerequis.map((s) => getConcept(s)).filter(Boolean) as ConceptMeta[];
  const lies = c.lies.map((s) => getConcept(s)).filter(Boolean) as ConceptMeta[];
  const dependants = getDependants(c.slug);
  const gen = parcoursGeneral();
  const pos = gen.findIndex((e) => e.c.slug === c.slug);
  const prev = gen[pos - 1]?.c, next = gen[pos + 1]?.c;
  const written = c.statut === "redige" && c.body.length > 0;
  const md = written ? await renderMarkdown(c.body) : null;
  const siblings = getConceptsOfSub(f.slug, sub.slug).filter((x) => x.slug !== c.slug);

  const block = (items: ConceptMeta[], empty: string) =>
    items.length ? <div className="links-block">{items.map((x) => <ConceptRow key={x.slug} c={x} />)}</div> : <p className="muted">{empty}</p>;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "LearningResource", name: c.titre, description: c.resume || undefined, inLanguage: "fr", educationalLevel: NIVEAUX[c.niveau].label, learningResourceType: "Fiche de cours", isAccessibleForFree: true },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Carte", item: "/" },
        { "@type": "ListItem", position: 2, name: f.nom, item: `/${f.slug}` },
        { "@type": "ListItem", position: 3, name: sub.nom, item: `/${f.slug}/${sub.slug}` },
        { "@type": "ListItem", position: 4, name: c.titre },
      ] },
    ],
  };

  return (
    <main className="page" style={{ ["--fc" as string]: `var(--c${f.n})` }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Crumbs items={[{ href: `/${f.slug}`, label: f.nom }, { href: `/${f.slug}/${sub.slug}`, label: sub.nom }, { label: c.titre }]} />
      <header className="fiche-head">
        <div className="chips"><FamChip n={f.n} nom={f.nom} href={`/${f.slug}`} /></div>
        <h1 className="page-title">{c.titre}{c.emoji ? ` ${c.emoji}` : ""}</h1>
        <div className="chips">
          <NatureChip nature={c.nature} fam={f.n} />
          <LevelChip niveau={c.niveau} />
          {c.essentiel && <EssChip />}
          <LearnedChip slug={c.slug} />
          {c.anglais && <span className="chip en" title="Terme anglais">🇬🇧 <i>{c.anglais}</i></span>}
        </div>
        <div className="actions" style={{ marginTop: 14 }}>
          <LearnButton slug={c.slug} />
          <a className="btn ghost" href={`/?focus=${c.slug}`}>Voir sur la carte</a>
        </div>
      </header>

      {md ? (
        <div className="fiche-layout">
          <Toc items={md.toc} />
          <article className="prose">
            {md.parts.map((p, i) =>
              "html" in p ? <div key={i} dangerouslySetInnerHTML={{ __html: p.html }} /> :
              p.slot === "prerequis" ? <div key={i}>{block(prereqs, "Aucun prérequis : tu peux lire cette fiche dès maintenant.")}</div> :
              p.slot === "lies" ? <div key={i}>{block([...lies, ...dependants.filter((d) => !lies.some((l) => l.slug === d.slug))], "Les liens vers les autres fiches arrivent avec la rédaction des lots suivants.")}</div> : null,
            )}
            <p className="notice" style={{ marginTop: 34 }}>Contenu éducatif, pas un conseil en investissement. Les chiffres qui évoluent dans le temps sont signalés « à vérifier à la source ».</p>
          </article>
        </div>
      ) : (
        <div className="prose" style={{ maxWidth: 820 }}>
          <div className="wip">
            <p className="label">Fiche en cours de rédaction</p>
            <p>{c.resume || `Cette fiche fait partie de la sous-branche « ${sub.nom} ». Elle sera rédigée dans un prochain lot, au même format que les fiches déjà publiées.`}</p>
            <p className="muted" style={{ fontSize: 15.5 }}>Nature : {NATURES[c.nature].label} · Niveau : {NIVEAUX[c.niveau].label}{c.essentiel ? " · Concept essentiel" : ""}</p>
          </div>
          <h2>Avant de commencer 🧱</h2>
          {block(prereqs, "Aucun prérequis renseigné pour l'instant.")}
          <h2>Dans la même sous-branche</h2>
          {block(siblings, "")}
        </div>
      )}

      <nav className="pager" aria-label="Parcours conseillé">
        {prev ? <a href={`/${prev.famille}/${prev.slug}`}><small>← Étape précédente du parcours</small>{prev.titre}</a> : <span />}
        {next && <a className="next" href={`/${next.famille}/${next.slug}`}><small>Étape suivante du parcours →</small>{next.titre}</a>}
      </nav>
      <p className="muted" style={{ fontSize: 14, marginTop: 10 }}>Étape {pos + 1} sur {gen.length} du <a href="/parcours">parcours conseillé</a> · <FamNum n={f.n} /> {f.nom} › {sub.nom}</p>
    </main>
  );
}
