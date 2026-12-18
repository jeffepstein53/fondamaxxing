---
titre: "Parité des taux d'intérêt"
emoji: "🔗"
anglais: "interest rate parity (covered and uncovered)"
sousBranche: devises-et-change
ordre: 4
nature: theorie
niveau: expert
essentiel: false
resume: "Le lien entre écarts de taux et taux de change à terme : couverte, elle se vérifie presque toujours ; non couverte, elle échoue souvent, ce qui rend possible le carry trade."
prerequis: ["moteurs-des-devises", "prix-du-temps"]
lies: ["carry-trade", "moteurs-des-devises", "ppa-devises", "futures", "swaps", "couverture"]
statut: redige
---

Imagine que tu as 100 € et que tu hésites entre un placement en euros à 2 % et un placement en dollars à 4,5 %. Le placement en dollars rapporte plus… mais tu dois convertir tes euros en dollars, puis tes dollars en euros dans un an. Si le dollar baisse entre-temps, ton gain peut disparaître. La **parité des taux d'intérêt** décrit le lien entre les écarts de taux et l'évolution attendue ou garantie des monnaies.

## 1. C'est quoi ? 🧩

Il existe deux versions :

- **La parité couverte** : l'écart de taux entre deux monnaies est exactement compensé par l'écart entre le taux de change **à terme** (fixé aujourd'hui pour une livraison future) et le taux de change **au comptant**. Si on se couvre contre le risque de change, on ne gagne rien de plus en plaçant dans la monnaie qui rapporte le plus.
- **La parité non couverte** : la monnaie qui offre un taux plus élevé devrait, **en moyenne**, se déprécier d'un montant égal à l'écart de taux. Sans couverture, il n'y aurait pas de gain systématique.

> **En langage de pro :** *covered interest parity (CIP)*, *uncovered interest parity (UIP)*, *forward points*, *cross-currency basis*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elle explique le prix des contrats de change à terme**, utilisés par les entreprises pour se couvrir (voir [Couverture](/marches-et-instruments/couverture)).
- **L'échec de la parité non couverte** rend possible le *carry trade*, une stratégie très répandue (voir [Carry trade](/monnaie-et-taux/carry-trade)).
- **Les écarts à la parité couverte** révèlent des tensions sur le financement en dollars.

## 4. Comment ça marche ⚙️

### La parité couverte, en chiffres

- Taux au comptant : EUR/USD = 1,10.
- Taux à un an : 4,5 % sur le dollar, 2 % sur l'euro.

Le taux de change à terme à un an doit être : 1,10 × (1,045 ÷ 1,02) ≈ **1,127**.

Pourquoi ? Placer 1 € à 2 % donne 1,02 € dans un an. Convertir 1 € en 1,10 $ et le placer à 4,5 % donne 1,1495 $, qu'on revend à terme à 1,127 : on retrouve environ 1,02 €. Aucun gain sans risque possible : sinon, des arbitragistes en profiteraient immédiatement.

-> Le taux à terme intègre l'écart de taux. Une entreprise européenne qui se couvre contre le dollar « paie » ou « reçoit » cet écart.

### La parité non couverte, souvent démentie

Selon la parité non couverte, le dollar, mieux rémunéré, devrait perdre environ 2,5 % face à l'euro sur l'année. En pratique, **c'est souvent l'inverse** à court terme : les monnaies à taux élevés ont tendance à se maintenir, voire à s'apprécier. C'est l'**énigme de la prime à terme** (*forward premium puzzle*), documentée par Eugene Fama en 1984.

## 5. Exemples réels 🌍

- **Les entreprises exportatrices.** Un exportateur européen qui vend en dollars et se couvre à terme reçoit un taux de change qui intègre l'écart de taux entre le dollar et l'euro : quand les taux américains sont nettement plus élevés, la couverture lui est favorable.
- **Les écarts à la parité couverte depuis 2008.** Après la crise financière, des écarts persistants à la parité couverte sont apparus, surtout pour emprunter des dollars, en raison des contraintes réglementaires des banques et de la forte demande de dollars. Ce phénomène, appelé « base » de change, a été documenté par Wenxin Du, Alexander Tepper et Adrien Verdelhan (2018).

## 6. Passer à la pratique 🛠️

1. **Pour comprendre un taux de change à terme**, calcule l'écart de taux entre les deux monnaies.
2. **Pour un placement à l'étranger couvert**, rappelle-toi que tu reçois à peu près le taux de ta propre monnaie, pas le taux étranger.
3. **Pour un placement non couvert**, tu prends un risque de change : le rendement supplémentaire n'est pas garanti.

## 7. Les erreurs classiques ⚠️

- **Croire qu'on peut capter sans risque le taux plus élevé d'une monnaie étrangère.**
- **Prendre le taux de change à terme pour une prévision** : il reflète surtout l'écart de taux.
- **Confondre parité couverte (presque toujours vraie) et non couverte (souvent fausse).**

## 8. Niveau expert 🎓

- **Les explications de l'échec de la parité non couverte.** Une prime de risque (les monnaies à taux élevés chutent en période de crise), des anticipations imparfaites, ou des contraintes de financement sont les principales explications avancées.
- **La base de change comme indicateur de stress.** Un élargissement de la base de change euro-dollar ou yen-dollar signale une tension sur le financement en dollars, souvent observée lors des crises et en fin de trimestre.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Parité couverte : le taux à terme intègre l'écart de taux, pas de gain sans risque.
- Parité non couverte : souvent démentie à court terme.
- Un placement étranger couvert rapporte à peu près le taux domestique.
- L'échec de la parité non couverte rend le carry trade possible.

## Conclusion 🏁

La parité des taux d'intérêt est la mécanique fine qui relie taux et devises. Couverte, elle empêche les gains faciles ; non couverte, elle laisse place à des stratégies rémunératrices mais risquées. La comprendre, c'est savoir ce qu'on gagne vraiment, et ce qu'on risque, en investissant dans une autre monnaie.

À toi de jouer : avec les taux à un an actuels en euros et en dollars et l'EUR/USD du jour, calcule le taux de change à terme théorique à un an.

## Sources 📚

- Eugene F. Fama, « Forward and Spot Exchange Rates », *Journal of Monetary Economics*, 1984.
- W. Du, A. Tepper et A. Verdelhan, « Deviations from Covered Interest Rate Parity », *Journal of Finance*, 2018.
- Banque des règlements internationaux : études sur la base de change.
