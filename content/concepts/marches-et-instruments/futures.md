---
titre: "Contrats à terme (futures)"
emoji: "⏩"
anglais: "futures contracts"
sousBranche: derives
ordre: 2
nature: concept
niveau: intermediaire
essentiel: false
resume: "Un engagement ferme d'acheter ou de vendre un actif à une date future, à un prix fixé aujourd'hui, échangé en Bourse avec un dépôt de garantie."
prerequis: ["produit-derive"]
lies: ["produit-derive", "options", "couverture", "spot-et-futures", "contango-backwardation", "levier-et-marge", "rapport-cot"]
statut: redige
---

Imagine que tu réserves aujourd'hui une voiture qui sera livrée dans trois mois, à un prix fixé dès maintenant. Si les prix des voitures montent entre-temps, tu as fait une bonne affaire ; s'ils baissent, tu paieras quand même le prix convenu. Un **contrat à terme**, c'est ce type d'engagement, standardisé et échangé en Bourse, sur un indice, une obligation, une devise ou une matière première.

## 1. C'est quoi ? 🧩

Un **contrat à terme** (*future*) est **un engagement ferme, pour l'acheteur comme pour le vendeur, d'échanger un actif à une date future (l'échéance), à un prix fixé aujourd'hui**.

Ses caractéristiques :

- **Standardisé** : taille, échéance, qualité du sous-jacent sont fixées par la Bourse.
- **Échangé sur un marché organisé** (CME, Eurex, Euronext, ICE) et garanti par une chambre de compensation.
- **Avec dépôt de garantie** : on ne paie pas la totalité de la valeur, seulement une marge.
- **Réévalué chaque jour** : les gains et pertes sont crédités ou débités quotidiennement.

À la différence d'une option, il n'y a **pas de droit de renoncer** : les deux parties sont engagées.

> **En langage de pro :** *futures*, *forward* (contrat à terme de gré à gré), *initial margin*, *variation margin*, *mark-to-market*, *expiry*, *roll* (passage d'une échéance à la suivante).

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **C'est l'outil de base de la couverture** pour les producteurs, les industriels et les gérants (voir [Couverture](/marches-et-instruments/couverture)).
- **Les contrats à terme sur indices et sur obligations sont parmi les marchés les plus liquides du monde**, souvent là où les prix réagissent en premier.
- **Ils servent à calculer des probabilités de taux** (voir [Probabilités de taux implicites](/monnaie-et-taux/probabilites-de-taux)).
- **Les prix des matières premières** que l'on voit dans l'actualité sont souvent ceux des contrats à terme (voir [Prix au comptant et prix à terme](/matieres-premieres/spot-et-futures)).

## 4. Comment ça marche ⚙️

### Un exemple sur indice

Le contrat à terme sur le CAC 40 vaut **10 € par point d'indice**. À 7 500 points, un contrat représente une exposition de **75 000 €** [à vérifier à la source pour la taille actuelle du contrat].

- Si l'indice monte de 100 points, l'acheteur gagne **1 000 €** par contrat, le vendeur les perd.
- Le dépôt de garantie exigé n'est qu'une fraction de 75 000 € : c'est l'**effet de levier**.

### Le règlement quotidien

Chaque soir, la chambre de compensation calcule la variation de valeur du contrat et débite le perdant pour créditer le gagnant. Si ton compte tombe sous un certain seuil, tu reçois un **appel de marge** : il faut remettre de l'argent, sinon ta position est fermée (voir [Levier et appels de marge](/risque-et-portefeuille/levier-et-marge)).

### À l'échéance

- **Livraison physique** : certains contrats (par exemple sur des obligations ou des matières premières) peuvent donner lieu à la livraison du sous-jacent.
- **Règlement en espèces** : pour les indices, on règle simplement la différence.

La plupart des positions sont fermées ou « roulées » sur l'échéance suivante avant la date de livraison.

### Le prix à terme et le prix au comptant

Le prix du contrat à terme diffère du prix au comptant, à cause des taux d'intérêt, des dividendes, des coûts de stockage. Pour les matières premières, cet écart forme une courbe en **contango** ou en **déport** (voir [Contango et backwardation](/matieres-premieres/contango-backwardation)).

## 5. Exemples réels 🌍

- **Le pétrole à prix négatif.** Le 20 avril 2020, le contrat à terme sur le pétrole WTI à échéance de mai a clôturé autour de − 37 dollars le baril : des détenteurs de contrats sans capacité de stockage ont dû payer pour s'en débarrasser avant la livraison.
- **Les contrats à terme sur le S&P 500** du CME sont parmi les instruments les plus échangés au monde et s'échangent presque 24 heures sur 24 en semaine.
- **Le Bund.** Le contrat à terme sur les obligations allemandes à 10 ans, échangé sur Eurex, sert de référence pour la couverture des taux en euros.

## 6. Passer à la pratique 🛠️

1. **Calcule l'exposition réelle** d'un contrat (prix × multiplicateur), pas seulement le dépôt de garantie.
2. **Prévois une réserve** pour faire face aux appels de marge.
3. **Note les dates d'échéance** et les coûts de « roulement ».
4. **Pour un particulier**, les ETF sont souvent une façon plus simple de s'exposer à un indice sans levier (voir [ETF](/marches-et-instruments/etf)).

*Contenu éducatif, pas un conseil en investissement. Les contrats à terme comportent un effet de levier et un risque de perte supérieure à la mise.*

## 7. Les erreurs classiques ⚠️

- **Confondre dépôt de garantie et risque maximal** : les pertes peuvent dépasser le dépôt.
- **Oublier l'échéance** et la livraison possible.
- **Ignorer l'effet du « roulement »** sur la performance des produits qui investissent via des contrats à terme (voir [Les pièges des ETF de matières premières](/matieres-premieres/pieges-etf-matieres-premieres)).

## 8. Niveau expert 🎓

- **Le prix à terme théorique.** Pour un indice boursier, le prix à terme ≈ prix au comptant × (1 + taux d'intérêt − rendement du dividende), sur la durée du contrat. Des arbitragistes exploitent les écarts à cette relation, ce qui la maintient.
- **Forward contre future.** Un *forward* est un contrat à terme de gré à gré, sur mesure, sans règlement quotidien, avec un risque de contrepartie. Le *future* est standardisé, coté et compensé.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Future = engagement ferme, à prix fixé, à une date future.
- Coté, standardisé, garanti par une chambre de compensation.
- Dépôt de garantie + règlement quotidien = levier et appels de marge.
- Exposition réelle = prix × multiplicateur.

## Conclusion 🏁

Les contrats à terme sont la colonne vertébrale des marchés dérivés : simples dans leur principe, puissants dans leurs usages. Ils permettent aux producteurs de se protéger et aux marchés de découvrir les prix, mais leur levier exige une discipline sans faille.

À toi de jouer : trouve le prix actuel du contrat à terme sur le CAC 40 et compare-le au niveau de l'indice au comptant. L'écart est-il positif ou négatif ?

## Sources 📚

- Euronext : caractéristiques du contrat à terme sur l'indice CAC 40.
- CME Group et Eurex : spécifications des contrats.
- John C. Hull, *Options, Futures, and Other Derivatives*.
- CFTC : rapport sur les événements du marché du pétrole brut du 20 avril 2020.
