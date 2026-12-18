---
titre: "Contango et déport (backwardation)"
emoji: "📐"
anglais: "contango and backwardation"
sousBranche: bases
ordre: 3
nature: concept
niveau: intermediaire
essentiel: true
resume: "Sur une matière première, le prix à terme peut être au-dessus (contango) ou au-dessous (backwardation) du prix comptant. Cette forme de courbe indique l'état des stocks et détermine le rendement de roulement : le piège ou le bonus caché de tout placement fondé sur des contrats à terme."
prerequis: ["futures", "formation-des-prix"]
lies: ["spot-et-futures", "stocks", "pieges-etf-matieres-premieres", "petrole", "gaz", "futures", "couverture", "cycle-des-stocks", "super-cycles", "levier-et-marge", "etf"]
statut: redige
---

Imagine un marchand de blé. Aujourd'hui, un sac coûte 10 €. Si tu veux qu'il te le garde un an dans son entrepôt et te le livre plus tard, il te demandera plus cher : il devra payer le stockage, immobiliser son argent et prendre un risque. Ton prix « à livraison dans un an » sera donc plus élevé, disons 10,80 €. C'est la situation **normale**. Mais imagine qu'une mauvaise récolte vide les entrepôts : les clients veulent du blé **tout de suite**, quitte à payer 14 €, alors que la livraison dans un an reste à 11 €. La forme de la courbe des prix s'inverse. Ces deux situations ont un nom : **contango** et **backwardation**.

## 1. C'est quoi ? 🧩

Un marché de matières premières cote plusieurs **échéances** à la fois : un contrat pour livraison le mois prochain, dans trois mois, dans un an… (voir [Contrats à terme (futures)](/marches-et-instruments/futures)). Si l'on relie ces prix, on obtient la **courbe à terme** (*forward curve* ou *futures curve*).

| Forme de la courbe | Nom | Ce que ça veut dire |
|---|---|---|
| **Les échéances lointaines sont plus chères** que le prix immédiat | **Contango** | stocks plutôt abondants, coût de portage payé par le marché |
| **Les échéances lointaines sont moins chères** que le prix immédiat | **Backwardation** (*déport* en français) | stocks bas, urgence à avoir la marchandise tout de suite |
| Prix quasi identiques | Courbe plate | équilibre |

> **En langage de pro :** *contango*, *backwardation*, *forward curve*, *front month*, *calendar spread*, *roll yield*, *cost of carry*, *convenience yield*, *term structure*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **C'est la jauge de tension du marché physique** : une backwardation signale que la marchandise manque ici et maintenant.
- **C'est le rendement caché des fonds adossés à des contrats à terme** : le contango ronge la performance, la backwardation la gonfle (voir [Pièges des ETF de matières premières](/matieres-premieres/pieges-etf-matieres-premieres)).
- **Cela explique des écarts surprenants** entre « le prix du pétrole a monté » et « mon placement sur le pétrole a perdu ».
- **Cela guide les producteurs et les consommateurs** : stocker ou vendre tout de suite, couvrir à quelle échéance.

## 4. Comment ça marche ⚙️

### Le coût de portage : la logique du contango

Acheter la marchandise aujourd'hui et la garder jusqu'à l'échéance coûte :

- **le financement** : l'argent immobilisé aurait pu rapporter l'intérêt (taux *r*) ;
- **le stockage** : entrepôt, assurance, transport (coût *u*) ;
- et rapporte parfois un **rendement de convenance** (*convenience yield*, *y*) : l'avantage de détenir physiquement la marchandise, par exemple pour ne pas arrêter une usine faute de stock.

Le prix à terme « d'équilibre » est alors, en simplifiant (une année, taux simples) :

> **F = S × (1 + r + u − y)**

où *S* est le prix comptant et *F* le prix à terme.

**Exemple (chiffres pédagogiques).** Un baril vaut 80 $ au comptant. Taux d'intérêt de 5 % par an, stockage de 3 % par an.

- **Stocks abondants** (rendement de convenance nul) : F = 80 × (1 + 0,05 + 0,03) = **86,40 $** → contango de **+8 %** sur un an.
- **Stocks très bas** (rendement de convenance de 12 %) : F = 80 × (1 + 0,05 + 0,03 − 0,12) = **76,80 $** → backwardation de **−4 %**.

Le même marché, avec les mêmes taux et les mêmes coûts, change de forme selon l'état des stocks (voir [Les stocks](/matieres-premieres/stocks)). Il y a une limite : en contango, le prix à terme ne peut pas dépasser durablement le prix comptant plus tous les coûts de portage, sinon des opérateurs achètent au comptant, stockent et vendent à terme pour empocher la différence (**arbitrage de stockage**). Quand les capacités de stockage sont saturées, ce garde-fou saute et le contango peut devenir extrême.

### Le rendement de roulement (*roll yield*)

Un contrat à terme a une date d'échéance. Un fonds qui veut rester exposé à une matière première doit, chaque mois, **vendre le contrat qui expire et acheter le suivant** : c'est le **roulement** (*roll*).

- **En contango**, le contrat suivant est plus cher : on vend bas, on rachète plus haut. À prix comptant inchangé, on perd à chaque roulement.
- **En backwardation**, le contrat suivant est moins cher : on vend haut, on rachète plus bas. À prix comptant inchangé, on gagne.

**Un calcul simple.** Suppose un contango de 1 % par mois et un prix comptant qui ne bouge pas. Chaque mois, ton capital achète 1 % de contrats en moins :

> sur un an : (1 ÷ 1,01)¹² − 1 ≈ **−11,3 %**.

Et en backwardation de 1 % par mois : (1 ÷ 0,99)¹² − 1 ≈ **+12,8 %**. Dans les deux cas, **sans que le prix comptant n'ait bougé d'un centime**.

La performance totale d'un placement sur futures se décompose donc ainsi :

> **rendement total ≈ variation du prix comptant + rendement de roulement + intérêt sur le collatéral**

### Lire l'ampleur de la pente

Pour comparer des courbes, on **annualise** l'écart entre deux échéances. Si le contrat du mois prochain cote 78 $ et celui du mois suivant 79 $ (30 jours d'écart), l'écart est de 1,28 %, soit environ **16,8 % annualisé** : un contango marqué. Le même écart de 1 $ sur deux échéances éloignées d'un an serait en revanche anodin.

### Quand le contango devient extrême : avril 2020

Au printemps 2020, la demande de pétrole s'est effondrée avec la pandémie alors que la production continuait. Les stocks ont gonflé, les capacités de stockage (notamment à Cushing, en Oklahoma, point de livraison du WTI) approchaient de la saturation. L'écart entre les échéances rapprochées s'est creusé de façon spectaculaire, et le **contrat WTI de mai est tombé à environ −37 $ le baril le 20 avril 2020** : des détenteurs de contrats prêts à expirer préféraient payer pour s'en défaire plutôt que de devoir prendre livraison sans pouvoir stocker [à vérifier à la source].

### Quand la backwardation est extrême : 2022

Après l'invasion de l'Ukraine, la peur de pénurie a tiré le prix du pétrole et du gaz immédiats bien au-dessus des échéances lointaines : une backwardation profonde, qui a dopé le rendement de roulement des placements long-seulement sur ces marchés pendant la période [à vérifier à la source].

### Les marchés qui tendent vers l'un ou l'autre

- **Métaux précieux** : contango quasi permanent (stocks énormes, or et argent faciles à stocker) ; l'écart reflète surtout le taux d'intérêt.
- **Pétrole** : alterne selon le cycle de stocks.
- **Gaz naturel** : contango fréquent, forte saisonnalité (la demande de chauffage hivernale).
- **Agricoles** : saisonnalité liée aux récoltes ; courbe en dents de scie.
- **Électricité** : ne se stocke pas ; la courbe suit surtout les saisons et les attentes.

## 5. Exemples réels 🌍

- **Fonds pétroliers de 2009 à 2015** : lors de la période de contango marqué après la crise, certains fonds adossés au contrat à terme rapproché ont enregistré des performances très inférieures à celles du prix du baril [à vérifier à la source].
- **Gaz naturel américain** : des fonds à exposition longue sur les contrats rapprochés ont subi pendant des années des pertes liées au roulement en contango [à vérifier à la source].
- **Or** : le contango est stable et faible ; la différence entre prix comptant et prix à terme reflète le taux d'intérêt, ce qui rend le roulement peu pénalisant.

## 6. Passer à la pratique 🛠️

1. **Avant de choisir un produit coté sur matière première**, trouve s'il est adossé à du physique ou à des contrats à terme (voir [Pièges des ETF de matières premières](/matieres-premieres/pieges-etf-matieres-premieres)).
2. **Regarde la courbe à terme** (sites des bourses, fournisseurs de données) : compare l'échéance rapprochée et celle à 12 mois.
3. **Annualise l'écart** entre les deux premières échéances pour estimer l'effet du roulement.
4. **Rapproche la pente des stocks** : contango + stocks en hausse = marché bien approvisionné ; backwardation + stocks en baisse = tension.
5. **Ne confonds pas hausse du prix et gain de ton placement** : calcule les deux.
6. **Compare l'indice à la version « total return »** ou aux indices de référence qui roulent sur plusieurs échéances.

*Contenu éducatif, pas un conseil en investissement personnalisé. Les chiffres de calcul de la section 4 sont pédagogiques.*

## 7. Les erreurs classiques ⚠️

- **Croire que le prix d'un fonds sur contrats à terme suit le prix « comptant »** de la marchandise.
- **Penser que le contango est « mauvais » et la backwardation « bonne »** en général : ce sont des états de marché, avec des coûts ou gains pour ceux qui roulent.
- **Confondre « contango » et « hausse »** : la forme de la courbe n'est pas une prédiction de prix.
- **Ignorer le stockage** : sans lui, le raisonnement de portage ne tient plus.
- **Oublier l'intérêt sur le collatéral** dans le calcul du rendement total.

## 8. Niveau expert 🎓

- **« Normal backwardation » de Keynes.** L'économiste John Maynard Keynes (et John Hicks) a avancé que les producteurs, désireux de se couvrir, vendent à terme à un prix inférieur à l'espérance du prix futur, offrant une **prime de risque** aux spéculateurs acheteurs. Le terme « normal backwardation » désigne cette idée (prix à terme < prix futur espéré), qui diffère de la « backwardation » au sens de la pente de la courbe. Les tests empiriques donnent des résultats nuancés selon les marchés et les périodes.
- **Théorie du stockage.** Les modèles de Working, Kaldor et Brennan relient la pente de la courbe au niveau de stocks : quand les stocks sont élevés, l'écart de prix reflète le coût de portage ; quand ils sont bas, le rendement de convenance domine et peut renverser la pente.
- **Rendement de roulement et facteurs.** Des travaux (par exemple Gorton, Hayashi et Rouwenhorst) montrent que le signal de la pente de la courbe, et donc le rendement de roulement attendu, est lié aux stocks et aux rendements futurs ; des stratégies « carry » en tirent parti, avec un risque de retournement brutal [à vérifier à la source].

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Courbe vers le haut : le roulement coûte. Courbe vers le bas : il rapporte.
- La pente est un thermomètre des stocks.
- Rendement total = prix comptant + roulement + intérêt.
- Compare toujours ton placement au prix comptant avant de te réjouir ou de t'alarmer.

## Conclusion 🏁

Le contango et la backwardation sont la grammaire cachée des marchés de matières premières. Ils racontent l'état des stocks, expliquent pourquoi un fonds peut perdre quand la marchandise monte et révèlent les tensions du physique avant qu'elles ne se voient ailleurs. Une fois compris, ils transforment un « mystère » en un calcul.

À toi de jouer : relève les prix des cinq premières échéances du pétrole (Brent ou WTI) et calcule l'écart annualisé entre les deux premières. Le marché est-il en contango ou en backwardation, et que dit-il des stocks ?

## Sources 📚

- John Hull, *Options, Futures and Other Derivatives* (chapitres sur les prix à terme et le coût de portage).
- Hélyette Geman, *Commodities and Commodity Derivatives* (2005).
- Gary Gorton et K. Geert Rouwenhorst, « Facts and Fantasies about Commodity Futures », *Financial Analysts Journal*, 2006.
- CME Group et ICE : données sur les courbes à terme ; U.S. Energy Information Administration : épisode d'avril 2020.
- Hendrik Houthakker et Holbrook Working : travaux historiques sur la théorie du stockage.
