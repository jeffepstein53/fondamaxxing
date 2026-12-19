---
titre: "Peut-on prévoir les récessions ?"
emoji: "🔮"
anglais: "can recessions be predicted?"
sousBranche: grands-debats
ordre: 4
nature: concept
niveau: expert
essentiel: false
resume: "Les prévisionnistes professionnels ont rarement annoncé les récessions à l'avance, mais quelques indicateurs, comme l'inversion de la courbe des taux, ont une bonne histoire. Le problème tient à la rareté des événements, aux faux signaux, aux délais et aux révisions. La bonne attitude est probabiliste : mesurer des risques, pas annoncer des dates."
prerequis: ["recession", "indicateurs-avances"]
lies: ["recession", "indicateurs-avances", "inversion-de-la-courbe", "courbe-des-taux", "tableau-de-bord", "revisions", "regimes-macro", "schemas-des-crises", "pensee-probabiliste", "publications-internationales", "debat-efficience", "atterrissage"]
statut: redige
---

Imagine un météorologue chargé de prévoir un orage rare, qui n'arrive qu'une fois tous les huit ans environ. Il dispose de signes (baisse de pression, vent), mais ceux-ci se montrent parfois sans orage, et des orages éclatent sans signe annonciateur. S'il annonce un orage chaque fois qu'un signe apparaît, il sera souvent faux ; s'il ne dit rien, il manquera le vrai. Prévoir une récession est un problème de cette nature.

## 1. C'est quoi ? 🧩

Le **débat sur la prévision des récessions** porte sur **la capacité des économistes, des institutions et des indicateurs à anticiper, avec un avance suffisante, un recul durable de l'activité**. Aux États-Unis, le comité de datation du **Bureau national de recherche économique (NBER)** définit une récession comme une baisse importante, étendue et durable de l'activité, et en date les points hauts et les points bas, avec un retard.

> **En langage de pro :** *recession forecasting*, *leading indicators*, *yield curve inversion*, *Sahm rule*, *false positive*, *base rate*, *NBER dating*, *probit model*, *soft landing*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Les récessions sont les périodes où l'on perd emplois, revenus et patrimoine.**
- **Beaucoup de décisions (investissement, embauche, allocation d'actifs) dépendent de l'anticipation de la conjoncture.**
- **Les échecs de prévision sont bien documentés**, ce qui incite à la modestie.
- **La question touche à l'efficience des marchés** : les prix devraient déjà anticiper les récessions (voir [Les marchés sont-ils efficients ?](/histoire-et-cadre/debat-efficience)).

## 4. Comment ça marche ⚙️

### Les faits : les prévisionnistes manquent les récessions

- **Étude de Prakash Loungani (2001)** : sur environ 60 récessions de pays à travers le monde dans les années 1990, seules **deux** ont été correctement anticipées par les prévisions consensuelles un an avant, et la plupart n'étaient reconnues qu'une fois commencées [à vérifier à la source]. Des travaux ultérieurs (An, Jalles et Loungani, 2018) confirment ce constat sur de plus longues périodes.
- **Les institutions** (FMI, OCDE, banques centrales) prévoient rarement des contractions avant qu'elles ne se produisent : les prévisions sont proches du consensus et lissent les trajectoires.
- **Exemple américain** : en 2007-2008, beaucoup de prévisionnistes professionnels n'ont pas anticipé une récession importante ; leurs estimations de la gravité en 2008-2009 ont ensuite été revues sensiblement [à vérifier à la source].
- **Le mot célèbre de Paul Samuelson (1966)** : le marché boursier « a prévu neuf des cinq dernières récessions », pour souligner que les baisses d'actions sont de mauvais prédicteurs : beaucoup de baisses ne sont pas suivies de récessions.

### Pourquoi c'est si difficile

1. **Rareté des événements** : quelques récessions par siècle et par pays ; peu de données pour estimer des modèles.
2. **Causes variées** : choc pétrolier, resserrement monétaire, crise financière, pandémie : chaque récession a sa cause (voir [Ce que toutes les crises ont en commun](/histoire-et-cadre/schemas-des-crises)).
3. **Effets de non-linéarité** : l'économie peut sembler stable avant de basculer (retournements, effets de confiance).
4. **Retard des données et révisions** : on ne sait pas qu'on est en récession avant des mois ; les premiers chiffres sont révisés (voir [Révisions des données](/donnees-et-actualite/revisions)).
5. **Politique économique** : les autorités réagissent aux prévisions de récession, ce qui peut les rendre fausses (le « paradoxe de la prévision »).
6. **Biais des prévisionnistes** : tendance à rester proche du consensus, à extrapoler la tendance récente et à éviter les annonces alarmistes à contre-courant.

### Les indicateurs qui ont une bonne histoire

| Indicateur | Idée | Limite |
|---|---|---|
| **Inversion de la courbe des taux** (taux à dix ans inférieur à celui à trois mois ou deux ans) | traduit des anticipations de baisse des taux, donc de ralentissement ; a précédé toutes les récessions américaines depuis les années 1960, avec un faux signal en 1966 (travaux d'Estrella et Mishkin, 1998) [à vérifier à la source] | délai variable (de 6 à 24 mois) ; en 2022-2023, la courbe s'est inversée de façon marquée sans récession immédiate, ce qui a relancé le débat (voir [Inversion de la courbe des taux](/monnaie-et-taux/inversion-de-la-courbe)) |
| **Règle de Sahm** | hausse de 0,5 point de la moyenne sur trois mois du chômage au-dessus de son plus bas de douze mois | signal contemporain plutôt qu'avancé |
| **Indices avancés composites** | combinent permis de construire, commandes, écarts de crédit, enquêtes | bruyants, souvent déclenchent des faux signaux (voir [Indicateurs avancés, coïncidents et retardés](/macroeconomie/indicateurs-avances)) |
| **Écarts de crédit** | un élargissement signale un stress financier | réaction retardée parfois ; peut être décalé |
| **Conditions de crédit bancaire** | un durcissement précède souvent le ralentissement | voir [Enquêtes sur le crédit bancaire](/donnees-et-actualite/enquetes-credit) |
| **Modèles de probabilité de récession** | probit à partir de la courbe des taux ; mesure de la probabilité à douze mois | dépend de la période d'estimation |

### La difficulté statistique : l'importance du taux de base

Supposons que les récessions occupent environ **15 %** du temps (taux de base). Un indicateur détecte 80 % des récessions (sensibilité) mais déclenche un faux signal dans 20 % des périodes sans récession. Si le signal se déclenche, quelle est la probabilité de récession ?

> P(récession | signal) = (0,80 × 0,15) ÷ (0,80 × 0,15 + 0,20 × 0,85) = 0,12 ÷ 0,29 ≈ **41 %**.

Même avec un indicateur de qualité raisonnable, un signal ne dit pas « récession » avec certitude : il fait passer une probabilité de 15 % à 41 %. C'est un fait important pour interpréter les « alertes ».

### La datation officielle : un retard important

Le NBER annonce les points hauts du cycle avec un retard : le sommet de décembre 2007 a été annoncé le 1ᵉʳ décembre 2008 (un an après) ; celui de février 2020 a été annoncé en juin 2020, soit quatre mois plus tard [à vérifier à la source]. Autrement dit, on reconnaît généralement une récession alors qu'elle est déjà en cours.

### Les approches actuelles

1. **Probabiliste** : au lieu de « récession oui ou non », estimer des probabilités (voir [Pensée probabiliste et scénarios](/fondations/pensee-probabiliste)).
2. **Estimation en temps réel (*nowcasting*)** : estimer l'activité courante à partir de nombreux indicateurs rapides.
3. **Mesure des vulnérabilités** : endettement, levier, déséquilibres, plutôt que de la date (voir [Tableau de bord macro personnel](/donnees-et-actualite/tableau-de-bord)).
4. **Scénarios et tests de résistance.**
5. **Données alternatives** : données de paiement, de transport, d'offres d'emploi.

### Les positions

| Position | Argument |
|---|---|
| **Pessimiste** | les récessions sont imprévisibles ; les prévisions sont des exercices de justification ; mieux vaut se préparer à tous les cas |
| **Prudente** | certains indicateurs fournissent des probabilités utiles ; il faut les combiner et reconnaître leurs limites |
| **Pragmatique** | l'important n'est pas de prévoir mais d'être robuste : liquidité, diversification, faible levier |

### Les conséquences pour l'investisseur

- **Ne pas parier sur une date** : un investisseur qui sort avant une récession et revient trop tard peut perdre des gains durables (les marchés baissent souvent avant le début de la récession et remontent avant sa fin) (voir [Peut-on battre le marché ?](/histoire-et-cadre/debat-battre-le-marche)).
- **Raisonner par scénarios et probabilités** avec des seuils d'action (voir [Atterrissage en douceur ou brutal](/macroeconomie/atterrissage)).
- **Construire un portefeuille robuste** plutôt que prédictif.

## 5. Exemples réels 🌍

- **2008** : les signaux de crise financière (écarts de crédit, immobilier) étaient visibles, mais la gravité de la récession a été sous-estimée.
- **2020** : une récession provoquée par un choc exogène, par définition difficile à prévoir.
- **2022-2023** : la courbe des taux fortement inversée et de nombreux prévisionnistes annonçant une récession ; elle ne s'est pas produite immédiatement : un cas d'école de faux signal ou de signal retardé [à vérifier à la source].

## 6. Passer à la pratique 🛠️

1. **Calcule** la probabilité conditionnelle avec ton propre taux de base et deux taux d'erreur.
2. **Suis** trois indicateurs (courbe des taux, règle de Sahm, écarts de crédit) et note leur état.
3. **Écris** une probabilité de récession à douze mois et une raison, puis réévalue-la chaque mois.
4. **Évalue** après coup la qualité de tes probabilités.
5. **Décide** d'une règle de prudence qui ne dépende pas d'une prévision précise.

*Contenu éducatif, pas un conseil en investissement personnalisé. Ce débat est ouvert : cette fiche présente les positions sans trancher.*

## 7. Les erreurs classiques ⚠️

- **Croire qu'un seul indicateur suffit.**
- **Confondre signal et certitude.**
- **Ignorer le taux de base.**
- **Se fier à la datation officielle pour agir à temps.**
- **Vendre « avant la récession » et manquer la reprise.**

## 8. Niveau expert 🎓

- **Évaluation des prévisions de probabilité.** On évalue des probabilités de récession avec le **score de Brier** et des courbes de calibration, plus adaptés qu'une logique binaire (voir [Rédiger une note de synthèse d'analyste](/donnees-et-actualite/note-d-analyste)).
- **Instabilité des modèles.** Les relations entre indicateurs et récessions varient avec les régimes monétaires et les structures financières ; les modèles estimés avant 1990 peuvent mal fonctionner après.
- **Effet de la politique monétaire.** Une inversion de la courbe peut refléter une politique restrictive qui provoque la récession, ou une anticipation de ralentissement : la causalité n'est pas simple.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Pense en probabilités et en taux de base.
- Aucun indicateur n'est infaillible.
- Les datations officielles viennent tard.
- Préfère la robustesse à la prédiction.

## Conclusion 🏁

Prévoir les récessions reste l'un des problèmes les plus ardus de l'économie : événements rares, causes diverses, données retardées. Cela ne rend pas l'analyse inutile, mais pousse à raisonner en probabilités et à se préparer. L'humilité est ici une compétence.

À toi de jouer : retrace la courbe des taux (dix ans moins trois mois) et les récessions américaines depuis 1970. Combien de signaux sont suivis d'une récession dans les deux ans, et quels sont les faux signaux ?

## Sources 📚

- Prakash Loungani, « How Accurate Are Private Sector Forecasts? Cross-Country Evidence from Consensus Forecasts of Output Growth », *International Journal of Forecasting*, 2001 ; Zidong An, João Tovar Jalles et Prakash Loungani, « How Well Do Economists Forecast Recessions? », FMI, 2018.
- Arturo Estrella et Frederic Mishkin, « Predicting U.S. Recessions: Financial Variables as Leading Indicators », *Review of Economics and Statistics*, 1998.
- Claudia Sahm, « Direct Stimulus Payments to Individuals » (2019) ; NBER : *Business Cycle Dating Committee*, communiqués.
- Philip Tetlock et Dan Gardner, *Superforecasting* (2015) ; Paul Samuelson, *Newsweek*, 19 septembre 1966.
