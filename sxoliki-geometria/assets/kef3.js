/* Σχολική Γεωμετρία · Διαδραστικά εργαλεία του κεφαλαίου 3 (Η περίοδος της ανάλυσης)
   3.1: εργαστήριο σημείων και γραμμών, γωνίες με μοιρογνωμόνιο, κάθετες και παράλληλες.
   3.2: ταξινόμηση τριγώνων και καλαμάκια, ύψη-διάμεσοι-διχοτόμοι, άθροισμα γωνιών.
   3.3: εργαστήριο τετραπλεύρων, τετράπλευρα από τις διαγωνίους, πίνακας ιδιοτήτων και «Ποιο είμαι;».
   3.4: στοιχεία του κύκλου, επίκεντρη και εγγεγραμμένη γωνία, ο αριθμός π.
   3.5: εργαστήριο μετασχηματισμών, «Ποιος μετασχηματισμός;» και σύνθεση συμμετριών, συμμετρίες σχημάτων.
   3.6: περίμετρος και εμβαδόν σε πλέγμα, τύποι εμβαδού με αποσύνθεση, όγκος.
   3.7: το τεστ του συρσίματος, «Σύρε και παρατήρησε» (10 διερευνήσεις).
   3.8: ο έλεγχος της περιγραφής, το τηλέφωνο των σχημάτων.
   Χρειάζεται το kommatia.js (window.SGKit). */
(function () {
  'use strict';
  var K;
  var LET = 'ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ'.split('');
  var CM = 40; // 1 cm = 40 μονάδες σχεδίου
  function rnd(n) { return Math.floor(Math.random() * n); }
  function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
  function fmt(x, d) { return String(+x.toFixed(d == null ? 1 : d)).replace('.', ','); }
  function grid(svg, VW, VH, step) {
    var g = K.mk('g', { 'pointer-events': 'none' }, svg);
    for (var x = 0; x <= VW; x += step) K.mk('line', { x1: x, y1: 0, x2: x, y2: VH, stroke: x % (step * 2) ? '#dcdcdc' : '#c4c4c4' }, g);
    for (var y = 0; y <= VH; y += step) K.mk('line', { x1: 0, y1: y, x2: VW, y2: y, stroke: y % (step * 2) ? '#dcdcdc' : '#c4c4c4' }, g);
  }
  /* η ευθεία από το a προς το b, κομμένη στο ορθογώνιο του σχεδίου: παράμετροι t στα δύο άκρα */
  function clipT(a, b, VW, VH) {
    var d = [b[0] - a[0], b[1] - a[1]], ts = [];
    if (Math.abs(d[0]) > 1e-9) [0, VW].forEach(function (x) { var t = (x - a[0]) / d[0], y = a[1] + t * d[1]; if (y >= -1e-6 && y <= VH + 1e-6) ts.push(t); });
    if (Math.abs(d[1]) > 1e-9) [0, VH].forEach(function (y) { var t = (y - a[1]) / d[1], x = a[0] + t * d[0]; if (x >= -1e-6 && x <= VW + 1e-6) ts.push(t); });
    return [Math.min.apply(null, ts), Math.max.apply(null, ts)];
  }
  function at(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
  function arrowHead(svg, p, dir, col) {
    var L = Math.hypot(dir[0], dir[1]), u = [dir[0] / L, dir[1] / L], n = [-u[1], u[0]], s = 12;
    K.mk('polygon', { points: K.P([p, [p[0] - u[0] * s + n[0] * s * 0.45, p[1] - u[1] * s + n[1] * s * 0.45], [p[0] - u[0] * s - n[0] * s * 0.45, p[1] - u[1] * s - n[1] * s * 0.45]]), fill: col }, svg);
  }

  /* =====================================================================
     1. ΣΗΜΕΙΑ ΚΑΙ ΓΡΑΜΜΕΣ
     ===================================================================== */
  function LinesApp(root) {
    var VW = 640, VH = 400;
    var b1 = K.bar(root), tools = {}, tool = 'point';
    [['point', '• Σημείο'], ['seg', '— Τμήμα'], ['ray', '→ Ημιευθεία'], ['line', '↔ Ευθεία'], ['move', '✋ Μετακίνηση'], ['erase', '⌫ Γόμα']].forEach(function (o) {
      tools[o[0]] = K.btn(b1, o[1], null, function () { tool = o[0]; first = null; paint(); draw(); });
    });
    var b2 = K.bar(root);
    var cS = K.el('label', 'kt-chk', null, b2), chkS = K.el('input', null, null, cS); chkS.type = 'checkbox'; chkS.checked = true; cS.appendChild(document.createTextNode(' Κούμπωμα στο πλέγμα'));
    K.btn(b2, 'Αναίρεση ↶', null, function () { if (hist.length) { var s = JSON.parse(hist.pop()); pts = s.pts; objs = s.objs; first = null; draw(); } });
    K.btn(b2, 'Καθάρισε', null, function () { push(); pts = []; objs = []; first = null; draw(); });
    var svg = K.board(root, VW, VH, 'Εργαστήριο: σημεία, ευθύγραμμα τμήματα, ημιευθείες και ευθείες');
    var inf = K.info(root), list = K.el('ul', 'k3-list', null, root);
    var pts = [], objs = [], first = null, drag = null, hist = [], msg = '';
    function push() { hist.push(JSON.stringify({ pts: pts, objs: objs })); if (hist.length > 50) hist.shift(); }
    function paint() { Object.keys(tools).forEach(function (k) { tools[k].classList.toggle('on', k === tool); }); svg.style.cursor = tool === 'move' ? 'grab' : 'crosshair'; }
    function snap(q) { return chkS.checked ? [Math.round(q[0] / 20) * 20, Math.round(q[1] / 20) * 20] : [Math.round(q[0]), Math.round(q[1])]; }
    function nextLabel() { for (var i = 0; i < LET.length; i++) if (!pts.some(function (p) { return p.l === LET[i]; })) return LET[i]; return '?'; }
    function hitPoint(q) { var best = -1, bd = 14; pts.forEach(function (p, i) { var d = dist([p.x, p.y], q); if (d < bd) { bd = d; best = i; } }); return best; }
    function collinear(a, b, c) { return Math.abs((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x)) / Math.max(1, dist([a.x, a.y], [b.x, b.y])) < 2; }
    function name(o) { return pts[o.a].l + pts[o.b].l; }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      grid(svg, VW, VH, 20);
      objs.forEach(function (o, oi) {
        var A = [pts[o.a].x, pts[o.a].y], B = [pts[o.b].x, pts[o.b].y], col = { seg: '#1f5f8b', ray: '#8a6524', line: '#4f9a6e' }[o.t], tt = clipT(A, B, VW, VH), p1, p2;
        if (o.t === 'seg') { p1 = A; p2 = B; } else if (o.t === 'ray') { p1 = A; p2 = at(A, B, tt[1]); } else { p1 = at(A, B, tt[0]); p2 = at(A, B, tt[1]); }
        var ln = K.mk('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: col, 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
        var hit = K.mk('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: 'rgba(0,0,0,0)', 'stroke-width': 14 }, svg);
        hit.addEventListener('pointerdown', function (e) { if (tool === 'erase') { e.ktHit = true; push(); objs.splice(oi, 1); draw(); } });
        if (o.t === 'ray') arrowHead(svg, at(A, B, tt[1] - 0.001), [B[0] - A[0], B[1] - A[1]], col);
        if (o.t === 'line') { arrowHead(svg, at(A, B, tt[1] - 0.001), [B[0] - A[0], B[1] - A[1]], col); arrowHead(svg, at(A, B, tt[0] + 0.001), [A[0] - B[0], A[1] - B[1]], col); }
        if (o.t === 'seg') { var m = at(A, B, 0.5), d = dist(A, B), nx = -(B[1] - A[1]) / d * 14, ny = (B[0] - A[0]) / d * 14; K.txt(svg, m[0] + nx, m[1] + ny + 4, fmt(d / CM) + ' cm', { 'text-anchor': 'middle', 'font-size': 12, fill: col, 'font-weight': 600 }); }
      });
      pts.forEach(function (p, i) {
        K.mk('circle', { cx: p.x, cy: p.y, r: first === i ? 7 : 5, fill: first === i ? '#e07a00' : '#23262b' }, svg);
        K.txt(svg, p.x + 8, p.y - 8, p.l, { 'font-size': 15, 'font-weight': 700, fill: '#23262b' });
      });
      // λίστα και παρατηρήσεις
      K.clear(list);
      objs.forEach(function (o) {
        var t = o.t === 'seg' ? 'Ευθύγραμμο τμήμα ' + name(o) + ' (άκρα ' + pts[o.a].l + ' και ' + pts[o.b].l + ', μήκος ' + fmt(dist([pts[o.a].x, pts[o.a].y], [pts[o.b].x, pts[o.b].y]) / CM) + ' cm)'
          : o.t === 'ray' ? 'Ημιευθεία ' + name(o) + ' (αρχή ' + pts[o.a].l + ', περνά από το ' + pts[o.b].l + ' και συνεχίζει χωρίς τέλος)'
          : 'Ευθεία ' + name(o) + ' (χωρίς αρχή και χωρίς τέλος)';
        K.el('li', null, t, list);
      });
      var col = [];
      for (var i = 0; i < pts.length; i++) for (var j = i + 1; j < pts.length; j++) for (var k = j + 1; k < pts.length; k++) if (collinear(pts[i], pts[j], pts[k])) col.push(pts[i].l + ', ' + pts[j].l + ', ' + pts[k].l);
      if (col.length) K.el('li', 'k3-note', 'Συνευθειακά σημεία (πάνω στην ίδια ευθεία): ' + col.slice(0, 4).join(' · ') + (col.length > 4 ? ' …' : ''), list);
      K.say(inf, msg || hint());
      msg = '';
    }
    function hint() {
      return tool === 'point' ? 'Πάτα πάνω στο φύλλο για να βάλεις σημεία. Κάθε σημείο παίρνει ένα κεφαλαίο γράμμα.'
        : tool === 'move' ? 'Σύρε ένα σημείο: ό,τι περνά από αυτό μετακινείται μαζί του.'
        : tool === 'erase' ? 'Πάτα ένα σημείο ή μια γραμμή για να το σβήσεις.'
        : 'Πάτα δύο σημεία (ή δύο θέσεις στο φύλλο) για να φτιάξεις ' + { seg: 'ευθύγραμμο τμήμα', ray: 'ημιευθεία: το πρώτο σημείο είναι η αρχή της', line: 'ευθεία' }[tool] + '.' + (first != null ? ' Διάλεξε το δεύτερο σημείο.' : '');
    }
    svg.addEventListener('pointerdown', function (e) {
      if (!K.onTap(e) || e.ktHit) return;
      e.preventDefault();
      var q = K.svgPt(svg, e), h = hitPoint(q);
      if (tool === 'move') { if (h >= 0) { push(); drag = h; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } } return; }
      if (tool === 'erase') { if (h >= 0) { push(); objs = objs.filter(function (o) { return o.a !== h && o.b !== h; }).map(function (o) { return { t: o.t, a: o.a > h ? o.a - 1 : o.a, b: o.b > h ? o.b - 1 : o.b }; }); pts.splice(h, 1); draw(); } return; }
      if (h < 0) { var s = snap(q); if (pts.length >= LET.length) return; push(); pts.push({ x: s[0], y: s[1], l: nextLabel() }); h = pts.length - 1; }
      if (tool === 'point') { draw(); return; }
      if (first == null) { first = h; draw(); return; }
      if (first === h) { first = null; draw(); return; }
      var a = first, b = h; first = null;
      if (tool === 'line') {
        var dup = objs.filter(function (o) { return o.t === 'line' && collinear(pts[o.a], pts[o.b], pts[a]) && collinear(pts[o.a], pts[o.b], pts[b]); })[0];
        if (dup) { msg = 'Από τα σημεία ' + pts[a].l + ' και ' + pts[b].l + ' περνά ήδη η ευθεία ' + name(dup) + '. Από δύο σημεία περνά μία μόνο ευθεία!'; draw(); return; }
      }
      push(); objs.push({ t: tool, a: a, b: b });
      if (tool === 'line') {
        var through = objs.filter(function (o) { return o.t === 'line' && (o.a === a || o.b === a); }).length;
        if (through >= 3) msg = 'Από το σημείο ' + pts[a].l + ' περνούν ήδη ' + through + ' ευθείες. Από ένα σημείο περνούν όσες ευθείες θέλουμε!';
      }
      draw();
    });
    svg.addEventListener('pointermove', function (e) { if (drag == null) return; var s = snap(K.svgPt(svg, e)); pts[drag].x = Math.max(4, Math.min(VW - 4, s[0])); pts[drag].y = Math.max(4, Math.min(VH - 4, s[1])); draw(); });
    function up() { drag = null; }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    paint(); draw();
  }

  /* =====================================================================
     2. ΓΩΝΙΕΣ ΚΑΙ ΜΟΙΡΟΓΝΩΜΟΝΙΟ
     ===================================================================== */
  function angType(a) {
    if (a < 0.5) return 'μηδενική γωνία';
    if (a < 89.5) return 'οξεία γωνία (μικρότερη από ορθή)';
    if (a < 90.5) return 'ορθή γωνία';
    if (a < 179.5) return 'αμβλεία γωνία (μεγαλύτερη από ορθή, μικρότερη από ευθεία)';
    if (a < 180.5) return 'ευθεία γωνία';
    if (a < 359.5) return 'μη κυρτή γωνία (μεγαλύτερη από ευθεία)';
    return 'πλήρης γωνία';
  }
  function protractor(g, R) {
    K.mk('path', { d: 'M' + (-R - 14) + ' 0 A' + (R + 14) + ' ' + (R + 14) + ' 0 0 1 ' + (R + 14) + ' 0 L' + (R + 14) + ' 14 L' + (-R - 14) + ' 14 Z', fill: 'rgba(170,205,235,0.45)', stroke: '#1f5f8b', 'stroke-width': 1.5 }, g);
    for (var d = 0; d <= 180; d++) {
      var a = d * Math.PI / 180, L = d % 10 === 0 ? 16 : d % 5 === 0 ? 11 : 6, c = Math.cos(a), s = -Math.sin(a);
      K.mk('line', { x1: (R + 14) * c, y1: (R + 14) * s, x2: (R + 14 - L) * c, y2: (R + 14 - L) * s, stroke: '#1f3f5b', 'stroke-width': d % 10 === 0 ? 1.4 : 0.8 }, g);
      if (d % 10 === 0) {
        K.txt(g, (R - 12) * c, (R - 12) * s + 4, String(d), { 'text-anchor': 'middle', 'font-size': 10, fill: '#1f3f5b', 'pointer-events': 'none' });
        K.txt(g, (R - 32) * c, (R - 32) * s + 4, String(180 - d), { 'text-anchor': 'middle', 'font-size': 9, fill: '#b3261e', 'pointer-events': 'none' });
      }
    }
    K.mk('line', { x1: -R - 14, y1: 0, x2: R + 14, y2: 0, stroke: '#1f3f5b', 'stroke-width': 1.2 }, g);
    K.mk('line', { x1: 0, y1: -10, x2: 0, y2: 10, stroke: '#1f3f5b', 'stroke-width': 1.2 }, g);
    K.mk('circle', { cx: 0, cy: 0, r: 3, fill: 'none', stroke: '#1f3f5b' }, g);
  }
  function AngleApp(root) {
    var VW = 640, VH = 420, O = [320, 300], R = 150;
    var b1 = K.bar(root), lab = K.el('label', null, 'Τρόπος: ', b1), selM = K.el('select', null, null, lab);
    [['explore', 'Εξερεύνηση: σύρε τις πλευρές'], ['measure', 'Μέτρηση με μοιρογνωμόνιο'], ['estimate', 'Εκτίμηση χωρίς όργανο']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var cP = K.el('label', 'kt-chk', null, b1), chkP = K.el('input', null, null, cP); chkP.type = 'checkbox'; cP.appendChild(document.createTextNode(' Μοιρογνωμόνιο'));
    chkP.addEventListener('change', function () { draw(); });
    var gIn = K.el('span', 'kt-group', null, b1), lI = K.el('label', null, 'Η απάντησή μου: ', gIn), inp = K.el('input', 'kt-input kt-num', null, lI); inp.type = 'number'; inp.min = 0; inp.max = 360;
    lI.appendChild(document.createTextNode(' °'));
    K.btn(gIn, 'Έλεγχος ✓', null, check);
    K.btn(gIn, 'Νέα γωνία', null, function () { newAngle(); });
    var svg = K.board(root, VW, VH, 'Γωνία με κορυφή Ο και δύο πλευρές· ψηφιακό μοιρογνωμόνιο που σύρεται και στρίβει');
    var inf = K.info(root);
    var a1 = 0, a2 = 60, prot = { x: 470, y: 330, r: 0 }, drag = null, score = { n: 0, err: 0, ok: 0 }, answered = false;
    function mode() { return selM.value; }
    function dirPt(a, L) { var r = a * Math.PI / 180; return [O[0] + L * Math.cos(r), O[1] - L * Math.sin(r)]; }
    function meas() { return ((a2 - a1) % 360 + 360) % 360; }
    function newAngle() {
      var m = mode(); answered = false; inp.value = '';
      a1 = m === 'explore' ? 0 : rnd(360); a2 = m === 'explore' ? 60 : a1 + (m === 'measure' ? 12 + rnd(157) : 5 + rnd(171));
      prot = { x: 470, y: 340, r: 0 };
      draw();
    }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      var m = mode(), v = meas(), showV = m === 'explore' || answered;
      gIn.style.display = m === 'explore' ? 'none' : '';
      // τόξο της γωνίας
      var r1 = a1 * Math.PI / 180, r2 = a2 * Math.PI / 180, rr = 46;
      if (Math.abs(v - 90) < 0.5 && showV) {
        var u = dirPt(a1, 22), w = dirPt(a2, 22), c = [u[0] + w[0] - O[0], u[1] + w[1] - O[1]];
        K.mk('polyline', { points: K.P([u, c, w]), fill: 'none', stroke: '#d1495b', 'stroke-width': 2.5 }, svg);
      } else if (v > 0.5) {
        var p1 = dirPt(a1, rr), p2 = dirPt(a2, rr);
        K.mk('path', { d: 'M' + O[0] + ' ' + O[1] + ' L' + p1[0] + ' ' + p1[1] + ' A' + rr + ' ' + rr + ' 0 ' + (v > 180 ? 1 : 0) + ' 0 ' + p2[0] + ' ' + p2[1] + ' Z', fill: 'rgba(209,73,91,0.15)', stroke: '#d1495b', 'stroke-width': 2 }, svg);
      }
      [a1, a2].forEach(function (a, i) {
        var e = dirPt(a, 230);
        K.mk('line', { x1: O[0], y1: O[1], x2: e[0], y2: e[1], stroke: '#1f5f8b', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, svg);
        if (m === 'explore') {
          var h = dirPt(a, 200), hc = K.mk('circle', { cx: h[0], cy: h[1], r: 10, fill: i ? '#e07a00' : '#4f9a6e', stroke: '#fff', 'stroke-width': 2.5, style: 'cursor:grab' }, svg);
          hc.addEventListener('pointerdown', function (ev) { if (!K.onTap(ev)) return; ev.preventDefault(); ev.ktHit = true; drag = { k: i ? 'a2' : 'a1' }; try { svg.setPointerCapture(ev.pointerId); } catch (x) { /* */ } });
        }
        K.txt(svg, dirPt(a, 248)[0], dirPt(a, 248)[1] + 5, i ? 'y' : 'x', { 'text-anchor': 'middle', 'font-size': 15, 'font-style': 'italic', fill: '#1f5f8b' });
      });
      K.mk('circle', { cx: O[0], cy: O[1], r: 5, fill: '#23262b' }, svg);
      K.txt(svg, O[0] - 16, O[1] + 18, 'Ο', { 'font-size': 15, 'font-weight': 700 });
      if (showV) { var lp = dirPt(a1 + v / 2, 72); K.txt(svg, lp[0], lp[1] + 5, Math.round(v) + '°', { 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 700, fill: '#b3261e' }); }
      if (chkP.checked || m === 'measure') {
        var g = K.mk('g', { transform: 'translate(' + prot.x + ',' + prot.y + ') rotate(' + (-prot.r) + ')', style: 'cursor:move' }, svg);
        protractor(g, R);
        g.addEventListener('pointerdown', function (ev) { if (!K.onTap(ev)) return; ev.preventDefault(); ev.ktHit = true; var q = K.svgPt(svg, ev); drag = { k: 'prot', dx: q[0] - prot.x, dy: q[1] - prot.y }; try { svg.setPointerCapture(ev.pointerId); } catch (x) { /* */ } });
        var hr = prot.r * Math.PI / 180, hx = prot.x + (R + 34) * Math.cos(hr), hy = prot.y - (R + 34) * Math.sin(hr);
        var hh = K.mk('circle', { cx: hx, cy: hy, r: 11, fill: '#f2c14e', stroke: '#8a6524', 'stroke-width': 2, style: 'cursor:alias' }, svg);
        K.txt(svg, hx, hy + 4, '↻', { 'text-anchor': 'middle', 'font-size': 12, 'pointer-events': 'none' });
        hh.addEventListener('pointerdown', function (ev) { if (!K.onTap(ev)) return; ev.preventDefault(); ev.ktHit = true; drag = { k: 'rot' }; try { svg.setPointerCapture(ev.pointerId); } catch (x) { /* */ } });
      }
      report();
    }
    function report() {
      var m = mode(), v = meas();
      if (m === 'explore') K.say(inf, 'Η γωνία xÔy είναι ' + Math.round(v) + '°: ' + angType(v) + '. Σύρε τις χρωματιστές λαβές. Πρόσεξε: το μέγεθος της γωνίας δεν εξαρτάται από το πόσο μακριές σχεδιάζουμε τις πλευρές!');
      else if (!answered) K.say(inf, m === 'measure' ? 'Μέτρησε τη γωνία με το μοιρογνωμόνιο: σύρε το ώστε το κέντρο του να πέσει στην κορυφή Ο, και γύρνα το (κίτρινη λαβή) ώστε η βάση του να πέσει πάνω στη μία πλευρά. Μετά διάβασε την κλίμακα που ξεκινά από το 0 πάνω σε αυτή την πλευρά.' : 'Χωρίς όργανο: πόσες μοίρες νομίζεις ότι είναι η γωνία; Βοήθεια: σύγκρινέ τη με την ορθή (90°) και τη μισή ορθή (45°).');
    }
    function check() {
      var g = parseFloat(String(inp.value).replace(',', '.')); if (isNaN(g)) { K.say(inf, 'Γράψε πρώτα έναν αριθμό.', 'warn'); return; }
      var v = Math.round(meas()), e = Math.abs(g - v), m = mode();
      answered = true; score.n++; score.err += e; if ((m === 'measure' && e <= 2) || (m === 'estimate' && e <= 10)) score.ok++;
      draw();
      var other = e > 2 && Math.abs(g - (180 - v)) <= 2;
      if (m === 'measure') K.say(inf, (e <= 2 ? 'Σωστά! ' : other ? 'Διάβασες την άλλη κλίμακα! ' : 'Όχι ακριβώς. ') + 'Η γωνία είναι ' + v + '°.' + (other ? ' Ξεκίνα πάντα από το 0 που βρίσκεται πάνω στην πλευρά της γωνίας.' : '') + ' Σωστές μετρήσεις: ' + score.ok + ' από ' + score.n + '.', e <= 2 ? 'ok' : 'warn');
      else K.say(inf, 'Η γωνία είναι ' + v + '°. Η εκτίμησή σου απείχε ' + e + '°' + (e <= 10 ? ': πολύ καλή εκτίμηση!' : '.') + ' Μέσο λάθος μέχρι τώρα: ' + fmt(score.err / score.n, 0) + '°.', e <= 10 ? 'ok' : 'warn');
    }
    svg.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var q = K.svgPt(svg, e);
      if (drag.k === 'a1' || drag.k === 'a2') {
        var a = Math.atan2(O[1] - q[1], q[0] - O[0]) * 180 / Math.PI;
        a = Math.round(a);
        var other = drag.k === 'a1' ? a2 : a1, d = ((drag.k === 'a1' ? other - a : a - other) % 360 + 360) % 360;
        [0, 90, 180, 270, 360].forEach(function (t) { if (Math.abs(d - t) <= 2) a += drag.k === 'a1' ? (d - t) : (t - d); });
        if (drag.k === 'a1') a1 = a; else a2 = a;
      } else if (drag.k === 'prot') {
        prot.x = q[0] - drag.dx; prot.y = q[1] - drag.dy;
        if (dist([prot.x, prot.y], O) < 10) { prot.x = O[0]; prot.y = O[1]; }
      } else {
        var r = Math.atan2(prot.y - q[1], q[0] - prot.x) * 180 / Math.PI;
        [a1, a1 + 180, a2, a2 + 180].forEach(function (t) { var dd = ((r - t) % 360 + 540) % 360 - 180; if (Math.abs(dd) < 3) r = t; });
        prot.r = r;
      }
      draw();
    });
    function up() { drag = null; }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
    selM.addEventListener('change', function () { chkP.checked = mode() === 'measure'; score = { n: 0, err: 0, ok: 0 }; newAngle(); });
    newAngle();
  }

  /* =====================================================================
     3. ΚΑΘΕΤΕΣ ΚΑΙ ΠΑΡΑΛΛΗΛΕΣ
     ===================================================================== */
  var HOUSE = {
    a: [[120, 330], [420, 330]], b: [[120, 170], [420, 170]], c: [[120, 170], [120, 330]], d: [[420, 170], [420, 330]],
    e: [[120, 170], [270, 70]], f: [[270, 70], [420, 170]], g: [[160, 230], [230, 230]], h: [[160, 290], [230, 290]],
    i: [[160, 230], [160, 290]], j: [[230, 230], [230, 290]], k: [[300, 220], [370, 220]], l: [[300, 220], [300, 330]],
    m: [[370, 220], [370, 330]], n: [[330, 110], [330, 60]], o: [[360, 130], [360, 60]], p: [[330, 60], [360, 60]], q: [[480, 330], [600, 330]], r: [[500, 280], [580, 200]]
  };
  function segDir(s) { var a = s[0], b = s[1], L = dist(a, b); return [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; }
  function relation(s, t) { var u = segDir(s), v = segDir(t), c = Math.abs(u[0] * v[1] - u[1] * v[0]), d = Math.abs(u[0] * v[0] + u[1] * v[1]); return c < 0.02 ? 'par' : d < 0.02 ? 'perp' : null; }
  function PerpApp(root) {
    var VW = 640, VH = 400;
    var b1 = K.bar(root), lab = K.el('label', null, 'Τρόπος: ', b1), selM = K.el('select', null, null, lab);
    [['two', 'Δύο ευθείες: σύρε και παρατήρησε'], ['build', 'Κατασκευή με γνώμονα και χάρακα'], ['hunt', 'Κυνήγι στο σχέδιο']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var gB = K.el('span', 'kt-group', null, b1);
    K.btn(gB, 'Κάθετη από το Α', null, function () { construct('perp'); });
    K.btn(gB, 'Παράλληλη από το Α', null, function () { construct('par'); });
    K.btn(gB, 'Σβήσε', null, function () { built = []; draw(); });
    var gH = K.el('span', 'kt-group', null, b1);
    K.btn(gH, 'Νέα ερώτηση', null, function () { newQ(); });
    var goal = K.el('p', 'kt-goal', null, root);
    var svg = K.board(root, VW, VH, 'Ευθείες που τέμνονται κάθετα ή είναι παράλληλες');
    var inf = K.info(root);
    var P = { a: [140, 120], b: [500, 280], c: [150, 300], d: [480, 90] }, L = { a: [80, 300], b: [560, 220] }, A = [330, 110], built = [], tool = null, anim = null, drag = null, q = null, score = [0, 0];
    function mode() { return selM.value; }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      grid(svg, VW, VH, 20);
      var m = mode(); gB.style.display = m === 'build' ? '' : 'none'; gH.style.display = m === 'hunt' ? '' : 'none';
      if (m === 'two') drawTwo(); else if (m === 'build') drawBuild(); else drawHunt();
    }
    function line(a, b, col, w, dash) { var t = clipT(a, b, VW, VH), p = at(a, b, t[0]), r = at(a, b, t[1]); return K.mk('line', { x1: p[0], y1: p[1], x2: r[0], y2: r[1], stroke: col, 'stroke-width': w || 3, 'stroke-dasharray': dash || null }, svg); }
    function handle(k, obj, col) {
      var p = obj[k], c = K.mk('circle', { cx: p[0], cy: p[1], r: 9, fill: col, stroke: '#fff', 'stroke-width': 2.5, style: 'cursor:grab' }, svg);
      c.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; e.preventDefault(); drag = { obj: obj, k: k }; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } });
    }
    function inter(a, b, c, d) {
      var r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], den = r[0] * s[1] - r[1] * s[0];
      if (Math.abs(den) < 1e-9) return null;
      var t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / den; return at(a, b, t);
    }
    function ang(u) { return (Math.atan2(-u[1], u[0]) * 180 / Math.PI + 360) % 360; }
    function drawTwo() {
      line(P.a, P.b, '#1f5f8b'); line(P.c, P.d, '#e07a00');
      var X = inter(P.a, P.b, P.c, P.d), u = segDir([P.a, P.b]), v = segDir([P.c, P.d]);
      var cr = Math.abs(u[0] * v[1] - u[1] * v[0]), th = Math.round(Math.asin(Math.min(1, cr)) * 180 / Math.PI), dt = u[0] * v[0] + u[1] * v[1];
      var acute = Math.round(Math.acos(Math.min(1, Math.abs(dt))) * 180 / Math.PI);
      if (X && X[0] > -50 && X[0] < VW + 50 && X[1] > -50 && X[1] < VH + 50 && acute > 0) {
        // οι τέσσερις γωνίες γύρω από το σημείο τομής
        var dirs = [u, v, [-u[0], -u[1]], [-v[0], -v[1]]].map(ang).sort(function (a, b) { return a - b; });
        dirs.forEach(function (d0, i) {
          var d1 = i < 3 ? dirs[i + 1] : dirs[0] + 360, mid = (d0 + d1) / 2 * Math.PI / 180, val = Math.round(d1 - d0);
          var cols = ['#d1495b', '#3d85c6', '#d1495b', '#3d85c6'];
          var r1 = d0 * Math.PI / 180, r2 = d1 * Math.PI / 180, rr = 30 + (i % 2) * 6;
          K.mk('path', { d: 'M' + (X[0] + rr * Math.cos(r1)) + ' ' + (X[1] - rr * Math.sin(r1)) + ' A' + rr + ' ' + rr + ' 0 0 0 ' + (X[0] + rr * Math.cos(r2)) + ' ' + (X[1] - rr * Math.sin(r2)), fill: 'none', stroke: cols[i], 'stroke-width': 2 }, svg);
          K.txt(svg, X[0] + 58 * Math.cos(mid), X[1] - 58 * Math.sin(mid) + 5, val + '°', { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: cols[i] });
        });
        K.mk('circle', { cx: X[0], cy: X[1], r: 4, fill: '#23262b' }, svg);
      }
      if (acute === 0) {
        // απόσταση των παράλληλων σε δύο θέσεις
        [0.25, 0.75].forEach(function (t) {
          var p = at(P.a, P.b, t), nrm = [-u[1], u[0]], Y = inter(p, [p[0] + nrm[0], p[1] + nrm[1]], P.c, P.d);
          if (!Y) return;
          K.mk('line', { x1: p[0], y1: p[1], x2: Y[0], y2: Y[1], stroke: '#4f9a6e', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, svg);
          var m = at(p, Y, 0.5); K.txt(svg, m[0] + 8, m[1], fmt(dist(p, Y) / CM) + ' cm', { 'font-size': 12, fill: '#2f6b4a', 'font-weight': 700 });
        });
      }
      ['a', 'b'].forEach(function (k) { handle(k, P, '#1f5f8b'); }); ['c', 'd'].forEach(function (k) { handle(k, P, '#e07a00'); });
      var rel = acute === 0 ? 'Οι δύο ευθείες είναι <b>παράλληλες</b>: δεν συναντιούνται πουθενά, όσο κι αν τις προεκτείνεις, και απέχουν παντού το ίδιο (πράσινες διακεκομμένες).'
        : acute === 90 ? 'Οι δύο ευθείες είναι <b>κάθετες</b>: τέμνονται και σχηματίζουν τέσσερις ορθές γωνίες.'
        : 'Οι ευθείες <b>τέμνονται</b> σχηματίζοντας δύο οξείες και δύο αμβλείες γωνίες. Τι παρατηρείς για τις απέναντι γωνίες; Και για δύο γωνίες που είναι η μία δίπλα στην άλλη;';
      inf.innerHTML = rel; inf.className = 'kt-info' + (acute === 0 || acute === 90 ? ' ok' : '');
      goal.textContent = 'Σύρε τις τελείες. Κάνε τις ευθείες κάθετες, και μετά παράλληλες.';
    }
    function drawBuild() {
      line(L.a, L.b, '#1f5f8b'); K.txt(svg, L.b[0] - 10, L.b[1] - 12, 'ε', { 'font-size': 16, 'font-style': 'italic', fill: '#1f5f8b' });
      built.forEach(function (b) { line(b[0], b[1], b[2] === 'perp' ? '#d1495b' : '#4f9a6e', 2.5); });
      if (tool) K.mk('polygon', { points: K.P(tool.sq), fill: 'rgba(242,193,78,0.55)', stroke: '#8a6524', 'stroke-width': 1.5 }, svg);
      if (tool && tool.ru) K.mk('polygon', { points: K.P(tool.ru), fill: 'rgba(160,190,215,0.6)', stroke: '#1f5f8b', 'stroke-width': 1.5 }, svg);
      handle('a', L, '#1f5f8b'); handle('b', L, '#1f5f8b');
      K.mk('circle', { cx: A[0], cy: A[1], r: 6, fill: '#23262b' }, svg); K.txt(svg, A[0] + 10, A[1] - 10, 'Α', { 'font-size': 15, 'font-weight': 700 });
      var hA = K.mk('circle', { cx: A[0], cy: A[1], r: 12, fill: 'rgba(0,0,0,0)', style: 'cursor:grab' }, svg);
      hA.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; e.preventDefault(); drag = { pt: 'A' }; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } });
      goal.textContent = 'Δίνεται η ευθεία ε και το σημείο Α. Φέρε από το Α μια κάθετη ή μια παράλληλη στην ε, και δες πώς γίνεται με γνώμονα και χάρακα.';
      if (!anim) K.say(inf, 'Μπορείς να σύρεις την ευθεία ε (μπλε τελείες) και το σημείο Α. Από ένα σημείο περνά μόνο μία κάθετη και μόνο μία παράλληλη προς μια ευθεία.');
    }
    function construct(kind) {
      if (anim) return;
      var u = segDir([L.a, L.b]), n = [-u[1], u[0]], AP = [A[0] - L.a[0], A[1] - L.a[1]], s0 = AP[0] * u[0] + AP[1] * u[1], h = AP[0] * n[0] + AP[1] * n[1];
      if (Math.abs(h) < 8) { K.say(inf, 'Το Α είναι πάνω στην ευθεία ε! Σύρε το λίγο μακριά της.', 'warn'); return; }
      var sg = h > 0 ? 1 : -1, N = [n[0] * sg, n[1] * sg], foot = [L.a[0] + u[0] * s0, L.a[1] + u[1] * s0];
      // γνώμονας: ορθογώνιο τρίγωνο με κάθετες πλευρές 170 (πάνω στην ε) και 110 (προς το Α)
      function square(base, along, up) { return [base, [base[0] + along[0] * 170, base[1] + along[1] * 170], [base[0] + up[0] * 110, base[1] + up[1] * 110]]; }
      var t0 = null, dur = 2200, start = [foot[0] - u[0] * 160, foot[1] - u[1] * 160];
      function frame(ts) {
        if (t0 == null) t0 = ts; var t = Math.min(1, (ts - t0) / dur), e = t * t * (3 - 2 * t);
        if (kind === 'perp') {
          // ο γνώμονας γλιστρά πάνω στην ε μέχρι η κάθετη πλευρά του να περάσει από το Α
          var base = at(start, foot, e);
          tool = { sq: square(base, u, N) };
          K.say(inf, 'Βήμα 1: η μία κάθετη πλευρά του γνώμονα πάνω στην ε. Βήμα 2: σύρε τον γνώμονα πάνω στην ε μέχρι η άλλη κάθετη πλευρά του να περάσει από το Α. Βήμα 3: χάραξε τη γραμμή.');
        } else {
          // χάρακας σταθερός, κάθετος στην ε· ο γνώμονας γλιστρά πάνω του από την ε ώς το Α
          var rb = [foot[0] - u[0] * 40, foot[1] - u[1] * 40], up = Math.abs(h);
          var ru = [[rb[0] - u[0] * 24 - N[0] * 40, rb[1] - u[1] * 24 - N[1] * 40], [rb[0] - N[0] * 40, rb[1] - N[1] * 40], [rb[0] + N[0] * (up + 140), rb[1] + N[1] * (up + 140)], [rb[0] - u[0] * 24 + N[0] * (up + 140), rb[1] - u[1] * 24 + N[1] * (up + 140)]];
          var base2 = [rb[0] + N[0] * up * e, rb[1] + N[1] * up * e];
          tool = { sq: square(base2, u, N), ru: ru };
          K.say(inf, 'Βήμα 1: η μεγάλη κάθετη πλευρά του γνώμονα πάνω στην ε. Βήμα 2: ο χάρακας ακουμπά στην άλλη κάθετη πλευρά και μένει ακίνητος. Βήμα 3: σύρε τον γνώμονα πάνω στον χάρακα μέχρι να φτάσει στο Α, και χάραξε.');
        }
        draw();
        if (t < 1) anim = requestAnimationFrame(frame);
        else {
          anim = null;
          built.push(kind === 'perp' ? [A, [A[0] + N[0], A[1] + N[1]], 'perp'] : [A, [A[0] + u[0], A[1] + u[1]], 'par']);
          setTimeout(function () { tool = null; draw(); K.say(inf, kind === 'perp' ? 'Η κόκκινη ευθεία είναι κάθετη στην ε: σχηματίζει μαζί της ορθή γωνία. Το τμήμα από το Α ώς την ε πάνω της είναι η απόσταση του Α από την ε: η πιο σύντομη διαδρομή.' : 'Η πράσινη ευθεία είναι παράλληλη στην ε: δεν θα τη συναντήσει ποτέ.', 'ok'); }, 700);
        }
      }
      anim = requestAnimationFrame(frame);
    }
    function newQ() {
      var keys = Object.keys(HOUSE), pairs = [];
      keys.forEach(function (a) { keys.forEach(function (b) { if (a < b) { var r = relation(HOUSE[a], HOUSE[b]); if (r) pairs.push([a, b, r]); } }); });
      var pk = pairs[rnd(pairs.length)], s = pk[0];
      q = { s: s, r: pk[2], found: [] }; draw();
    }
    function drawHunt() {
      if (!q) { newQ(); return; }
      Object.keys(HOUSE).forEach(function (k) {
        var s = HOUSE[k], isQ = k === q.s, ok = q.found.indexOf(k) >= 0;
        K.mk('line', { x1: s[0][0], y1: s[0][1], x2: s[1][0], y2: s[1][1], stroke: isQ ? '#e07a00' : ok ? '#2e7d32' : '#1f5f8b', 'stroke-width': isQ || ok ? 5 : 3, 'stroke-linecap': 'round' }, svg);
        var m = at(s[0], s[1], 0.5); K.txt(svg, m[0] + 6, m[1] - 6, k, { 'font-size': 14, 'font-style': 'italic', 'font-weight': 700, fill: isQ ? '#b35c00' : '#1f5f8b' });
        var hit = K.mk('line', { x1: s[0][0], y1: s[0][1], x2: s[1][0], y2: s[1][1], stroke: 'rgba(0,0,0,0)', 'stroke-width': 16, style: 'cursor:pointer' }, svg);
        hit.addEventListener('pointerdown', function (e) { e.preventDefault(); pick(k); });
      });
      goal.textContent = 'Βρες ένα τμήμα ' + (q.r === 'par' ? 'παράλληλο' : 'κάθετο') + ' στο τμήμα ' + q.s + ' (το πορτοκαλί). Πάτα το!';
      K.say(inf, 'Σωστές απαντήσεις: ' + score[0] + ' από ' + score[1] + '. Βοήθεια: για τις κάθετες, φαντάσου έναν γνώμονα· για τις παράλληλες, δύο γραμμές σαν τις ράγες του τρένου.');
    }
    function pick(k) {
      if (k === q.s) return;
      var r = relation(HOUSE[q.s], HOUSE[k]); score[1]++;
      if (r === q.r) { score[0]++; q.found.push(k); draw(); K.say(inf, 'Σωστά! Το ' + k + ' είναι ' + (q.r === 'par' ? 'παράλληλο' : 'κάθετο') + ' στο ' + q.s + '. Υπάρχουν κι άλλα; Ή πάτα «Νέα ερώτηση».', 'ok'); }
      else K.say(inf, 'Όχι: το ' + k + ' είναι ' + (r === 'par' ? 'παράλληλο' : r === 'perp' ? 'κάθετο' : 'ούτε παράλληλο ούτε κάθετο') + ' στο ' + q.s + '.', 'warn');
    }
    svg.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var p = K.svgPt(svg, e); p = [Math.round(p[0] / 20) * 20, Math.round(p[1] / 20) * 20];
      p = [Math.max(10, Math.min(VW - 10, p[0])), Math.max(10, Math.min(VH - 10, p[1]))];
      if (drag.pt) { A[0] = p[0]; A[1] = p[1]; built = []; } else { drag.obj[drag.k] = p; if (drag.obj === L) built = []; }
      draw();
    });
    function up() { drag = null; }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    selM.addEventListener('change', function () { tool = null; draw(); });
    draw();
  }

  /* =====================================================================
     3.2 ΤΡΙΓΩΝΑ: κοινά εργαλεία
     ===================================================================== */
  var TL = ['Α', 'Β', 'Γ'], TCOL = ['#d1495b', '#2e86ab', '#4f9a6e'];
  function mdir(p, q) { return Math.atan2(-(q[1] - p[1]), q[0] - p[0]) * 180 / Math.PI; }
  function nrm(a) { return ((a % 360) + 360) % 360; }
  function angAt(V, P1, P2) {
    var u = [P1[0] - V[0], P1[1] - V[1]], v = [P2[0] - V[0], P2[1] - V[1]];
    var c = (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1]));
    return Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI;
  }
  function triAngles(T) { return [angAt(T[0], T[1], T[2]), angAt(T[1], T[2], T[0]), angAt(T[2], T[0], T[1])]; }
  function triSides(T) { return [dist(T[1], T[2]), dist(T[2], T[0]), dist(T[0], T[1])]; } // απέναντι από Α, Β, Γ
  function ccw(T) { return K.area([[T[0][0], -T[0][1]], [T[1][0], -T[1][1]], [T[2][0], -T[2][1]]]) > 0; }
  function mpt(V, deg, r) { var a = deg * Math.PI / 180; return [V[0] + r * Math.cos(a), V[1] - r * Math.sin(a)]; }
  function wedge(V, s, span, r) {
    var pts = [V], n = Math.max(6, Math.ceil(span / 4));
    for (var i = 0; i <= n; i++) pts.push(mpt(V, s + span * i / n, r));
    return pts;
  }
  function interiorStart(T, i) {
    // αρχή της εσωτερικής γωνίας στην κορυφή i, ώστε να «ανοίγει» αριστερόστροφα
    var nx = ccw(T) ? (i + 1) % 3 : (i + 2) % 3;
    return mdir(T[i], T[nx]);
  }
  function vLabel(svg, T, i, txt, col) {
    var G = [(T[0][0] + T[1][0] + T[2][0]) / 3, (T[0][1] + T[1][1] + T[2][1]) / 3], d = [T[i][0] - G[0], T[i][1] - G[1]], L = Math.hypot(d[0], d[1]) || 1;
    K.txt(svg, T[i][0] + d[0] / L * 18, T[i][1] + d[1] / L * 18 + 6, txt, { 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 700, fill: col || '#23262b', 'pointer-events': 'none' });
  }
  function ticks(svg, p, q, n, col) {
    var m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], d = [q[0] - p[0], q[1] - p[1]], L = Math.hypot(d[0], d[1]) || 1, u = [d[0] / L, d[1] / L], w = [-u[1], u[0]];
    for (var k = 0; k < n; k++) {
      var o = (k - (n - 1) / 2) * 5, c = [m[0] + u[0] * o, m[1] + u[1] * o];
      K.mk('line', { x1: c[0] - w[0] * 7, y1: c[1] - w[1] * 7, x2: c[0] + w[0] * 7, y2: c[1] + w[1] * 7, stroke: col || '#23262b', 'stroke-width': 2, 'pointer-events': 'none' }, svg);
    }
  }
  function rightMark(svg, V, P1, P2, s, col) {
    var u = [P1[0] - V[0], P1[1] - V[1]], v = [P2[0] - V[0], P2[1] - V[1]], lu = Math.hypot(u[0], u[1]), lv = Math.hypot(v[0], v[1]);
    u = [u[0] / lu * s, u[1] / lu * s]; v = [v[0] / lv * s, v[1] / lv * s];
    K.mk('polyline', { points: K.P([[V[0] + u[0], V[1] + u[1]], [V[0] + u[0] + v[0], V[1] + u[1] + v[1]], [V[0] + v[0], V[1] + v[1]]]), fill: 'none', stroke: col || '#23262b', 'stroke-width': 1.6, 'pointer-events': 'none' }, svg);
  }
  function angArc(svg, T, i, r, col, n) {
    var a = triAngles(T)[i], s = interiorStart(T, i);
    if (Math.abs(a - 90) < 0.6) { var o = [T[(i + 1) % 3], T[(i + 2) % 3]]; rightMark(svg, T[i], o[0], o[1], 14, col); return; }
    for (var k = 0; k < (n || 1); k++) {
      var rr = r + k * 5, pts = [];
      for (var j = 0; j <= 24; j++) pts.push(mpt(T[i], s + a * j / 24, rr));
      K.mk('polyline', { points: K.P(pts), fill: 'none', stroke: col || '#23262b', 'stroke-width': 1.8, 'pointer-events': 'none' }, svg);
    }
  }
  function triHandles(svg, T, onDown, cols) {
    T.forEach(function (p, i) {
      var c = K.mk('circle', { cx: p[0], cy: p[1], r: 9, fill: cols ? cols[i] : '#23262b', stroke: '#fff', 'stroke-width': 2.5, style: 'cursor:move' }, svg);
      c.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; e.preventDefault(); onDown(i, e); });
    });
  }
  function sideType(S) {
    var eq = function (x, y) { return Math.abs(x - y) <= 0.006 * Math.max(x, y); };
    var e = [eq(S[1], S[2]), eq(S[2], S[0]), eq(S[0], S[1])], n = e.filter(Boolean).length;
    return { k: n >= 2 ? 2 : n === 1 ? 1 : 0, e: e };
  }
  function angleType(A) {
    var m = Math.max.apply(null, A);
    return Math.abs(m - 90) < 0.6 ? 1 : m > 90 ? 2 : 0;
  }
  function round180(A) {
    // στρογγυλεύει τις τρεις γωνίες ώστε να αθροίζουν ακριβώς 180 (μέθοδος μεγαλύτερου υπολοίπου)
    var r = A.map(Math.floor), rest = 180 - r[0] - r[1] - r[2], idx = [0, 1, 2].sort(function (a, b) { return (A[b] - r[b]) - (A[a] - r[a]); });
    for (var k = 0; k < rest && k < 3; k++) r[idx[k]]++;
    return r;
  }
  var SIDE_N = ['σκαληνό', 'ισοσκελές', 'ισόπλευρο'], ANG_N = ['οξυγώνιο', 'ορθογώνιο', 'αμβλυγώνιο'];
  function cm(px) { return fmt(px / CM, 1); }

  /* =====================================================================
     4. ΤΑΞΙΝΟΜΗΣΗ ΤΡΙΓΩΝΩΝ ΚΑΙ ΚΑΛΑΜΑΚΙΑ
     ===================================================================== */
  function TriClassApp(root) {
    var VW = 640, VH = 420, S3 = Math.sqrt(3) / 2;
    var b1 = K.bar(root), lab = K.el('label', null, 'Τρόπος: ', b1), selM = K.el('select', null, null, lab);
    [['free', 'Φτιάξε και ταξινόμησε'], ['straws', 'Τα καλαμάκια: πότε φτιάχνεται τρίγωνο;']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var gF = K.el('span', 'kt-group', null, b1), lG = K.el('label', null, 'Πλέγμα: ', gF), selG = K.el('select', null, null, lG);
    [['sq', 'τετραγωνισμένο'], ['iso', 'ισομετρικό (τριγωνικό)'], ['free', 'χωρίς κούμπωμα']].forEach(function (o) { K.el('option', null, o[1], selG).value = o[0]; });
    K.btn(gF, 'Τυχαίο τρίγωνο', null, function () { randomTri(); draw(); });
    var gS = K.el('span', 'kt-group', null, b1), rng = [];
    ['α', 'β', 'γ'].forEach(function (n, i) {
      var l = K.el('label', null, n + ' = ', gS), r = K.el('input', 'kt-range', null, l); r.type = 'range'; r.min = 1; r.max = 12; r.step = 0.5; r.value = [5, 7, 9][i];
      var v = K.el('b', null, '', l); r.addEventListener('input', function () { draw(); }); rng.push({ r: r, v: v });
    });
    var svg = K.board(root, VW, VH, 'Τρίγωνο με κορυφές που σύρονται· ταξινόμηση κατά πλευρές και κατά γωνίες');
    var inf = K.info(root);
    var tbl = K.el('table', 'kt-table k3-ctab', null, root), cells = [], found = {};
    (function () {
      var tr = K.el('tr', null, null, tbl); K.el('th', null, 'πλευρές \\ γωνίες', tr);
      ANG_N.forEach(function (n) { K.el('th', null, n, tr); });
      SIDE_N.forEach(function (sn, r) {
        var row = K.el('tr', null, null, tbl); K.el('th', null, sn, row); cells.push([]);
        ANG_N.forEach(function (an, c) { cells[r].push(K.el('td', null, '', row)); });
      });
    })();
    var T = [[300, 80], [120, 340], [520, 340]], drag = null;
    function mode() { return selM.value; }
    function snap(q) {
      var g = selG.value;
      if (g === 'sq') return [Math.round(q[0] / 20) * 20, Math.round(q[1] / 20) * 20];
      if (g === 'iso') { var s = 40, h = s * S3, j = Math.round((q[1] - 20) / h), i = Math.round((q[0] - (j % 2 ? s / 2 : 0)) / s); return [i * s + (j % 2 ? s / 2 : 0), 20 + j * h]; }
      return [Math.round(q[0]), Math.round(q[1])];
    }
    function randomTri() {
      for (var k = 0; k < 50; k++) {
        T = [0, 1, 2].map(function () { return snap([60 + Math.random() * 520, 50 + Math.random() * 320]); });
        if (Math.abs(K.area(T)) > 9000 && Math.min.apply(null, triAngles(T)) > 12) return;
      }
    }
    function bg() {
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      if (selG.value === 'sq') grid(svg, VW, VH, 20);
      else if (selG.value === 'iso') { var g = K.mk('g', { 'pointer-events': 'none' }, svg); for (var j = 0; 20 + j * 40 * S3 <= VH; j++) for (var x = (j % 2 ? 20 : 0); x <= VW; x += 40) K.mk('circle', { cx: x, cy: 20 + j * 40 * S3, r: 2, fill: '#b0b0b0' }, g); }
    }
    function drawFree() {
      bg();
      var A = triAngles(T), S = triSides(T), st = sideType(S), at = angleType(A), deg = Math.abs(K.area(T)) < 1;
      K.mk('polygon', { points: K.P(T), fill: deg ? 'none' : 'rgba(242,204,143,0.35)', stroke: '#23262b', 'stroke-width': 3, 'stroke-linejoin': 'round' }, svg);
      if (!deg) {
        // ίσες πλευρές με γραμμούλες, ίσες γωνίες με ίδια τόξα
        var sideTicks = [1, 1, 1];
        if (st.k === 1) { var o = st.e.indexOf(true); sideTicks = [2, 2, 2]; sideTicks[o] = 1; [0, 1, 2].forEach(function (i) { if (i !== o) ticks(svg, T[(i + 1) % 3], T[(i + 2) % 3], 1, '#b3261e'); }); }
        if (st.k === 2) [0, 1, 2].forEach(function (i) { ticks(svg, T[(i + 1) % 3], T[(i + 2) % 3], 1, '#b3261e'); });
        [0, 1, 2].forEach(function (i) {
          var nArc = st.k === 2 ? 1 : st.k === 1 ? (i === st.e.indexOf(true) ? 2 : 1) : 1;
          if (st.k === 0) nArc = 1;
          angArc(svg, T, i, 26, TCOL[i], nArc);
          var mid = interiorStart(T, i) + A[i] / 2, q = mpt(T[i], mid, A[i] < 35 ? 62 : 46);
          K.txt(svg, q[0], q[1] + 5, round180(A)[i] + '°', { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: TCOL[i], 'pointer-events': 'none' });
          var a = T[(i + 1) % 3], b = T[(i + 2) % 3], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], G = [(T[0][0] + T[1][0] + T[2][0]) / 3, (T[0][1] + T[1][1] + T[2][1]) / 3], d = [m[0] - G[0], m[1] - G[1]], L = Math.hypot(d[0], d[1]) || 1;
          K.txt(svg, m[0] + d[0] / L * 20, m[1] + d[1] / L * 20 + 5, cm(S[i]) + ' cm', { 'text-anchor': 'middle', 'font-size': 13, fill: '#1f5f8b', 'pointer-events': 'none' });
        });
      }
      triHandles(svg, T, function (i, e) { drag = i; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } }, TCOL);
      T.forEach(function (p, i) { vLabel(svg, T, i, TL[i], TCOL[i]); });
      if (deg) { K.say(inf, 'Οι τρεις κορυφές είναι πάνω στην ίδια ευθεία: δεν υπάρχει τρίγωνο!', 'warn'); paintTable(-1, -1); return; }
      var key = st.k + '-' + at, nw = !found[key]; found[key] = 1; paintTable(st.k, at);
      var n = Object.keys(found).length;
      var RA = round180(A);
      K.say(inf, 'Το τρίγωνο ΑΒΓ είναι ' + SIDE_N[st.k] + ' και ' + ANG_N[at] + '. Πλευρές: ΒΓ = ' + cm(S[0]) + ' cm, ΓΑ = ' + cm(S[1]) + ' cm, ΑΒ = ' + cm(S[2]) + ' cm. Γωνίες: ' + Math.round(A[0]) + '°, ' + Math.round(A[1]) + '°, ' + Math.round(A[2]) + '°. ' +
        (nw ? 'Νέος συνδυασμός στον πίνακα! ' : '') + 'Βρήκες ' + n + ' από τους 9 συνδυασμούς του πίνακα.' + (n >= 7 ? ' Μπορείς να βρεις και τους υπόλοιπους, ή είναι αδύνατοι; Γιατί;' : (st.k === 0 && selG.value === 'sq' && n < 3 ? ' Για ισόπλευρο τρίγωνο, δοκίμασε το ισομετρικό πλέγμα.' : '')), nw ? 'ok' : '');
    }
    function paintTable(r0, c0) {
      cells.forEach(function (row, r) { row.forEach(function (td, c) { td.textContent = found[r + '-' + c] ? '✓' : ''; td.className = (r === r0 && c === c0) ? 'k3-now' : found[r + '-' + c] ? 'k3-ok' : ''; }); });
    }
    function drawStraws() {
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      var U = 25, v = rng.map(function (o) { o.v.textContent = fmt(+o.r.value, 1) + ' cm'; return +o.r.value; }), a = v[0], b = v[1], c = v[2];
      var B = [320 - c * U / 2, 330], C = [320 + c * U / 2, 330];
      // ο χάρακας της βάσης
      for (var k = 0; k <= c * 2; k++) { var x = B[0] + k * U / 2; K.mk('line', { x1: x, y1: 342, x2: x, y2: k % 2 ? 348 : 354, stroke: '#9aa3ad' }, svg); }
      K.mk('line', { x1: B[0], y1: B[1], x2: C[0], y2: C[1], stroke: '#4f9a6e', 'stroke-width': 8, 'stroke-linecap': 'round' }, svg);
      K.txt(svg, 320, 380, 'γ = ' + fmt(c, 1) + ' cm', { 'text-anchor': 'middle', 'font-size': 14, fill: '#4f9a6e', 'font-weight': 700 });
      // τόξα «διαβήτη»
      K.mk('circle', { cx: B[0], cy: B[1], r: b * U, fill: 'none', stroke: '#2e86ab', 'stroke-dasharray': '5 5', opacity: 0.6 }, svg);
      K.mk('circle', { cx: C[0], cy: C[1], r: a * U, fill: 'none', stroke: '#d1495b', 'stroke-dasharray': '5 5', opacity: 0.6 }, svg);
      var ok = a + b > c && a + c > b && b + c > a, flat = !ok && (a + b === c || a + c === b || b + c === a), Ap;
      if (ok) {
        var x = (b * b - a * a + c * c) / (2 * c), y = Math.sqrt(Math.max(0, b * b - x * x)); Ap = [B[0] + x * U, B[1] - y * U];
        K.mk('polygon', { points: K.P([Ap, B, C]), fill: 'rgba(242,204,143,0.35)', stroke: 'none' }, svg);
        K.mk('line', { x1: B[0], y1: B[1], x2: Ap[0], y2: Ap[1], stroke: '#2e86ab', 'stroke-width': 8, 'stroke-linecap': 'round' }, svg);
        K.mk('line', { x1: C[0], y1: C[1], x2: Ap[0], y2: Ap[1], stroke: '#d1495b', 'stroke-width': 8, 'stroke-linecap': 'round' }, svg);
        K.mk('circle', { cx: Ap[0], cy: Ap[1], r: 6, fill: '#23262b' }, svg);
      } else {
        // τα δύο καλαμάκια δεν φτάνουν ή «ξαπλώνουν»: τα δείχνουμε όσο πιο κοντά γίνεται
        var tB, tC;
        if (a + b <= c) { tB = 0; tC = 180; }
        else if (b >= a + c) { tB = 0; tC = 0; } else { tB = 180; tC = 180; }
        var pB = mpt(B, tB, b * U), pC = mpt(C, tC, a * U);
        K.mk('line', { x1: B[0], y1: B[1] - 10, x2: pB[0], y2: pB[1] - 10, stroke: '#2e86ab', 'stroke-width': 8, 'stroke-linecap': 'round' }, svg);
        K.mk('line', { x1: C[0], y1: C[1] - 22, x2: pC[0], y2: pC[1] - 22, stroke: '#d1495b', 'stroke-width': 8, 'stroke-linecap': 'round' }, svg);
      }
      K.txt(svg, 20, 30, 'β = ' + fmt(b, 1) + ' cm', { 'font-size': 14, fill: '#2e86ab', 'font-weight': 700 });
      K.txt(svg, 20, 52, 'α = ' + fmt(a, 1) + ' cm', { 'font-size': 14, fill: '#d1495b', 'font-weight': 700 });
      function chk(p, q, r, np, nq, nr) { return np + ' + ' + nq + ' = ' + fmt(p + q, 1) + (p + q > r ? ' > ' : p + q === r ? ' = ' : ' < ') + nr + ' = ' + fmt(r, 1) + (p + q > r ? ' ✓' : ' ✗'); }
      var lines = [chk(a, b, c, 'α', 'β', 'γ'), chk(b, c, a, 'β', 'γ', 'α'), chk(a, c, b, 'α', 'γ', 'β')];
      lines.forEach(function (s, i) { K.txt(svg, 620, 30 + i * 22, s, { 'text-anchor': 'end', 'font-size': 13, fill: s.indexOf('✓') > 0 ? '#2f7a4a' : '#b3261e' }); });
      K.say(inf, ok ? 'Φτιάχνεται τρίγωνο! Κάθε πλευρά είναι μικρότερη από το άθροισμα των δύο άλλων.' :
        flat ? 'Τα καλαμάκια ακουμπούν, αλλά «ξαπλώνουν» πάνω στη μεγάλη πλευρά: το άθροισμα δύο πλευρών είναι ακριβώς ίσο με την τρίτη. Δεν σχηματίζεται τρίγωνο.' :
        'Δεν φτιάχνεται τρίγωνο: τα δύο μικρότερα καλαμάκια δεν φτάνουν να συναντηθούν. Το άθροισμά τους είναι μικρότερο από το μεγάλο καλαμάκι.', ok ? 'ok' : 'warn');
    }
    function draw() {
      K.clear(svg);
      var m = mode(); gF.style.display = m === 'free' ? '' : 'none'; gS.style.display = m === 'straws' ? '' : 'none'; tbl.style.display = m === 'free' ? '' : 'none';
      if (m === 'free') drawFree(); else drawStraws();
    }
    svg.addEventListener('pointermove', function (e) {
      if (drag == null) return;
      var q = snap(K.svgPt(svg, e)); T[drag] = [Math.max(10, Math.min(VW - 10, q[0])), Math.max(10, Math.min(VH - 10, q[1]))]; draw();
    });
    function up() { drag = null; }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    selM.addEventListener('change', draw);
    selG.addEventListener('change', function () { T = T.map(snap); draw(); });
    var ex = K.bar(root); K.exportBar(ex, function () { return svg; }, 'trigono', 'Τρίγωνο');
    draw();
  }

  /* =====================================================================
     5. ΥΨΗ, ΔΙΑΜΕΣΟΙ, ΔΙΧΟΤΟΜΟΙ
     ===================================================================== */
  function lineX(p1, p2, p3, p4) {
    var d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
    if (Math.abs(d) < 1e-9) return null;
    var a = p1[0] * p2[1] - p1[1] * p2[0], b = p3[0] * p4[1] - p3[1] * p4[0];
    return [(a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d];
  }
  function foot(P, A, B) { var d = [B[0] - A[0], B[1] - A[1]], t = ((P[0] - A[0]) * d[0] + (P[1] - A[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]); return { p: [A[0] + t * d[0], A[1] + t * d[1]], t: t }; }
  function CevApp(root) {
    var VW = 640, VH = 440;
    var b1 = K.bar(root), chk = {};
    [['h', 'Ύψη', '#d1495b'], ['m', 'Διάμεσοι', '#2e86ab'], ['b', 'Διχοτόμοι', '#4f9a6e']].forEach(function (o) {
      var l = K.el('label', 'kt-chk', null, b1), c = K.el('input', null, null, l); c.type = 'checkbox'; c.checked = o[0] === 'h';
      var sw = K.el('span', 'kt-swatch', null, l); sw.style.background = o[2]; l.appendChild(document.createTextNode(' ' + o[1]));
      c.addEventListener('change', draw); chk[o[0]] = c;
    });
    var lab = K.el('label', null, 'Από την κορυφή: ', b1), selV = K.el('select', null, null, lab);
    [['all', 'όλες'], ['0', 'Α'], ['1', 'Β'], ['2', 'Γ']].forEach(function (o) { K.el('option', null, o[1], selV).value = o[0]; });
    selV.addEventListener('change', draw);
    var b2 = K.bar(root), lc = K.el('label', 'kt-chk', null, b2), cC = K.el('input', null, null, lc); cC.type = 'checkbox'; lc.appendChild(document.createTextNode(' Εγγεγραμμένος κύκλος')); cC.addEventListener('change', draw);
    K.el('span', null, ' Έτοιμα τρίγωνα: ', b2);
    [['οξυγώνιο', [[300, 70], [130, 360], [520, 360]]], ['ορθογώνιο', [[160, 100], [160, 360], [520, 360]]], ['αμβλυγώνιο', [[180, 230], [80, 380], [560, 380]]], ['ισοσκελές', [[320, 60], [180, 370], [460, 370]]], ['ισόπλευρο', [[320, 70], [150, 364.45], [490, 364.45]]]].forEach(function (o) {
      K.btn(b2, o[0], null, function () { T = o[1].map(function (p) { return p.slice(); }); draw(); });
    });
    var svg = K.board(root, VW, VH, 'Τρίγωνο με ύψη, διαμέσους και διχοτόμους· οι κορυφές σύρονται');
    var inf = K.info(root);
    var T = [[300, 70], [130, 360], [520, 360]], drag = null;
    function on(i) { return selV.value === 'all' || +selV.value === i; }
    function seg(p, q, col, w, dash, g) { return K.mk('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: col, 'stroke-width': w || 2.5, 'stroke-dasharray': dash || null, 'stroke-linecap': 'round', 'pointer-events': 'none' }, g || svg); }
    function dot(p, col, lbl) { K.mk('circle', { cx: p[0], cy: p[1], r: 6, fill: col, stroke: '#fff', 'stroke-width': 2, 'pointer-events': 'none' }, svg); if (lbl) K.txt(svg, p[0] + 9, p[1] - 9, lbl, { 'font-size': 15, 'font-weight': 700, fill: col, 'pointer-events': 'none' }); }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      grid(svg, VW, VH, 20);
      var deg = Math.abs(K.area(T)) < 200;
      K.mk('polygon', { points: K.P(T), fill: 'rgba(242,204,143,0.3)', stroke: '#23262b', 'stroke-width': 3, 'stroke-linejoin': 'round' }, svg);
      var S = triSides(T), A = triAngles(T), msgs = [], all = selV.value === 'all';
      if (!deg) {
        var Gc = [(T[0][0] + T[1][0] + T[2][0]) / 3, (T[0][1] + T[1][1] + T[2][1]) / 3];
        var per = S[0] + S[1] + S[2], I = [(S[0] * T[0][0] + S[1] * T[1][0] + S[2] * T[2][0]) / per, (S[0] * T[0][1] + S[1] * T[1][1] + S[2] * T[2][1]) / per];
        var H = lineX(T[0], foot(T[0], T[1], T[2]).p, T[1], foot(T[1], T[2], T[0]).p);
        if (cC.checked) {
          var r = 2 * Math.abs(K.area(T)) / per;
          K.mk('circle', { cx: I[0], cy: I[1], r: r, fill: 'rgba(79,154,110,0.08)', stroke: '#4f9a6e', 'stroke-width': 2, 'pointer-events': 'none' }, svg);
          [0, 1, 2].forEach(function (i) { var f = foot(I, T[(i + 1) % 3], T[(i + 2) % 3]).p; seg(I, f, '#4f9a6e', 1.2, '3 4'); K.mk('circle', { cx: f[0], cy: f[1], r: 3.5, fill: '#4f9a6e' }, svg); });
        }
        [0, 1, 2].forEach(function (i) {
          if (!on(i)) return;
          var P1 = T[(i + 1) % 3], P2 = T[(i + 2) % 3];
          if (chk.h.checked) {
            var f = foot(T[i], P1, P2);
            if (f.t < 0 || f.t > 1) { seg(f.t < 0 ? P1 : P2, f.p, '#d1495b', 1.6, '6 5'); }
            if (all && H && Math.abs(A.reduce(function (s, x) { return Math.max(s, x); }, 0) - 90) > 0.6 && (dist(H, T[i]) > dist(f.p, T[i]) || ((H[0] - T[i][0]) * (f.p[0] - T[i][0]) + (H[1] - T[i][1]) * (f.p[1] - T[i][1]) < 0))) seg(dist(H, T[i]) > dist(f.p, T[i]) ? f.p : T[i], H, '#d1495b', 1.4, '2 5');
            seg(T[i], f.p, '#d1495b', 2.6);
            if (dist(f.p, P1) > 3 && dist(f.p, P2) > 3) rightMark(svg, f.p, T[i], dist(f.p, P1) > dist(f.p, P2) ? P1 : P2, 11, '#d1495b');
          }
          if (chk.m.checked) {
            var M = [(P1[0] + P2[0]) / 2, (P1[1] + P2[1]) / 2];
            seg(T[i], M, '#2e86ab', 2.6); ticks(svg, P1, M, i + 1, '#2e86ab'); ticks(svg, M, P2, i + 1, '#2e86ab');
            K.mk('circle', { cx: M[0], cy: M[1], r: 4, fill: '#2e86ab', 'pointer-events': 'none' }, svg);
          }
          if (chk.b.checked) {
            var a1 = dist(T[i], P1), a2 = dist(T[i], P2), D = [(P1[0] * a2 + P2[0] * a1) / (a1 + a2), (P1[1] * a2 + P2[1] * a1) / (a1 + a2)];
            seg(T[i], D, '#4f9a6e', 2.6);
            var s0 = interiorStart(T, i), h = A[i] / 2;
            [0, 1].forEach(function (k) { var pts = []; for (var j = 0; j <= 12; j++) pts.push(mpt(T[i], s0 + h * k + h * j / 12, 30 + k * 0)); K.mk('polyline', { points: K.P(pts), fill: 'none', stroke: '#4f9a6e', 'stroke-width': 1.8, 'pointer-events': 'none' }, svg); var c = mpt(T[i], s0 + h * k + h / 2, 30); var c2 = mpt(T[i], s0 + h * k + h / 2, 36); seg(c, c2, '#4f9a6e', 1.6); });
          }
        });
        if (all) {
          if (chk.h.checked && H) { if (H[0] > -200 && H[0] < VW + 200 && H[1] > -200 && H[1] < VH + 200) dot(H, '#d1495b', 'Η'); msgs.push(Math.abs(Math.max.apply(null, A) - 90) < 0.6 ? 'Στο ορθογώνιο τρίγωνο, τα ύψη συναντιούνται στην κορυφή της ορθής γωνίας!' : Math.max.apply(null, A) > 90 ? 'Στο αμβλυγώνιο τρίγωνο, δύο ύψη πέφτουν έξω από το τρίγωνο, στις προεκτάσεις των πλευρών (διακεκομμένες), και οι ευθείες τους συναντιούνται έξω, στο Η.' : 'Τα τρία ύψη περνούν από το ίδιο σημείο Η (ορθόκεντρο), μέσα στο τρίγωνο.'); }
          if (chk.m.checked) { dot(Gc, '#2e86ab', 'Κ'); var M0 = [(T[1][0] + T[2][0]) / 2, (T[1][1] + T[2][1]) / 2]; msgs.push('Οι τρεις διάμεσοι περνούν από το ίδιο σημείο Κ (βαρύκεντρο). Στη διάμεσο από το Α: ΑΚ = ' + cm(dist(T[0], Gc)) + ' cm και ΚΜ = ' + cm(dist(Gc, M0)) + ' cm. Τι σχέση έχουν;'); }
          if (chk.b.checked) { dot(I, '#4f9a6e', 'Ι'); msgs.push('Οι τρεις διχοτόμοι περνούν από το ίδιο σημείο Ι (έκκεντρο), που είναι πάντα μέσα στο τρίγωνο.' + (cC.checked ? ' Είναι το κέντρο του κύκλου που αγγίζει και τις τρεις πλευρές!' : '')); }
        }
        // ισοσκελές: ύψος, διάμεσος, διχοτόμος από την κορυφή συμπίπτουν
        [0, 1, 2].forEach(function (i) { var P1 = T[(i + 1) % 3], P2 = T[(i + 2) % 3]; if (Math.abs(dist(T[i], P1) - dist(T[i], P2)) < 0.006 * dist(T[i], P1) && on(i)) msgs.push('Από την κορυφή ' + TL[i] + ' (ίσες πλευρές ' + TL[i] + TL[(i + 1) % 3] + ' = ' + TL[i] + TL[(i + 2) % 3] + ') το ύψος, η διάμεσος και η διχοτόμος είναι το ίδιο τμήμα!'); });
      }
      triHandles(svg, T, function (i, e) { drag = i; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } });
      T.forEach(function (p, i) { vLabel(svg, T, i, TL[i]); });
      if (deg) K.say(inf, 'Οι κορυφές είναι σχεδόν στην ίδια ευθεία. Άνοιξε λίγο το τρίγωνο.', 'warn');
      else K.say(inf, msgs.length ? msgs.join(' ') : 'Διάλεξε τι θέλεις να δεις (ύψη, διαμέσους, διχοτόμους) και σύρε τις κορυφές. Τι μένει σταθερό;');
    }
    svg.addEventListener('pointermove', function (e) {
      if (drag == null) return;
      var q = K.svgPt(svg, e); T[drag] = [Math.max(10, Math.min(VW - 10, Math.round(q[0] / 10) * 10)), Math.max(10, Math.min(VH - 10, Math.round(q[1] / 10) * 10))]; draw();
    });
    function up() { drag = null; }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    var ex = K.bar(root); K.exportBar(ex, function () { return svg; }, 'ypsi_diamesoi', 'Ύψη, διάμεσοι, διχοτόμοι');
    draw();
  }

  /* =====================================================================
     6. ΤΟ ΑΘΡΟΙΣΜΑ ΤΩΝ ΓΩΝΙΩΝ ΜΕ ΠΕΙΡΑΜΑ
     ===================================================================== */
  function SumApp(root) {
    var VW = 640, VH = 420;
    var b1 = K.bar(root), lab = K.el('label', null, 'Πείραμα: ', b1), selM = K.el('select', null, null, lab);
    [['tear', 'Κόβω τις τρεις γωνίες και τις ενώνω'], ['ext', 'Η εξωτερική γωνία']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var bGo = K.btn(b1, 'Κόψε και ένωσε ▶', null, function () { play(); });
    K.btn(b1, 'Επαναφορά', null, function () { t = 0; draw(); });
    K.btn(b1, 'Τυχαίο τρίγωνο', null, function () { randomTri(); t = 0; draw(); });
    var bRec = K.btn(b1, 'Κατέγραψε στον πίνακα', null, function () { record(); });
    var svg = K.board(root, VW, VH, 'Πείραμα: οι τρεις γωνίες ενός τριγώνου κόβονται και ενώνονται');
    var inf = K.info(root);
    var tbl = K.el('table', 'kt-table', null, root);
    var rows = [];
    var T = [[280, 110], [120, 330], [520, 330]], t = 0, drag = null, raf = null;
    function mode() { return selM.value; }
    function randomTri() {
      for (var k = 0; k < 60; k++) {
        var top = [160 + Math.random() * 320, 70 + Math.random() * 120], B = [60 + Math.random() * 180, 290 + Math.random() * 60], C = [400 + Math.random() * 180, 290 + Math.random() * 60];
        T = [top, B, C].map(function (p) { return [Math.round(p[0]), Math.round(p[1])]; });
        if (Math.min.apply(null, triAngles(T)) > 18) return;
      }
    }
    function order() {
      // Χ = η πιο ψηλή κορυφή, Υ και Ζ οι άλλες δύο, με Χ, Υ, Ζ αριστερόστροφα
      var ix = [0, 1, 2].sort(function (a, b) { return T[a][1] - T[b][1]; }), X = ix[0], Y = ix[1], Z = ix[2];
      if (!ccw([T[X], T[Y], T[Z]])) { var s = Y; Y = Z; Z = s; }
      return [X, Y, Z];
    }
    function play() {
      if (raf) cancelAnimationFrame(raf);
      var t0 = null; t = 0;
      function step(ts) { if (t0 == null) t0 = ts; t = Math.min(1, (ts - t0) / 1800); draw(); if (t < 1) raf = requestAnimationFrame(step); else raf = null; }
      raf = requestAnimationFrame(step);
    }
    function ease(x) { return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
    function record() {
      var A = round180(triAngles(T));
      rows.push(A); if (rows.length > 8) rows.shift(); paintTable();
    }
    function paintTable() {
      K.clear(tbl);
      if (!rows.length) { tbl.style.display = 'none'; return; } tbl.style.display = '';
      var h = K.el('tr', null, null, tbl); ['Δοκιμή', 'Â', 'Β̂', 'Γ̂', 'Άθροισμα'].forEach(function (s) { K.el('th', null, s, h); });
      rows.forEach(function (r, i) { var tr = K.el('tr', null, null, tbl); [i + 1, r[0] + '°', r[1] + '°', r[2] + '°', (r[0] + r[1] + r[2]) + '°'].forEach(function (s) { K.el('td', null, String(s), tr); }); });
    }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      grid(svg, VW, VH, 20);
      var A = triAngles(T), S = triSides(T), o = order(), X = o[0], Y = o[1], Z = o[2], e = ease(t), m = mode();
      var r = Math.max(26, Math.min(60, 0.32 * Math.min(S[0], S[1], S[2])));
      var phi = mdir(T[Y], T[Z]);
      K.mk('polygon', { points: K.P(T), fill: t > 0 ? '#f5f2ec' : 'rgba(242,204,143,0.3)', stroke: '#23262b', 'stroke-width': 3, 'stroke-linejoin': 'round' }, svg);
      var tgt = {};
      if (m === 'tear') {
        // ευθεία από το Χ παράλληλη στην ΥΖ
        if (t > 0) { var L1 = mpt(T[X], phi, 900), L2 = mpt(T[X], phi + 180, 900); K.mk('line', { x1: L1[0], y1: L1[1], x2: L2[0], y2: L2[1], stroke: '#8a6524', 'stroke-width': 1.6, 'stroke-dasharray': '8 6', opacity: e }, svg); }
        tgt[Y] = { p: T[X], s: phi + 180 }; tgt[X] = { p: T[X], s: interiorStart(T, X) }; tgt[Z] = { p: T[X], s: phi + 180 + A[Y] + A[X] };
      } else {
        var Ex = mpt(T[Z], phi, 200); K.mk('line', { x1: T[Z][0], y1: T[Z][1], x2: Ex[0], y2: Ex[1], stroke: '#23262b', 'stroke-width': 2.2, 'stroke-dasharray': '7 5' }, svg);
        var ea = 180 - A[Z], pts = []; for (var j = 0; j <= 30; j++) pts.push(mpt(T[Z], phi + ea * j / 30, r + 14));
        K.mk('polyline', { points: K.P(pts), fill: 'none', stroke: '#8a6524', 'stroke-width': 2 }, svg);
        var lp = mpt(T[Z], phi + ea / 2, r + 52); K.txt(svg, lp[0], lp[1] + 5, 'εξωτερική ' + (180 - round180(A)[Z]) + '°', { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: '#8a6524' });
        tgt[Y] = { p: T[Z], s: phi }; tgt[X] = { p: T[Z], s: phi + A[Y] }; tgt[Z] = { p: T[Z], s: interiorStart(T, Z) };
      }
      [0, 1, 2].forEach(function (i) {
        if (m === 'ext' && i === Z) { angArc(svg, T, i, 24, TCOL[i]); return; }
        var s0 = interiorStart(T, i), d = nrm(tgt[i].s - s0); if (d > 180) d -= 360;
        var p = [T[i][0] + (tgt[i].p[0] - T[i][0]) * e, T[i][1] + (tgt[i].p[1] - T[i][1]) * e], s = s0 + d * e;
        if (t > 0) K.mk('polygon', { points: K.P(wedge(T[i], s0, A[i], r)), fill: 'none', stroke: TCOL[i], 'stroke-width': 1, 'stroke-dasharray': '3 3' }, svg);
        K.mk('polygon', { points: K.P(wedge(p, s, A[i], r)), fill: TCOL[i], 'fill-opacity': 0.55, stroke: TCOL[i], 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, svg);
        var q = mpt(p, s + A[i] / 2, r * 0.62);
        K.txt(svg, q[0], q[1] + 4, round180(A)[i] + '°', { 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: '#23262b', 'pointer-events': 'none' });
      });
      if (t === 0) triHandles(svg, T, function (i, ev) { drag = i; try { svg.setPointerCapture(ev.pointerId); } catch (x) { /* */ } }, TCOL);
      T.forEach(function (p, i) { vLabel(svg, T, i, TL[i], TCOL[i]); });
      var a = round180(A), sum = 180;
      if (m === 'tear') K.say(inf, t === 0 ? 'Σύρε τις κορυφές για να φτιάξεις όποιο τρίγωνο θέλεις και πάτα «Κόψε και ένωσε». Γωνίες: ' + a.join('° + ') + '° = ' + sum + '°.' :
        t < 1 ? 'Οι γωνίες ' + TL[Y] + ' και ' + TL[Z] + ' ταξιδεύουν στην κορυφή ' + TL[X] + '…' :
        'Οι τρεις γωνίες, η μία δίπλα στην άλλη, σχηματίζουν ευθεία γωνία: ' + a.join('° + ') + '° = 180°. Δοκίμασε κι άλλο τρίγωνο: συμβαίνει πάντα;', t === 1 ? 'ok' : '');
      else K.say(inf, t === 0 ? 'Η εξωτερική γωνία στην κορυφή ' + TL[Z] + ' σχηματίζεται από την προέκταση της πλευράς ' + TL[Y] + TL[Z] + '. Πάτα «Κόψε και ένωσε» για να δεις ποιες γωνίες «χωράνε» μέσα της.' :
        t < 1 ? 'Οι γωνίες ' + TL[X] + ' και ' + TL[Y] + ' ταξιδεύουν στην εξωτερική γωνία…' :
        'Η εξωτερική γωνία (' + (a[X] + a[Y]) + '°) είναι ίση με το άθροισμα των δύο απέναντι εσωτερικών γωνιών: ' + a[X] + '° + ' + a[Y] + '°.', t === 1 ? 'ok' : '');
      bGo.disabled = !!raf;
    }
    svg.addEventListener('pointermove', function (e) {
      if (drag == null) return;
      var q = K.svgPt(svg, e); T[drag] = [Math.max(10, Math.min(VW - 10, Math.round(q[0]))), Math.max(10, Math.min(VH - 10, Math.round(q[1])))]; draw();
    });
    function up() { drag = null; }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    selM.addEventListener('change', function () { t = 0; bRec.style.display = mode() === 'tear' ? '' : 'none'; draw(); });
    paintTable(); draw();
  }

  /* =====================================================================
     3.3 ΤΕΤΡΑΠΛΕΥΡΑ: κοινά εργαλεία
     ===================================================================== */
  var QL = ['Α', 'Β', 'Γ', 'Δ'], QCOL = ['#d1495b', '#2e86ab', '#4f9a6e', '#8a6524'];
  function roundTo(A, tot) {
    var r = A.map(Math.floor), rest = tot - r.reduce(function (s, x) { return s + x; }, 0), idx = A.map(function (x, i) { return i; }).sort(function (a, b) { return (A[b] - r[b]) - (A[a] - r[a]); });
    for (var k = 0; k < rest && k < A.length; k++) r[idx[k]]++;
    return r;
  }
  function segX(p1, p2, p3, p4) {
    function cr(a, b, c) { return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); }
    var d1 = cr(p3, p4, p1), d2 = cr(p3, p4, p2), d3 = cr(p1, p2, p3), d4 = cr(p1, p2, p4);
    return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0));
  }
  var QTYPES = {
    square: 'τετράγωνο', rect: 'ορθογώνιο', rhombus: 'ρόμβος', para: 'παραλληλόγραμμο', isotrap: 'ισοσκελές τραπέζιο', righttrap: 'ορθογώνιο τραπέζιο', trap: 'τραπέζιο',
    kite: 'δελτοειδές (χαρταετός)', concave: 'μη κυρτό τετράπλευρο', dart: 'μη κυρτό δελτοειδές (σαν βέλος)', any: 'τυχαίο τετράπλευρο', crossed: 'δεν είναι τετράπλευρο', flat: 'δεν είναι τετράπλευρο'
  };
  function quadProps(Q) {
    var r = { Q: Q }, n = function (i) { return Q[(i + 4) % 4]; };
    r.crossed = segX(Q[0], Q[1], Q[2], Q[3]) || segX(Q[1], Q[2], Q[3], Q[0]);
    r.sides = [0, 1, 2, 3].map(function (i) { return dist(n(i), n(i + 1)); }); // ΑΒ, ΒΓ, ΓΔ, ΔΑ
    var M = Q.map(function (p) { return [p[0], -p[1]]; }), ar = K.area(M);
    r.flat = Math.abs(ar) < 300 || Math.min.apply(null, r.sides) < 1;
    r.ccw = ar > 0;
    r.start = []; r.angles = [];
    [0, 1, 2, 3].forEach(function (i) {
      var dn = mdir(Q[i], n(i + 1)), dp = mdir(Q[i], n(i - 1));
      var s = r.ccw ? dn : dp, e = r.ccw ? dp : dn;
      r.start.push(s); r.angles.push(nrm(e - s));
    });
    r.convex = !r.crossed && r.angles.every(function (a) { return a < 179.5; });
    var eq = function (x, y) { return Math.abs(x - y) <= 0.006 * Math.max(x, y); };
    var par = function (i, j) { var u = [n(i + 1)[0] - n(i)[0], n(i + 1)[1] - n(i)[1]], v = [n(j + 1)[0] - n(j)[0], n(j + 1)[1] - n(j)[1]]; return Math.abs(u[0] * v[1] - u[1] * v[0]) / (Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1])) < 0.0105; };
    r.eq = eq;
    r.par = [par(0, 2), par(1, 3)];
    r.nPar = (r.par[0] ? 1 : 0) + (r.par[1] ? 1 : 0);
    var S = r.sides, A = r.angles;
    r.eqOpp = eq(S[0], S[2]) && eq(S[1], S[3]);
    r.allEq = eq(S[0], S[1]) && eq(S[1], S[2]) && eq(S[2], S[3]);
    r.oppAng = Math.abs(A[0] - A[2]) < 0.8 && Math.abs(A[1] - A[3]) < 0.8;
    r.right = A.map(function (a) { return Math.abs(a - 90) < 0.6; });
    r.allRight = r.right.every(Boolean);
    r.kite = (eq(S[0], S[1]) && eq(S[2], S[3])) || (eq(S[1], S[2]) && eq(S[3], S[0]));
    r.d = [dist(Q[0], Q[2]), dist(Q[1], Q[3])];
    r.dEq = eq(r.d[0], r.d[1]);
    var u = [Q[2][0] - Q[0][0], Q[2][1] - Q[0][1]], v = [Q[3][0] - Q[1][0], Q[3][1] - Q[1][1]];
    r.dPerp = Math.abs(u[0] * v[0] + u[1] * v[1]) / (r.d[0] * r.d[1]) < 0.0105;
    r.O = lineX(Q[0], Q[2], Q[1], Q[3]);
    r.dMeet = !!r.O && r.convex;
    if (r.O) {
      var t1 = ((r.O[0] - Q[0][0]) * u[0] + (r.O[1] - Q[0][1]) * u[1]) / (r.d[0] * r.d[0]), t2 = ((r.O[0] - Q[1][0]) * v[0] + (r.O[1] - Q[1][1]) * v[1]) / (r.d[1] * r.d[1]);
      r.t = [t1, t2];
      r.bis = [Math.abs(t1 - 0.5) < 0.006, Math.abs(t2 - 0.5) < 0.006];
    } else { r.t = [NaN, NaN]; r.bis = [false, false]; }
    r.dBis = r.dMeet && r.bis[0] && r.bis[1];
    if (r.flat) r.type = 'flat';
    else if (r.crossed) r.type = 'crossed';
    else if (!r.convex) r.type = r.kite ? 'dart' : 'concave';
    else if (r.nPar === 2) r.type = r.allEq && r.allRight ? 'square' : r.allRight ? 'rect' : r.allEq ? 'rhombus' : 'para';
    else if (r.nPar === 1) {
      var legs = r.par[0] ? [S[1], S[3]] : [S[0], S[2]];
      r.type = eq(legs[0], legs[1]) ? 'isotrap' : r.right.some(Boolean) ? 'righttrap' : 'trap';
    } else r.type = r.kite ? 'kite' : 'any';
    r.name = QTYPES[r.type];
    return r;
  }
  function parMark(svg, p, q, k, dirRef, col) {
    var m = [p[0] + (q[0] - p[0]) * 0.32, p[1] + (q[1] - p[1]) * 0.32], d = dirRef || [q[0] - p[0], q[1] - p[1]], L = Math.hypot(d[0], d[1]), u = [d[0] / L, d[1] / L], w = [-u[1], u[0]];
    for (var j = 0; j < k; j++) {
      var c = [m[0] + u[0] * (j * 7 - (k - 1) * 3.5 + 4), m[1] + u[1] * (j * 7 - (k - 1) * 3.5 + 4)];
      K.mk('polyline', { points: K.P([[c[0] - u[0] * 7 + w[0] * 6, c[1] - u[1] * 7 + w[1] * 6], c, [c[0] - u[0] * 7 - w[0] * 6, c[1] - u[1] * 7 - w[1] * 6]]), fill: 'none', stroke: col || '#1f5f8b', 'stroke-width': 2.2, 'pointer-events': 'none' }, svg);
    }
  }
  function drawQuad(svg, r, opt) {
    opt = opt || {};
    var Q = r.Q, n = function (i) { return Q[(i + 4) % 4]; };
    K.mk('polygon', { points: K.P(Q), fill: r.crossed ? 'rgba(209,73,91,0.12)' : 'rgba(242,204,143,0.35)', stroke: '#23262b', 'stroke-width': 3, 'stroke-linejoin': 'round' }, svg);
    if (r.flat || r.crossed) return;
    // ίσες πλευρές
    var groups = [], used = [false, false, false, false];
    for (var i = 0; i < 4; i++) { if (used[i]) continue; var g = [i]; used[i] = true; for (var j = i + 1; j < 4; j++) if (!used[j] && r.eq(r.sides[i], r.sides[j])) { g.push(j); used[j] = true; } if (g.length > 1) groups.push(g); }
    groups.forEach(function (g, gi) { g.forEach(function (i) { ticks(svg, n(i), n(i + 1), gi + 1, '#b3261e'); }); });
    // παράλληλες πλευρές
    var pk = 1;
    [0, 1].forEach(function (i) { if (r.par[i]) { var ref = [n(i + 1)[0] - n(i)[0], n(i + 1)[1] - n(i)[1]], ref2 = [n(i + 2)[0] - n(i + 3)[0], n(i + 2)[1] - n(i + 3)[1]]; parMark(svg, n(i), n(i + 1), pk, ref); parMark(svg, n(i + 3), n(i + 2), pk, ref2); pk++; } });
    // γωνίες
    var RA = roundTo(r.angles, 360);
    [0, 1, 2, 3].forEach(function (i) {
      if (r.right[i]) { rightMark(svg, Q[i], n(i + 1), n(i - 1), 14, QCOL[i]); }
      else { var pts = []; for (var k = 0; k <= 30; k++) pts.push(mpt(Q[i], r.start[i] + r.angles[i] * k / 30, 24)); K.mk('polyline', { points: K.P(pts), fill: 'none', stroke: QCOL[i], 'stroke-width': 1.8, 'pointer-events': 'none' }, svg); }
      if (opt.angles !== false) { var q = mpt(Q[i], r.start[i] + r.angles[i] / 2, r.angles[i] < 40 ? 60 : 44); K.txt(svg, q[0], q[1] + 5, RA[i] + '°', { 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: QCOL[i], 'pointer-events': 'none' }); }
    });
    if (opt.diag) {
      K.mk('line', { x1: Q[0][0], y1: Q[0][1], x2: Q[2][0], y2: Q[2][1], stroke: '#6a4c93', 'stroke-width': 2, 'stroke-dasharray': '7 5', 'pointer-events': 'none' }, svg);
      K.mk('line', { x1: Q[1][0], y1: Q[1][1], x2: Q[3][0], y2: Q[3][1], stroke: '#6a4c93', 'stroke-width': 2, 'stroke-dasharray': '7 5', 'pointer-events': 'none' }, svg);
      if (r.dMeet) {
        K.mk('circle', { cx: r.O[0], cy: r.O[1], r: 4.5, fill: '#6a4c93', 'pointer-events': 'none' }, svg);
        K.txt(svg, r.O[0] + 8, r.O[1] - 8, 'Ο', { 'font-size': 14, 'font-weight': 700, fill: '#6a4c93', 'pointer-events': 'none' });
        if (r.dPerp) rightMark(svg, r.O, Q[1], Q[2], 11, '#6a4c93');
        [0, 1].forEach(function (k) { if (r.bis[k]) { var a = Q[k], b = Q[k + 2], f = function (p) { return [p[0] + (r.O[0] - p[0]) * 0.5, p[1] + (r.O[1] - p[1]) * 0.5]; }; ticks(svg, f(a), r.O, k + 1, '#6a4c93'); ticks(svg, r.O, f(b), k + 1, '#6a4c93'); } });
      }
    }
    // ετικέτες κορυφών προς τα έξω
    [0, 1, 2, 3].forEach(function (i) { var q = mpt(Q[i], r.start[i] + r.angles[i] / 2 + 180, 20); K.txt(svg, q[0], q[1] + 6, QL[i], { 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 700, fill: QCOL[i], 'pointer-events': 'none' }); });
  }
  function propList(ul, r) {
    K.clear(ul);
    if (r.flat || r.crossed) return;
    var A = roundTo(r.angles, 360);
    var rows = [
      ['Πλευρές', [[r.nPar === 2, 'Και τα δύο ζεύγη απέναντι πλευρών είναι παράλληλα'], [r.nPar === 1, 'Ένα μόνο ζεύγος απέναντι πλευρών είναι παράλληλο'], [r.eqOpp, 'Οι απέναντι πλευρές είναι ίσες'], [r.allEq, 'Όλες οι πλευρές είναι ίσες']]],
      ['Γωνίες', [[r.oppAng, 'Οι απέναντι γωνίες είναι ίσες'], [r.allRight, 'Όλες οι γωνίες είναι ορθές'], [true, 'Άθροισμα: ' + A.join('° + ') + '° = 360°']]],
      ['Διαγώνιοι', [[r.dEq, 'Είναι ίσες (ΑΓ = ' + cm(r.d[0]) + ' cm, ΒΔ = ' + cm(r.d[1]) + ' cm)'], [r.dPerp, 'Είναι κάθετες'], [r.dBis, 'Διχοτομούνται (τέμνονται στο μέσο τους)'], [r.dMeet && !r.dBis && (r.bis[0] || r.bis[1]), 'Η μία διχοτομεί την άλλη']]]
    ];
    rows.forEach(function (g) {
      var li = K.el('li', 'k3-pg', null, ul); K.el('b', null, g[0] + ': ', li);
      g[1].forEach(function (p) { if (p[1].indexOf('Άθροισμα') === 0 || p[0] || p[1].indexOf('μία διχοτομεί') < 0) { var s = K.el('span', p[0] ? 'k3-yes' : 'k3-no', (p[0] ? '✓ ' : '✗ ') + p[1], li); } });
    });
  }

  /* =====================================================================
     7. ΤΟ ΕΡΓΑΣΤΗΡΙΟ ΤΩΝ ΤΕΤΡΑΠΛΕΥΡΩΝ
     ===================================================================== */
  var QPRESET = [
    ['τετράγωνο', [[220, 100], [420, 100], [420, 300], [220, 300]]],
    ['ορθογώνιο', [[140, 120], [500, 120], [500, 300], [140, 300]]],
    ['ρόμβος', [[320, 60], [420, 200], [320, 340], [220, 200]]],
    ['παραλληλόγραμμο', [[200, 100], [520, 100], [440, 300], [120, 300]]],
    ['τραπέζιο', [[220, 100], [400, 100], [540, 300], [120, 300]]],
    ['ισοσκελές τραπέζιο', [[240, 100], [400, 100], [500, 300], [140, 300]]],
    ['δελτοειδές', [[320, 60], [440, 160], [320, 340], [200, 160]]],
    ['τυχαίο', [[140, 90], [460, 70], [540, 330], [120, 300]]]
  ];
  var QCHAL = [
    ['Φτιάξε ένα τραπέζιο που δεν είναι ισοσκελές.', function (r) { return r.type === 'trap' || r.type === 'righttrap'; }],
    ['Φτιάξε ένα ορθογώνιο τραπέζιο.', function (r) { return r.type === 'righttrap'; }],
    ['Φτιάξε ένα παραλληλόγραμμο που δεν είναι ούτε ορθογώνιο ούτε ρόμβος.', function (r) { return r.type === 'para'; }],
    ['Φτιάξε έναν ρόμβο που δεν είναι τετράγωνο.', function (r) { return r.type === 'rhombus'; }],
    ['Φτιάξε τετράπλευρο με κάθετες διαγωνίους που ΔΕΝ είναι ρόμβος.', function (r) { return r.convex && r.dPerp && r.type !== 'rhombus' && r.type !== 'square'; }],
    ['Φτιάξε τετράπλευρο με ίσες διαγωνίους που ΔΕΝ είναι ορθογώνιο.', function (r) { return r.convex && r.dEq && r.type !== 'rect' && r.type !== 'square'; }],
    ['Φτιάξε τετράπλευρο με ίσες και κάθετες διαγωνίους που ΔΕΝ είναι τετράγωνο.', function (r) { return r.convex && r.dEq && r.dPerp && r.type !== 'square'; }],
    ['Φτιάξε ένα δελτοειδές (χαρταετό).', function (r) { return r.type === 'kite'; }],
    ['Φτιάξε ένα μη κυρτό τετράπλευρο.', function (r) { return r.type === 'concave' || r.type === 'dart'; }],
    ['Φτιάξε τετράπλευρο με τρεις ορθές γωνίες που δεν είναι ορθογώνιο. (Γίνεται;)', function (r) { return false; }]
  ];
  function QuadApp(root) {
    var VW = 640, VH = 400;
    var b1 = K.bar(root);
    K.el('span', null, 'Έτοιμα: ', b1);
    QPRESET.forEach(function (o) { K.btn(b1, o[0], null, function () { Q = o[1].map(function (p) { return p.slice(); }); draw(); }); });
    var b2 = K.bar(root), lc = K.el('label', 'kt-chk', null, b2), cD = K.el('input', null, null, lc); cD.type = 'checkbox'; cD.checked = true; lc.appendChild(document.createTextNode(' Διαγώνιοι'));
    cD.addEventListener('change', draw);
    var lab = K.el('label', null, ' Πρόκληση: ', b2), selC = K.el('select', null, null, lab);
    K.el('option', null, '— χωρίς πρόκληση —', selC).value = '-1';
    QCHAL.forEach(function (c, i) { K.el('option', null, (i + 1) + '. ' + c[0], selC).value = String(i); });
    selC.addEventListener('change', draw);
    var goal = K.el('div', 'kt-goal', null, root);
    var svg = K.board(root, VW, VH, 'Τετράπλευρο ΑΒΓΔ με κορυφές που σύρονται, διαγωνίους και σημάδια ισότητας και παραλληλίας');
    var inf = K.info(root), ul = K.el('ul', 'k3-list k3-props', null, root);
    var Q = QPRESET[7][1].map(function (p) { return p.slice(); }), drag = null, solved = {};
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      grid(svg, VW, VH, 20);
      var r = quadProps(Q);
      drawQuad(svg, r, { diag: cD.checked });
      Q.forEach(function (p, i) {
        var c = K.mk('circle', { cx: p[0], cy: p[1], r: 9, fill: QCOL[i], stroke: '#fff', 'stroke-width': 2.5, style: 'cursor:move' }, svg);
        c.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; e.preventDefault(); drag = i; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } });
      });
      propList(ul, r);
      var ci = +selC.value;
      goal.style.display = ci < 0 ? 'none' : '';
      if (ci >= 0) goal.textContent = 'Πρόκληση ' + (ci + 1) + ': ' + QCHAL[ci][0];
      if (r.flat) { K.say(inf, 'Οι κορυφές είναι σχεδόν πάνω στην ίδια ευθεία ή συμπίπτουν. Άνοιξε το σχήμα.', 'warn'); return; }
      if (r.crossed) { K.say(inf, 'Οι πλευρές τέμνονται μεταξύ τους: αυτό δεν είναι τετράπλευρο (μοιάζει με «παπιγιόν»). Μετακίνησε μια κορυφή.', 'warn'); return; }
      var txt = 'Το ΑΒΓΔ είναι ' + r.name + '.', cls = '';
      if (ci >= 0) {
        if (QCHAL[ci][1](r)) { solved[ci] = 1; txt += ' Πέτυχες την πρόκληση! (' + Object.keys(solved).length + ' από ' + (QCHAL.length - 1) + ')'; cls = 'ok'; }
        else if (ci === QCHAL.length - 1) txt += ' Αν οι τρεις γωνίες είναι 90°, πόσο είναι η τέταρτη; (360° − 270° = ;)';
      }
      K.say(inf, txt, cls);
    }
    svg.addEventListener('pointermove', function (e) {
      if (drag == null) return;
      var q = K.svgPt(svg, e); Q[drag] = [Math.max(20, Math.min(VW - 20, Math.round(q[0] / 20) * 20)), Math.max(20, Math.min(VH - 20, Math.round(q[1] / 20) * 20))]; draw();
    });
    function up() { drag = null; }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    var ex = K.bar(root); K.exportBar(ex, function () { return svg; }, 'tetraplevro', 'Τετράπλευρο');
    draw();
  }

  /* =====================================================================
     8. ΤΕΤΡΑΠΛΕΥΡΑ ΑΠΟ ΤΙΣ ΔΙΑΓΩΝΙΟΥΣ ΤΟΥΣ
     ===================================================================== */
  function DiagApp(root) {
    var VW = 640, VH = 400, U = 32;
    var b1 = K.bar(root), sl = {};
    [['d1', 'ΑΓ', 2, 11, 0.5, 8], ['d2', 'ΒΔ', 2, 11, 0.5, 6], ['a1', 'ΑΟ', 0.5, 10.5, 0.5, 4], ['b1', 'ΒΟ', 0.5, 10.5, 0.5, 3], ['phi', 'γωνία', 15, 90, 5, 60]].forEach(function (o) {
      var l = K.el('label', null, o[1] + ' ', b1), r = K.el('input', 'kt-range', null, l); r.type = 'range'; r.min = o[2]; r.max = o[3]; r.step = o[4]; r.value = o[5];
      var v = K.el('b', null, '', l); r.addEventListener('input', function () { draw(o[0]); }); sl[o[0]] = { r: r, v: v };
    });
    var b2 = K.bar(root); K.el('span', null, 'Οι διαγώνιοι: ', b2);
    [['ίσες + στο μέσο + κάθετες', [8, 8, 4, 4, 90]], ['ίσες + στο μέσο', [8, 8, 4, 4, 55]], ['στο μέσο + κάθετες', [9, 5, 4.5, 2.5, 90]], ['μόνο στο μέσο', [9, 5, 4.5, 2.5, 55]], ['κάθετες, η μία στο μέσο της άλλης', [9, 6, 3, 3, 90]], ['ίσες, όχι στο μέσο', [8, 8, 3, 5, 60]], ['τυχαίες', [8, 6, 3, 2, 65]]].forEach(function (o) {
      K.btn(b2, o[0], null, function () { ['d1', 'd2', 'a1', 'b1', 'phi'].forEach(function (k, i) { sl[k].r.value = o[1][i]; }); draw(); });
    });
    var svg = K.board(root, VW, VH, 'Τετράπλευρο που σχηματίζεται από δύο διαγωνίους με επιλεγμένα μήκη, σημείο τομής και γωνία');
    var inf = K.info(root), ul = K.el('ul', 'k3-list k3-props', null, root);
    function v(k) { return +sl[k].r.value; }
    function draw() {
      // το σημείο τομής πρέπει να είναι μέσα στις διαγωνίους
      if (v('a1') >= v('d1')) sl.a1.r.value = v('d1') - 0.5;
      if (v('b1') >= v('d2')) sl.b1.r.value = v('d2') - 0.5;
      sl.d1.v.textContent = fmt(v('d1'), 1) + ' cm'; sl.d2.v.textContent = fmt(v('d2'), 1) + ' cm'; sl.a1.v.textContent = fmt(v('a1'), 1) + ' cm'; sl.b1.v.textContent = fmt(v('b1'), 1) + ' cm'; sl.phi.v.textContent = v('phi') + '°';
      var ph = v('phi') * Math.PI / 180;
      var A = [-v('a1'), 0], C = [v('d1') - v('a1'), 0], B = [-v('b1') * Math.cos(ph), v('b1') * Math.sin(ph)], D = [(v('d2') - v('b1')) * Math.cos(ph), -(v('d2') - v('b1')) * Math.sin(ph)];
      var P = [A, B, C, D], xs = P.map(function (p) { return p[0]; }), ys = P.map(function (p) { return p[1]; });
      var cx = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2, cy = (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2;
      var Q = P.map(function (p) { return [VW / 2 + (p[0] - cx) * U, VH / 2 - (p[1] - cy) * U]; });
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      grid(svg, VW, VH, 16);
      var r = quadProps(Q);
      drawQuad(svg, r, { diag: true });
      Q.forEach(function (p, i) { K.mk('circle', { cx: p[0], cy: p[1], r: 5, fill: QCOL[i] }, svg); });
      propList(ul, r);
      var d = [];
      d.push(r.dEq ? 'ίσες' : 'άνισες');
      d.push(r.dBis ? 'διχοτομούνται' : (r.bis[0] || r.bis[1]) ? 'η μία περνά από το μέσο της άλλης' : 'δεν τέμνονται στο μέσο τους');
      d.push(r.dPerp ? 'κάθετες' : 'όχι κάθετες');
      K.say(inf, 'Διαγώνιοι ' + d.join(', ') + '  →  το ΑΒΓΔ είναι ' + r.name + '.', 'ok');
    }
    var ex = K.bar(root); K.exportBar(ex, function () { return svg; }, 'diagonioi', 'Τετράπλευρο από τις διαγωνίους του');
    draw();
  }

  /* =====================================================================
     9. ΠΙΝΑΚΑΣ ΙΔΙΟΤΗΤΩΝ ΚΑΙ «ΠΟΙΟ ΕΙΜΑΙ;»
     ===================================================================== */
  var PT_SHAPES = [
    ['τραπέζιο', [[14, 4], [34, 4], [46, 30], [2, 30]]], ['παραλληλό-\nγραμμο', [[14, 4], [48, 4], [36, 30], [2, 30]]], ['ορθογώνιο', [[4, 6], [46, 6], [46, 30], [4, 30]]],
    ['ρόμβος', [[25, 1], [44, 17], [25, 33], [6, 17]]], ['τετράγωνο', [[11, 3], [39, 3], [39, 31], [11, 31]]], ['δελτοειδές', [[25, 1], [38, 11], [25, 33], [12, 11]]]
  ];
  var PT_ROWS = [
    ['Οι απέναντι πλευρές είναι παράλληλες (και τα δύο ζεύγη)', [0, 1, 1, 1, 1, 0]],
    ['Ένα μόνο ζεύγος απέναντι πλευρών είναι παράλληλο', [1, 0, 0, 0, 0, 0]],
    ['Οι απέναντι πλευρές είναι ίσες', [0, 1, 1, 1, 1, 0]],
    ['Όλες οι πλευρές είναι ίσες', [0, 0, 0, 1, 1, 0]],
    ['Έχει δύο ζεύγη διαδοχικών πλευρών ίσα', [0, 0, 0, 1, 1, 1]],
    ['Οι απέναντι γωνίες είναι ίσες', [0, 1, 1, 1, 1, 0]],
    ['Όλες οι γωνίες είναι ορθές', [0, 0, 1, 0, 1, 0]],
    ['Το άθροισμα των γωνιών είναι 360°', [1, 1, 1, 1, 1, 1]],
    ['Οι διαγώνιοι διχοτομούνται', [0, 1, 1, 1, 1, 0]],
    ['Οι διαγώνιοι είναι ίσες', [0, 0, 1, 0, 1, 0]],
    ['Οι διαγώνιοι είναι κάθετες', [0, 0, 0, 1, 1, 1]],
    ['Έχει άξονα συμμετρίας', [0, 0, 1, 1, 1, 1]]
  ];
  var PT_RIDDLES = [
    [['Έχω τέσσερις ορθές γωνίες.', 'Οι διαγώνιοί μου είναι ίσες.', 'Οι διαγώνιοί μου ΔΕΝ είναι κάθετες.'], 2],
    [['Όλες οι πλευρές μου είναι ίσες.', 'Οι διαγώνιοί μου είναι κάθετες.', 'Οι γωνίες μου ΔΕΝ είναι ορθές.'], 3],
    [['Έχω μόνο ένα ζεύγος παράλληλων πλευρών.'], 0],
    [['Οι διαγώνιοί μου είναι κάθετες.', 'Έχω δύο ζεύγη διαδοχικών πλευρών ίσα.', 'Οι απέναντι πλευρές μου ΔΕΝ είναι ίσες.'], 5],
    [['Οι διαγώνιοί μου διχοτομούνται.', 'Δεν είναι ίσες.', 'Δεν είναι κάθετες.'], 1],
    [['Οι διαγώνιοί μου είναι ίσες, κάθετες, και διχοτομούνται.'], 4],
    [['Έχω τέσσερις άξονες συμμετρίας.'], 4],
    [['Έχω δύο άξονες συμμετρίας, που περνούν από τις κορυφές μου.', 'Οι γωνίες μου δεν είναι ορθές.'], 3],
    [['Έχω δύο άξονες συμμετρίας, που περνούν από τα μέσα των πλευρών μου.', 'Οι πλευρές μου δεν είναι όλες ίσες.'], 2],
    [['Οι απέναντι γωνίες μου είναι ίσες.', 'Δεν έχω κανέναν άξονα συμμετρίας.'], 1]
  ];
  function miniQuad(p, pts, w) {
    var s = K.mk('svg', { viewBox: '0 0 50 34', width: w || 50, height: (w || 50) * 0.68, 'aria-hidden': 'true' }, p);
    K.mk('polygon', { points: K.P(pts), fill: '#f2cc8f', stroke: '#23262b', 'stroke-width': 1.8, 'stroke-linejoin': 'round' }, s);
    return s;
  }
  function PropTableApp(root) {
    var b1 = K.bar(root), lab = K.el('label', null, 'Τρόπος: ', b1), selM = K.el('select', null, null, lab);
    [['table', 'Συμπλήρωσε τον πίνακα ιδιοτήτων'], ['riddle', 'Ποιο τετράπλευρο είμαι;']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var gT = K.el('span', 'kt-group', null, b1);
    K.btn(gT, 'Έλεγχος ✓', null, function () { check(); });
    K.btn(gT, 'Δείξε τη λύση', null, function () { fill(true); });
    K.btn(gT, 'Καθάρισε', null, function () { fill(false); });
    var inf = K.info(root);
    var wrapT = K.el('div', 'k3-ptwrap', null, root), tbl = K.el('table', 'kt-table k3-ptab', null, wrapT), state = [], cells = [];
    (function () {
      var tr = K.el('tr', null, null, tbl); K.el('th', null, 'Ιδιότητα', tr);
      PT_SHAPES.forEach(function (s) { var th = K.el('th', null, null, tr); miniQuad(th, s[1], 44); K.el('div', null, s[0].replace('\n', ''), th); });
      PT_ROWS.forEach(function (row, ri) {
        var r = K.el('tr', null, null, tbl); K.el('th', 'k3-prow', row[0], r); state.push([]); cells.push([]);
        PT_SHAPES.forEach(function (s, ci) {
          var td = K.el('td', 'k3-cell', '', r); td.tabIndex = 0; state[ri].push(0); cells[ri].push(td);
          td.title = 'Πάτα για ✓ ή ✗';
          function cyc() { state[ri][ci] = (state[ri][ci] + 1) % 3; paint(ri, ci); }
          td.addEventListener('click', cyc); td.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cyc(); } });
        });
      });
    })();
    function paint(ri, ci) { var td = cells[ri][ci], v = state[ri][ci]; td.textContent = v === 1 ? '✓' : v === 2 ? '✗' : ''; td.className = 'k3-cell' + (v === 1 ? ' k3-y' : v === 2 ? ' k3-n' : ''); }
    function fill(sol) { PT_ROWS.forEach(function (row, ri) { row[1].forEach(function (x, ci) { state[ri][ci] = sol ? (x ? 1 : 2) : 0; paint(ri, ci); }); }); K.say(inf, sol ? 'Αυτός είναι ο συμπληρωμένος πίνακας. Διάβασε μια στήλη από πάνω προς τα κάτω: είναι η «ταυτότητα» του σχήματος. Σύγκρινε τη στήλη του τετραγώνου με του ορθογωνίου και του ρόμβου: τι παρατηρείς;' : 'Πάτα σε κάθε κελί: μία φορά για ✓ (ισχύει πάντα), δύο φορές για ✗ (δεν ισχύει πάντα).'); }
    function check() {
      var ok = 0, tot = 0, empty = 0;
      PT_ROWS.forEach(function (row, ri) { row[1].forEach(function (x, ci) { var v = state[ri][ci]; if (!v) { empty++; cells[ri][ci].classList.remove('k3-bad'); return; } tot++; var good = (v === 1) === !!x; if (good) ok++; cells[ri][ci].classList.toggle('k3-bad', !good); }); });
      K.say(inf, tot ? 'Σωστά κελιά: ' + ok + ' από ' + tot + '.' + (ok < tot ? ' Τα λάθος κελιά είναι σημειωμένα με κόκκινο. Δοκίμασε τα σχήματα στο εργαστήριο των τετραπλεύρων.' : ' Εξαιρετικά!') + (empty ? (empty === 1 ? ' Έμεινε 1 κενό κελί.' : ' Έμειναν ' + empty + ' κενά κελιά.') : '') : 'Συμπλήρωσε πρώτα κάποια κελιά.', tot && ok === tot ? 'ok' : (tot ? 'warn' : ''));
    }
    // «Ποιο είμαι;»
    var wrapR = K.el('div', 'k3-riddle', null, root), clues = K.el('ol', 'k3-clues', null, wrapR), choices = K.el('div', 'kt-bar', null, wrapR), bNext = null;
    var rq = 0, shown = 1, score = [0, 0], order = PT_RIDDLES.map(function (x, i) { return i; }).sort(function () { return Math.random() - 0.5; }), done = false;
    var rb = K.bar(wrapR);
    bNext = K.btn(rb, 'Δώσε μου κι άλλο στοιχείο', null, function () { var R = PT_RIDDLES[order[rq]]; if (shown < R[0].length) { shown++; showR(); } });
    K.btn(rb, 'Νέος γρίφος →', null, function () { rq = (rq + 1) % order.length; shown = 1; done = false; showR(); });
    PT_SHAPES.forEach(function (s, i) {
      var b = K.btn(choices, '', s[0].replace('\n', ''), function () { pick(i); }, 'tool-btn k3-shbtn');
      miniQuad(b, s[1], 40); K.el('span', null, s[0].replace('-\n', ''), b);
    });
    function showR() {
      var R = PT_RIDDLES[order[rq]]; K.clear(clues);
      R[0].slice(0, shown).forEach(function (c) { K.el('li', null, c, clues); });
      bNext.disabled = shown >= R[0].length || done;
      K.say(inf, done ? inf.textContent : 'Γρίφος ' + (rq + 1) + ' από ' + order.length + '. Ποιο τετράπλευρο είμαι; Διάλεξε όσο πιο νωρίς μπορείς! Σκορ: ' + score[0] + ' / ' + score[1]);
    }
    function pick(i) {
      if (done) return;
      var R = PT_RIDDLES[order[rq]]; score[1]++;
      if (i === R[1]) { score[0]++; done = true; K.say(inf, 'Σωστά, είμαι ' + PT_SHAPES[i][0].replace('-\n', '') + '! Το βρήκες με ' + shown + ' στοιχεί' + (shown === 1 ? 'ο' : 'α') + '. Σκορ: ' + score[0] + ' / ' + score[1] + '.', 'ok'); bNext.disabled = true; }
      else {
        // ποιο στοιχείο δεν ταιριάζει
        K.say(inf, 'Όχι: ένα ' + PT_SHAPES[i][0].replace('-\n', '') + ' δεν έχει πάντα όλες αυτές τις ιδιότητες. Έλεγξε τα στοιχεία ένα-ένα στον πίνακα ιδιοτήτων.' + (shown < R[0].length ? ' Ή ζήτα κι άλλο στοιχείο.' : ''), 'warn');
      }
    }
    function mode() { var m = selM.value; wrapT.style.display = gT.style.display = m === 'table' ? '' : 'none'; wrapR.style.display = m === 'riddle' ? '' : 'none'; if (m === 'riddle') showR(); else fill(false); }
    selM.addEventListener('change', mode);
    mode();
  }

  /* =====================================================================
     3.4 ΚΥΚΛΟΣ
     ===================================================================== */
  function onCirc(O, r, th) { return mpt(O, th, r); }
  function arcPts(O, r, s, span, n) { var p = []; n = n || Math.max(8, Math.ceil(Math.abs(span) / 3)); for (var i = 0; i <= n; i++) p.push(mpt(O, s + span * i / n, r)); return p; }

  /* ---- 10. Τα στοιχεία του κύκλου ---- */
  function CircleApp(root) {
    var VW = 640, VH = 420;
    var b1 = K.bar(root), chk = {};
    [['disk', 'Κυκλικός δίσκος', false], ['diam', 'Διάμετρος', true], ['chord', 'Χορδή ΑΒ', true], ['arc', 'Τόξο ΑΒ', true], ['rad', 'Ακτίνες ΟΑ, ΟΒ', false], ['dist', 'Απόσταση χορδής', false], ['tan', 'Εφαπτομένη στο Α', false], ['pt', 'Σημείο Μ', true]].forEach(function (o) {
      var l = K.el('label', 'kt-chk', null, b1), c = K.el('input', null, null, l); c.type = 'checkbox'; c.checked = o[2]; l.appendChild(document.createTextNode(' ' + o[1])); c.addEventListener('change', draw); chk[o[0]] = c;
    });
    var svg = K.board(root, VW, VH, 'Κύκλος με κέντρο Ο: ακτίνα, διάμετρος, χορδή, τόξο, εφαπτομένη, και σημείο μέσα ή έξω από τον κύκλο');
    var inf = K.info(root);
    var O = [300, 210], r = 150, thP = 60, thA = 200, thB = 320, M = [560, 80], drag = null;
    function handle(p, col, k, rad) {
      var c = K.mk('circle', { cx: p[0], cy: p[1], r: rad || 8, fill: col, stroke: '#fff', 'stroke-width': 2.5, style: 'cursor:move' }, svg);
      c.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; e.preventDefault(); drag = k; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } });
    }
    function lbl(p, s, col, dx, dy) { K.txt(svg, p[0] + (dx || 0), p[1] + (dy || 0), s, { 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 700, fill: col || '#23262b', 'pointer-events': 'none' }); }
    function out(th, d) { return mpt(O, th, r + (d || 18)); }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      grid(svg, VW, VH, 20);
      K.mk('circle', { cx: O[0], cy: O[1], r: r, fill: chk.disk.checked ? 'rgba(242,204,143,0.45)' : 'none', stroke: '#23262b', 'stroke-width': 3 }, svg);
      var A = onCirc(O, r, thA), B = onCirc(O, r, thB), P = onCirc(O, r, thP), P2 = onCirc(O, r, thP + 180), msg = [];
      var span = nrm(thB - thA), minor = span <= 180 ? { s: thA, sp: span } : { s: thB, sp: 360 - span };
      msg.push('Ακτίνα ρ = ' + cm(r) + ' cm' + (chk.diam.checked ? ', διάμετρος δ = 2ρ = ' + cm(2 * r) + ' cm' : '') + '.');
      if (chk.arc.checked) {
        K.mk('polyline', { points: K.P(arcPts(O, r, minor.s, minor.sp)), fill: 'none', stroke: '#e07a00', 'stroke-width': 7, 'stroke-linecap': 'round', opacity: 0.85 }, svg);
        var q = mpt(O, minor.s + minor.sp / 2, r + 30); K.txt(svg, q[0], q[1] + 5, Math.round(minor.sp) + '°', { 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: '#b35f00' });
        msg.push('Το τόξο ΑΒ (πορτοκαλί) είναι ' + Math.round(minor.sp) + '°, όσο και η γωνία ΑΟΒ' + (Math.abs(minor.sp - 180) < 1 ? ': είναι ημικύκλιο!' : '.'));
      }
      if (chk.rad.checked || chk.arc.checked) {
        [A, B].forEach(function (X) { K.mk('line', { x1: O[0], y1: O[1], x2: X[0], y2: X[1], stroke: '#9aa3ad', 'stroke-width': 1.8, 'stroke-dasharray': chk.rad.checked ? null : '4 4' }, svg); });
        if (chk.rad.checked) { var pts = [O].concat(arcPts(O, 26, minor.s, minor.sp)); K.mk('polygon', { points: K.P(pts), fill: 'rgba(224,122,0,0.18)', stroke: '#e07a00' }, svg); }
      }
      if (chk.diam.checked) {
        K.mk('line', { x1: P2[0], y1: P2[1], x2: P[0], y2: P[1], stroke: '#2e86ab', 'stroke-width': 3 }, svg);
        lbl(out(thP + 180), 'Δ′', '#2e86ab', 0, 6);
      } else K.mk('line', { x1: O[0], y1: O[1], x2: P[0], y2: P[1], stroke: '#2e86ab', 'stroke-width': 3 }, svg);
      var mR = mpt(O, thP + 12, r * 0.55); K.txt(svg, mR[0], mR[1], 'ρ', { 'text-anchor': 'middle', 'font-size': 16, 'font-style': 'italic', 'font-weight': 700, fill: '#2e86ab' });
      if (chk.chord.checked) {
        var ch = dist(A, B), isD = Math.abs(span - 180) < 1;
        K.mk('line', { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: '#d1495b', 'stroke-width': 3.5 }, svg);
        msg.push(isD ? 'Η χορδή ΑΒ περνά από το κέντρο: είναι διάμετρος, η μεγαλύτερη χορδή (' + cm(ch) + ' cm)!' : 'Χορδή ΑΒ = ' + cm(ch) + ' cm, μικρότερη από τη διάμετρο (' + cm(2 * r) + ' cm).');
        if (chk.dist.checked && !isD) {
          var F = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
          K.mk('line', { x1: O[0], y1: O[1], x2: F[0], y2: F[1], stroke: '#6a4c93', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, svg);
          rightMark(svg, F, O, A, 10, '#6a4c93'); ticks(svg, A, F, 1, '#6a4c93'); ticks(svg, F, B, 1, '#6a4c93');
          msg.push('Η απόσταση της χορδής από το κέντρο είναι ' + cm(dist(O, F)) + ' cm. Η κάθετη από το Ο χωρίζει τη χορδή στη μέση.');
        }
      }
      if (chk.tan.checked) {
        var u = [Math.cos(thA * Math.PI / 180), -Math.sin(thA * Math.PI / 180)], w = [-u[1], u[0]];
        K.mk('line', { x1: A[0] - w[0] * 400, y1: A[1] - w[1] * 400, x2: A[0] + w[0] * 400, y2: A[1] + w[1] * 400, stroke: '#4f9a6e', 'stroke-width': 2.5 }, svg);
        K.mk('line', { x1: O[0], y1: O[1], x2: A[0], y2: A[1], stroke: '#4f9a6e', 'stroke-width': 1.8 }, svg);
        rightMark(svg, A, O, [A[0] + w[0], A[1] + w[1]], 12, '#4f9a6e');
        msg.push('Η εφαπτομένη (πράσινη) έχει ένα μόνο κοινό σημείο με τον κύκλο, το Α, και είναι κάθετη στην ακτίνα ΟΑ.');
      }
      if (chk.pt.checked) {
        var dm = dist(O, M), pos = Math.abs(dm - r) < 4 ? 'πάνω στον κύκλο' : dm < r ? 'μέσα στον κύκλο' : 'έξω από τον κύκλο';
        K.mk('line', { x1: O[0], y1: O[1], x2: M[0], y2: M[1], stroke: '#23262b', 'stroke-width': 1.2, 'stroke-dasharray': '2 4' }, svg);
        msg.push('Το Μ είναι ' + pos + ': ΟΜ = ' + cm(Math.abs(dm - r) < 4 ? r : dm) + ' cm ' + (Math.abs(dm - r) < 4 ? '= ρ' : dm < r ? '< ρ' : '> ρ') + '.');
      }
      K.mk('circle', { cx: O[0], cy: O[1], r: 4, fill: '#23262b' }, svg); lbl(O, 'Ο', '#23262b', -14, -8);
      handle(O, '#23262b', 'O', 7);
      handle(P, '#2e86ab', 'P'); lbl(out(thP), chk.diam.checked ? 'Δ' : 'Ρ', '#2e86ab', 0, 6);
      if (chk.chord.checked || chk.arc.checked || chk.rad.checked || chk.tan.checked) { handle(A, '#d1495b', 'A'); handle(B, '#d1495b', 'B'); lbl(out(thA), 'Α', '#d1495b', 0, 6); lbl(out(thB), 'Β', '#d1495b', 0, 6); }
      if (chk.pt.checked) { handle(M, '#6a4c93', 'M', 7); lbl(M, 'Μ', '#6a4c93', 14, -10); }
      K.say(inf, msg.join(' '));
    }
    svg.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var q = K.svgPt(svg, e);
      if (drag === 'O') { O = [Math.max(40, Math.min(VW - 40, Math.round(q[0] / 10) * 10)), Math.max(40, Math.min(VH - 40, Math.round(q[1] / 10) * 10))]; }
      else if (drag === 'P') { r = Math.max(30, Math.min(200, Math.round(dist(O, q) / 10) * 10)); thP = Math.round(mdir(O, q)); }
      else if (drag === 'M') { M = [Math.max(8, Math.min(VW - 8, q[0])), Math.max(8, Math.min(VH - 8, q[1]))]; if (Math.abs(dist(O, M) - r) < 6) M = mpt(O, mdir(O, M), r); }
      else { var th = Math.round(mdir(O, q)); if (drag === 'A') thA = th; else thB = th; var sp = nrm(thB - thA); if (Math.abs(sp - 180) < 3) { if (drag === 'A') thA = thB - 180; else thB = thA + 180; } }
      draw();
    });
    function up() { drag = null; }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    var ex = K.bar(root); K.exportBar(ex, function () { return svg; }, 'kyklos', 'Τα στοιχεία του κύκλου');
    draw();
  }

  /* ---- 11. Επίκεντρη και εγγεγραμμένη γωνία ---- */
  function InscribedApp(root) {
    var VW = 640, VH = 430, O = [300, 220], R = 170;
    var b1 = K.bar(root), chk = {};
    [['cen', 'Επίκεντρη γωνία', true], ['two', 'Δεύτερη εγγεγραμμένη (Δ)', false]].forEach(function (o) { var l = K.el('label', 'kt-chk', null, b1), c = K.el('input', null, null, l); c.type = 'checkbox'; c.checked = o[2]; l.appendChild(document.createTextNode(' ' + o[1])); c.addEventListener('change', draw); chk[o[0]] = c; });
    K.btn(b1, 'Η ΑΒ διάμετρος (Θαλής)', null, function () { thB = thA + 180; draw(); });
    K.btn(b1, 'Τυχαίο', null, function () { thA = 180 + Math.round(Math.random() * 60); thB = thA + 40 + Math.round(Math.random() * 200); thC = thB + 20 + Math.round(Math.random() * nrm(thA - thB - 40)); thD = thC + 25; draw(); });
    K.btn(b1, 'Κατέγραψε', null, function () { var m = meas(); rows.push([Math.round(m.cen * 10) / 10, Math.round(m.ins * 10) / 10]); if (rows.length > 8) rows.shift(); table(); });
    var svg = K.board(root, VW, VH, 'Κύκλος με επίκεντρη γωνία ΑΟΒ και εγγεγραμμένη γωνία ΑΓΒ που βαίνουν στο ίδιο τόξο');
    var inf = K.info(root), tbl = K.el('table', 'kt-table', null, root), rows = [];
    var thA = 210, thB = 330, thC = 100, thD = 50, drag = null;
    function inArc(th, s, sp) { return nrm(th - s) <= sp; }
    function meas() {
      var A = onCirc(O, R, thA), B = onCirc(O, R, thB), C = onCirc(O, R, thC), sp = nrm(thB - thA), arc;
      // το τόξο ΑΒ που δεν περιέχει το Γ
      arc = inArc(thC, thA, sp) ? { s: thB, sp: 360 - sp } : { s: thA, sp: sp };
      return { A: A, B: B, C: C, arc: arc, cen: arc.sp, ins: angAt(C, A, B) };
    }
    function table() {
      K.clear(tbl); if (!rows.length) { tbl.style.display = 'none'; return; } tbl.style.display = '';
      var h = K.el('tr', null, null, tbl); ['Δοκιμή', 'Επίκεντρη ΑΟΒ', 'Εγγεγραμμένη ΑΓΒ', 'Επίκεντρη : εγγεγραμμένη'].forEach(function (s) { K.el('th', null, s, h); });
      rows.forEach(function (r, i) { var tr = K.el('tr', null, null, tbl); [i + 1, fmt(r[0], 1) + '°', fmt(r[1], 1) + '°', r[1] ? fmt(r[0] / r[1], 2) : '—'].forEach(function (s) { K.el('td', null, String(s), tr); }); });
    }
    function handle(th, col, k) {
      var p = onCirc(O, R, th), c = K.mk('circle', { cx: p[0], cy: p[1], r: 9, fill: col, stroke: '#fff', 'stroke-width': 2.5, style: 'cursor:move' }, svg);
      c.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; e.preventDefault(); drag = k; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } });
    }
    function angMark(V, P1, P2, rr, col, val) {
      var a = angAt(V, P1, P2), d1 = mdir(V, P1), d2 = mdir(V, P2), s = nrm(d2 - d1) <= 180 ? d1 : d2;
      if (Math.abs(a - 90) < 0.6) { rightMark(svg, V, P1, P2, 14, col); }
      else K.mk('polygon', { points: K.P([V].concat(arcPts(V, rr, s, a))), fill: col, 'fill-opacity': 0.25, stroke: col, 'stroke-width': 1.6 }, svg);
      var q = mpt(V, s + a / 2, rr + 20); K.txt(svg, q[0], q[1] + 5, val, { 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: col });
    }
    function lbl(th, s, col) { var q = onCirc(O, R + 22, th); K.txt(svg, q[0], q[1] + 6, s, { 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 700, fill: col }); }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      K.mk('circle', { cx: O[0], cy: O[1], r: R, fill: 'none', stroke: '#23262b', 'stroke-width': 3 }, svg);
      var m = meas(), A = m.A, B = m.B, C = m.C, msg = [];
      var ri = roundTo([m.ins, m.ins, 180 - 2 * m.ins], 180), insR = Math.round(m.cen / 2 * 10) / 10;
      K.mk('polyline', { points: K.P(arcPts(O, R, m.arc.s, m.arc.sp)), fill: 'none', stroke: '#e07a00', 'stroke-width': 8, opacity: 0.8, 'stroke-linecap': 'round' }, svg);
      if (chk.cen.checked) {
        [A, B].forEach(function (X) { K.mk('line', { x1: O[0], y1: O[1], x2: X[0], y2: X[1], stroke: '#2e86ab', 'stroke-width': 2.5 }, svg); });
        if (Math.abs(m.cen - 180) < 0.6) K.txt(svg, O[0], O[1] - 30, '180°', { 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: '#2e86ab' });
        else { K.mk('polygon', { points: K.P([O].concat(arcPts(O, 34, m.arc.s, m.arc.sp))), fill: '#2e86ab', 'fill-opacity': 0.2, stroke: '#2e86ab', 'stroke-width': 1.6 }, svg); var q = mpt(O, m.arc.s + m.arc.sp / 2, 56); K.txt(svg, q[0], q[1] + 5, Math.round(m.cen) + '°', { 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: '#2e86ab' }); }
        K.mk('circle', { cx: O[0], cy: O[1], r: 4.5, fill: '#2e86ab' }, svg); K.txt(svg, O[0] - 12, O[1] - 10, 'Ο', { 'font-size': 16, 'font-weight': 700, fill: '#2e86ab', 'text-anchor': 'middle' });
      } else K.mk('circle', { cx: O[0], cy: O[1], r: 3, fill: '#23262b' }, svg);
      [A, B].forEach(function (X) { K.mk('line', { x1: C[0], y1: C[1], x2: X[0], y2: X[1], stroke: '#d1495b', 'stroke-width': 2.8 }, svg); });
      angMark(C, A, B, 30, '#d1495b', fmt(insR, insR % 1 ? 1 : 0) + '°');
      msg.push('Η εγγεγραμμένη γωνία ΑΓΒ είναι ' + fmt(insR, insR % 1 ? 1 : 0) + '°' + (chk.cen.checked ? ' και η επίκεντρη ΑΟΒ, που βαίνει στο ίδιο (πορτοκαλί) τόξο, ' + Math.round(m.cen) + '°. Τι σχέση έχουν;' : '.'));
      if (Math.abs(m.cen - 180) < 0.6) msg.push('Η ΑΒ είναι διάμετρος: η εγγεγραμμένη γωνία είναι ορθή! (Θεώρημα του Θαλή)');
      if (chk.two.checked) {
        var D = onCirc(O, R, thD), same = !inArc(thD, m.arc.s, m.arc.sp);
        [A, B].forEach(function (X) { K.mk('line', { x1: D[0], y1: D[1], x2: X[0], y2: X[1], stroke: '#4f9a6e', 'stroke-width': 2.4 }, svg); });
        var dv = Math.round(angAt(D, A, B) * 10) / 10;
        angMark(D, A, B, 24, '#4f9a6e', fmt(dv, dv % 1 ? 1 : 0) + '°');
        handle(thD, '#4f9a6e', 'D'); lbl(thD, 'Δ', '#4f9a6e');
        msg.push(same ? 'Η ΑΔΒ βαίνει στο ίδιο τόξο με την ΑΓΒ: είναι ίση της!' : 'Το Δ πέρασε στο άλλο τόξο: η ΑΔΒ βαίνει στο άλλο τόξο ΑΒ, και ΑΓΒ + ΑΔΒ = 180°.');
      }
      handle(thA, '#e07a00', 'A'); handle(thB, '#e07a00', 'B'); handle(thC, '#d1495b', 'C');
      lbl(thA, 'Α', '#b35f00'); lbl(thB, 'Β', '#b35f00'); lbl(thC, 'Γ', '#d1495b');
      K.say(inf, msg.join(' '));
    }
    svg.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var th = Math.round(mdir(O, K.svgPt(svg, e)));
      if (drag === 'A') { thA = th; if (Math.abs(nrm(thB - thA) - 180) < 3) thA = thB - 180; }
      else if (drag === 'B') { thB = th; if (Math.abs(nrm(thB - thA) - 180) < 3) thB = thA + 180; }
      else if (drag === 'C') thC = th; else thD = th;
      // το Γ (και το Δ) δεν πέφτουν πάνω στα Α, Β
      ['C', 'D'].forEach(function (k) { var t = k === 'C' ? thC : thD; [thA, thB].forEach(function (x) { if (Math.abs(((t - x) % 360 + 540) % 360 - 180) < 6) t = x + (nrm(t - x) < 180 ? 6 : -6); }); if (k === 'C') thC = t; else thD = t; });
      draw();
    });
    function up() { drag = null; }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    table(); draw();
  }

  /* ---- 12. Ο αριθμός π ---- */
  function PiApp(root) {
    var VW = 640, VH = 400;
    var b1 = K.bar(root), lab = K.el('label', null, 'Πείραμα: ', b1), selM = K.el('select', null, null, lab);
    [['roll', 'Η ρόδα που κυλά'], ['meas', 'Μετρήσεις σε αντικείμενα'], ['arch', 'Η μέθοδος του Αρχιμήδη']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var gR = K.el('span', 'kt-group', null, b1), lD = K.el('label', null, 'Διάμετρος: ', gR), rD = K.el('input', 'kt-range', null, lD); rD.type = 'range'; rD.min = 1; rD.max = 4.5; rD.step = 0.5; rD.value = 3; var vD = K.el('b', null, '', lD);
    var bRoll = K.btn(gR, 'Κύλισε ▶', null, function () { roll(); });
    var gA = K.el('span', 'kt-group', null, b1), lN = K.el('label', null, 'Πλευρές: ', gA), rN = K.el('input', 'kt-range', null, lN); rN.type = 'range'; rN.min = 3; rN.max = 96; rN.step = 1; rN.value = 6; var vN = K.el('b', null, '', lN);
    [6, 12, 24, 48, 96].forEach(function (n) { K.btn(gA, String(n), 'Πολύγωνο με ' + n + ' πλευρές', function () { rN.value = n; draw(); }); });
    var gM = K.el('span', 'kt-group', null, b1); K.btn(gM, '+ Νέα γραμμή', null, function () { addRow('', '', ''); }); K.btn(gM, 'Καθάρισε', null, function () { K.clear(tb); addRow('', '', ''); draw(); });
    var svg = K.board(root, VW, VH, 'Πειράματα για τον αριθμό π: κύλιση ρόδας, μετρήσεις, πολύγωνα του Αρχιμήδη');
    var inf = K.info(root);
    var mt = K.el('table', 'kt-table k3-pitab', null, root), tb;
    (function () { var h = K.el('tr', null, null, mt); ['Αντικείμενο', 'Περίμετρος (cm)', 'Διάμετρος (cm)', 'Περίμετρος : διάμετρος'].forEach(function (s) { K.el('th', null, s, h); }); tb = K.el('tbody', null, null, mt); })();
    function addRow(n, c, d) {
      var tr = K.el('tr', null, null, tb), cells = [];
      [n, c, d].forEach(function (v, i) { var td = K.el('td', null, null, tr), inp = K.el('input', 'kt-input', null, td); inp.value = v; if (i) { inp.type = 'text'; inp.inputMode = 'decimal'; inp.size = 6; } else inp.size = 14; inp.addEventListener('input', draw); cells.push(inp); });
      K.el('td', 'k3-ratio', '', tr); draw();
    }
    var t = 0, raf = null, U = 32;
    [['κονσέρβα', '25,1', '8'], ['κέρμα 2 €', '8,1', '2,6'], ['', '', '']].forEach(function (r) { addRow(r[0], r[1], r[2]); });
    function num(s) { return parseFloat(String(s).replace(',', '.')); }
    function roll() { if (raf) cancelAnimationFrame(raf); var t0 = null; t = 0; function st(ts) { if (t0 == null) t0 = ts; t = Math.min(1, (ts - t0) / 3500); draw(); if (t < 1) raf = requestAnimationFrame(st); else raf = null; } raf = requestAnimationFrame(st); }
    function drawRoll() {
      var d = +rD.value, r = d * U / 2, x0 = 60, y = 300, C = Math.PI * d * U, th = 2 * Math.PI * t, cx = x0 + th * r;
      vD.textContent = fmt(d, 1) + ' cm';
      // χάρακας
      K.mk('line', { x1: 20, y1: y, x2: VW - 20, y2: y, stroke: '#23262b', 'stroke-width': 2 }, svg);
      for (var k = 0; k * U / 2 <= VW - 80; k++) { var x = x0 + k * U / 2; K.mk('line', { x1: x, y1: y, x2: x, y2: y + (k % 2 ? 6 : 11), stroke: '#9aa3ad' }, svg); if (k % 2 === 0) K.txt(svg, x, y + 24, String(k / 2), { 'text-anchor': 'middle', 'font-size': 10, fill: '#9aa3ad' }); }
      // το κομμάτι που «ξετυλίχτηκε»
      K.mk('line', { x1: x0, y1: y - 2, x2: cx, y2: y - 2, stroke: '#d1495b', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg);
      // ίχνος του σημείου (κυκλοειδής)
      var tr = []; for (var j = 0; j <= 60; j++) { var a = th * j / 60; tr.push([x0 + a * r - r * Math.sin(a), y - r + r * Math.cos(a)]); }
      if (t > 0) K.mk('polyline', { points: K.P(tr), fill: 'none', stroke: '#d1495b', 'stroke-width': 1.2, 'stroke-dasharray': '3 3' }, svg);
      // η ρόδα: κόκκινο τόξο = ό,τι δεν έχει ακουμπήσει ακόμη
      K.mk('circle', { cx: cx, cy: y - r, r: r, fill: 'rgba(170,205,235,0.35)', stroke: '#23262b', 'stroke-width': 2.5 }, svg);
      var startAng = -90 - th * 180 / Math.PI, rest = 360 - th * 180 / Math.PI;
      if (rest > 0.5) K.mk('polyline', { points: K.P(arcPts([cx, y - r], r, startAng - rest, rest)), fill: 'none', stroke: '#d1495b', 'stroke-width': 5 }, svg);
      var sp = mpt([cx, y - r], startAng, r);
      K.mk('line', { x1: cx, y1: y - r, x2: sp[0], y2: sp[1], stroke: '#23262b', 'stroke-width': 1.5 }, svg);
      K.mk('circle', { cx: sp[0], cy: sp[1], r: 5, fill: '#d1495b' }, svg);
      if (t >= 1) {
        // διάμετροι κάτω από το ξετύλιγμα
        var yy = 345, n = Math.floor(C / (d * U));
        for (var i = 0; i < n; i++) { K.mk('line', { x1: x0 + i * d * U + 2, y1: yy, x2: x0 + (i + 1) * d * U - 2, y2: yy, stroke: '#2e86ab', 'stroke-width': 6, 'stroke-linecap': 'round' }, svg); K.txt(svg, x0 + (i + 0.5) * d * U, yy + 22, 'δ', { 'text-anchor': 'middle', 'font-size': 14, 'font-style': 'italic', 'font-weight': 700, fill: '#2e86ab' }); }
        K.mk('line', { x1: x0 + n * d * U + 2, y1: yy, x2: x0 + C, y2: yy, stroke: '#e07a00', 'stroke-width': 6, 'stroke-linecap': 'round' }, svg);
        K.txt(svg, x0 + C + 10, yy + 5, '≈ 0,14 δ', { 'font-size': 13, 'font-weight': 700, fill: '#b35f00' });
        K.txt(svg, (x0 + x0 + C) / 2, y - 2 * r - 30, 'Περίμετρος = ' + fmt(Math.PI * d, 2) + ' cm', { 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: '#d1495b' });
        K.say(inf, 'Μια ολόκληρη στροφή «ξετυλίγει» την περίμετρο της ρόδας: ' + fmt(Math.PI * d, 2) + ' cm. Χωράει 3 φορές τη διάμετρο (' + fmt(d, 1) + ' cm) και λίγο ακόμη. Άλλαξε τη διάμετρο: ο λόγος περίμετρος : διάμετρος είναι πάντα ' + fmt(Math.PI, 4) + '… = π.', 'ok');
      } else K.say(inf, t > 0 ? 'Η ρόδα κυλά χωρίς να γλιστράει: το κόκκινο κομμάτι της περιμέτρου ακουμπά στον χάρακα…' : 'Η ρόδα έχει διάμετρο ' + fmt(d, 1) + ' cm. Πόσο μακριά θα φτάσει με μια ολόκληρη στροφή; Μάντεψε και πάτα «Κύλισε».');
      bRoll.disabled = !!raf;
    }
    function drawMeas() {
      var X0 = 60, Y0 = 360, data = [];
      Array.prototype.forEach.call(tb.children, function (tr) {
        var ins = tr.querySelectorAll('input'), c = num(ins[1].value), d = num(ins[2].value), cell = tr.querySelector('.k3-ratio');
        if (c > 0 && d > 0) { data.push([d, c]); cell.textContent = fmt(c / d, 3); } else cell.textContent = '';
      });
      var maxD = Math.max(10, Math.max.apply(null, data.map(function (p) { return p[0]; }).concat([0])) * 1.15, Math.max.apply(null, data.map(function (p) { return p[1] / 3; }).concat([0])) * 1.1);
      var stepD = [1, 2, 5, 10, 20, 50, 100].filter(function (x) { return maxD / x <= 12; })[0] || 100, maxC = Math.PI * maxD;
      var stepC = [2, 4, 5, 10, 20, 50, 100, 200].filter(function (x) { return maxC / x <= 8; })[0] || 500;
      var sx = (VW - 20 - X0) / maxD, sy = (Y0 - 30) / maxC;
      K.mk('line', { x1: X0, y1: Y0, x2: VW - 20, y2: Y0, stroke: '#23262b', 'stroke-width': 1.5 }, svg); K.mk('line', { x1: X0, y1: Y0, x2: X0, y2: 20, stroke: '#23262b', 'stroke-width': 1.5 }, svg);
      for (var i = 0; i * stepD <= maxD; i++) { var x = X0 + i * stepD * sx; K.txt(svg, x, Y0 + 18, String(i * stepD), { 'text-anchor': 'middle', 'font-size': 10 }); K.mk('line', { x1: x, y1: Y0, x2: x, y2: 24, stroke: '#e0e0e0' }, svg); }
      for (var j = 0; j * stepC <= maxC; j++) { var y = Y0 - j * stepC * sy; K.txt(svg, X0 - 8, y + 4, String(j * stepC), { 'text-anchor': 'end', 'font-size': 10 }); K.mk('line', { x1: X0, y1: y, x2: VW - 20, y2: y, stroke: '#e0e0e0' }, svg); }
      K.txt(svg, VW - 20, Y0 - 8, 'διάμετρος (cm)', { 'text-anchor': 'end', 'font-size': 12, fill: '#5d6470' }); K.txt(svg, X0 + 6, 36, 'περίμετρος (cm)', { 'font-size': 12, fill: '#5d6470' });
      K.mk('line', { x1: X0, y1: Y0, x2: X0 + maxD * sx, y2: Y0 - Math.PI * maxD * sy, stroke: '#e07a00', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, svg);
      K.txt(svg, X0 + maxD * sx - 6, Y0 - Math.PI * maxD * sy + 22, 'περίμετρος = π × διάμετρος', { 'text-anchor': 'end', 'font-size': 12, fill: '#b35f00' });
      data.forEach(function (p) { K.mk('circle', { cx: X0 + p[0] * sx, cy: Y0 - p[1] * sy, r: 6, fill: '#d1495b', stroke: '#fff', 'stroke-width': 2 }, svg); });
      var avg = data.length ? data.reduce(function (s, p) { return s + p[1] / p[0]; }, 0) / data.length : 0;
      K.say(inf, data.length ? 'Μέσος όρος των λόγων: ' + fmt(avg, 3) + '. Τα σημεία πέφτουν (σχεδόν) πάνω σε μια ευθεία που περνά από το 0: η περίμετρος είναι ανάλογη της διαμέτρου. Πρόσθεσε τις δικές σου μετρήσεις, με μια μεζούρα ή ένα σπάγκο!' : 'Μέτρησε με μεζούρα ή σπάγκο την περίμετρο και τη διάμετρο κυκλικών αντικειμένων και γράψε τες στον πίνακα.', data.length ? 'ok' : '');
    }
    function drawArch() {
      var n = +rN.value, O = [320, 200], R = 165;
      vN.textContent = String(n);
      var inn = [], outp = [], Rc = R / Math.cos(Math.PI / n);
      for (var i = 0; i < n; i++) { var a = 90 + 360 * i / n; inn.push(mpt(O, a, R)); outp.push(mpt(O, a, Rc)); }
      K.mk('polygon', { points: K.P(outp), fill: 'rgba(209,73,91,0.10)', stroke: '#d1495b', 'stroke-width': 2 }, svg);
      K.mk('circle', { cx: O[0], cy: O[1], r: R, fill: 'rgba(242,204,143,0.4)', stroke: '#23262b', 'stroke-width': 2.5 }, svg);
      K.mk('polygon', { points: K.P(inn), fill: 'rgba(46,134,171,0.12)', stroke: '#2e86ab', 'stroke-width': 2 }, svg);
      K.mk('line', { x1: O[0] - R, y1: O[1], x2: O[0] + R, y2: O[1], stroke: '#23262b', 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }, svg);
      var lo = n * Math.sin(Math.PI / n), hi = n * Math.tan(Math.PI / n);
      K.txt(svg, 20, 30, 'εγγεγραμμένο: ' + fmt(lo, 4), { 'font-size': 13, 'font-weight': 700, fill: '#2e86ab' });
      K.txt(svg, 20, 50, 'περιγεγραμμένο: ' + fmt(hi, 4), { 'font-size': 13, 'font-weight': 700, fill: '#d1495b' });
      K.say(inf, 'Με ' + n + ' πλευρές: η περίμετρος του μπλε (εγγεγραμμένου) πολυγώνου είναι ' + fmt(lo, 4) + ' διάμετροι, του κόκκινου (περιγεγραμμένου) ' + fmt(hi, 4) + ' διάμετροι. Ο κύκλος είναι ανάμεσα: ' + fmt(lo, 4) + ' < π < ' + fmt(hi, 4) + '.' + (n === 96 ? ' Αυτό ακριβώς έκανε ο Αρχιμήδης με 96 πλευρές, χωρίς υπολογιστή!' : n === 6 ? ' Με το εξάγωνο: π > 3.' : ''), n === 96 ? 'ok' : '');
    }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      var m = selM.value; gR.style.display = m === 'roll' ? '' : 'none'; gA.style.display = m === 'arch' ? '' : 'none'; gM.style.display = mt.style.display = m === 'meas' ? '' : 'none';
      if (m === 'roll') drawRoll(); else if (m === 'meas') drawMeas(); else drawArch();
    }
    rD.addEventListener('input', function () { t = 0; draw(); }); rN.addEventListener('input', draw);
    selM.addEventListener('change', function () { t = 0; draw(); });
    draw();
  }

  /* =====================================================================
     3.5 ΜΕΤΑΣΧΗΜΑΤΙΣΜΟΙ
     ===================================================================== */
  function reflP(P, A, B) { var d = [B[0] - A[0], B[1] - A[1]], L = d[0] * d[0] + d[1] * d[1], t = ((P[0] - A[0]) * d[0] + (P[1] - A[1]) * d[1]) / L, F = [A[0] + t * d[0], A[1] + t * d[1]]; return [2 * F[0] - P[0], 2 * F[1] - P[1]]; }
  function rotP(P, O, deg) { var a = -deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), x = P[0] - O[0], y = P[1] - O[1]; return [O[0] + x * c - y * s, O[1] + x * s + y * c]; } // deg > 0: αριστερόστροφα στην οθόνη
  function sgnArea(Q) { return K.area(Q.map(function (p) { return [p[0], -p[1]]; })); }
  function arrowLine(svg, p, q, col, w, dash) {
    K.mk('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: col, 'stroke-width': w || 2.5, 'stroke-dasharray': dash || null, 'pointer-events': 'none' }, svg);
    if (dist(p, q) > 8) arrowHead(svg, q, [q[0] - p[0], q[1] - p[1]], col);
  }
  var FLAG = [[0, 80], [0, -80], [70, -50], [10, -20]];
  var TPRE = [['σημαία', [[140, 320], [140, 160], [220, 200], [160, 230]]], ['τρίγωνο', [[120, 300], [240, 320], [160, 200]]], ['βέλος', [[100, 260], [180, 260], [180, 220], [240, 280], [180, 340], [180, 300], [100, 300]]]];
  var TNAMES = { axis: 'Αξονική συμμετρία', central: 'Κεντρική συμμετρία', trans: 'Μεταφορά', rot: 'Στροφή' };
  function TransformApp(root) {
    var VW = 640, VH = 420;
    var b1 = K.bar(root), lab = K.el('label', null, 'Μετασχηματισμός: ', b1), selT = K.el('select', null, null, lab);
    [['axis', 'Αξονική συμμετρία'], ['central', 'Κεντρική συμμετρία'], ['trans', 'Μεταφορά'], ['rot', 'Στροφή']].forEach(function (o) { K.el('option', null, o[1], selT).value = o[0]; });
    var gR = K.el('span', 'kt-group', null, b1), lA = K.el('label', null, 'Γωνία: ', gR), rA = K.el('input', 'kt-range', null, lA); rA.type = 'range'; rA.min = -180; rA.max = 180; rA.step = 5; rA.value = 90; var vA = K.el('b', null, '', lA);
    rA.addEventListener('input', function () { t = 1; draw(); });
    K.btn(b1, '▶ Δείξε την κίνηση', null, function () { play(); });
    var b2 = K.bar(root); K.el('span', null, 'Σχήμα: ', b2);
    TPRE.forEach(function (o) { K.btn(b2, o[0], null, function () { F = o[1].map(function (p) { return p.slice(); }); t = 1; draw(); }); });
    var chk = {};
    [['tr', 'Ίχνη (Α→Α′…)', true], ['me', 'Μετρήσεις', true]].forEach(function (o) { var l = K.el('label', 'kt-chk', null, b2), c = K.el('input', null, null, l); c.type = 'checkbox'; c.checked = o[2]; l.appendChild(document.createTextNode(' ' + o[1])); c.addEventListener('change', draw); chk[o[0]] = c; });
    var svg = K.board(root, VW, VH, 'Σχήμα και η εικόνα του μέσω αξονικής συμμετρίας, κεντρικής συμμετρίας, μεταφοράς ή στροφής');
    var inf = K.info(root);
    var F = TPRE[0][1].map(function (p) { return p.slice(); }), E1 = [340, 60], E2 = [340, 380], O = [320, 180], V0 = [80, 80], V1 = [280, 40], drag = null, t = 1, raf = null;
    function tr(P, tt) {
      var m = selT.value; tt = tt == null ? 1 : tt;
      if (m === 'axis') { var R = reflP(P, E1, E2); return [P[0] + (R[0] - P[0]) * tt, P[1] + (R[1] - P[1]) * tt]; }
      if (m === 'central') return rotP(P, O, 180 * tt);
      if (m === 'trans') return [P[0] + (V1[0] - V0[0]) * tt, P[1] + (V1[1] - V0[1]) * tt];
      return rotP(P, O, +rA.value * tt);
    }
    function play() { if (raf) cancelAnimationFrame(raf); var t0 = null; function st(ts) { if (t0 == null) t0 = ts; t = Math.min(1, (ts - t0) / 1600); draw(); if (t < 1) raf = requestAnimationFrame(st); else raf = null; } t = 0; raf = requestAnimationFrame(st); }
    function hnd(p, col, k, rr) { var c = K.mk('circle', { cx: p[0], cy: p[1], r: rr || 8, fill: col, stroke: '#fff', 'stroke-width': 2.5, style: 'cursor:move' }, svg); c.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; e.preventDefault(); e.ktHit = true; drag = { k: k }; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } }); }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      grid(svg, VW, VH, 20);
      var m = selT.value; gR.style.display = m === 'rot' ? '' : 'none'; vA.textContent = rA.value + '°';
      var I = F.map(function (p) { return tr(p, 1); }), M = F.map(function (p) { return tr(p, t); });
      // στοιχεία του μετασχηματισμού
      if (m === 'axis') { var tt = clipT(E1, E2, VW, VH), a = at(E1, E2, tt[0]), b = at(E1, E2, tt[1]); K.mk('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#6a4c93', 'stroke-width': 2.5 }, svg); K.txt(svg, E1[0] + 12, E1[1], 'ε', { 'font-size': 18, 'font-style': 'italic', 'font-weight': 700, fill: '#6a4c93' }); }
      if (m === 'trans') { arrowLine(svg, V0, V1, '#6a4c93', 3); K.txt(svg, (V0[0] + V1[0]) / 2, (V0[1] + V1[1]) / 2 - 10, 'v', { 'font-size': 18, 'font-style': 'italic', 'font-weight': 700, fill: '#6a4c93', 'text-anchor': 'middle' }); }
      if (m === 'central' || m === 'rot') { K.mk('circle', { cx: O[0], cy: O[1], r: 4, fill: '#6a4c93' }, svg); K.txt(svg, O[0] - 14, O[1] - 10, 'Ο', { 'font-size': 16, 'font-weight': 700, fill: '#6a4c93' }); }
      // ίχνη
      if (chk.tr.checked && t === 1) F.forEach(function (p, i) {
        var q = I[i], col = '#9aa3ad';
        if (m === 'axis') { K.mk('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: col, 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, svg); if (i === 0 && dist(p, q) > 20) { var f = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; rightMark(svg, f, p, E1[1] < E2[1] ? E1 : E2, 9, '#6a4c93'); ticks(svg, p, f, 1, '#6a4c93'); ticks(svg, f, q, 1, '#6a4c93'); } }
        else if (m === 'central') { K.mk('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: col, 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, svg); if (i === 0) { ticks(svg, p, O, 1, '#6a4c93'); ticks(svg, O, q, 1, '#6a4c93'); } }
        else if (m === 'trans') arrowLine(svg, p, q, '#b9a3d6', 1.5, '5 4');
        else { K.mk('line', { x1: O[0], y1: O[1], x2: p[0], y2: p[1], stroke: col, 'stroke-width': 1.2 }, svg); K.mk('line', { x1: O[0], y1: O[1], x2: q[0], y2: q[1], stroke: col, 'stroke-width': 1.2 }, svg); if (i === 0) { var R = dist(O, p); if (R > 10) { var s0 = mdir(O, p), sp = +rA.value, pts = arcPts(O, Math.min(R, 60), s0, sp); K.mk('polyline', { points: K.P(pts), fill: 'none', stroke: '#6a4c93', 'stroke-width': 2 }, svg); if (Math.abs(sp) > 8) arrowHead(svg, pts[pts.length - 1], [pts[pts.length - 1][0] - pts[pts.length - 2][0], pts[pts.length - 1][1] - pts[pts.length - 2][1]], '#6a4c93'); } } }
      });
      // αρχικό σχήμα και εικόνα
      var poly = K.mk('polygon', { points: K.P(F), fill: 'rgba(46,134,171,0.25)', stroke: '#2e86ab', 'stroke-width': 3, 'stroke-linejoin': 'round', style: 'cursor:grab' }, svg);
      poly.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; e.preventDefault(); var q = K.svgPt(svg, e); drag = { k: 'F', q: q, F0: F.map(function (p) { return p.slice(); }) }; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } });
      K.mk('polygon', { points: K.P(M), fill: 'rgba(224,122,0,0.25)', stroke: '#e07a00', 'stroke-width': 3, 'stroke-linejoin': 'round', 'pointer-events': 'none' }, svg);
      F.forEach(function (p, i) { K.txt(svg, p[0] - 12, p[1] - 8, QL.concat(['Ε', 'Ζ', 'Η'])[i], { 'font-size': 14, 'font-weight': 700, fill: '#1f5f8b', 'pointer-events': 'none' }); hnd(p, '#2e86ab', i, 6); });
      if (t === 1) I.forEach(function (p, i) { K.txt(svg, p[0] + 6, p[1] - 8, QL.concat(['Ε', 'Ζ', 'Η'])[i] + '′', { 'font-size': 14, 'font-weight': 700, fill: '#b35f00', 'pointer-events': 'none' }); });
      if (m === 'axis') { hnd(E1, '#6a4c93', 'E1'); hnd(E2, '#6a4c93', 'E2'); }
      if (m === 'trans') { hnd(V0, '#6a4c93', 'V0', 6); hnd(V1, '#6a4c93', 'V1'); }
      if (m === 'central' || m === 'rot') hnd(O, '#6a4c93', 'O');
      // μηνύματα
      var L = { axis: 'Κάθε σημείο και το συμμετρικό του ισαπέχουν από τον άξονα ε: ο ε είναι κάθετος στο ΑΑ′ και περνά από το μέσο του (μεσοκάθετος).', central: 'Το κέντρο Ο είναι το μέσο κάθε τμήματος ΑΑ′, ΒΒ′…: ΟΑ = ΟΑ′. Είναι το ίδιο με στροφή 180° γύρω από το Ο.', trans: 'Όλα τα σημεία μετακινήθηκαν κατά το ίδιο διάνυσμα v: ίδιο μήκος (' + cm(dist(V0, V1)) + ' cm), ίδια διεύθυνση, ίδια φορά. Τα ΑΑ′, ΒΒ′… είναι ίσα και παράλληλα.', rot: 'Κάθε σημείο γύρισε γύρω από το Ο κατά ' + Math.abs(+rA.value) + '° ' + (+rA.value >= 0 ? 'αριστερόστροφα' : 'δεξιόστροφα') + ': ΟΑ = ΟΑ′ και η γωνία ΑΟΑ′ = ' + Math.abs(+rA.value) + '°.' };
      var msg = L[m];
      if (chk.me.checked) {
        var e = [], n = F.length;
        e.push(QL[0] + QL[1] + ' = ' + cm(dist(F[0], F[1])) + ' cm και ' + QL[0] + '′' + QL[1] + '′ = ' + cm(dist(I[0], I[1])) + ' cm');
        var a0 = angAt(F[1], F[0], F[2]), a1 = angAt(I[1], I[0], I[2]);
        e.push('γωνία Β = ' + Math.round(a0) + '° και Β′ = ' + Math.round(a1) + '°');
        var keep = (sgnArea(F) > 0) === (sgnArea(I) > 0);
        msg += ' Μετρήσεις: ' + e.join(', ') + '. Η φορά Α→Β→Γ ' + (keep ? 'διατηρείται.' : 'αντιστράφηκε, όπως στον καθρέφτη!');
      }
      K.say(inf, msg);
    }
    svg.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var q = K.svgPt(svg, e), s = [Math.round(q[0] / 20) * 20, Math.round(q[1] / 20) * 20];
      s = [Math.max(10, Math.min(VW - 10, s[0])), Math.max(10, Math.min(VH - 10, s[1]))];
      if (drag.k === 'F') { var dx = Math.round((q[0] - drag.q[0]) / 20) * 20, dy = Math.round((q[1] - drag.q[1]) / 20) * 20; F = drag.F0.map(function (p) { return [p[0] + dx, p[1] + dy]; }); }
      else if (drag.k === 'E1') { if (dist(s, E2) > 20) E1 = s; } else if (drag.k === 'E2') { if (dist(s, E1) > 20) E2 = s; }
      else if (drag.k === 'O') O = s; else if (drag.k === 'V0') V0 = s; else if (drag.k === 'V1') V1 = s;
      else F[drag.k] = s;
      t = 1; draw();
    });
    function up() { drag = null; }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    selT.addEventListener('change', function () { t = 1; draw(); });
    var ex = K.bar(root); K.exportBar(ex, function () { return svg; }, 'metasximatismos', 'Μετασχηματισμός');
    draw();
  }

  /* ---- 14. Ποιος μετασχηματισμός; και Δύο συμμετρίες στη σειρά ---- */
  function ComposeApp(root) {
    var VW = 640, VH = 420;
    var b1 = K.bar(root), lab = K.el('label', null, 'Τρόπος: ', b1), selM = K.el('select', null, null, lab);
    [['guess', 'Ποιος μετασχηματισμός είναι;'], ['two', 'Δύο αξονικές συμμετρίες στη σειρά']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var gG = K.el('span', 'kt-group', null, b1), choice = [];
    [['axis', 'Αξονική'], ['central', 'Κεντρική'], ['trans', 'Μεταφορά'], ['rot90', 'Στροφή 90°']].forEach(function (o) { choice.push(K.btn(gG, o[1], null, function () { pick(o[0]); })); });
    K.btn(gG, 'Νέο →', null, function () { newQ(); });
    var svg = K.board(root, VW, VH, 'Ένα σχήμα και η εικόνα του: ποιος μετασχηματισμός τα συνδέει; Ή: σύνθεση δύο αξονικών συμμετριών');
    var inf = K.info(root);
    var Q = null, ans = null, score = [0, 0], shown = false, drag = null;
    var A1 = [240, 40], A2 = [240, 380], B1 = [360, 40], B2 = [360, 380], Fm = [[140, 280], [140, 140], [200, 170], [150, 200]];
    function rnd(a, b) { return a + Math.random() * (b - a); }
    function inside(P) { return P.every(function (p) { return p[0] > 30 && p[0] < VW - 30 && p[1] > 30 && p[1] < VH - 30; }); }
    function newQ() {
      for (var k = 0; k < 200; k++) {
        var c = [rnd(160, 480), rnd(130, 290)], s = rnd(0.7, 1.1), r0 = rnd(0, 360), mir = Math.random() < 0.5;
        var F = FLAG.map(function (p) { var q = [p[0] * s * (mir ? -1 : 1), p[1] * s]; q = rotP(q, [0, 0], r0); return [c[0] + q[0], c[1] + q[1]]; });
        var types = ['axis', 'central', 'trans', 'rot90'], ty = types[Math.floor(Math.random() * 4)], I, par;
        if (ty === 'axis') { var th = rnd(0, 180), P0 = [c[0] + rnd(60, 140) * (Math.random() < 0.5 ? -1 : 1), c[1] + rnd(-40, 40)], P1 = mpt(P0, th, 100); I = F.map(function (p) { return reflP(p, P0, P1); }); par = { a: P0, b: P1 }; if (Math.min.apply(null, F.map(function (p) { return Math.abs(((p[0] - P0[0]) * (P1[1] - P0[1]) - (p[1] - P0[1]) * (P1[0] - P0[0])) / 100); })) < 15) continue; }
        else if (ty === 'central') { var O = [c[0] + rnd(-120, 120), c[1] + rnd(-60, 60)]; if (dist(O, c) < 70) continue; I = F.map(function (p) { return rotP(p, O, 180); }); par = { o: O }; }
        else if (ty === 'trans') { var v = mpt([0, 0], rnd(0, 360), rnd(150, 260)); I = F.map(function (p) { return [p[0] + v[0], p[1] + v[1]]; }); par = { v: v, c: c }; }
        else { var O2 = [c[0] + rnd(-120, 120), c[1] + rnd(-80, 80)], sg = Math.random() < 0.5 ? 90 : -90; if (dist(O2, c) < 80) continue; I = F.map(function (p) { return rotP(p, O2, sg); }); par = { o: O2, a: sg }; }
        if (!inside(F) || !inside(I)) continue;
        // να μην επικαλύπτονται πολύ
        var ci = K.centroid ? null : null, cf = F.reduce(function (s, p) { return [s[0] + p[0] / 4, s[1] + p[1] / 4]; }, [0, 0]), cI = I.reduce(function (s, p) { return [s[0] + p[0] / 4, s[1] + p[1] / 4]; }, [0, 0]);
        if (dist(cf, cI) < 120) continue;
        Q = { F: F, I: I, ty: ty, par: par }; break;
      }
      shown = false; draw();
    }
    function pick(k) {
      if (!Q || shown) return; score[1]++; shown = true;
      var ok = k === Q.ty;
      if (ok) score[0]++;
      var why = { axis: 'Η μπλε σημαία «γύρισε ανάποδα», όπως σε καθρέφτη: η φορά της αλλάζει. Μόνο η αξονική συμμετρία το κάνει αυτό.', central: 'Η σημαία είναι «ανάποδα» (στροφή 180°) και το Ο είναι το μέσο κάθε τμήματος ΑΑ′.', trans: 'Η σημαία κοιτάζει προς την ίδια κατεύθυνση: όλα τα σημεία μετακινήθηκαν το ίδιο.', rot90: 'Η σημαία γύρισε κατά ένα τέταρτο της στροφής γύρω από το Ο, και η φορά της δεν άλλαξε.' };
      K.say(inf, (ok ? 'Σωστά! ' : 'Όχι: ήταν ' + { axis: 'αξονική συμμετρία', central: 'κεντρική συμμετρία', trans: 'μεταφορά', rot90: 'στροφή 90°' }[Q.ty] + '. ') + why[Q.ty] + ' Σκορ: ' + score[0] + ' / ' + score[1] + '.', ok ? 'ok' : 'warn');
      draw(true);
    }
    function flagDraw(P, fill, stroke, lab) {
      K.mk('polygon', { points: K.P(P), fill: fill, stroke: stroke, 'stroke-width': 3, 'stroke-linejoin': 'round' }, svg);
      K.mk('circle', { cx: P[0][0], cy: P[0][1], r: 5, fill: stroke }, svg);
      if (lab) K.txt(svg, P[0][0] + 8, P[0][1] + 16, lab, { 'font-size': 14, 'font-weight': 700, fill: stroke });
    }
    function draw(keep) {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      grid(svg, VW, VH, 20);
      var m = selM.value; gG.style.display = m === 'guess' ? '' : 'none';
      if (m === 'guess') {
        if (!Q) newQ();
        choice.forEach(function (b) { b.disabled = shown; });
        if (shown) {
          var p = Q.par;
          if (Q.ty === 'axis') { var tt = clipT(p.a, p.b, VW, VH), a = at(p.a, p.b, tt[0]), b = at(p.a, p.b, tt[1]); K.mk('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#6a4c93', 'stroke-width': 2.5 }, svg); }
          else if (Q.ty === 'trans') arrowLine(svg, Q.F[0], Q.I[0], '#6a4c93', 3);
          else { K.mk('circle', { cx: p.o[0], cy: p.o[1], r: 5, fill: '#6a4c93' }, svg); K.txt(svg, p.o[0] + 8, p.o[1] - 8, 'Ο', { 'font-size': 15, 'font-weight': 700, fill: '#6a4c93' }); }
          Q.F.forEach(function (f, i) { K.mk('line', { x1: f[0], y1: f[1], x2: Q.I[i][0], y2: Q.I[i][1], stroke: '#b9a3d6', 'stroke-width': 1.4, 'stroke-dasharray': '4 4' }, svg); });
        }
        flagDraw(Q.F, 'rgba(46,134,171,0.3)', '#2e86ab', 'Α'); flagDraw(Q.I, 'rgba(224,122,0,0.3)', '#e07a00', 'Α′');
        if (!shown && !keep) K.say(inf, 'Η πορτοκαλί σημαία είναι η εικόνα της μπλε. Ποιος μετασχηματισμός τη δημιούργησε; Κοίτα αν «γύρισε ανάποδα» και πού πήγε η κορυφή Α. Σκορ: ' + score[0] + ' / ' + score[1] + '.');
        return;
      }
      // δύο συμμετρίες στη σειρά
      [[A1, A2, 'ε₁'], [B1, B2, 'ε₂']].forEach(function (ax, k) { var tt = clipT(ax[0], ax[1], VW, VH), a = at(ax[0], ax[1], tt[0]), b = at(ax[0], ax[1], tt[1]); K.mk('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: k ? '#4f9a6e' : '#6a4c93', 'stroke-width': 2.5 }, svg); K.txt(svg, ax[0][0] + 10, ax[0][1] + 4, ax[2], { 'font-size': 17, 'font-style': 'italic', 'font-weight': 700, fill: k ? '#4f9a6e' : '#6a4c93' }); });
      var F1 = Fm.map(function (p) { return reflP(p, A1, A2); }), F2 = F1.map(function (p) { return reflP(p, B1, B2); });
      var d1 = [A2[0] - A1[0], A2[1] - A1[1]], d2 = [B2[0] - B1[0], B2[1] - B1[1]], cr = (d1[0] * d2[1] - d1[1] * d2[0]) / (Math.hypot(d1[0], d1[1]) * Math.hypot(d2[0], d2[1])), msg;
      flagDraw(Fm, 'rgba(46,134,171,0.3)', '#2e86ab', 'Σ');
      flagDraw(F1, 'rgba(106,76,147,0.12)', '#b9a3d6', 'Σ′');
      flagDraw(F2, 'rgba(224,122,0,0.3)', '#e07a00', 'Σ″');
      if (Math.abs(cr) < 0.012) {
        var v = [F2[0][0] - Fm[0][0], F2[0][1] - Fm[0][1]], dd = Math.abs(((B1[0] - A1[0]) * d1[1] - (B1[1] - A1[1]) * d1[0]) / Math.hypot(d1[0], d1[1]));
        arrowLine(svg, Fm[0], F2[0], '#b35f00', 3);
        msg = 'Οι άξονες είναι παράλληλοι: το Σ″ είναι <b>μεταφορά</b> του Σ, κάθετα στους άξονες, κατά ' + cm(Math.hypot(v[0], v[1])) + ' cm, δηλαδή το διπλάσιο της απόστασης των αξόνων (' + cm(dd) + ' cm).';
      } else {
        var Kp = lineX(A1, A2, B1, B2), ang = nrm(mdir(Kp, F2[0]) - mdir(Kp, Fm[0])); if (ang > 180) ang -= 360;
        var ax = Math.acos(Math.min(1, Math.abs((d1[0] * d2[0] + d1[1] * d2[1]) / (Math.hypot(d1[0], d1[1]) * Math.hypot(d2[0], d2[1]))))) * 180 / Math.PI;
        if (Kp[0] > -50 && Kp[0] < VW + 50 && Kp[1] > -50 && Kp[1] < VH + 50) { K.mk('circle', { cx: Kp[0], cy: Kp[1], r: 5, fill: '#b35f00' }, svg); K.txt(svg, Kp[0] + 8, Kp[1] - 8, 'Κ', { 'font-size': 15, 'font-weight': 700, fill: '#b35f00' }); var R = Math.min(dist(Kp, Fm[0]), 90); if (R > 15) { var pts = arcPts(Kp, R, mdir(Kp, Fm[0]), ang); K.mk('polyline', { points: K.P(pts), fill: 'none', stroke: '#b35f00', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, svg); } }
        msg = 'Οι άξονες τέμνονται στο Κ με γωνία ' + Math.round(ax) + '°: το Σ″ είναι <b>στροφή</b> του Σ γύρω από το Κ κατά ' + Math.round(Math.abs(ang)) + '° (' + (ang >= 0 ? 'αριστερόστροφα' : 'δεξιόστροφα') + '), δηλαδή το διπλάσιο της γωνίας των αξόνων.' + (Math.abs(Math.abs(ang) - 180) < 1 ? ' Οι άξονες είναι κάθετοι: η στροφή 180° είναι κεντρική συμμετρία!' : '');
      }
      [A1, A2, B1, B2].forEach(function (p, i) { var c = K.mk('circle', { cx: p[0], cy: p[1], r: 8, fill: i < 2 ? '#6a4c93' : '#4f9a6e', stroke: '#fff', 'stroke-width': 2.5, style: 'cursor:move' }, svg); c.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; e.preventDefault(); drag = i; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } }); });
      inf.innerHTML = 'Η μπλε σημαία Σ καθρεφτίζεται στον ε₁ (γίνεται Σ′) και μετά στον ε₂ (γίνεται Σ″). ' + msg + ' Σύρε τις τελείες των αξόνων.'; inf.className = 'kt-info';
    }
    svg.addEventListener('pointermove', function (e) {
      if (drag == null) return;
      var q = K.svgPt(svg, e), s = [Math.max(10, Math.min(VW - 10, Math.round(q[0] / 20) * 20)), Math.max(10, Math.min(VH - 10, Math.round(q[1] / 20) * 20))];
      var P = [A1, A2, B1, B2], other = P[drag % 2 ? drag - 1 : drag + 1]; if (dist(s, other) < 20) return;
      P[drag][0] = s[0]; P[drag][1] = s[1]; draw();
    });
    function up() { drag = null; }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    selM.addEventListener('change', function () { draw(); });
    newQ();
  }

  /* ---- 15. Συμμετρίες σχημάτων ---- */
  function regPoly(n, r, a0) { var p = []; for (var i = 0; i < n; i++) p.push(mpt([0, 0], (a0 == null ? 90 : a0) + 360 * i / n, r)); return p; }
  function rotCopies(blade, n) { var out = []; for (var i = 0; i < n; i++) out.push(blade.map(function (p) { return rotP(p, [0, 0], 360 * i / n); })); return out; }
  var SYMF = [
    ['Η', [[[-60, -80], [-30, -80], [-30, -15], [30, -15], [30, -80], [60, -80], [60, 80], [30, 80], [30, 15], [-30, 15], [-30, 80], [-60, 80]]]],
    ['Ν', [[[-60, 80], [-60, -80], [-30, -80], [30, 30], [30, -80], [60, -80], [60, 80], [30, 80], [-30, -30], [-30, 80]]]],
    ['Ζ', [[[-60, -80], [60, -80], [60, -50], [-20, 50], [60, 50], [60, 80], [-60, 80], [-60, 50], [20, -50], [-60, -50]]]],
    ['Τ', [[[-60, -80], [60, -80], [60, -50], [15, -50], [15, 80], [-15, 80], [-15, -50], [-60, -50]]]],
    ['Ε', [[[-50, -80], [50, -80], [50, -50], [-20, -50], [-20, -15], [30, -15], [30, 15], [-20, 15], [-20, 50], [50, 50], [50, 80], [-50, 80]]]],
    ['Χ', [[[-60, -80], [-25, -80], [0, -35], [25, -80], [60, -80], [20, 0], [60, 80], [25, 80], [0, 35], [-25, 80], [-60, 80], [-20, 0]]]],
    ['παραλληλόγραμμο', [[[-90, 50], [30, 50], [90, -50], [-30, -50]]]],
    ['ορθογώνιο', [[[-100, -55], [100, -55], [100, 55], [-100, 55]]]],
    ['ρόμβος', [[[0, -95], [60, 0], [0, 95], [-60, 0]]]],
    ['τετράγωνο', [[[-75, -75], [75, -75], [75, 75], [-75, 75]]]],
    ['ισοσκελές τραπέζιο', [[[-50, -55], [50, -55], [100, 55], [-100, 55]]]],
    ['δελτοειδές', [[[0, -95], [60, -35], [0, 95], [-60, -35]]]],
    ['ισόπλευρο τρίγωνο', [regPoly(3, 100)]],
    ['κανονικό πεντάγωνο', [regPoly(5, 100)]],
    ['κανονικό εξάγωνο', [regPoly(6, 100)]],
    ['ανεμόμυλος', rotCopies([[6, 0], [100, 0], [100, -50]], 4)],
    ['τρισκελές', rotCopies([[8, 6], [105, 6], [85, -40], [20, -14]], 3)],
    ['κύκλος', [regPoly(120, 95)]]
  ];
  function symInfo(polys, circle) {
    if (circle) return { axes: Infinity, axList: [], center: true, order: Infinity };
    var pts = []; polys.forEach(function (p) { pts = pts.concat(p); });
    function same(A) { return A.every(function (a) { return pts.some(function (b) { return Math.abs(a[0] - b[0]) < 0.6 && Math.abs(a[1] - b[1]) < 0.6; }); }); }
    var axList = []; for (var th = 0; th < 180; th += 0.5) { var B = mpt([0, 0], th, 100); if (same(pts.map(function (p) { return reflP(p, [0, 0], B); }))) axList.push(th); }
    var order = 1; for (var a = 1; a <= 180; a += 1) { if (360 % a === 0 && same(pts.map(function (p) { return rotP(p, [0, 0], a); }))) { order = 360 / a; break; } }
    return { axes: axList.length, axList: axList, center: same(pts.map(function (p) { return rotP(p, [0, 0], 180); })), order: order };
  }
  function SymFigApp(root) {
    var VW = 640, VH = 380, C = [320, 190], SC = 1.45;
    var b1 = K.bar(root), lab = K.el('label', null, 'Σχήμα: ', b1), selF = K.el('select', null, null, lab);
    SYMF.forEach(function (f, i) { K.el('option', null, f[0], selF).value = String(i); });
    var lR = K.el('label', null, ' Στρίψε κατά: ', b1), selR = K.el('select', null, null, lR);
    [180, 90, 120, 72, 60, 45].forEach(function (a) { K.el('option', null, a + '°', selR).value = String(a); });
    K.btn(b1, '↻ Στρίψε', null, function () { anim('rot'); });
    var b2 = K.bar(root), lA = K.el('label', null, 'Ευθεία δίπλωσης: ', b2), rA = K.el('input', 'kt-range', null, lA); rA.type = 'range'; rA.min = 0; rA.max = 179; rA.step = 1; rA.value = 90; var vA = K.el('b', null, '', lA);
    rA.addEventListener('input', function () { tA = 0; draw(); });
    K.btn(b2, '⇋ Δίπλωσε', null, function () { anim('fold'); });
    var lS = K.el('label', 'kt-chk', null, b2), cS = K.el('input', null, null, lS); cS.type = 'checkbox'; lS.appendChild(document.createTextNode(' Δείξε όλες τις συμμετρίες')); cS.addEventListener('change', draw);
    var svg = K.board(root, VW, VH, 'Σχήμα που στρίβει γύρω από το κέντρο του ή διπλώνει σε μια ευθεία, για να βρούμε άξονες και κέντρο συμμετρίας');
    var inf = K.info(root);
    var q = K.el('div', 'kt-bar k3-symq', null, root);
    K.el('span', null, 'Οι απαντήσεις μου: άξονες ', q); var iAx = K.el('input', 'kt-input kt-num', null, q); iAx.type = 'text'; iAx.size = 3; iAx.placeholder = 'π.χ. 2';
    K.el('span', null, ' κέντρο συμμετρίας ', q); var sC = K.el('select', null, null, q); [['', '—'], ['1', 'ναι'], ['0', 'όχι']].forEach(function (o) { K.el('option', null, o[1], sC).value = o[0]; });
    K.btn(q, 'Έλεγχος ✓', null, check);
    var tbl = K.el('table', 'kt-table', null, root), done = {};
    var info = SYMF.map(function (f) { return symInfo(f[1].map(function (p) { return p.map(function (x) { return [x[0], x[1]]; }); }), f[0] === 'κύκλος'); });
    var tR = 0, tA = 0, mode = null, raf = null;
    function cur() { return SYMF[+selF.value]; }
    function W(p) { return [C[0] + p[0] * SC, C[1] + p[1] * SC]; }
    function anim(k) { if (raf) cancelAnimationFrame(raf); mode = k; var t0 = null; function st(ts) { if (t0 == null) t0 = ts; var tt = Math.min(1, (ts - t0) / 1400); if (k === 'rot') tR = tt; else tA = tt; draw(); if (tt < 1) raf = requestAnimationFrame(st); else { raf = null; result(k); } } raf = requestAnimationFrame(st); }
    function result(k) {
      var I = info[+selF.value], f = cur(), ok;
      if (k === 'rot') { var a = +selR.value; ok = f[0] === 'κύκλος' || (360 % a === 0 && I.order % (360 / a) === 0); K.say(inf, ok ? 'Συμπίπτει με τον εαυτό του! Το σχήμα έχει στροφική συμμετρία ' + a + '°' + (a === 180 ? ': το κέντρο του είναι κέντρο συμμετρίας.' : '.') : 'Δεν συμπίπτει: η πορτοκαλί εικόνα είναι διαφορετική από το σχήμα. ' + (a === 180 ? 'Άρα το σχήμα δεν έχει κέντρο συμμετρίας.' : 'Δοκίμασε άλλη γωνία.'), ok ? 'ok' : 'warn'); }
      else { var th = +rA.value; ok = f[0] === 'κύκλος' || I.axList.some(function (x) { return Math.abs(x - th) < 0.8 || Math.abs(x - th) > 179.2; }); K.say(inf, ok ? 'Τα δύο μισά συμπίπτουν: η ευθεία είναι άξονας συμμετρίας!' : 'Τα δύο μισά δεν συμπίπτουν: αυτή η ευθεία δεν είναι άξονας συμμετρίας. Γύρισε τον ρυθμιστή.', ok ? 'ok' : 'warn'); }
    }
    function check() {
      var I = info[+selF.value], f = cur(), a = String(iAx.value).trim(), axOk = f[0] === 'κύκλος' ? /^(∞|άπειρ|απειρ|inf)/i.test(a) : +a === I.axes && a !== '', cOk = sC.value !== '' && (sC.value === '1') === I.center;
      if (axOk && cOk) { done[+selF.value] = 1; paint(); }
      K.say(inf, (axOk ? '✓ Άξονες: σωστά. ' : '✗ Άξονες: όχι ακριβώς. ') + (cOk ? '✓ Κέντρο: σωστά.' : '✗ Κέντρο: ξαναδοκίμασε με στροφή 180°.') + (axOk && cOk ? ' Το σχήμα μπήκε στον πίνακα!' : ''), axOk && cOk ? 'ok' : 'warn');
    }
    function paint() {
      K.clear(tbl); var ks = Object.keys(done); if (!ks.length) { tbl.style.display = 'none'; return; } tbl.style.display = '';
      var h = K.el('tr', null, null, tbl); ['Σχήμα', 'Άξονες συμμετρίας', 'Κέντρο συμμετρίας', 'Στροφική συμμετρία'].forEach(function (s) { K.el('th', null, s, h); });
      ks.map(Number).sort(function (a, b) { return a - b; }).forEach(function (i) { var I = info[i], tr = K.el('tr', null, null, tbl); [SYMF[i][0], I.axes === Infinity ? 'άπειροι' : String(I.axes), I.center ? 'ναι' : 'όχι', I.order === Infinity ? 'κάθε γωνία' : I.order > 1 ? (360 / I.order) + '° (τάξης ' + I.order + ')' : 'όχι'].forEach(function (s) { K.el('td', null, s, tr); }); });
    }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      grid(svg, VW, VH, 20);
      var f = cur(), I = info[+selF.value]; vA.textContent = rA.value + '°';
      f[1].forEach(function (p) { K.mk('polygon', { points: K.P(p.map(W)), fill: 'rgba(46,134,171,0.3)', stroke: '#2e86ab', 'stroke-width': 3, 'stroke-linejoin': 'round' }, svg); });
      if (cS.checked) {
        if (f[0] === 'κύκλος') { for (var k = 0; k < 12; k++) { var a = mpt(C, k * 15, 160), b = mpt(C, k * 15 + 180, 160); K.mk('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#6a4c93', 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }, svg); } }
        else I.axList.forEach(function (th) { var a = mpt(C, th, 175), b = mpt(C, th + 180, 175); K.mk('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#6a4c93', 'stroke-width': 2, 'stroke-dasharray': '7 5' }, svg); });
        if (I.center) { K.mk('circle', { cx: C[0], cy: C[1], r: 6, fill: '#d1495b', stroke: '#fff', 'stroke-width': 2 }, svg); }
      }
      // η ευθεία δίπλωσης
      var th = +rA.value, a1 = mpt(C, th, 180), a2 = mpt(C, th + 180, 180);
      K.mk('line', { x1: a1[0], y1: a1[1], x2: a2[0], y2: a2[1], stroke: '#4f9a6e', 'stroke-width': 1.8 }, svg);
      K.mk('circle', { cx: C[0], cy: C[1], r: 3.5, fill: '#23262b' }, svg);
      // κινούμενο αντίγραφο
      if (mode === 'rot' && tR > 0) f[1].forEach(function (p) { K.mk('polygon', { points: K.P(p.map(function (x) { return W(rotP(x, [0, 0], +selR.value * tR)); })), fill: 'rgba(224,122,0,0.3)', stroke: '#e07a00', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, svg); });
      if (mode === 'fold' && tA > 0) { var B = mpt([0, 0], th, 100); f[1].forEach(function (p) { K.mk('polygon', { points: K.P(p.map(function (x) { var r = reflP(x, [0, 0], B); return W([x[0] + (r[0] - x[0]) * tA, x[1] + (r[1] - x[1]) * tA]); })), fill: 'rgba(224,122,0,0.3)', stroke: '#e07a00', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, svg); }); }
      if (!raf && !(mode && (tR === 1 || tA === 1))) K.say(inf, 'Πόσους άξονες συμμετρίας έχει το σχήμα «' + f[0] + '»; Έχει κέντρο συμμετρίας; Γύρισε την πράσινη ευθεία και πάτα «Δίπλωσε» για να ελέγξεις έναν άξονα, ή πάτα «Στρίψε 180°» για το κέντρο. Μετά γράψε τις απαντήσεις σου.');
    }
    selF.addEventListener('change', function () { tR = tA = 0; mode = null; iAx.value = ''; sC.value = ''; draw(); });
    selR.addEventListener('change', function () { tR = 0; draw(); });
    paint(); draw();
  }

  /* =====================================================================
     3.6 ΜΕΤΡΗΣΗ
     ===================================================================== */
  /* ---- 16. Περίμετρος και εμβαδόν σε πλέγμα ---- */
  var PA_CHAL = [
    ['Φτιάξε σχήμα με εμβαδόν 12 cm² και περίμετρο 16 cm.', function (a, p) { return a === 12 && p === 16; }],
    ['Εμβαδόν 12 cm²: φτιάξε το σχήμα με τη ΜΙΚΡΟΤΕΡΗ δυνατή περίμετρο.', function (a, p) { return a === 12 && p === 14; }],
    ['Εμβαδόν 12 cm²: φτιάξε το σχήμα με τη ΜΕΓΑΛΥΤΕΡΗ δυνατή περίμετρο.', function (a, p) { return a === 12 && p === 26; }],
    ['Περίμετρος 12 cm: φτιάξε το σχήμα με το ΜΕΓΑΛΥΤΕΡΟ δυνατό εμβαδόν.', function (a, p) { return p === 12 && a === 9; }],
    ['Φτιάξε δύο διαφορετικά σχήματα με περίμετρο 18 cm: ένα με εμβαδόν 8 και ένα με εμβαδόν 20.', null],
    ['Φτιάξε ένα σχήμα με «τρύπα», με εμβαδόν 8 cm² και περίμετρο 16 cm.', function (a, p, holes) { return a === 8 && p === 16 && holes; }]
  ];
  function PerimAreaApp(root) {
    var VW = 640, VH = 380, CS = 30, NX = 20, NY = 12, OX = 20, OY = 10;
    var b1 = K.bar(root), lab = K.el('label', null, 'Τρόπος: ', b1), selM = K.el('select', null, null, lab);
    [['grid', 'Χτίσε σχήματα με τετραγωνάκια'], ['fence', 'Ο φράχτης: ίδια περίμετρος, άλλο εμβαδόν']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var gG = K.el('span', 'kt-group', null, b1), lC = K.el('label', null, 'Πρόκληση: ', gG), selC = K.el('select', null, null, lC);
    K.el('option', null, '— ελεύθερα —', selC).value = '-1';
    PA_CHAL.forEach(function (c, i) { K.el('option', null, (i + 1) + '. ' + c[0], selC).value = String(i); });
    K.btn(gG, 'Καθάρισε', null, function () { cells = {}; seen = {}; draw(); });
    var gF = K.el('span', 'kt-group', null, b1), lP = K.el('label', null, 'Περίμετρος: ', gF), rP = K.el('input', 'kt-range', null, lP); rP.type = 'range'; rP.min = 8; rP.max = 32; rP.step = 2; rP.value = 20; var vP = K.el('b', null, '', lP);
    var lW = K.el('label', null, ' Μήκος: ', gF), rW = K.el('input', 'kt-range', null, lW); rW.type = 'range'; rW.min = 1; rW.max = 9; rW.step = 1; rW.value = 2; var vW = K.el('b', null, '', lW);
    rP.addEventListener('input', draw); rW.addEventListener('input', draw);
    var goal = K.el('div', 'kt-goal', null, root);
    var svg = K.board(root, VW, VH, 'Τετραγωνισμένο πλέγμα με τετράγωνα του 1 cm²: περίμετρος και εμβαδόν σχημάτων');
    var inf = K.info(root);
    var cells = {}, paint = null, seen = {};
    [[5, 4], [6, 4], [7, 4], [5, 5], [6, 5], [7, 5]].forEach(function (c) { cells[c[0] + ',' + c[1]] = 1; });
    function key(i, j) { return i + ',' + j; }
    function stats() {
      var a = 0, p = 0, ks = Object.keys(cells);
      ks.forEach(function (k) { var c = k.split(',').map(Number); a++; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { if (!cells[key(c[0] + d[0], c[1] + d[1])]) p++; }); });
      // συνεκτικότητα
      var comp = 0, vis = {};
      ks.forEach(function (k) { if (vis[k]) return; comp++; var st = [k]; vis[k] = 1; while (st.length) { var c = st.pop().split(',').map(Number); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var kk = key(c[0] + d[0], c[1] + d[1]); if (cells[kk] && !vis[kk]) { vis[kk] = 1; st.push(kk); } }); } });
      // τρύπες: κενά κελιά που δεν φτάνουν στο όριο
      var out = {}, st2 = []; for (var i = -1; i <= NX; i++) for (var j = -1; j <= NY; j++) if (i < 0 || j < 0 || i >= NX || j >= NY) { out[key(i, j)] = 1; st2.push([i, j]); }
      while (st2.length) { var c2 = st2.pop(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var x = c2[0] + d[0], y = c2[1] + d[1], kk = key(x, y); if (x < -1 || y < -1 || x > NX || y > NY || out[kk] || cells[kk]) return; out[kk] = 1; st2.push([x, y]); }); }
      var holes = false; for (i = 0; i < NX; i++) for (j = 0; j < NY; j++) if (!cells[key(i, j)] && !out[key(i, j)]) holes = true;
      return { a: a, p: p, comp: comp, holes: holes };
    }
    function drawGrid() {
      for (var i = 0; i <= NX; i++) K.mk('line', { x1: OX + i * CS, y1: OY, x2: OX + i * CS, y2: OY + NY * CS, stroke: '#cfcfcf' }, svg);
      for (var j = 0; j <= NY; j++) K.mk('line', { x1: OX, y1: OY + j * CS, x2: OX + NX * CS, y2: OY + j * CS, stroke: '#cfcfcf' }, svg);
    }
    function drawCells(C, col) {
      Object.keys(C).forEach(function (k) { var c = k.split(',').map(Number); K.mk('rect', { x: OX + c[0] * CS, y: OY + c[1] * CS, width: CS, height: CS, fill: col || 'rgba(242,204,143,0.8)', stroke: '#e0b96a', 'pointer-events': 'none' }, svg); });
      Object.keys(C).forEach(function (k) {
        var c = k.split(',').map(Number), x = OX + c[0] * CS, y = OY + c[1] * CS;
        if (!C[key(c[0], c[1] - 1)]) K.mk('line', { x1: x, y1: y, x2: x + CS, y2: y, stroke: '#d1495b', 'stroke-width': 3.5, 'stroke-linecap': 'round', 'pointer-events': 'none' }, svg);
        if (!C[key(c[0], c[1] + 1)]) K.mk('line', { x1: x, y1: y + CS, x2: x + CS, y2: y + CS, stroke: '#d1495b', 'stroke-width': 3.5, 'stroke-linecap': 'round', 'pointer-events': 'none' }, svg);
        if (!C[key(c[0] - 1, c[1])]) K.mk('line', { x1: x, y1: y, x2: x, y2: y + CS, stroke: '#d1495b', 'stroke-width': 3.5, 'stroke-linecap': 'round', 'pointer-events': 'none' }, svg);
        if (!C[key(c[0] + 1, c[1])]) K.mk('line', { x1: x + CS, y1: y, x2: x + CS, y2: y + CS, stroke: '#d1495b', 'stroke-width': 3.5, 'stroke-linecap': 'round', 'pointer-events': 'none' }, svg);
      });
    }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      var m = selM.value; gG.style.display = m === 'grid' ? '' : 'none'; gF.style.display = m === 'fence' ? '' : 'none';
      if (m === 'fence') goal.style.display = 'none';
      drawGrid();
      if (m === 'grid') {
        drawCells(cells);
        var s = stats(), ci = +selC.value;
        goal.style.display = ci < 0 ? 'none' : ''; if (ci >= 0) goal.textContent = 'Πρόκληση ' + (ci + 1) + ': ' + PA_CHAL[ci][0];
        var txt = 'Εμβαδόν: ' + s.a + ' cm² (όσα τα τετραγωνάκια) · Περίμετρος: ' + s.p + ' cm (οι κόκκινες πλευρές).', cls = '';
        if (s.comp > 1) { txt += ' Προσοχή: το σχήμα έχει ' + s.comp + ' ξεχωριστά κομμάτια.'; cls = 'warn'; }
        if (s.holes) txt += ' Το σχήμα έχει τρύπα: και οι πλευρές της τρύπας μετρούν στην περίμετρο!';
        if (ci >= 0 && s.comp === 1) {
          if (ci === 4) { if (s.p === 18 && (s.a === 8 || s.a === 20)) { seen[s.a] = 1; txt += seen[8] && seen[20] ? ' Τα βρήκες και τα δύο! Ίδια περίμετρος, πολύ διαφορετικό εμβαδόν.' : ' Το ένα από τα δύο! Τώρα φτιάξε το άλλο.'; cls = 'ok'; } }
          else if (PA_CHAL[ci][1](s.a, s.p, s.holes)) { txt += ' Πέτυχες την πρόκληση!'; cls = 'ok'; }
        }
        K.say(inf, txt, cls);
        return;
      }
      // φράχτης
      var P = +rP.value, half = P / 2; rW.max = half - 1; if (+rW.value > half - 1) rW.value = half - 1;
      var w = +rW.value, h = half - w, C = {}; vP.textContent = P + ' cm'; vW.textContent = w + ' cm';
      for (var i = 0; i < w; i++) for (var j = 0; j < h; j++) C[key(1 + i, 1 + j)] = 1;
      drawCells(C);
      K.txt(svg, OX + CS * (1 + w / 2), OY + CS - 6, w + ' cm', { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: '#1f5f8b' });
      K.txt(svg, OX + CS * (1 + w) + 6, OY + CS * (1 + h / 2), h + ' cm', { 'font-size': 13, 'font-weight': 700, fill: '#1f5f8b' });
      // διάγραμμα εμβαδού
      var gx = 380, gy = 330, gw = 240, gh = 260, maxA = (half / 2) * (half / 2);
      K.mk('rect', { x: gx - 10, y: gy - gh - 20, width: gw + 20, height: gh + 50, fill: '#fff', stroke: '#cfcfcf' }, svg);
      K.mk('line', { x1: gx, y1: gy, x2: gx + gw, y2: gy, stroke: '#23262b' }, svg); K.mk('line', { x1: gx, y1: gy, x2: gx, y2: gy - gh, stroke: '#23262b' }, svg);
      K.txt(svg, gx + gw, gy + 16, 'μήκος', { 'text-anchor': 'end', 'font-size': 11, fill: '#5d6470' }); K.txt(svg, gx + 4, gy - gh - 6, 'εμβαδόν', { 'font-size': 11, fill: '#5d6470' });
      for (var k = 1; k < half; k++) {
        var A = k * (half - k), x = gx + k * gw / half, y = gy - A / maxA * (gh - 10);
        K.mk('rect', { x: x - 5, y: y, width: 10, height: gy - y, fill: k === w ? '#d1495b' : '#f2cc8f' }, svg);
        if (half <= 12 || k % 2 === 0) K.txt(svg, x, gy + 13, String(k), { 'text-anchor': 'middle', 'font-size': 9 });
      }
      var sq = w === h;
      K.say(inf, 'Ορθογώνιο ' + w + ' × ' + h + ': περίμετρος ' + P + ' cm, εμβαδόν ' + (w * h) + ' cm². Με τον ίδιο φράχτη (ίδια περίμετρο) κλείνουμε πολύ διαφορετικά εμβαδά!' + (sq ? ' Είναι τετράγωνο: το μεγαλύτερο εμβαδόν!' : half % 2 === 0 ? '' : ' (Με αυτή την περίμετρο δεν γίνεται τετράγωνο με ακέραιες πλευρές· το μεγαλύτερο εμβαδόν το δίνει το «σχεδόν τετράγωνο».)'), sq ? 'ok' : '');
    }
    function cellAt(e) { var q = K.svgPt(svg, e), i = Math.floor((q[0] - OX) / CS), j = Math.floor((q[1] - OY) / CS); return i >= 0 && j >= 0 && i < NX && j < NY ? [i, j] : null; }
    svg.addEventListener('pointerdown', function (e) {
      if (selM.value !== 'grid' || !K.onTap(e)) return; var c = cellAt(e); if (!c) return; e.preventDefault();
      paint = !cells[key(c[0], c[1])]; if (paint) cells[key(c[0], c[1])] = 1; else delete cells[key(c[0], c[1])];
      try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } draw();
    });
    svg.addEventListener('pointermove', function (e) { if (paint == null) return; var c = cellAt(e); if (!c) return; var k = key(c[0], c[1]); if (paint && !cells[k]) { cells[k] = 1; draw(); } else if (!paint && cells[k]) { delete cells[k]; draw(); } });
    function up() { paint = null; }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    selM.addEventListener('change', draw); selC.addEventListener('change', function () { seen = {}; draw(); });
    draw();
  }

  /* ---- 17. Τύποι εμβαδού μέσα από αποσύνθεση ---- */
  function DecompApp(root) {
    var VW = 640, VH = 400, U = 36;
    var b1 = K.bar(root), lab = K.el('label', null, 'Σχήμα: ', b1), selS = K.el('select', null, null, lab);
    [['para', 'Παραλληλόγραμμο'], ['tri', 'Τρίγωνο'], ['trap', 'Τραπέζιο'], ['rhom', 'Ρόμβος'], ['circ', 'Κύκλος']].forEach(function (o) { K.el('option', null, o[1], selS).value = o[0]; });
    var bPlay = K.btn(b1, '✂ Κόψε και ξαναβάλε ▶', null, function () { play(); });
    K.btn(b1, 'Επαναφορά', null, function () { t = 0; draw(); });
    var lc = K.el('label', 'kt-chk', null, b1), cG = K.el('input', null, null, lc); cG.type = 'checkbox'; cG.checked = true; lc.appendChild(document.createTextNode(' Πλέγμα 1 cm'));
    cG.addEventListener('change', draw);
    var b2 = K.bar(root), sl = {};
    [['b', 'βάση β', 2, 9, 0.5, 6], ['b2', 'μικρή βάση β′', 1, 8, 0.5, 3], ['h', 'ύψος υ', 1, 6, 0.5, 4], ['s', 'κλίση', -4, 4, 0.5, 2], ['d1', 'δ₁', 2, 9, 0.5, 7], ['d2', 'δ₂', 2, 7, 0.5, 5], ['r', 'ακτίνα ρ', 1, 2.5, 0.25, 2], ['n', 'κομμάτια', 4, 40, 2, 12]].forEach(function (o) {
      var l = K.el('label', null, o[1] + ' ', b2), r = K.el('input', 'kt-range', null, l); r.type = 'range'; r.min = o[2]; r.max = o[3]; r.step = o[4]; r.value = o[5];
      var v = K.el('b', null, '', l); r.addEventListener('input', function () { t = 0; draw(); }); sl[o[0]] = { l: l, r: r, v: v };
    });
    var SHOW = { para: ['b', 'h', 's'], tri: ['b', 'h', 's'], trap: ['b', 'b2', 'h', 's'], rhom: ['d1', 'd2'], circ: ['r', 'n'] };
    var svg = K.board(root, VW, VH, 'Το σχήμα κόβεται σε κομμάτια που ξαναμπαίνουν σε ορθογώνιο ή παραλληλόγραμμο, για να βρούμε τον τύπο του εμβαδού');
    var inf = K.info(root);
    var t = 0, raf = null;
    function v(k) { return +sl[k].r.value; }
    function play() { if (raf) cancelAnimationFrame(raf); var t0 = null; function st(ts) { if (t0 == null) t0 = ts; t = Math.min(1, (ts - t0) / 2200); draw(); if (t < 1) raf = requestAnimationFrame(st); else raf = null; } t = 0; raf = requestAnimationFrame(st); }
    function E(x) { return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
    var X0 = 70, Y0 = 330;
    function W(p) { return [X0 + p[0] * U, Y0 - p[1] * U]; }
    function poly(P, fill, stroke, dash) { return K.mk('polygon', { points: K.P(P.map(W)), fill: fill, stroke: stroke || '#23262b', 'stroke-width': 2.5, 'stroke-linejoin': 'round', 'stroke-dasharray': dash || null }, svg); }
    function hgt(x, h, lbl) { var a = W([x, 0]), b = W([x, h]); K.mk('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#6a4c93', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, svg); K.txt(svg, a[0] + 6, (a[1] + b[1]) / 2, lbl || 'υ', { 'font-size': 15, 'font-style': 'italic', 'font-weight': 700, fill: '#6a4c93' }); }
    function lblAt(p, s, col, dy) { var q = W(p); K.txt(svg, q[0], q[1] + (dy || 0), s, { 'text-anchor': 'middle', 'font-size': 15, 'font-style': 'italic', 'font-weight': 700, fill: col || '#1f5f8b' }); }
    function rotAbout(P, C, deg) { return P.map(function (p) { var a = deg * Math.PI / 180, x = p[0] - C[0], y = p[1] - C[1]; return [C[0] + x * Math.cos(a) - y * Math.sin(a), C[1] + x * Math.sin(a) + y * Math.cos(a)]; }); }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      var m = selS.value, e = E(t);
      var ext = { para: v('b') + Math.abs(v('s')) + 1, tri: 2 * v('b') + Math.abs(v('s')) + 1, trap: v('b') + v('b2') + Math.abs(v('s')) + 1, rhom: v('d1') + 2, circ: 14 }[m];
      U = Math.min(36, 540 / ext);
      X0 = 50 - U * ({ para: Math.min(0, v('s')), tri: Math.min(0, v('s') + v('b') / 2), trap: Math.min(0, v('s')), rhom: 0, circ: 0 }[m]);
      Object.keys(sl).forEach(function (k) { sl[k].l.style.display = SHOW[m].indexOf(k) >= 0 ? '' : 'none'; sl[k].v.textContent = fmt(v(k), 2) + (k === 'n' ? '' : ' cm'); });
      if (cG.checked) for (var gx = X0 - 2 * U; gx < VW; gx += U) for (var gy = Y0 % U; gy < VH; gy += U) { K.mk('rect', { x: gx, y: gy, width: U, height: U, fill: 'none', stroke: '#dcdcdc' }, svg); }
      var b = v('b'), h = v('h'), s = v('s'), msg = '';
      if (m === 'para') {
        if (Math.abs(s) > b - 0.5) s = (s > 0 ? 1 : -1) * (b - 0.5);
        var A = [0, 0], B = [b, 0], C = [b + s, h], D = [s, h];
        if (s >= 0) {
          var F = [s, 0], T = [A, F, D], R = [F, B, C, D];
          poly(R, 'rgba(242,204,143,0.6)');
          poly(T.map(function (p) { return [p[0] + b * e, p[1]]; }), 'rgba(209,73,91,0.45)', '#d1495b');
          if (t === 0) hgt(s, h);
        } else {
          var F2 = [b + s, 0], T2 = [F2, B, C], R2 = [A, F2, C, D];
          poly(R2, 'rgba(242,204,143,0.6)');
          poly(T2.map(function (p) { return [p[0] - b * e, p[1]]; }), 'rgba(209,73,91,0.45)', '#d1495b');
          if (t === 0) hgt(b + s, h);
        }
        lblAt([b / 2 + (s < 0 ? s : 0) * e + (s > 0 ? s : 0) * e, 0], 'β = ' + fmt(b, 1), '#1f5f8b', 20);
        msg = t < 1 ? 'Κόβουμε το κόκκινο τρίγωνο κατά μήκος του ύψους και το μεταφέρουμε στην άλλη πλευρά.' : 'Έγινε ορθογώνιο με τις ίδιες διαστάσεις β και υ! Άρα E = β · υ = ' + fmt(b, 1) + ' · ' + fmt(h, 1) + ' = ' + fmt(b * h, 2) + ' cm².';
        if (t === 1) hgt(b + Math.min(s, 0) + Math.max(s, 0), h);
      } else if (m === 'tri') {
        var A3 = [0, 0], B3 = [b, 0], C3 = [s + b / 2, h], M = [(B3[0] + C3[0]) / 2, (B3[1] + C3[1]) / 2];
        poly([A3, B3, C3], 'rgba(242,204,143,0.7)');
        if (t > 0) poly(rotAbout([A3, B3, C3], M, 180 * e), 'rgba(46,134,171,0.3)', '#2e86ab', '6 4');
        hgt(C3[0], h);
        lblAt([b / 2, 0], 'β = ' + fmt(b, 1), '#1f5f8b', 20);
        msg = t < 1 ? (t ? 'Ένα ίσο αντίγραφο του τριγώνου στρέφεται κατά 180° γύρω από το μέσο της πλευράς…' : 'Πάτα «Κόψε και ξαναβάλε»: θα χρησιμοποιήσουμε ένα δεύτερο, ίσο τρίγωνο.') : 'Τα δύο ίσα τρίγωνα φτιάχνουν ένα παραλληλόγραμμο με βάση β και ύψος υ. Το τρίγωνο είναι το μισό του: E = β · υ / 2 = ' + fmt(b, 1) + ' · ' + fmt(h, 1) + ' / 2 = ' + fmt(b * h / 2, 2) + ' cm².';
      } else if (m === 'trap') {
        var b2 = Math.min(v('b2'), b - 0.5), A4 = [0, 0], B4 = [b, 0], C4 = [s + b2, h], D4 = [s, h], M4 = [(B4[0] + C4[0]) / 2, (B4[1] + C4[1]) / 2];
        poly([A4, B4, C4, D4], 'rgba(242,204,143,0.7)');
        if (t > 0) poly(rotAbout([A4, B4, C4, D4], M4, 180 * e), 'rgba(46,134,171,0.3)', '#2e86ab', '6 4');
        hgt(Math.max(0.2, Math.min(s, b)) , h);
        lblAt([b / 2, 0], 'β = ' + fmt(b, 1), '#1f5f8b', 20); lblAt([s + b2 / 2, h], 'β′ = ' + fmt(b2, 1), '#1f5f8b', -8);
        msg = t < 1 ? 'Ένα ίσο αντίγραφο του τραπεζίου στρέφεται κατά 180° γύρω από το μέσο της πλάγιας πλευράς…' : 'Τα δύο τραπέζια φτιάχνουν παραλληλόγραμμο με βάση β + β′ και ύψος υ. Άρα E = (β + β′) · υ / 2 = (' + fmt(b, 1) + ' + ' + fmt(b2, 1) + ') · ' + fmt(h, 1) + ' / 2 = ' + fmt((b + b2) * h / 2, 2) + ' cm².';
      } else if (m === 'rhom') {
        var d1 = v('d1'), d2 = v('d2'), cx = d1 / 2 + 1, cy = d2 / 2 + 0.3, O = [cx, cy], Pp = [[cx - d1 / 2, cy], [cx, cy - d2 / 2], [cx + d1 / 2, cy], [cx, cy + d2 / 2]];
        poly([[cx - d1 / 2, cy - d2 / 2], [cx + d1 / 2, cy - d2 / 2], [cx + d1 / 2, cy + d2 / 2], [cx - d1 / 2, cy + d2 / 2]], 'none', '#9aa3ad', '6 4');
        poly(Pp, 'rgba(242,204,143,0.7)');
        for (var i = 0; i < 4; i++) {
          var a = Pp[i], c = Pp[(i + 1) % 4], tri = [O, a, c], ref = rotAbout(tri, [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2], 180 * e);
          if (t > 0) poly(ref, 'rgba(46,134,171,0.3)', '#2e86ab');
        }
        var o1 = W(Pp[0]), o2 = W(Pp[2]), o3 = W(Pp[1]), o4 = W(Pp[3]);
        K.mk('line', { x1: o1[0], y1: o1[1], x2: o2[0], y2: o2[1], stroke: '#d1495b', 'stroke-width': 2 }, svg); K.mk('line', { x1: o3[0], y1: o3[1], x2: o4[0], y2: o4[1], stroke: '#d1495b', 'stroke-width': 2 }, svg);
        lblAt([cx + d1 / 4, cy], 'δ₁', '#d1495b', -6); lblAt([cx, cy + d2 / 4], 'δ₂', '#d1495b', 0);
        msg = t < 1 ? 'Οι διαγώνιοι χωρίζουν τον ρόμβο σε 4 τρίγωνα. Ένα αντίγραφο καθενός στρέφεται κατά 180° γύρω από το μέσο της πλευράς του…' : 'Τα 4 αντίγραφα γεμίζουν ακριβώς τις γωνίες του ορθογωνίου δ₁ × δ₂. Ο ρόμβος είναι το μισό του: E = δ₁ · δ₂ / 2 = ' + fmt(d1, 1) + ' · ' + fmt(d2, 1) + ' / 2 = ' + fmt(d1 * d2 / 2, 2) + ' cm².';
      } else {
        var r = v('r'), n = v('n'), Cc = [r + 0.6, r + 0.8], span = 360 / n, wid = Math.PI * r, ws = 2 * Math.PI * r / n, Xs = 2 * r + 2.2;
        for (var k = 0; k < n; k++) {
          var th0 = 90 + k * span + span / 2, up = k % 2 === 0;
          var apex1 = Cc, dir1 = th0, apex2 = [Xs + (k + 1) * ws / 2 * (1) - ws / 2 + (up ? 0 : 0), up ? r + 0.4 : 0.4], dir2 = up ? 270 : 90;
          apex2[0] = Xs + k * ws / 2 + ws / 2;
          var dd = nrm(dir2 - dir1); if (dd > 180) dd -= 360;
          var ap = [apex1[0] + (apex2[0] - apex1[0]) * e, apex1[1] + (apex2[1] - apex1[1]) * e], dir = dir1 + dd * e;
          var pts = [ap]; for (var j = 0; j <= 8; j++) { var aa = (dir - span / 2 + span * j / 8) * Math.PI / 180; pts.push([ap[0] + r * Math.cos(aa), ap[1] + r * Math.sin(aa)]); }
          poly(pts, k % 2 ? 'rgba(46,134,171,0.45)' : 'rgba(242,204,143,0.85)', '#23262b');
        }
        if (t === 1) { var L1 = W([Xs, -0.1]), L2 = W([Xs + wid, -0.1]); K.mk('line', { x1: L1[0], y1: L1[1] + 8, x2: L2[0], y2: L2[1] + 8, stroke: '#d1495b', 'stroke-width': 2.5 }, svg); K.txt(svg, (L1[0] + L2[0]) / 2, L1[1] + 26, 'μισή περίμετρος: π · ρ', { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: '#d1495b' }); hgt(Xs + wid + ws / 2 + 0.15, r + 0.4, 'ρ'); }
        msg = t < 1 ? 'Κόβουμε τον κύκλο σε ' + n + ' «φέτες πίτσας» και τις βάζουμε τη μία δίπλα στην άλλη, εναλλάξ…' : 'Οι φέτες φτιάχνουν σχεδόν παραλληλόγραμμο, με βάση τη μισή περίμετρο (π · ρ) και ύψος την ακτίνα ρ. Όσο περισσότερα τα κομμάτια, τόσο πιο ίσια οι πλευρές! Άρα E = π · ρ · ρ = π · ρ² ≈ 3,14 · ' + fmt(r, 2) + '² ≈ ' + fmt(Math.PI * r * r, 2) + ' cm².';
      }
      K.say(inf, msg, t === 1 ? 'ok' : '');
      bPlay.disabled = !!raf;
    }
    selS.addEventListener('change', function () { t = 0; draw(); });
    draw();
  }

  /* ---- 18. Όγκος ---- */
  function VolumeApp(root) {
    var VW = 640, VH = 400;
    var b1 = K.bar(root), lab = K.el('label', null, 'Πείραμα: ', b1), selM = K.el('select', null, null, lab);
    [['box', 'Κουτί από κυβάκια'], ['cav', 'Στοίβες από κάρτες (αρχή του Cavalieri)'], ['pyr', 'Πυραμίδα και πρίσμα']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var bGo = K.btn(b1, '▶ Ξεκίνα', null, function () { play(); });
    var b2 = K.bar(root), sl = {};
    [['a', 'μήκος α', 1, 7, 1, 4], ['b', 'πλάτος β', 1, 6, 1, 3], ['c', 'ύψος γ', 1, 6, 1, 3], ['sh', 'κλίση', -6, 6, 1, 3]].forEach(function (o) {
      var l = K.el('label', null, o[1] + ' ', b2), r = K.el('input', 'kt-range', null, l); r.type = 'range'; r.min = o[2]; r.max = o[3]; r.step = o[4]; r.value = o[5];
      var v = K.el('b', null, '', l); r.addEventListener('input', function () { t = selM.value === 'box' ? 1 : t; draw(); }); sl[o[0]] = { l: l, r: r, v: v };
    });
    var svg = K.board(root, VW, VH, 'Πειράματα για τον όγκο: κουτί από κυβάκια, στοίβες από κάρτες, πυραμίδα που αδειάζει σε πρίσμα');
    var inf = K.info(root);
    var t = 1, pours = 0, raf = null, S = 30, cs = Math.cos(Math.PI / 6), sn = 0.5;
    function v(k) { return +sl[k].r.value; }
    function iso(x, y, z, X0, Y0, s) { s = s || S; return [X0 + (x - y) * cs * s, Y0 + (x + y) * sn * s - z * s]; }
    function face(P, fill, stroke, op) { K.mk('polygon', { points: K.P(P), fill: fill, stroke: stroke || '#23262b', 'stroke-width': 1.2, 'stroke-linejoin': 'round', 'fill-opacity': op == null ? 1 : op }, svg); }
    function cube(x, y, z, X0, Y0, col, s) {
      var p = function (a, b, c) { return iso(x + a, y + b, z + c, X0, Y0, s); };
      face([p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1)], col[0]);
      face([p(1, 0, 0), p(1, 1, 0), p(1, 1, 1), p(1, 0, 1)], col[1]);
      face([p(0, 1, 0), p(1, 1, 0), p(1, 1, 1), p(0, 1, 1)], col[2]);
    }
    function boxFaces(a, b, c, X0, Y0, col, op, s) {
      var p = function (x, y, z) { return iso(x, y, z, X0, Y0, s); };
      face([p(0, 0, c), p(a, 0, c), p(a, b, c), p(0, b, c)], col[0], col[3], op);
      face([p(a, 0, 0), p(a, b, 0), p(a, b, c), p(a, 0, c)], col[1], col[3], op);
      face([p(0, b, 0), p(a, b, 0), p(a, b, c), p(0, b, c)], col[2], col[3], op);
    }
    function wire(a, b, c, X0, Y0, s, dash) {
      var p = function (x, y, z) { return iso(x, y, z, X0, Y0, s); }, E = [[[0, 0, 0], [a, 0, 0]], [[0, 0, 0], [0, b, 0]], [[0, 0, 0], [0, 0, c]], [[a, 0, 0], [a, b, 0]], [[0, b, 0], [a, b, 0]], [[a, 0, 0], [a, 0, c]], [[0, b, 0], [0, b, c]], [[a, b, 0], [a, b, c]], [[0, 0, c], [a, 0, c]], [[0, 0, c], [0, b, c]], [[a, 0, c], [a, b, c]], [[0, b, c], [a, b, c]]];
      E.forEach(function (e, i) { var q1 = p.apply(null, e[0]), q2 = p.apply(null, e[1]); K.mk('line', { x1: q1[0], y1: q1[1], x2: q2[0], y2: q2[1], stroke: '#23262b', 'stroke-width': 1.6, 'stroke-dasharray': i < 3 && dash ? '5 4' : null }, svg); });
    }
    function play() {
      if (raf) cancelAnimationFrame(raf);
      var m = selM.value, dur = m === 'box' ? 2800 : 1500, t0 = null;
      if (m === 'pyr') { if (pours >= 3) pours = 0; }
      function st(ts) { if (t0 == null) t0 = ts; t = Math.min(1, (ts - t0) / dur); draw(); if (t < 1) raf = requestAnimationFrame(st); else { raf = null; if (m === 'pyr') { pours++; t = 1; } draw(); } }
      t = 0; raf = requestAnimationFrame(st);
    }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      var m = selM.value, show = { box: ['a', 'b', 'c'], cav: ['sh'], pyr: [] }[m];
      Object.keys(sl).forEach(function (k) { sl[k].l.style.display = show.indexOf(k) >= 0 ? '' : 'none'; sl[k].v.textContent = k === 'sh' ? sl[k].r.value : sl[k].r.value + ' cm'; });
      bGo.textContent = m === 'box' ? '▶ Γέμισε με κυβάκια' : m === 'cav' ? '▶ Γείρε τη στοίβα' : (pours >= 3 ? '↺ Ξανά από την αρχή' : '▶ Άδειασε την πυραμίδα στο πρίσμα');
      if (m === 'box') {
        var a = v('a'), b = v('b'), c = v('c'), N = a * b * c, shown = Math.floor(N * t + 1e-9), X0 = 320 - (a - b) * cs * S / 2, Y0 = 330 - (a + b) * sn * S + c * S / 2;
        Y0 = Math.min(Y0, 380 - (a + b) * sn * S); Y0 = Math.max(Y0, 20 + c * S);
        wire(a, b, c, X0, Y0, S, true);
        var list = []; for (var z = 0; z < c; z++) for (var y = 0; y < b; y++) for (var x = 0; x < a; x++) list.push([x, y, z]);
        // σειρά γεμίσματος: στρώση-στρώση· σειρά σχεδίασης: από πίσω προς τα μπρος
        var fill = list.slice(0, shown).sort(function (p, q) { return p[2] - q[2] || (p[0] + p[1]) - (q[0] + q[1]); });
        fill.forEach(function (p) { var top = p[2] === Math.floor((shown - 1) / (a * b)) && shown < N; cube(p[0], p[1], p[2], X0, Y0, top ? ['#f6d49d', '#e0a85a', '#ecbd74'] : ['#bcd8ea', '#6ea6cc', '#93bedc']); });
        wire(a, b, c, X0, Y0, S, false);
        var layers = Math.floor(shown / (a * b));
        K.say(inf, t < 1 ? 'Κάθε στρώση έχει α · β = ' + a + ' · ' + b + ' = ' + (a * b) + ' κυβάκια… (στρώσεις: ' + layers + ' από ' + c + ')' : 'Το κουτί χωράει ' + c + ' στρώσεις των ' + (a * b) + ' κυβακίων: V = α · β · γ = ' + a + ' · ' + b + ' · ' + c + ' = ' + N + ' cm³. Με άλλα λόγια, V = (εμβαδόν βάσης) · ύψος.', t === 1 ? 'ok' : '');
      } else if (m === 'cav') {
        var n = 16, h = 14, w = 140, sh = v('sh') * t;
        [[120, 0], [400, sh]].forEach(function (S2, k) {
          for (var i = 0; i < n; i++) { var x = S2[0], y = 360 - (i + 1) * h; K.mk('rect', { x: x - w / 2 + (k ? v('sh') * t * i * 2 : 0), y: y, width: w, height: h, fill: i % 2 ? '#f2cc8f' : '#e9b56b', stroke: '#23262b', 'stroke-width': 1 }, svg); }
          K.txt(svg, S2[0], 385, k ? 'η ίδια στοίβα, γερτή' : 'όρθια στοίβα', { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700 });
        });
        K.mk('line', { x1: 20, y1: 360 - n * h, x2: VW - 20, y2: 360 - n * h, stroke: '#6a4c93', 'stroke-dasharray': '6 4' }, svg);
        K.txt(svg, VW - 22, 352 - n * h, 'ίδιο ύψος', { 'text-anchor': 'end', 'font-size': 12, fill: '#6a4c93' });
        K.say(inf, 'Και οι δύο στοίβες έχουν τις ίδιες ' + n + ' κάρτες, άρα τον ίδιο όγκο! Σε κάθε ύψος, οι δύο στοίβες έχουν ίσες «φέτες». Αυτή είναι η αρχή του Cavalieri: το πλάγιο πρίσμα έχει όγκο (εμβαδόν βάσης) · ύψος, όπως το όρθιο.', t === 1 ? 'ok' : '');
      } else {
        var Sb = 28, a2 = 4, c2 = 5, X1 = 170, Y1 = 90, X2 = 470, Y2 = 90;
        // πρίσμα (κουτί) με νερό
        var lvl = Math.min(1, (pours + (raf ? t : 0)) / 3) * c2;
        wire(a2, a2, c2, X2, Y2 + c2 * Sb - 0, Sb, true);
        if (lvl > 0) boxFaces(a2, a2, lvl, X2, Y2 + c2 * Sb, ['rgba(46,134,171,0.55)', 'rgba(46,134,171,0.45)', 'rgba(46,134,171,0.35)', '#2e86ab'], 1, Sb);
        wire(a2, a2, c2, X2, Y2 + c2 * Sb, Sb, false);
        // πυραμίδα
        var py = function (x, y, z) { return iso(x, y, z, X1, Y1 + c2 * Sb, Sb); }, ap = py(a2 / 2, a2 / 2, c2), B0 = [py(0, 0, 0), py(a2, 0, 0), py(a2, a2, 0), py(0, a2, 0)];
        var full = raf ? 1 - t : (pours >= 3 ? 1 : 1);
        face([B0[1], B0[2], ap], 'rgba(46,134,171,' + (0.5 * full) + ')', '#23262b');
        face([B0[3], B0[2], ap], 'rgba(46,134,171,' + (0.35 * full) + ')', '#23262b');
        [[B0[0], B0[1]], [B0[0], B0[3]], [B0[0], ap]].forEach(function (e) { K.mk('line', { x1: e[0][0], y1: e[0][1], x2: e[1][0], y2: e[1][1], stroke: '#23262b', 'stroke-width': 1.3, 'stroke-dasharray': '5 4' }, svg); });
        K.txt(svg, X1, 385, 'πυραμίδα', { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700 }); K.txt(svg, X2, 385, 'πρίσμα (ίδια βάση, ίδιο ύψος)', { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700 });
        for (var q = 1; q <= 3; q++) { var L = iso(a2, 0, c2 * q / 3, X2, Y2 + c2 * Sb, Sb); K.txt(svg, L[0] + 8, L[1] + 4, q + '/3', { 'font-size': 11, fill: '#5d6470' }); }
        K.say(inf, pours === 0 && !raf ? 'Γεμίζουμε την πυραμίδα με νερό και την αδειάζουμε στο πρίσμα. Πόσες φορές χρειάζεται για να γεμίσει το πρίσμα;' : pours < 3 || raf ? 'Αδειάσαμε ' + (pours + (raf ? 1 : 0)) + ' φορ' + ((pours + (raf ? 1 : 0)) === 1 ? 'ά' : 'ές') + ' την πυραμίδα…' : 'Χρειάστηκαν ακριβώς 3 πυραμίδες για να γεμίσει το πρίσμα! Άρα V(πυραμίδας) = ⅓ · (εμβαδόν βάσης) · ύψος. Το ίδιο ισχύει για τον κώνο και τον κύλινδρο.', pours >= 3 && !raf ? 'ok' : '');
      }
      bGo.disabled = !!raf;
    }
    selM.addEventListener('change', function () { t = selM.value === 'box' ? 1 : 0; pours = 0; draw(); });
    draw();
  }

  /* =====================================================================
     3.7 ΔΙΕΡΕΥΝΗΣΗ ΜΕ ΔΥΝΑΜΙΚΗ ΓΕΩΜΕΤΡΙΑ
     ===================================================================== */
  function add(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function mul(a, k) { return [a[0] * k, a[1] * k]; }
  function mid(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }
  function perpV(v) { return [-v[1], v[0]]; }
  function unit(v) { var L = Math.hypot(v[0], v[1]) || 1; return [v[0] / L, v[1] / L]; }
  function projLine(P, A, d) { var u = unit(d), t = (P[0] - A[0]) * u[0] + (P[1] - A[1]) * u[1]; return [A[0] + u[0] * t, A[1] + u[1] * t]; }
  function isPar(a, b, c, d) { var u = sub(b, a), v = sub(d, c); return Math.abs(u[0] * v[1] - u[1] * v[0]) / (Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1]) || 1) < 0.0105; }
  function circum(A, B, C) { var d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1])); if (Math.abs(d) < 1e-6) return null; var a2 = A[0] * A[0] + A[1] * A[1], b2 = B[0] * B[0] + B[1] * B[1], c2 = C[0] * C[0] + C[1] * C[1]; return [(a2 * (B[1] - C[1]) + b2 * (C[1] - A[1]) + c2 * (A[1] - B[1])) / d, (a2 * (C[0] - B[0]) + b2 * (A[0] - C[0]) + c2 * (B[0] - A[0])) / d]; }
  function inTri(P, A, B, C) { function s(p, q, r) { return (p[0] - r[0]) * (q[1] - r[1]) - (q[0] - r[0]) * (p[1] - r[1]); } var d1 = s(P, A, B), d2 = s(P, B, C), d3 = s(P, C, A); return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0)); }
  function yes(b) { return b ? 'ναι' : 'όχι'; }

  /* ---- 19. Το τεστ του συρσίματος ---- */
  var DT = [
    { n: 'τετράγωνο', init: [[60, 120], [200, 120], [200, 260], [60, 260]],
      cons: function (P) { var v = sub(P[1], P[0]), n = perpV(v); return [P[0], P[1], add(P[1], n), add(P[0], n)]; }, free: [0, 1],
      hint: 'Κατασκευή: από τα Α, Β φέρνουμε κάθετες και παίρνουμε ίσα τμήματα ΑΔ = ΒΓ = ΑΒ.' },
    { n: 'ορθογώνιο', init: [[50, 140], [230, 140], [230, 260], [50, 260]],
      cons: function (P) { var v = sub(P[1], P[0]), n = unit(perpV(v)), h = (P[3][0] - P[0][0]) * n[0] + (P[3][1] - P[0][1]) * n[1]; if (Math.abs(h) < 20) h = h < 0 ? -20 : 20; return [P[0], P[1], add(P[1], mul(n, h)), add(P[0], mul(n, h))]; }, free: [0, 1, 3],
      hint: 'Κατασκευή: το Δ μπορεί να κινηθεί μόνο πάνω στην κάθετη στο Α, και το Γ προκύπτει από κάθετη στο Β.' },
    { n: 'ισοσκελές τρίγωνο', init: [[140, 100], [60, 280], [220, 280]],
      cons: function (P) { var m = mid(P[1], P[2]), d = perpV(sub(P[2], P[1])); return [projLine(P[0], m, d), P[1], P[2]]; }, free: [0, 1, 2],
      hint: 'Κατασκευή: η κορυφή Α μπορεί να κινηθεί μόνο πάνω στη μεσοκάθετο της ΒΓ, άρα ΑΒ = ΑΓ πάντα.' },
    { n: 'ορθογώνιο τρίγωνο', init: [[60, 100], [60, 280], [240, 280]],
      cons: function (P) { var d = perpV(sub(P[2], P[1])); return [projLine(P[0], P[1], d), P[1], P[2]]; }, free: [0, 1, 2],
      hint: 'Κατασκευή: το Α μπορεί να κινηθεί μόνο πάνω στην κάθετη στη ΒΓ στο σημείο Β.' },
    { n: 'παραλληλόγραμμο', init: [[90, 120], [250, 120], [210, 260], [50, 260]],
      cons: function (P) { return [P[0], P[1], add(P[1], sub(P[3], P[0])), P[3]]; }, free: [0, 1, 3],
      hint: 'Κατασκευή: το Γ προκύπτει από τις παράλληλες από τα Β και Δ, άρα ΑΒΓΔ είναι πάντα παραλληλόγραμμο.' }
  ];
  function DragTestApp(root) {
    var VW = 640, VH = 380;
    var b1 = K.bar(root), title = K.el('b', null, '', b1);
    var gC = K.el('span', 'kt-group', null, b1); K.el('span', null, ' Κατασκευασμένο είναι: ', gC);
    var bL = K.btn(gC, '◀ το αριστερό', null, function () { pick(0); }), bR = K.btn(gC, 'το δεξί ▶', null, function () { pick(1); });
    K.btn(b1, 'Επόμενο ζευγάρι →', null, function () { qi = (qi + 1) % DT.length; reset(); });
    var svg = K.board(root, VW, VH, 'Δύο σχήματα που μοιάζουν: σύρε τις κορυφές τους για να βρεις ποιο είναι κατασκευασμένο σωστά');
    var inf = K.info(root);
    var qi = 0, side = 0, F = [], done = false, drag = null, score = [0, 0];
    function reset() {
      side = Math.random() < 0.5 ? 0 : 1; done = false;
      F = [0, 1].map(function (k) { var dx = k ? 330 : 20; return DT[qi].init.map(function (p) { return [p[0] + dx + (k ? 10 : 0), p[1]]; }); });
      title.textContent = 'Ζευγάρι ' + (qi + 1) + ' από ' + DT.length + ': δύο «' + DT[qi].n + '»';
      draw(); K.say(inf, 'Και τα δύο μοιάζουν με ' + DT[qi].n + '. Μόνο το ένα όμως είναι <κατασκευασμένο> με τις ιδιότητές του· το άλλο είναι απλώς «ζωγραφισμένο». Σύρε τις κορυφές και των δύο: ποιο αντέχει το σύρσιμο;'.replace('<κατασκευασμένο>', 'κατασκευασμένο'));
    }
    function shape(k) { return k === side ? DT[qi].cons(F[k]) : F[k]; }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      grid(svg, VW, VH, 20);
      K.mk('line', { x1: 320, y1: 10, x2: 320, y2: VH - 10, stroke: '#cfc6b5', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, svg);
      [0, 1].forEach(function (k) {
        var S = shape(k), col = done && k === side ? '#4f9a6e' : '#2e86ab';
        K.mk('polygon', { points: K.P(S), fill: done && k === side ? 'rgba(79,154,110,0.25)' : 'rgba(46,134,171,0.2)', stroke: col, 'stroke-width': 3, 'stroke-linejoin': 'round' }, svg);
        if (done && k === side) K.txt(svg, k ? 480 : 160, 360, 'κατασκευασμένο ✓', { 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: '#2f7a4a' });
        if (done && k !== side) K.txt(svg, k ? 480 : 160, 360, 'ζωγραφισμένο «με το μάτι»', { 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: '#b3261e' });
        S.forEach(function (p, i) {
          var free = k !== side || DT[qi].free.indexOf(i) >= 0;
          K.txt(svg, p[0] + 8, p[1] - 8, QL[i], { 'font-size': 14, 'font-weight': 700, fill: '#1f5f8b' });
          if (!free) { K.mk('circle', { cx: p[0], cy: p[1], r: 4, fill: '#23262b' }, svg); return; }
          var c = K.mk('circle', { cx: p[0], cy: p[1], r: 8, fill: '#e07a00', stroke: '#fff', 'stroke-width': 2.5, style: 'cursor:move' }, svg);
          c.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; e.preventDefault(); drag = { k: k, i: i }; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } });
        });
      });
    }
    function pick(k) {
      if (done) return; done = true; score[1]++;
      var ok = k === side; if (ok) score[0]++;
      draw();
      K.say(inf, (ok ? 'Σωστά! ' : 'Όχι: κατασκευασμένο ήταν το ' + (side ? 'δεξί' : 'αριστερό') + '. ') + 'Όσο κι αν το σύρεις, παραμένει ' + DT[qi].n + '. ' + DT[qi].hint + ' Σκορ: ' + score[0] + ' / ' + score[1] + '.', ok ? 'ok' : 'warn');
    }
    svg.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var q = K.svgPt(svg, e), lo = drag.k ? 330 : 10, hi = drag.k ? VW - 10 : 310;
      q = [Math.max(lo, Math.min(hi, Math.round(q[0] / 10) * 10)), Math.max(10, Math.min(VH - 30, Math.round(q[1] / 10) * 10))];
      var S = shape(drag.k);
      if (drag.k === side) { F[drag.k] = S.map(function (p) { return p.slice(); }); }
      F[drag.k][drag.i] = q; draw();
    });
    function up() { drag = null; }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    reset();
  }

  /* ---- 20. Σύρε και παρατήρησε ---- */
  var INV = [
    { id: 'varignon', n: 'Τα μέσα των πλευρών ενός τετραπλεύρου', pts: { 'Α': [120, 90], 'Β': [470, 60], 'Γ': [560, 330], 'Δ': [150, 340] },
      q: 'Τι σχήμα είναι ΠΑΝΤΑ το ΚΛΜΝ;', opts: ['παραλληλόγραμμο', 'ορθογώνιο', 'ρόμβος', 'τυχαίο τετράπλευρο'], ok: 0,
      why: 'Το ΚΛΜΝ είναι πάντα παραλληλόγραμμο, με το μισό εμβαδόν του ΑΒΓΔ (θεώρημα του Varignon, 1731). Γίνεται ρόμβος όταν οι διαγώνιοι του ΑΒΓΔ είναι ίσες, και ορθογώνιο όταν είναι κάθετες. Γιατί; Θα το αποδείξουμε στο κεφάλαιο 4 με το θεώρημα των μέσων.' },
    { id: 'mid', n: 'Τα μέσα δύο πλευρών ενός τριγώνου', pts: { 'Α': [250, 70], 'Β': [100, 340], 'Γ': [540, 330] },
      q: 'Τι σχέση έχει ΠΑΝΤΑ το ΜΝ με τη ΒΓ;', opts: ['παράλληλο και το μισό της', 'κάθετο σε αυτήν', 'ίσο με αυτήν', 'καμία σταθερή σχέση'], ok: 0,
      why: 'Το τμήμα που ενώνει τα μέσα δύο πλευρών είναι πάντα παράλληλο στην τρίτη πλευρά και ίσο με το μισό της. Είναι το «θεώρημα των μέσων», ένα από τα πιο χρήσιμα εργαλεία του κεφαλαίου 4.' },
    { id: 'area', n: 'Τρίγωνα με ίδια βάση και κορυφή σε μια παράλληλη', pts: { 'Α': [200, 120], 'Β': [160, 320], 'Γ': [440, 320] }, cons: { 'Α': function (p) { return [p[0], 120]; }, 'Β': function (p, P) { return [Math.min(p[0], P['Γ'][0] - 80), 320]; }, 'Γ': function (p, P) { return [Math.max(p[0], P['Β'][0] + 80), 320]; } },
      q: 'Καθώς σέρνεις το Α πάνω στην ευθεία, τι μένει σταθερό;', opts: ['το εμβαδόν', 'η περίμετρος', 'οι γωνίες', 'όλα αυτά'], ok: 0,
      why: 'Το εμβαδόν μένει σταθερό, γιατί η βάση και το ύψος δεν αλλάζουν (Ε = β · υ / 2, ενότητα 3.6). Η περίμετρος όμως αλλάζει, και γίνεται η μικρότερη δυνατή όταν το τρίγωνο είναι ισοσκελές!' },
    { id: 'circum', n: 'Οι μεσοκάθετοι των πλευρών ενός τριγώνου', pts: { 'Α': [240, 80], 'Β': [110, 330], 'Γ': [500, 320] },
      q: 'Τι ισχύει ΠΑΝΤΑ για το σημείο τομής Ο των μεσοκαθέτων;', opts: ['ισαπέχει από τις τρεις κορυφές', 'ισαπέχει από τις τρεις πλευρές', 'είναι πάντα μέσα στο τρίγωνο', 'είναι πάντα πάνω σε μια πλευρά'], ok: 0,
      why: 'Το Ο (περίκεντρο) ισαπέχει από τις κορυφές, άρα είναι το κέντρο ενός κύκλου που περνά και από τις τρεις: του περιγεγραμμένου κύκλου. Στο αμβλυγώνιο βγαίνει έξω, και στο ορθογώνιο πέφτει ακριβώς στο μέσο της υποτείνουσας (θυμήσου τον Θαλή, ενότητα 3.4).' },
    { id: 'euler', n: 'Ορθόκεντρο, βαρύκεντρο, περίκεντρο', pts: { 'Α': [230, 70], 'Β': [90, 340], 'Γ': [520, 320] },
      q: 'Τι παρατηρείς ΠΑΝΤΑ για τα Η, Κ, Ο;', opts: ['είναι σε μία ευθεία, με ΗΚ = 2 · ΚΟ', 'σχηματίζουν ισόπλευρο τρίγωνο', 'συμπίπτουν πάντα', 'δεν υπάρχει σταθερή σχέση'], ok: 0,
      why: 'Τα τρία σημεία βρίσκονται πάντα σε μία ευθεία, την «ευθεία του Euler» (1765), και το βαρύκεντρο τη χωρίζει σε λόγο 2 : 1. Στο ισόπλευρο τρίγωνο τα τρία σημεία συμπίπτουν.' },
    { id: 'viviani', n: 'Σημείο μέσα σε ισόπλευρο τρίγωνο', pts: { 'Β': [140, 340], 'Γ': [480, 340], 'Ρ': [300, 250] },
      cons: { 'Β': function (p, P) { return [Math.min(p[0], P['Γ'][0] - 120), 340]; }, 'Γ': function (p, P) { return [Math.max(p[0], P['Β'][0] + 120), 340]; } },
      q: 'Καθώς σέρνεις το Ρ, τι μένει σταθερό;', opts: ['το άθροισμα των τριών αποστάσεων', 'κάθε απόσταση χωριστά', 'η μεγαλύτερη απόσταση', 'τίποτα'], ok: 0,
      why: 'Το άθροισμα των αποστάσεων από τις τρεις πλευρές είναι πάντα ίσο με το ύψος του τριγώνου (θεώρημα του Viviani, 17ος αιώνας). Μια ιδέα για την απόδειξη: χώρισε το τρίγωνο σε τρία τρίγωνα με κορυφή το Ρ και πρόσθεσε τα εμβαδά τους!' },
    { id: 'cyclic', n: 'Τετράπλευρο εγγεγραμμένο σε κύκλο', pts: { 'Α': [180, 120], 'Β': [470, 110], 'Γ': [480, 320], 'Δ': [160, 290] },
      q: 'Τι ισχύει ΠΑΝΤΑ για τις απέναντι γωνίες;', opts: ['έχουν άθροισμα 180°', 'είναι ίσες', 'έχουν άθροισμα 90°', 'καμία σταθερή σχέση'], ok: 0,
      why: 'Σε κάθε τετράπλευρο με τις κορυφές του σε κύκλο, οι απέναντι γωνίες έχουν άθροισμα 180°. Γιατί; Είναι εγγεγραμμένες γωνίες (ενότητα 3.4) που βαίνουν σε τόξα με άθροισμα 360°, άρα μαζί κάνουν 360° : 2 = 180°.' },
    { id: 'bisect', n: 'Οι διχοτόμοι των γωνιών ενός παραλληλογράμμου', pts: { 'Α': [120, 300], 'Β': [430, 300], 'Δ': [220, 110] },
      q: 'Τι σχήμα φτιάχνουν ΠΑΝΤΑ οι τέσσερις διχοτόμοι;', opts: ['ορθογώνιο', 'τετράγωνο', 'ρόμβο', 'τραπέζιο'], ok: 0,
      why: 'Φτιάχνουν ορθογώνιο. Δύο διαδοχικές γωνίες του παραλληλογράμμου κάνουν 180°, οπότε τα μισά τους κάνουν 90°, και η τρίτη γωνία του μικρού τριγώνου είναι ορθή. Αν το παραλληλόγραμμο είναι ορθογώνιο, βγαίνει τετράγωνο. Αν είναι ρόμβος, το ορθογώνιο «μαζεύεται» σε ένα σημείο!' },
    { id: 'pyth', n: 'Τετράγωνα πάνω στις πλευρές ενός τριγώνου', pts: { 'Α': [260, 160], 'Β': [260, 280], 'Γ': [420, 280] }, snap: 20,
      q: 'Πότε το μεγαλύτερο τετράγωνο ισούται με το άθροισμα των δύο άλλων;', opts: ['όταν η γωνία απέναντί του είναι ορθή', 'όταν το τρίγωνο είναι ισόπλευρο', 'πάντα', 'ποτέ'], ok: 0,
      why: 'Μόνο όταν η απέναντι γωνία είναι ορθή: τότε γ² = α² + β², το Πυθαγόρειο θεώρημα, που θα αποδείξουμε στο κεφάλαιο 4. Αν η γωνία είναι οξεία, το μεγάλο τετράγωνο είναι μικρότερο από το άθροισμα, και αν είναι αμβλεία, μεγαλύτερο.' },
    { id: 'ladder', n: 'Η σκάλα που γλιστράει', pts: { 'Α': [240, 360] }, cons: { 'Α': function (p) { return [Math.max(82, Math.min(338, p[0])), 360]; } }, trace: true,
      q: 'Τι γραμμή διαγράφει το μέσο Μ της σκάλας;', opts: ['τόξο κύκλου με κέντρο τη γωνία Ο', 'ευθεία γραμμή', 'τόξο κύκλου με κέντρο το Α', 'κάτι σαν καμπύλη «κοιλιά» προς τα κάτω'], ok: 0,
      why: 'Το Μ διαγράφει τόξο κύκλου με κέντρο το Ο, γιατί ΟΜ = ΑΒ / 2 σε κάθε θέση: η διάμεσος προς την υποτείνουσα ενός ορθογωνίου τριγώνου είναι το μισό της (πάλι ο Θαλής!). Ένα σημείο πιο κοντά στη μία άκρη της σκάλας διαγράφει τόξο έλλειψης.' }
  ];
  function ExploreApp(root) {
    var VW = 640, VH = 400;
    var b1 = K.bar(root), lab = K.el('label', null, 'Διερεύνηση: ', b1), selI = K.el('select', null, null, lab);
    INV.forEach(function (v, i) { K.el('option', null, (i + 1) + '. ' + v.n, selI).value = String(i); });
    var b2 = K.bar(root);
    var bShake = K.btn(b2, '🎲 Ανακάτεψε ▶', 'Οι κορυφές κινούνται μόνες τους σε τυχαίες θέσεις', function () { shake(); });
    K.btn(b2, '📋 Κράτα τη μέτρηση', null, function () { record(); });
    var lt = K.el('label', 'kt-chk', null, b2), cT = K.el('input', null, null, lt); cT.type = 'checkbox'; lt.appendChild(document.createTextNode(' Ίχνος')); cT.addEventListener('change', function () { trail = []; draw(); });
    var lx = K.el('label', 'kt-chk', null, b2), cX = K.el('input', null, null, lx); cX.type = 'checkbox'; cX.checked = true; lx.appendChild(document.createTextNode(' Βοηθητικές γραμμές')); cX.addEventListener('change', draw);
    var svg = K.board(root, VW, VH, 'Δυναμικό σχήμα: σύρε τα πορτοκαλί σημεία και παρατήρησε τις μετρήσεις');
    var meas = K.el('div', 'k3-meas', null, root);
    var qbox = K.el('div', 'k3-q', null, root), qt = K.el('div', 'k3-qt', null, qbox), qo = K.el('div', 'kt-bar', null, qbox);
    var inf = K.info(root), tbl = K.el('table', 'kt-table', null, root);
    var P = {}, cur = null, drag = null, raf = null, trail = [], rows = [], solved = {}, tries = 0, lastM = [];
    function I() { return INV[+selI.value]; }
    function load() {
      cur = I(); P = {}; Object.keys(cur.pts).forEach(function (k) { P[k] = cur.pts[k].slice(); });
      fix();
      trail = []; rows = []; tries = 0; cT.checked = !!cur.trace; table();
      qt.textContent = 'Εικασία: ' + cur.q; K.clear(qo);
      cur.opts.map(function (o, i) { return i; }).sort(function () { return Math.random() - 0.5; }).forEach(function (i) { K.btn(qo, cur.opts[i], null, function () { answer(i); }); });
      K.say(inf, solved[cur.id] ? 'Αυτή τη διερεύνηση την έχεις λύσει. ' + cur.why : 'Σύρε τα πορτοκαλί σημεία (ή πάτα «Ανακάτεψε») και κοίτα τις μετρήσεις. Τι αλλάζει και τι μένει ίδιο; Μετά διάλεξε την εικασία σου. Ανακαλύψεις: ' + Object.keys(solved).length + ' / ' + INV.length + '.');
      draw();
    }
    function cons(k, p) { return cur.cons && cur.cons[k] ? cur.cons[k](p, P) : p; }
    function okShape(T) {
      var id = cur.id, k = Object.keys(T), pts = k.map(function (x) { return T[x]; });
      if (['mid', 'circum', 'euler', 'pyth'].indexOf(id) >= 0) { var A = triAngles(pts); return Math.min.apply(null, A) > 20 && Math.abs(K.area(pts)) > (id === 'pyth' ? 6000 : 15000); }
      if (id === 'varignon') { var r = quadProps(pts); return !r.crossed && !r.flat && Math.abs(K.area(pts)) > 30000 && Math.min.apply(null, r.angles) > 20; }
      if (id === 'bisect') { var C = add(T['Β'], sub(T['Δ'], T['Α'])), q = [T['Α'], T['Β'], C, T['Δ']]; return C[0] > 20 && C[0] < VW - 20 && C[1] > 20 && C[1] < VH - 20 && Math.min.apply(null, quadProps(q).angles) > 30 && Math.abs(K.area(q)) > 20000; }
      if (id === 'viviani') return dist(T['Β'], T['Γ']) >= 220;
      return true;
    }
    function shake() {
      if (raf) cancelAnimationFrame(raf);
      var from = {}, to = {}, box = cur.id === 'pyth' ? [240, 400, 160, 260] : [60, 580, 50, 350];
      Object.keys(P).forEach(function (k) { from[k] = P[k].slice(); });
      for (var tr = 0; tr < 300; tr++) {
        Object.keys(P).forEach(function (k) { to[k] = [box[0] + Math.random() * (box[1] - box[0]), box[2] + Math.random() * (box[3] - box[2])]; });
        if (cur.id === 'cyclic') { var an = [0, 1, 2, 3].map(function () { return Math.random() * 360; }).sort(function (a, b) { return b - a; }); if (an.some(function (a, i) { return i && an[i - 1] - a < 35; }) || an[0] - an[3] > 325) continue; Object.keys(P).forEach(function (k, i) { to[k] = mpt([320, 210], an[i], 170); }); }
        var save = P; P = {}; Object.keys(to).forEach(function (k) { P[k] = to[k]; }); Object.keys(to).forEach(function (k) { to[k] = cons(k, to[k]); P[k] = to[k]; }); P = save;
        if (okShape(to)) break;
      }
      if (cur.id === 'viviani') to['Ρ'] = null;
      var t0 = null;
      function st(ts) { if (t0 == null) t0 = ts; var t = Math.min(1, (ts - t0) / 1500), e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; Object.keys(P).forEach(function (k) { if (!to[k]) return; P[k] = [from[k][0] + (to[k][0] - from[k][0]) * e, from[k][1] + (to[k][1] - from[k][1]) * e]; }); fix(); draw(); if (t < 1) raf = requestAnimationFrame(st); else raf = null; }
      raf = requestAnimationFrame(st);
    }
    function fix() {
      if (cur.id === 'cyclic') { var O = [320, 210], R = 170; Object.keys(P).forEach(function (k) { P[k] = mpt(O, mdir(O, P[k]), R); }); }
      if (cur.id === 'viviani') { var A = vivA(); if (!inTri(P['Ρ'], A, P['Β'], P['Γ'])) { var G = [(A[0] + P['Β'][0] + P['Γ'][0]) / 3, (A[1] + P['Β'][1] + P['Γ'][1]) / 3]; for (var k = 0; k < 40 && !inTri(P['Ρ'], A, P['Β'], P['Γ']); k++) P['Ρ'] = [P['Ρ'][0] + (G[0] - P['Ρ'][0]) * 0.1, P['Ρ'][1] + (G[1] - P['Ρ'][1]) * 0.1]; } }
    }
    function vivA() { var B = P['Β'], C = P['Γ']; return add(mid(B, C), mul(perpV(sub(B, C)), Math.sqrt(3) / 2)); }
    function record() { if (!lastM.length) return; rows.push(lastM.map(function (m) { return m[1]; })); if (rows.length > 6) rows.shift(); table(); }
    function table() {
      K.clear(tbl); if (!rows.length) { tbl.style.display = 'none'; return; } tbl.style.display = '';
      var h = K.el('tr', null, null, tbl); K.el('th', null, '#', h); lastM.forEach(function (m) { K.el('th', null, m[0], h); });
      rows.forEach(function (r, i) { var tr = K.el('tr', null, null, tbl); K.el('td', null, String(i + 1), tr); r.forEach(function (v) { K.el('td', null, v, tr); }); });
    }
    function answer(i) {
      tries++;
      if (i === cur.ok) { solved[cur.id] = 1; K.say(inf, 'Σωστή εικασία! ' + cur.why + ' Ανακαλύψεις: ' + Object.keys(solved).length + ' / ' + INV.length + '.', 'ok'); }
      else K.say(inf, 'Μάλλον όχι: σύρε ξανά τα σημεία, ή πάτα «Ανακάτεψε», και δες αν η εικασία «' + cur.opts[i] + '» αντέχει σε κάθε θέση. Κράτα μετρήσεις στον πίνακα για να συγκρίνεις.' + (tries >= 3 ? ' Βοήθεια: κοίτα ποια μέτρηση δεν αλλάζει.' : ''), 'warn');
    }
    // βοηθητικά σχεδίασης
    function seg(a, b, col, w, dash) { K.mk('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: col || '#23262b', 'stroke-width': w || 2.5, 'stroke-dasharray': dash || null, 'stroke-linecap': 'round', 'pointer-events': 'none' }, svg); }
    function full(a, b, col, dash) { var tt = clipT(a, b, VW, VH); if (!isFinite(tt[0])) return; seg(at(a, b, tt[0]), at(a, b, tt[1]), col, 1.4, dash || '6 5'); }
    function dot(p, l, col, r) { K.mk('circle', { cx: p[0], cy: p[1], r: r || 4.5, fill: col || '#23262b', 'pointer-events': 'none' }, svg); if (l) K.txt(svg, p[0] + 8, p[1] - 8, l, { 'font-size': 15, 'font-weight': 700, fill: col || '#23262b', 'pointer-events': 'none' }); }
    function poly(Q, fill, stroke, w) { K.mk('polygon', { points: K.P(Q), fill: fill, stroke: stroke || '#23262b', 'stroke-width': w || 2.5, 'stroke-linejoin': 'round', 'pointer-events': 'none' }, svg); }
    function circ(c, r, col, dash) { K.mk('circle', { cx: c[0], cy: c[1], r: r, fill: 'none', stroke: col || '#23262b', 'stroke-width': 1.8, 'stroke-dasharray': dash || null, 'pointer-events': 'none' }, svg); }
    function deg(x) { return Math.round(x) + '°'; }
    function len(a, b) { return cm(dist(a, b)) + ' cm'; }
    function build() {
      var M = [], A = P['Α'], B = P['Β'], C = P['Γ'], D = P['Δ'], aux = cX.checked;
      switch (cur.id) {
        case 'varignon': {
          var Q = [A, B, C, D], Kk = mid(A, B), L = mid(B, C), Mm = mid(C, D), N = mid(D, A);
          poly(Q, 'rgba(242,204,143,0.3)'); poly([Kk, L, Mm, N], 'rgba(46,134,171,0.3)', '#2e86ab');
          if (aux) { seg(A, C, '#9aa3ad', 1.4, '5 4'); seg(B, D, '#9aa3ad', 1.4, '5 4'); }
          [[Kk, 'Κ'], [L, 'Λ'], [Mm, 'Μ'], [N, 'Ν']].forEach(function (x) { dot(x[0], x[1], '#2e86ab'); });
          var ar = Math.abs(K.area([Kk, L, Mm, N])) / (Math.abs(K.area(Q)) || 1);
          M = [['ΚΛ', len(Kk, L)], ['ΝΜ', len(N, Mm)], ['ΚΛ ∥ ΝΜ', yes(isPar(Kk, L, N, Mm))], ['ΛΜ', len(L, Mm)], ['ΚΝ', len(Kk, N)], ['ΛΜ ∥ ΚΝ', yes(isPar(L, Mm, Kk, N))], ['Εμβ. ΚΛΜΝ : ΑΒΓΔ', fmt(ar, 2)]];
          break; }
        case 'mid': {
          var Mm2 = mid(A, B), N2 = mid(A, C);
          poly([A, B, C], 'rgba(242,204,143,0.35)'); seg(Mm2, N2, '#2e86ab', 3); dot(Mm2, 'Μ', '#2e86ab'); dot(N2, 'Ν', '#2e86ab');
          ticks(svg, A, Mm2, 1, '#2e86ab'); ticks(svg, Mm2, B, 1, '#2e86ab'); ticks(svg, A, N2, 2, '#2e86ab'); ticks(svg, N2, C, 2, '#2e86ab');
          M = [['ΜΝ', len(Mm2, N2)], ['ΒΓ', len(B, C)], ['ΜΝ : ΒΓ', fmt(dist(Mm2, N2) / dist(B, C), 2)], ['ΜΝ ∥ ΒΓ', yes(isPar(Mm2, N2, B, C))]];
          break; }
        case 'area': {
          full([0, 120], [VW, 120], '#6a4c93', '8 5'); full([0, 320], [VW, 320], '#9aa3ad', '3 5');
          poly([A, B, C], 'rgba(242,204,143,0.45)');
          if (aux) { var F = [A[0], 320]; seg(A, F, '#6a4c93', 1.6, '5 4'); rightMark(svg, F, A, C, 9, '#6a4c93'); }
          var ar2 = Math.abs(K.area([A, B, C])) / (CM * CM), per = (dist(A, B) + dist(B, C) + dist(C, A)) / CM;
          M = [['βάση ΒΓ', len(B, C)], ['ύψος', cm(200) + ' cm'], ['εμβαδόν', fmt(ar2, 1) + ' cm²'], ['περίμετρος', fmt(per, 1) + ' cm'], ['γωνία Α', deg(angAt(A, B, C))]];
          break; }
        case 'circum': case 'euler': {
          poly([A, B, C], 'rgba(242,204,143,0.35)');
          var O = circum(A, B, C);
          if (!O) { M = [['', 'οι κορυφές είναι στην ίδια ευθεία']]; break; }
          if (cur.id === 'circum') {
            [[A, B], [B, C], [C, A]].forEach(function (s) { var m = mid(s[0], s[1]); if (aux) full(m, add(m, perpV(sub(s[1], s[0]))), '#2e86ab'); rightMark(svg, m, s[0], add(m, perpV(sub(s[1], s[0]))), 8, '#2e86ab'); dot(m, null, '#2e86ab', 3); });
            circ(O, dist(O, A), '#4f9a6e'); dot(O, 'Ο', '#4f9a6e');
            M = [['ΟΑ', len(O, A)], ['ΟΒ', len(O, B)], ['ΟΓ', len(O, C)], ['το Ο είναι', inTri(O, A, B, C) ? 'μέσα' : 'έξω/πάνω']];
          } else {
            var G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], H = sub(add(add(A, B), C), mul(O, 2));
            if (aux) { [[A, B], [B, C], [C, A]].forEach(function (s, i) { var V = [C, A, B][i], m = mid(s[0], s[1]); seg(V, m, '#2e86ab', 1.2, '4 4'); }); }
            if (dist(O, H) > 2) full(O, H, '#6a4c93', '8 5');
            dot(H, 'Η', '#d1495b'); dot(G, 'Κ', '#2e86ab'); dot(O, 'Ο', '#4f9a6e');
            var col = dist(O, H) < 2 ? 0 : Math.abs((H[0] - O[0]) * (G[1] - O[1]) - (H[1] - O[1]) * (G[0] - O[0])) / dist(O, H);
            M = [['ΗΚ', len(H, G)], ['ΚΟ', len(G, O)], ['ΗΚ : ΚΟ', dist(G, O) > 1 ? fmt(dist(H, G) / dist(G, O), 2) : '—'], ['σε μία ευθεία', yes(col < 1)]];
          }
          break; }
        case 'viviani': {
          var Av = vivA(), Pp = P['Ρ'], sides = [[Av, B], [B, C], [C, Av]], sum = 0, ds = [];
          poly([Av, B, C], 'rgba(242,204,143,0.4)'); dot(Av, 'Α');
          sides.forEach(function (s, i) { var f = projLine(Pp, s[0], sub(s[1], s[0])); seg(Pp, f, ['#d1495b', '#2e86ab', '#4f9a6e'][i], 3); rightMark(svg, f, Pp, s[1], 7, '#23262b'); var d = dist(Pp, f); sum += d; ds.push(d); });
          if (aux) { var hf = mid(B, C); seg(Av, hf, '#6a4c93', 1.4, '5 4'); }
          M = [['ΡΚ', cm(ds[0]) + ' cm'], ['ΡΛ', cm(ds[1]) + ' cm'], ['ΡΜ', cm(ds[2]) + ' cm'], ['άθροισμα', cm(sum) + ' cm'], ['ύψος', cm(dist(Av, mid(B, C))) + ' cm']];
          break; }
        case 'cyclic': {
          var Oc = [320, 210]; circ(Oc, 170, '#9aa3ad'); dot(Oc, null, '#9aa3ad', 3);
          var r = quadProps([A, B, C, D]);
          if (r.crossed || r.flat) { poly([A, B, C, D], 'rgba(209,73,91,0.15)', '#d1495b'); M = [['', 'κράτα τη σειρά Α, Β, Γ, Δ γύρω από τον κύκλο']]; break; }
          drawQuad(svg, r, { angles: true });
          var Ra = r.angles;
          M = [['Α', deg(Ra[0])], ['Γ', deg(Ra[2])], ['Α + Γ', deg(Ra[0] + Ra[2])], ['Β', deg(Ra[1])], ['Δ', deg(Ra[3])], ['Β + Δ', deg(Ra[1] + Ra[3])]];
          break; }
        case 'bisect': {
          var Cc = add(B, sub(D, A)), Q2 = [A, B, Cc, D]; poly(Q2, 'rgba(242,204,143,0.35)'); dot(Cc, 'Γ');
          var dirs = Q2.map(function (V, i) { var n1 = unit(sub(Q2[(i + 1) % 4], V)), n2 = unit(sub(Q2[(i + 3) % 4], V)); return add(n1, n2); });
          if (aux) Q2.forEach(function (V, i) { full(V, add(V, dirs[i]), '#6a4c93'); });
          var Xs = Q2.map(function (V, i) { var W2 = Q2[(i + 1) % 4]; return lineX(V, add(V, dirs[i]), W2, add(W2, dirs[(i + 1) % 4])); });
          if (Xs.every(Boolean)) {
            var deg0 = Xs.every(function (x) { return dist(x, Xs[0]) < 3; });
            if (deg0) { dot(Xs[0], null, '#d1495b', 6); M = [['σχήμα', 'ένα σημείο (ρόμβος!)']]; }
            else { var rq = quadProps(Xs); poly(Xs, 'rgba(209,73,91,0.3)', '#d1495b', 3); M = rq.flat ? [['σχήμα', 'πολύ μικρό ορθογώνιο (σχεδόν ένα σημείο)']] : [['γωνίες', rq.angles.map(function (a) { return Math.round(a) + '°'; }).join(', ')], ['ίσες πλευρές', yes(rq.allEq)], ['είναι', rq.name]]; }
          }
          break; }
        case 'pyth': {
          var T = [A, B, C], ccw2 = K.area(T.map(function (p) { return [p[0], -p[1]]; })) > 0, Sq = [];
          poly(T, 'rgba(242,204,143,0.5)');
          [[B, C, A, 'α'], [C, A, B, 'β'], [A, B, C, 'γ']].forEach(function (s, i) {
            var v = sub(s[1], s[0]), n = perpV(v), m = mid(s[0], s[1]); if ((s[2][0] - m[0]) * n[0] + (s[2][1] - m[1]) * n[1] > 0) n = mul(n, -1);
            var sq = [s[0], s[1], add(s[1], n), add(s[0], n)]; Sq.push(Math.pow(dist(s[0], s[1]) / CM, 2));
            poly(sq, ['rgba(209,73,91,0.25)', 'rgba(46,134,171,0.25)', 'rgba(79,154,110,0.25)'][i], ['#d1495b', '#2e86ab', '#4f9a6e'][i], 2);
            var c0 = mid(s[0], add(s[1], n)); K.txt(svg, c0[0], c0[1] + 5, s[3] + '² = ' + fmt(Sq[i], 1), { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: ['#b3261e', '#1f5f8b', '#2f7a4a'][i], 'pointer-events': 'none' });
          });
          var order = [0, 1, 2].sort(function (x, y) { return Sq[y] - Sq[x]; }), big = order[0], opp = angAt(T[(big + 0) % 3 === 0 ? 0 : big], T[(big + 1) % 3], T[(big + 2) % 3]);
          opp = [angAt(A, B, C), angAt(B, C, A), angAt(C, A, B)][big];
          M = [['μεγαλύτερο', fmt(Sq[big], 1) + ' cm²'], ['άθροισμα των άλλων', fmt(Sq[order[1]] + Sq[order[2]], 1) + ' cm²'], ['απέναντι γωνία', deg(opp)]];
          break; }
        case 'ladder': {
          var Oo = [80, 360], Lg = 260, Al = A, Bl = [80, 360 - Math.sqrt(Math.max(0, Lg * Lg - Math.pow(Al[0] - 80, 2)))], Mm3 = mid(Al, Bl);
          K.mk('rect', { x: 0, y: 360, width: VW, height: 40, fill: '#e9e2d3' }, svg); K.mk('rect', { x: 50, y: 0, width: 30, height: 360, fill: '#e9e2d3' }, svg);
          seg(Al, Bl, '#8a6524', 6); dot(Bl, 'Β', '#8a6524'); dot(Mm3, 'Μ', '#d1495b', 6); dot(Oo, 'Ο', '#23262b');
          if (aux) { seg(Oo, Mm3, '#6a4c93', 1.6, '5 4'); }
          if (cT.checked) { if (!trail.length || dist(trail[trail.length - 1], Mm3) > 1.5) trail.push(Mm3); }
          M = [['ΟΑ', len(Oo, Al)], ['ΟΒ', len(Oo, Bl)], ['ΑΒ (σκάλα)', len(Al, Bl)], ['ΟΜ', len(Oo, Mm3)]];
          break; }
      }
      return M;
    }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      grid(svg, VW, VH, 20);
      if (cT.checked && cur.id !== 'ladder') { var tp = cur.trace ? null : null; }
      if (cT.checked && trail.length > 1) K.mk('polyline', { points: K.P(trail), fill: 'none', stroke: '#d1495b', 'stroke-width': 2, 'stroke-dasharray': '2 3' }, svg);
      lastM = build();
      if (cT.checked && cur.id !== 'ladder') { var pk = Object.keys(P)[0]; if (!trail.length || dist(trail[trail.length - 1], P[pk]) > 1.5) trail.push(P[pk].slice()); }
      Object.keys(P).forEach(function (k) {
        var p = P[k], c = K.mk('circle', { cx: p[0], cy: p[1], r: 9, fill: '#e07a00', stroke: '#fff', 'stroke-width': 2.5, style: 'cursor:move' }, svg);
        if (cur.id !== 'cyclic') K.txt(svg, p[0] - 20, p[1] - 10, k, { 'font-size': 16, 'font-weight': 700, fill: '#b35f00', 'pointer-events': 'none' });
        c.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; e.preventDefault(); drag = k; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } });
      });
      K.clear(meas);
      lastM.forEach(function (m) { var s = K.el('span', 'k3-m', null, meas); if (m[0]) K.el('b', null, m[0] + ': ', s); s.appendChild(document.createTextNode(m[1])); });
    }
    svg.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var q = K.svgPt(svg, e), sn = cur.snap || 5; q = [Math.max(12, Math.min(VW - 12, Math.round(q[0] / sn) * sn)), Math.max(12, Math.min(VH - 12, Math.round(q[1] / sn) * sn))];
      P[drag] = cons(drag, q); fix(); draw();
    });
    function up() { drag = null; }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    selI.addEventListener('change', load);
    var ex = K.bar(root); K.exportBar(ex, function () { return svg; }, 'dierevnisi', 'Διερεύνηση με δυναμική γεωμετρία');
    load();
  }

  /* =====================================================================
     3.8 ΟΡΙΣΜΟΙ ΩΣ ΠΕΡΙΓΡΑΦΕΣ
     ===================================================================== */
  var DPROPS = [
    ['p3', 'έχει 3 πλευρές'], ['p4', 'έχει 4 πλευρές'],
    ['allEq', 'όλες οι πλευρές είναι ίσες'], ['two', 'τουλάχιστον δύο πλευρές είναι ίσες'], ['oppEq', 'οι απέναντι πλευρές είναι ίσες'], ['adj', 'έχει δύο ζεύγη διαδοχικών πλευρών ίσα'],
    ['par2', 'και τα δύο ζεύγη απέναντι πλευρών είναι παράλληλα'], ['par1', 'έχει τουλάχιστον ένα ζεύγος παράλληλων πλευρών'],
    ['right1', 'έχει τουλάχιστον μία ορθή γωνία'], ['allRight', 'όλες οι γωνίες είναι ορθές'], ['acute', 'όλες οι γωνίες είναι οξείες'], ['obtuse', 'έχει μία αμβλεία γωνία'],
    ['dEq', 'οι διαγώνιοι είναι ίσες'], ['dPerp', 'οι διαγώνιοι είναι κάθετες'], ['dBis', 'οι διαγώνιοι διχοτομούνται'],
    ['axis', 'έχει άξονα συμμετρίας'], ['center', 'έχει κέντρο συμμετρίας'], ['convex', 'είναι κυρτό (χωρίς «εσοχή»)']
  ];
  var DSH = [
    [[-50, -50], [50, -50], [50, 50], [-50, 50]], [[0, -60], [60, 0], [0, 60], [-60, 0]], [[-70, -40], [70, -40], [70, 40], [-70, 40]], [[-30, -60], [30, -60], [30, 60], [-30, 60]],
    [[-40, -60], [60, -40], [40, 60], [-60, 40]], [[0, -70], [40, 0], [0, 70], [-40, 0]], [[-70, 0], [0, -40], [70, 0], [0, 40]], [[-60, -40], [40, -40], [60, 40], [-40, 40]],
    [[-30, -60], [50, -20], [30, 60], [-50, 20]], [[-40, -40], [40, -40], [70, 40], [-70, 40]], [[-30, -40], [60, -40], [60, 40], [-70, 40]], [[-20, -40], [30, -40], [70, 40], [-60, 40]],
    [[0, -70], [50, -20], [0, 60], [-50, -20]], [[-70, -30], [0, -60], [50, 30], [-40, 50]], [[0, -60], [60, 50], [0, 20], [-60, 50]],
    [[0, -60], [52, 30], [-52, 30]], [[-50, 50], [50, 50], [0, -60]], [[-50, -50], [-50, 50], [60, 50]], [[-60, 40], [60, 40], [-20, -60]], [[-70, 40], [60, 40], [-50, -20]]
  ];
  function shapeFacts(Q) {
    var f = { p3: Q.length === 3, p4: Q.length === 4 }, eq = function (x, y) { return Math.abs(x - y) <= 0.006 * Math.max(x, y); };
    var M = Q.map(function (p) { return [p[0], -p[1]]; });
    function sym() {
      var c = Q.reduce(function (s, p) { return [s[0] + p[0] / Q.length, s[1] + p[1] / Q.length]; }, [0, 0]), pts = Q;
      function same(A) { return A.every(function (a) { return pts.some(function (b) { return Math.abs(a[0] - b[0]) < 0.8 && Math.abs(a[1] - b[1]) < 0.8; }); }); }
      var ax = false; for (var th = 0; th < 180 && !ax; th += 0.5) { var B = mpt(c, th, 100); if (same(pts.map(function (p) { return reflP(p, c, B); }))) ax = true; }
      return { axis: ax, center: same(pts.map(function (p) { return rotP(p, c, 180); })) };
    }
    var s = sym(); f.axis = s.axis; f.center = s.center;
    if (Q.length === 3) {
      var S = triSides(Q), A = triAngles(Q), e = [eq(S[0], S[1]), eq(S[1], S[2]), eq(S[0], S[2])];
      f.allEq = e[0] && e[1]; f.two = e.some(Boolean); f.oppEq = false; f.adj = false; f.par2 = false; f.par1 = false;
      f.right1 = A.some(function (a) { return Math.abs(a - 90) < 0.6; }); f.allRight = false; f.acute = A.every(function (a) { return a < 89.4; }); f.obtuse = A.some(function (a) { return a > 90.6; });
      f.dEq = f.dPerp = f.dBis = false;
      f.convex = true;
      f.cls = { tri: 1, iso: f.two, eqt: f.allEq, rtri: f.right1 };
    } else {
      var r = quadProps(Q);
      f.allEq = r.allEq; f.two = [0, 1, 2, 3].some(function (i) { return [0, 1, 2, 3].some(function (j) { return i < j && eq(r.sides[i], r.sides[j]); }); });
      f.oppEq = r.eqOpp; f.adj = r.kite; f.par2 = r.nPar === 2; f.par1 = r.nPar >= 1;
      f.right1 = r.right.some(Boolean); f.allRight = r.allRight; f.acute = r.angles.every(function (a) { return a < 89.4; }); f.obtuse = r.angles.some(function (a) { return a > 90.6 && a < 179.4; });
      f.dEq = r.dEq; f.dPerp = r.dPerp; f.dBis = r.dBis; f.convex = r.convex;
      f.cls = { quad: 1, sq: r.allEq && r.allRight, rect: r.allRight, rhom: r.allEq && r.convex, para: r.nPar === 2, trap: r.nPar === 1 && r.convex, kite: r.kite && r.convex };
    }
    return f;
  }
  var DTARGET = [['sq', 'τετράγωνο'], ['rect', 'ορθογώνιο'], ['rhom', 'ρόμβος'], ['para', 'παραλληλόγραμμο'], ['trap', 'τραπέζιο'], ['kite', 'δελτοειδές'], ['iso', 'ισοσκελές τρίγωνο'], ['eqt', 'ισόπλευρο τρίγωνο'], ['rtri', 'ορθογώνιο τρίγωνο']];
  function DescribeApp(root) {
    var b1 = K.bar(root), lab = K.el('label', null, 'Περίγραψε: ', b1), selT = K.el('select', null, null, lab);
    var ACC = ['το τετράγωνο', 'το ορθογώνιο', 'τον ρόμβο', 'το παραλληλόγραμμο', 'το τραπέζιο', 'το δελτοειδές', 'το ισοσκελές τρίγωνο', 'το ισόπλευρο τρίγωνο', 'το ορθογώνιο τρίγωνο'];
    DTARGET.forEach(function (t, i) { K.el('option', null, ACC[i], selT).value = String(i); });
    K.el('option', null, '— ελεύθερα (χωρίς στόχο) —', selT).value = '-1';
    K.btn(b1, 'Έλεγχος ✓', null, function () { check(); });
    K.btn(b1, 'Καθάρισε', null, function () { DPROPS.forEach(function (p) { st[p[0]] = 0; }); shown = false; paint(); });
    var wrap = K.el('div', 'k3-dwrap', null, root), left = K.el('div', 'k3-dprops', null, wrap), right = K.el('div', 'k3-dgal', null, wrap);
    var inf = K.info(root);
    var st = {}, btns = {}, facts = DSH.map(shapeFacts), cards = [], shown = false;
    K.el('div', 'k3-dhelp', 'Πάτα μία φορά για «πρέπει να ισχύει» (✓), δύο φορές για «δεν πρέπει να ισχύει» (✗), τρεις για «αδιάφορο».', left);
    DPROPS.forEach(function (p) { st[p[0]] = 0; var b = K.el('button', 'k3-dp', '', left); b.type = 'button'; b.addEventListener('click', function () { st[p[0]] = st[p[0]] === 0 ? 1 : st[p[0]] === 1 ? -1 : 0; shown = false; paint(); }); btns[p[0]] = b; });
    DSH.forEach(function (Q, i) {
      var c = K.el('div', 'k3-dcard', null, right), s = K.mk('svg', { viewBox: '-80 -75 160 150', width: 76, height: 72, 'aria-label': 'Σχήμα ' + (i + 1) }, c);
      K.mk('polygon', { points: K.P(Q), fill: '#f2cc8f', stroke: '#23262b', 'stroke-width': 3, 'stroke-linejoin': 'round' }, s);
      K.el('span', 'k3-dnum', String(i + 1), c); cards.push(c);
    });
    function matches(D) { return facts.map(function (f) { return DPROPS.every(function (p) { var v = D[p[0]]; return v === 0 || (v === 1 ? f[p[0]] : !f[p[0]]); }); }); }
    function target() { var i = +selT.value; return i < 0 ? null : facts.map(function (f) { return !!f.cls[DTARGET[i][0]]; }); }
    function paint() {
      DPROPS.forEach(function (p) { var v = st[p[0]], b = btns[p[0]]; b.textContent = (v === 1 ? '✓ ' : v === -1 ? '✗ ' : '· ') + (v === -1 ? 'ΔΕΝ ' : '') + p[1]; b.className = 'k3-dp' + (v === 1 ? ' on' : v === -1 ? ' off' : ''); });
      var M = matches(st), T = target(), used = DPROPS.filter(function (p) { return st[p[0]]; }).length;
      cards.forEach(function (c, i) {
        var cls = 'k3-dcard' + (M[i] ? ' m' : '');
        if (shown && T) cls += M[i] && T[i] ? ' good' : M[i] && !T[i] ? ' extra' : !M[i] && T[i] ? ' miss' : '';
        c.className = cls;
      });
      if (!shown) K.say(inf, used ? 'Η περιγραφή σου (' + used + ' ιδιότητ' + (used === 1 ? 'α' : 'ες') + ') ταιριάζει σε ' + M.filter(Boolean).length + ' από τα ' + DSH.length + ' σχήματα (με πράσινο πλαίσιο).' + (T ? ' Πάτα «Έλεγχος» για να δεις αν περιγράφει ακριβώς το σχήμα-στόχο.' : '') : 'Διάλεξε ιδιότητες για να φτιάξεις μια περιγραφή. Τα σχήματα που ταιριάζουν παίρνουν πράσινο πλαίσιο.');
    }
    function check() {
      var T = target(); if (!T) { K.say(inf, 'Διάλεξε πρώτα ένα σχήμα-στόχο.', 'warn'); return; }
      shown = true; paint();
      var M = matches(st), extra = [], miss = [];
      M.forEach(function (m, i) { if (m && !T[i]) extra.push(i + 1); if (!m && T[i]) miss.push(i + 1); });
      var name = DTARGET[+selT.value][1];
      if (!extra.length && !miss.length) {
        var keys = DPROPS.filter(function (p) { return st[p[0]]; }).map(function (p) { return p[0]; }), red = [];
        keys.forEach(function (k) { var D = {}; Object.keys(st).forEach(function (x) { D[x] = st[x]; }); D[k] = 0; var M2 = matches(D); if (M2.every(function (m, i) { return m === T[i]; })) red.push(k); });
        var lbl = function (k) { return '«' + (st[k] === -1 ? 'δεν ' : '') + DPROPS.filter(function (p) { return p[0] === k; })[0][1] + '»'; };
        K.say(inf, 'Η περιγραφή σου ταιριάζει ακριβώς σε όλα τα σχήματα «' + name + '» της συλλογής, και μόνο σε αυτά! Χρησιμοποίησες ' + (keys.length === 1 ? 'μία ιδιότητα.' : keys.length + ' ιδιότητες.') + (red.length ? ' Μπορείς να σβήσεις, μία-μία, και τις ' + red.map(lbl).join(', ') + ': η περιγραφή μένει σωστή. Πόσο σύντομη μπορεί να γίνει; Αυτό θα μας απασχολήσει στο κεφάλαιο 4, με τους ορισμούς.' : ' Και καμία δεν περισσεύει: είναι η πιο σύντομη περιγραφή που βρήκες!'), 'ok');
      } else {
        var t = [];
        if (extra.length) t.push('Είναι πολύ πλατιά: ταιριάζει και σε σχήματα που ΔΕΝ είναι ' + name + ' (κόκκινα: ' + extra.join(', ') + '). Πρόσθεσε μια ιδιότητα που τα αποκλείει.');
        if (miss.length) t.push('Είναι πολύ στενή: αφήνει έξω σχήματα που ΕΙΝΑΙ ' + name + ' (πορτοκαλί: ' + miss.join(', ') + '). Κάποια ιδιότητα δεν ισχύει πάντα!');
        K.say(inf, t.join(' '), 'warn');
      }
    }
    selT.addEventListener('change', function () { shown = false; paint(); });
    paint();
  }

  /* ---- 22. Το τηλέφωνο των σχημάτων ---- */
  var PHONE = [
    ['Ένα τετράπλευρο με ίσες διαγωνίους.', function (r) { return r.convex && r.dEq; }, ['square', 'rect', 'isotrap', 'any', 'kite', 'righttrap', 'trap']],
    ['Ένα τετράπλευρο με κάθετες διαγωνίους.', function (r) { return r.convex && r.dPerp; }, ['square', 'rhombus', 'kite', 'any', 'isotrap', 'trap', 'righttrap']],
    ['Ένα τετράπλευρο με τέσσερις ίσες πλευρές.', function (r) { return r.convex && r.allEq; }, ['square', 'rhombus']],
    ['Ένα τετράπλευρο με τέσσερις ίσες πλευρές και μία ορθή γωνία.', function (r) { return r.convex && r.allEq && r.right.some(Boolean); }, ['square']],
    ['Ένα τετράπλευρο με δύο ζεύγη ίσων πλευρών.', function (r) { return r.convex && (r.eqOpp || r.kite); }, ['square', 'rect', 'rhombus', 'para', 'kite']],
    ['Ένα τετράπλευρο με διαγωνίους που διχοτομούνται και είναι ίσες.', function (r) { return r.convex && r.dBis && r.dEq; }, ['square', 'rect']],
    ['Ένα τετράπλευρο με ένα ζεύγος παράλληλων πλευρών και μία ορθή γωνία.', function (r) { return r.convex && r.nPar >= 1 && r.right.some(Boolean); }, ['righttrap', 'rect', 'square']],
    ['Ένα τετράπλευρο με δύο ζεύγη απέναντι γωνιών ίσες.', function (r) { return r.convex && r.oppAng; }, ['para', 'rect', 'rhombus', 'square']]
  ];
  function PhoneApp(root) {
    var VW = 640, VH = 380;
    var b1 = K.bar(root), lab = K.el('label', null, 'Περιγραφή: ', b1), selP = K.el('select', null, null, lab);
    PHONE.forEach(function (p, i) { K.el('option', null, (i + 1) + '. ' + p[0], selP).value = String(i); });
    K.btn(b1, 'Έλεγχος: ταιριάζει; ✓', null, function () { check(); });
    var goal = K.el('div', 'kt-goal', null, root);
    var svg = K.board(root, VW, VH, 'Φτιάξε ένα τετράπλευρο που ταιριάζει στην περιγραφή, σέρνοντας τις τέσσερις κορυφές');
    var inf = K.info(root), found = K.el('div', 'k3-found', null, root);
    var Q = [[180, 100], [460, 80], [520, 300], [140, 290]], drag = null, got = {};
    function cur() { return PHONE[+selP.value]; }
    function draw() {
      K.clear(svg); K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg); grid(svg, VW, VH, 20);
      var r = quadProps(Q); drawQuad(svg, r, { diag: true });
      Q.forEach(function (p, i) { var c = K.mk('circle', { cx: p[0], cy: p[1], r: 9, fill: QCOL[i], stroke: '#fff', 'stroke-width': 2.5, style: 'cursor:move' }, svg); c.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; e.preventDefault(); drag = i; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } }); });
      var c = cur(), g = got[+selP.value] || {};
      goal.textContent = '«' + c[0] + '» Φτιάξε ένα τέτοιο σχήμα. Μετά φτιάξε ένα άλλο, διαφορετικού είδους, που να ταιριάζει κι αυτό στην ίδια περιγραφή!';
      K.clear(found); K.el('b', null, 'Είδη που βρήκες με αυτή την περιγραφή: ', found);
      var ks = Object.keys(g); if (!ks.length) K.el('span', null, 'κανένα ακόμη', found);
      ks.forEach(function (k) { K.el('span', 'k3-chip', QTYPES[k], found); });
    }
    function check() {
      var r = quadProps(Q), c = cur(), g = got[+selP.value] = got[+selP.value] || {};
      if (r.crossed || r.flat) { K.say(inf, 'Αυτό δεν είναι τετράπλευρο. Μετακίνησε τις κορυφές.', 'warn'); return; }
      if (!c[1](r)) { K.say(inf, 'Το ' + r.name + ' που έφτιαξες δεν ταιριάζει στην περιγραφή. Κοίτα τις μετρήσεις: τι λείπει;', 'warn'); return; }
      var nw = !g[r.type]; g[r.type] = 1; var n = Object.keys(g).length, tot = c[2].length;
      draw();
      if (tot === 1) K.say(inf, 'Ταιριάζει: είναι ' + r.name + '! Δοκίμασε να φτιάξεις κάτι άλλο με την ίδια περιγραφή… Δεν γίνεται: αυτή η περιγραφή ταιριάζει ΜΟΝΟ στο τετράγωνο. Είναι αρκετή για να το «αναγνωρίσει» κάποιος στο τηλέφωνο!', 'ok');
      else K.say(inf, (nw ? 'Ταιριάζει, και είναι νέο είδος: ' : 'Ταιριάζει, αλλά αυτό το είδος το βρήκες ήδη: ') + r.name + '. ' + (n >= 2 ? 'Η ίδια περιγραφή ταιριάζει σε ' + n + ' διαφορετικά είδη: δεν αρκεί για να ξέρει ο φίλος σου στο τηλέφωνο ποιο σχήμα εννοείς!' : 'Μπορείς να φτιάξεις και κάτι διαφορετικό με την ίδια περιγραφή;'), 'ok');
    }
    svg.addEventListener('pointermove', function (e) { if (drag == null) return; var q = K.svgPt(svg, e); Q[drag] = [Math.max(20, Math.min(VW - 20, Math.round(q[0] / 20) * 20)), Math.max(20, Math.min(VH - 20, Math.round(q[1] / 20) * 20))]; draw(); });
    function up() { drag = null; }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    selP.addEventListener('change', function () { draw(); K.say(inf, 'Σύρε τις κορυφές και πάτα «Έλεγχος».'); });
    draw(); K.say(inf, 'Φαντάσου ότι περιγράφεις ένα σχήμα σε έναν φίλο στο τηλέφωνο. Η περιγραφή αρκεί για να φτιάξει ακριβώς το σχήμα που σκέφτεσαι; Σύρε τις κορυφές και πάτα «Έλεγχος».');
  }

  /* βοηθητικά για τα επόμενα κεφάλαια (kef4.js κ.λπ.) */
  window.SGK3 = { grid: grid, dist: dist, fmt: fmt, cm: cm, mdir: mdir, nrm: nrm, angAt: angAt, mpt: mpt, ticks: ticks, rightMark: rightMark, quadProps: quadProps, drawQuad: drawQuad, QTYPES: QTYPES, QL: QL, QCOL: QCOL, reflP: reflP, rotP: rotP, lineX: lineX, clipT: clipT, at: at, arrowHead: arrowHead, roundTo: roundTo, miniQuad: miniQuad, triAngles: triAngles, triSides: triSides };

  document.addEventListener('DOMContentLoaded', function () {
    K = window.SGKit; if (!K) return;
    function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), function (r) { try { fn(r); } catch (e) { if (window.console) console.error(e); } }); }
    each('.k3-lines', LinesApp);
    each('.k3-angle', AngleApp);
    each('.k3-perp', PerpApp);
    each('.k3-tri', TriClassApp);
    each('.k3-cev', CevApp);
    each('.k3-sum', SumApp);
    each('.k3-quad', QuadApp);
    each('.k3-diag', DiagApp);
    each('.k3-ptable', PropTableApp);
    each('.k3-circ', CircleApp);
    each('.k3-insc', InscribedApp);
    each('.k3-pi', PiApp);
    each('.k3-trans', TransformApp);
    each('.k3-comp', ComposeApp);
    each('.k3-symfig', SymFigApp);
    each('.k3-perarea', PerimAreaApp);
    each('.k3-decomp', DecompApp);
    each('.k3-vol', VolumeApp);
    each('.k3-dragtest', DragTestApp);
    each('.k3-explore', ExploreApp);
    each('.k3-desc', DescribeApp);
    each('.k3-phone', PhoneApp);
  });
})();
