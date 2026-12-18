---
titre: "Le carnet d'ordres"
emoji: "📒"
anglais: "the order book"
sousBranche: fonctionnement
ordre: 5
nature: concept
niveau: intermediaire
essentiel: false
resume: "La liste des ordres d'achat et de vente en attente sur un titre : elle montre le meilleur prix, l'écart entre acheteurs et vendeurs et la profondeur du marché."
prerequis: ["types-d-ordres", "places-de-marche"]
lies: ["types-d-ordres", "liquidite-de-marche", "teneurs-de-marche", "formation-des-prix", "profil-de-volume", "trading-algorithmique"]
statut: redige
---

Imagine un panneau d'affichage sur lequel chacun écrit : « J'achète 500 actions à 49,98 € » ou « Je vends 300 actions à 50,02 € ». D'un côté, la file des acheteurs, du plus généreux au moins généreux ; de l'autre, la file des vendeurs, du moins exigeant au plus exigeant. Quand un acheteur et un vendeur sont d'accord sur le prix, la transaction a lieu. Ce panneau, c'est le **carnet d'ordres**.

## 1. C'est quoi ? 🧩

Le **carnet d'ordres** est **la liste de tous les ordres à cours limité en attente sur un titre**, classés par prix.

Exemple simplifié :

| Acheteurs (quantité) | Prix d'achat | Prix de vente | Vendeurs (quantité) |
|---|---|---|---|
| 500 | **49,98 €** | **50,02 €** | 300 |
| 1 200 | 49,95 € | 50,05 € | 800 |
| 2 000 | 49,90 € | 50,10 € | 1 500 |

- **La meilleure offre d'achat** (*bid*) : 49,98 €.
- **La meilleure offre de vente** (*ask* ou *offer*) : 50,02 €.
- **L'écart** (*spread*) : 0,04 €, soit environ 0,08 % du prix.

> **En langage de pro :** *order book*, *bid*, *ask*, *spread*, *market depth* (profondeur), *level 1 / level 2 data*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Il montre le vrai coût d'une transaction** : en achetant au marché, on paie le prix vendeur ; en vendant au marché, on reçoit le prix acheteur. L'écart est un coût caché.
- **Il révèle la liquidité** d'un titre (voir [Liquidité de marché](/marches-et-instruments/liquidite-de-marche)).
- **C'est là que se forment les prix** (voir [La formation des prix](/marches-et-instruments/formation-des-prix)).

## 4. Comment ça marche ⚙️

### La priorité prix-temps

Les ordres sont exécutés selon deux règles : d'abord le **meilleur prix**, puis, à prix égal, l'**ordre arrivé le premier**.

### Un ordre au marché qui « remonte » le carnet

Avec le carnet ci-dessus, un ordre d'achat au marché de 800 actions est exécuté :

- 300 actions à 50,02 € ;
- 500 actions à 50,05 €.

Le prix moyen payé est d'environ **50,039 €**, plus élevé que le meilleur prix affiché. Sur un titre peu liquide, l'écart peut être beaucoup plus important (voir [Les types d'ordres de Bourse](/marches-et-instruments/types-d-ordres)).

### Le fixing

À l'ouverture et à la clôture, les ordres s'accumulent sans être exécutés, puis un prix unique est calculé, celui qui permet d'échanger le plus de titres : c'est le **fixing** (ou enchère). Le cours de clôture, référence de nombreux fonds, est souvent fixé ainsi.

## 5. Exemples réels 🌍

- **Les grandes valeurs du CAC 40** ont en général des écarts très faibles, de l'ordre de quelques centièmes de pourcent, et des carnets profonds.
- **Les petites valeurs** peuvent afficher des écarts de 1 % ou plus, et très peu de titres à chaque prix : un ordre important peut faire bouger le cours.
- **Le « spoofing ».** Placer de faux ordres pour tromper les autres sur l'état du carnet, puis les annuler, est une manipulation de marché interdite et sanctionnée par les régulateurs.

## 6. Passer à la pratique 🛠️

1. **Regarde l'écart acheteur-vendeur** avant de passer un ordre.
2. **Regarde la profondeur** : combien de titres sont disponibles aux meilleurs prix ?
3. **Sur un titre peu liquide**, utilise un ordre à cours limité et, si besoin, fractionne ton ordre.
4. **Pense à l'écart comme un coût** : un aller-retour sur un titre à 1 % d'écart coûte environ 1 %, en plus des frais de courtage.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Ignorer l'écart** et ne regarder que les frais de courtage.
- **Passer un gros ordre au marché sur une petite valeur.**
- **Croire que tous les ordres sont visibles** : une partie des volumes se négocie hors carnet, ou via des ordres cachés.

## 8. Niveau expert 🎓

- **La microstructure des marchés.** Cette branche de la finance étudie comment les règles de négociation, la liquidité et l'information influencent les prix. Le modèle de Kyle (1985) montre comment un investisseur informé cache ses intentions en fractionnant ses ordres.
- **Le déséquilibre du carnet.** Les traders à haute fréquence analysent en continu le rapport entre ordres d'achat et de vente pour anticiper les mouvements de prix à très court terme (voir [Trading algorithmique](/marches-et-instruments/trading-algorithmique)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Carnet = ordres en attente, classés par prix.
- Écart entre meilleur acheteur et meilleur vendeur = coût caché.
- Priorité au meilleur prix, puis au premier arrivé.
- Profondeur faible = risque de payer plus cher.

## Conclusion 🏁

Le carnet d'ordres est la vitrine du marché : il montre en temps réel qui veut acheter, qui veut vendre et à quel prix. Savoir le lire, c'est éviter de payer trop cher et comprendre comment naissent les prix.

À toi de jouer : ouvre le carnet d'ordres d'une grande valeur du CAC 40 et d'une petite valeur sur ton interface de courtage, et compare leurs écarts.

## Sources 📚

- Euronext : règles de négociation et fonctionnement des carnets d'ordres.
- Albert S. Kyle, « Continuous Auctions and Insider Trading », *Econometrica*, 1985.
- Larry Harris, *Trading and Exchanges: Market Microstructure for Practitioners* (2003).
- Autorité des marchés financiers : sanctions pour manipulation de cours.
