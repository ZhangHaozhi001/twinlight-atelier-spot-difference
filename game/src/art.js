'use strict';
/* Shared procedural painters: every object in every scene is drawn here.
   Panel coordinates are 612x352; scenes place objects, differences restyle them. */
window.TL = window.TL || {};
TL.Art = (function () {
  function rng(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function circle(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); if (fill) { c.fillStyle = fill; c.fill(); } }
  function rect(c, x, y, w, h, fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
  function poly(c, pts, fill) { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); c.fillStyle = fill; c.fill(); }
  function line(c, x1, y1, x2, y2, stroke, w) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.strokeStyle = stroke; c.lineWidth = w || 2; c.stroke(); }
  function grad(c, y0, y1, stops) { var g = c.createLinearGradient(0, y0, 0, y1); stops.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; }

  var painters = {
    boat: function (c, o) {
      poly(c, [[o.x - 34, o.y], [o.x + 34, o.y], [o.x + 24, o.y + 14], [o.x - 24, o.y + 14]], o.color);
      rect(c, o.x - 2, o.y - 44, 4, 44, '#5a3d22');
      poly(c, [[o.x + 3, o.y - 44], [o.x + 3, o.y - 4], [o.x + 28, o.y - 4]], o.sail || '#f7ead0');
      poly(c, [[o.x - 3, o.y - 38], [o.x - 3, o.y - 4], [o.x - 22, o.y - 4]], o.sail2 || '#e8d3ac');
      if (o.flag) poly(c, [[o.x + 2, o.y - 46], [o.x + 18, o.y - 41], [o.x + 2, o.y - 36]], o.flag);
    },
    lighthouse: function (c, o) {
      for (var i = 0; i < 5; i++) rect(c, o.x - 13 + i * 1.2, o.y - i * 22, 26 - i * 2.4, 22, i % 2 ? '#f3e6cf' : o.color);
      rect(c, o.x - 11, o.y - 122, 22, 14, '#2e2a3a');
      circle(c, o.x, o.y - 115, 6, o.lamp || '#ffe9a8');
      poly(c, [[o.x - 14, o.y - 122], [o.x + 14, o.y - 122], [o.x, o.y - 140]], '#2e2a3a');
      if (o.beam) poly(c, [[o.x + 6, o.y - 118], [o.x + 120, o.y - 140], [o.x + 120, o.y - 92]], 'rgba(255,233,168,0.28)');
    },
    gull: function (c, o) {
      c.beginPath(); c.arc(o.x - 9, o.y, 9, Math.PI * 1.15, Math.PI * 1.95); c.strokeStyle = o.color; c.lineWidth = 2.5; c.stroke();
      c.beginPath(); c.arc(o.x + 9, o.y, 9, Math.PI * 1.05, Math.PI * 1.85); c.stroke();
    },
    crate: function (c, o) {
      rect(c, o.x - 16, o.y - 16, 32, 32, o.color);
      c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 2; c.strokeRect(o.x - 16, o.y - 16, 32, 32);
      line(c, o.x - 16, o.y - 16, o.x + 16, o.y + 16, 'rgba(0,0,0,0.25)', 2);
      line(c, o.x + 16, o.y - 16, o.x - 16, o.y + 16, 'rgba(0,0,0,0.25)', 2);
      if (o.mark) { c.fillStyle = '#fff3d6'; c.font = 'bold 15px Georgia'; c.textAlign = 'center'; c.fillText(o.mark, o.x, o.y + 5); }
    },
    lantern: function (c, o) {
      line(c, o.x, o.y - 26, o.x, o.y - 12, '#3a2c1c', 2);
      circle(c, o.x, o.y, 13, o.color);
      c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 1.5;
      [-8, 0, 8].forEach(function (dx) { c.beginPath(); c.ellipse(o.x, o.y, Math.abs(dx) + 3, 13, 0, 0, Math.PI * 2); c.stroke(); });
      rect(c, o.x - 6, o.y - 15, 12, 4, '#3a2c1c'); rect(c, o.x - 6, o.y + 11, 12, 4, '#3a2c1c');
    },
    gear: function (c, o) {
      var r = o.r || 24, teeth = o.teeth || 9;
      c.save(); c.translate(o.x, o.y); c.rotate(o.rot || 0);
      c.fillStyle = o.color;
      for (var i = 0; i < teeth; i++) { c.save(); c.rotate(i / teeth * Math.PI * 2); c.fillRect(-4, -r - 7, 8, 10); c.restore(); }
      circle(c, 0, 0, r, o.color); circle(c, 0, 0, r * 0.45, o.hole || '#241a33'); circle(c, 0, 0, 5, '#d9a441');
      c.restore();
    },
    pendulum: function (c, o) {
      line(c, o.x, o.y - 60, o.x + (o.swing || 0), o.y, '#c9a45c', 3);
      circle(c, o.x + (o.swing || 0), o.y + 8, 13, o.color);
      circle(c, o.x + (o.swing || 0), o.y + 8, 5, '#ffe9a8');
    },
    cup: function (c, o) {
      poly(c, [[o.x - 15, o.y - 12], [o.x + 15, o.y - 12], [o.x + 11, o.y + 12], [o.x - 11, o.y + 12]], o.color);
      c.beginPath(); c.arc(o.x + 18, o.y, 8, -1.2, 1.2); c.strokeStyle = o.color; c.lineWidth = 4; c.stroke();
      rect(c, o.x - 18, o.y + 14, 36, 4, '#cbb894');
      if (o.steam) { c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 2; [-6, 5].forEach(function (dx) { c.beginPath(); c.moveTo(o.x + dx, o.y - 18); c.quadraticCurveTo(o.x + dx - 5, o.y - 28, o.x + dx, o.y - 38); c.stroke(); }); }
    },
    blueprint: function (c, o) {
      rect(c, o.x - 42, o.y - 30, 84, 60, o.color);
      c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 1.5; c.strokeRect(o.x - 36, o.y - 24, 72, 48);
      circle(c, o.x - 14, o.y, 13, null); c.strokeStyle = 'rgba(255,255,255,0.85)'; c.beginPath(); c.arc(o.x - 14, o.y, 13, 0, Math.PI * 2); c.stroke();
      for (var i = 0; i < 4; i++) line(c, o.x + 6, o.y - 16 + i * 10, o.x + 32, o.y - 16 + i * 10, 'rgba(255,255,255,0.7)', 2);
      if (o.mark) { c.fillStyle = '#ffe9a8'; c.font = 'bold 16px Georgia'; c.textAlign = 'center'; c.fillText(o.mark, o.x + 19, o.y + 24); }
    },
    plant: function (c, o) {
      poly(c, [[o.x - 16, o.y], [o.x + 16, o.y], [o.x + 11, o.y + 26], [o.x - 11, o.y + 26]], o.pot || '#b35c38');
      rect(c, o.x - 18, o.y - 5, 36, 7, o.pot || '#b35c38');
      var n = o.leaves || 7;
      for (var i = 0; i < n; i++) {
        var a = -Math.PI / 2 + (i - (n - 1) / 2) * 0.38;
        var lx = o.x + Math.cos(a) * 34, ly = o.y - 8 + Math.sin(a) * 34;
        c.save(); c.translate(lx, ly); c.rotate(a + Math.PI / 2);
        c.beginPath(); c.ellipse(0, 0, 7, 18, 0, 0, Math.PI * 2); c.fillStyle = o.color; c.fill(); c.restore();
        line(c, o.x, o.y - 4, lx, ly, o.color, 2);
      }
      if (o.flower) { for (var p = 0; p < 5; p++) { var pa = p / 5 * Math.PI * 2; circle(c, o.x + Math.cos(pa) * 8, o.y - 44 + Math.sin(pa) * 8, 7, o.flower); } circle(c, o.x, o.y - 44, 6, '#ffd98a'); }
    },
    butterfly: function (c, o) {
      [-1, 1].forEach(function (s) {
        c.save(); c.translate(o.x, o.y); c.scale(s, 1);
        c.beginPath(); c.ellipse(13, -8, 14, 9, -0.5, 0, Math.PI * 2); c.fillStyle = o.color; c.fill();
        c.beginPath(); c.ellipse(11, 8, 11, 7, 0.5, 0, Math.PI * 2); c.fillStyle = o.color2 || o.color; c.fill();
        circle(c, 15, -9, 3.5, '#fff3d6'); c.restore();
      });
      c.beginPath(); c.ellipse(o.x, o.y, 3.5, 13, 0, 0, Math.PI * 2); c.fillStyle = '#2e2a3a'; c.fill();
    },
    can: function (c, o) {
      rect(c, o.x - 16, o.y - 14, 32, 28, o.color);
      poly(c, [[o.x - 16, o.y - 6], [o.x - 34, o.y - 22], [o.x - 28, o.y - 26], [o.x - 14, o.y - 14]], o.color);
      c.beginPath(); c.arc(o.x + 4, o.y - 16, 13, Math.PI, 0); c.strokeStyle = o.color; c.lineWidth = 4; c.stroke();
      circle(c, o.x - 31, o.y - 24, 5, '#8a8f98');
    },
    stall: function (c, o) {
      rect(c, o.x - 52, o.y, 104, 52, '#6b4a2f');
      rect(c, o.x - 58, o.y - 8, 116, 10, '#8a6420');
      for (var i = 0; i < 6; i++) poly(c, [[o.x - 62 + i * 21, o.y - 34], [o.x - 41 + i * 21, o.y - 34], [o.x - 46 + i * 21, o.y - 8], [o.x - 67 + i * 21, o.y - 8]], i % 2 ? '#f3e6cf' : o.color);
      line(c, o.x - 54, o.y - 34, o.x - 54, o.y + 52, '#4a3421', 5);
      line(c, o.x + 54, o.y - 34, o.x + 54, o.y + 52, '#4a3421', 5);
      if (o.sign) { rect(c, o.x - 26, o.y + 12, 52, 22, '#f7ead0'); c.fillStyle = '#5a3d22'; c.font = 'bold 15px Georgia'; c.textAlign = 'center'; c.fillText(o.sign, o.x, o.y + 28); }
    },
    jar: function (c, o) {
      c.beginPath(); c.moveTo(o.x - 12, o.y - 18); c.lineTo(o.x + 12, o.y - 18); c.lineTo(o.x + 15, o.y + 16);
      c.quadraticCurveTo(o.x, o.y + 22, o.x - 15, o.y + 16); c.closePath(); c.fillStyle = o.color; c.fill();
      rect(c, o.x - 13, o.y - 24, 26, 7, o.lid || '#8a6420');
      circle(c, o.x - 5, o.y + 2, 4, 'rgba(255,255,255,0.55)');
    },
    cat: function (c, o) {
      c.beginPath(); c.ellipse(o.x, o.y + 8, 24, 14, 0, 0, Math.PI * 2); c.fillStyle = o.color; c.fill();
      circle(c, o.x - 20, o.y - 6, 12, o.color);
      poly(c, [[o.x - 30, o.y - 14], [o.x - 26, o.y - 26], [o.x - 18, o.y - 16]], o.color);
      poly(c, [[o.x - 16, o.y - 16], [o.x - 10, o.y - 26], [o.x - 8, o.y - 13]], o.color);
      c.beginPath(); c.moveTo(o.x + 22, o.y + 10); c.quadraticCurveTo(o.x + 42, o.y - 6, o.x + 34, o.y - 24);
      c.strokeStyle = o.color; c.lineWidth = 6; c.stroke();
      circle(c, o.x - 24, o.y - 7, 2.2, o.eyes || '#ffd98a'); circle(c, o.x - 15, o.y - 7, 2.2, o.eyes || '#ffd98a');
      if (o.collar) { c.beginPath(); c.arc(o.x - 17, o.y + 3, 9, 0.3, 2.4); c.strokeStyle = o.collar; c.lineWidth = 4; c.stroke(); }
    },
    telescope: function (c, o) {
      c.save(); c.translate(o.x, o.y); c.rotate(o.angle || -0.6);
      rect(c, -52, -10, 104, 20, o.color);
      rect(c, 40, -13, 16, 26, '#d9a441'); rect(c, -62, -7, 12, 14, '#2e2a3a');
      circle(c, 48, 0, 7, '#bfe3ff'); c.restore();
      line(c, o.x, o.y + 8, o.x - 30, o.y + 66, '#5a4632', 5);
      line(c, o.x, o.y + 8, o.x + 6, o.y + 66, '#5a4632', 5);
      line(c, o.x, o.y + 8, o.x + 36, o.y + 66, '#5a4632', 5);
    },
    orrery: function (c, o) {
      line(c, o.x, o.y + 40, o.x, o.y - 6, '#8a6420', 5);
      circle(c, o.x, o.y - 12, 12, '#f2b64b');
      [30, 52, 74].forEach(function (r, i) {
        c.beginPath(); c.ellipse(o.x, o.y - 12, r, r * 0.34, 0, 0, Math.PI * 2);
        c.strokeStyle = 'rgba(217,164,65,0.65)'; c.lineWidth = 2; c.stroke();
        var a = (o.phase || 0) + i * 2.1;
        circle(c, o.x + Math.cos(a) * r, o.y - 12 + Math.sin(a) * r * 0.34, 7 - i, [o.color, '#7fb2d9', '#d97f7f'][i]);
      });
      rect(c, o.x - 30, o.y + 40, 60, 8, '#5a3d22');
    },
    moon: function (c, o) {
      circle(c, o.x, o.y, o.r || 24, o.color || '#f7ead0');
      if (o.phase) circle(c, o.x + (o.r || 24) * o.phase, o.y - 4, (o.r || 24) * 0.86, o.sky || '#1d2440');
      circle(c, o.x - 8, o.y + 6, 4, 'rgba(0,0,0,0.12)'); circle(c, o.x + 7, o.y - 9, 3, 'rgba(0,0,0,0.12)');
    },
    star: function (c, o) {
      var r = o.r || 9; c.beginPath();
      for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.45 : r; var px = o.x + Math.cos(a) * rad, py = o.y + Math.sin(a) * rad; if (i === 0) c.moveTo(px, py); else c.lineTo(px, py); }
      c.closePath(); c.fillStyle = o.color; c.fill();
    },
    clock: function (c, o) {
      circle(c, o.x, o.y, 30, '#f7ead0');
      c.beginPath(); c.arc(o.x, o.y, 30, 0, Math.PI * 2); c.strokeStyle = o.color; c.lineWidth = 6; c.stroke();
      for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2; line(c, o.x + Math.cos(a) * 23, o.y + Math.sin(a) * 23, o.x + Math.cos(a) * 27, o.y + Math.sin(a) * 27, '#5a4632', 2); }
      var ha = ((o.hour || 10) % 12) / 12 * Math.PI * 2 - Math.PI / 2;
      var ma = ((o.minute || 10) % 60) / 60 * Math.PI * 2 - Math.PI / 2;
      line(c, o.x, o.y, o.x + Math.cos(ha) * 15, o.y + Math.sin(ha) * 15, '#2e2a3a', 4);
      line(c, o.x, o.y, o.x + Math.cos(ma) * 22, o.y + Math.sin(ma) * 22, '#2e2a3a', 3);
      circle(c, o.x, o.y, 3.5, '#d9a441');
    },
    window: function (c, o) {
      rect(c, o.x - 30, o.y - 40, 60, 80, o.color);
      c.strokeStyle = '#e8dcc0'; c.lineWidth = 4; c.strokeRect(o.x - 30, o.y - 40, 60, 80);
      line(c, o.x, o.y - 40, o.x, o.y + 40, '#e8dcc0', 3);
      line(c, o.x - 30, o.y, o.x + 30, o.y, '#e8dcc0', 3);
      if (o.curtain) { poly(c, [[o.x - 30, o.y - 40], [o.x - 4, o.y - 40], [o.x - 22, o.y + 6], [o.x - 30, o.y + 6]], o.curtain); poly(c, [[o.x + 30, o.y - 40], [o.x + 4, o.y - 40], [o.x + 22, o.y + 6], [o.x + 30, o.y + 6]], o.curtain); }
    },
    bunting: function (c, o) {
      var n = o.count || 7;
      c.beginPath(); c.moveTo(o.x - 90, o.y); c.quadraticCurveTo(o.x, o.y + 26, o.x + 90, o.y);
      c.strokeStyle = '#e8dcc0'; c.lineWidth = 2; c.stroke();
      var cols = ['#d95f4b', '#f2b64b', '#5f9e6e', '#4b7fd9', '#b45fd9'];
      for (var i = 0; i < n; i++) {
        var t = (i + 0.5) / n, bx = o.x - 90 + t * 180, by = o.y + Math.sin(t * Math.PI) * 20;
        poly(c, [[bx - 9, by], [bx + 9, by], [bx, by + 20]], cols[(i + (o.shift || 0)) % cols.length]);
      }
    },
    sign: function (c, o) {
      rect(c, o.x - 34, o.y - 20, 68, 40, o.color);
      c.strokeStyle = '#5a3d22'; c.lineWidth = 3; c.strokeRect(o.x - 34, o.y - 20, 68, 40);
      c.fillStyle = '#fff3d6'; c.font = 'bold 19px Georgia'; c.textAlign = 'center';
      c.fillText(o.text || 'OPEN', o.x, o.y + 7);
    }
  };

  return { rng: rng, circle: circle, rect: rect, poly: poly, line: line, grad: grad,
    draw: function (c, o) { var p = painters[o.kind]; if (p) p(c, o); } };
})();
