---
titre: "Triangles, drapeaux et biseaux"
emoji: "🚩"
anglais: "triangles, flags, pennants and wedges"
sousBranche: figures-chartistes
ordre: 3
nature: concept
niveau: intermediaire
essentiel: false
resume: "Des figures de consolidation : le prix se resserre dans un triangle, une petite pause après un mouvement rapide (drapeau, fanion) ou un couloir qui se rétrécit (biseau), avant de repartir. Elles décrivent une compression de la volatilité, sans garantir la direction de sortie."
prerequis: ["supports-resistances", "tendance"]
lies: ["tete-epaules", "doubles-sommets-creux", "fausses-cassures", "bollinger", "volume", "lignes-de-tendance", "entree-stop-objectif", "biais-des-figures", "pullbacks"]
statut: redige
---

Imagine un ressort qu'on comprime : plus on appuie, plus il stocke d'énergie, et plus le moment où il se détend sera violent, sans qu'on sache à l'avance dans quelle direction il partira. Les triangles, drapeaux et biseaux sont des figures de « ressort » : le prix se resserre, puis sort.

## 1. C'est quoi ? 🧩

Ce sont des **figures de continuation ou de compression**, formées par deux lignes de tendance qui se rapprochent ou restent parallèles :

| Figure | Forme | Lecture usuelle |
|---|---|---|
| **Triangle symétrique** | deux lignes convergentes (sommets descendants, creux ascendants) | pause ; sortie dans le sens de la tendance précédente le plus souvent |
| **Triangle ascendant** | résistance horizontale, creux de plus en plus hauts | biais haussier |
| **Triangle descendant** | support horizontal, sommets de plus en plus bas | biais baissier |
| **Drapeau** (*flag*) | petit canal incliné contre la tendance, après un mouvement rapide | pause avant reprise |
| **Fanion** (*pennant*) | petit triangle après un mouvement rapide | pause avant reprise |
| **Biseau** (*wedge*) | deux lignes convergentes, inclinées dans le même sens | **montant** : plutôt baissier ; **descendant** : plutôt haussier |

> **En langage de pro :** *symmetrical / ascending / descending triangle*, *flag*, *pennant*, *rising / falling wedge*, *consolidation*, *volatility contraction*, *breakout*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elles signalent une compression de la volatilité**, souvent suivie d'une expansion (voir [Bandes de Bollinger](/analyse-technique/bollinger)).
- **Elles offrent des points d'entrée avec un stop proche** : de l'autre côté de la figure.
- **Elles donnent des objectifs de prix**, par la hauteur de la figure.

## 4. Comment ça marche ⚙️

### Les ingrédients

- **Au moins deux contacts** sur chaque ligne de tendance (cinq points au total pour une figure solide).
- **Un volume qui se contracte** pendant la figure et **s'accroît à la sortie** (règle usuelle).
- **Une durée raisonnable** : de quelques semaines à quelques mois pour les triangles ; de quelques jours à trois semaines pour les drapeaux.
- **Une sortie avant l'apex** : selon un repère courant, la cassure survient souvent entre la moitié et les trois quarts de la longueur du triangle ; plus elle est proche de la pointe, moins elle est fiable.

### Un exemple chiffré : triangle ascendant

Résistance à 110, creux à 100, 103, 106 (de plus en plus hauts). Hauteur initiale : 110 − 100 = **10**.

- **Cassure** : clôture au-dessus de 110.
- **Objectif** : 110 + 10 = **120**.
- **Stop** : sous le dernier creux, par exemple 105,5.
- Entrée à 110,5 : risque 5, gain théorique 9,5, ratio ≈ **1,9**.

### Drapeau et fanion

Après une impulsion rapide (le « mât » de 15 points, par exemple de 100 à 115), le prix consolide pendant quelques séances dans un petit canal incliné. L'objectif habituel est la longueur du mât projetée à partir de la cassure : cassure à 113 → objectif 128.

### Biseaux

- **Biseau montant** : sommets et creux montent, mais le canal se rétrécit. Les acheteurs perdent en vigueur. On s'attend plutôt à une cassure vers le bas, notamment lorsqu'il apparaît après une hausse.
- **Biseau descendant** : l'inverse.
Ces figures sont souvent des **retournements**, contrairement aux drapeaux qui sont des continuations.

### La direction n'est pas garantie

Aucune de ces figures ne donne une direction de sortie sûre : les statistiques de praticiens montrent souvent un léger biais en faveur de la direction attendue, avec des échecs fréquents [à vérifier à la source : Bulkowski]. La figure dit que le ressort est comprimé, pas où il partira.

## 5. Exemples réels 🌍

- **Triangles avant résultats** : les actions forment souvent une consolidation avant une publication, puis un gap.
- **Les indices** forment des drapeaux dans des tendances haussières régulières.
- **Les cryptoactifs** ont des biseaux fréquents, parfois suivis de mouvements violents.

## 6. Passer à la pratique 🛠️

1. **Définis les deux lignes** avec au moins deux contacts chacune.
2. **Attends la cassure en clôture** (voir [Cassures et fausses cassures](/analyse-technique/fausses-cassures)).
3. **Préfère les cassures dans le sens de la tendance de l'échelle supérieure.**
4. **Place le stop de l'autre côté de la figure**, avec une marge de volatilité.
5. **Calcule le ratio gain/risque** avec l'objectif de la hauteur.
6. **Réduis la taille** : la proportion d'échecs est élevée.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Parier sur la direction avant la cassure.**
- **Dessiner des lignes qui collent aux points** après coup.
- **Ignorer le volume et le contexte.**
- **Entrer tard**, quand la moitié de l'objectif est déjà atteinte.

## 8. Niveau expert 🎓

- **Compression de volatilité.** Les marchés alternent entre régimes calmes et agités (regroupement de volatilité, Engle, 1982) : un triangle est la traduction graphique d'un régime calme qui précède souvent une expansion.
- **Reconnaissance objective.** Il existe des algorithmes de détection de triangles ; Lo et coll. (2000) ont étudié de telles figures de façon statistique [à vérifier à la source].
- **Taux d'échec et ratio.** Une stratégie de cassure de triangle peut être rentable avec 40 % de réussite si le ratio gain/risque dépasse 2 (voir [Ratio risque/rendement](/analyse-technique/ratio-risque-rendement)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Une compression annonce de la volatilité, pas la direction.
- Attends la cassure en clôture.
- Objectif = hauteur de la figure, ou longueur du mât.
- Beaucoup de figures échouent : stop obligatoire.

## Conclusion 🏁

Triangles, drapeaux et biseaux sont des photographies de la compression d'un marché. Ils aident à repérer un moment où le risque d'un mouvement important augmente, et à définir un stop proche. Ils ne disent pas quelle sera la direction : c'est la cassure qui le dit.

À toi de jouer : repère sur un graphique deux triangles passés et note la direction de la sortie, l'objectif atteint ou non, et le volume à la cassure.

## Sources 📚

- Robert Edwards et John Magee, *Technical Analysis of Stock Trends* (1948).
- Thomas Bulkowski, *Encyclopedia of Chart Patterns* (3ᵉ édition, 2021).
- Robert Engle, « Autoregressive Conditional Heteroscedasticity with Estimates of the Variance of United Kingdom Inflation », *Econometrica*, 1982.
- Andrew Lo, Harry Mamaysky et Jiang Wang, « Foundations of Technical Analysis », *Journal of Finance*, 2000.
