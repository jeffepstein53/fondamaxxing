---
titre: "Les types d'ordres de Bourse"
emoji: "📝"
anglais: "order types"
sousBranche: fonctionnement
ordre: 6
nature: methode
niveau: debutant
essentiel: true
resume: "Ordre au marché, à cours limité, stop : savoir comment passer un ordre pour acheter ou vendre au prix voulu, et éviter les mauvaises surprises."
prerequis: ["classes-d-actifs"]
lies: ["carnet-d-ordres", "liquidite-de-marche", "stop-loss", "gaps", "entree-stop-objectif", "teneurs-de-marche"]
statut: redige
---

Imagine que tu veux acheter une voiture d'occasion. Tu peux dire au vendeur : « Je la prends, quel que soit le prix. » Ou : « Je la prends seulement si elle coûte 8 000 € maximum. » Ou encore : « Si le prix passe sous 7 000 €, préviens-moi et j'achète. » En Bourse, ces trois attitudes correspondent à trois grands **types d'ordres**. Bien les choisir peut t'éviter de payer beaucoup plus cher que prévu.

## 1. C'est quoi ? 🧩

Un **ordre de Bourse**, c'est **l'instruction que tu donnes à ton courtier pour acheter ou vendre un titre**. Il précise :

- le **sens** (achat ou vente) ;
- le **titre** et la **quantité** ;
- le **type d'ordre** (comment et à quel prix) ;
- la **durée de validité** (jour, date précise, jusqu'à annulation).

Les principaux types :

| Type d'ordre | Ce qu'il dit | Avantage | Risque |
|---|---|---|---|
| **Au marché** | « Achète ou vends tout de suite, au meilleur prix disponible. » | exécution quasi certaine | prix incertain, surtout sur un titre peu échangé |
| **À cours limité** | « Achète au maximum à X » ou « vends au minimum à X ». | prix maîtrisé | l'ordre peut ne jamais être exécuté |
| **À seuil de déclenchement (stop)** | « Si le cours atteint X, envoie un ordre au marché. » | protège contre une forte baisse ou suit une tendance | exécution à un prix parfois bien pire que X |
| **À plage de déclenchement (stop limite)** | « Si le cours atteint X, envoie un ordre limité à Y. » | contrôle le prix après déclenchement | peut ne pas être exécuté si le marché décroche |

> **En langage de pro :** *market order*, *limit order*, *stop order* (*stop-loss*), *stop-limit order*, *good-till-cancelled (GTC)*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Un mauvais type d'ordre peut coûter cher**, surtout sur un titre peu échangé ou pendant une forte agitation du marché.
- **Les ordres stop sont un outil de gestion du risque** (voir [Stop loss](/risque-et-portefeuille/stop-loss)).
- **Comprendre les ordres, c'est comprendre comment se forment les prix** (voir [Le carnet d'ordres](/marches-et-instruments/carnet-d-ordres)).

## 4. Comment ça marche ⚙️

### L'ordre à cours limité, le réflexe de base

Tu veux acheter une action qui cote 52 €. Tu passes un ordre d'achat limité à 50 €. Tant que personne ne vend à 50 € ou moins, ton ordre attend dans le carnet d'ordres. Il ne sera exécuté que si le cours descend à 50 €.

-> C'est l'ordre recommandé dans la plupart des cas pour un particulier, surtout sur des titres peu liquides (voir [Liquidité de marché](/marches-et-instruments/liquidite-de-marche)).

### Le piège de l'ordre au marché

Sur un titre peu échangé, un ordre au marché peut « remonter » le carnet d'ordres et être exécuté à plusieurs prix successifs, de plus en plus défavorables. À l'ouverture, après une annonce importante, l'écart peut être grand.

### Le stop et le risque de gap

Tu as acheté une action à 50 € et tu places un ordre stop de vente à 45 € pour limiter ta perte à 10 %. Mais si l'entreprise annonce une mauvaise nouvelle pendant la nuit et que l'action ouvre directement à 40 €, ton ordre se déclenche et s'exécute **autour de 40 €** : ta perte est d'environ **20 %**, pas 10 % (voir [Gaps](/analyse-technique/gaps)).

### La durée de validité

- **Jour** : l'ordre est annulé à la clôture s'il n'est pas exécuté.
- **À date déterminée** ou **à révocation** : il reste actif plus longtemps, avec des limites selon les courtiers.

## 5. Exemples réels 🌍

- **Le « flash crash » du 6 mai 2010.** Aux États-Unis, les indices ont chuté de plusieurs pourcents en quelques minutes avant de rebondir. Des ordres stop ont été exécutés à des prix aberrants, parfois quelques centimes pour des actions valant des dizaines de dollars ; certaines transactions ont ensuite été annulées.
- **Les ouvertures après publication de résultats.** Une action peut ouvrir 10 % ou 20 % plus bas ou plus haut que la veille après des résultats surprenants, ce qui rend les ordres stop beaucoup moins protecteurs qu'on ne le croit.

## 6. Passer à la pratique 🛠️

1. **Utilise par défaut des ordres à cours limité**, surtout sur les petites valeurs et les ETF peu échangés.
2. **Évite les ordres au marché à l'ouverture et à la clôture**, moments souvent agités.
3. **Utilise les stops comme un outil de discipline**, en sachant qu'ils ne garantissent pas le prix d'exécution.
4. **Vérifie l'écart entre le meilleur prix à l'achat et à la vente** avant de passer un ordre.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Croire qu'un stop garantit le prix de vente.**
- **Passer un ordre au marché sur un titre peu liquide.**
- **Oublier un ordre « à révocation » qui s'exécute des semaines plus tard**, dans un contexte différent.

## 8. Niveau expert 🎓

- **Les ordres et la liquidité.** Les ordres limités **fournissent** de la liquidité (ils attendent dans le carnet), les ordres au marché **en consomment**. Certaines places de marché rémunèrent les premiers et facturent les seconds (modèle *maker-taker*).
- **Les ordres « iceberg » et les algorithmes.** Les investisseurs institutionnels découpent leurs gros ordres en petits morceaux, souvent via des algorithmes, pour éviter de faire bouger le prix contre eux (voir [Trading algorithmique](/marches-et-instruments/trading-algorithmique)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Ordre limité = prix maîtrisé ; ordre au marché = exécution rapide mais prix incertain.
- Un stop limite la perte… sauf en cas de gap.
- Évite les ordres au marché sur les titres peu liquides.
- Vérifie toujours la durée de validité.

## Conclusion 🏁

Les types d'ordres sont la grammaire de base de la Bourse. Bien utilisés, ils t'évitent de payer trop cher, te protègent en partie contre les mauvaises surprises et t'aident à rester discipliné. C'est un savoir pratique simple qui peut te faire économiser beaucoup d'argent.

À toi de jouer : ouvre l'interface de passage d'ordres de ton courtier (sans valider) et repère les différents types d'ordres proposés et leurs options de validité.

## Sources 📚

- Euronext : règles de marché et types d'ordres.
- Autorité des marchés financiers : guide « Les ordres de Bourse ».
- SEC et CFTC : *Findings Regarding the Market Events of May 6, 2010* (2010).
