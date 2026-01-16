# Roadmap: Countdown

## Overview

Build a solo Countdown practice game with authentic TV-show experience. Start with foundation and styling, then implement each round type independently, finally integrating into a full game with score persistence.

## Phases

- [x] **Phase 1: Foundation & Presentation** — Project setup, timer, TV-show styling, music
- [x] **Phase 2: Letters Round** — Letter selection, word validation, scoring
- [x] **Phase 3: Numbers Round** — Number selection, target, solution display
- [x] **Phase 4: Conundrum & Full Game** — Anagram, buzz-in, game flow, high scores

## Phase Details

### Phase 1: Foundation & Presentation
**Goal**: Base game shell with authentic Countdown look and feel
**Depends on**: Nothing (first phase)
**Requirements**: PRES-01, PRES-02
**Success Criteria** (what must be TRUE):
  1. Game loads in browser with Countdown-style blue background
  2. Letter/number tile components render with TV-show styling
  3. 30-second timer counts down with visual display
  4. Countdown clock music plays during timer
**Research**: Likely (audio source, project setup)
**Research topics**: Countdown clock music source, web audio playback patterns
**Plans**: 1 plan (complete)

### Phase 2: Letters Round
**Goal**: Complete playable letters round
**Depends on**: Phase 1
**Requirements**: LETR-01, LETR-02, LETR-03, LETR-04, LETR-05
**Success Criteria** (what must be TRUE):
  1. Player can build 9-letter selection by choosing vowels/consonants
  2. 30-second timer starts with music when selection complete
  3. Player can type a word and submit it
  4. Word is validated via dictionary API and score displays
**Research**: Likely (external API)
**Research topics**: Dictionary API for British English word validation
**Plans**: 1 plan (complete)

### Phase 3: Numbers Round
**Goal**: Complete playable numbers round
**Depends on**: Phase 1
**Requirements**: NUMB-01, NUMB-02, NUMB-03, NUMB-04, NUMB-05, NUMB-06
**Success Criteria** (what must be TRUE):
  1. Player can select 6 numbers (mix of large/small)
  2. Random 3-digit target displays
  3. 30-second timer with music runs
  4. Player enters achieved number, solution displays, score awarded
**Research**: Unlikely (internal arithmetic logic)
**Plans**: 1 plan (complete)

### Phase 4: Conundrum & Full Game
**Goal**: Complete game with all round types and persistence
**Depends on**: Phase 2, Phase 3
**Requirements**: CNDM-01, CNDM-02, CNDM-03, CNDM-04, GAME-01, GAME-02, GAME-03
**Success Criteria** (what must be TRUE):
  1. 9-letter anagram displays for conundrum
  2. Player can buzz in to stop clock and enter answer
  3. Full game runs: 3 letters → 3 numbers → 1 conundrum sequence
  4. Score accumulates across all rounds
  5. High scores persist in localStorage
**Research**: Unlikely (internal patterns)
**Plans**: 2 plans (complete)

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation & Presentation | 1/1 | Complete | 2026-01-16 |
| 2. Letters Round | 1/1 | Complete | 2026-01-16 |
| 3. Numbers Round | 1/1 | Complete | 2026-01-16 |
| 4. Conundrum & Full Game | 2/2 | Complete | 2026-01-16 |

---
*Roadmap created: 2026-01-16*
