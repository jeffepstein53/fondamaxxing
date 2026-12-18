---
titre: "Convexité"
emoji: "🌙"
anglais: "convexity"
sousBranche: obligations
ordre: 5
nature: indicateur
niveau: expert
essentiel: false
resume: "La courbure de la relation entre prix et taux : pour une même variation des taux, une obligation gagne un peu plus en cas de baisse qu'elle ne perd en cas de hausse."
prerequis: ["duration"]
lies: ["duration", "prix-et-rendement", "grecques", "couverture", "options"]
statut: redige
---

Imagine que tu marches sur une colline arrondie. Si tu fais un pas vers le bas, tu descends un peu ; si tu fais un pas vers le haut, tu montes, mais pas tout à fait autant que tu serais descendu. La relation entre le prix d'une obligation et les taux d'intérêt a cette forme arrondie. Cette courbure s'appelle la **convexité**.

## 1. C'est quoi ? 🧩

La **duration** donne une estimation **en ligne droite** de la variation du prix d'une obligation quand les taux changent (voir [Duration](/marches-et-instruments/duration)). Mais la vraie relation est **courbe**.

La **convexité** mesure **cette courbure**. Pour une obligation classique, elle est **positive** :

- quand les taux **baissent**, le prix **monte un peu plus** que ce qu'annonce la duration ;
- quand les taux **montent**, le prix **baisse un peu moins** que ce qu'annonce la duration.

> **En langage de pro :** *convexity*, *positive / negative convexity*, *gamma* (pour les options).

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **La duration seule se trompe pour les fortes variations de taux.**
- **La convexité est un avantage pour le détenteur** d'obligations classiques : à duration égale, plus de convexité, c'est mieux.
- **Certaines obligations ont une convexité négative** (titres remboursables par anticipation, titres adossés à des crédits immobiliers), ce qui est un piège pour les investisseurs.

## 4. Comment ça marche ⚙️

### Un exemple chiffré

Une obligation à 30 ans, coupon de 3 %, taux du marché à 3 % (prix de 100). Sa duration modifiée est d'environ 19,6 : la règle de la duration annonce environ ± 19,6 % pour une variation d'un point.

| Variation des taux | Estimation par la duration | Variation réelle du prix |
|---|---|---|
| − 1 point | + 19,6 % | **+ 22,4 %** |
| + 1 point | − 19,6 % | **− 17,3 %** |
| − 2 points | + 39,2 % | **+ 51,6 %** |
| + 2 points | − 39,2 % | **− 30,7 %** |

-> Plus la variation est forte, plus l'écart entre la duration et la réalité est important, et il joue toujours **en faveur** du détenteur d'une obligation à convexité positive.

### Ce qui augmente la convexité

- **Une échéance longue.**
- **Un coupon faible.**
- **Des flux étalés dans le temps.**

### La convexité négative

Une obligation que l'émetteur peut rembourser par anticipation a une convexité négative quand les taux baissent : son prix monte peu, car l'émetteur va probablement la rembourser pour réemprunter moins cher. C'est le cas des titres adossés à des crédits immobiliers américains, car les ménages renégocient leur prêt quand les taux baissent.

## 5. Exemples réels 🌍

- **Les obligations très longues en 2020-2022.** La forte convexité des obligations à très long terme a amplifié leurs gains quand les taux sont tombés près de zéro, puis leurs pertes ont été très importantes quand les taux ont fortement remonté, la duration dominant pour des variations aussi fortes.
- **Le marché hypothécaire américain.** Les gérants de titres adossés à des crédits immobiliers couvrent leur convexité négative en achetant ou vendant des obligations d'État quand les taux bougent, ce qui peut amplifier les mouvements du marché des taux.

## 6. Passer à la pratique 🛠️

1. **Pour de petites variations de taux**, la duration suffit.
2. **Pour des scénarios extrêmes**, calcule directement le prix à différents niveaux de taux plutôt que d'utiliser la duration seule.
3. **Méfie-toi des obligations remboursables par anticipation** : leur potentiel de hausse est limité.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Utiliser la duration seule pour estimer l'effet d'une forte variation de taux.**
- **Croire que toutes les obligations ont une convexité positive.**
- **Oublier que la convexité a un prix** : à rendement égal, les marchés font souvent payer la convexité.

## 8. Niveau expert 🎓

- **L'approximation du second ordre.** La variation de prix se décompose en : − duration × variation des taux + ½ × convexité × (variation des taux)². Le second terme est toujours positif pour une convexité positive.
- **Le lien avec les options.** La convexité d'une obligation joue le même rôle que le gamma d'une option (voir [Les grecques](/marches-et-instruments/grecques)) : elle profite des grands mouvements. Acheter de la convexité revient à acheter de la volatilité.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Convexité = courbure de la relation prix-taux.
- Positive : gain un peu plus fort à la baisse des taux, perte un peu plus faible à la hausse.
- Elle compte surtout pour les fortes variations et les échéances longues.
- Attention aux obligations à convexité négative.

## Conclusion 🏁

La convexité est le détail qui sépare l'approximation de la réalité dans le monde des obligations. Elle explique pourquoi les obligations longues réagissent de façon asymétrique, et pourquoi certaines obligations cachent des pièges. C'est un outil d'expert, mais l'intuition est simple : la colline est arrondie.

À toi de jouer : calcule le prix d'une obligation à 10 ans, coupon 3 %, pour des taux de 1 % et de 5 %, et compare les gains et pertes à la règle de la duration.

## Sources 📚

- Frank J. Fabozzi, *Bond Markets, Analysis, and Strategies*.
- John C. Hull, *Options, Futures, and Other Derivatives*.
- Banque des règlements internationaux : études sur la couverture de la convexité hypothécaire.
