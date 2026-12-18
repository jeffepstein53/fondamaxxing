---
titre: "Ratio risque/rendement"
emoji: "⚖️"
anglais: "risk/reward ratio"
sousBranche: pratique-du-trading
ordre: 3
nature: indicateur
niveau: intermediaire
essentiel: true
resume: "Ce que tu peux gagner par rapport à ce que tu risques de perdre sur une opération. Un ratio de 3 pour 1 permet d'être rentable en ne gagnant qu'une fois sur quatre : mais plus l'objectif est lointain, moins il a de chances d'être atteint."
prerequis: ["entree-stop-objectif"]
lies: ["entree-stop-objectif", "esperance-strategie", "regle-du-1-pourcent", "taille-de-position", "stop-loss", "plan-de-trading", "critere-de-kelly", "supports-resistances"]
statut: redige
---

Imagine un pari : si tu gagnes, tu empoches 30 € ; si tu perds, tu en perds 10 €. Même si tu ne gagnes qu'une fois sur quatre, tu fais un bénéfice : sur 4 paris, tu gagnes 30 € une fois et tu perds 10 € trois fois, soit 0 € au total. Au-dessus de ce taux de réussite, tu gagnes de l'argent. C'est la logique du **ratio risque/rendement**.

## 1. C'est quoi ? 🧩

Le **ratio risque/rendement** (ou **gain/risque**) est le rapport entre **ce que tu espères gagner** et **ce que tu acceptes de perdre** sur une opération :

**ratio = (objectif − entrée) ÷ (entrée − stop)** pour un achat.

On l'exprime souvent en multiples du risque, noté **R** : un risque de 1 R perdu, un gain de 3 R espéré, soit un **ratio de 3 pour 1**.

> **En langage de pro :** *risk/reward ratio (R/R)*, *reward-to-risk*, *R-multiple*, *breakeven win rate*, *expectancy*, *profit factor*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Il filtre les mauvais trades** : un trade avec un gain potentiel inférieur au risque exige un taux de réussite très élevé.
- **Il relie le taux de réussite à la rentabilité** : on peut perdre souvent et être rentable.
- **Il est un des deux piliers de l'espérance** d'une stratégie, avec le taux de réussite (voir [Espérance d'une stratégie](/analyse-technique/esperance-strategie)).

## 4. Comment ça marche ⚙️

### Le taux de réussite minimal

Pour être à l'équilibre (avant frais), il faut :

**taux de réussite minimal = 1 ÷ (1 + ratio)**

| Ratio gain/risque | Taux de réussite minimal |
|---|---|
| 0,5 pour 1 | 66,7 % |
| 1 pour 1 | 50 % |
| 2 pour 1 | 33,3 % |
| 3 pour 1 | 25 % |
| 4 pour 1 | 20 % |

Plus le ratio est élevé, moins il faut gagner souvent.

### Le piège : un ratio élevé n'est pas gratuit

Un objectif très lointain est atteint moins souvent. Il n'existe pas de ratio « bon » dans l'absolu : ce qui compte est la **combinaison** taux de réussite et ratio.

Exemples d'espérance par trade (en R), avant frais :

| Taux de réussite | Ratio | Espérance |
|---|---|---|
| 40 % | 2 pour 1 | 0,4 × 2 − 0,6 = **+ 0,2 R** |
| 35 % | 3 pour 1 | 0,35 × 3 − 0,65 = **+ 0,4 R** |
| 60 % | 0,5 pour 1 | 0,6 × 0,5 − 0,4 = **− 0,1 R** |
| 25 % | 3 pour 1 | 0,25 × 3 − 0,75 = **0 R** |

Une stratégie qui gagne 60 % du temps peut perdre de l'argent si ses gains sont petits et ses pertes grandes (comme la martingale, voir [La martingale](/risque-et-portefeuille/martingale)).

### L'impact des frais

Avec des frais et du glissement de 0,05 R par trade, une espérance de + 0,2 R tombe à + 0,15 R : un quart de l'avantage a disparu. Sur de petits ratios et de nombreuses opérations, les frais pèsent lourd.

### Les séries de pertes quand le taux de réussite est bas

Avec 25 % de trades gagnants, la probabilité de perdre 10 fois de suite est de 0,75¹⁰ ≈ **5,6 %** à chaque point de départ : sur plusieurs centaines de trades, une telle série est probable (voir [Gérer le stress et les séries de pertes](/finance-comportementale/series-de-pertes)). Un ratio élevé avec peu de réussite demande donc une grande solidité psychologique.

### Calcul dans la pratique

Entrée 105,5, stop 103,0, objectif 115 : ratio = 9,5 ÷ 2,5 = **3,8**. Taux de réussite minimal = 1 ÷ 4,8 ≈ **21 %**. Il faudrait ensuite estimer, avec des données, la probabilité réaliste d'atteindre 115 avant 103 (voir [Backtesting et ses pièges](/analyse-technique/backtesting)).

## 5. Exemples réels 🌍

- **Le suivi de tendance** accepte un faible taux de réussite (30 à 40 %) avec des gains moyens bien supérieurs aux pertes moyennes.
- **Le retour à la moyenne à court terme** a souvent des taux de réussite élevés (60 à 80 %) mais des ratios inférieurs à 1 : une perte occasionnelle efface beaucoup de petits gains.
- **Les options vendues** ressemblent à ce second profil : peu de gains par trade, de rares grosses pertes (voir [Couvrir un portefeuille](/risque-et-portefeuille/couvrir-un-portefeuille)).

## 6. Passer à la pratique 🛠️

1. **Calcule le ratio avant d'entrer**, avec des prix réalistes.
2. **Rejette les trades dont le ratio est inférieur à 1,5 ou 2**, sauf si ton taux de réussite historique est très élevé.
3. **Estime ton taux de réussite sur ton propre historique**, pas sur des estimations optimistes.
4. **Combine les deux** dans l'espérance (voir [Espérance d'une stratégie](/analyse-technique/esperance-strategie)).
5. **Ne fixe pas un objectif irréaliste** pour gonfler le ratio : le marché ne le respectera pas.
6. **Intègre les frais** dans le calcul.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Se concentrer sur le ratio** en oubliant le taux de réussite.
- **Prendre un ratio de 5 pour 1 pour un avantage** alors que l'objectif est atteint très rarement.
- **Ajuster le stop ou l'objectif après coup** pour que le ratio paraisse bon.
- **Ne pas tenir compte du glissement.**

## 8. Niveau expert 🎓

- **Facteur de profit.** Le *profit factor* est le rapport entre les gains totaux et les pertes totales : pour 40 % de réussite à 2 pour 1, il vaut (0,4 × 2) ÷ (0,6 × 1) ≈ 1,33.
- **Distribution des gains.** Dans la réalité, les gains et les pertes ne sont pas constants : certaines opérations rapportent bien plus que le ratio prévu, d'autres sortent avec un glissement important. Il faut calculer le gain moyen et la perte moyenne réels.
- **Lien avec la taille de position.** Une stratégie à fort ratio et faible taux de réussite appelle des tailles plus modestes pour survivre aux séries de pertes (voir [Le critère de Kelly](/risque-et-portefeuille/critere-de-kelly)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Taux de réussite minimal = 1 ÷ (1 + ratio).
- Un ratio élevé n'est pas gratuit : il baisse le taux de réussite.
- Compte les frais.
- Juge sur des données réelles, pas sur des espoirs.

## Conclusion 🏁

Le ratio risque/rendement te libère d'une illusion : on peut perdre souvent et gagner de l'argent, ou gagner souvent et en perdre. Il ne se juge pas seul : il s'associe au taux de réussite et aux frais pour dire si une stratégie a un avantage réel.

À toi de jouer : pour tes 20 derniers trades, calcule ton taux de réussite, le gain moyen et la perte moyenne, puis l'espérance par trade.

## Sources 📚

- Van K. Tharp, *Trade Your Way to Financial Freedom* (2006).
- Ralph Vince, *The Mathematics of Money Management* (1992).
- Alexander Elder, *Come into My Trading Room* (2002).
- Curtis Faith, *Way of the Turtle* (2007).
