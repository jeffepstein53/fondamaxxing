---
titre: "Cassures et fausses cassures"
emoji: "🚪"
anglais: "breakouts and false breakouts"
sousBranche: tendances-et-structure
ordre: 5
nature: piege
niveau: intermediaire
essentiel: true
resume: "Une cassure survient quand le prix franchit un support ou une résistance. Beaucoup échouent : le prix rentre dans sa zone et piège ceux qui ont suivi. Confirmation, volume et stop défini à l'avance réduisent le risque, sans l'éliminer."
prerequis: ["supports-resistances", "tendance"]
lies: ["supports-resistances", "tendance", "pullbacks", "structure-de-marche", "volume", "atr", "entree-stop-objectif", "ratio-risque-rendement", "esperance-strategie", "triangles-drapeaux-biseaux"]
statut: redige
---

Imagine une barrière qui retient un troupeau. Un animal passe soudain par-dessus. Est-ce que tout le troupeau va suivre, ou va-t-il rebrousser chemin ? Parfois la barrière est vraiment cassée et tout le monde s'engouffre. Parfois, c'est un seul mouton et la barrière tient toujours. Les traders se posent la même question à chaque cassure.

## 1. C'est quoi ? 🧩

- Une **cassure** (*breakout*) est le **franchissement d'un support ou d'une résistance** par le prix, signalant éventuellement le début d'un mouvement dans cette direction.
- Une **fausse cassure** (*false breakout* ou *fakeout*) est une cassure qui **échoue** : le prix revient rapidement dans la zone qu'il vient de quitter.

Les cassures peuvent concerner des supports et résistances horizontaux, des lignes de tendance, des figures chartistes (triangles, drapeaux) ou des plus hauts et plus bas historiques.

> **En langage de pro :** *breakout*, *breakdown*, *fakeout*, *failed breakout*, *retest*, *throwback*, *bull trap / bear trap*, *stop run*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Les cassures sont des points de décision** : entrer, sortir, renforcer.
- **Beaucoup échouent**, et un trader qui les suit systématiquement sans gestion du risque s'épuise en petites pertes.
- **Elles piègent** : ceux qui entrent sur la cassure sont obligés de sortir en cas d'échec, ce qui amplifie le mouvement inverse.
- **Les fausses cassures sont elles-mêmes une source de signaux** (voir plus bas).

## 4. Comment ça marche ⚙️

### Pourquoi elles échouent

- **Pas assez d'acheteurs** pour absorber les ordres de vente au-dessus du niveau.
- **Les ordres déclenchés par la cassure** (achats sur cassure, stops de vendeurs à découvert) créent une impulsion brève, qui s'épuise ensuite.
- **Un niveau a été franchi en séance** (mèche) sans clôture au-delà.
- **Des acteurs profitent** de la zone où s'accumulent les stops pour exécuter de gros ordres : certains traders parlent de « chasse aux stops », phénomène difficile à prouver au cas par cas [à vérifier à la source].

### Comment réduire le risque

| Filtre | Principe | Limite |
|---|---|---|
| **Clôture au-delà du niveau** | attendre que la bougie ferme au-dessus ou en dessous, pas seulement une mèche | on entre plus tard, donc plus cher |
| **Marge de volatilité** | exiger un dépassement d'une fraction de l'ATR (voir [L'ATR](/analyse-technique/atr)) | idem |
| **Volume** | une vraie cassure s'accompagne souvent d'un volume supérieur à la moyenne (voir [Volume](/analyse-technique/volume)) | le volume n'est pas toujours fiable (marchés sans volume centralisé) |
| **Retest** | attendre le retour du prix sur le niveau cassé, qui devient support ou résistance | il peut ne jamais revenir |
| **Contexte** | cassure dans le sens de la tendance de l'échelle supérieure | ne supprime pas l'échec |
| **Durée** | niveau testé plusieurs fois avant la cassure | niveau très surveillé, donc plus piégeux |

### Un calcul pour juger

Une stratégie de cassure : entrée à 100, stop à 98, objectif à 106 (ratio gain/risque de 3). Si seulement **40 %** des cassures réussissent :

- espérance = 0,4 × 3 − 0,6 × 1 = **+ 0,6 R** par trade (en unités de risque) ;
- **sans frais**. Avec des frais et un glissement de 0,2 R par trade, il reste + 0,4 R.

Si le taux de réussite tombe à 25 %, l'espérance devient 0,25 × 3 − 0,75 = 0 : l'avantage disparaît (voir [Espérance d'une stratégie](/analyse-technique/esperance-strategie)).

### Les stratégies liées

- **Le suivi de cassure** : les « Turtles » de Richard Dennis dans les années 1980 achetaient les cassures de plus hauts sur 20 et 55 jours, avec des stops serrés et des tailles de position ajustées à la volatilité (Faith, 2007).
- **Le jeu inverse** : Linda Raschke et Larry Connors (*Street Smarts*, 1995) décrivent une stratégie qui parie sur l'**échec** des cassures de plus hauts et plus bas de 20 jours, connue sous le nom de « Turtle Soup ».

## 5. Exemples réels 🌍

- **Les plus hauts historiques des indices.** Souvent suivis de retests, parfois d'échecs.
- **Les cassures de range en Forex** autour d'annonces, avec des mèches qui piègent des deux côtés (voir [Trader autour des annonces économiques](/analyse-technique/trading-des-annonces)).
- **Le bitcoin** a connu de nombreux franchissements de niveaux ronds suivis de retours brutaux.

## 6. Passer à la pratique 🛠️

1. **Distingue cassure en séance et cassure en clôture.**
2. **Définis à l'avance** le niveau d'entrée, le stop et l'objectif (voir [Entrée, stop et objectif](/analyse-technique/entree-stop-objectif)).
3. **Place ton stop à l'intérieur de la zone cassée**, juste de l'autre côté du niveau : si le prix y revient, la cassure est invalidée.
4. **Réduis ta taille** sur les cassures de petites unités de temps, plus bruitées.
5. **Teste ta règle de cassure** sur beaucoup de cas, frais compris (voir [Backtesting et ses pièges](/analyse-technique/backtesting)).
6. **Accepte les échecs** : ils font partie du système.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Acheter n'importe quelle cassure sans confirmation ni stop.**
- **Entrer très tard**, après un mouvement déjà étendu.
- **Déplacer son stop** quand le prix revient dans la zone.
- **Croire que toute fausse cassure est une manipulation.**
- **Ignorer le contexte** de tendance et de volatilité.

## 8. Niveau expert 🎓

- **L'effet de seuil.** Des études sur les marchés de devises et d'actions (Osler, 2000, 2003) montrent des regroupements d'ordres stop autour de niveaux ronds et de niveaux techniques, ce qui peut créer des mouvements brefs et amples après leur franchissement [à vérifier à la source].
- **Cassure et volatilité.** Les cassures sont plus fiables quand la volatilité était contractée avant (marché « comprimé ») ; les bandes de Bollinger et l'ATR servent à repérer ces compressions (voir [Bandes de Bollinger](/analyse-technique/bollinger)).
- **Évaluer objectivement.** Il faut mesurer le taux de réussite, le gain et la perte moyens, et le glissement réel : une bonne histoire de cassure ne remplace pas ces chiffres.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Beaucoup de cassures échouent : prévois-le.
- Clôture au-delà, marge de volatilité, volume, retest : réduis, ne supprime pas, le risque.
- Stop juste de l'autre côté du niveau cassé.
- Chiffre ton espérance, frais compris.

## Conclusion 🏁

Une cassure est une proposition du marché, pas une promesse. Les traders qui durent en tirent un petit avantage en acceptant d'être piégés régulièrement, à moindre coût. Ceux qui ne prévoient pas l'échec sont ceux qui finissent par le subir en grand.

À toi de jouer : choisis dix cassures de résistance sur le graphique d'un actif et compte combien ont réellement prolongé le mouvement.

## Sources 📚

- Curtis Faith, *Way of the Turtle* (2007).
- Linda Raschke et Laurence Connors, *Street Smarts: High Probability Short-Term Trading Strategies* (1995).
- Carol Osler, « Currency Orders and Exchange Rate Dynamics: An Explanation for the Predictive Success of Technical Analysis », *Journal of Finance*, 2003.
- Thomas Bulkowski, *Encyclopedia of Chart Patterns* (3ᵉ édition, 2021).
