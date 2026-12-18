---
titre: "Les options (call et put)"
emoji: "🎟️"
anglais: "options (calls and puts)"
sousBranche: derives
ordre: 3
nature: concept
niveau: intermediaire
essentiel: true
resume: "Le droit, mais pas l'obligation, d'acheter ou de vendre un actif à un prix fixé : un outil d'assurance ou de spéculation, à manier avec précaution."
prerequis: ["produit-derive", "action"]
lies: ["grecques", "vix", "couverture", "produit-derive", "futures", "levier-et-marge", "short-squeeze"]
statut: redige
---

Imagine que tu repères une maison à 300 000 €. Tu n'es pas encore sûr de vouloir l'acheter, alors tu paies 5 000 € au propriétaire pour qu'il te la réserve à ce prix pendant six mois. Si les prix montent, tu achètes à 300 000 € une maison qui en vaut plus. S'ils baissent, tu renonces : tu as perdu tes 5 000 €, mais pas plus. Tu viens d'acheter une **option**.

## 1. C'est quoi ? 🧩

Une **option** est **un contrat qui donne à son acheteur le droit, mais pas l'obligation, d'acheter ou de vendre un actif** (le sous-jacent) **à un prix fixé à l'avance** (le prix d'exercice), pendant une période ou à une date donnée. L'acheteur paie pour ce droit une **prime**.

- **Le call (option d'achat)** : le droit d'**acheter** au prix d'exercice. Il gagne de la valeur quand le prix du sous-jacent **monte**.
- **Le put (option de vente)** : le droit de **vendre** au prix d'exercice. Il gagne de la valeur quand le prix **baisse**.

Le **vendeur** de l'option encaisse la prime, mais doit honorer le contrat si l'acheteur l'exerce : son risque peut être très élevé.

> **En langage de pro :** *call*, *put*, *strike* (prix d'exercice), *premium* (prime), *expiry* (échéance), *in / at / out of the money*, *European / American options*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elles servent d'assurance** : un put protège un portefeuille contre une forte baisse (voir [Couverture](/marches-et-instruments/couverture)).
- **Elles permettent de spéculer avec un fort effet de levier**, avec un risque de perte totale de la prime.
- **Leur prix révèle les anticipations de volatilité** du marché (voir [L'indice de la peur (VIX)](/marches-et-instruments/vix)).
- **Les volumes d'options ont explosé** ces dernières années, notamment les options à très courte échéance, au point d'influencer les marchés d'actions.

## 4. Comment ça marche ⚙️

### Un call, en chiffres

Une action cote 100 €. Tu achètes un call de prix d'exercice 100 € pour une prime de 5 €, à échéance trois mois.

| Cours de l'action à l'échéance | Gain ou perte de l'acheteur du call | En % de la prime |
|---|---|---|
| 90 € | − 5 € (le call ne vaut rien) | − 100 % |
| 100 € | − 5 € | − 100 % |
| 105 € | 0 € (point mort) | 0 % |
| 120 € | 120 − 100 − 5 = **+ 15 €** | **+ 300 %** |

Si tu avais acheté l'action à 100 €, elle aurait rapporté + 20 % à 120 €. Le call a rapporté + 300 %, mais il aurait tout perdu si l'action n'avait pas dépassé 100 € : c'est l'**effet de levier** des options.

### Un put, comme une assurance

Tu détiens l'action à 100 €. Tu achètes un put de prix d'exercice 100 € pour 4 €. Si l'action tombe à 80 €, ton put te rapporte 100 − 80 − 4 = **16 €**, qui compensent en grande partie ta perte sur l'action. Si l'action monte, tu as payé 4 € d'assurance pour rien… comme une assurance habitation quand il n'y a pas de sinistre.

### Ce qui détermine le prix d'une option

- le cours du sous-jacent et le prix d'exercice ;
- le temps restant avant l'échéance ;
- la **volatilité attendue** du sous-jacent : plus elle est forte, plus l'option est chère ;
- les taux d'intérêt et les dividendes.

La sensibilité du prix à chacun de ces facteurs se mesure par les **grecques** (voir [Les grecques](/marches-et-instruments/grecques)).

## 5. Exemples réels 🌍

- **Black et Scholes (1973).** Fischer Black et Myron Scholes, avec Robert Merton, ont publié une formule de prix des options qui a révolutionné la finance ; Scholes et Merton ont reçu le prix Nobel en 1997 (Black était décédé en 1995). La même année 1973, le Chicago Board Options Exchange (CBOE) a ouvert, premier marché organisé d'options sur actions.
- **L'affaire GameStop (janvier 2021).** Des achats massifs de calls par des particuliers ont contribué à une envolée spectaculaire de l'action, en obligeant les vendeurs d'options à acheter des actions pour se couvrir (voir [Short squeeze](/marches-et-instruments/short-squeeze)).
- **Les options à échéance d'un jour (0DTE).** Les options sur l'indice S&P 500 arrivant à échéance le jour même représentent une part importante des volumes d'options sur cet indice depuis 2022-2023 [à vérifier à la source : CBOE].

## 6. Passer à la pratique 🛠️

1. **Commence par comprendre le profil de gain et de perte** de chaque position, à l'aide d'un tableau comme ci-dessus.
2. **Acheter une option** : perte maximale limitée à la prime, mais probabilité élevée de la perdre.
3. **Vendre une option** : gain limité à la prime, perte potentiellement très élevée (voire illimitée pour un call vendu sans détenir l'action).
4. **Utilise-les d'abord comme outil d'assurance**, pas comme un billet de loterie.

*Contenu éducatif, pas un conseil en investissement. Les options sont des produits complexes et risqués, qui ne conviennent pas à tous les investisseurs.*

## 7. Les erreurs classiques ⚠️

- **Acheter des options très éloignées du cours** parce qu'elles sont « bon marché » : la plupart expirent sans valeur.
- **Vendre des options sans comprendre le risque** de perte importante.
- **Oublier le temps** : la valeur d'une option s'érode à mesure que l'échéance approche.
- **Négliger la volatilité** : acheter une option quand la volatilité attendue est très élevée revient à payer une assurance très chère.

## 8. Niveau expert 🎓

- **La parité call-put.** Pour des options européennes de même prix d'exercice et de même échéance, il existe une relation d'arbitrage entre le prix du call, celui du put, le cours du sous-jacent et la valeur actuelle du prix d'exercice. Elle relie les marchés d'options et d'actions.
- **Le « smile » de volatilité.** Depuis le krach de 1987, les options de vente protégeant contre les fortes baisses sont relativement plus chères que ne le prévoit le modèle de Black-Scholes : la volatilité implicite dépend du prix d'exercice, ce qui dessine un « sourire » ou une « pente » de volatilité (voir [Krach de 1987](/histoire-et-cadre/krach-1987)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Call = droit d'acheter ; put = droit de vendre.
- Acheteur : perte limitée à la prime ; vendeur : risque potentiellement élevé.
- Le temps et la volatilité déterminent une grande partie du prix.
- Utilise d'abord les options comme une assurance.

## Conclusion 🏁

Les options sont l'outil le plus polyvalent de la finance : assurance pour les prudents, levier pour les spéculateurs, thermomètre de la peur pour les analystes. Mais leur puissance a un prix : sans comprendre leur mécanique, on perd vite sa mise. Bien maîtrisées, elles enrichissent considérablement la boîte à outils de l'investisseur.

À toi de jouer : avec l'exemple du call ci-dessus, calcule le gain ou la perte si l'action cote 110 € à l'échéance.

## Sources 📚

- F. Black et M. Scholes, « The Pricing of Options and Corporate Liabilities », *Journal of Political Economy*, 1973.
- Robert C. Merton, « Theory of Rational Option Pricing », *Bell Journal of Economics*, 1973.
- John C. Hull, *Options, Futures, and Other Derivatives*.
- Autorité des marchés financiers : mises en garde sur les produits dérivés.
- CBOE : statistiques sur les options.
