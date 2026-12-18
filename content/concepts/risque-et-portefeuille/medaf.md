---
titre: "Le MEDAF (CAPM)"
emoji: "🪜"
anglais: "Capital Asset Pricing Model (CAPM)"
sousBranche: theories
ordre: 4
nature: theorie
niveau: expert
essentiel: false
resume: "Le modèle qui relie le rendement attendu d'un placement à son seul risque de marché (son bêta). Très utilisé pour estimer le coût du capital, mais imparfait face aux données réelles."
prerequis: ["frontiere-efficiente", "beta"]
lies: ["beta", "alpha", "frontiere-efficiente", "multifacteurs", "risque-systematique-specifique", "prime-de-risque-actions", "actualisation", "efficience-des-marches"]
statut: redige
---

Imagine un marché de l'emploi où le salaire dépendrait uniquement de la pénibilité du travail que personne ne peut éviter. Les désagréments que tu pourrais facilement éviter (choisir un bureau loin de chez toi, par exemple) ne seraient pas payés en plus. Le **MEDAF** applique cette logique aux placements : seul le risque impossible à éviter par la diversification est rémunéré.

## 1. C'est quoi ? 🧩

Le **MEDAF** (Modèle d'évaluation des actifs financiers), ou *CAPM* en anglais, dit que **le rendement attendu d'un placement dépend uniquement de son risque de marché**, mesuré par son [bêta](/risque-et-portefeuille/beta) :

**rendement attendu = taux sans risque + bêta × (rendement attendu du marché − taux sans risque)**

La parenthèse s'appelle la **prime de risque du marché** (voir [La prime de risque actions](/marches-et-instruments/prime-de-risque-actions)).

Il a été développé au début des années 1960 par William Sharpe (1964), John Lintner (1965), Jan Mossin (1966) et Jack Treynor.

> **En langage de pro :** *CAPM*, *security market line (SML)*, *market risk premium*, *cost of equity*, *systematic risk*, *Roll's critique*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Il donne un prix au risque** : combien de rendement exiger pour un placement donné.
- **C'est l'outil standard pour estimer le coût des fonds propres** d'une entreprise, utilisé pour actualiser ses flux futurs (voir [L'actualisation](/fondations/actualisation)).
- **Il sert de référence pour mesurer l'alpha** des gérants (voir [L'alpha](/risque-et-portefeuille/alpha)).
- **Il porte une leçon durable** : le risque diversifiable n'est pas rémunéré.

## 4. Comment ça marche ⚙️

### Un exemple

Taux sans risque : 3 %. Prime de risque du marché : 5 %.

| Bêta | Rendement attendu selon le MEDAF |
|---|---|
| 0,5 | 3 + 0,5 × 5 = 5,5 % |
| 1 | 3 + 1 × 5 = 8 % |
| 1,5 | 3 + 1,5 × 5 = 10,5 % |

Tous ces points forment une droite, la **droite de marché des titres** (*security market line*). Un placement au-dessus de la droite rapporterait « trop » pour son risque (alpha positif) ; en dessous, « pas assez ».

### Les hypothèses

Le MEDAF suppose notamment que les investisseurs :

- ne s'intéressent qu'au rendement et à la volatilité ;
- ont les mêmes anticipations ;
- peuvent prêter et emprunter sans limite au taux sans risque ;
- ne paient ni frais ni impôts.

Ces hypothèses sont irréalistes, mais elles permettent un raisonnement clair : à l'équilibre, chacun détient le **portefeuille de marché**, et seul le risque de marché est rémunéré (voir [La frontière efficiente](/risque-et-portefeuille/frontiere-efficiente)).

## 5. Exemples réels 🌍

- **L'évaluation d'entreprise.** Les analystes et les directions financières utilisent le MEDAF pour estimer le coût des fonds propres dans le coût moyen pondéré du capital ; les enquêtes auprès des directeurs financiers le placent régulièrement en tête des méthodes utilisées [à vérifier à la source : Graham et Harvey, 2001].
- **La régulation des tarifs.** Des régulateurs de secteurs comme l'énergie ou les télécoms s'appuient sur des méthodes proches du MEDAF pour fixer la rémunération « équitable » du capital des entreprises régulées.
- **Les tests empiriques** ont montré que la relation entre bêta et rendement est beaucoup plus plate que prévu : les actions à bêta élevé n'ont pas rapporté autant que le modèle le prédisait.

## 6. Passer à la pratique 🛠️

1. **Utilise le MEDAF comme ordre de grandeur**, pas comme une vérité.
2. **Pour évaluer un placement**, demande-toi quel rendement il devrait offrir compte tenu de son risque de marché.
3. **Ne paie pas pour un risque diversifiable** : concentrer son portefeuille ne donne pas droit à plus de rendement attendu.
4. **Teste la sensibilité** : une prime de risque de 4 % ou de 6 % change beaucoup le résultat.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Prendre le rendement « attendu » pour un rendement garanti.**
- **Utiliser un bêta instable** ou mesuré contre un mauvais indice.
- **Choisir la prime de risque qui arrange le résultat** dans une évaluation.
- **Croire que le bêta explique tout** : d'autres facteurs comptent.

## 8. Niveau expert 🎓

- **Les échecs empiriques.** Fama et French (1992) ont montré que le bêta expliquait mal les différences de rendement entre actions, alors que la taille et le ratio valeur comptable sur valeur de marché les expliquaient mieux. D'où les modèles multifactoriels (voir [Les modèles multifactoriels](/risque-et-portefeuille/multifacteurs)).
- **La critique de Roll (1977).** Le vrai portefeuille de marché contient tous les actifs (actions, obligations, immobilier, capital humain…) : il est inobservable, donc le MEDAF ne peut pas être vraiment testé.
- **Les extensions** : MEDAF intertemporel de Merton (1973), modèle d'arbitrage de Ross (1976), MEDAF avec contraintes d'emprunt de Black (1972), qui explique une droite plus plate.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Rendement attendu = sans risque + bêta × prime de marché.
- Seul le risque non diversifiable est rémunéré, en théorie.
- Outil standard pour le coût du capital, mais fragile empiriquement.
- Utilise-le comme repère, avec des hypothèses explicites.

## Conclusion 🏁

Le MEDAF est un modèle faux dans le détail et juste dans l'esprit. Ses prévisions chiffrées collent mal aux données, mais son message central reste précieux : le marché ne te paie pas pour les risques que tu pourrais éviter en te diversifiant. C'est aussi le point de départ de tous les modèles plus riches qui ont suivi.

À toi de jouer : avec un taux sans risque et une prime de risque de ton choix, calcule le rendement que le MEDAF attendrait d'une action défensive (bêta 0,7) et d'une action cyclique (bêta 1,4).

## Sources 📚

- William F. Sharpe, « Capital Asset Prices: A Theory of Market Equilibrium under Conditions of Risk », *Journal of Finance*, 1964.
- John Lintner, « The Valuation of Risk Assets and the Selection of Risky Investments », *Review of Economics and Statistics*, 1965.
- Eugene Fama et Kenneth French, « The Cross-Section of Expected Stock Returns », *Journal of Finance*, 1992.
- Richard Roll, « A Critique of the Asset Pricing Theory's Tests », *Journal of Financial Economics*, 1977.
- John Graham et Campbell Harvey, « The Theory and Practice of Corporate Finance: Evidence from the Field », *Journal of Financial Economics*, 2001.
