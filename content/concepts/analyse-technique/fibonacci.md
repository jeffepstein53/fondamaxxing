---
titre: "Retracements de Fibonacci"
emoji: "🐚"
anglais: "Fibonacci retracements and extensions"
sousBranche: methodes-avancees
ordre: 2
nature: methode
niveau: intermediaire
essentiel: false
resume: "Des niveaux (23,6 %, 38,2 %, 50 %, 61,8 %, 78,6 %) tirés de la suite de Fibonacci, utilisés pour repérer où un repli peut s'arrêter. Très populaires, ils servent surtout de repères partagés : leur valeur prédictive propre est faible."
prerequis: ["pullbacks", "supports-resistances"]
lies: ["pullbacks", "supports-resistances", "vagues-d-elliott", "theorie-de-dow", "entree-stop-objectif", "biais-des-figures", "sur-optimisation", "structure-de-marche"]
statut: redige
---

Imagine un coureur qui monte une côte de 50 mètres de dénivelé. Quand il s'arrête pour souffler, où va-t-il s'asseoir ? Peut-être au tiers de la côte, peut-être à la moitié, peut-être aux deux tiers. Les adeptes de Fibonacci pensent que les replis du marché s'arrêtent souvent à certaines fractions du mouvement précédent. Ce sont ces fractions qu'ils tracent sur leurs graphiques.

## 1. C'est quoi ? 🧩

La **suite de Fibonacci** (0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89…) tire son nom de Leonardo Fibonacci, mathématicien italien qui l'a présentée dans son *Liber Abaci* (1202). Chaque terme est la somme des deux précédents.

Le rapport entre deux termes consécutifs tend vers environ **0,618** (le « nombre d'or » inversé, 1 ÷ 1,618). Les autres rapports courants :

| Niveau | Origine |
|---|---|
| **61,8 %** | rapport d'un terme au suivant (ex. 34 ÷ 55 ≈ 0,618) |
| **38,2 %** | rapport d'un terme à celui qui est deux rangs plus loin (ex. 21 ÷ 55 ≈ 0,382) |
| **23,6 %** | rapport avec le terme trois rangs plus loin (ex. 13 ÷ 55 ≈ 0,236) |
| **78,6 %** | racine carrée de 0,618 |
| **50 %** | n'est pas un rapport de Fibonacci ; ajouté par tradition (théorie de Dow) |

En analyse technique, on applique ces fractions à l'amplitude d'un mouvement récent pour estimer des niveaux de **retracement** (repli) et d'**extension** (objectif au-delà du sommet précédent, comme 127,2 % ou 161,8 %).

> **En langage de pro :** *Fibonacci retracement*, *extension*, *golden ratio*, *61.8%*, *confluence*, *Fibonacci fan / arcs*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Ils sont très largement utilisés** : de nombreux traders surveillent les mêmes niveaux.
- **Ils fournissent des repères pour placer un stop ou un objectif** (voir [Entrée, stop et objectif](/analyse-technique/entree-stop-objectif)).
- **Leur popularité peut créer un effet de coordination** : si beaucoup d'acteurs y placent des ordres, le niveau devient réellement significatif, pour une autre raison que la mathématique.

## 4. Comment ça marche ⚙️

### Un exemple chiffré

Un titre monte de 100 à 150 (amplitude 50), puis se replie.

| Retracement | Niveau |
|---|---|
| 23,6 % | 150 − 0,236 × 50 = **138,2** |
| 38,2 % | **130,9** |
| 50 % | **125,0** |
| 61,8 % | **119,1** |
| 78,6 % | **110,7** |

On cherche si le repli s'arrête près d'un de ces niveaux, idéalement là où se trouve **aussi** un support (ancien sommet, moyenne mobile).

**Extensions** : après un repli à 130, la reprise peut être projetée avec les mêmes fractions : l'objectif de 100 % (mouvement égal) est 130 + 50 = **180** ; celui de 161,8 % est 130 + 1,618 × 50 ≈ **210,9**.

### La confluence

Le niveau est jugé plus important quand plusieurs éléments **coïncident** : retracement de 61,8 %, ancien sommet, moyenne mobile 200 jours, ligne de tendance. Cette « confluence » vient en réalité de supports et résistances classiques ; Fibonacci y ajoute une étiquette.

### Ce que disent les études

- **Peu de preuves** : l'étude de Batchelor et Ramyar (2016) sur l'indice Dow Jones n'a pas trouvé que les retournements s'arrêtaient plus souvent aux niveaux de Fibonacci qu'à d'autres rapports comparables [à vérifier à la source].
- **Effets de niveaux ronds** : Osler (2003) a montré que des ordres stop et limite se concentrent à certains prix, notamment les niveaux ronds, ce qui peut créer des réactions : ce mécanisme peut s'appliquer aux niveaux très suivis sans que la mathématique de Fibonacci y soit pour quelque chose.
- **Le problème de l'ajustement** : avec cinq niveaux de retracement, et des repères hauts et bas choisis librement, il y a presque toujours un niveau proche d'un point de retournement (voir [Voir des figures partout](/analyse-technique/biais-des-figures)).

### Les limites

- **Choix du point de départ** : le début et la fin du mouvement sont subjectifs ; changer le point change les niveaux.
- **Beaucoup de niveaux** : un repli de 20 à 80 % tombe presque toujours près d'un niveau.
- **Pas d'explication mécanique** : rien n'explique pourquoi le marché respecterait un nombre issu des lapins de Fibonacci.

## 5. Exemples réels 🌍

- **Les revues de marché** mentionnent régulièrement le « retracement à 61,8 % » d'un indice.
- **Le Forex et les cryptoactifs** sont des terrains privilégiés d'utilisation.
- **Les logiciels de trading** proposent un outil de tracé des niveaux de Fibonacci par défaut.

## 6. Passer à la pratique 🛠️

1. **Utilise-les comme repères**, pas comme prévisions.
2. **Cherche des confluences** avec des niveaux indépendants (supports horizontaux, moyennes mobiles).
3. **Prends les points de départ évidents** (grands sommets et creux).
4. **Ne place jamais un ordre juste sur un niveau** sans confirmation de la réaction du prix.
5. **Teste l'outil** : mesure sur 30 replis passés où ils se sont arrêtés réellement, et compare à des niveaux placés au hasard.
6. **Définis un stop** au-delà du niveau suivant.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Croire que 61,8 % est une loi naturelle des marchés.**
- **Tracer des niveaux de Fibonacci à partir de n'importe quel point.**
- **Multiplier les niveaux** (éventails, arcs, spirales) sur un même graphique.
- **Oublier de tester.**

## 8. Niveau expert 🎓

- **Origine.** L'application à la bourse vient surtout de l'héritage de la théorie des vagues d'Elliott (voir [Vagues d'Elliott](/analyse-technique/vagues-d-elliott)) et d'analystes comme Charles Collins, puis de Frost et Prechter (1978).
- **Prophétie auto-réalisatrice ?** Si assez de traders utilisent ces niveaux, ils peuvent exercer une influence réelle : un mécanisme de coordination (voir [Concours de beauté de Keynes](/finance-comportementale/concours-de-beaute)).
- **Retours à la moyenne.** La profondeur des replis suit une distribution continue ; mesurer la distribution empirique des retracements pour un actif donné est plus informatif qu'un jeu de ratios fixes.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Niveaux : 23,6 / 38,2 / 50 / 61,8 / 78,6 %.
- Ils servent de repères partagés, non de lois.
- Cherche des confluences avec de vrais supports.
- Teste-les avant de t'y fier.

## Conclusion 🏁

Fibonacci a plus d'effets sur les graphiques que sur les marchés : il structure le regard et donne un langage commun. Utilisé comme un repère parmi d'autres, il peut aider à placer un stop ; utilisé comme une loi mystique, il coûte cher.

À toi de jouer : choisis dix replis passés d'un indice, trace les niveaux de Fibonacci, puis trace dix niveaux placés au hasard. Quelle méthode « marche » le mieux ?

## Sources 📚

- Leonardo Fibonacci, *Liber Abaci* (1202).
- A. J. Frost et Robert Prechter, *Elliott Wave Principle* (1978).
- Roy Batchelor et Rahim Ramyar, « Magic Numbers in the Dow », 2016.
- Carol Osler, « Currency Orders and Exchange Rate Dynamics », *Journal of Finance*, 2003.
