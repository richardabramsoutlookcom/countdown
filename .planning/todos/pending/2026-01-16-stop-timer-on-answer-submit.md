---
created: 2026-01-16T12:00
title: Stop timer on answer submit
area: ui
files:
  - index.html
  - (timer logic)
---

## Problem

When a player submits an answer, the timer continues running instead of stopping. The timer should freeze the moment the answer is submitted so the player knows their time is locked in.

## Solution

TBD - Find the answer submit handler and add a timer stop call. Likely involves clearing the interval that runs the countdown.
