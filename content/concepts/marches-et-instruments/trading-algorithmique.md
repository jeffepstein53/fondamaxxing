---
titre: "Le trading algorithmique et à haute fréquence"
emoji: "🤖"
anglais: "algorithmic and high-frequency trading"
sousBranche: flux-et-intermarches
ordre: 4
nature: concept
niveau: expert
essentiel: false
resume: "Des programmes informatiques passent une grande partie des ordres de Bourse, parfois en millionièmes de seconde : ils améliorent la liquidité en temps normal, mais peuvent amplifier les accidents."
prerequis: ["carnet-d-ordres", "teneurs-de-marche"]
lies: ["teneurs-de-marche", "carnet-d-ordres", "liquidite-de-marche", "places-de-marche", "backtesting", "types-d-investisseurs", "krachs"]
statut: redige
---

Imagine une course où certains coureurs sont à pied, d'autres en voiture, et quelques-uns en avion. Sur les marchés modernes, les humains qui cliquent sur un bouton sont les coureurs à pied ; les programmes informatiques qui envoient des milliers d'ordres par seconde sont les avions. Une grande partie des échanges en Bourse est aujourd'hui réalisée par ces **algorithmes**.

## 1. C'est quoi ? 🧩

Le **trading algorithmique**, c'est **l'utilisation de programmes informatiques pour décider et exécuter des ordres de Bourse** selon des règles prédéfinies.

On distingue plusieurs usages :

| Usage | Objectif | Horizon |
|---|---|---|
| **Algorithmes d'exécution** | découper un gros ordre en petits morceaux pour limiter son impact sur le prix | heures, jours |
| **Tenue de marché électronique** | afficher en continu des prix d'achat et de vente (voir [Les teneurs de marché](/marches-et-instruments/teneurs-de-marche)) | millisecondes à secondes |
| **Arbitrage** | profiter d'écarts de prix entre marchés ou instruments liés | millisecondes |
| **Stratégies quantitatives** | suivre des règles statistiques (tendance, retour à la moyenne, facteurs) | jours, semaines, mois |

Le **trading à haute fréquence** est une forme de trading algorithmique qui repose sur une **vitesse extrême** (des microsecondes) et un très grand nombre d'ordres, souvent annulés.

> **En langage de pro :** *algorithmic trading*, *high-frequency trading (HFT)*, *execution algorithms* (VWAP, TWAP), *latency*, *co-location*, *quant funds*, *CTA*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Une large part des volumes d'actions** aux États-Unis et en Europe est réalisée par des algorithmes, et environ la moitié des volumes d'actions américaines par des acteurs de haute fréquence selon de nombreuses estimations [à vérifier à la source].
- **Ils ont réduit les écarts acheteur-vendeur** et les coûts de transaction pour la plupart des investisseurs.
- **Ils peuvent amplifier les accidents de marché** et provoquer des « krachs éclair ».

## 4. Comment ça marche ⚙️

### La course à la vitesse

Les acteurs de haute fréquence installent leurs serveurs dans les centres de données des Bourses (*co-location*) et utilisent des liaisons par micro-ondes entre les places financières, pour gagner quelques millionièmes de seconde.

### Les bénéfices

- **Plus de liquidité** en temps normal (voir [La liquidité de marché](/marches-et-instruments/liquidite-de-marche)).
- **Des écarts plus faibles** entre prix d'achat et de vente.
- **Des prix plus cohérents** entre marchés, grâce à l'arbitrage.

### Les critiques

- **Une liquidité fantôme** : elle peut disparaître brutalement en période de stress.
- **Une course à l'armement technologique** coûteuse, qui profite surtout aux plus rapides.
- **Des risques de manipulation**, comme le placement de faux ordres (*spoofing*), interdit.
- **Des erreurs informatiques** aux conséquences immédiates et massives.

### Les stratégies quantitatives de suivi de tendance

Des fonds (souvent appelés CTA) achètent ce qui monte et vendent ce qui baisse selon des règles systématiques. Quand de nombreux fonds suivent des signaux semblables, leurs mouvements peuvent amplifier les tendances et les retournements.

## 5. Exemples réels 🌍

- **Le krach éclair du 6 mai 2010.** Les indices américains ont perdu plusieurs pourcents en quelques minutes avant de rebondir. Le rapport de la SEC et de la CFTC a pointé un gros ordre de vente exécuté par algorithme dans un marché déjà fragile, et le retrait de nombreux fournisseurs de liquidité.
- **Knight Capital (août 2012).** Une erreur de déploiement logiciel a fait perdre environ 440 millions de dollars à ce teneur de marché en 45 minutes, le conduisant au bord de la faillite.
- **Les règles européennes.** La directive MiF 2 (2018) impose aux entreprises de trading algorithmique des contrôles de risque, des tests de leurs algorithmes et une déclaration aux régulateurs ; les Bourses doivent disposer de coupe-circuits.

## 6. Passer à la pratique 🛠️

1. **Rappelle-toi que tu es face à des machines** très rapides : n'essaie pas de jouer le très court terme contre elles.
2. **Utilise des ordres à cours limité** pour éviter d'être exécuté à un mauvais prix lors d'un mouvement soudain (voir [Les types d'ordres de Bourse](/marches-et-instruments/types-d-ordres)).
3. **Si tu développes une stratégie systématique**, teste-la avec rigueur et méfie-toi de la sur-optimisation (voir [Le backtesting](/analyse-technique/backtesting)).

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Croire que tous les algorithmes sont spéculatifs** : beaucoup servent simplement à exécuter des ordres de fonds de pension ou d'assureurs.
- **Accuser les algorithmes de chaque baisse.**
- **Croire qu'un particulier peut rivaliser sur la vitesse.**

## 8. Niveau expert 🎓

- **Le débat sur les enchères discrètes.** Eric Budish, Peter Cramton et John Shim (2015) proposent de remplacer la négociation en continu par des enchères très fréquentes (par exemple toutes les fractions de seconde), pour mettre fin à la course à la vitesse sans renoncer à la liquidité.
- **Les effets sur la volatilité.** Les études empiriques montrent en général que le trading à haute fréquence réduit la volatilité et les coûts en temps normal, mais qu'il peut accentuer les mouvements extrêmes de très courte durée.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Algorithmes : exécution, tenue de marché, arbitrage, stratégies quantitatives.
- Haute fréquence : vitesse extrême, beaucoup d'ordres.
- Plus de liquidité en temps normal, risque de liquidité fantôme en crise.
- Ne joue pas la vitesse contre les machines.

## Conclusion 🏁

Les algorithmes sont devenus les principaux acteurs du quotidien des marchés. Ils rendent les échanges moins chers et plus rapides, mais ils peuvent aussi transformer un incident en krach éclair. Les comprendre, c'est mieux lire la mécanique des marchés d'aujourd'hui.

À toi de jouer : lis le résumé du rapport de la SEC et de la CFTC sur le krach éclair du 6 mai 2010 et note les trois causes principales identifiées.

## Sources 📚

- SEC et CFTC : *Findings Regarding the Market Events of May 6, 2010*.
- SEC : décision concernant Knight Capital (2013).
- Directive 2014/65/UE (MiF 2), article 17 sur le trading algorithmique.
- E. Budish, P. Cramton et J. Shim, « The High-Frequency Trading Arms Race », *Quarterly Journal of Economics*, 2015.
- Michael Lewis, *Flash Boys* (2014).
