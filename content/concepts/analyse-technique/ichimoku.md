---
titre: "Ichimoku"
emoji: "☁️"
anglais: "Ichimoku Kinko Hyo"
sousBranche: indicateurs
ordre: 9
nature: indicateur
niveau: expert
essentiel: false
resume: "Un système japonais « tout en un » qui dessine à la fois tendance, momentum, supports et résistances à l'aide de cinq lignes et d'un nuage. Riche et lisible d'un coup d'œil, il reste un ensemble de moyennes de plus hauts et plus bas, avec leurs retards."
prerequis: ["moyennes-mobiles", "supports-resistances"]
lies: ["moyennes-mobiles", "tendance", "supports-resistances", "macd", "croisements", "sur-optimisation", "multi-unites-de-temps", "backtesting"]
statut: redige
---

Imagine un tableau de bord d'avion regroupant sur un seul cadran l'altitude, la vitesse, le cap et la zone de turbulences. Tu n'as pas besoin de dix instruments, un seul cadran suffit pour avoir une idée d'ensemble. L'**Ichimoku** est un cadran de ce type pour un graphique de prix.

## 1. C'est quoi ? 🧩

**Ichimoku Kinko Hyo** (« graphique d'équilibre en un coup d'œil ») a été conçu par **Goichi Hosoda**, un journaliste japonais qui l'a présenté en 1969 sous le pseudonyme d'Ichimoku Sanjin, après plusieurs décennies de recherche selon les récits [à vérifier à la source]. Il est très populaire au Japon et en Forex.

Il comprend **cinq lignes** :

| Ligne | Calcul (réglage standard) | Rôle |
|---|---|---|
| **Tenkan-sen** (ligne de conversion) | (plus haut + plus bas) ÷ 2 sur **9** périodes | tendance de court terme |
| **Kijun-sen** (ligne de base) | (plus haut + plus bas) ÷ 2 sur **26** périodes | tendance de moyen terme, support/résistance |
| **Senkou Span A** | moyenne de Tenkan et Kijun, tracée **26 périodes en avant** | bord du nuage |
| **Senkou Span B** | (plus haut + plus bas) ÷ 2 sur **52** périodes, tracée 26 en avant | bord du nuage |
| **Chikou Span** | clôture du jour, tracée **26 périodes en arrière** | confirmation |

La zone entre Senkou A et B forme le **nuage** (*kumo*).

Les durées 9, 26 et 52 sont parfois rattachées à la semaine de travail japonaise de six jours (environ 1,5 semaine, 1 mois, 2 mois) [à vérifier à la source].

> **En langage de pro :** *Ichimoku Kinko Hyo*, *tenkan-sen*, *kijun-sen*, *senkou span*, *chikou span*, *kumo (cloud)*, *TK cross*.

## 2. Avant de commencer 🧱

:::prerequis

## 3. Pourquoi ça compte 💡

- **Il donne une vue d'ensemble immédiate** : tendance, élan, zones de support et de résistance projetées.
- **Il est très utilisé en Forex, en Asie et sur les cryptoactifs.**
- **Il est fondé sur des milieux de fourchette** plutôt que sur des clôtures, ce qui change un peu la perspective.

## 4. Comment ça marche ⚙️

### Un exemple de calcul

Sur une série illustrative de 30 clôtures qui montent de 100 à 125 (on utilise ici les clôtures comme proxy des plus hauts et plus bas) :

- **Tenkan** = (plus haut des 9 dernières + plus bas des 9 dernières) ÷ 2 ≈ **121**.
- **Kijun** = même calcul sur 26 périodes ≈ **114**.

Tenkan > Kijun : élan à court terme supérieur à celui de moyen terme (signal haussier).

### La lecture classique

1. **Position par rapport au nuage** : prix au-dessus = tendance haussière ; dessous = baissière ; dedans = zone d'incertitude.
2. **Couleur et épaisseur du nuage** : un nuage épais est une zone de support ou de résistance forte ; sa couleur dépend du sens de Senkou A par rapport à B.
3. **Croisement Tenkan/Kijun** (« TK cross »), au-dessus du nuage de préférence : signal d'achat.
4. **Chikou Span** au-dessus des prix d'il y a 26 périodes : confirmation haussière.
5. **Le nuage futur** (déjà dessiné) : indique les zones de support et de résistance à venir.

Un signal fort combine plusieurs de ces conditions.

### Ce que cela vaut

- **Ce n'est pas magique** : Ichimoku est construit sur des **milieux de fourchette** et des moyennes décalées. Il contient la même information de base que des moyennes mobiles et des niveaux de plus hauts/plus bas, mis en forme.
- **Le décalage** donne l'illusion de « voir l'avenir » : le nuage futur n'est qu'une projection de données passées.
- **Les tests académiques** sont rares et peu concluants [à vérifier à la source].

### Limites

- **Beaucoup de paramètres et de lignes** : risque d'empilement (voir [Empiler et sur-optimiser les indicateurs](/analyse-technique/sur-optimisation)).
- **Réglages 9-26-52** conçus pour des marchés journaliers des années 1960 ; leur pertinence à d'autres échelles est discutée.
- **Faux signaux** dans les marchés sans tendance, comme tous les outils de moyennes.

## 5. Exemples réels 🌍

- **Le Forex** : de nombreux traders utilisent l'Ichimoku sur des graphiques de 1 heure à journalier.
- **Les cryptoactifs** : le nuage est un repère courant de tendance.
- **Les médias financiers japonais** en font un indicateur grand public depuis des décennies.

## 6. Passer à la pratique 🛠️

1. **Commence par la position du prix par rapport au nuage** : c'est la lecture la plus simple.
2. **Évite de trader dans le nuage** : l'incertitude y est maximale.
3. **Combine avec la structure du marché** et le contexte de l'échelle supérieure.
4. **Garde les réglages standards** ou ajuste-les de manière cohérente pour des marchés qui ne se négocient pas six jours sur sept (certains utilisent 10-30-60 pour les marchés ouverts du lundi au vendredi) [à vérifier à la source].
5. **Teste** ton utilisation avant d'y engager de l'argent.

*Contenu éducatif, pas un conseil en investissement personnalisé.*

## 7. Les erreurs classiques ⚠️

- **Croire que le nuage prédit l'avenir.**
- **Exiger toutes les conditions** et ne jamais trader, ou n'en exiger aucune et trader tout.
- **Empiler Ichimoku avec RSI, MACD et Bollinger.**
- **Ignorer le contexte** de l'échelle supérieure.

## 8. Niveau expert 🎓

- **Milieux de fourchette et canaux de Donchian.** Tenkan et Kijun sont les milieux de canaux de Donchian sur 9 et 26 périodes ; le système est donc un cousin des règles de cassure (voir [Cassures et fausses cassures](/analyse-technique/fausses-cassures)).
- **Informations contenues.** Les quatre lignes avancées contiennent de l'information redondante ; le nuage condense l'écart entre moyennes d'extrêmes.
- **Optimisation.** Des versions optimisées des paramètres sur un historique donné sont particulièrement exposées au sur-ajustement.

## 9. Concepts liés 🔗

:::lies

## 10. Conseils pratiques ✅

- Prix au-dessus du nuage : biais haussier ; en dessous : baissier ; dedans : incertitude.
- Le nuage futur est une projection du passé, pas une prévision.
- Utilise-le avec un contexte de tendance.
- Ne l'empile pas avec d'autres indicateurs.

## Conclusion 🏁

L'Ichimoku est un outil séduisant parce qu'il organise en un seul tableau beaucoup d'informations déjà présentes dans le prix. Ses signaux sont lisibles, mais ils restent des indicateurs de tendance avec leur retard. Comme les autres, il vaut par la discipline avec laquelle on l'utilise.

À toi de jouer : affiche un Ichimoku sur un graphique journalier et note pendant un mois la position du prix par rapport au nuage, en la confrontant au mouvement ultérieur.

## Sources 📚

- Goichi Hosoda, *Ichimoku Kinko Hyo* (1969), cf. traductions et commentaires de Manesh Patel, *Trading with Ichimoku Clouds* (2010).
- Nicole Elliott, *Ichimoku Charts* (2007).
- John Murphy, *Technical Analysis of the Financial Markets* (1999).
- Steve Nison, *Beyond Candlesticks* (1994).
