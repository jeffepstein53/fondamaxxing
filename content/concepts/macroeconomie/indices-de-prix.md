---
titre: "Indices de prix (IPC, IPCH, CPI, PCE)"
emoji: "🧾"
anglais: "price indices: CPI, HICP, PCE"
sousBranche: inflation-et-prix
ordre: 2
nature: indicateur
niveau: intermediaire
essentiel: false
resume: "Les thermomètres de l'inflation : IPC en France, IPCH dans la zone euro, CPI et PCE aux États-Unis."
prerequis: ["inflation", "indices-base-100"]
lies: ["inflation", "inflation-sous-jacente", "effets-de-base", "glissements", "atelier-inflation", "instituts-statistiques", "obligations-indexees"]
statut: redige
---

Imagine que tu fais tes courses chaque mois avec la même liste : du pain, du lait, de l'essence, un loyer, un abonnement téléphonique, une coupe de cheveux. Si, d'une année à l'autre, cette même liste te coûte 2 % de plus, tes prix ont augmenté de 2 %. Un **indice de prix**, c'est exactement cette liste, mais calculée pour tout un pays, avec des centaines de milliers de prix relevés chaque mois.

## 1. C'est quoi ? 🧩

Un **indice des prix à la consommation** mesure **l'évolution du prix d'un panier fixe de biens et services** achetés par les ménages. L'inflation, c'est sa variation, en général sur un an.

Les principaux indices :

| Indice | Zone | Publié par | Usage principal |
|---|---|---|---|
| **IPC** (indice des prix à la consommation) | France | Insee | revalorisations (SMIC, retraites, livret A…) |
| **IPCH** (indice des prix à la consommation harmonisé) | Union européenne | Eurostat, avec les instituts nationaux | objectif de la BCE, comparaisons entre pays |
| **CPI** (*Consumer Price Index*) | États-Unis | Bureau of Labor Statistics | indexation, obligations indexées américaines |
| **PCE** (*Personal Consumption Expenditures price index*) | États-Unis | Bureau of Economic Analysis | objectif de la Fed |

> **En langage de pro :** *CPI*, *HICP*, *PCE deflator*, *basket*, *weights* (pondérations).

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **C'est le chiffre qui fait bouger les banques centrales**, donc les taux, donc tous les marchés.
- **Il sert à indexer de nombreux revenus** : en France, le SMIC, une partie des retraites et des prestations ; aux États-Unis, les pensions de la sécurité sociale.
- **Il sert à calculer les rendements réels** et les obligations indexées sur l'inflation (voir [Obligations indexées sur l'inflation](/marches-et-instruments/obligations-indexees)).

## 4. Comment ça marche ⚙️

### Le panier et ses pondérations

Chaque poste pèse selon sa part dans les dépenses des ménages. Prenons un panier simplifié :

| Poste | Poids | Hausse des prix sur un an |
|---|---|---|
| Alimentation | 20 % | + 3 % |
| Énergie | 10 % | − 8 % |
| Services (loyers, santé, transport, loisirs…) | 50 % | + 4 % |
| Biens manufacturés | 20 % | + 1 % |

Inflation = 0,2 × 3 + 0,1 × (− 8) + 0,5 × 4 + 0,2 × 1 = **2 %**.

-> Une forte baisse de l'énergie peut masquer une inflation des services nettement plus élevée (voir [Inflation sous-jacente](/macroeconomie/inflation-sous-jacente)).

### La collecte

Les instituts relèvent chaque mois des centaines de milliers de prix dans les magasins, sur Internet, auprès des fournisseurs d'énergie et des bailleurs. L'Insee utilise de plus en plus les données de caisse transmises par la grande distribution.

### Les ajustements de qualité

Quand un téléphone coûte le même prix qu'il y a un an mais qu'il est beaucoup plus puissant, son prix « à qualité constante » a baissé. Les instituts corrigent ces effets de qualité, ce qui explique pourquoi l'inflation mesurée peut différer de l'impression des ménages.

### CPI ou PCE ?

- Le **CPI** suit un panier proche de ce que les ménages paient directement.
- Le **PCE** couvre un champ plus large (y compris les dépenses de santé payées par l'assurance ou l'employeur) et met à jour plus vite les pondérations quand les ménages changent leurs achats.
- Le PCE est en général **un peu plus bas** que le CPI, notamment parce que le logement y pèse moins. La Fed vise 2 % d'inflation PCE.

## 5. Exemples réels 🌍

- **Le logement des propriétaires.** Le CPI américain inclut un « loyer équivalent » imputé aux propriétaires, qui pèse lourd dans l'indice. L'IPCH européen n'inclut pas le coût du logement des propriétaires occupants, ce qui fait débat ; la BCE a annoncé en 2021 vouloir l'intégrer à terme.
- **Le bouclier tarifaire en France.** En 2022, le plafonnement des prix de l'électricité et du gaz a réduit l'inflation mesurée en France par rapport à d'autres pays européens, ce qui montre l'effet des mesures publiques sur les indices [à vérifier à la source : Insee].
- **Les écarts IPC/IPCH.** En France, l'IPCH donne souvent un chiffre un peu différent de l'IPC, à cause de différences de pondération et de champ (par exemple, le traitement des dépenses de santé remboursées).

## 6. Passer à la pratique 🛠️

1. **Identifie l'indice dont on parle** : IPC, IPCH, CPI ou PCE.
2. **Lis le chiffre sur un an et le chiffre mensuel**, ce dernier corrigé des variations saisonnières si possible (voir [Glissements](/fondations/glissements)).
3. **Décompose** : énergie, alimentation, biens, services.
4. **Compare au consensus et à l'objectif** de la banque centrale.
5. **Pour ton budget personnel**, souviens-toi que l'indice est une moyenne : ton inflation personnelle peut être différente (l'Insee propose un simulateur).

## 7. Les erreurs classiques ⚠️

- **Confondre IPC et IPCH** dans les comparaisons européennes.
- **Comparer le CPI américain à l'objectif de la Fed**, qui porte sur le PCE.
- **Croire que l'indice est faux parce qu'il ne correspond pas à son ressenti** : les prix que l'on voit souvent (essence, courses) pèsent plus dans la perception que dans l'indice.

## 8. Niveau expert 🎓

- **Le rapport Boskin.** En 1996, une commission présidée par Michael Boskin a estimé que le CPI américain surestimait l'inflation d'environ 1,1 point par an, notamment à cause des effets de qualité et des substitutions entre produits. Ses conclusions ont conduit à des changements de méthode.
- **Laspeyres et indices chaînés.** Un indice à panier fixe (de type Laspeyres) surestime l'inflation quand les consommateurs se reportent vers les produits devenus relativement moins chers. Les indices chaînés, qui mettent à jour régulièrement les pondérations, limitent ce biais.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- France : IPC ; zone euro : IPCH ; États-Unis : CPI et PCE.
- La Fed vise le PCE, la BCE l'IPCH.
- Décompose toujours l'indice par grandes catégories.
- L'indice est une moyenne : l'inflation de chaque ménage diffère.

## Conclusion 🏁

Les indices de prix sont les thermomètres de l'inflation. Savoir lequel on lit, comment il est construit et ce qui le fait bouger, c'est la base pour comprendre les décisions des banques centrales et les débats sur le pouvoir d'achat.

À toi de jouer : trouve la dernière publication de l'IPC de l'Insee et repère la contribution des services à l'inflation totale.

## Sources 📚

- Insee : méthodologie de l'indice des prix à la consommation.
- Eurostat : IPCH, méthodologie et pondérations.
- U.S. Bureau of Labor Statistics : *CPI Handbook of Methods*.
- Bureau of Economic Analysis : indice des prix PCE.
- M. Boskin et al., *Toward a More Accurate Measure of the Cost of Living*, rapport au Sénat américain, 1996.
- BCE : revue de stratégie 2021.
