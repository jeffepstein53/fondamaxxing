---
titre: "Consensus et surprise"
emoji: "🎲"
anglais: "consensus and surprise"
sousBranche: calendrier-et-indicateurs
ordre: 2
nature: theorie
niveau: intermediaire
essentiel: true
resume: "Le marché ne réagit pas à un chiffre, mais à son écart avec ce qui était attendu : le consensus. La surprise, différence entre le résultat et la prévision médiane, explique l'essentiel des mouvements à l'annonce. La mesurer et la standardiser permet de comparer des indicateurs très différents."
prerequis: ["calendrier-economique"]
lies: ["calendrier-economique", "deja-dans-les-prix", "signal-et-bruit", "indices-de-surprise", "nfp", "pmi-ism", "probabilites-de-taux", "rumeur-et-nouvelle", "trading-des-annonces", "efficience-des-marches", "flux-et-positionnement", "pensee-probabiliste"]
statut: redige
---

Imagine qu'un professeur annonce : « Le contrôle de demain sera difficile. » Les élèves se préparent. Si le contrôle est difficile, personne n'est surpris et les notes sont conformes à ce qui était prévu. S'il est très facile, tout le monde est surpris, et les réactions sont fortes. Les marchés fonctionnent ainsi : **ce qui était attendu est déjà dans les prix ; seule la surprise les fait bouger**.

## 1. C'est quoi ? 🧩

Le **consensus** est **la prévision moyenne ou médiane, publiée avant une statistique, d'un panel d'économistes** (par exemple recueillie par des agences de presse ou de données financières). La **surprise** est **l'écart entre le chiffre publié et ce consensus** :

> **Surprise = chiffre réel − consensus**

| Résultat | Interprétation |
|---|---|
| Réel **supérieur** au consensus | surprise positive (« meilleur que prévu » pour l'indicateur, pas forcément « bon pour le marché ») |
| Réel **égal** au consensus | pas de surprise ; réaction généralement faible |
| Réel **inférieur** au consensus | surprise négative |

> **En langage de pro :** *consensus (median forecast)*, *surprise*, *beat / miss*, *whisper number*, *standardized surprise (z-score)*, *dispersion*, *Citi Economic Surprise Index*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elle explique la direction et l'ampleur des réactions à une publication.**
- **Elle évite le contresens classique** : « le chiffre est bon, pourquoi le marché baisse ? » (parce qu'il était moins bon que prévu, ou parce qu'une bonne nouvelle inquiète sur les taux).
- **Elle permet de comparer des indicateurs d'unités différentes.**
- **Elle sert de base à des indicateurs agrégés de surprise** (voir [Indices de surprise économique](/donnees-et-actualite/indices-de-surprise)).

## 4. Comment ça marche ⚙️

### Un calcul pas à pas

On veut comparer deux publications le même jour (exemples **fictifs**) :

| Indicateur | Consensus | Réel | Surprise brute |
|---|---|---|---|
| Emplois non agricoles | 180 000 | 120 000 | −60 000 |
| Inflation mensuelle (hors alimentation et énergie) | 0,3 % | 0,4 % | +0,1 point |

Impossible de dire laquelle est « la plus grosse » : une unité en milliers d'emplois, l'autre en points de pourcentage. On **standardise** : on divise la surprise par l'**écart-type historique des surprises** de l'indicateur.

- Emplois : écart-type historique supposé de 75 000 → z = −60 000 ÷ 75 000 = **−0,8**.
- Inflation : écart-type historique supposé de 0,1 point → z = 0,1 ÷ 0,1 = **+1,0**.

L'inflation a donc surpris davantage (en valeur absolue) que l'emploi. Cette méthode est utilisée par les indices de surprise.

### Ce qui détermine la réaction

La réaction du marché est, en première approximation : **surprise standardisée × sensibilité du marché à cet indicateur**. La sensibilité dépend :

1. **De ce que surveille la banque centrale** : si l'inflation est la préoccupation principale, une surprise d'inflation vaut beaucoup plus qu'une surprise d'activité.
2. **Du régime de marché** : en phase de crainte d'inflation, une « bonne » nouvelle sur l'emploi peut faire baisser les actions (hausse de taux attendue) ; en phase de crainte de récession, la même nouvelle les fait monter. C'est le renversement « *good news is bad news* » / « *bad news is good news* » (voir [Régimes macro : croissance × inflation](/donnees-et-actualite/regimes-macro)).
3. **Du positionnement** des investisseurs (voir [Flux et positionnement](/marches-et-instruments/flux-et-positionnement)).
4. **De la qualité du chiffre** : composantes, révisions, cohérence avec d'autres indicateurs.

### Qui fait le consensus, et que vaut-il ?

Le consensus est la médiane des prévisions que fournissent des économistes de banques, de maisons de recherche et d'institutions. Il n'est pas parfait :

- **Il a tendance à coller au dernier chiffre** (ancrage sur le passé) et à s'ajuster lentement.
- **Il peut être « moutonnier »** : les économistes s'alignent entre eux.
- **Sa dispersion** (écart entre les prévisions extrêmes) indique le degré d'incertitude : plus elle est grande, plus une surprise est probable.
- **Il évolue** jusqu'à la veille : le consensus « officiel » peut être dépassé par un « consensus officieux » (*whisper number*) sur certains marchés.
- **Il dépend des définitions** : il faut vérifier qu'il porte sur le même agrégat que le chiffre publié (premier chiffre, hors éléments exceptionnels…).

### Le piège des révisions

Un chiffre « meilleur que prévu » peut s'accompagner d'une **révision à la baisse** des mois précédents. Le message global n'est alors pas le même : toujours lire le chiffre, la révision et les composantes.

### Anticipation et prix

La logique est celle de l'**efficience** : si tous attendent 180 000 emplois, le prix intègre déjà ce chiffre. Le prix ne change que si le résultat s'écarte de l'attente (voir [Déjà dans les prix](/donnees-et-actualite/deja-dans-les-prix) et [Les marchés sont-ils efficients ?](/histoire-et-cadre/debat-efficience)).

## 5. Exemples réels 🌍

- **Rapport sur l'emploi américain** : les rendements obligataires réagissent immédiatement à l'écart avec le consensus ; les secondes suivantes révèlent souvent un mouvement qui s'inverse après lecture du détail.
- **Décision de banque centrale** : le « consensus » est alors le prix implicite des contrats à terme sur les taux (voir [Probabilités de taux implicites](/monnaie-et-taux/probabilites-de-taux)).
- **Saison des résultats** : le « consensus » des bénéfices par action est le baromètre de la réaction des actions (voir [Saison des résultats](/marches-et-instruments/saison-des-resultats)).

## 6. Passer à la pratique 🛠️

1. **Avant la publication**, note le consensus, le précédent et la fourchette des prévisions.
2. **Calcule la surprise** et, si possible, son écart-type historique pour la standardiser.
3. **Lis le détail** : composantes, révisions, éléments exceptionnels.
4. **Observe la réaction sur plusieurs actifs** (taux, devises, actions) et sur plusieurs horizons (minutes, heures, jours).
5. **Note le régime** : de quoi le marché s'inquiète-t-il en ce moment ?
6. **Tiens un journal des surprises** pour repérer quels indicateurs font bouger tes marchés.

*Contenu éducatif, pas un conseil en investissement personnalisé. Les chiffres de l'exemple sont fictifs.*

## 7. Les erreurs classiques ⚠️

- **Confondre « bon chiffre » et « bonne surprise ».**
- **Ignorer les révisions.**
- **Comparer des surprises brutes d'unités différentes.**
- **Supposer qu'une surprise a toujours le même effet** : le régime de marché change tout.
- **Se fier au premier mouvement** sans lire le détail.

## 8. Niveau expert 🎓

- **Études académiques.** Des travaux ont mesuré l'effet des annonces macroéconomiques sur les marchés : Balduzzi, Elton et Green (2001) pour les obligations, Andersen, Bollerslev, Diebold et Vega (2003) pour les changes. Ils montrent que les surprises sur l'emploi et l'inflation figurent parmi les plus influentes, avec des ajustements très rapides.
- **Asymétrie et non-linéarité.** La réaction est parfois plus forte pour les mauvaises surprises que pour les bonnes, et dépend du niveau de départ.
- **Indices agrégés.** Des indices de surprise cumulent les écarts standardisés de nombreux indicateurs sur une fenêtre glissante ; leur lecture est celle d'un « thermomètre de dépassement des attentes ».

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Réagis à la surprise, pas au niveau.
- Standardise pour comparer.
- Lis révisions et détails.
- Garde en tête le régime de marché.

## Conclusion 🏁

Le consensus transforme chaque publication en une question simple : est-ce mieux ou moins bien que ce que tout le monde attendait ? C'est la clé de lecture de la plupart des réactions de marché à court terme, et la base de tout travail sur les annonces.

À toi de jouer : choisis trois publications des dernières semaines. Pour chacune, calcule la surprise (réel − consensus), note la réaction du marché et vérifie si elle correspond à ce que le régime du moment suggérait.

## Sources 📚

- Pierluigi Balduzzi, Edwin Elton et T. Clifton Green, « Economic News and Bond Prices: Evidence from the U.S. Treasury Market », *Journal of Financial and Quantitative Analysis*, 2001.
- Torben Andersen, Tim Bollerslev, Francis Diebold et Clara Vega, « Micro Effects of Macro Announcements: Real-Time Price Discovery in Foreign Exchange », *American Economic Review*, 2003.
- Fournisseurs de consensus (enquêtes d'économistes) ; Citigroup : *Economic Surprise Index* (méthodologie).
- Réserve fédérale : travaux sur les réactions des marchés aux annonces macroéconomiques.
