# Fondamaxxing · Phase 2 · Sitemap et navigation

> Document de validation. Rien n'est encore construit.
> À valider avec la direction artistique (`02-directions-artistiques.html`) et l'arborescence (`03-arborescence-complete.md`).

## ✅ Décisions validées

- **Sitemap et navigation** : validés.
- **Clic sur un concept de la carte** : ouvre une carte d'aperçu, avec le bouton « Ouvrir la fiche ».
- **Direction artistique par défaut** : **Atlas** (papier chaud, encre marine, titres Fraunces, texte Source Sans 3). Le sélecteur de thème proposera Atlas, Clair, Sombre, Salle des marchés et Néo-pédago.
- **Arborescence** : validée (497 fiches, voir `03-arborescence-complete.md`).
- **Sauvegarde** : dépôt GitHub `jeffepstein53/fondamaxxing`.

---

## 0. Ce que je retiens du PDF de Yakine (gabarit des fiches)

Ce que fait le PDF « Le LeadMagnet de Magneto » et que les fiches reprendront :

| Trait de style du PDF | Comment je l'applique dans une fiche |
|---|---|
| Titre court + emoji | Titre du concept + un emoji qui l'illustre (ex. « L'inflation 🎈 ») |
| Accroche avec une image concrète (« un morceau de fromage qui attire le prospect ») | 2 à 4 lignes d'accroche avec une analogie de la vie courante |
| **SOMMAIRE** numéroté, un emoji par section | Sommaire cliquable, sections numérotées avec emoji |
| Paragraphes très courts, une idée par ligne | Pareil : phrases courtes, beaucoup d'air |
| Listes « - **Mot-clé** : explication » | Pareil pour les définitions, les étapes et les erreurs |
| Flèches « -> » pour enchaîner les conséquences | Chaînes de causalité : « Taux en hausse -> crédit plus cher -> moins d'achats immobiliers » |
| Ton direct, tutoiement, avis assumé | Pareil, avec en plus la nuance d'un expert (« les économistes ne sont pas d'accord sur… ») |
| Mini-structure récapitulative | Une checklist « Conseils pratiques » à la fin |
| Conclusion qui pousse à l'action + formule de fin (« À ton succès ! ») | Mot de conclusion + « À toi de jouer. » |

**Une adaptation obligatoire** : le PDF s'appuie sur des anecdotes personnelles de l'auteur. Ta règle interdit d'en inventer. Elles seront donc remplacées par des **exemples réels et vérifiables** (événements historiques, données publiques, décisions de banques centrales). Tout ce qui évolue dans le temps sera marqué « à vérifier à la source ». La fiche n'est signée par aucune personne fictive.

### Gabarit d'une fiche (toutes les fiches suivent ce plan)

```
EN-TÊTE
  Fil d'Ariane : Carte › Macroéconomie › Inflation et prix › Inflation
  Titre + emoji
  Repères : couleur de la famille · forme (nature) · badge de niveau · ★ essentiel
  Temps de lecture · [✓ Marquer comme appris] · [Voir sur la carte]
ACCROCHE (2 à 4 lignes, une image concrète)
SOMMAIRE cliquable
 1. C'est quoi ? 🧩            définition ultra simple + analogie + définition « pro » + terme anglais
 2. Avant de commencer 🧱      prérequis (liens vers les fiches à maîtriser avant)
 3. Pourquoi ça compte 💡      pour l'investisseur, le trader, le lecteur d'actualité, l'analyste
 4. Comment ça marche ⚙️       mécanisme, schéma, chaînes de causalité avec ->
 5. Exemples réels 🌍          cas concrets, datés et sourcés
 6. Passer à la pratique 🛠️    méthode étape par étape
 7. Les erreurs classiques ⚠️  pièges et idées reçues
 8. Niveau expert 🎓           nuances, débats, limites, ce que les pros regardent
 9. Concepts liés 🔗           liens vers les autres fiches
10. Conseils pratiques ✅       checklist à garder sous la main
CONCLUSION 🏁 + « À toi de jouer. »
SOURCES 📚 et points « à vérifier à la source »
Avertissement court (contenu éducatif, pas un conseil en investissement)
Navigation : ← fiche précédente | fiche suivante → (dans le parcours conseillé)
```

---

## 1. L'arbre des pages

Environ **590 pages** en tout : 12 familles, 66 sous-branches, 497 fiches de concept et les pages transversales.
La liste complète des URLs de concepts se trouve dans `03-arborescence-complete.md`.

```
/                                         Accueil : la carte interactive
│
├─ /domaine                               Page du domaine Fondamaxxing (clic sur le centre de la carte)
│
├─ /fondations                            Famille 1 · Fondations et prérequis
│   ├─ /fondations/maths-de-base          Sous-branche
│   │   └─ /fondations/pourcentages       Fiche de concept
│   └─ …
├─ /microeconomie                         Famille 2
├─ /macroeconomie                         Famille 3
├─ /monnaie-et-taux                       Famille 4 · Monnaie, banques centrales et taux
├─ /marches-et-instruments                Famille 5
├─ /geopolitique                          Famille 6
├─ /matieres-premieres                    Famille 7 · Matières premières et énergie
├─ /analyse-technique                     Famille 8
├─ /finance-comportementale               Famille 9
├─ /risque-et-portefeuille                Famille 10
├─ /donnees-et-actualite                  Famille 11 · Données, indicateurs et actualité
├─ /histoire-et-cadre                     Famille 12 · Histoire, cadre légal et grands débats
│
├─ /parcours                              Parcours général, du niveau zéro à expert
│   ├─ /parcours/investisseur-long-terme  Parcours par profil (tes 4 usages)
│   ├─ /parcours/trader-court-terme
│   ├─ /parcours/comprendre-l-actualite
│   └─ /parcours/analyste-pro
├─ /glossaire                             Tous les termes, de A à Z (ancres : /glossaire#taux-directeur)
├─ /progression                           Ma progression (globale, par famille, par niveau)
├─ /guide-de-lecture                      Légende complète + mode d'emploi de la carte
├─ /a-propos                              Méthode, rigueur, sources
├─ /avertissement                         Avertissement complet
└─ /404                                   Page introuvable (avec recherche et retour à la carte)

Technique (invisible) : /sitemap.xml · /robots.txt
```

## 2. Règles des adresses (URLs)

- **Propres et lisibles** : minuscules, sans accent, mots séparés par des tirets. Ex. `/monnaie-et-taux/courbe-des-taux`.
- **Deux niveaux maximum** : `/famille/page`. La page peut être une sous-branche ou un concept. La hiérarchie complète apparaît dans le fil d'Ariane, pas dans l'URL. Les adresses restent ainsi courtes et stables.
- **Chaque concept a un nom d'adresse unique dans tout le site.** Si un concept change un jour de famille, son ancienne adresse redirige automatiquement vers la nouvelle (redirection permanente). Aucun lien ne casse.
- **Noms réservés** : `domaine`, `parcours`, `glossaire`, `progression`, `guide-de-lecture`, `a-propos`, `avertissement`. Aucune famille ne peut porter ces noms. Un script de contrôle bloque tout doublon.
- **La carte peut être partagée dans un état précis** :
  - `/?focus=courbe-des-taux` centre la carte sur un concept (utilisé par le bouton « Voir sur la carte »),
  - `/?niveau=intermediaire` applique le filtre de niveau,
  - `/?famille=geopolitique` isole une famille.

## 3. Contenu de chaque type de page

| Page | Contenu |
|---|---|
| **Accueil `/`** | La carte en plein écran. Légende toujours visible (repliable sur mobile). Barre d'outils : recherche, filtre de niveau, « essentiels seulement », repli et dépliage, masquer et restaurer des branches, plein écran, recentrer. Progression globale en coin. |
| **Domaine `/domaine`** | Définition de Fondamaxxing et de son périmètre (pourquoi ce n'est pas de l'analyse d'entreprise). À quoi ça sert. Survol de l'histoire. Les 12 familles en cartes colorées. Ce que tu sauras faire à chaque niveau. Les 5 parcours. Glossaire de départ (environ 25 termes). Avertissement. |
| **Famille `/macroeconomie`** | Bandeau à la couleur de la famille. Introduction par l'expert. Ce que tu sauras faire en fin de branche. Prérequis venant d'autres familles. Sous-branches avec leurs concepts (forme, niveau, ★, ✓). Ordre d'apprentissage conseillé. Barre de progression de la branche. « Voir la branche sur la carte ». |
| **Sous-branche `/macroeconomie/inflation-et-prix`** | Courte introduction. Liste ordonnée des concepts avec leurs repères. Lien vers la famille. |
| **Fiche `/macroeconomie/inflation`** | Le gabarit de la section 0. |
| **Parcours `/parcours`** | Paliers 0 → 3 (zéro absolu, débutant, intermédiaire, expert). Concepts dans l'ordre imposé par les prérequis, avec une case à cocher pour chacun. Raccourcis vers les 4 parcours par profil. |
| **Parcours par profil** | Même principe, filtré et réordonné pour l'usage : investir, trader, comprendre l'actualité, devenir analyste. |
| **Glossaire** | A → Z, recherche instantanée. Chaque terme : définition en une phrase + terme anglais + lien vers sa fiche. |
| **Progression** | Pourcentage global, par famille (barres aux couleurs des familles), par niveau, essentiels maîtrisés. Liste « à revoir ». Export et import de ta progression (fichier), car elle est stockée dans ton navigateur. Remise à zéro. |
| **Guide de lecture** | Légende complète (couleurs, formes, badges, contour doré, coche, pointillés). Gestes de la carte (souris, tactile, clavier). Comment utiliser les parcours. |
| **À propos** | Méthode, règles de rigueur (rien d'inventé, « à vérifier à la source »), neutralité sur les sujets clivants, sources de référence. |
| **Avertissement** | Contenu éducatif, pas un conseil en investissement. Risque de perte en capital. Rôle des professionnels agréés. Signaux d'alerte contre les arnaques. |

## 4. Navigation

- **En-tête fixe sur toutes les pages** : logo Fondamaxxing (retour à la carte) · Carte · Le domaine · Parcours · Glossaire · Progression · 🔍 Recherche (raccourci Ctrl+K) · sélecteur de thème. Sur mobile : menu burger + icône de recherche.
- **Fil d'Ariane** sur toutes les pages sauf l'accueil : `Carte › Famille › Sous-branche › Concept`.
- **Retour à la carte** : le bouton « Voir sur la carte » ouvre la carte centrée sur la page en cours, avec le concept en surbrillance.
- **Dans une fiche** : sommaire collant sur ordinateur (repliable sur mobile), « ← précédente | suivante → » dans le parcours, bloc « Concepts liés », bouton « ✓ Appris ».
- **Pied de page** : avertissement court · Guide de lecture · À propos · Avertissement.
- **Clic sur la carte (✅ validé)** :
  - un clic ou un tap ouvre une **carte d'aperçu** (titre, résumé, repères, prérequis, boutons « Ouvrir la fiche », « ✓ Appris », « Masquer la branche ») ;
  - un double-clic, ou le bouton, ouvre la page.
  - Pourquoi : sur téléphone, ça évite de quitter la carte par erreur en l'explorant.
- **Accessibilité** : navigation complète au clavier, contrastes vérifiés dans tous les thèmes, textes alternatifs, la couleur n'est jamais le seul signal.

## 5. Le maillage (liens entre les pages)

```
            /domaine ─────────────── /parcours (+ 4 profils)
               │                         │
         12 familles ◄──────────────────┤ chaque palier pointe vers ses fiches
               │                         │
         66 sous-branches                │
               │                         ▼
         497 fiches ◄──── prérequis ────► fiches (y compris d'autres familles)
               │  ◄──── concepts liés ──►
               └──── termes ────► /glossaire ──► fiches
```

Chaque fiche reçoit donc des liens de sa famille, de sa sous-branche, des parcours, du glossaire et des autres fiches. Aucune page n'est isolée : le script de contrôle le vérifie.

## 6. Référencement (SEO)

- Titre et description propres à chaque page (ex. « Inflation : définition simple, causes et effets | Fondamaxxing »).
- `sitemap.xml` généré automatiquement, `robots.txt`, adresses canoniques.
- Données structurées : fil d'Ariane et « ressource pédagogique » (schema.org).
- Image d'aperçu pour le partage (réseaux sociaux, messageries).
- Pages générées à l'avance (statiques) : chargement très rapide.
