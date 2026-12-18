---
titre: "Le rendement à l'échéance"
emoji: "🏁"
anglais: "yield to maturity"
sousBranche: obligations
ordre: 3
nature: indicateur
niveau: intermediaire
essentiel: false
resume: "Le rendement annuel qu'on obtient en achetant une obligation au prix du jour et en la gardant jusqu'à son remboursement : la mesure standard pour comparer les obligations."
prerequis: ["prix-et-rendement"]
lies: ["prix-et-rendement", "obligation", "duration", "courbe-des-taux", "spread-de-credit", "taux-souverains"]
statut: redige
---

Imagine que tu achètes un bon de réduction qui te rapportera 3 € chaque année pendant cinq ans, plus 100 € à la fin. Si tu le paies 95 €, ton gain annuel réel n'est pas seulement 3 € sur 95 : tu gagnes aussi les 5 € d'écart entre ton prix d'achat et les 100 € remboursés. Le **rendement à l'échéance** combine tout cela en un seul chiffre.

## 1. C'est quoi ? 🧩

Le **rendement à l'échéance** est **le taux de rendement annuel obtenu si l'on achète une obligation au prix du marché, qu'on la garde jusqu'à son remboursement, et que l'émetteur paie tout ce qu'il doit**.

Il tient compte :

- des **coupons** reçus chaque année ;
- de la **différence entre le prix payé et la valeur de remboursement** ;
- du **temps** restant jusqu'à l'échéance.

Techniquement, c'est le taux qui rend la valeur actuelle de tous les flux futurs égale au prix de l'obligation (voir [Actualisation](/fondations/actualisation)).

> **En langage de pro :** *yield to maturity (YTM)*, *current yield* (rendement courant), *yield to call*, *yield to worst*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **C'est la mesure standard** pour comparer des obligations aux coupons, aux prix et aux échéances différents.
- **C'est ce chiffre que l'on appelle « le taux à 10 ans »** d'un État (voir [Taux souverains](/monnaie-et-taux/taux-souverains)).
- **Il sert à calculer les écarts de crédit** entre émetteurs (voir [Écart de crédit](/monnaie-et-taux/spread-de-credit)).

## 4. Comment ça marche ⚙️

### Des exemples chiffrés

Une obligation verse un coupon de 3 € par an pendant 5 ans et rembourse 100 € à la fin.

| Prix payé | Rendement courant (coupon ÷ prix) | Rendement à l'échéance |
|---|---|---|
| 100 € | 3,00 % | 3,00 % |
| 95 € | environ 3,16 % | environ **4,13 %** |
| 104 € | environ 2,88 % | environ **2,15 %** |

-> Acheté **sous le pair** (95 €), le rendement à l'échéance est **supérieur au coupon**, grâce au gain de 5 € au remboursement. Acheté **au-dessus du pair** (104 €), il est **inférieur au coupon**, à cause de la perte de 4 € au remboursement.

### Les hypothèses cachées

Le rendement à l'échéance suppose :

1. que tu gardes l'obligation **jusqu'au bout** ;
2. que l'émetteur **ne fait pas défaut** ;
3. que tu **réinvestis les coupons au même taux**, ce qui n'est jamais exactement le cas.

### Les variantes

- **Le rendement au premier remboursement anticipé possible** (*yield to call*), pour les obligations que l'émetteur peut rembourser avant l'échéance.
- **Le rendement le plus défavorable** (*yield to worst*) : le plus bas des rendements possibles selon les scénarios de remboursement.

## 5. Exemples réels 🌍

- **Les rendements négatifs.** En 2019-2020, de nombreuses obligations d'État allemandes affichaient des rendements à l'échéance négatifs : les investisseurs payaient plus que ce qu'ils récupéreraient, coupons compris (voir [Les taux d'intérêt négatifs](/monnaie-et-taux/taux-negatifs)).
- **Les obligations à haut rendement en crise.** En 2008 ou en mars 2020, certaines obligations d'entreprises affichaient des rendements à l'échéance très élevés, parce que leur prix avait chuté : un rendement élevé reflétait alors un risque de défaut élevé.

## 6. Passer à la pratique 🛠️

1. **Compare toujours les obligations sur leur rendement à l'échéance**, pas sur leur coupon.
2. **Vérifie le prix** : au-dessus ou en dessous de 100 ?
3. **Pour une obligation risquée**, garde en tête qu'un rendement élevé n'est obtenu que si l'émetteur paie.
4. **Pour un fonds obligataire**, le rendement à l'échéance moyen du portefeuille donne une idée du rendement futur, avant frais et défauts.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Confondre coupon et rendement.**
- **Prendre le rendement à l'échéance pour un rendement garanti** : il ne l'est qu'en l'absence de défaut et si l'on garde le titre jusqu'au bout.
- **Oublier les clauses de remboursement anticipé.**

## 8. Niveau expert 🎓

- **Le rendement à l'échéance et la courbe des taux.** En toute rigueur, chaque flux d'une obligation devrait être actualisé au taux correspondant à sa propre date (taux « zéro coupon »). Le rendement à l'échéance est une moyenne de ces taux, ce qui le rend imparfait pour comparer des obligations aux structures de coupons différentes.
- **Le rendement total réalisé.** Si tu revends l'obligation avant l'échéance, ton rendement réel dépendra du prix de revente, donc des taux au moment de la vente (voir [Duration](/marches-et-instruments/duration)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Rendement à l'échéance = coupons + gain ou perte au remboursement, sur la durée.
- Prix sous 100 : rendement supérieur au coupon ; au-dessus de 100 : inférieur.
- Hypothèses : pas de défaut, détention jusqu'au bout, réinvestissement des coupons.
- C'est la mesure de référence pour comparer les obligations.

## Conclusion 🏁

Le rendement à l'échéance est la langue commune des marchés obligataires. Il permet de comparer d'un coup d'œil des obligations très différentes, à condition de garder en tête ses hypothèses. C'est le chiffre que tu dois regarder avant tout achat d'obligation.

À toi de jouer : pour une obligation à 5 ans, coupon de 3 %, achetée 98 €, estime si son rendement à l'échéance est supérieur ou inférieur à 3 %, et explique pourquoi.

## Sources 📚

- Frank J. Fabozzi, *Bond Markets, Analysis, and Strategies*.
- Agence France Trésor : rendements des OAT.
- Autorité des marchés financiers : guides sur les obligations.
