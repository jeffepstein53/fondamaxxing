---
titre: "Espérance d'une stratégie"
emoji: "🧮"
anglais: "strategy expectancy"
sousBranche: pratique-du-trading
ordre: 4
nature: indicateur
niveau: intermediaire
essentiel: true
resume: "Le gain moyen que rapporte une stratégie par opération, en tenant compte du taux de réussite, du gain moyen et de la perte moyenne, frais compris. Positive, elle donne un avantage ; mais il faut beaucoup d'opérations pour la distinguer du hasard."
prerequis: ["ratio-risque-rendement"]
lies: ["ratio-risque-rendement", "regle-du-1-pourcent", "backtesting", "critere-de-kelly", "risque-de-ruine", "plan-de-trading", "journal-de-trading", "sharpe", "sur-optimisation"]
statut: redige
---

Imagine un casino. Chaque partie de roulette n'est pas perdue d'avance pour le joueur, mais, au bout de milliers de parties, la banque gagne parce que chaque pari a, en moyenne, une espérance légèrement négative pour le joueur. Le trader qui veut durer doit se placer du bon côté de ce calcul : avoir une **espérance positive**.

## 1. C'est quoi ? 🧩

L'**espérance** (*expectancy*) d'une stratégie est **le résultat moyen attendu par opération**.

**Espérance = (taux de réussite × gain moyen) − (taux d'échec × perte moyenne)**

On l'exprime souvent en **R** (multiples du risque par trade). Elle intègre le ratio risque/rendement et le taux de réussite (voir [Ratio risque/rendement](/analyse-technique/ratio-risque-rendement)), et doit être calculée **après frais et glissement**.

> **En langage de pro :** *expectancy*, *edge*, *profit factor*, *R-multiple*, *SQN*, *sample size*, *statistical significance*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **C'est la mesure de base de l'avantage d'une stratégie** : positive, elle gagne en moyenne ; négative, elle perd.
- **Elle permet de comparer des stratégies** à taux de réussite et ratios très différents.
- **Elle permet de calculer les tailles de position** adaptées (voir [Le critère de Kelly](/risque-et-portefeuille/critere-de-kelly)).
- **Elle empêche de se laisser séduire par un taux de réussite élevé** sans regarder les pertes.

## 4. Comment ça marche ⚙️

### Un exemple

Sur 100 trades, tu gagnes 40 fois en moyenne 2 R et tu perds 60 fois en moyenne 1 R.

- Espérance = 0,4 × 2 − 0,6 × 1 = **+ 0,2 R par trade**.
- Avec un risque de 1 % du capital par trade (1 R = 1 %), cela fait environ **+ 0,2 %** du capital par trade, soit **+ 20 %** sur 100 trades (sans compter la capitalisation).
- Avec 0,05 R de frais par trade, l'espérance nette est de **+ 0,15 R**.

### Le facteur de profit

Gains totaux ÷ pertes totales : (0,4 × 2) ÷ (0,6 × 1) ≈ **1,33** pour l'exemple. Une stratégie rentable a un facteur de profit supérieur à 1 ; au-dessus de 2, on se méfie souvent d'un sur-ajustement.

### Le problème de l'échantillon

Une espérance observée sur peu d'opérations est très incertaine. Avec 40 % de réussite et des gains de 2 R, l'écart-type d'un trade est d'environ 1,47 R. L'erreur d'estimation de la moyenne sur 100 trades est donc d'environ 0,15 R, presque égale à l'espérance elle-même (0,2 R) : le résultat est difficile à distinguer du hasard.

Pour que l'espérance estimée soit environ deux fois supérieure à son incertitude, il faut environ **216 trades** (calcul : (2 × 1,47 ÷ 0,2)² ≈ 216). Sur des stratégies de long terme qui font quelques dizaines de trades par an, cela demande des années.

### Le « System Quality Number »

Van Tharp propose un indicateur de qualité, le **SQN** = √(nombre de trades) × espérance ÷ écart-type. Pour l'exemple : √100 × 0,2 ÷ 1,47 ≈ **1,36**. Selon sa grille, un SQN entre 1,6 et 1,9 est « sous la moyenne », entre 2,0 et 2,4 « moyen », au-delà de 3 « excellent » [à vérifier à la source : Tharp]. Ce sont des repères de praticien, non des seuils scientifiques.

## 5. Exemples réels 🌍

- **Les fonds de suivi de tendance** ont une espérance par trade faible, un taux de réussite d'environ 35 à 45 % et des gains moyens supérieurs aux pertes [à vérifier à la source].
- **Les vendeurs d'options** ont un taux de réussite très élevé et une espérance fragile, avec des queues de pertes importantes (voir [Les cygnes noirs](/risque-et-portefeuille/cygnes-noirs)).
- **Les traders particuliers** qui n'ont jamais mesuré leur espérance ne savent souvent pas s'ils ont un avantage.

## 6. Passer à la pratique 🛠️

1. **Tiens un journal** avec le résultat de chaque trade en R, frais compris (voir [Journal de trading](/analyse-technique/journal-de-trading)).
2. **Calcule tes statistiques** : taux de réussite, gain moyen, perte moyenne, espérance, facteur de profit, pire série de pertes.
3. **Attends un échantillon suffisant** avant de conclure : au moins 100, idéalement 200 à 300 trades.
4. **Compare à l'historique du backtest** : s'écarte-t-il fortement ? (voir [Backtesting et ses pièges](/analyse-technique/backtesting))
5. **Améliore l'espérance par les frais et l'exécution** autant que par les signaux.
6. **Ne change pas de stratégie à chaque petite série de pertes** : vérifie qu'elle reste dans la norme attendue.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Calculer l'espérance sans frais.**
- **Conclure avec trop peu de trades.**
- **Ne regarder que le taux de réussite.**
- **Confondre espérance mesurée et espérance réelle** (qui peut être plus faible, à cause du sur-ajustement).
- **Oublier la variabilité** : même une espérance positive connaît de longues séries de pertes.

## 8. Niveau expert 🎓

- **Distribution et queues.** Les résultats de trades ont rarement une distribution normale ; les gains extrêmes ou les pertes extrêmes dominent parfois l'espérance, ce qui exige des méthodes robustes (médiane, tests non paramétriques, simulation par ré-échantillonnage).
- **Espérance et croissance du capital.** Une espérance positive ne garantit pas la croissance si les mises sont trop grandes : la croissance géométrique dépend de la fraction du capital engagée (voir [Le critère de Kelly](/risque-et-portefeuille/critere-de-kelly)).
- **Espérance conditionnelle.** Certaines stratégies n'ont d'avantage que dans certains régimes de marché ; l'espérance moyenne masque ces différences.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Espérance = réussite × gain moyen − échec × perte moyenne, frais compris.
- Elle exige des centaines de trades pour être fiable.
- Mesure-la en R dans un journal.
- Même une espérance positive connaît de longues séries de pertes.

## Conclusion 🏁

L'espérance est la boussole d'une stratégie : elle dit si, en moyenne, tu es du bon côté du jeu. Elle n'est utile que si elle est calculée honnêtement, sur assez de données, frais compris. Beaucoup de traders découvrent, en la calculant enfin, qu'ils n'avaient jamais eu d'avantage, ou que celui-ci venait de leurs frais.

À toi de jouer : calcule l'espérance de tes 30 derniers trades, en R, frais compris, et compare-la à ce que ton plan prévoyait.

## Sources 📚

- Van K. Tharp, *Trade Your Way to Financial Freedom* (2006) ; *Van Tharp's Definitive Guide to Position Sizing* (2008).
- Ralph Vince, *The Mathematics of Money Management* (1992).
- Edward O. Thorp, « The Kelly Criterion in Blackjack, Sports Betting and the Stock Market », 1997.
- David Aronson, *Evidence-Based Technical Analysis* (2007).
