---
titre: "Stochastique"
emoji: "🎚️"
anglais: "stochastic oscillator"
sousBranche: indicateurs
ordre: 6
nature: indicateur
niveau: intermediaire
essentiel: false
resume: "Un oscillateur qui indique où se situe la dernière clôture par rapport à la fourchette haute-basse des dernières périodes. Il ressemble au RSI et partage ses limites : en tendance forte, « suracheté » peut durer."
prerequis: ["rsi"]
lies: ["rsi", "macd", "divergences", "tendance", "sur-optimisation", "bollinger", "backtesting", "supports-resistances"]
statut: redige
---

Imagine un enfant sur un escalier de 14 marches. Pour décrire sa position, tu ne dis pas « il est au troisième étage » mais « il est tout en haut de l'escalier » ou « tout en bas ». L'indicateur **stochastique** décrit où se situe le prix dans l'escalier formé par ses plus hauts et plus bas récents.

## 1. C'est quoi ? 🧩

L'**oscillateur stochastique** a été développé par **George Lane** dans les années 1950. Il compare la **dernière clôture** à la **fourchette** des N dernières périodes (14 en général) :

**%K = (clôture − plus bas sur N) ÷ (plus haut sur N − plus bas sur N) × 100**

**%D** est la moyenne mobile sur 3 périodes de %K (la « ligne de signal »).

Il est borné entre **0 et 100** :

- **%K proche de 100** : la clôture est près du plus haut récent.
- **%K proche de 0** : elle est près du plus bas récent.

Seuils classiques : **80** (haut) et **20** (bas).

La version « lente » (*slow stochastic*) lisse encore %K, ce qui réduit le bruit.

> **En langage de pro :** *stochastic oscillator*, *%K*, *%D*, *fast / slow stochastic*, *overbought / oversold*, *momentum oscillator*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Il est très répandu** et on le trouve sur toutes les plateformes.
- **Il capte la position dans la fourchette**, une information différente du RSI (qui compare hausses et baisses).
- **Il illustre le même piège que le RSI** : des « zones extrêmes » qui ne sont pas des signaux.

## 4. Comment ça marche ⚙️

### Un exemple

Sur 14 séances, le plus haut est 125, le plus bas 113, et la dernière clôture est 125.

**%K = (125 − 113) ÷ (125 − 113) × 100 = 100** : la clôture est exactement au plus haut de la fourchette. Si la clôture avait été 119, %K = (119 − 113) ÷ 12 × 100 = **50**.

### Usages courants

1. **Extrêmes** : %K au-dessus de 80 ou en dessous de 20.
2. **Croisements** : %K qui coupe %D vers le haut en zone basse (achat) ou vers le bas en zone haute (vente).
3. **Divergences** avec le prix (voir [Divergences](/analyse-technique/divergences)).
4. **Dans une tendance**, ne prendre que les signaux dans le sens de la tendance : par exemple, acheter quand le stochastique remonte depuis la zone basse dans une tendance haussière.

### Le piège principal

Dans une forte tendance haussière, la clôture est souvent proche du plus haut de sa fourchette : le stochastique **reste au-dessus de 80** durant de longues périodes. Vendre « parce que c'est suracheté » revient à combattre la tendance.

### Différences avec le RSI

| | RSI | Stochastique |
|---|---|---|
| Compare | moyenne des hausses à celle des baisses | clôture à la fourchette récente |
| Sensibilité | plus lisse | plus nerveux, plus de croisements |
| Idéal pour | l'élan général | la position dans le range |

Les deux sont des oscillateurs de momentum qui racontent presque la même histoire : les empiler n'apporte guère de confirmation indépendante (voir [Empiler et sur-optimiser les indicateurs](/analyse-technique/sur-optimisation)).

### Ce que disent les études

Les règles simples basées sur le stochastique ont des résultats variables et rarement robustes après frais sur les marchés actions développés [à vérifier à la source : Park et Irwin, 2007].

## 5. Exemples réels 🌍

- **En range**, les croisements en zones extrêmes donnent des signaux de retour à la moyenne, avec des faux signaux fréquents quand une tendance démarre.
- **En tendance**, le stochastique oscille entre 40 et 100 (hausse) ou 0 et 60 (baisse) ; les replis vers 40-50 offrent des entrées dans le sens du mouvement.
- **Les plateformes de Forex** l'affichent souvent par défaut avec des réglages (5, 3, 3) ou (14, 3, 3).

## 6. Passer à la pratique 🛠️

1. **Détermine d'abord le régime** (tendance ou range).
2. **En range**, utilise les extrêmes ; **en tendance**, utilise les replis.
3. **Attends la sortie de zone** plutôt que l'entrée dedans.
4. **Combine avec un niveau technique** (support, moyenne).
5. **Garde les réglages standards.**
6. **Teste** ta règle sur de nombreux cas.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Vendre sur tout signal « suracheté ».**
- **Multiplier les croisements** sur de petites échelles de temps.
- **Cumuler RSI, stochastique et MACD** comme confirmations indépendantes.
- **Ignorer la tendance de l'échelle supérieure.**

## 8. Niveau expert 🎓

- **Fonction du prix seul.** %K ne dépend que de la clôture et de la fourchette : il n'ajoute pas d'information sur le volume ni sur les fondamentaux.
- **Variantes.** Le *Stochastic RSI* applique la formule au RSI plutôt qu'au prix, ce qui le rend encore plus nerveux.
- **Normalisation.** Le stochastique est une forme de normalisation min-max sur fenêtre glissante, équivalente à un classement du prix dans sa propre distribution récente.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- %K indique où la clôture se situe dans la fourchette récente.
- Suracheté ne veut pas dire « va baisser ».
- En tendance, utilise-le pour entrer sur repli.
- Ne l'empile pas avec le RSI.

## Conclusion 🏁

Le stochastique est un bon outil pour situer le prix dans sa fourchette récente, un mauvais outil pour décider seul d'acheter ou de vendre. Comme tous les oscillateurs, il aide à nuancer ce que dit la tendance, à condition de se souvenir que le marché peut rester « extrême » longtemps.

À toi de jouer : trouve sur un graphique une période de tendance forte où le stochastique est resté au-dessus de 80 pendant plus d'un mois. Qu'aurait donné la vente « parce que suracheté » ?

## Sources 📚

- George Lane, « Lane's Stochastics », *Technical Analysis of Stocks & Commodities*, 1984.
- John Murphy, *Technical Analysis of the Financial Markets* (1999).
- Cheol-Ho Park et Scott Irwin, « What Do We Know About the Profitability of Technical Analysis? », *Journal of Economic Surveys*, 2007.
- Martin Pring, *Technical Analysis Explained* (4ᵉ édition, 2002).
