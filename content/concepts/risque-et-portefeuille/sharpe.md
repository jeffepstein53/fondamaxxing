---
titre: "Ratio de Sharpe"
emoji: "🎯"
anglais: "Sharpe ratio"
sousBranche: mesures
ordre: 2
nature: indicateur
niveau: intermediaire
essentiel: true
resume: "Le rendement obtenu au-delà du placement sans risque, divisé par la volatilité : combien tu as gagné pour chaque unité de risque prise. L'outil de base pour comparer des placements."
prerequis: ["volatilite", "rendement-et-risque"]
lies: ["volatilite", "sortino", "drawdown", "alpha", "beta", "frontiere-efficiente", "medaf", "biais-du-survivant", "frais"]
statut: redige
---

Imagine deux livreurs. Le premier livre 100 colis par jour en conduisant prudemment. Le second en livre 120, mais il grille des feux rouges et frôle l'accident toutes les heures. Lequel est le meilleur livreur ? Pour juger, il ne suffit pas de compter les colis : il faut regarder le risque pris pour y arriver. Le **ratio de Sharpe** fait exactement ce travail pour les placements.

## 1. C'est quoi ? 🧩

Le **ratio de Sharpe** mesure **le rendement obtenu en plus du placement sans risque, pour chaque unité de volatilité supportée**.

**Sharpe = (rendement du placement − rendement sans risque) ÷ volatilité**

- Le **rendement sans risque** est celui d'un placement quasi sans risque de perte, comme un fonds monétaire ou un titre d'État à court terme.
- La différence s'appelle le **rendement excédentaire** : ce que t'a rapporté le fait de prendre un risque.

Imaginé par William Sharpe en 1966, prix Nobel d'économie en 1990.

> **En langage de pro :** *Sharpe ratio*, *risk-adjusted return*, *excess return*, *risk-free rate*, *reward-to-variability ratio*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Il permet de comparer des placements au risque différent** sur une même échelle.
- **Il démasque les rendements obtenus par simple prise de risque** : un fonds qui gagne plus en prenant beaucoup plus de risque n'est pas forcément meilleur.
- **C'est l'indicateur standard** des gérants, des sélectionneurs de fonds et des investisseurs institutionnels.

## 4. Comment ça marche ⚙️

### Un exemple

Avec un rendement sans risque de 3 % :

| Placement | Rendement annuel | Volatilité | Ratio de Sharpe |
|---|---|---|---|
| Fonds A | 8 % | 10 % | (8 − 3) ÷ 10 = **0,50** |
| Fonds B | 12 % | 25 % | (12 − 3) ÷ 25 = **0,36** |
| Fonds C | 6 % | 4 % | (6 − 3) ÷ 4 = **0,75** |

Le fonds B rapporte le plus, mais c'est le fonds C qui rémunère le mieux chaque unité de risque. Un investisseur pourrait même, en théorie, combiner C avec un peu de levier pour viser le rendement de B avec moins de risque.

### Lire un ratio de Sharpe

Ordres de grandeur indicatifs, sur longue période :

- **Autour de 0,2 à 0,5** : fréquent pour un grand indice d'actions sur longue période.
- **Au-dessus de 1** : excellent et rare de façon durable.
- **Au-dessus de 2 ou 3 de façon régulière** : suspect. Il faut chercher le risque caché, ou la fraude.

Ces seuils dépendent fortement de la période étudiée [à vérifier à la source].

### Annualiser

Un ratio calculé sur des données mensuelles s'annualise en le multipliant par √12 (environ 3,46) : un Sharpe mensuel de 0,15 correspond à environ 0,52 par an.

## 5. Exemples réels 🌍

- **La sélection de fonds.** Les plateformes d'analyse de fonds affichent le ratio de Sharpe à côté des performances pour permettre la comparaison.
- **Madoff.** Les rendements annoncés étaient étonnamment réguliers, avec une volatilité très faible : un ratio de Sharpe anormalement élevé, qui aurait dû alerter. Il s'agissait d'une fraude.
- **Les ventes d'options.** Une stratégie qui vend des options gagne un peu presque chaque mois : son ratio de Sharpe paraît excellent… jusqu'au krach, qui efface des années de gains (voir [Les cygnes noirs](/risque-et-portefeuille/cygnes-noirs)).

## 6. Passer à la pratique 🛠️

1. **Compare des fonds de même catégorie** sur la même période, frais déduits (voir [Les frais](/marches-et-instruments/frais)).
2. **Prends une période longue**, qui inclut au moins une crise.
3. **Regarde aussi le drawdown maximal** : le Sharpe ne dit pas jusqu'où on peut tomber (voir [Le drawdown](/risque-et-portefeuille/drawdown)).
4. **Méfie-toi des ratios trop beaux**, surtout pour des placements peu liquides dont le prix est estimé plutôt que coté.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Comparer des Sharpe calculés sur des périodes différentes.**
- **Oublier qu'il repose sur la volatilité**, qui traite pareil les hausses et les baisses, et ignore les risques extrêmes.
- **Croire qu'un Sharpe passé élevé se reproduira.**
- **Se laisser séduire par des prix lissés** : un actif non coté, valorisé rarement, paraît moins volatil qu'il ne l'est.

## 8. Niveau expert 🎓

- **Le Sharpe et le hasard.** Pour distinguer un vrai talent du hasard, il faut beaucoup d'années : approximativement, la significativité statistique vaut Sharpe × √(nombre d'années). Avec un ratio de 0,5, il faut environ 16 ans pour atteindre un seuil statistique courant ; avec 0,3, plus de 40 ans.
- **Le Sharpe « dégonflé ».** Quand on teste des centaines de stratégies, la meilleure a forcément un beau Sharpe par chance. David Bailey et Marcos López de Prado ont proposé un *deflated Sharpe ratio* qui corrige ce biais.
- **Les alternatives.** Le ratio de Sortino ne pénalise que la volatilité à la baisse (voir [Le ratio de Sortino](/risque-et-portefeuille/sortino)) ; le ratio de Calmar rapporte le rendement au drawdown maximal ; le ratio d'information mesure la performance par rapport à un indice de référence.
- **Le lien avec la frontière efficiente.** Dans la théorie du portefeuille, le portefeuille qui maximise le Sharpe est le **portefeuille tangent** (voir [La frontière efficiente](/risque-et-portefeuille/frontiere-efficiente)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Sharpe = rendement excédentaire ÷ volatilité.
- Il compare des placements au risque différent.
- Compare sur la même période, frais déduits, crise incluse.
- Trop beau pour être vrai ? Cherche le risque caché.

## Conclusion 🏁

Le ratio de Sharpe pose la bonne question : combien as-tu été payé pour le risque que tu as pris ? Il ne dit pas tout, mais il évite l'erreur la plus courante, celle de juger un placement sur son seul rendement. Combine-le avec le drawdown et un peu de bon sens, et tu auras déjà un regard de professionnel.

À toi de jouer : calcule le ratio de Sharpe sur 10 ans de deux fonds de ton contrat, avec le taux d'un fonds monétaire comme rendement sans risque.

## Sources 📚

- William F. Sharpe, « Mutual Fund Performance », *Journal of Business*, 1966.
- William F. Sharpe, « The Sharpe Ratio », *Journal of Portfolio Management*, 1994.
- Andrew Lo, « The Statistics of Sharpe Ratios », *Financial Analysts Journal*, 2002.
- David H. Bailey et Marcos López de Prado, « The Deflated Sharpe Ratio », *Journal of Portfolio Management*, 2014.
