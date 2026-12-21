/* Σχολική Γεωμετρία · Διαδραστικά εργαλεία της ενότητας 2.4 (Κατηγοριοποίηση)
   Ταξινομητής σχημάτων (ομάδες, Venn, ελεύθερες ομάδες), «Μάντεψε τον κανόνα»,
   «Μέσα ή έξω;» σε λαβύρινθο. Χρειάζεται το kommatia.js (window.SGKit). */
(function () {
  'use strict';
  var SHAPES = [{"id": "tri", "n": "το τρίγωνο", "d": "M50 10 L90 85 L10 85 Z", "cl": 1, "k": "s", "s": 3}, {"id": "tri2", "n": "το στραβό τρίγωνο", "d": "M10 80 L92 62 L30 12 Z", "cl": 1, "k": "s", "s": 3}, {"id": "sq", "n": "το τετράγωνο", "d": "M18 18 H82 V82 H18 Z", "cl": 1, "k": "s", "s": 4}, {"id": "rect", "n": "το ορθογώνιο", "d": "M6 30 H94 V70 H6 Z", "cl": 1, "k": "s", "s": 4}, {"id": "rhomb", "n": "ο ρόμβος", "d": "M50 6 L82 50 L50 94 L18 50 Z", "cl": 1, "k": "s", "s": 4}, {"id": "trap", "n": "το τραπέζιο", "d": "M30 25 H70 L92 78 H8 Z", "cl": 1, "k": "s", "s": 4}, {"id": "pent", "n": "το πεντάγωνο", "d": "M50 8 L92 40 L76 90 L24 90 L8 40 Z", "cl": 1, "k": "s", "s": 5}, {"id": "hex", "n": "το εξάγωνο", "d": "M28 12 H72 L94 50 L72 88 H28 L6 50 Z", "cl": 1, "k": "s", "s": 6}, {"id": "star", "n": "το αστέρι", "d": "M50.0 8.0 L61.2 37.6 L92.8 39.1 L68.1 58.9 L76.5 89.4 L50.0 72.0 L23.5 89.4 L31.9 58.9 L7.2 39.1 L38.8 37.6 Z", "cl": 1, "k": "s", "s": 10}, {"id": "arrow", "n": "το βέλος", "d": "M6 38 H55 V16 L94 50 L55 84 V62 H6 Z", "cl": 1, "k": "s", "s": 7}, {"id": "L", "n": "το σχήμα Γ", "d": "M15 8 H45 V60 H90 V92 H15 Z", "cl": 1, "k": "s", "s": 6}, {"id": "circ", "n": "ο κύκλος", "d": "M10 50 A40 40 0 1 0 90 50 A40 40 0 1 0 10 50 Z", "cl": 1, "k": "c", "s": 0}, {"id": "ell", "n": "η έλλειψη", "d": "M5 50 A45 27 0 1 0 95 50 A45 27 0 1 0 5 50 Z", "cl": 1, "k": "c", "s": 0}, {"id": "cloud", "n": "το συννεφάκι", "d": "M30 32 C30 10 60 6 66 26 C88 22 96 48 80 58 C92 80 62 92 50 76 C36 94 8 82 18 62 C2 52 12 30 30 32 Z", "cl": 1, "k": "c", "s": 0}, {"id": "heart", "n": "η καρδιά", "d": "M50 90 C10 62 4 34 22 20 C36 10 48 20 50 30 C52 20 64 10 78 20 C96 34 90 62 50 90 Z", "cl": 1, "k": "c", "s": 0}, {"id": "moon", "n": "το μισοφέγγαρο", "d": "M62 8 A42 42 0 1 0 62 92 A50 50 0 0 1 62 8 Z", "cl": 1, "k": "c", "s": 0}, {"id": "egg", "n": "το αβγό", "d": "M50 6 C76 6 90 46 88 64 C86 84 68 94 50 94 C32 94 14 84 12 64 C10 46 24 6 50 6 Z", "cl": 1, "k": "c", "s": 0}, {"id": "semi", "n": "το ημικύκλιο", "d": "M6 70 A44 44 0 0 1 94 70 Z", "cl": 1, "k": "m", "s": 0}, {"id": "pie", "n": "το κομμάτι πίτας", "d": "M14 90 V20 A70 70 0 0 1 84 90 Z", "cl": 1, "k": "m", "s": 0}, {"id": "arch", "n": "το τούνελ", "d": "M18 92 V48 A32 32 0 0 1 82 48 V92 Z", "cl": 1, "k": "m", "s": 0}, {"id": "stad", "n": "το «στάδιο»", "d": "M30 28 H70 A22 22 0 0 1 70 72 H30 A22 22 0 0 1 30 28 Z", "cl": 1, "k": "m", "s": 0}, {"id": "drop", "n": "η σταγόνα", "d": "M50 4 L79 58 A32 32 0 1 1 21 58 Z", "cl": 1, "k": "m", "s": 0}, {"id": "cone", "n": "το χωνάκι παγωτό", "d": "M50 95 L20 42 A30 30 0 0 1 80 42 Z", "cl": 1, "k": "m", "s": 0}, {"id": "zig", "n": "το ζιγκ-ζαγκ", "d": "M6 70 L26 30 L46 70 L66 30 L86 70", "cl": 0, "k": "s", "s": 0}, {"id": "vee", "n": "η γωνία", "d": "M10 18 L50 86 L90 18", "cl": 0, "k": "s", "s": 0}, {"id": "cup", "n": "το ανοιχτό κουτί", "d": "M18 14 V86 H82 V14", "cl": 0, "k": "s", "s": 0}, {"id": "otri", "n": "το τρίγωνο που δεν κλείνει", "d": "M42 16 L10 84 H90 L62 42", "cl": 0, "k": "s", "s": 0}, {"id": "steps", "n": "τα σκαλοπάτια", "d": "M8 90 V66 H34 V42 H60 V18 H92", "cl": 0, "k": "s", "s": 0}, {"id": "arc", "n": "το τόξο", "d": "M8 72 A44 44 0 0 1 92 72", "cl": 0, "k": "c", "s": 0}, {"id": "wave", "n": "το κύμα", "d": "M4 50 C20 12 36 12 50 50 C64 88 80 88 96 50", "cl": 0, "k": "c", "s": 0}, {"id": "spiral", "n": "το σαλιγκάρι", "d": "M50 50 A6 6 0 0 1 62 50 A12 12 0 0 1 38 50 A18 18 0 0 1 74 50 A24 24 0 0 1 26 50 A30 30 0 0 1 86 50", "cl": 0, "k": "c", "s": 0}, {"id": "C", "n": "το γράμμα C", "d": "M80 24 A38 38 0 1 0 80 76", "cl": 0, "k": "c", "s": 0}, {"id": "hook", "n": "το αγκίστρι", "d": "M66 6 V60 A22 22 0 0 1 22 60", "cl": 0, "k": "m", "s": 0}, {"id": "smile", "n": "το χαμόγελο", "d": "M8 30 L30 52 A28 28 0 0 0 70 52 L92 30", "cl": 0, "k": "m", "s": 0}, {"id": "cane", "n": "το μπαστούνι", "d": "M30 94 V40 A22 22 0 0 1 74 40 V52", "cl": 0, "k": "m", "s": 0}];
  var COLS = ['#3d85c6', '#e07a5f', '#4f9a6e', '#9d7cc1', '#c9921f', '#d1495b'];
  var KINDS = { s: 'μόνο ευθείες γραμμές', c: 'μόνο καμπύλες γραμμές', m: 'και ευθείες και καμπύλες γραμμές' };
  var K;

  function rnd(n) { return Math.floor(Math.random() * n); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function pickFrom(pool, n) { var a = shuffle(pool.slice()), out = []; for (var i = 0; i < n; i++) out.push(a[i % a.length]); return out; }
  function deco(s) { return { s: s, col: COLS[rnd(COLS.length)], rot: [0, 0, 15, -20, 30, 90, 180, -45][rnd(8)], sc: 0.68 + Math.random() * 0.32 }; }
  /* σχεδιάζει ένα σχήμα μέσα σε τετράγωνο πλευράς size, με πάνω αριστερή γωνία (x, y) */
  function shapeEl(parent, c, x, y, size, card) {
    var g = K.mk('g', { transform: 'translate(' + x + ',' + y + ')' }, parent);
    if (card) K.mk('rect', { x: 0, y: 0, width: size, height: size, rx: 10, fill: '#fff', stroke: '#d8d0c0', 'stroke-width': 1.2 }, g);
    var k = size / 100 * c.sc * (card ? 0.82 : 1);
    var inner = K.mk('g', { transform: 'translate(' + size / 2 + ',' + size / 2 + ') rotate(' + c.rot + ') scale(' + k.toFixed(4) + ') translate(-50,-50)' }, g);
    K.mk('path', { d: c.s.d, fill: c.s.cl ? c.col : 'none', 'fill-opacity': c.s.cl ? 0.3 : 0, stroke: c.col, 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'vector-effect': 'non-scaling-stroke' }, inner);
    return g;
  }

  /* =====================================================================
     1. ΤΑΞΙΝΟΜΗΤΗΣ
     ===================================================================== */
  function SortApp(root) {
    var VW = 900, VH = 560, C = 80, TOP = 196;
    var MODES = {
      line: { t: 'Ευθύγραμμα, καμπυλόγραμμα, μικτά', bins: ['Ευθύγραμμα', 'Καμπυλόγραμμα', 'Μικτά'], ans: function (s) { return 'scm'.indexOf(s.k); },
        why: function (s) { return cap(s.n) + ' έχει ' + KINDS[s.k] + '.'; } },
      open: { t: 'Ανοιχτά και κλειστά', bins: ['Κλειστά', 'Ανοιχτά'], ans: function (s) { return s.cl ? 0 : 1; },
        why: function (s) { return cap(s.n) + (s.cl ? ' είναι κλειστό: η γραμμή του ξεκινά και τελειώνει στο ίδιο σημείο, και έχει «μέσα» και «έξω».' : ' είναι ανοιχτό: η γραμμή του έχει δύο άκρες που δεν ενώνονται.'); } },
      venn: { t: 'Διάγραμμα Venn: κλειστά και ευθύγραμμα', venn: true, ans: function (s) { return (s.cl ? 1 : 0) + (s.k === 's' ? 2 : 0); },
        why: function (s) { return cap(s.n) + ' είναι ' + (s.cl ? 'κλειστό' : 'ανοιχτό') + ' και έχει ' + KINDS[s.k] + '.'; } },
      free: { t: 'Οι δικές μου ομάδες', free: true }
    };
    var b1 = K.bar(root), lab = K.el('label', null, 'Ταξινόμηση: ', b1), selM = K.el('select', null, null, lab);
    Object.keys(MODES).forEach(function (k) { K.el('option', null, MODES[k].t, selM).value = k; });
    var bCheck = K.btn(b1, 'Έλεγχος ✓', 'Έλεγξε την ταξινόμησή σου', check);
    K.btn(b1, 'Νέα σχήματα', null, function () { reset(); });
    var gFree = K.el('div', 'kt-bar', null, root), lab2 = K.el('label', null, 'Ομάδες: ', gFree), selN = K.el('select', null, null, lab2);
    [2, 3, 4].forEach(function (n) { K.el('option', null, String(n), selN).value = n; });
    var names = [], DEF = ['Ομάδα 1', 'Ομάδα 2', 'Ομάδα 3', 'Ομάδα 4'];
    for (var i = 0; i < 4; i++) { var inp = K.el('input', 'kt-input', null, gFree); inp.type = 'text'; inp.maxLength = 30; inp.placeholder = 'Όνομα ομάδας ' + (i + 1); inp.addEventListener('input', function () { draw(); }); names.push(inp); }
    var svg = K.board(root, VW, VH, 'Ταξινομητής σχημάτων: σύρε κάθε σχήμα στην ομάδα που ταιριάζει');
    var inf = K.info(root);
    var b3 = K.bar(root); K.exportBar(b3, function () { return svg; }, 'taxinomisi.png', 'Η ταξινόμησή μου');
    var cards = [], drag = null, marks = false;

    function M() { return MODES[selM.value]; }
    function nb() { return M().free ? +selN.value : (M().bins ? M().bins.length : 0); }
    function reset() {
      var m = selM.value, pool = [], byK = {};
      SHAPES.forEach(function (s) { var k = (s.cl ? 'C' : 'O') + s.k; (byK[k] = byK[k] || []).push(s); });
      if (m === 'line') pool = pickFrom(byK.Cs, 4).concat(pickFrom(byK.Cc, 4), pickFrom(byK.Cm, 4));
      else if (m === 'open') pool = pickFrom(byK.Cs, 2).concat(pickFrom(byK.Cc, 2), pickFrom(byK.Cm, 2), pickFrom(byK.Os, 2), pickFrom(byK.Oc, 2), pickFrom(byK.Om, 2));
      else if (m === 'venn') pool = pickFrom(byK.Cs, 3).concat(pickFrom(byK.Cc.concat(byK.Cm), 3), pickFrom(byK.Os, 3), pickFrom(byK.Oc.concat(byK.Om), 3));
      else pool = pickFrom(byK.Cs, 3).concat(pickFrom(byK.Cc, 2), pickFrom(byK.Cm, 2), pickFrom(byK.Os, 2), pickFrom(byK.Oc, 2), pickFrom(byK.Om, 1));
      cards = shuffle(pool).map(function (s, i) {
        var c = deco(s), x = 450 - 3 * 92 + (i % 6) * 92 + 6, y = i < 6 ? 12 : 104;
        c.home = [x, y]; c.x = x; c.y = y; c.bin = -1; return c;
      });
      marks = false; gFree.style.display = M().free ? '' : 'none'; bCheck.style.display = M().free ? 'none' : '';
      names.forEach(function (n, i) { n.style.display = i < nb() ? '' : 'none'; });
      draw();
    }
    function bins() {
      var n = nb(), w = (VW - 20 - (n - 1) * 10) / n, out = [];
      for (var i = 0; i < n; i++) out.push({ x: 10 + i * (w + 10), y: TOP, w: w, h: VH - TOP - 10 });
      return out;
    }
    var VA = { cx: 345, cy: 388, rx: 225, ry: 152 }, VB = { cx: 555, cy: 388, rx: 225, ry: 152 };
    function inE(e, x, y) { var a = (x - e.cx) / e.rx, b = (y - e.cy) / e.ry; return a * a + b * b <= 1; }
    function region(c) { var x = c.x + C / 2, y = c.y + C / 2; if (y < TOP) return -1; return (inE(VA, x, y) ? 1 : 0) + (inE(VB, x, y) ? 2 : 0); }
    function label(i) { return M().free ? (names[i].value.trim() || DEF[i]) : M().bins[i]; }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fbf8f2' }, svg);
      K.mk('rect', { x: 6, y: 6, width: VW - 12, height: TOP - 14, rx: 10, fill: 'none', stroke: '#e4dccb', 'stroke-dasharray': '6 6' }, svg);
      if (M().venn) {
        K.mk('rect', { x: 10, y: TOP, width: VW - 20, height: VH - TOP - 10, rx: 12, fill: '#fff', stroke: '#8a8f98', 'stroke-width': 1.5 }, svg);
        K.txt(svg, 22, TOP + 22, 'Όλα τα σχήματα', { 'font-weight': 600 });
        K.mk('ellipse', { cx: VA.cx, cy: VA.cy, rx: VA.rx, ry: VA.ry, fill: '#3d85c6', 'fill-opacity': 0.08, stroke: '#3d85c6', 'stroke-width': 2.5 }, svg);
        K.mk('ellipse', { cx: VB.cx, cy: VB.cy, rx: VB.rx, ry: VB.ry, fill: '#e07a5f', 'fill-opacity': 0.08, stroke: '#e07a5f', 'stroke-width': 2.5 }, svg);
        K.txt(svg, 190, TOP + 52, 'Κλειστά', { 'font-weight': 700, fill: '#1f5f8b', 'font-size': 16, 'text-anchor': 'middle' });
        K.txt(svg, 710, TOP + 52, 'Μόνο ευθείες γραμμές', { 'font-weight': 700, fill: '#a04a32', 'font-size': 16, 'text-anchor': 'middle' });
      } else {
        bins().forEach(function (b, i) {
          K.mk('rect', { x: b.x, y: b.y, width: b.w, height: b.h, rx: 12, fill: '#fff', stroke: '#8a8f98', 'stroke-width': 1.5 }, svg);
          K.mk('rect', { x: b.x, y: b.y, width: b.w, height: 34, rx: 12, fill: ['#e3eef6', '#f6e3dc', '#e3f1e8', '#efe6f6'][i] }, svg);
          K.txt(svg, b.x + b.w / 2, b.y + 23, label(i), { 'font-weight': 700, 'font-size': 15, fill: '#23262b', 'text-anchor': 'middle' });
          var n = cards.filter(function (c) { return c.bin === i; }).length;
          K.txt(svg, b.x + b.w - 10, b.y + b.h - 10, n + (n === 1 ? ' σχήμα' : ' σχήματα'), { 'font-size': 12, 'text-anchor': 'end', fill: '#8a8f98' });
        });
      }
      K.txt(svg, VW - 16, TOP - 14, 'Σύρε κάθε σχήμα σε μια ομάδα', { 'font-size': 12, fill: '#8a8f98', 'text-anchor': 'end' });
      cards.forEach(function (c) {
        var cs = c.sz || C, g = shapeEl(svg, c, c.x, c.y, cs, true); c.el = g; g.style.cursor = 'grab';
        K.mk('title', null, g).textContent = cap(c.s.n);
        if (marks && c.ok != null) {
          K.mk('circle', { cx: cs - 6, cy: 6, r: 11, fill: c.ok ? '#2e7d32' : '#b3261e', stroke: '#fff', 'stroke-width': 2 }, g);
          K.txt(g, cs - 6, 11, c.ok ? '✓' : '✗', { 'text-anchor': 'middle', fill: '#fff', 'font-size': 14, 'font-weight': 700 });
        }
        g.addEventListener('pointerdown', function (e) { grab(e, c); });
      });
      if (!marks) status();
    }
    function status() {
      var placed = cards.filter(function (c) { return M().venn ? region(c) >= 0 : c.bin >= 0; }).length;
      if (M().free) {
        var parts = []; for (var i = 0; i < nb(); i++) parts.push('«' + label(i) + '»: ' + cards.filter(function (c) { return c.bin === i; }).length);
        K.say(inf, 'Φτιάξε τις δικές σου ομάδες και δώσε τους όνομα. ' + parts.join(' · ') + '. Έμειναν ' + (cards.length - placed) + '. Μπορεί ένας συμμαθητής σου να μαντέψει τον κανόνα σου;');
      } else K.say(inf, 'Έβαλες ' + placed + ' από ' + cards.length + ' σχήματα. Όταν τελειώσεις, πάτα «Έλεγχος». Το χρώμα, το μέγεθος και η θέση ενός σχήματος δεν παίζουν ρόλο εδώ.');
    }
    function grab(e, c) {
      if (!K.onTap(e)) return;
      e.preventDefault();
      cards.splice(cards.indexOf(c), 1); cards.push(c); marks = false;
      var q = K.svgPt(svg, e); drag = { c: c, dx: q[0] - c.x, dy: q[1] - c.y };
      draw();
      try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ }
    }
    svg.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var q = K.svgPt(svg, e); drag.c.x = q[0] - drag.dx; drag.c.y = q[1] - drag.dy;
      drag.c.el.setAttribute('transform', 'translate(' + drag.c.x + ',' + drag.c.y + ')');
    });
    function drop() {
      if (!drag) return;
      var c = drag.c, cx = c.x + (c.sz || C) / 2, cy = c.y + (c.sz || C) / 2; drag = null; c.sz = C;
      if (M().venn) {
        if (cy < TOP) { c.x = c.home[0]; c.y = c.home[1]; }
        else { c.x = Math.max(14, Math.min(VW - 14 - C, c.x)); c.y = Math.max(TOP + 4, Math.min(VH - 14 - C, c.y)); }
      } else {
        c.bin = -1;
        bins().forEach(function (b, i) { if (cx >= b.x && cx <= b.x + b.w && cy >= b.y && cy <= b.y + b.h) c.bin = i; });
        layout(); if (c.bin < 0) { c.x = c.home[0]; c.y = c.home[1]; }
      }
      draw();
    }
    function layout() {
      bins().forEach(function (b, i) {
        var mine = cards.filter(function (c) { return c.bin === i; }), n = mine.length, sz = C, cols = 1;
        for (sz = C; sz > 34; sz -= 2) { cols = Math.max(1, Math.floor((b.w - 8) / (sz + 6))); if (Math.ceil(n / cols) * (sz + 6) <= b.h - 62) break; }
        var x0 = b.x + (b.w - cols * (sz + 6) + 6) / 2;
        mine.forEach(function (c, k) { c.sz = sz; c.x = x0 + (k % cols) * (sz + 6); c.y = b.y + 42 + Math.floor(k / cols) * (sz + 6); });
      });
      cards.forEach(function (c) { if (c.bin < 0) c.sz = C; });
    }
    svg.addEventListener('pointerup', drop); svg.addEventListener('pointercancel', drop);
    function check() {
      var m = M(), ok = 0, bad = 0, left = 0, first = null;
      cards.forEach(function (c) {
        var got = m.venn ? region(c) : c.bin;
        if (got < 0) { c.ok = null; left++; return; }
        c.ok = got === m.ans(c.s);
        if (c.ok) ok++; else { bad++; if (!first) first = c; }
      });
      marks = true; draw();
      if (!bad && !left) K.say(inf, 'Μπράβο! Όλα τα σχήματα είναι στη σωστή ομάδα.', 'ok');
      else K.say(inf, 'Σωστά: ' + ok + ' · λάθος: ' + bad + (left ? ' · δεν τα έβαλες ακόμη: ' + left : '') + '.' + (first ? ' Κοίτα ξανά: ' + m.why(first.s) : ''), bad ? 'warn' : '');
    }
    var dm = root.getAttribute('data-mode'); if (dm && MODES[dm]) selM.value = dm;
    selM.addEventListener('change', reset);
    selN.addEventListener('change', function () { cards.forEach(function (c) { if (c.bin >= nb()) { c.bin = -1; c.x = c.home[0]; c.y = c.home[1]; } }); names.forEach(function (n, i) { n.style.display = i < nb() ? '' : 'none'; }); layout(); draw(); });
    reset();
  }

  /* =====================================================================
     2. ΜΑΝΤΕΨΕ ΤΟΝ ΚΑΝΟΝΑ
     ===================================================================== */
  var RULES = [
    { t: 'Είναι κλειστό', f: function (s) { return !!s.cl; } },
    { t: 'Είναι ανοιχτό', f: function (s) { return !s.cl; } },
    { t: 'Έχει μόνο ευθείες γραμμές', f: function (s) { return s.k === 's'; } },
    { t: 'Έχει τουλάχιστον μία καμπύλη γραμμή', f: function (s) { return s.k !== 's'; } },
    { t: 'Έχει και ευθείες και καμπύλες γραμμές', f: function (s) { return s.k === 'm'; } },
    { t: 'Είναι κλειστό με 4 ευθείες πλευρές', f: function (s) { return s.cl && s.s === 4; } },
    { t: 'Είναι κλειστό με 3 ευθείες πλευρές (τρίγωνο)', f: function (s) { return s.cl && s.s === 3; } },
    { t: 'Είναι κλειστό και έχει μόνο καμπύλες γραμμές', f: function (s) { return s.cl && s.k === 'c'; } }
  ];
  var FAKE = ['Έχει μπλε χρώμα', 'Είναι μεγάλο', 'Είναι γυρισμένο λοξά'];

  function RuleApp(root) {
    var VW = 900, VH = 400, MC = 56;
    var b1 = K.bar(root);
    var bYes = K.btn(b1, '✓ Ναι, ταιριάζει', 'Το σχήμα ακολουθεί τον κρυφό κανόνα', function () { answer(true); });
    var bNo = K.btn(b1, '✗ Όχι', 'Το σχήμα δεν ακολουθεί τον κρυφό κανόνα', function () { answer(false); });
    K.sep(b1);
    K.btn(b1, 'Νομίζω ότι τον βρήκα!', null, function () { showGuess(); });
    K.btn(b1, 'Νέος κρυφός κανόνας', null, function () { start(); });
    K.btn(b1, 'Δείξε τον κανόνα', null, function () { K.say(inf, 'Ο κρυφός κανόνας ήταν: «' + RULES[rule].t + '». Πάτα «Νέος κρυφός κανόνας» για να ξαναπαίξεις.', 'ok'); over = true; draw(); }, 'link-btn');
    var svg = K.board(root, VW, VH, 'Μάντεψε τον κανόνα: ένα σχήμα στη μέση, οι ομάδες «Ναι» και «Όχι» στα πλάγια');
    var inf = K.info(root), guess = K.el('div', 'kt-bar', null, root);
    var rule, yes, no, cur, streak, tries, right, over;

    function next() {
      var want = Math.random() < 0.5, pool = SHAPES.filter(function (s) { return RULES[rule].f(s) === want; });
      if (!pool.length) pool = SHAPES;
      var s; do { s = pool[rnd(pool.length)]; } while (cur && s === cur.s && pool.length > 1);
      cur = deco(s);
    }
    function start() {
      rule = rnd(RULES.length); yes = []; no = []; streak = 0; tries = 0; right = 0; over = false; cur = null;
      var Y = shuffle(SHAPES.filter(function (s) { return RULES[rule].f(s); })), N = shuffle(SHAPES.filter(function (s) { return !RULES[rule].f(s); }));
      yes.push(deco(Y[0]), deco(Y[1 % Y.length])); no.push(deco(N[0]), deco(N[1 % N.length]));
      K.clear(guess); guess.style.display = 'none';
      next(); draw();
      K.say(inf, 'Σκέφτηκα έναν κρυφό κανόνα. Τα σχήματα αριστερά τον ακολουθούν, τα σχήματα δεξιά όχι. Ταιριάζει το σχήμα στη μέση;');
    }
    function column(list, x0, title, col) {
      K.mk('rect', { x: x0, y: 10, width: 300, height: VH - 20, rx: 12, fill: '#fff', stroke: col, 'stroke-width': 2 }, svg);
      K.txt(svg, x0 + 150, 36, title, { 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 16, fill: col });
      list.slice(-25).forEach(function (c, i) {
        var g = shapeEl(svg, c, x0 + 8 + (i % 5) * (MC + 2), 50 + Math.floor(i / 5) * (MC + 10), MC, true);
        if (c.wrong) K.mk('rect', { x: 1, y: 1, width: MC - 2, height: MC - 2, rx: 9, fill: 'none', stroke: '#b3261e', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, g);
      });
    }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fbf8f2' }, svg);
      column(yes, 10, 'Ναι, ταιριάζουν', '#2e7d32');
      column(no, VW - 310, 'Όχι, δεν ταιριάζουν', '#b3261e');
      if (cur && !over) {
        shapeEl(svg, cur, 350, 110, 200, true);
        K.txt(svg, 450, 90, 'Ταιριάζει αυτό;', { 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 18, fill: '#23262b' });
      }
      K.txt(svg, 450, VH - 50, 'Σωστές απαντήσεις: ' + right + ' από ' + tries, { 'text-anchor': 'middle', 'font-size': 14 });
      K.txt(svg, 450, VH - 28, 'Στη σειρά: ' + streak, { 'text-anchor': 'middle', 'font-size': 14, fill: streak >= 5 ? '#2e7d32' : '#5d6470', 'font-weight': streak >= 5 ? 700 : 400 });
      bYes.disabled = bNo.disabled = over;
    }
    function answer(a) {
      if (over || !cur) return;
      var ok = RULES[rule].f(cur.s) === a; tries++;
      if (ok) { right++; streak++; } else { streak = 0; cur.wrong = true; }
      (RULES[rule].f(cur.s) ? yes : no).push(cur);
      var msg = ok ? 'Σωστά!' : 'Όχι: ' + cur.s.n + ' πάει στη στήλη «' + (RULES[rule].f(cur.s) ? 'Ναι' : 'Όχι') + '» (με κόκκινο περίγραμμα). Τι διαφορετικό έχει;';
      next(); draw();
      if (streak === 5) { K.say(inf, 'Πέντε σωστές στη σειρά! Μάλλον βρήκες τον κανόνα. Ποιος είναι;', 'ok'); showGuess(); }
      else K.say(inf, msg, ok ? 'ok' : 'warn');
    }
    function showGuess() {
      if (over) return;
      K.clear(guess); guess.style.display = '';
      K.el('span', 'kt-small', 'Ο κανόνας είναι: ', guess);
      var opts = [rule], others = shuffle(RULES.map(function (r, i) { return i; }).filter(function (i) { return i !== rule; }));
      opts = opts.concat(others.slice(0, 3));
      var list = shuffle(opts.map(function (i) { return { t: RULES[i].t, i: i }; }).concat([{ t: FAKE[rnd(FAKE.length)], i: -1 }]));
      list.forEach(function (o) {
        K.btn(guess, o.t, null, function () {
          if (o.i === rule) { over = true; K.clear(guess); guess.style.display = 'none'; draw(); K.say(inf, 'Ακριβώς! Ο κανόνας ήταν «' + RULES[rule].t + '». Τον βρήκες με ' + tries + ' σχήματα. Πάτα «Νέος κρυφός κανόνας» για να ξαναπαίξεις.', 'ok'); }
          else if (o.i < 0) K.say(inf, 'Όχι. Το χρώμα, το μέγεθος και η θέση δεν είναι γεωμετρικοί κανόνες: κοίτα τις στήλες, υπάρχουν σχήματα κάθε χρώματος και μεγέθους και στις δύο.', 'warn');
          else K.say(inf, 'Όχι αυτός. Ψάξε ένα σχήμα σε μια στήλη που δεν ταιριάζει με αυτόν τον κανόνα. Συνέχισε να απαντάς για να μαζέψεις κι άλλα στοιχεία.', 'warn');
        });
      });
    }
    start();
  }

  /* =====================================================================
     3. ΜΕΣΑ Ή ΕΞΩ; (λαβύρινθος με κλειστή γραμμή)
     ===================================================================== */
  function MazeApp(root) {
    var VW = 860, VH = 500, PAD = 16;
    var b1 = K.bar(root), lab = K.el('label', null, 'Λαβύρινθος: ', b1), selS = K.el('select', null, null, lab);
    [['4x2', 'Εύκολος'], ['8x4', 'Μεσαίος'], ['13x7', 'Δύσκολος']].forEach(function (o) { K.el('option', null, o[1], selS).value = o[0]; });
    selS.value = '8x4';
    K.btn(b1, 'Νέος λαβύρινθος', null, function () { make(); });
    var b2 = K.bar(root);
    var bIn = K.btn(b2, 'Μέσα', 'Το μυρμήγκι είναι μέσα στην κλειστή γραμμή', function () { answer(true); });
    var bOut = K.btn(b2, 'Έξω', 'Το μυρμήγκι είναι έξω από την κλειστή γραμμή', function () { answer(false); });
    K.sep(b2);
    K.btn(b2, 'Ρίξε ακτίνα →', 'Ένα «κόλπο» για να το βρεις χωρίς να ψάχνεις δρόμο', function () { ray = !ray; draw(); });
    K.btn(b2, 'Χρωμάτισε το μέσα', null, function () { fill = !fill; draw(); });
    K.btn(b2, 'Νέο μυρμήγκι', null, function () { place(); });
    var svg = K.board(root, VW, VH, 'Λαβύρινθος: μια μεγάλη κλειστή γραμμή και ένα μυρμήγκι. Είναι μέσα ή έξω;');
    var inf = K.info(root);
    var G, W, H, S, ox, oy, ant, ray = false, fill = false, answered = false, tries = 0, right = 0;

    function make() {
      var d = selS.value.split('x').map(Number), cw = d[0], ch = d[1];
      W = 2 * cw + 1; H = 2 * ch + 1; S = Math.floor(Math.min((VW - 2 * PAD) / W, (VH - 2 * PAD) / H));
      ox = (VW - W * S) / 2; oy = (VH - H * S) / 2;
      G = []; for (var y = 0; y < H; y++) { G.push([]); for (var x = 0; x < W; x++) G[y].push(false); }
      var st = [[0, 0]], seen = {}; seen['0,0'] = 1; G[1][1] = true;
      while (st.length) {
        var c = st[st.length - 1], nbr = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(function (v) { var a = c[0] + v[0], b = c[1] + v[1]; return a >= 0 && b >= 0 && a < cw && b < ch && !seen[a + ',' + b]; });
        if (!nbr.length) { st.pop(); continue; }
        var v = nbr[rnd(nbr.length)], a = c[0] + v[0], b = c[1] + v[1];
        seen[a + ',' + b] = 1; G[2 * b + 1][2 * a + 1] = true; G[2 * c[1] + 1 + v[1]][2 * c[0] + 1 + v[0]] = true; st.push([a, b]);
      }
      place();
    }
    function place() {
      var want = Math.random() < 0.5, opts = [];
      for (var y = 1; y < H - 1; y++) for (var x = 1; x < W - 1; x++) if (G[y][x] === want) opts.push([x, y]);
      ant = opts[rnd(opts.length)]; ray = false; fill = false; answered = false; draw();
      K.say(inf, 'Η μαύρη γραμμή είναι μία κλειστή γραμμή, χωρίς άκρες. Το μυρμήγκι είναι μέσα ή έξω από αυτήν; Μπορεί να βγει στην άκρη της σελίδας χωρίς να περάσει πάνω από τη γραμμή;');
    }
    function at(x, y) { return x >= 0 && y >= 0 && x < W && y < H && G[y][x]; }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      var x, y, d = '', fd = '';
      for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
        if (!G[y][x]) continue;
        var X = ox + x * S, Y = oy + y * S;
        fd += 'M' + X + ' ' + Y + 'h' + S + 'v' + S + 'h' + (-S) + 'Z';
        if (!at(x, y - 1)) d += 'M' + X + ' ' + Y + 'h' + S;
        if (!at(x, y + 1)) d += 'M' + X + ' ' + (Y + S) + 'h' + S;
        if (!at(x - 1, y)) d += 'M' + X + ' ' + Y + 'v' + S;
        if (!at(x + 1, y)) d += 'M' + (X + S) + ' ' + Y + 'v' + S;
      }
      if (fill) K.mk('path', { d: fd, fill: '#cfe3f2', stroke: '#cfe3f2', 'stroke-width': 0.6 }, svg);
      K.mk('path', { d: d, fill: 'none', stroke: '#23262b', 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
      var ax = ox + (ant[0] + 0.5) * S, ay = oy + (ant[1] + 0.5) * S;
      if (ray) {
        K.mk('line', { x1: ax, y1: ay, x2: VW - 4, y2: ay, stroke: '#e07a00', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, svg);
        var n = 0;
        for (x = ant[0] + 1; x <= W; x++) if (at(x - 1, ant[1]) !== at(x, ant[1])) {
          n++; var cx = ox + x * S;
          K.mk('circle', { cx: cx, cy: ay, r: 10, fill: '#e07a00', stroke: '#fff', 'stroke-width': 2 }, svg);
          K.txt(svg, cx, ay + 4.5, String(n), { 'text-anchor': 'middle', fill: '#fff', 'font-size': 12, 'font-weight': 700 });
        }
        K.say(inf, 'Η ακτίνα περνάει ' + n + (n === 1 ? ' φορά' : ' φορές') + ' πάνω από τη γραμμή. Κάθε πέρασμα αλλάζει το «μέσα» σε «έξω» και το «έξω» σε «μέσα». Έξω από τον λαβύρινθο είμαστε έξω. ' + (n % 2 ? 'Μονός αριθμός: το μυρμήγκι είναι μέσα.' : 'Ζυγός αριθμός: το μυρμήγκι είναι έξω.'));
      }
      K.mk('circle', { cx: ax, cy: ay, r: Math.min(12, S * 0.36), fill: '#d1495b', stroke: '#fff', 'stroke-width': 2.5 }, svg);
      K.txt(svg, ax, ay + Math.min(12, S * 0.36) * 0.45, '🐜', { 'text-anchor': 'middle', 'font-size': Math.round(Math.min(16, S * 0.45)) });
      K.txt(svg, VW - 12, VH - 6, 'Σωστές απαντήσεις: ' + right + ' από ' + tries, { 'text-anchor': 'end', 'font-size': 12 });
    }
    function answer(a) {
      if (answered) { K.say(inf, 'Πάτα «Νέο μυρμήγκι» για να ξαναπαίξεις.', 'warn'); return; }
      answered = true; tries++;
      var ins = G[ant[1]][ant[0]], ok = ins === a; if (ok) right++;
      fill = true; draw();
      K.say(inf, (ok ? 'Σωστά! ' : 'Όχι. ') + 'Το μυρμήγκι είναι ' + (ins ? 'μέσα' : 'έξω') + ': το «μέσα» είναι χρωματισμένο μπλε. Δοκίμασε και το «Ρίξε ακτίνα» για να δεις ένα κόλπο που δεν χρειάζεται να ψάξεις δρόμο.', ok ? 'ok' : 'warn');
    }
    selS.addEventListener('change', make);
    make();
  }

  document.addEventListener('DOMContentLoaded', function () {
    K = window.SGKit; if (!K) return;
    function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), function (r) { try { fn(r); } catch (e) { if (window.console) console.error(e); } }); }
    each('.tx-sort', SortApp);
    each('.tx-rule', RuleApp);
    each('.tx-maze', MazeApp);
  });
})();
