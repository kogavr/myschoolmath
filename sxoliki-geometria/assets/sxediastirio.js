/* Σχολική Γεωμετρία — Ψηφιακό σχεδιαστήριο
   Χάρακας, διαβήτης, γνώμονας, τετράγωνο/ορθογώνιο, πολύγωνο, ελεύθερο χέρι, ετικέτες·
   λευκό, τετραγωνισμένο ή ισομετρικό χαρτί, κάνναβος για μεγεθύνσεις·
   αυτόματη αποθήκευση, αρχείο έργου, εξαγωγή SVG/PNG, εκτύπωση.
   Λειτουργεί τοπικά, χωρίς σύνδεση. Χρήση: <div class="sx-app" data-id="μοναδικό-όνομα"></div> */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var CELL = 40;                 // 1 τετραγωνάκι = 1 cm
  var ISO_H = CELL * Math.sqrt(3) / 2;
  var COLORS = ['#23262b', '#1f5f8b', '#b06a6a', '#4c7351', '#8a6524', '#7a5aa6'];
  var TOOLS = [
    ['select', '✥', 'Επιλογή και μετακίνηση (σύρε το φύλλο για να το μετακινήσεις)'],
    ['ruler', '📏', 'Χάρακας: ευθύγραμμο τμήμα με μέτρηση'],
    ['compass', '◯', 'Διαβήτης: πάτα στο κέντρο και σύρε για την ακτίνα'],
    ['gnomon', '⊾', 'Γνώμονας: πάτα σε μια γραμμή και μετά σύρε για κάθετη σε αυτήν'],
    ['square', '□', 'Τετράγωνο: σύρε από τη μια γωνία στην απέναντι'],
    ['rect', '▭', 'Ορθογώνιο: σύρε από τη μια γωνία στην απέναντι'],
    ['poly', '⬠', 'Πολύγωνο: πάτα τις κορυφές· πάτα την πρώτη κορυφή για να κλείσει'],
    ['pen', '✎', 'Ελεύθερο χέρι'],
    ['text', 'Α', 'Ετικέτα: πάτα και γράψε (π.χ. το όνομα μιας κορυφής)']
  ];

  function mk(t, a, parent) { var e = document.createElementNS(NS, t); if (a) for (var k in a) e.setAttribute(k, a[k]); if (parent) parent.appendChild(e); return e; }
  function el(t, cls, txt) { var e = document.createElement(t); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function fmt(v, d) { return (Math.round(v * Math.pow(10, d || 1)) / Math.pow(10, d || 1)).toString().replace('.', ','); }
  function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
  function segDist(q, a, b) {
    var dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy;
    var t = L ? Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / L)) : 0;
    return Math.hypot(q[0] - a[0] - t * dx, q[1] - a[1] - t * dy);
  }
  function polyArea(p) { var s = 0; for (var i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; }
  function inside(q, p) {
    var c = false;
    for (var i = 0, j = p.length - 1; i < p.length; j = i++) {
      if (((p[i][1] > q[1]) !== (p[j][1] > q[1])) && (q[0] < (p[j][0] - p[i][0]) * (q[1] - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0])) c = !c;
    }
    return c;
  }
  function store(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  function App(root) {
    var id = root.getAttribute('data-id') || 'sx';
    var KEY = 'sxoliki-geometria:sxed:' + id;
    var st = { shapes: [], paper: 'square', snap: true, measures: true, color: COLORS[1], width: 3, fill: false, grid: false };
    var view = { x: -20, y: -20, w: 840, h: 520 };
    var tool = 'ruler', sel = null, draft = null, down = null, hist = [], fut = [], gnomonRef = null;

    // ---------- διεπαφή ----------
    root.innerHTML = '';
    var bar = el('div', 'sx-bar no-print'), bar2 = el('div', 'sx-bar sx-bar2 no-print');
    var toolBtns = {};
    TOOLS.forEach(function (t) {
      var b = el('button', 'sx-tool', t[1]); b.type = 'button'; b.title = t[2];
      b.setAttribute('aria-label', t[2]);
      b.addEventListener('click', function () { setTool(t[0]); });
      toolBtns[t[0]] = b; bar.appendChild(b);
    });
    bar.appendChild(el('span', 'sx-sep'));
    COLORS.forEach(function (c) {
      var b = el('button', 'sx-color'); b.type = 'button'; b.style.background = c; b.title = 'Χρώμα';
      b.addEventListener('click', function () { st.color = c; if (sel) { sel.color = c; commit(); } paintBar(); });
      b.dataset.c = c; bar.appendChild(b);
    });
    var wSel = el('select', 'sx-select'); [['2', 'λεπτή'], ['3', 'κανονική'], ['5', 'χοντρή']].forEach(function (o) { var op = el('option', null, o[1]); op.value = o[0]; wSel.appendChild(op); });
    wSel.title = 'Πάχος γραμμής';
    wSel.addEventListener('change', function () { st.width = +wSel.value; if (sel) { sel.width = st.width; commit(); } });
    bar.appendChild(wSel);
    var fillChk = chk('Γέμισμα', function (v) { st.fill = v; if (sel && (sel.type === 'poly' || sel.type === 'circle')) { sel.fill = v; commit(); } });
    bar.appendChild(fillChk.wrap);

    var paperSel = el('select', 'sx-select');
    [['blank', 'Λευκό χαρτί'], ['square', 'Τετραγωνισμένο'], ['iso', 'Ισομετρικό']].forEach(function (o) { var op = el('option', null, o[1]); op.value = o[0]; paperSel.appendChild(op); });
    paperSel.title = 'Είδος χαρτιού';
    paperSel.addEventListener('change', function () { st.paper = paperSel.value; save(); draw(); });
    bar2.appendChild(paperSel);
    var snapChk = chk('Κούμπωμα', function (v) { st.snap = v; save(); }); bar2.appendChild(snapChk.wrap);
    var measChk = chk('Μετρήσεις', function (v) { st.measures = v; save(); draw(); }); bar2.appendChild(measChk.wrap);
    var gridChk = chk('Κάνναβος', function (v) { st.grid = v; save(); draw(); }); gridChk.wrap.title = 'Αριθμημένος κάνναβος πάνω στο χαρτί, για αντιγραφή και μεγέθυνση σχεδίων'; bar2.appendChild(gridChk.wrap);
    bar2.appendChild(el('span', 'sx-sep'));
    btn(bar2, '−', 'Σμίκρυνση προβολής', function () { zoom(1.25); });
    btn(bar2, '+', 'Μεγέθυνση προβολής', function () { zoom(0.8); });
    btn(bar2, '1:1', 'Αρχική προβολή', function () { view = { x: -20, y: -20, w: 840, h: 520 }; draw(); });
    bar2.appendChild(el('span', 'sx-sep'));
    btn(bar2, '↶', 'Αναίρεση', undo);
    btn(bar2, '↷', 'Επανάληψη', redo);
    btn(bar2, '🗑', 'Διαγραφή επιλεγμένου', del);
    btn(bar2, 'Καθάρισμα', 'Σβήνει όλο το σχέδιο', function () { if (!st.shapes.length || window.confirm('Να σβηστεί όλο το σχέδιο;')) { st.shapes = []; sel = null; commit(); } });

    var selBar = el('div', 'sx-bar sx-selbar no-print');
    selBar.appendChild(el('span', 'sx-label', 'Επιλεγμένο σχήμα:'));
    btn(selBar, 'Μεγέθυνση ×2', 'Μεγαλώνει το σχήμα στο διπλάσιο', function () { scaleSel(2, false); });
    btn(selBar, 'Σμίκρυνση ×½', 'Μικραίνει το σχήμα στο μισό', function () { scaleSel(0.5, false); });
    btn(selBar, 'Αντίγραφο ×2 δίπλα', 'Φτιάχνει δίπλα ένα μεγεθυμένο αντίγραφο, όπως με τον κάνναβο', function () { scaleSel(2, true); });
    btn(selBar, 'Αντίγραφο ×3 δίπλα', 'Φτιάχνει δίπλα ένα αντίγραφο τριπλάσιο', function () { scaleSel(3, true); });
    btn(selBar, 'Διπλότυπο', 'Ίδιο αντίγραφο', function () { scaleSel(1, true); });
    btn(selBar, 'Στροφή 90°', 'Στρέφει το σχήμα κατά 90° γύρω από το κέντρο του', function () { rotSel(90); });

    var svg = mk('svg', { class: 'sx-svg', role: 'img', 'aria-label': 'Φύλλο σχεδίασης' });
    var info = el('div', 'sx-info');
    var fileBar = el('div', 'sx-bar sx-filebar no-print');
    btn(fileBar, '💾 Αποθήκευση έργου', 'Κατεβάζει το σχέδιο ως αρχείο .json, για να το ξανανοίξεις αργότερα', saveFile);
    var openInp = el('input'); openInp.type = 'file'; openInp.accept = '.json,application/json'; openInp.style.display = 'none';
    openInp.addEventListener('change', openFile);
    btn(fileBar, '📂 Άνοιγμα έργου', 'Ανοίγει ένα σχέδιο που αποθήκευσες', function () { openInp.click(); });
    fileBar.appendChild(openInp);
    btn(fileBar, '🖼 Εικόνα PNG', 'Κατεβάζει το σχέδιο ως εικόνα', function () { exportPNG(); });
    btn(fileBar, '⬇ SVG', 'Κατεβάζει το σχέδιο ως διανυσματική εικόνα (για επεξεργασία)', function () { download(svgString(), 'sxedio.svg', 'image/svg+xml'); });
    btn(fileBar, '🖨 Εκτύπωση', 'Τυπώνει μόνο το σχέδιο (ή αποθήκευση σε PDF)', printDrawing);
    fileBar.appendChild(el('span', 'sx-note', 'Το σχέδιο αποθηκεύεται και αυτόματα σε αυτόν τον υπολογιστή.'));

    root.appendChild(bar); root.appendChild(bar2); root.appendChild(selBar); root.appendChild(svg); root.appendChild(info); root.appendChild(fileBar);

    function btn(parent, txt, title, fn) { var b = el('button', 'tool-btn sx-btn', txt); b.type = 'button'; b.title = title; b.addEventListener('click', fn); parent.appendChild(b); return b; }
    function chk(label, fn) {
      var wrap = el('label', 'sx-chk'), c = el('input'); c.type = 'checkbox';
      c.addEventListener('change', function () { fn(c.checked); });
      wrap.appendChild(c); wrap.appendChild(document.createTextNode(' ' + label)); return { wrap: wrap, box: c };
    }
    function paintBar() {
      Object.keys(toolBtns).forEach(function (k) { toolBtns[k].classList.toggle('on', k === tool); });
      Array.prototype.forEach.call(bar.querySelectorAll('.sx-color'), function (b) { b.classList.toggle('on', b.dataset.c === st.color); });
      paperSel.value = st.paper; snapChk.box.checked = st.snap; measChk.box.checked = st.measures; gridChk.box.checked = st.grid;
      fillChk.box.checked = st.fill; wSel.value = String(st.width);
      selBar.style.display = sel ? 'flex' : 'none';
    }
    function setTool(t) { tool = t; draft = null; gnomonRef = null; if (t !== 'select') sel = null; paintBar(); draw(); hint(); }

    // ---------- ιστορικό και αποθήκευση ----------
    function snapshot() { return JSON.stringify(st.shapes); }
    function commit() { hist.push(lastSnap); if (hist.length > 100) hist.shift(); fut = []; lastSnap = snapshot(); save(); draw(); }
    var lastSnap = '[]';
    function undo() { if (!hist.length) return; fut.push(snapshot()); st.shapes = JSON.parse(hist.pop()); lastSnap = snapshot(); sel = null; save(); draw(); }
    function redo() { if (!fut.length) return; hist.push(snapshot()); st.shapes = JSON.parse(fut.pop()); lastSnap = snapshot(); sel = null; save(); draw(); }
    function save() { store(KEY, JSON.stringify(st)); }
    function restore() {
      var s = null; try { s = JSON.parse(load(KEY) || 'null'); } catch (e) {}
      if (s && s.shapes) { for (var k in s) st[k] = s[k]; }
      lastSnap = snapshot();
    }
    function del() { if (!sel) return; st.shapes.splice(st.shapes.indexOf(sel), 1); sel = null; commit(); }

    // ---------- συντεταγμένες και κούμπωμα ----------
    function pt(e) { var m = svg.getScreenCTM().inverse(), q = svg.createSVGPoint(); q.x = e.clientX; q.y = e.clientY; q = q.matrixTransform(m); return [q.x, q.y]; }
    function snapPt(p) {
      if (!st.snap || st.paper === 'blank') return p;
      if (st.paper === 'square') return [Math.round(p[0] / CELL) * CELL, Math.round(p[1] / CELL) * CELL];
      var j = p[1] / ISO_H, best = null;
      [Math.floor(j), Math.ceil(j)].forEach(function (jj) {
        var i = Math.round((p[0] - jj * CELL / 2) / CELL);
        [i - 1, i, i + 1].forEach(function (ii) { var c = [ii * CELL + jj * CELL / 2, jj * ISO_H], d = dist(c, p); if (!best || d < best.d) best = { d: d, c: c }; });
      });
      return best.c;
    }
    function zoom(f) {
      var cx = view.x + view.w / 2, cy = view.y + view.h / 2;
      view.w = Math.max(200, Math.min(4000, view.w * f)); view.h = view.w * 520 / 840;
      view.x = cx - view.w / 2; view.y = cy - view.h / 2; draw();
    }

    // ---------- σχήματα ----------
    function pointsOf(s) { return s.pts; }
    function centerOf(s) {
      if (s.type === 'circle') return s.pts[0];
      var x = 0, y = 0; s.pts.forEach(function (p) { x += p[0]; y += p[1]; }); return [x / s.pts.length, y / s.pts.length];
    }
    function bbox(s) {
      if (s.type === 'circle') { var c = s.pts[0]; return [c[0] - s.r, c[1] - s.r, c[0] + s.r, c[1] + s.r]; }
      if (s.type === 'text') { var t = s.pts[0]; return [t[0] - 4, t[1] - 24, t[0] + 14 * s.text.length + 4, t[1] + 6]; }
      var xs = s.pts.map(function (p) { return p[0]; }), ys = s.pts.map(function (p) { return p[1]; });
      return [Math.min.apply(null, xs), Math.min.apply(null, ys), Math.max.apply(null, xs), Math.max.apply(null, ys)];
    }
    function hit(q) {
      var tol = 8 * view.w / 840;
      for (var i = st.shapes.length - 1; i >= 0; i--) {
        var s = st.shapes[i], P = s.pts;
        if (s.type === 'circle') { if (Math.abs(dist(q, P[0]) - s.r) < tol || (s.fill && dist(q, P[0]) < s.r)) return s; continue; }
        if (s.type === 'text') { var b = bbox(s); if (q[0] > b[0] && q[0] < b[2] && q[1] > b[1] && q[1] < b[3]) return s; continue; }
        var n = (s.type === 'poly' && s.closed) ? P.length : P.length - 1;
        for (var k = 0; k < n; k++) if (segDist(q, P[k], P[(k + 1) % P.length]) < tol) return s;
        if (s.type === 'poly' && s.closed && s.fill && inside(q, P)) return s;
      }
      return null;
    }
    function edgeAt(q) {
      var tol = 10 * view.w / 840;
      for (var i = st.shapes.length - 1; i >= 0; i--) {
        var s = st.shapes[i], P = s.pts;
        if (s.type !== 'line' && s.type !== 'poly') continue;
        var n = (s.type === 'poly' && s.closed) ? P.length : P.length - 1;
        for (var k = 0; k < n; k++) if (segDist(q, P[k], P[(k + 1) % P.length]) < tol) return [P[k], P[(k + 1) % P.length]];
      }
      return null;
    }
    function newShape(type, pts, extra) {
      var s = { type: type, pts: pts, color: st.color, width: st.width, fill: st.fill && (type === 'poly' || type === 'circle') };
      for (var k in extra) s[k] = extra[k];
      st.shapes.push(s); return s;
    }
    function scaleSel(k, copy) {
      if (!sel) return;
      var s = copy ? JSON.parse(JSON.stringify(sel)) : sel, c = centerOf(s);
      var b0 = bbox(sel);
      s.pts = s.pts.map(function (p) { return [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k]; });
      if (s.type === 'circle') s.r *= k;
      if (s.type === 'text') s.size = (s.size || 22) * k;
      if (copy) {
        var b1 = bbox(s), dx = (b0[2] + CELL) - b1[0], dy = b0[1] - b1[1];
        if (st.snap && st.paper === 'square') { dx = Math.round(dx / CELL) * CELL; dy = Math.round(dy / CELL) * CELL; }
        s.pts = s.pts.map(function (p) { return [p[0] + dx, p[1] + dy]; });
        st.shapes.push(s); sel = s;
      }
      commit();
    }
    function rotSel(deg) {
      if (!sel || sel.type === 'circle') return;
      var c = centerOf(sel), r = deg * Math.PI / 180, cs = Math.cos(r), sn = Math.sin(r);
      sel.pts = sel.pts.map(function (p) { var x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * cs - y * sn, c[1] + x * sn + y * cs]; });
      commit();
    }

    // ---------- σχεδίαση ----------
    function paper(g, v) {
      if (st.paper === 'square') {
        var x0 = Math.floor(v.x / CELL) * CELL, y0 = Math.floor(v.y / CELL) * CELL;
        for (var x = x0; x <= v.x + v.w; x += CELL) mk('line', { x1: x, y1: v.y, x2: x, y2: v.y + v.h, stroke: x % (CELL * 5) === 0 ? '#a8a8a8' : '#c8c8c8', 'stroke-width': 1 }, g);
        for (var y = y0; y <= v.y + v.h; y += CELL) mk('line', { x1: v.x, y1: y, x2: v.x + v.w, y2: y, stroke: y % (CELL * 5) === 0 ? '#a8a8a8' : '#c8c8c8', 'stroke-width': 1 }, g);
      } else if (st.paper === 'iso') {
        var j0 = Math.floor(v.y / ISO_H) - 1, j1 = Math.ceil((v.y + v.h) / ISO_H) + 1;
        for (var j = j0; j <= j1; j++) {
          var off = j * CELL / 2, i0 = Math.floor((v.x - off) / CELL) - 1, i1 = Math.ceil((v.x + v.w - off) / CELL) + 1;
          for (var i = i0; i <= i1; i++) mk('circle', { cx: i * CELL + off, cy: j * ISO_H, r: 2.2, fill: '#a8a8a8' }, g);
        }
      }
      if (st.grid) {
        var G = CELL * 2, gx0 = Math.floor(v.x / G) * G, gy0 = Math.floor(v.y / G) * G;
        for (var gx = gx0; gx <= v.x + v.w; gx += G) mk('line', { x1: gx, y1: v.y, x2: gx, y2: v.y + v.h, stroke: '#7a5aa6', 'stroke-opacity': 0.45, 'stroke-width': 1.5 }, g);
        for (var gy = gy0; gy <= v.y + v.h; gy += G) mk('line', { x1: v.x, y1: gy, x2: v.x + v.w, y2: gy, stroke: '#7a5aa6', 'stroke-opacity': 0.45, 'stroke-width': 1.5 }, g);
        var letters = 'ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ';
        for (gx = gx0; gx < v.x + v.w; gx += G) { var n = Math.round(gx / G); n = n >= 0 ? n + 1 : n; mk('text', { x: gx + G / 2, y: v.y + 14 * v.w / 840, 'text-anchor': 'middle', 'font-size': 11 * v.w / 840, fill: '#7a5aa6', 'font-family': 'Segoe UI, Arial' }, g).textContent = n; }
        for (gy = gy0; gy < v.y + v.h; gy += G) { var m = Math.round(gy / G); mk('text', { x: v.x + 6 * v.w / 840, y: gy + G / 2 + 4, 'font-size': 11 * v.w / 840, fill: '#7a5aa6', 'font-family': 'Segoe UI, Arial' }, g).textContent = letters[((m % 24) + 24) % 24]; }
      }
    }
    function shapeEl(s, g, ghost) {
      var a = { stroke: s.color, 'stroke-width': s.width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' };
      if (ghost) { a['stroke-dasharray'] = '6 5'; a['stroke-opacity'] = 0.8; }
      var P = s.pts;
      if (s.type === 'line') { a.x1 = P[0][0]; a.y1 = P[0][1]; a.x2 = P[1][0]; a.y2 = P[1][1]; mk('line', a, g); dot(P[0], s.color, g); dot(P[1], s.color, g); }
      else if (s.type === 'circle') { a.cx = P[0][0]; a.cy = P[0][1]; a.r = s.r; if (s.fill) { a.fill = s.color; a['fill-opacity'] = 0.15; } mk('circle', a, g); dot(P[0], s.color, g); }
      else if (s.type === 'poly' || s.type === 'pen') {
        a.points = P.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
        if (s.type === 'poly' && s.closed) { if (s.fill) { a.fill = s.color; a['fill-opacity'] = 0.15; } mk('polygon', a, g); }
        else mk('polyline', a, g);
      } else if (s.type === 'text') {
        mk('text', { x: P[0][0], y: P[0][1], fill: s.color, 'font-size': s.size || 22, 'font-family': 'Segoe UI, Arial, sans-serif', 'font-weight': 600 }, g).textContent = s.text;
      }
      if (st.measures && !ghost) measure(s, g);
    }
    function dot(p, c, g) { mk('circle', { cx: p[0], cy: p[1], r: 3.2, fill: c }, g); }
    function label(p, txt, g, col, anchor) {
      var fs = 12 * Math.max(0.8, view.w / 840);
      var t = mk('text', { x: p[0], y: p[1], 'text-anchor': anchor || 'middle', 'font-size': fs, 'font-family': 'Segoe UI, Arial, sans-serif', fill: col || '#5d6470', 'paint-order': 'stroke', stroke: '#fff', 'stroke-width': 3 }, g);
      t.textContent = txt;
    }
    function measure(s, g) {
      var P = s.pts;
      var C = (s.type === 'poly' && s.closed) ? centerOf(s) : null;
      function side(a, b) {
        var m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
        var nx = -dy / L, ny = dx / L;
        if (C && (m[0] - C[0]) * nx + (m[1] - C[1]) * ny < 0) { nx = -nx; ny = -ny; }   // η ετικέτα έξω από το σχήμα
        var off = 13 * Math.max(0.8, view.w / 840);
        var anc = nx > 0.6 ? 'start' : (nx < -0.6 ? 'end' : 'middle');
        label([m[0] + nx * (anc === 'middle' ? off : 6), m[1] + ny * off + 4], fmt(dist(a, b) / CELL) + ' cm', g, null, anc);
      }
      if (s.type === 'line') side(P[0], P[1]);
      else if (s.type === 'circle') { var c = P[0]; label([c[0], c[1] - 8], 'ρ = ' + fmt(s.r / CELL) + ' cm', g); }
      else if (s.type === 'poly') { var n = s.closed ? P.length : P.length - 1; for (var k = 0; k < n; k++) side(P[k], P[(k + 1) % P.length]); }
    }
    function draw() {
      svg.setAttribute('viewBox', [view.x, view.y, view.w, view.h].join(' '));
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      mk('rect', { x: view.x, y: view.y, width: view.w, height: view.h, fill: '#fffdf8' }, svg);
      paper(mk('g', null, svg), view);
      var g = mk('g', null, svg);
      st.shapes.forEach(function (s) { shapeEl(s, g); });
      if (gnomonRef) mk('line', { x1: gnomonRef[0][0], y1: gnomonRef[0][1], x2: gnomonRef[1][0], y2: gnomonRef[1][1], stroke: '#f2c14e', 'stroke-width': 8, 'stroke-opacity': 0.6, 'stroke-linecap': 'round' }, svg);
      if (sel) { var b = bbox(sel); mk('rect', { x: b[0] - 8, y: b[1] - 8, width: b[2] - b[0] + 16, height: b[3] - b[1] + 16, fill: 'none', stroke: '#1f5f8b', 'stroke-dasharray': '5 4', 'stroke-width': 1.5 }, svg); }
      if (draft) drawDraft();
      paintBar(); showInfo();
    }
    function drawDraft() {
      var g = mk('g', null, svg), c = st.color;
      if (draft.type === 'compass') {
        var C = draft.a, r = dist(draft.a, draft.b);
        mk('circle', { cx: C[0], cy: C[1], r: r, fill: 'none', stroke: c, 'stroke-width': st.width, 'stroke-dasharray': '6 5' }, g);
        mk('line', { x1: C[0], y1: C[1], x2: draft.b[0], y2: draft.b[1], stroke: '#8a8f98', 'stroke-width': 2 }, g);
        dot(C, c, g); label([(C[0] + draft.b[0]) / 2, (C[1] + draft.b[1]) / 2 - 8], 'ρ = ' + fmt(r / CELL) + ' cm', g, c);
      } else if (draft.type === 'line') {
        mk('line', { x1: draft.a[0], y1: draft.a[1], x2: draft.b[0], y2: draft.b[1], stroke: c, 'stroke-width': st.width, 'stroke-linecap': 'round' }, g);
        rulerGhost(draft.a, draft.b, g);
        label([(draft.a[0] + draft.b[0]) / 2, (draft.a[1] + draft.b[1]) / 2 - 12], fmt(dist(draft.a, draft.b) / CELL) + ' cm', g, c);
        if (draft.right) { var a = draft.a, d = [draft.b[0] - a[0], draft.b[1] - a[1]], L = Math.hypot(d[0], d[1]) || 1, u = [d[0] / L * 12, d[1] / L * 12], v = [draft.dir[0] * 12, draft.dir[1] * 12];
          mk('polyline', { points: [a[0] + u[0], a[1] + u[1], a[0] + u[0] + v[0], a[1] + u[1] + v[1], a[0] + v[0], a[1] + v[1]].join(' '), fill: 'none', stroke: c, 'stroke-width': 1.5 }, g); }
      } else if (draft.type === 'rect') {
        shapeEl({ type: 'poly', closed: true, pts: draft.pts, color: c, width: st.width }, g, true);
        measure({ type: 'poly', closed: true, pts: draft.pts }, g);
      } else if (draft.type === 'poly') {
        var pts = draft.pts.concat(draft.hover ? [draft.hover] : []);
        mk('polyline', { points: pts.map(function (p) { return p.join(','); }).join(' '), fill: 'none', stroke: c, 'stroke-width': st.width, 'stroke-linejoin': 'round' }, g);
        draft.pts.forEach(function (p) { dot(p, c, g); });
        if (draft.pts.length) mk('circle', { cx: draft.pts[0][0], cy: draft.pts[0][1], r: 9, fill: 'none', stroke: c, 'stroke-width': 2 }, g);
      } else if (draft.type === 'pen') {
        mk('polyline', { points: draft.pts.map(function (p) { return p.join(','); }).join(' '), fill: 'none', stroke: c, 'stroke-width': st.width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
      }
    }
    function rulerGhost(a, b, g) {
      // ο «χάρακας» δίπλα στη γραμμή, με υποδιαιρέσεις ανά 1 cm
      var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); if (L < 5) return;
      var ux = dx / L, uy = dy / L, nx = -uy * 14, ny = ux * 14;
      var len = Math.ceil(L / CELL) * CELL + CELL;
      var p1 = [a[0] - ux * 10 + nx, a[1] - uy * 10 + ny], p2 = [a[0] + ux * len + nx, a[1] + uy * len + ny];
      var p3 = [p2[0] + nx * 1.8, p2[1] + ny * 1.8], p4 = [p1[0] + nx * 1.8, p1[1] + ny * 1.8];
      mk('polygon', { points: [p1, p2, p3, p4].map(function (p) { return p.join(','); }).join(' '), fill: '#f2e3b3', 'fill-opacity': 0.55, stroke: '#c9a55a' }, g);
      for (var k = 0; k * CELL <= len - CELL / 2; k++) {
        var q = [a[0] + ux * k * CELL + nx, a[1] + uy * k * CELL + ny];
        mk('line', { x1: q[0], y1: q[1], x2: q[0] + nx * 0.8, y2: q[1] + ny * 0.8, stroke: '#8a6524', 'stroke-width': 1.2 }, g);
        mk('text', { x: q[0] + nx * 1.35, y: q[1] + ny * 1.35 + 3, 'text-anchor': 'middle', 'font-size': 9, fill: '#8a6524', 'font-family': 'Segoe UI, Arial' }, g).textContent = k;
      }
    }
    function showInfo() {
      var s = sel, t = '';
      if (s) {
        if (s.type === 'line') t = 'Ευθύγραμμο τμήμα: μήκος ' + fmt(dist(s.pts[0], s.pts[1]) / CELL) + ' cm';
        else if (s.type === 'circle') t = 'Κύκλος: ακτίνα ' + fmt(s.r / CELL) + ' cm, διάμετρος ' + fmt(2 * s.r / CELL) + ' cm';
        else if (s.type === 'poly' && s.closed) {
          var per = 0; s.pts.forEach(function (p, i) { per += dist(p, s.pts[(i + 1) % s.pts.length]); });
          t = 'Πολύγωνο με ' + s.pts.length + ' πλευρές: περίμετρος ' + fmt(per / CELL) + ' cm, εμβαδόν ' + fmt(polyArea(s.pts) / CELL / CELL) + ' cm²';
        } else if (s.type === 'poly') t = 'Τεθλασμένη γραμμή με ' + (s.pts.length - 1) + ' τμήματα';
        else if (s.type === 'pen') t = 'Σχέδιο με ελεύθερο χέρι';
        else if (s.type === 'text') t = 'Ετικέτα «' + s.text + '»';
      }
      info.textContent = t || hintText();
    }
    function hintText() {
      return ({ select: 'Πάτα ένα σχήμα για να το επιλέξεις και να το μετακινήσεις. Σύρε το λευκό φύλλο για να το μετακινήσεις.',
        ruler: 'Χάρακας: πάτα και σύρε για να χαράξεις ευθύγραμμο τμήμα. Το μήκος φαίνεται σε cm (1 τετραγωνάκι = 1 cm).',
        compass: 'Διαβήτης: πάτα εκεί που θέλεις το κέντρο και σύρε για να ανοίξεις την ακτίνα.',
        gnomon: gnomonRef ? 'Γνώμονας: τώρα πάτα σε ένα σημείο και σύρε. Η γραμμή θα είναι κάθετη στην κίτρινη.' : 'Γνώμονας: πάτα πρώτα σε μια γραμμή (ή πλευρά σχήματος) για να ακουμπήσεις τον γνώμονα πάνω της.',
        square: 'Τετράγωνο: σύρε από τη μια γωνία προς την απέναντι.',
        rect: 'Ορθογώνιο: σύρε από τη μια γωνία προς την απέναντι.',
        poly: 'Πολύγωνο: πάτα τις κορυφές μία-μία. Πάτα την πρώτη για να κλείσει. Esc ακυρώνει.',
        pen: 'Ελεύθερο χέρι: σχεδίασε κρατώντας πατημένο το ποντίκι ή το δάχτυλο.',
        text: 'Ετικέτα: πάτα στο φύλλο και γράψε, π.χ. τα γράμματα των κορυφών Α, Β, Γ.' })[tool];
    }
    function hint() { if (!sel) info.textContent = hintText(); }

    // ---------- αλληλεπίδραση ----------
    svg.addEventListener('pointerdown', function (e) {
      e.preventDefault(); svg.setPointerCapture(e.pointerId);
      var raw = pt(e), q = snapPt(raw);
      down = { raw: raw, q: q, moved: false };
      if (tool === 'select') {
        var h = hit(raw); sel = h;
        down.mode = h ? 'move' : 'pan'; down.orig = h ? JSON.parse(JSON.stringify(h.pts)) : null; down.view = { x: view.x, y: view.y };
        down.client = [e.clientX, e.clientY];
        draw(); return;
      }
      if (tool === 'ruler') draft = { type: 'line', a: q, b: q };
      else if (tool === 'compass') draft = { type: 'compass', a: q, b: q };
      else if (tool === 'gnomon') {
        if (!gnomonRef) { gnomonRef = edgeAt(raw); down = null; draw(); hint(); return; }
        var d = [gnomonRef[1][0] - gnomonRef[0][0], gnomonRef[1][1] - gnomonRef[0][1]], L = Math.hypot(d[0], d[1]);
        draft = { type: 'line', a: q, b: q, right: true, dir: [d[0] / L, d[1] / L] };
      }
      else if (tool === 'square' || tool === 'rect') draft = { type: 'rect', a: q, pts: [q, q, q, q], sq: tool === 'square' };
      else if (tool === 'pen') draft = { type: 'pen', pts: [raw] };
      else if (tool === 'poly') {
        if (!draft) draft = { type: 'poly', pts: [] };
        if (draft.pts.length >= 3 && dist(q, draft.pts[0]) < 12 * view.w / 840) { newShape('poly', draft.pts, { closed: true }); draft = null; commit(); down = null; return; }
        draft.pts.push(q); draw(); down = null; return;
      }
      else if (tool === 'text') {
        var t = window.prompt('Γράψε την ετικέτα (π.χ. Α):', '');
        if (t) { newShape('text', [q], { text: t.slice(0, 30), size: 22 }); commit(); }
        down = null; return;
      }
      draw();
    });
    svg.addEventListener('pointermove', function (e) {
      var raw = pt(e), q = snapPt(raw);
      if (tool === 'poly' && draft && !down) { draft.hover = q; draw(); return; }
      if (!down) return;
      down.moved = down.moved || dist(raw, down.raw) > 3;
      if (tool === 'select') {
        if (down.mode === 'move' && sel) {
          var d = [q[0] - down.q[0], q[1] - down.q[1]];
          sel.pts = down.orig.map(function (p) { return [p[0] + d[0], p[1] + d[1]]; }); draw();
        } else if (down.mode === 'pan') {
          var k = view.w / svg.getBoundingClientRect().width;
          view.x = down.view.x - (e.clientX - down.client[0]) * k; view.y = down.view.y - (e.clientY - down.client[1]) * k; draw();
        }
        return;
      }
      if (!draft) return;
      if (draft.type === 'line' && draft.right) {
        var v = [-draft.dir[1], draft.dir[0]], t = (raw[0] - draft.a[0]) * v[0] + (raw[1] - draft.a[1]) * v[1];
        draft.b = [draft.a[0] + v[0] * t, draft.a[1] + v[1] * t];
        if (st.snap && st.paper !== 'blank') { var sb = snapPt(draft.b); if (dist(sb, draft.b) < 6) draft.b = sb; }
      } else if (draft.type === 'line' || draft.type === 'compass') draft.b = q;
      else if (draft.type === 'rect') {
        var a = draft.a, w = q[0] - a[0], h = q[1] - a[1];
        if (draft.sq) { var m = Math.max(Math.abs(w), Math.abs(h)); w = (w < 0 ? -1 : 1) * m; h = (h < 0 ? -1 : 1) * m; }
        draft.pts = [a, [a[0] + w, a[1]], [a[0] + w, a[1] + h], [a[0], a[1] + h]];
      } else if (draft.type === 'pen') { var last = draft.pts[draft.pts.length - 1]; if (dist(last, raw) > 2) draft.pts.push(raw); }
      draw();
    });
    function up() {
      if (!down) return;
      if (tool === 'select') { if (down.mode === 'move' && down.moved) commit(); down = null; draw(); return; }
      if (draft) {
        if (draft.type === 'line' && dist(draft.a, draft.b) > 2) newShape('line', [draft.a, draft.b]);
        else if (draft.type === 'compass' && dist(draft.a, draft.b) > 2) newShape('circle', [draft.a], { r: dist(draft.a, draft.b) });
        else if (draft.type === 'rect' && polyArea(draft.pts) > 1) newShape('poly', draft.pts, { closed: true });
        else if (draft.type === 'pen' && draft.pts.length > 1) newShape('pen', draft.pts);
        var changed = st.shapes.length && snapshot() !== lastSnap;
        draft = null; down = null;
        if (changed) commit(); else draw();
        return;
      }
      down = null;
    }
    svg.addEventListener('pointerup', up);
    svg.addEventListener('pointercancel', function () { down = null; if (tool !== 'poly') draft = null; draw(); });
    svg.addEventListener('wheel', function (e) { if (!e.ctrlKey) return; e.preventDefault(); zoom(e.deltaY > 0 ? 1.1 : 0.9); }, { passive: false });
    root.tabIndex = 0;
    root.addEventListener('keydown', function (e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
      if (e.key === 'Escape') { draft = null; gnomonRef = null; sel = null; draw(); }
      if ((e.key === 'Delete' || e.key === 'Backspace') && sel) { e.preventDefault(); del(); }
      if (e.key === 'Enter' && draft && draft.type === 'poly' && draft.pts.length >= 2) { newShape('poly', draft.pts, { closed: draft.pts.length >= 3 }); draft = null; commit(); }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); }
    });

    // ---------- αρχεία, εξαγωγή, εκτύπωση ----------
    function allBox() {
      if (!st.shapes.length) return [0, 0, 400, 300];
      var b = [Infinity, Infinity, -Infinity, -Infinity];
      st.shapes.forEach(function (s) { var q = bbox(s); b = [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[2]), Math.max(b[3], q[3])]; });
      return [b[0] - CELL, b[1] - CELL, b[2] + CELL, b[3] + CELL];
    }
    function svgString() {
      var b = allBox(), v = { x: b[0], y: b[1], w: b[2] - b[0], h: b[3] - b[1] };
      var out = mk('svg', { xmlns: NS, viewBox: [v.x, v.y, v.w, v.h].join(' '), width: Math.round(v.w), height: Math.round(v.h) });
      mk('rect', { x: v.x, y: v.y, width: v.w, height: v.h, fill: '#ffffff' }, out);
      var keepView = view; view = v; paper(mk('g', null, out), v);
      var g = mk('g', null, out); st.shapes.forEach(function (s) { shapeEl(s, g); }); view = keepView;
      return '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(out);
    }
    function download(data, name, type) {
      var blob = data instanceof Blob ? data : new Blob([data], { type: type });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    }
    function exportPNG() {
      var s = svgString(), img = new Image();
      img.onload = function () {
        var c = document.createElement('canvas'), k = 2;
        c.width = img.width * k; c.height = img.height * k;
        var ctx = c.getContext('2d'); ctx.scale(k, k); ctx.drawImage(img, 0, 0);
        try { c.toBlob(function (b) { download(b, 'sxedio.png'); }, 'image/png'); }
        catch (e) { window.alert('Η εξαγωγή PNG δεν επιτρέπεται εδώ. Δοκίμασε την εξαγωγή SVG.'); }
      };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
    }
    function saveFile() { download(JSON.stringify({ app: 'sxoliki-geometria-sxediastirio', v: 1, state: st }, null, 1), 'sxedio.json', 'application/json'); }
    function openFile() {
      var f = openInp.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try {
          var d = JSON.parse(r.result);
          if (!d.state || !Array.isArray(d.state.shapes)) throw 0;
          hist.push(snapshot()); st.shapes = d.state.shapes; ['paper', 'snap', 'measures', 'grid'].forEach(function (k) { if (k in d.state) st[k] = d.state[k]; });
          lastSnap = snapshot(); sel = null; save(); draw();
        } catch (e) { window.alert('Το αρχείο δεν είναι σχέδιο του σχεδιαστηρίου.'); }
        openInp.value = '';
      };
      r.readAsText(f);
    }
    function printDrawing() {
      var s = svgString().replace(/^<\?xml[^>]*>\s*/, '');
      var w = window.open('', '_blank');
      if (!w) { window.alert('Επίτρεψε τα αναδυόμενα παράθυρα για να γίνει η εκτύπωση, ή κατέβασε το σχέδιο ως εικόνα.'); return; }
      w.document.write('<!DOCTYPE html><html lang="el"><head><meta charset="utf-8"><title>Σχέδιο</title><style>@page{margin:12mm}body{margin:0;display:flex;justify-content:center}svg{max-width:100%;height:auto}</style></head><body>' + s + '</body></html>');
      w.document.close(); w.focus(); setTimeout(function () { w.print(); }, 300);
    }

    restore(); paintBar(); draw(); hint();
  }

  document.addEventListener('DOMContentLoaded', function () {
    Array.prototype.forEach.call(document.querySelectorAll('.sx-app'), function (r) { App(r); });
  });
})();
