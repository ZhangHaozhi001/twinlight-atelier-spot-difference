'use strict';
/* Mouse, touch, keyboard reticle and magnifier input. Coordinates are
   converted to panel space so either painting can be marked. */
window.TL = window.TL || {};
TL.Input = (function () {
  var PANEL_W = 612, GAP = 24;
  function panelPoint(canvas, clientX, clientY) {
    var rect = canvas.getBoundingClientRect();
    var x = (clientX - rect.left) / rect.width * canvas.width;
    var y = (clientY - rect.top) / rect.height * canvas.height;
    if (y < 0 || y > 352) return null;
    if (x >= 0 && x < PANEL_W) return { side: 0, x: x, y: y };
    var rx = x - PANEL_W - GAP;
    if (rx >= 0 && rx < PANEL_W) return { side: 1, x: rx, y: y };
    return null;
  }
  function attach(canvas, handlers) {
    canvas.addEventListener('pointermove', function (ev) {
      handlers.onHover(panelPoint(canvas, ev.clientX, ev.clientY), ev.shiftKey);
    });
    canvas.addEventListener('pointerdown', function (ev) {
      canvas.focus();
      var point = panelPoint(canvas, ev.clientX, ev.clientY);
      if (point) handlers.onMark(point);
    });
    canvas.addEventListener('pointerleave', function () { handlers.onHover(null, false); });
    document.addEventListener('keydown', function (ev) {
      var key = ev.key;
      if (key === 'Shift') { handlers.onLensKey(true); return; }
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].indexOf(key) >= 0) ev.preventDefault();
      handlers.onKey(key, ev);
    });
    document.addEventListener('keyup', function (ev) {
      if (ev.key === 'Shift') handlers.onLensKey(false);
    });
  }
  return { attach: attach, panelPoint: panelPoint, GAP: GAP };
})();
