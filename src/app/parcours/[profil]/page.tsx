import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Crumbs } from "@/components/Chrome";
import { ParcoursView } from "@/components/ParcoursView";
import { FamNum } from "@/components/marks";
import { getAllConcepts, getFamille, readJson, subIndex } from "@/lib/content";
import { avecPrerequis, ordonner } from "@/lib/parcours";

type Profil = { slug: string; titre: string; emoji: string; pour: string; objectif: string; familles: string[] };
const profils = () => readJson<Profil[]>("parcours.json");

export const dynamicParams = false;
export function generateStaticParams() {
  return profils().map((p) => ({ profil: p.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ profil: string }> }): Promise<Metadata> {
  const { profil } = await params;
  const p = profils().find((x) => x.slug === profil);
  return p ? { title: `Parcours « ${p.titre} »`, description: `${p.pour} ${p.objectif}`, alternates: { canonical: `/parcours/${p.slug}` } } : {};
}

export default async function ProfilPage({ params }: { params: Promise<{ profil: string }> }) {
  const { profil } = await params;
  const p = profils().find((x) => x.slug === profil);
  if (!p) notFound();
  const tous = getAllConcepts();
  const selection = avecPrerequis(tous.filter((c) => p.familles.includes(c.famille)), tous);
  const etapes = ordonner(selection, subIndex);
  return (
    <main className="page">
      <Crumbs items={[{ href: "/parcours", label: "Parcours conseillé" }, { label: p.titre }]} />
      <h1 className="page-title">{p.emoji} {p.titre}</h1>
      <p className="lead">{p.pour}</p>
      <div className="notice"><b>Objectif :</b> {p.objectif}</div>
      <p className="muted" style={{ marginTop: 14 }}>
        Familles couvertes :{" "}
        {p.familles.map((s, i) => { const f = getFamille(s)!; return <span key={s}>{i > 0 && " · "}<a href={`/${s}`}><FamNum n={f.n} /> {f.nom}</a></span>; })}
      </p>
      <section className="section">
        <h2>{etapes.length} étapes, dans l&apos;ordre</h2>
        <ParcoursView etapes={etapes} />
      </section>
    </main>
  );
}
