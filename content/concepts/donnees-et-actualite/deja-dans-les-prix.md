---
titre: "Déjà dans les prix (priced in)"
emoji: "💭"
anglais: "priced in"
sousBranche: analyser-l-actualite
ordre: 3
nature: theorie
niveau: intermediaire
essentiel: true
resume: "Quand une nouvelle est attendue, les prix l'ont déjà intégrée : elle ne les fait plus bouger, ou seulement par la part de surprise. « C'est déjà dans les prix » n'est utile que si l'on peut mesurer ce qui est attendu, avec les contrats à terme, les options ou le consensus."
prerequis: ["consensus-et-surprise"]
lies: ["consensus-et-surprise", "rumeur-et-nouvelle", "probabilites-de-taux", "efficience-des-marches", "debat-efficience", "flux-et-positionnement", "calendrier-economique", "chaine-de-causalite", "signal-et-bruit", "forward-guidance", "pensee-probabiliste"]
statut: redige
---

Imagine que tu sois invité à une fête surprise dont tout le monde connaît déjà l'existence. Quand la personne fêtée entre, personne ne crie de surprise : tout le monde s'y attendait. Si elle n'entre jamais, en revanche, l'étonnement est total. Les marchés se comportent ainsi : ce qui est attendu est « déjà dans les prix » ; ce qui change vraiment les prix, c'est l'écart avec l'attente.

## 1. C'est quoi ? 🧩

L'expression **« déjà dans les prix »** (*priced in*) signifie que **le prix d'un actif reflète déjà une information, parce que les investisseurs l'attendaient**. Lorsque l'information se confirme, le prix bouge peu ; lorsqu'elle diffère de l'attente, il bouge en proportion de l'écart.

Le raisonnement central :

> **Réaction du prix ≈ nouvelle réelle − nouvelle attendue**

Pour appliquer cette logique, il faut connaître **ce qui est attendu**, c'est-à-dire savoir le mesurer.

> **En langage de pro :** *priced in*, *expectations*, *surprise*, *discounting*, *implied probability*, *buy the rumour sell the news*, *positioning*, *market-implied*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Elle explique pourquoi un marché peut baisser sur une « bonne nouvelle »** (elle était attendue en mieux) ou monter sur une « mauvaise » (elle était attendue pire).
- **Elle évite de réagir à l'actualité comme un lecteur de journal**, en regardant la nouvelle sans l'attente.
- **Elle est la base de la lecture des décisions de banques centrales, des résultats d'entreprises et des élections.**
- **Elle sépare l'analyse de l'information de l'analyse de l'écart d'information.**

## 4. Comment ça marche ⚙️

### Un exemple : une décision de banque centrale

Les marchés de taux permettent de lire la **probabilité attendue** d'une décision (voir [Probabilités de taux implicites](/monnaie-et-taux/probabilites-de-taux)). Supposons (chiffres illustratifs) une probabilité implicite de **80 %** d'une baisse de 25 points de base (0,25 %) à la prochaine réunion et de 20 % de statu quo.

- **Taux de variation attendu** : 0,80 × (−25) + 0,20 × 0 = **−20 points de base**.
- **Si la banque centrale baisse de 25** : la surprise est −25 − (−20) = **−5 points de base**, très faible. Les taux et le marché réagissent peu.
- **Si la banque centrale ne bouge pas** : la surprise est 0 − (−20) = **+20 points de base**, importante. Les taux montent, la monnaie s'apprécie, les actions peuvent réagir à la déception.

Une baisse « bonne pour l'économie » est donc presque sans effet quand elle était attendue ; son absence est un événement.

### Comment mesurer ce qui est attendu

| Domaine | Instrument d'anticipation |
|---|---|
| **Statistiques macro** | consensus des économistes (voir [Consensus et surprise](/donnees-et-actualite/consensus-et-surprise)) |
| **Décision de banque centrale** | contrats à terme sur les taux courts, indices de swaps (voir [Probabilités de taux implicites](/monnaie-et-taux/probabilites-de-taux)) |
| **Résultats d'entreprise** | consensus de bénéfices, **mouvement implicite des options** (ampleur de la variation que les options anticipent le jour de la publication) |
| **Élections ou événements binaires** | cotes de paris, marchés d'options, sondages, spreads |
| **Positionnement** | rapports d'engagements (par exemple CFTC), flux de fonds, positions courtes (voir [Flux et positionnement](/marches-et-instruments/flux-et-positionnement)) |

### Pourquoi « déjà dans les prix » n'est pas une conclusion

Dire « c'est déjà dans les prix » sans le prouver ne prouve rien. Il faut montrer **quelle attente** est incorporée et la comparer au scénario réel :

- **Une attente partielle** : le marché peut avoir intégré 60 % d'une hausse de taux, pas 100 %.
- **Une attente erronée** : si tout le monde se trompe dans le même sens, la correction peut être violente.
- **Un positionnement extrême** : si les investisseurs sont déjà tous positionnés dans un sens, une bonne nouvelle peut manquer d'acheteurs supplémentaires.
- **Une asymétrie** : les risques extrêmes (queues de distribution) sont rarement correctement valorisés.

### « Acheter la rumeur, vendre la nouvelle »

L'adage résume un comportement observé : un actif monte à l'approche d'un événement attendu, puis baisse quand il se produit, car l'achat des anticipateurs est terminé et ceux-ci prennent leurs profits (voir [« Acheter la rumeur, vendre la nouvelle »](/donnees-et-actualite/rumeur-et-nouvelle)). Ce n'est pas une loi : parfois l'événement justifie la poursuite de la hausse.

### Lien avec l'efficience des marchés

L'idée découle de l'**hypothèse d'efficience** : les prix intègrent l'information disponible. Selon cette hypothèse, aucune stratégie fondée sur des informations publiques ne bat durablement le marché. Les critiques soulignent que les investisseurs ne sont pas toujours rationnels et que les anticipations ne sont pas toujours cohérentes (voir [Les marchés sont-ils efficients ?](/histoire-et-cadre/debat-efficience)). Ce qui est vrai de façon robuste : **les nouvelles anticipées bougent peu les prix, les nouvelles inattendues les bougent beaucoup**.

### Une méthode en quatre temps

1. **Identifier l'attente** (consensus, prix implicite, options).
2. **Définir les scénarios** et la surprise correspondante pour chacun.
3. **Évaluer le positionnement** : qui est déjà acheteur, qui est vendeur ?
4. **Décider** si l'écart entre attente et scénario réaliste est assez grand pour agir.

## 5. Exemples réels 🌍

- **Hausses de taux annoncées à l'avance** : lorsque la banque centrale a prévenu longtemps à l'avance (*forward guidance*), la décision effective a souvent peu bougé les marchés (voir [Forward guidance](/monnaie-et-taux/forward-guidance)).
- **Résultats d'entreprises** : un bénéfice supérieur au consensus peut s'accompagner d'une baisse de l'action si les prévisions de l'entreprise déçoivent ou si le marché espérait plus.
- **Élections** : les marchés ajustent leurs prix avant le vote en fonction des sondages ; le résultat attendu bouge peu les prix, le résultat surprenant fortement (voir [Élections et risque politique](/geopolitique/elections-et-marches)).

## 6. Passer à la pratique 🛠️

1. **Avant un événement, écris l'attente du marché** et sa source.
2. **Écris trois scénarios** avec leur surprise et ta réaction attendue.
3. **Regarde le positionnement** (rapports de positions, volatilité implicite).
4. **Compare le mouvement observé avant l'événement** : si le prix a déjà beaucoup bougé, une partie est intégrée.
5. **Après l'événement, note la réaction** et compare à tes scénarios.
6. **N'emploie pas l'expression « déjà dans les prix »** sans preuve chiffrée.

*Contenu éducatif, pas un conseil en investissement personnalisé. L'exemple de la section 4 est illustratif.*

## 7. Les erreurs classiques ⚠️

- **Confondre bonne nouvelle et hausse de prix.**
- **Dire « c'est dans les prix » sans l'avoir mesuré.**
- **Ignorer le positionnement** des autres investisseurs.
- **Penser que les marchés intègrent toujours parfaitement l'information.**
- **Réagir à l'événement alors que le mouvement a eu lieu avant.**

## 8. Niveau expert 🎓

- **Mesure sous probabilité neutre au risque.** Les probabilités tirées des prix de marché sont « neutres au risque » : elles mélangent probabilité réelle et prime de risque, et peuvent donc s'écarter des fréquences réelles (surtout pour les événements extrêmes).
- **Information partielle et apprentissage.** Les prix évoluent avec l'arrivée d'information, qui s'incorpore progressivement ; la vitesse dépend de la liquidité et du nombre d'investisseurs informés.
- **Surréaction et sous-réaction.** Des études documentent des cas de sous-réaction (le prix ajuste trop lentement, d'où une tendance après annonce) et de surréaction (le prix dépasse puis revient), selon les marchés et les horizons.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Un prix ne réagit qu'à l'inattendu.
- Mesure l'attente avant de juger la nouvelle.
- Surveille le positionnement.
- Prouve « priced in » par des chiffres.

## Conclusion 🏁

« Déjà dans les prix » est l'une des idées les plus utiles et les plus mal utilisées de la finance. Elle ne dit pas que les marchés sont parfaits, mais que l'information utile est l'écart avec l'attente. L'investisseur qui prend l'habitude de mesurer cette attente lit l'actualité d'une tout autre manière.

À toi de jouer : choisis une prochaine décision de banque centrale et note la probabilité de chaque issue lue dans les marchés de taux. Quelle serait la surprise dans chaque scénario, et laquelle te semble la plus sous-estimée ?

## Sources 📚

- Eugene Fama, « Efficient Capital Markets: A Review of Theory and Empirical Work », *Journal of Finance*, 1970.
- Ben Bernanke et Kenneth Kuttner, « What Explains the Stock Market's Reaction to Federal Reserve Policy? », *Journal of Finance*, 2005.
- Bourses de produits dérivés (CME Group) : outils de lecture des probabilités de taux ; fournisseurs de données d'options sur actions.
- Robert Shiller, *Irrational Exuberance* (2000) pour les limites de l'efficience.
