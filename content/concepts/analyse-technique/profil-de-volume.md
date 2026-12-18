---
titre: "Profil de volume"
emoji: "🏛️"
anglais: "volume profile and market profile"
sousBranche: methodes-avancees
ordre: 4
nature: methode
niveau: expert
essentiel: false
resume: "Au lieu de répartir le volume dans le temps, on le répartit par niveau de prix : on voit où s'est échangée la plus grande quantité, donc où le marché a « accepté » des prix. Ces zones servent de supports, de résistances et de repères de valeur."
prerequis: ["volume", "supports-resistances"]
lies: ["volume", "indicateurs-de-volume", "supports-resistances", "fausses-cassures", "structure-de-marche", "unites-de-temps", "liquidite-de-marche", "carnet-d-ordres"]
statut: redige
---

Imagine un magasin de vêtements où tu comptes, par taille, le nombre de pièces vendues. Tu découvres qu'on vend énormément de tailles M et L et très peu de XXS. De la même manière, un **profil de volume** compte, **par niveau de prix**, la quantité échangée : tu vois où le marché a vraiment fait ses affaires.

## 1. C'est quoi ? 🧩

Le **profil de volume** (*volume profile*) est un histogramme **horizontal** qui montre, pour une période donnée, la **quantité échangée à chaque niveau de prix**, plutôt qu'à chaque instant.

Il est proche du **Market Profile**, conçu par **Peter Steidlmayer** au Chicago Board of Trade dans les années 1980, qui organise la séance en « lettres » de temps par prix.

Éléments clés :

| Élément | Définition |
|---|---|
| **POC** (*Point of Control*) | le prix auquel il s'est échangé le plus de volume |
| **Zone de valeur** (*value area*) | la fourchette de prix qui concentre environ **70 %** du volume |
| **HVN** (*high volume node*) | zone de forte concentration de volume |
| **LVN** (*low volume node*) | zone de faible volume : prix traversés rapidement |

> **En langage de pro :** *volume profile*, *market profile*, *POC*, *value area (VAH, VAL)*, *HVN / LVN*, *acceptance / rejection*, *auction theory*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Il distingue les zones où le marché s'est installé** de celles qu'il a traversées.
- **Il identifie des supports et résistances** fondés sur les échanges réels, plus que sur de simples sommets et creux.
- **Il repose sur une idée simple** : les marchés sont des enchères, où les prix « acceptés » sont ceux où les échanges se multiplient.

## 4. Comment ça marche ⚙️

### Un exemple chiffré

Volume échangé par niveau de prix sur une période :

| Prix | Volume |
|---|---|
| 98 | 50 |
| 99 | 120 |
| 100 | 300 |
| **101** | **420** |
| 102 | 260 |
| 103 | 90 |
| 104 | 40 |
| **Total** | **1 280** |

- **POC** : 101 (volume maximal, 420).
- **Zone de valeur** : on cherche la fourchette contiguë qui rassemble environ 70 % du volume, soit 0,7 × 1 280 ≈ 896. En partant du POC (420) et en ajoutant les niveaux voisins : 420 + 300 (à 100) + 260 (à 102) = 980, soit 77 %. La zone de valeur est donc **100 à 102**.
- **LVN** : 98 et 104 (peu d'échanges) ; 103 est un niveau peu échangé juste au-dessus de la zone de valeur.

### Comment on le lit

- **Acceptation** : si le prix quitte la zone de valeur et que les échanges s'installent à un nouveau niveau, ce niveau devient la nouvelle zone de valeur (déplacement de la valeur).
- **Rejet** : si le prix sort de la zone, puis y revient vite avec peu de volume au-dehors, la sortie est jugée rejetée (voir [Cassures et fausses cassures](/analyse-technique/fausses-cassures)).
- **POC et VWAP** : le POC est souvent proche du VWAP (voir [Indicateurs de volume](/analyse-technique/indicateurs-de-volume)).
- **HVN comme aimants** : le prix tend à s'y arrêter et à y revenir ; **LVN comme voies rapides** : il les traverse vite.

### Les limites

- **Qualité du volume** : il faut des données de volume fiables (les marchés sans volume centralisé, comme le Forex, posent problème).
- **Dépendance à la période** : le profil change selon la fenêtre choisie (séance, semaine, mois).
- **Peu de validation académique** directe de ces outils ; les praticiens s'appuient sur la théorie des enchères et l'expérience [à vérifier à la source].
- **Subjectivité** dans l'interprétation (acceptation ? rejet ?).

## 5. Exemples réels 🌍

- **Les traders de futures sur indices** utilisent le profil de volume des séances précédentes pour repérer les niveaux d'intérêt du jour.
- **Les investisseurs de long terme** regardent parfois un profil sur plusieurs années pour repérer les zones où se sont échangés les plus gros volumes.
- **Les plateformes de trading** proposent désormais le profil de volume comme outil standard.

## 6. Passer à la pratique 🛠️

1. **Affiche le profil sur la séance précédente et sur la semaine.**
2. **Repère POC, zone de valeur, HVN et LVN.**
3. **Observe si le prix y rebondit, ou les traverse vite** (LVN).
4. **Utilise ces niveaux comme supports et résistances candidats**, en complément de la structure.
5. **Vérifie les données de volume** de ton marché.
6. **Teste** tes règles avant de risquer de l'argent.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Prendre un profil de volume pour une prévision.**
- **Utiliser des données de volume de mauvaise qualité.**
- **Changer de période** jusqu'à ce que le profil confirme son idée.
- **Oublier le contexte de tendance.**

## 8. Niveau expert 🎓

- **Théorie des enchères.** Le Market Profile repose sur l'idée qu'un marché cherche à faciliter l'échange : les prix où le volume se concentre sont ceux où acheteurs et vendeurs s'accordent, donc ceux de « juste valeur » à court terme.
- **Profil composite.** On peut agréger plusieurs séances pour obtenir un profil composite, utile pour repérer des zones de long terme.
- **Microstructure.** Le profil de volume ne distingue pas ordres agressifs d'achat et de vente ; des outils de flux d'ordres (*footprint charts*) fournissent cette information (voir [Le carnet d'ordres](/marches-et-instruments/carnet-d-ordres)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Le profil de volume montre où les échanges se sont concentrés.
- POC = prix le plus échangé ; zone de valeur = environ 70 % du volume.
- HVN : prix qui attirent ; LVN : prix traversés vite.
- Vérifie la qualité de tes données de volume.

## Conclusion 🏁

Le profil de volume change de point de vue : au lieu de demander « quand ? », il demande « à quel prix ? ». C'est une façon utile de repérer les niveaux où le marché a réellement fait affaire. Comme tout outil de ce type, il décrit le passé, et ne le prolonge qu'avec prudence.

À toi de jouer : affiche le profil de volume de la semaine passée sur un indice, repère le POC, et note combien de fois le prix y est revenu dans les jours suivants.

## Sources 📚

- Peter Steidlmayer et Kevin Koy, *Markets and Market Logic* (1986).
- James Dalton, Eric Jones et Robert Dalton, *Mind over Markets* (1993 ; édition révisée 2013).
- John Murphy, *Technical Analysis of the Financial Markets* (1999).
- Albert Kyle, « Continuous Auctions and Insider Trading », *Econometrica*, 1985.
