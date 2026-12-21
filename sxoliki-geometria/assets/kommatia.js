/* Σχολική Γεωμετρία · Διαδραστικά εργαλεία της ενότητας 2.3
   Πεντόμινα (ταμπλό και «κυνήγι»), ψαλίδι (κόβω και ξαναενώνω),
   δίπλωμα / κόψιμο / ξεδίπλωμα χαρτιού, εργαστήριο πλακόστρωσης.
   Χωρίς εξωτερικές βιβλιοθήκες· λειτουργεί χωρίς σύνδεση. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg', LS = 'sxoliki-geometria:', UID = 0;
  var FONT = 'Segoe UI, Arial, sans-serif';

  /* ---------- βοηθητικά ---------- */
  function mk(t, a, p) { var e = document.createElementNS(NS, t); if (a) for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function el(t, cls, txt, p) { var e = document.createElement(t); if (cls) e.className = cls; if (txt != null) e.textContent = txt; if (p) p.appendChild(e); return e; }
  function btn(p, txt, title, fn, cls) { var b = el('button', cls || 'tool-btn', txt, p); b.type = 'button'; if (title) b.title = title; b.addEventListener('click', fn); return b; }
  function sep(p) { el('span', 'kt-sep', null, p); }
  function bar(root) { return el('div', 'kt-bar', null, root); }
  function board(root, w, h, label) { var s = mk('svg', { viewBox: '0 0 ' + w + ' ' + h, 'class': 'kt-board', role: 'img', 'aria-label': label, tabindex: '0' }); root.appendChild(s); return s; }
  function info(root) { return el('div', 'kt-info', null, root); }
  function say(inf, txt, cls) { inf.textContent = txt; inf.className = 'kt-info' + (cls ? ' ' + cls : ''); }
  function clear(s) { while (s.firstChild) s.removeChild(s.firstChild); }
  function txt(p, x, y, s, a) { var o = { x: x, y: y, 'font-family': FONT, 'font-size': 13, fill: '#5d6470' }; if (a) for (var k in a) o[k] = a[k]; var t = mk('text', o, p); t.textContent = s; return t; }
  function svgPt(svg, e) { var m = svg.getScreenCTM().inverse(), q = svg.createSVGPoint(); q.x = e.clientX; q.y = e.clientY; q = q.matrixTransform(m); return [q.x, q.y]; }
  function P(p) { return p.map(function (q) { return (+q[0].toFixed(2)) + ',' + (+q[1].toFixed(2)); }).join(' '); }
  function area(p) { var s = 0; for (var i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; }
  function centroid(p) {
    var A = area(p), x = 0, y = 0, i;
    if (Math.abs(A) < 1e-9) { p.forEach(function (q) { x += q[0]; y += q[1]; }); return [x / p.length, y / p.length]; }
    for (i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length], c = a[0] * b[1] - b[0] * a[1]; x += (a[0] + b[0]) * c; y += (a[1] + b[1]) * c; }
    return [x / (6 * A), y / (6 * A)];
  }
  function cross(o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
  function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
  function lerp(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
  /* κρατά το μέρος του πολυγώνου όπου side·cross(a,b,·) ≥ 0 */
  function clipHalf(poly, a, b, side) {
    var out = [], n = poly.length;
    for (var i = 0; i < n; i++) {
      var p = poly[i], q = poly[(i + 1) % n], dp = side * cross(a, b, p), dq = side * cross(a, b, q);
      if (dp >= -1e-9) out.push(p);
      if ((dp > 1e-9 && dq < -1e-9) || (dp < -1e-9 && dq > 1e-9)) out.push(lerp(p, q, dp / (dp - dq)));
    }
    return out;
  }
  function clipConvex(subj, clip) {
    var s = area(clip) > 0 ? 1 : -1, out = subj;
    for (var i = 0; i < clip.length && out.length; i++) out = clipHalf(out, clip[i], clip[(i + 1) % clip.length], s);
    return out;
  }
  function inside(pt, poly) {
    var c = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var a = poly[i], b = poly[j];
      if ((a[1] > pt[1]) !== (b[1] > pt[1]) && pt[0] < (b[0] - a[0]) * (pt[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
    }
    return c;
  }
  function overlapConvex(A, B) {
    var polys = [A, B];
    for (var k = 0; k < 2; k++) {
      var p = polys[k];
      for (var i = 0; i < p.length; i++) {
        var a = p[i], b = p[(i + 1) % p.length], nx = a[1] - b[1], ny = b[0] - a[0];
        var mA = proj(A, nx, ny), mB = proj(B, nx, ny);
        if (mA[1] <= mB[0] + 1e-6 || mB[1] <= mA[0] + 1e-6) return false;
      }
    }
    return true;
  }
  function proj(p, nx, ny) { var lo = 1e18, hi = -1e18; p.forEach(function (q) { var d = q[0] * nx + q[1] * ny; if (d < lo) lo = d; if (d > hi) hi = d; }); return [lo, hi]; }
  function fmt(x, d) { return String(+x.toFixed(d == null ? 1 : d)).replace('.', ','); }
  function load(k) { try { return JSON.parse(window.localStorage.getItem(LS + k)); } catch (e) { return null; } }
  function store(k, v) { try { window.localStorage.setItem(LS + k, JSON.stringify(v)); } catch (e) { /* χωρίς αποθήκευση */ } }
  function onTap(e) { return e.pointerType !== 'mouse' || e.button === 0; }

  /* ---------- εξαγωγή ---------- */
  function download(data, name, type) {
    var blob = data instanceof Blob ? data : new Blob([data], { type: type });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function svgText(svg) {
    if (typeof svg === 'string') return svg;
    var c = svg.cloneNode(true), vb = svg.viewBox.baseVal;
    c.setAttribute('xmlns', NS); c.setAttribute('width', vb.width); c.setAttribute('height', vb.height);
    ['class', 'style', 'tabindex'].forEach(function (k) { c.removeAttribute(k); });
    Array.prototype.forEach.call(c.querySelectorAll('[data-noexp]'), function (n) { n.parentNode.removeChild(n); });
    return new XMLSerializer().serializeToString(c);
  }
  function savePNG(svg, name) {
    var s = svgText(svg), img = new Image();
    img.onload = function () {
      var k = 2, c = document.createElement('canvas'); c.width = img.width * k; c.height = img.height * k;
      var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.scale(k, k); x.drawImage(img, 0, 0);
      try { c.toBlob(function (b) { download(b, name); }, 'image/png'); }
      catch (e) { window.alert('Η εξαγωγή εικόνας δεν επιτρέπεται εδώ. Δοκίμασε την εκτύπωση.'); }
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  }
  function printSVG(svg, title) {
    var s = svgText(svg), w = window.open('', '_blank');
    if (!w) { window.alert('Επίτρεψε τα αναδυόμενα παράθυρα για να γίνει η εκτύπωση, ή κατέβασε την εικόνα PNG.'); return; }
    w.document.write('<!DOCTYPE html><html lang="el"><head><meta charset="utf-8"><title>' + title + '</title><style>@page{margin:12mm}body{margin:0;font-family:' + FONT + ';text-align:center}h1{font-size:16px;font-weight:600}svg{max-width:100%;height:auto}</style></head><body><h1>' + title + '</h1>' + s + '</body></html>');
    w.document.close(); w.focus(); setTimeout(function () { w.print(); }, 300);
  }
  function exportBar(p, svgFn, name, title) {
    btn(p, '🖼 Εικόνα PNG', 'Κατέβασε το σχέδιο ως εικόνα', function () { savePNG(svgFn(), name); });
    btn(p, '🖨 Εκτύπωση', 'Τύπωσε το σχέδιο ή αποθήκευσέ το ως PDF', function () { printSVG(svgFn(), title); });
  }

  /* =====================================================================
     1. ΠΕΝΤΟΜΙΝΑ
     ===================================================================== */
  var PENT = {
    F: [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]], I: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]], L: [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3]],
    N: [[1, 0], [1, 1], [0, 2], [1, 2], [0, 3]], P: [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2]], T: [[0, 0], [1, 0], [2, 0], [1, 1], [1, 2]],
    U: [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1]], V: [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]], W: [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2]],
    X: [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], Y: [[1, 0], [0, 1], [1, 1], [1, 2], [1, 3]], Z: [[0, 0], [1, 0], [1, 1], [1, 2], [2, 2]]
  };
  var PCOL = { F: '#e07a5f', I: '#3d85c6', L: '#81b29a', N: '#e0b062', P: '#9d7cc1', T: '#e5989b', U: '#6fb3b8', V: '#c19a55', W: '#7a9e7e', X: '#b06a6a', Y: '#4f8fb5', Z: '#8a8f98' };
  var ORDER = 'FILNPTUVWXYZ'.split('');
  var SOLS = {
    '6x10': ['IIIIIXWWLL', 'ZVVVXXXWWL', 'ZZZVTXPPWL', 'UUZVTPPPFL', 'UNNTTTYFFF', 'UUNNNYYYYF'],
    '5x12': ['LLLLTNNIIIII', 'LXTTTFNNNPPP', 'XXXVTFFWWZPP', 'UXUVFFWWYZZZ', 'UUUVVVWYYYYZ'],
    '4x15': ['UUXNNIIIIIFZVVV', 'UXXXNNNTWFFZZZV', 'UUXLPPPTWWFFYZV', 'LLLLPPTTTWWYYYY'],
    '3x20': ['VLLLLFTTTWWZIIIIIXUU', 'VLNNFFFTWWYZZZPPXXXU', 'VVVNNNFTWYYYYZPPPXUU'],
    '8x8': ['LVVVNNNZ', 'LVTNNZZZ', 'LVTTTZFF', 'LLT..FFI', 'YWW..XFI', 'YYWWXXXI', 'YPPWUXUI', 'YPPPUUUI']
  };
  /* φιγούρες με μέρος των πεντόμινων (σιλουέτα = τα κελιά της λύσης) */
  var PFIG = {"dog": {"t": "Σκύλος", "sol": [".........X.", "........XXX", "LLYPPPVVVX.", ".LYYPPZZV..", ".LY....ZV..", ".LY....ZZ.."]}, "house": {"t": "Σπίτι", "sol": ["...UUUTW..", "..FULUTWW.", ".FFFLTTTWW", "..VFLZZPP.", "..VLL.ZPP.", "..VVV.ZZP."]}, "tree": {"t": "Χριστουγεννιάτικο δέντρο", "sol": ["....X....", "...XXX...", "..WWXLL..", "...WWL...", ".NNNWLPP.", "NNVVVLPPP", "....V....", "....V...."]}, "boat": {"t": "Βάρκα", "sol": ["....P.....", "....PP....", "....PPY...", "....YYYY..", "....V.....", "WWZZVIIIII", ".WWZVVVNN.", "..WZZNNN.."]}, "rocket": {"t": "Πύραυλος", "sol": ["...F...", "..FFF..", "..LLF..", "..LPP..", "..LPP..", "..LPW..", ".NNNWW.", "NN...WW"]}};
  function normC(c) {
    var mx = 1e9, my = 1e9; c.forEach(function (q) { mx = Math.min(mx, q[0]); my = Math.min(my, q[1]); });
    return c.map(function (q) { return [q[0] - mx, q[1] - my]; }).sort(function (a, b) { return a[1] - b[1] || a[0] - b[0]; });
  }
  function keyC(c) { return normC(c).map(function (q) { return q[0] + ',' + q[1]; }).join(';'); }
  function rotC(c) { return normC(c.map(function (q) { return [-q[1], q[0]]; })); }
  function flipC(c) { return normC(c.map(function (q) { return [-q[0], q[1]]; })); }
  function dims(c) { var w = 0, h = 0; c.forEach(function (q) { w = Math.max(w, q[0] + 1); h = Math.max(h, q[1] + 1); }); return [w, h]; }
  var KEYS = {};
  ORDER.forEach(function (k) { var c = PENT[k]; for (var f = 0; f < 2; f++) { for (var r = 0; r < 4; r++) { KEYS[keyC(c)] = k; c = rotC(c); } c = flipC(c); } });
  function outlinePath(cells, C) {
    var has = {}, d = ''; cells.forEach(function (q) { has[q[0] + ',' + q[1]] = 1; });
    cells.forEach(function (q) {
      var x = q[0] * C, y = q[1] * C;
      if (!has[q[0] + ',' + (q[1] - 1)]) d += 'M' + x + ' ' + y + 'h' + C;
      if (!has[q[0] + ',' + (q[1] + 1)]) d += 'M' + x + ' ' + (y + C) + 'h' + C;
      if (!has[(q[0] - 1) + ',' + q[1]]) d += 'M' + x + ' ' + y + 'v' + C;
      if (!has[(q[0] + 1) + ',' + q[1]]) d += 'M' + (x + C) + ' ' + y + 'v' + C;
    });
    return d;
  }
  function drawPento(g, k, cells, C, sel) {
    cells.forEach(function (q) { mk('rect', { x: q[0] * C, y: q[1] * C, width: C, height: C, fill: PCOL[k], stroke: '#fff', 'stroke-width': 1.5 }, g); });
    mk('path', { d: outlinePath(cells, C), fill: 'none', stroke: sel ? '#23262b' : 'rgba(0,0,0,.35)', 'stroke-width': sel ? 3 : 1.2, 'stroke-linecap': 'square' }, g);
    var cx = 0, cy = 0; cells.forEach(function (q) { cx += q[0]; cy += q[1]; }); cx /= cells.length; cy /= cells.length;
    var best = cells[0], bd = 1e9; cells.forEach(function (q) { var d = (q[0] - cx) * (q[0] - cx) + (q[1] - cy) * (q[1] - cy); if (d < bd) { bd = d; best = q; } });
    if (C >= 20) txt(g, best[0] * C + C / 2, best[1] * C + C / 2 + C * 0.18, k, { 'text-anchor': 'middle', 'font-size': Math.round(C * 0.5), 'font-weight': 700, fill: '#fff', 'pointer-events': 'none' });
  }

  function PentoApp(root) {
    var C = 28, VW = 900, VH = 490;
    var BOARDS = { '6x10': [10, 6], '5x12': [12, 5], '4x15': [15, 4], '3x20': [20, 3], '8x8': [8, 8], free: null };
    var b1 = bar(root), lab = el('label', null, 'Ταμπλό: ', b1), selT = el('select', null, null, lab);
    var og1 = el('optgroup', null, null, selT), og2 = el('optgroup', null, null, selT);
    og1.label = 'Με όλα τα 12 κομμάτια'; og2.label = 'Φιγούρες με μερικά κομμάτια';
    [['6x10', 'Ορθογώνιο 6 × 10'], ['5x12', 'Ορθογώνιο 5 × 12'], ['4x15', 'Ορθογώνιο 4 × 15'], ['3x20', 'Ορθογώνιο 3 × 20'], ['8x8', 'Τετράγωνο 8 × 8 με τρύπα']]
      .forEach(function (o) { el('option', null, o[1], og1).value = o[0]; });
    Object.keys(PFIG).forEach(function (k) { var n = 0; PFIG[k].sol.forEach(function (r) { n += r.replace(/\./g, '').length; }); el('option', null, PFIG[k].t + ' (' + n / 5 + ' κομμάτια)', og2).value = k; });
    el('option', null, 'Ελεύθερο παιχνίδι', selT).value = 'free';
    btn(b1, 'Στροφή ↻', 'Στρίψε το επιλεγμένο κομμάτι κατά 90° (πλήκτρο R ή διπλό πάτημα)', function () { rotate(); });
    btn(b1, 'Αναποδογύρισμα ⇋', 'Καθρέφτισε το επιλεγμένο κομμάτι (πλήκτρο F)', function () { flip(); });
    btn(b1, 'Από την αρχή', 'Τα κομμάτια γυρίζουν στη θέση τους', function () { reset(); });
    btn(b1, 'Δείξε μια λύση', null, function () { solve(); }, 'link-btn');
    var svg = board(root, VW, VH, 'Ψηφιακά πεντόμινα: σύρε τα 12 κομμάτια πάνω στο ταμπλό');
    var inf = info(root);
    var B, x0, y0, pieces = [], sel = null, drag = null, lastTap = 0;

    function getB() {
      var v = selT.value, set = {}, w, h, i, j;
      if (PFIG[v]) {
        var g = PFIG[v].sol; h = g.length; w = 0;
        g.forEach(function (r, y) { w = Math.max(w, r.length); r.split('').forEach(function (ch, x) { if (ch !== '.') set[x + ',' + y] = 1; }); });
        return { w: w, h: h, set: set, fig: PFIG[v].t, sol: g };
      }
      if (!BOARDS[v]) return null;
      w = BOARDS[v][0]; h = BOARDS[v][1];
      for (j = 0; j < h; j++) for (i = 0; i < w; i++) set[i + ',' + j] = 1;
      if (v === '8x8') ['3,3', '4,3', '3,4', '4,4'].forEach(function (k) { delete set[k]; });
      return { w: w, h: h, set: set, sol: SOLS[v] };
    }
    function reset() {
      B = getB();
      var w = B ? B.w : 10, h = B ? B.h : 8;
      x0 = 450 - Math.floor(w / 2) * C; y0 = 20 + Math.floor((8 - h) / 2) * C;
      var gy1 = Math.ceil((262 - y0) / C);
      var shapes = ORDER.map(function (k) { var c = normC(PENT[k]), d = dims(c); if (d[1] > d[0]) c = rotC(c); return c; });
      var cursor = {}, gap = {};
      [0, 1].forEach(function (r) {
        var tot = 0; shapes.forEach(function (c, i) { if ((i < 6 ? 0 : 1) === r) tot += dims(c)[0]; });
        gap[r] = Math.max(1, Math.floor((Math.floor((VW - 20) / C) - tot) / 5));
        cursor[r] = Math.ceil((10 - x0) / C) + Math.floor((Math.floor((VW - 20) / C) - tot - 5 * gap[r]) / 2);
      });
      pieces = ORDER.map(function (k, i) {
        var c = shapes[i], d = dims(c), r = i < 6 ? 0 : 1, gx = cursor[r], gy = gy1 + r * 4;
        cursor[r] += d[0] + gap[r];
        return { k: k, cells: c, gx: gx, gy: gy, home: { cells: c, gx: gx, gy: gy } };
      });
      sel = null; draw();
    }
    function draw() {
      clear(svg);
      mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fbf8f2' }, svg);
      var g = mk('g', { fill: '#b5b5b5' }, svg), x, y;
      for (x = x0 % C; x <= VW; x += C) for (y = y0 % C; y <= VH; y += C) mk('circle', { cx: x, cy: y, r: 1.2 }, g);
      mk('rect', { x: 6, y: 258, width: VW - 12, height: VH - 264, rx: 10, fill: 'none', stroke: '#e4dccb', 'stroke-dasharray': '6 6' }, svg);
      txt(svg, VW - 16, VH - 12, 'Τα 12 πεντόμινα', { 'font-size': 12, fill: '#8a8f98', 'text-anchor': 'end' });
      if (B) {
        var bg = mk('g', null, svg), list = Object.keys(B.set).map(function (k) { return k.split(',').map(Number); });
        list.forEach(function (q) { mk('rect', { x: x0 + q[0] * C, y: y0 + q[1] * C, width: C, height: C, fill: '#ececec', stroke: '#c8c8c8' }, bg); });
        if (selT.value === '8x8') mk('rect', { x: x0 + 3 * C, y: y0 + 3 * C, width: 2 * C, height: 2 * C, fill: '#8a6524', 'fill-opacity': 0.22 }, svg);
        mk('path', { d: outlinePath(list, C), transform: 'translate(' + x0 + ',' + y0 + ')', fill: 'none', stroke: '#8a6524', 'stroke-width': 2.5, 'stroke-linecap': 'square' }, svg);
      }
      pieces.forEach(function (pc) {
        var pg = mk('g', { transform: 'translate(' + (x0 + pc.gx * C) + ',' + (y0 + pc.gy * C) + ')', style: 'cursor:grab' }, svg);
        pc.el = pg; drawPento(pg, pc.k, pc.cells, C, pc === sel);
        pg.addEventListener('pointerdown', function (e) { start(e, pc); });
      });
      var st = status();
      st.over.forEach(function (k) {
        var q = k.split(',').map(Number), X = x0 + q[0] * C, Y = y0 + q[1] * C;
        mk('path', { d: 'M' + (X + 6) + ' ' + (Y + 6) + 'L' + (X + C - 6) + ' ' + (Y + C - 6) + 'M' + (X + C - 6) + ' ' + (Y + 6) + 'L' + (X + 6) + ' ' + (Y + C - 6), stroke: '#b3261e', 'stroke-width': 3, 'stroke-linecap': 'round', 'pointer-events': 'none' }, svg);
      });
      report(st);
    }
    function status() {
      var cnt = {}, over = [], cov = 0, total = 0, onBoard = 0, partial = 0;
      pieces.forEach(function (pc) { pc.cells.forEach(function (q) { var k = (pc.gx + q[0]) + ',' + (pc.gy + q[1]); cnt[k] = (cnt[k] || 0) + 1; }); });
      Object.keys(cnt).forEach(function (k) { if (cnt[k] > 1) over.push(k); });
      if (B) {
        Object.keys(B.set).forEach(function (k) { total++; if (cnt[k]) cov++; });
        pieces.forEach(function (pc) {
          var n = 0;
          pc.cells.forEach(function (q) { if (B.set[(pc.gx + q[0]) + ',' + (pc.gy + q[1])]) n++; });
          if (n) onBoard++; if (n && n < 5) partial++;
        });
      }
      return { over: over, cov: cov, total: total, onBoard: onBoard, partial: partial };
    }
    function report(st) {
      if (!B) {
        if (st.over.length) say(inf, 'Προσοχή: κάποια κομμάτια πέφτουν το ένα πάνω στο άλλο.', 'warn');
        else say(inf, 'Ελεύθερο παιχνίδι: φτιάξε δικά σου σχήματα (ένα ζωάκι, ένα γράμμα, ένα σπίτι) και ζήτα από έναν συμμαθητή να το ξαναφτιάξει.');
        return;
      }
      if (st.cov === st.total && !st.over.length && !st.partial) {
        if (B.fig) say(inf, 'Μπράβο! Έφτιαξες τη φιγούρα «' + B.fig + '» με ' + st.total / 5 + ' πεντόμινα: ' + st.total / 5 + ' · 5 = ' + st.total + ' τετραγωνάκια. Υπάρχει και άλλος τρόπος; Δοκίμασε με άλλα κομμάτια!', 'ok');
        else say(inf, 'Μπράβο! Κάλυψες ' + (selT.value === '8x8' ? 'το τετράγωνο 8 × 8 (εκτός από την τρύπα)' : 'το ορθογώνιο ' + B.h + ' × ' + B.w) + ' με τα 12 πεντόμινα: 12 · 5 = 60 τετραγωνάκια.', 'ok');
        return;
      }
      var t = 'Στο ταμπλό: ' + st.onBoard + (B.fig ? ' κομμάτια' : ' από 12 κομμάτια') + ' · καλύφθηκαν ' + st.cov + ' από ' + st.total + ' τετραγωνάκια' + (B.fig ? ' (η φιγούρα θέλει ' + st.total / 5 + ' πεντόμινα: ποια;).' : '.');
      if (st.over.length) t += ' Προσοχή: ' + st.over.length + (st.over.length === 1 ? ' τετραγωνάκι καλύπτεται' : ' τετραγωνάκια καλύπτονται') + ' δύο φορές.';
      if (st.partial) t += ' Κάποιο κομμάτι βγαίνει έξω από το ταμπλό.';
      say(inf, t, st.over.length ? 'warn' : '');
    }
    function start(e, pc) {
      if (!onTap(e)) return;
      e.preventDefault(); e.ktPiece = true;
      try { svg.focus({ preventScroll: true }); } catch (x) { /* */ }
      pieces.splice(pieces.indexOf(pc), 1); pieces.push(pc);
      var now = Date.now(), dbl = sel === pc && now - lastTap < 330;
      sel = pc; lastTap = now;
      if (dbl) { lastTap = 0; rotate(); return; }
      var q = svgPt(svg, e);
      drag = { pc: pc, dx: q[0] - (x0 + pc.gx * C), dy: q[1] - (y0 + pc.gy * C) };
      draw();
      try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ }
    }
    svg.addEventListener('pointerdown', function (e) { if (!e.ktPiece && sel) { sel = null; draw(); } });
    svg.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var q = svgPt(svg, e); drag.x = q[0] - drag.dx; drag.y = q[1] - drag.dy;
      drag.pc.el.setAttribute('transform', 'translate(' + drag.x + ',' + drag.y + ')');
    });
    function end() {
      if (!drag) return;
      if (drag.x != null) {
        var d = dims(drag.pc.cells), gx = Math.round((drag.x - x0) / C), gy = Math.round((drag.y - y0) / C);
        gx = Math.max(Math.ceil(-x0 / C), Math.min(gx, Math.floor((VW - x0) / C) - d[0]));
        gy = Math.max(Math.ceil(-y0 / C), Math.min(gy, Math.floor((VH - y0) / C) - d[1]));
        drag.pc.gx = gx; drag.pc.gy = gy;
      }
      drag = null; draw();
    }
    svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
    function turn(fn) {
      if (!sel) { say(inf, 'Πάτησε πρώτα ένα κομμάτι για να το επιλέξεις.', 'warn'); return; }
      var d = dims(sel.cells), cx = sel.gx + d[0] / 2, cy = sel.gy + d[1] / 2;
      sel.cells = fn(sel.cells); d = dims(sel.cells);
      sel.gx = Math.round(cx - d[0] / 2); sel.gy = Math.round(cy - d[1] / 2); draw();
    }
    function rotate() { turn(rotC); }
    function flip() { turn(flipC); }
    function solve() {
      if (!B) { say(inf, 'Διάλεξε πρώτα ένα ταμπλό.', 'warn'); return; }
      var map = {};
      B.sol.forEach(function (row, y) { row.split('').forEach(function (ch, x) { if (ch !== '.') (map[ch] = map[ch] || []).push([x, y]); }); });
      pieces.forEach(function (pc) {
        if (!map[pc.k]) { pc.cells = pc.home.cells; pc.gx = pc.home.gx; pc.gy = pc.home.gy; return; }
        var cs = map[pc.k], mx = 1e9, my = 1e9; cs.forEach(function (q) { mx = Math.min(mx, q[0]); my = Math.min(my, q[1]); });
        pc.cells = normC(cs); pc.gx = mx; pc.gy = my;
      });
      sel = null; draw();
    }
    svg.addEventListener('keydown', function (e) {
      var k = e.key.toLowerCase();
      if (k === 'r' || k === 'ρ') { e.preventDefault(); rotate(); }
      else if (k === 'f' || k === 'φ') { e.preventDefault(); flip(); }
    });
    selT.addEventListener('change', reset);
    reset();
  }

  function HuntApp(root) {
    var N = 6, C = 36, KEY = 'pento-hunt:' + (root.getAttribute('data-id') || 'x');
    var wrap = el('div', 'kt-hunt', null, root), left = el('div', 'kt-hunt-grid', null, wrap);
    var gsvg = mk('svg', { viewBox: '0 0 ' + (N * C + 4) + ' ' + (N * C + 4), 'class': 'kt-board', role: 'img', 'aria-label': 'Πλέγμα 6 × 6: πάτα 5 τετραγωνάκια για να φτιάξεις ένα πεντόμινο' });
    left.appendChild(gsvg);
    var b = bar(left);
    btn(b, 'Έλεγχος ✓', 'Έλεγξε αν τα 5 τετραγωνάκια σχηματίζουν νέο πεντόμινο', check);
    btn(b, 'Καθάρισε', null, function () { on = {}; draw(); });
    var right = el('div', 'kt-hunt-gal', null, wrap);
    var gal = mk('svg', { viewBox: '0 0 480 236', 'class': 'kt-board', role: 'img', 'aria-label': 'Τα πεντόμινα που βρήκες' });
    right.appendChild(gal);
    var b2 = bar(right);
    btn(b2, 'Ξεκίνα το κυνήγι από την αρχή', null, function () { found = {}; store(KEY, found); drawGal(); say(inf, ''); });
    var inf = info(root);
    var on = {}, found = load(KEY) || {};

    function draw() {
      clear(gsvg);
      for (var j = 0; j < N; j++) for (var i = 0; i < N; i++) (function (i, j) {
        var k = i + ',' + j, r = mk('rect', { x: 2 + i * C, y: 2 + j * C, width: C, height: C, fill: on[k] ? '#3d85c6' : '#fbf8f2', stroke: '#c8c8c8', 'stroke-width': 1.2, style: 'cursor:pointer' }, gsvg);
        r.addEventListener('pointerdown', function (e) { e.preventDefault(); if (on[k]) delete on[k]; else on[k] = 1; draw(); });
      })(i, j);
    }
    function drawGal() {
      clear(gal); var n = 0;
      ORDER.forEach(function (k, idx) {
        var sx = (idx % 6) * 80, sy = idx < 6 ? 0 : 118, g = mk('g', { transform: 'translate(' + sx + ',' + sy + ')' }, gal);
        if (found[k]) {
          n++; var c = found[k], d = dims(c), s = 14;
          var pg = mk('g', { transform: 'translate(' + (40 - d[0] * s / 2) + ',' + (48 - d[1] * s / 2) + ')' }, g);
          drawPento(pg, k, c, s, false);
          txt(g, 40, 108, k, { 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: '#23262b' });
        } else {
          mk('rect', { x: 8, y: 8, width: 64, height: 84, rx: 8, fill: 'none', stroke: '#c8c8c8', 'stroke-dasharray': '5 4' }, g);
          txt(g, 40, 58, '?', { 'text-anchor': 'middle', 'font-size': 22, fill: '#b9b0a0' });
        }
      });
      txt(gal, 474, 232, 'Βρήκες ' + n + ' από 12', { 'text-anchor': 'end', 'font-size': 12 });
    }
    function check() {
      var cs = Object.keys(on).map(function (k) { return k.split(',').map(Number); });
      if (cs.length !== 5) { say(inf, 'Ένα πεντόμινο έχει ακριβώς 5 τετραγωνάκια. Τώρα έχεις ' + cs.length + '.', 'warn'); return; }
      var seen = {}, stack = [cs[0]]; seen[cs[0].join(',')] = 1;
      while (stack.length) {
        var q = stack.pop();
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var k = (q[0] + d[0]) + ',' + (q[1] + d[1]); if (on[k] && !seen[k]) { seen[k] = 1; stack.push(k.split(',').map(Number)); } });
      }
      if (Object.keys(seen).length !== 5) { say(inf, 'Τα τετραγωνάκια πρέπει να ενώνονται πλευρά με πλευρά, όχι μόνο στις γωνίες ή καθόλου.', 'warn'); return; }
      var k = KEYS[keyC(cs)];
      if (found[k]) {
        say(inf, 'Αυτό το έχεις ήδη βρει: είναι το ' + k + (keyC(found[k]) === keyC(cs) ? ', στην ίδια ακριβώς θέση.' : ', απλώς γυρισμένο ή αναποδογυρισμένο. Αν το κόψεις από χαρτόνι, θα δεις ότι ταιριάζει πάνω στο άλλο.'), 'warn');
        return;
      }
      found[k] = normC(cs); store(KEY, found); on = {}; draw(); drawGal();
      var n = Object.keys(found).length;
      say(inf, n === 12 ? 'Τα βρήκες όλα! Δεν υπάρχει 13ο πεντόμινο: όποιο σχήμα κι αν φτιάξεις, θα είναι ένα από αυτά τα 12, γυρισμένο ή αναποδογυρισμένο.' : 'Βρήκες το πεντόμινο ' + k + '! Έχεις ' + n + ' από 12.', 'ok');
    }
    draw(); drawGal();
  }

  /* =====================================================================
     2. ΨΑΛΙΔΙ: ΚΟΒΩ ΚΑΙ ΞΑΝΑΕΝΩΝΩ
     ===================================================================== */
  var KO = {
    rect: { t: 'Ορθογώνιο → παραλληλόγραμμο', p: [[4, 6], [14, 6], [14, 12], [4, 12]], goal: ['parNR', 'rhombus'], hints: [[[4, 6], [7, 12]]],
      txt: 'Κόψε το ορθογώνιο σε κομμάτια και ένωσέ τα ξανά, ώστε να γίνει παραλληλόγραμμο που δεν είναι ορθογώνιο.' },
    par: { t: 'Παραλληλόγραμμο → ορθογώνιο', p: [[7, 6], [17, 6], [14, 12], [4, 12]], goal: ['rect', 'square'], hints: [[[7, 6], [7, 12]]],
      txt: 'Κόψε το παραλληλόγραμμο και ένωσε τα κομμάτια ώστε να γίνει ορθογώνιο.' },
    tri: { t: 'Τρίγωνο → παραλληλόγραμμο', p: [[4, 14], [16, 14], [8, 6]], goal: ['parNR', 'rhombus', 'rect', 'square'], hints: [[[6, 10], [12, 10]]],
      txt: 'Με ένα μόνο κόψιμο, κάνε το τρίγωνο παραλληλόγραμμο. (Θα χρειαστεί να στρίψεις ένα κομμάτι δύο φορές.)' },
    trap: { t: 'Τραπέζιο → τρίγωνο', p: [[4, 14], [14, 14], [10, 8], [6, 8]], goal: ['tri'], hints: [[[6, 8], [12, 11]]],
      txt: 'Κόψε το τραπέζιο και ένωσε τα κομμάτια ώστε να γίνει τρίγωνο.' },
    tri2: { t: 'Τρίγωνο → ορθογώνιο (δύσκολο)', p: [[4, 14], [16, 14], [10, 6]], goal: ['rect', 'square'], hints: [[[7, 10], [13, 10]], [[10, 6], [10, 10]]],
      txt: 'Με δύο κοψίματα, κάνε το τρίγωνο ορθογώνιο.' },
    free: { t: 'Ελεύθερο: τετράγωνο 8 × 8', p: [[4, 5], [12, 5], [12, 13], [4, 13]], goal: null, hints: [],
      txt: 'Κόψε το τετράγωνο όπως θέλεις και φτιάξε ένα νέο σχήμα. Παρατήρησε τι γίνεται με το εμβαδόν και τι με την περίμετρο.' }
  };
  var KCOL = ['#9cc5e3', '#f2cc8f', '#b5d6a7', '#e5b3c3', '#c9b8e8', '#f4b183', '#a8d8d8', '#d9c9a3'];
  var KNAME = { tri: 'τρίγωνο', square: 'τετράγωνο', rect: 'ορθογώνιο', rhombus: 'ρόμβος', parNR: 'παραλληλόγραμμο', trap: 'τραπέζιο', quad: 'τετράπλευρο' };

  function classify(v) {
    var n = v.length;
    if (n === 3) return 'tri';
    if (n !== 4) return 'poly' + n;
    var d = [0, 1, 2, 3].map(function (i) { var a = v[i], b = v[(i + 1) % 4]; return [b[0] - a[0], b[1] - a[1]]; });
    function len(u) { return Math.hypot(u[0], u[1]); }
    function par(a, b) { return Math.abs(a[0] * b[1] - a[1] * b[0]) / (len(a) * len(b)) < 2e-3; }
    var p1 = par(d[0], d[2]), p2 = par(d[1], d[3]);
    if (p1 && p2) {
      var right = Math.abs(d[0][0] * d[1][0] + d[0][1] * d[1][1]) / (len(d[0]) * len(d[1])) < 2e-3, eq = Math.abs(len(d[0]) - len(d[1])) < 0.5;
      return right ? (eq ? 'square' : 'rect') : (eq ? 'rhombus' : 'parNR');
    }
    return p1 || p2 ? 'trap' : 'quad';
  }

  function CutApp(root) {
    var U = 20, VW = 900, VH = 400;
    var b1 = bar(root), lab = el('label', null, 'Πρόκληση: ', b1), selC = el('select', null, null, lab);
    Object.keys(KO).forEach(function (k) { el('option', null, KO[k].t, selC).value = k; });
    sep(b1);
    var bMove = btn(b1, '✋ Μετακίνηση', 'Σύρε τα κομμάτια', function () { mode = 'move'; paint(); });
    var bCut = btn(b1, '✂ Ψαλίδι', 'Σύρε μια γραμμή μέσα από ένα κομμάτι για να το κόψεις', function () { mode = 'cut'; paint(); });
    var b2 = bar(root);
    btn(b2, 'Στροφή 90° ↻', 'Στρίψε το επιλεγμένο κομμάτι', function () { turn(1); });
    btn(b2, 'Αναποδογύρισμα ⇋', 'Καθρέφτισε το επιλεγμένο κομμάτι', function () { turn(0); });
    sep(b2);
    btn(b2, 'Αναίρεση ↶', null, function () { if (hist.length) { pieces = JSON.parse(hist.pop()); sel = null; draw(); } });
    btn(b2, 'Από την αρχή', null, function () { reset(); });
    btn(b2, 'Υπόδειξη', 'Δείξε πού να κόψεις', function () { showHint = !showHint; draw(); }, 'link-btn');
    var goal = el('p', 'kt-goal', null, root);
    var svg = board(root, VW, VH, 'Ψηφιακό ψαλίδι: κόψε το σχήμα και ένωσε ξανά τα κομμάτια');
    var inf = info(root);
    var pieces = [], sel = null, mode = 'cut', hist = [], drag = null, cut = null, showHint = false, colorIx = 0, start0 = null, ov;

    function paint() { bMove.classList.toggle('on', mode === 'move'); bCut.classList.toggle('on', mode === 'cut'); svg.style.cursor = mode === 'cut' ? 'crosshair' : 'default'; draw(); }
    function reset() {
      var c = KO[selC.value];
      pieces = [{ p: c.p.map(function (q) { return [q[0] * U, q[1] * U]; }), c: KCOL[0] }];
      colorIx = 1; hist = []; sel = null; showHint = false; mode = 'cut';
      goal.textContent = c.txt; start0 = analyze(); paint();
    }
    function draw() {
      clear(svg);
      mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      var g = mk('g', { stroke: '#dcdcdc', 'stroke-width': 1 }, svg), x, y;
      for (x = 0; x <= VW; x += U) mk('line', { x1: x, y1: 0, x2: x, y2: VH, stroke: x % (5 * U) ? '#dcdcdc' : '#c4c4c4' }, g);
      for (y = 0; y <= VH; y += U) mk('line', { x1: 0, y1: y, x2: VW, y2: y, stroke: y % (5 * U) ? '#dcdcdc' : '#c4c4c4' }, g);
      pieces.forEach(function (pc) {
        var pg = mk('g', null, svg);
        mk('polygon', { points: P(pc.p), fill: pc.c, 'fill-opacity': 0.92, stroke: pc === sel ? '#23262b' : '#1f5f8b', 'stroke-width': pc === sel ? 3 : 1.8, 'stroke-linejoin': 'round', style: mode === 'move' ? 'cursor:grab' : '' }, pg);
        var c = centroid(pc.p);
        txt(pg, c[0], c[1] + 5, fmt(Math.abs(area(pc.p)) / (U * U)), { 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: '#23262b', 'pointer-events': 'none' });
        pc.el = pg;
        pg.addEventListener('pointerdown', function (e) { if (mode !== 'move' || !onTap(e)) return; e.ktPiece = true; grab(e, pc); });
      });
      if (showHint) KO[selC.value].hints.forEach(function (h, i) {
        var a = [h[0][0] * U, h[0][1] * U], b = [h[1][0] * U, h[1][1] * U];
        mk('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#e07a00', 'stroke-width': 3, 'stroke-dasharray': '8 5', 'pointer-events': 'none' }, svg);
        txt(svg, b[0] + 6, b[1] + 16, (KO[selC.value].hints.length > 1 ? (i + 1) + 'ο κόψιμο' : 'κόψε εδώ'), { fill: '#b35c00', 'font-size': 12 });
      });
      ov = mk('g', { 'pointer-events': 'none' }, svg);
      report();
    }
    function overlay() {
      clear(ov);
      if (!cut) return;
      mk('line', { x1: cut.a[0], y1: cut.a[1], x2: cut.b[0], y2: cut.b[1], stroke: '#b3261e', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, ov);
      [cut.a, cut.b].forEach(function (q) { mk('circle', { cx: q[0], cy: q[1], r: 4.5, fill: '#b3261e' }, ov); });
    }
    function snap(q, s) { return [Math.round(q[0] / s) * s, Math.round(q[1] / s) * s]; }
    function snapPiece(pc) {
      var best = null;
      pc.p.forEach(function (v) { var s = snap(v, U), d = [s[0] - v[0], s[1] - v[1]]; if (!best || Math.hypot(d[0], d[1]) < Math.hypot(best[0], best[1])) best = d; });
      pc.p = pc.p.map(function (v) { return [+(v[0] + best[0]).toFixed(3), +(v[1] + best[1]).toFixed(3)]; });
    }
    function grab(e, pc) {
      e.preventDefault();
      pieces.splice(pieces.indexOf(pc), 1); pieces.push(pc); sel = pc;
      drag = { pc: pc, q: svgPt(svg, e), snap: JSON.stringify(pieces), moved: false };
      draw();
      try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ }
    }
    svg.addEventListener('pointerdown', function (e) {
      if (e.ktPiece || !onTap(e)) return;
      if (mode === 'cut') {
        e.preventDefault(); var a = snap(svgPt(svg, e), U / 2); cut = { a: a, b: a }; overlay();
        try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ }
      } else if (sel) { sel = null; draw(); }
    });
    svg.addEventListener('pointermove', function (e) {
      if (drag) {
        var q = svgPt(svg, e), dx = q[0] - drag.q[0], dy = q[1] - drag.q[1];
        drag.tx = (drag.tx || 0) + dx; drag.ty = (drag.ty || 0) + dy; drag.q = q; drag.moved = true;
        drag.pc.el.setAttribute('transform', 'translate(' + drag.tx + ',' + drag.ty + ')');
      } else if (cut) { cut.b = snap(svgPt(svg, e), U / 2); overlay(); }
    });
    function up() {
      if (drag) {
        if (drag.moved) {
          hist.push(drag.snap);
          drag.pc.p = drag.pc.p.map(function (v) { return [v[0] + drag.tx, v[1] + drag.ty]; });
          snapPiece(drag.pc);
        }
        drag = null; draw();
      } else if (cut) {
        var c = cut; cut = null;
        if (dist(c.a, c.b) > 8) doCut(c.a, c.b); else overlay();
      }
    }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    function hits(poly, a, b) { for (var i = 1; i < 80; i++) if (inside(lerp(a, b, i / 80), poly)) return true; return false; }
    function tidy(p) {
      var out = [];
      p.forEach(function (q) { q = [+q[0].toFixed(3), +q[1].toFixed(3)]; if (!out.length || dist(out[out.length - 1], q) > 0.01) out.push(q); });
      if (out.length > 1 && dist(out[0], out[out.length - 1]) < 0.01) out.pop();
      return out;
    }
    function doCut(a, b) {
      var before = JSON.stringify(pieces), out = [], n = 0;
      pieces.forEach(function (pc) {
        if (!hits(pc.p, a, b)) { out.push(pc); return; }
        var L = tidy(clipHalf(pc.p, a, b, 1)), R = tidy(clipHalf(pc.p, a, b, -1));
        if (L.length < 3 || R.length < 3 || Math.abs(area(L)) < 4 || Math.abs(area(R)) < 4) { out.push(pc); return; }
        n++; out.push({ p: L, c: pc.c }, { p: R, c: KCOL[colorIx++ % KCOL.length] });
      });
      if (!n) { draw(); say(inf, 'Η γραμμή κοπής πρέπει να περάσει μέσα από ένα κομμάτι, από τη μία άκρη του ώς την άλλη.', 'warn'); return; }
      hist.push(before); pieces = out; sel = null; mode = 'move'; paint();
    }
    function turn(r) {
      if (!sel) { say(inf, 'Πάτησε πρώτα ένα κομμάτι (στη «Μετακίνηση») για να το επιλέξεις.', 'warn'); return; }
      hist.push(JSON.stringify(pieces));
      var c = centroid(sel.p);
      sel.p = r ? sel.p.map(function (v) { return [c[0] - (v[1] - c[1]), c[1] + (v[0] - c[0])]; })
                : sel.p.map(function (v) { return [2 * c[0] - v[0], v[1]]; }).reverse();
      var ix = pieces.indexOf(sel); snapPiece(sel); sel = pieces[ix]; draw();
    }
    function analyze() {
      var segs = [], per = 0, i, j;
      pieces.forEach(function (pc, pi) {
        var n = pc.p.length;
        for (i = 0; i < n; i++) {
          var A = pc.p[i], B = pc.p[(i + 1) % n], L = dist(A, B); if (L < 1e-6) continue;
          var ivs = [];
          pieces.forEach(function (oc, oj) {
            if (oj === pi) return;
            for (j = 0; j < oc.p.length; j++) {
              var R = oc.p[j], S = oc.p[(j + 1) % oc.p.length];
              if (Math.abs(cross(A, B, R)) / L < 0.6 && Math.abs(cross(A, B, S)) / L < 0.6) {
                var tr = ((R[0] - A[0]) * (B[0] - A[0]) + (R[1] - A[1]) * (B[1] - A[1])) / (L * L);
                var ts = ((S[0] - A[0]) * (B[0] - A[0]) + (S[1] - A[1]) * (B[1] - A[1])) / (L * L);
                var lo = Math.max(0, Math.min(tr, ts)), hi = Math.min(1, Math.max(tr, ts));
                if (hi - lo > 1e-6) ivs.push([lo, hi]);
              }
            }
          });
          ivs.sort(function (a, b) { return a[0] - b[0]; });
          var t = 0;
          ivs.forEach(function (iv) { if (iv[0] > t + 1e-6) segs.push([lerp(A, B, t), lerp(A, B, iv[0])]); t = Math.max(t, iv[1]); });
          if (t < 1 - 1e-6) segs.push([lerp(A, B, t), B]);
        }
      });
      segs.forEach(function (s) { per += dist(s[0], s[1]); });
      var tot = 0; pieces.forEach(function (pc) { tot += Math.abs(area(pc.p)); });
      // επικαλύψεις (δειγματοληψία)
      var bx = [1e9, 1e9, -1e9, -1e9], over = 0;
      pieces.forEach(function (pc) { pc.p.forEach(function (v) { bx[0] = Math.min(bx[0], v[0]); bx[1] = Math.min(bx[1], v[1]); bx[2] = Math.max(bx[2], v[0]); bx[3] = Math.max(bx[3], v[1]); }); });
      if (pieces.length > 1) for (var x = bx[0] + 2.5; x < bx[2]; x += 5) for (var y = bx[1] + 2.5; y < bx[3]; y += 5) {
        var c = 0; for (i = 0; i < pieces.length && c < 2; i++) if (inside([x, y], pieces[i].p)) c++;
        if (c > 1) over++;
      }
      // βρόχοι του περιγράμματος
      function key(q) { return Math.round(q[0] * 2) + ':' + Math.round(q[1] * 2); }
      var used = segs.map(function () { return false; }), loops = [], ok = true;
      for (i = 0; i < segs.length; i++) {
        if (used[i]) continue;
        used[i] = true; var loop = [segs[i][0]], startK = key(segs[i][0]), cur = segs[i][1], guard = 0;
        while (key(cur) !== startK && guard++ < 500) {
          loop.push(cur); var k = key(cur), found = -1;
          for (j = 0; j < segs.length; j++) if (!used[j] && (key(segs[j][0]) === k || key(segs[j][1]) === k)) { found = j; break; }
          if (found < 0) { ok = false; break; }
          used[found] = true; cur = key(segs[found][0]) === k ? segs[found][1] : segs[found][0];
        }
        loops.push(loop);
      }
      var shape = null;
      if (ok && loops.length === 1) {
        var v = loops[0], changed = true;
        while (changed && v.length > 2) {
          changed = false;
          for (i = 0; i < v.length; i++) {
            var a = v[(i + v.length - 1) % v.length], b = v[i], c2 = v[(i + 1) % v.length];
            var la = dist(a, b), lc = dist(b, c2);
            if (la < 0.3 || lc < 0.3 || Math.abs(cross(a, b, c2)) / (la * lc) < 2e-3 && ((b[0] - a[0]) * (c2[0] - b[0]) + (b[1] - a[1]) * (c2[1] - b[1])) > 0) { v.splice(i, 1); changed = true; break; }
          }
        }
        shape = classify(v);
      }
      return { per: per / U, area: tot / (U * U), over: over, loops: loops.length, shape: shape };
    }
    function report() {
      var r = analyze(), c = KO[selC.value];
      if (r.over > 2) { say(inf, 'Κάποια κομμάτια πέφτουν το ένα πάνω στο άλλο. Με αληθινό χαρτί δεν θα μετρούσαμε σωστά το εμβαδόν: τράβηξέ τα λίγο.', 'warn'); return; }
      var name = r.shape ? (KNAME[r.shape] || 'πολύγωνο με ' + r.shape.slice(4) + ' κορυφές') : null;
      var t = 'Κομμάτια: ' + pieces.length + ' · εμβαδόν όλων μαζί: ' + fmt(r.area) + ' τετραγωνάκια (στην αρχή: ' + fmt(start0.area) + ')';
      if (r.loops > 1 || !r.shape) { say(inf, t + ' · τα κομμάτια δεν είναι όλα ενωμένα σε ένα σχήμα.'); return; }
      t += ' · σχήμα: ' + name + ' · περίμετρος ≈ ' + fmt(r.per) + ' (στην αρχή: ' + fmt(start0.per) + ')';
      if (pieces.length > 1 && c.goal && c.goal.indexOf(r.shape) >= 0) {
        say(inf, 'Τα κατάφερες! Έφτιαξες ' + name + ' με εμβαδόν ' + fmt(r.area) + ' τετραγωνάκια, όσο ακριβώς και το αρχικό σχήμα. Η περίμετρος όμως ' +
          (Math.abs(r.per - start0.per) < 0.05 ? 'έμεινε ίδια (' + fmt(r.per) + ').' : 'άλλαξε: από ' + fmt(start0.per) + ' έγινε ' + fmt(r.per) + '.'), 'ok');
      } else say(inf, t);
    }
    selC.addEventListener('change', reset);
    reset();
  }

  /* =====================================================================
     3. ΔΙΠΛΩΝΩ, ΚΟΒΩ, ΞΕΔΙΠΛΩΝΩ
     ===================================================================== */
  function ap(M, v) { return [M[0] * v[0] + M[2] * v[1] + M[4], M[1] * v[0] + M[3] * v[1] + M[5]]; }
  function mul(A, B) { return [A[0] * B[0] + A[2] * B[1], A[1] * B[0] + A[3] * B[1], A[0] * B[2] + A[2] * B[3], A[1] * B[2] + A[3] * B[3], A[0] * B[4] + A[2] * B[5] + A[4], A[1] * B[4] + A[3] * B[5] + A[5]]; }
  function inv(M) { var d = M[0] * M[3] - M[1] * M[2], a = M[3] / d, b = -M[1] / d, c = -M[2] / d, e = M[0] / d; return [a, b, c, e, -(a * M[4] + c * M[5]), -(b * M[4] + e * M[5])]; }
  /* «συμπίεση» κάθετα στην ευθεία pq με συντελεστή s (s = −1: ανάκλαση) */
  function squash(p, q, s) {
    var L = dist(p, q), nx = -(q[1] - p[1]) / L, ny = (q[0] - p[0]) / L, k = s - 1;
    var a = 1 + k * nx * nx, b = k * nx * ny, c = b, d = 1 + k * ny * ny;
    return [a, b, c, d, p[0] - (a * p[0] + c * p[1]), p[1] - (b * p[0] + d * p[1])];
  }
  function rectP(x, y, w, h) { return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; }
  function ngon(cx, cy, r, n, deg) { var o = []; for (var i = 0; i < n; i++) { var a = (deg + 360 * i / n) * Math.PI / 180; o.push([+(cx + r * Math.cos(a)).toFixed(3), +(cy + r * Math.sin(a)).toFixed(3)]); } return o; }
  function lineInRect(p, q, x0, y0, x1, y1) {
    var d = [q[0] - p[0], q[1] - p[1]], ts = [];
    if (Math.abs(d[0]) > 1e-9) [x0, x1].forEach(function (x) { var t = (x - p[0]) / d[0], y = p[1] + t * d[1]; if (y >= y0 - 1e-6 && y <= y1 + 1e-6) ts.push(t); });
    if (Math.abs(d[1]) > 1e-9) [y0, y1].forEach(function (y) { var t = (y - p[1]) / d[1], x = p[0] + t * d[0]; if (x >= x0 - 1e-6 && x <= x1 + 1e-6) ts.push(t); });
    if (ts.length < 2) return null;
    var lo = Math.min.apply(null, ts), hi = Math.max.apply(null, ts);
    return [lerp(p, q, lo), lerp(p, q, hi)];
  }

  function FoldApp(root) {
    var VW = 900, VH = 440, W2 = 450, id = 'kt' + (++UID), FRONT = '#8fbfe0', BACK = '#fdf6e3';
    var PAPERS = {
      sq: { t: 'Τετράγωνο', p: rectP(75, 70, 300, 300) },
      a4: { t: 'Ορθογώνιο (σαν Α4)', p: rectP(125, 80, 200, 280) },
      hex: { t: 'Κανονικό εξάγωνο', p: ngon(225, 220, 150, 6, -90) },
      circ: { t: 'Κύκλος', p: ngon(225, 220, 150, 72, 0) }
    };
    var b1 = bar(root), lab = el('label', null, 'Χαρτί: ', b1), selP = el('select', null, null, lab);
    Object.keys(PAPERS).forEach(function (k) { el('option', null, PAPERS[k].t, selP).value = k; });
    sep(b1);
    var bF = btn(b1, '↷ Δίπλωσε', 'Σύρε μια γραμμή πάνω στο χαρτί: εκεί θα γίνει η τσάκιση', function () { setMode('fold'); });
    var bC = btn(b1, '✂ Κόψε σχήμα', 'Πάτα σημεία γύρω από το κομμάτι που θα κόψεις', function () { setMode('cut'); });
    var bL = btn(b1, '✂ Ευθεία τομή', 'Σύρε μια γραμμή: κόβεται το μικρότερο μέρος', function () { setMode('line'); });
    var b2 = bar(root);
    btn(b2, '⇄ Άλλη πλευρά', 'Η τελευταία δίπλωση γίνεται από την άλλη πλευρά της τσάκισης', otherSide);
    btn(b2, 'Ξεδίπλωσε ένα', 'Άνοιξε την τελευταία δίπλωση', function () { unfold(false); });
    btn(b2, 'Ξεδίπλωσε όλα', null, function () { unfold(true); });
    btn(b2, 'Αναίρεση ↶', null, undo);
    btn(b2, 'Νέο χαρτί', null, function () { reset(); });
    var chkL = el('label', 'kt-chk', null, b2), chk = el('input', null, null, chkL); chk.type = 'checkbox'; chk.checked = true;
    chkL.appendChild(document.createTextNode(' Δείξε το ξεδιπλωμένο φύλλο'));
    chk.addEventListener('change', function () { draw(); });
    var svg = board(root, VW, VH, 'Ψηφιακό δίπλωμα χαρτιού: αριστερά το διπλωμένο χαρτί, δεξιά πώς είναι ξεδιπλωμένο');
    var stat = info(root), inf = info(root);
    var b3 = bar(root); el('span', 'kt-small', 'Το ξεδιπλωμένο φύλλο: ', b3);
    exportBar(b3, unfoldedSVG, 'xartokoptiki.png', 'Το ξεδιπλωμένο φύλλο');
    var paper, layers, holes, creases, folds, hist, mode = 'fold', act = null, pts = [], hover = null, anim = null, lastFold = false, ov;

    function setMode(m) { mode = m; pts = []; act = null; [bF, bC, bL].forEach(function (b, i) { b.classList.toggle('on', ['fold', 'cut', 'line'][i] === m); }); hint(); overlay(); }
    function hint() {
      say(inf, mode === 'fold' ? 'Σύρε μια γραμμή πάνω στο χαρτί. Το μικρότερο μέρος θα διπλώσει πάνω στο άλλο (με το «Άλλη πλευρά» γίνεται ανάποδα). Η γραμμή «κουμπώνει» στις γωνίες και στα μέσα των πλευρών.'
        : mode === 'cut' ? 'Πάτα σημεία γύρω από το κομμάτι που θα κόψεις, και κλείσε το σχήμα πατώντας ξανά στο πρώτο σημείο. Μπορείς να βγεις και έξω από το χαρτί.'
        : 'Σύρε μια γραμμή: το μικρότερο μέρος του χαρτιού (σε όλες τις στρώσεις) θα κοπεί και θα πεταχτεί.');
    }
    function reset() {
      paper = PAPERS[selP.value].p.map(function (q) { return q.slice(); });
      layers = [{ poly: paper, M: [1, 0, 0, 1, 0, 0] }]; holes = []; creases = []; folds = []; hist = []; lastFold = false;
      draw(); setMode('fold');
    }
    function snapshot() { return JSON.stringify({ layers: layers, holes: holes, creases: creases, folds: folds }); }
    function pushHist() { hist.push(snapshot()); if (hist.length > 40) hist.shift(); }
    function undo() {
      if (anim) return;
      if (!hist.length) { say(inf, 'Δεν υπάρχει κάτι να αναιρέσεις.', 'warn'); return; }
      var s = JSON.parse(hist.pop()); layers = s.layers; holes = s.holes; creases = s.creases; folds = s.folds; lastFold = false; draw();
    }
    function draw() {
      clear(svg);
      var defs = mk('defs', null, svg);
      var m = mk('mask', { id: id + 'm', maskUnits: 'userSpaceOnUse', x: -3000, y: -3000, width: 7000, height: 7000 }, defs);
      mk('rect', { x: -3000, y: -3000, width: 7000, height: 7000, fill: '#fff' }, m);
      holes.forEach(function (h) { mk('polygon', { points: P(h), fill: '#000' }, m); });
      var lc = mk('clipPath', { id: id + 'L' }, defs); mk('rect', { x: 0, y: 0, width: W2, height: VH }, lc);
      var pc = mk('clipPath', { id: id + 'p' }, defs); mk('polygon', { points: P(paper) }, pc);
      mk('rect', { x: 0, y: 0, width: W2, height: VH, fill: '#ffffff' }, svg);
      mk('rect', { x: W2, y: 0, width: VW - W2, height: VH, fill: '#faf7f0' }, svg);
      var dots = mk('g', { fill: '#b5b5b5' }, svg);
      for (var x = 10; x < W2; x += 20) for (var y = 10; y < VH; y += 20) mk('circle', { cx: x, cy: y, r: 1 }, dots);
      mk('line', { x1: W2, y1: 0, x2: W2, y2: VH, stroke: '#c8c8c8' }, svg);
      txt(svg, 12, 22, 'Το χαρτί σου', { 'font-weight': 600, fill: '#23262b' });
      txt(svg, W2 + 12, 22, 'Ξεδιπλωμένο: έτσι θα είναι αν το ανοίξεις', { 'font-weight': 600, fill: '#23262b' });
      var Lg = mk('g', { 'clip-path': 'url(#' + id + 'L)' }, svg);
      (anim ? anim.layers : layers).forEach(function (ly, i) {
        var M = ly.M, det = M[0] * M[3] - M[1] * M[2];
        var cp = mk('clipPath', { id: id + 'c' + i }, defs); mk('polygon', { points: P(ly.poly) }, cp);
        var g = mk('g', { transform: 'matrix(' + M.map(function (v) { return +v.toFixed(5); }).join(' ') + ')' }, Lg);
        mk('polygon', { points: P(ly.poly), fill: det > 0 ? FRONT : BACK, stroke: '#3f5466', 'stroke-width': 1.3, 'stroke-linejoin': 'round', mask: 'url(#' + id + 'm)' }, g);
        if (creases.length) {
          var cg = mk('g', { 'clip-path': 'url(#' + id + 'c' + i + ')', mask: 'url(#' + id + 'm)' }, g);
          creases.forEach(function (c) { mk('line', { x1: c[0][0], y1: c[0][1], x2: c[1][0], y2: c[1][1], stroke: det > 0 ? '#3d6f91' : '#b9a98a', 'stroke-width': 1.1, 'stroke-dasharray': '6 4' }, cg); });
        }
      });
      var R = mk('g', { transform: 'translate(' + W2 + ',0)' }, svg);
      if (chk.checked) {
        mk('polygon', { points: P(paper), fill: 'none', stroke: '#c8c8c8', 'stroke-dasharray': '4 4' }, R);
        mk('polygon', { points: P(paper), fill: FRONT, stroke: '#3f5466', 'stroke-width': 1.3, mask: 'url(#' + id + 'm)' }, R);
        var cg2 = mk('g', { 'clip-path': 'url(#' + id + 'p)', mask: 'url(#' + id + 'm)' }, R);
        creases.forEach(function (c) { mk('line', { x1: c[0][0], y1: c[0][1], x2: c[1][0], y2: c[1][1], stroke: '#3d6f91', 'stroke-width': 1.1, 'stroke-dasharray': '6 4' }, cg2); });
      } else {
        txt(R, 225, 205, 'Μάντεψε: πώς θα είναι το φύλλο', { 'text-anchor': 'middle', 'font-size': 16, fill: '#8a6524' });
        txt(R, 225, 230, 'όταν το ξεδιπλώσεις;', { 'text-anchor': 'middle', 'font-size': 16, fill: '#8a6524' });
      }
      ov = mk('g', { 'pointer-events': 'none', 'data-noexp': '1' }, svg);
      overlay();
      var nf = folds.length;
      say(stat, 'Διπλώσεις: ' + nf + ' · στρώσεις χαρτιού: ' + layers.length + ' · κομμάτια που κόπηκαν: ' + holes.length + (creases.length ? ' · τσακίσεις: ' + creases.length : ''));
    }
    function curPolys() { return layers.map(function (ly) { return ly.poly.map(function (v) { return ap(ly.M, v); }); }); }
    function snap(q) {
      var best = null, bd = 13;
      curPolys().forEach(function (p) {
        p.forEach(function (v, i) {
          var w = p[(i + 1) % p.length], mid = lerp(v, w, 0.5);
          [v, mid].forEach(function (c) { var d = dist(c, q); if (d < bd) { bd = d; best = c; } });
        });
      });
      return best ? best.slice() : [Math.round(q[0] / 10) * 10, Math.round(q[1] / 10) * 10];
    }
    function sides(p, q) {
      var aA = 0, aB = 0, A = [], B = [];
      curPolys().forEach(function (cur) {
        var a = clipHalf(cur, p, q, 1), b = clipHalf(cur, p, q, -1), ar = a.length > 2 ? Math.abs(area(a)) : 0, br = b.length > 2 ? Math.abs(area(b)) : 0;
        aA += ar; aB += br; A.push(ar > 1 ? a : null); B.push(br > 1 ? b : null);
      });
      return { aA: aA, aB: aB, A: A, B: B };
    }
    function overlay() {
      if (!ov) return; clear(ov);
      if ((mode === 'fold' || mode === 'line') && act && dist(act.a, act.b) > 4) {
        var s = sides(act.a, act.b), flipB = mode === 'line' ? s.aB <= s.aA : (s.aB <= s.aA);
        (flipB ? s.B : s.A).forEach(function (p) { if (p) mk('polygon', { points: P(p), fill: mode === 'line' ? '#b3261e' : '#e07a5f', 'fill-opacity': mode === 'line' ? 0.35 : 0.3 }, ov); });
        var seg = lineInRect(act.a, act.b, 0, 0, W2, VH);
        if (seg) mk('line', { x1: seg[0][0], y1: seg[0][1], x2: seg[1][0], y2: seg[1][1], stroke: mode === 'line' ? '#b3261e' : '#8a6524', 'stroke-width': 2, 'stroke-dasharray': '8 5' }, ov);
        [act.a, act.b].forEach(function (q) { mk('circle', { cx: q[0], cy: q[1], r: 4.5, fill: '#8a6524' }, ov); });
      }
      if (mode === 'cut' && pts.length) {
        var all = hover ? pts.concat([hover]) : pts;
        mk('polyline', { points: P(all), fill: 'rgba(179,38,30,.12)', stroke: '#b3261e', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, ov);
        pts.forEach(function (q, i) { mk('circle', { cx: q[0], cy: q[1], r: i ? 3.5 : 6, fill: i ? '#b3261e' : '#fff', stroke: '#b3261e', 'stroke-width': 2 }, ov); });
      }
    }
    svg.addEventListener('pointerdown', function (e) {
      if (anim || !onTap(e)) return;
      var q = svgPt(svg, e); if (q[0] > W2) return;
      e.preventDefault();
      if (mode === 'cut') {
        var s = snap(q);
        if (pts.length >= 3 && dist(s, pts[0]) < 12) { var poly = pts; pts = []; hover = null; doCut(poly); return; }
        pts.push(s); overlay(); return;
      }
      var a = snap(q); act = { a: a, b: a };
      try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ }
      overlay();
    });
    svg.addEventListener('pointermove', function (e) {
      var q = svgPt(svg, e);
      if (act) { act.b = snap(q); overlay(); }
      else if (mode === 'cut' && pts.length) { hover = q[0] <= W2 ? snap(q) : null; overlay(); }
    });
    function up() {
      if (!act) return;
      var a = act; act = null;
      if (dist(a.a, a.b) < 6) { overlay(); return; }
      if (mode === 'fold') doFold(a.a, a.b, null); else lineCut(a.a, a.b);
    }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    svg.addEventListener('dblclick', function () { if (mode === 'cut' && pts.length >= 3) { var p = pts; pts = []; hover = null; doCut(p); } });
    svg.addEventListener('keydown', function (e) { if (e.key === 'Escape') { pts = []; act = null; overlay(); } });

    function doFold(p, q, force) {
      var s = sides(p, q);
      if (s.aA < 1 || s.aB < 1) { overlay(); say(inf, 'Η γραμμή δίπλωσης πρέπει να περνάει μέσα από το χαρτί, ώστε ένα μέρος του να διπλώσει πάνω στο άλλο.', 'warn'); return; }
      var flipB = force != null ? force : s.aB <= s.aA;
      pushHist();
      var R = squash(p, q, -1), stay = [], flip = [], before = JSON.parse(JSON.stringify(layers));
      layers.forEach(function (ly, i) {
        var Mi = inv(ly.M), sa = flipB ? s.A[i] : s.B[i], fa = flipB ? s.B[i] : s.A[i];
        if (sa) stay.push({ poly: sa.map(function (v) { return ap(Mi, v); }), M: ly.M.slice() });
        if (fa) flip.push({ poly: fa.map(function (v) { return ap(Mi, v); }), M: mul(R, ly.M), M0: ly.M.slice() });
        if (sa && fa) {
          var L = dist(p, q), on = sa.filter(function (v) { return Math.abs(cross(p, q, v)) / L < 0.05; });
          if (on.length >= 2) {
            var b1v = on[0], b2v = on[1], bd = 0;
            on.forEach(function (u) { on.forEach(function (w) { var d = dist(u, w); if (d > bd) { bd = d; b1v = u; b2v = w; } }); });
            if (bd > 0.5) creases.push([ap(Mi, b1v), ap(Mi, b2v)]);
          }
        }
      });
      flip.reverse();
      folds.push({ before: before, line: [p, q], nflip: flip.length, side: flipB });
      lastFold = true;
      var flip0 = flip.map(function (ly) { return { poly: ly.poly, M: ly.M0 }; });
      flip.forEach(function (ly) { delete ly.M0; });
      run(stay, flip0, function (t) { return squash(p, q, Math.cos(Math.PI * t)); }, function () { layers = stay.concat(flip); draw(); });
      say(inf, 'Δίπλωσες το χαρτί. Τώρα έχει ' + (stay.length + flip.length) + ' στρώσεις. Δίπλωσε ξανά ή κόψε κάτι με το ψαλίδι.', '');
    }
    /* κίνηση: τα στρώματα flip πηγαίνουν από τη θέση «πριν» στη θέση «μετά» */
    function run(stay, flip, S, done) {
      var t0 = null, dur = 450;
      function frame(ts) {
        if (t0 == null) t0 = ts;
        var t = Math.min(1, (ts - t0) / dur);
        anim = { layers: stay.concat(flip.map(function (ly) { return { poly: ly.poly, M: mul(S(t), ly.M) }; })) };
        draw();
        if (t < 1) requestAnimationFrame(frame); else { anim = null; done(); }
      }
      requestAnimationFrame(frame);
    }
    function unfold(all) {
      if (anim) return;
      if (!folds.length) { say(inf, 'Το χαρτί είναι ήδη ξεδιπλωμένο.', 'warn'); return; }
      pushHist(); lastFold = false;
      (function step() {
        var f = folds.pop(), n = f.nflip, stay = layers.slice(0, layers.length - n), flip = layers.slice(layers.length - n);
        run(stay, flip, function (t) { return squash(f.line[0], f.line[1], Math.cos(Math.PI * t)); }, function () {
          layers = f.before; draw();
          if (all && folds.length) step();
          else say(inf, folds.length ? 'Άνοιξες μία δίπλωση.' : (holes.length ? 'Το χαρτί άνοιξε! Βλέπεις πώς επαναλαμβάνονται τα κοψίματα γύρω από τις τσακίσεις;' : 'Το χαρτί άνοιξε. Οι τσακίσεις φαίνονται με διακεκομμένες γραμμές.'), folds.length ? '' : 'ok');
        });
      })();
    }
    function otherSide() {
      if (anim) return;
      if (!lastFold || !folds.length) { say(inf, 'Αυτό λειτουργεί αμέσως μετά από μια δίπλωση.', 'warn'); return; }
      var f = folds[folds.length - 1]; undo(); doFold(f.line[0], f.line[1], !f.side);
    }
    function doCut(poly) {
      pushHist();
      var n = 0;
      layers.forEach(function (ly) {
        var Mi = inv(ly.M), h = clipConvex(poly.map(function (v) { return ap(Mi, v); }), ly.poly);
        if (h.length >= 3 && Math.abs(area(h)) > 2) { holes.push(h); n++; }
      });
      if (!n) { hist.pop(); overlay(); say(inf, 'Το σχήμα που έκοψες δεν ακουμπάει το χαρτί.', 'warn'); return; }
      lastFold = false; draw();
      say(inf, 'Έκοψες ' + n + (n === 1 ? ' στρώση' : ' στρώσεις') + ' χαρτί με ένα ψαλίδισμα.' + (folds.length ? ' Πόσα κομμάτια θα λείπουν όταν το ξεδιπλώσεις, και πού; Μάντεψε πριν το ανοίξεις!' : ''), '');
    }
    function lineCut(p, q) {
      var s = sides(p, q);
      if (s.aA < 1 || s.aB < 1) { overlay(); say(inf, 'Η γραμμή πρέπει να περνάει μέσα από το χαρτί.', 'warn'); return; }
      var L = dist(p, q), d = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [-d[1], d[0]], k = s.aB <= s.aA ? -1 : 1, F = 3000;
      var A = [p[0] - d[0] * F, p[1] - d[1] * F], B = [q[0] + d[0] * F, q[1] + d[1] * F];
      doCut([A, B, [B[0] + k * n[0] * F, B[1] + k * n[1] * F], [A[0] + k * n[0] * F, A[1] + k * n[1] * F]]);
    }
    function unfoldedSVG() {
      var xs = paper.map(function (q) { return q[0]; }), ys = paper.map(function (q) { return q[1]; });
      var x0 = Math.min.apply(null, xs) - 15, y0 = Math.min.apply(null, ys) - 15, w = Math.max.apply(null, xs) + 15 - x0, h = Math.max.apply(null, ys) + 15 - y0;
      var s = '<svg xmlns="' + NS + '" viewBox="' + [x0, y0, w, h].join(' ') + '" width="' + Math.round(w * 2) + '" height="' + Math.round(h * 2) + '"><defs><mask id="m" maskUnits="userSpaceOnUse" x="-3000" y="-3000" width="7000" height="7000"><rect x="-3000" y="-3000" width="7000" height="7000" fill="#fff"/>' +
        holes.map(function (hh) { return '<polygon points="' + P(hh) + '" fill="#000"/>'; }).join('') + '</mask><clipPath id="c"><polygon points="' + P(paper) + '"/></clipPath></defs>' +
        '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" fill="#fff"/>' +
        '<polygon points="' + P(paper) + '" fill="none" stroke="#bbb" stroke-dasharray="3 3" stroke-width=".6"/>' +
        '<polygon points="' + P(paper) + '" fill="' + FRONT + '" stroke="#3f5466" stroke-width="1" mask="url(#m)"/>' +
        '<g clip-path="url(#c)" mask="url(#m)">' + creases.map(function (c) { return '<line x1="' + c[0][0] + '" y1="' + c[0][1] + '" x2="' + c[1][0] + '" y2="' + c[1][1] + '" stroke="#3d6f91" stroke-width=".8" stroke-dasharray="5 3"/>'; }).join('') + '</g></svg>';
      return s;
    }
    selP.addEventListener('change', reset);
    reset();
  }

  /* =====================================================================
     4. ΕΡΓΑΣΤΗΡΙΟ ΠΛΑΚΟΣΤΡΩΣΗΣ
     ===================================================================== */
  var RCOL = { 3: '#f2cc8f', 4: '#9cc5e3', 5: '#e5989b', 6: '#b5d6a7', 8: '#c9b8e8', 12: '#f4b183' };
  var RNAME = { 3: 'ισόπλευρο τρίγωνο', 4: 'τετράγωνο', 5: 'κανονικό πεντάγωνο', 6: 'κανονικό εξάγωνο', 8: 'κανονικό οκτάγωνο', 12: 'κανονικό δωδεκάγωνο' };
  var VCOL = ['#d1495b', '#2e86ab', '#3c9d5d', '#8e5bb5'];

  function TileApp(root) {
    var VW = 900, VH = 480, S = 46, ES = 80, EO = [420, 200], KEY = 'escher:' + (root.getAttribute('data-id') || 'x');
    var b1 = bar(root), lab = el('label', null, 'Πλακόστρωση: ', b1), selM = el('select', null, null, lab);
    [['reg', 'Κανονικά πολύγωνα, ένα-ένα'], ['tri', 'Οποιοδήποτε τρίγωνο'], ['quad', 'Οποιοδήποτε τετράπλευρο'], ['esc', 'Πλακάκι Escher']].forEach(function (o) { el('option', null, o[1], selM).value = o[0]; });
    var gReg = el('span', 'kt-group', null, b1), nb = {};
    [[3, '▲ 3'], [4, '■ 4'], [5, '⬟ 5'], [6, '⬢ 6'], [8, '⯃ 8'], [12, '✺ 12']].forEach(function (o) {
      nb[o[0]] = btn(gReg, o[1], RNAME[o[0]], function () { reg.n = o[0]; if (!reg.tiles.length) regStart(); paintN(); draw(); });
    });
    var gEsc = el('span', 'kt-group', null, b1);
    btn(gEsc, 'Παράδειγμα', 'Ένα έτοιμο πλακάκι', function () { es = { L: [[16, 18], [-12, 44], [10, 64]], T: [[22, -14], [44, 10], [62, -10]] }; store(KEY, es); draw(); });
    btn(gEsc, 'Πάλι τετράγωνο', null, function () { es = { L: [], T: [] }; store(KEY, es); draw(); });
    var b2 = bar(root), gReg2 = el('span', 'kt-group', null, b2);
    var bErase = btn(gReg2, '⌫ Γόμα', 'Πάτα ένα πλακάκι για να το σβήσεις', function () { reg.erase = !reg.erase; bErase.classList.toggle('on', reg.erase); draw(); });
    btn(gReg2, 'Αναίρεση ↶', null, function () { if (reg.hist.length) { reg.tiles = JSON.parse(reg.hist.pop()); draw(); } });
    btn(gReg2, 'Από την αρχή', null, function () { reg.hist.push(JSON.stringify(reg.tiles)); regStart(); draw(); });
    var gEx = el('span', 'kt-group', null, b2); exportBar(gEx, function () { return svg; }, 'plakostrosi.png', 'Η πλακόστρωσή μου');
    var svg = board(root, VW, VH, 'Εργαστήριο πλακόστρωσης');
    var inf = info(root);
    var reg = { n: 4, tiles: [], erase: false, hist: [] };
    var tq = { tri: [[405, 265], [500, 265], [430, 180]], quad: [[395, 275], [505, 280], [485, 205], [410, 180]] };
    var es = load(KEY) || { L: [], T: [] };
    var drag = null, ghost;

    function paintN() { Object.keys(nb).forEach(function (k) { nb[k].classList.toggle('on', +k === reg.n); }); }
    function mode() { return selM.value; }
    function regPoly(n, A, B) {
      var pts = [A, B], ang = Math.atan2(B[1] - A[1], B[0] - A[0]), ext = 2 * Math.PI / n, cur = B, s = dist(A, B);
      for (var i = 2; i < n; i++) { ang += ext; cur = [cur[0] + s * Math.cos(ang), cur[1] + s * Math.sin(ang)]; pts.push(cur); }
      return pts;
    }
    function regStart() {
      var p = regPoly(reg.n, [0, 0], [S, 0]), c = centroid(p);
      reg.tiles = [{ n: reg.n, p: p.map(function (q) { return [q[0] - c[0] + 450, q[1] - c[1] + 240]; }) }];
    }
    function fits(p) {
      var c = centroid(p); if (c[0] < -30 || c[0] > VW + 30 || c[1] < -30 || c[1] > VH + 30) return false;
      var sh = p.map(function (q) { return [c[0] + (q[0] - c[0]) * 0.96, c[1] + (q[1] - c[1]) * 0.96]; });
      for (var i = 0; i < reg.tiles.length; i++) if (overlapConvex(sh, reg.tiles[i].p)) return false;
      return true;
    }
    function grid(step, col) {
      var g = mk('g', { stroke: col, 'stroke-width': 1 }, svg);
      for (var x = 0; x <= VW; x += step) mk('line', { x1: x, y1: 0, x2: x, y2: VH }, g);
      for (var y = 0; y <= VH; y += step) mk('line', { x1: 0, y1: y, x2: VW, y2: y }, g);
    }
    function draw() {
      var m = mode();
      gReg.style.display = gReg2.style.display = m === 'reg' ? '' : 'none';
      gEsc.style.display = m === 'esc' ? '' : 'none';
      clear(svg);
      mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      if (m === 'reg') drawReg(); else if (m === 'esc') drawEsc(); else drawTQ(m);
    }

    /* --- κανονικά πολύγωνα --- */
    function drawReg() {
      var tg = mk('g', null, svg);
      reg.tiles.forEach(function (t, ti) {
        var e = mk('polygon', { points: P(t.p), fill: RCOL[t.n], stroke: '#4a4a4a', 'stroke-width': 1.4, 'stroke-linejoin': 'round', style: reg.erase ? 'cursor:not-allowed' : '' }, tg);
        if (reg.erase) e.addEventListener('pointerdown', function (ev) { ev.preventDefault(); reg.hist.push(JSON.stringify(reg.tiles)); reg.tiles.splice(ti, 1); draw(); });
      });
      // κορυφές
      var V = [];
      reg.tiles.forEach(function (t) { var a = 180 * (t.n - 2) / t.n; t.p.forEach(function (q) { var f = null; for (var i = 0; i < V.length; i++) if (dist(V[i].q, q) < 0.8) { f = V[i]; break; } if (!f) { f = { q: q, a: [] }; V.push(f); } f.a.push(a); }); });
      var full = 0, bad = 0, dg = mk('g', null, svg);
      V.forEach(function (v) {
        var sum = v.a.reduce(function (s, x) { return s + x; }, 0), gap = 360 - sum, col = null;
        if (Math.abs(gap) < 0.5) { full++; col = '#2e7d32'; }
        else if (gap > 0.5 && gap < 59.5 || gap < -0.5) { bad++; col = '#b3261e'; }
        if (!col) return;
        var c = mk('circle', { cx: v.q[0], cy: v.q[1], r: 5, fill: col, stroke: '#fff', 'stroke-width': 1.5 }, dg);
        mk('title', null, c).textContent = v.a.map(function (x) { return fmt(x); }).join('° + ') + '° = ' + fmt(sum) + '°' + (col === '#b3261e' ? ' (περισσεύει κενό ' + fmt(gap) + '° που δεν γεμίζει με κανένα κανονικό πολύγωνο)' : '');
      });
      ghost = mk('g', { 'pointer-events': 'none', 'data-noexp': '1' }, svg);
      if (!reg.erase) {
        var hg = mk('g', { 'data-noexp': '1' }, svg);
        reg.tiles.forEach(function (t) {
          for (var i = 0; i < t.p.length; i++) (function (A, B) {
            var ln = mk('line', { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: 'rgba(0,0,0,0)', 'stroke-width': 14, style: 'cursor:copy' }, hg);
            ln.addEventListener('pointerenter', function () { showGhost(B, A); });
            ln.addEventListener('pointerleave', function () { clear(ghost); });
            ln.addEventListener('click', function () { addOn(B, A); });
          })(t.p[i], t.p[(i + 1) % t.p.length]);
        });
      }
      say(inf, 'Πλακάκια: ' + reg.tiles.length + ' · γεμάτες κορυφές (360°): ' + full + ' (πράσινες) · κορυφές με κενό που δεν γεμίζει: ' + bad + ' (κόκκινες). Πέρνα το ποντίκι πάνω από μια τελεία για να δεις τις γωνίες της.', bad ? 'warn' : '');
    }
    function showGhost(A, B) {
      clear(ghost); var p = regPoly(reg.n, A, B), ok = fits(p);
      mk('polygon', { points: P(p), fill: ok ? RCOL[reg.n] : '#b3261e', 'fill-opacity': ok ? 0.55 : 0.25, stroke: ok ? '#4a4a4a' : '#b3261e', 'stroke-dasharray': '5 4', 'stroke-width': 1.5 }, ghost);
    }
    function addOn(A, B) {
      var p = regPoly(reg.n, A, B);
      if (!fits(p)) { say(inf, 'Δεν χωράει: το ' + RNAME[reg.n] + ' θα έπεφτε πάνω σε άλλο πλακάκι (ή βγαίνει έξω από τον πίνακα).', 'warn'); return; }
      reg.hist.push(JSON.stringify(reg.tiles)); reg.tiles.push({ n: reg.n, p: p }); draw();
    }

    /* --- τυχαίο τρίγωνο / τετράπλευρο --- */
    function angles(p) {
      var s = area(p) > 0 ? 1 : -1;
      return p.map(function (v, i) {
        var a = p[(i + p.length - 1) % p.length], b = p[(i + 1) % p.length];
        var u = [a[0] - v[0], a[1] - v[1]], w = [b[0] - v[0], b[1] - v[1]];
        var ang = Math.atan2(Math.abs(u[0] * w[1] - u[1] * w[0]), u[0] * w[0] + u[1] * w[1]) * 180 / Math.PI;
        return cross(a, v, b) * s < 0 ? 360 - ang : ang;
      });
    }
    function selfX(p) {
      function sx(a, b, c, d) { return cross(a, b, c) * cross(a, b, d) < 0 && cross(c, d, a) * cross(c, d, b) < 0; }
      return sx(p[0], p[1], p[2], p[3]) || sx(p[1], p[2], p[3], p[0]);
    }
    function drawTQ(m) {
      grid(20, '#dcdcdc');
      var T = tq[m], n = T.length, bad = n === 4 ? selfX(T) : Math.abs(area(T)) < 150;
      var A = T[0], B = T[1], half = T.map(function (q) { return [A[0] + B[0] - q[0], A[1] + B[1] - q[1]]; });
      var u = n === 3 ? [B[0] - A[0], B[1] - A[1]] : [T[2][0] - A[0], T[2][1] - A[1]];
      var v = n === 3 ? [T[2][0] - A[0], T[2][1] - A[1]] : [T[3][0] - B[0], T[3][1] - B[1]];
      var det = u[0] * v[1] - u[1] * v[0], cg = mk('g', null, svg), cnt = 0;
      if (!bad && Math.abs(det) > 100) {
        var is = [], js = [];
        [[-80, -80], [VW + 80, -80], [VW + 80, VH + 80], [-80, VH + 80]].forEach(function (c) {
          var dx = c[0] - A[0], dy = c[1] - A[1]; is.push((dx * v[1] - dy * v[0]) / det); js.push((u[0] * dy - u[1] * dx) / det);
        });
        var i0 = Math.floor(Math.min.apply(null, is)) - 3, i1 = Math.ceil(Math.max.apply(null, is)) + 3, j0 = Math.floor(Math.min.apply(null, js)) - 3, j1 = Math.ceil(Math.max.apply(null, js)) + 3;
        if ((i1 - i0) * (j1 - j0) < 2500) {
          for (var i = i0; i <= i1; i++) for (var j = j0; j <= j1; j++) [T, half].forEach(function (base, h) {
            var dx = i * u[0] + j * v[0], dy = i * u[1] + j * v[1], p = base.map(function (q) { return [q[0] + dx, q[1] + dy]; });
            var xs = p.map(function (q) { return q[0]; }), ys = p.map(function (q) { return q[1]; });
            if (Math.max.apply(null, xs) < 0 || Math.min.apply(null, xs) > VW || Math.max.apply(null, ys) < 0 || Math.min.apply(null, ys) > VH) return;
            cnt++;
            mk('polygon', { points: P(p), fill: h ? '#f6e3bf' : '#cfe3f2', stroke: '#5d6470', 'stroke-width': 1, 'stroke-linejoin': 'round' }, cg);
            var c = centroid(p);
            p.forEach(function (q, k) { var d = dist(q, c), r = Math.min(11, d * 0.35); mk('circle', { cx: q[0] + (c[0] - q[0]) / d * r, cy: q[1] + (c[1] - q[1]) / d * r, r: 3.2, fill: VCOL[k] }, cg); });
          });
        }
      }
      mk('polygon', { points: P(T), fill: bad ? 'rgba(179,38,30,.15)' : 'rgba(242,193,78,.35)', stroke: bad ? '#b3261e' : '#b07d10', 'stroke-width': 3, 'stroke-linejoin': 'round' }, svg);
      var ang = angles(T), c0 = centroid(T);
      T.forEach(function (q, k) {
        var d = dist(q, c0) || 1, r = Math.min(34, d * 0.6);
        txt(svg, q[0] + (c0[0] - q[0]) / d * r, q[1] + (c0[1] - q[1]) / d * r + 5, Math.round(ang[k]) + '°', { 'text-anchor': 'middle', 'font-weight': 700, fill: VCOL[k], 'font-size': 14, 'pointer-events': 'none' });
      });
      var hg = mk('g', { 'data-noexp': '1' }, svg);
      T.forEach(function (q, k) {
        var h = mk('circle', { cx: q[0], cy: q[1], r: 10, fill: VCOL[k], stroke: '#fff', 'stroke-width': 2.5, style: 'cursor:move' }, hg);
        h.addEventListener('pointerdown', function (e) { if (!onTap(e)) return; e.preventDefault(); drag = { kind: 'tq', k: k }; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } });
      });
      var sum = ang.reduce(function (s, x) { return s + x; }, 0), parts = ang.map(function (x) { return Math.round(x) + '°'; }).join(' + ');
      if (bad) say(inf, n === 4 ? 'Το τετράπλευρο «μπλέχτηκε»: δύο πλευρές του τέμνονται. Τράβηξε μια κορυφή πίσω.' : 'Το τρίγωνο έγινε πολύ «στενό». Άνοιξέ το λίγο.', 'warn');
      else say(inf, 'Σύρε τις χρωματιστές κορυφές. Γωνίες: ' + parts + ' = ' + Math.round(sum) + '°. ' + (n === 3
        ? 'Γύρω από κάθε κορυφή της πλακόστρωσης συναντιούνται 6 γωνίες: κάθε χρώμα δύο φορές, άρα 2 · 180° = 360°.'
        : 'Γύρω από κάθε κορυφή της πλακόστρωσης συναντιούνται οι 4 γωνίες, μία από κάθε χρώμα: 360°. Δοκίμασε και τετράπλευρο που «μπαίνει προς τα μέσα»!'));
    }

    /* --- πλακάκι Escher --- */
    function escPath() {
      var p = [[0, 0]];
      es.T.forEach(function (q) { p.push(q); }); p.push([ES, 0]);
      es.L.forEach(function (q) { p.push([q[0] + ES, q[1]]); }); p.push([ES, ES]);
      for (var i = es.T.length - 1; i >= 0; i--) p.push([es.T[i][0], es.T[i][1] + ES]);
      p.push([0, ES]);
      for (i = es.L.length - 1; i >= 0; i--) p.push(es.L[i]);
      return p;
    }
    function drawEsc() {
      grid(20, '#dcdcdc');
      var base = escPath(), cg = mk('g', null, svg);
      var i0 = Math.floor(-EO[0] / ES) - 2, i1 = Math.ceil((VW - EO[0]) / ES) + 2, j0 = Math.floor(-EO[1] / ES) - 2, j1 = Math.ceil((VH - EO[1]) / ES) + 2;
      for (var i = i0; i <= i1; i++) for (var j = j0; j <= j1; j++) {
        var c = ((i + j) % 2 + 2) % 2 ? '#f2cc8f' : (((i - j) % 4 + 4) % 4 === 0 ? '#9cc5e3' : '#b5d6a7');
        mk('polygon', { points: P(base.map(function (q) { return [q[0] + EO[0] + i * ES, q[1] + EO[1] + j * ES]; })), fill: c, stroke: '#4a4a4a', 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, cg);
      }
      var main = base.map(function (q) { return [q[0] + EO[0], q[1] + EO[1]]; });
      mk('polygon', { points: P(main), fill: 'none', stroke: '#b07d10', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, svg);
      mk('rect', { x: EO[0], y: EO[1], width: ES, height: ES, fill: 'none', stroke: '#23262b', 'stroke-width': 1, 'stroke-dasharray': '4 4', 'pointer-events': 'none', 'data-noexp': '1' }, svg);
      var hg = mk('g', { 'data-noexp': '1' }, svg);
      [['L', [0, 0]], ['L', [ES, 0]], ['T', [0, 0]], ['T', [0, ES]]].forEach(function (e) {
        var grp = e[0], off = e[1], path = [[0, 0]].concat(es[grp]).concat([grp === 'L' ? [0, ES] : [ES, 0]]);
        path.forEach(function (q, k) {
          if (k === path.length - 1) return;
          var a = [q[0] + EO[0] + off[0], q[1] + EO[1] + off[1]], b = [path[k + 1][0] + EO[0] + off[0], path[k + 1][1] + EO[1] + off[1]];
          var ln = mk('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: 'rgba(0,0,0,0)', 'stroke-width': 14, style: 'cursor:copy' }, hg);
          ln.addEventListener('pointerdown', function (ev) {
            if (!onTap(ev)) return; ev.preventDefault();
            var s = svgPt(svg, ev), rel = [Math.round(s[0] - EO[0] - off[0]), Math.round(s[1] - EO[1] - off[1])];
            es[grp].splice(k, 0, rel); drag = { kind: 'esc', grp: grp, idx: k, off: off }; draw();
            try { svg.setPointerCapture(ev.pointerId); } catch (x) { /* */ }
          });
        });
        es[grp].forEach(function (q, k) {
          var h = mk('circle', { cx: q[0] + EO[0] + off[0], cy: q[1] + EO[1] + off[1], r: 7.5, fill: grp === 'L' ? '#d1495b' : '#2e86ab', stroke: '#fff', 'stroke-width': 2, style: 'cursor:move' }, hg);
          h.addEventListener('pointerdown', function (ev) {
            if (!onTap(ev)) return; ev.preventDefault();
            drag = { kind: 'esc', grp: grp, idx: k, off: off, t: Date.now() };
            try { svg.setPointerCapture(ev.pointerId); } catch (x) { /* */ }
          });
        });
      });
      var A = Math.abs(area(base)) / 400;
      if (Math.abs(A - 16) > 0.3) say(inf, 'Προσοχή: το περίγραμμα «μπλέχτηκε» (κάποιες πλευρές του τέμνονται). Μετακίνησε λίγο τα σημεία.', 'warn');
      else say(inf, 'Πάτα πάνω στο χρυσό περίγραμμα για να βάλεις νέο σημείο και σύρε το. Ό,τι «δαγκώνεις» από τη μία πλευρά, κολλάει απέναντι. Διπλό πάτημα σβήνει ένα σημείο. Εμβαδόν πλακακιού: ' + fmt(A) + ' τετραγωνάκια, όσο και το τετράγωνο 4 × 4.');
    }
    svg.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var q = svgPt(svg, e);
      if (drag.kind === 'tq') {
        tq[mode()][drag.k] = [Math.round(Math.max(15, Math.min(VW - 15, q[0]))), Math.round(Math.max(15, Math.min(VH - 15, q[1])))];
      } else {
        es[drag.grp][drag.idx] = [Math.round((q[0] - EO[0] - drag.off[0]) / 2) * 2, Math.round((q[1] - EO[1] - drag.off[1]) / 2) * 2];
        drag.t = 0; drag.moved = true;
      }
      draw();
    });
    function up() {
      if (!drag) return;
      if (drag.kind === 'esc') {
        // διπλό πάτημα σε σημείο χωρίς μετακίνηση: σβήσιμο
        var now = Date.now(), k = drag.grp + ':' + drag.idx;
        if (!drag.moved && drag.t) {
          if (up.last && up.last.k === k && now - up.last.t < 380) { es[drag.grp].splice(drag.idx, 1); up.last = null; }
          else up.last = { k: k, t: now };
        } else up.last = null;
        store(KEY, es);
      }
      drag = null; draw();
    }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    selM.addEventListener('change', function () { drag = null; draw(); });
    regStart(); paintN(); draw();
  }

  window.SGKit = { mk: mk, el: el, btn: btn, sep: sep, bar: bar, board: board, info: info, say: say, clear: clear, txt: txt, svgPt: svgPt,
    P: P, area: area, centroid: centroid, savePNG: savePNG, printSVG: printSVG, exportBar: exportBar, load: load, store: store, onTap: onTap, fmt: fmt };

  document.addEventListener('DOMContentLoaded', function () {
    function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), function (r) { try { fn(r); } catch (e) { if (window.console) console.error(e); } }); }
    each('.pm-app', PentoApp);
    each('.pm-hunt', HuntApp);
    each('.ko-app', CutApp);
    each('.dp-app', FoldApp);
    each('.pl-app', TileApp);
  });
})();
