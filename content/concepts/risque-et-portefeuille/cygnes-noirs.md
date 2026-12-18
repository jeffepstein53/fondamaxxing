---
titre: "Cygnes noirs et événements extrêmes"
emoji: "🦢"
anglais: "black swans and tail risk"
sousBranche: comprendre-le-risque
ordre: 8
nature: theorie
niveau: intermediaire
essentiel: true
resume: "Des événements rares, imprévus et dévastateurs, qu'on explique toujours après coup. Les marchés en connaissent bien plus que ne le prévoient les modèles classiques : il faut survivre à ceux qu'on ne voit pas venir."
prerequis: ["volatilite", "pensee-probabiliste"]
lies: ["volatilite", "risque-de-ruine", "correlations-de-crise", "stress-tests", "couvrir-un-portefeuille", "krachs", "krach-1987", "crise-asiatique-ltcm", "covid-2020", "biais-de-recence"]
statut: redige
---

Imagine une dinde nourrie chaque matin par un fermier. Jour après jour, elle accumule les preuves : le fermier est son ami, sa vie est paisible, et sa confiance n'a jamais été aussi forte… au matin du millième jour, la veille de Thanksgiving. Cette fable, popularisée par Nassim Nicholas Taleb, résume le danger des **cygnes noirs** : plus une situation semble sûre depuis longtemps, plus on oublie que le pire reste possible.

## 1. C'est quoi ? 🧩

Un **cygne noir**, dans le sens donné par Taleb dans *Le Cygne noir* (2007), est un événement qui réunit trois traits :

1. **Il est rare et imprévu** : rien dans le passé récent ne l'annonçait clairement.
2. **Son impact est énorme.**
3. **On l'explique après coup** comme s'il avait été prévisible.

Le nom vient d'une vieille certitude européenne : « tous les cygnes sont blancs »… jusqu'à la découverte de cygnes noirs en Australie. Une seule observation suffit à ruiner une certitude bâtie sur des milliers d'observations.

Plus largement, on parle de **risque extrême** ou de **risque de queue** (*tail risk*) : le risque des événements situés tout au bout de la courbe des résultats possibles.

> **En langage de pro :** *black swan*, *tail risk*, *fat tails*, *fat-tailed distribution*, *tail hedging*, *antifragility*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Une seule journée peut effacer des années de gains**, et un seul événement peut provoquer une ruine définitive (voir [Le risque de ruine](/risque-et-portefeuille/risque-de-ruine)).
- **Les modèles classiques les sous-estiment massivement**, car ils supposent souvent une loi « normale » (la courbe en cloche).
- **Les diversifications habituelles cèdent souvent pendant ces épisodes** : tout baisse en même temps (voir [Les corrélations en temps de crise](/risque-et-portefeuille/correlations-de-crise)).
- **Une bonne partie des performances à long terme se joue sur quelques jours extrêmes**, dans un sens comme dans l'autre.

## 4. Comment ça marche ⚙️

### Des queues plus épaisses que prévu

Avec une courbe en cloche, les grosses variations seraient quasi impossibles. Le 19 octobre 1987, l'indice S&P 500 a perdu environ 20,5 % en une seule séance. Avec une volatilité quotidienne habituelle d'environ 1 %, cela représente une variation d'environ **20 écarts-types**. Selon la loi normale, la probabilité d'un tel événement est de l'ordre de 10⁻⁸⁹ : il n'aurait jamais dû se produire, même une seule fois depuis le début de l'univers (voir [Le krach de 1987](/histoire-et-cadre/krach-1987)).

La réalité : les marchés ont des **queues épaisses** (*fat tails*). Les jours extrêmes sont rares, mais beaucoup moins rares que ne le dit la courbe en cloche.

### Médiocristan et Extrêmistan

Taleb distingue deux mondes :

- **Le Médiocristan** : aucune observation ne peut changer la moyenne à elle seule. Exemple : la taille des êtres humains. Ajoute la personne la plus grande du monde à une salle de 1 000 personnes, la moyenne bouge à peine.
- **L'Extrêmistan** : une seule observation peut tout dominer. Exemple : la fortune. Ajoute l'homme le plus riche du monde à la même salle, et il représente presque toute la richesse de la salle.

Les marchés financiers vivent largement en Extrêmistan.

### Cygnes noirs, rhinocéros gris et cygnes blancs

- **Le rhinocéros gris** (Michele Wucker, 2016) : une menace énorme et visible que l'on choisit d'ignorer, comme l'excès de crédit immobilier avant 2008 (voir [La crise des subprimes](/histoire-et-cadre/subprimes)).
- **Le « cygne blanc »** : Taleb a lui-même qualifié la pandémie de 2020 d'événement prévisible dans son principe, même si personne ne pouvait en connaître la date (voir [Le choc de 2020](/histoire-et-cadre/covid-2020)).

Le message utile : tu ne peux pas prédire **quel** choc arrivera ni **quand**. Tu peux seulement préparer ton portefeuille à **encaisser** des chocs.

## 5. Exemples réels 🌍

| Événement | Ce qui s'est passé |
|---|---|
| Krach du 19 octobre 1987 | Environ − 22,6 % pour le Dow Jones en une séance, sa pire journée |
| Faillite de LTCM, 1998 | Un fonds aux modèles sophistiqués, très endetté, ruiné par des mouvements jugés quasi impossibles (voir [La crise asiatique et LTCM](/histoire-et-cadre/crise-asiatique-ltcm)) |
| Faillite de Lehman Brothers, 2008 | Panique mondiale, gel du crédit, chute brutale de presque tous les actifs risqués |
| Franc suisse, 15 janvier 2015 | La Banque nationale suisse abandonne sans prévenir le cours plancher face à l'euro : le franc bondit de plus de 20 % en quelques minutes, plusieurs courtiers font faillite [à vérifier à la source] |
| Mars 2020 | Chute d'environ un tiers des grands indices en quelques semaines |

## 6. Passer à la pratique 🛠️

On ne prédit pas un cygne noir : on construit un portefeuille qui y **survit**.

1. **Pas de levier excessif** : c'est lui qui transforme un choc en ruine (voir [Levier et appels de marge](/risque-et-portefeuille/levier-et-marge)).
2. **Une épargne de précaution** pour ne jamais devoir vendre au fond (voir [L'épargne de précaution](/risque-et-portefeuille/epargne-de-precaution)).
3. **Pas de position qui peut, à elle seule, te faire tout perdre** (voir [La taille de position](/risque-et-portefeuille/taille-de-position)).
4. **Des stress tests** : simule ce que deviendrait ton portefeuille avec un krach de 50 % (voir [Les stress tests](/risque-et-portefeuille/stress-tests)).
5. **Évite les stratégies qui gagnent un peu très souvent et perdent énormément rarement**, comme la vente d'options non couvertes.
6. **Pour les plus avancés**, une couverture de queue (voir [Couvrir un portefeuille](/risque-et-portefeuille/couvrir-un-portefeuille)).

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Croire qu'un risque qui ne s'est pas matérialisé depuis longtemps a disparu** : c'est le piège de la dinde (voir [Le biais de récence](/finance-comportementale/biais-de-recence)).
- **Faire confiance aveuglément aux modèles fondés sur la courbe en cloche.**
- **Passer son temps à prédire le prochain krach** au lieu de s'y préparer : les prophètes de l'apocalypse perdent souvent beaucoup d'argent à attendre.
- **Payer en permanence une assurance trop chère** qui ronge le rendement.

## 8. Niveau expert 🎓

- **La stratégie de l'haltère** (*barbell*). Taleb suggère de combiner une très grande part d'actifs très sûrs et une petite part d'actifs très risqués aux gains potentiellement énormes, plutôt qu'un portefeuille « moyennement risqué » partout.
- **L'antifragilité** (Taleb, 2012). Au-delà de résister aux chocs, certains systèmes en profitent. Exemple : une position qui gagne beaucoup quand la volatilité explose.
- **Les « rois-dragons »** (Didier Sornette). Certains extrêmes ne sont pas purement aléatoires : ils naissent de bulles qui s'auto-renforcent et pourraient être partiellement repérés avant d'éclater (voir [Les bulles](/finance-comportementale/bulles)).
- **La théorie des valeurs extrêmes** et les lois de puissance sont les outils mathématiques des professionnels pour modéliser les queues épaisses.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Les événements extrêmes sont rares, mais bien plus fréquents que ne le prévoient les modèles classiques.
- Ne cherche pas à les prédire : prépare-toi à les encaisser.
- Levier, concentration et absence de liquidités transforment un choc en ruine.
- Méfie-toi des stratégies qui gagnent souvent un peu et peuvent perdre énormément.

## Conclusion 🏁

Les cygnes noirs ne préviennent pas. La question n'est pas de savoir s'il y aura un prochain choc extrême, mais si ton portefeuille sera encore là après. Les investisseurs qui durent ne sont pas ceux qui prédisent les crises : ce sont ceux qui ont organisé leur argent pour leur survivre.

À toi de jouer : imagine que demain, les actions perdent 40 % et que tu perds ton emploi le même mois. Que vends-tu, que gardes-tu, et combien de mois tiens-tu ?

## Sources 📚

- Nassim Nicholas Taleb, *Le Hasard sauvage* (2001), *Le Cygne noir* (2007), *Antifragile* (2012).
- Benoît Mandelbrot et Richard Hudson, *Une approche fractale des marchés* (2004).
- Michele Wucker, *The Gray Rhino* (2016).
- Didier Sornette, *Why Stock Markets Crash* (2003) et ses travaux sur les « dragon-kings ».
- Banque nationale suisse : communiqué du 15 janvier 2015.
