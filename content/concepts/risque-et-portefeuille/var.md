---
titre: "La Value at Risk (VaR)"
emoji: "🌡️"
anglais: "Value at Risk (VaR) and expected shortfall"
sousBranche: mesures
ordre: 6
nature: indicateur
niveau: expert
essentiel: false
resume: "La perte qu'un portefeuille ne devrait pas dépasser, avec un certain niveau de confiance, sur une période donnée. Pratique et très utilisée par les banques, mais muette sur ce qui se passe au-delà."
prerequis: ["volatilite", "drawdown"]
lies: ["volatilite", "stress-tests", "cygnes-noirs", "correlations-de-crise", "bale-3", "risque-systemique", "drawdown"]
statut: redige
---

Imagine un bulletin météo qui dit : « Demain, il y a 95 % de chances qu'il ne tombe pas plus de 10 millimètres de pluie. » C'est utile pour savoir s'il faut un parapluie. Mais cela ne dit rien des 5 % restants : petite averse ou déluge ? La **Value at Risk** est ce bulletin météo pour les pertes financières, avec exactement la même faiblesse.

## 1. C'est quoi ? 🧩

La **Value at Risk** (VaR, « valeur en risque ») est **la perte maximale attendue sur une période donnée, avec un niveau de confiance donné**.

Exemple : « La VaR à 1 jour à 99 % de ce portefeuille est de 2 300 €. » Cela signifie : dans 99 jours sur 100, la perte de la journée ne devrait pas dépasser 2 300 € ; **un jour sur 100, elle devrait la dépasser**, d'un montant inconnu.

Elle a été popularisée par la banque J.P. Morgan au début des années 1990, avec la publication de sa méthode *RiskMetrics* en 1994.

> **En langage de pro :** *Value at Risk (VaR)*, *confidence level*, *holding period*, *historical VaR*, *parametric VaR*, *Monte Carlo VaR*, *expected shortfall (ES)*, *CVaR*, *backtesting*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elle résume le risque en un seul montant en euros**, compréhensible par une direction ou un régulateur.
- **Elle permet de fixer des limites** de risque aux traders et aux portefeuilles.
- **Elle a longtemps servi de base aux exigences de capital des banques** (voir [Bâle III](/monnaie-et-taux/bale-3)).
- **Ses limites sont aussi instructives que ses usages** : c'est l'exemple type d'une mesure qui peut donner une fausse impression de sécurité.

## 4. Comment ça marche ⚙️

### Les trois méthodes

| Méthode | Principe | Avantage | Limite |
|---|---|---|---|
| Paramétrique | on suppose une loi normale et on utilise la volatilité | simple, rapide | sous-estime les événements extrêmes |
| Historique | on rejoue les variations passées réelles | pas d'hypothèse de loi | dépend de la période choisie |
| Monte-Carlo | on simule des milliers de scénarios | souple, gère les produits complexes | dépend du modèle choisi |

### Un exemple paramétrique

Portefeuille de 100 000 €, volatilité quotidienne de 1 % :

| Niveau de confiance | Multiplicateur (loi normale) | VaR à 1 jour |
|---|---|---|
| 95 % | 1,645 | environ 1 650 € |
| 99 % | 2,326 | environ 2 330 € |

Sur 10 jours, on multiplie souvent par √10 : la VaR à 99 % devient environ **7 360 €** (en supposant des journées indépendantes, ce qui est discutable en crise).

### Le contrôle a posteriori

Avec une VaR à 99 %, on s'attend à environ **2 à 3 dépassements** sur 250 jours de bourse. Si on en compte beaucoup plus, le modèle sous-estime le risque : c'est le *backtesting*, imposé aux banques par les régulateurs.

### L'expected shortfall

Pour répondre à la question « et au-delà ? », on calcule l'**expected shortfall** (ES, ou CVaR) : **la perte moyenne les jours où la VaR est dépassée**. Dans l'exemple, l'ES à 97,5 % est d'environ **2 340 €**. Les régulateurs bancaires ont remplacé la VaR à 99 % par l'ES à 97,5 % dans la révision des règles sur le risque de marché (« FRTB ») [à vérifier à la source : Comité de Bâle].

## 5. Exemples réels 🌍

- **2007-2008.** De nombreuses banques ont connu des pertes très supérieures à leur VaR, beaucoup plus souvent que prévu : les modèles calibrés sur des années calmes sous-estimaient la crise.
- **La « baleine de Londres » (2012).** Chez JPMorgan, une modification du modèle de VaR d'un portefeuille a réduit artificiellement le risque affiché, alors que les positions accumulaient des pertes de plusieurs milliards de dollars [à vérifier à la source : rapport du Sénat américain, 2013].
- **Les gestionnaires de fonds** publient des indicateurs de risque proches de la VaR dans leurs documents réglementaires.

## 6. Passer à la pratique 🛠️

1. **Pour un particulier**, la VaR a surtout un intérêt pédagogique : traduis la volatilité de ton portefeuille en perte possible sur un mois ou un an.
2. **Regarde toujours au-delà** : utilise l'expected shortfall ou des scénarios extrêmes (voir [Les stress tests](/risque-et-portefeuille/stress-tests)).
3. **Utilise une période historique incluant des crises** pour une VaR historique.
4. **Vérifie le nombre de dépassements** si tu utilises un modèle.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Croire que la VaR est la perte maximale possible.** C'est un seuil, pas un plafond.
- **Supposer une loi normale** pour des marchés aux queues épaisses (voir [Les cygnes noirs](/risque-et-portefeuille/cygnes-noirs)).
- **Calibrer sur une période calme**, ce qui fait baisser la VaR juste avant une crise.
- **Additionner des VaR** : la VaR d'un ensemble n'est pas la somme des VaR, et elle peut même, dans certains cas, être supérieure à cette somme.

## 8. Niveau expert 🎓

- **La cohérence.** Artzner, Delbaen, Eber et Heath (1999) ont défini les propriétés d'une « mesure de risque cohérente ». La VaR ne respecte pas toujours la sous-additivité (le risque d'un portefeuille diversifié peut paraître supérieur à la somme des risques), alors que l'expected shortfall la respecte.
- **La procyclicité.** Quand la volatilité monte, la VaR monte, ce qui pousse de nombreux acteurs à réduire leurs positions en même temps : la mesure de risque devient elle-même un amplificateur de crise.
- **La critique de Taleb** : une mesure fondée sur le passé récent donne une précision illusoire au risque des événements rares.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- VaR = perte qu'on ne devrait pas dépasser, X fois sur 100.
- Elle ne dit rien des pires jours : complète-la par l'expected shortfall.
- Elle dépend fortement du modèle et de la période.
- Associe-la toujours à des stress tests.

## Conclusion 🏁

La VaR a apporté un langage commun du risque : un chiffre en euros, une probabilité, une période. Mais elle mesure le risque des jours ordinaires, pas celui des catastrophes. Utilisée comme un thermomètre parmi d'autres, elle est précieuse ; prise pour une garantie, elle est dangereuse.

À toi de jouer : avec la volatilité annuelle de ton portefeuille, estime la perte qu'il ne devrait pas dépasser une année sur vingt, puis compare-la à sa pire année réelle.

## Sources 📚

- J.P. Morgan, *RiskMetrics Technical Document* (1994 ; 4ᵉ édition 1996).
- Philippe Jorion, *Value at Risk* (3ᵉ édition, 2006).
- Philippe Artzner, Freddy Delbaen, Jean-Marc Eber et David Heath, « Coherent Measures of Risk », *Mathematical Finance*, 1999.
- Comité de Bâle sur le contrôle bancaire, *Minimum capital requirements for market risk* (2019).
- Sénat des États-Unis, rapport sur les pertes de la « London Whale » (2013).
