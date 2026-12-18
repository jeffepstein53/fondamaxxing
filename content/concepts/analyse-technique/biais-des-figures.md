---
titre: "Voir des figures partout"
emoji: "👁️"
anglais: "pattern-seeking bias (apophenia)"
sousBranche: figures-chartistes
ordre: 6
nature: piege
niveau: intermediaire
essentiel: false
resume: "Le cerveau voit des formes là où il n'y a que du hasard : des séries de pile ou face ressemblent à de « vrais » graphiques, truffés de têtes-épaules et de tendances. Il faut des règles objectives et des tests pour distinguer un signal d'une illusion."
prerequis: ["biais-de-confirmation", "principes-analyse-technique"]
lies: ["tete-epaules", "doubles-sommets-creux", "triangles-drapeaux-biseaux", "chandeliers", "backtesting", "sur-optimisation", "biais-retrospectif", "heuristiques", "illusion-de-controle"]
statut: redige
---

Tu as sûrement déjà vu un visage dans un nuage, ou une silhouette dans les nœuds d'une planche de bois. Ce n'est pas de l'imagination débordante : c'est un réflexe de ton cerveau, entraîné à repérer des formes pour survivre. Sur un graphique de prix, ce réflexe te montre des têtes-épaules, des triangles, des canaux… même quand le prix ne fait que du hasard.

## 1. C'est quoi ? 🧩

Le **biais de recherche de formes** est la tendance à **percevoir des schémas significatifs dans des données aléatoires**. Les psychologues parlent d'**apophénie** (voir des liens là où il n'y en a pas) et de **paréidolie** (voir des visages ou des formes familières dans des motifs informes).

En analyse technique, il se combine avec :

- le **biais de confirmation** : on retient les figures qui ont marché ;
- le **biais rétrospectif** : une figure semble évidente une fois le prix connu ;
- le **biais du survivant** : les galeries de figures n'exposent que les réussites.

> **En langage de pro :** *apophenia*, *pareidolia*, *pattern recognition bias*, *clustering illusion*, *Texas sharpshooter fallacy*, *data dredging*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Il rend l'analyse technique facile à pratiquer et difficile à valider.**
- **Il pousse à trader des signaux qui n'en sont pas.**
- **Il explique pourquoi des traders expérimentés peuvent défendre des figures qui ne résistent pas aux tests.**

## 4. Comment ça marche ⚙️

### Le hasard ressemble à un vrai graphique

Dans une série d'expériences dès les années 1950, le statisticien Maurice Kendall (1953) a constaté que les cours boursiers se comportaient comme des marches aléatoires. Harry Roberts (1959) a montré que des séries fabriquées par **tirage au sort** (pile ou face) pouvaient produire des graphiques ressemblant à s'y méprendre à des graphiques de bourse, avec des « tendances », des « têtes-épaules » et des « supports » : on a demandé à des analystes de distinguer les vrais des faux, et ils n'y parvenaient pas toujours [à vérifier à la source : Roberts, 1959]. Tu peux refaire l'expérience avec une pièce.

### Les séries sont plus fréquentes qu'on ne le croit

Sur 100 lancers d'une pièce équilibrée, la probabilité d'obtenir au moins une série de 6 « pile » ou de 6 « face » identiques d'affilée est d'environ **55 %** pour chacun des deux côtés. Notre intuition les juge « impossibles » et y voit un signal. Elles sont banales.

### Pourquoi on les voit

- **Notre cerveau cherche du sens** : il préfère une explication fausse à l'absence d'explication.
- **On regarde un seul graphique** parmi des milliers : on se souvient de celui qui « marche ».
- **On trace la figure après coup**, en choisissant les points qui conviennent.
- **Les marchés sont bruités** : le rapport signal/bruit est faible, surtout à court terme.

### Comment s'en protéger

| Remède | Principe |
|---|---|
| **Définition objective** | écrire des critères précis (nombre de contacts, tolérance, durée) qu'un algorithme pourrait appliquer |
| **Test hors échantillon** | vérifier la figure sur des données que tu n'as pas utilisées pour la décrire (voir [Backtesting et ses pièges](/analyse-technique/backtesting)) |
| **Dénombrer les échecs** | compter les figures qui n'ont pas marché, pas seulement les réussites |
| **Test à l'aveugle** | demander à quelqu'un de tracer ses figures sans connaître la suite |
| **Comparaison au hasard** | comparer le taux de réussite à celui d'un signal tiré au hasard |
| **Réduire le vocabulaire** | peu de figures, bien définies |

### Ce que disent les recherches

Les travaux de reconnaissance de figures par algorithme, comme ceux de Lo, Mamaysky et Wang (2000), ont précisément cherché à contourner la subjectivité en définissant les figures mathématiquement : ils trouvent de l'information statistique dans certaines, mais sans prouver une rentabilité exploitable après coûts.

## 5. Exemples réels 🌍

- **Les galeries de figures** sur les sites de formation présentent des exemples impeccables, rarement les cas ratés.
- **Les prévisions techniques** de fin d'année sont souvent rédigées avec des lignes tracées sur mesure.
- **Les cryptoactifs** sont un terrain de jeu pour ce biais : de nombreux « analystes » voient des figures sur des séries très bruitées.

## 6. Passer à la pratique 🛠️

1. **Avant de trader une figure, écris sa définition** en critères mesurables.
2. **Fais l'expérience de la pièce** : génère 10 graphiques aléatoires et cherche-y des figures.
3. **Garde un journal des figures repérées** et de leur issue (voir [Journal de trading](/analyse-technique/journal-de-trading)).
4. **Calcule ton taux de réussite sur au moins 50 cas.**
5. **Compare** avec un signal aléatoire de même fréquence.
6. **Reste humble** : si tu ne peux pas la définir objectivement, c'est probablement une impression.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Tracer des lignes après coup.**
- **Ne retenir que les figures qui ont fonctionné.**
- **Regarder de plus en plus de graphiques** jusqu'à en trouver un qui plaît.
- **Rejeter les statistiques** parce que « l'œil de l'expert voit ce que les chiffres ne voient pas ».

## 8. Niveau expert 🎓

- **Effets de multiplicité.** Plus on examine de graphiques ou de figures, plus la probabilité d'en trouver une « significative » par hasard augmente : il faut corriger pour le nombre de tests (voir [Backtesting et ses pièges](/analyse-technique/backtesting)).
- **Illusion de regroupement.** Le hasard produit des amas : des événements aléatoires apparaissent en grappes, ce qui nourrit l'impression d'ordre (Gilovich, Vallone et Tversky, 1985, sur « la main chaude » au basket).
- **Limites de la critique.** L'existence du biais ne prouve pas que toutes les figures sont du bruit : elle impose seulement de les valider objectivement.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Le hasard produit des figures : sois sceptique.
- Définis chaque figure de manière objective et teste-la.
- Compte les échecs autant que les réussites.
- Compare toujours à un résultat aléatoire.

## Conclusion 🏁

Voir des formes est une qualité humaine, qui devient un défaut quand on prétend en tirer de l'argent sans la vérifier. Savoir que le hasard dessine de belles têtes-épaules est la meilleure vaccination contre l'illusion : elle ne t'interdit pas l'analyse technique, elle t'oblige à la faire sérieusement.

À toi de jouer : lance une pièce 250 fois, trace la courbe cumulative (+1 pour pile, −1 pour face) et cherche-y une figure. En trouves-tu une ?

## Sources 📚

- Maurice Kendall, « The Analysis of Economic Time-Series », *Journal of the Royal Statistical Society*, 1953.
- Harry Roberts, « Stock-Market "Patterns" and Financial Analysis: Methodological Suggestions », *Journal of Finance*, 1959.
- Andrew Lo, Harry Mamaysky et Jiang Wang, « Foundations of Technical Analysis », *Journal of Finance*, 2000.
- Thomas Gilovich, Robert Vallone et Amos Tversky, « The Hot Hand in Basketball », *Cognitive Psychology*, 1985.
