---
titre: "La volatilité"
emoji: "〽️"
anglais: "volatility"
sousBranche: comprendre-le-risque
ordre: 2
nature: indicateur
niveau: debutant
essentiel: true
resume: "L'ampleur des variations d'un prix : plus il fait le yo-yo, plus il est volatil. C'est la mesure de risque la plus utilisée, mais pas la seule."
prerequis: ["risque"]
lies: ["risque", "drawdown", "sharpe", "vix", "mathematique-des-pertes", "diversification", "var"]
statut: redige
---

Imagine deux routes qui mènent au même village. La première est une longue ligne droite tranquille. La seconde monte et descend sans cesse, avec des virages serrés. Tu arrives au même endroit, mais le voyage sur la seconde est bien plus éprouvant… et le risque de sortir de la route bien plus grand. La **volatilité**, c'est la mesure de ces montagnes russes pour un placement.

## 1. C'est quoi ? 🧩

La **volatilité** mesure **l'ampleur des variations du prix d'un actif autour de sa moyenne**. On la calcule le plus souvent avec l'**écart-type** des rendements, exprimé en pourcentage par an.

Exemple avec deux placements sur cinq ans :

| Année | Placement A | Placement B |
|---|---|---|
| 1 | + 6 % | + 25 % |
| 2 | + 7 % | − 15 % |
| 3 | + 5 % | + 30 % |
| 4 | + 8 % | − 10 % |
| 5 | + 6 % | + 10 % |
| **Moyenne** | **6,4 %** | **8 %** |
| **Volatilité (écart-type)** | **environ 1 %** | **environ 18 %** |

> **En langage de pro :** *volatility*, *standard deviation*, *annualised volatility*, *realised vs implied volatility*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **C'est la mesure de risque la plus utilisée** dans les fonds, les indicateurs de risque réglementaires et les modèles de portefeuille.
- **Elle conditionne ta capacité à tenir** : une forte volatilité met tes nerfs à l'épreuve (voir [Le cycle des émotions de l'investisseur](/finance-comportementale/cycle-des-emotions)).
- **Elle réduit le rendement composé** : à rendement moyen égal, plus c'est volatil, moins on gagne au final (voir la section 4).

## 4. Comment ça marche ⚙️

### Lire une volatilité

Pour des rendements qui suivraient une loi normale (une simplification), environ **deux années sur trois** se situent dans l'intervalle « moyenne ± volatilité ». Avec un rendement moyen de 8 % et une volatilité de 20 %, on s'attend à des années comprises entre **− 12 % et + 28 %** environ deux fois sur trois… et donc à des années plus extrêmes une fois sur trois.

Ordres de grandeur historiques (indicatifs) :

| Placement | Volatilité annuelle typique |
|---|---|
| Fonds monétaire | proche de 0 % |
| Obligations d'État courtes | quelques pourcents |
| Grands indices d'actions | environ 15 à 20 % |
| Action individuelle | souvent 25 à 40 % ou plus |
| Cryptoactifs | souvent plus de 50 % |

### Le frein de la volatilité

Dans l'exemple ci-dessus, le placement B a une moyenne de 8 %, mais son **rendement composé** réel n'est que d'environ **6,5 % par an**, à peine plus que celui de A (6,4 %), pour un parcours infiniment plus agité. Les grosses baisses coûtent plus cher que les grosses hausses ne rapportent (voir [La mathématique des pertes](/risque-et-portefeuille/mathematique-des-pertes)).

Approximation utile : **rendement composé ≈ rendement moyen − volatilité² ÷ 2**.

### Volatilité réalisée et implicite

- **Réalisée** : mesurée sur les variations passées.
- **Implicite** : déduite du prix des options, elle reflète la volatilité attendue (voir [L'indice de la peur (VIX)](/marches-et-instruments/vix)).

### L'échelle de temps

Une volatilité annuelle de 20 % correspond à environ **5,8 %** par mois (20 ÷ √12) : la volatilité croît comme la racine carrée du temps, pas proportionnellement.

## 5. Exemples réels 🌍

- **L'indicateur de risque européen.** Le document d'informations clés des fonds classe le risque sur une échelle de 1 à 7, qui s'appuie notamment sur la volatilité des rendements passés.
- **Les régimes de volatilité.** La volatilité n'est pas constante : elle est souvent faible pendant de longues périodes de hausse et s'envole brutalement en crise, comme en 2008 et en mars 2020.

## 6. Passer à la pratique 🛠️

1. **Regarde la volatilité** de tes placements (fiche du fonds, DIC).
2. **Traduis-la en scénarios concrets** : quelle baisse sur une mauvaise année ?
3. **Compare des placements à volatilité comparable**, pas seulement à rendement comparable.
4. **Réduis la volatilité globale par la diversification** (voir [La diversification](/risque-et-portefeuille/diversification)).

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Croire qu'une faible volatilité passée garantit la sécurité** : certains risques n'apparaissent qu'en crise.
- **Ignorer le frein de la volatilité** sur le rendement composé.
- **Prendre la volatilité pour l'unique mesure du risque** : elle traite pareil les hausses et les baisses, et ignore les pertes permanentes.

## 8. Niveau expert 🎓

- **Les queues épaisses.** Les rendements réels ont plus d'événements extrêmes que ne le prévoit la loi normale. Un modèle fondé sur la seule volatilité sous-estime les krachs (voir [Les cygnes noirs](/risque-et-portefeuille/cygnes-noirs)).
- **Le regroupement de la volatilité.** Les périodes agitées se suivent et les périodes calmes aussi. Robert Engle a reçu le prix Nobel en 2003 pour les modèles qui décrivent ce phénomène (ARCH).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Volatilité = ampleur des variations, mesurée par l'écart-type.
- Deux années sur trois dans « moyenne ± volatilité » (approximation).
- Elle freine le rendement composé.
- Utile, mais elle ne dit pas tout du risque.

## Conclusion 🏁

La volatilité est le compteur de vitesse du risque : simple, universel, indispensable. Mais comme un compteur, elle ne dit pas s'il y a un ravin au bout de la route. Utilise-la pour comparer et calibrer, en gardant en tête ses limites.

À toi de jouer : trouve la volatilité sur 5 ans d'un fonds actions et d'un fonds obligataire de ton contrat, et estime une « mauvaise année » pour chacun.

## Sources 📚

- Harry Markowitz, « Portfolio Selection », *Journal of Finance*, 1952.
- Robert F. Engle, « Autoregressive Conditional Heteroscedasticity », *Econometrica*, 1982.
- Règlement délégué (UE) 2017/653 (PRIIPs) : indicateur synthétique de risque.
- Benoît Mandelbrot et Richard Hudson, *Une approche fractale des marchés* (2004).
