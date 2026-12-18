---
titre: "Lire l'action des prix (price action)"
emoji: "🕵️"
anglais: "price action trading"
sousBranche: tendances-et-structure
ordre: 7
nature: methode
niveau: intermediaire
essentiel: false
resume: "Analyser directement les bougies, les sommets, les creux et les niveaux, sans empiler d'indicateurs. On cherche à lire le rapport de forces entre acheteurs et vendeurs dans la forme et la séquence des bougies."
prerequis: ["structure-de-marche", "chandeliers"]
lies: ["structure-de-marche", "chandeliers", "supports-resistances", "tendance", "volume", "fausses-cassures", "biais-des-figures", "sur-optimisation", "pullbacks"]
statut: redige
---

Imagine un arbitre qui juge un combat de boxe sans tableau de scores, uniquement en regardant les coups. Il observe qui avance, qui recule, qui encaisse, qui domine. L'**action des prix** est cette lecture directe : au lieu de chercher le sens dans des formules, on le cherche dans ce que font les prix eux-mêmes.

## 1. C'est quoi ? 🧩

La **lecture de l'action des prix** (*price action*) est une approche de l'analyse technique qui consiste à **prendre des décisions d'après les prix bruts** (bougies, sommets, creux, niveaux, volumes éventuellement), **avec peu ou pas d'indicateurs**.

Éléments observés :

- **la forme des bougies** (corps, mèches) et leur **taille** ;
- **la séquence** de plusieurs bougies ;
- **la structure** (sommets et creux) ;
- **les niveaux** (supports, résistances) et **leur réaction** ;
- **le contexte** (tendance, échelle supérieure).

> **En langage de pro :** *price action*, *naked chart*, *rejection*, *engulfing*, *inside bar*, *pin bar*, *momentum bar*, *climax*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elle simplifie le graphique** et évite l'empilement d'indicateurs (voir [Empiler et sur-optimiser les indicateurs](/analyse-technique/sur-optimisation)).
- **Elle développe la compréhension du marché** : on voit ce qui se passe, pas ce qu'un indicateur en dit après coup.
- **Elle s'applique à tous les marchés et échelles.**
- **Mais elle est subjective** : chaque lecteur peut voir autre chose.

## 4. Comment ça marche ⚙️

### Quelques lectures de bougies courantes

| Observation | Lecture usuelle (non garantie) |
|---|---|
| **Longue mèche basse** (rejet) près d'un support | des vendeurs ont poussé le prix, des acheteurs l'ont ramené : tentative de baisse refusée |
| **Longue mèche haute** près d'une résistance | tentative de hausse refusée |
| **Grande bougie à corps long, mèches courtes** | domination d'un camp sur la période |
| **Petite bougie après une grande** (*inside bar*) | pause, compression avant une décision |
| **Bougie englobante** (*engulfing*) | une bougie dont le corps englobe le précédent : possible renversement |
| **Plusieurs petites bougies serrées** | hésitation, préparation d'un mouvement |

Pour le détail de quelques figures de bougies, voir [Figures en chandeliers japonais](/analyse-technique/chandeliers).

### Un exemple de lecture

Une action en tendance haussière hebdomadaire se replie vers un support à 100. Sur le graphique journalier :

1. Une bougie baissière à corps long amène le prix à 98.
2. La bougie suivante ouvre à 98, descend à 96, puis **clôture à 101**, avec une longue mèche basse : rejet du plus bas.
3. Le jour suivant, le prix clôture à 103, au-dessus du plus haut de la bougie de rejet.

Lecture : les vendeurs ont tenté de casser le support, n'y sont pas parvenus, et les acheteurs ont repris la main. Entrée à 103, stop à 95,5 (sous le plus bas de la mèche), objectif 120 : ratio (120 − 103) ÷ (103 − 95,5) = 17 ÷ 7,5 ≈ **2,3**.

### Atouts

- **Peu de réglages** à optimiser.
- **Lisibilité** : le même graphique est compris de la même façon par beaucoup d'acteurs.
- **Adaptable** : la lecture reste valable quand les conditions changent.

### Limites

- **Subjectivité** : l'œil voit des formes qui n'existent pas toujours (voir [Voir des figures partout](/analyse-technique/biais-des-figures)).
- **Biais rétrospectif** : tout paraît évident après coup (voir [Biais rétrospectif](/finance-comportementale/biais-retrospectif)).
- **Peu de preuves statistiques** pour de nombreux schémas isolés : leurs rendements, une fois testés avec frais, sont souvent faibles [à vérifier à la source : Marshall, Young et Rose, 2006 sur les chandeliers japonais].

## 5. Exemples réels 🌍

- **Les traders de futures et d'indices** utilisent souvent des graphiques « nus », avec seulement des niveaux et parfois une moyenne mobile.
- **Les formateurs** comme Al Brooks ou Bob Volman ont popularisé cette approche, avec des analyses très détaillées de séquences de bougies.
- **Les professionnels** combinent souvent price action, volume et contexte de marché.

## 6. Passer à la pratique 🛠️

1. **Commence par le contexte** : tendance de l'échelle supérieure, niveaux clés.
2. **Cherche une réaction à un niveau**, pas une bougie isolée dans le vide.
3. **Définis des critères précis de signal** (par exemple, mèche supérieure à 60 % de la bougie, à moins de 0,5 ATR d'un support).
4. **Teste ces critères** sur au moins 100 cas (voir [Backtesting et ses pièges](/analyse-technique/backtesting)).
5. **Fixe stop et objectif avant d'agir** (voir [Entrée, stop et objectif](/analyse-technique/entree-stop-objectif)).
6. **Tiens un journal** avec une capture de chaque lecture, pour confronter la lecture au résultat.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Voir un signal dans chaque bougie.**
- **Isoler une figure de son contexte.**
- **Ne pas définir de règles précises**, donc ne rien pouvoir tester.
- **Se croire « intuitif »** et ne pas mesurer ses résultats.

## 8. Niveau expert 🎓

- **Évaluations académiques.** Les études sur les figures de chandeliers japonais sur plusieurs marchés trouvent en général peu de rentabilité exploitable après coûts (Marshall, Young et Rose, 2006 ; Duvinage et coll., 2013) [à vérifier à la source].
- **Microstructure.** Une lecture par la microstructure (carnet d'ordres, flux d'ordres) ajoute des informations que les bougies ne contiennent pas.
- **Intelligence artificielle.** Des modèles d'apprentissage cherchent des schémas dans les séries de prix ; leur utilisation exige les mêmes précautions que tout backtest.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Contexte d'abord, bougie ensuite.
- Définis tes signaux avec des critères précis, testables.
- Moins d'indicateurs, plus de lecture, mais mesurée.
- Fais confiance aux chiffres de ton journal, pas à ton impression.

## Conclusion 🏁

Lire l'action des prix, c'est apprendre à regarder le marché sans intermédiaire. C'est un exercice formateur, à condition d'y ajouter la discipline qui manque souvent aux approches intuitives : règles précises, tests, journal. Une lecture sans mesure reste une opinion.

À toi de jouer : choisis trois bougies de rejet près d'un support sur un graphique, et regarde ce que le prix a fait dans les cinq séances suivantes.

## Sources 📚

- Al Brooks, *Reading Price Charts Bar by Bar* (2009).
- Bob Volman, *Understanding Price Action* (2011).
- Ben Marshall, Martin Young et Chris Rose, « Candlestick Technical Trading Strategies: Can They Create Value for Investors? », *Journal of Banking and Finance*, 2006.
- Steve Nison, *Japanese Candlestick Charting Techniques* (2ᵉ édition, 2001).
