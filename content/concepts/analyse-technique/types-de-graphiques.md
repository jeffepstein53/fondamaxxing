---
titre: "Types de graphiques : ligne, barres, chandeliers"
emoji: "🕯️"
anglais: "chart types: line, bar and candlestick"
sousBranche: fondements
ordre: 4
nature: methode
niveau: debutant
essentiel: true
resume: "Trois façons de dessiner le même prix : la ligne (clôtures), les barres (ouverture, plus haut, plus bas, clôture) et les chandeliers japonais (les mêmes données, plus lisibles). Savoir les lire est la base de toute analyse technique."
prerequis: ["principes-analyse-technique"]
lies: ["principes-analyse-technique", "unites-de-temps", "volume", "chandeliers", "tendance", "echelle-logarithmique", "lire-un-graphique", "graphiques-trompeurs"]
statut: redige
---

Imagine que tu suis la météo d'une journée. Tu peux noter une seule température (celle du soir), ou bien le matin, le maximum, le minimum et le soir. La seconde méthode raconte beaucoup plus de choses : y a-t-il eu un pic de chaleur ? un coup de froid ? Les graphiques financiers font exactement ce choix entre « un seul chiffre » et « quatre chiffres » par période.

## 1. C'est quoi ? 🧩

Un graphique de prix représente l'évolution d'un cours dans le temps. Chaque période (une minute, une heure, un jour, une semaine) peut être décrite par quatre prix, abrégés **OHLC** :

- **Open** : le prix d'**ouverture**, premier prix échangé de la période ;
- **High** : le plus **haut** atteint ;
- **Low** : le plus **bas** atteint ;
- **Close** : le prix de **clôture**, dernier prix de la période.

Les trois types de graphique les plus courants :

| Type | Ce qu'il montre | Quand l'utiliser |
|---|---|---|
| **Ligne** | seulement les clôtures, reliées | vue d'ensemble, long terme, comparaison de plusieurs actifs |
| **Barres (OHLC)** | une barre verticale par période, avec petits traits pour l'ouverture (à gauche) et la clôture (à droite) | analyse détaillée, précision des niveaux |
| **Chandeliers japonais** | un « corps » entre ouverture et clôture, des « mèches » jusqu'au plus haut et au plus bas | lecture rapide de la pression acheteuse ou vendeuse |

> **En langage de pro :** *OHLC*, *line chart*, *bar chart*, *candlestick chart*, *body*, *wick* (ou *shadow*), *Heikin-Ashi*, *log scale*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Un mauvais choix de graphique cache de l'information** : une ligne de clôtures ne montre pas les excès intra-période.
- **Les chandeliers sont devenus la norme** sur la plupart des plateformes.
- **Tout le reste de l'analyse technique repose sur la lecture du graphique** : tendances, niveaux, figures.

## 4. Comment ça marche ⚙️

### Lire un chandelier

Une séance : ouverture 100, plus haut 105, plus bas 98, clôture 103.

- **Corps** : de 100 à 103 (longueur 3). La clôture est au-dessus de l'ouverture : le chandelier est « haussier ».
- **Mèche haute** : de 103 à 105 (longueur 2) : les acheteurs ont poussé jusqu'à 105, puis des vendeurs ont ramené le prix.
- **Mèche basse** : de 98 à 100 (longueur 2) : les vendeurs sont allés jusqu'à 98, puis des acheteurs ont fait remonter.

Selon la convention de la plupart des plateformes occidentales, un corps **vide ou vert** signifie « clôture au-dessus de l'ouverture » et un corps **plein ou rouge** signifie l'inverse. Les conventions de couleur diffèrent selon les pays (en Asie, rouge est souvent la hausse) ; vérifie toujours la légende de ta plateforme.

### Ce que révèlent les mèches

- **Longue mèche haute** : tentative de hausse repoussée.
- **Longue mèche basse** : tentative de baisse repoussée.
- **Corps long, mèches courtes** : une direction dominante pendant la période.
- **Corps minuscule** : hésitation (voir [Figures en chandeliers japonais](/analyse-technique/chandeliers)).

### Origine des chandeliers

Les chandeliers sont attribués à des négociants de riz japonais, notamment Munehisa Homma, au XVIIIᵉ siècle ; ils ont été popularisés en Occident par Steve Nison dans les années 1990 [à vérifier à la source].

### L'échelle compte

- **Échelle arithmétique** : chaque graduation représente un même écart en points ou en euros.
- **Échelle logarithmique** : chaque graduation représente un même écart en pourcentage. Sur le long terme, elle est plus fidèle : une hausse de 100 à 200 (+ 100 %) et de 1 000 à 2 000 (+ 100 %) occupent la même hauteur (voir [Échelle logarithmique](/fondations/echelle-logarithmique)).

### Autres types

- **Heikin-Ashi** : chandeliers lissés calculés à partir de moyennes, qui rendent les tendances plus lisibles mais déforment les prix réels.
- **Renko, point et figure** : graphiques qui ignorent le temps et ne réagissent qu'aux mouvements de prix d'une certaine taille.

## 5. Exemples réels 🌍

- **Les plateformes de courtage** proposent par défaut des chandeliers journaliers, avec le volume en dessous (voir [Volume](/analyse-technique/volume)).
- **Les journaux et sites généralistes** affichent plutôt des lignes de clôtures, plus lisibles pour le grand public.
- **Les graphiques trompeurs** : un graphique sur dix minutes peut faire croire à un krach, alors qu'il s'agit d'une variation de 0,3 % (voir [Graphiques trompeurs](/fondations/graphiques-trompeurs)).

## 6. Passer à la pratique 🛠️

1. **Commence par la ligne** pour la vue d'ensemble sur plusieurs années, en échelle logarithmique.
2. **Passe aux chandeliers** pour étudier les derniers mois en détail.
3. **Choisis l'unité de temps adaptée à ton horizon** (voir [Unités de temps](/analyse-technique/unites-de-temps)).
4. **Ajoute le volume** pour mesurer l'intérêt derrière un mouvement.
5. **Garde le même style** pour ne pas te perdre dans des réglages.
6. **Vérifie toujours l'échelle et la période** d'un graphique que tu regardes.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Se fier à une seule unité de temps.**
- **Ignorer l'échelle** : un mouvement paraît énorme ou minuscule selon l'axe.
- **Attribuer un pouvoir magique à un chandelier isolé.**
- **Confondre couleur de la bougie et direction de la tendance.**

## 8. Niveau expert 🎓

- **Le temps.** Les périodes classiques sont arbitraires (jour, semaine) ; des chercheurs et des praticiens utilisent aussi des barres construites sur le volume ou le nombre de transactions pour obtenir des propriétés statistiques plus régulières (López de Prado, 2018).
- **Données ajustées.** Pour les actions, les prix sont ajustés des dividendes et des divisions d'actions ; un graphique non ajusté déforme l'historique (voir [Rendement total](/risque-et-portefeuille/rendement-total)).
- **Les écarts entre fournisseurs.** Les prix d'ouverture, de clôture et les volumes varient d'une source à l'autre, en particulier pour les produits cotés sur plusieurs places.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Quatre prix par période : ouverture, plus haut, plus bas, clôture.
- Ligne pour la vue d'ensemble, chandeliers pour le détail.
- Échelle logarithmique pour le long terme.
- Vérifie toujours l'échelle et la période.

## Conclusion 🏁

Un graphique est un résumé de milliers de transactions. Savoir le lire, c'est savoir ce qu'il montre et ce qu'il cache. Les chandeliers sont plus riches que la simple ligne, mais ils ne sont qu'un outil de lecture : ce qui compte, c'est ce que tu en fais.

À toi de jouer : ouvre le graphique d'un actif en chandeliers journaliers, repère un chandelier avec une longue mèche haute et décris ce qui a dû se passer ce jour-là.

## Sources 📚

- Steve Nison, *Japanese Candlestick Charting Techniques* (1991 ; 2ᵉ édition 2001).
- John Murphy, *Technical Analysis of the Financial Markets* (1999).
- Marcos López de Prado, *Advances in Financial Machine Learning* (2018).
- Edward Tufte, *The Visual Display of Quantitative Information* (1983), sur la lecture honnête des graphiques.
