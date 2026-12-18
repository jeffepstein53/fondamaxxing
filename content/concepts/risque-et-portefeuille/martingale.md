---
titre: "La martingale et le moyennage à la baisse"
emoji: "🎰"
anglais: "martingale and averaging down"
sousBranche: risque-du-trader
ordre: 4
nature: piege
niveau: intermediaire
essentiel: true
resume: "Doubler la mise après chaque perte, ou racheter toujours plus d'une position perdante, donne l'illusion d'un gain presque certain. En réalité, c'est la recette la plus sûre de la ruine."
prerequis: ["risque-de-ruine", "pensee-probabiliste"]
lies: ["risque-de-ruine", "regle-du-1-pourcent", "taille-de-position", "stop-loss", "effet-de-disposition", "aversion-aux-pertes", "exces-de-confiance", "levier-et-marge"]
statut: redige
---

Imagine que tu creuses pour sortir d'un trou. À chaque coup de pelle, le trou devient plus profond, mais tu te dis : « Encore un coup, je vais bien finir par trouver la sortie. » La **martingale** fonctionne ainsi : chaque perte pousse à miser davantage pour se refaire, jusqu'au jour où le trou est si profond qu'on ne peut plus en sortir.

## 1. C'est quoi ? 🧩

La **martingale** est une méthode de jeu qui consiste à **doubler sa mise après chaque perte**, pour qu'un seul gain efface toutes les pertes précédentes et rapporte la mise de départ.

Exemple à la roulette, sur rouge ou noir, avec une mise de départ de 10 € :

| Coup | Mise | Résultat | Bilan cumulé |
|---|---|---|---|
| 1 | 10 € | perdu | − 10 € |
| 2 | 20 € | perdu | − 30 € |
| 3 | 40 € | perdu | − 70 € |
| 4 | 80 € | **gagné** | **+ 10 €** |

En finance, sa cousine s'appelle le **moyennage à la baisse** (*averaging down*) : racheter toujours plus d'une position qui baisse pour abaisser son prix de revient, en attendant le rebond.

> **En langage de pro :** *martingale*, *doubling down*, *averaging down*, *gambler's fallacy*, *risk of ruin*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elle donne l'illusion d'un système gagnant** : la plupart du temps, elle rapporte un petit gain.
- **Elle cache un risque énorme** : une série de pertes un peu longue efface tout le capital d'un coup.
- **Elle revient sous de nombreux déguisements** : robots de trading « à grille », moyennage sans limite, refus de couper une perte.

## 4. Comment ça marche ⚙️

### La croissance explosive des mises

Avec une mise de départ de 10 € :

| Pertes d'affilée | Mise suivante | Perte cumulée |
|---|---|---|
| 5 | 320 € | 310 € |
| 7 | 1 280 € | 1 270 € |
| 10 | 10 240 € | 10 230 € |

Tout ça pour gagner… **10 €**.

### Les longues séries arrivent forcément

À la roulette européenne, la probabilité de perdre sur rouge ou noir est de 19 sur 37 (environ 51,4 %, à cause du zéro). Perdre 7 fois de suite n'arrive qu'environ 1 fois sur 100. Mais sur 200 coups, la probabilité de vivre au moins une série de 7 pertes est d'environ **60 %**, et sur 1 000 coups, de plus de **99 %**.

Une martingale gagne donc des petites sommes très souvent, puis perd **une somme énorme** presque sûrement. Et deux limites la tuent avant même les mathématiques :

- **ton capital** n'est pas infini ;
- **les casinos** (et les courtiers) imposent des mises maximales.

### Pas d'avantage, pas de miracle

Une martingale ne change pas l'espérance du jeu : si chaque coup est perdant en moyenne, l'ensemble l'est aussi. Elle ne fait que **déplacer le risque** : beaucoup de petits gains contre une rare perte catastrophique (voir [Le risque de ruine](/risque-et-portefeuille/risque-de-ruine)).

### Le moyennage à la baisse

En bourse, le même mécanisme apparaît quand on rachète une action qui chute « parce qu'elle est encore moins chère », sans limite ni scénario d'invalidation. Si l'entreprise se redresse, on se félicite. Si elle fait faillite, on a concentré une grande partie de son capital sur une valeur qui tombe à zéro.

## 5. Exemples réels 🌍

- **La faillite de la banque Barings (1995).** Le trader Nick Leeson a accumulé des positions perdantes sur les contrats à terme japonais en augmentant ses mises pour se refaire. Les pertes, de l'ordre de 800 millions de livres, ont fait faire faillite à la plus ancienne banque d'affaires britannique [à vérifier à la source].
- **Les robots de trading « à grille » ou « martingale »** vendus aux particuliers sur le Forex affichent souvent des courbes de gains très régulières… jusqu'au jour où une tendance forte vide le compte.
- **L'actionnaire de Lehman Brothers ou d'Enron** qui rachetait à chaque baisse a vu ses achats successifs disparaître avec la faillite.

## 6. Passer à la pratique 🛠️

1. **Ne double jamais ta mise pour te refaire.** Une perte est une perte ; la suivante n'est pas « due ».
2. **Fixe un risque maximal par opération** et respecte-le (voir [La règle du 1 %](/risque-et-portefeuille/regle-du-1-pourcent)).
3. **Si tu renforces une position**, fais-le seulement selon un plan écrit à l'avance, avec une taille maximale et un stop global.
4. **Méfie-toi de toute stratégie à la courbe de gains parfaitement régulière** : cherche la perte rare qu'elle cache.
5. **Distingue le renforcement planifié d'un investisseur de long terme** sur un portefeuille diversifié (comme l'[investissement programmé](/risque-et-portefeuille/investissement-programme)) de la martingale sur une position isolée.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **L'erreur du joueur** : croire qu'après cinq noirs, le rouge est « dû ». Chaque tirage est indépendant.
- **Juger une stratégie sur ses gains fréquents**, sans regarder sa pire perte possible.
- **Refuser de prendre une perte** et racheter pour ne pas la reconnaître (voir [L'effet de disposition](/finance-comportementale/effet-de-disposition)).
- **Acheter un robot de trading** sur la foi d'un historique sans grosse perte.

## 8. Niveau expert 🎓

- **Le profil « short volatility ».** Une martingale a le même profil qu'une vente d'options : beaucoup de petits gains, de rares pertes énormes. Ces stratégies affichent des ratios de Sharpe flatteurs jusqu'à l'accident (voir [Le ratio de Sharpe](/risque-et-portefeuille/sharpe)).
- **L'antimartingale.** L'inverse, augmenter la taille après les gains et la réduire après les pertes, correspond à la logique du risque en fraction fixe du capital : elle ralentit les pertes et accélère les gains.
- **Le mot « martingale » en mathématiques** désigne autre chose : un processus aléatoire dont l'espérance future est égale à la valeur présente, concept central en finance quantitative. Le lien est historique : un jeu équitable est une martingale, et aucune stratégie de mise ne peut en changer l'espérance.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Doubler pour se refaire mène presque sûrement à la ruine.
- Une martingale ne change pas l'espérance, elle cache le risque.
- Tout renforcement doit être plafonné et planifié à l'avance.
- Courbe de gains trop régulière = risque caché.

## Conclusion 🏁

La martingale séduit parce qu'elle gagne presque toujours. C'est exactement ce qui la rend dangereuse : elle accumule la confiance jusqu'au jour où une série de pertes, pourtant prévisible, emporte tout. La vraie gestion du risque fait l'inverse : accepter de petites pertes fréquentes pour ne jamais subir la grande.

À toi de jouer : regarde tes positions perdantes. En as-tu renforcé une sans plan écrit ? Que se passerait-il si elle baissait encore de 50 % ?

## Sources 📚

- William Feller, *An Introduction to Probability Theory and Its Applications* (1950), sur la ruine du joueur.
- Nick Leeson, *Rogue Trader* (1996) ; rapport de la Banque d'Angleterre sur Barings (1995).
- Nassim Nicholas Taleb, *Le Hasard sauvage* (2001).
- Autorité des marchés financiers : mises en garde sur les robots de trading.
