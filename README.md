# Fondamaxxing

Carte interactive et pédagogique des fondements de l'analyse des marchés : macroéconomie, microéconomie, monnaie et taux, géopolitique, marchés et instruments, matières premières, analyse technique, finance comportementale, risque et portefeuille.

> Contenu éducatif, pas un conseil en investissement.

## Avancement

| Phase | Contenu | Statut |
|---|---|---|
| 1 | Compréhension, confirmations, plan d'action | ✅ validée |
| 2 | Sitemap, directions artistiques, arborescence complète | ✅ validée |
| 3 | Système de repérage visuel (mini-carte + légende) | ✅ validée |
| 4 | Construction du site, de la carte, des routes et des thèmes | ✅ validée |
| 5 | Rédaction des fiches par lots | ✅ 497 fiches rédigées : lot 1 ✅ (Fondations + Microéconomie) · lot 2 ✅ (Macroéconomie) · lot 3 ✅ (Monnaie et taux) · lot 4 ✅ (Marchés et instruments, 60 fiches) · lot 5 ✅ (Risque et portefeuille, 38 fiches) · lot 6 ✅ (Finance comportementale, 33 fiches) · lot 7 ✅ (Analyse technique, 45 fiches) · lot 8 ✅ (Géopolitique, 47 fiches) · lot 9 ✅ (Matières premières, 25 fiches) · lot 10 ✅ (Données et actualité, 33 fiches) · lot 11 ✅ (Histoire et cadre, 39 fiches) |
| 6 | Déploiement Vercel et vérification finale | ✅ en ligne sur https://fondamaxxing.vercel.app ; 586 pages explorées sans erreur, 505 pages identiques au build local, aucun débordement à 390 px |

## Documents de travail

- [`docs/phase-2/01-sitemap-et-navigation.md`](docs/phase-2/01-sitemap-et-navigation.md) : pages, URLs, navigation, gabarit des fiches
- [`docs/phase-2/02-directions-artistiques.html`](docs/phase-2/02-directions-artistiques.html) : les 3 pistes visuelles (Atlas retenue)
- [`docs/phase-2/03-arborescence-complete.md`](docs/phase-2/03-arborescence-complete.md) : les 497 concepts de la carte, avec leur URL
- [`docs/phase-3/mini-carte-demo.html`](docs/phase-3/mini-carte-demo.html) : mini-carte de démonstration du système de repérage (à ouvrir dans un navigateur)
- [`docs/phase-3/systeme-visuel.md`](docs/phase-3/systeme-visuel.md) : couleurs, formes, badges et règles du système visuel

## Le site (Phase 4)

- **Stack** : Next.js 16 (App Router, pages statiques), TypeScript, carte SVG maison + d3-hierarchy, recherche MiniSearch.
- **Contenu** : un fichier Markdown par concept dans `content/concepts/<famille>/<concept>.md` (en-tête + texte), `content/taxonomy.json`, `content/domaine.md`, `content/glossaire.json`, `content/parcours.json`.
- **Contrôle** : `npm run validate` vérifie le contenu (prérequis, liens internes, doublons) ; il est lancé automatiquement avant chaque `npm run build`.

### Lancer le site en local

```bash
npm install
npm run dev
```

### Écrire une fiche

1. Ouvre `content/concepts/<famille>/<concept>.md`.
2. Remplis l'en-tête (`resume`, `prerequis`, `lies`, `emoji`, `anglais`) et passe `statut` à `redige`.
3. Écris le texte en suivant le gabarit (sections 1 à 10, conclusion, sources). Une ligne `:::prerequis` ou `:::lies` insère la liste automatique.
4. `npm run validate` pour vérifier.
