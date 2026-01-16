# Requirements: Countdown

**Defined:** 2026-01-16
**Core Value:** Authentic Countdown gameplay that feels like the real show — the timer pressure, the visual style, the satisfaction of beating your best.

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases.

### Game Structure

- [x] **GAME-01**: Player plays full game with 3 letters rounds, 3 numbers rounds, and 1 conundrum
- [x] **GAME-02**: Score accumulates across all rounds
- [x] **GAME-03**: High scores persist between sessions via localStorage

### Letters Round

- [x] **LETR-01**: Player selects vowels or consonants to build 9-letter selection
- [x] **LETR-02**: 30-second timer plays with Countdown clock music
- [x] **LETR-03**: Player types longest word they can form from the letters
- [x] **LETR-04**: Word validated via web dictionary API
- [x] **LETR-05**: Scoring: 1 point per letter, 18 points for 9-letter word

### Numbers Round

- [x] **NUMB-01**: Player chooses mix of large (25, 50, 75, 100) and small (1-10) numbers
- [x] **NUMB-02**: 6 numbers selected with random 3-digit target generated
- [x] **NUMB-03**: 30-second timer plays with Countdown clock music
- [x] **NUMB-04**: Player enters their achieved number (honour system)
- [x] **NUMB-05**: Solution displayed after round ends
- [x] **NUMB-06**: Points awarded based on closeness to target

### Conundrum

- [x] **CNDM-01**: 9-letter anagram presented to player
- [x] **CNDM-02**: Buzz-in mechanic — clicking stops the clock
- [x] **CNDM-03**: Answer validated via dictionary lookup
- [x] **CNDM-04**: 10 points awarded for correct answer

### Presentation

- [x] **PRES-01**: TV-show aesthetic with blue board and letter/number tiles
- [x] **PRES-02**: Countdown clock music plays during 30-second timers

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Letters Round

- **LETR-V2-01**: Enforce minimum 3 vowels and 4 consonants in selection

## Out of Scope

Explicitly excluded. Documented to prevent scope creep.

| Feature | Reason |
|---------|--------|
| Multiplayer | Solo practice only |
| Mobile app | Web browser only for now |
| American spellings | British English only, like the show |
| User accounts/login | High scores stored locally |

## Traceability

Which phases cover which requirements. Updated by create-roadmap.

| Requirement | Phase | Status |
|-------------|-------|--------|
| PRES-01 | Phase 1 | Complete |
| PRES-02 | Phase 1 | Complete |
| LETR-01 | Phase 2 | Complete |
| LETR-02 | Phase 2 | Complete |
| LETR-03 | Phase 2 | Complete |
| LETR-04 | Phase 2 | Complete |
| LETR-05 | Phase 2 | Complete |
| NUMB-01 | Phase 3 | Complete |
| NUMB-02 | Phase 3 | Complete |
| NUMB-03 | Phase 3 | Complete |
| NUMB-04 | Phase 3 | Complete |
| NUMB-05 | Phase 3 | Complete |
| NUMB-06 | Phase 3 | Complete |
| CNDM-01 | Phase 4 | Complete |
| CNDM-02 | Phase 4 | Complete |
| CNDM-03 | Phase 4 | Complete |
| CNDM-04 | Phase 4 | Complete |
| GAME-01 | Phase 4 | Complete |
| GAME-02 | Phase 4 | Complete |
| GAME-03 | Phase 4 | Complete |

**Coverage:**
- v1 requirements: 20 total
- Mapped to phases: 20
- Unmapped: 0 ✓

---
*Requirements defined: 2026-01-16*
*Last updated: 2026-01-16 after Phase 4 completion*
