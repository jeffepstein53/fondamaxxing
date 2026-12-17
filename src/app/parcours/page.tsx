import type { Metadata } from "next";
import { Crumbs } from "@/components/Chrome";
import { ParcoursView } from "@/components/ParcoursView";
import { readJson } from "@/lib/content";
import { parcoursGeneral } from "@/lib/parcours-general";

export const metadata: Metadata = {
  title: "Parcours conseillé : du niveau zéro à expert",
  description: "Le chemin d'apprentissage complet, dans l'ordre qui respecte les prérequis, du novice absolu à l'expert. Avec 4 parcours par profil.",
  alternates: { canonical: "/parcours" },
};

type Profil = { slug: string; titre: string; emoji: string; pour: string };

export default function ParcoursPage() {
  const profils = readJson<Profil[]>("parcours.json");
  const etapes = parcoursGeneral();
  return (
    <main className="page">
      <Crumbs items={[{ label: "Parcours conseillé" }]} />
      <h1 className="page-title">Parcours conseillé</h1>
      <p className="lead">Le chemin complet, du niveau zéro au niveau expert. Chaque notion arrive après celles dont elle a besoin : tu n&apos;as jamais à deviner par quoi commencer.</p>

      <section className="section">
        <h2>Ou choisis un parcours selon ton objectif</h2>
        <div className="grid-cards">
          {profils.map((p) => (
            <a key={p.slug} className="card" href={`/parcours/${p.slug}`} style={{ textDecoration: "none", color: "var(--text)" }}>
              <h3>{p.emoji} {p.titre}</h3>
              <p className="muted" style={{ margin: 0, fontSize: 15.5 }}>{p.pour}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Le parcours général · {etapes.length} étapes</h2>
        <p className="muted">Conseil : vise d&apos;abord toutes les notions essentielles ★ d&apos;un palier avant de passer au suivant. Marque chaque notion « appris » pour suivre ta progression.</p>
        <ParcoursView etapes={etapes} />
      </section>
    </main>
  );
}
