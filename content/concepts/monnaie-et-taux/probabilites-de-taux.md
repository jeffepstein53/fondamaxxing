---
titre: "Probabilités de taux implicites"
emoji: "🎲"
anglais: "market-implied rate probabilities"
sousBranche: politique-monetaire
ordre: 9
nature: indicateur
niveau: intermediaire
essentiel: true
resume: "Les prix des contrats à terme sur les taux révèlent ce que le marché attend des prochaines décisions des banques centrales, sous forme de probabilités."
prerequis: ["taux-directeur", "futures"]
lies: ["lire-un-communique", "hawkish-dovish", "dot-plot", "consensus-et-surprise", "deja-dans-les-prix", "pivot", "courbe-des-taux"]
statut: redige
---

Imagine un grand tableau d'affichage où des milliers d'investisseurs parient, avec leur propre argent, sur la prochaine décision de la banque centrale. Si les paris se répartissent à 70 % pour une baisse et à 30 % pour un statu quo, tu as une photographie très précise de ce que le marché attend. Ce tableau existe : ce sont les **probabilités de taux implicites**, calculées à partir des prix des marchés de taux.

## 1. C'est quoi ? 🧩

Les **probabilités de taux implicites**, ce sont **les chances, déduites des prix de marché, que la banque centrale relève, maintienne ou baisse ses taux** lors d'une prochaine réunion.

On les calcule à partir de produits financiers dont le prix dépend du niveau futur des taux courts :

- **Les contrats à terme sur le taux des fonds fédéraux** (*fed funds futures*), pour la Fed (voir [Contrats à terme (futures)](/marches-et-instruments/futures)) ;
- **Les swaps indexés sur le taux au jour le jour** (OIS), notamment sur l'€STR pour la BCE (voir [Swaps](/marches-et-instruments/swaps)).

> **En langage de pro :** *market-implied probabilities*, *pricing*, *OIS*, *fed funds futures*. L'outil le plus connu est le *CME FedWatch Tool*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Ce qui fait bouger les marchés, c'est la surprise** par rapport à ce qui est déjà anticipé (voir [Déjà dans les prix](/donnees-et-actualite/deja-dans-les-prix)).
- **Les banques centrales surveillent elles-mêmes ces probabilités** et évitent souvent de surprendre fortement les marchés.
- **C'est un outil de travail quotidien** des gérants, des traders et des économistes.

## 4. Comment ça marche ⚙️

### Le principe, avec un exemple simple

Le contrat à terme sur le taux des fonds fédéraux cote **100 moins le taux moyen attendu** sur le mois concerné.

- Supposons que la fourchette actuelle de la Fed soit de 4,25 % à 4,50 % (milieu : **4,375 %**).
- Le contrat du mois qui suit la prochaine réunion cote **95,75**, ce qui implique un taux attendu de 100 − 95,75 = **4,25 %**.
- Une baisse de 0,25 point ramènerait le taux à 4,125 %. Le marché attend une baisse de 0,125 point, soit la moitié d'une baisse complète : la probabilité implicite d'une baisse est d'environ **50 %**.
- Si le contrat cotait 95,69 (taux implicite 4,31 %), la probabilité serait d'environ **26 %**.

Les outils comme le CME FedWatch font ce calcul automatiquement, en tenant compte des dates exactes des réunions.

### Lire la trajectoire

Au-delà de la prochaine réunion, les marchés « intègrent » une **trajectoire** de taux : combien de baisses ou de hausses d'ici la fin de l'année, et où les taux devraient s'établir dans deux ans. On compare souvent cette trajectoire à celle annoncée par la banque centrale (par exemple le graphique à points de la Fed, voir [Dot plot](/monnaie-et-taux/dot-plot)).

## 5. Exemples réels 🌍

- **2022.** Au début de l'année, les marchés anticipaient quelques hausses modestes de la Fed ; ils ont dû réviser à plusieurs reprises leurs attentes à mesure que l'inflation surprenait à la hausse, ce qui a provoqué de fortes baisses des obligations.
- **Les attentes de baisses de 2024.** Début 2024, les marchés anticipaient jusqu'à six ou sept baisses de taux de la Fed dans l'année ; finalement, la Fed n'a commencé à baisser qu'en septembre, et les anticipations ont été fortement corrigées en cours de route [à vérifier à la source].
- **Les banques centrales et la surprise.** La Fed et la BCE préparent souvent les marchés à leurs décisions par des discours, pour que les probabilités implicites soient élevées avant la réunion.

## 6. Passer à la pratique 🛠️

1. **Avant chaque réunion**, consulte les probabilités implicites (CME FedWatch pour la Fed ; analyses de marché sur les OIS pour la BCE).
2. **Compare-les à ton propre scénario** et à ce que dit la banque centrale.
3. **Après la décision**, observe comment la trajectoire anticipée a bougé : c'est souvent plus important que la décision du jour.
4. **Relie à la courbe des taux** : les taux à deux ans reflètent largement ces anticipations (voir [Courbe des taux](/monnaie-et-taux/courbe-des-taux)).

## 7. Les erreurs classiques ⚠️

- **Prendre ces probabilités pour une prévision certaine** : elles changent vite avec les données.
- **Oublier les primes de risque** : les prix de marché ne reflètent pas uniquement les anticipations pures.
- **Confondre la probabilité de la prochaine réunion** et la trajectoire sur l'année.

## 8. Niveau expert 🎓

- **Les primes de terme dans les contrats.** Pour les échéances éloignées, les prix des contrats contiennent une prime de risque, ce qui biaise les probabilités implicites. Les économistes des banques centrales les corrigent avec des modèles (voir [Prime de terme](/monnaie-et-taux/prime-de-terme)).
- **Les options sur taux.** Les options sur les contrats à terme permettent d'estimer non seulement la probabilité moyenne, mais toute la distribution des scénarios anticipés, y compris les scénarios extrêmes.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Les prix des contrats sur taux révèlent les attentes du marché.
- Ce qui compte, c'est la surprise par rapport à ces attentes.
- Regarde la trajectoire sur l'année, pas seulement la prochaine réunion.
- Ce sont des probabilités changeantes, pas des certitudes.

## Conclusion 🏁

Les probabilités de taux implicites sont la boussole du marché pour les banques centrales. Les consulter avant chaque réunion, c'est savoir ce qui est déjà dans les prix et donc ce qui pourrait vraiment surprendre.

À toi de jouer : consulte le CME FedWatch Tool et note la probabilité d'une baisse de taux lors de la prochaine réunion de la Fed.

## Sources 📚

- CME Group : *FedWatch Tool*, méthodologie.
- Réserve fédérale : FOMC, calendrier des réunions.
- BCE : statistiques de l'€STR.
- Fed de New York : enquêtes auprès des acteurs du marché (*Survey of Market Expectations*).
