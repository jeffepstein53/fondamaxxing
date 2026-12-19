---
titre: "Hiérarchie des sources et vérification"
emoji: "🔍"
anglais: "source hierarchy and verification"
sousBranche: sources
ordre: 1
nature: methode
niveau: debutant
essentiel: true
resume: "Un chiffre n'a de valeur que par sa source. Il faut remonter à l'origine, vérifier la date, la définition et l'unité, croiser plusieurs sources et distinguer donnée, avis et prévision. Cette hygiène évite les erreurs les plus fréquentes avant même d'analyser."
prerequis: []
lies: ["instituts-statistiques", "bases-de-donnees", "publications-internationales", "revisions", "lire-une-depeche", "signal-et-bruit", "calendrier-economique", "glissements", "cvs", "graphiques-trompeurs", "correlation-causalite", "conflits-d-interets"]
statut: redige
---

Imagine que tu entendes dans la cour de l'école : « Il paraît que la cantine va doubler ses prix ! » Avant de t'inquiéter, tu demandes : qui l'a dit ? l'a-t-il vu écrit ou entendu d'un autre ? pour quelle date ? de combien exactement ? Tu viens de faire, sans le savoir, ce que fait un bon analyste : **vérifier la source**. En économie et en finance, la même rumeur peut coûter cher.

## 1. C'est quoi ? 🧩

La **vérification d'une source** consiste à **établir d'où vient une information, ce qu'elle mesure exactement, et si elle est fiable, avant de l'utiliser**. On classe les sources en trois niveaux :

| Niveau | Exemples | Qualité |
|---|---|---|
| **Primaire** (l'origine) | instituts statistiques (INSEE, Eurostat, BLS, BEA), banques centrales (communiqués, procès-verbaux), documents officiels, textes de loi, comptes publiés par les entreprises | la plus fiable, mais parfois technique |
| **Secondaire** (compilation et analyse) | FMI, OCDE, Banque des règlements internationaux, Banque mondiale, universités, agences de notation, bases de données (FRED) | fiable, avec un travail de traitement et d'interprétation |
| **Tertiaire** (relais) | presse, dépêches, blogs, réseaux sociaux, vidéos, synthèses automatiques | utile pour repérer, risqué comme point de départ de l'analyse |

> **En langage de pro :** *primary source*, *data provenance*, *due diligence*, *triangulation*, *fact-check*, *source bias*, *vintage (data)*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Les erreurs viennent souvent d'un chiffre mal lu**, pas d'un mauvais raisonnement : mauvaise période, mauvaise unité, mauvaise définition.
- **Les marchés sont inondés d'informations de qualité très inégale**, y compris de fausses ou de déformées.
- **Une même source peut être excellente pour une chose et médiocre pour une autre.**
- **Savoir remonter à l'origine fait gagner du temps** et de la crédibilité.

## 4. Comment ça marche ⚙️

### Les sept questions à poser à tout chiffre

1. **Qui le publie ?** Un organisme officiel, une entreprise, un blog ? Avec quel intérêt ?
2. **Quand ?** Date de publication, **période concernée** (mois, trimestre, année), version du chiffre (première estimation ou révisée).
3. **Que mesure-t-il exactement ?** Définition, périmètre (pays, secteur, catégorie).
4. **Dans quelle unité ?** Niveau ou variation ? En pourcentage ou en points ? Prix courants ou constants ? Données brutes ou corrigées des variations saisonnières ?
5. **Par rapport à quoi ?** Glissement mensuel, annuel, annualisé (voir [Glissement annuel, mensuel, annualisé](/fondations/glissements)).
6. **Est-ce confirmé ailleurs ?** Un deuxième indicateur ou une autre source raconte-t-il la même histoire ?
7. **Est-ce un fait, une estimation ou un avis ?** Une prévision n'est pas une donnée.

### Un exemple de piège

Un titre annonce : « L'inflation grimpe à 0,5 % ». S'agit-il de 0,5 % **sur un mois**, ou **sur un an** ? Si c'est sur un mois, le rythme **annualisé** est d'environ **(1,005)¹² − 1 ≈ 6,2 %** par an : une très forte inflation. Si c'est sur un an, c'est une inflation faible. La même phrase peut décrire deux réalités opposées : sans la période de référence, on ne peut rien dire.

### Remonter la chaîne

Une information typique circule ainsi : **institut statistique → agence de presse → site d'actualités → réseau social → capture d'écran**. À chaque maillon, des détails se perdent et des erreurs se glissent. Le réflexe : **remonter jusqu'au document d'origine** (le communiqué, le tableau) et vérifier le chiffre soi-même.

### Quelques sources de référence

| Besoin | Sources |
|---|---|
| **Données macro** | instituts nationaux (INSEE, BLS, BEA…), Eurostat, FRED (Réserve fédérale de Saint-Louis), portail de données de la BCE |
| **Politique monétaire** | communiqués et procès-verbaux des banques centrales |
| **Analyses et prévisions** | FMI (*World Economic Outlook*), OCDE, BRI, Banque mondiale |
| **Entreprises** | documents de référence et rapports déposés auprès des autorités de marché |
| **Prix de marché** | bourses, fournisseurs de données |

(Voir [Instituts statistiques](/donnees-et-actualite/instituts-statistiques), [Bases de données](/donnees-et-actualite/bases-de-donnees) et [Publications du FMI, de l'OCDE et de la BRI](/donnees-et-actualite/publications-internationales).)

### Les biais de source

- **Intérêt commercial** : un fonds qui vend un produit met en avant ce qui l'arrange (voir [Conflits d'intérêts et éthique](/histoire-et-cadre/conflits-d-interets)).
- **Intérêt politique** : un ministère présente favorablement ses chiffres ; un parti d'opposition, l'inverse.
- **Biais de sélection** : on ne voit que les cas qui marchent (voir [Biais du survivant](/finance-comportementale/biais-du-survivant)).
- **Biais de confirmation** : on croit plus facilement ce qui conforte notre opinion (voir [Biais de confirmation](/finance-comportementale/biais-de-confirmation)).
- **Graphiques trompeurs** : axes tronqués, échelles choisies, période sélectionnée (voir [Graphiques trompeurs](/fondations/graphiques-trompeurs)).

### Les contenus générés ou relayés par automatisme

Des textes, des images ou des « synthèses » produits automatiquement peuvent mélanger des faits vrais et faux. Traite-les comme des **pistes**, pas comme des sources : vérifie toujours chaque chiffre important sur le document d'origine.

## 5. Exemples réels 🌍

- **Un chiffre « record »** annoncé dans la presse, qui s'avère être un niveau nominal (non ajusté de l'inflation) ou une comparaison avec une période exceptionnelle.
- **Des révisions importantes** de premières estimations de PIB ou d'emploi, parfois de sens contraire (voir [Révisions des données](/donnees-et-actualite/revisions)).
- **Des graphiques viraux** coupant l'axe pour amplifier une variation de quelques pour cent.

## 6. Passer à la pratique 🛠️

1. **Pour chaque chiffre important, note la source, la date, la période et l'unité** dans ton carnet.
2. **Ouvre le communiqué d'origine** de l'institut ou de la banque centrale avant de lire les commentaires.
3. **Compare au moins deux sources** pour les décisions importantes.
4. **Distingue** : donnée, estimation, prévision, opinion.
5. **Demande-toi qui a intérêt** à ce que tu croies cette information.
6. **Garde une liste de sources de confiance** et complète-la progressivement.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **S'arrêter au titre.**
- **Confondre mensuel, annuel et annualisé.**
- **Comparer des chiffres de définitions différentes.**
- **Accorder la même confiance à une dépêche et à un tweet.**
- **Citer un graphique sans pouvoir donner sa source et sa période.**

## 8. Niveau expert 🎓

- **Vintages de données.** Une série économique existe en plusieurs « versions » (vintages) : celle publiée à l'époque et celle révisée aujourd'hui. Les bases comme ALFRED (Réserve fédérale de Saint-Louis) conservent les vintages ; en analyse historique, il faut éviter de juger des décisions passées avec des données qu'on n'avait pas.
- **Qualité des données statistiques.** Elle dépend de la taille des échantillons, du taux de réponse, des méthodes de correction et des moyens des instituts ; des erreurs de mesure sont inévitables et documentées.
- **Provenance et traçabilité.** Dans un travail professionnel, chaque chiffre d'une note est accompagné de sa source et de la date de consultation, pour permettre à un lecteur de le reproduire.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Remonte toujours à l'origine.
- Période, unité, définition : trois vérifications avant d'analyser.
- Deux sources valent mieux qu'une.
- Un avis n'est pas une donnée.

## Conclusion 🏁

La vérification des sources est la discipline la plus rentable de l'analyse : elle ne demande aucune formule, seulement de la méthode. Elle protège de la majorité des erreurs et construit une habitude de rigueur. Tout le reste de l'analyse s'appuie dessus.

À toi de jouer : choisis un chiffre économique repris récemment dans la presse et retrouve le document d'origine. Le chiffre est-il exact, de quelle période, dans quelle unité, et que dit le communiqué que le titre ne disait pas ?

## Sources 📚

- INSEE, Eurostat, U.S. Bureau of Labor Statistics, U.S. Bureau of Economic Analysis : notes méthodologiques et calendriers de publication.
- Banque centrale européenne, Réserve fédérale : portails de données (ECB Data Portal, FRED / ALFRED).
- OCDE : *Quality Framework and Guidelines for OECD Statistical Activities* (cadre de qualité des données).
- Darrell Huff, *How to Lie with Statistics* (1954).
