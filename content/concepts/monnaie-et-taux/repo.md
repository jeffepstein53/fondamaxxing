---
titre: "Le marché du repo (prise en pension)"
emoji: "🔄"
anglais: "repo market (repurchase agreements)"
sousBranche: stabilite-financiere
ordre: 3
nature: concept
niveau: expert
essentiel: false
resume: "Des prêts très courts garantis par des titres : la plomberie du système financier, où se financent banques, fonds et courtiers, et où apparaissent souvent les premières tensions."
prerequis: ["reserves-bancaires", "obligation"]
lies: ["reserves-bancaires", "corridor-de-taux", "shadow-banking", "qe-qt", "risque-systemique", "levier-et-marge"]
statut: redige
---

Imagine que tu as besoin d'argent pour une nuit. Tu vas voir un prêteur sur gages : tu lui laisses ta montre en garantie, il te prête de l'argent, et le lendemain tu rachètes ta montre un tout petit peu plus cher. Le marché du **repo** fonctionne exactement ainsi, sauf que la montre est une obligation d'État, et que les montants se comptent en milliers de milliards chaque jour.

## 1. C'est quoi ? 🧩

Un **repo** (*repurchase agreement*, ou **prise en pension** en français), c'est **une vente de titres accompagnée d'un engagement de les racheter plus tard, à un prix légèrement supérieur**. En pratique, c'est **un prêt garanti par des titres** :

- l'emprunteur « vend » des titres (souvent des obligations d'État) et reçoit de l'argent ;
- il s'engage à les racheter, le plus souvent le lendemain ;
- la différence de prix correspond à l'intérêt, le **taux repo**.

Exemple : un prêt de 100 millions d'euros au jour le jour à 4,30 % rapporte environ **11 944 €** d'intérêts pour une nuit (convention de 360 jours).

Le prêteur exige souvent plus de titres que la somme prêtée : c'est la **décote** (*haircut*). Par exemple, 102 millions de titres pour 100 millions prêtés, soit une décote d'environ 2 %.

> **En langage de pro :** *repo*, *reverse repo*, *haircut*, *collateral*, *tri-party repo*, *SOFR*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **C'est l'un des principaux marchés de financement à court terme** pour les banques, les courtiers et les fonds.
- **Il permet aux banques centrales de piloter les taux** : la Fed, la BCE et d'autres utilisent des opérations de repo (voir [Le corridor de taux](/monnaie-et-taux/corridor-de-taux)).
- **Il sert de référence** : le SOFR américain, qui a remplacé le Libor, est calculé à partir des transactions de repo garanties par des titres du Trésor.
- **Les tensions sur ce marché sont souvent les premiers signaux** d'une crise de liquidité.

## 4. Comment ça marche ⚙️

### Qui utilise le repo ?

- **Les banques et courtiers** pour financer leurs portefeuilles de titres.
- **Les fonds monétaires** pour placer leurs liquidités en toute sécurité.
- **Les fonds spéculatifs** pour financer des positions avec effet de levier (voir [Levier et appels de marge](/risque-et-portefeuille/levier-et-marge)).
- **Les banques centrales** pour injecter ou retirer des liquidités.

### Pourquoi c'est sûr… en temps normal

Le prêteur détient des titres en garantie. Si l'emprunteur fait défaut, il peut les vendre. La décote le protège contre une baisse de leur valeur.

### Pourquoi ça peut devenir dangereux

- **Si la valeur des garanties baisse**, les prêteurs exigent plus de titres ou des décotes plus élevées.
- **Les emprunteurs doivent alors vendre des actifs**, ce qui fait encore baisser les prix.
- **Le financement peut s'arrêter du jour au lendemain**, puisque les prêts sont renouvelés chaque jour. C'est une ruée, mais sur le marché du repo plutôt qu'aux guichets (voir [Ruée bancaire](/monnaie-et-taux/ruee-bancaire)).

## 5. Exemples réels 🌍

- **2007-2008.** Des banques d'investissement comme Bear Stearns et Lehman Brothers se finançaient largement sur le marché du repo. Quand leurs prêteurs ont exigé plus de garanties ou refusé de renouveler les prêts, elles se sont retrouvées à court de liquidités. Les économistes Gary Gorton et Andrew Metrick ont décrit ce phénomène comme une « ruée sur le repo ».
- **Septembre 2019.** Le 17 septembre 2019, le taux du repo au jour le jour aux États-Unis a brièvement bondi jusqu'à environ 10 % en séance, alors que le taux directeur était autour de 2 %. La Fed a injecté des liquidités sur ce marché pour la première fois depuis la crise financière [à vérifier à la source].
- **Mars 2020.** Les tensions sur le marché des titres du Trésor et du repo ont conduit la Fed à des interventions massives.

## 6. Passer à la pratique 🛠️

1. **Suis le SOFR** et son écart avec la fourchette de taux de la Fed.
2. **En fin de trimestre et de fin d'année**, attends-toi à des tensions techniques sur le repo, liées aux contraintes de bilan des banques.
3. **Pendant un resserrement quantitatif**, surveille les signes de rareté des réserves (voir [Réserves bancaires](/monnaie-et-taux/reserves-bancaires)).

## 7. Les erreurs classiques ⚠️

- **Croire que le repo est sans risque parce qu'il est garanti.**
- **Ignorer ce marché parce qu'il est technique** : c'est là que les crises de liquidité commencent souvent.
- **Confondre repo et reverse repo** : c'est la même opération vue du côté de l'emprunteur ou du prêteur.

## 8. Niveau expert 🎓

- **Le « basis trade ».** Des fonds spéculatifs achètent des obligations du Trésor américain financées par du repo et vendent des contrats à terme sur ces obligations pour capter un petit écart de prix, avec un levier important. Les régulateurs surveillent cette stratégie, dont le débouclage brutal a contribué aux tensions de mars 2020.
- **La compensation centralisée.** Après les tensions de 2019 et 2020, les autorités américaines ont décidé d'obliger une grande partie des transactions de repo sur titres du Trésor à passer par une chambre de compensation centrale, avec une mise en œuvre prévue en 2026-2027 [à vérifier à la source : SEC].

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Repo = prêt très court garanti par des titres.
- Décote = protection du prêteur.
- C'est la plomberie du financement à court terme.
- Les tensions sur le repo sont souvent les premiers signaux de crise.

## Conclusion 🏁

Le marché du repo est invisible pour le grand public, mais vital pour le système financier. Quand il fonctionne, personne n'en parle ; quand il se grippe, les banques centrales doivent intervenir en urgence. Le comprendre, c'est savoir où regarder quand la liquidité commence à manquer.

À toi de jouer : trouve sur le site de la Fed de New York la valeur actuelle du SOFR et compare-la à la fourchette cible de la Fed.

## Sources 📚

- G. Gorton et A. Metrick, « Securitized Banking and the Run on Repo », *Journal of Financial Economics*, 2012.
- Fed de New York : SOFR et opérations de marché.
- Banque des règlements internationaux : « September stress in dollar repo markets: passing or structural? », *Quarterly Review*, décembre 2019.
- U.S. Securities and Exchange Commission : règle sur la compensation des titres du Trésor (décembre 2023).
