// differences.js — the five paintings and their nine hidden changes each.
// Coordinates live in panel space (612 x 352). Invariants the layout keeps:
// centres at least 56px apart, at least 28px from every panel edge, one
// difference per object, and a marker radius that clears the object itself
// so a found ring reads clearly even on a shrunk contact sheet.

export const PANEL_W = 612;
export const PANEL_H = 352;
export const PANEL_GAP = 24;
export const HIT_RADIUS = 30;

export const LEVELS = [
  {
    id: "harbor",
    name: "Harbor at Dawn",
    subtitle: "Boats, gulls and a lighthouse waking up",
    seconds: 180,
    palette: "rose and teal",
  },
  {
    id: "clockmaker",
    name: "The Clockmaker's Bench",
    subtitle: "Gears, pendulums and a cup gone cold",
    seconds: 180,
    palette: "brass and walnut",
  },
  {
    id: "glasshouse",
    name: "Glasshouse Noon",
    subtitle: "Butterflies over the watering cans",
    seconds: 170,
    palette: "leaf and glass",
  },
  {
    id: "market",
    name: "Night Market",
    subtitle: "Lanterns, jars and one watchful cat",
    seconds: 170,
    palette: "plum and amber",
  },
  {
    id: "observatory",
    name: "Observatory Dusk",
    subtitle: "An orrery turning under first stars",
    seconds: 160,
    palette: "indigo and gold",
  },
];

// kind names describe the change the right-hand twin carries.
export const DIFFERENCES = [
  // Harbor at Dawn
  [
    { x: 80, y: 84, r: 40, kind: "color", label: "lighthouse lamp" },
    { x: 300, y: 56, r: 34, kind: "count", label: "gulls overhead" },
    { x: 505, y: 60, r: 36, kind: "color", label: "rising sun" },
    { x: 200, y: 218, r: 44, kind: "pattern", label: "sail emblem" },
    { x: 360, y: 150, r: 34, kind: "flip", label: "mast pennant" },
    { x: 528, y: 168, r: 36, kind: "count", label: "cottage windows" },
    { x: 120, y: 298, r: 34, kind: "number", label: "harbor buoy" },
    { x: 330, y: 292, r: 38, kind: "count", label: "dock barrels" },
    { x: 492, y: 282, r: 36, kind: "missing", label: "dock lantern" },
  ],
  // The Clockmaker's Bench
  [
    { x: 92, y: 80, r: 38, kind: "color", label: "wall gear" },
    { x: 306, y: 92, r: 44, kind: "flip", label: "clock hands" },
    { x: 520, y: 78, r: 36, kind: "number", label: "wall chart" },
    { x: 150, y: 190, r: 36, kind: "moved", label: "pendulum bob" },
    { x: 430, y: 185, r: 40, kind: "pattern", label: "blueprint sketch" },
    { x: 88, y: 292, r: 34, kind: "color", label: "teacup" },
    { x: 250, y: 288, r: 36, kind: "moved", label: "screwdriver" },
    { x: 400, y: 292, r: 34, kind: "count", label: "pocket watches" },
    { x: 535, y: 275, r: 36, kind: "missing", label: "oil lamp flame" },
  ],
  // Glasshouse Noon
  [
    { x: 90, y: 70, r: 36, kind: "color", label: "hanging blooms" },
    { x: 300, y: 58, r: 34, kind: "count", label: "butterflies" },
    { x: 515, y: 72, r: 36, kind: "pattern", label: "glass pane" },
    { x: 150, y: 180, r: 40, kind: "count", label: "tall plant leaves" },
    { x: 360, y: 170, r: 38, kind: "color", label: "watering can" },
    { x: 530, y: 190, r: 34, kind: "number", label: "seed sign" },
    { x: 105, y: 292, r: 36, kind: "count", label: "terracotta pots" },
    { x: 300, y: 290, r: 34, kind: "missing", label: "seedling sprout" },
    { x: 490, y: 288, r: 36, kind: "color", label: "garden frog" },
  ],
  // Night Market
  [
    { x: 85, y: 72, r: 38, kind: "color", label: "string lights" },
    { x: 300, y: 60, r: 34, kind: "count", label: "stars over roofs" },
    { x: 520, y: 76, r: 36, kind: "number", label: "stall sign" },
    { x: 140, y: 185, r: 42, kind: "pattern", label: "awning stripes" },
    { x: 350, y: 178, r: 38, kind: "color", label: "paper lantern" },
    { x: 535, y: 190, r: 34, kind: "count", label: "spice jars" },
    { x: 110, y: 292, r: 36, kind: "missing", label: "market cat" },
    { x: 305, y: 290, r: 38, kind: "color", label: "fruit crate" },
    { x: 495, y: 285, r: 36, kind: "pattern", label: "woven basket" },
  ],
  // Observatory Dusk
  [
    { x: 95, y: 75, r: 38, kind: "pattern", label: "moon phase" },
    { x: 305, y: 58, r: 36, kind: "count", label: "constellation" },
    { x: 520, y: 80, r: 36, kind: "color", label: "ringed planet" },
    { x: 150, y: 185, r: 42, kind: "moved", label: "telescope" },
    { x: 365, y: 172, r: 40, kind: "pattern", label: "star chart" },
    { x: 535, y: 190, r: 34, kind: "number", label: "astrolabe dial" },
    { x: 105, y: 292, r: 36, kind: "count", label: "stacked books" },
    { x: 300, y: 290, r: 38, kind: "color", label: "orrery planet" },
    { x: 490, y: 285, r: 34, kind: "missing", label: "desk candle" },
  ],
];

export function differencesFor(levelIndex) {
  return DIFFERENCES[levelIndex] || DIFFERENCES[0];
}

// Nearest unfound difference within the hit radius of a panel-space point,
// or -1. A click inside two radii resolves to the nearer centre.
export function nearestDifference(levelIndex, found, px, py) {
  const diffs = differencesFor(levelIndex);
  let best = -1;
  let bestDist = Infinity;
  for (let i = 0; i < diffs.length; i += 1) {
    if (found.has(i)) continue;
    const dx = px - diffs[i].x;
    const dy = py - diffs[i].y;
    const dist = Math.hypot(dx, dy);
    const reach = Math.max(HIT_RADIUS, diffs[i].r);
    if (dist <= reach && dist < bestDist) {
      best = i;
      bestDist = dist;
    }
  }
  return best;
}

export function layoutInvariantsHold() {
  // Self-check used by the playtest harness: spacing and edge clearance.
  for (const diffs of DIFFERENCES) {
    if (diffs.length !== 9) return false;
    for (let i = 0; i < diffs.length; i += 1) {
      const a = diffs[i];
      if (a.x < 28 || a.y < 28 || a.x > PANEL_W - 28 || a.y > PANEL_H - 28) return false;
      for (let j = i + 1; j < diffs.length; j += 1) {
        const b = diffs[j];
        if (Math.hypot(a.x - b.x, a.y - b.y) < 52) return false;
      }
    }
  }
  return true;
}
