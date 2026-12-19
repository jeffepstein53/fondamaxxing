---
titre: "Indices de surprise économique"
emoji: "🎢"
anglais: "economic surprise indices"
sousBranche: calendrier-et-indicateurs
ordre: 10
nature: indicateur
niveau: expert
essentiel: false
resume: "Un indice de surprise agrège, sur une fenêtre glissante, les écarts standardisés entre les chiffres publiés et leur consensus. Positif, il dit que les données battent les attentes, pas que l'économie va bien. Mean-reverting par construction, il mesure surtout la qualité des prévisions et sert de thermomètre tactique plus que de boussole."
prerequis: ["consensus-et-surprise", "pmi-ism"]
lies: ["consensus-et-surprise", "deja-dans-les-prix", "calendrier-economique", "pmi-ism", "regimes-macro", "signal-et-bruit", "indicateurs-avances", "enquetes-de-confiance", "probabilites-de-taux", "tableau-de-bord", "revisions", "flux-et-positionnement"]
statut: redige
---

Imagine un professeur qui note la classe non pas sur le niveau absolu des élèves, mais sur leur écart par rapport à ce qu'il attendait d'eux. Une classe de bon niveau peut obtenir une « note de surprise » négative si on attendait encore mieux ; une classe moyenne peut avoir une surprise positive si on attendait peu. Un **indice de surprise économique** applique cette idée à l'ensemble des statistiques publiées.

## 1. C'est quoi ? 🧩

Un **indice de surprise économique** est **un indicateur synthétique qui mesure si les statistiques économiques publiées sur une période récente sont, en moyenne, meilleures ou moins bonnes que le consensus des économistes**. L'exemple le plus connu est l'indice **Citi Economic Surprise Index** (CESI), publié pour plusieurs zones ; d'autres fournisseurs (Bloomberg, banques) proposent des versions comparables.

Sa construction repose sur trois étapes :

1. Pour chaque statistique : **surprise = réel − consensus**.
2. **Standardisation** : on divise par l'écart-type historique des surprises de cet indicateur, pour pouvoir additionner des indicateurs d'unités différentes.
3. **Agrégation** : on fait une moyenne pondérée des surprises standardisées sur une fenêtre glissante (de l'ordre de trois mois), avec un poids décroissant pour les données plus anciennes (« décroissance temporelle »), et une pondération par l'importance de l'indicateur pour le marché [à vérifier à la source pour la méthodologie exacte].

> **En langage de pro :** *economic surprise index (ESI / CESI)*, *standardized surprise*, *time decay*, *mean reversion*, *data momentum*, *forecast error*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Il résume des dizaines de publications en un seul chiffre**, utile pour jauger le « momentum » des données par rapport aux attentes.
- **Il est associé aux mouvements de taux et d'actions** : des surprises positives persistantes tendent à s'accompagner d'une hausse des rendements et des actions cycliques [à vérifier à la source].
- **Il rappelle que ce qui compte pour le marché est l'écart avec l'attente**, pas le niveau.
- **Il est un bon sujet pour comprendre la différence entre croissance et surprise de croissance.**

## 4. Comment ça marche ⚙️

### Un petit exemple de calcul

Supposons (exemple fictif) cinq publications récentes dont les surprises standardisées sont : +1,0, −0,5, +0,8, +0,2, −0,3. La moyenne simple est (1,0 − 0,5 + 0,8 + 0,2 − 0,3) ÷ 5 = **+0,24**. Un indice réel pondère les publications selon leur importance et leur ancienneté, mais le principe est le même : un signe positif signifie que, globalement, les données ont été meilleures que prévu.

### Ce que l'indice mesure, et ce qu'il ne mesure pas

| Il mesure | Il ne mesure pas |
|---|---|
| l'écart avec le **consensus** | le **niveau** de l'activité |
| la **qualité des prévisions** récentes | la **croissance** réelle |
| la **dynamique** des données par rapport aux attentes | la **valeur** des actifs (cher ou bon marché) |

Une économie peut être en forte croissance et afficher un indice de surprise négatif, si les attentes étaient encore plus élevées ; une économie faible peut afficher des surprises positives si les attentes étaient très basses.

### La propriété de retour à la moyenne

Un indice de surprise **oscille autour de zéro** : si les données battent les attentes pendant plusieurs mois, les économistes **révisent leurs prévisions à la hausse**, et les surprises suivantes deviennent plus difficiles. L'indice tend donc à retomber. À l'inverse, après une période de déceptions, les attentes deviennent basses et les surprises positives plus faciles. C'est le même phénomène que celui de l'élève dont le professeur relève ses exigences après de bons résultats.

Deux conséquences :

1. **Les niveaux extrêmes ne durent pas** : un indice très élevé n'est pas une promesse de hausse supplémentaire ; il peut préfigurer une phase de normalisation.
2. **Les retournements de l'indice** sont souvent plus informatifs que son niveau : le moment où il cesse d'accélérer.

### Comment les professionnels l'utilisent

- **En tactique** : comme thermomètre de l'écart entre ce que le marché anticipe et ce que les données livrent ; les périodes de surprises positives s'accompagnent généralement de rendements obligataires plus élevés et de performances relatives des actions cycliques.
- **En régime** : en lien avec les phases d'accélération ou de décélération (voir [Régimes macro](/donnees-et-actualite/regimes-macro)).
- **En alerte** : un indice durablement négatif signale que les analystes sont trop optimistes, et que le marché peut avoir intégré une trajectoire que les données ne confirment pas.

### Les limites

- **Dépendance du consensus** : la qualité de l'indice dépend de la qualité des prévisions, et du choix des indicateurs inclus.
- **Pondérations arbitraires** : le choix de l'importance relative des indicateurs et de la décroissance influence la lecture.
- **Mélange de pays** : un indice zone par zone mêle des économies différentes.
- **Pas de contenu prédictif garanti** : le lien avec les rendements futurs est instable et dépend du régime.
- **Mécanique de révision du consensus** : l'indice mesure des erreurs de prévision, donc l'inefficacité temporaire des prévisions.

### Autres indicateurs de surprise et de révision

- **Révisions des prévisions de croissance et de bénéfices** : « momentum de révision » (le rapport entre révisions à la hausse et à la baisse).
- **Indices de surprise d'inflation** : qui mesurent séparément les surprises sur les prix.
- **Indices de nowcast** : mesurant l'écart entre la croissance estimée en temps réel et les prévisions des économistes.

## 5. Exemples réels 🌍

- **Début 2023** : après une période de surprises positives aux États-Unis (emploi, consommation), les rendements ont fortement augmenté, car les marchés révisaient les anticipations de taux [à vérifier à la source].
- **Périodes de ralentissement** : des séries de déceptions dans l'industrie ont conduit à des révisions à la baisse des prévisions de croissance.
- **Zone euro** : l'indice de surprise est souvent plus bas que celui des États-Unis, reflétant des prévisions trop optimistes sur l'activité européenne sur certaines périodes [à vérifier à la source].

## 6. Passer à la pratique 🛠️

1. **Retiens la définition** : surprise = réel − consensus, standardisée, agrégée.
2. **Calcule sur quelques publications** les surprises standardisées et leur moyenne.
3. **Compare l'indice à son historique** : niveau, direction et accélération.
4. **Regarde les révisions de consensus** qui suivent une série de surprises.
5. **Lie-le à la réaction des taux et des actions** sur plusieurs épisodes.
6. **Ne l'utilise pas comme signal unique.**

*Contenu éducatif, pas un conseil en investissement personnalisé. L'exemple de la section 4 est fictif.*

## 7. Les erreurs classiques ⚠️

- **Interpréter un indice élevé comme un signe d'économie forte.**
- **Oublier le retour à la moyenne.**
- **Ignorer la qualité du consensus.**
- **Comparer des indices de méthodologies différentes.**
- **Faire de l'indice un signal d'achat ou de vente.**

## 8. Niveau expert 🎓

- **Propriétés statistiques.** Les surprises standardisées sont en moyenne proches de zéro et faiblement autocorrélées ; l'indice agrégé, lui, est fortement autocorrélé à cause du lissage et de la fenêtre glissante.
- **Efficience du consensus.** Si les prévisions étaient efficientes, les surprises seraient imprévisibles et d'espérance nulle ; l'observation de séries de surprises de même signe suggère un ajustement lent des prévisions ou des chocs persistants.
- **Interaction avec le positionnement.** Une surprise positive a plus d'effet quand le marché est positionné à l'opposé (voir [Flux et positionnement](/marches-et-instruments/flux-et-positionnement)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Surprise ≠ croissance.
- L'indice revient vers zéro.
- Cherche le changement de direction.
- Garde le consensus en tête.

## Conclusion 🏁

L'indice de surprise est un instrument élégant pour mesurer le décalage entre attentes et réalité. Il enseigne que les marchés ne réagissent pas à la bonne ou mauvaise santé de l'économie, mais à l'écart avec ce qui était prévu. Bien compris, il évite des contresens fréquents.

À toi de jouer : trace sur trois ans un indice de surprise et la croissance du PIB de la même zone. Dans quels épisodes l'indice est-il négatif alors que la croissance est solide, et comment l'expliques-tu ?

## Sources 📚

- Citigroup : description méthodologique de l'*Economic Surprise Index*.
- Torben Andersen, Tim Bollerslev, Francis Diebold et Clara Vega, « Micro Effects of Macro Announcements », *American Economic Review*, 2003.
- Pierluigi Balduzzi, Edwin Elton et T. Clifton Green, « Economic News and Bond Prices », *Journal of Financial and Quantitative Analysis*, 2001.
- Fournisseurs de consensus et banques : documentation d'indices de surprise.
