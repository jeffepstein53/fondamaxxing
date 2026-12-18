---
titre: "Les grecques des options"
emoji: "🔣"
anglais: "option Greeks"
sousBranche: derives
ordre: 4
nature: indicateur
niveau: expert
essentiel: false
resume: "Delta, gamma, thêta, véga : les mesures qui disent comment le prix d'une option réagit au cours du sous-jacent, au temps qui passe et à la volatilité."
prerequis: ["options", "volatilite"]
lies: ["options", "vix", "couverture", "convexite", "volatilite", "short-squeeze"]
statut: redige
---

Imagine le tableau de bord d'un avion. L'altimètre, l'anémomètre, la jauge de carburant : chaque cadran mesure une chose différente, et le pilote doit les surveiller tous. Pour une option, les **grecques** sont ces cadrans : elles mesurent comment son prix réagit à chaque facteur qui l'influence.

## 1. C'est quoi ? 🧩

Les **grecques** sont **des indicateurs de sensibilité du prix d'une option** à ses différents paramètres (voir [Les options](/marches-et-instruments/options)). Elles portent, pour la plupart, des noms de lettres grecques.

| Grecque | Mesure la sensibilité du prix de l'option à… | Intuition |
|---|---|---|
| **Delta** (Δ) | une variation du cours du sous-jacent | combien l'option gagne si l'action monte de 1 € |
| **Gamma** (Γ) | la variation du delta lui-même | à quelle vitesse le delta change |
| **Thêta** (Θ) | le temps qui passe | combien l'option perd chaque jour, toutes choses égales par ailleurs |
| **Véga** (ν) | la volatilité attendue | combien l'option gagne si la volatilité monte d'un point |
| **Rhô** (ρ) | les taux d'intérêt | effet généralement secondaire |

> **En langage de pro :** *Greeks*, *delta hedging*, *gamma exposure*, *time decay*, *vega*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elles permettent de comprendre et de gérer le risque** d'une position en options.
- **Elles expliquent pourquoi une option peut perdre de la valeur** alors que le sous-jacent évolue dans le bon sens.
- **Les couvertures des teneurs de marché, guidées par les grecques, peuvent influencer les marchés eux-mêmes.**

## 4. Comment ça marche ⚙️

### Le delta

- Un call a un delta entre 0 et 1 ; un put, entre − 1 et 0.
- Avec un delta de 0,5, si l'action monte de 2 €, le call gagne environ **1 €**.
- Le delta est aussi souvent interprété, approximativement, comme la probabilité que l'option finisse dans la monnaie.

### Le gamma

Le delta change quand le cours bouge : c'est le gamma. Il est maximal pour les options proches du prix d'exercice et proches de l'échéance. C'est l'équivalent de la **convexité** pour les obligations (voir [Convexité](/marches-et-instruments/convexite)).

### Le thêta : l'ennemi de l'acheteur

Toutes choses égales par ailleurs, une option perd de la valeur chaque jour qui passe, et de plus en plus vite à l'approche de l'échéance. L'acheteur d'option paie ce temps ; le vendeur l'encaisse.

### Le véga

Une hausse de la volatilité attendue rend les options plus chères. Acheter une option quand la volatilité est très élevée peut faire perdre de l'argent même si le cours évolue dans le bon sens, parce que la volatilité retombe ensuite (voir [L'indice de la peur (VIX)](/marches-et-instruments/vix)).

### Gamma contre thêta

Un acheteur d'option est « long gamma » (il profite des grands mouvements) et « court thêta » (il perd avec le temps). Le vendeur est dans la position inverse. Tout le jeu des options consiste à arbitrer entre ces deux forces.

## 5. Exemples réels 🌍

- **La couverture en delta des teneurs de marché.** Les teneurs de marché qui vendent des options se couvrent en achetant ou vendant le sous-jacent selon le delta. Quand ils ont vendu beaucoup de calls et que le cours monte, ils doivent acheter des actions, ce qui peut accentuer la hausse (*gamma squeeze*), comme lors de l'épisode GameStop de janvier 2021 (voir [Short squeeze](/marches-et-instruments/short-squeeze)).
- **Les options à très courte échéance.** L'essor des options sur le S&P 500 arrivant à échéance le jour même a concentré d'importantes expositions en gamma, dont l'effet sur la volatilité de l'indice fait débat.

## 6. Passer à la pratique 🛠️

1. **Avant d'acheter une option**, regarde son delta (exposition) et son thêta (coût quotidien).
2. **Vérifie le niveau de volatilité implicite** : est-elle élevée par rapport à son historique ?
3. **Pour une stratégie à plusieurs options**, additionne les grecques pour connaître l'exposition globale.
4. **Ne vends pas d'options sans comprendre ton gamma** : les grands mouvements peuvent coûter très cher.

*Contenu éducatif, pas un conseil en investissement. Les options sont des produits complexes et risqués.*

## 7. Les erreurs classiques ⚠️

- **Ignorer le thêta** et garder une option qui perd de la valeur chaque jour.
- **Acheter des options après un pic de volatilité** et subir la baisse du véga.
- **Croire que le delta est fixe.**

## 8. Niveau expert 🎓

- **La couverture dynamique.** Le modèle de Black-Scholes repose sur l'idée qu'on peut répliquer une option en ajustant en permanence une position dans le sous-jacent selon le delta. Le coût de cette couverture dépend de la volatilité réellement observée, ce qui relie le prix de l'option à la volatilité.
- **L'exposition gamma agrégée.** Certains analystes estiment l'exposition gamma totale des teneurs de marché sur un indice : positive, elle tend à amortir les mouvements (ils achètent quand ça baisse) ; négative, elle tend à les amplifier.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Delta : sensibilité au cours ; gamma : vitesse du delta.
- Thêta : perte de valeur avec le temps ; véga : sensibilité à la volatilité.
- Acheteur : long gamma, court thêta ; vendeur : l'inverse.
- Additionne les grecques pour connaître ton exposition totale.

## Conclusion 🏁

Les grecques sont le tableau de bord du monde des options. Sans elles, on pilote à l'aveugle ; avec elles, on comprend pourquoi une option gagne ou perd de la valeur, et comment les couvertures des professionnels peuvent faire bouger les marchés.

À toi de jouer : sur une plateforme qui affiche les grecques, compare le thêta d'une option à une semaine et d'une option à six mois, au même prix d'exercice.

## Sources 📚

- John C. Hull, *Options, Futures, and Other Derivatives*.
- Sheldon Natenberg, *Option Volatility and Pricing* (1994).
- F. Black et M. Scholes, « The Pricing of Options and Corporate Liabilities », *Journal of Political Economy*, 1973.
- SEC : *Staff Report on Equity and Options Market Structure Conditions in Early 2021*.
