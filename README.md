# twinlight-atelier-spot-difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ZhangHaozhi001/twinlight-atelier-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ZhangHaozhi001/twinlight-atelier-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Twinlight Atelier is a spot-the-difference game about a clockmaker-restorer
repairing twin paintings. Five procedural scenes (a dawn harbor, a
clockmaker's bench, a glasshouse, a night market, and an observatory) are
shown side by side; the right copy hides nine changes. Click either painting
to mark a find, spend hints wisely, raise the synced magnifier with Shift,
or hunt with the mirrored keyboard reticle before the lamp oil runs out.

## Run it

```sh
python3 -m http.server 8080 --directory game
# then open http://localhost:8080 in desktop Chrome (or open game/index.html directly)
```

## How to play

- Click a difference on either painting: a gold ring marks both copies and
  the remaining counter drops.
- Wrong clicks cost 5 seconds of lamp oil and 25 points.
- Hint (H) shimmers over one unfound change, 3 per painting, 60 points each.
- Hold Shift or toggle Lens for a magnifier synced across both paintings.
- Arrow keys move a mirrored reticle; Enter or Space marks; R restarts;
  Esc pauses. Progress, stars, and best scores save in localStorage.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
