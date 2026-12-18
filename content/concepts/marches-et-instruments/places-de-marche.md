---
titre: "Les places de marché (Bourses, gré à gré)"
emoji: "🏛️"
anglais: "trading venues: exchanges and OTC markets"
sousBranche: fonctionnement
ordre: 4
nature: concept
niveau: intermediaire
essentiel: false
resume: "Euronext, NYSE, Nasdaq, marchés de gré à gré : où et comment s'échangent réellement les actifs financiers, et pourquoi ça change les coûts et les risques."
prerequis: ["primaire-secondaire"]
lies: ["carnet-d-ordres", "teneurs-de-marche", "liquidite-de-marche", "trading-algorithmique", "produit-derive", "regulateurs"]
statut: redige
---

Imagine deux façons de vendre ta vieille guitare. Tu peux aller dans une salle des ventes organisée, avec des règles, un commissaire-priseur et des prix affichés. Ou tu peux la vendre directement à un ami, au prix que vous fixez entre vous. Les marchés financiers fonctionnent aussi de ces deux façons : les **Bourses**, organisées et transparentes, et les marchés **de gré à gré**, où les intermédiaires négocient directement entre eux.

## 1. C'est quoi ? 🧩

Une **place de marché** est **le lieu, aujourd'hui presque toujours électronique, où se rencontrent acheteurs et vendeurs**.

| Type | Fonctionnement | Exemples |
|---|---|---|
| **Bourse (marché réglementé)** | règles communes, carnet d'ordres central, prix publics | Euronext (Paris, Amsterdam, Bruxelles, Milan…), NYSE, Nasdaq, Deutsche Börse, Tokyo, Hong Kong, Shanghai |
| **Plateformes alternatives** | systèmes multilatéraux concurrents des Bourses | MTF en Europe, certaines plateformes électroniques |
| **Gré à gré** (*OTC*) | négociation directe entre deux parties, souvent par l'intermédiaire de banques | marché des changes, une grande partie des obligations et des dérivés |

> **En langage de pro :** *exchange*, *regulated market*, *MTF* (*multilateral trading facility*), *OTC* (*over the counter*), *dark pool*, *clearing house* (chambre de compensation).

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **La transparence des prix** dépend du type de marché : en Bourse, tout le monde voit les prix ; de gré à gré, beaucoup moins.
- **Le risque de contrepartie** est différent : en Bourse, une chambre de compensation garantit la bonne fin des opérations.
- **Les coûts et la liquidité** varient selon les places.

## 4. Comment ça marche ⚙️

### La Bourse

1. Les investisseurs passent leurs ordres via un intermédiaire (courtier, banque).
2. Les ordres arrivent dans le **carnet d'ordres** de la Bourse, où ils sont confrontés (voir [Le carnet d'ordres](/marches-et-instruments/carnet-d-ordres)).
3. Une **chambre de compensation** s'interpose entre acheteur et vendeur, et garantit que chacun reçoit ce qui est dû.
4. Le **règlement-livraison** échange définitivement les titres contre l'argent, quelques jours plus tard (aux États-Unis, en un jour ouvré depuis mai 2024 ; en Europe, le passage à un jour est prévu pour octobre 2027) [à vérifier à la source].

### Le gré à gré

Les opérations sont négociées directement entre deux parties, souvent par téléphone ou via des plateformes électroniques bilatérales. Le marché des changes, le plus grand du monde, fonctionne essentiellement de gré à gré (voir [Taux de change](/monnaie-et-taux/taux-de-change)).

Après 2008, les autorités ont imposé que de nombreux dérivés de gré à gré standardisés passent par des chambres de compensation et soient déclarés à des référentiels centraux, pour réduire le risque systémique (voir [Risque systémique et macroprudentiel](/monnaie-et-taux/risque-systemique)).

### Les horaires

À Paris, la séance d'Euronext se déroule de 9 h à 17 h 30, précédée et suivie de phases d'enchères (*fixing*) à l'ouverture et à la clôture. Les marchés des changes, eux, fonctionnent presque 24 heures sur 24 en semaine.

## 5. Exemples réels 🌍

- **Les plus grandes Bourses.** Le NYSE et le Nasdaq, à New York, sont les plus grandes Bourses du monde par la valeur des sociétés cotées ; Euronext est la première Bourse européenne [à vérifier à la source : World Federation of Exchanges].
- **La fragmentation après MiF.** La directive européenne MiF de 2007 a mis fin au monopole des Bourses nationales et permis l'apparition de plateformes concurrentes, ce qui a fragmenté les échanges d'actions en Europe.
- **Les plateformes sombres.** Une partie des échanges se fait sur des plateformes où les ordres ne sont pas visibles avant exécution (*dark pools*), utilisées par les grands investisseurs pour ne pas révéler leurs intentions.

## 6. Passer à la pratique 🛠️

1. **Vérifie où est coté le titre** que tu veux acheter, et dans quelle monnaie.
2. **Évite de passer des ordres en dehors des heures de forte liquidité.**
3. **Pour les produits de gré à gré**, renseigne-toi sur le risque de contrepartie.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Croire que tous les titres s'échangent en Bourse** : la majorité des obligations et des dérivés s'échangent de gré à gré.
- **Oublier les frais liés à une place étrangère** (change, frais de courtage plus élevés).
- **Négliger le décalage horaire** des marchés étrangers.

## 8. Niveau expert 🎓

- **La compensation centrale.** En se plaçant entre acheteurs et vendeurs, les chambres de compensation réduisent le risque de contrepartie, mais concentrent le risque en un point : leur solidité est devenue un enjeu de stabilité financière.
- **La structure du marché américain.** Aux États-Unis, une grande part des ordres des particuliers est exécutée hors Bourse par des grossistes, qui rémunèrent les courtiers pour ce flux d'ordres (*payment for order flow*). Cette pratique, à l'origine du modèle des courtiers « sans frais », fait débat ; l'Union européenne a décidé de l'interdire à partir de 2026 [à vérifier à la source].

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Bourse : organisée, transparente, garantie par une chambre de compensation.
- Gré à gré : négociation directe, moins transparente.
- Les horaires et la place de cotation comptent.
- Après 2008, beaucoup de dérivés passent par des chambres de compensation.

## Conclusion 🏁

Derrière chaque prix affiché se cache une organisation précise : une Bourse, une plateforme, un marché de gré à gré. Comprendre ces coulisses aide à mieux maîtriser ses coûts et ses risques, et à comprendre certaines crises de liquidité.

À toi de jouer : regarde sur le site d'Euronext les horaires de cotation et les phases de fixing de la Bourse de Paris.

## Sources 📚

- Euronext : règles de marché et horaires de négociation.
- World Federation of Exchanges : statistiques des Bourses mondiales.
- Directive 2014/65/UE (MiF 2) et règlement EMIR sur les dérivés.
- SEC : passage au règlement à J+1 (mai 2024).
