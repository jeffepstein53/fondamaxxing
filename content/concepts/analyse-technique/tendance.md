---
titre: "Tendance haussière, baissière, range"
emoji: "🧭"
anglais: "uptrend, downtrend and range"
sousBranche: tendances-et-structure
ordre: 1
nature: concept
niveau: debutant
essentiel: true
resume: "Un marché monte, baisse ou oscille sans direction. Repérer lequel de ces trois états domine, sur quelle échelle de temps, est la première question de toute analyse technique."
prerequis: ["types-de-graphiques"]
lies: ["types-de-graphiques", "supports-resistances", "lignes-de-tendance", "structure-de-marche", "moyennes-mobiles", "pullbacks", "theorie-de-dow", "unites-de-temps", "fausses-cassures"]
statut: redige
---

Imagine un randonneur sur une montagne. Parfois il monte de façon régulière, avec de petites pauses ; parfois il descend ; parfois il arpente un plateau en allant d'un côté à l'autre sans prendre ni perdre d'altitude. Les prix font exactement cela. Savoir dans quelle situation se trouve le randonneur est la première chose à faire avant de décider quoi que ce soit.

## 1. C'est quoi ? 🧩

Un marché se trouve toujours dans l'un de ces trois états :

| État | Définition courante | Description |
|---|---|---|
| **Tendance haussière** | suite de **sommets plus hauts** et de **creux plus hauts** | les acheteurs gagnent du terrain |
| **Tendance baissière** | suite de **sommets plus bas** et de **creux plus bas** | les vendeurs dominent |
| **Range** (ou **consolidation**) | prix qui oscillent entre un **plafond** et un **plancher** sans direction nette | équilibre entre acheteurs et vendeurs |

Cette définition vient de la **théorie de Dow** (voir [Théorie de Dow](/analyse-technique/theorie-de-dow)). La tendance dépend de l'**échelle de temps** : un marché peut monter sur un an et baisser sur une semaine (voir [Unités de temps](/analyse-technique/unites-de-temps)).

> **En langage de pro :** *uptrend*, *downtrend*, *range*, *sideways market*, *higher highs / higher lows*, *consolidation*, *trend reversal*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Chaque stratégie convient à un état** : suivre la tendance fonctionne mal dans un range ; acheter bas et vendre haut dans un range échoue quand une tendance démarre.
- **Aller dans le sens de la tendance** augmente souvent les chances d'un trade, sans les garantir.
- **Elle donne le contexte** de tous les autres outils : un signal d'achat dans une tendance baissière n'a pas la même valeur.

## 4. Comment ça marche ⚙️

### Comment identifier la tendance

1. **Par la structure** : compare les derniers sommets et creux (voir [Structure de marché](/analyse-technique/structure-de-marche)).
2. **Par une ligne de tendance** : trace une droite reliant au moins deux creux (tendance haussière) ou deux sommets (tendance baissière) (voir [Lignes de tendance et canaux](/analyse-technique/lignes-de-tendance)).
3. **Par une moyenne mobile** : prix au-dessus d'une moyenne à 50 ou 200 jours et pente de la moyenne orientée vers le haut (voir [Moyennes mobiles](/analyse-technique/moyennes-mobiles)).
4. **Par un indicateur de force de tendance** comme l'ADX.

### Un exemple simple

Un titre fait les points suivants : creux à 100, sommet à 110, creux à 104, sommet à 115, creux à 108.

- Les sommets montent (110, 115) et les creux montent (100, 104, 108) : **tendance haussière**.
- Si le prix passe sous 108 (le dernier creux), la structure est menacée : premier signe d'un possible retournement ou d'une consolidation.

### Le range

Dans un range, le prix rebondit entre un plancher (support) et un plafond (résistance) (voir [Supports et résistances](/analyse-technique/supports-resistances)). Le range est une pause : il se termine par une sortie vers le haut ou vers le bas (voir [Cassures et fausses cassures](/analyse-technique/fausses-cassures)).

### Les marchés alternent

Aucune proportion fixe de temps ne passe en tendance ou en range : cela dépend des marchés, des périodes et de l'échelle. L'indice S&P 500 a connu des phases de tendance haussière longue (2009-2020, avec des corrections) et de longues phases sans direction nette, comme entre 2000 et 2013 où il a oscillé autour de ses niveaux de 2000 [à vérifier à la source].

## 5. Exemples réels 🌍

- **Bitcoin.** Marché très tendanciel par phases, avec de grandes hausses et baisses, et de longues consolidations.
- **Le Forex.** Certaines paires (EUR/USD) alternent longuement entre tendance et range.
- **Les indices actions.** Tendance haussière de long terme, entrecoupée de marchés baissiers.

## 6. Passer à la pratique 🛠️

1. **Commence par l'échelle la plus longue** (hebdomadaire, mensuelle) pour la tendance de fond, puis descends (voir [Analyse multi-unités de temps](/analyse-technique/multi-unites-de-temps)).
2. **Écris l'état du marché en une phrase** : « Tendance haussière en hebdo, range en journalier ».
3. **Choisis ta méthode selon l'état** : suivi de tendance ou retour à la moyenne.
4. **Ne force pas une lecture** : si le marché est confus, c'est souvent qu'il n'a pas de tendance claire.
5. **Définis à l'avance ce qui invalide la tendance** (voir [Entrée, stop et objectif](/analyse-technique/entree-stop-objectif)).

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Voir des tendances partout**, y compris dans le bruit.
- **Mélanger les échelles de temps.**
- **Acheter chaque creux dans une tendance baissière** (« c'est bon marché »).
- **Annoncer un retournement à chaque pause.**

## 8. Niveau expert 🎓

- **Mesurer la tendance.** Des outils statistiques (ADX, régression, rapport de variance de Lo et MacKinlay, 1988) cherchent à mesurer si les prix ont une mémoire ; les résultats varient selon les marchés et les périodes.
- **Le momentum de série temporelle.** Moskowitz, Ooi et Pedersen (2012) ont documenté, sur des dizaines de contrats à terme, une tendance des rendements passés des 1 à 12 derniers mois à prédire le signe des rendements futurs [à vérifier à la source].
- **Régimes.** Les modèles à changement de régime (Hamilton, 1989) tentent de distinguer statistiquement phases de tendance et phases calmes ou agitées.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Trois états : haussier, baissier, range.
- Sommets et creux montants = tendance haussière.
- La tendance dépend de l'échelle de temps.
- Adapte ta méthode à l'état du marché.

## Conclusion 🏁

Avant de demander « acheter ou vendre ? », demande « où est le marché ? ». La tendance n'est pas une prédiction, c'est un état des lieux. Mais un bon état des lieux évite beaucoup d'erreurs, comme acheter un « bon marché » dans une chute qui continue.

À toi de jouer : ouvre le graphique hebdomadaire d'un actif et décris sa tendance de fond en une phrase, puis regarde le journalier. Disent-ils la même chose ?

## Sources 📚

- Charles Dow, éditoriaux du *Wall Street Journal* (1900-1902), rassemblés par William Hamilton et Robert Rhea.
- John Murphy, *Technical Analysis of the Financial Markets* (1999).
- Tobias Moskowitz, Yao Hua Ooi et Lasse Pedersen, « Time Series Momentum », *Journal of Financial Economics*, 2012.
- Andrew Lo et Craig MacKinlay, « Stock Market Prices Do Not Follow Random Walks », *Review of Financial Studies*, 1988.
