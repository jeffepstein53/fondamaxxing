---
titre: "L'indice de la peur (VIX)"
emoji: "😱"
anglais: "VIX volatility index"
sousBranche: derives
ordre: 5
nature: indicateur
niveau: intermediaire
essentiel: true
resume: "L'indice qui mesure la volatilité attendue de la Bourse américaine sur 30 jours, tirée du prix des options : le thermomètre de la peur des marchés."
prerequis: ["options", "volatilite"]
lies: ["options", "volatilite", "risk-on-risk-off", "indicateurs-de-sentiment", "conditions-financieres", "krachs", "cygnes-noirs"]
statut: redige
---

Imagine que les assureurs augmentent brutalement le prix des assurances contre les incendies dans une ville. Même sans voir de fumée, tu comprends qu'ils sentent un danger. Le **VIX** fonctionne de la même façon : il mesure combien les investisseurs sont prêts à payer pour s'assurer contre les mouvements de la Bourse américaine. Quand il s'envole, c'est que la peur monte.

## 1. C'est quoi ? 🧩

Le **VIX** est **un indice calculé par le Chicago Board Options Exchange (CBOE) qui mesure la volatilité attendue de l'indice S&P 500 sur les 30 prochains jours**, à partir des prix des options sur cet indice (voir [Les options](/marches-et-instruments/options)).

Il s'exprime en **pourcentage annualisé**. On le surnomme souvent l'**indice de la peur**.

Repères approximatifs :

| Niveau du VIX | Climat de marché typique |
|---|---|
| sous 15 | calme, voire complaisance |
| 15 à 25 | normal |
| 25 à 40 | inquiétude, forte agitation |
| au-dessus de 40 | panique |

> **En langage de pro :** *VIX*, *implied volatility* (volatilité implicite), *fear gauge*, *VSTOXX* (équivalent européen sur l'Euro Stoxx 50), *term structure of volatility*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **C'est un baromètre du stress financier** suivi par tous les investisseurs (voir [Risk-on / risk-off](/marches-et-instruments/risk-on-risk-off)).
- **Il évolue généralement en sens inverse des actions** : quand la Bourse chute, le VIX bondit.
- **Il sert à la gestion du risque** : de nombreux fonds réduisent leur exposition quand la volatilité monte.

## 4. Comment ça marche ⚙️

### Que signifie un VIX à 20 ?

Le marché anticipe une volatilité annualisée de 20 % pour le S&P 500. Cela correspond à des variations typiques d'environ :

- **5,8 % sur un mois** (20 ÷ √12) ;
- **1,3 % par jour** (20 ÷ √252).

Avec un VIX à 40, les variations journalières typiques attendues passent à environ **2,5 %**.

### Pourquoi il monte quand la Bourse baisse

En période de baisse, les investisseurs achètent des options de vente pour se protéger, ce qui fait monter leur prix et donc la volatilité implicite. Les baisses de marché sont aussi souvent plus brutales que les hausses.

### La volatilité implicite et la volatilité réalisée

- **La volatilité implicite** (le VIX) est celle que le marché **anticipe**, d'après les prix des options.
- **La volatilité réalisée** est celle qui s'est effectivement produite (voir [Volatilité](/risque-et-portefeuille/volatilite)).

En temps normal, la volatilité implicite est souvent un peu supérieure à la volatilité réalisée : les acheteurs d'options paient une prime d'assurance.

## 5. Exemples réels 🌍

- **Les records.** Le VIX a clôturé autour de 80 en novembre 2008, pendant la crise financière, et à un record d'environ 82,7 le 16 mars 2020, au début de la pandémie [à vérifier à la source : CBOE].
- **Le « Volmageddon » (février 2018).** Le 5 février 2018, le VIX a plus que doublé en une séance ; des produits financiers qui pariaient sur une volatilité basse se sont effondrés, et l'un d'eux a été liquidé.
- **Août 2024.** Le 5 août 2024, lors du débouclage du carry trade sur le yen, le VIX a brièvement dépassé 60 en séance avant de redescendre rapidement (voir [Carry trade](/monnaie-et-taux/carry-trade)).

## 6. Passer à la pratique 🛠️

1. **Suis le VIX comme un indicateur de climat** : très bas, il peut signaler une complaisance ; très haut, une panique.
2. **Ne cherche pas à « acheter le VIX » comme une action** : les produits qui le suivent (contrats à terme, ETF) perdent souvent de la valeur avec le temps, en raison de la structure des contrats à terme.
3. **Croise-le avec d'autres indicateurs** de sentiment et de crédit (voir [Écart de crédit](/monnaie-et-taux/spread-de-credit)).
4. **En période de VIX très élevé**, rappelle-toi que les grandes baisses s'accompagnent souvent de grands rebonds : vendre dans la panique est rarement une bonne idée.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Croire que le VIX prévoit la direction du marché** : il mesure l'ampleur attendue des mouvements, pas leur sens.
- **Investir dans des produits liés au VIX à long terme** sans comprendre leur érosion.
- **Prendre un VIX bas pour une garantie de calme.**

## 8. Niveau expert 🎓

- **La structure par terme.** En temps normal, les contrats à terme sur le VIX à échéance lointaine sont plus chers que les plus proches (contango) ; en crise, la structure s'inverse (backwardation). L'inversion de cette structure est un signal de stress suivi par les professionnels.
- **La méthode de calcul.** Depuis 2003, le VIX est calculé à partir d'un large éventail de prix d'options de vente et d'achat sur le S&P 500, sans dépendre d'un modèle particulier comme celui de Black-Scholes. Le premier VIX, lancé en 1993, reposait sur des options sur l'indice S&P 100.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- VIX = volatilité attendue du S&P 500 sur 30 jours, tirée des options.
- VIX 20 ≈ variations typiques de 1,3 % par jour.
- Il monte quand la Bourse baisse.
- Il mesure l'ampleur attendue, pas la direction.

## Conclusion 🏁

Le VIX est le sismographe de la Bourse. Il ne dit pas où va le marché, mais il dit à quel point les investisseurs ont peur. Savoir le lire, c'est garder la tête froide quand l'aiguille s'affole et rester vigilant quand elle semble endormie.

À toi de jouer : regarde l'historique du VIX depuis 2007 et repère ses trois plus grands pics. À quels événements correspondent-ils ?

## Sources 📚

- CBOE : *VIX White Paper* et données historiques.
- Robert E. Whaley, « The Investor Fear Gauge », *Journal of Portfolio Management*, 2000.
- Qontigo/STOXX : indice VSTOXX.
- SEC : rapports sur les produits liés à la volatilité (février 2018).
