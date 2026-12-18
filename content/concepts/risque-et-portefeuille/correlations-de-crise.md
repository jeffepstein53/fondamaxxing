---
titre: "Quand les corrélations montent en crise"
emoji: "🧲"
anglais: "correlation breakdown in crises"
sousBranche: mesures
ordre: 7
nature: piege
niveau: expert
essentiel: true
resume: "En temps de crise, des placements qui semblaient indépendants se mettent à chuter ensemble : la diversification protège moins au moment précis où on en a le plus besoin."
prerequis: ["diversification", "correlation-actions-obligations"]
lies: ["diversification", "correlation-actions-obligations", "risk-on-risk-off", "devises-refuges", "cygnes-noirs", "stress-tests", "couvrir-un-portefeuille", "risque-systemique", "levier-et-marge"]
statut: redige
---

Imagine un groupe de randonneurs qui marchent chacun à leur rythme sur une grande plaine : certains vont à gauche, d'autres à droite. Soudain, un orage éclate. Tous se mettent à courir dans la même direction, vers le seul abri. En finance, c'est pareil : quand la panique arrive, des placements qui vivaient chacun leur vie se mettent à **bouger tous ensemble**.

## 1. C'est quoi ? 🧩

La **corrélation** mesure à quel point deux placements bougent ensemble, de − 1 (toujours en sens opposé) à + 1 (toujours dans le même sens).

Le piège : **les corrélations ne sont pas stables**. Pendant les crises, la plupart des actifs risqués se mettent à baisser en même temps, et leurs corrélations bondissent vers + 1. La diversification calculée en période calme s'évapore au pire moment.

> **En langage de pro :** *correlation breakdown*, *correlations go to one in a crisis*, *asymmetric correlation*, *contagion*, *risk-on / risk-off*, *crowded trades*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Le risque réel d'un portefeuille en crise est plus élevé** que celui calculé avec les corrélations moyennes.
- **Certains « diversifiants » n'en sont pas** : ils ne diversifient que quand tout va bien.
- **C'est en crise que la diversification compte**, pas quand tout monte.

## 4. Comment ça marche ⚙️

### L'effet sur le risque

Un portefeuille de 10 placements risqués à parts égales, chacun avec une volatilité de 20 % :

| Corrélation moyenne entre eux | Volatilité du portefeuille |
|---|---|
| 0,3 (période calme) | environ 12 % |
| 0,6 | environ 16 % |
| 0,9 (crise) | environ 19 % |

Le portefeuille « diversifié » se comporte presque comme un seul placement.

### Pourquoi les corrélations montent

- **Les ventes forcées.** Les investisseurs endettés reçoivent des appels de marge et vendent **ce qu'ils peuvent**, pas ce qu'ils veulent : même les bons actifs baissent (voir [Levier et appels de marge](/risque-et-portefeuille/levier-et-marge)).
- **La ruée vers les liquidités.** Tout le monde veut du cash en même temps.
- **Les mêmes investisseurs détiennent les mêmes positions** (positions encombrées) et sortent ensemble.
- **Un facteur commun domine tout** : la peur. Les marchés basculent en mode « aversion au risque » (voir [Risk-on, risk-off](/marches-et-instruments/risk-on-risk-off)).
- **Les liens du système financier** propagent la crise (voir [Le risque systémique](/monnaie-et-taux/risque-systemique)).

### L'asymétrie

Les études universitaires montrent que la corrélation entre marchés d'actions augmente surtout dans les **marchés baissiers**, beaucoup moins dans les marchés haussiers : la diversification internationale protège moins à la baisse qu'à la hausse.

### Qui a résisté, et quand ?

| Crise | Ce qui a baissé ensemble | Ce qui a souvent servi de refuge |
|---|---|---|
| 2008 | Actions du monde entier, obligations d'entreprises, matières premières, immobilier, beaucoup de fonds alternatifs | Obligations d'État de qualité, dollar, yen |
| Mars 2020 | Presque tout, y compris brièvement l'or et certaines obligations d'État, pendant la ruée vers le cash | Liquidités en dollars ; puis les obligations d'État après l'intervention des banques centrales |
| 2022 | Actions **et** obligations, à cause de l'inflation et de la hausse des taux | Liquidités, matières premières, dollar |

Ces observations sont simplifiées et varient selon les marchés et les dates [à vérifier à la source].

## 5. Exemples réels 🌍

- **Les fonds « alternatifs » de 2008.** Beaucoup de stratégies présentées comme décorrélées des actions ont fortement chuté en même temps qu'elles.
- **Mars 2020.** Pendant quelques jours, même des actifs réputés refuges ont baissé, car les investisseurs vendaient tout ce qui était liquide pour obtenir du cash (voir [Le choc de 2020](/histoire-et-cadre/covid-2020)).
- **2022.** Le portefeuille classique 60 % actions et 40 % obligations a connu l'une de ses pires années depuis des décennies, car les deux poches ont chuté ensemble (voir [La corrélation entre actions et obligations](/marches-et-instruments/correlation-actions-obligations)).

## 6. Passer à la pratique 🛠️

1. **Fais un stress test avec des corrélations proches de 1** entre tous tes actifs risqués : la baisse obtenue est ton vrai scénario de crise (voir [Les stress tests](/risque-et-portefeuille/stress-tests)).
2. **Distingue les vrais diversifiants de crise** : liquidités, obligations d'État de très bonne qualité (surtout quand l'inflation est maîtrisée), certaines devises refuges (voir [Les devises refuges](/marches-et-instruments/devises-refuges)).
3. **Garde des liquidités** : ce sont les seules qui ne baissent jamais en euros.
4. **Évite le levier**, qui t'oblige à vendre en même temps que les autres.
5. **Méfie-toi des placements à la valorisation lissée** : leur faible corrélation est souvent une illusion comptable.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Construire un portefeuille avec des corrélations mesurées en période calme.**
- **Multiplier les actifs risqués** en croyant se diversifier.
- **Croire qu'un refuge l'est toujours** : la relation actions-obligations s'est inversée selon les régimes d'inflation.
- **Découvrir le problème pendant la crise** et vendre au plus bas.

## 8. Niveau expert 🎓

- **Les corrélations conditionnelles.** Les professionnels mesurent les corrélations **dans les mauvais jours** (corrélations de queue) plutôt que la moyenne générale.
- **Le biais de mesure.** Une partie de la hausse apparente des corrélations vient mécaniquement de la hausse de la volatilité ; Forbes et Rigobon (2002) ont montré qu'après correction, la « contagion » est parfois plus faible qu'il n'y paraît, mais l'effet pratique pour l'investisseur reste réel.
- **Les vrais diversifiants de crise** sont souvent des stratégies « convexes » : options de vente, stratégies de suivi de tendance sur contrats à terme, qui ont historiquement bien résisté dans plusieurs grandes crises, sans garantie (voir [Couvrir un portefeuille](/risque-et-portefeuille/couvrir-un-portefeuille)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Les corrélations montent quand les marchés chutent.
- La diversification entre actifs risqués protège moins en crise.
- Stress teste ton portefeuille avec des corrélations proches de 1.
- Liquidités, obligations d'État de qualité et absence de levier sont les vrais amortisseurs.

## Conclusion 🏁

La diversification est un parapluie qui a une fâcheuse tendance à se retourner dans les tempêtes. Ce n'est pas une raison pour l'abandonner, mais pour savoir quels placements tiennent vraiment dans la tempête : ceux qui protègent en crise, pas seulement par beau temps.

À toi de jouer : regarde comment chacun de tes placements s'est comporté en 2008, en mars 2020 et en 2022. Lesquels ont vraiment amorti la chute ?

## Sources 📚

- François Longin et Bruno Solnik, « Extreme Correlation of International Equity Markets », *Journal of Finance*, 2001.
- Andrew Ang et Joseph Chen, « Asymmetric Correlations of Equity Portfolios », *Journal of Financial Economics*, 2002.
- Kristin Forbes et Roberto Rigobon, « No Contagion, Only Interdependence », *Journal of Finance*, 2002.
- Banque des règlements internationaux : analyses de la ruée vers les liquidités de mars 2020.
