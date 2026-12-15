'use strict';
/* Difference engine: builds the altered right panel and resolves clicks.
   Hit radius 26px; a click inside two radii resolves to the nearer centre. */
window.TL = window.TL || {};
TL.Differences = (function () {
  var HIT_RADIUS = 30;
  function clone(o) { var out = {}; for (var k in o) out[k] = o[k]; return out; }
  function objectsFor(level, side) {
    var byId = {};
    var objects = level.objects.map(function (o) { var c = clone(o); byId[o.id] = c; return c; });
    if (side === 1) {
      level.diffs.forEach(function (d) {
        var target = byId[d.target]; if (!target) return;
        for (var k in d.change) {
          if (k === 'dx') target.x += d.change.dx;
          else if (k === 'dy') target.y += d.change.dy;
          else target[k] = d.change[k];
        }
      });
    }
    return objects;
  }
  function centres(level) {
    var byId = {};
    level.objects.forEach(function (o) { byId[o.id] = o; });
    return level.diffs.map(function (d, i) {
      var o = byId[d.target];
      var x = o.x + ((d.change.dx || 0) / 2), y = o.y + ((d.change.dy || 0) / 2);
      if (o.kind === 'lighthouse') y = o.y - 108;
      if (o.kind === 'plant' && d.change.flower !== undefined) y = o.y - 44;
      if (o.kind === 'boat' && d.change.flag === null) y = o.y - 42;
      if (o.kind === 'cat' && d.change.collar === null) { x = o.x - 17; y = o.y + 2; }
      var big = { gear: 46, clock: 42, stall: 48, telescope: 48, orrery: 52, boat: 40 };
      return { index: i, x: x, y: y, label: d.label, r: big[o.kind] || 30 };
    });
  }
  function resolve(level, found, x, y) {
    var best = -1, bestDist = Infinity;
    centres(level).forEach(function (c) {
      if (found[c.index]) return;
      var dist = Math.hypot(c.x - x, c.y - y);
      if (dist <= HIT_RADIUS && dist < bestDist) { best = c.index; bestDist = dist; }
    });
    return best;
  }
  function validate(level) {
    var cs = centres(level), problems = [];
    cs.forEach(function (c, i) {
      if (c.x < 28 || c.x > 584 || c.y < 28 || c.y > 324) problems.push('edge:' + i);
      cs.forEach(function (other, j) {
        if (j > i && Math.hypot(c.x - other.x, c.y - other.y) < 52) problems.push('close:' + i + '/' + j);
      });
    });
    return problems;
  }
  return { objectsFor: objectsFor, centres: centres, resolve: resolve, validate: validate, HIT_RADIUS: HIT_RADIUS };
})();
