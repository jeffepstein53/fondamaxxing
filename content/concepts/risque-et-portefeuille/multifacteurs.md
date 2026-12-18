---
titre: "Les modèles multifactoriels"
emoji: "🧬"
anglais: "multi-factor models and factor investing"
sousBranche: theories
ordre: 5
nature: theorie
niveau: expert
essentiel: false
resume: "Au-delà du seul marché, plusieurs « facteurs » (taille, valeur, momentum, qualité, faible volatilité…) expliquent les différences de rendement entre actions. Ils servent à analyser les gérants et à construire des portefeuilles."
prerequis: ["medaf", "alpha"]
lies: ["medaf", "alpha", "beta", "styles-d-investissement", "etf", "active-passive", "risque-systematique-specifique", "efficience-des-marches"]
statut: redige
---

Imagine que tu veux comprendre pourquoi certains élèves ont de meilleures notes. Une seule explication (« le temps de travail ») en explique une partie. Mais en ajoutant d'autres facteurs, comme le sommeil, l'alimentation ou l'aide à la maison, tu comprends beaucoup mieux les écarts. Les **modèles multifactoriels** font la même chose pour les rendements des actions.

## 1. C'est quoi ? 🧩

Un **modèle multifactoriel** explique le rendement d'un placement par son exposition à **plusieurs sources de risque et de rendement communes**, appelées **facteurs**, au lieu du seul marché comme dans le [MEDAF](/risque-et-portefeuille/medaf).

Les facteurs les plus étudiés pour les actions :

| Facteur | Idée | En anglais |
|---|---|---|
| Marché | le risque d'ensemble du marché | market |
| Taille | les petites capitalisations ont historiquement rapporté davantage que les grandes, sur longue période | size (SMB) |
| Valeur | les actions « bon marché » au regard de leurs fondamentaux ont historiquement battu les actions « chères » | value (HML) |
| Momentum | les actions qui ont le plus monté sur les 12 derniers mois ont eu tendance à continuer à court terme | momentum |
| Rentabilité / qualité | les entreprises très rentables et solides ont été mieux rémunérées | profitability (RMW), quality |
| Investissement | les entreprises qui investissent prudemment ont fait mieux que celles qui investissent agressivement | investment (CMA) |
| Faible volatilité | les actions peu volatiles ont eu de meilleurs rendements ajustés du risque | low volatility |

> **En langage de pro :** *factor model*, *Fama-French three/five-factor model*, *Carhart four-factor*, *factor investing*, *smart beta*, *factor zoo*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Ils expliquent beaucoup mieux les rendements que le seul marché.**
- **Ils démasquent le faux alpha** : une grande partie de la surperformance de certains gérants n'est qu'une exposition à des facteurs connus (voir [L'alpha](/risque-et-portefeuille/alpha)).
- **Ils ont créé une industrie** : les fonds et ETF « smart beta » ou factoriels, qui offrent ces expositions à moindre coût (voir [Les ETF](/marches-et-instruments/etf)).

## 4. Comment ça marche ⚙️

### Décomposer la performance d'un fonds

Exemple : un fonds a rapporté 10 % sur un an. Taux sans risque : 3 %. Une régression montre qu'il a un bêta de 1 au marché, une exposition de 0,3 au facteur taille et de 0,5 au facteur valeur. Cette année-là, le marché a rapporté 5 % de plus que le sans risque, le facteur taille 2 % et le facteur valeur 3 %.

**Rendement expliqué** = 3 + 1 × 5 + 0,3 × 2 + 0,5 × 3 = **10,1 %**

L'alpha est donc d'environ **− 0,1 %** : la performance du fonds s'explique entièrement par ses facteurs, que l'on peut obtenir bien moins cher.

### Les grands modèles

- **Fama et French, 3 facteurs (1993)** : marché, taille, valeur.
- **Carhart, 4 facteurs (1997)** : ajoute le momentum.
- **Fama et French, 5 facteurs (2015)** : marché, taille, valeur, rentabilité, investissement.

### Pourquoi ces primes existeraient-elles ?

Deux grandes explications s'opposent, et le débat n'est pas tranché :

- **Le risque** : ces actions sont plus risquées d'une façon que le bêta ne capte pas (entreprises fragiles en récession, par exemple), donc elles doivent rapporter plus.
- **Le comportement** : les investisseurs font des erreurs systématiques (surréaction, sous-réaction, attrait pour les « belles histoires ») que d'autres exploitent (voir [Le débat sur l'efficience des marchés](/histoire-et-cadre/debat-efficience)).

## 5. Exemples réels 🌍

- **Les fonds factoriels** permettent d'investir sur la valeur, le momentum, la qualité ou la faible volatilité via des indices transparents (voir [Les styles d'investissement](/marches-et-instruments/styles-d-investissement)).
- **La longue traversée du désert de la valeur.** Le facteur valeur a nettement sous-performé pendant une grande partie des années 2010, avant un rebond en 2021-2022 : une prime de long terme peut disparaître pendant plus d'une décennie [à vérifier à la source].
- **L'analyse des gérants.** Les sélectionneurs de fonds régressent les performances sur les facteurs pour savoir ce qu'ils paient vraiment.

## 6. Passer à la pratique 🛠️

1. **Commence par le marché** : un fonds indiciel large capte l'essentiel ; les facteurs sont un raffinement.
2. **Si tu ajoutes des facteurs**, comprends les longues périodes de sous-performance possibles et engage-toi sur la durée.
3. **Diversifie entre facteurs** plutôt que de parier sur un seul.
4. **Compare les frais** : une exposition factorielle ne justifie pas des frais de gestion active.
5. **Analyse tes fonds actifs** : leur performance s'explique-t-elle par des facteurs simples ?

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Choisir un facteur parce qu'il a bien marché récemment.**
- **Croire qu'une prime historique est garantie à l'avenir.**
- **Abandonner un facteur au milieu d'une mauvaise période**, et rater son rebond.
- **Prendre un facteur pour de l'alpha.**

## 8. Niveau expert 🎓

- **Le « zoo » des facteurs.** Harvey, Liu et Zhu (2016) ont recensé plusieurs centaines de facteurs publiés et proposé d'exiger des seuils statistiques bien plus élevés, car beaucoup résultent probablement du hasard et de la recherche intensive dans les mêmes données.
- **L'effet de la publication.** McLean et Pontiff (2016) ont montré que le rendement de nombreuses anomalies baisse nettement après leur publication, signe que les investisseurs les exploitent ou qu'elles étaient en partie dues au hasard.
- **Les modèles de risque factoriels** (type Barra) décomposent le risque d'un portefeuille en facteurs de style, de secteur et de pays, outil quotidien des gérants institutionnels.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Plusieurs facteurs expliquent mieux les rendements que le seul marché.
- Beaucoup de « talent » est en réalité une exposition factorielle.
- Les primes factorielles peuvent disparaître pendant des années.
- Si tu en utilises, diversifie et tiens la durée.

## Conclusion 🏁

Les modèles multifactoriels ont transformé la gestion : ils ont montré qu'une grande partie de ce qu'on appelait talent était en fait l'exposition à quelques sources de rendement connues. Pour l'investisseur, ils sont à la fois un outil d'analyse redoutable et une tentation : les primes existent peut-être, mais elles se méritent par la patience.

À toi de jouer : pour un fonds actif que tu détiens, cherche son style (valeur, croissance, taille) et compare sa performance à celle d'un indice du même style.

## Sources 📚

- Eugene Fama et Kenneth French, « Common Risk Factors in the Returns on Stocks and Bonds », *Journal of Financial Economics*, 1993.
- Mark Carhart, « On Persistence in Mutual Fund Performance », *Journal of Finance*, 1997.
- Eugene Fama et Kenneth French, « A Five-Factor Asset Pricing Model », *Journal of Financial Economics*, 2015.
- Campbell Harvey, Yan Liu et Heqing Zhu, « … and the Cross-Section of Expected Returns », *Review of Financial Studies*, 2016.
- R. David McLean et Jeffrey Pontiff, « Does Academic Research Destroy Stock Return Predictability? », *Journal of Finance*, 2016.
