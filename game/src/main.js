// main.js — Twinlight Atelier game state, rendering and scoring.
// A clockmaker-restorer repairs twin paintings: the right-hand copy of
// each scene hides nine changes. Mark them on either panel before the
// lamp oil (timer) runs dry. Found differences get a gold ring on BOTH
// panels so progress reads at a glance, even in a thumbnail.

import { LEVELS, PANEL_W, PANEL_H, PANEL_GAP, differencesFor, nearestDifference, layoutInvariantsHold } from "./differences.js";
import { paintScene } from "./scenes.js";
import { loadSave, storeSave, recordResult } from "./save.js";
import { AtelierAudio } from "./audio.js";
import { Hud, formatClock } from "./hud.js";
import { InputController, panelToBoard, BOARD_W, BOARD_H } from "./input.js";

const FIND_POINTS = 100;
const STREAK_BONUS = 15;
const MISTAKE_POINTS = 25;
const MISTAKE_SECONDS = 5;
const HINT_POINTS = 60;
const HINTS_PER_LEVEL = 3;
const HINT_FLASH_MS = 1900;

const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const hud = new Hud(document);
const audio = new AtelierAudio();
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let save = loadSave();
audio.setEnabled(save.sound);

const state = {
  levelIndex: 0,
  phase: "playing", // playing | paused | complete | timeout | levels
  found: new Set(),
  score: 0,
  mistakes: 0,
  hintsLeft: HINTS_PER_LEVEL,
  hintsUsed: 0,
  streak: 0,
  timeLeft: LEVELS[0].seconds,
  zoom: false,
  zoomHeld: false,
  contrast: save.contrast,
  sound: save.sound,
  hover: null,
  hintIndex: -1,
  hintUntil: 0,
  shakeUntil: 0,
  wrongMark: null,
  lastTickSecond: -1,
  startedAt: 0,
};

// Offscreen renders of the two twins, repainted only when the level
// changes; the magnifier samples these so both lenses stay in sync.
const panelCanvases = [document.createElement("canvas"), document.createElement("canvas")];
for (const panel of panelCanvases) {
  panel.width = PANEL_W;
  panel.height = PANEL_H;
}

function renderPanels() {
  paintScene(panelCanvases[0].getContext("2d"), state.levelIndex, false);
  paintScene(panelCanvases[1].getContext("2d"), state.levelIndex, true);
}

function hudState() {
  return {
    levelIndex: state.levelIndex,
    total: differencesFor(state.levelIndex).length,
    foundCount: state.found.size,
    timeLeft: state.timeLeft,
    score: state.score,
    mistakes: state.mistakes,
    hintsLeft: state.hintsLeft,
    phase: state.phase,
    zoom: state.zoom || state.zoomHeld,
    sound: state.sound,
    contrast: state.contrast,
  };
}

function refreshHud() {
  hud.update(hudState());
}

function startLevel(levelIndex) {
  state.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, levelIndex));
  state.phase = "playing";
  state.found = new Set();
  state.score = 0;
  state.mistakes = 0;
  state.hintsLeft = HINTS_PER_LEVEL;
  state.hintsUsed = 0;
  state.streak = 0;
  state.timeLeft = LEVELS[state.levelIndex].seconds;
  state.hintIndex = -1;
  state.hintUntil = 0;
  state.zoom = false;
  state.zoomHeld = false;
  state.wrongMark = null;
  state.lastTickSecond = -1;
  state.startedAt = performance.now();
  renderPanels();
  hud.hideResult();
  hud.hidePause();
  hud.hideLevelSelect();
  hud.say(`“${LEVELS[state.levelIndex].name}” — nine changes hide in the right-hand twin.`);
  refreshHud();
}

function starsForResult() {
  if (state.mistakes === 0 && state.hintsUsed === 0) return 3;
  if (state.mistakes <= 3 && state.hintsUsed <= 1) return 2;
  return 1;
}

function finishLevel(won) {
  const total = differencesFor(state.levelIndex).length;
  let stars = 0;
  if (won) {
    const timeBonus = Math.round(state.timeLeft) * 2;
    const cleanBonus = state.hintsUsed === 0 ? 150 : 0;
    state.score += timeBonus + cleanBonus;
    stars = starsForResult();
    save = recordResult(save, state.levelIndex, stars, state.score);
    storeSave(save);
    audio.win();
  } else {
    audio.timeout();
  }
  state.phase = won ? "complete" : "timeout";
  const remain = total - state.found.size;
  hud.showResult({
    won,
    stars,
    hasNext: won && state.levelIndex < LEVELS.length - 1,
    line: won
      ? `All 9 differences found · Score ${state.score}`
      : `${remain} of 9 still hidden · Score ${state.score}`,
    detail: won
      ? `${formatClock(state.timeLeft)} of lamp oil to spare · ${state.mistakes} mistakes · ${state.hintsUsed} hints used`
      : "Your gold rings stay on the canvas — study them, then restore again.",
  });
  hud.say(won ? "The twins agree again. Beautifully restored." : "The lamp went out with changes still hidden.");
  refreshHud();
}

function markAt(point) {
  audio.ensureStarted();
  if (state.phase !== "playing") return;
  const index = nearestDifference(state.levelIndex, state.found, point.x, point.y);
  if (index >= 0) {
    state.found.add(index);
    state.streak += 1;
    const gained = FIND_POINTS + (state.streak - 1) * STREAK_BONUS;
    state.score += gained;
    if (state.hintIndex === index) state.hintIndex = -1;
    audio.found(state.found.size - 1);
    const diff = differencesFor(state.levelIndex)[index];
    const remain = differencesFor(state.levelIndex).length - state.found.size;
    hud.say(remain > 0
      ? `Found: the ${diff.label}. +${gained} · ${remain} remain.`
      : `Found: the ${diff.label}. The painting is whole!`);
    refreshHud();
    if (remain === 0) finishLevel(true);
    return;
  }
  // Wrong mark: shake, mistake, five seconds of oil, points lost.
  state.mistakes += 1;
  state.streak = 0;
  state.score = Math.max(0, state.score - MISTAKE_POINTS);
  state.timeLeft = Math.max(0, state.timeLeft - MISTAKE_SECONDS);
  state.wrongMark = { panel: point.panel, x: point.x, y: point.y, until: performance.now() + 650 };
  if (!reducedMotion) state.shakeUntil = performance.now() + 380;
  audio.mistake();
  hud.say(`No change there — the twins agree. −${MISTAKE_SECONDS}s of lamp oil.`);
  refreshHud();
  if (state.timeLeft <= 0) finishLevel(false);
}

function useHint() {
  audio.ensureStarted();
  if (state.phase !== "playing" || state.hintsLeft <= 0) return;
  const diffs = differencesFor(state.levelIndex);
  const unfound = diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (unfound.length === 0) return;
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - HINT_POINTS);
  state.hintIndex = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintUntil = performance.now() + HINT_FLASH_MS;
  audio.hint();
  hud.say(`A shimmer gathers around the ${diffs[state.hintIndex].label}… (−${HINT_POINTS})`);
  refreshHud();
}

function setPaused(paused) {
  if (paused && state.phase === "playing") {
    state.phase = "paused";
    hud.showPause();
  } else if (!paused && state.phase === "paused") {
    state.phase = "playing";
    hud.hidePause();
  }
  refreshHud();
}

function openLevelSelect() {
  if (state.phase === "playing") state.phase = "levels";
  hud.hideResult();
  hud.hidePause();
  hud.showLevelSelect(save, (index) => {
    audio.ensureStarted();
    audio.click();
    startLevel(index);
  });
}

function drawMarker(panel, diff, now, foundOrder) {
  const { x, y } = panelToBoard(panel, diff.x, diff.y);
  const pulse = reducedMotion ? 0 : Math.sin(now / 280 + foundOrder) * 1.6;
  const radius = diff.r + pulse;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.strokeStyle = state.contrast ? "#ffffff" : "#2a1a05";
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.strokeStyle = state.contrast ? "#ff2ea6" : "#ffd94d";
  ctx.lineWidth = 4;
  ctx.shadowColor = state.contrast ? "#ff2ea6" : "#e8b93e";
  ctx.shadowBlur = 10;
  ctx.stroke();
  ctx.shadowBlur = 0;
  // Check badge at the ring's upper right so finds read in thumbnails.
  const bx = x + radius * 0.72;
  const by = y - radius * 0.72;
  ctx.beginPath();
  ctx.arc(bx, by, 10, 0, Math.PI * 2);
  ctx.fillStyle = state.contrast ? "#ff2ea6" : "#ffd94d";
  ctx.fill();
  ctx.strokeStyle = "#2a1a05";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(bx - 4.5, by);
  ctx.lineTo(bx - 1.2, by + 3.6);
  ctx.lineTo(bx + 5, by - 3.8);
  ctx.strokeStyle = "#2a1a05";
  ctx.lineWidth = 2.6;
  ctx.lineCap = "round";
  ctx.stroke();
}

function drawHintShimmer(now) {
  if (state.hintIndex < 0 || now > state.hintUntil) return;
  const diff = differencesFor(state.levelIndex)[state.hintIndex];
  const blink = reducedMotion ? 0.85 : 0.45 + 0.55 * Math.abs(Math.sin(now / 130));
  for (const panel of [0, 1]) {
    const { x, y } = panelToBoard(panel, diff.x, diff.y);
    ctx.beginPath();
    ctx.arc(x, y, diff.r + 14, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(127,227,255,${blink})`;
    ctx.lineWidth = 5;
    ctx.setLineDash([10, 8]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(x, y, diff.r + 4, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,255,255,${blink * 0.8})`;
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }
}

function drawMagnifier(point) {
  // Synced twin lenses: same panel-space spot magnified on both paintings.
  const lensR = 60;
  const zoomFactor = 2.1;
  for (const panel of [0, 1]) {
    const { x, y } = panelToBoard(panel, point.x, point.y);
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, lensR, 0, Math.PI * 2);
    ctx.clip();
    const srcSize = (lensR * 2) / zoomFactor;
    ctx.drawImage(panelCanvases[panel],
      point.x - srcSize / 2, point.y - srcSize / 2, srcSize, srcSize,
      x - lensR, y - lensR, lensR * 2, lensR * 2);
    ctx.restore();
    ctx.beginPath();
    ctx.arc(x, y, lensR, 0, Math.PI * 2);
    ctx.strokeStyle = "#2a1a05";
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, lensR, 0, Math.PI * 2);
    ctx.strokeStyle = "#e8b93e";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + lensR * 0.68, y + lensR * 0.68);
    ctx.lineTo(x + lensR * 0.68 + 26, y + lensR * 0.68 + 26);
    ctx.strokeStyle = "#5a3a14";
    ctx.lineWidth = 11;
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#ffd94d";
    ctx.fill();
  }
}

function drawReticle(point, keyboardMode) {
  if (!point || state.phase !== "playing") return;
  for (const panel of [0, 1]) {
    const { x, y } = panelToBoard(panel, point.x, point.y);
    ctx.strokeStyle = keyboardMode ? "#7fe3ff" : "rgba(255,233,168,0.85)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(x, y, 15, 0, Math.PI * 2);
    ctx.stroke();
    for (const [dx, dy] of [[-22, 0], [22, 0], [0, -22], [0, 22]]) {
      ctx.beginPath();
      ctx.moveTo(x + dx * 0.72, y + dy * 0.72);
      ctx.lineTo(x + dx, y + dy);
      ctx.stroke();
    }
  }
}

function draw(now) {
  ctx.clearRect(0, 0, BOARD_W, BOARD_H);
  ctx.fillStyle = "#120d1a";
  ctx.fillRect(0, 0, BOARD_W, BOARD_H);
  ctx.save();
  if (now < state.shakeUntil && !reducedMotion) {
    const t = (state.shakeUntil - now) / 380;
    ctx.translate(Math.sin(now / 26) * 5 * t, Math.cos(now / 31) * 2.4 * t);
  }
  ctx.drawImage(panelCanvases[0], 0, 0);
  ctx.drawImage(panelCanvases[1], PANEL_W + PANEL_GAP, 0);
  // Centre divider plaque.
  ctx.fillStyle = "#241a2e";
  ctx.fillRect(PANEL_W + 2, 0, PANEL_GAP - 4, BOARD_H);
  ctx.save();
  ctx.translate(PANEL_W + PANEL_GAP / 2, BOARD_H / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.font = "bold 12px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#c9a44e";
  ctx.fillText("✦  T W I N S  ✦", 0, 0);
  ctx.restore();

  const diffs = differencesFor(state.levelIndex);
  let order = 0;
  for (const index of state.found) {
    drawMarker(0, diffs[index], now, order);
    drawMarker(1, diffs[index], now, order);
    order += 1;
  }
  drawHintShimmer(now);

  if (state.wrongMark && now < state.wrongMark.until) {
    const { x, y } = panelToBoard(state.wrongMark.panel, state.wrongMark.x, state.wrongMark.y);
    ctx.strokeStyle = "#ff5a4d";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    for (const [dx, dy] of [[-11, -11], [11, 11], [11, -11], [-11, 11]]) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + dx, y + dy);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(x, y, 17, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(42,26,5,0.8)";
    ctx.lineWidth = 7;
    ctx.stroke();
  }

  const zoomActive = state.zoom || state.zoomHeld;
  if (zoomActive && state.hover && state.phase === "playing") {
    drawMagnifier(state.hover);
  } else if (state.hover) {
    drawReticle(state.hover, input.keyboardMode);
  }
  ctx.restore();
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.phase === "playing") {
    state.timeLeft = Math.max(0, state.timeLeft - dt);
    const whole = Math.ceil(state.timeLeft);
    if (whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      if (whole <= 10 && whole > 0) audio.tick();
      refreshHud();
    }
    if (state.timeLeft <= 0) finishLevel(false);
  }
  draw(now);
  requestAnimationFrame(frame);
}

const input = new InputController(canvas, {
  onMark: (point) => markAt(point),
  onHover: (point) => { state.hover = point; },
  onHintKey: () => useHint(),
  onRestartKey: () => { audio.ensureStarted(); startLevel(state.levelIndex); },
  onPauseKey: () => {
    if (state.phase === "playing") setPaused(true);
    else if (state.phase === "paused") setPaused(false);
    else if (state.phase === "levels") { hud.hideLevelSelect(); state.phase = "playing"; }
  },
  onZoomKey: (value) => {
    if (value === "toggle") state.zoom = !state.zoom;
    else state.zoomHeld = !!value;
    refreshHud();
  },
});

function bindButton(id, handler) {
  document.getElementById(id).addEventListener("click", (event) => {
    audio.ensureStarted();
    handler(event);
    event.currentTarget.blur();
  });
}
bindButton("hintBtn", () => useHint());
bindButton("zoomBtn", () => { state.zoom = !state.zoom; refreshHud(); });
bindButton("pauseBtn", () => setPaused(state.phase === "playing"));
bindButton("restartBtn", () => startLevel(state.levelIndex));
bindButton("levelsBtn", () => openLevelSelect());
bindButton("closeLevelsBtn", () => {
  hud.hideLevelSelect();
  if (state.phase === "levels") state.phase = "playing";
});
bindButton("nextBtn", () => startLevel(Math.min(LEVELS.length - 1, state.levelIndex + 1)));
bindButton("retryBtn", () => startLevel(state.levelIndex));
bindButton("resultLevelsBtn", () => openLevelSelect());
bindButton("resumeBtn", () => setPaused(false));
bindButton("pauseRestartBtn", () => startLevel(state.levelIndex));
bindButton("pauseLevelsBtn", () => openLevelSelect());
bindButton("soundBtn", () => {
  state.sound = !state.sound;
  save.sound = state.sound;
  audio.setEnabled(state.sound);
  storeSave(save);
  refreshHud();
});
bindButton("contrastBtn", () => {
  state.contrast = !state.contrast;
  save.contrast = state.contrast;
  storeSave(save);
  refreshHud();
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden && state.phase === "playing") setPaused(true);
});

// Test hooks for the maker's headless playthrough: read-only state plus
// level/time controls. Screenshots still come from real pointer clicks.
window.__twinlight = {
  state: () => ({
    levelIndex: state.levelIndex,
    phase: state.phase,
    found: [...state.found].sort((a, b) => a - b),
    remain: differencesFor(state.levelIndex).length - state.found.size,
    score: state.score,
    mistakes: state.mistakes,
    hintsLeft: state.hintsLeft,
    timeLeft: Math.round(state.timeLeft * 10) / 10,
    zoom: state.zoom || state.zoomHeld,
    save: JSON.parse(JSON.stringify(save)),
    layoutOk: layoutInvariantsHold(),
  }),
  centres: () => differencesFor(state.levelIndex).map((d) => ({ x: d.x, y: d.y, r: d.r, label: d.label })),
  startLevel: (index) => startLevel(index),
  setTimeLeft: (seconds) => { state.timeLeft = Math.max(0, seconds); refreshHud(); },
  setReticle: (x, y) => { input.setReticle(x, y); state.hover = input.pointer; },
  useHint: () => useHint(),
  openLevels: () => openLevelSelect(),
};

startLevel(0);
requestAnimationFrame(frame);
