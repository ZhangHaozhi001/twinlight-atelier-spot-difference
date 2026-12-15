'use strict';
/* Versioned, corruption-safe save: unlocked levels, stars, best scores. */
window.TL = window.TL || {};
TL.Save = (function () {
  var KEY = 'twinlight-atelier-save-v1';
  function defaults() { return { v: 1, unlocked: 1, stars: [0, 0, 0, 0, 0], best: [0, 0, 0, 0, 0], sound: true, contrast: false }; }
  function cleanNum(x, lo, hi) { var n = Number(x); if (!isFinite(n)) return lo; return Math.max(lo, Math.min(hi, Math.floor(n))); }
  function load() {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (!raw) return defaults();
      var data = JSON.parse(raw);
      if (!data || data.v !== 1) return defaults();
      var out = defaults();
      out.unlocked = cleanNum(data.unlocked, 1, 5);
      for (var i = 0; i < 5; i++) {
        out.stars[i] = cleanNum(data.stars && data.stars[i], 0, 3);
        out.best[i] = cleanNum(data.best && data.best[i], 0, 999999);
      }
      out.sound = data.sound !== false;
      out.contrast = data.contrast === true;
      return out;
    } catch (e) { return defaults(); }
  }
  function store(state) {
    try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode: play on */ }
  }
  return { load: load, store: store, defaults: defaults, KEY: KEY };
})();
