---
titre: "Bandes de Bollinger"
emoji: "🎗️"
anglais: "Bollinger Bands"
sousBranche: indicateurs
ordre: 5
nature: indicateur
niveau: intermediaire
essentiel: false
resume: "Une moyenne mobile entourée de deux bandes situées à deux écarts-types. Elles s'élargissent quand la volatilité monte et se resserrent quand elle baisse. Toucher une bande n'est pas un signal de retournement : en tendance, le prix peut « marcher » le long de la bande."
prerequis: ["moyennes-mobiles", "volatilite"]
lies: ["moyennes-mobiles", "volatilite", "atr", "fausses-cassures", "rsi", "tendance", "cygnes-noirs", "sur-optimisation"]
statut: redige
---

Imagine un élastique qui entoure une balle qui rebondit. Quand la balle rebondit doucement, l'élastique se resserre ; quand elle devient très agitée, il s'étire. Les **bandes de Bollinger** sont cet élastique autour du prix : leur largeur raconte la nervosité du marché.

## 1. C'est quoi ? 🧩

Les **bandes de Bollinger**, créées par **John Bollinger** au début des années 1980, se composent de trois lignes :

| Ligne | Calcul (réglage standard) |
|---|---|
| **Bande médiane** | moyenne mobile simple sur **20** périodes |
| **Bande haute** | bande médiane **+ 2 écarts-types** des 20 dernières clôtures |
| **Bande basse** | bande médiane **− 2 écarts-types** |

Si les rendements suivaient une loi normale, environ **95 %** des clôtures resteraient entre les deux bandes. En réalité, les rendements ont des queues plus épaisses (voir [Les cygnes noirs](/risque-et-portefeuille/cygnes-noirs)), donc les « sorties » de bandes sont plus fréquentes.

Deux mesures dérivées :

- **%b** = (prix − bande basse) ÷ (bande haute − bande basse) : 0 sur la bande basse, 1 sur la haute.
- **Largeur** (*bandwidth*) = (bande haute − bande basse) ÷ bande médiane.

> **En langage de pro :** *Bollinger Bands*, *%b*, *bandwidth*, *squeeze*, *walking the bands*, *standard deviation*, *volatility breakout*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elles mesurent la volatilité de façon visuelle** (voir [La volatilité](/risque-et-portefeuille/volatilite)).
- **Elles s'adaptent** automatiquement : bandes plus larges quand le marché s'agite.
- **Elles sont utilisées à la fois pour le retour à la moyenne et pour la cassure.**

## 4. Comment ça marche ⚙️

### Un exemple chiffré

Sur une série illustrative de 20 clôtures qui montent de 100 à 125 :

- Moyenne : environ 117,0 ; écart-type : environ 4,65.
- Bande haute ≈ 117,0 + 9,3 = **126,3** ; bande basse ≈ 117,0 − 9,3 = **107,6**.
- Largeur ≈ (126,3 − 107,6) ÷ 117,0 ≈ **16 %**.
- Prix de 125 : %b = (125 − 107,6) ÷ 18,7 ≈ **0,93** : très haut dans les bandes.

### Deux usages opposés

1. **Retour à la moyenne** (marché sans tendance) : un prix qui touche la bande haute peut revenir vers la médiane ; la bande basse, remonter.
2. **Tendance** : dans une forte tendance, le prix peut **longer** la bande haute (ou basse) pendant longtemps : John Bollinger parle de « marcher le long de la bande » (*walking the bands*). Toucher la bande est alors un signe de **force**, pas de retournement.

La bonne lecture dépend donc du **régime** de marché : un même signal peut avoir des significations opposées (voir [Tendance haussière, baissière, range](/analyse-technique/tendance)).

### Le « squeeze »

Quand les bandes se **resserrent** nettement (largeur historiquement faible), la volatilité est comprimée. Les marchés alternent entre phases calmes et agitées : un resserrement précède souvent une expansion de volatilité, **sans indiquer sa direction**. Les traders l'utilisent pour repérer une cassure potentielle (voir [Cassures et fausses cassures](/analyse-technique/fausses-cassures)).

### Autres lectures

- **Doubles creux** avec %b : un second creux au-dessus de la bande basse, après un premier creux sous la bande, peut signaler un essoufflement de la baisse.
- **Sortie de bande puis rentrée** : signal selon le contexte.

### Limites

- **Ce n'est pas un signal prédictif** : il décrit la volatilité récente.
- **Les bandes dépendent de la période** (20) et du multiplicateur (2).
- **Les gaps et les événements** élargissent brutalement les bandes.

## 5. Exemples réels 🌍

- **Les indices en tendance haussière forte** ont vu leur cours longer la bande haute pendant des semaines, sans retournement.
- **Les marchés sans direction** (range) montrent des rebonds fréquents entre bandes.
- **Mars 2020.** Les bandes se sont élargies de façon spectaculaire pendant la chute puis se sont resserrées au fil de la reprise.

## 6. Passer à la pratique 🛠️

1. **Détermine le régime** (tendance ou range) avant d'interpréter un contact avec la bande.
2. **Surveille la largeur** : un resserrement extrême est une alerte, pas une direction.
3. **Combine avec la structure du marché** et le volume.
4. **Place ton stop en fonction de la volatilité**, par exemple en multiples d'ATR (voir [L'ATR](/analyse-technique/atr)).
5. **Garde les réglages standards** (20, 2) sauf raison solide.
6. **Teste** tes règles sur plusieurs marchés, frais compris.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Vendre dès que le prix touche la bande haute.**
- **Acheter chaque contact avec la bande basse** dans une tendance baissière.
- **Croire qu'un squeeze annonce une hausse.**
- **Traiter les bandes comme des supports et résistances fixes.**

## 8. Niveau expert 🎓

- **Écart-type et loi normale.** Comme les rendements ont des queues épaisses, le pourcentage de clôtures hors des bandes dépasse souvent 5 % ; des variantes utilisent des bandes à base de percentiles ou de volatilité robuste.
- **Bandes de Keltner et de Donchian.** Les bandes de Keltner utilisent l'ATR au lieu de l'écart-type ; les canaux de Donchian utilisent les plus hauts et plus bas sur N périodes.
- **Volatilité conditionnelle.** Les modèles GARCH (Bollerslev, 1986) estiment la volatilité de façon plus précise en tenant compte du regroupement des périodes agitées.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Bandes = moyenne 20 jours ± 2 écarts-types.
- Une bande touchée n'est pas un retournement.
- Un resserrement annonce de la volatilité, pas la direction.
- Interprète selon le régime : tendance ou range.

## Conclusion 🏁

Les bandes de Bollinger sont avant tout un instrument de mesure de la volatilité. Bien comprises, elles aident à savoir si le prix est « normal » ou « tendu » par rapport à son passé récent. Mal comprises, elles font vendre les marchés qui montent et acheter ceux qui s'effondrent.

À toi de jouer : trouve sur un graphique une période où le prix a longé la bande haute pendant plusieurs semaines, et une période de resserrement suivie d'un mouvement. Qu'en conclus-tu ?

## Sources 📚

- John Bollinger, *Bollinger on Bollinger Bands* (2001).
- Tim Bollerslev, « Generalized Autoregressive Conditional Heteroskedasticity », *Journal of Econometrics*, 1986.
- John Murphy, *Technical Analysis of the Financial Markets* (1999).
- Chester Keltner, *How to Make Money in Commodities* (1960).
