---
titre: "Données corrigées des variations saisonnières (CVS)"
emoji: "🌦️"
anglais: "seasonally adjusted data"
sousBranche: lire-les-donnees
ordre: 4
nature: concept
niveau: intermediaire
essentiel: false
resume: "Les données corrigées des variations saisonnières retirent les effets du calendrier (soldes, vacances, météo) pour faire apparaître la vraie tendance."
prerequis: ["glissements"]
lies: ["glissements", "lire-un-graphique", "taux-de-chomage", "ventes-au-detail", "revisions"]
statut: redige
---

Imagine un marchand de glaces qui regarde ses ventes : en juillet, elles explosent ; en novembre, elles s'effondrent. Faut-il s'inquiéter en novembre ? Non : c'est la **saison**. Ce qui l'intéresse vraiment, c'est de savoir si ses ventes de novembre sont meilleures ou moins bonnes qu'un novembre habituel. C'est exactement ce que font les statisticiens quand ils publient des données **corrigées des variations saisonnières** (CVS).

## 1. C'est quoi ? 🧩

Beaucoup de chiffres économiques varient de façon **régulière et prévisible** au fil de l'année :

- le chômage augmente souvent en fin d'été avec l'arrivée des jeunes diplômés ;
- les ventes grimpent en décembre et pendant les soldes ;
- la production baisse en août dans les pays où beaucoup d'usines ferment pour les congés.

Les **données CVS** sont des séries dont on a **retiré ces effets saisonniers**, pour comparer un mois au précédent sans être trompé par le calendrier.

-> Données brutes : ce qui s'est réellement passé. Données CVS : ce qui s'est passé **par rapport à ce qui était normal pour la saison**.

> **En langage de pro :** *seasonally adjusted* (SA). L'INSEE publie souvent des données **CVS-CJO** : corrigées des variations saisonnières **et des jours ouvrables** (un mois avec plus de jours travaillés produit mécaniquement plus).

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Pour lire les chiffres mensuels** : sans correction, presque tous les glissements mensuels refléteraient surtout la saison (voir [Glissement annuel, mensuel, annualisé](/fondations/glissements)).
- **Pour détecter les retournements** : la correction permet de voir plus tôt si l'économie accélère ou ralentit vraiment.
- **Pour les marchés** : les chiffres qui font réagir les investisseurs (emploi, ventes, production) sont presque toujours publiés en CVS.

## 4. Comment ça marche ⚙️

### Le principe

Les statisticiens décomposent une série en plusieurs morceaux :

- **la tendance** : l'évolution de fond ;
- **la saisonnalité** : le motif qui se répète chaque année ;
- **les effets de calendrier** : jours ouvrables, jours fériés, années bissextiles ;
- **l'irrégulier** : le bruit et les événements exceptionnels.

La série CVS retire la saisonnalité (et, en CVS-CJO, les effets de calendrier).

### Les méthodes

Les instituts statistiques utilisent des méthodes standardisées. Les plus connues sont X-13ARIMA-SEATS, développée par le Bureau du recensement des États-Unis, et l'outil JDemetra+, soutenu par Eurostat.

### Les limites

- Les coefficients saisonniers sont **réestimés** régulièrement : les données CVS passées sont donc **révisées** (voir [Révisions des données](/donnees-et-actualite/revisions)).
- Quand un choc énorme se produit (comme la pandémie de 2020), la correction saisonnière peut être perturbée, car le modèle a du mal à distinguer la saison de l'exceptionnel.

## 5. Exemples réels 🌍

- **Le rapport sur l'emploi américain** : les créations d'emplois annoncées chaque mois sont corrigées des variations saisonnières. En données brutes, l'emploi baisse fortement chaque mois de janvier après les embauches temporaires des fêtes ; la correction permet de voir si ce mouvement est plus ou moins fort que d'habitude (voir [Rapport sur l'emploi américain](/donnees-et-actualite/nfp)).
- **Le chômage en France** : les séries de demandeurs d'emploi publiées par la Dares et France Travail sont présentées en données CVS-CJO.
- **2020-2021** : après les confinements, les statisticiens ont dû adapter leurs modèles de correction, car les variations exceptionnelles risquaient d'être interprétées à tort comme de nouvelles saisonnalités.

## 6. Passer à la pratique 🛠️

1. **Vérifie toujours la mention** « CVS », « CVS-CJO » ou *seasonally adjusted*.
2. **Pour un glissement mensuel**, utilise uniquement des données CVS.
3. **Pour un glissement annuel**, les données brutes posent moins de problème, car on compare deux mêmes mois.
4. **Attends-toi à des révisions** des mois précédents.
5. **Après un choc exceptionnel**, prends les chiffres CVS avec plus de prudence.

## 7. Les erreurs classiques ⚠️

- **Comparer décembre à novembre en données brutes** et conclure à un boom.
- **Mélanger données brutes et CVS** dans une même analyse.
- **Croire que les données CVS sont figées** : elles sont révisées.
- **Oublier les jours ouvrables** : un mois avec deux jours fériés de plus produit mécaniquement moins.

## 8. Niveau expert 🎓

- **Saisonnalité résiduelle.** Une correction imparfaite peut laisser des traces de saisonnalité ; certains analystes ont par exemple débattu d'une faiblesse récurrente du PIB américain au premier trimestre.
- **Corriger avant ou après l'agrégation ?** Corriger chaque composante séparément puis les additionner ne donne pas exactement le même résultat que corriger le total. Les instituts choisissent une méthode et la documentent.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Mensuel : toujours en CVS.
- Repère la mention CVS ou CVS-CJO.
- Les données CVS sont révisées.
- Après un choc exceptionnel, prudence.

## Conclusion 🏁

La correction des variations saisonnières, c'est l'art de retirer le bruit du calendrier pour entendre le vrai signal de l'économie. Sans elle, chaque mois de décembre ressemblerait à un boom et chaque mois d'août à une récession.

À toi de jouer : compare, pour un même indicateur, la série brute et la série CVS sur le site de l'INSEE.

## Sources 📚

- INSEE : méthodologie de la correction des variations saisonnières et des jours ouvrables.
- U.S. Census Bureau : X-13ARIMA-SEATS.
- Eurostat : lignes directrices européennes sur l'ajustement saisonnier et JDemetra+.
