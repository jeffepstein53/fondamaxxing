---
titre: "Le drawdown (perte maximale)"
emoji: "🎿"
anglais: "drawdown and maximum drawdown"
sousBranche: comprendre-le-risque
ordre: 3
nature: indicateur
niveau: debutant
essentiel: true
resume: "La chute entre le plus haut atteint par un placement et le plus bas qui suit : la mesure de risque qui correspond le mieux à ce qu'on ressent vraiment."
prerequis: ["volatilite", "mathematique-des-pertes"]
lies: ["mathematique-des-pertes", "volatilite", "risque-de-ruine", "sortino", "stress-tests", "cycle-des-emotions", "krachs"]
statut: redige
---

Imagine un randonneur qui monte jusqu'à un sommet, puis redescend dans une vallée profonde avant de pouvoir remonter. Ce qui l'épuise, ce n'est pas la variation de chaque pas : c'est la profondeur de la vallée et le temps qu'il lui faudra pour remonter. En finance, cette vallée s'appelle le **drawdown**.

## 1. C'est quoi ? 🧩

Le **drawdown** est **la baisse, en pourcentage, entre le plus haut atteint par un placement et le plus bas qui suit**.

- Le **drawdown maximal** est la pire baisse observée sur une période.
- La **durée du drawdown** est le temps passé sous l'ancien sommet, jusqu'à ce qu'il soit retrouvé.

Exemple : un portefeuille passe de 100 à 140, puis tombe à 98, avant de remonter à 120.

- Drawdown maximal : 98 ÷ 140 − 1 = **− 30 %**.
- Pour retrouver le sommet de 140 depuis 98, il faut **+ 42,9 %** (voir [La mathématique des pertes](/risque-et-portefeuille/mathematique-des-pertes)).

> **En langage de pro :** *drawdown*, *maximum drawdown (MDD)*, *time to recovery*, *underwater period*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **C'est la mesure de risque la plus proche du vécu** de l'investisseur : c'est elle qui fait paniquer et vendre au plus bas.
- **Elle intègre l'enchaînement des pertes**, que la volatilité ne montre pas.
- **Elle détermine le temps de récupération** : un drawdown profond peut immobiliser un placement sous son sommet pendant des années.

## 4. Comment ça marche ⚙️

### Quelques grands drawdowns historiques

| Épisode | Drawdown approximatif | Temps pour retrouver le sommet |
|---|---|---|
| Actions américaines, 1929-1932 | environ − 89 % (Dow Jones) | environ 25 ans (en prix) |
| Nasdaq, 2000-2002 | environ − 78 % | environ 15 ans |
| Actions mondiales, 2007-2009 | environ − 55 à − 60 % | plusieurs années |
| Nikkei, 1989-2009 | environ − 80 % | plus de 34 ans |
| Actions américaines, février-mars 2020 | environ − 34 % | environ 5 mois |

Ces chiffres sont indicatifs et dépendent de l'indice et de la prise en compte des dividendes [à vérifier à la source].

### Ce qui réduit les drawdowns

- **La diversification** entre classes d'actifs (voir [La diversification](/risque-et-portefeuille/diversification)).
- **Une part de placements peu risqués.**
- **L'absence de levier** (voir [Levier et appels de marge](/risque-et-portefeuille/levier-et-marge)).
- **Le rééquilibrage** (voir [Le rééquilibrage](/risque-et-portefeuille/reequilibrage)).

### Le drawdown et ta tolérance au risque

Une question utile : **quelle baisse maximale pourrais-tu supporter sans vendre ?** Si ta réponse est − 20 %, un portefeuille 100 % actions, qui a déjà connu des baisses de plus de 50 %, n'est probablement pas adapté (voir [Profil et horizon](/risque-et-portefeuille/profil-et-horizon)).

## 5. Exemples réels 🌍

- **Les fonds « prudents » de 2022.** De nombreux fonds diversifiés présentés comme prudents ont connu des drawdowns de 10 à 20 % en 2022, avec la baisse simultanée des actions et des obligations (voir [La corrélation entre actions et obligations](/marches-et-instruments/correlation-actions-obligations)).
- **Les stratégies de trading.** Les traders professionnels jugent souvent une stratégie davantage sur son drawdown maximal que sur sa volatilité, car un drawdown trop profond peut entraîner la fermeture du fonds ou la ruine (voir [Le risque de ruine](/risque-et-portefeuille/risque-de-ruine)).

## 6. Passer à la pratique 🛠️

1. **Regarde le drawdown maximal** de chaque placement ou fonds sur au moins 10 à 15 ans, en incluant une crise.
2. **Compare-le à la baisse que tu pourrais supporter.**
3. **Prévois le temps de récupération** : as-tu le temps d'attendre ?
4. **Pour un trader**, fixe une limite de drawdown au-delà de laquelle tu réduis tes positions ou t'arrêtes pour analyser.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Juger un placement sur une période sans crise**, où le drawdown paraît faible.
- **Oublier le temps de récupération.**
- **Surestimer sa tolérance** : une baisse de 40 % sur le papier ne fait pas le même effet que dans la réalité.

## 8. Niveau expert 🎓

- **Le ratio de Calmar.** Il rapporte le rendement annuel au drawdown maximal, une alternative au ratio de Sharpe pour juger les stratégies (voir [Le ratio de Sharpe](/risque-et-portefeuille/sharpe)).
- **Le drawdown attendu.** Même une stratégie au rendement espéré positif connaîtra, par le seul hasard, des drawdowns importants. Plus l'historique est long, plus le drawdown maximal observé a de chances d'être grand : il faut s'attendre à « pire que le pire déjà vu ».

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Drawdown = baisse depuis le dernier sommet.
- Regarde le drawdown maximal et la durée de récupération.
- Compare-le à la baisse que tu peux vraiment supporter.
- Diversification, absence de levier et rééquilibrage le réduisent.

## Conclusion 🏁

Le drawdown est la mesure du risque que l'on ressent dans le ventre. Le connaître à l'avance, c'est se préparer à la vallée avant d'y être, et éviter de vendre au fond. C'est l'un des chiffres les plus utiles pour choisir un placement adapté à soi.

À toi de jouer : trouve le drawdown maximal du CAC 40 depuis 2000 et combien de temps il a fallu pour retrouver le sommet, dividendes compris ou non.

## Sources 📚

- Euronext, S&P Dow Jones Indices, Nikkei : historiques des indices.
- Robert J. Shiller : données historiques du marché américain (Université Yale).
- Terry W. Young, « Calmar Ratio: A Smoother Tool », *Futures*, 1991.
