---
titre: "Levier et appels de marge"
emoji: "🧨"
anglais: "leverage and margin calls"
sousBranche: comprendre-le-risque
ordre: 10
nature: piege
niveau: intermediaire
essentiel: true
resume: "Investir avec de l'argent emprunté multiplie les gains… et les pertes, jusqu'à pouvoir effacer toute la mise. L'appel de marge oblige à remettre de l'argent ou à vendre au pire moment."
prerequis: ["mathematique-des-pertes", "dette-credit-levier"]
lies: ["dette-credit-levier", "risque-de-ruine", "mathematique-des-pertes", "cfd", "pips-lots-levier", "vente-a-decouvert", "carry-trade", "crise-asiatique-ltcm", "taille-de-position"]
statut: redige
---

Imagine que tu soulèves un rocher avec une grande barre de fer : avec un petit effort, tu déplaces un poids énorme. C'est l'**effet de levier**. Mais si le rocher bascule du mauvais côté, la barre peut te revenir en pleine figure avec la même force décuplée. En finance, le levier fonctionne de la même façon : il amplifie tout, dans les deux sens.

## 1. C'est quoi ? 🧩

L'**effet de levier**, c'est **investir plus que l'argent qu'on possède vraiment**, grâce à de l'argent emprunté ou à des produits qui n'exigent qu'un petit dépôt (voir [Dette, crédit et effet de levier](/fondations/dette-credit-levier)).

- **Le levier** se mesure par le rapport entre la taille de la position et ton argent propre. Avec 10 000 € et une position de 50 000 €, le levier est de **5**.
- **La marge** est l'argent que tu dois déposer en garantie chez ton courtier.
- **L'appel de marge** (*margin call*) arrive quand tes pertes font tomber ta garantie sous un minimum : tu dois remettre de l'argent, sinon le courtier **vend ta position d'office**, souvent au pire moment.

> **En langage de pro :** *leverage*, *margin*, *initial margin*, *maintenance margin*, *margin call*, *forced liquidation*, *deleveraging*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Le levier multiplie les pertes autant que les gains**, et la mathématique des pertes rend les grosses pertes très difficiles à rattraper.
- **Il crée une ruine possible** là où il n'y avait qu'une baisse temporaire : sans levier, une action qui perd 50 % peut remonter ; avec un levier de 2, tu as tout perdu avant.
- **Il te retire le temps** : l'appel de marge t'oblige à vendre pendant la baisse, sans attendre la reprise.
- **Il est au cœur de presque toutes les crises financières** : ventes forcées en cascade, effondrement des prix, contagion.

## 4. Comment ça marche ⚙️

### L'amplification

Variation de ton capital selon le levier, pour une variation du marché de 5 % :

| Levier | Marché + 5 % | Marché − 5 % | Baisse du marché qui efface tout ton capital |
|---|---|---|---|
| 1 (sans levier) | + 5 % | − 5 % | − 100 % |
| 2 | + 10 % | − 10 % | − 50 % |
| 5 | + 25 % | − 25 % | − 20 % |
| 10 | + 50 % | − 50 % | − 10 % |
| 30 | + 150 % | − 150 % | environ − 3,3 % |

Avec un levier de 30, une baisse de 5 % fait perdre **plus que ta mise** : sans protection, tu dois de l'argent.

### Le mécanisme de l'appel de marge

Exemple : tu as 10 000 € et tu achètes 20 000 € d'actions (levier 2), en empruntant 10 000 € à ton courtier, qui exige que ta part propre reste au moins égale à 25 % de la position.

- Si les actions baissent d'environ **33 %**, ta position vaut environ 13 333 €, ta dette reste de 10 000 € : ta part propre n'est plus que de 25 %. **Appel de marge.**
- Avec un levier de 5 et un minimum de 10 %, l'appel tombe dès une baisse d'environ **11 %**.

### La spirale des ventes forcées

Quand beaucoup d'investisseurs endettés reçoivent en même temps des appels de marge, ils vendent ensemble, ce qui fait baisser les prix, ce qui déclenche d'autres appels de marge… C'est le **désendettement forcé** (*deleveraging*), un moteur de nombreux krachs.

### Le levier caché

Le levier n'est pas toujours visible :

- **Les CFD et le Forex** fonctionnent avec un levier intégré (voir [Les CFD](/marches-et-instruments/cfd) et [Pips, lots et levier](/marches-et-instruments/pips-lots-levier)).
- **Les options et les contrats à terme** exigent un faible dépôt pour une grosse exposition.
- **La vente à découvert** peut faire perdre plus que la mise (voir [La vente à découvert](/marches-et-instruments/vente-a-decouvert)).
- **Les ETF à levier quotidien** perdent de la valeur dans les marchés qui font le yo-yo : si l'indice fait + 10 % puis − 10 % (bilan − 1 %), un ETF « × 2 » perd 4 % et un ETF « × 3 » perd 9 %.

## 5. Exemples réels 🌍

- **Le krach de 1929.** De nombreux particuliers achetaient des actions à crédit avec un faible apport ; les appels de marge en cascade ont amplifié la chute [à vérifier à la source].
- **LTCM (1998).** Le fonds était endetté à hauteur d'environ 25 fois ses fonds propres au début de 1998 : de petits écarts de prix ont suffi à le mettre en faillite (voir [La crise asiatique et LTCM](/histoire-et-cadre/crise-asiatique-ltcm)) [à vérifier à la source].
- **Archegos (2021).** Ce fonds familial avait pris d'énormes positions à crédit via des produits dérivés. Les ventes forcées ont causé plus de 10 milliards de dollars de pertes aux banques, dont environ 5,5 milliards pour Credit Suisse [à vérifier à la source].
- **Les règles européennes sur les CFD.** Depuis 2018, l'Europe limite le levier proposé aux particuliers (par exemple 30 pour les grandes paires de devises, 5 pour les actions, 2 pour les cryptoactifs) et impose la protection contre le solde négatif [à vérifier à la source : AMF, ESMA].

## 6. Passer à la pratique 🛠️

1. **Investisseur de long terme : évite le levier** sur tes placements boursiers. Le crédit immobilier pour ta résidence principale est un cas à part, avec des mensualités fixes et pas d'appel de marge.
2. **Calcule toujours la baisse qui efface ton capital** : 100 ÷ levier.
3. **Calcule la baisse qui déclenche l'appel de marge** avant d'ouvrir une position.
4. **Raisonne en exposition totale** : 10 000 € de CFD avec un levier de 10 représentent 100 000 € de risque.
5. **Garde une réserve de liquidités** pour ne jamais subir une vente forcée.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Juger un levier sur les gains qu'il promet** au lieu des pertes qu'il permet.
- **Croire qu'on aura le temps de réagir** : les appels de marge tombent pendant les mouvements les plus rapides.
- **Oublier le levier caché** dans les produits dérivés.
- **Augmenter le levier après des gains**, au moment où la confiance est la plus forte.

## 8. Niveau expert 🎓

- **Le levier et la volatilité.** Avec un levier L, la volatilité du portefeuille est multipliée par L, et le frein de la volatilité (environ volatilité² ÷ 2) est multiplié par L². Au-delà d'un certain niveau, ajouter du levier **réduit** le rendement composé.
- **Le cycle du levier.** John Geanakoplos a montré que les marges exigées baissent en période calme et montent brutalement en crise, ce qui amplifie les booms puis les krachs.
- **Le levier des banques.** Une banque est structurellement très endettée ; c'est pourquoi les régulateurs imposent un ratio de levier minimal (voir [Bâle III](/monnaie-et-taux/bale-3)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Le levier multiplie gains et pertes dans les mêmes proportions.
- Baisse qui efface tout : 100 ÷ levier.
- L'appel de marge oblige à vendre au pire moment.
- Le levier est la première cause de ruine : à manier avec une extrême prudence, ou pas du tout.

## Conclusion 🏁

Le levier n'est pas un outil pour devenir riche plus vite : c'est un outil pour être éliminé plus vite si l'on se trompe. Les professionnels l'utilisent avec des règles strictes et des réserves ; les particuliers qui le découvrent par la promesse de gains rapides en sont souvent les premières victimes.

À toi de jouer : pour toute position à levier que tu envisages, écris la baisse qui déclenche l'appel de marge et celle qui efface ta mise, avant de cliquer.

## Sources 📚

- Autorité des marchés financiers : mises en garde sur les CFD et le Forex.
- ESMA : mesures d'intervention sur les CFD (2018).
- John Geanakoplos, « The Leverage Cycle », *NBER Macroeconomics Annual*, 2009.
- Roger Lowenstein, *When Genius Failed* (2000), sur LTCM.
- Credit Suisse, rapport d'enquête sur Archegos (juillet 2021).
