# Étude de cas : Earring Predict

## Point de départ
La première version était une maquette de tableau de bord avec des données simulées, qui annonçait une prédiction sans modèle. La version 2 abandonne la prédiction et mesure ce qui peut l'être.

## Architecture
```mermaid
flowchart LR
  F[Fichier audio] --> D[Décodage Web Audio]
  D --> A[analyse.js : niveaux, tempo, structure]
  A --> UI[Fiche, forme d'onde]
  UI --> J[Export JSON]
```

## Décisions et compromis
| Décision | Apport | Coût |
|---|---|---|
| Tout dans le navigateur | Un titre inédit n'est jamais envoyé ; hébergement statique | Limité par la mémoire de l'appareil (80 Mo au plus) |
| Calculs écrits à la main, sans bibliothèque | Petit, lisible, testable | Moins précis que des outils spécialisés |
| Tempo par autocorrélation | Simple | Peut sortir la moitié ou le double |
| Structure par changements de niveau | Explicable | Ignore harmonie et timbre |
| Niveau en RMS | Facile à vérifier | Ne remplace pas une mesure LUFS |

## Vérification
Neuf tests sur des signaux de synthèse au résultat connu. Un fichier WAV de contrôle à 128 BPM, généré pour l'occasion, a été reconnu à 128 BPM dans le navigateur. Aucune évaluation sur des morceaux du commerce.

## Suites
Mesure LUFS (ITU-R BS.1770), calcul dans un Web Worker pour ne pas figer la page, évaluation du tempo sur un corpus annoté.
