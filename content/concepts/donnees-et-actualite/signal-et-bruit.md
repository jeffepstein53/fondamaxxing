---
titre: "Séparer le signal du bruit"
emoji: "📡"
anglais: "separating signal from noise"
sousBranche: analyser-l-actualite
ordre: 2
nature: methode
niveau: intermediaire
essentiel: true
resume: "Une statistique mensuelle est la somme d'une tendance (le signal) et d'aléas (le bruit) : échantillonnage, météo, grèves, calendrier, révisions. Lisser, comparer les périodes, recouper plusieurs indicateurs et connaître l'incertitude de chaque chiffre évitent de surréagir à une publication isolée."
prerequis: ["verifier-une-source", "pensee-probabiliste"]
lies: ["consensus-et-surprise", "deja-dans-les-prix", "revisions", "pmi-ism", "nfp", "indices-de-prix", "effets-de-base", "glissements", "cvs", "correlation-causalite", "surreaction-aux-titres", "indices-de-surprise", "inflation-sous-jacente"]
statut: redige
---

Imagine que tu pèses chaque matin sur une balance qui hésite un peu : 70,4 kg, puis 70,9, puis 70,2, puis 70,7. Chaque lecture bouge, mais ton poids réel n'a probablement pas changé. Ce qui varie, c'est le **bruit** : l'eau absorbée, l'heure, la précision de l'appareil. Ce qui compte, c'est la **tendance** sur plusieurs jours, le **signal**. L'analyse économique pose le même problème, avec des conséquences autrement plus grandes.

## 1. C'est quoi ? 🧩

- **Le signal** est **l'information utile** : la tendance de fond, le changement durable.
- **Le bruit** est **la variation aléatoire ou temporaire** qui s'ajoute au signal : erreurs d'échantillonnage, événements ponctuels (grève, ouragan, jours fériés), effets de calendrier, révisions, volatilité des marchés.

Tout chiffre publié est donc **signal + bruit**. L'enjeu est de ne pas prendre le bruit pour une tendance, ni de rater un vrai changement en le prenant pour du bruit.

> **En langage de pro :** *signal-to-noise ratio*, *sampling error*, *confidence interval*, *smoothing (moving average)*, *outlier*, *one-off*, *trend vs cycle*, *Type I / II error*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Les marchés et la presse réagissent souvent à un seul chiffre**, qui peut être largement du bruit.
- **Les décisions fondées sur du bruit coûtent cher** : changement de position, de politique, de stratégie.
- **Les banques centrales elles-mêmes regardent les tendances**, pas un chiffre isolé.
- **C'est une compétence centrale d'un bon analyste.**

## 4. Comment ça marche ⚙️

### Un exemple chiffré : l'emploi américain

Les créations d'emplois mensuelles aux États-Unis sont estimées par une enquête auprès d'entreprises ; l'office statistique indique lui-même que la variation mensuelle comporte une marge d'erreur : l'intervalle de confiance à 90 % est d'environ **±136 000 emplois** [à vérifier à la source]. Cela correspond à un écart-type d'environ 83 000 (136 000 ÷ 1,645).

Supposons, pour illustrer (chiffres fictifs), que le **vrai rythme de créations soit constant à 150 000 par mois** et que le bruit de mesure ait un écart-type de **100 000** :

- La probabilité qu'une publication affiche **moins de 100 000** est d'environ **31 %** (z = (100 − 150) ÷ 100 = −0,5).
- La probabilité qu'elle affiche **un chiffre négatif** est d'environ **7 %** (z = −1,5).

Autrement dit, **même sans aucun changement de tendance**, environ une publication sur trois peut paraître nettement décevante, et une sur quinze peut afficher des destructions d'emplois. Réagir à chaque « mauvais » chiffre serait donc une erreur.

### Les outils pour dégager le signal

1. **Lisser** : moyenne sur trois ou six mois. Exemple fictif : +250 000, +80 000, +190 000 → moyenne **173 000** ; la tendance est plus lisible que chaque mois pris isolément.
2. **Changer l'échelle de temps** : comparer avec le même mois de l'année précédente (glissement annuel) pour éliminer la saisonnalité (voir [Glissement annuel, mensuel, annualisé](/fondations/glissements) et [Données corrigées des variations saisonnières](/fondations/cvs)).
3. **Recouper** : une vraie tendance se voit dans plusieurs indicateurs (emploi, enquêtes, inscriptions au chômage, salaires).
4. **Regarder la composition** : un chiffre tiré par un seul secteur ou une seule région est plus fragile qu'une amélioration large.
5. **Connaître l'incertitude de chaque chiffre** (marge d'erreur, révisions habituelles) (voir [Révisions des données](/donnees-et-actualite/revisions)).
6. **Retirer les éléments exceptionnels** quand ils sont identifiés : grève, météo extrême, effet de calendrier, effet de base (voir [Effets de base](/macroeconomie/effets-de-base)). C'est la logique de l'inflation « sous-jacente » (voir [Inflation sous-jacente](/macroeconomie/inflation-sous-jacente)).

### Les sources de bruit

| Source | Exemple |
|---|---|
| **Échantillonnage** | une enquête auprès d'un échantillon d'entreprises ou de ménages |
| **Événements ponctuels** | ouragan, grève, fermeture d'usine, jours fériés, météo |
| **Saisonnalité mal corrigée** | effets de Pâques, des soldes, des vacances |
| **Arrondis** | une inflation passant de 3,0 % à 3,1 % peut être un arrondi |
| **Révisions** | première estimation corrigée ensuite |
| **Volatilité de marché** | un prix qui bouge de 1 % pour des raisons sans lien avec l'information du jour |

### Le dilemme : Type I et Type II

- **Faux positif** : voir un changement de tendance là où il n'y en a pas (bruit pris pour signal). On surréagit.
- **Faux négatif** : ne pas voir un vrai changement parce qu'on le prend pour du bruit. On réagit trop tard.

Il n'existe pas de règle parfaite. Plus on lisse, moins on est trompé par le bruit, mais plus on est lent à détecter un vrai retournement. Le bon réglage dépend de ton horizon et du coût de chaque erreur.

### Les critères pratiques pour juger un chiffre

1. **Est-il plus grand que l'incertitude habituelle ?** (marge d'erreur, écart-type historique des surprises)
2. **Est-il confirmé par d'autres indicateurs ?**
3. **Est-il durable ?** (se retrouve-t-il le mois suivant ?)
4. **Est-il large ?** (plusieurs secteurs, plusieurs régions)
5. **A-t-il une explication plausible et indépendante ?** (météo, grève…)

Plus il remplit de critères, plus il ressemble à un signal.

## 5. Exemples réels 🌍

- **Emploi américain** : des gros écarts d'un mois sur l'autre sont fréquents, souvent suivis de révisions significatives.
- **Inflation** : des variations d'un dixième de point d'un mois à l'autre sont souvent du bruit, mais trois mois consécutifs dans le même sens forment une tendance.
- **Marchés d'actions** : une baisse de 1 % en une séance est souvent sans signification durable ; une série de hausses des spreads de crédit et de baisses des indices peut signaler autre chose.

## 6. Passer à la pratique 🛠️

1. **Pour chaque indicateur que tu suis, note sa marge d'erreur ou son écart-type de surprise.**
2. **Calcule systématiquement une moyenne sur trois mois** à côté du chiffre mensuel.
3. **Demande-toi : si ce chiffre n'était que du bruit, serais-je surpris ?**
4. **Recoupe avec au moins deux autres indicateurs.**
5. **Attends une confirmation** avant de changer d'avis sur une tendance.
6. **Note tes erreurs** : quand as-tu pris du bruit pour du signal, et l'inverse ?

*Contenu éducatif, pas un conseil en investissement personnalisé. L'exemple chiffré est une illustration.*

## 7. Les erreurs classiques ⚠️

- **Faire un récit à partir d'un seul chiffre.**
- **Confondre variation et tendance.**
- **Ignorer la marge d'erreur et les révisions.**
- **Lisser tellement que l'on rate les retournements.**
- **Chercher du sens dans des variations de l'ordre de l'arrondi.**

## 8. Niveau expert 🎓

- **Modèles de signal.** Les modèles à composantes inobservables et le filtre de Kalman estiment une tendance cachée à partir de mesures bruitées ; ils sont utilisés par les banques centrales pour estimer le taux de chômage naturel ou le taux neutre (r*), avec une incertitude importante.
- **Rapport signal/bruit et horizon.** Le rapport signal/bruit s'améliore avec l'horizon : sur un mois, le bruit domine ; sur un an, la tendance est plus lisible.
- **Surinterprétation.** La psychologie nous pousse à voir des motifs dans le hasard (voir [Voir des figures partout](/analyse-technique/biais-des-figures)) ; discipline statistique et prudence sont des garde-fous.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Un chiffre = signal + bruit.
- Lisse, recoupe, attends.
- Connais la marge d'erreur de chaque indicateur.
- Garde des règles écrites contre la surréaction.

## Conclusion 🏁

Séparer le signal du bruit est la compétence qui protège le plus des erreurs d'analyse. Elle exige de la modestie devant chaque chiffre et de la méthode face à l'incertitude. Les marchés bougent au bruit ; l'analyste cherche la tendance.

À toi de jouer : prends douze mois de variations mensuelles d'un indicateur (emploi, inflation) et calcule la moyenne sur trois mois glissants. Quels mois « choquants » disparaissent une fois lissés, et lesquels résistent ?

## Sources 📚

- U.S. Bureau of Labor Statistics : notes sur la fiabilité statistique des estimations de l'emploi (intervalles de confiance).
- Nate Silver, *The Signal and the Noise* (2012).
- Daniel Kahneman, *Thinking, Fast and Slow* (2011) : chapitres sur les régularités illusoires et la loi des petits nombres.
- Banque centrale européenne et Réserve fédérale : notes méthodologiques sur l'estimation des variables inobservables.
