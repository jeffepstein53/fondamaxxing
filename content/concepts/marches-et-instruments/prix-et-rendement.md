---
titre: "Prix et rendement d'une obligation"
emoji: "⚖️"
anglais: "bond price and yield"
sousBranche: obligations
ordre: 2
nature: theorie
niveau: debutant
essentiel: true
resume: "Quand les taux montent, le prix des obligations existantes baisse, et inversement : la balançoire fondamentale des marchés de taux."
prerequis: ["obligation", "actualisation"]
lies: ["obligation", "rendement-a-l-echeance", "duration", "convexite", "taux-directeur", "prix-du-temps", "qe-qt"]
statut: redige
---

Imagine que tu as acheté une obligation qui te rapporte 3 % par an. Le lendemain, l'État en émet de nouvelles qui rapportent 4 %. Qui voudra racheter ton obligation à 3 % au même prix ? Personne. Pour la revendre, tu devras baisser son prix, jusqu'à ce qu'elle devienne aussi intéressante que les nouvelles. C'est la règle d'or des obligations : **quand les taux montent, les prix baissent**.

## 1. C'est quoi ? 🧩

Le **prix** d'une obligation et son **rendement** varient **en sens inverse** :

- **les taux du marché montent** -> **le prix des obligations existantes baisse** ;
- **les taux du marché baissent** -> **le prix des obligations existantes monte**.

Le **rendement**, c'est ce que rapporte l'obligation compte tenu du prix payé. Le **coupon**, lui, est fixé une fois pour toutes à l'émission.

> **En langage de pro :** *price-yield relationship*, *yield*, *coupon*, *par* (pair : prix égal à 100 % de la valeur nominale), *discount* (sous le pair), *premium* (au-dessus du pair).

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **C'est la mécanique de base de tous les marchés de taux.**
- **Elle explique pourquoi les obligations ont tant baissé en 2022**, quand les taux ont fortement monté.
- **Elle explique pourquoi les banques centrales agissent sur les prix des actifs** en achetant des obligations (voir [QE et QT](/monnaie-et-taux/qe-qt)).

## 4. Comment ça marche ⚙️

### Le prix, c'est la valeur actuelle des paiements futurs

Le prix d'une obligation est la somme de tous les coupons et du remboursement final, **actualisés** au taux du marché (voir [Actualisation](/fondations/actualisation)).

### Un exemple chiffré

Une obligation de 100 € de valeur nominale, coupon de 3 % (3 € par an), échéance dans 10 ans :

| Taux du marché | Prix de l'obligation | Variation |
|---|---|---|
| 3 % | 100,00 € | — |
| 4 % | 91,89 € | − 8,1 % |
| 2 % | 108,98 € | + 9,0 % |

-> Une hausse d'un point des taux fait perdre environ 8 % de valeur à cette obligation à 10 ans. Une baisse d'un point lui fait gagner un peu plus de 9 %.

### Pourquoi le prix s'ajuste

À 91,89 €, l'acheteur reçoit toujours 3 € de coupon par an et 100 € à l'échéance. Le gain entre 91,89 € et 100 €, ajouté aux coupons, lui donne un rendement total d'environ **4 %** par an : autant qu'une obligation neuve.

### Le rendement courant et le rendement à l'échéance

- **Le rendement courant** = coupon ÷ prix : 3 ÷ 91,89 ≈ **3,26 %**.
- **Le rendement à l'échéance** tient compte aussi du gain ou de la perte jusqu'au remboursement : ici **4 %** (voir [Le rendement à l'échéance](/marches-et-instruments/rendement-a-l-echeance)).

### Ce qui amplifie l'effet

- **L'échéance** : plus elle est lointaine, plus le prix est sensible aux taux (voir [Duration](/marches-et-instruments/duration)).
- **Le coupon** : plus il est faible, plus le prix est sensible.

## 5. Exemples réels 🌍

- **2022, l'année noire.** Les indices d'obligations d'État de la zone euro et des États-Unis ont perdu plus de 15 % sur l'année, et les obligations à très long terme bien davantage, après des années de taux bas [à vérifier à la source].
- **Les obligations autrichiennes à 100 ans.** Une obligation de l'État autrichien à échéance 2120, émise en 2020 avec un coupon de 0,85 %, a perdu une grande partie de sa valeur quand les taux sont remontés en 2022, illustrant la sensibilité extrême des obligations très longues [à vérifier à la source pour l'ampleur].
- **Silicon Valley Bank (2023).** La banque avait acheté beaucoup d'obligations à long terme à des taux très bas ; la hausse des taux a fait baisser leur valeur, ce qui a contribué à sa faillite (voir [Comment fonctionne une banque commerciale](/monnaie-et-taux/banques-commerciales)).

## 6. Passer à la pratique 🛠️

1. **Avant d'acheter une obligation ou un fonds obligataire**, demande-toi ce qui se passe si les taux montent d'un point.
2. **Regarde la durée** : à court terme, le risque de taux est faible ; à long terme, il est important.
3. **Rappelle-toi qu'en gardant une obligation jusqu'à l'échéance**, les variations de prix intermédiaires s'effacent (si l'émetteur ne fait pas défaut).
4. **Un fonds obligataire n'a pas d'échéance** : son prix reste sensible aux taux en permanence.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Croire que prix et rendement montent ensemble.**
- **Confondre coupon et rendement.**
- **Croire qu'une obligation d'État est sans risque de perte** : son prix peut fortement baisser avant l'échéance.

## 8. Niveau expert 🎓

- **L'asymétrie.** Pour une même variation des taux, le gain en cas de baisse est un peu supérieur à la perte en cas de hausse (+ 9,0 % contre − 8,1 % dans l'exemple). C'est la **convexité** (voir [Convexité](/marches-et-instruments/convexite)).
- **Le prix « pied de coupon » et le prix « plein ».** Les prix d'obligations sont souvent affichés sans les intérêts courus depuis le dernier coupon (prix pied de coupon) ; l'acheteur paie en plus ces intérêts courus.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Taux en hausse = prix des obligations existantes en baisse.
- Prix = valeur actuelle des coupons et du remboursement.
- Plus l'échéance est longue, plus l'effet est fort.
- Gardée jusqu'à l'échéance, l'obligation rapporte son rendement initial (hors défaut).

## Conclusion 🏁

La balançoire entre prix et rendement est la loi fondamentale des obligations. Une fois comprise, elle explique les gains et les pertes des marchés de taux, les effets des décisions des banques centrales et certaines faillites bancaires. C'est indispensable pour investir en obligations en connaissance de cause.

À toi de jouer : calcule le prix d'une obligation à 10 ans avec un coupon de 3 % si les taux montent à 5 %.

## Sources 📚

- Autorité des marchés financiers : guides sur les obligations.
- Frank J. Fabozzi, *Bond Markets, Analysis, and Strategies*.
- Agence France Trésor : prix et rendements des OAT.
