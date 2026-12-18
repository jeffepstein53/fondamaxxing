---
titre: "Risque pays et risque souverain"
emoji: "🏳️"
anglais: "country risk and sovereign risk"
sousBranche: risque-et-marches
ordre: 2
nature: indicateur
niveau: intermediaire
essentiel: true
resume: "La probabilité de perdre de l'argent parce que des événements propres à un pays (défaut de l'État, crise de change, contrôle des capitaux, expropriation, instabilité politique) affectent un investissement. Notes, spreads et CDS le mesurent, avec leurs limites."
prerequis: ["geographie-et-ressources"]
lies: ["dette-emergents", "choc-geopolitique-et-prix", "notation", "spread-de-credit", "taux-de-change", "fmi-banque-mondiale", "elections-et-marches", "autres-risques", "prime-de-risque-geopolitique", "indices-de-risque"]
statut: redige
---

Imagine que tu prêtes de l'argent à un ami qui part s'installer dans un pays inconnu. Au-delà de sa propre fiabilité, tu t'inquiètes : la monnaie va-t-elle s'effondrer ? Le gouvernement peut-il bloquer les virements ? Une révolution peut-elle changer les règles ? Ce risque lié au **pays** lui-même, en plus du risque propre à l'emprunteur, c'est le **risque pays**.

## 1. C'est quoi ? 🧩

- Le **risque pays** est le risque de pertes liées à **la situation économique, politique, juridique ou financière d'un pays**, au-delà de celle de l'entreprise ou du projet concernés.
- Le **risque souverain** est le **risque que l'État lui-même ne rembourse pas** (en tout ou partie) sa dette ou en retarde le paiement.

Composantes du risque pays :

| Composante | Exemples |
|---|---|
| **Souverain** | défaut ou restructuration de la dette de l'État |
| **De change et de transfert** | dévaluation, contrôles des capitaux, impossibilité de convertir ou de rapatrier |
| **Politique** | instabilité, coup d'État, guerre, élections à issue incertaine |
| **Juridique et réglementaire** | changement brutal de règles, expropriation, nationalisation, arbitraire judiciaire |
| **Économique** | inflation, récession, dépendance à une matière première |
| **Bancaire** | crise du système bancaire |
| **Sanctions** | exclusion de marchés ou de systèmes de paiement (voir [Sanctions économiques](/geopolitique/sanctions)) |

> **En langage de pro :** *country risk*, *sovereign risk*, *transfer and convertibility risk*, *expropriation*, *sudden stop*, *original sin*, *restructuring*, *haircut*, *CDS spread*, *EMBI spread*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Il explique les écarts de taux entre pays** (voir [Spread de crédit](/monnaie-et-taux/spread-de-credit)).
- **Il touche les obligations d'État, les actions locales, les entreprises exposées et les devises.**
- **Les défauts d'États sont rares, mais récurrents** : Reinhart et Rogoff (*This Time Is Different*, 2009) en recensent des centaines depuis le XIXᵉ siècle.
- **Un défaut ne signifie pas toujours une perte totale** : les restructurations imposent des décotes variables aux créanciers.

## 4. Comment ça marche ⚙️

### Comment on le mesure

| Outil | Principe | Limites |
|---|---|---|
| **Notations** (S&P, Moody's, Fitch) | échelle de AAA à D, avec distinction « catégorie investissement » et « spéculative » (voir [La notation](/marches-et-instruments/notation)) | lentes à réagir, conflits d'intérêts possibles |
| **Écart de rendement** (*spread*) entre une obligation du pays et une référence sûre (bons du Trésor américain, Bund) | reflète la prime de risque exigée | dépend aussi de la liquidité et de l'appétit pour le risque |
| **CDS souverain** | prix d'une assurance contre le défaut | marché parfois étroit |
| **Indices de risque pays** (PRS, OCDE, Coface, EMBI) | agrégats de critères économiques et politiques | partiellement subjectifs |
| **Indicateurs économiques** | dette/PIB, déficit, réserves de change, dette extérieure, solde courant | n'expliquent pas tout |

### Un calcul d'ordre de grandeur

Un CDS à cinq ans qui cote 300 points de base (3 % par an), avec un taux de recouvrement supposé de 40 %, implique une probabilité annuelle de défaut d'environ **5 %** (3 % ÷ 0,60).

| Spread de CDS | Probabilité de défaut implicite (recouvrement 40 %) |
|---|---|
| 100 points de base | environ 1,7 % par an |
| 300 points de base | environ 5 % |
| 1 000 points de base | environ 17 % |

Pour une obligation qui rapporte 500 points de base au-dessus d'une référence sûre : si la probabilité de défaut est de 5 % par an et la perte en cas de défaut de 60 %, la perte attendue est de 5 % × 60 % = **3 %** par an. La prime nette du risque attendu est d'environ **2 %** : c'est ce qui rémunère l'incertitude. Ces calculs sont des **approximations**.

### Les facteurs d'alerte

- **Dette élevée** et en hausse, notamment en devises étrangères.
- **Faibles réserves de change** par rapport aux besoins de financement externes.
- **Déficit courant important** financé par des capitaux volatils.
- **Inflation élevée** et perte de confiance dans la monnaie.
- **Instabilité politique** ou conflits.
- **Dépendance à une seule matière première.**
- **Resserrement des conditions financières mondiales** : hausse des taux américains, dollar fort (voir [Dette des pays émergents](/geopolitique/dette-emergents)).

### Le « péché originel »

Barry Eichengreen et Ricardo Hausmann ont décrit comme **péché originel** l'incapacité de nombreux pays émergents à emprunter à l'étranger dans leur propre monnaie : ils s'endettent en dollars ou en euros, ce qui les expose aux variations du taux de change.

### Les épisodes

| Pays | Événement |
|---|---|
| **Russie 1998** | défaut sur la dette intérieure, dévaluation du rouble, retombées sur LTCM (voir [La crise asiatique et LTCM](/histoire-et-cadre/crise-asiatique-ltcm)) |
| **Argentine 2001** | défaut sur environ 95 milliards de dollars de dette, l'un des plus importants de l'époque [à vérifier à la source] ; plusieurs restructurations ensuite |
| **Grèce 2010-2012** | restructuration de la dette privée avec une décote importante (de l'ordre de plus de la moitié en valeur nominale), aides européennes et du FMI [à vérifier à la source] (voir [Crises et construction de l'Europe](/geopolitique/crises-europeennes)) |
| **Sri Lanka 2022** | défaut sur la dette extérieure après une crise des paiements |
| **Taper tantrum 2013** | l'annonce d'un ralentissement des achats d'actifs de la Réserve fédérale a provoqué de fortes baisses de devises et d'obligations de plusieurs pays émergents (Inde, Brésil, Turquie, Indonésie…) [à vérifier à la source] |

### Pays développés : un risque différent

Un pays qui émet dans sa propre monnaie, avec une banque centrale crédible, peut en principe financer sa dette en créant de la monnaie ; son risque se manifeste plutôt par l'inflation, la baisse de la devise ou la perte de confiance. Un pays qui renonce à sa monnaie (membre de la zone euro) perd cette marge, d'où les tensions de 2010-2012.

## 5. Exemples réels 🌍

- **Les obligations d'entreprises** d'un pays risqué ont presque toujours un rendement supérieur à celui de l'État, car le risque souverain constitue un plafond informel.
- **Les investisseurs étrangers** sont les premiers à partir en cas de crise (*sudden stop*), ce qui accélère la chute de la devise.
- **Les contrôles de capitaux** ont été utilisés à de nombreuses reprises (Argentine, Chypre en 2013, Russie en 2022) [à vérifier à la source].

## 6. Passer à la pratique 🛠️

1. **Évalue le risque d'un pays avec plusieurs indicateurs** : notation, spread, CDS, dette, réserves.
2. **Distingue dette locale et dette en devise étrangère.**
3. **Diversifie** : n'aie pas plus d'une petite part de ton portefeuille dans des pays à risque élevé.
4. **Pour les fonds émergents**, regarde les pondérations par pays et la composition (devises fortes ou locales).
5. **Surveille le contexte mondial** : le dollar et les taux américains pèsent sur les émergents.
6. **Pense à la liquidité** : en crise, vendre est plus difficile et plus coûteux (voir [Autres risques](/risque-et-portefeuille/autres-risques)).

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Croire que la notation prévoit les défauts.**
- **Chasser le rendement élevé** sans évaluer le risque.
- **Confondre pays développé et risque nul.**
- **Ignorer la devise** : une obligation à fort rendement peut perdre à cause de la monnaie.
- **Généraliser** : « les émergents » est un groupe très hétérogène.

## 8. Niveau expert 🎓

- **Soutenabilité de la dette.** Elle dépend de l'écart entre le taux d'intérêt et la croissance, du solde primaire et de la confiance ; un pays peut devenir soudainement insoutenable si les marchés perdent confiance (équilibres multiples).
- **Restructurations.** Les clauses d'action collective et les accords avec le Club de Paris et les créanciers privés encadrent les restructurations ; la participation croissante de la Chine comme créancier complique la coordination (voir [Dette des pays émergents](/geopolitique/dette-emergents)).
- **Risque pays et prix des actifs.** La prime de risque pays peut être incorporée dans le coût du capital (méthode de Damodaran) pour évaluer des entreprises ou projets dans des pays risqués.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Risque pays = souverain + change + politique + juridique + économique.
- Notes, spreads et CDS mesurent le risque, avec leurs limites.
- Un rendement élevé rémunère un risque réel.
- Diversifie, et surveille le dollar et les taux américains.

## Conclusion 🏁

Investir à l'étranger, c'est accepter des risques que l'on ne voit pas dans le bilan d'une entreprise. Le risque pays n'est pas une raison d'éviter ces marchés, mais un cadre pour s'y exposer en connaissance de cause : mesurer, diversifier, ne pas confondre rendement et rémunération du risque.

À toi de jouer : choisis un pays émergent et trouve sa notation, le spread de sa dette et ses réserves de change. Ces trois indicateurs te racontent-ils la même histoire ?

## Sources 📚

- Carmen Reinhart et Kenneth Rogoff, *This Time Is Different* (2009).
- Barry Eichengreen et Ricardo Hausmann, *Other People's Money* (2005).
- Aswath Damodaran : données sur les primes de risque pays (mises à jour annuelles).
- FMI : *Global Financial Stability Report* ; Banque mondiale : International Debt Statistics.
