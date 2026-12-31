/* Σχολικά Στοχαστικά Μαθηματικά — ψηφιακά εργαστήρια. Κάθε εργαστήριο είναι ένα <div class="kt-app sx-…">. Λειτουργούν χωρίς σύνδεση (εκτός από το GeoGebra). */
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
      a.href = url; a.download = (root.getAttribute('data-set') || 'stoxastika') + '_' + (cur + 1) + '.ggb'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 500);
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
     ΕΡΓΑΣΤΗΡΙΑ ΤΥΧΗΣ
     ===================================================================== */
  function R(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(A) { return A[Math.floor(Math.random() * A.length)]; }
  function pct(x, d) { return (100 * x).toFixed(d == null ? 1 : d).replace('.', ',').replace(/,0$/, '') + '%'; }
  function th(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  // ραβδόγραμμα σχετικών συχνοτήτων, με προαιρετική πρόβλεψη (κίτρινη) και θεωρία (κόκκινη)
  function bars(s, L, V, o) {
    clear(s); o = o || {}; var W = o.w || 640, H = o.h || 230, x0 = 46, y0 = H - 34, n = V.length, mx = Math.max.apply(null, V.concat(o.pred || [], o.theo || [], [0.05])) * 1.18; if (mx > .9) mx = 1.1; else mx = Math.ceil(mx * 25) / 25; var bw = (W - x0 - 10) / n;
    var stp = mx === 1.1 ? .25 : mx / 4; for (var g = 0; g <= 4; g++) { var y = y0 - (y0 - 14) * g * stp / mx; sv('line', { x1: x0, y1: y, x2: W - 8, y2: y, stroke: '#e8e3d8' }, s); txt(s, x0 - 6, y + 4, pct(stp * g, 0), { a: 'end', s: 11.5, c: '#5d6470' }); }
    V.forEach(function (v, i) {
      var x = x0 + i * bw, h = (y0 - 14) * v / mx; sv('rect', { x: x + bw * .16, y: y0 - h, width: bw * .68, height: h, rx: 3, fill: (o.col && o.col[i]) || COL.blue }, s);
      if (v > 0 && bw > 42) txt(s, x + bw / 2, y0 - h - 5, pct(v), { s: 12 });
      [[o.pred, COL.gold, '6 4'], [o.theo, COL.red, '']].forEach(function (z) { if (z[0]) { var yy = y0 - (y0 - 14) * z[0][i] / mx; sv('line', { x1: x + bw * .08, y1: yy, x2: x + bw * .92, y2: yy, stroke: z[1], 'stroke-width': 3, 'stroke-dasharray': z[2] }, s); } });
      txt(s, x + bw / 2, H - 13, L[i], { s: bw < 40 ? 11 : 13 });
    });
    sv('line', { x1: x0, y1: y0, x2: W - 8, y2: y0, stroke: COL.ink, 'stroke-width': 1.5 }, s);
  }
  var PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  function die(g, x, y, s, v, c) { sv('rect', { x: x, y: y, width: s, height: s, rx: s * .18, fill: c || '#fff', stroke: COL.ink, 'stroke-width': 1.6 }, g); PIPS[v].forEach(function (k) { sv('circle', { cx: x + s * (.24 + .26 * (k % 3)), cy: y + s * (.24 + .26 * Math.floor(k / 3)), r: s * .085, fill: COL.ink }, g); }); }
  function coin(g, x, y, r, k) { sv('circle', { cx: x, cy: y, r: r, fill: k ? '#f0cf73' : '#d6dbe3', stroke: '#8a6d1f', 'stroke-width': 1.4 }, g); txt(g, x, y + r * .36, k ? 'Κ' : 'Γ', { s: r, w: 700 }); }

  /* ---------- 1.1 Αστράγαλοι ---------- */
  function AstrApp(root) {
    var S = [['1', .1], ['3', .4], ['4', .4], ['6', .1]], c, N, thr, aph, dog, last, show = false;
    var b1 = bar(root); el('span', null, 'Ρίξε 4 αστραγάλους: ', b1);
    [1, 10, 100, 1000].forEach(function (n) { btn(b1, '× ' + th(n), null, function () { go(n); }, n === 1 ? 'tool-btn on' : 'tool-btn'); });
    btn(b1, '⟲ Μηδένισε', null, reset); chk(b1, 'δείξε τις περίπου πιθανότητες', function (v) { show = v; draw(); });
    var s1 = board(640, 118, root, 'Η τελευταία ριξιά τεσσάρων αστραγάλων'), s2 = board(640, 230, root, 'Σχετικές συχνότητες των τεσσάρων πλευρών'), inf = info(root);
    function one() { var u = Math.random(), i = 0; while ((u -= S[i][1]) > 0 && i < 3) i++; return i; }
    function go(n) { for (var i = 0; i < n; i++) { last = [one(), one(), one(), one()]; last.forEach(function (k) { c[k]++; N++; }); thr++; var u = last.slice().sort().join(''); if (u === '0123') aph++; if (u === '0000') dog++; } draw(); }
    function bone(g, x, k) { // σχηματικά: φαρδιές πλευρές ξαπλωμένες, στενές όρθιες
      var wide = k === 1 || k === 2, d = wide ? 'M' + (x - 44) + ' 62 q-4 -22 18 -20 q26 8 52 0 q22 -2 18 20 q4 24 -18 20 q-26 -10 -52 0 q-22 4 -18 -20z' : 'M' + (x - 24) + ' 22 q24 -8 48 0 q8 12 -4 32 q-2 18 6 30 q-26 12 -52 0 q8 -14 6 -30 q-12 -20 -4 -32z';
      sv('path', { d: d, fill: wide ? '#ead9b8' : '#dcc291', stroke: '#8a6d3b', 'stroke-width': 2 }, g); txt(g, x, 67, S[k][0], { s: 24, w: 700 }); txt(g, x, 110, wide ? 'φαρδιά' : 'στενή', { s: 12, c: '#5d6470' }); }
    function reset() { c = [0, 0, 0, 0]; N = thr = aph = dog = 0; last = null; draw(); }
    function draw() { clear(s1); if (last) last.forEach(function (k, i) { bone(s1, 100 + i * 146, k); }); else txt(s1, 320, 62, 'Πάτα «× 1» για την πρώτη ριξιά', { c: '#5d6470' });
      bars(s2, ['1 (στενή)', '3 (φαρδιά)', '4 (φαρδιά)', '6 (στενή)'], c.map(function (x) { return N ? x / N : 0; }), { theo: show ? [.1, .4, .4, .1] : null, col: ['#c08a2e', COL.blue, COL.blue, '#c08a2e'] });
      if (!thr) say(inf, 'Τέσσερις πλευρές. Είναι ισοπίθανες; Στοιχημάτισε πρώτα.'); else say(inf, 'Ριξιές: ' + th(thr) + '. «Αφροδίτη» (και οι τέσσερις διαφορετικές): ' + th(aph) + ' (' + pct(aph / thr) + '). «Κύων» (τέσσερις άσοι): ' + dog + '.', last && last.slice().sort().join('') === '0123' && thr < 50 ? 'ok' : ''); }
    reset();
  }

  /* ---------- Η πεποίθηση στο εδώλιο ---------- */
  var CASES = {
    coin: ['Ρίχνω νόμισμα: κορόνα ή γράμματα;', 'κορόνα', 'γράμματα', function () { return Math.random() < .5; }, 'Εδώ η πεποίθηση στέκει: οι δύο όψεις είναι συμμετρικές.'],
    doub: ['Ρίχνω δύο ζάρια: διπλές ή όχι;', 'διπλές', 'όχι διπλές', function () { return R(1, 6) === R(1, 6); }, 'Οι διπλές είναι 6 από τα 36 ζευγάρια, περίπου 17%.'],
    astr: ['Ρίχνω αστράγαλο: στέκεται σε στενή ή σε φαρδιά πλευρά;', 'στενή', 'φαρδιά', function () { return Math.random() < .2; }, 'Τα κόκαλα προτιμούν τις φαρδιές πλευρές, περίπου 8 στις 10 φορές.'],
    six: ['Ρίχνω ένα ζάρι: έρχεται 6 ή δεν έρχεται;', '6', 'όχι 6', function () { return R(1, 6) === 6; }, 'Μία έδρα απέναντι σε πέντε: περίπου 17%.'],
    two: ['Ρίχνω δύο νομίσματα: ίδια όψη ή διαφορετική;', 'ίδια', 'διαφορετική', function () { return Math.random() < .5; }, 'Από τα ΚΚ, ΚΓ, ΓΚ, ΓΓ τα δύο έχουν ίδια όψη. Πάλι μισό μισό, αλλά για άλλον λόγο.'],
    boxes: ['Δύο κουτιά: στο ένα 1 χρυσή και 9 γκρι μπάλες. Τραβάω από αυτό: χρυσή ή γκρι;', 'χρυσή', 'γκρι', function () { return R(1, 10) === 1; }, 'Μία στις δέκα. Μετράμε μπάλες, όχι χρώματα.']
  };
  function BeliefApp(root) {
    var keys = (root.getAttribute('data-cases') || 'coin,doub,astr,six').split(','), k = keys[0], p = 50, c = 0, N = 0, bet = false;
    var b0 = bar(root), sel = el('select', null, null, el('label', null, 'Περίπτωση: ', b0)); keys.forEach(function (x) { el('option', null, CASES[x][0], sel).value = x; });
    var goal = el('div', 'kt-goal', '', root), b1 = bar(root), lab = el('label', null, null, b1), sp = el('span', null, '', lab), rg = el('input', null, null, lab); rg.type = 'range'; rg.min = 0; rg.max = 100; rg.value = 50; rg.style.width = '220px';
    var bb = btn(b1, '✔ Στοιχηματίζω', null, function () { bet = true; draw(); }, 'tool-btn on'); var b2 = bar(root);
    [10, 100, 1000].forEach(function (n) { btn(b2, 'Κάνε το ' + th(n) + ' φορές', null, function () { for (var i = 0; i < n; i++) { N++; if (CASES[k][3]()) c++; } draw(); }); });
    var s = board(640, 230, root, 'Πρόβλεψη και αποτέλεσμα'), inf = info(root);
    rg.addEventListener('input', function () { p = +rg.value; draw(); }); sel.addEventListener('change', function () { k = sel.value; start(); });
    function start() { c = N = 0; bet = false; p = 50; rg.value = 50; draw(); }
    function draw() { var C = CASES[k]; goal.textContent = C[0]; sp.textContent = 'Στις 100 φορές περιμένω «' + C[1] + '» περίπου ' + p + ' '; rg.disabled = bet; bb.disabled = bet; b2.querySelectorAll('button').forEach(function (x) { x.disabled = !bet; });
      bars(s, [C[1], C[2]], N ? [c / N, 1 - c / N] : [0, 0], { pred: [p / 100, 1 - p / 100], col: [COL.blue, '#b9c2cf'] });
      if (!bet) say(inf, 'Βάλε την πρόβλεψή σου και πάτα «Στοιχηματίζω». Μετά ανοίγει το πείραμα.'); else if (!N) say(inf, 'Κίτρινη γραμμή: η πρόβλεψή σου. Κάνε το πείραμα.'); else { var d = Math.abs(c / N - p / 100); say(inf, 'Στις ' + th(N) + ' φορές: «' + C[1] + '» ' + pct(c / N) + '. ' + (N < 100 ? 'Λίγες δοκιμές ακόμη. Συνέχισε.' : (d < .06 ? 'Η πρόβλεψή σου ήταν κοντά. ' : 'Η πρόβλεψη απέχει ' + Math.round(100 * d) + ' μονάδες. ') + C[4]), N < 100 ? '' : d < .06 ? 'ok' : 'warn'); } }
    start();
  }

  /* ---------- 1.2 Η γραμμή των πιθανοτήτων ---------- */
  function ScaleApp(root) {
    var D = data(root), B = ['αδύνατο', 'λίγο πιθανό', 'ίσες ευκαιρίες', 'πολύ πιθανό', 'βέβαιο'], pos, sel = -1;
    var tray = el('div', 'sx-tray', null, root), line = el('div', 'sx-scale', null, root), b1 = bar(root), inf = info(root); btn(b1, '✔ Έλεγχος', null, check, 'tool-btn on'); btn(b1, '⟲ Από την αρχή', null, start);
    function start() { pos = D.map(function () { return -1; }); sel = -1; draw(); say(inf, 'Πάτα μια κάρτα και μετά τη θέση της στη γραμμή.'); }
    function card(i, par) { var b = btn(par, D[i].t, null, function (e) { if (sel >= 0 && sel !== i && pos[i] >= 0) return; e.stopPropagation(); sel = sel === i ? -1 : i; draw(); }, 'tool-btn al-wide' + (sel === i ? ' on' : '')); b.setAttribute('data-i', i); return b; }
    function draw() { tray.innerHTML = ''; line.innerHTML = ''; D.forEach(function (d, i) { if (pos[i] < 0) card(i, tray); }); if (!tray.childNodes.length) el('span', 'sx-mut', 'Όλες οι κάρτες έχουν μπει. Πάτα «Έλεγχος».', tray);
      B.forEach(function (n, k) { var z = el('div', 'sx-slot', null, line); z.setAttribute('data-k', k); z.tabIndex = 0; z.setAttribute('role', 'button'); el('b', null, n, z); function put() { if (sel >= 0) { pos[sel] = k; sel = -1; draw(); } } z.addEventListener('click', put); z.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target === z) put(); }); D.forEach(function (d, i) { if (pos[i] === k) card(i, z); }); }); }
    function check() { var left = pos.filter(function (x) { return x < 0; }).length; if (left) return say(inf, 'Μένουν ' + left + (left === 1 ? ' κάρτα.' : ' κάρτες.'), 'warn'); var bad = D.map(function (d, i) { return [d, i]; }).filter(function (z) { return z[0].k.indexOf(pos[z[1]]) < 0; }); if (!bad.length) return say(inf, '✓ Όλες στη θέση τους. Τώρα φτιάξε τις δικές σου κάρτες.', 'ok'); say(inf, 'Ξαναδές ' + (bad.length === 1 ? 'μία κάρτα' : bad.length + ' κάρτες') + '. Για αρχή: «' + bad[0][0].t + '» ' + bad[0][0].h, 'warn'); }
    start();
  }

  /* ---------- 1.2 Φτιάξε τη σακούλα ---------- */
  function BagApp(root) {
    var N = ['κόκκινη', 'μπλε', 'κίτρινη'], K = [COL.red, COL.blue, '#f0c23b'], n = [2, 2, 2], q = 0, c = [0, 0, 0], T = 0, done = {};
    var G = [['Η κόκκινη να είναι <b>βέβαιη</b>.', function () { return n[0] > 0 && !n[1] && !n[2]; }], ['Η μπλε να είναι <b>αδύνατη</b>, και η κόκκινη και η κίτρινη να έχουν <b>ίσες</b> ευκαιρίες.', function () { return !n[1] && n[0] > 0 && n[0] === n[2]; }], ['Η κίτρινη να είναι <b>πιο πιθανή</b> από την κόκκινη, αλλά όχι βέβαιη.', function () { return n[2] > n[0] && n[0] + n[1] > 0; }], ['Η κόκκινη να βγαίνει περίπου <b>τις μισές φορές</b>, με τρία χρώματα στη σακούλα.', function () { return n[0] > 0 && n[1] > 0 && n[2] > 0 && 2 * n[0] === n[0] + n[1] + n[2]; }], ['Η μπλε να βγαίνει περίπου <b>1 στις 4</b> φορές, με 8 μπάλες συνολικά.', function () { return n[0] + n[1] + n[2] === 8 && n[1] === 2; }]];
    var b0 = bar(root), sel = el('select', null, null, el('label', null, 'Παραγγελία: ', b0)); G.forEach(function (g, i) { el('option', null, String(i + 1), sel).value = i; }); var goal = el('div', 'kt-goal', null, root), b1 = bar(root), cn = [];
    N.forEach(function (x, i) { var z = el('span', 'sx-cnt', null, b1); btn(z, '−', 'λιγότερες', function () { if (n[i]) n[i]--; ch(); }); cn[i] = el('b', null, '', z); btn(z, '+', 'περισσότερες', function () { if (n[0] + n[1] + n[2] < 20) n[i]++; ch(); }); el('span', null, x, z); });
    var s = board(640, 150, root, 'Σακούλα με μπάλες'), b2 = bar(root); btn(b2, '✔ Ταιριάζει στην παραγγελία;', null, check, 'tool-btn on'); [1, 20, 200].forEach(function (k) { btn(b2, 'Τράβα ' + k, 'με επιστροφή', function () { draws(k); }); }); var inf = info(root);
    sel.addEventListener('change', function () { q = +sel.value; ch(); });
    function ch() { c = [0, 0, 0]; T = 0; draw(); say(inf, ''); }
    function draw() { goal.innerHTML = G[q][0] + (done[q] ? ' ✓' : ''); N.forEach(function (x, i) { cn[i].textContent = ' ' + n[i] + ' '; }); clear(s); sv('path', { d: 'M150 22 q170 -26 340 0 q34 60 14 116 q-184 16 -368 0 q-20 -56 14 -116z', fill: '#efe3cf', stroke: '#8a6d3b', 'stroke-width': 2.5 }, s); var L = []; n.forEach(function (m, i) { for (var j = 0; j < m; j++) L.push(i); }); L.forEach(function (k, j) { sv('circle', { cx: 185 + (j % 10) * 30, cy: 118 - Math.floor(j / 10) * 32, r: 13, fill: K[k], stroke: 'rgba(0,0,0,.35)' }, s); }); }
    function draws(k) { var S = n[0] + n[1] + n[2]; if (!S) return say(inf, 'Η σακούλα είναι άδεια.', 'warn'); for (var i = 0; i < k; i++) { var u = R(1, S); c[u <= n[0] ? 0 : u <= n[0] + n[1] ? 1 : 2]++; T++; } say(inf, 'Σε ' + T + (T === 1 ? ' τράβηγμα' : ' τραβήγματα') + ': κόκκινη ' + c[0] + ', μπλε ' + c[1] + ', κίτρινη ' + c[2] + '.'); }
    function check() { if (G[q][1]()) { done[q] = 1; draw(); say(inf, '✓ Ταιριάζει. ' + (Object.keys(done).length === G.length ? 'Τελείωσες όλες τις παραγγελίες.' : 'Υπάρχει και άλλη σακούλα που ταιριάζει; Δοκίμασε ή πάρε την επόμενη παραγγελία.'), 'ok'); } else say(inf, 'Όχι ακόμη. Τράβα 200 φορές και σύγκρινε με την παραγγελία.', 'warn'); }
    ch();
  }

  /* ---------- 1.3 Δειγματικός χώρος ---------- */
  var OM = {
    c2: ['Δύο νομίσματα', function () { return cart(['Κ', 'Γ'], ['Κ', 'Γ']); }, [['ακριβώς μία κορόνα', function (w) { return cnt(w, 'Κ') === 1; }], ['τουλάχιστον μία κορόνα', function (w) { return cnt(w, 'Κ') >= 1; }], ['ίδια όψη', function (w) { return w[0] === w[1]; }]], 2],
    c3: ['Τρία νομίσματα', function () { return cart(['Κ', 'Γ'], ['Κ', 'Γ'], ['Κ', 'Γ']); }, [['ακριβώς δύο κορόνες', function (w) { return cnt(w, 'Κ') === 2; }], ['τουλάχιστον μία κορόνα', function (w) { return cnt(w, 'Κ') >= 1; }], ['η πρώτη και η τρίτη ίδιες', function (w) { return w[0] === w[2]; }], ['περισσότερα γράμματα παρά κορόνες', function (w) { return cnt(w, 'Γ') > 1; }]], 4],
    cd: ['Νόμισμα και ζάρι', function () { return cart(['Κ', 'Γ'], ['1', '2', '3', '4', '5', '6']); }, [['κορόνα και άρτιος', function (w) { return w[0] === 'Κ' && w[1] % 2 === 0; }], ['κορόνα ή 6', function (w) { return w[0] === 'Κ' || w[1] === '6'; }], ['αριθμός μικρότερος από 3', function (w) { return +w[1] < 3; }]], 6],
    d2: ['Δύο ζάρια', function () { return cart(['1', '2', '3', '4', '5', '6'], ['1', '2', '3', '4', '5', '6']); }, [['άθροισμα 7', function (w) { return +w[0] + +w[1] === 7; }], ['διπλές', function (w) { return w[0] === w[1]; }], ['άθροισμα τουλάχιστον 10', function (w) { return +w[0] + +w[1] >= 10; }], ['το πρώτο μεγαλύτερο από το δεύτερο', function (w) { return +w[0] > +w[1]; }]], 6],
    b2: ['Δύο μπάλες από τις Α, Β, Γ, Δ χωρίς επιστροφή', function () { return cart(['Α', 'Β', 'Γ', 'Δ'], ['Α', 'Β', 'Γ', 'Δ']).filter(function (w) { return w[0] !== w[1]; }); }, [['βγήκε η Α', function (w) { return w.indexOf('Α') >= 0; }], ['πρώτη η Β', function (w) { return w[0] === 'Β'; }], ['δεν βγήκε ούτε η Α ούτε η Β', function (w) { return w.indexOf('Α') < 0 && w.indexOf('Β') < 0; }]], 3]
  };
  function cart() { var r = [[]]; Array.prototype.forEach.call(arguments, function (A) { var t = []; r.forEach(function (x) { A.forEach(function (a) { t.push(x.concat([a])); }); }); r = t; }); return r; }
  function cnt(w, z) { return w.filter(function (x) { return x === z; }).length; }
  function OmegaApp(root) {
    var k = root.getAttribute('data-e') || 'c3', e = 0, W, on, guess = false;
    var b0 = bar(root), s1 = el('select', null, null, el('label', null, 'Πείραμα: ', b0)); Object.keys(OM).forEach(function (x) { el('option', null, OM[x][0], s1).value = x; }); s1.value = k;
    var b1 = bar(root); el('span', null, 'Πρώτα μάντεψε: πόσα αποτελέσματα έχει ο Ω; ', b1); var ig = inp(b1, ';', 60); btn(b1, 'Δείξε τον δειγματικό χώρο', null, function () { guess = true; var v = num(ig.value); draw(); say(inf, v === W.length ? '✓ Ακριβώς: ' + W.length + '.' : 'Ο Ω έχει ' + W.length + ' αποτελέσματα.' + (v == null ? '' : ' Εσύ έγραψες ' + ig.value + '. Τι μέτρησες διαφορετικά;'), v === W.length ? 'ok' : ''); }, 'tool-btn on'); ig.addEventListener('keydown', function (x) { if (x.key === 'Enter') b1.querySelector('button').click(); });
    var b2 = bar(root), s2 = el('select', null, null, el('label', null, 'Ενδεχόμενο: ', b2)); btn(b2, '✔ Έλεγχος επιλογής', null, check); btn(b2, 'Καθάρισε', null, function () { on = {}; draw(); say(inf, ''); }); btn(b2, 'Κάνε το πείραμα 1.000 φορές', null, function () { var f = OM[k][2][e][1], c = 0; for (var i = 0; i < 1000; i++) if (f(pick(W))) c++; say(inf, 'Στις 1.000 φορές το ενδεχόμενο έγινε ' + c + ' (' + pct(c / 1000) + '). Σύγκρινε με το κλάσμα που βρίσκεις μετρώντας.'); }); var g = el('div', 'sx-om', null, root), inf = info(root);
    s1.addEventListener('change', function () { k = s1.value; e = 0; start(); }); s2.addEventListener('change', function () { e = +s2.value; on = {}; draw(); say(inf, ''); });
    function start() { W = OM[k][1](); on = {}; guess = false; ig.value = ''; s2.innerHTML = ''; OM[k][2].forEach(function (x, i) { el('option', null, x[0], s2).value = i; }); draw(); say(inf, ''); }
    function draw() { b2.style.display = guess ? '' : 'none'; g.innerHTML = ''; g.style.gridTemplateColumns = 'repeat(' + OM[k][3] + ', minmax(44px, 84px))'; if (guess) W.forEach(function (w, i) { var b = btn(g, k === 'd2' || k === 'cd' ? '(' + w.join(', ') + ')' : w.join(''), null, function () { on[i] = !on[i]; draw(); }, 'tool-btn no-math' + (on[i] ? ' on' : '')); b.setAttribute('data-i', i); }); }
    function check() { var f = OM[k][2][e][1], miss = 0, ex = 0, m = 0; W.forEach(function (w, i) { var z = f(w); if (z) m++; if (z && !on[i]) miss++; if (!z && on[i]) ex++; }); if (!miss && !ex) say(inf, '✓ Σωστά: το ενδεχόμενο έχει ' + m + (m === 1 ? ' στοιχείο' : ' στοιχεία') + ' από τα ' + W.length + ' του Ω. Άρα P = ' + m + '/' + W.length + ' = ' + pct(m / W.length) + '.', 'ok'); else say(inf, (miss ? 'Λείπουν ' + miss + '. ' : '') + (ex ? 'Περισσεύουν ' + ex + '. ' : '') + 'Έλεγξε ένα ένα τα αποτελέσματα: ικανοποιούν την περιγραφή;', 'warn'); }
    start();
  }

  /* ---------- Συνδυαστική: δέντρο επιλογών ---------- */
  function TreeApp(root) {
    var S = { r: ['Ντύσιμο', ['μπλούζες', 'παντελόνια', 'καπέλα'], [3, 2, 2]], m: ['Μενού', ['σαλάτες', 'κυρίως πιάτα', 'γλυκά'], [2, 3, 2]], k: ['Νόμισμα τρεις φορές', ['1η ρίψη', '2η ρίψη', '3η ρίψη'], [2, 2, 2]], d: ['Δρόμοι σπίτι – πλατεία – σχολείο – γήπεδο', ['δρόμοι ως την πλατεία', 'ως το σχολείο', 'ως το γήπεδο'], [2, 4, 1]] }, k = root.getAttribute('data-e') || 'r', n = [], open = false, rs = [];
    var b0 = bar(root), sel = el('select', null, null, el('label', null, 'Ιστορία: ', b0)); Object.keys(S).forEach(function (x) { el('option', null, S[x][0], sel).value = x; }); sel.value = k; var b1 = bar(root), b2 = bar(root); el('span', null, 'Πόσοι είναι όλοι οι τρόποι; ', b2); var i = inp(b2, ';', 60), go = btn(b2, '✔ Έλεγχος', null, check, 'tool-btn on'); i.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); }); btn(b2, 'Άνοιξε το δέντρο', null, function () { open = true; draw(); });
    var s = board(640, 330, root, 'Δέντρο επιλογών'), inf = info(root), CC = [COL.red, COL.blue, COL.green, COL.gold]; sel.addEventListener('change', function () { k = sel.value; start(); });
    function start() { n = S[k][2].slice(); b1.innerHTML = ''; S[k][1].forEach(function (t, j) { range(b1, t, 1, 4, n[j], function (v) { n[j] = v; open = false; draw(); say(inf, 'Άλλαξαν οι επιλογές. Μέτρησε ξανά.'); }); }); open = false; i.value = ''; draw(); say(inf, 'Γράψε πρώτα την απάντησή σου. Το δέντρο ανοίγει μετά.'); }
    function draw() { clear(s); var T = n[0] * n[1] * n[2]; txt(s, 30, 170, '●', { s: 20 }); [150, 330, 520].forEach(function (x, j) { txt(s, x, 18, S[k][1][j], { s: 13, w: 700 }); }); if (!open) { txt(s, 335, 175, 'Το δέντρο είναι κλειστό', { s: 16, c: '#5d6470' }); return; }
      var c = 0, y = function (z) { return 34 + 288 * (z + .5) / T; }; for (var a = 0; a < n[0]; a++) { var ya = y(a * n[1] * n[2] + n[1] * n[2] / 2 - .5); ln(38, 165, 142, ya, CC[a]); for (var b = 0; b < n[1]; b++) { var yb = y(a * n[1] * n[2] + b * n[2] + n[2] / 2 - .5); ln(158, ya, 322, yb, CC[a]); for (var d = 0; d < n[2]; d++) { ln(338, yb, 512, y(c), CC[a]); sv('circle', { cx: 520, cy: y(c), r: Math.min(6, 130 / T), fill: CC[a] }, s); if (T <= 24) txt(s, 556, y(c) + 4, String(c + 1), { s: 12 }); c++; } sv('circle', { cx: 330, cy: yb, r: 6, fill: CC[a] }, s); } sv('circle', { cx: 150, cy: ya, r: 8, fill: CC[a] }, s); } }
    function ln(x1, y1, x2, y2, c) { sv('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: c, 'stroke-width': 1.6 }, s); }
    function check() { var v = num(i.value), T = n[0] * n[1] * n[2]; if (v == null) return say(inf, 'Γράψε έναν αριθμό.', 'warn'); if (v === T) { open = true; draw(); say(inf, '✓ ' + n.join(' · ') + ' = ' + T + ' τρόποι, όσα και τα άκρα του δέντρου.', 'ok'); } else if (v === n[0] + n[1] + n[2]) say(inf, 'Πρόσθεσες τις επιλογές. Διάλεξε ένα μόνο από τα πρώτα: με πόσα διαφορετικά συνεχίζεις;', 'warn'); else say(inf, 'Όχι ακόμη. Κράτα την πρώτη επιλογή σταθερή και μέτρα πόσοι τρόποι ξεκινούν από αυτήν.', 'warn'); }
    start();
  }

  /* ---------- Συνδυαστική και πιθανότητες: όλες οι σειρές ν ρίψεων ---------- */
  var RULES = [['χωρίς δύο συνεχόμενες Κ', function (s) { return s.indexOf('ΚΚ') < 0; }], ['ακριβώς 1 Κ', function (s) { return s.split('Κ').length === 2; }], ['ακριβώς 2 Κ', function (s) { return s.split('Κ').length === 3; }], ['ακριβώς 3 Κ', function (s) { return s.split('Κ').length === 4; }], ['με τρεις ίδιες στη σειρά', function (s) { return /ΚΚΚ|ΓΓΓ/.test(s); }], ['που αρχίζουν και τελειώνουν ίδια', function (s) { return s[0] === s[s.length - 1]; }]];
  function allS(n) { var L = ['']; for (var i = 0; i < n; i++) { var M = []; L.forEach(function (s) { M.push(s + 'Κ', s + 'Γ'); }); L = M; } return L; }
  function ListApp(root) {
    var n = 4, r = +(root.getAttribute('data-r') || 0), b = bar(root); range(b, 'Ρίψεις ν =', 1, 6, 4, function (v) { n = v; draw(); }); var s = el('select', null, null, el('label', null, 'Σειρές ', b)); RULES.forEach(function (x, i) { el('option', null, x[0], s).value = i; }); s.value = r; s.addEventListener('change', function () { r = +s.value; draw(); });
    var g = el('div', 'sx-om no-math', null, root), t = el('div', 'al-tbl', null, root), inf = info(root);
    function draw() { var L = allS(n), c = 0; g.innerHTML = ''; g.style.gridTemplateColumns = 'repeat(auto-fill, minmax(74px, 1fr))'; L.forEach(function (w) { var ok = RULES[r][1](w); if (ok) c++; el('span', 'sx-w' + (ok ? ' on' : ''), w, g); }); var h = '<table class="spiral-map"><tr><th>ν</th>', q = '<tr><th>πόσες</th>', z = '<tr><th>από</th>'; for (var i = 1; i <= 9; i++) { var A = allS(i), m = A.filter(RULES[r][1]).length; h += '<td>' + (i === n ? '<b>' + i + '</b>' : i) + '</td>'; q += '<td>' + (i === n ? '<b>' + m + '</b>' : m) + '</td>'; z += '<td>' + A.length + '</td>'; } t.innerHTML = h + '</tr>' + q + '</tr>' + z + '</tr></table>'; say(inf, 'Με ' + n + (n === 1 ? ' ρίψη' : ' ρίψεις') + ': ' + c + ' από τις ' + L.length + ' σειρές. Όλες έχουν την ίδια ευκαιρία, άρα η πιθανότητα είναι ' + c + '/' + L.length + ' = ' + pct(c / L.length) + '.'); }
    draw();
  }

  /* ---------- 1.4 Ενδεχόμενα ως σύνολα ---------- */
  function SetsApp(root) {
    var P = [['άρτιος', function (x) { return x % 2 === 0; }], ['πολλαπλάσιο του 3', function (x) { return x % 3 === 0; }], ['πρώτος', function (x) { return isPr(x); }], ['μεγαλύτερος από 7', function (x) { return x > 7; }], ['διαιρέτης του 12', function (x) { return 12 % x === 0; }]], a = 0, b = 1, o = 0, on = {}, sol = false;
    function isPr(x) { return [2, 3, 5, 7, 11].indexOf(x) >= 0; }
    var O = [['Α ∪ Β', 'συμβαίνει τουλάχιστον ένα', function (p, q) { return p || q; }], ['Α ∩ Β', 'συμβαίνουν και τα δύο', function (p, q) { return p && q; }], ['Α′', 'δεν συμβαίνει το Α', function (p) { return !p; }], ['Α − Β', 'συμβαίνει το Α αλλά όχι το Β', function (p, q) { return p && !q; }], ['(Α ∪ Β)′', 'δεν συμβαίνει κανένα', function (p, q) { return !p && !q; }], ['(Α − Β) ∪ (Β − Α)', 'συμβαίνει ακριβώς ένα', function (p, q) { return p !== q; }]];
    var b0 = bar(root), sa = mk('Α: ', a, function (v) { a = v; }), sb = mk('Β: ', b, function (v) { b = v; }); function mk(l, v, f) { var s = el('select', null, null, el('label', null, l, b0)); P.forEach(function (p, i) { el('option', null, p[0], s).value = i; }); s.value = v; s.addEventListener('change', function () { f(+s.value); reset(); }); return s; }
    var b1 = bar(root); O.forEach(function (x, i) { btn(b1, x[0], x[1], function () { o = i; reset(); }, 'tool-btn no-math'); }); var goal = el('div', 'kt-goal', null, root), s = board(640, 270, root, 'Διάγραμμα Venn για τους αριθμούς 1 ως 12'), b2 = bar(root); btn(b2, '✔ Έλεγχος', null, check, 'tool-btn on'); btn(b2, 'Δείξε', null, function () { sol = true; draw(); say(inf, out()); }); btn(b2, 'Καθάρισε', null, function () { reset(); }); var inf = info(root);
    function inS(x) { return O[o][2](P[a][1](x), P[b][1](x)); } function out() { var L = []; for (var x = 1; x <= 12; x++) if (inS(x)) L.push(x); return O[o][0] + ' = {' + L.join(', ') + '}' + (L.length ? '' : ' = ∅, αδύνατο ενδεχόμενο') + ': ' + O[o][1] + '. Πιθανότητα: ' + L.length + '/12.'; }
    function reset() { on = {}; sol = false; draw(); say(inf, 'Πάτα τους αριθμούς που ανήκουν στο ' + O[o][0] + '.'); }
    function draw() { goal.textContent = 'Ω = {1, 2, …, 12}. Ζητείται: ' + O[o][0] + ', δηλαδή «' + O[o][1] + '».'; b1.querySelectorAll('button').forEach(function (z, i) { z.classList.toggle('on', i === o); }); clear(s); sv('rect', { x: 6, y: 6, width: 628, height: 258, rx: 12, fill: '#fff', stroke: COL.ink }, s); txt(s, 26, 32, 'Ω', { s: 18, w: 700 }); sv('circle', { cx: 250, cy: 138, r: 112, fill: COL.red, 'fill-opacity': .13, stroke: COL.red, 'stroke-width': 2 }, s); sv('circle', { cx: 390, cy: 138, r: 112, fill: COL.blue, 'fill-opacity': .13, stroke: COL.blue, 'stroke-width': 2 }, s); txt(s, 160, 46, 'Α', { s: 19, w: 700, c: COL.red }); txt(s, 482, 46, 'Β', { s: 19, w: 700, c: COL.blue });
      var S = { '10': [198, 138], '11': [320, 138], '01': [442, 138], '00': [574, 138] }, G = { '10': [], '11': [], '01': [], '00': [] }; for (var x = 1; x <= 12; x++) G[(P[a][1](x) ? 1 : 0) + '' + (P[b][1](x) ? 1 : 0)].push(x);
      Object.keys(G).forEach(function (r) { var c = S[r], L = G[r], col = r === '11' ? 2 : 2, rows = Math.ceil(L.length / col); L.forEach(function (x, i) { var cx = c[0] + (L.length === 1 ? 0 : (i % col - .5) * 42), cy = c[1] + (Math.floor(i / col) - (rows - 1) / 2) * 42, z = sol ? inS(x) : on[x], g = sv('g', { style: 'cursor:pointer', 'data-x': x, tabindex: 0, role: 'button', 'aria-label': 'αριθμός ' + x }, s); sv('circle', { cx: cx, cy: cy, r: 17, fill: z ? '#f2c14e' : '#fff', stroke: COL.ink }, g); txt(g, cx, cy + 5, String(x), { s: 15, w: 700 }); function f() { if (!sol) { on[x] = !on[x]; draw(); } } g.addEventListener('click', f); g.addEventListener('keydown', function (e) { if (e.key === 'Enter') f(); }); }); }); }
    function check() { var bad = 0; for (var x = 1; x <= 12; x++) if (!!on[x] !== inS(x)) bad++; if (bad) say(inf, bad === 1 ? 'Ένας αριθμός είναι λάθος.' : bad + ' αριθμοί είναι λάθος: λείπουν ή περισσεύουν.', 'warn'); else say(inf, '✓ ' + out(), 'ok'); }
    reset();
  }

  /* ---------- 1.5 Αληθινό ή ψεύτικο; ---------- */
  function lrun(s) { var m = 0, c = 0; for (var i = 0; i < s.length; i++) { c = i && s[i] === s[i - 1] ? c + 1 : 1; if (c > m) m = c; } return m; }
  function chg(s) { var c = 0; for (var i = 1; i < s.length; i++) if (s[i] !== s[i - 1]) c++; return c; }
  function rnd(n) { var s = ''; for (var i = 0; i < n; i++) s += Math.random() < .5 ? 'Κ' : 'Γ'; return s; }
  function fake(n) { var s = Math.random() < .5 ? 'Κ' : 'Γ'; while (s.length < n) { var l = s[s.length - 1], r = 1; while (r < s.length && s[s.length - 1 - r] === l) r++; s += Math.random() < [0, .6, .78, .93, 1][Math.min(r, 4)] ? (l === 'Κ' ? 'Γ' : 'Κ') : l; } return s; }
  function RunsApp(root) {
    var A, real, ok = 0, tot = 0, end;
    var b0 = bar(root); btn(b0, '⟲ Νέο ζευγάρι', null, start); var box = el('div', 'sx-two', null, root), inf = info(root);
    function strip(par, s, mark) { var v = board(640, 132, par, 'Σειρά 100 ρίψεων'), m = lrun(s), i0 = -1; if (mark) for (var i = 0; i + m <= 100 && i0 < 0; i++) if (s.slice(i, i + m) === s[i].repeat(m)) i0 = i; for (var j = 0; j < 100; j++) { var x = 8 + j % 25 * 25, y = 6 + Math.floor(j / 25) * 31, h = mark && j >= i0 && j < i0 + m; sv('rect', { x: x, y: y, width: 23, height: 26, rx: 4, fill: h ? '#f2c14e' : s[j] === 'Κ' ? '#2e86ab' : '#e4e9f0' }, v); txt(v, x + 11.5, y + 18, s[j], { s: 13, w: 700, c: s[j] === 'Κ' && !h ? '#fff' : COL.ink }); } }
    function start() { real = R(0, 1); A = real ? [fake(100), rnd(100)] : [rnd(100), fake(100)]; end = false; draw(); say(inf, 'Η μία σειρά είναι από 100 ρίψεις. Την άλλη την έφτιαξε κάποιος που προσπάθησε να μοιάζει τυχαία. Ποια είναι η αληθινή;'); }
    function draw() { box.innerHTML = ''; A.forEach(function (s, i) { var d = el('div', null, null, box); strip(d, s, end); var b = btn(d, 'Αυτή είναι η αληθινή', null, function () { if (end) return; end = true; tot++; if (i === real) ok++; draw(); say(inf, (i === real ? '✓ Τη βρήκες. ' : '✗ Σε ξεγέλασε. ') + 'Αληθινή: μεγαλύτερη σειρά ίδιων ' + lrun(A[real]) + ', αλλαγές ' + chg(A[real]) + '. Ψεύτικη: ' + lrun(A[1 - real]) + ' και ' + chg(A[1 - real]) + '. Σωστά ' + ok + ' στα ' + tot + '.', i === real ? 'ok' : 'warn'); }); b.setAttribute('data-r', i === real ? 1 : 0); b.disabled = end; if (end) el('b', null, i === real ? '  αληθινή' : '  ψεύτικη', d); }); }
    start();
  }
  function MineApp(root) { // η δική μου «τυχαία» σειρά και η κατανομή της μεγαλύτερης σειράς
    var n = 50, b0 = bar(root), t = inp(b0, 'ΚΓΓΚ…', 320); t.setAttribute('aria-label', 'Η σειρά μου'); btn(b0, '✔ Σύγκρινε με αληθινές', null, go, 'tool-btn on'); btn(b0, 'Ρίξε εσύ 50', null, function () { t.value = rnd(50); go(); }); var s = board(640, 230, root, 'Κατανομή της μεγαλύτερης σειράς ίδιων όψεων'), inf = info(root);
    function go() { var v = gnorm(t.value).replace(/[KkκΚ1]/g, 'Κ').replace(/[ΓγGgTt0]/g, 'Γ').replace(/[^ΚΓ]/g, ''); if (v.length < 20) return say(inf, 'Γράψε τουλάχιστον 20 γράμματα, Κ ή Γ. Τώρα έχεις ' + v.length + '.', 'warn'); n = v.length; var H = [], T = 3000, m = lrun(v), le = 0, i; for (i = 0; i < 12; i++) H.push(0); for (i = 0; i < T; i++) { var r = lrun(rnd(n)); if (r <= m) le++; H[Math.min(12, r) - 1]++; }
      bars(s, H.map(function (x, k) { return k === 11 ? '12+' : String(k + 1); }), H.map(function (x) { return x / T; }), { col: H.map(function (x, k) { return k + 1 === Math.min(m, 12) ? COL.gold : COL.blue; }) });
      say(inf, 'Η δική σου σειρά (' + n + ' ρίψεις) έχει μεγαλύτερη σειρά ίδιων ' + m + ' και ' + chg(v) + ' αλλαγές στις ' + (n - 1) + '. Από 3.000 αληθινές, ' + (le ? 'το ' + pct(le / T) + ' είχε' : 'καμία δεν είχε') + ' μεγαλύτερη σειρά ίδιων το πολύ ' + m + '. ' + (le / T < .1 ? 'Μοιάζει πολύ «τακτοποιημένη» για να είναι τυχαία.' : 'Θα μπορούσε να είναι από αληθινό νόμισμα.'), le / T < .1 ? 'warn' : 'ok'); }
    say(inf, 'Γράψε 50 ρίψεις από το κεφάλι σου, χωρίς νόμισμα. Το κίτρινο θα δείξει πού πέφτεις.');
  }
  function gnorm(s) { return String(s).toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function LcgApp(root) {
    var a = 5, c = 3, m = 16, x0 = 7; var b = bar(root); [['α', function (v) { a = v; }, 5, 1, 99], ['γ', function (v) { c = v; }, 3, 0, 99], ['μ', function (v) { m = v; }, 16, 2, 60], ['αρχή', function (v) { x0 = v; }, 7, 0, 99]].forEach(function (z) { el('span', null, z[0] + ' = ', b); var i = inp(b, '', 56); i.value = z[2]; i.addEventListener('input', function () { var v = num(i.value); if (v != null && v >= z[3] && v <= z[4] && v === Math.round(v)) { z[1](v); draw(); } }); });
    var s = board(640, 300, root, 'Ο κύκλος της γεννήτριας'), inf = info(root);
    function draw() { clear(s); var x = x0 % m, seen = {}, L = []; while (seen[x] == null) { seen[x] = L.length; L.push(x); x = (a * x + c) % m; } var per = L.length - seen[x], P = function (k) { var t = 2 * Math.PI * k / m - Math.PI / 2; return [150 + 122 * Math.cos(t), 150 + 122 * Math.sin(t)]; };
      for (var i = 0; i < L.length; i++) { var p = P(L[i]), q = P((a * L[i] + c) % m); sv('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: i >= seen[x] ? COL.blue : COL.gold, 'stroke-width': 1.5 }, s); } for (i = 0; i < m; i++) { var z = P(i); sv('circle', { cx: z[0], cy: z[1], r: m > 30 ? 7 : 11, fill: seen[i] != null ? '#fff' : '#e4e9f0', stroke: i === x0 % m ? COL.red : COL.ink, 'stroke-width': i === x0 % m ? 3 : 1 }, s); if (m <= 30) txt(s, z[0], z[1] + 4, String(i), { s: 11 }); }
      txt(s, 310, 34, 'x → (' + a + 'x + ' + c + ') mod ' + m, { a: 'start', s: 17, w: 700 }); for (i = 0; i < Math.min(L.length, 40); i += 10) txt(s, 310, 66 + i * 2.6, L.slice(i, i + 10).join(', ') + (i + 10 < L.length ? ',' : ' …'), { a: 'start', s: 15 }); txt(s, 310, 200, 'Άρτιος = Κ, περιττός = Γ:', { a: 'start', s: 13, c: '#5d6470' }); txt(s, 310, 224, L.slice(0, 24).map(function (v) { return v % 2 ? 'Γ' : 'Κ'; }).join(' '), { a: 'start', s: 14 });
      say(inf, 'Περίοδος ' + per + (per === m ? ': περνά από όλες τις τιμές πριν ξαναρχίσει.' : ' από τις ' + m + ' δυνατές τιμές.') + ' Ίδια αρχή, ίδια «τύχη»: δοκίμασε να την αλλάξεις.', per === m ? 'ok' : ''); }
    draw();
  }

  /* ---------- 1.6 Μικρή έρευνα: πες έναν αριθμό από το 1 ως το 10 ---------- */
  function SurveyApp(root) {
    var KEY = 'sxolika-stoxastika:er1', c; try { c = JSON.parse(localStorage.getItem(KEY)); } catch (e) { } if (!c || c.length !== 10) c = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; var hist = [];
    var b1 = bar(root); el('span', null, 'Απάντησε: ', b1); c.forEach(function (x, i) { btn(b1, String(i + 1), 'Πρόσθεσε μία απάντηση', function () { c[i]++; hist.push(i); save(); }); }); var b2 = bar(root); btn(b2, '↶ Αναίρεση', null, function () { var i = hist.pop(); if (i != null) { c[i]--; save(); } }); btn(b2, 'Σύγκρινε με 1 τυχαία τάξη', 'Τόσοι μαθητές, αληθινά τυχαίοι αριθμοί', cmp); btn(b2, 'Μηδένισε', null, function () { if (sum() && !window.confirm('Να σβηστούν οι απαντήσεις;')) return; c = c.map(function () { return 0; }); hist = []; save(); });
    var s = board(640, 230, root, 'Οι απαντήσεις της τάξης'), inf = info(root), s2 = null; function sum() { return c.reduce(function (a, b) { return a + b; }, 0); }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) { } if (s2) { s2.remove(); s2 = null; } draw(); }
    function lab() { return c.map(function (x, i) { return String(i + 1); }); }
    function draw() { var N = sum(); bars(s, lab(), c.map(function (x) { return N ? x / N : 0; }), { pred: N ? c.map(function () { return .1; }) : null, col: c.map(function (x, i) { return i === 6 ? COL.gold : COL.blue; }) }); var m = Math.max.apply(null, c), W = lab().filter(function (x, i) { return c[i] === m; }); say(inf, N ? 'Απαντήσεις: ' + N + '. Συχνότερος αριθμός: ' + W.join(', ') + ' (' + m + ' φορές). Κίτρινη γραμμή: το 10% που θα περιμέναμε αν όλοι ήταν εξίσου συχνοί.' + (N < 20 ? ' Μαζέψτε τουλάχιστον 20 πριν βγάλετε συμπέρασμα.' : '') : 'Ρώτα έναν έναν τους συμμαθητές σου, χωρίς να ακούν οι άλλοι, και πάτα τον αριθμό που είπαν.'); }
    function cmp() { var N = sum() || 25, r = c.map(function () { return 0; }), i; for (i = 0; i < N; i++) r[R(0, 9)]++; var m = Math.max.apply(null, c), T = 5000, g = 0; for (var t = 0; t < T; t++) { var q = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; for (i = 0; i < N; i++) q[R(0, 9)]++; if (Math.max.apply(null, q) >= m) g++; } if (!s2) { s2 = board(640, 230, null, 'Τυχαία τάξη'); s.parentNode.insertBefore(s2, inf); } bars(s2, lab(), r.map(function (x) { return x / N; }), { pred: r.map(function () { return .1; }), col: r.map(function () { return '#b9c2cf'; }) }); if (sum()) say(inf, 'Κάτω: μια φανταστική τάξη ' + N + ' μαθητών που διάλεξαν στ’ αλήθεια στην τύχη. Σε 5.000 τέτοιες τάξεις, κάποιος αριθμός ακούστηκε ' + m + ' ή περισσότερες φορές στο ' + pct(g / T) + '.', g / T < .05 ? 'warn' : ''); }
    draw();
  }

  /* =====================================================================
     ΚΕΦΑΛΑΙΟ 3 · ΣΥΝΔΥΑΣΤΙΚΗ
     ===================================================================== */
  function fact(n) { var r = 1n; for (var i = 2n; i <= BigInt(n); i++) r *= i; return r; }
  function cnk(n, k) { if (k < 0 || k > n) return 0; var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
  var SUPD = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  function big(b) { var s = String(b); if (s.length <= 15) return th(s); var e = s.length - 1, q = Math.round(+s.slice(0, 5) / 1000) / 10; if (q >= 10) { q = 1; e++; } return 'περίπου ' + String(q).replace('.', ',') + ' · 10' + String(e).replace(/\d/g, function (d) { return SUPD[d]; }); }
  function combos(A, k) { if (!k) return [[]]; var r = []; A.forEach(function (a, i) { combos(A.slice(i + 1), k - 1).forEach(function (c) { r.push([a].concat(c)); }); }); return r; }
  function perms(A) { if (A.length < 2) return [A.slice()]; var r = [], seen = {}; A.forEach(function (a, i) { if (seen[a]) return; seen[a] = 1; perms(A.slice(0, i).concat(A.slice(i + 1))).forEach(function (p) { r.push([a].concat(p)); }); }); return r; }

  /* 3.1 Τρία ζάρια */
  function ThreeApp(root) {
    var s = 9, W = {}, i, j, k, C = {}, N = 0; for (i = 3; i <= 18; i++) { W[i] = []; C[i] = 0; } for (i = 1; i <= 6; i++) for (j = i; j <= 6; j++) for (k = j; k <= 6; k++) W[i + j + k].push([i, j, k]);
    function mul(t) { return t[0] === t[2] ? 1 : t[0] === t[1] || t[1] === t[2] ? 3 : 6; } function tot(x) { return W[x].reduce(function (a, t) { return a + mul(t); }, 0); }
    var b = bar(root); range(b, 'Άθροισμα', 3, 18, 9, function (v) { s = v; draw(); }); [1, 100, 10000].forEach(function (n) { btn(b, 'Ρίξε ' + th(n), 'τρία ζάρια', function () { for (var i = 0; i < n; i++) { C[R(1, 6) + R(1, 6) + R(1, 6)]++; N++; } draw(); }); }); btn(b, '⟲ Μηδένισε', null, function () { N = 0; for (var i = 3; i <= 18; i++) C[i] = 0; draw(); });
    var g = board(640, 160, root, 'Τριάδες ζαριών με το άθροισμα που διάλεξες'), h = board(640, 230, root, 'Συχνότητες αθροισμάτων με τρία ζάρια'), inf = info(root);
    function draw() { clear(g); W[s].forEach(function (t, i) { var x = 14 + (i % 3) * 210, y = 12 + Math.floor(i / 3) * 78; t.forEach(function (v, q) { die(g, x + q * 40, y, 36, v, ['#fbdfe2', '#dfeef6', '#e5f3e6'][q]); }); txt(g, x + 126, y + 24, mul(t) + (mul(t) === 1 ? ' τρόπος' : ' τρόποι'), { a: 'start', s: 14, w: 700 }); });
      var L = [], V = [], T = [], P = []; for (var i = 3; i <= 18; i++) { L.push(String(i)); V.push(N ? C[i] / N : 0); T.push(tot(i) / 216); P.push(W[i].length / 56); } bars(h, L, V, { theo: T, pred: P, col: L.map(function (x) { return +x === s ? COL.green : COL.blue; }) });
      say(inf, 'Άθροισμα ' + s + ': ' + W[s].length + (W[s].length === 1 ? ' τριάδα' : ' τριάδες') + ' αριθμών, ' + tot(s) + ' από τις 216 ζαριές. Κόκκινη γραμμή: η θεωρία των 216. Κίτρινη: η θεωρία των 56.' + (N ? ' Ζαριές ως τώρα: ' + th(N) + '.' : ' Ρίξε τώρα για να δεις ποια έχει δίκιο.')); }
    draw();
  }

  /* 3.1 Η έκρηξη */
  function BoomApp(root) {
    var S = [['5 φίλοι κάθονται σε ένα παγκάκι. Με πόσες διαφορετικές σειρές;', fact(5), 'Αν άλλαζαν θέσεις κάθε λεπτό, θα τελείωναν σε δύο ώρες.'], ['10 βιβλία σε ένα ράφι. Με πόσες σειρές;', fact(10), 'Μία διάταξη το λεπτό, μέρα νύχτα: σχεδόν 7 χρόνια.'], ['Μια πίτσα με όποια από 10 υλικά θέλεις (ή και κανένα). Πόσες διαφορετικές;', 2n ** 10n, 'Μία κάθε βράδυ: σχεδόν 3 χρόνια χωρίς να φας δύο φορές την ίδια.'], ['Διαλέγω 6 αριθμούς από τους 49. Πόσες εξάδες;', 13983816n, 'Μία εξάδα το δευτερόλεπτο: πάνω από 5 μήνες.'], ['20 μαθητές μπαίνουν σε μια γραμμή. Με πόσες σειρές;', fact(20), 'Μία σειρά το δευτερόλεπτο: περίπου 77 δισεκατομμύρια χρόνια. Το σύμπαν έχει ηλικία γύρω στα 14.'], ['Ανακατεύω μια τράπουλα με 52 φύλλα. Πόσες σειρές μπορούν να βγουν;', fact(52), 'Αν ανακατέψεις καλά, η σειρά που κρατάς σχεδόν σίγουρα δεν έχει εμφανιστεί ποτέ ξανά στον κόσμο.']], q = 0, e = 2, open = false;
    var N10 = ['1', '10', '100', '1.000', '10.000', '100.000', '1 εκατομμύριο', '10 εκατομμύρια', '100 εκατομμύρια', '1 δισεκατομμύριο']; var b0 = bar(root), sel = el('select', null, null, el('label', null, 'Ερώτηση: ', b0)); S.forEach(function (x, i) { el('option', null, String(i + 1), sel).value = i; }); var goal = el('div', 'kt-goal', null, root), b1 = bar(root), l = el('label', null, 'Μαντεύω περίπου ', b1), r = el('input', null, null, l); r.type = 'range'; r.min = 0; r.max = 12; r.value = 2; r.style.width = '220px'; var o = el('b', null, '', l), bb = btn(b1, '✔ Δείξε την αλήθεια', null, function () { open = true; draw(); }, 'tool-btn on'), s = board(640, 120, root, 'Σύγκριση πρόβλεψης και πραγματικότητας σε δυνάμεις του 10'), inf = info(root);
    r.addEventListener('input', function () { e = +r.value; open = false; draw(); }); sel.addEventListener('change', function () { q = +sel.value; open = false; e = 2; r.value = 2; draw(); });
    function draw() { goal.textContent = S[q][0]; o.textContent = ' ' + (N10[e] || '10' + String(e).replace(/\d/g, function (d) { return SUPD[d]; })); bb.disabled = open; var t = String(S[q][1]).length - 1 + Math.log10(+(String(S[q][1])[0] + '.' + String(S[q][1]).slice(1, 6))), M = open ? Math.max(12, Math.ceil(t)) : 12, X = function (v) { return 20 + 600 * v / M; }; clear(s); sv('line', { x1: 20, y1: 60, x2: 620, y2: 60, stroke: COL.ink, 'stroke-width': 2 }, s); for (var i = 0; i <= M; i += M > 20 ? 10 : 2) { sv('line', { x1: X(i), y1: 54, x2: X(i), y2: 66, stroke: COL.ink }, s); txt(s, X(i), 86, i === 0 ? '1' : '10' + String(i).replace(/\d/g, function (d) { return SUPD[d]; }), { s: 13 }); } sv('circle', { cx: X(e), cy: 60, r: 9, fill: COL.gold, stroke: COL.ink }, s); txt(s, X(e), 40, 'εσύ', { s: 13, w: 700, c: '#8a6524' }); if (open) { sv('circle', { cx: X(t), cy: 60, r: 9, fill: COL.red, stroke: COL.ink }, s); txt(s, X(t), 112, 'αλήθεια', { s: 13, w: 700, c: COL.red, a: X(t) > 580 ? 'end' : X(t) < 50 ? 'start' : 'middle' }); }
      if (!open) say(inf, 'Κάθε βήμα του δρομέα είναι επί 10. Μάντεψε πριν υπολογίσεις.'); else { var d = Math.abs(t - e); say(inf, 'Είναι ' + big(S[q][1]) + '. ' + (d < .7 ? 'Πολύ καλή εκτίμηση. ' : 'Έπεσες έξω κατά ' + Math.round(d) + (Math.round(d) === 1 ? ' μηδενικό. ' : ' μηδενικά. ')) + S[q][2], d < .7 ? 'ok' : 'warn'); } }
    draw();
  }

  /* 3.2 Πύργοι */
  function TowerApp(root) {
    var K = [COL.red, '#f0c23b', COL.blue], NM = ['κόκκινο', 'κίτρινο', 'μπλε'], n = 3, m = 2, cur = [], L = [];
    var b = bar(root); range(b, 'Ύψος', 2, 4, 3, function (v) { n = v; reset(); }); range(b, 'Χρώματα', 2, 3, 2, function (v) { m = v; reset(); }); var b1 = bar(root), s = board(640, 250, root, 'Οι πύργοι που βρήκες'), b2 = bar(root); btn(b2, '↶ Βγάλε τουβλάκι', null, function () { cur.pop(); draw(); }); btn(b2, 'Βάλ’ τους σε τάξη', 'Ταξινομεί όσους έχεις βρει', function () { L.sort(); draw(); say(inf, 'Τώρα οι πύργοι πάνε με τη σειρά, από το κάτω τουβλάκι. Βλέπεις κενό πουθενά;'); }); btn(b2, '✔ Τους βρήκα όλους', null, function () { var T = Math.pow(m, n); L.length === T ? say(inf, '✓ Ναι, είναι ' + T + '. Πώς θα έπειθες κάποιον ότι δεν λείπει κανένας;', 'ok') : say(inf, 'Υπάρχουν κι άλλοι. Βάλ’ τους σε τάξη και ψάξε το κενό.', 'warn'); }, 'tool-btn on'); var inf = info(root);
    function reset() { cur = []; L = []; b1.innerHTML = ''; el('span', null, 'Πρόσθεσε από κάτω προς τα πάνω: ', b1); for (var i = 0; i < m; i++) (function (i) { var z = btn(b1, NM[i], null, function () { add(i); }); z.style.borderLeft = '14px solid ' + K[i]; })(i); draw(); say(inf, 'Χτίσε πύργους με ' + n + ' τουβλάκια. Κάθε νέος μπαίνει στο ράφι.'); }
    function add(i) { cur.push(i); if (cur.length === n) { var w = cur.join(''); if (L.indexOf(w) >= 0) say(inf, 'Αυτόν τον έχεις ήδη.', 'warn'); else { L.push(w); say(inf, 'Πύργοι: ' + L.length + '.'); } cur = []; } draw(); }
    function draw() { clear(s); var h = n === 4 ? 14 : 18, Tm = Math.pow(m, n), per = m === 3 && n === 4 ? 27 : 16, bw = per === 27 ? 17 : 26, ch = n * h + 12; L.forEach(function (w, i) { var x = 12 + (i % per) * (bw + (per === 27 ? 6 : 13)), y = 10 + Math.floor(i / per) * ch; w.split('').forEach(function (c, j) { sv('rect', { x: x, y: y + (n - 1 - j) * h, width: bw, height: h, fill: K[c], stroke: COL.ink }, s); }); }); cur.forEach(function (c, j) { sv('rect', { x: 300, y: 226 - j * 15, width: 40, height: 15, fill: K[c], stroke: COL.ink }, s); }); sv('line', { x1: 250, y1: 242, x2: 390, y2: 242, stroke: COL.ink, 'stroke-width': 3 }, s); }
    reset();
  }

  /* 3.2 Διαδρομές στο πλέγμα */
  function PathApp(root) {
    var a = 2, b = 2, cur = '', L = [], show = false, sel = -1; var b0 = bar(root); range(b0, 'Δεξιά', 1, 5, 2, function (v) { a = v; reset(); }); range(b0, 'Πάνω', 1, 4, 2, function (v) { b = v; reset(); }); chk(b0, 'αριθμοί στις γωνίες', function (v) { show = v; draw(); }); var b1 = bar(root); btn(b1, '→ δεξιά', null, function () { go('Δ'); }, 'tool-btn on'); btn(b1, '↑ πάνω', null, function () { go('Π'); }, 'tool-btn on'); btn(b1, '↶ Πίσω', null, function () { cur = cur.slice(0, -1); draw(); }); btn(b1, '✔ Τις βρήκα όλες', null, function () { var T = cnk(a + b, a); L.length === T ? say(inf, '✓ Ναι, ' + T + ' διαδρομές.', 'ok') : say(inf, 'Έχεις ' + L.length + '. Υπάρχουν κι άλλες.', 'warn'); });
    var s = board(640, 300, root, 'Πλέγμα δρόμων από το σπίτι ως το σχολείο'), list = el('div', 'kt-bar no-math', null, root), inf = info(root);
    function cn(w, c) { return w.split(c).length - 1; } function reset() { cur = ''; L = []; draw(); say(inf, 'Από το Σ (σπίτι) στο σχολείο, μόνο δεξιά και πάνω.'); }
    function go(c) { if (cn(cur, c) >= (c === 'Δ' ? a : b)) return say(inf, 'Δεν έχει άλλο δρόμο προς τα εκεί.', 'warn'); cur += c; if (cur.length === a + b) { if (L.indexOf(cur) >= 0) say(inf, 'Αυτή τη διαδρομή την έχεις ήδη: ' + cur + '.', 'warn'); else { L.push(cur); say(inf, 'Νέα διαδρομή: ' + cur + '. Βρήκες ' + L.length + '.'); } sel = L.indexOf(cur); draw(cur); cur = ''; } else draw(); }
    function draw(w) { clear(s); var u = Math.min(250 / b, 560 / a, 100), x0 = 320 - a * u / 2, y0 = 275, i, j; for (i = 0; i <= a; i++) sv('line', { x1: x0 + i * u, y1: y0, x2: x0 + i * u, y2: y0 - b * u, stroke: '#c9ced6', 'stroke-width': 7 }, s); for (j = 0; j <= b; j++) sv('line', { x1: x0, y1: y0 - j * u, x2: x0 + a * u, y2: y0 - j * u, stroke: '#c9ced6', 'stroke-width': 7 }, s); var p = w || cur, x = x0, y = y0, d = 'M' + x + ' ' + y; p.split('').forEach(function (c) { if (c === 'Δ') x += u; else y -= u; d += ' L' + x + ' ' + y; }); if (p) sv('path', { d: d, fill: 'none', stroke: COL.red, 'stroke-width': 5, 'stroke-linejoin': 'round' }, s); for (i = 0; i <= a; i++) for (j = 0; j <= b; j++) { var end = i === a && j === b, st = !i && !j; sv('circle', { cx: x0 + i * u, cy: y0 - j * u, r: show || st || end ? 14 : 5, fill: st ? '#f2c14e' : end ? '#bfe3cf' : '#fff', stroke: COL.ink }, s); if (show) txt(s, x0 + i * u, y0 - j * u + 5, String(cnk(i + j, i)), { s: 14, w: 700 }); else if (st || end) txt(s, x0 + i * u, y0 - j * u + 5, st ? 'Σ' : '★', { s: 14, w: 700 }); }
      list.innerHTML = ''; L.forEach(function (v) { btn(list, v, 'Δείξε τη διαδρομή', function () { cur = ''; draw(v); }); }); }
    reset();
  }

  /* 3.3 Κουτάκια */
  var SLOT = [
    ['Πόσοι τριψήφιοι αριθμοί υπάρχουν;', ['εκατοντάδες', 'δεκάδες', 'μονάδες'], [9, 10, 10], 'Το πρώτο ψηφίο δεν γίνεται 0.'],
    ['Πόσοι τριψήφιοι έχουν τρία διαφορετικά ψηφία;', ['εκατοντάδες', 'δεκάδες', 'μονάδες'], [9, 9, 8], 'Στις δεκάδες το 0 επιτρέπεται, αλλά το ψηφίο των εκατοντάδων όχι.'],
    ['Πόσοι περιττοί τριψήφιοι έχουν τρία διαφορετικά ψηφία; Ξεκίνα από τη θέση με τον πιο αυστηρό περιορισμό.', ['μονάδες', 'εκατοντάδες', 'δεκάδες'], [5, 8, 8], 'Μονάδες: 1, 3, 5, 7, 9. Εκατοντάδες: ούτε 0 ούτε το ψηφίο των μονάδων.'],
    ['Πόσοι τετραψήφιοι κωδικοί (και με 0 μπροστά) δεν έχουν δύο ίδια ψηφία δίπλα δίπλα;', ['1ο', '2ο', '3ο', '4ο'], [10, 9, 9, 9], 'Κάθε ψηφίο πρέπει να διαφέρει μόνο από το προηγούμενο.'],
    ['Σημαία με 3 λωρίδες από 5 χρώματα, οι γειτονικές διαφορετικές. Πόσες;', ['πάνω', 'μέση', 'κάτω'], [5, 4, 4], 'Η κάτω μπορεί να έχει το χρώμα της πάνω.'],
    ['Πόσοι πενταψήφιοι διαβάζονται ίδια και ανάποδα (όπως ο 27372);', ['1ο', '2ο', '3ο', '4ο', '5ο'], [9, 10, 10, 1, 1], 'Τα δύο τελευταία ψηφία τα αποφασίζουν τα δύο πρώτα.'],
    ['5 παιδιά σε σειρά, με την Άννα πρώτη. Πόσες σειρές;', ['1η θέση', '2η', '3η', '4η', '5η'], [1, 4, 3, 2, 1], 'Η πρώτη θέση είναι ήδη πιασμένη.']];
  function SlotApp(root) {
    var q = 0, I = [], done = {}, b0 = bar(root), sel = el('select', null, null, el('label', null, 'Πρόβλημα: ', b0)); SLOT.forEach(function (x, i) { el('option', null, String(i + 1), sel).value = i; }); sel.addEventListener('change', function () { q = +sel.value; start(); }); var goal = el('div', 'kt-goal', null, root), row = el('div', 'sx-slots', null, root), b1 = bar(root), inf = info(root); btn(b1, '✔ Έλεγχος', null, check, 'tool-btn on'); btn(b1, '💡 Βοήθεια', null, function () { say(inf, '💡 ' + SLOT[q][3]); });
    function start() { goal.textContent = SLOT[q][0]; row.innerHTML = ''; I = SLOT[q][1].map(function (t, i) { if (i) el('span', 'sx-x', '×', row); var d = el('label', 'sx-sl', null, row); var z = inp(d, ';', 54); el('span', null, t, d); z.setAttribute('aria-label', 'Επιλογές για: ' + t); z.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); }); return z; }); say(inf, 'Γράψε σε κάθε κουτάκι πόσες επιλογές έχει η θέση, όταν οι προηγούμενες έχουν συμπληρωθεί.'); }
    function check() { var A = SLOT[q][2], bad = -1, V = I.map(function (z) { return num(z.value); }); V.forEach(function (v, i) { I[i].style.borderColor = v === A[i] ? '#2e7d32' : '#b3261e'; if (v !== A[i] && bad < 0) bad = i; }); var P = A.reduce(function (x, y) { return x * y; }, 1); if (bad < 0) { done[q] = 1; say(inf, '✓ ' + A.join(' · ') + ' = ' + th(P) + '. ' + (Object.keys(done).length === SLOT.length ? 'Έλυσες και τα ' + SLOT.length + '.' : 'Λυμένα: ' + Object.keys(done).length + ' από ' + SLOT.length + '.'), 'ok'); } else if (V[bad] == null) say(inf, 'Λείπει αριθμός στη θέση «' + SLOT[q][1][bad] + '».', 'warn'); else say(inf, 'Ξαναδές τη θέση «' + SLOT[q][1][bad] + '»: ' + (V[bad] > A[bad] ? 'μέτρησες επιλογές που δεν επιτρέπονται.' : 'υπάρχουν κι άλλες επιλογές.'), 'warn'); }
    start();
  }

  /* 3.3 Χειραψίες */
  function HandApp(root) {
    var n = 5, open = false, b = bar(root); range(b, 'Άτομα', 2, 14, 5, function (v) { n = v; open = false; i.value = ''; draw(); }); el('span', null, 'Χειραψίες: ', b); var i = inp(b, ';', 60); btn(b, '✔ Έλεγχος', null, chk2, 'tool-btn on'); i.addEventListener('keydown', function (e) { if (e.key === 'Enter') chk2(); }); btn(b, 'Τράβα τις γραμμές', null, function () { open = true; draw(); }); var s = board(640, 290, root, 'Άτομα σε κύκλο και οι χειραψίες τους'), inf = info(root);
    function chk2() { var v = num(i.value); if (v === n * (n - 1) / 2) { open = true; draw(); say(inf, '✓ ' + n + ' · ' + (n - 1) + ' : 2 = ' + v + '. Το «διά 2» διορθώνει τη διπλή μέτρηση.', 'ok'); } else if (v === n * (n - 1)) say(inf, 'Ακριβώς διπλάσιες. Όταν ο Α δίνει χέρι στον Β, δίνει και ο Β στον Α.', 'warn'); else if (v === n * n) say(inf, 'Κανείς δεν χαιρετά τον εαυτό του, και κάθε χειραψία έχει δύο ανθρώπους.', 'warn'); else say(inf, 'Όχι ακόμη. Σε πόσους δίνει χέρι ο ένας;', 'warn'); }
    function draw() { clear(s); var P = []; for (var k = 0; k < n; k++) { var t = 2 * Math.PI * k / n - Math.PI / 2; P.push([320 + 118 * Math.cos(t), 145 + 118 * Math.sin(t)]); } for (var a = 0; a < n; a++) for (var c = a + 1; c < n; c++) if (open || a === 0) sv('line', { x1: P[a][0], y1: P[a][1], x2: P[c][0], y2: P[c][1], stroke: a === 0 ? COL.red : COL.blue, 'stroke-width': 1.6 }, s); P.forEach(function (p, k) { sv('circle', { cx: p[0], cy: p[1], r: 14, fill: k ? '#fff' : '#fbdfe2', stroke: COL.ink }, s); txt(s, p[0], p[1] + 5, 'ΑΒΓΔΕΖΗΘΙΚΛΜΝΞ'[k], { s: 14, w: 700 }); }); if (!open) say(inf, 'Κόκκινες: οι χειραψίες του Α, ' + (n - 1) + '. Πόσες είναι όλες;'); }
    draw();
  }

  /* 3.4 Διατάξεις που γίνονται συνδυασμοί */
  function ChooseApp(root) {
    var n = 4, k = 2, open = false, b = bar(root); range(b, 'Παιδιά ν', 3, 6, 4, function (v) { n = v; draw(); }); range(b, 'Διαλέγω κ', 1, 4, 2, function (v) { k = v; draw(); }); var t1 = btn(b, 'Μετράει η σειρά (διατάξεις)', null, function () { open = false; draw(); }), t2 = btn(b, 'Δεν μετράει (συνδυασμοί)', null, function () { open = true; draw(); }); var g = el('div', 'sx-grp no-math', null, root), inf = info(root);
    function draw() { t1.classList.toggle('on', !open); t2.classList.toggle('on', open); g.innerHTML = ''; if (k > n) return say(inf, 'Δεν γίνεται να διαλέξεις ' + k + ' από ' + n + '.', 'warn'); var L = combos('ΑΒΓΔΕΖ'.slice(0, n).split(''), k), f = +String(fact(k)); if (open) L.forEach(function (c) { var d = el('div', 'sx-box', null, g); el('b', null, '{' + c.join(', ') + '}', d); el('small', null, perms(c).map(function (p) { return p.join(''); }).join(' '), d); }); else { var A = []; L.forEach(function (c) { perms(c).forEach(function (p) { A.push(p.join('')); }); }); A.sort().forEach(function (w) { el('span', 'sx-w on', w, g); }); }
      say(inf, open ? L.length + (L.length === 1 ? ' ομάδα' : ' ομάδες') + '. Κάθε κουτί μαζεύει ' + f + (f === 1 ? ' διάταξη' : ' διατάξεις') + ' με τα ίδια παιδιά: ' + L.length * f + ' : ' + f + ' = ' + L.length + '.' : L.length * f + ' διατάξεις: ' + Array.from({ length: k }, function (_, i) { return n - i; }).join(' · ') + ' = ' + L.length * f + '. Πάτα «Δεν μετράει» και δες ποιες μπαίνουν στο ίδιο κουτί.'); }
    draw();
  }
  var KIND = [['Χρυσό, αργυρό και χάλκινο σε 8 δρομείς.', 1, '8 · 7 · 6 = 336. Οι τρεις θέσεις είναι διαφορετικές.'], ['Τριμελής επιτροπή από 8 μαθητές.', 2, '336 : 6 = 56. Τα τρία μέλη δεν έχουν σειρά.'], ['8 μαθητές μπαίνουν όλοι σε μια γραμμή.', 0, '8! = 40.320.'], ['Τετραψήφιο PIN, με όποια ψηφία θέλω.', 3, '10 · 10 · 10 · 10 = 10.000. Το ίδιο ψηφίο ξαναμπαίνει.'], ['Διαλέγω 4 από τις 10 ασκήσεις του διαγωνίσματος.', 2, '10 · 9 · 8 · 7 : 24 = 210.'], ['Πρόεδρος, γραμματέας και ταμίας από 10 μέλη.', 1, '10 · 9 · 8 = 720.'], ['Απαντώ στην τύχη 6 ερωτήσεις Σωστό/Λάθος.', 3, '2 · 2 · 2 · 2 · 2 · 2 = 64.'], ['Με πόσες σειρές ακούω τα 5 τραγούδια ενός δίσκου;', 0, '5! = 120.'], ['Πόσες ευθείες ορίζουν 7 σημεία, ανά τρία μη συνευθειακά;', 2, '7 · 6 : 2 = 21. Η ευθεία ΑΒ είναι και ΒΑ.'], ['Μοιράζω 3 διαφορετικά βιβλία σε 5 παιδιά, το πολύ ένα στο καθένα.', 1, '5 · 4 · 3 = 60. Κάθε βιβλίο διαλέγει παιδί.']];
  function KindApp(root) {
    var N = ['μετάθεση', 'διάταξη', 'συνδυασμός', 'με επανάληψη'], O, p, ok, first, H = ['Μπαίνουν όλα στη σειρά;', 'Αν αλλάξω τη σειρά των επιλεγμένων, αλλάζει το αποτέλεσμα;', 'Αν αλλάξω τη σειρά των επιλεγμένων, αλλάζει το αποτέλεσμα;', 'Μπορεί το ίδιο στοιχείο να διαλεχτεί δεύτερη φορά;']; var goal = el('div', 'kt-goal', null, root), b = bar(root), b2 = bar(root), inf = info(root), nx = btn(b2, 'Επόμενη →', null, function () { p++; p < O.length ? show() : end(); }); N.forEach(function (t, i) { btn(b, t, null, function () { var K = KIND[O[p]]; if (i === K[1]) { if (first) ok++; first = false; say(inf, '✓ ' + t + '. ' + K[2], 'ok'); nx.disabled = false; } else { first = false; say(inf, 'Όχι «' + t + '». Σκέψου: ' + H[K[1]], 'warn'); } }); }); btn(b2, '⟲ Από την αρχή', null, start);
    function start() { O = shuffle(KIND.map(function (x, i) { return i; })); p = 0; ok = 0; show(); } function show() { first = true; goal.textContent = (p + 1) + '/' + O.length + ' · ' + KIND[O[p]][0]; goal.classList.add('no-math'); goal.setAttribute('data-i', O[p]); nx.disabled = true; say(inf, 'Τι είναι αυτό;'); } function end() { nx.disabled = true; goal.textContent = 'Τέλος.'; say(inf, 'Σωστά με την πρώτη: ' + ok + ' από ' + O.length + '.', ok >= 8 ? 'ok' : ''); }
    start();
  }
  function AnagApp(root) {
    var b = bar(root); el('span', null, 'Λέξη (ως 9 γράμματα): ', b); var i = inp(b, '', 160); i.value = 'ΜΑΜΑ'; btn(b, 'Μέτρησε', null, draw, 'tool-btn on'); i.addEventListener('keydown', function (e) { if (e.key === 'Enter') draw(); }); var g = el('div', 'sx-om no-math', null, root), inf = info(root); g.style.gridTemplateColumns = 'repeat(auto-fill, minmax(92px, 1fr))';
    function draw() { var w = gnorm(i.value).replace(/[^Α-ΩA-Z]/g, '').slice(0, 9); g.innerHTML = ''; if (w.length < 2) return say(inf, 'Γράψε μια λέξη με 2 ως 9 γράμματα.', 'warn'); var c = {}, T = fact(w.length), D = []; w.split('').forEach(function (x) { c[x] = (c[x] || 0) + 1; }); Object.keys(c).forEach(function (x) { if (c[x] > 1) { T /= fact(c[x]); D.push(x + ': ' + c[x] + ' φορές'); } }); if (T <= 120n) perms(w.split('').sort()).forEach(function (p) { el('span', 'sx-w on', p.join(''), g); }); say(inf, w.length + '! = ' + th(fact(w.length)) + '. ' + (D.length ? 'Επαναλαμβάνονται ' + D.join(', ') + ', άρα διαιρούμε με ' + Object.keys(c).filter(function (x) { return c[x] > 1; }).map(function (x) { return c[x] + '!'; }).join(' · ') + '. ' : 'Όλα τα γράμματα διαφορετικά. ') + 'Αναγραμματισμοί: ' + th(T) + '.' + (T > 120n ? ' Πάρα πολλοί για να τους γράψουμε εδώ.' : ''), 'ok'); }
    draw();
  }

  /* 3.5 Τρίγωνο του Pascal */
  function PascalApp(root) {
    var n = 9, m = 0, sel = null, b = bar(root); range(b, 'Γραμμές ως ν =', 4, 40, 9, function (v) { n = v; sel = null; draw(); }); var s0 = el('select', null, null, el('label', null, 'Χρώμα: ', b)); [[0, 'κανένα'], [2, 'περιττοί'], [3, 'όχι πολλαπλάσια του 3'], [5, 'όχι πολλαπλάσια του 5'], [-1, 'άθροισμα διαγωνίου («μπαστούνι»)']].forEach(function (x) { el('option', null, x[1], s0).value = x[0]; }); s0.addEventListener('change', function () { m = +s0.value; draw(); });
    var s = board(640, 380, root, 'Το τρίγωνο του Pascal'), inf = info(root);
    function draw() { clear(s); var h = 366 / (n + 1), w = Math.min(630 / (n + 1), h * 1.75), row = [1], num1 = n <= 14, M = []; for (var i = 0; i <= n; i++) { M.push(row); var nr = [1]; for (var q = 1; q <= i; q++) nr.push(m > 1 && !num1 ? (row[q - 1] + row[q]) % m : row[q - 1] + row[q]); nr.push(m > 1 && !num1 ? 1 % m : 1); row = nr; }
      M.forEach(function (R0, i) { R0.forEach(function (v, k) { var x = 320 + (k - i / 2) * w, y = 8 + i * h, on = m > 1 && v % m !== 0, hl = sel && (i === sel[0] && k === sel[1] ? 2 : m >= 0 && i === sel[0] - 1 && (k === sel[1] || k === sel[1] - 1) ? 1 : m < 0 && k === sel[1] - 1 && i < sel[0] && i >= k ? 1 : 0); var g = sv('g', { style: 'cursor:pointer', 'data-k': i + ',' + k }, s); sv('rect', { x: x - w / 2 + (num1 ? 1.5 : 0), y: y, width: w - (num1 ? 3 : 0), height: h - (num1 ? 3 : 0), rx: num1 ? 5 : 0, fill: hl === 2 ? COL.red : hl === 1 ? '#f2c14e' : on ? '#2f8c6a' : num1 ? '#fff' : '#eee9dd', stroke: num1 ? '#cfc7b6' : 'none' }, g); if (num1) txt(g, x, y + h / 2 + 3, String(v), { s: Math.min(15, h * .5, w * .38), w: 700, c: hl === 2 || (on && !hl) ? '#fff' : COL.ink }); g.addEventListener('click', function () { if (num1) { sel = [i, k]; draw(); } }); }); });
      if (!num1) say(inf, m > 1 ? 'Οι χρωματιστοί αριθμοί σχηματίζουν τρίγωνα μέσα σε τρίγωνα. Με τους περιττούς βγαίνει το σχήμα του Sierpiński.' : 'Διάλεξε χρώμα. Με πάνω από 14 γραμμές οι αριθμοί δεν χωρούν.'); else if (!sel) say(inf, 'Πάτα έναν αριθμό.'); else { var i = sel[0], k = sel[1], v = M[i][k]; if (m < 0) say(inf, k ? 'Κατεβαίνοντας τη διαγώνιο: ' + M.slice(k - 1, i).map(function (r) { return r[k - 1]; }).join(' + ') + ' = ' + v + '.' : 'Διάλεξε αριθμό που δεν είναι στην άκρη.'); else say(inf, 'Γραμμή ' + i + ', θέση ' + k + ': από ' + i + ' πράγματα διαλέγω ' + k + ' με ' + v + (v === 1 ? ' τρόπο' : ' τρόπους') + '.' + (k > 0 && k < i ? ' ' + M[i - 1][k - 1] + ' που περιέχουν το τελευταίο και ' + M[i - 1][k] + ' που δεν το περιέχουν.' : '')); } }
    draw();
  }
  function BinomApp(root) {
    var n = 3, W = [], c = [], b = bar(root); range(b, 'Δύναμη ν', 2, 6, 3, function (v) { n = v; reset(); }); var row = el('div', 'kt-bar no-math', null, root), b2 = bar(root); btn(b2, 'Κράτα το γινόμενο', null, add, 'tool-btn on'); btn(b2, 'Κάνε όλες τις επιλογές', null, function () { W = allS(n).map(function (x) { return x.replace(/Κ/g, 'α').replace(/Γ/g, 'β'); }); draw(); }); btn(b2, '⟲ Από την αρχή', null, reset); var t = el('div', 'al-tbl no-math', null, root), inf = info(root);
    function reset() { W = []; c = Array(n).fill('α'); draw(); } function add() { var w = c.join(''); if (W.indexOf(w) >= 0) return say(inf, 'Αυτή την επιλογή την έχεις ήδη κρατήσει.', 'warn'); W.push(w); draw(); }
    function pw(a, k) { return k === 0 ? '' : a + (k > 1 ? '<sup>' + k + '</sup>' : ''); }
    function draw() { row.innerHTML = ''; el('span', null, 'Από κάθε παρένθεση: ', row); c.forEach(function (x, i) { var z = btn(row, '', 'Άλλαξε την επιλογή', function () { c[i] = c[i] === 'α' ? 'β' : 'α'; draw(); }); z.innerHTML = '(' + (x === 'α' ? '<b style="color:#d1495b">α</b> + β' : 'α + <b style="color:#2e86ab">β</b>') + ')'; }); el('b', null, ' → ' + c.join('·'), row); var h = '<table class="spiral-map"><tr><th>όρος</th><th>ποια γινόμενα</th><th>πλήθος</th></tr>'; for (var k = 0; k <= n; k++) { var L = W.filter(function (w) { return w.split('β').length - 1 === k; }); h += '<tr><td>' + pw('α', n - k) + pw('β', k) + '</td><td>' + (L.join(', ') || '–') + '</td><td><b>' + L.length + '</b></td></tr>'; } t.innerHTML = h + '</table>'; if (W.length === Math.pow(2, n)) sayR(inf, '✓ Και τα ' + W.length + '. Άρα (α + β)<sup>' + n + '</sup> = ' + Array.from({ length: n + 1 }, function (_, k) { var q = cnk(n, k); return (q > 1 ? q : '') + pw('α', n - k) + pw('β', k); }).join(' + ') + '.', 'ok'); else say(inf, 'Κράτησες ' + W.length + ' από τα ' + Math.pow(2, n) + ' γινόμενα. Πάτα μια παρένθεση για να αλλάξεις την επιλογή της.'); }
    reset();
  }

  /* 3.6 Κωδικοί */
  function PassApp(root) {
    var L = 6, on = [1, 0, 0, 0], sp = 1e9, S = [['ψηφία (10)', 10], ['πεζά λατινικά (26)', 26], ['κεφαλαία λατινικά (26)', 26], ['σύμβολα (32)', 32]], b = bar(root); range(b, 'Μήκος', 1, 20, 6, function (v) { L = v; draw(); }); S.forEach(function (x, i) { var c = chk(b, x[0], function (v) { on[i] = v ? 1 : 0; draw(); }); c.checked = !!on[i]; }); var b1 = bar(root), s1 = el('select', null, null, el('label', null, 'Δοκιμές: ', b1)); [[1e9, '1 δισεκατομμύριο το δευτερόλεπτο'], [1000, '1.000 το δευτερόλεπτο'], [1 / 60, '1 το λεπτό']].forEach(function (x) { el('option', null, x[1], s1).value = x[0]; }); s1.addEventListener('change', function () { sp = +s1.value; draw(); }); var s = board(640, 110, root, 'Χρόνος για όλες τις δοκιμές'), inf = info(root);
    function time(t) { var U = [[31557600, 'χρόνια'], [86400, 'μέρες'], [3600, 'ώρες'], [60, 'λεπτά'], [1, 'δευτερόλεπτα']]; if (t < 1) return 'λιγότερο από 1 δευτερόλεπτο'; for (var i = 0; i < 5; i++) if (t >= 1.5 * U[i][0] || i === 4) { var v = t / U[i][0]; return (v >= 1e6 ? big(BigInt(Math.round(v))) : 'περίπου ' + th(v < 10 ? Math.round(v * 10) / 10 : Math.round(v)).replace(/\.(\d)$/, ',$1')) + ' ' + U[i][1]; } }
    function draw() { var A = S.reduce(function (a, x, i) { return a + on[i] * x[1]; }, 0); clear(s); if (!A) return say(inf, 'Διάλεξε τουλάχιστον ένα είδος χαρακτήρων.', 'warn'); var N = BigInt(A) ** BigInt(L), t = Number(N) / sp, lt = Math.log10(Math.max(t, 1)), M = 20, X = function (v) { return 20 + 600 * Math.min(v, M) / M; }; sv('rect', { x: 20, y: 40, width: 600, height: 20, rx: 6, fill: '#eee9dd' }, s); sv('rect', { x: 20, y: 40, width: Math.max(4, X(lt) - 20), height: 20, rx: 6, fill: lt < 5 ? COL.red : lt < 8.5 ? COL.gold : COL.green }, s); [[0, '1 δευτ.'], [3.56, '1 ώρα'], [4.94 + .9, '1 εβδομάδα'], [7.5, '1 χρόνος'], [10.5, '1.000 χρόνια'], [17.64, 'ηλικία του σύμπαντος']].forEach(function (z, i) { sv('line', { x1: X(z[0]), y1: 36, x2: X(z[0]), y2: 64, stroke: COL.ink }, s); txt(s, X(z[0]), i % 2 ? 84 : 28, z[1], { s: 12, a: i ? 'middle' : 'start' }); }); say(inf, A + ' χαρακτήρες, ' + L + (L === 1 ? ' θέση' : ' θέσεις') + ': ' + big(N) + ' κωδικοί. Για να δοκιμαστούν όλοι: ' + time(t) + '. Με κωδικό διαλεγμένο στην τύχη.'); }
    draw();
  }
  function TallyApp(root) {
    var D = data(root), KEY = 'sxolika-stoxastika:' + D.key, c; try { c = JSON.parse(localStorage.getItem(KEY)); } catch (e) { } if (!c || c.length !== D.o.length) c = D.o.map(function () { return 0; }); var hist = [], b = bar(root); D.o.forEach(function (x, i) { btn(b, '+ ' + x, null, function () { c[i]++; hist.push(i); save(); }); }); var b2 = bar(root); btn(b2, '↶ Αναίρεση', null, function () { var i = hist.pop(); if (i != null) { c[i]--; save(); } }); btn(b2, 'Μηδένισε', null, function () { if (c.some(Number) && !window.confirm('Να σβηστούν οι απαντήσεις;')) return; c = c.map(function () { return 0; }); hist = []; save(); }); var s = board(640, 230, root, D.a), inf = info(root); function save() { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) { } draw(); }
    function draw() { var N = c.reduce(function (a, z) { return a + z; }, 0); bars(s, D.s, c.map(function (x) { return N ? x / N : 0; }), { theo: D.p }); say(inf, N ? 'Απαντήσεις: ' + N + ' (' + c.join(', ') + '). Κόκκινη γραμμή: τι θα περιμέναμε από PIN διαλεγμένα στην τύχη.' : D.i); }
    draw();
  }

  /* =====================================================================
     ΚΕΦΑΛΑΙΟ 4 · ΠΙΘΑΝΟΤΗΤΕΣ
     ===================================================================== */
  function share(x, y) { var n = x + y - 1, s = 0; for (var k = x; k <= n; k++) s += cnk(n, k); return s / Math.pow(2, n); }
  function gcd2(a, b) { return b ? gcd2(b, a % b) : a; }
  function frac(a, b) { var g = gcd2(a, b) || 1; return (a / g) + '/' + (b / g); }

  /* 4.1 Η μοιρασιά */
  function PointsApp(root) {
    var T = 3, a = 2, b = 1, open = false, mode = 0, b1 = bar(root); range(b1, 'Νικά όποιος φτάσει στις', 2, 5, 3, function (v) { T = v; fix(); }); var ra = range(b1, 'Νίκες Α', 0, 4, 2, function (v) { a = v; fix(); }), rb = range(b1, 'Νίκες Β', 0, 4, 1, function (v) { b = v; fix(); });
    var b2 = bar(root); el('span', null, 'Από τα 64 νομίσματα δίνω στον Α ', b2); var i = inp(b2, ';', 60); btn(b2, '✔ Έλεγχος', null, check, 'tool-btn on'); i.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); }); var b3 = bar(root), t0 = btn(b3, 'Με τον τρόπο του Fermat', null, function () { mode = 0; open = true; draw(); }), t1 = btn(b3, 'Με τον τρόπο του Pascal', null, function () { mode = 1; open = true; draw(); }); btn(b3, 'Συνέχισε το παιχνίδι 1.000 φορές', null, sim); var g = el('div', 'al-tbl', null, root), inf = info(root);
    function fix() { if (a >= T) { a = T - 1; ra.value = a; ra.out.textContent = a; } if (b >= T) { b = T - 1; rb.value = b; rb.out.textContent = b; } open = false; i.value = ''; draw(); }
    function A() { return 64 * share(T - a, T - b); }
    function check() { var v = num(i.value); if (v == null) return say(inf, 'Γράψε έναν αριθμό από το 0 ως το 64.', 'warn'); var r = A(); if (Math.abs(v - r) < .51) { open = true; draw(); say(inf, '✓ ' + fmt(r) + ' στον Α και ' + fmt(64 - r) + ' στον Β.', 'ok'); } else if (a + b && Math.abs(v - 64 * a / (a + b)) < .6) say(inf, 'Μοίρασες ανάλογα με τις νίκες ως τώρα. Έτσι έκανε ο Pacioli το 1494. Κοίτα όμως τι λείπει στον καθένα για να κερδίσει.', 'warn'); else if (v === 32) say(inf, 'Μισά μισά θα ήταν δίκαιο αν τους έλειπαν οι ίδιες νίκες.', a === b ? 'ok' : 'warn'); else say(inf, 'Όχι ακόμη. Δες έναν από τους δύο τρόπους.', 'warn'); }
    function sim() { var w = 0; for (var k = 0; k < 1000; k++) { var x = a, y = b; while (x < T && y < T) Math.random() < .5 ? x++ : y++; if (x === T) w++; } say(inf, 'Στις 1.000 συνέχειες κέρδισε ο Α ' + w + ' φορές. Αυτό του δίνει περίπου ' + fmt(Math.round(64 * w / 1000)) + ' από τα 64.'); }
    function draw() { t0.classList.toggle('on', open && !mode); t1.classList.toggle('on', open && !!mode); g.innerHTML = ''; var x = T - a, y = T - b; if (!open) return say(inf, 'Στον Α ' + (x === 1 ? 'λείπει 1 νίκη' : 'λείπουν ' + x + ' νίκες') + ', στον Β ' + (y === 1 ? 'λείπει 1' : 'λείπουν ' + y) + '. Κάθε γύρος είναι κορόνα γράμματα. Πώς μοιράζεις;');
      if (!mode) { var n = x + y - 1, L = allS(n), d = el('div', 'sx-om no-math', null, g), w = 0; d.style.gridTemplateColumns = 'repeat(auto-fill, minmax(' + (n * 12 + 26) + 'px, 1fr))'; L.forEach(function (s) { var z = s.replace(/Κ/g, 'Α').replace(/Γ/g, 'Β'), ok = s.split('Κ').length - 1 >= x; if (ok) w++; el('span', 'sx-w' + (ok ? ' on' : ''), z, d); }); say(inf, 'Το πολύ σε ' + n + (n === 1 ? ' γύρο' : ' γύρους') + ' όλα θα έχουν κριθεί. Συνέχειες: ' + L.length + ', όλες με ίσες ευκαιρίες. Στις ' + w + ' (κίτρινες) κερδίζει ο Α. Μερίδιο: 64 · ' + w + ' : ' + L.length + ' = ' + fmt(64 * w / L.length) + '.', 'ok'); }
      else { var h = '<table class="spiral-map"><tr><th>νίκες Α \\ Β</th>'; for (var q = 0; q < T; q++) h += '<th>' + q + '</th>'; h += '<th>' + T + '</th></tr>'; for (var p = 0; p <= T; p++) { h += '<tr><th>' + p + '</th>'; for (q = 0; q <= T; q++) { var v = p === T && q === T ? '' : p === T ? '64' : q === T ? '0' : fmt(64 * share(T - p, T - q)); h += '<td style="' + (p === a && q === b ? 'background:#f2c14e;font-weight:700' : (p === a + 1 && q === b) || (p === a && q === b + 1) ? 'background:#fdf0c8' : '') + '">' + v + '</td>'; } h += '</tr>'; } g.innerHTML = h + '</table>'; var u = a + 1 === T ? 64 : 64 * share(T - a - 1, T - b), l = b + 1 === T ? 0 : 64 * share(T - a, T - b - 1); say(inf, 'Στον επόμενο γύρο ο Α θα έχει δικαίωμα ή σε ' + fmt(u) + ' ή σε ' + fmt(l) + ', με ίσες ευκαιρίες. Τώρα δικαιούται το μέσο τους: (' + fmt(u) + ' + ' + fmt(l) + ') : 2 = ' + fmt(A()) + '. Ο πίνακας γεμίζει έτσι από κάτω δεξιά.', 'ok'); } }
    draw();
  }

  /* 4.1, 4.5 Συμπτώσεις */
  function coinP(n, N) { var q = 1; for (var i = 0; i < n; i++) q *= Math.max(0, N - i) / N; return 1 - q; }
  function CoincApp(root) {
    var S = [[365, 'έχουν γενέθλια την ίδια μέρα'], [12, 'έχουν γενέθλια τον ίδιο μήνα'], [100, 'έχουν ίδια τα δύο τελευταία ψηφία του κινητού τους'], [1000, 'σκέφτηκαν τον ίδιο αριθμό από το 1 ως το 1.000'], [10000, 'έβγαλαν στην τύχη το ίδιο τετραψήφιο PIN']], N = 365, n = 25, k = 0, p = 10, bet = false; var b = bar(root), sel = el('select', null, null, el('label', null, 'Τουλάχιστον δύο ', b)); S.forEach(function (x, i) { el('option', null, x[1], sel).value = i; }); range(b, 'Άτομα', 2, 80, 25, function (v) { n = v; reset(); }); sel.addEventListener('change', function () { k = +sel.value; N = S[k][0]; reset(); });
    var b1 = bar(root), rg = range(b1, 'Μαντεύω (%)', 0, 100, 10, function (v) { p = v; draw(); }), bb = btn(b1, '✔ Στοιχηματίζω', null, function () { bet = true; draw(); }, 'tool-btn on'), b2 = btn(b1, 'Δοκίμασε 1.000 παρέες', null, sim), s = board(640, 240, root, 'Πιθανότητα σύμπτωσης ανάλογα με το πλήθος των ατόμων'), inf = info(root), res = null;
    function reset() { bet = false; res = null; draw(); } function sim() { var c = 0; for (var t = 0; t < 1000; t++) { var o = {}, hit = false; for (var i = 0; i < n && !hit; i++) { var x = R(1, N); if (o[x]) hit = true; o[x] = 1; } if (hit) c++; } res = c; draw(); }
    function draw() { rg.disabled = bet; bb.disabled = bet; b2.disabled = !bet; clear(s); var X = function (v) { return 50 + 570 * v / 80; }, Y = function (v) { return 205 - 185 * v; }; [0, .25, .5, .75, 1].forEach(function (v) { sv('line', { x1: 50, y1: Y(v), x2: 620, y2: Y(v), stroke: v === .5 ? '#b9c2cf' : '#ece7dc' }, s); txt(s, 42, Y(v) + 4, pct(v, 0), { a: 'end', s: 12 }); }); for (var i = 0; i <= 80; i += 10) txt(s, X(i), 224, String(i), { s: 12 }); txt(s, 335, 238, 'άτομα', { s: 12, c: '#5d6470' });
      sv('line', { x1: X(n), y1: 20, x2: X(n), y2: 205, stroke: COL.ink, 'stroke-dasharray': '4 4' }, s); sv('circle', { cx: X(n), cy: Y(p / 100), r: 8, fill: COL.gold, stroke: COL.ink }, s); txt(s, X(n) + 12, Y(p / 100) + 4, 'εσύ', { a: 'start', s: 13, w: 700, c: '#8a6524' }); if (!bet) return say(inf, 'Μάντεψε πρώτα. Μετά εμφανίζεται η καμπύλη.'); var d = ''; for (i = 1; i <= 80; i++) d += (i > 1 ? ' L' : 'M') + X(i) + ' ' + Y(coinP(i, N)); sv('path', { d: d, fill: 'none', stroke: COL.red, 'stroke-width': 3 }, s); if (res != null) sv('circle', { cx: X(n), cy: Y(res / 1000), r: 6, fill: COL.blue }, s); var q = coinP(n, N), h = 1; while (coinP(h, N) < .5) h++; say(inf, 'Με ' + n + ' άτομα η πιθανότητα είναι ' + pct(q) + '. ' + (res != null ? 'Στις 1.000 παρέες έγινε ' + res + ' φορές. ' : '') + 'Ζευγάρια: ' + n * (n - 1) / 2 + '. Το 50% ξεπερνιέται με ' + h + ' άτομα.', Math.abs(q - p / 100) < .1 ? 'ok' : 'warn'); }
    draw();
  }

  /* 4.2 Δίκαιο ή άδικο; */
  var FAIR = [['Ένα ζάρι. Ο Α κερδίζει με 1, 2, 3 και ο Β με 4, 5, 6.', 1, function (x) { return x <= 3; }], ['Ένα ζάρι. Ο Α κερδίζει με 1, 2 και ο Β με 3, 4, 5, 6.', 1, function (x) { return x <= 2; }], ['Δύο ζάρια. Ο Α κερδίζει αν το άθροισμα είναι ζυγό, ο Β αν είναι μονό.', 2, function (x, y) { return (x + y) % 2 === 0; }], ['Δύο ζάρια. Ο Α κερδίζει αν το γινόμενο είναι ζυγό, ο Β αν είναι μονό.', 2, function (x, y) { return x * y % 2 === 0; }], ['Δύο ζάρια. Ο Α κερδίζει αν η διαφορά είναι 0, 1 ή 2, ο Β αν είναι 3, 4 ή 5.', 2, function (x, y) { return Math.abs(x - y) < 3; }], ['Δύο ζάρια. Ο Α κερδίζει με διπλές, ο Β με άθροισμα 7. Αλλιώς ξαναρίχνουμε.', 2, function (x, y) { return x === y ? true : x + y === 7 ? false : null; }], ['Δύο ζάρια. Ο Α κερδίζει αν έρθει τουλάχιστον ένα 6, ο Β αν δεν έρθει κανένα.', 2, function (x, y) { return x === 6 || y === 6; }]];
  function fairCount(q) { var F = FAIR[q], a = 0, b = 0, i, j; if (F[1] === 1) for (i = 1; i <= 6; i++) F[2](i) ? a++ : b++; else for (i = 1; i <= 6; i++) for (j = 1; j <= 6; j++) { var r = F[2](i, j); if (r === true) a++; else if (r === false) b++; } return [a, b]; }
  function FairApp(root) {
    var q = 0, w = [0, 0], last = null, open = false, voted = false, b = bar(root), sel = el('select', null, null, el('label', null, 'Παιχνίδι: ', b)); FAIR.forEach(function (x, i) { el('option', null, String(i + 1), sel).value = i; }); sel.addEventListener('change', function () { q = +sel.value; start(); }); var goal = el('div', 'kt-goal', null, root), b1 = bar(root); btn(b1, 'Δίκαιο', null, function () { vote(true); }, 'tool-btn on'); btn(b1, 'Άδικο', null, function () { vote(false); }, 'tool-btn on'); btn(b1, 'Παίξε 1', null, function () { play(1); }); btn(b1, 'Παίξε 100', null, function () { play(100); }); btn(b1, 'Δείξε όλα τα αποτελέσματα', null, function () { open = true; draw(); });
    var s = board(640, 250, root, 'Αποτελέσματα του παιχνιδιού'), b2 = bar(root); el('span', null, 'Κάν’ το δίκαιο: ο Α παίρνει 1 πόντο σε κάθε νίκη. Ο Β πόσους; ', b2); var i = inp(b2, 'π.χ. 2 ή 1/2', 100); btn(b2, '✔ Έλεγχος', null, pts); var inf = info(root);
    function start() { w = [0, 0]; last = null; open = false; voted = false; i.value = ''; draw(); say(inf, 'Διάβασε τους κανόνες και ψήφισε: δίκαιο ή άδικο;'); }
    function vote(v) { voted = true; open = true; var c = fairCount(q), t = c[0] === c[1]; draw(); say(inf, (v === t ? '✓ ' : 'Όχι. ') + 'Ο Α έχει ' + c[0] + ' αποτελέσματα και ο Β ' + c[1] + '. ' + (t ? 'Ίσες ευκαιρίες.' : 'Ευνοεί τον ' + (c[0] > c[1] ? 'Α' : 'Β') + '.'), v === t ? 'ok' : 'warn'); }
    function play(n) { for (var k = 0; k < n; k++) { var r = null; while (r === null) { last = [R(1, 6), R(1, 6)]; r = FAIR[q][2](last[0], last[1]); } w[r ? 0 : 1]++; } draw(); say(inf, 'Νίκες Α: ' + w[0] + ', νίκες Β: ' + w[1] + (w[0] + w[1] < 50 ? '. Λίγες παρτίδες ακόμη για συμπέρασμα.' : '.')); }
    function pts() { var t = i.value.trim().replace(',', '.'), m = /^(\d+)\s*\/\s*(\d+)$/.exec(t), v = m ? m[1] / m[2] : num(t), c = fairCount(q); if (v == null) return say(inf, 'Γράψε αριθμό ή κλάσμα.', 'warn'); var A = c[0], B = c[1] * v; Math.abs(A - B) < .02 * A ? say(inf, '✓ Στα ' + (c[0] + c[1]) + ' αποτελέσματα ο Α μαζεύει ' + c[0] + ' πόντους και ο Β ' + c[1] + ' φορές από ' + i.value + ', πάλι ' + c[0] + '.', 'ok') : say(inf, 'Ακόμη ευνοείται ο ' + (A > B ? 'Α' : 'Β') + '. Στα ίδια αποτελέσματα, πόσους πόντους μαζεύει ο καθένας;', 'warn'); }
    function draw() { goal.textContent = FAIR[q][0]; clear(s); if (last) { die(s, 30, 30, 54, last[0], '#fbdfe2'); if (FAIR[q][1] === 2) die(s, 94, 30, 54, last[1], '#dfeef6'); } var N = w[0] + w[1]; ['Α', 'Β'].forEach(function (t, k) { txt(s, 30, 130 + k * 46, t, { s: 18, w: 700, a: 'start' }); sv('rect', { x: 54, y: 112 + k * 46, width: 220, height: 26, rx: 6, fill: '#eee9dd' }, s); sv('rect', { x: 54, y: 112 + k * 46, width: N ? 220 * w[k] / N : 0, height: 26, rx: 6, fill: [COL.red, COL.blue][k] }, s); txt(s, 164, 130 + k * 46, N ? w[k] + ' (' + pct(w[k] / N) + ')' : '–', { s: 14, w: 700 }); });
      if (!open) { txt(s, 460, 128, 'Ψήφισε για να ανοίξει', { c: '#5d6470', s: 15 }); return; } var C2 = function (r) { return r === true ? '#f4b8bf' : r === false ? '#a9d2e4' : '#fff'; }; if (FAIR[q][1] === 1) for (var x = 1; x <= 6; x++) { sv('rect', { x: 320 + (x - 1) * 50, y: 95, width: 46, height: 46, rx: 7, fill: C2(FAIR[q][2](x)), stroke: '#c9ced6' }, s); txt(s, 343 + (x - 1) * 50, 125, String(x), { s: 18, w: 700 }); } else for (x = 1; x <= 6; x++) { txt(s, 352 + x * 38, 16, String(x), { s: 13, w: 700, c: COL.blue }); txt(s, 356, 10 + x * 36, String(x), { s: 13, w: 700, c: COL.red }); for (var y = 1; y <= 6; y++) sv('rect', { x: 334 + y * 38, y: x * 36 - 12, width: 35, height: 33, rx: 5, fill: C2(FAIR[q][2](x, y)), stroke: '#c9ced6' }, s); } }
    start();
  }

  /* 4.3 Γραμμή από το 0 ως το 1 */
  var LINE = [['άρτιος σε ένα ζάρι', .5, '3 από τις 6 έδρες.'], ['άθροισμα 7 με δύο ζάρια', 1 / 6, '6 από τα 36.'], ['καμία κορόνα σε 3 νομίσματα', 1 / 8, '1 από τις 8 σειρές.'], ['σύμφωνο στη λέξη ΜΑΘΗΜΑ', .5, 'Μ, Θ, Μ: 3 από τα 6 γράμματα.'], ['τυχαίος μήνας με 31 μέρες', 7 / 12, '7 από τους 12 μήνες.'], ['τουλάχιστον μία κορόνα σε 2 νομίσματα', .75, '3 από τις 4 σειρές.'], ['διψήφιος που δεν τελειώνει σε 0', .9, '81 από τους 90.'], ['τράπουλα 52 φύλλων: φιγούρα (Β, Ν, Ρ)', 12 / 52, '12 από τα 52.']];
  function LineApp(root) {
    var O, p, sc, tot, b = bar(root), goal = el('div', 'kt-goal', null, root), s = board(640, 120, root, 'Αριθμογραμμή από το 0 ως το 1'), l = el('label', null, null, b), v = el('span', null, '', l), r = el('input', null, null, l), done = false; r.type = 'range'; r.min = 0; r.max = 100; r.value = 50; r.style.width = '260px'; r.setAttribute('aria-label', 'Η εκτίμησή σου'); var bc = btn(b, '✔ Εδώ', null, check, 'tool-btn on'), bn = btn(b, 'Επόμενο →', null, function () { p++; p < O.length ? show() : end(); }), inf = info(root); r.addEventListener('input', function () { if (!done) draw(); });
    function start() { O = shuffle(LINE.map(function (x, i) { return i; })); p = sc = tot = 0; show(); } function show() { done = false; r.value = 50; r.disabled = false; bc.disabled = false; bn.disabled = true; goal.textContent = LINE[O[p]][0]; goal.setAttribute('data-i', O[p]); draw(); say(inf, 'Βάλε την πιθανότητα στη θέση της, με το μάτι.'); }
    function draw() { v.textContent = fmt(r.value / 100) + ' '; clear(s); var X = function (z) { return 40 + 560 * z; }; sv('line', { x1: 40, y1: 60, x2: 600, y2: 60, stroke: COL.ink, 'stroke-width': 2.5 }, s); for (var i = 0; i <= 10; i++) { sv('line', { x1: X(i / 10), y1: 54, x2: X(i / 10), y2: 66, stroke: COL.ink }, s); if (i % 5 === 0) txt(s, X(i / 10), 86, fmt(i / 10), { s: 14, w: 700 }); } txt(s, 40, 106, 'αδύνατο', { s: 12, c: '#5d6470' }); txt(s, 600, 106, 'βέβαιο', { s: 12, c: '#5d6470' }); sv('circle', { cx: X(r.value / 100), cy: 60, r: 10, fill: COL.gold, stroke: COL.ink }, s); if (done) { var q = LINE[O[p]][1]; sv('circle', { cx: X(q), cy: 60, r: 7, fill: COL.red }, s); txt(s, X(q), 36, fmt(Math.round(q * 1000) / 1000), { s: 14, w: 700, c: COL.red }); } }
    function check() { done = true; var d = Math.abs(r.value / 100 - LINE[O[p]][1]); tot++; if (d <= .08) sc++; r.disabled = true; bc.disabled = true; bn.disabled = false; draw(); say(inf, (d <= .03 ? '✓ Σχεδόν ακριβώς. ' : d <= .08 ? '✓ Κοντά. ' : 'Μακριά. ') + LINE[O[p]][2], d <= .08 ? 'ok' : 'warn'); } function end() { bn.disabled = true; goal.textContent = 'Κοντά σε ' + sc + ' από τα ' + tot + '.'; var z = btn(bar(root), '⟲ Ξανά', null, function () { z.parentNode.remove(); start(); }); }
    start();
  }

  /* 4.3 Το νόμισμα στο πλακάκι (Buffon, franc-carreau) */
  function TileApp(root) {
    var d = 40, H = [], c = 0, N = 0, b = bar(root); range(b, 'Διάμετρος (% της πλευράς)', 5, 95, 40, function (v) { d = v; reset(); }); [1, 50, 1000].forEach(function (n) { btn(b, 'Ρίξε ' + th(n), null, function () { go(n); }, n === 1 ? 'tool-btn on' : 'tool-btn'); }); var ck = false; chk(b, 'δείξε πού πρέπει να πέσει το κέντρο', function (v) { ck = v; draw(); }); var s = board(640, 330, root, 'Νομίσματα πάνω σε πλακάκια'), inf = info(root);
    function reset() { H = []; c = N = 0; draw(); } function go(n) { for (var i = 0; i < n; i++) { var x = Math.random(), y = Math.random(), r = d / 200, ok = x > r && x < 1 - r && y > r && y < 1 - r; if (ok) c++; N++; H.push([R(0, 5), R(0, 2), x, y, ok]); } H = H.slice(-60); draw(); }
    function draw() { clear(s); var u = 104, x0 = 8, y0 = 8, r = d / 200 * u, i, j; for (i = 0; i < 6; i++) for (j = 0; j < 3; j++) { sv('rect', { x: x0 + i * u, y: y0 + j * u, width: u, height: u, fill: (i + j) % 2 ? '#fbf7ee' : '#f1eadb', stroke: '#8a6d3b', 'stroke-width': 1.5 }, s); if (ck) sv('rect', { x: x0 + i * u + r, y: y0 + j * u + r, width: u - 2 * r, height: u - 2 * r, fill: COL.green, 'fill-opacity': .22 }, s); } H.forEach(function (h) { sv('circle', { cx: x0 + (h[0] + h[2]) * u, cy: y0 + (h[1] + h[3]) * u, r: r, fill: h[4] ? COL.green : COL.red, 'fill-opacity': .45, stroke: COL.ink, 'stroke-width': .8 }, s); }); say(inf, N ? 'Ρίψεις: ' + th(N) + '. Χωρίς να ακουμπά γραμμή: ' + th(c) + ' (' + pct(c / N) + ').' + (N >= 1000 ? ' Εμβαδόν πράσινου προς πλακάκι: (1 − ' + fmt(d / 100) + ')² = ' + fmt(Math.pow(1 - d / 100, 2)) + '.' : '') : 'Κερδίζεις αν το νόμισμα δεν ακουμπήσει καμία γραμμή. Με ποια διάμετρο το παιχνίδι είναι δίκαιο;'); }
    draw();
  }

  /* 4.3 Τουλάχιστον ένα */
  function LeastApp(root) {
    var P = [['ένα 6 με ένα ζάρι', 1 / 6], ['εξάρες με δύο ζάρια', 1 / 36], ['κορόνα', .5], ['κάτι με πιθανότητα 1%', .01]], k = 0, n = 4, b = bar(root), sel = el('select', null, null, el('label', null, 'Τουλάχιστον μία φορά ', b)); P.forEach(function (x, i) { el('option', null, x[0], sel).value = i; }); var rn = range(b, 'σε προσπάθειες', 1, 100, 4, function (v) { n = v; draw(); }); sel.addEventListener('change', function () { k = +sel.value; draw(); }); var s = board(640, 230, root, 'Πιθανότητα για τουλάχιστον μία επιτυχία'), inf = info(root);
    function draw() { clear(s); var p = P[k][1], M = Math.max(12, Math.min(100, Math.ceil(3 / p))), X = function (v) { return 50 + 570 * Math.min(v, M) / M; }, Y = function (v) { return 195 - 175 * v; }, i; [0, .25, .5, .75, 1].forEach(function (v) { sv('line', { x1: 50, y1: Y(v), x2: 620, y2: Y(v), stroke: v === .5 ? '#9aa0a8' : '#ece7dc' }, s); txt(s, 42, Y(v) + 4, pct(v, 0), { a: 'end', s: 12 }); }); var st = M > 60 ? 20 : M > 25 ? 10 : 2; for (i = 0; i <= M; i += st) txt(s, X(i), 214, String(i), { s: 12 }); for (i = 1; i <= M; i++) sv('circle', { cx: X(i), cy: Y(1 - Math.pow(1 - p, i)), r: M > 40 ? 2.6 : 4, fill: COL.blue }, s); sv('line', { x1: X(0), y1: Y(0), x2: X(Math.min(M, 1 / p)), y2: Y(Math.min(1, M * p)), stroke: COL.gold, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, s); var q = 1 - Math.pow(1 - p, n); if (n <= M) sv('circle', { cx: X(n), cy: Y(q), r: 8, fill: COL.red, stroke: '#fff', 'stroke-width': 2 }, s); var h = Math.ceil(Math.log(.5) / Math.log(1 - p) - 1e-9); say(inf, 'Σε ' + n + (n === 1 ? ' προσπάθεια' : ' προσπάθειες') + ': 1 − ' + fmt(Math.round((1 - p) * 1e4) / 1e4) + (n > 1 ? '^' + n : '') + ' = ' + pct(q, 2) + '. Το μισό πιάνεται με ' + h + '. Κίτρινη γραμμή: το λάθος «προσθέτω τις πιθανότητες».'); }
    draw();
  }

  /* 4.4 Τετράγωνο των πιθανοτήτων */
  function CondApp(root) {
    var a = 40, u = 70, v = 30, f = 0, b = bar(root); range(b, 'P(Α) %', 5, 95, 40, function (x) { a = x; draw(); }); range(b, 'P(Β | Α) %', 0, 100, 70, function (x) { u = x; draw(); }); var rv = range(b, 'P(Β | Α′) %', 0, 100, 30, function (x) { v = x; draw(); }); var b1 = bar(root), T = [['όλο το Ω', 0], ['ξέρω ότι έγινε το Α', 1], ['ξέρω ότι έγινε το Β', 2]].map(function (t) { return btn(b1, t[0], null, function () { f = t[1]; draw(); }); }); btn(b1, 'Κάν’ τα ανεξάρτητα', null, function () { v = u; rv.value = v; rv.out.textContent = v; draw(); }); var s = board(640, 330, root, 'Τετράγωνο εμβαδού 1 χωρισμένο σε τέσσερα μέρη'), inf = info(root);
    function draw() { T.forEach(function (t, i) { t.classList.toggle('on', i === f); }); clear(s); var L = 300, x0 = 40, y0 = 14, w = L * a / 100, P = [[x0, y0, w, L * u / 100, COL.violet, 'Α ∩ Β', f < 3, a * u / 1e4, true, true], [x0, y0 + L * u / 100, w, L * (1 - u / 100), COL.red, 'Α ∩ Β′', f !== 2, a * (100 - u) / 1e4, true, false], [x0 + w, y0, L - w, L * v / 100, COL.blue, 'Α′ ∩ Β', f !== 1, (100 - a) * v / 1e4, false, true], [x0 + w, y0 + L * v / 100, L - w, L * (1 - v / 100), '#b9c2cf', 'Α′ ∩ Β′', f === 0, (100 - a) * (100 - v) / 1e4, false, false]];
      P.forEach(function (q, i) { sv('rect', { x: q[0], y: q[1], width: Math.max(0, q[2]), height: Math.max(0, q[3]), fill: q[4], 'fill-opacity': q[6] ? .55 : .07, stroke: COL.ink, 'stroke-width': 1 }, s); sv('rect', { x: 372, y: 30 + i * 44, width: 22, height: 22, rx: 5, fill: q[4], 'fill-opacity': q[6] ? .55 : .1, stroke: COL.ink }, s); txt(s, 404, 47 + i * 44, q[5] + ':  ' + fmt(Math.round(q[7] * 1e4) / 1e4), { a: 'start', s: 16, w: q[6] ? 700 : 400, c: q[6] ? COL.ink : '#9aa0a8' }); }); txt(s, x0 + w / 2, y0 + L + 14, 'Α', { s: 14, w: 700 }); txt(s, x0 + w + (L - w) / 2, y0 + L + 14, 'Α′', { s: 14, w: 700 });
      var pb = (a * u + (100 - a) * v) / 1e4, ab = a * u / 1e4; txt(s, 372, 230, 'P(Β) = ' + fmt(pb), { a: 'start', s: 16, w: 700 }); txt(s, 372, 256, 'P(Β | Α) = ' + fmt(u / 100), { a: 'start', s: 16, w: 700 }); txt(s, 372, 282, 'P(Α | Β) = ' + (pb ? fmt(ab / pb) : 'δεν ορίζεται'), { a: 'start', s: 16, w: 700 });
      say(inf, f === 0 ? (Math.abs(u - v) < .5 ? 'Ανεξάρτητα: η P(Β) είναι ίδια είτε έγινε το Α είτε όχι. Η οριζόντια γραμμή είναι μία.' : 'Εξαρτημένα: το Α ' + (u > v ? 'ανεβάζει' : 'κατεβάζει') + ' την πιθανότητα του Β από ' + pct(pb) + ' σε ' + pct(u / 100) + '.') : f === 1 ? 'Το Α έγινε, άρα ο κόσμος στένεψε στην αριστερή στήλη. Μέσα της το Β πιάνει ' + pct(u / 100) + '.' : 'Το Β έγινε, άρα μένουν μόνο το μωβ και το μπλε. Το μωβ είναι ' + (pb ? pct(ab / pb) : '–') + ' αυτού του νέου κόσμου.', Math.abs(u - v) < .5 && !f ? 'ok' : ''); }
    draw();
  }

  /* 4.4 Κάλπη και δέντρο */
  function UrnTreeApp(root) {
    var r = 3, k = 2, rep = false, c = [0, 0, 0, 0], N = 0, b = bar(root); range(b, 'Κόκκινες', 1, 9, 3, function (v) { r = v; reset(); }); range(b, 'Μπλε', 1, 9, 2, function (v) { k = v; reset(); }); chk(b, 'με επανατοποθέτηση', function (v) { rep = v; reset(); }); btn(b, 'Τράβα δύο, 1.000 φορές', null, function () { for (var i = 0; i < 1000; i++) { var a = Math.random() < r / (r + k), n = r + k - (rep ? 0 : 1), q = Math.random() < (r - (a && !rep ? 1 : 0)) / n; c[(a ? 0 : 2) + (q ? 0 : 1)]++; N++; } draw(); }); var s = board(640, 280, root, 'Δέντρο πιθανοτήτων για δύο τραβήγματα'), inf = info(root);
    function reset() { c = [0, 0, 0, 0]; N = 0; draw(); }
    function draw() { clear(s); var n = r + k, m = rep ? n : n - 1, S = [[r, rep ? r : r - 1, rep ? k : k], [k, r, rep ? k : k - 1]], y = [80, 200], z = [45, 110, 165, 230], CC = [COL.red, COL.blue], NM = ['Κ', 'Μ']; function edge(x1, y1, x2, y2, t, col) { sv('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: col, 'stroke-width': 2.5 }, s); txt(s, (x1 + x2) / 2 - 4, (y1 + y2) / 2 - 8, t, { s: 15, w: 700 }); } function ball(x, y0, i) { sv('circle', { cx: x, cy: y0, r: 15, fill: CC[i], stroke: COL.ink }, s); txt(s, x, y0 + 5, NM[i], { s: 14, w: 700, c: '#fff' }); } for (var i = 0; i < 2; i++) { edge(24, 140, 170, y[i], S[i][0] + '/' + n, CC[i]); for (var j = 0; j < 2; j++) { var q = i * 2 + j; if (m > 0) edge(185, y[i], 330, z[q], S[i][1 + j] + '/' + m, CC[j]); ball(345, z[q], j); var p = S[i][0] * S[i][1 + j]; txt(s, 372, z[q] + 5, NM[i] + NM[j] + ':  ' + S[i][0] + '·' + S[i][1 + j] + ' / ' + n + '·' + m + ' = ' + pct(p / (n * m)) + (N ? '   (πείραμα ' + pct(c[q] / N) + ')' : ''), { a: 'start', s: 14 }); } ball(178, y[i], i); } sv('circle', { cx: 24, cy: 140, r: 6, fill: COL.ink }, s); var same = (r * (rep ? r : r - 1) + k * (rep ? k : k - 1)) / (n * m), p2 = (r * (rep ? r : r - 1) + k * r) / (n * m); say(inf, 'Ίδιο χρώμα: ' + pct(same) + '. Δεύτερη κόκκινη, χωρίς να ξέρω την πρώτη: ' + pct(p2) + ', όσο και η πρώτη (' + pct(r / n) + ')! ' + (rep ? 'Με επανατοποθέτηση τα δύο τραβήγματα είναι ανεξάρτητα.' : 'Χωρίς επανατοποθέτηση η δεύτερη εξαρτάται από την πρώτη.')); }
    draw();
  }

  /* 4.5 Διαλέγω ν από δύο είδη */
  function hyp(N, K, n, k) { return cnk(K, k) * cnk(N - K, n - k) / cnk(N, n); }
  function HyperApp(root) {
    var S = [['Επιτροπή 3 ατόμων από 7 κορίτσια και 5 αγόρια', 12, 7, 3, 'κορίτσια'], ['Κλήρωση 6 από 49: πόσους πετυχαίνει η εξάδα μου;', 49, 6, 6, 'σωστοί'], ['Πέντε φύλλα από τράπουλα: πόσοι άσοι;', 52, 4, 5, 'άσοι'], ['Έλεγχος 10 από 100 λάμπες, με 5 χαλασμένες', 100, 5, 10, 'χαλασμένες']], q = 0, C = null, M = 0, b = bar(root), sel = el('select', null, null, el('label', null, 'Κατάσταση: ', b)); S.forEach(function (x, i) { el('option', null, x[0], sel).value = i; }); sel.addEventListener('change', function () { q = +sel.value; C = null; M = 0; draw(); }); btn(b, 'Δοκίμασε 5.000 φορές', null, function () { var Z = S[q]; C = C || []; for (var t = 0; t < 5000; t++) { var k = 0, r = Z[2], n = Z[1]; for (var i = 0; i < Z[3]; i++) { if (Math.random() < r / n) { k++; r--; } n--; } C[k] = (C[k] || 0) + 1; M++; } draw(); }); var s = board(640, 230, root, 'Πιθανότητα για κάθε πλήθος'), t = el('div', 'al-tbl', null, root), inf = info(root);
    function draw() { var Z = S[q], K = Math.min(Z[2], Z[3]), L = [], P = [], h = '<table class="spiral-map"><tr><th>' + Z[4] + '</th><th>τρόποι</th><th>πιθανότητα</th></tr>'; for (var k = 0; k <= K; k++) { var p = hyp(Z[1], Z[2], Z[3], k); L.push(String(k)); P.push(p); h += '<tr><td>' + k + '</td><td>C(' + Z[2] + ', ' + k + ') · C(' + (Z[1] - Z[2]) + ', ' + (Z[3] - k) + ') = ' + th(Math.round(cnk(Z[2], k) * cnk(Z[1] - Z[2], Z[3] - k))) + '</td><td>' + (p < .0005 ? '1 στις ' + th(Math.round(1 / p)) : pct(p, 2)) + '</td></tr>'; } bars(s, L, M ? L.map(function (x, i) { return (C[i] || 0) / M; }) : P, { theo: M ? P : null }); t.innerHTML = Z[1] === 100 ? '' : h + '</table>'; say(inf, 'Όλοι οι τρόποι: C(' + Z[1] + ', ' + Z[3] + ')' + (Z[1] === 100 ? '' : ' = ' + th(Math.round(cnk(Z[1], Z[3])))) + '. ' + (M ? 'Μπάρες: ' + th(M) + ' δοκιμές. Κόκκινη γραμμή: θεωρία.' : 'Μπάρες: η θεωρία.') + (Z[1] === 100 ? ' Ο έλεγχος δεν βρίσκει καμία χαλασμένη στο ' + pct(P[0]) + ' των περιπτώσεων.' : '')); }
    draw();
  }

  /* 4.6 Ετυμηγορία για ένα παιχνίδι */
  function VerdictApp(root) {
    var b = bar(root); el('span', null, 'Παρτίδες ', b); var n = inp(b, '', 60); n.value = '40'; el('span', null, ' νίκες του Α ', b); var a = inp(b, '', 60); a.value = '27'; el('span', null, ' αν ήταν δίκαιο, P(Α) = ', b); var p = inp(b, '', 70); p.value = '1/2'; btn(b, '✔ Σύγκρινε με 5.000 δίκαιες τάξεις', null, go, 'tool-btn on'); var s = board(640, 230, root, 'Νίκες του Α σε 5.000 δίκαια παιχνίδια'), inf = info(root);
    function go() { var N = num(n.value), A = num(a.value), m = /^(\d+)\s*\/\s*(\d+)$/.exec(p.value.trim()), q = m ? m[1] / m[2] : num(p.value); if (!(N >= 5 && N <= 400) || !(A >= 0 && A <= N) || N % 1 || A % 1 || !(q > 0 && q < 1)) return say(inf, 'Θέλω από 5 ως 400 παρτίδες, νίκες ως το πλήθος τους και πιθανότητα ανάμεσα στο 0 και στο 1, π.χ. 1/2.', 'warn'); var H = [], T = 5000, far = 0, d = Math.abs(A - N * q), i; for (i = 0; i <= N; i++) H.push(0); for (var t = 0; t < T; t++) { var c = 0; for (i = 0; i < N; i++) if (Math.random() < q) c++; H[c]++; if (Math.abs(c - N * q) >= d - 1e-9) far++; }
      var sd = Math.sqrt(N * q * (1 - q)), lo = Math.max(0, Math.floor(Math.min(N * q - 3.6 * sd, A - 1))), hi = Math.min(N, Math.ceil(Math.max(N * q + 3.6 * sd, A + 1))), W = Math.max(1, Math.ceil((hi - lo + 1) / 32)), L = [], V = [], K = []; for (i = lo; i <= hi; i += W) { var z = 0, h = false; for (var j = i; j < i + W && j <= N; j++) { z += H[j]; if (j === A) h = true; } L.push((L.length % 4 === 0) || h ? String(i) : ''); V.push(z / T); K.push(h ? COL.red : COL.blue); } bars(s, L, V, { col: K }); var f = far / T; say(inf, 'Δίκαιο παιχνίδι δίνει γύρω στις ' + fmt(Math.round(N * q * 10) / 10) + ' νίκες. Τόσο μακριά ή ακόμη πιο μακριά από αυτό βρέθηκε το ' + pct(f) + ' των δίκαιων τάξεων. ' + (f < .01 ? 'Πολύ δύσκολα το εξηγεί η τύχη.' : f < .05 ? 'Ύποπτο. Παίξτε κι άλλες παρτίδες.' : 'Η τύχη το εξηγεί άνετα. Αυτό δεν αποδεικνύει ότι είναι δίκαιο.'), f < .05 ? 'warn' : 'ok'); }
    go();
  }
  /* 4.6 Δίκαιο από άδικο (von Neumann) */
  function NeuApp(root) {
    var p = 20, L = [], out = '', b = bar(root); range(b, 'Πιθανότητα «στενής» πλευράς (%)', 5, 95, 20, function (v) { p = v; L = []; out = ''; c = [0, 0]; tot = 0; draw(); }); var c = [0, 0], tot = 0; [1, 1000].forEach(function (n) { btn(b, 'Ρίξε ' + th(n) + (n === 1 ? ' ζευγάρι' : ' ζευγάρια'), null, function () { for (var i = 0; i < n; i++) { var x = Math.random() < p / 100 ? 'Σ' : 'Φ', y = Math.random() < p / 100 ? 'Σ' : 'Φ'; tot++; if (n === 1) L.push(x + y); if (x !== y) c[x === 'Σ' ? 0 : 1]++; } L = L.slice(-14); draw(); }, n === 1 ? 'tool-btn on' : 'tool-btn'); }); var g = el('div', 'kt-bar no-math', null, root), s = board(640, 200, root, 'Κορόνες και γράμματα από στραβό αστράγαλο'), inf = info(root);
    function draw() { g.innerHTML = ''; L.forEach(function (w) { el('span', 'sx-w' + (w === 'ΣΦ' || w === 'ΦΣ' ? ' on' : ''), w + (w === 'ΣΦ' ? ' → Κ' : w === 'ΦΣ' ? ' → Γ' : ' ✗'), g); }); var N = c[0] + c[1]; bars(s, ['ΣΦ → Κ', 'ΦΣ → Γ'], N ? [c[0] / N, c[1] / N] : [0, 0], { theo: [.5, .5], h: 200 }); say(inf, tot ? 'Ζευγάρια: ' + th(tot) + '. Κράτησα ' + th(N) + ' (' + pct(N / tot) + '), πέταξα τα ίδια. Κ: ' + th(c[0]) + ', Γ: ' + th(c[1]) + '.' : 'Ρίξε δύο φορές. ΣΦ μετράει κορόνα, ΦΣ γράμματα. ΣΣ και ΦΦ δεν μετράνε.', N >= 100 ? 'ok' : ''); }
    draw();
  }

  /* =====================================================================
     ΚΕΦΑΛΑΙΟ 5 · ΣΧΕΤΙΚΗ ΣΥΧΝΟΤΗΤΑ
     ===================================================================== */
  function binom1(n, p) { var c = 0; for (var i = 0; i < n; i++) if (Math.random() < p) c++; return c; }

  /* 5.1 Χρωστάει το νόμισμα; */
  function DebtApp(root) {
    var k = 5, H = 0, T = 0, tot = 0, last = '', b = bar(root); range(b, 'Μετά από', 1, 9, 5, function (v) { k = v; reset(); }); el('span', null, ' κορόνες στη σειρά, τι έρχεται; ', b); [1000, 100000].forEach(function (n) { btn(b, 'Ρίξε ' + th(n), null, function () { go(n); }, n === 1000 ? 'tool-btn on' : 'tool-btn'); }); btn(b, '⟲ Μηδένισε', null, reset);
    var g = el('div', 'sx-strip no-math', null, root), s = board(640, 220, root, 'Τι έρχεται μετά από σειρά κορόνων'), inf = info(root), run = 0;
    function reset() { H = T = tot = 0; last = ''; run = 0; draw(); } function go(n) { var o = ''; for (var i = 0; i < n; i++) { var c = Math.random() < .5; if (run >= k) c ? H++ : T++; if (n - i <= 200) o += c ? 'Κ' : 'Γ'; run = c ? run + 1 : 0; } tot += n; last = o; draw(); }
    function draw() { g.innerHTML = ''; var r = 0; last.split('').forEach(function (c) { el('span', c === 'Κ' ? 'k' : 'g', c, g).className = (c === 'Κ' ? 'k' : 'g') + (r >= k ? ' n' : ''); r = c === 'Κ' ? r + 1 : 0; }); var N = H + T; bars(s, ['ήρθε πάλι Κ', 'ήρθε Γ'], N ? [H / N, T / N] : [0, 0], { theo: [.5, .5], h: 220 }); say(inf, tot ? 'Σε ' + th(tot) + ' ρίψεις βρέθηκα ' + th(N) + ' φορές μετά από ' + k + (k === 1 ? ' κορόνα' : ' κορόνες') + '. Ήρθε πάλι κορόνα ' + th(H) + ', γράμματα ' + th(T) + '.' + (N < 200 ? ' Λίγες περιπτώσεις, ρίξε κι άλλο.' : ' Κανένα χρέος.') : 'Στοιχημάτισε πρώτα: Κ ή Γ; Με κίτρινο πλαίσιο θα δεις τις ρίψεις που ακολουθούν μια τέτοια σειρά.', N >= 200 ? 'ok' : ''); }
    draw();
  }

  /* 5.1, 5.3, 5.5 Συχνότητα και διαφορά */
  function LlnApp(root) {
    var P = [['κορόνα σε νόμισμα', .5], ['στενή πλευρά σε αστράγαλο', .2], ['6 σε ζάρι', 1 / 6]], q = 0, L = [], mode = 0, M = +(root.getAttribute('data-n') || 10000), b = bar(root), sel = el('select', null, null, el('label', null, 'Μετρώ: ', b)); P.forEach(function (x, i) { el('option', null, x[0], sel).value = i; }); sel.addEventListener('change', function () { q = +sel.value; L = []; draw(); }); btn(b, '+ 1 σειρά ρίψεων', null, function () { add(1); }, 'tool-btn on'); btn(b, '+ 10 σειρές', null, function () { add(10); }); btn(b, '⟲ Μηδένισε', null, function () { L = []; draw(); }); var b1 = bar(root), t0 = btn(b1, 'Σχετική συχνότητα', null, function () { mode = 0; draw(); }), t1 = btn(b1, 'Πόσες παραπάνω ή παρακάτω', null, function () { mode = 1; draw(); }); var s = board(640, 280, root, 'Εξέλιξη καθώς μεγαλώνει το πλήθος των ρίψεων'), inf = info(root);
    var X = []; for (var z = 0; z <= 120; z++) { var n0 = Math.round(Math.pow(M, z / 120)); if (!X.length || n0 > X[X.length - 1]) X.push(n0); }
    function add(m) { for (var j = 0; j < m; j++) { var c = 0, i = 0, A = []; X.forEach(function (n) { while (i < n) { if (Math.random() < P[q][1]) c++; i++; } A.push(c); }); L.push(A); } L = L.slice(-20); draw(); }
    function draw() { t0.classList.toggle('on', !mode); t1.classList.toggle('on', !!mode); clear(s); var p = P[q][1], lx = function (n) { return 56 + 570 * Math.log(n) / Math.log(M); }, mx = 1; if (mode) { L.forEach(function (A) { A.forEach(function (c, i) { mx = Math.max(mx, Math.abs(c - p * X[i])); }); }); mx *= 1.1; } var Y = mode ? function (v) { return 125 - 105 * v / mx; } : function (v) { return 230 - 210 * v; };
      (mode ? [-1, -.5, 0, .5, 1] : [0, .25, .5, .75, 1]).forEach(function (v) { var w = mode ? v * mx / 1.1 : v; sv('line', { x1: 56, y1: Y(w), x2: 626, y2: Y(w), stroke: '#ece7dc' }, s); txt(s, 50, Y(w) + 4, mode ? (v > 0 ? '+' : '') + fmt(Math.round(w)) : pct(v, 0), { a: 'end', s: 12 }); }); for (var n = 1; n <= M; n *= 10) txt(s, n === M ? 636 : lx(n), 252, th(n), { s: 12, a: n === M ? 'end' : 'middle' }); txt(s, 340, 272, 'ρίψεις (κάθε βήμα επί 10)', { s: 12, c: '#5d6470' }); sv('line', { x1: 56, y1: Y(mode ? 0 : p), x2: 626, y2: Y(mode ? 0 : p), stroke: COL.red, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, s);
      L.forEach(function (A, k) { var d = A.map(function (c, i) { return (i ? 'L' : 'M') + lx(X[i]).toFixed(1) + ' ' + Y(mode ? c - p * X[i] : c / X[i]).toFixed(1); }).join(' '); sv('path', { d: d, fill: 'none', stroke: k === L.length - 1 ? COL.blue : '#8fb8cc', 'stroke-width': k === L.length - 1 ? 2.4 : 1.2 }, s); });
      if (!L.length) return say(inf, 'Πάτα «+ 1 σειρά ρίψεων». Η κόκκινη διακεκομμένη είναι η πιθανότητα.'); var A = L[L.length - 1], c = A[A.length - 1], i100 = 0; while (X[i100] < 100) i100++; var dd = c - p * M; say(inf, mode ? 'Τελευταία σειρά: στις ' + th(M) + ' ρίψεις ' + (dd >= 0 ? th(Math.round(Math.abs(dd))) + ' παραπάνω' : th(Math.round(Math.abs(dd))) + ' λιγότερες') + ' από το αναμενόμενο. Στις ' + X[i100] + ' ρίψεις η απόσταση ήταν ' + fmt(Math.round(Math.abs(A[i100] - p * X[i100]))) + '. Η απόσταση σε πλήθος δεν μηδενίζεται.' : 'Τελευταία σειρά: στις 10 ρίψεις ' + pct(A[X.indexOf(10)] / 10) + ', στις ' + X[i100] + ' ' + pct(A[i100] / X[i100]) + ', στις ' + th(M) + ' ' + pct(c / M, 2) + '. Η πιθανότητα είναι ' + pct(p, 2) + '.'); }
    draw();
  }

  /* 5.2 Καπάκι, πινέζα, τουβλάκι */
  function CapApp(root) {
    var S = [['Πλαστικό καπάκι', ['ανάποδα', 'όρθιο', 'στο πλάι'], [.63, .31, .06]], ['Πινέζα', ['μύτη πάνω', 'μύτη στο πλάι'], [.61, .39]], ['Τουβλάκι', ['όρθιο', 'ανάποδα', 'πλαγιαστό'], [.24, .48, .28]]], q = 0, c = [], N = 0, last = [], b = bar(root), sel = el('select', null, null, el('label', null, 'Ρίχνω: ', b)); S.forEach(function (x, i) { el('option', null, x[0], sel).value = i; }); sel.addEventListener('change', function () { q = +sel.value; reset(); }); [1, 10, 100, 1000].forEach(function (n) { btn(b, '× ' + th(n), null, function () { for (var i = 0; i < n; i++) { var u = Math.random(), k = 0; while ((u -= S[q][2][k]) > 0 && k < S[q][1].length - 1) k++; c[k]++; N++; last.push(k); } last = last.slice(-10); draw(); }, n === 1 ? 'tool-btn on' : 'tool-btn'); }); btn(b, '⟲ Μηδένισε', null, reset);
    var b1 = bar(root), I = []; var g = el('div', 'kt-bar no-math', null, root), s = board(640, 230, root, 'Σχετικές συχνότητες'), t = el('div', 'al-tbl', null, root), inf = info(root);
    function reset() { c = S[q][1].map(function () { return 0; }); N = 0; last = []; b1.innerHTML = ''; el('span', null, 'Πριν ρίξεις: στις 100 περιμένω ', b1); I = S[q][1].map(function (x) { el('span', null, x + ' ', b1); var z = inp(b1, ';', 50); z.addEventListener('input', draw); return z; }); draw(); }
    function draw() { g.innerHTML = ''; last.forEach(function (k) { el('span', 'sx-w', S[q][1][k], g); }); var pr = I.map(function (z) { return num(z.value); }), ok = pr.every(function (v) { return v != null; }), sum = ok ? pr.reduce(function (a, v) { return a + v; }, 0) : 0; bars(s, S[q][1], c.map(function (x) { return N ? x / N : 0; }), { pred: ok && sum === 100 ? pr.map(function (v) { return v / 100; }) : null }); t.innerHTML = '<table class="spiral-map"><tr><th></th>' + S[q][1].map(function (x) { return '<th>' + x + '</th>'; }).join('') + '<th>όλες</th></tr><tr><th>πόσες φορές</th>' + c.map(function (x) { return '<td>' + th(x) + '</td>'; }).join('') + '<td>' + th(N) + '</td></tr></table>'; say(inf, ok && sum !== 100 ? 'Οι προβλέψεις σου κάνουν ' + sum + '. Πρέπει να κάνουν 100.' : !N ? 'Γράψε την πρόβλεψή σου (κίτρινη γραμμή) και μετά ρίξε.' : N < 50 ? N + ' ρίψεις. Οι μπάρες χοροπηδούν ακόμη.' : th(N) + ' ρίψεις. Ρίξε κι άλλες 100. Κουνήθηκαν πολύ οι μπάρες;', ok && sum !== 100 ? 'warn' : ''); }
    reset();
  }

  /* 5.2, 5.5 Οι μαθητές ως κουκκίδες */
  function SpreadApp(root) {
    var n = 10, p = .5, D = [], b = bar(root), V = [10, 25, 50, 100, 200, 400, 1000, 4000]; var l = el('label', null, 'Κάθε μαθητής ρίχνει ', b), r = el('input', null, null, l), o = el('b', null, '', l); r.type = 'range'; r.min = 0; r.max = 7; r.value = 0; r.addEventListener('input', function () { n = V[+r.value]; go(); }); btn(b, '⟲ Άλλη τάξη', null, go, 'tool-btn on'); var s = board(640, 240, root, 'Η σχετική συχνότητα κάθε μαθητή ως κουκκίδα'), inf = info(root);
    function go() { D = []; for (var i = 0; i < 30; i++) D.push(binom1(n, p) / n); draw(); } function draw() { o.textContent = ' ' + th(n) + ' φορές'; clear(s); var X = function (v) { return 40 + 560 * v; }, st = {}; sv('line', { x1: 40, y1: 200, x2: 600, y2: 200, stroke: COL.ink, 'stroke-width': 2 }, s); for (var i = 0; i <= 10; i++) { sv('line', { x1: X(i / 10), y1: 196, x2: X(i / 10), y2: 204, stroke: COL.ink }, s); if (i % 2 === 0) txt(s, X(i / 10), 222, pct(i / 10, 0), { s: 13 }); } sv('line', { x1: X(p), y1: 14, x2: X(p), y2: 200, stroke: COL.red, 'stroke-dasharray': '6 4' }, s); D.slice().sort().forEach(function (v) { var k = Math.round(X(v) / 11); st[k] = (st[k] || 0) + 1; sv('circle', { cx: k * 11, cy: 200 - 6.5 * (2 * st[k] - 1) * (st[k] > 14 ? .9 : 1), r: 5, fill: COL.blue, stroke: '#fff' }, s); }); var lo = Math.min.apply(null, D), hi = Math.max.apply(null, D); say(inf, '30 μαθητές από ' + th(n) + ' ρίψεις. Χαμηλότερη συχνότητα ' + pct(lo) + ', υψηλότερη ' + pct(hi) + '. Άνοιγμα: ' + fmt(Math.round(1000 * (hi - lo)) / 10) + ' μονάδες.'); }
    go();
  }

  /* 5.3 Άγνωστη πιθανότητα */
  function GuessPApp(root) {
    var p, c = 0, N = 0, done = false, sc = [], b = bar(root), bs = [10, 50, 100].map(function (n) { return btn(b, 'Ρίξε ' + n, null, function () { if (done || N + n > 300) return; c += binom1(n, p); N += n; draw(); }, n === 10 ? 'tool-btn on' : 'tool-btn'); }); btn(b, 'Νέο κουτί', null, start); var b1 = bar(root); el('span', null, 'Εκτιμώ ότι P(φως) = ', b1); var i = inp(b1, 'π.χ. 0,35', 90); btn(b1, '✔ Κλείδωσε', null, lock, 'tool-btn on'); i.addEventListener('keydown', function (e) { if (e.key === 'Enter') lock(); }); var s = board(640, 120, root, 'Άγνωστη πιθανότητα'), inf = info(root);
    function start() { p = R(5, 95) / 100; c = N = 0; done = false; i.value = ''; draw(); } function lock() { var v = num(i.value); if (done) return; if (!N) return say(inf, 'Ρίξε πρώτα.', 'warn'); if (v == null || v < 0 || v > 1) return say(inf, 'Γράψε αριθμό από το 0 ως το 1.', 'warn'); done = true; sc.push([N, Math.abs(v - p)]); draw(v); say(inf, 'Η πιθανότητα ήταν ' + fmt(p) + '. Απείχες ' + fmt(Math.round(1000 * Math.abs(v - p)) / 1000) + ' με ' + N + ' ρίψεις. Ιστορικό: ' + sc.slice(-5).map(function (z) { return z[0] + ' ρίψεις → ' + fmt(Math.round(100 * z[1]) / 100); }).join(', ') + '.', Math.abs(v - p) < .05 ? 'ok' : 'warn'); }
    function draw(v) { bs.forEach(function (z, k) { z.disabled = done || N + [10, 50, 100][k] > 300; }); clear(s); var X = function (z) { return 40 + 560 * z; }; sv('line', { x1: 40, y1: 70, x2: 600, y2: 70, stroke: COL.ink, 'stroke-width': 2 }, s); for (var k = 0; k <= 10; k++) { sv('line', { x1: X(k / 10), y1: 65, x2: X(k / 10), y2: 75, stroke: COL.ink }, s); if (k % 2 === 0) txt(s, X(k / 10), 96, fmt(k / 10), { s: 13 }); } if (N) { var f = c / N, e = 1 / Math.sqrt(N); sv('rect', { x: X(Math.max(0, f - e)), y: 62, width: X(Math.min(1, f + e)) - X(Math.max(0, f - e)), height: 16, fill: COL.blue, 'fill-opacity': .22, rx: 5 }, s); sv('circle', { cx: X(f), cy: 70, r: 7, fill: COL.blue }, s); } if (done) { sv('circle', { cx: X(p), cy: 70, r: 7, fill: COL.red }, s); txt(s, X(p), 48, 'αλήθεια', { s: 13, w: 700, c: COL.red }); } if (v == null) say(inf, N ? 'Άναψε ' + c + ' φορές στις ' + N + ', σχετική συχνότητα ' + fmt(Math.round(1000 * c / N) / 1000) + '. Μένουν ' + (300 - N) + ' ρίψεις. Η γαλάζια ζώνη δείχνει πού περίπου μπορεί να κρύβεται η αλήθεια.' : 'Το κουτί έχει ένα φως που ανάβει με άγνωστη πιθανότητα. Έχεις ως 300 δοκιμές.'); }
    start();
  }

  /* 5.3 Ποιο ζάρι είναι στραβό; */
  function LoadedApp(root) {
    var bad, C, N, sc = [0, 0], over, b = bar(root); [30, 120, 600].forEach(function (n) { btn(b, 'Ρίξε το καθένα ' + n, null, function () { if (over) return; for (var d = 0; d < 3; d++) for (var i = 0; i < n; i++) C[d][d === bad ? (Math.random() < .25 ? 5 : R(0, 4)) : R(0, 5)]++; N += n; draw(); }, n === 30 ? 'tool-btn on' : 'tool-btn'); }); btn(b, 'Νέα τριάδα', null, start); var s = board(640, 230, root, 'Σχετικές συχνότητες τριών ζαριών'), b1 = bar(root); el('span', null, 'Στραβό είναι το ', b1); ['Α', 'Β', 'Γ'].forEach(function (t, d) { btn(b1, t, null, function () { if (over) return; if (!N) return say(inf, 'Ρίξε πρώτα.', 'warn'); over = true; sc[1]++; if (d === bad) sc[0]++; say(inf, (d === bad ? '✓ Σωστά. ' : 'Όχι, ήταν το ' + 'ΑΒΓ'[bad] + '. ') + 'Το στραβό φέρνει 6 στο 25% των ρίψεων. Χρησιμοποίησες ' + N + ' ρίψεις για καθένα. Σκορ: ' + sc[0] + ' στα ' + sc[1] + '.', d === bad ? 'ok' : 'warn'); }); }); var inf = info(root);
    function start() { bad = R(0, 2); C = [0, 1, 2].map(function () { return [0, 0, 0, 0, 0, 0]; }); N = 0; over = false; draw(); } function draw() { clear(s); var Y = function (v) { return 190 - 480 * v; }; for (var d = 0; d < 3; d++) { var x0 = 34 + d * 205; [0, .1, .2, .3].forEach(function (v) { sv('line', { x1: x0, y1: Y(v), x2: x0 + 180, y2: Y(v), stroke: '#ece7dc' }, s); if (!d) txt(s, 28, Y(v) + 4, pct(v, 0), { a: 'end', s: 11 }); }); for (var k = 0; k < 6; k++) { var h = N ? Math.min(.36, C[d][k] / N) : 0; sv('rect', { x: x0 + 4 + k * 30, y: Y(h), width: 22, height: 190 - Y(h), fill: k === 5 ? COL.gold : COL.blue, rx: 3 }, s); txt(s, x0 + 15 + k * 30, 206, String(k + 1), { s: 12 }); } sv('line', { x1: x0, y1: Y(1 / 6), x2: x0 + 180, y2: Y(1 / 6), stroke: COL.red, 'stroke-dasharray': '5 4' }, s); txt(s, x0 + 90, 225, 'ζάρι ' + 'ΑΒΓ'[d], { s: 14, w: 700 }); } say(inf, N ? 'Ρίψεις για κάθε ζάρι: ' + N + '. Εξάρια: ' + C.map(function (z, d) { return 'ΑΒΓ'[d] + ' ' + z[5]; }).join(', ') + '. Αναμενόμενα σε τίμιο: ' + N / 6 + '.' : 'Δύο ζάρια είναι τίμια, ένα έχει πειραγμένο το 6. Πόσες ρίψεις χρειάζεσαι για να το βρεις;'); }
    start();
  }

  /* 5.4 Μέση τιμή */
  var EVS = [['Ένα ζάρι: όσα δείξει, τόσοι πόντοι', [[1, 1 / 6], [2, 1 / 6], [3, 1 / 6], [4, 1 / 6], [5, 1 / 6], [6, 1 / 6]], 'πόντοι'], ['Λαχειοφόρος του σχολείου: 200 λαχνοί των 2 €, ένα δώρο 100 €, πέντε των 20 €', [[98, 1 / 200], [18, 5 / 200], [-2, 194 / 200]], '€'], ['Ασφάλεια ποδηλάτου αξίας 300 €, κόστος 10 €, πιθανότητα κλοπής 2%: κέρδος της εταιρείας', [[10, .98], [-290, .02]], '€'], ['Τεστ: +4 για σωστό, −1 για λάθος, πέντε επιλογές, απαντώ στην τύχη', [[4, .2], [-1, .8]], 'μονάδες'], ['Δύο ζάρια: κερδίζω 5 με άθροισμα 7, αλλιώς χάνω 1', [[5, 1 / 6], [-1, 5 / 6]], 'πόντοι']];
  function EvApp(root) {
    var q = 0, S = 0, N = 0, open = false, b = bar(root), sel = el('select', null, null, el('label', null, 'Παιχνίδι: ', b)); EVS.forEach(function (x, i) { el('option', null, String(i + 1), sel).value = i; }); sel.addEventListener('change', function () { q = +sel.value; S = N = 0; open = false; i.value = ''; draw(); }); var goal = el('div', 'kt-goal', null, root), t = el('div', 'al-tbl', null, root), s = board(640, 130, root, 'Οι τιμές ως βάρη πάνω σε μια δοκό'), b1 = bar(root); el('span', null, 'Μέση τιμή: ', b1); var i = inp(b1, ';', 80); btn(b1, '✔ Έλεγχος', null, check, 'tool-btn on'); i.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); }); [10, 1000, 100000].forEach(function (n) { btn(b1, 'Παίξε ' + th(n), null, function () { for (var k = 0; k < n; k++) { var u = Math.random(), j = 0, V = EVS[q][1]; while ((u -= V[j][1]) > 0 && j < V.length - 1) j++; S += V[j][0]; } N += n; draw(); say(inf, 'Μετά από ' + th(N) + ' φορές, μέσος όρος ' + fmt(Math.round(1000 * S / N) / 1000) + ' ' + EVS[q][2] + ' τη φορά.'); }); }); var inf = info(root); function E() { return EVS[q][1].reduce(function (a, z) { return a + z[0] * z[1]; }, 0); }
    function check() { var v = num(i.value), e = E(); if (v == null) return say(inf, 'Γράψε έναν αριθμό.', 'warn'); var m = EVS[q][1].reduce(function (a, z) { return a + z[0]; }, 0) / EVS[q][1].length; if (Math.abs(v - e) < .011) { open = true; draw(); say(inf, '✓ ' + EVS[q][1].map(function (z) { return '(' + fmt(z[0]) + ') · ' + frq(z[1]); }).join(' + ') + ' = ' + fmt(Math.round(e * 1000) / 1000) + '. Εκεί ισορροπεί η δοκός.', 'ok'); } else say(inf, Math.abs(v - m) < .02 ? 'Αυτός είναι ο μέσος όρος των τιμών, σαν να ήταν όλες εξίσου πιθανές. Βάλε και τα βάρη.' : 'Όχι ακόμη. Πολλαπλασίασε κάθε τιμή με την πιθανότητά της και πρόσθεσε.', 'warn'); }
    function frq(p) { for (var d = 1; d <= 200; d++) if (Math.abs(p * d - Math.round(p * d)) < 1e-9) return d === 1 ? '1' : Math.round(p * d) + '/' + d; return fmt(p); }
    function draw() { goal.textContent = EVS[q][0] + '.'; var V = EVS[q][1]; t.innerHTML = '<table class="spiral-map"><tr><th>τιμή (' + EVS[q][2] + ')</th>' + V.map(function (z) { return '<td>' + fmt(z[0]) + '</td>'; }).join('') + '</tr><tr><th>πιθανότητα</th>' + V.map(function (z) { return '<td>' + frq(z[1]) + '</td>'; }).join('') + '</tr></table>'; clear(s); var lo = Math.min.apply(null, V.map(function (z) { return z[0]; })), hi = Math.max.apply(null, V.map(function (z) { return z[0]; })), X = function (v) { return 50 + 540 * (v - lo) / (hi - lo); }; sv('rect', { x: 36, y: 82, width: 568, height: 7, rx: 3, fill: '#8a6d3b' }, s); V.forEach(function (z) { var r = 6 + 22 * Math.sqrt(z[1]); sv('circle', { cx: X(z[0]), cy: 82 - r, r: r, fill: COL.blue, 'fill-opacity': .75, stroke: COL.ink }, s); txt(s, X(z[0]), 106, fmt(z[0]), { s: 13, w: 700 }); }); if (open) { var x = X(E()); sv('path', { d: 'M' + x + ' 89 l-12 22 h24 z', fill: COL.red }, s); } if (N) { var y = X(Math.max(lo, Math.min(hi, S / N))); sv('path', { d: 'M' + y + ' 124 l-7 -10 h14 z', fill: COL.gold }, s); } if (!N && !open) say(inf, 'Πού θα έβαζες το υποστήριγμα για να ισορροπήσει η δοκός; Μεγαλύτερη μπάλα, μεγαλύτερη πιθανότητα.'); }
    draw();
  }

  /* 5.4 Αγία Πετρούπολη */
  function PeterApp(root) {
    var A = [], S = 0, best = 0, b = bar(root); [1, 100, 10000].forEach(function (n) { btn(b, 'Παίξε ' + th(n), null, function () { for (var i = 0; i < n; i++) { var w = 2, o = 'Γ'; while (Math.random() < .5) { w *= 2; if (n === 1) o = 'Κ' + o; } S += w; best = Math.max(best, w); A.push(S / (A.length + 1)); if (n === 1) last = o + ', κέρδος ' + th(w); } if (n > 1) last = ''; draw(); }, n === 1 ? 'tool-btn on' : 'tool-btn'); }); btn(b, '⟲ Μηδένισε', null, function () { A = []; S = best = 0; last = ''; draw(); }); var last = '', s = board(640, 230, root, 'Μέσο κέρδος ανά παιχνίδι'), inf = info(root);
    function draw() { clear(s); var n = A.length, m = Math.max(8, n ? A.reduce(function (a, v) { return Math.max(a, v); }, 0) : 8) * 1.1, M = Math.max(10, n), X = function (i) { return 60 + 560 * Math.log(i) / Math.log(M); }, Y = function (v) { return 195 - 180 * v / m; }; for (var k = 0; k <= 4; k++) { sv('line', { x1: 60, y1: Y(m * k / 4), x2: 620, y2: Y(m * k / 4), stroke: '#ece7dc' }, s); txt(s, 54, Y(m * k / 4) + 4, fmt(Math.round(m * k / 4)), { a: 'end', s: 12 }); } for (k = 1; k <= M; k *= 10) txt(s, Math.min(X(k), 612), 215, th(k), { s: 12 }); if (n) { var d = '', pv = 0; for (var z = 0; z <= 400; z++) { var i = Math.max(1, Math.round(Math.pow(n, z / 400))); if (i !== pv) { d += (d ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(A[i - 1]).toFixed(1); pv = i; } } sv('path', { d: d, fill: 'none', stroke: COL.blue, 'stroke-width': 2.2 }, s); } say(inf, n ? (last ? 'Ήρθε ' + last + '. ' : '') + th(n) + (n === 1 ? ' παιχνίδι' : ' παιχνίδια') + ', μέσος όρος ' + fmt(Math.round(10 * S / n) / 10) + ', μεγαλύτερο κέρδος ' + th(best) + '. Η γραμμή δεν ηρεμεί: κάθε τόσο ένα τεράστιο κέρδος την τινάζει.' : 'Ρίχνω ώσπου να έρθουν γράμματα. Με την πρώτη: 2 πόντοι. Με τη δεύτερη: 4. Με την τρίτη: 8. Πόσους πόντους θα πλήρωνες για να παίξεις;'); }
    draw();
  }

  /* 5.5 Πόσες δοκιμές για πόση σιγουριά */
  function binomIn(n, p, e) { var lp = Math.log(p), lq = Math.log(1 - p), lf = 0, s = 0, t = n * lq; for (var k = 0; k <= n; k++) { if (Math.abs(k / n - p) <= e + 1e-12) s += Math.exp(t); if (k < n) t += Math.log((n - k) / (k + 1)) + lp - lq; } return Math.min(1, s); }
  function SureApp(root) {
    var p = 60, e = 5, n = 100, V = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 25550], b = bar(root); range(b, 'Πιθανότητα p (%)', 5, 95, 60, function (v) { p = v; draw(); }); range(b, 'Ανοχή ε (μονάδες)', 1, 20, 5, function (v) { e = v; draw(); }); var l = el('label', null, 'Δοκιμές ', b), r = el('input', null, null, l), o = el('b', null, '', l); r.type = 'range'; r.min = 0; r.max = V.length - 1; r.value = 3; r.addEventListener('input', function () { n = V[+r.value]; draw(); }); var s = board(640, 240, root, 'Πιθανότητα να πέσει η σχετική συχνότητα κοντά στην πιθανότητα'), inf = info(root);
    function draw() { o.textContent = ' ' + th(n); clear(s); var X = function (i) { return 60 + 560 * i / (V.length - 1); }, Y = function (v) { return 195 - 175 * v; }; [0, .25, .5, .75, 1].forEach(function (v) { sv('line', { x1: 60, y1: Y(v), x2: 620, y2: Y(v), stroke: '#ece7dc' }, s); txt(s, 54, Y(v) + 4, pct(v, 0), { a: 'end', s: 12 }); }); var P = p / 100, E = e / 100, c = function (m) { return Math.max(0, 1 - P * (1 - P) / (m * E * E)); }; [[binomEx, COL.blue], [c, COL.gold]].forEach(function (z) { sv('path', { d: V.map(function (m, i) { return (i ? 'L' : 'M') + X(i) + ' ' + Y(z[0](m)); }).join(' '), fill: 'none', stroke: z[1], 'stroke-width': 2.5 }, s); }); function binomEx(m) { return binomIn(m, P, E); } V.forEach(function (m, i) { txt(s, X(i), 216, th(m), { s: 11, w: m === n ? 700 : 400 }); if (m === n) sv('circle', { cx: X(i), cy: Y(binomEx(m)), r: 7, fill: COL.red }, s); }); var q = binomEx(n); say(inf, 'Με ' + th(n) + ' δοκιμές, η σχετική συχνότητα πέφτει ανάμεσα στο ' + fmt(p - e) + '% και στο ' + fmt(p + e) + '% με πιθανότητα ' + (q > .9999 ? 'πάνω από 99,99%' : pct(q, 2)) + '. Η ανισότητα του Chebyshev εγγυάται τουλάχιστον ' + pct(c(n), 1) + ' (κίτρινη γραμμή).'); }
    draw();
  }

  /* 5.6 Η πινέζα της τάξης */
  function PoolApp(root) {
    var KEY = 'sxolika-stoxastika:er5', D; try { D = JSON.parse(localStorage.getItem(KEY)); } catch (e) { } if (!Array.isArray(D)) D = []; var b = bar(root); el('span', null, 'Ομάδα: μύτη πάνω ', b); var a = inp(b, ';', 60); el('span', null, ' στις ', b); var n = inp(b, '', 60); n.value = '50'; el('span', null, ' ρίψεις ', b); btn(b, '+ Πρόσθεσε', null, add, 'tool-btn on'); n.addEventListener('keydown', function (e) { if (e.key === 'Enter') add(); }); a.addEventListener('keydown', function (e) { if (e.key === 'Enter') add(); }); btn(b, '↶ Αναίρεση', null, function () { D.pop(); save(); }); btn(b, 'Μηδένισε', null, function () { if (D.length && !window.confirm('Να σβηστούν τα δεδομένα;')) return; D = []; save(); }); var s = board(640, 260, root, 'Συχνότητα κάθε ομάδας και συνολική'), t = el('div', 'al-tbl', null, root), inf = info(root);
    function save() { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { } draw(); } function add() { var x = num(a.value), y = num(n.value); if (x == null || y == null || x % 1 || y % 1 || y < 1 || y > 5000 || x < 0 || x > y) return say(inf, 'Θέλω ακέραιους, με τις «μύτη πάνω» ως το πλήθος των ρίψεων.', 'warn'); if (D.length >= 24) return say(inf, 'Χωρούν ως 24 ομάδες.', 'warn'); D.push([x, y]); a.value = ''; a.focus(); save(); }
    function draw() { clear(s); var X = function (i) { return 60 + 560 * (D.length > 1 ? i / (D.length - 1) : .5); }, Y = function (v) { return 215 - 195 * v; }; [0, .25, .5, .75, 1].forEach(function (v) { sv('line', { x1: 50, y1: Y(v), x2: 630, y2: Y(v), stroke: '#ece7dc' }, s); txt(s, 44, Y(v) + 4, pct(v, 0), { a: 'end', s: 12 }); }); if (!D.length) { t.innerHTML = ''; return say(inf, 'Κάθε ομάδα δίνει το αποτέλεσμά της. Κουκκίδες: οι ομάδες. Γραμμή: όλες μαζί ως εκείνη τη στιγμή.'); } var c = 0, m = 0, d = '', h = '<table class="spiral-map"><tr><th>ομάδα</th><th>μύτη πάνω</th><th>συχνότητα</th><th>όλοι ως εδώ</th></tr>'; D.forEach(function (z, i) { c += z[0]; m += z[1]; d += (i ? 'L' : 'M') + X(i) + ' ' + Y(c / m); sv('circle', { cx: X(i), cy: Y(z[0] / z[1]), r: 6, fill: COL.gold, stroke: COL.ink }, s); txt(s, X(i), 236, String(i + 1), { s: 12 }); h += '<tr><td>' + (i + 1) + '</td><td>' + z[0] + ' στις ' + z[1] + '</td><td>' + pct(z[0] / z[1]) + '</td><td>' + c + ' στις ' + th(m) + ', ' + pct(c / m) + '</td></tr>'; }); sv('path', { d: d, fill: 'none', stroke: COL.blue, 'stroke-width': 3 }, s); if (D.length === 1) sv('circle', { cx: X(0), cy: Y(c / m), r: 3, fill: COL.blue }, s); txt(s, 340, 254, 'ομάδες', { s: 12, c: '#5d6470' }); t.innerHTML = h + '</table>'; var f = c / m, e = 1 / Math.sqrt(m); say(inf, 'Όλη η τάξη: ' + th(c) + ' στις ' + th(m) + ', σχετική συχνότητα ' + fmt(Math.round(1000 * f) / 1000) + '. Χοντρικά, η πιθανότητα βρίσκεται ανάμεσα στο ' + fmt(Math.round(100 * Math.max(0, f - e)) / 100) + ' και στο ' + fmt(Math.round(100 * Math.min(1, f + e)) / 100) + '.', 'ok'); }
    draw();
  }

  /* =====================================================================
     ΚΕΦΑΛΑΙΟ 6 · ΚΑΤΑΝΟΜΗ
     ===================================================================== */
  function sum6(A) { return A.reduce(function (a, b) { return a + b; }, 0); }
  function med6(A) { var B = A.slice().sort(function (a, b) { return a - b; }), n = B.length; return n % 2 ? B[(n - 1) / 2] : (B[n / 2 - 1] + B[n / 2]) / 2; }
  function st6(A) {
    var B = A.slice().sort(function (a, b) { return a - b; }), n = B.length, h = Math.floor(n / 2), m = sum6(B) / n, v = sum6(B.map(function (x) { return (x - m) * (x - m); })) / n;
    return { n: n, min: B[0], max: B[n - 1], m: m, v: v, s: Math.sqrt(v), med: med6(B), q1: n > 1 ? med6(B.slice(0, h)) : B[0], q3: n > 1 ? med6(B.slice(n - h)) : B[0], B: B };
  }
  function f2(x) { return String(+x.toFixed(2)).replace('.', ',').replace('-', '−'); }
  function gauss6() { return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random()); }
  function Phi6(z) { var t = 1 / (1 + .2316419 * Math.abs(z)), d = .3989422804 * Math.exp(-z * z / 2), p = d * t * (.31938153 + t * (-.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z > 0 ? 1 - p : p; }
  function binD(n, p) { var L = 0, lp = Math.log(p), lq = Math.log(1 - p), o = []; for (var k = 0; k <= n; k++) { if (k) L += Math.log(n - k + 1) - Math.log(k); o.push(Math.exp(L + k * lp + (n - k) * lq)); } return o; }
  /* άξονας από a ως b, συνάρτηση θέσης */
  function axis6(s, a, b, y, x0, x1, step) { var X = function (v) { return x0 + (x1 - x0) * (v - a) / (b - a); }; sv('line', { x1: x0, y1: y, x2: x1, y2: y, stroke: COL.ink, 'stroke-width': 1.5 }, s); for (var v = Math.ceil(a / step - 1e-9) * step; v <= b + 1e-9; v += step) { sv('line', { x1: X(v), y1: y - 4, x2: X(v), y2: y + 4, stroke: COL.ink }, s); txt(s, X(v), y + 19, f2(v), { s: 12 }); } return X; }
  function dots6(s, A, X, y, c, r) { r = r || 6; var C = {}, mx = 0; A.forEach(function (v) { C[v] = (C[v] || 0) + 1; mx = Math.max(mx, C[v]); }); var st = Math.min(2 * r + 1, (y - 14) / Math.max(mx, 1)); C = {}; A.forEach(function (v) { C[v] = (C[v] || 0) + 1; sv('circle', { cx: X(v), cy: y - 8 - (C[v] - 1) * st, r: r, fill: c || COL.blue, 'class': 'd6' }, s); }); }
  function box6(s, S, X, y, h) { var a = { stroke: COL.ink, 'stroke-width': 2 }; function L(x1, y1, x2, y2, c, w) { sv('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: c || COL.ink, 'stroke-width': w || 2 }, s); } L(X(S.min), y, X(S.q1), y); L(X(S.q3), y, X(S.max), y); L(X(S.min), y - h / 3, X(S.min), y + h / 3); L(X(S.max), y - h / 3, X(S.max), y + h / 3); a.x = X(S.q1); a.y = y - h / 2; a.width = Math.max(1, X(S.q3) - X(S.q1)); a.height = h; a.fill = '#f0cf73'; sv('rect', a, s); L(X(S.med), y - h / 2, X(S.med), y + h / 2, COL.red, 4); }
  function step6(w) { var L = [.5, 1, 2, 5, 10, 20, 25, 50, 100, 200, 500, 1000, 2000, 5000, 10000]; for (var i = 0; i < L.length; i++) if (w / L[i] <= 12) return L[i]; return Math.ceil(w / 12); }

  /* 6.1, 6.5 Ο πίνακας του Galton */
  function GaltonApp(root) {
    var n = 10, p = 50, C, tot, path = null, b = bar(root); var rp = range(b, 'Σειρές καρφιών', 2, 16, 10, function (v) { n = v; reset(); }); range(b, 'Δεξιά (%)', 10, 90, 50, function (v) { p = v; reset(); }, 5);
    var b2 = bar(root); [[1, '1 μπίλια'], [100, '100 μπίλιες'], [5000, '5.000 μπίλιες']].forEach(function (q, i) { btn(b2, q[1], null, function () { drop(q[0]); }, i ? 'tool-btn' : 'tool-btn on'); }); btn(b2, '⟲ Άδειασε', null, reset); var th0 = chk(b2, ' δείξε τι περιμένουμε', function () { draw(); });
    var s = board(640, 400, root, 'Πίνακας του Galton'), inf = info(root);
    function reset() { C = []; for (var i = 0; i <= n; i++) C.push(0); tot = 0; path = null; draw(); }
    function drop(m) { for (var j = 0; j < m; j++) { var k = 0, P = [0]; for (var i = 0; i < n; i++) { if (Math.random() < p / 100) k++; P.push(k); } C[k]++; path = m === 1 ? P : null; } tot += m; draw(); }
    function draw() {
      clear(s); var w = Math.min(36, 560 / (n + 1)), dy = Math.min(16, 190 / n), X = function (r, k) { return 320 + (k - r / 2) * w; }, Yr = function (r) { return 18 + r * dy; }, base = 375, top = Yr(n) + 14, H = base - top, E = binD(n, p / 100), mx = Math.max.apply(null, E.concat(tot ? C.map(function (c) { return c / tot; }) : [0]));
      for (var r = 0; r < n; r++) for (var k = 0; k <= r; k++) sv('circle', { cx: X(r, k), cy: Yr(r), r: Math.min(3, w / 7), fill: COL.gray }, s);
      if (path) { var d = 'M320 4'; path.forEach(function (k, r) { d += 'L' + X(r, k).toFixed(1) + ' ' + (Yr(r) - 5).toFixed(1); }); sv('path', { d: d, fill: 'none', stroke: COL.red, 'stroke-width': 2.4 }, s); }
      C.forEach(function (c, k) { var h = tot ? H * c / tot / mx : 0; sv('rect', { x: X(n, k) - w * .42, y: base - h, width: w * .84, height: h, fill: COL.blue, rx: 2 }, s); if (w > 24 || k % 2 === 0) txt(s, X(n, k), 392, String(k), { s: 11 }); if (path && path[n] === k) sv('circle', { cx: X(n, k), cy: base - h - 6, r: 5, fill: COL.red }, s); if (tot && h > 16 && tot < 1000) txt(s, X(n, k), base - h + 13, String(c), { s: 11, c: '#fff' }); });
      sv('line', { x1: X(n, 0) - w / 2, y1: base, x2: X(n, n) + w / 2, y2: base, stroke: COL.ink, 'stroke-width': 1.5 }, s);
      if (th0.checked) sv('polyline', { points: E.map(function (e, k) { return X(n, k).toFixed(1) + ',' + (base - H * e / mx).toFixed(1); }).join(' '), fill: 'none', stroke: COL.gold, 'stroke-width': 3 }, s);
      if (!tot) return say(inf, 'Κάθε μπίλια χτυπά σε ' + n + ' καρφιά. Στο καθένα πάει δεξιά με πιθανότητα ' + p + '%. Ο αριθμός κάτω από κάθε θήκη: πόσες φορές πήγε δεξιά.');
      if (path) return say(inf, 'Η μπίλια πήγε ' + path[n] + (path[n] === 1 ? ' φορά' : ' φορές') + ' δεξιά στις ' + n + '. Μπίλιες ως τώρα: ' + th(tot) + '. Μπορείς να μαντέψεις την επόμενη;');
      var m = sum6(C.map(function (c, k) { return c * k; })) / tot; say(inf, th(tot) + ' μπίλιες, μέση θήκη ' + f2(m) + ' (αναμενόμενη ' + f2(n * p / 100) + '). Για μία μπίλια δεν ξέρεις τίποτα, για το σχήμα ξέρεις σχεδόν τα πάντα.', 'ok');
    }
    reset();
  }

  /* 6.1 Παλινδρόμηση προς τον μέσο όρο */
  function RegrApp(root) {
    var lk = 50, D = [], gr = 0, b = bar(root); range(b, 'Πόσο μετράει η τύχη (%)', 0, 100, 50, function (v) { lk = v; make(); }, 10); btn(b, '⟲ Άλλοι 200 μαθητές', null, make);
    var b2 = bar(root), T = [['Οι 20 καλύτεροι του πρώτου', 1], ['Οι 20 χειρότεροι του πρώτου', -1]].map(function (q) { return btn(b2, q[0], null, function () { gr = q[1]; draw(); }); });
    var s = board(640, 330, root, 'Πρώτο και δεύτερο διαγώνισμα'), inf = info(root);
    function make() { D = []; var w = lk / 100; for (var i = 0; i < 200; i++) { var a = gauss6() * Math.sqrt(1 - w), f = function () { return Math.max(0, Math.min(100, Math.round(60 + 12 * (a + Math.sqrt(w) * gauss6())))); }; D.push([f(), f()]); } D.sort(function (x, y) { return y[0] - x[0]; }); draw(); }
    function draw() {
      T.forEach(function (t, i) { t.classList.toggle('on', gr === (i ? -1 : 1)); }); clear(s); var X = function (v) { return 60 + (v - 20) * 6.8; }, Y = function (v) { return 285 - (v - 20) * 3.3; };
      [20, 40, 60, 80, 100].forEach(function (v) { sv('line', { x1: 60, y1: Y(v), x2: 604, y2: Y(v), stroke: '#ece7dc' }, s); txt(s, 52, Y(v) + 4, String(v), { a: 'end', s: 12 }); txt(s, X(v), 303, String(v), { s: 12 }); }); txt(s, 332, 322, 'βαθμός στο πρώτο διαγώνισμα', { s: 12, c: '#5d6470' }); txt(s, 64, 14, 'βαθμός στο δεύτερο', { s: 12, c: '#5d6470', a: 'start' });
      sv('line', { x1: X(20), y1: Y(20), x2: X(100), y2: Y(100), stroke: COL.gray, 'stroke-dasharray': '5 4' }, s);
      var G = gr > 0 ? D.slice(0, 20) : gr < 0 ? D.slice(-20) : []; D.forEach(function (d) { sv('circle', { cx: X(Math.max(20, d[0])), cy: Y(Math.max(20, d[1])), r: 4, fill: G.indexOf(d) >= 0 ? COL.gold : COL.blue, 'fill-opacity': G.indexOf(d) >= 0 ? 1 : .45, stroke: G.indexOf(d) >= 0 ? COL.ink : 'none' }, s); });
      var a = sum6(D.map(function (d) { return d[0]; })) / 200, c = sum6(D.map(function (d) { return d[1]; })) / 200;
      if (!gr) return say(inf, 'Κάθε κουκκίδα είναι ένας μαθητής. Πάνω στη διακεκομμένη: ίδιος βαθμός και στα δύο. Όλη η τάξη: μέσος όρος ' + f2(a) + ' και ' + f2(c) + '. Διάλεξε μια ομάδα.');
      var g1 = sum6(G.map(function (d) { return d[0]; })) / 20, g2 = sum6(G.map(function (d) { return d[1]; })) / 20; root.r6 = [g1, g2, c]; say(inf, 'Η ομάδα είχε μέσο όρο ' + f2(g1) + ' στο πρώτο και ' + f2(g2) + ' στο δεύτερο. Όλοι οι μαθητές είχαν ' + f2(a) + ' και ' + f2(c) + '. ' + (lk === 0 ? 'Χωρίς τύχη δεν άλλαξε τίποτα.' : 'Κανείς δεν τους μάλωσε και κανείς δεν τους επαίνεσε.'), 'ok');
    }
    make();
  }

  /* 6.2 Ποια σκορπίζει περισσότερο; */
  function TwoDotApp(root) {
    var A, B, st = 0, ok = 0, al = 0, b = bar(root); el('span', null, 'Πού είναι πιο σκορπισμένα; ', b); var T = ['Επάνω', 'Κάτω'].map(function (t, i) { return btn(b, t, null, function () { ans(i); }); }); btn(b, 'Επόμενο ζευγάρι', null, make, 'tool-btn on'); var s = board(640, 270, root, 'Δύο σύνολα δεδομένων'), inf = info(root);
    function one(w) { for (;;) { var o = []; for (var i = 0; i < 9; i++) o.push(10 + Math.round((Math.random() * 2 - 1) * w)); if (sum6(o) === 90) return o; } }
    function make() { var w = Math.random() < .5 ? [2, 7] : [8, 3]; do { A = one(w[0]); B = one(w[1]); } while (Math.abs(R(A) - R(B)) < 4 || (st6(A).s - st6(B).s) * (R(A) - R(B)) <= 0); st = 0; draw(); say(inf, 'Εννέα διαδρομές με το λεωφορείο, σε λεπτά. Οι δύο γραμμές έχουν τον ίδιο μέσο όρο, 10 λεπτά.'); }
    function R(x) { return Math.max.apply(null, x) - Math.min.apply(null, x); }
    function ans(i) { if (st) return; st = 1; al++; var g = R(A) > R(B) ? 0 : 1, y = g === i; if (y) ok++; draw(); say(inf, (y ? '✓ Ναι. ' : '✗ Κοίτα ξανά. ') + 'Επάνω: από ' + Math.min.apply(null, A) + ' ως ' + Math.max.apply(null, A) + ', εύρος ' + R(A) + '. Κάτω: από ' + Math.min.apply(null, B) + ' ως ' + Math.max.apply(null, B) + ', εύρος ' + R(B) + '. Σωστά: ' + ok + ' στα ' + al + '.', y ? 'ok' : 'warn'); }
    function draw() { clear(s); [[A, 105, COL.blue], [B, 230, COL.violet]].forEach(function (q) { var X = axis6(s, 0, 20, q[1], 40, 610, 2); dots6(s, q[0], X, q[1], q[2]); sv('line', { x1: X(10), y1: q[1] - 92, x2: X(10), y2: q[1], stroke: COL.red, 'stroke-dasharray': '5 4' }, s); if (st) { var a = X(Math.min.apply(null, q[0])), c = X(Math.max.apply(null, q[0])); sv('line', { x1: a, y1: q[1] + 28, x2: c, y2: q[1] + 28, stroke: COL.gold, 'stroke-width': 5 }, s); } }); }
    make();
  }

  /* 6.2, 6.4 Φτιάξε δεδομένα κατά παραγγελία */
  var ORD6 = {
    d: [['5 παιδιά, μέσος όρος 6, όλα ίδια', function (S) { return S.n === 5 && S.m === 6 && S.max === S.min; }], ['5 παιδιά, μέσος όρος 6, εύρος 8', function (S) { return S.n === 5 && S.m === 6 && S.max - S.min === 8; }], ['6 παιδιά, μέσος όρος 5, εύρος 2', function (S) { return S.n === 6 && S.m === 5 && S.max - S.min === 2; }], ['6 παιδιά, μέσος όρος 5, κανένα δεν έχει 5', function (S) { return S.n === 6 && S.m === 5 && S.B.indexOf(5) < 0; }], ['5 παιδιά, μέσος όρος 4, τα τέσσερα κάτω από 4', function (S) { return S.n === 5 && S.m === 4 && S.B[3] < 4; }]],
    l: [['4 τιμές, μέσος όρος 5, τυπική απόκλιση 3', function (S) { return S.n === 4 && S.m === 5 && Math.abs(S.v - 9) < 1e-9; }], ['4 τιμές με τη μεγαλύτερη δυνατή τυπική απόκλιση (από 0 ως 12)', function (S) { return S.n === 4 && Math.abs(S.v - 36) < 1e-9; }], ['5 τιμές, εύρος 10, με τη μικρότερη δυνατή τυπική απόκλιση', function (S) { return S.n === 5 && S.max - S.min === 10 && Math.abs(S.v - 10) < 1e-9; }], ['6 τιμές, εύρος 6, διάμεσος μεγαλύτερη από τον μέσο όρο', function (S) { return S.n === 6 && S.max - S.min === 6 && S.med > S.m; }]]
  };
  function BuildApp(root) {
    var K = root.getAttribute('data-set') === 'l' ? 'l' : 'd', O = ORD6[K], q = 0, A = [], b = bar(root), sel = el('select', null, null, el('label', null, 'Παραγγελία: ', b)); O.forEach(function (o, i) { el('option', null, (i + 1) + '. ' + o[0], sel).value = i; }); sel.addEventListener('change', function () { q = +sel.value; A = []; draw(); }); btn(b, '⟲ Άδειασε', null, function () { A = []; draw(); });
    var b2 = bar(root); el('span', null, 'Βάλε: ', b2); for (var i = 0; i <= 12; i++) (function (v) { btn(b2, String(v), 'Βάλε μία κουκκίδα στο ' + v, function () { if (A.length < 12) { A.push(v); draw(); } }); })(i); btn(b2, '↶ Αναίρεση', null, function () { A.pop(); draw(); });
    var s = board(640, 190, root, 'Οι κουκκίδες σου'), inf = info(root);
    function draw() { clear(s); var X = axis6(s, 0, 12, 155, 40, 610, 1); dots6(s, A, X, 155, COL.blue, 8); if (!A.length) return say(inf, 'Πάτα έναν αριθμό για να βάλεις κουκκίδα. Το κόκκινο βελάκι θα δείχνει τον μέσο όρο.'); var S = st6(A), x = X(S.m); sv('path', { d: 'M' + x + ' 158L' + (x - 8) + ' 178L' + (x + 8) + ' 178Z', fill: COL.red }, s); var y = O[q][1](S); say(inf, (y ? '✓ Ακριβώς αυτό ζητήθηκε. ' : '') + 'Πλήθος ' + S.n + ', μέσος όρος ' + f2(S.m) + ', εύρος ' + (S.max - S.min) + (K === 'l' ? ', διάμεσος ' + f2(S.med) + ', τυπική απόκλιση ' + f2(S.s) : '') + '.', y ? 'ok' : ''); }
    draw();
  }

  /* 6.3 Θηκόγραμμα από δεδομένα */
  var BX6 = [['Μηνύματα σε μία ώρα (10 μαθητές)', '3 5 5 6 7 8 8 9 12 30'], ['Μισθοί σε μικρή εταιρεία (€)', '800 800 800 800 900 900 900 1000 1100 4400'], ['Λεπτά ως το σχολείο', '4 5 8 10 10 12 15 15 18 20 25 35'], ['Ζαριές ενός ζαριού', '1 1 2 2 3 3 4 4 5 5 6 6']];
  function BoxApp(root) {
    var b = bar(root), sel = el('select', null, null, el('label', null, 'Δεδομένα: ', b)); BX6.forEach(function (o, i) { el('option', null, o[0], sel).value = i; }); var b2 = bar(root), i = inp(b2, 'αριθμοί με κενά', 420); btn(b2, 'Σχεδίασε', null, draw, 'tool-btn on'); i.addEventListener('keydown', function (e) { if (e.key === 'Enter') draw(); }); sel.addEventListener('change', function () { i.value = BX6[+sel.value][1]; draw(); }); var b3 = bar(root); btn(b3, 'Τριπλασίασε τη μεγαλύτερη τιμή', null, function () { var A = read(); if (!A) return; var k = A.indexOf(Math.max.apply(null, A)); A[k] *= 3; i.value = A.map(fmt).join(' '); draw(); }); var s = board(640, 230, root, 'Θηκόγραμμα'), inf = info(root); i.value = BX6[0][1];
    function read() { var A = i.value.trim().split(/[\s;]+/).map(num); if (A.length < 4 || A.length > 60 || A.some(function (x) { return x == null || Math.abs(x) > 1e6; })) { say(inf, 'Θέλω από 4 ως 60 αριθμούς, με κενό ανάμεσά τους.', 'warn'); return null; } return A; }
    function draw() { var A = read(); if (!A) return; var S = st6(A), w = Math.max(1, S.max - S.min), t = step6(w), a = Math.floor(S.min / t) * t, z = Math.ceil(S.max / t) * t; if (a === z) z = a + t; clear(s); var X = axis6(s, a, z, 200, 40, 600, t); dots6(s, A, X, 200, COL.blue, 5); box6(s, S, X, 45, 44); var iq = S.q3 - S.q1, U = A.filter(function (x) { return x > S.q3 + 1.5 * iq || x < S.q1 - 1.5 * iq; }); sv('line', { x1: X(S.m), y1: 14, x2: X(S.m), y2: 78, stroke: COL.violet, 'stroke-width': 2, 'stroke-dasharray': '4 3' }, s); txt(s, X(S.m), 92, 'μέσος όρος', { s: 11, c: COL.violet }); say(inf, 'Μικρότερη ' + f2(S.min) + ', Q₁ = ' + f2(S.q1) + ', διάμεσος ' + f2(S.med) + ', Q₃ = ' + f2(S.q3) + ', μεγαλύτερη ' + f2(S.max) + '. Ενδοτεταρτημοριακό εύρος ' + f2(iq) + '. Μέσος όρος ' + f2(S.m) + '. ' + (U.length ? 'Ύποπτες για ακραίες: ' + U.map(f2).join(', ') + '.' : 'Καμία ακραία τιμή.')); }
    draw();
  }

  /* 6.3 Ποιανού είναι το κουτί; */
  function BoxQApp(root) {
    var D, g, st, ok = 0, al = 0, b = bar(root); el('span', null, 'Το θηκόγραμμα ανήκει στα δεδομένα ', b); ['Α', 'Β', 'Γ'].forEach(function (t, i) { btn(b, t, null, function () { ans(i); }); }); btn(b, 'Νέα τριάδα', null, make, 'tool-btn on'); var s = board(640, 350, root, 'Ένα θηκόγραμμα και τρία σύνολα δεδομένων'), inf = info(root);
    function gen(k) { var o = []; for (var i = 0; i < 16; i++) { var u = Math.random(), v = k === 0 ? 20 * Math.pow(u, 2.4) : k === 1 ? 20 * (1 - Math.pow(u, 2.4)) : k === 2 ? 10 + 3.2 * gauss6() : (u < .5 ? 3 : 17) + 1.6 * gauss6(); o.push(Math.max(0, Math.min(20, Math.round(v)))); } return o; }
    function dist(A, B) { var x = st6(A), y = st6(B); return Math.abs(x.q1 - y.q1) + Math.abs(x.med - y.med) + Math.abs(x.q3 - y.q3); }
    function make() { var K = shuffle([0, 1, 2, 3]).slice(0, 3); do { D = K.map(gen); } while (dist(D[0], D[1]) < 7 || dist(D[0], D[2]) < 7 || dist(D[1], D[2]) < 7); g = Math.floor(Math.random() * 3); st = 0; root.g6 = g; draw(); say(inf, 'Κοίτα πρώτα πού είναι η διάμεσος, μετά πόσο φαρδύ είναι το κουτί.'); }
    function ans(i) { if (st) return; st = 1; al++; if (i === g) ok++; draw(); var S = st6(D[g]); say(inf, (i === g ? '✓ Σωστά. ' : '✗ Ήταν το ' + 'ΑΒΓ'[g] + '. ') + 'Q₁ = ' + f2(S.q1) + ', διάμεσος ' + f2(S.med) + ', Q₃ = ' + f2(S.q3) + '. Σκορ: ' + ok + ' στα ' + al + '.', i === g ? 'ok' : 'warn'); }
    function draw() { clear(s); var X = function (v) { return 60 + 27 * v; }; box6(s, st6(D[g]), X, 28, 32); D.forEach(function (A, j) { var y = 135 + j * 92; if (st && j === g) sv('rect', { x: 8, y: y - 68, width: 624, height: 92, fill: '#e3f1e6', rx: 6 }, s); axis6(s, 0, 20, y, 60, 600, 2); dots6(s, A, X, y, COL.blue, 5); txt(s, 26, y - 20, 'ΑΒΓ'[j], { s: 18, w: 700 }); }); }
    make();
  }

  /* 6.4 Τα τετράγωνα των αποστάσεων */
  function SdApp(root) {
    var A = [2, 4, 4, 4, 5, 5, 7, 9], b = bar(root), i = inp(b, 'ως 8 αριθμοί', 220); i.value = A.join(' '); btn(b, 'Σχεδίασε', null, function () { var B = i.value.trim().split(/[\s;]+/).map(num); if (B.length < 2 || B.length > 8 || B.some(function (x) { return x == null || Math.abs(x) > 1000; })) return say(inf, 'Θέλω από 2 ως 8 αριθμούς, με κενό ανάμεσά τους.', 'warn'); A = B; draw(); }, 'tool-btn on'); [['+ 3 σε όλους', function (x) { return x + 3; }], ['× 2 σε όλους', function (x) { return 2 * x; }], ['⟲ Αρχικά', null]].forEach(function (q) { btn(b, q[0], null, function () { A = q[1] ? A.map(q[1]) : [2, 4, 4, 4, 5, 5, 7, 9]; if (Math.max.apply(null, A.map(Math.abs)) > 1000) A = [2, 4, 4, 4, 5, 5, 7, 9]; i.value = A.map(fmt).join(' '); draw(); }); });
    var s = board(640, 250, root, 'Οι αποστάσεις από τον μέσο όρο ως τετράγωνα'), t = el('div', 'al-tbl', null, root), inf = info(root);
    function draw() {
      clear(s); var S = st6(A), D = S.B.map(function (x) { return x - S.m; }), m = Math.max.apply(null, D.map(Math.abs)) || 1, tw = sum6(D.map(Math.abs)), k = Math.min(90 / m, (440 - 6 * A.length) / Math.max(tw, 1e-9)), x = 14;
      D.forEach(function (d, j) { var w = Math.abs(d) * k; sv('rect', { x: x, y: 130 - (d >= 0 ? w : 0), width: Math.max(w, 1), height: Math.max(w, 1), fill: d >= 0 ? COL.blue : COL.violet, 'fill-opacity': .55, stroke: COL.ink }, s); x += w + 6; });
      sv('line', { x1: 8, y1: 130, x2: 480, y2: 130, stroke: COL.red, 'stroke-width': 2 }, s); txt(s, 10, 246, 'πάνω από τη γραμμή: τιμές μεγαλύτερες από τον μέσο όρο', { a: 'start', s: 11, c: '#5d6470' });
      var w = S.s * k; sv('rect', { x: 560 - w / 2, y: 130 - w / 2, width: Math.max(w, 1), height: Math.max(w, 1), fill: COL.gold, 'fill-opacity': .8, stroke: COL.ink }, s); txt(s, 560, 226, 'μέσο τετράγωνο', { s: 12 }); txt(s, 560, 243, 'πλευρά s = ' + f2(S.s), { s: 13, w: 700 });
      t.innerHTML = '<table class="spiral-map"><tr><th>τιμή</th>' + S.B.map(function (v) { return '<td>' + f2(v) + '</td>'; }).join('') + '</tr><tr><th>απόσταση</th>' + D.map(function (v) { return '<td>' + f2(v) + '</td>'; }).join('') + '</tr><tr><th>τετράγωνο</th>' + D.map(function (v) { return '<td>' + f2(v * v) + '</td>'; }).join('') + '</tr></table>'; say(inf, 'Μέσος όρος ' + f2(S.m) + ', διασπορά ' + f2(S.v) + ', τυπική απόκλιση ' + f2(S.s) + '. Οι αποστάσεις με το πρόσημό τους έχουν άθροισμα 0.');
    }
    draw();
  }

  /* 6.5 Διωνυμική με την καμπάνα */
  function BinNApp(root) {
    var n = 20, p = 50, a = 8, c = 12, nz = false, b = bar(root), rn = range(b, 'Δοκιμές ν', 1, 100, 20, function (v) { n = v; clampR(); draw(); }); range(b, 'p (%)', 5, 95, 50, function (v) { p = v; draw(); }, 5); chk(b, ' δείξε την καμπάνα', function (v) { nz = v; draw(); }); var b2 = bar(root); el('span', null, 'Από ', b2); var i = inp(b2, '', 50); el('span', null, ' ως ', b2); var j = inp(b2, '', 50); el('span', null, ' επιτυχίες ', b2); btn(b2, 'Υπολόγισε', null, function () { var x = num(i.value), y = num(j.value); if (x == null || y == null || x % 1 || y % 1 || x < 0 || y > n || x > y) return say(inf, 'Θέλω δύο ακέραιους από 0 ως ' + n + ', τον μικρότερο πρώτα.', 'warn'); a = x; c = y; draw(); }, 'tool-btn on'); btn(b2, 'μ ± 2σ', 'Κράτα όσα απέχουν ως δύο τυπικές αποκλίσεις', function () { var m = n * p / 100, q = Math.sqrt(m * (1 - p / 100)); a = Math.max(0, Math.ceil(m - 2 * q - 1e-9)); c = Math.min(n, Math.floor(m + 2 * q + 1e-9)); i.value = a; j.value = c; draw(); }); i.value = 8; j.value = 12;
    var s = board(640, 270, root, 'Διωνυμική κατανομή'), inf = info(root); function clampR() { if (c > n) c = n; if (a > c) a = c; i.value = a; j.value = c; }
    function draw() {
      clear(s); var P = binD(n, p / 100), m = n * p / 100, q = Math.sqrt(m * (1 - p / 100)), lo = Math.max(0, Math.floor(m - 5 * q - 1)), hi = Math.min(n, Math.ceil(m + 5 * q + 1)), w = 580 / (hi - lo + 1), mx = Math.max.apply(null, P), X = function (k) { return 45 + (k - lo + .5) * w; }, H = 200, y0 = 230, tick = Math.max(1, step6(hi - lo)); if (tick < 1) tick = 1;
      for (var k = lo; k <= hi; k++) { var h = H * P[k] / mx; sv('rect', { x: X(k) - w * .43, y: y0 - h, width: w * .86, height: h, fill: k >= a && k <= c ? COL.gold : COL.blue }, s); if (k % tick === 0) txt(s, X(k), 248, String(k), { s: 12 }); } sv('line', { x1: 45, y1: y0, x2: 625, y2: y0, stroke: COL.ink, 'stroke-width': 1.5 }, s);
      if (nz) { var d = ''; for (var z = 0; z <= 200; z++) { var v = lo - .5 + (hi - lo + 1) * z / 200, f = Math.exp(-(v - m) * (v - m) / 2 / q / q) / q / Math.sqrt(2 * Math.PI); d += (z ? 'L' : 'M') + X(v).toFixed(1) + ' ' + Math.max(4, y0 - H * f / mx).toFixed(1); } sv('path', { d: d, fill: 'none', stroke: COL.red, 'stroke-width': 2.5 }, s); }
      var t = 0; for (k = a; k <= c; k++) t += P[k]; var ap = Phi6((c + .5 - m) / q) - Phi6((a - .5 - m) / q); root.p6 = t; say(inf, 'μ = ν · p = ' + f2(m) + ', σ = ' + f2(q) + '. Πιθανότητα για ' + (a === c ? 'ακριβώς ' + a : a + ' ως ' + c) + ' επιτυχίες: ' + pct(t) + '.' + (nz ? ' Με την καμπάνα: ' + pct(ap) + '.' + (m < 5 || n - m < 5 ? ' Εδώ η καμπάνα δεν ταιριάζει καλά, γιατί οι αναμενόμενες επιτυχίες ή αποτυχίες είναι λίγες.' : '') : ''));
    }
    draw();
  }

  /* 6.5 Αθροίσματα που γίνονται καμπάνα */
  var CL6 = [['τίμιο ζάρι', [0, 1, 1, 1, 1, 1, 1]], ['μόνο 1 ή 6', [0, 1, 0, 0, 0, 0, 1]], ['ζάρι που αγαπά το 1', [0, 10, 4, 2, 1, 1, 2]], ['νόμισμα (0 ή 1)', [1, 1]]];
  function CltApp(root) {
    var q = 0, n = 1, b = bar(root), sel = el('select', null, null, el('label', null, 'Προσθέτω: ', b)); CL6.forEach(function (o, i) { el('option', null, o[0], sel).value = i; }); sel.addEventListener('change', function () { q = +sel.value; draw(); }); range(b, 'πόσα μαζί', 1, 30, 1, function (v) { n = v; draw(); }); var s = board(640, 270, root, 'Κατανομή του αθροίσματος'), inf = info(root);
    function conv(W, n) { var T = sum6(W), D = [1]; for (var i = 0; i < n; i++) { var E = []; for (var a = 0; a < D.length + W.length - 1; a++) E.push(0); D.forEach(function (x, a) { W.forEach(function (w, c) { E[a + c] += x * w / T; }); }); D = E; } return D; }
    function draw() {
      clear(s); var W = CL6[q][1], T = sum6(W), m1 = sum6(W.map(function (w, i) { return w * i; })) / T, v1 = sum6(W.map(function (w, i) { return w * (i - m1) * (i - m1); })) / T, P = conv(W, n), m = n * m1, sg = Math.sqrt(n * v1), f0 = P.findIndex(function (x) { return x > 0; }), lo = Math.max(f0, Math.floor(m - 4.5 * sg)), hi = Math.min(P.length - 1, Math.ceil(m + 4.5 * sg)), w = 580 / (hi - lo + 1), mx = Math.max.apply(null, P), X = function (k) { return 45 + (k - lo + .5) * w; }, tk = Math.max(1, step6(hi - lo));
      for (var k = lo; k <= hi; k++) { var h = 195 * P[k] / mx; sv('rect', { x: X(k) - w * .43, y: 230 - h, width: w * .86, height: h, fill: COL.blue }, s); if (k % tk === 0) txt(s, X(k), 248, String(k), { s: 12 }); }
      sv('line', { x1: 45, y1: 230, x2: 625, y2: 230, stroke: COL.ink, 'stroke-width': 1.5 }, s);
      var ga = q === 1 ? 5 : 1; if (n > 2) { var d = ''; for (var z = 0; z <= 200; z++) { var v = lo - .5 + (hi - lo + 1) * z / 200, f = ga * Math.exp(-(v - m) * (v - m) / 2 / sg / sg) / sg / Math.sqrt(2 * Math.PI); d += (z ? 'L' : 'M') + X(v).toFixed(1) + ' ' + Math.max(4, 230 - 195 * f / mx).toFixed(1); } sv('path', { d: d, fill: 'none', stroke: COL.red, 'stroke-width': 2.5 }, s); }
      say(inf, (n === 1 ? 'Ένα μόνο του: καμία καμπάνα.' : 'Άθροισμα από ' + n + '. Μέση τιμή ' + f2(m) + ', τυπική απόκλιση ' + f2(sg) + '.') + (n > 2 ? ' Κόκκινη: η καμπάνα με την ίδια μέση τιμή και τυπική απόκλιση.' : ' Μεγάλωσε το πλήθος και κοίτα το σχήμα.'));
    }
    draw();
  }

  /* 6.5 Κανονική κατανομή */
  var NO6 = [['Ύψος ανδρών (cm)', 178, 7], ['Μπουκάλια νερού (mL)', 500, 4], ['Βαθμοί σε μεγάλο τεστ', 60, 12], ['Τυποποιημένη (z)', 0, 1]];
  function NormApp(root) {
    var q = 0, b = bar(root), sel = el('select', null, null, el('label', null, 'Μέγεθος: ', b)); NO6.forEach(function (o, i) { el('option', null, o[0], sel).value = i; }); sel.addEventListener('change', function () { q = +sel.value; setK(1); }); [1, 2, 3].forEach(function (k) { btn(b, 'μ ± ' + (k > 1 ? k : '') + 'σ', null, function () { setK(k); }); }); var b2 = bar(root); el('span', null, 'Από ', b2); var i = inp(b2, '−∞', 70); el('span', null, ' ως ', b2); var j = inp(b2, '+∞', 70); btn(b2, 'Βρες το εμβαδόν', null, draw, 'tool-btn on'); el('span', null, ' (άφησε κενό για «οσοδήποτε»)', b2); var s = board(640, 250, root, 'Κανονική κατανομή'), inf = info(root);
    function setK(k) { i.value = f2(NO6[q][1] - k * NO6[q][2]).replace('−', '-'); j.value = f2(NO6[q][1] + k * NO6[q][2]); draw(); }
    function draw() {
      var m = NO6[q][1], g = NO6[q][2], a = i.value.trim() ? num(i.value) : -1e9, c = j.value.trim() ? num(j.value) : 1e9; if (a == null || c == null || a >= c) return say(inf, 'Θέλω δύο αριθμούς, τον μικρότερο πρώτα. Ή άφησε ένα κουτί κενό.', 'warn');
      clear(s); var X = function (z) { return 320 + 75 * z; }, Y = function (z) { return 205 - 180 * Math.exp(-z * z / 2); }, za = Math.max(-4, Math.min(4, (a - m) / g)), zc = Math.max(-4, Math.min(4, (c - m) / g)), d = 'M' + X(za) + ' 205', e = ''; for (var k = 0; k <= 160; k++) { var z = za + (zc - za) * k / 160; d += 'L' + X(z).toFixed(1) + ' ' + Y(z).toFixed(1); z = -4 + k / 20; e += (k ? 'L' : 'M') + X(z).toFixed(1) + ' ' + Y(z).toFixed(1); }
      sv('path', { d: d + 'L' + X(zc) + ' 205Z', fill: COL.gold, 'fill-opacity': .7 }, s); sv('path', { d: e, fill: 'none', stroke: COL.blue, 'stroke-width': 3 }, s); sv('line', { x1: 20, y1: 205, x2: 620, y2: 205, stroke: COL.ink, 'stroke-width': 1.5 }, s); [-3, -2, -1, 0, 1, 2, 3].forEach(function (z) { sv('line', { x1: X(z), y1: 200, x2: X(z), y2: 210, stroke: COL.ink }, s); txt(s, X(z), 226, f2(m + z * g), { s: 12 }); if (q < 3) txt(s, X(z), 243, z ? (z > 0 ? '+' : '−') + (Math.abs(z) > 1 ? Math.abs(z) : '') + 'σ' : 'μ', { s: 11, c: '#5d6470' }); });
      var A = Phi6((c - m) / g) - Phi6((a - m) / g); root.p6 = A; say(inf, 'Μέση τιμή ' + m + ', τυπική απόκλιση ' + g + '. Στο χρωματισμένο κομμάτι: ' + pct(A) + (A > .0005 && A < .5 ? ', δηλαδή περίπου 1 στους ' + th(Math.round(1 / A)) : '') + '.');
    }
    setK(1);
  }

  /* 6.6 Το λεπτό της τάξης */
  function MinuteApp(root) {
    var KEY = 'sxolika-stoxastika:er6', D; try { D = JSON.parse(localStorage.getItem(KEY)); } catch (e) { } if (!Array.isArray(D)) D = []; var hide = false, b = bar(root); el('span', null, 'Δευτερόλεπτα: ', b); var a = inp(b, ';', 220); btn(b, '+ Πρόσθεσε', 'Έναν ή περισσότερους αριθμούς με κενά', add, 'tool-btn on'); a.addEventListener('keydown', function (e) { if (e.key === 'Enter') add(); }); btn(b, '↶ Αναίρεση', null, function () { D.pop(); save(); }); btn(b, 'Μηδένισε', null, function () { if (D.length && !window.confirm('Να σβηστούν τα δεδομένα;')) return; D = []; save(); }); chk(bar(root), ' άφησε έξω τις ακραίες τιμές', function (v) { hide = v; draw(); });
    var s = board(640, 230, root, 'Οι εκτιμήσεις της τάξης'), t = el('div', 'al-tbl', null, root), inf = info(root);
    function save() { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { } draw(); }
    function add() { var A = a.value.trim().split(/[\s;]+/).map(num); if (A.some(function (x) { return x == null || x < 1 || x > 600; })) return say(inf, 'Θέλω δευτερόλεπτα από 1 ως 600, με κενό ανάμεσά τους.', 'warn'); if (D.length + A.length > 120) return say(inf, 'Χωρούν ως 120 μετρήσεις.', 'warn'); D = D.concat(A); a.value = ''; a.focus(); save(); }
    function draw() {
      clear(s); t.innerHTML = ''; if (D.length < 4) return say(inf, D.length ? 'Έχω ' + D.length + '. Χρειάζομαι τουλάχιστον 4 μετρήσεις.' : 'Κλείστε τα μάτια και σηκώστε το χέρι όταν νομίζετε ότι πέρασε ένα λεπτό. Γράψτε τους χρόνους.'); var S = st6(D), q = S.q3 - S.q1, E = D.filter(function (x) { return x > S.q3 + 1.5 * q || x < S.q1 - 1.5 * q; }), A = hide ? D.filter(function (x) { return E.indexOf(x) < 0; }) : D, R = st6(A), lo = Math.floor(Math.min(R.min, 55) / 10) * 10, hi = Math.ceil(Math.max(R.max, 65) / 10) * 10, X = axis6(s, lo, hi, 200, 40, 600, Math.max(5, step6(hi - lo)));
      sv('line', { x1: X(60), y1: 6, x2: X(60), y2: 200, stroke: COL.green, 'stroke-width': 2, 'stroke-dasharray': '5 4' }, s); dots6(s, A.map(Math.round), X, 200, COL.blue, 5); box6(s, R, X, 36, 34); var sx = X(R.m); sv('path', { d: 'M' + sx + ' 57L' + (sx - 6) + ' 69L' + (sx + 6) + ' 69Z', fill: COL.violet }, s);
      t.innerHTML = '<table class="spiral-map"><tr><th>πλήθος</th><th>μέσος όρος</th><th>διάμεσος</th><th>Q₁ ως Q₃</th><th>τυπική απόκλιση</th></tr><tr><td>' + R.n + '</td><td>' + f2(R.m) + '</td><td>' + f2(R.med) + '</td><td>' + f2(R.q1) + ' ως ' + f2(R.q3) + '</td><td>' + f2(R.s) + '</td></tr></table>'; say(inf, 'Πράσινη γραμμή: το αληθινό λεπτό. Ο μέσος όρος απέχει ' + f2(Math.abs(R.m - 60)) + ' δευτερόλεπτα, η διάμεσος ' + f2(Math.abs(R.med - 60)) + '. ' + (E.length ? 'Ακραίες τιμές: ' + E.map(f2).join(', ') + (hide ? ' (έξω).' : '.') : 'Καμία ακραία τιμή.'), 'ok');
    }
    draw();
  }

  /* =====================================================================
     ΚΕΦΑΛΑΙΟ 7 · ΣΥΜΠΕΡΑΣΜΑ
     ===================================================================== */
  function nums7(t) { var A = t.trim().split(/[\s;]+/).map(num); return A.some(function (x) { return x == null; }) ? null : A; }
  function grid7(s, x0, x1, Y, V, f) { V.forEach(function (v) { sv('line', { x1: x0, y1: Y(v), x2: x1, y2: Y(v), stroke: '#ece7dc' }, s); txt(s, x0 - 6, Y(v) + 4, f ? f(v) : f2(v), { a: 'end', s: 12 }); }); }
  function seg7(s, x1, y1, x2, y2, c, w, d) { var a = { x1: x1, y1: y1, x2: x2, y2: y2, stroke: c, 'stroke-width': w || 2 }; if (d) a['stroke-dasharray'] = d; return sv('line', a, s); }

  /* 7.1 Το τραπέζι του Bayes */
  function BilliardApp(root) {
    var q, n, k, open, dots, b = bar(root); [1, 10, 100].forEach(function (m, i) { btn(b, m === 1 ? 'Ρίξε 1 μπάλα' : 'Ρίξε ' + m, null, function () { go(m); }, i ? 'tool-btn' : 'tool-btn on'); }); btn(b, 'Δείξε τη γραμμή', null, function () { open = true; draw(); }); btn(b, '⟲ Νέο τραπέζι', null, make); var s = board(640, 330, root, 'Το τραπέζι του Bayes'), inf = info(root);
    function make() { q = .08 + .84 * Math.random(); n = k = 0; open = false; dots = []; draw(); }
    function go(m) { if (n + m > 1000) return say(inf, 'Φτάνουν 1.000 μπάλες.', 'warn'); for (var i = 0; i < m; i++) { var x = Math.random(); if (x < q) k++; n++; dots.push([x, Math.random()]); } dots = dots.slice(-100); draw(); }
    function draw() {
      clear(s); var X = function (v) { return 40 + 560 * v; }; sv('rect', { x: 40, y: 8, width: 560, height: 110, rx: 6, fill: '#dcebdf', stroke: '#8a6d1f', 'stroke-width': 4 }, s);
      if (open) { dots.forEach(function (d) { sv('circle', { cx: X(d[0]), cy: 20 + 86 * d[1], r: 4, fill: d[0] < q ? COL.blue : COL.gold }, s); }); seg7(s, X(q), 8, X(q), 118, COL.red, 3); } else txt(s, 320, 60, n ? 'αριστερά από τη γραμμή ' + k + ' · δεξιά ' + (n - k) : 'Μια κρυμμένη γραμμή χωρίζει το τραπέζι.', { s: 16, w: 700 });
      var P = [], mx = -1e9; for (var i = 1; i < 280; i++) { var v = i / 280, L = k * Math.log(v) + (n - k) * Math.log(1 - v); P.push([v, L]); mx = Math.max(mx, L); } var pts = P.map(function (p) { return X(p[0]).toFixed(1) + ',' + (290 - 145 * Math.exp(p[1] - mx)).toFixed(1); }); sv('polygon', { points: X(1 / 280) + ',290 ' + pts.join(' ') + ' ' + X(279 / 280) + ',290', fill: COL.blue, 'fill-opacity': .3, stroke: COL.blue, 'stroke-width': 2 }, s); axis6(s, 0, 1, 290, 40, 600, .1); if (open) seg7(s, X(q), 145, X(q), 290, COL.red, 2, '5 4');
      var e = (k + 1) / (n + 2); root.q7 = q; say(inf, n ? 'Καλύτερη απάντηση για το πού είναι η γραμμή: κοντά στο ' + f2(k / n) + '. Στοίχημα ότι η επόμενη θα πάει αριστερά: ' + (k + 1) + ' στις ' + (n + 2) + ', δηλαδή ' + pct(e) + '.' + (open ? ' Η γραμμή ήταν στο ' + f2(q) + '.' : '') : 'Πριν ρίξεις, κάθε θέση είναι εξίσου πιθανή: η καμπύλη είναι επίπεδη. Ρίξε μια μπάλα.', open ? 'ok' : '');
    }
    make();
  }

  /* 7.2 Ντετέκτιβ με σακούλες */
  function BagQApp(root) {
    var a, D, done, pts = 0, gm = 0, b = bar(root); btn(b, 'Τράβα βόλο', null, function () { if (done || D.length >= 12) return; D.push(Math.random() < (a ? .3 : .7) ? 1 : 0); draw(); }, 'tool-btn on'); btn(b, 'Είναι η Α', null, function () { ans(0); }); btn(b, 'Είναι η Β', null, function () { ans(1); }); btn(b, 'Νέα σακούλα', null, make); var s = board(640, 210, root, 'Δύο σακούλες και τα τραβήγματα'), inf = info(root);
    function make() { a = Math.random() < .5 ? 1 : 0; D = []; done = 0; root.a7 = a; draw(); }
    function ans(i) { if (done) return; done = 1; gm++; var r = 12 - D.length, y = i === a; if (y) pts += r; draw(); var x = D.filter(Boolean).length, z = D.length - x; say(inf, (y ? '✓ Σωστά, κέρδισες ' + r + ' πόντους. ' : '✗ Ήταν η ' + 'ΑΒ'[a] + '. ') + (x === z ? 'Τα στοιχεία σου ήταν μοιρασμένα: ' + x + ' κόκκινοι, ' + z + ' μπλε.' : 'Τα στοιχεία σου έδειχναν τ' + (x > z ? 'ην Α' : 'η Β') + ', με διαφορά ' + Math.abs(x - z) + '.') + ' Σύνολο: ' + pts + ' πόντοι σε ' + gm + (gm === 1 ? ' υπόθεση.' : ' υποθέσεις.'), y ? 'ok' : 'warn'); }
    function draw() { clear(s); ['Α', 'Β'].forEach(function (t, j) { var x = 60 + j * 330; sv('rect', { x: x, y: 24, width: 190, height: 84, rx: 18, fill: '#f3ead9', stroke: done && a === j ? COL.green : '#8a6d1f', 'stroke-width': done && a === j ? 5 : 2 }, s); txt(s, x - 22, 72, t, { s: 24, w: 700 }); for (var i = 0; i < 10; i++) sv('circle', { cx: x + 23 + (i % 5) * 36, cy: 48 + Math.floor(i / 5) * 36, r: 12, fill: i < (j ? 3 : 7) ? COL.red : COL.blue }, s); }); txt(s, 40, 146, 'Τα τραβήγματά μου:', { a: 'start', s: 13 }); D.forEach(function (d, i) { sv('circle', { cx: 52 + i * 48, cy: 178, r: 15, fill: d ? COL.red : COL.blue }, s); }); if (!done) say(inf, D.length ? 'Τράβηξες ' + D.length + '. Αν απαντήσεις σωστά τώρα, κερδίζεις ' + (12 - D.length) + '. Περισσότερα στοιχεία ή περισσότεροι πόντοι;' : 'Κάποιος διάλεξε μία από τις δύο σακούλες, με κλήρο. Τραβάς έναν βόλο, τον βλέπεις και τον ξαναβάζεις μέσα.'); }
    make();
  }

  /* 7.3 Δείγμα από πληθυσμό */
  function SampApp(root) {
    var P, p, R, how = 0, n = 50, show = false, last = [], b = bar(root), T = ['Στην τύχη', 'Οι κοντινοί μου'].map(function (t, i) { return btn(b, t, null, function () { how = i; R = []; last = []; draw(); }); }), sel = el('select', null, null, el('label', null, ' Μέγεθος: ', b)); [10, 50, 200].forEach(function (v) { el('option', null, String(v), sel).value = v; }); sel.value = 50; sel.addEventListener('change', function () { n = +sel.value; R = []; last = []; draw(); }); var b2 = bar(root); btn(b2, '1 δείγμα', null, function () { go(1); }, 'tool-btn on'); btn(b2, '100 δείγματα', null, function () { go(100); }); btn(b2, 'Δείξε την αλήθεια', null, function () { show = true; draw(); }); btn(b2, '⟲ Άλλη πόλη', null, make); var s = board(640, 350, root, 'Χίλιοι κάτοικοι και τα δείγματα'), inf = info(root);
    function make() { p = .3 + .4 * Math.random(); P = []; for (var i = 0; i < 1000; i++) { var c = i % 50; P.push(Math.random() < Math.max(0, Math.min(1, p + .5 * (24.5 - c) / 50)) ? 1 : 0); } p = sum6(P) / 1000; R = []; last = []; show = false; draw(); }
    function go(m) { for (var j = 0; j < m; j++) { var I = []; if (how) { for (var c = 0; I.length < n; c++) for (var r = 0; r < 20 && I.length < n; r++) I.push(r * 50 + c); if (n < 200) I = shuffle(range7(Math.min(1000, n * 4))).slice(0, n).map(function (z) { return (z % 20) * 50 + Math.floor(z / 20); }); } else I = shuffle(range7(1000)).slice(0, n); last = I; R.push(sum6(I.map(function (i) { return P[i]; })) / n); } R = R.slice(-400); draw(); }
    function range7(m) { var o = []; for (var i = 0; i < m; i++) o.push(i); return o; }
    function draw() {
      T.forEach(function (t, i) { t.classList.toggle('on', i === how); }); clear(s); var on = {}; last.forEach(function (i) { on[i] = 1; });
      P.forEach(function (v, i) { var y = on[i] || show; sv('circle', { cx: 28 + (i % 50) * 12, cy: 12 + Math.floor(i / 50) * 9.5, r: on[i] ? 4.6 : 3, fill: y ? (v ? COL.blue : COL.gold) : '#d9d4c8' }, s); });
      var X = axis6(s, 0, 100, 322, 40, 600, 10), C = {}, mx = 1; R.forEach(function (r) { var k = Math.round(r * 50) * 2; C[k] = (C[k] || 0) + 1; mx = Math.max(mx, C[k]); }); var st = Math.min(8, 92 / mx); Object.keys(C).forEach(function (k) { for (var i = 0; i < C[k]; i++) sv('circle', { cx: X(+k), cy: 314 - i * st, r: Math.min(4, Math.max(2, st / 2)), fill: COL.violet }, s); }); if (show) seg7(s, X(p * 100), 210, X(p * 100), 322, COL.red, 2.5, '5 4');
      if (!R.length) return say(inf, 'Μια πόλη με 1.000 κατοίκους. Μπλε λένε ΝΑΙ, κίτρινοι ΟΧΙ, αλλά τους βλέπεις μόνο αν τους ρωτήσεις.' + (show ? ' Αλήθεια: ' + pct(p) + ' ΝΑΙ.' : '')); var S = st6(R.map(function (r) { return 100 * r; })); say(inf, 'Τελευταίο δείγμα: ' + pct(R[R.length - 1]) + ' ΝΑΙ στους ' + n + '. ' + (R.length > 1 ? R.length + ' δείγματα, από ' + f2(S.min) + '% ως ' + f2(S.max) + '%, μέσος όρος ' + f2(S.m) + '%.' : '') + (show ? ' Αλήθεια: ' + pct(p) + '.' : ''), show ? 'ok' : ''); root.s7 = [p, S.m / 100];
    }
    make();
  }

  /* 7.3 Διαστήματα που πιάνουν ή χάνουν */
  function CiApp(root) {
    var p = 52, n = 1000, R = [], tot = 0, hit = 0, b = bar(root); range(b, 'Αλήθεια (%)', 10, 90, 52, function (v) { p = v; clr(); }); var sel = el('select', null, null, el('label', null, ' Δείγμα: ', b)); [100, 400, 1000, 2500].forEach(function (v) { el('option', null, th(v), sel).value = v; }); sel.value = 1000; sel.addEventListener('change', function () { n = +sel.value; clr(); }); btn(b, '40 δημοσκοπήσεις', null, function () { R = []; for (var i = 0; i < 40; i++) { var f = binom1(n, p / 100) / n, h = Math.abs(f - p / 100) <= 1 / Math.sqrt(n) + 1e-12; R.push([f, h]); tot++; if (h) hit++; } draw(); }, 'tool-btn on'); var s = board(640, 320, root, 'Σαράντα δημοσκοπήσεις με το σφάλμα τους'), inf = info(root);
    function clr() { R = []; tot = hit = 0; draw(); }
    function draw() { clear(s); var e = 100 / Math.sqrt(n), w = Math.max(6, 2.6 * e), a = Math.max(0, p - w), z = Math.min(100, p + w), X = axis6(s, a, z, 292, 30, 610, step6((z - a) / 1.0)); R.forEach(function (r, i) { var y = 10 + i * 6.8, c = r[1] ? COL.blue : COL.red; seg7(s, X(Math.max(a, 100 * r[0] - e)), y, X(Math.min(z, 100 * r[0] + e)), y, c, 2.4); sv('circle', { cx: X(100 * r[0]), cy: y, r: 2.8, fill: c }, s); }); seg7(s, X(p), 4, X(p), 292, COL.green, 2.5); say(inf, R.length ? 'Έπιασαν την αλήθεια ' + R.filter(function (r) { return r[1]; }).length + ' από τις 40. Συνολικά ' + th(hit) + ' στις ' + th(tot) + ', ' + pct(hit / tot) + '. Σφάλμα ±' + f2(e) + ' μονάδες.' : 'Κάθε δημοσκόπηση ρωτά ' + th(n) + ' ανθρώπους και γράφει αποτέλεσμα ± ' + f2(e) + ' μονάδες. Πόσες από τις 40 θα πιάσουν την πράσινη γραμμή;', R.length ? 'ok' : ''); root.c7 = [hit, tot]; }
    draw();
  }

  /* 7.1, 7.4 Χίλια πρόσωπα και ένα τεστ */
  var PR7 = [['Σπάνια πάθηση', 1, 90, 9], ['Συναγερμός: διαρρήκτης;', 1, 99, 5], ['Μήνυμα spam με τη λέξη «δωρεάν»', 20, 90, 5], ['Δικά μου', 10, 80, 20]];
  function BayesApp(root) {
    var v = [1, 90, 9], b = bar(root), sel = el('select', null, null, el('label', null, 'Περίπτωση: ', b)); PR7.forEach(function (o, i) { el('option', null, o[0], sel).value = i; }); var b2 = bar(root), R = [['Το έχουν (%)', 1, 50], ['Θετικό όταν το έχουν (%)', 50, 100], ['Θετικό όταν δεν το έχουν (%)', 0, 50]].map(function (q, i) { return range(b2, q[0], q[1], q[2], v[i], function (x) { v[i] = x; draw(); }); }); sel.addEventListener('change', function () { v = PR7[+sel.value].slice(1); R.forEach(function (r, i) { r.value = v[i]; r.out.textContent = v[i]; }); draw(); }); var b3 = bar(root), srt = chk(b3, ' μάζεψε όλους τους θετικούς', function () { draw(); }); var s = board(640, 270, root, 'Χίλια πρόσωπα'), t = el('div', 'al-tbl', null, root), inf = info(root);
    function draw() {
      clear(s); var H = v[0] * 10, tp = Math.round(H * v[1] / 100), fp = Math.round((1000 - H) * v[2] / 100), L = [], i; for (i = 0; i < 1000; i++) L.push(i < H ? (i < tp ? 0 : 1) : (i < H + fp ? 2 : 3)); if (srt.checked) L.sort(function (a, c) { var o = [0, 2, 1, 3]; return o[a] - o[c]; }); var CC = [COL.red, '#f2b8c0', COL.gold, '#d9d4c8'];
      L.forEach(function (c, i) { sv('circle', { cx: 25 + (i % 50) * 12, cy: 14 + Math.floor(i / 50) * 11, r: 4.4, fill: CC[c], stroke: c === 0 || c === 2 ? COL.ink : 'none', 'stroke-width': .8 }, s); }); [['το έχουν, θετικό', 0], ['το έχουν, αρνητικό', 1], ['δεν το έχουν, θετικό', 2], ['δεν το έχουν, αρνητικό', 3]].forEach(function (q) { sv('circle', { cx: 24 + q[1] * 155, cy: 254, r: 5, fill: CC[q[1]] }, s); txt(s, 34 + q[1] * 155, 258, q[0], { a: 'start', s: 12 }); });
      t.innerHTML = '<table class="spiral-map"><tr><th></th><th>θετικό</th><th>αρνητικό</th><th>όλοι</th></tr><tr><th>το έχουν</th><td>' + tp + '</td><td>' + (H - tp) + '</td><td>' + H + '</td></tr><tr><th>δεν το έχουν</th><td>' + fp + '</td><td>' + (1000 - H - fp) + '</td><td>' + (1000 - H) + '</td></tr></table>';
      var a = v[0] * v[1], c = (100 - v[0]) * v[2], e = a / (a + c); root.b7 = e; say(inf, 'Στους 1.000 βγαίνουν θετικοί ' + (tp + fp) + ', και από αυτούς το έχουν πράγματι ' + tp + '. Αν βγεις θετικός, η πιθανότητα να το έχεις είναι ' + pct(e) + '.');
    }
    draw();
  }

  /* 7.5 Η καλύτερη ευθεία */
  var DS7 = [['Ώρες μελέτης και βαθμός', [[1, 8], [2, 9], [3, 12], [4, 11], [5, 14], [6, 15], [7, 15], [8, 18]]], ['Ώρες οθόνης και ύπνος', [[1, 9], [2, 8.5], [3, 8.5], [4, 7.5], [5, 7.5], [6, 6.5], [7, 7], [8, 6]]], ['Μια παρέα και ένας μοναχικός', [[1, 5], [1, 7], [2, 6], [2, 5], [3, 7], [3, 5], [2, 7], [10, 18]]]];
  function ls7(D) { var n = D.length, mx = sum6(D.map(function (d) { return d[0]; })) / n, my = sum6(D.map(function (d) { return d[1]; })) / n, u = 0, v = 0, w = 0; D.forEach(function (d) { u += (d[0] - mx) * (d[0] - mx); v += (d[0] - mx) * (d[1] - my); w += (d[1] - my) * (d[1] - my); }); return { a: v / u, b: my - v / u * mx, r: v / Math.sqrt(u * w), mx: mx, my: my }; }
  function LineRApp(root) {
    var q = 0, a = 0, c = 10, best = false, sq = true, b = bar(root), sel = el('select', null, null, el('label', null, 'Δεδομένα: ', b)); DS7.forEach(function (o, i) { el('option', null, o[0], sel).value = i; }); sel.addEventListener('change', function () { q = +sel.value; best = false; draw(); }); var b2 = bar(root); range(b2, 'κλίση α', -3, 3, 0, function (v) { a = v; best = false; draw(); }, .1); range(b2, 'ύψος β', 0, 20, 10, function (v) { c = v; best = false; draw(); }, .5); btn(b2, 'Η καλύτερη ευθεία', null, function () { best = true; draw(); }); chk(b2, ' χωρίς το τελευταίο σημείο', function (v) { drop = v; draw(); }); var drop = false, s = board(640, 340, root, 'Σημεία, ευθεία και τετράγωνα σφαλμάτων'), inf = info(root);
    function draw() {
      clear(s); var D = drop ? DS7[q][1].slice(0, -1) : DS7[q][1], X = axis6(s, 0, 12, 312, 50, 620, 1), k = 285 / 20, Y = function (v) { return 312 - k * v; }; [5, 10, 15, 20].forEach(function (v) { seg7(s, 50, Y(v), 620, Y(v), '#ece7dc', 1); txt(s, 42, Y(v) + 4, String(v), { a: 'end', s: 12 }); }); var L = ls7(D), A = best ? L.a : a, B = best ? L.b : c, SS = 0, S0 = 0;
      D.forEach(function (d) { var e = d[1] - A * d[0] - B, w = Math.abs(e) * k, y = Math.min(Y(d[1]), Y(A * d[0] + B)); SS += e * e; S0 += Math.pow(d[1] - L.a * d[0] - L.b, 2); sv('rect', { x: X(d[0]) - (X(d[0]) > 400 ? w : 0), y: y, width: Math.max(.5, w), height: Math.max(.5, w), fill: COL.gold, 'fill-opacity': .25, stroke: COL.gold }, s); });
      var P = []; for (var i = 0; i <= 240; i++) { var x = i / 20, y = A * x + B; if (y >= 0 && y <= 21) P.push(X(x) + ',' + Y(y)); } if (P.length > 1) sv('polyline', { points: P.join(' '), fill: 'none', stroke: best ? COL.green : COL.red, 'stroke-width': 3 }, s); D.forEach(function (d) { sv('circle', { cx: X(d[0]), cy: Y(d[1]), r: 6, fill: COL.blue, stroke: '#fff' }, s); });
      say(inf, 'Ευθεία y = ' + f2(A) + 'x ' + (B < 0 ? '− ' : '+ ') + f2(Math.abs(B)) + '. Συνολικό εμβαδόν τετραγώνων ' + f2(SS) + (best ? ', το μικρότερο δυνατό. Συντελεστής συσχέτισης r = ' + f2(L.r) + '.' : SS < 1.05 * S0 + .01 ? '. Σχεδόν τέλεια!' : '. Μπορείς να το μικρύνεις κι άλλο.'), best || SS < 1.05 * S0 + .01 ? 'ok' : ''); root.l7 = [L.a, L.b, L.r];
    }
    draw();
  }

  /* 7.5 Μάντεψε το r */
  function CorrApp(root) {
    var D, r, gm = 0, er = 0, st, b = bar(root); el('span', null, 'Μαντεύω r = ', b); var i = inp(b, 'π.χ. 0,7', 80); btn(b, '✔ Έλεγχος', null, ans, 'tool-btn on'); i.addEventListener('keydown', function (e) { if (e.key === 'Enter') ans(); }); btn(b, 'Νέο σύννεφο', null, make); var s = board(640, 300, root, 'Σύννεφο σημείων'), inf = info(root);
    function make() { var t = (Math.random() * 2 - 1) * .98; D = []; for (var j = 0; j < 60; j++) { var x = gauss6(); D.push([x, t * x + Math.sqrt(1 - t * t) * gauss6()]); } r = ls7(D).r; root.r7 = r; st = 0; i.value = ''; clear(s); sv('rect', { x: 170, y: 6, width: 300, height: 288, fill: '#fff', stroke: '#e1dbcf' }, s); D.forEach(function (d) { sv('circle', { cx: 320 + 48 * Math.max(-3, Math.min(3, d[0])), cy: 150 - 46 * Math.max(-3, Math.min(3, d[1])), r: 4.5, fill: COL.blue, 'fill-opacity': .7 }, s); }); say(inf, 'r κοντά στο 1: ανηφορική ευθεία. Κοντά στο −1: κατηφορική. Κοντά στο 0: σύννεφο χωρίς κλίση.'); }
    function ans() { if (st) return; var v = num(i.value); if (v == null || v < -1 || v > 1) return say(inf, 'Θέλω έναν αριθμό από −1 ως 1.', 'warn'); st = 1; gm++; er += Math.abs(v - r); say(inf, 'Ήταν ' + f2(r) + ', απείχες ' + f2(Math.abs(v - r)) + '. Μέση απόσταση σε ' + gm + (gm === 1 ? ' προσπάθεια: ' : ' προσπάθειες: ') + f2(er / gm) + '.', Math.abs(v - r) <= .15 ? 'ok' : 'warn'); }
    make();
  }

  /* 7.5 Παγωτά, πνιγμοί και ο κρυμμένος τρίτος */
  function CauseApp(root) {
    var D = [], T = 0, m = 0, b = bar(root), t0 = btn(b, 'Όλες οι μέρες', null, function () { m = 0; draw(); }), t1 = btn(b, 'Μόνο μέρες με ίδια θερμοκρασία', null, function () { m = 1; draw(); }); var g = range(b, 'θερμοκρασία (°C)', 12, 36, 24, function () { m = 1; draw(); }, 4); var s = board(640, 310, root, 'Παγωτά και διασώσεις'), inf = info(root); for (var i = 0; i < 280; i++) { T = 12 + 4 * Math.floor(7 * Math.random()); D.push([T, 6 * T + 28 * gauss6(), .55 * T + 3.4 * gauss6()]); }
    function draw() {
      t0.classList.toggle('on', !m); t1.classList.toggle('on', !!m); clear(s); var X = function (v) { return 60 + 2 * Math.max(0, Math.min(280, v)); }, Y = function (v) { return 270 - 8.4 * Math.max(0, Math.min(31, v)); }; [0, 50, 100, 150, 200, 250].forEach(function (v) { txt(s, X(v), 288, String(v), { s: 12 }); }); grid7(s, 60, 620, Y, [0, 10, 20, 30]); txt(s, 340, 305, 'παγωτά που πουλήθηκαν στην παραλία', { s: 12, c: '#5d6470' }); txt(s, 66, 20, 'διασώσεις από ναυαγοσώστες', { a: 'start', s: 12, c: '#5d6470' }); var v0 = +g.value, A = D.filter(function (d) { return !m || d[0] === v0; });
      D.forEach(function (d) { var on = !m || d[0] === v0; sv('circle', { cx: X(d[1]), cy: Y(d[2]), r: on ? 4.5 : 2.5, fill: on ? 'hsl(' + (220 - (d[0] - 12) * 9) + ',70%,50%)' : '#ddd' }, s); }); var L = ls7(A.map(function (d) { return [d[1], d[2]]; })), x = A.map(function (d) { return d[1]; }), lo = Math.max(0, Math.min.apply(null, x)), hi = Math.min(280, Math.max.apply(null, x)); seg7(s, X(lo), Y(L.a * lo + L.b), X(hi), Y(L.a * hi + L.b), COL.ink, 2.5); root.k7 = L.r; say(inf, m ? 'Μόνο μέρες με ' + v0 + ' °C (' + A.length + ' μέρες): r = ' + f2(L.r) + '. Όταν η ζέστη μένει ίδια, η σχέση σχεδόν χάνεται.' : 'Όλες οι μέρες: r = ' + f2(L.r) + '. Περισσότερα παγωτά, περισσότερες διασώσεις. Να απαγορεύσουμε τα παγωτά; Τα χρώματα δείχνουν τη θερμοκρασία.');
    }
    draw();
  }

  /* 7.6 Οκτώ φλιτζάνια τσάι */
  function TeaApp(root) {
    var K, S, done, C, N, b = bar(root); btn(b, '✔ Αποκάλυψη', null, function () { if (S.length !== 4) return say(inf, 'Διάλεξε ακριβώς 4 φλιτζάνια.', 'warn'); done = true; draw(); }, 'tool-btn on'); btn(b, 'Νέα φλιτζάνια', null, make); btn(b, '1.000 άνθρωποι στην τύχη', null, function () { for (var i = 0; i < 1000; i++) { var h = shuffle([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, 4).filter(function (x) { return x < 4; }).length; C[h]++; } N += 1000; draw(); }); var s = board(640, 100, root, 'Οκτώ φλιτζάνια'), s2 = board(640, 200, root, 'Πόσα πετυχαίνουν όσοι μαντεύουν'), inf = info(root); C = [0, 0, 0, 0, 0]; N = 0;
    function make() { K = shuffle([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, 4); S = []; done = false; root.k7 = K; draw(); }
    function draw() {
      clear(s); for (var i = 0; i < 8; i++) (function (i) { var x = 44 + i * 78, on = S.indexOf(i) >= 0, g = sv('g', { style: 'cursor:pointer' }, s); sv('path', { d: 'M' + (x - 24) + ' 24h48c0 34-12 46-24 46s-24-12-24-46z', fill: done ? (K.indexOf(i) >= 0 ? '#fff' : '#c89b6d') : '#f3ead9', stroke: on ? COL.red : COL.ink, 'stroke-width': on ? 4 : 1.6 }, g); txt(g, x, 50, done ? (K.indexOf(i) >= 0 ? 'γάλα' : 'τσάι') : String(i + 1), { s: done ? 12 : 16, w: 700 }); if (on) txt(g, x, 92, 'γάλα πρώτα', { s: 11, c: COL.red }); g.addEventListener('click', function () { if (done) return; var j = S.indexOf(i); if (j >= 0) S.splice(j, 1); else if (S.length < 4) S.push(i); draw(); }); })(i);
      bars(s2, ['0 σωστά', '1', '2', '3', '4 σωστά'], C.map(function (c) { return N ? c / N : 0; }), { theo: [1, 16, 36, 16, 1].map(function (x) { return x / 70; }), h: 200 }); var h = S.filter(function (x) { return K.indexOf(x) >= 0; }).length; say(inf, done ? 'Πέτυχες ' + h + ' από τα 4. ' + (h === 4 ? 'Όλα! Στην τύχη συμβαίνει 1 φορά στις 70.' : 'Όποιος μαντεύει τα πετυχαίνει και τα 4 μόνο 1 φορά στις 70.') : N ? th(N) + ' άνθρωποι μάντεψαν. Και τα τέσσερα σωστά: ' + th(C[4]) + ', ' + pct(C[4] / N) + '. Κόκκινες γραμμές: η θεωρία.' : 'Σε τέσσερα φλιτζάνια μπήκε πρώτα το γάλα. Πάτα πάνω σε τέσσερα φλιτζάνια για να τα διαλέξεις.', done && h === 4 ? 'ok' : '');
    }
    make();
  }

  /* 7.6 Ανακατεύω τις ετικέτες */
  function PermApp(root) {
    var KEY = 'sxolika-stoxastika:er7', V; try { V = JSON.parse(localStorage.getItem(KEY)); } catch (e) { } if (!V || V.length !== 2) V = ['12 15 14 17 16', '10 13 11 14 12']; var R = [], b = bar(root); el('span', null, 'Ομάδα Α: ', b); var a = inp(b, '', 230); el('span', null, ' Ομάδα Β: ', b); var c = inp(b, '', 230); a.value = V[0]; c.value = V[1]; var b2 = bar(root); btn(b2, 'Ανακάτεψε μία φορά', null, function () { go(1); }, 'tool-btn on'); btn(b2, '1.000 φορές', null, function () { go(1000); }); btn(b2, '⟲ Μηδένισε', null, function () { R = []; shown = null; draw(); }); [a, c].forEach(function (x) { x.addEventListener('change', function () { R = []; shown = null; draw(); }); }); var shown = null, s = board(640, 306, root, 'Διαφορές μέσων όρων με ανακατεμένες ετικέτες'), inf = info(root);
    function rd() { var A = nums7(a.value), B = nums7(c.value); if (!A || !B || A.length < 3 || B.length < 3 || A.length > 40 || B.length > 40) { say(inf, 'Θέλω από 3 ως 40 αριθμούς σε κάθε ομάδα, με κενά ανάμεσά τους.', 'warn'); return null; } try { localStorage.setItem(KEY, JSON.stringify([a.value, c.value])); } catch (e) { } return [A, B]; }
    function df(A, B) { return sum6(A) / A.length - sum6(B) / B.length; }
    function go(m) { var Q = rd(); if (!Q) return; var L = Q[0].concat(Q[1]), n = Q[0].length; for (var i = 0; i < m; i++) { var Z = shuffle(L); R.push(df(Z.slice(0, n), Z.slice(n))); if (m === 1) shown = [Z.slice(0, n), Z.slice(n)]; } if (m > 1) shown = null; R = R.slice(-20000); draw(); }
    function draw() {
      var Q = rd(); if (!Q) return; clear(s); var d = df(Q[0], Q[1]), S = shown || Q, all = Q[0].concat(Q[1]), lo = Math.min.apply(null, all), hi = Math.max.apply(null, all); if (lo === hi) hi = lo + 1; var x0 = function (v) { return 90 + 500 * (v - lo) / (hi - lo); }; [0, 1].forEach(function (j) { txt(s, 40, 26 + j * 30, 'Ομάδα ' + 'ΑΒ'[j], { s: 13, w: 700 }); S[j].forEach(function (v) { var f = Q[0].indexOf(v) >= 0 && Q[1].indexOf(v) < 0; sv('circle', { cx: x0(v), cy: 22 + j * 30, r: 7, fill: j ? COL.gold : COL.blue, 'fill-opacity': .7, stroke: COL.ink }, s); }); var m = sum6(S[j]) / S[j].length; seg7(s, x0(m), 10 + j * 30, x0(m), 34 + j * 30, COL.red, 3); });
      var M = Math.max(Math.abs(d), 1e-9); R.forEach(function (r) { M = Math.max(M, Math.abs(r)); }); M *= 1.08; var X = axis6(s, -M, M, 262, 40, 600, step6(2 * M) * (M > 6 ? 2 : 1)), B = 41, H = []; for (var i = 0; i < B; i++) H.push([0, 0]); var ex = 0; R.forEach(function (r) { var k = Math.min(B - 1, Math.floor((r + M) / (2 * M) * B)), e = Math.abs(r) >= Math.abs(d) - 1e-9 ? 1 : 0; ex += e; H[k][e]++; }); var mx = Math.max.apply(null, H.map(function (h) { return h[0] + h[1]; }).concat([1])); H.forEach(function (h, k) { var w = 560 / B, y = 262; [0, 1].forEach(function (e) { var z = 165 * h[e] / mx; sv('rect', { x: 40 + k * w + 1, y: y - z, width: w - 2, height: z, fill: e ? COL.red : '#8fb8cc' }, s); y -= z; }); }); [d, -d].forEach(function (z) { seg7(s, X(z), 84, X(z), 262, COL.red, 2, '5 4'); }); txt(s, 320, 300, 'διαφορά μέσων όρων, Α μείον Β', { s: 12, c: '#5d6470' }); root.p7 = [d, R.length ? ex / R.length : null];
      say(inf, (shown ? 'Οι ετικέτες ανακατεύτηκαν. Διαφορά τώρα: ' + f2(R[R.length - 1]) + '. ' : '') + 'Η διαφορά που μετρήσαμε: ' + f2(d) + '. ' + (R.length ? 'Σε ' + th(R.length) + (R.length === 1 ? ' ανακάτεμα' : ' ανακατέματα') + ', τόσο μεγάλη ή μεγαλύτερη διαφορά βγήκε ' + th(ex) + ' φορές, ' + pct(ex / R.length) + '.' : 'Μπορεί να τη φτιάξει μόνη της η κλήρωση; Ανακάτεψε τις ετικέτες για να δεις.'), R.length >= 1000 ? 'ok' : '');
    }
    draw();
  }

  /* =====================================================================
     ΚΕΦΑΛΑΙΟ 8 · ΠΡΟΣΟΜΟΙΩΣΗ
     ===================================================================== */
  function hist8(s, C, tot, o) { /* C: πλήθη ανά ακέραιο, o.lo: πρώτη τιμή */
    clear(s); var lo = o.lo || 0, hi = lo + C.length - 1, w = 575 / C.length, mx = Math.max.apply(null, C.concat([1])), tk = Math.max(1, step6(hi - lo)), h0 = o.h || 200; C.forEach(function (c, i) { var h = (h0 - 14) * c / mx; sv('rect', { x: 45 + i * w + w * .06, y: h0 - h, width: w * .88, height: h, fill: o.col ? o.col(lo + i) : COL.blue }, s); if ((lo + i) % tk === 0) txt(s, 45 + (i + .5) * w, h0 + 18, String(lo + i), { s: 12 }); }); seg7(s, 45, h0, 620, h0, COL.ink, 1.5); if (o.m != null) seg7(s, 45 + (o.m - lo + .5) * w, 6, 45 + (o.m - lo + .5) * w, h0, COL.red, 2.5, '5 4'); if (o.t) txt(s, 332, h0 + 36, o.t, { s: 12, c: '#5d6470' });
  }

  /* 8.1 Η πασιέντζα του ρολογιού */
  function PatienceApp(root) {
    var W = 0, N = 0, H = [], last = null, b = bar(root); [[1, 'Παίξε 1 φορά'], [100, '100 φορές'], [10000, '10.000 φορές']].forEach(function (q, i) { btn(b, q[1], null, function () { go(q[0]); }, i ? 'tool-btn' : 'tool-btn on'); }); btn(b, '⟲ Μηδένισε', null, function () { W = N = 0; H = []; last = null; draw(); }); var s = board(640, 320, root, 'Πασιέντζα του ρολογιού'), inf = info(root), LB = ['Κ', 'Α', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q'];
    function play() { var D = []; for (var i = 0; i < 52; i++) D.push(i % 13); D = shuffle(D); var P = []; for (i = 0; i < 13; i++) P.push(D.slice(4 * i, 4 * i + 4)); var c = 0, n = 0; while (P[c].length) { c = P[c].pop(); n++; } return { w: n === 52, n: n, P: P.map(function (p) { return p.length; }) }; }
    function go(m) { for (var i = 0; i < m; i++) { var r = play(); N++; if (r.w) W++; last = m === 1 ? r : null; if (N < 200 || N % Math.ceil(N / 200) === 0) H.push([N, W / N]); } if (H.length > 600) H = H.filter(function (x, i) { return i % 2 === 0 || i > 500; }); draw(); }
    function draw() {
      clear(s); for (var i = 0; i < 13; i++) { var a = (i * 30 - 90) * Math.PI / 180, x = i ? 155 + 120 * Math.cos(a) : 155, y = i ? 158 + 120 * Math.sin(a) : 158, k = last ? last.P[i] : 4; for (var j = 0; j < Math.max(1, k); j++) sv('rect', { x: x - 14 + j * 2, y: y - 18 - j * 2, width: 28, height: 36, rx: 4, fill: k ? '#7a9cc6' : '#fff', stroke: COL.ink, 'stroke-width': 1 }, s); txt(s, x + (k ? 2 * k - 2 : 0), y + 6 - (k ? 2 * k - 2 : 0), LB[i], { s: 15, w: 700, c: k ? '#fff' : COL.ink }); }
      var Y = function (v) { return 275 - 245 * Math.min(1, v / .3); }, X = function (n) { return 370 + 250 * (N > 1 ? Math.log(n) / Math.log(N) : 0); }; grid7(s, 370, 620, Y, [0, .1, .2, .3], function (v) { return pct(v, 0); }); if (H.length > 1) sv('polyline', { points: H.map(function (h) { return X(h[0]).toFixed(1) + ',' + Y(h[1]).toFixed(1); }).join(' '), fill: 'none', stroke: COL.blue, 'stroke-width': 2.2 }, s); if (N >= 1000) seg7(s, 370, Y(1 / 13), 620, Y(1 / 13), COL.red, 2, '5 4'); txt(s, 495, 300, 'πόσο συχνά βγαίνει, όσο παίζω', { s: 12, c: '#5d6470' });
      say(inf, !N ? 'Τέσσερα φύλλα σε κάθε ώρα και τέσσερα στη μέση. Ανοίγω ένα από τη μέση και πάω όπου δείχνει. Στον τέταρτο Κ το παιχνίδι τελειώνει. Πόσο συχνά προλαβαίνω να τα ανοίξω όλα;' : (last ? (last.w ? '✓ Βγήκε! Άνοιξαν και τα 52. ' : 'Κόλλησε. Άνοιξαν ' + last.n + ' φύλλα από τα 52. ') : '') + 'Βγήκε ' + th(W) + (W === 1 ? ' φορά' : ' φορές') + ' στις ' + th(N) + ', ' + pct(W / N) + '.' + (N >= 1000 ? ' Κόκκινη γραμμή: 1 στις 13.' : ''), last && last.w ? 'ok' : ''); root.w8 = [W, N];
    }
    draw();
  }

  /* 8.1 Ποιος υπολογιστής λέει ψέματα; */
  var JG8 = [['πρόσθεσε δύο ζάρια', function () { return 2 + rnd8(6) + rnd8(6); }, 'Σωστό: δύο ανεξάρτητα ζάρια.'], ['διάλεξε έναν αριθμό από 2 ως 12', function () { return 2 + rnd8(11); }, 'Λάθος: όλα τα αθροίσματα έγιναν εξίσου πιθανά.'], ['ρίξε ένα ζάρι και διπλασίασέ το', function () { return 2 * (1 + rnd8(6)); }, 'Λάθος: βγαίνουν μόνο άρτιοι αριθμοί.'], ['πρόσθεσε δύο αριθμούς από 0 ως 6', function () { return rnd8(7) + rnd8(7); }, 'Λάθος: το ζάρι δεν έχει μηδέν, και εδώ βγαίνουν και 0 και 1.']];
  function rnd8(n) { return Math.floor(n * Math.random()); }
  function JudgeApp(root) {
    var O, C, N, open, b = bar(root); btn(b, 'Τρέξε 20 φορές', null, function () { go(20); }, 'tool-btn on'); btn(b, 'Τρέξε 2.000 φορές', null, function () { go(2000); }); btn(b, 'Νέα τετράδα', null, make); var b2 = bar(root); el('span', null, 'Σωστός είναι ο ', b2); 'ΑΒΓΔ'.split('').forEach(function (t, i) { btn(b2, t, null, function () { if (open) return; if (N < 20) return say(inf, 'Τρέξε πρώτα τα προγράμματα.', 'warn'); open = true; draw(); say(inf, (O[i] === 0 ? '✓ Σωστά, με ' + th(N) + ' δοκιμές. ' : '✗ Όχι. ') + O.map(function (o, j) { return 'ΑΒΓΔ'[j] + ': ' + JG8[o][0] + '. ' + JG8[o][2]; }).join(' '), O[i] === 0 ? 'ok' : 'warn'); }); }); var s = board(640, 300, root, 'Τέσσερα προγράμματα'), inf = info(root);
    function make() { O = shuffle([0, 1, 2, 3]); C = O.map(function () { var z = []; for (var i = 0; i <= 12; i++) z.push(0); return z; }); N = 0; open = false; root.o8 = O; draw(); say(inf, 'Τέσσερα προγράμματα λένε ότι προσομοιώνουν το άθροισμα δύο ζαριών. Μόνο ένα το κάνει σωστά. Πόσες δοκιμές χρειάζεσαι για να το βρεις;'); }
    function go(m) { if (open) return; for (var i = 0; i < m; i++) O.forEach(function (o, j) { C[j][JG8[o][1]()]++; }); N += m; draw(); say(inf, th(N) + ' δοκιμές σε κάθε πρόγραμμα. Ποιο σχήμα θα έβγαζαν δύο αληθινά ζάρια;'); }
    function draw() { clear(s); C.forEach(function (c, j) { var x0 = 40 + (j % 2) * 310, y0 = 120 + Math.floor(j / 2) * 148, mx = Math.max.apply(null, c.concat([1])); txt(s, x0 - 18, y0 - 60, 'ΑΒΓΔ'[j], { s: 20, w: 700, c: open && O[j] === 0 ? COL.green : COL.ink }); c.forEach(function (v, k) { var h = 105 * v / mx; sv('rect', { x: x0 + k * 21, y: y0 - h, width: 18, height: h, fill: open && O[j] === 0 ? COL.green : COL.blue }, s); txt(s, x0 + k * 21 + 9, y0 + 15, String(k), { s: 11 }); }); seg7(s, x0 - 3, y0, x0 + 274, y0, COL.ink, 1.5); }); }
    make();
  }

  /* 8.2 Χίλιες φορές στη στιγμή */
  function first6() { var n = 1; while (rnd8(6)) n++; return n; }
  function album8() { var S = {}, n = 0, c = 0; while (c < 6) { var k = rnd8(6); n++; if (!S[k]) { S[k] = 1; c++; } } return n; }
  function run20() { var m = 0, r = 0, l = -1; for (var i = 0; i < 20; i++) { var c = rnd8(2); r = c === l ? r + 1 : 1; l = c; m = Math.max(m, r); } return m; }
  function race8() { var a = 0, b = 0, n = 0; while (a < 5 && b < 5) { rnd8(2) ? a++ : b++; n++; } return n; }
  var SM8 = [['Ζαριές ώσπου να έρθει 6', first6], ['Φακελάκια ώσπου να μαζέψω και τα 6 αυτοκόλλητα', album8], ['Μεγαλύτερη σειρά ίδιων σε 20 ρίψεις νομίσματος', run20], ['Γύροι ώσπου κάποιος από τους δύο να φτάσει τις 5 νίκες', race8]];
  function SimApp(root) {
    var q = 0, D = [], b = bar(root), sel = el('select', null, null, el('label', null, 'Μετρώ: ', b)); SM8.forEach(function (o, i) { el('option', null, o[0], sel).value = i; }); sel.addEventListener('change', function () { q = +sel.value; D = []; draw(); }); var b2 = bar(root); el('span', null, 'Νομίζω, κατά μέσο όρο: ', b2); var i = inp(b2, ';', 60); [[1, 'Παίξε 1'], [30, '30 (μια τάξη)'], [1000, '1.000']].forEach(function (p, j) { btn(b2, p[1], null, function () { for (var k = 0; k < p[0]; k++) D.push(SM8[q][1]()); D = D.slice(-50000); draw(); }, j ? 'tool-btn' : 'tool-btn on'); }); btn(b2, '⟲ Μηδένισε', null, function () { D = []; draw(); }); var s = board(640, 250, root, 'Αποτελέσματα της προσομοίωσης'), inf = info(root);
    function draw() { var hi = Math.max(12, Math.min(40, D.length ? D.reduce(function (a, b) { return Math.max(a, b); }, 0) : 12)), C = []; for (var k = 0; k <= hi; k++) C.push(0); D.forEach(function (x) { C[Math.min(hi, x)]++; }); var m = D.length ? sum6(D) / D.length : null; hist8(s, C, D.length, { m: m == null ? null : Math.min(m, hi), t: hi === 40 ? 'η τελευταία μπάρα: 40 και πάνω' : '' }); var g = num(i.value); root.m8 = m; say(inf, D.length ? (D.length === 1 ? 'Βγήκε ' + D[0] + '. ' : 'Σε ' + th(D.length) + ' παιχνίδια: από ' + D.reduce(function (a, b) { return Math.min(a, b); }) + ' ως ' + D.reduce(function (a, b) { return Math.max(a, b); }) + ', μέσος όρος ' + f2(m) + '. ') + (g != null && D.length >= 30 ? 'Η πρόβλεψή σου απείχε ' + f2(Math.abs(g - m)) + '.' : '') : 'Γράψε πρώτα την πρόβλεψή σου. Μετά παίξε μία φορά, μια τάξη, χίλιες.'); }
    draw();
  }

  /* 8.2 Φιδάκι με πειραγμένο ταμπλό */
  function SnakeApp(root) {
    var J = [[3, 11, 1], [8, 16, 1], [6, 2, 1], [19, 9, 1], [14, 5, 0]], D = [], pos = 0, turn = 0, L = [], b = bar(root); btn(b, 'Ρίξε ζάρι', null, step, 'tool-btn on'); btn(b, 'Παίξε 1.000 παιχνίδια', null, function () { for (var i = 0; i < 1000; i++) D.push(game()); draw(); }); btn(b, '⟲ Από την αρχή', null, function () { D = []; pos = turn = 0; L = []; draw(); }); var b2 = bar(root); J.forEach(function (j) { var c = chk(b2, (j[1] > j[0] ? ' σκάλα ' : ' φίδι ') + j[0] + '→' + j[1], function (v) { j[2] = v ? 1 : 0; D = []; pos = turn = 0; L = []; draw(); }); c.checked = !!j[2]; }); var s = board(640, 190, root, 'Ταμπλό με 20 τετράγωνα'), s2 = board(640, 230, root, 'Πόσους γύρους κρατά το παιχνίδι'), inf = info(root);
    function mv(p) { p = p + 1 + rnd8(6); if (p >= 20) return 20; J.forEach(function (j) { if (j[2] && j[0] === p) p = -j[1]; }); return Math.abs(p); } function game() { var p = 0, n = 0; while (p < 20 && n < 500) { p = mv(p); n++; } return n; } function step() { if (pos >= 20) { pos = turn = 0; L = []; } var o = pos; pos = mv(pos); turn++; L.push(pos); draw(); if (pos >= 20) say(inf, 'Τερμάτισες σε ' + turn + ' γύρους.', 'ok'); }
    function xy(k) { var r = Math.floor((k - 1) / 10), c = (k - 1) % 10; return [48 + 60 * (r ? 9 - c : c), r ? 48 : 138]; }
    function draw() {
      clear(s); for (var k = 1; k <= 20; k++) { var p = xy(k); sv('rect', { x: p[0] - 28, y: p[1] - 30, width: 56, height: 60, fill: k % 2 ? '#f3ead9' : '#e3f1e6', stroke: '#b9ae98' }, s); txt(s, p[0] - 16, p[1] - 14, String(k), { s: 12, w: 700 }); } J.forEach(function (j) { if (!j[2]) return; var a = xy(j[0]), c = xy(j[1]), u = j[1] > j[0]; sv('line', { x1: a[0], y1: a[1] + 4, x2: c[0], y2: c[1] + 4, stroke: u ? COL.green : COL.red, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-opacity': .7 }, s); sv('circle', { cx: c[0], cy: c[1] + 4, r: 7, fill: u ? COL.green : COL.red }, s); }); if (pos) { var z = xy(pos); sv('circle', { cx: z[0] + 12, cy: z[1] + 14, r: 10, fill: COL.violet, stroke: '#fff', 'stroke-width': 2 }, s); }
      var hi = Math.max(15, Math.min(40, D.reduce(function (a, b) { return Math.max(a, b); }, 0))), C = []; for (k = 0; k <= hi; k++) C.push(0); D.forEach(function (x) { C[Math.min(hi, x)]++; }); var m = D.length ? sum6(D) / D.length : null; hist8(s2, C, D.length, { m: m, h: 180, t: 'γύροι ως το τέρμα' }); root.m8 = m; say(inf, D.length ? 'Σε ' + th(D.length) + ' παιχνίδια, μέσος όρος ' + f2(m) + ' γύροι. Βάλε ή βγάλε ένα φίδι και ξαναπαίξε. Πόσο άλλαξε;' : turn ? 'Γύρος ' + turn + ', είσαι στο ' + pos + '.' : 'Πόσους γύρους κρατά ένα παιχνίδι; Παίξε ένα με το χέρι και μετά άφησε τον υπολογιστή να παίξει χίλια.');
    }
    draw();
  }

  /* 8.3 Εμβαδά με βροχή */
  var AR8 = [['Τεταρτοκύκλιο ακτίνας 1', function (x, y) { return x * x + y * y < 1; }, Math.PI / 4], ['Κάτω από την παραβολή y = x²', function (x, y) { return y < x * x; }, 1 / 3], ['Φύλλο: δύο τεταρτοκύκλια', function (x, y) { return x * x + y * y < 1 && (1 - x) * (1 - x) + (1 - y) * (1 - y) < 1; }, Math.PI / 2 - 1], ['Λίμνη χωρίς τύπο', function (x, y) { var a = x - .5, b = y - .5, t = Math.atan2(b, a); return Math.sqrt(a * a + b * b) < .3 + .09 * Math.sin(3 * t) + .06 * Math.cos(5 * t + 1); }, .5 * 2 * Math.PI * (.09 + .0081 / 2 + .0036 / 2)]];
  function AreaApp(root) {
    var q = 0, n = 0, k = 0, P = [], b = bar(root), sel = el('select', null, null, el('label', null, 'Σχήμα: ', b)); AR8.forEach(function (o, i) { el('option', null, o[0], sel).value = i; }); sel.addEventListener('change', function () { q = +sel.value; clr(); }); [100, 1000, 100000].forEach(function (m, i) { btn(b, '+ ' + th(m) + ' σταγόνες', null, function () { go(m); }, i ? 'tool-btn' : 'tool-btn on'); }); btn(b, '⟲ Στέγνωσε', null, clr); var s = board(640, 320, root, 'Τυχαία σημεία σε τετράγωνο'), inf = info(root);
    function clr() { n = k = 0; P = []; draw(); } function go(m) { for (var i = 0; i < m; i++) { var x = Math.random(), y = Math.random(), h = AR8[q][1](x, y); n++; if (h) k++; if (P.length < 2500) P.push([x, y, h]); } draw(); }
    function draw() {
      clear(s); sv('rect', { x: 20, y: 10, width: 300, height: 300, fill: '#fff', stroke: COL.ink }, s); if (!n) for (var i = 0; i < 60; i++) for (var j = 0; j < 60; j++) if (AR8[q][1]((i + .5) / 60, (j + .5) / 60)) sv('rect', { x: 20 + 5 * i, y: 305 - 5 * j, width: 5.2, height: 5.2, fill: '#cfe3ec' }, s); P.forEach(function (p) { sv('circle', { cx: 20 + 300 * p[0], cy: 310 - 300 * p[1], r: 1.7, fill: p[2] ? COL.blue : '#e0b9a0' }, s); });
      if (n) { var f = k / n, e = 1 / Math.sqrt(n), T = AR8[q][2]; [['σταγόνες', th(n)], ['μέσα στο σχήμα', th(k)], ['εμβαδόν περίπου', String(f.toFixed(4)).replace('.', ',')], ['σφάλμα ως', '± ' + String(e.toFixed(4)).replace('.', ',')]].concat(q ? [] : [['π ≈ 4 · εμβαδόν', String((4 * f).toFixed(4)).replace('.', ',')]]).forEach(function (r, i) { txt(s, 350, 60 + i * 44, r[0], { a: 'start', s: 14, c: '#5d6470' }); txt(s, 625, 60 + i * 44, r[1], { a: 'end', s: 19, w: 700 }); }); root.a8 = [f, T]; }
      say(inf, n ? 'Το τετράγωνο έχει εμβαδόν 1, άρα το μέρος των σταγόνων που πέφτει μέσα είναι περίπου το εμβαδόν.' + (n >= 100000 ? ' Ακριβής τιμή: ' + String(AR8[q][2].toFixed(4)).replace('.', ',') + '.' : '') : 'Μάντεψε πρώτα τι μέρος του τετραγώνου πιάνει το σχήμα. Μετά άσε να βρέξει.', n >= 100000 ? 'ok' : '');
    }
    draw();
  }

  /* 8.4 Τυχαίοι περιπατητές */
  function WalkApp(root) {
    var n = 100, W = [], E = [], b = bar(root), sel = el('select', null, null, el('label', null, 'Βήματα: ', b)); [16, 100, 400, 1600].forEach(function (v) { el('option', null, th(v), sel).value = v; }); sel.value = 100; sel.addEventListener('change', function () { n = +sel.value; clr(); }); btn(b, '1 περιπατητής', null, function () { go(1); }, 'tool-btn on'); btn(b, '1.000 περιπατητές', null, function () { go(1000); }); btn(b, '⟲ Μηδένισε', null, clr); var s = board(640, 310, root, 'Διαδρομές τυχαίου περιπάτου'), inf = info(root); function clr() { W = []; E = []; draw(); }
    function go(m) { for (var i = 0; i < m; i++) { var x = 0, A = [0], st = Math.max(1, n / 200); for (var k = 1; k <= n; k++) { x += rnd8(2) ? 1 : -1; if (k % st === 0) A.push(x); } E.push(x); if (m === 1 || i < 25) W.push(A); } W = W.slice(-25); E = E.slice(-20000); draw(); }
    function draw() {
      clear(s); var R = 3.6 * Math.sqrt(n), X = function (t) { return 45 + 400 * t; }, Y = function (v) { return 150 - 138 * Math.max(-1, Math.min(1, v / R)); }, r = Math.sqrt(n); grid7(s, 45, 445, Y, [-3 * r, -2 * r, -r, 0, r, 2 * r, 3 * r]); var d = [1, -1].map(function (g) { var o = []; for (var i = 0; i <= 60; i++) o.push(X(i / 60) + ',' + Y(g * Math.sqrt(n * i / 60))); return o.join(' '); }); d.forEach(function (o) { sv('polyline', { points: o, fill: 'none', stroke: COL.gold, 'stroke-width': 2.5 }, s); }); W.forEach(function (A, j) { var l = j === W.length - 1; sv('polyline', { points: A.map(function (v, i) { return X(i / (A.length - 1)).toFixed(1) + ',' + Y(v).toFixed(1); }).join(' '), fill: 'none', stroke: l ? COL.blue : '#a9c6d6', 'stroke-width': l ? 2.2 : 1 }, s); });
      var B = 24, H = []; for (var i = 0; i < B; i++) H.push(0); E.forEach(function (v) { H[Math.max(0, Math.min(B - 1, Math.floor((1 + v / R) / 2 * B)))]++; }); var mx = Math.max.apply(null, H.concat([1])); H.forEach(function (h, i) { var y = 288 - 276 * (i + 1) / B; sv('rect', { x: 460, y: y + 1, width: 160 * h / mx, height: 276 / B - 2, fill: COL.violet, 'fill-opacity': .7 }, s); }); txt(s, 245, 305, 'βήματα', { s: 12, c: '#5d6470' }); txt(s, 540, 305, 'πού κατέληξαν', { s: 12, c: '#5d6470' });
      if (!E.length) return say(inf, 'Σε κάθε βήμα πάνω ή κάτω, με κλήρο. Μετά από ' + th(n) + ' βήματα, πόσο μακριά θα βρίσκεται; Οι κίτρινες καμπύλες δείχνουν τη ρίζα των βημάτων.'); var a = sum6(E) / E.length, z = Math.sqrt(sum6(E.map(function (v) { return v * v; })) / E.length); root.z8 = z; say(inf, E.length === 1 ? 'Κατέληξε στο ' + f2(E[0]) + '.' : th(E.length) + ' περιπατητές, μέση θέση ' + f2(a) + '. Τυπική απόσταση από την αρχή ' + f2(z) + ', και η ρίζα του ' + th(n) + ' είναι ' + f2(r) + '.', E.length > 1 ? 'ok' : '');
    }
    draw();
  }

  /* 8.4 Ο παίκτης και το καζίνο */
  function RuinApp(root) {
    var a = 10, N = 20, p = 50, W = 0, G = 0, T = 0, L = [], b = bar(root); range(b, 'Ξεκινώ με', 1, 49, 10, function (v) { a = v; clr(); }); range(b, 'σταματώ στα', 2, 50, 20, function (v) { N = v; clr(); }); var sel = el('select', null, null, el('label', null, ' Παιχνίδι: ', b)); [['δίκαιο (50%)', .5], ['ρουλέτα (18 στις 37)', 18 / 37], ['λίγο υπέρ μου (52%)', .52]].forEach(function (o, i) { el('option', null, o[0], sel).value = o[1]; }); p = .5; sel.addEventListener('change', function () { p = +sel.value; clr(); }); var b2 = bar(root); btn(b2, 'Ένα βράδυ', null, function () { go(1); }, 'tool-btn on'); btn(b2, '1.000 βράδια', null, function () { go(1000); }); var s = board(640, 230, root, 'Τα χρήματα του παίκτη'), inf = info(root);
    function clr() { W = G = T = 0; L = []; draw(); } function go(m) { if (a >= N) return draw(); for (var i = 0; i < m; i++) { var x = a, A = [x], t = 0; while (x > 0 && x < N) { x += Math.random() < p ? 1 : -1; t++; if (A.length < 4000) A.push(x); } G++; T += t; if (x === N) W++; if (i >= m - 1) L = A; } draw(); }
    function draw() { clear(s); if (a >= N) return say(inf, 'Ο στόχος πρέπει να είναι μεγαλύτερος από την αρχή.', 'warn'); var Y = function (v) { return 205 - 185 * v / N; }; seg7(s, 45, Y(N), 620, Y(N), COL.green, 2.5); seg7(s, 45, Y(0), 620, Y(0), COL.red, 2.5); [0, a, N].forEach(function (v) { txt(s, 38, Y(v) + 4, String(v), { a: 'end', s: 12 }); }); if (L.length) sv('polyline', { points: L.map(function (v, i) { return (45 + 575 * i / (L.length - 1)).toFixed(1) + ',' + Y(v).toFixed(1); }).join(' '), fill: 'none', stroke: COL.blue, 'stroke-width': 1.8 }, s); txt(s, 332, 224, 'στοιχήματα της μίας μονάδας', { s: 12, c: '#5d6470' }); var r = (1 - p) / p, e = Math.abs(p - .5) < 1e-9 ? a / N : (1 - Math.pow(r, a)) / (1 - Math.pow(r, N)); root.u8 = [G ? W / G : null, e]; say(inf, G ? 'Έφτασε στον στόχο ' + th(W) + (W === 1 ? ' φορά' : ' φορές') + ' στις ' + th(G) + ', ' + pct(W / G) + '. Θεωρία: ' + pct(e) + '. Μέση διάρκεια ' + f2(T / G) + ' στοιχήματα.' : 'Σταματά όταν φτάσει στο ' + N + ' ή όταν μείνει χωρίς τίποτα. Μάντεψε πόσο συχνά τα καταφέρνει.', G >= 1000 ? 'ok' : ''); }
    draw();
  }

  /* 8.5 Ο καιρός δύο καταστάσεων */
  function MarkovApp(root) {
    var a = 80, c = 40, D = null, b = bar(root); range(b, 'μετά από ήλιο, ήλιος (%)', 5, 95, 80, function (v) { a = v; D = null; draw(); }, 5); range(b, 'μετά από βροχή, ήλιος (%)', 5, 95, 40, function (v) { c = v; D = null; draw(); }, 5); btn(b, 'Ζήσε 200 μέρες', null, function () { D = []; var x = 1; for (var i = 0; i < 200; i++) { x = Math.random() < (x ? a : c) / 100 ? 1 : 0; D.push(x); } draw(); }, 'tool-btn on'); var s = board(640, 330, root, 'Αλυσίδα Markov με δύο καταστάσεις'), inf = info(root);
    function draw() {
      clear(s); [[95, '☀ ήλιος', COL.gold], [255, '☂ βροχή', '#8fb8cc']].forEach(function (q) { sv('circle', { cx: q[0], cy: 78, r: 40, fill: q[2], stroke: COL.ink }, s); txt(s, q[0], 83, q[1], { s: 14, w: 700 }); }); function ar(d) { sv('path', { d: d, fill: 'none', stroke: COL.ink, 'stroke-width': 2 }, s); } ar('M128 54Q175 28 222 54'); ar('M222 102Q175 128 128 102'); sv('path', { d: 'M222 54l-11 -1l5 -9z', fill: COL.ink }, s); sv('path', { d: 'M128 102l11 1l-5 9z', fill: COL.ink }, s); ar('M68 48Q50 6 95 38'); ar('M282 48Q300 6 255 38'); txt(s, 175, 32, (100 - a) + '%', { s: 13, w: 700 }); txt(s, 175, 134, c + '%', { s: 13, w: 700 }); txt(s, 40, 26, a + '%', { s: 13, w: 700 }); txt(s, 312, 26, (100 - c) + '%', { s: 13, w: 700 });
      var X = function (t) { return 390 + 18.5 * t; }, Y = function (v) { return 180 - 165 * v; }, st = c / (100 - a + c); grid7(s, 390, 612, Y, [0, .5, 1], function (v) { return pct(v, 0); }); seg7(s, 390, Y(st), 612, Y(st), COL.red, 2, '5 4');[[1, COL.gold], [0, '#5b93b5']].forEach(function (q) { var v = q[0], P = []; for (var t = 0; t <= 12; t++) { P.push([X(t), Y(v)]); v = v * a / 100 + (1 - v) * c / 100; } sv('polyline', { points: P.map(function (p) { return p.join(','); }).join(' '), fill: 'none', stroke: q[1], 'stroke-width': 2.5 }, s); P.forEach(function (p) { sv('circle', { cx: p[0], cy: p[1], r: 3.5, fill: q[1] }, s); }); }); [0, 4, 8, 12].forEach(function (t) { txt(s, X(t), 198, String(t), { s: 12 }); }); txt(s, 501, 214, 'μέρες μετά: πιθανότητα για ήλιο', { s: 12, c: '#5d6470' });
      if (D) D.forEach(function (x, i) { sv('rect', { x: 20 + (i % 50) * 12, y: 236 + Math.floor(i / 50) * 22, width: 11, height: 18, fill: x ? COL.gold : '#5b93b5' }, s); }); root.t8 = st; say(inf, D ? 'Ήλιος ' + sum6(D) + ' μέρες στις 200, ' + pct(sum6(D) / 200) + '. Μακροπρόθεσμα: ' + pct(st) + '.' : 'Κίτρινη: ξεκινώ από ήλιο. Μπλε: ξεκινώ από βροχή. Όπου κι αν ξεκινήσω, καταλήγω στο ' + pct(st) + '.', D ? 'ok' : '');
    }
    draw();
  }

  /* 8.5 Ο τυχαίος σέρφερ */
  function RankApp(root) {
    var NM = ['Α', 'Β', 'Γ', 'Δ', 'Ε'], K = { '0-1': 1, '0-2': 1, '1-2': 1, '2-0': 1, '3-2': 1, '3-4': 1, '4-0': 1 }, V, N, at, b = bar(root); el('span', null, 'Σύνδεσμος από ', b); var f = el('select', null, null, b), g; el('span', null, ' προς ', b); g = el('select', null, null, b); NM.forEach(function (t, i) { el('option', null, t, f).value = i; el('option', null, t, g).value = i; }); g.value = 3; btn(b, 'Βάλε ή βγάλε', null, function () { if (f.value === g.value) return say(inf, 'Διάλεξε δύο διαφορετικές σελίδες.', 'warn'); var k = f.value + '-' + g.value; if (K[k]) delete K[k]; else K[k] = 1; clr(); }); var b2 = bar(root); btn(b2, '1 κλικ', null, function () { go(1); }, 'tool-btn on'); btn(b2, '10.000 κλικ', null, function () { go(10000); }); var s = board(640, 300, root, 'Πέντε σελίδες και οι σύνδεσμοί τους'), inf = info(root), P = [[170, 45], [290, 130], [245, 255], [95, 255], [50, 130]];
    function clr() { V = [0, 0, 0, 0, 0]; N = 0; at = 0; draw(); } function nx(i) { var O = []; for (var j = 0; j < 5; j++) if (K[i + '-' + j]) O.push(j); return !O.length || Math.random() < .15 ? rnd8(5) : O[rnd8(O.length)]; } function go(m) { for (var i = 0; i < m; i++) { at = nx(at); V[at]++; N++; } draw(); }
    function draw() {
      clear(s); Object.keys(K).forEach(function (k) { var i = +k[0], j = +k[2], a = P[i], c = P[j], dx = c[0] - a[0], dy = c[1] - a[1], L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, o = 6, x1 = a[0] + ux * 26 - uy * o, y1 = a[1] + uy * 26 + ux * o, x2 = c[0] - ux * 32 - uy * o, y2 = c[1] - uy * 32 + ux * o; seg7(s, x1, y1, x2, y2, '#7d8590', 2); sv('path', { d: 'M' + (x2 + ux * 8) + ' ' + (y2 + uy * 8) + 'L' + (x2 - uy * 5) + ' ' + (y2 + ux * 5) + 'L' + (x2 + uy * 5) + ' ' + (y2 - ux * 5) + 'Z', fill: '#7d8590' }, s); });
      P.forEach(function (p, i) { sv('circle', { cx: p[0], cy: p[1], r: 23, fill: N && at === i ? COL.gold : '#fff', stroke: COL.ink, 'stroke-width': 2 }, s); txt(s, p[0], p[1] + 6, NM[i], { s: 18, w: 700 }); }); var O = [0, 1, 2, 3, 4].sort(function (x, y) { return V[y] - V[x]; }); O.forEach(function (i, r) { var y = 40 + r * 50, v = N ? V[i] / N : 0; txt(s, 365, y + 6, NM[i], { s: 16, w: 700 }); sv('rect', { x: 385, y: y - 12, width: 180 * v / Math.max(.01, N ? V[O[0]] / N : 1), height: 24, fill: COL.blue }, s); txt(s, 632, y + 5, N ? pct(v) : '', { a: 'end', s: 13 }); }); root.v8 = V; say(inf, N ? th(N) + (N === 1 ? ' κλικ.' : ' κλικ.') + ' Πρώτη στην κατάταξη: ' + NM[O[0]] + '. Βάλε έναν σύνδεσμο από μια δυνατή σελίδα προς την τελευταία και ξαναμέτρησε.' : 'Ένας σέρφερ πατά συνδέσμους στην τύχη. Μία στις επτά φορές περίπου βαριέται και πηγαίνει σε τυχαία σελίδα. Σε ποια θα περάσει τον περισσότερο χρόνο;', N >= 10000 ? 'ok' : '');
    }
    clr();
  }

  /* 8.6 Τι θα γίνει αύριο; */
  function TomorrowApp(root) {
    var KEY = 'sxolika-stoxastika:er8', S = '', b = bar(root); try { S = String(JSON.parse(localStorage.getItem(KEY)) || ''); } catch (e) { } S = S.replace(/[^ΗΒ]/g, '').slice(0, 120); [['☀ Ήλιος', 'Η'], ['☂ Βροχή', 'Β']].forEach(function (q) { btn(b, q[0], null, function () { if (S.length >= 120) return; S += q[1]; save(); }, 'tool-btn on'); }); btn(b, '↶ Αναίρεση', null, function () { S = S.slice(0, -1); save(); }); btn(b, 'Μηδένισε', null, function () { if (S && !window.confirm('Να σβηστούν τα δεδομένα;')) return; S = ''; save(); }); btn(b, 'Παράδειγμα 30 ημερών', null, function () { if (S && !window.confirm('Να αντικατασταθούν τα δεδομένα;')) return; S = 'ΗΗΗΒΒΗΗΗΗΒΗΗΗΗΗΒΒΒΗΗΗΗΒΗΗΗΒΒΗΗ'; save(); }); var s = board(640, 260, root, 'Ημερολόγιο καιρού και πρόγνωση'), t = el('div', 'al-tbl', null, root), inf = info(root);
    function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } draw(); }
    function draw() {
      clear(s); t.innerHTML = ''; for (var i = 0; i < S.length; i++) sv('rect', { x: 20 + (i % 40) * 15, y: 10 + Math.floor(i / 40) * 24, width: 13, height: 20, rx: 2, fill: S[i] === 'Η' ? COL.gold : '#5b93b5' }, s); var C = { 'ΗΗ': 0, 'ΗΒ': 0, 'ΒΗ': 0, 'ΒΒ': 0 }; for (i = 1; i < S.length; i++) C[S[i - 1] + S[i]]++; var h = C['ΗΗ'] + C['ΗΒ'], r = C['ΒΗ'] + C['ΒΒ']; if (S.length < 10 || !h || !r) return say(inf, S.length ? 'Έχω ' + S.length + (S.length === 1 ? ' μέρα' : ' μέρες') + '. Χρειάζομαι τουλάχιστον 10, και από τα δύο είδη.' : 'Σημείωσε κάθε μέρα τι έκανε ο καιρός. Ή ξεκίνα από το παράδειγμα.');
      var a = C['ΗΗ'] / h, c = C['ΒΗ'] / r, st = c / (1 - a + c), v = S[S.length - 1] === 'Η' ? 1 : 0, ok = C['ΗΗ'] + C['ΒΒ'], sun = S.split('Η').length - 1; t.innerHTML = '<table class="spiral-map"><tr><th>σήμερα</th><th>αύριο ήλιος</th><th>αύριο βροχή</th></tr><tr><th>ήλιος</th><td>' + C['ΗΗ'] + ' (' + pct(a, 0) + ')</td><td>' + C['ΗΒ'] + ' (' + pct(1 - a, 0) + ')</td></tr><tr><th>βροχή</th><td>' + C['ΒΗ'] + ' (' + pct(c, 0) + ')</td><td>' + C['ΒΒ'] + ' (' + pct(1 - c, 0) + ')</td></tr></table>';
      txt(s, 20, 104, 'Πρόγνωση για τις επόμενες 7 μέρες: πιθανότητα για ήλιο', { a: 'start', s: 13, w: 700 }); for (i = 1; i <= 7; i++) { v = v * a + (1 - v) * c; if (i === 1) root.f8 = v; var x = 30 + (i - 1) * 86, H = 105 * v; sv('rect', { x: x, y: 232 - H, width: 60, height: H, fill: COL.gold }, s); txt(s, x + 30, 226 - H, pct(v, 0), { s: 13, w: 700 }); txt(s, x + 30, 250, i === 1 ? 'αύριο' : '+' + i, { s: 12 }); } seg7(s, 20, 232 - 105 * st, 620, 232 - 105 * st, COL.red, 2, '5 4');
      say(inf, 'Στις ' + S.length + ' μέρες, ήλιος τις ' + sun + '. Η πρόγνωση «αύριο σαν σήμερα» θα πετύχαινε ' + ok + ' φορές στις ' + (S.length - 1) + ', ' + pct(ok / (S.length - 1)) + '. Κόκκινη γραμμή: πού καταλήγει η πρόγνωση όταν ξεχνά το σήμερα, ' + pct(st) + '.', 'ok');
    }
    draw();
  }

  /* =====================================================================
     ΚΕΦΑΛΑΙΟ 2 · ΔΕΔΟΜΕΝΑ
     ===================================================================== */
  /* 2.1 Ο πίνακας ζωής του Graunt */
  var GR2 = [[0, 100], [6, 64], [16, 40], [26, 25], [36, 16], [46, 10], [56, 6], [66, 3], [76, 1]];
  function GrauntApp(root) {
    var a = 0, c = 2, b = bar(root), O = function (l, v, fn) { var s = el('select', null, null, el('label', null, l + ' ', b)); GR2.forEach(function (g, i) { el('option', null, g[0] ? g[0] + ' ετών' : 'γέννηση', s).value = i; }); s.value = v; s.addEventListener('change', function () { fn(+s.value); draw(); }); }; O('Ζει στην ηλικία:', 0, function (v) { a = v; }); O(' Θα φτάσει ως:', 2, function (v) { c = v; });
    var s = board(640, 250, root, 'Εκατό παιδιά στο Λονδίνο του 1662'), inf = info(root);
    function draw() {
      clear(s); var A = GR2[a][1], Z = GR2[c][1]; for (var i = 0; i < 100; i++) { var x = 30 + (i % 20) * 15.5, y = 28 + Math.floor(i / 20) * 40, k = i < Z && i < A ? COL.blue : i < A ? COL.gold : '#ddd8cc'; sv('circle', { cx: x, cy: y, r: 4.5, fill: k }, s); sv('path', { d: 'M' + (x - 5) + ' ' + (y + 20) + 'v-9q0-5 5-5t5 5v9z', fill: k }, s); }
      var X = function (v) { return 375 + 3.2 * v; }, Y = function (v) { return 205 - 1.85 * v; }; [0, 25, 50, 75, 100].forEach(function (v) { seg7(s, 375, Y(v), 630, Y(v), '#ece7dc', 1); txt(s, 369, Y(v) + 4, String(v), { a: 'end', s: 11 }); }); [0, 20, 40, 60, 80].forEach(function (v) { txt(s, X(v), 222, String(v), { s: 11 }); }); txt(s, 500, 241, 'ηλικία: πόσοι από τους 100 ζουν ακόμη', { s: 11, c: '#5d6470' }); sv('polyline', { points: GR2.concat([[80, 0]]).map(function (g) { return X(g[0]) + ',' + Y(g[1]); }).join(' '), fill: 'none', stroke: COL.ink, 'stroke-width': 2 }, s); GR2.forEach(function (g, i) { sv('circle', { cx: X(g[0]), cy: Y(g[1]), r: i === a || i === c ? 6 : 3.5, fill: i === a ? COL.gold : i === c ? COL.blue : COL.ink }, s); });
      root.g2 = c > a ? Z / A : null; if (c <= a) return say(inf, 'Διάλεξε δεύτερη ηλικία μεγαλύτερη από την πρώτη.', 'warn'); say(inf, 'Από τους 100, στην ' + (GR2[a][0] ? 'ηλικία των ' + GR2[a][0] : 'αρχή') + ' ζουν ' + A + ' και στα ' + GR2[c][0] + ' ζουν ' + Z + '. Άρα φτάνουν εκεί ' + Z + ' στους ' + A + ', ' + pct(Z / A) + '.');
    }
    draw();
  }

  /* 2.1 Ο μέσος πιλότος */
  function AvgManApp(root) {
    var k = 1, P = [], b = bar(root), M = ['ύψος', 'θώρακας', 'χέρι', 'πόδι', 'μέση', 'ώμοι', 'λαιμός', 'παλάμη', 'μηρός', 'πλάτη']; range(b, 'Σε πόσες διαστάσεις;', 1, 10, 1, function (v) { k = v; draw(); }); btn(b, '⟲ Άλλοι 4.000 πιλότοι', null, make); var s = board(640, 210, root, 'Πιλότοι μέσα στο μεσαίο 30%'), inf = info(root);
    function make() { P = []; for (var i = 0; i < 4000; i++) { var g = gauss6(), m = 0; while (m < 10 && Math.abs(.6 * g + .8 * gauss6()) < .3853) m++; P.push(m); } draw(); }
    function draw() { clear(s); var C = [4000]; for (var j = 1; j <= 10; j++) C.push(P.filter(function (m) { return m >= j; }).length); root.m2 = C; for (j = 1; j <= 10; j++) { var h = 130 * Math.sqrt(C[j] / 1300), x = 30 + (j - 1) * 60; sv('rect', { x: x, y: 165 - h, width: 44, height: h, fill: j === k ? COL.gold : j < k ? COL.blue : '#ddd8cc', rx: 3 }, s); txt(s, x + 22, 160 - h, th(C[j]), { s: 13, w: 700 }); txt(s, x + 22, 182, '+ ' + M[j - 1], { s: 11 }); txt(s, x + 22, 198, String(j), { s: 12, c: '#5d6470' }); } say(inf, k === 1 ? 'Στο ύψος, «μέσοι» (στο μεσαίο 30%) είναι ' + th(C[1]) + ' από τους 4.000. Πρόσθεσε διαστάσεις.' : 'Μέσοι και στις ' + k + ' διαστάσεις μαζί: ' + th(C[k]) + ' από τους 4.000. ' + (C[k] === 0 ? 'Κανείς. Το κάθισμα για τον μέσο πιλότο δεν κάνει για κανέναν.' : ''), C[k] === 0 ? 'ok' : ''); }
    make();
  }

  /* 2.2 Από τις ψήφους στην εικόνα */
  function PictoApp(root) {
    var N = ['μήλο', 'μπανάνα', 'πορτοκάλι', 'αχλάδι'], E = ['🍎', '🍌', '🍊', '🍐'], C = [6, 9, 4, 3], K = [COL.red, COL.gold, '#e07b39', COL.green], v = 0, u = 1, H = [], b = bar(root); el('span', null, 'Ψήφισε: ', b); N.forEach(function (n, i) { btn(b, E[i] + ' ' + n, null, function () { if (C[i] < 24) { C[i]++; H.push(i); draw(); } }); }); btn(b, '↶ Αναίρεση', null, function () { if (H.length) { C[H.pop()]--; draw(); } }); btn(b, 'Μηδένισε', null, function () { C = [0, 0, 0, 0]; H = []; draw(); }); var b2 = bar(root), T = ['Εικονόγραμμα', 'Ραβδόγραμμα', 'Κυκλικό'].map(function (t, i) { return btn(b2, t, null, function () { v = i; draw(); }); }), sel = el('select', null, null, el('label', null, ' 1 εικόνα = ', b2)); [1, 2, 4].forEach(function (x) { el('option', null, x === 1 ? '1 ψήφος' : x + ' ψήφοι', sel).value = x; }); sel.addEventListener('change', function () { u = +sel.value; v = 0; draw(); }); var s = board(640, 240, root, 'Οι ψήφοι σε διάγραμμα'), inf = info(root);
    function draw() {
      T.forEach(function (t, i) { t.classList.toggle('on', i === v); }); clear(s); var n = sum6(C), mx = Math.max.apply(null, C);
      if (v === 0) C.forEach(function (c, i) { var y = 40 + i * 55; txt(s, 96, y + 6, N[i], { a: 'end', s: 14 }); for (var j = 0; j * u < c; j++) { var f = Math.min(1, (c - j * u) / u), g = sv('svg', { x: 108 + j * 22, y: y - 14, width: 22 * f, height: 30, viewBox: '0 0 ' + 22 * f + ' 30' }, s); txt(g, 11, 21, E[i], { s: 18 }); } });
      else if (v === 1) { var m = Math.max(5, mx), st = m > 12 ? 4 : m > 6 ? 2 : 1, Y = function (x) { return 200 - 180 * x / m; }; for (var z = 0; z <= m; z += st) { seg7(s, 60, Y(z), 620, Y(z), '#ece7dc', 1); txt(s, 52, Y(z) + 4, String(z), { a: 'end', s: 12 }); } C.forEach(function (c, i) { sv('rect', { x: 95 + i * 135, y: Y(c), width: 80, height: 200 - Y(c), fill: K[i] }, s); txt(s, 135 + i * 135, 220, E[i] + ' ' + N[i], { s: 13 }); }); seg7(s, 60, 200, 620, 200, COL.ink, 1.5); }
      else if (n) { var a = -Math.PI / 2; C.forEach(function (c, i) { var w = 2 * Math.PI * c / n, p = function (t) { return (200 + 95 * Math.cos(t)).toFixed(2) + ' ' + (118 + 95 * Math.sin(t)).toFixed(2); }; if (c === n) sv('circle', { cx: 200, cy: 118, r: 95, fill: K[i] }, s); else if (c) sv('path', { d: 'M200 118L' + p(a) + 'A95 95 0 ' + (w > Math.PI ? 1 : 0) + ' 1 ' + p(a + w) + 'Z', fill: K[i], stroke: '#fff', 'stroke-width': 2 }, s); a += w; sv('rect', { x: 360, y: 40 + i * 42, width: 20, height: 20, fill: K[i] }, s); txt(s, 390, 56 + i * 42, N[i] + ': ' + pct(c / n) + ', γωνία ' + f2(360 * c / n) + '°', { a: 'start', s: 14 }); }); }
      var w = C.map(function (c, i) { return i; }).filter(function (i) { return C[i] === mx; }); say(inf, n ? 'Ψήφοι: ' + n + '. ' + (w.length === 1 ? 'Πρώτο: ' + N[w[0]] + ' με ' + mx + '.' : 'Ισοπαλία στην πρώτη θέση, με ' + mx + ' ψήφους.') + (v === 0 && u > 1 ? ' Κάθε εικόνα αξίζει ' + u + ' ψήφους. Οι κομμένες εικόνες είναι λιγότερες.' : '') : 'Καμία ψήφος ακόμη.');
    }
    draw();
  }

  /* 2.2 Ισοφάρισε τους πύργους */
  function LevelApp(root) {
    var A, h, mv, b = bar(root); btn(b, 'Νέοι πύργοι', null, make, 'tool-btn on'); btn(b, '⟲ Όπως ήταν', null, function () { A = A0.slice(); h = -1; mv = 0; draw(); }); var A0, g = null; el('span', null, ' Θα έχουν όλοι: ', b); var i = inp(b, ';', 50); var s = board(640, 230, root, 'Πύργοι από τουβλάκια'), inf = info(root);
    function make() { var n = 4 + rnd8(2), m = 3 + rnd8(4); do { A0 = []; for (var j = 0; j < n; j++) A0.push(1 + rnd8(9)); } while (sum6(A0) !== n * m || A0.every(function (x) { return x === m; })); A = A0.slice(); root.v2 = A; h = -1; mv = 0; i.value = ''; draw(); }
    function draw() {
      clear(s); root.v2 = A; var n = A.length, w = 600 / n, m = sum6(A) / n, z = A.every(function (x) { return x === m; }); A.forEach(function (c, j) { var x = 20 + w * j + w / 2, g = sv('g', { style: 'cursor:pointer' }, s); sv('rect', { x: x - w / 2 + 4, y: 4, width: w - 8, height: 196, fill: h === j ? '#fff3d6' : '#faf7f0', rx: 6 }, g); for (var k = 0; k < c; k++) sv('rect', { x: x - 26, y: 180 - k * 18, width: 52, height: 16, rx: 3, fill: h === j && k === c - 1 ? COL.gold : COL.blue }, g); txt(g, x, 220, String(c), { s: 16, w: 700 }); g.addEventListener('click', function () { if (h < 0) { if (A[j]) h = j; } else { if (h !== j) { A[h]--; A[j]++; mv++; } h = -1; } draw(); }); });
      if (z) { var v = num(i.value), nd = A0.reduce(function (t, x) { return t + Math.max(0, x - m); }, 0); return say(inf, '✓ Όλοι έχουν ' + m + '. Αυτός είναι ο μέσος όρος. Μετακινήσεις: ' + mv + (mv === nd ? ', οι λιγότερες που γίνονται.' : '. Γίνεται με ' + nd + '.') + (v != null ? (v === m ? ' Το είχες προβλέψει!' : ' Είχες προβλέψει ' + f2(v) + '.') : ''), 'ok'); }
      say(inf, h < 0 ? 'Γράψε την πρόβλεψή σου. Μετά πάτα έναν πύργο για να πάρεις ένα τουβλάκι, και έναν άλλο για να το δώσεις.' : 'Κρατάς ένα τουβλάκι. Πάτα τον πύργο που θα το πάρει.');
    }
    make();
  }

  /* 2.3 Τρία κέντρα */
  function mode2(A) { var C = {}, m = 0; A.forEach(function (x) { C[x] = (C[x] || 0) + 1; m = Math.max(m, C[x]); }); var L = Object.keys(C).filter(function (k) { return C[k] === m; }).map(Number); return m === 1 && A.length > 1 ? [] : L; }
  var CE2 = [['5 τιμές όπου τα τρία κέντρα συμπίπτουν, και δεν είναι όλες ίδιες', function (S, M) { return S.n === 5 && S.min < S.max && S.m === S.med && M.length === 1 && M[0] === S.m; }], ['5 τιμές: διάμεσος 3, μέσος όρος 5', function (S) { return S.n === 5 && S.med === 3 && S.m === 5; }], ['6 τιμές με δύο επικρατούσες', function (S, M) { return S.n === 6 && M.length === 2; }], ['5 τιμές: επικρατούσα 2, διάμεσος 4, μέσος όρος 5', function (S, M) { return S.n === 5 && M.length === 1 && M[0] === 2 && S.med === 4 && S.m === 5; }], ['5 τιμές: μέσος όρος μικρότερος από τη διάμεσο κατά 2', function (S) { return S.n === 5 && S.med - S.m === 2; }]];
  function CentersApp(root) {
    var q = 0, A = [], b = bar(root), sel = el('select', null, null, el('label', null, 'Παραγγελία: ', b)); CE2.forEach(function (o, i) { el('option', null, (i + 1) + '. ' + o[0], sel).value = i; }); sel.addEventListener('change', function () { q = +sel.value; A = []; draw(); }); btn(b, '⟲ Άδειασε', null, function () { A = []; draw(); }); var b2 = bar(root); el('span', null, 'Βάλε: ', b2); for (var i = 0; i <= 12; i++) (function (v) { btn(b2, String(v), null, function () { if (A.length < 12) { A.push(v); draw(); } }); })(i); btn(b2, '↶ Αναίρεση', null, function () { A.pop(); draw(); }); var s = board(640, 215, root, 'Οι τιμές και τα τρία κέντρα'), inf = info(root);
    function draw() { clear(s); var X = axis6(s, 0, 12, 150, 40, 610, 1); if (!A.length) return say(inf, 'Βάλε τιμές με τα κουμπιά. Κόκκινο βέλος: μέσος όρος. Μωβ: διάμεσος. Κίτρινες κουκκίδες: επικρατούσα τιμή.'); var S = st6(A), M = mode2(A), C = {}; A.forEach(function (v) { C[v] = (C[v] || 0) + 1; sv('circle', { cx: X(v), cy: 142 - (C[v] - 1) * Math.min(17, 130 / 12 * 1.4), r: 8, fill: M.indexOf(v) >= 0 ? COL.gold : COL.blue, stroke: '#fff' }, s); }); [[S.m, COL.red, 175, 'μέσος όρος'], [S.med, COL.violet, 193, 'διάμεσος']].forEach(function (r) { var x = X(r[0]); sv('path', { d: 'M' + x + ' ' + (r[2]) + 'l-6 11h12z', fill: r[1] }, s); txt(s, x > 500 ? x - 12 : x + 12, r[2] + 11, r[3] + ' ' + f2(r[0]), { a: x > 500 ? 'end' : 'start', s: 12, c: r[1], w: 700 }); }); var y = CE2[q][1](S, M); say(inf, (y ? '✓ Ακριβώς αυτό ζητήθηκε. ' : '') + 'Πλήθος ' + S.n + ', μέσος όρος ' + f2(S.m) + ', διάμεσος ' + f2(S.med) + ', επικρατούσα ' + (M.length ? M.join(' και ') : 'καμία') + '.', y ? 'ok' : ''); }
    draw();
  }

  /* 2.3 Ποιο κέντρο ταιριάζει; */
  var WH2 = [['Ένα κατάστημα παπουτσιών θέλει να ξέρει ποιο νούμερο να παραγγείλει περισσότερο.', 2, 'Νούμερο 38,67 δεν φτιάχνει κανείς. Χρειάζεται αυτό που ζητούν οι περισσότεροι.'], ['Θέλεις να μάθεις πόσα κερδίζει ένας συνηθισμένος κάτοικος μιας πόλης όπου ζουν και δύο δισεκατομμυριούχοι.', 1, 'Δύο άνθρωποι θα τραβούσαν τον μέσο όρο στα ύψη. Τη διάμεσο δεν την κουνούν.'], ['Ένας φούρνος θέλει να ξέρει πόσο αλεύρι ξοδεύει τη μέρα, για να υπολογίσει τον μήνα.', 0, 'Μέσος όρος επί 30 μέρες δίνει το σύνολο. Με διάμεσο δεν γίνεται.'], ['Η τάξη ψηφίζει χρώμα για τις μπλούζες της εκδρομής.', 2, 'Τα χρώματα δεν προστίθενται ούτε μπαίνουν σε σειρά.'], ['Μια ιστοσελίδα γράφει πόσα λεπτά περιμένει ο πελάτης στη γραμμή. Μερικοί περίμεναν δύο ώρες.', 1, 'Λίγες τεράστιες αναμονές φουσκώνουν τον μέσο όρο. Η διάμεσος λέει: οι μισοί περίμεναν λιγότερο.'], ['Πέντε φίλοι ξόδεψαν διαφορετικά ποσά και θέλουν να τα μοιραστούν ίσα.', 0, 'Ίση μοιρασιά σημαίνει μέσος όρος.']];
  function WhichApp(root) {
    var O = shuffle([0, 1, 2, 3, 4, 5]), k = 0, ok = 0, st = 0, g = el('div', 'kt-goal', null, root), b = bar(root); ['Μέσος όρος', 'Διάμεσος', 'Επικρατούσα'].forEach(function (t, i) { btn(b, t, null, function () { if (st) return; st = 1; var q = WH2[O[k]], y = q[1] === i; if (y) ok++; say(inf, (y ? '✓ ' : '✗ Καλύτερα ' + ['ο μέσος όρος', 'η διάμεσος', 'η επικρατούσα'][q[1]] + '. ') + q[2] + ' Σωστά: ' + ok + ' στα ' + (k + 1) + '.', y ? 'ok' : 'warn'); }); }); btn(b, 'Επόμενη →', null, function () { if (!st) return; k++; if (k === 6) { k = 0; ok = 0; O = shuffle(O); } draw(); }, 'tool-btn on'); var inf = info(root);
    function draw() { st = 0; root.h2 = WH2[O[k]][1]; g.textContent = (k + 1) + ' από 6. ' + WH2[O[k]][0]; say(inf, 'Ποιο κέντρο θα του έλεγες να χρησιμοποιήσει;'); }
    draw();
  }

  /* 2.4 Το ιστόγραμμα και το πλάτος του */
  var HD2 = [['Χρόνοι σε αγώνα 5 χλμ. (λεπτά)', (function () { var o = [], c = [19, 20, 21, 21.5, 22, 22.4, 23, 23.3, 23.8, 24.1, 24.6, 25, 25.2, 25.7, 26.1, 26.4, 26.9, 27.3, 27.6, 28.2, 28.4, 29, 29.5, 30.2, 30.8, 31.5, 32.4, 33.6, 35, 37.2, 39.5, 43]; return o.concat(c); })()], ['Εκρήξεις θερμοπίδακα: λεπτά αναμονής (επινοημένα)', [44, 46, 48, 49, 50, 51, 51, 52, 53, 53, 54, 55, 56, 57, 59, 62, 66, 70, 72, 73, 74, 75, 76, 76, 77, 78, 78, 79, 80, 80, 81, 82, 82, 83, 84, 85, 86, 88, 90, 93]], ['Βαθμοί τάξης (0–100)', [22, 31, 38, 41, 45, 48, 52, 55, 57, 58, 61, 63, 64, 66, 68, 69, 71, 72, 74, 76, 77, 79, 82, 85, 88, 92, 97]]];
  function HistoApp(root) {
    var q = 1, w = 10, o = 0, b = bar(root), sel = el('select', null, null, el('label', null, 'Δεδομένα: ', b)); HD2.forEach(function (d, i) { el('option', null, d[0], sel).value = i; }); sel.value = 1; sel.addEventListener('change', function () { q = +sel.value; draw(); }); var b2 = bar(root); range(b2, 'Πλάτος κλάσης', 1, 50, 10, function (v) { w = v; draw(); }); range(b2, 'Μετακίνηση αρχής', 0, 9, 0, function (v) { o = v; draw(); }); var s = board(640, 250, root, 'Ιστόγραμμα'), t = el('div', 'al-tbl', null, root), inf = info(root);
    function draw() {
      clear(s); var D = HD2[q][1], lo = Math.floor(Math.min.apply(null, D) / 10) * 10, a0 = lo - o * w / 10, hi = Math.max.apply(null, D), n = Math.floor((hi - a0) / w + 1e-9) + 1, C = []; for (var i = 0; i < n; i++) C.push(0); D.forEach(function (x) { C[Math.min(n - 1, Math.floor((x - a0) / w + 1e-9))]++; }); var mx = Math.max.apply(null, C), X = function (v) { return 45 + 575 * (v - a0) / (n * w); }, Y = function (c) { return 195 - 180 * c / mx; }, st = Math.max(1, Math.ceil(mx / 6)); for (var z = 0; z <= mx; z += st) { seg7(s, 45, Y(z), 620, Y(z), '#ece7dc', 1); txt(s, 38, Y(z) + 4, String(z), { a: 'end', s: 12 }); } C.forEach(function (c, i) { sv('rect', { x: X(a0 + i * w), y: Y(c), width: 575 / n, height: 195 - Y(c), fill: COL.blue, 'fill-opacity': .8, stroke: '#fff' }, s); }); seg7(s, 45, 195, 620, 195, COL.ink, 1.5); var e = Math.ceil((n + 1) / 12); for (i = 0; i <= n; i += e) txt(s, X(a0 + i * w), 213, f2(a0 + i * w), { s: 11 }); D.forEach(function (x) { seg7(s, X(x), 222, X(x), 234, COL.red, 1.5); }); root.c2 = C;
      t.innerHTML = n > 10 ? '' : '<table class="spiral-map"><tr><th>κλάση</th>' + C.map(function (c, i) { return '<td>[' + f2(a0 + i * w) + ', ' + f2(a0 + (i + 1) * w) + ')</td>'; }).join('') + '</tr><tr><th>συχνότητα</th>' + C.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr><tr><th>σχετική</th>' + C.map(function (c) { return '<td>' + pct(c / D.length) + '</td>'; }).join('') + '</tr></table>';
      var pk = 0, Z = C.filter(function (c, i) { return c !== C[i - 1]; }); Z.forEach(function (c, i) { if (c > (Z[i - 1] || 0) && c > (Z[i + 1] || 0)) pk++; }); say(inf, D.length + ' τιμές σε ' + n + (n === 1 ? ' κλάση' : ' κλάσεις') + '. ' + (n <= 2 ? 'Τόσο λίγες, που δεν φαίνεται τίποτα.' : n > D.length * .7 ? 'Τόσο πολλές, που βλέπεις μόνο θόρυβο.' : 'Κορυφές: ' + pk + '. Άλλαξε το πλάτος και δες αν μένουν.') + ' Οι κόκκινες γραμμούλες είναι οι ίδιες οι τιμές.');
    }
    draw();
  }

  /* 2.4 Αθροιστική συχνότητα */
  function CumulApp(root) {
    var C = [8, 14, 12, 6], w = 10, x = 20, b = bar(root), r = range(b, 'Ως τη στιγμή (λεπτά)', 0, 40, 20, function (v) { x = v; draw(); }); btn(b, 'Βρες τη διάμεσο', null, function () { x = inv(50); r.value = Math.round(x); r.out.textContent = f2(x); draw(); }); btn(b, 'Βρες το Q₃', null, function () { x = inv(75); r.value = Math.round(x); r.out.textContent = f2(x); draw(); }); var s = board(640, 280, root, 'Πολύγωνο αθροιστικών σχετικών συχνοτήτων'), inf = info(root), F = [0]; C.forEach(function (c) { F.push(F[F.length - 1] + 100 * c / 40); });
    function at(v) { var i = Math.min(3, Math.floor(v / w)); return F[i] + (F[i + 1] - F[i]) * (v - i * w) / w; } function inv(p) { for (var i = 0; i < 4; i++) if (F[i + 1] >= p) return i * w + w * (p - F[i]) / (F[i + 1] - F[i]); }
    function draw() { clear(s); var X = function (v) { return 60 + 13.5 * v; }, Y = function (p) { return 235 - 2.15 * p; }; [0, 25, 50, 75, 100].forEach(function (p) { seg7(s, 60, Y(p), 600, Y(p), '#ece7dc', 1); txt(s, 52, Y(p) + 4, p + '%', { a: 'end', s: 12 }); }); C.forEach(function (c, i) { sv('rect', { x: X(i * w), y: 235 - 2.15 * 100 * c / 40, width: 135, height: 215 * c / 40, fill: '#cfe3ec', stroke: '#fff' }, s); }); [0, 10, 20, 30, 40].forEach(function (v) { txt(s, X(v), 253, String(v), { s: 12 }); }); txt(s, 330, 273, 'λεπτά ως το σχολείο (40 μαθητές)', { s: 12, c: '#5d6470' }); sv('polyline', { points: F.map(function (p, i) { return X(i * w) + ',' + Y(p); }).join(' '), fill: 'none', stroke: COL.blue, 'stroke-width': 3 }, s); var p = at(x); root.u2 = [x, p]; seg7(s, X(x), 235, X(x), Y(p), COL.red, 2, '5 4'); seg7(s, 60, Y(p), X(x), Y(p), COL.red, 2, '5 4'); sv('circle', { cx: X(x), cy: Y(p), r: 6, fill: COL.red }, s); say(inf, 'Ως ' + f2(x) + ' λεπτά κάνει περίπου το ' + f2(p) + '% των μαθητών, δηλαδή ' + f2(p * .4) + ' από τους 40. Πάνω από τόσο το ' + f2(100 - p) + '%.'); }
    draw();
  }

  /* 2.5 Ο κομμένος άξονας */
  function AxisApp(root) {
    var a = 0, y = 60, V = [50, 51, 52, 54], b = bar(root); range(b, 'Ο άξονας αρχίζει από', 0, 49, 0, function (v) { a = v; draw(); }); range(b, 'και φτάνει ως', 55, 200, 60, function (v) { y = v; draw(); }, 5); var s = board(640, 250, root, 'Ραβδόγραμμα με ρυθμιζόμενο άξονα'), inf = info(root);
    function draw() { clear(s); var Y = function (v) { return 205 - 185 * (v - a) / (y - a); }; for (var i = 0; i <= 4; i++) { var v = a + (y - a) * i / 4; seg7(s, 60, Y(v), 610, Y(v), '#ece7dc', 1); txt(s, 52, Y(v) + 4, f2(v), { a: 'end', s: 12 }); } V.forEach(function (v, i) { sv('rect', { x: 95 + i * 130, y: Y(v), width: 80, height: 205 - Y(v), fill: i === 3 ? COL.gold : COL.blue }, s); txt(s, 135 + i * 130, 225, String(2023 + i), { s: 13 }); txt(s, 135 + i * 130, Y(v) - 6, String(v), { s: 13, w: 700 }); }); seg7(s, 60, 205, 610, 205, COL.ink, 1.5); var r = (54 - a) / (50 - a); root.x2 = r; say(inf, 'Αληθινή αύξηση από το 2023 ως το 2026: 8%. Η τελευταία μπάρα μοιάζει ' + (r < 1.5 ? pct(r - 1, 0) + ' ψηλότερη' : f2(r) + ' φορές ψηλότερη') + ' από την πρώτη. ' + (r > 2 ? 'Τίτλος: «Εκτόξευση!»' : y > 120 ? 'Τίτλος: «Στασιμότητα»' : 'Ο τίτλος μπορεί να μείνει ήρεμος.'), r > 2 || y > 120 ? 'warn' : 'ok'); }
    draw();
  }

  /* 2.5 Διπλάσιο ύψος, τετραπλάσιο μελάνι */
  function SizeApp(root) {
    var k = 2, m = 0, b = bar(root); range(b, 'Το δεύτερο είναι … φορές το πρώτο', 1, 3, 2, function (v) { k = v; draw(); }, .5); var T = ['Μεγαλώνω πλάτος και ύψος', 'Μεγαλώνω το εμβαδόν', 'Βάζω πολλά ίδια'].map(function (t, i) { return btn(b, t, null, function () { m = i; draw(); }); }), s = board(640, 230, root, 'Σακιά που συγκρίνονται'), inf = info(root);
    function sack(x, h, c) { var w = h * .8; sv('path', { d: 'M' + (x - w * .3) + ' ' + (210 - h) + 'h' + w * .6 + 'l' + (-w * .1) + ' ' + h * .16 + 'q' + w * .45 + ' ' + h * .2 + ' ' + w * .28 + ' ' + h * .84 + 'h' + (-w * .96) + 'q' + (-w * .17) + ' ' + (-h * .64) + ' ' + w * .28 + ' ' + (-h * .84) + 'z', fill: c, stroke: COL.ink, 'stroke-width': 1.5 }, s); }
    function draw() { T.forEach(function (t, i) { t.classList.toggle('on', i === m); }); clear(s); seg7(s, 30, 210, 610, 210, COL.ink, 1.5); sack(110, 62, COL.blue); txt(s, 110, 226, 'πέρσι', { s: 13 }); if (m < 2) sack(410, 62 * (m ? Math.sqrt(k) : k), COL.gold); else for (var i = 0; i < Math.ceil(k); i++) { var f = Math.min(1, k - i); if (f === 1) sack(300 + i * 90, 62, COL.gold); else { var g = s; s = sv('svg', { x: 0, y: 0, width: 300 + i * 90 - 31 + 62 * f, height: 230, viewBox: '0 0 ' + (300 + i * 90 - 31 + 62 * f) + ' 230' }, g); sack(300 + i * 90, 62, COL.gold); s = g; } } txt(s, 410, 226, 'φέτος', { s: 13 }); say(inf, k === 1 ? 'Ίδια ποσότητα, ίδιο σακί.' : 'Αλήθεια: ' + f2(k) + ' φορές. ' + (m === 0 ? 'Το μάτι βλέπει εμβαδόν ' + f2(k * k) + ' φορές, και αν το φανταστεί γεμάτο, όγκο ' + f2(k * k * k) + ' φορές.' : m === 1 ? 'Το εμβαδόν μεγάλωσε ' + f2(k) + ' φορές, άρα το πλάτος και το ύψος μόνο ' + f2(Math.sqrt(k)) + '. Πιο τίμιο, αλλά δύσκολο στο μάτι.' : 'Τα μετράς. Κανείς δεν μπερδεύεται.'), m ? 'ok' : k > 1 ? 'warn' : ''); }
    draw();
  }

  /* 2.5 Βρες το τέχνασμα */
  var TR2 = ['ο άξονας δεν αρχίζει από το μηδέν', 'τα χρόνια δεν έχουν ίσες αποστάσεις', 'τα ποσοστά ξεπερνούν το 100%', 'δύο άξονες με άλλη κλίμακα', 'λείπουν τα δεδομένα που δεν συμφέρουν', 'καμία, είναι τίμιο'];
  function SpotApp(root) {
    var O = shuffle([0, 1, 2, 3, 4, 5]), k = 0, ok = 0, st = 0, s = board(640, 260, root, 'Ένα διάγραμμα από τις ειδήσεις'), b = bar(root); TR2.forEach(function (t, i) { btn(b, t, null, function () { if (st) return; st = 1; var y = O[k] === i; if (y) ok++; say(inf, (y ? '✓ ' : '✗ Εδώ: ' + TR2[O[k]] + '. ') + W[O[k]] + ' Σωστά: ' + ok + ' στα ' + (k + 1) + '.', y ? 'ok' : 'warn'); }); }); btn(b, 'Επόμενο διάγραμμα →', null, function () { if (!st) return; k++; if (k === 6) { k = 0; ok = 0; O = shuffle(O); } draw(); }, 'tool-btn on'); var inf = info(root);
    var W = ['Από 96 σε 98, αύξηση 2%, μοιάζει τριπλασιασμός.', 'Από το 2000 ως το 2020 πέρασαν είκοσι χρόνια, μετά δύο. Η απότομη άνοδος είναι στην πραγματικότητα αργή.', '45 + 40 + 35 = 120. Μάλλον επιτρέπονταν πολλές απαντήσεις, και τότε το κυκλικό διάγραμμα δεν κάνει.', 'Διαλέγοντας κατάλληλα τις δύο κλίμακες, δύο οποιεσδήποτε γραμμές μπορούν να κολλήσουν.', 'Το διάγραμμα ξεκινά ακριβώς στη χειρότερη χρονιά. Τι γινόταν πριν;', 'Αρχίζει από το μηδέν, ίσα διαστήματα, φαίνεται ποιοι και πόσοι.'];
    function ax(y0, y1, f) { for (var i = 0; i <= 4; i++) { var v = y0 + (y1 - y0) * i / 4; seg7(s, 70, 205 - 40 * i, 590, 205 - 40 * i, '#ece7dc', 1); txt(s, 62, 209 - 40 * i, f2(v) + (f || ''), { a: 'end', s: 12 }); } }
    function bs(V, L, y0, y1) { V.forEach(function (v, i) { var w = 480 / V.length, h = 160 * (v - y0) / (y1 - y0); sv('rect', { x: 95 + i * w, y: 205 - h, width: w * .6, height: h, fill: COL.blue }, s); txt(s, 95 + i * w + w * .3, 224, L[i], { s: 12 }); }); }
    function ln(P, c) { sv('polyline', { points: P.map(function (p) { return p.join(','); }).join(' '), fill: 'none', stroke: c || COL.blue, 'stroke-width': 3 }, s); P.forEach(function (p) { sv('circle', { cx: p[0], cy: p[1], r: 4.5, fill: c || COL.blue }, s); }); }
    function T(t) { txt(s, 320, 22, t, { s: 16, w: 700 }); }
    function draw() {
      st = 0; clear(s); var q = O[k]; root.s2 = q;
      if (q === 0) { T('Εκτόξευση στην ικανοποίηση πελατών!'); ax(95, 99, '%'); bs([96, 97, 98], ['2024', '2025', '2026'], 95, 99); }
      if (q === 1) { T('Ξαφνική άνοδος στους επισκέπτες (χιλιάδες)'); ax(0, 80); ln([[120, 185], [260, 125], [400, 113], [540, 101]]); ['2000', '2020', '2022', '2024'].forEach(function (t, i) { txt(s, 120 + i * 140, 224, t, { s: 12 }); }); }
      if (q === 2) { T('Τι σνακ προτιμούν οι μαθητές'); var a = -Math.PI / 2; [[45, COL.red, 'τοστ 45%'], [40, COL.gold, 'κουλούρι 40%'], [35, COL.green, 'φρούτο 35%']].forEach(function (z, i) { var w = 2 * Math.PI * z[0] / 120, p = function (t) { return (230 + 90 * Math.cos(t)).toFixed(1) + ' ' + (140 + 90 * Math.sin(t)).toFixed(1); }; sv('path', { d: 'M230 140L' + p(a) + 'A90 90 0 0 1 ' + p(a + w) + 'Z', fill: z[1], stroke: '#fff', 'stroke-width': 2 }, s); a += w; sv('rect', { x: 390, y: 90 + i * 34, width: 18, height: 18, fill: z[1] }, s); txt(s, 418, 104 + i * 34, z[2], { a: 'start', s: 14 }); }); }
      if (q === 3) { T('Το τυρί φέρνει διδακτορικά;'); ax(9, 11); [400, 500, 600, 700, 800].forEach(function (v, i) { txt(s, 598, 209 - 40 * i, String(v), { a: 'start', s: 12, c: COL.red }); }); ln([[110, 189], [220, 165], [330, 137], [440, 101], [550, 73]]); ln([[110, 180], [220, 160], [330, 125], [440, 108], [550, 62]], COL.red); ['2000', '2002', '2004', '2006', '2008'].forEach(function (t, i) { txt(s, 110 + i * 110, 224, t, { s: 12 }); }); txt(s, 72, 244, 'τυρί, κιλά ανά άτομο', { a: 'start', s: 12, c: COL.blue }); txt(s, 588, 244, 'διδακτορικά μηχανικών', { a: 'end', s: 12, c: COL.red }); }
      if (q === 4) { T('Η διοίκησή μας μείωσε τις βλάβες, από το 2019 που ήταν οι περισσότερες'); ax(0, 80); bs([72, 58, 49, 45], ['2019', '2020', '2021', '2022'], 0, 80); txt(s, 320, 246, 'Μικρά γράμματα: 2015 ως 2018, στοιχεία κατόπιν αιτήσεως.', { s: 11, c: '#5d6470' }); }
      if (q === 5) { T('Πώς έρχονται στο σχολείο 200 μαθητές'); ax(0, 100); bs([92, 61, 35, 12], ['πόδια', 'λεωφορείο', 'αυτοκίνητο', 'ποδήλατο'], 0, 100); txt(s, 320, 246, 'Απάντησαν όλοι, μία απάντηση ο καθένας.', { s: 11, c: '#5d6470' }); }
      say(inf, 'Διάγραμμα ' + (k + 1) + ' από 6. Ποια πονηριά κρύβει;');
    }
    draw();
  }

  /* 2.6 Ποιοι είμαστε; */
  function WhoApp(root) {
    var KEY = 'sxolika-stoxastika:er2', D; try { D = JSON.parse(localStorage.getItem(KEY)); } catch (e) { } if (!D || typeof D.q !== 'string' || typeof D.v !== 'string') D = { q: 'Γράμματα στο μικρό όνομα', v: '5 6 7 5 8 4 6 6 9 5 7 6 5 10 6 7 4 6 8 5' }; var b = bar(root); el('span', null, 'Ερώτηση: ', b); var q = inp(b, 'τι ρωτήσατε', 300); q.value = D.q; var b1 = bar(root); el('span', null, 'Απαντήσεις: ', b1); var v = inp(b1, 'με κενά ανάμεσα', 470); v.value = D.v; btn(b1, 'Σχεδίασε', null, draw, 'tool-btn on'); [q, v].forEach(function (x) { x.addEventListener('keydown', function (e) { if (e.key === 'Enter') draw(); }); }); var b2 = bar(root); btn(b2, 'Παράδειγμα με λέξεις', null, function () { q.value = 'Αγαπημένη εποχή'; v.value = 'καλοκαίρι άνοιξη καλοκαίρι χειμώνας καλοκαίρι φθινόπωρο άνοιξη καλοκαίρι χειμώνας άνοιξη καλοκαίρι'; draw(); }); btn(b2, 'Παράδειγμα με αριθμούς', null, function () { q.value = 'Γράμματα στο μικρό όνομα'; v.value = '5 6 7 5 8 4 6 6 9 5 7 6 5 10 6 7 4 6 8 5'; draw(); }); var s = board(640, 260, root, 'Διάγραμμα της έρευνας'), inf = info(root);
    function draw() {
      var A = v.value.trim().split(/[\s;]+/).filter(Boolean); if (A.length < 3 || A.length > 200) return say(inf, 'Θέλω από 3 ως 200 απαντήσεις, με κενό ανάμεσά τους. Για δύο λέξεις μαζί βάλε παύλα: ζεστή-σοκολάτα.', 'warn'); var N = A.map(num), isN = N.every(function (x) { return x != null; }); if (!isN && N.some(function (x) { return x != null; })) return say(inf, 'Κάποιες απαντήσεις είναι αριθμοί και κάποιες λέξεις. Τι ακριβώς ρωτήσατε;', 'warn'); try { localStorage.setItem(KEY, JSON.stringify({ q: q.value, v: v.value })); } catch (e) { }
      clear(s); txt(s, 320, 20, q.value.slice(0, 70), { s: 15, w: 700 }); var C = {}, L; (isN ? N : A.map(function (x) { return x.toLowerCase(); })).forEach(function (x) { C[x] = (C[x] || 0) + 1; }); L = Object.keys(C); if (!isN) L.sort(function (a, c) { return C[c] - C[a]; }); var int = isN && N.every(function (x) { return x % 1 === 0; }), R = isN ? st6(N) : null, how;
      if (isN && (!int || R.max - R.min > 16)) { var w0 = (R.max - R.min || 1) / 7, w = [.1, .2, .5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 5000].filter(function (z) { return z >= w0; })[0] || Math.ceil(w0), a = Math.floor(R.min / w) * w, n = Math.floor((R.max - a) / w + 1e-9) + 1, H = []; for (var i = 0; i < n; i++) H.push(0); N.forEach(function (x) { H[Math.floor((x - a) / w + 1e-9)]++; }); plot(H, null, a, w); how = 'Αριθμοί που απλώνονται, άρα ιστόγραμμα με κλάσεις πλάτους ' + f2(w) + '.'; }
      else { if (isN) { L = []; for (var z = R.min; z <= R.max; z++) { L.push(String(z)); C[z] = C[z] || 0; } } if (L.length > 14) return say(inf, 'Βγήκαν ' + L.length + ' διαφορετικές απαντήσεις. Ομαδοποίησέ τες πρώτα.', 'warn'); plot(L.map(function (l) { return C[l]; }), L); how = isN ? 'Λίγες ακέραιες τιμές, άρα ραβδόγραμμα.' : 'Κατηγορίες, άρα ραβδόγραμμα από τη συχνότερη στη σπανιότερη.'; }
      var M = isN ? mode2(N) : L.filter(function (l) { return C[l] === C[L[0]]; }); root.w2 = R ? [R.m, R.med] : M; say(inf, A.length + ' απαντήσεις. ' + how + ' ' + (isN ? 'Μέσος όρος ' + f2(R.m) + ', διάμεσος ' + f2(R.med) + ', επικρατούσα ' + (M.length ? M.map(f2).join(' και ') : 'καμία') + ', από ' + f2(R.min) + ' ως ' + f2(R.max) + '.' : 'Επικρατούσα: ' + M.join(' και ') + '. Μέσος όρος δεν υπάρχει.'), 'ok');
      function plot(V, T, a, w) { var mx = Math.max.apply(null, V), W = 560 / V.length, Y = function (c) { return 215 - 175 * c / mx; }, st = Math.max(1, Math.ceil(mx / 5)); for (var i = 0; i <= mx; i += st) { seg7(s, 55, Y(i), 620, Y(i), '#ece7dc', 1); txt(s, 48, Y(i) + 4, String(i), { a: 'end', s: 12 }); } V.forEach(function (c, i) { sv('rect', { x: 58 + i * W + (T ? W * .12 : 0), y: Y(c), width: T ? W * .76 : W, height: 215 - Y(c), fill: COL.blue, stroke: '#fff' }, s); if (T) txt(s, 58 + (i + .5) * W, 235, T[i].slice(0, Math.max(3, Math.floor(W / 7))), { s: 12 }); }); if (!T) for (i = 0; i <= V.length; i++) txt(s, 58 + i * W, 235, f2(a + i * w), { s: 12 }); seg7(s, 55, 215, 620, 215, COL.ink, 1.5); }
    }
    draw();
  }

  var APPS = { 'al-proof': ProofApp, 'al-ggb': GgbApp, 'al-quiz': QuizApp, 'sx-astr': AstrApp, 'sx-belief': BeliefApp, 'sx-scale-app': ScaleApp, 'sx-bag': BagApp, 'sx-omega': OmegaApp, 'sx-tree': TreeApp, 'sx-list': ListApp, 'sx-sets': SetsApp, 'sx-runs': RunsApp, 'sx-mine': MineApp, 'sx-lcg': LcgApp, 'sx-survey': SurveyApp, 'sx-three': ThreeApp, 'sx-boom': BoomApp, 'sx-tower': TowerApp, 'sx-path': PathApp, 'sx-fill': SlotApp, 'sx-hand': HandApp, 'sx-choose': ChooseApp, 'sx-kind': KindApp, 'sx-anag': AnagApp, 'sx-pascal': PascalApp, 'sx-binom': BinomApp, 'sx-pass': PassApp, 'sx-tally': TallyApp, 'sx-points': PointsApp, 'sx-coinc': CoincApp, 'sx-fair': FairApp, 'sx-line': LineApp, 'sx-tile': TileApp, 'sx-least': LeastApp, 'sx-cond': CondApp, 'sx-urn': UrnTreeApp, 'sx-hyper': HyperApp, 'sx-verdict': VerdictApp, 'sx-neu': NeuApp, 'sx-debt': DebtApp, 'sx-lln': LlnApp, 'sx-cap': CapApp, 'sx-spread': SpreadApp, 'sx-guessp': GuessPApp, 'sx-loaded': LoadedApp, 'sx-ev': EvApp, 'sx-peter': PeterApp, 'sx-sure': SureApp, 'sx-pool': PoolApp, 'sx-galton': GaltonApp, 'sx-regr': RegrApp, 'sx-twodot': TwoDotApp, 'sx-build': BuildApp, 'sx-boxp': BoxApp, 'sx-boxq': BoxQApp, 'sx-sd': SdApp, 'sx-binn': BinNApp, 'sx-clt': CltApp, 'sx-norm': NormApp, 'sx-minute': MinuteApp, 'sx-billiard': BilliardApp, 'sx-bagq': BagQApp, 'sx-samp': SampApp, 'sx-ci': CiApp, 'sx-bayes': BayesApp, 'sx-liner': LineRApp, 'sx-corr': CorrApp, 'sx-cause': CauseApp, 'sx-tea': TeaApp, 'sx-perm': PermApp, 'sx-patience': PatienceApp, 'sx-judge': JudgeApp, 'sx-sim': SimApp, 'sx-snake': SnakeApp, 'sx-area': AreaApp, 'sx-walk': WalkApp, 'sx-ruin': RuinApp, 'sx-markov': MarkovApp, 'sx-rank': RankApp, 'sx-tomorrow': TomorrowApp, 'sx-graunt': GrauntApp, 'sx-avgman': AvgManApp, 'sx-picto': PictoApp, 'sx-level': LevelApp, 'sx-centers': CentersApp, 'sx-which': WhichApp, 'sx-histo': HistoApp, 'sx-cumul': CumulApp, 'sx-axis': AxisApp, 'sx-size': SizeApp, 'sx-spot': SpotApp, 'sx-who': WhoApp };
  window.StoxLab = { cart: cart, OM: OM, RULES: RULES, allS: allS, SLOT: SLOT, share: share, binomIn: binomIn, EVS: EVS, coinP: coinP, hyp: hyp, LINE: LINE, fairCount: fairCount, FAIR: FAIR, KIND: KIND, perms: perms, cnk: cnk, lrun: lrun, rnd: rnd, fake: fake };
  document.addEventListener('DOMContentLoaded', function () {
    Object.keys(APPS).forEach(function (c) { document.querySelectorAll('.' + c).forEach(function (r) { try { APPS[c](r); } catch (e) { r.appendChild(document.createTextNode('Σφάλμα εργαστηρίου: ' + e.message)); if (window.console) console.error(e); } }); });
  });
})();
