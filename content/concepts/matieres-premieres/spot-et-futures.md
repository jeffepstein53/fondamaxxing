---
titre: "Prix au comptant et prix à terme"
emoji: "🏷️"
anglais: "spot and futures prices"
sousBranche: bases
ordre: 2
nature: concept
niveau: intermediaire
essentiel: false
resume: "Le prix au comptant (spot) est celui d'une livraison immédiate, le prix à terme (futures) celui d'une livraison future fixée aujourd'hui. L'écart entre eux, appelé base, et sa convergence à l'échéance sont le fondement de la couverture et de la spéculation sur matières premières."
prerequis: ["futures"]
lies: ["contango-backwardation", "stocks", "pieges-etf-matieres-premieres", "couverture", "futures", "levier-et-marge", "familles-de-matieres-premieres", "petrole", "cereales", "formation-des-prix", "liquidite-de-marche"]
statut: redige
---

Imagine un agriculteur qui sème en avril un champ de maïs récolté en octobre. Il ignore à quel prix il vendra : s'il baisse, il perd de l'argent. De l'autre côté, un fabricant d'aliments pour animaux craint de payer son maïs trop cher à l'automne. Ils peuvent se mettre d'accord dès avril sur un prix pour une livraison en octobre. Ce prix d'avance, c'est un **prix à terme**. Le prix du jour, lui, est le **prix comptant**.

## 1. C'est quoi ? 🧩

| Notion | Définition |
|---|---|
| **Prix comptant** (*spot*) | prix d'une marchandise **livrée maintenant ou presque** (quelques jours) |
| **Prix à terme** (*forward / futures*) | prix **fixé aujourd'hui** pour une livraison et un paiement à une **date future** |
| **Contrat à terme standardisé** (*futures*) | contrat à terme coté en bourse, de taille et de qualité définies, garanti par une chambre de compensation (voir [Contrats à terme (futures)](/marches-et-instruments/futures)) |
| **Base** | écart entre le prix comptant local et le prix à terme de référence |
| **Échéance** | date de fin du contrat |
| **Contrat rapproché** (*front month*) | l'échéance la plus proche |

> **En langage de pro :** *spot*, *forward*, *futures*, *basis*, *convergence*, *front month*, *physical delivery*, *cash settlement*, *delivery point*, *contract size*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Ce sont les deux prix que l'on voit à la télévision** sous le même nom (« le prix du pétrole ») alors qu'ils ne sont pas identiques.
- **Ils permettent de se couvrir** : producteurs et consommateurs fixent un prix d'avance.
- **Ils permettent de spéculer** : une prise de position avec un petit capital de départ.
- **L'écart entre les deux est un signal** sur l'état des stocks (voir [Contango et déport](/matieres-premieres/contango-backwardation)).

## 4. Comment ça marche ⚙️

### Un contrat standardisé

Chaque contrat définit :

- **le sous-jacent et la qualité** (pétrole WTI, cuivre de pureté définie, blé de qualité meunière…) ;
- **la taille** : par exemple 1 000 barils pour le pétrole WTI (CME), 100 onces pour l'or (COMEX), 25 000 livres pour le cuivre (COMEX), 5 000 boisseaux pour le blé ou le maïs (CBOT), 10 000 MMBtu pour le gaz Henry Hub [à vérifier à la source pour chaque contrat] ;
- **le lieu de livraison** : Cushing pour le WTI ;
- **la date d'échéance** ;
- **le mode de règlement** : livraison physique ou règlement en espèces.

**Valeur d'un contrat (exemples).** Un contrat de pétrole à 80 $ le baril : 80 × 1 000 = **80 000 $** de valeur notionnelle. Un contrat d'or à 2 000 $ l'once : 100 × 2 000 = **200 000 $**. Un contrat de cuivre à 4 $ la livre : 25 000 × 4 = **100 000 $**. Le **dépôt de garantie** demandé n'est qu'une fraction de ces montants, ce qui crée l'effet de levier (voir [Levier et appels de marge](/risque-et-portefeuille/levier-et-marge)).

### Le règlement quotidien

Chaque soir, la chambre de compensation recalcule les gains et pertes de chaque position et débite ou crédite les comptes (« appel de marge »). Cette mécanique réduit le risque de défaut d'une des parties.

### La convergence

À l'échéance, le prix à terme **rejoint** le prix comptant : si ce n'était pas le cas, des opérateurs pourraient gagner de l'argent sans risque (acheter à bas prix, livrer à prix élevé). C'est la **convergence**. Avant l'échéance, l'écart traduit les coûts de stockage, d'intérêt et la tension sur les stocks.

### Livraison physique ou règlement en espèces

- **Livraison physique** : le vendeur livre, l'acheteur reçoit et paie. La plupart des spéculateurs sortent bien avant pour ne pas se retrouver avec des barils ou des tonnes à stocker. En avril 2020, l'incapacité de certains détenteurs de contrats pétroliers à stocker a contribué à des prix négatifs sur l'échéance rapprochée (voir [Contango et déport](/matieres-premieres/contango-backwardation)) [à vérifier à la source].
- **Règlement en espèces** : on règle la différence de prix (utilisé pour certains contrats, comme des indices).

### La base : l'écart local

Le prix qu'obtient un agriculteur ou un exploitant n'est pas exactement le prix du contrat de référence. Il dépend du lieu, de la qualité, du transport, des stocks locaux. La **base** (prix local − prix à terme) est souvent négative pour un producteur éloigné du point de livraison et varie dans le temps.

**Exemple de couverture d'un agriculteur.**

Un agriculteur attend 100 000 boisseaux de maïs (20 contrats de 5 000). En été, le contrat de décembre vaut **4,50 $**. Il **vend 20 contrats**.

À la récolte :
- le contrat de décembre est tombé à **4,00 $** ;
- le prix local est de **3,75 $** (base de −0,25 $).

| Poste | Calcul | Résultat |
|---|---|---|
| Vente de la récolte au prix local | 3,75 × 100 000 | 375 000 $ |
| Gain sur les contrats | (4,50 − 4,00) × 100 000 | 50 000 $ |
| **Total** | | **425 000 $** soit **4,25 $** le boisseau |

Sans couverture, il aurait encaissé 375 000 $. Avec elle, il a **verrouillé** à peu près le prix à terme initial (4,50 $) corrigé de la base (−0,25 $). S'il avait fallu que le prix monte, il aurait perdu sur ses contrats mais gagné sur sa récolte : la couverture **supprime l'incertitude, pas seulement le risque de baisse**. Le **risque de base** (la base finale peut différer de la base prévue) subsiste (voir [La couverture (hedging)](/marches-et-instruments/couverture)).

### Qui trade quoi ?

- **Couvreurs** (*hedgers*) : producteurs, industriels, compagnies aériennes, négociants.
- **Spéculateurs** : fonds, particuliers ; ils prennent le risque que les couvreurs veulent éviter et apportent de la liquidité.
- **Arbitragistes** : exploitent les écarts de prix entre échéances ou places.

### Le rapport hebdomadaire des positions

Aux États-Unis, la CFTC publie chaque semaine le rapport **Commitments of Traders** qui détaille les positions des couvreurs et des spéculateurs : un indicateur de sentiment et de risque d'encombrement [à vérifier à la source].

## 5. Exemples réels 🌍

- **Compagnie aérienne** : elle achète du kérosène à terme pour fixer une partie de ses coûts des mois suivants.
- **Producteur de cuivre** : il vend à terme une partie de sa production pour garantir ses marges.
- **Fonds** : il prend des positions sur plusieurs échéances pour jouer la forme de la courbe.

## 6. Passer à la pratique 🛠️

1. **Identifie le contrat de référence** de la matière (symbole, taille, échéances, lieu).
2. **Calcule la valeur notionnelle** d'un contrat avant d'imaginer en acheter.
3. **Compare comptant et terme** pour lire l'état du marché.
4. **Si tu te couvres**, estime la base et ne couvre qu'une partie de ton exposition au début.
5. **Si tu spécules**, ne garde pas de contrat jusqu'à la livraison et connais la date de fin de négociation.
6. **Prévois des liquidités** pour les appels de marge.

*Contenu éducatif, pas un conseil en investissement personnalisé. Les tailles de contrat sont indicatives : à vérifier à la source auprès de la bourse concernée.*

## 7. Les erreurs classiques ⚠️

- **Confondre le prix du contrat rapproché avec le prix « du jour ».**
- **Oublier la base** dans une couverture.
- **Ne pas anticiper la livraison** d'un contrat à règlement physique.
- **Sous-estimer le levier** et les appels de marge.
- **Croire que la couverture protège de tout** : elle fige un prix, elle supprime aussi le gain potentiel.

## 8. Niveau expert 🎓

- **Prix à terme et espérance.** Le prix à terme n'est pas, en général, une prévision non biaisée du prix futur : il intègre une prime de risque et des coûts de portage. Les études sur la « prime de risque des futures » donnent des résultats nuancés selon les marchés.
- **Couverture optimale.** Le **ratio de couverture à variance minimale** est la pente de la régression des variations du prix comptant sur celles du prix à terme ; il peut différer de 1 quand la base est volatile.
- **Dérives de la liquidité.** Les contrats les plus lointains sont peu liquides ; les « spreads calendaires » (acheter une échéance, vendre une autre) sont une manière d'exprimer une vue sur les stocks.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Comptant = maintenant, terme = prix fixé d'avance.
- Convergence à l'échéance.
- La base compte autant que le prix.
- Un contrat est un engagement ferme : prévois sortie et liquidités.

## Conclusion 🏁

Comptant et terme sont les deux faces d'un même marché. L'un dit où l'on en est, l'autre ce que le marché anticipe et facture pour attendre. Comprendre leur relation est indispensable pour se couvrir, pour lire la courbe et pour éviter les pièges des produits adossés aux contrats à terme.

À toi de jouer : choisis un contrat sur une matière première, trouve sa taille, son échéance suivante et son lieu de livraison, puis calcule la valeur notionnelle d'un contrat. Quel dépôt de garantie la bourse exige-t-elle ?

## Sources 📚

- CME Group, ICE : spécifications de contrats ; CFTC : *Commitments of Traders*.
- John Hull, *Options, Futures and Other Derivatives*.
- Organisation de coopération et de développement économiques et FAO : documents sur les instruments de gestion des risques agricoles.
- Hélyette Geman, *Commodities and Commodity Derivatives* (2005).
