---
titre: "Échelle linéaire ou logarithmique"
emoji: "📐"
anglais: "linear vs logarithmic scale"
sousBranche: lire-les-donnees
ordre: 2
nature: piege
niveau: intermediaire
essentiel: false
resume: "Sur une échelle logarithmique, une même distance représente un même pourcentage : indispensable pour lire l'évolution d'un prix sur des décennies sans écraser le passé."
prerequis: ["lire-un-graphique"]
lies: ["lire-un-graphique", "graphiques-trompeurs", "interets-composes", "indices-boursiers", "tendance"]
statut: redige
---

Imagine deux escaliers. Sur le premier, chaque marche fait 10 centimètres de haut, quelle que soit la hauteur où tu te trouves. Sur le second, chaque marche te fait monter de 10 % de ta hauteur actuelle : en bas, les marches sont petites ; tout en haut, elles sont immenses. Le premier escalier, c'est une **échelle linéaire**. Le second, c'est ce que représente une **échelle logarithmique**. Choisir l'un ou l'autre change complètement l'histoire que raconte un graphique.

## 1. C'est quoi ? 🧩

- **Échelle linéaire** : chaque graduation représente le **même écart en valeur** (10, 20, 30, 40…). Passer de 10 à 20 occupe la même hauteur que passer de 100 à 110.
- **Échelle logarithmique** : chaque graduation représente le **même écart en pourcentage** (10, 100, 1 000…). Passer de 10 à 20 (+100 %) occupe la même hauteur que passer de 100 à 200 (+100 %).

-> Linéaire : on compare des **euros**. Logarithmique : on compare des **pourcentages**.

> **En langage de pro :** *linear scale* et *log scale*. On utilise souvent une échelle logarithmique pour les prix d'actifs et les indices sur longue période.

## 2. Avant de commencer 🧱

:::prerequis

Pas besoin de savoir ce qu'est un logarithme pour utiliser cette fiche : il suffit de retenir « même distance = même pourcentage ».

## 3. Pourquoi ça compte 💡

- **Sur longue période**, une échelle linéaire écrase le passé : un indice boursier qui a été multiplié par 100 donne l'impression que rien ne s'est passé pendant des décennies, puis que tout a explosé récemment.
- **Pour comparer des chutes**, l'échelle logarithmique est plus honnête : une baisse de 50 % a la même taille visuelle en 1930 et en 2020.
- **Pour repérer une croissance régulière** : une croissance à pourcentage constant (comme des intérêts composés) dessine une courbe qui s'envole en linéaire, mais une **droite** en logarithmique (voir [Intérêts composés](/fondations/interets-composes)).
- **Pour l'analyse technique**, le choix d'échelle change le tracé des lignes de tendance sur longue période.

## 4. Comment ça marche ⚙️

### Le même graphique, deux histoires

Un placement qui rapporte 7 % par an pendant 50 ans :

- en **linéaire**, la courbe reste plate pendant longtemps puis grimpe en flèche : on a l'impression d'une bulle récente ;
- en **logarithmique**, c'est une droite régulière : la vérité est qu'il a progressé au même rythme pendant 50 ans.

### Quand utiliser quoi ?

| Situation | Échelle conseillée |
|---|---|
| Prix sur quelques mois | Linéaire (la différence est faible) |
| Prix ou indice sur plusieurs années ou décennies | Logarithmique |
| Comparer des variations en % à des époques différentes | Logarithmique |
| Montrer des montants absolus (budget, dette en euros) | Linéaire |
| Grandeur qui peut être négative (taux, solde) | Linéaire (le log ne fonctionne pas sous zéro) |

### Comment reconnaître une échelle logarithmique

Regarde les graduations de l'axe vertical : si elles vont de 10 à 100 à 1 000 (ou 1, 2, 4, 8…) avec des espacements égaux, c'est une échelle logarithmique.

## 5. Exemples réels 🌍

- **L'indice Dow Jones depuis le début du XXᵉ siècle** : en linéaire, le krach de 1929 paraît minuscule à côté des variations récentes. En logarithmique, on voit qu'il a été l'une des plus fortes chutes de l'histoire, avec une perte de l'ordre de 90 % entre 1929 et 1932 [à vérifier à la source].
- **Les épidémies** : pendant la pandémie de Covid, de nombreux graphiques de cas utilisaient une échelle logarithmique, ce qui a beaucoup dérouté le grand public. Une courbe qui « ralentissait » en log pouvait correspondre à une hausse encore très forte en nombre de cas.
- **Le bitcoin** : son prix a connu des variations si extrêmes qu'un graphique linéaire sur dix ans rend illisibles les premières années.

## 6. Passer à la pratique 🛠️

1. **Regarde les graduations** de l'axe vertical avant tout.
2. **Si la période est longue**, demande-toi si l'échelle est logarithmique.
3. **Si elle est linéaire**, méfie-toi de l'impression d'accélération récente.
4. **Dans un logiciel de graphique**, bascule entre les deux échelles et compare.
5. **Pour comparer deux chutes**, utilise toujours les pourcentages.

## 7. Les erreurs classiques ⚠️

- **Ne pas regarder l'échelle** et conclure à une explosion récente.
- **Croire qu'une courbe logarithmique qui ralentit signifie que la hausse s'arrête.**
- **Utiliser le log pour des grandeurs négatives ou nulles** (impossible mathématiquement).
- **Comparer deux graphiques avec des échelles différentes** sans s'en rendre compte.

## 8. Niveau expert 🎓

- **Rendements logarithmiques.** Les analystes quantitatifs utilisent souvent les rendements « log », qui ont l'avantage de s'additionner dans le temps : la somme des rendements log de chaque jour donne le rendement log de la période.
- **Lignes de tendance sur longue période.** Une ligne de tendance tracée en échelle logarithmique représente une croissance à pourcentage constant ; en linéaire, une croissance à montant constant. Ce n'est pas la même hypothèse.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Linéaire = mêmes écarts en valeur ; log = mêmes écarts en %.
- Longue période ou comparaison de chutes : log.
- Montants absolus ou grandeurs négatives : linéaire.
- Regarde toujours les graduations.

## Conclusion 🏁

L'échelle d'un graphique n'est pas un détail technique : elle décide de l'histoire racontée. Savoir passer de l'une à l'autre, c'est éviter de voir des bulles là où il n'y a qu'une croissance régulière, et de sous-estimer des krachs historiques.

À toi de jouer : ouvre le graphique d'un indice boursier sur 30 ans et passe d'une échelle à l'autre.

## Sources 📚

- S&P Dow Jones Indices : historique des indices.
- Manuels d'analyse technique et de statistique descriptive.
