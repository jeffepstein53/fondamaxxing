---
titre: "Électricité et marchés de l'énergie en Europe"
emoji: "⚡"
anglais: "electricity and European energy markets"
sousBranche: energie
ordre: 5
nature: concept
niveau: expert
essentiel: false
resume: "L'électricité ne se stocke presque pas : son prix se forme heure par heure, centrale après centrale, selon l'ordre de mérite. Le dernier producteur appelé fixe le prix pour tous, ce qui a fait du gaz le prix de l'électricité en 2022 et rend les marchés européens très sensibles au gaz, au carbone et au vent."
prerequis: ["gaz"]
lies: ["gaz", "petrole", "stocks", "ukraine-energie", "securite-energetique", "matieres-premieres-et-inflation", "transition-climatique", "reserves-strategiques", "exportateurs-importateurs", "contango-backwardation", "spot-et-futures", "formation-des-prix"]
statut: redige
---

Imagine un grand restaurant où le prix du plat du jour est fixé par le **dernier** cuisinier appelé en renfort un soir de rush, celui qui coûte le plus cher. Tous les autres cuisiniers, moins chers, sont payés au même prix : celui du dernier appelé. Les soirs calmes, le dernier appelé est peu coûteux et le plat est bon marché ; les soirs de rush, il est cher et tous les plats le sont. Le marché européen de l'électricité fonctionne ainsi : c'est la règle du **prix marginal**.

## 1. C'est quoi ? 🧩

L'**électricité** est une marchandise singulière : elle **ne se stocke presque pas à grande échelle** (les batteries et les barrages de pompage-turbinage en stockent une petite part), et sa production doit **égaler la consommation à chaque instant**, sous peine de coupure. Cela impose des marchés très particuliers.

En Europe, elle se négocie sur plusieurs horizons :

| Marché | Principe |
|---|---|
| **À terme** (mois, trimestre, année) | contrats de livraison future, utilisés par les industriels et fournisseurs pour fixer leurs coûts |
| **Day-ahead** (marché du lendemain) | enchère quotidienne qui fixe le prix de chaque heure du lendemain |
| **Intraday** (infrajournalier) | ajustements jusqu'à quelques minutes avant la livraison |
| **Services système / équilibrage** | gestionnaire de réseau qui compense en temps réel les écarts (réserves de puissance) |

Les places de cotation et d'enchères européennes (par exemple EPEX Spot, Nord Pool pour le comptant ; EEX pour le terme) sont reliées par des interconnexions entre pays, avec un couplage des marchés qui répartit les flux selon les capacités du réseau [à vérifier à la source].

> **En langage de pro :** *merit order*, *marginal pricing / pay-as-clear*, *day-ahead*, *intraday*, *market coupling*, *clean spark spread*, *negative prices*, *baseload / peakload*, *capacity market*, *interconnector*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **L'électricité est un intrant de toute l'économie** : une hausse brutale touche ménages, industries et inflation (voir [Matières premières et inflation](/matieres-premieres/matieres-premieres-et-inflation)).
- **Son prix dépend du gaz, du carbone, de la météo et de la politique** : un mélange rare.
- **La transition énergétique change la nature du marché** : plus d'énergies variables, de prix négatifs, de stockage.
- **La crise de 2022 a mis en cause le mode de formation du prix**, ce qui a conduit à des réformes (voir plus bas).

## 4. Comment ça marche ⚙️

### L'ordre de mérite (*merit order*)

Chaque producteur propose de l'électricité à un prix correspondant à son **coût marginal** (le coût de produire un mégawattheure supplémentaire). Les offres sont classées de la moins chère à la plus chère. La demande de l'heure détermine jusqu'où on monte dans cette pile : **la dernière offre retenue fixe le prix payé à tous les producteurs retenus**.

**Exemple chiffré (prix et capacités inventés, pour illustrer).** Une pile de production :

| Technologie | Capacité | Coût marginal |
|---|---|---|
| Renouvelables (vent, soleil, eau) | 40 GW | 5 €/MWh |
| Nucléaire | 40 GW | 20 €/MWh |
| Charbon | 20 GW | 90 €/MWh |
| Gaz (cycle combiné) | 30 GW | 117 €/MWh |

- **Demande de 70 GW** (nuit d'été) : on appelle renouvelables et nucléaire, le dernier est le nucléaire. **Prix = 20 €/MWh**.
- **Demande de 110 GW** (soirée d'hiver) : il faut appeler le gaz. **Prix = 117 €/MWh pour tous**, y compris pour le nucléaire et les renouvelables dont le coût est bien inférieur.

Dans le second cas, le nucléaire de l'exemple, qui produit à 20 €, vend à 117 € : l'écart de 97 € par MWh, sur 40 GW (40 000 MW), représente **près de 3,9 millions d'euros de marge par heure**. Cette **rente inframarginale** est une des clés des débats sur le marché.

### Le coût marginal d'une centrale à gaz

Pour une centrale à gaz à cycle combiné, avec un rendement de 55 % et des émissions d'environ 0,37 tonne de CO₂ par MWh d'électricité :

> coût marginal ≈ prix du gaz ÷ 0,55 + 0,37 × prix du CO₂

| Prix du gaz | Prix du CO₂ | Coût marginal du gaz |
|---|---|---|
| 20 €/MWh | 70 €/t | environ **62 €/MWh** |
| 50 €/MWh | 70 €/t | environ **117 €/MWh** |
| 340 €/MWh | 80 €/t | environ **648 €/MWh** |

Quand le gaz est le dernier appelé, **le prix de l'électricité suit le prix du gaz divisé par le rendement, plus le coût du carbone**. En août 2022, avec le gaz européen à plus de 300 €/MWh, les prix de gros de l'électricité ont dépassé 500 €/MWh dans plusieurs pays européens [à vérifier à la source]. Le système ne « cassait » pas : il fonctionnait comme prévu, avec un combustible marginal devenu extrêmement cher.

### Les prix négatifs

Quand la production variable (vent, soleil) dépasse la demande et que les centrales peu flexibles ne peuvent pas s'arrêter, ou que des subventions rémunèrent la production quel que soit le prix, les prix de gros peuvent devenir **négatifs** : les producteurs paient pour écouler leur énergie. Le phénomène s'est multiplié avec la montée des renouvelables, surtout les jours ensoleillés ou venteux [à vérifier à la source]. Ces signaux incitent au stockage, à la flexibilité de la demande et à l'arrêt des centrales.

### Le rôle de la météo

- **Vent** : forte production, prix en baisse.
- **Soleil** : pic en journée, creux en soirée (« courbe du canard »).
- **Froid** : demande de chauffage élevée.
- **Hydraulicité** : réserves en eau des barrages.
- **Sécheresse ou canicule** : refroidissement des centrales nucléaires, baisse d'eau des fleuves.
- **Disponibilité du nucléaire** : arrêts de maintenance ou imprévus (la corrosion détectée sur des réacteurs français a réduit la production en 2022) [à vérifier à la source].

### Les interconnexions

Les pays échangent de l'électricité par des lignes à haute tension. Quand les capacités d'échange ne sont pas saturées, les prix convergent ; quand elles le sont, des écarts de prix apparaissent entre pays voisins. Un pays exportateur d'électricité bon marché voit ses prix tirés vers ceux de ses voisins.

### Après la crise de 2022 : des réformes

- **Plafonnement des revenus** de certains producteurs bon marché et « contribution de solidarité » sur les profits des énergéticiens (2022).
- **Boucliers tarifaires** pour les ménages.
- **Réforme du marché** de l'Union européenne (adoptée en 2024) : développement de contrats de long terme (contrats pour différence, accords d'achat d'électricité), protection des consommateurs, mécanismes de crise [à vérifier à la source].
- **France** : fin de l'accès régulé à l'électricité nucléaire historique (ARENH) prévue fin 2025 et refonte des mécanismes de prix [à vérifier à la source].

### Les lectures divergentes

- **Pour les défenseurs du marché marginal**, la règle donne des signaux efficaces d'investissement et d'optimisation, et les rentes financent l'investissement.
- **Pour ses critiques**, elle transmet à tous les consommateurs les coûts du combustible le plus cher et génère des profits exceptionnels pour des producteurs peu coûteux ; ils proposent de dissocier le prix des énergies bas carbone ou d'instaurer des contrats de long terme.
- **Débat sur le nucléaire et les renouvelables** : coûts complets, flexibilité, sécurité d'approvisionnement, calendriers de construction. Les positions varient selon les pays et les sensibilités ; cette fiche ne tranche pas.

## 5. Exemples réels 🌍

- **Hiver 2022** : prix de l'électricité multipliés par plus de dix par rapport à 2020 dans plusieurs pays, mesures d'urgence massives.
- **Étés récents** : prix négatifs aux heures d'ensoleillement fort en Allemagne, en France, aux Pays-Bas [à vérifier à la source].
- **Péninsule ibérique** : un mécanisme dérogatoire de plafonnement du prix du gaz utilisé pour produire l'électricité (2022) a limité les prix de gros dans cette région peu interconnectée [à vérifier à la source].

## 6. Passer à la pratique 🛠️

1. **Lis un graphique de prix day-ahead** par heure, et repère les creux (midi) et les pics (soir).
2. **Calcule le coût marginal du gaz** avec le gaz et le carbone du jour, et compare au prix de l'électricité.
3. **Regarde la météo** et la disponibilité du nucléaire et de l'hydraulique.
4. **Distingue spot et terme** : le prix de ton contrat n'est pas le prix de la bourse du jour.
5. **Suis les écarts entre pays** et l'état des interconnexions.
6. **Pour un produit coté sur l'électricité**, vérifie l'échéance, le pays et la liquidité.

*Contenu éducatif, pas un conseil en investissement personnalisé. L'exemple d'ordre de mérite est inventé pour illustrer le mécanisme ; les mesures réglementaires évoluent : à vérifier à la source.*

## 7. Les erreurs classiques ⚠️

- **Croire que le prix de l'électricité reflète le coût moyen de production.**
- **Penser que les renouvelables font toujours monter ou baisser le prix** : cela dépend de l'heure.
- **Confondre prix de gros et facture** : la facture inclut réseau, taxes, marge, tarifs régulés.
- **Ignorer les interconnexions.**
- **Oublier le carbone** dans le coût marginal.

## 8. Niveau expert 🎓

- **Prix de capacité et sécurité d'approvisionnement.** Dans un marché « énergie seule », les centrales de pointe ne couvrent leurs coûts qu'en quelques heures de prix très élevés ; plusieurs pays ont instauré des **marchés de capacité** qui rémunèrent la disponibilité.
- **Valeur des énergies variables.** Le **prix capturé** par le solaire ou l'éolien baisse quand leur part augmente (« cannibalisation ») : ils produisent aux mêmes heures et déprimentent le prix ; le stockage et la flexibilité restaurent la valeur.
- **Couverture et risque de base.** Les fournisseurs se couvrent à terme sur des produits de base (*baseload*) ou de pointe ; la forme de la production renouvelable crée un risque de profil que les contrats standard couvrent mal.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Le dernier appelé fixe le prix pour tous.
- Gaz + carbone = coût marginal de référence en Europe.
- La météo et le nucléaire expliquent les écarts de jour en jour.
- Spot et terme ne racontent pas la même histoire.

## Conclusion 🏁

L'électricité est le marché où la physique commande : pas de stockage, un équilibre instantané, des règles de prix qui transmettent le coût du dernier appelé. La comprendre, c'est comprendre pourquoi le gaz et le carbone ont une telle influence, pourquoi les renouvelables changent la forme des prix et pourquoi les réformes sont si débattues.

À toi de jouer : relève les prix horaires day-ahead d'une journée d'hiver et d'une journée d'été dans un pays européen. Où se situent les pics et les creux, et que dit le gaz du jour du coût marginal ?

## Sources 📚

- ENTSO-E : plateforme de transparence ; ACER : *Market Monitoring Report*.
- Agence internationale de l'énergie : *Electricity Market Report* ; Commission européenne : réforme de l'organisation du marché de l'électricité (2024).
- Paul Joskow, travaux sur les marchés électriques et les rentes inframarginales.
- Réseau de transport d'électricité (RTE) : bilans électriques.
- EPEX SPOT, Nord Pool, EEX : données de prix day-ahead et à terme.
