/* Σχολική Γεωμετρία · Διαδραστικά εργαλεία της ενότητας 2.5 (Στερεά)
   Προβολέας στερεών, αναπτύγματα που διπλώνουν, κατασκευή με κύβους.
   Απλή τρισδιάστατη σχεδίαση σε SVG (ορθογραφική προβολή, «αλγόριθμος του ζωγράφου»).
   Χρειάζεται το kommatia.js (window.SGKit). */
(function () {
  'use strict';
  var K;
  var D2R = Math.PI / 180;

  /* ---------- τρισδιάστατα βοηθητικά ---------- */
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function mul(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function crs(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function nrm(a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function avg(ps) { var s = [0, 0, 0]; ps.forEach(function (p) { s = add(s, p); }); return mul(s, 1 / ps.length); }
  /* περιστροφή κάμερας: γύρω από τον κατακόρυφο άξονα (yaw) και μετά γύρω από τον x (pitch) */
  function cam(p, yaw, pitch) {
    var cy = Math.cos(yaw), sy = Math.sin(yaw), x = p[0] * cy + p[2] * sy, z = -p[0] * sy + p[2] * cy, y = p[1];
    var cp = Math.cos(pitch), sp = Math.sin(pitch);
    return [x, y * cp - z * sp, y * sp + z * cp];
  }
  function shade(hex, k) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    function c(v) { return Math.max(0, Math.min(255, Math.round(v * k))); }
    return 'rgb(' + c(r) + ',' + c(g) + ',' + c(b) + ')';
  }
  var LIGHT = nrm([-0.4, 0.8, 0.6]);
  /* πίνακες 3×4: [r00 r01 r02 t0 | r10 r11 r12 t1 | r20 r21 r22 t2] */
  var I34 = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
  function ap(M, p) { return [M[0] * p[0] + M[1] * p[1] + M[2] * p[2] + M[3], M[4] * p[0] + M[5] * p[1] + M[6] * p[2] + M[7], M[8] * p[0] + M[9] * p[1] + M[10] * p[2] + M[11]]; }
  function comp(A, B) {
    var o = [];
    for (var r = 0; r < 3; r++) {
      for (var c = 0; c < 3; c++) o.push(A[r * 4] * B[c] + A[r * 4 + 1] * B[4 + c] + A[r * 4 + 2] * B[8 + c]);
      o.push(A[r * 4] * B[3] + A[r * 4 + 1] * B[7] + A[r * 4 + 2] * B[11] + A[r * 4 + 3]);
    }
    return o;
  }
  /* στροφή κατά θ γύρω από άξονα με κατεύθυνση u (μοναδιαίο) που περνά από το a */
  function rotAxis(a, u, th) {
    var c = Math.cos(th), s = Math.sin(th), t = 1 - c, x = u[0], y = u[1], z = u[2];
    var R = [t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, t * z * z + c];
    var ra = [R[0] * a[0] + R[1] * a[1] + R[2] * a[2], R[3] * a[0] + R[4] * a[1] + R[5] * a[2], R[6] * a[0] + R[7] * a[1] + R[8] * a[2]];
    return [R[0], R[1], R[2], a[0] - ra[0], R[3], R[4], R[5], a[1] - ra[1], R[6], R[7], R[8], a[2] - ra[2]];
  }
  function dragRotate(svg, st, redraw) {
    var d = null;
    svg.addEventListener('pointerdown', function (e) {
      if (!K.onTap(e) || e.ktFace) return;
      d = { x: e.clientX, y: e.clientY, yaw: st.yaw, pitch: st.pitch };
      try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ }
    });
    svg.addEventListener('pointermove', function (e) {
      if (!d) return;
      st.yaw = d.yaw + (e.clientX - d.x) * 0.012;
      st.pitch = Math.max(-1.45, Math.min(1.5707, d.pitch + (e.clientY - d.y) * 0.012));
      redraw();
    });
    function up() { d = null; }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
  }

  /* =====================================================================
     1. ΠΡΟΒΟΛΕΑΣ ΣΤΕΡΕΩΝ
     ===================================================================== */
  function prism(base, h, smooth) {
    var n = base.length, V = [], F = [], i;
    base.forEach(function (q) { V.push([q[0], -h / 2, q[1]]); });
    base.forEach(function (q) { V.push([q[0], h / 2, q[1]]); });
    F.push({ v: base.map(function (_, i) { return i; }) });
    F.push({ v: base.map(function (_, i) { return n + i; }) });
    for (i = 0; i < n; i++) F.push({ v: [i, (i + 1) % n, n + (i + 1) % n, n + i], s: smooth ? 1 : 0 });
    return { V: V, F: F };
  }
  function pyramid(base, h, smooth) {
    var n = base.length, V = [], F = [];
    base.forEach(function (q) { V.push([q[0], -h / 2, q[1]]); });
    V.push([0, h / 2, 0]);
    F.push({ v: base.map(function (_, i) { return i; }) });
    for (var i = 0; i < n; i++) F.push({ v: [i, (i + 1) % n, n], s: smooth ? 1 : 0 });
    return { V: V, F: F };
  }
  function ring(n, r, rot) { var o = []; for (var i = 0; i < n; i++) { var a = (rot || 0) + 2 * Math.PI * i / n; o.push([r * Math.cos(a), r * Math.sin(a)]); } return o; }
  function sphere(r) {
    var V = [], F = [], R = 12, S = 24, i, j;
    V.push([0, r, 0]);
    for (i = 1; i < R; i++) for (j = 0; j < S; j++) { var t = Math.PI * i / R, p = 2 * Math.PI * j / S; V.push([r * Math.sin(t) * Math.cos(p), r * Math.cos(t), r * Math.sin(t) * Math.sin(p)]); }
    V.push([0, -r, 0]);
    var bot = V.length - 1;
    function at(i, j) { return 1 + (i - 1) * S + (j % S); }
    for (j = 0; j < S; j++) F.push({ v: [0, at(1, j + 1), at(1, j)], s: 1 });
    for (i = 1; i < R - 1; i++) for (j = 0; j < S; j++) F.push({ v: [at(i, j), at(i, j + 1), at(i + 1, j + 1), at(i + 1, j)], s: 1 });
    for (j = 0; j < S; j++) F.push({ v: [at(R - 1, j), at(R - 1, j + 1), bot], s: 1 });
    return { V: V, F: F };
  }
  var SOLIDS = {
    cube: { t: 'Κύβος', g: function () { return prism([[-1, -1], [1, -1], [1, 1], [-1, 1]], 2); }, c: '#9cc5e3',
      i: '6 έδρες (όλες ίσα τετράγωνα), 12 ακμές, 8 κορυφές. Στέκεται σταθερά, δεν κυλάει.' },
    box: { t: 'Ορθογώνιο παραλληλεπίπεδο', g: function () { return prism([[-1.5, -0.8], [1.5, -0.8], [1.5, 0.8], [-1.5, 0.8]], 1.6); }, c: '#f2cc8f',
      i: '6 έδρες (ορθογώνια, οι απέναντι ίσες), 12 ακμές, 8 κορυφές. Σαν κουτί παπουτσιών ή τούβλο.' },
    tprism: { t: 'Τριγωνικό πρίσμα', g: function () { return prism(ring(3, 1.25, -Math.PI / 2), 2.2); }, c: '#b5d6a7',
      i: '5 έδρες (2 τρίγωνα και 3 ορθογώνια), 9 ακμές, 6 κορυφές. Σαν σκηνή κατασκήνωσης ή σοκολάτα Toblerone.' },
    hprism: { t: 'Εξαγωνικό πρίσμα', g: function () { return prism(ring(6, 1.15, 0), 2.2); }, c: '#c9b8e8',
      i: '8 έδρες (2 εξάγωνα και 6 ορθογώνια), 18 ακμές, 12 κορυφές. Σαν μολύβι πριν το ξύσεις.' },
    pyr: { t: 'Τετραγωνική πυραμίδα', g: function () { return pyramid([[-1.1, -1.1], [1.1, -1.1], [1.1, 1.1], [-1.1, 1.1]], 1.9); }, c: '#e5b3a3',
      i: '5 έδρες (1 τετράγωνο και 4 τρίγωνα), 8 ακμές, 5 κορυφές. Σαν τις πυραμίδες της Αιγύπτου.' },
    tet: { t: 'Τετράεδρο (τριγωνική πυραμίδα)', g: function () { var a = 2.3; return pyramid(ring(3, a / Math.sqrt(3), -Math.PI / 2), a * Math.sqrt(2 / 3)); }, c: '#a8d8d8',
      i: '4 έδρες (όλες τρίγωνα), 6 ακμές, 4 κορυφές. Είναι το στερεό με τις λιγότερες έδρες!' },
    cyl: { t: 'Κύλινδρος', g: function () { return prism(ring(40, 1, 0), 2.2, true); }, c: '#9cc5e3',
      i: '2 επίπεδες έδρες (κύκλοι) και 1 καμπύλη επιφάνεια, 2 κυκλικές ακμές, καμία κορυφή. Κυλάει σε ευθεία γραμμή, αλλά και στέκεται.' },
    cone: { t: 'Κώνος', g: function () { return pyramid(ring(40, 1.1, 0), 2.2, true); }, c: '#f4b183',
      i: '1 επίπεδη έδρα (κύκλος) και 1 καμπύλη επιφάνεια, 1 κυκλική ακμή, 1 κορυφή. Κυλάει γράφοντας κύκλο γύρω από την κορυφή του.' },
    sph: { t: 'Σφαίρα', g: function () { return sphere(1.3); }, c: '#e5989b',
      i: 'Μόνο μία καμπύλη επιφάνεια: καμία επίπεδη έδρα, καμία ακμή, καμία κορυφή. Κυλάει προς κάθε κατεύθυνση.' }
  };

  function SolidApp(root) {
    var VW = 560, VH = 400, S = 95;
    var b1 = K.bar(root), lab = K.el('label', null, 'Στερεό: ', b1), selS = K.el('select', null, null, lab);
    Object.keys(SOLIDS).forEach(function (k) { K.el('option', null, SOLIDS[k].t, selS).value = k; });
    var b2 = K.bar(root);
    K.el('span', 'kt-small', 'Δες το: ', b2);
    var VIEWS = { front: [0, 0, 'από μπροστά'], side: [-Math.PI / 2, 0, 'από το πλάι'], top: [0, Math.PI / 2, 'από πάνω'], iso: [-0.6, 0.45, 'λοξά'] };
    Object.keys(VIEWS).forEach(function (k) { K.btn(b2, cap(VIEWS[k][2]), null, function () { go(VIEWS[k][0], VIEWS[k][1]); }); });
    K.sep(b2);
    var c1 = chk(b2, 'Διάφανο'), c2 = chk(b2, 'Κορυφές'), c3 = chk(b2, 'Γυρίζει μόνο του');
    var svg = K.board(root, VW, VH, 'Τρισδιάστατο στερεό που περιστρέφεται όταν το σέρνεις');
    var inf = K.info(root);
    var st = { yaw: -0.6, pitch: 0.45 }, M, anim = null, spin = null;

    function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
    function chk(p, t) { var l = K.el('label', 'kt-chk', null, p), c = K.el('input', null, null, l); c.type = 'checkbox'; l.appendChild(document.createTextNode(' ' + t)); c.addEventListener('change', function () { if (c === c3) spinner(); draw(); }); return c; }
    function load() {
      M = SOLIDS[selS.value].g();
      var ctr = avg(M.V);
      M.F.forEach(function (f) {
        var p = f.v.map(function (i) { return M.V[i]; }), n = nrm(crs(sub(p[1], p[0]), sub(p[2], p[0])));
        if (dot(n, sub(avg(p), ctr)) < 0) { f.v.reverse(); n = mul(n, -1); }
        f.n = n;
      });
      var E = {};
      M.F.forEach(function (f, fi) { f.v.forEach(function (a, k) { var b = f.v[(k + 1) % f.v.length], key = Math.min(a, b) + '-' + Math.max(a, b); (E[key] = E[key] || { a: a, b: b, f: [] }).f.push(fi); }); });
      M.E = Object.keys(E).map(function (k) { return E[k]; });
      draw();
    }
    function P(q) { return [VW / 2 + q[0] * S, VH / 2 - q[1] * S]; }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fbf8f2' }, svg);
      var sol = SOLIDS[selS.value], tr = c1.checked;
      var CV = M.V.map(function (v) { return cam(v, st.yaw, st.pitch); });
      var faces = M.F.map(function (f) {
        var n = cam(f.n, st.yaw, st.pitch);
        return { f: f, z: avg(f.v.map(function (i) { return CV[i]; }))[2], front: n[2] > 1e-6, lit: Math.max(0, dot(f.n, LIGHT)) };
      });
      faces.sort(function (a, b) { return a.z - b.z; });
      var g = K.mk('g', { 'stroke-linejoin': 'round' }, svg);
      faces.forEach(function (o) {
        if (!o.front && !tr) return;
        var pts = o.f.v.map(function (i) { return P(CV[i]); });
        var col = shade(sol.c, 0.62 + 0.45 * o.lit);
        K.mk('polygon', { points: K.P(pts), fill: col, 'fill-opacity': tr ? 0.28 : 1, stroke: o.f.s ? col : 'none', 'stroke-width': o.f.s ? 0.8 : 0 }, g);
      });
      var front = faces.reduce(function (m, o) { m[M.F.indexOf(o.f)] = o.front; return m; }, {});
      M.E.forEach(function (e) {
        var fr = e.f.map(function (fi) { return front[fi]; }), sm = e.f.every(function (fi) { return M.F[fi].s; });
        var vis = fr.some(function (x) { return x; }), sil = fr.length === 2 && fr[0] !== fr[1];
        if (sm && !sil) return;
        if (!vis && !tr) return;
        var a = P(CV[e.a]), b = P(CV[e.b]);
        K.mk('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#23262b', 'stroke-width': vis ? 2 : 1.3, 'stroke-dasharray': vis ? null : '5 4', 'stroke-linecap': 'round' }, svg);
      });
      if (c2.checked && !/cyl|cone|sph/.test(selS.value)) {
        CV.forEach(function (q) { var p = P(q); K.mk('circle', { cx: p[0], cy: p[1], r: 5.5, fill: '#d1495b', stroke: '#fff', 'stroke-width': 1.5 }, svg); });
      } else if (c2.checked && selS.value === 'cone') { var p = P(CV[CV.length - 1]); K.mk('circle', { cx: p[0], cy: p[1], r: 5.5, fill: '#d1495b', stroke: '#fff', 'stroke-width': 1.5 }, svg); }
      K.txt(svg, 12, VH - 12, 'Σύρε το στερεό για να το γυρίσεις', { 'font-size': 12, fill: '#8a8f98' });
      K.say(inf, sol.t + ': ' + sol.i);
    }
    function go(y, p) {
      if (anim) cancelAnimationFrame(anim);
      var y0 = st.yaw, p0 = st.pitch, t0 = null;
      var dy = ((y - y0) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI;
      function f(ts) { if (t0 == null) t0 = ts; var t = Math.min(1, (ts - t0) / 500), e = t * t * (3 - 2 * t); st.yaw = y0 + dy * e; st.pitch = p0 + (p - p0) * e; draw(); if (t < 1) anim = requestAnimationFrame(f); else anim = null; }
      anim = requestAnimationFrame(f);
    }
    function spinner() {
      if (spin) { cancelAnimationFrame(spin); spin = null; }
      if (!c3.checked) return;
      var last = null;
      function f(ts) { if (!c3.checked || !document.body.contains(svg)) return; if (last != null) { st.yaw += (ts - last) * 0.0006; draw(); } last = ts; spin = requestAnimationFrame(f); }
      spin = requestAnimationFrame(f);
    }
    dragRotate(svg, st, draw);
    selS.addEventListener('change', load);
    load();
  }

  /* =====================================================================
     2. ΑΝΑΠΤΥΓΜΑΤΑ ΠΟΥ ΔΙΠΛΩΝΟΥΝ
     ===================================================================== */
  var CUBE_NETS = [
    [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]],
    [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]], [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]],
    [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [2, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2]],
    [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]]
  ];
  var NOT_NETS = [
    [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]],
    [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [3, 1]],
    [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]],
    [[1, 0], [0, 1], [1, 1], [2, 1], [0, 2], [2, 2]]
  ];
  function sqFaces(cells) { return cells.map(function (c) { return [[c[0], c[1]], [c[0] + 1, c[1]], [c[0] + 1, c[1] + 1], [c[0], c[1] + 1]]; }); }
  /* ---------- γενικό ξεδίπλωμα στερεού ---------- */
  function orientFaces(V, F) {
    var ctr = avg(V);
    F.forEach(function (f) {
      var p = f.v.map(function (i) { return V[i]; }), n = nrm(crs(sub(p[1], p[0]), sub(p[2], p[0])));
      if (dot(n, sub(avg(p), ctr)) < 0) { f.v = f.v.slice().reverse(); n = mul(n, -1); }
      f.n = n;
    });
  }
  function rotVec(v, u, th) { var c = Math.cos(th), s = Math.sin(th); return add(add(mul(v, c), mul(crs(u, v), s)), mul(u, dot(u, v) * (1 - c))); }
  /* parent[i]: ο «γονέας» της έδρας i στο δέντρο του αναπτύγματος (−1 για τη ρίζα) */
  function unfold(V, F, parent) {
    orientFaces(V, F);
    var n = F.length, T = new Array(n), ang = new Array(n), done = new Array(n), root = parent.indexOf(-1);
    T[root] = I34; done[root] = true;
    var changed = true;
    while (changed) {
      changed = false;
      for (var i = 0; i < n; i++) {
        if (done[i] || !done[parent[i]]) continue;
        var p = parent[i], sh = F[i].v.filter(function (v) { return F[p].v.indexOf(v) >= 0; });
        var a = V[sh[0]], b = V[sh[1]], u = nrm(sub(b, a)), th = Math.acos(Math.max(-1, Math.min(1, dot(F[i].n, F[p].n))));
        if (dot(rotVec(F[i].n, u, th), F[p].n) < dot(rotVec(F[i].n, u, -th), F[p].n)) th = -th;
        T[i] = comp(T[p], rotAxis(a, u, th)); ang[i] = Math.abs(th) / D2R; done[i] = true; changed = true;
      }
    }
    var r = F[root].v.map(function (i) { return V[i]; }), o = r[0], e1 = nrm(sub(r[1], r[0])), e3 = F[root].n, e2 = crs(e3, e1);
    var faces = F.map(function (f, i) { return f.v.map(function (vi) { var q = sub(ap(T[i], V[vi]), o); return [dot(q, e1), dot(q, e2)]; }); });
    return { faces: faces, parent: parent, ang: ang, smooth: F.map(function (f) { return !!f.s; }) };
  }
  function chain(n, m) { var par = []; for (var i = 0; i < n; i++) par.push(i < m ? i + 1 : i > m ? i - 1 : -1); return par; }
  /* πρίσμα: έδρες [κάτω, πάνω, πλευρές…] · ανάπτυγμα: «λωρίδα» από πλευρές, βάσεις στη μεσαία */
  function prismNet(base, h, smooth) {
    var M = prism(base, h, smooth), n = base.length, m = Math.floor((n - 1) / 2), ch = chain(n, m).map(function (p) { return p < 0 ? -1 : p + 2; });
    return unfold(M.V, M.F, [2 + m, 2 + m].concat(ch));
  }
  /* πυραμίδα: έδρες [βάση, παράπλευρες…] · «αστέρι» γύρω από τη βάση ή «βεντάλια» (κώνος) */
  function pyramidNet(base, h, smooth, fan) {
    var M = pyramid(base, h, smooth), n = base.length, par;
    if (fan) { var m = Math.floor((n - 1) / 2); par = [1 + m].concat(chain(n, m).map(function (p) { return p < 0 ? -1 : p + 1; })); }
    else { par = [-1]; for (var i = 0; i < n; i++) par.push(0); }
    return unfold(M.V, M.F, par);
  }
  function octaNet() {
    var r = 1.5, V = [[0, r, 0], [0, -r, 0], [r, 0, 0], [0, 0, r], [-r, 0, 0], [0, 0, -r]], F = [], i;
    for (i = 0; i < 4; i++) F.push({ v: [0, 2 + i, 2 + (i + 1) % 4] });
    for (i = 0; i < 4; i++) F.push({ v: [1, 2 + (i + 1) % 4, 2 + i] });
    return unfold(V, F, [1, -1, 1, 2, 0, 1, 2, 3]);
  }
  var SOLID_NETS = {
    cube: { t: 'Κύβος', g: function () { return prismNet([[-1, -1], [1, -1], [1, 1], [-1, 1]], 2); }, i: 'Κύβος: 6 τετράγωνα. Έδρες 6, ακμές 12, κορυφές 8.' },
    box: { t: 'Ορθογώνιο παραλληλεπίπεδο', g: function () { return prismNet([[-1.5, -0.9], [1.5, -0.9], [1.5, 0.9], [-1.5, 0.9]], 1.3); }, i: 'Ορθογώνιο παραλληλεπίπεδο: 6 ορθογώνια, ανά δύο ίσα. Έδρες 6, ακμές 12, κορυφές 8.' },
    tprism: { t: 'Τριγωνικό πρίσμα', g: function () { return prismNet(ring(3, 2 / Math.sqrt(3), -Math.PI / 2), 2.4); }, i: 'Τριγωνικό πρίσμα: 2 τρίγωνα και 3 ορθογώνια. Έδρες 5, ακμές 9, κορυφές 6.' },
    pprism: { t: 'Πενταγωνικό πρίσμα', g: function () { return prismNet(ring(5, 1.2, -Math.PI / 2), 2.2); }, i: 'Πενταγωνικό πρίσμα: 2 πεντάγωνα και 5 ορθογώνια. Έδρες 7, ακμές 15, κορυφές 10.' },
    hprism: { t: 'Εξαγωνικό πρίσμα', g: function () { return prismNet(ring(6, 1.1, 0), 2.2); }, i: 'Εξαγωνικό πρίσμα: 2 εξάγωνα και 6 ορθογώνια. Έδρες 8, ακμές 18, κορυφές 12.' },
    pyr4: { t: 'Τετραγωνική πυραμίδα', g: function () { return pyramidNet([[-1.1, -1.1], [1.1, -1.1], [1.1, 1.1], [-1.1, 1.1]], 1.7); }, i: 'Τετραγωνική πυραμίδα: 1 τετράγωνο και 4 τρίγωνα. Έδρες 5, ακμές 8, κορυφές 5.' },
    tet: { t: 'Τετράεδρο (τριγωνική πυραμίδα)', g: function () { var a = 2.4; return pyramidNet(ring(3, a / Math.sqrt(3), -Math.PI / 2), a * Math.sqrt(2 / 3)); }, i: 'Τετράεδρο: 4 ισόπλευρα τρίγωνα. Έδρες 4, ακμές 6, κορυφές 4.' },
    pyr6: { t: 'Εξαγωνική πυραμίδα', g: function () { return pyramidNet(ring(6, 1.1, 0), 1.6); }, i: 'Εξαγωνική πυραμίδα: 1 εξάγωνο και 6 τρίγωνα. Έδρες 7, ακμές 12, κορυφές 7.' },
    oct: { t: 'Οκτάεδρο', g: octaNet, i: 'Οκτάεδρο: 8 ισόπλευρα τρίγωνα. Έδρες 8, ακμές 12, κορυφές 6. Μοιάζει με δύο πυραμίδες κολλημένες βάση με βάση.' },
    cyl: { t: 'Κύλινδρος', g: function () { return prismNet(ring(40, 0.9, 0), 2.2, true); }, i: 'Κύλινδρος: ένα ορθογώνιο που τυλίγεται σαν ετικέτα κονσέρβας και 2 κύκλοι. Το μήκος του ορθογωνίου είναι ίσο με την περίμετρο του κύκλου!' },
    cone: { t: 'Κώνος', g: function () { return pyramidNet(ring(40, 0.9, 0), 2.2, true, true); }, i: 'Κώνος: ένας κυκλικός τομέας («κομμάτι πίτας») που τυλίγεται σαν χωνάκι και 1 κύκλος.' }
  };

  function NetApp(root) {
    var VW = 600, VH = 440;
    var b1 = K.bar(root), lab = K.el('label', null, 'Ανάπτυγμα: ', b1), selN = K.el('select', null, null, lab);
    var og1 = K.el('optgroup', null, null, selN); og1.label = 'Τα βασικά στερεά';
    Object.keys(SOLID_NETS).forEach(function (k) { K.el('option', null, SOLID_NETS[k].t, og1).value = 's:' + k; });
    var og0 = K.el('optgroup', null, null, selN); og0.label = 'Κύβος: ερευνώ τα αναπτύγματα';
    K.el('option', null, 'Φτιάξε το δικό σου (πάτα τετράγωνα)', og0).value = 'custom';
    K.el('option', null, 'Μάντεψε: γίνεται κύβος;', og0).value = 'quiz';
    CUBE_NETS.forEach(function (_, i) { K.el('option', null, 'Ανάπτυγμα κύβου ' + (i + 1) + ' από 11', og0).value = 'c' + i; });
    var b2 = K.bar(root);
    K.btn(b2, 'Δίπλωσε ▶', null, function () { animate(1); });
    K.btn(b2, 'Ξεδίπλωσε ◀', null, function () { animate(0); });
    var sl = K.el('input', 'kt-range', null, b2); sl.type = 'range'; sl.min = 0; sl.max = 100; sl.value = 0; sl.setAttribute('aria-label', 'Πόσο διπλωμένο');
    sl.addEventListener('input', function () { t = sl.value / 100; draw(); report(); });
    K.btn(b2, '🖨 Τύπωσε το ανάπτυγμα', 'Τυπώνει το ανάπτυγμα με αυτάκια για κόλλημα, για να το κόψεις και να το διπλώσεις', printNet);
    var gQ = K.el('span', 'kt-group', null, b2);
    K.btn(gQ, 'Ναι, γίνεται κύβος', null, function () { guess(true); });
    K.btn(gQ, 'Όχι', null, function () { guess(false); });
    K.btn(gQ, 'Άλλο ανάπτυγμα', null, function () { newQuiz(); });
    var gC = K.el('span', 'kt-group', null, b2);
    K.btn(gC, 'Καθάρισε', null, function () { cells = {}; t = 0; sl.value = 0; build(); });
    var svg = K.board(root, VW, VH, 'Ανάπτυγμα στερεού που διπλώνει σε τρεις διαστάσεις');
    var inf = K.info(root);
    var st = { yaw: -0.5, pitch: 0.95 }, net, t = 0, anim = null, cells = {}, quiz = null, answered = false;
    for (var x = 1; x <= 3; x++) cells[x + ',2'] = 1; cells['2,1'] = 1; cells['2,3'] = 1; cells['4,2'] = 1;

    function mode() { return selN.value; }
    function key(p) { return Math.round(p[0] * 1000) + ':' + Math.round(p[1] * 1000); }
    function build() {
      var m = mode();
      gQ.style.display = m === 'quiz' ? '' : 'none'; gC.style.display = m === 'custom' ? '' : 'none';
      if (m.slice(0, 2) === 's:') { var u = SOLID_NETS[m.slice(2)].g(); net = makeNet(u.faces, u.parent, u.ang, u.smooth); }
      else {
        var c = m === 'custom' ? Object.keys(cells).map(function (k) { return k.split(',').map(Number); }) : m === 'quiz' ? quiz.cells : CUBE_NETS[+m.slice(1)];
        net = makeNet(sqFaces(c), null, null, null);
      }
      draw(); report();
    }
    /* parent == null: δέντρο με αναζήτηση κατά πλάτος, γωνία δίπλωσης 90° */
    function makeNet(faces, parent, ang, smooth) {
      faces = faces.map(function (f) { return K.area(f) < 0 ? f.slice().reverse() : f; });
      var n = faces.length, adj = faces.map(function () { return []; }), i, j;
      smooth = smooth || faces.map(function () { return false; });
      for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) {
        var A = faces[i], B = faces[j];
        A.forEach(function (a, k) {
          var b = A[(k + 1) % A.length];
          B.forEach(function (c, l) { var d = B[(l + 1) % B.length]; if (key(a) === key(d) && key(b) === key(c)) { adj[i].push({ to: j, a: a, b: b, k: k }); adj[j].push({ to: i, a: c, b: d, k: l }); } });
        });
      }
      var par = faces.map(function () { return null; }), order = [], rootI = 0;
      if (parent) {
        rootI = parent.indexOf(-1);
        parent.forEach(function (p, i) { if (p < 0) return; var e = adj[i].filter(function (e) { return e.to === p; })[0]; if (e) par[i] = { p: p, a: e.a, b: e.b }; });
        var seen = {}; seen[rootI] = 1; order.push(rootI); var grow = true;
        while (grow) { grow = false; for (i = 0; i < n; i++) if (!seen[i] && par[i] && seen[par[i].p]) { seen[i] = 1; order.push(i); grow = true; } }
      } else {
        adj.forEach(function (x, i) { if (x.length > adj[rootI].length) rootI = i; });
        var seen2 = {}, q = [rootI]; seen2[rootI] = 1; order.push(rootI);
        while (q.length) { var c = q.shift(); adj[c].forEach(function (e) { if (!seen2[e.to]) { seen2[e.to] = 1; par[e.to] = { p: c, a: e.a, b: e.b }; order.push(e.to); q.push(e.to); } }); }
      }
      // κρυφές ακμές: ανάμεσα σε δύο «καμπύλες» έδρες (λωρίδες κυλίνδρου, κομμάτια κώνου)
      var hide = faces.map(function (f) { return f.map(function () { return false; }); });
      for (i = 0; i < n; i++) adj[i].forEach(function (e) { if (smooth[i] && smooth[e.to]) hide[i][e.k] = true; });
      var ctr = [0, 0], cnt = 0; faces.forEach(function (f) { f.forEach(function (q) { ctr[0] += q[0]; ctr[1] += q[1]; cnt++; }); });
      ctr = [ctr[0] / cnt, ctr[1] / cnt];
      var hinges = faces.map(function (f, i) {
        if (!par[i]) return null;
        var a = [par[i].a[0], 0, par[i].a[1]], b = [par[i].b[0], 0, par[i].b[1]], u = nrm(sub(b, a));
        var c = avg(f.map(function (q) { return [q[0], 0, q[1]]; })), w = sub(c, a), sgn = (u[2] * w[0] - u[0] * w[2]) > 0 ? 1 : -1;
        return { p: par[i].p, a: a, u: u, ang: sgn * (ang ? ang[i] : 90) * D2R };
      });
      var span = 0; faces.forEach(function (f) { f.forEach(function (q) { span = Math.max(span, Math.abs(q[0] - ctr[0]), Math.abs(q[1] - ctr[1])); }); });
      return { faces: faces, order: order, hinges: hinges, hide: hide, connected: order.length === n, ctr: ctr, scale: Math.min(70, 190 / Math.max(1.5, span)) };
    }
    function poses(tt) {
      var M = [];
      net.order.forEach(function (i) { var h = net.hinges[i]; M[i] = h ? comp(M[h.p], rotAxis(h.a, h.u, h.ang * tt)) : I34; });
      return M;
    }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fbf8f2' }, svg);
      var M = poses(t), S = net.scale * (1 + 0.45 * t), c3 = [net.ctr[0], 0, net.ctr[1]], lift = 0.3 * t * 190 / net.scale / 2.2;
      function P(p) { var q = cam(sub(add(p, [0, -lift, 0]), c3), st.yaw, st.pitch); return [VW / 2 + q[0] * S, VH / 2 + 25 - q[1] * S, q[2]]; }
      if (mode() === 'custom' && t === 0) {
        var gg = K.mk('g', null, svg);
        for (var gy = 0; gy < 6; gy++) for (var gx = 0; gx < 6; gx++) (function (gx, gy) {
          var k = gx + ',' + gy; if (cells[k]) return;
          var poly = [[gx, 0, gy], [gx + 1, 0, gy], [gx + 1, 0, gy + 1], [gx, 0, gy + 1]].map(P);
          var e = K.mk('polygon', { points: K.P(poly), fill: '#fff', stroke: '#cccccc', 'stroke-width': 1, style: 'cursor:pointer' }, gg);
          e.addEventListener('pointerdown', function (ev) { ev.ktFace = true; ev.preventDefault(); cells[k] = 1; build(); });
        })(gx, gy);
      }
      var list = net.faces.map(function (f, i) {
        var p3 = f.map(function (q) { return ap(M[i], [q[0], 0, q[1]]); }), pr = p3.map(P);
        var nn = nrm(crs(sub(p3[1], p3[0]), sub(p3[2], p3[0]))), nc = cam(nn, st.yaw, st.pitch);
        return { i: i, pr: pr, z: pr.reduce(function (s, q) { return s + q[2]; }, 0) / pr.length, up: nc[2] < 0, lit: Math.abs(dot(nn, LIGHT)) };
      });
      list.sort(function (a, b) { return a.z - b.z; });
      list.forEach(function (o) {
        var col = shade(o.up ? '#9cc5e3' : '#f6efe1', 0.7 + 0.35 * o.lit), pts = o.pr.map(function (q) { return [q[0], q[1]]; });
        var e = K.mk('polygon', { points: K.P(pts), fill: col, stroke: col, 'stroke-width': 0.8, 'stroke-linejoin': 'round' }, svg);
        var hd = net.hide[o.i], d = '';
        pts.forEach(function (q, k) { if (!hd[k]) { var r = pts[(k + 1) % pts.length]; d += 'M' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + 'L' + r[0].toFixed(1) + ' ' + r[1].toFixed(1); } });
        if (d) K.mk('path', { d: d, stroke: '#3f5466', 'stroke-width': 1.5, 'stroke-linecap': 'round', fill: 'none', 'pointer-events': 'none' }, svg);
        if (mode() === 'custom' && t === 0) {
          e.style.cursor = 'pointer';
          e.addEventListener('pointerdown', function (ev) { ev.ktFace = true; ev.preventDefault(); var f = net.faces[o.i]; var mx = Math.min(f[0][0], f[2][0]), my = Math.min(f[0][1], f[2][1]); delete cells[Math.round(mx) + ',' + Math.round(my)]; build(); });
        }
      });
      K.txt(svg, 12, VH - 12, mode() === 'custom' && t === 0 ? 'Πάτα ένα κουτάκι για να βάλεις ή να βγάλεις τετράγωνο. Σύρε το φόντο για να γυρίσεις.' : 'Σύρε για να γυρίσεις το σχέδιο', { 'font-size': 12, fill: '#8a8f98' });
    }
    function cubeCheck() {
      var M = poses(1), seen = {}, dup = false;
      net.faces.forEach(function (f, i) {
        var c = ap(M[i], avg(f.map(function (q) { return [q[0], 0, q[1]]; }))), k = c.map(function (v) { return Math.round(v * 2); }).join(',');
        if (seen[k]) dup = true; seen[k] = 1;
      });
      return { n: net.faces.length, dup: dup };
    }
    function verdict() {
      var m = mode();
      if (m.slice(0, 2) === 's:') return { ok: true, txt: 'Έκλεισε! ' + SOLID_NETS[m.slice(2)].i };
      if (!net.connected) return { ok: false, txt: 'Τα τετράγωνα πρέπει να ενώνονται πλευρά με πλευρά, σε ένα κομμάτι.' };
      var r = cubeCheck();
      if (r.n === 6 && !r.dup) return { ok: true, txt: 'Κλείνει! Είναι ανάπτυγμα κύβου: οι 6 έδρες πήγαν η καθεμιά σε άλλη θέση.' };
      if (r.n === 5 && !r.dup) return { ok: true, txt: 'Έγινε κουτί χωρίς καπάκι! Με 5 τετράγωνα (ένα πεντόμινο, όπως στην ενότητα 2.3) φτιάχνεται ανοιχτό κουτί.' };
      if (r.dup) return { ok: false, txt: 'Δεν κλείνει: δύο έδρες πέφτουν η μία πάνω στην άλλη, και μία πλευρά του κύβου μένει ανοιχτή. Δεν είναι ανάπτυγμα κύβου.' };
      return { ok: false, txt: 'Ο κύβος έχει 6 έδρες: χρειάζονται 6 τετράγωνα (ή 5 για κουτί χωρίς καπάκι). Τώρα έχεις ' + r.n + '.' };
    }
    function report() {
      var m = mode();
      if (m === 'quiz' && !answered) { K.say(inf, 'Κοίτα το ανάπτυγμα χωρίς να το διπλώσεις. Αν το κόψεις και το διπλώσεις, θα γίνει κύβος; Πάτα «Ναι» ή «Όχι».'); return; }
      if (t < 0.999) {
        if (m.slice(0, 2) === 's:') K.say(inf, 'Ανάπτυγμα: ' + SOLID_NETS[m.slice(2)].t.toLowerCase() + '. Από ποια σχήματα αποτελείται; Μάντεψε τι θα γίνει και πάτα «Δίπλωσε», ή σύρε τη μπάρα.');
        else K.say(inf, m === 'custom' ? 'Φτιάξε ένα σχήμα από 6 τετράγωνα και πάτα «Δίπλωσε». Θα κλείσει κύβος; (Με 5 τετράγωνα δοκίμασε για κουτί χωρίς καπάκι.)' : 'Πάτα «Δίπλωσε» ή σύρε τη μπάρα για να δεις το ανάπτυγμα να διπλώνει.');
        return;
      }
      var v = verdict(); K.say(inf, v.txt, v.ok ? 'ok' : 'warn');
    }
    function animate(to) {
      if (anim) cancelAnimationFrame(anim);
      var from = t, t0 = null, dur = 1600 * Math.abs(to - from) + 1;
      function f(ts) { if (t0 == null) t0 = ts; var u = Math.min(1, (ts - t0) / dur), e = u * u * (3 - 2 * u); t = from + (to - from) * e; sl.value = Math.round(t * 100); draw(); if (u < 1) anim = requestAnimationFrame(f); else { anim = null; report(); } }
      anim = requestAnimationFrame(f);
    }
    function newQuiz() {
      var good = Math.random() < 0.5, list = good ? CUBE_NETS : NOT_NETS, c = list[Math.floor(Math.random() * list.length)];
      var rot = Math.floor(Math.random() * 4), flip = Math.random() < 0.5;
      c = c.map(function (q) { var x = flip ? -q[0] : q[0], y = q[1]; for (var r = 0; r < rot; r++) { var tx = -y; y = x; x = tx; } return [x, y]; });
      var mx = Math.min.apply(null, c.map(function (q) { return q[0]; })), my = Math.min.apply(null, c.map(function (q) { return q[1]; }));
      quiz = { cells: c.map(function (q) { return [q[0] - mx, q[1] - my]; }), good: good };
      answered = false; t = 0; sl.value = 0; build();
    }
    function guess(g) {
      if (answered) return; answered = true;
      var ok = g === quiz.good;
      animate(1);
      setTimeout(function () { var v = verdict(); K.say(inf, (ok ? 'Σωστά! ' : 'Όχι αυτή τη φορά. ') + v.txt, ok ? 'ok' : 'warn'); }, 1700);
    }
    /* εκτύπωση: γραμμές κοπής (συνεχείς), διπλώσεις (διακεκομμένες), αυτάκια για κόλλημα */
    function printNet() {
      var F = net.faces, M = poses(1), xs = [], ys = [];
      F.forEach(function (f) { f.forEach(function (q) { xs.push(q[0]); ys.push(q[1]); }); });
      var x0 = Math.min.apply(null, xs), y0 = Math.min.apply(null, ys), w = Math.max.apply(null, xs) - x0, h = Math.max.apply(null, ys) - y0;
      var land = w > h, W = land ? 260 : 180, H = land ? 180 : 260, k = Math.min((W - 24) / w, (H - 24) / h, 26);
      function X(q) { return [(q[0] - x0) * k + 12, (q[1] - y0) * k + 12]; }
      var hinge = {}, edges = [];
      net.hinges.forEach(function (hg, i) { if (hg) { var a = [hg.a[0], hg.a[2]]; hinge[i + '|' + key(a)] = 1; } });
      F.forEach(function (f, i) {
        f.forEach(function (a, j) {
          var b = f[(j + 1) % f.length], shared = false;
          F.forEach(function (g, m) { if (m === i) return; g.forEach(function (c, l) { var d = g[(l + 1) % g.length]; if (key(a) === key(d) && key(b) === key(c)) shared = true; }); });
          var a3 = ap(M[i], [a[0], 0, a[1]]), b3 = ap(M[i], [b[0], 0, b[1]]);
          edges.push({ a: a, b: b, shared: shared, hidden: net.hide[i][j], a3: a3, b3: b3 });
        });
      });
      function same(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 1e-3; }
      var tabbed = {}, s = '';
      edges.forEach(function (e, i) {
        var A = X(e.a), B = X(e.b);
        if (e.shared) { if (!e.hidden) s += '<line x1="' + A[0].toFixed(2) + '" y1="' + A[1].toFixed(2) + '" x2="' + B[0].toFixed(2) + '" y2="' + B[1].toFixed(2) + '" stroke="#555" stroke-width=".3" stroke-dasharray="2 1.2"/>'; return; }
        s += '<line x1="' + A[0].toFixed(2) + '" y1="' + A[1].toFixed(2) + '" x2="' + B[0].toFixed(2) + '" y2="' + B[1].toFixed(2) + '" stroke="#000" stroke-width=".4"/>';
        if (tabbed[i]) return;
        var mate = -1;
        edges.forEach(function (o, j) { if (j !== i && !o.shared && mate < 0 && ((same(o.a3, e.b3) && same(o.b3, e.a3)) || (same(o.a3, e.a3) && same(o.b3, e.b3)))) mate = j; });
        if (mate < 0) return;
        tabbed[i] = tabbed[mate] = 1;
        var dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), th = Math.min(6, L * 0.35), nx = dy / L * th, ny = -dx / L * th, sh = Math.min(0.25, th / L);
        var p1 = [A[0] + dx * sh + nx, A[1] + dy * sh + ny], p2 = [B[0] - dx * sh + nx, B[1] - dy * sh + ny];
        s += '<polygon points="' + [A, p1, p2, B].map(function (q) { return q[0].toFixed(2) + ',' + q[1].toFixed(2); }).join(' ') + '" fill="#eee" stroke="#000" stroke-width=".3"/>';
      });
      var faces = F.map(function (f) { return '<polygon points="' + f.map(function (q) { var p = X(q); return p[0].toFixed(2) + ',' + p[1].toFixed(2); }).join(' ') + '" fill="#e3eef6" stroke="none"/>'; }).join('');
      var title = mode().slice(0, 2) === 's:' ? 'Ανάπτυγμα: ' + SOLID_NETS[mode().slice(2)].t.toLowerCase() : 'Ανάπτυγμα από τετράγωνα';
      var svgS = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + 'mm" height="' + H + 'mm" viewBox="0 0 ' + W + ' ' + H + '">' + faces + s +
        '<text x="12" y="' + (H - 4) + '" font-family="Segoe UI, Arial, sans-serif" font-size="3.2" fill="#555">Κόψε στις συνεχείς γραμμές · δίπλωσε στις διακεκομμένες · κόλλησε τα γκρίζα αυτάκια</text></svg>';
      K.printSVG(svgS, title);
    }
    dragRotate(svg, st, draw);
    selN.addEventListener('change', function () { t = 0; sl.value = 0; if (mode() === 'quiz') newQuiz(); else build(); });
    quiz = { cells: CUBE_NETS[0], good: true };
    build();
  }

  /* =====================================================================
     3. ΚΑΤΑΣΚΕΥΕΣ ΜΕ ΚΥΒΟΥΣ (τρισδιάστατες, με ελεύθερη περιστροφή)
     ===================================================================== */
  var CHALLENGES = [
    { t: 'Σκαλοπάτια', h: [[1, 2, 3], [1, 2, 3]] },
    { t: 'Πύργος με αυλή', h: [[1, 1, 1], [1, 3, 1], [1, 1, 1]] },
    { t: 'Γωνία', h: [[2, 1, 1], [1, 0, 0], [1, 0, 0]] },
    { t: 'Κάστρο', h: [[2, 1, 2], [1, 0, 1], [2, 1, 2]] },
    { t: 'Γέφυρα', h: [[2, 0, 2], [2, 0, 2]] },
    { t: 'Πυραμίδα', h: [[1, 1, 1], [1, 2, 1], [1, 1, 1]] }
  ];
  var CUBE_COLS = ['#7fb0d6', '#e07a5f', '#81b29a', '#f2c14e', '#9d7cc1'];
  var DIRS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  function CubeApp(root) {
    var VW = 600, VH = 460;
    var b1 = K.bar(root), lab = K.el('label', null, 'Τρόπος: ', b1), selM = K.el('select', null, null, lab);
    K.el('option', null, 'Ελεύθερη κατασκευή', selM).value = 'free';
    CHALLENGES.forEach(function (c, i) { K.el('option', null, 'Πρόκληση: ' + c.t, selM).value = 'ch' + i; });
    var bAdd = K.btn(b1, '＋ Πρόσθεσε', 'Πάτα μια έδρα ή το δάπεδο για να βάλεις κύβο', function () { erase = false; paint(); });
    var bDel = K.btn(b1, '－ Αφαίρεσε', 'Πάτα έναν κύβο για να τον βγάλεις', function () { erase = true; paint(); });
    var sw = CUBE_COLS.map(function (c, i) { var b = K.btn(b1, '', 'Χρώμα κύβου', function () { col = i; erase = false; paint(); }, 'tool-btn kt-swatch'); b.style.background = c; return b; });
    K.btn(b1, 'Αναίρεση ↶', null, function () { if (hist.length) { vox = JSON.parse(hist.pop()); draw(); } });
    K.btn(b1, 'Άδειασε', null, function () { push(); vox = {}; draw(); });
    var b2 = K.bar(root);
    function num(label, min, max, val) { var l = K.el('label', null, label + ' ', b2), s = K.el('select', null, null, l); for (var i = min; i <= max; i++) K.el('option', null, String(i), s).value = i; s.value = val; s.addEventListener('change', resize); return s; }
    var sX = num('Πλάτος', 2, 10, 5), sZ = num('Βάθος', 2, 10, 5), sY = num('Μέγιστο ύψος', 2, 8, 5);
    K.sep(b2);
    var VIEWS = [['Μπροστά', 0, 0.02], ['Δεξιά', -Math.PI / 2, 0.02], ['Πάνω', 0, Math.PI / 2 - 0.001], ['Λοξά', -0.7, 0.6]];
    VIEWS.forEach(function (v) { K.btn(b2, v[0], 'Δες την κατασκευή ' + v[0].toLowerCase(), function () { go(v[1], v[2]); }); });
    K.btn(b2, '⟲', 'Γύρνα 90°', function () { go(cam0.yaw - Math.PI / 2, cam0.pitch); });
    K.btn(b2, '⟳', 'Γύρνα 90°', function () { go(cam0.yaw + Math.PI / 2, cam0.pitch); });
    var cN = K.el('label', 'kt-chk', null, b2), chkN = K.el('input', null, null, cN); chkN.type = 'checkbox'; cN.appendChild(document.createTextNode(' Αριθμοί στην κάτοψη'));
    chkN.addEventListener('change', function () { views(); });
    var wrap = K.el('div', 'kt-cubes', null, root);
    var svg = K.mk('svg', { viewBox: '0 0 ' + VW + ' ' + VH, 'class': 'kt-board', role: 'img', 'aria-label': 'Κατασκευή με κύβους που γυρίζει ελεύθερα' }); wrap.appendChild(svg);
    var side = K.el('div', 'kt-views', null, wrap);
    var vMine = K.el('div', null, null, side), vGoal = K.el('div', null, null, side);
    var inf = K.info(root);
    var b3 = K.bar(root); K.exportBar(b3, function () { return svg; }, 'kataskevi.png', 'Η κατασκευή μου με κύβους');
    var NX, NZ, NY, vox = {}, hist = [], erase = false, col = 0, cam0 = { yaw: -0.7, pitch: 0.6 }, anim = null;

    function paint() { bAdd.classList.toggle('on', !erase); bDel.classList.toggle('on', erase); sw.forEach(function (b, i) { b.classList.toggle('on', !erase && i === col); }); }
    function push() { hist.push(JSON.stringify(vox)); if (hist.length > 60) hist.shift(); }
    function kk(x, y, z) { return x + ',' + y + ',' + z; }
    function resize() {
      NX = +sX.value; NZ = +sZ.value; NY = +sY.value;
      Object.keys(vox).forEach(function (k) { var p = k.split(',').map(Number); if (p[0] >= NX || p[1] >= NY || p[2] >= NZ) delete vox[k]; });
      draw();
    }
    function go(yaw, pitch) {
      if (anim) cancelAnimationFrame(anim);
      var y0 = cam0.yaw, p0 = cam0.pitch, t0 = null;
      function f(ts) { if (t0 == null) t0 = ts; var t = Math.min(1, (ts - t0) / 450), e = t * t * (3 - 2 * t); cam0.yaw = y0 + (yaw - y0) * e; cam0.pitch = p0 + (pitch - p0) * e; draw(); if (t < 1) anim = requestAnimationFrame(f); else anim = null; }
      anim = requestAnimationFrame(f);
    }
    function proj() {
      var ctr = [NX / 2, Math.min(NY, 3) * 0.4, NZ / 2], d = Math.hypot(NX, NZ), S = Math.min(VW * 0.82 / d, VH * 0.82 / Math.max(d * Math.sin(Math.max(cam0.pitch, 0.3)) + NY * Math.cos(cam0.pitch), 2));
      S = Math.min(S, 70);
      return function (p) { var q = cam(sub(p, ctr), cam0.yaw, cam0.pitch); return [VW / 2 + q[0] * S, VH / 2 - q[1] * S, q[2]]; };
    }
    function draw() {
      K.clear(svg);
      K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fbf8f2' }, svg);
      var P = proj(), x, z;
      // δάπεδο
      var floor = K.mk('g', null, svg);
      for (x = 0; x < NX; x++) for (z = 0; z < NZ; z++) (function (x, z) {
        var pts = [[x, 0, z], [x + 1, 0, z], [x + 1, 0, z + 1], [x, 0, z + 1]].map(P);
        var e = K.mk('polygon', { points: K.P(pts.map(function (q) { return [q[0], q[1]]; })), fill: (x + z) % 2 ? '#efefef' : '#e4e4e4', stroke: '#c4c4c4', 'stroke-width': 0.8, style: 'cursor:pointer' }, floor);
        e.addEventListener('pointerdown', function (ev) { ev.ktTarget = { floor: [x, z] }; });
      })(x, z);
      var f1 = P([0, 0, NZ]), f2 = P([NX, 0, NZ]), fl = P([NX / 2, 0, NZ + 0.55]);
      K.mk('line', { x1: f1[0], y1: f1[1], x2: f2[0], y2: f2[1], stroke: '#b3261e', 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
      K.txt(svg, fl[0], fl[1] + 4, 'ΜΠΡΟΣΤΑ', { 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#b3261e' });
      // κύβοι, από τον πιο μακρινό στον πιο κοντινό
      var list = Object.keys(vox).map(function (k) { var p = k.split(',').map(Number); return { p: p, c: vox[k], z: P([p[0] + 0.5, p[1] + 0.5, p[2] + 0.5])[2] }; });
      list.sort(function (a, b) { return a.z - b.z; });
      list.forEach(function (o) {
        var p = o.p;
        DIRS.forEach(function (d, di) {
          if (vox[kk(p[0] + d[0], p[1] + d[1], p[2] + d[2])] != null) return;
          var nc = cam(d, cam0.yaw, cam0.pitch); if (nc[2] <= 1e-6) return;
          var ax = d[0] ? 0 : d[1] ? 1 : 2, s = d[ax] > 0 ? 1 : 0, u = (ax + 1) % 3, v = (ax + 2) % 3, corners = [[0, 0], [1, 0], [1, 1], [0, 1]].map(function (c) { var q = p.slice(); q[ax] += s; q[u] += c[0]; q[v] += c[1]; return q; });
          var pts = corners.map(P).map(function (q) { return [q[0], q[1]]; });
          var e = K.mk('polygon', { points: K.P(pts), fill: shade(CUBE_COLS[o.c] || CUBE_COLS[0], 0.62 + 0.45 * Math.max(0, dot(d, LIGHT))), stroke: '#2f4a5f', 'stroke-width': 1.1, 'stroke-linejoin': 'round', style: 'cursor:pointer' }, svg);
          e.addEventListener('pointerdown', function (ev) { ev.ktTarget = { cube: p, dir: d }; });
        });
      });
      K.txt(svg, 10, VH - 10, 'Σύρε για να γυρίσεις την κατασκευή · πάτα για να βάλεις ή να βγάλεις κύβο', { 'font-size': 12, fill: '#8a8f98', 'data-noexp': '1' });
      views();
      status();
    }
    // πάτημα (χωρίς σύρσιμο) = ενέργεια · σύρσιμο = περιστροφή
    var pd = null;
    svg.addEventListener('pointerdown', function (e) {
      if (!K.onTap(e)) return; e.preventDefault();
      pd = { x: e.clientX, y: e.clientY, yaw: cam0.yaw, pitch: cam0.pitch, target: e.ktTarget || null, moved: false };
      try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ }
    });
    svg.addEventListener('pointermove', function (e) {
      if (!pd) return;
      var dx = e.clientX - pd.x, dy = e.clientY - pd.y;
      if (!pd.moved && Math.hypot(dx, dy) < 6) return;
      pd.moved = true;
      cam0.yaw = pd.yaw + dx * 0.01; cam0.pitch = Math.max(0.02, Math.min(Math.PI / 2 - 0.001, pd.pitch + dy * 0.01));
      draw();
    });
    function up() {
      if (!pd) return;
      var t = pd.target, moved = pd.moved; pd = null;
      if (moved || !t) return;
      if (erase) { if (t.cube) { push(); delete vox[kk(t.cube[0], t.cube[1], t.cube[2])]; draw(); } return; }
      var q = t.floor ? [t.floor[0], 0, t.floor[1]] : [t.cube[0] + t.dir[0], t.cube[1] + t.dir[1], t.cube[2] + t.dir[2]];
      if (q[0] < 0 || q[2] < 0 || q[1] < 0 || q[0] >= NX || q[2] >= NZ || q[1] >= NY) { K.say(inf, 'Εκεί βγαίνεις έξω από το πλέγμα (ή πάνω από το μέγιστο ύψος). Μπορείς να μεγαλώσεις το πλέγμα από τα μενού.', 'warn'); return; }
      var key = kk(q[0], q[1], q[2]);
      if (vox[key] != null) { if (t.floor) { q[1] = 0; while (q[1] < NY && vox[kk(q[0], q[1], q[2])] != null) q[1]++; if (q[1] >= NY) return; key = kk(q[0], q[1], q[2]); } else return; }
      push(); vox[key] = col; draw();
    }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', function () { pd = null; });
    function count(v) { return Object.keys(v || vox).length; }
    function viewsOf(v) {
      var front = {}, sideV = {}, top = {};
      Object.keys(v).forEach(function (k) { var p = k.split(',').map(Number); front[p[0] + ',' + p[1]] = 1; sideV[p[2] + ',' + p[1]] = 1; top[p[0] + ',' + p[2]] = (top[p[0] + ',' + p[2]] || 0) + 1; });
      return { front: front, side: sideV, top: top };
    }
    function trim(set) {
      var ks = Object.keys(set); if (!ks.length) return '';
      var ps = ks.map(function (k) { return k.split(',').map(Number); }), a0 = Math.min.apply(null, ps.map(function (p) { return p[0]; })), b0 = Math.min.apply(null, ps.map(function (p) { return p[1]; }));
      return ps.map(function (p) { return (p[0] - a0) + ',' + (p[1] - b0); }).sort().join(';');
    }
    function panel(host, title, v, colr, nx, ny, nz) {
      K.clear(host);
      K.el('div', 'kt-vtitle', title, host);
      var V = viewsOf(v), c = Math.max(7, Math.min(14, Math.floor(84 / Math.max(nx, ny, nz)))), w = Math.max(nx, nz) * c + 8, hh = Math.max(ny, nz) * c;
      var s = K.mk('svg', { viewBox: '0 0 ' + (3 * w + 30) + ' ' + (hh + 26), 'class': 'kt-vsvg', role: 'img', 'aria-label': title + ': όψη από μπροστά, από δεξιά και κάτοψη' }); host.appendChild(s);
      function lab(x, t) { K.txt(s, x + w / 2 - 4, hh + 20, t, { 'text-anchor': 'middle', 'font-size': 11 }); }
      var g = K.mk('g', { transform: 'translate(4,0)' }, s);
      Object.keys(V.front).forEach(function (k) { var p = k.split(',').map(Number); K.mk('rect', { x: p[0] * c, y: hh - (p[1] + 1) * c, width: c, height: c, fill: colr, stroke: '#fff' }, g); });
      K.mk('line', { x1: 0, y1: hh, x2: nx * c, y2: hh, stroke: '#8a8f98' }, g); lab(4, 'μπροστά');
      g = K.mk('g', { transform: 'translate(' + (w + 14) + ',0)' }, s);
      Object.keys(V.side).forEach(function (k) { var p = k.split(',').map(Number); K.mk('rect', { x: (nz - 1 - p[0]) * c, y: hh - (p[1] + 1) * c, width: c, height: c, fill: colr, stroke: '#fff' }, g); });
      K.mk('line', { x1: 0, y1: hh, x2: nz * c, y2: hh, stroke: '#8a8f98' }, g); lab(w + 14, 'δεξιά');
      g = K.mk('g', { transform: 'translate(' + (2 * w + 24) + ',' + (hh - nz * c) + ')' }, s);
      for (var x = 0; x < nx; x++) for (var z = 0; z < nz; z++) {
        var n = V.top[x + ',' + z] || 0;
        K.mk('rect', { x: x * c, y: z * c, width: c, height: c, fill: n ? colr : '#fff', stroke: n ? '#fff' : '#d0d0d0' }, g);
        if (chkN.checked && n) K.txt(g, x * c + c / 2, z * c + c / 2 + c * 0.3, String(n), { 'text-anchor': 'middle', 'font-size': Math.max(7, c * 0.7), 'font-weight': 700, fill: '#fff' });
      }
      lab(2 * w + 24, 'από πάνω');
      return V;
    }
    function goalVox() {
      var g = CHALLENGES[+selM.value.slice(2)].h, v = {};
      g.forEach(function (row, z) { row.forEach(function (h, x) { for (var y = 0; y < h; y++) v[kk(x, y, z)] = 0; }); });
      return v;
    }
    function views() {
      panel(vMine, 'Οι όψεις της κατασκευής σου', vox, '#3d85c6', NX, NY, NZ);
      if (selM.value !== 'free') { vGoal.style.display = ''; var g = CHALLENGES[+selM.value.slice(2)].h; panel(vGoal, 'Οι όψεις του στόχου: χτίσε κάτι με αυτές τις όψεις', goalVox(), '#e07a5f', g[0].length, 4, g.length); }
      else vGoal.style.display = 'none';
    }
    function status() {
      var n = count();
      if (selM.value === 'free') { K.say(inf, 'Κύβοι: ' + n + '. Πάτα το δάπεδο για να βάλεις κύβο, ή μια έδρα κύβου για να βάλεις κύβο ακριβώς δίπλα της (πάνω, πλάι, μπροστά). Σύρε για να γυρίσεις την κατασκευή και να τη δεις από κάθε μεριά.'); return; }
      var a = viewsOf(vox), b = viewsOf(goalVox()), m = count(goalVox());
      var same = n > 0 && trim(a.front) === trim(b.front) && trim(a.side) === trim(b.side) && trimKeys(a.top) === trimKeys(b.top);
      if (same) K.say(inf, 'Τα κατάφερες! Οι τρεις όψεις είναι ίδιες με του στόχου. Χρησιμοποίησες ' + n + ' κύβους' + (n === m ? '.' : ' (ο στόχος που σκέφτηκα έχει ' + m + '). Μπορεί δύο διαφορετικές κατασκευές να έχουν τις ίδιες όψεις;'), 'ok');
      else K.say(inf, 'Κύβοι: ' + n + '. Σύγκρινε τις τρεις όψεις σου (μπλε) με του στόχου (πορτοκαλί). Η κάτοψη δείχνει πού πατάνε οι κύβοι, οι άλλες δύο πόσο ψηλά φτάνουν.');
    }
    function trimKeys(top) { var o = {}; Object.keys(top).forEach(function (k) { o[k] = 1; }); return trim(o); }
    selM.addEventListener('change', function () { push(); vox = {}; if (selM.value !== 'free') { sX.value = 5; sZ.value = 5; sY.value = 5; } resize(); });
    NX = 5; NZ = 5; NY = 5;
    vox[kk(1, 0, 2)] = 0; vox[kk(1, 1, 2)] = 0; vox[kk(2, 0, 2)] = 1; vox[kk(2, 0, 3)] = 2;
    paint(); draw();
  }

  document.addEventListener('DOMContentLoaded', function () {
    K = window.SGKit; if (!K) return;
    function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), function (r) { try { fn(r); } catch (e) { if (window.console) console.error(e); } }); }
    each('.st-solid', SolidApp);
    each('.st-net', NetApp);
    each('.st-cubes', CubeApp);
  });
})();
