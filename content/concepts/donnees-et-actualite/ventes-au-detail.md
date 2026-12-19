---
titre: "Ventes au détail"
emoji: "🛍️"
anglais: "retail sales"
sousBranche: calendrier-et-indicateurs
ordre: 5
nature: indicateur
niveau: intermediaire
essentiel: false
resume: "Les ventes au détail mesurent ce que les consommateurs dépensent en biens dans les magasins et en ligne. Publiées mensuellement, elles sont souvent en valeur, donc influencées par les prix : sans les déflater, on confond hausse des prix et hausse des volumes. Le « groupe de contrôle » aide à isoler ce qui nourrit le PIB."
prerequis: ["calendrier-economique", "nominal-et-reel"]
lies: ["consommation-et-epargne", "indices-de-prix", "nominal-et-reel", "effet-richesse", "consensus-et-surprise", "signal-et-bruit", "enquetes-de-confiance", "nfp", "cvs", "composantes-du-pib", "pib-reel", "calendrier-economique"]
statut: redige
---

Imagine un commerçant qui note chaque soir sa recette. Si elle augmente de 5 %, est-ce parce qu'il vend plus d'articles, ou parce qu'il a augmenté ses prix de 5 % ? Sans le savoir, il ne peut pas dire si son magasin se porte mieux. Les **ventes au détail** posent la même question à l'échelle d'un pays.

## 1. C'est quoi ? 🧩

Les **ventes au détail** (*retail sales*) sont **un indicateur mensuel du montant des achats de biens (et parfois de restauration) effectués par les consommateurs auprès des commerces**. Selon les pays :

| Pays / zone | Source | Particularités |
|---|---|---|
| **États-Unis** | Census Bureau (enquête mensuelle sur le commerce de détail) | publiée vers la mi-mois ; en **valeur** (dollars courants) ; inclut automobiles, stations-service, restauration |
| **Zone euro** | Eurostat | en **volume** (corrigé des prix) ; sans l'automobile |
| **France** | INSEE | consommation des ménages en biens, en volume |
| **Royaume-Uni** | Office for National Statistics | volumes, avec ou sans carburants |
| **Chine** | Bureau national de la statistique | ventes au détail de biens de consommation |

La consommation des ménages représente environ les deux tiers du PIB américain ; les ventes au détail couvrent seulement les **biens** (et une partie de la restauration), pas les services (logement, santé, transports, loisirs), qui pèsent plus de la moitié de la consommation [à vérifier à la source].

> **En langage de pro :** *retail sales*, *control group*, *headline vs ex-autos / ex-gas*, *nominal vs real*, *seasonal adjustment*, *e-commerce / non-store retailers*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elles renseignent sur la dynamique de la consommation**, moteur principal de nombreuses économies.
- **Elles réagissent rapidement** aux revenus, au crédit, à la confiance, aux prix.
- **Elles alimentent le calcul du PIB** (voir [Composantes du PIB](/macroeconomie/composantes-du-pib)).
- **Elles sont très volatiles**, donc source de fausses alertes.

## 4. Comment ça marche ⚙️

### Nominal ou réel ?

Les États-Unis publient les ventes **en valeur** : un chiffre de +0,6 % comprend à la fois la hausse des prix et celle des volumes. Si les prix des biens vendus augmentent de 0,4 % sur le mois, la hausse **en volume** (réelle) est d'environ (1,006 ÷ 1,004) − 1 ≈ **+0,2 %**. En période d'inflation élevée, des ventes nominales en hausse peuvent masquer des volumes en baisse (voir [Valeurs nominales et valeurs réelles](/fondations/nominal-et-reel)).

### Total, hors automobile, hors carburants, « groupe de contrôle »

Le chiffre total est sensible à des postes volatils :

- **Automobiles** : gros montants, variations liées aux incitations et aux stocks.
- **Stations-service** : reflètent surtout le prix de l'essence.
- **Matériaux de construction, restauration** : selon les besoins.

Le **groupe de contrôle** (*control group*) exclut l'automobile, les stations-service, les matériaux de construction et la restauration : il isole les achats « de fond » qui s'intègrent le plus directement à l'estimation de la consommation du PIB. Les analystes le surveillent plus que le total.

### Les facteurs qui expliquent les ventes

1. **Revenus réels** : emploi, salaires, inflation (voir [Rapport sur l'emploi américain (NFP)](/donnees-et-actualite/nfp)).
2. **Richesse** : effet richesse des actions et de l'immobilier (voir [Effet richesse](/macroeconomie/effet-richesse)).
3. **Crédit et taux** : cartes, prêts, conditions de financement.
4. **Confiance** (voir [Enquêtes de confiance](/donnees-et-actualite/enquetes-de-confiance)).
5. **Événements ponctuels** : météo, calendrier de fêtes, jours de soldes, aides publiques, cyberattaques ou pannes de systèmes.
6. **Prix** : inflation des biens.

### Les effets de calendrier

Le nombre de jours ouvrables, les jours fériés, le calendrier des soldes, les fêtes de fin d'année et les événements comme le « Black Friday » déplacent les achats d'un mois sur l'autre. Les corrections saisonnières tentent de les neutraliser, avec des imperfections (voir [Données corrigées des variations saisonnières](/fondations/cvs)).

### La volatilité et les révisions

Les ventes au détail sont **bruitées** et fréquemment révisées. Un mois de forte baisse suivi d'une révision à la hausse n'est pas rare. Il faut donc lire une moyenne sur trois mois et regarder la révision du mois précédent (voir [Séparer le signal du bruit](/donnees-et-actualite/signal-et-bruit)).

### Un cas fictif de lecture

| Mesure | Résultat | Consensus |
|---|---|---|
| Ventes au détail totales | +0,6 % | +0,3 % |
| Hors automobile | +0,2 % | +0,3 % |
| Groupe de contrôle | +0,1 % | +0,3 % |
| Révision du mois précédent | −0,2 point | |

**Lecture.** Le total bat les attentes, mais l'automobile explique l'essentiel de l'écart ; le groupe de contrôle, qui compte pour le PIB, déçoit et le mois précédent est révisé en baisse. La conclusion prudente : le titre est trompeur, la consommation de fond est plus faible qu'annoncé.

### Les limites de l'indicateur

- **Biens seulement** : le basculement vers les services (voyages, loisirs) échappe en grande partie à l'indicateur.
- **Ventes en ligne** : prises en compte, mais avec des difficultés de classification.
- **Nominal** : sensible aux prix, d'où l'importance de comparer à l'inflation des biens.
- **Aucune information sur la répartition** : une moyenne peut cacher des disparités entre ménages (voir [Inégalités de revenus et de patrimoine](/macroeconomie/inegalites)).

## 5. Exemples réels 🌍

- **Fin 2021 - 2022** : des ventes nominales élevées dans un contexte d'inflation forte, alors que les volumes étaient plus modestes.
- **Après la pandémie** : un basculement des dépenses des services vers les biens (2020-2021), puis un rééquilibrage.
- **Chine** : les ventes au détail sont suivies comme indicateur de la confiance des ménages et de la demande intérieure.

## 6. Passer à la pratique 🛠️

1. **Regarde le total, le hors-automobile et le groupe de contrôle.**
2. **Déflate** le chiffre avec l'inflation des biens quand c'est possible.
3. **Compare à la moyenne sur trois mois** et à la révision.
4. **Relie à l'emploi, au crédit et à la confiance.**
5. **Note les effets ponctuels** (météo, jours fériés, prix de l'essence).
6. **Ne conclus pas sur un seul mois.**

*Contenu éducatif, pas un conseil en investissement personnalisé. Le cas de la section 4 est fictif.*

## 7. Les erreurs classiques ⚠️

- **Confondre valeur et volume.**
- **Se fier au total sans regarder le groupe de contrôle.**
- **Oublier les révisions.**
- **Surinterpréter un mois isolé.**
- **Négliger les services.**

## 8. Niveau expert 🎓

- **Passage au PIB.** Les ventes au détail sont déflatées par des indices de prix spécifiques, puis combinées aux dépenses de services pour estimer la consommation ; le lien entre le chiffre mensuel et l'estimation finale de la consommation est imparfait.
- **Données alternatives.** Les données de cartes bancaires et de transactions permettent des estimations plus rapides, avec des biais de couverture.
- **Élasticité aux revenus et à la richesse.** Les ménages ajustent leur consommation avec retard et partiellement aux variations de richesse ; le taux d'épargne amortit ou amplifie les fluctuations (voir [Consommation et épargne des ménages](/macroeconomie/consommation-et-epargne)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Valeur n'est pas volume.
- Le groupe de contrôle compte plus que le total.
- Moyenne sur trois mois.
- Les services échappent à l'indicateur.

## Conclusion 🏁

Les ventes au détail sont un indicateur utile mais bruité : elles disent beaucoup de la consommation de biens, pas de toute la consommation. Bien lues, avec déflation, groupe de contrôle et révisions, elles éclairent l'état de la demande des ménages.

À toi de jouer : prends la dernière publication de ventes au détail de ton pays, sépare le total, le hors-automobile et le groupe de contrôle, puis déflate-le avec l'inflation des biens. Le volume a-t-il progressé ?

## Sources 📚

- U.S. Census Bureau : *Advance Monthly Retail Trade Report* et notes méthodologiques.
- Eurostat : *Retail trade volume* ; INSEE : consommation des ménages en biens ; Office for National Statistics : *Retail sales*.
- U.S. Bureau of Economic Analysis : consommation des ménages (comptes nationaux).
- Banque de réserve fédérale de Saint-Louis (FRED) : séries de ventes au détail.
