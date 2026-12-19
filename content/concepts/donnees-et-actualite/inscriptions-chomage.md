---
titre: "Inscriptions hebdomadaires au chômage"
emoji: "🧾"
anglais: "weekly jobless claims"
sousBranche: calendrier-et-indicateurs
ordre: 8
nature: indicateur
niveau: intermediaire
essentiel: false
resume: "Chaque jeudi, les États-Unis publient le nombre de personnes qui demandent pour la première fois l'allocation chômage. C'est l'indicateur le plus rapide du marché du travail : fondé sur des données administratives, peu bruité en tendance, utile pour détecter les retournements avant le rapport mensuel sur l'emploi."
prerequis: ["calendrier-economique", "taux-de-chomage"]
lies: ["nfp", "tensions-marche-du-travail", "indicateurs-avances", "signal-et-bruit", "cvs", "revisions", "tableau-de-bord", "types-de-chomage", "stabilisateurs-automatiques", "loi-d-okun", "enquetes-de-confiance"]
statut: redige
---

Imagine un guichet où les personnes qui viennent de perdre leur emploi viennent s'inscrire pour recevoir une allocation. Compter chaque semaine les nouveaux arrivants te donne une idée très précoce de l'état du marché du travail : si la file s'allonge, quelque chose se passe, bien avant que le rapport mensuel ne le confirme. Ce sont les **inscriptions hebdomadaires au chômage**.

## 1. C'est quoi ? 🧩

Aux États-Unis, le **département du Travail** publie chaque **jeudi à 8 h 30 (heure de New York)** les statistiques des demandes d'allocation chômage déposées auprès des États :

| Indicateur | Définition |
|---|---|
| **Inscriptions initiales** (*initial claims*) | nombre de personnes qui déposent une **première demande** d'allocation pendant la semaine |
| **Inscriptions continues** (*continuing claims*) | nombre de personnes qui **continuent** à percevoir l'allocation (publiées avec une semaine de retard) |
| **Moyenne sur quatre semaines** | moyenne mobile des inscriptions initiales, qui lisse le bruit |
| **Taux de chômage assuré** | allocataires divisés par la population couverte par l'assurance chômage |

Le chiffre le plus suivi est le nombre d'**inscriptions initiales**, corrigé des variations saisonnières. Ce n'est pas le nombre de chômeurs : c'est le **flux de nouveaux entrants** dans le système d'allocation.

> **En langage de pro :** *initial jobless claims*, *continuing claims*, *4-week moving average*, *insured unemployment*, *layoffs*, *seasonal adjustment*, *high-frequency indicator*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **C'est l'indicateur le plus rapide** du marché du travail américain : une semaine de délai.
- **Il anticipe les retournements** : les inscriptions initiales commencent souvent à monter avant la hausse du taux de chômage.
- **Il repose sur des données administratives** (comptage réel de demandes), non sur un échantillon d'enquête : le bruit d'échantillonnage est faible.
- **Il se combine au rapport sur l'emploi** (voir [Rapport sur l'emploi américain (NFP)](/donnees-et-actualite/nfp)).

## 4. Comment ça marche ⚙️

### Les repères de niveau

Selon les périodes, les inscriptions initiales se situent à des niveaux très différents :

| Situation | Niveau typique (ordre de grandeur) |
|---|---|
| **Marché du travail tendu** | de l'ordre de 200 000 à 250 000 par semaine |
| **Marché en ralentissement** | tendance vers 300 000 et plus |
| **Récession** | plusieurs centaines de milliers, parfois plus de 600 000 (2008-2009) |
| **Pandémie de 2020** | plus de six millions en une semaine au pic |

[à vérifier à la source : ces niveaux dépendent de la taille de la population active et des règles d'éligibilité.] La croissance de la population active et la proportion de travailleurs couverts ont évolué ; un même nombre d'inscriptions représente aujourd'hui un risque moindre qu'il y a quarante ans, en proportion de l'emploi.

### Lire la moyenne sur quatre semaines

Le chiffre hebdomadaire est volatil. On lit plutôt la **moyenne sur quatre semaines**.

**Exemple.** Quatre semaines successives : 215 000, 225 000, 240 000, 230 000. La moyenne sur quatre semaines est (215 + 225 + 240 + 230) ÷ 4 = **227 500**. Si une cinquième semaine affiche 260 000, la moyenne glissante devient (225 + 240 + 230 + 260) ÷ 4 = 238 750 : la tendance se dégrade progressivement, ce qu'un chiffre isolé ne montre pas.

### Les sources de bruit

1. **Corrections saisonnières** : les semaines de fin d'année, les jours fériés, la rentrée scolaire et les arrêts annuels de l'automobile (juillet) créent des distorsions ; les chiffres bruts ne sont pas comparables d'une semaine à l'autre.
2. **Événements ponctuels** : ouragans, grèves, fermetures d'usines, licenciements massifs dans un État.
3. **Fraude et procédures** : des vagues de demandes frauduleuses ou des changements administratifs dans un État peuvent faire bondir un chiffre (cas de la période post-pandémie) [à vérifier à la source].
4. **Revisions** : le chiffre de la semaine précédente est révisé.

### Les limites de l'indicateur

- **Il ne mesure que les licenciements** : ni les embauches ni la durée de recherche d'emploi. Un marché peut afficher peu de licenciements et peu d'embauches (marché « gelé »).
- **Il ne couvre que les demandeurs éligibles** : les travailleurs indépendants, les nouveaux entrants sur le marché du travail et ceux qui ne sont pas éligibles n'y figurent pas.
- **Les inscriptions continues** reflètent la difficulté à retrouver un emploi, ce qui complète l'information.

### Comment s'en servir avec le rapport mensuel

Le rapport sur l'emploi du premier vendredi du mois donne une mesure large mais avec une marge d'erreur ; les inscriptions hebdomadaires donnent des **indices continus**. Une hausse durable des inscriptions initiales, associée à une hausse des inscriptions continues, est un signal d'alerte plus solide que chacune isolément. Inversement, des inscriptions stables et basses confortent une lecture de marché de l'emploi solide.

### Quelque chose de semblable ailleurs ?

La plupart des pays n'ont pas d'indicateur hebdomadaire aussi rapide. En **France**, le nombre de demandeurs d'emploi inscrits est publié par trimestre par l'autorité en charge de l'emploi et le ministère du Travail ; en **Allemagne**, l'Agence fédérale pour l'emploi publie des chiffres mensuels. La comparaison internationale doit tenir compte des définitions et des règles d'indemnisation (voir [Les types de chômage](/macroeconomie/types-de-chomage)).

## 5. Exemples réels 🌍

- **Mars 2020** : les inscriptions initiales ont explosé en quelques semaines, un signal visible bien avant le rapport mensuel.
- **2008** : la hausse progressive des inscriptions initiales a accompagné l'entrée en récession.
- **2022-2023** : des inscriptions basses et stables ont confirmé la solidité du marché du travail malgré le resserrement monétaire.

## 6. Passer à la pratique 🛠️

1. **Chaque jeudi, note** l'inscription initiale, la moyenne sur quatre semaines et les inscriptions continues.
2. **Compare à son plus bas du cycle** : une hausse durable de l'ordre de quelques dizaines de milliers est à surveiller.
3. **Distingue bruit et tendance** : une seule semaine ne suffit jamais.
4. **Croise avec le rapport mensuel et les enquêtes** (voir [Indices PMI et ISM](/donnees-et-actualite/pmi-ism)).
5. **Intègre l'indicateur à ton tableau de bord** (voir [Tableau de bord macro personnel](/donnees-et-actualite/tableau-de-bord)).
6. **Cherche la raison** de tout pic : événement local ou tendance nationale ?

*Contenu éducatif, pas un conseil en investissement personnalisé. Les niveaux de référence sont des ordres de grandeur à vérifier à la source.*

## 7. Les erreurs classiques ⚠️

- **Lire un chiffre hebdomadaire isolé.**
- **Confondre inscriptions et nombre de chômeurs.**
- **Ignorer la correction saisonnière** et les périodes sensibles.
- **Oublier que les inscriptions ne reflètent pas les embauches.**
- **Comparer les niveaux sans tenir compte de la population couverte.**

## 8. Niveau expert 🎓

- **Pouvoir prédictif.** Les inscriptions initiales ont historiquement un pouvoir avancé sur la récession ; des modèles utilisent leur variation sur plusieurs semaines comme composante d'indicateurs avancés.
- **Données d'État par État.** Les données par État permettent de localiser les chocs sectoriels ou régionaux.
- **Comparaison avec des données alternatives.** Les offres d'emploi en ligne, les données de paie de prestataires privés et les enquêtes sur les licenciements complètent l'information, avec leurs propres biais.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Jeudi 8 h 30 : rendez-vous hebdomadaire.
- Moyenne sur quatre semaines, jamais un chiffre seul.
- Licenciements, pas embauches.
- Combine avec le rapport mensuel.

## Conclusion 🏁

Les inscriptions hebdomadaires au chômage sont un petit indicateur au grand intérêt : rapide, fondé sur des comptages réels et utile pour détecter les retournements. Utilisé avec discipline, il ajoute une dimension de fréquence qui manque aux indicateurs mensuels.

À toi de jouer : retrace les inscriptions initiales sur les deux dernières années, calcule la moyenne sur quatre semaines et compare à son plus bas du cycle. La tendance est-elle stable, haussière ou baissière ?

## Sources 📚

- U.S. Department of Labor, Employment and Training Administration : *Unemployment Insurance Weekly Claims* (communiqué hebdomadaire et notes méthodologiques).
- Banque de réserve fédérale de Saint-Louis (FRED) : séries ICSA et CCSA.
- Federal Reserve Bank of New York et autres banques de réserve fédérale : travaux sur les indicateurs hebdomadaires.
- Agence fédérale pour l'emploi (Allemagne), ministère du Travail (France) : statistiques de demandeurs d'emploi.
