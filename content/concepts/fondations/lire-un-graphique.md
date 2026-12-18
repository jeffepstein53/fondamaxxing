---
titre: "Lire un graphique : axes, unités, échelles"
emoji: "📈"
anglais: "reading a chart"
sousBranche: lire-les-donnees
ordre: 1
nature: methode
niveau: debutant
essentiel: false
resume: "Avant de lire une courbe, regarde ce que mesurent les axes, dans quelle unité, sur quelle période et avec quelle échelle : c'est là que se cachent la plupart des malentendus."
prerequis: []
lies: ["echelle-logarithmique", "graphiques-trompeurs", "indices-base-100", "glissements", "nominal-et-reel", "types-de-graphiques"]
statut: redige
---

Imagine qu'on te tend une carte routière sans légende ni échelle. Tu vois des traits, des couleurs… mais tu ne sais pas si ce trait fait 1 kilomètre ou 100, ni si c'est une autoroute ou un chemin. Un graphique économique, c'est pareil : avant de regarder la courbe, il faut lire **ce qui l'entoure**. La moitié des contresens viennent de là.

## 1. C'est quoi ? 🧩

Lire un graphique, c'est d'abord répondre à **cinq questions** avant même de regarder la forme de la courbe :

1. **Que mesure l'axe horizontal ?** Le plus souvent le temps (jours, mois, années).
2. **Que mesure l'axe vertical ?** Un prix, un taux, un pourcentage, un indice ?
3. **Dans quelle unité ?** Euros, milliards, %, points, indice base 100 ?
4. **Sur quelle période ?** Six mois ou cinquante ans ne racontent pas la même histoire.
5. **Avec quelle échelle ?** L'axe commence-t-il à zéro ? Est-il linéaire ou logarithmique ?

-> La forme d'une courbe ne veut rien dire tant qu'on n'a pas répondu à ces cinq questions.

> **En langage de pro :** les analystes vérifient aussi la **source** des données et si elles sont **nominales ou réelles**, **brutes ou corrigées des variations saisonnières**.

## 2. Avant de commencer 🧱

:::prerequis

C'est la première marche du parcours : aucune connaissance n'est nécessaire.

## 3. Pourquoi ça compte 💡

- **Les graphiques sont partout** : actualités, rapports de banques, réseaux sociaux, analyses boursières.
- **Ils frappent l'esprit** plus vite qu'un tableau de chiffres… et peuvent donc tromper plus vite (voir [Graphiques trompeurs](/fondations/graphiques-trompeurs)).
- **L'analyse technique** repose entièrement sur la lecture de graphiques de prix (voir [Types de graphiques](/analyse-technique/types-de-graphiques)).
- **Les décisions économiques** se prennent souvent sur la base de courbes : inflation, chômage, taux.

## 4. Comment ça marche ⚙️

### Les pièges les plus fréquents

| Ce qu'il faut vérifier | Pourquoi |
|---|---|
| L'axe vertical commence-t-il à zéro ? | S'il commence à 95 au lieu de 0, une hausse de 95 à 100 paraît énorme |
| Unité : niveau ou variation ? | « L'inflation baisse » sur un graphique de variation ne veut pas dire que les prix baissent |
| % ou points de pourcentage ? | Un taux qui passe de 2 % à 3 % monte de 1 point, soit de 50 % |
| Nominal ou réel ? | Sans correction de l'inflation, une hausse peut être trompeuse (voir [Valeurs nominales et valeurs réelles](/fondations/nominal-et-reel)) |
| Période choisie | En choisissant bien le point de départ, on peut faire dire presque n'importe quoi à une courbe |
| Deux axes verticaux | Avec deux échelles différentes, deux courbes peuvent sembler liées alors qu'elles ne le sont pas |

### Pourcentage ou point de pourcentage

C'est l'erreur la plus courante dans les médias :

- Un taux qui passe de **2 % à 3 %** augmente de **1 point de pourcentage**.
- En valeur relative, il augmente de **50 %** (1 ÷ 2).

Les deux phrases sont vraies, mais elles ne disent pas la même chose.

### La méthode en 3 temps

1. **Le cadre** : axes, unités, période, échelle, source.
2. **La forme** : tendance générale, ruptures, pics, creux.
3. **Le sens** : que raconte ce graphique, et qu'est-ce qu'il ne montre pas ?

## 5. Exemples réels 🌍

- **Les indices boursiers sur longue période** : sur une échelle linéaire, une courbe du S&P 500 sur 70 ans écrase les décennies anciennes et donne l'impression que tout s'est passé récemment. Sur une échelle logarithmique, les variations en pourcentage redeviennent comparables (voir [Échelle linéaire ou logarithmique](/fondations/echelle-logarithmique)).
- **Les chiffres d'inflation** : un graphique de l'inflation sur un an qui « baisse » peut décrire des prix qui continuent de monter, juste moins vite.
- **Les publications officielles** : les bons graphiques (INSEE, Eurostat, banques centrales) indiquent toujours la source, l'unité et si les données sont corrigées des variations saisonnières. C'est un bon modèle à suivre.

## 6. Passer à la pratique 🛠️

Devant n'importe quel graphique, applique cette check-list :

1. **Titre et source** : qui a produit ces données ?
2. **Axe horizontal** : quelle période, quel pas de temps ?
3. **Axe vertical** : quelle unité, commence-t-il à zéro, linéaire ou logarithmique ?
4. **Niveau ou variation ?** Nominal ou réel ? Brut ou corrigé ?
5. **Que se passe-t-il avant et après** la période montrée ?
6. **Résume le graphique en une phrase**, puis demande-toi ce qu'il ne montre pas.

## 7. Les erreurs classiques ⚠️

- **Regarder la forme avant le cadre.**
- **Confondre % et points de pourcentage.**
- **Confondre niveau et rythme de variation.**
- **Faire confiance à un graphique sans source.**
- **Conclure à une cause** parce que deux courbes se ressemblent (voir [Corrélation n'est pas causalité](/fondations/correlation-causalite)).

## 8. Niveau expert 🎓

- **Les données révisées.** Beaucoup de statistiques économiques sont révisées après leur première publication. Un graphique récent peut montrer des données provisoires (voir [Révisions des données](/donnees-et-actualite/revisions)).
- **Les moyennes mobiles et les lissages** rendent une courbe plus lisible mais décalent les points de retournement.
- **Le choix de la fréquence** (quotidienne, mensuelle, annuelle) change la perception de la volatilité : une série mensuelle paraît plus calme que la même série en données quotidiennes.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Le cadre d'abord, la forme ensuite.
- Vérifie toujours l'unité et le point de départ de l'axe.
- Distingue % et points de pourcentage.
- Pas de source, pas de confiance.

## Conclusion 🏁

Lire un graphique, c'est d'abord lire ce qui l'entoure. Cette habitude prend quelques secondes et évite la majorité des contresens économiques. Elle te servira dans chaque fiche de ce site, et à chaque article que tu liras.

À toi de jouer : prends le premier graphique économique que tu croises aujourd'hui et applique la check-list en 6 points.

## Sources 📚

- INSEE et Eurostat : guides de lecture des publications statistiques.
- Edward Tufte, *The Visual Display of Quantitative Information* (1983).
