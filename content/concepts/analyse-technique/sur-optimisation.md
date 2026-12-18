---
titre: "Empiler et sur-optimiser les indicateurs"
emoji: "🥞"
anglais: "indicator stacking and curve fitting"
sousBranche: indicateurs
ordre: 11
nature: piege
niveau: expert
essentiel: true
resume: "Ajouter indicateur sur indicateur et chercher les meilleurs réglages donne l'illusion d'un système infaillible. La plupart des indicateurs disent la même chose, et des réglages trop bien ajustés au passé échouent dès que le marché change."
prerequis: ["backtesting", "moyennes-mobiles"]
lies: ["backtesting", "moyennes-mobiles", "rsi", "macd", "stochastique", "bollinger", "esperance-strategie", "biais-des-figures", "exces-de-confiance", "illusion-de-controle"]
statut: redige
---

Imagine un cuisinier qui, pour une sauce, rajoute des épices à chaque dégustation : un peu de poivre, puis du curry, puis du paprika, puis du citron. À la fin, la sauce a un goût qu'il ne sait plus décrire. Les traders qui empilent les indicateurs font pareil : plus ils en ajoutent, moins ils comprennent ce qu'ils regardent.

## 1. C'est quoi ? 🧩

Deux pièges proches :

- **L'empilement** (*indicator stacking*) : combiner de nombreux indicateurs (moyennes mobiles, RSI, MACD, stochastique, bandes de Bollinger, Ichimoku…) pour « confirmer » un signal.
- **La sur-optimisation** (*curve fitting*, *overfitting*) : régler les paramètres d'un système (durées, seuils) pour qu'il colle au mieux aux données historiques.

Dans les deux cas, le système semble excellent sur le passé… et décevant ensuite.

> **En langage de pro :** *overfitting*, *curve fitting*, *data mining bias*, *degrees of freedom*, *parameter instability*, *robustness*, *multicollinearity*, *kitchen-sink approach*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **C'est l'une des principales causes d'échec** des systèmes de trading vendus ou bricolés par des particuliers.
- **Il donne un faux sentiment de rigueur** : dix indicateurs « confirment » le signal.
- **Il prive de ce qui compte** : une idée simple, comprise, testée, avec une gestion du risque.

## 4. Comment ça marche ⚙️

### Les indicateurs disent presque tous la même chose

La plupart des indicateurs populaires sont des **transformations des mêmes prix passés** :

| Indicateur | Il mesure surtout |
|---|---|
| Moyenne mobile | le niveau moyen récent du prix |
| RSI, stochastique | la position du prix récent dans une fourchette (momentum) |
| MACD | la différence entre deux moyennes mobiles (momentum et tendance) |
| Bandes de Bollinger | la distance à la moyenne en écarts-types (volatilité) |

Ils sont donc **fortement corrélés** : quand le RSI est haut, le stochastique l'est presque toujours, et le prix est au-dessus de ses moyennes. Cinq indicateurs concordants ne sont souvent qu'**un seul signal répété cinq fois**.

### Le coût de chaque paramètre

Chaque réglage ajouté (durée de la moyenne, seuil du RSI, filtre de volume…) est un **degré de liberté** supplémentaire. Avec quelques paramètres, on peut ajuster presque n'importe quelle courbe.

Exemple : une règle avec deux paramètres, chacun testé sur 10 valeurs, donne **100 combinaisons**. Parmi 100 stratégies sans aucun avantage réel, le meilleur ratio de Sharpe attendu sur cinq ans est d'environ 1,1 : il paraît excellent, alors qu'il ne vient que du hasard (voir [Backtesting et ses pièges](/analyse-technique/backtesting)).

### Comment la sur-optimisation se manifeste

1. **Performance en échantillon élevée, hors échantillon décevante.**
2. **Sensibilité aux réglages** : avec 47 jours, ça marche ; avec 50 ou 45, non.
3. **Règles avec beaucoup de conditions** (« si RSI > 62,5 et MACD croisé et volume > 1,37 fois la moyenne… »).
4. **Aucune explication économique** : on ne sait pas pourquoi ça marcherait.
5. **Courbe de gains trop lisse.**

### Les remèdes

- **Peu de paramètres** (idéalement deux ou trois).
- **Raison d'être** : une idée comportementale ou économique claire.
- **Plateaux de robustesse** : performance acceptable pour une plage de valeurs voisines.
- **Test hors échantillon** et **sur d'autres marchés**.
- **Simplicité** : à performances proches, la règle la plus simple l'emporte (rasoir d'Occam).

## 5. Exemples réels 🌍

- **Les « robots » de trading** vendus aux particuliers affichent souvent des backtests spectaculaires obtenus par optimisation de réglages sur un historique limité.
- **Les moyennes mobiles « magiques »** (à 13 jours, à 47 jours…) sont régulièrement présentées après avoir été sélectionnées dans l'historique.
- **Les fonds quantitatifs sérieux** font l'inverse : ils cherchent des règles simples, robustes à de petits changements de paramètres, soutenues par des hypothèses économiques et testées hors échantillon.

## 6. Passer à la pratique 🛠️

1. **Limite-toi à un indicateur de tendance, un de volatilité, éventuellement un de momentum**, chacun avec une fonction claire.
2. **Écris pourquoi chaque indicateur est là** et ce qu'il t'apporte de nouveau.
3. **Garde les réglages standards** (14, 20, 50, 200) sauf raison solide.
4. **Teste la sensibilité** : change chaque paramètre de 20 % et regarde si le résultat s'effondre.
5. **Teste hors échantillon.**
6. **Supprime tout ce que tu ne sais pas expliquer.**
7. **Préfère améliorer la gestion du risque** plutôt que de chercher un signal « parfait ».

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Ajouter un indicateur à chaque perte.**
- **Chercher le meilleur réglage** sur la période qu'on a sous les yeux.
- **Croire que la confirmation par plusieurs indicateurs réduit le risque.**
- **Confondre complexité et sophistication.**

## 8. Niveau expert 🎓

- **Le compromis biais-variance.** Un modèle trop complexe a un faible biais en échantillon mais une grande variance hors échantillon : en finance, où le rapport signal/bruit est très faible, la simplicité est un atout.
- **La multicolinéarité.** Dans une régression ou un système combiné, des variables très corrélées n'ajoutent presque pas d'information et rendent les coefficients instables.
- **La théorie de l'apprentissage.** Plus la classe de règles testées est riche, plus l'écart attendu entre performance observée et performance réelle est grand ; des méthodes de validation (validation croisée purgée, *walk-forward*) cherchent à le contrôler (López de Prado, 2018).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Plusieurs indicateurs concordants ne sont souvent qu'un seul signal répété.
- Chaque paramètre ajouté augmente le risque de sur-ajustement.
- Cherche des plateaux, pas des pics.
- Simplicité, logique, test hors échantillon.

## Conclusion 🏁

Un système compliqué rassure ; un système simple dure. La tentation d'ajouter une couche de plus est celle de l'excès de confiance : elle cache souvent un manque d'avantage réel. La meilleure défense est de faire court, de tester sévèrement, et d'accepter qu'un système moyen, bien géré, vaut mieux qu'un système parfait seulement sur le papier.

À toi de jouer : liste tous les indicateurs de ton graphique. Pour chacun, écris ce qu'il mesure et ce qu'il t'apporte que les autres ne te donnent pas.

## Sources 📚

- David Aronson, *Evidence-Based Technical Analysis* (2007).
- Marcos López de Prado, *Advances in Financial Machine Learning* (2018).
- David Bailey, Jonathan Borwein, Marcos López de Prado et Qiji Zhu, « Pseudo-Mathematics and Financial Charlatanism », *Notices of the AMS*, 2014.
- Campbell Harvey, Yan Liu et Heqing Zhu, « … and the Cross-Section of Expected Returns », *Review of Financial Studies*, 2016.
