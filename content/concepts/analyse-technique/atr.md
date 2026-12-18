---
titre: "ATR, la mesure de l'agitation"
emoji: "📏"
anglais: "Average True Range (ATR)"
sousBranche: indicateurs
ordre: 7
nature: indicateur
niveau: intermediaire
essentiel: true
resume: "L'amplitude moyenne des variations d'un actif sur les dernières périodes. Il ne donne pas de direction mais une échelle : où placer un stop sans être éjecté par le bruit, et combien acheter pour risquer un montant donné."
prerequis: ["types-de-graphiques"]
lies: ["taille-de-position", "stop-loss", "regle-du-1-pourcent", "bollinger", "volatilite", "fausses-cassures", "entree-stop-objectif", "supports-resistances", "ratio-risque-rendement"]
statut: redige
---

Imagine que tu dois traverser une rue. Avant de choisir un moment, tu regardes la vitesse des voitures : si elles roulent doucement, tu peux avancer sans crainte ; si elles foncent, tu prends beaucoup plus de marge. L'**ATR** mesure la « vitesse » d'un actif, c'est-à-dire l'amplitude habituelle de ses mouvements, pour que tu règles tes marges en conséquence.

## 1. C'est quoi ? 🧩

L'**ATR** (*Average True Range*, « amplitude moyenne vraie ») a été introduit par J. Welles Wilder en 1978. Il mesure la **volatilité** en **valeur absolue** (en euros, en points, en pips), sans indiquer de direction.

Il repose sur l'**amplitude vraie** (*true range*, TR) d'une période, qui est le **plus grand** des trois écarts suivants :

1. plus haut − plus bas de la période ;
2. |plus haut − clôture précédente| ;
3. |plus bas − clôture précédente|.

Le deuxième et le troisième tiennent compte des **gaps** (sauts entre deux séances) (voir [Gaps](/analyse-technique/gaps)). L'**ATR** est la moyenne (lissée) des TR sur 14 périodes en général.

> **En langage de pro :** *ATR*, *true range*, *volatility stop*, *chandelier exit*, *ATR percent*, *volatility sizing*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Il fixe des stops adaptés au marché** : trop serrés, ils sont touchés par le bruit ; trop larges, ils coûtent cher.
- **Il règle la taille de position** : plus un actif bouge, moins on en prend pour un même risque (voir [Calculer la taille de position](/risque-et-portefeuille/taille-de-position)).
- **Il compare la nervosité** d'actifs différents ou d'un même actif à des moments différents.
- **Il signale des changements de régime** : volatilité qui se contracte avant une cassure, ou explose en crise.

## 4. Comment ça marche ⚙️

### Un exemple de calcul

Quatre séances (plus haut, plus bas, clôture) : (102, 98, 100), (104, 99, 103), (108, 101, 102), (107, 103, 106).

| Séance | Plus haut − plus bas | \|Plus haut − clôture préc.\| | \|Plus bas − clôture préc.\| | TR |
|---|---|---|---|---|
| 2 | 5 | 4 | 1 | **5** |
| 3 | 7 | 5 | 2 | **7** |
| 4 | 4 | 5 | 1 | **5** |

ATR sur ces trois séances = (5 + 7 + 5) ÷ 3 ≈ **5,7**.

Si le prix est 100, l'ATR représente environ 5,7 % du prix, ce qui est très agité (un indice a plutôt un ATR de l'ordre de 1 % ; une action individuelle, de 1,5 à 3 %).

### Placer un stop

Méthode répandue : stop à **2 à 3 fois l'ATR** du prix d'entrée (ou sous un point technique, éloigné d'une fraction d'ATR).

- ATR = 5,7 ; stop à 2 ATR = 11,4 sous l'entrée.
- Pour acheter à 100 : stop à environ 88,6.

### Dimensionner la position

Risque accepté : 200 € ; stop à 11,4 € de l'entrée. Nombre d'actions = 200 ÷ 11,4 ≈ **17 actions**. Avec un actif deux fois plus agité (ATR 11,4, stop à 22,8), tu achèterais environ 8 actions : le risque en euros reste le même.

### Autres usages

- **Cassures** : exiger un dépassement de 0,25 à 0,5 ATR pour limiter les faux signaux (voir [Cassures et fausses cassures](/analyse-technique/fausses-cassures)).
- **Stops suiveurs** (*chandelier exit*) : stop à 3 ATR sous le plus haut récent.
- **Objectifs** : multiples d'ATR (2, 3, 4 ATR).

### Limites

- **Il ne dit pas si c'est un bon moment** : seulement quelle est l'amplitude.
- **Il est retardé** : il réagit après les changements de volatilité.
- **Il dépend de la période** et du lissage.

## 5. Exemples réels 🌍

- **Les « Turtles »** de Richard Dennis (années 1980) utilisaient une mesure proche de l'ATR (qu'ils nommaient « N ») pour dimensionner leurs positions et placer leurs stops (Faith, 2007).
- **Les gérants de suivi de tendance** ajustent leurs tailles de position à la volatilité récente de chaque marché.
- **Les périodes de crise** (mars 2020) ont vu l'ATR de la plupart des marchés multiplié par trois à cinq : un stop fixe devient alors beaucoup trop serré.

## 6. Passer à la pratique 🛠️

1. **Affiche l'ATR (14)** sous ton graphique, en valeur et en pourcentage du prix.
2. **Fixe ton stop en multiples d'ATR**, adaptés à ton horizon (2 à 3 pour du swing trading).
3. **Calcule ta taille** : risque en euros ÷ distance du stop.
4. **Réévalue** quand l'ATR change nettement.
5. **Compare les actifs en ATR %** (ATR ÷ prix) pour juger leur agitation relative.
6. **Ne te contente pas de l'ATR** : combine avec un niveau technique logique (voir [Le stop-loss](/risque-et-portefeuille/stop-loss)).

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Un stop fixe en pourcentage** quel que soit le marché.
- **Oublier que l'ATR augmente en crise**, donc que les stops doivent s'élargir (et les tailles diminuer).
- **Confondre ATR et direction.**
- **Utiliser un multiple choisi après coup** parce qu'il aurait évité une perte.

## 8. Niveau expert 🎓

- **ATR et écart-type.** Les deux mesurent la volatilité : l'écart-type est lié aux clôtures, l'ATR à l'amplitude de la séance et aux gaps ; l'ATR est plus intuitif pour les stops, l'écart-type plus adapté aux modèles statistiques (voir [La volatilité](/risque-et-portefeuille/volatilite)).
- **Estimateurs de volatilité.** Parkinson, Garman-Klass et Yang-Zhang utilisent les plus hauts et plus bas pour estimer la volatilité de façon plus efficace qu'avec les seules clôtures.
- **Ciblage de volatilité.** Les gérants professionnels ajustent l'exposition globale pour viser une volatilité constante, un principe proche du dimensionnement par ATR.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- ATR = amplitude habituelle des mouvements, sans direction.
- Stop à 2-3 ATR, taille = risque ÷ distance du stop.
- En crise, l'ATR explose : élargis les stops, réduis les tailles.
- Compare les actifs en pourcentage du prix.

## Conclusion 🏁

L'ATR est l'un des indicateurs les moins spectaculaires et les plus utiles : il ne prédit rien, mais il t'évite de placer un stop dans le bruit et de prendre une position démesurée. Beaucoup de gestions de risque sérieuses reposent sur ce genre de mesure ennuyeuse.

À toi de jouer : calcule l'ATR (14) de ton actif préféré et le nombre d'unités à acheter pour un risque de 1 % de ton capital, avec un stop à 2 ATR.

## Sources 📚

- J. Welles Wilder, *New Concepts in Technical Trading Systems* (1978).
- Curtis Faith, *Way of the Turtle* (2007).
- Van K. Tharp, *Definitive Guide to Position Sizing* (2008).
- Michael Parkinson, « The Extreme Value Method for Estimating the Variance of the Rate of Return », *Journal of Business*, 1980.
