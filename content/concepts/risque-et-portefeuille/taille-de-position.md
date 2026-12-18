---
titre: "Calculer la taille de position"
emoji: "📏"
anglais: "position sizing"
sousBranche: risque-du-trader
ordre: 2
nature: methode
niveau: intermediaire
essentiel: true
resume: "Combien acheter ? On part du montant qu'on accepte de perdre et de la distance jusqu'au stop, puis on en déduit la quantité. Une formule simple qui décide de la survie du trader."
prerequis: ["regle-du-1-pourcent", "volatilite"]
lies: ["regle-du-1-pourcent", "stop-loss", "risque-de-ruine", "critere-de-kelly", "atr", "pips-lots-levier", "levier-et-marge", "diversification"]
statut: redige
---

Imagine que tu traverses une rivière en sautant de pierre en pierre. Avant de sauter, tu regardes la distance : plus la prochaine pierre est loin, plus tu prends d'élan et plus tu prends de risque. Un bon sauteur adapte son saut à la distance. En trading, la **taille de position** adapte la quantité achetée à la distance jusqu'au point où tu sors.

## 1. C'est quoi ? 🧩

La **taille de position** est **la quantité d'un actif que tu achètes ou vends** sur une opération : nombre d'actions, de contrats, de lots.

La méthode professionnelle ne part pas de « combien j'ai envie d'acheter », mais de **combien j'accepte de perdre** :

**Quantité = montant risqué ÷ (prix d'entrée − prix du stop)**

- Le **montant risqué** vient de ta règle de risque, souvent 1 % du capital (voir [La règle du 1 %](/risque-et-portefeuille/regle-du-1-pourcent)).
- La **distance au stop** vient de ton analyse : l'endroit où ton scénario est invalidé (voir [Le stop-loss](/risque-et-portefeuille/stop-loss)).

> **En langage de pro :** *position sizing*, *fixed fractional*, *risk per unit*, *volatility sizing*, *portfolio heat*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **C'est la variable que tu contrôles complètement**, contrairement au marché.
- **Elle détermine ton risque de ruine** bien plus que le choix de tes points d'entrée (voir [Le risque de ruine](/risque-et-portefeuille/risque-de-ruine)).
- **Elle égalise le risque** entre des opérations très différentes : une action calme et une action très volatile pèsent alors le même risque.

## 4. Comment ça marche ⚙️

### Exemple sur une action

Capital : 20 000 €. Risque par opération : 1 %, soit **200 €**.

| Situation | Entrée | Stop | Risque par action | Quantité | Valeur de la position |
|---|---|---|---|---|---|
| Stop large | 50 € | 46 € | 4 € | 200 ÷ 4 = **50 actions** | 2 500 € (12,5 % du capital) |
| Stop serré | 50 € | 48 € | 2 € | 200 ÷ 2 = **100 actions** | 5 000 € (25 % du capital) |

Dans les deux cas, si le stop est touché, tu perds 200 €. Plus le stop est proche, plus la position peut être grosse. D'où une deuxième règle : **plafonner la taille de chaque position** (par exemple 20 à 25 % du capital), car un écart de cotation peut sauter le stop.

### Exemple sur le Forex

Compte : 10 000 $. Risque : 1 %, soit **100 $**. Stop à 50 pips sur EUR/USD. Pour un lot standard, un pip vaut environ 10 $ (voir [Pips, lots et levier](/marches-et-instruments/pips-lots-levier)).

Taille = 100 ÷ (50 × 10) = **0,2 lot**.

### Dimensionner selon la volatilité

Une méthode courante place le stop à un multiple de la volatilité récente, souvent mesurée par l'**ATR**, l'amplitude moyenne des variations quotidiennes (voir [L'ATR](/analyse-technique/atr)). Un actif deux fois plus volatil reçoit alors une position deux fois plus petite, pour le même risque.

### Le risque total du portefeuille

Additionne le risque de toutes tes positions ouvertes : c'est la **chaleur du portefeuille** (*portfolio heat*). Beaucoup de traders la limitent à environ 5 à 6 % du capital. Des positions très corrélées comptent presque comme une seule.

## 5. Exemples réels 🌍

- **Les « Turtles » des années 1980** dimensionnaient chaque position selon la volatilité de l'actif, pour que chaque marché pèse un risque comparable.
- **Les fonds de suivi de tendance** utilisent encore largement des tailles de position ajustées à la volatilité.
- **Le trader débutant** achète « pour 5 000 € » sur chaque idée, quelle que soit la distance au stop : certaines opérations risquent 1 %, d'autres 10 %, sans qu'il le sache.

## 6. Passer à la pratique 🛠️

1. **Calcule ton montant risqué** : capital × 1 %.
2. **Place ton stop** à un niveau qui a un sens (support, volatilité), pas à un pourcentage arbitraire.
3. **Calcule la quantité** avec la formule, arrondie à l'inférieur.
4. **Vérifie le plafond** : la position ne dépasse pas ta limite par ligne.
5. **Vérifie le risque total** des positions ouvertes.
6. **Intègre les frais et l'écart achat-vente** dans le calcul pour les opérations courtes.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Choisir la quantité d'abord**, puis placer le stop là où la perte « fait moins mal ».
- **Serrer le stop exprès** pour acheter plus, au risque d'être sorti par le moindre bruit.
- **Oublier le levier** : avec des CFD ou des contrats à terme, la valeur réelle de la position est bien plus grande que la marge déposée (voir [Levier et appels de marge](/risque-et-portefeuille/levier-et-marge)).
- **Ignorer les corrélations** entre positions.

## 8. Niveau expert 🎓

- **Fraction fixe et croissance.** Risquer une fraction fixe du capital fait croître les positions avec le capital et les réduire après des pertes : c'est un frein naturel contre la ruine.
- **Le critère de Kelly** donne la fraction théoriquement optimale : avec 55 % de réussite et des gains égaux aux pertes, Kelly conseille 10 % du capital par pari. Mais l'avantage réel est incertain et les écarts sont violents : les professionnels utilisent une fraction de Kelly, souvent la moitié ou moins (voir [Le critère de Kelly](/risque-et-portefeuille/critere-de-kelly)).
- **Le ciblage de volatilité** à l'échelle du portefeuille : on ajuste l'exposition totale pour viser une volatilité constante, en réduisant quand les marchés s'agitent.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Quantité = montant risqué ÷ distance au stop.
- Le stop d'abord, la quantité ensuite.
- Plafonne chaque position et le risque total.
- Plus c'est volatil, plus la position est petite.

## Conclusion 🏁

La taille de position est l'outil le moins glamour et le plus puissant du trader. Elle transforme une idée de marché en un risque mesuré, identique d'une opération à l'autre. Les meilleurs analystes du monde peuvent être ruinés par de mauvaises tailles de position ; des analystes ordinaires peuvent durer des décennies grâce à de bonnes.

À toi de jouer : reprends ta dernière opération et calcule la taille qu'elle aurait dû avoir avec un risque de 1 %.

## Sources 📚

- Van K. Tharp, *Definitive Guide to Position Sizing* (2008).
- Curtis Faith, *Way of the Turtle* (2007).
- Ralph Vince, *The Mathematics of Money Management* (1992).
- Edward O. Thorp, « The Kelly Criterion in Blackjack, Sports Betting and the Stock Market », 1997.
