---
titre: "Biais du survivant"
emoji: "🎖️"
anglais: "survivorship bias"
sousBranche: biais-cognitifs
ordre: 15
nature: piege
niveau: intermediaire
essentiel: false
resume: "On ne regarde que ce qui a survécu et on oublie tout ce qui a disparu. Les fonds qui ferment, les entreprises qui font faillite, les traders ruinés n'apparaissent plus dans les statistiques, ce qui rend les performances passées plus belles qu'elles ne l'étaient."
prerequis: ["biais-de-confirmation"]
lies: ["biais-narratif", "gourous-et-bruit", "resultat-vs-decision", "alpha", "debat-battre-le-marche", "fomo", "indices-boursiers", "risque-systematique-specifique"]
statut: redige
---

Pendant la Seconde Guerre mondiale, des ingénieurs ont étudié les avions de retour de mission pour savoir où les renforcer. Ils ont relevé où se trouvaient les impacts de balles et ont proposé de blinder ces zones. Le statisticien Abraham Wald a fait remarquer l'erreur : **ces avions étaient revenus**. Les zones sans impact étaient celles dont les avions touchés **ne revenaient pas**. Il fallait blinder là où on ne voyait pas de trous. On ne voyait que les survivants. C'est le **biais du survivant**.

## 1. C'est quoi ? 🧩

Le **biais du survivant** (*survivorship bias*) est l'erreur qui consiste à **tirer des conclusions à partir de ce qui a « survécu » à une sélection**, en ignorant ce qui a disparu.

En finance, on ne voit souvent que :

- les **fonds** qui existent encore (les ratés ferment ou fusionnent) ;
- les **entreprises** cotées aujourd'hui (celles qui ont fait faillite ne figurent plus) ;
- les **traders** qui ont réussi (les autres ont arrêté) ;
- les **histoires de réussite** racontées (les échecs ne sont pas racontés).

> **En langage de pro :** *survivorship bias*, *selection bias*, *backfill bias*, *graveyard*, *dead funds*, *look-ahead bias*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Il fait surestimer les performances moyennes** des fonds et des stratégies.
- **Il fausse les tests de stratégies** si on teste seulement sur les titres qui existent aujourd'hui.
- **Il alimente les récits « il suffit de oser »** : on n'entend pas ceux qui ont osé et perdu.
- **Il donne confiance à tort** dans des méthodes qui ont en réalité une grande part de chance.

## 4. Comment ça marche ⚙️

### Un exemple chiffré

Un échantillon de 1 000 fonds. Chaque année, environ 5 % des plus mauvais ferment. Au bout de 10 ans, il en reste environ **600** (0,95¹⁰ × 1 000 ≈ 599). Si les statistiques ne comptent que les 600 survivants, la performance moyenne affichée est celle des meilleurs, pas celle de l'ensemble de ceux qui ont été proposés aux épargnants.

### Les ordres de grandeur dans la littérature

Plusieurs études sur les fonds communs de placement américains ont estimé que le biais du survivant gonflait la performance moyenne annuelle d'environ **un point de pourcentage ou plus** selon les périodes et les échantillons [à vérifier à la source : Brown, Goetzmann, Ibbotson et Ross, 1992 ; Elton, Gruber et Blake, 1996 ; Malkiel, 1995]. C'est considérable : un point par an, sur 20 ans, change le résultat d'environ 20 %.

### Dans les indices

Un indice boursier remplace régulièrement ses composantes : les entreprises en difficulté en sortent, les plus performantes y entrent. L'indice reflète donc une sélection de gagnants, ce qui est un fait voulu, mais complique la comparaison avec un portefeuille figé (voir [Les indices boursiers](/marches-et-instruments/indices-boursiers)).

### Dans les récits d'entrepreneurs

On cite des fondateurs qui ont abandonné leurs études et ont réussi, sans compter ceux qui ont abandonné et échoué : la conclusion « abandonner ses études mène au succès » ne résiste pas à la comparaison avec l'ensemble des cas.

### Les cousins du biais

- **Le biais de rétroaction (*backfill*)** : un fonds est ajouté à une base de données après un bon début, ce qui gonfle la moyenne.
- **Le biais d'anticipation (*look-ahead*)** : utiliser dans un test des informations qui n'étaient pas disponibles à l'époque.
- **Le biais de sélection** en général : l'échantillon n'est pas représentatif.

## 5. Exemples réels 🌍

- **Les palmarès de fonds.** « Les meilleurs fonds sur 10 ans » ne montrent pas ceux qui ont fermé, souvent à cause de mauvaises performances.
- **Les fonds spéculatifs.** Les bases de données sont particulièrement exposées, car la déclaration est volontaire : les fonds qui perdent cessent souvent de déclarer [à vérifier à la source].
- **Les cryptoactifs.** Les « gagnants » de l'année sont visibles ; les milliers de projets disparus ne le sont pas.
- **Les « grands investisseurs ».** On cite ceux qui ont battu le marché pendant des décennies, sans compter ceux qui ont suivi des méthodes proches et ont disparu (voir [Débat : peut-on battre le marché ?](/histoire-et-cadre/debat-battre-le-marche)).

## 6. Passer à la pratique 🛠️

1. **Demande-toi : « Qu'est-ce que je ne vois pas ? »** Qui a essayé la même chose et a disparu ?
2. **Pour juger un fonds**, regarde des données qui incluent les fonds disparus, ou compare-le à l'ensemble de sa catégorie.
3. **Méfie-toi des palmarès** et des récits de réussite sans mention des échecs.
4. **Teste tes idées sur des données complètes**, avec les entreprises disparues.
5. **Prends en compte le taux de réussite d'ensemble** : quelle part des gens qui ont tenté cette stratégie a gagné ?
6. **Préfère des solutions diversifiées**, qui n'exigent pas de choisir les gagnants.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Comparer son fonds à la moyenne des fonds existants** sans les disparus.
- **Prendre un échantillon de réussite pour une règle.**
- **Croire qu'un investisseur légendaire avait forcément une méthode supérieure** : il peut s'agir du survivant d'un large nombre d'essais.
- **Tester une stratégie sur les composants actuels d'un indice.**

## 8. Niveau expert 🎓

- **Mesurer le biais.** Les bases de données académiques de fonds (comme la CRSP Survivor-Bias-Free Mutual Fund Database) sont construites pour inclure les fonds disparus.
- **Biais et performance des stratégies.** Beaucoup de « anomalies de marché » publiées perdent de leur force après correction des biais d'échantillon ou après publication (McLean et Pontiff, 2016 ; voir [Les modèles multifactoriels](/risque-et-portefeuille/multifacteurs)).
- **Le lien avec Bessembinder.** Il a montré que la plupart des actions ont rapporté moins que les bons du Trésor sur leur durée de vie, et que quelques gagnantes expliquent l'essentiel de la richesse créée : regarder uniquement les survivantes donne une image trop rose (voir [Risque systématique et risque spécifique](/risque-et-portefeuille/risque-systematique-specifique)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Demande toujours : « Qui n'est pas dans l'échantillon ? »
- Les palmarès ne montrent que les survivants.
- Les récits de réussite oublient les échecs.
- Teste sur des données complètes.

## Conclusion 🏁

Le biais du survivant est celui du silence des absents. Il nous rappelle que l'information la plus précieuse est souvent celle qui manque : les échecs, les fermetures, les abandons. En la cherchant, tu éviteras bien des illusions de réussite facile.

À toi de jouer : la prochaine fois que tu lis « les meilleurs fonds de la décennie », cherche combien de fonds de la même catégorie ont disparu.

## Sources 📚

- Abraham Wald, travaux du Statistical Research Group (années 1940), cf. Mangel et Samaniego, *Journal of the American Statistical Association*, 1984.
- Stephen Brown, William Goetzmann, Roger Ibbotson et Stephen Ross, « Survivorship Bias in Performance Studies », *Review of Financial Studies*, 1992.
- Edwin Elton, Martin Gruber et Christopher Blake, « Survivorship Bias and Mutual Fund Performance », *Review of Financial Studies*, 1996.
- Burton Malkiel, « Returns from Investing in Equity Mutual Funds 1971 to 1991 », *Journal of Finance*, 1995.
