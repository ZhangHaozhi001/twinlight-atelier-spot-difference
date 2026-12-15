'use strict';
/* HUD: remaining counter, progress pips, lamp-oil timer, score, messages. */
window.TL = window.TL || {};
TL.Hud = (function () {
  function el(id) { return document.getElementById(id); }
  function fmtTime(sec) {
    sec = Math.max(0, Math.ceil(sec));
    return Math.floor(sec / 60) + ':' + ('0' + (sec % 60)).slice(-2);
  }
  function render(state) {
    var remain = state.total - state.foundCount;
    el('counter').textContent = remain + ' of ' + state.total + ' remain';
    el('levelName').textContent = 'Painting ' + (state.levelIndex + 1) + ' of 5 — ' + state.levelName;
    el('timer').textContent = 'Lamp ' + fmtTime(state.timeLeft);
    el('timer').className = state.timeLeft <= 30 ? 'low' : '';
    el('score').textContent = 'Score ' + state.score;
    el('mistakes').textContent = 'Mistakes ' + state.mistakes;
    el('hintCount').textContent = state.hintsLeft;
    el('hintBtn').disabled = state.hintsLeft <= 0 || state.finished;
    var pips = el('pips');
    if (pips.childNodes.length !== state.total) {
      pips.innerHTML = '';
      for (var i = 0; i < state.total; i++) pips.appendChild(document.createElement('i'));
    }
    for (var j = 0; j < state.total; j++) pips.childNodes[j].className = state.found[j] ? 'on' : '';
    document.title = 'Twinlight Atelier — ' + remain + ' remain';
  }
  function message(text) { el('message').textContent = text; }
  function stars(count) {
    var out = '';
    for (var i = 0; i < 3; i++) out += '<span class="' + (i < count ? 'lit' : '') + '">&#9733;</span>';
    el('stars').innerHTML = out;
  }
  return { render: render, message: message, stars: stars, fmtTime: fmtTime, el: el };
})();
