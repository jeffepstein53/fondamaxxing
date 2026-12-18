---
titre: "La frontière efficiente"
emoji: "🗺️"
anglais: "efficient frontier and capital market line"
sousBranche: theories
ordre: 3
nature: theorie
niveau: expert
essentiel: false
resume: "L'ensemble des portefeuilles qui offrent le meilleur rendement attendu pour chaque niveau de risque. Avec un placement sans risque, le meilleur choix devient un seul portefeuille risqué, dosé selon son profil."
prerequis: ["markowitz", "sharpe"]
lies: ["markowitz", "sharpe", "medaf", "parite-de-risque", "allocation-strategique", "levier-et-marge", "profil-et-horizon"]
statut: redige
---

Imagine un menu où chaque plat est noté pour son goût et son prix. Certains plats sont « dominés » : il existe un autre plat aussi bon et moins cher, ou meilleur au même prix. Les plats non dominés forment une liste de « meilleurs choix » ; à toi ensuite de choisir selon ton budget. En finance, cette liste de meilleurs choix s'appelle la **frontière efficiente**.

## 1. C'est quoi ? 🧩

Sur un graphique avec le **risque** (volatilité) en abscisse et le **rendement attendu** en ordonnée, chaque portefeuille possible est un point.

La **frontière efficiente** est **la courbe formée par les portefeuilles qui offrent le rendement attendu le plus élevé pour chaque niveau de risque** (ou le risque le plus faible pour chaque rendement).

- Un portefeuille **sous** la frontière est inefficace : on peut faire mieux au même risque.
- Un portefeuille **au-dessus** est impossible avec les actifs disponibles.

> **En langage de pro :** *efficient frontier*, *minimum variance portfolio*, *tangency portfolio*, *capital market line (CML)*, *two-fund separation*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elle formalise le choix d'un portefeuille** : choisir son niveau de risque, puis le meilleur portefeuille à ce niveau.
- **Elle montre qu'il existe des portefeuilles « gaspillés »** : trop de risque pour le rendement attendu.
- **Elle mène au MEDAF** et à l'idée que tout le monde devrait détenir le même portefeuille risqué (voir [Le MEDAF](/risque-et-portefeuille/medaf)).

## 4. Comment ça marche ⚙️

### Avec seulement des actifs risqués

Reprenons deux actifs : A (8 %, volatilité 20 %) et B (6 %, volatilité 15 %), corrélés à 0,2 (voir [Markowitz](/risque-et-portefeuille/markowitz)). Le portefeuille de **risque minimal** contient environ 33 % de A : rendement d'environ 6,7 %, volatilité d'environ 13,1 %. La frontière efficiente est la partie de la courbe qui part de ce point vers le haut : en dessous, les portefeuilles sont dominés.

Aucun mélange de A et B ne descend sous 13,1 % de volatilité.

### L'ajout d'un placement sans risque

Ajoutons un placement sans risque à 3 %. On peut maintenant mélanger ce placement avec n'importe quel portefeuille risqué. Le meilleur portefeuille risqué est celui qui offre le **meilleur ratio de Sharpe** : le **portefeuille tangent** (voir [Le ratio de Sharpe](/risque-et-portefeuille/sharpe)).

Dans notre exemple, il contient environ **51 % de A et 49 % de B** : rendement d'environ 7 %, volatilité d'environ 13,7 %, ratio de Sharpe d'environ 0,29 (contre 0,25 pour A seul et 0,20 pour B seul).

La droite qui part du taux sans risque et touche la frontière au portefeuille tangent s'appelle la **droite de marché des capitaux** (*capital market line*). Elle domine toute la frontière.

### Doser selon son profil

Tous les investisseurs devraient alors détenir **le même portefeuille risqué** (le tangent), en le mélangeant avec le placement sans risque selon leur tolérance :

- Pour viser une volatilité de 10 %, on place environ 73 % dans le portefeuille tangent et 27 % sans risque : rendement attendu d'environ 5,9 %. Avec les seuls actifs A et B, une volatilité aussi basse était impossible.
- Pour viser plus de risque que le portefeuille tangent, il faudrait **emprunter** (voir [Levier et appels de marge](/risque-et-portefeuille/levier-et-marge)).

C'est le **théorème de séparation** (James Tobin, 1958) : le choix du portefeuille risqué est séparé du choix du niveau de risque.

## 5. Exemples réels 🌍

- **Les profils de gestion** des banques et des robo-advisors sont souvent des points choisis le long d'une frontière estimée.
- **Les fonds de pension** utilisent des optimisations sous contraintes (passif à couvrir, liquidité, réglementation) inspirées de la frontière efficiente.
- **La gestion indicielle mondiale** peut être vue comme une approximation pratique du portefeuille de marché que la théorie recommande de détenir.

## 6. Passer à la pratique 🛠️

1. **Retiens l'idée plus que le calcul** : pour chaque niveau de risque, cherche le portefeuille le plus diversifié et le moins coûteux.
2. **Règle ton risque d'abord par le dosage** entre placements risqués et placements sûrs (voir [Profil et horizon](/risque-et-portefeuille/profil-et-horizon)).
3. **Méfie-toi des frontières « parfaites »** produites par un logiciel à partir des rendements passés : elles changent beaucoup d'une période à l'autre.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Prendre une frontière estimée pour une certitude.**
- **Oublier les frais, les impôts et les contraintes réelles**, absents du modèle.
- **Emprunter pour monter sur la droite de marché** sans mesurer le risque de ruine.

## 8. Niveau expert 🎓

- **La frontière « rééchantillonnée »** (Michaud) : on recalcule la frontière sur des milliers de jeux de données simulés et on en fait la moyenne, pour des portefeuilles plus stables.
- **Les contraintes d'emprunt** : comme beaucoup d'investisseurs ne peuvent pas emprunter, ils achètent des actifs plus risqués au lieu d'utiliser le levier, ce qui pourrait expliquer l'anomalie du bêta faible (voir [Le bêta](/risque-et-portefeuille/beta)).
- **La frontière en présence d'un passif** : pour un fonds de pension ou un assureur, le « sans risque » n'est pas le monétaire, mais le portefeuille qui réplique ses engagements ; on parle de gestion actif-passif.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- La frontière efficiente = les meilleurs portefeuilles pour chaque niveau de risque.
- Avec un placement sans risque, un seul portefeuille risqué suffit : on le dose.
- Le portefeuille tangent maximise le ratio de Sharpe.
- En pratique, les estimations sont fragiles : vise la robustesse.

## Conclusion 🏁

La frontière efficiente transforme une intuition en carte : il y a des portefeuilles meilleurs que d'autres, et on peut les repérer. Sa leçon la plus pratique tient en une phrase : choisis un portefeuille risqué bien diversifié, puis règle ton risque en le mélangeant avec des placements sûrs.

À toi de jouer : place approximativement tes placements sur un graphique risque-rendement et repère ceux qui semblent dominés par un autre.

## Sources 📚

- Harry Markowitz, « Portfolio Selection », *Journal of Finance*, 1952.
- James Tobin, « Liquidity Preference as Behavior Towards Risk », *Review of Economic Studies*, 1958.
- William F. Sharpe, « Capital Asset Prices », *Journal of Finance*, 1964.
- Richard Michaud, *Efficient Asset Management* (1998).
