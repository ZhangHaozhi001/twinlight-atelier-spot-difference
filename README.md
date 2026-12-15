# Twinlight Atelier — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ZhangHaozhi001/twinlight-atelier-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ZhangHaozhi001/twinlight-atelier-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A clockmaker-restorer repairs twin paintings. Each of the five scenes is
shown twice, side by side — and the right-hand twin hides **nine changes**:
a lamp that changed colour, gulls that multiplied, a pennant flipped, a
cat that vanished. Find them all before the lamp oil runs dry.

All art is procedural canvas painting (no image assets), all sound is
synthesized with WebAudio (no audio files), and the game runs fully
offline from static files.

## The five paintings

1. **Harbor at Dawn** — boats, gulls and a lighthouse waking up
2. **The Clockmaker's Bench** — gears, pendulums and a cup gone cold
3. **Glasshouse Noon** — butterflies over the watering cans
4. **Night Market** — lanterns, spice jars and one watchful cat
5. **Observatory Dusk** — an orrery turning under first stars

Paintings unlock in order. Stars, best scores and preferences persist in
`localStorage` (versioned, corrupt-save safe).

## How to play

- **Click either painting** where the twins disagree. A correct mark
  rings the difference in gold on **both** panels, chimes a rising note,
  and the big counter drops: *"5 of 9 remain"*.
- A wrong click shakes the frame, costs 25 points and 5 seconds of lamp
  oil. Streaks of correct finds earn bonus points.
- **Hint** (3 per painting, −60 points) sends a shimmering dashed ring
  around one unfound difference on both panels.
- **Magnifier**: hold **Shift** or toggle the button — synced twin
  lenses follow your cursor over both paintings at once.
- Finish with oil to spare for time bonus; finish without hints for a
  clean-restoration bonus. Earn up to three stars per painting.

## Controls

| Input | Action |
| --- | --- |
| Mouse / touch | Mark a difference on either panel |
| Arrow keys | Move the brass reticle (mirrored on both panels) |
| Enter / Space | Mark at the reticle |
| H | Use a hint |
| Shift (hold) / M | Magnifier lenses |
| R | Restart the painting |
| Esc | Pause / resume |

Pause, restart, mute and a high-contrast marker mode live in the header.
The game respects `prefers-reduced-motion`, keeps visible focus outlines,
and labels its controls for assistive technology.

## Run it

Serve the `game/` folder with any static file server and open
`index.html` in desktop Chrome — no build step, no network requests:

```sh
npx serve game        # or: python3 -m http.server -d game
```

The hand-in program copies `game/` and `screenshots/` to the output
directory and writes `dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Source layout

- `game/index.html` — header counter, twin stage, overlays
- `game/styles.css` — frame-first layout sized for 1280×480
- `game/src/scenes.js` — five procedural scene painters
- `game/src/differences.js` — the 45 hidden changes and hit testing
- `game/src/art.js` — shared canvas painters (gears, lanterns, cats…)
- `game/src/main.js` — state, scoring, markers, magnifier, timer
- `game/src/input.js` — mouse, touch and keyboard reticle
- `game/src/hud.js` — remaining counter, lamp oil, result cards
- `game/src/audio.js` — synthesized chimes and atelier hum
- `game/src/save.js` — versioned progress with corrupt-save recovery
- `main.ts` — dossier hand-in (Node 22, standard library only)

## License

MIT — see [LICENSE](LICENSE).
