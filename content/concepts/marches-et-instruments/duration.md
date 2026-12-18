---
titre: "Duration"
emoji: "📏"
anglais: "duration"
sousBranche: obligations
ordre: 4
nature: indicateur
niveau: intermediaire
essentiel: true
resume: "Le chiffre qui mesure la sensibilité d'une obligation aux taux : avec une duration de 8, une hausse des taux d'un point fait perdre environ 8 % de valeur."
prerequis: ["prix-et-rendement"]
lies: ["prix-et-rendement", "convexite", "courbe-des-taux", "prime-de-terme", "risque", "couvrir-un-portefeuille"]
statut: redige
---

Imagine deux balançoires : l'une avec un siège tout près du pivot, l'autre avec un siège au bout d'une très longue planche. Pour la même poussée, le siège au bout de la longue planche monte et descend beaucoup plus. Pour les obligations, la « longueur de la planche », c'est la **duration** : plus elle est élevée, plus le prix de l'obligation bouge quand les taux changent.

## 1. C'est quoi ? 🧩

La **duration** est **une mesure de la sensibilité du prix d'une obligation aux variations de taux d'intérêt**.

On en distingue deux formes :

- **La duration de Macaulay** : la durée moyenne, pondérée, avant de recevoir les flux (coupons et remboursement), en années.
- **La duration modifiée** : la variation approximative du prix, en pourcentage, pour une variation de 1 point des taux.

**Règle pratique : variation du prix ≈ − duration modifiée × variation des taux.**

Exemple : avec une duration modifiée de 8,5, une hausse des taux de 1 point fait baisser le prix d'environ **8,5 %**.

> **En langage de pro :** *Macaulay duration*, *modified duration*, *DV01* (variation de valeur pour 1 point de base).

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **C'est la mesure principale du risque de taux** d'une obligation ou d'un fonds obligataire.
- **Elle permet de comparer** des obligations d'échéances et de coupons différents.
- **Les fonds obligataires indiquent leur duration** : c'est l'information clé pour savoir combien ils peuvent perdre si les taux montent.

## 4. Comment ça marche ⚙️

### Des exemples chiffrés (coupon de 3 %, taux du marché à 3 %)

| Échéance | Duration modifiée | Variation de prix si les taux passent à 4 % |
|---|---|---|
| 2 ans | ≈ 1,9 | − 1,9 % |
| 10 ans | ≈ 8,5 | − 8,1 % |
| 30 ans | ≈ 19,6 | − 17,3 % |

-> Plus l'échéance est longue, plus la duration est élevée, et plus le risque de taux est fort. Pour de fortes variations, la règle de la duration surestime légèrement la perte, à cause de la convexité (voir [Convexité](/marches-et-instruments/convexite)).

### Ce qui augmente la duration

- **Une échéance plus lointaine.**
- **Un coupon plus faible** : une obligation à coupon zéro a une duration de Macaulay égale à son échéance (10 ans pour un zéro coupon à 10 ans).
- **Des taux plus bas.**

### La duration d'un portefeuille

C'est la moyenne des durations des obligations, pondérée par leur poids. Un fonds obligataire avec une duration de 6 perdra environ 6 % si tous les taux montent d'un point.

### L'autre face : l'horizon de placement

Si ton horizon de placement est égal à la duration de ton obligation, les effets d'une variation de taux se compensent à peu près : ce que tu perds sur le prix, tu le regagnes en réinvestissant les coupons à un taux plus élevé. C'est le principe de l'**immunisation**.

## 5. Exemples réels 🌍

- **2022.** Les fonds obligataires à longue duration ont subi des pertes bien plus fortes que les fonds à courte duration, conformément à la règle.
- **La gestion actif-passif.** Les assureurs et les fonds de pension alignent la duration de leurs placements sur celle de leurs engagements (les retraites à verser), pour réduire leur exposition aux taux.
- **Silicon Valley Bank (2023).** Ses obligations avaient une duration élevée alors que ses dépôts pouvaient être retirés à tout moment : un décalage qui s'est révélé fatal quand les taux ont monté.

## 6. Passer à la pratique 🛠️

1. **Regarde la duration** dans la fiche de tout fonds obligataire ou ETF obligataire.
2. **Estime la perte potentielle** : duration × hausse de taux envisagée.
3. **Adapte la duration à ton horizon** : courte si tu as besoin de l'argent bientôt, plus longue si ton horizon est long et que tu acceptes les variations.
4. **Si tu anticipes une baisse des taux**, une duration plus longue profite davantage, et inversement, au prix d'un risque plus élevé.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Confondre duration et échéance** : elles sont proches, mais différentes pour les obligations à coupon.
- **Oublier que la duration d'un fonds ne diminue pas avec le temps** : le gérant la maintient en achetant de nouvelles obligations.
- **Utiliser la règle de la duration pour de très fortes variations de taux** sans tenir compte de la convexité.

## 8. Niveau expert 🎓

- **La DV01.** Les professionnels mesurent la variation de valeur d'une position, en euros, pour une variation des taux de 1 point de base (0,01 %). C'est la mesure de base pour couvrir un portefeuille avec des contrats à terme ou des swaps (voir [Swaps](/marches-et-instruments/swaps)).
- **La duration effective.** Pour les obligations à options (remboursables par anticipation, titres adossés à des crédits immobiliers), la duration change avec les taux ; on calcule alors une duration « effective » par simulation.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Variation du prix ≈ − duration modifiée × variation des taux.
- Échéance longue et coupon faible = duration élevée = risque de taux élevé.
- La duration d'un fonds est l'information clé sur son risque de taux.
- Adapte la duration à ton horizon de placement.

## Conclusion 🏁

La duration est le chiffre qui résume le risque de taux. Avec elle, tu peux estimer en quelques secondes ce qu'un fonds obligataire perdra si les taux montent, et choisir des placements cohérents avec ton horizon. C'est l'outil de base de tous les gérants obligataires.

À toi de jouer : trouve la duration d'un ETF d'obligations d'État de la zone euro et calcule sa perte approximative si les taux montaient d'un point.

## Sources 📚

- Frederick Macaulay, *Some Theoretical Problems Suggested by the Movements of Interest Rates, Bond Yields and Stock Prices in the United States since 1856*, NBER, 1938.
- Frank J. Fabozzi, *Bond Markets, Analysis, and Strategies*.
- F. M. Redington, « Review of the Principles of Life-Office Valuations », *Journal of the Institute of Actuaries*, 1952 (immunisation).
