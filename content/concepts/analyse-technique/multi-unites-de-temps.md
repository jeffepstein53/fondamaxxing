---
titre: "Analyse multi-unités de temps"
emoji: "🔭"
anglais: "multiple time-frame analysis"
sousBranche: methodes-avancees
ordre: 1
nature: methode
niveau: intermediaire
essentiel: true
resume: "Regarder le même actif sur plusieurs échelles (par exemple semaine, jour, heure) : la plus longue donne la direction, la plus courte le moment d'entrer. Cela évite de prendre un détail pour la tendance."
prerequis: ["tendance", "unites-de-temps"]
lies: ["tendance", "unites-de-temps", "structure-de-marche", "supports-resistances", "moyennes-mobiles", "entree-stop-objectif", "pullbacks", "plan-de-trading", "surtrading"]
statut: redige
---

Imagine que tu cherches ton chemin dans une ville. Sur une carte du pays, tu vois que tu dois aller vers le nord. Sur le plan de la ville, tu vois les rues à prendre. Sur une vue de ta rue, tu vois la porte. Aucune de ces vues n'est « la bonne » : chacune répond à une question différente. L'analyse **multi-unités de temps** est la même démarche appliquée à un graphique.

## 1. C'est quoi ? 🧩

L'**analyse multi-unités de temps** (*multiple time-frame analysis*) consiste à **étudier un même actif sur plusieurs échelles de temps** pour comprendre le contexte et choisir le moment d'agir.

Une organisation classique, popularisée par Alexander Elder avec son système « triple écran » (1986) :

| Écran | Échelle (exemple d'un swing trader) | Rôle |
|---|---|---|
| **1. Tendance de fond** | hebdomadaire | donne la direction générale et les grands niveaux |
| **2. Tendance intermédiaire** | journalier | définit la structure, les replis, les signaux |
| **3. Entrée** | 1 à 4 heures | affine le point d'entrée et le stop |

Elder conseille un rapport d'environ **5** entre échelles successives (semaine vers jour, jour vers heure).

> **En langage de pro :** *multiple time-frame analysis (MTF)*, *top-down analysis*, *triple screen*, *higher time frame (HTF)*, *lower time frame (LTF)*, *confluence*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Une tendance sur 5 minutes peut être un simple repli** dans une tendance hebdomadaire inverse.
- **Elle améliore le rapport risque/rendement** : entrer sur une petite échelle dans le sens de la grande permet un stop plus proche (voir [Ratio risque/rendement](/analyse-technique/ratio-risque-rendement)).
- **Elle évite de se laisser hypnotiser** par le bruit de l'écran le plus court.
- **Elle structure la lecture** : contexte, structure, déclencheur.

## 4. Comment ça marche ⚙️

### La démarche descendante

1. **Écran long (hebdomadaire)** : quelle est la tendance de fond ? Où sont les grands supports et résistances ?
2. **Écran intermédiaire (journalier)** : le marché est-il en tendance, en repli, en range ? Quelle est sa structure ? (voir [Structure de marché](/analyse-technique/structure-de-marche))
3. **Écran court (heure)** : où est le point d'entrée, quel stop, quel objectif ?

### Un exemple

- **Hebdomadaire** : tendance haussière ; résistance importante à 120, support à 100.
- **Journalier** : le prix est en repli depuis 115 et approche 104-106, zone de support de la structure.
- **Heure** : le prix se stabilise à 105 et forme un creux plus haut ; entrée à 105,5, stop à 103,5 sous le creux.
- **Objectif** : 115, soit un ratio gain/risque de (115 − 105,5) ÷ (105,5 − 103,5) = 9,5 ÷ 2 = **4,75**.

Si l'écran hebdomadaire avait été baissier, ce signal d'achat aurait été beaucoup moins intéressant.

### La règle d'or

**La direction se décide sur l'échelle la plus longue, le moment sur l'échelle la plus courte.** Négocier à contre-courant de l'échelle supérieure est possible, mais demande des objectifs courts et un stop serré.

### Les confluences

Quand plusieurs échelles pointent vers un même niveau (par exemple, un support journalier qui coïncide avec une moyenne mobile hebdomadaire), ce niveau est plus significatif (voir [Moyennes mobiles](/analyse-technique/moyennes-mobiles)).

### Limites

- **Trop d'échelles** produisent des signaux contradictoires.
- **Les échelles ne sont pas indépendantes** : les graphiques courts sont des morceaux des graphiques longs.
- **Elle peut donner l'illusion d'une précision** que les données ne contiennent pas.

## 5. Exemples réels 🌍

- **Les traders professionnels** commencent presque toujours par les graphiques hebdomadaires et journaliers, avant de passer à des échelles intrajournalières.
- **Les investisseurs de long terme** peuvent n'utiliser que les échelles hebdomadaire et mensuelle pour des décisions d'allocation.
- **Les systèmes automatiques** combinent souvent des signaux de plusieurs horizons (court, moyen, long) pour réduire les faux signaux.

## 6. Passer à la pratique 🛠️

1. **Choisis trois échelles liées à ton horizon** : par exemple semaine, jour, heure pour un swing de quelques jours.
2. **Écris l'état de chaque écran en une ligne** avant d'agir.
3. **Entre seulement si l'écran long est en accord** (ou accepte sciemment un pari à contre-courant).
4. **Ne change pas d'échelle après coup** pour justifier une position perdante.
5. **Ajuste le stop et l'objectif** à l'échelle de l'entrée (voir [Entrée, stop et objectif](/analyse-technique/entree-stop-objectif)).
6. **Évite de regarder trop de graphiques courts**, source de surtrading (voir [Surtrading](/analyse-technique/surtrading)).

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Chercher une échelle qui donne raison à son idée.**
- **Entrer contre la tendance de l'échelle supérieure sans le savoir.**
- **Passer de plus en plus de temps sur les petites échelles** à mesure qu'on perd.
- **Confondre horizon de détention et échelle de signal.**

## 8. Niveau expert 🎓

- **L'autosimilarité.** Les prix présentent une structure comparable à plusieurs échelles (propriété fractale, Mandelbrot), ce qui justifie d'appliquer les mêmes outils à chaque échelle, tout en sachant que le rapport signal/bruit diminue sur les échelles courtes.
- **Fusion de signaux.** Des modèles quantitatifs combinent des signaux de tendance de plusieurs durées (1 mois, 3 mois, 12 mois) ; la diversification des horizons réduit la dépendance à un paramètre unique (Moskowitz, Ooi et Pedersen, 2012).
- **Coûts.** Les échelles courtes génèrent plus de transactions, donc plus de frais : un avantage apparent peut disparaître après coûts.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Direction sur l'échelle longue, moment sur l'échelle courte.
- Trois échelles suffisent, avec un rapport d'environ 5.
- Ne cherche pas l'échelle qui t'arrange.
- Moins de graphiques courts, moins de surtrading.

## Conclusion 🏁

Regarder plusieurs échelles, c'est remplacer « que fait le prix ? » par « dans quel contexte le fait-il ? ». C'est une façon simple de rester du bon côté de la tendance, de choisir des stops logiques et de ne pas prendre un bruit pour un signal.

À toi de jouer : choisis un actif, écris en une ligne l'état de son graphique hebdomadaire, journalier et horaire, et vois si les trois racontent la même histoire.

## Sources 📚

- Alexander Elder, *Come into My Trading Room* (2002) ; *Trading for a Living* (1993).
- John Murphy, *Technical Analysis of the Financial Markets* (1999).
- Benoît Mandelbrot et Richard Hudson, *Une approche fractale des marchés* (2004).
- Tobias Moskowitz, Yao Hua Ooi et Lasse Pedersen, « Time Series Momentum », *Journal of Financial Economics*, 2012.
