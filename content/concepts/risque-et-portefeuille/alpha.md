---
titre: "L'alpha"
emoji: "🏅"
anglais: "alpha"
sousBranche: mesures
ordre: 5
nature: indicateur
niveau: intermediaire
essentiel: false
resume: "La part de la performance d'un gérant qui ne s'explique pas par le risque de marché pris : sa vraie valeur ajoutée. Rare, difficile à mesurer, et souvent mangée par les frais."
prerequis: ["beta", "sharpe"]
lies: ["beta", "medaf", "multifacteurs", "active-passive", "frais", "efficience-des-marches", "biais-du-survivant", "sharpe"]
statut: redige
---

Imagine un cycliste qui gagne une course. Était-il le meilleur, ou avait-il simplement le vent dans le dos toute la journée ? Pour juger son talent, il faut retirer l'effet du vent. En gestion, le vent, c'est le marché ; ce qui reste quand on l'a retiré s'appelle l'**alpha**.

## 1. C'est quoi ? 🧩

L'**alpha** est **la part du rendement d'un placement qui ne s'explique pas par son exposition au risque de marché**. C'est la mesure classique de la valeur ajoutée d'un gérant.

La version la plus connue, l'**alpha de Jensen** (1968), compare le rendement obtenu à celui que prévoit le [MEDAF](/risque-et-portefeuille/medaf) pour le même [bêta](/risque-et-portefeuille/beta) :

**alpha = rendement obtenu − [taux sans risque + bêta × (rendement du marché − taux sans risque)]**

> **En langage de pro :** *alpha*, *Jensen's alpha*, *excess return*, *active return*, *tracking error*, *information ratio*, *skill vs luck*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Il distingue le talent du simple risque** : battre le marché en prenant plus de risque n'est pas une prouesse.
- **C'est ce que les investisseurs paient** quand ils choisissent un fonds actif et ses frais.
- **Il est rare et fragile** : c'est la principale raison du succès de la gestion indicielle (voir [Gestion active ou passive](/marches-et-instruments/active-passive)).

## 4. Comment ça marche ⚙️

### Un exemple

Taux sans risque : 3 %. Rendement du marché : 10 %.

| Fonds | Rendement | Bêta | Rendement attendu pour ce risque | Alpha |
|---|---|---|---|---|
| A | 12 % | 1,3 | 3 + 1,3 × 7 = 12,1 % | **− 0,1 %** |
| B | 9 % | 0,7 | 3 + 0,7 × 7 = 7,9 % | **+ 1,1 %** |

Le fonds A a battu le marché, mais seulement parce qu'il prenait plus de risque : son alpha est nul, voire légèrement négatif. Le fonds B a fait moins bien que le marché, mais avec beaucoup moins de risque : il a créé de la valeur.

### L'arithmétique de la gestion active

William Sharpe (1991) a rappelé une évidence : avant frais, l'ensemble des gérants actifs **est** le marché. Si certains battent le marché, d'autres font forcément moins bien. Après frais, la gestion active dans son ensemble fait donc **moins bien** que la gestion passive. L'alpha moyen, net de frais, est négatif.

### Le ratio d'information

Pour juger la régularité d'un alpha, on le divise par l'**écart de suivi** (*tracking error*), la volatilité de l'écart entre le fonds et son indice : c'est le **ratio d'information**. Un alpha de 2 % obtenu avec un écart de suivi de 4 % (ratio 0,5) est bien plus convaincant qu'un alpha de 2 % avec un écart de suivi de 20 % (ratio 0,1).

## 5. Exemples réels 🌍

- **Les études SPIVA** de S&P Dow Jones Indices montrent régulièrement qu'une large majorité des fonds actifs fait moins bien que son indice de référence sur 10 à 15 ans, dans la plupart des catégories et des pays [à vérifier à la source : rapports SPIVA récents].
- **La persistance.** Mark Carhart (1997) a montré que les bonnes performances passées des fonds se répètent peu, à part chez les plus mauvais fonds, qui restent mauvais, souvent à cause de leurs frais.
- **Le biais du survivant.** Les fonds qui ferment disparaissent des statistiques, ce qui flatte la performance moyenne des fonds restants (voir [Le biais du survivant](/finance-comportementale/biais-du-survivant)).

## 6. Passer à la pratique 🛠️

1. **Compare un fonds à son vrai indice de référence**, dividendes réinvestis.
2. **Ajuste du risque** : regarde le bêta et le ratio de Sharpe, pas seulement la performance (voir [Le ratio de Sharpe](/risque-et-portefeuille/sharpe)).
3. **Exige un historique long**, au moins 10 ans, qui inclut des marchés baissiers.
4. **Retire les frais** : un alpha brut de 1 % disparaît avec 1,5 % de frais (voir [Les frais](/marches-et-instruments/frais)).
5. **Par défaut**, un fonds indiciel peu coûteux est une base solide ; la gestion active se justifie par un argument précis, pas par la performance récente.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Prendre une forte performance pour de l'alpha**, alors qu'elle vient d'un bêta élevé ou d'un style à la mode.
- **Choisir un fonds sur ses trois dernières années.**
- **Ignorer les frais et la fiscalité.**
- **Confondre chance et talent** sur une courte période.

## 8. Niveau expert 🎓

- **L'alpha dépend du modèle.** Un alpha mesuré avec le seul marché peut disparaître quand on ajoute d'autres facteurs (taille, valeur, momentum, qualité). Une grande partie de ce qu'on appelait « alpha » s'est révélée être une exposition à des facteurs connus, accessibles à bas coût (voir [Les modèles multifactoriels](/risque-et-portefeuille/multifacteurs)).
- **Chance ou talent.** Fama et French (2010) ont estimé que très peu de fonds américains présentent un talent suffisant pour couvrir leurs frais, une fois le hasard pris en compte.
- **La loi fondamentale de la gestion active** (Grinold, 1989) : le ratio d'information dépend de la qualité des prévisions et du nombre de paris indépendants.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Alpha = performance au-delà de ce que justifie le risque de marché.
- En moyenne, après frais, il est négatif.
- Juge sur longue période, après frais, ajusté du risque.
- Une forte performance n'est pas forcément de l'alpha.

## Conclusion 🏁

L'alpha est le Graal de la gestion : tout le monde le cherche, très peu le trouvent durablement, et il coûte souvent plus cher qu'il ne rapporte. Savoir le mesurer, c'est se protéger des performances flatteuses et des frais injustifiés.

À toi de jouer : pour un fonds actif que tu détiens, calcule son alpha approximatif sur 10 ans à partir de son bêta, de son indice et du taux sans risque.

## Sources 📚

- Michael C. Jensen, « The Performance of Mutual Funds in the Period 1945-1964 », *Journal of Finance*, 1968.
- William F. Sharpe, « The Arithmetic of Active Management », *Financial Analysts Journal*, 1991.
- Mark Carhart, « On Persistence in Mutual Fund Performance », *Journal of Finance*, 1997.
- Eugene Fama et Kenneth French, « Luck versus Skill in the Cross-Section of Mutual Fund Returns », *Journal of Finance*, 2010.
- S&P Dow Jones Indices : rapports SPIVA (Europe, États-Unis).
