---
titre: "CDS (assurance contre le défaut)"
emoji: "☂️"
anglais: "credit default swaps (CDS)"
sousBranche: derives
ordre: 7
nature: concept
niveau: expert
essentiel: false
resume: "Un contrat qui fonctionne comme une assurance contre la faillite d'un emprunteur : son prix est un thermomètre du risque de crédit des entreprises et des États."
prerequis: ["produit-derive", "spread-de-credit"]
lies: ["spread-de-credit", "notation", "swaps", "subprimes", "risque-systemique", "crise-zone-euro"]
statut: redige
---

Imagine que tu as prêté de l'argent à une entreprise et que tu crains sa faillite. Tu vas voir un assureur : chaque année, tu lui verses une prime, et si l'entreprise fait faillite, il te rembourse ta perte. Sur les marchés, ce contrat s'appelle un **CDS**. Mais à la différence d'une assurance habitation, tu peux acheter cette protection… même sans avoir prêté un centime à l'entreprise.

## 1. C'est quoi ? 🧩

Un **CDS** (*credit default swap*, contrat d'échange sur risque de défaut) est **un contrat par lequel l'acheteur de protection verse une prime régulière au vendeur de protection, qui s'engage à l'indemniser si un emprunteur donné (l'entité de référence) fait défaut**.

- **L'acheteur de protection** paie une prime annuelle, exprimée en points de base du montant couvert.
- **Le vendeur de protection** encaisse la prime et paie en cas d'« événement de crédit » (défaut de paiement, faillite, restructuration selon les contrats).

Exemple : protection sur 10 millions d'euros de dette d'une entreprise à **100 points de base** = **100 000 €** par an. Si l'entreprise fait défaut et que ses obligations ne valent plus que 40 % de leur valeur, le vendeur paie environ **6 millions d'euros**.

> **En langage de pro :** *CDS*, *protection buyer / seller*, *CDS spread*, *credit event*, *naked CDS*, *CDS index* (iTraxx, CDX).

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Le prix d'un CDS est un thermomètre en temps réel** du risque de défaut perçu par le marché (voir [Écart de crédit](/monnaie-et-taux/spread-de-credit)).
- **Les CDS sur les États** sont suivis de près lors des crises de dette publique.
- **Ils ont joué un rôle central dans la crise de 2008** (voir [Crise des subprimes](/histoire-et-cadre/subprimes)).

## 4. Comment ça marche ⚙️

### Les usages

1. **La couverture** : un prêteur ou un détenteur d'obligations se protège contre le défaut.
2. **La spéculation** : acheter de la protection pour parier sur la dégradation d'un emprunteur, sans détenir sa dette (*CDS à nu*).
3. **L'expression d'une opinion** sans acheter d'obligations, par exemple via des indices de CDS (iTraxx en Europe, CDX aux États-Unis).

### Le risque de contrepartie

L'acheteur de protection dépend de la solidité du vendeur : si celui-ci ne peut pas payer au moment du défaut, la protection ne vaut rien. C'est précisément ce qui s'est passé avec AIG en 2008.

### Qui décide qu'il y a défaut ?

Des comités réunissant de grandes banques et des investisseurs, organisés par l'ISDA (l'association professionnelle des dérivés), déterminent si un « événement de crédit » a eu lieu.

## 5. Exemples réels 🌍

- **AIG (2008).** L'assureur américain avait vendu des protections sur des centaines de milliards de dollars de titres liés aux crédits immobiliers. Incapable de faire face aux appels de garanties, il a été sauvé par la Fed et le Trésor américain.
- **La Grèce (2012).** Lors de la restructuration de la dette grecque, l'ISDA a jugé qu'un événement de crédit avait eu lieu, déclenchant le paiement des CDS sur la Grèce.
- **L'interdiction des CDS souverains à nu.** Depuis 2012, l'Union européenne interdit l'achat de CDS sur la dette d'un État européen sans détenir une exposition à cet État (règlement sur la vente à découvert).
- **Deutsche Bank (mars 2023).** Pendant la crise des banques régionales, une forte hausse du prix des CDS de Deutsche Bank, sur un marché peu liquide, a fait chuter son action, ce qui a relancé le débat sur l'influence des CDS.

## 6. Passer à la pratique 🛠️

1. **Suis les prix des CDS** d'un pays ou d'une entreprise comme indicateur du risque perçu.
2. **Compare-les aux notations** : le marché bouge souvent avant les agences (voir [La notation financière](/marches-et-instruments/notation)).
3. **Méfie-toi des marchés de CDS peu liquides** : quelques transactions peuvent faire bouger fortement les prix.

## 7. Les erreurs classiques ⚠️

- **Croire qu'un CDS élimine tout risque** : il crée un risque de contrepartie.
- **Interpréter un mouvement de CDS sur un marché peu liquide** comme un signal fiable.
- **Oublier que l'achat de protection à nu** est un pari, pas une assurance.

## 8. Niveau expert 🎓

- **La relation entre CDS et obligations.** En théorie, le prix du CDS doit être proche de l'écart de crédit de l'obligation de même échéance. L'écart entre les deux, appelé *base*, peut devenir important en période de crise, pour des raisons de liquidité et de financement.
- **Le débat sur les CDS à nu.** Leurs défenseurs soulignent qu'ils améliorent la découverte des prix et la liquidité ; leurs critiques estiment qu'ils permettent de parier contre un emprunteur et peuvent amplifier les crises, comme lors de la crise de la zone euro.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- CDS = assurance contre le défaut d'un emprunteur.
- Prime en points de base ; indemnisation en cas d'événement de crédit.
- Thermomètre du risque de crédit, mais attention à la liquidité.
- Risque de contrepartie : la protection dépend du vendeur.

## Conclusion 🏁

Les CDS sont à la fois une assurance, un pari et un thermomètre. Ils permettent de se protéger contre le défaut d'un emprunteur, mais aussi de spéculer sur ses difficultés. Leur histoire, d'AIG à la Grèce, montre combien ils peuvent compter dans les crises.

À toi de jouer : cherche le prix actuel du CDS à 5 ans sur la France et compare-le à celui de l'Allemagne et de l'Italie.

## Sources 📚

- ISDA : documentation sur les CDS et comités de détermination.
- Règlement (UE) n° 236/2012 sur la vente à découvert et certains aspects des CDS.
- Financial Crisis Inquiry Commission, rapport final (2011).
- John C. Hull, *Options, Futures, and Other Derivatives*.
