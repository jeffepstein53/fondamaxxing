---
titre: "Tableau de bord macro personnel"
emoji: "📊"
anglais: "personal macro dashboard"
sousBranche: analyser-l-actualite
ordre: 8
nature: methode
niveau: expert
essentiel: false
resume: "Un tableau de bord macro rassemble 12 à 20 indicateurs répartis en quelques blocs (croissance, inflation, politique monétaire, conditions financières, risque), chacun avec sa source, sa fréquence et des seuils. Il transforme le flux d'actualité en un diagnostic régulier, comparable dans le temps et peu dépendant de l'humeur."
prerequis: ["regimes-macro", "bases-de-donnees"]
lies: ["regimes-macro", "bases-de-donnees", "pmi-ism", "indicateurs-avances", "inflation-sous-jacente", "courbe-des-taux", "inversion-de-la-courbe", "spread-de-credit", "vix", "indices-de-risque", "analyse-top-down", "note-d-analyste", "signal-et-bruit", "calendrier-economique"]
statut: redige
---

Imagine le tableau de bord d'une voiture : vitesse, niveau d'essence, température, voyants. Tu ne regardes pas des centaines de capteurs, seulement quelques indicateurs bien choisis qui te disent si tout va bien ou s'il faut s'arrêter. Un **tableau de bord macro personnel** fait la même chose pour l'économie : quelques cadrans, toujours les mêmes, lus à intervalles réguliers.

## 1. C'est quoi ? 🧩

Un **tableau de bord macro** est **un ensemble limité d'indicateurs, mis à jour régulièrement, qui résume l'état de l'économie et des marchés et signale les changements de régime**. Il se compose de :

- **blocs thématiques** (croissance, inflation, politique monétaire, conditions financières, risque géopolitique) ;
- **indicateurs** avec leur source et leur fréquence ;
- **seuils** (vert / orange / rouge) définis à l'avance ;
- **règles d'action** : ce qu'on fait quand un seuil est franchi.

> **En langage de pro :** *macro dashboard*, *scorecard*, *traffic lights*, *heatmap*, *regime indicator*, *early warning*, *threshold*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Il évite de réagir à chaque titre** : on regarde les mêmes indicateurs à fréquence fixe.
- **Il rend visible la dérive lente** d'un régime.
- **Il permet de comparer ses conclusions dans le temps** et de s'évaluer.
- **Il oblige à décider à l'avance** de ce qui est préoccupant.

## 4. Comment ça marche ⚙️

### Cinq blocs, quelques indicateurs par bloc

| Bloc | Indicateurs possibles | Fréquence |
|---|---|---|
| **Croissance** | PMI/ISM manufacturier et services, inscriptions hebdomadaires au chômage, ventes au détail, pente de la courbe des taux (dix ans moins trois mois), production industrielle | mensuelle / hebdomadaire |
| **Inflation** | inflation sous-jacente sur trois mois annualisée, anticipations d'inflation (marché et enquêtes), salaires, prix payés des enquêtes | mensuelle |
| **Politique monétaire** | taux directeur, trajectoire anticipée par le marché, taux réel à dix ans, bilan de la banque centrale | par réunion |
| **Conditions financières** | écart de crédit des obligations d'entreprises (notation élevée et haut rendement), dollar, volatilité (VIX), indice de conditions financières | quotidienne |
| **Risques** | indice de risque géopolitique, prix du pétrole et du gaz, tensions de financement | variable |

(Voir [Indices de PMI et ISM](/donnees-et-actualite/pmi-ism), [La courbe des taux](/monnaie-et-taux/courbe-des-taux), [Écart de crédit](/monnaie-et-taux/spread-de-credit), [L'indice de la peur (VIX)](/marches-et-instruments/vix) et [Indices de risque géopolitique](/geopolitique/indices-de-risque).)

### Quelques seuils de référence, à titre d'exemple

Ces repères sont des conventions utilisées dans la pratique, pas des lois [à vérifier à la source] :

| Indicateur | Seuil d'alerte typique | Lecture |
|---|---|---|
| **PMI manufacturier** | sous 50 pendant plusieurs mois | contraction de l'activité |
| **Courbe des taux (dix ans − trois mois)** | négative (inversion) | historiquement associée à un risque accru de récession dans les 12 à 18 mois (voir [Inversion de la courbe des taux](/monnaie-et-taux/inversion-de-la-courbe)) |
| **Règle de Sahm** | moyenne trois mois du taux de chômage supérieure d'au moins 0,5 point au plus bas des douze derniers mois | signal de début de récession, selon l'économiste Claudia Sahm |
| **Écart de crédit du haut rendement** | élargissement rapide, par exemple au-delà de 500 points de base | tension financière |
| **VIX** | durablement au-dessus de 30 | stress élevé |

**Exemple de lecture de la règle de Sahm (chiffres fictifs).** Moyenne trois mois du taux de chômage : 4,2 % ; plus bas des douze derniers mois (moyenne trois mois) : 3,7 %. Écart : 0,5 point : le seuil est atteint, ce qui incite à examiner de plus près l'ensemble du bloc croissance.

### Construire son tableau étape par étape

1. **Limite-toi à 12 à 20 indicateurs.** Au-delà, tu ne lis plus.
2. **Pour chacun, note** : nom, source, identifiant de série (voir [Bases de données](/donnees-et-actualite/bases-de-donnees)), fréquence, unité.
3. **Définis des seuils** vert / orange / rouge **avant** de regarder les chiffres.
4. **Décide du calendrier** : mise à jour hebdomadaire pour les indicateurs rapides, mensuelle pour les autres.
5. **Ajoute une colonne « tendance »** (3 mois) pour voir la direction.
6. **Calcule un score par bloc** (nombre de rouges et d'oranges) et un diagnostic global (voir [Régimes macro](/donnees-et-actualite/regimes-macro)).
7. **Écris une phrase de synthèse** à chaque mise à jour.
8. **Définis des règles d'action** : par exemple « deux blocs en rouge pendant deux mises à jour consécutives déclenchent un réexamen de l'allocation » (voir [Analyse descendante](/donnees-et-actualite/analyse-top-down)).

### Un exemple de tableau (fictif)

| Bloc | Indicateur | Dernière valeur | Seuil rouge | Statut | Tendance (3 mois) |
|---|---|---|---|---|---|
| Croissance | PMI manufacturier | 48,5 | < 48 | orange | ↘ |
| Croissance | Courbe 10 ans − 3 mois | −0,3 point | < 0 | rouge | ↗ |
| Inflation | Sous-jacent 3 mois annualisé | 3,6 % | > 4,0 % | vert | ↘ |
| Politique monétaire | Taux réel à 10 ans | 1,8 % | > 2,5 % | vert | → |
| Conditions financières | Écart crédit haut rendement | 4,2 points | > 5 points | vert | → |
| Risques | VIX | 18 | > 30 | vert | → |

Lecture : un bloc de croissance mitigé (courbe inversée mais PMI proche du seuil), une inflation de fond en recul, des conditions financières calmes. Diagnostic : **ralentissement modéré, pas de stress financier**. Cette conclusion est une hypothèse à reconfirmer à chaque mise à jour.

### Les pièges

- **Trop d'indicateurs** : on perd le fil et on trouve toujours un signal pour confirmer sa thèse.
- **Seuils changés après coup** : on adapte les seuils pour justifier ce qu'on pense.
- **Fausse précision** : un score numérique donne une illusion de rigueur.
- **Lagging indicators** : beaucoup d'indicateurs confirment un régime déjà en cours.
- **Absence d'action** : un tableau de bord qui ne mène à aucune décision n'est qu'un décor.

### L'entretien

Une fois par trimestre, relis le tableau : certains indicateurs ont-ils perdu leur pouvoir informatif ? faut-il en ajouter un sur un risque nouveau (par exemple le crédit privé, l'immobilier commercial) ? As-tu respecté tes règles ? Ce que tu as appris est plus utile que la prochaine prévision.

## 5. Exemples réels 🌍

- **Banques centrales** : elles suivent des tableaux de bord de plusieurs dizaines d'indicateurs, publiés en partie dans leurs bulletins.
- **Gestionnaires macro** : tableaux de bord internes, souvent plus larges.
- **Particuliers avancés** : un tableur mis à jour chaque mois avec quelques séries d'une base publique.

## 6. Passer à la pratique 🛠️

1. **Choisis 12 à 15 indicateurs** répartis dans les cinq blocs.
2. **Crée un tableur** avec les colonnes : bloc, indicateur, source, identifiant, fréquence, dernière valeur, seuil, statut, tendance.
3. **Mets en place une routine** : chaque dimanche pour les indicateurs hebdomadaires, début de mois pour les mensuels.
4. **Écris tes seuils avant de regarder les données** et ne les modifie pas sans justification écrite.
5. **Rédige trois lignes de synthèse** à chaque mise à jour.
6. **Évalue trimestriellement** la pertinence de chaque indicateur.

*Contenu éducatif, pas un conseil en investissement personnalisé. Les valeurs de l'exemple sont fictives ; les seuils sont des conventions à vérifier à la source.*

## 7. Les erreurs classiques ⚠️

- **Collectionner les indicateurs.**
- **Modifier les seuils après coup.**
- **Prendre un score pour une prévision.**
- **Négliger la mise à jour régulière.**
- **Ne pas relier le tableau à une décision.**

## 8. Niveau expert 🎓

- **Indicateurs composites et analyse en composantes principales.** Des indices de conditions financières ou d'activité (par exemple l'indice national d'activité de la Réserve fédérale de Chicago) condensent de nombreuses séries en un seul facteur ; ils réduisent le bruit mais peuvent masquer des divergences.
- **Estimation en temps réel (*nowcasting*).** Des modèles combinent des données de fréquences différentes pour estimer la croissance courante ; la Réserve fédérale d'Atlanta et celle de New York publient des estimations de ce type [à vérifier à la source].
- **Évaluation hors échantillon.** Un indicateur n'a de valeur que s'il aurait fonctionné en temps réel, sur des données non révisées et sur des périodes qui n'ont pas servi à le choisir (voir [Révisions des données](/donnees-et-actualite/revisions)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Peu d'indicateurs, mais toujours les mêmes.
- Seuils écrits avant les données.
- Une phrase de synthèse à chaque mise à jour.
- Un tableau sans action n'est pas un tableau de bord.

## Conclusion 🏁

Un tableau de bord macro personnel est une discipline : il impose de regarder les mêmes choses, au même rythme, avec des critères fixés à froid. C'est l'antidote à l'influence de l'actualité sur le jugement, et la meilleure manière de transformer des connaissances en habitude d'analyse.

À toi de jouer : crée dès aujourd'hui un tableur de douze indicateurs répartis en cinq blocs, avec sources et seuils. Remplis-le, écris trois lignes de synthèse et fixe la date de ta prochaine mise à jour.

## Sources 📚

- Claudia Sahm, « Direct Stimulus Payments to Individuals » (2019), travail à l'origine de la règle de Sahm ; Réserve fédérale de Saint-Louis : série de la règle de Sahm (FRED).
- Federal Reserve Bank of New York : modèle de probabilité de récession fondé sur la courbe des taux ; Federal Reserve Bank of Chicago : *National Financial Conditions Index* et *Chicago Fed National Activity Index*.
- Réserve fédérale d'Atlanta : GDPNow ; Réserve fédérale de New York : *Staff Nowcast*.
- Arturo Estrella et Frederic Mishkin, « Predicting U.S. Recessions: Financial Variables as Leading Indicators », *Review of Economics and Statistics*, 1998.
