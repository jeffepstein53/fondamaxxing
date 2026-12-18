---
titre: "Volume"
emoji: "📊"
anglais: "trading volume"
sousBranche: fondements
ordre: 6
nature: indicateur
niveau: debutant
essentiel: false
resume: "Le nombre de titres ou de contrats échangés pendant une période. Il mesure l'intérêt et la conviction derrière un mouvement de prix : une hausse avec peu de volume est moins convaincante qu'une hausse très suivie."
prerequis: ["types-de-graphiques"]
lies: ["types-de-graphiques", "fausses-cassures", "indicateurs-de-volume", "profil-de-volume", "theorie-de-dow", "liquidite-de-marche", "supports-resistances", "unites-de-temps"]
statut: redige
---

Imagine qu'une personne crie dans la rue : « Ce restaurant est incroyable ! » Si elle est seule, tu hausses les épaules. Si cent personnes crient la même chose, tu y vas. Le **volume**, c'est le nombre de gens qui crient. Un mouvement de prix soutenu par beaucoup de participants est plus significatif que le même mouvement fait par quelques-uns.

## 1. C'est quoi ? 🧩

Le **volume** est **la quantité d'un actif échangée pendant une période** : nombre d'actions, de contrats, de lots. Il s'affiche en histogramme sous le graphique de prix.

Il se distingue du **volume en valeur** (quantité × prix), du **nombre de transactions** et de l'**intérêt ouvert** (nombre de contrats à terme ou d'options en cours).

> **En langage de pro :** *volume*, *dollar volume*, *tick volume*, *open interest*, *relative volume (RVOL)*, *climactic volume*, *volume spike*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Il mesure la conviction** : un mouvement avec un gros volume engage beaucoup de participants.
- **Il aide à juger la validité d'une cassure** (voir [Cassures et fausses cassures](/analyse-technique/fausses-cassures)).
- **Il renseigne sur la liquidité** : peut-on acheter ou vendre vite sans bouger le prix ? (voir [La liquidité de marché](/marches-et-instruments/liquidite-de-marche))
- **Il alimente d'autres indicateurs** (voir [Indicateurs de volume](/analyse-technique/indicateurs-de-volume) et [Profil de volume](/analyse-technique/profil-de-volume)).

## 4. Comment ça marche ⚙️

### Lectures classiques

| Situation | Lecture usuelle |
|---|---|
| Prix en hausse, **volume croissant** | tendance bien soutenue |
| Prix en hausse, **volume en baisse** | élan qui s'essouffle |
| Cassure d'une résistance, **volume élevé** | cassure plus crédible |
| Cassure, **volume faible** | cassure suspecte |
| **Volume exceptionnel** après une longue baisse | possible capitulation (voir [Krachs et capitulation](/finance-comportementale/krachs)) |
| **Volume exceptionnel** après une longue hausse | possible épuisement, ou entrée de la foule |

Ce sont des lectures **courantes**, mais pas des lois : elles dépendent du marché, de la période et de l'échelle.

### Un exemple de volume relatif

Une action échange en moyenne 1 million de titres par jour. Le jour d'une cassure, elle en échange 2,5 millions : le **volume relatif** est de 2,5. Une cassure à 2,5 fois le volume habituel est jugée plus convaincante qu'une à 0,8 fois.

### Ce que disent les recherches

- Le volume et la **volatilité** sont corrélés : les jours de grosse variation de prix, en hausse comme en baisse, ont souvent plus de volume (Karpoff, 1987) [à vérifier à la source].
- Sur une journée de bourse, le volume suit un **profil en U** : élevé à l'ouverture et à la clôture, plus faible à midi (Jain et Joh, 1988) [à vérifier à la source].
- Des études suggèrent que le volume contient de l'information sur les rendements futurs, par exemple Gervais, Kaniel et Mingelgrin (2001) sur les actions à volume anormalement élevé [à vérifier à la source].

### Les pièges

- **Le Forex et certains marchés** n'ont pas de volume centralisé : le « volume » affiché est souvent un compte de variations de prix (*tick volume*) fourni par un courtier, qui ne reflète que son propre flux.
- **Les ETF, les produits dérivés et les marchés fragmentés** posent des problèmes de mesure : une partie des échanges se fait hors des places principales.
- **Les événements** (publications de résultats, dates d'expiration d'options ou de réajustement d'indices) génèrent des volumes qui ne signalent pas un changement de tendance.

## 5. Exemples réels 🌍

- **Les jours d'expiration trimestrielle** et de réajustement des indices s'accompagnent de volumes exceptionnels sans lien avec de nouvelles informations.
- **Les publications de résultats** entraînent des volumes multipliés par plusieurs fois le volume habituel.
- **Mars 2020.** Les volumes sur les marchés actions ont atteint des niveaux records pendant la forte baisse puis le rebond [à vérifier à la source].

## 6. Passer à la pratique 🛠️

1. **Affiche le volume** sous le graphique et sa moyenne sur 20 ou 50 jours.
2. **Calcule le volume relatif** de la séance du signal.
3. **Utilise-le comme confirmation**, jamais comme signal unique.
4. **Vérifie ce que mesure ton volume** (marché centralisé ou non, tick volume ou volume réel).
5. **Évite les actifs à faible volume** : les écarts achat-vente et le glissement y sont plus coûteux.
6. **Prends en compte le calendrier** : expirations, résultats, fêtes.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Prendre un pic de volume pour un signal de retournement.**
- **Ignorer ce que mesure réellement le volume** du produit étudié.
- **Comparer des volumes entre actifs** sans les rapporter à leur moyenne.
- **Ne regarder que le volume des dernières minutes**, très volatil.

## 8. Niveau expert 🎓

- **Volume et information.** Les modèles de microstructure (Kyle, 1985 ; Easley et O'Hara) relient le volume à l'arrivée d'information privée et à la divergence d'opinions.
- **Volume et dispersion des opinions.** Un volume élevé reflète souvent une forte divergence d'opinions, qui peut précéder des rendements plus faibles pour les actifs difficiles à vendre à découvert (Miller, 1977).
- **Les données plus fines.** Les analystes professionnels utilisent le volume par prix (profil de volume), les flux d'ordres et les échanges de blocs (voir [Profil de volume](/analyse-technique/profil-de-volume)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Le volume mesure la conviction derrière un mouvement.
- Utilise le volume relatif (par rapport à la moyenne).
- Une cassure sans volume est suspecte.
- Vérifie la qualité des données de volume (surtout en Forex).

## Conclusion 🏁

Le volume est la voix de la foule : il ne dit pas ce qu'elle pense, mais combien elle est nombreuse à le penser. Un prix sans volume est un prix à manier avec précaution ; un prix très suivi mérite l'attention, sans être pour autant un ordre d'achat ou de vente.

À toi de jouer : repère sur un graphique la dernière cassure importante d'une action et compare son volume à la moyenne des 20 jours précédents.

## Sources 📚

- Jonathan Karpoff, « The Relation between Price Changes and Trading Volume: A Survey », *Journal of Financial and Quantitative Analysis*, 1987.
- Prem Jain et Gun-Ho Joh, « The Dependence between Hourly Prices and Trading Volume », *Journal of Financial and Quantitative Analysis*, 1988.
- Simon Gervais, Ron Kaniel et Dan Mingelgrin, « The High-Volume Return Premium », *Journal of Finance*, 2001.
- Albert Kyle, « Continuous Auctions and Insider Trading », *Econometrica*, 1985.
