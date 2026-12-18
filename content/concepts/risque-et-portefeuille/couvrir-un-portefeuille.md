---
titre: "Couvrir un portefeuille"
emoji: "☂️"
anglais: "portfolio hedging"
sousBranche: risque-du-trader
ordre: 5
nature: methode
niveau: expert
essentiel: false
resume: "Se protéger contre une baisse avec des options, des ventes à terme ou une réduction d'exposition. Toute couverture a un coût, direct ou caché : la meilleure est souvent la plus simple."
prerequis: ["options", "couverture", "beta"]
lies: ["options", "couverture", "grecques", "vix", "beta", "cygnes-noirs", "correlations-de-crise", "stress-tests", "allocation-strategique"]
statut: redige
---

Imagine que tu pars en randonnée. Tu peux emporter un parapluie à chaque sortie : il te protège, mais il pèse dans ton sac même par beau temps. Tu peux aussi choisir des chemins moins exposés, ou partir moins longtemps. **Couvrir un portefeuille**, c'est choisir son parapluie : plus il protège, plus il coûte, et il coûte même les jours où il ne pleut pas.

## 1. C'est quoi ? 🧩

**Couvrir un portefeuille**, c'est **mettre en place une protection contre une baisse** de sa valeur, en acceptant en échange un coût ou une limitation des gains (voir [La couverture](/marches-et-instruments/couverture)).

Les principales méthodes :

| Méthode | Principe | Coût |
|---|---|---|
| Réduire l'exposition | vendre une partie des actifs risqués | gains perdus si le marché monte |
| Diversifier | ajouter des actifs qui résistent en crise | rendement parfois plus faible |
| Vendre à terme | vendre des contrats à terme sur indice | annule aussi les gains |
| Acheter des options de vente | droit de vendre à un prix plancher | prime payée à chaque fois |
| Tunnel (*collar*) | acheter une option de vente et vendre une option d'achat | gains plafonnés |
| Couvrir le change | neutraliser l'effet de la devise | coût lié à l'écart de taux entre devises |

> **En langage de pro :** *hedging*, *protective put*, *collar*, *index futures hedge*, *beta hedge*, *tail hedging*, *cost of carry*, *currency hedge*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Une protection peut éviter une vente panique** ou une perte insupportable à un moment critique (approche de la retraite, achat immobilier).
- **Toute couverture a un prix**, et une couverture permanente peut coûter plus cher que les baisses qu'elle évite.
- **Comprendre les couvertures permet de juger les produits « protégés »** proposés aux particuliers.

## 4. Comment ça marche ⚙️

### L'option de vente protectrice

Un portefeuille qui suit un indice. On achète une option de vente à un an qui garantit le droit de vendre à 90 % de la valeur actuelle, pour une prime de 4 % (le prix réel dépend de la volatilité et des taux, voir [Les options](/marches-et-instruments/options)).

| Le marché sur un an | Sans couverture | Avec l'option de vente |
|---|---|---|
| − 30 % | − 30 % | − 10 % − 4 % de prime = **− 14 %** |
| − 10 % | − 10 % | **− 14 %** |
| 0 % | 0 % | **− 4 %** |
| + 15 % | + 15 % | **+ 11 %** |

La perte est plafonnée, mais la prime est payée dans tous les cas.

### Le tunnel

On achète l'option de vente à 90 % et on vend une option d'achat à 110 %, dont la prime finance la première. Résultat : un portefeuille qui ne peut ni perdre plus de 10 % ni gagner plus de 10 % sur la période, pour un coût proche de zéro.

### La couverture par le bêta

Pour neutraliser le risque de marché d'un portefeuille de 100 000 € au bêta de 1,2, on vend l'équivalent d'environ 120 000 € de contrats à terme sur indice (voir [Le bêta](/risque-et-portefeuille/beta)). On garde alors seulement le risque propre aux titres choisis.

### Le prix de l'assurance

Les options de vente coûtent le plus cher quand la peur est forte (voir [L'indice de la peur (VIX)](/marches-et-instruments/vix)). Acheter une protection après une chute revient souvent à acheter une assurance incendie pendant que la maison brûle.

## 5. Exemples réels 🌍

- **Les indices de stratégie de protection.** L'indice CBOE PPUT, qui simule un portefeuille d'actions américaines couvert en permanence par des options de vente, a nettement fait moins bien que l'indice non couvert sur longue période [à vérifier à la source : CBOE].
- **Les couvertures de queue.** Certains fonds spécialisés achètent en continu des options de vente très éloignées du prix actuel : ils perdent un peu presque chaque année et gagnent énormément lors des krachs, comme en mars 2020 (voir [Les cygnes noirs](/risque-et-portefeuille/cygnes-noirs)).
- **Les ETF couverts en euros** neutralisent le risque de change d'actions étrangères, avec des frais et un coût de couverture.

## 6. Passer à la pratique 🛠️

1. **Commence par la couverture la plus simple** : une allocation adaptée à ton profil, avec une part de placements sûrs, est la meilleure protection permanente (voir [L'allocation stratégique](/risque-et-portefeuille/allocation-strategique)).
2. **Couvre pour une raison précise et une durée limitée** : un besoin d'argent à date fixe, une concentration temporaire.
3. **Calcule le coût annuel** de la protection et compare-le à la perte évitée dans tes scénarios.
4. **Méfie-toi des produits structurés « capital protégé »** : comprends la protection exacte, sa durée, le plafonnement des gains et le risque de l'émetteur.
5. **N'utilise les options que si tu maîtrises leur fonctionnement** (voir [Les grecques](/marches-et-instruments/grecques)).

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Se couvrir après la baisse**, quand la protection est la plus chère.
- **Payer une couverture permanente** qui ronge le rendement de long terme.
- **Croire qu'une couverture est parfaite** : décalage entre l'indice couvert et le portefeuille réel, risque de l'intermédiaire.
- **Vendre des options pour « financer » sa protection** sans mesurer le risque pris.

## 8. Niveau expert 🎓

- **La convexité.** Une option de vente est « convexe » : sa valeur augmente de plus en plus vite quand le marché chute. C'est ce qui en fait une protection efficace contre les krachs, et ce qui la rend chère.
- **La prime de risque de volatilité.** En moyenne, la volatilité implicite des options dépasse la volatilité qui se réalise ensuite : acheter des options est donc, en moyenne, perdant. Les acheteurs paient une assurance, les vendeurs encaissent une prime de risque.
- **La couverture dynamique.** L'assurance de portefeuille des années 1980 consistait à répliquer une option de vente en vendant des contrats à terme à mesure que le marché baissait ; ces ventes mécaniques ont été mises en cause dans l'amplification du krach de 1987 (voir [Le krach de 1987](/histoire-et-cadre/krach-1987)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Toute protection coûte : en prime, en gains plafonnés ou en rendement.
- La meilleure couverture permanente est une allocation adaptée.
- Couvre pour une raison précise, une durée limitée.
- Achète l'assurance avant l'incendie, pas pendant.

## Conclusion 🏁

Couvrir un portefeuille, c'est arbitrer entre sécurité et coût. Les outils sophistiqués existent et ont leur place, mais pour la plupart des investisseurs la meilleure protection reste la plus simple : ne pas prendre plus de risque qu'on ne peut en supporter. Le reste est une assurance, à acheter en connaissance de cause.

À toi de jouer : identifie un moment de ta vie où une baisse de ton portefeuille serait particulièrement grave, et réfléchis à la protection la plus simple pour cette période.

## Sources 📚

- John C. Hull, *Options, Futures and Other Derivatives* (éditions successives).
- CBOE : méthodologie et historique de l'indice S&P 500 5% Put Protection (PPUT).
- Autorité des marchés financiers : guides sur les produits structurés.
- Brady Commission, *Report of the Presidential Task Force on Market Mechanisms* (1988).
