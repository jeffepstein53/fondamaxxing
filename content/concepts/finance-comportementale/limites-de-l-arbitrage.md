---
titre: "Limites de l'arbitrage"
emoji: "🚧"
anglais: "limits of arbitrage"
sousBranche: psychologie-des-foules
ordre: 8
nature: theorie
niveau: expert
essentiel: false
resume: "Même quand un prix semble faux, les investisseurs rationnels ne peuvent pas toujours le corriger : capital limité, risque que l'écart grandisse, coûts, horizon court. Les erreurs de prix peuvent donc persister, ce qui sauve les comportementalistes de la critique de l'efficience."
prerequis: ["efficience-des-marches", "mimetisme"]
lies: ["efficience-des-marches", "debat-efficience", "homo-economicus", "bulles", "mimetisme", "concours-de-beaute", "levier-et-marge", "vente-a-decouvert", "crise-asiatique-ltcm"]
statut: redige
---

Imagine un marchand de fruits qui voit des pommes vendues 1 € au marché A et 2 € au marché B. Il achète en A, revend en B, et encaisse la différence. En répétant l'opération, il fait monter le prix en A et baisser le prix en B, jusqu'à ce que les prix se rejoignent. C'est **l'arbitrage** : la force qui, selon la théorie classique, corrige les erreurs de prix. Mais si le marchand manque d'argent, si le fruit se gâte, ou si l'écart de prix grandit avant de se réduire, son pouvoir est limité. Ce sont les **limites de l'arbitrage**.

## 1. C'est quoi ? 🧩

L'**arbitrage** consiste à **profiter d'un écart de prix** entre deux actifs équivalents (ou d'un actif mal valorisé) en achetant le moins cher et en vendant le plus cher.

Les **limites de l'arbitrage** sont les obstacles qui **empêchent** les arbitragistes de corriger complètement et rapidement les erreurs de prix. Andrei Shleifer et Robert Vishny les ont formalisées en 1997.

C'est l'un des arguments centraux de la finance comportementale : même si des investisseurs rationnels existent, ils ne peuvent pas toujours **annuler** l'effet des investisseurs irrationnels (voir [Homo economicus](/finance-comportementale/homo-economicus)).

> **En langage de pro :** *limits of arbitrage*, *noise trader risk*, *fundamental risk*, *short-selling constraints*, *funding constraints*, *mispricing*, *convergence trade*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elle explique pourquoi des prix « faux » peuvent durer** : bulles, anomalies, écarts entre actifs similaires.
- **Elle répond à l'argument « si un prix était faux, quelqu'un en profiterait »** de la théorie de l'efficience.
- **Elle avertit l'investisseur** : avoir raison sur la valeur ne suffit pas à gagner de l'argent.

## 4. Comment ça marche ⚙️

### Les obstacles

| Limite | Explication |
|---|---|
| **Risque de bruit (*noise trader risk*)** | les investisseurs irrationnels peuvent pousser l'écart plus loin avant qu'il ne se referme, ce qui oblige l'arbitragiste à encaisser des pertes temporaires (De Long, Shleifer, Summers et Waldmann, 1990) |
| **Risque fondamental** | il n'existe pas de substitut parfait à l'actif surévalué : la couverture est imparfaite |
| **Coûts de transaction et de vente à découvert** | emprunter des titres, payer des frais, risque de rappel du prêt de titres (voir [La vente à découvert](/marches-et-instruments/vente-a-decouvert)) |
| **Contraintes de financement** | l'arbitragiste emprunte, et ses prêteurs peuvent exiger de l'argent justement quand les écarts s'élargissent |
| **Horizon court** | les gérants sont évalués sur quelques trimestres ; un écart qui persiste leur coûte leurs clients |
| **Capital limité** | face à un marché énorme, l'arbitrage a une capacité finie |

### Le cas des « jumeaux » : Royal Dutch et Shell

Royal Dutch Petroleum et Shell Transport étaient deux sociétés cotées dont les bénéfices étaient liés par un accord de partage fixe (environ 60 % et 40 %). En théorie, leurs prix auraient dû garder ce rapport. En pratique, des écarts de plusieurs pourcents, parfois de l'ordre de 10 à 15 %, ont persisté pendant des années [à vérifier à la source : Froot et Dabora, 1999]. C'est un arbitrage « sans risque fondamental », mais avec un risque de bruit et de financement.

### Le cas de Palm et 3Com (2000)

En mars 2000, 3Com a introduit en bourse environ 5 % de sa filiale Palm, et prévoyait de distribuer le reste à ses actionnaires. Pendant quelques semaines, la valeur de la part de 3Com dans Palm dépassait la valeur boursière de 3Com elle-même : le reste de l'entreprise 3Com valait ainsi un prix négatif, ce qui est absurde. Les arbitragistes ne pouvaient pas profiter pleinement de l'écart, en raison de la rareté des actions Palm à emprunter pour les vendre à découvert [à vérifier à la source : Lamont et Thaler, 2003].

### LTCM

Le fonds LTCM faisait des paris d'arbitrage sur la convergence d'écarts de prix. Quand les écarts se sont élargis en 1998 au lieu de se resserrer, ses emprunteurs ont exigé de l'argent et il a dû liquider à perte, alors que l'écart a fini par se refermer après sa disparition (voir [La crise asiatique et LTCM](/histoire-et-cadre/crise-asiatique-ltcm)).

### La phrase attribuée à Keynes

« Le marché peut rester irrationnel plus longtemps que tu ne peux rester solvable. » La paternité de cette formule est discutée [à vérifier à la source], mais l'idée résume bien les limites de l'arbitrage.

## 5. Exemples réels 🌍

- **Les bulles.** La difficulté de vendre à découvert à grande échelle et le risque d'être « trop tôt » ont laissé la bulle internet gonfler pendant des années (voir [Bulles spéculatives](/finance-comportementale/bulles)).
- **Les écarts de cotation entre marchés** pour des actifs identiques, qui subsistent parfois pendant des périodes de stress.
- **Les fonds fermés** qui cotent durablement avec une décote par rapport à la valeur de leurs actifs [à vérifier à la source].

## 6. Passer à la pratique 🛠️

1. **Ne parie pas contre une foule avec de l'argent emprunté.** L'écart peut s'élargir bien plus longtemps que tu ne peux tenir.
2. **Ne conclus pas « ce prix est faux, je vais gagner »** : demande-toi combien de temps tu peux attendre et ce qu'il te coûte.
3. **Garde une marge de sécurité** : liquidités, absence de levier.
4. **Pour un investisseur de long terme**, l'enjeu est de ne pas être forcé de vendre au pire moment, plus que d'avoir raison.
5. **Mesure le coût de ton horizon** : une bonne idée à trois ans peut ruiner si elle t'oblige à passer par une perte de 40 %.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Confondre « avoir raison » et « gagner de l'argent ».**
- **Sous-estimer le risque que l'écart grandisse.**
- **Sous-estimer le coût de l'emprunt de titres et des appels de marge.**
- **Penser que toute anomalie est une occasion facile.**

## 8. Niveau expert 🎓

- **Performance-based arbitrage.** Shleifer et Vishny (1997) montrent que les gérants d'arbitrage, évalués sur leur performance, subissent des retraits de capitaux quand l'écart s'élargit, précisément quand les opportunités sont les meilleures.
- **Compatibilité avec l'efficience.** Les limites de l'arbitrage rendent compatibles l'idée que les prix soient parfois faux et le fait que battre le marché reste très difficile : une anomalie n'est pas forcément exploitable.
- **Les débats empiriques.** Mesurer les limites de l'arbitrage et leur lien avec les anomalies est un champ actif de recherche (Gromb et Vayanos, 2010).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Un prix « faux » peut le rester longtemps.
- Avoir raison ne suffit pas, il faut pouvoir tenir.
- Pas d'argent emprunté pour parier contre la foule.
- Une anomalie observée n'est pas une occasion garantie.

## Conclusion 🏁

Les limites de l'arbitrage réconcilient deux faits qui semblent contradictoires : les marchés peuvent être déraisonnables, et il est pourtant très difficile de les battre. Pour l'investisseur, c'est un conseil d'humilité : le marché n'a pas à te donner raison dans le délai qui t'arrange.

À toi de jouer : pense à une conviction de marché que tu as eue (« ce prix est trop élevé »). Combien de temps aurais-tu pu tenir si le prix avait encore monté de 50 % ?

## Sources 📚

- Andrei Shleifer et Robert Vishny, « The Limits of Arbitrage », *Journal of Finance*, 1997.
- Bradford De Long, Andrei Shleifer, Lawrence Summers et Robert Waldmann, « Noise Trader Risk in Financial Markets », *Journal of Political Economy*, 1990.
- Kenneth Froot et Emil Dabora, « How Are Stock Prices Affected by the Location of Trade? », *Journal of Financial Economics*, 1999.
- Owen Lamont et Richard Thaler, « Can the Market Add and Subtract? Mispricing in Tech Stock Carve-Outs », *Journal of Political Economy*, 2003.
- Denis Gromb et Dimitri Vayanos, « Limits of Arbitrage », *Annual Review of Financial Economics*, 2010.
