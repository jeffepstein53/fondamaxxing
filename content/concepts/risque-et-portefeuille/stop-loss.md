---
titre: "Le stop-loss"
emoji: "🛑"
anglais: "stop-loss order"
sousBranche: risque-du-trader
ordre: 3
nature: methode
niveau: intermediaire
essentiel: true
resume: "Le niveau de prix, décidé à l'avance, où l'on coupe une position perdante. Il limite la perte, mais il peut être sauté par un écart de cours ou déclenché par un simple bruit de marché."
prerequis: ["taille-de-position", "types-d-ordres"]
lies: ["taille-de-position", "regle-du-1-pourcent", "types-d-ordres", "gaps", "supports-resistances", "atr", "effet-de-disposition", "aversion-aux-pertes", "plan-de-trading"]
statut: redige
---

Imagine un pompier qui installe une porte coupe-feu dans un bâtiment. Il ne sait pas s'il y aura un incendie, ni quand. Mais il décide à l'avance qu'en cas de feu, la porte se fermera automatiquement pour que l'incendie ne se propage pas à tout l'immeuble. Le **stop-loss** est la porte coupe-feu de ton trade : une décision prise à froid, pour le jour où tout brûle.

## 1. C'est quoi ? 🧩

Le **stop-loss** (ou « ordre stop ») est **un niveau de prix fixé à l'avance où tu sors d'une position perdante**, pour limiter la perte.

En pratique, c'est souvent un **ordre automatique** passé chez ton courtier : quand le prix atteint le niveau choisi, l'ordre se déclenche (voir [Les types d'ordres](/marches-et-instruments/types-d-ordres)).

| Type | Fonctionnement | Point fort | Point faible |
|---|---|---|---|
| Stop au marché | déclenché au niveau, exécuté au meilleur prix disponible | sortie quasi garantie | prix d'exécution parfois bien pire que prévu |
| Stop limite | déclenché au niveau, exécuté seulement à un prix minimal | prix maîtrisé | risque de ne pas sortir du tout si le marché s'effondre |
| Stop suiveur | le niveau remonte avec le prix | protège les gains | peut sortir sur un simple repli |
| Stop garanti | proposé par certains courtiers contre une prime | exécution au niveau exact | coûte plus cher |

> **En langage de pro :** *stop-loss*, *stop order*, *stop-limit*, *trailing stop*, *guaranteed stop*, *slippage*, *gap risk*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Il plafonne la perte** et rend possible la règle du 1 % (voir [La règle du 1 %](/risque-et-portefeuille/regle-du-1-pourcent)).
- **Il protège contre ton cerveau** : notre aversion aux pertes nous pousse à garder les positions perdantes en espérant qu'elles remontent (voir [L'effet de disposition](/finance-comportementale/effet-de-disposition)).
- **Il oblige à définir l'invalidation** de ton idée avant d'entrer.

## 4. Comment ça marche ⚙️

### Où placer le stop ?

Le stop doit être placé là où **ton scénario est faux**, pas là où la perte « fait moins mal » :

- **Stop technique** : sous un support pour un achat, au-dessus d'une résistance pour une vente (voir [Supports et résistances](/analyse-technique/supports-resistances)).
- **Stop de volatilité** : à un multiple de l'amplitude moyenne des variations, souvent 2 à 3 fois l'ATR, pour ne pas être sorti par le bruit normal (voir [L'ATR](/analyse-technique/atr)).
- **Stop temporel** : sortir si le mouvement attendu ne s'est pas produit après un certain délai.

Ensuite seulement, on calcule la taille de position (voir [La taille de position](/risque-et-portefeuille/taille-de-position)).

### Le risque de gap

Un stop n'est pas une garantie de prix. Si le marché ouvre bien en dessous de ton stop (après une mauvaise nouvelle publiée la nuit, par exemple), l'ordre s'exécute au premier prix disponible (voir [Les gaps](/analyse-technique/gaps)).

Exemple : 50 actions achetées à 50 €, stop à 46 € (perte prévue : 200 €). L'action ouvre à 40 € après des résultats décevants. Perte réelle : **500 €**, deux fois et demie le risque prévu.

### Le stop suiveur

Pour une position gagnante, on peut remonter le stop au fil de la hausse (par exemple sous chaque nouveau creux) : on laisse courir les gains tout en protégeant une partie du profit.

## 5. Exemples réels 🌍

- **Le « flash crash » du 6 mai 2010.** Les marchés américains ont chuté brutalement en quelques minutes avant de remonter. Des ordres stop au marché se sont déclenchés et exécutés à des prix absurdes, parfois quelques centimes pour des actions qui valaient des dizaines de dollars ; une partie de ces transactions a ensuite été annulée [à vérifier à la source : SEC et CFTC, rapport de septembre 2010].
- **Le franc suisse, 15 janvier 2015.** Le mouvement a été si violent que de nombreux stops ont été exécutés très loin de leur niveau, provoquant des pertes supérieures aux dépôts chez certains clients de courtiers en devises [à vérifier à la source].
- **Les publications de résultats** créent régulièrement des écarts d'ouverture de 10 % ou plus sur une action individuelle.

## 6. Passer à la pratique 🛠️

1. **Définis le stop avant d'entrer** et écris-le dans ton plan (voir [Le plan de trading](/analyse-technique/plan-de-trading)).
2. **Place-le à un niveau logique**, puis dimensionne la position.
3. **Passe l'ordre immédiatement** chez ton courtier, au lieu d'un stop « dans ta tête ».
4. **Ne le recule jamais** pour éviter une perte. Tu peux seulement le rapprocher dans le sens de ton gain.
5. **Réduis la taille avant les événements à risque** (résultats, banques centrales, week-end) si un gap est possible.
6. **Investisseur de long terme** : le stop-loss est rarement l'outil adapté ; ton risque se gère surtout par l'allocation et la diversification (voir [L'allocation stratégique](/risque-et-portefeuille/allocation-strategique)).

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Déplacer son stop vers le bas** « juste cette fois ».
- **Le placer trop près**, dans le bruit normal du marché, et être sorti avant le mouvement attendu.
- **Le placer sur un chiffre rond évident**, là où se trouvent tous les autres stops.
- **Croire qu'un stop garantit le prix de sortie.**
- **Trader sans stop sur un produit à levier.**

## 8. Niveau expert 🎓

- **Les grappes de stops.** Beaucoup d'ordres stop se concentrent sous les supports évidents et les chiffres ronds. Leur déclenchement en chaîne peut accélérer un mouvement, puis le prix revient : un phénomène que les traders appellent parfois « chasse aux stops ».
- **Le stop et l'espérance.** Un stop trop serré augmente la proportion de pertes ; un stop trop large augmente la perte moyenne. Le bon réglage se teste sur l'historique (voir [Le backtesting](/analyse-technique/backtesting)).
- **Les stops et la stabilité des marchés.** Les ordres stop et les ventes mécaniques de protection de portefeuille ont été mis en cause dans l'amplification du krach de 1987 (voir [Le krach de 1987](/histoire-et-cadre/krach-1987)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Le stop se décide avant l'entrée, à l'endroit où l'idée est fausse.
- Ensuite seulement, la taille de position.
- Ne recule jamais un stop.
- Un stop limite la perte, mais ne garantit pas le prix.

## Conclusion 🏁

Le stop-loss est la promesse que tu te fais à froid pour protéger le trader que tu seras à chaud. Il ne te rendra pas gagnant à lui seul, mais il t'empêchera de transformer une petite erreur en catastrophe. Les traders qui durent ne sont pas ceux qui ont toujours raison : ce sont ceux qui savent avoir tort pour pas cher.

À toi de jouer : pour chacune de tes positions ouvertes, écris le prix où ton idée serait invalidée, et vérifie qu'un ordre stop y est bien placé.

## Sources 📚

- SEC et CFTC, *Findings Regarding the Market Events of May 6, 2010* (septembre 2010).
- Alexander Elder, *Come into My Trading Room* (2002).
- Autorité des marchés financiers : guides sur les types d'ordres.
- Brady Commission, *Report of the Presidential Task Force on Market Mechanisms* (1988).
