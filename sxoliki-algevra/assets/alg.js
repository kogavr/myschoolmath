/* Σχολική Άλγεβρα — ψηφιακά εργαστήρια του βιβλίου.
   Κάθε εργαστήριο είναι ένα <div class="kt-app al-…">. Τα δεδομένα του, όπου χρειάζονται,
   βρίσκονται σε <script type="application/json"> μέσα στο div. Λειτουργούν χωρίς σύνδεση
   (εκτός από το GeoGebra, που φορτώνεται από το geogebra.org). */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var COL = { red: '#d1495b', blue: '#2e86ab', green: '#2f7a4a', gold: '#e9a03b', violet: '#6a4c93', gray: '#9aa0a8', ink: '#23262b', soft: '#c9ced6' };

  /* ---------- βοηθητικά ---------- */
  function el(tag, cls, txt, par) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; if (par) par.appendChild(e); return e; }
  function bar(p) { return el('div', 'kt-bar', null, p); }
  function btn(p, t, ti, fn, cls) { var b = el('button', cls || 'tool-btn', t, p); b.type = 'button'; if (ti) b.title = ti; if (fn) b.addEventListener('click', fn); return b; }
  function hbtn(p, h, fn) { var b = btn(p, '', null, fn, 'tool-btn al-wide'); b.innerHTML = h; return b; }
  function hel(tag, cls, h, par) { var e = el(tag, cls, null, par); e.innerHTML = h; return e; }
  function info(p) { return el('div', 'kt-info', null, p); }
  function say(i, t, c) { i.className = 'kt-info' + (c ? ' ' + c : ''); i.textContent = t; }
  function esc(t) { return String(t).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  function subs(t) { return esc(t).replace(/(^|[^α-ωά-ώΑ-Ωϊϋΐΰ])([αSΤ])ν(?![α-ωά-ώ])/g, '$1$2<sub>ν</sub>'); }
  function sayR(i, h, c) { i.className = 'kt-info' + (c ? ' ' + c : ''); i.innerHTML = h; }
  function sayH(i, t, c) { i.className = 'kt-info' + (c ? ' ' + c : ''); i.innerHTML = subs(t); }
  function sv(tag, a, par) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); if (par) par.appendChild(e); return e; }
  function board(w, h, par, aria) { var s = sv('svg', { viewBox: '0 0 ' + w + ' ' + h, 'class': 'kt-board', role: 'img' }, par); if (aria) s.setAttribute('aria-label', aria); return s; }
  function clear(s) { while (s.firstChild) s.removeChild(s.firstChild); }
  function txt(g, x, y, t, o) { o = o || {}; var e = sv('text', { x: x, y: y, 'text-anchor': o.a || 'middle', 'font-family': 'Segoe UI, Arial, sans-serif', 'font-size': o.s || 13, fill: o.c || COL.ink, 'font-weight': o.w || 400 }, g); e.textContent = t; return e; }
  function range(p, lab, min, max, val, fn, step) {
    var l = el('label', null, lab + ' ', p), r = el('input', 'kt-range', null, l);
    r.type = 'range'; r.min = min; r.max = max; r.step = step || 1; r.value = val;
    var o = el('b', null, String(val), l);
    r.addEventListener('input', function () { o.textContent = r.value; fn(+r.value); });
    r.out = o; return r;
  }
  function inp(p, ph, w) { var i = el('input', 'kt-input', null, p); i.type = 'text'; if (ph) i.placeholder = ph; if (w) i.style.width = w + 'px'; i.setAttribute('autocomplete', 'off'); i.classList.add('no-math'); return i; }
  function chk(p, lab, fn) { var l = el('label', 'kt-chk', null, p), c = el('input', null, null, l); c.type = 'checkbox'; l.appendChild(document.createTextNode(lab)); c.addEventListener('change', function () { fn(c.checked); }); return c; }
  function data(root) { var s = root.querySelector('script[type="application/json"]'); if (!s) return null; try { return JSON.parse(s.textContent); } catch (e) { return null; } }
  function num(s) { s = String(s).trim().replace(',', '.').replace(/[−–]/g, '-'); if (!/^-?\d+(\.\d+)?$/.test(s)) return null; return +s; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function fmt(x) { if (Math.abs(x - Math.round(x)) < 1e-9) return String(Math.round(x)).replace('-', '−'); return String(+x.toFixed(3)).replace('.', ',').replace('-', '−'); }

  /* Μετατρέπει μια έκφραση του μαθητή σε συνάρτηση του ν (δεκτά: ν ή n, ², ^, ·, ×, άρρητος πολλαπλασιασμός). */
  function compile(src) {
    var s = String(src).trim(); if (!s) return null;
    s = s.replace(/[·×⋅∙]/g, '*').replace(/[−–]/g, '-').replace(/÷|:/g, '/').replace(/,/g, '.').replace(/²/g, '^2').replace(/³/g, '^3')
      .replace(/[νnΝN]/g, 'n').replace(/\s+/g, '');
    if (/[^0-9n+\-*/().^]/.test(s)) return null;
    s = s.replace(/(\d|\)|n)(?=n|\()/g, '$1*').replace(/n(?=\d)/g, 'n*').replace(/\)(?=\d)/g, ')*');
    s = s.replace(/(^|[(+\-*/])-(n|\d+(?:\.\d+)?|\([^()]*\))\^/g, '$1-1*$2^');
    s = s.replace(/\^/g, '**');
    try { var f = new Function('n', '"use strict";return (' + s + ');'); var t = f(2); if (typeof t !== 'number' || isNaN(t)) return null; return f; } catch (e) { return null; }
  }

  /* =====================================================================
     1. ΣΧΗΜΑΤΙΚΟΙ ΑΡΙΘΜΟΙ (ψήφοι των Πυθαγορείων)
     ===================================================================== */
  var FIG = {
    tri: { n: 'Τρίγωνοι', f: function (n) { return n * (n + 1) / 2; }, g: 'ν', gn: function (k) { return k; } },
    sq: { n: 'Τετράγωνοι', f: function (n) { return n * n; }, g: '2ν − 1', gn: function (k) { return 2 * k - 1; } },
    het: { n: 'Ετερομήκεις', f: function (n) { return n * (n + 1); }, g: '2ν', gn: function (k) { return 2 * k; } },
    pent: { n: 'Πεντάγωνοι', f: function (n) { return n * (3 * n - 1) / 2; }, g: '3ν − 2', gn: function (k) { return 3 * k - 2; } }
  };
  function figDots(type, n, dbl) { // [{x,y,layer,part}]
    var d = [], i, j;
    if (type === 'tri') {
      for (i = 1; i <= n; i++) for (j = 1; j <= (dbl ? n + 1 : i); j++) d.push({ x: j, y: i, layer: i, part: j <= i ? 0 : 1 });
    } else if (type === 'sq') {
      for (i = 1; i <= n; i++) for (j = 1; j <= n; j++) d.push({ x: j, y: i, layer: Math.max(i, j), part: 0 });
    } else if (type === 'het') {
      for (i = 1; i <= n; i++) for (j = 1; j <= n + 1; j++) d.push({ x: j, y: i, layer: Math.max(i, j - 1), part: 0 });
    } else { // πεντάγωνος σε μορφή «σπιτιού»: τετράγωνο ν×ν και από πάνω τρίγωνο με ν − 1 σειρές
      for (i = 1; i <= n; i++) for (j = 1; j <= n; j++) d.push({ x: j, y: i + n - 1, layer: 0, part: 0 });
      for (i = 1; i < n; i++) for (j = 1; j <= i; j++) d.push({ x: (n + 1) / 2 - (i + 1) / 2 + j, y: i, layer: 0, part: 1 });
    }
    return d;
  }
  var LAYC = [COL.red, COL.blue, COL.gold, COL.green, COL.violet];
  function FigApp(root) {
    var type = root.getAttribute('data-type') || 'tri', n = 4, gnom = false, dbl = false, split = false;
    var b1 = bar(root), sel = el('select', null, null, el('label', null, 'Αριθμοί: ', b1));
    Object.keys(FIG).forEach(function (k) { var o = el('option', null, FIG[k].n, sel); o.value = k; });
    sel.value = type;
    range(b1, 'ν =', 1, 10, n, function (v) { n = v; draw(); });
    var b2 = bar(root);
    var cG = chk(b2, ' Δείξε τους γνώμονες', function (v) { gnom = v; draw(); });
    var cD = chk(b2, ' Διπλασίασε (δύο τρίγωνοι)', function (v) { dbl = v; draw(); });
    var cS = chk(b2, ' Χώρισε σε τετράγωνο + τρίγωνο', function (v) { split = v; draw(); });
    var svg = board(460, 330, root, 'Σχηματικός αριθμός με ψήφους');
    var inf = info(root);
    var tb = el('table', 'kt-table', null, root);
    var q = el('div', 'kt-bar', null, root);
    var ql = el('span', null, '', q), qi = inp(q, 'απάντηση', 90), qr = info(root);
    btn(q, 'Έλεγχος', null, check);
    btn(q, '💡', 'Υπόδειξη', function () { say(qr, '💡 Πρόσθεσε τους γνώμονες: ' + gList(20) + '… ή βρες έναν κανόνα από τον πίνακα.', ''); });
    sel.addEventListener('change', function () { type = sel.value; draw(); });
    function gList(m) { var a = []; for (var k = 1; k <= Math.min(m, 5); k++) a.push(FIG[type].gn(k)); return a.join(' + '); }
    function draw() {
      cD.parentNode.style.display = type === 'tri' ? '' : 'none';
      cG.parentNode.style.display = type === 'pent' ? 'none' : '';
      cS.parentNode.style.display = type === 'pent' ? '' : 'none';
      clear(svg);
      var d = figDots(type, n, type === 'tri' && dbl), mx = 0, my = 0;
      d.forEach(function (p) { mx = Math.max(mx, p.x); my = Math.max(my, p.y); });
      var s = Math.min(34, 290 / Math.max(mx, my)), r = Math.max(4, s * 0.34);
      var ox = (460 - (mx - 1) * s) / 2, oy = 20 + (290 - (my - 1) * s) / 2;
      d.forEach(function (p) {
        var c = COL.ink;
        if (type === 'tri' && dbl) c = p.part ? COL.blue : COL.red;
        else if (type === 'pent' && split) c = p.part ? COL.gold : COL.blue;
        else if (gnom) c = LAYC[(p.layer - 1) % LAYC.length];
        sv('circle', { cx: ox + (p.x - 1) * s, cy: oy + (p.y - 1) * s, r: r, fill: c }, svg);
      });
      var F = FIG[type], v = F.f(n), parts = [];
      for (var k = 1; k <= n; k++) parts.push(F.gn(k));
      var t;
      if (type === 'tri' && dbl) t = 'Δύο τρίγωνοι ' + fmt(v) + ' κάνουν ορθογώνιο ' + n + ' × ' + (n + 1) + ' = ' + n * (n + 1) + ' ψήφων. Άρα ο τρίγωνος είναι το μισό: ' + n + '·' + (n + 1) + '/2 = ' + fmt(v) + '.';
      else if (type === 'pent' && split) t = 'Πεντάγωνος = τετράγωνος ' + n * n + ' + τρίγωνος ' + (n - 1) * n / 2 + ' = ' + fmt(v) + '.';
      else t = F.n.replace(/οι$/, 'ος') + ' με ν = ' + n + ': ' + (n > 1 ? parts.join(' + ') + ' = ' : '') + fmt(v) + ' ψήφοι.' + (gnom && type !== 'pent' ? ' Κάθε γνώμονας έχει ' + F.g + ' ψήφους.' : '');
      say(inf, t);
      var h = '<tr><th>ν</th>', r1 = '<tr><th>' + F.n + '</th>', r2 = '<tr><th>γνώμονας</th>';
      for (k = 1; k <= 8; k++) { h += '<th>' + k + '</th>'; r1 += '<td>' + fmt(F.f(k)) + '</td>'; r2 += '<td>' + F.gn(k) + '</td>'; }
      tb.innerHTML = h + '</tr>' + r1 + '</tr>' + r2 + '</tr>';
      ql.textContent = 'Χωρίς να σχεδιάσεις: πόσες ψήφοι έχει ο ' + F.n.toLowerCase().replace(/οι$/, 'ος') + ' αριθμός για ν = 20; ';
      qi.value = ''; say(qr, '');
    }
    function check() {
      var a = num(qi.value), v = FIG[type].f(20);
      if (a == null) return say(qr, 'Γράψε έναν αριθμό.', 'warn');
      if (a === v) say(qr, '✓ Σωστά: ' + v + '. Βρήκες έναν κανόνα που δουλεύει για κάθε ν: αυτό είναι γενίκευση.', 'ok');
      else say(qr, 'Όχι ακόμη. Δοκίμασε τον κανόνα σου πρώτα σε μικρά ν που βλέπεις στον πίνακα (π.χ. ν = 3, ν = 4).', 'warn');
    }
    draw();
  }

  /* =====================================================================
     2. ΕΠΑΝΑΛΑΜΒΑΝΟΜΕΝΑ ΜΟΤΙΒΑ
     ===================================================================== */
  function token(g, t, x, y, s) {
    var p = t.split(':'), sh = p[0], c = p[1] || COL.ink, r = s * 0.38;
    if (sh === 'c') sv('circle', { cx: x, cy: y, r: r, fill: c }, g);
    else if (sh === 's') sv('rect', { x: x - r, y: y - r, width: 2 * r, height: 2 * r, rx: 3, fill: c }, g);
    else if (sh === 't') sv('polygon', { points: [x, y - r * 1.1, x + r * 1.1, y + r * 0.8, x - r * 1.1, y + r * 0.8].join(','), fill: c }, g);
    else if (sh === 'h') sv('path', { d: 'M' + x + ',' + (y + r) + ' C' + (x - 2 * r) + ',' + (y - 0.2 * r) + ' ' + (x - 0.6 * r) + ',' + (y - 1.6 * r) + ' ' + x + ',' + (y - 0.5 * r) + ' C' + (x + 0.6 * r) + ',' + (y - 1.6 * r) + ' ' + (x + 2 * r) + ',' + (y - 0.2 * r) + ' ' + x + ',' + (y + r) + 'Z', fill: c }, g);
  }
  function tokName(t) {
    var p = t.split(':'), sh = { c: 'κύκλος', s: 'τετράγωνο', t: 'τρίγωνο', h: 'καρδιά' }[p[0]];
    var c = { '#d1495b': 'κόκκινο', '#2e86ab': 'μπλε', '#e9a03b': 'κίτρινο', '#2f7a4a': 'πράσινο', '#6a4c93': 'μωβ' }[p[1]] || '';
    if (p[0] === 'c') c = { 'κόκκινο': 'κόκκινος', 'μπλε': 'μπλε', 'κίτρινο': 'κίτρινος', 'πράσινο': 'πράσινος', 'μωβ': 'μωβ' }[c] || c;
    if (p[0] === 'h') c = { 'κόκκινο': 'κόκκινη', 'μπλε': 'μπλε', 'κίτρινο': 'κίτρινη', 'πράσινο': 'πράσινη', 'μωβ': 'μωβ' }[c] || c;
    return (c ? c + ' ' : '') + sh;
  }
  var R = '#d1495b', B = '#2e86ab', Y = '#e9a03b', G = '#2f7a4a';
  var UNITS = [
    ['c:' + R, 'c:' + B],
    ['c:' + R, 'c:' + B, 'c:' + B],
    ['t:' + Y, 's:' + B, 'c:' + R],
    ['s:' + G, 's:' + G, 't:' + Y, 'h:' + R],
    ['h:' + R, 'c:' + B, 'c:' + B, 't:' + Y, 's:' + G]
  ];
  function RepApp(root) {
    var u = 1, showU = false, pos = 0, streak = 0;
    var b1 = bar(root); el('span', 'kt-small', 'Μοτίβο:', b1);
    var ub = UNITS.map(function (U, i) { return btn(b1, String(i + 1), 'Μοτίβο με μονάδα ' + U.length + ' στοιχείων', function () { u = i; draw(); newQ(); }); });
    chk(b1, ' Δείξε τη μονάδα που επαναλαμβάνεται', function (v) { showU = v; draw(); });
    var svg = board(660, 110, root, 'Επαναλαμβανόμενο μοτίβο');
    var goal = el('div', 'kt-goal', '', root), opts = el('div', 'kt-bar', null, root), inf = info(root);
    var b2 = bar(root); btn(b2, '➜ Νέα ερώτηση', null, newQ);
    function draw() {
      ub.forEach(function (b, i) { b.classList.toggle('on', i === u); });
      clear(svg); var U = UNITS[u], L = U.length, s = 40;
      for (var k = 0; k < 14; k++) {
        var x = 25 + k * 45;
        if (showU && Math.floor(k / L) % 2 === 0) sv('rect', { x: x - 21, y: 8, width: 43, height: 64, fill: '#f6f1e7' }, svg);
        token(svg, U[k % L], x, 40, s);
        txt(svg, x, 96, String(k + 1), { s: 12, c: '#5d6470' });
      }
      txt(svg, 650, 46, '…', { s: 22, a: 'end' });
    }
    function newQ() {
      var U = UNITS[u]; pos = 20 + Math.floor(Math.random() * 130);
      goal.textContent = 'Τι θα βρίσκεται στη θέση ' + pos + ';';
      opts.innerHTML = ''; say(inf, '');
      var seen = {};
      U.forEach(function (t) {
        if (seen[t]) return; seen[t] = 1;
        var b = btn(opts, '', tokName(t), function () { answer(t); }, 'tool-btn al-tok');
        var s = sv('svg', { viewBox: '0 0 30 30', width: 30, height: 30 }, b); token(s, t, 15, 16, 30);
        b.setAttribute('aria-label', tokName(t));
      });
    }
    function answer(t) {
      var U = UNITS[u], L = U.length, r = pos % L, q = Math.floor(pos / L), right = U[(pos - 1) % L];
      var why = pos + ' = ' + q + ' · ' + L + ' + ' + r + ': η μονάδα έχει ' + L + ' στοιχεία, άρα ' + (r === 0 ? 'η θέση ' + pos + ' είναι το τελευταίο στοιχείο της ' + q + 'ης μονάδας.' : 'μετά από ' + q + ' ολόκληρες μονάδες είμαστε στο ' + r + 'ο στοιχείο της επόμενης.');
      if (t === right) { streak++; say(inf, '✓ Σωστά: ' + tokName(right) + '. ' + why + (streak >= 3 ? ' (' + streak + ' σωστές στη σειρά!)' : ''), 'ok'); }
      else { streak = 0; say(inf, 'Όχι. ' + why + ' Δοκίμασε να βρεις πρώτα ποιο στοιχείο είναι στη θέση 10, μετά στη θέση 20.', 'warn'); }
    }
    draw(); newQ();
  }

  /* =====================================================================
     3. ΑΥΞΑΝΟΜΕΝΑ ΜΟΤΙΒΑ (σπιρτόξυλα, κύβοι, τραπέζια)
     ===================================================================== */
  function stick(g, x1, y1, x2, y2, c) { sv('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: c, 'stroke-width': 4, 'stroke-linecap': 'round' }, g); sv('circle', { cx: x2, cy: y2, r: 2.6, fill: '#a33' }, g); }
  function cell(g, x, y, s, c) { sv('rect', { x: x, y: y, width: s - 1, height: s - 1, rx: 2, fill: c, stroke: '#fff', 'stroke-width': 1 }, g); }
  var PATS = {
    match: {
      n: 'Τετράγωνα με σπιρτόξυλα', u: 'σπιρτόξυλα', un: ['σπιρτόξυλο', 'σπιρτόξυλα'], q: 'Πόσα σπιρτόξυλα', f: function (n) { return 3 * n + 1; },
      words: ['Ξεκινάμε με 1 σπιρτόξυλο και βάζουμε 3 για κάθε τετράγωνο.', 'Βάζουμε 4 σπιρτόξυλα για κάθε τετράγωνο.', 'Κάθε βήμα έχει 1 σπιρτόξυλο παραπάνω από το προηγούμενο.'],
      views: [{ f: '1 + 3ν', w: 'ένα κάθετο στην αρχή (κόκκινο) και 3 για κάθε τετράγωνο (μπλε)' }, { f: '4 + 3(ν − 1)', w: 'το πρώτο τετράγωνο ολόκληρο (κόκκινο) και 3 για καθένα από τα υπόλοιπα ν − 1 (μπλε)' }, { f: 'ν + ν + (ν + 1)', w: 'ν πάνω (κόκκινα), ν κάτω (πράσινα) και ν + 1 κάθετα (μπλε)' }],
      size: function (n) { return [n, 1]; },
      draw: function (g, n, x, y, s, v) {
        for (var k = 0; k < n; k++) {
          var X = x + k * s, cT, cB, cR, cL;
          if (v === 0) { cT = cB = cR = COL.blue; cL = COL.red; }
          else if (v === 1) { cT = cB = cR = k === 0 ? COL.red : COL.blue; cL = COL.red; }
          else if (v === 2) { cT = COL.red; cB = COL.green; cR = cL = COL.blue; }
          else { cT = cB = cR = cL = '#b07a3a'; }
          if (k === 0) stick(g, X, y + s, X, y, cL);
          stick(g, X, y, X + s, y, cT); stick(g, X, y + s, X + s, y + s, cB); stick(g, X + s, y + s, X + s, y, cR);
        }
      }
    },
    L: {
      n: 'Γωνίες με κύβους', u: 'κύβους', un: ['κύβος', 'κύβοι'], q: 'Πόσους κύβους', f: function (n) { return 2 * n + 1; },
      words: ['Μία γωνία στη μέση και ν κύβοι σε κάθε σκέλος.', 'Κάθε βήμα έχει 2 κύβους για κάθε ν.', 'Διπλασιάζουμε τους κύβους σε κάθε βήμα.'],
      views: [{ f: '2ν + 1', w: 'ο γωνιακός κύβος (κόκκινος) και ν κύβοι σε κάθε σκέλος (μπλε και πράσινοι)' }, { f: '(ν + 1) + ν', w: 'μια στήλη ν + 1 κύβων (κόκκινη) και ν κύβοι οριζόντια (μπλε)' }],
      size: function (n) { return [n + 1, n + 1]; },
      draw: function (g, n, x, y, s, v) {
        for (var k = 0; k <= n; k++) cell(g, x, y + k * s, s, v === 0 ? (k === n ? COL.red : COL.blue) : v === 1 ? COL.red : COL.gold);
        for (k = 1; k <= n; k++) cell(g, x + k * s, y + n * s, s, v === 0 ? COL.green : v === 1 ? COL.blue : COL.gold);
      }
    },
    cross: {
      n: 'Σταυροί με κύβους', u: 'κύβους', un: ['κύβος', 'κύβοι'], q: 'Πόσους κύβους', f: function (n) { return 4 * n + 1; },
      words: ['Ένας κύβος στο κέντρο και ν κύβοι σε καθένα από τα 4 χέρια.', 'Κάθε βήμα έχει 4 κύβους περισσότερους από το ν.', 'Κάθε βήμα έχει 5 κύβους για κάθε ν.'],
      views: [{ f: '4ν + 1', w: 'το κέντρο (κόκκινο) και 4 χέρια με ν κύβους το καθένα' }, { f: '(2ν + 1) + 2ν', w: 'μια κάθετη στήλη 2ν + 1 κύβων (κόκκινη) και 2ν κύβοι οριζόντια (μπλε)' }],
      size: function (n) { return [2 * n + 1, 2 * n + 1]; },
      draw: function (g, n, x, y, s, v) {
        var arm = [COL.blue, COL.green, COL.gold, COL.violet];
        cell(g, x + n * s, y + n * s, s, v === 2 ? COL.gold : COL.red);
        for (var k = 1; k <= n; k++) {
          cell(g, x + n * s, y + (n - k) * s, s, v === 0 ? arm[0] : v === 1 ? COL.red : COL.gold);
          cell(g, x + n * s, y + (n + k) * s, s, v === 0 ? arm[1] : v === 1 ? COL.red : COL.gold);
          cell(g, x + (n - k) * s, y + n * s, s, v === 0 ? arm[2] : v === 1 ? COL.blue : COL.gold);
          cell(g, x + (n + k) * s, y + n * s, s, v === 0 ? arm[3] : v === 1 ? COL.blue : COL.gold);
        }
      }
    },
    table: {
      n: 'Τραπέζια και καρέκλες', u: 'καρέκλες', un: ['καρέκλα', 'καρέκλες'], q: 'Πόσες καρέκλες', f: function (n) { return 2 * n + 2; },
      words: ['Δύο καρέκλες για κάθε τραπέζι και από μία στις δύο άκρες.', 'Τέσσερις καρέκλες για κάθε τραπέζι.', 'Όσα τα τραπέζια, τόσες και οι καρέκλες, συν 2.'],
      views: [{ f: '2ν + 2', w: 'δύο για κάθε τραπέζι, πάνω και κάτω (μπλε), και δύο στις άκρες (κόκκινες)' }, { f: '2(ν + 1)', w: 'δύο σειρές (μπλε πάνω, πράσινη κάτω) από ν + 1 καρέκλες, αν «σπρώξουμε» τις ακριανές' }, { f: '4 + 2(ν − 1)', w: 'το πρώτο τραπέζι με 4 καρέκλες (κόκκινες) και 2 για καθένα από τα υπόλοιπα (μπλε)' }],
      size: function (n) { return [n + 1, 2]; },
      draw: function (g, n, x, y, s, v) {
        var w = s, h = s * 0.9; x += s * 0.5;
        sv('rect', { x: x, y: y + s * 0.55, width: n * w, height: h, rx: 4, fill: '#d9c3a0', stroke: '#8a6524' }, g);
        for (var k = 1; k < n; k++) sv('line', { x1: x + k * w, y1: y + s * 0.55, x2: x + k * w, y2: y + s * 0.55 + h, stroke: '#8a6524' }, g);
        function ch(cx, cy, c) { sv('circle', { cx: cx, cy: cy, r: s * 0.2, fill: c }, g); }
        for (k = 0; k < n; k++) {
          var cT = v === 0 ? COL.blue : v === 1 ? COL.blue : (k === 0 ? COL.red : COL.blue);
          var cB = v === 0 ? COL.blue : v === 1 ? COL.green : (k === 0 ? COL.red : COL.blue);
          if (v === 3) cT = cB = COL.gray;
          ch(x + k * w + w / 2, y + s * 0.3, cT); ch(x + k * w + w / 2, y + s * 0.8 + h, cB);
        }
        var cE = v === 0 || v === 2 ? COL.red : v === 1 ? null : COL.gray;
        ch(x - s * 0.3, y + s * 0.55 + h / 2, cE || COL.blue); ch(x + n * w + s * 0.3, y + s * 0.55 + h / 2, cE || COL.green);
      }
    },
    stair: {
      n: 'Σκάλες με κύβους', u: 'κύβους', un: ['κύβος', 'κύβοι'], q: 'Πόσους κύβους', f: function (n) { return n * (n + 1) / 2; },
      words: ['Η στήλη ν έχει ν κύβους: 1 + 2 + … + ν.', 'Κάθε βήμα έχει 2 κύβους περισσότερους από το προηγούμενο.', 'Το βήμα ν έχει ν · ν κύβους.'],
      views: [{ f: '1 + 2 + 3 + … + ν', w: 'κάθε στήλη με άλλο χρώμα: η στήλη ν έχει ν κύβους' }, { f: 'ν(ν + 1)/2', w: 'δύο ίδιες σκάλες (κόκκινη και μπλε) κάνουν ορθογώνιο ν × (ν + 1)' }],
      size: function (n) { return [n, n + 1]; },
      draw: function (g, n, x, y, s, v) {
        var cs = [COL.red, COL.blue, COL.gold, COL.green, COL.violet];
        for (var c = 1; c <= n; c++) for (var r = 0; r <= n; r++) {
          var X = x + (c - 1) * s, Y = y + (n - r) * s;
          if (r < c) cell(g, X, Y, s, v === 0 ? cs[(c - 1) % 5] : v === 1 ? COL.red : COL.gold);
          else if (v === 1) cell(g, X, Y, s, COL.blue);
        }
      }
    }
  };
  function GrowApp(root) {
    var mode = root.getAttribute('data-mode') || 'd', keys = (root.getAttribute('data-pats') || 'match,L,cross,table').split(',');
    var key = keys[0], view = -1, big = 5;
    var b1 = bar(root), sel = el('select', null, null, el('label', null, 'Μοτίβο: ', b1));
    keys.forEach(function (k) { el('option', null, PATS[k].n, sel).value = k; });
    var bV = btn(b1, '👁 Μια ματιά στο μοτίβο', 'Χρωματίζει το μοτίβο με έναν τρόπο να το «δεις»', function () { view = (view + 1) % PATS[key].views.length; draw(); });
    btn(b1, 'Χωρίς χρώματα', null, function () { view = -1; draw(); });
    var svg = board(680, 200, root, 'Τα τρία πρώτα βήματα του μοτίβου');
    var vinf = info(root);
    var b2 = bar(root); var rg = range(b2, 'Δες το βήμα', 1, 12, big, function (v) { big = v; drawBig(); });
    var svg2 = board(680, 230, root, 'Ένα βήμα του μοτίβου');
    var tb = el('table', 'kt-table', null, root);
    var tasks = el('div', null, null, root);
    sel.addEventListener('change', function () { key = sel.value; view = -1; draw(); buildTasks(); });
    function place(g, P, n, W, H, X0, Y0, v) {
      var sz = P.size(n), s = Math.min(36, (W - 10) / sz[0], (H - 10) / sz[1]);
      if (key === 'match') s = Math.min(44, (W - 20) / sz[0]);
      if (key === 'table') s = Math.min(40, (W - 20) / sz[0]);
      var w = sz[0] * s, h = sz[1] * s, x = X0 + (W - w) / 2, y = Y0 + (H - h) / 2;
      if (key === 'match') { y = Y0 + (H - s) / 2; }
      if (key === 'table') { y = Y0 + (H - s * 2.2) / 2; }
      P.draw(g, n, x, y, s, v);
    }
    function draw() {
      var P = PATS[key]; clear(svg);
      for (var k = 1; k <= 3; k++) {
        var X0 = (k - 1) * 226 + 4;
        place(svg, P, k, 218, 160, X0, 4, view < 0 ? 3 : view);
        txt(svg, X0 + 109, 190, 'Βήμα ' + k + ' · ' + P.f(k) + ' ' + P.un[P.f(k) === 1 ? 0 : 1], { s: 13, w: 600 });
      }
      bV.textContent = view < 0 ? '👁 Μια ματιά στο μοτίβο' : '👁 Άλλη ματιά (' + (view + 1) + ' από ' + P.views.length + ')';
      if (view < 0) say(vinf, 'Πώς μεγαλώνει το μοτίβο; Τι μένει ίδιο και τι αλλάζει από βήμα σε βήμα;');
      else say(vinf, 'Ματιά ' + (view + 1) + ': ' + P.views[view].w + (mode === 'd' ? '.' : '. Γενικός όρος: ' + P.views[view].f + '.'));
      var h = '<tr><th>Βήμα ν</th>', r = '<tr><th>' + P.un[1] + '</th>';
      for (k = 1; k <= 6; k++) { h += '<th>' + k + '</th>'; r += '<td>' + P.f(k) + '</td>'; }
      tb.innerHTML = h + '<th>…</th><th>10</th><th>ν</th></tr>' + r + '<td>…</td><td>?</td><td>?</td></tr>';
      drawBig();
    }
    function drawBig() { var P = PATS[key]; clear(svg2); place(svg2, P, big, 660, 195, 10, 4, view < 0 ? 3 : view); txt(svg2, 340, 222, 'Βήμα ' + big + ': ' + P.f(big) + ' ' + P.un[P.f(big) === 1 ? 0 : 1], { s: 14, w: 700 }); }
    function buildTasks() {
      var P = PATS[key]; tasks.innerHTML = '';
      // 1. πρόβλεψη
      var q1 = el('div', 'kt-bar', null, tasks); el('span', null, P.q + ' χρειάζεται το βήμα 10; ', q1);
      var i1 = inp(q1, 'αριθμός', 80), r1;
      btn(q1, 'Έλεγχος', null, function () { var a = num(i1.value); if (a === P.f(10)) say(r1, '✓ Σωστά: ' + P.f(10) + '.', 'ok'); else say(r1, a == null ? 'Γράψε έναν αριθμό.' : 'Όχι ακόμη. Μην «μετράς» βήμα βήμα· σκέψου τι μένει ίδιο σε κάθε βήμα και τι προστίθεται.', 'warn'); });
      r1 = info(tasks);
      if (mode === 'd') {
        el('div', 'kt-goal', 'Ποιος κανόνας περιγράφει το μοτίβο;', tasks);
        var q2 = el('div', 'kt-bar', null, tasks), r2;
        shuffle(P.words.map(function (w, i) { return [w, i]; })).forEach(function (o) {
          btn(q2, o[0], null, function () {
            if (o[1] === 0) say(r2, '✓ Ναι! Αυτός ο κανόνας δουλεύει για κάθε βήμα. Δοκίμασέ τον στο βήμα 3: ' + P.f(3) + '.', 'ok');
            else say(r2, 'Δοκίμασε τον κανόνα στο βήμα 2 και στο βήμα 3. Βγαίνουν ' + P.f(2) + ' και ' + P.f(3) + ';', 'warn');
          }, 'tool-btn al-wide');
        });
        r2 = info(tasks);
      } else {
        var q3 = el('div', 'kt-bar', null, tasks); el('span', null, null, q3).innerHTML = 'Γενικός όρος: α<sub>ν</sub> = ';
        var i3 = inp(q3, 'π.χ. 5ν + 2', 160), r3;
        btn(q3, 'Έλεγχος', null, function () {
          var f = compile(i3.value);
          if (!f) return say(r3, 'Δεν καταλαβαίνω την έκφραση. Γράψε π.χ. 3ν + 1 ή 3(ν − 1) + 4. Το ν γράφεται και ως n.', 'warn');
          for (var n = 1; n <= 30; n++) { var a = f(n), b = P.f(n); if (Math.abs(a - b) > 1e-9) return say(r3, '✗ Για ν = ' + n + ' ο τύπος σου δίνει ' + fmt(a) + ', ενώ το μοτίβο έχει ' + b + '. ' + (n === 1 ? 'Ξεκίνα από το πρώτο βήμα.' : n === 2 ? 'Για ν = 1 όμως ταιριάζει!' : 'Για ν = 1 έως ' + (n - 1) + ' όμως ταιριάζει!'), 'warn'); }
          say(r3, '✓ Σωστά για κάθε ν που δοκίμασα (1 έως 30). Ισοδύναμες γραφές: ' + P.views.map(function (v) { return v.f; }).join(' = ') + '. Πατώντας «Μια ματιά» βλέπεις από πού βγαίνει η καθεμιά.', 'ok');
        });
        r3 = info(tasks);
        var X = 0; for (var t = 0; t < 50 && !X; t++) { var m = 15 + Math.floor(Math.random() * 40); X = P.f(m) === P.f(m) ? m : 0; }
        var q4 = el('div', 'kt-bar', null, tasks); el('span', null, 'Αντίστροφα: ποιο βήμα χρειάζεται ακριβώς ' + P.f(X) + ' ' + P.u + '; ', q4);
        var i4 = inp(q4, 'βήμα', 70), r4;
        btn(q4, 'Έλεγχος', null, function () { var a = num(i4.value); if (a === X) say(r4, '✓ Σωστά: το βήμα ' + X + '. Έλυσες μια εξίσωση: ' + P.views[0].f.replace(/ν/g, 'ν') + ' = ' + P.f(X) + '.', 'ok'); else say(r4, a == null ? 'Γράψε έναν αριθμό.' : 'Όχι. Το βήμα ' + a + ' έχει ' + P.f(a) + '. Σκέψου: τι πρέπει να γίνει το ν ώστε ο τύπος να δώσει ' + P.f(X) + ';', 'warn'); });
        r4 = info(tasks);
      }
    }
    draw(); buildTasks();
  }

  /* =====================================================================
     4. ΠΡΟΟΔΟΙ
     ===================================================================== */
  function SeqApp(root) {
    var kind = 'a', a1 = 2, w = 3, lam = 2, n = 8, gauss = false;
    var b1 = bar(root);
    var tA = btn(b1, 'Αριθμητική πρόοδος', null, function () { kind = 'a'; sync(); }), tG = btn(b1, 'Γεωμετρική πρόοδος', null, function () { kind = 'g'; sync(); });
    var b2 = bar(root);
    range(b2, 'α₁ =', -5, 10, a1, function (v) { a1 = v; draw(); });
    var rw = range(b2, 'ω =', -4, 6, w, function (v) { w = v; draw(); });
    var LAM = [-2, -1, 0.5, 1, 1.5, 2, 3];
    var rl = range(b2, 'λ =', 0, LAM.length - 1, 5, function (v) { lam = LAM[v]; rl.out.textContent = fmt(lam); draw(); });
    rl.out.textContent = '2';
    range(b2, 'ν =', 1, 15, n, function (v) { n = v; draw(); });
    var b3 = bar(root); var cg = chk(b3, ' Το τέχνασμα του Gauss (άθροισμα)', function (v) { gauss = v; draw(); });
    var svg = board(680, 280, root, 'Οι όροι της προόδου ως ράβδοι');
    var inf = info(root), inf2 = info(root);
    function sync() { tA.classList.toggle('on', kind === 'a'); tG.classList.toggle('on', kind === 'g'); rw.parentNode.style.display = kind === 'a' ? '' : 'none'; rl.parentNode.style.display = kind === 'g' ? '' : 'none'; cg.parentNode.style.display = kind === 'a' ? '' : 'none'; draw(); }
    function term(k) { return kind === 'a' ? a1 + (k - 1) * w : a1 * Math.pow(lam, k - 1); }
    function draw() {
      clear(svg);
      var T = [], S = 0, k; for (k = 1; k <= n; k++) { T.push(term(k)); S += term(k); }
      var useG = gauss && kind === 'a' && T.every(function (t) { return t >= 0; });
      var hi = Math.max(0, Math.max.apply(null, T)), lo = Math.min(0, Math.min.apply(null, T));
      if (useG) hi = T[0] + T[n - 1];
      if (hi === lo) hi = lo + 1;
      var H = 220, top = 20, sc = H / (hi - lo), y0 = top + hi * sc, bw = Math.min(40, 620 / n);
      sv('line', { x1: 30, y1: y0, x2: 670, y2: y0, stroke: '#888', 'stroke-width': 1 }, svg);
      for (k = 0; k < n; k++) {
        var x = 40 + k * (620 / n) + (620 / n - bw) / 2, t = T[k], y = t >= 0 ? y0 - t * sc : y0, h = Math.abs(t) * sc;
        sv('rect', { x: x, y: y, width: bw, height: Math.max(h, 0.5), fill: COL.red, rx: 2 }, svg);
        if (useG) { var t2 = T[n - 1 - k]; sv('rect', { x: x, y: y - t2 * sc, width: bw, height: t2 * sc, fill: COL.blue, rx: 2, opacity: 0.85 }, svg); }
        if (n <= 12) txt(svg, x + bw / 2, t >= 0 ? y - 4 - (useG ? T[n - 1 - k] * sc : 0) : y + h + 13, fmt(t), { s: 11 });
        txt(svg, x + bw / 2, 274, String(k + 1), { s: 11, c: '#5d6470' });
      }
      var list = T.map(fmt).join(', ');
      if (kind === 'a') {
        sayH(inf, 'Όροι: ' + list + ' · διαφορά ω = ' + fmt(w) + ' · αν = α₁ + (ν − 1)ω = ' + fmt(a1) + ' + ' + (n - 1) + '·' + fmt(w) + ' = ' + fmt(T[n - 1]) + '.');
        if (useG) sayH(inf2, 'Gauss: γράφουμε το άθροισμα και ανάποδα (μπλε). Κάθε στήλη έχει ύψος α₁ + αν = ' + fmt(T[0] + T[n - 1]) + ', άρα 2Sν = ν(α₁ + αν) = ' + n + '·' + fmt(T[0] + T[n - 1]) + ' και Sν = ' + fmt(S) + '.', 'ok');
        else sayH(inf2, 'Άθροισμα Sν = ' + fmt(S) + (gauss ? ' (το τέχνασμα σχεδιάζεται όταν όλοι οι όροι είναι μη αρνητικοί).' : '. Πώς θα το βρεις χωρίς να προσθέσεις έναν έναν; Ενεργοποίησε το τέχνασμα του Gauss.'));
      } else {
        sayH(inf, 'Όροι: ' + list + ' · λόγος λ = ' + fmt(lam) + ' · αν = α₁·λ^(ν − 1) = ' + fmt(T[n - 1]) + '.');
        sayH(inf2, 'Άθροισμα Sν = ' + fmt(S) + '. ' + (lam === 1 ? 'Με λ = 1 όλοι οι όροι είναι ίσοι.' : 'Τύπος: Sν = α₁(λ^ν − 1)/(λ − 1) = ' + fmt(a1 * (Math.pow(lam, n) - 1) / (lam - 1)) + '.') + (Math.abs(lam) < 1 ? ' Με |λ| < 1 οι όροι μικραίνουν και το άθροισμα «σταθεροποιείται».' : ''));
      }
    }
    sync();
  }

  /* =====================================================================
     5. ΜΕΘΟΔΟΣ ΤΩΝ ΔΙΑΦΟΡΩΝ
     ===================================================================== */
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
  function Fr(n, d) { d = d || 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return { n: n / g, d: d / g }; }
  function fAdd(a, b) { return Fr(a.n * b.d + b.n * a.d, a.d * b.d); }
  function fMul(a, b) { return Fr(a.n * b.n, a.d * b.d); }
  function fStr(f) { return f.d === 1 ? String(f.n) : f.n + '/' + f.d; }
  function polyFit(vals, deg) { // πολυώνυμο βαθμού deg που περνά από (1,v1)…(deg+1,…): Lagrange με κλάσματα
    var c = []; for (var i = 0; i <= deg; i++) c.push(Fr(0));
    for (var j = 0; j <= deg; j++) {
      var p = [Fr(1)], den = 1;
      for (var m = 0; m <= deg; m++) if (m !== j) {
        var q = []; for (i = 0; i <= p.length; i++) q.push(Fr(0));
        for (i = 0; i < p.length; i++) { q[i + 1] = fAdd(q[i + 1], p[i]); q[i] = fAdd(q[i], fMul(p[i], Fr(-(m + 1)))); }
        p = q; den *= (j - m);
      }
      for (i = 0; i <= deg; i++) c[i] = fAdd(c[i], fMul(p[i], Fr(vals[j], den)));
    }
    return c;
  }
  function polyStr(c) {
    var s = '';
    for (var i = c.length - 1; i >= 0; i--) {
      var f = c[i]; if (f.n === 0) continue;
      var neg = f.n < 0, a = Fr(Math.abs(f.n), f.d), coef = fStr(a), mon = i === 0 ? '' : i === 1 ? 'ν' : 'ν' + (i === 2 ? '²' : '³');
      if (i > 0 && coef === '1') coef = '';
      else if (i > 0 && a.d !== 1) coef = '(' + coef + ')';
      s += (s ? (neg ? ' − ' : ' + ') : (neg ? '−' : '')) + coef + mon;
    }
    return s || '0';
  }
  function DiffApp(root) {
    var b1 = bar(root); el('span', null, 'Ακολουθία: ', b1);
    var i1 = inp(b1, 'π.χ. 1, 4, 9, 16, 25', 260);
    btn(b1, 'Υπολόγισε διαφορές', null, run, 'tool-btn on');
    var b2 = bar(root); el('span', 'kt-small', 'Έτοιμες:', b2);
    ['3, 7, 11, 15, 19, 23', '1, 4, 9, 16, 25, 36', '1, 3, 6, 10, 15, 21', '2, 6, 12, 20, 30, 42', '1, 8, 27, 64, 125, 216', '1, 2, 4, 8, 16, 32, 64'].forEach(function (s) { btn(b2, s, null, function () { i1.value = s; run(); }); });
    var out = el('div', null, null, root), inf = info(root);
    var ORD = ['', 'πρώτες', 'δεύτερες', 'τρίτες', 'τέταρτες', 'πέμπτες', 'έκτες'];
    function run() {
      var v = i1.value.split(/[;,\s]+/).filter(Boolean).map(num);
      if (v.length < 3 || v.some(function (x) { return x == null; })) { out.innerHTML = ''; return say(inf, 'Γράψε τουλάχιστον 3 αριθμούς χωρισμένους με κόμμα.', 'warn'); }
      var rows = [v], deg = -1;
      while (rows[rows.length - 1].length > 1) {
        var last = rows[rows.length - 1];
        if (last.every(function (x) { return x === last[0]; })) { deg = rows.length - 1; break; }
        var d = []; for (var i = 1; i < last.length; i++) d.push(last[i] - last[i - 1]); rows.push(d);
      }
      var h = '<table class="kt-table al-diff">';
      rows.forEach(function (r, k) {
        h += '<tr><th>' + (k === 0 ? 'όροι' : (ORD[k] || k + 'ες') + ' διαφορές') + '</th>';
        for (var j = 0; j < k; j++) h += '<td class="al-pad"></td>';
        r.forEach(function (x, j) { h += '<td colspan="2"' + (k === deg ? ' class="al-const"' : '') + '>' + fmt(x) + '</td>'; if (j < r.length - 1) h += ''; });
        h += '</tr>';
      });
      out.innerHTML = h + '</table>';
      if (deg < 0) return say(inf, 'Οι διαφορές δεν γίνονται σταθερές μέσα στους όρους που έδωσες. Ίσως δεν είναι πολυωνυμική ακολουθία (κοίτα τους λόγους: μήπως είναι γεωμετρική πρόοδος;).', 'warn');
      if (deg === 0) return say(inf, 'Όλοι οι όροι είναι ίσοι: σταθερή ακολουθία αν = ' + fmt(v[0]) + '.', 'ok');
      if (v.some(function (x) { return x !== Math.round(x); })) return say(inf, 'Οι ' + ORD[deg] + ' διαφορές είναι σταθερές: πρόταση για πολυώνυμο βαθμού ' + deg + '.', 'ok');
      var c = polyFit(v, deg);
      sayH(inf, 'Οι ' + ORD[deg] + (deg === 1 ? ' διαφορές είναι σταθερές (αριθμητική πρόοδος)' : ' διαφορές είναι σταθερές') + ' → εικασία: πολυώνυμο βαθμού ' + deg + ', αν = ' + polyStr(c) + '. Προσοχή: είναι εικασία από ' + v.length + ' όρους· για βεβαιότητα χρειάζεται απόδειξη.', 'ok');
    }
  }

  /* =====================================================================
     6. ΝΤΟΜΙΝΟ ΤΗΣ ΕΠΑΓΩΓΗΣ
     ===================================================================== */
  function DominoApp(root) {
    var N = 12, timer = null;
    var SC = [
      { t: 'Βάση και βήμα', first: 1, gap: 0, push: 1, msg: 'Πέφτουν όλα. Ρίξαμε το 1ο (βάση) και κάθε πεσμένο ρίχνει το επόμενο (επαγωγικό βήμα). Έτσι δουλεύει η μαθηματική επαγωγή.' },
      { t: 'Βήμα χωρίς βάση', first: 0, gap: 0, push: 1, msg: 'Δεν πέφτει κανένα! Το επαγωγικό βήμα («αν πέσει ένα, πέφτει το επόμενο») είναι σωστό, αλλά κανείς δεν ξεκίνησε την αλυσίδα. Η βάση χρειάζεται.' },
      { t: 'Βάση με «κενό»', first: 1, gap: 5, push: 1, msg: 'Σταμάτησαν στο 5ο: ανάμεσα στο 5ο και στο 6ο το βήμα δεν ισχύει. Το επαγωγικό βήμα πρέπει να ισχύει για κάθε ν, όχι για «τα περισσότερα».' },
      { t: 'Ξεκινάμε από το 3ο', first: 3, gap: 0, push: 1, msg: 'Πέφτουν όλα από το 3ο και μετά: η πρόταση αποδεικνύεται για κάθε ν ≥ 3. Η βάση δεν είναι πάντα το ν = 1.' }
    ];
    var b1 = bar(root);
    var bs = SC.map(function (s, i) { return btn(b1, s.t, null, function () { run(i); }); });
    var svg = board(680, 170, root, 'Ντόμινο σε σειρά');
    var inf = info(root);
    function draw(fallen, sc) {
      clear(svg);
      sv('line', { x1: 10, y1: 140, x2: 670, y2: 140, stroke: '#8a6524', 'stroke-width': 2 }, svg);
      for (var k = 1; k <= N; k++) {
        var x = 20 + (k - 1) * 53, a = fallen[k] || 0;
        var g = sv('g', { transform: 'rotate(' + (a * 62) + ' ' + (x + 12) + ' 140)' }, svg);
        sv('rect', { x: x, y: 60, width: 12, height: 80, rx: 2, fill: a ? COL.red : COL.blue }, g);
        txt(svg, x + 6, 160, String(k), { s: 12, c: '#5d6470' });
        if (sc && sc.gap === k) txt(svg, x + 36, 50, '✕', { s: 18, c: COL.red, w: 700 });
      }
      if (sc && sc.first) txt(svg, 20 + (sc.first - 1) * 53 + 6, 40, '👉', { s: 20 });
    }
    function run(i) {
      clearInterval(timer); var sc = SC[i], f = {}, k = 0, cur = sc.first;
      bs.forEach(function (b, j) { b.classList.toggle('on', j === i); });
      say(inf, '…'); draw(f, sc);
      if (!sc.first) { setTimeout(function () { say(inf, sc.msg, 'warn'); }, 500); return; }
      timer = setInterval(function () {
        k += 0.25; f[cur] = Math.min(1, (f[cur] || 0) + 0.25);
        if (f[cur] >= 1) { if (cur === sc.gap || cur >= N) { clearInterval(timer); say(inf, sc.msg, i === 2 ? 'warn' : 'ok'); } else cur++; }
        draw(f, sc);
      }, 40);
    }
    draw({}, null); say(inf, 'Διάλεξε ένα σενάριο. Τι χρειάζεται για να πέσουν όλα τα ντόμινο;');
  }

  /* =====================================================================
     7. ΟΙ ΠΑΓΙΔΕΣ ΤΗΣ ΓΕΝΙΚΕΥΣΗΣ (κύκλος του Moser, πολυώνυμο του Euler)
     ===================================================================== */
  function C(n, k) { if (k > n) return 0; var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; }
  function isPrime(x) { if (x < 2) return false; for (var d = 2; d * d <= x; d++) if (x % d === 0) return false; return true; }
  function factor(x) { var f = []; for (var d = 2; d * d <= x; d++) while (x % d === 0) { f.push(d); x /= d; } if (x > 1) f.push(x); return f.join(' · '); }
  function TrapApp(root) {
    var b0 = bar(root), tM = btn(b0, 'Ο κύκλος του Moser', null, function () { show(0); }), tE = btn(b0, 'Το πολυώνυμο του Euler', null, function () { show(1); });
    var pM = el('div', null, null, root), pE = el('div', null, null, root);
    // Moser
    var n = 1, ANG = [0.3, 1.25, 2.05, 2.9, 3.6, 4.45, 5.15, 5.85];
    var bm = bar(pM); range(bm, 'Σημεία στον κύκλο:', 1, 8, n, function (v) { n = v; dM(); });
    var sM = board(680, 300, pM, 'Κύκλος με σημεία και όλες τις χορδές');
    var iM = info(pM), tbM = el('table', 'kt-table', null, pM);
    function dM() {
      clear(sM); var cx = 170, cy = 150, R = 125, P = [];
      sv('circle', { cx: cx, cy: cy, r: R, fill: '#f6f1e7', stroke: COL.ink, 'stroke-width': 2 }, sM);
      for (var i = 0; i < n; i++) P.push([cx + R * Math.cos(ANG[i]), cy - R * Math.sin(ANG[i])]);
      for (i = 0; i < n; i++) for (var j = i + 1; j < n; j++) sv('line', { x1: P[i][0], y1: P[i][1], x2: P[j][0], y2: P[j][1], stroke: COL.blue, 'stroke-width': 1.6 }, sM);
      P.forEach(function (p) { sv('circle', { cx: p[0], cy: p[1], r: 5, fill: COL.red }, sM); });
      var reg = C(n, 4) + C(n, 2) + 1;
      txt(sM, 470, 110, n + ' σημεία', { s: 16, w: 700 });
      txt(sM, 470, 145, reg + ' περιοχές', { s: 22, w: 700, c: COL.red });
      txt(sM, 470, 180, 'εικασία «διπλασιάζεται»: ' + Math.pow(2, n - 1), { s: 14, c: '#5d6470' });
      say(iM, n < 6 ? 'Μέχρι εδώ οι περιοχές διπλασιάζονται: 1, 2, 4, 8, 16… Θα συνεχίσει έτσι;' : '✗ Με ' + n + ' σημεία οι περιοχές είναι ' + reg + ', όχι ' + Math.pow(2, n - 1) + '. Πέντε επιβεβαιώσεις δεν αποδεικνύουν έναν κανόνα!', n < 6 ? '' : 'warn');
      var h = '<tr><th>σημεία</th>', a = '<tr><th>περιοχές</th>', b = '<tr><th>2<sup>ν−1</sup></th>';
      for (i = 1; i <= 8; i++) { h += '<th>' + i + '</th>'; a += '<td>' + (i <= n ? C(i, 4) + C(i, 2) + 1 : '?') + '</td>'; b += '<td>' + Math.pow(2, i - 1) + '</td>'; }
      tbM.innerHTML = h + '</tr>' + a + '</tr>' + b + '</tr>';
    }
    // Euler
    var m = 0, be = bar(pE); range(be, 'ν =', 0, 45, m, function (v) { m = v; dE(); });
    var iE = el('div', 'al-big', null, pE), iE2 = info(pE), tbE = el('div', 'al-grid', null, pE);
    function dE() {
      var v = m * m + m + 41, p = isPrime(v);
      iE.textContent = 'ν² + ν + 41 = ' + m + '² + ' + m + ' + 41 = ' + v;
      say(iE2, p ? 'Ο ' + v + ' είναι πρώτος.' + (m < 39 ? ' Συνέχισε: είναι πάντα πρώτος;' : '') : '✗ Ο ' + v + ' δεν είναι πρώτος: ' + v + ' = ' + factor(v) + '. Ο κανόνας δούλεψε για ν = 0, 1, …, 39 (40 φορές!) και μετά απέτυχε.', p ? 'ok' : 'warn');
      tbE.innerHTML = '';
      for (var k = 0; k <= 45; k++) { var x = k * k + k + 41, c = el('span', isPrime(x) ? 'al-pr' : 'al-np', String(x), tbE); c.title = 'ν = ' + k; if (k > m) c.classList.add('al-hide'); }
    }
    function show(i) { tM.classList.toggle('on', i === 0); tE.classList.toggle('on', i === 1); pM.style.display = i ? 'none' : ''; pE.style.display = i ? '' : 'none'; }
    dM(); dE(); show(0);
  }

  /* =====================================================================
     8. ΑΠΟΔΕΙΞΕΙΣ ΒΗΜΑ ΒΗΜΑ
     ===================================================================== */
  function ProofApp(root) {
    var D = data(root); if (!D || !D.length) return;
    var cur = 0, step = 0, phase = 0, errs = 0;
    var b1 = bar(root), sel = el('select', null, null, el('label', null, 'Απόδειξη: ', b1));
    D.forEach(function (p, i) { el('option', null, (i + 1) + '. ' + p.t.replace(/<[^>]+>/g, ''), sel).value = String(i); });
    btn(b1, '⟲ Από την αρχή', null, function () { start(cur); });
    btn(b1, '💡 Δείξε το επόμενο', 'Συμπληρώνει το τρέχον βήμα (μετράει ως βοήθεια)', reveal);
    var head = el('div', 'al-pfhead', null, root);
    var tbl = el('table', 'k4-twocol al-pftbl', null, root);
    var q = el('div', 'al-pfq', null, root), opts = el('div', 'al-opts', null, root), inf = info(root);
    sel.addEventListener('change', function () { start(+sel.value); });
    function start(i) { cur = i; step = 0; phase = 0; errs = 0; render(); }
    function render() {
      var P = D[cur];
      head.innerHTML = ''; el('div', null, null, head).innerHTML = '<b>' + P.t + '</b>' + (P.k ? ' <em>(' + P.k + ')</em>' : '');
      if (P.g) hel('div', null, 'Δεδομένα: ' + P.g, head);
      hel('div', null, 'Ζητούμενο: ' + P.z, head);
      tbl.innerHTML = '<tr><th>#</th><th>Ισχυρισμός</th><th>Αιτιολόγηση</th></tr>';
      for (var k = 0; k < P.s.length; k++) {
        if (k > step || (k === step && phase === 0)) break;
        var tr = el('tr', null, null, tbl); el('td', null, String(k + 1), tr); hel('td', null, P.s[k].c[0], tr);
        hel('td', null, k < step ? P.s[k].r[0] : '…', tr);
      }
      opts.innerHTML = '';
      if (step >= P.s.length) {
        q.textContent = ''; sayR(inf, '✓ Μπράβο! Η απόδειξη ολοκληρώθηκε' + (errs ? ' με ' + errs + (errs === 1 ? ' λάθος επιλογή.' : ' λάθος επιλογές.') : ' χωρίς κανένα λάθος!') + (P.end ? ' ' + P.end : ''), 'ok');
        return;
      }
      var S = P.s[step], list = phase === 0 ? S.c : S.r;
      q.textContent = 'Βήμα ' + (step + 1) + ' · ' + (phase === 0 ? 'Ποιος είναι ο επόμενος ισχυρισμός;' : 'Γιατί ισχύει αυτό;');
      shuffle(list.map(function (o, i) { return [o, i]; })).forEach(function (o) {
        var bb = hbtn(opts, o[0], function () {
          if (o[1] === 0) { if (phase === 0) phase = 1; else { phase = 0; step++; } say(inf, ''); render(); }
          else { errs++; var fb = (phase === 0 ? S.cf : S.rf) || {}; sayR(inf, fb[o[1]] || (phase === 0 ? 'Αυτό δεν είναι το επόμενο βήμα. Τι έχουμε ήδη και τι θέλουμε να φτάσουμε;' : 'Αυτή η αιτιολόγηση δεν στηρίζει τον ισχυρισμό. Ποιος κανόνας ή ποιο προηγούμενο βήμα τον δικαιολογεί;'), 'warn'); }
        }); bb.setAttribute('data-i', o[1]);
      });
    }
    function reveal() { var P = D[cur]; if (step >= P.s.length) return; errs++; if (phase === 0) phase = 1; else { phase = 0; step++; } render(); }
    start(0);
  }

  /* =====================================================================
     9. GEOGEBRA
     ===================================================================== */
  var ggbS = 0, ggbQ = [];
  function loadGGB(ok, fail) {
    if (window.GGBApplet) return ok();
    ggbQ.push([ok, fail]); if (ggbS === 1) return; ggbS = 1;
    var sc = document.createElement('script'); sc.src = 'https://www.geogebra.org/apps/deployggb.js';
    sc.onload = function () { ggbS = 2; ggbQ.splice(0).forEach(function (q) { q[0](); }); };
    sc.onerror = function () { ggbS = 0; sc.remove(); ggbQ.splice(0).forEach(function (q) { q[1](); }); };
    document.head.appendChild(sc);
  }
  var ggbN = 0;
  function GgbApp(root) {
    var D = data(root); if (!D || !D.length) return;
    var id = 'alggb' + (++ggbN), api = null, cur = 0;
    var b1 = bar(root), sel = el('select', null, null, el('label', null, 'Φύλλο: ', b1));
    D.forEach(function (t, i) { el('option', null, (i + 1) + '. ' + t.n, sel).value = String(i); });
    var bOpen = btn(b1, '▶ Άνοιγμα του GeoGebra', 'Φορτώνει το GeoGebra από το geogebra.org (χρειάζεται σύνδεση)', start, 'tool-btn on');
    var b3 = bar(root); b3.style.display = 'none';
    btn(b3, '💡 Βοήθεια', null, function () { say(inf, '💡 ' + D[cur].h); });
    btn(b3, '⟲ Από την αρχή', null, function () { task(cur); });
    btn(b3, '💾 Αποθήκευση .ggb', 'Κατεβάζει το φύλλο ως αρχείο GeoGebra', save);
    var goal = el('div', 'kt-goal', D[0].d, root);
    var cmd = el('details', 'al-cmds', null, root); el('summary', null, 'Οι εντολές του φύλλου (μπορείς να τις γράψεις και μόνος σου στη γραμμή εισαγωγής)', cmd); var pre = el('pre', null, null, cmd);
    var host = el('div', 'k4-ggbhost', null, root), box = el('div', null, null, host); box.id = id;
    var ph = el('div', 'k4-ggbph', null, host);
    ph.innerHTML = '<b>Το GeoGebra δεν έχει φορτωθεί ακόμη.</b><br>Πάτα «▶ Άνοιγμα του GeoGebra». Χρειάζεται σύνδεση στο διαδίκτυο. Χωρίς σύνδεση, γράψε τις εντολές του φύλλου σε ένα GeoGebra εγκατεστημένο στον υπολογιστή σου.';
    var inf = info(root);
    function showCmds() { pre.textContent = D[cur].c.join('\n'); goal.textContent = D[cur].d; }
    function start() {
      bOpen.disabled = true; bOpen.textContent = '⏳ Φόρτωση…';
      loadGGB(function () {
        var w = Math.max(320, Math.min(920, host.clientWidth || 760));
        new window.GGBApplet({ appName: 'classic', width: w, height: 540, perspective: 'AG', language: 'el', showToolBar: true, showAlgebraInput: true, algebraInputPosition: 'bottom', showMenuBar: false, showResetIcon: false, enableShiftDragZoom: true, enableRightClick: true, errorDialogsActive: false, useBrowserForJS: false, allowStyleBar: true, borderColor: '#e1dbcf', id: id + 'api',
          appletOnLoad: function (a) { api = a; ph.style.display = 'none'; b3.style.display = ''; bOpen.style.display = 'none'; task(cur); } }, true).inject(id);
      }, function () {
        bOpen.disabled = false; bOpen.textContent = '▶ Δοκίμασε ξανά';
        say(inf, 'Το GeoGebra δεν φορτώθηκε (χρειάζεται διαδίκτυο). Μπορείς να γράψεις τις εντολές του φύλλου στο geogebra.org/classic.', 'warn');
      });
    }
    function task(i) {
      cur = i; showCmds(); var t = D[i]; if (!api) return;
      api.newConstruction(); var bx = t.b || [-1, 11, -2, 30];
      api.setCoordSystem(bx[0], bx[1], bx[2], bx[3]); api.setAxesVisible(true, true); api.setGridVisible(!!t.grid);
      t.c.forEach(function (c) { api.evalCommand(c); });
      say(inf, t.d);
    }
    function save() {
      if (!api) return;
      var b = atob(api.getBase64()), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
      var a = document.createElement('a'), url = URL.createObjectURL(new Blob([u], { type: 'application/vnd.geogebra.file' }));
      a.href = url; a.download = (root.getAttribute('data-set') || 'algevra') + '_' + (cur + 1) + '.ggb'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 500);
      say(inf, 'Το φύλλο αποθηκεύτηκε ως αρχείο .ggb.', 'ok');
    }
    sel.addEventListener('change', function () { task(+sel.value); });
    showCmds();
  }

  /* =====================================================================
     10. ΓΡΗΓΟΡΟ ΤΕΣΤ (ανασκόπηση)
     ===================================================================== */
  function QuizApp(root) {
    var D = data(root); if (!D) return; var score = 0, done = 0;
    D.forEach(function (Q, qi) {
      var card = el('div', 'al-qcard', null, root); hel('div', 'al-qq', (qi + 1) + '. ' + Q.q, card);
      var o = el('div', 'al-opts', null, card), r = info(card), ans = false;
      shuffle(Q.o.map(function (t, i) { return [t, i]; })).forEach(function (x) {
        var bb = hbtn(o, x[0], function () {
          if (x[1] === 0) { if (!ans) { score++; } sayR(r, '✓ ' + (Q.w || 'Σωστά.'), 'ok'); }
          else sayR(r, '✗ Όχι. ' + (Q.f && Q.f[x[1]] ? Q.f[x[1]] : 'Ξαναδιάβασε την ερώτηση.'), 'warn');
          if (!ans) { ans = true; done++; if (done === D.length) say(tot, 'Βαθμολογία με την πρώτη προσπάθεια: ' + score + ' / ' + D.length + '.', score >= D.length - 1 ? 'ok' : ''); }
        }); bb.setAttribute('data-i', x[1]);
      });
    });
    var tot = info(root);
  }

  /* =====================================================================
     ΚΕΦΑΛΑΙΟ 2 · Η ΙΣΟΤΗΤΑ ΩΣ ΖΥΓΑΡΙΑ
     ===================================================================== */
  function compileX(src) { return compile(String(src).replace(/[xχXΧ]/g, 'n')); }
  function frS(f) { // μεικτός αριθμός
    if (f.d === 1) return String(f.n);
    var w = Math.floor(f.n / f.d), r = f.n - w * f.d;
    return (w ? w + ' ' : '') + r + '/' + f.d;
  }
  function egypt(f) { // αιγυπτιακά κλάσματα (άπληστος αλγόριθμος) για το κλασματικό μέρος
    var w = Math.floor(f.n / f.d), p = f.n - w * f.d, q = f.d, out = [];
    if (w) out.push(String(w));
    var g = 0;
    while (p > 0 && g++ < 8) { var c = Math.ceil(q / p); out.push('1/' + c); var t = Fr(p * c - q, q * c); p = t.n; q = t.d; }
    return out.join(' + ');
  }

  /* ---------- Η μέθοδος της λανθασμένης θέσης ---------- */
  var FP = [
    { t: 'Πάπυρος Rhind, πρόβλημα 24: «Ένας σωρός και το 1/7 του κάνουν 19.»', parts: [[1, 1], [1, 7]], r: 19, g: 7 },
    { t: 'Πάπυρος Rhind, πρόβλημα 25: «Ένας σωρός και το 1/2 του κάνουν 16.»', parts: [[1, 1], [1, 2]], r: 16, g: 2 },
    { t: 'Πάπυρος Rhind, πρόβλημα 26: «Ένας σωρός και το 1/4 του κάνουν 15.»', parts: [[1, 1], [1, 4]], r: 15, g: 4 },
    { t: 'Πάπυρος Rhind, πρόβλημα 27: «Ένας σωρός και το 1/5 του κάνουν 21.»', parts: [[1, 1], [1, 5]], r: 21, g: 5 },
    { t: 'Ένας σωρός, τα 2/3 του, το 1/2 του και το 1/7 του κάνουν 37 (Rhind 31).', parts: [[1, 1], [2, 3], [1, 2], [1, 7]], r: 37, g: 42 }
  ];
  function FpApp(root) {
    var cur = 0;
    var b1 = bar(root), sel = el('select', null, null, el('label', null, 'Πρόβλημα: ', b1));
    FP.forEach(function (p, i) { el('option', null, (i + 1) + '. ' + p.t.replace(/«|»/g, '').slice(0, 60) + '…', sel).value = String(i); });
    var goal = el('div', 'kt-goal', '', root);
    var b2 = bar(root); el('span', null, 'Βάλε μια «λανθασμένη θέση» (δοκιμαστική τιμή για τον σωρό): ', b2);
    var gi = inp(b2, 'π.χ. 7', 70); btn(b2, 'Δοκίμασε', null, run, 'tool-btn on');
    var hint = el('div', 'kt-small', '', root);
    var svg = board(680, 120, root, 'Σύγκριση του αποτελέσματος της δοκιμής με το ζητούμενο');
    var out = el('div', null, null, root), inf = info(root);
    var b3 = bar(root); el('span', null, 'Η απάντησή σου για τον σωρό: ', b3); var ai = inp(b3, 'π.χ. 16 5/8', 110); btn(b3, 'Έλεγχος', null, chkA);
    var inf2 = info(root);
    function coef(P) { var c = Fr(0); P.parts.forEach(function (q) { c = fAdd(c, Fr(q[0], q[1])); }); return c; }
    function show() {
      var P = FP[cur]; goal.textContent = P.t; gi.value = ''; ai.value = ''; out.innerHTML = ''; clear(svg); say(inf, ''); say(inf2, '');
      hint.textContent = 'Συμβουλή του γραφέα: διάλεξε έναν αριθμό που διαιρείται εύκολα με όλους τους παρονομαστές (π.χ. ' + P.g + ').';
    }
    function run() {
      var P = FP[cur], g = num(gi.value);
      if (g == null || g <= 0 || g !== Math.round(g) || g > 1000) return say(inf, 'Γράψε έναν θετικό ακέραιο.', 'warn');
      var parts = P.parts.map(function (q) { return fMul(Fr(g), Fr(q[0], q[1])); }), tot = Fr(0);
      parts.forEach(function (p) { tot = fAdd(tot, p); });
      var h = '<table class="kt-table"><tr><th>μέρος</th>' + P.parts.map(function (q) { return '<th>' + (q[0] === q[1] ? 'ο σωρός' : q[0] + '/' + q[1]) + '</th>'; }).join('') + '<th>σύνολο</th></tr>';
      h += '<tr><th>με σωρό ' + g + '</th>' + parts.map(function (p) { return '<td>' + frS(p) + '</td>'; }).join('') + '<td><b>' + frS(tot) + '</b></td></tr></table>';
      var fac = Fr(P.r * tot.d, tot.n), ans = fMul(Fr(g), fac);
      h += '<p class="kt-small">1. Με σωρό ' + g + ' βγαίνει ' + frS(tot) + ', όχι ' + P.r + '. 2. Πόσες φορές χωράει το ' + frS(tot) + ' στο ' + P.r + '; ' + P.r + ' : ' + frS(tot) + ' = <b>' + frS(fac) + '</b>. 3. Ο σωρός πρέπει να μεγαλώσει (ή να μικρύνει) τόσες φορές.</p>';
      out.innerHTML = h;
      clear(svg); var mx = Math.max(P.r, tot.n / tot.d), sc = 560 / mx;
      sv('rect', { x: 90, y: 18, width: tot.n / tot.d * sc, height: 30, rx: 4, fill: COL.blue }, svg); txt(svg, 80, 38, 'δοκιμή', { a: 'end' }); txt(svg, 96 + tot.n / tot.d * sc, 38, frS(tot), { a: 'start', w: 700 });
      sv('rect', { x: 90, y: 66, width: P.r * sc, height: 30, rx: 4, fill: COL.red }, svg); txt(svg, 80, 86, 'ζητούμενο', { a: 'end' }); txt(svg, 96 + P.r * sc, 86, String(P.r), { a: 'start', w: 700 });
      if (fac.n === fac.d) say(inf, '✓ Πέτυχες κατευθείαν τη σωστή τιμή!', 'ok');
      else say(inf, 'Τώρα πολλαπλασίασε τη δοκιμαστική τιμή ' + g + ' επί ' + frS(fac) + ' και γράψε την απάντησή σου.');
      root._ans = ans;
    }
    function parseMixed(s) {
      s = String(s).trim().replace(/[−–]/g, '-').replace(',', '.');
      var m = /^(\d+)\s+(\d+)\/(\d+)$/.exec(s); if (m) return (+m[1]) + (+m[2]) / (+m[3]);
      m = /^(\d+)\/(\d+)$/.exec(s); if (m) return (+m[1]) / (+m[2]);
      return num(s);
    }
    function chkA() {
      var P = FP[cur], c = coef(P), ans = Fr(P.r * c.d, c.n), v = parseMixed(ai.value);
      if (v == null) return say(inf2, 'Γράψε αριθμό, κλάσμα (π.χ. 133/8) ή μεικτό (π.χ. 16 5/8).', 'warn');
      if (Math.abs(v - ans.n / ans.d) < 1e-6) say(inf2, '✓ Σωστά: ' + frS(ans) + (ans.d === 1 ? '' : ' = ' + egypt(ans) + ' σε αιγυπτιακά κλάσματα') + '. Επαλήθευση: ' + P.parts.map(function (q) { return frS(fMul(ans, Fr(q[0], q[1]))); }).join(' + ') + ' = ' + P.r + '.', 'ok');
      else say(inf2, 'Όχι. Επαλήθευσε: με σωρό ' + fmt(v) + ' το σύνολο βγαίνει ' + fmt(v * c.n / c.d) + ', όχι ' + P.r + '.', 'warn');
    }
    sel.addEventListener('change', function () { cur = +sel.value; show(); });
    show();
  }

  /* ---------- Η ζυγαριά ---------- */
  var BAL = {
    d: [[1, 3, 0, 8], [2, 1, 0, 9], [3, 2, 0, 14], [2, 5, 0, 11], [4, 0, 0, 12], [3, 4, 0, 19]],
    g: [[3, 2, 0, 11], [5, 3, 2, 12], [4, 1, 1, 13], [2, 7, 1, 10], [6, 2, 3, 17], [3, 8, 1, 14]]
  };
  function BalApp(root) {
    var mode = root.getAttribute('data-mode') || 'd', PZ = BAL[mode], cur = 0, L, R, xv, hist, open = false, steps;
    var X = mode === 'd' ? '□' : 'x';
    var b0 = bar(root); el('span', 'kt-small', 'Ζυγαριά:', b0);
    var pb = PZ.map(function (p, i) { return btn(b0, String(i + 1), null, function () { cur = i; reset(); }); });
    var svg = board(680, 300, root, 'Ζυγαριά με δύο δίσκους');
    var eqd = el('div', 'al-big', '', root);
    var b1 = bar(root); el('span', 'kt-small', 'Και στους δύο δίσκους:', b1);
    btn(b1, '− 1', 'Βγάλε ένα βαρίδι 1 και από τους δύο δίσκους', function () { act('both', 'u', -1); });
    btn(b1, '+ 1', 'Πρόσθεσε ένα βαρίδι 1 και στους δύο δίσκους', function () { act('both', 'u', 1); });
    btn(b1, '− ' + X, 'Βγάλε ένα κουτάκι και από τους δύο δίσκους', function () { act('both', 'x', -1); });
    btn(b1, '÷ Μοίρασε', 'Αν αριστερά υπάρχουν μόνο κουτάκια και δεξιά μόνο βαρίδια, μοίρασε και τους δύο δίσκους στον ίδιο αριθμό ομάδων', share);
    var b2 = bar(root); el('span', 'kt-small', 'Μόνο σε έναν δίσκο:', b2);
    btn(b2, '− 1 αριστερά', null, function () { act('L', 'u', -1); });
    btn(b2, '− 1 δεξιά', null, function () { act('R', 'u', -1); });
    btn(b2, '↶ Αναίρεση', null, undo);
    btn(b2, '🎁 Άνοιξε τα κουτάκια', 'Δείξε πόσο ζυγίζει κάθε κουτάκι', function () { open = !open; draw(); });
    var inf = info(root), logEl = el('div', 'al-log', null, root);
    var b3 = bar(root); el('span', null, 'Ή μάντεψε: πόσο ζυγίζει κάθε κουτάκι; ', b3); var gi = inp(b3, 'αριθμός', 70); btn(b3, 'Δοκίμασε', null, guess);
    var inf2 = info(root);
    function eqStr(a, b) {
      function side(s) { var p = []; if (s.x) p.push((s.x === 1 ? '' : s.x) + X); if (s.u || !s.x) p.push(String(s.u)); return p.join(' + '); }
      return side(a) + ' = ' + side(b);
    }
    function reset() {
      var p = PZ[cur]; L = { x: p[0], u: p[1] }; R = { x: p[2], u: p[3] }; xv = (p[3] - p[1]) / (p[0] - p[2]);
      hist = []; open = false; steps = [eqStr(L, R)]; gi.value = ''; say(inf2, '');
      pb.forEach(function (b, i) { b.classList.toggle('on', i === cur); });
      say(inf, 'Η ζυγαριά ισορροπεί. Βρες πόσο ζυγίζει ένα κουτάκι, κρατώντας την σε ισορροπία. Στόχος: ένα κουτάκι μόνο του στον έναν δίσκο.'); draw();
    }
    function wt(s) { return s.x * xv + s.u; }
    function save() { hist.push([{ x: L.x, u: L.u }, { x: R.x, u: R.u }, steps.slice()]); }
    function undo() { if (!hist.length) return; var h = hist.pop(); L = h[0]; R = h[1]; steps = h[2]; say(inf, 'Αναίρεση.'); draw(); }
    function act(where, what, d) {
      var sides = where === 'both' ? [L, R] : [where === 'L' ? L : R];
      if (sides.some(function (s) { return s[what] + d < 0; })) return say(inf, 'Δεν υπάρχει ' + (what === 'x' ? 'κουτάκι' : 'βαρίδι') + ' για να βγει' + (where === 'both' ? ' και από τους δύο δίσκους.' : '.'), 'warn');
      save(); sides.forEach(function (s) { s[what] += d; });
      var bal = Math.abs(wt(L) - wt(R)) < 1e-9;
      if (bal) steps.push(eqStr(L, R));
      draw();
      if (!bal) say(inf, '⚠ Η ζυγαριά έγειρε! Άλλαξες μόνο τον έναν δίσκο, οπότε οι δύο πλευρές δεν ζυγίζουν πια το ίδιο. Πάτα «Αναίρεση».', 'warn');
      else check();
    }
    function share() {
      var lOnly = L.u === 0 && R.x === 0 && L.x > 0, rOnly = R.u === 0 && L.x === 0 && R.x > 0;
      if (!lOnly && !rOnly) return say(inf, 'Για να μοιράσεις, πρέπει στον έναν δίσκο να υπάρχουν μόνο κουτάκια και στον άλλον μόνο βαρίδια.', 'warn');
      var k = lOnly ? L.x : R.x, u = lOnly ? R.u : L.u;
      if (k === 1) return say(inf, 'Υπάρχει ήδη ένα μόνο κουτάκι.', 'warn');
      save();
      if (lOnly) { L.x = 1; R.u = u / k; } else { R.x = 1; L.u = u / k; }
      steps.push(eqStr(L, R)); draw();
      say(inf, 'Μοίρασες και τους δύο δίσκους σε ' + k + ' ίσες ομάδες και κράτησες μία: ' + u + ' : ' + k + ' = ' + fmt(u / k) + '.', ''); check();
    }
    function check() {
      if ((L.x === 1 && L.u === 0 && R.x === 0) || (R.x === 1 && R.u === 0 && L.x === 0))
        say(inf, '✓ Τα κατάφερες: ' + eqStr(L, R) + '. Κάθε κουτάκι ζυγίζει ' + fmt(xv) + '. Έκανες ' + (steps.length - 1) + ' βήματα. Πάτα «Άνοιξε τα κουτάκια» για επαλήθευση.', 'ok');
      else say(inf, 'Η ζυγαριά ισορροπεί: ' + eqStr(L, R) + '. Συνέχισε.');
    }
    function guess() {
      var g = num(gi.value); if (g == null) return say(inf2, 'Γράψε έναν αριθμό.', 'warn');
      var p = PZ[cur], l = p[0] * g + p[1], r = p[2] * g + p[3];
      var tx = 'Με ' + g + ' σε κάθε κουτάκι: αριστερά ' + p[0] + ' · ' + g + ' + ' + p[1] + ' = ' + fmt(l) + ', δεξιά ' + (p[2] ? p[2] + ' · ' + g + ' + ' : '') + p[3] + ' = ' + fmt(r) + '. ';
      if (Math.abs(l - r) < 1e-9) say(inf2, '✓ ' + tx + 'Ισορροπεί! Η λύση είναι ' + g + '.', 'ok');
      else say(inf2, tx + (l > r ? 'Βαραίνει αριστερά: δοκίμασε μικρότερο αριθμό.' : 'Βαραίνει δεξιά: δοκίμασε μεγαλύτερο αριθμό.'), 'warn');
    }
    function draw() {
      clear(svg);
      var d = wt(L) - wt(R), ang = Math.max(-14, Math.min(14, d * 2.2)), cx = 340, cy = 70, arm = 210;
      var rad = ang * Math.PI / 180, lx = cx - arm * Math.cos(rad), ly = cy + arm * Math.sin(rad), rx = cx + arm * Math.cos(rad), ry = cy - arm * Math.sin(rad);
      sv('polygon', { points: [cx, cy, cx - 34, 285, cx + 34, 285].join(','), fill: '#c9b48a' }, svg);
      sv('rect', { x: cx - 90, y: 282, width: 180, height: 10, rx: 4, fill: '#8a6524' }, svg);
      sv('line', { x1: lx, y1: ly, x2: rx, y2: ry, stroke: '#8a6524', 'stroke-width': 8, 'stroke-linecap': 'round' }, svg);
      sv('circle', { cx: cx, cy: cy, r: 8, fill: '#5d4a2a' }, svg);
      function pan(px, py, s) {
        var top = py + 70;
        sv('line', { x1: px, y1: py, x2: px - 85, y2: top, stroke: '#8a8f98', 'stroke-width': 1.5 }, svg);
        sv('line', { x1: px, y1: py, x2: px + 85, y2: top, stroke: '#8a8f98', 'stroke-width': 1.5 }, svg);
        sv('path', { d: 'M' + (px - 95) + ',' + top + ' Q' + px + ',' + (top + 26) + ' ' + (px + 95) + ',' + top + 'Z', fill: '#e1dbcf', stroke: '#8a6524', 'stroke-width': 2 }, svg);
        var items = [], i; for (i = 0; i < s.x; i++) items.push('x'); var uu = Math.round(s.u * 100) / 100, whole = Math.floor(uu); for (i = 0; i < whole; i++) items.push('u'); if (uu - whole > 1e-9) items.push('f');
        var per = 7, sz = 24;
        items.forEach(function (it, k) {
          var row = Math.floor(k / per), col = k % per, n = Math.min(per, items.length - row * per);
          var x = px - (n * (sz + 2)) / 2 + col * (sz + 2), y = top - 4 - (row + 1) * (sz + 2);
          if (it === 'x') { sv('rect', { x: x, y: y, width: sz, height: sz, rx: 3, fill: COL.blue }, svg); txt(svg, x + sz / 2, y + 17, open ? fmt(xv) : (mode === 'd' ? '?' : 'x'), { s: 13, c: '#fff', w: 700 }); }
          else if (it === 'u') { sv('circle', { cx: x + sz / 2, cy: y + sz / 2, r: sz / 2 - 1, fill: COL.gold }, svg); txt(svg, x + sz / 2, y + 17, '1', { s: 12, c: '#23262b', w: 700 }); }
          else { sv('circle', { cx: x + sz / 2, cy: y + sz / 2, r: sz / 3, fill: COL.gold, opacity: 0.7 }, svg); txt(svg, x + sz / 2, y + 16, fmt(uu - whole), { s: 9 }); }
        });
      }
      pan(lx, ly, L); pan(rx, ry, R);
      eqd.textContent = eqStr(L, R);
      logEl.innerHTML = '<b>Τα βήματά σου:</b> ' + steps.map(esc).join(' &nbsp;→&nbsp; ');
    }
    reset();
  }

  /* ---------- Λύνω βήμα βήμα (ισοδύναμες εξισώσεις) ---------- */
  function classify(src) {
    var p = String(src).split('='); if (p.length !== 2) return { err: 'Γράψε μία εξίσωση με ένα σύμβολο «=».' };
    var A = compileX(p[0]), B = compileX(p[1]); if (!A || !B) return { err: 'Δεν καταλαβαίνω κάποιο μέλος. Γράψε π.χ. 3x + 2 = 11 ή 2(x − 1) = x/2.' };
    var f = function (x) { return A(x) - B(x); }, f0 = f(0), f1 = f(1), f2 = f(2), f5 = f(5);
    if ([f0, f1, f2, f5].some(function (v) { return !isFinite(v); })) return { err: 'Η έκφραση δεν ορίζεται για κάποιες τιμές.' };
    var a = f1 - f0;
    if (Math.abs(f2 - 2 * f1 + f0) > 1e-7 || Math.abs(f5 - (f0 + 5 * a)) > 1e-7) return { err: 'Αυτή δεν είναι εξίσωση 1ου βαθμού (εμφανίζεται x², 1/x ή κάτι παρόμοιο).' };
    var isX = function (F) { return Math.abs(F(0)) < 1e-9 && Math.abs(F(1) - 1) < 1e-9 && Math.abs(F(2) - 2) < 1e-9; };
    var isC = function (F) { return Math.abs(F(0) - F(1)) < 1e-9 && Math.abs(F(0) - F(7)) < 1e-9; };
    var solvedForm = (isX(A) && isC(B)) || (isX(B) && isC(A));
    if (Math.abs(a) < 1e-12) return Math.abs(f0) < 1e-9 ? { type: 'all' } : { type: 'none' };
    return { type: 'one', x: -f0 / a, solved: solvedForm };
  }
  function descr(c) { return c.type === 'one' ? 'μοναδική λύση x = ' + fmt(c.x) : c.type === 'all' ? 'λύση κάθε αριθμό (ταυτότητα)' : 'καμία λύση (αδύνατη)'; }
  var EQS = ['5x + 3 = 2x + 12', '3(x − 2) = x + 4', 'x/2 + 3 = 7', '2(x + 1) − 3 = 5x − 10', '4x + 1 = 2(2x + 3)', '3(x + 2) = 3x + 6', 'x/3 + x/2 = 10'];
  function EqApp(root) {
    var start, cur, log = [];
    var b1 = bar(root), sel = el('select', null, null, el('label', null, 'Εξίσωση: ', b1));
    EQS.forEach(function (e, i) { el('option', null, e, sel).value = String(i); });
    el('option', null, 'Δική μου εξίσωση…', sel).value = 'own';
    var own = inp(b1, 'γράψε εξίσωση', 200); own.style.display = 'none';
    var bo = btn(b1, 'Ξεκίνα', null, function () { begin(own.value); }); bo.style.display = 'none';
    var logEl = el('ol', 'al-eqlog', null, root);
    var b2 = bar(root); el('span', null, 'Επόμενη ισοδύναμη εξίσωση: ', b2);
    var ni = inp(b2, 'π.χ. 3x + 3 = 12', 220); btn(b2, 'Έλεγχος', null, step, 'tool-btn on');
    var b3 = bar(root);
    btn(b3, 'Είναι αδύνατη', null, function () { claim('none'); }); btn(b3, 'Είναι ταυτότητα', null, function () { claim('all'); });
    btn(b3, '💡 Υπόδειξη', null, hint); btn(b3, '⟲ Από την αρχή', null, function () { begin(start); });
    var inf = info(root);
    ni.addEventListener('keydown', function (e) { if (e.key === 'Enter') step(); });
    function render() { logEl.innerHTML = log.map(function (l) { return '<li>' + esc(l.e) + (l.n ? ' <span class="kt-small">(' + esc(l.n) + ')</span>' : '') + '</li>'; }).join(''); }
    function begin(e) {
      var c = classify(e); if (c.err) return say(inf, c.err, 'warn');
      start = e; cur = c; log = [{ e: e }]; ni.value = ''; render();
      say(inf, 'Γράψε μια απλούστερη εξίσωση που έχει τις ίδιες λύσεις. Μπορείς να προσθέσεις ή να αφαιρέσεις το ίδιο και στα δύο μέλη, να πολλαπλασιάσεις ή να διαιρέσεις με τον ίδιο αριθμό ≠ 0, να κάνεις πράξεις σε ένα μέλος.');
    }
    function step() {
      var c = classify(ni.value); if (c.err) return say(inf, c.err, 'warn');
      var same = c.type === cur.type && (c.type !== 'one' || Math.abs(c.x - cur.x) < 1e-9);
      if (!same) return say(inf, '✗ Η νέα εξίσωση δεν είναι ισοδύναμη: έχει ' + descr(c) + ', ενώ η προηγούμενη έχει ' + descr(cur) + '. Κάποιο βήμα άλλαξε τις λύσεις. Έκανες κάτι μόνο στο ένα μέλος;', 'warn');
      log.push({ e: ni.value.trim(), n: 'ισοδύναμη ✓' }); ni.value = ''; render();
      if (c.solved) say(inf, '✓ Λύθηκε: x = ' + fmt(c.x) + ' σε ' + (log.length - 1) + ' βήματα. Επαλήθευση στην αρχική: ' + verify(c.x), 'ok');
      else if (c.type !== 'one') say(inf, 'Ισοδύναμη ✓. Παρατήρησε: το x έφυγε. Τι λέει αυτή η ισότητα; Πάτα «Είναι αδύνατη» ή «Είναι ταυτότητα».', '');
      else say(inf, 'Ισοδύναμη ✓. Συνέχισε μέχρι να μείνει μόνο το x στο ένα μέλος.', '');
    }
    function verify(x) { var p = start.split('='), A = compileX(p[0]), B = compileX(p[1]); return 'αριστερά ' + fmt(A(x)) + ', δεξιά ' + fmt(B(x)) + '.'; }
    function claim(t) {
      if (cur.type === t) say(inf, t === 'none' ? '✓ Σωστά: η εξίσωση είναι αδύνατη. Κάθε ισοδύναμη μορφή καταλήγει σε κάτι σαν 0x = 5, που δεν ισχύει για κανένα x.' : '✓ Σωστά: είναι ταυτότητα. Ισχύει για κάθε x, γιατί καταλήγει σε 0x = 0.', 'ok');
      else say(inf, 'Όχι. Αυτή η εξίσωση έχει ' + descr(cur) + '.', 'warn');
    }
    function hint() {
      if (cur.type !== 'one') return say(inf, '💡 Κάνε τις πράξεις και μάζεψε τα x στο ένα μέλος. Τι μένει;');
      say(inf, '💡 Ιδέες: βγάλε τις παρενθέσεις (επιμεριστική)· αν υπάρχουν παρονομαστές, πολλαπλασίασε όλα με το ΕΚΠ τους· αφαίρεσε και από τα δύο μέλη τα x του ενός μέλους· μετά απομόνωσε το x.');
    }
    sel.addEventListener('change', function () {
      var o = sel.value === 'own'; own.style.display = o ? '' : 'none'; bo.style.display = o ? '' : 'none';
      if (!o) begin(EQS[+sel.value]); else { log = []; render(); say(inf, 'Γράψε μια εξίσωση 1ου βαθμού με άγνωστο x και πάτα «Ξεκίνα».'); }
    });
    begin(EQS[0]);
  }

  /* ---------- Ταυτότητες με εμβαδά ---------- */
  function AreaApp(root) {
    var kind = 0, a = 5, b = 3;
    var NAMES = ['(α + β)²', '(α − β)²', '(α + β)(α − β)'];
    var b0 = bar(root); var kb = NAMES.map(function (n, i) { return btn(b0, n, null, function () { kind = i; draw(); }); });
    var b1 = bar(root); var ra = range(b1, 'α =', 2, 9, a, function (v) { a = v; if (b >= a) { b = a - 1; rb.value = b; rb.out.textContent = b; } draw(); });
    var rb = range(b1, 'β =', 1, 8, b, function (v) { b = Math.min(v, a - 1); rb.value = b; rb.out.textContent = b; draw(); });
    var svg = board(680, 330, root, 'Ταυτότητα με εμβαδά'), inf = info(root);
    function R(x, y, w, h, c, lab, op) { sv('rect', { x: x, y: y, width: w, height: h, fill: c, stroke: '#fff', 'stroke-width': 2, opacity: op || 1 }, svg); if (lab && w > 26 && h > 18) txt(svg, x + w / 2, y + h / 2 + 5, lab, { s: 13, c: '#fff', w: 700 }); }
    function draw() {
      kb.forEach(function (x, i) { x.classList.toggle('on', i === kind); }); clear(svg);
      var s = 280 / (a + (kind === 0 ? b : 0)), x0 = 40, y0 = 20;
      if (kind === 0) {
        R(x0, y0, a * s, a * s, COL.red, 'α²'); R(x0 + a * s, y0, b * s, a * s, COL.blue, 'αβ'); R(x0, y0 + a * s, a * s, b * s, COL.blue, 'αβ'); R(x0 + a * s, y0 + a * s, b * s, b * s, COL.gold, 'β²');
        sayH(inf, '(' + a + ' + ' + b + ')² = ' + (a + b) * (a + b) + ' και ' + a + '² + 2·' + a + '·' + b + ' + ' + b + '² = ' + a * a + ' + ' + 2 * a * b + ' + ' + b * b + ' = ' + (a * a + 2 * a * b + b * b) + '. Το τετράγωνο πλευράς α + β χωρίζεται σε α², β² και δύο ορθογώνια αβ.', 'ok');
      } else if (kind === 1) {
        var c = a - b;
        R(x0, y0, c * s, c * s, COL.red, '(α−β)²'); R(x0 + c * s, y0, b * s, c * s, COL.blue, '(α−β)β'); R(x0, y0 + c * s, c * s, b * s, COL.blue, '(α−β)β'); R(x0 + c * s, y0 + c * s, b * s, b * s, COL.gold, 'β²');
        sv('rect', { x: x0, y: y0, width: a * s, height: a * s, fill: 'none', stroke: COL.ink, 'stroke-width': 2 }, svg);
        sayH(inf, 'Το τετράγωνο α² = (α − β)² + 2(α − β)β + β². Άρα (α − β)² = α² − 2αβ + 2β² − β² = α² − 2αβ + β². Με α = ' + a + ', β = ' + b + ': ' + c * c + ' = ' + a * a + ' − ' + 2 * a * b + ' + ' + b * b + '.', 'ok');
      } else {
        var c2 = a - b;
        var t = 0.62 * s;
        R(x0, y0, c2 * t, a * t, COL.red, '(α−β)·α'); R(x0 + c2 * t, y0, b * t, c2 * t, COL.blue, '(α−β)β');
        sv('rect', { x: x0 + c2 * t, y: y0 + c2 * t, width: b * t, height: b * t, fill: '#fff', stroke: COL.gray, 'stroke-dasharray': '4 3' }, svg);
        txt(svg, x0 + c2 * t + b * t / 2, y0 + c2 * t + b * t / 2 + 4, 'β² κομμένο', { s: 11, c: '#5d6470' });
        txt(svg, x0 + a * t / 2, y0 + a * t + 22, 'α² − β²', { s: 14, w: 700 });
        var X2 = 360; R(X2, y0, c2 * t, a * t, COL.red, '(α−β)·α'); R(X2, y0 + a * t, c2 * t, b * t, COL.blue, '(α−β)β');
        txt(svg, X2 + c2 * t + 12, y0 + (a + b) * t / 2, 'ύψος α + β', { a: 'start', s: 13 });
        txt(svg, X2 + c2 * t / 2, y0 + (a + b) * t + 22, 'πλάτος α − β', { s: 13 });
        sayH(inf, 'Από το α² κόβουμε το β² και μετακινούμε τη μπλε λωρίδα από κάτω: γίνεται ορθογώνιο (α + β) × (α − β). Άρα (α + β)(α − β) = α² − β². Με α = ' + a + ', β = ' + b + ': ' + (a + b) + ' · ' + c2 + ' = ' + (a * a - b * b) + ' = ' + a * a + ' − ' + b * b + '.', 'ok');
      }
    }
    draw();
  }

  /* ---------- Ταυτότητα ή εξίσωση; ---------- */
  function IdApp(root) {
    var b1 = bar(root); var ia = inp(b1, 'π.χ. (x + 1)²', 180); el('span', null, ' = ', b1); var ib = inp(b1, 'π.χ. x² + 2x + 1', 180);
    btn(b1, 'Εξέτασε', null, run, 'tool-btn on');
    var b2 = bar(root); el('span', 'kt-small', 'Έτοιμα:', b2);
    [['(x + 1)²', 'x² + 2x + 1'], ['(x + 1)²', 'x² + 1'], ['(x − 3)(x + 3)', 'x² − 9'], ['2(x + 4)', '2x + 4'], ['x³ − 1', '(x − 1)(x² + x + 1)'], ['(x + 2)²', '4x + 4']].forEach(function (p) {
      btn(b2, p[0] + ' = ' + p[1], null, function () { ia.value = p[0]; ib.value = p[1]; run(); });
    });
    var inf = info(root), inf2 = info(root);
    function run() {
      var A = compileX(ia.value), B = compileX(ib.value);
      if (!A || !B) return say(inf, 'Γράψε δύο εκφράσεις με το x (π.χ. (x − 2)² και x² − 4x + 4).', 'warn');
      var bad = null, k;
      for (k = 0; k < 40; k++) { var x = (k < 6 ? k - 2 : Math.round((Math.random() * 20 - 10) * 100) / 100), d = A(x) - B(x); if (Math.abs(d) > 1e-7 * Math.max(1, Math.abs(A(x)))) { bad = x; break; } }
      if (bad == null) { say(inf, '✓ Τα δύο μέλη έδωσαν το ίδιο για 40 τιμές του x: πιθανότατα πρόκειται για ταυτότητα.', 'ok'); say(inf2, 'Προσοχή: ο έλεγχος δεν είναι απόδειξη. Για να το αποδείξεις, μετασχημάτισε το ένα μέλος στο άλλο. (Για πολυώνυμα βαθμού το πολύ ν όμως, αν συμφωνούν σε ν + 1 διαφορετικές τιμές, συμφωνούν παντού!)'); return; }
      var sols = [], f = function (x) { return A(x) - B(x); }, prev = f(-20), px = -20;
      for (var t = -20 + 0.01; t <= 20; t += 0.01) {
        var v = f(t);
        if (Math.abs(v) < 1e-12) { sols.push(t); }
        else if (prev * v < 0) { var lo = px, hi = t; for (var j = 0; j < 60; j++) { var m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; } sols.push((lo + hi) / 2); }
        prev = v; px = t;
      }
      var uniq = []; sols.forEach(function (s) { s = Math.round(s * 1000) / 1000; if (!uniq.some(function (u) { return Math.abs(u - s) < 1e-3; })) uniq.push(s); });
      say(inf, '✗ Δεν είναι ταυτότητα: για x = ' + fmt(bad) + ' αριστερά βγαίνει ' + fmt(A(bad)) + ' και δεξιά ' + fmt(B(bad)) + '.', 'warn');
      say(inf2, uniq.length ? 'Είναι εξίσωση: τα μέλη είναι ίσα μόνο για x ≈ ' + uniq.map(fmt).join(', ') + ' (από όσα βρέθηκαν στο διάστημα −20 έως 20).' : 'Τα δύο μέλη δεν βρέθηκαν ίσα για κανένα x από −20 έως 20.');
    }
  }

  /* ---------- Γραμμικό σύστημα 2×2 ---------- */
  var SYS = [
    { n: 'Παράδειγμα', c: [1, 1, 5, 1, -1, 1] },
    { n: 'Κότες και κουνέλια', c: [1, 1, 35, 2, 4, 94] },
    { n: 'Παράλληλες', c: [1, 2, 4, 2, 4, 3] },
    { n: 'Ίδια ευθεία', c: [1, -1, 2, 3, -3, 6] }
  ];
  function SysApp(root) {
    var c = SYS[0].c.slice();
    var b0 = bar(root); SYS.forEach(function (s) { btn(b0, s.n, null, function () { c = s.c.slice(); fill(); draw(); }); });
    var rows = [0, 1].map(function (r) {
      var b = bar(root), ins = [];
      ['x +', 'y =', ''].forEach(function (lab, k) { var i = inp(b, '', 56); i.type = 'number'; ins.push(i); i.addEventListener('input', function () { var v = num(i.value); if (v != null) { c[r * 3 + k] = v; draw(); } }); if (lab) el('span', null, lab, b); });
      el('span', 'kt-small', r === 0 ? '  (ευθεία ε₁, κόκκινη)' : '  (ευθεία ε₂, μπλε)', b);
      return ins;
    });
    var svg = board(680, 400, root, 'Οι δύο ευθείες του συστήματος'), inf = info(root), inf2 = info(root);
    function fill() { rows.forEach(function (ins, r) { ins.forEach(function (i, k) { i.value = c[r * 3 + k]; }); }); }
    function draw() {
      clear(svg);
      var a1 = c[0], b1 = c[1], c1 = c[2], a2 = c[3], b2 = c[4], c2 = c[5], D = a1 * b2 - a2 * b1, Dx = c1 * b2 - c2 * b1, Dy = a1 * c2 - a2 * c1;
      var cx0 = 0, cy0 = 0, span = 10;
      if (Math.abs(D) > 1e-12) { cx0 = Dx / D; cy0 = Dy / D; span = Math.max(8, Math.abs(cx0) * 0.7, Math.abs(cy0) * 0.7); cx0 = Math.round(cx0); cy0 = Math.round(cy0); }
      var W = 680, H = 400, sc = Math.min(W, H) / (2 * span), X = function (x) { return W / 2 + (x - cx0) * sc; }, Y = function (y) { return H / 2 - (y - cy0) * sc; };
      var step = Math.pow(10, Math.floor(Math.log(span) / Math.LN10)); if (span / step < 4) step /= 2;
      var xmin = cx0 - W / 2 / sc, xmax = cx0 + W / 2 / sc, ymin = cy0 - H / 2 / sc, ymax = cy0 + H / 2 / sc;
      for (var gx = Math.ceil(xmin / step) * step; gx <= xmax; gx += step) { sv('line', { x1: X(gx), y1: 0, x2: X(gx), y2: H, stroke: gx === 0 ? '#555' : '#e6e1d6', 'stroke-width': gx === 0 ? 1.5 : 1 }, svg); if (gx !== 0) txt(svg, X(gx), Y(0) + 14 > H - 4 ? H - 4 : Math.max(12, Y(0) + 14), fmt(gx), { s: 10, c: '#8a8f98' }); }
      for (var gy = Math.ceil(ymin / step) * step; gy <= ymax; gy += step) { sv('line', { x1: 0, y1: Y(gy), x2: W, y2: Y(gy), stroke: gy === 0 ? '#555' : '#e6e1d6', 'stroke-width': gy === 0 ? 1.5 : 1 }, svg); if (gy !== 0) txt(svg, Math.min(W - 14, Math.max(14, X(0) - 14)), Y(gy) + 4, fmt(gy), { s: 10, c: '#8a8f98' }); }
      function line(a, b, cc, col, dash) {
        var P = [];
        if (Math.abs(b) > 1e-12) { P = [[xmin, (cc - a * xmin) / b], [xmax, (cc - a * xmax) / b]]; }
        else if (Math.abs(a) > 1e-12) { P = [[cc / a, ymin], [cc / a, ymax]]; }
        else return;
        var o = { x1: X(P[0][0]), y1: Y(P[0][1]), x2: X(P[1][0]), y2: Y(P[1][1]), stroke: col, 'stroke-width': 3 }; if (dash) o['stroke-dasharray'] = '10 8';
        sv('line', o, svg);
      }
      line(a1, b1, c1, COL.red); line(a2, b2, c2, COL.blue, true);
      var res;
      if (Math.abs(D) > 1e-12) { var xs = Dx / D, ys = Dy / D; sv('circle', { cx: X(xs), cy: Y(ys), r: 7, fill: COL.gold, stroke: COL.ink, 'stroke-width': 2 }, svg); txt(svg, X(xs) + 10, Y(ys) - 10, '(' + fmt(xs) + ', ' + fmt(ys) + ')', { a: 'start', w: 700 }); res = ['Οι ευθείες τέμνονται σε ένα σημείο: μοναδική λύση x = ' + fmt(xs) + ', y = ' + fmt(ys) + '.', 'ok']; }
      else if (Math.abs(Dx) < 1e-12 && Math.abs(Dy) < 1e-12) res = ['D = 0 και Dx = Dy = 0: οι δύο εξισώσεις περιγράφουν την ίδια ευθεία. Το σύστημα έχει άπειρες λύσεις.', ''];
      else res = ['D = 0, αλλά Dx ή Dy ≠ 0: οι ευθείες είναι παράλληλες. Το σύστημα είναι αδύνατο.', 'warn'];
      var fp = function (v) { return v < 0 ? '(' + fmt(v) + ')' : fmt(v); };
      sayH(inf, 'D = ' + fp(a1) + ' · ' + fp(b2) + ' − ' + fp(a2) + ' · ' + fp(b1) + ' = ' + fmt(D) + ', Dx = ' + fmt(Dx) + ', Dy = ' + fmt(Dy) + '.');
      say(inf2, res[0], res[1]);
    }
    fill(); draw();
  }

  /* =====================================================================
     ΚΕΦΑΛΑΙΟ 3 · ΤΟ ΓΡΑΜΜΑ
     ===================================================================== */
  var GU = ['', 'α', 'β', 'γ', 'δ', 'ε', 'ϛ', 'ζ', 'η', 'θ'], GT = ['', 'ι', 'κ', 'λ', 'μ', 'ν', 'ξ', 'ο', 'π', 'ϟ'], GH = ['', 'ρ', 'σ', 'τ', 'υ', 'φ', 'χ', 'ψ', 'ω', 'ϡ'];
  function gnum(n) { n = Math.abs(Math.round(n)); return GH[Math.floor(n / 100) % 10] + GT[Math.floor(n / 10) % 10] + GU[n % 10]; }
  function gov(n) { return '<span class="al-ov">' + gnum(n) + '</span>'; }
  var DSYM = ['Μ<sup>ο</sup>', 'ς', 'Δ<sup>Υ</sup>', 'Κ<sup>Υ</sup>'];
  function dioph(c) { // c = [a0, a1, a2, a3]
    var pos = [], neg = [];
    for (var k = 3; k >= 0; k--) { if (!c[k]) continue; (c[k] > 0 ? pos : neg).push(DSYM[k] + ' ' + gov(c[k])); }
    if (!pos.length && !neg.length) return '—';
    return '<span class="al-dio no-math">' + pos.join(' ') + (neg.length ? ' <b>⋔</b> ' + neg.join(' ') : '') + '</span>';
  }
  function modern(c) {
    var s = '';
    for (var k = 3; k >= 0; k--) {
      var a = c[k]; if (!a) continue;
      var m = k === 0 ? '' : k === 1 ? 'x' : 'x' + (k === 2 ? '²' : '³'), co = Math.abs(a) === 1 && k ? '' : String(Math.abs(a));
      s += (s ? (a < 0 ? ' − ' : ' + ') : (a < 0 ? '−' : '')) + co + m;
    }
    return s || '0';
  }
  function DioApp(root) {
    var b0 = bar(root), t1 = btn(b0, 'Γράψε όπως ο Διόφαντος', null, function () { mode(0); }), t2 = btn(b0, 'Διάβασε τον Διόφαντο', null, function () { mode(1); });
    var p1 = el('div', null, null, root), p2 = el('div', null, null, root);
    var c = [7, 5, 3, 1], ins = [];
    var b1 = bar(p1); ['x³', 'x²', 'x', 'σταθερός όρος'].forEach(function (lab, j) { var k = 3 - j; el('span', 'kt-small', lab + ':', b1); var i = inp(b1, '', 54); i.type = 'number'; i.min = -9; i.max = 99; i.value = c[k]; ins[k] = i; i.addEventListener('input', show1); });
    var o1 = el('div', 'al-dbox', null, p1), o2 = el('div', 'al-big', null, p1), leg = el('p', 'kt-small', null, p1);
    leg.innerHTML = 'Σύμβολα: <span class="al-dio no-math">ς</span> ο αριθμός (άγνωστος), <span class="al-dio no-math">Δ<sup>Υ</sup></span> η δύναμις (τετράγωνο), <span class="al-dio no-math">Κ<sup>Υ</sup></span> ο κύβος, <span class="al-dio no-math">Μ<sup>ο</sup></span> οι μονάδες, <span class="al-dio no-math">⋔</span> η λείψις (μείον). Οι συντελεστές γράφονται με ελληνικά αριθμητικά μετά το σύμβολο: <span class="al-dio no-math">ς ' + gov(5) + '</span> = 5x, <span class="al-dio no-math">Μ<sup>ο</sup> ' + gov(12) + '</span> = 12.';
    function show1() { ins.forEach(function (i, k) { var v = num(i.value); c[k] = v == null ? 0 : Math.max(-99, Math.min(99, Math.round(v))); }); o1.innerHTML = dioph(c); o2.textContent = modern(c); }
    var q = null, score = 0, tries = 0;
    var qb = el('div', 'al-dbox', null, p2), b2 = bar(p2); el('span', null, 'Σημερινή γραφή: ', b2); var ai = inp(b2, 'π.χ. 2x² + 3x + 5', 200);
    btn(b2, 'Έλεγχος', null, chk, 'tool-btn on'); btn(b2, '➜ Επόμενο', null, nq); var inf = info(p2);
    function nq() {
      var deg = 1 + Math.floor(Math.random() * 3); q = [0, 0, 0, 0];
      for (var k = 0; k <= deg; k++) q[k] = Math.random() < 0.25 && k > 0 ? 0 : 1 + Math.floor(Math.random() * (k === 0 ? 30 : 9));
      q[deg] = q[deg] || 1; if (Math.random() < 0.4) { var kk = Math.floor(Math.random() * deg); if (q[kk]) q[kk] = -q[kk]; }
      qb.innerHTML = dioph(q); ai.value = ''; say(inf, 'Τι γράφει ο Διόφαντος; Γράψε το με x.');
    }
    function chk() {
      var f = compileX(ai.value); if (!f) return say(inf, 'Γράψε μια έκφραση με το x, π.χ. x³ + 2x − 5.', 'warn');
      tries++;
      var ok = [-2, -1, 0, 1, 2, 3].every(function (x) { return Math.abs(f(x) - (q[0] + q[1] * x + q[2] * x * x + q[3] * x * x * x)) < 1e-9; });
      if (ok) { score++; say(inf, '✓ Σωστά: ' + modern(q) + '. (' + score + ' σωστά στις ' + tries + ' προσπάθειες)', 'ok'); }
      else say(inf, 'Όχι. Διάβασε ένα-ένα τα σύμβολα: ποιο είναι το x², ποιο το x, ποιες οι μονάδες; Ό,τι ακολουθεί το ⋔ αφαιρείται.', 'warn');
    }
    function mode(m) { t1.classList.toggle('on', !m); t2.classList.toggle('on', !!m); p1.style.display = m ? 'none' : ''; p2.style.display = m ? '' : 'none'; if (m && !q) nq(); }
    show1(); mode(0);
  }

  /* ---------- Η μηχανή του γράμματος ---------- */
  var MACH = [['ν + 3', function (n) { return n + 3; }], ['2ν', function (n) { return 2 * n; }], ['2ν + 1', function (n) { return 2 * n + 1; }], ['3ν − 2', function (n) { return 3 * n - 2; }], ['ν · ν', function (n) { return n * n; }], ['10ν + 5', function (n) { return 10 * n + 5; }]];
  function MachApp(root) {
    var cur = 0, rows = [];
    var b0 = bar(root); el('span', 'kt-small', 'Μηχανή:', b0);
    var mb = MACH.map(function (m, i) { return btn(b0, 'ΑΒΓΔΕΖ'[i], null, function () { cur = i; reset(); }); });
    var svg = board(680, 120, root, 'Μηχανή με είσοδο και έξοδο');
    var b1 = bar(root); el('span', null, 'Βάλε έναν αριθμό: ', b1); var ii = inp(b1, 'π.χ. 4', 70); btn(b1, '⚙ Βάλε στη μηχανή', null, feed, 'tool-btn on');
    ii.addEventListener('keydown', function (e) { if (e.key === 'Enter') feed(); });
    var tb = el('table', 'kt-table', null, root);
    var b2 = bar(root); el('span', null, 'Τι θα βγάλει η μηχανή για το 100; ', b2); var pi = inp(b2, '', 80); btn(b2, 'Έλεγχος', null, pred);
    var b3 = bar(root); el('span', null, 'Ο κανόνας με γράμμα: ν → ', b3); var ri = inp(b3, 'π.χ. ν + 5', 140); btn(b3, 'Έλεγχος', null, rule);
    var inf = info(root);
    function draw(inp_, out) {
      clear(svg);
      sv('rect', { x: 250, y: 15, width: 180, height: 90, rx: 14, fill: COL.violet }, svg); txt(svg, 340, 55, 'ΜΗΧΑΝΗ ' + 'ΑΒΓΔΕΖ'[cur], { s: 15, c: '#fff', w: 700 }); txt(svg, 340, 78, 'κρυφός κανόνας', { s: 12, c: '#e9e3f5' });
      sv('line', { x1: 120, y1: 60, x2: 245, y2: 60, stroke: COL.ink, 'stroke-width': 3, 'marker-end': '' }, svg); sv('polygon', { points: '245,60 233,53 233,67', fill: COL.ink }, svg);
      sv('line', { x1: 435, y1: 60, x2: 560, y2: 60, stroke: COL.ink, 'stroke-width': 3 }, svg); sv('polygon', { points: '560,60 548,53 548,67', fill: COL.ink }, svg);
      txt(svg, 70, 66, inp_ == null ? '?' : fmt(inp_), { s: 22, w: 700, c: COL.blue }); txt(svg, 615, 66, out == null ? '?' : fmt(out), { s: 22, w: 700, c: COL.red });
      txt(svg, 70, 98, 'είσοδος', { s: 12, c: '#5d6470' }); txt(svg, 615, 98, 'έξοδος', { s: 12, c: '#5d6470' });
    }
    function table() { tb.innerHTML = '<tr><th>είσοδος ν</th>' + rows.map(function (r) { return '<td>' + fmt(r[0]) + '</td>'; }).join('') + '</tr><tr><th>έξοδος</th>' + rows.map(function (r) { return '<td>' + fmt(r[1]) + '</td>'; }).join('') + '</tr>'; }
    function reset() { rows = []; table(); draw(null, null); mb.forEach(function (b, i) { b.classList.toggle('on', i === cur); }); pi.value = ''; ri.value = ''; say(inf, 'Βάλε αριθμούς στη μηχανή και παρατήρησε τι βγάζει. Μπορείς να βρεις τον κρυφό κανόνα;'); }
    function feed() { var v = num(ii.value); if (v == null) return say(inf, 'Γράψε έναν αριθμό.', 'warn'); var o = MACH[cur][1](v); rows.push([v, o]); if (rows.length > 10) rows.shift(); table(); draw(v, o); ii.value = ''; ii.focus(); }
    function pred() { var v = num(pi.value), o = MACH[cur][1](100); if (v === o) say(inf, '✓ Σωστά: ' + o + '. Βρήκες τον κανόνα, ακόμη κι αν δεν τον έγραψες!', 'ok'); else say(inf, v == null ? 'Γράψε έναν αριθμό.' : 'Όχι. Δοκίμασε τον κανόνα σου στους αριθμούς του πίνακα.', 'warn'); }
    function rule() {
      var f = compile(ri.value); if (!f) return say(inf, 'Γράψε τον κανόνα με το γράμμα ν, π.χ. 2ν + 3.', 'warn');
      for (var n = 0; n <= 20; n++) if (Math.abs(f(n) - MACH[cur][1](n)) > 1e-9) return say(inf, '✗ Για ν = ' + n + ' ο κανόνας σου δίνει ' + fmt(f(n)) + ', η μηχανή όμως βγάζει ' + fmt(MACH[cur][1](n)) + '.', 'warn');
      say(inf, '✓ Ο κανόνας σου δουλεύει για κάθε αριθμό που δοκίμασα: ν → ' + MACH[cur][0] + '. Το γράμμα ν είναι «οποιοσδήποτε αριθμός μπει στη μηχανή».', 'ok');
    }
    reset();
  }

  /* ---------- Ποιο είναι μεγαλύτερο; ---------- */
  function CmpApp(root) {
    var b1 = bar(root); el('span', null, 'Α = ', b1); var ia = inp(b1, '', 130); el('span', null, ' Β = ', b1); var ib = inp(b1, '', 130);
    btn(b1, 'Σύγκρινε', null, run, 'tool-btn on'); ia.value = '2x'; ib.value = 'x + 2';
    var b2 = bar(root); el('span', 'kt-small', 'Έτοιμα:', b2);
    [['2x', 'x + 2'], ['x²', 'x'], ['3x', '3 + x'], ['x/2', 'x'], ['x²', '2x'], ['10 − x', 'x']].forEach(function (p) { btn(b2, p[0] + ' ή ' + p[1] + ';', null, function () { ia.value = p[0]; ib.value = p[1]; run(); }); });
    var svg = board(680, 300, root, 'Οι τιμές των δύο εκφράσεων'), tb = el('div', null, null, root), inf = info(root);
    function run() {
      var A = compileX(ia.value), B = compileX(ib.value);
      if (!A || !B) return say(inf, 'Γράψε δύο εκφράσεις με το x.', 'warn');
      clear(svg); var X0 = -4, X1 = 6, ys = [];
      for (var x = X0; x <= X1; x += 0.05) { ys.push(A(x), B(x)); }
      var lo = Math.max(-30, Math.min.apply(null, ys.concat([0]))), hi = Math.min(60, Math.max.apply(null, ys.concat([1])));
      var W = 680, H = 300, sx = function (x) { return 40 + (x - X0) / (X1 - X0) * 620; }, sy = function (y) { return 15 + (hi - y) / (hi - lo) * 260; };
      sv('line', { x1: 40, y1: sy(0), x2: 660, y2: sy(0), stroke: '#555' }, svg); sv('line', { x1: sx(0), y1: 10, x2: sx(0), y2: 290, stroke: '#555' }, svg);
      for (var k = X0; k <= X1; k++) { sv('line', { x1: sx(k), y1: sy(0) - 4, x2: sx(k), y2: sy(0) + 4, stroke: '#555' }, svg); if (k) txt(svg, sx(k), sy(0) + 16, String(k).replace('-', '−'), { s: 11, c: '#5d6470' }); }
      function curve(F, col) { var d = ''; for (var x = X0; x <= X1 + 1e-9; x += 0.05) { var y = F(x); if (!isFinite(y)) continue; y = Math.max(lo - 5, Math.min(hi + 5, y)); d += (d ? 'L' : 'M') + sx(x).toFixed(1) + ',' + sy(y).toFixed(1); } sv('path', { d: d, fill: 'none', stroke: col, 'stroke-width': 3 }, svg); }
      curve(A, COL.red); curve(B, COL.blue);
      txt(svg, 650, 24, 'Α = ' + ia.value, { a: 'end', c: COL.red, w: 700 }); txt(svg, 650, 42, 'Β = ' + ib.value, { a: 'end', c: COL.blue, w: 700 });
      var h = '<table class="kt-table"><tr><th>x</th>', ra = '<tr><th>Α</th>', rb = '<tr><th>Β</th>', rc = '<tr><th>μεγαλύτερο</th>';
      for (k = -3; k <= 5; k++) { var a = A(k), bb = B(k); h += '<th>' + fmt(k) + '</th>'; ra += '<td>' + fmt(a) + '</td>'; rb += '<td>' + fmt(bb) + '</td>'; rc += '<td>' + (Math.abs(a - bb) < 1e-9 ? '=' : a > bb ? 'Α' : 'Β') + '</td>'; }
      tb.innerHTML = h + '</tr>' + ra + '</tr>' + rb + '</tr>' + rc + '</tr></table>';
      var cross = [], f = function (x) { return A(x) - B(x); }, px = X0 - 10, pv = f(px);
      for (var t = X0 - 10 + 0.01; t <= X1 + 10; t += 0.01) { var v = f(t); if (pv * v < 0 || Math.abs(v) < 1e-12) { var lo2 = t - 0.01, hi2 = t; for (var j = 0; j < 50; j++) { var m = (lo2 + hi2) / 2; if (f(lo2) * f(m) <= 0) hi2 = m; else lo2 = m; } var r0 = Math.round((lo2 + hi2) / 2 * 1000) / 1000; if (!cross.some(function (c) { return Math.abs(c - r0) < 1e-2; })) cross.push(r0); } pv = v; }
      if ([-3, 0, 2, 5].every(function (x) { return Math.abs(f(x)) < 1e-9; })) return say(inf, 'Οι δύο εκφράσεις είναι ίσες για κάθε x: είναι ισοδύναμες (ταυτότητα).', 'ok');
      if (!cross.length) return say(inf, 'Η ' + (f(0) > 0 ? 'Α' : 'Β') + ' είναι μεγαλύτερη για κάθε x που εξετάσαμε.', '');
      cross.sort(function (p, q) { return p - q; });
      var parts = [], edges = [-Infinity].concat(cross, [Infinity]);
      for (var e = 0; e < edges.length - 1; e++) {
        var m = !isFinite(edges[e]) ? edges[e + 1] - 1 : !isFinite(edges[e + 1]) ? edges[e] + 1 : (edges[e] + edges[e + 1]) / 2, fv = f(m);
        var lab = !isFinite(edges[e]) ? 'x < ' + fmt(edges[e + 1]) : !isFinite(edges[e + 1]) ? 'x > ' + fmt(edges[e]) : fmt(edges[e]) + ' < x < ' + fmt(edges[e + 1]);
        parts.push(lab + ': μεγαλύτερη η ' + (fv > 0 ? 'Α' : 'Β'));
      }
      say(inf, 'Ίσες για x ≈ ' + cross.map(fmt).join(' και ') + '. ' + parts.join(' · ') + '. Η απάντηση «εξαρτάται από το x»!', '');
    }
    run();
  }

  /* ---------- Παράμετρος και διερεύνηση ---------- */
  var PAR = [
    { t: '(λ − 1)x = λ² − 1', A: function (l) { return l - 1; }, B: function (l) { return l * l - 1; } },
    { t: '(λ² − 4)x = λ − 2', A: function (l) { return l * l - 4; }, B: function (l) { return l - 2; } },
    { t: 'λx + 2 = 3x + λ', A: function (l) { return l - 3; }, B: function (l) { return l - 2; } },
    { t: 'λ(x − 1) = x + 2', A: function (l) { return l - 1; }, B: function (l) { return l + 2; } }
  ];
  function ParApp(root) {
    var cur = 0, lam = 2;
    var b0 = bar(root), sel = el('select', null, null, el('label', null, 'Εξίσωση: ', b0)); PAR.forEach(function (p, i) { el('option', null, p.t, sel).value = String(i); });
    var b1 = bar(root); var rl = range(b1, 'λ =', -5, 5, lam, function (v) { lam = v; draw(); }, 0.5);
    var eq = el('div', 'al-big', null, root), inf = info(root);
    var svg = board(680, 300, root, 'Η λύση x ως συνάρτηση του λ'), leg = info(root);
    sel.addEventListener('change', function () { cur = +sel.value; draw(); });
    function draw() {
      var P = PAR[cur], a = P.A(lam), b = P.B(lam);
      eq.textContent = 'Για λ = ' + fmt(lam) + ': ' + fmt(a) + ' · x = ' + fmt(b);
      if (Math.abs(a) > 1e-12) say(inf, 'Συντελεστής ≠ 0: μοναδική λύση x = ' + fmt(b) + ' / ' + fmt(a) + ' = ' + fmt(b / a) + '.', 'ok');
      else if (Math.abs(b) < 1e-12) say(inf, 'Για αυτό το λ: 0 · x = 0. Η εξίσωση είναι ταυτότητα: κάθε x είναι λύση.', '');
      else say(inf, 'Για αυτό το λ: 0 · x = ' + fmt(b) + '. Η εξίσωση είναι αδύνατη.', 'warn');
      clear(svg);
      var L0 = -5, L1 = 5, Y0 = -8, Y1 = 8, sx = function (l) { return 40 + (l - L0) / (L1 - L0) * 620; }, sy = function (y) { return 15 + (Y1 - y) / (Y1 - Y0) * 270; };
      sv('line', { x1: 40, y1: sy(0), x2: 660, y2: sy(0), stroke: '#555' }, svg); sv('line', { x1: sx(0), y1: 10, x2: sx(0), y2: 290, stroke: '#555' }, svg);
      txt(svg, 655, sy(0) - 6, 'λ', { a: 'end', w: 700 }); txt(svg, sx(0) + 8, 22, 'x', { a: 'start', w: 700 });
      for (var k = -5; k <= 5; k++) if (k) txt(svg, sx(k), sy(0) + 15, String(k).replace('-', '−'), { s: 11, c: '#5d6470' });
      var d = '', specials = [];
      for (var l = L0; l <= L1 + 1e-9; l += 0.01) {
        var A = P.A(l), B = P.B(l);
        if (Math.abs(A) < 0.004) { d += ' '; if (!specials.some(function (s) { return Math.abs(s - Math.round(l * 2) / 2) < 0.1; })) specials.push(Math.round(l * 2) / 2); continue; }
        var y = B / A; if (y > Y1 + 2 || y < Y0 - 2) { d += ' '; continue; }
        d += (/[\d]$/.test(d) ? 'L' : 'M') + sx(l).toFixed(1) + ',' + sy(y).toFixed(1);
      }
      sv('path', { d: d.replace(/\s+/g, ''), fill: 'none', stroke: COL.blue, 'stroke-width': 3 }, svg);
      var notes = [];
      specials.forEach(function (s) {
        var B = P.B(s);
        if (Math.abs(B) < 1e-9) { sv('line', { x1: sx(s), y1: 15, x2: sx(s), y2: 285, stroke: COL.green, 'stroke-width': 6, opacity: 0.35 }, svg); notes.push('λ = ' + fmt(s) + ': ταυτότητα (κάθε x)'); }
        else { sv('line', { x1: sx(s), y1: 15, x2: sx(s), y2: 285, stroke: COL.red, 'stroke-width': 1.5, 'stroke-dasharray': '6 5' }, svg); notes.push('λ = ' + fmt(s) + ': αδύνατη'); }
      });
      if (Math.abs(a) > 1e-12 && b / a <= Y1 && b / a >= Y0) sv('circle', { cx: sx(lam), cy: sy(b / a), r: 7, fill: COL.gold, stroke: COL.ink, 'stroke-width': 2 }, svg);
      else sv('line', { x1: sx(lam), y1: 15, x2: sx(lam), y2: 285, stroke: COL.gold, 'stroke-width': 3 }, svg);
      say(leg, 'Η μπλε καμπύλη δείχνει τη λύση x για κάθε λ. Ειδικές τιμές: ' + (notes.join(' · ') || 'καμία') + '.');
    }
    draw();
  }

  /* ---------- Το τέχνασμα των ψηφίων ---------- */
  function DigApp(root) {
    var b1 = bar(root); el('span', null, 'Τριψήφιος αριθμός (πρώτο και τελευταίο ψηφίο διαφορετικά): ', b1);
    var ii = inp(b1, 'π.χ. 742', 80); btn(b1, 'Κάνε το τέχνασμα', null, run, 'tool-btn on'); btn(b1, '🎲 Τυχαίος', null, function () { var a, c; do { a = 1 + Math.floor(Math.random() * 9); c = Math.floor(Math.random() * 10); } while (Math.abs(a - c) < 2); ii.value = String(a * 100 + Math.floor(Math.random() * 10) * 10 + c); run(); });
    var out = el('div', null, null, root), inf = info(root);
    function run() {
      var n = num(ii.value); if (n == null || n < 100 || n > 999 || n !== Math.round(n)) return say(inf, 'Γράψε έναν τριψήφιο αριθμό.', 'warn');
      var a = Math.floor(n / 100), b = Math.floor(n / 10) % 10, c = n % 10;
      if (a === c) return say(inf, 'Το πρώτο και το τελευταίο ψηφίο πρέπει να διαφέρουν.', 'warn');
      var big = Math.max(a, c) * 100 + b * 10 + Math.min(a, c), small = Math.min(a, c) * 100 + b * 10 + Math.max(a, c), d = big - small;
      var d3 = ('00' + d).slice(-3), rev = +d3.split('').reverse().join(''), s = d + rev;
      out.innerHTML = '<table class="k4-twocol"><tr><th>Με αριθμούς</th><th>Με γράμματα (α &gt; γ)</th></tr>' +
        '<tr><td>' + big + ' − ' + small + ' = <b>' + d + '</b></td><td>(100α + 10β + γ) − (100γ + 10β + α) = 99(α − γ) = 99 · ' + Math.abs(a - c) + '</td></tr>' +
        '<tr><td>' + d3 + ' + ' + ('00' + rev).slice(-3) + ' = <b>' + s + '</b></td><td>Η διαφορά είναι πάντα ένας από τους 198, 297, …, 891: πρώτο ψηφίο α − γ − 1, μεσαίο 9, τελευταίο 10 − (α − γ). Αθροίζοντας με τον ανάποδό της: 100 · 9 + 10 · 18 + 9 = 1089.</td></tr></table>';
      say(inf, s === 1089 ? '✓ Βγήκε 1089, όπως πάντα! Τα γράμματα εξηγούν γιατί: δεν εξαρτάται από τον αριθμό που διάλεξες.' : 'Η διαφορά ήταν 99, οπότε έγραψέ την ως 099: 099 + 990 = 1089.', 'ok');
    }
  }

  /* =====================================================================
     ΚΕΦΑΛΑΙΟ 4 · ΕΞΙΣΩΣΕΙΣ ΚΑΙ ΑΝΙΣΩΣΕΙΣ
     ===================================================================== */
  /* ---------- Η συμπλήρωση τετραγώνου του al-Khwarizmi ---------- */
  function KhwApp(root) {
    var B = 10, Cc = 39, meth = 2, step = 0;
    var b0 = bar(root); el('span', 'kt-small', 'Εξίσωση:', b0);
    var PR = [[10, 39], [6, 16], [4, 21], [8, 48], [12, 28]];
    var pbs = PR.map(function (p) { return btn(b0, 'x² + ' + p[0] + 'x = ' + p[1], null, function () { B = p[0]; Cc = p[1]; step = 0; draw(); }); });
    var b1 = bar(root);
    var m1 = btn(b1, 'Μέθοδος 1: τέσσερα ορθογώνια', null, function () { meth = 1; draw(); }), m2 = btn(b1, 'Μέθοδος 2: δύο ορθογώνια', null, function () { meth = 2; draw(); });
    var b2 = bar(root); btn(b2, '◀ Πίσω', null, function () { step = Math.max(0, step - 1); draw(); }); btn(b2, 'Επόμενο βήμα ▶', null, function () { step = Math.min(3, step + 1); draw(); }, 'tool-btn on');
    var svg = board(680, 360, root, 'Συμπλήρωση τετραγώνου'), inf = info(root);
    function draw() {
      pbs.forEach(function (b, i) { b.classList.toggle('on', PR[i][0] === B && PR[i][1] === Cc); }); m1.classList.toggle('on', meth === 1); m2.classList.toggle('on', meth === 2);
      clear(svg);
      var h = B / 2, X = Math.sqrt(Cc + h * h) - h, side = X + (meth === 2 ? h : h);
      var tot = meth === 2 ? X + h : X + h, s = 300 / tot, x0 = 40, y0 = 30;
      function R(x, y, w, hh, c, lab, dash) { var o = { x: x0 + x * s, y: y0 + y * s, width: w * s, height: hh * s, fill: c, stroke: dash ? COL.ink : '#fff', 'stroke-width': 2 }; if (dash) o['stroke-dasharray'] = '6 4'; sv('rect', o, svg); if (lab && w * s > 30 && hh * s > 16) txt(svg, x0 + (x + w / 2) * s, y0 + (y + hh / 2) * s + 5, lab, { s: 13, c: dash ? COL.ink : '#fff', w: 700 }); }
      var q = B / 4;
      if (meth === 2) {
        R(0, 0, X, X, COL.red, 'x²');
        if (step >= 1) { R(X, 0, h, X, COL.blue, fmt(h) + 'x'); R(0, X, X, h, COL.blue, fmt(h) + 'x'); }
        if (step >= 2) R(X, X, h, h, step >= 2 ? COL.gold : '#fff', fmt(h * h), false);
      } else {
        R(q, q, X, X, COL.red, 'x²');
        if (step >= 1) { R(q, 0, X, q, COL.blue, fmt(q) + 'x'); R(q, q + X, X, q, COL.blue, fmt(q) + 'x'); R(0, q, q, X, COL.blue, fmt(q) + 'x'); R(q + X, q, q, X, COL.blue, fmt(q) + 'x'); }
        if (step >= 2) [[0, 0], [q + X, 0], [0, q + X], [q + X, q + X]].forEach(function (p) { R(p[0], p[1], q, q, COL.gold, fmt(q * q)); });
      }
      if (step >= 3) { sv('rect', { x: x0, y: y0, width: tot * s, height: tot * s, fill: 'none', stroke: COL.ink, 'stroke-width': 4 }, svg); }
      var tx = 400;
      txt(svg, tx, 50, 'x² + ' + B + 'x = ' + Cc, { a: 'start', s: 18, w: 700 });
      var L = [];
      if (meth === 2) {
        L = ['1. Ένα τετράγωνο με πλευρά x (κόκκινο).', '2. Τα ' + B + 'x μοιράζονται σε δύο ορθογώνια ' + fmt(h) + ' · x (μπλε). Μαζί: ' + Cc + '.', '3. Λείπει ένα τετραγωνάκι ' + fmt(h) + ' × ' + fmt(h) + ' = ' + fmt(h * h) + '. Το προσθέτουμε: ' + Cc + ' + ' + fmt(h * h) + ' = ' + fmt(Cc + h * h) + '.', '4. Το μεγάλο τετράγωνο έχει πλευρά √' + fmt(Cc + h * h) + ' = ' + fmt(X + h) + ', άρα x = ' + fmt(X + h) + ' − ' + fmt(h) + ' = ' + fmt(X) + '.'];
      } else {
        L = ['1. Ένα τετράγωνο με πλευρά x (κόκκινο).', '2. Τα ' + B + 'x μοιράζονται σε τέσσερα ορθογώνια ' + fmt(q) + ' · x, ένα σε κάθε πλευρά.', '3. Στις γωνίες λείπουν 4 τετραγωνάκια ' + fmt(q) + ' × ' + fmt(q) + ': συνολικά ' + fmt(4 * q * q) + '. ' + Cc + ' + ' + fmt(4 * q * q) + ' = ' + fmt(Cc + 4 * q * q) + '.', '4. Πλευρά του μεγάλου τετραγώνου: √' + fmt(Cc + 4 * q * q) + ' = ' + fmt(X + 2 * q) + ', άρα x = ' + fmt(X + 2 * q) + ' − 2 · ' + fmt(q) + ' = ' + fmt(X) + '.'];
      }
      var y = 90;
      for (var k = 0; k <= step; k++) { var words = L[k].split(' '), line = ''; words.forEach(function (w) { if ((line + ' ' + w).length > 34) { txt(svg, tx, y, line, { a: 'start', s: 13 }); y += 18; line = w; } else line = line ? line + ' ' + w : w; }); txt(svg, tx, y, line, { a: 'start', s: 13 }); y += 26; }
      say(inf, step < 3 ? 'Πάτα «Επόμενο βήμα». Η εικόνα είναι «σε κλίμακα»: το x έχει το πραγματικό του μήκος.' : '✓ Λύση: x = ' + fmt(X) + '. Επαλήθευση: ' + fmt(X) + '² + ' + B + ' · ' + fmt(X) + ' = ' + fmt(X * X + B * X) + '. (Η αρνητική λύση ' + fmt(-X - B) + ' δεν φαίνεται στο σχήμα: ο al-Khwarizmi δεν τη δεχόταν.)', step < 3 ? '' : 'ok');
    }
    draw();
  }

  /* ---------- Το μοντέλο των ράβδων ---------- */
  var BARS = [
    { t: 'Η Άννα έχει 3 φορές όσα κουλουράκια έχει ο Βασίλης. Μαζί έχουν 24.', b: [['Άννα', 3, 0], ['Βασίλης', 1, 0]], k: 'sum', v: 24, ask: 0, q: 'Πόσα κουλουράκια έχει η Άννα; ', eq: '3x + x = 24' },
    { t: 'Ο Νίκος έχει 5 € περισσότερα από τη Ζωή. Μαζί έχουν 25 €.', b: [['Νίκος', 1, 5], ['Ζωή', 1, 0]], k: 'sum', v: 25, ask: 0, q: 'Πόσα € έχει ο Νίκος; ', eq: '(x + 5) + x = 25' },
    { t: 'Ένα παντελόνι κοστίζει 3 φορές όσο ένα μπλουζάκι, δηλαδή 20 € περισσότερα.', b: [['παντελόνι', 3, 0], ['μπλουζάκι', 1, 0]], k: 'diff', v: 20, ask: 1, q: 'Πόσο κοστίζει το μπλουζάκι; ', eq: '3x − x = 20' },
    { t: 'Ο μεγάλος αδελφός έχει διπλάσια βιβλία από τον μεσαίο και ο μεσαίος διπλάσια από τον μικρό. Όλοι μαζί έχουν 35.', b: [['μεγάλος', 4, 0], ['μεσαίος', 2, 0], ['μικρός', 1, 0]], k: 'sum', v: 35, ask: 0, q: 'Πόσα βιβλία έχει ο μεγάλος αδελφός; ', eq: '4x + 2x + x = 35' }
  ];
  function BarsApp(root) {
    var cur = 0, showEq = false;
    var b0 = bar(root); el('span', 'kt-small', 'Πρόβλημα:', b0);
    var pb = BARS.map(function (p, i) { return btn(b0, String(i + 1), null, function () { cur = i; reset(); }); });
    chk(b0, ' Γράψε το και με x', function (v) { showEq = v; draw(); });
    var goal = el('div', 'kt-goal', '', root), svg = board(680, 200, root, 'Μοντέλο με ράβδους');
    var b1 = bar(root); el('span', null, 'Πόσο αξίζει ένα κουτάκι; ', b1); var i1 = inp(b1, '', 70); btn(b1, 'Έλεγχος', null, c1);
    var b2 = bar(root), q2 = el('span', null, '', b2); var i2 = inp(b2, '', 70); btn(b2, 'Έλεγχος', null, c2);
    var inf = info(root);
    function unit() { var P = BARS[cur], u = 0, e = 0; P.b.forEach(function (x) { u += x[1]; e += x[2]; }); return P.k === 'sum' ? (P.v - e) / u : P.v / (P.b[0][1] - P.b[1][1]); }
    function reset() { pb.forEach(function (b, i) { b.classList.toggle('on', i === cur); }); i1.value = ''; i2.value = ''; var P = BARS[cur]; goal.textContent = P.t; q2.textContent = P.q; say(inf, 'Κάθε ίσο κουτάκι είναι η ίδια ποσότητα. Τι δείχνει το άγκιστρο;'); draw(); }
    function draw() {
      var P = BARS[cur]; clear(svg); var W = 62, y = 20, maxR = 0;
      P.b.forEach(function (r, i) {
        txt(svg, 110, y + 24, r[0], { a: 'end', w: 600 });
        for (var k = 0; k < r[1]; k++) { sv('rect', { x: 120 + k * W, y: y, width: W - 2, height: 36, rx: 4, fill: COL.blue }, svg); txt(svg, 120 + k * W + W / 2, y + 24, showEq ? 'x' : '?', { c: '#fff', w: 700 }); }
        var end = 120 + r[1] * W;
        if (r[2]) { sv('rect', { x: end, y: y, width: 50, height: 36, rx: 4, fill: COL.gold }, svg); txt(svg, end + 25, y + 24, String(r[2]), { w: 700 }); end += 50; }
        maxR = Math.max(maxR, end); y += 48;
      });
      if (P.k === 'sum') { sv('path', { d: 'M' + (maxR + 10) + ',20 q14,0 14,14 v' + (y - 70) / 2 + ' l8,8 l-8,8 v' + (y - 70) / 2 + ' q0,14 -14,14', fill: 'none', stroke: COL.ink, 'stroke-width': 2 }, svg); txt(svg, maxR + 40, 20 + (y - 28) / 2 + 4, 'μαζί ' + P.v, { a: 'start', w: 700 }); }
      else { var x1 = 120 + P.b[1][1] * W, x2 = 120 + P.b[0][1] * W; sv('line', { x1: x1, y1: 62, x2: x2, y2: 62, stroke: COL.red, 'stroke-width': 3 }, svg); txt(svg, (x1 + x2) / 2, y + 16, 'διαφορά ' + P.v, { c: COL.red, w: 700 }); sv('line', { x1: x1, y1: 16, x2: x1, y2: 112, stroke: COL.red, 'stroke-dasharray': '5 4' }, svg); }
      if (showEq) txt(svg, 340, 190, 'Με x για ένα κουτάκι: ' + P.eq, { s: 15, w: 700, c: COL.violet });
    }
    function c1() { var v = num(i1.value), u = unit(); if (v === u) say(inf, '✓ Σωστά: ένα κουτάκι αξίζει ' + fmt(u) + '.', 'ok'); else say(inf, v == null ? 'Γράψε έναν αριθμό.' : 'Όχι. Μέτρα τα ίσα κουτάκια. ' + (BARS[cur].b.some(function (r) { return r[2]; }) ? 'Βγάλε πρώτα το κίτρινο κομμάτι από το σύνολο.' : 'Μοίρασε το ' + BARS[cur].v + ' σε αυτά.'), 'warn'); }
    function c2() { var P = BARS[cur], v = num(i2.value), a = P.b[P.ask][1] * unit() + P.b[P.ask][2]; if (v === a) say(inf, '✓ Σωστά: ' + fmt(a) + '. Επαλήθευσε με το πρόβλημα!', 'ok'); else say(inf, v == null ? 'Γράψε έναν αριθμό.' : 'Όχι. Πόσα κουτάκια (και τι άλλο) έχει η ράβδος του/της ' + P.b[P.ask][0] + ';', 'warn'); }
    reset();
  }

  /* ---------- Ανισότητες και ανισώσεις στην αριθμογραμμή ---------- */
  var IPZ = [['□ + 3 > 8', function (n) { return n + 3 > 8; }], ['2 · □ < 10', function (n) { return 2 * n < 10; }], ['□ − 4 ≥ 2', function (n) { return n - 4 >= 2; }], ['3 · □ ≤ 12', function (n) { return 3 * n <= 12; }], ['10 − □ > 6', function (n) { return 10 - n > 6; }]];
  function parseIneq(src) {
    var s = String(src).replace(/<=/g, '≤').replace(/>=/g, '≥'), m = /[<>≤≥]/.exec(s); if (!m) return { err: 'Γράψε μια ανίσωση με <, >, ≤ ή ≥.' };
    var op = m[0], A = compileX(s.slice(0, m.index)), B = compileX(s.slice(m.index + 1)); if (!A || !B) return { err: 'Δεν καταλαβαίνω κάποιο μέλος.' };
    var f = function (x) { return A(x) - B(x); }, b = f(0), a = f(1) - b;
    if (Math.abs(f(3) - (b + 3 * a)) > 1e-9) return { err: 'Γράψε ανίσωση 1ου βαθμού.' };
    return { op: op, a: a, b: b, f: f };
  }
  function IneqApp(root) {
    var mode = root.getAttribute('data-mode') || 'd';
    var svg, inf;
    if (mode === 'd') {
      var cur = 0, selSet = {};
      var b0 = bar(root); el('span', 'kt-small', 'Ανισότητα:', b0);
      var pb = IPZ.map(function (p, i) { return btn(b0, p[0], null, function () { cur = i; selSet = {}; draw(); say(inf, 'Πάτα τους αριθμούς που κάνουν την ανισότητα αληθή.'); }); });
      svg = board(680, 110, root, 'Αριθμογραμμή'); var b1 = bar(root); btn(b1, 'Έλεγχος', null, function () { check(); }, 'tool-btn on'); btn(b1, 'Καθάρισε', null, function () { selSet = {}; draw(); }); inf = info(root);
      var draw = function () {
        pb.forEach(function (b, i) { b.classList.toggle('on', i === cur); }); clear(svg);
        sv('line', { x1: 20, y1: 60, x2: 665, y2: 60, stroke: COL.ink, 'stroke-width': 2 }, svg);
        for (var n = 0; n <= 15; n++) (function (n) {
          var x = 30 + n * 40, g = sv('g', { style: 'cursor:pointer' }, svg);
          sv('circle', { cx: x, cy: 60, r: 14, fill: selSet[n] ? COL.green : '#fff', stroke: COL.ink, 'stroke-width': 1.5 }, g);
          txt(g, x, 65, String(n), { s: 13, c: selSet[n] ? '#fff' : COL.ink, w: 700 });
          g.addEventListener('click', function () { selSet[n] = !selSet[n]; draw(); });
        })(n);
        txt(svg, 340, 100, IPZ[cur][0] + '   (αριθμοί από 0 έως 15)', { s: 14, w: 700 });
      };
      var check = function () {
        var miss = [], wrong = []; for (var n = 0; n <= 15; n++) { var t = IPZ[cur][1](n); if (t && !selSet[n]) miss.push(n); if (!t && selSet[n]) wrong.push(n); }
        if (!miss.length && !wrong.length) say(inf, '✓ Σωστά! Η ανισότητα δεν έχει μία λύση όπως η ισότητα: έχει πολλές.', 'ok');
        else say(inf, (wrong.length ? 'Το ' + wrong[0] + ' δεν κάνει: βάλ\' το στη θέση του □ και δες. ' : '') + (miss.length ? 'Λείπουν αριθμοί, π.χ. το ' + miss[0] + '.' : ''), 'warn');
      };
      draw(); say(inf, 'Πάτα τους αριθμούς που κάνουν την ανισότητα αληθή.');
    } else {
      var b2 = bar(root); el('span', null, 'Ανίσωση: ', b2); var ii = inp(b2, 'π.χ. 2x − 3 < 5', 200); btn(b2, 'Λύσε', null, function () { run(); }, 'tool-btn on');
      var b3 = bar(root); el('span', 'kt-small', 'Έτοιμες:', b3);
      ['2x − 3 < 5', '−3x ≤ 12', '5 − x > 2x + 11', '2(x + 1) ≥ 2x', 'x + 4 < x'].forEach(function (e) { btn(b3, e, null, function () { ii.value = e; run(); }); });
      svg = board(680, 110, root, 'Οι λύσεις στην αριθμογραμμή'); inf = info(root); var inf2 = info(root);
      var b4 = bar(root); el('span', null, 'Δοκίμασε έναν αριθμό: x = ', b4); var ti = inp(b4, '', 70); btn(b4, 'Δοκίμασε', null, function () { var P = parseIneq(ii.value), t = num(ti.value); if (P.err || t == null) return; var v = P.f(t), ok = { '<': v < 0, '>': v > 0, '≤': v <= 1e-12, '≥': v >= -1e-12 }[P.op]; say(inf2, 'Για x = ' + fmt(t) + ' η ανίσωση είναι ' + (ok ? 'αληθής ✓' : 'ψευδής ✗') + '.', ok ? 'ok' : 'warn'); });
      var run = function () {
        var P = parseIneq(ii.value); if (P.err) return say(inf, P.err, 'warn');
        clear(svg); var a = P.a, b = P.b, op = P.op, txtS;
        sv('line', { x1: 15, y1: 50, x2: 665, y2: 50, stroke: COL.ink, 'stroke-width': 2 }, svg);
        if (Math.abs(a) < 1e-12) {
          var all = { '<': b < 0, '>': b > 0, '≤': b <= 0, '≥': b >= 0 }[op];
          if (all) sv('line', { x1: 15, y1: 50, x2: 665, y2: 50, stroke: COL.green, 'stroke-width': 8, opacity: 0.6 }, svg);
          for (var t = -10; t <= 10; t += 2) txt(svg, 340 + t * 30, 78, fmt(t), { s: 11 });
          return say(inf, 'Το x φεύγει: μένει «' + fmt(b) + ' ' + op + ' 0», που είναι ' + (all ? 'αληθές. Κάθε αριθμός είναι λύση.' : 'ψευδές. Η ανίσωση είναι αδύνατη.'), all ? 'ok' : 'warn');
        }
        var r = -b / a, op2 = a > 0 ? op : { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }[op], c = Math.round(r), sc = 30;
        for (t = -10; t <= 10; t += 2) { sv('line', { x1: 340 + t * sc, y1: 45, x2: 340 + t * sc, y2: 55, stroke: COL.ink }, svg); txt(svg, 340 + t * sc, 78, fmt(t + c), { s: 11 }); }
        var px = 340 + (r - c) * sc, right = op2 === '>' || op2 === '≥';
        sv('line', { x1: px, y1: 50, x2: right ? 665 : 15, y2: 50, stroke: COL.green, 'stroke-width': 8, opacity: 0.7 }, svg);
        sv('circle', { cx: px, cy: 50, r: 7, fill: op2 === '≤' || op2 === '≥' ? COL.green : '#fff', stroke: COL.green, 'stroke-width': 3 }, svg);
        txt(svg, px, 30, 'x ' + op2 + ' ' + fmt(r), { w: 700, c: COL.green });
        txtS = 'Η ανίσωση γράφεται ' + fmt(a) + 'x ' + op + ' ' + fmt(-b) + '. ';
        txtS += a > 0 ? 'Διαιρούμε με ' + fmt(a) + ' > 0: η φορά μένει ίδια.' : 'Διαιρούμε με ' + fmt(a) + ' < 0: η φορά αλλάζει!';
        say(inf, txtS + ' Λύσεις: x ' + op2 + ' ' + fmt(r) + (op2.length && (op2 === '≤' || op2 === '≥') ? ' (γεμάτος κύκλος: το ' + fmt(r) + ' είναι λύση).' : ' (άδειος κύκλος: το ' + fmt(r) + ' δεν είναι λύση).'), 'ok');
      };
      ii.value = '2x − 3 < 5'; run();
    }
  }

  /* ---------- Πλακίδια Άλγεβρας ---------- */
  function TilesApp(root) {
    var a = 2, b = 3, mode = 0;
    var b0 = bar(root), t1 = btn(b0, 'Πολλαπλασιάζω', null, function () { mode = 0; draw(); }), t2 = btn(b0, 'Παραγοντοποιώ', null, function () { mode = 1; newQ(); });
    var b1 = bar(root); var ra = range(b1, 'α =', -3, 5, a, function (v) { a = v; draw(); }), rb = range(b1, 'β =', -3, 5, b, function (v) { b = v; draw(); });
    var svg = board(680, 320, root, 'Πλακίδια Άλγεβρας'), inf = info(root);
    var pf = el('div', null, null, root), qd = el('div', 'kt-goal', '', pf), b2 = bar(pf); el('span', null, '(x + ', b2); var ia = inp(b2, 'α', 50); el('span', null, ')(x + ', b2); var ib = inp(b2, 'β', 50); el('span', null, ')', b2); btn(b2, 'Έλεγχος', null, chkF, 'tool-btn on'); btn(b2, '➜ Άλλο', null, newQ);
    var Q = [2, 3];
    function newQ() { do { Q = [1 + Math.floor(Math.random() * 5), 1 + Math.floor(Math.random() * 5)]; } while (false); qd.textContent = 'Παραγοντοποίησε: x² + ' + (Q[0] + Q[1]) + 'x + ' + Q[0] * Q[1] + '. Ποια ορθογώνια (x + α)(x + β) φτιάχνουν αυτά τα πλακίδια;'; ia.value = ''; ib.value = ''; draw(); }
    function chkF() { var u = num(ia.value), v = num(ib.value); if (u == null || v == null) return say(inf, 'Γράψε δύο αριθμούς.', 'warn'); if (u + v === Q[0] + Q[1] && u * v === Q[0] * Q[1]) { a = u; b = v; ra.value = u; ra.out.textContent = u; rb.value = v; rb.out.textContent = v; say(inf, '✓ Σωστά: x² + ' + (Q[0] + Q[1]) + 'x + ' + Q[0] * Q[1] + ' = (x + ' + u + ')(x + ' + v + '). Το άθροισμα α + β δίνει τα μπλε, το γινόμενο αβ τα κίτρινα.', 'ok'); drawTiles(); } else say(inf, 'Όχι: (x + ' + u + ')(x + ' + v + ') = x² + ' + (u + v) + 'x + ' + u * v + '. Χρειάζεσαι α + β = ' + (Q[0] + Q[1]) + ' και αβ = ' + Q[0] * Q[1] + '.', 'warn'); }
    function drawTiles() {
      clear(svg); var X = 5.2, s = 26, x0 = 60, y0 = 40, pos = function (v) { return v >= 0; };
      function T(x, y, w, h, c, lab, neg) { sv('rect', { x: x0 + x * s, y: y0 + y * s, width: w * s - 2, height: h * s - 2, rx: 3, fill: neg ? '#fff' : c, stroke: c, 'stroke-width': neg ? 3 : 1 }, svg); if (lab) txt(svg, x0 + (x + w / 2) * s, y0 + (y + h / 2) * s + 4, lab, { s: 12, c: neg ? c : '#fff', w: 700 }); }
      txt(svg, x0 + X * s / 2, y0 - 10, 'x', { w: 700 }); txt(svg, x0 - 12, y0 + X * s / 2, 'x', { w: 700 });
      T(0, 0, X, X, COL.red, 'x²');
      for (var i = 0; i < Math.abs(a); i++) T(X + i, 0, 1, X, COL.blue, a < 0 ? '−x' : 'x', a < 0);
      for (var j = 0; j < Math.abs(b); j++) T(0, X + j, X, 1, COL.blue, b < 0 ? '−x' : 'x', b < 0);
      for (i = 0; i < Math.abs(a); i++) for (j = 0; j < Math.abs(b); j++) T(X + i, X + j, 1, 1, COL.gold, a * b < 0 ? '−1' : '1', a * b < 0);
      if (a) txt(svg, x0 + (X + Math.abs(a) / 2) * s, y0 - 10, (a > 0 ? '+' : '−') + Math.abs(a), { w: 700, c: COL.blue }); if (b) txt(svg, x0 - 16, y0 + (X + Math.abs(b) / 2) * s + 4, (b > 0 ? '+' : '−') + Math.abs(b), { w: 700, c: COL.blue });
      var sgn = function (v) { return v < 0 ? ' − ' + Math.abs(v) : ' + ' + v; };
      txt(svg, 470, 60, '(x' + (a ? sgn(a) : '') + ')(x' + (b ? sgn(b) : '') + ')', { s: 17, w: 700 });
      txt(svg, 470, 92, '= x²' + (a + b ? (a + b === 1 ? ' + ' : a + b === -1 ? ' − ' : sgn(a + b)) + 'x' : '') + (a * b ? sgn(a * b) : ''), { s: 17, w: 700, c: COL.violet });
      txt(svg, 470, 130, 'κόκκινο: x² · μπλε: ' + (a + b) + 'x', { s: 12, c: '#5d6470' }); txt(svg, 470, 148, 'κίτρινα: ' + a * b + ' (λευκά = αρνητικά)', { s: 12, c: '#5d6470' });
    }
    function draw() { t1.classList.toggle('on', !mode); t2.classList.toggle('on', !!mode); pf.style.display = mode ? '' : 'none'; drawTiles(); if (!mode) say(inf, 'Το ορθογώνιο έχει πλευρές x + α και x + β. Το εμβαδόν του, κομμάτι-κομμάτι, είναι το ανάπτυγμα. Δοκίμασε και αρνητικά α, β (λευκά πλακίδια).'); }
    draw();
  }

  /* ---------- Το τριώνυμο ---------- */
  function QuadApp(root) {
    var A = 1, Bq = -2, C = -3, ineq = false;
    var b1 = bar(root); range(b1, 'α =', -3, 3, A, function (v) { A = v === 0 ? 0.5 : v; draw(); }, 0.5); range(b1, 'β =', -8, 8, Bq, function (v) { Bq = v; draw(); }, 1); range(b1, 'γ =', -8, 8, C, function (v) { C = v; draw(); }, 1);
    var b2 = bar(root); chk(b2, ' Δείξε πού είναι αx² + βx + γ > 0', function (v) { ineq = v; draw(); });
    var svg = board(680, 330, root, 'Η παραβολή του τριωνύμου'), inf = info(root), inf2 = info(root);
    function draw() {
      clear(svg); var f = function (x) { return A * x * x + Bq * x + C; }, D = Bq * Bq - 4 * A * C, h = -Bq / (2 * A), k = f(h);
      var X0 = h - 6, X1 = h + 6, ys = []; for (var x = X0; x <= X1; x += 0.1) ys.push(f(x));
      var lo = Math.max(-25, Math.min(-2, Math.min.apply(null, ys))), hi = Math.min(25, Math.max(2, Math.max.apply(null, ys)));
      if (hi - lo < 6) { hi += 3; lo -= 3; }
      var pad = (hi - lo) * 0.12; hi += pad; lo -= pad;
      var sx = function (x) { return 30 + (x - X0) / (X1 - X0) * 630; }, sy = function (y) { return 15 + (hi - y) / (hi - lo) * 300; };
      if (ineq) for (x = X0; x < X1; x += 0.05) if (f(x + 0.025) > 0) sv('rect', { x: sx(x), y: sy(0) - 6, width: 630 / 240 + 0.5, height: 12, fill: COL.green, opacity: 0.5 }, svg);
      sv('line', { x1: 30, y1: sy(0), x2: 660, y2: sy(0), stroke: '#555' }, svg); if (X0 < 0 && X1 > 0) sv('line', { x1: sx(0), y1: 10, x2: sx(0), y2: 320, stroke: '#555' }, svg);
      for (var t = Math.ceil(X0); t <= X1; t++) { sv('line', { x1: sx(t), y1: sy(0) - 3, x2: sx(t), y2: sy(0) + 3, stroke: '#555' }, svg); if (t % 2 === 0 && t) txt(svg, sx(t), sy(0) + 15, fmt(t), { s: 10, c: '#5d6470' }); }
      var d = ''; for (x = X0; x <= X1 + 1e-9; x += 0.05) { var y = Math.max(lo - 3, Math.min(hi + 3, f(x))); d += (d ? 'L' : 'M') + sx(x).toFixed(1) + ',' + sy(y).toFixed(1); }
      sv('path', { d: d, fill: 'none', stroke: COL.blue, 'stroke-width': 3 }, svg);
      sv('circle', { cx: sx(h), cy: sy(k), r: 5, fill: COL.violet }, svg); txt(svg, sx(h) + 8, sy(k) + (A > 0 ? 18 : -10), 'κορυφή (' + fmt(h) + ', ' + fmt(k) + ')', { a: 'start', s: 11, c: COL.violet });
      var roots = [];
      if (D > 1e-12) roots = [(-Bq - Math.sqrt(D)) / (2 * A), (-Bq + Math.sqrt(D)) / (2 * A)].sort(function (p, q) { return p - q; }); else if (Math.abs(D) <= 1e-12) roots = [h];
      roots.forEach(function (r) { sv('circle', { cx: sx(r), cy: sy(0), r: 6, fill: COL.red }, svg); });
      var sg = function (v) { return v < 0 ? ' − ' + fmt(-v) : ' + ' + fmt(v); };
      var cA = A === 1 ? '' : A === -1 ? '−' : fmt(A), sx1 = function (v) { return v === 0 ? '' : v === 1 ? ' + ' : v === -1 ? ' − ' : sg(v); }, sk = Math.abs(k) < 1e-12 ? '' : sg(k), sh = Math.abs(h) < 1e-12 ? 'x²' : '(x' + sg(-h) + ')²';
      sayH(inf, 'f(x) = ' + cA + 'x²' + sx1(Bq) + (Bq ? 'x' : '') + (C ? sg(C) : '') + ' = ' + cA + sh + sk + ' · Δ = β² − 4αγ = ' + fmt(D) + '. ' + (D > 0 ? 'Δύο ρίζες: x = ' + fmt(roots[0]) + ' και x = ' + fmt(roots[1]) + ' (S = ' + fmt(roots[0] + roots[1]) + ' = −β/α, P = ' + fmt(roots[0] * roots[1]) + ' = γ/α).' : D === 0 ? 'Μία διπλή ρίζα x = ' + fmt(h) + '.' : 'Καμία πραγματική ρίζα: η παραβολή δεν συναντά τον άξονα.'));
      var sgnTxt;
      if (D > 0) sgnTxt = 'Πρόσημο: ' + (A > 0 ? 'θετικό' : 'αρνητικό') + ' έξω από τις ρίζες (x < ' + fmt(roots[0]) + ' ή x > ' + fmt(roots[1]) + '), ' + (A > 0 ? 'αρνητικό' : 'θετικό') + ' ανάμεσά τους.';
      else sgnTxt = 'Πρόσημο: πάντα ' + (A > 0 ? 'θετικό' : 'αρνητικό') + (D === 0 ? ' (μηδέν μόνο στη ρίζα)' : '') + ', ομόσημο του α.';
      say(inf2, sgnTxt + (ineq ? ' Η πράσινη λωρίδα δείχνει πού f(x) > 0.' : ''));
    }
    draw();
  }

  /* ---------- Η κυβική του Cardano ---------- */
  function cbrt(v) { return v < 0 ? -Math.pow(-v, 1 / 3) : Math.pow(v, 1 / 3); }
  function CubApp(root) {
    var p = 6, q = 20;
    var b0 = bar(root); [['Cardano: x³ + 6x = 20', 6, 20], ['Bombelli: x³ = 15x + 4', -15, 4], ['x³ − 7x = 6', -7, 6], ['x³ + 3x = 14', 3, 14]].forEach(function (z) { btn(b0, z[0], null, function () { p = z[1]; q = z[2]; rp.value = p; rp.out.textContent = p; rq.value = q; rq.out.textContent = q; draw(); }); });
    var b1 = bar(root); var rp = range(b1, 'p =', -20, 20, p, function (v) { p = v; draw(); }), rq = range(b1, 'q =', -30, 30, q, function (v) { q = v; draw(); });
    var eq = el('div', 'al-big', null, root), svg = board(680, 300, root, 'Η γραφική παράσταση του x³ + px − q'), inf = info(root), inf2 = info(root);
    function draw() {
      eq.textContent = 'x³ ' + (p < 0 ? '− ' + (-p) : '+ ' + p) + 'x = ' + q;
      var f = function (x) { return x * x * x + p * x - q; }, D = q * q / 4 + p * p * p / 27;
      clear(svg); var X0 = -6, X1 = 6, lo = -40, hi = 40, sx = function (x) { return 30 + (x - X0) / (X1 - X0) * 630; }, sy = function (y) { return 15 + (hi - y) / (hi - lo) * 270; };
      sv('line', { x1: 30, y1: sy(0), x2: 660, y2: sy(0), stroke: '#555' }, svg); sv('line', { x1: sx(0), y1: 10, x2: sx(0), y2: 290, stroke: '#555' }, svg);
      for (var t = -6; t <= 6; t++) if (t) txt(svg, sx(t), sy(0) + 15, fmt(t), { s: 10, c: '#5d6470' });
      var d = ''; for (var x = X0; x <= X1; x += 0.02) { var y = Math.max(lo - 5, Math.min(hi + 5, f(x))); d += (d ? 'L' : 'M') + sx(x).toFixed(1) + ',' + sy(y).toFixed(1); }
      sv('path', { d: d, fill: 'none', stroke: COL.blue, 'stroke-width': 3 }, svg);
      var roots = [];
      if (D >= 0) { var u = cbrt(q / 2 + Math.sqrt(D)), v = cbrt(q / 2 - Math.sqrt(D)); roots = [u + v];
        sayH(inf, 'Δ = (q/2)² + (p/3)³ = ' + fmt(D) + ' ≥ 0. Τύπος του Cardano: x = ∛(' + fmt(q / 2) + ' + √' + fmt(D) + ') + ∛(' + fmt(q / 2) + ' − √' + fmt(D) + ') = ' + fmt(u) + ' + (' + fmt(v) + ') = ' + fmt(u + v) + '.', 'ok');
        say(inf2, D > 0 ? 'Μία πραγματική ρίζα: η καμπύλη κόβει τον άξονα μία φορά.' : 'Διπλή ρίζα: η καμπύλη ακουμπά τον άξονα.');
      } else {
        var r = 2 * Math.sqrt(-p / 3), th = Math.acos((q / 2) / Math.pow(-p / 3, 1.5)) / 3;
        roots = [0, 1, 2].map(function (k) { return r * Math.cos(th - 2 * Math.PI * k / 3); });
        sayH(inf, 'Δ = (q/2)² + (p/3)³ = ' + fmt(D) + ' < 0: ο τύπος ζητά √' + fmt(D) + ', ρίζα αρνητικού αριθμού!', 'warn');
        say(inf2, 'Κι όμως η εξίσωση έχει τρεις πραγματικές ρίζες: ' + roots.map(fmt).join(', ') + '. Είναι η «ανεπίλυτη περίπτωση» (casus irreducibilis). Ο Bombelli (1572) τόλμησε να υπολογίσει με τις «αδύνατες» ρίζες και βρήκε τη ρίζα: γεννήθηκαν οι μιγαδικοί αριθμοί.');
      }
      roots.forEach(function (rr) { if (rr >= X0 && rr <= X1) sv('circle', { cx: sx(rr), cy: sy(0), r: 6, fill: COL.red }, svg); });
    }
    draw();
  }


  /* =====================================================================
     ΚΕΦΑΛΑΙΟ 5 · ΣΥΝΑΡΤΗΣΕΙΣ ΚΑΙ ΜΕΤΑΒΟΛΗ
     ===================================================================== */
  function grid(svg, X0, X1, Y0, Y1, W, H, ox, oy, stepX, stepY) {
    var sx = function (x) { return ox + (x - X0) / (X1 - X0) * W; }, sy = function (y) { return oy + (Y1 - y) / (Y1 - Y0) * H; };
    stepX = stepX || 1; stepY = stepY || 1;
    for (var x = Math.ceil(X0 / stepX) * stepX; x <= X1 + 1e-9; x += stepX) sv('line', { x1: sx(x), y1: oy, x2: sx(x), y2: oy + H, stroke: '#e4e7ec' }, svg);
    for (var y = Math.ceil(Y0 / stepY) * stepY; y <= Y1 + 1e-9; y += stepY) sv('line', { x1: ox, y1: sy(y), x2: ox + W, y2: sy(y), stroke: '#e4e7ec' }, svg);
    if (Y0 <= 0 && Y1 >= 0) sv('line', { x1: ox, y1: sy(0), x2: ox + W, y2: sy(0), stroke: '#555', 'stroke-width': 1.5 }, svg);
    if (X0 <= 0 && X1 >= 0) sv('line', { x1: sx(0), y1: oy, x2: sx(0), y2: oy + H, stroke: '#555', 'stroke-width': 1.5 }, svg);
    return { sx: sx, sy: sy };
  }
  function plot(svg, G, f, X0, X1, c, w, lo, hi) {
    var d = '', pen = false;
    for (var x = X0; x <= X1 + 1e-9; x += (X1 - X0) / 400) { var y = f(x); if (!isFinite(y) || y < lo || y > hi) { pen = false; continue; } d += (pen ? 'L' : 'M') + G.sx(x).toFixed(1) + ',' + G.sy(y).toFixed(1); pen = true; }
    return sv('path', { d: d, fill: 'none', stroke: c, 'stroke-width': w || 3 }, svg);
  }

  /* ---------- Ο Γαλιλαίος και το κεκλιμένο επίπεδο ---------- */
  function GalApp(root) {
    var n = 0, N = 6, sum = false;
    var b0 = bar(root); btn(b0, '◀ Πίσω', null, function () { n = Math.max(0, n - 1); draw(); }); btn(b0, 'Επόμενο χτύπημα ▶', null, function () { n = Math.min(N, n + 1); draw(); }, 'tool-btn on'); btn(b0, 'Από την αρχή', null, function () { n = 0; draw(); });
    chk(b0, ' Δείξε τις συνολικές αποστάσεις', function (v) { sum = v; draw(); });
    var svg = board(680, 250, root, 'Κεκλιμένο επίπεδο'), tb = el('div', 'al-tbl', null, root), inf = info(root);
    var b1 = bar(root); el('span', null, 'Πόση συνολική απόσταση στο 10ο χτύπημα (σε μονάδες); ', b1); var ii = inp(b1, '', 70); btn(b1, 'Έλεγχος', null, function () { var v = num(ii.value); if (v === 100) say(inf, '✓ Σωστά: 10² = 100 μονάδες. Ο χρόνος δεκαπλασιάστηκε, η απόσταση εκατονταπλασιάστηκε.', 'ok'); else if (v === 19) say(inf, 'Το 19 είναι η απόσταση μόνο στο 10ο διάστημα. Ζητάμε όλη τη διαδρομή: 1 + 3 + 5 + … + 19.', 'warn'); else say(inf, 'Δες τη στήλη «συνολική»: 1, 4, 9, 16, … Τι αριθμοί είναι;', 'warn'); });
    function draw() {
      clear(svg); var x0 = 30, y0 = 40, x1 = 650, y1 = 215, L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, k = L / (N * N);
      sv('polygon', { points: x0 + ',' + (y0 + 6) + ' ' + x1 + ',' + (y1 + 6) + ' ' + x1 + ',' + 235 + ' ' + x0 + ',235', fill: '#e8dcc7' }, svg);
      sv('line', { x1: x0, y1: y0, x2: x1, y2: y1, stroke: COL.ink, 'stroke-width': 3 }, svg);
      for (var t = 1; t <= N; t++) { var d = t * t * k, px = x0 + ux * d, py = y0 + uy * d; sv('line', { x1: px - uy * 10, y1: py + ux * 10 - 20, x2: px + uy * 4, y2: py - ux * 4 - 4, stroke: t <= n ? COL.gold : COL.soft, 'stroke-width': 3 }, svg); }
      for (t = 1; t <= n; t++) { var a = (t - 1) * (t - 1) * k, bb = t * t * k, m = (a + bb) / 2; txt(svg, x0 + ux * m + 14, y0 + uy * m + 26, String(2 * t - 1), { w: 700, c: COL.red }); if (sum) txt(svg, x0 + ux * bb - 4, y0 + uy * bb - 30, 'Σ ' + t * t, { s: 11, c: COL.violet, w: 700 }); }
      var dd = n * n * k; sv('circle', { cx: x0 + ux * dd + uy * 9, cy: y0 + uy * dd - ux * 9 - 2, r: 9, fill: COL.blue }, svg);
      var h = '<table class="spiral-map"><tr><th>χτύπημα (χρόνος)</th>'; for (t = 1; t <= N; t++) h += '<td>' + t + '</td>'; h += '</tr><tr><th>απόσταση στο διάστημα</th>'; for (t = 1; t <= N; t++) h += '<td>' + (t <= n ? 2 * t - 1 : '?') + '</td>'; h += '</tr><tr><th>συνολική απόσταση</th>'; for (t = 1; t <= N; t++) h += '<td>' + (t <= n && sum ? t * t : '?') + '</td>'; h += '</tr></table>';
      tb.innerHTML = h;
      say(inf, n === 0 ? 'Η μπάλα αφήνεται από ηρεμία. Τα κουδουνάκια είναι στις θέσεις όπου τη βρίσκει κάθε χτύπημα του ρολογιού.' : n < N ? 'Σε κάθε ίσο χρονικό διάστημα η μπάλα διανύει 1, 3, 5, … μονάδες: τους περιττούς αριθμούς.' : 'Οι αποστάσεις στα διαστήματα είναι οι περιττοί· οι συνολικές είναι τετράγωνα: s = t². Αυτός είναι ο νόμος του Γαλιλαίου (1638).');
    }
    draw();
  }

  /* ---------- Ιστορίες και γραφήματα ---------- */
  var STORY = [
    { p: [[0, 0], [10, 600], [20, 600], [30, 0]], yl: 'απόσταση από το σπίτι (m)', xl: 'χρόνος (min)', Y: 800, X: 30,
      o: ['Ο Άρης περπάτησε ως το περίπτερο, έμεινε εκεί 10 λεπτά και γύρισε σπίτι με τον ίδιο ρυθμό.', 'Ο Άρης ανέβηκε έναν λόφο, περπάτησε στην κορυφή και κατέβηκε από την άλλη πλευρά.', 'Ο Άρης περπάτησε 30 λεπτά χωρίς να σταματήσει.'],
      f: ['', 'Το γράφημα δεν είναι εικόνα του δρόμου! Ο κατακόρυφος άξονας δείχνει την απόσταση από το σπίτι, όχι το ύψος.', 'Από το 10ο ως το 20ό λεπτό η απόσταση μένει 600 m: ο Άρης δεν κινείται.'] },
    { p: [[0, 0], [20, 600], [25, 1500]], yl: 'απόσταση από το σπίτι (m)', xl: 'χρόνος (min)', Y: 1600, X: 25,
      o: ['Η Ελένη περπάτησε αργά στην αρχή και μετά έτρεξε γρήγορα.', 'Η Ελένη έτρεξε γρήγορα στην αρχή και μετά περπάτησε αργά.', 'Η Ελένη πήγε με τον ίδιο ρυθμό σε όλη τη διαδρομή.'],
      f: ['', 'Στα πρώτα 20 λεπτά διανύει 600 m, στα επόμενα 5 λεπτά 900 m. Πότε είναι πιο απότομη η γραμμή;', 'Η γραμμή «σπάει» στο 20ό λεπτό: αλλάζει ο ρυθμός.'] },
    { p: [[0, 800], [16, 0]], yl: 'απόσταση από το σχολείο (m)', xl: 'χρόνος (min)', Y: 1000, X: 20,
      o: ['Ο Μάριος ξεκίνησε 800 m μακριά από το σχολείο και περπάτησε προς αυτό.', 'Ο Μάριος έφυγε από το σχολείο και απομακρύνθηκε 800 m.', 'Ο Μάριος κατέβηκε μια κατηφόρα με το ποδήλατο.'],
      f: ['', 'Η απόσταση από το σχολείο μικραίνει: πλησιάζει, δεν απομακρύνεται.', 'Ο άξονας δείχνει απόσταση, όχι ύψος. Μια «κατηφόρα» στο γράφημα σημαίνει ότι η απόσταση μικραίνει.'] },
    { p: [[0, 20], [6, 20], [6, 5], [12, 5]], yl: 'χρήματα στο πορτοφόλι (€)', xl: 'ώρα της ημέρας', Y: 25, X: 12, step: true,
      o: ['Η Νεφέλη είχε 20 € και κάποια στιγμή ξόδεψε 15 € σε μια αγορά.', 'Η Νεφέλη ξόδευε λίγα λίγα χρήματα όλη τη μέρα.', 'Η Νεφέλη είχε 5 € και κέρδισε 15 €.'],
      f: ['', 'Το ποσό μένει ίδιο και ξαφνικά πέφτει: μία αγορά, όχι πολλές μικρές.', 'Διάβασε το γράφημα από αριστερά προς τα δεξιά: πρώτα 20 €, μετά 5 €.'] }
  ];
  function StoryApp(root) {
    var cur = 0, order = [0, 1, 2];
    var b0 = bar(root); el('span', 'kt-small', 'Γράφημα:', b0);
    var pb = STORY.map(function (s, i) { return btn(b0, String(i + 1), null, function () { cur = i; draw(); }); });
    var svg = board(680, 250, root, 'Γράφημα μιας ιστορίας'); el('div', 'kt-goal', 'Ποια ιστορία ταιριάζει στο γράφημα;', root);
    var ob = el('div', 'al-opts', null, root), inf = info(root);
    function draw() {
      pb.forEach(function (b, i) { b.classList.toggle('on', i === cur); }); clear(svg); var S = STORY[cur];
      var G = grid(svg, 0, S.X, 0, S.Y, 560, 190, 90, 20, S.X / 6, S.Y / 4);
      for (var t = 0; t <= S.X; t += S.X / 6) txt(svg, G.sx(t), 226, fmt(t), { s: 11, c: '#5d6470' });
      for (var y = 0; y <= S.Y; y += S.Y / 4) txt(svg, 84, G.sy(y) + 4, fmt(y), { s: 11, a: 'end', c: '#5d6470' });
      txt(svg, 370, 245, S.xl, { s: 12 }); var yl = txt(svg, 14, 115, S.yl, { s: 12 }); yl.setAttribute('transform', 'rotate(-90 14 115)');
      var d = S.p.map(function (q, i) { return (i ? 'L' : 'M') + G.sx(q[0]) + ',' + G.sy(q[1]); }).join('');
      sv('path', { d: d, fill: 'none', stroke: COL.blue, 'stroke-width': 4, 'stroke-linejoin': 'round' }, svg);
      ob.innerHTML = ''; order = [0, 1, 2].sort(function () { return Math.random() - 0.5; });
      order.forEach(function (k) { var b = btn(ob, S.o[k], null, function () { if (k === 0) say(inf, '✓ Σωστά! Κάθε κομμάτι του γραφήματος λέει ένα κομμάτι της ιστορίας.', 'ok'); else say(inf, S.f[k], 'warn'); }); b.setAttribute('data-i', k); });
      say(inf, 'Διάβασε πρώτα τους άξονες: τι δείχνει ο οριζόντιος και τι ο κατακόρυφος;');
    }
    draw();
  }

  /* ---------- Ανάλογα ποσά; ---------- */
  var PROP = [
    { t: 'Τυρί: κιλά → τιμή (€)', x: [1, 2, 3, 4, 5], f: function (x) { return 12 * x; }, p: true, k: 12 },
    { t: 'Ταξί: χιλιόμετρα → χρέωση (€)', x: [1, 2, 3, 4, 5], f: function (x) { return 3 + 2 * x; }, p: false, w: 'Το 1 km κοστίζει 5 €, τα 2 km 7 €, όχι 10 €. Υπάρχει η σταθερή χρέωση (σημαία) των 3 €.' },
    { t: 'Τετράγωνο: πλευρά → περίμετρος', x: [1, 2, 3, 4, 5], f: function (x) { return 4 * x; }, p: true, k: 4 },
    { t: 'Τετράγωνο: πλευρά → εμβαδόν', x: [1, 2, 3, 4, 5], f: function (x) { return x * x; }, p: false, w: 'Με διπλάσια πλευρά το εμβαδόν γίνεται τετραπλάσιο: 1 → 1, 2 → 4. Ο λόγος y/x αλλάζει.' },
    { t: 'Αυτοκίνητο με 80 km/h: ώρες → χιλιόμετρα', x: [1, 2, 3, 4, 5], f: function (x) { return 80 * x; }, p: true, k: 80 },
    { t: 'Κερί 20 cm που λιώνει 2 cm την ώρα: ώρες → ύψος (cm)', x: [1, 2, 3, 4, 5], f: function (x) { return 20 - 2 * x; }, p: false, w: 'Όσο περνούν οι ώρες το ύψος μικραίνει. Στα ανάλογα ποσά, αν το ένα διπλασιάζεται, διπλασιάζεται και το άλλο.' }
  ];
  function PropApp(root) {
    var cur = 0, showR = false;
    var b0 = bar(root); el('span', 'kt-small', 'Κατάσταση:', b0);
    var pb = PROP.map(function (s, i) { return btn(b0, String(i + 1), null, function () { cur = i; showR = false; draw(); }); });
    var goal = el('div', 'kt-goal', '', root), tb = el('div', 'al-tbl', null, root), svg = board(680, 230, root, 'Τα σημεία του πίνακα');
    var b1 = bar(root); el('span', null, 'Είναι ανάλογα ποσά; ', b1);
    var yes = btn(b1, 'Ναι', null, function () { ans(true); }), no = btn(b1, 'Όχι', null, function () { ans(false); }); btn(b1, 'Δείξε τον λόγο y : x', null, function () { showR = true; draw(); });
    var inf = info(root);
    function ans(v) { var P = PROP[cur]; if (v === P.p) say(inf, P.p ? '✓ Σωστά! Ο λόγος y : x είναι πάντα ' + P.k + ' και τα σημεία βρίσκονται σε ευθεία που περνά από την αρχή (0, 0): y = ' + P.k + 'x.' : '✓ Σωστά! ' + P.w, 'ok'); else say(inf, P.p ? 'Δες τον λόγο y : x σε κάθε στήλη. Αλλάζει;' : 'Όχι. ' + P.w, 'warn'); }
    function draw() {
      pb.forEach(function (b, i) { b.classList.toggle('on', i === cur); }); var P = PROP[cur]; goal.textContent = P.t;
      var h = '<table class="spiral-map"><tr><th>x</th>' + P.x.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr><tr><th>y</th>' + P.x.map(function (x) { return '<td>' + fmt(P.f(x)) + '</td>'; }).join('') + '</tr>';
      if (showR) h += '<tr><th>y : x</th>' + P.x.map(function (x) { return '<td>' + fmt(P.f(x) / x) + '</td>'; }).join('') + '</tr>';
      tb.innerHTML = h + '</table>';
      clear(svg); var ym = Math.max.apply(null, P.x.map(P.f)) * 1.15, G = grid(svg, 0, 6, 0, ym, 560, 190, 80, 15, 1, ym / 5);
      for (var t = 1; t <= 6; t++) txt(svg, G.sx(t), 222, String(t), { s: 11, c: '#5d6470' });
      for (var k = 0; k <= 5; k++) txt(svg, 74, G.sy(k * ym / 5) + 4, fmt(Math.round(k * ym / 5)), { s: 11, a: 'end', c: '#5d6470' });
      if (showR && P.p) plot(svg, G, P.f, 0, 6, COL.green, 2, 0, ym);
      P.x.forEach(function (x) { sv('circle', { cx: G.sx(x), cy: G.sy(P.f(x)), r: 6, fill: COL.red }, svg); });
      say(inf, 'Δύο ποσά είναι ανάλογα αν, όταν το ένα διπλασιάζεται (τριπλασιάζεται…), το ίδιο κάνει και το άλλο.');
    }
    draw();
  }

  /* ---------- Η ευθεία y = αx + β ---------- */
  function linStr(a, b) { var c = a === 1 ? '' : a === -1 ? '−' : fmt(a); return 'y = ' + (a === 0 ? '' : c + 'x') + (b === 0 ? (a === 0 ? '0' : '') : a === 0 ? fmt(b) : b < 0 ? ' − ' + fmt(-b) : ' + ' + fmt(b)); }
  function LinApp(root) {
    var A = 2, B = -1, mode = 0, Q = null;
    var b0 = bar(root), t1 = btn(b0, 'Εξερευνώ', null, function () { mode = 0; draw(); }), t2 = btn(b0, 'Βρες τον κανόνα', null, function () { mode = 1; newQ(); });
    var b1 = bar(root); var ra = range(b1, 'α =', -4, 4, A, function (v) { A = v; draw(); }, 0.5), rb = range(b1, 'β =', -6, 6, B, function (v) { B = v; draw(); }, 1);
    var goal = el('div', 'kt-goal', '', root), svg = board(680, 360, root, 'Η ευθεία y = αx + β'), inf = info(root);
    var pf = el('div', null, null, root), b2 = bar(pf); el('span', null, 'y = ', b2); var ia = inp(b2, 'α', 50); el('span', null, 'x + ', b2); var ib = inp(b2, 'β', 50); btn(b2, 'Έλεγχος', null, chkQ, 'tool-btn on'); btn(b2, '➜ Άλλη', null, newQ);
    function newQ() { var a, b; do { a = [-3, -2, -1, 1, 2, 3, 0.5, -0.5][Math.floor(Math.random() * 8)]; b = Math.floor(Math.random() * 9) - 4; } while (false); Q = [a, b]; ia.value = ''; ib.value = ''; draw(); }
    function chkQ() { var a = num(ia.value), b = num(ib.value); if (a == null || b == null) return say(inf, 'Γράψε δύο αριθμούς (π.χ. −2 και 3, ή 0,5).', 'warn'); if (a === Q[0] && b === Q[1]) say(inf, '✓ Σωστά! ' + linStr(a, b) + '. Το β το διάβασες στον άξονα y, το α από το «σκαλοπάτι».', 'ok'); else if (b !== Q[1]) say(inf, 'Το β είναι το σημείο όπου η ευθεία κόβει τον άξονα y (για x = 0).', 'warn'); else say(inf, 'Το β είναι σωστό. Για το α: όταν το x αυξάνεται κατά 1, πόσο αλλάζει το y;', 'warn'); }
    function draw() {
      t1.classList.toggle('on', !mode); t2.classList.toggle('on', !!mode); b1.style.display = mode ? 'none' : ''; pf.style.display = mode ? '' : 'none';
      var a = mode ? Q[0] : A, b = mode ? Q[1] : B, f = function (x) { return a * x + b; };
      clear(svg); var G = grid(svg, -8, 8, -8, 8, 400, 340, 20, 10);
      for (var t = -8; t <= 8; t += 2) if (t) { txt(svg, G.sx(t), G.sy(0) + 14, fmt(t), { s: 10, c: '#5d6470' }); txt(svg, G.sx(0) - 6, G.sy(t) + 4, fmt(t), { s: 10, a: 'end', c: '#5d6470' }); }
      plot(svg, G, f, -8, 8, COL.blue, 3, -8, 8);
      sv('circle', { cx: G.sx(0), cy: G.sy(b), r: 6, fill: COL.violet }, svg);
      var x1 = 1, x2 = 2; if (f(1) > 7 || f(2) > 7 || f(2) < -7) { x1 = -1; x2 = 0; }
      if (f(x1) >= -8 && f(x1) <= 8 && f(x2) >= -8 && f(x2) <= 8) {
        sv('line', { x1: G.sx(x1), y1: G.sy(f(x1)), x2: G.sx(x2), y2: G.sy(f(x1)), stroke: COL.red, 'stroke-width': 3 }, svg);
        sv('line', { x1: G.sx(x2), y1: G.sy(f(x1)), x2: G.sx(x2), y2: G.sy(f(x2)), stroke: COL.green, 'stroke-width': 3 }, svg);
        txt(svg, (G.sx(x1) + G.sx(x2)) / 2, G.sy(f(x1)) + (a >= 0 ? 15 : -6), '+1', { s: 12, c: COL.red, w: 700 }); txt(svg, G.sx(x2) + 6, (G.sy(f(x1)) + G.sy(f(x2))) / 2 + 4, (a >= 0 ? '+' : '') + fmt(a), { s: 12, a: 'start', c: COL.green, w: 700 });
      }
      if (!mode) {
        var h = 'x  |  ' + [-2, -1, 0, 1, 2].map(function (x) { return fmt(x); }).join('   ') ; txt(svg, 550, 40, 'Πίνακας τιμών', { w: 700 });
        [-2, -1, 0, 1, 2, 3].forEach(function (x, i) { txt(svg, 510, 70 + i * 24, 'x = ' + fmt(x), { s: 13 }); txt(svg, 600, 70 + i * 24, 'y = ' + fmt(f(x)), { s: 13, c: COL.blue, w: 700 }); });
        txt(svg, 555, 230, 'Κάθε φορά που το x', { s: 12 }); txt(svg, 555, 248, 'αυξάνεται κατά 1, το y', { s: 12 }); txt(svg, 555, 266, (a > 0 ? 'αυξάνεται' : a < 0 ? 'μειώνεται' : 'μένει ίδιο') + (a ? ' κατά ' + fmt(Math.abs(a)) : '') + '.', { s: 12, w: 700, c: COL.green });
        goal.textContent = linStr(a, b);
        say(inf, 'Το α (κλίση) λέει πόσο αλλάζει το y όταν το x αυξάνεται κατά 1. Το β είναι η τιμή του y για x = 0 (το μωβ σημείο).' + (b === 0 ? ' Με β = 0 η ευθεία περνά από την αρχή: ανάλογα ποσά.' : ''));
      } else { goal.textContent = 'Ποια είναι η εξίσωση της μπλε ευθείας;'; say(inf, 'Βρες πρώτα πού κόβει τον άξονα y. Μετά μέτρησε το «σκαλοπάτι».'); }
    }
    draw();
  }

  /* ---------- Ρυθμός μεταβολής ---------- */
  var RATEF = [
    { t: 'y = x²', f: function (x) { return x * x; }, X: [-4, 4], Y: [-2, 16] },
    { t: 'y = x³ − 3x', f: function (x) { return x * x * x - 3 * x; }, X: [-3, 3], Y: [-8, 8] },
    { t: 'y = √x', f: function (x) { return x < 0 ? NaN : Math.sqrt(x); }, X: [0, 9], Y: [-0.5, 3.5] },
    { t: 'Ύψος μπάλας h = 20t − 5t²', f: function (x) { return 20 * x - 5 * x * x; }, X: [0, 4], Y: [-2, 22] }
  ];
  function RateApp(root) {
    var cur = 0, a = 1, h = 2, mono = false, timer = null;
    var b0 = bar(root); var fb = RATEF.map(function (F, i) { return btn(b0, F.t, null, function () { cur = i; a = Math.max(F.X[0], Math.min(F.X[1] - 0.5, 1)); ra.value = a; ra.out.textContent = a; set(); }); });
    var b1 = bar(root); var ra = range(b1, 'x₀ =', -4, 8, a, function (v) { a = v; draw(); }, 0.5), rh = range(b1, 'h =', 0.05, 3, h, function (v) { h = v; draw(); }, 0.05);
    var b2 = bar(root); btn(b2, 'Το h → 0 ▶', null, shrink, 'tool-btn on'); chk(b2, ' Δείξε πού αυξάνεται / μειώνεται', function (v) { mono = v; draw(); });
    var svg = board(680, 330, root, 'Ρυθμός μεταβολής'), inf = info(root), inf2 = info(root);
    function set() { var F = RATEF[cur]; ra.min = F.X[0]; ra.max = F.X[1] - 0.5; draw(); }
    function shrink() { if (timer) clearInterval(timer); timer = setInterval(function () { h = Math.max(0.05, h * 0.85); rh.value = h.toFixed(2); rh.out.textContent = h.toFixed(2); draw(); if (h <= 0.05) { clearInterval(timer); timer = null; } }, 80); }
    function draw() {
      fb.forEach(function (b, i) { b.classList.toggle('on', i === cur); }); var F = RATEF[cur], f = F.f;
      if (a + h > F.X[1]) { h = Math.max(0.05, F.X[1] - a); rh.value = h; rh.out.textContent = fmt(h); }
      clear(svg); var G = grid(svg, F.X[0], F.X[1], F.Y[0], F.Y[1], 620, 300, 40, 15, (F.X[1] - F.X[0]) > 6 ? 1 : 0.5, (F.Y[1] - F.Y[0]) > 12 ? 2 : 1);
      for (var t = Math.ceil(F.X[0]); t <= F.X[1]; t++) if (t) txt(svg, G.sx(t), Math.min(312, Math.max(28, G.sy(0) + 14)), fmt(t), { s: 10, c: '#5d6470' });
      if (mono) { var step = (F.X[1] - F.X[0]) / 200; for (var x = F.X[0]; x < F.X[1]; x += step) { var dy = f(x + step) - f(x); if (!isFinite(dy)) continue; sv('rect', { x: G.sx(x), y: 300, width: 620 / 200 + 0.6, height: 10, fill: dy > 0 ? COL.green : COL.red, opacity: 0.6 }, svg); } }
      plot(svg, G, f, F.X[0], F.X[1], COL.blue, 3, F.Y[0] - 1, F.Y[1] + 1);
      var y0 = f(a), y1 = f(a + h), m = (y1 - y0) / h;
      var sec = function (x) { return y0 + m * (x - a); };
      plot(svg, G, sec, F.X[0], F.X[1], COL.violet, 2, F.Y[0], F.Y[1]).setAttribute('stroke-dasharray', '6 4');
      sv('line', { x1: G.sx(a), y1: G.sy(y0), x2: G.sx(a + h), y2: G.sy(y0), stroke: COL.red, 'stroke-width': 3 }, svg);
      sv('line', { x1: G.sx(a + h), y1: G.sy(y0), x2: G.sx(a + h), y2: G.sy(y1), stroke: COL.green, 'stroke-width': 3 }, svg);
      sv('circle', { cx: G.sx(a), cy: G.sy(y0), r: 6, fill: COL.ink }, svg); sv('circle', { cx: G.sx(a + h), cy: G.sy(y1), r: 6, fill: COL.gold }, svg);
      var d = (f(a + 1e-5) - f(a - 1e-5)) / 2e-5; if (!isFinite(d)) d = (f(a + 1e-5) - f(a)) / 1e-5;
      say(inf, 'Μέσος ρυθμός μεταβολής από x = ' + fmt(a) + ' ως x = ' + fmt(a + h) + ': Δy/Δx = (' + fmt(y1) + ' − ' + fmt(y0) + ')/' + fmt(h) + ' = ' + fmt(m) + '. Είναι η κλίση της μωβ ευθείας (τέμνουσας).');
      say(inf2, h <= 0.06 ? 'Όσο το h μικραίνει, η τέμνουσα γίνεται εφαπτομένη. Ο στιγμιαίος ρυθμός μεταβολής στο x = ' + fmt(a) + ' είναι περίπου ' + fmt(Math.round(d * 1000) / 1000) + '.' + (cur === 3 ? ' Για τη μπάλα: η ταχύτητα τη στιγμή t = ' + fmt(a) + ' σε m/s.' : '') : 'Πάτα «Το h → 0» και δες τι γίνεται με την τέμνουσα όταν το δεύτερο σημείο πλησιάζει το πρώτο.' + (mono ? ' Πράσινα: η συνάρτηση αυξάνεται· κόκκινα: μειώνεται.' : ''));
    }
    set();
  }

  /* ---------- Εκθετική μεταβολή ---------- */
  function ExpApp(root) {
    var mode = 0, n = 10, k = 8, b = 2;
    var b0 = bar(root), tabs = ['Ποιος κερδίζει;', 'Η σκακιέρα', 'Ο παράγοντας b'].map(function (t, i) { return btn(b0, t, null, function () { mode = i; draw(); }); });
    var b1 = bar(root); var rn = range(b1, 'x έως', 2, 20, n, function (v) { n = v; draw(); });
    var b2 = bar(root); var rk = range(b2, 'τετράγωνο', 1, 64, k, function (v) { k = v; draw(); });
    var b3 = bar(root); var rb = range(b3, 'b =', 0.5, 3, b, function (v) { b = v; draw(); }, 0.1);
    var svg = board(680, 320, root, 'Εκθετική μεταβολή'), inf = info(root), inf2 = info(root);
    function big(e) { var s = (BigInt(2) ** BigInt(e)).toString(); return s.replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
    function draw() {
      tabs.forEach(function (t, i) { t.classList.toggle('on', i === mode); }); b1.style.display = mode === 0 ? '' : 'none'; b2.style.display = mode === 1 ? '' : 'none'; b3.style.display = mode === 2 ? '' : 'none';
      clear(svg);
      if (mode === 0) {
        var fs = [[function (x) { return 100 * x; }, COL.green, 'y = 100x'], [function (x) { return x * x * x; }, COL.violet, 'y = x³'], [function (x) { return Math.pow(2, x); }, COL.red, 'y = 2ˣ']];
        var ym = Math.max(100 * n, n * n * n, Math.pow(2, n)) * 1.05, G = grid(svg, 0, n, 0, ym, 440, 280, 70, 15, n > 10 ? 2 : 1, ym / 5);
        for (var j = 0; j <= 5; j++) txt(svg, 64, G.sy(j * ym / 5) + 4, fmt(Math.round(j * ym / 5)), { s: 10, a: 'end', c: '#5d6470' });
        for (var t = 0; t <= n; t += n > 10 ? 2 : 1) txt(svg, G.sx(t), 310, String(t), { s: 10, c: '#5d6470' });
        fs.forEach(function (F, i) { plot(svg, G, F[0], 0, n, F[1], 3, 0, ym); txt(svg, 525, 40 + i * 24, F[2] + ' → ' + fmt(F[0](n)), { a: 'start', s: 12, c: F[1], w: 700 }); });
        var w = fs.slice().sort(function (p, q) { return q[0](n) - p[0](n); })[0][2];
        say(inf, 'Για x = ' + n + ': 100x = ' + fmt(100 * n) + ', x³ = ' + fmt(n * n * n) + ', 2ˣ = ' + fmt(Math.pow(2, n)) + '. Μπροστά είναι η ' + w + '.');
        say(inf2, 'Στην αρχή η 2ˣ μένει πίσω. Όμως ενώ οι άλλες προσθέτουν ή πολλαπλασιάζουν «λίγο», η 2ˣ διπλασιάζεται σε κάθε βήμα. Από το x = 10 και μετά δεν τη φτάνει καμία.');
      } else if (mode === 1) {
        var s = 34; for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) { var idx = r * 8 + c + 1; sv('rect', { x: 20 + c * s, y: 20 + r * s, width: s - 2, height: s - 2, fill: idx <= k ? (idx === k ? COL.red : COL.gold) : ((r + c) % 2 ? '#d8cbb2' : '#f1e8d6') }, svg); if (idx <= 6 || idx === k) txt(svg, 20 + c * s + s / 2, 20 + r * s + s / 2 + 4, idx <= 6 ? String(Math.pow(2, idx - 1)) : '', { s: 11, w: 700 }); }
        txt(svg, 320, 50, 'Στο τετράγωνο ' + k + ':', { a: 'start', s: 15, w: 700 });
        var tw = big(k - 1); txt(svg, 320, 78, '2^' + (k - 1) + ' =', { a: 'start', s: 13 }); txt(svg, 320, 100, tw.length > 30 ? tw.slice(0, 30) + '…' : tw, { a: 'start', s: 13, c: COL.red, w: 700 });
        txt(svg, 320, 140, 'Σύνολο ως εδώ: 2^' + k + ' − 1 =', { a: 'start', s: 13 }); var tt = (BigInt(2) ** BigInt(k) - 1n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); txt(svg, 320, 162, tt.length > 30 ? tt.slice(0, 30) + '…' : tt, { a: 'start', s: 13, c: COL.violet, w: 700 });
        var kg = Number(BigInt(2) ** BigInt(k) - 1n) * 0.00003; txt(svg, 320, 200, 'Βάρος (30 mg ο κόκκος): ' + (kg < 1 ? fmt(kg * 1000) + ' g' : kg < 1000 ? fmt(kg) + ' kg' : kg < 1e12 ? fmt(Math.round(kg / 1000)) + ' τόνοι' : '≈ ' + fmt(Math.round(kg / 1e11) / 10) + ' δισεκατομμύρια τόνοι'), { a: 'start', s: 13 });
        say(inf, 'Ο θρύλος: ο εφευρέτης του σκακιού ζήτησε 1 κόκκο ρυζιού στο 1ο τετράγωνο, 2 στο 2ο, 4 στο 3ο… διπλάσιους κάθε φορά.');
        say(inf2, k < 64 ? 'Μετακίνησε τον δρομέα ως το 64ο τετράγωνο.' : 'Στο 64ο τετράγωνο: 2⁶⁴ − 1 ≈ 1,8 · 10¹⁹ κόκκοι, περίπου χίλιες φορές η παγκόσμια ετήσια παραγωγή ρυζιού.');
      } else {
        var Gb = grid(svg, 0, 6, 0, 30, 560, 280, 70, 15, 1, 5); for (t = 0; t <= 6; t++) txt(svg, Gb.sx(t), 310, String(t), { s: 10, c: '#5d6470' }); for (j = 0; j <= 30; j += 5) txt(svg, 64, Gb.sy(j) + 4, String(j), { s: 10, a: 'end', c: '#5d6470' });
        var g = function (x) { return 10 * Math.pow(b, x); }; plot(svg, Gb, g, 0, 6, COL.red, 3, 0, 30);
        for (t = 0; t <= 6; t++) if (g(t) <= 30) sv('circle', { cx: Gb.sx(t), cy: Gb.sy(g(t)), r: 5, fill: COL.red }, svg);
        say(inf, 'y = 10 · ' + fmt(b) + 'ˣ: σε κάθε βήμα η ποσότητα πολλαπλασιάζεται με ' + fmt(b) + '. Τιμές: ' + [0, 1, 2, 3, 4].map(function (x) { return fmt(Math.round(g(x) * 100) / 100); }).join(', ') + ', …');
        say(inf2, b > 1 ? 'b > 1: εκθετική αύξηση (πληθυσμοί, ανατοκισμός, μια επιδημία στην αρχή της).' : b < 1 ? 'b < 1: εκθετική μείωση. Με b = 0,5 η ποσότητα υποδιπλασιάζεται σε κάθε βήμα (χρόνος ημιζωής).' : 'b = 1: η ποσότητα μένει σταθερή.');
      }
    }
    draw();
  }


  /* =====================================================================
     ΚΕΦΑΛΑΙΟ 6 · ΔΟΜΕΣ
     ===================================================================== */
  function ipoly(c, v) { // c[0] μεγιστοβάθμιος
    v = v || 'x'; var n = c.length - 1, s = '';
    c.forEach(function (a, i) { var d = n - i; if (!a) return; var A = Math.abs(a), co = (A === 1 && d > 0) ? '' : fmt(A), m = d === 0 ? '' : d === 1 ? v : v + (d === 2 ? '²' : d === 3 ? '³' : d === 4 ? '⁴' : '^' + d); s += (s ? (a < 0 ? ' − ' : ' + ') : (a < 0 ? '−' : '')) + co + m; });
    return s || '0';
  }

  /* ---------- Συμμετρικές εκφράσεις των ριζών (Lagrange, Galois) ---------- */
  var RSE = [[5, 6], [7, 12], [1, -6], [4, 1], [0, -2]];
  var RSX = [
    { t: 'x₁ + x₂', f: function (a, b) { return a + b; }, s: true, sp: 'S' },
    { t: 'x₁ · x₂', f: function (a, b) { return a * b; }, s: true, sp: 'P' },
    { t: 'x₁² + x₂²', f: function (a, b) { return a * a + b * b; }, s: true, sp: 'S² − 2P' },
    { t: 'x₁ − x₂', f: function (a, b) { return a - b; }, s: false },
    { t: '2x₁ + x₂', f: function (a, b) { return 2 * a + b; }, s: false },
    { t: '1/x₁ + 1/x₂', f: function (a, b) { return 1 / a + 1 / b; }, s: true, sp: 'S/P' },
    { t: '(x₁ − x₂)²', f: function (a, b) { return (a - b) * (a - b); }, s: true, sp: 'S² − 4P (η διακρίνουσα!)' }
  ];
  function RootSymApp(root) {
    var cur = 0, ex = 0, sw = false;
    var b0 = bar(root); el('span', 'kt-small', 'Εξίσωση:', b0);
    var eb = RSE.map(function (E, i) { return btn(b0, ipoly([1, -E[0], E[1]]) + ' = 0', null, function () { cur = i; sw = false; draw(); }); });
    var b1 = bar(root); el('span', 'kt-small', 'Έκφραση:', b1);
    var xb = RSX.map(function (X, i) { return btn(b1, X.t, null, function () { ex = i; sw = false; draw(); }); });
    var box = el('div', 'al-big', null, root), inf = info(root);
    var b2 = bar(root); el('span', null, 'Αλλάζει η τιμή αν ανταλλάξουμε τις ρίζες; ', b2);
    var by = btn(b2, 'Ναι', null, function () { guess(true); }), bn = btn(b2, 'Όχι', null, function () { guess(false); }); btn(b2, '⇄ Αντάλλαξε τις ρίζες', null, function () { sw = !sw; draw(); }, 'tool-btn on');
    var inf2 = info(root);
    function roots() { var E = RSE[cur], S = E[0], P = E[1], D = Math.sqrt(S * S - 4 * P); return [(S + D) / 2, (S - D) / 2]; }
    function rs(v) { return Math.abs(v - Math.round(v)) < 1e-9 ? fmt(v) : fmt(Math.round(v * 1000) / 1000); }
    function guess(v) { var X = RSX[ex]; if (v === !X.s) say(inf2, X.s ? '✓ Σωστά: η έκφραση είναι συμμετρική. Γράφεται με τα S = ' + RSE[cur][0] + ' και P = ' + RSE[cur][1] + ': ' + X.t + ' = ' + X.sp + '. Υπολογίζεται χωρίς να λύσουμε την εξίσωση!' : '✓ Σωστά: η τιμή αλλάζει. Η έκφραση «ξεχωρίζει» τις ρίζες, γι’ αυτό δεν γράφεται μόνο με τα S και P.', 'ok'); else say(inf2, 'Πάτα «Αντάλλαξε τις ρίζες» και σύγκρινε τις δύο τιμές.', 'warn'); }
    function draw() {
      eb.forEach(function (b, i) { b.classList.toggle('on', i === cur); }); xb.forEach(function (b, i) { b.classList.toggle('on', i === ex); });
      var r = roots(), a = sw ? r[1] : r[0], b = sw ? r[0] : r[1], X = RSX[ex];
      box.textContent = 'x₁ = ' + rs(a) + ',  x₂ = ' + rs(b) + '   →   ' + X.t + ' = ' + rs(X.f(a, b));
      say(inf, 'Οι ρίζες της ' + ipoly([1, -RSE[cur][0], RSE[cur][1]]) + ' = 0 είναι ' + rs(r[0]) + ' και ' + rs(r[1]) + '. Άθροισμα S = ' + RSE[cur][0] + ', γινόμενο P = ' + RSE[cur][1] + ' (Viète). ' + (sw ? 'Τώρα οι ρίζες είναι ανταλλαγμένες.' : ''));
      say(inf2, 'Πρόβλεψε πρώτα, μετά έλεγξε με την ανταλλαγή.');
    }
    draw();
  }

  /* ---------- Ιδιότητες των πράξεων ---------- */
  function LawsApp(root) {
    var mode = 0, op = '+', A = 8, B = 3, C = 2;
    var b0 = bar(root), t1 = btn(b0, 'Αλλάζει η σειρά;', null, function () { mode = 0; draw(); }), t2 = btn(b0, 'Άρτιοι και περιττοί', null, function () { mode = 1; draw(); });
    var p0 = el('div', null, null, root), b1 = bar(p0); el('span', 'kt-small', 'Πράξη:', b1);
    var ob = ['+', '−', '×', ':'].map(function (o) { return btn(b1, o, null, function () { op = o; draw(); }); });
    var b2 = bar(p0); range(b2, 'α =', 1, 12, A, function (v) { A = v; draw(); }); range(b2, 'β =', 1, 12, B, function (v) { B = v; draw(); }); range(b2, 'γ =', 1, 12, C, function (v) { C = v; draw(); });
    var out = el('div', 'al-tbl', null, p0), inf = info(p0);
    var p1 = el('div', null, null, root); el('div', 'kt-goal', 'Πάτα τα κελιά για να γράψεις Α (άρτιος) ή Π (περιττός). Μετά «Έλεγχος».', p1);
    var tb = el('div', 'al-tbl', null, p1), b3 = bar(p1); btn(b3, 'Έλεγχος', null, chkP, 'tool-btn on'); btn(b3, 'Καθάρισε', null, function () { G = {}; drawP(); }); var inf2 = info(p1), G = {};
    function f(o, x, y) { return o === '+' ? x + y : o === '−' ? x - y : o === '×' ? x * y : x / y; }
    function v(x) { return Math.abs(x - Math.round(x)) < 1e-9 ? fmt(x) : fmt(Math.round(x * 1000) / 1000); }
    function drawP() {
      var h = '<table class="spiral-map"><tr><th>+</th><th>Α</th><th>Π</th><th style="width:30px"></th><th>×</th><th>Α</th><th>Π</th></tr>';
      ['Α', 'Π'].forEach(function (r, i) { h += '<tr><th>' + r + '</th>'; [0, 1].forEach(function (j) { h += '<td data-k="s' + i + j + '" style="cursor:pointer;min-width:40px;text-align:center;font-weight:700">' + (G['s' + i + j] || '·') + '</td>'; }); h += '<td></td><th>' + r + '</th>'; [0, 1].forEach(function (j) { h += '<td data-k="p' + i + j + '" style="cursor:pointer;min-width:40px;text-align:center;font-weight:700">' + (G['p' + i + j] || '·') + '</td>'; }); h += '</tr>'; });
      tb.innerHTML = h + '</table>';
      tb.querySelectorAll('td[data-k]').forEach(function (td) { td.addEventListener('click', function () { var k = td.getAttribute('data-k'); G[k] = G[k] === 'Α' ? 'Π' : 'Α'; drawP(); }); });
    }
    function chkP() { var R = { s00: 'Α', s01: 'Π', s10: 'Π', s11: 'Α', p00: 'Α', p01: 'Α', p10: 'Α', p11: 'Π' }, bad = Object.keys(R).filter(function (k) { return G[k] !== R[k]; });
      if (!bad.length) say(inf2, '✓ Σωστά! Δεν χρειάζεται να ξέρουμε τους αριθμούς: αρκεί αν είναι άρτιοι ή περιττοί. Δύο «αριθμοί» (Α, Π) με τις δικές τους πράξεις: μια μικρή άλγεβρα!', 'ok');
      else say(inf2, 'Δοκίμασε με παραδείγματα: π.χ. ' + (bad[0][0] === 's' ? '3 + 5 = 8 ή 2 + 3 = 5.' : '3 × 5 = 15 ή 2 × 3 = 6.'), 'warn'); }
    function draw() {
      t1.classList.toggle('on', !mode); t2.classList.toggle('on', !!mode); p0.style.display = mode ? 'none' : ''; p1.style.display = mode ? '' : 'none';
      if (mode) { drawP(); say(inf2, 'Άρτιος + περιττός = ; Δοκίμασε μερικά ζευγάρια αριθμών.'); return; }
      ob.forEach(function (b) { b.classList.toggle('on', b.textContent === op); });
      var ab = f(op, A, B), ba = f(op, B, A), l = f(op, f(op, A, B), C), r = f(op, A, f(op, B, C));
      out.innerHTML = '<table class="spiral-map"><tr><th>α ' + op + ' β</th><td>' + A + ' ' + op + ' ' + B + ' = ' + v(ab) + '</td><th>β ' + op + ' α</th><td>' + B + ' ' + op + ' ' + A + ' = ' + v(ba) + '</td></tr><tr><th>(α ' + op + ' β) ' + op + ' γ</th><td>' + v(ab) + ' ' + op + ' ' + C + ' = ' + v(l) + '</td><th>α ' + op + ' (β ' + op + ' γ)</th><td>' + A + ' ' + op + ' ' + v(f(op, B, C)) + ' = ' + v(r) + '</td></tr></table>';
      var com = Math.abs(ab - ba) < 1e-9, ass = Math.abs(l - r) < 1e-9;
      say(inf, (com ? 'Η αλλαγή σειράς δεν άλλαξε το αποτέλεσμα. ' : 'Η αλλαγή σειράς άλλαξε το αποτέλεσμα! ') + (ass ? 'Ούτε η αλλαγή στις παρενθέσεις. ' : 'Η αλλαγή στις παρενθέσεις άλλαξε το αποτέλεσμα! ') + (op === '+' || op === '×' ? (op === '+' ? 'Η πρόσθεση' : 'Ο πολλαπλασιασμός') + ' είναι πάντα αντιμεταθετικ' + (op === '+' ? 'ή' : 'ός') + ' και προσεταιριστικ' + (op === '+' ? 'ή' : 'ός') + ': δοκίμασε όποιους αριθμούς θέλεις.' : 'Η ' + (op === '−' ? 'αφαίρεση' : 'διαίρεση') + ' δεν έχει αυτές τις ιδιότητες' + (com && ass ? ' (εδώ συνέπεσε! δοκίμασε άλλους αριθμούς).' : '.')));
    }
    draw();
  }

  /* ---------- Η αριθμητική του ρολογιού ---------- */
  function ClockApp(root) {
    var n = 12, op = '+', A = 9, B = 5;
    var b0 = bar(root); range(b0, 'ρολόι με n =', 2, 12, n, function (v) { n = v; A = Math.min(A, n - 1); B = Math.min(B, n - 1); ra.max = n - 1; rb.max = n - 1; ra.value = A; ra.out.textContent = A; rb.value = B; rb.out.textContent = B; draw(); });
    var ob = ['+', '×'].map(function (o) { return btn(b0, o === '+' ? 'πρόσθεση' : 'πολλαπλασιασμός', null, function () { op = o; draw(); }); });
    var b1 = bar(root); var ra = range(b1, 'α =', 0, 11, A, function (v) { A = v; draw(); }), rb = range(b1, 'β =', 0, 11, B, function (v) { B = v; draw(); });
    var svg = board(680, 300, root, 'Το ρολόι'), inf = info(root), inf2 = info(root);
    function draw() {
      ob.forEach(function (b, i) { b.classList.toggle('on', (i === 0) === (op === '+')); });
      clear(svg); var cx = 140, cy = 150, R = 110, res = op === '+' ? (A + B) % n : (A * B) % n;
      sv('circle', { cx: cx, cy: cy, r: R + 14, fill: '#fff', stroke: COL.ink, 'stroke-width': 3 }, svg);
      for (var k = 0; k < n; k++) { var an = -Math.PI / 2 + 2 * Math.PI * k / n, x = cx + R * Math.cos(an), y = cy + R * Math.sin(an); sv('circle', { cx: x, cy: y, r: 13, fill: k === res ? COL.green : k === A ? COL.blue : '#f3f4f6', stroke: COL.soft }, svg); txt(svg, x, y + 5, String(k), { s: 13, w: 700, c: k === res || k === A ? '#fff' : COL.ink }); }
      var ar = -Math.PI / 2 + 2 * Math.PI * res / n; sv('line', { x1: cx, y1: cy, x2: cx + (R - 22) * Math.cos(ar), y2: cy + (R - 22) * Math.sin(ar), stroke: COL.green, 'stroke-width': 4 }, svg); sv('circle', { cx: cx, cy: cy, r: 5, fill: COL.ink }, svg);
      // πίνακας Cayley
      var s = Math.min(22, 380 / n), x0 = 300 + s, y0 = 20 + s;
      txt(svg, 300 + s / 2, 20 + s / 2 + 4, op, { s: 12, w: 700 });
      for (var i = 0; i < n; i++) { txt(svg, x0 + i * s + s / 2, 20 + s / 2 + 4, String(i), { s: 11, w: 700, c: COL.blue }); txt(svg, 300 + s / 2, y0 + i * s + s / 2 + 4, String(i), { s: 11, w: 700, c: COL.blue });
        for (var j = 0; j < n; j++) { var v = op === '+' ? (i + j) % n : (i * j) % n; sv('rect', { x: x0 + j * s, y: y0 + i * s, width: s - 1, height: s - 1, fill: i === A && j === B ? COL.green : v === (op === '+' ? 0 : 1) ? '#fde7c4' : i === A ? '#dbeafe' : '#f7f7f8' }, svg); txt(svg, x0 + j * s + s / 2, y0 + i * s + s / 2 + 4, String(v), { s: Math.min(11, s * 0.5), c: i === A && j === B ? '#fff' : COL.ink }); } }
      say(inf, A + ' ' + op + ' ' + B + ' = ' + (op === '+' ? A + B : A * B) + ', και στο ρολόι των ' + n + ': ' + res + ' (το υπόλοιπο της διαίρεσης με ' + n + '). ' + (op === '+' ? 'Στον πίνακα, τα πορτοκαλί κελιά είναι το 0: κάθε αριθμός έχει «αντίθετο».' : 'Στον πίνακα, τα πορτοκαλί κελιά είναι το 1: ο αριθμός της γραμμής έχει «αντίστροφο».'));
      if (op === '×') { var inv = []; for (i = 1; i < n; i++) { for (j = 1; j < n; j++) if ((i * j) % n === 1) { inv.push(i + '↔' + j); break; } }
        var prime = n > 1 && [2, 3, 5, 7, 11].indexOf(n) >= 0; var cnt = 0; for (i = 1; i < n; i++) for (j = 1; j < n; j++) if ((i * j) % n === 1) { cnt++; break; }
        say(inf2, 'Αντίστροφοι: ' + (inv.join(', ') || 'κανένας') + '. ' + (prime ? 'Το ' + n + ' είναι πρώτος: κάθε αριθμός εκτός από το 0 έχει αντίστροφο, όπως στους ρητούς.' : 'Το ' + n + ' δεν είναι πρώτος: μόνο ' + cnt + ' από τους ' + (n - 1) + ' μη μηδενικούς έχουν αντίστροφο.' + (function () { for (var a = 2; a < n; a++) for (var b = 2; b < n; b++) if ((a * b) % n === 0) return ' Και κάτι παράξενο: ' + a + ' × ' + b + ' = 0, χωρίς κανένας να είναι 0!'; return ''; })()));
      } else say(inf2, 'Στην πρόσθεση του ρολογιού ισχύουν όλες οι γνωστές ιδιότητες: αντιμεταθετική, προσεταιριστική, ουδέτερο το 0, και κάθε α έχει αντίθετο, το ' + n + ' − α.');
    }
    draw();
  }

  /* ---------- Διαίρεση πολυωνύμου με x − ρ (σχήμα Horner) ---------- */
  var PDP = [[1, -6, 11, -6], [2, -3, 0, 5], [1, 0, 0, -8], [1, -1, -7, 1, 6], [1, 2, -5, -6]];
  function PdivApp(root) {
    var C = PDP[0].slice(), r = 2, step = 0;
    var b0 = bar(root); el('span', 'kt-small', 'P(x) =', b0);
    PDP.forEach(function (p) { btn(b0, ipoly(p), null, function () { C = p.slice(); ii.value = C.join(', '); step = 0; draw(); }); });
    var b1 = bar(root); el('span', null, 'ή συντελεστές: ', b1); var ii = inp(b1, 'π.χ. 1, −6, 11, −6', 180); ii.value = C.join(', '); btn(b1, 'Χρήση', null, function () { var a = ii.value.split(/[,;\s]+/).filter(Boolean).map(num); if (a.length < 2 || a.length > 6 || a.some(function (z) { return z == null; })) return say(inf, 'Γράψε 2 ως 6 ακέραιους συντελεστές, από τον μεγιστοβάθμιο, χωρισμένους με κόμμα.', 'warn'); C = a; step = 0; draw(); });
    var b2 = bar(root); var rr = range(b2, 'Διαιρέτης x − ρ, ρ =', -4, 4, r, function (v) { r = v; step = 0; draw(); }); btn(b2, 'Επόμενο βήμα ▶', null, function () { step = Math.min(C.length, step + 1); draw(); }, 'tool-btn on'); btn(b2, 'Όλα', null, function () { step = C.length; draw(); });
    var eq = el('div', 'al-big', null, root), tb = el('div', 'al-tbl', null, root), inf = info(root), inf2 = info(root);
    function draw() {
      var n = C.length, q = [], acc = 0, row2 = [];
      for (var i = 0; i < n; i++) { var add = i ? acc * r : 0; row2.push(i ? add : null); acc = C[i] + add; q.push(acc); }
      eq.textContent = '(' + ipoly(C) + ') : (x ' + (r < 0 ? '+ ' + (-r) : '− ' + r) + ')';
      var h = '<table class="spiral-map"><tr><th>ρ = ' + r + '</th>' + C.map(function (c) { return '<td>' + fmt(c) + '</td>'; }).join('') + '</tr><tr><th></th>' + row2.map(function (z, i) { return '<td>' + (z == null ? '' : i < step ? fmt(z) : '') + '</td>'; }).join('') + '</tr><tr><th></th>' + q.map(function (z, i) { return '<td style="font-weight:700;' + (i === n - 1 ? 'color:' + COL.red : '') + '">' + (i < step ? fmt(z) : '?') + '</td>'; }).join('') + '</tr></table>';
      tb.innerHTML = h;
      var P = 0; C.forEach(function (c) { P = P * r + c; });
      if (step < n) { say(inf, step === 0 ? 'Σχήμα Horner: κατέβασε τον πρώτο συντελεστή.' : 'Πολλαπλασίασε τον τελευταίο αριθμό της κάτω γραμμής με ρ = ' + r + ', γράψ’ τον κάτω από τον επόμενο συντελεστή και πρόσθεσε.'); say(inf2, ''); }
      else { var rem = q[n - 1];
        sayH(inf, 'Πηλίκο π(x) = ' + ipoly(q.slice(0, n - 1)) + ', υπόλοιπο υ = ' + fmt(rem) + '. Άρα P(x) = (x ' + (r < 0 ? '+ ' + (-r) : '− ' + r) + ') · (' + ipoly(q.slice(0, n - 1)) + ') ' + (rem < 0 ? '− ' + fmt(-rem) : '+ ' + fmt(rem)) + '.', rem === 0 ? 'ok' : '');
        say(inf2, 'Θεώρημα υπολοίπου: P(' + fmt(r) + ') = ' + fmt(P) + ' = υπόλοιπο. ' + (rem === 0 ? 'Το υπόλοιπο είναι 0: το ' + fmt(r) + ' είναι ρίζα και το x ' + (r < 0 ? '+ ' + (-r) : '− ' + r) + ' είναι παράγοντας του P(x)!' : 'Δοκίμασε άλλο ρ για να βρεις ρίζα (υπόλοιπο 0).'));
      }
    }
    draw();
  }

  /* ---------- Οι συμμετρίες ενός σχήματος ---------- */
  function symEls(k) {
    var E = [], i;
    for (i = 0; i < k; i++) (function (t) { E.push({ n: t ? 'Στροφή ' + (360 / k * t) + '°' : 'Ταυτοτική', s: t ? 'R' + (360 / k * t) : 'I', f: function (p) { return (p + t) % k; }, ax: null }); })(i);
    if (k === 3) [0, 1, 2].forEach(function (j) { E.push({ n: 'Ανάκλαση ως προς τον άξονα ' + (j + 1), s: 'Σ' + (j + 1), f: function (p) { return ((2 * j - p) % 3 + 3) % 3; }, ax: [j, null] }); });
    else { E.push({ n: 'Ανάκλαση ως προς τη διαγώνιο 1', s: 'Δ1', f: function (p) { return ((0 - p) % 4 + 4) % 4; }, ax: [0, 2] }); E.push({ n: 'Ανάκλαση ως προς τη διαγώνιο 2', s: 'Δ2', f: function (p) { return ((2 - p) % 4 + 4) % 4; }, ax: [1, 3] });
      E.push({ n: 'Ανάκλαση ως προς τον κατακόρυφο άξονα', s: 'Κ', f: function (p) { return ((1 - p) % 4 + 4) % 4; }, ax: 'v' }); E.push({ n: 'Ανάκλαση ως προς τον οριζόντιο άξονα', s: 'Ο', f: function (p) { return ((3 - p) % 4 + 4) % 4; }, ax: 'h' }); }
    return E;
  }
  function SymApp(root) {
    var k = 3, E = symEls(3), st = [0, 1, 2], hist = [], tab = false;
    var b0 = bar(root); var s3 = btn(b0, 'Ισόπλευρο τρίγωνο', null, function () { k = 3; reset(); }), s4 = btn(b0, 'Τετράγωνο', null, function () { k = 4; reset(); }); chk(b0, ' Πίνακας σύνθεσης', function (v) { tab = v; draw(); });
    var b1 = el('div', 'al-opts', null, root), svg = board(680, 300, root, 'Συμμετρίες'), inf = info(root), inf2 = info(root);
    var b2 = bar(root); btn(b2, 'Από την αρχή', null, function () { st = []; for (var i = 0; i < k; i++) st.push(i); hist = []; draw(); });
    function reset() { E = symEls(k); st = []; for (var i = 0; i < k; i++) st.push(i); hist = []; b1.innerHTML = ''; E.forEach(function (e, i) { btn(b1, e.s + ': ' + e.n, null, function () { apply(i); }); }); draw(); }
    function apply(i) { var ns = []; for (var p = 0; p < k; p++) ns[E[i].f(p)] = st[p]; st = ns; hist.push(E[i].s); draw(); }
    function ident(s) { for (var i = 0; i < E.length; i++) { var t = []; for (var p = 0; p < k; p++) t[E[i].f(p)] = p; if (t.join() === s.join()) return E[i]; } return null; }
    function comp(a, b) { var s = []; for (var p = 0; p < k; p++) s[b.f(a.f(p))] = p; return ident(s); }
    function pos(p, cx, cy, R) { var an = k === 3 ? -Math.PI / 2 + 2 * Math.PI * p / 3 : -3 * Math.PI / 4 + Math.PI / 2 * p; return [cx + R * Math.cos(an), cy + R * Math.sin(an)]; }
    function draw() {
      s3.classList.toggle('on', k === 3); s4.classList.toggle('on', k === 4); clear(svg);
      var cx = tab ? 152 : 340, cy = 155, R = 108, L = ['Α', 'Β', 'Γ', 'Δ'], CL = [COL.red, COL.blue, COL.gold, COL.green];
      var pts = []; for (var p = 0; p < k; p++) pts.push(pos(p, cx, cy, R));
      sv('polygon', { points: pts.map(function (q) { return q.join(','); }).join(' '), fill: '#eef2f7', stroke: COL.ink, 'stroke-width': 3 }, svg);
      E.forEach(function (e) { if (!e.ax) return; var p1, p2; if (e.ax === 'v') { p1 = [cx, cy - R - 10]; p2 = [cx, cy + R + 10]; } else if (e.ax === 'h') { p1 = [cx - R - 10, cy]; p2 = [cx + R + 10, cy]; } else { var a = pos(e.ax[0], cx, cy, R + 12); p1 = a; p2 = e.ax[1] == null ? [cx - (a[0] - cx) * 0.75, cy - (a[1] - cy) * 0.75] : pos(e.ax[1], cx, cy, R + 12); }
        sv('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: COL.soft, 'stroke-dasharray': '5 4', 'stroke-width': 1.5 }, svg); txt(svg, cx + (p1[0] - cx) * 1.22, cy + (p1[1] - cy) * 1.22 + 4, e.s, { s: 11, c: COL.gray, w: 700 }); });
      pts.forEach(function (q, p) { sv('circle', { cx: q[0], cy: q[1], r: 15, fill: CL[st[p]] }, svg); txt(svg, q[0], q[1] + 5, L[st[p]], { c: '#fff', w: 700, s: 14 }); });
      if (tab) { var s = 230 / E.length, x0 = 300 + s, y0 = 25 + s; txt(svg, 300 + s / 2, 25 + s / 2 + 4, '∘', { s: 12, w: 700 });
        E.forEach(function (a, i) { txt(svg, 300 + s / 2, y0 + i * s + s / 2 + 4, a.s, { s: 11, w: 700, c: COL.blue }); txt(svg, x0 + i * s + s / 2, 25 + s / 2 + 4, a.s, { s: 11, w: 700, c: COL.violet });
          E.forEach(function (b, j) { var c = comp(a, b); sv('rect', { x: x0 + j * s, y: y0 + i * s, width: s - 1, height: s - 1, fill: c.s === 'I' ? '#fde7c4' : '#f7f7f8' }, svg); txt(svg, x0 + j * s + s / 2, y0 + i * s + s / 2 + 4, c.s, { s: 10 }); }); });
        txt(svg, 300, 12, 'γραμμή: πρώτα · στήλη: μετά', { s: 11, a: 'start', c: COL.gray }); }
      var now = null; for (var i = 0; i < E.length; i++) { var t = []; for (var q = 0; q < k; q++) t[E[i].f(q)] = q; if (t.join() === st.join()) now = E[i]; }
      say(inf, hist.length ? 'Έκανες: ' + hist.join(', ') + '. Το σχήμα είναι σαν να έκανες μόνο μία συμμετρία: ' + (now ? now.s + ' (' + now.n + ')' : '?') + '.' : 'Το ' + (k === 3 ? 'ισόπλευρο τρίγωνο' : 'τετράγωνο') + ' έχει ' + E.length + ' συμμετρίες. Πάτα μία ή περισσότερες: τι παρατηρείς;');
      say(inf2, 'Δύο συμμετρίες στη σειρά δίνουν πάντα μια συμμετρία (κλειστότητα)· η Ταυτοτική I δεν αλλάζει τίποτα· κάθε συμμετρία «ξεγίνεται» με μια άλλη (αντίστροφη). Δοκίμασε όμως: ' + (k === 3 ? 'R120 και μετά Σ1, ή Σ1 και μετά R120' : 'R90 και μετά Κ, ή Κ και μετά R90') + '. Βγαίνει το ίδιο;');
    }
    reset();
  }


  /* =====================================================================
     ΚΕΦΑΛΑΙΟ 7 · ΕΙΔΙΚΑ ΘΕΜΑΤΑ
     ===================================================================== */
  /* ---------- Ο αλγόριθμος του Ήρωνα ---------- */
  function HeronApp(root) {
    var N = 2, x0 = 1, it = 0;
    var b0 = bar(root); el('span', 'kt-small', 'Τετραγωνική ρίζα του', b0);
    var nb = [2, 3, 10, 50, 720].map(function (v) { return btn(b0, String(v), null, function () { N = v; x0 = v === 720 ? 27 : 1; it = 0; draw(); }); });
    var b1 = bar(root); btn(b1, '◀ Πίσω', null, function () { it = Math.max(0, it - 1); draw(); }); btn(b1, 'Επόμενη επανάληψη ▶', null, function () { it = Math.min(6, it + 1); draw(); }, 'tool-btn on');
    var svg = board(680, 300, root, 'Ο αλγόριθμος του Ήρωνα'), tb = el('div', 'al-tbl', null, root), inf = info(root);
    function draw() {
      nb.forEach(function (b) { b.classList.toggle('on', +b.textContent === N); });
      var xs = [x0]; for (var i = 0; i < 6; i++) { var x = xs[xs.length - 1]; xs.push((x + N / x) / 2); }
      var x = xs[it], y = N / x, M = Math.max(x, y, Math.sqrt(N)) * 1.05, s = 260 / M; clear(svg);
      sv('rect', { x: 30, y: 280 - y * s, width: x * s, height: y * s, fill: COL.blue, opacity: 0.55, stroke: COL.blue, 'stroke-width': 2 }, svg);
      var r = Math.sqrt(N); sv('rect', { x: 30, y: 280 - r * s, width: r * s, height: r * s, fill: 'none', stroke: COL.red, 'stroke-dasharray': '6 4', 'stroke-width': 2 }, svg);
      txt(svg, 30 + x * s / 2, 295, 'x = ' + fmt(x), { s: 12, w: 700, c: COL.blue }); txt(svg, 34 + x * s, 280 - y * s / 2, 'N/x = ' + fmt(y), { s: 12, w: 700, c: COL.blue, a: 'start' });
      txt(svg, 470, 40, 'Ορθογώνιο με εμβαδόν N = ' + N, { s: 14, w: 700 }); txt(svg, 470, 64, 'Επανάληψη ' + it, { s: 13 });
      txt(svg, 470, 100, 'νέα πλευρά = μέσος όρος των δύο:', { s: 12 }); txt(svg, 470, 122, '(x + N/x) / 2', { s: 14, w: 700, c: COL.violet });
      txt(svg, 470, 170, 'κόκκινο: το τετράγωνο που ψάχνουμε', { s: 11, c: COL.red }); txt(svg, 470, 190, '(πλευρά √' + N + ' ≈ ' + (Math.round(r * 1e6) / 1e6).toString().replace('.', ',') + ')', { s: 11, c: COL.red });
      var h = '<table class="spiral-map"><tr><th>επανάληψη</th><th>x</th><th>N/x</th><th>x²</th><th>σωστά δεκαδικά</th></tr>';
      for (i = 0; i <= it; i++) { var err = Math.abs(xs[i] - r), d = err < 1e-15 ? '15+' : Math.max(0, Math.floor(-Math.log10(err))); h += '<tr><td>' + i + '</td><td>' + xs[i].toFixed(10).replace('.', ',') + '</td><td>' + (N / xs[i]).toFixed(10).replace('.', ',') + '</td><td>' + (xs[i] * xs[i]).toFixed(8).replace('.', ',') + '</td><td>' + d + '</td></tr>'; }
      tb.innerHTML = h + '</table>';
      say(inf, it === 0 ? 'Ξεκινάμε με μια πρόχειρη πλευρά x = ' + fmt(x0) + '. Το ορθογώνιο x × (N/x) έχει πάντα εμβαδόν ' + N + ', αλλά δεν είναι τετράγωνο.' : 'Κάθε επανάληψη κάνει το ορθογώνιο πιο «τετράγωνο». Τα σωστά δεκαδικά περίπου διπλασιάζονται σε κάθε βήμα!');
    }
    draw();
  }

  /* ---------- Μάντεψε τον αριθμό (δυαδική αναζήτηση) ---------- */
  function GuessApp(root) {
    var mode = 0, secret, lo, hi, tries, log, done;
    var b0 = bar(root), t1 = btn(b0, 'Εγώ μαντεύω', null, function () { mode = 0; reset(); }), t2 = btn(b0, 'Μαντεύει ο υπολογιστής', null, function () { mode = 1; reset(); });
    var goal = el('div', 'kt-goal', '', root), svg = board(680, 90, root, 'Αριθμογραμμή 1–100'), p0 = el('div', null, null, root);
    var b1 = bar(p0); el('span', null, 'Η μαντεψιά μου: ', b1); var ii = inp(b1, '1–100', 70); btn(b1, 'Δοκίμασε', null, guess, 'tool-btn on');
    var p1 = el('div', null, null, root), b2 = bar(p1); var bl = btn(b2, 'Μεγαλύτερος', null, function () { ans(1); }), bs = btn(b2, 'Μικρότερος', null, function () { ans(-1); }), be = btn(b2, 'Το βρήκες!', null, function () { ans(0); }, 'tool-btn on');
    var b3 = bar(root); btn(b3, 'Νέο παιχνίδι', null, reset); var inf = info(root), lg = el('div', 'al-log', null, root);
    function reset() { secret = 1 + Math.floor(Math.random() * 100); lo = 1; hi = 100; tries = 0; log = []; done = false; ii.value = '';
      t1.classList.toggle('on', !mode); t2.classList.toggle('on', !!mode); p0.style.display = mode ? 'none' : ''; p1.style.display = mode ? '' : 'none';
      goal.textContent = mode ? 'Σκέψου έναν αριθμό από 1 ως 100. Ο υπολογιστής θα τον βρει σε το πολύ 7 ερωτήσεις.' : 'Ο υπολογιστής σκέφτηκε έναν αριθμό από 1 ως 100. Βρες τον με όσο λιγότερες ερωτήσεις μπορείς.';
      if (mode) ask(); else say(inf, 'Συμβουλή: η καλύτερη πρώτη ερώτηση χωρίζει τις δυνατότητες στη μέση.'); draw(); }
    function mid() { return Math.floor((lo + hi) / 2); }
    function ask() { if (lo > hi) { say(inf, 'Κάτι δεν πάει καλά: οι απαντήσεις σου αντιφάσκουν. Ξεκίνα πάλι.', 'warn'); done = true; return; } tries++; say(inf, 'Ερώτηση ' + tries + ': είναι ο αριθμός σου το ' + mid() + '; (διάστημα ' + lo + '–' + hi + ', ' + (hi - lo + 1) + ' δυνατότητες)'); }
    function ans(a) { if (done) return; var m = mid(); log.push(m + (a > 0 ? ' → μεγαλύτερος' : a < 0 ? ' → μικρότερος' : ' ✓'));
      if (a === 0) { done = true; say(inf, '✓ Βρέθηκε σε ' + tries + ' ερωτήσεις. Με διχοτόμηση αρκούν πάντα 7, γιατί 2⁷ = 128 > 100.', 'ok'); }
      else { if (a > 0) lo = m + 1; else hi = m - 1; ask(); } draw(); }
    function guess() { if (done) return; var g = num(ii.value); if (g == null || g < 1 || g > 100 || g !== Math.round(g)) return say(inf, 'Γράψε έναν ακέραιο από 1 ως 100.', 'warn'); tries++;
      if (g === secret) { done = true; log.push(g + ' ✓'); say(inf, '✓ Σωστά, σε ' + tries + ' προσπάθειες! ' + (tries <= 7 ? 'Τόσο καλά όσο η διχοτόμηση.' : 'Με διχοτόμηση αρκούν πάντα 7.'), 'ok'); }
      else { if (g < secret) lo = Math.max(lo, g + 1); else hi = Math.min(hi, g - 1); log.push(g + (g < secret ? ' → μεγαλύτερος' : ' → μικρότερος')); say(inf, 'Ο αριθμός είναι ' + (g < secret ? 'μεγαλύτερος' : 'μικρότερος') + ' από το ' + g + '. Μένουν ' + (hi - lo + 1) + ' δυνατότητες (' + lo + '–' + hi + ').'); }
      ii.value = ''; draw(); }
    function draw() { clear(svg); var sx = function (v) { return 20 + (v - 1) / 99 * 640; };
      sv('rect', { x: sx(lo) - 3, y: 30, width: Math.max(6, sx(hi) - sx(lo) + 6), height: 20, fill: COL.green, opacity: 0.35 }, svg);
      sv('line', { x1: 20, y1: 40, x2: 660, y2: 40, stroke: COL.ink, 'stroke-width': 2 }, svg);
      for (var v = 1; v <= 100; v += (v === 1 ? 9 : 10)) { sv('line', { x1: sx(v), y1: 34, x2: sx(v), y2: 46, stroke: COL.ink }, svg); txt(svg, sx(v), 68, String(v), { s: 11 }); }
      if (done && !mode) sv('circle', { cx: sx(secret), cy: 40, r: 7, fill: COL.red }, svg);
      lg.textContent = log.join(' · '); }
    reset();
  }

  /* ---------- Προσαρμογή ευθείας σε δεδομένα ---------- */
  var FITD = [
    { t: 'Ύψος φυτού (cm) – μέρες', xl: 'μέρες', yl: 'cm', p: [[2, 3.1], [4, 4.8], [6, 7.2], [8, 8.9], [10, 11.2], [12, 12.8], [14, 15.1]], X: [0, 16], Y: [0, 18] },
    { t: 'Θερμοκρασία (°C) – υψόμετρο (km)', xl: 'km', yl: '°C', p: [[0, 25], [0.5, 21.4], [1, 18.8], [1.5, 15.1], [2, 12.2], [2.5, 8.6], [3, 5.4]], X: [0, 3.5], Y: [0, 30] },
    { t: 'Μήκος ελατηρίου (cm) – βάρος (N)', xl: 'N', yl: 'cm', p: [[0, 10.1], [1, 11.9], [2, 14.2], [3, 15.8], [4, 18.1], [5, 19.9]], X: [0, 6], Y: [0, 24] },
    { t: 'Ύψος (cm) – μήκος πέλματος (cm)', xl: 'πέλμα (cm)', yl: 'ύψος (cm)', p: [[22, 152], [23, 158], [24, 160], [25, 167], [26, 170], [27, 176], [28, 181], [24.5, 165]], X: [20, 30], Y: [140, 190] }
  ];
  function FitApp(root) {
    var cur = 0, A = 1, B = 1, best = false;
    var b0 = bar(root); el('span', 'kt-small', 'Δεδομένα:', b0);
    var db = FITD.map(function (D, i) { return btn(b0, String(i + 1), null, function () { cur = i; init(); }); });
    var goal = el('div', 'kt-goal', '', root), b1 = bar(root);
    var ra = range(b1, 'κλίση α =', -10, 10, A, function (v) { A = v; best = false; draw(); }, 0.05), rb = range(b1, 'β =', -50, 200, B, function (v) { B = v; best = false; draw(); }, 0.1);
    var b2 = bar(root); chk(b2, ' Δείξε τα σφάλματα', function (v) { showE = v; draw(); }); btn(b2, 'Βέλτιστη ευθεία (ελάχιστα τετράγωνα)', null, function () { var L = ls(); A = L[0]; B = L[1]; best = true; sync(); draw(); }, 'tool-btn on');
    var svg = board(680, 320, root, 'Προσαρμογή ευθείας'), inf = info(root), inf2 = info(root), showE = false;
    function ls() { var P = FITD[cur].p, n = P.length, sx = 0, sy = 0, sxx = 0, sxy = 0; P.forEach(function (q) { sx += q[0]; sy += q[1]; sxx += q[0] * q[0]; sxy += q[0] * q[1]; }); var a = (n * sxy - sx * sy) / (n * sxx - sx * sx); return [a, (sy - a * sx) / n]; }
    function sse(a, b) { return FITD[cur].p.reduce(function (s, q) { var e = q[1] - (a * q[0] + b); return s + e * e; }, 0); }
    function sync() { ra.value = A; ra.out.textContent = fmt(Math.round(A * 100) / 100); rb.value = B; rb.out.textContent = fmt(Math.round(B * 10) / 10); }
    function init() { var D = FITD[cur]; goal.textContent = D.t + ': μετακίνησε την ευθεία ώστε να περνά όσο πιο κοντά γίνεται από τα σημεία.'; var L = ls(); A = Math.round(L[0] * 2) / 2 + 0.5; B = Math.round(L[1]) - 2; best = false; sync(); draw(); db.forEach(function (b, i) { b.classList.toggle('on', i === cur); }); }
    function draw() {
      var D = FITD[cur]; clear(svg); var G = grid(svg, D.X[0], D.X[1], D.Y[0], D.Y[1], 580, 280, 60, 15, (D.X[1] - D.X[0]) / 8, (D.Y[1] - D.Y[0]) / 6);
      for (var k = 0; k <= 8; k++) { var xv = D.X[0] + k * (D.X[1] - D.X[0]) / 8; txt(svg, G.sx(xv), 310, fmt(Math.round(xv * 100) / 100), { s: 10, c: '#5d6470' }); }
      for (k = 0; k <= 6; k++) { var yv = D.Y[0] + k * (D.Y[1] - D.Y[0]) / 6; txt(svg, 54, G.sy(yv) + 4, fmt(Math.round(yv * 10) / 10), { s: 10, a: 'end', c: '#5d6470' }); }
      var f = function (x) { return A * x + B; };
      if (showE) D.p.forEach(function (q) { sv('line', { x1: G.sx(q[0]), y1: G.sy(q[1]), x2: G.sx(q[0]), y2: G.sy(Math.max(D.Y[0], Math.min(D.Y[1], f(q[0])))), stroke: COL.red, 'stroke-width': 2 }, svg); });
      plot(svg, G, f, D.X[0], D.X[1], best ? COL.green : COL.blue, 3, D.Y[0], D.Y[1]);
      D.p.forEach(function (q) { sv('circle', { cx: G.sx(q[0]), cy: G.sy(q[1]), r: 5, fill: COL.ink }, svg); });
      var E = sse(A, B), L = ls(), Em = sse(L[0], L[1]);
      say(inf, linStr(Math.round(A * 100) / 100, Math.round(B * 100) / 100) + ' · άθροισμα τετραγώνων των σφαλμάτων: ' + fmt(Math.round(E * 100) / 100) + ' (το ελάχιστο δυνατό: ' + fmt(Math.round(Em * 100) / 100) + ').', best ? 'ok' : '');
      say(inf2, best ? 'Αυτή είναι η ευθεία ελαχίστων τετραγώνων (Legendre 1805, Gauss 1809). Τι σημαίνει εδώ η κλίση; Η ' + (cur === 0 ? 'ανάπτυξη σε cm ανά μέρα.' : cur === 1 ? 'πτώση της θερμοκρασίας ανά km (περίπου 6,5 °C).' : cur === 2 ? 'επιμήκυνση ανά N (νόμος του Hooke).' : 'αύξηση του ύψους ανά cm πέλματος.') : 'Μείωσε το άθροισμα όσο μπορείς με τους δρομείς. Μετά σύγκρινε με τη βέλτιστη.');
    }
    init();
  }

  /* ---------- Μιγαδικοί αριθμοί ως σημεία ---------- */
  function CplxApp(root) {
    var a = 2, b = 1, c = 0, d = 1, op = '×';
    var b0 = bar(root); el('span', 'kt-small', 'Πράξη:', b0); var ob = ['+', '×'].map(function (o) { return btn(b0, o === '+' ? 'z + w' : 'z · w', null, function () { op = o; draw(); }); });
    [['w = i', 0, 1], ['w = −1', -1, 0], ['w = 1 + i', 1, 1], ['w = 2', 2, 0]].forEach(function (z) { btn(b0, z[0], null, function () { c = z[1]; d = z[2]; rc.value = c; rc.out.textContent = c; rd.value = d; rd.out.textContent = d; draw(); }); });
    var b1 = bar(root); range(b1, 'z = ', -3, 3, a, function (v) { a = v; draw(); }, 0.5); el('span', null, ' + ', b1); range(b1, '', -3, 3, b, function (v) { b = v; draw(); }, 0.5); el('span', null, 'i', b1);
    var b2 = bar(root); var rc = range(b2, 'w = ', -3, 3, c, function (v) { c = v; draw(); }, 0.5); el('span', null, ' + ', b2); var rd = range(b2, '', -3, 3, d, function (v) { d = v; draw(); }, 0.5); el('span', null, 'i', b2);
    var svg = board(680, 340, root, 'Το μιγαδικό επίπεδο'), inf = info(root), inf2 = info(root);
    function cs(x, y) { var s = fmt(x); if (y) s = (x ? s + (y < 0 ? ' − ' : ' + ') : (y < 0 ? '−' : '')) + (Math.abs(y) === 1 ? '' : fmt(Math.abs(y))) + 'i'; return s; }
    function draw() {
      ob.forEach(function (bt, i) { bt.classList.toggle('on', (i === 0) === (op === '+')); }); clear(svg);
      var G = grid(svg, -8, 8, -5, 5, 528, 330, 76, 5); txt(svg, G.sx(7.6), G.sy(0) - 6, 'Re', { s: 11, c: '#5d6470' }); txt(svg, G.sx(0) + 14, G.sy(4.7), 'Im', { s: 11, c: '#5d6470' });
      for (var t = -8; t <= 8; t += 2) if (t) txt(svg, G.sx(t), G.sy(0) + 14, fmt(t), { s: 10, c: '#5d6470' });
      var rx = op === '+' ? a + c : a * c - b * d, ry = op === '+' ? b + d : a * d + b * c;
      function arrow(x, y, col, lab) { if (Math.abs(x) > 8.5 || Math.abs(y) > 5.5) { txt(svg, 600, 30, lab + ' εκτός οθόνης', { s: 11, c: col }); return; } sv('line', { x1: G.sx(0), y1: G.sy(0), x2: G.sx(x), y2: G.sy(y), stroke: col, 'stroke-width': 3 }, svg); sv('circle', { cx: G.sx(x), cy: G.sy(y), r: 6, fill: col }, svg); txt(svg, G.sx(x) + 8, G.sy(y) - 8, lab, { s: 13, w: 700, c: col, a: 'start' }); }
      if (op === '+') { sv('line', { x1: G.sx(a), y1: G.sy(b), x2: G.sx(rx), y2: G.sy(ry), stroke: COL.soft, 'stroke-dasharray': '5 4', 'stroke-width': 2 }, svg); sv('line', { x1: G.sx(c), y1: G.sy(d), x2: G.sx(rx), y2: G.sy(ry), stroke: COL.soft, 'stroke-dasharray': '5 4', 'stroke-width': 2 }, svg); }
      arrow(a, b, COL.blue, 'z'); arrow(c, d, COL.gold, 'w'); arrow(rx, ry, COL.red, op === '+' ? 'z + w' : 'z · w');
      var mz = Math.hypot(a, b), mw = Math.hypot(c, d), mr = Math.hypot(rx, ry), ang = function (x, y) { return (Math.round(Math.atan2(y, x) * 180 / Math.PI) + 360) % 360; };
      say(inf, 'z = ' + cs(a, b) + ', w = ' + cs(c, d) + ', ' + (op === '+' ? 'z + w' : 'z · w') + ' = ' + cs(rx, ry) + '.');
      if (op === '+') say(inf2, 'Η πρόσθεση μιγαδικών είναι πρόσθεση διανυσμάτων: ο κανόνας του παραλληλογράμμου.');
      else say(inf2, (mz && mw) ? 'Μέτρα: |z| = ' + fmt(Math.round(mz * 100) / 100) + ', |w| = ' + fmt(Math.round(mw * 100) / 100) + ', |z · w| = ' + fmt(Math.round(mr * 100) / 100) + ' (γινόμενο μέτρων). Γωνίες: ' + ang(a, b) + '° + ' + ang(c, d) + '° = ' + (ang(a, b) + ang(c, d)) + '°' + ((ang(a, b) + ang(c, d)) !== ang(rx, ry) ? ' ≡ ' + ang(rx, ry) + '° (mod 360°)' : '') + '. Ο πολλαπλασιασμός με w στρέφει κατά τη γωνία του w και μεγεθύνει κατά |w|.' + (c === 0 && d === 1 ? ' Με w = i: στροφή κατά 90°!' : '') : 'Βάλε μη μηδενικά z και w.');
    }
    draw();
  }

  /* ---------- Αριθμητική επίλυση: διχοτόμηση και Newton ---------- */
  var ROOTF = [
    { t: 'x⁵ − x − 1 = 0', f: function (x) { return Math.pow(x, 5) - x - 1; }, d: function (x) { return 5 * Math.pow(x, 4) - 1; }, I: [1, 2], X: [-1.5, 2.5], Y: [-5, 10], x0: 2 },
    { t: 'x² − 2 = 0', f: function (x) { return x * x - 2; }, d: function (x) { return 2 * x; }, I: [1, 2], X: [-0.5, 3], Y: [-3, 6], x0: 2 },
    { t: 'x³ + x − 1 = 0', f: function (x) { return x * x * x + x - 1; }, d: function (x) { return 3 * x * x + 1; }, I: [0, 1], X: [-1, 2], Y: [-3, 8], x0: 1 },
    { t: 'cos x = x', f: function (x) { return Math.cos(x) - x; }, d: function (x) { return -Math.sin(x) - 1; }, I: [0, 1], X: [-0.5, 2], Y: [-2.5, 1.5], x0: 1 }
  ];
  function RootApp(root) {
    var cur = 0, meth = 0, k = 0;
    var b0 = bar(root); var fb = ROOTF.map(function (F, i) { return btn(b0, F.t, null, function () { cur = i; k = 0; draw(); }); });
    var b1 = bar(root); var m0 = btn(b1, 'Διχοτόμηση', null, function () { meth = 0; k = 0; draw(); }), m1 = btn(b1, 'Μέθοδος Newton', null, function () { meth = 1; k = 0; draw(); });
    btn(b1, 'Επόμενο βήμα ▶', null, function () { k = Math.min(meth ? 6 : 20, k + 1); draw(); }, 'tool-btn on'); btn(b1, 'Από την αρχή', null, function () { k = 0; draw(); });
    var svg = board(680, 300, root, 'Αριθμητική επίλυση'), tb = el('div', 'al-tbl', null, root), inf = info(root);
    function draw() {
      fb.forEach(function (b, i) { b.classList.toggle('on', i === cur); }); m0.classList.toggle('on', !meth); m1.classList.toggle('on', !!meth);
      var F = ROOTF[cur], f = F.f; clear(svg); var G = grid(svg, F.X[0], F.X[1], F.Y[0], F.Y[1], 620, 280, 40, 10, 0.5, (F.Y[1] - F.Y[0]) / 8);
      for (var t = Math.ceil(F.X[0]); t <= F.X[1]; t++) txt(svg, G.sx(t), G.sy(0) + 14, fmt(t), { s: 10, c: '#5d6470' });
      plot(svg, G, f, F.X[0], F.X[1], COL.blue, 3, F.Y[0] - 1, F.Y[1] + 1);
      var rows = [], h;
      if (!meth) { var a = F.I[0], b = F.I[1]; for (var i = 0; i <= k; i++) { var m = (a + b) / 2; rows.push([i, a, b, m, f(m)]); if (i < k) { if (f(a) * f(m) <= 0) b = m; else a = m; } }
        var L = rows[rows.length - 1]; sv('rect', { x: G.sx(L[1]), y: G.sy(0) - 8, width: Math.max(2, G.sx(L[2]) - G.sx(L[1])), height: 16, fill: COL.green, opacity: 0.45 }, svg); sv('circle', { cx: G.sx(L[3]), cy: G.sy(0), r: 5, fill: COL.red }, svg);
        h = '<table class="spiral-map"><tr><th>βήμα</th><th>α</th><th>β</th><th>μέσο μ</th><th>f(μ)</th></tr>' + rows.slice(-8).map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1].toFixed(6) + '</td><td>' + r[2].toFixed(6) + '</td><td>' + r[3].toFixed(6) + '</td><td>' + r[4].toFixed(6) + '</td></tr>'; }).join('').replace(/\./g, ',') + '</table>';
        say(inf, 'Διχοτόμηση: η f αλλάζει πρόσημο στο [' + fmt(F.I[0]) + ', ' + fmt(F.I[1]) + '], άρα εκεί υπάρχει ρίζα (Bolzano). Σε κάθε βήμα κρατάμε το μισό όπου αλλάζει το πρόσημο. Μετά από ' + k + ' βήματα το διάστημα έχει μήκος ' + fmt(Math.pow(2, -k) * (F.I[1] - F.I[0])) + '.');
      } else { var x = F.x0; for (i = 0; i <= k; i++) { rows.push([i, x, f(x)]); if (i < k) { var nx = x - f(x) / F.d(x); if (i === k - 1) { var tl = function (z) { return f(x) + F.d(x) * (z - x); }; plot(svg, G, tl, F.X[0], F.X[1], COL.violet, 2, F.Y[0], F.Y[1]).setAttribute('stroke-dasharray', '6 4'); sv('line', { x1: G.sx(x), y1: G.sy(0), x2: G.sx(x), y2: G.sy(f(x)), stroke: COL.gray, 'stroke-dasharray': '3 3' }, svg); } x = nx; } }
        sv('circle', { cx: G.sx(x), cy: G.sy(0), r: 5, fill: COL.red }, svg);
        h = '<table class="spiral-map"><tr><th>βήμα</th><th>x</th><th>f(x)</th></tr>' + rows.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1].toFixed(12) + '</td><td>' + r[2].toExponential(2) + '</td></tr>'; }).join('').replace(/\./g, ',') + '</table>';
        say(inf, 'Newton: από το x φέρνουμε την εφαπτομένη (μωβ) και παίρνουμε το σημείο όπου κόβει τον άξονα: x − f(x) : f′(x). Κοντά στη ρίζα τα σωστά ψηφία σχεδόν διπλασιάζονται σε κάθε βήμα, όπως στον Ήρωνα.' + (cur === 1 ? ' Για x² − 2 η μέθοδος Newton είναι ακριβώς ο αλγόριθμος του Ήρωνα!' : ''));
      }
      tb.innerHTML = h;
    }
    draw();
  }

  /* ---------- Κρυπτογραφία ---------- */
  var GRA = 'ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ';
  function gnorm(s) { return String(s).toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ς/g, 'Σ').replace(/Ϊ/g, 'Ι').replace(/Ϋ/g, 'Υ'); }
  function powmod(b, e, m) { var r = 1n, B = BigInt(b) % BigInt(m), E = BigInt(e), M = BigInt(m); while (E > 0n) { if (E & 1n) r = r * B % M; B = B * B % M; E >>= 1n; } return Number(r); }
  function CryptApp(root) {
    var mode = 0, key = 3, P = 11, Q = 17, Ee = 7, M = 42;
    var b0 = bar(root), t1 = btn(b0, 'Ο κώδικας του Καίσαρα', null, function () { mode = 0; draw(); }), t2 = btn(b0, 'Ένα μικρό RSA', null, function () { mode = 1; draw(); });
    var p0 = el('div', null, null, root), b1 = bar(p0); var rk = range(b1, 'κλειδί (μετατόπιση) =', 1, 23, key, function (v) { key = v; draw(); });
    var b2 = bar(p0); el('span', null, 'Μήνυμα: ', b2); var im = inp(b2, '', 300); im.value = 'ΓΕΙΑ ΣΟΥ ΚΟΣΜΕ'; im.addEventListener('input', draw);
    var b3 = bar(p0); el('span', null, 'Κρυπτογραφημένο: ', b3); var ic = inp(b3, 'γράψε κρυπτογράφημα για αποκρυπτογράφηση', 300); btn(b3, 'Σπάσε το (δοκίμασε όλα τα κλειδιά)', null, brk);
    var out0 = el('div', 'al-big', null, p0), inf0 = info(p0), lg = el('div', 'al-log', null, p0);
    var p1 = el('div', null, null, root), b4 = bar(p1);
    el('span', null, 'Πρώτοι p, q: ', b4); var sp = el('select', 'kt-input', null, b4); [[11, 17], [5, 11], [13, 19], [61, 53]].forEach(function (z, i) { var o = el('option', null, z[0] + ' και ' + z[1], sp); o.value = i; });
    sp.addEventListener('change', function () { var z = [[11, 17], [5, 11], [13, 19], [61, 53]][+sp.value]; P = z[0]; Q = z[1]; Ee = 7; draw(); });
    var b5 = bar(p1); el('span', null, 'Μήνυμα (αριθμός m < n): ', b5); var iM = inp(b5, '', 80); iM.value = String(M); iM.addEventListener('input', function () { var v = num(iM.value); if (v != null) { M = v; draw(); } });
    var tb = el('div', 'al-tbl', null, p1), inf1 = info(p1);
    function gcd(x, y) { while (y) { var t = y; y = x % y; x = t; } return x; }
    function fixE() { var ph = (P - 1) * (Q - 1); Ee = 3; while (gcd(Ee, ph) !== 1) Ee += 2; }
    function shift(s, k) { return gnorm(s).split('').map(function (ch) { var i = GRA.indexOf(ch); return i < 0 ? ch : GRA[(i + k + 24 * 10) % 24]; }).join(''); }
    function brk() { var c = ic.value || shift(im.value, key); lg.innerHTML = ''; var h = ''; for (var k = 1; k < 24; k++) h += k + ': ' + shift(c, -k) + '\n'; lg.textContent = h; say(inf0, 'Μόνο 23 κλειδιά: δοκιμάζοντάς τα όλα («ωμή βία»), το σωστό μήνυμα ξεχωρίζει αμέσως. Γι’ αυτό ο κώδικας του Καίσαρα δεν είναι ασφαλής.', 'warn'); }
    function draw() {
      t1.classList.toggle('on', !mode); t2.classList.toggle('on', !!mode); p0.style.display = mode ? 'none' : ''; p1.style.display = mode ? '' : 'none';
      if (!mode) { var c = shift(im.value, key); out0.textContent = c; if (!ic.value) lg.textContent = ''; say(inf0, 'Κάθε γράμμα μετακινείται ' + key + ' θέσεις στο αλφάβητο των 24 γραμμάτων: θέση → (θέση + ' + key + ') mod 24. Αποκρυπτογράφηση: (θέση − ' + key + ') mod 24.'); if (ic.value) out0.textContent = 'Αποκρυπτογράφηση με κλειδί ' + key + ': ' + shift(ic.value, -key); return; }
      var n = P * Q, ph = (P - 1) * (Q - 1), d = 1; while ((d * Ee) % ph !== 1) d++;
      var ok = M >= 0 && M < n && M === Math.round(M), C = ok ? powmod(M, Ee, n) : null, M2 = ok ? powmod(C, d, n) : null;
      tb.innerHTML = '<table class="spiral-map"><tr><th>δημόσιο κλειδί</th><td>n = p · q = ' + P + ' · ' + Q + ' = ' + n + ', e = ' + Ee + '</td></tr><tr><th>μυστικό</th><td>φ = (p − 1)(q − 1) = ' + ph + ', d = ' + d + ' (γιατί e · d = ' + Ee * d + ' ≡ 1 mod ' + ph + ')</td></tr>' + (ok ? '<tr><th>κρυπτογράφηση</th><td>c = m<sup>e</sup> mod n = ' + M + '<sup>' + Ee + '</sup> mod ' + n + ' = <b>' + C + '</b></td></tr><tr><th>αποκρυπτογράφηση</th><td>c<sup>d</sup> mod n = ' + C + '<sup>' + d + '</sup> mod ' + n + ' = <b>' + M2 + '</b></td></tr>' : '') + '</table>';
      if (!ok) say(inf1, 'Το μήνυμα πρέπει να είναι ακέραιος από 0 ως ' + (n - 1) + '.', 'warn');
      else say(inf1, M2 === M ? '✓ Πήραμε πίσω το ' + M + '. Όποιος ξέρει μόνο τα n, e μπορεί να κρυπτογραφήσει· για να αποκρυπτογραφήσει χρειάζεται το d, άρα το φ, άρα τα p και q. Με αριθμούς 600 ψηφίων, η ανάλυση του n σε p · q είναι πρακτικά αδύνατη.' : 'Κάτι πήγε στραβά.', M2 === M ? 'ok' : 'warn');
    }
    lg.style.whiteSpace = 'pre-line'; draw();
  }

  var APPS = { 'al-fig': FigApp, 'al-rep': RepApp, 'al-grow': GrowApp, 'al-seq': SeqApp, 'al-diff': DiffApp, 'al-domino': DominoApp, 'al-trap': TrapApp, 'al-proof': ProofApp, 'al-ggb': GgbApp, 'al-quiz': QuizApp, 'al-fp': FpApp, 'al-bal': BalApp, 'al-eq': EqApp, 'al-area': AreaApp, 'al-id': IdApp, 'al-sys': SysApp, 'al-dio': DioApp, 'al-mach': MachApp, 'al-cmp': CmpApp, 'al-par': ParApp, 'al-dig': DigApp, 'al-khw': KhwApp, 'al-bars': BarsApp, 'al-ineq': IneqApp, 'al-tiles': TilesApp, 'al-quad': QuadApp, 'al-cub': CubApp, 'al-gal': GalApp, 'al-story': StoryApp, 'al-prop': PropApp, 'al-lin': LinApp, 'al-rate': RateApp, 'al-exp': ExpApp, 'al-rsym': RootSymApp, 'al-laws': LawsApp, 'al-clock': ClockApp, 'al-pdiv': PdivApp, 'al-sym': SymApp, 'al-heron': HeronApp, 'al-guess': GuessApp, 'al-fit': FitApp, 'al-cplx': CplxApp, 'al-root': RootApp, 'al-crypt': CryptApp };
  window.AlgLab = { compile: compile, polyFit: polyFit, polyStr: polyStr, PATS: PATS };
  document.addEventListener('DOMContentLoaded', function () {
    Object.keys(APPS).forEach(function (c) {
      document.querySelectorAll('.' + c).forEach(function (r) { try { APPS[c](r); } catch (e) { r.appendChild(document.createTextNode('Σφάλμα εργαστηρίου: ' + e.message)); if (window.console) console.error(e); } });
    });
  });
})();
