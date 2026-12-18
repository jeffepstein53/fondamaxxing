---
titre: "Le critère de Kelly"
emoji: "🃏"
anglais: "Kelly criterion"
sousBranche: theories
ordre: 7
nature: theorie
niveau: expert
essentiel: false
resume: "La formule qui donne la mise maximisant la croissance du capital à long terme quand on dispose d'un avantage. Miser plus est toujours une erreur ; les professionnels misent souvent la moitié ou moins."
prerequis: ["risque-de-ruine", "taille-de-position"]
lies: ["risque-de-ruine", "taille-de-position", "regle-du-1-pourcent", "martingale", "levier-et-marge", "drawdown", "pensee-probabiliste"]
statut: redige
---

Imagine que tu as découvert une pièce de monnaie légèrement truquée en ta faveur. Combien miser à chaque lancer ? Trop peu, et ton avantage ne te rapporte presque rien. Trop, et une série de malchance te ruine. Entre les deux, il existe une mise idéale. En 1956, l'ingénieur John Kelly a trouvé la formule pour la calculer.

## 1. C'est quoi ? 🧩

Le **critère de Kelly** donne **la fraction de son capital à miser sur un pari favorable pour maximiser la croissance du capital à long terme**.

Pour un pari simple :

**fraction de Kelly = p − (1 − p) ÷ b**

- **p** : probabilité de gagner ;
- **b** : gain net par euro misé en cas de victoire (1 si l'on gagne autant qu'on mise).

Proposé par John L. Kelly Jr. en 1956 aux laboratoires Bell, puis rendu célèbre par le mathématicien Edward Thorp, qui l'a appliqué au blackjack puis aux marchés financiers.

> **En langage de pro :** *Kelly criterion*, *growth-optimal portfolio*, *geometric growth*, *fractional Kelly*, *half-Kelly*, *overbetting*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Il relie la taille de la mise à l'avantage réel** : pas d'avantage, pas de mise.
- **Il montre que miser trop est pire que miser trop peu** : au-delà de deux fois Kelly, la croissance devient nulle ou négative, même avec un avantage.
- **Il explique pourquoi les professionnels misent petit** (voir [La règle du 1 %](/risque-et-portefeuille/regle-du-1-pourcent)).

## 4. Comment ça marche ⚙️

### Quelques exemples

| Situation | Calcul | Fraction de Kelly |
|---|---|---|
| 55 % de réussite, gain = mise | 0,55 − 0,45 ÷ 1 | **10 %** |
| 60 % de réussite, gain = mise | 0,60 − 0,40 ÷ 1 | **20 %** |
| 40 % de réussite, gain = 2 fois la mise | 0,40 − 0,60 ÷ 2 | **10 %** |
| 50 % de réussite, gain = mise | 0,50 − 0,50 ÷ 1 | **0 %** : ne pas jouer |

### Ce qui se passe autour de la mise optimale

Avec 55 % de réussite et un gain égal à la mise, la croissance moyenne du capital par pari vaut environ :

| Mise | Croissance par pari |
|---|---|
| Moitié de Kelly (5 %) | environ 0,38 % |
| Kelly (10 %) | environ 0,50 % (le maximum) |
| Double Kelly (20 %) | légèrement **négative** |

Miser la moitié de Kelly conserve environ **75 % de la croissance**, avec beaucoup moins de secousses.

### Les secousses du plein Kelly

Même à la mise optimale, les baisses sont violentes. Dans le modèle théorique, un joueur au plein Kelly a environ **une chance sur deux** de voir son capital tomber un jour à la moitié de son niveau de départ. Avec la moitié de Kelly, cette probabilité tombe à environ **12,5 %** ; avec un quart, à moins de 1 %.

## 5. Exemples réels 🌍

- **Edward Thorp** a utilisé le critère de Kelly au blackjack, puis dans la gestion de son fonds, en misant souvent une fraction prudente de la mise théorique.
- **Les parieurs professionnels et les fonds quantitatifs** utilisent des versions fractionnaires de Kelly pour dimensionner leurs positions.
- **Le piège des marchés.** Appliqué aux actions avec une prime de risque de 5 % et une volatilité de 16 %, la version continue du critère (rendement excédentaire ÷ variance) donnerait environ **195 % d'actions**, soit un levier de près de 2. Ce résultat extrême montre surtout à quel point la formule est sensible à des estimations incertaines.

## 6. Passer à la pratique 🛠️

1. **N'utilise Kelly que si ton avantage est mesuré** sur un long historique (voir [Le backtesting](/analyse-technique/backtesting)).
2. **Mise une fraction de Kelly** : la moitié, le quart, voire moins, car ton avantage réel est incertain.
3. **Ne dépasse jamais Kelly** : c'est prendre plus de risque pour moins de croissance.
4. **Combine-le avec une limite fixe** de risque par opération (voir [La taille de position](/risque-et-portefeuille/taille-de-position)).

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Surestimer son avantage**, ce qui pousse mécaniquement à surmiser.
- **Appliquer le plein Kelly** et subir des baisses insupportables.
- **Utiliser Kelly sans avantage réel** : la formule donne alors zéro, ou une mise négative.
- **Oublier les événements extrêmes** que les probabilités estimées ne capturent pas.

## 8. Niveau expert 🎓

- **Croissance géométrique.** Kelly maximise l'espérance du logarithme du capital, c'est-à-dire la croissance composée à long terme, et non l'espérance du gain, ce qui le relie au problème de l'ergodicité (voir [Le risque de ruine](/risque-et-portefeuille/risque-de-ruine)).
- **Le débat avec Samuelson.** Paul Samuelson a critiqué l'idée que Kelly serait optimal pour tout investisseur : il ne l'est que pour quelqu'un dont le seul objectif est la croissance à long terme ; un investisseur plus averse au risque doit miser moins.
- **Version continue (Merton).** Pour un actif risqué, la fraction optimale vaut à peu près (rendement espéré − taux sans risque) ÷ variance ; en pratique, l'incertitude sur le rendement espéré justifie de fortes réductions.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Kelly = la mise qui maximise la croissance à long terme.
- Au-delà de deux fois Kelly, on perd même avec un avantage.
- La moitié de Kelly garde l'essentiel de la croissance, avec beaucoup moins de risque.
- Ton avantage réel est incertain : mise une petite fraction.

## Conclusion 🏁

Le critère de Kelly apporte une réponse mathématique élégante à la question « combien miser ? ». Mais sa leçon la plus utile est négative : il fixe une limite à ne jamais franchir. Les investisseurs qui durent restent bien en dessous, parce qu'ils savent que leur avantage est toujours plus incertain qu'ils ne le pensent.

À toi de jouer : avec ton taux de réussite et ton ratio gain/perte réels sur tes 50 dernières opérations, calcule ta fraction de Kelly, puis divise-la par quatre.

## Sources 📚

- John L. Kelly Jr., « A New Interpretation of Information Rate », *Bell System Technical Journal*, 1956.
- Edward O. Thorp, « The Kelly Criterion in Blackjack, Sports Betting and the Stock Market », 1997 (republié en 2006).
- William Poundstone, *Fortune's Formula* (2005).
- Leonard MacLean, Edward Thorp et William Ziemba (dir.), *The Kelly Capital Growth Investment Criterion* (2011).
- Paul A. Samuelson, « Why We Should Not Make Mean Log of Wealth Big Though Years to Act Are Long », *Journal of Banking and Finance*, 1979.
