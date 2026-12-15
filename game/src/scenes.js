'use strict';
/* Five twin paintings. Objects are placed once; differences.js restyles the
   right-hand copy. Backgrounds are seeded, so both panels match exactly. */
window.TL = window.TL || {};
TL.Scenes = (function () {
  var A = TL.Art;
  function decoHarbor(c, seed) {
    var r = A.rng(seed);
    c.fillStyle = A.grad(c, 0, 352, [[0, '#2b3a67'], [0.45, '#7a5a7e'], [0.62, '#e8906b'], [0.63, '#2e5f7a'], [1, '#173d55']]);
    c.fillRect(0, 0, 612, 352);
    A.circle(c, 300, 205, 34, '#ffd98a'); A.circle(c, 300, 205, 46, 'rgba(255,217,138,0.25)');
    for (var i = 0; i < 26; i++) { var x = r() * 612, y = 228 + r() * 112; A.line(c, x, y, x + 14 + r() * 30, y, 'rgba(255,220,170,' + (0.15 + r() * 0.4) + ')', 2); }
    A.poly(c, [[0, 222], [120, 190], [240, 222]], '#3d3358'); A.poly(c, [[380, 222], [500, 196], [612, 222]], '#463a63');
    A.rect(c, 0, 318, 612, 34, '#4a3421');
    for (var p = 0; p < 12; p++) A.line(c, p * 54, 318, p * 54 + 20, 352, 'rgba(0,0,0,0.3)', 3);
    for (var s = 0; s < 40; s++) A.circle(c, r() * 612, r() * 110, 1.4, 'rgba(255,255,255,0.7)');
    [[90, 52], [430, 38], [540, 92]].forEach(function (cl) {
      c.fillStyle = 'rgba(247,220,200,0.5)';
      [0, 26, 52].forEach(function (dx, i) { c.beginPath(); c.ellipse(cl[0] + dx, cl[1] + (i % 2) * 6, 30 - i * 5, 11, 0, 0, Math.PI * 2); c.fill(); });
    });
    [[36, 238], [330, 246], [500, 252]].forEach(function (b) {
      A.poly(c, [[b[0], b[1]], [b[0] + 8, b[1] - 26], [b[0] + 8, b[1]]], 'rgba(30,32,58,0.65)');
      A.rect(c, b[0] - 8, b[1], 30, 5, 'rgba(30,32,58,0.65)');
    });
    for (var post = 0; post < 7; post++) A.rect(c, 24 + post * 92, 306, 8, 30, '#3a2c1c');
  }
  function decoBench(c, seed) {
    var r = A.rng(seed);
    c.fillStyle = A.grad(c, 0, 352, [[0, '#3a2c22'], [0.7, '#57402c'], [1, '#2c1f16']]); c.fillRect(0, 0, 612, 352);
    for (var i = 0; i < 9; i++) A.line(c, 0, i * 42, 612, i * 42, 'rgba(0,0,0,0.22)', 3);
    A.rect(c, 0, 272, 612, 80, '#6b4a2f'); A.rect(c, 0, 272, 612, 8, '#8a6420');
    for (var j = 0; j < 30; j++) A.circle(c, r() * 612, 286 + r() * 56, 2, 'rgba(0,0,0,0.25)');
    A.circle(c, 306, 120, 92, 'rgba(255,217,138,0.10)');
    A.rect(c, 24, 196, 180, 7, '#4a3421'); A.rect(c, 420, 196, 168, 7, '#4a3421');
    [40, 66, 92].forEach(function (x, i) { A.rect(c, x, 164 - i * 4, 18, 32 + i * 4, ['#7a4a3a', '#4a6e5e', '#5e4a7a'][i]); });
    [440, 472, 504, 536].forEach(function (x, i) { A.circle(c, x, 182, 11, ['#c9a45c', '#9aa3ad', '#b3763e', '#c9a45c'][i]); A.circle(c, x, 182, 4, '#3a2c22'); });
    for (var tool = 0; tool < 6; tool++) A.line(c, 60 + tool * 18, 292, 74 + tool * 18, 312, 'rgba(220,200,160,0.55)', 3);
  }
  function decoGlass(c, seed) {
    var r = A.rng(seed);
    c.fillStyle = A.grad(c, 0, 352, [[0, '#bfe3d9'], [0.6, '#e8f3d9'], [1, '#7fae6e']]); c.fillRect(0, 0, 612, 352);
    c.strokeStyle = 'rgba(90,120,110,0.55)'; c.lineWidth = 4;
    for (var i = 0; i <= 6; i++) { A.line(c, i * 102, 0, i * 102 - 60, 352, 'rgba(90,120,110,0.45)', 4); }
    for (var j = 0; j <= 4; j++) A.line(c, 0, j * 88, 612, j * 88, 'rgba(90,120,110,0.45)', 4);
    A.circle(c, 520, 58, 30, '#fff3b0'); A.circle(c, 520, 58, 44, 'rgba(255,243,176,0.35)');
    A.rect(c, 0, 300, 612, 52, '#5f8a52');
    for (var k = 0; k < 60; k++) A.line(c, r() * 612, 352, r() * 612, 318 + r() * 24, 'rgba(40,90,40,0.5)', 2);
    A.poly(c, [[252, 352], [360, 352], [330, 300], [282, 300]], 'rgba(232,220,192,0.55)');
    [[120, 40], [300, 28], [470, 48]].forEach(function (hp) {
      A.line(c, hp[0], 0, hp[0], hp[1], 'rgba(90,70,50,0.8)', 2);
      A.poly(c, [[hp[0] - 17, hp[1]], [hp[0] + 17, hp[1]], [hp[0] + 11, hp[1] + 20], [hp[0] - 11, hp[1] + 20]], '#a8763e');
      for (var lf = 0; lf < 6; lf++) { var la = lf / 6 * Math.PI * 2; A.circle(c, hp[0] + Math.cos(la) * 17, hp[1] - 4 + Math.sin(la) * 8, 7, '#4b8a5f'); }
    });
  }
  function decoMarket(c, seed) {
    var r = A.rng(seed);
    c.fillStyle = A.grad(c, 0, 352, [[0, '#1d2440'], [0.55, '#3a2a55'], [1, '#241733']]); c.fillRect(0, 0, 612, 352);
    for (var s = 0; s < 70; s++) A.circle(c, r() * 612, r() * 150, 1.5, 'rgba(255,255,255,0.8)');
    A.rect(c, 0, 292, 612, 60, '#33254a');
    for (var p = 0; p < 16; p++) { c.beginPath(); c.ellipse(20 + p * 38, 322 + (p % 2) * 16, 17, 7, 0, 0, Math.PI * 2); c.fillStyle = 'rgba(255,255,255,0.07)'; c.fill(); }
    [70, 150, 266, 346, 462, 542].forEach(function (x, i) {
      A.circle(c, x, 284, 9, ['#d95f4b', '#f2b64b', '#5f9e6e', '#b45fd9', '#4b7fd9', '#ff9a8a'][i]);
      A.circle(c, x + 16, 288, 7, ['#f2b64b', '#d95f4b', '#b8ffb0', '#ffd98a', '#9ad9ff', '#d95f4b'][i]);
    });
    [58, 150, 250].forEach(function (y, row) {
      c.beginPath(); c.moveTo(0, y); c.quadraticCurveTo(306, y + 44, 612, y);
      c.strokeStyle = 'rgba(232,220,192,0.6)'; c.lineWidth = 2; c.stroke();
      for (var b = 0; b < 13; b++) { var t = (b + 0.5) / 13, bx = t * 612, by = y + Math.sin(t * Math.PI) * 34;
        A.circle(c, bx, by + 8, 5, ['#ffd98a', '#ff9a8a', '#9ad9ff', '#b8ffb0'][(b + row) % 4]); }
    });
  }
  function decoObservatory(c, seed) {
    var r = A.rng(seed);
    c.fillStyle = A.grad(c, 0, 352, [[0, '#141b38'], [0.6, '#2c3358'], [1, '#1d2440']]); c.fillRect(0, 0, 612, 352);
    for (var s = 0; s < 130; s++) A.circle(c, r() * 612, r() * 260, r() * 1.8 + 0.4, 'rgba(255,255,255,' + (0.35 + r() * 0.6) + ')');
    A.poly(c, [[0, 352], [0, 300], [180, 272], [420, 292], [612, 268], [612, 352]], '#232038');
    A.rect(c, 36, 196, 120, 106, '#2e2a45');
    c.beginPath(); c.arc(96, 196, 62, Math.PI, 0); c.fillStyle = '#3d3860'; c.fill();
    A.rect(c, 84, 128, 26, 34, '#141b38');
    for (var w = 0; w < 6; w++) A.rect(c, 52 + (w % 3) * 36, 224 + Math.floor(w / 3) * 38, 18, 24, '#ffd98a');
  }
  var decos = [decoHarbor, decoBench, decoGlass, decoMarket, decoObservatory];

  var LEVELS = [
    { name: 'Harbor at Dawn', time: 180, seed: 1101, objects: [
      { id: 'boatA', kind: 'boat', x: 140, y: 262, color: '#b34a38', sail: '#f7ead0', flag: '#d95f4b' },
      { id: 'boatB', kind: 'boat', x: 420, y: 282, color: '#38618a', sail: '#dcebf7', flag: '#f2b64b' },
      { id: 'light', kind: 'lighthouse', x: 548, y: 240, color: '#c94f42', lamp: '#ffe9a8', beam: true },
      { id: 'gull1', kind: 'gull', x: 110, y: 70, color: '#ffffff' },
      { id: 'gull2', kind: 'gull', x: 220, y: 46, color: '#f3e6cf' },
      { id: 'gull3', kind: 'gull', x: 360, y: 84, color: '#ffffff' },
      { id: 'crate1', kind: 'crate', x: 64, y: 318, color: '#a8763e', mark: '7' },
      { id: 'crate2', kind: 'crate', x: 250, y: 320, color: '#8a6420', mark: '3' },
      { id: 'lamp1', kind: 'lantern', x: 316, y: 150, color: '#f2b64b' },
      { id: 'lamp2', kind: 'lantern', x: 470, y: 120, color: '#ff9a8a' },
      { id: 'sign1', kind: 'sign', x: 180, y: 150, color: '#38618a', text: 'PIER 4' }
    ], diffs: [
      { target: 'boatA', label: 'The red boat lost its flag', change: { flag: null } },
      { target: 'boatB', label: 'The blue boat changed sail colour', change: { sail: '#f2b64b' } },
      { target: 'light', label: 'The lighthouse lamp went dark', change: { lamp: '#5a6472', beam: false } },
      { target: 'gull2', label: 'A gull vanished', change: { hide: true } },
      { target: 'crate1', label: 'The crate number flipped', change: { mark: '1' } },
      { target: 'crate2', label: 'A crate moved along the dock', change: { dx: 44 } },
      { target: 'lamp1', label: 'The harbour lantern turned green', change: { color: '#5f9e6e' } },
      { target: 'lamp2', label: 'A lantern is missing', change: { hide: true } },
      { target: 'sign1', label: 'The pier sign was repainted', change: { text: 'PIER 9' } }
    ] },
    { name: "The Clockmaker's Bench", time: 190, seed: 2202, objects: [
      { id: 'clock', kind: 'clock', x: 96, y: 86, color: '#8a6420', hour: 10, minute: 10 },
      { id: 'gear1', kind: 'gear', x: 240, y: 92, r: 34, teeth: 10, color: '#c9a45c', hole: '#3a2c22' },
      { id: 'gear2', kind: 'gear', x: 330, y: 140, r: 24, teeth: 8, color: '#9aa3ad', hole: '#3a2c22' },
      { id: 'gear3', kind: 'gear', x: 470, y: 84, r: 28, teeth: 9, color: '#b3763e', hole: '#3a2c22' },
      { id: 'pend', kind: 'pendulum', x: 540, y: 170, color: '#d9a441', swing: 14 },
      { id: 'cup1', kind: 'cup', x: 120, y: 252, color: '#4b7fd9', steam: true },
      { id: 'cup2', kind: 'cup', x: 520, y: 256, color: '#c94f42', steam: false },
      { id: 'plan', kind: 'blueprint', x: 300, y: 252, color: '#2e4a7a', mark: 'A' },
      { id: 'lamp1', kind: 'lantern', x: 420, y: 216, color: '#f2b64b' },
      { id: 'sign1', kind: 'sign', x: 160, y: 176, color: '#5a3d22', text: 'TICK' }
    ], diffs: [
      { target: 'clock', label: 'The wall clock shows a new hour', change: { hour: 4 } },
      { target: 'gear1', label: 'A gear lost two teeth', change: { teeth: 7 } },
      { target: 'gear2', label: 'The small gear turned brass', change: { color: '#c9a45c' } },
      { target: 'gear3', label: 'A gear vanished from the wall', change: { hide: true } },
      { target: 'pend', label: 'The pendulum swung the other way', change: { swing: -22 } },
      { target: 'cup1', label: 'The blue tea went cold', change: { steam: false } },
      { target: 'cup2', label: 'The red cup changed colour', change: { color: '#5f9e6e' } },
      { target: 'plan', label: 'The blueprint revision changed', change: { mark: 'B' } },
      { target: 'sign1', label: 'The bench sign was repainted', change: { text: 'TOCK' } }
    ] },
    { name: 'Glasshouse Noon', time: 190, seed: 3303, objects: [
      { id: 'plant1', kind: 'plant', x: 90, y: 262, color: '#3e7a44', pot: '#b35c38', flower: '#d95f8a', leaves: 7 },
      { id: 'plant2', kind: 'plant', x: 240, y: 272, color: '#5f9e6e', pot: '#38618a', leaves: 9 },
      { id: 'plant3', kind: 'plant', x: 400, y: 258, color: '#2e6b4f', pot: '#8a6420', flower: '#f2b64b', leaves: 6 },
      { id: 'plant4', kind: 'plant', x: 540, y: 270, color: '#4b8a5f', pot: '#7a4a6e', leaves: 8 },
      { id: 'fly1', kind: 'butterfly', x: 160, y: 110, color: '#b45fd9', color2: '#7a4ad9' },
      { id: 'fly2', kind: 'butterfly', x: 330, y: 76, color: '#f28a4b', color2: '#d95f4b' },
      { id: 'fly3', kind: 'butterfly', x: 480, y: 140, color: '#4b7fd9', color2: '#4bd9c9' },
      { id: 'can1', kind: 'can', x: 316, y: 300, color: '#5f8a9e' },
      { id: 'win1', kind: 'window', x: 84, y: 110, color: '#cfe8f7', curtain: '#d95f8a' },
      { id: 'bunt', kind: 'bunting', x: 400, y: 36, count: 7 }
    ], diffs: [
      { target: 'plant1', label: 'The pink flower changed colour', change: { flower: '#4b7fd9' } },
      { target: 'plant2', label: 'A plant lost its leaves', change: { leaves: 4 } },
      { target: 'plant3', label: 'The yellow flower vanished', change: { flower: null } },
      { target: 'plant4', label: 'A flowerpot was repainted', change: { pot: '#c94f42' } },
      { target: 'fly1', label: 'A butterfly changed wings', change: { color: '#f2b64b', color2: '#d98a4b' } },
      { target: 'fly2', label: 'A butterfly vanished', change: { hide: true } },
      { target: 'fly3', label: 'A butterfly moved to a new pane', change: { dx: -52, dy: 36 } },
      { target: 'can1', label: 'The watering can turned red', change: { color: '#c94f42' } },
      { target: 'bunt', label: 'The bunting gained a flag', change: { count: 9 } }
    ] },
    { name: 'Night Market', time: 200, seed: 4404, objects: [
      { id: 'stall1', kind: 'stall', x: 110, y: 226, color: '#c94f42', sign: 'TEA' },
      { id: 'stall2', kind: 'stall', x: 306, y: 226, color: '#38618a', sign: 'SILK' },
      { id: 'stall3', kind: 'stall', x: 502, y: 226, color: '#5f9e6e', sign: 'JADE' },
      { id: 'jar1', kind: 'jar', x: 70, y: 300, color: '#d98a4b' },
      { id: 'jar2', kind: 'jar', x: 150, y: 304, color: '#4b7fd9' },
      { id: 'jar3', kind: 'jar', x: 452, y: 302, color: '#b45fd9' },
      { id: 'jar4', kind: 'jar', x: 540, y: 298, color: '#5f9e6e' },
      { id: 'cat1', kind: 'cat', x: 300, y: 310, color: '#6e5a7e', collar: '#d95f4b' },
      { id: 'lamp1', kind: 'lantern', x: 206, y: 120, color: '#f2b64b' },
      { id: 'lamp2', kind: 'lantern', x: 412, y: 104, color: '#ff9a8a' },
      { id: 'moon1', kind: 'moon', x: 548, y: 56, r: 22, phase: 0.45, sky: '#1d2440' }
    ], diffs: [
      { target: 'stall1', label: 'The tea stall sign changed', change: { sign: 'RICE' } },
      { target: 'stall2', label: 'The silk awning changed colour', change: { color: '#b45fd9' } },
      { target: 'stall3', label: 'The jade stall sign vanished', change: { sign: null } },
      { target: 'jar1', label: 'A jar changed glaze', change: { color: '#5f9e6e' } },
      { target: 'jar3', label: 'A jar is missing', change: { hide: true } },
      { target: 'jar4', label: 'A jar lid changed colour', change: { lid: '#c94f42' } },
      { target: 'cat1', label: 'The market cat lost its collar', change: { collar: null } },
      { target: 'lamp1', label: 'A lantern turned blue', change: { color: '#4b7fd9' } },
      { target: 'moon1', label: 'The moon changed phase', change: { phase: -0.4 } }
    ] },
    { name: 'Observatory Dusk', time: 210, seed: 5505, objects: [
      { id: 'scope', kind: 'telescope', x: 300, y: 210, color: '#38618a', angle: -0.6 },
      { id: 'orr', kind: 'orrery', x: 500, y: 252, color: '#d95f4b', phase: 0.6 },
      { id: 'moon1', kind: 'moon', x: 520, y: 64, r: 26, phase: 0.35, sky: '#141b38' },
      { id: 'star1', kind: 'star', x: 120, y: 60, r: 11, color: '#ffd98a' },
      { id: 'star2', kind: 'star', x: 250, y: 110, r: 9, color: '#bfe3ff' },
      { id: 'star3', kind: 'star', x: 400, y: 52, r: 10, color: '#ffd98a' },
      { id: 'plan', kind: 'blueprint', x: 150, y: 286, color: '#232c52', mark: '3' },
      { id: 'lamp1', kind: 'lantern', x: 392, y: 150, color: '#f2b64b' },
      { id: 'cat1', kind: 'cat', x: 96, y: 316, color: '#4a3a5e', collar: '#f2b64b' },
      { id: 'sign1', kind: 'sign', x: 306, y: 316, color: '#2e3358', text: 'NORTH' }
    ], diffs: [
      { target: 'scope', label: 'The telescope aimed elsewhere', change: { angle: -0.25 } },
      { target: 'orr', label: 'The orrery planets moved on', change: { phase: 2.4 } },
      { target: 'moon1', label: 'The moon changed phase', change: { phase: -0.35 } },
      { target: 'star1', label: 'A bright star vanished', change: { hide: true } },
      { target: 'star2', label: 'A star changed colour', change: { color: '#ff9a8a' } },
      { target: 'star3', label: 'A star grew brighter', change: { r: 16 } },
      { target: 'plan', label: 'The star chart number changed', change: { mark: '8' } },
      { target: 'lamp1', label: 'The lantern went out', change: { color: '#5a6472' } },
      { target: 'sign1', label: 'The direction sign was repainted', change: { text: 'SOUTH' } }
    ] }
  ];

  function paintPanel(c, levelIndex, side) {
    var level = LEVELS[levelIndex];
    decos[levelIndex](c, level.seed);
    var objects = TL.Differences.objectsFor(level, side);
    objects.forEach(function (o) { if (!o.hide) A.draw(c, o); });
    c.strokeStyle = 'rgba(217,164,65,0.85)'; c.lineWidth = 3; c.strokeRect(1.5, 1.5, 609, 349);
    c.fillStyle = 'rgba(18,12,28,0.72)'; c.fillRect(10, 10, side === 0 ? 86 : 104, 24);
    c.fillStyle = '#ffd98a'; c.font = 'bold 13px Georgia'; c.textAlign = 'left';
    c.fillText(side === 0 ? 'ORIGINAL' : 'RESTORED?', 18, 26);
  }
  return { LEVELS: LEVELS, paintPanel: paintPanel, PANEL_W: 612, PANEL_H: 352 };
})();
