# Case study: Earring Predict

## Starting point
Version 1 was a dashboard mock-up with simulated data that announced predictions without any model. Version 2 drops prediction and measures what can be measured.

## Architecture
```mermaid
flowchart LR
  F[Audio file] --> D[Web Audio decoding]
  D --> A[analyse.js: levels, tempo, structure]
  A --> UI[Sheet, waveform]
  UI --> J[JSON export]
```

## Decisions and trade-offs
| Decision | Gain | Cost |
|---|---|---|
| Everything in the browser | An unreleased track is never uploaded; static hosting | Bound by device memory (80 MB maximum) |
| Hand-written signal code, no library | Small, readable, testable | Less accurate than specialised tools |
| Tempo by autocorrelation | Simple | May report half or double |
| Structure from level changes | Explainable | Ignores harmony and timbre |
| RMS level | Easy to verify | Not a substitute for LUFS |

## Verification
Nine tests on synthetic signals with known answers. A purpose-made 128 BPM WAV file was read as 128 BPM in the browser. Not evaluated on commercial recordings.

## Next steps
LUFS metering (ITU-R BS.1770), a Web Worker so the page does not freeze, tempo evaluation on an annotated corpus.
