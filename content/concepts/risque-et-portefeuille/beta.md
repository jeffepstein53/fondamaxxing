---
titre: "Le bêta"
emoji: "🎚️"
anglais: "beta"
sousBranche: mesures
ordre: 4
nature: indicateur
niveau: intermediaire
essentiel: false
resume: "La sensibilité d'un placement aux mouvements du marché : un bêta de 1,5 signifie qu'il bouge en moyenne 1,5 fois plus que le marché, dans les deux sens."
prerequis: ["volatilite", "risque-systematique-specifique"]
lies: ["risque-systematique-specifique", "alpha", "medaf", "couvrir-un-portefeuille", "rotation-sectorielle", "styles-d-investissement", "multifacteurs"]
statut: redige
---

Imagine des passagers dans un bus qui freine et accélère. Certains, bien accrochés, bougent à peine ; d'autres, debout sans tenir la barre, sont projetés deux fois plus fort que les autres. Le marché, c'est le bus. Le **bêta**, c'est la façon dont chaque placement est secoué quand le bus change d'allure.

## 1. C'est quoi ? 🧩

Le **bêta** mesure **la sensibilité d'un placement aux mouvements du marché** dans son ensemble (souvent représenté par un grand indice).

| Bêta | Signification | Si le marché baisse de 10 %… |
|---|---|---|
| 0 | aucun lien moyen avec le marché | pas de baisse attendue liée au marché |
| 0,5 | bouge moitié moins que le marché | environ − 5 % |
| 1 | bouge comme le marché | environ − 10 % |
| 1,5 | bouge 1,5 fois plus | environ − 15 % |
| négatif | tend à bouger à l'inverse | hausse attendue |

Ce ne sont que des **moyennes** : le bêta ne décrit que la part du mouvement liée au marché, pas le risque propre à l'entreprise.

> **En langage de pro :** *beta*, *market sensitivity*, *high-beta / low-beta*, *defensive / cyclical*, *beta-adjusted exposure*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Il mesure le risque systématique**, celui que la diversification n'élimine pas (voir [Risque systématique et risque spécifique](/risque-et-portefeuille/risque-systematique-specifique)).
- **Il est au cœur du MEDAF**, le modèle qui relie risque de marché et rendement attendu (voir [Le MEDAF](/risque-et-portefeuille/medaf)).
- **Il sert à mesurer l'alpha** d'un gérant (voir [L'alpha](/risque-et-portefeuille/alpha)) et à calibrer une couverture.

## 4. Comment ça marche ⚙️

### Le calcul

**bêta = corrélation avec le marché × (volatilité du placement ÷ volatilité du marché)**

Exemple : une action de volatilité 30 %, corrélée à 0,6 avec un marché de volatilité 16 % : bêta = 0,6 × 30 ÷ 16 ≈ **1,1**.

Conséquence étonnante : une action très volatile mais peu corrélée au marché peut avoir un bêta faible.

### Le bêta d'un portefeuille

C'est la **moyenne pondérée** des bêtas : 50 % d'un titre de bêta 1,4 et 50 % d'un titre de bêta 0,6 donnent un bêta de 1.

### Bêtas typiques par secteur (indicatifs)

- **Bêta élevé** (cycliques) : technologie, luxe, automobile, banques, matières premières.
- **Bêta faible** (défensifs) : services aux collectivités, santé, consommation de base, télécoms.

Ces repères varient selon les périodes et les marchés (voir [La rotation sectorielle](/marches-et-instruments/rotation-sectorielle)).

### Couvrir avec le bêta

Pour neutraliser le risque de marché d'un portefeuille de 100 000 € au bêta de 1,2, il faut vendre l'équivalent d'environ **120 000 €** d'indice (par exemple via des contrats à terme) (voir [Couvrir un portefeuille](/risque-et-portefeuille/couvrir-un-portefeuille)).

## 5. Exemples réels 🌍

- **Les valeurs technologiques** ont souvent eu des bêtas supérieurs à 1 : elles amplifient les hausses comme les baisses du marché.
- **Les fonds « low volatility » ou « bêta faible »** sélectionnent des actions peu sensibles au marché, qui ont souvent moins baissé pendant les crises.
- **L'or** a historiquement eu un bêta proche de zéro par rapport aux actions sur longue période, avec de fortes variations selon les épisodes (voir [L'or](/matieres-premieres/or)).

## 6. Passer à la pratique 🛠️

1. **Regarde le bêta de tes fonds et de tes titres** (fiches des fonds, sites financiers), en vérifiant l'indice de référence et la période.
2. **Calcule le bêta global de ton portefeuille** pour savoir comment il réagirait à une baisse de 20 % du marché.
3. **Ne juge pas un gérant sur sa performance brute** : un fonds de bêta 1,5 gagne beaucoup dans les marchés haussiers, sans talent particulier.
4. **Si tu veux un portefeuille plus défensif**, baisser la part d'actions est souvent plus simple que chercher des actions à bêta faible.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Croire que le bêta mesure tout le risque** : il ignore le risque spécifique.
- **Le croire stable** : le bêta change avec le temps, et souvent en crise.
- **Comparer des bêtas calculés contre des indices différents.**
- **Confondre faible bêta et faible volatilité.**

## 8. Niveau expert 🎓

- **L'anomalie du bêta faible.** Contrairement à ce que prédit le MEDAF, les actions à bêta faible ont historiquement obtenu des rendements ajustés du risque supérieurs à celles à bêta élevé. Frazzini et Pedersen (2014) l'expliquent notamment par les contraintes d'endettement de nombreux investisseurs, qui achètent des actions à bêta élevé au lieu d'emprunter.
- **Le bêta ajusté.** Les bêtas estimés tendent à revenir vers 1 avec le temps ; certains fournisseurs publient un bêta « ajusté » qui intègre cette tendance (méthode de Blume, 1975).
- **Les bêtas asymétriques** : certains placements ont un bêta plus élevé dans les marchés baissiers que dans les marchés haussiers, une caractéristique dangereuse que le bêta moyen masque.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Bêta = sensibilité au marché.
- Bêta > 1 : amplifie ; bêta < 1 : amortit.
- Le bêta d'un portefeuille est la moyenne pondérée des bêtas.
- Il change dans le temps : vérifie la période et l'indice de référence.

## Conclusion 🏁

Le bêta répond à une question simple : « Si le marché tombe, de combien je tombe ? » Il ne dit pas tout du risque, mais il permet de comprendre une grande partie de la performance d'un portefeuille, de juger équitablement un gérant et de calibrer une protection.

À toi de jouer : estime le bêta global de ton portefeuille, puis calcule la perte attendue si le marché baissait de 30 %.

## Sources 📚

- William F. Sharpe, « Capital Asset Prices », *Journal of Finance*, 1964.
- Marshall Blume, « Betas and Their Regression Tendencies », *Journal of Finance*, 1975.
- Andrea Frazzini et Lasse Heje Pedersen, « Betting Against Beta », *Journal of Financial Economics*, 2014.
