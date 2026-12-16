# Clockwork Atelier

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/DJNEUHF/clockwork-atelier-spot/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/DJNEUHF/clockwork-atelier-spot/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

A spot-the-difference game built for [make.fun](https://make.fun). Pip, a round
tabby-cat apprentice, has been tinkering in a sunlit clockmaker's workshop —
and seven things in every scene are not quite as they were. Find them all!

**42 differences · 6 scenes · 3 hints per scene.** Every difference is
object-level: a whole item missing, recolored, flipped, moved, or changed in
count. No squinting at single pixels.

## How to play

Open `game/index.html` in any browser. It is fully offline — no build step,
no external assets, all art drawn in code on canvas.

- Click (or tap) a difference on **either** panel; a gold medallion marks both.
- **H** — hint (spotlight ring, 3 per scene) · **R** — restart scene
- **N / Enter** — next scene after clearing one
- **Arrow keys + Space** — move the crosshair and mark without a mouse
- Fast finds build a combo multiplier; wrong clicks cost 25 points.

## The six scenes

1. **The Grandfather Clock** — pendulum, cuckoo, and a portrait in a hat
2. **The Gear Garden** — gear-flowers, a snail, and one suspicious mushroom
3. **Tea Time Trouble** — tick-tock cookies and a pocket-watch chain
4. **The Night Shift** — fireflies, an owl, and Pip fighting sleep
5. **The Workshop Window** — rooftops, tulips, and a kite that may not exist
6. **The Midnight Launch** — a clockwork airship, goggles, and a mouse stowaway

## Screenshot staging

Deterministic staged states for screenshots, via query parameter:

- `game/index.html?shot=1` — title / money shot over Scene 1
- `game/index.html?shot=2` — Scene 1 gameplay, 0 found, clock at 0:07
- `game/index.html?shot=3` — Scene 4 (Night Shift), 5/7 found, combo popup
- `game/index.html?shot=4` — all six scene postcards (variety shot)

`?level=1..6` jumps straight into a scene for testing.

## Layout

- `game/index.html`, `game/style.css` — 1280×720 stage, HUD, overlays
- `game/js/helpers.js` — canvas toolkit, palette, seeded RNG
- `game/js/pip.js` — Pip the cat and shared props (gears, clocks, shelves)
- `game/js/scenes.js` — the six scenes and their 42 difference definitions
- `game/js/audio.js` — WebAudio chimes (no audio files)
- `game/js/game.js` — state, input, scoring, shot staging
- `main.ts` — tiny Node entry that prints the title and game path
- `vendor/makefun-game.ts` — make.fun metadata stub
