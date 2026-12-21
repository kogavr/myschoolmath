/* Σχολική Γεωμετρία · Διαδραστικά εργαλεία της ενότητας 2.6 (Συμμετρία και μέτρηση)
   Ψηφιακός καθρέφτης / καλειδοσκόπιο, ανιχνευτής αξόνων συμμετρίας, μέτρηση με άτυπες μονάδες.
   Χρειάζεται το kommatia.js (window.SGKit). */
(function () {
  'use strict';
  var K;

  /* =====================================================================
     1. ΨΗΦΙΑΚΟΣ ΚΑΘΡΕΦΤΗΣ
     ===================================================================== */
  var PAL = { r: '#d1495b', o: '#f08a3c', y: '#f2c14e', g: '#4f9a6e', b: '#3d85c6', p: '#8e5bb5', k: '#2b2d33', w: null };
  /* αριστερά μισά (8 στήλες × 16 γραμμές) για το «Συμπλήρωσε το μισό» */
  var HALVES = {
    heart: { t: 'Καρδιά', g: ['........', '........', '........', '..rrr...', '.rrrrr..', 'rrrrrrr.', 'rrrrrrrr', 'rrrrrrrr', '.rrrrrrr', '..rrrrrr', '...rrrrr', '....rrrr', '.....rrr', '......rr', '.......r', '........'] },
    butterfly: { t: 'Πεταλούδα', g: ['........', '.......k', '.pp...k.', 'pppp..k.', 'pyypp..k', 'pyyypp.k', 'pyyyppbk', '.pppppbk', '...ppbbk', '..pppbbk', '.pyyppbk', '.pyypp.k', '.pppp..k', '..pp....', '........', '........'] },
    rocket: { t: 'Πύραυλος', g: ['.......r', '......rr', '......rb', '.....bbb', '.....bbb', '.....bkk', '.....bkk', '.....bbb', '.....bbb', '....rbbb', '...rrbbb', '..rrrbbb', '..rr.bbb', '..r..ooo', '......oy', '.......y'] },
    tree: { t: 'Δέντρο', g: ['.......g', '......gg', '.....ggg', '......gg', '....gggg', '...ggggg', '.....ggg', '...ggggg', '..gggggg', '.ggggggr', '...ggggg', '..gggggg', 'gggggggg', '.......k', '.......k', '......kk'] },
    face: { t: 'Φατσούλα', g: ['........', '....yyyy', '..yyyyyy', '.yyyyyyy', '.yyyyyyy', 'yyykkyyy', 'yyykkyyy', 'yyyyyyyy', 'yyyyyyyy', 'yyryyyyy', 'yyyryyyy', '.yyyrrrr', '.yyyyyyy', '..yyyyyy', '....yyyy', '........'] }
  };
  function MirrorApp(root) {
    var N = 16, C = 26, VW = N * C + 4;
    var b1 = K.bar(root), lab = K.el('label', null, 'Τρόπος: ', b1), selM = K.el('select', null, null, lab);
    [['v', 'Ένας καθρέφτης (κατακόρυφος)'], ['h', 'Ένας καθρέφτης (οριζόντιος)'], ['vh', 'Δύο καθρέφτες'], ['kal', 'Καλειδοσκόπιο (4 καθρέφτες)'], ['none', 'Χωρίς καθρέφτη']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var og = K.el('optgroup', null, null, selM); og.label = 'Συμπλήρωσε το μισό';
    Object.keys(HALVES).forEach(function (k) { K.el('option', null, 'Συμπλήρωσε: ' + HALVES[k].t, og).value = 'q:' + k; });
    var bCheck = K.btn(b1, 'Έλεγχος ✓', null, check);
    K.btn(b1, 'Καθάρισε', null, function () { reset(); });
    var b2 = K.bar(root), col = 'r', sw = {};
    Object.keys(PAL).forEach(function (k) {
      var b = K.btn(b2, k === 'w' ? '⌫' : '', k === 'w' ? 'Γόμα' : 'Χρώμα', function () { col = k; paint(); }, 'tool-btn kt-swatch');
      if (PAL[k]) b.style.background = PAL[k];
      sw[k] = b;
    });
    var svg = K.mk('svg', { viewBox: '0 0 ' + VW + ' ' + VW, 'class': 'kt-board kt-square', role: 'img', 'aria-label': 'Πλέγμα 16 × 16 για ζωγραφική με καθρέφτη' }); root.appendChild(svg);
    var inf = K.info(root);
    var b3 = K.bar(root); K.exportBar(b3, function () { return svg; }, 'symmetria.png', 'Η συμμετρική μου ζωγραφιά');
    var G, lock, down = false, marks = null;
    function paint() { Object.keys(sw).forEach(function (k) { sw[k].classList.toggle('on', k === col); }); }
    function mode() { return selM.value; }
    function reset() {
      G = []; lock = [];
      for (var y = 0; y < N; y++) { G.push([]); lock.push([]); for (var x = 0; x < N; x++) { G[y].push(null); lock[y].push(false); } }
      var m = mode(); marks = null;
      if (m.slice(0, 2) === 'q:') HALVES[m.slice(2)].g.forEach(function (row, y) { row.split('').forEach(function (ch, x) { if (ch !== '.') G[y][x] = ch; lock[y][x] = true; }); for (var x = 0; x < 8; x++) lock[y][x] = true; });
      bCheck.style.display = m.slice(0, 2) === 'q:' ? '' : 'none';
      draw();
      K.say(inf, m.slice(0, 2) === 'q:' ? 'Το αριστερό μισό είναι έτοιμο. Ζωγράφισε στο δεξί μισό το καθρέφτισμά του, και μετά πάτα «Έλεγχος». Βοήθεια: μέτρα πόσα τετραγωνάκια απέχει κάθε χρωματιστό τετράγωνο από την κόκκινη γραμμή.'
        : m === 'none' ? 'Ζωγράφισε ελεύθερα. Μπορείς να φτιάξεις κάτι συμμετρικό χωρίς τη βοήθεια του καθρέφτη;'
        : 'Ζωγράφισε πατώντας ή σέρνοντας πάνω στα τετραγωνάκια. Ο καθρέφτης (κόκκινη γραμμή) ζωγραφίζει μόνος του το συμμετρικό!');
    }
    function images(x, y) {
      var m = mode(), out = [[x, y]], n = N - 1;
      function addP(a, b) { if (!out.some(function (q) { return q[0] === a && q[1] === b; })) out.push([a, b]); }
      if (m === 'v' || m === 'vh' || m === 'kal') addP(n - x, y);
      if (m === 'h' || m === 'vh' || m === 'kal') { out.slice().forEach(function (q) { addP(q[0], n - q[1]); }); }
      if (m === 'kal') out.slice().forEach(function (q) { addP(q[1], q[0]); });
      return out;
    }
    function set(x, y) {
      if (lock[y][x]) return;
      var v = col === 'w' ? null : col;
      images(x, y).forEach(function (q) { if (!lock[q[1]][q[0]]) G[q[1]][q[0]] = v; });
      marks = null; draw();
    }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VW, fill: '#fff' }, svg);
      var m = mode();
      for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
        var r = K.mk('rect', { x: 2 + x * C, y: 2 + y * C, width: C, height: C, fill: G[y][x] ? PAL[G[y][x]] : (lock[y][x] ? '#f3efe7' : '#fff'), stroke: '#cfcfcf', 'stroke-width': 1 }, svg);
        r.setAttribute('data-x', x); r.setAttribute('data-y', y);
        if (marks && marks[y][x]) K.mk('path', { d: 'M' + (x * C + 8) + ' ' + (y * C + 8) + 'l' + (C - 12) + ' ' + (C - 12) + 'm0 ' + (12 - C) + 'l' + (12 - C) + ' ' + (C - 12), stroke: '#b3261e', 'stroke-width': 2.5, 'stroke-linecap': 'round', 'pointer-events': 'none', 'data-noexp': '1' }, svg);
      }
      var L = { stroke: '#d1495b', 'stroke-width': 3, 'pointer-events': 'none', 'data-noexp': '1' }, mid = 2 + N * C / 2, end = 2 + N * C;
      function line(a, b, c, d) { var o = {}; for (var k in L) o[k] = L[k]; o.x1 = a; o.y1 = b; o.x2 = c; o.y2 = d; K.mk('line', o, svg); }
      if (m === 'v' || m === 'vh' || m === 'kal' || m.slice(0, 2) === 'q:') line(mid, 2, mid, end);
      if (m === 'h' || m === 'vh' || m === 'kal') line(2, mid, end, mid);
      if (m === 'kal') { line(2, 2, end, end); line(end, 2, 2, end); }
    }
    function cell(e) { var q = K.svgPt(svg, e), x = Math.floor((q[0] - 2) / C), y = Math.floor((q[1] - 2) / C); return x >= 0 && y >= 0 && x < N && y < N ? [x, y] : null; }
    svg.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; e.preventDefault(); down = true; var c = cell(e); if (c) set(c[0], c[1]); try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } });
    svg.addEventListener('pointermove', function (e) { if (!down) return; var c = cell(e); if (c && G[c[1]][c[0]] !== (col === 'w' ? null : col)) set(c[0], c[1]); });
    function up() { down = false; }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    function check() {
      var bad = 0, todo = 0; marks = [];
      for (var y = 0; y < N; y++) { marks.push([]); for (var x = 0; x < N; x++) {
        var want = x >= 8 ? G[y][N - 1 - x] : G[y][x], wrong = x >= 8 && G[y][x] !== want;
        marks[y].push(wrong); if (wrong) { bad++; if (want) todo++; }
      } }
      draw();
      if (!bad) K.say(inf, 'Τέλεια! Η ζωγραφιά είναι συμμετρική: κάθε τετραγωνάκι έχει το «δίδυμό» του στην ίδια απόσταση από τον άξονα, στην άλλη μεριά.', 'ok');
      else K.say(inf, 'Χρειάζονται ακόμη αλλαγές σε ' + bad + ' τετραγωνάκια (με κόκκινο Χ). Μέτρα την απόσταση από την κόκκινη γραμμή!', 'warn');
    }
    selM.addEventListener('change', reset);
    paint(); reset();
  }

  /* =====================================================================
     2. ΑΝΙΧΝΕΥΤΗΣ ΑΞΟΝΩΝ ΣΥΜΜΕΤΡΙΑΣ
     ===================================================================== */
  function ngon(n, r, deg) { var o = []; for (var i = 0; i < n; i++) { var a = (deg + 360 * i / n) * Math.PI / 180; o.push([r * Math.cos(a), r * Math.sin(a)]); } return o; }
  function heart() {
    var o = []; for (var i = 0; i < 120; i++) { var t = 2 * Math.PI * i / 120, x = 16 * Math.pow(Math.sin(t), 3), y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t); o.push([x * 8, -y * 8 - 15]); } return o;
  }
  function star() { var o = []; for (var i = 0; i < 10; i++) { var r = i % 2 ? 62 : 150, a = (-90 + 36 * i) * Math.PI / 180; o.push([r * Math.cos(a), r * Math.sin(a) + 15]); } return o; }
  function scale(p, k, dx, dy) { return p.map(function (q) { return [q[0] * k + (dx || 0), q[1] * k + (dy || 0)]; }); }
  var SHAPES2 = {
    sq: { t: 'Τετράγωνο', p: [[-120, -120], [120, -120], [120, 120], [-120, 120]] },
    rect: { t: 'Ορθογώνιο', p: [[-160, -95], [160, -95], [160, 95], [-160, 95]] },
    eq: { t: 'Ισόπλευρο τρίγωνο', p: ngon(3, 150, -90).map(function (q) { return [q[0], q[1] + 30]; }) },
    iso: { t: 'Ισοσκελές τρίγωνο', p: [[0, -150], [95, 120], [-95, 120]] },
    sca: { t: 'Σκαληνό τρίγωνο', p: [[-150, 110], [140, 110], [-40, -130]] },
    rh: { t: 'Ρόμβος', p: [[0, -150], [100, 0], [0, 150], [-100, 0]] },
    par: { t: 'Παραλληλόγραμμο', p: [[-120, -90], [170, -90], [120, 90], [-170, 90]] },
    trap: { t: 'Ισοσκελές τραπέζιο', p: [[-80, -90], [80, -90], [160, 90], [-160, 90]] },
    pent: { t: 'Κανονικό πεντάγωνο', p: ngon(5, 150, -90).map(function (q) { return [q[0], q[1] + 12]; }) },
    hex: { t: 'Κανονικό εξάγωνο', p: ngon(6, 150, 0) },
    star: { t: 'Αστέρι', p: star() },
    heart: { t: 'Καρδιά', p: heart() },
    circ: { t: 'Κύκλος', p: ngon(90, 150, 0) },
    H: { t: 'Γράμμα Η', p: scale([[0, 0], [30, 0], [30, 40], [70, 40], [70, 0], [100, 0], [100, 100], [70, 100], [70, 60], [30, 60], [30, 100], [0, 100]], 2.6, -130, -130) },
    T: { t: 'Γράμμα Τ', p: scale([[0, 0], [100, 0], [100, 28], [64, 28], [64, 100], [36, 100], [36, 28], [0, 28]], 2.6, -130, -130) },
    N: { t: 'Γράμμα Ν', p: scale([[0, 0], [26, 0], [74, 62], [74, 0], [100, 0], [100, 100], [74, 100], [26, 38], [26, 100], [0, 100]], 2.6, -130, -130) }
  };
  function reflect(p, a, b) {
    var dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy;
    return p.map(function (q) { var t = ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / L, fx = a[0] + t * dx, fy = a[1] + t * dy; return [2 * fx - q[0], 2 * fy - q[1]]; });
  }
  function inside(pt, poly) {
    var c = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) { var a = poly[i], b = poly[j]; if ((a[1] > pt[1]) !== (b[1] > pt[1]) && pt[0] < (b[0] - a[0]) * (pt[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; }
    return c;
  }
  function mismatch(p, a, b, step) {
    var r = reflect(p, a, b), tot = 0, bad = 0, x, y, s = step || 5;
    for (x = -200; x <= 200; x += s) for (y = -200; y <= 200; y += s) { var i1 = inside([x, y], p), i2 = inside([x, y], r); if (i1) tot++; if (i1 !== i2) bad++; }
    return bad / Math.max(1, tot);
  }
  function AxisApp(root) {
    var VW = 480, VH = 440, O = [240, 220];
    var b1 = K.bar(root), lab = K.el('label', null, 'Σχήμα: ', b1), selS = K.el('select', null, null, lab);
    Object.keys(SHAPES2).forEach(function (k) { K.el('option', null, SHAPES2[k].t, selS).value = k; });
    K.btn(b1, 'Δείξε όλους τους άξονες', null, function () { showAll = true; draw(); report(); });
    K.btn(b1, 'Από την αρχή', null, function () { load(); });
    var svg = K.board(root, VW, VH, 'Σχήμα: σύρε μια γραμμή πάνω του για να δοκιμάσεις αν είναι άξονας συμμετρίας');
    var inf = K.info(root);
    var sh, axes, found, showAll, line = null, ghost = null, ov;
    function W(q) { return [q[0] + O[0], q[1] + O[1]]; }
    function load() {
      sh = SHAPES2[selS.value]; found = []; showAll = false; ghost = null;
      // αυτόματη εύρεση αξόνων: ευθείες από το κέντρο βάρους, ανά 1°
      var c = K.centroid(sh.p); sh.c = c; axes = [];
      var cand = [];
      for (var d = 0; d < 180; d += 1) { var a = d * Math.PI / 180, m = mismatch(sh.p, c, [c[0] + Math.cos(a), c[1] + Math.sin(a)], 9); if (m < 0.02) cand.push({ d: d, m: m }); }
      cand.forEach(function (o) { var near = axes.filter(function (x) { return Math.min(Math.abs(x.d - o.d), 180 - Math.abs(x.d - o.d)) < 4; })[0]; if (!near) axes.push(o); else if (o.m < near.m) { near.d = o.d; near.m = o.m; } });
      sh.inf = axes.length > 12;
      draw(); report();
    }
    function axisLine(c, d) { var a = d * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a); return [[c[0] - ux * 210, c[1] - uy * 210], [c[0] + ux * 210, c[1] + uy * 210]]; }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      K.mk('polygon', { points: K.P(sh.p.map(W)), fill: '#cfe3f2', stroke: '#1f5f8b', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, svg);
      if (ghost) K.mk('polygon', { points: K.P(ghost.map(W)), fill: '#e07a5f', 'fill-opacity': 0.25, stroke: '#b3261e', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, svg);
      if (showAll && !sh.inf) axes.forEach(function (x) { var l = axisLine(sh.c, x.d).map(W); K.mk('line', { x1: l[0][0], y1: l[0][1], x2: l[1][0], y2: l[1][1], stroke: '#8a8f98', 'stroke-width': 1.5, 'stroke-dasharray': '6 5' }, svg); });
      if (showAll && sh.inf) for (var d = 0; d < 180; d += 15) { var l2 = axisLine(sh.c, d).map(W); K.mk('line', { x1: l2[0][0], y1: l2[0][1], x2: l2[1][0], y2: l2[1][1], stroke: '#8a8f98', 'stroke-width': 1, 'stroke-dasharray': '6 5' }, svg); }
      found.forEach(function (x) { var l = axisLine(sh.c, x).map(W); K.mk('line', { x1: l[0][0], y1: l[0][1], x2: l[1][0], y2: l[1][1], stroke: '#2e7d32', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, svg); });
      ov = K.mk('g', { 'pointer-events': 'none' }, svg);
      overlay();
    }
    function overlay() {
      K.clear(ov);
      if (!line) return;
      var a = W(line.a), b = W(line.b);
      K.mk('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#e07a00', 'stroke-width': 3, 'stroke-dasharray': '8 5' }, ov);
      [a, b].forEach(function (q) { K.mk('circle', { cx: q[0], cy: q[1], r: 5, fill: '#e07a00' }, ov); });
    }
    function snap(q) {
      var pts = [sh.c], best = null, bd = 14;
      sh.p.forEach(function (v, i) { if (sh.p.length < 40 || i % 5 === 0) { pts.push(v); var w = sh.p[(i + 1) % sh.p.length]; if (sh.p.length < 40) pts.push([(v[0] + w[0]) / 2, (v[1] + w[1]) / 2]); } });
      pts.forEach(function (p) { var d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < bd) { bd = d; best = p; } });
      return best ? best.slice() : q;
    }
    function pt(e) { var q = K.svgPt(svg, e); return [q[0] - O[0], q[1] - O[1]]; }
    svg.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; e.preventDefault(); var a = snap(pt(e)); line = { a: a, b: a }; ghost = null; draw(); try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } });
    svg.addEventListener('pointermove', function (e) { if (!line) return; line.b = snap(pt(e)); overlay(); });
    function up() {
      if (!line) return;
      var l = line; line = null;
      if (Math.hypot(l.b[0] - l.a[0], l.b[1] - l.a[1]) < 20) { draw(); return; }
      var m = mismatch(sh.p, l.a, l.b);
      if (m < 0.03) {
        var d = (Math.atan2(l.b[1] - l.a[1], l.b[0] - l.a[0]) * 180 / Math.PI + 360) % 180;
        var dist = Math.abs((l.b[0] - l.a[0]) * (l.a[1] - sh.c[1]) - (l.a[0] - sh.c[0]) * (l.b[1] - l.a[1])) / Math.hypot(l.b[0] - l.a[0], l.b[1] - l.a[1]);
        var dup = found.some(function (x) { return Math.min(Math.abs(x - d), 180 - Math.abs(x - d)) < 4; });
        if (!dup && dist < 12) found.push(d);
        ghost = null; draw();
        K.say(inf, (dup ? 'Αυτόν τον άξονα τον έχεις ήδη βρει. ' : 'Ναι! Είναι άξονας συμμετρίας: αν διπλώσεις το σχήμα εκεί, τα δύο μισά συμπίπτουν. ') + progress(), 'ok');
      } else {
        ghost = reflect(sh.p, l.a, l.b); draw();
        K.say(inf, 'Όχι: αν διπλώσεις εκεί, το ένα μισό δεν πέφτει πάνω στο άλλο (το κόκκινο περίγραμμα δείχνει πού θα πήγαινε). ' + progress(), 'warn');
        setTimeout(function () { ghost = null; draw(); }, 2200);
      }
    }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    function progress() {
      if (sh.inf) return 'Βρήκες ' + found.length + ' άξονες. Πόσους έχει ο κύκλος;';
      if (!axes.length) return 'Πόσους άξονες νομίζεις ότι έχει αυτό το σχήμα;';
      return 'Βρήκες ' + found.length + ' από ' + axes.length + '.';
    }
    function report() {
      if (showAll) K.say(inf, sh.inf ? 'Ο κύκλος έχει άπειρους άξονες συμμετρίας: κάθε ευθεία που περνά από το κέντρο του (κάθε διάμετρος). Εδώ φαίνονται μερικοί.'
        : axes.length ? sh.t + ': ' + axes.length + (axes.length === 1 ? ' άξονας' : ' άξονες') + ' συμμετρίας (γκρίζες διακεκομμένες γραμμές).'
        : sh.t + ': κανένας άξονας συμμετρίας! Όπως κι αν το διπλώσεις, τα μισά δεν συμπίπτουν.');
      else K.say(inf, 'Σύρε μια γραμμή πάνω στο σχήμα, εκεί όπου θα το δίπλωνες. Αν τα δύο μισά συμπίπτουν, βρήκες έναν άξονα συμμετρίας! Η γραμμή «κουμπώνει» στο κέντρο, στις κορυφές και στα μέσα των πλευρών.');
    }
    selS.addEventListener('change', load);
    load();
  }

  /* =====================================================================
     3. ΜΕΤΡΗΣΗ ΜΕ ΑΤΥΠΕΣ ΜΟΝΑΔΕΣ
     ===================================================================== */
  var OBJ = { pencil: { t: 'Μολύβι', L: 300 }, brush: { t: 'Πινέλο', L: 216 }, book: { t: 'Βιβλίο', L: 384 }, ribbon: { t: 'Κορδέλα', L: 528 } };
  var UNI = { clip: { t: 'συνδετήρες', one: 'συνδετήρας', L: 48, c: '#8a8f98' }, cube: { t: 'κυβάκια', one: 'κυβάκι', L: 72, c: '#4f9a6e' }, eraser: { t: 'γόμες', one: 'γόμα', L: 96, c: '#e5989b' } };
  function MeasureApp(root) {
    var VW = 840, VH = 300, X0 = 40, Y_OBJ = 80, Y_LANE = 150, Y_PILE = 230;
    var b1 = K.bar(root);
    var l1 = K.el('label', null, 'Τι μετράω: ', b1), selO = K.el('select', null, null, l1);
    Object.keys(OBJ).forEach(function (k) { K.el('option', null, OBJ[k].t, selO).value = k; });
    var l2 = K.el('label', null, 'Με τι: ', b1), selU = K.el('select', null, null, l2);
    Object.keys(UNI).forEach(function (k) { K.el('option', null, cap(UNI[k].t), selU).value = k; });
    var l3 = K.el('label', null, 'Μάντεψε πρώτα: ', b1), est = K.el('input', 'kt-input kt-num', null, l3); est.type = 'number'; est.min = 0; est.max = 50; est.placeholder = ';';
    var b2 = K.bar(root);
    K.btn(b2, '＋ Νέα μονάδα', 'Βγάζει μια μονάδα στο τραπέζι: σύρε την πάνω στη γραμμή', function () { units.push({ x: 60 + (units.length % 8) * 20, y: Y_PILE }); draw(); });
    K.btn(b2, 'Γέμισε αυτόματα', 'Δείξε πώς μπαίνουν οι μονάδες σωστά', function () { auto(); });
    K.btn(b2, 'Άδειασε', null, function () { units = []; draw(); });
    var svg = K.board(root, VW, VH, 'Μέτρηση μήκους με μονάδες που σύρονται κάτω από το αντικείμενο');
    var inf = K.info(root);
    var tbl = K.el('table', 'kt-table', null, root);
    var units = [], drag = null, results = {};
    function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
    function U() { return UNI[selU.value]; }
    function Ob() { return OBJ[selO.value]; }
    function objEl() {
      var L = Ob().L, g = K.mk('g', null, svg), y = Y_OBJ, k = selO.value;
      if (k === 'pencil') { K.mk('polygon', { points: K.P([[X0, y - 12], [X0 + L - 40, y - 12], [X0 + L, y], [X0 + L - 40, y + 12], [X0, y + 12]]), fill: '#f2c14e', stroke: '#8a6524', 'stroke-width': 1.5 }, g); K.mk('rect', { x: X0, y: y - 12, width: 22, height: 24, fill: '#e5989b', stroke: '#8a6524' }, g); K.mk('polygon', { points: K.P([[X0 + L - 14, y - 4], [X0 + L, y], [X0 + L - 14, y + 4]]), fill: '#2b2d33' }, g); }
      else if (k === 'brush') { K.mk('rect', { x: X0, y: y - 6, width: L - 60, height: 12, rx: 6, fill: '#c9921f', stroke: '#8a6524' }, g); K.mk('rect', { x: X0 + L - 62, y: y - 8, width: 18, height: 16, fill: '#b9bcc2', stroke: '#5d6470' }, g); K.mk('path', { d: 'M' + (X0 + L - 44) + ' ' + (y - 9) + ' Q' + (X0 + L - 10) + ' ' + (y - 8) + ' ' + (X0 + L) + ' ' + y + ' Q' + (X0 + L - 10) + ' ' + (y + 8) + ' ' + (X0 + L - 44) + ' ' + (y + 9) + 'Z', fill: '#3d85c6' }, g); }
      else if (k === 'book') { K.mk('rect', { x: X0, y: y - 26, width: L, height: 52, rx: 4, fill: '#3d85c6', stroke: '#1f5f8b', 'stroke-width': 1.5 }, g); K.mk('rect', { x: X0 + 8, y: y - 18, width: L - 16, height: 36, rx: 3, fill: 'none', stroke: '#cfe3f2' }, g); K.txt(g, X0 + L / 2, y + 5, 'ΓΕΩΜΕΤΡΙΑ', { 'text-anchor': 'middle', fill: '#fff', 'font-weight': 700, 'font-size': 14 }); }
      else { K.mk('path', { d: 'M' + X0 + ' ' + y + ' C' + (X0 + L * 0.3) + ' ' + (y - 14) + ' ' + (X0 + L * 0.6) + ' ' + (y + 14) + ' ' + (X0 + L) + ' ' + y, fill: 'none', stroke: '#d1495b', 'stroke-width': 10, 'stroke-linecap': 'butt' }, g); }
      K.mk('line', { x1: X0, y1: y - 40, x2: X0, y2: Y_LANE + 26, stroke: '#23262b', 'stroke-dasharray': '3 3' }, svg);
      K.mk('line', { x1: X0 + L, y1: y - 40, x2: X0 + L, y2: Y_LANE + 26, stroke: '#23262b', 'stroke-dasharray': '3 3' }, svg);
    }
    function unitEl(u, i) {
      var L = U().L, g = K.mk('g', { transform: 'translate(' + u.x + ',' + u.y + ')', style: 'cursor:grab' }, svg), k = selU.value;
      if (k === 'clip') { K.mk('rect', { x: 0, y: -9, width: L, height: 18, rx: 9, fill: '#fff', 'fill-opacity': 0.01, stroke: 'none' }, g); K.mk('path', { d: 'M' + (L - 4) + ' -2 V-6 a5 5 0 0 0 -5 -5 H8 a7 7 0 0 0 0 14 H' + (L - 10) + ' a4 4 0 0 0 0 -8 H12 a3 3 0 0 0 0 6 H' + (L - 14), fill: 'none', stroke: U().c, 'stroke-width': 2.5, 'stroke-linecap': 'round' }, g); }
      else if (k === 'cube') K.mk('rect', { x: 0, y: -16, width: L, height: 32, fill: U().c, 'fill-opacity': 0.8, stroke: '#2f5f43', 'stroke-width': 1.5 }, g);
      else { K.mk('rect', { x: 0, y: -12, width: L, height: 24, rx: 5, fill: U().c, stroke: '#a65c62', 'stroke-width': 1.5 }, g); K.mk('rect', { x: L * 0.62, y: -12, width: L * 0.38, height: 24, rx: 5, fill: '#3d85c6', 'fill-opacity': 0.7 }, g); }
      K.mk('rect', { x: 0, y: -18, width: L, height: 36, fill: 'transparent' }, g);
      g.addEventListener('pointerdown', function (e) {
        if (!K.onTap(e)) return; e.preventDefault();
        var q = K.svgPt(svg, e); units.splice(i, 1); units.push(u); drag = { u: u, dx: q[0] - u.x, dy: q[1] - u.y };
        draw(); try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ }
      });
      u.el = g;
    }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fbf8f2' }, svg);
      K.mk('rect', { x: 10, y: Y_LANE - 22, width: VW - 20, height: 44, rx: 8, fill: '#fff', stroke: '#e4dccb', 'stroke-dasharray': '6 5' }, svg);
      K.txt(svg, VW - 18, Y_LANE - 28, 'βάλε τις μονάδες εδώ, τη μία μετά την άλλη', { 'text-anchor': 'end', 'font-size': 12, fill: '#8a8f98' });
      K.txt(svg, VW - 18, Y_PILE + 40, 'σύρε τις μονάδες από εδώ', { 'text-anchor': 'end', 'font-size': 12, fill: '#8a8f98' });
      objEl();
      units.forEach(unitEl);
      status();
    }
    svg.addEventListener('pointermove', function (e) { if (!drag) return; var q = K.svgPt(svg, e); drag.u.x = q[0] - drag.dx; drag.u.y = q[1] - drag.dy; drag.u.el.setAttribute('transform', 'translate(' + drag.u.x + ',' + drag.u.y + ')'); });
    function drop() {
      if (!drag) return;
      var u = drag.u, L = U().L; drag = null;
      if (Math.abs(u.y - Y_LANE) < 40) {
        u.y = Y_LANE;
        var cands = [X0].concat(units.filter(function (o) { return o !== u && o.y === Y_LANE; }).map(function (o) { return o.x + L; })), best = null;
        cands.concat(units.filter(function (o) { return o !== u && o.y === Y_LANE; }).map(function (o) { return o.x - L; })).forEach(function (c) { if (Math.abs(c - u.x) < 10 && (best == null || Math.abs(c - u.x) < Math.abs(best - u.x))) best = c; });
        if (best != null) u.x = best;
      } else u.y = Math.max(Y_PILE - 20, Math.min(VH - 20, u.y));
      u.x = Math.max(0, Math.min(VW - L, u.x));
      draw();
    }
    svg.addEventListener('pointerup', drop); svg.addEventListener('pointercancel', drop);
    function auto() { var L = U().L, n = Math.ceil(Ob().L / L - 1e-9); units = []; for (var i = 0; i < n; i++) units.push({ x: X0 + i * L, y: Y_LANE }); draw(); }
    function status() {
      var L = U().L, OL = Ob().L, lane = units.filter(function (u) { return u.y === Y_LANE; }).sort(function (a, b) { return a.x - b.x; });
      if (!lane.length) { K.say(inf, 'Πόσους ' + U().t + ' νομίζεις ότι έχει το μήκος του αντικειμένου (' + Ob().t.toLowerCase() + '); Γράψε την εκτίμησή σου και μετά μέτρησε: πάτα «＋ Νέα μονάδα» και σύρε τις μονάδες στη γραμμή, τη μία δίπλα στην άλλη.'); return; }
      if (Math.abs(lane[0].x - X0) > 3) { K.say(inf, 'Η πρώτη μονάδα πρέπει να ξεκινά ακριβώς από την αρχή του αντικειμένου (τη διακεκομμένη γραμμή αριστερά).', 'warn'); return; }
      for (var i = 1; i < lane.length; i++) {
        var gap = lane[i].x - (lane[i - 1].x + L);
        if (gap > 3) { K.say(inf, 'Άφησες κενό ανάμεσα σε δύο μονάδες! Το κενό δεν μετριέται, οπότε ο αριθμός θα βγει μικρότερος. Κόλλησε τις μονάδες τη μία στην άλλη.', 'warn'); return; }
        if (gap < -3) { K.say(inf, 'Δύο μονάδες πέφτουν η μία πάνω στην άλλη! Έτσι μετράς το ίδιο κομμάτι δύο φορές. Βάλε τη μία ακριβώς μετά την άλλη.', 'warn'); return; }
      }
      var end = lane[0].x + lane.length * L, full = Math.floor(OL / L + 1e-9), exact = Math.abs(OL / L - Math.round(OL / L)) < 1e-6;
      if (end < X0 + OL - 3) { K.say(inf, 'Μέχρι τώρα: ' + lane.length + ' ' + (lane.length === 1 ? U().one : U().t) + '. Συνέχισε ώς το τέλος του αντικειμένου!'); return; }
      if (end - L >= X0 + OL - 3) { K.say(inf, 'Έβαλες περισσότερες μονάδες από όσες χρειάζεται: η τελευταία ξεκινά μετά το τέλος του αντικειμένου.', 'warn'); return; }
      var txt = exact ? 'ακριβώς ' + Math.round(OL / L) + ' ' + U().t : 'λίγο περισσότερο από ' + full + ' ' + (full === 1 ? U().one : U().t) + ' (αλλά λιγότερο από ' + (full + 1) + ')';
      var e = +est.value, guess = est.value === '' ? '' : (Math.abs(e - OL / L) < 1 ? ' Η εκτίμησή σου (' + e + ') ήταν πολύ κοντά!' : ' Η εκτίμησή σου ήταν ' + e + '.');
      results[selO.value + ':' + selU.value] = exact ? String(Math.round(OL / L)) : full + ' και λίγο';
      table();
      K.say(inf, Ob().t + ': ' + txt + '.' + guess + ' Μέτρησέ το τώρα και με άλλη μονάδα: τι παρατηρείς;', 'ok');
    }
    function table() {
      K.clear(tbl);
      var cap0 = K.el('caption', null, 'Οι μετρήσεις σου', tbl), hr = K.el('tr', null, null, tbl);
      K.el('th', null, '', hr); Object.keys(UNI).forEach(function (u) { K.el('th', null, cap(UNI[u].t), hr); });
      Object.keys(OBJ).forEach(function (o) {
        var tr = K.el('tr', null, null, tbl); K.el('th', null, OBJ[o].t, tr);
        Object.keys(UNI).forEach(function (u) { K.el('td', null, results[o + ':' + u] || '–', tr); });
      });
    }
    selO.addEventListener('change', function () { units = []; est.value = ''; draw(); });
    selU.addEventListener('change', function () { units = []; est.value = ''; draw(); });
    table(); draw();
  }

  document.addEventListener('DOMContentLoaded', function () {
    K = window.SGKit; if (!K) return;
    function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), function (r) { try { fn(r); } catch (e) { if (window.console) console.error(e); } }); }
    each('.sy-mirror', MirrorApp);
    each('.sy-axes', AxisApp);
    each('.sy-measure', MeasureApp);
  });
})();
