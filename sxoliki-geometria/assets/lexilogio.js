/* Σχολική Γεωμετρία · Διαδραστικά εργαλεία της ενότητας 2.7 (Το πρώτο γεωμετρικό λεξιλόγιο)
   Παιχνίδι μνήμης «λέξη – εικόνα», θέσεις, κινήσεις σχημάτων, ρομποτάκι με εντολές.
   Χρειάζεται το kommatia.js (window.SGKit). */
(function () {
  'use strict';
  var K;
  function rnd(n) { return Math.floor(Math.random() * n); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* =====================================================================
     1. ΠΑΙΧΝΙΔΙ ΜΝΗΜΗΣ: ΛΕΞΗ – ΕΙΚΟΝΑ
     ===================================================================== */
  var S = 'stroke="#1f5f8b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
  var F = 'fill="#cfe3f2"';
  var CUBE = '<polygon points="20,38 50,24 80,38 50,52" ' + F + ' ' + S + '/><polygon points="20,38 50,52 50,86 20,72" fill="#a3c8e6" ' + S + '/><polygon points="50,52 80,38 80,72 50,86" fill="#7fb0d6" ' + S + '/>';
  var WORDS = [
    { w: 'Σημείο', p: '<circle cx="50" cy="50" r="7" fill="#1f5f8b"/>' },
    { w: 'Ευθύγραμμο τμήμα', p: '<line x1="14" y1="70" x2="86" y2="30" ' + S + '/><circle cx="14" cy="70" r="5" fill="#1f5f8b"/><circle cx="86" cy="30" r="5" fill="#1f5f8b"/>' },
    { w: 'Καμπύλη γραμμή', p: '<path d="M8 55 C25 15 40 15 50 50 C60 85 75 85 92 45" fill="none" ' + S + '/>' },
    { w: 'Τεθλασμένη γραμμή', p: '<path d="M8 70 L28 30 L48 70 L68 30 L90 70" fill="none" ' + S + '/>' },
    { w: 'Κλειστή γραμμή', p: '<path d="M30 25 C55 5 90 25 82 55 C76 85 40 92 22 72 C8 56 12 35 30 25 Z" fill="none" ' + S + '/>' },
    { w: 'Γωνία', p: '<path d="M88 78 L16 78 L70 22" fill="none" ' + S + '/><path d="M38 78 A22 22 0 0 0 31 62" fill="none" stroke="#d1495b" stroke-width="3"/>' },
    { w: 'Τρίγωνο', p: '<polygon points="50,14 88,82 12,82" ' + F + ' ' + S + '/>' },
    { w: 'Τετράγωνο', p: '<rect x="18" y="18" width="64" height="64" ' + F + ' ' + S + '/>' },
    { w: 'Ορθογώνιο', p: '<rect x="8" y="30" width="84" height="42" ' + F + ' ' + S + '/>' },
    { w: 'Κύκλος', p: '<circle cx="50" cy="50" r="36" ' + F + ' ' + S + '/>' },
    { w: 'Εξάγωνο', p: '<polygon points="30,16 70,16 90,50 70,84 30,84 10,50" ' + F + ' ' + S + '/>' },
    { w: 'Κύβος', p: CUBE },
    { w: 'Κύλινδρος', p: '<path d="M22 28 V74 A28 10 0 0 0 78 74 V28" ' + F + ' ' + S + '/><ellipse cx="50" cy="28" rx="28" ry="10" fill="#e3eef6" ' + S + '/>' },
    { w: 'Κώνος', p: '<path d="M50 12 L22 76 A28 10 0 0 0 78 76 Z" ' + F + ' ' + S + '/>' },
    { w: 'Σφαίρα', p: '<circle cx="50" cy="50" r="36" ' + F + ' ' + S + '/><ellipse cx="50" cy="50" rx="36" ry="11" fill="none" stroke="#1f5f8b" stroke-width="2" stroke-dasharray="5 4"/>' },
    { w: 'Πυραμίδα', p: '<polygon points="50,12 16,74 50,88" fill="#a3c8e6" ' + S + '/><polygon points="50,12 50,88 86,72" fill="#7fb0d6" ' + S + '/>' },
    { w: 'Κορυφή', p: CUBE + '<circle cx="80" cy="38" r="7" fill="#d1495b" stroke="#fff" stroke-width="2"/>' },
    { w: 'Ακμή', p: CUBE + '<line x1="80" y1="38" x2="80" y2="72" stroke="#d1495b" stroke-width="7" stroke-linecap="round"/>' },
    { w: 'Έδρα', p: '<polygon points="20,38 50,24 80,38 50,52" fill="#f2c14e" ' + S + '/><polygon points="20,38 50,52 50,86 20,72" fill="#a3c8e6" ' + S + '/><polygon points="50,52 80,38 80,72 50,86" fill="#7fb0d6" ' + S + '/>' },
    { w: 'Άξονας συμμετρίας', p: '<path d="M50 86 C20 64 10 40 26 26 C38 16 48 24 50 34 C52 24 62 16 74 26 C90 40 80 64 50 86 Z" ' + F + ' ' + S + '/><line x1="50" y1="6" x2="50" y2="96" stroke="#d1495b" stroke-width="3" stroke-dasharray="6 4"/>' },
    { w: 'Ανάπτυγμα', p: '<g ' + F + ' ' + S.replace('4', '3') + '><rect x="38" y="8" width="21" height="21"/><rect x="17" y="29" width="21" height="21"/><rect x="38" y="29" width="21" height="21"/><rect x="59" y="29" width="21" height="21"/><rect x="38" y="50" width="21" height="21"/><rect x="38" y="71" width="21" height="21"/></g>' },
    { w: 'Πεντόμινο', p: '<g fill="#e07a5f" stroke="#fff" stroke-width="3"><rect x="38" y="14" width="24" height="24"/><rect x="62" y="14" width="24" height="24"/><rect x="14" y="38" width="24" height="24"/><rect x="38" y="38" width="24" height="24"/><rect x="38" y="62" width="24" height="24"/></g>' },
    { w: 'Πλακόστρωση', p: '<g ' + F + ' stroke="#1f5f8b" stroke-width="2.5">' + [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]].map(function (q) { return '<rect x="' + (14 + q[0] * 24 + (q[1] % 2) * 12 - 6) + '" y="' + (16 + q[1] * 24) + '" width="24" height="24"/>'; }).join('') + '</g>' }
  ];
  if (typeof window !== 'undefined') window.SGLexWords = WORDS;
  function MemoryApp(root) {
    var b1 = K.bar(root), lab = K.el('label', null, 'Ζευγάρια: ', b1), selN = K.el('select', null, null, lab);
    [6, 8, 10].forEach(function (n) { K.el('option', null, String(n), selN).value = n; }); selN.value = 8;
    K.btn(b1, 'Νέο παιχνίδι', null, function () { start(); });
    var grid = K.el('div', 'lx-mem', null, root), inf = K.info(root);
    var cards, open, moves, found, lock = false;
    function start() {
      var n = +selN.value, picks = shuffle(WORDS.slice()).slice(0, n);
      cards = shuffle(picks.reduce(function (a, w, i) { a.push({ id: i, kind: 'w', w: w }, { id: i, kind: 'p', w: w }); return a; }, []));
      open = []; moves = 0; found = 0; lock = false;
      grid.style.gridTemplateColumns = 'repeat(' + (n <= 6 ? 4 : n <= 8 ? 4 : 5) + ', 1fr)';
      K.clear(grid);
      cards.forEach(function (c) {
        var b = K.el('button', 'lx-card', null, grid); b.type = 'button'; b.setAttribute('aria-label', 'Κάρτα'); c.el = b;
        b.addEventListener('click', function () { flip(c); });
      });
      K.say(inf, 'Γύρνα δύο κάρτες. Αν η λέξη ταιριάζει με την εικόνα, μένουν ανοιχτές. Βρες όλα τα ζευγάρια με όσο λιγότερες προσπάθειες μπορείς!');
    }
    function show(c) {
      c.el.classList.add('up');
      c.el.innerHTML = c.kind === 'w' ? '<span>' + c.w.w + '</span>' : '<svg viewBox="0 0 100 100" aria-hidden="true">' + c.w.p + '</svg>';
      c.el.setAttribute('aria-label', c.kind === 'w' ? c.w.w : 'Εικόνα');
    }
    function hide(c) { c.el.classList.remove('up'); c.el.innerHTML = ''; c.el.setAttribute('aria-label', 'Κάρτα'); }
    function flip(c) {
      if (lock || c.done || open.indexOf(c) >= 0) return;
      show(c); open.push(c);
      if (open.length < 2) return;
      moves++;
      var a = open[0], b = open[1];
      if (a.id === b.id && a.kind !== b.kind) {
        a.done = b.done = true; a.el.classList.add('ok'); b.el.classList.add('ok'); found++; open = [];
        K.say(inf, found === cards.length / 2 ? 'Μπράβο! Βρήκες όλα τα ζευγάρια με ' + moves + ' προσπάθειες.' : 'Σωστά: «' + a.w.w + '»! Ζευγάρια: ' + found + ' από ' + cards.length / 2 + '.', 'ok');
      } else {
        lock = true;
        setTimeout(function () { hide(a); hide(b); open = []; lock = false; }, 1100);
        K.say(inf, 'Δεν ταιριάζουν. Προσπάθειες: ' + moves + '.');
      }
    }
    selN.addEventListener('change', start);
    start();
  }

  /* =====================================================================
     2. ΘΕΣΕΙΣ: ΑΚΟΛΟΥΘΩ ΟΔΗΓΙΕΣ
     ===================================================================== */
  var OBJS = [
    { k: 'circ', n: 'ο κύκλος', a: 'τον κύκλο', s: 'στον κύκλο', c: '#d1495b' },
    { k: 'sq', n: 'το τετράγωνο', a: 'το τετράγωνο', s: 'στο τετράγωνο', c: '#3d85c6' },
    { k: 'tri', n: 'το τρίγωνο', a: 'το τρίγωνο', s: 'στο τρίγωνο', c: '#4f9a6e' },
    { k: 'star', n: 'το αστέρι', a: 'το αστέρι', s: 'στο αστέρι', c: '#e0a800' },
    { k: 'heart', n: 'η καρδιά', a: 'την καρδιά', s: 'στην καρδιά', c: '#9d7cc1' }
  ];
  function objShape(g, k, cx, cy, r, col) {
    if (k === 'circ') return K.mk('circle', { cx: cx, cy: cy, r: r, fill: col }, g);
    if (k === 'sq') return K.mk('rect', { x: cx - r * 0.85, y: cy - r * 0.85, width: r * 1.7, height: r * 1.7, fill: col }, g);
    if (k === 'tri') return K.mk('polygon', { points: K.P([[cx, cy - r], [cx + r, cy + r * 0.8], [cx - r, cy + r * 0.8]]), fill: col }, g);
    if (k === 'star') { var p = []; for (var i = 0; i < 10; i++) { var rr = i % 2 ? r * 0.45 : r * 1.05, a = (-90 + 36 * i) * Math.PI / 180; p.push([cx + rr * Math.cos(a), cy + 2 + rr * Math.sin(a)]); } return K.mk('polygon', { points: K.P(p), fill: col }, g); }
    return K.mk('path', { d: 'M' + cx + ' ' + (cy + r) + ' C' + (cx - r * 1.4) + ' ' + (cy) + ' ' + (cx - r * 0.9) + ' ' + (cy - r * 1.2) + ' ' + cx + ' ' + (cy - r * 0.4) + ' C' + (cx + r * 0.9) + ' ' + (cy - r * 1.2) + ' ' + (cx + r * 1.4) + ' ' + cy + ' ' + cx + ' ' + (cy + r) + 'Z', fill: col }, g);
  }
  function PlaceApp(root) {
    var CO = 7, RO = 5, C = 70, VW = CO * C + 20, VH = RO * C + 110, X0 = 10, Y0 = 10;
    var b1 = K.bar(root);
    K.btn(b1, 'Νέα οδηγία', null, function () { task(); });
    K.btn(b1, 'Από την αρχή', null, function () { score = 0; tries = 0; task(); });
    var goal = K.el('p', 'kt-goal', null, root);
    var svg = K.board(root, VW, VH, 'Πίνακας 7 × 5 με σχήματα: σύρε το σχήμα της οδηγίας στη σωστή θέση');
    var inf = K.info(root);
    var pos = {}, mover, want, drag = null, score = 0, tries = 0, lock = false;
    function free(x, y) { return x >= 0 && y >= 0 && x < CO && y < RO && !Object.keys(pos).some(function (k) { return k !== mover.k && pos[k] && pos[k][0] === x && pos[k][1] === y; }); }
    function task() {
      lock = false;
      var objs = shuffle(OBJS.slice()); mover = objs[0];
      var others = objs.slice(1), tries2 = 0;
      while (tries2++ < 200) {
        pos = {}; var used = {};
        others.forEach(function (o) { var x, y; do { x = rnd(CO); y = rnd(RO); } while (used[x + ',' + y]); used[x + ',' + y] = 1; pos[o.k] = [x, y]; });
        var type = ['above', 'below', 'right', 'left', 'between', 'corner', 'middle', 'next'][rnd(8)], R = others[0], R2 = others[1], t = null, txt = '';
        var r = pos[R.k];
        if (type === 'above') { t = [[r[0], r[1] - 1]]; txt = 'Βάλε ' + mover.a + ' ακριβώς πάνω από ' + R.a + '.'; }
        else if (type === 'below') { t = [[r[0], r[1] + 1]]; txt = 'Βάλε ' + mover.a + ' ακριβώς κάτω από ' + R.a + '.'; }
        else if (type === 'right') { t = [[r[0] + 1, r[1]]]; txt = 'Βάλε ' + mover.a + ' ακριβώς δεξιά από ' + R.a + '.'; }
        else if (type === 'left') { t = [[r[0] - 1, r[1]]]; txt = 'Βάλε ' + mover.a + ' ακριβώς αριστερά από ' + R.a + '.'; }
        else if (type === 'between') {
          var y = rnd(RO), x = 1 + rnd(CO - 2);
          var ok = true; Object.keys(pos).forEach(function (k) { if (k !== R.k && k !== R2.k && (pos[k][1] === y && Math.abs(pos[k][0] - x) <= 1)) ok = false; });
          if (!ok) continue;
          pos[R.k] = [x - 1, y]; pos[R2.k] = [x + 1, y]; t = [[x, y]]; txt = 'Βάλε ' + mover.a + ' ανάμεσα ' + R.s + ' και ' + R2.s + '.';
        }
        else if (type === 'corner') { var cs = [[0, 0, 'πάνω αριστερά'], [CO - 1, 0, 'πάνω δεξιά'], [0, RO - 1, 'κάτω αριστερά'], [CO - 1, RO - 1, 'κάτω δεξιά']], c = cs[rnd(4)]; t = [[c[0], c[1]]]; txt = 'Βάλε ' + mover.a + ' στη γωνία ' + c[2] + '.'; }
        else if (type === 'middle') { t = [[3, 2]]; txt = 'Βάλε ' + mover.a + ' ακριβώς στη μέση του πίνακα.'; }
        else { t = [[r[0] + 1, r[1]], [r[0] - 1, r[1]], [r[0], r[1] + 1], [r[0], r[1] - 1]]; txt = 'Βάλε ' + mover.a + ' δίπλα ' + R.s + ' (κολλητά, από οποιαδήποτε μεριά).'; }
        // όλα τα σχήματα σε διαφορετικά κελιά, και ο στόχος ελεύθερος
        var cells = {}, clash = false; Object.keys(pos).forEach(function (k) { var q = pos[k][0] + ',' + pos[k][1]; if (cells[q]) clash = true; cells[q] = 1; });
        t = t.filter(function (q) { return q[0] >= 0 && q[1] >= 0 && q[0] < CO && q[1] < RO && !cells[q[0] + ',' + q[1]]; });
        if (clash || !t.length) continue;
        want = t; pos[mover.k] = null; goal.textContent = txt; break;
      }
      draw();
      K.say(inf, 'Σύρε ' + mover.a + ' από το ράφι κάτω στη σωστή θέση του πίνακα. «Δεξιά» και «αριστερά» είναι όπως τα βλέπεις εσύ. Σωστές: ' + score + ' από ' + tries + '.');
    }
    function cellXY(x, y) { return [X0 + x * C + C / 2, Y0 + y * C + C / 2]; }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fbf8f2' }, svg);
      for (var y = 0; y < RO; y++) for (var x = 0; x < CO; x++) K.mk('rect', { x: X0 + x * C, y: Y0 + y * C, width: C, height: C, fill: (x + y) % 2 ? '#fff' : '#f6f2ea', stroke: '#cccccc' }, svg);
      K.mk('rect', { x: X0, y: Y0 + RO * C + 20, width: CO * C, height: 70, rx: 10, fill: '#efe9dd', stroke: '#d8cfbd' }, svg);
      K.txt(svg, X0 + 10, Y0 + RO * C + 36, 'ράφι', { 'font-size': 12, fill: '#8a8f98' });
      OBJS.forEach(function (o) {
        var p = o === mover ? (drag ? drag.at : (pos[o.k] ? cellXY(pos[o.k][0], pos[o.k][1]) : [X0 + CO * C / 2, Y0 + RO * C + 55])) : pos[o.k] ? cellXY(pos[o.k][0], pos[o.k][1]) : null;
        if (!p) return;
        var g = K.mk('g', { style: o === mover ? 'cursor:grab' : '' }, svg);
        objShape(g, o.k, p[0], p[1], 24, o.c);
        if (o === mover) {
          K.mk('circle', { cx: p[0], cy: p[1], r: 32, fill: 'none', stroke: '#23262b', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, g);
          g.addEventListener('pointerdown', function (e) { if (!K.onTap(e) || lock) return; e.preventDefault(); drag = { at: K.svgPt(svg, e) }; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } draw(); });
        }
      });
    }
    svg.addEventListener('pointermove', function (e) { if (!drag) return; drag.at = K.svgPt(svg, e); draw(); });
    function drop() {
      if (!drag) return;
      var q = drag.at, x = Math.floor((q[0] - X0) / C), y = Math.floor((q[1] - Y0) / C); drag = null;
      if (x >= 0 && y >= 0 && x < CO && y < RO && free(x, y)) {
        pos[mover.k] = [x, y]; tries++;
        var ok = want.some(function (w) { return w[0] === x && w[1] === y; });
        if (ok) { score++; lock = true; draw(); K.say(inf, 'Σωστά! Σωστές: ' + score + ' από ' + tries + '. Σε λίγο έρχεται νέα οδηγία…', 'ok'); setTimeout(task, 1500); return; }
        K.say(inf, 'Όχι ακριβώς. Διάβασε ξανά την οδηγία: ποιο σχήμα είναι το «σημείο αναφοράς», και προς τα πού πρέπει να πας από αυτό;', 'warn');
      } else pos[mover.k] = pos[mover.k] || null;
      draw();
    }
    svg.addEventListener('pointerup', drop); svg.addEventListener('pointercancel', drop);
    task();
  }

  /* =====================================================================
     3. ΚΙΝΗΣΕΙΣ: ΟΛΙΣΘΗΣΗ, ΣΤΡΟΦΗ, ΑΝΑΠΟΔΟΓΥΡΙΣΜΑ
     ===================================================================== */
  var PIECE = [[0, -1], [1, -1], [-1, 0], [0, 0], [0, 1]]; // το πεντόμινο F: δεν έχει καμία συμμετρία
  function MovesApp(root) {
    var CO = 14, RO = 8, C = 34, VW = CO * C + 20, VH = RO * C + 20;
    var b1 = K.bar(root);
    var opts = [['slide', 'Ολίσθηση ➜'], ['turn', 'Στροφή ↻'], ['flip', 'Αναποδογύρισμα ⇋']];
    opts.forEach(function (o) { K.btn(b1, o[1], null, function () { answer(o[0]); }); });
    K.sep(b1);
    K.btn(b1, 'Δείξε την κίνηση', null, function () { play(); });
    K.btn(b1, 'Νέα κίνηση', null, function () { make(); });
    var svg = K.board(root, VW, VH, 'Ένα μπλε σχήμα και η νέα του θέση σε πορτοκαλί: ποια κίνηση έγινε;');
    var inf = K.info(root);
    var A, B, mv, anim = null, answered, score = 0, total = 0, moving;
    function cx(x) { return 10 + x * C + C / 2; }
    function make() {
      var kinds = ['slide', 'turn', 'flip']; mv = { k: kinds[rnd(3)] };
      if (mv.k === 'turn') mv.r = [90, 180, -90][rnd(3)];
      if (mv.k === 'flip') mv.ax = rnd(2) ? 'v' : 'h';
      A = { x: 2 + rnd(3), y: 2 + rnd(RO - 4) };
      B = { x: 8 + rnd(4), y: 2 + rnd(RO - 4) };
      answered = false; moving = null; draw();
      K.say(inf, 'Το μπλε σχήμα πήγε στη θέση του πορτοκαλί με μία κίνηση. Ποια; Πρόσεξε το μαύρο τετραγωνάκι: σε ποια μεριά του σχήματος βρίσκεται πριν και μετά;');
    }
    function tf(x, y, rot, sx, sy) { return 'translate(' + x + ',' + y + ') rotate(' + rot + ') scale(' + sx + ',' + sy + ')'; }
    function piece(g, col) {
      PIECE.forEach(function (q, i) { K.mk('rect', { x: q[0] * C - C / 2, y: q[1] * C - C / 2, width: C, height: C, fill: i === 1 ? '#2b2d33' : col, stroke: '#fff', 'stroke-width': 2 }, g); });
    }
    function endT() { var rot = mv.k === 'turn' ? mv.r : 0, sx = mv.k === 'flip' && mv.ax === 'v' ? -1 : 1, sy = mv.k === 'flip' && mv.ax === 'h' ? -1 : 1; return [cx(B.x), cx(B.y), rot, sx, sy]; }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      for (var y = 0; y < RO; y++) for (var x = 0; x < CO; x++) K.mk('rect', { x: 10 + x * C, y: 10 + y * C, width: C, height: C, fill: 'none', stroke: '#d6d6d6' }, svg);
      var e = endT();
      piece(K.mk('g', { transform: tf.apply(null, e), opacity: 0.9 }, svg), '#f4b183');
      var s = moving || [cx(A.x), cx(A.y), 0, 1, 1];
      piece(K.mk('g', { transform: tf.apply(null, s), opacity: moving ? 0.85 : 1 }, svg), '#7fb0d6');
      if (moving && mv.k === 'flip') {
        var m = moving; K.mk('line', mv.ax === 'v' ? { x1: m[0], y1: m[1] - 2.2 * C, x2: m[0], y2: m[1] + 2.2 * C, stroke: '#d1495b', 'stroke-width': 2, 'stroke-dasharray': '6 4' } : { x1: m[0] - 2.2 * C, y1: m[1], x2: m[0] + 2.2 * C, y2: m[1], stroke: '#d1495b', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, svg);
      }
    }
    function desc() {
      if (mv.k === 'slide') return 'ολίσθηση (μεταφορά): το σχήμα γλίστρησε χωρίς να γυρίσει.';
      if (mv.k === 'turn') return mv.r === 180 ? 'στροφή κατά μισή στροφή (180°).' : 'στροφή κατά ένα τέταρτο της στροφής (90°), ' + (mv.r > 0 ? 'δεξιόστροφα, όπως οι δείκτες του ρολογιού.' : 'αριστερόστροφα, αντίθετα από τους δείκτες του ρολογιού.');
      return 'αναποδογύρισμα (καθρέφτισμα) γύρω από ' + (mv.ax === 'v' ? 'κατακόρυφο' : 'οριζόντιο') + ' άξονα: το σχήμα έγινε το είδωλό του στον καθρέφτη.';
    }
    function answer(k) {
      if (answered) { K.say(inf, 'Πάτα «Νέα κίνηση» για να συνεχίσεις.'); return; }
      answered = true; total++;
      var ok = k === mv.k; if (ok) score++;
      K.say(inf, (ok ? 'Σωστά! ' : 'Όχι. ') + 'Ήταν ' + desc() + ' Σκορ: ' + score + ' από ' + total + '.', ok ? 'ok' : 'warn');
      play();
    }
    function play() {
      if (anim) cancelAnimationFrame(anim);
      var s = [cx(A.x), cx(A.y), 0, 1, 1], e = endT(), t0 = null;
      function f(ts) {
        if (t0 == null) t0 = ts;
        var t = Math.min(1, (ts - t0) / 1600), u = t * t * (3 - 2 * t);
        moving = [s[0] + (e[0] - s[0]) * u, s[1] + (e[1] - s[1]) * u, e[2] * u, mv.k === 'flip' && mv.ax === 'v' ? 1 - 2 * u : 1, mv.k === 'flip' && mv.ax === 'h' ? 1 - 2 * u : 1];
        if (Math.abs(moving[3]) < 0.02) moving[3] = 0.02; if (Math.abs(moving[4]) < 0.02) moving[4] = 0.02;
        draw();
        if (t < 1) anim = requestAnimationFrame(f); else { anim = null; setTimeout(function () { moving = null; draw(); }, 900); }
      }
      anim = requestAnimationFrame(f);
    }
    make();
  }

  /* =====================================================================
     4. ΤΟ ΡΟΜΠΟΤΑΚΙ
     ===================================================================== */
  var LEVELS = [
    { t: 'Επίπεδο 1', d: 1, g: ['.......', '.......', '.......', '.S...G.', '.......', '.......', '.......'] },
    { t: 'Επίπεδο 2', d: 0, g: ['.......', '...G...', '.......', '.......', '...S...', '.......', '.......'] },
    { t: 'Επίπεδο 3', d: 0, g: ['.......', '.....G.', '.......', '.......', '.S.....', '.......', '.......'] },
    { t: 'Επίπεδο 4', d: 1, g: ['.......', '.......', '...#...', '.S.#.G.', '...#...', '.......', '.......'] },
    { t: 'Επίπεδο 5', d: 0, g: ['G..#...', '.#.#.#.', '.#...#.', '.####..', '.....#.', '.###.#.', '.....#S'] },
    { t: 'Επίπεδο 6', d: 2, g: ['S......', '#####..', '.......', '..#####', '.......', '####...', 'G......'] }
  ];
  var DX = [[0, -1], [1, 0], [0, 1], [-1, 0]], DN = ['πάνω', 'δεξιά', 'κάτω', 'αριστερά'];
  function RobotApp(root) {
    var N = 7, C = 56, VW = N * C + 20, VH = N * C + 20;
    var b1 = K.bar(root), lab = K.el('label', null, 'Πίστα: ', b1), selL = K.el('select', null, null, lab);
    LEVELS.forEach(function (l, i) { K.el('option', null, l.t, selL).value = i; });
    K.el('option', null, 'Τυχαία πίστα', selL).value = 'r';
    var b2 = K.bar(root);
    K.btn(b2, '↑ Μπροστά', 'Ένα τετράγωνο μπροστά', function () { add('F'); });
    K.btn(b2, '↰ Στρίψε αριστερά', 'Τέταρτο στροφής αριστερά', function () { add('L'); });
    K.btn(b2, '↱ Στρίψε δεξιά', 'Τέταρτο στροφής δεξιά', function () { add('R'); });
    K.sep(b2);
    K.btn(b2, '⌫', 'Σβήσε την τελευταία εντολή', function () { prog.pop(); showProg(); });
    K.btn(b2, 'Καθάρισε', null, function () { prog = []; reset(); });
    K.btn(b2, '▶ Εκτέλεσε', null, function () { run(); });
    var wrap = K.el('div', 'lx-robot', null, root);
    var svg = K.mk('svg', { viewBox: '0 0 ' + VW + ' ' + VH, 'class': 'kt-board kt-square', role: 'img', 'aria-label': 'Πίστα 7 × 7 με το ρομποτάκι, πέτρες και σημαία' }); wrap.appendChild(svg);
    var side = K.el('div', 'lx-prog', null, wrap);
    K.el('div', 'kt-vtitle', 'Το πρόγραμμά μου', side);
    var list = K.el('ol', 'lx-list', null, side);
    var inf = K.info(root);
    var G, start, robot, prog = [], running = false;
    function load() {
      var v = selL.value, L;
      if (v === 'r') {
        var g; do {
          g = []; for (var y = 0; y < N; y++) { var r = ''; for (var x = 0; x < N; x++) r += Math.random() < 0.22 ? '#' : '.'; g.push(r); }
          var sx = rnd(N), sy = rnd(N), gx = rnd(N), gy = rnd(N);
          g[sy] = g[sy].slice(0, sx) + 'S' + g[sy].slice(sx + 1); g[gy] = g[gy].slice(0, gx) + 'G' + g[gy].slice(gx + 1);
          L = { g: g, d: rnd(4) };
        } while (!best(L) || best(L) < 5);
      } else L = LEVELS[+v];
      G = L.g; start = null;
      G.forEach(function (r, y) { r.split('').forEach(function (ch, x) { if (ch === 'S') start = { x: x, y: y, d: L.d }; }); });
      prog = []; reset();
      K.say(inf, 'Φτιάξε ένα πρόγραμμα με εντολές για να φτάσει το ρομποτάκι στη σημαία χωρίς να πέσει πάνω σε πέτρα. Το «στρίψε» γυρίζει το ρομποτάκι στη θέση του κατά ένα τέταρτο της στροφής. Η πιο σύντομη λύση έχει ' + best({ g: G, d: start.d }) + ' εντολές.');
    }
    function cell(x, y) { return x >= 0 && y >= 0 && x < N && y < N ? G[y][x] : '#'; }
    function best(L) {
      var s = null, g = null;
      L.g.forEach(function (r, y) { r.split('').forEach(function (ch, x) { if (ch === 'S') s = [x, y]; if (ch === 'G') g = [x, y]; }); });
      if (!s || !g || (s[0] === g[0] && s[1] === g[1])) return 0;
      var q = [[s[0], s[1], L.d, 0]], seen = {}; seen[s + ',' + L.d] = 1;
      while (q.length) {
        var c = q.shift(); if (c[0] === g[0] && c[1] === g[1]) return c[3];
        var nx = [[c[0] + DX[c[2]][0], c[1] + DX[c[2]][1], c[2]], [c[0], c[1], (c[2] + 3) % 4], [c[0], c[1], (c[2] + 1) % 4]];
        nx.forEach(function (n) { var ok = n[0] >= 0 && n[1] >= 0 && n[0] < N && n[1] < N && L.g[n[1]][n[0]] !== '#'; var k = n[0] + ',' + n[1] + ',' + n[2]; if (ok && !seen[k]) { seen[k] = 1; q.push([n[0], n[1], n[2], c[3] + 1]); } });
      }
      return 0;
    }
    function reset() { robot = { x: start.x, y: start.y, d: start.d, path: [[start.x, start.y]] }; showProg(); draw(); }
    function add(c) { if (running) return; if (prog.length >= 40) return; prog.push(c); showProg(); }
    function showProg(active) {
      K.clear(list);
      if (!prog.length) K.el('li', 'lx-empty', '(άδειο)', list);
      prog.forEach(function (c, i) { var li = K.el('li', i === active ? 'on' : null, c === 'F' ? '↑ Μπροστά' : c === 'L' ? '↰ Στρίψε αριστερά' : '↱ Στρίψε δεξιά', list); });
    }
    function draw(crash) {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fbf8f2' }, svg);
      for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
        var X = 10 + x * C, Y = 10 + y * C, ch = G[y][x];
        K.mk('rect', { x: X, y: Y, width: C, height: C, fill: (x + y) % 2 ? '#fff' : '#f3efe7', stroke: '#cccccc' }, svg);
        if (ch === '#') K.mk('path', { d: 'M' + (X + 8) + ' ' + (Y + C - 10) + ' Q' + (X + 6) + ' ' + (Y + 14) + ' ' + (X + C / 2) + ' ' + (Y + 10) + ' Q' + (X + C - 6) + ' ' + (Y + 14) + ' ' + (X + C - 8) + ' ' + (Y + C - 10) + ' Z', fill: '#8a8f98', stroke: '#5d6470', 'stroke-width': 1.5 }, svg);
        if (ch === 'G') { K.mk('line', { x1: X + 18, y1: Y + 10, x2: X + 18, y2: Y + C - 8, stroke: '#5d6470', 'stroke-width': 3 }, svg); K.mk('polygon', { points: K.P([[X + 18, Y + 10], [X + 44, Y + 18], [X + 18, Y + 27]]), fill: '#d1495b' }, svg); }
      }
      if (robot.path.length > 1) K.mk('polyline', { points: K.P(robot.path.map(function (p) { return [10 + p[0] * C + C / 2, 10 + p[1] * C + C / 2]; })), fill: 'none', stroke: '#3d85c6', 'stroke-width': 3, 'stroke-dasharray': '6 5', 'stroke-linecap': 'round' }, svg);
      var cx = 10 + robot.x * C + C / 2, cy = 10 + robot.y * C + C / 2, g = K.mk('g', { transform: 'translate(' + cx + ',' + cy + ') rotate(' + (robot.d * 90) + ')' }, svg);
      K.mk('rect', { x: -18, y: -16, width: 36, height: 34, rx: 8, fill: crash ? '#d1495b' : '#3d85c6', stroke: '#1f3f5b', 'stroke-width': 2 }, g);
      K.mk('circle', { cx: -7, cy: -6, r: 4, fill: '#fff' }, g); K.mk('circle', { cx: 7, cy: -6, r: 4, fill: '#fff' }, g);
      K.mk('polygon', { points: '0,-27 -8,-17 8,-17', fill: '#f2c14e', stroke: '#8a6524' }, g);
    }
    function run() {
      if (running || !prog.length) return;
      running = true; reset(); var i = 0;
      (function step() {
        if (i >= prog.length) {
          running = false; showProg();
          var atG = cell(robot.x, robot.y) === 'G', b = best({ g: G, d: start.d });
          if (atG) K.say(inf, 'Μπράβο! Το ρομποτάκι έφτασε στη σημαία με ' + prog.length + ' εντολές.' + (prog.length > b ? ' Υπάρχει και πιο σύντομος δρόμος, με ' + b + ' εντολές. Τον βρίσκεις;' : ' Είναι η πιο σύντομη λύση!'), 'ok');
          else K.say(inf, 'Το πρόγραμμα τελείωσε, αλλά το ρομποτάκι δεν είναι στη σημαία. Κοιτάζει προς τα ' + DN[robot.d] + '. Άλλαξε το πρόγραμμα και ξαναδοκίμασε.', 'warn');
          return;
        }
        var c = prog[i]; showProg(i);
        if (c === 'L') robot.d = (robot.d + 3) % 4; else if (c === 'R') robot.d = (robot.d + 1) % 4;
        else {
          var nx = robot.x + DX[robot.d][0], ny = robot.y + DX[robot.d][1];
          if (cell(nx, ny) === '#') { draw(true); running = false; K.say(inf, (nx < 0 || ny < 0 || nx >= N || ny >= N ? 'Ωχ! Το ρομποτάκι βγήκε έξω από την πίστα' : 'Ωχ! Το ρομποτάκι έπεσε πάνω σε πέτρα') + ' στην εντολή ' + (i + 1) + '. Διόρθωσε το πρόγραμμα.', 'warn'); return; }
          robot.x = nx; robot.y = ny; robot.path.push([nx, ny]);
        }
        draw(); i++; setTimeout(step, 450);
      })();
    }
    selL.addEventListener('change', load);
    load();
  }

  document.addEventListener('DOMContentLoaded', function () {
    K = window.SGKit; if (!K) return;
    function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), function (r) { try { fn(r); } catch (e) { if (window.console) console.error(e); } }); }
    each('.lx-memory', MemoryApp);
    each('.lx-place', PlaceApp);
    each('.lx-moves', MovesApp);
    each('.lx-robot-app', RobotApp);
  });
})();
