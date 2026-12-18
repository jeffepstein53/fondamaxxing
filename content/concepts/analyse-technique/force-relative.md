---
titre: "Force relative et momentum"
emoji: "🚀"
anglais: "relative strength and momentum"
sousBranche: methodes-avancees
ordre: 5
nature: methode
niveau: intermediaire
essentiel: false
resume: "Les actifs qui ont le mieux performé ces 3 à 12 derniers mois ont tendance à continuer de surperformer un moment : c'est le momentum, l'un des phénomènes les mieux documentés de la finance. Il se paie par des retournements brutaux et des frais."
prerequis: ["tendance", "moyennes-mobiles"]
lies: ["tendance", "moyennes-mobiles", "rsi", "multifacteurs", "allocation-tactique", "styles-d-investissement", "cycle-des-emotions", "biais-de-recence", "rotation-sectorielle"]
statut: redige
---

Imagine une course de relais où certains équipes ont pris de l'avance. Si les coureurs sont réguliers, il est raisonnable de parier que les équipes en tête le resteront un moment. Pas pour toujours, mais assez pour qu'un parieur gagne en misant sur le peloton de tête. C'est le principe de la **force relative** et du **momentum**.

## 1. C'est quoi ? 🧩

- La **force relative** compare la performance d'un actif à celle d'un autre (ou d'un indice) : le rapport de leurs prix. Un rapport qui monte signifie que l'actif surperforme. À ne pas confondre avec le RSI (voir [RSI](/analyse-technique/rsi)).
- Le **momentum** est la tendance des actifs qui ont **bien performé** sur une période passée (en général de 3 à 12 mois) à **continuer** de surperformer pendant les mois suivants.

On distingue :

| Type | Principe |
|---|---|
| **Momentum relatif** (*cross-sectional*) | acheter les meilleurs actifs d'un univers, vendre ou éviter les pires |
| **Momentum absolu** (*time-series*) | acheter un actif si sa propre performance passée est positive, sinon rester en liquidités |

> **En langage de pro :** *relative strength*, *momentum*, *cross-sectional / time-series momentum*, *12-1 momentum*, *dual momentum*, *momentum crash*, *rotation*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **C'est l'un des phénomènes les plus solides de la littérature empirique** : on l'observe sur de nombreux marchés, périodes et classes d'actifs.
- **Il fonde le suivi de tendance professionnel** et une partie des fonds factoriels (voir [Les modèles multifactoriels](/risque-et-portefeuille/multifacteurs)).
- **Il contredit l'hypothèse forte d'efficience** : les rendements passés ne devraient pas prédire les rendements futurs.

## 4. Comment ça marche ⚙️

### Les travaux de référence

- **Levy (1967)** a documenté que les actions à forte performance récente continuaient à bien faire.
- **Jegadeesh et Titman (1993)** ont montré que, sur la bourse américaine (1965-1989), acheter les actions « gagnantes » des 3 à 12 derniers mois et vendre les « perdantes » procurait un rendement d'environ 1 % par mois sur la période de détention suivante [à vérifier à la source].
- **Moskowitz, Ooi et Pedersen (2012)** ont montré une persistance des rendements passés des 1 à 12 derniers mois pour des dizaines de contrats à terme (actions, obligations, devises, matières premières) [à vérifier à la source].
- **Asness, Moskowitz et Pedersen (2013)** ont observé du momentum sur plusieurs classes d'actifs et pays.

### Un exemple de rotation simple

Deux fonds : A a gagné 30 % sur 12 mois, B 10 %. Le rapport A ÷ B passe de 1,00 à 1,18 (1,30 ÷ 1,10). La force relative de A est en hausse.

**Règle de momentum « 12-1 »** : on classe les actifs sur leur performance des 12 derniers mois **en ignorant le dernier mois** (pour éviter l'effet de court terme), on détient les meilleurs et on réévalue chaque mois.

### Le momentum absolu (ou dual)

Gary Antonacci (*Dual Momentum*, 2014) combine : (1) choisir le meilleur de deux actifs (momentum relatif), (2) rester en liquidités si sa performance de 12 mois est inférieure à celle des liquidités (momentum absolu). Les résultats historiques sont séduisants ; ils reposent sur des tests rétrospectifs avec les précautions habituelles (voir [Backtesting et ses pièges](/analyse-technique/backtesting)).

### Pourquoi ça marcherait

- **Sous-réaction à l'information** : les prix intègrent progressivement les bonnes ou mauvaises nouvelles.
- **Comportements** : mimétisme, biais de confirmation, effet de disposition (vendre trop tôt les gagnants) (voir [Mimétisme](/finance-comportementale/mimetisme)).
- **Risque** : la prime pourrait rémunérer un risque, notamment celui des retournements brutaux.

### Le revers : les « krachs du momentum »

Daniel et Moskowitz (2016) ont montré que les stratégies de momentum peuvent subir de lourdes pertes lors des rebonds violents après un marché baissier (par exemple 1932 ou 2009), quand les « perdantes » les plus massacrées rebondissent le plus fort [à vérifier à la source].

### Les coûts

Le momentum implique un rééquilibrage fréquent : les frais, l'écart achat-vente et l'impôt peuvent absorber une partie de la prime, surtout sur les petites capitalisations.

## 5. Exemples réels 🌍

- **Les fonds de suivi de tendance (CTA)** exploitent le momentum de série temporelle sur des centaines de marchés.
- **Les ETF « momentum »** proposent une exposition aux actions de forte performance récente.
- **La rotation sectorielle** : investir dans les secteurs les plus forts du moment (voir [La rotation sectorielle](/marches-et-instruments/rotation-sectorielle)).
- **2009** : le rebond brutal du marché a fait subir de lourdes pertes à de nombreuses stratégies de momentum.

## 6. Passer à la pratique 🛠️

1. **Retiens que c'est un effet statistique modeste**, pas un signal certain.
2. **Utilise-le sur de nombreux actifs**, pour diversifier les erreurs.
3. **Choisis une règle simple** (12-1 mois, rééquilibrage mensuel ou trimestriel) sans l'optimiser.
4. **Prévois les périodes de sous-performance**, parfois longues.
5. **Intègre les frais et l'impôt** dans tes calculs.
6. **Combine-le avec d'autres sources de rendement** (valeur, qualité) plutôt que de t'y limiter.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Acheter ce qui a le plus monté cette semaine** (court terme) : l'effet de 1 mois est plutôt inversé.
- **Croire que le momentum est sans risque.**
- **Ignorer les coûts de rotation.**
- **Optimiser la période de calcul** sur le passé.

## 8. Niveau expert 🎓

- **Momentum d'industrie.** Moskowitz et Grinblatt (1999) ont montré qu'une grande partie du momentum de chaque action vient de son secteur.
- **Le moment de la volatilité.** Barroso et Santa-Clara (2015) ont proposé de réduire l'exposition quand la volatilité du momentum est élevée, ce qui atténue nettement les krachs [à vérifier à la source].
- **Un seul phénomène ?** Momentum d'actions, de séries temporelles et de secteurs sont liés mais non identiques ; leurs corrélations à la valeur sont négatives, d'où l'intérêt d'une combinaison (Asness et coll., 2013).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Les gagnants de 3 à 12 mois tendent à continuer un moment.
- Un effet modeste, avec des retournements brutaux.
- Garde une règle simple, un univers large, des coûts maîtrisés.
- Combine avec d'autres sources de rendement.

## Conclusion 🏁

Le momentum est l'un des rares points de rencontre entre l'analyse technique et la finance académique : les tendances ont tendance à persister un peu. Mais c'est un effet statistique, pas une garantie, et il se paie par des périodes difficiles. Il se gère comme une prime de risque, avec de la diversification et de la patience.

À toi de jouer : classe dix ETF sectoriels sur leur performance des 12 derniers mois (hors dernier mois) et regarde comment le classement aurait évolué trois mois plus tard.

## Sources 📚

- Narasimhan Jegadeesh et Sheridan Titman, « Returns to Buying Winners and Selling Losers », *Journal of Finance*, 1993.
- Tobias Moskowitz, Yao Hua Ooi et Lasse Pedersen, « Time Series Momentum », *Journal of Financial Economics*, 2012.
- Cliff Asness, Tobias Moskowitz et Lasse Pedersen, « Value and Momentum Everywhere », *Journal of Finance*, 2013.
- Kent Daniel et Tobias Moskowitz, « Momentum Crashes », *Journal of Financial Economics*, 2016.
- Gary Antonacci, *Dual Momentum Investing* (2014).
