---
titre: "Qu'est-ce qu'un produit dérivé ?"
emoji: "🧬"
anglais: "what is a derivative?"
sousBranche: derives
ordre: 1
nature: concept
niveau: intermediaire
essentiel: false
resume: "Un contrat dont la valeur dépend d'un autre actif (action, taux, devise, matière première) : un outil d'assurance, de spéculation ou d'arbitrage, au cœur de la finance moderne."
prerequis: ["classes-d-actifs", "dette-credit-levier"]
lies: ["futures", "options", "swaps", "cds", "couverture", "cfd", "risque-systemique"]
statut: redige
---

Imagine un agriculteur qui sème son blé au printemps. Il ne sait pas à quel prix il pourra le vendre à l'automne. Un boulanger, de son côté, craint que le prix du blé s'envole. Ils signent un contrat dès le printemps : à l'automne, l'agriculteur livrera son blé au boulanger à un prix fixé aujourd'hui. Ce contrat n'est pas du blé : c'est un engagement dont la valeur **dépend** du prix du blé. C'est un **produit dérivé**.

## 1. C'est quoi ? 🧩

Un **produit dérivé** est **un contrat financier dont la valeur dépend de l'évolution d'un autre actif**, appelé le **sous-jacent** : action, indice boursier, taux d'intérêt, devise, matière première, risque de crédit…

Les grandes familles :

| Famille | Principe | Fiche |
|---|---|---|
| **Contrats à terme** | acheter ou vendre à une date future, à un prix fixé aujourd'hui | [Contrats à terme (futures)](/marches-et-instruments/futures) |
| **Options** | le droit, sans obligation, d'acheter ou de vendre à un prix fixé | [Les options](/marches-et-instruments/options) |
| **Swaps** | échanger des flux financiers (par exemple un taux fixe contre un taux variable) | [Swaps](/marches-et-instruments/swaps) |
| **Dérivés de crédit** | se protéger contre le défaut d'un emprunteur | [CDS](/marches-et-instruments/cds) |

> **En langage de pro :** *derivatives*, *underlying*, *notional* (montant notionnel), *OTC vs exchange-traded*, *hedging*, *speculation*, *arbitrage*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Ils permettent de se protéger** contre des risques : prix, taux, change, défaut (voir [Couverture](/marches-et-instruments/couverture)).
- **Ils permettent de spéculer** avec un fort effet de levier.
- **Ils sont gigantesques** : le montant notionnel des dérivés de gré à gré dépasse plusieurs centaines de milliers de milliards de dollars selon la Banque des règlements internationaux, même si la valeur réellement en jeu est bien plus faible [à vérifier à la source].
- **Ils ont joué un rôle dans plusieurs crises**, dont celle de 2008.

## 4. Comment ça marche ⚙️

### Trois usages

1. **La couverture** : réduire un risque qu'on a déjà (l'agriculteur protège son prix de vente).
2. **La spéculation** : parier sur l'évolution d'un prix, souvent avec peu de mise de départ.
3. **L'arbitrage** : profiter d'écarts de prix entre marchés liés, ce qui contribue à aligner les prix.

### Le notionnel n'est pas la valeur

Un contrat dérivé porte sur un **montant notionnel** (par exemple 10 millions d'euros), mais sa **valeur de marché** est souvent bien plus faible : c'est la différence entre les flux promis par chaque partie. C'est pourquoi les chiffres de notionnel spectaculaires surestiment le risque réel, sans pour autant le rendre négligeable.

### Bourse ou gré à gré

- **Les dérivés cotés** (contrats à terme et options sur Euronext, CME, Eurex) sont standardisés et garantis par une chambre de compensation.
- **Les dérivés de gré à gré** (swaps, CDS, options sur mesure) sont négociés entre deux parties, avec un risque de contrepartie. Depuis la crise de 2008, beaucoup doivent passer par une chambre de compensation (voir [Les places de marché](/marches-et-instruments/places-de-marche)).

### Le levier

Avec un dérivé, une petite mise peut exposer à un montant important : les gains comme les pertes sont amplifiés (voir [Levier et appels de marge](/risque-et-portefeuille/levier-et-marge)).

## 5. Exemples réels 🌍

- **Les origines.** Des contrats à terme sur le riz s'échangeaient au marché de Dojima, à Osaka, dès le XVIIIe siècle ; le Chicago Board of Trade, fondé en 1848, a développé les contrats à terme agricoles standardisés.
- **« Armes financières de destruction massive ».** Dans sa lettre aux actionnaires de 2002, Warren Buffett qualifiait ainsi certains dérivés, en soulignant les risques cachés qu'ils pouvaient créer.
- **AIG en 2008.** L'assureur américain avait vendu d'énormes montants de protections contre le défaut (CDS) sur des titres liés aux crédits immobiliers ; il a dû être sauvé par l'État américain (voir [CDS](/marches-et-instruments/cds)).

## 6. Passer à la pratique 🛠️

1. **Identifie le sous-jacent** et le profil de gains et pertes du contrat.
2. **Calcule ton exposition réelle**, pas seulement ta mise.
3. **Distingue les usages** : te protèges-tu, ou spécules-tu ?
4. **Méfie-toi des produits complexes** dont tu ne comprends pas le fonctionnement.

*Contenu éducatif, pas un conseil en investissement. Les produits dérivés sont complexes et peuvent entraîner des pertes importantes.*

## 7. Les erreurs classiques ⚠️

- **Croire que les dérivés sont uniquement spéculatifs** : ils servent d'abord à gérer des risques.
- **Confondre notionnel et risque réel.**
- **Sous-estimer le levier** et le risque de contrepartie.

## 8. Niveau expert 🎓

- **La valorisation par réplication.** Le principe central de la valorisation des dérivés : un dérivé vaut le coût d'un portefeuille qui reproduit exactement ses flux. C'est l'idée qui a permis la formule de Black-Scholes pour les options (voir [Les options](/marches-et-instruments/options)).
- **La réforme post-2008.** Le G20 de Pittsburgh (2009) a décidé que les dérivés de gré à gré standardisés devaient être compensés par des chambres centrales, déclarés à des référentiels et, si possible, négociés sur des plateformes électroniques. En Europe, ces règles sont fixées par le règlement EMIR.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Dérivé = contrat dont la valeur dépend d'un sous-jacent.
- Usages : couverture, spéculation, arbitrage.
- Le notionnel n'est pas la valeur en jeu, mais le levier amplifie tout.
- Bourse (garantie) ou gré à gré (risque de contrepartie).

## Conclusion 🏁

Les produits dérivés sont des outils puissants, comme un scalpel : précieux entre des mains expertes, dangereux sinon. Ils permettent de se protéger contre presque tous les risques, mais aussi d'en créer de nouveaux. Les comprendre, c'est comprendre une grande partie de la finance moderne.

À toi de jouer : cherche sur le site d'Euronext les caractéristiques du contrat à terme sur le CAC 40 (taille, échéances).

## Sources 📚

- Banque des règlements internationaux : statistiques semestrielles sur les dérivés de gré à gré.
- John C. Hull, *Options, Futures, and Other Derivatives*.
- Berkshire Hathaway : lettre aux actionnaires de 2002.
- Déclaration des chefs d'État du G20, Pittsburgh, septembre 2009 ; règlement (UE) n° 648/2012 (EMIR).
