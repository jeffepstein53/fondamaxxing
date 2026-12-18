---
titre: "Indicateurs de sentiment"
emoji: "🧪"
anglais: "sentiment indicators in technical analysis"
sousBranche: methodes-avancees
ordre: 7
nature: indicateur
niveau: expert
essentiel: false
resume: "Ratio options de vente/d'achat, VIX, positions des spéculateurs, enquêtes, endettement sur marge : des mesures de l'humeur des investisseurs utilisées comme indicateurs contrariens. Utiles aux extrêmes, mais peu fiables pour dater un retournement."
prerequis: ["sentiment-de-marche", "volume"]
lies: ["sentiment-de-marche", "contrarian", "vix", "rapport-cot", "cycle-des-emotions", "largeur-de-marche", "krachs", "bulles", "limites-de-l-arbitrage"]
statut: redige
---

Imagine un médecin qui évalue ton état avec plusieurs instruments : thermomètre, tension, rythme cardiaque. Aucun ne suffit seul, mais ensemble ils disent si tu es plutôt fiévreux ou plutôt apaisé. Les **indicateurs de sentiment** sont la trousse du médecin des marchés : plusieurs mesures de la « température » des investisseurs.

## 1. C'est quoi ? 🧩

Un **indicateur de sentiment** mesure l'**humeur des investisseurs** (optimisme ou pessimisme) à partir de **comportements observables** (options, positions, flux) ou d'**enquêtes**. La fiche [Sentiment de marché](/finance-comportementale/sentiment-de-marche) en donne le cadre psychologique ; celle-ci détaille les mesures utilisées par les techniciens.

| Indicateur | Ce qu'il mesure | Lecture contrarienne usuelle |
|---|---|---|
| **Ratio put/call** | options de vente ÷ options d'achat négociées | très élevé : peur extrême ; très bas : euphorie |
| **VIX** (volatilité implicite) | prime d'assurance sur les actions américaines | très élevé : peur ; très bas : complaisance (voir [L'indice de la peur (VIX)](/marches-et-instruments/vix)) |
| **Enquêtes** (AAII, Investors Intelligence) | opinion déclarée des investisseurs | très haussière : prudence ; très baissière : intérêt |
| **Rapport COT** | positions des spéculateurs et des hedgers sur les contrats à terme (voir [Le rapport COT](/marches-et-instruments/rapport-cot)) | positions extrêmes des spéculateurs : risque de retournement |
| **Dette sur marge** | argent emprunté pour acheter des actions | niveau très élevé : excès de confiance |
| **Flux vers les fonds** | entrées et sorties des fonds d'actions | afflux massif : enthousiasme tardif |
| **Indices composites** (ex. « Fear & Greed ») | moyenne de plusieurs mesures | extrêmes de peur ou d'avidité |

> **En langage de pro :** *put/call ratio*, *VIX*, *AAII survey*, *COT positioning*, *margin debt*, *fund flows*, *contrarian indicator*, *fear and greed*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Ils mesurent ce que le prix seul ne dit pas** : ce que les acteurs font et pensent.
- **Ils servent de garde-fou psychologique** : quand tout le monde est euphorique ou paniqué, la prudence ou l'intérêt peuvent être de mise.
- **Ils illustrent les difficultés de la prévision** : un extrême peut durer longtemps.

## 4. Comment ça marche ⚙️

### Le ratio put/call

**Ratio = volume des options de vente ÷ volume des options d'achat**.

Exemple : 700 000 options de vente et 1 000 000 d'options d'achat un jour donné : ratio de **0,7**. Un ratio de 1,1 indique davantage de vente que d'achat : plus de protection, plus de peur. Les niveaux « normaux » varient selon l'indice et la composition (actions seules ou total) ; il faut comparer à l'historique de la même série, pas à un chiffre universel.

### Le principe contrarien

Quand tout le monde est déjà d'un côté (par exemple acheteur), il reste peu de nouveaux acheteurs, donc la hausse a moins de carburant. À l'inverse, un pessimisme extrême signifie que beaucoup ont déjà vendu.

### Ce que disent les études

- **Brown et Cliff (2004)** ont étudié des mesures de sentiment (dont des enquêtes et des positions) et ont trouvé peu de pouvoir prédictif à court terme, mais une relation négative avec les rendements à plus long terme (1 à 3 ans) [à vérifier à la source].
- **Baker et Wurgler (2006)** ont construit un indice composite de sentiment dont les extrêmes sont associés à des rendements ultérieurs plus faibles pour certaines catégories d'actions.
- **Pour le COT**, les études sont mitigées selon les marchés et les périodes [à vérifier à la source].

### Les pièges

- **Un extrême peut durer des mois, voire des années** : par exemple, un VIX très bas peut persister longtemps.
- **Les niveaux changent** : un « bas » d'une décennie peut être un « haut » de la suivante.
- **Données différentes** : composition des ratios put/call, universe d'enquête, etc.
- **Lecture rétrospective** : on voit facilement a posteriori l'extrême qui précédait le retournement.

## 5. Exemples réels 🌍

- **Mars 2009.** Les enquêtes de pessimisme et le VIX élevé accompagnaient le creux de marché (voir [Krachs et capitulation](/finance-comportementale/krachs)).
- **Janvier 2018 (« Volmageddon »).** Après un VIX très bas et des positions massives pour que la volatilité reste faible, une brusque remontée de la volatilité a provoqué des pertes importantes sur des produits indexés [à vérifier à la source].
- **Fin 1999.** Enquêtes très optimistes, dette sur marge élevée et afflux dans les fonds technologiques précédaient la fin de la bulle.

## 6. Passer à la pratique 🛠️

1. **Utilise plusieurs indicateurs**, pas un seul.
2. **Compare chaque mesure à son propre historique**, sur plusieurs années.
3. **Considère-les comme des alertes** de risque, pas des signaux de transaction.
4. **Combine avec le prix et la structure** : un sentiment extrême plus un signe de retournement du prix est plus convaincant.
5. **Ajuste modestement ton exposition**, pas radicalement.
6. **Note tes lectures** et compare avec la suite pour calibrer ta confiance.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Prendre un indicateur extrême pour un signal de transaction.**
- **Comparer à un niveau « normal » fixe** sans tenir compte de l'évolution des marchés.
- **S'appuyer sur un seul indicateur.**
- **Ignorer la durée possible des extrêmes.**

## 8. Niveau expert 🎓

- **Limites de l'arbitrage.** Un sentiment extrême ne se corrige pas immédiatement parce que l'arbitrage est coûteux et risqué (voir [Limites de l'arbitrage](/finance-comportementale/limites-de-l-arbitrage)).
- **Construction d'indices composites.** Baker et Wurgler utilisent une analyse en composantes principales pour combiner des mesures indirectes ; d'autres approches pondèrent selon leur capacité prédictive dans l'échantillon, avec un risque de sur-ajustement.
- **Données alternatives.** Analyse de textes, recherches sur Internet et données de réseaux sociaux sont désormais utilisées pour mesurer le sentiment, avec de nombreuses réserves méthodologiques.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Plusieurs indicateurs valent mieux qu'un seul.
- Un extrême peut durer : ce n'est pas un signal de timing.
- Compare à l'historique de la série.
- Ajuste ton risque, ne parie pas tout sur un retournement.

## Conclusion 🏁

Les indicateurs de sentiment sont de bons baromètres de l'humeur, de mauvais chronomètres. Ils rappellent que quand l'avidité ou la peur sont unanimes, les prix incorporent déjà beaucoup, et qu'il vaut mieux ajuster son risque que de parier sur le jour exact du retournement.

À toi de jouer : choisis deux indicateurs de sentiment, note leur niveau actuel par rapport à leur historique de cinq ans et vérifie s'ils racontent la même histoire.

## Sources 📚

- Gregory Brown et Michael Cliff, « Investor Sentiment and the Near-Term Stock Market », *Journal of Empirical Finance*, 2004.
- Malcolm Baker et Jeffrey Wurgler, « Investor Sentiment and the Cross-Section of Stock Returns », *Journal of Finance*, 2006.
- Cboe : statistiques sur les ratios put/call et l'indice VIX.
- Commodity Futures Trading Commission : rapport « Commitments of Traders ».
