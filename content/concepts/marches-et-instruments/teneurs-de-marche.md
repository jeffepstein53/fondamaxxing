---
titre: "Les teneurs de marché (market makers)"
emoji: "🤝"
anglais: "market makers"
sousBranche: fonctionnement
ordre: 8
nature: acteur
niveau: intermediaire
essentiel: false
resume: "Les intermédiaires qui affichent en permanence un prix d'achat et un prix de vente, et gagnent leur vie sur l'écart : ils fournissent la liquidité aux autres."
prerequis: ["carnet-d-ordres", "liquidite-de-marche"]
lies: ["carnet-d-ordres", "liquidite-de-marche", "etf", "trading-algorithmique", "pips-lots-levier", "cfd"]
statut: redige
---

Imagine un bureau de change dans un aéroport. Il affiche en permanence deux prix : celui auquel il t'achète tes dollars et celui auquel il te les vend, un peu plus cher. Il ne parie pas sur la hausse ou la baisse du dollar : il gagne sa vie sur la différence entre les deux prix, en servant des milliers de voyageurs. Sur les marchés financiers, ce rôle est joué par les **teneurs de marché**.

## 1. C'est quoi ? 🧩

Un **teneur de marché** (*market maker*) est **un intermédiaire qui s'engage à afficher en continu un prix d'achat et un prix de vente** sur un ou plusieurs titres, pour que les autres investisseurs puissent toujours trouver une contrepartie.

Il gagne principalement **l'écart entre les deux prix**, sur un très grand nombre de transactions. Par exemple, avec un écart de 0,04 € et environ 1 million de titres échangés dans la journée, le gain brut est de l'ordre de **20 000 €** (la moitié de l'écart par titre, en moyenne), avant ses coûts et ses pertes.

> **En langage de pro :** *market maker*, *liquidity provider*, *dealer*, *inventory risk*, *authorised participant* (pour les ETF).

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Ils fournissent la liquidité** sans laquelle on attendrait longtemps un acheteur ou un vendeur (voir [La liquidité de marché](/marches-et-instruments/liquidite-de-marche)).
- **Ils maintiennent les prix des ETF** proches de la valeur de leurs actifs (voir [ETF](/marches-et-instruments/etf)).
- **Leur retrait en période de crise** peut provoquer des chutes de prix brutales.

## 4. Comment ça marche ⚙️

### Les risques du teneur de marché

1. **Le risque de stock** : s'il achète des titres qui baissent ensuite, il perd de l'argent. Il cherche donc à garder un stock proche de zéro, ou à le couvrir.
2. **Le risque d'information** : s'il traite avec un investisseur mieux informé que lui, il est systématiquement perdant. C'est la **sélection adverse** (voir [Sélection adverse et aléa moral](/microeconomie/alea-moral)).

Quand ces risques augmentent (volatilité, incertitude), le teneur de marché **élargit l'écart** et **réduit les quantités** affichées.

### Qui sont-ils aujourd'hui ?

- **Des banques** sur les marchés d'obligations et de devises.
- **Des sociétés de trading électronique spécialisées**, qui utilisent des algorithmes et réagissent en fractions de seconde (voir [Trading algorithmique](/marches-et-instruments/trading-algorithmique)).
- **Des apporteurs de liquidité désignés** par les Bourses, rémunérés pour maintenir des prix sur des titres moins échangés.

### Le cas des CFD et du forex pour particuliers

Sur certaines plateformes destinées aux particuliers, l'intermédiaire est lui-même la contrepartie de ses clients : il fixe les prix et gagne quand ses clients perdent, ce qui crée un conflit d'intérêts (voir [Les CFD, un piège pour les particuliers](/marches-et-instruments/cfd)).

## 5. Exemples réels 🌍

- **Le passage à l'électronique.** Depuis les années 2000, les teneurs de marché électroniques ont largement remplacé les spécialistes humains des parquets de Bourse, ce qui a fortement réduit les écarts sur les grandes valeurs.
- **Le krach éclair de 2010.** Plusieurs teneurs de marché électroniques ont cessé de coter pendant les minutes les plus chaotiques, ce qui a contribué à la disparition momentanée de la liquidité.
- **Les obligations après 2008.** Les nouvelles règles de fonds propres ont rendu plus coûteux, pour les banques, de détenir des stocks d'obligations, ce qui a réduit leur capacité de tenue de marché sur certaines obligations d'entreprises, selon de nombreuses analyses.

## 6. Passer à la pratique 🛠️

1. **Rappelle-toi que l'écart est la rémunération du teneur de marché** : c'est un coût pour toi.
2. **Évite d'échanger dans les moments de stress**, quand les écarts s'élargissent.
3. **Pour un produit coté par un seul intermédiaire** (certains produits structurés ou CFD), méfie-toi : c'est lui qui fixe le prix.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Croire que les teneurs de marché parient contre toi** : en général, ils gagnent sur le volume et l'écart, pas sur la direction.
- **Croire qu'ils garantissent la liquidité en toutes circonstances.**
- **Ignorer le conflit d'intérêts** des plateformes qui sont contrepartie de leurs clients.

## 8. Niveau expert 🎓

- **Le modèle de Glosten et Milgrom (1985).** Il montre que l'écart acheteur-vendeur existe même sans coûts, parce que le teneur de marché doit se protéger contre les investisseurs mieux informés.
- **La rémunération des flux d'ordres.** Aux États-Unis, de grands teneurs de marché paient les courtiers pour exécuter les ordres des particuliers, réputés peu informés et donc moins risqués à servir. Ce modèle est débattu (voir [Les places de marché](/marches-et-instruments/places-de-marche)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Teneur de marché = intermédiaire qui affiche en permanence achat et vente.
- Il gagne l'écart, sur de très gros volumes.
- Il élargit l'écart quand le risque monte.
- Méfie-toi des plateformes qui sont ta seule contrepartie.

## Conclusion 🏁

Les teneurs de marché sont les commerçants de la liquidité. Discrets, ils rendent possibles des milliers de transactions par seconde. Comprendre leur métier, c'est comprendre d'où vient l'écart que tu paies et pourquoi la liquidité peut s'évaporer en quelques minutes.

À toi de jouer : sur la fiche d'un ETF, cherche le nom de ses teneurs de marché ou apporteurs de liquidité.

## Sources 📚

- L. Glosten et P. Milgrom, « Bid, Ask and Transaction Prices in a Specialist Market with Heterogeneously Informed Traders », *Journal of Financial Economics*, 1985.
- Euronext : programmes d'apporteurs de liquidité.
- SEC et CFTC : rapport sur le krach éclair du 6 mai 2010.
- Comité sur le système financier mondial (BRI) : *Market-making and proprietary trading*, 2014.
