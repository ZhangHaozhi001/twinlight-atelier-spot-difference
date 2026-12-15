'use strict';
/* Twinlight Atelier: restore five pairs of twin paintings.
   Click either panel to mark a change; gold rings appear on both.
   Keyboard reticle is mirrored; Shift raises a synced magnifier lens. */
(function () {
  var PANEL_W = 612, PANEL_H = 352, GAP = 24;
  var canvas = document.getElementById('stage');
  var ctx = canvas.getContext('2d');
  var save = TL.Save.load();
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var state = null;
  var hover = null, lensOn = false, lensKey = false;
  var reticle = { x: 306, y: 176, visible: false };
  var shakeUntil = 0, hintFlash = null, lastTick = null;
  var offscreens = [document.createElement('canvas'), document.createElement('canvas')];
  offscreens.forEach(function (c) { c.width = PANEL_W; c.height = PANEL_H; });

  TL.Audio.setEnabled(save.sound);
  syncToggles();

  function syncToggles() {
    TL.Hud.el('soundBtn').setAttribute('aria-pressed', String(save.sound));
    TL.Hud.el('contrastBtn').setAttribute('aria-pressed', String(save.contrast));
    TL.Hud.el('lensBtn').setAttribute('aria-pressed', String(lensOn));
  }
  function level() { return TL.Scenes.LEVELS[state.levelIndex]; }
  function renderPanels() {
    [0, 1].forEach(function (side) {
      var c = offscreens[side].getContext('2d');
      c.clearRect(0, 0, PANEL_W, PANEL_H);
      TL.Scenes.paintPanel(c, state.levelIndex, side);
    });
  }
  function startLevel(index) {
    var lv = TL.Scenes.LEVELS[index];
    state = {
      levelIndex: index, levelName: lv.name, total: lv.diffs.length,
      found: lv.diffs.map(function () { return false; }), foundCount: 0,
      mistakes: 0, hintsLeft: 3, hintsUsed: 0, score: 0, streak: 0,
      timeLeft: lv.time, paused: false, finished: false, startedAt: Date.now()
    };
    reticle = { x: 306, y: 176, visible: false };
    hintFlash = null;
    TL.Hud.el('overlay').hidden = true;
    TL.Hud.el('levelSelect').hidden = true;
    renderPanels();
    TL.Hud.render(state);
    TL.Hud.message('Painting ' + (index + 1) + ': ' + lv.name + '. Find all ' + lv.diffs.length + ' changes before the lamp oil runs out.');
    draw();
  }
  function drawMarker(c, x, y, pulse, radius) {
    var r = (radius || 30) + (pulse && !reducedMotion ? Math.sin(Date.now() / 180) * 2 : 0);
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(24,16,8,0.85)'; c.lineWidth = 9; c.stroke();
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    c.strokeStyle = save.contrast ? '#ffffff' : '#ffd98a'; c.lineWidth = save.contrast ? 6 : 5; c.stroke();
    c.beginPath(); c.arc(x, y - r, 7, 0, Math.PI * 2); c.fillStyle = '#f2b64b'; c.fill();
    c.fillStyle = '#3a2c1c'; c.font = 'bold 10px Georgia'; c.textAlign = 'center';
    c.fillText('✓', x, y - r + 3.5);
  }
  function drawLens(side, point) {
    if (!point) return;
    var originX = side === 1 ? PANEL_W + GAP : 0;
    var zoom = 2, radius = 62;
    ctx.save();
    ctx.beginPath(); ctx.arc(originX + point.x, point.y, radius, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(offscreens[side],
      point.x - radius / zoom, point.y - radius / zoom, radius * 2 / zoom, radius * 2 / zoom,
      originX + point.x - radius, point.y - radius, radius * 2, radius * 2);
    ctx.restore();
    ctx.beginPath(); ctx.arc(originX + point.x, point.y, radius, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.arc(originX + point.x, point.y, radius, 0, Math.PI * 2);
    ctx.strokeStyle = '#5a3d22'; ctx.lineWidth = 1.5; ctx.stroke();
    TL.Art.line(ctx, originX + point.x + 44, point.y + 44, originX + point.x + 74, point.y + 74, '#8a6420', 9);
  }
  function draw() {
    if (!state) return;
    var now = Date.now();
    var shake = (!reducedMotion && now < shakeUntil) ? Math.sin(now / 24) * 5 : 0;
    ctx.save();
    ctx.translate(shake, 0);
    ctx.fillStyle = '#241a33'; ctx.fillRect(-8, 0, canvas.width + 16, canvas.height);
    ctx.drawImage(offscreens[0], 0, 0);
    ctx.drawImage(offscreens[1], PANEL_W + GAP, 0);
    var centres = TL.Differences.centres(level());
    centres.forEach(function (c) {
      if (!state.found[c.index]) return;
      drawMarker(ctx, c.x, c.y, true, c.r);
      drawMarker(ctx, c.x + PANEL_W + GAP, c.y, true, c.r);
    });
    if (hintFlash && now < hintFlash.until) {
      var alpha = reducedMotion ? 0.5 : 0.35 + 0.3 * Math.sin(now / 90);
      [0, PANEL_W + GAP].forEach(function (ox) {
        ctx.beginPath(); ctx.arc(ox + hintFlash.x, hintFlash.y, 58, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(155,217,255,' + alpha + ')'; ctx.lineWidth = 6; ctx.stroke();
        ctx.beginPath(); ctx.arc(ox + hintFlash.x, hintFlash.y, 40, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,' + alpha + ')'; ctx.lineWidth = 3; ctx.stroke();
      });
    }
    if (reticle.visible && !state.finished) {
      [0, PANEL_W + GAP].forEach(function (ox) {
        ctx.strokeStyle = '#9bd9ff'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(ox + reticle.x, reticle.y, 18, 0, Math.PI * 2); ctx.stroke();
        TL.Art.line(ctx, ox + reticle.x - 26, reticle.y, ox + reticle.x - 8, reticle.y, '#9bd9ff', 2.5);
        TL.Art.line(ctx, ox + reticle.x + 8, reticle.y, ox + reticle.x + 26, reticle.y, '#9bd9ff', 2.5);
        TL.Art.line(ctx, ox + reticle.x, reticle.y - 26, ox + reticle.x, reticle.y - 8, '#9bd9ff', 2.5);
        TL.Art.line(ctx, ox + reticle.x, reticle.y + 8, ox + reticle.x, reticle.y + 26, '#9bd9ff', 2.5);
      });
    }
    if ((lensOn || lensKey) && hover && !state.finished) {
      drawLens(0, hover); drawLens(1, hover);
    }
    if (state.paused && !state.finished) {
      ctx.fillStyle = 'rgba(18,12,28,0.78)'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#ffd98a'; ctx.font = 'bold 34px Georgia'; ctx.textAlign = 'center';
      ctx.fillText('Lamp trimmed — paused', canvas.width / 2, 168);
      ctx.font = '17px Georgia'; ctx.fillStyle = '#e8dcc0';
      ctx.fillText('Press Esc or Pause to keep hunting.', canvas.width / 2, 198);
    }
    ctx.restore();
  }
  function mark(point) {
    if (!state || state.paused || state.finished) return;
    TL.Audio.unlock();
    reticle.x = point.x; reticle.y = point.y;
    var index = TL.Differences.resolve(level(), state.found, point.x, point.y);
    if (index >= 0) {
      state.found[index] = true; state.foundCount++; state.streak++;
      var gained = 100 + state.streak * 10;
      state.score += gained;
      TL.Audio.found(state.streak);
      var remain = state.total - state.foundCount;
      TL.Hud.message('Restored: ' + level().diffs[index].label + '. +' + gained + ' — ' + remain + ' remain.');
      if (remain === 0) finish(true);
    } else {
      state.mistakes++; state.streak = 0;
      state.timeLeft = Math.max(0, state.timeLeft - 5);
      state.score = Math.max(0, state.score - 25);
      shakeUntil = Date.now() + 320;
      TL.Audio.wrong();
      TL.Hud.message(state.mistakes >= 3
        ? 'Not there — the lamp dims. Mistakes cost 5 seconds of oil.'
        : 'Not there. Look for a colour, a count, or something missing.');
      if (state.timeLeft <= 0) finish(false);
    }
    TL.Hud.render(state);
    draw();
  }
  function hint() {
    if (!state || state.paused || state.finished || state.hintsLeft <= 0) return;
    var centres = TL.Differences.centres(level()).filter(function (c) { return !state.found[c.index]; });
    if (!centres.length) return;
    var pick = centres[Math.floor(Math.random() * centres.length)];
    state.hintsLeft--; state.hintsUsed++;
    state.score = Math.max(0, state.score - 60);
    hintFlash = { x: pick.x, y: pick.y, until: Date.now() + 2400 };
    TL.Audio.unlock(); TL.Audio.hint();
    TL.Hud.message('The lamp shimmers over one unfound change. Hint cost 60 points.');
    TL.Hud.render(state);
  }
  function finish(won) {
    state.finished = true;
    var bonus = 0, starCount = 0;
    if (won) {
      bonus = Math.ceil(state.timeLeft) * 2 + (state.hintsUsed === 0 ? 200 : 0) + (state.mistakes === 0 ? 200 : 0);
      state.score += bonus;
      starCount = 1 + (state.mistakes <= 2 ? 1 : 0) + (state.hintsUsed === 0 && state.timeLeft > 30 ? 1 : 0);
      save.unlocked = Math.max(save.unlocked, Math.min(5, state.levelIndex + 2));
      save.stars[state.levelIndex] = Math.max(save.stars[state.levelIndex], starCount);
      TL.Audio.win();
    } else {
      TL.Audio.lose();
    }
    save.best[state.levelIndex] = Math.max(save.best[state.levelIndex], state.score);
    TL.Save.store(save);
    TL.Hud.render(state);
    TL.Hud.el('overlayTitle').textContent = won ? level().name + ' restored' : 'The lamp went out';
    TL.Hud.stars(starCount);
    TL.Hud.el('overlayText').textContent = won
      ? 'All ' + state.total + ' changes found with ' + TL.Hud.fmtTime(state.timeLeft) + ' of oil left. Score ' + state.score + ' (time and clean-hunt bonus +' + bonus + '), mistakes ' + state.mistakes + ', hints ' + state.hintsUsed + '.'
      : 'You restored ' + state.foundCount + ' of ' + state.total + ' changes; ' + (state.total - state.foundCount) + ' remain in the twin. Score ' + state.score + '. The gold rings stay where you left them.';
    TL.Hud.el('nextBtn').textContent = state.levelIndex >= 4 ? 'Back to the wall' : 'Next painting';
    TL.Hud.el('overlay').hidden = false;
    draw();
  }
  function togglePause(force) {
    if (!state || state.finished) return;
    state.paused = typeof force === 'boolean' ? force : !state.paused;
    TL.Hud.el('pauseBtn').textContent = state.paused ? 'Resume' : 'Pause';
    TL.Hud.message(state.paused ? 'Paused. The lamp oil is safe.' : 'Hunting again.');
    draw();
  }
  function showLevels() {
    var grid = TL.Hud.el('levelGrid');
    grid.innerHTML = '';
    TL.Scenes.LEVELS.forEach(function (lv, i) {
      var btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'levelCard';
      var locked = i + 1 > save.unlocked;
      btn.disabled = locked;
      btn.innerHTML = '<b>' + (i + 1) + '. ' + lv.name + '</b><span>' + lv.diffs.length + ' changes · ' + TL.Hud.fmtTime(lv.time) + '</span>' +
        '<span class="st">' + (locked ? 'Locked' : '★★★'.slice(0, save.stars[i]) + '☆☆☆'.slice(0, 3 - save.stars[i])) + '</span>' +
        '<span>' + (save.best[i] ? 'Best ' + save.best[i] : 'Not restored yet') + '</span>';
      btn.addEventListener('click', function () { TL.Audio.click(); startLevel(i); });
      grid.appendChild(btn);
    });
    TL.Hud.el('levelSelect').hidden = false;
    TL.Hud.el('overlay').hidden = true;
  }
  function tick(now) {
    if (lastTick === null) lastTick = now;
    var dt = Math.min(0.25, (now - lastTick) / 1000);
    lastTick = now;
    if (state && !state.paused && !state.finished && !document.hidden) {
      state.timeLeft = Math.max(0, state.timeLeft - dt);
      TL.Hud.render(state);
      if (state.timeLeft <= 0) finish(false);
    }
    draw();
    window.requestAnimationFrame(tick);
  }

  TL.Input.attach(canvas, {
    onHover: function (point, shift) { hover = point; if (shift) lensKey = true; },
    onMark: mark,
    onLensKey: function (down) { lensKey = down; },
    onKey: function (key) {
      if (!state) return;
      var step = 14;
      if (key === 'ArrowLeft') { reticle.x = Math.max(8, reticle.x - step); reticle.visible = true; }
      else if (key === 'ArrowRight') { reticle.x = Math.min(PANEL_W - 8, reticle.x + step); reticle.visible = true; }
      else if (key === 'ArrowUp') { reticle.y = Math.max(8, reticle.y - step); reticle.visible = true; }
      else if (key === 'ArrowDown') { reticle.y = Math.min(PANEL_H - 8, reticle.y + step); reticle.visible = true; }
      else if (key === 'Enter' || key === ' ') { reticle.visible = true; mark({ side: 0, x: reticle.x, y: reticle.y }); }
      else if (key === 'h' || key === 'H') hint();
      else if (key === 'r' || key === 'R') startLevel(state.levelIndex);
      else if (key === 'Escape') togglePause();
      else if (key === 'l' || key === 'L') { lensOn = !lensOn; syncToggles(); }
      draw();
    }
  });
  TL.Hud.el('hintBtn').addEventListener('click', hint);
  TL.Hud.el('pauseBtn').addEventListener('click', function () { togglePause(); });
  TL.Hud.el('restartBtn').addEventListener('click', function () { startLevel(state.levelIndex); });
  TL.Hud.el('lensBtn').addEventListener('click', function () { lensOn = !lensOn; syncToggles(); draw(); });
  TL.Hud.el('contrastBtn').addEventListener('click', function () {
    save.contrast = !save.contrast; TL.Save.store(save); syncToggles(); draw();
  });
  TL.Hud.el('soundBtn').addEventListener('click', function () {
    save.sound = !save.sound; TL.Audio.setEnabled(save.sound); TL.Save.store(save); syncToggles();
    if (save.sound) TL.Audio.click();
  });
  TL.Hud.el('wallBtn').addEventListener('click', showLevels);
  TL.Hud.el('levelsBtn').addEventListener('click', showLevels);
  TL.Hud.el('closeLevels').addEventListener('click', function () { TL.Hud.el('levelSelect').hidden = true; });
  TL.Hud.el('againBtn').addEventListener('click', function () { startLevel(state.levelIndex); });
  TL.Hud.el('nextBtn').addEventListener('click', function () {
    if (state.levelIndex >= 4) showLevels(); else startLevel(state.levelIndex + 1);
  });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && state && !state.finished) togglePause(true);
  });

  /* Test hooks: deterministic state for automated playthroughs and shots. */
  window.Twinlight = {
    state: function () { return state; },
    save: function () { return save; },
    startLevel: startLevel,
    markAt: function (x, y) { mark({ side: 0, x: x, y: y }); },
    centres: function () { return TL.Differences.centres(level()); },
    hint: hint,
    setLens: function (on, x, y) { lensOn = !!on; hover = { side: 0, x: x, y: y }; syncToggles(); draw(); },
    setTime: function (sec) { state.timeLeft = sec; TL.Hud.render(state); },
    validate: function () { return TL.Scenes.LEVELS.map(function (lv) { return TL.Differences.validate(lv); }); }
  };

  startLevel(0);
  window.requestAnimationFrame(tick);
})();
