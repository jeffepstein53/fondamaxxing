---
titre: "Markowitz et la théorie moderne du portefeuille"
emoji: "🧮"
anglais: "Markowitz and Modern Portfolio Theory (MPT)"
sousBranche: theories
ordre: 2
nature: theorie
niveau: intermediaire
essentiel: false
resume: "L'idée qui a fondé la gestion de portefeuille moderne : on ne juge pas un placement isolément, mais par ce qu'il apporte au rendement et au risque de l'ensemble. Mélanger des actifs peu corrélés peut réduire le risque sans sacrifier le rendement."
prerequis: ["diversification", "volatilite"]
lies: ["diversification", "frontiere-efficiente", "medaf", "parite-de-risque", "allocation-strategique", "correlations-de-crise", "sharpe"]
statut: redige
---

Imagine que tu composes une équipe de football. Prendre les onze meilleurs attaquants du monde ne donne pas la meilleure équipe : il te faut aussi des défenseurs et un gardien, même s'ils marquent peu. Ce qui compte, c'est la façon dont les joueurs se complètent. En 1952, Harry Markowitz a appliqué cette idée aux placements, et il a changé la finance.

## 1. C'est quoi ? 🧩

La **théorie moderne du portefeuille** (*Modern Portfolio Theory*, MPT), proposée par Harry Markowitz en 1952, repose sur trois idées :

1. **Un investisseur s'intéresse à deux choses** : le rendement attendu et le risque, mesuré par la variance (ou la volatilité).
2. **Le risque d'un portefeuille n'est pas la moyenne des risques** de ses composants : il dépend de leurs **corrélations**.
3. **On choisit donc les placements pour ce qu'ils apportent à l'ensemble**, pas pour leurs qualités isolées.

Markowitz a reçu le prix Nobel d'économie en 1990, avec William Sharpe et Merton Miller.

> **En langage de pro :** *Modern Portfolio Theory (MPT)*, *mean-variance optimisation*, *covariance matrix*, *efficient portfolio*, *minimum variance portfolio*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **C'est le socle de toute la gestion de portefeuille** : allocation d'actifs, gestion institutionnelle, conseil en investissement.
- **Elle explique mathématiquement la diversification** (voir [La diversification](/risque-et-portefeuille/diversification)).
- **Elle introduit la frontière efficiente**, l'ensemble des meilleurs portefeuilles possibles (voir [La frontière efficiente](/risque-et-portefeuille/frontiere-efficiente)).

## 4. Comment ça marche ⚙️

### Un exemple à deux actifs

- Actif A : rendement attendu 8 %, volatilité 20 %.
- Actif B : rendement attendu 6 %, volatilité 15 %.
- Corrélation entre les deux : 0,2.

| Part de A | Rendement attendu | Volatilité |
|---|---|---|
| 0 % (tout en B) | 6,0 % | 15,0 % |
| 25 % | 6,5 % | environ 13,2 % |
| 33 % (risque minimal) | environ 6,7 % | environ 13,1 % |
| 50 % | 7,0 % | environ 13,7 % |
| 75 % | 7,5 % | environ 16,2 % |
| 100 % (tout en A) | 8,0 % | 20,0 % |

Ajouter 25 % de l'actif A, pourtant **plus risqué**, à l'actif B donne un portefeuille **plus rentable et moins risqué** que B seul. C'est le cœur de la théorie : un actif risqué peut réduire le risque de l'ensemble s'il est peu corrélé au reste.

### Les ingrédients

Pour optimiser un portefeuille, il faut estimer :

- le **rendement attendu** de chaque actif ;
- la **volatilité** de chaque actif ;
- la **corrélation** entre chaque paire d'actifs.

Avec 10 actifs, cela fait 10 rendements, 10 volatilités et 45 corrélations. Avec 100 actifs, près de 5 000 corrélations.

## 5. Exemples réels 🌍

- **L'allocation des investisseurs institutionnels** (fonds de pension, assureurs, fonds souverains) s'appuie largement sur des outils dérivés de Markowitz.
- **Les profils de gestion** (prudent, équilibré, dynamique) proposés par les banques et les robo-advisors correspondent souvent à des points différents d'une frontière calculée à la Markowitz.
- **Le portefeuille 60/40** illustre l'intuition : combiner actions et obligations peu corrélées pour lisser le parcours.

## 6. Passer à la pratique 🛠️

1. **Juge chaque nouveau placement par sa contribution à l'ensemble** : que change-t-il au risque total ?
2. **Cherche des actifs peu corrélés à ce que tu as déjà**, plutôt que « le meilleur placement ».
3. **Ne te fie pas aveuglément à un optimiseur** : de petites erreurs d'estimation produisent des portefeuilles extrêmes.
4. **Préfère des règles simples et robustes** (allocation fixe, rééquilibrage) à des calculs ultra-précis sur des données incertaines.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Croire que les corrélations sont stables** : elles montent en crise (voir [Les corrélations en temps de crise](/risque-et-portefeuille/correlations-de-crise)).
- **Utiliser les rendements passés comme rendements attendus.**
- **Réduire le risque à la volatilité**, alors qu'elle ignore les pertes extrêmes et l'asymétrie.
- **Optimiser au dixième de pourcent** sur des estimations très incertaines.

## 8. Niveau expert 🎓

- **Les « maximiseurs d'erreurs ».** Richard Michaud (1989) a montré que l'optimisation moyenne-variance surpondère les actifs dont le rendement a été surestimé : elle amplifie les erreurs d'estimation.
- **Les remèdes** : le modèle de Black-Litterman (1992), qui part des pondérations du marché et y ajoute des opinions ; les estimateurs « rétrécis » de la matrice de covariance (Ledoit et Wolf, 2004) ; les contraintes de poids.
- **Le portefeuille équipondéré.** DeMiguel, Garlappi et Uppal (2009) ont trouvé qu'une simple répartition à parts égales entre N actifs fait souvent aussi bien, hors échantillon, que des portefeuilles optimisés.
- **Au-delà de la variance** : semi-variance, expected shortfall, approches par le risque (voir [La parité de risque](/risque-et-portefeuille/parite-de-risque)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Le risque d'un portefeuille dépend des corrélations, pas seulement des risques individuels.
- Un actif risqué peut réduire le risque total.
- Juge un placement par sa contribution à l'ensemble.
- Les optimiseurs amplifient les erreurs : reste simple et robuste.

## Conclusion 🏁

Markowitz a déplacé la question de « Quel est le meilleur placement ? » vers « Quel est le meilleur ensemble ? ». Cette idée simple, mise en équations, est devenue la base de la gestion de portefeuille. Ses limites pratiques sont connues, mais son intuition centrale reste l'un des enseignements les plus utiles de la finance.

À toi de jouer : choisis un placement que tu envisages d'ajouter, et demande-toi s'il est corrélé ou non à ce que tu détiens déjà.

## Sources 📚

- Harry Markowitz, « Portfolio Selection », *Journal of Finance*, 1952.
- Harry Markowitz, *Portfolio Selection: Efficient Diversification of Investments* (1959).
- Richard Michaud, « The Markowitz Optimization Enigma: Is "Optimized" Optimal? », *Financial Analysts Journal*, 1989.
- Victor DeMiguel, Lorenzo Garlappi et Raman Uppal, « Optimal Versus Naive Diversification », *Review of Financial Studies*, 2009.
- Fondation Nobel : prix d'économie 1990.
