---
titre: "Largeur de marché (breadth)"
emoji: "↔️"
anglais: "market breadth"
sousBranche: methodes-avancees
ordre: 6
nature: indicateur
niveau: expert
essentiel: false
resume: "Combien de titres participent à une hausse ou à une baisse de l'indice ? Un indice qui monte porté par quelques géantes alors que la majorité des actions baisse est un marché « étroit », souvent jugé fragile. La largeur mesure cette participation."
prerequis: ["tendance", "divergences"]
lies: ["divergences", "tendance", "theorie-de-dow", "indices-boursiers", "volume", "sentiment-de-marche", "krachs", "indicateurs-de-sentiment"]
statut: redige
---

Imagine un cortège de cent personnes. Si tout le monde avance, la foule progresse de façon solide. Si seuls quelques marcheurs de tête avancent pendant que les autres s'arrêtent ou reculent, le cortège se disloque. La **largeur de marché** mesure le nombre de « marcheurs » qui participent au mouvement d'un indice.

## 1. C'est quoi ? 🧩

La **largeur de marché** (*market breadth*) mesure **la proportion de titres qui participent** à la hausse ou à la baisse d'un indice.

Les mesures classiques :

| Indicateur | Principe |
|---|---|
| **Ligne hausses-baisses** (*advance-decline line*) | cumul quotidien du nombre d'actions en hausse moins le nombre d'actions en baisse |
| **Proportion de titres au-dessus de leur moyenne mobile** (50 ou 200 jours) | part des actions en tendance haussière |
| **Nouveaux plus hauts / nouveaux plus bas** | nombre d'actions atteignant un plus haut ou un plus bas sur 52 semaines |
| **Oscillateur de McClellan** | différence entre deux moyennes mobiles exponentielles du solde hausses-baisses (Sherman et Marian McClellan, 1969) |
| **Indice équipondéré vs pondéré** | comparer un indice où chaque titre pèse autant à l'indice classique pondéré par la capitalisation |

> **En langage de pro :** *market breadth*, *advance-decline line (A/D)*, *% above 200-day MA*, *new highs / new lows*, *McClellan Oscillator*, *narrow market*, *breadth thrust*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Un indice peut monter alors que la majorité des titres baisse** : les indices pondérés par la capitalisation sont dominés par quelques grandes valeurs.
- **La largeur détecte des divergences** de participation (voir [Divergences](/analyse-technique/divergences)).
- **Elle étaye ou nuance la solidité d'une tendance** (principe de confirmation de Dow, voir [Théorie de Dow](/analyse-technique/theorie-de-dow)).

## 4. Comment ça marche ⚙️

### La ligne hausses-baisses : un exemple

Chaque jour, on calcule hausses − baisses et on cumule :

| Jour | Actions en hausse | Actions en baisse | Solde | Ligne cumulée |
|---|---|---|---|---|
| 1 | 1 800 | 1 200 | + 600 | 600 |
| 2 | 1 700 | 1 300 | + 400 | 1 000 |
| 3 | 1 500 | 1 500 | 0 | 1 000 |
| 4 | 1 400 | 1 600 | − 200 | 800 |

Si l'indice fait un nouveau plus haut le jour 4 alors que la ligne a baissé, c'est une **divergence de largeur** : moins de titres portent le mouvement.

### Lectures courantes

| Situation | Lecture usuelle |
|---|---|
| Indice et largeur montent ensemble | hausse saine, large |
| Indice au plus haut, largeur plus basse | marché étroit, fragilité possible |
| Fort pic de largeur après un creux (« breadth thrust ») | reprise large, possible début de marché haussier (Martin Zweig, 1986) |
| Largeur très faible, indice stable | affaiblissement discret |

### Ce que disent les études

- La largeur contient une information, mais **faible et irrégulière** : des divergences peuvent durer plus d'un an sans retournement, d'autres précèdent des baisses [à vérifier à la source].
- **Marchés concentrés** : certaines périodes récentes ont vu un petit nombre de géantes porter les indices américains (1999-2000, 2023) ; la largeur faible n'a pas signifié automatiquement un krach immédiat.
- Les signaux dérivés (« Hindenburg Omen », par exemple) sont connus pour leurs faux signaux fréquents [à vérifier à la source].

### Les limites

- **Composition des indices** : l'indice change de composition et de pondération.
- **Qualité des données** : cotations différentes selon les bourses.
- **Subjectivité** de l'interprétation et des seuils.

## 5. Exemples réels 🌍

- **1999-2000.** L'indice Nasdaq montait fortement alors qu'une grande partie du marché américain était déjà en baisse : un marché étroit, avant l'éclatement de la bulle (voir [La bulle internet](/histoire-et-cadre/bulle-internet)) [à vérifier à la source].
- **2023.** Une poignée de grandes valeurs technologiques a porté l'indice S&P 500 ; l'indice équipondéré a nettement moins progressé [à vérifier à la source].
- **Mars 2009.** Un fort pic de participation a accompagné la reprise après le creux de la crise.

## 6. Passer à la pratique 🛠️

1. **Compare l'indice pondéré et l'indice équipondéré** (voir [Les indices boursiers](/marches-et-instruments/indices-boursiers)).
2. **Suis la proportion d'actions au-dessus de leur moyenne 200 jours.**
3. **Observe les divergences**, sans en déduire un signal de vente.
4. **Utilise la largeur pour ajuster le risque** (taille de position, exposition), pas pour prédire un krach.
5. **Combine avec d'autres informations** : valorisation, crédit, politique monétaire.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Prendre une divergence de largeur pour un signal de vente immédiat.**
- **Ignorer la pondération des indices** et la concentration.
- **Confondre largeur et valorisation.**
- **Traiter un seul indicateur de largeur** comme décisif.

## 8. Niveau expert 🎓

- **Concentration et risque.** Une forte concentration de l'indice sur quelques titres rend le marché plus dépendant de leur sort : c'est un risque spécifique concentré dans un indice (voir [Risque systématique et risque spécifique](/risque-et-portefeuille/risque-systematique-specifique)).
- **Dispersion et corrélation.** La largeur est liée à la dispersion des rendements et à la corrélation moyenne entre titres, deux mesures utilisées par les gérants.
- **Indicateurs de largeur étendus.** On étend la largeur à plusieurs marchés (pays, secteurs, classes d'actifs) pour évaluer la participation globale à une tendance.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- La largeur dit combien de titres portent la hausse.
- Un indice étroit est plus fragile, sans date de retournement.
- Compare indice pondéré et équipondéré.
- Utilise la largeur pour ajuster le risque, pas pour prédire.

## Conclusion 🏁

La largeur de marché rappelle que « le marché » n'est pas une seule chose : c'est des milliers d'actions dont certaines tirent la hausse et d'autres la subissent. Savoir si la hausse est portée par beaucoup ou peu ne prédit rien, mais éclaire la solidité de la tendance.

À toi de jouer : compare cette année la performance de l'indice S&P 500 classique et de sa version équipondérée. Que te dit l'écart sur la participation du marché ?

## Sources 📚

- Martin Zweig, *Winning on Wall Street* (1986).
- Sherman et Marian McClellan, *Patterns for Profit* (1969).
- John Murphy, *Intermarket Analysis* (2004) et *Technical Analysis of the Financial Markets* (1999).
- S&P Dow Jones Indices : méthodologie des indices S&P 500 et S&P 500 Equal Weight.
