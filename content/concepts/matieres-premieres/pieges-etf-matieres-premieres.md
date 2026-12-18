---
titre: "Les pièges des ETF sur matières premières"
emoji: "🪤"
anglais: "pitfalls of commodity ETFs"
sousBranche: bases
ordre: 6
nature: piege
niveau: intermediaire
essentiel: true
resume: "Un fonds coté sur le pétrole ou le blé ne détient pas des barils ou des sacs : il détient des contrats à terme, avec roulement, effet de levier éventuel et risque d'émetteur. Les différences de structure expliquent des performances très éloignées du prix de la marchandise."
prerequis: ["etf", "futures", "contango-backwardation"]
lies: ["contango-backwardation", "spot-et-futures", "familles-de-matieres-premieres", "or", "petrole", "gaz", "levier-et-marge", "volatilite", "couverture", "stocks", "etf"]
statut: redige
---

Imagine que tu veuilles « acheter de l'huile d'olive » comme placement. Tu peux remplir ta cave de bidons (physique), acheter des actions de producteurs, signer des promesses d'achat à date fixe qu'il faudra renouveler chaque mois, ou prendre un produit qui promet de multiplier par deux les variations du prix. Ces quatre options s'appellent toutes « placement sur l'huile d'olive », mais elles se comportent très différemment. Voilà le piège des fonds cotés sur les matières premières.

## 1. C'est quoi ? 🧩

Un **ETF de matières premières** (ou *ETC*, *Exchange Traded Commodity*, selon la structure juridique) est **un produit coté en Bourse censé reproduire l'évolution du prix d'une matière première ou d'un indice de matières premières**. Il en existe plusieurs familles, aux risques très différents :

| Type | Ce que le produit détient réellement | Risques principaux |
|---|---|---|
| **Adossé au métal physique** (or, argent, platine) | des lingots conservés dans des coffres | frais de garde, écart de cours ; risque limité sur le principe |
| **Fondé sur des contrats à terme** (pétrole, gaz, blé, cuivre…) | des **futures**, renouvelés régulièrement | **roulement** (contango), tracking, liquidité |
| **Fondé sur un swap ou une dette** (certains ETC, ETN) | une promesse d'une banque de verser la performance | **risque de contrepartie** (l'émetteur peut faire défaut) |
| **À levier ou inverse** | des produits dérivés, rebalancés chaque jour | **érosion** sur la durée, volatilité |
| **Actions de sociétés de la filière** (mineurs, pétrolières) | des actions | ce n'est pas la matière première : risque de gestion, de coûts, du marché actions |

> **En langage de pro :** *ETC*, *ETN*, *physically backed*, *synthetic replication*, *roll yield*, *tracking error*, *counterparty risk*, *leveraged ETF*, *volatility decay*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **C'est la manière la plus courante pour un particulier** d'investir sur les matières premières.
- **Les différences de structure** produisent des performances parfois très éloignées de celle de la marchandise.
- **Des pertes importantes** ont frappé des investisseurs qui pensaient acheter « du pétrole » ou « du gaz » sans comprendre les contrats à terme.
- **Un bon choix de produit** peut se faire en vérifiant quelques lignes de la documentation.

## 4. Comment ça marche ⚙️

### Piège n° 1 : le roulement des contrats à terme

Un fonds qui suit le prix du pétrole ne peut pas stocker des barils : il achète des **contrats à terme** et doit les **rouler** chaque mois (voir [Contango et backwardation](/matieres-premieres/contango-backwardation)).

- Si la courbe est en **contango**, chaque roulement coûte : avec un contango de 1 % par mois et un prix comptant inchangé, le fonds perd environ **11,3 % par an**.
- Si la courbe est en **backwardation**, chaque roulement rapporte : environ **+12,8 % par an** dans l'exemple symétrique.

Conséquence : sur plusieurs années, un fonds adossé aux contrats rapprochés peut **nettement sous-performer** le prix de la marchandise. C'est un effet structurel, pas une erreur de gestion.

### Piège n° 2 : l'effet de levier quotidien et l'érosion

Les produits « 2x » ou « 3x » (levier) ou « inverse » rebalancent **chaque jour** : ils cherchent à multiplier par 2 (ou par −1) la variation **quotidienne** de l'indice, pas celle d'une période plus longue.

**Exemple pédagogique.** Un indice monte de 10 % un jour, puis baisse de 10 % le jour suivant.

| | Jour 1 | Jour 2 | Résultat sur deux jours |
|---|---|---|---|
| Indice | +10 % | −10 % | 1,10 × 0,90 = **0,99** → −1 % |
| Produit à levier 2x | +20 % | −20 % | 1,20 × 0,80 = **0,96** → −4 % |

Le double de −1 % serait −2 % ; le produit perd −4 %. Avec cinq allers-retours (+10 %, −10 %), l'indice termine à 0,951 (−4,9 %) alors que le produit 2x termine à **0,815 (−18,5 %)**, bien plus que le double de la perte de l'indice (−9,8 %). L'écart s'appelle **l'érosion de volatilité** (*volatility decay*) : plus le marché est agité, plus il pèse. Ces produits sont conçus pour des horizons très courts, souvent de la journée.

### Piège n° 3 : le risque de contrepartie

Certains produits (les **ETN**, certains ETC « synthétiques ») sont des **titres de dette d'un émetteur** (une banque) qui s'engage à verser la performance. Si l'émetteur fait défaut, le détenteur peut perdre tout ou partie de sa mise, même si la marchandise a monté. Les produits adossés à du métal physique ou ceux qui détiennent des actifs ségrégués ont un profil différent. Le prospectus précise la structure, le niveau de collatéral et les garanties [à vérifier à la source pour chaque produit].

### Piège n° 4 : le décalage de suivi (*tracking error*)

Même sans piège particulier, un fonds s'écarte de son indice : **frais de gestion** (de l'ordre de quelques dixièmes de pour cent à plus de 1 % par an selon les produits [à vérifier à la source]), frais de transaction, écarts de cotation, imprécision du roulement.

### Piège n° 5 : confondre matière première et actions de producteurs

Un fonds d'actions de sociétés minières ou pétrolières n'a pas la même sensibilité que le prix de la matière :

- Les coûts de production, la dette, la gestion et la stratégie jouent.
- La **corrélation** avec le prix de la matière est partielle.
- Le **levier opérationnel** peut amplifier les mouvements dans les deux sens.
- Le marché actions pèse aussi.

### Piège n° 6 : la concentration et la liquidité

- Certains contrats sont peu liquides, notamment hors énergie et métaux précieux.
- Un fonds très gros peut représenter une part importante d'un contrat, ce qui complique le roulement.
- En avril 2020, des fonds pétroliers très suivis ont dû modifier leur stratégie de roulement et diversifier leurs échéances à cause de la situation extrême du marché [à vérifier à la source].

### Piège n° 7 : la fiscalité et la réglementation

- Le **régime fiscal** diffère selon les produits (ETF, ETC, ETN, métal physique) et selon le pays ; il peut changer la rentabilité nette [à vérifier à la source].
- Certains fonds réglementés en Europe (UCITS) ne peuvent pas investir directement dans des contrats à terme sur matières premières et passent par des ETC ou des indices de contrats, avec des contraintes particulières [à vérifier à la source].

## 5. Exemples réels 🌍

- **Fonds pétroliers à contrats rapprochés** : sur certaines périodes de contango marqué, la performance a été très inférieure à celle du baril [à vérifier à la source].
- **ETF d'or physique** : ils suivent le prix du métal de très près, aux frais près ; ils servent d'exemple de produit à structure simple (voir [Or : valeur refuge et taux réels](/matieres-premieres/or)).
- **Produits à levier sur gaz naturel ou pétrole** : plusieurs ont subi des pertes massives lors de mouvements brutaux et de renversements rapides.

## 6. Passer à la pratique 🛠️

1. **Lis le document d'information clé et le prospectus** : cherche la réplication (physique, contrats à terme, swap), l'émetteur et le collatéral.
2. **Identifie le sous-jacent exact** : l'indice, la ou les échéances, la règle de roulement.
3. **Vérifie les frais totaux** et l'historique de l'écart de suivi.
4. **Compare à une alternative** : métal physique, indice à roulement diversifié, actions de la filière.
5. **Pour un produit à levier**, définis un horizon très court et une limite de perte avant d'ouvrir une position.
6. **Mesure la taille de ta position** : les matières premières sont volatiles ; elles ne méritent qu'une fraction limitée d'un portefeuille diversifié.

*Contenu éducatif, pas un conseil en investissement personnalisé. Les produits à levier et sur contrats à terme comportent un risque de perte importante.*

## 7. Les erreurs classiques ⚠️

- **Croire qu'un fonds pétrole détient du pétrole.**
- **Conserver un produit à levier pendant des semaines ou des mois.**
- **Juger un produit sur le seul prix de la marchandise** sans regarder le roulement.
- **Ignorer l'émetteur** d'un ETN ou d'un ETC synthétique.
- **Confondre le prix d'un indice « excess return » et d'un indice « total return »** (qui inclut l'intérêt sur le collatéral).

## 8. Niveau expert 🎓

- **Indices de matières premières.** Les indices les plus connus diffèrent par leurs pondérations (énergie, métaux, agricoles) et par leurs règles de roulement : un indice dominé par l'énergie réagit surtout au pétrole ; un indice plafonné donne des poids plus équilibrés [à vérifier à la source pour chaque indice].
- **Décomposition du rendement.** La performance d'un indice sur contrats à terme = rendement du prix comptant + rendement de roulement + intérêt sur le collatéral. Des études (par exemple Gorton et Rouwenhorst) montrent que le rendement de roulement a été une composante significative des rendements historiques des matières premières.
- **Gestion du roulement.** Des produits « optimisés » choisissent les échéances qui minimisent le coût du contango ; leur performance relative dépend de la forme de la courbe et n'est pas garantie.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Sache **ce que ton produit détient**, pas ce qu'il « représente ».
- Contrats à terme + contango = vent contraire.
- Levier quotidien = horizon quotidien.
- Garde une part limitée de ton portefeuille sur des produits volatils.

## Conclusion 🏁

Les ETF de matières premières sont pratiques, mais leur nom cache des mécanismes très différents. Quelques minutes de lecture suffisent à savoir si l'on achète du métal, des contrats à terme, une promesse de banque ou un pari quotidien. C'est la meilleure protection contre les mauvaises surprises.

À toi de jouer : choisis un ETF ou un ETC sur le pétrole ou le gaz et trouve sa structure, son indice, son émetteur, ses frais et sa règle de roulement. Quelles différences vois-tu avec le prix de la marchandise sur cinq ans ?

## Sources 📚

- Prospectus et documents d'information clé des produits concernés ; ESMA : mises en garde sur les produits complexes et à levier.
- Gary Gorton et K. Geert Rouwenhorst, « Facts and Fantasies about Commodity Futures », *Financial Analysts Journal*, 2006.
- Autorités financières nationales (AMF en France, SEC aux États-Unis) : fiches pédagogiques sur les ETF et produits à levier.
- CME Group et ICE : documentation sur les contrats à terme sur matières premières et sur les règles de roulement des indices.
