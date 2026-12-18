---
titre: "Entrée, stop et objectif"
emoji: "🎯"
anglais: "entry, stop and target"
sousBranche: pratique-du-trading
ordre: 2
nature: methode
niveau: intermediaire
essentiel: true
resume: "Trois prix à fixer avant d'ouvrir une position : où entrer, où sortir si l'idée est fausse (stop), où prendre ses gains (objectif). De leur distance dépendent le risque, le gain potentiel et la taille de la position."
prerequis: ["supports-resistances", "atr"]
lies: ["ratio-risque-rendement", "plan-de-trading", "stop-loss", "taille-de-position", "structure-de-marche", "fausses-cassures", "pullbacks", "multi-unites-de-temps", "esperance-strategie"]
statut: redige
---

Imagine un alpiniste qui prépare l'ascension d'une paroi. Avant de partir, il note trois choses : le point de départ, la limite au-delà de laquelle il rebrousse chemin (nuage, retard, fatigue), et le sommet visé. Sur les marchés, ces trois repères s'appellent **l'entrée, le stop et l'objectif**, et ils doivent être fixés **avant** de se lancer.

## 1. C'est quoi ? 🧩

| Élément | Définition | Rôle |
|---|---|---|
| **Entrée** | le prix auquel tu ouvres la position | détermine ton prix de revient |
| **Stop** | le niveau où tu sors si le scénario est invalidé | limite ta perte (voir [Le stop-loss](/risque-et-portefeuille/stop-loss)) |
| **Objectif** | le niveau où tu prends tes gains | définit le gain potentiel |

À partir de ces trois prix, on calcule :

- le **risque par unité** = entrée − stop (pour un achat) ;
- le **gain potentiel par unité** = objectif − entrée ;
- le **ratio risque/rendement** (voir [Ratio risque/rendement](/analyse-technique/ratio-risque-rendement)) ;
- la **taille de position** (voir [Calculer la taille de position](/risque-et-portefeuille/taille-de-position)).

> **En langage de pro :** *entry*, *stop-loss*, *take-profit*, *R-multiple*, *trailing stop*, *scale out*, *limit order*, *stop order*, *time stop*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Un trade sans stop fixé à l'avance** peut transformer une petite erreur en grosse perte.
- **Un trade sans objectif** conduit à sortir par émotion : trop tôt (peur) ou trop tard (cupidité).
- **L'entrée influence le reste** : mieux placée, elle réduit la distance au stop.
- **Les trois ensemble permettent de décider « oui ou non »** avant d'entrer : si le ratio est mauvais, tu ne prends pas le trade.

## 4. Comment ça marche ⚙️

### Un exemple complet

Un titre est en tendance haussière hebdomadaire. Il se replie sur un support à 105 et forme un creux à 103,5 en journalier.

- **Entrée** : 105,5, au-dessus du plus haut du jour précédent (confirmation).
- **Stop** : 103,0, sous le creux de 103,5 avec une marge d'environ 0,5 ATR (voir [L'ATR](/analyse-technique/atr)).
- **Objectif** : 115, la résistance précédente.

Calculs :

- Risque par action : 105,5 − 103,0 = **2,5**.
- Gain potentiel par action : 115 − 105,5 = **9,5**.
- Ratio gain/risque : 9,5 ÷ 2,5 = **3,8**.
- Capital de 20 000 €, risque de 1 % = 200 € → 200 ÷ 2,5 = **80 actions** (position de 8 440 €, soit environ 42 % du capital : vérifier la limite par ligne).

### Où placer chaque niveau ?

**Entrée** :

- **Sur cassure** : tu entres quand le prix dépasse un niveau (voir [Cassures et fausses cassures](/analyse-technique/fausses-cassures)). Avantage : confirmation ; inconvénient : prix plus élevé.
- **Sur repli** : tu entres quand le prix revient sur un support ou une moyenne mobile (voir [Pullbacks et retracements](/analyse-technique/pullbacks)). Avantage : stop plus proche ; inconvénient : le repli peut ne pas s'arrêter.
- **Ordres limites** pour entrer à un prix précis, ordres stop pour entrer sur cassure (voir [Les types d'ordres](/marches-et-instruments/types-d-ordres)).

**Stop** :

- **À l'invalidation** : sous le dernier creux significatif, de l'autre côté d'une zone de support, ou à un multiple d'ATR.
- **Jamais** « là où je peux me permettre de perdre » si ce n'est pas un niveau logique.

**Objectif** :

- **Une résistance** ou zone d'offre sur le graphique.
- **Une projection** de la taille d'une figure (voir [Triangles, drapeaux et biseaux](/analyse-technique/triangles-drapeaux-biseaux)).
- **Un multiple du risque** (2 R, 3 R).
- **Un stop suiveur** qui suit le prix sans objectif fixe, pour laisser courir les gains.

### La gestion de la position

- **Sorties partielles** : prendre une partie des gains à 1 R ou 2 R, laisser courir le reste.
- **Remonter le stop au prix d'entrée** (« breakeven ») : réduit le risque mais augmente la probabilité d'être sorti par le bruit.
- **Sortie sur le temps** : si le trade ne fait rien après X jours, on le coupe (*time stop*).

## 5. Exemples réels 🌍

- **Les traders de tendance** ne fixent souvent pas d'objectif et utilisent un stop suiveur pour capturer les grands mouvements, en acceptant beaucoup de petites pertes.
- **Les traders de range** fixent un objectif proche (milieu de range ou borne opposée) et un stop serré.
- **Les gérants quantitatifs** codent ces trois niveaux dans des règles automatiques, testées sur l'historique.

## 6. Passer à la pratique 🛠️

1. **Écris les trois prix avant de passer l'ordre.**
2. **Calcule le ratio** : si le gain potentiel est inférieur à 2 fois le risque, demande-toi pourquoi tu prends ce trade.
3. **Calcule la taille** à partir de la distance au stop.
4. **Passe le stop dans le système** dès l'entrée (voir [Règles écrites et automatisation](/finance-comportementale/regles-et-automatisation)).
5. **Ne déplace pas le stop pour éviter une perte**, seulement pour protéger un gain.
6. **Note chaque trade** dans ton journal avec les trois prix prévus et réels (voir [Journal de trading](/analyse-technique/journal-de-trading)).

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Entrer d'abord, réfléchir au stop ensuite.**
- **Placer le stop au hasard**, trop serré ou trop loin.
- **Fixer un objectif irréaliste** pour embellir le ratio.
- **Sortir trop tôt** par peur de perdre un gain latent.
- **Retirer le stop** quand le prix s'en approche.

## 8. Niveau expert 🎓

- **L'excursion maximale.** Les traders quantitatifs analysent, pour chaque trade, le gain maximal latent (*maximum favorable excursion*, MFE) et la perte maximale latente (*maximum adverse excursion*, MAE) pour optimiser l'emplacement des stops et des objectifs (Sweeney, 1996).
- **Glissement et coût.** Entrées et sorties réelles diffèrent des prix théoriques ; le coût peut représenter une part significative du gain sur des trades courts.
- **Entrées échelonnées.** Entrer en plusieurs fois moyenne le prix et réduit le risque de mauvais timing, au prix d'une exposition initiale plus faible.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Trois prix avant d'agir : entrée, stop, objectif.
- Le stop se place à l'invalidation, pas au confort.
- Calcule le ratio et la taille avant de passer l'ordre.
- Note les prix prévus et réels dans ton journal.

## Conclusion 🏁

Fixer entrée, stop et objectif avant d'agir, c'est prendre ses décisions quand on a encore la tête froide. Le jour où la position bouge dans tous les sens, tu n'auras qu'à exécuter ce que tu avais décidé. C'est à ce moment-là que la préparation fait la différence.

À toi de jouer : choisis un actif dont tu surveilles le graphique, écris les trois prix d'un trade hypothétique, et calcule le ratio gain/risque et la taille pour risquer 1 % de ton capital.

## Sources 📚

- Van K. Tharp, *Trade Your Way to Financial Freedom* (2006).
- John Sweeney, *Maximum Adverse Excursion: Analyzing Price Fluctuations for Trading Management* (1996).
- Alexander Elder, *Come into My Trading Room* (2002).
- Curtis Faith, *Way of the Turtle* (2007).
