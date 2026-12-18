---
titre: "Règle de Taylor"
emoji: "📏"
anglais: "Taylor rule"
sousBranche: politique-monetaire
ordre: 12
nature: theorie
niveau: expert
essentiel: false
resume: "Une formule qui suggère un niveau « logique » de taux directeur selon l'inflation et l'état de l'économie."
prerequis: ["taux-directeur", "inflation", "output-gap", "taux-neutre"]
lies: ["taux-neutre", "output-gap", "taux-directeur", "mandat", "nairu", "fed", "probabilites-de-taux"]
statut: redige
---

Imagine un thermostat intelligent qui calcule automatiquement la bonne température de chauffage en fonction de deux informations : la température dans la pièce et l'humidité. Pour les banques centrales, l'économiste John Taylor a proposé en 1993 un « thermostat » de ce type : une formule qui suggère le bon niveau de taux d'intérêt en fonction de l'inflation et de l'état de l'économie. C'est la **règle de Taylor**.

## 1. C'est quoi ? 🧩

La **règle de Taylor** est **une formule qui donne un taux directeur indicatif** à partir de deux écarts :

- l'écart entre l'**inflation** et son **objectif** ;
- l'**écart de production** entre le PIB réel et le PIB potentiel (voir [Écart de production](/macroeconomie/output-gap)).

Sa version la plus connue :

**taux directeur = taux neutre réel + inflation + 0,5 × (inflation − objectif) + 0,5 × (écart de production)**

> **En langage de pro :** *Taylor rule*, *policy rule*, *reaction function* (fonction de réaction).

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elle sert de repère** pour juger si une banque centrale est trop restrictive ou trop accommodante.
- **Elle résume la fonction de réaction** d'une banque centrale : comment elle réagit à l'inflation et à l'activité.
- **Elle a influencé la pratique** de nombreuses banques centrales et la recherche économique.

## 4. Comment ça marche ⚙️

### Des exemples chiffrés

Avec un taux neutre réel de 0,5 % et un objectif d'inflation de 2 % :

| Inflation | Écart de production | Taux suggéré |
|---|---|---|
| 4 % | + 1 % | 0,5 + 4 + 0,5 × 2 + 0,5 × 1 = **6 %** |
| 2 % | − 2 % | 0,5 + 2 + 0 − 1 = **1,5 %** |
| 1 % | − 4 % | 0,5 + 1 − 0,5 − 2 = **− 1 %** |

Dans le dernier cas, la règle suggère un taux **négatif**. Comme les banques centrales ne peuvent pas descendre très en dessous de zéro, elles ont recours à d'autres outils (voir [Taux négatifs](/monnaie-et-taux/taux-negatifs) et [QE et QT](/monnaie-et-taux/qe-qt)).

Dans sa version de 1993, Taylor utilisait un taux neutre réel de **2 %** et un objectif d'inflation de 2 % : avec une inflation à l'objectif et une économie à son potentiel, le taux suggéré était de **4 %**.

### Le principe de Taylor

La règle implique qu'une hausse de 1 point de l'inflation entraîne une hausse **de plus de 1 point** du taux directeur (ici 1,5 point). Ainsi, le **taux réel** augmente quand l'inflation monte, ce qui freine l'économie. Si la banque centrale réagissait moins que l'inflation, le taux réel baisserait et l'inflation risquerait de s'emballer, comme dans les années 1970.

### Les limites

- **Les ingrédients sont incertains** : le taux neutre et l'écart de production ne s'observent pas (voir [Taux neutre](/monnaie-et-taux/taux-neutre)).
- **Le choix de l'indice d'inflation** change le résultat.
- **Elle ignore la stabilité financière**, les chocs d'offre et les délais de transmission.

## 5. Exemples réels 🌍

- **L'article fondateur.** John Taylor a montré en 1993 que sa règle décrivait assez bien les décisions de la Fed entre 1987 et 1992.
- **Le débat sur 2003-2005.** Taylor a soutenu que la Fed avait maintenu des taux trop bas par rapport à sa règle au début des années 2000, ce qui aurait contribué à la bulle immobilière. Ben Bernanke a contesté cette lecture, en soulignant l'importance du choix des données.
- **2021-2022.** De nombreuses versions de la règle indiquaient que les taux directeurs étaient très en dessous du niveau suggéré par l'inflation, ce qui a nourri les critiques sur le retard des banques centrales.

## 6. Passer à la pratique 🛠️

1. **Calcule une règle de Taylor simple** avec l'inflation sous-jacente, une estimation de l'écart de production et du taux neutre.
2. **Compare le résultat au taux directeur actuel.**
3. **Teste plusieurs hypothèses** : le résultat change beaucoup selon les estimations.
4. **Utilise-la comme repère**, pas comme une prévision mécanique. La Fed d'Atlanta propose un outil en ligne pour comparer plusieurs versions.

## 7. Les erreurs classiques ⚠️

- **Prendre le résultat pour le « bon » taux unique.**
- **Oublier l'incertitude** sur le taux neutre et l'écart de production.
- **Croire que les banques centrales suivent la règle à la lettre** : elles l'utilisent parmi de nombreux autres indicateurs.

## 8. Niveau expert 🎓

- **Les règles et la discrétion.** Le débat oppose ceux qui veulent que les banques centrales suivent des règles explicites, pour plus de prévisibilité et de crédibilité, et ceux qui préfèrent une discrétion encadrée pour réagir aux situations imprévues. Des propositions de loi américaines ont envisagé d'obliger la Fed à comparer ses décisions à une règle de référence.
- **Les variantes.** Il existe de nombreuses versions : coefficient plus élevé sur l'activité (règle « équilibrée » de 1999), lissage des taux pour éviter les à-coups, utilisation de l'inflation anticipée plutôt que passée, ou de l'écart de chômage (voir [NAIRU](/macroeconomie/nairu)) au lieu de l'écart de production.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Taux suggéré = taux neutre + inflation + 0,5 × écart d'inflation + 0,5 × écart de production.
- Le taux directeur doit réagir plus que l'inflation (principe de Taylor).
- Résultat très sensible aux hypothèses.
- Un repère utile, pas une recette.

## Conclusion 🏁

La règle de Taylor est le thermostat de référence de la politique monétaire. Elle ne dicte pas les décisions des banques centrales, mais elle aide à juger si elles sont en avance ou en retard. Savoir la calculer, c'est disposer d'un repère simple et puissant pour analyser les taux.

À toi de jouer : avec l'inflation sous-jacente actuelle de la zone euro, un taux neutre réel de 0,5 % et un écart de production nul, calcule le taux suggéré et compare-le au taux de dépôt de la BCE.

## Sources 📚

- John B. Taylor, « Discretion versus Policy Rules in Practice », *Carnegie-Rochester Conference Series on Public Policy*, 1993.
- John B. Taylor, *Getting Off Track* (2009).
- Ben S. Bernanke, « Monetary Policy and the Housing Bubble », discours, janvier 2010.
- Fed d'Atlanta : *Taylor Rule Utility*.
