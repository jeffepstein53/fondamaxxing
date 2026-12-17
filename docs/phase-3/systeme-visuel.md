# Fondamaxxing · Phase 3 · Système de repérage visuel

> Référence pour la construction (Phase 4). Démo interactive : `mini-carte-demo.html`.
> Règle d'or : **chaque information passe par au moins deux signaux**. La couleur n'est jamais seule.

## 1. Couleur = famille (+ numéro + nom écrit)

Deux versions de chaque couleur :
- **Encre**, pour les thèmes clairs (Atlas, Clair, Néo-pédago), avec du texte blanc sur les pastilles.
- **Lumineuse**, pour les thèmes sombres (Sombre, Salle des marchés), avec du texte sombre sur les pastilles.

| # | Famille | Encre (clair) | Lumineuse (sombre) |
|---|---|---|---|
| 1 | Fondations et prérequis | `#4F5866` graphite | `#B5BDC9` |
| 2 | Microéconomie | `#B5551A` orange brûlé | `#F5A566` |
| 3 | Macroéconomie | `#2B4FA8` cobalt | `#8FA8FF` |
| 4 | Monnaie, banques centrales et taux | `#2B7A4B` vert sapin | `#7FD1A1` |
| 5 | Marchés et instruments | `#1D6E9E` bleu pétrole | `#6CC8F0` |
| 6 | Géopolitique | `#B23A2C` terracotta | `#F38B7E` |
| 7 | Matières premières et énergie | `#7A5530` brun terre | `#D2B07E` |
| 8 | Analyse technique | `#6A3FB0` violet | `#BFA0FF` |
| 9 | Finance comportementale | `#B02E68` framboise | `#F28CBA` |
| 10 | Risque et portefeuille | `#667514` olive | `#CCD86A` |
| 11 | Données, indicateurs et actualité | `#0B7A70` sarcelle | `#4FD8C6` |
| 12 | Histoire, cadre légal et grands débats | `#6B5F57` taupe | `#D4C6BA` |

Contrôles effectués par calcul :
- texte blanc sur les pastilles encre : contraste ≥ 4,9:1 ;
- texte sombre sur les pastilles lumineuses : ≥ 7,9:1 ;
- traits sur le fond papier : ≥ 4,3:1 ;
- écart minimal entre deux familles : ΔE2000 ≥ 11, en clair comme en sombre.

Sur l'anneau de la carte, les paires de couleurs les plus proches ne sont jamais voisines.

**Sous-branche** : même couleur que sa famille, mélangée au fond (12 % en clair, 16 % en sombre), avec un contour et un texte à la couleur de la famille.

## 2. Forme = nature de la notion

| Forme | Nature |
|---|---|
| ○ Cercle | Concept, notion |
| △ Triangle | Théorie, loi, modèle |
| ▢ Carré arrondi | Méthode, outil |
| ⬡ Hexagone | Indicateur, mesure |
| ◇ Losange | Piège, idée reçue |
| ⬭ Capsule | Événement, cas pratique |
| ⬠ Pentagone | Acteur, institution |

## 3. Badge = niveau (couleur + lettre)

| Badge | Niveau | Couleur (identique dans tous les thèmes) |
|---|---|---|
| **D** | Débutant | `#18803D` vert |
| **I** | Intermédiaire | `#B35C00` orange |
| **E** | Expert | `#C02035` rouge |

Lettre blanche, contraste ≥ 4,7:1. Le badge est placé en haut à droite du nœud.

## 4. Autres repères

| Repère | Signaux |
|---|---|
| **Essentiel** | Contour doré (`#A67C00` en clair, `#FFD24D` en sombre) + ★ en haut à gauche + titre en gras |
| **Appris** | Forme remplie de la couleur de la famille + coche ✓ en bas à droite |
| **Prérequis** | Pointillés ronds fléchés vers la notion qui en dépend + liste « À voir avant » dans l'aperçu et la fiche |
| **Branche masquée** | Pastille grise en pointillés, icône ⊘, lien en pointillés ; restaurable d'un clic (et bouton « Restaurer » dans la barre d'outils) |
| **Branche repliée** | Bulle « +N » = nombre de concepts cachés ; « − » quand elle est dépliée |
| **Sélection / focus clavier** | Anneau en tirets à la couleur d'accent du thème |

## 5. Mêmes codes partout

- **Carte** : forme, couleur, badge, contour doré, coche, pointillés.
- **Listes** (pages de famille et de sous-branche, parcours, glossaire, progression) : icône de forme en couleur de famille + puce de niveau + puce « ★ Essentiel » + puce « ✓ Appris ».
- **En-tête de fiche** : puce de famille (numéro + nom) + puce de nature + puce de niveau + puce « Essentiel » + puce « Appris ».

## 6. Comportements validés en démo

- Un clic sur un concept ouvre une **carte d'aperçu** (résumé, repères, prérequis, Ouvrir la fiche, Marquer appris, Masquer la branche).
- Filtres : niveau (Tous / D / I / E), « Essentiels », recherche. Les notions hors filtre s'estompent, elles ne disparaissent pas.
- Déplacement : glisser, molette, boutons + / − / recentrer / plein écran.
- L'état (appris, branches masquées, filtres, thème) est sauvegardé dans le navigateur.
- Thèmes : Atlas (par défaut), Clair, Sombre, Salle des marchés, Néo-pédago.
