---
titre: "Indicateurs de volume (OBV, VWAP)"
emoji: "🔊"
anglais: "volume indicators: OBV and VWAP"
sousBranche: indicateurs
ordre: 8
nature: indicateur
niveau: expert
essentiel: false
resume: "Des indicateurs qui combinent prix et volume : l'OBV cumule les volumes selon la direction du prix, le VWAP donne le prix moyen pondéré par les volumes de la séance. Le VWAP est un repère de référence pour les professionnels ; l'OBV est plus controversé."
prerequis: ["volume"]
lies: ["volume", "profil-de-volume", "fausses-cassures", "divergences", "supports-resistances", "liquidite-de-marche", "carnet-d-ordres", "flux-et-positionnement"]
statut: redige
---

Imagine un marché de rue. Si beaucoup de gens achètent des tomates au prix de 3 €, et peu à 4 €, le « prix moyen réellement payé » est plus proche de 3 € que de 3,50 €. Pour savoir ce que le marché a réellement payé, il faut pondérer par les quantités. Les indicateurs de volume font ce travail.

## 1. C'est quoi ? 🧩

Deux indicateurs très utilisés :

- **L'OBV** (*On-Balance Volume*), créé par **Joseph Granville** (1963) : un cumul de volumes. On **ajoute** le volume du jour si le prix a clôturé en hausse, on le **retranche** s'il a clôturé en baisse.
- **Le VWAP** (*Volume-Weighted Average Price*) : le **prix moyen d'une séance pondéré par les volumes échangés** à chaque prix.

> **En langage de pro :** *OBV*, *VWAP*, *anchored VWAP*, *accumulation/distribution*, *money flow*, *execution benchmark*, *TWAP*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Le VWAP est un repère de référence** : les gérants évaluent souvent la qualité d'exécution d'un gros ordre en le comparant au VWAP de la séance.
- **L'OBV cherche à voir** si l'argent entre ou sort d'un actif avant que le prix ne bouge.
- **Ils illustrent les liens entre prix et volume** (voir [Volume](/analyse-technique/volume)).

## 4. Comment ça marche ⚙️

### L'OBV : un exemple

Six séances (clôture, volume) : (100, 10), (101, 12), (100, 9), (102, 15), (103, 20), (102, 8).

| Séance | Prix vs veille | Volume | OBV |
|---|---|---|---|
| 1 | — | 10 | 0 (point de départ) |
| 2 | hausse | 12 | + 12 |
| 3 | baisse | 9 | + 3 |
| 4 | hausse | 15 | + 18 |
| 5 | hausse | 20 | + 38 |
| 6 | baisse | 8 | + 30 |

On regarde ensuite la **tendance de l'OBV** : s'il monte pendant que le prix stagne, Granville y voyait une accumulation ; s'il baisse alors que le prix monte, une distribution (voir [Divergences](/analyse-technique/divergences)).

**Limite** : l'OBV attribue tout le volume à la direction de la clôture, même si le prix n'a bougé que d'un centime. C'est une approximation grossière.

### Le VWAP : un exemple

Quatre transactions (prix, quantité) : (100, 200), (101, 300), (102, 100), (101, 400).

VWAP = (100×200 + 101×300 + 102×100 + 101×400) ÷ 1 000 = 100 900 ÷ 1 000 = **100,9**.

La moyenne simple des quatre prix est de 101,0 ; le VWAP est un peu plus bas (100,9), car 200 titres ont été échangés à 100 et seulement 100 à 102.

### Comment on utilise le VWAP

- **Intrajournalier** : prix au-dessus du VWAP = acheteurs plus agressifs ; au-dessous = vendeurs. Beaucoup de traders le surveillent comme repère de tendance de la séance.
- **Exécution** : un gérant qui achète 1 million d'actions veut payer un prix proche ou inférieur au VWAP.
- **VWAP ancré** (*anchored VWAP*) : calculé à partir d'une date importante (résultats, plus bas) pour voir le prix moyen payé depuis cet événement.

### Autres indicateurs de flux

- **Accumulation/Distribution** (Williams, Chaikin) : pondère le volume par la position de la clôture dans la fourchette de la séance.
- **Chaikin Money Flow**, **Volume Price Trend** : variantes.

### Preuves et limites

- Des études suggèrent que le volume contient de l'information (Blume, Easley et O'Hara, 1994), mais l'OBV est une transformation grossière.
- Les résultats sur la profitabilité de règles fondées sur le volume sont mitigés [à vérifier à la source].
- Les données de volume sont de qualité variable selon les marchés (voir [Volume](/analyse-technique/volume)).

## 5. Exemples réels 🌍

- **Les algorithmes d'exécution VWAP** découpent un gros ordre en petits morceaux répartis dans la journée, proportionnellement aux volumes habituels, pour obtenir un prix proche du VWAP.
- **Les traders intrajournaliers** utilisent le VWAP comme niveau de support ou résistance de la séance.
- **Les investisseurs** utilisent le VWAP ancré depuis le début d'un trimestre ou d'une annonce pour mesurer le prix moyen payé par les participants.

## 6. Passer à la pratique 🛠️

1. **Utilise le VWAP intrajournalier** comme repère de contexte, jamais seul.
2. **Pour l'OBV, observe la tendance et les divergences** plutôt que la valeur absolue.
3. **Vérifie ce que mesure ton volume** (volume réel centralisé ou tick volume).
4. **Évite ces indicateurs sur des actifs peu liquides** : un seul gros ordre les fausse.
5. **Teste toute règle** avant d'engager de l'argent.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Lire l'OBV comme une preuve d'accumulation institutionnelle.**
- **Utiliser le VWAP sur des échelles de temps longues** sans le recalculer.
- **Oublier que le VWAP se réinitialise chaque jour** (sauf VWAP ancré).
- **Comparer des valeurs d'OBV entre actifs.**

## 8. Niveau expert 🎓

- **Benchmark d'exécution.** Le VWAP est un benchmark critiqué : un gérant peut le battre en achetant tard dans une journée de hausse, sans que ce soit de la qualité d'exécution ; on lui préfère souvent le *implementation shortfall* (Perold, 1988).
- **Flux d'ordres.** Les mesures plus fines (déséquilibre du carnet d'ordres, signature des transactions) ont un contenu informationnel supérieur à l'OBV (voir [Le carnet d'ordres](/marches-et-instruments/carnet-d-ordres)).
- **Volume et information.** Le modèle de Kyle (1985) relie le volume à l'arrivée d'information privée et à l'impact sur les prix.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- VWAP = prix moyen pondéré par les volumes, repère des professionnels.
- OBV = cumul des volumes selon la direction du prix, approximation grossière.
- Vérifie la qualité des données de volume.
- Combine avec la structure et le contexte.

## Conclusion 🏁

Le VWAP est utile parce que des acteurs l'utilisent réellement : il est un repère partagé. L'OBV, plus intuitif que rigoureux, aide à poser une question légitime : le volume confirme-t-il le prix ? Dans les deux cas, ces indicateurs complètent la lecture du prix, ils ne la remplacent pas.

À toi de jouer : affiche le VWAP sur un graphique intrajournalier d'une action liquide et note, pendant une semaine, combien de fois le prix a rebondi dessus.

## Sources 📚

- Joseph Granville, *Granville's New Key to Stock Market Profits* (1963).
- Marc Blume, David Easley et Maureen O'Hara, « Market Statistics and Technical Analysis: The Role of Volume », *Journal of Finance*, 1994.
- André Perold, « The Implementation Shortfall: Paper versus Reality », *Journal of Portfolio Management*, 1988.
- Albert Kyle, « Continuous Auctions and Insider Trading », *Econometrica*, 1985.
