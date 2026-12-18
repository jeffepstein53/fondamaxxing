---
titre: "La règle du 1 %"
emoji: "☝️"
anglais: "the 1% risk rule"
sousBranche: risque-du-trader
ordre: 1
nature: methode
niveau: debutant
essentiel: true
resume: "Ne jamais risquer plus de 1 % (parfois 2 %) de son capital sur une seule opération. Une règle simple qui rend la ruine quasi impossible et permet de survivre aux séries de pertes."
prerequis: ["risque-de-ruine"]
lies: ["risque-de-ruine", "taille-de-position", "stop-loss", "martingale", "esperance-strategie", "plan-de-trading", "journal-de-trading", "series-de-pertes"]
statut: redige
---

Imagine un alpiniste qui grimpe une paroi. Il plante un piton tous les quelques mètres. S'il glisse, il ne tombe que de quelques mètres, pas jusqu'en bas. Il peut glisser vingt fois dans la journée, il sera toujours sur la paroi le soir. La **règle du 1 %** est le piton du trader : chaque chute est limitée, donc aucune n'est fatale.

## 1. C'est quoi ? 🧩

La **règle du 1 %** dit : **sur une seule opération, ne risque jamais plus de 1 % de ton capital**. Certains traders vont jusqu'à 2 %, rarement au-delà.

Attention à la confusion la plus fréquente : il ne s'agit pas d'**investir** 1 % de ton capital, mais de **perdre au maximum** 1 % si ton scénario est invalidé, c'est-à-dire si ton [stop-loss](/risque-et-portefeuille/stop-loss) est touché.

Exemple : avec un capital de 20 000 €, tu acceptes de perdre au plus **200 €** par opération. La position elle-même peut être bien plus grosse (voir [La taille de position](/risque-et-portefeuille/taille-de-position)).

> **En langage de pro :** *1% rule*, *risk per trade*, *R* (le montant risqué, utilisé comme unité), *R-multiple*, *max daily loss*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elle rend la ruine quasi impossible** : il faudrait des dizaines de pertes d'affilée pour être éliminé (voir [Le risque de ruine](/risque-et-portefeuille/risque-de-ruine)).
- **Elle rend les séries de pertes supportables**, financièrement et psychologiquement.
- **Elle t'oblige à définir ta sortie avant d'entrer.**
- **Elle sépare la qualité de tes décisions de la chance** : avec des mises constantes, ton historique devient lisible.

## 4. Comment ça marche ⚙️

### Résister aux séries de pertes

Capital restant après **20 pertes d'affilée** :

| Risque par opération | Capital restant |
|---|---|
| 1 % | environ 82 % |
| 2 % | environ 67 % |
| 5 % | environ 36 % |

Avec 1 %, une série catastrophique te laisse bien vivant. Avec 5 %, elle te laisse presque hors jeu, et il faudrait près de + 180 % pour revenir.

### Penser en « R »

Les traders appellent **R** le montant risqué par opération (ici 200 €). On mesure ensuite chaque résultat en multiples de R :

- une perte au stop = **− 1 R** ;
- un gain deux fois plus grand que le risque = **+ 2 R**.

Cela permet de calculer l'**espérance** d'une stratégie. Exemple : 40 % d'opérations gagnantes à + 2 R, et 60 % de perdantes à − 1 R donnent en moyenne **+ 0,2 R par opération** : une stratégie gagnante, même en perdant plus souvent qu'on ne gagne (voir [L'espérance d'une stratégie](/analyse-technique/esperance-strategie)).

### Les limites complémentaires

- **Une perte maximale par jour ou par semaine** (par exemple 3 % du capital), au-delà de laquelle on arrête de trader.
- **Un risque total maximal** sur l'ensemble des positions ouvertes, car plusieurs positions liées peuvent perdre en même temps.

## 5. Exemples réels 🌍

- **Les sociétés de trading pour compte propre** et les gérants professionnels imposent généralement des limites de perte par opération et par jour à leurs traders [à vérifier à la source].
- **Les règles de gestion du risque des « Turtles ».** Ce groupe de traders formés dans les années 1980 par Richard Dennis dimensionnait ses positions pour que chaque mouvement de marché « normal » ne représente qu'environ 1 % du capital.
- **Le particulier sans règle.** Il risque 10 % puis 20 % de son compte sur des convictions fortes : une série de trois ou quatre pertes ordinaires suffit à le mettre hors jeu.

## 6. Passer à la pratique 🛠️

1. **Calcule ton R** : capital × 1 %.
2. **Avant chaque opération**, place ton stop là où ton scénario est invalidé.
3. **Déduis la taille de position** qui fait perdre exactement R si le stop est touché.
4. **Fixe une limite de perte quotidienne** et respecte-la.
5. **Note chaque résultat en R** dans un journal de trading (voir [Le journal de trading](/analyse-technique/journal-de-trading)).
6. **Recalcule R régulièrement** : il baisse quand ton capital baisse, ce qui ralentit naturellement les pertes.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Confondre 1 % investi et 1 % risqué.**
- **Déplacer son stop** pour éviter de prendre la perte, ce qui fait exploser le risque réel.
- **Augmenter le risque après une série de pertes** pour se refaire.
- **Ignorer les positions corrélées** : cinq positions à 1 % sur des actifs qui bougent ensemble, c'est un risque de 5 %.
- **Oublier les écarts de cotation** (*gaps*) qui peuvent faire perdre plus que prévu (voir [Le stop-loss](/risque-et-portefeuille/stop-loss)).

## 8. Niveau expert 🎓

- **Pourquoi 1 % et pas 10 % ?** Le critère de Kelly donne la mise qui maximise la croissance à long terme ; pour la plupart des stratégies réelles, dont l'avantage est faible et incertain, Kelly donne quelques pourcents au plus, et les professionnels n'en misent qu'une fraction (voir [Le critère de Kelly](/risque-et-portefeuille/critere-de-kelly)).
- **Le risque adaptatif.** Certains traders réduisent le risque par opération en période de pertes (par exemple 0,5 %) et ne reviennent à 1 % qu'après avoir regagné une partie du terrain.
- **Le risque de portefeuille** (*portfolio heat*) : la somme des risques ouverts, en tenant compte des corrélations, est aussi importante que le risque de chaque opération.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Risquer 1 % (2 % au maximum) par opération.
- Risquer, pas investir : c'est la perte si le stop est touché.
- Pense en R, et note tout en R.
- Ajoute une limite de perte quotidienne.

## Conclusion 🏁

La règle du 1 % paraît timide. Elle est en réalité ce qui permet de rester assez longtemps sur les marchés pour que ton avantage, si tu en as un, s'exprime. Les traders qui durent ne sont pas ceux qui ont les meilleures idées, mais ceux qui ont rendu leurs mauvaises idées supportables.

À toi de jouer : calcule ton R aujourd'hui, et vérifie si tes trois dernières opérations le respectaient.

## Sources 📚

- Van K. Tharp, *Trade Your Way to Financial Freedom* (1998 ; édition révisée 2006), sur les multiples de R.
- Curtis Faith, *Way of the Turtle* (2007).
- Ralph Vince, *The Mathematics of Money Management* (1992).
- Alexander Elder, *Come into My Trading Room* (2002), règles des 2 % et des 6 %.
