---
titre: "Risque de ruine"
emoji: "🎲"
anglais: "risk of ruin"
sousBranche: comprendre-le-risque
ordre: 9
nature: theorie
niveau: intermediaire
essentiel: true
resume: "La probabilité de perdre tellement qu'on ne peut plus continuer, même avec une stratégie gagnante « en moyenne ». Règle d'or : ne jamais risquer assez pour être éliminé."
prerequis: ["mathematique-des-pertes", "pensee-probabiliste"]
lies: ["mathematique-des-pertes", "drawdown", "levier-et-marge", "taille-de-position", "regle-du-1-pourcent", "critere-de-kelly", "martingale", "cygnes-noirs", "exces-de-confiance"]
statut: redige
---

Imagine un jeu de pile ou face truqué en ta faveur : tu gagnes 55 fois sur 100. Un rêve ! Mais il y a une condition : à chaque lancer, tu dois miser la moitié de ce que tu possèdes. Après quelques pertes d'affilée, il ne te reste presque plus rien, et tu ne peux plus profiter de ton avantage. Le **risque de ruine**, c'est exactement ça : avoir raison en moyenne ne sert à rien si l'on est éliminé avant que la moyenne ait le temps de jouer.

## 1. C'est quoi ? 🧩

Le **risque de ruine** est **la probabilité de perdre une part si grande de son capital qu'on ne peut plus continuer** : soit parce qu'il ne reste rien, soit parce que la perte est impossible à rattraper, soit parce qu'on abandonne.

La « ruine » ne veut pas forcément dire zéro. En pratique, on fixe un seuil : perdre 50 % de son capital, par exemple, est déjà une ruine pour beaucoup de traders, car il faudrait ensuite doubler la mise pour revenir au départ (voir [La mathématique des pertes](/risque-et-portefeuille/mathematique-des-pertes)).

> **En langage de pro :** *risk of ruin*, *gambler's ruin*, *survival*, *absorbing barrier*, *ergodicity*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **La ruine est irréversible** : une fois éliminé, tu ne peux plus profiter des bonnes années qui suivent.
- **Une stratégie gagnante en moyenne peut quand même ruiner** si elle risque trop à chaque fois.
- **C'est la cause numéro un des échecs** de traders particuliers, de fonds spéculatifs et même de grandes institutions.
- **Survivre est la condition de tout le reste** : les intérêts composés ne travaillent que pour ceux qui restent dans le jeu.

## 4. Comment ça marche ⚙️

### Les séries de pertes arrivent toujours

Même avec 55 % de réussite, les séries de pertes sont inévitables. Avec 45 % de chances de perdre à chaque opération :

| Série de pertes consécutives | Probabilité de la vivre au moins une fois sur 200 opérations | Sur 1 000 opérations |
|---|---|---|
| 5 pertes d'affilée | environ 88 % | quasi certain |
| 8 pertes d'affilée | environ 17 % | environ 60 % |
| 10 pertes d'affilée | environ 3,5 % | environ 17 % |

### Ce qui reste après 10 pertes d'affilée

| Part du capital risquée par opération | Capital restant après 10 pertes |
|---|---|
| 1 % | environ 90 % |
| 2 % | environ 82 % |
| 5 % | environ 60 % |
| 10 % | environ 35 % |
| 25 % | environ 6 % |

### La taille de la mise décide de la ruine

Simulation : une stratégie qui gagne 55 % du temps, avec un gain égal à la perte, sur 500 opérations. Probabilité de perdre au moins la moitié du capital en chemin :

| Risque par opération | Probabilité de perdre 50 % du capital |
|---|---|
| 1 % | quasi nulle |
| 2 % | environ 0,1 % |
| 5 % | environ 11 % |
| 10 % | environ 45 % |
| 20 % | environ 86 % |

**Même avantage, même stratégie, destin opposé** : seule la taille de la mise change. C'est pourquoi les professionnels parlent d'abord de **gestion du risque** avant de parler de stratégie (voir [La règle du 1 %](/risque-et-portefeuille/regle-du-1-pourcent)).

### La roulette russe

Une roulette russe à un coup sur six offre 5 chances sur 6 de gagner un gros lot. En « moyenne », le jeu paraît favorable. Mais si l'on y joue dix fois, la probabilité de survivre n'est plus que d'environ **16 %**. Toute stratégie qui comporte une petite probabilité de perte totale finit par la rencontrer si on la répète assez longtemps.

## 5. Exemples réels 🌍

- **LTCM (1998).** Le fonds avait une stratégie gagnante la plupart du temps, mais un levier si élevé qu'un seul épisode de marché extrême l'a mis en faillite (voir [La crise asiatique et LTCM](/histoire-et-cadre/crise-asiatique-ltcm)).
- **Le trader débutant.** Après quelques succès, il augmente ses mises (voir [L'excès de confiance](/finance-comportementale/exces-de-confiance)), puis une série de pertes normales efface en quelques semaines des mois de gains.
- **La martingale.** Doubler sa mise après chaque perte semble garantir un gain… jusqu'à la série de pertes qui épuise le capital (voir [La martingale](/risque-et-portefeuille/martingale)).

## 6. Passer à la pratique 🛠️

1. **Fixe ton seuil de ruine** : la perte au-delà de laquelle tu ne pourrais plus continuer (financièrement ou psychologiquement).
2. **Limite le risque par opération**, souvent à 1 ou 2 % du capital pour un trader (voir [La taille de position](/risque-et-portefeuille/taille-de-position)).
3. **Prévois des séries de pertes** : demande-toi ce qui reste après 10 pertes d'affilée.
4. **Évite tout ce qui peut te faire tout perdre d'un coup** : levier excessif, positions non couvertes, concentration extrême.
5. **Réduis la taille de tes positions quand tu perds**, pas l'inverse.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Croire qu'un avantage statistique protège de la ruine.**
- **Augmenter la mise pour « se refaire »** après des pertes.
- **Sous-estimer la probabilité des longues séries de pertes.**
- **Raisonner en « moyenne »** quand on n'a qu'une seule vie financière.

## 8. Niveau expert 🎓

- **L'ergodicité.** Imagine un jeu où, à chaque tour, ton capital fait + 50 % ou − 40 % avec une chance sur deux. L'espérance d'un tour est positive (+ 5 %). Pourtant, un joueur qui joue longtemps voit son capital fondre d'environ 5 % par tour en moyenne, car 1,5 × 0,6 = 0,9. La moyenne « de la foule » ne dit rien du destin « d'une personne dans le temps ». C'est le cœur des travaux d'Ole Peters sur l'économie de l'ergodicité.
- **La ruine du joueur.** Ce problème mathématique ancien montre qu'un joueur au capital limité face à un adversaire au capital quasi illimité (comme un casino) finit presque sûrement ruiné dans un jeu équitable ou défavorable.
- **Le critère de Kelly** donne la taille de mise qui maximise la croissance à long terme ; miser plus que Kelly augmente le risque sans augmenter le rendement (voir [Le critère de Kelly](/risque-et-portefeuille/critere-de-kelly)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- La ruine est irréversible : la survie passe avant la performance.
- Les séries de pertes sont certaines à long terme.
- La taille de la mise décide du risque de ruine, plus que la stratégie.
- Ne prends jamais un risque qui peut t'éliminer, même s'il est improbable.

## Conclusion 🏁

En finance, la règle la plus importante n'est pas de gagner, c'est de rester dans le jeu. Un avantage modeste, exploité avec des mises raisonnables pendant des années, bat presque toujours un gros avantage exploité avec des mises excessives. Les investisseurs qui durent sont d'abord des survivants.

À toi de jouer : calcule ce qui resterait de ton capital après 10 pertes d'affilée avec la taille de position que tu utilises aujourd'hui.

## Sources 📚

- Edward O. Thorp, *Beat the Dealer* (1962) et ses écrits sur le critère de Kelly.
- Ralph Vince, *The Mathematics of Money Management* (1992).
- Ole Peters, « The ergodicity problem in economics », *Nature Physics*, 2019.
- Nassim Nicholas Taleb, *Jouer sa peau* (2017), chapitre sur l'ergodicité.
