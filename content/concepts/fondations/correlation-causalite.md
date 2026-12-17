---
titre: "Corrélation n'est pas causalité"
emoji: "🍦"
anglais: "correlation is not causation"
sousBranche: penser-comme-un-economiste
ordre: 7
nature: piege
niveau: debutant
essentiel: true
resume: "Deux choses qui bougent ensemble ne prouvent pas que l'une cause l'autre : il peut y avoir une cause cachée, une causalité inversée ou une simple coïncidence."
prerequis: []
lies: ["biais-du-survivant", "biais-narratif", "biais-de-confirmation", "backtesting", "sur-optimisation", "effets-de-second-ordre", "pensee-probabiliste"]
statut: redige
---

Imagine qu'on te montre un graphique : chaque été, les ventes de glaces augmentent… et les noyades aussi. Faut-il interdire les glaces pour sauver des vies ? Évidemment non. Les deux augmentent parce qu'il fait **chaud** : plus de glaces, plus de baignades. Deux choses peuvent bouger ensemble sans que l'une provoque l'autre. C'est un des pièges les plus courants de l'économie et de la finance.

## 1. C'est quoi ? 🧩

- **Corrélation** : deux choses varient ensemble. Quand l'une monte, l'autre a tendance à monter (corrélation positive) ou à baisser (corrélation négative).
- **Causalité** : l'une **provoque** l'autre. Si on change la première, la seconde change à cause d'elle.

La règle : **une corrélation peut suggérer une piste, elle ne prouve jamais une cause.**

-> « A et B bougent ensemble » ne veut pas dire « A cause B ». Il faut d'abord éliminer les autres explications.

> **En langage de pro :** *correlation does not imply causation*. La corrélation se mesure par un nombre entre −1 et +1 : proche de +1, les deux séries montent et baissent ensemble ; proche de −1, elles vont en sens inverse ; proche de 0, elles n'ont pas de lien régulier.

## 2. Avant de commencer 🧱

:::prerequis

Aucune connaissance préalable n'est nécessaire.

## 3. Pourquoi ça compte 💡

Parce que les médias, les réseaux sociaux et même certains « experts » adorent les graphiques où deux courbes se ressemblent :

- **Pour investir** : une stratégie qui « marchait » parce qu'elle était corrélée par hasard au marché peut s'effondrer dès qu'on l'utilise.
- **Pour lire l'actualité** : « depuis que telle mesure a été prise, le chômage a baissé » ne prouve pas que la mesure a fait baisser le chômage.
- **Pour ne pas se faire manipuler** : un graphique bien choisi peut faire croire à presque n'importe quoi.

## 4. Comment ça marche ⚙️

Quand deux choses bougent ensemble, il existe au moins **quatre explications possibles** :

1. **A cause B** : la causalité existe vraiment.
2. **B cause A** : la causalité est **inversée**. Exemple : on observe plus de policiers dans les quartiers où il y a plus de délits. Ce ne sont pas les policiers qui causent les délits ; ce sont les délits qui attirent les policiers.
3. **Un facteur caché C cause A et B** : c'est le cas des glaces et des noyades, causées toutes deux par la chaleur. Les pros parlent de **variable confondante**.
4. **Le hasard** : si on compare des milliers de séries de données, certaines finiront forcément par se ressembler, sans aucun lien réel.

-> Avant de conclure à une cause, il faut écarter les explications 2, 3 et 4.

### Le cas du hasard en finance

Les marchés produisent des montagnes de données. En cherchant assez longtemps, on trouve toujours un indicateur qui a « prédit » la Bourse dans le passé. C'est ce qu'on appelle le **data mining** ou le **data snooping** : on a trouvé une coïncidence, pas une loi.

## 5. Exemples réels 🌍

- **L'« indicateur du Super Bowl »** : une croyance du folklore boursier américain prétend que le résultat de la finale du championnat de football américain annonce si la Bourse montera dans l'année. Pendant un temps, la coïncidence a semblé fonctionner. Il n'existe évidemment aucun lien de cause, et la « règle » a fini par échouer de nombreuses fois.
- **Les corrélations entre actifs changent** : pendant de longues années, les actions et les obligations ont souvent évolué en sens inverse, ce qui rendait leur mélange rassurant. En 2022, avec le retour de l'inflation, elles ont baissé **ensemble**. Une corrélation passée n'est pas une loi de la nature (voir [Corrélation actions-obligations](/marches-et-instruments/correlation-actions-obligations)).
- **Les politiques publiques** : les économistes passent beaucoup de temps à isoler l'effet réel d'une mesure, justement parce que d'autres facteurs changent en même temps (conjoncture, démographie, autres réformes).

## 6. Passer à la pratique 🛠️

Devant un graphique où deux choses bougent ensemble, pose ces 6 questions :

1. **Y a-t-il un mécanisme logique** qui expliquerait que A cause B ? Si personne ne peut l'expliquer simplement, méfiance.
2. **Et si c'était l'inverse ?** B pourrait-il causer A ?
3. **Quel facteur caché** pourrait faire bouger les deux en même temps ?
4. **Sur quelle période ?** Une corrélation trouvée sur quelques années peut disparaître sur une période plus longue.
5. **A-t-on testé ailleurs ?** La relation tient-elle dans d'autres pays, d'autres périodes, d'autres données que celles où on l'a découverte ?
6. **Combien de choses a-t-on comparées** avant de trouver celle-ci ? Plus on a cherché, plus le hasard est probable.

## 7. Les erreurs classiques ⚠️

- **Conclure trop vite à une cause** à partir d'un seul graphique.
- **Jeter la corrélation à la poubelle** : à l'inverse, une corrélation est souvent une bonne **piste** à creuser. Elle ne prouve rien, mais elle pose une question.
- **Croire qu'une corrélation passée continuera** : les relations entre variables économiques changent avec le contexte.
- **Choisir le graphique qui arrange** : en sélectionnant la période ou l'échelle, on peut fabriquer une ressemblance (voir [Graphiques trompeurs](/fondations/graphiques-trompeurs)).
- **Oublier le biais de sélection** : si on n'étudie que les entreprises qui ont survécu, on tire de fausses conclusions sur ce qui fait réussir (voir [Biais du survivant](/finance-comportementale/biais-du-survivant)).

## 8. Niveau expert 🎓

- **Comment on prouve une causalité.** L'idéal est l'expérience contrôlée, rarement possible en économie. Les économistes utilisent alors des « expériences naturelles » : des situations où un changement touche un groupe et pas un autre, presque par hasard. Ces méthodes ont été récompensées par le prix d'économie en mémoire d'Alfred Nobel en 2021 (David Card, Joshua Angrist et Guido Imbens).
- **La « causalité de Granger ».** En finance, on teste souvent si une série aide à **prévoir** une autre. Attention : malgré son nom, ce test mesure une capacité de prévision, pas une vraie causalité.
- **Le surapprentissage.** Une stratégie de trading testée sur le passé peut épouser parfaitement les coïncidences de ces données et échouer ensuite (voir [Backtesting et ses pièges](/analyse-technique/backtesting)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Corrélation = question, pas réponse.
- Cherche toujours : causalité inversée, facteur caché, hasard.
- Exige un mécanisme logique et un test sur d'autres données.
- Méfie-toi des graphiques trop parfaits.

## Conclusion 🏁

« Corrélation n'est pas causalité » : cinq mots qui protègent de la majorité des mauvais raisonnements économiques. Ils ne demandent pas de faire des statistiques, seulement de garder un réflexe : avant de croire qu'une chose en cause une autre, chercher ce qui pourrait l'expliquer autrement.

À toi de jouer : la prochaine fois que tu vois deux courbes qui se ressemblent dans un article, trouve au moins un facteur caché possible.

## Sources 📚

- Fondation Nobel : prix d'économie 2021 (Card, Angrist, Imbens), présentation des expériences naturelles.
- Clive Granger, travaux sur la prévision des séries temporelles (prix Nobel d'économie 2003).
- Manuels d'introduction à la statistique et à l'économétrie, chapitres sur la causalité.
