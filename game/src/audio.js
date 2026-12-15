'use strict';
/* WebAudio synth chimes. Context is created only after a user gesture. */
window.TL = window.TL || {};
TL.Audio = (function () {
  var ctx = null, enabled = true;
  function ensure() {
    if (!enabled) return null;
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, at, dur, type, gain) {
    var c = ensure(); if (!c) return;
    var t = c.currentTime + at;
    var osc = c.createOscillator(), g = c.createGain();
    osc.type = type || 'sine'; osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain || 0.12, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(c.destination);
    osc.start(t); osc.stop(t + dur + 0.05);
  }
  return {
    setEnabled: function (on) { enabled = !!on; },
    isEnabled: function () { return enabled; },
    unlock: function () { ensure(); },
    found: function (streak) { var base = 660 + Math.min(streak, 8) * 40; tone(base, 0, 0.35, 'sine', 0.14); tone(base * 1.5, 0.07, 0.4, 'sine', 0.1); },
    wrong: function () { tone(160, 0, 0.22, 'triangle', 0.1); tone(120, 0.05, 0.25, 'triangle', 0.08); },
    hint: function () { tone(990, 0, 0.3, 'sine', 0.08); tone(1320, 0.1, 0.35, 'sine', 0.07); },
    win: function () { [523, 659, 784, 1046].forEach(function (f, i) { tone(f, i * 0.13, 0.55, 'sine', 0.12); }); },
    lose: function () { [392, 330, 262].forEach(function (f, i) { tone(f, i * 0.16, 0.5, 'triangle', 0.1); }); },
    click: function () { tone(880, 0, 0.08, 'sine', 0.05); }
  };
})();
