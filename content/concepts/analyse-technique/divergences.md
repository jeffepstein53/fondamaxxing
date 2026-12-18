---
titre: "Divergences"
emoji: "🔀"
anglais: "divergences between price and indicators"
sousBranche: indicateurs
ordre: 10
nature: concept
niveau: intermediaire
essentiel: false
resume: "Quand le prix fait un nouveau sommet mais que l'indicateur n'y parvient pas (ou l'inverse au creux), l'élan s'essouffle. La divergence est un avertissement : elle peut durer longtemps et n'annonce pas toujours un retournement."
prerequis: ["rsi", "structure-de-marche"]
lies: ["rsi", "macd", "stochastique", "structure-de-marche", "theorie-de-dow", "volume", "largeur-de-marche", "tendance", "fausses-cassures"]
statut: redige
---

Imagine un cycliste qui monte une côte. Au début, il pédale fort. Vers le sommet, il avance encore, mais pédale visiblement moins fort. Le paysage dit qu'il progresse, ses jambes disent qu'il s'essouffle. Une **divergence** est ce décalage entre ce que fait le prix (il monte encore) et ce que dit l'élan (il faiblit).

## 1. C'est quoi ? 🧩

Une **divergence** est un **désaccord entre le prix et un indicateur** (RSI, MACD, stochastique, volume, largeur de marché).

| Type | Prix | Indicateur | Lecture usuelle |
|---|---|---|---|
| **Divergence baissière (régulière)** | nouveau sommet plus haut | sommet plus bas | élan haussier qui s'essouffle |
| **Divergence haussière (régulière)** | nouveau creux plus bas | creux plus haut | élan baissier qui s'essouffle |
| **Divergence cachée haussière** | creux plus haut | creux plus bas | poursuite possible de la hausse |
| **Divergence cachée baissière** | sommet plus bas | sommet plus haut | poursuite possible de la baisse |

> **En langage de pro :** *divergence*, *regular / hidden divergence*, *non-confirmation*, *momentum divergence*, *breadth divergence*, *negative divergence*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elle signale un affaiblissement** de la tendance avant que le prix ne se retourne, parfois.
- **Elle illustre le principe de confirmation** de Dow : un mouvement fiable est confirmé par d'autres mesures (voir [Théorie de Dow](/analyse-technique/theorie-de-dow)).
- **Elle est très populaire**, mais aussi très trompeuse quand on en abuse.

## 4. Comment ça marche ⚙️

### Un exemple de divergence baissière avec le RSI

- Premier sommet du prix à 100 : RSI à 78.
- Le prix recule, puis monte à un nouveau sommet à 104 : le RSI n'atteint que 68.

Le prix est plus haut (+ 4 %), mais l'élan mesuré par le RSI est plus bas : **divergence baissière**. Les acheteurs ont fait monter le prix avec moins de force.

### Pourquoi elle est difficile à utiliser

- **Elle peut durer très longtemps** : dans de fortes tendances, un indicateur borné comme le RSI forme souvent des sommets de plus en plus bas pendant que le prix monte encore.
- **Elle se repère après coup** : on voit toujours très bien la divergence sur un graphique terminé, moins en temps réel.
- **Plusieurs divergences peuvent se succéder** avant le retournement.
- **Elle est subjective** : quels sommets compare-t-on ? sur quelle échelle ?

### Comment l'utiliser plus prudemment

1. **Attends une confirmation** par le prix : cassure du dernier creux, de la ligne de tendance ou clôture sous une moyenne (voir [Structure de marché](/analyse-technique/structure-de-marche)).
2. **Utilise-la dans un contexte** : au niveau d'une résistance importante, sur une échelle de temps plus longue.
3. **Combine-la avec le volume** : un sommet sur volume faible renforce l'idée d'essoufflement (voir [Volume](/analyse-technique/volume)).
4. **Prends-la comme une alerte de risque** (réduire une position, resserrer un stop), plutôt que comme un signal de vente de tout.

### Les divergences sur la largeur de marché

Un indice peut atteindre un nouveau sommet alors que moins de titres l'accompagnent : c'est une divergence de **largeur** (voir [Largeur de marché](/analyse-technique/largeur-de-marche)), souvent évoquée avant des phases de faiblesse.

### Ce que disent les études

Les résultats sur les divergences sont peu concluants ; certaines études n'en trouvent pas de valeur ajoutée par rapport aux signaux de tendance simples [à vérifier à la source]. Beaucoup de traders les utilisent surtout pour la gestion du risque.

## 5. Exemples réels 🌍

- **2000 et 2007.** Avant les sommets de la bulle internet et de 2007, des divergences de momentum et de largeur ont été observées sur de nombreux graphiques ; elles ont été visibles des mois avant la baisse [à vérifier à la source], et d'autres divergences de la même époque ont précédé de nouvelles hausses.
- **Les marchés haussiers longs** (2013-2017, 2020-2021) ont connu plusieurs divergences baissières successives sans retournement.
- **En range**, les divergences sur les extrêmes donnent de meilleurs résultats d'ensemble, avec des faux signaux fréquents.

## 6. Passer à la pratique 🛠️

1. **Repère la divergence** entre deux sommets (ou creux) successifs, sur une échelle significative.
2. **Ne l'utilise pas seule** : exige un signal du prix.
3. **Définis à l'avance** ce qui invalide la divergence (nouveau sommet du prix confirmé par l'indicateur).
4. **Réduis ou protège** une position plutôt que de basculer à contre-tendance sans précaution.
5. **Compte les divergences ratées** pour connaître ton taux de réussite réel.
6. **N'en cherche pas partout** : plus tu en cherches, plus tu en trouves (voir [Voir des figures partout](/analyse-technique/biais-des-figures)).

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Vendre dès qu'une divergence apparaît.**
- **Ignorer la tendance de l'échelle supérieure.**
- **Dessiner la divergence après coup**, en choisissant les points qui l'illustrent.
- **Confondre divergence cachée et divergence régulière.**

## 8. Niveau expert 🎓

- **Information contenue.** Une divergence signifie que la dernière impulsion du prix a été plus faible en vitesse que la précédente ; l'information utile est la baisse de la vitesse, que d'autres mesures (volatilité réalisée, pente) captent aussi.
- **Lien avec la microstructure.** Une hausse sur volume décroissant peut refléter la raréfaction des acheteurs, mais aussi des facteurs saisonniers ou de calendrier.
- **Évaluation rigoureuse.** Pour tester des divergences, il faut des critères algorithmiques précis (définition des sommets, fenêtre, seuils) et des tests hors échantillon (voir [Backtesting et ses pièges](/analyse-technique/backtesting)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Divergence = le prix monte, l'élan baisse (ou l'inverse).
- C'est une alerte, pas un ordre de vente.
- Attends une confirmation par le prix.
- Elle peut durer très longtemps.

## Conclusion 🏁

Les divergences sont à l'analyse technique ce que les voyants du tableau de bord sont à la voiture : elles signalent qu'il faut regarder de plus près, pas que le moteur va lâcher. Utilisées pour ajuster son risque, elles rendent service ; utilisées pour parier à contre-courant, elles coûtent cher.

À toi de jouer : trouve trois divergences baissières du RSI sur un graphique de ton choix et regarde ce que le prix a fait dans les 20 séances suivantes.

## Sources 📚

- John Murphy, *Technical Analysis of the Financial Markets* (1999).
- Martin Pring, *Technical Analysis Explained* (4ᵉ édition, 2002).
- Charles Dow, éditoriaux du *Wall Street Journal* (1900-1902) sur la confirmation entre indices.
- Cheol-Ho Park et Scott Irwin, « What Do We Know About the Profitability of Technical Analysis? », *Journal of Economic Surveys*, 2007.
