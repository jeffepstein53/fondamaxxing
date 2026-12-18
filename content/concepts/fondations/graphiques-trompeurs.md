---
titre: "Graphiques trompeurs"
emoji: "🪄"
anglais: "misleading charts"
sousBranche: lire-les-donnees
ordre: 7
nature: piege
niveau: debutant
essentiel: false
resume: "Axe qui ne part pas de zéro, période choisie sur mesure, double échelle trompeuse : les techniques qui font dire à un graphique ce qu'il ne dit pas."
prerequis: ["lire-un-graphique"]
lies: ["lire-un-graphique", "echelle-logarithmique", "correlation-causalite", "biais-de-confirmation", "gourous-et-bruit", "biais-narratif"]
statut: redige
---

Imagine un magicien qui te montre une pièce dans sa main droite… pendant que sa main gauche fait le vrai tour. Un graphique peut fonctionner exactement comme ça : il attire ton regard sur une forme spectaculaire, pendant que les détails qui changent tout (l'échelle, la période, l'unité) restent dans l'ombre. Personne n'a besoin de mentir sur les chiffres pour tromper : il suffit de bien choisir **comment** les montrer.

## 1. C'est quoi ? 🧩

Un **graphique trompeur** présente des données exactes de façon à donner une **impression fausse**. Ce n'est pas toujours volontaire : beaucoup d'erreurs viennent de la négligence.

Les grandes familles de tours de magie :

- **l'axe tronqué** : l'axe vertical ne commence pas à zéro, ce qui exagère les variations ;
- **la période choisie** : on commence ou on arrête la courbe au moment qui arrange ;
- **la double échelle** : deux courbes sur deux axes différents semblent liées alors qu'elles ne le sont pas ;
- **le mauvais type de graphique** : camemberts en 3D, surfaces qui déforment les proportions ;
- **les valeurs cumulées** : une courbe cumulée ne peut que monter, même si l'activité ralentit ;
- **l'absence de contexte** : pas de source, pas d'unité, pas de correction de l'inflation.

-> Les chiffres peuvent être vrais et l'histoire racontée fausse.

> **En langage de pro :** *misleading charts*. Le classique sur le sujet est *How to Lie with Statistics* de Darrell Huff (1954).

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Sur les réseaux sociaux**, les graphiques circulent sans contexte et servent souvent à vendre une idée ou un produit financier.
- **Dans les publicités financières**, les performances passées sont souvent mises en scène sur la période la plus flatteuse.
- **En politique**, chaque camp peut choisir le graphique qui l'arrange sur les mêmes données.
- **Pour toi**, savoir repérer ces tours, c'est éviter de prendre une décision d'investissement sur une illusion d'optique (voir [Bruit, gourous et réseaux sociaux](/finance-comportementale/gourous-et-bruit)).

## 4. Comment ça marche ⚙️

### Les 6 tours les plus courants et leur parade

| Tour | Effet | Parade |
|---|---|---|
| Axe qui ne part pas de zéro | Une hausse de 2 % ressemble à une explosion | Lis les valeurs de l'axe |
| Période sur mesure | Une tendance apparaît ou disparaît | Demande ce qui se passe avant et après |
| Double axe | Deux courbes semblent liées | Regarde les deux échelles, ou ramène les deux séries en base 100 (voir [Indices base 100](/fondations/indices-base-100)) |
| Échelle linéaire sur longue période | Tout semble récent | Passe en échelle logarithmique (voir [Échelle linéaire ou logarithmique](/fondations/echelle-logarithmique)) |
| Données nominales | L'inflation gonfle les chiffres | Demande la version réelle |
| Cumul | La courbe monte toujours | Demande les valeurs par période |

### L'axe tronqué n'est pas toujours malhonnête

Pour un taux de chômage qui varie entre 7 % et 8 %, un axe partant de zéro écraserait des variations importantes. L'important est que l'axe soit **clairement indiqué** et que la conclusion ne soit pas exagérée.

## 5. Exemples réels 🌍

- **Les publicités de produits d'investissement** : la réglementation européenne et l'AMF encadrent la présentation des performances passées (périodes standardisées, mention obligatoire que les performances passées ne préjugent pas des performances futures), précisément parce que le choix de la période peut tromper [à vérifier à la source].
- **Les graphiques à double axe** circulent souvent pour suggérer qu'un indicateur « prédit » la Bourse. En changeant les échelles, on peut faire coïncider presque n'importe quelles courbes (voir [Corrélation n'est pas causalité](/fondations/correlation-causalite)).
- **Les records en nominal** : « record historique » d'un prix ou d'un indice sans correction de l'inflation peut masquer une baisse en pouvoir d'achat.

## 6. Passer à la pratique 🛠️

Devant un graphique qui veut te convaincre :

1. **Qui l'a produit, et pourquoi ?**
2. **L'axe vertical commence-t-il à zéro ?** Sinon, l'écart est-il exagéré ?
3. **Pourquoi cette période ?** Que montrerait une période plus longue ?
4. **Y a-t-il deux axes ?** Les courbes seraient-elles toujours liées avec une seule échelle ?
5. **Nominal ou réel ? Cumulé ou par période ?**
6. **Refais mentalement le graphique** autrement : l'impression reste-t-elle la même ?

## 7. Les erreurs classiques ⚠️

- **Se laisser impressionner par la forme** sans lire les axes.
- **Croire qu'un graphique ne peut pas mentir** puisque les chiffres sont vrais.
- **Accepter les graphiques qui confirment son opinion** sans les vérifier (voir [Biais de confirmation](/finance-comportementale/biais-de-confirmation)).
- **Penser que tout axe tronqué est une manipulation.**

## 8. Niveau expert 🎓

- **Le ratio données-encre.** Edward Tufte recommande de supprimer tout ce qui n'apporte pas d'information (effets 3D, décorations) : chaque élément graphique doit servir la donnée.
- **La sélection des données** est souvent plus trompeuse que la mise en forme : en ne montrant que les gagnants ou certains pays, on fabrique une conclusion (voir [Biais du survivant](/finance-comportementale/biais-du-survivant)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Lis les axes avant la courbe.
- Demande-toi pourquoi cette période.
- Méfie-toi des doubles axes.
- Exige la source, l'unité, le réel.

## Conclusion 🏁

Un graphique est un argument, pas une preuve. Il peut éclairer comme il peut manipuler. Avec quelques réflexes simples, tu deviens capable de voir la main gauche du magicien, et de te faire ta propre idée à partir des données plutôt que de la mise en scène.

À toi de jouer : trouve un graphique sur les réseaux sociaux qui veut te convaincre de quelque chose, et passe-le au crible des 6 questions.

## Sources 📚

- Darrell Huff, *How to Lie with Statistics* (1954).
- Edward Tufte, *The Visual Display of Quantitative Information* (1983).
- AMF : règles de présentation des performances dans les documents commerciaux.
