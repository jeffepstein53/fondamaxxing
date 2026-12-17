---
titre: "Théorie des jeux"
emoji: "♟️"
anglais: "game theory"
sousBranche: structures-de-marche
ordre: 7
nature: theorie
niveau: expert
essentiel: true
resume: "L'étude des décisions quand le résultat de chacun dépend aussi des choix des autres : cartels, guerres de prix, guerres commerciales, paniques bancaires."
prerequis: ["oligopole-et-cartels", "pensee-probabiliste", "incitations"]
lies: ["oligopole-et-cartels", "opep", "guerres-commerciales", "ruee-bancaire", "dilemme-de-securite", "concours-de-beaute", "forward-guidance"]
statut: redige
---

Imagine deux stations-service face à face sur la même route. Si les deux gardent des prix élevés, elles gagnent bien leur vie. Si l'une baisse ses prix, elle vole tous les clients de l'autre… qui baisse à son tour. Résultat : les deux finissent avec des prix bas et des profits faibles. Chacune a fait le choix qui semblait le meilleur **pour elle**, et les deux y ont perdu. Bienvenue dans la **théorie des jeux** : l'étude des décisions quand ton résultat dépend aussi de ce que font les autres.

## 1. C'est quoi ? 🧩

La théorie des jeux étudie les **situations stratégiques** : plusieurs acteurs (les « joueurs ») prennent des décisions, et le résultat de chacun dépend des choix de tous.

Un « jeu » se décrit avec quatre éléments :

- **Les joueurs** : entreprises, États, banques centrales, investisseurs…
- **Leurs stratégies** : ce que chacun peut faire.
- **Leurs gains** : ce que chacun obtient selon la combinaison des choix.
- **L'information** : ce que chacun sait des autres, et l'ordre dans lequel on joue.

-> Le résultat d'un jeu n'est pas forcément le meilleur pour le groupe : des choix individuellement raisonnables peuvent produire un résultat collectivement mauvais.

> **En langage de pro :** *game theory*. Un **équilibre de Nash** est une situation où aucun joueur n'a intérêt à changer seul de stratégie, compte tenu de ce que font les autres.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

La théorie des jeux éclaire une grande partie de ce qui fait bouger les marchés :

- **Les cartels** : pourquoi les membres d'un cartel sont tentés de tricher sur les quotas, et pourquoi les accords sont fragiles (voir [OPEP+](/matieres-premieres/opep)).
- **Les guerres commerciales** : pourquoi un droit de douane appelle des représailles (voir [Guerres commerciales](/geopolitique/guerres-commerciales)).
- **Les paniques bancaires** : pourquoi une banque saine peut s'effondrer si chacun craint que les autres retirent leur argent (voir [Ruée bancaire](/monnaie-et-taux/ruee-bancaire)).
- **Les banques centrales** : pourquoi leur crédibilité et leurs annonces comptent autant que leurs décisions (voir [Guidage des anticipations](/monnaie-et-taux/forward-guidance)).
- **La géopolitique** : dissuasion, escalade, négociations (voir [Dilemme de sécurité](/geopolitique/dilemme-de-securite)).

## 4. Comment ça marche ⚙️

### Le dilemme du prisonnier

C'est le jeu le plus célèbre. Reprenons nos deux stations-service, avec leurs profits mensuels (en milliers d'euros) :

| | B garde un prix haut | B baisse son prix |
|---|---|---|
| **A garde un prix haut** | A : 10 · B : 10 | A : 2 · B : 14 |
| **A baisse son prix** | A : 14 · B : 2 | A : 5 · B : 5 |

- Si B garde un prix haut, A gagne plus en baissant (14 au lieu de 10).
- Si B baisse, A gagne aussi plus en baissant (5 au lieu de 2).
- Donc A a toujours intérêt à baisser. B raisonne pareil.

-> Résultat : les deux baissent et gagnent 5 chacune, alors qu'elles auraient gagné 10 chacune en restant hautes. C'est l'équilibre de Nash de ce jeu, et il est mauvais pour les deux.

### Les jeux répétés

Si le jeu se répète tous les jours pendant des années, tout change : celui qui triche aujourd'hui sera puni demain. La coopération devient possible, par exemple avec la stratégie « je coopère tant que tu coopères, je riposte si tu triches ». C'est ce qui permet à certains accords de tenir… un temps.

### Les jeux de coordination

Parfois, le problème n'est pas de tricher, mais de **se coordonner**. Si chaque déposant pense que les autres vont retirer leur argent, il a intérêt à le retirer en premier, même si la banque est saine. Deux équilibres existent alors : tout le monde reste calme, ou tout le monde panique. Une rumeur peut faire basculer de l'un à l'autre.

## 5. Exemples réels 🌍

- **L'OPEP+ et les quotas** : chaque pays producteur a intérêt à ce que tous limitent la production (prix élevés)… mais chacun est tenté de produire un peu plus que son quota pour profiter des prix. Les désaccords entre membres ont plusieurs fois mené à des guerres de prix, comme celle de mars 2020 entre l'Arabie saoudite et la Russie, juste avant l'effondrement des cours du pétrole [à vérifier à la source].
- **Les guerres commerciales** : quand un pays impose des droits de douane, ses partenaires répondent souvent par des mesures similaires. Chacun cherche à protéger ses intérêts, et l'escalade peut nuire à tous.
- **Les paniques bancaires** : en mars 2023, la banque américaine Silicon Valley Bank a subi des retraits massifs en très peu de temps, accélérés par la circulation rapide de l'information entre déposants (voir [Faillites bancaires régionales américaines (2023)](/histoire-et-cadre/banques-regionales-2023)).

## 6. Passer à la pratique 🛠️

Pour analyser une situation stratégique (négociation, guerre de prix, sanctions, décision de banque centrale) :

1. **Qui sont les joueurs ?**
2. **Que peut faire chacun ?**
3. **Que gagne ou perd chacun** selon les combinaisons de choix ?
4. **Le jeu est-il ponctuel ou répété ?** Les acteurs se reverront-ils ?
5. **Qui sait quoi ?** Les intentions sont-elles connues ?
6. **Existe-t-il plusieurs équilibres ?** Qu'est-ce qui pourrait faire basculer de l'un à l'autre (rumeur, annonce, crise) ?
7. **Une promesse ou une menace est-elle crédible ?** Le joueur aurait-il vraiment intérêt à la mettre à exécution le moment venu ?

## 7. Les erreurs classiques ⚠️

- **Analyser une décision comme si les autres ne réagissaient pas.**
- **Supposer que tout le monde coopérera** parce que c'est l'intérêt collectif.
- **Prendre une menace au sérieux sans vérifier sa crédibilité.**
- **Oublier les jeux répétés** : la réputation change complètement les stratégies.
- **Croire que les joueurs sont parfaitement rationnels** : les émotions, l'honneur et la politique intérieure comptent aussi.

## 8. Niveau expert 🎓

- **Les fondateurs.** John von Neumann et Oskar Morgenstern publient en 1944 *Theory of Games and Economic Behavior*. John Nash formalise l'équilibre qui porte son nom au début des années 1950. Le prix d'économie en mémoire d'Alfred Nobel est attribué en 1994 à Nash, John Harsanyi et Reinhard Selten, puis en 2005 à Robert Aumann et Thomas Schelling.
- **Les points focaux.** Dans *The Strategy of Conflict* (1960), Thomas Schelling montre que, face à plusieurs équilibres possibles, les gens se coordonnent souvent sur une solution qui « saute aux yeux ». Les annonces des banques centrales jouent souvent ce rôle pour les marchés.
- **Les paniques bancaires.** Le modèle de Douglas Diamond et Philip Dybvig (1983) montre qu'une banque saine peut faire face à une panique auto-réalisatrice, et justifie la garantie des dépôts. Diamond et Dybvig ont reçu le prix Nobel d'économie en 2022, avec Ben Bernanke.
- **L'engagement crédible.** Parfois, se lier les mains renforce sa position : une banque centrale indépendante est plus crédible contre l'inflation qu'un gouvernement soumis à des échéances électorales (voir [Indépendance des banques centrales](/monnaie-et-taux/independance)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Joueurs, stratégies, gains, information : décris toujours les quatre.
- L'intérêt individuel peut produire un résultat collectif mauvais.
- Les jeux répétés rendent la coopération possible, mais fragile.
- Teste la crédibilité de chaque promesse et de chaque menace.

## Conclusion 🏁

La théorie des jeux, c'est l'art de penser à ce que pensent les autres. Elle explique pourquoi les cartels se fissurent, pourquoi les guerres commerciales s'emballent et pourquoi une simple rumeur peut faire tomber une banque. Pour un analyste, c'est l'outil qui transforme des « surprises » en dénouements logiques.

À toi de jouer : reprends une négociation ou un conflit commercial dans l'actualité et décris-le avec les 7 questions.

## Sources 📚

- John von Neumann et Oskar Morgenstern, *Theory of Games and Economic Behavior* (1944).
- John F. Nash, « Equilibrium Points in n-Person Games », *Proceedings of the National Academy of Sciences*, 1950.
- Thomas C. Schelling, *The Strategy of Conflict* (1960).
- D. Diamond et P. Dybvig, « Bank Runs, Deposit Insurance, and Liquidity », *Journal of Political Economy*, 1983.
- Fondation Nobel : prix d'économie 1994, 2005 et 2022.
