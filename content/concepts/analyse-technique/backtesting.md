---
titre: "Backtesting et ses pièges"
emoji: "🔬"
anglais: "backtesting and its pitfalls"
sousBranche: pratique-du-trading
ordre: 6
nature: methode
niveau: expert
essentiel: true
resume: "Tester une règle sur des données passées pour voir si elle aurait fonctionné. Indispensable, mais piégeux : sur-ajustement, biais d'anticipation, frais oubliés… Un beau backtest prouve peu, un mauvais backtest prouve beaucoup."
prerequis: ["esperance-strategie"]
lies: ["esperance-strategie", "sur-optimisation", "plan-de-trading", "moyennes-mobiles", "biais-du-survivant", "sharpe", "multifacteurs", "biais-des-figures", "principes-analyse-technique"]
statut: redige
---

Imagine un candidat qui prépare un examen en apprenant par cœur les réponses du sujet de l'année dernière. Il obtient 20/20 sur ce sujet… et 8/20 le jour de l'examen, car les questions ont changé. Un backtest mal conçu fait exactement cela : il trouve la règle qui a parfaitement « résolu » le passé, sans rien dire de l'avenir.

## 1. C'est quoi ? 🧩

Le **backtesting** consiste à **appliquer une règle de trading à des données historiques** pour mesurer ce qu'elle aurait rapporté : rendement, espérance, pertes maximales, nombre de trades.

C'est l'équivalent d'un test de laboratoire : utile pour **éliminer** les mauvaises idées, dangereux pour **valider** les bonnes.

> **En langage de pro :** *backtest*, *in-sample / out-of-sample*, *walk-forward*, *overfitting*, *data snooping*, *look-ahead bias*, *survivorship bias*, *slippage*, *paper trading*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Il est le premier filtre avant de risquer de l'argent** : une règle qui n'a jamais marché sur l'historique a peu de chances de marcher demain.
- **Il donne des ordres de grandeur** : pertes maximales, séries de pertes, fréquence des trades.
- **Il est facile à tromper**, et chacun a intérêt à voir ses idées confirmées (voir [Biais de confirmation](/finance-comportementale/biais-de-confirmation)).

## 4. Comment ça marche ⚙️

### Les étapes d'un test honnête

1. **Formuler la règle à l'avance**, avec une logique économique ou comportementale.
2. **Obtenir des données propres** : ajustées des dividendes et divisions, incluant les titres disparus.
3. **Séparer les données** : une partie pour construire (*in-sample*), une partie **jamais regardée** pour vérifier (*out-of-sample*).
4. **Inclure les frais, les écarts achat-vente et le glissement.**
5. **Mesurer** : espérance, facteur de profit, drawdown maximal, nombre de trades (voir [Espérance d'une stratégie](/analyse-technique/esperance-strategie)).
6. **Tester la robustesse** : petites variations des paramètres, autres marchés, autres périodes.
7. **Passer en simulation, puis en petite taille réelle**, avant de monter en puissance.

### Les pièges

| Piège | Description |
|---|---|
| **Sur-ajustement (*overfitting*)** | la règle épouse le bruit du passé plutôt qu'une régularité durable |
| **Data snooping** | on teste beaucoup de règles et on garde la meilleure |
| **Biais d'anticipation (*look-ahead*)** | on utilise une information qui n'était pas disponible à l'époque (clôture du jour pour décider à l'ouverture, bénéfices publiés plus tard) |
| **Biais du survivant** | on teste seulement sur les titres qui existent encore (voir [Biais du survivant](/finance-comportementale/biais-du-survivant)) |
| **Coûts ignorés** | frais, glissement, impact sur le marché, impôts |
| **Liquidité irréaliste** | on suppose pouvoir acheter ou vendre en grande quantité au prix affiché |
| **Petit échantillon** | trop peu de trades pour conclure |
| **Changement de régime** | le marché testé ne ressemble plus à celui d'aujourd'hui |

### Pourquoi les tests multiples sont dangereux

Si tu testes plusieurs règles **sans aucun avantage réel** et que tu retiens celle qui paraît significative à 5 %, la probabilité d'en trouver au moins une « fausse » est :

| Nombre de règles testées | Probabilité d'au moins un faux positif |
|---|---|
| 1 | 5 % |
| 5 | 23 % |
| 20 | 64 % |
| 100 | 99 % |

Autre illustration : en simulant des stratégies **sans aucun avantage** (rendements purement aléatoires) sur cinq ans, le meilleur ratio de Sharpe parmi 10 stratégies est d'environ 0,7 ; parmi 100, d'environ 1,1 ; parmi 1 000, d'environ 1,4. Un « beau Sharpe » parmi beaucoup d'essais est donc attendu **même sans talent** (voir [Le ratio de Sharpe](/risque-et-portefeuille/sharpe)).

### Les remèdes

- **Peu de paramètres** : chaque réglage ajouté augmente le risque de sur-ajustement.
- **Test hors échantillon**, **validation croisée**, **walk-forward** (on recalibre périodiquement et on teste sur la période suivante).
- **Plateau plutôt que pic** : une bonne règle marche pour une plage de valeurs proches, pas pour une seule.
- **Corrections statistiques** : *White's Reality Check* (White, 2000), ratio de Sharpe « dégonflé » (Bailey et López de Prado, 2014), seuils de significativité plus exigeants pour les facteurs (Harvey, Liu et Zhu, 2016).

## 5. Exemples réels 🌍

- **Le « zoo » des facteurs.** Harvey, Liu et Zhu (2016) ont recensé plus de 300 facteurs publiés pour expliquer les rendements des actions et argumenté que beaucoup sont vraisemblablement faux positifs (voir [Les modèles multifactoriels](/risque-et-portefeuille/multifacteurs)).
- **La baisse après publication.** McLean et Pontiff (2016) ont constaté que les rendements de nombreuses anomalies baissent nettement après leur publication [à vérifier à la source].
- **Les systèmes vendus aux particuliers** affichent souvent des backtests spectaculaires, rarement reproduits en réel.

## 6. Passer à la pratique 🛠️

1. **Écris l'hypothèse avant de tester** : pourquoi cette règle devrait-elle fonctionner ?
2. **Réserve des données que tu ne regardes jamais** avant le test final.
3. **Compte tous les tests que tu fais**, pas seulement le dernier.
4. **Inclus des frais prudents** : mieux vaut les surestimer.
5. **Compare à une règle simple** (acheter et conserver) et vérifie ce que ton système apporte réellement.
6. **Passe en simulation puis en petite taille** : le réel est toujours plus dur que le test.
7. **Fais confiance aux mauvais résultats** : un backtest décevant est une information fiable.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Optimiser jusqu'à obtenir une belle courbe.**
- **Tester seulement la période qui a inspiré l'idée.**
- **Ignorer frais et glissement.**
- **Ne pas tester sur d'autres marchés ou périodes.**
- **Confondre backtest et preuve.**

## 8. Niveau expert 🎓

- **Probabilité de sur-ajustement du backtest.** Bailey, Borwein, López de Prado et Zhu (2014) proposent des méthodes pour estimer la probabilité qu'un backtest soit sur-ajusté en fonction du nombre d'essais.
- **Données synthétiques et ré-échantillonnage.** Le *bootstrap*, la simulation de Monte-Carlo et les données simulées permettent d'évaluer la sensibilité d'une stratégie à des variations de l'ordre des rendements.
- **Les coûts d'impact** sur les grosses tailles suivent souvent une loi en racine carrée du volume échangé, ce qui limite la capacité d'une stratégie.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Formule l'hypothèse avant de tester.
- Garde des données hors échantillon, jamais regardées.
- Compte tous tes tests, frais prudents.
- Un backtest ne prouve rien : il élimine les mauvaises idées.

## Conclusion 🏁

Le backtest est un outil d'humilité : il sert d'abord à découvrir que beaucoup d'idées séduisantes ne marchent pas. Utilisé avec rigueur, il évite des pertes réelles ; utilisé pour se rassurer, il fabrique des illusions coûteuses. La règle d'or est de se méfier d'autant plus d'un résultat qu'il est beau.

À toi de jouer : prends une règle simple (par exemple moyenne mobile 50/200) et teste-la sur une période, puis sur une autre période que tu n'avais pas regardée. Les résultats sont-ils proches ?

## Sources 📚

- Halbert White, « A Reality Check for Data Snooping », *Econometrica*, 2000.
- David Bailey, Jonathan Borwein, Marcos López de Prado et Qiji Zhu, « Pseudo-Mathematics and Financial Charlatanism », *Notices of the AMS*, 2014.
- Campbell Harvey, Yan Liu et Heqing Zhu, « … and the Cross-Section of Expected Returns », *Review of Financial Studies*, 2016.
- R. David McLean et Jeffrey Pontiff, « Does Academic Research Destroy Stock Return Predictability? », *Journal of Finance*, 2016.
- Marcos López de Prado, *Advances in Financial Machine Learning* (2018).
- David Aronson, *Evidence-Based Technical Analysis* (2007).
