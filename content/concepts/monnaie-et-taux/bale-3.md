---
titre: "Régulation bancaire (Bâle III)"
emoji: "🧱"
anglais: "bank regulation (Basel III)"
sousBranche: stabilite-financiere
ordre: 6
nature: acteur
niveau: expert
essentiel: false
resume: "Les règles internationales qui obligent les banques à détenir assez de fonds propres et de liquidités pour encaisser des pertes et résister aux paniques."
prerequis: ["banques-commerciales", "risque-systemique"]
lies: ["banques-commerciales", "risque-systemique", "ruee-bancaire", "regulation-sectorielle", "stress-tests", "regulateurs", "creation-monetaire"]
statut: redige
---

Imagine un funambule. Plus son balancier est lourd, plus il est stable ; plus son filet est épais, moins une chute est grave. Pour une banque, le balancier, ce sont ses **fonds propres** (l'argent de ses actionnaires, qui absorbe les pertes), et le filet, ce sont ses **liquidités** (pour payer les déposants qui retirent leur argent). Les règles de **Bâle** fixent l'épaisseur minimale du balancier et du filet.

## 1. C'est quoi ? 🧩

Les **accords de Bâle** sont **des normes internationales de régulation bancaire**, définies par le **Comité de Bâle sur le contrôle bancaire**, qui réunit les superviseurs des grands pays et siège à la Banque des règlements internationaux, à Bâle (Suisse).

- **Bâle I (1988)** : premières exigences de fonds propres, 8 % des actifs pondérés.
- **Bâle II (2004)** : pondérations plus fines du risque, modèles internes des banques.
- **Bâle III (adopté en 2010, complété en 2017)** : réponse à la crise de 2008, avec plus de fonds propres de meilleure qualité, et des règles de liquidité nouvelles.

Ces normes ne sont pas des lois en elles-mêmes : chaque pays ou zone les transpose (dans l'Union européenne, par le règlement et la directive sur les exigences de fonds propres, CRR et CRD).

> **En langage de pro :** *Basel III*, *CET1 ratio*, *risk-weighted assets (RWA)*, *leverage ratio*, *LCR*, *NSFR*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Ces règles déterminent la solidité des banques** et donc la probabilité des crises bancaires.
- **Elles influencent le crédit** : plus de fonds propres exigés peut rendre le crédit plus cher ou plus rare (voir [Création monétaire](/monnaie-et-taux/creation-monetaire)).
- **Pour l'investisseur :** le ratio de fonds propres d'une banque conditionne sa capacité à verser des dividendes et à racheter ses actions.

## 4. Comment ça marche ⚙️

### Les fonds propres et les actifs pondérés

Les banques doivent détenir des fonds propres proportionnels à leurs **actifs pondérés par les risques** : chaque actif reçoit une pondération selon son risque.

Exemple simplifié :

| Actif | Montant | Pondération (exemple) | Actif pondéré |
|---|---|---|---|
| Crédit à une entreprise | 100 | 100 % | 100 |
| Crédit immobilier bien garanti | 100 | 35 % | 35 |
| Obligation d'État de la zone euro | 100 | 0 % | 0 |

Avec une exigence de **7 %** de fonds propres de base (CET1) : 7 de capital pour le crédit à l'entreprise, environ 2,45 pour le crédit immobilier, 0 pour l'obligation d'État.

### Les principales exigences de Bâle III

- **Fonds propres de base (CET1)** : au moins **4,5 %** des actifs pondérés, plus un **coussin de conservation de 2,5 %**, soit **7 %**, auxquels s'ajoutent d'éventuels coussins contracycliques et systémiques.
- **Fonds propres totaux** : au moins 8 % (10,5 % avec le coussin de conservation).
- **Ratio de levier** : fonds propres d'au moins **3 %** du total des expositions, **sans pondération**, comme filet de sécurité contre les erreurs des modèles.
- **Ratio de liquidité à court terme (LCR)** : assez d'actifs liquides pour couvrir les sorties de trésorerie d'un scénario de stress de **30 jours**.
- **Ratio de financement stable (NSFR)** : un financement à long terme suffisant pour les actifs à long terme.

## 5. Exemples réels 🌍

- **Le renforcement après 2008.** Les ratios de fonds propres des grandes banques européennes et américaines ont nettement augmenté depuis la crise, selon les suivis du Comité de Bâle [à vérifier à la source].
- **La mise en œuvre de « Bâle III finalisé ».** L'Union européenne a commencé à appliquer les dernières règles en janvier 2025, avec certains reports, notamment pour les activités de marché ; aux États-Unis, la transposition a fait l'objet de débats et de révisions [à vérifier à la source].
- **SVB (2023).** Les banques régionales américaines de la taille de Silicon Valley Bank n'étaient pas soumises à l'ensemble des règles de liquidité les plus strictes, ce que les rapports officiels ont pointé après sa faillite (voir [La crise des banques régionales de 2023](/histoire-et-cadre/banques-regionales-2023)).

## 6. Passer à la pratique 🛠️

1. **Pour analyser une banque**, regarde son ratio CET1, sa marge au-dessus des exigences, son ratio de levier et son LCR.
2. **Compare aux autres banques** et aux exigences fixées par le superviseur.
3. **Suis les résultats des tests de résistance** (voir [Tests de résistance](/risque-et-portefeuille/stress-tests)).
4. **Surveille les débats réglementaires**, qui peuvent changer la rentabilité du secteur.

## 7. Les erreurs classiques ⚠️

- **Croire qu'un ratio élevé rend une banque invulnérable** : la qualité des actifs et la liquidité comptent aussi.
- **Oublier que les pondérations de risque peuvent sous-estimer certains risques**, comme celui des obligations d'État ou le risque de taux.
- **Croire que les règles sont identiques partout** : leur transposition diffère selon les pays.

## 8. Niveau expert 🎓

- **Le débat sur le niveau optimal de fonds propres.** Anat Admati et Martin Hellwig (*The Bankers' New Clothes*, 2013) soutiennent que les banques devraient détenir beaucoup plus de fonds propres, de l'ordre de 20 à 30 % de leurs actifs. Le secteur bancaire répond que des exigences trop élevées réduiraient le crédit et la croissance. Le débat reste vif.
- **Le traitement des obligations d'État.** La pondération nulle des obligations d'État de la zone euro renforce le lien entre banques et États (la « boucle fatale » observée pendant la crise de la zone euro), un sujet de réforme discuté mais non tranché.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Bâle III : plus de fonds propres, de meilleure qualité, et des règles de liquidité.
- CET1 ≥ 4,5 % + 2,5 % de coussin, ratio de levier ≥ 3 %, LCR et NSFR ≥ 100 %.
- Les pondérations de risque déterminent le capital exigé.
- Règles internationales, transposées différemment selon les pays.

## Conclusion 🏁

Les accords de Bâle sont le code de sécurité du système bancaire mondial. Ils ont rendu les banques plus solides après 2008, sans éliminer tous les risques. Les comprendre, c'est savoir lire la solidité d'une banque et suivre l'un des grands débats entre stabilité financière et financement de l'économie.

À toi de jouer : trouve le ratio CET1 d'une grande banque européenne dans sa dernière publication trimestrielle et compare-le à l'exigence fixée par la BCE.

## Sources 📚

- Comité de Bâle sur le contrôle bancaire : *Basel III: A global regulatory framework* (2010) et réformes de 2017.
- Règlement (UE) n° 575/2013 (CRR) et directive 2013/36/UE (CRD), modifiés en 2024.
- BCE (supervision bancaire) : exigences prudentielles des banques de la zone euro.
- A. Admati et M. Hellwig, *The Bankers' New Clothes* (2013).
