// input.js — mouse, touch and keyboard for the twin panels.
// Pointer positions are converted into panel space (612 x 352) plus a
// panel index, so the game logic never deals with page coordinates.
// Clicks in the 24px gutter between panels are ignored, never punished.

import { PANEL_W, PANEL_H, PANEL_GAP } from "./differences.js";

export const BOARD_W = PANEL_W * 2 + PANEL_GAP;
export const BOARD_H = PANEL_H;

export function boardPointFromEvent(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = BOARD_W / rect.width;
  const scaleY = BOARD_H / rect.height;
  const bx = (event.clientX - rect.left) * scaleX;
  const by = (event.clientY - rect.top) * scaleY;
  return boardPointToPanel(bx, by);
}

export function boardPointToPanel(bx, by) {
  if (by < 0 || by > PANEL_H) return null;
  if (bx >= 0 && bx <= PANEL_W) return { panel: 0, x: bx, y: by };
  const rightX = bx - PANEL_W - PANEL_GAP;
  if (rightX >= 0 && rightX <= PANEL_W) return { panel: 1, x: rightX, y: by };
  return null;
}

export function panelToBoard(panel, x, y) {
  return { x: panel === 0 ? x : x + PANEL_W + PANEL_GAP, y };
}

export class InputController {
  constructor(canvas, handlers) {
    this.canvas = canvas;
    this.handlers = handlers;
    this.pointer = null;
    this.reticle = { x: PANEL_W / 2, y: PANEL_H / 2 };
    this.keyboardMode = false;
    this.bindPointer();
    this.bindKeyboard();
  }

  bindPointer() {
    this.canvas.addEventListener("pointermove", (event) => {
      const point = boardPointFromEvent(this.canvas, event);
      this.pointer = point;
      this.keyboardMode = false;
      if (point) this.reticle = { x: point.x, y: point.y };
      this.handlers.onHover(point);
    });
    this.canvas.addEventListener("pointerleave", () => {
      this.pointer = null;
      this.handlers.onHover(null);
    });
    this.canvas.addEventListener("pointerdown", (event) => {
      this.canvas.focus();
      const point = boardPointFromEvent(this.canvas, event);
      this.pointer = point;
      this.keyboardMode = false;
      if (point) {
        this.reticle = { x: point.x, y: point.y };
        this.handlers.onMark(point);
      }
    });
  }

  bindKeyboard() {
    window.addEventListener("keydown", (event) => {
      const key = event.key;
      if (key === "Shift") {
        this.handlers.onZoomKey(true);
        return;
      }
      const step = event.shiftKey ? 4 : 14;
      let moved = true;
      if (key === "ArrowLeft") this.reticle.x -= step;
      else if (key === "ArrowRight") this.reticle.x += step;
      else if (key === "ArrowUp") this.reticle.y -= step;
      else if (key === "ArrowDown") this.reticle.y += step;
      else moved = false;
      if (moved) {
        event.preventDefault();
        this.keyboardMode = true;
        this.reticle.x = Math.max(6, Math.min(PANEL_W - 6, this.reticle.x));
        this.reticle.y = Math.max(6, Math.min(PANEL_H - 6, this.reticle.y));
        this.pointer = { panel: 0, x: this.reticle.x, y: this.reticle.y };
        this.handlers.onHover(this.pointer);
        return;
      }
      if (key === "Enter" || key === " ") {
        // Only mark when the board itself has focus, so buttons keep
        // their normal Space/Enter behaviour.
        if (document.activeElement === this.canvas) {
          event.preventDefault();
          this.keyboardMode = true;
          this.handlers.onMark({ panel: 0, x: this.reticle.x, y: this.reticle.y });
        }
      } else if (key === "h" || key === "H") {
        this.handlers.onHintKey();
      } else if (key === "r" || key === "R") {
        this.handlers.onRestartKey();
      } else if (key === "Escape") {
        this.handlers.onPauseKey();
      } else if (key === "m" || key === "M") {
        this.handlers.onZoomKey("toggle");
      }
    });
    window.addEventListener("keyup", (event) => {
      if (event.key === "Shift") this.handlers.onZoomKey(false);
    });
  }

  setReticle(x, y) {
    this.reticle = {
      x: Math.max(6, Math.min(PANEL_W - 6, x)),
      y: Math.max(6, Math.min(PANEL_H - 6, y)),
    };
    this.pointer = { panel: 0, x: this.reticle.x, y: this.reticle.y };
  }
}
