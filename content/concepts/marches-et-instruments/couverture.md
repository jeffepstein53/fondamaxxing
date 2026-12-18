---
titre: "La couverture (hedging)"
emoji: "🧥"
anglais: "hedging"
sousBranche: derives
ordre: 8
nature: methode
niveau: intermediaire
essentiel: false
resume: "Prendre une position qui compense un risque qu'on a déjà : se protéger contre une baisse, une hausse des taux ou une variation de change, au prix d'un coût ou d'un gain renoncé."
prerequis: ["produit-derive", "risque"]
lies: ["futures", "options", "swaps", "couvrir-un-portefeuille", "beta", "parite-des-taux", "risque"]
statut: redige
---

Imagine que tu pars en randonnée en montagne. Le temps est beau, mais tu emportes quand même un imperméable dans ton sac. Il pèse un peu, et si le soleil reste au rendez-vous, tu l'auras porté pour rien. Mais si l'orage éclate, il te sauvera la journée. Sur les marchés, emporter cet imperméable s'appelle la **couverture**.

## 1. C'est quoi ? 🧩

La **couverture**, c'est **prendre une position qui gagne de la valeur quand une autre position perd**, afin de réduire un risque qu'on porte déjà.

Exemples :

| Risque | Couverture possible |
|---|---|
| Baisse d'un portefeuille d'actions | vendre des contrats à terme sur indice, acheter des options de vente |
| Hausse des taux pour un emprunteur à taux variable | swap de taux, plafond de taux (voir [Swaps](/marches-et-instruments/swaps)) |
| Baisse du dollar pour un exportateur européen | vendre des dollars à terme |
| Hausse du prix du kérosène pour une compagnie aérienne | acheter des contrats à terme sur le pétrole |

> **En langage de pro :** *hedging*, *hedge ratio*, *basis risk* (risque de base), *natural hedge* (couverture naturelle), *overlay*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Les entreprises se couvrent pour stabiliser leurs résultats** et planifier leurs investissements.
- **Les investisseurs se couvrent pour limiter leurs pertes** sans vendre leurs actifs (voir [Couvrir un portefeuille](/risque-et-portefeuille/couvrir-un-portefeuille)).
- **C'est la raison d'être principale des produits dérivés** (voir [Qu'est-ce qu'un produit dérivé ?](/marches-et-instruments/produit-derive)).

## 4. Comment ça marche ⚙️

### Le coût de la couverture

Toute couverture a un prix, sous l'une de ces formes :

- **un coût explicite** : la prime d'une option de vente (voir [Les options](/marches-et-instruments/options)) ;
- **un gain renoncé** : avec un contrat à terme ou un swap, on ne profite plus d'une évolution favorable.

### Le ratio de couverture

Pour couvrir un portefeuille d'actions de 100 000 € dont la sensibilité au marché (le **bêta**) est de 1,2, il faut vendre environ **120 000 €** de contrats à terme sur indice (voir [Bêta](/risque-et-portefeuille/beta)). Avec un contrat à terme sur le CAC 40 représentant environ 75 000 €, cela fait environ **1,6 contrat**, d'où des couvertures souvent approximatives pour les petits montants.

### Le risque de base

La couverture n'est jamais parfaite : l'instrument de couverture ne bouge pas exactement comme l'actif couvert. Une compagnie aérienne qui se couvre avec du pétrole brut, alors qu'elle consomme du kérosène, garde un **risque de base**.

### Les couvertures naturelles

Une entreprise qui a des coûts et des revenus dans la même monnaie est naturellement couverte contre le change, sans aucun produit dérivé.

## 5. Exemples réels 🌍

- **Les compagnies aériennes.** Beaucoup couvrent une partie de leur consommation de carburant sur 12 à 24 mois. Quand le pétrole s'est effondré en 2020, certaines ont subi des pertes sur leurs couvertures, tout en payant leur carburant moins cher.
- **Les exportateurs européens.** Les grands groupes exportateurs vendent à terme une partie de leurs recettes futures en dollars pour sécuriser leurs marges, ce qui atténue l'effet des variations de l'euro sur leurs résultats.
- **Metallgesellschaft (1993).** Ce groupe allemand a subi de lourdes pertes sur une stratégie de couverture de contrats pétroliers à long terme avec des contrats à terme courts, à cause des appels de marge et du risque de base : un cas d'école de couverture mal maîtrisée.

## 6. Passer à la pratique 🛠️

1. **Identifie précisément le risque** à couvrir : quel actif, quel montant, quelle durée ?
2. **Choisis l'instrument** : contrat à terme (pas de coût initial, mais gain renoncé), option (coût initial, mais potentiel de gain conservé).
3. **Calcule le ratio de couverture.**
4. **Prévois la liquidité nécessaire** aux appels de marge.
5. **Pour un particulier, la diversification et une part de liquidités** sont souvent les couvertures les plus simples.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Se couvrir trop tard**, quand la protection est devenue chère.
- **Transformer la couverture en spéculation**, en couvrant plus que son exposition réelle.
- **Oublier le risque de base** et les appels de marge.
- **Juger une couverture sur son résultat** : une assurance qui n'a pas servi n'était pas une erreur (voir [Résultat et décision](/finance-comportementale/resultat-vs-decision)).

## 8. Niveau expert 🎓

- **Le ratio de couverture optimal.** Quand l'instrument de couverture et l'actif ne bougent pas exactement ensemble, le ratio qui minimise la variance est égal à la corrélation multipliée par le rapport des volatilités, ce qui donne souvent un ratio inférieur à 1.
- **Couvrir ou ne pas couvrir le change.** Pour un investisseur en actions étrangères, couvrir le risque de change réduit la volatilité à court terme, mais a un coût lié à l'écart de taux (voir [Parité des taux d'intérêt](/monnaie-et-taux/parite-des-taux)). Le choix dépend de l'horizon, de la classe d'actifs et de la monnaie.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Couverture = position qui compense un risque existant.
- Elle a toujours un prix : une prime ou un gain renoncé.
- Calcule ton ratio et prévois les appels de marge.
- Une couverture parfaite n'existe pas : attention au risque de base.

## Conclusion 🏁

La couverture est l'imperméable de l'investisseur et de l'entreprise : on la paie en espérant ne pas en avoir besoin. Bien utilisée, elle stabilise les résultats et protège contre les orages ; mal utilisée, elle devient une source de risque à elle seule.

À toi de jouer : imagine que tu détiens 50 000 € d'actions américaines. Liste deux façons de te protéger contre une baisse du dollar, et leur coût.

## Sources 📚

- John C. Hull, *Options, Futures, and Other Derivatives*.
- A. Mello et J. Parsons, « Maturity Structure of a Hedge Matters: Lessons from the Metallgesellschaft Debacle », *Journal of Applied Corporate Finance*, 1995.
- Rapports annuels de compagnies aériennes et de grands exportateurs (politiques de couverture).
