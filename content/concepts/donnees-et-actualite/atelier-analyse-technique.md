---
titre: "Atelier : analyse technique complète d'un graphique"
emoji: "📈"
anglais: "workshop: complete technical analysis of a chart"
sousBranche: ateliers
ordre: 6
nature: evenement
niveau: intermediaire
essentiel: false
resume: "Un atelier pour analyser un graphique de bout en bout : unités de temps, tendance, supports et résistances, moyennes mobiles, volume, indicateurs, scénarios, puis plan chiffré avec entrée, stop, objectif et taille de position. Le cas est fictif et décrit par des chiffres ; la discipline, elle, est réelle : décider avant, limiter le risque, journaliser."
prerequis: ["tendance", "supports-resistances", "plan-de-trading"]
lies: ["multi-unites-de-temps", "tendance", "supports-resistances", "moyennes-mobiles", "volume", "rsi", "macd", "divergences", "atr", "entree-stop-objectif", "ratio-risque-rendement", "taille-de-position", "regle-du-1-pourcent", "plan-de-trading", "journal-de-trading", "technique-et-fondamental"]
statut: redige
---

Imagine un guide de montagne devant une carte : il regarde d'abord la vue d'ensemble, puis les sentiers, puis les passages dangereux, et il décide à l'avance où il tournera si la météo se gâte. Une analyse technique sérieuse fonctionne de la même manière : on part du large, on précise les repères, on définit un plan, et on s'y tient. Cet atelier décrit un graphique **fictif** par ses chiffres, pour t'entraîner sans image.

## 1. C'est quoi ? 🧩

C'est **un exercice guidé qui enchaîne les outils de l'analyse technique pour passer d'un graphique à un plan de trading chiffré**. Il suit sept étapes : contexte, tendance, niveaux, indicateurs, scénarios, plan, suivi.

> **En langage de pro :** *top-down chart analysis*, *multi-timeframe*, *support / resistance*, *pullback*, *breakout*, *R-multiple*, *position sizing*, *trading plan*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Un graphique sans méthode se prête à toutes les interprétations.**
- **Un plan chiffré transforme une opinion en décision gérable.**
- **Le risque se définit avant l'entrée**, non après la perte.

## 4. Comment ça marche ⚙️

### Le cas fictif

Une action cote **102 €**. Données (fictives) :

| Élément | Valeur |
|---|---|
| **Tendance hebdomadaire** | hausse : sommets et creux de plus en plus hauts depuis huit mois |
| **Moyenne mobile 200 jours** | 92 €, pente haussière |
| **Moyenne mobile 50 jours** | 100 € |
| **Support principal** | 98 € (ancien sommet, testé deux fois) |
| **Résistance principale** | 108 € (plus haut des trois derniers mois, rejeté trois fois) |
| **Dernier creux de repli** | 105 € |
| **ATR (14 jours)** | 2,0 € |
| **RSI (14 jours)** | 58 |
| **Volume** | en baisse pendant la consolidation, en hausse sur les jours haussiers |
| **Capital** | 50 000 € |

### Étape 1 : le contexte (unités de temps)

On commence par le **graphique hebdomadaire** (tendance de fond), puis le **quotidien** (structure et niveaux), puis éventuellement l'**intrajournalier** (précision d'entrée) (voir [Analyse multi-unités de temps](/analyse-technique/multi-unites-de-temps)). Ici, le contexte est **haussier** : le prix évolue au-dessus de la moyenne mobile à 200 jours, orientée à la hausse.

### Étape 2 : la tendance et la structure

On repère les sommets et creux successifs (voir [Structure de marché](/analyse-technique/structure-de-marche) et [Tendance haussière, baissière, range](/analyse-technique/tendance)). Le prix consolide **sous une résistance à 108 €** depuis plusieurs semaines, avec des creux de plus en plus hauts (98 €, puis 105 €) : une compression typique avant une cassure ou un échec.

### Étape 3 : les niveaux

Supports et résistances : 98 € (support), 108 € (résistance) ; la moyenne mobile à 50 jours (100 €) sert de support dynamique (voir [Supports et résistances](/analyse-technique/supports-resistances) et [Moyennes mobiles](/analyse-technique/moyennes-mobiles)). Plus un niveau a été testé, plus il est significatif, mais aussi plus il est susceptible de céder.

### Étape 4 : les indicateurs en confirmation

- **Volume** : décroît pendant la consolidation (compression), augmente sur les jours de hausse : lecture saine (voir [Volume](/analyse-technique/volume)).
- **RSI à 58** : zone neutre à légèrement haussière, loin des extrêmes ; pas de signal de surachat (voir [RSI](/analyse-technique/rsi)).
- **Divergence** : aucune divergence baissière visible entre prix et RSI (voir [Divergences](/analyse-technique/divergences)).
- **ATR à 2 €** : mesure de l'amplitude quotidienne moyenne, utile pour placer un stop (voir [ATR](/analyse-technique/atr)).

Les indicateurs **confirment ou nuancent** ; ils ne créent pas de signal à eux seuls.

### Étape 5 : les scénarios

| Scénario | Condition | Interprétation |
|---|---|---|
| **A : cassure haussière** | clôture quotidienne au-dessus de 108 € avec volume en hausse | poursuite de la tendance ; cible la hauteur de la consolidation ajoutée au niveau de cassure |
| **B : échec et repli** | rejet à 108 € puis clôture sous 105 € | retour vers 100 € (moyenne mobile 50 jours), puis 98 € |
| **C : invalidation** | clôture sous 98 € | rupture de la structure haussière |

Aucun scénario n'est certain ; on identifie les **déclencheurs** et les **invalidations** (voir [Cassures et fausses cassures](/analyse-technique/fausses-cassures)).

### Étape 6 : le plan chiffré (scénario A)

On suppose une entrée sur la cassure, à **108,5 €**.

| Élément | Valeur | Justification |
|---|---|---|
| **Entrée** | 108,5 € | clôture au-dessus de la résistance |
| **Stop** | 104,5 € | sous le dernier creux de repli (105 €) avec une marge d'environ 0,5 ATR ; si le prix revient là, la cassure est invalidée |
| **Risque par action** | 108,5 − 104,5 = **4,0 €** | |
| **Objectif** | 120 € | niveau suggéré par la hauteur de la consolidation (à titre d'exemple) |
| **Gain potentiel par action** | 120 − 108,5 = **11,5 €** | |
| **Ratio risque/rendement** | 11,5 ÷ 4,0 ≈ **2,9** | (voir [Ratio risque/rendement](/analyse-technique/ratio-risque-rendement)) |

**Taille de position** (règle du 1 %) : risque maximal par trade = 1 % × 50 000 € = **500 €**. Nombre d'actions = 500 ÷ 4,0 = **125 actions**, soit une exposition de 125 × 108,5 ≈ **13 560 €**, environ **27 %** du capital. Si le stop est touché, la perte est de 500 € (1 % du capital), indépendamment de la conviction (voir [La règle du 1 %](/risque-et-portefeuille/regle-du-1-pourcent) et [Taille de position](/risque-et-portefeuille/taille-de-position)).

**Remarque sur l'espérance.** Avec un ratio de 2,9, la stratégie est rentable même si seulement 30 à 35 % des trades gagnent : 0,33 × 2,9 − 0,67 × 1 ≈ +0,29 R par trade avant coûts (voir [Espérance d'une stratégie](/analyse-technique/esperance-strategie)).

### Étape 7 : le suivi et le journal

- **Après l'entrée** : le plan définit quand relever le stop (par exemple sous chaque nouveau creux), quand prendre des bénéfices partiels et quand sortir.
- **Journal** : on note la configuration, le plan, ce qui s'est passé, les émotions et les erreurs (voir [Journal de trading](/analyse-technique/journal-de-trading)).
- **Revue** : après vingt trades, on calcule le taux de réussite, le gain moyen, la perte moyenne et l'espérance réelle.

### La place du fondamental

Avant d'ouvrir une position, on vérifie s'il existe un événement imminent (résultats, décision de banque centrale) qui pourrait provoquer un gap au-delà du stop (voir [Gaps](/analyse-technique/gaps) et [Trader autour des annonces économiques](/analyse-technique/trading-des-annonces)), et si le contexte macro est cohérent avec le scénario (voir [Technique et fondamental](/analyse-technique/technique-et-fondamental)).

## 5. Exemples réels 🌍

Pour t'entraîner avec du réel :

1. Choisis un graphique d'un indice ou d'une action liquide et applique les sept étapes **sans regarder la suite**.
2. Note le plan (entrée, stop, objectif, taille) et la date.
3. Reviens quelques semaines plus tard et compare à ce qui s'est passé : le plan était-il bon, le stop adapté, la taille raisonnable ?

## 6. Passer à la pratique 🛠️

1. **Commence par l'unité de temps la plus longue.**
2. **Note les niveaux importants** et la structure.
3. **Utilise deux ou trois indicateurs au maximum**, en confirmation (voir [Empiler et sur-optimiser les indicateurs](/analyse-technique/sur-optimisation)).
4. **Écris tes scénarios avec leurs invalidations.**
5. **Calcule le ratio risque/rendement et la taille avant d'entrer.**
6. **Respecte ton plan** et note tes écarts.
7. **Évalue-toi sur des séries de trades**, pas sur un seul.

*Contenu éducatif, pas un conseil en investissement personnalisé. Le cas est fictif ; l'analyse technique n'est pas une garantie de résultat et expose à un risque de perte.*

## 7. Les erreurs classiques ⚠️

- **Voir des figures partout** (voir [Voir des figures partout](/analyse-technique/biais-des-figures)).
- **Entrer sans stop ni taille calculés.**
- **Déplacer son stop pour éviter une perte.**
- **Empiler les indicateurs jusqu'à obtenir ce qu'on veut voir.**
- **Juger la méthode sur un seul trade.**

## 8. Niveau expert 🎓

- **Backtest et robustesse.** Une règle formalisée peut être testée sur un historique, avec les pièges du surajustement et des coûts (voir [Backtesting et ses pièges](/analyse-technique/backtesting)).
- **Gestion des sorties.** Les sorties influencent plus l'espérance que les entrées : sortie à objectif fixe, stop suiveur, sortie partielle ; chaque choix change la distribution des gains.
- **Prise en compte de la volatilité.** L'ATR permet d'adapter distance du stop et taille à l'agitation du marché, ce qui homogénéise le risque par position.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Du large au détail, puis plan écrit.
- Risque défini avant l'entrée.
- Deux ou trois indicateurs suffisent.
- Journal et revue après vingt trades.

## Conclusion 🏁

Une analyse technique complète n'est pas une prédiction, mais un **cadre de décision**. Elle transforme un graphique en conditions, en niveaux et en risques chiffrés, ce qui est précieux même quand on se trompe : la perte est limitée, connue d'avance et tirée en leçons.

À toi de jouer : choisis un graphique réel, remplis les sept étapes, calcule le ratio risque/rendement et la taille de position pour un capital imaginaire, puis note la date. Reviens vérifier dans un mois.

## Sources 📚

- John Murphy, *Technical Analysis of the Financial Markets* (1999).
- Van Tharp, *Trade Your Way to Financial Freedom* (1999) pour l'espérance et la taille de position.
- Jack Schwager, *Market Wizards* (1989) pour l'importance de la gestion du risque.
- Autorités de marché (AMF, SEC) : mises en garde sur les risques du trading.
