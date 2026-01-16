# Countdown

## What This Is

A solo Countdown practice web game that recreates the British TV game show experience. Players compete against their own high scores through letters rounds, numbers rounds, and the final conundrum — complete with the iconic 30-second clock and TV-show aesthetic.

## Core Value

Authentic Countdown gameplay that feels like the real show — the timer pressure, the visual style, the satisfaction of beating your best.

## Requirements

### Validated

(None yet — ship to validate)

### Active

**Game Structure**
- [ ] Full game consists of 3 letters rounds, 3 numbers rounds, and 1 conundrum
- [ ] Cumulative scoring across all rounds
- [ ] Persistent high scores saved between sessions

**Letters Round**
- [ ] Player selects vowels or consonants to build 9-letter selection
- [ ] Minimum 3 vowels and 4 consonants enforced
- [ ] 30-second timer with Countdown clock music
- [ ] Player types longest word they can form
- [ ] Word validated via web dictionary lookup
- [ ] Scoring: 1 point per letter, 18 points for 9-letter word

**Numbers Round**
- [ ] Player chooses mix of large (25, 50, 75, 100) and small (1-10) numbers
- [ ] 6 numbers total selected
- [ ] Random 3-digit target generated
- [ ] 30-second timer with Countdown clock music
- [ ] Player enters their achieved number (honour system)
- [ ] Solution displayed after round ends
- [ ] Points based on closeness to target

**Conundrum**
- [ ] 9-letter anagram presented
- [ ] Buzz-in mechanic — player clicks when they know the answer, stopping the clock
- [ ] Word validated via web dictionary lookup
- [ ] 10 points for correct answer

**Visual & Audio**
- [ ] TV-show aesthetic: blue board, letter/number tiles
- [ ] Iconic Countdown clock music during 30-second timers

### Out of Scope

- Multiplayer — this is solo practice only
- Mobile app — web browser only for now
- American spellings — British English only, like the show
- User accounts/login — high scores stored locally

## Context

Countdown is a long-running British game show (since 1982) known for its word and number puzzles. The show has a distinctive visual style with blue backgrounds and white letter tiles. The 30-second "clock" music is iconic and creates the time pressure that makes the game engaging.

Dictionary validation needs to allow British spellings and exclude proper nouns, hyphenated words, and words with apostrophes — matching show rules.

## Constraints

- **Platform**: Web browser (HTML/CSS/JavaScript)
- **Dictionary**: Need reliable web-based dictionary API for word validation
- **Audio**: Need Countdown clock music (30-second track)
- **Storage**: Browser localStorage for high score persistence

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Solo-only | Starting simple, can add multiplayer later | — Pending |
| Honour system for numbers | Verifying arithmetic is complex; show solution instead | — Pending |
| Web lookup for words | Need authoritative dictionary; local wordlist too limiting | — Pending |
| Local storage for scores | No backend needed for MVP | — Pending |

---
*Last updated: 2026-01-16 after initialization*
