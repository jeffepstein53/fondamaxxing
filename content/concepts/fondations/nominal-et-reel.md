---
titre: "Valeurs nominales et valeurs réelles"
emoji: "🔎"
anglais: "nominal vs real"
sousBranche: lire-les-donnees
ordre: 3
nature: concept
niveau: debutant
essentiel: true
resume: "Nominal : le chiffre affiché. Réel : le même chiffre corrigé de l'inflation, pour savoir ce qu'il permet vraiment d'acheter."
prerequis: []
lies: ["inflation", "taux-reel", "pib-reel", "indices-base-100", "glissements", "interets-composes", "risque-d-inflation"]
statut: redige
---

Imagine que tu retrouves dans un tiroir le carnet de ton grand-père : « salaire : 800 € ». Tu rigoles, c'est minuscule. Mais à son époque, avec ces 800 €, il payait peut-être un loyer, nourrissait sa famille et partait en vacances. Le chiffre ne dit rien tout seul : ce qui compte, c'est **ce qu'il permet d'acheter**. C'est toute la différence entre une valeur **nominale** et une valeur **réelle**.

## 1. C'est quoi ? 🧩

- **Valeur nominale** : le chiffre tel qu'il est écrit, en euros « du moment ». Ton salaire sur ta fiche de paie, le prix sur l'étiquette, le rendement affiché par ta banque.
- **Valeur réelle** : le même chiffre **corrigé de l'inflation**, pour mesurer ce qu'il représente vraiment en pouvoir d'achat.

L'image à retenir : le nominal, c'est **la taille du billet** ; le réel, c'est **la taille du panier de courses** que tu peux remplir avec.

-> Un chiffre nominal qui monte peut cacher une valeur réelle qui baisse. Si ton salaire augmente de 3 % mais que les prix augmentent de 5 %, tu peux acheter **moins** qu'avant.

> **En langage de pro :** on parle d'euros **courants** (nominal) et d'euros **constants** (réel). Les statisticiens disent aussi « en valeur » pour le nominal et « en volume » pour le réel.

## 2. Avant de commencer 🧱

:::prerequis

C'est une notion de niveau zéro : elle sert de lunettes pour lire **tout le reste** du site.

## 3. Pourquoi ça compte 💡

Parce que presque tous les chiffres économiques que tu croises sont nominaux, alors que ce qui compte pour toi est réel :

- **Ton salaire** : une hausse n'est une vraie hausse que si elle dépasse l'inflation.
- **Ton épargne** : un livret à 2 % quand les prix montent de 3 % te fait perdre du pouvoir d'achat.
- **La croissance d'un pays** : le PIB qui fait la une est en général le PIB **réel**, sinon une simple hausse des prix ressemblerait à de la croissance (voir [PIB nominal, PIB réel et déflateur](/macroeconomie/pib-reel)).
- **Les taux d'intérêt** : la vraie rémunération d'un placement, c'est son taux **réel** (voir [Taux nominal et taux réel](/monnaie-et-taux/taux-reel)).
- **Les records** : « plus haut historique » à la Bourse, « prix record » de l'immobilier… ces records sont presque toujours nominaux. Corrigés de l'inflation, certains n'en sont plus.

## 4. Comment ça marche ⚙️

### La règle rapide

Pour des petits chiffres, une soustraction suffit :

**rendement réel ≈ rendement nominal − inflation**

- Placement à 2 %, inflation à 3 % -> rendement réel d'environ **−1 %**.
- Salaire +3 %, inflation 5 % -> pouvoir d'achat d'environ **−2 %**.

### La formule exacte

Quand les chiffres deviennent grands, la soustraction se trompe. La formule exacte est :

**(1 + nominal) ÷ (1 + inflation) − 1**

- Salaire +3 %, inflation 5 % -> 1,03 ÷ 1,05 − 1 = **−1,9 %**.

Avec une inflation de 5 %, l'écart entre la règle rapide et la formule exacte est faible. Avec une inflation de 50 %, il devient énorme : c'est pour ça que les pros utilisent toujours la formule exacte.

### Passer d'euros courants à euros constants

Pour comparer deux sommes à des dates différentes, on les ramène toutes au pouvoir d'achat d'**une même année**, grâce à un indice des prix :

**valeur en euros constants = valeur nominale × (indice des prix de l'année de référence ÷ indice des prix de l'année de la somme)**

C'est exactement ce que fait le convertisseur de pouvoir d'achat de l'INSEE.

### L'effet sur le long terme

L'inflation, même faible, s'accumule. Avec 2 % par an pendant 20 ans, 1 000 € ne permettent plus d'acheter que ce qui valait environ **673 €** au départ. C'est l'effet des [intérêts composés](/fondations/interets-composes)… à l'envers.

## 5. Exemples réels 🌍

- **Le PIB** : l'INSEE publie chaque trimestre la croissance du PIB « en volume », c'est-à-dire réelle. C'est ce chiffre qui fait la une, pas le PIB nominal.
- **Les obligations indexées sur l'inflation** : en France (OATi, OAT€i) comme aux États-Unis (TIPS), l'État émet des obligations dont le capital suit l'inflation. Leur taux est un **taux réel**, observable chaque jour sur les marchés (voir [Obligations indexées sur l'inflation](/marches-et-instruments/obligations-indexees)).
- **2021-2023** : dans de nombreux pays, l'inflation a dépassé les rendements des livrets et les hausses de salaires. Beaucoup de ménages ont vu leurs revenus progresser en nominal mais reculer en réel.

## 6. Passer à la pratique 🛠️

Devant n'importe quel chiffre économique, applique ces 5 réflexes :

1. **Demande-toi : nominal ou réel ?** Si la source ne le dit pas, c'est presque toujours nominal.
2. **Trouve l'inflation de la même période** (INSEE, Eurostat).
3. **Calcule le réel** : soustraction pour un ordre de grandeur, formule exacte pour un chiffre précis.
4. **Choisis le bon indice** : l'indice des prix à la consommation pour un ménage, le déflateur du PIB pour l'économie entière.
5. **Compare ce qui est comparable** : deux sommes de dates différentes se comparent en euros constants de la même année.

## 7. Les erreurs classiques ⚠️

- **Comparer des prix à 30 ans d'écart sans corriger l'inflation.** « Une baguette coûtait trois fois moins cher avant ! » ne dit rien si les salaires ont aussi été multipliés.
- **Se réjouir d'un rendement nominal.** 4 % avec 5 % d'inflation, c'est une perte réelle.
- **Utiliser la soustraction quand l'inflation est forte.** Elle devient fausse au-delà de quelques pour cent.
- **Mélanger les deux dans un même graphique.** Une courbe nominale et une courbe réelle ne se comparent pas directement.
- **Oublier que ton inflation personnelle n'est pas celle de l'indice** : un locataire et un propriétaire ne vivent pas la même hausse des prix.

## 8. Niveau expert 🎓

- **L'équation de Fisher.** La relation exacte entre taux nominal, taux réel et inflation porte le nom de l'économiste Irving Fisher. Les marchés comparent le taux des obligations classiques et celui des obligations indexées pour en déduire l'inflation **anticipée** (on parle de *breakeven*).
- **L'illusion monétaire.** Irving Fisher a aussi donné son nom à ce biais : nous raisonnons spontanément en nominal. Beaucoup de gens préfèrent une hausse de salaire de 2 % avec 4 % d'inflation à une baisse de 2 % sans inflation, alors que c'est la même perte réelle. Ce biais explique en partie pourquoi les baisses de salaires nominales sont si rares.
- **Le choix de l'indice change la réponse.** Corriger avec l'IPC, le déflateur du PIB ou l'indice des prix des logements ne donne pas le même résultat. Un bon analyste annonce toujours quel indice il utilise.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Ajoute mentalement le mot « nominal » à tout chiffre qui ne précise rien.
- Retiens : **réel ≈ nominal − inflation**, et la formule exacte pour les gros chiffres.
- Pour comparer dans le temps, raisonne en **euros constants**.
- Juge un placement sur son **rendement réel**, jamais sur le chiffre affiché.

## Conclusion 🏁

Le nominal, c'est l'étiquette ; le réel, c'est ce que tu peux vraiment mettre dans ton panier. Cette paire de lunettes est la plus utile de toute l'économie : une fois que tu l'as chaussée, tu ne lis plus jamais un chiffre de la même façon.

À toi de jouer : prends la dernière hausse de ton salaire ou de ton livret, et calcule sa valeur réelle avec l'inflation de la même année.

## Sources 📚

- INSEE : indices des prix à la consommation, comptes nationaux (PIB en volume), convertisseur franc-euro et pouvoir d'achat.
- Agence France Trésor : obligations indexées sur l'inflation (OATi, OAT€i).
- Irving Fisher, *The Money Illusion* (1928).
