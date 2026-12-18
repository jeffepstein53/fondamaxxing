---
titre: "Ratio de Sortino"
emoji: "📉"
anglais: "Sortino ratio"
sousBranche: mesures
ordre: 3
nature: indicateur
niveau: expert
essentiel: false
resume: "Une variante du ratio de Sharpe qui ne pénalise que les variations à la baisse : la hausse n'est pas un risque. Utile pour comparer des stratégies aux profils asymétriques."
prerequis: ["sharpe"]
lies: ["sharpe", "volatilite", "drawdown", "var", "cygnes-noirs", "martingale"]
statut: redige
---

Imagine que tu notes deux élèves sur la régularité de leurs notes. Le premier a souvent 12, et parfois 19. Le second a souvent 14, et parfois 3. Si tu juges la « régularité » en général, les deux semblent aussi irréguliers. Mais seul le second t'inquiète vraiment : les surprises du premier sont de bonnes surprises. Le **ratio de Sortino** fait cette distinction pour les placements.

## 1. C'est quoi ? 🧩

Le **ratio de Sortino** mesure le rendement obtenu **par unité de risque à la baisse** :

**Sortino = (rendement − rendement cible) ÷ écart à la baisse**

- Le **rendement cible** (ou rendement minimal acceptable) est souvent 0 % ou le taux sans risque.
- L'**écart à la baisse** (*downside deviation*) ressemble à la volatilité, mais ne compte que les rendements **inférieurs** à la cible.

Développé par Frank Sortino et ses collègues à partir des années 1980.

> **En langage de pro :** *Sortino ratio*, *downside deviation*, *downside risk*, *minimum acceptable return (MAR)*, *semi-variance*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Les investisseurs ne craignent pas les hausses** : seules les baisses font mal.
- **Le ratio de Sharpe traite pareil les hausses et les baisses** (voir [Le ratio de Sharpe](/risque-et-portefeuille/sharpe)), ce qui pénalise injustement les stratégies aux gains parfois spectaculaires.
- **Il distingue des profils que Sharpe confond.**

## 4. Comment ça marche ⚙️

### Deux stratégies, un même Sharpe

Rendements annuels sur 5 ans, avec une cible de 0 % :

| Année | Stratégie A | Stratégie B |
|---|---|---|
| 1 à 4 | − 2 % chaque année | + 16 % chaque année |
| 5 | + 43 % | − 29 % |
| Moyenne | 7 % | 7 % |
| Volatilité | 18 % | 18 % |
| **Sharpe (taux sans risque 0 %)** | **0,39** | **0,39** |
| Écart à la baisse | environ 1,8 % | environ 13 % |
| **Sortino** | **environ 3,9** | **environ 0,5** |

Même rendement moyen, même volatilité, même Sharpe. Mais A perd peu et gagne parfois beaucoup, tandis que B gagne régulièrement puis subit une lourde perte. Le Sortino révèle cette différence.

### Comment calculer l'écart à la baisse

1. Pour chaque période, garde l'écart sous la cible (0 si le rendement est au-dessus).
2. Élève ces écarts au carré, fais-en la moyenne sur toutes les périodes.
3. Prends la racine carrée.

## 5. Exemples réels 🌍

- **Les stratégies de vente d'options** ressemblent à B : de petits gains réguliers et de rares pertes importantes (voir [La martingale](/risque-et-portefeuille/martingale)).
- **Les stratégies de suivi de tendance** ressemblent plutôt à A : de nombreuses petites pertes et quelques gains importants lors des grandes tendances.
- **Les plateformes d'analyse de fonds** affichent souvent le Sortino à côté du Sharpe.

## 6. Passer à la pratique 🛠️

1. **Utilise le Sortino en complément du Sharpe**, pas à sa place.
2. **Choisis une cible qui a du sens pour toi** : 0 % (ne pas perdre), l'inflation, ou le taux sans risque.
3. **Calcule-le sur une période longue**, qui contient des baisses : sans baisses, le ratio explose et ne veut plus rien dire.
4. **Regarde aussi le drawdown maximal** (voir [Le drawdown](/risque-et-portefeuille/drawdown)).

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Comparer des Sortino calculés avec des cibles différentes.**
- **Se fier à un Sortino très élevé** calculé sur une période sans crise.
- **Oublier que l'écart à la baisse s'appuie sur peu de données** : quelques mauvaises périodes seulement, donc une estimation fragile.

## 8. Niveau expert 🎓

- **La semi-variance** a été évoquée dès 1959 par Harry Markowitz lui-même comme mesure de risque possiblement meilleure que la variance, mais il a retenu la variance pour des raisons de calcul.
- **Les mesures d'asymétrie** : le coefficient d'asymétrie (*skewness*) et le kurtosis complètent le tableau en décrivant la forme de la distribution des rendements.
- **Le ratio Oméga** (Keating et Shadwick, 2002) compare la masse totale des gains à celle des pertes autour d'un seuil, en utilisant toute la distribution.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Sortino = rendement excédentaire ÷ risque à la baisse.
- Il distingue les bonnes surprises des mauvaises.
- À lire avec le Sharpe et le drawdown.
- Une période sans crise donne un Sortino trompeur.

## Conclusion 🏁

Le ratio de Sortino corrige une faiblesse du Sharpe : il ne punit pas les bonnes surprises. Il aide à repérer les stratégies qui cachent de rares mais lourdes pertes derrière une apparente régularité, et à rendre justice à celles qui perdent souvent un peu pour gagner parfois beaucoup.

À toi de jouer : pour un fonds de ton contrat, calcule à la main l'écart à la baisse de ses rendements annuels sur 10 ans, avec une cible de 0 %.

## Sources 📚

- Frank A. Sortino et Lee N. Price, « Performance Measurement in a Downside Risk Framework », *Journal of Investing*, 1994.
- Harry Markowitz, *Portfolio Selection: Efficient Diversification of Investments* (1959).
- Con Keating et William F. Shadwick, « A Universal Performance Measure », 2002.
