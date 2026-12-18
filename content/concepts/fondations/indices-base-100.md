---
titre: "Indices base 100"
emoji: "💯"
anglais: "index numbers (base 100)"
sousBranche: lire-les-donnees
ordre: 6
nature: methode
niveau: debutant
essentiel: false
resume: "Un indice base 100 fixe une valeur de départ à 100 pour suivre son évolution : 112, c'est +12 % depuis le départ. Pratique pour comparer des séries très différentes."
prerequis: ["lire-un-graphique"]
lies: ["lire-un-graphique", "indices-de-prix", "indices-boursiers", "nominal-et-reel", "force-relative"]
statut: redige
---

Imagine que tu veux comparer l'évolution du prix d'une baguette (environ 1 €) et celle d'une voiture (environ 20 000 €). Sur un même graphique, la baguette serait collée au fond, invisible. L'astuce : on fixe les deux prix à **100** au point de départ, puis on suit leur évolution. Si la baguette passe à 110 et la voiture à 105, on voit immédiatement que la baguette a augmenté plus vite. C'est le principe de l'**indice base 100**.

## 1. C'est quoi ? 🧩

Un **indice base 100** transforme une série de chiffres pour qu'elle vaille **100 à une date de référence** (la « base »). Chaque valeur suivante indique l'évolution **en pourcentage** depuis cette date.

**indice = (valeur du moment ÷ valeur à la date de base) × 100**

- Indice 112 : +12 % depuis la base.
- Indice 95 : −5 % depuis la base.

-> Un indice base 100 ne dit rien du **niveau**, seulement de l'**évolution** depuis le point de départ.

> **En langage de pro :** *index number*, *rebasing* (changer l'année de base).

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Comparer des séries très différentes** : des prix en euros et en dollars, des actions à 10 € et à 1 000 €, le PIB de deux pays de tailles différentes.
- **Les grands indicateurs sont des indices** : les indices des prix (base 100 une année donnée), les indices boursiers, les indices de production (voir [Indices de prix](/macroeconomie/indices-de-prix)).
- **Comparer des performances** : en ramenant deux placements à 100 à la même date, on voit lequel a le mieux évolué (voir [Force relative et momentum](/analyse-technique/force-relative)).

## 4. Comment ça marche ⚙️

### Un exemple

| Date | Série A | Indice A | Série B | Indice B |
|---|---|---|---|---|
| Départ | 250 | 100 | 12 | 100 |
| Arrivée | 300 | 120 | 15 | 125 |

La série A a gagné 50 unités, la série B seulement 3. Mais en indice, on voit que B a progressé **plus vite** (+25 % contre +20 %).

### Passer d'un indice à une variation

- Entre deux dates : variation = (indice d'arrivée ÷ indice de départ − 1) × 100.
- Attention : passer de 120 à 132, c'est +10 %, pas +12 % (on compare à 120, pas à 100).

### Changer de base

On peut toujours rebaser une série : diviser toutes les valeurs par celle de la nouvelle date de référence et multiplier par 100. La forme de la courbe ne change pas, seule l'étiquette de l'axe change.

## 5. Exemples réels 🌍

- **L'indice des prix à la consommation** : l'INSEE publie l'IPC avec une année de base, régulièrement mise à jour. Ce qui compte, ce n'est pas le niveau de l'indice, mais sa variation d'une période à l'autre.
- **Les indices boursiers** : le CAC 40 a été lancé avec une base de 1 000 points à fin 1987. Son niveau en points n'a de sens qu'en comparaison avec d'autres dates [à vérifier à la source].
- **Les graphiques comparatifs** : les analystes comparent souvent plusieurs marchés ou secteurs en les ramenant tous à 100 au début de la période étudiée.

## 6. Passer à la pratique 🛠️

1. **Choisis une date de base** cohérente avec ta question.
2. **Divise chaque valeur** par la valeur à la date de base, puis multiplie par 100.
3. **Lis l'indice** : au-dessus de 100, hausse ; en dessous, baisse.
4. **Pour une variation entre deux dates**, divise les deux indices, ne soustrais pas.
5. **Teste une autre date de base** : si ta conclusion change, elle dépend trop du point de départ choisi.

## 7. Les erreurs classiques ⚠️

- **Croire que l'indice donne un niveau** : 120 ne veut pas dire que le prix est de 120 €.
- **Soustraire des indices pour calculer une variation** loin de la base.
- **Choisir une date de base flatteuse** : partir d'un point très bas exagère la hausse (voir [Graphiques trompeurs](/fondations/graphiques-trompeurs)).
- **Comparer des indices de bases différentes** sans les rebaser.

## 8. Niveau expert 🎓

- **Les indices pondérés.** Un indice des prix est une moyenne pondérée de nombreux prix. Les pondérations reflètent les habitudes de consommation et sont mises à jour régulièrement, ce qui fait débat sur la mesure de l'inflation (voir [Indices de prix](/macroeconomie/indices-de-prix)).
- **Les indices boursiers pondérés par la capitalisation** donnent plus de poids aux plus grandes entreprises : quelques géants peuvent tirer tout l'indice (voir [Indices boursiers](/marches-et-instruments/indices-boursiers)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Indice = (valeur ÷ valeur de base) × 100.
- Il montre une évolution, pas un niveau.
- Une variation entre deux dates se calcule en divisant.
- Vérifie que la date de base n'est pas choisie pour flatter.

## Conclusion 🏁

L'indice base 100 est un outil simple qui permet de comparer des pommes et des oranges, ou des baguettes et des voitures. Il est partout dans les statistiques économiques et les graphiques financiers : savoir le lire, c'est éviter de confondre niveau et évolution.

À toi de jouer : ramène à 100 le prix de deux produits que tu achètes régulièrement, il y a deux ans, et compare leur évolution.

## Sources 📚

- INSEE : méthodologie de l'indice des prix à la consommation.
- Euronext : historique et règles du CAC 40.
