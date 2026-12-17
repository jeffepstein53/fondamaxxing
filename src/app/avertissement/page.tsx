import type { Metadata } from "next";
import { Crumbs } from "@/components/Chrome";

export const metadata: Metadata = {
  title: "Avertissement",
  description: "Fondamaxxing est un site d'éducation financière : ce n'est pas un conseil en investissement. Risques, limites et signaux d'alerte.",
  alternates: { canonical: "/avertissement" },
};

export default function AvertissementPage() {
  return (
    <main className="page narrow">
      <Crumbs items={[{ label: "Avertissement" }]} />
      <h1 className="page-title">Avertissement</h1>
      <div className="prose">
        <p className="notice"><b>Fondamaxxing est un site d&apos;éducation.</b> Rien de ce qui s&apos;y trouve n&apos;est un conseil en investissement, une recommandation d&apos;achat ou de vente, ni une incitation à investir.</p>
        <h2>Ce que ça veut dire concrètement</h2>
        <ul>
          <li><b>Investir comporte un risque de perte en capital</b>, partielle ou totale. Les performances passées ne préjugent pas des performances futures.</li>
          <li>Les exemples, chiffres et cas historiques servent à <b>comprendre des mécanismes</b>, pas à prédire l&apos;avenir.</li>
          <li>Les produits à effet de levier (CFD, options, contrats à terme…) peuvent faire perdre plus vite, et parfois plus, que la mise de départ.</li>
          <li>Les données qui évoluent (taux, statistiques, règles fiscales) sont signalées « à vérifier à la source ». Vérifie toujours la donnée à jour avant de t&apos;en servir.</li>
          <li>La fiscalité et la réglementation dépendent de ton pays et de ta situation : le site décrit des principes généraux.</li>
        </ul>
        <h2>Pour une décision personnelle</h2>
        <p>Adresse-toi à un professionnel agréé. En France, tu peux vérifier qu&apos;un intermédiaire est enregistré sur le registre de l&apos;ORIAS et consulter les listes d&apos;alerte publiées par l&apos;Autorité des marchés financiers (AMF) sur les sites et sociétés non autorisés.</p>
        <h2>Les signaux d&apos;alerte d&apos;une arnaque</h2>
        <ul>
          <li>Un rendement élevé « garanti » ou « sans risque ».</li>
          <li>Une pression pour décider vite, un contact non sollicité (appel, message, réseaux sociaux).</li>
          <li>Une demande de virement vers un compte à l&apos;étranger ou en cryptoactifs.</li>
          <li>Un « gourou » qui affiche ses gains mais jamais ses pertes.</li>
        </ul>
        <p>Une fiche entière est consacrée à ce sujet : <a href="/histoire-et-cadre/arnaques">Arnaques financières : les reconnaître</a>.</p>
        <h2>Neutralité</h2>
        <p>Sur les sujets qui divisent (écoles économiques, géopolitique, politiques publiques), le site présente les différents points de vue et leurs arguments de façon factuelle, sans prendre parti.</p>
      </div>
    </main>
  );
}
