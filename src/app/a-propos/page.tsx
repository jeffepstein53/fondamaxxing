import type { Metadata } from "next";
import { Crumbs } from "@/components/Chrome";

export const metadata: Metadata = {
  title: "À propos : la méthode Fondamaxxing",
  description: "Comment le site est construit : une carte exhaustive, des fiches ultra simples mais rigoureuses, des sources fiables, aucune donnée inventée.",
  alternates: { canonical: "/a-propos" },
};

export default function AProposPage() {
  return (
    <main className="page narrow">
      <Crumbs items={[{ label: "À propos" }]} />
      <h1 className="page-title">À propos</h1>
      <div className="prose">
        <p>Fondamaxxing cartographie les <b>fondements de l&apos;analyse des marchés</b> : tout ce qui explique pourquoi les prix bougent, de la microéconomie à la géopolitique, en passant par la monnaie, les taux, l&apos;analyse technique, la psychologie des investisseurs et la gestion du risque.</p>
        <h2>La méthode</h2>
        <ul>
          <li><b>Une carte exhaustive.</b> Près de 500 notions, rangées en 12 familles et 66 sous-branches, du niveau zéro au niveau expert.</li>
          <li><b>Des fiches ultra simples, mais profondes.</b> Chaque notion est expliquée comme à quelqu&apos;un qui part de rien, avec des analogies et des exemples réels, puis approfondie jusqu&apos;au niveau professionnel.</li>
          <li><b>Les prérequis d&apos;abord.</b> Chaque fiche indique ce qu&apos;il faut maîtriser avant, et le parcours conseillé respecte cet ordre.</li>
          <li><b>De la pratique dès le niveau intermédiaire.</b> Méthodes pas à pas, erreurs à éviter et ateliers guidés.</li>
        </ul>
        <h2>Les règles de rigueur</h2>
        <ul>
          <li>Aucun chiffre, aucune date, aucune source ni citation n&apos;est inventé.</li>
          <li>Ce qui change dans le temps ou ne peut pas être vérifié est marqué <span className="verify">à vérifier à la source</span>.</li>
          <li>Les sources privilégiées sont les sources primaires : instituts statistiques, banques centrales, organisations internationales, textes officiels, travaux académiques.</li>
          <li>Les sujets clivants sont traités de façon équilibrée, en exposant tous les courants.</li>
        </ul>
        <h2>Qui écrit ?</h2>
        <p>Les fiches sont rédigées avec l&apos;aide d&apos;une intelligence artificielle, en adoptant le point de vue d&apos;un expert du domaine. Ce « persona » d&apos;expert est une manière d&apos;écrire : il ne s&apos;agit pas d&apos;une personne réelle, et aucune anecdote personnelle n&apos;est inventée.</p>
        <h2>Ton avis compte</h2>
        <p>Une erreur, une notion manquante, une explication pas claire ? Chaque fiche est un simple fichier texte, facile à corriger : signale-le pour qu&apos;elle soit améliorée.</p>
      </div>
    </main>
  );
}
