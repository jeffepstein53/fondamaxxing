---
titre: "Risque systématique et risque spécifique"
emoji: "🌊"
anglais: "systematic vs idiosyncratic risk"
sousBranche: comprendre-le-risque
ordre: 6
nature: concept
niveau: intermediaire
essentiel: false
resume: "Le risque d'un placement a deux parts : celle qui touche tout le marché (impossible à diversifier) et celle propre à l'entreprise (que la diversification fait presque disparaître)."
prerequis: ["diversification"]
lies: ["diversification", "beta", "medaf", "markowitz", "indices-boursiers", "active-passive", "couvrir-un-portefeuille"]
statut: redige
---

Imagine un port rempli de bateaux. Quand la marée monte ou descend, **tous** les bateaux montent ou descendent ensemble : c'est le risque commun. Mais chaque bateau peut aussi avoir son propre problème, une fuite, une voile déchirée : c'est son risque à lui. Avoir beaucoup de bateaux te protège des fuites individuelles, mais jamais de la marée.

## 1. C'est quoi ? 🧩

Le risque d'un placement se découpe en deux parts :

| Part du risque | Définition | Exemples | Diversifiable ? |
|---|---|---|---|
| **Risque systématique** (ou risque de marché) | ce qui touche l'ensemble du marché | récession, hausse des taux, crise financière, pandémie | **non** |
| **Risque spécifique** (ou idiosyncratique) | ce qui touche une seule entreprise ou un petit groupe | échec d'un produit, fraude, procès, départ du dirigeant | **oui**, presque entièrement |

> **En langage de pro :** *systematic risk*, *market risk*, *non-diversifiable risk*, *idiosyncratic risk*, *specific risk*, *diversifiable risk*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **La diversification ne supprime que le risque spécifique** : il reste toujours un plancher de risque (voir [La diversification](/risque-et-portefeuille/diversification)).
- **Le marché ne rémunère, en théorie, que le risque systématique** : prendre un risque spécifique qu'on pourrait éliminer gratuitement n'apporte pas de rendement supplémentaire attendu (voir [Le MEDAF](/risque-et-portefeuille/medaf)).
- **Pour une action isolée, le risque spécifique est souvent la plus grosse part** du risque total.

## 4. Comment ça marche ⚙️

### Le découpage d'une action

Exemple : une action a une volatilité de 30 %. Le marché a une volatilité de 16 %, et l'action a un [bêta](/risque-et-portefeuille/beta) de 1,1 (elle amplifie un peu les mouvements du marché).

- Part systématique de la variance : 1,1² × 16² ÷ 30² ≈ **34 %** du risque total (en variance).
- Part spécifique : environ **66 %**.

Autrement dit, les deux tiers du risque de cette action viennent de sa propre histoire, et une large diversification les fait presque disparaître.

### Ce qui reste après diversification

Plus tu ajoutes de titres différents, plus le risque spécifique se dilue, et plus le portefeuille ressemble au marché. Avec un fonds indiciel mondial de plusieurs milliers d'entreprises, il ne reste pratiquement que le risque systématique.

### Le risque spécifique cache aussi des « perdants extrêmes »

Une étude de Hendrik Bessembinder (2018) sur les actions américaines de 1926 à 2016 a montré que plus de la moitié des actions ont rapporté moins que des bons du Trésor sur leur durée de vie, et qu'environ 4 % des entreprises expliquent à elles seules la totalité de l'enrichissement net du marché [à vérifier à la source]. Choisir quelques titres, c'est prendre le risque de rater les rares gagnants.

## 5. Exemples réels 🌍

- **Risque spécifique** : la fraude d'Enron (2001) ou de Wirecard (2020) a ruiné leurs actionnaires, mais n'a presque pas affecté un investisseur détenant tout le marché.
- **Risque systématique** : en 2008 ou en mars 2020, presque toutes les actions ont chuté ensemble ; diversifier entre actions n'a pas suffi (voir [Les corrélations en temps de crise](/risque-et-portefeuille/correlations-de-crise)).

## 6. Passer à la pratique 🛠️

1. **Élimine le risque spécifique inutile** : préfère des fonds larges à quelques titres si tu ne veux pas faire de la sélection ton métier (voir [Gestion active ou passive](/marches-et-instruments/active-passive)).
2. **Si tu détiens des titres en direct**, limite le poids de chacun (souvent 5 % du portefeuille au plus).
3. **Gère le risque systématique par l'allocation** : la part d'actions par rapport aux placements moins risqués (voir [L'allocation stratégique](/risque-et-portefeuille/allocation-strategique)).
4. **Si tu veux réduire le risque de marché à court terme**, il faut une couverture, pas plus de titres (voir [Couvrir un portefeuille](/risque-et-portefeuille/couvrir-un-portefeuille)).

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Croire qu'avec 20 actions, on est à l'abri d'un krach.**
- **Concentrer son patrimoine dans l'entreprise de son employeur**, qui ajoute un risque spécifique corrélé à son salaire.
- **Attendre une récompense pour un risque spécifique** qu'on aurait pu éliminer.

## 8. Niveau expert 🎓

- **La décomposition par régression.** On estime le risque systématique en régressant les rendements d'un titre sur ceux du marché : le **R²** de la régression donne la part du risque expliquée par le marché, le reste est spécifique.
- **Au-delà du seul marché.** Les modèles multifactoriels découpent le risque systématique en plusieurs sources (taille, valeur, momentum, secteurs, pays…) (voir [Les modèles multifactoriels](/risque-et-portefeuille/multifacteurs)).
- **Le risque spécifique a augmenté** sur certaines périodes : Campbell, Lettau, Malkiel et Xu (2001) ont montré que la volatilité propre aux entreprises américaines avait fortement progressé entre les années 1960 et 1990, ce qui exigeait davantage de titres pour bien se diversifier.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Risque total = risque de marché + risque propre à l'entreprise.
- La diversification efface le second, jamais le premier.
- Le risque de marché se gère par l'allocation ou la couverture.
- Un risque spécifique évitable n'est pas rémunéré.

## Conclusion 🏁

Distinguer ces deux risques, c'est comprendre ce que la diversification peut faire pour toi, et ce qu'elle ne fera jamais. Elle te protège des accidents d'une entreprise, pas des tempêtes du marché. Pour ces dernières, il faut décider combien de risque de marché tu acceptes.

À toi de jouer : pour chaque action que tu détiens en direct, demande-toi quelle part de ton patrimoine disparaîtrait si elle faisait faillite demain.

## Sources 📚

- William F. Sharpe, « Capital Asset Prices », *Journal of Finance*, 1964.
- John L. Evans et Stephen H. Archer, « Diversification and the Reduction of Dispersion », *Journal of Finance*, 1968.
- John Y. Campbell, Martin Lettau, Burton Malkiel et Yexiao Xu, « Have Individual Stocks Become More Volatile? », *Journal of Finance*, 2001.
- Hendrik Bessembinder, « Do Stocks Outperform Treasury Bills? », *Journal of Financial Economics*, 2018.
