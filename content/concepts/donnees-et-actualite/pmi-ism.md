---
titre: "Indices PMI et ISM"
emoji: "🏭"
anglais: "PMI and ISM indices"
sousBranche: calendrier-et-indicateurs
ordre: 4
nature: indicateur
niveau: intermediaire
essentiel: true
resume: "Les indices PMI et ISM sont tirés d'enquêtes mensuelles auprès de directeurs d'achats. Un niveau au-dessus de 50 signale une expansion, en dessous une contraction. Publiés quelques jours après la fin du mois, bien avant les chiffres officiels de production, ils offrent une lecture précoce de l'activité."
prerequis: ["indicateurs-avances", "calendrier-economique"]
lies: ["indicateurs-avances", "consensus-et-surprise", "calendrier-economique", "enquetes-de-confiance", "production-industrielle", "regimes-macro", "cycle-economique", "cycle-des-stocks", "cuivre", "indices-de-surprise", "signal-et-bruit", "revisions"]
statut: redige
---

Imagine que tu veuilles savoir si les boulangers de ta région vont bien, sans attendre leurs bilans annuels. Tu leur demandes simplement chaque mois : « Vos commandes sont-elles plus nombreuses, identiques ou moins nombreuses que le mois dernier ? Embauchez-vous plus, autant ou moins ? » En comptabilisant les réponses, tu obtiens une photo très rapide de l'activité. C'est le principe des **indices PMI et ISM**.

## 1. C'est quoi ? 🧩

Un **PMI** (*Purchasing Managers' Index*, indice des directeurs d'achats) est **un indicateur construit à partir d'une enquête mensuelle auprès de responsables d'achats d'entreprises**, qui indiquent si certains éléments de leur activité se sont améliorés, détériorés ou sont restés stables par rapport au mois précédent.

- **Sur l'industrie** : commandes, production, emploi, délais de livraison des fournisseurs, stocks.
- **Sur les services** : activité, nouvelles commandes, emploi, prix.
- **L'indice composite** combine industrie et services.

L'**ISM** (Institute for Supply Management) publie les indices américains de référence pour l'industrie et les services ; **S&P Global** publie des PMI pour de nombreux pays (zone euro, Allemagne, France, Royaume-Uni, États-Unis, Japon, Inde…), et la Chine a ses propres indices officiels et privés [à vérifier à la source].

> **En langage de pro :** *PMI*, *ISM Manufacturing / Services*, *diffusion index*, *new orders*, *supplier deliveries*, *prices paid*, *flash PMI*, *composite*, *expansion / contraction*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Ils sont publiés très tôt** : l'ISM manufacturier le premier jour ouvré du mois suivant, le PMI flash une dizaine de jours avant la fin du mois [à vérifier à la source], alors que la production industrielle officielle n'arrive que plusieurs semaines plus tard.
- **Ils sont des indicateurs avancés** de l'activité, de l'emploi et de l'inflation.
- **Ils sont très suivis** : les marchés réagissent aux écarts avec le consensus (voir [Consensus et surprise](/donnees-et-actualite/consensus-et-surprise)).
- **Ils renseignent sur les prix** via des sous-indices (prix payés, prix reçus).

## 4. Comment ça marche ⚙️

### L'indice de diffusion

Un PMI est un **indice de diffusion** : il ne mesure pas l'ampleur d'un changement, mais la **proportion d'entreprises** qui déclarent une hausse, une stabilité ou une baisse.

> **Indice = % de réponses « en hausse » + 0,5 × % de réponses « inchangé »**

- **50** : aucun changement net.
- **Au-dessus de 50** : une majorité nette déclare une amélioration (**expansion**).
- **En dessous de 50** : une majorité nette déclare une détérioration (**contraction**).

**Deux exemples chiffrés.**

| Réponses | Calcul | Indice |
|---|---|---|
| 40 % en hausse, 35 % inchangé, 25 % en baisse | 40 + 0,5 × 35 | **57,5** |
| 25 % en hausse, 40 % inchangé, 35 % en baisse | 25 + 0,5 × 40 | **45,0** |

Le premier cas traduit une expansion nette ; le second, une contraction.

### Comment on construit l'indice complet

Chaque sous-indice (commandes, production, emploi…) est calculé de cette façon, puis combiné avec des pondérations. Pour l'ISM manufacturier, l'indice principal (PMI) est la moyenne de cinq sous-indices : **nouvelles commandes, production, emploi, délais de livraison des fournisseurs, stocks** [à vérifier à la source pour les pondérations exactes]. Il faut noter que :

- **Les délais de livraison** sont « inversés » : des délais plus longs font monter le sous-indice (en temps normal signe de demande forte). En cas de perturbations d'approvisionnement (2021), ils gonflent l'indice sans signifier une économie plus dynamique.
- **Les stocks** : une hausse de stocks est interprétée comme positive dans l'indice mais peut aussi traduire des invendus.

### Ce que disent les niveaux

| Niveau | Lecture usuelle |
|---|---|
| **Au-dessus de 55** | expansion forte |
| **Entre 50 et 55** | expansion modérée |
| **Entre 45 et 50** | contraction modérée |
| **En dessous de 45** | contraction marquée |
| **Autour de 42-43 pour l'ISM manufacturier** | niveau historiquement associé à une récession, selon l'ISM [à vérifier à la source] |

Ces repères sont indicatifs : le lien entre l'indice et la croissance du PIB varie selon les pays et les périodes.

### Les sous-indices à surveiller

- **Nouvelles commandes** : le plus avancé ; elles précèdent la production.
- **Écart entre nouvelles commandes et stocks** : un écart qui s'élargit annonce souvent une accélération de l'activité, un écart négatif une faiblesse à venir (voir [Cycle des stocks](/macroeconomie/cycle-des-stocks)).
- **Emploi** : indicateur de la dynamique du marché du travail.
- **Prix payés / prix reçus** : signaux d'inflation des coûts et de pouvoir de fixation des prix.

### PMI flash et final

Le **PMI flash** est une estimation publiée à partir d'une partie des réponses (environ 85 % [à vérifier à la source]) quelques jours avant la fin du mois ; le **PMI final** vient ensuite. L'écart est en général faible, mais peut faire bouger un marché.

### Les différences entre indices

- **Échantillons** : les enquêtes comptent de quelques centaines à quelques milliers de répondants selon le pays [à vérifier à la source].
- **Composition** : l'ISM américain et le PMI de S&P Global n'ont pas la même composition ni le même résultat, ce qui explique parfois des écarts entre les deux.
- **Poids de l'industrie** : l'industrie pèse moins que les services dans les économies avancées ; l'indice manufacturier est plus cyclique, l'indice des services plus proche de l'économie globale.

### Enquête contre chiffres officiels

Les PMI sont des **données « douces »** (*soft data*, fondées sur des opinions) ; la production industrielle, l'emploi ou le PIB sont des **données « dures »** (*hard data*, mesurées). En général, elles évoluent dans le même sens, mais pas toujours : en 2022-2023, des PMI faibles ont coexisté avec une économie américaine robuste [à vérifier à la source]. La prudence s'impose : un PMI isolé n'est pas une certitude.

## 5. Exemples réels 🌍

- **Chocs d'approvisionnement de 2021** : des délais de livraison très longs ont poussé l'ISM manufacturier à des niveaux élevés, malgré des pénuries qui freinaient la production.
- **Zone euro** : la faiblesse des PMI manufacturiers allemands depuis 2022 a été lue comme un signe de difficulté de l'industrie, notamment énergivore.
- **Chine** : les PMI officiels et privés peuvent diverger, ce qui invite à consulter plusieurs sources.

## 6. Passer à la pratique 🛠️

1. **Retiens le seuil de 50** et regarde l'**évolution** autant que le niveau.
2. **Lis les sous-indices** : nouvelles commandes, emploi, prix.
3. **Compare l'indice au consensus** et calcule la surprise.
4. **Rapproche-le des données dures** de la même période (production, emploi) pour vérifier la cohérence.
5. **Surveille l'écart industrie/services** et les écarts entre pays.
6. **Utilise-le comme un indicateur parmi d'autres**, pas comme un signal unique.

*Contenu éducatif, pas un conseil en investissement personnalisé. Les calculs de la section 4 sont des exemples pédagogiques.*

## 7. Les erreurs classiques ⚠️

- **Croire qu'un indice à 52 signifie « la production a augmenté de 2 % »** : c'est un indice de diffusion, pas une variation.
- **Oublier l'inversion des délais de livraison.**
- **Comparer des PMI de pays ou d'éditeurs différents** comme s'ils étaient identiques.
- **Négliger le décalage entre données douces et dures.**
- **Réagir au flash sans regarder les composantes.**

## 8. Niveau expert 🎓

- **Relation avec le PIB.** Des régressions du PIB sur les PMI montrent un lien positif, mais avec des écarts importants selon les pays, les périodes et les chocs (pandémie, énergie). Les PMI servent à « nowcaster » (estimer en temps réel) la croissance.
- **Désaisonnalisation et biais.** Les indices sont corrigés des variations saisonnières ; les réponses peuvent refléter l'humeur (biais de sentiment) autant que la réalité.
- **Indicateurs dérivés.** Le rapport nouvelles commandes/stocks, l'indice de prix payés comme indicateur avancé de l'inflation de production, et le PMI composite comme déclencheur dans les modèles de régime macro (voir [Régimes macro : croissance × inflation](/donnees-et-actualite/regimes-macro)).

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- 50 est la ligne de partage.
- C'est un indice de diffusion, pas une croissance en pourcentage.
- Nouvelles commandes d'abord.
- Confirme avec des données dures.

## Conclusion 🏁

Les PMI et ISM sont parmi les indicateurs les plus rapides et les plus suivis de l'économie. Bien lus, avec leurs sous-indices et leurs limites, ils offrent une vision précoce de l'activité, de l'emploi et des prix. Mal lus, ils entretiennent des illusions de précision.

À toi de jouer : trouve les derniers PMI manufacturier et services de la zone euro et des États-Unis. Quel est le sous-indice le plus faible dans chacun, et que dit-il de la suite ?

## Sources 📚

- Institute for Supply Management : méthodologie de l'ISM Manufacturing et Services.
- S&P Global : méthodologie des PMI.
- Réserve fédérale, BCE : notes sur l'utilisation des enquêtes de conjoncture pour l'estimation en temps réel de la croissance.
- Banque mondiale et FMI : documentation sur les indicateurs d'enquête.
