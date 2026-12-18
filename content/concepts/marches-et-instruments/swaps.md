---
titre: "Les swaps"
emoji: "🔁"
anglais: "swaps"
sousBranche: derives
ordre: 6
nature: concept
niveau: expert
essentiel: false
resume: "Des contrats d'échange de flux financiers, le plus souvent un taux fixe contre un taux variable : l'un des plus grands marchés du monde, outil clé de gestion du risque de taux."
prerequis: ["produit-derive", "courbe-des-taux"]
lies: ["produit-derive", "couverture", "courbe-des-taux", "duration", "parite-des-taux", "cds", "probabilites-de-taux"]
statut: redige
---

Imagine deux voisins. Le premier a un crédit à taux variable et dort mal, de peur que les taux montent. Le second a un crédit à taux fixe et pense que les taux vont baisser. Ils s'entendent : le premier paiera au second un taux fixe, et le second paiera au premier le taux variable. Chacun garde son propre crédit, mais ils échangent les flux d'intérêts. Ce type d'accord s'appelle un **swap**.

## 1. C'est quoi ? 🧩

Un **swap** (contrat d'échange) est **un contrat par lequel deux parties s'échangent des flux financiers pendant une durée donnée**, calculés sur un montant de référence (le **notionnel**) qui, lui, n'est généralement pas échangé.

Les principaux types :

| Type | Ce qui est échangé |
|---|---|
| **Swap de taux** | un taux fixe contre un taux variable (€STR, SOFR…) dans la même monnaie |
| **Swap de devises** | des flux d'intérêts et de capital dans deux monnaies différentes |
| **Swap indexé au jour le jour (OIS)** | un taux fixe contre la moyenne d'un taux au jour le jour |
| **Swap d'inflation** | un taux fixe contre l'inflation réalisée |
| **Swap de rendement total** | le rendement d'un actif contre un taux de financement |

> **En langage de pro :** *interest rate swap (IRS)*, *payer / receiver swap*, *swap rate*, *OIS*, *cross-currency swap*, *total return swap*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Les swaps de taux forment le plus grand compartiment du marché des dérivés** en montant notionnel, selon la Banque des règlements internationaux.
- **Ils permettent aux entreprises, banques et assureurs de gérer leur risque de taux** (voir [Couverture](/marches-et-instruments/couverture)).
- **Les taux de swap servent de référence** pour de nombreux prêts et pour mesurer les anticipations de taux (voir [Probabilités de taux implicites](/monnaie-et-taux/probabilites-de-taux)).

## 4. Comment ça marche ⚙️

### Un exemple de swap de taux

Une entreprise a emprunté 10 millions d'euros à taux variable (indexé sur l'€STR). Elle craint une hausse des taux. Elle conclut avec une banque un swap sur 10 millions : elle **paie un taux fixe de 3 %** et **reçoit l'€STR**.

| Si l'€STR vaut… | Elle reçoit | Elle paie | Flux net du swap |
|---|---|---|---|
| 3,5 % | 350 000 € | 300 000 € | **+ 50 000 €** |
| 2 % | 200 000 € | 300 000 € | **− 100 000 €** |

Combiné avec son emprunt à taux variable, le swap lui donne un coût **fixe**, proche de 3 % (plus sa marge de crédit) : elle ne gagne plus si les taux baissent, mais elle est protégée s'ils montent.

### Ce que vaut un swap

Au départ, le taux fixe est choisi pour que le swap vaille zéro pour les deux parties. Ensuite, sa valeur évolue avec les taux : si les taux montent, le payeur du taux fixe gagne en valeur. Un swap de taux se comporte comme une position sur des obligations : il a une **duration** (voir [Duration](/marches-et-instruments/duration)).

### Le risque de contrepartie

Le swap dure souvent plusieurs années : si la contrepartie fait défaut, on perd la valeur positive du contrat. D'où la compensation centrale obligatoire depuis 2008 pour les swaps standardisés, et l'échange de garanties.

## 5. Exemples réels 🌍

- **Le premier grand swap de devises.** En 1981, IBM et la Banque mondiale ont conclu un swap de devises, souvent cité comme le point de départ du marché moderne des swaps.
- **La fin du Libor.** Les swaps en dollars et en livres, longtemps indexés sur le Libor, ont été basculés vers des taux fondés sur des transactions réelles (SOFR, SONIA) entre 2021 et 2023 (voir [Le corridor de taux](/monnaie-et-taux/corridor-de-taux)).
- **Les fonds de pension britanniques en 2022.** Des stratégies de couverture avec effet de levier fondées sur des swaps et des obligations ont provoqué des appels de marge massifs quand les taux britanniques ont bondi (voir [Finance parallèle](/monnaie-et-taux/shadow-banking)).

## 6. Passer à la pratique 🛠️

1. **Pour un emprunteur à taux variable**, un swap ou un plafond de taux (*cap*) peut sécuriser le coût de la dette.
2. **Suis les taux de swap à 2, 5 et 10 ans** : ils reflètent les anticipations de taux et servent de référence aux crédits.
3. **Garde en tête que la protection a un coût d'opportunité** : si les taux baissent, on ne profite pas de la baisse.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Confondre notionnel et risque.**
- **Oublier les appels de marge** que peut entraîner un swap en cas de forte variation des taux.
- **Croire qu'un swap supprime tout risque** : il transforme un risque de taux en risque de contrepartie et de liquidité.

## 8. Niveau expert 🎓

- **L'écart de swap.** La différence entre le taux de swap et le rendement d'une obligation d'État de même échéance (*swap spread*) reflète le risque de crédit bancaire, l'offre d'obligations d'État et les contraintes de bilan. Il est devenu négatif aux États-Unis sur les échéances longues depuis 2015, une anomalie liée notamment aux contraintes réglementaires des banques.
- **Les swaps comme outil de politique monétaire.** Les swaps indexés au jour le jour (OIS) sont la principale source pour mesurer les anticipations de politique monétaire, car ils reflètent directement la trajectoire attendue des taux au jour le jour.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Swap = échange de flux, souvent fixe contre variable.
- Il permet de transformer une dette variable en dette fixe, et inversement.
- Il a une duration et peut entraîner des appels de marge.
- Les taux de swap sont des références de marché.

## Conclusion 🏁

Les swaps sont la tuyauterie invisible de la gestion du risque de taux. Les entreprises, les banques et les États s'en servent chaque jour. Les comprendre, c'est comprendre comment le monde financier se protège, et parfois s'expose, face aux variations des taux.

À toi de jouer : trouve le taux de swap à 10 ans en euros et compare-le au taux de l'OAT à 10 ans.

## Sources 📚

- Banque des règlements internationaux : statistiques sur les dérivés de gré à gré.
- John C. Hull, *Options, Futures, and Other Derivatives*.
- ISDA : documentation et transition vers les taux de référence sans risque.
- Banque d'Angleterre : rapport sur l'intervention de septembre 2022.
