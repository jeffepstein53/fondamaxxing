---
titre: "RSI"
emoji: "🔋"
anglais: "Relative Strength Index (RSI)"
sousBranche: indicateurs
ordre: 3
nature: indicateur
niveau: intermediaire
essentiel: true
resume: "Un indicateur de 0 à 100 qui compare l'ampleur des hausses récentes à celle des baisses. On l'utilise pour juger l'élan d'un marché ; au-dessus de 70 ou en dessous de 30 il signale des extrêmes, pas un ordre d'achat ou de vente."
prerequis: ["moyennes-mobiles", "tendance"]
lies: ["moyennes-mobiles", "macd", "stochastique", "divergences", "tendance", "sur-optimisation", "force-relative", "bollinger", "backtesting"]
statut: redige
---

Imagine un coureur de fond. Pour savoir s'il est essoufflé, tu compares l'énergie qu'il dépense en accélérant à celle qu'il récupère en ralentissant. Le **RSI** fait ce calcul pour les prix : il mesure si, récemment, les hausses ont été plus fortes que les baisses, ou l'inverse, et donne une note de 0 à 100.

## 1. C'est quoi ? 🧩

Le **RSI** (*Relative Strength Index*, « indice de force relative ») est un indicateur de **momentum** créé par J. Welles Wilder en 1978. Il est borné entre **0 et 100** et se calcule généralement sur **14 périodes**.

**RSI = 100 − 100 ÷ (1 + RS)**, où **RS = moyenne des hausses ÷ moyenne des baisses** sur la période.

Lecture classique :

- **Au-dessus de 70** : marché dit « suracheté » (hausses très fortes récemment).
- **En dessous de 30** : marché dit « survendu ».
- **Autour de 50** : équilibre.

Ne confonds pas ce RSI avec la **force relative** entre deux actifs (voir [Force relative et momentum](/analyse-technique/force-relative)).

> **En langage de pro :** *RSI*, *overbought / oversold*, *momentum oscillator*, *Wilder smoothing*, *divergence*, *range shift*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **C'est l'un des indicateurs les plus utilisés**, présent sur toutes les plateformes.
- **Il normalise l'élan** : 0 à 100, quel que soit le prix de l'actif.
- **Il illustre bien les limites des indicateurs** : « suracheté » ne veut pas dire « va baisser ».

## 4. Comment ça marche ⚙️

### Un exemple de calcul

On prend 15 clôtures consécutives (exemple illustratif) : 44,34 ; 44,09 ; 44,15 ; 43,61 ; 44,33 ; 44,83 ; 45,10 ; 45,42 ; 45,84 ; 46,08 ; 45,89 ; 46,03 ; 45,61 ; 46,28 ; 46,28.

- Hausses cumulées sur 14 variations : environ 3,34 ; soit une moyenne de ≈ 0,239.
- Baisses cumulées : environ 1,40 ; soit une moyenne de ≈ 0,100.
- **RS** ≈ 0,239 ÷ 0,100 ≈ 2,39.
- **RSI** = 100 − 100 ÷ (1 + 2,39) ≈ **70,5**.

Aux jours suivants, Wilder lisse les moyennes : moyenne = (13 × moyenne précédente + nouvelle valeur) ÷ 14.

### Autres cas

- Hausses moyennes de 1,2 et baisses moyennes de 0,6 : RS = 2, **RSI ≈ 66,7**.
- Hausses moyennes de 0,4 et baisses moyennes de 1,2 : RS ≈ 0,33, **RSI = 25**.

### Les usages

1. **Extrêmes** : RSI > 70 ou < 30. Dans un marché sans direction, ces extrêmes précèdent souvent un retour vers le milieu.
2. **Divergences** : le prix atteint un nouveau sommet mais pas le RSI : signe d'essoufflement (voir [Divergences](/analyse-technique/divergences)).
3. **Zone de tendance** : dans une tendance haussière forte, le RSI évolue plutôt entre 40 et 90 ; dans une tendance baissière, entre 10 et 60 (idée proposée par Andrew Cardwell et Constance Brown, non validée de façon définitive) [à vérifier à la source].
4. **RSI court** : Larry Connors a proposé un RSI sur 2 périodes pour des stratégies de retour à la moyenne à très court terme ; les résultats varient selon les marchés et périodes [à vérifier à la source].

### Le piège principal

Dans une forte tendance, le RSI peut rester **au-dessus de 70 pendant des semaines**. Vendre « parce que c'est suracheté » revient alors à se mettre en travers de la tendance. L'indicateur mesure l'**intensité** du mouvement, pas sa fin.

## 5. Exemples réels 🌍

- **Les grands marchés haussiers** (actions technologiques, par exemple) ont vu le RSI rester longtemps au-dessus de 70 sans retournement.
- **Les marchés baissiers** ont des RSI qui restent bas, avec de brefs rebonds vers 50-60 qui échouent.
- **Les revues de presse financière** mentionnent souvent « RSI suracheté » : ce n'est pas un signal de vente isolé.

## 6. Passer à la pratique 🛠️

1. **Commence par déterminer la tendance** (voir [Tendance haussière, baissière, range](/analyse-technique/tendance)).
2. **Utilise les extrêmes comme alerte**, pas comme ordre.
3. **Dans un range**, cherche les retournements du RSI près de 30 et 70, avec confirmation du prix.
4. **Dans une tendance**, cherche les replis du RSI vers 40-50 pour entrer dans le sens du mouvement.
5. **Garde les paramètres standards (14, 70/30)** ; chercher les meilleurs réglages mène au sur-ajustement (voir [Empiler et sur-optimiser les indicateurs](/analyse-technique/sur-optimisation)).
6. **Teste** toute règle basée sur le RSI, frais compris (voir [Backtesting et ses pièges](/analyse-technique/backtesting)).

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Vendre parce que le RSI dépasse 70**, sans regarder la tendance.
- **Acheter parce que le RSI passe sous 30** dans une chute continue.
- **Prendre le RSI pour une prédiction.**
- **Changer sans cesse la période** pour que l'indicateur colle au dernier résultat.

## 8. Niveau expert 🎓

- **Une transformation du momentum.** Le RSI est une fonction bornée de la série des variations de prix ; il contient la même information que la moyenne des hausses et des baisses, sans information nouvelle par rapport au prix.
- **Preuves empiriques.** Les études sur les oscillateurs (RSI, stochastique) montrent peu de rentabilité robuste après coûts pour des règles simples de surachat/survente sur les marchés actions développés (Park et Irwin, 2007) ; les stratégies de retour à la moyenne à court terme fonctionnent mieux sur certains marchés et périodes [à vérifier à la source].
- **Combinaison.** Les praticiens associent souvent le RSI à un filtre de tendance et à une volatilité, plutôt que de l'utiliser seul.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- RSI = rapport entre hausses et baisses récentes, noté de 0 à 100.
- Suracheté ne veut pas dire « va baisser ».
- Utilise-le avec la tendance, jamais seul.
- Garde les réglages standards.

## Conclusion 🏁

Le RSI est un bon thermomètre de l'élan, et un mauvais oracle. Il aide à situer un marché dans son rythme, à repérer l'essoufflement par ses divergences et à éviter d'entrer en pleine euphorie. À condition de ne lui demander ni de prédire, ni de décider à ta place.

À toi de jouer : repère sur un graphique un moment où le RSI dépassait 70 et regarde ce que le prix a fait pendant les trois semaines suivantes.

## Sources 📚

- J. Welles Wilder, *New Concepts in Technical Trading Systems* (1978).
- Cheol-Ho Park et Scott Irwin, « What Do We Know About the Profitability of Technical Analysis? », *Journal of Economic Surveys*, 2007.
- Laurence Connors et Cesar Alvarez, *Short Term Trading Strategies That Work* (2008).
- Constance Brown, *Technical Analysis for the Trading Professional* (1999).
