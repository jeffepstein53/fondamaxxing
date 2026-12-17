import type { Metadata } from "next";
import { Crumbs } from "@/components/Chrome";
import { Legend } from "@/components/Legend";
import { famillesLite } from "@/lib/content";

export const metadata: Metadata = {
  title: "Guide de lecture et légende de la carte",
  description: "Comment lire la carte Fondamaxxing : couleurs, formes, badges de niveau, concepts essentiels, prérequis, et comment s'y déplacer.",
  alternates: { canonical: "/guide-de-lecture" },
};

export default function GuidePage() {
  return (
    <main className="page narrow">
      <Crumbs items={[{ label: "Guide de lecture" }]} />
      <h1 className="page-title">Guide de lecture</h1>
      <p className="lead">Tout est pensé pour que tu ne te perdes jamais, même au milieu de près de 500 notions. Chaque information est donnée par au moins deux signaux : la couleur n&apos;est jamais seule.</p>

      <section className="section">
        <h2>La légende</h2>
        <div className="card"><Legend familles={famillesLite()} linkFamilies /></div>
      </section>

      <section className="section prose">
        <h2>Se déplacer sur la carte</h2>
        <ul>
          <li><b>Déplier une famille</b> : clique sur sa pastille. Ses sous-branches apparaissent. Clique sur une sous-branche pour voir ses concepts.</li>
          <li><b>Voir un concept</b> : un clic ouvre une carte d&apos;aperçu (résumé, niveau, prérequis). Le bouton « Ouvrir la fiche » mène à la page complète. Un double-clic ouvre directement la fiche.</li>
          <li><b>Se déplacer</b> : fais glisser la carte. <b>Zoomer</b> : molette, pincement à deux doigts sur téléphone, ou boutons + et −. Le bouton ⟲ recadre tout.</li>
          <li><b>Filtrer</b> : par niveau (D, I, E) ou « Essentiels » ; les autres notions s&apos;estompent sans disparaître.</li>
          <li><b>Chercher</b> : le champ « Chercher sur la carte » déplie automatiquement les branches qui contiennent ta recherche. <kbd>Ctrl K</kbd> cherche dans tout le site.</li>
          <li><b>Masquer une branche</b> : depuis l&apos;aperçu. Elle reste visible en pointillés gris et se restaure d&apos;un clic.</li>
          <li><b>Clavier</b> : <kbd>Tab</kbd> pour passer d&apos;une pastille à l&apos;autre, <kbd>Entrée</kbd> pour ouvrir, <kbd>Échap</kbd> pour fermer l&apos;aperçu.</li>
        </ul>
        <h2>Lire une fiche</h2>
        <p>Chaque fiche suit le même plan : c&apos;est quoi, avant de commencer, pourquoi ça compte, comment ça marche, exemples réels, passer à la pratique, erreurs classiques, niveau expert, concepts liés, conseils pratiques, conclusion et sources. Le sommaire à gauche te dit où tu en es.</p>
        <p>Quand un chiffre change avec le temps (un taux, une statistique), il est marqué <span className="verify">à vérifier à la source</span> : va voir la donnée à jour chez la source citée.</p>
        <h2>Suivre ta progression</h2>
        <p>Marque chaque notion « appris » (sur la carte ou dans la fiche). Sa forme se remplit et une coche apparaît partout. Ta progression est enregistrée dans ton navigateur, sans compte ; tu peux l&apos;exporter depuis la page <a href="/progression">Ma progression</a>.</p>
      </section>
    </main>
  );
}
