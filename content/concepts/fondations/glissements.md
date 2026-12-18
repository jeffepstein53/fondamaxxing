---
titre: "Glissement annuel, mensuel, annualisé"
emoji: "🗓️"
anglais: "year-over-year, month-over-month, annualized"
sousBranche: lire-les-donnees
ordre: 5
nature: indicateur
niveau: intermediaire
essentiel: false
resume: "Comparer un chiffre au mois précédent (glissement mensuel) ou au même mois de l'année précédente (glissement annuel) ne raconte pas la même histoire ; l'annualisé projette un rythme court sur un an."
prerequis: ["lire-un-graphique"]
lies: ["cvs", "effets-de-base", "inflation", "pib", "indices-de-prix", "lire-une-depeche"]
statut: redige
---

Imagine que tu surveilles ton poids. Tu peux te comparer à la semaine dernière, ou à la même période l'an dernier. Les deux comparaisons sont vraies, mais elles ne racontent pas la même histoire : la première montre la tendance récente, la seconde l'évolution sur toute une année. Les chiffres économiques fonctionnent exactement pareil. Savoir **par rapport à quoi** un chiffre est comparé est indispensable pour le comprendre.

## 1. C'est quoi ? 🧩

- **Glissement mensuel** (*month-over-month*, m/m) : variation par rapport au **mois précédent**.
- **Glissement trimestriel** (*quarter-over-quarter*, q/q) : variation par rapport au **trimestre précédent**.
- **Glissement annuel** (*year-over-year*, a/a ou y/y) : variation par rapport à la **même période de l'année précédente**.
- **Rythme annualisé** : un glissement court (mensuel ou trimestriel) **projeté sur un an**, comme si ce rythme durait douze mois.

-> Le glissement annuel montre le chemin parcouru sur un an. Le glissement mensuel montre ce qui se passe **maintenant**.

> **En langage de pro :** on lit couramment « +0,3 % m/m, +2,4 % a/a » dans les dépêches économiques.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Pour lire l'inflation** : le chiffre qui fait les gros titres est le glissement annuel. Mais les banques centrales regardent aussi de près les glissements mensuels, qui montrent la dynamique récente (voir [Inflation](/macroeconomie/inflation)).
- **Pour lire le PIB** : en zone euro, la croissance est souvent annoncée en variation trimestrielle (non annualisée) ; aux États-Unis, elle est annoncée en rythme annualisé. Un « +2 % » américain et un « +0,5 % » européen peuvent décrire des rythmes proches !
- **Pour éviter les pièges** : un glissement annuel peut bouger simplement parce que le point de comparaison d'il y a un an était exceptionnel (voir [Effets de base](/macroeconomie/effets-de-base)).

## 4. Comment ça marche ⚙️

### Annualiser un rythme

Pour transformer un rythme court en rythme annuel, on le compose :

- **+0,3 % par mois** -> (1,003)¹² − 1 ≈ **+3,66 % par an** ;
- **+0,5 % par trimestre** -> (1,005)⁴ − 1 ≈ **+2,02 % par an**.

### Ce que chacun montre

| Mesure | Avantage | Limite |
|---|---|---|
| Glissement mensuel | Très réactif | Bruité, sensible aux mois atypiques |
| Glissement annuel | Stable, pas de problème de saison | En retard sur les retournements, sensible aux effets de base |
| Rythme annualisé | Comparable à un objectif annuel | Amplifie le bruit d'un seul mois |

### La saisonnalité

Un glissement mensuel n'a de sens que sur des données **corrigées des variations saisonnières** : sinon, les soldes de janvier ou les vacances d'été faussent la comparaison avec le mois précédent (voir [Données corrigées des variations saisonnières](/fondations/cvs)). Le glissement annuel, lui, compare deux mêmes mois, ce qui neutralise en grande partie l'effet de saison.

## 5. Exemples réels 🌍

- **Le PIB américain** : le Bureau of Economic Analysis publie la croissance trimestrielle en rythme annualisé corrigé des variations saisonnières. L'INSEE et Eurostat publient en général la variation trimestrielle non annualisée. Comparer les deux sans conversion est une erreur fréquente.
- **L'inflation en 2023** : alors que l'inflation annuelle restait élevée, plusieurs mois consécutifs de faibles hausses mensuelles ont signalé un ralentissement bien avant que le chiffre annuel ne baisse nettement.
- **Les ventes au détail** : un mois très fort après un mois très faible peut donner un glissement mensuel spectaculaire sans changement de tendance réel.

## 6. Passer à la pratique 🛠️

Face à un chiffre économique :

1. **Repère le type de glissement** : m/m, q/q, a/a, annualisé ?
2. **Vérifie si les données sont corrigées** des variations saisonnières.
3. **Regarde les deux** : le mensuel pour la dynamique, l'annuel pour la tendance.
4. **Méfie-toi d'un seul mois** : regarde la moyenne des trois derniers.
5. **Pour comparer deux pays**, convertis dans la même mesure.

## 7. Les erreurs classiques ⚠️

- **Comparer un chiffre annualisé à un chiffre non annualisé.**
- **Sur-interpréter un seul mois** : les données mensuelles sont bruitées.
- **Oublier les effets de base** dans les glissements annuels.
- **Lire un glissement mensuel sur des données brutes** (non corrigées des saisons).

## 8. Niveau expert 🎓

- **Les rythmes sur 3 ou 6 mois annualisés** sont très suivis par les banques centrales : ils combinent réactivité et réduction du bruit.
- **L'acquis de croissance.** En fin d'année, l'INSEE publie souvent l'« acquis » : la croissance annuelle qui serait obtenue si l'activité restait stable au niveau du dernier trimestre connu. C'est un outil utile pour comprendre les prévisions annuelles.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- m/m : la dynamique ; a/a : la tendance.
- Annualiser = composer, pas multiplier.
- Toujours sur données corrigées pour le mensuel.
- Compare des chiffres de même nature.

## Conclusion 🏁

Un chiffre économique n'a de sens que si l'on sait à quoi il est comparé. Glissement mensuel, annuel ou rythme annualisé : chacun éclaire une facette différente de la réalité. Les lire ensemble, c'est voir à la fois la tendance de fond et les retournements qui s'annoncent.

À toi de jouer : retrouve le dernier chiffre d'inflation publié et note son glissement mensuel et son glissement annuel.

## Sources 📚

- INSEE : méthodologie des indices et des comptes trimestriels.
- U.S. Bureau of Economic Analysis : présentation du PIB en rythme annualisé.
- Eurostat : publications trimestrielles du PIB de la zone euro.
