---
titre: "Atelier : construire son allocation"
emoji: "🧮"
anglais: "workshop: building your allocation"
sousBranche: ateliers
ordre: 7
nature: evenement
niveau: intermediaire
essentiel: true
resume: "Un atelier pour construire une allocation d'actifs cohérente avec ses objectifs, son horizon et sa tolérance à la perte : définir le cadre, estimer rendement et risque de plusieurs répartitions, choisir un mix, prévoir le rééquilibrage et tester le portefeuille sur des scénarios. Les hypothèses chiffrées de l'exemple sont fictives."
prerequis: ["allocation-strategique", "profil-et-horizon"]
lies: ["allocation-strategique", "allocation-tactique", "allocation-par-regime", "profil-et-horizon", "diversification", "reequilibrage", "stress-tests", "drawdown", "rendement-et-risque", "classes-d-actifs", "correlations-de-crise", "analyse-top-down", "frontiere-efficiente", "investissement-programme"]
statut: redige
---

Imagine que tu prépares un sac pour une randonnée de plusieurs jours : tu ne prends pas seulement ce que tu aimes, tu prends ce qui t'aidera dans plusieurs situations (pluie, froid, blessure) et tu limites le poids. Une **allocation d'actifs** est ton sac : un mélange pensé pour traverser différentes météos sans te rompre le dos. Cet atelier te guide pour le composer, avec un cas **fictif** et des hypothèses simples.

## 1. C'est quoi ? 🧩

Une **allocation** est **la répartition d'un portefeuille entre grandes classes d'actifs** (actions, obligations, liquidités, immobilier, matières premières…). Cet atelier suit une démarche en six étapes : cadre, hypothèses, calcul, choix, règles de rééquilibrage, tests.

> **En langage de pro :** *strategic asset allocation*, *investment policy statement (IPS)*, *risk tolerance*, *drawdown*, *rebalancing bands*, *stress test*, *efficient frontier*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **L'allocation entre classes d'actifs est la décision qui détermine le plus le risque d'un portefeuille** (voir [Analyse descendante](/donnees-et-actualite/analyse-top-down)).
- **Une allocation écrite évite les décisions émotionnelles** en période de stress.
- **Un exercice chiffré montre l'arbitrage rendement/risque** de façon concrète.

## 4. Comment ça marche ⚙️

### Étape 1 : définir le cadre

Réponds par écrit à ces questions (voir [Profil de risque et horizon](/risque-et-portefeuille/profil-et-horizon)) :

| Question | Exemple (fictif) |
|---|---|
| **Objectif** | constituer un capital pour un projet dans 10 ans |
| **Horizon** | 10 ans, sans retrait avant |
| **Besoins de liquidité** | épargne de précaution séparée (voir [Épargne de précaution](/risque-et-portefeuille/epargne-de-precaution)) |
| **Perte maximale tolérable sur une année** | environ 20 % de la valeur sans vendre dans la panique |
| **Contraintes** | fiscalité, enveloppes, valeurs interdites |
| **Compétences et temps** | pas de suivi quotidien : approche simple |

### Étape 2 : poser des hypothèses simples

Voici des hypothèses **fictives**, pour l'exercice uniquement (rendements annuels attendus et volatilités) :

| Classe | Rendement attendu | Volatilité |
|---|---|---|
| **Actions** | 6,0 % | 16 % |
| **Obligations de qualité** | 3,5 % | 6 % |
| **Corrélation actions-obligations** | 0,2 | |

Elles ne sont pas des prévisions : elles servent à illustrer. Les vraies valeurs dépendent des valorisations, des taux et du régime (voir [Régimes macro](/donnees-et-actualite/regimes-macro)).

### Étape 3 : calculer plusieurs répartitions

Pour une répartition à deux classes, le rendement attendu est la moyenne pondérée, et la volatilité est :

> σ = √[(w₁σ₁)² + (w₂σ₂)² + 2 w₁ w₂ σ₁ σ₂ ρ]

| Répartition actions / obligations | Rendement attendu | Volatilité | « Mauvaise année » approximative (rendement − 2 × volatilité) |
|---|---|---|---|
| 40 / 60 | 4,50 % | 7,95 % | −11,4 % |
| 50 / 50 | 4,75 % | 9,09 % | −13,4 % |
| **60 / 40** | **5,00 %** | **10,35 %** | **−15,7 %** |
| **70 / 30** | **5,25 %** | **11,69 %** | **−18,1 %** |
| 80 / 20 | 5,50 % | 13,09 % | −20,7 % |

La « mauvaise année » (une année à deux écarts-types en dessous de la moyenne, ce qui arrive environ une année sur quarante si les rendements suivaient une loi normale) est une estimation **optimiste** : les crises réelles sont plus violentes et les corrélations montent (voir [Quand les corrélations montent en crise](/risque-et-portefeuille/correlations-de-crise)).

### Étape 4 : choisir en fonction de la tolérance à la perte

Notre investisseur fictif tolère environ −20 % : **80/20** frôle la limite avec une estimation déjà optimiste ; **70/30** laisse une marge. Comme les mauvaises années réelles dépassent souvent l'estimation, il retient **60/40** (−15,7 %) ou **70/30** (−18,1 %) et garde une marge.

Observe l'arbitrage : passer de 60/40 à 70/30 ajoute **0,25 point** de rendement attendu pour **1,3 point** de volatilité en plus. C'est le **prix du risque** (voir [Rendement et risque](/fondations/rendement-et-risque)).

### Étape 5 : affiner par la diversification

Plutôt que seulement actions et obligations, on peut ajouter des **protections par régime** (voir [L'allocation par régime économique](/risque-et-portefeuille/allocation-par-regime)) :

- **Obligations indexées sur l'inflation** pour la protection contre l'inflation.
- **Un peu d'or ou de matières premières** comme diversifieur, avec une part limitée (voir [Or : valeur refuge et taux réels](/matieres-premieres/or)).
- **Diversification géographique et sectorielle** des actions.

Exemple fictif : 55 % actions diversifiées, 25 % obligations de qualité, 10 % obligations indexées, 5 % or, 5 % liquidités. Cette composition ne résulte d'aucun calcul d'optimisation ; elle illustre l'idée de **plusieurs protections** contre plusieurs saisons.

### Étape 6 : fixer des règles

| Règle | Exemple |
|---|---|
| **Rééquilibrage** | une fois par an, ou quand une classe s'écarte de plus de 5 points de sa cible (voir [Rééquilibrage](/risque-et-portefeuille/reequilibrage)) |
| **Investissement programmé** | versement mensuel de montants fixes (voir [Investissement programmé](/risque-et-portefeuille/investissement-programme)) |
| **Fourchettes tactiques** | écart maximal de ±5 points par rapport à la cible (voir [L'allocation tactique](/risque-et-portefeuille/allocation-tactique)) |
| **Frais et fiscalité** | privilégier des instruments peu coûteux et adaptés aux enveloppes |
| **Revue** | une fois par an ou lors d'un changement de situation, pas à chaque mouvement de marché |

### Étape 7 : tester par des scénarios

Teste ton allocation sur des périodes historiques ou hypothétiques (voir [Les stress tests](/risque-et-portefeuille/stress-tests)) :

- **Krach des actions** de −35 % avec obligations stables : perte du portefeuille ≈ 0,55 × (−35 %) = −19 % avant le rôle des protections.
- **Poussée d'inflation et hausse des taux** : les obligations classiques baissent avec les actions ; les obligations indexées et l'or amortissent partiellement.
- **Récession et baisse des taux** : les obligations de qualité amortissent.

Si le résultat dépasse ta tolérance, réduis la part d'actions ou ajoute des protections.

### Mettre le tout dans un document

Une **déclaration de politique d'investissement** (*IPS*) d'une page réunit : objectif, horizon, tolérance, allocation cible et fourchettes, règles de rééquilibrage, ce que tu feras en cas de baisse de 20 % (et ce que tu ne feras pas). Elle t'engage à l'avance, quand tu n'es pas sous le coup de l'émotion.

## 5. Exemples réels 🌍

- **Fonds profilés et mandats** : de nombreux fonds proposent des répartitions types (prudent, équilibré, dynamique) fondées sur des principes similaires.
- **Investisseurs institutionnels** : fonds de pension et fondations rédigent des IPS détaillés ; leurs allocations sont publiées dans leurs rapports.
- **Épargnants individuels** : la règle approximative « une part en actions proche de 100 moins l'âge » est parfois citée ; c'est un repère, pas une règle scientifique.

## 6. Passer à la pratique 🛠️

1. **Remplis le tableau du cadre** (étape 1) honnêtement.
2. **Pose deux hypothèses de rendement et de volatilité** par classe, sans chercher la précision.
3. **Calcule trois répartitions** et leur « mauvaise année ».
4. **Choisis** celle qui laisse une marge par rapport à ta tolérance.
5. **Écris tes règles** de rééquilibrage et de revue.
6. **Teste trois scénarios** et ajuste.
7. **Relis ton IPS** lors des mauvaises passes avant de faire quoi que ce soit.

*Contenu éducatif, pas un conseil en investissement personnalisé. Les hypothèses et les résultats sont fictifs et simplifiés ; ils ne remplacent pas l'avis d'un professionnel adapté à ta situation.*

## 7. Les erreurs classiques ⚠️

- **Choisir l'allocation en regardant les rendements passés.**
- **Surestimer sa tolérance au risque** avant d'avoir vécu une baisse.
- **Oublier les frais, la fiscalité et les besoins de liquidité.**
- **Changer d'allocation à chaque nouvelle.**
- **Confondre diversification et accumulation de produits.**

## 8. Niveau expert 🎓

- **Optimisation et robustesse.** L'optimisation moyenne-variance (voir [Markowitz](/risque-et-portefeuille/markowitz) et [La frontière efficiente](/risque-et-portefeuille/frontiere-efficiente)) est très sensible aux hypothèses de rendement ; on lui préfère souvent des méthodes plus robustes (équilibre des risques, contraintes de poids).
- **Budget de risque.** Plutôt que de répartir en capital, on répartit un budget de risque entre sources de rendement (voir [Parité de risque](/risque-et-portefeuille/parite-de-risque)).
- **Gestion des flux et du passif.** Un investisseur qui retire régulièrement des fonds doit considérer le **risque de séquence** : une mauvaise période juste après le début des retraits pèse davantage.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Cadre d'abord, produits ensuite.
- Garde une marge par rapport à ta tolérance déclarée.
- Écris tes règles avant la tempête.
- Teste sur des scénarios, pas seulement sur des moyennes.

## Conclusion 🏁

Construire son allocation est un acte de préparation : on décide à froid de la façon de réagir aux situations difficiles, en acceptant que l'avenir soit incertain. Un portefeuille simple, bien documenté et testé, vaut mieux qu'un portefeuille sophistiqué que l'on abandonne à la première crise.

À toi de jouer : remplis l'étape 1 pour toi-même, calcule avec les hypothèses de l'étape 2 les trois répartitions qui te semblent plausibles, et écris sur une page l'allocation cible, les règles et ce que tu feras si le portefeuille perd 20 %.

## Sources 📚

- Gary Brinson, Randolph Hood et Gilbert Beebower, « Determinants of Portfolio Performance », *Financial Analysts Journal*, 1986.
- Harry Markowitz, « Portfolio Selection », *Journal of Finance*, 1952.
- William Bernstein, *The Intelligent Asset Allocator* (2000).
- Autorités de marché (AMF, SEC) : documents pédagogiques sur la diversification et le profil d'investisseur.
