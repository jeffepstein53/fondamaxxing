---
titre: "Lignes de tendance et canaux"
emoji: "📐"
anglais: "trendlines and channels"
sousBranche: tendances-et-structure
ordre: 3
nature: methode
niveau: debutant
essentiel: false
resume: "Une droite qui relie au moins deux creux (tendance haussière) ou deux sommets (baissière) matérialise la pente d'une tendance. Une seconde droite parallèle dessine un canal. Leur cassure signale un changement de rythme, pas forcément un retournement."
prerequis: ["tendance"]
lies: ["tendance", "supports-resistances", "structure-de-marche", "fausses-cassures", "echelle-logarithmique", "pullbacks", "moyennes-mobiles", "triangles-drapeaux-biseaux"]
statut: redige
---

Imagine que tu poses une règle le long d'une pente de montagne pour mesurer son inclinaison. Si tu la poses sur les points bas du terrain, tu as la ligne « plancher » du chemin. Si le terrain remonte régulièrement, la règle montre la pente moyenne. Une ligne de tendance fait cela pour le prix : elle matérialise la pente d'une montée ou d'une descente.

## 1. C'est quoi ? 🧩

Une **ligne de tendance** est **une droite tracée sur un graphique** :

- **en tendance haussière**, elle relie au moins **deux creux** successifs (et reste sous le prix) : c'est un **support dynamique** ;
- **en tendance baissière**, elle relie au moins **deux sommets** successifs (et reste au-dessus du prix) : c'est une **résistance dynamique**.

Un **canal** est formé par la ligne de tendance et une **parallèle** tracée par les sommets (ou les creux) opposés : le prix évolue entre les deux bords.

> **En langage de pro :** *trendline*, *channel*, *ascending / descending trendline*, *trendline break*, *fan principle*, *regression channel*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elle quantifie la pente** d'une tendance : une montée raide est plus fragile qu'une montée régulière.
- **Elle donne un niveau dynamique** où placer un stop ou un point d'entrée sur repli.
- **Sa cassure alerte** que le rythme change.
- **Elle structure la lecture visuelle** d'un graphique.

## 4. Comment ça marche ⚙️

### Comment la tracer

1. **Repère deux creux** (pour une tendance haussière) à des endroits significatifs.
2. **Relie-les** par une droite.
3. **Un troisième contact** (le prix rebondit sur la droite) **confirme** la ligne : deux points ne font qu'une hypothèse.
4. **Ajuste si besoin** : les mèches ou les corps ? Utilise un critère constant.
5. **Trace la parallèle** passant par le sommet intermédiaire pour obtenir le canal.

### Un exemple chiffré

Creux à 100 (jour 0) et 106 (jour 10).

- Pente = (106 − 100) ÷ 10 = **0,6 par jour**.
- Valeur de la droite au jour 20 : 100 + 0,6 × 20 = **112**.
- Si le prix clôture sous 112 au jour 20, la ligne est cassée.

### Plus la pente est raide, plus elle est fragile

Une tendance trop verticale ne peut pas durer : elle est cassée à la moindre pause. Les praticiens redessinent alors une ligne moins pentue, ce qui illustre le principe « en éventail » (*fan principle*) : après la première cassure, une deuxième ligne moins raide est tracée, puis une troisième ; la cassure de la troisième est considérée comme plus significative.

### Échelle logarithmique

Sur plusieurs années, une ligne tracée en échelle **arithmétique** n'a pas le même sens que sur une échelle **logarithmique** : en log, une pente constante correspond à une croissance en **pourcentage** constante (voir [Échelle logarithmique](/fondations/echelle-logarithmique)).

### Que signifie la cassure ?

- La cassure d'une ligne de tendance haussière peut signaler un **ralentissement** (le prix passe en range), une **correction** plus profonde, ou un **retournement**.
- Beaucoup de cassures sont des **fausses cassures** (voir [Cassures et fausses cassures](/analyse-technique/fausses-cassures)).
- Un indice plus fiable est la **cassure du dernier creux significatif** (voir [Structure de marché](/analyse-technique/structure-de-marche)).

### Les limites

- **Subjectivité** : deux analystes ne tracent pas la même ligne.
- **Tracé après coup** : on trace toujours plus facilement une ligne sur un graphique déjà fait.
- **Sensibilité à l'échelle** et à l'unité de temps.

## 5. Exemples réels 🌍

- **Les grands marchés haussiers** (actions américaines depuis 2009) montrent des lignes de tendance de long terme respectées plusieurs années, puis cassées lors de corrections profondes comme en 2020 et en 2022.
- **Le Forex.** Les canaux sont très utilisés sur des paires comme EUR/USD.
- **Les cryptoactifs** ont des canaux très larges, avec des cassures violentes.

## 6. Passer à la pratique 🛠️

1. **Trace sur des échelles longues d'abord** (hebdomadaire).
2. **Exige au moins trois contacts** pour considérer une ligne comme solide.
3. **Utilise l'échelle logarithmique** pour le long terme.
4. **Ne redessine pas à chaque bougie** pour « suivre » le prix.
5. **Place tes stops de façon logique** : légèrement sous la ligne, en tenant compte de l'ATR (voir [L'ATR](/analyse-technique/atr)).
6. **Attends une clôture au-delà** de la ligne avant de conclure à une cassure.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Tracer la ligne pour qu'elle colle à l'idée qu'on s'est faite.**
- **Considérer chaque contact comme une garantie de rebond.**
- **Ignorer la pente** : une ligne trop raide est vouée à céder.
- **Confondre cassure de ligne et retournement de tendance.**

## 8. Niveau expert 🎓

- **Droites de régression.** Les canaux de régression linéaire (avec bandes à ± 2 écarts-types) remplacent le tracé manuel par un calcul objectif, au prix d'un recalcul à chaque bougie.
- **Détection objective.** Lo, Mamaysky et Wang (2000) utilisent des techniques non paramétriques pour identifier objectivement des figures et des tendances.
- **Cassure et retest.** Après la cassure d'une ligne, le retest par en dessous (la ligne devient résistance) est un schéma courant mais pas systématique.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Deux points tracent une droite, trois la confirment.
- Une pente trop raide est fragile.
- Utilise l'échelle logarithmique sur le long terme.
- Une cassure de ligne est un avertissement, pas un retournement.

## Conclusion 🏁

Les lignes de tendance sont un outil simple et visuel, mais subjectif : elles décrivent plus qu'elles ne prédisent. Elles aident à lire le rythme d'une tendance et à repérer son essoufflement, à condition de les tracer avec des règles constantes, et de les confirmer par la structure et le volume.

À toi de jouer : sur un graphique hebdomadaire en échelle logarithmique, trace la ligne de tendance qui relie les trois derniers creux importants d'un indice.

## Sources 📚

- John Murphy, *Technical Analysis of the Financial Markets* (1999).
- Robert Edwards et John Magee, *Technical Analysis of Stock Trends* (1948).
- Andrew Lo, Harry Mamaysky et Jiang Wang, « Foundations of Technical Analysis », *Journal of Finance*, 2000.
- Thomas Bulkowski, *Encyclopedia of Chart Patterns* (3ᵉ édition, 2021).
