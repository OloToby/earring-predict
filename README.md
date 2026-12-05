# Earring Predict

La fiche technique d'un morceau avant sa sortie : tempo, niveaux, structure. L'analyse se fait dans le navigateur.
*A track's technical sheet before release: tempo, levels, structure. Analysis runs in the browser.*

**[Essayer · Try it](https://earring-predict.vercel.app)** · [Étude de cas (FR)](docs/ETUDE-DE-CAS.fr.md) · [Case study (EN)](docs/CASE-STUDY.en.md)

![Fiche d'analyse de l'extrait de synthèse](docs/captures/2-fiche.png)

| Accueil · Home | Mobile |
|---|---|
| ![Accueil](docs/captures/1-accueil.png) | <img src="docs/captures/3-mobile.png" width="260" alt="Version mobile"> |

## Lancer · Run

```bash
npm ci
npm run dev
npm test        # 9 tests
npm run build   # tests puis build
```

La maquette précédente (données simulées) reste sous l'étiquette [`v1-maquette`](https://github.com/OloToby/earring-predict/tree/v1-maquette).
