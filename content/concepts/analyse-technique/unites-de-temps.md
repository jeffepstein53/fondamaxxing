---
titre: "Unités de temps"
emoji: "⏳"
anglais: "time frames"
sousBranche: fondements
ordre: 5
nature: concept
niveau: debutant
essentiel: false
resume: "Chaque bougie d'un graphique représente une durée : une minute, une heure, un jour, une semaine. Plus l'échelle est courte, plus le bruit est grand et les frais pèsent ; plus elle est longue, plus le signal est lisible mais lent."
prerequis: ["types-de-graphiques"]
lies: ["types-de-graphiques", "multi-unites-de-temps", "tendance", "volatilite", "surtrading", "atr", "moyennes-mobiles", "plan-de-trading"]
statut: redige
---

Imagine que tu regardes une plage depuis un avion, puis depuis un drone, puis à hauteur d'homme. De haut, tu vois la forme de la côte ; plus bas, les vagues ; tout près, chaque grain de sable. Aucune vue n'est fausse, mais elles ne répondent pas aux mêmes questions. Les **unités de temps** d'un graphique sont ces altitudes d'observation.

## 1. C'est quoi ? 🧩

L'**unité de temps** (*time frame*) est **la durée représentée par chaque bougie ou barre** d'un graphique : 1 minute, 5 minutes, 1 heure, 1 jour, 1 semaine, 1 mois.

On associe souvent les échelles à des **styles de trading** (repères indicatifs, non normatifs) :

| Style | Durée de détention | Échelles de graphique usuelles |
|---|---|---|
| **Scalping** | secondes à minutes | 1 à 5 minutes |
| **Day trading** | quelques minutes à la journée | 5 minutes à 1 heure |
| **Swing trading** | quelques jours à semaines | 1 heure, journalier |
| **Suivi de tendance** | semaines à mois | journalier, hebdomadaire |
| **Investissement** | mois à années | hebdomadaire, mensuel |

> **En langage de pro :** *time frame*, *intraday*, *swing*, *position trading*, *scalping*, *noise*, *signal-to-noise ratio*, *bar close*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Le même actif raconte des histoires différentes** selon l'échelle : une chute de 3 % sur une journée peut n'être qu'un détail sur un graphique hebdomadaire.
- **Le bruit augmente quand l'échelle diminue** : les signaux rapides sont plus nombreux, et plus souvent faux.
- **Les frais et le glissement pèsent plus** quand on multiplie les transactions.
- **Choisir une échelle adaptée à son horizon** évite les décisions incohérentes (voir [Surtrading](/analyse-technique/surtrading)).

## 4. Comment ça marche ⚙️

### Le bruit augmente quand on zoome

La volatilité d'un prix croît à peu près comme la **racine carrée du temps**. Si un indice a une volatilité quotidienne de 1 % :

| Échelle | Volatilité typique d'une bougie (ordre de grandeur) |
|---|---|
| 5 minutes (environ 78 bougies par séance) | environ 0,11 % |
| 1 jour | 1 % |
| 1 semaine (5 séances) | environ 2,2 % |
| 1 an (252 séances) | environ 16 % |

Mais les frais d'une transaction ne changent pas : un coût d'aller-retour de 0,05 % représente environ **la moitié** de l'amplitude moyenne d'une bougie de 5 minutes, et seulement 5 % d'une bougie journalière. Plus l'échelle est courte, plus les frais dévorent l'avantage.

### Ce que l'on gagne et perd à chaque échelle

| | Échelle courte | Échelle longue |
|---|---|---|
| **Nombre de signaux** | élevé | faible |
| **Fiabilité d'un signal** | plus faible (bruit) | plus élevée |
| **Taille du stop** | petite | grande |
| **Frais relatifs** | élevés | faibles |
| **Temps d'écran** | important | faible |
| **Stress** | élevé | modéré |

### Les bougies et le temps

- Chaque bougie ne se « complète » qu'à sa **clôture** : un signal pris avant la clôture peut disparaître.
- Les **marchés ouvrent et ferment** : sur les actions, la première et la dernière heure ont plus de volume ; entre midi et début d'après-midi, le marché est souvent plus calme (voir [Volume](/analyse-technique/volume)).
- Les **week-ends et jours fériés** créent des écarts (*gaps*) sur les graphiques journaliers (voir [Gaps](/analyse-technique/gaps)).

## 5. Exemples réels 🌍

- **Un même indice** peut être en tendance baissière sur 15 minutes, haussière sur le journalier et haussière sur l'hebdomadaire : trois « vérités » compatibles.
- **Les fonds de suivi de tendance** utilisent surtout des échelles journalières à mensuelles.
- **Les teneurs de marché** opèrent à l'échelle de la milliseconde et ont un type d'avantage très différent de celui d'un investisseur particulier.

## 6. Passer à la pratique 🛠️

1. **Choisis l'échelle principale d'après ton horizon** : si tu détiens des semaines, regarde le journalier et l'hebdomadaire.
2. **Regarde l'échelle supérieure pour le contexte** (voir [Analyse multi-unités de temps](/analyse-technique/multi-unites-de-temps)).
3. **Compare les frais à l'amplitude d'une bougie** de l'échelle choisie.
4. **Évite de descendre à des échelles plus courtes que ton temps de réaction réel.**
5. **Ne change pas d'échelle pour justifier une position perdante.**
6. **Attends la clôture** de la bougie avant de décider sur un signal.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Un graphique à 1 minute pour un investissement de plusieurs années.**
- **Trouver « le bon » réglage** en changeant d'échelle jusqu'à obtenir ce qu'on veut voir.
- **Ignorer les frais** sur les échelles courtes.
- **Passer à des échelles toujours plus courtes** après des pertes, pour « mieux contrôler ».

## 8. Niveau expert 🎓

- **Loi de la racine carrée du temps.** Elle suppose des rendements indépendants ; en pratique, la volatilité intrajournalière a un profil en U (élevée à l'ouverture et à la clôture) et des regroupements.
- **Barres alternatives.** Certains travaux construisent les barres par volume échangé ou par valeur échangée plutôt que par durée, ce qui produit des séries aux propriétés statistiques plus régulières (López de Prado, 2018).
- **Fréquence et données.** Les données intrajournalières sont beaucoup plus volumineuses et exigent des précautions particulières (qualité, fuseaux horaires, horaires de cotation).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- L'échelle de temps suit ton horizon.
- Plus l'échelle est courte, plus le bruit et les frais pèsent.
- Regarde toujours l'échelle supérieure pour le contexte.
- Attends la clôture avant de décider.

## Conclusion 🏁

Choisir une unité de temps, c'est choisir une manière de regarder le marché et un style de vie. Les échelles courtes donnent l'impression de maîtriser, les échelles longues donnent plus de recul. La bonne est celle que tu peux suivre avec constance, frais compris.

À toi de jouer : ouvre le graphique d'un actif en 5 minutes, en journalier et en hebdomadaire. Écris pour chacun la tendance que tu y vois.

## Sources 📚

- John Murphy, *Technical Analysis of the Financial Markets* (1999).
- Alexander Elder, *Trading for a Living* (1993).
- Marcos López de Prado, *Advances in Financial Machine Learning* (2018).
- Torben Andersen et Tim Bollerslev, « Intraday Periodicity and Volatility Persistence in Financial Markets », *Journal of Empirical Finance*, 1997.
