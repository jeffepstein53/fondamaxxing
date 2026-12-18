---
titre: "Croisements de moyennes mobiles"
emoji: "✖️"
anglais: "moving average crossovers (golden cross, death cross)"
sousBranche: indicateurs
ordre: 2
nature: indicateur
niveau: intermediaire
essentiel: false
resume: "Quand une moyenne mobile courte passe au-dessus (ou au-dessous) d'une longue, on y voit un signal d'achat (ou de vente). Simple et très connu, le signal arrive souvent tard et se trompe souvent dans les marchés sans direction."
prerequis: ["moyennes-mobiles"]
lies: ["moyennes-mobiles", "macd", "tendance", "sur-optimisation", "backtesting", "fausses-cassures", "force-relative", "allocation-tactique"]
statut: redige
---

Imagine deux coureurs : un sprinteur et un marathonien. Le sprinteur réagit vite, le marathonien lentement. Quand le sprinteur dépasse le marathonien, on se dit que la course s'accélère. Quand il se fait rattraper, elle ralentit. Un croisement de moyennes mobiles applique cette idée : la moyenne rapide (le sprinteur) contre la moyenne lente (le marathonien).

## 1. C'est quoi ? 🧩

Un **croisement de moyennes mobiles** est un **signal** déclenché quand une moyenne mobile **courte** coupe une moyenne **longue** :

- **croisement haussier** : la courte passe au-dessus de la longue → signal d'achat ;
- **croisement baissier** : la courte passe au-dessous de la longue → signal de vente.

Les combinaisons classiques (sur graphique journalier) :

| Paire | Nom courant |
|---|---|
| 50 jours / 200 jours | « croix dorée » (*golden cross*) à la hausse, « croix de la mort » (*death cross*) à la baisse |
| 20 / 50 | signal de moyen terme |
| 5 / 20 ou 10 / 30 | signal de court terme |

> **En langage de pro :** *moving average crossover*, *golden cross*, *death cross*, *dual moving average system*, *whipsaw*, *lag*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **C'est l'un des systèmes de trading les plus simples** : deux paramètres, une règle objective.
- **Il illustre bien le compromis vitesse/fiabilité** : plus c'est rapide, plus il y a de faux signaux ; plus c'est lent, plus on arrive tard.
- **Les médias les citent régulièrement**, ce qui crée des attentes collectives.

## 4. Comment ça marche ⚙️

### La logique

La moyenne courte suit les prix de près ; la longue lisse davantage. Quand la courte passe au-dessus de la longue, le prix récent est supérieur à sa moyenne plus ancienne : un élan haussier existe.

### Le prix du retard

Une moyenne simple sur N jours a un retard moyen d'environ (N − 1) ÷ 2 jours : environ 25 jours pour la moyenne 50 et 100 jours pour la moyenne 200. Le croisement 50/200 arrive donc **longtemps après** le creux ou le sommet.

Exemple historique : en 2020, l'indice S&P 500 a connu une « croix de la mort » en mars, près de son creux, et une « croix dorée » en juin, après un fort rebond [à vérifier à la source]. Un investisseur qui aurait vendu au premier signal et racheté au second aurait subi la baisse puis raté une partie de la reprise.

### Les faux signaux

Dans un marché sans direction, le prix et les moyennes s'enchevêtrent et se croisent à répétition. Chaque aller-retour coûte des frais et une petite perte (*whipsaw*).

### Ce que disent les études

- **En faveur** : Brock, Lakonishok et LeBaron (1992) ont trouvé que des règles de croisement donnaient de bons résultats sur le Dow Jones entre 1897 et 1986 (voir [Moyennes mobiles](/analyse-technique/moyennes-mobiles)).
- **Contre** : plus récemment, les résultats sont plus faibles et souvent annulés après frais sur les grands marchés actions ; Park et Irwin (2007) concluent à une rentabilité en recul dans les études récentes [à vérifier à la source].
- **Utilité de long terme** : une règle lente (moyenne 10 mois, Faber, 2007) a surtout servi à **réduire les grosses baisses** plutôt qu'à augmenter le rendement.

### Comment améliorer

- **Filtre de pente** : n'acheter que si la moyenne longue est en hausse.
- **Zone neutre** : exiger un écart minimal entre les moyennes.
- **Confirmation** : clôture au-delà sur plusieurs séances.
- **Combiner avec la structure** : le croisement dans le sens de la tendance de l'échelle supérieure (voir [Analyse multi-unités de temps](/analyse-technique/multi-unites-de-temps)).

## 5. Exemples réels 🌍

- **Les médias financiers** annoncent chaque « croix dorée » ou « croix de la mort » sur les grands indices et le bitcoin.
- **Les fonds de suivi de tendance** utilisent des familles de croisements de plusieurs durées, souvent combinées.
- **Les investisseurs de long terme** utilisent parfois un croisement lent pour décider d'une exposition aux actions (voir [L'allocation tactique](/risque-et-portefeuille/allocation-tactique)).

## 6. Passer à la pratique 🛠️

1. **Choisis une paire standard** liée à ton horizon, sans l'optimiser.
2. **Regarde la pente de la moyenne longue** avant d'agir.
3. **Prévois les faux signaux** : stop, petite taille, ratio acceptable.
4. **Teste avec frais** sur de nombreux marchés et périodes (voir [Backtesting et ses pièges](/analyse-technique/backtesting)).
5. **Préfère un système lent** si tu veux limiter les transactions.
6. **N'attends pas de signaux précoces** : le croisement confirme, il n'anticipe pas.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Croire que la « croix dorée » prédit une hausse.**
- **Optimiser la paire** (47/183) sur le passé.
- **Utiliser ces signaux dans un marché sans tendance.**
- **Ignorer les frais** des allers-retours.

## 8. Niveau expert 🎓

- **Lien avec le momentum.** Un croisement de moyennes est un filtre passe-bande sur les rendements ; il gagne quand les rendements sont positivement autocorrélés à l'horizon de la règle (Moskowitz, Ooi et Pedersen, 2012).
- **Systèmes de cassure vs croisements.** Les systèmes de type Donchian (cassure de plus hauts sur N jours) et les croisements donnent des résultats corrélés, car ils captent la même persistance de tendance.
- **Robustesse.** Combiner plusieurs paires de durées et plusieurs actifs diversifie le risque de paramètre.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Un croisement confirme une tendance, il ne l'annonce pas.
- Le retard est le prix de la simplicité.
- Évite les croisements rapides dans les marchés sans direction.
- Teste, frais inclus, sur plusieurs marchés.

## Conclusion 🏁

Les croisements de moyennes mobiles sont des règles honnêtes : elles disent clairement ce qu'elles font, et leurs limites sont connues. Utilisées comme filtre de tendance lent, elles peuvent aider à éviter les grandes baisses ; utilisées comme machine à prédire, elles déçoivent.

À toi de jouer : repère les trois derniers croisements 50/200 d'un indice sur dix ans et note combien ont été suivis d'un mouvement dans le sens du signal.

## Sources 📚

- William Brock, Josef Lakonishok et Blake LeBaron, « Simple Technical Trading Rules and the Stochastic Properties of Stock Returns », *Journal of Finance*, 1992.
- Mebane Faber, « A Quantitative Approach to Tactical Asset Allocation », *Journal of Wealth Management*, 2007.
- Cheol-Ho Park et Scott Irwin, « What Do We Know About the Profitability of Technical Analysis? », *Journal of Economic Surveys*, 2007.
- Tobias Moskowitz, Yao Hua Ooi et Lasse Pedersen, « Time Series Momentum », *Journal of Financial Economics*, 2012.
