---
titre: "Les stress tests"
emoji: "🧪"
anglais: "stress testing and scenario analysis"
sousBranche: risque-du-trader
ordre: 6
nature: methode
niveau: expert
essentiel: false
resume: "Simuler ce que deviendrait un portefeuille dans des scénarios extrêmes, historiques ou imaginés, pour découvrir ses fragilités avant que le marché ne les révèle."
prerequis: ["var", "correlations-de-crise", "cygnes-noirs"]
lies: ["var", "cygnes-noirs", "correlations-de-crise", "drawdown", "allocation-par-regime", "duration", "subprimes", "crise-zone-euro", "risque-systemique"]
statut: redige
---

Imagine un ingénieur qui construit un pont. Il ne se contente pas de vérifier qu'il supporte les voitures d'un mardi ordinaire : il simule une tempête, un camion trop lourd, un tremblement de terre. Il cherche le point de rupture avant que la réalité ne le trouve. Un **stress test** fait la même chose pour un portefeuille.

## 1. C'est quoi ? 🧩

Un **stress test** consiste à **calculer ce que deviendrait un portefeuille dans un scénario extrême mais plausible**.

Trois grandes familles :

- **Scénarios historiques** : rejouer une crise passée (1987, 2008, 2020, 2022…).
- **Scénarios hypothétiques** : imaginer un choc (actions − 40 %, taux + 3 points, euro − 20 %…).
- **Stress test inversé** : chercher **quel scénario** provoquerait une perte inacceptable ou la ruine.

> **En langage de pro :** *stress test*, *scenario analysis*, *historical scenario*, *hypothetical scenario*, *reverse stress test*, *sensitivity analysis*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **La VaR décrit les jours ordinaires ; le stress test décrit les jours terribles** (voir [La VaR](/risque-et-portefeuille/var)).
- **Il révèle les fragilités cachées** : corrélations qui montent, levier, besoins de liquidité (voir [Les corrélations en temps de crise](/risque-et-portefeuille/correlations-de-crise)).
- **Il prépare psychologiquement** : connaître à l'avance sa perte dans un krach aide à ne pas paniquer.
- **Il est obligatoire pour les banques** dans de nombreux pays.

## 4. Comment ça marche ⚙️

### Un exemple sur un portefeuille 60/40 de 100 000 €

| Scénario | Actions | Obligations | Résultat du portefeuille |
|---|---|---|---|
| Type 2008 | − 50 % | + 5 % | **− 28 %**, soit − 28 000 € |
| Type 2022 | − 18 % | − 15 % | **environ − 17 %**, soit − 16 800 € |
| Stagflation type années 1970 | − 40 % | − 5 % | **− 26 %**, soit − 26 000 € |
| Choc de taux | − 15 % | − 21 % | **environ − 17 %**, soit − 17 400 € |

Pour le choc de taux, la baisse des obligations s'obtient avec une approximation simple : une hausse des taux de 3 points sur des obligations de **duration** 7 donne environ 7 × 3 = 21 % de baisse (voir [La duration](/marches-et-instruments/duration)).

Les chiffres des scénarios sont des hypothèses simplifiées inspirées des épisodes réels, pas des données exactes.

### Ajouter la vie réelle

Un bon stress test personnel combine marché **et** situation personnelle : krach **et** perte d'emploi, krach **et** besoin d'argent pour un projet. C'est là que l'[épargne de précaution](/risque-et-portefeuille/epargne-de-precaution) montre sa valeur.

### Le stress test inversé

On part de la question : « Quelle perte me forcerait à changer de vie ou à tout vendre ? » Puis on cherche quels scénarios y mènent, et on vérifie leur plausibilité. Cette démarche fait souvent apparaître des risques inattendus : une concentration, un levier caché, un besoin de liquidité.

## 5. Exemples réels 🌍

- **Les stress tests bancaires.** Depuis la crise de 2008, les autorités européennes (Autorité bancaire européenne, BCE) et américaines (Réserve fédérale) soumettent régulièrement les grandes banques à des scénarios sévères pour vérifier qu'elles conservent assez de capital (voir [Le risque systémique](/monnaie-et-taux/risque-systemique)).
- **La crise de la zone euro.** Des scénarios de défaut souverain et d'éclatement de l'euro ont été étudiés par de nombreuses institutions en 2011-2012 (voir [La crise de la zone euro](/histoire-et-cadre/crise-zone-euro)).
- **Les fonds de pension britanniques en 2022.** Une hausse brutale des taux longs a provoqué des appels de marge massifs sur des stratégies de couverture à levier : un scénario de choc de taux de cette ampleur avait été sous-estimé [à vérifier à la source : Banque d'Angleterre].

## 6. Passer à la pratique 🛠️

1. **Liste tes placements et leur poids.**
2. **Applique trois ou quatre scénarios** : une crise type 2008, une inflation type 2022, un choc de taux, un scénario personnel.
3. **Calcule la perte en euros**, pas seulement en pourcentage.
4. **Demande-toi si tu tiendrais** sans vendre, et sans avoir besoin de cet argent.
5. **Si la réponse est non, ajuste maintenant** : allocation, liquidités, levier, concentration.
6. **Recommence chaque année** ou après un grand changement.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Ne tester que des scénarios modérés.**
- **Supposer que les corrélations restent normales en crise.**
- **Oublier la liquidité** : en crise, vendre peut être difficile ou coûteux.
- **Ne tester que le passé** : la prochaine crise ne ressemblera pas exactement aux précédentes.

## 8. Niveau expert 🎓

- **Les scénarios cohérents.** Un bon scénario hypothétique fait bouger ensemble tous les facteurs de façon cohérente (taux, devises, actions, spreads de crédit, volatilité), plutôt que de choquer un seul paramètre.
- **Les effets de second tour** : ventes forcées, appels de marge, gel des marchés, qui aggravent le choc initial ; les stress tests macroprudentiels essaient de les modéliser.
- **La limite fondamentale** : un stress test ne couvre que ce qu'on a imaginé. Il réduit le risque d'être surpris, sans l'éliminer (voir [Les cygnes noirs](/risque-et-portefeuille/cygnes-noirs)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Teste des scénarios historiques, hypothétiques et inversés.
- Exprime la perte en euros et confronte-la à ta vie réelle.
- Suppose que les corrélations montent en crise.
- Ajuste ton portefeuille avant la tempête, pas pendant.

## Conclusion 🏁

Un stress test ne prédit pas la prochaine crise : il te dit si tu y survivras. C'est l'exercice le plus simple et le plus utile de la gestion du risque, à la portée de tout investisseur avec une feuille de calcul. Le jour où la tempête arrive, tu sauras déjà jusqu'où le pont peut plier.

À toi de jouer : applique à ton portefeuille les quatre scénarios du tableau, et écris pour chacun ce que tu ferais concrètement le lendemain.

## Sources 📚

- Autorité bancaire européenne : méthodologie des stress tests à l'échelle de l'Union européenne.
- Réserve fédérale des États-Unis : *Stress Tests and Capital Planning* (DFAST/CCAR).
- Comité de Bâle sur le contrôle bancaire, *Stress testing principles* (2018).
- Banque d'Angleterre, *Financial Stability Report* (fin 2022), sur les stratégies d'investissement adossées au passif (LDI).
