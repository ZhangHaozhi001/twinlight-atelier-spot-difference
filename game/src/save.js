// save.js — versioned localStorage progress with corrupt-save recovery.
// Schema v1: { v:1, unlocked:number, stars:number[5], best:number[5],
//              sound:boolean, contrast:boolean }
// Any unknown version, non-finite number, or malformed shape resets to
// defaults instead of throwing, so a damaged save can never brick the game.

export const SAVE_KEY = "twinlight-atelier-save-v1";
export const LEVEL_COUNT = 5;

export function defaultSave() {
  return {
    v: 1,
    unlocked: 1,
    stars: [0, 0, 0, 0, 0],
    best: [0, 0, 0, 0, 0],
    sound: true,
    contrast: false,
  };
}

function finiteNumber(value, fallback) {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function cleanStars(raw) {
  const out = [0, 0, 0, 0, 0];
  if (Array.isArray(raw)) {
    for (let i = 0; i < LEVEL_COUNT; i += 1) {
      const n = Math.round(finiteNumber(raw[i], 0));
      out[i] = Math.max(0, Math.min(3, n));
    }
  }
  return out;
}

function cleanBest(raw) {
  const out = [0, 0, 0, 0, 0];
  if (Array.isArray(raw)) {
    for (let i = 0; i < LEVEL_COUNT; i += 1) {
      out[i] = Math.max(0, Math.round(finiteNumber(raw[i], 0)));
    }
  }
  return out;
}

export function sanitizeSave(raw) {
  if (!raw || typeof raw !== "object" || raw.v !== 1) return defaultSave();
  const save = defaultSave();
  save.unlocked = Math.max(1, Math.min(LEVEL_COUNT,
    Math.round(finiteNumber(raw.unlocked, 1))));
  save.stars = cleanStars(raw.stars);
  save.best = cleanBest(raw.best);
  save.sound = raw.sound !== false;
  save.contrast = raw.contrast === true;
  // A level with stars must count as unlocked history even if the
  // unlocked counter was hand-edited downwards.
  for (let i = 0; i < LEVEL_COUNT; i += 1) {
    if (save.stars[i] > 0) save.unlocked = Math.max(save.unlocked, Math.min(LEVEL_COUNT, i + 2));
  }
  return save;
}

export function loadSave(storage) {
  try {
    const store = storage || window.localStorage;
    const text = store.getItem(SAVE_KEY);
    if (!text) return defaultSave();
    return sanitizeSave(JSON.parse(text));
  } catch (err) {
    return defaultSave();
  }
}

export function storeSave(save, storage) {
  try {
    const store = storage || window.localStorage;
    store.setItem(SAVE_KEY, JSON.stringify(sanitizeSave(save)));
    return true;
  } catch (err) {
    return false;
  }
}

export function recordResult(save, levelIndex, stars, score) {
  const next = sanitizeSave(save);
  if (levelIndex < 0 || levelIndex >= LEVEL_COUNT) return next;
  next.stars[levelIndex] = Math.max(next.stars[levelIndex], Math.min(3, stars));
  next.best[levelIndex] = Math.max(next.best[levelIndex], Math.max(0, Math.round(score)));
  next.unlocked = Math.max(next.unlocked, Math.min(LEVEL_COUNT, levelIndex + 2));
  return next;
}

export function totalStars(save) {
  return sanitizeSave(save).stars.reduce((sum, n) => sum + n, 0);
}
