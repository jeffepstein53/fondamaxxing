---
titre: "Bases de données des banques centrales (FRED, BCE)"
emoji: "🗃️"
anglais: "central bank and public databases (FRED, ECB)"
sousBranche: sources
ordre: 3
nature: acteur
niveau: intermediaire
essentiel: false
resume: "Des portails gratuits comme FRED (Réserve fédérale de Saint-Louis) ou le portail de données de la BCE rassemblent des centaines de milliers de séries économiques, téléchargeables et traçables. Savoir les interroger, repérer les unités, les ajustements saisonniers et les versions évite la plupart des erreurs de manipulation."
prerequis: ["verifier-une-source"]
lies: ["verifier-une-source", "instituts-statistiques", "publications-internationales", "revisions", "glissements", "cvs", "indices-base-100", "lire-un-graphique", "tableau-de-bord", "calendrier-economique", "indices-de-prix"]
statut: redige
---

Imagine une immense bibliothèque où chaque livre est une série de chiffres, rangée par thème, avec la fiche d'identité de chaque livre : qui l'a écrit, quand, dans quelle unité, avec quelle mise à jour. Un analyste qui sait y trouver rapidement un chiffre, le comparer et le tracer gagne un temps considérable. Les **bases de données économiques publiques** sont cette bibliothèque.

## 1. C'est quoi ? 🧩

Une **base de données économique** est **un portail qui regroupe des séries statistiques (macroéconomie, finance, démographie) provenant de plusieurs institutions, dans un format commun et téléchargeable**. Les plus utiles :

| Portail | Éditeur | Contenu principal |
|---|---|---|
| **FRED** (Federal Reserve Economic Data) | Banque de réserve fédérale de Saint-Louis | des centaines de milliers de séries américaines et internationales : taux, inflation, emploi, PIB, monnaie, change |
| **ALFRED** | idem | versions successives (« vintages ») des séries, telles qu'elles étaient publiées à chaque date |
| **ECB Data Portal** (ancien « Statistical Data Warehouse ») | Banque centrale européenne | statistiques monétaires, bancaires, taux, change, comptes de la zone euro |
| **Eurostat Database** | Eurostat | comptes nationaux, prix, emploi, commerce de l'Union européenne |
| **Webstat** | Banque de France | séries monétaires et financières, balance des paiements |
| **IMF Data (IFS, WEO)** | FMI | statistiques financières internationales, projections macroéconomiques |
| **World Bank Open Data** | Banque mondiale | indicateurs de développement |
| **BIS Data Portal** | Banque des règlements internationaux | crédit, dette, taux de change effectifs, marchés dérivés |
| **OECD Data Explorer** | OCDE | statistiques comparatives des pays membres |

> **En langage de pro :** *time series*, *series ID*, *vintage*, *seasonally adjusted (SA / NSA)*, *frequency*, *API*, *units transformation*, *data revision*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elles donnent un accès gratuit à des données de qualité** et traçables.
- **Elles évitent de recopier des chiffres** à partir d'un article ou d'une capture d'écran.
- **Elles permettent de construire ses propres graphiques et indicateurs** (voir [Tableau de bord macro personnel](/donnees-et-actualite/tableau-de-bord)).
- **Elles conservent l'historique des révisions**, utile pour éviter les biais de rétrospective.

## 4. Comment ça marche ⚙️

### Anatomie d'une série

Chaque série porte :

- un **identifiant** unique (par exemple, sur FRED : `UNRATE` pour le taux de chômage américain, `FEDFUNDS` pour le taux effectif des fonds fédéraux, `DGS10` pour le rendement des bons du Trésor à dix ans, `CPIAUCSL` pour l'indice des prix à la consommation américain corrigé des variations saisonnières [à vérifier à la source pour les identifiants actuels]) ;
- une **fréquence** (quotidienne, mensuelle, trimestrielle, annuelle) ;
- une **unité** (niveau, pourcentage, indice base 100, milliards de dollars) ;
- un **traitement saisonnier** (corrigé ou non) ;
- la **source** d'origine et les **dates** de mise à jour.

### Les transformations utiles

Les portails permettent de transformer une série sans tableur : variation par rapport à l'année précédente, variation par rapport à la période précédente, indice base 100, moyenne mobile, changement de fréquence.

**Un exemple de calcul manuel.** Un indice de prix (base 100) vaut **300** aujourd'hui et valait **288** douze mois plus tôt. Le glissement annuel est : 300 ÷ 288 − 1 = **4,17 %** (voir [Glissement annuel, mensuel, annualisé](/fondations/glissements) et [Indices base 100](/fondations/indices-base-100)).

### Les pièges de manipulation

| Piège | Conséquence | Remède |
|---|---|---|
| **Mélanger séries corrigées et non corrigées** | variations saisonnières prises pour des tendances | vérifier « SA » ou « NSA » dans le titre de la série |
| **Ignorer l'unité** | confusion entre milliers, millions, pourcentages | lire les métadonnées |
| **Comparer des séries de fréquences différentes** | décalages artificiels | convertir la fréquence (moyenne ou fin de période) |
| **Utiliser une série révisée pour évaluer une décision passée** | biais de rétrospective | utiliser les vintages (ALFRED) |
| **Séries interrompues ou redéfinies** | rupture dans l'historique | lire les notes de la série |
| **Mauvaise année de base** | niveaux non comparables | passer à un indice commun |

### Interroger par programme (API)

Beaucoup de portails offrent une interface de programmation (API) qui permet de récupérer des séries dans un tableur ou un langage de programmation. FRED exige une clé gratuite ; la BCE et Eurostat proposent aussi leurs interfaces. Cela permet d'automatiser la mise à jour d'un tableau de bord [à vérifier à la source pour les modalités actuelles].

### Bonnes pratiques

1. **Note l'identifiant et la date de téléchargement** de chaque série.
2. **Garde une copie locale** des données utilisées dans une analyse, pour la reproductibilité.
3. **Lis les notes de la série** : changement de méthode, interruption.
4. **Vérifie la cohérence** : un chiffre de FRED correspond au chiffre du communiqué de l'institut ?
5. **Documente tes transformations** : formule, période, paramètres.

## 5. Exemples réels 🌍

- **Comparer la politique monétaire** : tracer ensemble les taux directeurs de la Fed et de la BCE depuis 2000 sur un même graphique.
- **Courbe des taux** : récupérer les rendements des bons du Trésor à différentes maturités et calculer l'écart dix ans moins deux ans.
- **Comparer l'inflation** de plusieurs pays avec la même définition (indice harmonisé).

## 6. Passer à la pratique 🛠️

1. **Crée un compte gratuit** sur le portail de ton choix si besoin.
2. **Cherche une série** (par exemple le taux de chômage) et lis sa fiche : fréquence, unité, ajustement, source.
3. **Télécharge-la** et trace-la avec une échelle adaptée (voir [Lire un graphique](/fondations/lire-un-graphique)).
4. **Transforme-la** en variation annuelle et compare à celle du communiqué.
5. **Combine deux séries** (par exemple inflation et taux directeur) pour calculer un taux réel.
6. **Sauvegarde ta feuille** avec les identifiants et les dates.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Copier un chiffre sans noter l'identifiant ni la date.**
- **Mélanger corrigé et non corrigé.**
- **Oublier l'unité et la fréquence.**
- **Analyser le passé avec des données révisées en croyant qu'elles étaient disponibles alors.**
- **Faire confiance aveuglément à une série interrompue.**

## 8. Niveau expert 🎓

- **Vintages et analyse en temps réel.** ALFRED et des bases de données en temps réel (par exemple de la Réserve fédérale de Philadelphie) conservent les versions successives de séries comme le PIB. Les études de politique monétaire fondées sur des données révisées surestiment parfois la capacité des décideurs à reconnaître la situation à l'époque (Orphanides, 2001).
- **Harmonisation internationale.** Comparer des pays suppose des séries construites avec les mêmes concepts ; les portails de l'OCDE, du FMI et d'Eurostat fournissent des versions harmonisées, avec des écarts avec les séries nationales.
- **Automatisation et qualité.** Un script qui télécharge automatiquement doit contrôler les ruptures de séries, les valeurs manquantes et les changements d'unité.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Série = identifiant + unité + fréquence + ajustement.
- Garde une trace de chaque téléchargement.
- Utilise les vintages pour évaluer le passé.
- Compare avec le communiqué d'origine.

## Conclusion 🏁

Les bases de données publiques sont un outil gratuit et puissant. Elles demandent de la rigueur, mais récompensent largement : on peut vérifier, comparer, tracer et construire ses propres indicateurs au lieu de dépendre des graphiques des autres.

À toi de jouer : trouve sur FRED ou sur le portail de la BCE la série du taux directeur et celle de l'inflation, convertis l'inflation en glissement annuel si besoin, puis calcule le taux directeur réel. Que vaut-il aujourd'hui, et comment a-t-il évolué depuis 2015 ?

## Sources 📚

- Banque de réserve fédérale de Saint-Louis : FRED et ALFRED, documentation.
- Banque centrale européenne : *ECB Data Portal*, documentation ; Eurostat : *Eurostat Database*.
- Dean Croushore et Tom Stark, « A Real-Time Data Set for Macroeconomists », *Journal of Econometrics*, 2001.
- Athanasios Orphanides, « Monetary Policy Rules Based on Real-Time Data », *American Economic Review*, 2001.
