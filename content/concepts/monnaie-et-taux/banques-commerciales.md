---
titre: "Comment fonctionne une banque commerciale"
emoji: "🏢"
anglais: "how a commercial bank works"
sousBranche: stabilite-financiere
ordre: 1
nature: concept
niveau: debutant
essentiel: false
resume: "Une banque collecte des dépôts, accorde des crédits et gagne sa vie sur l'écart de taux, avec peu de fonds propres : un métier rentable mais fragile par nature."
prerequis: ["actif-passif-bilan", "creation-monetaire"]
lies: ["creation-monetaire", "ruee-bancaire", "bale-3", "risque-systemique", "preteur-en-dernier-ressort", "courbe-des-taux", "dette-credit-levier"]
statut: redige
---

Imagine une boulangerie un peu particulière. Elle ne vend pas du pain, mais du temps : elle prend l'argent des gens qui n'en ont pas besoin tout de suite (les déposants) et le met à disposition de ceux qui en ont besoin maintenant (les emprunteurs). Elle se rémunère sur la différence. C'est un métier simple en apparence… mais il repose sur une promesse fragile : rendre l'argent des déposants dès qu'ils le demandent, alors qu'il a été prêté pour des années.

## 1. C'est quoi ? 🧩

Une **banque commerciale** (ou banque de détail) est **une entreprise qui collecte des dépôts, accorde des crédits et gère les moyens de paiement** des ménages et des entreprises.

Ses grands métiers :

- **Collecter des dépôts** (comptes courants, livrets) ;
- **Accorder des crédits** (immobiliers, à la consommation, aux entreprises), ce qui crée de la monnaie (voir [Création monétaire](/monnaie-et-taux/creation-monetaire)) ;
- **Gérer les paiements** (cartes, virements) ;
- **Vendre d'autres services** (assurance, gestion d'épargne, conseil).

> **En langage de pro :** *commercial bank*, *retail bank*, *net interest margin (NIM)*, *maturity transformation*, *leverage*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Les banques financent une grande partie de l'économie**, surtout en Europe, où les entreprises dépendent davantage du crédit bancaire qu'aux États-Unis.
- **Elles sont au cœur de la transmission de la politique monétaire** (voir [Transmission de la politique monétaire](/monnaie-et-taux/transmission)).
- **Leur fragilité peut provoquer des crises** qui touchent toute l'économie (voir [Risque systémique et macroprudentiel](/monnaie-et-taux/risque-systemique)).

## 4. Comment ça marche ⚙️

### Le bilan simplifié d'une banque

| Actif (ce qu'elle possède) | | Passif (ce qu'elle doit) | |
|---|---|---|---|
| Crédits aux clients | 80 | Dépôts des clients | 90 |
| Titres (obligations) | 15 | Fonds propres (capital des actionnaires) | 10 |
| Réserves à la banque centrale | 5 | | |
| **Total** | **100** | **Total** | **100** |

Deux chiffres sautent aux yeux :

1. **Les fonds propres sont faibles** (10 % du bilan) : une banque est très **endettée**. Si elle perd 10 % de ses actifs, ses fonds propres sont entièrement effacés (voir [Dette, crédit et effet de levier](/fondations/dette-credit-levier)).
2. **Les dépôts sont exigibles à tout moment**, alors que les crédits durent des années. C'est la **transformation des échéances**.

### Comment elle gagne de l'argent

Supposons : crédits à 5 %, titres et réserves à 3 %, dépôts rémunérés en moyenne à 1,5 %.

- Intérêts reçus : 80 × 5 % + 15 × 3 % + 5 × 3 % = **4,6**.
- Intérêts payés : 90 × 1,5 % = **1,35**.
- **Marge d'intérêt : 3,25.**

Après des frais de fonctionnement de 1,5 et un coût du risque (pertes sur crédits) de 0,5, le résultat est de **1,25**, soit environ **12,5 %** de rentabilité sur les fonds propres. C'est le levier qui rend le métier rentable… et risqué.

### Les grands risques

- **Le risque de crédit** : des emprunteurs qui ne remboursent pas.
- **Le risque de liquidité** : des déposants qui retirent leur argent plus vite que prévu (voir [Ruée bancaire](/monnaie-et-taux/ruee-bancaire)).
- **Le risque de taux** : si les taux montent, la valeur des crédits et obligations à taux fixe baisse, et le coût des dépôts augmente.

## 5. Exemples réels 🌍

- **Les banques européennes et la courbe des taux.** Pendant les années de taux très bas et de courbe plate, la rentabilité des banques européennes a été faible ; la remontée des taux en 2022-2023 a fortement augmenté leurs marges d'intérêt.
- **La garantie des dépôts.** En France et dans l'Union européenne, les dépôts sont garantis jusqu'à 100 000 € par déposant et par banque ; aux États-Unis, la garantie de la FDIC est de 250 000 dollars.
- **Silicon Valley Bank (2023).** Elle avait placé une grande partie de ses dépôts dans des obligations à taux fixe ; la hausse des taux a fait baisser leur valeur, ce qui a déclenché une ruée et sa faillite (voir [La crise des banques régionales de 2023](/histoire-et-cadre/banques-regionales-2023)).

## 6. Passer à la pratique 🛠️

Pour analyser une banque :

1. **Regarde sa solidité** : ratio de fonds propres (voir [Régulation bancaire (Bâle III)](/monnaie-et-taux/bale-3)).
2. **Regarde sa rentabilité** : marge d'intérêt, coût du risque, rentabilité des fonds propres.
3. **Regarde sa liquidité** : stabilité des dépôts, ratios de liquidité.
4. **Regarde son exposition aux taux** : part de crédits et d'obligations à taux fixe.
5. **Relie à la conjoncture** : récession = hausse du coût du risque.

## 7. Les erreurs classiques ⚠️

- **Croire qu'une banque garde l'argent des déposants dans un coffre.**
- **Oublier le levier** : une petite perte en pourcentage des actifs peut effacer les fonds propres.
- **Croire qu'une hausse des taux est toujours bonne pour les banques** : elle augmente les marges, mais peut aussi provoquer des pertes sur les titres et des défauts d'emprunteurs.

## 8. Niveau expert 🎓

- **Le modèle de Diamond et Dybvig.** En 1983, Douglas Diamond et Philip Dybvig ont montré que la transformation des échéances rend les banques utiles, mais aussi vulnérables aux paniques, même lorsqu'elles sont solvables. Ils ont reçu le prix Nobel d'économie en 2022 avec Ben Bernanke.
- **Le modèle « octroyer pour céder ».** Avant 2008, de nombreuses banques accordaient des crédits pour les revendre aussitôt sous forme de titres (titrisation), ce qui réduisait leur incitation à bien sélectionner les emprunteurs (voir [Crise des subprimes](/histoire-et-cadre/subprimes)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Banque = dépôts courts, crédits longs, peu de fonds propres.
- Elle gagne sur la marge d'intérêt, grâce au levier.
- Trois risques : crédit, liquidité, taux.
- Dépôts garantis jusqu'à 100 000 € dans l'Union européenne.

## Conclusion 🏁

La banque commerciale est un rouage central de l'économie : elle crée la monnaie, finance les projets et fait circuler les paiements. Mais son modèle repose sur la confiance et sur un levier élevé. Comprendre son bilan, c'est comprendre à la fois sa puissance et sa fragilité.

À toi de jouer : dans le dernier rapport annuel d'une grande banque française, trouve son ratio de fonds propres CET1 et sa marge nette d'intérêt.

## Sources 📚

- D. Diamond et P. Dybvig, « Bank Runs, Deposit Insurance, and Liquidity », *Journal of Political Economy*, 1983.
- Fondation Nobel : prix d'économie 2022.
- Fonds de garantie des dépôts et de résolution (France) ; FDIC (États-Unis).
- Autorité de contrôle prudentiel et de résolution : rapports sur le secteur bancaire.
