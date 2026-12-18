---
titre: "Valeur temps de l'argent : 100 € aujourd'hui ou 100 € dans 10 ans ?"
emoji: "⏳"
anglais: "time value of money, discounting"
sousBranche: argent-et-finance-de-base
ordre: 8
nature: theorie
niveau: intermediaire
essentiel: false
resume: "Un euro aujourd'hui vaut plus qu'un euro demain, car on peut le placer entre-temps : l'actualisation ramène des sommes futures à leur valeur d'aujourd'hui."
prerequis: ["interets-composes"]
lies: ["interets-composes", "prix-et-rendement", "prime-de-risque-actions", "taux-reel", "cout-d-opportunite", "valorisation-du-marche"]
statut: redige
---

Imagine qu'on te propose : 100 € tout de suite, ou 100 € dans 10 ans. Tu prends les 100 € maintenant, évidemment. Et si on te proposait 100 € maintenant ou 120 € dans 10 ans ? Là, c'est moins évident. Pour trancher, il faut savoir **combien valent aujourd'hui** ces 120 € futurs. C'est exactement ce que fait l'**actualisation**, l'outil qui permet de comparer de l'argent à des dates différentes. Il est au cœur de la valeur de tous les placements.

## 1. C'est quoi ? 🧩

La **valeur temps de l'argent**, c'est l'idée qu'**un euro aujourd'hui vaut plus qu'un euro demain**, pour trois raisons :

- tu peux le **placer** entre-temps et le faire fructifier ;
- l'**inflation** peut réduire son pouvoir d'achat ;
- l'avenir est **incertain** : un euro promis peut ne jamais arriver.

L'**actualisation**, c'est le calcul inverse des intérêts composés : au lieu de calculer ce que deviendra une somme d'aujourd'hui, on calcule **ce que vaut aujourd'hui** une somme future.

**valeur actuelle = somme future ÷ (1 + taux)^(nombre d'années)**

-> 100 € reçus dans 10 ans, actualisés à 3 % par an, valent environ **74 €** aujourd'hui (100 ÷ 1,03¹⁰).

> **En langage de pro :** *discounting*, *present value*. Le taux utilisé s'appelle le **taux d'actualisation**.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

C'est le mécanisme qui relie les **taux d'intérêt** au **prix de presque tous les placements** :

- **Une obligation** vaut la somme de ses intérêts et de son remboursement futurs, actualisés. Quand les taux montent, ces sommes futures valent moins aujourd'hui : le prix de l'obligation baisse (voir [Quand les taux montent, le prix baisse](/marches-et-instruments/prix-et-rendement)).
- **Une action** vaut, en théorie, la valeur actualisée des profits futurs de l'entreprise. Plus les profits attendus sont lointains, plus la valeur est sensible aux taux.
- **Un projet** (une usine, un logement) se juge en comparant son coût d'aujourd'hui à la valeur actualisée de ce qu'il rapportera.

-> C'est pour ça que les marchés sont obsédés par les taux : ils changent la valeur d'aujourd'hui de tout l'argent de demain.

## 4. Comment ça marche ⚙️

### L'effet du taux

Valeur aujourd'hui de 100 € reçus dans 10 ans :

| Taux d'actualisation | Valeur actuelle |
|---|---|
| 1 % | ≈ 90,53 € |
| 3 % | ≈ 74,41 € |
| 5 % | ≈ 61,39 € |

-> Plus le taux est élevé, moins l'argent futur vaut aujourd'hui.

### L'effet de la durée

Plus une somme est lointaine, plus elle est sensible au taux. Un flux reçu dans 30 ans perd beaucoup plus de valeur qu'un flux reçu dans 2 ans quand le taux monte d'un point. C'est la notion de **duration** pour les obligations (voir [Duration et sensibilité](/marches-et-instruments/duration)).

### Quel taux choisir ?

Le taux d'actualisation reflète ce que tu pourrais obtenir **ailleurs pour un risque comparable** (voir [Coût d'opportunité](/fondations/cout-d-opportunite)) :

- un taux sans risque (celui d'un État très solide) pour une somme certaine ;
- un taux plus élevé, avec une **prime de risque**, pour une somme incertaine (voir [Prime de risque actions](/marches-et-instruments/prime-de-risque-actions)).

## 5. Exemples réels 🌍

- **2022, l'année des taux** : quand les taux d'intérêt ont fortement monté, la valeur actuelle des revenus futurs a baissé. Les obligations à long terme ont subi de lourdes pertes, et les actions des entreprises dont les profits sont attendus surtout dans un avenir lointain (souvent les entreprises technologiques en forte croissance) ont particulièrement baissé.
- **Les politiques climatiques** : le débat sur le taux d'actualisation à utiliser pour comparer les coûts d'aujourd'hui et les dommages climatiques futurs a opposé de grands économistes, notamment après le rapport Stern de 2006. Un taux bas donne beaucoup de poids aux générations futures, un taux élevé beaucoup moins.
- **Les crédits immobiliers** : le tableau d'amortissement d'un prêt repose sur le même calcul : chaque mensualité future correspond à une part de capital et d'intérêts.

## 6. Passer à la pratique 🛠️

1. **Identifie les sommes futures** : montant et date.
2. **Choisis un taux d'actualisation** adapté au risque.
3. **Actualise chaque somme** : somme ÷ (1 + taux)^années.
4. **Additionne** pour obtenir la valeur actuelle totale.
5. **Compare** au prix demandé aujourd'hui.
6. **Teste plusieurs taux** : si ta décision change avec un point de taux en plus, elle est fragile.

## 7. Les erreurs classiques ⚠️

- **Comparer des sommes à des dates différentes** sans les actualiser.
- **Utiliser un taux trop bas** pour une somme risquée : on surestime sa valeur.
- **Oublier que les taux changent** : la valeur actuelle d'un placement bouge chaque fois que les taux bougent.
- **Croire que la valeur calculée est précise** : elle dépend énormément du taux choisi et des sommes futures supposées.

## 8. Niveau expert 🎓

- **L'actualisation des flux de trésorerie** (*discounted cash flows*) est la méthode de référence pour valoriser une entreprise ou un projet. Sa sensibilité aux hypothèses (taux, croissance à long terme) est telle que deux analystes peuvent aboutir à des valeurs très différentes.
- **La rente perpétuelle.** Une somme constante reçue chaque année pour toujours vaut : montant ÷ taux. Cette formule simple montre pourquoi une petite baisse des taux peut faire fortement monter la valeur d'actifs à très long terme.
- **Taux réel ou nominal.** On actualise des sommes nominales avec un taux nominal, et des sommes réelles avec un taux réel. Mélanger les deux est une erreur classique (voir [Valeurs nominales et valeurs réelles](/fondations/nominal-et-reel)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Un euro aujourd'hui vaut plus qu'un euro demain.
- Valeur actuelle = somme future ÷ (1 + taux)^années.
- Taux qui monte = valeur actuelle qui baisse, surtout pour les sommes lointaines.
- Teste toujours plusieurs taux.

## Conclusion 🏁

L'actualisation est le pont entre l'avenir et aujourd'hui. Elle explique pourquoi les taux d'intérêt font bouger le prix de presque tout, des obligations aux actions en passant par l'immobilier. Une fois ce mécanisme compris, la sensibilité des marchés aux décisions des banques centrales devient parfaitement logique.

À toi de jouer : calcule ce que valent aujourd'hui 1 000 € promis dans 5 ans, avec un taux de 2 %, puis de 6 %.

## Sources 📚

- Manuels de finance d'entreprise, chapitres sur la valeur actuelle.
- Nicholas Stern, *The Economics of Climate Change: The Stern Review* (2006).
- Banque de France et AMF : pages pédagogiques sur le fonctionnement des obligations.
