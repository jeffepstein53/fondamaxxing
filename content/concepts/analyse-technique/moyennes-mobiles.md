---
titre: "Moyennes mobiles"
emoji: "〰️"
anglais: "moving averages (SMA and EMA)"
sousBranche: indicateurs
ordre: 1
nature: indicateur
niveau: debutant
essentiel: true
resume: "La moyenne des derniers prix, recalculée à chaque période : elle lisse le bruit et révèle la tendance, au prix d'un retard. L'indicateur le plus simple et le plus utilisé de l'analyse technique."
prerequis: ["tendance"]
lies: ["tendance", "croisements", "macd", "bollinger", "allocation-tactique", "unites-de-temps", "fausses-cassures", "sur-optimisation", "backtesting"]
statut: redige
---

Imagine que tu veux savoir si l'été est plus chaud que d'habitude. Une journée de 35 °C ne prouve rien. Mais la température moyenne des 30 derniers jours, elle, lisse les écarts et te montre la tendance. Une **moyenne mobile** fait la même chose avec les prix : elle gomme les variations de tous les jours pour laisser voir la direction.

## 1. C'est quoi ? 🧩

Une **moyenne mobile** est **la moyenne des prix de clôture sur les N dernières périodes**, recalculée à chaque nouvelle période (d'où « mobile »).

Deux versions principales :

| Type | Calcul | Caractéristique |
|---|---|---|
| **Simple (SMA)** | moyenne arithmétique des N derniers prix | tous les prix pèsent autant |
| **Exponentielle (EMA)** | moyenne qui donne plus de poids aux prix récents (coefficient 2 ÷ (N + 1)) | réagit plus vite |

Durées courantes : **20** (court terme), **50** (moyen terme), **100** et **200 jours** (long terme). Pour des données hebdomadaires, on utilise aussi 10, 30 ou 40 semaines.

> **En langage de pro :** *SMA*, *EMA*, *moving average*, *lag*, *whipsaw*, *golden cross*, *death cross*, *dynamic support*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elle lisse le bruit** et rend la tendance visible.
- **Elle donne des signaux simples** : prix au-dessus ou en dessous de la moyenne, croisements de deux moyennes (voir [Croisements de moyennes mobiles](/analyse-technique/croisements)).
- **Elle sert de support ou de résistance dynamique**, que beaucoup de traders surveillent.
- **Elle est la brique de nombreux autres indicateurs** : MACD, bandes de Bollinger (voir [MACD](/analyse-technique/macd) et [Bandes de Bollinger](/analyse-technique/bollinger)).

## 4. Comment ça marche ⚙️

### Un exemple de calcul

Prix de clôture sur 10 jours : 100, 102, 101, 105, 107, 106, 108, 110, 109, 111.

**Moyenne mobile simple sur 5 jours** (à partir du 5ᵉ jour) :

| Jour | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|
| Clôture | 107 | 106 | 108 | 110 | 109 | 111 |
| **SMA 5** | 103,0 | 104,2 | 105,4 | 107,2 | 108,0 | 108,8 |

La série lissée monte régulièrement, alors que les prix bougent de façon irrégulière.

**EMA sur 5 jours** (coefficient 2 ÷ 6 ≈ 0,33, initialisée au premier prix) : environ 105,7 ; 107,1 ; 107,7 et 108,8 aux jours 7 à 10. Les valeurs sont proches de la SMA sur cet exemple, mais l'EMA réagit plus vite quand le prix change brusquement.

### Le retard

Une moyenne simple sur N jours a un retard moyen d'environ **(N − 1) ÷ 2 jours** : environ 25 jours pour une SMA 50 et environ 100 jours pour une SMA 200. Plus la moyenne est longue, plus elle est lisse et plus elle est lente à réagir.

### Comment l'utiliser

1. **Filtre de tendance** : prix au-dessus d'une SMA 200 en pente haussière = environnement favorable à la hausse ; en dessous = prudence.
2. **Croisements** : une moyenne courte qui passe au-dessus d'une longue (« croix dorée » avec les moyennes 50 et 200) est un signal haussier courant ; l'inverse est la « croix de la mort ».
3. **Support dynamique** : dans une tendance, le prix rebondit souvent sur la moyenne 20 ou 50.

### Le coût : les faux signaux

Dans un marché sans direction, le prix traverse la moyenne dans les deux sens (*whipsaws*) : beaucoup de petits signaux perdants. Le retard fait aussi manquer le début et la fin des mouvements.

## 5. Exemples réels 🌍

- **La SMA 200 jours** est largement surveillée ; les médias financiers signalent les passages de l'indice au-dessus ou en dessous.
- **Brock, Lakonishok et LeBaron (1992)** ont testé des règles de moyennes mobiles sur le Dow Jones de 1897 à 1986 et trouvé des rendements des signaux d'achat supérieurs à ceux des signaux de vente. Des études ultérieures sur d'autres périodes sont plus nuancées [à vérifier à la source].
- **Faber (2007)** a proposé une règle simple d'allocation : détenir une classe d'actifs seulement si son prix est au-dessus de sa moyenne mobile sur 10 mois ; elle a historiquement réduit les grandes baisses, au prix de rendements parfois plus faibles (voir [L'allocation tactique](/risque-et-portefeuille/allocation-tactique)).

## 6. Passer à la pratique 🛠️

1. **Choisis peu de moyennes** : par exemple 50 et 200 jours sur graphique journalier.
2. **Regarde la pente** autant que la position du prix.
3. **Compare plusieurs unités de temps** (voir [Unités de temps](/analyse-technique/unites-de-temps)).
4. **Ajoute un filtre** pour éviter les faux signaux : clôture au-delà de la moyenne pendant plusieurs jours, ou marge de quelques pourcents.
5. **Teste ta règle** avec frais inclus (voir [Backtesting et ses pièges](/analyse-technique/backtesting)).
6. **N'optimise pas la durée** à l'excès : 47 jours n'est pas meilleur que 50 en dehors des données testées.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Croire que la moyenne prédit** : elle décrit le passé avec retard.
- **Optimiser la durée** jusqu'à trouver celle qui marchait le mieux (voir [Empiler et sur-optimiser les indicateurs](/analyse-technique/sur-optimisation)).
- **Utiliser des moyennes dans un range** sans tenir compte des faux signaux.
- **Empiler dix moyennes** différentes.

## 8. Niveau expert 🎓

- **Filtres alternatifs.** Des moyennes adaptatives (Kaufman), des moyennes pondérées ou de Hull réduisent le retard au prix d'un lissage moindre.
- **Moyenne mobile et corrélation sérielle.** Une règle de moyenne mobile est essentiellement un filtre sur l'autocorrélation des rendements : elle gagne si les rendements sont positivement autocorrélés et perd s'ils revient à la moyenne.
- **Le lien avec le momentum.** Les règles de moyenne mobile et le momentum de série temporelle sont des cousines (voir [Force relative et momentum](/analyse-technique/force-relative)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Une moyenne mobile lisse, elle ne prédit pas.
- SMA 50 et 200 : repères de moyen et long terme.
- Plus elle est longue, plus elle est lente.
- Méfie-toi des faux signaux dans les marchés sans direction.

## Conclusion 🏁

La moyenne mobile est l'outil le plus simple de l'analyse technique, et pour cela l'un des plus honnêtes : elle ne prétend pas deviner, elle montre. Elle aide à rester du bon côté de la tendance et à se discipliner, à condition d'en accepter le retard et les faux signaux.

À toi de jouer : ajoute une moyenne à 50 jours et une à 200 jours sur le graphique d'un indice, et note depuis combien de temps le prix est au-dessus ou en dessous.

## Sources 📚

- William Brock, Josef Lakonishok et Blake LeBaron, « Simple Technical Trading Rules and the Stochastic Properties of Stock Returns », *Journal of Finance*, 1992.
- Mebane Faber, « A Quantitative Approach to Tactical Asset Allocation », *Journal of Wealth Management*, 2007.
- Perry Kaufman, *Trading Systems and Methods* (6ᵉ édition, 2019).
- John Murphy, *Technical Analysis of the Financial Markets* (1999).
