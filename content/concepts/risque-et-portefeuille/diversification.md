---
titre: "Diversification"
emoji: "🧺"
anglais: "diversification"
sousBranche: theories
ordre: 1
nature: theorie
niveau: debutant
essentiel: true
resume: "Répartir son argent entre des placements qui ne réagissent pas pareil, pour qu'une seule mauvaise surprise ne fasse pas tout chuter. Elle réduit le risque sans forcément réduire le rendement."
prerequis: ["risque", "volatilite", "correlation-causalite"]
lies: ["risque-systematique-specifique", "markowitz", "correlations-de-crise", "allocation-strategique", "etf", "investissement-programme", "reequilibrage", "correlation-actions-obligations", "biais-du-survivant"]
statut: redige
---

Imagine un marchand de glaces et un marchand de parapluies sur la même plage. Quand il fait beau, le premier fait fortune et le second s'ennuie ; quand il pleut, c'est l'inverse. Celui qui possède les deux boutiques gagne de l'argent tous les jours, quelle que soit la météo. C'est toute l'idée de la **diversification** : combiner des choses qui ne souffrent pas en même temps.

## 1. C'est quoi ? 🧩

La **diversification** consiste à **répartir son argent entre plusieurs placements dont les variations ne sont pas parfaitement liées**, pour que les mauvaises surprises des uns soient compensées par les autres.

C'est la version financière du proverbe : « Ne mets pas tous tes œufs dans le même panier ».

La clé n'est pas le **nombre** de placements, mais leur **corrélation** : leur tendance à monter ou baisser ensemble (voir [Corrélation n'est pas causalité](/fondations/correlation-causalite)). Dix actions du même secteur, c'est presque un seul panier.

> **En langage de pro :** *diversification*, *correlation*, *idiosyncratic risk*, *systematic risk*, *portfolio volatility*, *concentration risk*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elle réduit le risque sans réduire forcément le rendement attendu** : c'est pour cela qu'on l'appelle souvent « le seul repas gratuit de la finance », une formule souvent attribuée à Harry Markowitz.
- **Elle protège contre la catastrophe individuelle** : faillite, fraude, scandale, obsolescence d'une entreprise.
- **Elle protège contre tes propres erreurs** : personne ne sait à l'avance quel placement fera le mieux.
- **Elle rend le parcours plus supportable**, donc plus facile à tenir.

## 4. Comment ça marche ⚙️

### L'effet du nombre… et ses limites

Prenons des actions qui ont chacune une volatilité de 30 %. Volatilité d'un portefeuille réparti à parts égales :

| Nombre d'actions | Si elles étaient totalement indépendantes | Avec une corrélation moyenne de 0,3 |
|---|---|---|
| 1 | 30 % | 30 % |
| 4 | 15 % | environ 21 % |
| 10 | environ 9,5 % | environ 18 % |
| 25 | 6 % | environ 17 % |
| 100 | 3 % | environ 17 % |

Deux leçons :

- **Les premiers ajouts réduisent beaucoup le risque**, puis l'effet s'essouffle.
- **Il reste un plancher** que la diversification entre actions ne peut pas supprimer : le **risque de marché**, commun à toutes (voir [Risque systématique et risque spécifique](/risque-et-portefeuille/risque-systematique-specifique)). Pour descendre plus bas, il faut diversifier **entre classes d'actifs**.

### Le calcul qui fait la magie

Un portefeuille 60 % actions (volatilité 18 %) et 40 % obligations (volatilité 6 %). La moyenne pondérée des volatilités donne 13,2 %. Mais la volatilité réelle du portefeuille dépend de la corrélation :

| Corrélation actions-obligations | Volatilité du portefeuille |
|---|---|
| + 1 (bougent toujours ensemble) | 13,2 % : aucun gain |
| + 0,3 | environ 11,7 % |
| 0 | environ 11,1 % |
| − 0,3 | environ 10,3 % |

Plus la corrélation est faible, plus le risque total baisse, à rendement attendu identique.

### Les dimensions de la diversification

- **Classes d'actifs** : actions, obligations, liquidités, immobilier, matières premières.
- **Géographie** : pays, zones, développés et émergents.
- **Secteurs** : technologie, santé, énergie, banques…
- **Émetteurs** : des centaines d'entreprises plutôt que quelques-unes (un [ETF](/marches-et-instruments/etf) mondial en contient des milliers).
- **Devises.**
- **Temps** : investir progressivement plutôt qu'en une fois (voir [L'investissement programmé](/risque-et-portefeuille/investissement-programme)).
- **Intermédiaires** : ne pas tout confier à un seul établissement.

## 5. Exemples réels 🌍

- **Enron (2001).** Beaucoup de salariés avaient une grande partie de leur épargne retraite en actions de leur propre employeur. La faillite leur a fait perdre à la fois leur emploi et leur épargne [à vérifier à la source].
- **La bulle internet.** Un investisseur concentré sur les valeurs technologiques en 2000 a perdu près de 80 % ; un investisseur diversifié entre actions mondiales et obligations a connu une baisse bien plus modérée (voir [La bulle internet](/histoire-et-cadre/bulle-internet)).
- **Le Japon.** Un investisseur japonais investi uniquement dans son marché national a attendu plus de 34 ans pour revoir le sommet de 1989 : la diversification géographique aurait changé son destin.

## 6. Passer à la pratique 🛠️

1. **Commence par la répartition entre grandes classes d'actifs** : c'est elle qui détermine l'essentiel du risque (voir [L'allocation stratégique](/risque-et-portefeuille/allocation-strategique)).
2. **Pour les actions, préfère des fonds larges** (indices mondiaux) à quelques titres choisis.
3. **Vérifie les doublons** : plusieurs fonds peuvent contenir les mêmes grandes entreprises.
4. **Limite le poids de ton employeur et de ton pays** dans ton épargne : tu y es déjà exposé par ton salaire et ta maison.
5. **Rééquilibre de temps en temps** pour garder ta répartition cible (voir [Le rééquilibrage](/risque-et-portefeuille/reequilibrage)).

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **La fausse diversification** : dix fonds qui détiennent les mêmes actions.
- **Le biais domestique** : surinvestir dans son propre pays par familiarité.
- **La « diworsification »** : ajouter des placements médiocres, chers ou incompris au seul nom de la diversification.
- **Croire que la diversification protège de tout** : en crise, beaucoup de placements chutent ensemble (voir [Les corrélations en temps de crise](/risque-et-portefeuille/correlations-de-crise)).
- **Abandonner la diversification** parce qu'un seul placement a mieux marché ces dernières années.

## 8. Niveau expert 🎓

- **La théorie moderne du portefeuille.** Markowitz (1952) a formalisé la diversification : on choisit un portefeuille d'après son couple rendement-risque global, pas d'après les placements pris un à un (voir [Markowitz et la théorie moderne du portefeuille](/risque-et-portefeuille/markowitz)).
- **La diversification par le risque.** Un portefeuille 60/40 « équilibré » en euros tire souvent l'essentiel de son risque des actions. Certaines approches répartissent le **risque**, pas l'argent (voir [La parité de risque](/risque-et-portefeuille/parite-de-risque)).
- **Le nombre effectif de paris.** Des mesures comme le « nombre effectif d'actifs indépendants » indiquent combien de vrais paris distincts contient un portefeuille ; il est souvent bien plus faible que le nombre de lignes.
- **Diversifier aussi les sources de rendement**, pas seulement les noms : croissance, inflation, taux, liquidité.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Diversifier, c'est combiner des placements peu corrélés.
- Le nombre compte moins que la corrélation.
- La diversification entre classes d'actifs fait plus que la diversification entre titres.
- Elle ne protège pas de tout, mais elle protège de la catastrophe individuelle.

## Conclusion 🏁

La diversification est l'aveu le plus intelligent qu'un investisseur puisse faire : « Je ne sais pas ce qui va marcher. » Plutôt que de parier sur une seule prédiction, tu construis un ensemble qui tient dans de nombreux scénarios. C'est moins excitant qu'un coup de génie, mais c'est ce qui permet de durer.

À toi de jouer : liste tes placements, regroupe-les par classe d'actifs, pays et secteur, et repère le plus gros « panier » de ton patrimoine.

## Sources 📚

- Harry Markowitz, « Portfolio Selection », *Journal of Finance*, 1952.
- John L. Evans et Stephen H. Archer, « Diversification and the Reduction of Dispersion », *Journal of Finance*, 1968.
- Burton Malkiel, *Une marche au hasard à travers la Bourse* (éditions successives).
- Autorité des marchés financiers : guides sur la diversification de l'épargne.
