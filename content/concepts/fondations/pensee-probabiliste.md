---
titre: "Pensée probabiliste et scénarios"
emoji: "🎲"
anglais: "probabilistic thinking"
sousBranche: penser-comme-un-economiste
ordre: 9
nature: methode
niveau: intermediaire
essentiel: true
resume: "Raisonner en probabilités plutôt qu'en certitudes : construire plusieurs scénarios, les pondérer, regarder ce que chacun coûte ou rapporte, et ajuster ses convictions quand les faits changent."
prerequis: ["rendement-et-risque", "effets-de-second-ordre"]
lies: ["resultat-vs-decision", "probabilites-de-taux", "scenarios", "cygnes-noirs", "esperance-strategie", "taille-de-position", "correlation-causalite"]
statut: redige
---

Imagine que la météo annonce « 70 % de risque de pluie ». Il ne pleut pas. La météo s'est-elle trompée ? Non : sur dix journées comme celle-là, il pleut à peu près sept fois. Le prévisionniste n'a jamais dit « il va pleuvoir ». Il a donné une **probabilité**. Les meilleurs analystes de marché raisonnent exactement comme lui : jamais en certitudes, toujours en chances.

## 1. C'est quoi ? 🧩

La pensée probabiliste, c'est remplacer « il va se passer X » par **« X a environ telle chance d'arriver, et voici ce qui se passe dans les autres cas »**.

Concrètement, elle repose sur quatre réflexes :

- **Plusieurs scénarios** plutôt qu'une seule prévision.
- **Une probabilité** pour chacun.
- **Un impact** pour chacun : ce que tu gagnes ou perds s'il se réalise.
- **Des mises à jour** : quand une nouvelle information arrive, on ajuste les probabilités.

-> Personne ne connaît l'avenir. Le but n'est pas de deviner juste à chaque fois, mais de prendre des décisions qui restent bonnes **dans l'ensemble des scénarios possibles**.

> **En langage de pro :** on parle de *scenario analysis* et d'**espérance mathématique** (*expected value*) : la moyenne des résultats possibles, chacun pondéré par sa probabilité.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Parce que l'économie est incertaine.** Même les meilleurs économistes se trompent régulièrement sur la croissance, l'inflation ou les taux. Une méthode qui suppose de deviner juste est vouée à l'échec.
- **Parce que les marchés eux-mêmes parlent en probabilités.** Les prix des marchés de taux, par exemple, permettent de calculer la probabilité qu'ils attribuent à une baisse ou une hausse de taux lors de la prochaine réunion d'une banque centrale (voir [Probabilités de taux anticipées par le marché](/monnaie-et-taux/probabilites-de-taux)).
- **Parce que « probable » ne veut pas dire « bon ».** Un pari qui gagne souvent peut quand même te ruiner s'il perd gros les rares fois où il perd.
- **Parce que ça protège de l'excès de confiance**, l'un des biais les plus coûteux (voir [Excès de confiance](/finance-comportementale/exces-de-confiance)).

## 4. Comment ça marche ⚙️

### L'espérance, expliquée simplement

On te propose un pari : **60 % de chances de gagner 100 €**, **40 % de chances de perdre 200 €**.

- Tu gagnes **plus souvent** que tu ne perds. Tentant ?
- Calcule l'espérance : 0,6 × 100 + 0,4 × (−200) = 60 − 80 = **−20 €**.

-> En moyenne, ce pari te fait perdre 20 € à chaque fois. **Gagner souvent ne suffit pas : il faut regarder combien on gagne et combien on perd.**

### Les trois scénarios

Pour une décision d'investissement, on construit souvent trois scénarios :

| Scénario | Probabilité | Résultat |
|---|---|---|
| Central | 60 % | +5 % |
| Favorable | 20 % | +15 % |
| Défavorable | 20 % | −20 % |

Espérance : 0,6 × 5 + 0,2 × 15 + 0,2 × (−20) = **+2 %**. Le placement est légèrement favorable en moyenne, mais le scénario défavorable fait perdre 20 % : la vraie question devient **« puis-je supporter ce scénario-là ? »**.

### Mettre à jour ses probabilités

Quand une information nouvelle arrive, on ne repart pas de zéro, et on ne s'accroche pas non plus à son avis : on **ajuste**. Un chiffre d'inflation plus fort que prévu ne rend pas une hausse de taux certaine, il la rend **plus probable**. C'est l'idée du raisonnement bayésien, du nom du mathématicien Thomas Bayes : partir d'une estimation, puis la corriger à mesure que les faits arrivent.

## 5. Exemples réels 🌍

- **Les prévisions économiques officielles** : les banques centrales publient souvent des projections accompagnées de scénarios alternatifs ou de fourchettes d'incertitude, et non un chiffre unique. C'est une manière d'admettre que l'avenir est probabiliste.
- **Les marchés de taux** : avant chaque réunion de la Fed, des outils publics traduisent les prix des contrats à terme sur taux en probabilités de décision [à vérifier à la source]. Ces probabilités bougent chaque jour avec les nouvelles.
- **Les « superprévisionnistes »** : le chercheur Philip Tetlock a étudié pendant des années la qualité des prévisions. Ses travaux, popularisés dans le livre *Superforecasting* (2015, avec Dan Gardner), montrent que les meilleurs prévisionnistes pensent en probabilités nuancées, mettent souvent à jour leurs estimations et évitent les certitudes.

## 6. Passer à la pratique 🛠️

1. **Pose une question précise** : « La BCE baissera-t-elle ses taux d'ici six mois ? »
2. **Écris trois scénarios** (central, favorable, défavorable), voire un quatrième « improbable mais grave ».
3. **Donne une probabilité à chacun** : elles doivent faire 100 % au total.
4. **Chiffre l'impact** de chaque scénario sur ta décision ou ton portefeuille.
5. **Calcule l'espérance** et regarde surtout **le pire scénario** : es-tu capable de l'encaisser ?
6. **Dimensionne ta décision** en conséquence : on ne mise pas beaucoup sur un scénario incertain (voir [Taille de position](/risque-et-portefeuille/taille-de-position)).
7. **Écris tout cela et révise-le** quand de nouvelles informations arrivent.

## 7. Les erreurs classiques ⚠️

- **Parler en certitudes** : « le marché va forcément monter ». Personne n'en sait rien.
- **Confondre probable et favorable** : le pari à 60 % de réussite peut avoir une espérance négative.
- **Oublier les queues** : les scénarios rares mais extrêmes comptent énormément (voir [Cygnes noirs et événements extrêmes](/risque-et-portefeuille/cygnes-noirs)).
- **Juger une décision à son résultat** : une bonne décision peut mal tourner par malchance, et une mauvaise réussir par chance (voir [Juger une décision à son résultat](/finance-comportementale/resultat-vs-decision)).
- **Être trop précis** : « 63,5 % de chances » donne une fausse impression de savoir. Des chiffres ronds, honnêtes et révisables valent mieux.
- **Ne jamais mettre à jour**, ou au contraire changer d'avis à chaque bruit.

## 8. Niveau expert 🎓

- **Le taux de base.** Avant d'analyser un cas particulier, demande-toi à quelle fréquence ce type d'événement se produit en général. Daniel Kahneman appelait cela la « vision de l'extérieur ».
- **La calibration.** Un bon prévisionniste est « calibré » : parmi les événements auxquels il donne 70 %, environ 70 % se produisent. On mesure cette qualité avec des outils comme le score de Brier, proposé par le météorologue Glenn Brier en 1950.
- **Probabilité et mise.** Connaître ses probabilités ne suffit pas : il faut aussi décider combien miser. Le [critère de Kelly](/risque-et-portefeuille/critere-de-kelly) formalise ce lien, et rappelle qu'une mise trop grosse peut ruiner même avec un avantage réel.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Jamais de certitude : des scénarios et des probabilités.
- Calcule l'espérance, mais regarde d'abord le pire scénario.
- Mets à jour tes probabilités quand les faits changent.
- Juge tes décisions sur leur qualité, pas sur leur résultat.

## Conclusion 🏁

Penser en probabilités, c'est accepter de ne pas connaître l'avenir… et décider quand même, intelligemment. Cette méthode transforme l'incertitude en un terrain de jeu maîtrisé : tu ne cherches plus à avoir raison à chaque fois, mais à prendre des décisions qui tiennent dans tous les scénarios.

À toi de jouer : choisis une question économique d'actualité et écris trois scénarios avec leurs probabilités. Relis-les dans trois mois.

## Sources 📚

- Philip Tetlock et Dan Gardner, *Superforecasting: The Art and Science of Prediction* (2015).
- Daniel Kahneman, *Système 1 / Système 2 : les deux vitesses de la pensée* (2012 pour la traduction française).
- Glenn W. Brier, « Verification of forecasts expressed in terms of probability », *Monthly Weather Review*, 1950.
- Publications de projections des banques centrales (BCE, Fed).
