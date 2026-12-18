---
titre: "La parité de risque"
emoji: "🍕"
anglais: "risk parity"
sousBranche: theories
ordre: 6
nature: theorie
niveau: expert
essentiel: false
resume: "Répartir le risque, et non l'argent, à parts égales entre les classes d'actifs. Un portefeuille 60/40 tire environ 90 % de son risque des actions ; la parité de risque cherche un vrai équilibre, souvent avec un peu de levier."
prerequis: ["allocation-strategique", "markowitz", "levier-et-marge"]
lies: ["allocation-strategique", "markowitz", "diversification", "correlation-actions-obligations", "correlations-de-crise", "levier-et-marge", "allocation-par-regime", "retour-de-l-inflation"]
statut: redige
---

Imagine une balançoire à bascule avec, d'un côté, un adulte, et de l'autre, un enfant. Si tu les places à la même distance du centre, l'adulte écrase tout. Pour équilibrer, il faut rapprocher l'adulte du centre et éloigner l'enfant. La **parité de risque** fait la même chose dans un portefeuille : elle équilibre les poids selon le **risque** de chaque actif, pas selon le montant investi.

## 1. C'est quoi ? 🧩

La **parité de risque** est une méthode d'allocation qui cherche à ce que **chaque classe d'actifs contribue autant au risque total du portefeuille**.

Comme les actions sont beaucoup plus volatiles que les obligations, cela conduit à mettre **moins d'argent en actions et plus en obligations** que dans un portefeuille classique, puis souvent à ajouter un peu de **levier** pour atteindre le rendement visé.

> **En langage de pro :** *risk parity*, *risk contribution*, *equal risk contribution (ERC)*, *inverse volatility weighting*, *All Weather*, *volatility targeting*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Un portefeuille « équilibré » en euros est très déséquilibré en risque** : son destin dépend presque uniquement des actions.
- **Elle diversifie vraiment les sources de risque** : croissance, inflation, taux.
- **Elle a inspiré certains des plus grands fonds du monde** et influencé la gestion institutionnelle.

## 4. Comment ça marche ⚙️

### Le déséquilibre du 60/40

Actions : volatilité 16 %. Obligations : volatilité 6 %. Corrélation : 0,2.

Dans un portefeuille 60 % actions et 40 % obligations, les actions représentent environ **90 % du risque total** (et environ 94 % si la corrélation était nulle). La « diversification » 60/40 est donc surtout un pari sur les actions.

### La version simple : pondérer par l'inverse de la volatilité

On donne à chaque actif un poids proportionnel à **1 ÷ sa volatilité** :

- actions : 1 ÷ 16 ; obligations : 1 ÷ 6 ;
- soit environ **27 % d'actions et 73 % d'obligations**.

Chaque poche contribue alors pour **moitié** au risque. Mais la volatilité totale n'est que d'environ 6,8 % (avec une corrélation de 0,2). Pour viser 10 % de volatilité, comme un 60/40, il faut un **levier d'environ 1,5** : on investit environ 150 € pour 100 € de capital, souvent via des contrats à terme (voir [Levier et appels de marge](/risque-et-portefeuille/levier-et-marge)).

### Au-delà de deux actifs

Les portefeuilles de parité de risque combinent souvent actions, obligations d'État, obligations indexées sur l'inflation, matières premières et or, pour couvrir les grands régimes économiques : croissance forte ou faible, inflation forte ou faible (voir [L'allocation par régime](/risque-et-portefeuille/allocation-par-regime)).

## 5. Exemples réels 🌍

- **All Weather (Bridgewater).** Ce fonds lancé en 1996 est l'exemple le plus connu de portefeuille conçu pour se comporter correctement dans tous les régimes économiques.
- **2008.** Les stratégies de parité de risque ont en général moins souffert que les portefeuilles riches en actions, grâce à la hausse des obligations d'État.
- **2022.** Elles ont au contraire souffert : obligations et actions ont baissé ensemble avec le retour de l'inflation, et le levier sur les obligations a amplifié les pertes (voir [Le retour de l'inflation](/histoire-et-cadre/retour-de-l-inflation)) [à vérifier à la source].

## 6. Passer à la pratique 🛠️

1. **Calcule la contribution de chaque poche au risque** de ton portefeuille : tu découvriras souvent que les actions dominent.
2. **Retiens l'idée sans forcément le levier** : diversifier les sources de risque (actions, obligations de qualité, actifs liés à l'inflation) a du sens pour tous.
3. **Pour un particulier, le levier est rarement adapté** : la parité de risque complète est surtout une stratégie institutionnelle.
4. **Si tu choisis un fonds de ce type**, comprends son comportement quand les actions et les obligations baissent ensemble.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Croire que « parité de risque » veut dire « sans risque ».**
- **Ignorer le risque de taux** : avec beaucoup d'obligations et du levier, une hausse rapide des taux fait mal.
- **Se fier aux volatilités et corrélations passées**, qui changent selon les régimes (voir [La corrélation entre actions et obligations](/marches-et-instruments/correlation-actions-obligations)).
- **Sous-estimer le coût et le risque du levier.**

## 8. Niveau expert 🎓

- **La contribution au risque.** La contribution d'un actif au risque = son poids × sa contribution marginale à la volatilité. Le portefeuille « à contributions égales » (*equal risk contribution*), étudié par Maillard, Roncalli et Teïletche (2010), généralise la pondération inverse à la volatilité en tenant compte des corrélations.
- **Pourquoi cela a marché historiquement.** Asness, Frazzini et Pedersen (2012) relient le succès de la parité de risque à l'« aversion au levier » : les actifs peu risqués offriraient un meilleur rendement par unité de risque, car beaucoup d'investisseurs ne peuvent ou ne veulent pas emprunter.
- **Le ciblage de volatilité** et la parité de risque peuvent amplifier les ventes en période de stress : quand la volatilité monte, ces stratégies réduisent mécaniquement leur exposition.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Un 60/40 tire environ 90 % de son risque des actions.
- La parité de risque égalise les contributions au risque, pas les montants.
- Elle demande souvent du levier pour viser un rendement suffisant.
- Elle souffre quand actions et obligations baissent ensemble.

## Conclusion 🏁

La parité de risque a posé une question dérangeante : nos portefeuilles « équilibrés » le sont-ils vraiment ? Même sans adopter la stratégie complète et son levier, cette façon de regarder le risque plutôt que les montants change la façon de construire un portefeuille.

À toi de jouer : estime, avec les volatilités de tes poches, quelle part du risque de ton portefeuille vient des actions.

## Sources 📚

- Edward Qian, « Risk Parity Portfolios », PanAgora Asset Management, 2005.
- Sébastien Maillard, Thierry Roncalli et Jérôme Teïletche, « The Properties of Equally Weighted Risk Contribution Portfolios », *Journal of Portfolio Management*, 2010.
- Clifford Asness, Andrea Frazzini et Lasse Heje Pedersen, « Leverage Aversion and Risk Parity », *Financial Analysts Journal*, 2012.
- Bridgewater Associates, « The All Weather Story » (document de présentation).
