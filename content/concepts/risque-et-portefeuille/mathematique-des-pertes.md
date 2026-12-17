---
titre: "La mathématique des pertes"
emoji: "🕳️"
anglais: "the math of losses"
sousBranche: comprendre-le-risque
ordre: 4
nature: theorie
niveau: debutant
essentiel: true
resume: "Après une perte, il faut un gain plus grand pour revenir au point de départ : −50 % exige +100 %. D'où la priorité absolue d'éviter les grosses pertes."
prerequis: ["rendement-et-risque", "interets-composes"]
lies: ["drawdown", "volatilite", "risque-de-ruine", "levier-et-marge", "taille-de-position", "regle-du-1-pourcent", "martingale", "diversification", "aversion-aux-pertes"]
statut: redige
---

Imagine que tu tombes dans un trou. Plus le trou est profond, plus il faut d'échelle pour remonter… et l'échelle grandit **beaucoup plus vite** que le trou. C'est exactement ce qui se passe avec ton argent quand tu perds. Cette petite règle de calcul est peut-être la plus importante de toute la finance, et presque personne ne la ressent vraiment avant de l'avoir vécue.

## 1. C'est quoi, la mathématique des pertes ? 🧩

C'est une règle toute simple : **après une perte, il faut un gain plus grand, en pourcentage, pour revenir au point de départ**.

Exemple : tu as 100 €.

- Tu perds **50 %** -> il te reste **50 €**.
- Pour revenir à 100 €, il faut gagner 50 € **sur 50 €**, soit **+100 %**.

-> Perdre la moitié, ça se fait en une mauvaise année. Doubler son argent, ça peut prendre une décennie.

Pourquoi ? Parce que le gain se calcule sur **ce qui reste**, qui est plus petit qu'au départ. Le pourcentage de remontée s'applique à un tas plus petit.

> **En langage de pro :** après une perte de *p* (en fraction), le gain nécessaire pour revenir au point de départ vaut *p ÷ (1 − p)*. On parle aussi de l'asymétrie des pertes et des gains.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

Parce que cette règle change **toute ta façon d'investir** :

- **Éviter une grosse perte rapporte plus que chercher un gros gain.** Un portefeuille qui évite de plonger n'a pas besoin de remonter.
- **Les petites pertes se rattrapent, les grosses beaucoup moins.** −10 % demande +11 % : facile. −80 % demande +400 % : presque impossible dans une vie d'investisseur.
- **C'est la raison d'être de la gestion du risque.** Taille de position, diversification, stop, refus du levier excessif : tous ces outils servent à rester loin du fond du trou.
- **C'est ce qui sépare les traders qui durent de ceux qui disparaissent.** Une seule perte énorme peut effacer des années de petits gains.

## 4. Comment ça marche ⚙️

### Le tableau à connaître par cœur

| Perte | Il te reste (sur 100 €) | Gain nécessaire pour revenir |
|---|---|---|
| −10 % | 90 € | +11,1 % |
| −20 % | 80 € | +25 % |
| −30 % | 70 € | +42,9 % |
| −50 % | 50 € | +100 % |
| −75 % | 25 € | +300 % |
| −90 % | 10 € | +900 % |

Regarde la colonne de droite : elle **accélère**. Jusqu'à −20 %, ça reste raisonnable. Au-delà de −50 %, ça devient une montagne.

### Le piège de la moyenne

Autre conséquence, plus sournoise : **une hausse puis une baisse du même pourcentage ne te ramènent pas au départ.**

- 100 € +50 % -> 150 €.
- 150 € −50 % -> **75 €**.

La moyenne des deux rendements vaut 0 %… mais tu as perdu 25 %. C'est pour ça qu'un placement très agité (très **volatil**) peut rapporter moins qu'un placement calme qui a pourtant le même rendement moyen. Les pros appellent ça le **frein de la volatilité** (*volatility drag*).

### Le temps de la remontée

Combien de temps pour combler un trou de −50 % (donc doubler) ? Tout dépend de ton rendement annuel :

- à **7 % par an**, environ **10 ans** ;
- à **4 % par an**, environ **18 ans**.

Un repère pratique : la **règle de 72**. Divise 72 par ton rendement annuel en % pour obtenir à peu près le nombre d'années qu'il faut pour doubler. 72 ÷ 7 ≈ 10 ans.

## 5. Exemples réels 🌍

- **L'indice Nasdaq après la bulle Internet** : après son sommet de mars 2000, l'indice a chuté de plus des trois quarts et n'a retrouvé ce record qu'environ quinze ans plus tard, en 2015 [à vérifier à la source]. Ceux qui avaient tout investi au sommet ont attendu très longtemps.
- **La Bourse japonaise** : l'indice Nikkei a atteint un record fin 1989, juste avant l'éclatement de la bulle. Il n'a dépassé ce niveau qu'en 2024, plus de trente ans après [à vérifier à la source].
- **Le levier mal maîtrisé** : avec un effet de levier de 10, une baisse de 10 % du marché suffit à effacer 100 % de la mise. Le trou est alors infini : il n'y a plus rien à faire remonter (voir [Levier et appels de marge](/risque-et-portefeuille/levier-et-marge)).

-> Ces cas ne disent pas que les marchés ne remontent jamais. Ils disent que **le temps de remontée peut dépasser ta patience, ou tes besoins d'argent**.

## 6. Passer à la pratique 🛠️

Comment intégrer cette règle dans chacune de tes décisions :

1. **Avant d'investir, demande-toi : « Quelle perte maximale puis-je encaisser ? »** Écris-la. Pour beaucoup de gens, c'est bien moins que ce qu'ils imaginent.
2. **Traduis-la en gain nécessaire** avec le tableau : si tu acceptes −30 %, sache qu'il faudra +43 % pour revenir.
3. **Dimensionne tes positions** pour que la pire perte réaliste reste dans cette limite (voir [Taille de position](/risque-et-portefeuille/taille-de-position)).
4. **Diversifie**, pour qu'un seul placement ne puisse pas creuser un trou trop profond (voir [Diversification](/risque-et-portefeuille/diversification)).
5. **Si tu trades, coupe tes pertes tôt.** Une perte de −5 % se rattrape en +5,3 %. Une perte laissée filer jusqu'à −40 % demande +67 %.
6. **Méfie-toi du levier.** Il accélère la descente dans le trou.
7. **Suis ton drawdown** (ta pire chute depuis le plus haut), pas seulement ta performance moyenne (voir [Drawdown](/risque-et-portefeuille/drawdown)).

## 7. Les erreurs classiques ⚠️

- **« Je me referai vite. »** Le tableau dit le contraire : plus le trou est profond, plus la remontée est longue.
- **Moyenner à la baisse sans plan.** Racheter un actif qui s'effondre pour « faire baisser son prix de revient » peut transformer une perte gérable en trou profond (voir [Martingale et moyenne à la baisse](/risque-et-portefeuille/martingale)).
- **Juger un placement sur sa moyenne de rendements.** Deux placements de même moyenne peuvent finir très différemment si l'un est beaucoup plus volatil.
- **Refuser de vendre pour ne pas « matérialiser » la perte.** La perte existe déjà sur ton compte ; la question est seulement de savoir où ton argent travaillera le mieux désormais (voir [Coûts irrécupérables](/finance-comportementale/couts-irrecuperables)).

## 8. Niveau expert 🎓

- **Le frein de la volatilité se chiffre.** En première approximation, le rendement composé d'un placement est inférieur à son rendement moyen d'environ la moitié de sa variance (le carré de sa volatilité). Plus un actif est volatil, plus l'écart se creuse.
- **Le risque de séquence.** Pour quelqu'un qui retire de l'argent régulièrement (un retraité, par exemple), l'ordre des rendements compte énormément : de grosses pertes au début des retraits abîment le capital bien plus que les mêmes pertes plus tard.
- **Le risque de ruine.** Une stratégie qui gagne « en moyenne » peut quand même mener à zéro si elle expose à de grosses pertes. C'est le cœur des fiches [Risque de ruine](/risque-et-portefeuille/risque-de-ruine) et [Critère de Kelly](/risque-et-portefeuille/critere-de-kelly).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Apprends le tableau : **−10 % = +11 %, −20 % = +25 %, −50 % = +100 %**.
- Fixe ta **perte maximale acceptable avant** d'investir, pas après.
- Protège d'abord ton capital, la performance vient ensuite.
- Coupe les petites pertes avant qu'elles ne deviennent grandes.
- Le levier et la concentration sont les deux pelles qui creusent le trou le plus vite.

## Conclusion 🏁

La mathématique des pertes tient en une ligne, mais elle explique pourquoi les meilleurs investisseurs parlent d'abord de risque avant de parler de rendement. Le secret n'est pas de gagner gros : c'est de **ne jamais tomber dans un trou dont on ne peut pas remonter**.

À toi de jouer : regarde tes placements actuels et calcule, pour chacun, le gain qu'il faudrait pour effacer une chute de 30 %.

## Sources 📚

- Calculs : arithmétique des rendements composés (les chiffres du tableau se vérifient avec la formule *p ÷ (1 − p)*).
- Historique des indices : données des opérateurs de marché (Nasdaq, Japan Exchange Group / Nikkei).
