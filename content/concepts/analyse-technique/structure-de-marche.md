---
titre: "Structure de marché : sommets et creux"
emoji: "🏔️"
anglais: "market structure: swing highs and swing lows"
sousBranche: tendances-et-structure
ordre: 4
nature: concept
niveau: intermediaire
essentiel: true
resume: "La suite de sommets et de creux successifs d'un marché décrit sa structure. Tant que les sommets et creux montent, la tendance est haussière ; quand un creux important est cassé, la structure est remise en cause."
prerequis: ["tendance", "supports-resistances"]
lies: ["tendance", "supports-resistances", "pullbacks", "fausses-cassures", "price-action", "theorie-de-dow", "multi-unites-de-temps", "lignes-de-tendance", "entree-stop-objectif"]
statut: redige
---

Imagine un escalier en colimaçon : à chaque palier, on monte un peu, puis on tourne, puis on monte encore. Même si le chemin n'est pas droit, chaque palier est plus haut que le précédent. Si un jour tu te retrouves à un palier plus bas que le précédent, tu sais que l'ascension s'est arrêtée. La **structure de marché** lit les prix de cette manière : palier après palier.

## 1. C'est quoi ? 🧩

La **structure de marché** est **la séquence des points de retournement significatifs** d'un prix : ses **sommets** (*swing highs*) et ses **creux** (*swing lows*).

Un **sommet significatif** est un point plus haut que les points voisins de chaque côté ; un **creux significatif** est un point plus bas que les voisins. Plus l'échelle de temps est longue, plus le point est important.

| Structure | Sommets | Creux | Lecture |
|---|---|---|---|
| **Haussière** | de plus en plus hauts (HH) | de plus en plus hauts (HL) | les acheteurs dominent |
| **Baissière** | de plus en plus bas (LH) | de plus en plus bas (LL) | les vendeurs dominent |
| **Latérale** | à peu près identiques | à peu près identiques | équilibre |

> **En langage de pro :** *market structure*, *swing high / swing low*, *higher high (HH)*, *higher low (HL)*, *lower high (LH)*, *lower low (LL)*, *break of structure (BOS)*, *change of character (CHoCH)*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elle donne une définition objective de la tendance**, au lieu d'une impression.
- **Elle indique où placer un stop** : sous le dernier creux significatif d'une tendance haussière, au-dessus du dernier sommet d'une tendance baissière.
- **Elle signale un changement de régime** : la cassure d'un creux clé met en question la tendance.
- **Elle rend le plan de trading vérifiable** : « Je suis acheteur tant que le creux de 108 tient ».

## 4. Comment ça marche ⚙️

### Un exemple pas à pas

Un titre : creux à 100, sommet à 110, creux à 104, sommet à 115, creux à 108.

1. **Premier mouvement** : de 100 à 110.
2. **Repli** à 104 (creux plus haut que 100) : première confirmation.
3. **Hausse** à 115 (sommet plus haut que 110) : deuxième confirmation.
4. **Repli** à 108 (creux plus haut que 104) : la structure est haussière.
5. **Si le prix clôture sous 108**, il a cassé le dernier creux significatif : la structure haussière est mise en question. Il peut s'agir d'un simple repli plus profond ou du début d'un retournement.

Le repli de 115 à 108 représente 7 des 15 points du dernier mouvement de 100 à 115 (environ 47 %), un retracement fréquent (voir [Pullbacks et retracements](/analyse-technique/pullbacks)).

### Identifier les points de retournement

Une règle simple, dite des « fractales » : un sommet est un point plus haut que les **N** bougies qui le précèdent et que les **N** qui le suivent (par exemple N = 2 à 5, selon l'échelle). Un creux suit la règle inverse. Le point n'est **confirmé** qu'après N périodes : il y a donc un retard inévitable.

### Changement de structure

- **Dans une tendance haussière**, un creux qui descend sous le précédent creux significatif est un premier signal d'affaiblissement.
- **Si un sommet plus bas** se forme ensuite (le prix ne retrouve pas le sommet précédent), le signal se renforce.
- **Dans la tendance baissière**, l'inverse.

Certains traders utilisent des termes comme *break of structure* (poursuite de la tendance) et *change of character* (premier signe de retournement), issus de la communauté des « smart money concepts ». Ce vocabulaire est répandu en ligne, mais il n'est pas validé par des études rigoureuses ; il renomme surtout des idées classiques de la théorie de Dow [à vérifier à la source].

### La structure à plusieurs échelles

Une même série de prix a une structure à chaque échelle : un creux à l'échelle journalière peut être un simple « bruit » à l'échelle hebdomadaire (voir [Analyse multi-unités de temps](/analyse-technique/multi-unites-de-temps)).

## 5. Exemples réels 🌍

- **Les grandes tendances haussières** des indices actions montrent des séries de sommets et creux ascendants, avec des corrections de 5 à 10 % qui ne cassent pas la structure de long terme.
- **Les retournements de 2000 et de 2007** ont été précédés de sommets plus bas et de la cassure de creux importants avant les plus fortes baisses [à vérifier à la source].
- **Le suivi de tendance professionnel** utilise des règles de ce type (sortir quand le creux des N derniers jours est cassé).

## 6. Passer à la pratique 🛠️

1. **Marque les 3 à 5 derniers sommets et creux** sur l'échelle choisie.
2. **Note la règle d'invalidation** : « Si le creux de X est cassé en clôture, ma lecture haussière est fausse. »
3. **Place le stop derrière le dernier creux significatif**, avec une marge liée à la volatilité (voir [L'ATR](/analyse-technique/atr)).
4. **Attends la confirmation** avant de déclarer un retournement.
5. **Garde la structure de l'échelle supérieure en tête.**
6. **Revois ta lecture quand les faits changent**, pas avant.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Déclarer un retournement à la première cassure.**
- **Marquer trop de points** : tout devient « significatif ».
- **Ignorer l'échelle supérieure.**
- **Déplacer sa définition** après coup pour que la lecture colle au résultat.

## 8. Niveau expert 🎓

- **Algorithmes de retournement.** Des méthodes statistiques détectent les points de retournement par seuils de pourcentage (zigzag) ou par régression locale ; Lo, Mamaysky et Wang (2000) ont utilisé des régressions à noyau pour détecter des figures de façon objective.
- **Structure et volatilité.** La profondeur typique des replis dépend de la volatilité : en période agitée, un repli de 10 % peut être normal ; en période calme, il peut signaler un changement.
- **Retard et décision.** Toute définition objective d'un point de retournement exige de la confirmation, donc du retard : il n'existe pas de point de retournement connu en temps réel.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Tendance haussière = sommets et creux de plus en plus hauts.
- La cassure du dernier creux clé remet la tendance en cause.
- Écris la règle d'invalidation avant d'entrer.
- Un point n'est confirmé qu'après coup.

## Conclusion 🏁

La structure de marché transforme l'intuition « ça monte » en une règle claire : voici ce qui doit tenir, voici ce qui me prouverait que j'ai tort. C'est cette précision, plus que la prédiction, qui rend le graphique utile pour décider et pour gérer le risque.

À toi de jouer : sur un graphique journalier, repère les cinq derniers points de retournement et écris le niveau qui invaliderait la tendance actuelle.

## Sources 📚

- Charles Dow, éditoriaux du *Wall Street Journal* (1900-1902) ; William Hamilton, *The Stock Market Barometer* (1922) ; Robert Rhea, *The Dow Theory* (1932).
- John Murphy, *Technical Analysis of the Financial Markets* (1999).
- Andrew Lo, Harry Mamaysky et Jiang Wang, « Foundations of Technical Analysis », *Journal of Finance*, 2000.
- Al Brooks, *Trading Price Action Trends* (2011).
