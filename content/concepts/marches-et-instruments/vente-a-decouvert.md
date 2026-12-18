---
titre: "La vente à découvert"
emoji: "📉"
anglais: "short selling"
sousBranche: flux-et-intermarches
ordre: 2
nature: methode
niveau: intermediaire
essentiel: false
resume: "Vendre un titre qu'on ne possède pas, après l'avoir emprunté, pour le racheter plus tard moins cher : une façon de parier sur la baisse, utile aux marchés mais risquée."
prerequis: ["action", "levier-et-marge"]
lies: ["short-squeeze", "hedge-funds-private-equity", "efficience-des-marches", "limites-de-l-arbitrage", "couverture", "cfd"]
statut: redige
---

Imagine que ton voisin te prête son vélo, qui vaut 100 € aujourd'hui. Tu le vends immédiatement 100 €. Un mois plus tard, le même modèle ne vaut plus que 80 € : tu en rachètes un, tu le rends à ton voisin, et tu gardes 20 € de bénéfice. Mais si le prix était monté à 150 €, tu aurais dû payer 150 € pour rendre le vélo, et perdu 50 €. C'est le principe de la **vente à découvert**.

## 1. C'est quoi ? 🧩

La **vente à découvert**, c'est **vendre un titre qu'on ne possède pas**, après l'avoir **emprunté**, dans l'espoir de le **racheter plus tard à un prix plus bas** pour le rendre au prêteur.

- **Si le prix baisse**, le vendeur gagne la différence.
- **Si le prix monte**, il perd la différence, et la perte n'a **pas de limite théorique**, puisque le prix peut monter indéfiniment.

Le vendeur paie aussi des **frais d'emprunt** au prêteur, et lui reverse les dividendes versés pendant la durée de l'emprunt.

> **En langage de pro :** *short selling*, *going short*, *securities lending* (prêt de titres), *borrow fee*, *short interest*, *naked short* (vente à découvert sans emprunt préalable).

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elle permet d'exprimer une opinion négative** sur une entreprise, ce qui aide les prix à refléter toutes les informations (voir [L'efficience des marchés](/marches-et-instruments/efficience-des-marches)).
- **Elle sert à se couvrir** : un gérant peut vendre à découvert un indice ou une action pour réduire son exposition (voir [Couverture](/marches-et-instruments/couverture)).
- **Elle a révélé de grandes fraudes** : des vendeurs à découvert ont été parmi les premiers à dénoncer des comptes truqués.
- **Elle est souvent accusée d'aggraver les baisses**, ce qui conduit à des interdictions temporaires en période de crise.

## 4. Comment ça marche ⚙️

### Le mécanisme pas à pas

1. Le vendeur **emprunte** des actions auprès d'un prêteur (souvent un fonds ou un assureur, via un courtier).
2. Il les **vend** sur le marché à 100 €.
3. Plus tard, il les **rachète** au prix du moment.
4. Il les **rend** au prêteur et paie les frais d'emprunt.

| Prix de rachat | Résultat (hors frais) |
|---|---|
| 80 € | + 20 € |
| 100 € | 0 € |
| 150 € | − 50 € |

Avec des frais d'emprunt de 2 % par an, garder la position six mois coûte environ 1 € par action.

### Les risques spécifiques

- **Les pertes illimitées.**
- **Le rachat forcé** : si le prêteur rappelle ses titres, ou si le courtier exige plus de garanties, le vendeur doit racheter, parfois au pire moment.
- **Le short squeeze** : une hausse rapide force de nombreux vendeurs à racheter en même temps, ce qui accélère encore la hausse (voir [Short squeeze](/marches-et-instruments/short-squeeze)).
- **Les limites de l'arbitrage** : même si l'on a raison sur le long terme, une hausse intermédiaire peut obliger à fermer la position à perte (voir [Les limites de l'arbitrage](/finance-comportementale/limites-de-l-arbitrage)).

### La réglementation

- **Dans l'Union européenne**, un règlement de 2012 impose de déclarer au régulateur les positions courtes importantes et de publier les plus grosses, interdit les ventes à découvert « à nu » d'actions et de dette souveraine, et permet aux régulateurs de suspendre temporairement les ventes à découvert en cas de crise.

## 5. Exemples réels 🌍

- **Enron (2001).** Le gérant de fonds James Chanos avait vendu à découvert l'action Enron en mettant en doute ses comptes, avant que la fraude ne soit révélée.
- **Wirecard (2020).** Des vendeurs à découvert et des journalistes ont mis en doute pendant des années les comptes de cette société allemande de paiement, qui a fini par reconnaître qu'1,9 milliard d'euros de trésorerie n'existaient probablement pas. Le régulateur allemand avait pourtant, en 2019, interdit temporairement les ventes à découvert sur son action.
- **Les interdictions de crise.** En 2008, puis en mars 2020, plusieurs régulateurs européens, dont l'AMF, ont interdit temporairement les nouvelles ventes à découvert sur certaines actions.

## 6. Passer à la pratique 🛠️

1. **Pour un particulier**, la vente à découvert directe est rarement accessible et très risquée.
2. **Si tu veux te protéger contre une baisse**, préfère des outils à perte limitée, comme l'achat d'une option de vente (voir [Les options](/marches-et-instruments/options)).
3. **Suis la part d'actions vendues à découvert** sur une entreprise : un niveau élevé signale un pessimisme important, mais aussi un risque de short squeeze.

*Contenu éducatif, pas un conseil en investissement. La vente à découvert expose à des pertes potentiellement illimitées.*

## 7. Les erreurs classiques ⚠️

- **Oublier que la perte est théoriquement illimitée.**
- **Négliger les frais d'emprunt et les dividendes à reverser.**
- **Avoir raison trop tôt** : « le marché peut rester irrationnel plus longtemps que vous ne pouvez rester solvable », dit une formule souvent attribuée à Keynes.

## 8. Niveau expert 🎓

- **Le rôle informationnel.** De nombreuses études montrent que les restrictions de vente à découvert réduisent la liquidité et ralentissent l'intégration des mauvaises nouvelles dans les prix, sans empêcher les baisses. Les effets positifs des interdictions de 2008 sur la stabilité restent discutés.
- **Le prêt de titres.** Les grands investisseurs à long terme prêtent leurs titres contre rémunération, ce qui améliore leur rendement. Les frais d'emprunt montent fortement quand beaucoup d'investisseurs veulent vendre une même action : le titre devient « difficile à emprunter ».

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Vendre à découvert = emprunter, vendre, racheter plus tard, rendre.
- Gain si le prix baisse ; perte potentiellement illimitée s'il monte.
- Frais d'emprunt, dividendes à reverser, risque de rachat forcé.
- Utile aux marchés, mais risqué et encadré.

## Conclusion 🏁

La vente à découvert est l'outil des sceptiques : elle permet aux mauvaises nouvelles d'entrer dans les prix et a parfois démasqué de grandes fraudes. Mais elle est aussi l'une des positions les plus dangereuses de la finance. La comprendre, c'est comprendre l'autre moitié du marché.

À toi de jouer : cherche sur le site de l'AMF la liste des positions courtes nettes importantes publiées sur des actions françaises.

## Sources 📚

- Règlement (UE) n° 236/2012 sur la vente à découvert et certains aspects des CDS.
- Autorité des marchés financiers : publications des positions courtes nettes.
- A. Beber et M. Pagano, « Short-Selling Bans Around the World: Evidence from the 2007-09 Crisis », *Journal of Finance*, 2013.
- Dan McCrum, *Money Men* (2022), sur l'affaire Wirecard.
