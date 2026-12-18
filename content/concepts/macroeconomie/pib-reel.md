---
titre: "PIB réel et croissance"
emoji: "📈"
anglais: "real GDP and growth"
sousBranche: mesurer-l-economie
ordre: 4
nature: indicateur
niveau: intermediaire
essentiel: true
resume: "Le PIB corrigé de la hausse des prix : il mesure si l'économie produit vraiment plus. Sa variation, c'est la croissance."
prerequis: ["pib", "nominal-et-reel", "glissements"]
lies: ["pib", "composantes-du-pib", "croissance-potentielle", "recession", "indices-de-prix", "revisions", "productivite"]
statut: redige
---

Imagine un marchand de pommes qui encaisse 1 000 € cette année contre 950 € l'an dernier. A-t-il vendu plus de pommes ? Pas forcément : si le prix de la pomme a monté de 10 %, il en a même vendu **moins**. Pour savoir si l'économie produit vraiment davantage, il faut enlever l'effet des prix. C'est exactement ce que fait le **PIB réel**.

## 1. C'est quoi ? 🧩

- Le **PIB nominal** (ou « en valeur ») est mesuré aux prix de chaque période. Il monte si on produit plus, mais aussi si les prix montent.
- Le **PIB réel** (ou « en volume ») est mesuré **à prix constants**. Il ne monte que si on produit vraiment plus de biens et de services.

La **croissance économique**, c'est la **variation du PIB réel** d'une période à l'autre. Quand un journal annonce « la croissance a été de 1 % l'an dernier », il parle presque toujours du PIB réel.

> **En langage de pro :** *real GDP*, *GDP growth*. Le PIB nominal se dit *nominal GDP*. L'indice de prix qui fait le lien entre les deux s'appelle le *déflateur du PIB* (*GDP deflator*).

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **C'est le vrai thermomètre de l'activité.** Sans correction des prix, une forte inflation donnerait l'illusion d'une économie florissante (voir [Valeurs nominales et valeurs réelles](/fondations/nominal-et-reel)).
- **C'est lui qui sert à définir une récession** et à dater les cycles (voir [Récession](/macroeconomie/recession)).
- **Les marchés réagissent à chaque publication** de la croissance, surtout quand elle surprend.
- **Le nominal compte aussi** : les recettes fiscales, les profits et le ratio dette/PIB dépendent du PIB **nominal**. Une inflation plus forte gonfle le PIB nominal et allège mécaniquement le poids de la dette (voir [Soutenabilité de la dette](/macroeconomie/soutenabilite-de-la-dette)).

## 4. Comment ça marche ⚙️

### Le calcul de base

En première approximation :

**croissance réelle ≈ croissance nominale − inflation**

Plus précisément : si le PIB nominal monte de 5 % et que les prix (le déflateur) montent de 3 %, la croissance réelle est de 1,05 ÷ 1,03 − 1 ≈ **1,94 %**. La soustraction simple (5 − 3 = 2 %) est une bonne approximation quand les chiffres sont petits.

### Le déflateur du PIB

Le **déflateur** est l'indice de prix de tout ce qui est produit dans le pays. Il est différent de l'indice des prix à la consommation (voir [Indices de prix](/macroeconomie/indices-de-prix)) : il inclut les machines, les bâtiments, les exportations, mais pas les produits importés.

### Le grand piège : trois façons d'exprimer la croissance

C'est la source d'erreur numéro un dans la lecture des chiffres.

| Façon de l'exprimer | Exemple | Qui l'utilise |
|---|---|---|
| **Trimestre sur trimestre** (non annualisé) | + 0,5 % | Insee, Eurostat |
| **Trimestriel annualisé** (le rythme trimestriel prolongé sur un an) | + 2,0 % | États-Unis (BEA) |
| **Sur un an** (glissement annuel : ce trimestre vs le même trimestre un an plus tôt) | + 1,5 % | Partout, en complément |

Une croissance de **0,5 % sur un trimestre**, prolongée pendant quatre trimestres, donne 1,005⁴ − 1 ≈ **2,02 % annualisé**. Donc « l'Europe a fait 0,5 % et les États-Unis 2 % » peut vouloir dire… **exactement le même rythme**.

-> Avant de comparer deux pays, vérifie toujours la façon dont chaque chiffre est exprimé (voir [Glissements](/fondations/glissements)).

### L'acquis de croissance

L'**acquis de croissance**, c'est la croissance annuelle qu'on obtiendrait si le PIB restait stable jusqu'à la fin de l'année. Il permet de savoir, en cours d'année, ce qui est déjà « dans la poche ».

## 5. Exemples réels 🌍

- **2020, la chute record.** La croissance réelle annuelle de 2020 a été fortement négative dans la plupart des pays développés à cause des confinements ; en France, le recul a été de l'ordre de 7,5 à 8 % selon les versions successives des comptes [à vérifier à la source : Insee, comptes annuels].
- **2022, nominal contre réel.** Avec une inflation élevée, le PIB nominal de nombreux pays a progressé fortement alors que la croissance réelle était modeste. Les recettes fiscales ont profité de cette hausse des prix.
- **Les publications américaines.** Le BEA publie une estimation « avancée » environ un mois après la fin du trimestre, puis deux révisions. Les écarts entre la première estimation et les suivantes peuvent changer l'histoire racontée par les marchés (voir [Révisions des données](/donnees-et-actualite/revisions)).

## 6. Passer à la pratique 🛠️

Quand un chiffre de croissance tombe :

1. **Vérifie le format** : trimestre sur trimestre, annualisé ou sur un an ?
2. **Convertis si tu compares** : multiplie approximativement par 4 un chiffre trimestriel européen pour le comparer à un chiffre annualisé américain (ou fais le calcul exact).
3. **Compare au consensus** et à la croissance potentielle du pays (voir [Croissance potentielle](/macroeconomie/croissance-potentielle)).
4. **Regarde le déflateur** si l'inflation est forte : un PIB nominal dynamique peut cacher une croissance réelle faible.
5. **Note l'acquis de croissance** pour savoir ce qu'il reste à faire sur l'année.

## 7. Les erreurs classiques ⚠️

- **Comparer un chiffre annualisé à un chiffre non annualisé.** C'est l'erreur la plus fréquente, même dans les médias.
- **Ignorer l'inflation** quand on parle de « croissance » d'un chiffre en euros.
- **Croire le premier chiffre définitif.** Les révisions peuvent être importantes.
- **Confondre croissance du PIB et croissance du niveau de vie.** Si la population augmente de 1 % et le PIB réel de 1 %, le PIB par habitant ne progresse pas.

## 8. Niveau expert 🎓

- **Les indices chaînés.** Pour éviter que la structure des prix d'une année de base trop ancienne fausse le calcul, les instituts utilisent des « volumes chaînés » : les prix de référence sont mis à jour chaque année. Conséquence : les composantes en volume ne s'additionnent pas exactement au total.
- **Revenu intérieur brut (RIB).** Aux États-Unis, le PIB mesuré par les revenus (*gross domestic income*) diverge parfois du PIB mesuré par la dépense. L'écart, appelé « écart statistique », peut alimenter des débats sur l'état réel de l'économie.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Croissance = variation du PIB **réel**.
- Croissance réelle ≈ croissance nominale − inflation.
- 0,5 % sur un trimestre ≈ 2 % en rythme annualisé.
- Vérifie toujours le format avant de comparer deux pays.

## Conclusion 🏁

Le PIB réel répond à une question simple : est-ce qu'on produit vraiment plus ? Le savoir-faire du pro consiste surtout à lire correctement le chiffre : réel ou nominal, trimestriel ou annuel, annualisé ou non. Une erreur de format, et toute l'analyse s'effondre.

À toi de jouer : prends la dernière croissance trimestrielle de la zone euro et calcule son équivalent annualisé, pour la comparer au dernier chiffre américain.

## Sources 📚

- Insee : définitions du PIB en volume, acquis de croissance.
- Bureau of Economic Analysis : *Real GDP*, estimations avancées et révisions.
- Eurostat : volumes chaînés dans les comptes nationaux.
