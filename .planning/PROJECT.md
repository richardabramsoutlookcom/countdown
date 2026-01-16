# Countdown

## What This Is

A solo Countdown practice web game that recreates the British TV game show experience. Players compete against their own high scores through letters rounds, numbers rounds, and the final conundrum — complete with the iconic 30-second clock and TV-show aesthetic. Now with full 7-round game mode and persistent high scores.

## Core Value

Authentic Countdown gameplay that feels like the real show — the timer pressure, the visual style, the satisfaction of beating your best.

## Requirements

### Validated

- Full game consists of 3 letters rounds, 3 numbers rounds, and 1 conundrum — v1.0
- Cumulative scoring across all rounds — v1.0
- Persistent high scores saved between sessions (localStorage, top 5) — v1.0
- Player selects vowels or consonants to build 9-letter selection — v1.0
- 30-second timer with Countdown clock music — v1.0
- Player types longest word they can form — v1.0
- Word validated via web dictionary lookup (Free Dictionary API) — v1.0
- Scoring: 1 point per letter, 18 points for 9-letter word — v1.0
- Player chooses mix of large (25, 50, 75, 100) and small (1-10) numbers — v1.0
- 6 numbers total selected with random 3-digit target — v1.0
- Player enters their achieved number (honour system) — v1.0
- Solution displayed after round ends (step-by-step arithmetic) — v1.0
- Points based on closeness to target (10/7/5/0) — v1.0
- 9-letter anagram presented (scrambled with Fisher-Yates) — v1.0
- Buzz-in mechanic — player clicks to stop clock — v1.0
- 10 points for correct conundrum answer — v1.0
- TV-show aesthetic: deep blue gradient, white tiles — v1.0
- Tab navigation between round types — v1.0

### Active

- [ ] Enforce minimum 3 vowels and 4 consonants in letter selection

### Out of Scope

- Multiplayer — this is solo practice only
- Mobile app — web browser only for now
- American spellings — British English only, like the show
- User accounts/login — high scores stored locally

## Context

Shipped v1.0 MVP with 2,734 lines of HTML/CSS/JavaScript.
Tech stack: Vanilla HTML/CSS/JS, Free Dictionary API (dictionaryapi.dev).
All three round types fully playable with full game mode integration.
High scores persist via localStorage (top 5 scores).

**User setup:** Add `audio/countdown.mp3` for the iconic clock music (timer works without it).

## Constraints

- **Platform**: Web browser (HTML/CSS/JavaScript)
- **Dictionary**: Free Dictionary API (dictionaryapi.dev) — no auth required
- **Audio**: User-supplied countdown.mp3 for clock music
- **Storage**: Browser localStorage for high score persistence

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Solo-only | Starting simple, can add multiplayer later | Good |
| Honour system for numbers | Verifying arithmetic is complex; show solution instead | Good |
| Web lookup for words | Need authoritative dictionary; local wordlist too limiting | Good |
| Local storage for scores | No backend needed for MVP | Good |
| Deep blue gradient background | Authentic TV-show aesthetic | Good |
| Audio loops if < 30s | Handle variable-length audio files | Good |
| Graceful audio degradation | Timer works without music file | Good |
| Free Dictionary API | Free, no auth required, works well | Good |
| TV-show weighted letters | Authentic letter distributions (E most common) | Good |
| 9-letter bonus (18 pts) | Match Countdown scoring rules | Good |
| Tab navigation | Easy switching between round types | Good |
| Recursive solver with early exit | Finds exact or closest solution efficiently | Good |
| Fisher-Yates shuffle | Fair letter randomization for conundrum | Good |
| 7-round sequence | Match TV show format (3L, 3N, 1C) | Good |
| Callback pattern for rounds | Clean round-to-round communication | Good |

---
*Last updated: 2026-01-16 after v1.0 milestone*
