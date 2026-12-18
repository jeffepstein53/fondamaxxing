---
titre: "MACD"
emoji: "🌊"
anglais: "Moving Average Convergence Divergence (MACD)"
sousBranche: indicateurs
ordre: 4
nature: indicateur
niveau: intermediaire
essentiel: false
resume: "Un indicateur qui mesure l'écart entre deux moyennes mobiles exponentielles (12 et 26 jours) et le compare à sa propre moyenne (9 jours). Il montre la force et l'accélération d'une tendance, avec le même retard et les mêmes faux signaux que les moyennes mobiles."
prerequis: ["moyennes-mobiles"]
lies: ["moyennes-mobiles", "croisements", "rsi", "divergences", "stochastique", "tendance", "sur-optimisation", "force-relative"]
statut: redige
---

Imagine un automobiliste qui observe non seulement la vitesse de sa voiture, mais aussi son accélération : accélère-t-il de plus en plus, ou la vitesse commence-t-elle à baisser ? Le **MACD** fait cette lecture pour un prix : il compare une moyenne rapide à une moyenne lente et regarde si l'écart grandit ou se réduit.

## 1. C'est quoi ? 🧩

Le **MACD** (*Moving Average Convergence Divergence*, « convergence-divergence de moyennes mobiles ») a été créé par **Gerald Appel** à la fin des années 1970. Il se compose de trois éléments :

| Élément | Calcul |
|---|---|
| **Ligne MACD** | moyenne mobile exponentielle (EMA) à **12** périodes − EMA à **26** périodes |
| **Ligne de signal** | EMA à **9** périodes de la ligne MACD |
| **Histogramme** | ligne MACD − ligne de signal |

Les réglages 12-26-9 sont les réglages standards.

> **En langage de pro :** *MACD*, *signal line*, *histogram*, *zero line*, *centerline crossover*, *divergence*, *momentum*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Il est présent sur toutes les plateformes** et très utilisé.
- **Il combine tendance et momentum** : il suit la direction (position par rapport à zéro) et l'élan (écart avec le signal).
- **Il illustre la famille des oscillateurs dérivés des moyennes mobiles.**

## 4. Comment ça marche ⚙️

### Lecture

1. **Ligne MACD au-dessus de zéro** : l'EMA rapide est au-dessus de la lente, tendance haussière à court-moyen terme. En dessous : baissière.
2. **Croisement de la ligne MACD et de la ligne de signal** : signal d'achat quand le MACD passe au-dessus du signal, de vente quand il passe en dessous.
3. **Histogramme** : il grandit quand le momentum s'accélère, rétrécit quand il ralentit ; un histogramme qui diminue alors que le prix monte annonce parfois un essoufflement.
4. **Divergences** entre prix et MACD (voir [Divergences](/analyse-technique/divergences)).

### Un exemple chiffré

Sur une série illustrative de 30 clôtures qui monte régulièrement de 100 à 125, on obtient :

- EMA 12 ≈ 120 ; EMA 26 ≈ 115 ;
- **MACD ≈ + 4,8** (au-dessus de zéro : tendance haussière) ;
- **signal ≈ 4,4** ;
- **histogramme ≈ + 0,4** (MACD au-dessus du signal : élan encore positif).

Ces chiffres viennent d'un exemple fictif, pour illustrer le calcul.

### Ses limites

- **Retard** : il est construit sur des moyennes, donc il réagit après les mouvements.
- **Faux signaux** dans les marchés sans tendance, comme les croisements simples (voir [Croisements de moyennes mobiles](/analyse-technique/croisements)).
- **Non borné** : le MACD n'a pas de seuil « suracheté » ou « survendu » universel, car son niveau dépend du prix de l'actif.
- **Dépendance aux paramètres** : 12-26-9 est une convention, pas une loi.

### Ce que disent les recherches

Les études sur la profitabilité du MACD seul sont mitigées : des résultats positifs sur certains marchés et périodes, rarement robustes après coûts et corrections de sur-ajustement [à vérifier à la source : Park et Irwin, 2007 ; Chong et Ng, 2008].

## 5. Exemples réels 🌍

- **Les revues techniques** commentent les croisements du MACD hebdomadaire des grands indices.
- **Les stratégies de swing trading** utilisent souvent le MACD journalier comme confirmation d'une tendance.
- **Les traders de long terme** regardent plutôt le MACD mensuel pour repérer les grands changements de régime.

## 6. Passer à la pratique 🛠️

1. **Utilise-le comme complément**, pas comme signal unique.
2. **Regarde d'abord la position par rapport à zéro** pour le contexte de tendance.
3. **Utilise l'histogramme** pour repérer l'essoufflement du momentum.
4. **Garde 12-26-9** sauf raison solide.
5. **Évite les signaux dans les marchés sans direction.**
6. **Teste ta règle** sur plusieurs actifs, frais compris (voir [Backtesting et ses pièges](/analyse-technique/backtesting)).

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Prendre chaque croisement pour un signal.**
- **Ignorer le fait que le MACD retarde.**
- **Le combiner avec RSI et stochastique** en croyant avoir trois confirmations indépendantes (voir [Empiler et sur-optimiser les indicateurs](/analyse-technique/sur-optimisation)).
- **Comparer les niveaux de MACD** entre actifs de prix différents.

## 8. Niveau expert 🎓

- **Pourcentage de prix.** Une variante, le PPO (*Percentage Price Oscillator*), exprime l'écart en pourcentage du prix, ce qui permet de comparer des actifs.
- **Filtrage du signal.** Le MACD est un filtre passe-bande ; l'histogramme est approximativement la dérivée du MACD, d'où son rôle d'indicateur d'accélération.
- **Efficacité empirique.** La part d'information du MACD qui n'est pas déjà dans le prix et les moyennes mobiles est faible : il redit sous une autre forme ce que contiennent les moyennes.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- MACD = EMA 12 − EMA 26 ; signal = EMA 9 du MACD.
- Au-dessus de zéro : haussier ; l'histogramme mesure l'accélération.
- Il retarde et se trompe dans les marchés sans tendance.
- Ne l'empile pas avec des indicateurs qui disent la même chose.

## Conclusion 🏁

Le MACD est une manière élégante de mettre en forme les moyennes mobiles : il montre non seulement la direction, mais l'accélération. Il n'ajoute pas d'information nouvelle au prix, mais il peut aider à visualiser l'essoufflement d'une tendance, à condition de ne pas lui demander de prédire.

À toi de jouer : ouvre un graphique journalier avec MACD et repère les trois derniers changements de signe de l'histogramme. Que faisait le prix ensuite ?

## Sources 📚

- Gerald Appel, *Technical Analysis: Power Tools for Active Investors* (1999).
- Cheol-Ho Park et Scott Irwin, « What Do We Know About the Profitability of Technical Analysis? », *Journal of Economic Surveys*, 2007.
- Terence Chong et Wing-Kam Ng, « Technical Analysis and the London Stock Exchange: Testing the MACD and RSI Rules Using the FT30 », *Applied Economics Letters*, 2008.
- John Murphy, *Technical Analysis of the Financial Markets* (1999).
