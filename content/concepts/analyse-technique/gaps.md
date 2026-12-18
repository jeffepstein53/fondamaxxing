---
titre: "Gaps"
emoji: "🕳️"
anglais: "price gaps"
sousBranche: figures-chartistes
ordre: 4
nature: concept
niveau: intermediaire
essentiel: false
resume: "Un gap est un saut de prix entre deux séances : la nouvelle ouvre loin de la clôture précédente. Il traduit un afflux d'ordres sur une nouvelle information. Certains gaps sont comblés, d'autres marquent le début d'un mouvement ; tous sont un risque pour un stop."
prerequis: ["types-de-graphiques", "supports-resistances"]
lies: ["types-de-graphiques", "stop-loss", "atr", "volume", "supports-resistances", "fausses-cassures", "trading-des-annonces", "unites-de-temps"]
statut: redige
---

Imagine un escalier où il manque une marche : tu passes de la marche 10 directement à la marche 12. Sur un graphique de prix, ce « saut » s'appelle un **gap**. Le marché n'a pas échangé aux prix intermédiaires : il est passé directement d'un niveau à un autre, généralement parce que quelque chose est arrivé pendant qu'il était fermé.

## 1. C'est quoi ? 🧩

Un **gap** est **un écart de prix entre la clôture d'une période et l'ouverture de la suivante** (ou entre le plus haut de l'une et le plus bas de l'autre) : aucune transaction n'a eu lieu dans cet intervalle.

- **Gap haussier** : ouverture au-dessus de la clôture précédente.
- **Gap baissier** : ouverture en dessous.

Ils surviennent surtout :

- **entre deux séances** (nuit, week-end) : publication de résultats, décision de banque centrale, événement géopolitique ;
- **sur des marchés peu liquides** ou aux heures creuses ;
- **à l'ouverture** des marchés américains pour les produits suivis la nuit.

> **En langage de pro :** *gap up / gap down*, *breakaway gap*, *runaway (continuation) gap*, *exhaustion gap*, *island reversal*, *gap fill*, *opening gap*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Ils contournent les stops** : un stop placé à 95 ne protège pas si le titre ouvre à 85 (voir [Le stop-loss](/risque-et-portefeuille/stop-loss)).
- **Ils signalent un déséquilibre fort** entre acheteurs et vendeurs.
- **Ils fournissent des niveaux** (le haut ou le bas du gap) qui servent de supports ou résistances.

## 4. Comment ça marche ⚙️

### Quatre types classiques

| Type | Où | Lecture usuelle |
|---|---|---|
| **Gap ordinaire** | dans un range ou une zone calme | souvent comblé rapidement |
| **Gap de cassure** (*breakaway*) | à la sortie d'une consolidation | début possible d'un mouvement |
| **Gap de poursuite** (*runaway*) | en milieu de tendance | accélération, élan |
| **Gap d'épuisement** (*exhaustion*) | à la fin d'un mouvement long | dernier élan avant un retournement |

Un **island reversal** est un gap à la hausse suivi, après quelques séances, d'un gap à la baisse qui isole un « îlot » de bougies : figure de retournement connue.

### Un exemple chiffré

Un titre clôture à 100. Une annonce de résultats décevants intervient pendant la nuit. Il ouvre à 90 : **gap baissier de 10 %**.

- Un acheteur avec un stop à 96 est sorti **à environ 90** (le premier prix disponible), pas à 96 : perte de 10 au lieu de 4 par action, soit **2,5 fois** la perte prévue.
- Avec 100 actions, la perte réelle est de 1 000 € au lieu des 400 € prévus.

### « Un gap est toujours comblé » : vrai ou faux ?

C'est un adage répandu, mais il est **exagéré** :

- Beaucoup de gaps ordinaires sont comblés assez vite.
- Les gaps de cassure ou de poursuite, portés par une vraie information, ne sont souvent comblés qu'après des semaines ou des années, voire jamais.
- Les statistiques de praticiens varient selon la définition du « comblement » et du marché [à vérifier à la source].

Lecture prudente : le comblement est une **possibilité**, pas une règle.

### Comment on les trade

- **Combler le gap** : parier que le prix revient à la clôture précédente, avec un stop au-delà du gap (stratégie de retour à la moyenne, risquée si le gap vient d'une vraie information).
- **Suivre le gap** : entrer dans la direction du gap si le prix tient les premières minutes et reste au-dessus (ou en dessous) de son niveau d'ouverture.
- **Utiliser le gap comme niveau** : son bord devient un support ou une résistance.

### Les gaps à gérer comme un risque

- **Avant les résultats** d'une entreprise, avant un week-end sur le Forex, avant une réunion de banque centrale.
- **Sur les marchés peu liquides.**
- **Avec des produits à levier** : un gap peut dépasser la marge et laisser un solde négatif (voir [Levier et appels de marge](/risque-et-portefeuille/levier-et-marge)).

## 5. Exemples réels 🌍

- **Les résultats trimestriels.** Sur les actions individuelles, des gaps de 5 à 20 % sont courants après les publications ; certaines valeurs de croissance peuvent varier de plus de 20 % [à vérifier à la source].
- **Le franc suisse, 15 janvier 2015.** L'abandon du taux plancher a provoqué un gap de plusieurs dizaines de pourcents en quelques minutes (voir [Les cygnes noirs](/risque-et-portefeuille/cygnes-noirs)).
- **Les indices américains** ouvrent souvent avec un petit gap lié aux contrats à terme négociés pendant la nuit.

## 6. Passer à la pratique 🛠️

1. **Anticipe les événements à gap** : calendrier des résultats et des annonces (voir [Trader autour des annonces économiques](/analyse-technique/trading-des-annonces)).
2. **Réduis ta taille avant l'événement** ou renonce à garder la position.
3. **Utilise des produits à risque limité** (options) si tu veux garder une exposition à un événement.
4. **Mesure la taille du gap par rapport à l'ATR** (voir [L'ATR](/analyse-technique/atr)).
5. **Note les niveaux de gap** comme supports ou résistances.
6. **Ne compte pas sur ton stop** pour te protéger d'un gap.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Croire qu'un stop garantit la perte maximale.**
- **Combler un gap à tout prix** sans tenir compte de la raison du gap.
- **Ignorer le calendrier des événements.**
- **Confondre gap et mèche** : un gap implique l'absence de transactions dans l'intervalle.

## 8. Niveau expert 🎓

- **Gaps et information.** Les gaps d'ouverture reflètent l'arrivée d'information hors séance et la formation du prix à l'ouverture (enchère d'ouverture) ; plusieurs études montrent des prolongements de tendance après certains gaps liés aux résultats (*post-earnings announcement drift*, Ball et Brown, 1968 ; Bernard et Thomas, 1989).
- **Risque de gap.** Les modèles de risque des options et des stops incluent un « risque de saut » : le prix ne suit pas un processus continu.
- **Marchés 24 h.** Sur le Forex et les cryptoactifs, ouverts en continu, les gaps sont rares sauf le week-end ou lors d'annonces brutales.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Un gap est un saut de prix : ton stop ne te protège pas.
- Un gap n'est pas toujours comblé.
- Anticipe les événements qui causent des gaps.
- Réduis la taille avant l'événement.

## Conclusion 🏁

Les gaps rappellent que le marché ne se déplace pas toujours de façon continue : il saute. Ils sont des occasions pour certains et des pièges pour d'autres, mais ils sont surtout un rappel que le risque réel dépasse souvent le risque affiché par un stop.

À toi de jouer : recense les cinq plus grands gaps de l'année dernière sur une action de ton choix, et regarde pour chacun la raison et l'évolution du prix dans les dix jours suivants.

## Sources 📚

- John Murphy, *Technical Analysis of the Financial Markets* (1999).
- Ray Ball et Philip Brown, « An Empirical Evaluation of Accounting Income Numbers », *Journal of Accounting Research*, 1968.
- Victor Bernard et Jacob Thomas, « Post-Earnings-Announcement Drift: Delayed Price Response or Risk Premium? », *Journal of Accounting Research*, 1989.
- Thomas Bulkowski, *Encyclopedia of Chart Patterns* (3ᵉ édition, 2021).
