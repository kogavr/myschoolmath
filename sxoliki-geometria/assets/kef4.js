/* Σχολική Γεωμετρία · Διαδραστικά εργαλεία του κεφαλαίου 4 (Η περίοδος της άτυπης απαγωγής)
   4.1: το κυνήγι των ελάχιστων ορισμών, η ιεραρχία των τετραπλεύρων, ορισμοί και ΤΝ.
   4.2: «αν… τότε» σε Venn, πρόταση και αντίστροφη με αντιπαράδειγμα, «για κάθε» και «υπάρχει».
   4.3: εργαστήριο κανόνα και διαβήτη (προκλήσεις, τεστ μετακίνησης), «γιατί λειτουργεί» βήμα-βήμα, ελεύθερες κατασκευές στο GeoGebra.
   4.4: τριγωνική ανισότητα (κατασκευή, καλαμάκι), πόσες λύσεις (διφορούμενη περίπτωση, κουίζ).
   4.5: παράλληλες και τέμνουσα, αλυσίδες αιτιολόγησης, κριτήρια ισότητας, Πυθαγόρειο/Θαλής/ομοιότητα.
   4.6: κυνήγι τόπου, περίκεντρο/έγκεντρο με αιτιολόγηση, τομή τόπων.
   4.7: διαγράμματα ροής, από το διάγραμμα στο κείμενο, βρες το λάθος.
   Χρειάζεται το kommatia.js (window.SGKit) και το kef3.js (window.SGK3). */
(function () {
  'use strict';
  var K, G;

  /* =====================================================================
     4.1 ΑΠΟ ΤΗΝ ΠΕΡΙΓΡΑΦΗ ΣΤΟΝ ΟΡΙΣΜΟ: κοινά
     ===================================================================== */
  var GAL = [[[-50, -50], [50, -50], [50, 50], [-50, 50]], [[0, -60], [60, 0], [0, 60], [-60, 0]], [[-40, -60], [60, -40], [40, 60], [-60, 40]], [[-70, -40], [70, -40], [70, 40], [-70, 40]], [[-30, -60], [30, -60], [30, 60], [-30, 60]], [[-60, -20], [-20, -60], [60, 20], [20, 60]], [[0, -70], [40, 0], [0, 70], [-40, 0]], [[-70, 0], [0, -40], [70, 0], [0, 40]], [[-60, -30], [20, -60], [60, 30], [-20, 60]], [[-60, -40], [40, -40], [60, 40], [-40, 40]], [[-30, -60], [50, -20], [30, 60], [-50, 20]], [[-70, -30], [50, -30], [70, 30], [-50, 30]], [[-40, -40], [40, -40], [70, 40], [-70, 40]], [[-30, -40], [60, -40], [60, 40], [-70, 40]], [[-20, -40], [30, -40], [70, 40], [-60, 40]], [[0, -70], [50, -20], [0, 60], [-50, -20]], [[-70, -30], [0, -60], [50, 30], [-40, 50]], [[0, -60], [60, 50], [0, 20], [-60, 50]], [[-40, 0], [0, -70], [80, 0], [0, 50]], [[0, -80], [70, -30], [0, 60], [-70, -30]], [[-30, -50], [30, -50], [60, 40], [-60, 40]], [[-20, -50], [20, -50], [50, 0], [-50, 0]], [[-50, 0], [0, -50], [50, 0], [0, 90]], [[-60, -40], [60, -40], [60, 40], [-20, 40]], [[-50, -60], [30, -60], [70, 30], [-50, 60]], [[0, -60], [70, 0], [0, 30], [-70, 0]], [[-50, -30], [40, -50], [50, 40], [-60, 30]], [[-60, 0], [0, -60], [60, 0], [0, 30]], [[-70, -40], [30, -40], [70, 40], [-30, 40]], [[-60, -30], [60, -30], [20, 30], [-20, 30]], [[-40, -60], [40, -60], [40, 0], [-40, 60]], [[0, -50], [80, -20], [0, 50], [-30, -20]], [[-50, -40], [50, -40], [30, 50], [-70, 50]]];
  var DP4 = [
    ['allEq', 'όλες οι πλευρές είναι ίσες'], ['oppEq', 'οι απέναντι πλευρές είναι ίσες'], ['adj', 'έχει δύο ζεύγη διαδοχικών πλευρών ίσα'],
    ['par2', 'και τα δύο ζεύγη απέναντι πλευρών είναι παράλληλα'], ['onePar', 'μόνο ένα ζεύγος απέναντι πλευρών είναι παράλληλο'],
    ['right1', 'έχει (τουλάχιστον) μία ορθή γωνία'], ['allRight', 'όλες οι γωνίες είναι ορθές'], ['oppAng', 'οι απέναντι γωνίες είναι ίσες'],
    ['dEq', 'οι διαγώνιοι είναι ίσες'], ['dPerp', 'οι διαγώνιοι είναι κάθετες'], ['dBis', 'οι διαγώνιοι διχοτομούνται'],
    ['axis', 'έχει άξονα συμμετρίας'], ['center', 'έχει κέντρο συμμετρίας'], ['convex', 'είναι κυρτό']
  ];
  var T4 = [['sq', 'τετράγωνο', 'το τετράγωνο'], ['rect', 'ορθογώνιο', 'το ορθογώνιο'], ['rhom', 'ρόμβος', 'τον ρόμβο'], ['para', 'παραλληλόγραμμο', 'το παραλληλόγραμμο'], ['trap', 'τραπέζιο', 'το τραπέζιο'], ['isotrap', 'ισοσκελές τραπέζιο', 'το ισοσκελές τραπέζιο'], ['kite', 'δελτοειδές', 'το δελτοειδές']];
  function sameSet(A, B) { return A.every(function (a) { return B.some(function (b) { return Math.abs(a[0] - b[0]) < 0.8 && Math.abs(a[1] - b[1]) < 0.8; }); }); }
  function facts4(Q) {
    var r = G.quadProps(Q), f = {};
    f.allEq = r.allEq; f.oppEq = r.eqOpp; f.adj = r.kite; f.par2 = r.nPar === 2; f.onePar = r.nPar === 1;
    f.right1 = r.right.some(Boolean); f.allRight = r.allRight; f.oppAng = r.oppAng; f.dEq = r.dEq; f.dPerp = r.dPerp; f.dBis = r.dBis; f.convex = r.convex;
    var c = [0, 1].map(function (k) { return Q.reduce(function (s, p) { return s + p[k] / 4; }, 0); });
    f.center = sameSet(Q.map(function (p) { return [2 * c[0] - p[0], 2 * c[1] - p[1]]; }), Q);
    var cand = [[Q[0], Q[2]], [Q[1], Q[3]]];
    for (var i = 0; i < 4; i++) { var a = Q[i], b = Q[(i + 1) % 4], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; cand.push([m, [m[0] - (b[1] - a[1]), m[1] + (b[0] - a[0])]]); }
    f.axis = cand.some(function (L) { return sameSet(Q.map(function (p) { return G.reflP(p, L[0], L[1]); }), Q); });
    var legs = r.par[0] ? [r.sides[1], r.sides[3]] : [r.sides[0], r.sides[2]];
    f.cls = { sq: r.allEq && r.allRight, rect: r.allRight, rhom: r.allEq && r.convex, para: r.nPar === 2, trap: r.nPar === 1 && r.convex, isotrap: r.nPar === 1 && r.convex && r.eq(legs[0], legs[1]), kite: r.kite && r.convex };
    f.r = r;
    return f;
  }
  var DB = null;
  function db() {
    if (DB) return DB;
    var hidden = [], U = 20;
    [1, 2, 3, 4].forEach(function (a1) { [1, 2, 3, 4].forEach(function (a2) { [1, 2, 3, 4].forEach(function (b1) { [1, 2, 3, 4].forEach(function (b2) { [30, 45, 60, 75, 90, 120].forEach(function (ph) {
      var r = ph * Math.PI / 180; hidden.push([[-a1 * U, 0], [-b1 * U * Math.cos(r), b1 * U * Math.sin(r)], [a2 * U, 0], [b2 * U * Math.cos(r), -b2 * U * Math.sin(r)]]);
    }); }); }); }); });
    var vis = GAL.map(facts4), hid = hidden.map(facts4);
    DB = { vis: vis, hid: hid, hiddenQ: hidden, irr: {} };
    var all = vis.concat(hid), keys = DP4.map(function (p) { return p[0]; });
    T4.forEach(function (t) {
      var irr = [];
      function exact(combo) { return all.every(function (f) { return combo.every(function (k) { return f[k]; }) === !!f.cls[t[0]]; }); }
      for (var k = 1; k <= 3; k++) {
        (function rec(start, cur) {
          if (cur.length === k) { if (!irr.some(function (x) { return x.every(function (y) { return cur.indexOf(y) >= 0; }); }) && exact(cur)) irr.push(cur.slice()); return; }
          for (var i = start; i < keys.length; i++) { cur.push(keys[i]); rec(i + 1, cur); cur.pop(); }
        })(0, []);
      }
      DB.irr[t[0]] = irr;
    });
    return DB;
  }
  function pname(k) { return DP4.filter(function (p) { return p[0] === k; })[0][1]; }
  function defText(keys, genus) { return (genus || 'Τετράπλευρο') + ' που ' + keys.map(function (k, i) { var s = pname(k); return s; }).join(' και '); }

  /* ---- 1. Το κυνήγι των ελάχιστων ορισμών ---- */
  function MinDefApp(root) {
    var b1 = K.bar(root), lab = K.el('label', null, 'Όρισε: ', b1), selT = K.el('select', null, null, lab);
    T4.forEach(function (t, i) { K.el('option', null, t[2], selT).value = String(i); });
    K.btn(b1, 'Έλεγχος ✓', null, function () { check(); });
    K.btn(b1, 'Καθάρισε', null, function () { DP4.forEach(function (p) { st[p[0]] = false; }); shown = false; paint(); });
    var bHint = K.btn(b1, '💡 Δείξε μου έναν που δεν βρήκα', null, function () { hint(); });
    var wrap = K.el('div', 'k3-dwrap', null, root), left = K.el('div', 'k3-dprops', null, wrap), right = K.el('div', 'k3-dgal k4-gal', null, wrap);
    var defBox = K.el('div', 'k4-def', null, root);
    var inf = K.info(root), foundBox = K.el('div', 'k4-found', null, root);
    var st = {}, btns = {}, cards = [], extraCards = [], shown = false, found = {};
    K.el('div', 'k3-dhelp', 'Ο ορισμός ξεκινά πάντα με «Τετράπλευρο που…». Πάτα τις ιδιότητες που θέλεις να βάλεις στον ορισμό σου.', left);
    DP4.forEach(function (p) { st[p[0]] = false; var b = K.el('button', 'k3-dp', '', left); b.type = 'button'; b.addEventListener('click', function () { st[p[0]] = !st[p[0]]; shown = false; paint(); }); btns[p[0]] = b; });
    function card(Q, label, star) {
      var c = K.el('div', 'k3-dcard' + (star ? ' k4-new' : ''), null, right), s = K.mk('svg', { viewBox: '-95 -90 190 180', width: 64, height: 60, 'aria-label': label }, c);
      K.mk('polygon', { points: K.P(Q), fill: '#f2cc8f', stroke: '#23262b', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, s);
      K.el('span', 'k3-dnum', label, c); return c;
    }
    GAL.forEach(function (Q, i) { cards.push(card(Q, String(i + 1))); });
    function sel() { return DP4.filter(function (p) { return st[p[0]]; }).map(function (p) { return p[0]; }); }
    function tkey() { return T4[+selT.value][0]; }
    function match(f, keys) { return keys.every(function (k) { return f[k]; }); }
    function paint() {
      var D = db(), keys = sel(), t = tkey();
      DP4.forEach(function (p) { var b = btns[p[0]]; b.textContent = (st[p[0]] ? '✓ ' : '· ') + p[1]; b.className = 'k3-dp' + (st[p[0]] ? ' on' : ''); });
      var all = D.vis.concat(extraCards.map(function (e) { return e.f; }));
      cards.concat(extraCards.map(function (e) { return e.el; })).forEach(function (c, i) {
        var f = all[i], m = keys.length && match(f, keys), cls = 'k3-dcard' + (i >= cards.length ? ' k4-new' : '') + (m ? ' m' : '');
        if (shown) cls += m && f.cls[t] ? ' good' : m && !f.cls[t] ? ' extra' : !m && f.cls[t] ? ' miss' : '';
        c.className = cls;
      });
      defBox.innerHTML = keys.length ? '<b>Ο ορισμός σου:</b> «' + T4[+selT.value][1].charAt(0).toUpperCase() + T4[+selT.value][1].slice(1) + ' λέγεται κάθε τετράπλευρο που ' + keys.map(pname).join(' <i>και</i> ') + '.»' : '<b>Ο ορισμός σου:</b> (διάλεξε ιδιότητες)';
      if (!shown) K.say(inf, keys.length ? 'Ταιριάζει σε ' + all.filter(function (f) { return match(f, keys); }).length + ' από τα ' + all.length + ' σχήματα της συλλογής (πράσινο πλαίσιο). Πάτα «Έλεγχος».' : 'Διάλεξε ιδιότητες για να φτιάξεις έναν ορισμό.');
      paintFound();
    }
    function paintFound() {
      var D = db(), t = tkey(), list = D.irr[t], f = found[t] || {};
      K.clear(foundBox);
      K.el('b', null, 'Ελάχιστοι ορισμοί που βρήκες για ' + T4[+selT.value][2] + ': ' + Object.keys(f).length + ' από ' + list.length, foundBox);
      var ul = K.el('ul', 'k3-list', null, foundBox);
      Object.keys(f).forEach(function (k) { K.el('li', null, '«Τετράπλευρο που ' + k.split('+').map(pname).join(' και ') + '»', ul); });
      bHint.disabled = Object.keys(f).length >= list.length;
    }
    function hint() {
      var D = db(), t = tkey(), f = found[t] || {}, list = D.irr[t].filter(function (d) { return !f[d.join('+')]; });
      if (!list.length) return;
      var d = list[Math.floor(Math.random() * list.length)];
      DP4.forEach(function (p) { st[p[0]] = d.indexOf(p[0]) >= 0; }); shown = false; paint();
      K.say(inf, 'Δοκίμασε αυτόν τον ορισμό: πάτα «Έλεγχος» για να δεις γιατί είναι σωστός και ελάχιστος.');
    }
    function check() {
      var D = db(), keys = sel(), t = tkey(), name = T4[+selT.value][1];
      if (!keys.length) { K.say(inf, 'Διάλεξε πρώτα ιδιότητες.', 'warn'); return; }
      var all = D.vis.concat(D.hid), bad = all.filter(function (f) { return match(f, keys) !== !!f.cls[t]; });
      var visBad = D.vis.concat(extraCards.map(function (e) { return e.f; })).filter(function (f) { return match(f, keys) !== !!f.cls[t]; });
      if (bad.length && !visBad.length) {
        // αντιπαράδειγμα από το «κρυφό» σύνολο
        var hi = D.hid.indexOf(bad[0]), Q = D.hiddenQ[hi], el = card(Q, '★', true);
        extraCards.push({ f: bad[0], el: el });
      }
      shown = true; paint();
      if (bad.length) {
        var wide = bad.some(function (f) { return match(f, keys); }), narrow = bad.some(function (f) { return !match(f, keys); });
        K.say(inf, (wide ? 'Ο ορισμός είναι πολύ πλατιός: ταιριάζει και σε τετράπλευρα που δεν είναι ' + name + ' (κόκκινα). ' : '') + (narrow ? 'Ο ορισμός είναι πολύ στενός: αφήνει έξω τετράπλευρα που είναι ' + name + ' (πορτοκαλί). ' : '') + (!visBad.length ? 'Στη συλλογή δεν φαινόταν, γι’ αυτό πρόσθεσα ένα νέο αντιπαράδειγμα (★).' : ''), 'warn');
        return;
      }
      var red = keys.filter(function (k) { var rest = keys.filter(function (x) { return x !== k; }); return rest.length && all.every(function (f) { return match(f, rest) === !!f.cls[t]; }); });
      if (red.length) { K.say(inf, 'Ο ορισμός είναι σωστός, αλλά όχι ελάχιστος: μπορείς να σβήσεις την ιδιότητα «' + pname(red[0]) + '»' + (red.length > 1 ? ' (ή κάποια από τις ' + red.slice(1).map(function (k) { return '«' + pname(k) + '»'; }).join(', ') + ')' : '') + ' και μένει σωστός. Σβήσε όσες μπορείς!', 'warn'); return; }
      var key = keys.slice().sort(function (a, b) { return DP4.map(function (p) { return p[0]; }).indexOf(a) - DP4.map(function (p) { return p[0]; }).indexOf(b); }).join('+');
      found[t] = found[t] || {}; var nw = !found[t][key]; found[t][key] = 1; paintFound();
      K.say(inf, (nw ? 'Μπράβο! ' : 'Αυτόν τον έχεις ήδη βρει. ') + 'Ο ορισμός είναι σωστός και ελάχιστος: καμία ιδιότητα δεν περισσεύει. Όλοι οι ελάχιστοι ορισμοί που βρίσκεις για ' + T4[+selT.value][2] + ' είναι ισοδύναμοι: περιγράφουν ακριβώς τα ίδια σχήματα. Θυμήσου όμως: η συλλογή δεν είναι απόδειξη. Γιατί ισχύει; Αυτό θα το αιτιολογήσουμε στην ενότητα 4.5.', 'ok');
    }
    selT.addEventListener('change', function () { shown = false; paint(); });
    setTimeout(paint, 30);
  }

  /* ---- 2. Η ιεραρχία των τετραπλεύρων ---- */
  var HNODES = { quad: 'τετράπλευρο', trap: 'τραπέζιο', isotrap: 'ισοσκελές τραπέζιο', para: 'παραλληλόγραμμο', rect: 'ορθογώνιο', rhom: 'ρόμβος', sq: 'τετράγωνο', kite: 'δελτοειδές' };
  var HLAY = {
    excl: { pos: { quad: [250, 30], trap: [80, 115], para: [250, 115], kite: [420, 115], isotrap: [80, 200], rect: [190, 200], rhom: [330, 200], sq: [250, 285] },
      edges: [['quad', 'trap'], ['quad', 'para'], ['quad', 'kite'], ['trap', 'isotrap'], ['para', 'rect'], ['para', 'rhom'], ['rect', 'sq'], ['rhom', 'sq'], ['kite', 'rhom']] },
    incl: { pos: { quad: [250, 30], trap: [160, 100], kite: [420, 100], isotrap: [90, 175], para: [250, 175], rect: [170, 250], rhom: [330, 250], sq: [250, 305] },
      edges: [['quad', 'trap'], ['quad', 'kite'], ['trap', 'isotrap'], ['trap', 'para'], ['isotrap', 'rect'], ['para', 'rect'], ['para', 'rhom'], ['rect', 'sq'], ['rhom', 'sq'], ['kite', 'rhom']] }
  };
  var HSTAT = [
    ['Κάθε τετράγωνο είναι ορθογώνιο.', 1, 1], ['Κάθε ορθογώνιο είναι τετράγωνο.', 0, 0], ['Κάθε ρόμβος είναι παραλληλόγραμμο.', 1, 1], ['Κάθε τετράγωνο είναι ρόμβος.', 1, 1],
    ['Κάθε παραλληλόγραμμο είναι τραπέζιο.', 0, 1], ['Κάθε ορθογώνιο είναι ισοσκελές τραπέζιο.', 0, 1], ['Κάθε ρόμβος είναι δελτοειδές.', 1, 1], ['Κάθε δελτοειδές είναι ρόμβος.', 0, 0],
    ['Κανένα τραπέζιο δεν είναι παραλληλόγραμμο.', 1, 0], ['Κάθε τετράγωνο είναι δελτοειδές.', 1, 1]
  ];
  var HPRE = [['τυχαίο', [[60, 90], [260, 70], [300, 250], [40, 230]]], ['τραπέζιο', [[100, 80], [220, 80], [300, 240], [40, 240]]], ['ισοσκ. τραπέζιο', [[100, 80], [240, 80], [300, 240], [40, 240]]], ['παραλληλόγραμμο', [[100, 80], [300, 80], [240, 240], [40, 240]]], ['ορθογώνιο', [[60, 100], [300, 100], [300, 220], [60, 220]]], ['ρόμβος', [[180, 40], [260, 160], [180, 280], [100, 160]]], ['τετράγωνο', [[100, 60], [260, 60], [260, 220], [100, 220]]], ['δελτοειδές', [[180, 40], [260, 120], [180, 280], [100, 120]]]];
  function memb(r, mode) {
    var c = r.convex && !r.crossed && !r.flat, m = { quad: !r.crossed && !r.flat };
    m.para = r.nPar === 2; m.rect = r.allRight; m.rhom = r.allEq && c; m.sq = m.rect && m.rhom; m.kite = r.kite && c;
    if (mode === 'excl') { var legs = r.par[0] ? [r.sides[1], r.sides[3]] : [r.sides[0], r.sides[2]]; m.trap = r.nPar === 1 && c; m.isotrap = m.trap && r.eq(legs[0], legs[1]); }
    else { m.trap = r.nPar >= 1 && c; m.isotrap = m.trap && r.dEq; }
    return m;
  }
  function HierApp(root) {
    var b1 = K.bar(root); K.el('span', null, 'Ορισμός του τραπεζίου: ', b1);
    var mode = 'excl', mb = {};
    [['excl', 'αποκλειστικός (μόνο ένα ζεύγος παράλληλων)'], ['incl', 'περιεκτικός (τουλάχιστον ένα ζεύγος)']].forEach(function (o) { mb[o[0]] = K.btn(b1, o[1], null, function () { mode = o[0]; draw(); qpaint(); }); });
    var b2 = K.bar(root); K.el('span', null, 'Έτοιμα: ', b2);
    HPRE.forEach(function (o) { K.btn(b2, o[0], null, function () { Q = o[1].map(function (p) { return p.slice(); }); draw(); }); });
    var wrap = K.el('div', 'k4-hwrap', null, root);
    var svgQ = K.mk('svg', { viewBox: '0 0 340 320', class: 'kt-board k4-hq', role: 'img', 'aria-label': 'Τετράπλευρο με κορυφές που σύρονται' }, wrap);
    var svgT = K.mk('svg', { viewBox: '0 0 500 330', class: 'kt-board k4-ht', role: 'img', 'aria-label': 'Το γενεαλογικό δέντρο των τετραπλεύρων· φωτίζονται όλες οι κατηγορίες στις οποίες ανήκει το σχήμα' }, wrap);
    var inf = K.info(root);
    var qb = K.el('div', 'k4-quiz', null, root), qs = [];
    K.el('div', 'k3-qt', 'Σωστό ή λάθος; (Οι απαντήσεις εξαρτώνται από τον ορισμό του τραπεζίου που διάλεξες!)', qb);
    HSTAT.forEach(function (s, i) {
      var row = K.el('div', 'k4-qrow', null, qb); K.el('span', 'k4-qs', s[0], row);
      var bY = K.btn(row, 'Σωστό', null, function () { ans(i, 1); }), bN = K.btn(row, 'Λάθος', null, function () { ans(i, 0); }), fb = K.el('span', 'k4-qf', '', row);
      qs.push({ y: bY, n: bN, fb: fb, a: null });
    });
    var Q = HPRE[3][1].map(function (p) { return p.slice(); }), drag = null;
    function ans(i, v) { qs[i].a = v; qpaint(); }
    function qpaint() {
      var ok = 0, tot = 0;
      qs.forEach(function (q, i) { var right = HSTAT[i][mode === 'excl' ? 1 : 2]; q.y.classList.toggle('on', q.a === 1); q.n.classList.toggle('on', q.a === 0); if (q.a == null) { q.fb.textContent = ''; return; } tot++; var g = q.a === right; if (g) ok++; q.fb.textContent = g ? '✓' : '✗'; q.fb.className = 'k4-qf ' + (g ? 'good' : 'bad'); });
      if (tot) K.say(inf, 'Σωστές απαντήσεις: ' + ok + ' από ' + tot + ' (με τον ' + (mode === 'excl' ? 'αποκλειστικό' : 'περιεκτικό') + ' ορισμό του τραπεζίου).' + (ok < tot ? ' Κοίτα το δέντρο: «κάθε Χ είναι Υ» σημαίνει ότι από το Χ μπορείς να ανέβεις στο Υ ακολουθώντας τα βέλη ανάποδα.' : ''), ok === tot ? 'ok' : 'warn');
    }
    function draw() {
      Object.keys(mb).forEach(function (k) { mb[k].classList.toggle('on', k === mode); });
      K.clear(svgQ); K.mk('rect', { x: 0, y: 0, width: 340, height: 320, fill: '#fff' }, svgQ); G.grid(svgQ, 340, 320, 20);
      var r = G.quadProps(Q); G.drawQuad(svgQ, r, { angles: false, diag: false });
      Q.forEach(function (p, i) { var c = K.mk('circle', { cx: p[0], cy: p[1], r: 9, fill: G.QCOL[i], stroke: '#fff', 'stroke-width': 2.5, style: 'cursor:move' }, svgQ); c.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; e.preventDefault(); drag = i; try { svgQ.setPointerCapture(e.pointerId); } catch (x) { /* */ } }); });
      var m = memb(r, mode), L = HLAY[mode];
      K.clear(svgT); K.mk('rect', { x: 0, y: 0, width: 500, height: 330, fill: '#fff' }, svgT);
      L.edges.forEach(function (e) { var a = L.pos[e[0]], b = L.pos[e[1]], on = m[e[0]] && m[e[1]]; K.mk('line', { x1: a[0], y1: a[1] + 14, x2: b[0], y2: b[1] - 14, stroke: on ? '#e07a00' : '#c4bba8', 'stroke-width': on ? 3.5 : 1.8, 'stroke-dasharray': e[0] === 'kite' ? '6 4' : null }, svgT); });
      var spec = Object.keys(L.pos).filter(function (k) { return m[k] && !L.edges.some(function (e) { return e[0] === k && m[e[1]]; }); });
      Object.keys(L.pos).forEach(function (k) {
        var p = L.pos[k], w = HNODES[k].length * 7.6 + 22, on = m[k], sp = spec.indexOf(k) >= 0;
        K.mk('rect', { x: p[0] - w / 2, y: p[1] - 14, width: w, height: 28, rx: 14, fill: on ? (sp ? '#e07a00' : '#f6d49d') : '#f4f1ea', stroke: on ? '#b35f00' : '#cfc6b5', 'stroke-width': sp ? 2.5 : 1.4 }, svgT);
        K.txt(svgT, p[0], p[1] + 5, HNODES[k], { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': on ? 700 : 400, fill: sp ? '#fff' : on ? '#23262b' : '#8a8f98' });
      });
      var names = Object.keys(L.pos).filter(function (k) { return m[k]; }).map(function (k) { return HNODES[k]; });
      if (r.crossed || r.flat) K.say(inf, 'Αυτό δεν είναι τετράπλευρο. Μετακίνησε τις κορυφές.', 'warn');
      else if (!qs.some(function (q) { return q.a != null; })) K.say(inf, 'Το σχήμα σου ανήκει σε ' + names.length + (names.length === 1 ? ' κατηγορία: ' : ' κατηγορίες ταυτόχρονα: ') + names.join(', ') + '. Το πιο «ειδικό» όνομα (πορτοκαλί) είναι αυτό που λέμε συνήθως· όλα τα άλλα ισχύουν επίσης!');
    }
    svgQ.addEventListener('pointermove', function (e) { if (drag == null) return; var q = K.svgPt(svgQ, e); Q[drag] = [Math.max(10, Math.min(330, Math.round(q[0] / 20) * 20)), Math.max(10, Math.min(310, Math.round(q[1] / 20) * 20))]; draw(); });
    function up() { drag = null; }
    svgQ.addEventListener('pointerup', up); svgQ.addEventListener('pointercancel', up);
    draw();
  }

  /* ---- 3. Ορισμοί και Τεχνητή Νοημοσύνη ---- */
  var AICAT = [['ok', 'σωστός και ελάχιστος'], ['red', 'σωστός, αλλά με περιττές ιδιότητες'], ['wide', 'πολύ πλατιός'], ['narrow', 'πολύ στενός'], ['circ', 'κυκλικός'], ['vague', 'ασαφής (χωρίς ιδιότητες)']];
  var AIDEF = [
    ['Το τετράγωνο είναι ένα κανονικό τετράπλευρο με τέσσερις ίσες πλευρές, τέσσερις ορθές γωνίες και ίσες διαγωνίους που τέμνονται κάθετα.', 'red', 'Σωστός, αλλά φορτωμένος: οι ίσες πλευρές και μία ορθή γωνία αρκούν. Οι διαγώνιοι, οι άλλες τρεις ορθές γωνίες και η λέξη «κανονικό» περισσεύουν.'],
    ['Ο ρόμβος είναι ένα τετράπλευρο του οποίου οι διαγώνιοι τέμνονται κάθετα.', 'wide', 'Πολύ πλατιός: και το δελτοειδές έχει κάθετες διαγωνίους, ακόμη και ένα τυχαίο τετράπλευρο. Λείπει ότι οι διαγώνιοι διχοτομούνται.'],
    ['Το ορθογώνιο είναι ένα παραλληλόγραμμο με μία ορθή γωνία.', 'ok', 'Σωστός και ελάχιστος: αν σβήσεις το «παραλληλόγραμμο» ή την ορθή γωνία, γίνεται πολύ πλατιός.'],
    ['Το παραλληλόγραμμο είναι ένα τετράπλευρο με δύο μακριές και δύο κοντές πλευρές, που είναι ανά δύο παράλληλες.', 'narrow', 'Πολύ στενός: αφήνει έξω τον ρόμβο και το τετράγωνο, που έχουν όλες τις πλευρές ίσες αλλά είναι παραλληλόγραμμα.'],
    ['Κάθετες λέγονται οι ευθείες που σχηματίζουν ορθή γωνία, και ορθή λέγεται η γωνία που σχηματίζουν δύο κάθετες ευθείες.', 'circ', 'Κυκλικός: ορίζει την καθετότητα με την ορθή γωνία και την ορθή γωνία με την καθετότητα. Κάποιο από τα δύο πρέπει να οριστεί αλλιώς, π.χ. η ορθή γωνία ως το μισό της ευθείας γωνίας.'],
    ['Το δελτοειδές είναι ένα σχήμα σαν χαρταετός, με μια μύτη πάνω και μια κάτω.', 'vague', 'Ασαφής: περιγράφει την εμφάνιση (και τη θέση: «πάνω», «κάτω»), όχι ιδιότητες. Ένας γερτός χαρταετός δεν θα ήταν δελτοειδές;'],
    ['Το ισοσκελές τραπέζιο είναι ένα τραπέζιο με ίσες διαγωνίους.', 'ok', 'Σωστός και ελάχιστος. Ίσως περίμενες «με ίσες μη παράλληλες πλευρές»: είναι ένας άλλος, ισοδύναμος ορισμός.'],
    ['Το τετράγωνο είναι ένα ορθογώνιο με ίσες διαγωνίους.', 'wide', 'Πολύ πλατιός: κάθε ορθογώνιο έχει ίσες διαγωνίους! Σωστό θα ήταν «ορθογώνιο με κάθετες διαγωνίους» ή «ορθογώνιο με δύο διαδοχικές πλευρές ίσες».'],
    ['Ο ρόμβος είναι ένα παραλληλόγραμμο με τέσσερις ίσες πλευρές.', 'red', 'Σωστός, αλλά με περιττά: ένα τετράπλευρο με τέσσερις ίσες πλευρές είναι ήδη παραλληλόγραμμο. Αρκεί «τετράπλευρο με τέσσερις ίσες πλευρές» ή «παραλληλόγραμμο με δύο διαδοχικές πλευρές ίσες».'],
    ['Ένα τρίγωνο λέγεται ισοσκελές όταν έχει δύο ίσες πλευρές και δύο ίσες γωνίες στη βάση.', 'red', 'Σωστός, αλλά με περιττή ιδιότητα: αν δύο πλευρές είναι ίσες, οι γωνίες της βάσης είναι αναγκαστικά ίσες (και αντίστροφα). Αρκεί η μία από τις δύο.']
  ];
  var AISHAPES = ['τετράγωνο', 'ορθογώνιο', 'ρόμβος', 'παραλληλόγραμμο', 'τραπέζιο', 'ισοσκελές τραπέζιο', 'δελτοειδές', 'ισοσκελές τρίγωνο', 'ισόπλευρο τρίγωνο', 'κύκλος'];
  var AIASK = [['check', 'να ελέγξει αν ο ορισμός μου είναι σωστός, χωρίς να μου πει έτοιμη τη σωστή απάντηση', true], ['counter', 'να μου δώσει ένα αντιπαράδειγμα, αν ο ορισμός είναι πολύ πλατιός ή πολύ στενός', true], ['redund', 'να με ρωτήσει αν κάποια ιδιότητα περισσεύει, αφήνοντάς με να το βρω μόνος/η μου', true], ['equiv', 'αφού τελειώσουμε, να μου δείξει έναν ισοδύναμο ορισμό για να τους συγκρίνω', false], ['why', 'να μου κάνει μία ερώτηση κάθε φορά, σαν τον Σωκράτη', true]];
  function AIApp(root) {
    var b1 = K.bar(root), lab = K.el('label', null, 'Δραστηριότητα: ', b1), selM = K.el('select', null, null, lab);
    [['judge', 'Ο ορισμός «του chatbot» υπό έλεγχο'], ['prompt', 'Ρώτα την ΤΝ με τον σωστό τρόπο']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var inf = K.info(root);
    // (α) αξιολόγηση
    var wJ = K.el('div', 'k4-aiw', null, root);
    K.el('p', 'k4-aino', 'Οι ορισμοί που ακολουθούν γράφτηκαν για την άσκηση στο ύφος που απαντούν συχνά τα chatbots: με σιγουριά, με ωραία γλώσσα… και μερικές φορές με λάθη. Δεν είναι πραγματικές απαντήσεις κάποιου συγκεκριμένου chatbot. Για τον καθένα, διάλεξε τι είδους ορισμός είναι.', wJ);
    var card = K.el('div', 'k4-aicard', null, wJ), cHead = K.el('div', 'k4-aihead', '🤖 ', card), cText = K.el('div', 'k4-aitext', '', card);
    var cats = K.el('div', 'kt-bar', null, wJ), cb = [];
    AICAT.forEach(function (c) { cb.push(K.btn(cats, c[1], null, function () { judge(c[0]); })); });
    var nav = K.bar(wJ); var bNext = K.btn(nav, 'Επόμενος ορισμός →', null, function () { qi = (qi + 1) % AIDEF.length; done = false; showJ(); });
    var qi = 0, done = false, score = [0, 0];
    function showJ() { cHead.textContent = '🤖 Ορισμός ' + (qi + 1) + ' από ' + AIDEF.length; cText.textContent = '«' + AIDEF[qi][0] + '»'; cb.forEach(function (b) { b.disabled = false; b.classList.remove('on'); }); K.say(inf, 'Τι είδους ορισμός είναι αυτός; Σκορ: ' + score[0] + ' / ' + score[1] + '.'); }
    function judge(k) {
      if (done) return; done = true; score[1]++;
      var ok = k === AIDEF[qi][1]; if (ok) score[0]++;
      cb.forEach(function (b, i) { b.disabled = true; b.classList.toggle('on', AICAT[i][0] === AIDEF[qi][1]); });
      K.say(inf, (ok ? 'Σωστά! ' : 'Όχι ακριβώς: είναι «' + AICAT.filter(function (c) { return c[0] === AIDEF[qi][1]; })[0][1] + '». ') + AIDEF[qi][2] + ' Σκορ: ' + score[0] + ' / ' + score[1] + '.', ok ? 'ok' : 'warn');
    }
    // (β) κατασκευή prompt
    var wP = K.el('div', 'k4-aiw', null, root);
    var r1 = K.bar(wP), l1 = K.el('label', null, 'Σχήμα: ', r1), sS = K.el('select', null, null, l1); AISHAPES.forEach(function (s) { K.el('option', null, s, sS).value = s; });
    var l2 = K.el('label', null, ' Τάξη: ', r1), sL = K.el('select', null, null, l2); ['Ε΄–Στ΄ Δημοτικού', 'Α΄–Β΄ Γυμνασίου', 'Γ΄ Γυμνασίου', 'Λύκειο'].forEach(function (s) { K.el('option', null, s, sL).value = s; });
    K.el('div', 'k3-qt', 'Ο ορισμός μου:', wP);
    var ta = K.el('textarea', 'k4-ta', null, wP); ta.rows = 2; ta.placeholder = 'π.χ. Τετράγωνο είναι ένα τετράπλευρο με τέσσερις ίσες πλευρές και ίσες διαγωνίους.';
    K.el('div', 'k3-qt', 'Θέλω η ΤΝ:', wP);
    var asks = {}; AIASK.forEach(function (a) { var l = K.el('label', 'kt-chk k4-ask', null, wP), c = K.el('input', null, null, l); c.type = 'checkbox'; c.checked = a[2]; l.appendChild(document.createTextNode(' ' + a[1])); c.addEventListener('change', gen); asks[a[0]] = c; });
    K.el('div', 'k3-qt', 'Το prompt σου (αντίγραψέ το σε όποιο chatbot χρησιμοποιείς):', wP);
    var out = K.el('textarea', 'k4-ta k4-out', null, wP); out.rows = 9; out.readOnly = true;
    var rb = K.bar(wP); K.btn(rb, '📋 Αντιγραφή', null, function () { out.select(); var okc = false; try { okc = document.execCommand('copy'); } catch (e) { /* */ } if (navigator.clipboard) navigator.clipboard.writeText(out.value).then(function () { K.say(inf, 'Το prompt αντιγράφηκε! Επικόλλησέ το στο chatbot.', 'ok'); }, function () { K.say(inf, okc ? 'Το prompt αντιγράφηκε.' : 'Επίλεξε το κείμενο και αντίγραψέ το με Ctrl+C.', okc ? 'ok' : 'warn'); }); else K.say(inf, okc ? 'Το prompt αντιγράφηκε.' : 'Επίλεξε το κείμενο και αντίγραψέ το με Ctrl+C.', okc ? 'ok' : 'warn'); });
    var chk = K.el('div', 'box keep k4-trust', null, wP); K.el('div', 'label', 'Πριν εμπιστευτείς την απάντηση της ΤΝ', chk);
    var ul = K.el('ul', null, null, chk); ['Δοκίμασε κάθε ισχυρισμό σε ένα σχήμα: σχεδίασέ το ή φτιάξ’ το στο εργαστήριο των ελάχιστων ορισμών.', 'Αν η ΤΝ λέει ότι ο ορισμός σου είναι λάθος, ζήτα της το αντιπαράδειγμα, και έλεγξέ το μόνος/η σου.', 'Αν σου δώσει έναν «σωστό» ορισμό, ψάξε μήπως είναι πολύ πλατιός ή πολύ στενός, όπως στους ορισμούς «του chatbot».', 'Η ΤΝ μπορεί να κάνει λάθη με μεγάλη σιγουριά. Η τελική κρίση είναι δική σου.'].forEach(function (s) { K.el('li', null, s, ul); });
    ta.addEventListener('input', gen); sS.addEventListener('change', gen); sL.addEventListener('change', gen);
    function gen() {
      var d = ta.value.trim() || '[γράψε εδώ τον ορισμό σου]', w = [];
      AIASK.forEach(function (a) { if (asks[a[0]].checked) w.push('- ' + a[1].charAt(0).toUpperCase() + a[1].slice(1) + '.'); });
      out.value = 'Είμαι μαθητής/μαθήτρια (' + sL.value + ') και μαθαίνω να γράφω γεωμετρικούς ορισμούς. Έγραψα αυτόν τον ορισμό για το σχήμα «' + sS.value + '»:\n\n«' + d + '»\n\nΘέλω:\n' + w.join('\n') + '\n\nΜίλα μου απλά, στα ελληνικά. Μη μου δώσεις αμέσως τη σωστή απάντηση: βοήθησέ με να τη βρω μόνος/η μου. Αν δεν είσαι σίγουρος/η για κάτι, πες το.';
    }
    function mode() { var m = selM.value; wJ.style.display = m === 'judge' ? '' : 'none'; wP.style.display = m === 'prompt' ? '' : 'none'; if (m === 'judge') showJ(); else { gen(); K.say(inf, 'Γράψε τον ορισμό σου, διάλεξε τι θέλεις από την ΤΝ και αντίγραψε το prompt.'); } }
    selM.addEventListener('change', mode);
    mode();
  }

  /* =====================================================================
     4.2 Η ΓΛΩΣΣΑ ΤΗΣ ΛΟΓΙΚΗΣ
     ===================================================================== */
  var PRED = [
    ['sq', 'είναι τετράγωνο', 'τετράγωνο'], ['rect', 'είναι ορθογώνιο', 'ορθογώνιο'], ['rhom', 'είναι ρόμβος', 'ρόμβος'], ['para', 'είναι παραλληλόγραμμο', 'παραλληλόγραμμο'],
    ['trap', 'είναι τραπέζιο', 'τραπέζιο'], ['isotrap', 'είναι ισοσκελές τραπέζιο', 'ισοσκελές τραπέζιο'], ['kite', 'είναι δελτοειδές', 'δελτοειδές'],
    ['allEq', 'έχει όλες τις πλευρές ίσες'], ['oppEq', 'έχει τις απέναντι πλευρές ίσες'], ['right1', 'έχει (τουλάχιστον) μία ορθή γωνία'], ['allRight', 'έχει όλες τις γωνίες ορθές'],
    ['oppAng', 'έχει τις απέναντι γωνίες ίσες'], ['dEq', 'έχει ίσες διαγωνίους'], ['dPerp', 'έχει κάθετες διαγωνίους'], ['dBis', 'έχει διαγωνίους που διχοτομούνται'],
    ['axis', 'έχει άξονα συμμετρίας'], ['center', 'έχει κέντρο συμμετρίας']
  ];
  function pv(f, k) { return f.cls && k in f.cls ? !!f.cls[k] : !!f[k]; }
  function plab(k) { return PRED.filter(function (p) { return p[0] === k; })[0][1]; }
  function thumb(parent, Q, x, y, s, cls) {
    var g = K.mk('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, parent);
    K.mk('polygon', { points: K.P(Q), fill: cls === 'star' ? '#e6dcf3' : '#f2cc8f', stroke: cls === 'star' ? '#6a4c93' : '#23262b', 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
    return g;
  }

  /* ---- 4. «Αν… τότε» σε διάγραμμα Venn ---- */
  function VennApp(root) {
    var VW = 640, VH = 430;
    var b1 = K.bar(root), l1 = K.el('label', null, 'Αν ένα τετράπλευρο ', b1), sP = K.el('select', null, null, l1);
    var l2 = K.el('label', null, ', τότε ', b1), sQ = K.el('select', null, null, l2);
    PRED.forEach(function (p) { K.el('option', null, p[1], sP).value = p[0]; K.el('option', null, p[1], sQ).value = p[0]; });
    sP.value = 'sq'; sQ.value = 'rect';
    var b2 = K.bar(root); K.btn(b2, '⇄ Αντίστροφη', 'Ανταλλαγή υπόθεσης και συμπεράσματος', function () { var t = sP.value; sP.value = sQ.value; sQ.value = t; draw(); });
    var svg = K.board(root, VW, VH, 'Διάγραμμα Venn: τα τετράπλευρα της συλλογής μοιράζονται ανάλογα με το αν έχουν την υπόθεση και το συμπέρασμα');
    var inf = K.info(root);
    function draw() {
      var D = db(), P = sP.value, Q = sQ.value;
      K.clear(svg); K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      K.mk('rect', { x: 8, y: 8, width: VW - 16, height: VH - 16, rx: 16, fill: '#fbf8f2', stroke: '#c9b48a', 'stroke-width': 2 }, svg);
      K.txt(svg, 24, 32, 'όλα τα τετράπλευρα', { 'font-size': 13, 'font-weight': 700, fill: '#8a6524' });
      K.mk('ellipse', { cx: 245, cy: 200, rx: 175, ry: 140, fill: 'rgba(46,134,171,0.12)', stroke: '#2e86ab', 'stroke-width': 2.5 }, svg);
      K.mk('ellipse', { cx: 395, cy: 200, rx: 175, ry: 140, fill: 'rgba(224,122,0,0.10)', stroke: '#e07a00', 'stroke-width': 2.5 }, svg);
      K.txt(svg, 150, 52, 'υπόθεση: ' + plab(P).replace('είναι ', '').replace('έχει ', ''), { 'text-anchor': 'middle', 'font-size': 12.5, 'font-weight': 700, fill: '#1f5f8b' });
      K.txt(svg, 490, 52, 'συμπέρασμα: ' + plab(Q).replace('είναι ', '').replace('έχει ', ''), { 'text-anchor': 'middle', 'font-size': 12.5, 'font-weight': 700, fill: '#b35f00' });
      var reg = { po: [], pq: [], qo: [], no: [] };
      D.vis.forEach(function (f, i) { var a = pv(f, P), b = pv(f, Q); reg[a && b ? 'pq' : a ? 'po' : b ? 'qo' : 'no'].push({ Q: GAL[i] }); });
      var hidPO = null, hidQO = null;
      if (!reg.po.length) D.hid.forEach(function (f, i) { if (!hidPO && pv(f, P) && !pv(f, Q)) hidPO = i; });
      if (!reg.qo.length) D.hid.forEach(function (f, i) { if (!hidQO && pv(f, Q) && !pv(f, P)) hidQO = i; });
      if (hidPO != null) reg.po.push({ Q: D.hiddenQ[hidPO], star: 1 });
      if (hidQO != null) reg.qo.push({ Q: D.hiddenQ[hidQO], star: 1 });
      function place(list, x0, y0, cols, rows, gap) {
        list.slice(0, cols * rows).forEach(function (it, k) { thumb(svg, it.Q, x0 + (k % cols) * gap, y0 + Math.floor(k / cols) * gap, 0.2, it.star ? 'star' : ''); });
        if (list.length > cols * rows) K.txt(svg, rows === 1 ? x0 + cols * gap - 10 : x0 + (cols - 1) * gap, rows === 1 ? y0 + 5 : y0 + rows * gap - 8, '+' + (list.length - cols * rows), { 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#5d6470' });
      }
      place(reg.po, 120, 140, 2, 3, 42); place(reg.pq, 300, 120, 2, 4, 40); place(reg.qo, 480, 140, 2, 3, 42); place(reg.no, 40, 392, 11, 1, 46);
      if (!reg.po.length) K.txt(svg, 140, 205, 'άδειο ✓', { 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: '#2f7a4a' });
      if (!reg.qo.length) K.txt(svg, 500, 205, 'άδειο ✓', { 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: '#2f7a4a' });
      var st = !reg.po.length, cv = !reg.qo.length, sP_ = plab(P), sQ_ = plab(Q);
      var msg = '«Αν ένα τετράπλευρο ' + sP_ + ', τότε ' + sQ_ + '»: ' + (st ? 'η περιοχή «υπόθεση χωρίς συμπέρασμα» (μπλε μόνο) είναι άδεια, άρα η πρόταση ισχύει σε όλα τα σχήματα που δοκιμάσαμε.' : 'η μπλε μόνο περιοχή ΔΕΝ είναι άδεια: τα σχήματά της είναι αντιπαραδείγματα· η πρόταση δεν ισχύει.' + (hidPO != null ? ' (Το ★ είναι αντιπαράδειγμα που δεν υπήρχε στη συλλογή.)' : ''));
      msg += ' Η αντίστροφη, «αν ' + sQ_ + ', τότε ' + sP_ + '», ' + (cv ? 'επίσης ισχύει: οι δύο ιδιότητες πάνε πάντα μαζί («αν και μόνο αν»)!' : 'δεν ισχύει: δες τα σχήματα της πορτοκαλί μόνο περιοχής.' + (hidQO != null ? ' (★: αντιπαράδειγμα εκτός συλλογής.)' : ''));
      if (P === Q) msg = 'Διάλεξε διαφορετική υπόθεση και συμπέρασμα.';
      K.say(inf, msg, st ? 'ok' : 'warn');
    }
    sP.addEventListener('change', draw); sQ.addEventListener('change', draw);
    setTimeout(draw, 30);
  }

  /* ---- 5. Πρόταση και αντίστροφη, με αντιπαράδειγμα ---- */
  var CONV = [['sq', 'rect'], ['rhom', 'dPerp'], ['para', 'dBis'], ['dEq', 'rect'], ['right1', 'rect'], ['kite', 'axis'], ['isotrap', 'trap'], ['oppEq', 'para'], ['sq', 'kite'], ['center', 'para']];
  function ConvApp(root) {
    var b1 = K.bar(root), title = K.el('b', null, '', b1);
    K.btn(b1, 'Επόμενη πρόταση →', null, function () { qi = (qi + 1) % CONV.length; reset(); });
    var rowsBox = K.el('div', 'k4-conv', null, root), rows = [];
    [0, 1].forEach(function (d) {
      var r = K.el('div', 'k4-crow', null, rowsBox), lab = K.el('div', 'k4-clab', d ? 'Αντίστροφη' : 'Πρόταση', r), tx = K.el('div', 'k4-ctx', '', r), bb = K.el('div', 'k4-cbtn', null, r);
      var bT = K.btn(bb, 'Αληθής', null, function () { judge(d, true); }), bF = K.btn(bb, 'Ψευδής', null, function () { judge(d, false); }), stt = K.el('span', 'k4-cst', '', bb);
      rows.push({ tx: tx, bT: bT, bF: bF, st: stt, state: null });
    });
    var sum = K.el('div', 'k4-csum', '', root);
    var inf = K.info(root);
    var gal = K.el('div', 'k3-dgal k4-gal', null, root), cards = [];
    GAL.forEach(function (Q, i) {
      var c = K.el('div', 'k3-dcard', null, gal), s = K.mk('svg', { viewBox: '-95 -90 190 180', width: 60, height: 56, 'aria-label': 'Σχήμα ' + (i + 1) }, c);
      K.mk('polygon', { points: K.P(Q), fill: '#f2cc8f', stroke: '#23262b', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, s); K.el('span', 'k3-dnum', String(i + 1), c);
      c.addEventListener('click', function () { pick(i); }); cards.push(c);
    });
    var qi = 0, active = -1;
    function dir(d) { var c = CONV[qi]; return d ? [c[1], c[0]] : [c[0], c[1]]; }
    function truth(d) { var D = db(), pq = dir(d); return D.vis.concat(D.hid).every(function (f) { return !pv(f, pq[0]) || pv(f, pq[1]); }); }
    function sent(d) { var pq = dir(d); return 'Αν ένα τετράπλευρο ' + plab(pq[0]) + ', τότε ' + plab(pq[1]) + '.'; }
    function reset() {
      active = -1; title.textContent = 'Πρόταση ' + (qi + 1) + ' από ' + CONV.length;
      rows.forEach(function (r, d) { r.tx.textContent = '«' + sent(d) + '»'; r.state = null; r.st.textContent = ''; r.bT.disabled = r.bF.disabled = false; r.bT.classList.remove('on'); r.bF.classList.remove('on'); });
      gal.style.display = 'none'; sum.textContent = ''; cards.forEach(function (c) { c.className = 'k3-dcard'; });
      K.say(inf, 'Είναι αληθής η πρόταση; Η αντίστροφη; Αν μια πρόταση είναι ψευδής, θα χρειαστεί να το δείξεις με ένα αντιπαράδειγμα.');
    }
    function judge(d, v) {
      var r = rows[d], t = truth(d); r.bT.classList.toggle('on', v); r.bF.classList.toggle('on', !v);
      if (v && t) { r.state = 'ok'; r.st.textContent = '✓'; r.bT.disabled = r.bF.disabled = true; K.say(inf, 'Σωστά, αληθής. Προσοχή: εδώ το δεχόμαστε επειδή ισχύει σε όλα τα σχήματα που δοκιμάσαμε· η αιτιολόγηση (απόδειξη) έρχεται στην ενότητα 4.5.', 'ok'); }
      else if (v && !t) { r.st.textContent = '✗'; K.say(inf, 'Μάλλον όχι: υπάρχει τετράπλευρο που ' + plab(dir(d)[0]) + ' χωρίς να ' + plab(dir(d)[1]).replace('είναι', 'είναι') + '. Ψάξε το στη συλλογή!', 'warn'); }
      else if (!v && t) { r.st.textContent = '✗'; K.say(inf, 'Μάλλον όχι: δεν υπάρχει αντιπαράδειγμα, η πρόταση ισχύει σε όλα τα σχήματα.', 'warn'); }
      else { active = d; gal.style.display = ''; K.say(inf, 'Σωστά, είναι ψευδής. Δείξ’ το: πάτα ένα σχήμα της συλλογής που ' + plab(dir(d)[0]) + ' αλλά ΔΕΝ ' + plab(dir(d)[1]) + '.'); }
      summary();
    }
    function pick(i) {
      if (active < 0) return; var f = db().vis[i], pq = dir(active), r = rows[active];
      if (pv(f, pq[0]) && !pv(f, pq[1])) { cards[i].className = 'k3-dcard good'; r.state = 'ok'; r.st.textContent = '✓ (αντιπαράδειγμα: σχήμα ' + (i + 1) + ')'; r.bT.disabled = r.bF.disabled = true; active = -1; gal.style.display = 'none'; K.say(inf, 'Τέλειο αντιπαράδειγμα! Το σχήμα ' + (i + 1) + ' ' + plab(pq[0]) + ', αλλά δεν ' + plab(pq[1]) + '. Ένα αντιπαράδειγμα αρκεί για να διαψεύσει μια πρόταση «αν… τότε».', 'ok'); summary(); }
      else { cards[i].className = 'k3-dcard extra'; K.say(inf, !pv(f, pq[0]) ? 'Το σχήμα ' + (i + 1) + ' δεν ' + plab(pq[0]) + ': δεν ικανοποιεί την υπόθεση, οπότε δεν λέει τίποτα για την πρόταση.' : 'Το σχήμα ' + (i + 1) + ' ' + plab(pq[1]) + ': συμφωνεί με την πρόταση, δεν είναι αντιπαράδειγμα.', 'warn'); }
    }
    function summary() {
      if (rows[0].state !== 'ok' || rows[1].state !== 'ok') { sum.textContent = ''; return; }
      var a = truth(0), b = truth(1), c = CONV[qi];
      sum.innerHTML = a && b ? '<b>Και οι δύο αληθείς:</b> «ένα τετράπλευρο ' + plab(c[0]) + ' <i>αν και μόνο αν</i> ' + plab(c[1]) + '». Οι δύο ιδιότητες είναι ισοδύναμες, και η καθεμιά θα μπορούσε να είναι ορισμός!' : a ? '<b>Αληθής μόνο η πρόταση.</b> Το «' + plab(c[0]).replace(/^(είναι|έχει) /, '') + '» είναι <i>ικανή</i> συνθήκη για το «' + plab(c[1]).replace(/^(είναι|έχει) /, '') + '», αλλά όχι αναγκαία.' : b ? '<b>Αληθής μόνο η αντίστροφη.</b> Το «' + plab(c[0]).replace(/^(είναι|έχει) /, '') + '» είναι <i>αναγκαία</i> συνθήκη για το «' + plab(c[1]).replace(/^(είναι|έχει) /, '') + '», αλλά όχι ικανή.' : '<b>Καμία δεν ισχύει.</b>';
    }
    setTimeout(reset, 30);
  }

  /* ---- 6. Για κάθε και υπάρχει ---- */
  var QST = [
    ['Υπάρχει ρόμβος που είναι ορθογώνιο.', 'E', function (f) { return f.cls.rhom && f.cls.rect; }, true, 'Ένα παράδειγμα αρκεί: το τετράγωνο!'],
    ['Κάθε ρόμβος είναι ορθογώνιο.', 'A', function (f) { return f.cls.rhom && !f.cls.rect; }, false, 'Ένα αντιπαράδειγμα αρκεί: ένας ρόμβος χωρίς ορθές γωνίες.'],
    ['Υπάρχει τραπέζιο με δύο ορθές γωνίες.', 'E', function (f) { return f.cls.trap && f.r.right.filter(Boolean).length >= 2; }, true, 'Το ορθογώνιο τραπέζιο!'],
    ['Κάθε τετράπλευρο με κάθετες διαγωνίους είναι ρόμβος.', 'A', function (f) { return f.dPerp && !f.cls.rhom && f.convex; }, false, 'Αντιπαράδειγμα: ένα δελτοειδές ή ένα «τυχαίο» τετράπλευρο με κάθετες διαγωνίους.'],
    ['Υπάρχει δελτοειδές με ίσες διαγωνίους.', 'E', function (f) { return f.cls.kite && f.dEq; }, true, 'Παράδειγμα: ένα δελτοειδές όπου η μία διαγώνιος είναι όσο η άλλη (ή και ένα τετράγωνο!).'],
    ['Κάθε τετράπλευρο με ίσες διαγωνίους είναι ορθογώνιο.', 'A', function (f) { return f.dEq && !f.cls.rect && f.convex; }, false, 'Αντιπαράδειγμα: ένα ισοσκελές τραπέζιο.'],
    ['Κάθε τετράπλευρο έχει άθροισμα γωνιών 360°.', 'A', null, true, 'Αληθής, αλλά δεν αποδεικνύεται με παραδείγματα: κάθε τετράπλευρο χωρίζεται με μια διαγώνιο σε δύο τρίγωνα, και 180° + 180° = 360°.'],
    ['Υπάρχει παραλληλόγραμμο με ίσες διαγωνίους που δεν είναι ορθογώνιο.', 'E', function (f) { return f.cls.para && f.dEq && !f.cls.rect; }, false, 'Ψευδής: κάθε παραλληλόγραμμο με ίσες διαγωνίους είναι ορθογώνιο. Όσο κι αν ψάξεις, δεν θα βρεις τέτοιο σχήμα, αλλά αυτό δεν αποδεικνύεται με δοκιμές· θα το αιτιολογήσουμε στην 4.5.']
  ];
  var NEG = [
    ['Κάθε τρίγωνο είναι οξυγώνιο.', ['Υπάρχει τρίγωνο που δεν είναι οξυγώνιο.', 'Κανένα τρίγωνο δεν είναι οξυγώνιο.', 'Υπάρχει τρίγωνο που είναι οξυγώνιο.', 'Κάθε τρίγωνο είναι αμβλυγώνιο.'], 'Για να «χαλάσει» το «κάθε», αρκεί ΕΝΑ τρίγωνο που δεν είναι οξυγώνιο. Το «κανένα» λέει πολύ περισσότερα.'],
    ['Υπάρχει τετράγωνο που δεν είναι ρόμβος.', ['Κάθε τετράγωνο είναι ρόμβος.', 'Κανένα τετράγωνο δεν είναι ρόμβος.', 'Υπάρχει τετράγωνο που είναι ρόμβος.', 'Κάθε ρόμβος είναι τετράγωνο.'], 'Η άρνηση του «υπάρχει… που δεν…» είναι «κάθε… είναι…».'],
    ['Κανένα παραλληλόγραμμο δεν έχει κάθετες διαγωνίους.', ['Υπάρχει παραλληλόγραμμο με κάθετες διαγωνίους.', 'Κάθε παραλληλόγραμμο έχει κάθετες διαγωνίους.', 'Κανένα παραλληλόγραμμο δεν έχει ίσες διαγωνίους.', 'Υπάρχει παραλληλόγραμμο χωρίς κάθετες διαγωνίους.'], 'Το «κανένα» χαλάει με ΕΝΑ παράδειγμα: π.χ. ο ρόμβος.'],
    ['Αν ένα τρίγωνο είναι ισόπλευρο, τότε είναι ισοσκελές.', ['Υπάρχει ισόπλευρο τρίγωνο που δεν είναι ισοσκελές.', 'Αν ένα τρίγωνο δεν είναι ισόπλευρο, τότε δεν είναι ισοσκελές.', 'Αν ένα τρίγωνο είναι ισοσκελές, τότε είναι ισόπλευρο.', 'Κανένα ισόπλευρο τρίγωνο δεν είναι ισοσκελές.'], 'Το «αν Ρ τότε Q» σημαίνει «κάθε Ρ είναι Q». Η άρνησή του: «υπάρχει Ρ που δεν είναι Q». Η αντίστροφη ΔΕΝ είναι άρνηση!'],
    ['Όλες οι γωνίες του ΑΒΓΔ είναι ορθές.', ['Τουλάχιστον μία γωνία του ΑΒΓΔ δεν είναι ορθή.', 'Καμία γωνία του ΑΒΓΔ δεν είναι ορθή.', 'Όλες οι γωνίες του ΑΒΓΔ είναι οξείες.', 'Μία γωνία του ΑΒΓΔ είναι ορθή.'], 'Αρκεί μία γωνία να μην είναι ορθή για να μην ισχύει το «όλες».'],
    ['Υπάρχει τρίγωνο με δύο ορθές γωνίες.', ['Κανένα τρίγωνο δεν έχει δύο ορθές γωνίες.', 'Κάθε τρίγωνο έχει δύο ορθές γωνίες.', 'Υπάρχει τρίγωνο χωρίς δύο ορθές γωνίες.', 'Υπάρχει τρίγωνο με μία ορθή γωνία.'], 'Η άρνηση του «υπάρχει» είναι «κανένα» (= «κάθε… δεν»). Εδώ η άρνηση είναι αληθής, αφού οι γωνίες κάνουν 180°.']
  ];
  function QuantApp(root) {
    var VW = 560, VH = 340;
    var b1 = K.bar(root), lab = K.el('label', null, 'Δραστηριότητα: ', b1), selM = K.el('select', null, null, lab);
    [['build', 'Αληθής ή ψευδής; Φτιάξε παράδειγμα ή αντιπαράδειγμα'], ['neg', 'Βρες την άρνηση']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var wB = K.el('div', null, null, root), wN = K.el('div', null, null, root), inf = K.info(root);
    // build
    var rb = K.bar(wB), sS = K.el('select', null, null, K.el('label', null, 'Πρόταση: ', rb)); QST.forEach(function (q, i) { K.el('option', null, (i + 1) + '. ' + q[0], sS).value = String(i); });
    var rb2 = K.bar(wB); K.btn(rb2, 'Αληθής', null, function () { ansB(true); }); K.btn(rb2, 'Ψευδής', null, function () { ansB(false); });
    var bChk = K.btn(rb2, 'Έλεγχος του σχήματός μου ✓', null, function () { chk(); });
    var goal = K.el('div', 'kt-goal', '', wB);
    var svg = K.board(wB, VW, VH, 'Τετράπλευρο με κορυφές που σύρονται, για να φτιάξεις παράδειγμα ή αντιπαράδειγμα');
    var Qd = [[140, 80], [380, 60], [440, 280], [100, 260]], drag = null, need = null;
    function drawB() {
      K.clear(svg); K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg); G.grid(svg, VW, VH, 20);
      var r = G.quadProps(Qd); G.drawQuad(svg, r, { diag: true });
      Qd.forEach(function (p, i) { var c = K.mk('circle', { cx: p[0], cy: p[1], r: 9, fill: G.QCOL[i], stroke: '#fff', 'stroke-width': 2.5, style: 'cursor:move' }, svg); c.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; e.preventDefault(); drag = i; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } }); });
    }
    svg.addEventListener('pointermove', function (e) { if (drag == null) return; var q = K.svgPt(svg, e); Qd[drag] = [Math.max(10, Math.min(VW - 10, Math.round(q[0] / 20) * 20)), Math.max(10, Math.min(VH - 10, Math.round(q[1] / 20) * 20))]; drawB(); });
    function up() { drag = null; } svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    function q() { return QST[+sS.value]; }
    function resetB() { need = null; goal.textContent = '«' + q()[0] + '» Είναι αληθής ή ψευδής;'; bChk.disabled = true; K.say(inf, 'Σκέψου: ' + (q()[1] === 'A' ? 'μια πρόταση «κάθε…» διαψεύδεται με ένα αντιπαράδειγμα, αλλά δεν αποδεικνύεται με παραδείγματα.' : 'μια πρόταση «υπάρχει…» αποδεικνύεται με ένα παράδειγμα.')); drawB(); }
    function ansB(v) {
      var Q = q(), right = v === Q[3];
      if (!right) { K.say(inf, 'Μάλλον όχι. Ξανασκέψου: ' + (Q[1] === 'A' ? 'ισχύει για ΚΑΘΕ τέτοιο τετράπλευρο;' : 'υπάρχει έστω ΕΝΑ τέτοιο τετράπλευρο;'), 'warn'); return; }
      if (Q[2] && ((Q[1] === 'E' && v) || (Q[1] === 'A' && !v))) { need = Q[2]; bChk.disabled = false; goal.textContent = '«' + Q[0] + '» ' + (v ? 'Αληθής: φτιάξε ένα ΠΑΡΑΔΕΙΓΜΑ που το δείχνει.' : 'Ψευδής: φτιάξε ένα ΑΝΤΙΠΑΡΑΔΕΙΓΜΑ.'); K.say(inf, 'Σωστά! Τώρα δείξ’ το: σύρε τις κορυφές και πάτα «Έλεγχος του σχήματός μου».', 'ok'); }
      else { bChk.disabled = true; K.say(inf, 'Σωστά! ' + Q[4] + (Q[1] === 'A' ? ' Μια πρόταση «κάθε…» που ισχύει χρειάζεται αιτιολόγηση: όσα σχήματα κι αν φτιάξεις, δεν φτάνουν.' : ' Μια πρόταση «υπάρχει…» που δεν ισχύει δεν αποδεικνύεται με δοκιμές: πρέπει να αιτιολογήσουμε γιατί ΚΑΝΕΝΑ σχήμα δεν μπορεί να υπάρξει.'), 'ok'); }
    }
    function chk() {
      if (!need) return; var r = G.quadProps(Qd);
      if (r.crossed || r.flat) { K.say(inf, 'Αυτό δεν είναι τετράπλευρο. Μετακίνησε τις κορυφές.', 'warn'); return; }
      var f = facts4(Qd);
      if (need(f)) K.say(inf, 'Πέτυχε! Το σχήμα σου (' + r.name + ') είναι ' + (q()[1] === 'E' ? 'παράδειγμα: η πρόταση «υπάρχει…» αποδείχθηκε με ΕΝΑ σχήμα. ' : 'αντιπαράδειγμα: η πρόταση «κάθε…» διαψεύστηκε με ΕΝΑ σχήμα. ') + q()[4], 'ok');
      else K.say(inf, 'Το σχήμα σου (' + r.name + ') δεν κάνει. Ξαναδιάβασε την πρόταση και κοίτα τις ιδιότητες του σχήματος.', 'warn');
    }
    sS.addEventListener('change', resetB);
    // neg
    var ni = 0, nsc = [0, 0], nq = K.el('div', 'k4-aicard', null, wN), nqt = K.el('div', 'k4-aitext', '', nq), nopt = K.el('div', 'k4-nopt', null, wN), nb = K.bar(wN);
    K.btn(nb, 'Επόμενη →', null, function () { ni = (ni + 1) % NEG.length; showN(); });
    var ndone = false;
    function showN() {
      ndone = false; var N = NEG[ni]; nqt.textContent = 'Πρόταση: «' + N[0] + '» Ποια είναι η άρνησή της;'; K.clear(nopt);
      N[1].map(function (o, i) { return i; }).sort(function () { return Math.random() - 0.5; }).forEach(function (i) { var b = K.btn(nopt, N[1][i], null, function () { if (ndone) return; ndone = true; nsc[1]++; if (!i) nsc[0]++; b.classList.add(i ? 'bad' : 'on'); K.say(inf, (i ? 'Όχι: η σωστή άρνηση είναι «' + N[1][0] + '». ' : 'Σωστά! ') + N[2] + ' Σκορ: ' + nsc[0] + ' / ' + nsc[1] + '.', i ? 'warn' : 'ok'); }); b.classList.add('k4-nb'); });
      K.say(inf, 'Η άρνηση μιας πρότασης είναι αληθής ακριβώς όταν η πρόταση είναι ψευδής. Σκορ: ' + nsc[0] + ' / ' + nsc[1] + '.');
    }
    function mode() { var m = selM.value; wB.style.display = m === 'build' ? '' : 'none'; wN.style.display = m === 'neg' ? '' : 'none'; if (m === 'build') resetB(); else showN(); }
    selM.addEventListener('change', mode);
    mode();
  }

  /* =====================================================================
     4.3 ΚΑΤΑΣΚΕΥΕΣ ΜΕ ΚΑΝΟΝΑ ΚΑΙ ΔΙΑΒΗΤΗ — μικρή μηχανή «δυναμικής γεωμετρίας»
     ===================================================================== */
  var GLET = 'ΑΒΓΔΕΖΗΘΚΛΜΝΞΠΡΣΤΥΦΧΨΩ';
  function vsub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function vadd(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  function vmul(a, k) { return [a[0] * k, a[1] * k]; }
  function vdot(a, b) { return a[0] * b[0] + a[1] * b[1]; }
  function vcr(a, b) { return a[0] * b[1] - a[1] * b[0]; }
  function vd(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
  function okT(k, t) { return k === 'seg' ? t > -1e-6 && t < 1 + 1e-6 : k === 'ray' ? t > -1e-6 : true; }
  function inter(A, B) {
    if (!A || !B || A.t === 'P' || B.t === 'P') return [];
    if (A.t === 'C' && B.t === 'L') return inter(B, A);
    if (A.t === 'L' && B.t === 'L') {
      var d1 = vsub(A.q, A.p), d2 = vsub(B.q, B.p), den = vcr(d1, d2); if (Math.abs(den) < 1e-9) return [];
      var w = vsub(B.p, A.p), t = vcr(w, d2) / den, u = vcr(w, d1) / den;
      if (!okT(A.k, t) || !okT(B.k, u)) return [];
      return [{ p: vadd(A.p, vmul(d1, t)), key: 0 }];
    }
    if (A.t === 'L' && B.t === 'C') {
      var d = vsub(A.q, A.p), L2 = vdot(d, d), f = vsub(A.p, B.c), b = vdot(f, d), c = vdot(f, f) - B.r * B.r, disc = b * b - L2 * c, out = [];
      if (disc < 0) return []; var s = Math.sqrt(disc);
      [(-b - s) / L2, (-b + s) / L2].forEach(function (tt, i) { if (okT(A.k, tt)) out.push({ p: vadd(A.p, vmul(d, tt)), key: i ? 1 : -1 }); });
      return out;
    }
    var D = vd(A.c, B.c); if (D < 1e-9 || D > A.r + B.r + 1e-9 || D < Math.abs(A.r - B.r) - 1e-9) return [];
    var a = (A.r * A.r - B.r * B.r + D * D) / (2 * D), h = Math.sqrt(Math.max(0, A.r * A.r - a * a));
    var uu = [(B.c[0] - A.c[0]) / D, (B.c[1] - A.c[1]) / D], m = vadd(A.c, vmul(uu, a)), n = [-uu[1], uu[0]];
    return [{ p: vadd(m, vmul(n, h)), key: 1 }, { p: vsub(m, vmul(n, h)), key: -1 }];
  }
  function Scene() { this.o = []; this.g = []; }
  Scene.prototype = {
    add: function (ob) { ob.st = this.step || 0; this.o.push(ob); return this.o.length - 1; },
    gp: function (name, x, y) { return this.add({ t: 'P', k: 'given', x: x, y: y, name: name }); },
    gon: function (name, a, b, tt) { return this.add({ t: 'P', k: 'on', a: a, b: b, tt: tt, name: name }); },
    gl: function (a, b, kind) { return this.add({ t: 'L', k: kind, p: a, q: b, given: 1 }); },
    line: function (a, b, kind, aux) { return this.add({ t: 'L', k: kind || 'line', p: a, q: b, aux: aux }); },
    circ: function (c, p) { return this.add({ t: 'C', c: c, p: p }); },
    comp: function (r1, r2, c) { return this.add({ t: 'C', c: c, r1: r1, r2: r2 }); },
    ix: function (a, b, s, name) { return this.add({ t: 'P', k: 'ix', a: a, b: b, s: s, name: name || this.nextName() }); },
    ixPick: function (a, b, fn, name) {
      this.compute(); var cs = inter(this.g[a], this.g[b]), best = null;
      cs.forEach(function (c) { if (!best || fn(c.p) < fn(best.p)) best = c; });
      return this.ix(a, b, best ? best.key : 1, name);
    },
    nextName: function () {
      var used = {}; this.o.forEach(function (ob) { if (ob.name) used[ob.name] = 1; });
      for (var r = 0; r < 9; r++) for (var i = 0; i < GLET.length; i++) { var nm = GLET[i] + (r ? String(r) : ''); if (!used[nm]) return nm; }
      return '?';
    },
    compute: function () {
      var g = this.g = [], o = this.o;
      o.forEach(function (ob, i) {
        var r = null;
        if (ob.t === 'P') {
          if (ob.k === 'given' || ob.k === 'free') r = [ob.x, ob.y];
          else if (ob.k === 'on') { if (g[ob.a] && g[ob.b]) r = vadd(g[ob.a].p, vmul(vsub(g[ob.b].p, g[ob.a].p), ob.tt)); }
          else { inter(g[ob.a], g[ob.b]).forEach(function (c) { if (c.key === ob.s) r = c.p; }); }
          if (r) r = { t: 'P', p: r };
        } else if (ob.t === 'L') {
          if (g[ob.p] && g[ob.q] && vd(g[ob.p].p, g[ob.q].p) > 1e-6) r = { t: 'L', k: ob.k, p: g[ob.p].p, q: g[ob.q].p };
        } else {
          var c = g[ob.c], rad = null;
          if (c && ob.p != null && g[ob.p]) rad = vd(c.p, g[ob.p].p);
          if (c && ob.r1 != null && g[ob.r1] && g[ob.r2]) rad = vd(g[ob.r1].p, g[ob.r2].p);
          if (rad != null && rad > 1e-6) r = { t: 'C', c: c.p, r: rad };
        }
        g[i] = r;
      });
      // για την inter() οι κόμβοι σημείων δεν χρειάζονται
      return g;
    },
    idx: function (name) { for (var i = 0; i < this.o.length; i++) if (this.o[i].name === name) return i; return -1; },
    P: function (name) { if (this.g.length !== this.o.length) this.compute(); var g = this.g[this.idx(name)]; return g ? g.p : null; },
    each: function (t, fn, onlyUser) { var self = this; return this.o.some(function (ob, i) { return ob.t === t && self.g[i] && !(onlyUser && ob.given) && fn(self.g[i], ob, i); }); },
    moves: function () { return this.o.filter(function (ob) { return (ob.t === 'L' || ob.t === 'C') && !ob.given; }).length; }
  };
  function distLine(L, X) { var d = vsub(L.q, L.p); return Math.abs(vcr(d, vsub(X, L.p))) / Math.hypot(d[0], d[1]); }
  function dirDeg(p, q) { var a = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI; return (a + 360) % 180; }
  function adiff(a, b) { var x = Math.abs(a - b) % 180; return Math.min(x, 180 - x); }
  function eqLen(a, b) { return Math.abs(a - b) < 0.006 * Math.max(a, b) + 0.5; }
  function angAtDeg(V, A, B) { var u = vsub(A, V), w = vsub(B, V); return Math.acos(Math.max(-1, Math.min(1, vdot(u, w) / Math.hypot(u[0], u[1]) / Math.hypot(w[0], w[1])))) * 180 / Math.PI; }
  var ANGT = 0.35;
  function rayPt(O, deg, r) { var a = deg * Math.PI / 180; return [O[0] + r * Math.cos(a), O[1] - r * Math.sin(a)]; }

  function drawScene(svg, S, VW, VH, opt) {
    opt = opt || {};
    var g = S.compute();
    K.clear(svg); K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
    var cur = opt.cur;
    function col(ob, base) { return cur != null && ob.st === cur ? '#e07a00' : base; }
    S.o.forEach(function (ob, i) {
      var q = g[i]; if (!q || ob.t !== 'C') return;
      K.mk('circle', { cx: q.c[0], cy: q.c[1], r: q.r, fill: 'none', stroke: col(ob, '#2e86ab'), 'stroke-width': cur != null && ob.st === cur ? 2.2 : 1.5, 'stroke-opacity': 0.85 }, svg);
    });
    S.o.forEach(function (ob, i) {
      var q = g[i]; if (!q || ob.t !== 'L') return;
      var d = vsub(q.q, q.p), L = Math.hypot(d[0], d[1]), u = vmul(d, 1 / L), a = q.p, b = q.q;
      if (ob.k === 'line') { a = vsub(q.p, vmul(u, 3000)); b = vadd(q.p, vmul(u, 3000)); }
      if (ob.k === 'ray') b = vadd(q.p, vmul(u, 3000));
      var c = ob.given ? '#23262b' : col(ob, '#6a4c93');
      K.mk('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: c, 'stroke-width': ob.given ? 2.6 : 2, 'stroke-dasharray': ob.aux ? '6 4' : null, 'stroke-linecap': 'round' }, svg);
    });
    if (opt.extra) opt.extra(svg, g);
    S.o.forEach(function (ob, i) {
      var q = g[i]; if (!q || ob.t !== 'P') return;
      var giv = ob.k === 'given' || ob.k === 'on', f = giv ? '#23262b' : ob.k === 'free' ? '#8a8f98' : col(ob, '#d1495b');
      if (opt.sel && opt.sel.indexOf(i) >= 0) K.mk('circle', { cx: q.p[0], cy: q.p[1], r: 11, fill: 'none', stroke: '#e07a00', 'stroke-width': 2.5 }, svg);
      K.mk('circle', { cx: q.p[0], cy: q.p[1], r: giv ? 6 : 5, fill: f, stroke: '#fff', 'stroke-width': 1.5, 'data-i': i, style: opt.drag && (giv || ob.k === 'free') ? 'cursor:move' : null }, svg);
      if (ob.name && !ob.noLabel) K.txt(svg, q.p[0] + 8, q.p[1] - 8, ob.name, { 'font-size': 15, 'font-weight': 700, fill: f });
    });
    return g;
  }
  function tickSeg(svg, p, q, n, c) {
    var m = vmul(vadd(p, q), 0.5), d = vsub(q, p), L = Math.hypot(d[0], d[1]), u = vmul(d, 1 / L), w = [-u[1], u[0]];
    for (var k = 0; k < n; k++) { var off = (k - (n - 1) / 2) * 5, cc = vadd(m, vmul(u, off)); K.mk('line', { x1: cc[0] - w[0] * 7, y1: cc[1] - w[1] * 7, x2: cc[0] + w[0] * 7, y2: cc[1] + w[1] * 7, stroke: c || '#d1495b', 'stroke-width': 2.4 }, svg); }
  }
  function rightAt(svg, V, A, B) {
    var u = vsub(A, V), w = vsub(B, V); u = vmul(u, 12 / Math.hypot(u[0], u[1])); w = vmul(w, 12 / Math.hypot(w[0], w[1]));
    K.mk('polyline', { points: K.P([vadd(V, u), vadd(vadd(V, u), w), vadd(V, w)]), fill: 'none', stroke: '#d1495b', 'stroke-width': 2 }, svg);
  }

  /* ---- 7. Το εργαστήριο του Ευκλείδη: προκλήσεις κατασκευής ---- */
  var CH43 = [
    { n: 'Ισόπλευρο τρίγωνο (Ευκλείδης Ι.1)', d: 'Κατασκεύασε σημείο Γ ώστε το τρίγωνο ΑΒΓ να είναι ισόπλευρο.', rec: 2,
      giv: function (S) { var A = S.gp('Α', 220, 260), B = S.gp('Β', 380, 260); S.gl(A, B, 'seg'); },
      goal: function (S) { var A = S.P('Α'), B = S.P('Β'), l = vd(A, B); return S.each('P', function (q, ob) { return ob.k === 'ix' && eqLen(vd(q.p, A), l) && eqLen(vd(q.p, B), l); }); },
      hints: ['Ένα σημείο Γ με ΓΑ = ΑΒ βρίσκεται πάνω σε έναν κύκλο. Ποιον;', 'Κύκλος με κέντρο Α που περνά από το Β, και κύκλος με κέντρο Β που περνά από το Α.', 'Το Γ είναι ένα από τα σημεία τομής των δύο κύκλων.'] },
    { n: 'Μεσοκάθετος τμήματος', d: 'Κατασκεύασε τη μεσοκάθετο του τμήματος ΑΒ.', rec: 3,
      giv: function (S) { var A = S.gp('Α', 190, 230), B = S.gp('Β', 410, 270); S.gl(A, B, 'seg'); },
      goal: function (S) { var A = S.P('Α'), B = S.P('Β'), M = vmul(vadd(A, B), 0.5), dd = dirDeg(A, B); return S.each('L', function (q) { return distLine(q, M) < 0.8 && Math.abs(adiff(dirDeg(q.p, q.q), dd) - 90) < ANGT; }, true); },
      hints: ['Τα σημεία της μεσοκαθέτου ισαπέχουν από το Α και το Β.', 'Δύο κύκλοι με ίσες ακτίνες, με κέντρα Α και Β, τέμνονται σε δύο τέτοια σημεία.', 'Κύκλος(Α, από Β), κύκλος(Β, από Α), και ευθεία από τα δύο σημεία τομής.'] },
    { n: 'Μέσο τμήματος', d: 'Κατασκεύασε το μέσο Μ του τμήματος ΑΒ.', rec: 3,
      giv: function (S) { var A = S.gp('Α', 170, 300), B = S.gp('Β', 430, 220); S.gl(A, B, 'seg'); },
      goal: function (S) { var M = vmul(vadd(S.P('Α'), S.P('Β')), 0.5); return S.each('P', function (q, ob) { return ob.k === 'ix' && vd(q.p, M) < 0.8; }); },
      hints: ['Το μέσο βρίσκεται πάνω στη μεσοκάθετο.', 'Κατασκεύασε πρώτα τη μεσοκάθετο.', 'Το μέσο είναι η τομή της μεσοκαθέτου με το ΑΒ: πάτα με το εργαλείο «Σημείο» πάνω στην τομή.'] },
    { n: 'Διχοτόμος γωνίας', d: 'Κατασκεύασε τη διχοτόμο της γωνίας ΑΟΒ.', rec: 4,
      giv: function (S) { var O = S.gp('Ο', 130, 330), A = S.gp('Α', 400, 330), p = rayPt([130, 330], 52, 260), B = S.gp('Β', p[0], p[1]); S.gl(O, A, 'ray'); S.gl(O, B, 'ray'); },
      goal: function (S) { var O = S.P('Ο'), A = S.P('Α'), B = S.P('Β'); var u = vsub(A, O), w = vsub(B, O); u = vmul(u, 1 / Math.hypot(u[0], u[1])); w = vmul(w, 1 / Math.hypot(w[0], w[1])); var bis = dirDeg(O, vadd(O, vadd(u, w))); return S.each('L', function (q) { return distLine(q, O) < 0.8 && adiff(dirDeg(q.p, q.q), bis) < ANGT; }, true); },
      hints: ['Πάρε πάνω στις δύο πλευρές δύο σημεία που απέχουν το ίδιο από το Ο: ένας κύκλος με κέντρο Ο τις τέμνει.', 'Από τα δύο σημεία που βρήκες, κάνε δύο κύκλους με ίσες ακτίνες (ο ένας από το άλλο).', 'Η ευθεία από το Ο στο νέο σημείο τομής είναι η διχοτόμος.'] },
    { n: 'Κάθετη από σημείο εκτός ευθείας', d: 'Από το Σ φέρε την κάθετη στην ευθεία ΚΛ.', rec: 3,
      giv: function (S) { var Kp = S.gp('Κ', 110, 290), L = S.gp('Λ', 470, 290); S.gp('Σ', 260, 130); S.gl(Kp, L, 'line'); },
      goal: function (S) { var Kp = S.P('Κ'), L = S.P('Λ'), Sg = S.P('Σ'), dd = dirDeg(Kp, L); return S.each('L', function (q) { return distLine(q, Sg) < 0.8 && Math.abs(adiff(dirDeg(q.p, q.q), dd) - 90) < ANGT; }, true); },
      hints: ['Δύο κύκλοι με κέντρα πάνω στην ευθεία, που περνούν από το Σ, τέμνονται ξανά σε ένα σημείο Σ΄ συμμετρικό του Σ.', 'Κύκλος(Κ, από Σ) και κύκλος(Λ, από Σ).', 'Η ευθεία ΣΣ΄ είναι η κάθετη.'] },
    { n: 'Κάθετη σε σημείο της ευθείας', d: 'Φέρε την κάθετη στην ευθεία ΚΛ στο σημείο της Σ.', rec: 4,
      giv: function (S) { var Kp = S.gp('Κ', 200, 300), L = S.gp('Λ', 480, 300); S.gl(Kp, L, 'line'); S.gon('Σ', Kp, L, 0.32); },
      goal: function (S) { var Kp = S.P('Κ'), L = S.P('Λ'), Sg = S.P('Σ'), dd = dirDeg(Kp, L); return S.each('L', function (q) { return distLine(q, Sg) < 0.8 && Math.abs(adiff(dirDeg(q.p, q.q), dd) - 90) < ANGT; }, true); },
      hints: ['Φτιάξε πάνω στην ευθεία δύο σημεία που απέχουν το ίδιο από το Σ: ο κύκλος(Σ, από Κ) τέμνει την ευθεία ξανά.', 'Τότε το Σ είναι το μέσο ενός τμήματος. Τι ξέρεις να κατασκευάζεις για ένα τμήμα;', 'Η μεσοκάθετος του τμήματος περνά από το Σ.'] },
    { n: 'Παράλληλη από σημείο', d: 'Από το Σ φέρε την παράλληλη προς την ευθεία ΚΛ.', rec: 4,
      giv: function (S) { var Kp = S.gp('Κ', 150, 300), L = S.gp('Λ', 460, 300); S.gp('Σ', 230, 170); S.gl(Kp, L, 'line'); },
      goal: function (S) { var Kp = S.P('Κ'), L = S.P('Λ'), Sg = S.P('Σ'), dd = dirDeg(Kp, L); return S.each('L', function (q) { return distLine(q, Sg) < 0.8 && adiff(dirDeg(q.p, q.q), dd) < ANGT; }, true); },
      hints: ['Σκέψου έναν ρόμβο: οι απέναντι πλευρές του είναι παράλληλες.', 'Κύκλος(Κ, από Σ): τέμνει την ευθεία στο Χ. Τότε ΚΣ = ΚΧ.', 'Κύκλος(Χ, από Κ) και κύκλος(Σ, από Κ): το νέο σημείο τομής Υ κάνει το ΚΧΥΣ ρόμβο. Ευθεία ΣΥ.'] },
    { n: 'Τρίγωνο με τρεις πλευρές', d: 'Κατασκεύασε σημείο Α ώστε ΑΒ = γ και ΑΓ = β (τα μήκη β, γ δίνονται πάνω). Χρησιμοποίησε τον διαβήτη μεταφοράς.', rec: 2,
      giv: function (S) { var B = S.gp('Β', 200, 340), G2 = S.gp('Γ', 420, 340); S.gl(B, G2, 'seg'); var a = S.gp('β₁', 60, 60), b = S.gp('β₂', 245, 60), c = S.gp('γ₁', 330, 60), d = S.gp('γ₂', 480, 60); S.gl(a, b, 'seg'); S.gl(c, d, 'seg'); [a, b, c, d].forEach(function (i) { S.o[i].noLabel = 1; }); },
      lab: function (svg, S) { var a = S.P('β₁'), b = S.P('β₂'), c = S.P('γ₁'), d = S.P('γ₂'); if (a && b) K.txt(svg, (a[0] + b[0]) / 2, a[1] - 10, 'β', { 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 700, fill: '#23262b' }); if (c && d) K.txt(svg, (c[0] + d[0]) / 2, c[1] - 10, 'γ', { 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 700, fill: '#23262b' }); },
      goal: function (S) { var B = S.P('Β'), G2 = S.P('Γ'), bl = vd(S.P('β₁'), S.P('β₂')), gl = vd(S.P('γ₁'), S.P('γ₂')); return S.each('P', function (q, ob) { return ob.k === 'ix' && eqLen(vd(q.p, B), gl) && eqLen(vd(q.p, G2), bl); }); },
      hints: ['Το Α απέχει γ από το Β: βρίσκεται σε κύκλο με κέντρο Β και ακτίνα γ.', 'Με τον «Διαβήτη (μεταφορά)»: πάτα τα άκρα του γ, μετά το Β. Το ίδιο με το β και το Γ.', 'Το Α είναι σημείο τομής των δύο κύκλων.'] },
    { n: 'Αντιγραφή γωνίας', d: 'Φέρε από το Ο΄ ευθεία που σχηματίζει με την ημιευθεία Ο΄Π γωνία ίση με τη γωνία ΑΟΒ.', rec: 4,
      giv: function (S) { var O = S.gp('Ο', 70, 330), A = S.gp('Α', 240, 330), p = rayPt([70, 330], 40, 190), B = S.gp('Β', p[0], p[1]); S.gl(O, A, 'ray'); S.gl(O, B, 'ray'); var O2 = S.gp('Ο΄', 320, 360), P2 = S.gp('Π', 560, 360); S.gl(O2, P2, 'ray'); },
      goal: function (S) { var th = angAtDeg(S.P('Ο'), S.P('Α'), S.P('Β')), O2 = S.P('Ο΄'), dd = dirDeg(O2, S.P('Π')); return S.each('L', function (q) { return distLine(q, O2) < 0.8 && Math.abs(adiff(dirDeg(q.p, q.q), dd) - Math.min(th, 180 - th)) < ANGT; }, true); },
      hints: ['Μια γωνία «αντιγράφεται» αν αντιγράψεις ένα τρίγωνο με κορυφή την κορυφή της.', 'Κύκλος(Ο, από Α) τέμνει την ΟΒ στο Β΄. Με τον διαβήτη μεταφοράς, μεταφέρεις το ΟΑ στο Ο΄ και το ΑΒ΄ στο νέο σημείο της Ο΄Π.', 'Το τρίγωνο που φτιάχνεις έχει τις ίδιες τρεις πλευρές με το ΟΑΒ΄· η ευθεία από το Ο΄ στην κορυφή του είναι η ζητούμενη.'] },
    { n: 'Κύκλος από τρία σημεία', d: 'Κατασκεύασε τον κύκλο που περνά από τα Α, Β, Γ.', rec: 7,
      giv: function (S) { S.gp('Α', 220, 300); S.gp('Β', 400, 320); S.gp('Γ', 310, 150); },
      goal: function (S) { var A = S.P('Α'), B = S.P('Β'), G2 = S.P('Γ'); return S.each('C', function (q) { return eqLen(vd(q.c, A), q.r) && eqLen(vd(q.c, B), q.r) && eqLen(vd(q.c, G2), q.r); }); },
      hints: ['Το κέντρο ισαπέχει από το Α και το Β: είναι πάνω στη μεσοκάθετο του ΑΒ.', 'Ισαπέχει επίσης από το Β και το Γ.', 'Τομή δύο μεσοκαθέτων = κέντρο. Μετά κύκλος από το κέντρο που περνά από το Α.'] },
    { n: 'Ελεύθερο εργαστήριο', d: 'Κατασκεύασε ό,τι θέλεις. Τα μαύρα σημεία σύρονται.', rec: 0, free: 1,
      giv: function (S) { var A = S.gp('Α', 220, 260), B = S.gp('Β', 380, 260); S.gl(A, B, 'seg'); }, goal: function () { return false; }, hints: ['Δοκίμασε να κατασκευάσεις ένα κανονικό εξάγωνο: η ακτίνα του κύκλου «χωράει» ακριβώς έξι φορές πάνω του!'] }
  ];
  var TOOLS43 = [['move', '✋ Μετακίνηση', 'Σύρε τα μαύρα (δεδομένα) και τα γκρι (ελεύθερα) σημεία.'], ['point', '• Σημείο', 'Πάτα σε ένα σημείο τομής για να το ορίσεις, ή οπουδήποτε για ελεύθερο σημείο.'], ['line', '⟷ Ευθεία', 'Κανόνας: πάτα δύο σημεία.'], ['seg', '— Τμήμα', 'Πάτα δύο σημεία.'], ['circ', '◯ Κύκλος', 'Πάτα πρώτα το κέντρο και μετά ένα σημείο από το οποίο περνά.'], ['comp', '⌒ Διαβήτης (μεταφορά)', 'Πάτα δύο σημεία (το άνοιγμα του διαβήτη) και μετά το κέντρο.']];
  function EuclidApp(root) {
    var VW = 600, VH = 480;
    var b1 = K.bar(root), sel = K.el('select', null, null, K.el('label', null, 'Πρόκληση: ', b1));
    CH43.forEach(function (c, i) { K.el('option', null, (c.free ? '' : (i + 1) + '. ') + c.n, sel).value = String(i); });
    var b2 = K.bar(root), tb = {};
    TOOLS43.forEach(function (t) { tb[t[0]] = K.btn(b2, t[1], t[2], function () { setTool(t[0]); }); });
    var b3 = K.bar(root);
    K.btn(b3, '↶ Αναίρεση', null, function () { if (hist.length) { S.o.length = hist.pop(); pend = []; draw(); check(); } });
    K.btn(b3, '⟲ Από την αρχή', null, function () { load(); });
    K.btn(b3, '💡 Βοήθεια', null, function () { var h = ch().hints; K.say(inf, '💡 ' + h[Math.min(hi, h.length - 1)]); hi++; });
    var goalEl = K.el('div', 'kt-goal', '', root);
    var svg = K.board(root, VW, VH, 'Φύλλο κατασκευής με κανόνα και διαβήτη');
    var inf = K.info(root);
    var S, tool = 'circ', pend = [], hist = [], hi = 0, drag = null, solved = false, prev = null;
    function ch() { return CH43[+sel.value]; }
    function setTool(t) { tool = t; pend = []; for (var k in tb) tb[k].classList.toggle('on', k === t); TOOLS43.forEach(function (x) { if (x[0] === t) K.say(inf, x[2]); }); if (S) draw(); }
    function load() { S = new Scene(); ch().giv(S); hist = []; pend = []; hi = 0; solved = false; draw(); status(); K.say(inf, ch().d + ' Διάλεξε εργαλείο και ξεκίνα.'); }
    function status() { var c = ch(); goalEl.textContent = c.d + (c.free ? '' : '  ·  Κινήσεις: ' + S.moves() + '  ·  Ρεκόρ: ' + c.rec) + (solved ? '  ✓' : ''); }
    function draw() {
      drawScene(svg, S, VW, VH, { sel: pend, drag: tool === 'move', extra: function (s) { if (ch().lab) ch().lab(s, S); if (prev) prev(s); } });
    }
    function pick(pt, create) {
      var g = S.compute(), best = -1, bd = 14;
      S.o.forEach(function (ob, i) { if (ob.t === 'P' && g[i]) { var d = vd(g[i].p, pt); if (d < bd) { bd = d; best = i; } } });
      if (best >= 0 || !create) return best;
      var cv = []; S.o.forEach(function (ob, i) { if ((ob.t === 'L' || ob.t === 'C') && g[i]) cv.push(i); });
      var bc = null; bd = 14;
      for (var a = 0; a < cv.length; a++) for (var b = a + 1; b < cv.length; b++) inter(g[cv[a]], g[cv[b]]).forEach(function (c) { var d = vd(c.p, pt); if (d < bd) { bd = d; bc = [cv[a], cv[b], c.key]; } });
      if (bc) return S.ix(bc[0], bc[1], bc[2]);
      return S.add({ t: 'P', k: 'free', x: pt[0], y: pt[1], name: S.nextName() });
    }
    svg.addEventListener('pointerdown', function (e) {
      if (!K.onTap(e)) return; e.preventDefault();
      var pt = K.svgPt(svg, e);
      if (tool === 'move') { var i = pick(pt, false); if (i >= 0 && (S.o[i].k === 'given' || S.o[i].k === 'free' || S.o[i].k === 'on')) { drag = i; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } } return; }
      var n0 = S.o.length;
      if (tool === 'point') { var j = pick(pt, false); if (j >= 0) { K.say(inf, 'Εδώ υπάρχει ήδη το σημείο ' + S.o[j].name + '.'); return; } hist.push(n0); pick(pt, true); draw(); check(); return; }
      var k = pick(pt, true); pend.push(k);
      var need = tool === 'comp' ? 3 : 2;
      if (pend.length === 2 && pend[0] === pend[1]) { pend.pop(); if (S.o.length > n0) S.o.length = n0; draw(); return; }
      if (pend.length < need) { if (S.o.length > n0) hist.push(n0); draw(); return; }
      var start = S.o.length > n0 ? n0 : S.o.length;
      if (tool === 'line' || tool === 'seg') S.line(pend[0], pend[1], tool === 'line' ? 'line' : 'seg');
      else if (tool === 'circ') S.circ(pend[0], pend[1]);
      else S.comp(pend[0], pend[1], pend[2]);
      hist.push(start); pend = []; prev = null; draw(); check();
    });
    svg.addEventListener('pointermove', function (e) {
      var pt = K.svgPt(svg, e);
      if (drag != null) {
        var ob = S.o[drag];
        if (ob.k === 'on') { var g = S.compute(), A = g[ob.a].p, B = g[ob.b].p, d = vsub(B, A); ob.tt = Math.max(-0.5, Math.min(1.5, vdot(vsub(pt, A), d) / vdot(d, d))); }
        else { ob.x = Math.max(8, Math.min(VW - 8, pt[0])); ob.y = Math.max(8, Math.min(VH - 8, pt[1])); }
        draw(); return;
      }
      if (pend.length && (tool === 'circ' || tool === 'line' || tool === 'seg' || (tool === 'comp' && pend.length === 2))) {
        var g2 = S.compute();
        prev = function (s) {
          var a = g2[pend[0]] && g2[pend[0]].p; if (!a) return;
          if (tool === 'circ') K.mk('circle', { cx: a[0], cy: a[1], r: vd(a, pt), fill: 'none', stroke: '#e07a00', 'stroke-dasharray': '5 4', 'stroke-width': 1.4 }, s);
          else if (tool === 'comp') K.mk('circle', { cx: pt[0], cy: pt[1], r: vd(a, g2[pend[1]].p), fill: 'none', stroke: '#e07a00', 'stroke-dasharray': '5 4', 'stroke-width': 1.4 }, s);
          else K.mk('line', { x1: a[0], y1: a[1], x2: pt[0], y2: pt[1], stroke: '#e07a00', 'stroke-dasharray': '5 4', 'stroke-width': 1.4 }, s);
        };
        draw();
      }
    });
    function up() { if (drag != null) { drag = null; check(); } }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    function robust() {
      var c = ch(), gv = S.o.filter(function (ob) { return ob.k === 'given' || ob.k === 'on'; }), save = gv.map(function (ob) { return [ob.x, ob.y, ob.tt]; }), ok = 0, seed = 7;
      function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 - 0.5; }
      for (var t = 0; t < 8; t++) {
        gv.forEach(function (ob) { if (ob.k === 'on') ob.tt += rnd() * 0.16; else { ob.x += rnd() * 50; ob.y += rnd() * 50; } });
        S.compute(); if (c.goal(S)) ok++;
        gv.forEach(function (ob, i) { ob.x = save[i][0]; ob.y = save[i][1]; ob.tt = save[i][2]; });
      }
      S.compute(); return ok;
    }
    function check() {
      S.compute(); status(); var c = ch(); if (c.free) return;
      if (!c.goal(S)) { if (solved) { solved = false; status(); } return; }
      var ok = robust(), m = S.moves();
      if (ok === 8) { solved = true; status(); K.say(inf, '✓ Πέτυχε! Και η κατασκευή σου «αντέχει»: μετακίνησα 8 φορές τα δεδομένα και έμεινε σωστή, γιατί στηρίζεται σε ιδιότητες και όχι στο μάτι. Κινήσεις: ' + m + (m <= c.rec ? ' — ίσες με το ρεκόρ! 🏆' : ' (ρεκόρ: ' + c.rec + '· μπορείς με λιγότερες;)'), 'ok'); }
      else K.say(inf, 'Εδώ φαίνεται σωστό, αλλά όταν μετακίνησα τα δεδομένα, η κατασκευή χάλασε ' + (8 - ok) + ' φορές στις 8. Μήπως κάποιο σημείο μπήκε «με το μάτι» και όχι ως τομή;', 'warn');
    }
    sel.addEventListener('change', load);
    load(); setTool('circ');
  }

  /* ---- 8. Γιατί λειτουργεί: κατασκευές βήμα-βήμα με αιτιολόγηση ---- */
  var WHY = [
    { n: 'Ισόπλευρο τρίγωνο (Ευκλείδης Ι.1)', giv: function (S) { var A = S.gp('Α', 220, 250), B = S.gp('Β', 380, 250); S.gl(A, B, 'seg'); },
      steps: [
        [function (S, R) { R.c1 = S.circ(S.idx('Α'), S.idx('Β')); }, 'Κύκλος με κέντρο Α που περνά από το Β.', 'Κάθε σημείο του απέχει από το Α όσο το ΑΒ (ακτίνα).'],
        [function (S, R) { R.c2 = S.circ(S.idx('Β'), S.idx('Α')); }, 'Κύκλος με κέντρο Β που περνά από το Α.', 'Κάθε σημείο του απέχει από το Β όσο το ΒΑ.'],
        [function (S, R) { R.G = S.ix(R.c1, R.c2, -1, 'Γ'); }, 'Το Γ είναι σημείο τομής των δύο κύκλων.', 'Είναι πάνω και στους δύο κύκλους: ΓΑ = ΑΒ και ΓΒ = ΒΑ.'],
        [function (S, R) { S.line(R.G, S.idx('Α'), 'seg'); S.line(R.G, S.idx('Β'), 'seg'); }, 'Ενώνω το Γ με το Α και το Β.', 'Αφού ΓΑ = ΑΒ και ΓΒ = ΑΒ, έχουμε ΓΑ = ΓΒ = ΑΒ: το ΑΒΓ είναι ισόπλευρο, όπου κι αν βρίσκονται τα Α, Β. (Ο Ευκλείδης θεώρησε αυτονόητο ότι οι κύκλοι τέμνονται· αυτό το κενό καλύφθηκε αργότερα με αξιώματα.)']],
      eq: [[['Α', 'Β'], ['Α', 'Γ'], ['Β', 'Γ']]], right: [] },
    { n: 'Μεσοκάθετος και μέσο', giv: function (S) { var A = S.gp('Α', 190, 240), B = S.gp('Β', 410, 270); S.gl(A, B, 'seg'); },
      steps: [
        [function (S, R) { R.c1 = S.circ(S.idx('Α'), S.idx('Β')); R.c2 = S.circ(S.idx('Β'), S.idx('Α')); }, 'Δύο κύκλοι: κέντρο Α από το Β, και κέντρο Β από το Α.', 'Έχουν την ίδια ακτίνα, ΑΒ.'],
        [function (S, R) { R.G = S.ix(R.c1, R.c2, -1, 'Γ'); R.D = S.ix(R.c1, R.c2, 1, 'Δ'); }, 'Τα σημεία τομής τους Γ και Δ.', 'Κάθε σημείο τομής απέχει ΑΒ και από το Α και από το Β: ΓΑ = ΓΒ = ΔΑ = ΔΒ = ΑΒ.'],
        [function (S, R) { S.line(R.G, S.idx('Α'), 'seg', 1); S.line(R.G, S.idx('Β'), 'seg', 1); S.line(R.D, S.idx('Α'), 'seg', 1); S.line(R.D, S.idx('Β'), 'seg', 1); }, 'Βλέπω το τετράπλευρο ΑΓΒΔ.', 'Έχει τέσσερις ίσες πλευρές: είναι ρόμβος (4.1)!'],
        [function (S, R) { R.L = S.line(R.G, R.D, 'line'); R.M = S.ix(R.L, 2, 0, 'Μ'); }, 'Φέρνω την ευθεία ΓΔ. Τέμνει το ΑΒ στο Μ.', 'Οι διαγώνιοι του ρόμβου είναι κάθετες και διχοτομούνται. Άρα η ΓΔ είναι κάθετη στο ΑΒ και περνά από το μέσο του Μ: είναι η μεσοκάθετος.']],
      eq: [[['Α', 'Γ'], ['Β', 'Γ'], ['Α', 'Δ'], ['Β', 'Δ']], [['Α', 'Μ'], ['Μ', 'Β']]], right: [['Μ', 'Β', 'Γ']] },
    { n: 'Διχοτόμος γωνίας', giv: function (S) { var O = S.gp('Ο', 110, 340), A = S.gp('Α', 330, 340), p = rayPt([110, 340], 56, 300), B = S.gp('Β', p[0], p[1]); S.gl(O, A, 'ray'); S.gl(O, B, 'ray'); },
      steps: [
        [function (S, R) { R.c = S.circ(S.idx('Ο'), S.idx('Α')); R.E = S.ix(4, R.c, 1, 'Ε'); }, 'Κύκλος με κέντρο Ο που περνά από το Α· τέμνει την ΟΒ στο Ε.', 'ΟΑ = ΟΕ (ακτίνες).'],
        [function (S, R) { R.c1 = S.circ(S.idx('Α'), R.E); R.c2 = S.circ(R.E, S.idx('Α')); }, 'Δύο κύκλοι: κέντρο Α από το Ε, και κέντρο Ε από το Α.', 'Ίσες ακτίνες, ΑΕ.'],
        [function (S, R) { var O = S.P('Ο'); R.D = S.ixPick(R.c1, R.c2, function (p) { return -vd(p, O); }, 'Δ'); S.line(S.idx('Α'), R.D, 'seg', 1); S.line(R.E, R.D, 'seg', 1); }, 'Το σημείο τομής Δ (το μακρινό από το Ο).', 'ΑΔ = ΕΔ. Το ΟΑΔΕ έχει δύο ζεύγη διαδοχικών ίσων πλευρών: είναι δελτοειδές (4.1).'],
        [function (S, R) { S.line(S.idx('Ο'), R.D, 'ray'); }, 'Φέρνω την ημιευθεία ΟΔ.', 'Η διαγώνιος ΟΔ του δελτοειδούς είναι άξονας συμμετρίας του. Η συμμετρία στέλνει την ΟΑ στην ΟΕ, άρα οι γωνίες ΑΟΔ και ΔΟΕ είναι ίσες: η ΟΔ είναι η διχοτόμος.']],
      eq: [[['Ο', 'Α'], ['Ο', 'Ε']], [['Α', 'Δ'], ['Ε', 'Δ']]], right: [] },
    { n: 'Κάθετη από σημείο εκτός ευθείας', giv: function (S) { var Kp = S.gp('Κ', 120, 280), L = S.gp('Λ', 460, 280); S.gp('Σ', 250, 120); S.gl(Kp, L, 'line'); },
      steps: [
        [function (S, R) { R.c1 = S.circ(S.idx('Κ'), S.idx('Σ')); R.c2 = S.circ(S.idx('Λ'), S.idx('Σ')); }, 'Δύο κύκλοι: κέντρο Κ από το Σ, και κέντρο Λ από το Σ.', 'Περνούν και οι δύο από το Σ.'],
        [function (S, R) { var Sg = S.P('Σ'); R.T = S.ixPick(R.c1, R.c2, function (p) { return -vd(p, Sg); }, 'Τ'); ['Κ', 'Λ'].forEach(function (n) { S.line(S.idx(n), S.idx('Σ'), 'seg', 1); S.line(S.idx(n), R.T, 'seg', 1); }); }, 'Τέμνονται ξανά στο Τ.', 'ΚΣ = ΚΤ και ΛΣ = ΛΤ (ακτίνες): το ΚΣΛΤ είναι δελτοειδές, με άξονα συμμετρίας την ευθεία ΚΛ.'],
        [function (S, R) { R.L = S.line(S.idx('Σ'), R.T, 'line'); R.H = S.ix(3, R.L, 0, 'Η'); }, 'Φέρνω την ευθεία ΣΤ.', 'Οι διαγώνιοι του δελτοειδούς είναι κάθετες: ΣΤ ⟂ ΚΛ. Επιπλέον το Τ είναι το συμμετρικό του Σ ως προς την ευθεία (3.3).']],
      eq: [[['Κ', 'Σ'], ['Κ', 'Τ']], [['Λ', 'Σ'], ['Λ', 'Τ']]], right: [['Η', 'Λ', 'Σ']] },
    { n: 'Παράλληλη από σημείο (ρόμβος)', giv: function (S) { var Kp = S.gp('Κ', 140, 300), L = S.gp('Λ', 480, 300); S.gp('Σ', 220, 170); S.gl(Kp, L, 'line'); },
      steps: [
        [function (S, R) { R.c = S.circ(S.idx('Κ'), S.idx('Σ')); R.X = S.ix(3, R.c, 1, 'Χ'); }, 'Κύκλος με κέντρο Κ από το Σ· τέμνει την ευθεία στο Χ.', 'ΚΣ = ΚΧ (ακτίνες).'],
        [function (S, R) { R.c1 = S.circ(R.X, S.idx('Κ')); R.c2 = S.circ(S.idx('Σ'), S.idx('Κ')); }, 'Δύο κύκλοι: κέντρο Χ από το Κ, και κέντρο Σ από το Κ.', 'Οι ακτίνες τους είναι ΧΚ και ΣΚ, ίσες με ΚΣ.'],
        [function (S, R) { var Kq = S.P('Κ'); R.Y = S.ixPick(R.c1, R.c2, function (p) { return -vd(p, Kq); }, 'Υ'); S.line(S.idx('Κ'), S.idx('Σ'), 'seg', 1); S.line(R.X, R.Y, 'seg', 1); S.line(S.idx('Σ'), R.Y, 'seg', 1); }, 'Τέμνονται στο Υ.', 'ΚΣ = ΚΧ = ΧΥ = ΣΥ: το ΚΧΥΣ είναι ρόμβος.'],
        [function (S, R) { S.line(S.idx('Σ'), R.Y, 'line'); }, 'Φέρνω την ευθεία ΣΥ.', 'Ο ρόμβος είναι παραλληλόγραμμο: οι απέναντι πλευρές ΣΥ και ΚΧ είναι παράλληλες. Άρα η ΣΥ είναι παράλληλη στην ευθεία ΚΛ.']],
      eq: [[['Κ', 'Σ'], ['Κ', 'Χ'], ['Χ', 'Υ'], ['Σ', 'Υ']]], right: [] }
  ];
  function WhyApp(root) {
    var VW = 600, VH = 460;
    var b1 = K.bar(root), sel = K.el('select', null, null, K.el('label', null, 'Κατασκευή: ', b1));
    WHY.forEach(function (w, i) { K.el('option', null, w.n, sel).value = String(i); });
    var b2 = K.bar(root);
    var bP = K.btn(b2, '◀ Προηγούμενο', null, function () { if (k > 0) { k--; build(); } });
    var bN = K.btn(b2, 'Επόμενο ▶', null, function () { if (k < W().steps.length) { k++; build(); } });
    K.btn(b2, '⟲ Αρχή', null, function () { k = 0; build(); });
    var lE = K.el('label', null, null, b2), cE = K.el('input', null, null, lE); cE.type = 'checkbox'; K.el('span', null, ' Δείξε τα ίσα', lE);
    cE.addEventListener('change', function () { draw(); });
    var box = K.el('div', 'k4-why', null, root), stepT = K.el('div', 'k4-wstep', '', box), doT = K.el('div', 'k4-wdo', '', box), whyT = K.el('div', 'k4-wwhy', '', box);
    var svg = K.board(root, VW, VH, 'Κατασκευή βήμα-βήμα, με δεδομένα σημεία που σύρονται');
    var inf = K.info(root);
    var S, k = 0, drag = null, pos = {};
    function W() { return WHY[+sel.value]; }
    function build() {
      var w = W(); S = new Scene(); w.giv(S);
      S.o.forEach(function (ob) { if (pos[ob.name]) { ob.x = pos[ob.name][0]; ob.y = pos[ob.name][1]; } });
      var R = {};
      for (var i = 0; i < k; i++) { S.step = i + 1; w.steps[i][0](S, R); }
      S.step = 0;
      bP.disabled = k === 0; bN.disabled = k === w.steps.length;
      stepT.textContent = k === 0 ? 'Δεδομένα' : 'Βήμα ' + k + ' από ' + w.steps.length;
      doT.innerHTML = k === 0 ? 'Πάτα «Επόμενο» για να ξεκινήσει η κατασκευή.' : '<b>Κάνω:</b> ' + w.steps[k - 1][1];
      whyT.innerHTML = k === 0 ? '' : '<b>Γιατί:</b> ' + w.steps[k - 1][2];
      if (k === w.steps.length) cE.checked = true;
      draw();
      K.say(inf, k === w.steps.length ? 'Σύρε τα μαύρα σημεία: η κατασκευή μένει σωστή σε κάθε θέση, γιατί κάθε βήμα στηρίζεται σε ιδιότητες (ίσες ακτίνες, ρόμβος, δελτοειδές) και όχι σε μετρήσεις.' : 'Μπορείς να σύρεις τα μαύρα σημεία σε κάθε βήμα.');
    }
    function draw() {
      var w = W();
      drawScene(svg, S, VW, VH, { cur: k, drag: true, extra: function (s) {
        if (!cE.checked) return; var cols = ['#d1495b', '#2f7a4a', '#6a4c93'];
        w.eq.forEach(function (grp, gi) { grp.forEach(function (pr) { var a = S.P(pr[0]), b = S.P(pr[1]); if (a && b) { K.mk('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: cols[gi], 'stroke-width': 3, 'stroke-opacity': 0.35 }, s); tickSeg(s, a, b, gi + 1, cols[gi]); } }); });
        w.right.forEach(function (r) { var V = S.P(r[0]), A = S.P(r[1]), B = S.P(r[2]); if (V && A && B && vd(V, A) > 1 && vd(V, B) > 1) rightAt(s, V, A, B); });
      } });
    }
    svg.addEventListener('pointerdown', function (e) {
      if (!K.onTap(e)) return; var pt = K.svgPt(svg, e), g = S.compute(), bd = 14, bi = -1;
      S.o.forEach(function (ob, i) { if (ob.k === 'given' && g[i]) { var d = vd(g[i].p, pt); if (d < bd) { bd = d; bi = i; } } });
      if (bi >= 0) { e.preventDefault(); drag = bi; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } }
    });
    svg.addEventListener('pointermove', function (e) { if (drag == null) return; var pt = K.svgPt(svg, e), ob = S.o[drag]; ob.x = Math.max(8, Math.min(VW - 8, pt[0])); ob.y = Math.max(8, Math.min(VH - 8, pt[1])); pos[ob.name] = [ob.x, ob.y]; build(); });
    function up() { drag = null; } svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    sel.addEventListener('change', function () { k = 0; pos = {}; cE.checked = false; build(); });
    build();
  }

  /* ---- 8β. Ελεύθερες κατασκευές στο GeoGebra (φορτώνεται κατ' απαίτηση, χρειάζεται διαδίκτυο) ---- */
  var GGB_EUCL = '0 | 1 501 5 | 2 15 18 | 10 53 | 6 27 | 40';
  var GGB_FULL = '0 | 1 501 5 19 | 2 15 18 | 4 3 8 9 13 | 10 53 11 | 16 51 | 30 | 36 38 | 6 27 | 40';
  var GGBT = [
    { n: 'Ελεύθερο φύλλο', giv: ['A=(-2,0)', 'B=(2,0)'], pts: ['A', 'B'], d: 'Δύο σημεία για αρχή. Κατασκεύασε ό,τι θέλεις!', h: 'Ιδέα: κατασκεύασε το ισόπλευρο τρίγωνο του Ευκλείδη και μετά ένα κανονικό εξάγωνο με πλευρά ΑΒ.' },
    { n: 'Τετράγωνο με δεδομένη πλευρά', giv: ['A=(-1.5,-2)', 'B=(1.5,-2)', 's=Segment(A,B)'], pts: ['A', 'B'], d: 'Κατασκεύασε τετράγωνο με πλευρά το τμήμα AB.', h: 'Κάθετη στο A (4.3) και κύκλος (A, B) πάνω της δίνουν την τρίτη κορυφή. Η τέταρτη: με κύκλους ή με παράλληλες.' },
    { n: 'Κανονικό εξάγωνο σε κύκλο', giv: ['O=(0,0)', 'A=(3,0)', 'c=Circle(O,A)'], pts: ['O', 'A'], d: 'Κατασκεύασε κανονικό εξάγωνο εγγεγραμμένο στον κύκλο c, με μία κορυφή το A.', h: 'Ο κύκλος (A, O) τέμνει τον c σε δύο κορυφές. Γιατί; Τι τρίγωνο είναι το OAB;' },
    { n: 'Εγγεγραμμένος κύκλος τριγώνου', giv: ['A=(-4,-2)', 'B=(4,-2.5)', 'C=(0.5,3.5)', 't=Polygon(A,B,C)'], pts: ['A', 'B', 'C'], d: 'Κατασκεύασε τον κύκλο που εφάπτεται και στις τρεις πλευρές του τριγώνου.', h: 'Το κέντρο ισαπέχει από τις πλευρές: βρίσκεται πάνω στις διχοτόμους. Η ακτίνα είναι η απόσταση από μια πλευρά: φέρε κάθετη από το κέντρο.' },
    { n: 'Εφαπτόμενες από σημείο σε κύκλο', giv: ['O=(-2,0)', 'P=(0,0)', 'c=Circle(O,P)', 'S=(4.5,1)'], pts: ['O', 'P', 'S'], d: 'Από το σημείο S φέρε τις εφαπτόμενες του κύκλου c (χωρίς το εργαλείο «Εφαπτόμενες»).', h: 'Η εφαπτομένη είναι κάθετη στην ακτίνα στο σημείο επαφής Τ: η γωνία OTS είναι ορθή. Ποιος κύκλος περιέχει όλα τα σημεία από τα οποία το OS «φαίνεται» υπό ορθή γωνία;' },
    { n: 'Διαίρεση τμήματος σε 3 ίσα μέρη', giv: ['A=(-4,-1)', 'B=(4,-1)', 's=Segment(A,B)'], pts: ['A', 'B'], d: 'Χώρισε το AB σε τρία ίσα μέρη.', h: 'Φέρε από το A μια βοηθητική ημιευθεία και πάρε πάνω της τρία ίσα διαδοχικά τμήματα με τον διαβήτη. Ένωσε το τελευταίο σημείο με το B και φέρε παράλληλες (θεώρημα Θαλή, 4.5).' },
    { n: 'Γωνία 15°', giv: ['O=(-3,-2)', 'A=(3,-2)', 'r=Ray(O,A)'], pts: ['O', 'A'], d: 'Κατασκεύασε γωνία 15° με κορυφή O και πλευρά την ημιευθεία OA.', h: '60° από ισόπλευρο τρίγωνο → διχοτόμηση → 30° → διχοτόμηση → 15°. Ή: 60° − 45°.' },
    { n: 'Τετράγωνο ισεμβαδικό με ορθογώνιο', giv: ['A=(-5,-3)', 'B=(-1,-3)', 'C=B+1.5*UnitPerpendicularVector(Vector(A,B))', 'D=A+C-B', 'q=Polygon(A,B,C,D)'], pts: ['A', 'B'], d: 'Κατασκεύασε τετράγωνο με εμβαδόν ίσο με το εμβαδόν του ορθογωνίου ABCD (Ευκλείδης ΙΙ.14). Για Λύκειο!', h: 'Πάνω σε μια ευθεία πάρε διαδοχικά τμήματα ίσα με AB και BC. Γράψε ημικύκλιο με διάμετρο το άθροισμά τους. Η κάθετη στο σημείο ένωσης μέχρι το ημικύκλιο είναι η πλευρά του τετραγώνου (ύψος ορθογωνίου τριγώνου: υ² = AB · BC).' }
  ];
  var GGB_FULL2 = '0 | 1 501 5 19 | 2 15 18 7 | 4 3 8 9 13 | 10 34 53 11 20 | 16 51 64 | 30 29 31 32 | 36 46 38 49 | 47 25 | 6 27 | 40';
  var FREE = function (d) { return { n: 'Ελεύθερο φύλλο', giv: ['A=(-2,0)', 'B=(2,0)'], pts: ['A', 'B'], d: d || 'Δύο σημεία για αρχή. Κατασκεύασε και μέτρησε ό,τι θέλεις!', h: 'Μετά από κάθε κατασκευή, σύρε τα σημεία: τι αλλάζει και τι μένει σταθερό;' }; };
  var TRI = ['A=(-4,-2)', 'B=(4,-2.5)', 'C=(0.5,3)', 't=Polygon(A,B,C)'];
  var GGBSETS = {
    's3-1': [FREE(),
      { n: 'Κατακορυφήν γωνίες', giv: ['A=(-5,-1.5)', 'B=(5,1.5)', 'C=(-1.5,4)', 'D=(1.5,-4)', 'l=Line(A,B)', 'm=Line(C,D)'], pts: ['A', 'B', 'C', 'D'], d: 'Βρες το σημείο τομής των δύο ευθειών και μέτρησε τις τέσσερις γωνίες που σχηματίζουν. Σύρε τα σημεία: ποιες γωνίες είναι πάντα ίσες;', h: 'Εργαλείο «Τομή» για το σημείο Ο, μετά «Γωνία» με τρία σημεία (π.χ. A, O, C). Οι κατακορυφήν γωνίες είναι πάντα ίσες· οι διαδοχικές έχουν άθροισμα 180°.' },
      { n: 'Κάθετη, παράλληλη, απόσταση', giv: ['A=(-5,-2)', 'B=(5,-1)', 'l=Line(A,B)', 'P=(0,3)'], pts: ['A', 'B', 'P'], d: 'Φέρε από το P την κάθετη και την παράλληλη στην ευθεία l. Μέτρησε την απόσταση του P από την l. Σύρε το P: πότε μικραίνει η απόσταση;', h: 'Η απόσταση σημείου από ευθεία μετριέται πάνω στην κάθετη: βρες την τομή H της κάθετης με την l και μέτρησε το PH.' },
      { n: 'Δύο παράλληλες και μια τέμνουσα', giv: ['A=(-5,-2)', 'B=(5,-2)', 'l=Line(A,B)', 'C=(-5,2)', 'm=Line(C,l)', 'D=(2,4.5)', 'E=(-1,-4.5)', 'n=Line(D,E)'], pts: ['A', 'B', 'C', 'D', 'E'], d: 'Βρες τα σημεία τομής της τέμνουσας n με τις παράλληλες l, m και μέτρησε τις οκτώ γωνίες. Ποιες είναι ίσες; Σύρε το D.', h: 'Οι γωνίες «εντός εναλλάξ» και «εντός εκτός και επί τα αυτά» είναι ίσες. Θα το αιτιολογήσουμε στην 4.5.' }],
    's3-2': [{ n: 'Ελεύθερο τρίγωνο', giv: TRI, pts: ['A', 'B', 'C'], d: 'Ένα τρίγωνο για εξερεύνηση. Μέτρησε πλευρές και γωνίες, και σύρε τις κορυφές για να το κάνεις οξυγώνιο, ορθογώνιο, αμβλυγώνιο.', h: 'Μπορείς να φτιάξεις τρίγωνο που να είναι ταυτόχρονα ισοσκελές και ορθογώνιο; Ισόπλευρο και ορθογώνιο;' },
      { n: 'Τα τρία ύψη', giv: TRI, pts: ['A', 'B', 'C'], d: 'Φέρε τα τρία ύψη του τριγώνου (κάθετες από κάθε κορυφή στην απέναντι πλευρά). Τι παρατηρείς; Σύρε τη C ώστε το τρίγωνο να γίνει αμβλυγώνιο: πού πάει το σημείο τομής;', h: 'Εργαλείο «Κάθετη»: πάτα την κορυφή και μετά την απέναντι πλευρά. Τα ύψη (ή οι προεκτάσεις τους) περνούν από το ίδιο σημείο, το ορθόκεντρο.' },
      { n: 'Διάμεσοι και βαρύκεντρο', giv: TRI, pts: ['A', 'B', 'C'], d: 'Φέρε τις τρεις διαμέσους. Περνούν από το ίδιο σημείο G; Μέτρησε τα τμήματα AG και GM (M το μέσο της BC). Τι λόγο έχουν;', h: 'Εργαλείο «Μέσο» για το M, και «Τμήμα» για τη διάμεσο AM. Ο λόγος AG : GM είναι πάντα 2 : 1.' },
      { n: 'Άθροισμα γωνιών, εξωτερική γωνία', giv: TRI.concat(['D=B+(B-A)']), pts: ['A', 'B', 'C'], d: 'Μέτρησε τις τρεις γωνίες του τριγώνου και την εξωτερική γωνία CBD. Σύρε τις κορυφές: τι σχέση έχει η εξωτερική γωνία με τις δύο απέναντι εσωτερικές;', h: 'Φέρε από το B την παράλληλη στην AC: χωρίζει την εξωτερική γωνία σε δύο κομμάτια ίσα με τις γωνίες A και C.' }],
    's3-3': [{ n: 'Παραλληλόγραμμο που αντέχει', giv: ['A=(-4,-2)', 'B=(2,-2)', 'D=(-2.5,2)', 's1=Segment(A,B)', 's2=Segment(A,D)'], pts: ['A', 'B', 'D'], d: 'Κατασκεύασε την τέταρτη κορυφή C ώστε το ABCD να είναι παραλληλόγραμμο και να μένει παραλληλόγραμμο όταν σέρνεις. Μέτρησε πλευρές, γωνίες και διαγωνίους.', h: 'Παράλληλη από το B προς την AD και παράλληλη από το D προς την AB: η τομή τους είναι η C.' },
      { n: 'Ρόμβος από μια διαγώνιο', giv: ['A=(-3,0)', 'C=(3,0.5)', 'd=Segment(A,C)'], pts: ['A', 'C'], d: 'Κατασκεύασε ρόμβο ABCD με διαγώνιο την AC. Πόσους διαφορετικούς μπορείς να φτιάξεις;', h: 'Οι διαγώνιοι του ρόμβου είναι κάθετες και διχοτομούνται: η BD είναι πάνω στη μεσοκάθετο της AC. Πάρε B πάνω στη μεσοκάθετο (Σημείο σε αντικείμενο) και D συμμετρικό του B ως προς το μέσο.' },
      { n: 'Τα μέσα των πλευρών (Varignon)', giv: ['A=(-4,-2)', 'B=(3,-3)', 'C=(4,2)', 'D=(-2,3)', 'q=Polygon(A,B,C,D)'], pts: ['A', 'B', 'C', 'D'], d: 'Βρες τα μέσα των τεσσάρων πλευρών και ένωσέ τα. Τι τετράπλευρο προκύπτει; Σύρε τις κορυφές: πότε γίνεται ορθογώνιο; Ρόμβος;', h: 'Είναι πάντα παραλληλόγραμμο! Γίνεται ορθογώνιο όταν οι διαγώνιοι του ABCD είναι κάθετες, και ρόμβος όταν είναι ίσες.' },
      { n: 'Ισοσκελές τραπέζιο', giv: ['A=(-4,-2)', 'B=(4,-2)', 'b1=Segment(A,B)', 'D=(-2,2)'], pts: ['A', 'B', 'D'], d: 'Κατασκεύασε ισοσκελές τραπέζιο ABCD με βάση AB, ώστε να μένει ισοσκελές τραπέζιο όταν σέρνεις το D.', h: 'Το ισοσκελές τραπέζιο έχει άξονα συμμετρίας τη μεσοκάθετο της βάσης: η C είναι το συμμετρικό του D ως προς αυτήν.' }],
    's3-4': [{ n: 'Χορδή και κέντρο', giv: ['O=(0,0)', 'P=(3.5,0)', 'k=Circle(O,P)', 'A=Point(k)', 'B=Point(k)'], pts: ['A', 'B', 'P'], d: 'Φέρε τη χορδή AB και τη μεσοκάθετό της. Περνά από το κέντρο O; Σύρε τα A, B.', h: 'Το O ισαπέχει από τα A και B (ακτίνες), άρα βρίσκεται πάντα πάνω στη μεσοκάθετο της χορδής.' },
      { n: 'Επίκεντρη και εγγεγραμμένη γωνία', giv: ['O=(0,0)', 'P=(3.5,0)', 'k=Circle(O,P)', 'A=Point(k)', 'B=Point(k)', 'C=Point(k)'], pts: ['A', 'B', 'C'], d: 'Μέτρησε την εγγεγραμμένη γωνία ACB και την επίκεντρη AOB που βαίνουν στο ίδιο τόξο. Σύρε το C πάνω στον κύκλο. Τι σχέση έχουν;', h: 'Η επίκεντρη είναι διπλάσια της εγγεγραμμένης, όσο το C μένει στο ίδιο τόξο.' },
      { n: 'Γωνία σε ημικύκλιο', giv: ['O=(0,0)', 'A=(-3.5,0)', 'B=(3.5,0)', 'k=Circle(O,B)', 'd=Segment(A,B)', 'C=Point(k)'], pts: ['A', 'C'], d: 'Ένωσε το C με τα A, B και μέτρησε τη γωνία ACB. Σύρε το C. Τι παρατηρείς;', h: 'Είναι πάντα 90°: η επίκεντρη AOB είναι 180°, και η εγγεγραμμένη το μισό.' },
      { n: 'Ο αριθμός π', giv: ['O=(0,0)', 'P=(2.5,0)', 'k=Circle(O,P)'], pts: ['P'], d: 'Μέτρησε το μήκος του κύκλου (εργαλείο «Απόσταση ή μήκος» πάνω στον κύκλο) και τη διάμετρο. Υπολόγισε τον λόγο τους. Σύρε το P: αλλάζει ο λόγος;', h: 'Για να μετρήσεις τη διάμετρο, φέρε μια ευθεία από το O και πάρε τις τομές της με τον κύκλο. Ο λόγος είναι πάντα π ≈ 3,14.' }],
    's3-5': [{ n: 'Αξονική συμμετρία', giv: ['A=(-5,1)', 'B=(-2,0.5)', 'C=(-3,3.5)', 't=Polygon(A,B,C)', 'M=(0,-4)', 'N=(1,4)', 'l=Line(M,N)'], pts: ['A', 'B', 'C', 'M', 'N'], d: 'Βρες το συμμετρικό του τριγώνου ως προς την ευθεία l (εργαλείο «Συμμετρία ως προς ευθεία»). Ένωσε το A με το συμμετρικό του A΄. Τι σχέση έχει το AA΄ με την l;', h: 'Η l είναι η μεσοκάθετος του AA΄. Μέτρησε γωνίες και αποστάσεις για να το δεις.' },
      { n: 'Κεντρική συμμετρία', giv: ['A=(-5,1)', 'B=(-2,0.5)', 'C=(-3,3.5)', 't=Polygon(A,B,C)', 'O=(0,0)'], pts: ['A', 'B', 'C', 'O'], d: 'Βρες το συμμετρικό του τριγώνου ως προς το σημείο O. Ένωσε το A με το A΄: πού βρίσκεται το O; Τι σχέση έχουν οι πλευρές AB και A΄B΄;', h: 'Το O είναι μέσο του AA΄· οι αντίστοιχες πλευρές είναι ίσες και παράλληλες. Η κεντρική συμμετρία είναι στροφή 180°.' },
      { n: 'Στροφή', giv: ['A=(1,1)', 'B=(4,1)', 'C=(2,3)', 't=Polygon(A,B,C)', 'O=(0,0)'], pts: ['A', 'B', 'C', 'O'], d: 'Στρέψε το τρίγωνο γύρω από το O κατά 60° (εργαλείο «Στροφή»). Κάνε το ίδιο έξι φορές. Τι σχηματίζεται;', h: 'Μέτρησε τις αποστάσεις OA και OA΄ και τη γωνία AOA΄. Έξι στροφές των 60° κάνουν πλήρη γύρο.' },
      { n: 'Δύο συμμετρίες στη σειρά', giv: ['A=(-6,1)', 'B=(-4,0.5)', 'C=(-5,3)', 't=Polygon(A,B,C)', 'M=(-2,-4)', 'N=(-1.5,4)', 'l=Line(M,N)', 'P=(1,-4)', 'Q=(1.5,4)', 'm=Line(P,Q)'], pts: ['A', 'B', 'C', 'M', 'N', 'P', 'Q'], d: 'Βρες το συμμετρικό του τριγώνου ως προς l, και μετά το συμμετρικό του αποτελέσματος ως προς m. Με ποιον ΕΝΑ μετασχηματισμό πας κατευθείαν από το αρχικό στο τελικό; Σύρε τα N, Q ώστε οι ευθείες να τέμνονται.', h: 'Αν l ∥ m: μεταφορά κατά το διπλάσιο της απόστασής τους. Αν τέμνονται: στροφή γύρω από το σημείο τομής κατά τη διπλάσια γωνία τους.' }],
    's3-6': [{ n: 'Τρίγωνα με ίσο εμβαδόν', giv: ['A=(-4,-2)', 'B=(2,-2)', 'b1=Segment(A,B)', 'l=Line((0,2),Line(A,B))', 'C=Point(l)'], pts: ['A', 'B', 'C'], d: 'Φτιάξε το τρίγωνο ABC (εργαλείο «Πολύγωνο») και μέτρησε το εμβαδόν και την περίμετρό του. Σύρε το C πάνω στην ευθεία l. Τι μένει σταθερό;', h: 'Η l είναι παράλληλη στην AB, άρα το ύψος από το C μένει ίδιο: ίδια βάση, ίδιο ύψος, ίδιο εμβαδόν. Η περίμετρος όμως αλλάζει!' },
      { n: 'Εμβαδόν παραλληλογράμμου', giv: ['A=(-4,-2)', 'B=(2,-2)', 'D=(-2,2)', 'C=B+D-A', 'q=Polygon(A,B,C,D)'], pts: ['A', 'B', 'D'], d: 'Φέρε το ύψος από το D στην AB και μέτρησέ το. Μέτρησε και τη βάση AB, και το εμβαδόν με το εργαλείο «Εμβαδόν». Επιβεβαίωσε ότι εμβαδόν = βάση × ύψος.', h: 'Κάθετη από το D στην ευθεία AB, τομή H, απόσταση DH. Αν σύρεις το D παράλληλα στην AB, το εμβαδόν δεν αλλάζει.' },
      { n: 'Εμβαδόν τραπεζίου', giv: ['A=(-5,-2)', 'B=(1,-2)', 'D=(-4,1.5)', 'C=(-1,1.5)', 'q=Polygon(A,B,C,D)'], pts: ['A', 'B', 'D', 'C'], d: 'Βρες το μέσο M της πλευράς BC και πάρε το συμμετρικό του τραπεζίου ως προς το M (στροφή 180°). Τι σχήμα σχηματίζουν μαζί τα δύο τραπέζια; Πώς βγαίνει ο τύπος του εμβαδού;', h: 'Σχηματίζεται παραλληλόγραμμο με βάση (AB + CD) και ίδιο ύψος· το τραπέζιο είναι το μισό του.' },
      FREE('Ελεύθερο φύλλο μετρήσεων: φτιάξε σχήματα και μέτρησε μήκη, γωνίες, εμβαδά.')],
    's3-7': [{ n: 'Οι μεσοκάθετοι τριγώνου', giv: TRI, pts: ['A', 'B', 'C'], d: 'Φέρε τις τρεις μεσοκαθέτους. Περνούν από το ίδιο σημείο; Γράψε κύκλο με κέντρο αυτό το σημείο που να περνά από το A. Σύρε τη C: πότε το κέντρο βγαίνει έξω από το τρίγωνο;', h: 'Το κέντρο ισαπέχει από τις τρεις κορυφές: ο κύκλος περνά και από τα τρία (περιγεγραμμένος κύκλος). Βγαίνει έξω όταν το τρίγωνο είναι αμβλυγώνιο, και πέφτει πάνω στην υποτείνουσα όταν είναι ορθογώνιο.' },
      { n: 'Η ευθεία του Euler', giv: TRI, pts: ['A', 'B', 'C'], d: 'Βρες το ορθόκεντρο H (τομή υψών), το βαρύκεντρο G (τομή διαμέσων) και το περίκεντρο O (τομή μεσοκαθέτων). Τι παρατηρείς για τα τρία σημεία; Σύρε τις κορυφές.', h: 'Είναι πάντα συνευθειακά (ευθεία Euler, 1765), και μάλιστα HG = 2·GO.' },
      { n: 'Θεώρημα του Viviani', giv: ['A=(-4,-2.5)', 'B=(4,-2.5)', 'C=Rotate(B,60°,A)', 't=Polygon(A,B,C)', 'P=(0,-0.5)'], pts: ['A', 'B', 'P'], d: 'Μέτρησε τις αποστάσεις του P από τις τρεις πλευρές του ισόπλευρου τριγώνου (με κάθετες) και πρόσθεσέ τες. Σύρε το P μέσα στο τρίγωνο. Τι παρατηρείς;', h: 'Το άθροισμα μένει σταθερό, ίσο με το ύψος του τριγώνου. Ένωσε το P με τις κορυφές: τα τρία μικρά τρίγωνα έχουν εμβαδά που αθροίζονται στο ολικό.' },
      { n: 'Κάθετες διαγώνιοι και μέσα', giv: ['O=(0,0)', 'h1=Line(O,(1,0))', 'v1=Line(O,(0,1))', 'A=Point(h1)', 'SetCoords(A,-4,0)', 'C=Point(h1)', 'SetCoords(C,3,0)', 'B=Point(v1)', 'SetCoords(B,0,-2.5)', 'D=Point(v1)', 'SetCoords(D,0,3)', 'q=Polygon(A,B,C,D)'], pts: ['A', 'C', 'B', 'D'], d: 'Το ABCD έχει πάντα κάθετες διαγωνίους: οι κορυφές του κινούνται πάνω σε δύο κάθετες ευθείες. Ένωσε τα μέσα των πλευρών του. Τι τετράπλευρο προκύπτει; Κάνε την εικασία σου και σκέψου γιατί.', h: 'Ορθογώνιο: οι πλευρές του τετραπλεύρου των μέσων είναι παράλληλες στις διαγωνίους. Οι διαγώνιοι είναι κάθετες, άρα και οι πλευρές του.' }],
    's3-8': [{ n: 'Ρόμβος που μένει ρόμβος', giv: ['A=(-3,-2)', 'B=(1,-2)', 'b1=Segment(A,B)'], pts: ['A', 'B'], d: 'Κατασκεύασε ρόμβο ABCD με πλευρά AB, που να μένει ρόμβος όταν σέρνεις. Ποιες ιδιότητες χρησιμοποίησες;', h: 'Κύκλος (A, B): η κορυφή D είναι ένα σημείο του (Σημείο σε αντικείμενο). Μετά C = τομή των κύκλων (B, A) … ή παράλληλες από B και D.' },
      { n: 'Ορθογώνιο που μένει ορθογώνιο', giv: ['A=(-3,-2)', 'B=(2,-2)', 'b1=Segment(A,B)'], pts: ['A', 'B'], d: 'Κατασκεύασε ορθογώνιο ABCD με πλευρά AB. Σύρε για να το ελέγξεις.', h: 'Κάθετες στα A και B, ένα σημείο D πάνω στην πρώτη και παράλληλη από το D.' },
      { n: 'Δελτοειδές', giv: ['A=(-3,0)', 'C=(4,0)', 'd=Line(A,C)'], pts: ['A', 'C'], d: 'Κατασκεύασε δελτοειδές ABCD με άξονα συμμετρίας την ευθεία AC.', h: 'Πάρε ένα σημείο B και βρες το συμμετρικό του ως προς την AC: αυτό είναι το D.' },
      { n: 'Ίσες και κάθετες διαγώνιοι', giv: ['A=(-3,0)', 'C=(3,0)', 'd1=Segment(A,C)'], pts: ['A', 'C'], d: 'Κατασκεύασε τετράπλευρο ABCD με διαγωνίους ίσες και κάθετες, που ΔΕΝ είναι τετράγωνο. Τι λείπει από την περιγραφή «ίσες και κάθετες διαγώνιοι» για να είναι τετράγωνο;', h: 'Φέρε μια κάθετη στην AC σε σημείο που δεν είναι το μέσο, και πάρε πάνω της τμήμα BD ίσο με AC (κύκλος με τον διαβήτη). Λείπει το «διχοτομούνται».' }],
    's4-1': [{ n: 'Ορθογώνιο: παραλληλόγραμμο με μία ορθή', giv: ['A=(-3,-2)', 'B=(2,-2)', 'b1=Segment(A,B)'], pts: ['A', 'B'], d: 'Κατασκεύασε ορθογώνιο ΑΚΡΙΒΩΣ με τον ορισμό «παραλληλόγραμμο με μία ορθή γωνία»: μία κάθετη και μετά μόνο παράλληλες. Μέτρησε τις άλλες γωνίες.', h: 'Κάθετη στο A, σημείο D πάνω της, παράλληλη από D προς AB, παράλληλη από B προς AD. Οι άλλες τρεις γωνίες βγαίνουν ορθές χωρίς να το ζητήσεις!' },
      { n: 'Ορθογώνιο: ίσες διαγώνιοι που διχοτομούνται', giv: ['O=(0,0)', 'A=(-3,-2)', 'k=Circle(O,A)'], pts: ['O', 'A'], d: 'Κατασκεύασε ορθογώνιο με τον ισοδύναμο ορισμό «τετράπλευρο με ίσες διαγωνίους που διχοτομούνται». (Βοήθεια: δύο διάμετροι του κύκλου.)', h: 'Η C είναι το αντιδιαμετρικό του A. Πάρε B πάνω στον κύκλο και D αντιδιαμετρικό του B. Μέτρησε τις γωνίες: όλες 90°.' },
      { n: 'Ρόμβος: παραλληλόγραμμο με κάθετες διαγωνίους', giv: ['A=(-3,0)', 'C=(3,0)', 'd1=Segment(A,C)'], pts: ['A', 'C'], d: 'Κατασκεύασε ρόμβο με τον ορισμό «παραλληλόγραμμο με κάθετες διαγωνίους». Μέτρησε τις πλευρές.', h: 'Μέσο M της AC, κάθετη στο M, B πάνω της και D συμμετρικό του B ως προς M. Οι πλευρές βγαίνουν ίσες.' },
      { n: 'Ελάχιστος ορισμός; Αντιπαράδειγμα', giv: ['A=(-3,-1)', 'C=(3,0)', 'd1=Segment(A,C)'], pts: ['A', 'C'], d: 'Κάποιος προτείνει: «ορθογώνιο είναι ένα τετράπλευρο με ίσες διαγωνίους». Κατασκεύασε ένα αντιπαράδειγμα: τετράπλευρο με ίσες διαγωνίους που δεν είναι ορθογώνιο.', h: 'Πάρε μια τυχαία δεύτερη διαγώνιο BD ίση με την AC (διαβήτης), που δεν διχοτομείται από την AC: π.χ. ισοσκελές τραπέζιο ή «τυχαίο» τετράπλευρο.' }],
    's4-2': [{ n: 'Αντιπαράδειγμα: κάθετες διαγώνιοι', giv: ['A=(-3,0)', 'C=(4,0)', 'd1=Segment(A,C)'], pts: ['A', 'C'], d: 'Η πρόταση «αν ένα τετράπλευρο έχει κάθετες διαγωνίους, τότε είναι ρόμβος» είναι ψευδής. Κατασκεύασε αντιπαράδειγμα που αντέχει στη σύρση.', h: 'Κάθετη στην AC σε σημείο που ΔΕΝ είναι το μέσο της: τα B, D πάνω της δίνουν δελτοειδές ή τυχαίο τετράπλευρο με κάθετες διαγωνίους.' },
      { n: 'Αντίστροφη: διαγώνιοι που διχοτομούνται', giv: ['O=(0,0)', 'A=(-4,-1)', 'B=(1,-2.5)'], pts: ['O', 'A', 'B'], d: 'Κατασκεύασε C και D ώστε το O να είναι μέσο των AC και BD. Είναι το ABCD πάντα παραλληλόγραμμο; Έλεγξε με μετρήσεις και σύρση.', h: 'C = συμμετρικό του A ως προς O, D = συμμετρικό του B. Η αντίστροφη ισχύει: το ABCD είναι πάντα παραλληλόγραμμο (θα το αποδείξουμε με ίσα τρίγωνα, 4.5).' },
      { n: 'Υπάρχει; Τραπέζιο με τρεις ίσες πλευρές', giv: ['A=(-4,-2)', 'B=(4,-2)', 'b1=Segment(A,B)'], pts: ['A', 'B'], d: 'Υπάρχει τραπέζιο ABCD (AB ∥ CD) με AD = DC = CB; Αν ναι, κατασκεύασέ το: ένα παράδειγμα αρκεί!', h: 'Ναι! Το μισό κανονικό εξάγωνο: γράψε κύκλο με διάμετρο AB και πάρε πάνω του D, C με AD = DC = CB = ακτίνα (κύκλοι με κέντρα A και B που περνούν από το μέσο της AB).' },
      { n: 'Για κάθε σημείο του ημικυκλίου', giv: ['O=(0,0)', 'A=(-3.5,0)', 'B=(3.5,0)', 'k=Semicircle(A,B)', 'C=Point(k)'], pts: ['A', 'C'], d: 'Μέτρησε τη γωνία ACB και σύρε το C. «Για κάθε C πάνω στο ημικύκλιο, η ACB είναι ορθή». Αποδεικνύεται έτσι; Τι θα χρειαζόταν;', h: 'Η σύρση δοκιμάζει πολλές θέσεις, όχι όλες. Η απόδειξη: OA = OB = OC (ακτίνες), δύο ισοσκελή τρίγωνα και άθροισμα γωνιών 180°.' }],
    's4-4': [{ n: 'Τρίγωνο από τρεις πλευρές (δρομείς)', giv: ['α=Slider(1,12,0.5)', 'β=Slider(1,12,0.5)', 'γ=Slider(1,12,0.5)', 'SetValue(α,8)', 'SetValue(β,6)', 'SetValue(γ,5)', 'B=(-4,-3)', 'C=B+(α,0)', 's1=Segment(B,C)'], pts: ['B'], d: 'Με το εργαλείο «Κύκλος με κέντρο και ακτίνα», γράψε κύκλο (B, γ) και κύκλο (C, β) και πάρε την τομή τους A. Άλλαξε τους δρομείς: πότε εξαφανίζεται το A;', h: 'Στο παράθυρο της ακτίνας γράψε γ (ή β). Το A χάνεται όταν η μεγαλύτερη πλευρά ξεπερνά το άθροισμα των άλλων δύο.' },
      { n: 'Η διφορούμενη περίπτωση', giv: ['β=Slider(0.5,10,0.1)', 'SetValue(β,4.5)', 'B=(-6,-3)', 'C=(1,-3)', 's1=Segment(B,C)', 'r=Ray(B,Rotate(C,35°,B))'], pts: ['B', 'C'], d: 'Γράψε τον κύκλο (C, β) και βρες τις τομές του με την ημιευθεία r. Άλλαξε το β: πότε υπάρχουν δύο τρίγωνα, πότε ένα, πότε κανένα;', h: 'Φέρε και την κάθετη από το C στην r: η απόσταση υ είναι το «όριο». Δύο λύσεις όταν υ < β < BC.' },
      { n: 'Ο συντομότερος δρόμος (Ήρων)', giv: ['M=(-6,-1)', 'N=(6,-1)', 'l=Line(M,N)', 'A=(-3,2.5)', 'B=(3,1)', 'P=Point(l)'], pts: ['A', 'B'], d: 'Ένας βοσκός πηγαίνει από το A στο ποτάμι l και μετά στο B. Μέτρησε το AP + PB και σύρε το P. Πού είναι ελάχιστο; Κατασκεύασε το βέλτιστο σημείο.', h: 'Βρες το συμμετρικό B΄ του B ως προς την l. Τότε PB = PB΄, και το AP + PB΄ είναι ελάχιστο όταν A, P, B΄ είναι συνευθειακά (τριγωνική ανισότητα!).' },
      FREE('Ελεύθερο φύλλο: διερεύνησε μια δική σου κατασκευή. Πόσες λύσεις έχει;')]
  };
  GGBSETS['s4-3'] = GGBT;
  GGBSETS['s7-6'] = [
    { n: 'Ταξί-κύκλος', giv: ['r=Slider(1,6,1)'], pts: [], d: 'Σχεδίασε την καμπύλη |x| + |y| = r και τον κύκλο x² + y² = r². Τι σχήμα είναι η πρώτη; Πόσο είναι το εμβαδόν της;', h: 'Γράψε abs(x)+abs(y)=r. Είναι τετράγωνο με διαγώνιο 2r, άρα εμβαδόν 2r².' },
    { n: 'Ταξί-μεσοκάθετος', giv: ['A=(0,0)', 'B=(4,2)'], pts: ['A', 'B'], d: 'Σχεδίασε τα σημεία που ισαπέχουν από τα A, B με ταξί-απόσταση. Σύγκρινε με την ευκλείδεια μεσοκάθετο.', h: 'abs(x-x(A))+abs(y-y(A))=abs(x-x(B))+abs(y-y(B)). Είναι τεθλασμένη γραμμή!' },
    { n: 'Η καμπύλη του Koch', giv: ['A=(-6,0)', 'B=(6,0)'], pts: ['A', 'B'], d: 'Χώρισε το AB σε τρία μέρη και κατασκεύασε το πρώτο βήμα της καμπύλης του Koch. Μέτρησε το μήκος.', h: 'C=A+(B-A)/3, D=A+2(B-A)/3, E=Rotate(D,60°,C). Μήκος: 4/3 του AB.' },
    { n: 'Τρίγωνο του Sierpiński', giv: ['A=(-5,-3)', 'B=(5,-3)', 'C=(0,5.66)', 't=Polygon(A,B,C)'], pts: ['A', 'B', 'C'], d: 'Ένωσε τα μέσα των πλευρών και «αφαίρεσε» το μεσαίο τρίγωνο. Επανάλαβε στα τρία τρίγωνα που μένουν. Υπολόγισε το εμβαδόν που μένει.', h: 'Κάθε βήμα κρατά τα 3/4 του εμβαδού.' }
  ];




  GGBSETS['s7-5'] = [
    { n: 'Ανάπτυγμα κύβου', giv: ['A=(0,0)', 'B=(2,0)', 'q=Polygon(A,B,4)'], pts: ['A', 'B'], d: 'Το τετράγωνο είναι μία έδρα. Πρόσθεσε άλλα πέντε τετράγωνα ώστε να σχηματιστεί ανάπτυγμα κύβου. Πόσα διαφορετικά αναπτύγματα βρίσκεις;', h: 'Χρησιμοποίησε Polygon(B, A, 4) και Translate. Υπάρχουν 11 διαφορετικά αναπτύγματα του κύβου.' },
    { n: 'Πυθαγόρας στον χώρο', giv: ['a=Slider(1,6,0.5)', 'b=Slider(1,6,0.5)', 'c=Slider(1,6,0.5)'], pts: [], d: 'Ένα ορθογώνιο κουτί έχει διαστάσεις a, b, c. Υπολόγισε τη διαγώνιο της βάσης και τη διαγώνιο του κουτιού. Χωράει ένα ραβδί μήκους 8 σε κουτί 4 × 4 × 5;', h: 'd = sqrt(a^2 + b^2 + c^2). Για 4, 4, 5: √57 ≈ 7,55 < 8, άρα όχι.' },
    { n: 'Γωνίες γύρω από κορυφή', giv: ['n=Slider(3,8,1)', 'k=Slider(3,6,1)'], pts: [], d: 'Υπολόγισε τη γωνία του κανονικού n-γώνου και το άθροισμα k γωνιών. Για ποια (n, k) το άθροισμα είναι μικρότερο από 360°; Ποια δίνουν ακριβώς 360° (πλακοστρώσεις);', h: 'Γωνία = 180° − 360°/n. Μικρότερο από 360°: πέντε ζεύγη (πλατωνικά στερεά). Ίσο με 360°: (3,6), (4,4), (6,3).' },
    { n: 'Πλάγια προβολή κύβου', giv: ['A=(0,0)', 'B=(3,0)', 'φ=Slider(10°,60°)'], pts: ['A', 'B'], d: 'Σχεδίασε κύβο σε πλάγια προβολή: η μπροστινή έδρα είναι τετράγωνο ΑΒ, και οι ακμές «βάθους» σχηματίζουν γωνία φ με το μισό μήκος. Ποιες ακμές του σχεδίου είναι παράλληλες;', h: 'Μεταφορά του τετραγώνου κατά το διάνυσμα (1,5·cos φ, 1,5·sin φ). Οι παράλληλες ακμές του κύβου μένουν παράλληλες στο σχέδιο.' },
    { n: 'Ανάπτυγμα κώνου', giv: ['r=Slider(0.5,3,0.1)', 'l=Slider(3,6,0.1)'], pts: [], d: 'Σχεδίασε το ανάπτυγμα ενός κώνου με ακτίνα r και γενέτειρα l: κυκλικό τομέα ακτίνας l και κύκλο ακτίνας r. Πόσες μοίρες είναι ο τομέας; Τι γίνεται όταν r = l;', h: 'CircularSector((0,0),(l,0),Rotate((l,0),360°·r/l,(0,0))). Για r = l ο τομέας γίνεται ολόκληρος κύκλος: ο «κώνος» είναι επίπεδος δίσκος.' },
    { n: 'Αρχή του Cavalieri', giv: ['R=3', 'y=Slider(0,3,0.05)'], pts: [], d: 'Υπολόγισε το εμβαδόν της τομής ενός ημισφαιρίου ακτίνας R σε ύψος y, και το εμβαδόν του δακτυλίου ανάμεσα σε ακτίνες R και y. Σύγκρινε τα δύο εμβαδά για διάφορα y.', h: 'π(R² − y²) και πR² − πy²: είναι ίσα για κάθε y. Άρα ημισφαίριο = κύλινδρος − κώνος = ⅔πR³.' }
  ];



  GGBSETS['s7-4'] = [
    { n: 'Ομοιοθεσία', giv: TRI.concat(['O=(-6,2)', 'k=Slider(-2,2)']), pts: ['A', 'B', 'C', 'O'], d: 'Εφάρμοσε Dilate(Polygon(A,B,C), k, O). Μέτρησε τον λόγο των πλευρών και των εμβαδών. Τι γίνεται για k < 0;', h: 'Ο λόγος πλευρών είναι |k|, των εμβαδών k².' },
    { n: 'Αντιστροφή', giv: ['O=(0,0)', 'c=Circle(O,3)', 'A=(4,-3)', 'B=(4,3)', 'e=Line(A,B)'], pts: ['A', 'B'], d: 'Εφάρμοσε την αντιστροφή Reflect(e, c) στην ευθεία e. Τι προκύπτει; Περνά από το O; Σύρε την e.', h: 'Το Reflect με κύκλο κάνει αντιστροφή. Η εικόνα της ευθείας είναι κύκλος από το O.' },
    { n: 'Δύο καθρέφτες', giv: TRI.concat(['P=(-3,-3)', 'φ=Slider(5°,90°)']), pts: ['A', 'B', 'C', 'P'], d: 'Φέρε δύο ευθείες από το P με γωνία φ. Κάνε συμμετρία του τριγώνου ως προς την πρώτη και μετά ως προς τη δεύτερη. Μέτρησε τη γωνία στροφής.', h: 'Reflect(Reflect(t, ε1), ε2). Η στροφή είναι κατά 2φ γύρω από το P.' },
    { n: 'Πρόβλημα του Ήρωνα', giv: ['e=Line((-5,0),(5,0))', 'A=(-3,2)', 'B=(3,4)'], pts: ['A', 'B'], d: 'Βρες το σημείο P της e που ελαχιστοποιεί το PA + PB. Βοήθεια: πάρε το συμμετρικό A′ του A ως προς e.', h: 'P = Intersect(e, Line(A′, B)). Οι γωνίες των PA, PB με την e είναι ίσες: νόμος ανάκλασης!' }
  ];


  GGBSETS['s7-3'] = [
    { n: 'Νόμος των ημιτόνων', giv: TRI, pts: ['A', 'B', 'C'], d: 'Μέτρησε τις πλευρές και τις γωνίες. Υπολόγισε a/sin(α), b/sin(β), c/sin(γ) και σύγκρινέ τα με τη διάμετρο του περιγεγραμμένου κύκλου.', h: 'Circle(A,B,C) και Radius(...). Οι τρεις λόγοι ισούνται με 2R.' },
    { n: 'Νόμος των συνημιτόνων', giv: TRI, pts: ['A', 'B', 'C'], d: 'Υπολόγισε b^2 + c^2 − 2 b c cos(α) και σύγκρινε με το a^2. Σύρε το A ώστε η γωνία α να γίνει 90°: τι παίρνεις;', h: 'Το GeoGebra ονομάζει a την πλευρά απέναντι από το A. Για α = 90° παίρνουμε το Πυθαγόρειο.' },
    { n: 'Αμφίσημη περίπτωση ΠΠΓ', giv: ['A=(0,0)', 'r=Ray(A,(1,0))', 'C=(4,2.5)', 'a=Slider(1,6)'], pts: ['C'], d: 'Φτιάξε τον κύκλο με κέντρο C και ακτίνα a. Πόσα σημεία τομής έχει με την ημιευθεία r; Κάθε σημείο τομής B δίνει τρίγωνο ABC. Άλλαξε το a.', h: 'Intersect(r, Circle(C, a)). Δύο, ένα ή κανένα σημείο: 2, 1 ή 0 τρίγωνα.' }
  ];


  GGBSETS['s7-2'] = [
    { n: 'Κανόνας παραλληλογράμμου', giv: ['O=(0,0)', 'A=(4,1)', 'B=(1,3)'], pts: ['A', 'B'], d: 'Φτιάξε τα διανύσματα u = Vector(O,A), v = Vector(O,B), το u + v και το u − v. Έλεγξε τον νόμο του παραλληλογράμμου: |u+v|² + |u−v|² = 2|u|² + 2|v|².', h: 'Length(u+v)^2 + Length(u−v)^2 και 2 Length(u)^2 + 2 Length(v)^2.' },
    { n: 'Εσωτερικό γινόμενο', giv: ['O=(0,0)', 'A=(3,1)', 'B=(1,3)'], pts: ['A', 'B'], d: 'Υπολόγισε το u*v (το GeoGebra δίνει το εσωτερικό γινόμενο) και τη γωνία Angle(u,v). Σύρε το B ώστε u*v = 0. Τι γωνία έχουν;', h: 'u*v = x₁x₂ + y₁y₂. Όταν είναι 0, η γωνία είναι 90°.' },
    { n: 'Πολλαπλασιασμός μιγαδικών', giv: ['z=2+i', 'w=1+i'], pts: [], d: 'Υπολόγισε το z*w και σχεδίασέ το. Σύγκρινε τα μέτρα abs(z), abs(w), abs(z*w) και τα ορίσματα arg(z), arg(w), arg(z*w).', h: 'abs(z*w) = abs(z)·abs(w) και arg(z*w) = arg(z) + arg(w) (με προσθαφαίρεση 360°).' },
    { n: 'Ρίζες της μονάδας', giv: ['n=Slider(2,12,1)'], pts: [], d: 'Γράψε Sequence(cos(2π k/n) + ί sin(2π k/n), k, 0, n−1) και Polygon με αυτά τα σημεία. Άλλαξε το n.', h: 'Στο GeoGebra το φανταστικό ί γράφεται με Alt+i. Οι ρίζες σχηματίζουν κανονικό n-γωνο.' }
  ];





  GGBSETS['s7-1'] = [
    { n: 'Απόσταση και μέσο', giv: ['A=(1,1)', 'B=(7,5)'], pts: ['A', 'B'], d: 'Υπολόγισε την απόσταση AB με τον τύπο sqrt((x(B)−x(A))^2 + (y(B)−y(A))^2) και σύγκρινέ τη με το Distance(A,B). Βρες το μέσο με τον τύπο και με το Midpoint.', h: 'Οι δύο τιμές συμπίπτουν πάντα· σύρε τα σημεία.' },
    { n: 'Κάθετες ευθείες', giv: ['A=(0,1)', 'B=(3,3)', 'P=(2,-1)'], pts: ['A', 'B', 'P'], d: 'Φέρε την ευθεία AB και την κάθετη από το P. Διάβασε τις εξισώσεις τους στο Παράθυρο Άλγεβρας και υπολόγισε το γινόμενο των κλίσεων.', h: 'Slope(Line(A,B)) * Slope(PerpendicularLine(P, Line(A,B))) = −1.' },
    { n: 'Κωνική από εστία και διευθετούσα', giv: ['F=(0,0)', 'd=Line((-2,-5),(-2,5))', 'e=Slider(0.2,2)'], pts: [], d: 'Γράψε την εξίσωση sqrt(x^2 + y^2) = e (x + 2) και άλλαξε τον δρομέα e. Πότε είναι έλλειψη, παραβολή, υπερβολή;', h: 'Για e = 1 παραβολή. Δοκίμασε και την εντολή Conic ή Parabola(F, d).' },
    { n: 'Μεσοκάθετος ως τόπος', giv: ['A=(1,2)', 'B=(5,4)'], pts: ['A', 'B'], d: 'Γράψε την εξίσωση (x−1)^2 + (y−2)^2 = (x−5)^2 + (y−4)^2. Τι καμπύλη είναι; Σύγκρινέ τη με το PerpendicularBisector(A,B).', h: 'Τα τετράγωνα x², y² απαλείφονται: μένει εξίσωση ευθείας.' }
  ];


  GGBSETS['s6-7'] = [
    { n: 'Ισομετρίες', giv: TRI, pts: ['A', 'B', 'C'], d: 'Εφάρμοσε στο τρίγωνο μια στροφή, μια μεταφορά και μια συμμετρία ως προς ευθεία. Μέτρησε πλευρές, γωνίες, εμβαδόν πριν και μετά.', h: 'Rotate(t, 40°, A), Translate(t, Vector((2,1))), Reflect(t, Line(...)). Όλα διατηρούνται.' },
    { n: 'Αφινικός μετασχηματισμός', giv: ['a=Slider(-2,2)', 'b=Slider(-2,2)', 'c=Slider(-2,2)', 'd=Slider(-2,2)', 'k=Circle((0,0),1)'], pts: [], d: 'Εφάρμοσε τον πίνακα {{a, b}, {c, d}} στον κύκλο k και σε ένα τετράγωνο με ApplyMatrix. Τι γίνεται ο κύκλος; Τι γίνεται το τετράγωνο; Μέτρησε τον λόγο των εμβαδών.', h: 'ApplyMatrix({{a,b},{c,d}}, k). Ο κύκλος γίνεται έλλειψη, το τετράγωνο παραλληλόγραμμο, και τα εμβαδά πολλαπλασιάζονται με |ad − bc|.' },
    { n: 'Διπλός λόγος σε προοπτική', giv: ['A=(0,0)', 'B=(1,0)', 'C=(2,0)', 'D=(3,0)', 'O=(1.5,3)'], pts: ['O'], d: 'Από το O προβάλε τα A, B, C, D σε μια άλλη ευθεία (π.χ. y = 0.5x + 1). Υπολόγισε τον διπλό λόγο πριν και μετά. Σύρε το O.', h: 'Intersect(Line(O,A), g) κ.λπ. Ο διπλός λόγος (AC/CB) : (AD/DB) μένει ίδιος, ενώ τα μήκη αλλάζουν.' }
  ];
  GGBSETS['s6-6'] = [
    { n: 'Το Fano μέσα σε ένα τρίγωνο', giv: TRI, pts: ['A', 'B', 'C'], d: 'Φτιάξε τα μέσα των πλευρών, τις τρεις διαμέσους και τον κύκλο από τα τρία μέσα. Αν «ευθείες» είναι οι πλευρές, οι διάμεσοι και ο κύκλος, και «σημεία» οι κορυφές, τα μέσα και το βαρύκεντρο, ισχύουν τα αξιώματα του Fano;', h: 'Μέτρα 7 «σημεία» και 7 «ευθείες». Πρόσεξε: ο κύκλος των μέσων ΔΕΝ περνά από το βαρύκεντρο, και κάθε «ευθεία» έχει 3 «σημεία».' },
    { n: 'Αφινικό επίπεδο 9 σημείων', giv: ['L=Sequence(Sequence((i,j),i,0,2),j,0,2)'], pts: [], d: 'Ένωσε τα σημεία ανά τρία σε «ευθείες»: οριζόντιες, κατακόρυφες, διαγώνιες με «τύλιγμα». Χρωμάτισε κάθε κατεύθυνση με διαφορετικό χρώμα. Πόσες ευθείες βρίσκεις;', h: 'Οι διαγώνιες με τύλιγμα: (0,0),(1,1),(2,2) αλλά και (0,1),(1,2),(2,0) κ.λπ. Σύνολο 12 ευθείες.' },
    { n: 'Προοπτική: οι παράλληλες «συναντιούνται»', giv: ['H=Line((0,5),(1,5))', 'V=(4,5)'], pts: ['V'], d: 'Σχεδίασε μερικές ευθείες από το σημείο φυγής V προς τα κάτω: είναι οι «παράλληλες» σιδηροδρομικές γραμμές ενός πίνακα. Πού «συναντιούνται»;', h: 'Στο σημείο φυγής, πάνω στον ορίζοντα H. Η προβολική γεωμετρία προσθέτει ένα «σημείο στο άπειρο» για κάθε κατεύθυνση.' }
  ];
  GGBSETS['s6-5'] = [
    { n: 'Ευθεία στον δίσκο Poincaré', giv: ['O=(0,0)', 'd=Circle(O,1)', 'P=(-0.4,0.2)', 'Q=(0.5,0.3)'], pts: ['P', 'Q'], d: 'Βρες την αντιστροφή P′ του P ως προς τον κύκλο d. Φτιάξε τον κύκλο από P, Q, P′ και κράτησε μόνο το τόξο μέσα στον δίσκο. Έλεγξε ότι τέμνει τον d κάθετα.', h: 'Reflect(P, d) δίνει την αντιστροφή. Circle(P, Q, P′). Μέτρησε τη γωνία των εφαπτομένων στο σημείο τομής: 90°.' },
    { n: 'Τρίγωνο στον δίσκο', giv: ['O=(0,0)', 'd=Circle(O,1)', 'A=(-0.5,-0.3)', 'B=(0.5,-0.3)', 'C=(0,0.6)'], pts: ['A', 'B', 'C'], d: 'Κατασκεύασε τις τρεις «ευθείες» AB, BC, CA του δίσκου. Μέτρησε τις γωνίες με τις εφαπτόμενες στις κορυφές. Είναι το άθροισμα μικρότερο από 180°;', h: 'Tangent(A, κύκλος) δίνει τις εφαπτόμενες. Angle(...) ανάμεσα στις εφαπτόμενες.' },
    { n: 'Σφαιρικό τρίγωνο (3D)', giv: ['s=Sphere((0,0,0),1)'], pts: [], d: 'Άνοιξε τη Γραφική Παράσταση 3D. Πάρε τα σημεία (1,0,0), (0,1,0), (0,0,1) και ένωσέ τα με τόξα μέγιστων κύκλων. Μέτρησε τις γωνίες.', h: 'CircularArc((0,0,0), A, B) δίνει τόξο μέγιστου κύκλου. Οι τρεις γωνίες είναι 90°.' }
  ];

  GGBSETS['s6-4'] = [
    { n: 'Τετράπλευρο Saccheri', giv: ['b=Slider(1,8)', 'a=Slider(1,6)', 'A=(0,0)', 'B=(b,0)'], pts: [], d: 'Κατασκεύασε το τετράπλευρο Saccheri με βάση AB και κάθετες πλευρές μήκους a. Μέτρησε τις γωνίες της κορυφής και το μήκος ΓΔ. Ποια υπόθεση του Saccheri ισχύει στο GeoGebra; Γιατί;', h: 'D = (0, a), C = (b, a). Οι γωνίες είναι πάντα 90°: το GeoGebra είναι Ευκλείδειο μοντέλο.' },
    { n: 'Άθροισμα γωνιών', giv: TRI, pts: ['A', 'B', 'C'], d: 'Φέρε από το A την παράλληλη προς τη BC. Μέτρησε τις γωνίες στο A και σύγκρινέ τες με τις B και C. Σύρε τις κορυφές.', h: 'Line(A, Line(B,C)). Οι εντός εναλλάξ γωνίες είναι ίσες, και το άθροισμα 180°.' },
    { n: 'Το αξίωμα του Bolyai', giv: ['A=(0,0)', 'B=(4,1)', 'C=(2,3)'], pts: ['A', 'B', 'C'], d: 'Φέρε τις μεσοκαθέτους των AB και BC. Τέμνονται πάντα; Πότε δεν τέμνονται; Σύνδεσέ το με το αν υπάρχει κύκλος από τα A, B, C.', h: 'Δεν τέμνονται μόνο αν τα A, B, C είναι συνευθειακά. Στην υπερβολική γεωμετρία μπορεί να μην τέμνονται και για μη συνευθειακά σημεία!' },
    { n: 'Wallis: όμοια τρίγωνα', giv: TRI, pts: ['A', 'B', 'C'], d: 'Με το εργαλείο «Ομοιοθεσία» φτιάξε ένα τρίγωνο όμοιο με το ABC με λόγο 2. Είναι ίσο; Γιατί αυτό δεν είναι «αυτονόητο»;', h: 'Dilate(Polygon(A,B,C), 2, A). Στην υπερβολική γεωμετρία δεν υπάρχουν όμοια μη ίσα τρίγωνα.' }
  ];

  GGBSETS['s6-3'] = [
    { n: 'Μοντέλο τεσσάρων σημείων', giv: ['A=(0,0)', 'B=(4,0)', 'C=(4,4)', 'D=(0,4)'], pts: ['A', 'B', 'C', 'D'], d: 'Φέρε όλα τα ευθύγραμμα τμήματα ανάμεσα στα 4 σημεία: είναι οι 6 «ευθείες» του μοντέλου. Χρωμάτισε με το ίδιο χρώμα τις «παράλληλες» (όσες δεν έχουν κοινό σημείο). Πόσες ομάδες βρίσκεις;', h: '3 ομάδες των 2: {AB, CD}, {BC, DA}, {AC, BD}. Οι διαγώνιοι είναι «παράλληλες» στο μοντέλο, αν και στο σχήμα τέμνονται: εδώ μετράει μόνο το ποια σημεία έχουν!' },
    { n: 'Το επίπεδο Fano', giv: ['A=(0,6)', 'B=(-5,-3)', 'C=(5,-3)'], pts: ['A', 'B', 'C'], d: 'Φτιάξε τα μέσα των πλευρών, το βαρύκεντρο G, τις τρεις διαμέσους και τον εγγεγραμμένο κύκλο που περνά από τα μέσα (για ισόπλευρο). Μέτρησε: πόσα σημεία έχει κάθε «ευθεία»;', h: 'Midpoint, Centroid, Circle από τα τρία μέσα: Circle(M1, M2, M3).' },
    { n: 'Το μοντέλο ℝ²', giv: ['A=(1,2)', 'B=(5,3)', 'P=(2,5)'], pts: ['A', 'B', 'P'], d: 'Φέρε την ευθεία AB και από το P όλες τις ευθείες που δεν την τέμνουν. Πόσες βρίσκει το GeoGebra; Ποιο αξίωμα ελέγχεις;', h: 'Line(P, Line(A,B)) δίνει την παράλληλη. Το GeoGebra είναι μοντέλο της Ευκλείδειας γεωμετρίας (Α4 ισχύει).' }
  ];
  GGBSETS['s6-2'] = [
    { n: 'Το αξίωμα του Pasch', giv: TRI.concat(['P=(-3,1)', 'Q=(6,3)', 'e=Line(P,Q)']), pts: ['A', 'B', 'C', 'P', 'Q'], d: 'Βρες τα σημεία τομής της ευθείας e με τις ΠΛΕΥΡΕΣ (τμήματα) του τριγώνου. Σύρε τα P, Q: πόσα σημεία τομής βρίσκεις κάθε φορά;', h: 'Intersect(e, Segment(A,B)) κ.λπ. Μέτρα με Length({...}). Θα δεις πάντα 0 ή 2 (ή 1 αν περνά από κορυφή).' },
    { n: 'Αρχιμήδης', giv: ['A=(0,0)', 'B=(10,0)', 'c=Slider(0.1,3)'], pts: ['B'], d: 'Φτιάξε τη λίστα Sequence(Segment((k c, 0.3), ((k+1) c, 0.3)), k, 0, n−1), όπου n είναι το μικρότερο πλήθος αντιγράφων που ξεπερνούν το AB. Άλλαξε τον δρομέα c.', h: 'n = floor(x(B) / c) + 1.' },
    { n: 'Μεταφορά τμήματος και γωνίας', giv: ['A=(0,0)', 'B=(3,1)', 'C=(5,0)', 'D=(6,2)', 'r=Ray(C,D)'], pts: ['A', 'B', 'C', 'D'], d: 'Μετάφερε το τμήμα AB πάνω στην ημιευθεία r, με αρχή το C (αξίωμα ΙΙΙ.1). Πόσα σημεία της r απέχουν AB από το C;', h: 'Intersect(r, Circle(C, Distance(A,B))). Ένα μόνο σημείο: γι’ αυτό το αξίωμα λέει «ένα μόνο».' },
    { n: 'Παράλληλες χωρίς αξίωμα IV', giv: ['e=Line((0,0),(1,0))', 'A=(1,0)', 'B=(5,0)'], pts: ['A', 'B'], d: 'Φέρε κάθετες στην e στα A και B. Τέμνονται; Τώρα φέρε από ένα σημείο P εκτός e όλες τις ευθείες που δεν τέμνουν την e. Πόσες βρίσκεις στο GeoGebra; Γιατί το GeoGebra «ξέρει» το αξίωμα IV;', h: 'Το GeoGebra δουλεύει στο ℝ² με συντεταγμένες, όπου ισχύει η Ευκλείδεια γεωμετρία. Στην 6.5 θα δούμε μοντέλα όπου υπάρχουν πολλές παράλληλες.' }
  ];

  GGBSETS['s6-1'] = [
    { n: 'Πρόταση Ι.1', giv: ['A=(0,0)', 'B=(4,0)', 's=Segment(A,B)'], pts: ['A', 'B'], d: 'Κατασκεύασε ισόπλευρο τρίγωνο με πλευρά AB, όπως ο Ευκλείδης. Βρες και τα ΔΥΟ σημεία τομής των κύκλων. Σύρε τα A, B.', h: 'Circle(A,B), Circle(B,A), Intersect(c,d). Το GeoGebra βρίσκει πάντα τα σημεία τομής, γιατί δουλεύει στο ℝ².' },
    { n: 'Κάθε τρίγωνο ισοσκελές;', giv: TRI, pts: ['A', 'B', 'C'], d: 'Κατασκεύασε τη διχοτόμο της γωνίας A και τη μεσοκάθετο της BC. Βρες την τομή τους O και τα ίχνη των καθέτων από το O στις ευθείες AB και AC. Πού είναι το O; Πού πέφτουν τα ίχνη;', h: 'AngleBisector(B,A,C), PerpendicularBisector(B,C), Intersect(...). Φτιάξε και τον κύκλο Circle(A,B,C): το O είναι πάνω του!' },
    { n: 'Πρόταση Ι.16', giv: TRI.concat(['D=Point(Ray(B,C))']), pts: ['A', 'B', 'C'], d: 'Φτιάξε το μέσο M της AC, προέκτεινε τη BM κατά MZ = BM και ένωσε το C με το Z. Μέτρησε τις γωνίες BAC και ACZ. Είναι η CZ πάντα μέσα στη γωνία ACD;', h: 'Z = Dilate(B, 2, M) ή Z = 2M − B. Μέτρησε Angle(A,C,Z) και Angle(A,C,D).' },
    { n: 'Πότε τέμνονται δύο κύκλοι;', giv: ['A=(0,0)', 'B=(5,0)', 'r=Slider(0.5,6)', 's=Slider(0.5,6)'], pts: ['A', 'B'], d: 'Φτιάξε τους κύκλους (A, r) και (B, s). Για ποιες τιμές των r, s τέμνονται; Γράψε τη συνθήκη με την απόσταση AB.', h: 'Τέμνονται όταν |r − s| ≤ AB ≤ r + s. Αυτό ακριβώς χρειάζεται να εξασφαλίζει ένα αξίωμα συνέχειας.' }
  ];



  GGBSETS['s5-7'] = [
    { n: 'Τρίγωνο από α, υα, Â', giv: ['a=6', 'u=4', 'B=(0,0)', 'C=(a,0)'], pts: ['B', 'C'], d: 'Κατασκεύασε το τόξο που δέχεται γωνία 60° πάνω από τη ΒΓ και την παράλληλη σε απόσταση u. Βρες την κορυφή Α. Μετά άλλαξε τα a και u (δρομείς): πότε χάνεται η λύση;', h: 'Το κέντρο του τόξου είναι στη μεσοκάθετο της ΒΓ, έτσι ώστε η γωνία ΚΒΓ να είναι 90° − 60° = 30°. Η παράλληλη: Line((0,u), (1,u)).' },
    { n: 'Εγγεγραμμένο τετράγωνο', giv: TRI, pts: ['A', 'B', 'C'], d: 'Κατασκεύασε τετράγωνο με πλευρά στη ΒΓ και τις άλλες δύο κορυφές στις ΑΒ και ΑΓ. Χρησιμοποίησε ένα βοηθητικό τετράγωνο και ομοιοθεσία από το Β.', h: 'Πάρε σημείο H′ στην ΑΒ, φτιάξε τετράγωνο με πλευρά στη ΒΓ και κορυφή H′. Η ευθεία από το Β στην τέταρτη κορυφή τέμνει την ΑΓ στο ζητούμενο Ζ.' },
    { n: 'Μέσα χορδών', giv: ['O=(0,0)', 'k=Circle(O,4)', 'P=(1.5,1)', 'X=Point(k)'], pts: ['P', 'X'], d: 'Φέρε την ευθεία XP και βρες τη δεύτερη τομή της με τον κύκλο. Βρες το μέσο M της χορδής. Με το εργαλείο «Γεωμετρικός τόπος» (M ως προς X) δες τον τόπο. Σύρε το P.', h: 'Ο τόπος είναι κύκλος με διάμετρο ΟΡ. Δοκίμασε και με το P έξω από τον κύκλο: τι αλλάζει;' },
    { n: 'Η σκάλα', giv: ['t=Slider(0,90°)', 'X=(5cos(t),0)', 'Y=(0,5sin(t))', 's=Segment(X,Y)'], pts: [], d: 'Βρες το μέσο M της σκάλας XY και ένα σημείο S = X + 1/3(Y − X). Ενεργοποίησε το ίχνος και των δύο και κίνησε τον δρομέα t.', h: 'Το M διαγράφει τεταρτημόριο κύκλου ακτίνας 2,5. Το S διαγράφει τόξο έλλειψης.' },
    { n: 'Τόποι κέντρων τριγώνου', giv: ['B=(-3,0)', 'C=(3,0)', 'k=Circle(B,C,(0,4))', 'A=Point(k)'], pts: ['A'], d: 'Κατασκεύασε το βαρύκεντρο, το ορθόκεντρο και το έγκεντρο του ΑΒΓ. Βρες τον τόπο καθενός καθώς το Α κινείται στον κύκλο. Ποιοι τόποι είναι κύκλοι;', h: 'Centroid(Polygon(A,B,C)), TriangleCenter(A,B,C,4) για το ορθόκεντρο, Incircle(A,B,C) για το έγκεντρο. Locus(G, A).' }
  ];
  GGBSETS['s5-6'] = [
    { n: 'Ceva', giv: TRI.concat(['P=(1,1.2)']), pts: ['A', 'B', 'C', 'P'], d: 'Φέρε τις ευθείες AP, BP, CP και βρες πού τέμνουν τις απέναντι πλευρές (D, E, F). Γράψε στη γραμμή εισαγωγής r = Distance(B,D)/Distance(D,C) * Distance(C,E)/Distance(E,A) * Distance(A,F)/Distance(F,B). Σύρε το P.', h: 'Το r μένει 1 όσο το P είναι μέσα στο τρίγωνο. Για D: Intersect(Line(A,P), Segment(B,C)).' },
    { n: 'Μενέλαος', giv: TRI.concat(['L=(-3,3)', 'M=(5,-1)', 'e=Line(L,M)']), pts: ['A', 'B', 'C', 'L', 'M'], d: 'Βρες τα σημεία τομής της ευθείας e με τις ευθείες AB, BC, CA (όχι τα ευθύγραμμα τμήματα!). Υπολόγισε το ίδιο γινόμενο λόγων με τον Ceva. Σύρε την e.', h: 'Χρησιμοποίησε Intersect(e, Line(B,C)) κ.λπ. Το γινόμενο είναι πάντα 1.' },
    { n: 'Πτολεμαίος', giv: ['O=(0,0)', 'k=Circle(O,3)', 'A=Point(k)', 'B=Point(k)', 'C=Point(k)', 'D=Point(k)'], pts: ['A', 'B', 'C', 'D'], d: 'Φτιάξε το τετράπλευρο ABCD (με τη σειρά πάνω στον κύκλο). Γράψε L = Distance(A,C)*Distance(B,D) και R = Distance(A,B)*Distance(C,D) + Distance(A,D)*Distance(B,C). Σύρε τις κορυφές.', h: 'Αν οι κορυφές αλλάξουν σειρά, το τετράπλευρο αυτοτέμνεται και η ισότητα «χαλάει». Δοκίμασε να ελευθερώσεις το D (Νέο σημείο εκτός κύκλου).' },
    { n: 'Ευθεία Simson', giv: ['O=(0,0)', 'k=Circle(O,3)', 'A=Point(k)', 'B=Point(k)', 'C=Point(k)', 'P=Point(k)'], pts: ['A', 'B', 'C', 'P'], d: 'Φέρε από το P κάθετες στις ευθείες AB, BC, CA και βρες τα ίχνη. Είναι συνευθειακά; Ενεργοποίησε το ίχνος της ευθείας τους και σύρε το P.', h: 'ClosestPoint(Line(A,B), P) δίνει το ίχνος. Με το εργαλείο «Σχέση» ελέγχεις τη συνευθειακότητα.' },
    { n: 'Θεώρημα «του Ναπολέοντα»', giv: TRI, pts: ['A', 'B', 'C'], d: 'Σε κάθε πλευρά κατασκεύασε εξωτερικά ισόπλευρο τρίγωνο και βρες το κέντρο του. Ένωσε τα τρία κέντρα. Τι τρίγωνο σχηματίζεται; Σύρε.', h: 'Το τρίγωνο των κέντρων είναι πάντα ισόπλευρο! Χρησιμοποίησε το εργαλείο «Κανονικό πολύγωνο» με 3 κορυφές και Centroid(...).' }
  ];
  GGBSETS['s5-5'] = [
    { n: 'Ο τύπος του Ήρωνα', giv: TRI, pts: ['A', 'B', 'C'], d: 'Μέτρησε το εμβαδόν του τριγώνου (εργαλείο «Εμβαδόν»). Γράψε στη γραμμή εισαγωγής s = (a + b + c)/2 και H = sqrt(s(s-a)(s-b)(s-c)). Σύγκρινε. Σύρε.', h: 'Οι δύο τιμές είναι πάντα ίσες. Το a, b, c είναι τα μήκη των πλευρών που δίνει το GeoGebra.' },
    { n: 'Κανονικά πολύγωνα', giv: ['O=(0,0)', 'A=(3,0)', 'k=Circle(O,A)'], pts: ['A'], d: 'Με το εργαλείο «Κανονικό πολύγωνο» φτιάξε εξάγωνο με μια πλευρά πάνω στον κύκλο (κορυφές στον κύκλο). Μέτρησε περίμετρο και εμβαδόν. Δοκίμασε και 12-γωνο, 24-γωνο.', h: 'Για εγγεγραμμένο: χρησιμοποίησε την εντολή Polygon(A, Rotate(A, 360°/n, O), n) με n = 6, 12, 24. Σύγκρινε την περίμετρο με το 2πR.' },
    { n: 'Κυκλικός τομέας', giv: ['O=(0,0)', 'A=(4,0)', 'k=Circle(O,A)', 'B=Point(k)'], pts: ['A', 'B'], d: 'Με το εργαλείο «Κυκλικός τομέας» φτιάξε τον τομέα OAB. Μέτρησε τη γωνία AOB, το εμβαδόν του τομέα και το μήκος του τόξου. Έλεγξε τους τύπους πR²μ/360 και πRμ/180.', h: 'Το εργαλείο είναι στο ίδιο μενού με τα τόξα. Σύρε το B και παρακολούθησε τους λόγους.' },
    { n: 'Ο μηνίσκος του Ιπποκράτη', giv: ['A=(-3,0)', 'B=(3,0)', 'C=(0,3)', 't=Polygon(A,B,C)'], pts: [], d: 'Το ABC είναι ορθογώνιο ισοσκελές. Γράψε ημικύκλιο με διάμετρο AB (μέσα στο οποίο είναι το C) και ημικύκλιο με διάμετρο AC προς τα έξω. Βρες το εμβαδόν του «φεγγαριού» ανάμεσά τους.', h: 'Μηνίσκος = ημικύκλιο(AC) − κυκλικό τμήμα του μεγάλου κύκλου πάνω από την AC. Βγαίνει ίσο με το μισό του τριγώνου: 4,5.' }
  ];
  GGBSETS['s5-4'] = [
    { n: 'Γενίκευση του Πυθαγορείου', giv: TRI, pts: ['A', 'B', 'C'], d: 'Μέτρησε τις πλευρές a, b, c του τριγώνου (οι ονομασίες του GeoGebra). Γράψε στη γραμμή εισαγωγής: d = a^2 - (b^2 + c^2). Σύρε τις κορυφές: πότε είναι d θετικό, μηδέν, αρνητικό;', h: 'Θετικό ⇔ η γωνία απέναντι από την a είναι αμβλεία, μηδέν ⇔ ορθή, αρνητικό ⇔ οξεία.' },
    { n: 'Θεώρημα διαμέσων', giv: TRI, pts: ['A', 'B', 'C'], d: 'Βρες το μέσο M της BC και μέτρησε τη διάμεσο AM. Έλεγξε με τη γραμμή εισαγωγής ότι b^2 + c^2 - 2 AM^2 - a^2/2 είναι πάντα 0.', h: 'Ονόμασε το μήκος της AM, π.χ. m = Distance(A, M), και γράψε b^2 + c^2 - 2m^2 - a^2/2.' },
    { n: 'Δύναμη σημείου', giv: ['O=(0,0)', 'R=(3,0)', 'k=Circle(O,R)', 'P=(6,1)'], pts: ['O', 'P'], d: 'Φέρε από το P δύο ευθείες που τέμνουν τον κύκλο (Σημείο σε αντικείμενο). Βρες τις τομές και μέτρησε τα γινόμενα PA·PB και PC·PD. Σύρε το P μέσα στον κύκλο.', h: 'Τα γινόμενα είναι πάντα ίσα με |PO² − R²|.' },
    { n: 'Ριζικός άξονας (για τολμηρούς)', giv: ['O1=(-3,0)', 'R1=(-1,0)', 'k1=Circle(O1,R1)', 'O2=(3,1)', 'R2=(4.5,1)', 'k2=Circle(O2,R2)'], pts: ['O1', 'O2', 'R1', 'R2'], d: 'Ψάξε σημεία P με ίση δύναμη ως προς τους δύο κύκλους (ίσα μήκη εφαπτομένων). Ενεργοποίησε το ίχνος. Τι γραμμή σχηματίζουν;', h: 'Μια ευθεία κάθετη στη διάκεντρο O1O2: ο ριζικός άξονας. Αν οι κύκλοι τέμνονται, περνά από τα κοινά τους σημεία.' }
  ];
  GGBSETS['s5-3'] = [
    { n: 'Η ευθεία Euler', giv: TRI, pts: ['A', 'B', 'C'], d: 'Βρες το περίκεντρο O, το βαρύκεντρο G και το ορθόκεντρο H. Φέρε την ευθεία OH: περνά από το G; Μέτρησε HG και GO.', h: 'Εργαλεία: Μεσοκάθετος, Μέσο, Κάθετη. HG = 2·GO πάντα. Δοκίμασε ισοσκελές: πού είναι τότε και το έγκεντρο;' },
    { n: 'Ο κύκλος των 9 σημείων', giv: TRI, pts: ['A', 'B', 'C'], d: 'Βρες τα μέσα των πλευρών και γράψε κύκλο από τα τρία (εργαλείο «Κύκλος από 3 σημεία»). Περνά από τα ίχνη των υψών; Από τα μέσα των AH, BH, CH;', h: 'Ναι, και από τα εννέα! Το κέντρο του είναι το μέσο του OH.' },
    { n: 'Εγγράψιμο τετράπλευρο', giv: ['O=(0,0)', 'P=(3.5,0)', 'k=Circle(O,P)', 'A=Point(k)', 'B=Point(k)', 'C=Point(k)', 'D=(3,3)', 'q=Polygon(A,B,C,D)'], pts: ['A', 'B', 'C', 'D'], d: 'Μέτρησε τις γωνίες του ABCD. Σύρε το D: πότε είναι A + C = 180°;', h: 'Ακριβώς όταν το D είναι πάνω στον κύκλο. Κάνε το D «Σημείο σε αντικείμενο» (επαναπροσδιορισμός) για να το ελέγξεις.' },
    { n: 'Θεώρημα διχοτόμου', giv: TRI, pts: ['A', 'B', 'C'], d: 'Φέρε τη διχοτόμο της γωνίας A και βρες την τομή D με τη BC. Μέτρησε BD, DC, AB, AC και σύγκρινε τους λόγους BD/DC και AB/AC.', h: 'Ίσοι λόγοι. Για την απόδειξη: παράλληλη από το C στην AD, τέμνει την προέκταση της BA στο E· το ACE είναι ισοσκελές.' },
    { n: 'Το κάθετο είναι το συντομότερο', giv: ['A=(-5,-2)', 'B=(5,-2)', 'l=Line(A,B)', 'P=(0,2.5)', 'Q=Point(l)'], pts: ['A', 'B', 'P'], d: 'Μέτρησε το PQ καθώς σέρνεις το Q πάνω στην l. Πού είναι το ελάχιστο; Φέρε την κάθετη και επιβεβαίωσε.', h: 'Στο ίχνος H της καθέτου. Στο ορθογώνιο τρίγωνο PHQ η υποτείνουσα PQ είναι η μεγαλύτερη πλευρά.' }
  ];
  GGBSETS['s5-2'] = [
    { n: 'Δύο κάθετες από ένα σημείο;', giv: ['A=(-5,-2)', 'B=(5,-2)', 'l=Line(A,B)', 'P=(0,3)'], pts: ['A', 'B', 'P'], d: 'Φέρε την κάθετη από το P στην l. Μετά προσπάθησε να φέρεις «δεύτερη» κάθετη από το P: πάρε ένα σημείο Q της l, ένωσε PQ και μέτρησε τη γωνία. Μπορεί να γίνει 90°;', h: 'Αν η PQ ήταν κάθετη, το τρίγωνο PHQ θα είχε δύο ορθές γωνίες: άτοπο.' },
    { n: 'Ίσες εντός εναλλάξ ⇒ παράλληλες', giv: ['A=(-2,-2)', 'B=(2,1)', 't=Line(A,B)', 'C=(-5,-2)', 'm=Line(A,C)'], pts: ['A', 'B', 'C'], d: 'Από το B φέρε ευθεία που σχηματίζει με την t γωνία ίση (εντός εναλλάξ) με τη γωνία της m (εργαλείο «Γωνία με δεδομένο μέγεθος» ή αντιγραφή γωνίας). Τέμνει τη m; Σύρε.', h: 'Ποτέ δεν τέμνει: αν έτεμνε, η εξωτερική γωνία του τριγώνου θα ήταν ίση με μια απέναντι εσωτερική (άτοπο, Ι.16).' },
    { n: 'Ανάλυση: τρίγωνο από α, υ, μ', giv: ['υ=Slider(1,6,0.5)', 'μ=Slider(1,8,0.5)', 'α=Slider(2,10,0.5)', 'SetValue(υ,3)', 'SetValue(μ,4)', 'SetValue(α,7)', 'D=(0,-3)', 'e=Line(D,D+(1,0))'], pts: ['D'], d: 'Κατασκεύασε τρίγωνο με βάση α (πάνω στην e), ύψος υ και διάμεσο μ. Ακολούθησε την ανάλυση: πρώτα το ορθογώνιο τρίγωνο ADM.', h: 'Κάθετη στο D, A με DA = υ (κύκλος), κύκλος (A, μ) ∩ e = M, κύκλος (M, α/2) ∩ e = B, C. Άλλαξε τους δρομείς: πότε χάνεται η λύση;' },
    { n: 'Ανάλυση: εφαπτόμενες', giv: ['O=(-2,0)', 'R=(0,0)', 'k=Circle(O,R)', 'P=(4,1)'], pts: ['O', 'P'], d: 'Κατασκεύασε τις εφαπτόμενες από το P στον κύκλο, χωρίς το εργαλείο «Εφαπτόμενες». Ξεκίνα με ανάλυση: αν T είναι το σημείο επαφής, τι γωνία είναι η OTP;', h: 'Ορθή! Άρα το T είναι στον κύκλο με διάμετρο OP: μέσο K του OP, κύκλος (K, O), τομή με τον k.' }
  ];
  GGBSETS['s5-1'] = [
    { n: 'Θεώρημα ύπαρξης: Ευκλείδης Ι.1', giv: ['A=(-2,-1)', 'B=(2,-1)', 's=Segment(A,B)'], pts: ['A', 'B'], d: 'Κατασκεύασε ισόπλευρο τρίγωνο με πλευρά AB, μόνο με κύκλους και τομές. Η κατασκευή αποδεικνύει ότι τέτοιο τρίγωνο ΥΠΑΡΧΕΙ.', h: 'Κύκλος (A, B), κύκλος (B, A), τομή C. Ποιο αξίωμα εξασφαλίζει ότι οι κύκλοι τέμνονται; Κανένα του Ευκλείδη! (κεφάλαιο 6)' },
    { n: 'Το ΠΓΠ ως «άκαμπτο» σχήμα', giv: ['A=(-1,-2)', 'B=(3,-2)', 'b1=Segment(A,B)', 'r=Ray(A,Rotate(B,50°,A))'], pts: ['A', 'B'], d: 'Δίνονται η πλευρά AB και η γωνία 50° στο A. Πάρε πάνω στην ημιευθεία το σημείο C με AC = 3 (κύκλος). Μπορείς να φτιάξεις άλλο, διαφορετικό τρίγωνο με τα ίδια στοιχεία;', h: 'Όχι: δύο πλευρές και η περιεχόμενη γωνία «κλειδώνουν» το τρίγωνο. Στον Hilbert αυτό είναι αξίωμα.' },
    { n: 'Πόρισμα: οι γωνίες του ισόπλευρου', giv: ['A=(-2,-1)', 'B=(2,-1)', 'C=Rotate(B,60°,A)', 't=Polygon(A,B,C)'], pts: ['A', 'B'], d: 'Μέτρησε τις γωνίες του ισόπλευρου τριγώνου. Ποιο θεώρημα και ποιο άλλο θεώρημα δίνουν μαζί το πόρισμα «κάθε γωνία είναι 60°»;', h: 'Ισοσκελές ⇒ ίσες γωνίες βάσης (δύο φορές, άρα και οι τρεις ίσες) + άθροισμα 180° ⇒ 60° η καθεμιά.' },
    { n: 'Θεώρημα και αντίστροφο', giv: ['B=(-3,-2)', 'C=(3,-2)', 'b1=Segment(B,C)'], pts: ['B', 'C'], d: 'Κατασκεύασε τρίγωνο ABC με ίσες γωνίες στα B και C (αντιγραφή γωνίας ή συμμετρία). Μέτρησε AB και AC. Ποιο θεώρημα επιβεβαιώνεις: το ευθύ ή το αντίστροφο;', h: 'Το αντίστροφο: ίσες γωνίες ⇒ ίσες απέναντι πλευρές (Ευκλείδης Ι.6).' }
  ];
  GGBSETS['s4-7'] = [
    { n: 'Διαγώνιοι παραλληλογράμμου', giv: ['A=(-4,-2)', 'B=(2,-2)', 'D=(-2,2)', 'C=B+D-A', 'q=Polygon(A,B,C,D)'], pts: ['A', 'B', 'D'], d: 'Φέρε τις διαγωνίους, βρες την τομή τους O και μέτρησε OA, OC, OB, OD. Σύρε. Μετά φτιάξε στο τετράδιο το διάγραμμα ροής της απόδειξης.', h: 'OA = OC και OB = OD πάντα. Απόδειξη: τρίγωνα AOB και COD ίσα (ΓΠΓ, με εντός εναλλάξ γωνίες).' },
    { n: 'Τα μέσα δύο πλευρών τριγώνου', giv: TRI, pts: ['A', 'B', 'C'], d: 'Βρες τα μέσα M της AB και N της AC. Μέτρησε MN και BC, και σύγκρινε τις διευθύνσεις τους. Διατύπωσε εικασία.', h: 'MN // BC και MN = BC/2. Ιδέα απόδειξης: προέκτεινε το MN κατά NP = MN· το AMCP είναι παραλληλόγραμμο (οι διαγώνιοι διχοτομούνται), άρα και το MBCP.' },
    { n: 'Γωνία σε ημικύκλιο', giv: ['O=(0,0)', 'A=(-3.5,0)', 'B=(3.5,0)', 'k=Semicircle(A,B)', 'C=Point(k)'], pts: ['A', 'C'], d: 'Μέτρησε τη γωνία ACB και σύρε το C. Μετά ένωσε το O με το C, μέτρησε τις γωνίες των δύο ισοσκελών τριγώνων, και φτιάξε το διάγραμμα ροής.', h: 'OA = OC = OB: δύο ισοσκελή τρίγωνα. Α + Β = ΑΓΒ, και Α + Β + ΑΓΒ = 180°.' },
    { n: 'Ισοσκελές: διχοτόμος, ύψος, διάμεσος', giv: ['A=(0,3)', 'B=(-3,-2)', 'k=Circle(A,B)', 'C=Point(k)'], pts: ['A', 'B', 'C'], d: 'Το ABC είναι ισοσκελές (C στον κύκλο). Φέρε τη διχοτόμο της γωνίας A. Είναι και διάμεσος; Και ύψος; Ποιο κριτήριο ισότητας χρησιμοποιείς για την απόδειξη;', h: 'Τρίγωνα ABD και ACD: AB = AC, κοινή AD, ίσες γωνίες στο A → ΠΓΠ.' }
  ];
  GGBSETS['s4-6'] = [
    { n: 'Ο τόπος του μέσου', giv: ['O=(-2,0)', 'R=(1,0)', 'k=Circle(O,R)', 'A=(4,1)', 'P=Point(k)'], pts: ['O', 'A'], d: 'Το P κινείται στον κύκλο k. Βρες το μέσο M του AP και τον τόπο του M όταν κινείται το P (εργαλείο «Γεωμετρικός τόπος»: πάτα το M και μετά το P). Τι σχήμα είναι;', h: 'Είναι κύκλος με κέντρο το μέσο του AO και ακτίνα τη μισή του k: το M είναι «σμίκρυνση» του P από το A με λόγο 1/2 (ομοιότητα, 4.5).' },
    { n: 'Σημεία που ισαπέχουν από A, B', giv: ['A=(-3,-1)', 'B=(3,1)'], pts: ['A', 'B'], d: 'Πάρε ένα σημείο P, μέτρησε PA και PB, και ψάξε θέσεις με PA = PB (ενεργοποίησε το «Ίχνος» με δεξί κλικ στο P). Μετά φέρε τη μεσοκάθετο του AB και σύγκρινε.', h: 'Δεξί κλικ στο P → «Ίχνος ενεργό». Τα σημεία με PA = PB είναι ακριβώς η μεσοκάθετος.' },
    { n: 'Κέντρο κύκλου που εφάπτεται σε δύο ευθείες', giv: ['X=(0,-3)', 'l=Line(X,(5,-1))', 'm=Line(X,(-4,2))', 'T=(2.5,-2)'], pts: ['X', 'T'], d: 'Κατασκεύασε κύκλο που εφάπτεται και στις δύο ευθείες l, m. Πού πρέπει να είναι το κέντρο του;', h: 'Το κέντρο ισαπέχει από τις δύο ευθείες: είναι πάνω στη διχοτόμο. Πάρε σημείο K στη διχοτόμο, φέρε κάθετη στην l, και γράψε κύκλο από το ίχνος της.' },
    { n: 'Τρίγωνα με σταθερή βάση και σταθερό εμβαδόν', giv: ['A=(-3,-2)', 'B=(2,-2)', 's=Segment(A,B)'], pts: ['A', 'B'], d: 'Ποιος είναι ο τόπος της κορυφής C, αν το τρίγωνο ABC έχει εμβαδόν 10; Κατασκεύασέ τον και έλεγξε με το εργαλείο «Εμβαδόν».', h: 'Εμβαδόν = βάση · ύψος / 2, άρα ύψος = 4: η C απέχει 4 από την AB. Ο τόπος είναι δύο παράλληλες στην AB.' },
    { n: 'Ο κύκλος του Απολλώνιου', giv: ['A=(-3,0)', 'B=(1,0)', 'P=(0,2)'], pts: ['A', 'B'], d: 'Μέτρησε PA και PB. Σύρε το P (με ίχνος) σε θέσεις όπου PA = 2·PB. Τι σχήμα σχηματίζουν;', h: 'Είναι κύκλος! Περνά από τα σημεία του AB που το χωρίζουν σε λόγο 2:1, εσωτερικά και εξωτερικά.' }
  ];
  GGBSETS['s4-5'] = [
    { n: 'Παράλληλες: γωνίες και αιτιολόγηση', giv: ['A=(-5,-2)', 'B=(5,-2)', 'l=Line(A,B)', 'C=(-5,2)', 'm=Line(C,l)', 'D=(2,4.5)', 'E=(-1,-4.5)', 'n=Line(D,E)'], pts: ['A', 'B', 'C', 'D', 'E'], d: 'Μέτρησε μια γωνία στη μία τομή και πρόβλεψε όλες τις άλλες πριν τις μετρήσεις. Μετά φτιάξε μια ευθεία m΄ από το C που ΔΕΝ είναι παράλληλη: τι αλλάζει;', h: 'Με παράλληλες: εντός εναλλάξ ίσες, αντίστοιχες ίσες, εντός και επί τα αυτά παραπληρωματικές. Χωρίς παράλληλες ισχύουν μόνο οι κατακορυφήν και οι εφεξής.' },
    { n: 'Ισοσκελές τρίγωνο', giv: ['A=(0,3)', 'B=(-3,-2)'], pts: ['A', 'B'], d: 'Κατασκεύασε ισοσκελές τρίγωνο ABC με AB = AC (C πάνω σε κύκλο). Μέτρησε τις γωνίες της βάσης. Φέρε τη διάμεσο AM: τι γωνία σχηματίζει με τη BC;', h: 'Κύκλος (A, B), σημείο C πάνω του. Οι γωνίες B, C είναι ίσες και η διάμεσος είναι και ύψος και διχοτόμος: τα τρίγωνα ABM, ACM είναι ίσα (ΠΠΠ).' },
    { n: 'Πυθαγόρειο με τετράγωνα', giv: ['C=(-1,-2)', 'h1=Line(C,C+(1,0))', 'v1=Line(C,C+(0,1))', 'B=Point(h1)', 'SetCoords(B,3,-2)', 'A=Point(v1)', 'SetCoords(A,-1,1)', 't=Polygon(A,B,C)'], pts: ['A', 'B'], d: 'Το ABC είναι πάντα ορθογώνιο στο C. Με το εργαλείο «Κανονικό πολύγωνο» (4 κορυφές) φτιάξε τετράγωνα πάνω στις τρεις πλευρές και μέτρησε τα εμβαδά τους. Σύρε τα A, B.', h: 'Αν ένα τετράγωνο «πέσει» πάνω στο τρίγωνο, φτιάξ\u2019 το με τις κορυφές με αντίστροφη σειρά. Το εμβαδόν του μεγάλου είναι πάντα το άθροισμα των δύο μικρών.' },
    { n: 'Θαλής: χώρισε σε 5 ίσα μέρη', giv: ['A=(-5,-2)', 'B=(4,-2)', 's=Segment(A,B)'], pts: ['A', 'B'], d: 'Χώρισε το AB σε πέντε ίσα μέρη, χωρίς μέτρηση.', h: 'Ημιευθεία από το A, πέντε ίσα διαδοχικά τμήματα πάνω της με τον διαβήτη, ένωσε το 5ο σημείο με το B, και φέρε παράλληλες από τα άλλα σημεία. Θεώρημα Θαλή!' },
    { n: 'Ομοιότητα: μεγέθυνση από σημείο', giv: ['O=(-6,-3)', 'A=(-4,-1)', 'B=(-1,-2)', 'C=(-2.5,1)', 't=Polygon(A,B,C)'], pts: ['O', 'A', 'B', 'C'], d: 'Με το εργαλείο «Ομοιοθεσία» μεγέθυνε το τρίγωνο από το O με λόγο 2. Μέτρησε πλευρές, γωνίες και εμβαδά. Τι παρατηρείς για τους λόγους;', h: 'Οι λόγοι των πλευρών είναι όλοι 2, οι γωνίες ίσες, και ο λόγος των εμβαδών 4 = 2².' }
  ];
  var ggbLoading = null;
  function loadGGB(cb, fail) {
    if (window.GGBApplet) { cb(); return; }
    if (!ggbLoading) {
      ggbLoading = { cb: [], fail: [] };
      var sc = document.createElement('script'); sc.src = 'https://www.geogebra.org/apps/deployggb.js'; sc.async = true;
      var tmo = setTimeout(function () { sc.onerror(); }, 20000);
      sc.onload = function () { clearTimeout(tmo); var l = ggbLoading; ggbLoading = null; if (window.GGBApplet) l.cb.forEach(function (f) { f(); }); else l.fail.forEach(function (f) { f(); }); };
      sc.onerror = function () { clearTimeout(tmo); if (!ggbLoading) return; var l = ggbLoading; ggbLoading = null; l.fail.forEach(function (f) { f(); }); };
      document.head.appendChild(sc);
    }
    ggbLoading.cb.push(cb); ggbLoading.fail.push(fail);
  }
  var ggbN = 0;
  function GgbApp(root) {
    var setK = root.getAttribute('data-set') || 's4-3', SH = GGBSETS[setK] || GGBT, FULLTB = setK === 's4-3' ? GGB_FULL : GGB_FULL2;
    var id = 'k4ggb' + (++ggbN), api = null, cur = 0, euclOnly = setK === 's4-3';
    var b1 = K.bar(root), sel = K.el('select', null, null, K.el('label', null, 'Φύλλο: ', b1));
    SH.forEach(function (t, i) { K.el('option', null, (t.n.indexOf('Ελεύθερο') === 0 ? '' : (i + 1) + '. ') + t.n, sel).value = String(i); });
    var bOpen = K.btn(b1, '▶ Άνοιγμα του GeoGebra', 'Φορτώνει το GeoGebra από το geogebra.org (χρειάζεται σύνδεση)', start, 'tool-btn on');
    var b2 = K.bar(root); b2.style.display = 'none';
    var tE = K.btn(b2, 'Μόνο κανόνας και διαβήτης', 'Εργαλεία: σημείο, τομή, ευθεία, τμήμα, ημιευθεία, κύκλος, διαβήτης', function () { tools(true); });
    var tF = K.btn(b2, setK === 's4-3' ? 'Όλα τα εργαλεία κατασκευής' : 'Όλα τα εργαλεία (με μετρήσεις και μετασχηματισμούς)', 'Προστίθενται κάθετη, παράλληλη, μεσοκάθετος, διχοτόμος, μέσο, πολύγωνα, συμμετρίες, μετρήσεις', function () { tools(false); });
    var b3 = K.bar(root); b3.style.display = 'none';
    K.btn(b3, '🎲 Ανακάτεψε τα δεδομένα', 'Τεστ μετακίνησης: μετακινεί τυχαία τα μαύρα σημεία', shuffle);
    K.btn(b3, '💡 Βοήθεια', null, function () { K.say(inf, '💡 ' + SH[cur].h); });
    K.btn(b3, '⟲ Από την αρχή', null, function () { task(cur); });
    K.btn(b3, '💾 Αποθήκευση .ggb', 'Κατεβάζει την κατασκευή σου ως αρχείο GeoGebra', save);
    var fin = K.el('input', null, null, b3); fin.type = 'file'; fin.accept = '.ggb'; fin.style.display = 'none';
    K.btn(b3, '📂 Άνοιγμα .ggb', null, function () { fin.click(); });
    fin.addEventListener('change', function () { var f = fin.files[0]; if (!f || !api) return; var r = new FileReader(); r.onload = function () { var s = String(r.result); api.setBase64(s.slice(s.indexOf(',') + 1)); K.say(inf, 'Άνοιξε το αρχείο «' + f.name + '».', 'ok'); }; r.readAsDataURL(f); fin.value = ''; });
    var goal = K.el('div', 'kt-goal', SH[0].d, root);
    var host = K.el('div', 'k4-ggbhost', null, root), box = K.el('div', null, null, host); box.id = id;
    var ph = K.el('div', 'k4-ggbph', null, host);
    ph.innerHTML = '<b>Το GeoGebra δεν έχει φορτωθεί ακόμη.</b><br>Πάτα «▶ Άνοιγμα του GeoGebra». Χρειάζεται σύνδεση στο διαδίκτυο, γιατί το GeoGebra φορτώνεται από το geogebra.org. Χωρίς σύνδεση, χρησιμοποίησε το «Εργαστήριο του Ευκλείδη» πιο πάνω, που δουλεύει και offline.';
    var inf = K.info(root);
    K.say(inf, 'Διάλεξε φύλλο και πάτα «Άνοιγμα του GeoGebra».');
    function start() {
      bOpen.disabled = true; bOpen.textContent = '⏳ Φόρτωση…'; K.say(inf, 'Φορτώνει το GeoGebra από το geogebra.org…');
      loadGGB(function () {
        var w = Math.max(320, Math.min(920, host.clientWidth || 760));
        var app = new window.GGBApplet({
          appName: 'classic', width: w, height: 600, perspective: 'G', language: 'el',
          showToolBar: true, showToolBarHelp: true, customToolBar: euclOnly ? GGB_EUCL : FULLTB, showAlgebraInput: true, algebraInputPosition: 'bottom', showMenuBar: true,
          showResetIcon: false, enableLabelDrags: true, enableShiftDragZoom: true, enableRightClick: true, errorDialogsActive: false,
          useBrowserForJS: false, allowStyleBar: true, borderColor: '#e1dbcf', id: id + 'api',
          appletOnLoad: function (a) { api = a; ph.style.display = 'none'; b2.style.display = ''; b3.style.display = ''; bOpen.style.display = 'none'; tools(euclOnly); task(+sel.value); }
        }, true);
        app.inject(id);
      }, function () {
        bOpen.disabled = false; bOpen.textContent = '▶ Δοκίμασε ξανά';
        ph.innerHTML = '<b>Δεν ήταν δυνατή η σύνδεση με το geogebra.org.</b><br>Έλεγξε τη σύνδεσή σου στο διαδίκτυο και δοκίμασε ξανά. Μπορείς επίσης να ανοίξεις το GeoGebra απευθείας στο <a href="https://www.geogebra.org/geometry" target="_blank" rel="noopener">geogebra.org/geometry</a>, ή να εγκαταστήσεις την εφαρμογή στον υπολογιστή σου, και να κάνεις εκεί τις ίδιες κατασκευές. Χωρίς σύνδεση, το «Εργαστήριο του Ευκλείδη» πιο πάνω δουλεύει κανονικά.';
        K.say(inf, 'Το GeoGebra δεν φορτώθηκε (χρειάζεται διαδίκτυο).', 'warn');
      });
    }
    function tools(e) {
      euclOnly = e; tE.classList.toggle('on', e); tF.classList.toggle('on', !e);
      if (api) api.setCustomToolBar(e ? GGB_EUCL : FULLTB);
      K.say(inf, e ? 'Μόνο τα εργαλεία του Ευκλείδη: σημείο, τομή, ευθεία, τμήμα, ημιευθεία, κύκλος, διαβήτης. Ό,τι άλλο χρειαστείς, θα το κατασκευάσεις!' : (setK === 's4-3' ? 'Όλα τα εργαλεία κατασκευής: κάθετη, παράλληλη, μεσοκάθετος, διχοτόμος, μέσο κ.ά. Είναι «συντομεύσεις» κατασκευών που ήδη ξέρεις να κάνεις και να αιτιολογείς.' : 'Όλα τα εργαλεία: κατασκευές, συμμετρίες και στροφές, μετρήσεις (γωνία, απόσταση, εμβαδόν) και δρομείς.'));
    }
    function task(i) {
      cur = i; var t = SH[i]; goal.textContent = t.d;
      if (!api) return;
      api.newConstruction();
      api.setAxesVisible(false, false); api.setGridVisible(false);
      api.setCoordSystem(-8, 8, -5, 5); api.evalCommand('SetAxesRatio(1,1)');
      t.giv.forEach(function (c) { api.evalCommand(c); });
      t.giv.forEach(function (c) { if (c.indexOf('=') < 0) return; var n = c.split('=')[0], pt = String(api.getObjectType(n)).toLowerCase() === 'point'; api.setColor(n, 20, 20, 20); api.setLabelVisible(n, pt); if (!pt) api.setLineThickness(n, 7); });
      api.setCustomToolBar(euclOnly ? GGB_EUCL : FULLTB);
      K.say(inf, t.d + ' Τα μαύρα στοιχεία είναι τα δεδομένα. Όταν τελειώσεις, πάτα «Ανακάτεψε τα δεδομένα»: αντέχει η κατασκευή σου;');
    }
    function shuffle() {
      if (!api) return; var t = SH[cur];
      t.pts.forEach(function (n) { if (!api.exists(n)) return; var x = api.getXcoord(n), y = api.getYcoord(n); api.setCoords(n, x + (Math.random() - 0.5) * 1.6, y + (Math.random() - 0.5) * 1.6); });
      K.say(inf, 'Μετακίνησα τυχαία τα δεδομένα. Μένει σωστή η κατασκευή; Αν κάτι «ξέφυγε», κάποιο σημείο μπήκε με το μάτι και όχι ως τομή ή ως σημείο πάνω σε αντικείμενο.');
    }
    function save() {
      if (!api) return;
      var b = atob(api.getBase64()), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
      var a = document.createElement('a'), url = URL.createObjectURL(new Blob([u], { type: 'application/vnd.geogebra.file' }));
      a.href = url; a.download = 'kataskevi_' + setK.replace('s', '') + '_' + (cur + 1) + '.ggb'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 500);
      K.say(inf, 'Η κατασκευή αποθηκεύτηκε ως αρχείο .ggb. Ανοίγει σε κάθε GeoGebra.', 'ok');
    }
    sel.addEventListener('change', function () { task(+sel.value); });
  }

  /* =====================================================================
     4.4 ΔΙΕΡΕΥΝΗΣΕΙΣ
     ===================================================================== */
  function rng(p, lab, min, max, step, val, fn) {
    var l = K.el('label', 'k4-rng', null, p); K.el('span', null, lab + ' ', l);
    var r = K.el('input', null, null, l); r.type = 'range'; r.min = min; r.max = max; r.step = step; r.value = val;
    var o = K.el('b', null, '', l); function upd() { o.textContent = String(r.value).replace('.', ','); fn(); }
    o.textContent = String(val).replace('.', ','); r.addEventListener('input', upd); r.setVal = function (v) { r.value = v; upd(); }; r._o = o; return r;
  }
  /* ---- 9. Τριγωνική ανισότητα ---- */
  function TriIneqApp(root) {
    var VW = 600, VH = 380, U = 30;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Πείραμα: ', b0));
    [['build', 'Τρίγωνο από τρία τμήματα'], ['straw', 'Το σπασμένο καλαμάκι']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var wB = K.el('div', null, null, root), wS = K.el('div', null, null, root);
    // --- build
    var b1 = K.bar(wB), ra, rb, rc;
    ra = rng(b1, 'α = ΒΓ', 1, 16, 1, 8, drawB); rb = rng(b1, 'β = ΓΑ', 1, 16, 1, 6, drawB); rc = rng(b1, 'γ = ΑΒ', 1, 16, 1, 5, drawB);
    var b2 = K.bar(wB); K.btn(b2, '📋 Καταγραφή', 'Πρόσθεσε τη δοκιμή στον πίνακα', function () { rec(); });
    K.btn(b2, '🗑 Καθαρισμός πίνακα', null, function () { rows = []; tab(); });
    var svg = K.board(wB, VW, VH, 'Κατασκευή τριγώνου: δύο κύκλοι με κέντρα τα άκρα της βάσης');
    var ineq = K.el('div', 'k4-ineq', null, wB), inf = K.info(wB), tbl = K.el('div', 'k4-tbl', null, wB), rows = [];
    function cls() {
      var a = +ra.value, b = +rb.value, c = +rc.value, m = Math.max(a, b, c), s = a + b + c - m;
      return m < s ? 'yes' : m === s ? 'flat' : 'no';
    }
    function drawB() {
      var a = +ra.value, b = +rb.value, c = +rc.value, B = [VW / 2 - a * U / 2, 300], C = [VW / 2 + a * U / 2, 300];
      K.clear(svg); K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      K.mk('circle', { cx: B[0], cy: B[1], r: c * U, fill: 'none', stroke: '#2e86ab', 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, svg);
      K.mk('circle', { cx: C[0], cy: C[1], r: b * U, fill: 'none', stroke: '#e07a00', 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, svg);
      var I = inter({ t: 'C', c: B, r: c * U }, { t: 'C', c: C, r: b * U }), k = cls(), A = null;
      I.forEach(function (q) { if (!A || q.p[1] < A[1]) A = q.p; });
      if (k === 'flat') { var tt = (c * U) / (a * U); A = a === Math.max(a, b, c) ? [B[0] + c * U, 300] : (b === Math.max(a, b, c) ? [B[0] - c * U, 300] : [C[0] + b * U, 300]); }
      if (A && k === 'yes') K.mk('polygon', { points: K.P([A, B, C]), fill: 'rgba(242,204,143,.55)', stroke: '#23262b', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, svg);
      if (A && k === 'flat') { K.mk('line', { x1: B[0], y1: B[1], x2: A[0], y2: A[1], stroke: '#6a4c93', 'stroke-width': 5, 'stroke-opacity': .5 }, svg); K.mk('line', { x1: C[0], y1: C[1], x2: A[0], y2: A[1], stroke: '#2f7a4a', 'stroke-width': 5, 'stroke-opacity': .5 }, svg); }
      K.mk('line', { x1: B[0], y1: B[1], x2: C[0], y2: C[1], stroke: '#23262b', 'stroke-width': 3 }, svg);
      [[B, 'Β'], [C, 'Γ']].concat(A ? [[A, 'Α']] : []).forEach(function (q) { K.mk('circle', { cx: q[0][0], cy: q[0][1], r: 5, fill: q[1] === 'Α' ? '#d1495b' : '#23262b' }, svg); K.txt(svg, q[0][0] + 7, q[0][1] - 9, q[1], { 'font-size': 15, 'font-weight': 700, fill: '#23262b' }); });
      K.txt(svg, 12, 22, 'κύκλος (Β, γ)', { 'font-size': 12.5, 'font-weight': 700, fill: '#2e86ab' }); K.txt(svg, 12, 40, 'κύκλος (Γ, β)', { 'font-size': 12.5, 'font-weight': 700, fill: '#b35f00' });
      var L = [['α', a, 'β + γ', b + c], ['β', b, 'α + γ', a + c], ['γ', c, 'α + β', a + b]];
      ineq.innerHTML = L.map(function (x) { var ok = x[1] < x[3]; return '<span class="' + (ok ? 'ok' : 'bad') + '">' + x[0] + ' = ' + x[1] + (ok ? ' &lt; ' : x[1] === x[3] ? ' = ' : ' &gt; ') + x[2] + ' = ' + x[3] + (ok ? ' ✓' : ' ✗') + '</span>'; }).join('');
      K.say(inf, k === 'yes' ? 'Οι δύο κύκλοι τέμνονται: το τρίγωνο κατασκευάζεται.' : k === 'flat' ? 'Οι κύκλοι εφάπτονται: το «τρίγωνο» πλακώνει πάνω σε μια ευθεία (εκφυλισμένο). Δεν είναι τρίγωνο!' : 'Οι κύκλοι δεν συναντιούνται: με αυτά τα τρία τμήματα δεν γίνεται τρίγωνο.', k === 'yes' ? 'ok' : 'warn');
    }
    function rec() { rows.push([+ra.value, +rb.value, +rc.value, cls()]); if (rows.length > 12) rows.shift(); tab(); }
    function tab() {
      if (!rows.length) { tbl.innerHTML = '<i>Κάνε δοκιμές και κατέγραψέ τες. Μπορείς να βρεις έναν κανόνα που προβλέπει πότε γίνεται τρίγωνο;</i>'; return; }
      tbl.innerHTML = '<table><tr><th>α</th><th>β</th><th>γ</th><th>μεγαλύτερη</th><th>άθροισμα των άλλων δύο</th><th>τρίγωνο;</th></tr>' + rows.map(function (r) { var m = Math.max(r[0], r[1], r[2]); return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + m + '</td><td>' + (r[0] + r[1] + r[2] - m) + '</td><td class="' + (r[3] === 'yes' ? 'ok' : 'bad') + '">' + (r[3] === 'yes' ? 'Ναι' : r[3] === 'flat' ? 'Όχι (εκφυλισμένο)' : 'Όχι') + '</td></tr>'; }).join('') + '</table>';
    }
    // --- straw
    var s1 = K.bar(wS), n = 0, ok = 0, pts = [];
    [1, 10, 100, 1000].forEach(function (k) { K.btn(s1, 'Σπάσε ' + k, null, function () { for (var i = 0; i < k; i++) one(); drawS(); }); });
    K.btn(s1, '⟲', 'Από την αρχή', function () { n = ok = 0; pts = []; last = null; drawS(); });
    var lR = K.el('label', null, null, s1), cR = K.el('input', null, null, lR); cR.type = 'checkbox'; K.el('span', null, ' Δείξε την περιοχή «τρίγωνο»', lR); cR.addEventListener('change', function () { drawS(); });
    var svgS = K.board(wS, VW, 430, 'Πείραμα: σπάμε ένα καλαμάκι σε δύο τυχαία σημεία'), infS = K.info(wS), last = null;
    function one() { var x = Math.random(), y = Math.random(), u = Math.min(x, y), v = Math.max(x, y), t = u < 0.5 && v - u < 0.5 && 1 - v < 0.5; n++; if (t) ok++; last = [x, y, t]; if (pts.length < 3000) pts.push(last); }
    function drawS() {
      K.clear(svgS); K.mk('rect', { x: 0, y: 0, width: VW, height: 430, fill: '#fff' }, svgS);
      var X0 = 40, Y0 = 90, S = 300;
      // καλαμάκι
      K.txt(svgS, 40, 26, 'Το καλαμάκι (μήκος 1):', { 'font-size': 12.5, 'font-weight': 700, fill: '#8a6524' });
      if (last) {
        var u = Math.min(last[0], last[1]), v = Math.max(last[0], last[1]), cs = ['#2e86ab', '#e07a00', '#6a4c93'];
        [[0, u], [u, v], [v, 1]].forEach(function (pq, i) { K.mk('line', { x1: 40 + pq[0] * 520 + (i ? 3 : 0), y1: 50, x2: 40 + pq[1] * 520 - (i < 2 ? 3 : 0), y2: 50, stroke: cs[i], 'stroke-width': 10, 'stroke-linecap': 'butt' }, svgS); K.txt(svgS, 40 + (pq[0] + pq[1]) / 2 * 520, 74, K.fmt(pq[1] - pq[0], 2), { 'text-anchor': 'middle', 'font-size': 12, fill: cs[i], 'font-weight': 700 }); });
        K.txt(svgS, 575, 55, last[2] ? '✓' : '✗', { 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 700, fill: last[2] ? '#2f7a4a' : '#d1495b' });
      } else K.mk('line', { x1: 40, y1: 50, x2: 560, y2: 50, stroke: '#c9b48a', 'stroke-width': 10 }, svgS);
      K.mk('rect', { x: X0, y: Y0, width: S, height: S, fill: '#fafafa', stroke: '#23262b', 'stroke-width': 1.5 }, svgS);
      if (cR.checked) {
        K.mk('polygon', { points: K.P([[X0, Y0 + S / 2], [X0 + S / 2, Y0 + S / 2], [X0 + S / 2, Y0]]), fill: 'rgba(79,154,110,.25)', stroke: '#2f7a4a', 'stroke-width': 1.5 }, svgS);
        K.mk('polygon', { points: K.P([[X0 + S / 2, Y0 + S], [X0 + S / 2, Y0 + S / 2], [X0 + S, Y0 + S / 2]]), fill: 'rgba(79,154,110,.25)', stroke: '#2f7a4a', 'stroke-width': 1.5 }, svgS);
      }
      pts.forEach(function (p) { K.mk('circle', { cx: X0 + p[0] * S, cy: Y0 + S - p[1] * S, r: 2, fill: p[2] ? '#2f7a4a' : '#d1495b', 'fill-opacity': 0.7 }, svgS); });
      K.txt(svgS, X0 + S / 2, Y0 + S + 22, 'πρώτο σημείο θραύσης', { 'text-anchor': 'middle', 'font-size': 11.5 });
      K.txt(svgS, X0 - 10, Y0 + S / 2, 'δεύτερο', { 'text-anchor': 'middle', 'font-size': 11.5, transform: 'rotate(-90 ' + (X0 - 10) + ' ' + (Y0 + S / 2) + ')' });
      var fr = n ? ok / n : 0;
      K.txt(svgS, 380, 130, 'Δοκιμές: ' + n, { 'font-size': 15, 'font-weight': 700, fill: '#23262b' });
      K.txt(svgS, 380, 158, 'Έγινε τρίγωνο: ' + ok, { 'font-size': 15, 'font-weight': 700, fill: '#2f7a4a' });
      K.txt(svgS, 380, 186, 'Σχετική συχνότητα: ' + K.fmt(fr, 3), { 'font-size': 15, 'font-weight': 700, fill: '#1f5f8b' });
      K.mk('rect', { x: 380, y: 200, width: 190, height: 14, fill: '#eee', rx: 7 }, svgS); K.mk('rect', { x: 380, y: 200, width: 190 * fr, height: 14, fill: '#4f9a6e', rx: 7 }, svgS);
      if (cR.checked) K.txt(svgS, 380, 250, 'Πράσινη περιοχή = ¼', { 'font-size': 13, fill: '#2f7a4a', 'font-weight': 700 });
      K.say(infS, n ? 'Κάθε τελεία είναι μία δοκιμή: πράσινη αν τα τρία κομμάτια φτιάχνουν τρίγωνο. Σε πόσες δοκιμές στις εκατό πετυχαίνει; Πού μαζεύονται οι πράσινες τελείες;' : 'Σπάμε ένα καλαμάκι σε δύο τυχαία σημεία. Πόσο συχνά τα τρία κομμάτια φτιάχνουν τρίγωνο; Μάντεψε πριν ξεκινήσεις!');
    }
    function mode() { var m = selM.value; wB.style.display = m === 'build' ? '' : 'none'; wS.style.display = m === 'straw' ? '' : 'none'; if (m === 'build') drawB(); else drawS(); }
    selM.addEventListener('change', mode); tab(); mode();
  }

  /* ---- 10. Πόσες λύσεις; ---- */
  var SOLQ = [
    ['Τρίγωνο με πλευρές 5, 3 και 2.', 0, 'Είναι 3 + 2 = 5: το «τρίγωνο» είναι εκφυλισμένο (τα τρία σημεία είναι συνευθειακά). Καμία λύση.'],
    ['Τρίγωνο με πλευρές 7, 5 και 4.', 1, 'Η τριγωνική ανισότητα ισχύει (7 < 5 + 4). Τα δύο σημεία τομής των κύκλων δίνουν δύο συμμετρικά, άρα ίσα, τρίγωνα: μία λύση.'],
    ['Τρίγωνο με ΒΓ = 6, Β = 40° και Γ = 70°.', 1, 'Αντιγράφουμε τις γωνίες στα άκρα της ΒΓ· οι πλευρές τους τέμνονται σε ένα σημείο (40° + 70° &lt; 180°). Μία λύση.'],
    ['Τρίγωνο με Β = 100° και Γ = 90°.', 0, '100° + 90° = 190° &gt; 180°: οι πλευρές των δύο γωνιών δεν συναντιούνται από την ίδια μεριά. Καμία λύση.'],
    ['Τρίγωνο με Β = 30°, ΒΓ = 8 και ΓΑ = 5.', 2, 'Η απόσταση του Γ από την πλευρά της γωνίας Β είναι υ = 8 · ημ30° = 4. Αφού 4 &lt; 5 &lt; 8, ο κύκλος (Γ, 5) τέμνει την ημιευθεία σε δύο σημεία: δύο διαφορετικά τρίγωνα!'],
    ['Τρίγωνο με Β = 30°, ΒΓ = 8 και ΓΑ = 4.', 1, 'Τώρα ΓΑ = υ = 4: ο κύκλος εφάπτεται στην ημιευθεία. Μία λύση: ένα ορθογώνιο τρίγωνο.'],
    ['Τρίγωνο με Β = 120°, ΒΓ = 6 και ΓΑ = 5.', 0, 'Απέναντι από την αμβλεία γωνία είναι η μεγαλύτερη πλευρά, άρα χρειάζεται ΓΑ &gt; 6. Εδώ ο κύκλος (Γ, 5) δεν «φτάνει» την ημιευθεία μετά το Β. Καμία λύση.'],
    ['Τρίγωνο με γωνίες 50°, 60° και 70°.', 3, 'Οι γωνίες δεν καθορίζουν το μέγεθος: υπάρχουν άπειρα τέτοια τρίγωνα, όλα με το ίδιο σχήμα (όμοια, βλ. 4.5).'],
    ['Τρίγωνο με ΓΑ = 6, ΓΒ = 6 και γωνία Γ = 60°.', 1, 'Δύο πλευρές και η περιεχόμενη γωνία: μία λύση (εδώ, ισόπλευρο τρίγωνο).']
  ];
  function SolApp(root) {
    var VW = 600, VH = 380, U = 32;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Δραστηριότητα: ', b0));
    [['ssa', 'Διερεύνηση: γωνία Β, πλευρά ΒΓ, πλευρά ΓΑ'], ['quiz', 'Πόσες λύσεις; (κουίζ)']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var wA = K.el('div', null, null, root), wQ = K.el('div', null, null, root);
    var b1 = K.bar(wA), rB = rng(b1, 'γωνία Β (°)', 15, 165, 1, 35, draw), rA = rng(b1, 'α = ΒΓ', 4, 12, 0.5, 9, draw), rb = rng(b1, 'β = ΓΑ', 1, 14, 0.1, 6.5, draw);
    var svg = K.board(wA, VW, VH, 'Διερεύνηση: η ημιευθεία της γωνίας Β και ο κύκλος με κέντρο Γ και ακτίνα β');
    var big = K.el('div', 'k4-solbig', '', wA), inf = K.info(wA);
    function draw() {
      var Bd = +rB.value, a = +rA.value, b = +rb.value, B = [70, 330], C = [70 + a * U, 330], dir = [Math.cos(Bd * Math.PI / 180), -Math.sin(Bd * Math.PI / 180)];
      if (Bd > 90) { B = [VW - 70 - a * U, 330]; C = [VW - 70, 330]; B = [Math.max(150, B[0]), 330]; C = [B[0] + a * U, 330]; }
      K.clear(svg); K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      var ray = { t: 'L', k: 'ray', p: B, q: vadd(B, dir) }, circ = { t: 'C', c: C, r: b * U };
      var I = inter(ray, circ).filter(function (q) { return vd(q.p, B) > 0.5; });
      var h = a * Math.sin(Bd * Math.PI / 180), cols = ['rgba(46,134,171,.28)', 'rgba(224,122,0,.28)'];
      I.forEach(function (q, i) { K.mk('polygon', { points: K.P([B, C, q.p]), fill: cols[i], stroke: i ? '#e07a00' : '#2e86ab', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, svg); });
      K.mk('line', { x1: B[0], y1: B[1], x2: B[0] + dir[0] * 900, y2: B[1] + dir[1] * 900, stroke: '#23262b', 'stroke-width': 2.2 }, svg);
      K.mk('circle', { cx: C[0], cy: C[1], r: b * U, fill: 'none', stroke: '#6a4c93', 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, svg);
      if (Bd < 90) { var t = vdot(vsub(C, B), dir), F = vadd(B, vmul(dir, t)); K.mk('line', { x1: C[0], y1: C[1], x2: F[0], y2: F[1], stroke: '#8a8f98', 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }, svg); rightAt(svg, F, B, C); K.txt(svg, (C[0] + F[0]) / 2 + 8, (C[1] + F[1]) / 2, 'υ = ' + K.fmt(h, 2), { 'font-size': 12.5, fill: '#5d6470', 'font-weight': 700 }); }
      K.mk('line', { x1: B[0], y1: B[1], x2: C[0], y2: C[1], stroke: '#23262b', 'stroke-width': 3 }, svg);
      var a0 = Math.PI * 0, pts = []; for (var k = 0; k <= 20; k++) { var an = -Bd * Math.PI / 180 * k / 20; pts.push([B[0] + 26 * Math.cos(an), B[1] + 26 * Math.sin(an)]); }
      K.mk('polyline', { points: K.P(pts), fill: 'none', stroke: '#d1495b', 'stroke-width': 2 }, svg);
      K.txt(svg, B[0] - 6, B[1] + 22, 'Β', { 'font-size': 15, 'font-weight': 700 }); K.txt(svg, C[0] + 6, C[1] + 22, 'Γ', { 'font-size': 15, 'font-weight': 700 });
      I.forEach(function (q, i) { K.mk('circle', { cx: q.p[0], cy: q.p[1], r: 5, fill: '#d1495b' }, svg); K.txt(svg, q.p[0] + 8, q.p[1] - 8, 'Α' + (I.length > 1 ? (i ? '₂' : '₁') : ''), { 'font-size': 15, 'font-weight': 700, fill: '#d1495b' }); });
      big.textContent = I.length === 0 ? 'Καμία λύση' : I.length === 1 ? 'Μία λύση' : 'Δύο λύσεις!';
      big.className = 'k4-solbig n' + I.length;
      var msg;
      if (Bd < 90) msg = 'Η γωνία Β είναι οξεία. Η απόσταση του Γ από την ημιευθεία είναι υ = α·ημΒ ≈ ' + K.fmt(h, 2) + '. ' + (I.length === 0 ? 'Αφού β < υ, ο κύκλος δεν φτάνει την ημιευθεία.' : I.length === 2 ? 'Αφού υ < β < α, ο κύκλος την τέμνει σε δύο σημεία, και τα δύο μετά το Β: δύο διαφορετικά τρίγωνα με τα ίδια δεδομένα!' : Math.abs(b - h) < 0.06 ? 'Ο κύκλος εφάπτεται: ορθογώνιο τρίγωνο.' : 'Αφού β ≥ α, το ένα σημείο τομής πέφτει πριν από το Β (ή πάνω του): μένει μία λύση.');
      else msg = 'Η γωνία Β είναι ' + (Bd === 90 ? 'ορθή' : 'αμβλεία') + '. ' + (I.length ? 'Αφού β > α, υπάρχει ακριβώς μία λύση.' : 'Χρειάζεται β > α: απέναντι από τη μεγαλύτερη γωνία βρίσκεται η μεγαλύτερη πλευρά.');
      K.say(inf, msg, I.length ? 'ok' : 'warn');
    }
    // quiz
    var qi = 0, sc = [0, 0], card = K.el('div', 'k4-aicard', null, wQ), qt = K.el('div', 'k4-aitext', '', card), opt = K.el('div', 'k4-nopt k4-solopt', null, wQ), nb = K.bar(wQ), infQ = K.info(wQ), done = false;
    K.btn(nb, 'Επόμενο →', null, function () { qi = (qi + 1) % SOLQ.length; showQ(); });
    function showQ() {
      done = false; var Q = SOLQ[qi]; qt.textContent = (qi + 1) + '. Πόσες λύσεις έχει η κατασκευή; ' + Q[0]; K.clear(opt);
      ['Καμία', 'Μία', 'Δύο', 'Άπειρες'].forEach(function (s, i) { var bt = K.btn(opt, s, null, function () { if (done) return; done = true; sc[1]++; var r = i === Q[1]; if (r) sc[0]++; bt.classList.add(r ? 'on' : 'bad'); infQ.innerHTML = (r ? '<b>Σωστά!</b> ' : '<b>Όχι.</b> ') + Q[2] + ' <i>Σκορ: ' + sc[0] + ' / ' + sc[1] + '.</i>'; infQ.className = 'kt-info ' + (r ? 'ok' : 'warn'); }); bt.classList.add('k4-nb'); });
      K.say(infQ, '«Λύση» σημαίνει διαφορετικό τρίγωνο: δύο ίσα τρίγωνα (π.χ. συμμετρικά) μετράνε ως μία λύση. Σκορ: ' + sc[0] + ' / ' + sc[1] + '.');
    }
    function mode() { var m = selM.value; wA.style.display = m === 'ssa' ? '' : 'none'; wQ.style.display = m === 'quiz' ? '' : 'none'; if (m === 'ssa') draw(); else showQ(); }
    selM.addEventListener('change', mode); mode();
  }

  /* =====================================================================
     4.5 ΓΕΩΜΕΤΡΙΚΕΣ ΣΧΕΣΕΙΣ ΜΕ ΑΙΤΙΟΛΟΓΗΣΗ
     ===================================================================== */
  function mdeg(V, P) { return Math.atan2(-(P[1] - V[1]), P[0] - V[0]) * 180 / Math.PI; }
  function mpt(V, deg, r) { var a = deg * Math.PI / 180; return [V[0] + r * Math.cos(a), V[1] - r * Math.sin(a)]; }
  function arcAt(svg, V, d1, sweep, r, col, fill) {
    var pts = [V]; for (var k = 0; k <= 24; k++) pts.push(mpt(V, d1 + sweep * k / 24, r));
    if (fill) K.mk('polygon', { points: K.P(pts), fill: fill, stroke: 'none' }, svg);
    K.mk('polyline', { points: K.P(pts.slice(1)), fill: 'none', stroke: col, 'stroke-width': 2 }, svg);
  }
  function norm360(a) { return ((a % 360) + 360) % 360; }

  /* ---- 11. Παράλληλες και τέμνουσα ---- */
  var RELN = { vert: 'Κατακορυφήν', adj: 'Εφεξής (παραπληρωματικές)', alt: 'Εντός εναλλάξ', corr: 'Εντός εκτός και επί τα αυτά (αντίστοιχες)', coint: 'Εντός και επί τα αυτά', exalt: 'Εκτός εναλλάξ', exco: 'Εκτός και επί τα αυτά' };
  function relOf(i, j) {
    if (i > j) { var x = i; i = j; j = x; }
    var vi = i < 4 ? 0 : 1, vj = j < 4 ? 0 : 1, p = i % 4, q = j % 4;
    if (vi === vj) return Math.abs(p - q) === 2 ? 'vert' : 'adj';
    if (p === q) return 'corr';
    var inT = p >= 2, inB = q <= 1, sideT = (p === 0 || p === 3) ? 'R' : 'L', sideB = (q === 0 || q === 3) ? 'R' : 'L';
    if (inT && inB) return sideT !== sideB ? 'alt' : 'coint';
    if (!inT && !inB) return sideT !== sideB ? 'exalt' : 'exco';
    return null;
  }
  function ParallelApp(root) {
    var VW = 600, VH = 360;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Δραστηριότητα: ', b0));
    [['name', 'Πώς λέγονται; (ζευγάρια γωνιών)'], ['find', 'Βρες όλες τις γωνίες, με αιτιολόγηση']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var b1 = K.bar(root), lP = K.el('label', null, null, b1), cP = K.el('input', null, null, lP); cP.type = 'checkbox'; cP.checked = true; K.el('span', null, ' Οι ευθείες ε₁, ε₂ είναι παράλληλες', lP);
    var lM = K.el('label', null, null, b1), cM = K.el('input', null, null, lM); cM.type = 'checkbox'; K.el('span', null, ' Δείξε τα μέτρα', lM);
    var svg = K.board(root, VW, VH, 'Δύο ευθείες και μια τέμνουσα με οκτώ αριθμημένες γωνίες· τα σημεία της τέμνουσας σύρονται');
    var panel = K.el('div', 'k4-ppanel', null, root), inf = K.info(root);
    var T1 = [330, 120], T2 = [250, 250], drag = null, pair = null, known = {}, chain = [], sel = null, given = 0;
    cP.addEventListener('change', function () { var tl = cP.checked ? 0 : 9; T2[1] = 250 - (T2[0] - 250) * Math.tan(tl * Math.PI / 180); draw(); if (selM.value === 'find') { resetFind(); draw(); } });
    cM.addEventListener('change', draw);
    function geom() {
      var tilt = cP.checked ? 0 : 9, d2 = [Math.cos(tilt * Math.PI / 180), -Math.sin(tilt * Math.PI / 180)];
      var tr = mdeg(T2, T1), A = [];
      // κορυφή 0: Τ1 με ε1 (οριζόντια), κορυφή 1: Τ2 με ε2 (κλίση tilt)
      [[T1, 0], [T2, tilt]].forEach(function (V, v) {
        var dirs = [V[1], norm360(tr - (v ? 0 : 0)), V[1] + 180, norm360(tr + 180)];
        // γωνίες: 0 πάνω-δεξιά, 1 πάνω-αριστερά, 2 κάτω-αριστερά, 3 κάτω-δεξιά
        var e = V[1], t = norm360(tr);
        A.push({ V: V[0], s: e, w: norm360(t - e) }, { V: V[0], s: t, w: norm360(e + 180 - t) }, { V: V[0], s: e + 180, w: norm360(t + 180 - e - 180) }, { V: V[0], s: t + 180, w: norm360(e + 360 - t - 180) });
      });
      return { A: A, tilt: tilt };
    }
    function draw() {
      var g = geom();
      K.clear(svg); K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      var d2 = [Math.cos(g.tilt * Math.PI / 180), -Math.sin(g.tilt * Math.PI / 180)];
      K.mk('line', { x1: 0, y1: T1[1], x2: VW, y2: T1[1], stroke: '#23262b', 'stroke-width': 2.6 }, svg);
      K.mk('line', { x1: T2[0] - d2[0] * 700, y1: T2[1] - d2[1] * 700, x2: T2[0] + d2[0] * 700, y2: T2[1] + d2[1] * 700, stroke: '#23262b', 'stroke-width': 2.6 }, svg);
      var u = vsub(T1, T2), L = Math.hypot(u[0], u[1]); u = vmul(u, 1 / L);
      K.mk('line', { x1: T2[0] - u[0] * 400, y1: T2[1] - u[1] * 400, x2: T1[0] + u[0] * 400, y2: T1[1] + u[1] * 400, stroke: '#6a4c93', 'stroke-width': 2.4 }, svg);
      K.txt(svg, 14, T1[1] - 8, 'ε₁', { 'font-size': 15, 'font-weight': 700 }); K.txt(svg, 14, T2[1] + d2[1] * (14 - T2[0]) / d2[0] - 8, 'ε₂', { 'font-size': 15, 'font-weight': 700 });
      var tp = vadd(T1, vmul(u, 95)); K.txt(svg, tp[0] + 8, tp[1], 'τέμνουσα', { 'font-size': 12.5, 'font-weight': 700, fill: '#6a4c93' });
      g.A.forEach(function (a, i) {
        var hl = pair && pair.indexOf(i) >= 0, kn = known[i] != null, isSel = sel === i;
        var col = hl ? '#e07a00' : isSel ? '#d1495b' : kn ? '#2f7a4a' : '#8a8f98';
        arcAt(svg, a.V, a.s, a.w, 26, col, hl ? 'rgba(224,122,0,.25)' : isSel ? 'rgba(209,73,91,.2)' : kn ? 'rgba(79,154,110,.18)' : null);
        var m = mpt(a.V, a.s + a.w / 2, 42), lab = String(i + 1);
        var c = K.mk('circle', { cx: m[0], cy: m[1], r: 11, fill: '#fff', stroke: col, 'stroke-width': 1.5, style: 'cursor:pointer' }, svg);
        K.txt(svg, m[0], m[1] + 4.5, lab, { 'text-anchor': 'middle', 'font-size': 12.5, 'font-weight': 700, fill: col, 'pointer-events': 'none' });
        c.addEventListener('click', function () { clickAng(i); });
        if (cM.checked || kn) { var mm = mpt(a.V, a.s + a.w / 2, 64); K.txt(svg, mm[0], mm[1] + 4, (kn ? known[i] : Math.round(a.w)) + '°', { 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: kn ? '#2f7a4a' : '#5d6470' }); }
      });
      [[T1, 0], [T2, 1]].forEach(function (q) { var h = K.mk('circle', { cx: q[0][0], cy: q[0][1], r: 7, fill: '#23262b', stroke: '#fff', 'stroke-width': 2, style: 'cursor:ew-resize' }, svg); h.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; e.preventDefault(); drag = q[1]; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } }); });
    }
    svg.addEventListener('pointermove', function (e) {
      if (drag == null) return; var p = K.svgPt(svg, e), x = Math.max(60, Math.min(VW - 60, p[0]));
      if (drag === 0) T1[0] = x; else { var tilt = cP.checked ? 0 : 9; T2[0] = x; T2[1] = 250 - (x - 250) * Math.tan(tilt * Math.PI / 180); }
      if (Math.abs(T1[0] - T2[0]) > 260) { if (drag === 0) T1[0] = T2[0] + 260 * Math.sign(T1[0] - T2[0]); else T2[0] = T1[0] + 260 * Math.sign(T2[0] - T1[0]); }
      if (selM.value === 'find') resetFind(true);
      draw();
    });
    function up() { drag = null; } svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    // ---- name mode
    function newPair() {
      var i, j, r; do { i = Math.floor(Math.random() * 8); j = Math.floor(Math.random() * 8); r = i !== j ? relOf(i, j) : null; } while (!r || (r === 'adj' && Math.random() < 0.6));
      pair = [i, j]; K.clear(panel);
      K.el('div', 'k4-ptitle', 'Πώς λέγονται οι γωνίες ' + (Math.min(i, j) + 1) + ' και ' + (Math.max(i, j) + 1) + ';', panel);
      var ob = K.el('div', 'k4-nopt k4-solopt', null, panel), done = false;
      Object.keys(RELN).forEach(function (k) { var b = K.btn(ob, RELN[k], null, function () {
        if (done) return; done = true; var ok = k === r, eq = (i % 2) === (j % 2);
        b.classList.add(ok ? 'on' : 'bad');
        var g = geom(), wi = Math.round(g.A[i].w), wj = Math.round(g.A[j].w);
        var rel = r === 'vert' ? 'είναι πάντα ίσες.' : r === 'adj' ? 'έχουν πάντα άθροισμα 180°.' : cP.checked ? (eq ? 'είναι ίσες, επειδή ε₁ ∥ ε₂.' : 'έχουν άθροισμα 180°, επειδή ε₁ ∥ ε₂.') : 'εδώ ΔΕΝ είναι ' + (eq ? 'ίσες' : 'παραπληρωματικές') + ' (' + wi + '° και ' + wj + '°), γιατί οι ε₁, ε₂ δεν είναι παράλληλες!';
        K.say(inf, (ok ? 'Σωστά! ' : 'Όχι, είναι «' + RELN[r] + '». ') + 'Οι γωνίες ' + RELN[r].toLowerCase().replace(/ \(.*\)/, '') + ' ' + rel, ok ? 'ok' : 'warn');
      }); b.classList.add('k4-nb'); });
      K.btn(panel, 'Επόμενο ζευγάρι →', null, function () { newPair(); draw(); });
      K.say(inf, 'Σύρε τα μαύρα σημεία για να δεις τα ζευγάρια από διαφορετικές θέσεις. Δοκίμασε και με μη παράλληλες ευθείες!');
    }
    // ---- find mode
    function resetFind(keep) {
      var g = geom(); known = {}; chain = []; sel = null;
      if (!keep) given = Math.floor(Math.random() * 8);
      known[given] = Math.round(g.A[given].w); chain.push([given, known[given], 'Δίνεται']);
      renderFind();
    }
    function renderFind() {
      K.clear(panel);
      if (!cP.checked) { K.el('div', 'k4-ptitle', 'Χωρίς παράλληλες ευθείες, μπορείς να βρεις μόνο τις γωνίες στην ίδια κορυφή (κατακορυφήν, εφεξής). Τσέκαρε ξανά «παράλληλες» για τη δραστηριότητα.', panel); }
      var ol = K.el('ol', 'k4-chainlist', null, panel);
      chain.forEach(function (c) { K.el('li', null, 'γωνία ' + (c[0] + 1) + ' = ' + c[1] + '°  —  ' + c[2], ol); });
      if (Object.keys(known).length === 8) { K.el('div', 'k4-ptitle', '🎉 Βρήκες και τις οκτώ γωνίες με αιτιολόγηση, ξεκινώντας από μία μόνο!', panel); K.btn(panel, 'Νέα άσκηση', null, function () { resetFind(); draw(); }); return; }
      if (sel == null) { K.el('div', 'k4-ptitle', 'Πάτα μια γωνία που δεν ξέρεις ακόμη.', panel); return; }
      var row = K.el('div', 'k4-frow', null, panel);
      K.el('span', null, 'Γωνία ' + (sel + 1) + ' = ', row); var inp = K.el('input', 'k4-finp', null, row); inp.type = 'number'; K.el('span', null, '°, γιατί είναι ', row);
      var rs = K.el('select', null, null, row); var others = Object.keys(known).map(Number);
      others.forEach(function (k) { Object.keys(RELN).forEach(function (rk) { K.el('option', null, RELN[rk].replace(/ \(.*\)/, '').toLowerCase() + ' με τη γωνία ' + (k + 1), rs).value = rk + ':' + k; }); });
      K.btn(row, 'Έλεγχος', null, function () {
        var v = Math.round(+inp.value), pr = rs.value.split(':'), rk = pr[0], k = +pr[1], real = relOf(sel, k), g = geom(), truth = Math.round(g.A[sel].w);
        if (real !== rk) { K.say(inf, 'Οι γωνίες ' + (sel + 1) + ' και ' + (k + 1) + ' δεν είναι «' + RELN[rk] + '». Κοίτα ξανά τη θέση τους ως προς τις ευθείες και την τέμνουσα.', 'warn'); return; }
        if (!cP.checked && rk !== 'vert' && rk !== 'adj') { K.say(inf, 'Οι ευθείες δεν είναι παράλληλες: αυτή η σχέση δεν εγγυάται τίποτα!', 'warn'); return; }
        var exp = (rk === 'vert' || ((sel % 2) === (k % 2) && rk !== 'adj')) ? known[k] : 180 - known[k];
        if (v !== exp) { K.say(inf, 'Η σχέση είναι σωστή, αλλά το μέτρο όχι: οι ' + RELN[rk].replace(/ \(.*\)/, '').toLowerCase() + ' γωνίες ' + ((sel % 2) === (k % 2) && rk !== 'adj' ? 'είναι ίσες' : 'έχουν άθροισμα 180°') + '.', 'warn'); return; }
        known[sel] = v; chain.push([sel, v, RELN[rk].replace(/ \(.*\)/, '').toLowerCase() + ' με τη γωνία ' + (k + 1) + (rk === 'vert' || rk === 'adj' ? '' : ' (ε₁ ∥ ε₂)')]); sel = null;
        K.say(inf, 'Σωστά! Κάθε νέο συμπέρασμα στηρίζεται σε κάτι που ήδη ξέρουμε: αυτή είναι μια αλυσίδα αιτιολόγησης.', 'ok'); renderFind(); draw();
      });
    }
    function clickAng(i) {
      if (selM.value !== 'find') return;
      if (known[i] != null) { K.say(inf, 'Τη γωνία ' + (i + 1) + ' την ξέρεις ήδη.'); return; }
      sel = i; renderFind(); draw();
    }
    function mode() { pair = null; known = {}; sel = null; if (selM.value === 'name') newPair(); else { resetFind(); K.say(inf, 'Ξέρεις μόνο μία γωνία. Βρες τις άλλες επτά, και για καθεμιά γράψε το μέτρο και την αιτιολόγηση.'); } draw(); }
    selM.addEventListener('change', mode); mode();
  }

  /* ---- 12. Συμπλήρωσε την αιτιολόγηση ---- */
  var REAS = ['Υπόθεση (δίνεται)', 'Ορισμός (μέσο, κάθετη, παράλληλη…)', 'Κοινή πλευρά', 'Κατακορυφήν γωνίες', 'Εντός εναλλάξ γωνίες (παράλληλες)', 'Ευθεία γωνία: άθροισμα 180°', 'Άθροισμα γωνιών τριγώνου', 'Κριτήριο ΠΠΠ', 'Κριτήριο ΠΓΠ', 'Κριτήριο ΓΠΓ', 'Αντίστοιχα στοιχεία ίσων τριγώνων', 'Αντικατάσταση / πράξεις'];
  function figTri(svg, ex) {
    var A = [300, 70], B = [150, 280], C = [470, 280];
    K.mk('polygon', { points: K.P([A, B, C]), fill: 'rgba(242,204,143,.45)', stroke: '#23262b', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, svg);
    if (ex) ex(svg, A, B, C);
    [[A, 'Α', 0, -10], [B, 'Β', -16, 8], [C, 'Γ', 10, 8]].forEach(function (q) { K.txt(svg, q[0][0] + q[2], q[0][1] + q[3], q[1], { 'font-size': 16, 'font-weight': 700 }); });
  }
  var PROOFS = [
    { n: 'Το άθροισμα των γωνιών τριγώνου', goal: 'Α̂ + Β̂ + Γ̂ = 180°', setup: 'Από το Α φέρνουμε την ευθεία ε ∥ ΒΓ. Ονομάζουμε ω και φ τις γωνίες που σχηματίζει με τις ΑΒ και ΑΓ.',
      fig: function (svg) { figTri(svg, function (s, A, B, C) { K.mk('line', { x1: 40, y1: 70, x2: 560, y2: 70, stroke: '#6a4c93', 'stroke-width': 2.2 }, s); K.txt(s, 545, 62, 'ε', { 'font-size': 15, 'font-weight': 700, fill: '#6a4c93' }); arcAt(s, A, 180, norm360(mdeg(A, B)) - 180, 30, '#2e86ab', 'rgba(46,134,171,.2)'); arcAt(s, A, norm360(mdeg(A, C)), 360 - norm360(mdeg(A, C)), 30, '#e07a00', 'rgba(224,122,0,.2)'); arcAt(s, B, 0, mdeg(B, A), 30, '#2e86ab', 'rgba(46,134,171,.2)'); arcAt(s, C, mdeg(C, A), 180 - mdeg(C, A), 30, '#e07a00', 'rgba(224,122,0,.2)'); K.txt(s, 245, 92, 'ω', { 'font-size': 15, 'font-weight': 700, fill: '#2e86ab' }); K.txt(s, 345, 92, 'φ', { 'font-size': 15, 'font-weight': 700, fill: '#b35f00' }); }); },
      steps: [['ω = Β̂', 4], ['φ = Γ̂', 4], ['ω + Α̂ + φ = 180°', 5], ['Α̂ + Β̂ + Γ̂ = 180°', 11]] },
    { n: 'Η εξωτερική γωνία τριγώνου', goal: 'εξ = Α̂ + Β̂', setup: 'Προεκτείνουμε τη ΒΓ πέρα από το Γ. Η «εξ» είναι η εξωτερική γωνία στο Γ.',
      fig: function (svg) { figTri(svg, function (s, A, B, C) { K.mk('line', { x1: C[0], y1: C[1], x2: 580, y2: 280, stroke: '#23262b', 'stroke-width': 2.5 }, s); arcAt(s, C, 0, mdeg(C, A), 34, '#d1495b', 'rgba(209,73,91,.2)'); K.txt(s, 520, 260, 'εξ', { 'font-size': 15, 'font-weight': 700, fill: '#d1495b' }); }); },
      steps: [['εξ + Γ̂ = 180°', 5], ['Α̂ + Β̂ + Γ̂ = 180°', 6], ['εξ = Α̂ + Β̂', 11]] },
    { n: 'Οι γωνίες της βάσης ισοσκελούς τριγώνου', goal: 'Β̂ = Γ̂', setup: 'Δίνεται ΑΒ = ΑΓ. Δ είναι το μέσο της ΒΓ. Συγκρίνουμε τα τρίγωνα ΑΒΔ και ΑΓΔ.',
      fig: function (svg) { figTri(svg, function (s, A, B, C) { var D = [310, 280]; K.mk('line', { x1: A[0], y1: A[1], x2: D[0], y2: D[1], stroke: '#6a4c93', 'stroke-width': 2.2 }, s); tickSeg(s, A, B, 1); tickSeg(s, A, C, 1); tickSeg(s, B, D, 2, '#2f7a4a'); tickSeg(s, D, C, 2, '#2f7a4a'); K.txt(s, 304, 304, 'Δ', { 'font-size': 16, 'font-weight': 700 }); }); },
      steps: [['ΑΒ = ΑΓ', 0], ['ΒΔ = ΔΓ', 1], ['ΑΔ = ΑΔ', 2], ['τρίγωνο ΑΒΔ = τρίγωνο ΑΓΔ', 7], ['Β̂ = Γ̂', 10]] },
    { n: 'Τα σημεία της μεσοκαθέτου', goal: 'ΜΑ = ΜΒ', setup: 'Ο είναι το μέσο του ΑΒ και Μ ένα σημείο της μεσοκαθέτου του ΑΒ. Συγκρίνουμε τα τρίγωνα ΜΟΑ και ΜΟΒ.',
      fig: function (svg) { var A = [140, 290], B = [460, 290], O = [300, 290], M = [300, 80]; K.mk('line', { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: '#23262b', 'stroke-width': 2.5 }, svg); K.mk('line', { x1: 300, y1: 40, x2: 300, y2: 320, stroke: '#6a4c93', 'stroke-width': 2.2 }, svg); K.mk('polyline', { points: K.P([A, M, B]), fill: 'none', stroke: '#2e86ab', 'stroke-width': 2.2 }, svg); tickSeg(svg, A, O, 1); tickSeg(svg, O, B, 1); rightAt(svg, O, B, M); [[A, 'Α', -18, 6], [B, 'Β', 8, 6], [O, 'Ο', 6, 22], [M, 'Μ', 10, -4]].forEach(function (q) { K.txt(svg, q[0][0] + q[2], q[0][1] + q[3], q[1], { 'font-size': 16, 'font-weight': 700 }); }); },
      steps: [['ΟΑ = ΟΒ', 1], ['ΜΟ = ΜΟ', 2], ['ΜÔΑ = ΜÔΒ = 90°', 1], ['τρίγωνο ΜΟΑ = τρίγωνο ΜΟΒ', 8], ['ΜΑ = ΜΒ', 10]] },
    { n: 'Το άθροισμα των γωνιών τετραπλεύρου', goal: 'Â + B̂ + Γ̂ + Δ̂ = 360°', setup: 'Η διαγώνιος ΑΓ χωρίζει το (κυρτό) τετράπλευρο ΑΒΓΔ σε δύο τρίγωνα, ΑΒΓ και ΑΓΔ.',
      fig: function (svg) { var A = [140, 250], B = [420, 290], C = [480, 90], D = [210, 70]; K.mk('polygon', { points: K.P([A, B, C, D]), fill: 'rgba(242,204,143,.45)', stroke: '#23262b', 'stroke-width': 2.5 }, svg); K.mk('line', { x1: A[0], y1: A[1], x2: C[0], y2: C[1], stroke: '#6a4c93', 'stroke-width': 2.2, 'stroke-dasharray': '6 4' }, svg); [[A, 'Α', -18, 6], [B, 'Β', 6, 18], [C, 'Γ', 8, -4], [D, 'Δ', -10, -10]].forEach(function (q) { K.txt(svg, q[0][0] + q[2], q[0][1] + q[3], q[1], { 'font-size': 16, 'font-weight': 700 }); }); },
      steps: [['ΒÂΓ + B̂ + ΒΓ̂Α = 180°', 6], ['ΓÂΔ + Δ̂ + ΑΓ̂Δ = 180°', 6], ['Â + B̂ + Γ̂ + Δ̂ = 360° (προσθέτουμε· Â = ΒÂΓ + ΓÂΔ, Γ̂ = ΒΓ̂Α + ΑΓ̂Δ)', 11]] },
    { n: 'Οι απέναντι πλευρές παραλληλογράμμου', goal: 'ΑΒ = ΓΔ και ΑΔ = ΒΓ', setup: 'Στο παραλληλόγραμμο ΑΒΓΔ (ΑΒ ∥ ΓΔ, ΑΔ ∥ ΒΓ) φέρνουμε τη διαγώνιο ΑΓ και συγκρίνουμε τα τρίγωνα ΑΒΓ και ΓΔΑ.',
      fig: function (svg) { var A = [120, 280], B = [400, 280], C = [490, 90], D = [210, 90]; K.mk('polygon', { points: K.P([A, B, C, D]), fill: 'rgba(242,204,143,.45)', stroke: '#23262b', 'stroke-width': 2.5 }, svg); K.mk('line', { x1: A[0], y1: A[1], x2: C[0], y2: C[1], stroke: '#6a4c93', 'stroke-width': 2.2 }, svg); arcAt(svg, A, 0, mdeg(A, C), 36, '#2e86ab', 'rgba(46,134,171,.2)'); arcAt(svg, C, 180, norm360(mdeg(C, A)) - 180, 36, '#2e86ab', 'rgba(46,134,171,.2)'); arcAt(svg, A, mdeg(A, C), mdeg(A, D) - mdeg(A, C), 50, '#e07a00', 'rgba(224,122,0,.2)'); arcAt(svg, C, norm360(mdeg(C, A)), norm360(mdeg(C, B)) - norm360(mdeg(C, A)), 50, '#e07a00', 'rgba(224,122,0,.2)'); [[A, 'Α', -18, 6], [B, 'Β', 6, 18], [C, 'Γ', 8, -4], [D, 'Δ', -10, -10]].forEach(function (q) { K.txt(svg, q[0][0] + q[2], q[0][1] + q[3], q[1], { 'font-size': 16, 'font-weight': 700 }); }); },
      steps: [['ΒÂΓ = ΑΓ̂Δ', 4], ['ΒΓ̂Α = ΓÂΔ', 4], ['ΑΓ = ΑΓ', 2], ['τρίγωνο ΑΒΓ = τρίγωνο ΓΔΑ', 9], ['ΑΒ = ΓΔ και ΒΓ = ΔΑ', 10]] }
  ];
  function ChainApp(root) {
    var VW = 600, VH = 340;
    var b0 = K.bar(root), sel = K.el('select', null, null, K.el('label', null, 'Αιτιολόγηση: ', b0));
    PROOFS.forEach(function (p, i) { K.el('option', null, (i + 1) + '. ' + p.n, sel).value = String(i); });
    var svg = K.board(root, VW, VH, 'Σχήμα της αιτιολόγησης');
    var box = K.el('div', 'k4-chainbox', null, root), inf = K.info(root), sels = [];
    function load() {
      var p = PROOFS[+sel.value]; K.clear(svg); K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg); p.fig(svg);
      K.clear(box); sels = [];
      K.el('div', 'k4-csetup', p.setup, box); K.el('div', 'k4-cgoal', 'Θέλουμε να δείξουμε: ' + p.goal, box);
      var tb = K.el('table', 'k4-ctab', null, box), hr = K.el('tr', null, null, tb); K.el('th', null, 'Βήμα', hr); K.el('th', null, 'Ισχυρισμός', hr); K.el('th', null, 'Αιτιολόγηση', hr);
      p.steps.forEach(function (st, i) {
        var tr = K.el('tr', null, null, tb); K.el('td', null, String(i + 1), tr); K.el('td', 'k4-cst2', st[0], tr);
        var td = K.el('td', null, null, tr), s = K.el('select', null, null, td); K.el('option', null, '— διάλεξε —', s).value = '-1';
        REAS.forEach(function (r, k) { K.el('option', null, r, s).value = String(k); }); sels.push([s, tr, st[1]]);
      });
      var bb = K.bar(box); K.btn(bb, 'Έλεγχος ✓', null, check); K.btn(bb, '💡 Βοήθεια', null, function () { var w = sels.filter(function (x) { return +x[0].value !== x[2]; })[0]; K.say(inf, w ? '💡 Για το βήμα «' + p.steps[sels.indexOf(w)][0] + '»: η σωστή αιτιολόγηση είναι «' + REAS[w[2]] + '».' : 'Όλα σωστά!'); });
      K.say(inf, 'Για κάθε βήμα, διάλεξε γιατί ισχύει. Κάθε βήμα στηρίζεται στην υπόθεση, σε έναν ορισμό ή σε κάτι που ήδη ξέρουμε (και σε προηγούμενα βήματα).');
    }
    function check() {
      var ok = 0; sels.forEach(function (x) { var r = +x[0].value === x[2]; x[1].className = r ? 'ok' : (+x[0].value < 0 ? '' : 'bad'); if (r) ok++; });
      K.say(inf, ok === sels.length ? '✓ Τέλεια! Η αλυσίδα είναι πλήρης: από την υπόθεση φτάσαμε στο συμπέρασμα, και κάθε κρίκος έχει αιτιολόγηση. Ισχύει για ΚΑΘΕ τέτοιο σχήμα.' : ok + ' από ' + sels.length + ' σωστά. Ξανακοίτα τα κόκκινα βήματα.', ok === sels.length ? 'ok' : 'warn');
    }
    sel.addEventListener('change', load); load();
  }

  /* ---- 13. Κριτήρια ισότητας τριγώνων ---- */
  var ELN = [['α', 'πλευρά α = ΒΓ'], ['β', 'πλευρά β = ΓΑ'], ['γ', 'πλευρά γ = ΑΒ'], ['Α', 'γωνία Α'], ['Β', 'γωνία Β'], ['Γ', 'γωνία Γ']];
  var CQ = [
    ['ΑΒ = ΔΕ, ΒΓ = ΕΖ, ΓΑ = ΖΔ', 0, 'Τρεις πλευρές ίσες μία προς μία: ΠΠΠ.'],
    ['ΑΒ = ΔΕ, ΑΓ = ΔΖ και Â = Δ̂', 1, 'Δύο πλευρές και η περιεχόμενη γωνία: ΠΓΠ.'],
    ['ΒΓ = ΕΖ, B̂ = Ê, Γ̂ = Ζ̂', 2, 'Μία πλευρά και οι δύο προσκείμενες γωνίες: ΓΠΓ.'],
    ['ΑΒ = ΔΕ, ΑΓ = ΔΖ και B̂ = Ê', 3, 'Η γωνία Β δεν είναι η περιεχόμενη των ΑΒ, ΑΓ: διφορούμενη περίπτωση, μπορεί να υπάρχουν δύο διαφορετικά τρίγωνα (4.4). Δεν αρκούν.'],
    ['Â = Δ̂, B̂ = Ê, Γ̂ = Ζ̂', 3, 'Τρεις γωνίες ίσες: τα τρίγωνα είναι όμοια, αλλά μπορεί να έχουν διαφορετικό μέγεθος. Δεν αρκούν.'],
    ['ΒΓ = ΕΖ, Â = Δ̂, B̂ = Ê', 2, 'Αφού δύο γωνίες είναι ίσες, και η τρίτη είναι ίση (άθροισμα 180°). Άρα ΒΓ = ΕΖ με τις προσκείμενες γωνίες Β, Γ και Ε, Ζ ίσες: ΓΠΓ.'],
    ['ΑΒ = ΔΕ, ΒΓ = ΕΖ, B̂ = Ê = 90°', 1, 'Δύο κάθετες πλευρές και η ορθή γωνία ανάμεσά τους: ΠΓΠ.'],
    ['ΑΒ = ΔΕ και ΑΓ = ΔΖ', 3, 'Μόνο δύο στοιχεία: η γωνία ανάμεσα στις πλευρές μπορεί να είναι οποιαδήποτε. Δεν αρκούν.']
  ];
  function CongApp(root) {
    var VW = 600, VH = 330;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Δραστηριότητα: ', b0));
    [['exp', 'Ποια τρία στοιχεία αρκούν;'], ['quiz', 'Ίσα ή όχι; (κουίζ)']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var wE = K.el('div', null, null, root), wQ = K.el('div', null, null, root);
    var chips = K.el('div', 'k4-chips', null, wE), on = {};
    ELN.forEach(function (e, i) { var c = K.btn(chips, e[1], null, function () { if (on[i]) delete on[i]; else if (Object.keys(on).length < 3) on[i] = 1; c.classList.toggle('on', !!on[i]); draw(); }, 'tool-btn k4-chip'); });
    var bb = K.bar(wE); K.btn(bb, '🎲 Άλλο τρίγωνο', null, function () { rnd(); draw(); });
    K.btn(bb, 'Παράδειγμα με δύο λύσεις', 'Τρίγωνο όπου το «πλευρά-πλευρά-μη περιεχόμενη γωνία» δίνει δύο τρίγωνα', function () { tri(28, 9, 5.6); on = { 0: 1, 1: 1, 4: 1 }; Array.prototype.forEach.call(chips.children, function (c, i) { c.classList.toggle('on', !!on[i]); }); draw(); });
    var svg = K.board(wE, VW, VH, 'Αριστερά το αρχικό τρίγωνο, δεξιά ένα τρίγωνο με τα ίδια επιλεγμένα στοιχεία'), verd = K.el('div', 'k4-solbig', '', wE), inf = K.info(wE);
    var T;
    function tri(Bdeg, a, c) { var U = 26, B = [40, 290], C = [40 + a * U, 290], A = mpt(B, Bdeg, c * U); T = [A, B, C]; }
    function rnd() { var ok = false; while (!ok) { var Bd = 35 + Math.random() * 60, a = 6 + Math.random() * 3.5, c = 4 + Math.random() * 4; tri(Bd, a, c); var g = T[0][1]; ok = g > 40 && T[0][0] > 20 && T[0][0] < 290; } }
    function elems(P) { var A = P[0], B = P[1], C = P[2]; return [vd(B, C), vd(C, A), vd(A, B), angAtDeg(A, B, C), angAtDeg(B, C, A), angAtDeg(C, A, B)]; }
    function drawT(P, ox, col, fill, marks) {
      var Q = P.map(function (p) { return [p[0] + ox, p[1]]; });
      K.mk('polygon', { points: K.P(Q), fill: fill, stroke: col, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, svg);
      var nm = ['Α', 'Β', 'Γ'], G0 = vmul(vadd(vadd(Q[0], Q[1]), Q[2]), 1 / 3);
      Q.forEach(function (q, i) { var d = vsub(q, G0), L = Math.hypot(d[0], d[1]); K.txt(svg, q[0] + d[0] / L * 16, q[1] + d[1] / L * 16 + 5, nm[i], { 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: col }); });
      var sides = [[1, 2], [2, 0], [0, 1]];
      Object.keys(on).forEach(function (k) { k = +k; if (k < 3) { var s = sides[k]; K.mk('line', { x1: Q[s[0]][0], y1: Q[s[0]][1], x2: Q[s[1]][0], y2: Q[s[1]][1], stroke: '#d1495b', 'stroke-width': 5, 'stroke-opacity': .55 }, svg); tickSeg(svg, Q[s[0]], Q[s[1]], k + 1); }
        else { var v = k - 3, V = Q[v], P1 = Q[(v + 1) % 3], P2 = Q[(v + 2) % 3], d1 = mdeg(V, P1), d2 = mdeg(V, P2), sw = norm360(d2 - d1); if (sw > 180) { d1 = d2; sw = 360 - sw; } arcAt(svg, V, d1, sw, 22 + 4 * v, '#2e86ab', 'rgba(46,134,171,.25)'); } });
    }
    function solve() {
      var E = elems(T), ks = Object.keys(on).map(Number).sort(), s = ks.filter(function (k) { return k < 3; }), g = ks.filter(function (k) { return k >= 3; });
      if (ks.length < 3) return { msg: 'Διάλεξε τρία στοιχεία.' };
      if (s.length === 3) return { ok: 1, name: 'ΠΠΠ', why: 'Τρεις πλευρές: η κατασκευή με δύο κύκλους δίνει ένα μόνο τρίγωνο (τα δύο σημεία τομής δίνουν συμμετρικά, ίσα τρίγωνα).' };
      if (g.length === 3) return { ok: 0, name: 'ΓΓΓ', why: 'Τρεις γωνίες: μια μεγέθυνση ή σμίκρυνση έχει τις ίδιες γωνίες, αλλά δεν είναι ίσο τρίγωνο. (Τα τρίγωνα είναι όμοια.)', alt: T.map(function (p) { return vadd(T[1], vmul(vsub(p, T[1]), 0.62)); }) };
      if (s.length === 1) return { ok: 1, name: 'ΓΠΓ', why: 'Μία πλευρά και δύο γωνίες: η τρίτη γωνία προκύπτει από το άθροισμα 180°, άρα ξέρουμε την πλευρά και τις δύο προσκείμενες γωνίες της. Ένα μόνο τρίγωνο.' };
      var v = g[0] - 3, opp = v; // η πλευρά απέναντι από την κορυφή v έχει δείκτη v
      if (s.indexOf(opp) < 0) return { ok: 1, name: 'ΠΓΠ', why: 'Δύο πλευρές και η περιεχόμενη γωνία: ένα μόνο τρίγωνο.' };
      // ΠΠΓ: γωνία v, απέναντι πλευρά opp, και μια προσκείμενη πλευρά adj
      var adj = s.filter(function (k) { return k !== opp; })[0], th = E[3 + v] * Math.PI / 180, ad = E[adj], op = E[opp];
      var h = ad * Math.sin(th), alt = null;
      if (th < Math.PI / 2 && op > h + 0.5 && op < ad - 0.5) {
        var V = T[v], Xi = adj, Zi = 3 - v - adj, dir = vsub(T[Xi], V);
        var Ic = inter({ t: 'L', k: 'ray', p: V, q: vadd(V, dir) }, { t: 'C', c: T[Zi], r: op });
        Ic.forEach(function (q) { if (vd(q.p, T[Xi]) > 2) { alt = T.slice(); alt[Xi] = q.p; } });
      }
      return { ok: 0, name: 'ΠΠΓ', why: 'Δύο πλευρές και μια γωνία που ΔΕΝ είναι η περιεχόμενη: η διφορούμενη περίπτωση της 4.4. ' + (alt ? 'Δες δεξιά: ένα διαφορετικό τρίγωνο με τα ίδια τρία στοιχεία!' : 'Σε αυτό το τρίγωνο τυχαίνει να υπάρχει μία μόνο λύση, αλλά γενικά μπορεί να υπάρχουν δύο. Πάτα «Παράδειγμα με δύο λύσεις».'), alt: alt };
    }
    function draw() {
      K.clear(svg); K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      K.mk('line', { x1: 300, y1: 10, x2: 300, y2: VH - 10, stroke: '#e1dbcf', 'stroke-width': 1.5 }, svg);
      K.txt(svg, 150, 24, 'Αρχικό τρίγωνο', { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: '#8a6524' });
      K.txt(svg, 450, 24, 'Τρίγωνο με τα ίδια στοιχεία', { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: '#8a6524' });
      drawT(T, 0, '#23262b', 'rgba(242,204,143,.5)');
      var r = solve();
      if (r.msg) { verd.textContent = ''; K.say(inf, r.msg); drawT(T, 300, '#c4c4c4', 'rgba(0,0,0,.03)'); return; }
      if (r.ok) drawT(T, 300, '#2f7a4a', 'rgba(79,154,110,.2)');
      else if (r.alt) { drawT(T, 300, '#c4c4c4', 'rgba(0,0,0,.03)'); drawT(r.alt, 300, '#d1495b', 'rgba(209,73,91,.18)'); }
      else drawT(T, 300, '#2f7a4a', 'rgba(79,154,110,.2)');
      verd.textContent = r.ok ? '✓ Κριτήριο ' + r.name + ': τα στοιχεία αρκούν' : '✗ ' + r.name + ': τα στοιχεία δεν αρκούν';
      verd.className = 'k4-solbig ' + (r.ok ? 'n1' : 'n0');
      K.say(inf, r.why, r.ok ? 'ok' : 'warn');
    }
    // quiz
    var qi = 0, sc = [0, 0], card = K.el('div', 'k4-aicard', null, wQ), qt = K.el('div', 'k4-aitext', '', card), opt = K.el('div', 'k4-nopt k4-solopt', null, wQ), nb = K.bar(wQ), infQ = K.info(wQ), done = false;
    K.btn(nb, 'Επόμενο →', null, function () { qi = (qi + 1) % CQ.length; showQ(); });
    function showQ() {
      done = false; var Q = CQ[qi]; qt.textContent = (qi + 1) + '. Για τα τρίγωνα ΑΒΓ και ΔΕΖ ξέρουμε: ' + Q[0] + '. Είναι ίσα;'; K.clear(opt);
      ['Ναι, ΠΠΠ', 'Ναι, ΠΓΠ', 'Ναι, ΓΠΓ', 'Δεν αρκούν'].forEach(function (s, i) { var bt = K.btn(opt, s, null, function () { if (done) return; done = true; sc[1]++; var r = i === Q[1]; if (r) sc[0]++; bt.classList.add(r ? 'on' : 'bad'); infQ.innerHTML = (r ? '<b>Σωστά!</b> ' : '<b>Όχι.</b> ') + Q[2] + ' <i>Σκορ: ' + sc[0] + ' / ' + sc[1] + '.</i>'; infQ.className = 'kt-info ' + (r ? 'ok' : 'warn'); }); bt.classList.add('k4-nb'); });
      K.say(infQ, 'Σκορ: ' + sc[0] + ' / ' + sc[1] + '.');
    }
    function mode() { var m = selM.value; wE.style.display = m === 'exp' ? '' : 'none'; wQ.style.display = m === 'quiz' ? '' : 'none'; if (m === 'exp') draw(); else showQ(); }
    selM.addEventListener('change', mode); rnd(); on = { 0: 1, 4: 1, 2: 1 }; Array.prototype.forEach.call(chips.children, function (c, i) { c.classList.toggle('on', !!on[i]); }); mode();
  }

  /* ---- 14. Πυθαγόρειο, Θαλής, ομοιότητα ---- */
  function PythApp(root) {
    var VW = 600, VH = 400;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Θεώρημα: ', b0));
    [['pyth', 'Πυθαγόρειο θεώρημα'], ['thal', 'Θεώρημα Θαλή'], ['sim', 'Ομοιότητα (μεγέθυνση)']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var bar = K.bar(root), svg = K.board(root, VW, VH, 'Εργαστήριο θεωρημάτων'), inf = K.info(root), st = {};
    function sq(P, Q, col, lab) { // τετράγωνο προς τα «έξω» (αριστερά της PQ)
      var d = vsub(Q, P), n = [d[1], -d[0]], R = vadd(Q, n), S = vadd(P, n);
      K.mk('polygon', { points: K.P([P, Q, R, S]), fill: col, 'fill-opacity': .35, stroke: col, 'stroke-width': 2 }, svg);
      var c = vmul(vadd(vadd(P, Q), vadd(R, S)), .25); K.txt(svg, c[0], c[1] + 5, lab, { 'text-anchor': 'middle', 'font-size': 13.5, 'font-weight': 700, fill: '#23262b' });
    }
    function pyth() {
      K.clear(bar); var ra = rng(bar, 'α', 1, 6, 0.5, 3, draw), rb = rng(bar, 'β', 1, 6, 0.5, 4, draw);
      var view = K.el('select', null, null, K.el('label', null, ' Εικόνα: ', bar)); [['sq', 'Τετράγωνα στις πλευρές'], ['re', 'Απόδειξη με αναδιάταξη']].forEach(function (o) { K.el('option', null, o[1], view).value = o[0]; }); view.addEventListener('change', draw);
      function draw() {
        var a = +ra.value, b = +rb.value, c = Math.hypot(a, b);
        K.clear(svg); K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
        if (view.value === 'sq') {
          var U = Math.min(26, 300 / (a + b + c)), C = [250, 250], B = [250 + a * U, 250], A = [250, 250 - b * U];
          sq(B, C, '#2e86ab', 'α² = ' + K.fmt(a * a, 2)); sq(C, A, '#e07a00', 'β² = ' + K.fmt(b * b, 2)); sq(A, B, '#6a4c93', 'γ² = ' + K.fmt(c * c, 2));
          K.mk('polygon', { points: K.P([A, B, C]), fill: '#fff', stroke: '#23262b', 'stroke-width': 2.5 }, svg); rightAt(svg, C, B, A);
          K.txt(svg, (B[0] + C[0]) / 2, 268, 'α', { 'font-size': 14, 'font-weight': 700 }); K.txt(svg, 236, (A[1] + C[1]) / 2, 'β', { 'font-size': 14, 'font-weight': 700 });
          K.say(inf, 'α² + β² = ' + K.fmt(a * a, 2) + ' + ' + K.fmt(b * b, 2) + ' = ' + K.fmt(a * a + b * b, 2) + ' = γ². Όποια κι αν είναι τα α, β, το τετράγωνο της υποτείνουσας ισούται με το άθροισμα των τετραγώνων των κάθετων πλευρών.', 'ok');
        } else {
          var U2 = 230 / (a + b), L = (a + b) * U2, X1 = 40, X2 = 330, Y = 60, cols = ['#f2cc8f', '#f2cc8f', '#f2cc8f', '#f2cc8f'];
          [X1, X2].forEach(function (X) { K.mk('rect', { x: X, y: Y, width: L, height: L, fill: '#fff', stroke: '#23262b', 'stroke-width': 2 }, svg); });
          var aa = a * U2, bb = b * U2;
          // αριστερά: 4 τρίγωνα στις γωνίες, γ² στη μέση (κεκλιμένο τετράγωνο)
          var P = function (x, y) { return [X1 + x, Y + y]; };
          var inner = [P(aa, 0), P(L, aa), P(bb, L), P(0, bb)];
          K.mk('polygon', { points: K.P(inner), fill: '#6a4c93', 'fill-opacity': .35, stroke: '#6a4c93', 'stroke-width': 2 }, svg);
          [[P(0, 0), P(aa, 0), P(0, bb)], [P(aa, 0), P(L, 0), P(L, aa)], [P(L, aa), P(L, L), P(bb, L)], [P(bb, L), P(0, L), P(0, bb)]].forEach(function (t) { K.mk('polygon', { points: K.P(t), fill: '#f2cc8f', stroke: '#23262b', 'stroke-width': 1.5 }, svg); });
          var ci = vmul(vadd(vadd(inner[0], inner[1]), vadd(inner[2], inner[3])), .25); K.txt(svg, ci[0], ci[1] + 5, 'γ²', { 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 700 });
          // δεξιά: α² και β² + 4 τρίγωνα (δύο ορθογώνια α×β)
          var Q = function (x, y) { return [X2 + x, Y + y]; };
          K.mk('rect', { x: X2, y: Y, width: aa, height: aa, fill: '#2e86ab', 'fill-opacity': .35, stroke: '#2e86ab', 'stroke-width': 2 }, svg); K.txt(svg, X2 + aa / 2, Y + aa / 2 + 5, 'α²', { 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 700 });
          K.mk('rect', { x: X2 + aa, y: Y + aa, width: bb, height: bb, fill: '#e07a00', 'fill-opacity': .35, stroke: '#e07a00', 'stroke-width': 2 }, svg); K.txt(svg, X2 + aa + bb / 2, Y + aa + bb / 2 + 5, 'β²', { 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 700 });
          [[Q(aa, 0), Q(L, 0), Q(aa, aa)], [Q(L, 0), Q(L, aa), Q(aa, aa)], [Q(0, aa), Q(aa, aa), Q(0, L)], [Q(aa, aa), Q(aa, L), Q(0, L)]].forEach(function (t) { K.mk('polygon', { points: K.P(t), fill: '#f2cc8f', stroke: '#23262b', 'stroke-width': 1.5 }, svg); });
          K.txt(svg, X1 + L / 2, Y + L + 30, '4 τρίγωνα + γ²', { 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700 }); K.txt(svg, X2 + L / 2, Y + L + 30, '4 τρίγωνα + α² + β²', { 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700 });
          K.txt(svg, 300, Y + L + 58, 'Ίσα τετράγωνα (πλευρά α + β), ίδια 4 τρίγωνα, άρα γ² = α² + β²', { 'text-anchor': 'middle', 'font-size': 12.5, fill: '#5d6470' });
          K.say(inf, 'Η απόδειξη «χωρίς λόγια»: και τα δύο μεγάλα τετράγωνα έχουν πλευρά α + β. Αν αφαιρέσουμε από το καθένα τα τέσσερα ίσα ορθογώνια τρίγωνα, μένει γ² αριστερά και α² + β² δεξιά. Άλλαξε τα α, β: ισχύει πάντα!', 'ok');
        }
      }
      draw();
    }
    function thal() {
      K.clear(bar); var r1 = rng(bar, 'θέση 2ης παράλληλης', 20, 80, 1, 45, draw), r2 = rng(bar, 'θέση 3ης παράλληλης', 30, 100, 1, 80, draw);
      var lp = K.el('label', null, null, bar), cp = K.el('input', null, null, lp); cp.type = 'checkbox'; cp.checked = true; K.el('span', null, ' παράλληλες', lp); cp.addEventListener('change', draw);
      function draw() {
        var O = [60, 320], d1 = mpt([0, 0], 8, 1), d2 = mpt([0, 0], 42, 1), t1 = +r1.value / 100, t2 = Math.max(+r2.value / 100, t1 + 0.08);
        K.clear(svg); K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
        var L1 = 520, ray = function (d) { K.mk('line', { x1: O[0], y1: O[1], x2: O[0] + d[0] * 560, y2: O[1] + d[1] * 560, stroke: '#23262b', 'stroke-width': 2.4 }, svg); };
        ray(d1); ray(d2);
        // παράλληλες με κλίση: σημεία πάνω στην 1η ημιευθεία στις θέσεις 0.18, t1, t2 (·L1)
        var pdir = vsub(vadd(O, vmul(d2, 300)), vadd(O, vmul(d1, 340))); pdir = vmul(pdir, 1 / Math.hypot(pdir[0], pdir[1]));
        var ts = [0.25, t1 + 0.0, t2], P1 = [], P2 = [];
        ts.forEach(function (t, i) {
          var A = vadd(O, vmul(d1, t * L1)), dd = pdir;
          if (!cp.checked && i === 2) { var a = Math.atan2(pdir[1], pdir[0]) + 0.25; dd = [Math.cos(a), Math.sin(a)]; }
          var Ic = inter({ t: 'L', k: 'line', p: A, q: vadd(A, dd) }, { t: 'L', k: 'ray', p: O, q: vadd(O, d2) });
          var B = Ic.length ? Ic[0].p : null; P1.push(A); P2.push(B);
          if (B) K.mk('line', { x1: A[0] - dd[0] * 40, y1: A[1] - dd[1] * 40, x2: B[0] + dd[0] * 40, y2: B[1] + dd[1] * 40, stroke: '#6a4c93', 'stroke-width': 2 }, svg);
        });
        var nm1 = ['Α', 'Β', 'Γ'], nm2 = ['Α΄', 'Β΄', 'Γ΄'];
        P1.forEach(function (p, i) { K.mk('circle', { cx: p[0], cy: p[1], r: 4.5, fill: '#2e86ab' }, svg); K.txt(svg, p[0] + 4, p[1] + 20, nm1[i], { 'font-size': 14, 'font-weight': 700, fill: '#2e86ab' }); });
        P2.forEach(function (p, i) { if (p) { K.mk('circle', { cx: p[0], cy: p[1], r: 4.5, fill: '#e07a00' }, svg); K.txt(svg, p[0] - 26, p[1] - 4, nm2[i], { 'font-size': 14, 'font-weight': 700, fill: '#b35f00' }); } });
        K.txt(svg, O[0] - 14, O[1] + 18, 'Ο', { 'font-size': 14, 'font-weight': 700 });
        if (!P2[2]) { K.say(inf, 'Η τρίτη ευθεία δεν τέμνει την ημιευθεία.'); return; }
        var ab = vd(P1[0], P1[1]), bg = vd(P1[1], P1[2]), ab2 = vd(P2[0], P2[1]), bg2 = vd(P2[1], P2[2]), r1v = ab / bg, r2v = ab2 / bg2;
        K.txt(svg, 300, 345, 'ΑΒ / ΒΓ = ' + K.fmt(ab / 26, 2) + ' / ' + K.fmt(bg / 26, 2) + ' = ' + K.fmt(r1v, 3), { 'font-size': 14, 'font-weight': 700, fill: '#1f5f8b' });
        K.txt(svg, 300, 370, 'Α΄Β΄ / Β΄Γ΄ = ' + K.fmt(ab2 / 26, 2) + ' / ' + K.fmt(bg2 / 26, 2) + ' = ' + K.fmt(r2v, 3), { 'font-size': 14, 'font-weight': 700, fill: '#b35f00' });
        var eq = Math.abs(r1v - r2v) < 0.002;
        K.say(inf, eq ? 'Οι λόγοι είναι ίσοι! Παράλληλες ευθείες που τέμνουν δύο ευθείες ορίζουν πάνω τους ανάλογα τμήματα (θεώρημα Θαλή). Μετακίνησε τις παράλληλες: οι λόγοι μένουν ίσοι.' : 'Χωρίς παράλληλες, οι λόγοι δεν είναι ίσοι: η υπόθεση του θεωρήματος χρειάζεται!', eq ? 'ok' : 'warn');
      }
      draw();
    }
    function sim() {
      K.clear(bar); var rk = rng(bar, 'λόγος λ', 0.3, 2.5, 0.05, 1.6, draw);
      function draw() {
        var k = +rk.value, O = [60, 330], A = [120, 250], B = [220, 300], C = [170, 170];
        K.clear(svg); K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
        var f = function (P) { return vadd(O, vmul(vsub(P, O), k)); }, A2 = f(A), B2 = f(B), C2 = f(C);
        [A2, B2, C2].forEach(function (P) { K.mk('line', { x1: O[0], y1: O[1], x2: P[0], y2: P[1], stroke: '#c4c4c4', 'stroke-width': 1.3, 'stroke-dasharray': '4 4' }, svg); });
        K.mk('polygon', { points: K.P([A, B, C]), fill: 'rgba(242,204,143,.55)', stroke: '#23262b', 'stroke-width': 2.4 }, svg);
        K.mk('polygon', { points: K.P([A2, B2, C2]), fill: 'rgba(46,134,171,.2)', stroke: '#2e86ab', 'stroke-width': 2.4 }, svg);
        K.mk('circle', { cx: O[0], cy: O[1], r: 5, fill: '#23262b' }, svg); K.txt(svg, O[0] - 16, O[1] + 16, 'Ο', { 'font-size': 14, 'font-weight': 700 });
        var s1 = [vd(B, C), vd(C, A), vd(A, B)], s2 = [vd(B2, C2), vd(C2, A2), vd(A2, B2)], an = [angAtDeg(A, B, C), angAtDeg(B, C, A), angAtDeg(C, A, B)];
        var tx = 400, rows = ['Β΄Γ΄ / ΒΓ = ' + K.fmt(s2[0] / s1[0], 2), 'Γ΄Α΄ / ΓΑ = ' + K.fmt(s2[1] / s1[1], 2), 'Α΄Β΄ / ΑΒ = ' + K.fmt(s2[2] / s1[2], 2), 'γωνίες: ' + an.map(function (x) { return Math.round(x) + '°'; }).join(', '), 'και στα δύο τρίγωνα', 'εμβαδά: λόγος ' + K.fmt(k * k, 2) + ' = λ²'];
        rows.forEach(function (r, i) { K.txt(svg, tx, 40 + i * 24, r, { 'font-size': 13.5, 'font-weight': 700, fill: i < 3 ? '#1f5f8b' : '#5d6470' }); });
        K.say(inf, 'Μεγέθυνση από το Ο με λόγο λ = ' + K.fmt(k, 2) + ': όλες οι πλευρές πολλαπλασιάζονται επί λ, οι γωνίες μένουν ίδιες. Τα δύο τρίγωνα είναι όμοια. Τα εμβαδά όμως πολλαπλασιάζονται επί λ²!', 'ok');
      }
      draw();
    }
    function mode() { var m = selM.value; if (m === 'pyth') pyth(); else if (m === 'thal') thal(); else sim(); }
    selM.addEventListener('change', mode); mode();
  }

  /* =====================================================================
     4.6 ΠΡΩΤΟΙ ΓΕΩΜΕΤΡΙΚΟΙ ΤΟΠΟΙ
     ===================================================================== */
  var LU = 40; // px ανά cm
  function lnAng(X, deg) { return { t: 'L', k: 'line', p: X, q: mpt(X, deg, 10) }; }
  function locCirc(c, r) { return [{ t: 'C', c: c, r: r }]; }
  function locMed(A, B) { var M = vmul(vadd(A, B), 0.5), d = vsub(B, A); return [{ t: 'L', k: 'line', p: M, q: vadd(M, [-d[1], d[0]]) }]; }
  function locBis(X, a1, a2) { var m = (a1 + a2) / 2; return [lnAng(X, m), lnAng(X, m + 90)]; }
  function locPar(X, deg, d) { var n = mpt([0, 0], deg + 90, d); return [lnAng(vadd(X, n), deg), lnAng(vsub(X, n), deg)]; }
  function primDist(pr, P) { return pr.t === 'C' ? Math.abs(vd(P, pr.c) - pr.r) : distLine(pr, P); }
  function drawPrims(svg, prs, col, w, dash) {
    prs.forEach(function (pr) {
      if (pr.t === 'C') K.mk('circle', { cx: pr.c[0], cy: pr.c[1], r: pr.r, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-dasharray': dash || null }, svg);
      else { var d = vsub(pr.q, pr.p), L = Math.hypot(d[0], d[1]); d = vmul(d, 1 / L); K.mk('line', { x1: pr.p[0] - d[0] * 2000, y1: pr.p[1] - d[1] * 2000, x2: pr.p[0] + d[0] * 2000, y2: pr.p[1] + d[1] * 2000, stroke: col, 'stroke-width': w, 'stroke-dasharray': dash || null }, svg); }
    });
  }
  function dotN(svg, P, name, col) { K.mk('circle', { cx: P[0], cy: P[1], r: 5, fill: col || '#23262b' }, svg); if (name) K.txt(svg, P[0] + 8, P[1] - 8, name, { 'font-size': 15, 'font-weight': 700, fill: col || '#23262b' }); }
  function lineN(svg, X, deg, name) { var pr = lnAng(X, deg); drawPrims(svg, [pr], '#23262b', 2.4); var Q = mpt(X, deg, 230); K.txt(svg, Q[0] + 6, Q[1] - 6, name, { 'font-size': 15, 'font-weight': 700 }); }

  /* ---- 15. Κυνήγι τόπου ---- */
  var LOCS = [
    { n: 'Απέχει 3 cm από το Ο', O: [300, 200],
      draw: function (s) { dotN(s, this.O, 'Ο'); }, val: function (P) { var d = vd(P, this.O); return { ok: Math.abs(d - 3 * LU) < 4, txt: 'ΡΟ = ' + K.fmt(d / LU, 2) + ' cm' }; },
      loc: function () { return locCirc(this.O, 3 * LU); }, name: 'ο κύκλος με κέντρο Ο και ακτίνα 3 cm', why: 'Όλα τα σημεία που απέχουν 3 cm από το Ο, και μόνο αυτά: αυτός είναι ο ορισμός του κύκλου!' },
    { n: 'Ισαπέχει από τα Α και Β', A: [230, 250], B: [380, 170],
      draw: function (s) { dotN(s, this.A, 'Α'); dotN(s, this.B, 'Β'); }, val: function (P) { var a = vd(P, this.A), b = vd(P, this.B); return { ok: Math.abs(a - b) < 5, txt: 'ΡΑ = ' + K.fmt(a / LU, 2) + ' cm, ΡΒ = ' + K.fmt(b / LU, 2) + ' cm' }; },
      loc: function () { return locMed(this.A, this.B); }, name: 'η μεσοκάθετος του ΑΒ', why: 'Αν ΡΑ = ΡΒ, το ΡΑΒ είναι ισοσκελές και η διάμεσος ΡΜ είναι κάθετη στο ΑΒ: το Ρ είναι στη μεσοκάθετο. Αντίστροφα, κάθε σημείο της μεσοκαθέτου ισαπέχει από τα Α, Β (ίσα τρίγωνα ΠΓΠ, 4.5).' },
    { n: 'Ισαπέχει από τις ευθείες ε₁ και ε₂', X: [300, 230], a1: 12, a2: 70,
      draw: function (s) { lineN(s, this.X, this.a1, 'ε₁'); lineN(s, this.X, this.a2, 'ε₂'); }, val: function (P) { var d1 = distLine(lnAng(this.X, this.a1), P), d2 = distLine(lnAng(this.X, this.a2), P); return { ok: Math.abs(d1 - d2) < 4, txt: 'απόσταση από ε₁ = ' + K.fmt(d1 / LU, 2) + ' cm, από ε₂ = ' + K.fmt(d2 / LU, 2) + ' cm' }; },
      loc: function () { return locBis(this.X, this.a1, this.a2); }, name: 'οι διχοτόμοι των γωνιών που σχηματίζουν οι ε₁, ε₂ (δύο κάθετες ευθείες!)', why: 'Οι κάθετες από το Ρ στις δύο ευθείες είναι ίσες: τα δύο ορθογώνια τρίγωνα με κοινή υποτείνουσα ΡΧ είναι ίσα, άρα το Ρ είναι πάνω σε μια διχοτόμο. Υπάρχουν τέσσερις γωνίες, άρα δύο διχοτόμοι, που είναι κάθετες μεταξύ τους.' },
    { n: 'Απέχει 2 cm από την ευθεία ε', X: [300, 210], a: 8,
      draw: function (s) { lineN(s, this.X, this.a, 'ε'); }, val: function (P) { var d = distLine(lnAng(this.X, this.a), P); return { ok: Math.abs(d - 2 * LU) < 4, txt: 'απόσταση από ε = ' + K.fmt(d / LU, 2) + ' cm' }; },
      loc: function () { return locPar(this.X, this.a, 2 * LU); }, name: 'δύο ευθείες παράλληλες στην ε, μία από κάθε μεριά, σε απόσταση 2 cm', why: 'Τα σημεία που απέχουν 2 cm από την ε «από πάνω» σχηματίζουν μια παράλληλη, και «από κάτω» άλλη μία. Ένας τόπος μπορεί να έχει περισσότερα από ένα κομμάτια!' },
    { n: 'Βλέπει το ΑΒ υπό ορθή γωνία', A: [220, 220], B: [390, 220],
      draw: function (s) { dotN(s, this.A, 'Α'); dotN(s, this.B, 'Β'); K.mk('line', { x1: this.A[0], y1: this.A[1], x2: this.B[0], y2: this.B[1], stroke: '#23262b', 'stroke-width': 2.4 }, s); }, val: function (P) { if (vd(P, this.A) < 6 || vd(P, this.B) < 6) return { ok: false, txt: 'το Ρ πρέπει να είναι διαφορετικό από τα Α, Β' }; var g = angAtDeg(P, this.A, this.B); return { ok: Math.abs(g - 90) < 1.5, txt: 'γωνία ΑΡΒ = ' + K.fmt(g, 1) + '°' }; },
      loc: function () { return locCirc(vmul(vadd(this.A, this.B), 0.5), vd(this.A, this.B) / 2); }, name: 'ο κύκλος με διάμετρο ΑΒ (χωρίς τα Α, Β)', why: 'Αν η ΑΡΒ είναι ορθή και Μ το μέσο του ΑΒ, τότε ΜΡ = ΜΑ = ΜΒ (η διάμεσος προς την υποτείνουσα είναι το μισό της). Άρα το Ρ είναι στον κύκλο (Μ, ΜΑ). Είναι η «γωνία σε ημικύκλιο» της 3.4, αντίστροφα!' },
    { n: 'ΡΑ = 2 · ΡΒ (για τολμηρούς)', A: [210, 200], B: [370, 200],
      draw: function (s) { dotN(s, this.A, 'Α'); dotN(s, this.B, 'Β'); }, val: function (P) { var a = vd(P, this.A), b = vd(P, this.B); return { ok: Math.abs(a - 2 * b) < 6, txt: 'ΡΑ = ' + K.fmt(a / LU, 2) + ' cm, 2·ΡΒ = ' + K.fmt(2 * b / LU, 2) + ' cm' }; },
      loc: function () { return locCirc(vmul(vsub(vmul(this.B, 4), this.A), 1 / 3), 2 * vd(this.A, this.B) / 3); }, name: 'ένας κύκλος (ο κύκλος του Απολλώνιου)', why: 'Έκπληξη: δεν είναι ευθεία, αλλά κύκλος, που μάλιστα δεν έχει κέντρο το Α ή το Β! Τον μελέτησε ο Απολλώνιος ο Περγαίος (3ος αιώνας π.Χ.). Η αιτιολόγηση θέλει εργαλεία του κεφαλαίου 5.' }
  ];
  function LocusApp(root) {
    var VW = 600, VH = 400;
    var b0 = K.bar(root), sel = K.el('select', null, null, K.el('label', null, 'Συνθήκη για το Ρ: ', b0));
    LOCS.forEach(function (l, i) { K.el('option', null, (i + 1) + '. ' + l.n, sel).value = String(i); });
    var b1 = K.bar(root), lT = K.el('label', null, null, b1), cT = K.el('input', null, null, lT); cT.type = 'checkbox'; cT.checked = true; K.el('span', null, ' ✏️ Ίχνος', lT);
    K.btn(b1, '🎲 2.000 τυχαία σημεία', 'Ρίχνει τυχαία σημεία: πράσινα όσα ικανοποιούν τη συνθήκη', function () { for (var i = 0; i < 2000; i++) { var P = [Math.random() * VW, Math.random() * VH]; if (L().val(P).ok) trace.push(P); else if (Math.random() < 0.12) gray.push(P); } draw(); });
    K.btn(b1, '👁 Δείξε τον τόπο', null, function () { show = true; draw(); K.say(inf, 'Ο τόπος είναι ' + L().name + '. ' + L().why, 'ok'); });
    K.btn(b1, '⟲ Καθαρισμός', null, function () { trace = []; gray = []; show = false; draw(); });
    var svg = K.board(root, VW, VH, 'Σύρε το σημείο Ρ: γίνεται πράσινο όταν ικανοποιεί τη συνθήκη');
    var live = K.el('div', 'k4-live', '', root), inf = K.info(root);
    var P = [120, 90], trace = [], gray = [], show = false, drag = false;
    function L() { return LOCS[+sel.value]; }
    function draw() {
      var l = L(), v = l.val(P);
      K.clear(svg); K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      gray.forEach(function (q) { K.mk('circle', { cx: q[0], cy: q[1], r: 1.6, fill: '#d6d6d6' }, svg); });
      if (show) drawPrims(svg, l.loc(), '#e07a00', 3, '8 5');
      l.draw(svg);
      trace.forEach(function (q) { K.mk('circle', { cx: q[0], cy: q[1], r: 2.6, fill: '#2f7a4a' }, svg); });
      K.mk('circle', { cx: P[0], cy: P[1], r: 10, fill: v.ok ? '#4f9a6e' : '#d1495b', stroke: '#fff', 'stroke-width': 2.5, style: 'cursor:move' }, svg);
      K.txt(svg, P[0] + 12, P[1] - 10, 'Ρ', { 'font-size': 16, 'font-weight': 700, fill: v.ok ? '#2f7a4a' : '#d1495b' });
      live.innerHTML = (v.ok ? '✅ ' : '❌ ') + v.txt;
      live.className = 'k4-live ' + (v.ok ? 'ok' : 'bad');
    }
    svg.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; var q = K.svgPt(svg, e); if (vd(q, P) < 20) { e.preventDefault(); drag = true; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } } });
    svg.addEventListener('pointermove', function (e) { if (!drag) return; P = K.svgPt(svg, e); P = [Math.max(5, Math.min(VW - 5, P[0])), Math.max(5, Math.min(VH - 5, P[1]))]; if (cT.checked && L().val(P).ok) trace.push(P.slice()); draw(); });
    function up() { if (drag) { drag = false; var n = trace.length; if (n > 30 && !show) K.say(inf, 'Έχεις ήδη ' + n + ' «πράσινες» θέσεις. Τι σχήμα φαίνεται να σχηματίζουν; Κάνε την εικασία σου και πάτα «Δείξε τον τόπο».'); } }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    sel.addEventListener('change', function () { trace = []; gray = []; show = false; P = [120, 90]; draw(); K.say(inf, 'Σύρε το Ρ και ψάξε θέσεις όπου γίνεται πράσινο. Το ίχνος κρατά όλες τις «πράσινες» θέσεις. Πού βρίσκονται όλες μαζί;'); });
    draw(); K.say(inf, 'Σύρε το Ρ και ψάξε θέσεις όπου γίνεται πράσινο. Το ίχνος κρατά όλες τις «πράσινες» θέσεις. Πού βρίσκονται όλες μαζί;');
  }

  /* ---- 16. Τρεις ευθείες, ένα σημείο: περίκεντρο και έγκεντρο ---- */
  function lineInter(P1, d1, P2, d2) { var den = vcr(d1, d2); if (Math.abs(den) < 1e-9) return null; var t = vcr(vsub(P2, P1), d2) / den; return vadd(P1, vmul(d1, t)); }
  function ConcApp(root) {
    var VW = 600, VH = 420;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Σημείο: ', b0));
    [['circ', 'Περίκεντρο (μεσοκάθετοι)'], ['inc', 'Έγκεντρο (διχοτόμοι)']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var bP = K.btn(b0, '◀', 'Προηγούμενο βήμα', function () { if (k > 0) { k--; draw(); } }), bN = K.btn(b0, 'Επόμενο βήμα ▶', null, function () { if (k < 4) { k++; draw(); } });
    var svg = K.board(root, VW, VH, 'Τρίγωνο με κορυφές που σύρονται'), box = K.el('div', 'k4-why', null, root), inf = K.info(root);
    var T = [[300, 70], [130, 330], [470, 320]], k = 0, drag = null;
    var STEPS = {
      circ: ['Φέρνουμε τη μεσοκάθετο του ΑΒ. Κάθε σημείο της ισαπέχει από τα Α και Β.', 'Φέρνουμε τη μεσοκάθετο του ΒΓ. Τέμνει την πρώτη στο Ο. Αφού το Ο είναι και στις δύο: ΟΑ = ΟΒ και ΟΒ = ΟΓ.', 'Άρα ΟΑ = ΟΓ: το Ο ισαπέχει από τα Α και Γ, οπότε βρίσκεται και στη μεσοκάθετο του ΑΓ! Οι τρεις μεσοκάθετοι περνούν από το ίδιο σημείο.', 'Ο κύκλος με κέντρο Ο και ακτίνα ΟΑ περνά και από τα Β, Γ: είναι ο περιγεγραμμένος κύκλος. Το Ο λέγεται περίκεντρο.'],
      inc: ['Φέρνουμε τη διχοτόμο της γωνίας Β. Κάθε σημείο της ισαπέχει από τις πλευρές ΒΑ και ΒΓ.', 'Φέρνουμε τη διχοτόμο της γωνίας Γ. Τέμνει την πρώτη στο Ι. Αφού το Ι είναι και στις δύο, ισαπέχει από τις ΑΒ, ΒΓ και από τις ΒΓ, ΓΑ.', 'Άρα το Ι ισαπέχει από τις ΑΒ και ΑΓ, και είναι μέσα στη γωνία Α: βρίσκεται και στη διχοτόμο της Α! Οι τρεις διχοτόμοι περνούν από το ίδιο σημείο.', 'Ο κύκλος με κέντρο Ι και ακτίνα την απόσταση από μια πλευρά εφάπτεται και στις τρεις πλευρές: είναι ο εγγεγραμμένος κύκλος. Το Ι λέγεται έγκεντρο.']
    };
    function draw() {
      var m = selM.value, A = T[0], B = T[1], C = T[2];
      K.clear(svg); K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      K.mk('polygon', { points: K.P(T), fill: 'rgba(242,204,143,.45)', stroke: '#23262b', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, svg);
      var cols = ['#2e86ab', '#e07a00', '#6a4c93'], X = null;
      if (m === 'circ') {
        var pairs = [[A, B], [B, C], [C, A]], lines = pairs.map(function (p) { return locMed(p[0], p[1])[0]; });
        lines.forEach(function (ln, i) { if (k > i || (i === 2 && k >= 3)) { drawPrims(svg, [ln], cols[i], 2, i === 2 ? '7 5' : null); var M = vmul(vadd(pairs[i][0], pairs[i][1]), 0.5); rightAt(svg, M, pairs[i][1], vadd(M, vsub(ln.q, ln.p))); } });
        X = lineInter(lines[0].p, vsub(lines[0].q, lines[0].p), lines[1].p, vsub(lines[1].q, lines[1].p));
        if (X && k >= 2) { [A, B, C].forEach(function (V, i) { if (i < 2 || k >= 3) { K.mk('line', { x1: X[0], y1: X[1], x2: V[0], y2: V[1], stroke: '#d1495b', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, svg); tickSeg(svg, X, V, 1); } }); }
        if (X && k >= 4) K.mk('circle', { cx: X[0], cy: X[1], r: vd(X, A), fill: 'none', stroke: '#2f7a4a', 'stroke-width': 2.4 }, svg);
      } else {
        var bis = function (V, P1, P2) { var u = vsub(P1, V), w = vsub(P2, V); u = vmul(u, 1 / Math.hypot(u[0], u[1])); w = vmul(w, 1 / Math.hypot(w[0], w[1])); return { t: 'L', k: 'line', p: V, q: vadd(V, vadd(u, w)) }; };
        var bl = [bis(B, A, C), bis(C, B, A), bis(A, B, C)];
        bl.forEach(function (ln, i) { if (k > i || (i === 2 && k >= 3)) { var V = ln.p, d = vsub(ln.q, ln.p); d = vmul(d, 1 / Math.hypot(d[0], d[1])); K.mk('line', { x1: V[0], y1: V[1], x2: V[0] + d[0] * 600, y2: V[1] + d[1] * 600, stroke: cols[i], 'stroke-width': 2, 'stroke-dasharray': i === 2 ? '7 5' : null }, svg); } });
        X = lineInter(bl[0].p, vsub(bl[0].q, bl[0].p), bl[1].p, vsub(bl[1].q, bl[1].p));
        if (X && k >= 2) {
          [[A, B], [B, C], [C, A]].forEach(function (s, i) { if (i === 2 && k < 3) return; var d = vsub(s[1], s[0]), t = vdot(vsub(X, s[0]), d) / vdot(d, d), F = vadd(s[0], vmul(d, t)); K.mk('line', { x1: X[0], y1: X[1], x2: F[0], y2: F[1], stroke: '#d1495b', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, svg); tickSeg(svg, X, F, 1); rightAt(svg, F, s[1], X); });
        }
        if (X && k >= 4) { var d0 = vsub(C, B), t0 = vdot(vsub(X, B), d0) / vdot(d0, d0); K.mk('circle', { cx: X[0], cy: X[1], r: vd(X, vadd(B, vmul(d0, t0))), fill: 'none', stroke: '#2f7a4a', 'stroke-width': 2.4 }, svg); }
      }
      if (X && k >= 2) { K.mk('circle', { cx: X[0], cy: X[1], r: 6, fill: '#d1495b' }, svg); K.txt(svg, X[0] + 9, X[1] - 9, m === 'circ' ? 'Ο' : 'Ι', { 'font-size': 16, 'font-weight': 700, fill: '#d1495b' }); }
      [[A, 'Α'], [B, 'Β'], [C, 'Γ']].forEach(function (q, i) { var c = K.mk('circle', { cx: q[0][0], cy: q[0][1], r: 8, fill: '#23262b', stroke: '#fff', 'stroke-width': 2, style: 'cursor:move' }, svg); c.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; e.preventDefault(); drag = i; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } }); K.txt(svg, q[0][0] + 10, q[0][1] - 10, q[1], { 'font-size': 16, 'font-weight': 700 }); });
      bP.disabled = k === 0; bN.disabled = k === 4;
      box.innerHTML = k === 0 ? '<div class="k4-wstep">Αρχή</div><div class="k4-wdo">Πάτα «Επόμενο βήμα». Μπορείς να σύρεις τις κορυφές σε κάθε βήμα.</div>' : '<div class="k4-wstep">Βήμα ' + k + ' από 4</div><div class="k4-wdo">' + STEPS[m][k - 1] + '</div>';
      if (m === 'circ' && X && k >= 2) {
        var ang = [angAtDeg(A, B, C), angAtDeg(B, C, A), angAtDeg(C, A, B)], mx = Math.max.apply(null, ang);
        K.say(inf, (mx > 90.5 ? 'Αμβλυγώνιο τρίγωνο: το περίκεντρο είναι ΕΞΩ από το τρίγωνο.' : mx > 89.5 ? 'Ορθογώνιο τρίγωνο: το περίκεντρο είναι το μέσο της υποτείνουσας!' : 'Οξυγώνιο τρίγωνο: το περίκεντρο είναι μέσα στο τρίγωνο.') + ' Σύρε μια κορυφή για να το αλλάξεις.');
      } else if (m === 'inc' && k >= 2) K.say(inf, 'Το έγκεντρο είναι πάντα μέσα στο τρίγωνο. Γιατί;'); else K.say(inf, 'Σύρε τις κορυφές του τριγώνου.');
    }
    svg.addEventListener('pointermove', function (e) { if (drag == null) return; var q = K.svgPt(svg, e); T[drag] = [Math.max(15, Math.min(VW - 15, q[0])), Math.max(15, Math.min(VH - 15, q[1]))]; draw(); });
    function up() { drag = null; } svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    selM.addEventListener('change', function () { k = 0; draw(); });
    draw();
  }

  /* ---- 17. Βρες το σημείο: τομή τόπων ---- */
  var FINDP = [
    { n: 'Ο θησαυρός', d: 'Ο θησαυρός απέχει 3 cm από το πηγάδι Π και ισαπέχει από τα δύο δέντρα Δ₁ και Δ₂.', pts: { 'Π': [250, 230], 'Δ₁': [380, 110], 'Δ₂': [450, 300] },
      c: [function (S) { return { pr: locCirc(S['Π'], 3 * LU), lab: 'απόσταση από Π = 3 cm' }; }, function (S) { return { pr: locMed(S['Δ₁'], S['Δ₂']), lab: 'ΡΔ₁ = ΡΔ₂' }; }] },
    { n: 'Η κεραία', d: 'Μια κεραία πρέπει να ισαπέχει από τα τρία χωριά Α, Β και Γ.', pts: { 'Α': [180, 120], 'Β': [430, 150], 'Γ': [260, 330] },
      c: [function (S) { return { pr: locMed(S['Α'], S['Β']), lab: 'ΡΑ = ΡΒ' }; }, function (S) { return { pr: locMed(S['Β'], S['Γ']), lab: 'ΡΒ = ΡΓ' }; }] },
    { n: 'Το σιντριβάνι', d: 'Το σιντριβάνι ισαπέχει από τους δρόμους ε₁ και ε₂, και απέχει 2 cm από τον δρόμο ε₃.', lines: [[[300, 170], 10, 'ε₁'], [[300, 170], 80, 'ε₂'], [[300, 310], -4, 'ε₃']],
      c: [function () { return { pr: locBis([300, 170], 10, 80), lab: 'ίσες αποστάσεις από ε₁, ε₂' }; }, function () { return { pr: locPar([300, 310], -4, 2 * LU), lab: 'απόσταση από ε₃ = 2 cm' }; }] },
    { n: 'Η φωλιά', d: 'Η φωλιά απέχει 2 cm από το δέντρο Α και 2 cm από το δέντρο Β.', pts: { 'Α': [180, 210], 'Β': [400, 210] },
      c: [function (S) { return { pr: locCirc(S['Α'], 2 * LU), lab: 'απόσταση από Α = 2 cm' }; }, function (S) { return { pr: locCirc(S['Β'], 2 * LU), lab: 'απόσταση από Β = 2 cm' }; }] },
    { n: 'Ο φάρος', d: 'Ο φάρος απέχει 4 cm από το λιμάνι Λ και 1,5 cm από την ακτή ε.', pts: { 'Λ': [300, 270] }, lines: [[[300, 150], 4, 'ε']],
      c: [function (S) { return { pr: locCirc(S['Λ'], 4 * LU), lab: 'απόσταση από Λ = 4 cm' }; }, function () { return { pr: locPar([300, 150], 4, 1.5 * LU), lab: 'απόσταση από ε = 1,5 cm' }; }] }
  ];
  function FindApp(root) {
    var VW = 600, VH = 420;
    var b0 = K.bar(root), sel = K.el('select', null, null, K.el('label', null, 'Πρόβλημα: ', b0));
    FINDP.forEach(function (f, i) { K.el('option', null, (i + 1) + '. ' + f.n, sel).value = String(i); });
    var b1 = K.bar(root); K.btn(b1, '👁 Δείξε τους δύο τόπους', null, function () { show = true; draw(); report(); });
    K.btn(b1, '⟲ Από την αρχή', null, function () { load(); });
    var goal = K.el('div', 'kt-goal', '', root), svg = K.board(root, VW, VH, 'Σύρε το σημείο Ρ ώστε να ικανοποιεί και τις δύο συνθήκες'), live = K.el('div', 'k4-live', '', root), inf = K.info(root);
    var P, found = [], show = false, drag = false;
    function F() { return FINDP[+sel.value]; }
    function sols() {
      var f = F(), a = f.c[0](f.pts).pr, b = f.c[1](f.pts).pr, out = [];
      a.forEach(function (p) { b.forEach(function (q) { inter(p, q).forEach(function (x) { var X = x.p; if (X[0] > 0 && X[0] < VW && X[1] > 0 && X[1] < VH && !out.some(function (y) { return vd(y, X) < 3; })) out.push(X); }); }); });
      return out;
    }
    function load() { P = [80, 380]; found = []; show = false; goal.textContent = F().d; draw(); K.say(inf, 'Σύρε το Ρ. Κάθε συνθήκη ορίζει έναν τόπο. Το ζητούμενο σημείο πρέπει να είναι και στους δύο τόπους, δηλαδή στην τομή τους. Πόσες λύσεις υπάρχουν;'); }
    function draw() {
      var f = F(), c1 = f.c[0](f.pts), c2 = f.c[1](f.pts), ok1 = c1.pr.some(function (p) { return primDist(p, P) < 5; }), ok2 = c2.pr.some(function (p) { return primDist(p, P) < 5; });
      K.clear(svg); K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      (f.lines || []).forEach(function (l) { lineN(svg, l[0], l[1], l[2]); });
      if (show) { drawPrims(svg, c1.pr, '#2e86ab', 2.6, '8 5'); drawPrims(svg, c2.pr, '#e07a00', 2.6, '8 5'); sols().forEach(function (X) { K.mk('circle', { cx: X[0], cy: X[1], r: 9, fill: 'none', stroke: '#2f7a4a', 'stroke-width': 3 }, svg); }); }
      Object.keys(f.pts || {}).forEach(function (n) { dotN(svg, f.pts[n], n); });
      found.forEach(function (X) { K.mk('circle', { cx: X[0], cy: X[1], r: 6, fill: '#2f7a4a' }, svg); K.txt(svg, X[0] + 8, X[1] + 16, '★', { 'font-size': 14, fill: '#2f7a4a' }); });
      var col = ok1 && ok2 ? '#4f9a6e' : ok1 || ok2 ? '#e0a400' : '#d1495b';
      K.mk('circle', { cx: P[0], cy: P[1], r: 10, fill: col, stroke: '#fff', 'stroke-width': 2.5, style: 'cursor:move' }, svg);
      K.txt(svg, P[0] + 12, P[1] - 10, 'Ρ', { 'font-size': 16, 'font-weight': 700, fill: col });
      live.innerHTML = '<span class="' + (ok1 ? 'ok' : 'bad') + '">' + (ok1 ? '✅ ' : '❌ ') + c1.lab + '</span> <span class="' + (ok2 ? 'ok' : 'bad') + '">' + (ok2 ? '✅ ' : '❌ ') + c2.lab + '</span>';
      live.className = 'k4-live k4-live2';
      return ok1 && ok2;
    }
    function report() { var s = sols(); K.say(inf, 'Ο μπλε και ο πορτοκαλί τόπος τέμνονται σε ' + (s.length === 0 ? 'κανένα σημείο: το πρόβλημα δεν έχει λύση!' : s.length === 1 ? 'ένα σημείο: μία λύση.' : s.length + ' σημεία: ' + s.length + ' λύσεις.') + ' Βρήκες ' + found.length + '.', s.length ? 'ok' : 'warn'); }
    svg.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; var q = K.svgPt(svg, e); if (vd(q, P) < 20) { e.preventDefault(); drag = true; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } } });
    svg.addEventListener('pointermove', function (e) { if (!drag) return; var q = K.svgPt(svg, e); P = [Math.max(5, Math.min(VW - 5, q[0])), Math.max(5, Math.min(VH - 5, q[1]))]; draw(); });
    function up() {
      if (!drag) return; drag = false;
      if (draw()) { var s = sols(), near = s.filter(function (X) { return vd(X, P) < 9; })[0];
        if (near && !found.some(function (y) { return vd(y, near) < 3; })) { found.push(near); draw(); K.say(inf, '★ Βρήκες μια λύση! (' + found.length + (show ? ' από ' + s.length : '') + ') Υπάρχουν κι άλλες; Ψάξε, ή πάτα «Δείξε τους δύο τόπους».', 'ok'); } }
    }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    sel.addEventListener('change', load); load();
  }

  /* =====================================================================
     4.7 ΟΡΓΑΝΩΣΗ ΤΟΥ ΣΥΛΛΟΓΙΣΜΟΥ: ΔΙΑΓΡΑΜΜΑΤΑ ΡΟΗΣ
     ===================================================================== */
  function smallFig(svg, kind) {
    K.clear(svg); K.mk('rect', { x: 0, y: 0, width: 260, height: 210, fill: '#fff' }, svg);
    var lab = function (P, s, dx, dy) { K.txt(svg, P[0] + dx, P[1] + dy, s, { 'font-size': 14, 'font-weight': 700 }); };
    var poly = function (Ps, close) { K.mk(close ? 'polygon' : 'polyline', { points: K.P(Ps), fill: close ? 'rgba(242,204,143,.45)' : 'none', stroke: '#23262b', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, svg); };
    if (kind === 'sum') { var A = [130, 40], B = [40, 180], C = [225, 180]; poly([A, B, C], 1); K.mk('line', { x1: 10, y1: 40, x2: 250, y2: 40, stroke: '#6a4c93', 'stroke-width': 2 }, svg); lab(A, 'Α', -5, -8); lab(B, 'Β', -14, 6); lab(C, 'Γ', 6, 6); K.txt(svg, 240, 34, 'ε', { 'font-size': 13, 'font-weight': 700, fill: '#6a4c93' }); K.txt(svg, 96, 58, 'ω', { 'font-size': 13, fill: '#2e86ab', 'font-weight': 700 }); K.txt(svg, 152, 58, 'φ', { 'font-size': 13, fill: '#b35f00', 'font-weight': 700 }); }
    if (kind === 'iso') { var A2 = [130, 30], B2 = [40, 180], C2 = [220, 180], D2 = [130, 180]; poly([A2, B2, C2], 1); K.mk('line', { x1: A2[0], y1: A2[1], x2: D2[0], y2: D2[1], stroke: '#6a4c93', 'stroke-width': 2 }, svg); tickSeg(svg, A2, B2, 1); tickSeg(svg, A2, C2, 1); tickSeg(svg, B2, D2, 2, '#2f7a4a'); tickSeg(svg, D2, C2, 2, '#2f7a4a'); lab(A2, 'Α', -5, -8); lab(B2, 'Β', -14, 6); lab(C2, 'Γ', 6, 6); lab(D2, 'Δ', -5, 20); }
    if (kind === 'par') { var A3 = [30, 170], B3 = [170, 170], C3 = [230, 50], D3 = [90, 50], O3 = [130, 110]; poly([A3, B3, C3, D3], 1); K.mk('line', { x1: A3[0], y1: A3[1], x2: C3[0], y2: C3[1], stroke: '#6a4c93', 'stroke-width': 2 }, svg); K.mk('line', { x1: B3[0], y1: B3[1], x2: D3[0], y2: D3[1], stroke: '#6a4c93', 'stroke-width': 2 }, svg); lab(A3, 'Α', -14, 6); lab(B3, 'Β', 4, 14); lab(C3, 'Γ', 6, 0); lab(D3, 'Δ', -10, -6); lab(O3, 'Ο', -4, -8); }
    if (kind === 'circ') { var A4 = [130, 30], B4 = [40, 180], C4 = [225, 170], O4 = circumC(A4, B4, C4); poly([A4, B4, C4], 1); K.mk('circle', { cx: O4[0], cy: O4[1], r: vd(O4, A4), fill: 'none', stroke: '#2f7a4a', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, svg); [A4, B4, C4].forEach(function (V) { K.mk('line', { x1: O4[0], y1: O4[1], x2: V[0], y2: V[1], stroke: '#d1495b', 'stroke-width': 1.6 }, svg); }); lab(A4, 'Α', -5, -8); lab(B4, 'Β', -14, 6); lab(C4, 'Γ', 6, 6); lab(O4, 'Ο', 6, -4); }
    if (kind === 'semi') { var O5 = [130, 160], A5 = [40, 160], B5 = [220, 160], C5 = mpt(O5, 62, 90); K.mk('path', { d: 'M40 160 A90 90 0 0 1 220 160', fill: 'none', stroke: '#2f7a4a', 'stroke-width': 1.8 }, svg); poly([A5, C5, B5], 1); K.mk('line', { x1: O5[0], y1: O5[1], x2: C5[0], y2: C5[1], stroke: '#d1495b', 'stroke-width': 1.8 }, svg); lab(A5, 'Α', -14, 6); lab(B5, 'Β', 4, 6); lab(C5, 'Γ', 0, -8); lab(O5, 'Ο', -4, 20); }
  }
  function circumC(A, B, C) { var ax = A[0], ay = A[1], bx = B[0], by = B[1], cx = C[0], cy = C[1], d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by)); return [((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d, ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d]; }
  var FLOWS = [
    { n: 'Άθροισμα γωνιών τριγώνου', fig: 'sum', setup: 'Από το Α φέρνουμε ε // ΒΓ· ω, φ οι γωνίες της ε με τις ΑΒ, ΑΓ.', goal: 'Â + Β̂ + Γ̂ = 180°',
      nodes: [['ε // ΒΓ', 'Κατασκευή', 1, 0], ['ω = Β̂', 'Εντός εναλλάξ (ε // ΒΓ)', 0, 1], ['φ = Γ̂', 'Εντός εναλλάξ (ε // ΒΓ)', 2, 1], ['ω + Â + φ = 180°', 'Ευθεία γωνία', 1, 1.5], ['Â + Β̂ + Γ̂ = 180°', 'Αντικατάσταση', 1, 2.6]],
      edges: [[0, 1], [0, 2], [1, 4], [2, 4], [3, 4]], extra: ['ω = φ', 'Β̂ = Γ̂'] },
    { n: 'Ισοσκελές: γωνίες βάσης και ύψος', fig: 'iso', setup: 'ΑΒ = ΑΓ και Δ το μέσο της ΒΓ.', goal: 'Β̂ = Γ̂ και ΑΔ ⟂ ΒΓ',
      nodes: [['ΑΒ = ΑΓ', 'Υπόθεση', 0, 0], ['ΒΔ = ΔΓ', 'Δ μέσο της ΒΓ', 1, 0], ['ΑΔ = ΑΔ', 'Κοινή πλευρά', 2, 0], ['τρίγ. ΑΒΔ = τρίγ. ΑΓΔ', 'Κριτήριο ΠΠΠ', 1, 1], ['Β̂ = Γ̂', 'Αντίστοιχες γωνίες ίσων τριγώνων', 0, 2], ['ΑΔ̂Β = ΑΔ̂Γ', 'Αντίστοιχες γωνίες ίσων τριγώνων', 2, 2], ['ΑΔ̂Β = 90°', 'Ίσες εφεξής γωνίες, άθροισμα 180°', 2, 3]],
      edges: [[0, 3], [1, 3], [2, 3], [3, 4], [3, 5], [5, 6]], extra: ['ΑΔ = ΔΓ', 'Β̂ = 90°'] },
    { n: 'Οι διαγώνιοι παραλληλογράμμου διχοτομούνται', fig: 'par', setup: 'ΑΒΓΔ παραλληλόγραμμο, Ο η τομή των διαγωνίων.', goal: 'ΟΑ = ΟΓ και ΟΒ = ΟΔ',
      nodes: [['ΑΒ // ΓΔ', 'Υπόθεση (παραλληλόγραμμο)', 0, 0], ['ΑΒ = ΓΔ', 'Απέναντι πλευρές παραλληλογράμμου', 2, 0], ['ΟÂΒ = ΟΓ̂Δ', 'Εντός εναλλάξ', 0, 1], ['ΟΒ̂Α = ΟΔ̂Γ', 'Εντός εναλλάξ', 1, 1], ['τρίγ. ΑΟΒ = τρίγ. ΓΟΔ', 'Κριτήριο ΓΠΓ', 1, 2], ['ΟΑ = ΟΓ και ΟΒ = ΟΔ', 'Αντίστοιχες πλευρές ίσων τριγώνων', 1, 3]],
      edges: [[0, 2], [0, 3], [2, 4], [3, 4], [1, 4], [4, 5]], extra: ['ΟΑ = ΟΒ', 'ΑΓ = ΒΔ'] },
    { n: 'Οι μεσοκάθετοι συντρέχουν', fig: 'circ', setup: 'Ο είναι η τομή των μεσοκαθέτων των ΑΒ και ΒΓ.', goal: 'Το Ο είναι και στη μεσοκάθετο του ΑΓ',
      nodes: [['Ο στη μεσοκάθετο του ΑΒ', 'Κατασκευή', 0, 0], ['Ο στη μεσοκάθετο του ΒΓ', 'Κατασκευή', 2, 0], ['ΟΑ = ΟΒ', 'Ιδιότητα μεσοκαθέτου (4.6)', 0, 1], ['ΟΒ = ΟΓ', 'Ιδιότητα μεσοκαθέτου (4.6)', 2, 1], ['ΟΑ = ΟΓ', 'Ίσα με το ίδιο είναι ίσα', 1, 2], ['Ο στη μεσοκάθετο του ΑΓ', 'Τόπος: ΡΑ = ΡΓ ⇒ μεσοκάθετος', 1, 3]],
      edges: [[0, 2], [1, 3], [2, 4], [3, 4], [4, 5]], extra: ['ΟΑ = ΑΒ', 'ΟΒ ⟂ ΑΓ'] },
    { n: 'Η γωνία σε ημικύκλιο είναι ορθή', fig: 'semi', setup: 'ΑΒ διάμετρος κύκλου με κέντρο Ο, Γ σημείο του κύκλου.', goal: 'ΑΓ̂Β = 90°',
      nodes: [['ΟΑ = ΟΓ = ΟΒ', 'Ακτίνες του κύκλου', 1, 0], ['Â = ΟΓ̂Α', 'Γωνίες βάσης ισοσκελούς ΟΑΓ', 0, 1], ['Β̂ = ΟΓ̂Β', 'Γωνίες βάσης ισοσκελούς ΟΒΓ', 2, 1], ['Â + Β̂ = ΑΓ̂Β', 'Πρόσθεση (ΑΓ̂Β = ΟΓ̂Α + ΟΓ̂Β)', 1, 2], ['Â + Β̂ + ΑΓ̂Β = 180°', 'Άθροισμα γωνιών τριγώνου', 0, 2.6], ['2·ΑΓ̂Β = 180°, ΑΓ̂Β = 90°', 'Αντικατάσταση', 1, 3.4]],
      edges: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 5], [4, 5]], extra: ['Â = Β̂', 'ΟΓ ⟂ ΑΒ'] }
  ];
  function wrap2(s, n) { if (s.length <= n) return [s]; var i = s.lastIndexOf(' ', n); if (i < 8) i = n; return [s.slice(0, i), s.slice(i + 1)]; }
  function FlowApp(root) {
    var b0 = K.bar(root), sel = K.el('select', null, null, K.el('label', null, 'Απόδειξη: ', b0));
    FLOWS.forEach(function (f, i) { K.el('option', null, (i + 1) + '. ' + f.n, sel).value = String(i); });
    var selM = K.el('select', null, null, K.el('label', null, ' Συμπλήρωσε: ', b0)); [['s', 'τους ισχυρισμούς'], ['r', 'τις αιτιολογήσεις']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var top = K.el('div', 'k4-flowtop', null, root), fsvg = K.mk('svg', { viewBox: '0 0 260 210', 'class': 'kt-board k4-fsmall', role: 'img', 'aria-label': 'Σχήμα της απόδειξης' }); top.appendChild(fsvg);
    var txt = K.el('div', 'k4-ftxt', null, top);
    var svg = K.board(root, 640, 420, 'Διάγραμμα ροής απόδειξης με κενά πλαίσια');
    var bank = K.el('div', 'k4-bank', null, root), b1 = K.bar(root), inf = K.info(root);
    K.btn(b1, 'Έλεγχος ✓', null, check); K.btn(b1, '💡 Βοήθεια', null, hint); K.btn(b1, '⟲ Από την αρχή', null, load);
    var F, slots, pick = null;
    function load() {
      F = FLOWS[+sel.value]; slots = F.nodes.map(function () { return null; }); pick = null;
      smallFig(fsvg, F.fig); txt.innerHTML = '<div class="k4-csetup"><b>Δεδομένα:</b> ' + F.setup + '</div><div class="k4-cgoal">Ζητούμενο: ' + F.goal + '</div><div>Πάτα μια κάρτα και μετά ένα κενό πλαίσιο. Τα βέλη δείχνουν από ποια προηγούμενα βήματα προκύπτει κάθε βήμα.</div>';
      var key = selM.value === 's' ? 0 : 1, cards = F.nodes.map(function (n) { return n[key]; }); if (key === 0) cards = cards.concat(F.extra);
      cards.sort(function () { return Math.random() - 0.5; });
      K.clear(bank); cards.forEach(function (c) { var b = K.btn(bank, c, null, function () { if (b.classList.contains('used')) return; Array.prototype.forEach.call(bank.children, function (x) { x.classList.remove('on'); }); b.classList.add('on'); pick = b; }, 'tool-btn k4-card'); });
      draw(); K.say(inf, 'Συμπλήρωσε το διάγραμμα ροής. ' + (key === 0 ? 'Προσοχή: δύο κάρτες είναι «παγίδες» που δεν ανήκουν στην απόδειξη.' : ''));
    }
    function pos(n) { return [20 + n[2] * 210, 14 + n[3] * 100]; }
    function draw(marks) {
      var H = 0; F.nodes.forEach(function (n) { H = Math.max(H, pos(n)[1] + 80); }); svg.setAttribute('viewBox', '0 0 640 ' + H);
      K.clear(svg); K.mk('rect', { x: 0, y: 0, width: 640, height: H, fill: '#fff' }, svg);
      var defs = K.mk('defs', null, svg), mk = K.mk('marker', { id: 'k4arr', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto' }, defs); K.mk('path', { d: 'M0 0 L10 5 L0 10 z', fill: '#8a6524' }, mk);
      F.edges.forEach(function (e) { var a = pos(F.nodes[e[0]]), b = pos(F.nodes[e[1]]); K.mk('line', { x1: a[0] + 95, y1: a[1] + 62, x2: b[0] + 95, y2: b[1] - 2, stroke: '#8a6524', 'stroke-width': 1.8, 'marker-end': 'url(#k4arr)' }, svg); });
      var key = selM.value === 's' ? 0 : 1;
      F.nodes.forEach(function (n, i) {
        var p = pos(n), g = K.mk('g', { style: 'cursor:pointer' }, svg), st = marks ? marks[i] : null;
        K.mk('rect', { x: p[0], y: p[1], width: 190, height: 62, rx: 10, fill: st === true ? '#eaf5ee' : st === false ? '#fbecee' : '#fbf8f2', stroke: st === true ? '#2f7a4a' : st === false ? '#d1495b' : '#c9b48a', 'stroke-width': 1.8 }, g);
        var sTxt = key === 0 ? (slots[i] || '…') : n[0], rTxt = key === 1 ? (slots[i] || '…') : n[1];
        wrap2(sTxt, 26).forEach(function (l, j) { K.txt(g, p[0] + 95, p[1] + 20 + j * 15, l, { 'text-anchor': 'middle', 'font-size': 13.5, 'font-weight': 700, fill: key === 0 && !slots[i] ? '#b0a68f' : '#23262b' }); });
        wrap2(rTxt, 30).forEach(function (l, j) { K.txt(g, p[0] + 95, p[1] + 45 + j * 13, l, { 'text-anchor': 'middle', 'font-size': 11.5, 'font-style': 'italic', fill: key === 1 && !slots[i] ? '#b0a68f' : '#1f5f8b' }); });
        g.addEventListener('click', function () { place(i); });
      });
    }
    function place(i) {
      if (slots[i]) { var old = slots[i]; slots[i] = null; Array.prototype.some.call(bank.children, function (b) { if (b.textContent === old && b.classList.contains('used')) { b.classList.remove('used'); return true; } }); draw(); return; }
      if (!pick) { K.say(inf, 'Διάλεξε πρώτα μια κάρτα από κάτω.'); return; }
      slots[i] = pick.textContent; pick.classList.add('used'); pick.classList.remove('on'); pick = null; draw();
    }
    function check() {
      var key = selM.value === 's' ? 0 : 1, ok = 0, marks = F.nodes.map(function (n, i) { var r = slots[i] === n[key]; if (r) ok++; return slots[i] ? r : null; });
      draw(marks);
      K.say(inf, ok === F.nodes.length ? '✓ Τέλειο διάγραμμα! Κάθε βήμα προκύπτει από τα βήματα που δείχνουν τα βέλη, με την αιτιολόγηση που γράφει. Ακολούθησε τα βέλη από πάνω προς τα κάτω: αυτή είναι η απόδειξη.' : ok + ' από ' + F.nodes.length + ' σωστά. Πάτα ένα κόκκινο πλαίσιο για να αδειάσει.', ok === F.nodes.length ? 'ok' : 'warn');
    }
    function hint() {
      var key = selM.value === 's' ? 0 : 1;
      for (var i = 0; i < F.nodes.length; i++) if (slots[i] !== F.nodes[i][key]) {
        if (slots[i]) place(i);
        var b = Array.prototype.filter.call(bank.children, function (x) { return x.textContent === F.nodes[i][key] && !x.classList.contains('used'); })[0];
        if (b) { pick = b; place(i); } K.say(inf, '💡 Συμπλήρωσα ένα πλαίσιο για σένα.'); return;
      }
    }
    sel.addEventListener('change', load); selM.addEventListener('change', load); load();
  }

  /* ---- 19. Από το διάγραμμα στο κείμενο ---- */
  function OrderApp(root) {
    var b0 = K.bar(root), sel = K.el('select', null, null, K.el('label', null, 'Απόδειξη: ', b0));
    FLOWS.forEach(function (f, i) { K.el('option', null, (i + 1) + '. ' + f.n, sel).value = String(i); });
    var head = K.el('div', 'k4-ftxt', null, root), list = K.el('ol', 'k4-olist', null, root), b1 = K.bar(root), out = K.el('div', 'k4-ptext', '', root), inf = K.info(root);
    K.btn(b1, 'Έλεγχος σειράς ✓', null, check); K.btn(b1, '🔀 Ανακάτεμα', null, load);
    var F, ord;
    function load() {
      F = FLOWS[+sel.value]; ord = F.nodes.map(function (n, i) { return i; }).sort(function () { return Math.random() - 0.5; }); out.innerHTML = '';
      head.innerHTML = '<div class="k4-csetup"><b>Δεδομένα:</b> ' + F.setup + '</div><div class="k4-cgoal">Ζητούμενο: ' + F.goal + '</div><div>Βάλε τις προτάσεις σε σειρά, με τα ▲▼, ώστε κάθε πρόταση να έρχεται <em>μετά</em> από όσες χρειάζεται. Υπάρχουν συχνά περισσότερες από μία σωστές σειρές!</div>';
      render(); K.say(inf, 'Η σειρά είναι σωστή όταν κανένα βήμα δεν χρησιμοποιεί κάτι που δεν έχει ακόμη δειχθεί.');
    }
    function render(bad) {
      K.clear(list);
      ord.forEach(function (ni, k) {
        var n = F.nodes[ni], li = K.el('li', bad && bad.indexOf(ni) >= 0 ? 'bad' : null, null, list);
        var up = K.btn(li, '▲', 'Πάνω', function () { if (k > 0) { var t = ord[k - 1]; ord[k - 1] = ord[k]; ord[k] = t; render(); } }, 'tool-btn k4-mv'); up.disabled = k === 0;
        var dn = K.btn(li, '▼', 'Κάτω', function () { if (k < ord.length - 1) { var t = ord[k + 1]; ord[k + 1] = ord[k]; ord[k] = t; render(); } }, 'tool-btn k4-mv'); dn.disabled = k === ord.length - 1;
        K.el('span', 'k4-ost', n[0], li); K.el('span', 'k4-ore', ' (' + n[1] + ')', li);
      });
    }
    function check() {
      var where = {}; ord.forEach(function (ni, k) { where[ni] = k; });
      var badE = F.edges.filter(function (e) { return where[e[0]] > where[e[1]]; });
      if (badE.length) { var e = badE[0]; render(badE.map(function (x) { return x[1]; })); K.say(inf, 'Το «' + F.nodes[e[1]][0] + '» χρησιμοποιεί το «' + F.nodes[e[0]][0] + '», που όμως έρχεται αργότερα. Κάθε βήμα πρέπει να στηρίζεται σε ό,τι έχει ήδη δειχθεί.', 'warn'); out.innerHTML = ''; return; }
      render();
      var con = ['', 'Επίσης, ', 'Ακόμη, ', 'Επομένως ', 'Άρα '];
      out.innerHTML = '<b>Η απόδειξη ως κείμενο:</b> ' + ord.map(function (ni, k) { var n = F.nodes[ni], pre = F.edges.some(function (e) { return e[1] === ni; }); return (k === 0 ? '' : pre ? (k === ord.length - 1 ? 'Άρα ' : 'Επομένως ') : 'Επίσης, ') + n[0] + ' (' + (n[1].charAt(0).toLowerCase() + n[1].slice(1)).replace(' (', ', ').replace(')', '') + ').'; }).join(' ');
      K.say(inf, '✓ Σωστή σειρά! Δες από κάτω την ίδια απόδειξη γραμμένη ως κείμενο: τα «επομένως» και «άρα» είναι τα βέλη του διαγράμματος.', 'ok');
    }
    sel.addEventListener('change', load); load();
  }

  /* ---- 20. Βρες το λάθος ---- */
  var ERRP = [
    { t: 'Διαγώνιοι που διχοτομούνται;', ai: 1, claim: 'Αν ένα τετράπλευρο έχει κάθετες διαγωνίους, τότε οι διαγώνιοί του διχοτομούνται.', steps: ['Στον ρόμβο, οι διαγώνιοι είναι κάθετες και διχοτομούνται.', 'Το τετράπλευρό μας έχει κάθετες διαγωνίους.', 'Επομένως το τετράπλευρό μας είναι ρόμβος.', 'Άρα οι διαγώνιοί του διχοτομούνται.'], bad: 2, why: 'Το βήμα 3 χρησιμοποιεί την ΑΝΤΙΣΤΡΟΦΗ της πρότασης του βήματος 1 («αν κάθετες διαγώνιοι, τότε ρόμβος»), που είναι ψευδής: το δελτοειδές είναι αντιπαράδειγμα (4.2). Και ο ισχυρισμός είναι ψευδής!' },
    { t: 'Ίσα τρίγωνα με… ΠΓΠ;', claim: 'Τα τρίγωνα ΑΒΓ και ΔΕΖ με ΑΒ = ΔΕ, ΑΓ = ΔΖ και Β̂ = Ê είναι ίσα.', steps: ['ΑΒ = ΔΕ (υπόθεση).', 'ΑΓ = ΔΖ (υπόθεση).', 'Β̂ = Ê (υπόθεση).', 'Άρα τα τρίγωνα είναι ίσα, με το κριτήριο ΠΓΠ.'], bad: 3, why: 'Η Β̂ ΔΕΝ είναι η περιεχόμενη γωνία των ΑΒ και ΑΓ (περιεχόμενη είναι η Â). «Πλευρά-πλευρά-μη περιεχόμενη γωνία» δεν είναι κριτήριο: μπορεί να υπάρχουν δύο διαφορετικά τρίγωνα (4.4).' },
    { t: 'Κυκλικός συλλογισμός', ai: 1, claim: 'Στο ισοσκελές τρίγωνο ΑΒΓ (ΑΒ = ΑΓ) είναι Β̂ = Γ̂.', steps: ['Φέρνουμε το ύψος ΑΔ.', 'Αφού το τρίγωνο είναι ισοσκελές με Β̂ = Γ̂, το ύψος είναι και διχοτόμος, άρα ΒÂΔ = ΓÂΔ.', 'Τα τρίγωνα ΑΒΔ και ΑΓΔ είναι ίσα (ΓΠΓ: ΑΔ κοινή, ΒÂΔ = ΓÂΔ, ορθές γωνίες στο Δ).', 'Άρα Β̂ = Γ̂.'], bad: 1, why: 'Το βήμα 2 χρησιμοποιεί το «Β̂ = Γ̂», δηλαδή ΑΥΤΟ ΠΟΥ ΘΕΛΟΥΜΕ ΝΑ ΔΕΙΞΟΥΜΕ! Αυτό είναι κυκλικός συλλογισμός. Η σωστή απόδειξη χρησιμοποιεί το μέσο Δ και το κριτήριο ΠΠΠ.' },
    { t: '«Φαίνεται από το σχήμα»', claim: 'Η διάμεσος ΑΜ κάθε τριγώνου ΑΒΓ είναι κάθετη στη ΒΓ.', steps: ['Σχεδιάζουμε ένα τρίγωνο ΑΒΓ και το μέσο Μ της ΒΓ.', 'Φέρνουμε τη διάμεσο ΑΜ.', 'Από το σχήμα φαίνεται ότι η ΑΜ είναι κάθετη στη ΒΓ.', 'Άρα η διάμεσος είναι πάντα κάθετη στην πλευρά.'], bad: 2, why: 'Το «φαίνεται» δεν είναι αιτιολόγηση: το σχήμα ίσως έτυχε να είναι ισοσκελές. Και ο ισχυρισμός είναι ψευδής σε σκαληνό τρίγωνο. Η διάμεσος είναι κάθετη μόνο όταν ΑΒ = ΑΓ.' },
    { t: 'Τρία παραδείγματα', claim: 'Οι τρεις διάμεσοι κάθε τριγώνου περνούν από το ίδιο σημείο.', steps: ['Στο GeoGebra σχεδίασα ένα οξυγώνιο τρίγωνο: οι διάμεσοι συντρέχουν.', 'Το ίδιο σε ένα ορθογώνιο και σε ένα αμβλυγώνιο τρίγωνο.', 'Άρα οι διάμεσοι συντρέχουν σε κάθε τρίγωνο.'], bad: 2, why: 'Τρία (ή χίλια) παραδείγματα δεν αποδεικνύουν ένα «για κάθε» (4.2). Η εικασία είναι σωστή και πολύ πιθανή, αλλά χρειάζεται απόδειξη (κεφάλαιο 5).' },
    { t: 'Η «ξεχασμένη» παράλληλη', claim: 'Οι γωνίες κάθε τριγώνου έχουν άθροισμα 180°.', steps: ['Από την κορυφή Α φέρνουμε μια ευθεία ε.', 'Οι γωνίες ω (της ε με την ΑΒ) και Β̂ είναι εντός εναλλάξ, άρα ίσες· όμοια φ = Γ̂.', 'Οι ω, Â, φ σχηματίζουν ευθεία γωνία: ω + Â + φ = 180°.', 'Άρα Â + Β̂ + Γ̂ = 180°.'], bad: 1, why: 'Οι εντός εναλλάξ γωνίες είναι ίσες ΜΟΝΟ όταν οι ευθείες είναι παράλληλες. Στο βήμα 1 έπρεπε να γράψουμε «φέρνουμε ε // ΒΓ». Χωρίς αυτό, το βήμα 2 δεν στηρίζεται πουθενά.' }
  ];
  function ErrApp(root) {
    var b0 = K.bar(root), sel = K.el('select', null, null, K.el('label', null, 'Απόδειξη: ', b0));
    ERRP.forEach(function (e, i) { K.el('option', null, (i + 1) + '. ' + e.t, sel).value = String(i); });
    var card = K.el('div', 'k4-aicard', null, root), steps = K.el('div', 'k4-errsteps', null, root), b1 = K.bar(root), inf = K.info(root), sc = [0, 0], done;
    K.btn(b1, 'Επόμενη →', null, function () { sel.value = String((+sel.value + 1) % ERRP.length); load(); });
    function load() {
      var E = ERRP[+sel.value]; done = false;
      card.innerHTML = (E.ai ? '<div class="k4-aitag">Γραμμένο για την άσκηση, στο ύφος ενός chatbot</div>' : '') + '<div class="k4-aitext"><b>Ισχυρισμός:</b> ' + E.claim + '</div>';
      K.clear(steps);
      E.steps.forEach(function (s, i) { var b = K.btn(steps, (i + 1) + '. ' + s, null, function () {
        if (done) return; done = true; sc[1]++; var ok = i === E.bad; if (ok) sc[0]++;
        b.classList.add(ok ? 'on' : 'bad'); if (!ok) steps.children[E.bad].classList.add('on');
        K.say(inf, (ok ? 'Σωστά! ' : 'Όχι, το λάθος είναι στο βήμα ' + (E.bad + 1) + '. ') + E.why + ' Σκορ: ' + sc[0] + ' / ' + sc[1] + '.', ok ? 'ok' : 'warn');
      }, 'tool-btn k4-nb k4-errb'); });
      K.say(inf, 'Κάθε «απόδειξη» έχει ένα λογικό λάθος. Πάτα το βήμα που δεν στηρίζεται σωστά.');
    }
    sel.addEventListener('change', load); load();
  }

  /* =====================================================================
     ΚΕΦΑΛΑΙΟ 5 — 5.1 Η ΔΟΜΗ ΜΙΑΣ ΘΕΩΡΙΑΣ
     ===================================================================== */
  var TH = [
    ['Π1', 'P', 'Σημείο', 'Πρωταρχική έννοια: δεν ορίζεται.', []],
    ['Π2', 'P', 'Ευθεία', 'Πρωταρχική έννοια: δεν ορίζεται.', []],
    ['Π3', 'P', 'Ισότητα σχημάτων', 'Πρωταρχική σχέση: δεν ορίζεται, τη «χαρακτηρίζουν» τα αξιώματα.', []],
    ['Ο1', 'D', 'Τμήμα, γωνία, τρίγωνο', 'Ορίζονται από σημεία και ευθείες.', ['Π1', 'Π2']],
    ['Ο2', 'D', 'Ισοσκελές τρίγωνο', 'Τρίγωνο με δύο ίσες πλευρές.', ['Ο1', 'Π3']],
    ['Ο3', 'D', 'Παράλληλες ευθείες', 'Ευθείες του ίδιου επιπέδου που δεν τέμνονται.', ['Π2']],
    ['Α1', 'A', 'Από δύο σημεία περνά μία μόνο ευθεία', 'Αξίωμα σύνδεσης.', ['Π1', 'Π2']],
    ['Α2', 'A', 'Μεταφορά τμημάτων και γωνιών', 'Κάθε τμήμα και κάθε γωνία μπορούν να «μεταφερθούν» σε άλλη θέση (αξιώματα ισότητας).', ['Ο1', 'Π3']],
    ['Α3', 'A', 'Κριτήριο ΠΓΠ', 'Στο σύστημα του Hilbert, το ΠΓΠ είναι αξίωμα (ο Ευκλείδης το «απέδειξε» με επίθεση, Ι.4).', ['Ο1', 'Π3']],
    ['Α4', 'A', 'Αίτημα παραλλήλων', 'Από σημείο εκτός ευθείας περνά μία μόνο παράλληλη (Playfair).', ['Ο3']],
    ['Θ1', 'T', 'Γωνίες βάσης ισοσκελούς ίσες', 'Απόδειξη με ΠΓΠ, συγκρίνοντας το τρίγωνο ΑΒΓ με το ΑΓΒ.', ['Ο2', 'Α3']],
    ['Θ2', 'T', 'Κριτήριο ΓΠΓ', 'Αποδεικνύεται από το ΠΓΠ και τη μεταφορά τμημάτων.', ['Α2', 'Α3']],
    ['Θ3', 'T', 'Κριτήριο ΠΠΠ', 'Αποδεικνύεται με το ΠΓΠ και το θεώρημα του ισοσκελούς.', ['Θ1', 'Α3', 'Α2']],
    ['Θ4', 'T', 'Κατακορυφήν γωνίες ίσες', 'Έχουν την ίδια παραπληρωματική γωνία.', ['Ο1']],
    ['Θ5', 'T', 'Εξωτερική γωνία > απέναντι εσωτερική', 'Ευκλείδης Ι.16· απόδειξη με ΠΓΠ και κατακορυφήν.', ['Θ4', 'Α3', 'Α2']],
    ['Θ6', 'T', 'Εντός εναλλάξ ίσες ⇒ παράλληλες', 'Με άτοπο: αν τέμνονταν, το τρίγωνο θα παραβίαζε το Θ5.', ['Θ5', 'Ο3']],
    ['Θ7', 'T', 'Παράλληλες ⇒ εντός εναλλάξ ίσες', 'Χρειάζεται το αίτημα παραλλήλων!', ['Θ6', 'Α4']],
    ['Θ8', 'T', 'Άθροισμα γωνιών τριγώνου 180°', 'Παράλληλη από την κορυφή και εντός εναλλάξ (4.5).', ['Θ7']],
    ['Π-1', 'C', 'Κάθε γωνία ισόπλευρου = 60°', 'Πόρισμα των Θ1 και Θ8.', ['Θ1', 'Θ8']],
    ['Π-2', 'C', 'Οξείες ορθογωνίου: άθροισμα 90°', 'Πόρισμα του Θ8.', ['Θ8']],
    ['Θ9', 'T', 'Πυθαγόρειο θεώρημα', 'Ευκλείδης Ι.47· στηρίζεται στα εμβαδά και στις παράλληλες.', ['Θ8', 'Θ7', 'Θ2']]
  ];
  var THT = { P: ['Πρωταρχική έννοια', '#8a8f98'], D: ['Ορισμός', '#2e86ab'], A: ['Αξίωμα', '#d1495b'], T: ['Θεώρημα', '#2f7a4a'], C: ['Πόρισμα', '#6a4c93'] };
  function TreeApp(root) {
    var VW = 680, VH = 520, byId = {}; TH.forEach(function (n, i) { byId[n[0]] = i; });
    var depth = TH.map(function () { return -1; });
    function dep(i) { if (depth[i] >= 0) return depth[i]; var n = TH[i]; depth[i] = n[1] === 'P' ? 0 : n[1] === 'D' ? 1 : n[1] === 'A' ? 2 : 1 + Math.max.apply(null, n[4].map(function (d) { return Math.max(dep(byId[d]), 2); })); return depth[i]; }
    TH.forEach(function (n, i) { dep(i); });
    var rows = {}; TH.forEach(function (n, i) { (rows[depth[i]] = rows[depth[i]] || []).push(i); });
    var pos = []; Object.keys(rows).forEach(function (r) { var L = rows[r]; L.forEach(function (i, k) { pos[i] = [VW * (k + 1) / (L.length + 1), 30 + (+r) * 58]; }); });
    var b0 = K.bar(root), lA = K.el('label', null, null, b0), cA = K.el('input', null, null, lA); cA.type = 'checkbox'; K.el('span', null, ' ✂️ Αφαίρεσε το αίτημα των παραλλήλων (Α4)', lA);
    var leg = K.el('div', 'k5-legend', null, root); Object.keys(THT).forEach(function (k) { var s = K.el('span', null, THT[k][0], leg); s.style.borderColor = THT[k][1]; s.style.color = THT[k][1]; });
    var svg = K.board(root, VW, VH, 'Δέντρο εξαρτήσεων μιας μικρής θεωρίας: πρωταρχικές έννοιες, ορισμοί, αξιώματα, θεωρήματα, πορίσματα');
    var panel = K.el('div', 'k4-why', null, root), inf = K.info(root), sel = null;
    function anc(i, set) { TH[i][4].forEach(function (d) { var j = byId[d]; if (!set[j]) { set[j] = 1; anc(j, set); } }); return set; }
    function desc(i, set) { TH.forEach(function (n, j) { if (n[4].indexOf(TH[i][0]) >= 0 && !set[j]) { set[j] = 1; desc(j, set); } }); return set; }
    function draw() {
      var A = sel != null ? anc(sel, {}) : {}, D = sel != null ? desc(sel, {}) : {}, cut = cA.checked ? desc(byId['Α4'], {}) : {};
      if (cA.checked) cut[byId['Α4']] = 1;
      K.clear(svg); K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg);
      TH.forEach(function (n, i) { n[4].forEach(function (d) { var j = byId[d], hl = sel != null && ((A[j] && (A[i] || i === sel)) || (D[i] && (D[j] || j === sel))); K.mk('line', { x1: pos[j][0], y1: pos[j][1] + 14, x2: pos[i][0], y2: pos[i][1] - 14, stroke: cut[i] && cut[j] ? '#e8b4bb' : hl ? '#e07a00' : '#d6d0c4', 'stroke-width': hl ? 2.4 : 1.3 }, svg); }); });
      TH.forEach(function (n, i) {
        var p = pos[i], c = THT[n[1]][1], isCut = cut[i], st = i === sel ? 'sel' : A[i] ? 'anc' : D[i] ? 'des' : '';
        var g = K.mk('g', { style: 'cursor:pointer' }, svg);
        K.mk('rect', { x: p[0] - 26, y: p[1] - 14, width: 52, height: 28, rx: 8, fill: isCut ? '#fbecee' : st === 'sel' ? c : st ? '#fff3e0' : '#fff', stroke: isCut ? '#d1495b' : st ? '#e07a00' : c, 'stroke-width': st ? 2.6 : 1.8, 'stroke-dasharray': isCut ? '4 3' : null }, g);
        K.txt(g, p[0], p[1] + 5, n[0], { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: st === 'sel' ? '#fff' : isCut ? '#b3261e' : c });
        g.addEventListener('click', function () { sel = sel === i ? null : i; draw(); info(); });
      });
      ['πρωταρχικές', 'ορισμοί', 'αξιώματα'].forEach(function (s, r) { K.txt(svg, 6, 34 + r * 58, s, { 'font-size': 10.5, fill: '#8a8f98' }); });
    }
    function info() {
      if (sel == null) { panel.innerHTML = '<div class="k4-wdo">Πάτα ένα κουτί για να δεις τι λέει, <b>σε τι στηρίζεται</b> (πορτοκαλί από πάνω) και <b>τι στηρίζεται σε αυτό</b> (πορτοκαλί από κάτω).</div>'; return; }
      var n = TH[sel], A = Object.keys(anc(sel, {})).map(function (j) { return TH[j]; }), ax = A.filter(function (m) { return m[1] === 'A'; }).map(function (m) { return m[0]; }), D = Object.keys(desc(sel, {})).length;
      panel.innerHTML = '<div class="k4-wstep">' + n[0] + ' · ' + THT[n[1]][0] + '</div><div class="k4-wdo"><b>' + n[2] + '</b>. ' + n[3] + '</div><div class="k4-wwhy">' + (n[1] === 'P' ? 'Δεν στηρίζεται σε τίποτα. ' : 'Στηρίζεται σε ' + A.length + ' στοιχεία' + (ax.length ? ', από τα αξιώματα: ' + ax.join(', ') : ', σε κανένα αξίωμα') + '. ') + 'Πάνω του στηρίζονται ' + D + ' άλλα στοιχεία.</div>';
    }
    cA.addEventListener('change', function () { draw(); var c = Object.keys(desc(byId['Α4'], {})).map(function (j) { return TH[j][0]; }); K.say(inf, cA.checked ? 'Χωρίς το αίτημα των παραλλήλων «πέφτουν» τα: ' + c.join(', ') + '. Ό,τι μένει (π.χ. ΠΠΠ, ΓΠΓ, εξωτερική γωνία, Θ6) ισχύει και στην υπερβολική, μη ευκλείδεια γεωμετρία. Αυτή είναι η «απόλυτη γεωμετρία» (κεφάλαιο 6).' : 'Πάτα ένα κουτί για να δεις τις εξαρτήσεις του.', cA.checked ? 'warn' : null); });
    draw(); info(); K.say(inf, 'Πάτα ένα κουτί για να δεις τις εξαρτήσεις του.');
  }
  var SORTQ = [
    ['Σημείο', 'P', 'Δεν ορίζεται: ό,τι θα λέγαμε («αυτό που δεν έχει μέρη») χρησιμοποιεί άλλες, εξίσου απροσδιόριστες λέξεις.'],
    ['Επίπεδο', 'P', 'Πρωταρχική έννοια, όπως το σημείο και η ευθεία.'],
    ['Ισοσκελές λέγεται το τρίγωνο που έχει δύο ίσες πλευρές.', 'D', 'Δίνει όνομα σε μια έννοια με τη βοήθεια γνωστών εννοιών.'],
    ['Διχοτόμος γωνίας λέγεται η ημιευθεία που τη χωρίζει σε δύο ίσες γωνίες.', 'D', 'Ορισμός.'],
    ['Από δύο διαφορετικά σημεία διέρχεται μία μόνο ευθεία.', 'A', 'Αξίωμα: το δεχόμαστε χωρίς απόδειξη.'],
    ['Από σημείο εκτός ευθείας διέρχεται μία μόνο παράλληλη προς αυτήν.', 'A', 'Το αίτημα των παραλλήλων (στη μορφή του Playfair).'],
    ['Αν δύο τρίγωνα έχουν δύο πλευρές και την περιεχόμενη γωνία ίσες, είναι ίσα.', 'A', 'Στο σύστημα του Hilbert είναι αξίωμα. Ο Ευκλείδης το «απέδειξε» (Ι.4) μετακινώντας το ένα τρίγωνο πάνω στο άλλο, κάτι που τα αξιώματά του δεν επέτρεπαν ρητά. Δεκτό και «θεώρημα»: η επιλογή εξαρτάται από το σύστημα!', 'T'],
    ['Οι γωνίες της βάσης ισοσκελούς τριγώνου είναι ίσες.', 'T', 'Θεώρημα: αποδεικνύεται (Ευκλείδης Ι.5).'],
    ['Το άθροισμα των γωνιών τριγώνου είναι 180°.', 'T', 'Θεώρημα (Ευκλείδης Ι.32).'],
    ['Κάθε γωνία ισόπλευρου τριγώνου είναι 60°.', 'C', 'Πόρισμα: προκύπτει αμέσως από το προηγούμενο θεώρημα.'],
    ['Οι οξείες γωνίες ορθογωνίου τριγώνου έχουν άθροισμα 90°.', 'C', 'Πόρισμα του αθροίσματος 180°.'],
    ['Ευθεία', 'P', 'Πρωταρχική έννοια.']
  ];
  function SortApp(root) {
    var list = K.el('div', 'k5-sortlist', null, root), b = K.bar(root), inf = K.info(root), ans = {};
    K.btn(b, 'Έλεγχος ✓', null, check); K.btn(b, '⟲', 'Από την αρχή', function () { ans = {}; render(); K.say(inf, 'Κατάταξε κάθε στοιχείο.'); });
    function render(marks) {
      K.clear(list);
      SORTQ.forEach(function (q, i) {
        var row = K.el('div', 'k5-srow' + (marks ? (marks[i] ? ' ok' : ' bad') : ''), null, list); K.el('div', 'k5-stxt', q[0], row); var bb = K.el('div', 'k5-sbtn', null, row);
        Object.keys(THT).forEach(function (k) { var x = K.btn(bb, THT[k][0], null, function () { ans[i] = k; render(); }, 'tool-btn k5-tb'); if (ans[i] === k) { x.classList.add('on'); x.style.borderColor = THT[k][1]; } });
        if (marks && !marks[i]) K.el('div', 'k5-sexp', q[2], row);
      });
    }
    function check() { var ok = 0, m = SORTQ.map(function (q, i) { var r = ans[i] === q[1] || (q[3] && ans[i] === q[3]); if (r) ok++; return r; }); render(m); K.say(inf, ok + ' / ' + SORTQ.length + ' σωστά.' + (ok === SORTQ.length ? ' Τέλεια! Πρόσεξε την ΠΓΠ: σε άλλα συστήματα είναι θεώρημα και σε άλλα αξίωμα.' : ' Δες τις εξηγήσεις στα κόκκινα.'), ok === SORTQ.length ? 'ok' : 'warn'); }
    render(); K.say(inf, 'Κατάταξε κάθε στοιχείο: πρωταρχική έννοια, ορισμός, αξίωμα, θεώρημα ή πόρισμα;');
  }

  /* =====================================================================
     5.2 ΜΕΘΟΔΟΙ ΑΠΟΔΕΙΞΗΣ
     ===================================================================== */
  var FORMS = [
    { n: 'τετράγωνο και ίσες διαγώνιοι', f: ['Αν ένα τετράπλευρο είναι τετράγωνο, τότε έχει ίσες διαγωνίους.', 'Αν ένα τετράπλευρο έχει ίσες διαγωνίους, τότε είναι τετράγωνο.', 'Αν ένα τετράπλευρο δεν είναι τετράγωνο, τότε δεν έχει ίσες διαγωνίους.', 'Αν ένα τετράπλευρο δεν έχει ίσες διαγωνίους, τότε δεν είναι τετράγωνο.'], pq: 1, qp: 0 },
    { n: 'ίσες γωνίες και ισοσκελές', f: ['Αν ένα τρίγωνο έχει δύο ίσες γωνίες, τότε είναι ισοσκελές.', 'Αν ένα τρίγωνο είναι ισοσκελές, τότε έχει δύο ίσες γωνίες.', 'Αν ένα τρίγωνο δεν έχει δύο ίσες γωνίες, τότε δεν είναι ισοσκελές.', 'Αν ένα τρίγωνο δεν είναι ισοσκελές, τότε δεν έχει δύο ίσες γωνίες.'], pq: 1, qp: 1 },
    { n: 'κάθετες στην ίδια ευθεία', f: ['Αν δύο ευθείες (του επιπέδου) είναι κάθετες στην ίδια ευθεία, τότε είναι παράλληλες.', 'Αν δύο ευθείες είναι παράλληλες, τότε είναι κάθετες στην ίδια ευθεία.', 'Αν δύο ευθείες δεν είναι κάθετες στην ίδια ευθεία, τότε δεν είναι παράλληλες.', 'Αν δύο ευθείες δεν είναι παράλληλες, τότε δεν είναι κάθετες στην ίδια ευθεία.'], pq: 1, qp: 1 },
    { n: 'κάθετες διαγώνιοι και ρόμβος', f: ['Αν ένα τετράπλευρο έχει κάθετες διαγωνίους, τότε είναι ρόμβος.', 'Αν ένα τετράπλευρο είναι ρόμβος, τότε έχει κάθετες διαγωνίους.', 'Αν ένα τετράπλευρο δεν έχει κάθετες διαγωνίους, τότε δεν είναι ρόμβος.', 'Αν ένα τετράπλευρο δεν είναι ρόμβος, τότε δεν έχει κάθετες διαγωνίους.'], pq: 0, qp: 1 },
    { n: 'πλευρές 3, 4, 5', f: ['Αν ένα τρίγωνο έχει πλευρές 3, 4, 5, τότε είναι ορθογώνιο.', 'Αν ένα τρίγωνο είναι ορθογώνιο, τότε έχει πλευρές 3, 4, 5.', 'Αν ένα τρίγωνο δεν έχει πλευρές 3, 4, 5, τότε δεν είναι ορθογώνιο.', 'Αν ένα τρίγωνο δεν είναι ορθογώνιο, τότε δεν έχει πλευρές 3, 4, 5.'], pq: 1, qp: 0 },
    { n: 'μεσοκάθετος', f: ['Αν ένα σημείο ισαπέχει από τα Α και Β, τότε είναι στη μεσοκάθετο του ΑΒ.', 'Αν ένα σημείο είναι στη μεσοκάθετο του ΑΒ, τότε ισαπέχει από τα Α και Β.', 'Αν ένα σημείο δεν ισαπέχει από τα Α και Β, τότε δεν είναι στη μεσοκάθετο του ΑΒ.', 'Αν ένα σημείο δεν είναι στη μεσοκάθετο του ΑΒ, τότε δεν ισαπέχει από τα Α και Β.'], pq: 1, qp: 1 }
  ];
  function FormsApp(root) {
    var b0 = K.bar(root), sel = K.el('select', null, null, K.el('label', null, 'Πρόταση: ', b0));
    FORMS.forEach(function (f, i) { K.el('option', null, (i + 1) + '. ' + f.n, sel).value = String(i); });
    var box = K.el('div', 'k5-forms', null, root), b1 = K.bar(root), inf = K.info(root), ans;
    K.btn(b1, 'Έλεγχος ✓', null, check);
    var NAMES = ['Πρόταση (Ρ ⇒ Q)', 'Αντίστροφη (Q ⇒ Ρ)', 'Αντίθετη (όχι Ρ ⇒ όχι Q)', 'Αντιθετοαντίστροφη (όχι Q ⇒ όχι Ρ)'];
    function load() {
      var f = FORMS[+sel.value]; ans = [null, null, null, null]; K.clear(box);
      f.f.forEach(function (t, i) {
        var r = K.el('div', 'k4-crow', null, box); K.el('div', 'k4-clab k5-flab', NAMES[i], r); K.el('div', 'k4-ctx', t, r); var bb = K.el('div', 'k4-cbtn', null, r);
        var bT = K.btn(bb, 'Αληθής', null, function () { ans[i] = 1; bT.classList.add('on'); bF.classList.remove('on'); }), bF = K.btn(bb, 'Ψευδής', null, function () { ans[i] = 0; bF.classList.add('on'); bT.classList.remove('on'); });
      });
      K.say(inf, 'Κρίνε και τις τέσσερις μορφές. Ποιες έχουν πάντα την ίδια αλήθεια;');
    }
    function check() {
      var f = FORMS[+sel.value], tr = [f.pq, f.qp, f.qp, f.pq], ok = 0;
      Array.prototype.forEach.call(box.children, function (r, i) { var good = ans[i] === tr[i]; if (good) ok++; r.className = 'k4-crow ' + (ans[i] == null ? '' : good ? 'k5-ok' : 'k5-bad'); });
      K.say(inf, ok + ' / 4 σωστά. Πρόσεξε: η πρόταση και η αντιθετοαντίστροφη έχουν ΠΑΝΤΑ την ίδια αλήθεια (είναι ισοδύναμες). Το ίδιο ισχύει για την αντίστροφη και την αντίθετη. Γι\u2019 αυτό, αντί να αποδείξουμε το «Ρ ⇒ Q», μπορούμε να αποδείξουμε το «όχι Q ⇒ όχι Ρ».', ok === 4 ? 'ok' : 'warn');
    }
    sel.addEventListener('change', load); load();
  }

  /* ---- Απαγωγή σε άτοπο, βήμα-βήμα ---- */
  var ABS = [
    { n: 'Μία μόνο κάθετη από σημείο', claim: 'Από σημείο Ρ εκτός ευθείας ε διέρχεται μία μόνο κάθετη προς την ε.',
      fig: function (s) { var Pp = [300, 50], A = [250, 230], B = [380, 230]; K.mk('line', { x1: 40, y1: 230, x2: 560, y2: 230, stroke: '#23262b', 'stroke-width': 2.4 }, s); K.mk('polyline', { points: K.P([A, Pp, B]), fill: 'none', stroke: '#d1495b', 'stroke-width': 2.2, 'stroke-dasharray': '6 4' }, s); rightAt(s, A, [560, 230], Pp); rightAt(s, B, [40, 230], Pp); K.txt(s, 306, 46, 'Ρ', { 'font-size': 15, 'font-weight': 700 }); K.txt(s, 244, 252, 'Α', { 'font-size': 15, 'font-weight': 700 }); K.txt(s, 376, 252, 'Β', { 'font-size': 15, 'font-weight': 700 }); K.txt(s, 545, 222, 'ε', { 'font-size': 15, 'font-weight': 700 }); },
      q1: ['Υποθέτουμε ότι υπάρχουν ΔΥΟ κάθετες ΡΑ, ΡΒ από το Ρ προς την ε.', 'Υποθέτουμε ότι δεν υπάρχει καμία κάθετη.', 'Υποθέτουμε ότι η ΡΑ είναι κάθετη.'],
      steps: ['Τότε στο τρίγωνο ΡΑΒ οι γωνίες Α και Β είναι και οι δύο ορθές.', 'Άρα Α + Β = 180°, οπότε για τη γωνία Ρ μένει 0°.', 'Αυτό είναι αδύνατο: το άθροισμα των γωνιών τριγώνου είναι 180° και κάθε γωνία είναι θετική.'],
      q2: ['το άθροισμα γωνιών τριγώνου (180°)', 'τον ορισμό της κάθετης', 'το αίτημα «από δύο σημεία μία ευθεία»'], end: 'Η υπόθεση «δύο κάθετες» οδήγησε σε άτοπο, άρα υπάρχει μία μόνο. (Η ύπαρξη μιας κάθετης αποδεικνύεται χωριστά, με κατασκευή, 4.3.)' },
    { n: 'Εντός εναλλάξ ίσες ⇒ παράλληλες', claim: 'Αν δύο ευθείες ε₁, ε₂ τέμνονται από μια τρίτη και σχηματίζουν ίσες εντός εναλλάξ γωνίες, τότε είναι παράλληλες (Ευκλείδης Ι.27).',
      fig: function (s) { var A = [180, 110], B = [300, 230], S = [560, 160]; K.mk('line', { x1: 40, y1: 110, x2: 560, y2: 160, stroke: '#23262b', 'stroke-width': 2.2 }, s); K.mk('line', { x1: 40, y1: 230, x2: 560, y2: 160, stroke: '#23262b', 'stroke-width': 2.2 }, s); K.mk('line', { x1: 140, y1: 70, x2: 340, y2: 270, stroke: '#6a4c93', 'stroke-width': 2.2 }, s); K.mk('circle', { cx: S[0] - 6, cy: S[1], r: 6, fill: '#d1495b' }, s); K.txt(s, S[0] - 30, S[1] - 12, 'Σ;', { 'font-size': 15, 'font-weight': 700, fill: '#d1495b' }); K.txt(s, 170, 100, 'Α', { 'font-size': 15, 'font-weight': 700 }); K.txt(s, 300, 255, 'Β', { 'font-size': 15, 'font-weight': 700 }); K.txt(s, 46, 104, 'ε₁', { 'font-size': 14, 'font-weight': 700 }); K.txt(s, 46, 250, 'ε₂', { 'font-size': 14, 'font-weight': 700 }); },
      q1: ['Υποθέτουμε ότι οι ε₁, ε₂ τέμνονται σε ένα σημείο Σ.', 'Υποθέτουμε ότι οι εντός εναλλάξ γωνίες δεν είναι ίσες.', 'Υποθέτουμε ότι οι ευθείες είναι παράλληλες.'],
      steps: ['Τότε σχηματίζεται το τρίγωνο ΑΒΣ.', 'Η μία από τις εντός εναλλάξ γωνίες είναι εξωτερική γωνία του τριγώνου ΑΒΣ, και η άλλη είναι εσωτερική και απέναντί της.', 'Αφού είναι ίσες, η εξωτερική γωνία θα ήταν ίση με μια απέναντι εσωτερική.', 'Όμως η εξωτερική γωνία τριγώνου είναι πάντα ΜΕΓΑΛΥΤΕΡΗ από κάθε απέναντι εσωτερική.'],
      q2: ['το θεώρημα της εξωτερικής γωνίας (Ι.16)', 'το αίτημα των παραλλήλων', 'το Πυθαγόρειο θεώρημα'], end: 'Άτοπο, άρα οι ευθείες δεν τέμνονται: είναι παράλληλες. Σημείωσε ότι η απόδειξη ΔΕΝ χρησιμοποιεί το αίτημα των παραλλήλων!' },
    { n: 'Μεγαλύτερη γωνία ⇒ μεγαλύτερη πλευρά', claim: 'Αν σε τρίγωνο ΑΒΓ είναι Β̂ > Γ̂, τότε ΑΓ > ΑΒ (Ευκλείδης Ι.19).',
      fig: function (s) { var A = [220, 50], B = [110, 240], C = [500, 240]; K.mk('polygon', { points: K.P([A, B, C]), fill: 'rgba(242,204,143,.45)', stroke: '#23262b', 'stroke-width': 2.4 }, s); K.txt(s, 214, 40, 'Α', { 'font-size': 15, 'font-weight': 700 }); K.txt(s, 92, 258, 'Β', { 'font-size': 15, 'font-weight': 700 }); K.txt(s, 506, 258, 'Γ', { 'font-size': 15, 'font-weight': 700 }); arcAt(s, B, 0, mdeg(B, A), 30, '#2e86ab', 'rgba(46,134,171,.25)'); arcAt(s, C, mdeg(C, A), 180 - mdeg(C, A), 40, '#e07a00', 'rgba(224,122,0,.25)'); },
      q1: ['Υποθέτουμε ότι ΑΓ ≤ ΑΒ, δηλαδή ΑΓ = ΑΒ ή ΑΓ < ΑΒ.', 'Υποθέτουμε ότι Β̂ < Γ̂.', 'Υποθέτουμε ότι ΑΓ > ΑΒ.'],
      steps: ['Αν ΑΓ = ΑΒ, το τρίγωνο είναι ισοσκελές, άρα Β̂ = Γ̂.', 'Αν ΑΓ < ΑΒ, τότε (από το Ι.18: απέναντι από μεγαλύτερη πλευρά, μεγαλύτερη γωνία) Β̂ < Γ̂.', 'Και στις δύο περιπτώσεις, Β̂ ≤ Γ̂.'],
      q2: ['την υπόθεση Β̂ > Γ̂', 'το άθροισμα γωνιών 180°', 'την τριγωνική ανισότητα'], end: 'Άτοπο: η υπόθεση ήταν Β̂ > Γ̂. Μένει μόνο η τρίτη περίπτωση: ΑΓ > ΑΒ. Αυτή είναι απόδειξη «με αποκλεισμό περιπτώσεων».' },
    { n: 'Η διαγώνιος του τετραγώνου', claim: 'Η διαγώνιος και η πλευρά του τετραγώνου είναι ασύμμετρες: ο λόγος δ/α = √2 δεν είναι κλάσμα ακεραίων.',
      fig: function (s) { K.mk('rect', { x: 210, y: 60, width: 180, height: 180, fill: 'rgba(242,204,143,.45)', stroke: '#23262b', 'stroke-width': 2.4 }, s); K.mk('line', { x1: 210, y1: 240, x2: 390, y2: 60, stroke: '#d1495b', 'stroke-width': 2.4 }, s); K.txt(s, 300, 262, 'α', { 'font-size': 15, 'font-weight': 700 }); K.txt(s, 290, 140, 'δ', { 'font-size': 15, 'font-weight': 700, fill: '#d1495b' }); K.txt(s, 420, 150, 'δ² = 2α²', { 'font-size': 15, 'font-weight': 700, fill: '#1f5f8b' }); },
      q1: ['Υποθέτουμε ότι δ/α = μ/ν, με μ/ν ανάγωγο κλάσμα ακεραίων.', 'Υποθέτουμε ότι δ = α.', 'Υποθέτουμε ότι το δ/α είναι άρρητος.'],
      steps: ['Από το Πυθαγόρειο, δ² = 2α², άρα μ² = 2ν²: ο μ² είναι άρτιος, οπότε και ο μ είναι άρτιος, μ = 2κ.', 'Τότε 4κ² = 2ν², δηλαδή ν² = 2κ²: και ο ν είναι άρτιος.', 'Άρα οι μ και ν είναι και οι δύο άρτιοι, οπότε το κλάσμα μ/ν απλοποιείται με το 2.'],
      q2: ['το ότι το μ/ν ήταν ανάγωγο', 'το Πυθαγόρειο θεώρημα', 'το ότι το τετράγωνο έχει ίσες πλευρές'], end: 'Άτοπο, άρα το δ/α δεν είναι λόγος ακεραίων. Η ανακάλυψη αυτή (5ος αιώνας π.Χ.) συγκλόνισε τους Πυθαγόρειους (1.4).' }
  ];
  function AbsurdApp(root) {
    var VW = 600, VH = 280;
    var b0 = K.bar(root), sel = K.el('select', null, null, K.el('label', null, 'Απόδειξη: ', b0));
    ABS.forEach(function (a, i) { K.el('option', null, (i + 1) + '. ' + a.n, sel).value = String(i); });
    var claim = K.el('div', 'k4-cgoal', '', root), svg = K.board(root, VW, VH, 'Σχήμα της απόδειξης με άτοπο'), box = K.el('div', 'k5-absbox', null, root), inf = K.info(root);
    var A, k;
    function load() { A = ABS[+sel.value]; k = 0; claim.textContent = 'Θέλουμε να δείξουμε: ' + A.claim; K.clear(svg); K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#fff' }, svg); A.fig(svg); render(); K.say(inf, 'Η απαγωγή σε άτοπο ξεκινά υποθέτοντας το ΑΝΤΙΘΕΤΟ από αυτό που θέλουμε.'); }
    function render() {
      K.clear(box);
      var s1 = K.el('div', 'k5-astep', null, box); K.el('b', null, '1. Τι υποθέτουμε; ', s1);
      if (k === 0) { var ob = K.el('div', 'k4-nopt', null, s1); A.q1.map(function (t, i) { return i; }).sort(function () { return Math.random() - .5; }).forEach(function (i) { K.btn(ob, A.q1[i], null, function () { if (i === 0) { k = 1; render(); K.say(inf, 'Σωστά: υποθέτουμε την ΑΡΝΗΣΗ του συμπεράσματος.', 'ok'); } else K.say(inf, 'Όχι. Στην απαγωγή σε άτοπο υποθέτουμε την ΑΡΝΗΣΗ αυτού που θέλουμε να δείξουμε, και ψάχνουμε αντίφαση.', 'warn'); }, 'tool-btn k4-nb'); }); return; }
      K.el('span', 'k5-ok2', A.q1[0], s1);
      A.steps.forEach(function (t, i) { if (k > i) { var d = K.el('div', 'k5-astep', null, box); K.el('b', null, (i + 2) + '. ', d); K.el('span', null, t, d); } });
      if (k <= A.steps.length) { K.btn(box, 'Επόμενο βήμα ▶', null, function () { k++; render(); }); return; }
      var s2 = K.el('div', 'k5-astep', null, box); K.el('b', null, (A.steps.length + 2) + '. Με τι έρχεται σε αντίφαση; ', s2);
      if (k === A.steps.length + 1) { var ob2 = K.el('div', 'k4-nopt', null, s2); A.q2.map(function (t, i) { return i; }).sort(function () { return Math.random() - .5; }).forEach(function (i) { K.btn(ob2, A.q2[i], null, function () { if (i === 0) { k++; render(); K.say(inf, '✓ ' + A.end, 'ok'); } else K.say(inf, 'Όχι. Ψάξε ποια γνωστή αλήθεια (ή ποια υπόθεση) «χτυπά» το τελευταίο βήμα.', 'warn'); }, 'tool-btn k4-nb'); }); return; }
      K.el('span', 'k5-ok2', 'Αντίφαση με ' + A.q2[0] + '. ΑΤΟΠΟ!', s2);
    }
    sel.addEventListener('change', load); load();
  }

  /* ---- Ανάλυση και σύνθεση ---- */
  function AnalApp(root) {
    var VW = 600, VH = 400, U = 28;
    var b0 = K.bar(root), sel = K.el('select', null, null, K.el('label', null, 'Πρόβλημα: ', b0));
    [['tri', 'Τρίγωνο με δεδομένα α, ύψος υ, διάμεσο μ'], ['tan', 'Εφαπτόμενες από σημείο σε κύκλο']].forEach(function (o) { K.el('option', null, o[1], sel).value = o[0]; });
    var bar = K.bar(root), svg = K.board(root, VW, VH, 'Ανάλυση και σύνθεση ενός προβλήματος κατασκευής'), box = K.el('div', 'k4-why', null, root), inf = K.info(root);
    var bP = K.btn(b0, '◀', 'Προηγούμενο', function () { if (k > 0) { k--; draw(); } }), bN = K.btn(b0, 'Επόμενο ▶', null, function () { if (k < S().length - 1) { k++; draw(); } }), k = 0, ra, ru, rm;
    var TRI = [
      ['ΑΝΑΛΥΣΗ', 'Υποθέτουμε ότι το τρίγωνο ΑΒΓ έχει κατασκευαστεί, και το σχεδιάζουμε «περίπου». Φέρνουμε το ύψος ΑΔ = υ και τη διάμεσο ΑΜ = μ.'],
      ['ΑΝΑΛΥΣΗ', 'Παρατηρούμε: το τρίγωνο ΑΔΜ είναι ορθογώνιο στο Δ, με κάθετη πλευρά ΑΔ = υ και υποτείνουσα ΑΜ = μ. Αυτό το ξέρουμε να το κατασκευάσουμε!'],
      ['ΑΝΑΛΥΣΗ', 'Μετά, τα Β και Γ είναι πάνω στην ευθεία ΔΜ, εκατέρωθεν του Μ, σε απόσταση α/2. Η ανάλυση βρήκε τον «δρόμο».'],
      ['ΣΥΝΘΕΣΗ', 'Κατασκευή: φέρνουμε ευθεία ε και κάθετη σε σημείο Δ. Πάνω στην κάθετη παίρνουμε ΔΑ = υ.'],
      ['ΣΥΝΘΕΣΗ', 'Κύκλος (Α, μ) τέμνει την ε στο Μ. Κύκλος (Μ, α/2) τέμνει την ε στα Β και Γ.'],
      ['ΑΠΟΔΕΙΞΗ', 'Το ΑΒΓ έχει ΒΓ = α (δύο ακτίνες α/2), ύψος ΑΔ = υ (ΑΔ ⟂ ΒΓ), διάμεσο ΑΜ = μ (Μ μέσο της ΒΓ). ✓'],
      ['ΔΙΕΡΕΥΝΗΣΗ', 'Ο κύκλος (Α, μ) τέμνει την ε μόνο αν μ ≥ υ. Αν μ > υ: δύο σημεία Μ, που δίνουν συμμετρικά, ίσα τρίγωνα: μία λύση. Αν μ = υ: το τρίγωνο είναι ισοσκελές. Αν μ < υ: καμία λύση. Άλλαξε τους δρομείς!']
    ];
    var TAN = [
      ['ΑΝΑΛΥΣΗ', 'Υποθέτουμε ότι η ΡΤ εφάπτεται στον κύκλο (Ο, ρ) στο Τ.'],
      ['ΑΝΑΛΥΣΗ', 'Η εφαπτομένη είναι κάθετη στην ακτίνα: η γωνία ΟΤΡ είναι ορθή.'],
      ['ΑΝΑΛΥΣΗ', 'Άρα το Τ «βλέπει» το ΟΡ υπό ορθή γωνία: βρίσκεται στον κύκλο με διάμετρο ΟΡ (τόπος, 4.6)!'],
      ['ΣΥΝΘΕΣΗ', 'Κατασκευή: μέσο Κ του ΟΡ, κύκλος (Κ, ΚΟ). Τέμνει τον αρχικό κύκλο στα Τ₁, Τ₂. Φέρνουμε ΡΤ₁, ΡΤ₂.'],
      ['ΑΠΟΔΕΙΞΗ', 'Η ΟΤ₁Ρ είναι εγγεγραμμένη σε ημικύκλιο, άρα ορθή: η ΡΤ₁ είναι κάθετη στην ακτίνα ΟΤ₁, δηλαδή εφαπτομένη. Ομοίως για την ΡΤ₂. ✓'],
      ['ΔΙΕΡΕΥΝΗΣΗ', 'Αν το Ρ είναι έξω από τον κύκλο: δύο εφαπτόμενες. Πάνω στον κύκλο: μία. Μέσα: καμία. Σύρε τον δρομέα της απόστασης!']
    ];
    function S() { return sel.value === 'tri' ? TRI : TAN; }
    function setup() {
      K.clear(bar); k = 0;
      if (sel.value === 'tri') { ra = rng(bar, 'α', 3, 12, 0.5, 8, draw); ru = rng(bar, 'υ', 1, 7, 0.5, 4, draw); rm = rng(bar, 'μ', 1, 10, 0.5, 5, draw); }
      else { ra = rng(bar, 'απόσταση ΟΡ', 1, 9, 0.25, 6, draw); }
      draw();
    }
    function draw() {
      var st = S(), ph = st[k][0];
      K.clear(svg); K.mk('rect', { x: 0, y: 0, width: VW, height: VH, fill: ph === 'ΑΝΑΛΥΣΗ' ? '#fdfbf6' : '#fff' }, svg);
      K.txt(svg, 14, 26, ph, { 'font-size': 15, 'font-weight': 800, fill: ph === 'ΑΝΑΛΥΣΗ' ? '#8a6524' : ph === 'ΣΥΝΘΕΣΗ' ? '#1f5f8b' : ph === 'ΑΠΟΔΕΙΞΗ' ? '#2f7a4a' : '#6a4c93' });
      var lab = function (P, s, dx, dy, c) { K.mk('circle', { cx: P[0], cy: P[1], r: 4.5, fill: c || '#23262b' }, svg); K.txt(svg, P[0] + dx, P[1] + dy, s, { 'font-size': 15, 'font-weight': 700, fill: c || '#23262b' }); };
      var ok = true;
      if (sel.value === 'tri') {
        var a = +ra.value, u = +ru.value, m = +rm.value, Y = 330, D = [260, Y], A = [260, Y - u * U];
        K.mk('line', { x1: 20, y1: Y, x2: VW - 20, y2: Y, stroke: '#23262b', 'stroke-width': 2 }, svg);
        ok = m >= u;
        var dm = ok ? Math.sqrt(m * m - u * u) * U : 0, M = [260 + dm, Y], B = [M[0] - a * U / 2, Y], C = [M[0] + a * U / 2, Y];
        var sketch = k < 3;
        if (k >= 4 || sketch) { if (ok) { K.mk('polygon', { points: K.P([A, B, C]), fill: sketch ? 'none' : 'rgba(242,204,143,.45)', stroke: sketch ? '#b0a68f' : '#23262b', 'stroke-width': 2.2, 'stroke-dasharray': sketch ? '6 4' : null }, svg); } }
        K.mk('line', { x1: A[0], y1: A[1], x2: D[0], y2: D[1], stroke: '#2e86ab', 'stroke-width': 2.4 }, svg); rightAt(svg, D, [D[0] + 30, Y], A);
        if (ok) K.mk('line', { x1: A[0], y1: A[1], x2: M[0], y2: M[1], stroke: '#e07a00', 'stroke-width': 2.4 }, svg);
        if (k === 1) K.mk('polygon', { points: K.P([A, D, M]), fill: 'rgba(209,73,91,.18)', stroke: '#d1495b', 'stroke-width': 2.5 }, svg);
        if (k >= 4) { K.mk('circle', { cx: A[0], cy: A[1], r: m * U, fill: 'none', stroke: '#e07a00', 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }, svg); if (ok) K.mk('circle', { cx: M[0], cy: M[1], r: a * U / 2, fill: 'none', stroke: '#6a4c93', 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }, svg); }
        lab(A, 'Α', 6, -8); lab(D, 'Δ', -16, 20); if (ok) { lab(M, 'Μ', 4, 20, '#e07a00'); if (k >= 2) { lab(B, 'Β', -6, 20); lab(C, 'Γ', 0, 20); } }
        K.txt(svg, A[0] - 30, (A[1] + Y) / 2, 'υ', { 'font-size': 14, 'font-weight': 700, fill: '#2e86ab' });
        if (!ok) K.txt(svg, 300, 60, 'μ < υ: ο κύκλος (Α, μ) δεν φτάνει την ευθεία, οπότε δεν υπάρχει λύση!', { 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: '#b3261e' });
      } else {
        var d = +ra.value, O = [200, 210], r = 3 * U, Pp = [200 + d * U, 210], Kc = vmul(vadd(O, Pp), 0.5);
        K.mk('circle', { cx: O[0], cy: O[1], r: r, fill: 'rgba(46,134,171,.08)', stroke: '#2e86ab', 'stroke-width': 2.4 }, svg);
        var Ts = d > 3 ? inter({ t: 'C', c: O, r: r }, { t: 'C', c: Kc, r: vd(Kc, O) }).map(function (x) { return x.p; }) : d === 3 ? [Pp] : [];
        if (k >= 3) K.mk('circle', { cx: Kc[0], cy: Kc[1], r: vd(Kc, O), fill: 'none', stroke: '#6a4c93', 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, svg);
        var T0 = Ts[0];
        if (k < 3 && T0) { K.mk('line', { x1: Pp[0], y1: Pp[1], x2: T0[0] + (T0[0] - Pp[0]) * 0.3, y2: T0[1] + (T0[1] - Pp[1]) * 0.3, stroke: '#b0a68f', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, svg); if (k >= 1) { K.mk('line', { x1: O[0], y1: O[1], x2: T0[0], y2: T0[1], stroke: '#d1495b', 'stroke-width': 2 }, svg); rightAt(svg, T0, O, Pp); } }
        if (k >= 3) Ts.forEach(function (T, i) { K.mk('line', { x1: Pp[0], y1: Pp[1], x2: T[0] + (T[0] - Pp[0]) * 0.4, y2: T[1] + (T[1] - Pp[1]) * 0.4, stroke: '#23262b', 'stroke-width': 2.2 }, svg); K.mk('line', { x1: O[0], y1: O[1], x2: T[0], y2: T[1], stroke: '#d1495b', 'stroke-width': 1.6 }, svg); rightAt(svg, T, O, Pp); var off = vsub(T, O); off = vmul(off, 22 / Math.hypot(off[0], off[1])); lab(T, 'Τ' + (Ts.length > 1 ? ['₁', '₂'][i] : ''), off[0] - 6, off[1] + 5, '#d1495b'); });
        else if (T0) lab(T0, 'Τ', 6, -8, '#d1495b');
        lab(O, 'Ο', -16, 6); lab(Pp, 'Ρ', 8, -8); if (k >= 3) lab(Kc, 'Κ', -4, 20, '#6a4c93');
        ok = d >= 3;
        if (!ok) K.txt(svg, 300, 370, 'Το Ρ είναι μέσα στον κύκλο: δεν υπάρχει εφαπτομένη!', { 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: '#b3261e' });
      }
      bP.disabled = k === 0; bN.disabled = k === st.length - 1;
      box.innerHTML = '<div class="k4-wstep">' + st[k][0] + ' · βήμα ' + (k + 1) + ' από ' + st.length + '</div><div class="k4-wdo">' + st[k][1] + '</div>';
      K.say(inf, ph === 'ΑΝΑΛΥΣΗ' ? 'Στην ανάλυση πάμε «ανάποδα»: από το ζητούμενο προς ό,τι ξέρουμε.' : ph === 'ΣΥΝΘΕΣΗ' ? 'Στη σύνθεση πάμε «μπροστά»: από τα δεδομένα στο ζητούμενο, με τα βήματα που βρήκε η ανάλυση.' : ph === 'ΑΠΟΔΕΙΞΗ' ? 'Η απόδειξη δείχνει ότι το σχήμα που φτιάξαμε έχει όλες τις ζητούμενες ιδιότητες.' : 'Η διερεύνηση εξετάζει πότε υπάρχει λύση και πόσες (4.4).', ok ? null : 'warn');
    }
    sel.addEventListener('change', setup); setup();
  }

  /* =====================================================================
     5.3 ΘΕΜΕΛΙΩΔΕΙΣ ΕΝΟΤΗΤΕΣ
     ===================================================================== */
  function dragPts(svg, pts, redraw, opts) {
    var drag = null; opts = opts || {};
    svg.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; var q = K.svgPt(svg, e), bi = -1, bd = 16; pts.forEach(function (p, i) { if ((opts.fixed && opts.fixed.indexOf(i) >= 0) || (opts.active && !opts.active(i))) return; var d = vd(p, q); if (d < bd) { bd = d; bi = i; } }); if (bi >= 0) { e.preventDefault(); drag = bi; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } } });
    svg.addEventListener('pointermove', function (e) { if (drag == null) return; var q = K.svgPt(svg, e), W = +svg.viewBox.baseVal.width, H = +svg.viewBox.baseVal.height; q = [Math.max(10, Math.min(W - 10, q[0])), Math.max(10, Math.min(H - 10, q[1]))]; if (opts.constrain) q = opts.constrain(drag, q); pts[drag][0] = q[0]; pts[drag][1] = q[1]; redraw(); });
    function up() { drag = null; } svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
  }
  function handle(svg, P, name, col, dx, dy) { K.mk('circle', { cx: P[0], cy: P[1], r: 8, fill: col || '#23262b', stroke: '#fff', 'stroke-width': 2, style: 'cursor:move' }, svg); if (name) K.txt(svg, P[0] + (dx == null ? 10 : dx), P[1] + (dy == null ? -10 : dy), name, { 'font-size': 15, 'font-weight': 700, fill: col || '#23262b' }); }
  function ptL(svg, P, name, col, dx, dy, r) { K.mk('circle', { cx: P[0], cy: P[1], r: r || 5, fill: col }, svg); if (name) K.txt(svg, P[0] + (dx == null ? 8 : dx), P[1] + (dy == null ? -8 : dy), name, { 'font-size': 14, 'font-weight': 700, fill: col }); }
  function bg(svg, W, H) { K.clear(svg); K.mk('rect', { x: 0, y: 0, width: W, height: H, fill: '#fff' }, svg); }
  function triAngs(T) { return [angAtDeg(T[0], T[1], T[2]), angAtDeg(T[1], T[2], T[0]), angAtDeg(T[2], T[0], T[1])]; }
  function triSides(T) { return [vd(T[1], T[2]), vd(T[2], T[0]), vd(T[0], T[1])]; }
  function footOn(P, A, B) { var d = vsub(B, A), t = vdot(vsub(P, A), d) / vdot(d, d); return vadd(A, vmul(d, t)); }
  function orthoC(A, B, C) { var O = circumC(A, B, C); return vsub(vadd(vadd(A, B), C), vmul(O, 2)); }
  function inC(T) { var s = triSides(T), p = s[0] + s[1] + s[2]; return [(s[0] * T[0][0] + s[1] * T[1][0] + s[2] * T[2][0]) / p, (s[0] * T[0][1] + s[1] * T[1][1] + s[2] * T[2][1]) / p]; }

  /* ---- 21. Ανισοτικές σχέσεις ---- */
  function IneqApp(root) {
    var VW = 600, VH = 380;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Σχέση: ', b0));
    [['tri', 'Πλευρές και γωνίες τριγώνου'], ['obl', 'Κάθετο και πλάγια τμήματα']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var svg = K.board(root, VW, VH, 'Ανισοτικές σχέσεις με σημεία που σύρονται'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    var T = [[260, 60], [90, 320], [520, 300]], Pp = [300, 90], Q1 = [420, 300], Q2 = [150, 300];
    var COL = ['#2e86ab', '#e07a00', '#6a4c93'];
    function draw() {
      bg(svg, VW, VH);
      if (selM.value === 'tri') {
        var s = triSides(T), a = triAngs(T), nm = ['Α', 'Β', 'Γ'], sn = ['α = ΒΓ', 'β = ΓΑ', 'γ = ΑΒ'];
        var ord = [0, 1, 2].sort(function (i, j) { return s[j] - s[i]; }), rank = []; ord.forEach(function (i, k) { rank[i] = k; });
        K.mk('polygon', { points: K.P(T), fill: 'rgba(242,204,143,.35)', stroke: 'none' }, svg);
        [[1, 2], [2, 0], [0, 1]].forEach(function (pr, i) { K.mk('line', { x1: T[pr[0]][0], y1: T[pr[0]][1], x2: T[pr[1]][0], y2: T[pr[1]][1], stroke: COL[rank[i]], 'stroke-width': 6 - 1.5 * rank[i] }, svg); });
        T.forEach(function (V, i) { var P1 = T[(i + 1) % 3], P2 = T[(i + 2) % 3], d1 = mdeg(V, P1), d2 = mdeg(V, P2), sw = norm360(d2 - d1); if (sw > 180) { d1 = d2; sw = 360 - sw; } arcAt(svg, V, d1, sw, 34 - 6 * rank[i], COL[rank[i]], 'rgba(0,0,0,.05)'); });
        T.forEach(function (V, i) { handle(svg, V, nm[i], '#23262b'); });
        live.innerHTML = ord.map(function (i, k) { return '<span style="border-color:' + COL[k] + ';color:' + COL[k] + '">' + sn[i] + ' = ' + K.fmt(s[i] / 40, 2) + '  ↔  ' + nm[i] + '̂ = ' + Math.round(a[i]) + '°</span>'; }).join('');
        K.say(inf, 'Με το ίδιο χρώμα: κάθε πλευρά και η απέναντι γωνία της. Η σειρά των πλευρών είναι πάντα ίδια με τη σειρά των απέναντι γωνιών: απέναντι από τη μεγαλύτερη πλευρά βρίσκεται η μεγαλύτερη γωνία, και αντίστροφα (Ευκλείδης Ι.18–19). Σύρε τις κορυφές!');
      } else {
        var Y = 300; K.mk('line', { x1: 20, y1: Y, x2: VW - 20, y2: Y, stroke: '#23262b', 'stroke-width': 2.4 }, svg); K.txt(svg, VW - 36, Y - 8, 'ε', { 'font-size': 15, 'font-weight': 700 });
        var H = [Pp[0], Y]; Q1[1] = Y; Q2[1] = Y;
        K.mk('line', { x1: Pp[0], y1: Pp[1], x2: H[0], y2: H[1], stroke: '#2f7a4a', 'stroke-width': 3 }, svg); rightAt(svg, H, [H[0] + 30, Y], Pp);
        [Q1, Q2].forEach(function (Q, i) { K.mk('line', { x1: Pp[0], y1: Pp[1], x2: Q[0], y2: Q[1], stroke: COL[i ? 2 : 1], 'stroke-width': 2.4 }, svg); });
        ptL(svg, H, 'Η', '#2f7a4a', -6, 22); handle(svg, Pp, 'Ρ'); handle(svg, Q1, 'Μ', COL[1], -4, 24); handle(svg, Q2, 'Ν', COL[2], -4, 24);
        var h = vd(Pp, H), m = vd(Pp, Q1), n = vd(Pp, Q2), hm = Math.abs(Q1[0] - H[0]), hn = Math.abs(Q2[0] - H[0]);
        live.innerHTML = '<span style="border-color:#2f7a4a;color:#2f7a4a">ΡΗ = ' + K.fmt(h / 40, 2) + ' (κάθετο)</span><span style="border-color:' + COL[1] + ';color:' + COL[1] + '">ΡΜ = ' + K.fmt(m / 40, 2) + ', ΗΜ = ' + K.fmt(hm / 40, 2) + '</span><span style="border-color:' + COL[2] + ';color:' + COL[2] + '">ΡΝ = ' + K.fmt(n / 40, 2) + ', ΗΝ = ' + K.fmt(hn / 40, 2) + '</span>';
        K.say(inf, 'Το κάθετο τμήμα ΡΗ είναι το μικρότερο από όλα τα τμήματα από το Ρ προς την ε: στο ορθογώνιο τρίγωνο ΡΗΜ, η υποτείνουσα ΡΜ είναι απέναντι από τη μεγαλύτερη γωνία (90°). Από δύο πλάγια τμήματα, μεγαλύτερο είναι αυτό που απομακρύνεται περισσότερο από το Η. Ίσα πλάγια ⇔ ίσες αποστάσεις από το Η.');
      }
    }
    dragPts(svg, T.concat([Pp, Q1, Q2]), draw, { active: function (i) { return selM.value === 'tri' ? i < 3 : i >= 3; }, constrain: function (i, q) { return i === 3 ? [q[0], Math.min(q[1], 270)] : i > 3 ? [q[0], 300] : q; } });
    selM.addEventListener('change', draw); draw();
  }

  /* ---- 22. Αξιοσημείωτα σημεία τριγώνου ---- */
  function CentersApp(root) {
    var VW = 620, VH = 420;
    var b0 = K.bar(root), ch = {};
    [['O', 'Περίκεντρο Ο', 1], ['H', 'Ορθόκεντρο Η', 1], ['G', 'Βαρύκεντρο G', 1], ['I', 'Έγκεντρο Ι', 0], ['E', 'Ευθεία Euler', 0], ['N', 'Κύκλος 9 σημείων', 0]].forEach(function (o) { var l = K.el('label', 'k5-chk', null, b0), c = K.el('input', null, null, l); c.type = 'checkbox'; c.checked = !!o[2]; K.el('span', null, ' ' + o[1], l); c.addEventListener('change', draw); ch[o[0]] = c; });
    var svg = K.board(root, VW, VH, 'Τρίγωνο με τα αξιοσημείωτα σημεία του'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    var T = [[250, 80], [110, 330], [500, 320]];
    function draw() {
      bg(svg, VW, VH); var A = T[0], B = T[1], C = T[2], O = circumC(A, B, C), H = orthoC(A, B, C), Gc = vmul(vadd(vadd(A, B), C), 1 / 3), I = inC(T), R = vd(O, A), Nc = vmul(vadd(O, H), 0.5);
      if (ch.O.checked) K.mk('circle', { cx: O[0], cy: O[1], r: R, fill: 'none', stroke: '#2e86ab', 'stroke-width': 1.3, 'stroke-dasharray': '6 4' }, svg);
      if (ch.N.checked) { K.mk('circle', { cx: Nc[0], cy: Nc[1], r: R / 2, fill: 'none', stroke: '#2f7a4a', 'stroke-width': 2 }, svg); var mids = [vmul(vadd(B, C), .5), vmul(vadd(C, A), .5), vmul(vadd(A, B), .5)], feet = [footOn(A, B, C), footOn(B, C, A), footOn(C, A, B)], hm = [vmul(vadd(A, H), .5), vmul(vadd(B, H), .5), vmul(vadd(C, H), .5)]; mids.concat(feet).concat(hm).forEach(function (q) { K.mk('circle', { cx: q[0], cy: q[1], r: 4, fill: '#2f7a4a' }, svg); }); }
      K.mk('polygon', { points: K.P(T), fill: 'rgba(242,204,143,.4)', stroke: '#23262b', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, svg);
      if (ch.H.checked) [[A, B, C], [B, C, A], [C, A, B]].forEach(function (t) { var F = footOn(t[0], t[1], t[2]); K.mk('line', { x1: t[0][0], y1: t[0][1], x2: F[0], y2: F[1], stroke: '#d1495b', 'stroke-width': 1.3, 'stroke-dasharray': '4 3' }, svg); K.mk('line', { x1: F[0], y1: F[1], x2: H[0], y2: H[1], stroke: '#d1495b', 'stroke-width': 1, 'stroke-dasharray': '2 3' }, svg); });
      if (ch.G.checked) [[A, B, C], [B, C, A], [C, A, B]].forEach(function (t) { var M = vmul(vadd(t[1], t[2]), .5); K.mk('line', { x1: t[0][0], y1: t[0][1], x2: M[0], y2: M[1], stroke: '#e07a00', 'stroke-width': 1.3, 'stroke-dasharray': '4 3' }, svg); });
      if (ch.I.checked) { var F0 = footOn(I, B, C); K.mk('circle', { cx: I[0], cy: I[1], r: vd(I, F0), fill: 'none', stroke: '#6a4c93', 'stroke-width': 1.5 }, svg); }
      if (ch.E.checked) { var d = vsub(H, O), L = Math.hypot(d[0], d[1]); if (L > 1) { d = vmul(d, 1 / L); K.mk('line', { x1: O[0] - d[0] * 800, y1: O[1] - d[1] * 800, x2: O[0] + d[0] * 800, y2: O[1] + d[1] * 800, stroke: '#23262b', 'stroke-width': 1.8, 'stroke-dasharray': '10 4 2 4' }, svg); } }
      if (ch.O.checked) ptL(svg, O, 'Ο', '#2e86ab'); if (ch.H.checked) ptL(svg, H, 'Η', '#d1495b'); if (ch.G.checked) ptL(svg, Gc, 'G', '#e07a00', 8, 16); if (ch.I.checked) ptL(svg, I, 'Ι', '#6a4c93', -14, -6); if (ch.N.checked) ptL(svg, Nc, 'Ν', '#2f7a4a', 8, 14, 4);
      [['Α', A], ['Β', B], ['Γ', C]].forEach(function (q) { handle(svg, q[1], q[0]); });
      var hg = vd(H, Gc), go = vd(Gc, O), a = triAngs(T), mx = Math.max.apply(null, a);
      live.innerHTML = '<span>ΗG / GO = ' + (go > 1 ? K.fmt(hg / go, 3) : '—') + '</span><span>R = ' + K.fmt(R / 40, 2) + ', ακτίνα κύκλου 9 σημείων = ' + K.fmt(R / 80, 2) + '</span><span>' + (mx > 90.5 ? 'αμβλυγώνιο: Ο, Η έξω' : mx > 89.5 ? 'ορθογώνιο: Η στην κορυφή, Ο στην υποτείνουσα' : 'οξυγώνιο: Ο, Η μέσα') + '</span>';
      K.say(inf, ch.E.checked || ch.N.checked ? 'Τα Ο, G, Η είναι πάντα συνευθειακά (ευθεία Euler) με HG = 2·GO. Ο κύκλος των 9 σημείων περνά από τα μέσα των πλευρών, τα ίχνη των υψών και τα μέσα των ΑΗ, ΒΗ, ΓΗ. Το κέντρο του Ν είναι το μέσο του ΟΗ, και η ακτίνα του είναι R/2!' : 'Σύρε τις κορυφές. Άναψε την «Ευθεία Euler» και τον «Κύκλο 9 σημείων» για δύο από τις πιο όμορφες εκπλήξεις της Γεωμετρίας.');
    }
    dragPts(svg, T, draw); draw();
  }

  /* ---- 23. Εγγράψιμο τετράπλευρο ---- */
  function CyclicApp(root) {
    var VW = 600, VH = 420;
    var b0 = K.bar(root), lS = K.el('label', null, null, b0), cS = K.el('input', null, null, lS); cS.type = 'checkbox'; K.el('span', null, ' «Κόλλησε» το Δ πάνω στον κύκλο', lS);
    var svg = K.board(root, VW, VH, 'Τετράπλευρο ΑΒΓΔ: τα Α, Β, Γ ορίζουν κύκλο, το Δ σύρεται'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    var Q = [[180, 120], [140, 300], [420, 330], [430, 110]];
    function draw() {
      bg(svg, VW, VH); var A = Q[0], B = Q[1], C = Q[2], D = Q[3], O = circumC(A, B, C), R = vd(O, A);
      if (cS.checked) { var d = vsub(D, O); Q[3] = D = vadd(O, vmul(d, R / Math.hypot(d[0], d[1]))); }
      K.mk('circle', { cx: O[0], cy: O[1], r: R, fill: 'none', stroke: '#2e86ab', 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, svg);
      K.mk('polygon', { points: K.P(Q), fill: 'rgba(242,204,143,.4)', stroke: '#23262b', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, svg);
      var angA = angAtDeg(A, D, B), angC = angAtDeg(C, B, D), angB = angAtDeg(B, A, C), angD = angAtDeg(D, C, A);
      [[A, D, B, '#e07a00'], [C, B, D, '#e07a00'], [B, A, C, '#6a4c93'], [D, C, A, '#6a4c93']].forEach(function (t) { var d1 = mdeg(t[0], t[1]), d2 = mdeg(t[0], t[2]), sw = norm360(d2 - d1); if (sw > 180) { d1 = d2; sw = 360 - sw; } arcAt(svg, t[0], d1, sw, 26, t[3], 'rgba(0,0,0,.05)'); });
      var dist = vd(D, O) - R, on = Math.abs(dist) < 2;
      [['Α', A, -18, -6], ['Β', B, -18, 16], ['Γ', C, 8, 18], ['Δ', D, 10, -8]].forEach(function (q, i) { handle(svg, q[1], q[0], i === 3 ? (on ? '#2f7a4a' : '#d1495b') : '#23262b', q[2], q[3]); });
      var sAC = angA + angC;
      live.innerHTML = '<span style="color:#b35f00;border-color:#e07a00">Â + Γ̂ = ' + K.fmt(sAC, 1) + '°</span><span style="color:#6a4c93;border-color:#6a4c93">B̂ + Δ̂ = ' + K.fmt(angB + angD, 1) + '°</span><span>Δ ' + (on ? 'πάνω στον κύκλο ✓' : dist < 0 ? 'μέσα στον κύκλο' : 'έξω από τον κύκλο') + '</span>';
      K.say(inf, on ? 'Το ΑΒΓΔ είναι εγγεγραμμένο σε κύκλο: οι απέναντι γωνίες έχουν άθροισμα 180°. Ισχύει και το αντίστροφο: αν Â + Γ̂ = 180°, το τετράπλευρο είναι εγγράψιμο.' : 'Το Δ ' + (dist < 0 ? 'είναι μέσα στον κύκλο: η γωνία Δ «μεγαλώνει», B̂ + Δ̂ > 180° (και Â + Γ̂ < 180°)' : 'είναι έξω από τον κύκλο: η γωνία Δ «μικραίνει», B̂ + Δ̂ < 180° (και Â + Γ̂ > 180°)') + '. Σύρε το Δ μέχρι τα αθροίσματα να γίνουν 180°: πού βρίσκεται τότε;', on ? 'ok' : null);
    }
    dragPts(svg, Q, draw); cS.addEventListener('change', draw); draw();
  }

  /* ---- 24. Αναλογίες: παράλληλη στη βάση και θεώρημα διχοτόμου ---- */
  function PropApp(root) {
    var VW = 600, VH = 380;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Θεώρημα: ', b0));
    [['par', 'Παράλληλη προς μια πλευρά (Θαλής στο τρίγωνο)'], ['bis', 'Θεώρημα εσωτερικής διχοτόμου']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var b1 = K.bar(root), rt = rng(b1, 'θέση παράλληλης', 0.1, 0.9, 0.01, 0.6, draw);
    var svg = K.board(root, VW, VH, 'Τρίγωνο ΑΒΓ με κορυφές που σύρονται'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    var T = [[240, 50], [80, 330], [520, 320]];
    function draw() {
      bg(svg, VW, VH); var A = T[0], B = T[1], C = T[2];
      K.mk('polygon', { points: K.P(T), fill: 'rgba(242,204,143,.4)', stroke: '#23262b', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, svg);
      b1.style.visibility = selM.value === 'par' ? 'visible' : 'hidden';
      if (selM.value === 'par') {
        var t = +rt.value, D = vadd(A, vmul(vsub(B, A), t)), E = vadd(A, vmul(vsub(C, A), t));
        K.mk('line', { x1: D[0], y1: D[1], x2: E[0], y2: E[1], stroke: '#6a4c93', 'stroke-width': 2.6 }, svg);
        ptL(svg, D, 'Δ', '#6a4c93', -20, 4); ptL(svg, E, 'Ε', '#6a4c93', 8, 4);
        var r1 = vd(A, D) / vd(A, B), r2 = vd(A, E) / vd(A, C), r3 = vd(D, E) / vd(B, C);
        live.innerHTML = '<span>ΑΔ / ΑΒ = ' + K.fmt(r1, 3) + '</span><span>ΑΕ / ΑΓ = ' + K.fmt(r2, 3) + '</span><span>ΔΕ / ΒΓ = ' + K.fmt(r3, 3) + '</span>';
        K.say(inf, 'Η ΔΕ // ΒΓ: οι τρεις λόγοι είναι ίσοι, και το τρίγωνο ΑΔΕ είναι όμοιο με το ΑΒΓ. Ισχύει και το αντίστροφο: αν ΑΔ/ΑΒ = ΑΕ/ΑΓ, τότε ΔΕ // ΒΓ.');
      } else {
        var s = triSides(T), u = vsub(B, A), w = vsub(C, A); u = vmul(u, 1 / Math.hypot(u[0], u[1])); w = vmul(w, 1 / Math.hypot(w[0], w[1]));
        var Dd = lineInter(A, vadd(u, w), B, vsub(C, B));
        K.mk('line', { x1: A[0], y1: A[1], x2: Dd[0], y2: Dd[1], stroke: '#6a4c93', 'stroke-width': 2.6 }, svg); ptL(svg, Dd, 'Δ', '#6a4c93', -4, 22);
        var d1 = mdeg(A, B), d2 = mdeg(A, Dd), d3 = mdeg(A, C); arcAt(svg, A, Math.min(norm360(d2), norm360(d1)), Math.abs(norm360(d1) - norm360(d2)), 30, '#2e86ab', 'rgba(46,134,171,.2)'); arcAt(svg, A, Math.min(norm360(d2), norm360(d3)), Math.abs(norm360(d3) - norm360(d2)), 38, '#e07a00', 'rgba(224,122,0,.2)');
        var bd = vd(B, Dd), dc = vd(Dd, C);
        live.innerHTML = '<span>ΒΔ / ΔΓ = ' + K.fmt(bd / dc, 3) + '</span><span>ΑΒ / ΑΓ = ' + K.fmt(s[2] / s[1], 3) + '</span>';
        K.say(inf, 'Η διχοτόμος ΑΔ χωρίζει την απέναντι πλευρά σε τμήματα ανάλογα με τις προσκείμενες πλευρές: ΒΔ/ΔΓ = ΑΒ/ΑΓ. Απόδειξη: φέρε από το Γ παράλληλη στην ΑΔ και εφάρμοσε τον Θαλή.');
      }
      [['Α', A], ['Β', B], ['Γ', C]].forEach(function (q, i) { handle(svg, q[1], q[0], null, i === 1 ? -18 : 10, i === 0 ? -10 : 18); });
    }
    dragPts(svg, T, draw); selM.addEventListener('change', draw); draw();
  }

  /* =====================================================================
     5.4 ΜΕΤΡΙΚΕΣ ΣΧΕΣΕΙΣ
     ===================================================================== */
  var MU = 40;
  function cm(x) { return K.fmt(x / MU, 2); }
  function GenPythApp(root) {
    var VW = 600, VH = 400;
    var svg = K.board(root, VW, VH, 'Τρίγωνο ΑΒΓ με κορυφές που σύρονται: η προβολή της ΑΓ πάνω στην ευθεία ΑΒ'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    var T = [[150, 300], [470, 300], [260, 90]];
    function draw() {
      bg(svg, VW, VH); var A = T[0], B = T[1], C = T[2], D = footOn(C, A, B);
      var dAB = vsub(B, A), t = vdot(vsub(D, A), dAB) / vdot(dAB, dAB), Ex = t < 0 ? D : t > 1 ? D : null;
      if (t < 0 || t > 1) K.mk('line', { x1: (t < 0 ? D : B)[0], y1: (t < 0 ? D : B)[1], x2: (t < 0 ? A : D)[0], y2: (t < 0 ? A : D)[1], stroke: '#23262b', 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }, svg);
      K.mk('polygon', { points: K.P(T), fill: 'rgba(242,204,143,.4)', stroke: '#23262b', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, svg);
      K.mk('line', { x1: C[0], y1: C[1], x2: D[0], y2: D[1], stroke: '#2e86ab', 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }, svg); rightAt(svg, D, B[0] > D[0] ? B : A, C);
      K.mk('line', { x1: A[0], y1: A[1] + 14, x2: D[0], y2: D[1] + 14, stroke: '#e07a00', 'stroke-width': 4 }, svg); K.txt(svg, (A[0] + D[0]) / 2, A[1] + 32, 'προβολή ΑΔ', { 'text-anchor': 'middle', 'font-size': 12.5, 'font-weight': 700, fill: '#b35f00' });
      ptL(svg, D, 'Δ', '#2e86ab', -4, -10);
      [['Α', A, -18, 6], ['Β', B, 8, 6], ['Γ', C, 8, -8]].forEach(function (q) { handle(svg, q[1], q[0], null, q[2], q[3]); });
      var a = vd(B, C) / MU, b = vd(C, A) / MU, c = vd(A, B) / MU, p = vd(A, D) / MU, angA = angAtDeg(A, B, C), sgn = angA > 90.05 ? '+' : angA < 89.95 ? '−' : '±';
      live.innerHTML = '<span>Â = ' + K.fmt(angA, 1) + '°</span><span>α² = ' + K.fmt(a * a, 2) + '</span><span>β² + γ² = ' + K.fmt(b * b + c * c, 2) + '</span><span style="color:#b35f00;border-color:#e07a00">2·γ·ΑΔ = ' + K.fmt(2 * c * p, 2) + '</span><span>β² + γ² ' + sgn + ' 2γ·ΑΔ = ' + K.fmt(b * b + c * c + (angA > 90 ? 1 : -1) * 2 * c * p, 2) + '</span>';
      K.say(inf, angA < 89.5 ? 'Η Â είναι οξεία: α² = β² + γ² − 2γ·ΑΔ. Η πλευρά απέναντι από οξεία γωνία έχει τετράγωνο ΜΙΚΡΟΤΕΡΟ από το β² + γ².' : angA > 90.5 ? 'Η Â είναι αμβλεία: το Δ πέφτει έξω, στην προέκταση της ΒΑ, και α² = β² + γ² + 2γ·ΑΔ. Τετράγωνο ΜΕΓΑΛΥΤΕΡΟ από το β² + γ².' : 'Η Â είναι ορθή: το Δ συμπίπτει με το Α, η προβολή μηδενίζεται, και μένει το Πυθαγόρειο α² = β² + γ²!', 'ok');
    }
    dragPts(svg, T, draw); draw();
  }

  function StewartApp(root) {
    var VW = 600, VH = 380;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Θεώρημα: ', b0));
    [['med', 'Θεώρημα διαμέσων (Απολλώνιος)'], ['stw', 'Θεώρημα Stewart']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var b1 = K.bar(root), rt = rng(b1, 'θέση του Δ πάνω στη ΒΓ', 0.05, 0.95, 0.01, 0.35, draw);
    var svg = K.board(root, VW, VH, 'Τρίγωνο ΑΒΓ με σημείο Δ πάνω στη ΒΓ'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    var T = [[230, 60], [80, 320], [520, 320]];
    function draw() {
      bg(svg, VW, VH); var A = T[0], B = T[1], C = T[2], med = selM.value === 'med', t = med ? 0.5 : +rt.value, D = vadd(B, vmul(vsub(C, B), t));
      b1.style.visibility = med ? 'hidden' : 'visible';
      K.mk('polygon', { points: K.P(T), fill: 'rgba(242,204,143,.4)', stroke: '#23262b', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, svg);
      K.mk('line', { x1: A[0], y1: A[1], x2: D[0], y2: D[1], stroke: '#6a4c93', 'stroke-width': 2.6 }, svg);
      if (med) { tickSeg(svg, B, D, 1); tickSeg(svg, D, C, 1); }
      ptL(svg, D, med ? 'Μ' : 'Δ', '#6a4c93', -4, 22);
      [['Α', A, 8, -8], ['Β', B, -18, 6], ['Γ', C, 8, 6]].forEach(function (q) { handle(svg, q[1], q[0], null, q[2], q[3]); });
      var a = vd(B, C) / MU, b = vd(C, A) / MU, c = vd(A, B) / MU, d = vd(A, D) / MU, m = vd(B, D) / MU, n = vd(D, C) / MU;
      if (med) {
        live.innerHTML = '<span>β² + γ² = ' + K.fmt(b * b + c * c, 2) + '</span><span>2μ² + α²/2 = ' + K.fmt(2 * d * d + a * a / 2, 2) + '</span><span>μ = ΑΜ = ' + K.fmt(d, 2) + '</span>';
        K.say(inf, 'Θεώρημα διαμέσων: β² + γ² = 2μ² + α²/2. Απόδειξη: γενικευμένο Πυθαγόρειο στα τρίγωνα ΑΒΜ και ΑΓΜ· οι γωνίες στο Μ είναι παραπληρωματικές, οπότε οι όροι των προβολών διαγράφονται. Με αυτό υπολογίζουμε μια διάμεσο από τις πλευρές.');
      } else {
        live.innerHTML = '<span>β²·ΒΔ + γ²·ΔΓ = ' + K.fmt(b * b * m + c * c * n, 2) + '</span><span>α·(ΑΔ² + ΒΔ·ΔΓ) = ' + K.fmt(a * (d * d + m * n), 2) + '</span><span>ΒΔ = ' + K.fmt(m, 2) + ', ΔΓ = ' + K.fmt(n, 2) + '</span>';
        K.say(inf, 'Θεώρημα Stewart (1746): για κάθε σημείο Δ της ΒΓ, β²·ΒΔ + γ²·ΔΓ = α·(ΑΔ² + ΒΔ·ΔΓ). Για Δ = μέσο δίνει το θεώρημα διαμέσων. Μετακίνησε το Δ και σύρε τις κορυφές: τα δύο μέλη μένουν ίσα.');
      }
    }
    dragPts(svg, T, draw); selM.addEventListener('change', draw); draw();
  }

  function PowerApp(root) {
    var VW = 600, VH = 400, O = [270, 200], R = 120;
    var b0 = K.bar(root), r1 = rng(b0, 'κλίση 1ης ευθείας (°)', 0, 179, 1, 175, draw), r2 = rng(b0, 'κλίση 2ης ευθείας (°)', 0, 179, 1, 160, draw);
    var svg = K.board(root, VW, VH, 'Κύκλος, σημείο Ρ που σύρεται και δύο ευθείες από το Ρ'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    var Pp = [500, 230];
    function draw() {
      bg(svg, VW, VH);
      K.mk('circle', { cx: O[0], cy: O[1], r: R, fill: 'rgba(46,134,171,.07)', stroke: '#2e86ab', 'stroke-width': 2.4 }, svg); ptL(svg, O, 'Ο', '#2e86ab', -16, 4);
      var d = vd(Pp, O), pow = (d * d - R * R) / (MU * MU), rows = [], cols = ['#e07a00', '#6a4c93'];
      [+r1.value, +r2.value].forEach(function (ang, i) {
        var L = lnAng(Pp, ang), I = inter(L, { t: 'C', c: O, r: R });
        var dir = mpt([0, 0], ang, 1); K.mk('line', { x1: Pp[0] - dir[0] * 700, y1: Pp[1] - dir[1] * 700, x2: Pp[0] + dir[0] * 700, y2: Pp[1] + dir[1] * 700, stroke: cols[i], 'stroke-width': 1.6 }, svg);
        if (I.length === 2) { var X = I[0].p, Y = I[1].p, a = vd(Pp, X) / MU, b = vd(Pp, Y) / MU; ptL(svg, X, i ? 'Γ' : 'Α', cols[i], 6, -8); ptL(svg, Y, i ? 'Δ' : 'Β', cols[i], 6, -8); rows.push('<span style="color:' + cols[i] + ';border-color:' + cols[i] + '">' + (i ? 'ΡΓ·ΡΔ' : 'ΡΑ·ΡΒ') + ' = ' + K.fmt(a, 2) + ' · ' + K.fmt(b, 2) + ' = ' + K.fmt(a * b, 2) + '</span>'); }
        else rows.push('<span style="color:' + cols[i] + ';border-color:' + cols[i] + '">η ' + (i + 1) + 'η ευθεία δεν τέμνει τον κύκλο</span>');
      });
      if (d > R + 0.5) { var Kc = vmul(vadd(O, Pp), 0.5), Ts = inter({ t: 'C', c: O, r: R }, { t: 'C', c: Kc, r: d / 2 }); if (Ts.length) { var Tp = Ts[0].p; K.mk('line', { x1: Pp[0], y1: Pp[1], x2: Tp[0], y2: Tp[1], stroke: '#2f7a4a', 'stroke-width': 2.4 }, svg); K.mk('line', { x1: O[0], y1: O[1], x2: Tp[0], y2: Tp[1], stroke: '#2f7a4a', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' }, svg); rightAt(svg, Tp, O, Pp); ptL(svg, Tp, 'Τ', '#2f7a4a', 6, -8); rows.push('<span style="color:#2f7a4a;border-color:#2f7a4a">ΡΤ² = ' + K.fmt(vd(Pp, Tp) * vd(Pp, Tp) / (MU * MU), 2) + '</span>'); } }
      rows.push('<span>ΡΟ² − R² = ' + K.fmt(pow, 2) + '</span>');
      handle(svg, Pp, 'Ρ', '#d1495b');
      live.innerHTML = rows.join('');
      K.say(inf, d > R + 0.5 ? 'Το Ρ είναι έξω από τον κύκλο: για ΚΑΘΕ ευθεία από το Ρ που τέμνει τον κύκλο, το γινόμενο ΡΑ·ΡΒ είναι το ίδιο, ίσο με ΡΤ² και με ΡΟ² − R². Αυτός ο αριθμός λέγεται δύναμη του Ρ ως προς τον κύκλο.' : d < R - 0.5 ? 'Το Ρ είναι μέσα στον κύκλο: τα γινόμενα ΡΑ·ΡΒ είναι πάλι ίσα (θεώρημα τεμνόμενων χορδών), ίσα με R² − ΡΟ². Η δύναμη ΡΟ² − R² είναι αρνητική.' : 'Το Ρ είναι πάνω στον κύκλο: η δύναμή του είναι 0.', 'ok');
    }
    dragPts(svg, [Pp], draw); draw();
  }

  /* =====================================================================
     5.5 ΕΜΒΑΔΑ ΚΑΙ ΚΥΚΛΟΣ
     ===================================================================== */
  function polyArea(Q) { var s = 0; for (var i = 0; i < Q.length; i++) { var a = Q[i], b = Q[(i + 1) % Q.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; }
  function AreaApp(root) {
    var VW = 600, VH = 380;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Δραστηριότητα: ', b0));
    [['tri', 'Εμβαδόν τριγώνου με τρεις τύπους'], ['quad', 'Τετράπλευρο → ισεμβαδικό τρίγωνο']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var bS = K.btn(b0, '▶ Μετατροπή', 'Κάνει το τετράπλευρο τρίγωνο με το ίδιο εμβαδόν', function () { anim(); });
    var svg = K.board(root, VW, VH, 'Εμβαδά με σημεία που σύρονται'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    var T = [[200, 70], [90, 320], [500, 300]], Q = [[210, 300], [510, 320], [520, 120], [300, 150]], tq = 0;
    function draw() {
      bg(svg, VW, VH); bS.style.display = selM.value === 'quad' ? '' : 'none';
      if (selM.value === 'tri') {
        var A = T[0], B = T[1], C = T[2], s = triSides(T).map(function (x) { return x / MU; }), p = (s[0] + s[1] + s[2]) / 2, F = footOn(A, B, C), h = vd(A, F) / MU, I = inC(T), r = vd(I, footOn(I, B, C)) / MU;
        K.mk('polygon', { points: K.P(T), fill: 'rgba(242,204,143,.45)', stroke: '#23262b', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, svg);
        K.mk('line', { x1: A[0], y1: A[1], x2: F[0], y2: F[1], stroke: '#2e86ab', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, svg); rightAt(svg, F, C, A);
        K.mk('circle', { cx: I[0], cy: I[1], r: r * MU, fill: 'none', stroke: '#6a4c93', 'stroke-width': 1.5 }, svg); ptL(svg, I, 'Ι', '#6a4c93', 6, -6, 3.5);
        [['Α', A, 8, -8], ['Β', B, -18, 6], ['Γ', C, 8, 6]].forEach(function (q) { handle(svg, q[1], q[0], null, q[2], q[3]); });
        var E1 = s[0] * h / 2, E2 = Math.sqrt(Math.max(0, p * (p - s[0]) * (p - s[1]) * (p - s[2]))), E3 = r * p;
        live.innerHTML = '<span style="color:#1f5f8b;border-color:#2e86ab">½·α·υ = ' + K.fmt(E1, 2) + '</span><span style="color:#b35f00;border-color:#e07a00">Ήρων: √(τ(τ−α)(τ−β)(τ−γ)) = ' + K.fmt(E2, 2) + '</span><span style="color:#6a4c93;border-color:#6a4c93">ρ·τ = ' + K.fmt(E3, 2) + '</span><span>τ = ' + K.fmt(p, 2) + '</span>';
        K.say(inf, 'Τρεις διαφορετικοί τύποι, ένα εμβαδόν. Ο τύπος του Ήρωνα χρειάζεται μόνο τις πλευρές. Ο Ε = ρ·τ (ρ η ακτίνα του εγγεγραμμένου κύκλου, τ η ημιπερίμετρος) προκύπτει αν χωρίσουμε το τρίγωνο σε τρία τρίγωνα με κοινή κορυφή το Ι.');
      } else {
        var A2 = Q[0], B2 = Q[1], C2 = Q[2], D2 = Q[3];
        // το Δ κινείται παράλληλα στην ΑΓ μέχρι την ευθεία ΑΒ (προέκταση)
        var dir = vsub(C2, A2), Dt = lineInter(D2, dir, A2, vsub(B2, A2)), Dc = Dt ? vadd(D2, vmul(vsub(Dt, D2), tq)) : D2;
        K.mk('line', { x1: A2[0], y1: A2[1], x2: C2[0], y2: C2[1], stroke: '#2e86ab', 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }, svg);
        if (Dt) { K.mk('line', { x1: D2[0] - dir[0] * 2, y1: D2[1] - dir[1] * 2, x2: D2[0] + dir[0] * 2, y2: D2[1] + dir[1] * 2, stroke: '#6a4c93', 'stroke-width': 1.2, 'stroke-dasharray': '3 4' }, svg); K.mk('line', { x1: B2[0], y1: B2[1], x2: Dt[0], y2: Dt[1], stroke: '#23262b', 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }, svg); }
        var poly = [A2, B2, C2, Dc];
        K.mk('polygon', { points: K.P(poly), fill: 'rgba(242,204,143,.5)', stroke: '#23262b', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, svg);
        K.mk('polygon', { points: K.P([A2, C2, Dc]), fill: 'rgba(106,76,147,.18)', stroke: 'none' }, svg);
        [['Α', A2, -18, 6], ['Β', B2, 6, 18], ['Γ', C2, 8, -4], ['Δ', D2, -8, -10]].forEach(function (q, i) { handle(svg, q[1], q[0], i === 3 ? '#6a4c93' : null, q[2], q[3]); });
        if (tq > 0) ptL(svg, Dc, 'Δ΄', '#6a4c93', -10, 22);
        live.innerHTML = '<span>εμβαδόν = ' + K.fmt(polyArea(poly) / (MU * MU), 2) + '</span><span>αρχικό ΑΒΓΔ = ' + K.fmt(polyArea([A2, B2, C2, D2]) / (MU * MU), 2) + '</span>';
        K.say(inf, tq >= 1 ? 'Το τετράπλευρο έγινε το τρίγωνο Δ΄ΒΓ (το Δ΄ είναι στην ευθεία ΑΒ), με το ΙΔΙΟ εμβαδόν. Το μωβ τρίγωνο ΑΓΔ κρατά βάση ΑΓ και ύψος, αφού το Δ κινείται παράλληλα στην ΑΓ. Έτσι κάθε πολύγωνο γίνεται τρίγωνο, και κάθε τρίγωνο τετράγωνο (5.7): ο «τετραγωνισμός» των Ελλήνων.' : 'Πάτα «Μετατροπή»: το Δ θα κινηθεί παράλληλα στη διαγώνιο ΑΓ, μέχρι να βρεθεί στην προέκταση της ΒΑ. Παρακολούθησε το εμβαδόν.');
      }
    }
    function anim() { if (selM.value !== 'quad') return; tq = 0; var st = Date.now(); (function step() { tq = Math.min(1, (Date.now() - st) / 1400); draw(); if (tq < 1) requestAnimationFrame(step); })(); }
    dragPts(svg, T.concat(Q), function () { tq = 0; draw(); }, { active: function (i) { return selM.value === 'tri' ? i < 3 : i >= 3; } });
    selM.addEventListener('change', function () { tq = 0; draw(); }); draw();
  }

  function RegPolyApp(root) {
    var VW = 600, VH = 400, O = [200, 200], R = 150;
    var b0 = K.bar(root), rn = rng(b0, 'πλήθος πλευρών ν', 3, 60, 1, 6, draw);
    var svg = K.board(root, VW, VH, 'Κανονικό πολύγωνο εγγεγραμμένο σε κύκλο'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    function draw() {
      var n = +rn.value; bg(svg, VW, VH);
      K.mk('circle', { cx: O[0], cy: O[1], r: R, fill: 'none', stroke: '#2e86ab', 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, svg);
      var V = []; for (var i = 0; i < n; i++) V.push(mpt(O, 90 + 360 * i / n, R));
      K.mk('polygon', { points: K.P(V), fill: 'rgba(242,204,143,.45)', stroke: '#23262b', 'stroke-width': 2, 'stroke-linejoin': 'round' }, svg);
      var M = vmul(vadd(V[0], V[1]), .5); K.mk('polygon', { points: K.P([O, V[0], V[1]]), fill: 'rgba(224,122,0,.25)', stroke: '#e07a00', 'stroke-width': 1.6 }, svg);
      K.mk('line', { x1: O[0], y1: O[1], x2: M[0], y2: M[1], stroke: '#6a4c93', 'stroke-width': 2 }, svg); ptL(svg, O, 'Ο', '#23262b', -14, 4, 3.5);
      var lam = 2 * Math.sin(Math.PI / n), ap = Math.cos(Math.PI / n), Pn = n * lam, En = n * lam * ap / 2;
      var tx = 400, rows = [['κεντρική γωνία', K.fmt(360 / n, 2) + '°'], ['πλευρά λ', K.fmt(lam, 4) + '·R'], ['απόστημα α', K.fmt(ap, 4) + '·R'], ['περίμετρος / 2R', K.fmt(Pn / 2, 5)], ['εμβαδόν / R²', K.fmt(En, 5)], ['π', '3,14159…']];
      rows.forEach(function (r, i) { K.txt(svg, tx, 60 + i * 30, r[0] + ':', { 'font-size': 13, 'fill': '#5d6470' }); K.txt(svg, tx + 190, 60 + i * 30, r[1], { 'font-size': 14, 'font-weight': 700, 'text-anchor': 'end', fill: i >= 3 ? '#1f5f8b' : '#23262b' }); });
      var ex = { 3: 'λ₃ = R√3, α₃ = R/2', 4: 'λ₄ = R√2, α₄ = R√2/2', 6: 'λ₆ = R, α₆ = R√3/2' };
      live.innerHTML = '<span style="color:#b35f00;border-color:#e07a00">τρίγωνο ΟΑΒ: ν τέτοια = όλο το πολύγωνο</span><span style="color:#6a4c93;border-color:#6a4c93">απόστημα (μωβ)</span>' + (ex[n] ? '<span>' + ex[n] + '</span>' : '');
      K.say(inf, 'Εμβαδόν κανονικού ν-γώνου = ½ · περίμετρος · απόστημα (ν ίσα ισοσκελή τρίγωνα). Αύξησε το ν: η περίμετρος «τείνει» στο μήκος του κύκλου 2πR, το απόστημα στο R, και το εμβαδόν στο πR².');
    }
    draw();
  }

  function ArchApp(root) {
    var VW = 600, VH = 400, O = [200, 200], R = 150;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Μέθοδος: ', b0));
    [['arch', 'Αρχιμήδης: πολύγωνα μέσα και έξω'], ['sect', 'Ο δίσκος γίνεται «παραλληλόγραμμο»']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var b1 = K.bar(root), N = [6, 12, 24, 48, 96], ni = 0, rs;
    var bD = K.btn(b1, '×2 Διπλασίασε τις πλευρές', null, function () { if (ni < N.length - 1) { ni++; draw(); } }), bR = K.btn(b1, '⟲', 'Από την αρχή', function () { ni = 0; draw(); });
    rs = rng(b1, 'τομείς', 4, 48, 2, 8, draw);
    var svg = K.board(root, VW, VH, 'Μέτρηση του κύκλου'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    function draw() {
      bg(svg, VW, VH); var arch = selM.value === 'arch';
      bD.style.display = bR.style.display = arch ? '' : 'none'; rs.parentNode.style.display = arch ? 'none' : '';
      if (arch) {
        var n = N[ni], Vi = [], Vo = [], Rc = R / Math.cos(Math.PI / n);
        for (var i = 0; i < n; i++) { Vi.push(mpt(O, 90 + 360 * i / n, R)); Vo.push(mpt(O, 90 + 360 * i / n, Rc)); }
        K.mk('polygon', { points: K.P(Vo), fill: 'rgba(209,73,91,.08)', stroke: '#d1495b', 'stroke-width': 1.6 }, svg);
        K.mk('circle', { cx: O[0], cy: O[1], r: R, fill: 'rgba(46,134,171,.08)', stroke: '#2e86ab', 'stroke-width': 2 }, svg);
        K.mk('polygon', { points: K.P(Vi), fill: 'none', stroke: '#2f7a4a', 'stroke-width': 1.6 }, svg);
        var lo = n * Math.sin(Math.PI / n), hi = n * Math.tan(Math.PI / n);
        K.txt(svg, 400, 50, 'ν', { 'font-size': 13, 'font-weight': 700 }); K.txt(svg, 450, 50, 'κάτω όριο', { 'font-size': 13, 'font-weight': 700, fill: '#2f7a4a' }); K.txt(svg, 530, 50, 'άνω όριο', { 'font-size': 13, 'font-weight': 700, fill: '#d1495b' });
        for (var k = 0; k <= ni; k++) { var m = N[k]; K.txt(svg, 400, 80 + k * 26, String(m), { 'font-size': 13 }); K.txt(svg, 450, 80 + k * 26, K.fmt(m * Math.sin(Math.PI / m), 5), { 'font-size': 13, fill: '#2f7a4a', 'font-weight': 700 }); K.txt(svg, 530, 80 + k * 26, K.fmt(m * Math.tan(Math.PI / m), 5), { 'font-size': 13, fill: '#d1495b', 'font-weight': 700 }); }
        live.innerHTML = '<span style="color:#2f7a4a;border-color:#2f7a4a">' + K.fmt(lo, 5) + ' &lt; π</span><span style="color:#d1495b;border-color:#d1495b">π &lt; ' + K.fmt(hi, 5) + '</span>' + (n === 96 ? '<span>Αρχιμήδης: 3 10/71 &lt; π &lt; 3 1/7</span>' : '');
        K.say(inf, n === 96 ? 'Με 96-γωνα ο Αρχιμήδης βρήκε 3 + 10/71 < π < 3 + 1/7, δηλαδή 3,1408 < π < 3,1429. Χωρίς τριγωνομετρία: διπλασίαζε τις πλευρές με το Πυθαγόρειο και το θεώρημα διχοτόμου!' : 'Η περίμετρος του εγγεγραμμένου πολυγώνου είναι μικρότερη από τον κύκλο, του περιγεγραμμένου μεγαλύτερη. Διαίρεσε με τη διάμετρο: παίρνεις δύο όρια για το π. Διπλασίασε τις πλευρές!');
      } else {
        var ns = +rs.value, w = Math.PI * R / (ns / 2), y0 = 290, x0 = 40, hgt = R * 0.95;
        // μικρός δίσκος αριστερά πάνω
        var o2 = [110, 110], r2 = 70; for (var j = 0; j < ns; j++) { var a1 = 360 * j / ns, a2 = 360 * (j + 1) / ns, p1 = mpt(o2, a1, r2), p2 = mpt(o2, a2, r2); K.mk('path', { d: 'M' + o2[0] + ' ' + o2[1] + ' L' + p1[0] + ' ' + p1[1] + ' A' + r2 + ' ' + r2 + ' 0 0 0 ' + p2[0] + ' ' + p2[1] + ' Z', fill: j % 2 ? '#f2cc8f' : '#9cc7dc', stroke: '#23262b', 'stroke-width': 0.8 }, svg); }
        // αναδιάταξη: τομείς εναλλάξ πάνω-κάτω
        var Rr = 100, base = Math.PI * Rr, sw = base / (ns / 2), sx = 230, sy = 300, half = 180 / ns * 2 / 2;
        for (var q = 0; q < ns; q++) {
          var up = q % 2 === 0, cx = sx + (Math.floor(q / 2) + (up ? 0.5 : 1)) * sw, ang = 360 / ns;
          var tip = up ? [cx, sy - Rr] : [cx, sy], dirc = up ? 270 : 90, aa = dirc - ang / 2, bb = dirc + ang / 2, P1 = mpt(tip, aa, Rr), P2 = mpt(tip, bb, Rr);
          K.mk('path', { d: 'M' + tip[0] + ' ' + tip[1] + ' L' + P1[0] + ' ' + P1[1] + ' A' + Rr + ' ' + Rr + ' 0 0 0 ' + P2[0] + ' ' + P2[1] + ' Z', fill: up ? '#9cc7dc' : '#f2cc8f', stroke: '#23262b', 'stroke-width': 0.8 }, svg);
        }
        K.txt(svg, sx + base / 2 + sw / 4, sy + 26, 'βάση ≈ πR (μισή περίμετρος)', { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: '#1f5f8b' });
        K.txt(svg, sx - 10, sy - Rr / 2, 'R', { 'text-anchor': 'end', 'font-size': 14, 'font-weight': 700, fill: '#b35f00' });
        live.innerHTML = '<span>εμβαδόν δίσκου ≈ βάση · ύψος = πR · R = πR²</span>';
        K.say(inf, 'Κόβουμε τον δίσκο σε τομείς και τους βάζουμε εναλλάξ. Όσο περισσότεροι οι τομείς, τόσο πιο πολύ το σχήμα μοιάζει με παραλληλόγραμμο με βάση πR (τη μισή περίμετρο) και ύψος R. Άρα Ε = πR². Αύξησε τους τομείς!');
      }
    }
    selM.addEventListener('change', draw); draw();
  }

  /* =====================================================================
     5.6 ΕΠΩΝΥΜΑ ΘΕΩΡΗΜΑΤΑ
     ===================================================================== */
  function tPar(A, B, X) { var d = vsub(B, A); return vdot(vsub(X, A), d) / vdot(d, d); }
  function extLine(svg, A, B, col) { var d = vsub(B, A), L = Math.hypot(d[0], d[1]); d = vmul(d, 1 / L); K.mk('line', { x1: A[0] - d[0] * 900, y1: A[1] - d[1] * 900, x2: B[0] + d[0] * 900, y2: B[1] + d[1] * 900, stroke: col || '#c9c2b4', 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }, svg); }
  function NamedApp(root) {
    var VW = 620, VH = 420, O = [300, 210], RC = 160;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Θεώρημα: ', b0));
    [['ceva', 'Ceva (1678)'], ['men', 'Μενέλαος (1ος αι. μ.Χ.)'], ['pto', 'Πτολεμαίος (2ος αι. μ.Χ.)'], ['sim', 'Simson (Wallace, 1797)']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var lX = K.el('label', null, null, b0), cX = K.el('input', null, null, lX); cX.type = 'checkbox'; var lXs = K.el('span', null, '', lX);
    var svg = K.board(root, VW, VH, 'Επώνυμα θεωρήματα με σημεία που σύρονται'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    var T = [[260, 60], [100, 340], [520, 330]], Pc = [300, 240], L1 = [60, 120], L2 = [580, 300];
    var Cq = [mpt(O, 120, RC), mpt(O, 200, RC), mpt(O, 300, RC), mpt(O, 30, RC)], St = [mpt(O, 100, RC), mpt(O, 215, RC), mpt(O, 330, RC)], Ps = mpt(O, 280, RC);
    function onC(q) { var d = vsub(q, O); return vadd(O, vmul(d, RC / Math.hypot(d[0], d[1]))); }
    var pts = T.concat([Pc, L1, L2]).concat(Cq).concat(St).concat([Ps]);
    function act(i) { var m = selM.value; return m === 'ceva' ? i <= 3 : m === 'men' ? (i <= 2 || i === 4 || i === 5) : m === 'pto' ? (i >= 6 && i <= 9) : i >= 10; }
    function cons(i, q) { var m = selM.value; if (m === 'pto' && i >= 6 && i <= 9) return (i === 9 && cX.checked) ? q : onC(q); if (m === 'sim' && i >= 10 && i <= 12) return onC(q); if (m === 'sim' && i === 13 && !cX.checked) return onC(q); return q; }
    function draw() {
      var m = selM.value; bg(svg, VW, VH);
      lX.style.display = m === 'pto' || m === 'sim' ? '' : 'none'; lXs.textContent = m === 'pto' ? ' Το Δ ελεύθερο (όχι στον κύκλο)' : ' Το Ρ ελεύθερο (όχι στον κύκλο)';
      var A = T[0], B = T[1], C = T[2];
      if (m === 'ceva' || m === 'men') {
        if (m === 'men') { extLine(svg, B, C); extLine(svg, C, A); extLine(svg, A, B); }
        K.mk('polygon', { points: K.P(T), fill: 'rgba(242,204,143,.4)', stroke: '#23262b', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, svg);
        var D, E, F;
        if (m === 'ceva') {
          D = lineInter(A, vsub(Pc, A), B, vsub(C, B)); E = lineInter(B, vsub(Pc, B), C, vsub(A, C)); F = lineInter(C, vsub(Pc, C), A, vsub(B, A));
          if (D && E && F) { [[A, D], [B, E], [C, F]].forEach(function (s) { K.mk('line', { x1: s[0][0], y1: s[0][1], x2: s[1][0], y2: s[1][1], stroke: '#6a4c93', 'stroke-width': 1.8 }, svg); }); }
          handle(svg, Pc, 'Ρ', '#d1495b');
        } else {
          var dl = vsub(L2, L1); K.mk('line', { x1: L1[0] - dl[0] * 3, y1: L1[1] - dl[1] * 3, x2: L1[0] + dl[0] * 4, y2: L1[1] + dl[1] * 4, stroke: '#6a4c93', 'stroke-width': 2.2 }, svg);
          D = lineInter(L1, dl, B, vsub(C, B)); E = lineInter(L1, dl, C, vsub(A, C)); F = lineInter(L1, dl, A, vsub(B, A));
          handle(svg, L1, '', '#6a4c93'); handle(svg, L2, 'ε', '#6a4c93');
        }
        if (D && E && F) {
          ptL(svg, D, 'Δ', '#e07a00', 6, 16); ptL(svg, E, 'Ε', '#e07a00', 8, -4); ptL(svg, F, 'Ζ', '#e07a00', -18, -4);
          var tD = tPar(B, C, D), tE = tPar(C, A, E), tF = tPar(A, B, F), r1 = tD / (1 - tD), r2 = tE / (1 - tE), r3 = tF / (1 - tF), pr = r1 * r2 * r3;
          live.innerHTML = '<span>ΒΔ/ΔΓ = ' + K.fmt(Math.abs(r1), 3) + '</span><span>ΓΕ/ΕΑ = ' + K.fmt(Math.abs(r2), 3) + '</span><span>ΑΖ/ΖΒ = ' + K.fmt(Math.abs(r3), 3) + '</span><span style="color:#2f7a4a;border-color:#2f7a4a">γινόμενο = ' + K.fmt(Math.abs(pr), 4) + '</span>';
          K.say(inf, m === 'ceva' ? 'Θεώρημα Ceva: αν οι ΑΔ, ΒΕ, ΓΖ συντρέχουν (στο Ρ), τότε (ΒΔ/ΔΓ)·(ΓΕ/ΕΑ)·(ΑΖ/ΖΒ) = 1. Ισχύει και το αντίστροφο. Δοκίμασε το Ρ ως βαρύκεντρο: κάθε λόγος γίνεται 1. Βγάλε το Ρ έξω από το τρίγωνο: ισχύει ακόμη!' : 'Θεώρημα Μενελάου: αν μια ευθεία ε τέμνει τις ευθείες ΒΓ, ΓΑ, ΑΒ στα Δ, Ε, Ζ, τότε (ΒΔ/ΔΓ)·(ΓΕ/ΕΑ)·(ΑΖ/ΖΒ) = 1. Ίδιος τύπος με τον Ceva, αλλά εδώ τα τρία σημεία είναι ΣΥΝΕΥΘΕΙΑΚΑ, και ένα ή τρία από αυτά πέφτουν πάντα έξω από τις πλευρές.', 'ok');
        } else { live.innerHTML = '<span>παράλληλες ευθείες: δεν ορίζονται όλα τα σημεία</span>'; K.say(inf, 'Μετακίνησε λίγο τα σημεία.'); }
        [['Α', A, 8, -8], ['Β', B, -18, 6], ['Γ', C, 8, 6]].forEach(function (q) { handle(svg, q[1], q[0], null, q[2], q[3]); });
      } else if (m === 'pto') {
        if (!cX.checked) { var q3 = onC(Cq[3]); Cq[3][0] = q3[0]; Cq[3][1] = q3[1]; }
        K.mk('circle', { cx: O[0], cy: O[1], r: RC, fill: 'none', stroke: '#2e86ab', 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, svg);
        K.mk('polygon', { points: K.P(Cq), fill: 'rgba(242,204,143,.4)', stroke: '#23262b', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, svg);
        K.mk('line', { x1: Cq[0][0], y1: Cq[0][1], x2: Cq[2][0], y2: Cq[2][1], stroke: '#d1495b', 'stroke-width': 2 }, svg); K.mk('line', { x1: Cq[1][0], y1: Cq[1][1], x2: Cq[3][0], y2: Cq[3][1], stroke: '#d1495b', 'stroke-width': 2 }, svg);
        ['Α', 'Β', 'Γ', 'Δ'].forEach(function (n, i) { var d = vsub(Cq[i], O), off = vmul(d, 22 / Math.hypot(d[0], d[1])); handle(svg, Cq[i], n, i === 3 && cX.checked ? '#6a4c93' : null, off[0] - 5, off[1] + 5); });
        var a = vd(Cq[0], Cq[1]), b = vd(Cq[1], Cq[2]), c = vd(Cq[2], Cq[3]), d = vd(Cq[3], Cq[0]), p = vd(Cq[0], Cq[2]), q = vd(Cq[1], Cq[3]), L = p * q / (MU * MU), Rr = (a * c + b * d) / (MU * MU);
        live.innerHTML = '<span style="color:#d1495b;border-color:#d1495b">ΑΓ·ΒΔ = ' + K.fmt(L, 3) + '</span><span>ΑΒ·ΓΔ + ΑΔ·ΒΓ = ' + K.fmt(Rr, 3) + '</span>';
        var okP = Math.abs(L - Rr) < 0.01 * Rr; if (!okP && !cX.checked) { K.say(inf, 'Η σειρά Α, Β, Γ, Δ πάνω στον κύκλο άλλαξε, και το τετράπλευρο αυτοτέμνεται. Φέρε τις κορυφές ξανά στη σειρά.', 'warn'); return; }
        K.say(inf, okP ? 'Θεώρημα Πτολεμαίου: σε εγγεγραμμένο τετράπλευρο, το γινόμενο των διαγωνίων ισούται με το άθροισμα των γινομένων των απέναντι πλευρών. Ο Πτολεμαίος το χρησιμοποίησε για να φτιάξει τον πρώτο «πίνακα χορδών», τον πρόγονο της τριγωνομετρίας!' : 'Το Δ δεν είναι στον κύκλο: τώρα ΑΓ·ΒΔ < ΑΒ·ΓΔ + ΑΔ·ΒΓ (ανισότητα Πτολεμαίου). Η ισότητα ισχύει ΜΟΝΟ για εγγράψιμα τετράπλευρα.', Math.abs(L - Rr) < 0.01 * Rr ? 'ok' : 'warn');
      } else {
        if (!cX.checked) Ps[0] = onC(Ps)[0], Ps[1] = onC(Ps)[1];
        K.mk('circle', { cx: O[0], cy: O[1], r: RC, fill: 'none', stroke: '#2e86ab', 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, svg);
        var A2 = St[0], B2 = St[1], C2 = St[2]; extLine(svg, A2, B2); extLine(svg, B2, C2); extLine(svg, C2, A2);
        K.mk('polygon', { points: K.P(St), fill: 'rgba(242,204,143,.4)', stroke: '#23262b', 'stroke-width': 2.4 }, svg);
        var F1 = footOn(Ps, B2, C2), F2 = footOn(Ps, C2, A2), F3 = footOn(Ps, A2, B2);
        [F1, F2, F3].forEach(function (F, i) { K.mk('line', { x1: Ps[0], y1: Ps[1], x2: F[0], y2: F[1], stroke: '#e07a00', 'stroke-width': 1.4, 'stroke-dasharray': '4 3' }, svg); ptL(svg, F, ['Δ', 'Ε', 'Ζ'][i], '#e07a00', 6, 16); });
        var ar = polyArea([F1, F2, F3]) / (MU * MU), on = ar < 0.02;
        if (on) { var dd = vsub(F3, F1), LL = Math.hypot(dd[0], dd[1]); if (LL > 1) { dd = vmul(dd, 1 / LL); K.mk('line', { x1: F1[0] - dd[0] * 600, y1: F1[1] - dd[1] * 600, x2: F1[0] + dd[0] * 600, y2: F1[1] + dd[1] * 600, stroke: '#2f7a4a', 'stroke-width': 2.4 }, svg); } }
        else K.mk('polygon', { points: K.P([F1, F2, F3]), fill: 'rgba(209,73,91,.18)', stroke: '#d1495b', 'stroke-width': 1.6 }, svg);
        [['Α', A2], ['Β', B2], ['Γ', C2]].forEach(function (q) { var d = vsub(q[1], O), off = vmul(d, 22 / Math.hypot(d[0], d[1])); handle(svg, q[1], q[0], null, off[0] - 5, off[1] + 5); });
        handle(svg, Ps, 'Ρ', '#d1495b');
        live.innerHTML = '<span>εμβαδόν τριγώνου ΔΕΖ = ' + K.fmt(ar, 3) + '</span><span>' + (on ? 'Δ, Ε, Ζ συνευθειακά ✓' : 'Δ, Ε, Ζ όχι συνευθειακά') + '</span>';
        K.say(inf, on ? 'Ευθεία Simson: αν το Ρ είναι πάνω στον περιγεγραμμένο κύκλο, τα ίχνη των καθέτων του στις τρεις πλευρές είναι συνευθειακά. Σύρε το Ρ γύρω-γύρω: η πράσινη ευθεία «γυρίζει».' : 'Το Ρ δεν είναι στον περιγεγραμμένο κύκλο: τα τρία ίχνη σχηματίζουν τρίγωνο (κόκκινο). Όσο το Ρ πλησιάζει τον κύκλο, το τρίγωνο «πλακώνει». Ισχύει και το αντίστροφο!', on ? 'ok' : 'warn');
      }
    }
    dragPts(svg, pts, draw, { active: act, constrain: cons });
    selM.addEventListener('change', function () { cX.checked = false; draw(); }); cX.addEventListener('change', draw); draw();
  }
  var WHICHQ = [
    ['Τρεις ευθείες από τις κορυφές ενός τριγώνου προς τις απέναντι πλευρές: περνούν από το ίδιο σημείο;', 0, 'Ceva: ελέγχουμε αν (ΒΔ/ΔΓ)(ΓΕ/ΕΑ)(ΑΖ/ΖΒ) = 1.'],
    ['Τρία σημεία πάνω στις (προεκτάσεις των) πλευρών ενός τριγώνου: είναι συνευθειακά;', 1, 'Μενέλαος: το ίδιο γινόμενο λόγων ίσο με 1, με ένα ή τρία σημεία έξω από τις πλευρές.'],
    ['Ένα τετράπλευρο εγγεγραμμένο σε κύκλο: σχέση διαγωνίων και πλευρών;', 2, 'Πτολεμαίος: ΑΓ·ΒΔ = ΑΒ·ΓΔ + ΑΔ·ΒΓ.'],
    ['Από ένα σημείο του περιγεγραμμένου κύκλου φέρνουμε κάθετες στις πλευρές: τι ισχύει για τα ίχνη;', 3, 'Simson: τα τρία ίχνη είναι συνευθειακά.'],
    ['Περίκεντρο, βαρύκεντρο και ορθόκεντρο: τι σχέση έχουν;', 4, 'Euler: είναι συνευθειακά, με HG = 2·GO (5.3).'],
    ['Τα μέσα των πλευρών, τα ίχνη των υψών και τα μέσα των ΑΗ, ΒΗ, ΓΗ βρίσκονται σε έναν κύκλο.', 4, 'Ο κύκλος των 9 σημείων (Euler, Feuerbach), 5.3.'],
    ['Οι διάμεσοι συντρέχουν: ποιο θεώρημα το δείχνει σε μία γραμμή;', 0, 'Ceva: κάθε λόγος είναι 1 (τα σημεία είναι μέσα), άρα το γινόμενο είναι 1.'],
    ['Ορθογώνιο παραλληλόγραμμο εγγεγραμμένο σε κύκλο: εφαρμόζοντας το γνωστό θεώρημα για εγγεγραμμένα τετράπλευρα παίρνουμε το… Πυθαγόρειο!', 2, 'Πτολεμαίος σε ορθογώνιο: δ·δ = α·α + β·β.']
  ];
  function WhichApp(root) {
    var NM = ['Ceva', 'Μενέλαος', 'Πτολεμαίος', 'Simson', 'Euler'];
    var card = K.el('div', 'k4-aicard', null, root), qt = K.el('div', 'k4-aitext', '', card), opt = K.el('div', 'k4-nopt k4-solopt', null, root), nb = K.bar(root), inf = K.info(root), qi = 0, sc = [0, 0], done;
    K.btn(nb, 'Επόμενο →', null, function () { qi = (qi + 1) % WHICHQ.length; show(); });
    function show() { done = false; var Q = WHICHQ[qi]; qt.textContent = (qi + 1) + '. ' + Q[0]; K.clear(opt); NM.forEach(function (n, i) { var b = K.btn(opt, n, null, function () { if (done) return; done = true; sc[1]++; var r = i === Q[1]; if (r) sc[0]++; b.classList.add(r ? 'on' : 'bad'); K.say(inf, (r ? 'Σωστά! ' : 'Όχι. ') + Q[2] + ' Σκορ: ' + sc[0] + ' / ' + sc[1] + '.', r ? 'ok' : 'warn'); }); b.classList.add('k4-nb'); }); K.say(inf, 'Ποιο θεώρημα ταιριάζει; Σκορ: ' + sc[0] + ' / ' + sc[1] + '.'); }
    show();
  }

  /* =====================================================================
     5.7 ΠΡΟΒΛΗΜΑΤΑ ΚΑΤΑΣΚΕΥΗΣ
     ===================================================================== */
  function seg(svg, A, B, col, w, dash) { var o = { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: col || '#23262b', 'stroke-width': w || 2, 'stroke-linecap': 'round' }; if (dash) o['stroke-dasharray'] = dash; return K.mk('line', o, svg); }
  function circ(svg, C, r, col, w, dash, fill) { var o = { cx: C[0], cy: C[1], r: r, fill: fill || 'none', stroke: col || '#2e86ab', 'stroke-width': w || 1.6 }; if (dash) o['stroke-dasharray'] = dash; return K.mk('circle', o, svg); }
  var PH = ['Ανάλυση', 'Κατασκευή', 'Απόδειξη', 'Διερεύνηση'];
  function MethodApp(root) {
    var VW = 620, VH = 400;
    var b0 = K.bar(root), selP = K.el('select', null, null, K.el('label', null, 'Πρόβλημα: ', b0));
    [['aua', 'Τρίγωνο από α, υα και Â'], ['amu', 'Τρίγωνο από α, μα και υα'], ['sq', 'Τετράγωνο εγγεγραμμένο σε τρίγωνο']].forEach(function (o) { K.el('option', null, o[1], selP).value = o[0]; });
    var b1 = K.bar(root), phB = PH.map(function (n, i) { return K.btn(b1, (i + 1) + '. ' + n, null, function () { ph = i; draw(); }); });
    var sl = K.el('div', 'k4-rngs', null, root), svg = K.board(root, VW, VH, 'Οι τέσσερις φάσεις ενός προβλήματος κατασκευής'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root), ph = 0;
    var rA, rU, rM, rG, T = [[250, 90], [120, 330], [480, 330]];
    function mkSl() {
      K.clear(sl); var p = selP.value;
      rA = rng(sl, 'α (cm)', 3, 9, 0.5, 6, draw);
      if (p === 'aua') { rU = rng(sl, 'υα (cm)', 1, 7, 0.25, 4, draw); rG = rng(sl, 'Â (°)', 30, 150, 5, 60, draw); }
      else if (p === 'amu') { rM = rng(sl, 'μα (cm)', 1, 7, 0.25, 5, draw); rU = rng(sl, 'υα (cm)', 1, 7, 0.25, 4, draw); }
      else { K.clear(sl); K.el('span', null, 'Σύρε την κορυφή Α.', sl); }
    }
    function draw() {
      var p = selP.value; bg(svg, VW, VH); phB.forEach(function (b, i) { b.classList.toggle('on', i === ph); });
      var txt = '', sol = '';
      if (p === 'aua' || p === 'amu') {
        var a = +rA.value * MU, u = +rU.value * MU, y0 = 340, B = [VW / 2 - a / 2, y0], C = [VW / 2 + a / 2, y0], M = [VW / 2, y0], yL = y0 - u, S = [];
        if (p === 'aua') {
          var A = +rG.value * Math.PI / 180, R = a / (2 * Math.sin(A)), cy = y0 - (a / 2) / Math.tan(A), O = [VW / 2, cy], top = y0 - (cy - R);
          var dy = yL - cy; if (Math.abs(dy) <= R) { var dx = Math.sqrt(R * R - dy * dy); S = dx < 0.5 ? [[VW / 2, yL]] : [[VW / 2 - dx, yL], [VW / 2 + dx, yL]]; }
          S = S.filter(function (s) { return s[1] < y0 - 1; });
          var big = A < Math.PI / 2 ? 1 : 0;
          function arcP() { return 'M' + B[0] + ',' + B[1] + ' A' + R + ',' + R + ' 0 ' + big + ' 1 ' + C[0] + ',' + C[1]; }
          if (ph === 0) {
            var A0 = [VW / 2 - a * 0.15, yL]; if (S.length) A0 = S[S.length - 1];
            K.mk('polygon', { points: K.P([A0, B, C]), fill: 'rgba(242,204,143,.35)', stroke: '#23262b', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, svg);
            var Hh = [A0[0], y0]; seg(svg, A0, Hh, '#e07a00', 1.6, '4 3'); ptL(svg, A0, 'Α', '#23262b', -6, -10);
            txt = 'Υποθέτουμε ότι το τρίγωνο ΑΒΓ έχει κατασκευαστεί. Η ΒΓ = α είναι γνωστή, άρα μπορούμε να ξεκινήσουμε από αυτήν. Το Α πρέπει να ικανοποιεί ΔΥΟ συνθήκες: (1) απέχει υα από τη ΒΓ, άρα βρίσκεται σε παράλληλη προς τη ΒΓ σε απόσταση υα· (2) βλέπει τη ΒΓ υπό γωνία Â, άρα βρίσκεται σε τόξο που «χωράει» τη γωνία Â. Το Α είναι λοιπόν ΤΟΜΗ ΔΥΟ ΤΟΠΩΝ.';
          } else {
            K.mk('path', { d: arcP(), fill: 'none', stroke: '#2e86ab', 'stroke-width': 2.2 }, svg);
            seg(svg, [10, yL], [VW - 10, yL], '#6a4c93', 2, '7 4');
            if (ph >= 1) { ptL(svg, O, 'Κ', '#2e86ab', 8, 4, 3.5); seg(svg, [VW / 2, 20], [VW / 2, y0 + 30], '#c9c2b4', 1, '3 3'); }
            var show = ph === 3 ? S : S.slice(0, 1);
            show.forEach(function (s, i) { K.mk('polygon', { points: K.P([s, B, C]), fill: i ? 'rgba(46,134,171,.12)' : 'rgba(242,204,143,.45)', stroke: '#23262b', 'stroke-width': 2.2 }, svg); ptL(svg, s, i ? 'Α′' : 'Α', '#d1495b', -6, -10, 6); });
            if (ph === 1) txt = 'Βήματα: (1) Παίρνουμε ΒΓ = α. (2) Κατασκευάζουμε το τόξο ΒΓ που δέχεται γωνία Â (κέντρο Κ στη μεσοκάθετο της ΒΓ, με ΚΒΓ = 90° − Â). (3) Φέρνουμε παράλληλη προς τη ΒΓ σε απόσταση υα. (4) Το Α είναι σημείο τομής τόξου και παράλληλης.';
            if (ph === 2) txt = 'Απόδειξη: η ΒΓ = α από την κατασκευή. Το Α είναι στο τόξο, άρα η εγγεγραμμένη γωνία ΒΑΓ ισούται με Â (όλες οι εγγεγραμμένες γωνίες στο ίδιο τόξο είναι ίσες, 5.3). Το Α είναι στην παράλληλη, άρα απέχει υα από τη ΒΓ. Ικανοποιούνται και οι τρεις συνθήκες.';
            if (ph === 3) { txt = 'Διερεύνηση: η παράλληλη τέμνει το τόξο σε 2, 1 ή 0 σημεία, ανάλογα με το αν υα είναι μικρότερο, ίσο ή μεγαλύτερο από το ύψος του τόξου (υψηλότερο σημείο του). Οι δύο λύσεις είναι συμμετρικές ως προς τη μεσοκάθετο, άρα δίνουν ΙΣΑ τρίγωνα. Άλλαξε τα δεδομένα με τους δρομείς.'; sol = 'ύψος τόξου = ' + K.fmt(top / MU, 2) + ' cm · λύσεις: ' + (S.length === 2 ? '2 (ίσα τρίγωνα)' : S.length === 1 ? '1 (ισοσκελές)' : '0'); }
          }
        } else {
          var mu = +rM.value * MU, S2 = [];
          if (u < mu - 0.5) { var dx2 = Math.sqrt(mu * mu - u * u); S2 = [[M[0] - dx2, yL], [M[0] + dx2, yL]]; } else if (u <= mu + 0.5) S2 = [[M[0], yL]];
          if (ph === 0) {
            var A1 = S2.length ? S2[S2.length - 1] : [M[0] + 40, yL];
            K.mk('polygon', { points: K.P([A1, B, C]), fill: 'rgba(242,204,143,.35)', stroke: '#23262b', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, svg); seg(svg, A1, M, '#2f7a4a', 1.8, '4 3'); seg(svg, A1, [A1[0], y0], '#e07a00', 1.6, '4 3'); ptL(svg, A1, 'Α', '#23262b', -6, -10); ptL(svg, M, 'Μ', '#2f7a4a', 4, 18, 3.5);
            txt = 'Υποθέτουμε το ΑΒΓ κατασκευασμένο. Ξεκινάμε από τη ΒΓ = α και το μέσο της Μ. Τότε το Α (1) απέχει μα από το Μ, άρα είναι σε κύκλο (Μ, μα)· (2) απέχει υα από τη ΒΓ, άρα είναι σε παράλληλη. Πάλι τομή δύο τόπων.';
          } else {
            circ(svg, M, mu, '#2f7a4a', 2); seg(svg, [10, yL], [VW - 10, yL], '#6a4c93', 2, '7 4'); ptL(svg, M, 'Μ', '#2f7a4a', 4, 18, 3.5);
            (ph === 3 ? S2 : S2.slice(0, 1)).forEach(function (s, i) { K.mk('polygon', { points: K.P([s, B, C]), fill: i ? 'rgba(46,134,171,.12)' : 'rgba(242,204,143,.45)', stroke: '#23262b', 'stroke-width': 2.2 }, svg); ptL(svg, s, i ? 'Α′' : 'Α', '#d1495b', -6, -10, 6); });
            if (ph === 1) txt = 'Βήματα: (1) ΒΓ = α και μέσο Μ. (2) Κύκλος (Μ, μα). (3) Παράλληλη προς ΒΓ σε απόσταση υα. (4) Α = τομή τους.';
            if (ph === 2) txt = 'Απόδειξη: ΒΓ = α, ΑΜ = μα (ακτίνα) και το Μ είναι μέσο, άρα η ΑΜ είναι η διάμεσος. Η απόσταση του Α από τη ΒΓ είναι υα. Άρα το ΑΒΓ έχει τα ζητούμενα στοιχεία.';
            if (ph === 3) { txt = 'Διερεύνηση: η παράλληλη τέμνει τον κύκλο αν και μόνο αν υα ≤ μα (το ύψος δεν ξεπερνά ποτέ τη διάμεσο: η κάθετη είναι το συντομότερο τμήμα, 5.3). Για υα < μα δύο συμμετρικές λύσεις (ίσα τρίγωνα), για υα = μα μία (ισοσκελές), για υα > μα καμία.'; sol = 'λύσεις: ' + (S2.length === 2 ? '2 (ίσα τρίγωνα)' : S2.length === 1 ? '1 (ισοσκελές, υα = μα)' : '0 (υα > μα)'); }
          }
        }
        seg(svg, B, C, '#23262b', 3); ptL(svg, B, 'Β', '#23262b', -18, 6); ptL(svg, C, 'Γ', '#23262b', 8, 6);
      } else {
        var A = T[0], B2 = T[1], C2 = T[2];
        K.mk('polygon', { points: K.P(T), fill: 'rgba(242,204,143,.3)', stroke: '#23262b', 'stroke-width': 2.4 }, svg);
        var d = vsub(C2, B2), L = Math.hypot(d[0], d[1]), e = vmul(d, 1 / L), nn = [e[1], -e[0]]; if (vdot(nn, vsub(A, B2)) < 0) nn = vmul(nn, -1);
        var ha = vdot(vsub(A, B2), nn), pa = vdot(vsub(A, B2), e), s = L * ha / (L + ha);
        var Hs = vadd(B2, vadd(vmul(e, pa * 0.45), vmul(nn, ha * 0.45))), Dp = vadd(B2, vmul(e, pa * 0.45)), sp = ha * 0.45, Ep = vadd(Dp, vmul(e, sp)), Zp = vadd(Ep, vmul(nn, sp));
        var Z = lineInter(B2, vsub(Zp, B2), C2, vsub(A, C2));
        var Hq = Z ? vsub(Z, vmul(e, s)) : null, Ez = Z ? footOn(Z, B2, C2) : null, Dq = Hq ? footOn(Hq, B2, C2) : null;
        var bB = angAtDeg(B2, A, C2), cC = angAtDeg(C2, A, B2), ok = bB < 90 && cC < 90;
        if (ph === 0) {
          if (Hq) K.mk('polygon', { points: K.P([Dq, Ez, Z, Hq]), fill: 'rgba(46,134,171,.2)', stroke: '#2e86ab', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, svg);
          txt = 'Υποθέτουμε ότι το τετράγωνο ΔΕΖΗ έχει κατασκευαστεί (Δ, Ε στη ΒΓ, Ζ στην ΑΓ, Η στην ΑΒ). Η δυσκολία: ΤΡΕΙΣ συνθήκες ταυτόχρονα. Ιδέα: ξεχνάμε τη μία (Ζ στην ΑΓ). Τότε υπάρχουν ΑΠΕΙΡΑ τετράγωνα με πλευρά στη ΒΓ και κορυφή στην ΑΒ· όλα είναι ομοιόθετα με κέντρο το Β, άρα η κορυφή τους Ζ κινείται σε ευθεία από το Β.';
        } else {
          K.mk('polygon', { points: K.P([Dp, Ep, Zp, Hs]), fill: 'rgba(106,76,147,.12)', stroke: '#6a4c93', 'stroke-width': 1.8 }, svg); ptL(svg, Zp, 'Ζ′', '#6a4c93', 6, -6, 4);
          if (Z) { var dz = vsub(Z, B2); seg(svg, B2, vadd(B2, vmul(dz, 1.25)), '#6a4c93', 1.4, '5 4'); }
          if (Hq && ok) { K.mk('polygon', { points: K.P([Dq, Ez, Z, Hq]), fill: 'rgba(46,134,171,.3)', stroke: '#2e86ab', 'stroke-width': 2.6 }, svg); ptL(svg, Z, 'Ζ', '#d1495b', 8, -4, 6); ptL(svg, Hq, 'Η', '#2e86ab', -18, -4); ptL(svg, Dq, 'Δ', '#2e86ab', -6, 18); ptL(svg, Ez, 'Ε', '#2e86ab', -2, 18); }
          if (ph === 1) txt = 'Βήματα: (1) Παίρνουμε τυχαίο σημείο Η′ της ΑΒ και φτιάχνουμε «βοηθητικό» τετράγωνο Δ′Ε′Ζ′Η′ με πλευρά στη ΒΓ (μωβ). (2) Φέρνουμε την ευθεία ΒΖ′. (3) Η τομή της με την ΑΓ είναι το Ζ. (4) Από το Ζ φέρνουμε παράλληλη και κάθετες στη ΒΓ, και ολοκληρώνουμε το τετράγωνο.';
          if (ph === 2) txt = 'Απόδειξη: η ομοιοθεσία με κέντρο Β και λόγο ΒΖ/ΒΖ′ στέλνει το βοηθητικό τετράγωνο σε τετράγωνο (η ομοιοθεσία διατηρεί γωνίες και λόγους). Η πλευρά Δ′Ε′ μένει πάνω στη ΒΓ, το Η′ μένει πάνω στην ΑΒ (ευθείες από το κέντρο), και το Ζ′ πηγαίνει στο Ζ, που είναι στην ΑΓ.';
          if (ph === 3) { txt = 'Διερεύνηση: η ευθεία ΒΖ′ τέμνει πάντα την ΑΓ σε ένα σημείο, άρα υπάρχει μία λύση, αρκεί οι γωνίες Β̂ και Γ̂ να είναι οξείες (αλλιώς το τετράγωνο «βγαίνει» έξω από τη ΒΓ). Η πλευρά του τετραγώνου είναι αυτή που δίνει ο τύπος x = α·υα/(α + υα). Σύρε το Α και κάνε τη Β̂ αμβλεία.'; sol = 'Β̂ = ' + K.fmt(bB, 1) + '°, Γ̂ = ' + K.fmt(cC, 1) + '° · ' + (ok ? 'πλευρά x = α·υα/(α + υα) = ' + K.fmt(s / MU, 2) + ' cm' : 'καμία λύση με πλευρά πάνω στη ΒΓ'); }
        }
        handle(svg, A, 'Α', null, 8, -8); ptL(svg, B2, 'Β', '#23262b', -18, 6); ptL(svg, C2, 'Γ', '#23262b', 8, 6);
      }
      live.innerHTML = '<span>Φάση ' + (ph + 1) + ': ' + PH[ph] + '</span>' + (sol ? '<span style="color:#2f7a4a;border-color:#2f7a4a">' + sol + '</span>' : '');
      K.say(inf, txt, ph === 3 ? 'ok' : null);
    }
    dragPts(svg, T, draw, { active: function (i) { return selP.value === 'sq' && i === 0; }, constrain: function (i, q) { return [q[0], Math.min(q[1], 300)]; } });
    selP.addEventListener('change', function () { ph = 0; mkSl(); draw(); }); mkSl(); draw();
  }

  function CLocusApp(root) {
    var VW = 620, VH = 400;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Τόπος: ', b0));
    [['chord', 'Μέσο χορδής από σταθερό σημείο'], ['angle', 'Κορυφή με σταθερή βάση και γωνία'], ['tri', 'Βαρύκεντρο, ορθόκεντρο, έγκεντρο'], ['ladder', 'Η σκάλα που γλιστράει']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var b1 = K.bar(root), bPlay = K.btn(b1, '▶ Κίνηση', null, function () { play = !play; bPlay.textContent = play ? '⏸ Παύση' : '▶ Κίνηση'; if (play) loop(); });
    K.btn(b1, 'Καθάρισε ίχνος', null, function () { tr = [[], [], []]; draw(); });
    var bRev = K.btn(b1, 'Ποιος είναι ο τόπος;', null, function () { rev = !rev; draw(); });
    var sl = K.el('div', 'k4-rngs', null, root), rT = rng(sl, 'θέση', 0, 360, 1, 40, function () { addTr(); draw(); });
    var svg = K.board(root, VW, VH, 'Σύνθετοι γεωμετρικοί τόποι με ίχνος'), inf = K.info(root), play = false, rev = false, tr = [[], [], []], O = [310, 200], R = 150, P0 = [380, 160];
    var B = [200, 300], C = [440, 300];
    function state() {
      var m = selM.value, t = +rT.value * Math.PI / 180, out = {};
      if (m === 'chord') { var u = [Math.cos(t), -Math.sin(t)], X = inter({ t: 'L', k: 'line', p: P0, q: vadd(P0, u) }, { t: 'C', c: O, r: R }).map(function (z) { return z.p; }); out.X = X; out.pts = X && X.length === 2 ? [vmul(vadd(X[0], X[1]), 0.5)] : []; }
      else if (m === 'angle') { var phi = 60 * Math.PI / 180, th = 15 * Math.PI / 180 + t * (105 / 360), u1 = [Math.cos(th), -Math.sin(th)], u2 = [Math.cos(th + phi), -Math.sin(th + phi)], A = lineInter(B, u1, C, u2); if (A && A[1] > 300) A = null; out.A = A; out.u1 = u1; out.u2 = u2; out.pts = A ? [A] : []; }
      else if (m === 'tri') { var Oc = [320, 250], Rc = vd(Oc, B), A2 = mpt(Oc, -18 + 216 * (+rT.value) / 360, Rc); var T = [A2, B, C]; out.T = T; out.Oc = Oc; out.Rc = Rc; out.pts = [[(A2[0] + B[0] + C[0]) / 3, (A2[1] + B[1] + C[1]) / 3], orthoC(A2, B, C), inC(T)]; }
      else { var Lw = 300, tv = +rT.value, a = (tv <= 180 ? tv : 360 - tv) / 180 * Math.PI / 2, Q = [100, 360], X1 = [Q[0] + Lw * Math.cos(a), Q[1]], Y1 = [Q[0], Q[1] - Lw * Math.sin(a)]; out.Q = Q; out.X1 = X1; out.Y1 = Y1; out.Lw = Lw; out.pts = [vmul(vadd(X1, Y1), 0.5), vadd(vmul(X1, 2 / 3), vmul(Y1, 1 / 3))]; }
      return out;
    }
    function addTr() { var s = state(); s.pts.forEach(function (p, i) { tr[i].push(p); }); }
    var COL = ['#d1495b', '#2e86ab', '#2f7a4a'];
    function draw() {
      var m = selM.value, s = state(); bg(svg, VW, VH);
      tr.forEach(function (L, i) { L.forEach(function (p) { K.mk('circle', { cx: p[0], cy: p[1], r: 2.4, fill: COL[i], opacity: 0.55 }, svg); }); });
      var txt = '';
      if (m === 'chord') {
        circ(svg, O, R, '#23262b', 2); ptL(svg, O, 'Ο', '#23262b', 6, 16, 3.5); ptL(svg, P0, 'Ρ', '#6a4c93', 8, -6, 5);
        if (s.X && s.X.length === 2) { seg(svg, s.X[0], s.X[1], '#e07a00', 2.4); seg(svg, O, s.pts[0], '#c9c2b4', 1.4, '4 3'); rightAt(svg, s.pts[0], O, s.X[0]); ptL(svg, s.pts[0], 'Μ', COL[0], 8, -6, 6); }
        if (rev) { var Cm = vmul(vadd(O, P0), 0.5); circ(svg, Cm, vd(O, P0) / 2, COL[0], 2.2, '7 4'); }
        txt = rev ? 'Το μέσο Μ της χορδής ικανοποιεί ΟΜ ⊥ ΑΒ (η κάθετη από το κέντρο διχοτομεί τη χορδή), δηλαδή ΟΜΡ = 90°. Άρα το Μ βλέπει το σταθερό τμήμα ΟΡ υπό ορθή γωνία: ο τόπος είναι ο ΚΥΚΛΟΣ με διάμετρο ΟΡ (όταν το Ρ είναι μέσα στον κύκλο).' : 'Μια χορδή περιστρέφεται γύρω από το σταθερό σημείο Ρ. Πάτα «Κίνηση» (ή σύρε τον δρομέα) και παρακολούθησε το ίχνος του μέσου Μ. Τι σχήμα μαντεύεις;';
      } else if (m === 'angle') {
        seg(svg, B, C, '#23262b', 3); ptL(svg, B, 'Β', '#23262b', -18, 6); ptL(svg, C, 'Γ', '#23262b', 8, 6);
        if (s.A) { seg(svg, B, s.A, '#e07a00', 1.8); seg(svg, C, s.A, '#e07a00', 1.8); ptL(svg, s.A, 'Α', COL[0], -6, -10, 6); var sw = norm360(mdeg(s.A, B) - mdeg(s.A, C)); if (sw > 180) sw -= 360; arcAt(svg, s.A, mdeg(s.A, C), sw, 22, '#d1495b', 'rgba(209,73,91,.15)'); }
        if (rev) { var a = vd(B, C), Rr = a / (2 * Math.sin(Math.PI / 3)), cy = 300 - (a / 2) / Math.tan(Math.PI / 3); K.mk('path', { d: 'M' + B[0] + ',' + B[1] + ' A' + Rr + ',' + Rr + ' 0 1 1 ' + C[0] + ',' + C[1], fill: 'none', stroke: COL[0], 'stroke-width': 2.2, 'stroke-dasharray': '7 4' }, svg); K.mk('path', { d: 'M' + B[0] + ',' + B[1] + ' A' + Rr + ',' + Rr + ' 0 1 0 ' + C[0] + ',' + C[1], fill: 'none', stroke: '#c9c2b4', 'stroke-width': 1.4, 'stroke-dasharray': '4 4' }, svg); }
        txt = rev ? 'Η κορυφή Α βλέπει τη σταθερή βάση ΒΓ υπό σταθερή γωνία 60°. Ο τόπος (στο ημιεπίπεδο πάνω από τη ΒΓ) είναι ΤΟΞΟ κύκλου που διέρχεται από τα Β, Γ: όλες οι εγγεγραμμένες γωνίες στο ίδιο τόξο είναι ίσες, και αντίστροφα. Στο άλλο ημιεπίπεδο υπάρχει το συμμετρικό τόξο (γκρι).' : 'Δύο ημιευθείες από τα Β και Γ στρέφονται έτσι ώστε η γωνία τους στο Α να μένει πάντα 60°. Πάτα «Κίνηση». Πού κινείται το Α;';
      } else if (m === 'tri') {
        circ(svg, s.Oc, s.Rc, '#23262b', 1.6, '5 4'); K.mk('polygon', { points: K.P(s.T), fill: 'rgba(242,204,143,.35)', stroke: '#23262b', 'stroke-width': 2.2 }, svg);
        ptL(svg, s.T[0], 'Α', '#23262b', -6, -10, 6); ptL(svg, B, 'Β', '#23262b', -18, 6); ptL(svg, C, 'Γ', '#23262b', 8, 6);
        ['G', 'H', 'I'].forEach(function (n, i) { ptL(svg, s.pts[i], n, COL[i], 8, -6, 5); });
        if (rev) { var Mm = vmul(vadd(B, C), 0.5); circ(svg, vadd(vmul(s.Oc, 1 / 3), vmul(Mm, 2 / 3)), s.Rc / 3, COL[0], 2, '7 4'); circ(svg, [s.Oc[0], 2 * 300 - s.Oc[1]], s.Rc, COL[1], 2, '7 4'); var Nn = mpt(s.Oc, 270, s.Rc); circ(svg, Nn, vd(Nn, B), COL[2], 2, '7 4'); }
        txt = rev ? 'Το Α κινείται στον κύκλο (Β, Γ σταθερά). Βαρύκεντρο G: ΜG = ΜΑ/3, άρα το G διαγράφει κύκλο ομοιόθετο με λόγο 1/3 και κέντρο το μέσο Μ της ΒΓ (κόκκινος). Ορθόκεντρο H: διαγράφει το συμμετρικό του κύκλου ως προς τη ΒΓ (μπλε). Έγκεντρο I: διαγράφει τόξο κύκλου με κέντρο το μέσο του τόξου ΒΓ (πράσινο), γιατί ΒΙΓ = 90° + Â/2 = σταθερή.' : 'Η κορυφή Α κινείται σε κύκλο που περνά από τα Β, Γ. Τρία σημεία αφήνουν ίχνος: βαρύκεντρο G (κόκκινο), ορθόκεντρο H (μπλε), έγκεντρο I (πράσινο). Πάτα «Κίνηση». Ποιος τόπος είναι ο πιο απρόσμενος;';
      } else {
        seg(svg, s.Q, [VW - 20, s.Q[1]], '#23262b', 3); seg(svg, s.Q, [s.Q[0], 20], '#23262b', 3);
        seg(svg, s.X1, s.Y1, '#8a6524', 6); ptL(svg, s.pts[0], 'Μ', COL[0], 8, -6, 6); ptL(svg, s.pts[1], 'Σ', COL[1], 8, -6, 5);
        if (rev) { K.mk('path', { d: 'M' + (s.Q[0] + s.Lw / 2) + ',' + s.Q[1] + ' A' + s.Lw / 2 + ',' + s.Lw / 2 + ' 0 0 0 ' + s.Q[0] + ',' + (s.Q[1] - s.Lw / 2), fill: 'none', stroke: COL[0], 'stroke-width': 2.2, 'stroke-dasharray': '7 4' }, svg); seg(svg, s.Q, s.pts[0], '#c9c2b4', 1.4, '4 3'); }
        txt = rev ? 'Το μέσο Μ της σκάλας απέχει πάντα ΟΜ = μήκος/2 από τη γωνία Ο του τοίχου (η διάμεσος προς την υποτείνουσα ορθογωνίου τριγώνου ισούται με το μισό της). Ο τόπος του Μ είναι ΤΕΤΑΡΤΗΜΟΡΙΟ ΚΥΚΛΟΥ. Ένα άλλο σημείο Σ της σκάλας (μπλε) όμως διαγράφει τόξο ΕΛΛΕΙΨΗΣ! (Είναι η «έλλειψη του Λεονάρντο» ή ελλειψογράφος.)' : 'Μια σκάλα γλιστράει: η βάση της κινείται στο πάτωμα και η κορυφή της στον τοίχο. Πού κινείται το μέσο της Μ; Και ένα άλλο σημείο Σ της σκάλας;';
      }
      bRev.classList.toggle('on', rev); K.say(inf, txt, rev ? 'ok' : null);
    }
    function loop() { if (!play || !root.isConnected) return; rT.value = (+rT.value + 2) % 360; rT._o.textContent = rT.value; addTr(); draw(); setTimeout(function () { requestAnimationFrame(loop); }, 30); }
    selM.addEventListener('change', function () { tr = [[], [], []]; rev = false; draw(); }); draw();
  }
  var PROOFS5 = {"s5-1": [{"n": "Οι κατακορυφήν γωνίες είναι ίσες", "m": "Ευθεία απόδειξη", "giv": "Οι ευθείες ΑΒ και ΓΔ τέμνονται στο Ο.", "goal": "ΑΟ̂Γ = ΒΟ̂Δ", "fig": {"P": {"Α": [40, 70], "Β": [300, 190], "Γ": [110, 230], "Δ": [230, 30], "Ο": [170, 130]}, "s": "Α-Β Γ-Δ", "ang": [["Γ", "Ο", "Α", "#d1495b"], ["Δ", "Ο", "Β", "#d1495b"]]}, "st": [{"s": ["ΑΟ̂Γ + ΓΟ̂Β = 180°", "ΑΟ̂Γ = ΓΟ̂Β", "ΑΟ̂Γ + ΒΟ̂Δ = 180°"], "w": ["Οι γωνίες είναι εφεξής και οι πλευρές ΟΑ, ΟΒ είναι αντικείμενες ημιευθείες (η ΑΒ είναι ευθεία).", "Είναι κατακορυφήν.", "Το λέει το σχήμα."], "h": "Ξεκίνα από μια ευθεία: η ΑΒ σχηματίζει με την ΟΓ δύο γωνίες. Τι άθροισμα έχουν;", "ang": [["Β", "Ο", "Γ", "#2e86ab"]]}, {"s": ["ΓΟ̂Β + ΒΟ̂Δ = 180°", "ΓΟ̂Β = ΒΟ̂Δ", "ΑΟ̂Γ + ΒΟ̂Δ = 90°"], "w": ["Εφεξής γωνίες με μη κοινές πλευρές αντικείμενες ημιευθείες (η ΓΔ είναι ευθεία).", "Οι γωνίες είναι ίσες, ως κατακορυφήν.", "Οι ΑΒ και ΓΔ είναι κάθετες."], "h": "Κάνε το ίδιο με την άλλη ευθεία, τη ΓΔ, και την κοινή γωνία ΓΟ̂Β."}, {"s": ["ΑΟ̂Γ + ΓΟ̂Β = ΓΟ̂Β + ΒΟ̂Δ", "ΑΟ̂Γ = 180° − ΑΟ̂Γ", "ΓΟ̂Β = 90°"], "w": ["Ποσά ίσα με το ίδιο ποσό (180°) είναι ίσα μεταξύ τους (1η κοινή έννοια του Ευκλείδη).", "Αφαιρούμε 180° από κάθε μέλος.", "Είναι ορισμός."], "h": "Και τα δύο αθροίσματα ισούνται με 180°. Τι συμπεραίνεις για τα αθροίσματα;"}, {"s": ["ΑΟ̂Γ = ΒΟ̂Δ", "ΑΟ̂Γ = ΓΟ̂Β", "ΒΟ̂Δ = 180°"], "w": ["Αφαιρούμε από ίσα ποσά το ίδιο ποσό (ΓΟ̂Β) και τα υπόλοιπα είναι ίσα (3η κοινή έννοια).", "Είναι εφεξής.", "Οι γωνίες είναι παραπληρωματικές."], "h": "Υπάρχει ένας κοινός προσθετέος στα δύο μέλη."}], "done": "Η απόδειξη χρησιμοποιεί μόνο τον ορισμό των εφεξής παραπληρωματικών γωνιών και κοινές έννοιες. ΔΕΝ χρειάζεται το αίτημα των παραλλήλων: ισχύει και στις μη ευκλείδειες γεωμετρίες."}, {"n": "Δύο διαφορετικές ευθείες έχουν το πολύ ένα κοινό σημείο", "m": "Απαγωγή σε άτοπο", "giv": "Οι ε₁, ε₂ είναι διαφορετικές ευθείες.", "goal": "Οι ε₁, ε₂ δεν έχουν δύο (ή περισσότερα) κοινά σημεία.", "fig": {"P": {"Α": [150, 130], "_a": [20, 169], "_b": [320, 79], "_c": [20, 84.5], "_d": [320, 189.5], "Β": [250, 100]}, "s": "_a-_b _c-_d", "t": [[300, 72, "ε₁"], [300, 200, "ε₂"]], "hide": "Β"}, "st": [{"s": ["Έστω ότι οι ε₁, ε₂ έχουν δύο διαφορετικά κοινά σημεία Α και Β.", "Έστω ότι οι ε₁, ε₂ έχουν ένα κοινό σημείο Α.", "Έστω ότι οι ε₁, ε₂ είναι παράλληλες."], "w": ["Υπόθεση της απαγωγής σε άτοπο: δεχόμαστε την άρνηση του συμπεράσματος.", "Είναι το συμπέρασμα που θέλουμε.", "Είναι αξίωμα."], "h": "Στην απαγωγή σε άτοπο ξεκινάμε από το ΑΝΤΙΘΕΤΟ από αυτό που θέλουμε να δείξουμε.", "pts": "Β", "hl": "Α Β"}, {"s": ["Από τα σημεία Α και Β διέρχονται και η ε₁ και η ε₂.", "Η ευθεία ΑΒ είναι κάθετη στην ε₁.", "Το ΑΒ είναι το μέσο της ε₂."], "w": ["Τα Α, Β ανήκουν και στις δύο ευθείες (από την υπόθεση).", "Από το σχήμα.", "Από τον ορισμό του μέσου."], "h": "Πού βρίσκονται τα Α και Β;"}, {"s": ["Οι ε₁ και ε₂ συμπίπτουν.", "Οι ε₁ και ε₂ τέμνονται κάθετα.", "Οι ε₁ και ε₂ είναι παράλληλες."], "w": ["Αξίωμα: από δύο διαφορετικά σημεία διέρχεται μία ΜΟΝΟ ευθεία.", "Αίτημα των παραλλήλων.", "Ορισμός της καθετότητας."], "h": "Ποιο αξίωμα μιλά για ευθείες που περνούν από δύο σημεία;"}, {"s": ["Αυτό είναι άτοπο, γιατί οι ε₁, ε₂ είναι διαφορετικές. Άρα έχουν το πολύ ένα κοινό σημείο.", "Άρα οι ε₁, ε₂ έχουν ακριβώς δύο κοινά σημεία.", "Άρα οι ε₁, ε₂ είναι παράλληλες."], "w": ["Η υπόθεσή μας οδήγησε σε αντίφαση με τα δεδομένα, άρα είναι ψευδής.", "Από το αξίωμα.", "Από το σχήμα."], "h": "Με τι έρχεται σε αντίθεση το «συμπίπτουν»;"}], "done": "Ένα πολύ απλό θεώρημα, που στηρίζεται σε ένα μόνο αξίωμα σύνδεσης. Δες το στο δέντρο εξαρτήσεων της ενότητας!"}, {"n": "Η εξωτερική γωνία τριγώνου ισούται με το άθροισμα των δύο απέναντι εσωτερικών", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνο ΑΒΓ, η ΒΓ προεκτείνεται προς το Δ.", "goal": "ΑΓ̂Δ = Α̂ + Β̂", "fig": {"P": {"Α": [120, 50], "Β": [40, 220], "Γ": [240, 220], "Δ": [330, 220], "Ε": [296, 101]}, "s": "Α-Β Β-Γ Γ-Α Γ-Δ", "hide": "Ε", "ang": [["Δ", "Γ", "Α", "#d1495b"]]}, "st": [{"s": ["Από το Γ φέρνουμε την ΓΕ παράλληλη στην ΑΒ.", "Από το Γ φέρνουμε κάθετη στην ΑΒ.", "Φέρνουμε τη διχοτόμο της Γ̂."], "w": ["Αίτημα των παραλλήλων (μορφή Playfair): από σημείο εκτός ευθείας διέρχεται μία μόνο παράλληλη προς αυτήν.", "Κάθε γωνία έχει διχοτόμο.", "Από σημείο εκτός ευθείας άγεται κάθετη."], "h": "Χρειαζόμαστε μια βοηθητική γραμμή από το Γ που να «μεταφέρει» τις γωνίες Â και B̂ στο Γ.", "add": "Γ-Ε", "pts": "Ε"}, {"s": ["ΑΓ̂Ε = Α̂", "ΑΓ̂Ε = Β̂", "ΑΓ̂Ε + Α̂ = 180°"], "w": ["Εντός εναλλάξ γωνίες που σχηματίζουν οι παράλληλες ΑΒ, ΓΕ με την τέμνουσα ΑΓ.", "Εντός εκτός και επί τα αυτά.", "Κατακορυφήν γωνίες."], "h": "Η ΑΓ τέμνει τις παράλληλες ΑΒ και ΓΕ.", "ang": [["Ε", "Γ", "Α", "#2e86ab"], ["Γ", "Α", "Β", "#2e86ab"]]}, {"s": ["ΕΓ̂Δ = Β̂", "ΕΓ̂Δ = Α̂", "ΕΓ̂Δ = Γ̂"], "w": ["Εντός εκτός και επί τα αυτά (αντίστοιχες) γωνίες, που σχηματίζουν οι παράλληλες ΑΒ, ΓΕ με την τέμνουσα ΒΔ.", "Εντός εναλλάξ.", "Από το σχήμα."], "h": "Τώρα η τέμνουσα είναι η ΒΔ.", "ang": [["Δ", "Γ", "Ε", "#2e86ab"], ["Γ", "Β", "Α", "#2e86ab"]]}, {"s": ["ΑΓ̂Δ = ΑΓ̂Ε + ΕΓ̂Δ = Α̂ + Β̂", "ΑΓ̂Δ = Α̂ − Β̂", "ΑΓ̂Δ = 180° − Α̂"], "w": ["Η ΓΕ είναι εσωτερική της γωνίας ΑΓ̂Δ (πρόσθεση γωνιών) και αντικατάσταση από τα βήματα 2 και 3.", "Εντός εναλλάξ.", "Άθροισμα γωνιών τριγώνου."], "h": "Η εξωτερική γωνία χωρίζεται σε δύο κομμάτια από την ΓΕ."}], "done": "Η απόδειξη χρησιμοποιεί το αίτημα των παραλλήλων! Γι' αυτό στο δέντρο εξαρτήσεων το θεώρημα «πέφτει» όταν αφαιρέσουμε το Α4."}], "s5-2": [{"n": "Οι γωνίες της βάσης ισοσκελούς τριγώνου είναι ίσες", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνο ΑΒΓ με ΑΒ = ΑΓ.", "goal": "Β̂ = Γ̂", "fig": {"P": {"Α": [170, 40], "Β": [80, 220], "Γ": [260, 220], "Δ": [170, 220]}, "s": "Α-Β Β-Γ Γ-Α", "hide": "Δ", "tk": [["Α", "Β", 1], ["Α", "Γ", 1]]}, "st": [{"s": ["Φέρνουμε τη διχοτόμο ΑΔ της γωνίας Α̂.", "Φέρνουμε την ΑΔ ώστε ΑΔ = ΑΒ.", "Φέρνουμε από το Α παράλληλη στη ΒΓ."], "w": ["Κάθε γωνία έχει διχοτόμο (βοηθητική κατασκευή).", "Κάθε τμήμα έχει μέσο.", "Αίτημα των παραλλήλων."], "h": "Θέλουμε δύο τρίγωνα που να συγκρίνονται. Μια γραμμή από το Α θα χωρίσει το ΑΒΓ στα δύο.", "add": "Α-Δ", "pts": "Δ"}, {"s": ["Στα τρίγωνα ΑΒΔ και ΑΓΔ: ΑΒ = ΑΓ, ΒΑ̂Δ = ΓΑ̂Δ και ΑΔ κοινή.", "Στα τρίγωνα ΑΒΔ και ΑΓΔ: ΒΔ = ΔΓ, ΑΔ κοινή.", "Στα τρίγωνα ΑΒΔ και ΑΓΔ: Β̂ = Γ̂, ΑΔ κοινή."], "w": ["Υπόθεση, ορισμός της διχοτόμου, κοινή πλευρά.", "Το Δ είναι μέσο της ΒΓ.", "Το ζητούμενο."], "h": "Ποια στοιχεία των δύο τριγώνων ξέρουμε ήδη ότι είναι ίσα; Πρόσεξε να μη χρησιμοποιήσεις το ζητούμενο!", "hl": "Α-Β Α-Γ Α-Δ"}, {"s": ["Τα τρίγωνα ΑΒΔ και ΑΓΔ είναι ίσα.", "Τα τρίγωνα ΑΒΔ και ΑΓΔ είναι όμοια αλλά όχι ίσα.", "Τα τρίγωνα ΑΒΔ και ΑΓΔ είναι ισοσκελή."], "w": ["Κριτήριο ΠΓΠ (δύο πλευρές και η περιεχόμενη γωνία).", "Κριτήριο ΠΠΠ.", "Κριτήριο ΓΠΓ."], "h": "Δύο πλευρές και η γωνία ανάμεσά τους."}, {"s": ["Β̂ = Γ̂", "ΒΔ = ΑΔ", "ΑΔ̂Β = Β̂"], "w": ["Σε ίσα τρίγωνα, απέναντι από ίσες πλευρές (την κοινή ΑΔ) βρίσκονται ίσες γωνίες.", "Το τρίγωνο ΑΒΔ είναι ισοσκελές.", "Από το σχήμα."], "h": "Ποιες γωνίες των ίσων τριγώνων αντιστοιχούν;"}], "done": "Από την ισότητα των τριγώνων παίρνουμε δώρο και άλλα: ΒΔ = ΔΓ και ΑΔ ⊥ ΒΓ. Η διχοτόμος της κορυφής είναι και διάμεσος και ύψος!"}, {"n": "Από σημείο εκτός ευθείας άγεται μία μόνο κάθετη", "m": "Απαγωγή σε άτοπο", "giv": "Ευθεία ε και σημείο Α εκτός αυτής.", "goal": "Υπάρχει μία μόνο κάθετη από το Α στην ε.", "fig": {"P": {"Α": [170, 50], "Β": [130, 210], "Γ": [230, 210], "_a": [20, 210], "_b": [320, 210]}, "s": "_a-_b Α-Β", "t": [[305, 200, "ε"]], "hide": "Γ", "ra": [["Β", "Α", "_b"]]}, "st": [{"s": ["Έστω ότι από το Α άγονται δύο διαφορετικές κάθετες ΑΒ και ΑΓ στην ε.", "Έστω ότι από το Α δεν άγεται καμία κάθετη.", "Έστω ότι ΑΒ = ΑΓ."], "w": ["Υπόθεση της απαγωγής σε άτοπο (άρνηση του «μία μόνο»).", "Είναι το ζητούμενο.", "Από το σχήμα."], "h": "Τι είναι το αντίθετο του «μία μόνο»;", "add": "Α-Γ", "pts": "Γ", "ra": [["Γ", "Α", "_a"]]}, {"s": ["Στο τρίγωνο ΑΒΓ είναι Β̂ = 90° και Γ̂ = 90°.", "Στο τρίγωνο ΑΒΓ είναι Α̂ = 90°.", "Το τρίγωνο ΑΒΓ είναι ισόπλευρο."], "w": ["Οι ΑΒ και ΑΓ είναι κάθετες στην ε (υπόθεση).", "Ορισμός ορθογωνίου τριγώνου.", "Από το σχήμα."], "h": "Τα Β, Γ και Α σχηματίζουν τρίγωνο. Τι γωνίες έχει στα Β και Γ;"}, {"s": ["Α̂ = 180° − 90° − 90° = 0°", "Α̂ = 90°", "Α̂ = 180°"], "w": ["Το άθροισμα των γωνιών τριγώνου είναι 180°.", "Ορισμός της καθετότητας.", "Εξωτερική γωνία."], "h": "Πόσο είναι το άθροισμα των γωνιών ενός τριγώνου;"}, {"s": ["Άτοπο: μια γωνία τριγώνου δεν μπορεί να είναι 0°. Άρα η κάθετη είναι μοναδική.", "Άρα υπάρχουν ακριβώς δύο κάθετες.", "Άρα το Α είναι πάνω στην ε."], "w": ["Η υπόθεση οδήγησε σε αντίφαση, άρα είναι ψευδής.", "Από το βήμα 1.", "Ορισμός ευθείας."], "h": "Είναι δυνατόν να έχει τρίγωνο γωνία 0°;"}], "done": "Υπάρχει και απόδειξη χωρίς το άθροισμα 180° (με την εξωτερική γωνία), που ισχύει και σε γεωμετρίες χωρίς το αίτημα των παραλλήλων."}, {"n": "Αν Β̂ ≠ Γ̂, τότε ΑΒ ≠ ΑΓ", "m": "Αντιθετοαντίστροφη", "giv": "Τρίγωνο ΑΒΓ με Β̂ ≠ Γ̂.", "goal": "ΑΒ ≠ ΑΓ", "fig": {"P": {"Α": [130, 40], "Β": [60, 220], "Γ": [290, 220]}, "s": "Α-Β Β-Γ Γ-Α"}, "st": [{"s": ["Η πρόταση έχει τη μορφή «αν p τότε q» με p: «Β̂ ≠ Γ̂» και q: «ΑΒ ≠ ΑΓ».", "p: «ΑΒ ≠ ΑΓ», q: «Β̂ ≠ Γ̂».", "p: «Β̂ = Γ̂», q: «ΑΒ = ΑΓ»."], "w": ["Αναγνώριση υπόθεσης και συμπεράσματος.", "Το «αν» δείχνει το συμπέρασμα.", "Αρνούμαστε και τα δύο."], "h": "Ό,τι ακολουθεί το «αν» είναι η υπόθεση."}, {"s": ["Η αντιθετοαντίστροφη είναι: «Αν ΑΒ = ΑΓ, τότε Β̂ = Γ̂».", "«Αν Β̂ = Γ̂, τότε ΑΒ = ΑΓ».", "«Αν ΑΒ ≠ ΑΓ, τότε Β̂ ≠ Γ̂»."], "w": ["Αντιθετοαντίστροφη του «αν p τότε q» είναι το «αν όχι q τότε όχι p».", "Είναι η αντίθετη.", "Είναι η αντίστροφη."], "h": "Αντιστρέφουμε ΚΑΙ αρνούμαστε."}, {"s": ["Η αντιθετοαντίστροφη είναι αληθής: είναι το θεώρημα του ισοσκελούς τριγώνου.", "Η αντιθετοαντίστροφη είναι ψευδής.", "Η αντιθετοαντίστροφη είναι αξίωμα."], "w": ["Αποδείχθηκε στην προηγούμενη απόδειξη (ευθεία απόδειξη με ΠΓΠ).", "Υπάρχει αντιπαράδειγμα.", "Δεν αποδεικνύεται."], "h": "Μήπως την έχουμε ήδη αποδείξει;"}, {"s": ["Άρα και η αρχική πρόταση είναι αληθής: αν Β̂ ≠ Γ̂, τότε ΑΒ ≠ ΑΓ.", "Άρα η αντίστροφη είναι αληθής.", "Δεν μπορούμε να συμπεράνουμε τίποτα."], "w": ["Μια πρόταση και η αντιθετοαντίστροφή της είναι ισοδύναμες (ή και οι δύο αληθείς ή και οι δύο ψευδείς).", "Η αντίστροφη είναι πάντα ισοδύναμη.", "Χρειάζεται νέα απόδειξη."], "h": "Τι σχέση έχει μια πρόταση με την αντιθετοαντίστροφή της;"}], "done": "Η αντιθετοαντίστροφη μας γλίτωσε από νέα απόδειξη! Πρόσεξε: η ΑΝΤΙΣΤΡΟΦΗ («αν ΑΒ ≠ ΑΓ τότε B̂ ≠ Γ̂») ΔΕΝ είναι ισοδύναμη· είναι άλλο θεώρημα."}, {"n": "Ο αριθμητικός μέσος είναι μεγαλύτερος ή ίσος από τον γεωμετρικό", "m": "Ανάλυση και σύνθεση", "giv": "Τμήματα με μήκη α, β > 0.", "goal": "(α + β)/2 ≥ √(αβ)", "fig": {"P": {"Α": [40, 200], "Γ": [300, 200], "Δ": [140, 200], "Ο": [170, 200], "Ε": [140, 73.5], "Ζ": [170, 70]}, "s": "Α-Γ Δ-Ε Ο-Ζ", "semi": [["Ο", 130]], "t": [[90, 218, "α"], [220, 218, "β"], [112, 145, "√(αβ)"], [205, 115, "(α+β)/2"]]}, "st": [{"s": ["Ανάλυση: έστω ότι (α + β)/2 ≥ √(αβ). Τότε α + β ≥ 2√(αβ).", "Τότε α + β ≤ 2√(αβ).", "Τότε (α + β)² = αβ."], "w": ["Πολλαπλασιάζουμε και τα δύο μέλη με 2 > 0.", "Διαιρούμε με 2.", "Υψώνουμε στο τετράγωνο."], "h": "Στην ανάλυση ξεκινάμε από το ζητούμενο και το μετασχηματίζουμε."}, {"s": ["Τότε α − 2√(αβ) + β ≥ 0, δηλαδή (√α − √β)² ≥ 0.", "Τότε (√α + √β)² ≥ 0.", "Τότε α − β ≥ 0."], "w": ["Μεταφέρουμε όρους και αναγνωρίζουμε ταυτότητα: (√α − √β)² = α − 2√α√β + β.", "Ταυτότητα (x + y)².", "Αφαιρούμε β."], "h": "Το α είναι το τετράγωνο του √α."}, {"s": ["Η σχέση (√α − √β)² ≥ 0 είναι αληθής.", "Η σχέση είναι αληθής μόνο αν α > β.", "Η σχέση είναι ψευδής."], "w": ["Κάθε τετράγωνο πραγματικού αριθμού είναι μη αρνητικό.", "Εξαρτάται από τα α, β.", "Υπάρχει αντιπαράδειγμα."], "h": "Μπορεί ένα τετράγωνο να είναι αρνητικό;"}, {"s": ["Σύνθεση: από (√α − √β)² ≥ 0 παίρνουμε α + β ≥ 2√(αβ) και διαιρώντας με 2 το ζητούμενο.", "Αφού η τελευταία σχέση ισχύει, ισχύει και η πρώτη, χωρίς άλλο έλεγχο.", "Η απόδειξη ολοκληρώθηκε με την ανάλυση."], "w": ["Όλα τα βήματα της ανάλυσης ήταν ισοδυναμίες (⇔), άρα αντιστρέφονται.", "Αρκεί να καταλήξουμε σε αληθή σχέση.", "Η ανάλυση είναι απόδειξη."], "h": "Η ανάλυση ΔΕΝ είναι απόδειξη: πρέπει η διαδρομή να «γυρίζει» και ανάποδα."}], "done": "Η ισότητα ισχύει μόνο όταν α = β. Στο σχήμα: το ημιχόρδιο √(αβ) δεν ξεπερνά ποτέ την ακτίνα (α + β)/2!"}], "s5-3": [{"n": "Απέναντι από τη μεγαλύτερη πλευρά βρίσκεται η μεγαλύτερη γωνία", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνο ΑΒΓ με ΑΓ > ΑΒ.", "goal": "Β̂ > Γ̂", "fig": {"P": {"Α": [110, 40], "Β": [50, 220], "Γ": [310, 220], "Δ": [251.0, 166.9]}, "s": "Α-Β Β-Γ Γ-Α", "hide": "Δ"}, "st": [{"s": ["Πάνω στην ΑΓ παίρνουμε σημείο Δ με ΑΔ = ΑΒ. Επειδή ΑΓ > ΑΒ, το Δ είναι ανάμεσα στα Α και Γ.", "Προεκτείνουμε την ΑΒ κατά ΒΔ = ΑΓ.", "Φέρνουμε το ύψος ΑΔ."], "w": ["Βοηθητική κατασκευή: μεταφορά τμήματος πάνω σε ημιευθεία.", "Κάθε τρίγωνο έχει ύψος.", "Μεταφορά τμήματος."], "h": "Θέλουμε ένα ισοσκελές τρίγωνο μέσα στο ΑΒΓ. Μετέφερε την ΑΒ πάνω στην ΑΓ.", "add": "Β-Δ", "pts": "Δ", "hl": "Α-Β Α-Δ"}, {"s": ["ΑΒ̂Δ = ΑΔ̂Β", "ΑΒ̂Δ = Γ̂", "ΑΔ̂Β = 90°"], "w": ["Το τρίγωνο ΑΒΔ είναι ισοσκελές (ΑΒ = ΑΔ), άρα οι γωνίες της βάσης του είναι ίσες.", "Εντός εναλλάξ.", "Το ΑΔ είναι ύψος."], "h": "Τι είδους τρίγωνο είναι το ΑΒΔ;", "ang": [["Δ", "Β", "Α", "#2e86ab"], ["Α", "Δ", "Β", "#2e86ab"]]}, {"s": ["ΑΔ̂Β > Γ̂", "ΑΔ̂Β = Γ̂", "ΑΔ̂Β < Γ̂"], "w": ["Η ΑΔ̂Β είναι εξωτερική γωνία του τριγώνου ΒΔΓ, άρα είναι μεγαλύτερη από κάθε απέναντι εσωτερική.", "Εντός εκτός και επί τα αυτά.", "Το Δ είναι μέσο."], "h": "Κοίτα το τρίγωνο ΒΔΓ. Τι είναι η γωνία ΑΔ̂Β γι' αυτό;", "ang": [["Β", "Γ", "Α", "#d1495b"]]}, {"s": ["Β̂ > ΑΒ̂Δ", "Β̂ = ΑΒ̂Δ", "Β̂ < ΑΒ̂Δ"], "w": ["Η ΒΔ είναι εσωτερική της γωνίας Β̂ (το Δ είναι στην πλευρά ΑΓ), άρα η ΑΒ̂Δ είναι μέρος της Β̂.", "Η ΒΔ είναι διχοτόμος.", "Από το σχήμα."], "h": "Η γωνία ΑΒ̂Δ είναι «κομμάτι» της Β̂."}, {"s": ["Β̂ > ΑΒ̂Δ = ΑΔ̂Β > Γ̂, άρα Β̂ > Γ̂", "Β̂ = Γ̂", "Γ̂ > Β̂"], "w": ["Συνδυάζουμε τα βήματα 2, 3, 4 (μεταβατική ιδιότητα της ανισότητας).", "Από το βήμα 2.", "Από το σχήμα."], "h": "Βάλε τις τρεις σχέσεις σε μια αλυσίδα."}], "done": "Το αντίστροφο («απέναντι από μεγαλύτερη γωνία, μεγαλύτερη πλευρά») αποδεικνύεται με απαγωγή σε άτοπο, χρησιμοποιώντας αυτό το θεώρημα!"}, {"n": "Οι μεσοκάθετοι των πλευρών τριγώνου διέρχονται από το ίδιο σημείο", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνο ΑΒΓ.", "goal": "Οι μεσοκάθετοι των ΑΒ, ΑΓ, ΒΓ συντρέχουν.", "fig": {"P": {"Α": [130, 40], "Β": [50, 220], "Γ": [300, 220], "Κ": [90.0, 130.0], "Λ": [215.0, 130.0], "Μ": [175.0, 220.0], "Ο": [175.0, 167.8], "_k": [217.5, 186.7], "_l": [151.0, 190.5], "_m": [175.0, 136.5]}, "s": "Α-Β Β-Γ Γ-Α", "hide": "Ο Μ"}, "st": [{"s": ["Οι μεσοκάθετοι των ΑΒ και ΑΓ τέμνονται σε ένα σημείο Ο.", "Οι μεσοκάθετοι των ΑΒ και ΑΓ είναι παράλληλες.", "Οι μεσοκάθετοι των ΑΒ και ΑΓ ταυτίζονται."], "w": ["Είναι κάθετες σε δύο τεμνόμενες ευθείες (ΑΒ, ΑΓ), άρα δεν είναι παράλληλες.", "Είναι και οι δύο κάθετες στη ΒΓ.", "Από το σχήμα."], "h": "Ξεκίνα με ΔΥΟ μεσοκαθέτους. Τέμνονται;", "add": "Κ-_k Λ-_l", "pts": "Ο", "ra": [["Κ", "Β", "Ο"], ["Λ", "Α", "Ο"]]}, {"s": ["ΟΑ = ΟΒ και ΟΑ = ΟΓ", "ΟΑ = ΟΚ και ΟΑ = ΟΛ", "ΟΒ = ΒΓ"], "w": ["Κάθε σημείο της μεσοκαθέτου ενός τμήματος ισαπέχει από τα άκρα του.", "Το Ο είναι μέσο.", "Ορισμός του μέσου."], "h": "Ποια ιδιότητα έχουν τα σημεία της μεσοκαθέτου;", "hl": "Ο-Α Ο-Β Ο-Γ"}, {"s": ["ΟΒ = ΟΓ", "ΟΒ > ΟΓ", "ΟΒ = ΒΓ/2"], "w": ["Μεταβατική ιδιότητα: και τα δύο είναι ίσα με το ΟΑ.", "Το Ο είναι στη ΒΓ.", "Από το σχήμα."], "h": "Και τα ΟΒ και ΟΓ είναι ίσα με το ίδιο τμήμα."}, {"s": ["Το Ο ανήκει στη μεσοκάθετο της ΒΓ, άρα οι τρεις μεσοκάθετοι συντρέχουν.", "Το Ο είναι το μέσο της ΒΓ.", "Το Ο είναι το βαρύκεντρο."], "w": ["Αντίστροφο: κάθε σημείο που ισαπέχει από τα άκρα ενός τμήματος ανήκει στη μεσοκάθετό του.", "Ορισμός του μέσου.", "Οι διάμεσοι συντρέχουν."], "h": "Πού βρίσκονται τα σημεία που ισαπέχουν από τα Β και Γ;", "add": "Μ-_m", "pts": "Μ", "ra": [["Μ", "Γ", "Ο"]]}], "done": "Το Ο ισαπέχει από τις τρεις κορυφές: είναι το κέντρο του περιγεγραμμένου κύκλου (περίκεντρο)."}, {"n": "Η εγγεγραμμένη γωνία είναι το μισό της αντίστοιχης επίκεντρης", "m": "Ευθεία απόδειξη", "giv": "Κύκλος (Ο, ρ), διάμετρος ΑΒ και σημείο Γ του κύκλου (περίπτωση: το κέντρο είναι στη μία πλευρά της εγγεγραμμένης γωνίας).", "goal": "ΒΟ̂Γ = 2·ΒΑ̂Γ", "fig": {"P": {"Α": [70, 140], "Β": [270, 140], "Γ": [220.0, 53.4], "Ο": [170, 140]}, "s": "Α-Β Α-Γ", "c": [["Ο", 100]], "ang": [["Β", "Α", "Γ", "#d1495b"]]}, "st": [{"s": ["ΟΑ = ΟΓ, άρα το τρίγωνο ΟΑΓ είναι ισοσκελές.", "ΟΑ = ΑΓ, άρα το ΟΑΓ είναι ισόπλευρο.", "ΟΓ ⊥ ΑΒ"], "w": ["Ακτίνες του ίδιου κύκλου.", "Ορισμός ισόπλευρου.", "Από το σχήμα."], "h": "Ένωσε το Ο με το Γ. Τι είναι τα ΟΑ και ΟΓ;", "add": "Ο-Γ", "hl": "Ο-Α Ο-Γ"}, {"s": ["ΟΑ̂Γ = ΟΓ̂Α", "ΟΑ̂Γ = ΑΟ̂Γ", "ΟΓ̂Α = 90°"], "w": ["Οι γωνίες της βάσης ισοσκελούς τριγώνου είναι ίσες (5.2).", "Κατακορυφήν.", "Εγγεγραμμένη σε ημικύκλιο."], "h": "Θεώρημα του ισοσκελούς τριγώνου.", "ang": [["Γ", "Α", "Ο", "#2e86ab"], ["Ο", "Γ", "Α", "#2e86ab"]]}, {"s": ["ΒΟ̂Γ = ΟΑ̂Γ + ΟΓ̂Α", "ΒΟ̂Γ = ΟΑ̂Γ", "ΒΟ̂Γ = 180° − ΟΑ̂Γ"], "w": ["Η ΒΟ̂Γ είναι εξωτερική γωνία του τριγώνου ΟΑΓ, άρα ισούται με το άθροισμα των απέναντι εσωτερικών.", "Εντός εναλλάξ.", "Παραπληρωματικές."], "h": "Η ΒΟ̂Γ βρίσκεται «έξω» από το τρίγωνο ΟΑΓ, στην προέκταση της ΑΟ.", "ang": [["Γ", "Ο", "Β", "#e07a00"]]}, {"s": ["ΒΟ̂Γ = 2·ΟΑ̂Γ = 2·ΒΑ̂Γ", "ΒΟ̂Γ = ΒΑ̂Γ/2", "ΒΟ̂Γ = 3·ΒΑ̂Γ"], "w": ["Αντικατάσταση από το βήμα 2, και ΟΑ̂Γ = ΒΑ̂Γ (το Ο είναι πάνω στην ΑΒ).", "Αντικατάσταση.", "Από το σχήμα."], "h": "Δύο ίσοι προσθετέοι."}], "done": "Οι άλλες δύο περιπτώσεις (κέντρο μέσα ή έξω από τη γωνία) αποδεικνύονται φέρνοντας τη διάμετρο από το Α και προσθέτοντας ή αφαιρώντας δύο φορές αυτή την περίπτωση!"}, {"n": "Οι απέναντι γωνίες εγγεγραμμένου τετραπλεύρου είναι παραπληρωματικές", "m": "Ευθεία απόδειξη", "giv": "Τετράπλευρο ΑΒΓΔ εγγεγραμμένο σε κύκλο.", "goal": "Α̂ + Γ̂ = 180°", "fig": {"P": {"Α": [117.5, 44.1], "Β": [71.3, 170.9], "Γ": [222.5, 225.9], "Δ": [260.9, 82.5], "Ο": [170, 135]}, "s": "Α-Β Β-Γ Γ-Δ Δ-Α", "c": [["Ο", 105]], "ang": [["Β", "Α", "Δ", "#d1495b"], ["Δ", "Γ", "Β", "#2e86ab"]]}, "st": [{"s": ["Α̂ = ½ · (τόξο ΒΓΔ)", "Α̂ = τόξο ΒΓΔ", "Α̂ = ½ · (τόξο ΒΑΔ)"], "w": ["Η εγγεγραμμένη γωνία ισούται με το μισό του τόξου στο οποίο βαίνει.", "Επίκεντρη γωνία.", "Βαίνει στο τόξο που περιέχει το Α."], "h": "Σε ποιο τόξο βαίνει η Â; Στο τόξο που ΔΕΝ περιέχει το Α."}, {"s": ["Γ̂ = ½ · (τόξο ΔΑΒ)", "Γ̂ = ½ · (τόξο ΒΓΔ)", "Γ̂ = Α̂"], "w": ["Εγγεγραμμένη γωνία, που βαίνει στο τόξο ΔΑΒ.", "Ίδιο τόξο με την Â.", "Απέναντι γωνίες."], "h": "Τώρα το τόξο που δεν περιέχει το Γ."}, {"s": ["τόξο ΒΓΔ + τόξο ΔΑΒ = 360°", "τόξο ΒΓΔ = τόξο ΔΑΒ", "τόξο ΒΓΔ + τόξο ΔΑΒ = 180°"], "w": ["Τα δύο τόξα μαζί σχηματίζουν ολόκληρο τον κύκλο.", "Ίσες χορδές.", "Ημικύκλιο."], "h": "Τι σχηματίζουν μαζί τα δύο τόξα;"}, {"s": ["Α̂ + Γ̂ = ½ · 360° = 180°", "Α̂ + Γ̂ = 360°", "Α̂ = Γ̂ = 90°"], "w": ["Προσθέτουμε τα βήματα 1, 2 και αντικαθιστούμε από το 3.", "Άθροισμα γωνιών τετραπλεύρου.", "Εγγεγραμμένο τετράπλευρο."], "h": "Πρόσθεσε τις δύο ισότητες."}], "done": "Ισχύει και το αντίστροφο (αποδεικνύεται με απαγωγή σε άτοπο): αν οι απέναντι γωνίες είναι παραπληρωματικές, το τετράπλευρο είναι εγγράψιμο."}], "s5-4": [{"n": "Γενίκευση του Πυθαγορείου (οξεία γωνία)", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνο ΑΒΓ με Α̂ < 90°, Δ η προβολή του Β στην ΑΓ (ανάμεσα στα Α, Γ).", "goal": "α² = β² + γ² − 2β·ΑΔ", "fig": {"P": {"Α": [60, 210], "Β": [150, 50], "Γ": [310, 210], "Δ": [150.0, 210.0]}, "s": "Α-Β Β-Γ Γ-Α", "hide": "Δ", "t": [[95, 125, "γ"], [240, 125, "α"], [185, 230, "β"]]}, "st": [{"s": ["Φέρνουμε ΒΔ ⊥ ΑΓ. Στο ορθογώνιο ΒΔΓ: α² = ΒΔ² + ΔΓ².", "α² = ΑΒ² + ΑΓ²", "α² = ΒΔ² − ΔΓ²"], "w": ["Πυθαγόρειο θεώρημα στο ορθογώνιο τρίγωνο ΒΔΓ.", "Πυθαγόρειο στο ΑΒΓ.", "Ορισμός της προβολής."], "h": "Το ΑΒΓ δεν είναι ορθογώνιο, αλλά το ύψος ΒΔ δημιουργεί δύο ορθογώνια τρίγωνα.", "add": "Β-Δ", "pts": "Δ", "hl": "Β-Γ Β-Δ Δ-Γ", "ra": [["Δ", "Β", "Γ"]]}, {"s": ["ΔΓ = β − ΑΔ", "ΔΓ = β + ΑΔ", "ΔΓ = ΑΔ"], "w": ["Το Δ είναι ανάμεσα στα Α και Γ (αφαίρεση τμημάτων).", "Το Δ είναι έξω από την ΑΓ.", "Το Δ είναι μέσο."], "h": "Η ΑΓ = β χωρίζεται από το Δ σε δύο κομμάτια."}, {"s": ["ΒΔ² = γ² − ΑΔ²", "ΒΔ² = γ² + ΑΔ²", "ΒΔ = γ − ΑΔ"], "w": ["Πυθαγόρειο θεώρημα στο ορθογώνιο τρίγωνο ΑΒΔ.", "Πυθαγόρειο.", "Αφαίρεση τμημάτων."], "h": "Το άλλο ορθογώνιο τρίγωνο: ΑΒΔ, με υποτείνουσα την ΑΒ = γ.", "hl": "Α-Β Β-Δ Α-Δ"}, {"s": ["α² = γ² − ΑΔ² + (β − ΑΔ)² = β² + γ² − 2β·ΑΔ", "α² = β² + γ² + 2β·ΑΔ", "α² = β² + γ² − 2ΑΔ²"], "w": ["Αντικατάσταση των βημάτων 2, 3 στο 1 και ανάπτυξη (x − y)² = x² − 2xy + y².", "Ταυτότητα (x + y)².", "Πράξεις."], "h": "Τα −ΑΔ² και +ΑΔ² διαγράφονται."}], "done": "Όταν Â = 90°, το Δ συμπίπτει με το Α, ΑΔ = 0, και παίρνουμε το Πυθαγόρειο. Αν Â > 90°, το Δ πέφτει έξω και το πρόσημο γίνεται +."}, {"n": "Πρώτο θεώρημα διαμέσων: β² + γ² = 2μ² + α²/2", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνο ΑΒΓ, ΑΜ = μ διάμεσος, ΑΔ ύψος (το Δ ανάμεσα στα Β, Μ).", "goal": "β² + γ² = 2μ² + α²/2", "fig": {"P": {"Α": [120, 60], "Β": [50, 220], "Γ": [310, 220], "Μ": [180.0, 220.0], "Δ": [120.0, 220.0]}, "s": "Α-Β Β-Γ Γ-Α Α-Μ", "hide": "Δ", "tk": [["Β", "Μ", 1], ["Μ", "Γ", 1]]}, "st": [{"s": ["Φέρνουμε το ύψος ΑΔ. Στο τρίγωνο ΑΜΒ η γωνία ΑΜ̂Β είναι οξεία, ενώ στο ΑΜΓ η ΑΜ̂Γ είναι αμβλεία.", "Και οι δύο γωνίες στο Μ είναι ορθές.", "Το Δ συμπίπτει με το Μ."], "w": ["Το Δ πέφτει ανάμεσα στα Β και Μ, και οι ΑΜ̂Β, ΑΜ̂Γ είναι παραπληρωματικές.", "Η διάμεσος είναι ύψος.", "Ορισμός της διαμέσου."], "h": "Πού πέφτει η προβολή του Α; Από ποια πλευρά του Μ;", "add": "Α-Δ", "pts": "Δ", "ra": [["Δ", "Α", "Γ"]]}, {"s": ["γ² = μ² + (α/2)² − 2·(α/2)·ΜΔ", "γ² = μ² + (α/2)² + 2·(α/2)·ΜΔ", "γ² = μ² + (α/2)²"], "w": ["Γενίκευση του Πυθαγορείου στο ΑΜΒ (απέναντι από οξεία γωνία).", "Απέναντι από αμβλεία γωνία.", "Πυθαγόρειο."], "h": "Η πλευρά ΑΒ = γ είναι απέναντι από την οξεία ΑΜ̂Β.", "hl": "Α-Β Α-Μ Β-Μ"}, {"s": ["β² = μ² + (α/2)² + 2·(α/2)·ΜΔ", "β² = μ² + (α/2)² − 2·(α/2)·ΜΔ", "β² = μ² − (α/2)²"], "w": ["Γενίκευση του Πυθαγορείου στο ΑΜΓ (απέναντι από αμβλεία γωνία).", "Απέναντι από οξεία γωνία.", "Πυθαγόρειο."], "h": "Τώρα η πλευρά ΑΓ = β, απέναντι από την αμβλεία ΑΜ̂Γ.", "hl": "Α-Γ Α-Μ Μ-Γ"}, {"s": ["β² + γ² = 2μ² + 2·(α/2)² = 2μ² + α²/2", "β² + γ² = 2μ² + α²", "β² + γ² = μ² + α²/4"], "w": ["Προσθέτουμε κατά μέλη: οι όροι ±2·(α/2)·ΜΔ διαγράφονται.", "Πυθαγόρειο.", "Αφαίρεση κατά μέλη."], "h": "Τι γίνεται αν προσθέσεις τις δύο ισότητες;"}], "done": "Λύνοντας ως προς μ: μ² = (2β² + 2γ² − α²)/4. Έτσι υπολογίζουμε τη διάμεσο από τις πλευρές!"}, {"n": "Τεμνόμενες χορδές: ΡΑ·ΡΒ = ΡΓ·ΡΔ", "m": "Ευθεία απόδειξη", "giv": "Οι χορδές ΑΒ και ΓΔ ενός κύκλου τέμνονται στο Ρ.", "goal": "ΡΑ·ΡΒ = ΡΓ·ΡΔ", "fig": {"P": {"Α": [66.6, 92.4], "Β": [278.3, 149.1], "Γ": [150.9, 238.3], "Δ": [225.0, 34.7], "Ρ": [191.8, 125.9], "Ο": [170, 130]}, "s": "Α-Β Γ-Δ", "c": [["Ο", 110]]}, "st": [{"s": ["Θεωρούμε τα τρίγωνα ΡΑΓ και ΡΔΒ.", "Θεωρούμε τα τρίγωνα ΡΑΔ και ΡΓΒ.", "Θεωρούμε τα τρίγωνα ΟΑΒ και ΟΓΔ."], "w": ["Φέρνουμε τις χορδές ΑΓ και ΔΒ (βοηθητικές γραμμές) για να συγκρίνουμε τρίγωνα.", "Το Ο είναι κέντρο.", "Από το σχήμα."], "h": "Τα τρίγωνα πρέπει να έχουν πλευρές τα ΡΑ, ΡΓ και ΡΔ, ΡΒ.", "add": "Α-Γ Δ-Β", "hl": "Α-Γ Δ-Β"}, {"s": ["ΑΡ̂Γ = ΔΡ̂Β", "ΑΡ̂Γ = ΑΡ̂Δ", "ΑΡ̂Γ = 90°"], "w": ["Κατακορυφήν γωνίες.", "Εφεξής.", "Οι χορδές είναι κάθετες."], "h": "Οι δύο χορδές τέμνονται στο Ρ.", "ang": [["Γ", "Ρ", "Α", "#2e86ab"], ["Β", "Ρ", "Δ", "#2e86ab"]]}, {"s": ["ΡΑ̂Γ = ΡΔ̂Β", "ΡΑ̂Γ = ΡΒ̂Δ", "ΡΑ̂Γ = ΑΓ̂Ρ"], "w": ["Εγγεγραμμένες γωνίες που βαίνουν στο ίδιο τόξο ΓΒ.", "Βαίνουν στο τόξο ΑΔ.", "Ισοσκελές τρίγωνο."], "h": "Η ΒΑ̂Γ και η ΓΔ̂Β «κοιτάζουν» το ίδιο τόξο.", "ang": [["Γ", "Α", "Ρ", "#e07a00"], ["Ρ", "Δ", "Β", "#e07a00"]]}, {"s": ["Τα τρίγωνα ΡΑΓ και ΡΔΒ είναι όμοια, άρα ΡΑ/ΡΔ = ΡΓ/ΡΒ.", "Τα τρίγωνα είναι ίσα, άρα ΡΑ = ΡΔ.", "ΡΑ/ΡΓ = ΡΔ/ΡΒ"], "w": ["Κριτήριο ομοιότητας: δύο γωνίες ίσες μία προς μία· οι ομόλογες πλευρές είναι ανάλογες.", "Κριτήριο ΓΠΓ.", "Θεώρημα Θαλή."], "h": "Ποια πλευρά του ΡΑΓ αντιστοιχεί στην ΡΔ; Αυτή που βρίσκεται απέναντι από ίσες γωνίες."}, {"s": ["ΡΑ·ΡΒ = ΡΓ·ΡΔ", "ΡΑ·ΡΓ = ΡΒ·ΡΔ", "ΡΑ + ΡΒ = ΡΓ + ΡΔ"], "w": ["Σε αναλογία, το γινόμενο των άκρων ισούται με το γινόμενο των μέσων.", "Ιδιότητα αναλογιών.", "Πρόσθεση."], "h": "Χιαστί γινόμενα."}], "done": "Το γινόμενο ΡΑ·ΡΒ είναι ίδιο για ΚΑΘΕ χορδή από το Ρ: είναι η δύναμη του σημείου, ρ² − ΟΡ²."}, {"n": "Το Πυθαγόρειο θεώρημα με ομοιότητα", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνο ΑΒΓ με Α̂ = 90°, ΑΔ το ύψος.", "goal": "α² = β² + γ²", "fig": {"P": {"Α": [120.8, 93.1], "Β": [40, 220], "Γ": [320, 220], "Δ": [120.8, 220.0]}, "s": "Α-Β Β-Γ Γ-Α", "hide": "Δ", "ra": [["Α", "Β", "Γ"]], "t": [[65, 145, "γ"], [235, 145, "β"], [180, 240, "α"]]}, "st": [{"s": ["Φέρνουμε το ύψος ΑΔ. Τα τρίγωνα ΔΒΑ και ΑΒΓ είναι όμοια.", "Τα τρίγωνα ΔΒΑ και ΑΒΓ είναι ίσα.", "Τα τρίγωνα ΔΒΑ και ΔΓΑ είναι ίσα."], "w": ["Είναι ορθογώνια (στα Δ και Α) και έχουν κοινή την οξεία γωνία Β̂.", "Κριτήριο ΠΓΠ.", "Κοινή πλευρά ΑΔ."], "h": "Δύο ορθογώνια τρίγωνα με μια κοινή οξεία γωνία.", "add": "Α-Δ", "pts": "Δ", "hl": "Α-Β Β-Δ Α-Δ", "ra": [["Δ", "Α", "Γ"]]}, {"s": ["ΒΔ/ΑΒ = ΑΒ/ΒΓ, άρα γ² = α·ΒΔ", "γ = α·ΒΔ", "γ² = ΒΔ·ΔΓ"], "w": ["Λόγοι ομόλογων πλευρών όμοιων τριγώνων· γινόμενο άκρων = γινόμενο μέσων.", "Θεώρημα Θαλή.", "Ύψος ορθογωνίου."], "h": "Υποτείνουσα του ΔΒΑ είναι η ΑΒ, του ΑΒΓ η ΒΓ."}, {"s": ["Ομοίως από τα όμοια ΔΓΑ και ΑΒΓ: β² = α·ΓΔ", "β² = α·ΒΔ", "β² = ΑΔ·ΔΓ"], "w": ["Ίδιο σκεπτικό με κοινή γωνία τη Γ̂.", "Ίδια τρίγωνα με το βήμα 2.", "Ύψος ορθογωνίου."], "h": "Κάνε το ίδιο με την άλλη κάθετη πλευρά.", "hl": "Α-Γ Γ-Δ Α-Δ"}, {"s": ["β² + γ² = α·(ΒΔ + ΔΓ) = α·α = α²", "β² + γ² = 2α²", "β² + γ² = α·ΑΔ"], "w": ["Προσθέτουμε κατά μέλη· το Δ είναι ανάμεσα στα Β, Γ, άρα ΒΔ + ΔΓ = α.", "Πρόσθεση.", "Εμβαδόν."], "h": "Βγάλε κοινό παράγοντα το α."}], "done": "Μία από τις εκατοντάδες αποδείξεις του Πυθαγορείου! Στο βήμα 2 κρύβεται και η σχέση «κάθετη πλευρά² = υποτείνουσα × προβολή»."}], "s5-5": [{"n": "Εμβαδόν τριγώνου: Ε = ρ·τ", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνο ΑΒΓ με εγγεγραμμένο κύκλο (Ι, ρ) και ημιπερίμετρο τ.", "goal": "Ε = ρ·τ", "fig": {"P": {"Α": [120, 40], "Β": [40, 220], "Γ": [310, 220], "Ι": [142.6, 153.3], "Δ": [142.6, 220.0], "Ε": [188.5, 104.9], "Ζ": [81.7, 126.2]}, "s": "Α-Β Β-Γ Γ-Α", "c": [["Ι", 66.7]], "hide": "Δ Ε Ζ"}, "st": [{"s": ["ΙΔ = ΙΕ = ΙΖ = ρ, και οι ΙΔ, ΙΕ, ΙΖ είναι κάθετες στις πλευρές.", "ΙΑ = ΙΒ = ΙΓ = ρ", "Το Ι είναι το βαρύκεντρο."], "w": ["Η ακτίνα στο σημείο επαφής είναι κάθετη στην εφαπτομένη.", "Το Ι είναι περίκεντρο.", "Οι διάμεσοι συντρέχουν."], "h": "Οι πλευρές εφάπτονται στον κύκλο. Τι σχέση έχει η ακτίνα με την εφαπτομένη;", "add": "Ι-Δ Ι-Ε Ι-Ζ", "pts": "Δ Ε Ζ", "ra": [["Δ", "Ι", "Γ"], ["Ε", "Ι", "Α"], ["Ζ", "Ι", "Β"]]}, {"s": ["Ε = (ΙΒΓ) + (ΙΓΑ) + (ΙΑΒ)", "Ε = 3·(ΙΒΓ)", "Ε = (ΙΒΓ) − (ΙΓΑ)"], "w": ["Οι ΙΑ, ΙΒ, ΙΓ χωρίζουν το τρίγωνο σε τρία τρίγωνα χωρίς κοινά εσωτερικά σημεία (το Ι είναι εσωτερικό).", "Τα τρία τρίγωνα είναι ίσα.", "Από το σχήμα."], "h": "Ένωσε το Ι με τις κορυφές.", "add": "Ι-Α Ι-Β Ι-Γ"}, {"s": ["(ΙΒΓ) = ½·α·ρ, (ΙΓΑ) = ½·β·ρ, (ΙΑΒ) = ½·γ·ρ", "(ΙΒΓ) = α·ρ", "(ΙΒΓ) = ½·ΙΒ·ΙΓ"], "w": ["Εμβαδόν τριγώνου = ½·βάση·ύψος, και τα ύψη από το Ι είναι οι ακτίνες ρ.", "Εμβαδόν ορθογωνίου.", "Το ΙΒΓ είναι ορθογώνιο."], "h": "Ποιο είναι το ύψος του ΙΒΓ προς τη βάση ΒΓ;", "hl": "Ι-Δ Ι-Ε Ι-Ζ"}, {"s": ["Ε = ½·ρ·(α + β + γ) = ρ·τ", "Ε = ρ·(α + β + γ)", "Ε = ½·ρ·τ"], "w": ["Προσθέτουμε, βγάζουμε κοινό παράγοντα και α + β + γ = 2τ.", "Περίμετρος.", "Ημιπερίμετρος."], "h": "Κοινός παράγοντας ½ρ."}], "done": "Ο τύπος συνδυάζεται με τον τύπο του Ήρωνα για να βρούμε την ακτίνα: ρ = Ε/τ."}, {"n": "Τρίγωνα με κοινή βάση και κορυφές σε παράλληλη έχουν ίσα εμβαδά", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνα ΑΒΓ και Α′ΒΓ, με ΑΑ′ // ΒΓ.", "goal": "(ΑΒΓ) = (Α′ΒΓ)", "fig": {"P": {"Α": [110, 70], "Α′": [225, 70], "Β": [70, 220], "Γ": [270, 220], "_a": [30, 70], "_b": [320, 70], "Η": [110, 220], "Η′": [225, 220]}, "s": "Β-Γ Α-Β Α-Γ _a-_b", "hide": "Η Η′", "t": [[300, 62, "ε"]], "d": "Α′-Β Α′-Γ"}, "st": [{"s": ["Φέρνουμε τα ύψη ΑΗ και Α′Η′ προς τη ΒΓ.", "Φέρνουμε τις διαμέσους από τα Α και Α′.", "Φέρνουμε την ΑΑ′."], "w": ["Από σημείο εκτός ευθείας άγεται κάθετη (μοναδική, 5.2).", "Κάθε τμήμα έχει μέσο.", "Δύο σημεία ορίζουν ευθεία."], "h": "Το εμβαδόν θέλει βάση και ύψος.", "add": "Α-Η Α′-Η′", "pts": "Η Η′", "ra": [["Η", "Α", "Γ"], ["Η′", "Α′", "Γ"]]}, {"s": ["ΑΗ = Α′Η′", "ΑΗ = ΒΓ", "ΑΗ = ΑΒ"], "w": ["Το ΑΗΗ′Α′ είναι ορθογώνιο (απέναντι πλευρές ίσες)· ισοδύναμα: οι αποστάσεις δύο παράλληλων ευθειών είναι σταθερές.", "Ορισμός ύψους.", "Ισοσκελές."], "h": "Τι σχήμα σχηματίζουν τα Α, Η, Η′, Α′;", "hl": "Α-Η Α′-Η′"}, {"s": ["(ΑΒΓ) = ½·ΒΓ·ΑΗ = ½·ΒΓ·Α′Η′ = (Α′ΒΓ)", "(ΑΒΓ) = ΒΓ·ΑΗ", "(ΑΒΓ) = ½·ΑΒ·ΑΓ"], "w": ["Τύπος εμβαδού τριγώνου και αντικατάσταση από το βήμα 2.", "Εμβαδόν παραλληλογράμμου.", "Ορθογώνιο τρίγωνο."], "h": "Ίδια βάση, ίσα ύψη."}], "done": "Αυτή η ιδέα είναι το «μυστικό» της μετατροπής πολυγώνου σε ισοδύναμο τρίγωνο: σέρνουμε μια κορυφή πάνω σε παράλληλη χωρίς να αλλάξει το εμβαδόν."}, {"n": "Ο λόγος των εμβαδών όμοιων τριγώνων είναι λ²", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνα ΑΒΓ ~ Α′Β′Γ′ με λόγο ομοιότητας λ.", "goal": "(Α′Β′Γ′)/(ΑΒΓ) = λ²", "fig": {"P": {"Α": [70, 110], "Β": [30, 190], "Γ": [130, 190], "Δ": [70.0, 190.0], "Α′": [232.0, 76.0], "Β′": [168.0, 204.0], "Γ′": [328.0, 204.0], "Δ′": [232.0, 204.0]}, "s": "Α-Β Β-Γ Γ-Α Α′-Β′ Β′-Γ′ Γ′-Α′", "hide": "Δ Δ′"}, "st": [{"s": ["Β′Γ′ = λ·ΒΓ", "Β′Γ′ = λ²·ΒΓ", "Β′Γ′ = ΒΓ + λ"], "w": ["Ορισμός του λόγου ομοιότητας: οι ομόλογες πλευρές είναι ανάλογες με λόγο λ.", "Λόγος εμβαδών.", "Ορισμός."], "h": "Τι σημαίνει «λόγος ομοιότητας λ»;"}, {"s": ["Τα ύψη ΑΔ και Α′Δ′ ικανοποιούν Α′Δ′ = λ·ΑΔ.", "Α′Δ′ = ΑΔ", "Α′Δ′ = λ²·ΑΔ"], "w": ["Τα ορθογώνια ΑΒΔ και Α′Β′Δ′ είναι όμοια (Β̂ = Β̂′), με λόγο Α′Β′/ΑΒ = λ.", "Τα ύψη είναι ίσα.", "Λόγος εμβαδών."], "h": "Και τα ύψη «μεγαλώνουν» όπως οι πλευρές; Σύγκρινε τα τρίγωνα ΑΒΔ και Α′Β′Δ′.", "add": "Α-Δ Α′-Δ′", "pts": "Δ Δ′", "ra": [["Δ", "Α", "Γ"], ["Δ′", "Α′", "Γ′"]]}, {"s": ["(Α′Β′Γ′) = ½·λ·ΒΓ·λ·ΑΔ = λ²·½·ΒΓ·ΑΔ = λ²·(ΑΒΓ)", "(Α′Β′Γ′) = λ·(ΑΒΓ)", "(Α′Β′Γ′) = 2λ·(ΑΒΓ)"], "w": ["Τύπος εμβαδού τριγώνου και αντικατάσταση.", "Λόγος πλευρών.", "Δύο διαστάσεις."], "h": "Και η βάση και το ύψος πολλαπλασιάζονται επί λ."}], "done": "Γενικά, τα εμβαδά όμοιων σχημάτων έχουν λόγο λ², και οι όγκοι όμοιων στερεών λόγο λ³."}, {"n": "Εμβαδόν κανονικού πολυγώνου: Ε = ½·Π·α", "m": "Ευθεία απόδειξη", "giv": "Κανονικό ν-γωνο με πλευρά λ, περίμετρο Π = νλ, κέντρο Ο και απόστημα α.", "goal": "Ε = ½·Π·α", "fig": {"P": {"Α": [170.0, 30.0], "Β": [83.4, 80.0], "Γ": [83.4, 180.0], "Δ": [170.0, 230.0], "Ε": [256.6, 180.0], "Ζ": [256.6, 80.0], "Ο": [170, 130], "Κ": [126.7, 55.0]}, "s": "Α-Β Β-Γ Γ-Δ Δ-Ε Ε-Ζ Ζ-Α", "hide": "Κ"}, "st": [{"s": ["Ενώνοντας το κέντρο Ο με τις κορυφές, το πολύγωνο χωρίζεται σε ν ίσα ισοσκελή τρίγωνα.", "Το πολύγωνο χωρίζεται σε ν ισόπλευρα τρίγωνα.", "Το πολύγωνο χωρίζεται σε ν ορθογώνια τρίγωνα."], "w": ["ΟΑ = ΟΒ = … (ακτίνες του περιγεγραμμένου κύκλου) και ίσες πλευρές λ: κριτήριο ΠΠΠ.", "Κάθε κανονικό πολύγωνο είναι εξάγωνο.", "Το απόστημα είναι ύψος."], "h": "Ποιο σημείο ισαπέχει από όλες τις κορυφές;", "add": "Ο-Α Ο-Β Ο-Γ Ο-Δ Ο-Ε Ο-Ζ"}, {"s": ["Το εμβαδόν κάθε τριγώνου είναι ½·λ·α.", "Το εμβαδόν κάθε τριγώνου είναι λ·α.", "Το εμβαδόν κάθε τριγώνου είναι ½·λ·R."], "w": ["Το ύψος του από το Ο είναι το απόστημα α (κάθετο στη μέση της πλευράς).", "Εμβαδόν ορθογωνίου.", "Το ύψος είναι η ακτίνα R."], "h": "Ποιο είναι το ύψος του τριγώνου ΟΑΒ προς την ΑΒ;", "add": "Ο-Κ", "pts": "Κ", "hl": "Ο-Κ", "ra": [["Κ", "Ο", "Β"]]}, {"s": ["Ε = ν·½·λ·α = ½·(νλ)·α = ½·Π·α", "Ε = Π·α", "Ε = ½·ν·α"], "w": ["Προσθέτουμε τα ν ίσα εμβαδά και νλ = Π.", "Περίμετρος.", "Πλήθος τριγώνων."], "h": "Πόσα τρίγωνα έχουμε;"}], "done": "Αν ν → ∞, η περίμετρος γίνεται 2πR και το απόστημα γίνεται R: Ε = ½·2πR·R = πR². Το εμβαδόν του κύκλου!"}], "s5-6": [{"n": "Θεώρημα Ceva (ευθύ)", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνο ΑΒΓ, οι ΑΔ, ΒΕ, ΓΖ συντρέχουν στο εσωτερικό σημείο Ρ.", "goal": "(ΒΔ/ΔΓ)·(ΓΕ/ΕΑ)·(ΑΖ/ΖΒ) = 1", "fig": {"P": {"Α": [150, 30], "Β": [30, 230], "Γ": [310, 220], "Ρ": [165, 150], "Δ": [174.4, 224.8], "Ε": [222.4, 116.0], "Ζ": [97.5, 117.4]}, "s": "Α-Β Β-Γ Γ-Α Α-Δ Β-Ε Γ-Ζ"}, "st": [{"s": ["(ΑΒΔ)/(ΑΔΓ) = ΒΔ/ΔΓ και (ΡΒΔ)/(ΡΔΓ) = ΒΔ/ΔΓ", "(ΑΒΔ)/(ΑΔΓ) = ΑΒ/ΑΓ", "(ΑΒΔ) = (ΑΔΓ)"], "w": ["Τρίγωνα με το ίδιο ύψος έχουν εμβαδά ανάλογα των βάσεων.", "Θεώρημα διχοτόμου.", "Το Δ είναι μέσο."], "h": "Τα ΑΒΔ και ΑΔΓ έχουν κοινή κορυφή Α και βάσεις πάνω στη ΒΓ.", "hl": "Β-Δ Δ-Γ"}, {"s": ["(ΑΒΡ)/(ΑΓΡ) = ΒΔ/ΔΓ", "(ΑΒΡ)/(ΑΓΡ) = ΑΡ/ΡΔ", "(ΑΒΡ) = (ΑΓΡ)"], "w": ["Αφαιρούμε: αν x/y = z/w = k, τότε (x − z)/(y − w) = k (ιδιότητα αναλογιών)· (ΑΒΔ) − (ΡΒΔ) = (ΑΒΡ).", "Θεώρημα Θαλή.", "Ίσα ύψη."], "h": "Από το ΑΒΔ «βγάλε» το ΡΒΔ. Τι μένει;", "hl": "Α-Β Β-Ρ Α-Ρ"}, {"s": ["Ομοίως: ΓΕ/ΕΑ = (ΒΓΡ)/(ΒΑΡ) και ΑΖ/ΖΒ = (ΓΑΡ)/(ΓΒΡ)", "ΓΕ/ΕΑ = (ΑΒΡ)/(ΑΓΡ)", "ΓΕ/ΕΑ = 1"], "w": ["Ίδιο σκεπτικό για τις άλλες δύο ευθείες (κυκλική εναλλαγή).", "Από το βήμα 2.", "Το Ε είναι μέσο."], "h": "Κάνε την ίδια δουλειά με τη ΒΕ και τη ΓΖ."}, {"s": ["Γινόμενο = (ΑΒΡ)/(ΑΓΡ) · (ΒΓΡ)/(ΒΑΡ) · (ΓΑΡ)/(ΓΒΡ) = 1", "Γινόμενο = (ΑΒΡ)·(ΒΓΡ)·(ΓΑΡ)", "Γινόμενο = 3"], "w": ["Πολλαπλασιάζουμε· κάθε εμβαδόν εμφανίζεται μία φορά στον αριθμητή και μία στον παρονομαστή.", "Πολλαπλασιασμός.", "Τρία τρίγωνα."], "h": "(ΑΒΡ) = (ΒΑΡ): είναι το ίδιο τρίγωνο!"}], "done": "Το αντίστροφο αποδεικνύεται με απαγωγή σε άτοπο: αν το γινόμενο είναι 1, η ΓΖ περνά από το σημείο τομής των ΑΔ, ΒΕ."}, {"n": "Θεώρημα Μενελάου (ευθύ)", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνο ΑΒΓ και ευθεία ε που τέμνει τις ΑΒ, ΑΓ στα Ζ, Ε και την προέκταση της ΒΓ στο Δ.", "goal": "(ΒΔ/ΔΓ)·(ΓΕ/ΕΑ)·(ΑΖ/ΖΒ) = 1", "fig": {"P": {"Α": [150, 40], "Β": [60, 200], "Γ": [260, 200], "Δ": [320.4, 200.0], "Ε": [221.3, 143.8], "Ζ": [123.0, 87.9], "Η": [274.6, 174.0], "_a": [24.5, 32], "_b": [338, 210]}, "s": "Α-Β Β-Γ Γ-Α Γ-Δ _a-_b", "hide": "Η", "t": [[30, 45, "ε"]]}, "st": [{"s": ["Από το Γ φέρνουμε παράλληλη στην ΑΒ, που τέμνει την ε στο Η.", "Από το Γ φέρνουμε κάθετη στην ε.", "Φέρνουμε τη διάμεσο ΓΜ."], "w": ["Αίτημα των παραλλήλων (βοηθητική κατασκευή).", "Μοναδική κάθετη.", "Κάθε τμήμα έχει μέσο."], "h": "Θέλουμε «αντίγραφα» της ΑΒ που να μας δώσουν όμοια τρίγωνα με τα σημεία της ε.", "add": "Γ-Η", "pts": "Η", "hl": "Γ-Η"}, {"s": ["ΒΔ/ΔΓ = ΖΒ/ΓΗ", "ΒΔ/ΔΓ = ΑΖ/ΓΗ", "ΒΔ/ΔΓ = ΓΗ/ΖΒ"], "w": ["Τα τρίγωνα ΔΒΖ και ΔΓΗ είναι όμοια (ΓΗ // ΒΖ, κοινή γωνία στο Δ).", "Τα ΑΖΕ, ΓΗΕ είναι όμοια.", "Αντιστρέφουμε."], "h": "Κοίτα τα τρίγωνα με κορυφή το Δ.", "hl": "Δ-Β Β-Ζ Δ-Γ Γ-Η"}, {"s": ["ΓΕ/ΕΑ = ΓΗ/ΑΖ", "ΓΕ/ΕΑ = ΖΒ/ΓΗ", "ΓΕ/ΕΑ = ΑΖ/ΓΗ"], "w": ["Τα τρίγωνα ΕΓΗ και ΕΑΖ είναι όμοια (ΓΗ // ΑΖ, κατακορυφήν γωνίες στο Ε).", "Από το βήμα 2.", "Αντιστρέφουμε."], "h": "Τώρα τα τρίγωνα με κορυφή το Ε.", "hl": "Ε-Γ Γ-Η Ε-Α Α-Ζ"}, {"s": ["(ΒΔ/ΔΓ)·(ΓΕ/ΕΑ)·(ΑΖ/ΖΒ) = (ΖΒ/ΓΗ)·(ΓΗ/ΑΖ)·(ΑΖ/ΖΒ) = 1", "Το γινόμενο ισούται με ΓΗ²/ΖΒ²", "Το γινόμενο ισούται με 0"], "w": ["Αντικατάσταση από τα βήματα 2, 3 και απλοποίηση.", "Πολλαπλασιασμός.", "Τα σημεία είναι συνευθειακά."], "h": "Το ΓΗ, το ΑΖ και το ΖΒ απλοποιούνται."}], "done": "Ένα τμήμα (ΓΗ) που δεν υπάρχει στο τελικό αποτέλεσμα: η βοηθητική γραμμή «εξαφανίζεται». Είναι συνηθισμένο κόλπο στις αποδείξεις."}, {"n": "Θεώρημα Πτολεμαίου", "m": "Ευθεία απόδειξη", "giv": "Τετράπλευρο ΑΒΓΔ εγγεγραμμένο σε κύκλο.", "goal": "ΑΓ·ΒΔ = ΑΒ·ΓΔ + ΑΔ·ΒΓ", "fig": {"P": {"Α": [132.4, 26.6], "Β": [70.3, 176.5], "Γ": [240.7, 214.3], "Δ": [265.3, 75.0], "Ε": [184.6, 117.0], "_o": [170, 130]}, "s": "Α-Β Β-Γ Γ-Δ Δ-Α Α-Γ Β-Δ", "c": [["_o", 110]], "hide": "Ε"}, "st": [{"s": ["Παίρνουμε σημείο Ε στην ΑΓ ώστε ΑΒ̂Ε = ΔΒ̂Γ.", "Παίρνουμε το μέσο Ε της ΑΓ.", "Παίρνουμε το Ε ώστε ΒΕ ⊥ ΑΓ."], "w": ["Βοηθητική κατασκευή: μεταφορά γωνίας.", "Κάθε τμήμα έχει μέσο.", "Μοναδική κάθετη."], "h": "Το κλειδί: «αντιγράφουμε» τη γωνία ΔΒ̂Γ στο Β, προς την πλευρά ΒΑ.", "add": "Β-Ε", "pts": "Ε", "ang": [["Ε", "Β", "Α", "#2e86ab"], ["Γ", "Β", "Δ", "#2e86ab"]]}, {"s": ["Τα τρίγωνα ΑΒΕ και ΔΒΓ είναι όμοια, άρα ΑΕ·ΒΔ = ΑΒ·ΓΔ.", "Τα τρίγωνα ΑΒΕ και ΔΒΓ είναι ίσα.", "Τα τρίγωνα ΑΒΕ και ΑΒΔ είναι όμοια."], "w": ["ΑΒ̂Ε = ΔΒ̂Γ (κατασκευή) και ΒΑ̂Γ = ΒΔ̂Γ (εγγεγραμμένες στο τόξο ΒΓ)· ΑΕ/ΓΔ = ΑΒ/ΒΔ.", "Κριτήριο ΓΠΓ.", "Κοινή πλευρά ΑΒ."], "h": "Βρες μια δεύτερη ίση γωνία με εγγεγραμμένες γωνίες.", "hl": "Α-Β Β-Ε Α-Ε Δ-Β Β-Γ Γ-Δ"}, {"s": ["Τα τρίγωνα ΑΒΔ και ΕΒΓ είναι όμοια, άρα ΕΓ·ΒΔ = ΑΔ·ΒΓ.", "Τα τρίγωνα ΑΒΔ και ΕΒΓ είναι ίσα.", "Τα τρίγωνα ΑΔΓ και ΑΒΓ είναι όμοια."], "w": ["ΑΒ̂Δ = ΕΒ̂Γ (προσθέτουμε την ΕΒ̂Δ στις ίσες γωνίες) και ΑΔ̂Β = ΑΓ̂Β (εγγεγραμμένες στο τόξο ΑΒ)· ΕΓ/ΑΔ = ΒΓ/ΒΔ.", "Κριτήριο ΠΓΠ.", "Κοινή πλευρά ΑΓ."], "h": "Από τις ίσες γωνίες του βήματος 1, πρόσθεσε σε καθεμιά την ΕΒ̂Δ.", "hl": "Α-Β Β-Δ Α-Δ Ε-Β Β-Γ Ε-Γ"}, {"s": ["ΑΓ·ΒΔ = (ΑΕ + ΕΓ)·ΒΔ = ΑΒ·ΓΔ + ΑΔ·ΒΓ", "ΑΓ·ΒΔ = ΑΒ·ΓΔ − ΑΔ·ΒΓ", "ΑΓ·ΒΔ = ΑΒ·ΒΓ + ΓΔ·ΔΑ"], "w": ["Προσθέτουμε τα βήματα 2 και 3· το Ε είναι ανάμεσα στα Α, Γ, άρα ΑΕ + ΕΓ = ΑΓ.", "Αφαίρεση.", "Γειτονικές πλευρές."], "h": "Πρόσθεσε κατά μέλη τις δύο ισότητες."}], "done": "Η ίδια κατασκευή, για τετράπλευρο που ΔΕΝ είναι εγγράψιμο, δίνει την ανισότητα του Πτολεμαίου."}, {"n": "Ευθεία Simson", "m": "Ανάλυση και σύνθεση", "giv": "Τρίγωνο ΑΒΓ, σημείο Ρ του περιγεγραμμένου κύκλου, Δ, Ε, Ζ οι προβολές του Ρ στις ΒΓ, ΓΑ, ΑΒ.", "goal": "Τα Δ, Ε, Ζ είναι συνευθειακά.", "fig": {"P": {"Α": [217.5, 42.7], "Β": [78.2, 149.6], "Γ": [261.8, 100.4], "Ρ": [224.5, 202.8], "Δ": [201.4, 116.6], "Ε": [297.4, 146.8], "Ζ": [144.6, 98.7], "_z": [152.6, 92.6], "_e": [305.4, 157.2], "_o": [170, 125]}, "s": "Α-Β Β-Γ Γ-Α Β-_z Γ-_e", "c": [["_o", 95]], "d": "Ρ-Δ Ρ-Ε Ρ-Ζ", "ra": [["Δ", "Ρ", "Γ"], ["Ε", "Ρ", "Γ"], ["Ζ", "Ρ", "Β"]]}, "st": [{"s": ["Ανάλυση: τα Δ, Ε, Ζ είναι συνευθειακά αν ΒΔ̂Ζ = ΓΔ̂Ε.", "Αρκεί ΔΕ = ΔΖ.", "Αρκεί ΡΔ ⊥ ΕΖ."], "w": ["Τα Β, Δ, Γ είναι συνευθειακά, άρα οι ΔΖ, ΔΕ είναι αντικείμενες αν και μόνο αν οι γωνίες αυτές είναι κατακορυφήν (ίσες).", "Το Δ είναι μέσο.", "Ορισμός προβολής."], "h": "Πώς δείχνουμε ότι δύο ημιευθείες από το Δ σχηματίζουν ευθεία; Με γωνίες, πάνω στην ευθεία ΒΓ.", "ang": [["Ζ", "Δ", "Β", "#2e86ab"], ["Γ", "Δ", "Ε", "#2e86ab"]]}, {"s": ["ΒΔ̂Ζ = ΒΡ̂Ζ και ΓΔ̂Ε = ΓΡ̂Ε", "ΒΔ̂Ζ = ΒΑ̂Γ", "ΒΔ̂Ζ = 90°"], "w": ["Τα ΡΔΒΖ και ΡΔΕΓ είναι εγγράψιμα (δύο ορθές γωνίες βλέπουν τις ΡΒ, ΡΓ) και οι γωνίες βαίνουν στο ίδιο τόξο.", "Εγγεγραμμένες στον μεγάλο κύκλο.", "Το ΡΔ είναι κάθετο."], "h": "Οι ορθές γωνίες ΡΔ̂Β και ΡΖ̂Β «βλέπουν» την ΡΒ: τα Δ, Ζ είναι στον κύκλο με διάμετρο ΡΒ."}, {"s": ["ΒΡ̂Ζ = 90° − ΡΒ̂Ζ και ΓΡ̂Ε = 90° − ΡΓ̂Ε", "ΒΡ̂Ζ = ΡΒ̂Ζ", "ΒΡ̂Ζ = 180° − ΡΒ̂Ζ"], "w": ["Άθροισμα γωνιών στα ορθογώνια τρίγωνα ΡΖΒ και ΡΕΓ.", "Ισοσκελές.", "Παραπληρωματικές."], "h": "Οξείες γωνίες ορθογωνίου τριγώνου."}, {"s": ["ΡΒ̂Ζ = ΡΓ̂Ε, άρα ΒΔ̂Ζ = ΓΔ̂Ε και τα Δ, Ε, Ζ είναι συνευθειακά.", "ΡΒ̂Ζ = ΡΓ̂Β", "ΡΒ̂Ζ = 90°"], "w": ["Το ΑΒΡΓ είναι εγγεγραμμένο, άρα ΡΒ̂Α + ΡΓ̂Α = 180°· και ΡΓ̂Ε = 180° − ΡΓ̂Α (το Ε είναι στην προέκταση της ΑΓ). Σύνθεση: τα βήματα αντιστρέφονται.", "Εγγεγραμμένες στο τόξο ΡΓ.", "Ορθογώνιο."], "h": "Χρησιμοποίησε ότι το Ρ είναι πάνω στον περιγεγραμμένο κύκλο: ΑΒΡΓ εγγεγραμμένο."}], "done": "Το Ρ στον κύκλο χρησιμοποιήθηκε ΜΟΝΟ στο τελευταίο βήμα. Αν το Ρ δεν είναι στον κύκλο, η ισότητα χαλάει: γι' αυτό ισχύει και το αντίστροφο."}], "s5-7": [{"n": "Ο τόπος των μέσων των χορδών από σταθερό σημείο", "m": "Ευθεία απόδειξη", "giv": "Κύκλος (Ο, ρ) και σταθερό σημείο Ρ στο εσωτερικό του. Η χορδή ΑΒ διέρχεται από το Ρ, Μ το μέσο της.", "goal": "Το Μ ανήκει στον κύκλο με διάμετρο ΟΡ (και αντίστροφα).", "fig": {"P": {"Α": [97.0, 46.0], "Β": [264.0, 115.3], "Ο": [160, 130], "Ρ": [215, 95], "Μ": [180.5, 80.7], "Κ": [187.5, 112.5]}, "s": "Α-Β", "c": [["Ο", 105]], "hide": "Κ"}, "st": [{"s": ["ΟΜ ⊥ ΑΒ", "ΟΜ = ΜΡ", "ΟΜ // ΑΒ"], "w": ["Το ΟΑΒ είναι ισοσκελές (ΟΑ = ΟΒ ακτίνες), άρα η διάμεσος ΟΜ είναι και ύψος.", "Το Μ είναι μέσο.", "Αίτημα των παραλλήλων."], "h": "Ένωσε το Ο με τα Α, Β, Μ. Τι τρίγωνο είναι το ΟΑΒ;", "add": "Ο-Μ Ο-Α Ο-Β", "ra": [["Μ", "Ο", "Β"]]}, {"s": ["ΟΜ̂Ρ = 90°", "ΟΜ̂Ρ = 45°", "ΜΟ̂Ρ = 90°"], "w": ["Η ΜΡ βρίσκεται πάνω στη χορδή ΑΒ (το Ρ είναι στην ΑΒ).", "Ισοσκελές ορθογώνιο.", "Από το σχήμα."], "h": "Το Ρ είναι πάνω στη χορδή.", "add": "Ο-Ρ"}, {"s": ["Το Μ βλέπει το σταθερό τμήμα ΟΡ υπό ορθή γωνία, άρα ανήκει στον κύκλο με διάμετρο ΟΡ.", "Το Μ ανήκει στη μεσοκάθετο του ΟΡ.", "Το Μ ανήκει στον κύκλο (Ο, ρ)."], "w": ["Ο τόπος των σημείων που βλέπουν τμήμα υπό ορθή γωνία είναι ο κύκλος με διάμετρο το τμήμα (εγγεγραμμένη σε ημικύκλιο).", "Ισαπέχει από τα Ο, Ρ.", "Ακτίνα."], "h": "Ποιος είναι ο τόπος των σημείων Μ με ΟΜ̂Ρ = 90°;", "pts": "Κ"}, {"s": ["Αντίστροφα: αν Μ είναι σημείο του κύκλου διαμέτρου ΟΡ, η χορδή από το Ρ κάθετη στην ΟΜ έχει μέσο το Μ.", "Δεν χρειάζεται αντίστροφο.", "Αντίστροφα: κάθε σημείο του κύκλου (Ο, ρ) είναι μέσο χορδής."], "w": ["Η κάθετη από το κέντρο σε μια χορδή τη διχοτομεί. Άρα όλος ο κύκλος είναι ο τόπος.", "Το ευθύ αρκεί.", "Ορισμός."], "h": "Σε έναν τόπο πρέπει να δείξουμε ΚΑΙ ότι κάθε σημείο του σχήματος είναι πράγματι θέση του Μ."}], "circ2": [[187.5, 112.5], 32.6], "done": "Δύο κατευθύνσεις: κάθε θέση του Μ είναι στον κύκλο, και κάθε σημείο του κύκλου είναι θέση του Μ. Αυτή είναι η πλήρης απόδειξη ενός τόπου."}, {"n": "Το μέσο της σκάλας που γλιστράει", "m": "Ευθεία απόδειξη", "giv": "Τμήμα ΧΥ σταθερού μήκους ℓ, με Χ στον ημιάξονα Οx και Υ στον ημιάξονα Οy (ΟΧ ⊥ ΟΥ). Μ το μέσο του ΧΥ.", "goal": "Το Μ κινείται σε τεταρτημόριο κύκλου (Ο, ℓ/2).", "fig": {"P": {"Ο": [60, 230], "Χ": [201.6, 230], "Υ": [60, 48.8], "Μ": [130.8, 139.4], "_x": [330, 230], "_y": [60, 20]}, "s": "Ο-_x Ο-_y Χ-Υ", "ra": [["Ο", "_x", "_y"]]}, "st": [{"s": ["Το τρίγωνο ΧΟΥ είναι ορθογώνιο στο Ο, με υποτείνουσα ΧΥ = ℓ.", "Το τρίγωνο ΧΟΥ είναι ισοσκελές.", "Το τρίγωνο ΧΟΥ είναι ισόπλευρο."], "w": ["Ο τοίχος είναι κάθετος στο πάτωμα (ΟΧ ⊥ ΟΥ).", "ΟΧ = ΟΥ.", "Τρεις ίσες πλευρές."], "h": "Ποια γωνία του ΧΟΥ ξέρουμε;"}, {"s": ["ΟΜ = ΧΥ/2 = ℓ/2", "ΟΜ = ℓ", "ΟΜ = ΟΧ"], "w": ["Η διάμεσος προς την υποτείνουσα ορθογωνίου τριγώνου ισούται με το μισό της (το Μ είναι το περίκεντρο).", "Ακτίνα.", "Ισοσκελές."], "h": "Τι ξέρουμε για τη διάμεσο προς την υποτείνουσα;", "add": "Ο-Μ", "hl": "Ο-Μ"}, {"s": ["Το Μ ανήκει στον κύκλο (Ο, ℓ/2), στο μέρος του πρώτου τεταρτημορίου.", "Το Μ ανήκει σε ευθεία.", "Το Μ ανήκει στη διχοτόμο της γωνίας xΟ̂y."], "w": ["Σταθερή απόσταση από σταθερό σημείο: ορισμός του κύκλου. Τα Χ, Υ είναι στους θετικούς ημιάξονες.", "Ορισμός ευθείας.", "Ισαπέχει από τους άξονες."], "h": "Τι είναι το σύνολο των σημείων που απέχουν σταθερή απόσταση από το Ο;"}, {"s": ["Αντίστροφα: για κάθε σημείο Μ του τεταρτημορίου, ο κύκλος (Μ, ℓ/2) τέμνει τους ημιάξονες σε Χ, Υ με ΧΥ = ℓ.", "Δεν υπάρχει αντίστροφο.", "Αντίστροφα: κάθε σημείο του κύκλου (Ο, ℓ) είναι θέση του Μ."], "w": ["Τα Χ, Υ, Ο είναι στον κύκλο (Μ, ΜΟ) και η γωνία ΧΟ̂Υ = 90° βλέπει τη ΧΥ ως διάμετρο.", "Το ευθύ αρκεί.", "Ακτίνα ℓ."], "h": "Δείξε ότι ΚΑΘΕ σημείο του τεταρτημορίου «πιάνεται» από τη σκάλα."}], "arc2": [[60, 230], 115.0], "done": "Ένα σημείο της σκάλας που ΔΕΝ είναι το μέσο διαγράφει τόξο έλλειψης· μπορείς να το δεις στο εργαστήριο «Τόποι με ίχνος»."}, {"n": "Η κατασκευή του εγγεγραμμένου τετραγώνου είναι σωστή", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνο ΑΒΓ με οξείες Β̂, Γ̂. Βοηθητικό τετράγωνο Δ′Ε′Ζ′Η′ (Δ′, Ε′ στη ΒΓ, Η′ στην ΑΒ). Η ΒΖ′ τέμνει την ΑΓ στο Ζ.", "goal": "Το ΔΕΖΗ (με Ζ στην ΑΓ) είναι τετράγωνο με Δ, Ε στη ΒΓ και Η στην ΑΒ.", "fig": {"P": {"Α": [150, 40], "Β": [30, 230], "Γ": [320, 230], "Δ′": [84.0, 230], "Ε′": [169.5, 230], "Ζ′": [169.5, 144.5], "Η′": [84.0, 144.5], "Ζ": [217.3, 115.2], "Η": [102.5, 115.2], "Δ": [102.5, 230], "Ε": [217.3, 230]}, "s": "Α-Β Β-Γ Γ-Α Δ′-Ε′ Ε′-Ζ′ Ζ′-Η′ Η′-Δ′", "d": "Β-Ζ", "hide": "Η Δ Ε"}, "st": [{"s": ["Θεωρούμε την ομοιοθεσία με κέντρο Β και λόγο λ = ΒΖ/ΒΖ′, που στέλνει το Ζ′ στο Ζ.", "Θεωρούμε τη συμμετρία ως προς την ΑΒ.", "Θεωρούμε την ομοιοθεσία με κέντρο Α."], "w": ["Τα Β, Ζ′, Ζ είναι συνευθειακά (από την κατασκευή).", "Η ΑΒ είναι άξονας.", "Το Α είναι κορυφή."], "h": "Ποιο σημείο είναι κοινό σε όλες τις «μεγεθύνσεις» του βοηθητικού τετραγώνου;"}, {"s": ["Η εικόνα του Δ′Ε′Ζ′Η′ είναι τετράγωνο ΔΕΖΗ.", "Η εικόνα είναι ορθογώνιο, όχι κατ' ανάγκη τετράγωνο.", "Η εικόνα είναι ίση με το Δ′Ε′Ζ′Η′."], "w": ["Η ομοιοθεσία διατηρεί τις γωνίες και πολλαπλασιάζει όλα τα μήκη με λ.", "Αλλάζουν τα μήκη.", "Η ομοιοθεσία είναι ισομετρία."], "h": "Τι διατηρεί μια ομοιοθεσία;", "add": "Δ-Ε Ε-Ζ Ζ-Η Η-Δ", "pts": "Η Δ Ε"}, {"s": ["Τα Δ, Ε είναι στη ΒΓ και το Η στην ΑΒ.", "Τα Δ, Ε είναι στην ΑΓ.", "Το Η είναι στην ΑΓ."], "w": ["Οι ευθείες ΒΓ και ΒΑ περνούν από το κέντρο Β, άρα μένουν αμετάβλητες στην ομοιοθεσία.", "Η ΑΓ είναι αμετάβλητη.", "Το Ζ είναι στην ΑΓ."], "h": "Πού πηγαίνει ένα σημείο μιας ευθείας που περνά από το κέντρο;", "hl": "Δ-Ε Η-Β"}, {"s": ["Το Ζ είναι στην ΑΓ, άρα το ΔΕΖΗ ικανοποιεί όλες τις συνθήκες.", "Το Ζ είναι στην ΑΒ.", "Το Ζ είναι το μέσο της ΑΓ."], "w": ["Το Ζ ορίστηκε ως τομή της ΒΖ′ με την ΑΓ.", "Από το σχήμα.", "Ορισμός μέσου."], "h": "Πώς ορίσαμε το Ζ;", "hl": "Ζ-Γ"}], "done": "Η απόδειξη μιας κατασκευής ελέγχει μία-μία ΟΛΕΣ τις συνθήκες του προβλήματος. Μετά ακολουθεί η διερεύνηση: εδώ, μία λύση όταν οι B̂, Γ̂ είναι οξείες."}]};

  /* =====================================================================
     ΚΕΦ. 5 · ΑΠΟΔΕΙΞΕΙΣ ΒΗΜΑ ΒΗΜΑ (επιλογή ισχυρισμού και αιτιολόγησης)
     ===================================================================== */
  var PF_COL = { 'Ευθεία απόδειξη': '#2e86ab', 'Απαγωγή σε άτοπο': '#d1495b', 'Αντιθετοαντίστροφη': '#6a4c93', 'Ανάλυση και σύνθεση': '#2f7a4a' };
  function pfShuffle(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); for (var j = n - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)), t = a[j]; a[j] = a[r]; a[r] = t; } return a; }
  function pfToks(s) { return s ? s.split(/\s+/).filter(Boolean).map(function (t) { return t.split('-'); }) : []; }
  function ProofApp(root) {
    var set = PROOFS5[root.getAttribute('data-set')] || [], VW = 360, VH = 260;
    if (!set.length) return;
    var b0 = K.bar(root), selP = K.el('select', null, null, K.el('label', null, 'Απόδειξη: ', b0));
    set.forEach(function (p, i) { K.el('option', null, (i + 1) + '. ' + p.n, selP).value = i; });
    var head = K.el('div', 'k5-pfhead', null, root), wrap = K.el('div', 'k5-pfwrap', null, root);
    var figBox = K.el('div', 'k5-pffig', null, wrap), svg = K.board(figBox, VW, VH, 'Σχήμα της απόδειξης'), right = K.el('div', 'k5-pfright', null, wrap);
    var tbl = K.el('table', 'k4-twocol k5-pftbl', null, right), qbox = K.el('div', 'k5-pfq', null, right), opt = K.el('div', 'k4-nopt', null, right);
    var b1 = K.bar(root), inf = K.info(root);
    var bHint = K.btn(b1, '💡 Υπόδειξη', null, function () { if (k < pr.st.length) { nh++; K.say(inf, pr.st[k].h || 'Σκέψου τι μας δίνουν τα δεδομένα.', null); } });
    K.btn(b1, '↺ Από την αρχή', null, function () { start(+selP.value); });
    var bNext = K.btn(b1, 'Επόμενη απόδειξη →', null, function () { var n = (+selP.value + 1) % set.length; selP.value = n; start(n); });
    var pr, k, phase, ord, errs, nh, wrongHere;
    function start(i) { pr = set[i]; k = 0; phase = 'claim'; errs = 0; nh = 0; wrongHere = 0; ord = pfShuffle(pr.st[0].s.length);
      K.clear(head); var m = K.el('span', 'k5-pfm', pr.m, head); m.style.background = PF_COL[pr.m] || '#555';
      K.el('div', 'k5-pfst', pr.n, head);
      var gv = K.el('div', 'k5-pfgv', null, head); gv.innerHTML = '<b>Δεδομένα:</b> ' + pr.giv + '<br><b>Ζητούμενο:</b> ' + pr.goal;
      bNext.style.display = 'none'; bHint.style.display = ''; K.say(inf, 'Διάλεξε το πρώτο βήμα του συλλογισμού. Κάθε βήμα έχει δύο μέρη: τον ισχυρισμό και την αιτιολόγησή του.'); render(); }
    function shown(name) { var f = pr.fig; if (!f.hide || f.hide.split(' ').indexOf(name) < 0) return true; for (var i = 0; i < k; i++) if (pr.st[i].pts && pr.st[i].pts.split(' ').indexOf(name) >= 0) return true; return false; }
    function drawFig() {
      var f = pr.fig, P = f.P; bg(svg, VW, VH); if (!f) return;
      function pt(n) { return P[n]; }
      (f.c || []).forEach(function (c) { K.mk('circle', { cx: P[c[0]][0], cy: P[c[0]][1], r: c[1], fill: 'none', stroke: '#2e86ab', 'stroke-width': 1.6 }, svg); });
      (f.semi || []).forEach(function (c) { var O = P[c[0]], r = c[1]; K.mk('path', { d: 'M' + (O[0] - r) + ',' + O[1] + ' A' + r + ',' + r + ' 0 0 1 ' + (O[0] + r) + ',' + O[1], fill: 'none', stroke: '#2e86ab', 'stroke-width': 1.6 }, svg); });
      (f.pl || []).forEach(function (q) { var o = { points: K.P(q[0]), fill: q[3] || 'none', stroke: q[1] || '#23262b', 'stroke-width': q[2] || 2.2, 'stroke-linejoin': 'round' }; K.mk(q[3] ? 'polygon' : 'polyline', o, svg); });
      for (var ip = 0; ip < k; ip++) (pr.st[ip].pl || []).forEach(function (q) { K.mk('polyline', { points: K.P(q[0]), fill: 'none', stroke: q[1] || '#6a4c93', 'stroke-width': q[2] || 2.2, 'stroke-linejoin': 'round' }, svg); });
      var fin = k >= pr.st.length;
      if (fin && pr.circ2) K.mk('circle', { cx: pr.circ2[0][0], cy: pr.circ2[0][1], r: pr.circ2[1], fill: 'none', stroke: '#d1495b', 'stroke-width': 2.2, 'stroke-dasharray': '7 4' }, svg);
      if (fin && pr.arc2) { var Q = pr.arc2[0], r2 = pr.arc2[1]; K.mk('path', { d: 'M' + (Q[0] + r2) + ',' + Q[1] + ' A' + r2 + ',' + r2 + ' 0 0 0 ' + Q[0] + ',' + (Q[1] - r2), fill: 'none', stroke: '#d1495b', 'stroke-width': 2.2, 'stroke-dasharray': '7 4' }, svg); }
      var angs = (f.ang || []).slice(), ras = (f.ra || []).slice();
      for (var i = 0; i < k; i++) { (pr.st[i].ang || []).forEach(function (a) { angs.push(a); }); (pr.st[i].ra || []).forEach(function (a) { ras.push(a); }); }
      angs.forEach(function (a) { var V = pt(a[1]), A = pt(a[0]), B = pt(a[2]); if (!V || !A || !B) return; var s = norm360(mdeg(V, B) - mdeg(V, A)); if (s > 180) s -= 360; arcAt(svg, V, mdeg(V, A), s, 20, a[3] || '#d1495b', (a[3] === '#2e86ab' ? 'rgba(46,134,171,.18)' : a[3] === '#e07a00' ? 'rgba(224,122,0,.18)' : 'rgba(209,73,91,.18)')); });
      pfToks(f.d).forEach(function (s) { K.mk('line', { x1: pt(s[0])[0], y1: pt(s[0])[1], x2: pt(s[1])[0], y2: pt(s[1])[1], stroke: '#8a8478', 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }, svg); });
      pfToks(f.s).forEach(function (s) { K.mk('line', { x1: pt(s[0])[0], y1: pt(s[0])[1], x2: pt(s[1])[0], y2: pt(s[1])[1], stroke: '#23262b', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, svg); });
      for (i = 0; i < k; i++) pfToks(pr.st[i].add).forEach(function (s) { K.mk('line', { x1: pt(s[0])[0], y1: pt(s[0])[1], x2: pt(s[1])[0], y2: pt(s[1])[1], stroke: '#6a4c93', 'stroke-width': 2, 'stroke-dasharray': '6 3' }, svg); });
      if (k > 0 && !fin) pfToks(pr.st[k - 1].hl).forEach(function (s) { if (s.length < 2) return; K.mk('line', { x1: pt(s[0])[0], y1: pt(s[0])[1], x2: pt(s[1])[0], y2: pt(s[1])[1], stroke: '#e07a00', 'stroke-width': 4.5, 'stroke-linecap': 'round', opacity: 0.75 }, svg); });
      (f.tk || []).forEach(function (t) { tickSeg(svg, pt(t[0]), pt(t[1]), t[2], '#d1495b'); });
      ras.forEach(function (r) { if (pt(r[0]) && pt(r[1]) && pt(r[2])) rightAt(svg, pt(r[0]), pt(r[1]), pt(r[2])); });
      var names = Object.keys(P).filter(function (n) { return n.charAt(0) !== '_' && shown(n); }), cx = 0, cy = 0;
      names.forEach(function (n) { cx += P[n][0]; cy += P[n][1]; }); cx /= names.length; cy /= names.length;
      names.forEach(function (n) { var p = P[n], d = [p[0] - cx, p[1] - cy], L = Math.hypot(d[0], d[1]), o = L < 25 ? [13, -9] : [d[0] / L * 15, d[1] / L * 15]; if (pr.fig.lo && pr.fig.lo[n]) o = pr.fig.lo[n];
        K.mk('circle', { cx: p[0], cy: p[1], r: 3.8, fill: '#23262b' }, svg); K.txt(svg, p[0] + o[0], p[1] + o[1] + 5, n, { 'font-size': 14, 'font-weight': 700, fill: '#23262b', 'text-anchor': 'middle' }); });
      (f.t || []).forEach(function (t) { K.txt(svg, t[0], t[1], t[2], { 'font-size': 13, 'font-style': 'italic', fill: '#6a4c93', 'text-anchor': 'middle' }); });
    }
    function render() {
      drawFig(); K.clear(tbl); var tr = K.el('tr', null, null, tbl); K.el('th', null, '#', tr); K.el('th', null, 'Ισχυρισμός', tr); K.el('th', null, 'Αιτιολόγηση', tr);
      for (var i = 0; i < k; i++) { tr = K.el('tr', null, null, tbl); K.el('td', null, String(i + 1), tr); K.el('td', null, pr.st[i].s[0], tr); K.el('td', 'k5-pfwhy', pr.st[i].w[0], tr); }
      if (k < pr.st.length && phase === 'why') { tr = K.el('tr', 'k5-pfcur', null, tbl); K.el('td', null, String(k + 1), tr); K.el('td', null, pr.st[k].s[0], tr); K.el('td', 'k5-pfwhy', ';', tr); }
      K.clear(opt); K.clear(qbox);
      if (k >= pr.st.length) {
        tr = K.el('tr', 'k5-pfend', null, tbl); var td = K.el('td', null, '∎', tr); td.colSpan = 3; td.textContent = '∎  Ό.έ.δ. (ὅπερ ἔδει δεῖξαι)';
        bNext.style.display = ''; bHint.style.display = 'none';
        K.say(inf, 'Ολοκληρώθηκε! ' + pr.done + ' (Λάθος επιλογές: ' + errs + ', υποδείξεις: ' + nh + '.)', 'ok'); return;
      }
      var st = pr.st[k], arr = phase === 'claim' ? st.s : st.w;
      qbox.textContent = 'Βήμα ' + (k + 1) + ' από ' + pr.st.length + ' · ' + (phase === 'claim' ? 'Ποιο είναι το επόμενο βήμα;' : 'Γιατί ισχύει αυτό;');
      ord.forEach(function (j) {
        var b = K.btn(opt, arr[j], null, function () {
          if (j === 0) { wrongHere = 0;
            if (phase === 'claim') { phase = 'why'; ord = pfShuffle(st.w.length); K.say(inf, 'Σωστός ισχυρισμός. Τώρα η αιτιολόγηση.', 'ok'); }
            else { k++; phase = 'claim'; if (k < pr.st.length) { ord = pfShuffle(pr.st[k].s.length); K.say(inf, 'Σωστά! Το βήμα ' + k + ' μπήκε στην απόδειξη.', 'ok'); } }
            render();
          } else { errs++; wrongHere++; b.classList.add('bad'); b.disabled = true;
            K.say(inf, (phase === 'claim' ? 'Αυτό δεν είναι το σωστό επόμενο βήμα (ή δεν προκύπτει ακόμη από όσα ξέρουμε). ' : 'Αυτή η αιτιολόγηση δεν στηρίζει τον ισχυρισμό. ') + (wrongHere >= 2 && st.h ? 'Υπόδειξη: ' + st.h : ''), 'warn');
          }
        }); b.classList.add('k4-nb');
      });
    }
    selP.addEventListener('change', function () { start(+selP.value); }); start(0);
  }

  /*<S61>*/

  /* =====================================================================
     ΚΕΦ. 6 · ΓΕΝΙΚΗ ΕΦΑΡΜΟΓΗ ΤΑΞΙΝΟΜΗΣΗΣ
     ===================================================================== */
  var CLS6 = {};
  function ClassifyApp6(root) {
    var D = CLS6[root.getAttribute('data-set')]; if (!D) return;
    var list = K.el('div', 'k5-sortlist', null, root), b = K.bar(root), inf = K.info(root), ans = {};
    K.btn(b, 'Έλεγχος ✓', null, check); K.btn(b, '⟲', 'Από την αρχή', function () { ans = {}; render(); K.say(inf, D.intro); });
    function render(marks) {
      K.clear(list);
      D.items.forEach(function (q, i) {
        var row = K.el('div', 'k5-srow' + (marks ? (marks[i] ? ' ok' : ' bad') : ''), null, list); K.el('div', 'k5-stxt', q[0], row); var bb = K.el('div', 'k5-sbtn', null, row);
        D.cats.forEach(function (c, k) { var x = K.btn(bb, c[0], null, function () { ans[i] = k; render(); }, 'tool-btn k5-tb'); if (ans[i] === k) { x.classList.add('on'); x.style.borderColor = c[1]; } });
        if (marks && !marks[i]) K.el('div', 'k5-sexp', q[2], row);
        if (marks && marks[i] && q[3]) K.el('div', 'k5-sexp', q[3], row);
      });
    }
    function check() { var ok = 0, m = D.items.map(function (q, i) { var r = ans[i] === q[1]; if (r) ok++; return r; }); render(m); K.say(inf, ok + ' / ' + D.items.length + ' σωστά.' + (ok === D.items.length ? ' Τέλεια!' : ' Διάβασε τις εξηγήσεις στα κόκκινα και ξαναδοκίμασε.'), ok === D.items.length ? 'ok' : 'warn'); }
    render(); K.say(inf, D.intro);
  }

  /* =====================================================================
     6.1 ΤΑ ΚΕΝΑ ΤΟΥ ΕΥΚΛΕΙΔΗ
     ===================================================================== */
  function gcd6(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function GapApp6(root) {
    var VW = 620, VH = 380;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Επίπεδο: ', b0));
    [['R', 'ℝ² (όλα τα σημεία)'], ['Q', 'ℚ² (μόνο σημεία με ρητές συντεταγμένες)']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var sl = K.el('div', 'k4-rngs', null, root), rZ = rng(sl, 'μεγέθυνση γύρω από το Γ', 0, 4, 1, 0, draw);
    var svg = K.board(root, VW, VH, 'Η πρόταση Ι.1 σε δύο «επίπεδα»'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    var Cx = 0.5, Cy = Math.sqrt(3) / 2, pts = null;
    function ratPts() {
      if (pts) return pts; pts = [[], []];
      for (var q = 1; q <= 150; q++) for (var p = Math.floor(0.4 * q); p <= Math.ceil(0.75 * q); p++) {
        if (gcd6(p, q) !== 1) continue; var t = p / q, x = (1 - t * t) / (1 + t * t), y = 2 * t / (1 + t * t);
        pts[0].push([x, y]); pts[1].push([1 - x, y]);
      }
      return pts;
    }
    function draw() {
      var Q = selM.value === 'Q', z = Math.pow(4, +rZ.value), S = 150 * z, cx = Q && z > 1 ? Cx : 0.5, cy = Q && z > 1 ? Cy : 0.3;
      function T(x, y) { return [VW / 2 + (x - cx) * S, VH / 2 + 30 - (y - cy) * S]; }
      bg(svg, VW, VH); rZ.parentNode.style.display = Q ? '' : 'none';
      var A = T(0, 0), B = T(1, 0), C = T(Cx, Cy);
      if (!Q) {
        K.mk('circle', { cx: A[0], cy: A[1], r: S, fill: 'none', stroke: '#2e86ab', 'stroke-width': 2 }, svg);
        K.mk('circle', { cx: B[0], cy: B[1], r: S, fill: 'none', stroke: '#2f7a4a', 'stroke-width': 2 }, svg);
        K.mk('polygon', { points: K.P([A, B, C]), fill: 'rgba(242,204,143,.45)', stroke: '#23262b', 'stroke-width': 2.4 }, svg);
        ptL(svg, A, 'Α', '#23262b', -18, 18); ptL(svg, B, 'Β', '#23262b', 8, 18); ptL(svg, C, 'Γ', '#d1495b', 8, -8, 6);
        live.innerHTML = '<span>Α = (0, 0)</span><span>Β = (1, 0)</span><span style="color:#2f7a4a;border-color:#2f7a4a">Γ = (1/2, √3/2) ✓ υπάρχει</span>';
        K.say(inf, 'Στο συνηθισμένο επίπεδο ℝ² οι δύο κύκλοι τέμνονται στο Γ = (1/2, √3/2) και το ΑΒΓ είναι ισόπλευρο. Ο Ευκλείδης δεν απέδειξε όμως ΓΙΑΤΙ υπάρχει το Γ: το πήρε από το σχήμα. Άλλαξε το «επίπεδο» σε ℚ².', null);
      } else {
        var P = ratPts(), shown = 0;
        [0, 1].forEach(function (c) { P[c].forEach(function (p) { var s = T(p[0], p[1]); if (s[0] < -5 || s[0] > VW + 5 || s[1] < -5 || s[1] > VH + 5) return; shown++; K.mk('circle', { cx: s[0], cy: s[1], r: z > 16 ? 3 : 1.8, fill: c ? '#2f7a4a' : '#2e86ab' }, svg); }); });
        if (z === 1) { seg(svg, A, B, '#23262b', 3); ptL(svg, A, 'Α', '#23262b', -18, 18); ptL(svg, B, 'Β', '#23262b', 8, 18); }
        K.mk('circle', { cx: C[0], cy: C[1], r: 9, fill: 'none', stroke: '#d1495b', 'stroke-width': 2.4, 'stroke-dasharray': '3 3' }, svg); K.txt(svg, C[0] + 12, C[1] - 12, 'Γ;', { 'font-size': 16, 'font-weight': 700, fill: '#d1495b' });
        live.innerHTML = '<span>μεγέθυνση ×' + z + '</span><span>ρητά σημεία στην οθόνη: ' + shown + '</span><span style="color:#d1495b;border-color:#d1495b">το Γ = (1/2, √3/2) ΔΕΝ ανήκει στο ℚ²</span>';
        K.say(inf, z === 1 ? 'Στο ℚ² οι «κύκλοι» είναι πυκνά σύνολα σημείων (μπλε, πράσινο). Ισχύουν όλα τα αξιώματα του Ευκλείδη (ευθείες από δύο σημεία, κύκλοι με κέντρο και ακτίνα…). Μεγέθυνε γύρω από το Γ.' : 'Όσο κι αν μεγεθύνεις, τα σημεία των δύο κύκλων πλησιάζουν, αλλά δεν συναντιούνται ποτέ: ένα κοινό σημείο θα έπρεπε να έχει y = √3/2, που δεν είναι ρητός. Άρα η Ι.1 ΔΕΝ αποδεικνύεται από τα αξιώματα του Ευκλείδη: χρειάζεται ένα αξίωμα συνέχειας.', z === 1 ? null : 'warn');
      }
    }
    selM.addEventListener('change', function () { rZ.setVal(0); draw(); }); draw();
  }
  function FallacyApp6(root) {
    var VW = 620, VH = 420;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Σχήμα: ', b0));
    [['fake', 'Το σχήμα της «απόδειξης» (με το χέρι)'], ['true', 'Το ακριβές σχήμα']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var svg = K.board(root, VW, VH, 'Η «απόδειξη» ότι κάθε τρίγωνο είναι ισοσκελές'), live = K.el('div', 'k5-ineqlive', null, root);
    var steps = K.el('ol', 'k6-fsteps', null, root), inf = K.info(root);
    var ST = ['Έστω Ο η τομή της διχοτόμου της Â με τη μεσοκάθετο της ΒΓ (Μ το μέσο της ΒΓ).', 'Φέρνουμε ΟΕ ⊥ ΑΓ και ΟΖ ⊥ ΑΒ.', 'ΑΕΟ = ΑΖΟ (ορθογώνια, κοινή ΑΟ, ίσες γωνίες στο Α), άρα ΑΕ = ΑΖ και ΟΕ = ΟΖ.', 'ΟΒ = ΟΓ (το Ο είναι στη μεσοκάθετο).', 'ΟΖΒ = ΟΕΓ (ορθογώνια, ΟΒ = ΟΓ, ΟΖ = ΟΕ), άρα ΖΒ = ΕΓ.', 'Προσθέτουμε: ΑΒ = ΑΖ + ΖΒ = ΑΕ + ΕΓ = ΑΓ. Άρα κάθε τρίγωνο είναι ισοσκελές!'];
    ST.forEach(function (s) { K.el('li', null, s, steps); });
    var T = [[230, 40], [120, 240], [470, 240]];
    function draw() {
      var fake = selM.value === 'fake', A = T[0], B = T[1], C = T[2], M = vmul(vadd(B, C), 0.5); bg(svg, VW, VH);
      var Oc = circumC(A, B, C), Rr = vd(Oc, A), O;
      var d = vsub(C, B), n = [-d[1], d[0]]; if (vdot(n, vsub(A, M)) < 0) n = vmul(n, -1);
      if (fake) O = vadd(M, vmul(n, 0.22));
      else { var un = vmul(n, 1 / Math.hypot(n[0], n[1])); O = vsub(Oc, vmul(un, Rr)); }
      var E = footOn(O, A, C), Z = footOn(O, A, B);
      if (fake) { E = vadd(A, vmul(vsub(C, A), 0.62)); Z = vadd(A, vmul(vsub(B, A), 0.62)); }
      if (!fake) { circ(svg, Oc, Rr, '#c9c2b4', 1.4, '5 4'); extLine(svg, A, B); extLine(svg, A, C); }
      K.mk('polygon', { points: K.P(T), fill: 'rgba(242,204,143,.35)', stroke: '#23262b', 'stroke-width': 2.4 }, svg);
      seg(svg, A, O, '#6a4c93', 1.8); seg(svg, M, O, '#2e86ab', 1.8); seg(svg, O, E, '#e07a00', 1.6, '4 3'); seg(svg, O, Z, '#e07a00', 1.6, '4 3'); seg(svg, O, B, '#2f7a4a', 1.4); seg(svg, O, C, '#2f7a4a', 1.4);
      ptL(svg, A, 'Α', '#23262b', -6, -10); ptL(svg, B, 'Β', '#23262b', -18, 8); ptL(svg, C, 'Γ', '#23262b', 8, 8); ptL(svg, M, 'Μ', '#2e86ab', 4, 18, 4);
      ptL(svg, O, 'Ο', '#d1495b', 10, 4, 6); ptL(svg, E, 'Ε', '#e07a00', 8, -6, 5); ptL(svg, Z, 'Ζ', '#e07a00', -18, -6, 5);
      handle(svg, A, '', null);
      var tE = vdot(vsub(E, A), vsub(C, A)) / vdot(vsub(C, A), vsub(C, A)), tZ = vdot(vsub(Z, A), vsub(B, A)) / vdot(vsub(B, A), vsub(B, A));
      function where(t) { return t > 1.001 ? 'ΕΞΩ (στην προέκταση)' : t < -0.001 ? 'έξω (πίσω από το Α)' : 'πάνω στην πλευρά'; }
      if (fake) { live.innerHTML = '<span>Ο μέσα στο τρίγωνο</span><span>Ε, Ζ πάνω στις πλευρές</span>'; K.say(inf, 'Αυτό είναι το σχήμα που «φαίνεται λογικό». Κάθε βήμα της απόδειξης μοιάζει σωστό. Πού είναι το λάθος; Διάλεξε «Το ακριβές σχήμα».'); }
      else {
        live.innerHTML = '<span>Ζ: ' + where(tZ) + '</span><span>Ε: ' + where(tE) + '</span><span>ΑΒ = ' + K.fmt(vd(A, B) / MU, 2) + ', ΑΓ = ' + K.fmt(vd(A, C) / MU, 2) + '</span>';
        K.say(inf, 'Το Ο είναι ΠΑΝΤΑ έξω από το τρίγωνο, πάνω στον περιγεγραμμένο κύκλο (το μέσο του τόξου ΒΓ). Και το πιο ύπουλο: από τα Ε, Ζ το ένα πέφτει πάνω στην πλευρά και το άλλο στην προέκταση. Άρα στο βήμα 6 η μία σχέση είναι άθροισμα (ΑΒ = ΑΖ + ΖΒ) και η άλλη ΔΙΑΦΟΡΑ (ΑΓ = ΑΕ − ΕΓ). Το λάθος είναι στη ΔΙΑΤΑΞΗ των σημείων («ανάμεσα»), για την οποία ο Ευκλείδης δεν είχε αξιώματα. Σύρε το Α.', 'warn');
      }
      [].forEach.call(steps.children, function (li, i) { li.className = !fake && i === 5 ? 'k6-bad' : ''; });
    }
    dragPts(svg, T, draw, { active: function (i) { return i === 0; }, constrain: function (i, q) { return [Math.max(140, Math.min(450, q[0])), Math.max(20, Math.min(150, q[1]))]; } });
    selM.addEventListener('change', draw); draw();
  }

  PROOFS5['s6-1'] = [{"n": "Πρόταση Ι.1: κατασκευή ισόπλευρου τριγώνου", "m": "Ευθεία απόδειξη", "giv": "Τμήμα ΑΒ.", "goal": "Να κατασκευαστεί ισόπλευρο τρίγωνο με πλευρά ΑΒ.", "fig": {"P": {"Α": [110, 190], "Β": [250, 190], "Γ": [180, 68.8]}, "s": "Α-Β", "hide": "Γ"}, "st": [{"s": ["Γράφουμε τον κύκλο με κέντρο Α και ακτίνα ΑΒ.", "Γράφουμε τον κύκλο με διάμετρο ΑΒ.", "Φέρνουμε τη μεσοκάθετο της ΑΒ."], "w": ["Αίτημα 3: με κάθε κέντρο και κάθε ακτίνα γράφεται κύκλος.", "Αίτημα 1.", "Ορισμός του κύκλου."], "h": "Ποιο εργαλείο του Ευκλείδη «φτιάχνει» σημεία σε απόσταση ΑΒ από το Α;"}, {"s": ["Γράφουμε τον κύκλο με κέντρο Β και ακτίνα ΒΑ.", "Γράφουμε κύκλο με κέντρο Β και ακτίνα 2·ΑΒ.", "Προεκτείνουμε την ΑΒ."], "w": ["Αίτημα 3.", "Αίτημα 2.", "Αίτημα 5."], "h": "Κάνε το ίδιο από την άλλη άκρη."}, {"s": ["Οι δύο κύκλοι τέμνονται σε ένα σημείο Γ.", "Οι δύο κύκλοι εφάπτονται στο μέσο της ΑΒ.", "Οι κύκλοι δεν έχουν κοινό σημείο."], "w": ["ΚΕΝΟ: ο Ευκλείδης το παίρνει από το σχήμα. Κανένα αίτημα ή κοινή έννοια δεν το εξασφαλίζει· χρειάζεται αξίωμα συνέχειας.", "Αίτημα 3.", "Ορισμός 15 (του κύκλου)."], "h": "Υπάρχει αξίωμα του Ευκλείδη που λέει ότι δύο κύκλοι τέμνονται; Θυμήσου το εργαστήριο με το ℚ².", "pts": "Γ", "hl": "Α-Γ Β-Γ"}, {"s": ["ΑΓ = ΑΒ", "ΑΓ = ΒΓ", "ΑΓ = ΑΒ/2"], "w": ["Ορισμός 15: όλες οι ακτίνες ενός κύκλου είναι ίσες (το Γ είναι στον κύκλο με κέντρο Α).", "Κοινή έννοια 1.", "Το Γ είναι μέσο."], "h": "Το Γ βρίσκεται στον πρώτο κύκλο.", "add": "Α-Γ"}, {"s": ["ΒΓ = ΒΑ", "ΒΓ = ΑΓ", "ΒΓ > ΒΑ"], "w": ["Ορισμός 15 (το Γ είναι στον κύκλο με κέντρο Β).", "Κοινή έννοια 1.", "Τριγωνική ανισότητα."], "h": "Και στον δεύτερο κύκλο.", "add": "Β-Γ"}, {"s": ["ΑΓ = ΒΓ = ΑΒ, άρα το ΑΒΓ είναι ισόπλευρο.", "Το ΑΒΓ είναι ισοσκελές μόνο.", "Το ΑΒΓ είναι ορθογώνιο."], "w": ["Κοινή έννοια 1: όσα είναι ίσα με το ίδιο (ΑΒ) είναι και μεταξύ τους ίσα.", "Ορισμός ισοσκελούς.", "Πυθαγόρειο."], "h": "Και οι δύο πλευρές είναι ίσες με την ΑΒ."}], "done": "Όλα τα βήματα αιτιολογούνται, εκτός από ένα: το 3. Το εργαστήριο με το ℚ² δείχνει ότι δεν είναι θέμα «σχολαστικισμού»: σε ένα επίπεδο όπου ισχύουν τα αιτήματα, οι κύκλοι μπορεί να μην τέμνονται!"}, {"n": "Η διχοτόμος της Â και η μεσοκάθετος της ΒΓ τέμνονται στον περιγεγραμμένο κύκλο", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνο ΑΒΓ με ΑΒ ≠ ΑΓ, περιγεγραμμένος κύκλος, Ν το μέσο του τόξου ΒΓ που δεν περιέχει το Α.", "goal": "Η διχοτόμος της Â και η μεσοκάθετος της ΒΓ τέμνονται στο Ν (έξω από το τρίγωνο).", "fig": {"P": {"Α": [130, 25], "Β": [60, 150], "Γ": [290, 150], "Ν": [175.0, 248.7], "Μ": [175.0, 150.0], "_o": [175.0, 132.3]}, "s": "Α-Β Β-Γ Γ-Α", "c": [["_o", 116.4]], "hide": "Μ"}, "st": [{"s": ["Τόξο ΒΝ = τόξο ΝΓ, άρα ΒΑ̂Ν = ΝΑ̂Γ.", "ΒΑ̂Ν = ΑΒ̂Γ", "ΒΑ̂Ν = 90°"], "w": ["Το Ν είναι μέσο του τόξου· εγγεγραμμένες γωνίες σε ίσα τόξα είναι ίσες.", "Εντός εναλλάξ.", "Εγγεγραμμένη σε ημικύκλιο."], "h": "Ποιες εγγεγραμμένες γωνίες «βλέπουν» τα τόξα ΒΝ και ΝΓ;", "add": "Α-Ν", "ang": [["Β", "Α", "Ν", "#2e86ab"], ["Ν", "Α", "Γ", "#2e86ab"]]}, {"s": ["Άρα η ΑΝ είναι η διχοτόμος της Â.", "Άρα η ΑΝ είναι διάμεσος.", "Άρα η ΑΝ είναι ύψος."], "w": ["Ορισμός της διχοτόμου (η διχοτόμος είναι μοναδική).", "Το Ν είναι μέσο.", "Ορισμός ύψους."], "h": "Τι είναι μια ημιευθεία που χωρίζει τη γωνία σε δύο ίσες;"}, {"s": ["ΝΒ = ΝΓ, άρα το Ν είναι στη μεσοκάθετο της ΒΓ.", "ΝΒ = ΒΓ", "ΝΒ ⊥ ΝΓ"], "w": ["Ίσα τόξα έχουν ίσες χορδές· σημείο που ισαπέχει από τα άκρα ανήκει στη μεσοκάθετο.", "Ισόπλευρο.", "Ημικύκλιο."], "h": "Σύγκρινε τις χορδές ΝΒ και ΝΓ.", "add": "Ν-Β Ν-Γ Μ-Ν", "pts": "Μ", "ra": [["Μ", "Γ", "Ν"]]}, {"s": ["Η διχοτόμος και η μεσοκάθετος είναι διαφορετικές ευθείες, άρα έχουν ΜΟΝΟ το Ν κοινό: η τομή τους είναι έξω από το τρίγωνο.", "Άρα η τομή είναι μέσα στο τρίγωνο.", "Άρα το ΑΒΓ είναι ισοσκελές."], "w": ["Δύο διαφορετικές ευθείες έχουν το πολύ ένα κοινό σημείο (5.1)· αν συνέπιπταν, η διχοτόμος θα ήταν κάθετη στη ΒΓ και ΑΒ = ΑΓ.", "Από το σχήμα.", "Από την «απόδειξη»."], "h": "Πόσα κοινά σημεία έχουν δύο διαφορετικές ευθείες;"}], "done": "Αυτό εξηγεί το λάθος της «απόδειξης» ότι κάθε τρίγωνο είναι ισοσκελές: το σημείο Ο είναι πάντα έξω από το τρίγωνο, και το σχήμα «με το χέρι» μας ξεγέλασε."}, {"n": "Πρόταση Ι.16: η εξωτερική γωνία είναι μεγαλύτερη από κάθε απέναντι εσωτερική", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνο ΑΒΓ, η ΒΓ προεκτείνεται προς το Δ.", "goal": "ΑΓ̂Δ > Α̂", "fig": {"P": {"Α": [120, 40], "Β": [40, 210], "Γ": [230, 210], "Δ": [330, 210], "Μ": [175.0, 125.0], "Ζ": [310.0, 40.0]}, "s": "Α-Β Β-Γ Γ-Α Γ-Δ", "hide": "Μ Ζ", "ang": [["Δ", "Γ", "Α", "#d1495b"]]}, "st": [{"s": ["Παίρνουμε το μέσο Μ της ΑΓ και προεκτείνουμε τη ΒΜ κατά ΜΖ = ΒΜ.", "Φέρνουμε από το Γ παράλληλη στην ΑΒ.", "Φέρνουμε τη διχοτόμο της Â."], "w": ["Κάθε τμήμα έχει μέσο (Ι.10)· αίτημα 2 (προέκταση) και Ι.3 (μεταφορά τμήματος).", "Αίτημα των παραλλήλων.", "Ι.9."], "h": "Ο Ευκλείδης ΔΕΝ χρησιμοποιεί εδώ το αίτημα των παραλλήλων. Κοίτα το μέσο της ΑΓ.", "add": "Β-Ζ Γ-Ζ", "pts": "Μ Ζ", "hl": "Β-Μ Μ-Ζ"}, {"s": ["Τα τρίγωνα ΑΜΒ και ΓΜΖ είναι ίσα.", "Τα τρίγωνα ΑΜΒ και ΓΜΖ είναι όμοια αλλά όχι ίσα.", "Τα τρίγωνα ΑΒΓ και ΓΒΖ είναι ίσα."], "w": ["ΑΜ = ΜΓ, ΒΜ = ΜΖ και ΑΜ̂Β = ΓΜ̂Ζ (κατακορυφήν): κριτήριο ΠΓΠ.", "Κριτήριο ΓΓ.", "ΠΠΠ."], "h": "Δύο πλευρές και η γωνία ανάμεσά τους στο Μ."}, {"s": ["ΜΓ̂Ζ = Α̂", "ΜΓ̂Ζ = Β̂", "ΜΓ̂Ζ = ΑΓ̂Δ"], "w": ["Αντίστοιχες γωνίες των ίσων τριγώνων.", "Εντός εναλλάξ.", "Ταυτίζονται."], "h": "Ποια γωνία του ΓΜΖ αντιστοιχεί στη γωνία Α του ΑΜΒ;", "ang": [["Μ", "Γ", "Ζ", "#2e86ab"], ["Β", "Α", "Γ", "#2e86ab"]]}, {"s": ["Η ΓΖ βρίσκεται στο εσωτερικό της γωνίας ΑΓ̂Δ.", "Η ΓΖ ταυτίζεται με τη ΓΔ.", "Η ΓΖ είναι έξω από τη γωνία ΑΓ̂Δ."], "w": ["ΚΕΝΟ: ο Ευκλείδης το παίρνει από το σχήμα. Η απόδειξη χρειάζεται αξιώματα διάταξης (Pasch, ημιεπίπεδα) του Hilbert.", "Κοινή έννοια 5.", "Αίτημα 2."], "h": "Είναι προφανές ή χρειάζεται απόδειξη; Τι λένε τα αιτήματα του Ευκλείδη για το «εσωτερικό» μιας γωνίας;"}, {"s": ["ΑΓ̂Δ > ΑΓ̂Ζ = Α̂", "ΑΓ̂Δ = Α̂", "ΑΓ̂Δ < Α̂"], "w": ["Κοινή έννοια 5: το όλον είναι μεγαλύτερο του μέρους.", "Ίσα τρίγωνα.", "Από το σχήμα."], "h": "Η ΑΓ̂Ζ είναι μέρος της ΑΓ̂Δ."}], "done": "Η Ι.16 είναι θεώρημα της ουδέτερης γεωμετρίας (δεν χρησιμοποιεί το 5ο αίτημα). Σε μια σφαίρα όμως δεν ισχύει! Εκεί οι «ευθείες» δεν είναι άπειρες και το Ζ μπορεί να «ξαναγυρίσει». Θα το δούμε στην 6.5."}];
  /*</S61>*/
  /*<S62>*/

  /* =====================================================================
     6.2 ΤΑ ΑΞΙΩΜΑΤΑ ΤΟΥ HILBERT
     ===================================================================== */
  var HC = [['I Σύνδεσης', '#2e86ab'], ['II Διάταξης', '#e07a00'], ['III Ισότητας', '#2f7a4a'], ['IV Παραλληλίας', '#6a4c93'], ['V Συνέχειας', '#d1495b']];
  CLS6['s6-2'] = { cats: HC, intro: 'Σε ποια ομάδα αξιωμάτων του Hilbert ανήκει κάθε πρόταση;', items: [
    ['Από δύο διαφορετικά σημεία διέρχεται μία μόνο ευθεία.', 0, 'Μιλά για το ποια σημεία «ανήκουν» σε ποιες ευθείες: σύνδεση.'],
    ['Κάθε ευθεία έχει τουλάχιστον δύο σημεία, και υπάρχουν τρία σημεία που δεν είναι στην ίδια ευθεία.', 0, 'Αξίωμα ύπαρξης και σύνδεσης (Ι.3).'],
    ['Αν το Β είναι ανάμεσα στα Α και Γ, τότε είναι και ανάμεσα στα Γ και Α, και τα τρία είναι συνευθειακά.', 1, 'Η σχέση «ανάμεσα» είναι η πρωταρχική έννοια της διάταξης.'],
    ['Από τρία σημεία μιας ευθείας, ένα ακριβώς είναι ανάμεσα στα άλλα δύο.', 1, 'Αξίωμα διάταξης ΙΙ.3.'],
    ['Μια ευθεία που μπαίνει σε τρίγωνο από μια πλευρά (όχι από κορυφή) βγαίνει από μια άλλη πλευρά.', 1, 'Το αξίωμα του Pasch (ΙΙ.4).'],
    ['Πάνω σε κάθε ημιευθεία από ένα σημείο υπάρχει ένα μόνο τμήμα ίσο με ένα δοσμένο τμήμα.', 2, 'Μεταφορά τμήματος: αξίωμα ισότητας ΙΙΙ.1.'],
    ['Αν ΑΒ = ΓΔ και ΑΒ = ΕΖ, τότε ΓΔ = ΕΖ.', 2, 'Ισότητα τμημάτων (ΙΙΙ.2): η «κοινή έννοια 1» του Ευκλείδη για τμήματα.'],
    ['Αν δύο τρίγωνα έχουν δύο πλευρές και την περιεχόμενη γωνία ίσες, τότε έχουν ίσες και τις υπόλοιπες γωνίες.', 2, 'Αξίωμα ΙΙΙ.5: ο Hilbert κάνει (σχεδόν) αξίωμα το ΠΓΠ, αντί για την «επίθεση» του Ευκλείδη.'],
    ['Από σημείο εκτός ευθείας διέρχεται το πολύ μία παράλληλη προς αυτήν.', 3, 'Η μορφή Playfair του 5ου αιτήματος.'],
    ['Για δύο τμήματα ΑΒ και ΓΔ, αν μεταφέρουμε το ΓΔ αρκετές φορές πάνω στην ΑΒ, κάποια στιγμή την ξεπερνάμε.', 4, 'Το αξίωμα του Αρχιμήδη (V.1).'],
    ['Τα σημεία μιας ευθείας δεν μπορούν να συμπληρωθούν με νέα σημεία χωρίς να χαλάσουν τα υπόλοιπα αξιώματα.', 4, 'Αξίωμα πληρότητας (V.2): «δεν υπάρχουν τρύπες».'],
    ['Οι γωνίες της βάσης ισοσκελούς τριγώνου είναι ίσες.', 2, 'Προσοχή: δεν είναι αξίωμα αλλά θεώρημα, που αποδεικνύεται από το αξίωμα ΙΙΙ.5 της ισότητας (δες τις αποδείξεις).', 'Σωστά: ανήκει στην ομάδα της ισότητας, αλλά ως θεώρημα, όχι ως αξίωμα. Αποδεικνύεται από το ΙΙΙ.5.']
  ] };
  function PaschApp6(root) {
    var VW = 620, VH = 400;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Αξίωμα: ', b0));
    [['pasch', 'Pasch (διάταξη)'], ['arch', 'Αρχιμήδη (συνέχεια)']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var sl = K.el('div', 'k4-rngs', null, root), rC = rng(sl, 'ΓΔ (cm)', 0.1, 4, 0.1, 1.3, draw);
    var svg = K.board(root, VW, VH, 'Αξιώματα διάταξης και συνέχειας'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    var T = [[300, 60], [110, 330], [520, 320]], L = [[60, 250], [560, 120]];
    var pts = T.concat(L);
    function segHit(P, d, A, B) { var e = vsub(B, A), den = vcr(d, e); if (Math.abs(den) < 1e-9) return null; var w = vsub(A, P), t = vcr(w, e) / den, u = vcr(w, d) / den; return { t: t, u: u, p: vadd(P, vmul(d, t)) }; }
    function draw() {
      var m = selM.value; bg(svg, VW, VH); sl.style.display = m === 'arch' ? '' : 'none';
      if (m === 'pasch') {
        var d = vsub(L[1], L[0]); extLine(svg, L[0], L[1], '#6a4c93');
        K.mk('polygon', { points: K.P(T), fill: 'rgba(242,204,143,.4)', stroke: '#23262b', 'stroke-width': 2.4 }, svg);
        var nm = ['ΑΒ', 'ΒΓ', 'ΓΑ'], hits = [], vtx = false;
        [[0, 1], [1, 2], [2, 0]].forEach(function (pr, k) { var h = segHit(L[0], d, T[pr[0]], T[pr[1]]); if (h && h.u > -1e-3 && h.u < 1 + 1e-3) { if (h.u < 0.01 || h.u > 0.99) vtx = true; hits.push([nm[k], h.p]); } });
        hits.forEach(function (h) { ptL(svg, h[1], '', '#d1495b', 0, 0, 7); });
        handle(svg, L[0], '', '#6a4c93'); handle(svg, L[1], 'ε', '#6a4c93');
        ['Α', 'Β', 'Γ'].forEach(function (n, i) { handle(svg, T[i], n, null, i === 0 ? 8 : i === 1 ? -20 : 10, i === 0 ? -8 : 8); });
        var uniq = []; hits.forEach(function (h) { if (uniq.indexOf(h[0]) < 0) uniq.push(h[0]); });
        live.innerHTML = '<span>η ε τέμνει ' + (hits.length ? 'τις πλευρές: ' + uniq.join(', ') : 'καμία πλευρά') + '</span><span>πλήθος πλευρών: ' + uniq.length + '</span>';
        K.say(inf, vtx ? 'Η ε περνά (σχεδόν) από κορυφή: εκεί το αξίωμα δεν λέει τίποτα.' : uniq.length === 2 ? 'Αξίωμα του Pasch: μια ευθεία που «μπαίνει» στο τρίγωνο από μια πλευρά (όχι από κορυφή) πρέπει να «βγει» από μία ακόμη. Δοκίμασε να βρεις θέση όπου η ε τέμνει ΜΟΝΟ μία ή και τις ΤΡΕΙΣ πλευρές. Δεν γίνεται!' : 'Η ε δεν τέμνει καμία πλευρά: το αξίωμα δεν εφαρμόζεται. Σύρε τα μωβ σημεία ή τις κορυφές.', uniq.length === 2 && !vtx ? 'ok' : null);
      } else {
        var A = [60, 220], B = [560, 220], c = +rC.value * MU, n = Math.floor(vd(A, B) / c + 1e-9) + 1;
        seg(svg, A, B, '#23262b', 4); ptL(svg, A, 'Α', '#23262b', -6, -14); ptL(svg, B, 'Β', '#23262b', -6, -14);
        for (var k = 0; k < n; k++) { var x0 = A[0] + k * c, x1 = x0 + c; K.mk('rect', { x: x0, y: 236 + (k % 2) * 6, width: c, height: 10, fill: k % 2 ? 'rgba(46,134,171,.55)' : 'rgba(209,73,91,.55)' }, svg); }
        seg(svg, [A[0], 300], [A[0] + c, 300], '#2e86ab', 4); K.txt(svg, A[0], 325, 'ΓΔ', { 'font-size': 14, 'font-weight': 700, fill: '#2e86ab' });
        var nx = A[0] + n * c; K.mk('line', { x1: nx, y1: 200, x2: nx, y2: 260, stroke: '#2f7a4a', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, svg);
        live.innerHTML = '<span>ΑΒ = ' + K.fmt(vd(A, B) / MU, 2) + ' cm</span><span>ΓΔ = ' + K.fmt(+rC.value, 1) + ' cm</span><span style="color:#2f7a4a;border-color:#2f7a4a">' + n + ' αντίγραφα ξεπερνούν την ΑΒ</span>';
        K.say(inf, 'Αξίωμα του Αρχιμήδη: όσο μικρό κι αν είναι το ΓΔ, αρκετά αντίγραφά του στη σειρά ξεπερνούν το ΑΒ. Δεν υπάρχουν «άπειρα μικρά» ή «άπειρα μεγάλα» τμήματα. Υπάρχουν γεωμετρίες χωρίς αυτό το αξίωμα: τις λέμε μη αρχιμήδειες.', 'ok');
      }
    }
    dragPts(svg, pts, function () { draw(); }, { active: function () { return selM.value === 'pasch'; } });
    selM.addEventListener('change', draw); draw();
  }

  PROOFS5['s6-2'] = [{"n": "Για κάθε ευθεία υπάρχει σημείο εκτός αυτής", "m": "Απαγωγή σε άτοπο", "giv": "Ευθεία ε.", "goal": "Υπάρχει σημείο που δεν ανήκει στην ε.", "fig": {"P": {"Α": [80, 180], "Β": [270, 170], "Γ": [170, 60], "_a": [20, 210], "_b": [340, 130]}, "s": "_a-_b", "t": [[320, 125, "ε"]]}, "st": [{"s": ["Υπάρχουν τρία σημεία Α, Β, Γ που δεν ανήκουν στην ίδια ευθεία.", "Υπάρχουν δύο σημεία Α, Β πάνω στην ε.", "Κάθε ευθεία έχει άπειρα σημεία."], "w": ["Αξίωμα σύνδεσης Ι.3.", "Αξίωμα Ι.3: κάθε ευθεία έχει δύο σημεία.", "Αξίωμα του Αρχιμήδη."], "h": "Ποιο αξίωμα μας «χαρίζει» σημεία που δεν είναι όλα σε μία ευθεία;"}, {"s": ["Έστω ότι και τα τρία ανήκουν στην ε.", "Έστω ότι κανένα δεν ανήκει στην ε.", "Έστω ότι η ε περνά από το Α."], "w": ["Υπόθεση της απαγωγής σε άτοπο (άρνηση του ζητουμένου για αυτά τα τρία σημεία).", "Είναι το ζητούμενο.", "Αξίωμα Ι.1."], "h": "Υποθέτουμε το αντίθετο: όλα τα σημεία μας είναι πάνω στην ε."}, {"s": ["Τότε τα Α, Β, Γ είναι συνευθειακά: άτοπο. Άρα ένα τουλάχιστον από αυτά δεν ανήκει στην ε.", "Τότε η ε δεν υπάρχει.", "Τότε υπάρχουν δύο ευθείες από τα Α, Β."], "w": ["Αντίφαση με το βήμα 1.", "Αξίωμα Ι.1.", "Ορισμός."], "h": "Τι λέει το βήμα 1 για τα Α, Β, Γ;"}], "done": "Ένα «αυτονόητο» θεώρημα που χρειάζεται απόδειξη! Στο αξιωματικό σύστημα του Hilbert, ακόμη και το ότι υπάρχει σημείο εκτός μιας ευθείας πρέπει να προκύψει από τα αξιώματα."}, {"n": "Οι γωνίες της βάσης ισοσκελούς τριγώνου είναι ίσες (κατά Hilbert)", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνο ΑΒΓ με ΑΒ = ΑΓ.", "goal": "Β̂ = Γ̂", "fig": {"P": {"Α": [170, 40], "Β": [80, 220], "Γ": [260, 220]}, "s": "Α-Β Β-Γ Γ-Α", "tk": [["Α", "Β", 1], ["Α", "Γ", 1]]}, "st": [{"s": ["Θεωρούμε το τρίγωνο ΑΒΓ και το «ίδιο» τρίγωνο ως ΑΓΒ (με αντιστοιχία Α→Α, Β→Γ, Γ→Β).", "Φέρνουμε τη διχοτόμο ΑΔ.", "Φέρνουμε το ύψος ΑΔ."], "w": ["Ιδέα του Πάππου: συγκρίνουμε το τρίγωνο με τον εαυτό του, με άλλη αντιστοιχία κορυφών. Δεν χρειάζεται βοηθητική γραμμή.", "Κάθε γωνία έχει διχοτόμο.", "Μοναδική κάθετη."], "h": "Ο Hilbert δεν χρειάζεται βοηθητικές γραμμές. Τι γίνεται αν «διαβάσουμε» το τρίγωνο ανάποδα;"}, {"s": ["ΑΒ = ΑΓ, ΑΓ = ΑΒ και ΒΑ̂Γ = ΓΑ̂Β.", "ΑΒ = ΒΓ και ΑΓ = ΒΓ.", "Β̂ = Γ̂."], "w": ["Υπόθεση· και η γωνία είναι η ίδια γωνία (ΙΙΙ.4: κάθε γωνία είναι ίση με τον εαυτό της).", "Ισόπλευρο.", "Το ζητούμενο."], "h": "Ποια στοιχεία των «δύο» τριγώνων αντιστοιχούν;"}, {"s": ["ΑΒ̂Γ = ΑΓ̂Β", "ΑΒ̂Γ = ΒΑ̂Γ", "ΒΓ = ΓΒ"], "w": ["Αξίωμα ΙΙΙ.5: αν δύο τρίγωνα έχουν δύο πλευρές και την περιεχόμενη γωνία ίσες, έχουν και τις άλλες γωνίες ίσες.", "Θεώρημα ΠΓΠ του Ευκλείδη (με επίθεση).", "Ορισμός."], "h": "Ο Hilbert έχει ως αξίωμα ακριβώς αυτό που χρειαζόμαστε."}], "done": "Η απόδειξη του Πάππου (4ος αιώνας μ.Χ.) είναι πολύ πιο σύντομη από του Ευκλείδη (Ι.5, «η γέφυρα των γαϊδάρων»). Η λεγόμενη «γέφυρα των γαϊδάρων» πήρε το όνομά της επειδή πολλοί μαθητές «κολλούσαν» εκεί."}, {"n": "Δύο ευθείες κάθετες στην ίδια ευθεία δεν τέμνονται (ουδέτερη γεωμετρία)", "m": "Απαγωγή σε άτοπο", "giv": "Ευθείες α, β κάθετες στην ε στα Α, Β (Α ≠ Β).", "goal": "Οι α, β δεν τέμνονται (είναι παράλληλες).", "fig": {"P": {"Α": [90, 200], "Β": [260, 200], "Ρ": [175, 40], "_a": [20, 200], "_b": [340, 200], "_a1": [90, 30], "_b1": [260, 30], "Δ": [320, 200]}, "s": "_a-_b Α-_a1 Β-_b1", "ra": [["Α", "_b", "_a1"], ["Β", "_a", "_b1"]], "hide": "Ρ", "t": [[330, 190, "ε"], [80, 40, "α"], [272, 40, "β"]]}, "st": [{"s": ["Έστω ότι οι α, β τέμνονται σε ένα σημείο Ρ.", "Έστω ότι οι α, β είναι παράλληλες.", "Έστω ότι Α = Β."], "w": ["Υπόθεση της απαγωγής σε άτοπο.", "Το ζητούμενο.", "Από τα δεδομένα."], "h": "Υπέθεσε το αντίθετο του ζητουμένου.", "add": "Α-Ρ Β-Ρ", "pts": "Ρ"}, {"s": ["Στο τρίγωνο ΡΑΒ: ΡΑ̂Β = 90° και η εξωτερική γωνία στο Β, ΡΒ̂Δ, είναι επίσης 90°.", "ΡΑ̂Β + ΡΒ̂Α = 90°", "Το ΡΑΒ είναι ισόπλευρο."], "w": ["Οι α, β είναι κάθετες στην ε· η παραπληρωματική ορθής είναι ορθή.", "Άθροισμα γωνιών 180°.", "Ίσες πλευρές."], "h": "Κοίτα την εξωτερική γωνία στο Β.", "ang": [["Δ", "Β", "Ρ", "#d1495b"], ["Β", "Α", "Ρ", "#2e86ab"]]}, {"s": ["Άτοπο: από την Ι.16 η εξωτερική γωνία ΡΒ̂Δ πρέπει να είναι μεγαλύτερη από την απέναντι εσωτερική ΡΑ̂Β.", "Άτοπο: το άθροισμα των γωνιών του ΡΑΒ θα ήταν 180°.", "Δεν υπάρχει άτοπο."], "w": ["Πρόταση Ι.16 (εξωτερική γωνία), που ΔΕΝ χρησιμοποιεί το αξίωμα παραλληλίας.", "Ι.32 (άθροισμα 180°).", "Από το σχήμα."], "h": "Θέλουμε να μη χρησιμοποιήσουμε το αξίωμα των παραλλήλων. Ποιο θεώρημα της 6.1 μιλά για εξωτερικές γωνίες χωρίς αυτό;"}, {"s": ["Άρα οι α, β δεν τέμνονται: υπάρχουν παράλληλες ευθείες, ακόμη και χωρίς το αξίωμα παραλληλίας.", "Άρα από κάθε σημείο υπάρχει ακριβώς μία παράλληλη.", "Άρα οι α, β συμπίπτουν."], "w": ["Η υπόθεση οδήγησε σε αντίφαση.", "Αξίωμα IV.", "Αξίωμα Ι.1."], "h": "Τι αποδείξαμε και τι ΟΧΙ; Η μοναδικότητα της παραλλήλου είναι άλλο θέμα."}], "done": "Στην ουδέτερη γεωμετρία ΥΠΑΡΧΟΥΝ παράλληλες. Το αξίωμα IV δεν λέει ότι υπάρχει παράλληλη, αλλά ότι είναι ΜΟΝΑΔΙΚΗ. Στην υπερβολική γεωμετρία (6.5) υπάρχουν άπειρες."}];
  /*</S62>*/
  /*<S63>*/

  /* =====================================================================
     6.3 ΙΔΙΟΤΗΤΕΣ ΕΝΟΣ ΑΞΙΩΜΑΤΙΚΟΥ ΣΥΣΤΗΜΑΤΟΣ
     ===================================================================== */
  var AX6 = ['Α1 · Από δύο διαφορετικά σημεία διέρχεται ακριβώς μία ευθεία.', 'Α2 · Κάθε ευθεία έχει τουλάχιστον δύο σημεία.', 'Α3 · Υπάρχουν τρία σημεία που δεν ανήκουν στην ίδια ευθεία.', 'Α4 · Από σημείο εκτός ευθείας διέρχεται ακριβώς μία ευθεία που δεν την τέμνει.'];
  var NM6 = ['Α', 'Β', 'Γ', 'Δ', 'Ε', 'Ζ', 'Η', 'Θ', 'Ι'];
  function grid9() { var P = [], L = [], i, j; for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) P.push([200 + j * 110, 90 + i * 110]);
    function id(r, c) { return ((r % 3) + 3) % 3 * 3 + ((c % 3) + 3) % 3; }
    for (i = 0; i < 3; i++) { L.push([id(i, 0), id(i, 1), id(i, 2)]); L.push([id(0, i), id(1, i), id(2, i)]); L.push([id(0, i), id(1, i + 1), id(2, i + 2)]); L.push([id(0, i), id(1, i - 1), id(2, i - 2)]); }
    return { P: P, L: L }; }
  var MODELS6 = [
    { n: 'Τρία σημεία', P: [[310, 70], [180, 300], [440, 300]], L: [[0, 1], [1, 2], [2, 0]] },
    { n: 'Τέσσερα σημεία', P: [[200, 90], [420, 90], [420, 310], [200, 310]], L: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3]] },
    { n: 'Πέντε σημεία', P: [[310, 60], [450, 160], [395, 320], [225, 320], [170, 160]], L: [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]] },
    { n: 'Επίπεδο Fano (7 σημεία)', P: [[310, 50], [190, 260], [430, 260], [250, 155], [310, 260], [370, 155], [310, 190]], L: [[0, 3, 1], [1, 4, 2], [2, 5, 0], [0, 6, 4], [1, 6, 5], [2, 6, 3], [3, 4, 5]] },
    { n: 'Εννέα σημεία (3 × 3)', P: grid9().P, L: grid9().L },
    { n: 'Όλα σε μία ευθεία', P: [[150, 200], [260, 200], [370, 200], [480, 200]], L: [[0, 1, 2, 3]] },
    { n: 'Δύο ξεχωριστές ευθείες', P: [[180, 120], [440, 120], [180, 290], [440, 290]], L: [[0, 1], [2, 3]] }
  ];
  function checkAx6(M) {
    var n = M.P.length, L = M.L, res = [], why = [], i, j, k;
    function on(p, l) { return l.indexOf(p) >= 0; }
    var a1 = true, w1 = '';
    for (i = 0; i < n && a1; i++) for (j = i + 1; j < n && a1; j++) { var c = L.filter(function (l) { return on(i, l) && on(j, l); }).length; if (c !== 1) { a1 = false; w1 = 'Από τα ' + NM6[i] + ', ' + NM6[j] + ' διέρχονται ' + c + ' ευθείες.'; } }
    res.push(a1); why.push(a1 ? 'Κάθε ζευγάρι σημείων έχει ακριβώς μία ευθεία.' : w1);
    var bad2 = L.filter(function (l) { return l.length < 2; }); res.push(!bad2.length); why.push(bad2.length ? 'Υπάρχει ευθεία με λιγότερα από δύο σημεία.' : 'Όλες οι ευθείες έχουν τουλάχιστον δύο σημεία.');
    var a3 = false; for (i = 0; i < n && !a3; i++) for (j = i + 1; j < n && !a3; j++) for (k = j + 1; k < n && !a3; k++) if (!L.some(function (l) { return on(i, l) && on(j, l) && on(k, l); })) a3 = true;
    res.push(a3); why.push(a3 ? 'Υπάρχουν τρία σημεία που δεν είναι σε μία ευθεία.' : 'Όλα τα σημεία ανήκουν στην ίδια ευθεία.');
    var a4 = true, w4 = 'Για κάθε ευθεία και σημείο εκτός της υπάρχει ακριβώς μία παράλληλη.', vac = true;
    L.forEach(function (l, li) { for (var p = 0; p < n; p++) { if (on(p, l)) continue; vac = false; var c = L.filter(function (m) { return on(p, m) && !m.some(function (q) { return on(q, l); }); }).length;
      if (c !== 1 && a4) { a4 = false; w4 = 'Από το ' + NM6[p] + ' εκτός της ευθείας {' + l.map(function (q) { return NM6[q]; }).join(', ') + '} διέρχονται ' + c + ' ευθείες που δεν την τέμνουν.'; } } });
    if (vac) w4 = 'Δεν υπάρχει σημείο εκτός ευθείας, άρα το Α4 ισχύει «κενά» (δεν έχει τι να ελέγξει).';
    res.push(a4); why.push(w4); return { r: res, w: why };
  }
  function ModelApp6(root) {
    var VW = 620, VH = 380;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Μοντέλο: ', b0));
    MODELS6.forEach(function (m, i) { K.el('option', null, m.n, selM).value = i; });
    var svg = K.board(root, VW, VH, 'Πεπερασμένα μοντέλα αξιωμάτων'), tbl = K.el('table', 'k4-twocol k6-axtbl', null, root), b1 = K.bar(root), inf = K.info(root), pred = {}, shown = false;
    K.btn(b1, 'Έλεγχος ✓', null, function () { shown = true; render(); });
    var COLS = ['#2e86ab', '#d1495b', '#2f7a4a', '#e07a00', '#6a4c93', '#8a6524', '#17a2b8', '#c2185b', '#558b2f', '#5d4037', '#455a64', '#ef6c00'];
    function drawModel(M) {
      bg(svg, VW, VH);
      M.L.forEach(function (l, li) { var col = COLS[li % COLS.length], P = l.map(function (i) { return M.P[i]; });
        if (P.length === 2 || polyArea(P) < 1) { var A = P[0], B = P[0], dmax = -1; P.forEach(function (x) { P.forEach(function (y) { var d = vd(x, y); if (d > dmax) { dmax = d; A = x; B = y; } }); }); seg(svg, A, B, col, 2.6); }
        else if (P.length === 3) { var O = circumC(P[0], P[1], P[2]); circ(svg, O, vd(O, P[0]), col, 2.6); }
        else K.mk('polygon', { points: K.P(P), fill: 'none', stroke: col, 'stroke-width': 2.4, 'stroke-dasharray': '6 4' }, svg); });
      M.P.forEach(function (p, i) { K.mk('circle', { cx: p[0], cy: p[1], r: 9, fill: '#fff', stroke: '#23262b', 'stroke-width': 2.4 }, svg); K.txt(svg, p[0] + 11, p[1] - 11, NM6[i], { 'font-size': 15, 'font-weight': 700, fill: '#23262b' }); });
    }
    function render() {
      var M = MODELS6[+selM.value], C = checkAx6(M); drawModel(M); K.clear(tbl);
      var tr = K.el('tr', null, null, tbl); K.el('th', null, 'Αξίωμα', tr); K.el('th', null, 'Η πρόβλεψή σου', tr); K.el('th', null, 'Έλεγχος', tr);
      AX6.forEach(function (a, i) { tr = K.el('tr', null, null, tbl); K.el('td', null, a, tr); var td = K.el('td', null, null, tr);
        ['ισχύει', 'δεν ισχύει'].forEach(function (t, v) { var b = K.btn(td, t, null, function () { pred[i] = v === 0; shown = false; render(); }, 'tool-btn k5-tb'); if (pred[i] === (v === 0)) b.classList.add('on'); });
        var r = K.el('td', null, shown ? ((C.r[i] ? '✓ ' : '✗ ') + C.w[i]) : '…', tr); if (shown) { r.style.color = C.r[i] ? '#2f7a4a' : '#d1495b'; if (pred[i] !== undefined && pred[i] !== C.r[i]) r.style.background = '#fbecee'; } });
      if (!shown) { K.say(inf, 'Οι «ευθείες» είναι σύνολα σημείων (κάθε χρώμα μία ευθεία, ακόμη και αν είναι κύκλος). Πρόβλεψε για κάθε αξίωμα αν ισχύει σε αυτό το μοντέλο και πάτα «Έλεγχος».'); return; }
      var fails = []; C.r.forEach(function (x, i) { if (!x) fails.push(i); });
      var ok = 0, tot = 0; AX6.forEach(function (a, i) { if (pred[i] !== undefined) { tot++; if (pred[i] === C.r[i]) ok++; } });
      var msg = (tot ? 'Σωστές προβλέψεις: ' + ok + ' / ' + tot + '. ' : '');
      if (!fails.length) msg += 'Όλα τα αξιώματα ισχύουν: το μοντέλο αποδεικνύει ότι τα Α1–Α4 είναι ΣΥΝΕΠΗ (δεν οδηγούν σε αντίφαση).' + (+selM.value === 4 ? ' Και είναι το ΔΕΥΤΕΡΟ τέτοιο μοντέλο, με άλλο πλήθος σημείων από το μοντέλο των τεσσάρων σημείων: τα αξιώματα ΔΕΝ καθορίζουν μία μόνο γεωμετρία.' : '');
      else if (fails.length === 1) msg += 'Ισχύουν όλα εκτός από το Α' + (fails[0] + 1) + ': το μοντέλο αποδεικνύει ότι το Α' + (fails[0] + 1) + ' είναι ΑΝΕΞΑΡΤΗΤΟ από τα άλλα (δεν αποδεικνύεται από αυτά).';
      else msg += 'Δεν ισχύουν ' + fails.length + ' αξιώματα: αυτό το μοντέλο δεν μας λέει κάτι για την ανεξαρτησία.';
      K.say(inf, msg, !fails.length || fails.length === 1 ? 'ok' : null);
    }
    selM.addEventListener('change', function () { pred = {}; shown = false; render(); }); render();
  }
  CLS6['s6-3'] = { cats: [['Συνέπεια', '#2f7a4a'], ['Ανεξαρτησία', '#e07a00'], ['Πληρότητα', '#6a4c93']], intro: 'Ποια ιδιότητα ενός αξιωματικού συστήματος εξετάζει (ή αποδεικνύει) κάθε πρόταση;', items: [
    ['Βρήκαμε ένα μοντέλο όπου ισχύουν όλα τα αξιώματα.', 0, 'Ένα μοντέλο όλων των αξιωμάτων δείχνει ότι δεν υπάρχει αντίφαση: συνέπεια.'],
    ['Βρήκαμε μοντέλο όπου ισχύουν όλα τα αξιώματα εκτός από το Α4.', 1, 'Αν το Α4 αποδεικνυόταν από τα άλλα, θα ίσχυε σε κάθε μοντέλο τους: ανεξαρτησία.'],
    ['Από τα αξιώματα δεν μπορεί να αποδειχθεί ταυτόχρονα μια πρόταση και η άρνησή της.', 0, 'Αυτός είναι ο ορισμός της συνέπειας.'],
    ['Κάθε πρόταση της θεωρίας ή αποδεικνύεται ή διαψεύδεται από τα αξιώματα.', 2, 'Ορισμός της πληρότητας.'],
    ['Δύο μοντέλα: στο ένα μια πρόταση Π ισχύει, στο άλλο όχι.', 2, 'Τότε η Π ούτε αποδεικνύεται ούτε διαψεύδεται: το σύστημα δεν είναι πλήρες.'],
    ['Κανένα αξίωμα δεν είναι περιττό.', 1, 'Αυτό σημαίνει ότι κάθε αξίωμα είναι ανεξάρτητο από τα άλλα.'],
    ['Το μοντέλο του Poincaré δείχνει ότι η υπερβολική γεωμετρία δεν έχει αντιφάσεις, αν δεν έχει και η Ευκλείδεια.', 0, 'Σχετική συνέπεια: το μοντέλο «χτίζεται» μέσα στην Ευκλείδεια γεωμετρία.'],
    ['Για 2000 χρόνια οι μαθηματικοί προσπαθούσαν να αποδείξουν το 5ο αίτημα από τα άλλα.', 1, 'Το ερώτημα ήταν αν το 5ο αίτημα είναι ανεξάρτητο· είναι!']
  ] };

  PROOFS5['s6-3'] = [{"n": "Υπάρχουν τουλάχιστον τρεις ευθείες", "m": "Ευθεία απόδειξη", "giv": "Τα αξιώματα Α1–Α3.", "goal": "Υπάρχουν τρεις διαφορετικές ευθείες.", "fig": {"P": {"Α": [180, 40], "Β": [70, 220], "Γ": [290, 220]}, "s": ""}, "st": [{"s": ["Υπάρχουν τρία σημεία Α, Β, Γ που δεν ανήκουν στην ίδια ευθεία.", "Υπάρχουν τρεις ευθείες.", "Υπάρχουν δύο ευθείες."], "w": ["Αξίωμα Α3.", "Το ζητούμενο.", "Α2."], "h": "Ξεκίνα από το αξίωμα που εξασφαλίζει «αρκετά» σημεία."}, {"s": ["Ορίζονται οι ευθείες ΑΒ, ΒΓ και ΓΑ.", "Ορίζεται μία ευθεία ΑΒΓ.", "Ορίζεται μόνο η ΑΒ."], "w": ["Αξίωμα Α1: από δύο διαφορετικά σημεία διέρχεται ευθεία.", "Α3.", "Α2."], "h": "Ποιο αξίωμα δίνει ευθεία από δύο σημεία;", "add": "Α-Β Β-Γ Γ-Α"}, {"s": ["Οι ΑΒ, ΒΓ, ΓΑ είναι διαφορετικές: αν π.χ. ΑΒ = ΒΓ, τα Α, Β, Γ θα ήταν στην ίδια ευθεία, αντίθετα με το Α3.", "Οι ΑΒ, ΒΓ, ΓΑ μπορεί να συμπίπτουν.", "Οι ΑΒ, ΒΓ, ΓΑ είναι παράλληλες."], "w": ["Απαγωγή σε άτοπο μέσα στην απόδειξη.", "Α1.", "Α4."], "h": "Τι θα σήμαινε αν δύο από αυτές ήταν η ίδια ευθεία;"}], "done": "Παρατήρησε: η απόδειξη δεν ξέρει τι είναι «σημείο» ή «ευθεία». Ισχύει σε ΚΑΘΕ μοντέλο των Α1–Α3: στο τρίγωνο, στο Fano, στο κανονικό επίπεδο."}, {"n": "Το Α4 είναι ανεξάρτητο από τα Α1–Α3", "m": "Απαγωγή σε άτοπο", "giv": "Το μοντέλο των τριών σημείων: σημεία Α, Β, Γ και «ευθείες» {Α,Β}, {Β,Γ}, {Γ,Α}.", "goal": "Το Α4 δεν αποδεικνύεται από τα Α1–Α3.", "fig": {"P": {"Α": [180, 40], "Β": [70, 220], "Γ": [290, 220]}, "s": "Α-Β Β-Γ Γ-Α"}, "st": [{"s": ["Στο μοντέλο ισχύουν τα Α1, Α2, Α3.", "Στο μοντέλο ισχύουν όλα τα αξιώματα.", "Στο μοντέλο δεν ισχύει το Α3."], "w": ["Έλεγχος: κάθε ζεύγος έχει μία ευθεία, κάθε ευθεία έχει δύο σημεία, τα Α, Β, Γ δεν είναι σε μία ευθεία.", "Είναι μοντέλο.", "Τρία σημεία μόνο."], "h": "Έλεγξε ένα-ένα τα Α1, Α2, Α3 στο μοντέλο."}, {"s": ["Στο μοντέλο ΔΕΝ ισχύει το Α4: από το Γ, εκτός της {Α,Β}, δεν υπάρχει ευθεία που να μην την τέμνει.", "Από το Γ υπάρχει ακριβώς μία παράλληλη.", "Από το Γ υπάρχουν δύο παράλληλες."], "w": ["Οι ευθείες από το Γ είναι {Β,Γ} και {Γ,Α}, και οι δύο τέμνουν την {Α,Β}.", "Α4.", "Από το σχήμα."], "h": "Ποιες «ευθείες» περνούν από το Γ;", "hl": "Α-Β"}, {"s": ["Έστω ότι το Α4 αποδεικνυόταν από τα Α1–Α3.", "Έστω ότι το Α4 είναι ψευδές.", "Έστω ότι το μοντέλο είναι λάθος."], "w": ["Υπόθεση της απαγωγής σε άτοπο.", "Από το βήμα 2.", "Ορισμός μοντέλου."], "h": "Υπόθεσε το αντίθετο του ζητουμένου."}, {"s": ["Τότε θα ίσχυε σε κάθε μοντέλο των Α1–Α3, και σε αυτό: άτοπο. Άρα το Α4 είναι ανεξάρτητο.", "Τότε το μοντέλο θα ήταν λάθος.", "Τότε θα έπρεπε να προσθέσουμε σημεία."], "w": ["Ό,τι αποδεικνύεται από κάποια αξιώματα ισχύει σε κάθε μοντέλο τους (οι αποδείξεις δεν «βλέπουν» την ερμηνεία).", "Ορισμός μοντέλου.", "Α3."], "h": "Μια απόδειξη δεν ξέρει τι είναι «σημείο»: ισχύει για κάθε ερμηνεία."}], "done": "Με ακριβώς αυτόν τον τρόπο αποδείχθηκε, τον 19ο αιώνα, ότι το 5ο αίτημα είναι ανεξάρτητο από τα άλλα: με ένα μοντέλο όπου ισχύουν όλα εκτός από αυτό (6.5)."}, {"n": "Τα Α1–Α4 είναι συνεπή", "m": "Απαγωγή σε άτοπο", "giv": "Το μοντέλο των τεσσάρων σημείων Α, Β, Γ, Δ, με «ευθείες» όλα τα ζευγάρια.", "goal": "Από τα Α1–Α4 δεν προκύπτει αντίφαση.", "fig": {"P": {"Α": [90, 50], "Β": [270, 50], "Γ": [270, 220], "Δ": [90, 220]}, "s": "Α-Β Β-Γ Γ-Δ Δ-Α Α-Γ Β-Δ"}, "st": [{"s": ["Στο μοντέλο ισχύουν και τα τέσσερα αξιώματα.", "Στο μοντέλο ισχύουν μόνο τα Α1–Α3.", "Στο μοντέλο δεν ισχύει το Α1."], "w": ["Έλεγχος: π.χ. για την ευθεία {Α,Β} και το Γ, η μόνη ευθεία από το Γ που δεν την τέμνει είναι η {Γ,Δ}.", "Δεν υπάρχουν παράλληλες.", "Οι διαγώνιοι τέμνονται."], "h": "Έλεγξε το Α4: ποιες «ευθείες» από το Γ δεν έχουν κοινό σημείο με την {Α,Β};", "hl": "Α-Β Γ-Δ"}, {"s": ["Έστω ότι από τα Α1–Α4 αποδεικνύεται μια πρόταση Π και η άρνησή της.", "Έστω ότι το μοντέλο είναι μοναδικό.", "Έστω ότι το Α4 είναι ανεξάρτητο."], "w": ["Υπόθεση της απαγωγής σε άτοπο (ορισμός της ασυνέπειας).", "Πληρότητα.", "Ανεξαρτησία."], "h": "Τι σημαίνει «ασυνεπές» σύστημα;"}, {"s": ["Τότε στο μοντέλο θα ίσχυαν και η Π και η άρνησή της: άτοπο, γιατί το μοντέλο είναι ένα συγκεκριμένο, πεπερασμένο αντικείμενο.", "Τότε το μοντέλο δεν θα υπήρχε.", "Τότε θα χρειαζόμασταν πέμπτο αξίωμα."], "w": ["Ό,τι αποδεικνύεται από τα αξιώματα ισχύει σε κάθε μοντέλο τους.", "Ορισμός.", "Ανεξαρτησία."], "h": "Μπορεί κάτι να ισχύει και να μην ισχύει σε ένα συγκεκριμένο σχήμα με 4 σημεία;"}], "done": "Για το Ευκλείδειο επίπεδο, που έχει άπειρα σημεία, η συνέπεια αποδεικνύεται με το μοντέλο ℝ² (συντεταγμένες). Είναι «σχετική» συνέπεια: η Γεωμετρία είναι συνεπής, αν είναι συνεπής η Άλγεβρα των πραγματικών αριθμών."}, {"n": "Τα Α1–Α3 δεν είναι πλήρη", "m": "Ευθεία απόδειξη", "giv": "Τα μοντέλα των τριών και των τεσσάρων σημείων.", "goal": "Υπάρχει πρόταση που ούτε αποδεικνύεται ούτε διαψεύδεται από τα Α1–Α3.", "fig": {"P": {"Α": [40, 60], "Β": [20, 200], "Γ": [150, 200], "Δ": [200, 50], "Ε": [330, 50], "Ζ": [330, 200], "Η": [200, 200]}, "s": "Α-Β Β-Γ Γ-Α Δ-Ε Ε-Ζ Ζ-Η Η-Δ Δ-Ζ Ε-Η"}, "st": [{"s": ["Παίρνουμε ως Π το Α4.", "Παίρνουμε ως Π το Α1.", "Παίρνουμε ως Π το Α3."], "w": ["Υποψήφια πρόταση που δεν «καθορίζεται» από τα Α1–Α3.", "Αξίωμα.", "Αξίωμα."], "h": "Ποια πρόταση ισχύει σε ένα μοντέλο των Α1–Α3 και όχι σε άλλο;"}, {"s": ["Η Π δεν αποδεικνύεται: στο μοντέλο των τριών σημείων τα Α1–Α3 ισχύουν, η Π όχι.", "Η Π αποδεικνύεται, γιατί ισχύει στο μοντέλο των τεσσάρων σημείων.", "Η Π είναι ψευδής."], "w": ["Ό,τι αποδεικνύεται ισχύει σε κάθε μοντέλο (προηγούμενη απόδειξη).", "Ένα μοντέλο αρκεί.", "Από το σχήμα."], "h": "Αρκεί ένα μοντέλο όπου ισχύει για να αποδειχθεί;"}, {"s": ["Ούτε η άρνηση της Π αποδεικνύεται: στο μοντέλο των τεσσάρων σημείων η Π ισχύει.", "Η άρνηση της Π αποδεικνύεται.", "Η άρνηση της Π είναι αξίωμα."], "w": ["Ίδιο σκεπτικό για την άρνηση.", "Μοντέλο τριών σημείων.", "Ορισμός."], "h": "Σε ποιο μοντέλο ισχύει η Π;"}, {"s": ["Άρα τα Α1–Α3 δεν είναι πλήρη: υπάρχουν «διαφορετικές γεωμετρίες» που τα ικανοποιούν.", "Άρα τα Α1–Α3 είναι ασυνεπή.", "Άρα το Α3 είναι περιττό."], "w": ["Ορισμός της πληρότητας.", "Αντίφαση.", "Ανεξαρτησία."], "h": "Τι λέει ο ορισμός της πληρότητας;"}], "done": "Η ουδέτερη γεωμετρία είναι ακριβώς τέτοια: δεν «αποφασίζει» για το αίτημα των παραλλήλων. Η Ευκλείδεια και η υπερβολική γεωμετρία είναι δύο μοντέλα της."}];
  /*</S63>*/
  /*<S64>*/

  /* =====================================================================
     6.4 ΤΟ 5ο ΑΙΤΗΜΑ
     ===================================================================== */
  CLS6['s6-4'] = { cats: [['Ισοδύναμη με το 5ο αίτημα', '#d1495b'], ['Θεώρημα ουδέτερης γεωμετρίας', '#2e86ab']], intro: 'Ποιες προτάσεις είναι ισοδύναμες με το 5ο αίτημα (στην ουδέτερη γεωμετρία) και ποιες αποδεικνύονται χωρίς αυτό;', items: [
    ['Από σημείο εκτός ευθείας διέρχεται μία μόνο παράλληλη προς αυτήν (Playfair).', 0, 'Είναι η πιο γνωστή ισοδύναμη μορφή.'],
    ['Το άθροισμα των γωνιών κάθε τριγώνου είναι 180°.', 0, 'Στην υπερβολική γεωμετρία είναι μικρότερο από 180°.'],
    ['Υπάρχουν δύο τρίγωνα όμοια αλλά όχι ίσα (Wallis).', 0, 'Στην υπερβολική γεωμετρία, ίσες γωνίες σημαίνει ίσα τρίγωνα!'],
    ['Υπάρχει ορθογώνιο (τετράπλευρο με τέσσερις ορθές γωνίες).', 0, 'Στην υπερβολική γεωμετρία δεν υπάρχουν ορθογώνια.'],
    ['Από τρία μη συνευθειακά σημεία διέρχεται πάντα κύκλος (Bolyai).', 0, 'Στην υπερβολική γεωμετρία οι μεσοκάθετοι μπορεί να μην τέμνονται.'],
    ['Ισχύει το Πυθαγόρειο θεώρημα.', 0, 'Σε μη ευκλείδειες γεωμετρίες ισχύουν άλλοι τύποι.'],
    ['Η εξωτερική γωνία τριγώνου είναι μεγαλύτερη από κάθε απέναντι εσωτερική (Ι.16).', 1, 'Ο Ευκλείδης την αποδεικνύει πριν χρησιμοποιήσει το 5ο αίτημα.'],
    ['Οι κατακορυφήν γωνίες είναι ίσες.', 1, 'Χρειάζεται μόνο παραπληρωματικές γωνίες.'],
    ['Το κριτήριο ισότητας ΠΠΠ.', 1, 'Δεν χρειάζεται παράλληλες.'],
    ['Δύο ευθείες κάθετες στην ίδια ευθεία δεν τέμνονται.', 1, 'Το αποδείξαμε στην 6.2 με την Ι.16.'],
    ['Το άθροισμα των γωνιών κάθε τριγώνου είναι το πολύ 180° (Saccheri–Legendre).', 1, 'Θεώρημα της ουδέτερης γεωμετρίας: το «≤» ισχύει πάντα, το «=» θέλει το 5ο αίτημα.'],
    ['Στο τετράπλευρο Saccheri οι δύο γωνίες της κορυφής είναι ίσες.', 1, 'Αποδεικνύεται με ίσα τρίγωνα (δες τις αποδείξεις).']
  ] };
  function SaccheriApp6(root) {
    var VW = 620, VH = 420;
    var b0 = K.bar(root), selG = K.el('select', null, null, K.el('label', null, 'Γεωμετρία: ', b0));
    [['E', 'Ευκλείδεια'], ['H', 'Υπερβολική (δίσκος Poincaré)'], ['S', 'Σφαιρική']].forEach(function (o) { K.el('option', null, o[1], selG).value = o[0]; });
    var sl = K.el('div', 'k4-rngs', null, root), rB = rng(sl, 'βάση', 0.2, 2.4, 0.05, 1.6, draw), rA = rng(sl, 'πλευρές', 0.2, 1.4, 0.05, 1, draw);
    var svg = K.board(root, VW, VH, 'Το τετράπλευρο του Saccheri σε τρεις γεωμετρίες'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    function cm(z) { return z; }
    function hdist(p, q) { var dx = p[0] - q[0], dy = p[1] - q[1], num = Math.hypot(dx, dy), ax = 1 - (p[0] * q[0] + p[1] * q[1]), ay = -(p[1] * q[0] - p[0] * q[1]), den = Math.hypot(ax, ay); return 2 * Math.atanh(Math.min(0.999999, num / den)); }
    function tang(P, O, T) { var r = vsub(P, O), t = [-r[1], r[0]]; if (vdot(t, vsub(T, P)) < 0) t = vmul(t, -1); return vmul(t, 1 / Math.hypot(t[0], t[1])); }
    function angDeg(u, v) { return Math.acos(Math.max(-1, Math.min(1, vdot(u, v)))) * 180 / Math.PI; }
    function arcPath(O, r, P, Q, S, X0, Y0) { var a1 = Math.atan2(P[1] - O[1], P[0] - O[0]), a2 = Math.atan2(Q[1] - O[1], Q[0] - O[0]), d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; var pts = []; for (var k = 0; k <= 40; k++) { var a = a1 + d * k / 40; pts.push([X0 + S * (O[0] + r * Math.cos(a)), Y0 - S * (O[1] + r * Math.sin(a))]); } return pts; }
    function draw() {
      var G = selG.value, b = +rB.value, a = +rA.value, sumA, baseL, topL; bg(svg, VW, VH);
      var col = '#23262b', X0 = VW / 2, Y0 = 230;
      if (G === 'E') {
        var S = 130, A = [X0 - b / 2 * S, 330], B = [X0 + b / 2 * S, 330], C = [B[0], 330 - a * S], D = [A[0], 330 - a * S];
        K.mk('polygon', { points: K.P([A, B, C, D]), fill: 'rgba(242,204,143,.4)', stroke: col, 'stroke-width': 2.6 }, svg);
        rightAt(svg, A, B, D); rightAt(svg, B, A, C); arcAt(svg, D, mdeg(D, C), -90, 24, '#2f7a4a', 'rgba(47,122,74,.2)'); arcAt(svg, C, mdeg(C, B), -90, 24, '#2f7a4a', 'rgba(47,122,74,.2)');
        [['Α', A, -18, 18], ['Β', B, 8, 18], ['Γ', C, 8, -6], ['Δ', D, -18, -6]].forEach(function (q) { ptL(svg, q[1], q[0], '#23262b', q[2], q[3]); });
        sumA = 90; baseL = b; topL = b;
      } else if (G === 'H') {
        var S2 = 195, Y2 = 212; circ(svg, [X0, Y2], S2, '#8a8478', 1.6, '6 4');
        var xb = Math.tanh(b / 4), c = (1 + xb * xb) / (2 * xb), r = c - xb, Bh = [xb, 0], Ah = [-xb, 0];
        var lo = 0, hi = Math.PI, th;
        function legP(t) { return [c - r * Math.cos(t), r * Math.sin(t)]; }
        for (var it = 0; it < 60; it++) { th = (lo + hi) / 2; var p = legP(th); if (Math.hypot(p[0], p[1]) >= 0.9999 || hdist(Bh, p) > a) hi = th; else lo = th; }
        var Ch = legP(lo), Dh = [-Ch[0], Ch[1]], k = (Ch[0] * Ch[0] + Ch[1] * Ch[1] + 1) / (2 * Ch[1]), Ok = [0, k], Rk = Math.hypot(Ch[0], Ch[1] - k);
        var legR = arcPath([c, 0], r, Bh, Ch, S2, X0, Y2), legL = arcPath([-c, 0], r, Ah, Dh, S2, X0, Y2), top = arcPath(Ok, Rk, Ch, Dh, S2, X0, Y2);
        var poly = [[X0 + S2 * Ah[0], Y2], [X0 + S2 * Bh[0], Y2]].concat(legR).concat(top).concat(legL.slice().reverse());
        K.mk('polygon', { points: K.P(poly), fill: 'rgba(242,204,143,.4)', stroke: col, 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, svg);
        var tLeg = tang(Ch, [c, 0], Bh), tTop = tang(Ch, Ok, Dh); sumA = angDeg(tLeg, tTop);
        function sc(p) { return [X0 + S2 * p[0], Y2 - S2 * p[1]]; }
        [['Α', Ah, -18, 18], ['Β', Bh, 8, 18], ['Γ', Ch, 8, -6], ['Δ', Dh, -18, -6]].forEach(function (q) { ptL(svg, sc(q[1]), q[0], '#23262b', q[2], q[3]); });
        baseL = hdist(Ah, Bh); topL = hdist(Ch, Dh);
        K.txt(svg, X0 + S2 * 0.72, Y2 - S2 * 0.78, 'όριο του δίσκου', { 'font-size': 12, fill: '#8a8478' });
      } else {
        var S3 = 190, Y3 = 220, v = [Math.cos(a / 2), 0, Math.sin(a / 2)], e1 = [0, 1, 0], e2 = [-Math.sin(a / 2), 0, Math.cos(a / 2)];
        function sp(lat, lon) { return [Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat)]; }
        function pr(P) { return [X0 + S3 * (P[0] * e1[0] + P[1] * e1[1] + P[2] * e1[2]), Y3 - S3 * (P[0] * e2[0] + P[1] * e2[1] + P[2] * e2[2])]; }
        function d3(P, Q) { return P[0] * Q[0] + P[1] * Q[1] + P[2] * Q[2]; }
        function gc(P, Q) { var w = Math.acos(Math.max(-1, Math.min(1, d3(P, Q)))), pts = []; for (var k2 = 0; k2 <= 40; k2++) { var t = k2 / 40, s1 = Math.sin((1 - t) * w) / Math.sin(w), s2 = Math.sin(t * w) / Math.sin(w); pts.push(pr([s1 * P[0] + s2 * Q[0], s1 * P[1] + s2 * Q[1], s1 * P[2] + s2 * Q[2]])); } return pts; }
        circ(svg, [X0, Y3], S3, '#8a8478', 1.6);
        for (var la = -60; la <= 60; la += 30) { var ring = []; for (var lo2 = -90; lo2 <= 90; lo2 += 5) ring.push(pr(sp(la * Math.PI / 180, lo2 * Math.PI / 180))); K.mk('polyline', { points: K.P(ring), fill: 'none', stroke: '#e7e1d6', 'stroke-width': 1 }, svg); }
        var As = sp(0, -b / 2), Bs = sp(0, b / 2), Cs = sp(a, b / 2), Ds = sp(a, -b / 2);
        var poly2 = gc(As, Bs).concat(gc(Bs, Cs)).concat(gc(Cs, Ds)).concat(gc(Ds, As));
        K.mk('polygon', { points: K.P(poly2), fill: 'rgba(242,204,143,.45)', stroke: col, 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, svg);
        function tg(P, Q) { var dp = d3(P, Q), t = [Q[0] - dp * P[0], Q[1] - dp * P[1], Q[2] - dp * P[2]], n = Math.hypot(t[0], t[1], t[2]); return [t[0] / n, t[1] / n, t[2] / n]; }
        sumA = Math.acos(Math.max(-1, Math.min(1, d3(tg(Cs, Bs), tg(Cs, Ds))))) * 180 / Math.PI;
        [['Α', As, -18, 18], ['Β', Bs, 8, 18], ['Γ', Cs, 8, -6], ['Δ', Ds, -18, -6]].forEach(function (q) { ptL(svg, pr(q[1]), q[0], '#23262b', q[2], q[3]); });
        baseL = b; topL = Math.acos(d3(Cs, Ds));
      }
      var hyp = Math.abs(sumA - 90) < 0.05 ? 'ΟΡΘΗΣ' : sumA < 90 ? 'ΟΞΕΙΑΣ' : 'ΑΜΒΛΕΙΑΣ';
      live.innerHTML = '<span>Γ̂ = Δ̂ = ' + K.fmt(sumA, 2) + '°</span><span>βάση ΑΒ = ' + K.fmt(baseL, 3) + '</span><span>κορυφή ΓΔ = ' + K.fmt(topL, 3) + '</span><span style="color:#2f7a4a;border-color:#2f7a4a">υπόθεση της ' + hyp + ' γωνίας</span>';
      K.say(inf, G === 'E' ? 'Ευκλείδεια γεωμετρία: οι γωνίες της κορυφής είναι ορθές και ΓΔ = ΑΒ. Αυτή είναι η «υπόθεση της ορθής γωνίας» του Saccheri, ισοδύναμη με το 5ο αίτημα.' : G === 'H' ? 'Υπερβολική γεωμετρία: οι πλευρές είναι κάθετες στη βάση, αλλά οι γωνίες της κορυφής είναι ΟΞΕΙΕΣ και η κορυφή μεγαλύτερη από τη βάση. Ο Saccheri προσπάθησε να δείξει ότι αυτό οδηγεί σε άτοπο, και δεν τα κατάφερε, γιατί δεν οδηγεί! Μεγάλωσε τις πλευρές: οι γωνίες μικραίνουν.' : 'Σφαιρική γεωμετρία: οι γωνίες της κορυφής είναι ΑΜΒΛΕΙΕΣ. Ο Saccheri απέκλεισε σωστά αυτή την υπόθεση, γιατί υπέθετε ότι οι ευθείες είναι άπειρες (στη σφαίρα οι «ευθείες» είναι κλειστοί μέγιστοι κύκλοι).', 'ok');
    }
    selG.addEventListener('change', draw); draw();
  }

  PROOFS5['s6-4'] = [{"n": "Στο τετράπλευρο Saccheri οι γωνίες της κορυφής είναι ίσες", "m": "Ευθεία απόδειξη", "giv": "Τετράπλευρο ΑΒΓΔ με Α̂ = Β̂ = 90° και ΑΔ = ΒΓ (ουδέτερη γεωμετρία).", "goal": "Γ̂ = Δ̂", "fig": {"P": {"Α": [70, 210], "Β": [290, 210], "Γ": [290, 50], "Δ": [70, 50]}, "s": "Α-Β Β-Γ Γ-Δ Δ-Α", "ra": [["Α", "Β", "Δ"], ["Β", "Α", "Γ"]], "tk": [["Α", "Δ", 1], ["Β", "Γ", 1]]}, "st": [{"s": ["Τα τρίγωνα ΔΑΒ και ΓΒΑ είναι ίσα.", "Τα τρίγωνα ΔΑΒ και ΓΒΑ είναι όμοια.", "Τα τρίγωνα ΔΑΓ και ΓΒΔ είναι ίσα."], "w": ["ΑΔ = ΒΓ, Α̂ = Β̂ = 90°, ΑΒ κοινή: κριτήριο ΠΓΠ.", "Δύο γωνίες ίσες.", "ΠΠΠ."], "h": "Φέρε τις διαγωνίους. Ξεκίνα από τα τρίγωνα που έχουν την κοινή βάση ΑΒ.", "add": "Β-Δ Α-Γ", "hl": "Α-Δ Α-Β Β-Δ"}, {"s": ["ΒΔ = ΑΓ", "ΒΔ = ΑΒ", "ΑΓ = ΓΔ"], "w": ["Αντίστοιχες πλευρές των ίσων τριγώνων (απέναντι από τις ορθές γωνίες).", "Ισοσκελές.", "Ορθογώνιο."], "h": "Ποιες πλευρές είναι απέναντι από τις ίσες ορθές γωνίες;"}, {"s": ["Τα τρίγωνα ΑΔΓ και ΒΓΔ είναι ίσα.", "Τα τρίγωνα ΑΔΓ και ΒΓΔ είναι όμοια.", "Τα τρίγωνα ΑΔΓ και ΑΒΓ είναι ίσα."], "w": ["ΑΔ = ΒΓ, ΑΓ = ΒΔ, ΓΔ κοινή: κριτήριο ΠΠΠ.", "Δύο γωνίες ίσες.", "ΠΓΠ."], "h": "Τώρα κοίτα τα τρίγωνα με κοινή πλευρά τη ΓΔ.", "hl": "Α-Δ Α-Γ Γ-Δ"}, {"s": ["Δ̂ = Γ̂", "Δ̂ = Γ̂ = 90°", "Δ̂ + Γ̂ = 180°"], "w": ["Αντίστοιχες γωνίες των ίσων τριγώνων ΑΔΓ και ΒΓΔ.", "Άθροισμα γωνιών 360°.", "Παράλληλες."], "h": "Μπορούμε να πούμε ότι είναι ορθές; Όχι χωρίς το 5ο αίτημα!"}], "done": "Δεν χρησιμοποιήσαμε το 5ο αίτημα: το θεώρημα ισχύει και στην υπερβολική και στη σφαιρική γεωμετρία (δες το εργαστήριο). Το αν οι ίσες γωνίες είναι ορθές, οξείες ή αμβλείες είναι ακριβώς οι τρεις «υποθέσεις» του Saccheri."}, {"n": "Αν κάθε τρίγωνο έχει άθροισμα γωνιών 180°, οι γωνίες της κορυφής του Saccheri είναι ορθές", "m": "Ευθεία απόδειξη", "giv": "Τετράπλευρο Saccheri ΑΒΓΔ· κάθε τρίγωνο έχει άθροισμα γωνιών 180°.", "goal": "Γ̂ = Δ̂ = 90°", "fig": {"P": {"Α": [70, 210], "Β": [290, 210], "Γ": [290, 50], "Δ": [70, 50]}, "s": "Α-Β Β-Γ Γ-Δ Δ-Α", "ra": [["Α", "Β", "Δ"], ["Β", "Α", "Γ"]], "tk": [["Α", "Δ", 1], ["Β", "Γ", 1]]}, "st": [{"s": ["Η διαγώνιος ΒΔ χωρίζει το τετράπλευρο σε δύο τρίγωνα, ΑΒΔ και ΒΓΔ.", "Η διαγώνιος χωρίζει το τετράπλευρο σε δύο ίσα τρίγωνα.", "Φέρνουμε παράλληλη από το Δ στην ΑΒ."], "w": ["Το τετράπλευρο είναι κυρτό (αξιώματα διάταξης)· η ΒΔ είναι στο εσωτερικό των γωνιών Β και Δ.", "ΠΓΠ.", "Αίτημα παραλληλίας."], "h": "Χώρισε το τετράπλευρο σε τρίγωνα.", "add": "Β-Δ"}, {"s": ["Α̂ + Β̂ + Γ̂ + Δ̂ = 360°", "Α̂ + Β̂ + Γ̂ + Δ̂ = 180°", "Γ̂ + Δ̂ = 360°"], "w": ["Προσθέτουμε τα αθροίσματα των δύο τριγώνων (180° + 180°)· οι γωνίες στα Β, Δ «συναρμολογούνται».", "Ένα τρίγωνο.", "Από το σχήμα."], "h": "Κάθε τρίγωνο συνεισφέρει 180°."}, {"s": ["Γ̂ + Δ̂ = 180°", "Γ̂ + Δ̂ = 90°", "Γ̂ = 180°"], "w": ["Αφαιρούμε Α̂ + Β̂ = 180°.", "Μία ορθή.", "Εφεξής."], "h": "Οι γωνίες της βάσης είναι ορθές."}, {"s": ["Γ̂ = Δ̂ = 90°", "Γ̂ = 60°, Δ̂ = 120°", "Δεν προκύπτει κάτι."], "w": ["Οι γωνίες της κορυφής είναι ίσες (προηγούμενη απόδειξη) και έχουν άθροισμα 180°.", "Αριθμητική.", "Χρειάζεται το 5ο αίτημα."], "h": "Δύο ίσες γωνίες με άθροισμα 180°."}], "done": "Και αντίστροφα: αν οι γωνίες της κορυφής είναι ορθές, το άθροισμα γωνιών των τριγώνων είναι 180°. Όλες αυτές οι προτάσεις είναι ισοδύναμες με το 5ο αίτημα."}, {"n": "Με το αξίωμα παραλληλίας, το άθροισμα γωνιών τριγώνου είναι 180°", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνο ΑΒΓ· ισχύει το αξίωμα παραλληλίας (Playfair).", "goal": "Α̂ + Β̂ + Γ̂ = 180°", "fig": {"P": {"Α": [170, 50], "Β": [60, 210], "Γ": [290, 210], "Δ": [40, 50], "Ε": [320, 50]}, "s": "Α-Β Β-Γ Γ-Α", "hide": "Δ Ε"}, "st": [{"s": ["Από το Α φέρνουμε ευθεία ΔΕ με ΔΑ̂Β = Β̂ (εντός εναλλάξ). Η ΔΕ είναι παράλληλη στη ΒΓ.", "Από το Α φέρνουμε κάθετη στη ΒΓ.", "Από το Α φέρνουμε τη διχοτόμο."], "w": ["Ι.27 (ουδέτερη γεωμετρία): αν οι εντός εναλλάξ γωνίες είναι ίσες, οι ευθείες είναι παράλληλες. Δεν χρειάζεται το 5ο αίτημα.", "Μοναδική κάθετη.", "Ι.9."], "h": "Κατασκεύασε μια ευθεία από το Α με γωνία ίση με τη B̂.", "add": "Δ-Ε", "pts": "Δ Ε", "ang": [["Β", "Α", "Δ", "#2e86ab"], ["Γ", "Β", "Α", "#2e86ab"]]}, {"s": ["Η ΔΕ είναι η ΜΟΝΑΔΙΚΗ παράλληλη από το Α προς τη ΒΓ.", "Υπάρχουν πολλές παράλληλες από το Α.", "Η ΔΕ τέμνει τη ΒΓ."], "w": ["Αξίωμα παραλληλίας (Playfair): από το Α περνά το πολύ μία παράλληλη.", "Υπερβολική γεωμετρία.", "Από το σχήμα."], "h": "Εδώ μπαίνει το 5ο αίτημα."}, {"s": ["ΕΑ̂Γ = Γ̂", "ΕΑ̂Γ = Β̂", "ΕΑ̂Γ = 90°"], "w": ["Η ευθεία από το Α που σχηματίζει με την ΑΓ εντός εναλλάξ γωνία ίση με Γ̂ είναι παράλληλη στη ΒΓ (Ι.27)· λόγω μοναδικότητας (βήμα 2) είναι η ίδια η ΔΕ.", "Εντός εναλλάξ στην ΑΒ.", "Κάθετη."], "h": "Και για την πλευρά ΑΓ, η «σωστή» παράλληλη είναι η ίδια ΔΕ.", "ang": [["Γ", "Α", "Ε", "#e07a00"], ["Α", "Γ", "Β", "#e07a00"]]}, {"s": ["Β̂ + Α̂ + Γ̂ = ΔΑ̂Β + ΒΑ̂Γ + ΓΑ̂Ε = 180°", "Β̂ + Α̂ + Γ̂ = 360°", "Β̂ + Α̂ + Γ̂ < 180°"], "w": ["Οι τρεις γωνίες στο Α σχηματίζουν την ευθεία γωνία ΔΑ̂Ε.", "Πλήρης γωνία.", "Saccheri–Legendre."], "h": "Τι σχηματίζουν μαζί οι τρεις γωνίες στο Α;"}], "done": "Το λεπτό σημείο είναι το βήμα 3: η Ι.27 (ουδέτερη) δίνει παράλληλη, και το αξίωμα δίνει ότι είναι η ΜΟΝΗ. Στην υπερβολική γεωμετρία οι δύο «παράλληλες» των βημάτων 1 και 3 είναι διαφορετικές, και το άθροισμα βγαίνει μικρότερο από 180°."}];
  /*</S64>*/
  /*<S65>*/

  /* =====================================================================
     6.5 ΜΗ ΕΥΚΛΕΙΔΕΙΕΣ ΓΕΩΜΕΤΡΙΕΣ
     ===================================================================== */
  /* Γεωμετρία στον δίσκο του Poincaré (μοναδιαίος δίσκος) */
  function hpInv(z) { var q = z[0] * z[0] + z[1] * z[1]; return [z[0] / q, z[1] / q]; }
  function hpGeo(P, Q) { /* επιστρέφει {line:true} ή {c, r} */
    var cr = P[0] * Q[1] - P[1] * Q[0]; if (Math.abs(cr) < 1e-7) return { line: true };
    if (Math.hypot(P[0], P[1]) > 0.999 && Math.hypot(Q[0], Q[1]) > 0.999) { var det = P[0] * Q[1] - P[1] * Q[0], cx = (Q[1] - P[1]) / det, cy = (P[0] - Q[0]) / det; return { c: [cx, cy], r: Math.sqrt(cx * cx + cy * cy - 1) }; }
    var Ps = hpInv(Math.hypot(P[0], P[1]) > 1e-6 ? P : Q), O = circumC(P, Q, Ps); return { c: O, r: vd(O, P) };
  }
  function hpTan(P, Q) { var g = hpGeo(P, Q), t; if (g.line) t = vsub(Q, P); else { var r = vsub(P, g.c); t = [-r[1], r[0]]; if (vdot(t, vsub(Q, P)) < 0) t = vmul(t, -1); } return vmul(t, 1 / Math.hypot(t[0], t[1])); }
  function hpArc(P, Q, n) { var g = hpGeo(P, Q), pts = []; n = n || 40;
    if (g.line) { for (var k = 0; k <= n; k++) pts.push(vadd(P, vmul(vsub(Q, P), k / n))); return pts; }
    var a1 = Math.atan2(P[1] - g.c[1], P[0] - g.c[0]), a2 = Math.atan2(Q[1] - g.c[1], Q[0] - g.c[0]), d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    for (k = 0; k <= n; k++) { var a = a1 + d * k / n; pts.push([g.c[0] + g.r * Math.cos(a), g.c[1] + g.r * Math.sin(a)]); } return pts; }
  function hpEnds(P, Q) { /* ιδεατά άκρα της γεωδαισιακής */ var g = hpGeo(P, Q);
    if (g.line) { var u = vsub(Q, P); u = vmul(u, 1 / Math.hypot(u[0], u[1])); var b = vdot(P, u), c = vdot(P, P) - 1, s = Math.sqrt(b * b - c); return [vadd(P, vmul(u, -b - s)), vadd(P, vmul(u, -b + s))]; }
    var X = inter({ t: 'C', c: [0, 0], r: 1 }, { t: 'C', c: g.c, r: g.r }); return X.map(function (z) { return z.p; }); }
  function hpDirGeo(P, th) { /* γεωδαισιακή από P με διεύθυνση th: άκρα */ var t = [Math.cos(th), Math.sin(th)], n = [-t[1], t[0]], pn = vdot(P, n);
    if (Math.abs(pn) < 1e-9) { var b = vdot(P, t), c = vdot(P, P) - 1, s = Math.sqrt(b * b - c); return { line: true, e: [vadd(P, vmul(t, -b - s)), vadd(P, vmul(t, -b + s))] }; }
    var sP = (1 - vdot(P, P)) / (2 * pn), C = vadd(P, vmul(n, sP)), r = Math.abs(sP), X = inter({ t: 'C', c: [0, 0], r: 1 }, { t: 'C', c: C, r: r }); return { c: C, r: r, e: X.map(function (z) { return z.p; }) }; }
  function hpSep(e1, e2) { /* χωρίζουν τα άκρα; (τέμνονται οι γεωδαισιακές) */ function an(p) { return Math.atan2(p[1], p[0]); } var a = an(e1[0]), b = an(e1[1]); function between(x) { var lo = Math.min(a, b), hi = Math.max(a, b); return x > lo && x < hi; } return between(an(e2[0])) !== between(an(e2[1])); }
  function PoincareApp6(root) {
    var VW = 620, VH = 440, S = 200, X0 = 310, Y0 = 220;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Δραστηριότητα: ', b0));
    [['tri', 'Τρίγωνο και άθροισμα γωνιών'], ['par', 'Παράλληλες από ένα σημείο'], ['ruler', 'Πόσο απέχουν; (υπερβολική απόσταση)']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var svg = K.board(root, VW, VH, 'Ο δίσκος του Poincaré'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    function sc(p) { return [X0 + S * p[0], Y0 - S * p[1]]; } function un(q) { return [(q[0] - X0) / S, (Y0 - q[1]) / S]; }
    var T = [sc([-0.5, -0.35]), sc([0.55, -0.3]), sc([0.05, 0.6])], Lp = [sc([-0.6, -0.55]), sc([0.6, -0.5])], Pp = [sc([0.0, 0.35])];
    var pts = T.concat(Lp).concat(Pp);
    function poly(pts2, col, w, dash, fill) { var o = { points: K.P(pts2.map(sc)), fill: fill || 'none', stroke: col, 'stroke-width': w || 2.2 }; if (dash) o['stroke-dasharray'] = dash; K.mk(fill ? 'polygon' : 'polyline', o, svg); }
    function hd(p, q) { var num = Math.hypot(p[0] - q[0], p[1] - q[1]), ax = 1 - (p[0] * q[0] + p[1] * q[1]), ay = -(p[1] * q[0] - p[0] * q[1]); return 2 * Math.atanh(Math.min(0.9999999, num / Math.hypot(ax, ay))); }
    function draw() {
      var m = selM.value; bg(svg, VW, VH); K.mk('circle', { cx: X0, cy: Y0, r: S, fill: '#f7fbfd', stroke: '#2e86ab', 'stroke-width': 2 }, svg);
      if (m === 'tri') {
        var Z = T.map(un), sides = [hpArc(Z[0], Z[1]), hpArc(Z[1], Z[2]), hpArc(Z[2], Z[0])];
        poly(sides[0].concat(sides[1]).concat(sides[2]), '#23262b', 2.6, null, 'rgba(242,204,143,.45)');
        var ang = [0, 1, 2].map(function (i) { var P = Z[i], A = Z[(i + 1) % 3], B = Z[(i + 2) % 3]; return Math.acos(Math.max(-1, Math.min(1, vdot(hpTan(P, A), hpTan(P, B))))) * 180 / Math.PI; });
        var sum = ang[0] + ang[1] + ang[2];
        ['Α', 'Β', 'Γ'].forEach(function (n, i) { handle(svg, T[i], n, null, i === 2 ? 10 : i === 0 ? -22 : 10, i === 2 ? -8 : 18); });
        live.innerHTML = '<span>Â = ' + K.fmt(ang[0], 1) + '°</span><span>B̂ = ' + K.fmt(ang[1], 1) + '°</span><span>Γ̂ = ' + K.fmt(ang[2], 1) + '°</span><span style="color:#d1495b;border-color:#d1495b">άθροισμα = ' + K.fmt(sum, 1) + '°</span><span>εμβαδόν = π − άθροισμα = ' + K.fmt((180 - sum) * Math.PI / 180, 3) + '</span>';
        K.say(inf, 'Οι «ευθείες» του δίσκου είναι τόξα κύκλων κάθετα στο σύνορο (ή διάμετροι). Οι γωνίες μετριούνται όπως στο Ευκλείδειο επίπεδο, γιατί το μοντέλο διατηρεί τις γωνίες. Το άθροισμα είναι ΠΑΝΤΑ μικρότερο από 180°. Σύρε τις κορυφές κοντά στο σύνορο: το άθροισμα πλησιάζει το 0°! Κοντά στο κέντρο, το τρίγωνο μοιάζει Ευκλείδειο.', 'ok');
      } else if (m === 'par') {
        var A1 = un(Lp[0]), A2 = un(Lp[1]), P = un(Pp[0]), E = hpEnds(A1, A2);
        if (E.length < 2) return;
        var big = 0, cnt = 0;
        for (var th = 0; th < 180; th += 4) { var g = hpDirGeo(P, th * Math.PI / 180); if (!g.e || g.e.length < 2) continue; var meets = hpSep(E, g.e); if (!meets) cnt++; poly(hpArc(g.e[0], g.e[1], 50), meets ? '#d9d3c6' : '#2f7a4a', meets ? 1 : 1.6); }
        poly(hpArc(E[0], E[1], 60), '#23262b', 3);
        [0, 1].forEach(function (i) { poly(hpArc(P, E[i], 50).concat([]), '#d1495b', 2.4); });
        E.forEach(function (e) { ptL(svg, sc(e), '', '#23262b', 0, 0, 5); });
        handle(svg, Lp[0], '', '#6a4c93'); handle(svg, Lp[1], 'ε', '#6a4c93', 10, 18); handle(svg, Pp[0], 'Ρ', '#d1495b');
        live.innerHTML = '<span>από τις ' + 45 + ' δοκιμαστικές «ευθείες» από το Ρ, δεν τέμνουν την ε: ' + cnt + '</span><span style="color:#d1495b;border-color:#d1495b">2 οριακές παράλληλες</span>';
        K.say(inf, 'Από το Ρ περνούν ΑΠΕΙΡΕΣ ευθείες που δεν τέμνουν την ε (πράσινες). Οι δύο κόκκινες είναι οι «οριακές» παράλληλες: τείνουν προς τα άκρα της ε στο σύνορο, που ΔΕΝ είναι σημεία του επιπέδου. Το αξίωμα παραλληλίας δεν ισχύει, όλα τα άλλα αξιώματα του Hilbert ισχύουν. Σύρε τα σημεία.', 'ok');
      } else {
        var Pa = un(T[0]), Pb = un(T[1]), dd = hd(Pa, Pb), eu = Math.hypot(Pa[0] - Pb[0], Pa[1] - Pb[1]);
        poly(hpArc(Pa, Pb, 60), '#23262b', 3);
        var n2 = Math.min(40, Math.floor(dd / 0.5)), ticks = [];
        for (var k = 1; k <= n2; k++) { var lo = 0, hi = 1, arc = hpArc(Pa, Pb, 400), tgt = k * 0.5, best = arc[0]; for (var j = 0; j < arc.length; j++) { if (hd(Pa, arc[j]) >= tgt) { best = arc[j]; break; } } ticks.push(best); }
        ticks.forEach(function (q) { ptL(svg, sc(q), '', '#e07a00', 0, 0, 3.5); });
        handle(svg, T[0], 'Α', null, -18, -8); handle(svg, T[1], 'Β', null, 10, -8);
        live.innerHTML = '<span>υπερβολική απόσταση ΑΒ = ' + K.fmt(dd, 3) + '</span><span>Ευκλείδεια (στην εικόνα) = ' + K.fmt(eu, 3) + '</span><span>πορτοκαλί σημάδια κάθε 0,5</span>';
        K.say(inf, 'Τα πορτοκαλί σημάδια απέχουν ΙΣΑ (0,5) στην υπερβολική γεωμετρία, αλλά στην εικόνα «στριμώχνονται» κοντά στο σύνορο. Ένας κάτοικος του δίσκου που περπατά προς το σύνορο δεν φτάνει ποτέ: το σύνορο είναι σε άπειρη απόσταση! Σύρε το Β προς το σύνορο.', 'ok');
      }
    }
    dragPts(svg, pts, draw, { active: function (i) { var m = selM.value; return m === 'tri' ? i < 3 : m === 'par' ? i >= 3 : i < 2; }, constrain: function (i, q) { var u = un(q), r = Math.hypot(u[0], u[1]); if (r > 0.97) u = vmul(u, 0.97 / r); return sc(u); } });
    selM.addEventListener('change', draw); draw();
  }
  function SphereApp6(root) {
    var VW = 620, VH = 440, S = 190, X0 = 310, Y0 = 225, tilt = 25 * Math.PI / 180;
    var vdir = [Math.cos(tilt), 0, Math.sin(tilt)], e1 = [0, 1, 0], e2 = [-Math.sin(tilt), 0, Math.cos(tilt)];
    var b0 = K.bar(root); K.btn(b0, 'Τρίγωνο 90°–90°–90°', null, function () { setLL([[0, -45], [0, 45], [90, 0]]); draw(); }); K.btn(b0, 'Μικρό τρίγωνο', null, function () { setLL([[20, -8], [20, 8], [33, 0]]); draw(); }); K.btn(b0, 'Μεγάλο τρίγωνο', null, function () { setLL([[-12, -55], [-8, 60], [62, 5]]); draw(); });
    var svg = K.board(root, VW, VH, 'Τρίγωνα πάνω σε σφαίρα'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    function d3(P, Q) { return P[0] * Q[0] + P[1] * Q[1] + P[2] * Q[2]; }
    function sp(la, lo) { la *= Math.PI / 180; lo *= Math.PI / 180; return [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)]; }
    function pr(P) { return [X0 + S * d3(P, e1), Y0 - S * d3(P, e2)]; }
    function unpr(q) { var u = (q[0] - X0) / S, v = (Y0 - q[1]) / S, r = Math.hypot(u, v); if (r > 0.98) { u *= 0.98 / r; v *= 0.98 / r; } var w = Math.sqrt(Math.max(0, 1 - u * u - v * v)); return [u * e1[0] + v * e2[0] + w * vdir[0], u * e1[1] + v * e2[1] + w * vdir[1], u * e1[2] + v * e2[2] + w * vdir[2]]; }
    var V = [], scr = [];
    function setLL(L) { V = L.map(function (x) { return sp(x[0], x[1]); }); scr.length = 0; V.forEach(function (p) { scr.push(pr(p)); }); }
    setLL([[0, -45], [0, 45], [90, 0]]);
    function gc(P, Q) { var w = Math.acos(Math.max(-1, Math.min(1, d3(P, Q)))), pts = []; for (var k = 0; k <= 48; k++) { var t = k / 48, s1 = Math.sin((1 - t) * w) / Math.sin(w), s2 = Math.sin(t * w) / Math.sin(w); pts.push([s1 * P[0] + s2 * Q[0], s1 * P[1] + s2 * Q[1], s1 * P[2] + s2 * Q[2]]); } return pts; }
    function tg(P, Q) { var dp = d3(P, Q), t = [Q[0] - dp * P[0], Q[1] - dp * P[1], Q[2] - dp * P[2]], n = Math.hypot(t[0], t[1], t[2]); return [t[0] / n, t[1] / n, t[2] / n]; }
    function draw() {
      bg(svg, VW, VH); K.mk('circle', { cx: X0, cy: Y0, r: S, fill: '#f7fbfd', stroke: '#2e86ab', 'stroke-width': 2 }, svg);
      for (var la = -60; la <= 60; la += 30) { var ring = []; for (var lo = -180; lo <= 180; lo += 5) { var p = sp(la, lo); if (d3(p, vdir) > 0) ring.push(pr(p)); else if (ring.length) { K.mk('polyline', { points: K.P(ring), fill: 'none', stroke: '#e1dbcf', 'stroke-width': 1 }, svg); ring = []; } } if (ring.length) K.mk('polyline', { points: K.P(ring), fill: 'none', stroke: '#e1dbcf', 'stroke-width': 1 }, svg); }
      for (var lo2 = -180; lo2 < 180; lo2 += 30) { var mer = []; for (var la2 = -90; la2 <= 90; la2 += 5) { var q = sp(la2, lo2); if (d3(q, vdir) > 0) mer.push(pr(q)); } if (mer.length > 1) K.mk('polyline', { points: K.P(mer), fill: 'none', stroke: '#e1dbcf', 'stroke-width': 1 }, svg); }
      var poly = gc(V[0], V[1]).concat(gc(V[1], V[2])).concat(gc(V[2], V[0])).map(pr);
      K.mk('polygon', { points: K.P(poly), fill: 'rgba(242,204,143,.5)', stroke: '#23262b', 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, svg);
      var ang = [0, 1, 2].map(function (i) { return Math.acos(Math.max(-1, Math.min(1, d3(tg(V[i], V[(i + 1) % 3]), tg(V[i], V[(i + 2) % 3]))))) * 180 / Math.PI; }), sum = ang[0] + ang[1] + ang[2], exc = (sum - 180) * Math.PI / 180;
      ['Α', 'Β', 'Γ'].forEach(function (n, i) { handle(svg, scr[i], n, null, i === 0 ? -22 : 10, i === 2 ? -10 : 18); });
      live.innerHTML = '<span>Â = ' + K.fmt(ang[0], 1) + '°</span><span>B̂ = ' + K.fmt(ang[1], 1) + '°</span><span>Γ̂ = ' + K.fmt(ang[2], 1) + '°</span><span style="color:#2f7a4a;border-color:#2f7a4a">άθροισμα = ' + K.fmt(sum, 1) + '°</span><span>εμβαδόν (R = 1) = ' + K.fmt(exc, 3) + ' = ' + K.fmt(exc / (4 * Math.PI) * 100, 1) + '% της σφαίρας</span>';
      K.say(inf, 'Στη σφαίρα οι «ευθείες» είναι μέγιστοι κύκλοι (όπως ο ισημερινός και οι μεσημβρινοί): είναι οι συντομότεροι δρόμοι. Το άθροισμα των γωνιών είναι ΠΑΝΤΑ μεγαλύτερο από 180°, και το «πλεόνασμα» ισούται με το εμβαδόν (θεώρημα του Girard). Δεν υπάρχουν καθόλου παράλληλες: δύο μέγιστοι κύκλοι τέμνονται πάντα. Σύρε τις κορυφές.', 'ok');
    }
    dragPts(svg, scr, function () { V = scr.map(unpr); scr.forEach(function (q, i) { var p = pr(V[i]); q[0] = p[0]; q[1] = p[1]; }); draw(); });
    draw();
  }

  PROOFS5['s6-5'] = [{"n": "Θεώρημα του Girard: εμβαδόν σφαιρικού τριγώνου", "m": "Ευθεία απόδειξη", "giv": "Σφαιρικό τρίγωνο ΑΒΓ με γωνίες α, β, γ (σε ακτίνια) σε σφαίρα ακτίνας 1.", "goal": "Εμβαδόν Ε = α + β + γ − π", "fig": {"P": {"Α": [109.6, 161.8], "Β": [250.4, 161.8], "Γ": [180.0, 57.2], "_o": [180, 135]}, "s": "", "c": [["_o", 110]], "pl": [[[[109.6, 161.8], [114.6, 163.0], [119.8, 164.2], [125.2, 165.2], [130.8, 166.2], [136.6, 167.0], [142.5, 167.8], [148.6, 168.4], [154.7, 168.9], [161.0, 169.4], [167.3, 169.6], [173.6, 169.8], [180.0, 169.9], [186.4, 169.8], [192.7, 169.6], [199.0, 169.4], [205.3, 168.9], [211.4, 168.4], [217.5, 167.8], [223.4, 167.0], [229.2, 166.2], [234.8, 165.2], [240.2, 164.2], [245.4, 163.0], [250.4, 161.8], [250.4, 161.8], [249.0, 157.0], [247.5, 152.2], [245.7, 147.4], [243.8, 142.5], [241.7, 137.6], [239.5, 132.7], [237.1, 127.8], [234.5, 123.0], [231.8, 118.1], [229.0, 113.3], [226.0, 108.6], [223.0, 103.9], [219.8, 99.3], [216.5, 94.8], [213.1, 90.4], [209.7, 86.1], [206.1, 81.9], [202.5, 77.9], [198.9, 74.0], [195.2, 70.3], [191.4, 66.8], [187.6, 63.4], [183.8, 60.2], [180.0, 57.2], [180.0, 57.2], [176.2, 60.2], [172.4, 63.4], [168.6, 66.8], [164.8, 70.3], [161.1, 74.0], [157.5, 77.9], [153.9, 81.9], [150.3, 86.1], [146.9, 90.4], [143.5, 94.8], [140.2, 99.3], [137.0, 103.9], [134.0, 108.6], [131.0, 113.3], [128.2, 118.1], [125.5, 123.0], [122.9, 127.8], [120.5, 132.7], [118.3, 137.6], [116.2, 142.5], [114.3, 147.4], [112.5, 152.2], [111.0, 157.0], [109.6, 161.8]], "#23262b", 2.4, "rgba(242,204,143,.5)"]]}, "st": [{"s": ["Ένας «μηνίσκος» (ατρακτοειδές) με γωνία α έχει εμβαδόν 2α.", "Ένας μηνίσκος με γωνία α έχει εμβαδόν α.", "Ένας μηνίσκος έχει εμβαδόν πα²."], "w": ["Το εμβαδόν του μηνίσκου είναι ανάλογο της γωνίας του· για α = π είναι το ημισφαίριο, 2π (ολόκληρη η σφαίρα έχει εμβαδόν 4π).", "Το εμβαδόν της σφαίρας είναι 2π.", "Εμβαδόν κύκλου."], "h": "Δύο μέγιστοι κύκλοι κόβουν τη σφαίρα σε 4 μηνίσκους. Ποιο είναι το εμβαδόν της σφαίρας ακτίνας 1;"}, {"s": ["Οι πλευρές που ξεκινούν από το Α ορίζουν έναν μηνίσκο με γωνία α και τον αντιδιαμετρικό του: μαζί 4α. Ομοίως 4β και 4γ.", "Από το Α ορίζεται ένας μόνο μηνίσκος.", "Οι τρεις μηνίσκοι δεν έχουν κοινά σημεία."], "w": ["Δύο μέγιστοι κύκλοι τέμνονται σε δύο αντιδιαμετρικά σημεία και ορίζουν δύο ίσους μηνίσκους με γωνία α.", "Μοναδική ευθεία.", "Από το σχήμα."], "h": "Κάθε μέγιστος κύκλος «συνεχίζει» και στην πίσω πλευρά της σφαίρας."}, {"s": ["Οι έξι μηνίσκοι καλύπτουν όλη τη σφαίρα· το τρίγωνο και το αντιδιαμετρικό του καλύπτονται τρεις φορές, όλα τα άλλα μία: 4α + 4β + 4γ = 4π + 4Ε.", "4α + 4β + 4γ = 4π.", "α + β + γ = π."], "w": ["Κάθε σημείο του τριγώνου (και του αντιδιαμετρικού του) ανήκει και στους τρεις μηνίσκους· μετράμε το εμβαδόν «με πολλαπλότητα».", "Οι μηνίσκοι δεν επικαλύπτονται.", "Ευκλείδειο άθροισμα."], "h": "Πόσες φορές καλύπτεται το ίδιο το τρίγωνο; Και το αντιδιαμετρικό του;"}, {"s": ["Ε = α + β + γ − π", "Ε = α + β + γ", "Ε = π − (α + β + γ)"], "w": ["Διαιρούμε με 4 και λύνουμε ως προς Ε.", "Διαίρεση.", "Υπερβολική γεωμετρία."], "h": "Λύσε την ισότητα του βήματος 3 ως προς Ε."}], "done": "Το «πλεόνασμα» α + β + γ − π είναι πάντα θετικό, άρα το άθροισμα είναι πάντα μεγαλύτερο από 180°. Στην υπερβολική γεωμετρία ισχύει το ανάλογο με το «έλλειμμα»: Ε = π − (α + β + γ)."}, {"n": "Στον δίσκο του Poincaré, από δύο σημεία διέρχεται μία μόνο «ευθεία»", "m": "Ευθεία απόδειξη", "giv": "Δίσκος Poincaré: «ευθείες» είναι οι διάμετροι και τα τόξα κύκλων κάθετων στο σύνορο. Σημεία Ρ, Σ του δίσκου, όχι σε μία διάμετρο.", "goal": "Υπάρχει ακριβώς μία «ευθεία» από τα Ρ και Σ.", "fig": {"P": {"Ρ": [128.2, 107.0], "Σ": [226.0, 89.8], "Ρ*": [-33.4, 35.2], "_o": [180, 130]}, "s": "", "c": [["_o", 115]], "hide": "Ρ*", "pl": []}, "st": [{"s": ["Κάθε κύκλος κάθετος στο σύνορο που περνά από το Ρ περνά και από το Ρ* (την αντιστροφή του Ρ ως προς το σύνορο).", "Κάθε τέτοιος κύκλος περνά από το κέντρο.", "Κάθε τέτοιος κύκλος έχει ακτίνα 1."], "w": ["Ένας κύκλος κάθετος στον μοναδιαίο κύκλο μένει αμετάβλητος στην αντιστροφή ως προς αυτόν (γνωστή ιδιότητα της αντιστροφής).", "Συμμετρία.", "Ορισμός."], "h": "Η αντιστροφή ως προς τον μοναδιαίο κύκλο στέλνει το Ρ στο Ρ*, με ΟΡ·ΟΡ* = 1.", "pts": "Ρ*"}, {"s": ["Τα Ρ, Σ, Ρ* δεν είναι συνευθειακά, άρα ορίζουν έναν ΜΟΝΑΔΙΚΟ κύκλο.", "Τα Ρ, Σ, Ρ* ορίζουν δύο κύκλους.", "Τα Ρ, Σ, Ρ* είναι συνευθειακά."], "w": ["Το Ρ* είναι στην ημιευθεία ΟΡ, και το Σ δεν είναι στη διάμετρο ΟΡ· από τρία μη συνευθειακά σημεία διέρχεται ένας μόνο κύκλος (Ευκλείδεια γεωμετρία).", "Δύο σημεία τομής.", "Από το σχήμα."], "h": "Πόσοι κύκλοι περνούν από τρία μη συνευθειακά σημεία;"}, {"s": ["Ο κύκλος αυτός είναι κάθετος στο σύνορο: το τμήμα του μέσα στον δίσκο είναι η ζητούμενη «ευθεία».", "Ο κύκλος περνά από το κέντρο Ο.", "Ο κύκλος εφάπτεται στο σύνορο."], "w": ["Η δύναμη του Ο ως προς τον κύκλο είναι ΟΡ·ΟΡ* = 1 = (ακτίνα συνόρου)², άρα η εφαπτόμενη από το Ο έχει μήκος 1: οι κύκλοι τέμνονται κάθετα.", "Δύναμη σημείου.", "Ακτίνα 1."], "h": "Θυμήσου τη δύναμη σημείου της 5.4.", "pl": [[[[69.7, 97.5], [73.1, 98.4], [76.6, 99.4], [80.0, 100.3], [83.5, 101.1], [87.0, 101.9], [90.5, 102.6], [94.0, 103.3], [97.5, 103.9], [101.0, 104.4], [104.6, 104.9], [108.1, 105.4], [111.7, 105.8], [115.2, 106.2], [118.8, 106.5], [122.3, 106.7], [125.9, 106.9], [129.5, 107.0], [133.0, 107.1], [136.6, 107.2], [140.2, 107.1], [143.7, 107.1], [147.3, 106.9], [150.9, 106.7], [154.4, 106.5], [158.0, 106.2], [161.5, 105.9], [165.1, 105.5], [168.6, 105.0], [172.2, 104.5], [175.7, 104.0], [179.2, 103.4], [182.7, 102.7], [186.2, 102.0], [189.7, 101.2], [193.2, 100.4], [196.6, 99.5], [200.1, 98.6], [203.5, 97.6], [206.9, 96.6], [210.3, 95.5], [213.7, 94.4], [217.1, 93.2], [220.4, 92.0], [223.8, 90.7], [227.1, 89.4], [230.4, 88.0], [233.7, 86.6], [236.9, 85.1], [240.1, 83.5], [243.3, 82.0], [246.5, 80.3], [249.7, 78.7], [252.8, 77.0], [255.9, 75.2], [259.0, 73.4], [262.0, 71.5], [265.0, 69.6], [268.0, 67.7], [271.0, 65.7], [273.9, 63.6]], "#6a4c93", 2.6]]}, {"s": ["Άρα από τα Ρ, Σ διέρχεται ακριβώς μία «ευθεία» του δίσκου: το αξίωμα Ι.1 ισχύει στο μοντέλο.", "Άρα το αξίωμα Ι.1 δεν ισχύει.", "Άρα υπάρχουν δύο ευθείες."], "w": ["Ύπαρξη (βήμα 3) και μοναδικότητα (βήματα 1, 2).", "Αντιπαράδειγμα.", "Δύο κύκλοι."], "h": "Συνδύασε ύπαρξη και μοναδικότητα."}], "done": "Με τον ίδιο τρόπο ελέγχονται όλα τα αξιώματα του Hilbert στο μοντέλο, εκτός από το αξίωμα παραλληλίας. Ο έλεγχος γίνεται μέσα στην Ευκλείδεια γεωμετρία: γι' αυτό η υπερβολική γεωμετρία είναι τόσο συνεπής όσο και η Ευκλείδεια."}, {"n": "Στον δίσκο του Poincaré το αξίωμα παραλληλίας δεν ισχύει", "m": "Ευθεία απόδειξη", "giv": "«Ευθεία» ε με ιδεατά άκρα Ω₁, Ω₂ στο σύνορο, και σημείο Ρ εκτός της ε.", "goal": "Από το Ρ διέρχονται τουλάχιστον δύο «ευθείες» που δεν τέμνουν την ε.", "fig": {"P": {"Ρ": [180.0, 89.8], "Ω₁": [90.2, 201.9], "Ω₂": [269.8, 201.9], "_o": [180, 130]}, "s": "", "c": [["_o", 115]], "pl": [[[[90.2, 201.9], [93.3, 199.5], [96.4, 197.2], [99.6, 195.0], [102.8, 192.9], [106.1, 190.8], [109.5, 188.9], [112.9, 187.0], [116.4, 185.2], [119.9, 183.6], [123.4, 182.0], [127.0, 180.5], [130.6, 179.1], [134.3, 177.8], [138.0, 176.7], [141.7, 175.6], [145.4, 174.6], [149.2, 173.7], [153.0, 172.9], [156.8, 172.2], [160.7, 171.7], [164.5, 171.2], [168.4, 170.8], [172.2, 170.6], [176.1, 170.4], [180.0, 170.4], [183.9, 170.4], [187.8, 170.6], [191.6, 170.8], [195.5, 171.2], [199.3, 171.7], [203.2, 172.2], [207.0, 172.9], [210.8, 173.7], [214.6, 174.6], [218.3, 175.6], [222.0, 176.7], [225.7, 177.8], [229.4, 179.1], [233.0, 180.5], [236.6, 182.0], [240.1, 183.6], [243.6, 185.2], [247.1, 187.0], [250.5, 188.9], [253.9, 190.8], [257.2, 192.9], [260.4, 195.0], [263.6, 197.2], [266.7, 199.5], [269.8, 201.9]], "#23262b", 3]]}, "st": [{"s": ["Τα Ω₁, Ω₂ είναι στο σύνορο, άρα ΔΕΝ είναι σημεία του μοντέλου.", "Τα Ω₁, Ω₂ είναι σημεία της ε.", "Τα Ω₁, Ω₂ είναι στο κέντρο."], "w": ["Τα σημεία του μοντέλου είναι μόνο τα εσωτερικά σημεία του δίσκου.", "Είναι άκρα της.", "Ορισμός."], "h": "Ποια σημεία ανήκουν στο «επίπεδο» του Poincaré;"}, {"s": ["Φέρνουμε τις «ευθείες» ΡΩ₁ και ΡΩ₂ (τόξα κάθετα στο σύνορο από το Ρ προς τα Ω₁, Ω₂).", "Φέρνουμε από το Ρ κάθετη στην ε.", "Φέρνουμε την Ευκλείδεια παράλληλη στην ε."], "w": ["Από ένα εσωτερικό σημείο και ένα σημείο του συνόρου περνά ένα μόνο τόξο κάθετο στο σύνορο (όπως στην προηγούμενη απόδειξη).", "Μοναδική κάθετη.", "Αίτημα παραλληλίας."], "h": "Ένωσε το Ρ με τα «άκρα» της ε.", "pl": [[[[180.0, 89.8], [178.7, 92.4], [177.4, 95.0], [176.1, 97.5], [174.8, 100.1], [173.4, 102.7], [172.1, 105.2], [170.6, 107.8], [169.2, 110.3], [167.8, 112.8], [166.3, 115.3], [164.8, 117.8], [163.3, 120.3], [161.8, 122.7], [160.2, 125.2], [158.6, 127.6], [157.0, 130.0], [155.4, 132.4], [153.8, 134.8], [152.1, 137.2], [150.4, 139.6], [148.7, 141.9], [147.0, 144.3], [145.3, 146.6], [143.5, 148.9], [141.7, 151.2], [139.9, 153.4], [138.1, 155.7], [136.2, 157.9], [134.4, 160.2], [132.5, 162.4], [130.6, 164.6], [128.7, 166.7], [126.7, 168.9], [124.8, 171.0], [122.8, 173.2], [120.8, 175.3], [118.8, 177.4], [116.8, 179.4], [114.7, 181.5], [112.6, 183.5], [110.5, 185.5], [108.4, 187.5], [106.3, 189.5], [104.2, 191.5], [102.0, 193.4], [99.9, 195.3], [97.7, 197.2], [95.5, 199.1], [93.2, 201.0], [91.0, 202.8]], "#d1495b", 2.6], [[[180.0, 89.8], [181.3, 92.4], [182.6, 95.0], [183.9, 97.5], [185.2, 100.1], [186.6, 102.7], [187.9, 105.2], [189.4, 107.8], [190.8, 110.3], [192.2, 112.8], [193.7, 115.3], [195.2, 117.8], [196.7, 120.3], [198.2, 122.7], [199.8, 125.2], [201.4, 127.6], [203.0, 130.0], [204.6, 132.4], [206.2, 134.8], [207.9, 137.2], [209.6, 139.6], [211.3, 141.9], [213.0, 144.3], [214.7, 146.6], [216.5, 148.9], [218.3, 151.2], [220.1, 153.4], [221.9, 155.7], [223.8, 157.9], [225.6, 160.2], [227.5, 162.4], [229.4, 164.6], [231.3, 166.7], [233.3, 168.9], [235.2, 171.0], [237.2, 173.2], [239.2, 175.3], [241.2, 177.4], [243.2, 179.4], [245.3, 181.5], [247.4, 183.5], [249.5, 185.5], [251.6, 187.5], [253.7, 189.5], [255.8, 191.5], [258.0, 193.4], [260.1, 195.3], [262.3, 197.2], [264.5, 199.1], [266.8, 201.0], [269.0, 202.8]], "#d1495b", 2.6]]}, {"s": ["Οι ΡΩ₁ και ΡΩ₂ δεν τέμνουν την ε: θα «συναντούσαν» την ε μόνο στα Ω₁, Ω₂, που δεν είναι σημεία του μοντέλου.", "Οι ΡΩ₁ και ΡΩ₂ τέμνουν την ε στα Ω₁, Ω₂.", "Η ΡΩ₁ ταυτίζεται με την ε."], "w": ["Δύο διαφορετικοί κύκλοι έχουν το πολύ δύο κοινά σημεία· εδώ το μόνο κοινό τους σημείο με τον κύκλο της ε είναι στο σύνορο.", "Τα Ω είναι κοινά σημεία.", "Ίδιο άκρο."], "h": "Τα Ω₁, Ω₂ ανήκουν στο «επίπεδο»;"}, {"s": ["Άρα από το Ρ περνούν (τουλάχιστον) δύο παράλληλες προς την ε· και κάθε «ευθεία» ανάμεσά τους είναι επίσης παράλληλη: άπειρες.", "Άρα από το Ρ περνά μία μόνο παράλληλη.", "Άρα δεν υπάρχουν παράλληλες."], "w": ["Οι ΡΩ₁, ΡΩ₂ είναι διαφορετικές, γιατί έχουν διαφορετικά άκρα στο σύνορο.", "Playfair.", "Σφαιρική γεωμετρία."], "h": "Είναι η ΡΩ₁ η ίδια με τη ΡΩ₂;"}], "done": "Αφού όλα τα άλλα αξιώματα ισχύουν στο μοντέλο, και το αξίωμα παραλληλίας όχι, το αξίωμα παραλληλίας είναι ΑΝΕΞΑΡΤΗΤΟ (6.3). Αυτή είναι η τελική απάντηση στο πρόβλημα των 2000 ετών."}];
  /*</S65>*/
  /*<S66>*/

  /* =====================================================================
     6.6 ΠΕΠΕΡΑΣΜΕΝΕΣ ΓΕΩΜΕΤΡΙΕΣ
     ===================================================================== */
  var FANO = { P: [[310, 45], [150, 325], [470, 325], [230, 185], [310, 325], [390, 185], [310, 231.6667]], L: [[0, 3, 1], [1, 4, 2], [2, 5, 0], [0, 6, 4], [1, 6, 5], [2, 6, 3], [3, 4, 5]] };
  var FCOL = ['#2e86ab', '#d1495b', '#2f7a4a', '#e07a00', '#6a4c93', '#8a6524', '#17a2b8'];
  function drawLine6(svg, P, l, col, w, op) { var Q = l.map(function (i) { return P[i]; });
    if (polyArea(Q) < 1) { var A = Q[0], B = Q[0], dm = -1; Q.forEach(function (x) { Q.forEach(function (y) { var d = vd(x, y); if (d > dm) { dm = d; A = x; B = y; } }); }); var e = seg(svg, A, B, col, w); if (op != null) e.setAttribute('opacity', op); }
    else { var O = circumC(Q[0], Q[1], Q[2]), e2 = circ(svg, O, vd(O, Q[0]), col, w); if (op != null) e2.setAttribute('opacity', op); } }
  function FanoApp6(root) {
    var VW = 620, VH = 380;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Δραστηριότητα: ', b0));
    [['join', 'Σημεία και ευθείες (κλικ σε δύο σημεία ή δύο ευθείες)'], ['color', 'Πρόκληση: δύο χρώματα χωρίς μονόχρωμη ευθεία']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var lb = K.el('div', 'k6-lbtns', null, root), svg = K.board(root, VW, VH, 'Το επίπεδο Fano'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    var selP = [], selL = [], colr = [0, 0, 0, 0, 0, 0, 0], tries = 0;
    FANO.L.forEach(function (l, i) { var b = K.btn(lb, '{' + l.map(function (k) { return NM6[k]; }).join(', ') + '}', null, function () { if (selM.value !== 'join') return; selP = []; var j = selL.indexOf(i); if (j >= 0) selL.splice(j, 1); else { selL.push(i); if (selL.length > 2) selL.shift(); } draw(); }, 'tool-btn k5-tb'); b.style.borderColor = FCOL[i]; b.style.color = FCOL[i]; b.dataset.i = i; });
    function draw() {
      var m = selM.value, P = FANO.P; bg(svg, VW, VH); lb.style.display = m === 'join' ? '' : 'none';
      var hlL = -1, hlP = -1;
      if (m === 'join') {
        if (selP.length === 2) FANO.L.forEach(function (l, i) { if (l.indexOf(selP[0]) >= 0 && l.indexOf(selP[1]) >= 0) hlL = i; });
        if (selL.length === 2) FANO.L[selL[0]].forEach(function (p) { if (FANO.L[selL[1]].indexOf(p) >= 0) hlP = p; });
        FANO.L.forEach(function (l, i) { var on = i === hlL || selL.indexOf(i) >= 0; drawLine6(svg, P, l, FCOL[i], on ? 5 : 2.4, (hlL >= 0 || selL.length) && !on ? 0.25 : 1); });
        [].forEach.call(lb.children, function (b) { b.classList.toggle('on', selL.indexOf(+b.dataset.i) >= 0 || +b.dataset.i === hlL); });
        P.forEach(function (p, i) { var s = selP.indexOf(i) >= 0 || i === hlP; K.mk('circle', { cx: p[0], cy: p[1], r: s ? 13 : 10, fill: s ? '#ffd166' : '#fff', stroke: '#23262b', 'stroke-width': 2.6, style: 'cursor:pointer' }, svg); K.txt(svg, p[0] + 14, p[1] - 12, NM6[i], { 'font-size': 16, 'font-weight': 700 }); });
        var msg;
        if (selP.length === 2) { msg = 'Από τα ' + NM6[selP[0]] + ', ' + NM6[selP[1]] + ' περνά ΜΙΑ ευθεία: {' + FANO.L[hlL].map(function (k) { return NM6[k]; }).join(', ') + '}.'; }
        else if (selL.length === 2) { msg = 'Οι δύο ευθείες έχουν ΕΝΑ κοινό σημείο: το ' + NM6[hlP] + '. Στο Fano δεν υπάρχουν παράλληλες!'; }
        else msg = 'Κάνε κλικ σε δύο σημεία για να δεις την ευθεία τους, ή σε δύο κουμπιά-ευθείες για να δεις το κοινό τους σημείο. Πρόσεξε τη «δυϊκότητα»: σημεία και ευθείες παίζουν τον ίδιο ρόλο.';
        live.innerHTML = '<span>7 σημεία</span><span>7 ευθείες</span><span>3 σημεία ανά ευθεία</span><span>3 ευθείες ανά σημείο</span>';
        K.say(inf, msg, selP.length === 2 || selL.length === 2 ? 'ok' : null);
      } else {
        var mono = 0;
        FANO.L.forEach(function (l, i) { var c = l.map(function (k) { return colr[k]; }), same = c[0] === c[1] && c[1] === c[2]; if (same) mono++; drawLine6(svg, P, l, same ? '#d1495b' : '#c9c2b4', same ? 4.5 : 2); });
        P.forEach(function (p, i) { K.mk('circle', { cx: p[0], cy: p[1], r: 13, fill: colr[i] ? '#2e86ab' : '#ffd166', stroke: '#23262b', 'stroke-width': 2.6, style: 'cursor:pointer' }, svg); K.txt(svg, p[0] + 15, p[1] - 13, NM6[i], { 'font-size': 16, 'font-weight': 700 }); });
        live.innerHTML = '<span style="color:#d1495b;border-color:#d1495b">μονόχρωμες ευθείες: ' + mono + '</span><span>δοκιμές: ' + tries + '</span>';
        K.say(inf, 'Κάνε κλικ στα σημεία για να αλλάξεις χρώμα (κίτρινο/μπλε). Στόχος: ΚΑΜΙΑ ευθεία να μην έχει και τα τρία σημεία του στο ίδιο χρώμα. Υπάρχουν 2⁷ = 128 χρωματισμοί. Τα καταφέρνεις; (Μετά δες τις απαντήσεις της άσκησης 5.)', mono ? 'warn' : 'ok');
      }
    }
    svg.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; var q = K.svgPt(svg, e), bi = -1; FANO.P.forEach(function (p, i) { if (vd(p, q) < 18) bi = i; }); if (bi < 0) return;
      if (selM.value === 'join') { selL = []; var j = selP.indexOf(bi); if (j >= 0) selP.splice(j, 1); else { selP.push(bi); if (selP.length > 2) selP.shift(); } }
      else { colr[bi] = 1 - colr[bi]; tries++; }
      draw(); });
    selM.addEventListener('change', function () { selP = []; selL = []; draw(); }); draw();
  }
  function AffineApp6(root) {
    var VW = 620, VH = 380;
    var b0 = K.bar(root), selN = K.el('select', null, null, K.el('label', null, 'Τάξη: ', b0));
    [['2', 'n = 2 (4 σημεία)'], ['3', 'n = 3 (9 σημεία)']].forEach(function (o) { K.el('option', null, o[1], selN).value = o[0]; });
    var svg = K.board(root, VW, VH, 'Πεπερασμένο αφινικό επίπεδο'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root), selLine = -1, selPt = -1;
    function model() {
      var n = +selN.value, P = [], L = [], cls = [], i, j;
      if (n === 2) { P = [[220, 90], [400, 90], [220, 290], [400, 290]]; L = [[0, 1], [2, 3], [0, 2], [1, 3], [0, 3], [1, 2]]; cls = [0, 0, 1, 1, 2, 2]; }
      else { for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) P.push([190 + j * 120, 70 + i * 120]);
        function id(r, c) { return ((r % 3) + 3) % 3 * 3 + ((c % 3) + 3) % 3; }
        for (i = 0; i < 3; i++) { L.push([id(i, 0), id(i, 1), id(i, 2)]); cls.push(0); } for (i = 0; i < 3; i++) { L.push([id(0, i), id(1, i), id(2, i)]); cls.push(1); }
        for (i = 0; i < 3; i++) { L.push([id(0, i), id(1, i + 1), id(2, i + 2)]); cls.push(2); } for (i = 0; i < 3; i++) { L.push([id(0, i), id(1, i - 1), id(2, i - 2)]); cls.push(3); } }
      return { n: n, P: P, L: L, cls: cls };
    }
    function draw() {
      var M = model(); bg(svg, VW, VH);
      var par = -1; if (selLine >= 0 && selPt >= 0 && M.L[selLine].indexOf(selPt) < 0) M.L.forEach(function (l, i) { if (M.cls[i] === M.cls[selLine] && l.indexOf(selPt) >= 0) par = i; });
      M.L.forEach(function (l, i) { var on = i === selLine || i === par; drawLine6(svg, M.P, l, FCOL[M.cls[i]], on ? 5 : 2, selLine >= 0 && !on ? 0.22 : 0.9); });
      M.P.forEach(function (p, i) { K.mk('circle', { cx: p[0], cy: p[1], r: i === selPt ? 13 : 10, fill: i === selPt ? '#ffd166' : '#fff', stroke: '#23262b', 'stroke-width': 2.6, style: 'cursor:pointer' }, svg); K.txt(svg, p[0] + 13, p[1] - 12, NM6[i], { 'font-size': 15, 'font-weight': 700 }); });
      live.innerHTML = '<span>σημεία: ' + M.P.length + ' = ' + M.n + '²</span><span>ευθείες: ' + M.L.length + ' = ' + M.n + '² + ' + M.n + '</span><span>κατευθύνσεις (χρώματα): ' + (M.n + 1) + '</span><span>σημεία ανά ευθεία: ' + M.n + '</span>';
      K.say(inf, selLine < 0 ? 'Κάθε χρώμα είναι μια «κατεύθυνση»: οι ευθείες του ίδιου χρώματος δεν έχουν κοινό σημείο (είναι παράλληλες). Κάνε κλικ σε ένα σημείο και μετά σε ένα άλλο, για να διαλέξεις την ευθεία τους· μετά κάνε κλικ σε σημείο εκτός της.' : par >= 0 ? 'Από το ' + NM6[selPt] + ' περνά ΜΙΑ ΜΟΝΟ ευθεία παράλληλη στην επιλεγμένη: η άλλη ευθεία του ίδιου χρώματος. Εδώ ισχύει το αξίωμα του Playfair, όπως στην Ευκλείδεια γεωμετρία!' : 'Τώρα κάνε κλικ σε ένα σημείο ΕΚΤΟΣ της επιλεγμένης ευθείας.', par >= 0 ? 'ok' : null);
    }
    var first = -1;
    svg.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; var M = model(), q = K.svgPt(svg, e), bi = -1; M.P.forEach(function (p, i) { if (vd(p, q) < 18) bi = i; }); if (bi < 0) return;
      if (selLine >= 0) { if (M.L[selLine].indexOf(bi) < 0) selPt = bi; else { selLine = -1; selPt = -1; first = bi; } }
      else if (first < 0 || first === bi) first = bi; else { M.L.forEach(function (l, i) { if (l.indexOf(first) >= 0 && l.indexOf(bi) >= 0) selLine = i; }); first = -1; }
      draw(); if (first >= 0) { var p = M.P[first]; K.mk('circle', { cx: p[0], cy: p[1], r: 13, fill: 'none', stroke: '#e07a00', 'stroke-width': 3 }, svg); } });
    selN.addEventListener('change', function () { selLine = -1; selPt = -1; first = -1; draw(); }); draw();
  }

  PROOFS5['s6-6'] = [{"n": "Στο επίπεδο Fano κάθε σημείο ανήκει σε τρεις ευθείες", "m": "Ευθεία απόδειξη", "giv": "Προβολικό επίπεδο: από δύο σημεία μία ευθεία, δύο ευθείες έχουν ένα κοινό σημείο, κάθε ευθεία έχει 3 σημεία. Σημείο Ρ.", "goal": "Από το Ρ περνούν ακριβώς 3 ευθείες.", "fig": {"P": {"Α": [180, 20], "Β": [60, 230], "Γ": [300, 230], "Δ": [120, 125], "Ε": [180, 230], "Ζ": [240, 125], "Η": [180, 160], "_c": [180.0, 160.4]}, "s": "Α-Β Β-Γ Γ-Α Α-Ε Β-Ζ Γ-Δ", "c": [["_c", 69.7]]}, "st": [{"s": ["Υπάρχει ευθεία ε που δεν περνά από το Ρ.", "Κάθε ευθεία περνά από το Ρ.", "Υπάρχει ευθεία παράλληλη στην ε."], "w": ["Υπάρχουν τρία μη συνευθειακά σημεία· δεν μπορούν όλες οι ευθείες τους να περνούν από το Ρ (αλλιώς δύο ευθείες θα είχαν δύο κοινά σημεία).", "Από το σχήμα.", "Playfair."], "h": "Θυμήσου την απόδειξη της 6.2 «υπάρχει σημείο εκτός ευθείας», τώρα δυϊκά."}, {"s": ["Η ε έχει τρία σημεία Χ₁, Χ₂, Χ₃, και οι ευθείες ΡΧ₁, ΡΧ₂, ΡΧ₃ είναι διαφορετικές.", "Οι ΡΧ₁, ΡΧ₂, ΡΧ₃ μπορεί να συμπίπτουν.", "Οι ΡΧ₁, ΡΧ₂, ΡΧ₃ είναι παράλληλες."], "w": ["Αν ΡΧ₁ = ΡΧ₂, τότε η ευθεία αυτή και η ε θα είχαν δύο κοινά σημεία (Χ₁, Χ₂), άρα θα ταυτίζονταν, και η ε θα περνούσε από το Ρ.", "Από το σχήμα.", "Δεν τέμνονται."], "h": "Τι θα σήμαινε αν δύο από αυτές ήταν η ίδια ευθεία;"}, {"s": ["Κάθε ευθεία από το Ρ τέμνει την ε σε ένα από τα Χ₁, Χ₂, Χ₃, άρα είναι μία από τις ΡΧ₁, ΡΧ₂, ΡΧ₃.", "Υπάρχει ευθεία από το Ρ που δεν τέμνει την ε.", "Κάθε ευθεία από το Ρ περνά από τα Χ₁ και Χ₂."], "w": ["Στο προβολικό επίπεδο δύο ευθείες έχουν πάντα κοινό σημείο.", "Παράλληλη.", "Αξίωμα Ι.1."], "h": "Υπάρχουν παράλληλες στο Fano;"}, {"s": ["Άρα από το Ρ περνούν ακριβώς 3 ευθείες.", "Άρα από το Ρ περνούν 7 ευθείες.", "Άρα από το Ρ περνούν 2 ευθείες."], "w": ["Τουλάχιστον 3 (βήμα 2) και το πολύ 3 (βήμα 3).", "Όλες.", "Αξίωμα Ι.2."], "h": "Συνδύασε «τουλάχιστον» και «το πολύ»."}], "done": "Αυτό είναι το «δυϊκό» του αξιώματος «κάθε ευθεία έχει 3 σημεία». Στη γεωμετρία του Fano μπορούμε να ανταλλάξουμε παντού «σημείο» με «ευθεία» και «ανήκει» με «περνά από»: κάθε θεώρημα δίνει ένα δυϊκό θεώρημα δωρεάν!"}, {"n": "Το επίπεδο Fano έχει ακριβώς 7 σημεία", "m": "Ευθεία απόδειξη", "giv": "Το προβολικό επίπεδο της προηγούμενης απόδειξης.", "goal": "Υπάρχουν ακριβώς 7 σημεία.", "fig": {"P": {"Α": [180, 20], "Β": [60, 230], "Γ": [300, 230], "Δ": [120, 125], "Ε": [180, 230], "Ζ": [240, 125], "Η": [180, 160], "_c": [180.0, 160.4]}, "s": "Α-Β Β-Γ Γ-Α Α-Ε Β-Ζ Γ-Δ", "c": [["_c", 69.7]]}, "st": [{"s": ["Παίρνουμε ένα σημείο Ρ· από αυτό περνούν 3 ευθείες.", "Από το Ρ περνά μία ευθεία.", "Από το Ρ περνούν 7 ευθείες."], "w": ["Προηγούμενο θεώρημα.", "Αξίωμα Ι.1.", "Όλες."], "h": "Ξεκίνα από ένα σημείο."}, {"s": ["Κάθε μία από τις 3 ευθείες έχει 2 ακόμη σημεία εκτός από το Ρ: 3 · 2 = 6 σημεία, όλα διαφορετικά.", "Τα σημεία μπορεί να επαναλαμβάνονται.", "Κάθε ευθεία έχει 3 ακόμη σημεία."], "w": ["Κάθε ευθεία έχει 3 σημεία· δύο ευθείες από το Ρ έχουν μόνο το Ρ κοινό.", "Από το σχήμα.", "4 σημεία ανά ευθεία."], "h": "Μπορεί ένα σημείο Σ ≠ Ρ να ανήκει σε δύο ευθείες από το Ρ;"}, {"s": ["Κάθε σημείο Σ ≠ Ρ ανήκει σε μία από αυτές τις ευθείες (την ΡΣ).", "Μπορεί να υπάρχει σημείο σε καμία από αυτές.", "Το Σ ανήκει σε όλες."], "w": ["Αξίωμα: από δύο σημεία περνά ευθεία.", "Παράλληλες.", "Συντρέχουν."], "h": "Ποια ευθεία ενώνει το Ρ με το Σ;"}, {"s": ["Άρα τα σημεία είναι 1 + 6 = 7.", "Άρα τα σημεία είναι 9.", "Άρα τα σημεία είναι 6."], "w": ["Το Ρ και τα 6 σημεία του βήματος 2 είναι όλα τα σημεία (βήμα 3).", "3 · 3.", "Χωρίς το Ρ."], "h": "Μην ξεχάσεις το ίδιο το Ρ."}], "done": "Δυϊκά, υπάρχουν ακριβώς 7 ευθείες. Το Fano είναι το μικρότερο δυνατό προβολικό επίπεδο. Γενικά, αν κάθε ευθεία έχει n + 1 σημεία, το επίπεδο έχει n² + n + 1 σημεία."}, {"n": "Ένα αφινικό επίπεδο με n σημεία ανά ευθεία έχει n² σημεία", "m": "Ευθεία απόδειξη", "giv": "Πεπερασμένο αφινικό επίπεδο (αξιώματα Α1–Α4 της 6.3), όπου κάθε ευθεία έχει n σημεία.", "goal": "Το πλήθος των σημείων είναι n².", "fig": {"P": {"Α": [90, 40], "Β": [180, 40], "Γ": [270, 40], "Δ": [90, 130], "Ε": [180, 130], "Ζ": [270, 130], "Η": [90, 220], "Θ": [180, 220], "Ι": [270, 220]}, "s": "Α-Γ Δ-Ζ Η-Ι Α-Η Β-Θ Γ-Ι"}, "st": [{"s": ["Παίρνουμε ευθεία ε (n σημεία) και σημείο Ρ εκτός της.", "Παίρνουμε δύο παράλληλες ευθείες.", "Παίρνουμε ένα σημείο Ρ πάνω στην ε."], "w": ["Αξίωμα Α3 (υπάρχουν μη συνευθειακά σημεία).", "Α4.", "Α2."], "h": "Χρειαζόμαστε μια ευθεία και ένα σημείο εκτός της."}, {"s": ["Από το Ρ περνούν n + 1 ευθείες: οι n ευθείες προς τα σημεία της ε και η μία παράλληλη στην ε.", "Από το Ρ περνούν n ευθείες.", "Από το Ρ περνούν 2n ευθείες."], "w": ["Α1 (μία ευθεία προς κάθε σημείο της ε) και Α4 (ακριβώς μία δεν τέμνει την ε)· κάθε ευθεία από το Ρ είτε τέμνει την ε είτε όχι.", "Α1.", "Α4 δύο φορές."], "h": "Κάθε ευθεία από το Ρ είτε συναντά την ε σε κάποιο από τα n σημεία της, είτε είναι παράλληλη."}, {"s": ["Κάθε μία από τις n + 1 ευθείες έχει n − 1 σημεία εκτός από το Ρ, όλα διαφορετικά, και καλύπτουν όλα τα σημεία ≠ Ρ.", "Τα σημεία επαναλαμβάνονται.", "Κάθε ευθεία έχει n σημεία εκτός από το Ρ."], "w": ["Δύο ευθείες από το Ρ έχουν μόνο το Ρ κοινό· κάθε σημείο Σ ≠ Ρ είναι στην ευθεία ΡΣ (Α1).", "Από το σχήμα.", "Το Ρ δεν ανήκει."], "h": "Το Ρ ανήκει σε κάθε μία από αυτές τις ευθείες."}, {"s": ["Πλήθος σημείων = 1 + (n + 1)(n − 1) = n².", "Πλήθος σημείων = n(n + 1).", "Πλήθος σημείων = 2n."], "w": ["Το Ρ και τα σημεία του βήματος 3· ταυτότητα (n + 1)(n − 1) = n² − 1.", "Πλήθος ευθειών.", "Δύο ευθείες."], "h": "Μην ξεχάσεις το Ρ."}], "done": "Για n = 2: 4 σημεία, για n = 3: 9 σημεία. Αφινικά επίπεδα υπάρχουν όταν το n είναι δύναμη πρώτου (2, 3, 4, 5, 7, 8, 9…). Για n = 6 αποδείχθηκε ότι δεν υπάρχει· για n = 10 το απέδειξε υπολογιστής το 1989. Για n = 12 κανείς δεν ξέρει!"}];
  /*</S66>*/
  /*<S67>*/

  /* =====================================================================
     6.7 Η ΓΕΩΜΕΤΡΙΑ ΚΑΤΑ KLEIN
     ===================================================================== */
  CLS6['s6-7'] = { cats: [['Ισομετρίες', '#2e86ab'], ['Ομοιότητες', '#2f7a4a'], ['Αφινικοί', '#e07a00'], ['Προβολικοί', '#6a4c93']], intro: 'Για κάθε ιδιότητα, διάλεξε τη ΜΕΓΑΛΥΤΕΡΗ ομάδα μετασχηματισμών που τη διατηρεί.', items: [
    ['Το μήκος ενός τμήματος.', 0, 'Μια ομοιότητα με λόγο 2 διπλασιάζει τα μήκη.'],
    ['Το μέτρο μιας γωνίας.', 1, 'Οι ομοιότητες διατηρούν γωνίες· ένας αφινικός μετασχηματισμός (π.χ. «τέντωμα») όχι.'],
    ['Ο λόγος των μηκών δύο οποιωνδήποτε τμημάτων.', 1, 'Όλα τα μήκη πολλαπλασιάζονται με τον ίδιο λόγο.'],
    ['Το ότι ένα σχήμα είναι κύκλος.', 1, 'Ένα «τέντωμα» κάνει τον κύκλο έλλειψη.'],
    ['Το ότι δύο ευθείες είναι παράλληλες.', 2, 'Στην προοπτική (προβολικός) οι παράλληλες «συναντιούνται».'],
    ['Το ότι ένα σημείο είναι μέσο ενός τμήματος.', 2, 'Ο αφινικός μετασχηματισμός διατηρεί λόγους πάνω στην ίδια ευθεία· ο προβολικός όχι.'],
    ['Ο λόγος των εμβαδών δύο σχημάτων.', 2, 'Ένας αφινικός μετασχηματισμός πολλαπλασιάζει όλα τα εμβαδά με τον ίδιο αριθμό (την ορίζουσα).'],
    ['Το ότι ένα σχήμα είναι έλλειψη.', 2, 'Οι αφινικοί στέλνουν ελλείψεις σε ελλείψεις· οι προβολικοί μπορεί να τις κάνουν παραβολές ή υπερβολές.'],
    ['Το ότι τρία σημεία είναι συνευθειακά.', 3, 'Διατηρείται ακόμη και από τους προβολικούς μετασχηματισμούς.'],
    ['Ο διπλός λόγος τεσσάρων συνευθειακών σημείων.', 3, 'Είναι το βασικό αναλλοίωτο της προβολικής γεωμετρίας.'],
    ['Το ότι ένα σχήμα είναι κωνική τομή.', 3, 'Κάθε κωνική τομή είναι προβολή ενός κύκλου (Απολλώνιος, 5.5 και κωνικές τομές).']
  ] };
  function KleinApp6(root) {
    var VW = 620, VH = 400, S = 55, X0 = 310, Y0 = 200;
    var b0 = K.bar(root), selG = K.el('select', null, null, K.el('label', null, 'Ομάδα: ', b0));
    [['iso', 'Ισομετρίες'], ['sim', 'Ομοιότητες'], ['aff', 'Αφινικοί'], ['proj', 'Προβολικοί']].forEach(function (o) { K.el('option', null, o[1], selG).value = o[0]; });
    K.btn(b0, '🎲 Τυχαίος μετασχηματισμός', null, function () { rnd(); draw(); });
    var sl = K.el('div', 'k4-rngs', null, root), rT = rng(sl, 'εφαρμογή', 0, 1, 0.05, 1, draw);
    var svg = K.board(root, VW, VH, 'Τι μένει αναλλοίωτο;'), tbl = K.el('table', 'k4-twocol k6-axtbl', null, root), inf = K.info(root), H = null;
    var Fg = { A: [-2.4, -1.3], B: [1.6, -1.3], C: [2.6, 1.4], D: [-1.4, 1.4] };
    function mat(H, p) { var x = H[0] * p[0] + H[1] * p[1] + H[2], y = H[3] * p[0] + H[4] * p[1] + H[5], w = H[6] * p[0] + H[7] * p[1] + H[8]; return [x / w, y / w]; }
    var PR = null;
    function rnd() { var g = selG.value; PR = { th: (Math.random() * 2 - 1) * 1.2, s: g === 'iso' ? 1 : 0.55 + Math.random() * 0.5, tx: (Math.random() * 2 - 1) * 0.8, ty: (Math.random() * 2 - 1) * 0.5, sx: g === 'aff' || g === 'proj' ? 0.55 + Math.random() * 0.4 : 1, sh: g === 'aff' || g === 'proj' ? (Math.random() < 0.5 ? -1 : 1) * (0.3 + Math.random() * 0.4) : 0, gx: g === 'proj' ? (Math.random() * 2 - 1) * 0.12 : 0, gy: g === 'proj' ? (Math.random() < 0.5 ? -1 : 1) * (0.08 + Math.random() * 0.08) : 0 }; H = 1; }
    function cur() { var t = +rT.value, th = PR.th * t, s = Math.pow(PR.s, t), sx = Math.pow(PR.sx, t), sh = PR.sh * t, c = Math.cos(th), si = Math.sin(th);
      /* A = s · R(θ) · [[sx, sh], [0, 1]] */
      var a = s * c * sx, b = s * (c * sh - si), cc = s * si * sx, d = s * (si * sh + c);
      return [a, b, PR.tx * t, cc, d, PR.ty * t, PR.gx * t, PR.gy * t, 1]; }
    function props(F, circlePts) {
      var A = F.A, B = F.B, C = F.C, D = F.D, M = F.M, O = F.O, X = F.X;
      function L(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
      function ang(P, Q, R) { var u = vsub(Q, P), v = vsub(R, P); return Math.acos(Math.max(-1, Math.min(1, vdot(u, v) / Math.hypot(u[0], u[1]) / Math.hypot(v[0], v[1])))) * 180 / Math.PI; }
      var par = Math.abs(vcr(vsub(B, A), vsub(C, D))) / (L(A, B) * L(C, D)), mid = L(A, M) / L(A, B), col = Math.abs(vcr(vsub(O, A), vsub(C, A))) / (L(A, C) * L(A, C));
      function sgn(P) { var u = vsub(B, A); return vdot(vsub(P, A), u) / vdot(u, u); }
      var a = 0, b = 1, m = sgn(M), x = sgn(X), cr = ((m - a) * (x - b)) / ((m - b) * (x - a));
      var cc = circumC(circlePts[0], circlePts[3], circlePts[7]), rr = vd(cc, circlePts[0]), dev = 0; circlePts.forEach(function (p) { dev = Math.max(dev, Math.abs(vd(cc, p) - rr) / rr); });
      return [['μήκος ΑΒ', L(A, B), 3], ['γωνία Α', ang(A, B, D), 2], ['λόγος ΑΒ / ΑΔ', L(A, B) / L(A, D), 3], ['ΑΒ // ΓΔ (απόκλιση)', par, 3], ['ΑΜ / ΑΒ (μέσο;)', mid, 3], ['Α, Ο, Γ συνευθειακά (απόκλιση)', col, 3], ['διπλός λόγος (Α, Β; Μ, Χ)', cr, 3], ['ο κύκλος μένει κύκλος (απόκλιση)', dev, 3]];
    }
    function draw() {
      if (!H) rnd(); var Hm = cur(), base = { A: Fg.A, B: Fg.B, C: Fg.C, D: Fg.D }; base.M = vmul(vadd(base.A, base.B), 0.5); base.O = lineInter(base.A, vsub(base.C, base.A), base.B, vsub(base.D, base.B)); base.X = vadd(base.A, vmul(vsub(base.B, base.A), 1.6));
      var cpts = []; for (var k = 0; k < 24; k++) { var a = k / 24 * 2 * Math.PI; cpts.push([0.1 + 0.75 * Math.cos(a), 0.05 + 0.75 * Math.sin(a)]); }
      var T = {}; Object.keys(base).forEach(function (n) { T[n] = mat(Hm, base[n]); }); var tc = cpts.map(function (p) { return mat(Hm, p); });
      function sc(p) { return [X0 + S * p[0], Y0 - S * p[1]]; }
      bg(svg, VW, VH);
      for (var gx = -5; gx <= 5; gx++) { K.mk('line', { x1: sc([gx, -3.5])[0], y1: sc([gx, -3.5])[1], x2: sc([gx, 3.5])[0], y2: sc([gx, 3.5])[1], stroke: '#eee', 'stroke-width': 1 }, svg); }
      for (var gy = -3; gy <= 3; gy++) { K.mk('line', { x1: sc([-5.5, gy])[0], y1: sc([-5.5, gy])[1], x2: sc([5.5, gy])[0], y2: sc([5.5, gy])[1], stroke: '#eee', 'stroke-width': 1 }, svg); }
      K.mk('polygon', { points: K.P(['A', 'B', 'C', 'D'].map(function (n) { return sc(base[n]); })), fill: 'none', stroke: '#c9c2b4', 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }, svg);
      K.mk('polygon', { points: K.P(cpts.map(sc)), fill: 'none', stroke: '#c9c2b4', 'stroke-width': 1.4, 'stroke-dasharray': '4 4' }, svg);
      K.mk('polygon', { points: K.P(['A', 'B', 'C', 'D'].map(function (n) { return sc(T[n]); })), fill: 'rgba(242,204,143,.45)', stroke: '#23262b', 'stroke-width': 2.4 }, svg);
      seg(svg, sc(T.A), sc(T.C), '#6a4c93', 1.4); seg(svg, sc(T.B), sc(T.D), '#6a4c93', 1.4); seg(svg, sc(T.B), sc(T.X), '#8a8478', 1.2, '4 3');
      K.mk('polygon', { points: K.P(tc.map(sc)), fill: 'rgba(46,134,171,.12)', stroke: '#2e86ab', 'stroke-width': 2 }, svg);
      [['Α', 'A', -16, 16], ['Β', 'B', 8, 16], ['Γ', 'C', 8, -6], ['Δ', 'D', -16, -6], ['Μ', 'M', -4, 18], ['Ο', 'O', 8, -6], ['Χ', 'X', 6, 16]].forEach(function (q) { ptL(svg, sc(T[q[1]]), q[0], q[1] === 'M' || q[1] === 'X' ? '#d1495b' : '#23262b', q[2], q[3], 4); });
      var P0 = props(base, cpts), P1 = props(T, tc); K.clear(tbl);
      var tr = K.el('tr', null, null, tbl); ['Ιδιότητα', 'πριν', 'μετά', 'διατηρείται;'].forEach(function (h) { K.el('th', null, h, tr); });
      var kept = 0;
      P0.forEach(function (p, i) { var v0 = p[1], v1 = P1[i][1], same = i === 3 || i === 5 || i === 7 ? v1 < 1e-3 : Math.abs(v1 - v0) < 1e-3 * Math.max(1, Math.abs(v0)); if (same) kept++;
        tr = K.el('tr', null, null, tbl); K.el('td', null, p[0], tr); K.el('td', null, K.fmt(v0, p[2]), tr); K.el('td', null, K.fmt(v1, p[2]), tr); var c = K.el('td', null, same ? '✓' : '✗', tr); c.style.color = same ? '#2f7a4a' : '#d1495b'; c.style.fontWeight = 700; });
      var g = selG.value;
      K.say(inf, (g === 'iso' ? 'Οι ισομετρίες (στροφές, μεταφορές, συμμετρίες) διατηρούν ΤΑ ΠΑΝΤΑ: αυτή είναι η Ευκλείδεια γεωμετρία.' : g === 'sim' ? 'Οι ομοιότητες αλλάζουν τα μήκη, αλλά διατηρούν γωνίες, λόγους και κύκλους.' : g === 'aff' ? 'Οι αφινικοί μετασχηματισμοί «τεντώνουν» και «γέρνουν»: χάνονται οι γωνίες και ο κύκλος γίνεται έλλειψη, αλλά μένουν η παραλληλία και τα μέσα.' : 'Οι προβολικοί μετασχηματισμοί (προοπτική) χαλάνε και την παραλληλία και τα μέσα. Μένουν η συνευθειακότητα και ο διπλός λόγος!') + ' Διατηρούνται ' + kept + ' από 8 ιδιότητες. Πάτα «Τυχαίος μετασχηματισμός» πολλές φορές: αλλάζει το αποτέλεσμα;', 'ok');
    }
    selG.addEventListener('change', function () { rnd(); draw(); }); draw();
  }

  PROOFS5['s6-7'] = [{"n": "Οι ισομετρίες διατηρούν τις γωνίες", "m": "Ευθεία απόδειξη", "giv": "Ισομετρία f (διατηρεί τις αποστάσεις) και γωνία ΒΑ̂Γ.", "goal": "Η εικόνα της γωνίας είναι ίση: Β′Α′̂Γ′ = ΒΑ̂Γ, όπου Α′ = f(Α) κ.λπ.", "fig": {"P": {"Α": [50, 200], "Β": [150, 200], "Γ": [80, 120], "Α′": [250, 90], "Β′": [320, 160], "Γ′": [220, 170]}, "s": "Α-Β Α-Γ Α′-Β′ Α′-Γ′", "d": "Β-Γ Β′-Γ′", "ang": [["Β", "Α", "Γ", "#d1495b"], ["Β′", "Α′", "Γ′", "#d1495b"]]}, "st": [{"s": ["Α′Β′ = ΑΒ, Α′Γ′ = ΑΓ και Β′Γ′ = ΒΓ.", "Α′Β′ = 2·ΑΒ.", "Α′Β′ = ΑΓ."], "w": ["Ορισμός της ισομετρίας: η απόσταση δύο οποιωνδήποτε σημείων διατηρείται.", "Ομοιότητα.", "Από το σχήμα."], "h": "Τι διατηρεί, εξ ορισμού, μια ισομετρία;", "hl": "Β-Γ Β′-Γ′"}, {"s": ["Τα τρίγωνα ΑΒΓ και Α′Β′Γ′ είναι ίσα.", "Τα τρίγωνα είναι όμοια αλλά όχι ίσα.", "Τα τρίγωνα είναι ισοσκελή."], "w": ["Κριτήριο ΠΠΠ.", "Κριτήριο ΓΓ.", "Ίσες πλευρές."], "h": "Τρεις πλευρές ίσες μία προς μία."}, {"s": ["Β′Α′̂Γ′ = ΒΑ̂Γ", "Β′Α′̂Γ′ = 2·ΒΑ̂Γ", "Β′Α′̂Γ′ = 180° − ΒΑ̂Γ"], "w": ["Αντίστοιχες γωνίες ίσων τριγώνων (απέναντι από τις ίσες πλευρές Β′Γ′ = ΒΓ).", "Διπλασιασμός.", "Παραπληρωματικές."], "h": "Ποια γωνία είναι απέναντι από τη Β′Γ′;"}], "done": "Δηλαδή η γωνία είναι «αναλλοίωτο» της ομάδας των ισομετριών. Κατά τον Klein, Ευκλείδεια γεωμετρία είναι η μελέτη όσων ιδιοτήτων διατηρούνται από τις ισομετρίες."}, {"n": "Οι αφινικοί μετασχηματισμοί διατηρούν το μέσο τμήματος", "m": "Ευθεία απόδειξη", "giv": "Αφινικός μετασχηματισμός f(x) = Μx + β (Μ αντιστρέψιμος πίνακας 2 × 2, β διάνυσμα). Τμήμα ΑΒ με μέσο Κ = (Α + Β)/2.", "goal": "Το f(Κ) είναι το μέσο του f(Α)f(Β).", "fig": {"P": {"Α": [40, 210], "Β": [160, 210], "Κ": [100, 210], "Α′": [210, 150], "Β′": [320, 60], "Κ′": [265, 105]}, "s": "Α-Β Α′-Β′", "tk": [["Α", "Κ", 1], ["Κ", "Β", 1], ["Α′", "Κ′", 1], ["Κ′", "Β′", 1]]}, "st": [{"s": ["f(Κ) = Μ·(Α + Β)/2 + β", "f(Κ) = (Α + Β)/2", "f(Κ) = Μ·Α + Μ·Β + β"], "w": ["Ορισμός του f και του μέσου Κ.", "Το μέσο δεν αλλάζει.", "Γραμμικότητα."], "h": "Αντικατέστησε το x με το Κ."}, {"s": ["f(Κ) = (ΜΑ + ΜΒ)/2 + (β + β)/2", "f(Κ) = (ΜΑ + ΜΒ) + β", "f(Κ) = ΜΑ·ΜΒ/2 + β"], "w": ["Γραμμικότητα του πολλαπλασιασμού πίνακα και β = (β + β)/2.", "Πρόσθεση.", "Γινόμενο."], "h": "Ο πίνακας «μπαίνει» μέσα στο άθροισμα."}, {"s": ["f(Κ) = ((ΜΑ + β) + (ΜΒ + β))/2 = (f(Α) + f(Β))/2", "f(Κ) = f(Α) + f(Β)", "f(Κ) = f(Α)·f(Β)/2"], "w": ["Αναδιάταξη όρων και ορισμός του f.", "Πρόσθεση.", "Γινόμενο."], "h": "Ομαδοποίησε κάθε ΜΑ με ένα β."}, {"s": ["Άρα το f(Κ) είναι το μέσο του f(Α)f(Β).", "Άρα το f(Κ) είναι το Α.", "Άρα το f(Κ) δεν ορίζεται."], "w": ["Ορισμός του μέσου (μέσος όρος των άκρων).", "Σταθερό σημείο.", "Αντιστρέψιμος."], "h": "Τι είναι το (Χ + Υ)/2;"}], "done": "Με τον ίδιο τρόπο, ο αφινικός μετασχηματισμός διατηρεί κάθε λόγο τμημάτων ΠΑΝΩ ΣΤΗΝ ΙΔΙΑ ευθεία. Ο προβολικός όχι: στην προοπτική, το μέσο ενός δρόμου δεν φαίνεται στη μέση!"}, {"n": "Οι αφινικοί μετασχηματισμοί διατηρούν την παραλληλία", "m": "Ευθεία απόδειξη", "giv": "f(x) = Μx + β αφινικός· ΑΒ // ΓΔ, δηλαδή Β − Α = λ(Δ − Γ) για κάποιο λ ≠ 0.", "goal": "f(Α)f(Β) // f(Γ)f(Δ).", "fig": {"P": {"Α": [30, 180], "Β": [150, 180], "Γ": [50, 230], "Δ": [170, 230], "Α′": [200, 120], "Β′": [300, 60], "Γ′": [220, 170], "Δ′": [320, 110]}, "s": "Α-Β Γ-Δ Α′-Β′ Γ′-Δ′"}, "st": [{"s": ["f(Β) − f(Α) = Μ(Β − Α)", "f(Β) − f(Α) = Β − Α", "f(Β) − f(Α) = Μ(Β − Α) + β"], "w": ["Το β απαλείφεται: (ΜΒ + β) − (ΜΑ + β).", "Μεταφορά.", "Ορισμός."], "h": "Αφαίρεσε τις δύο εικόνες."}, {"s": ["= Μ·λ(Δ − Γ) = λ·Μ(Δ − Γ)", "= λ·(Δ − Γ)", "= Μ(Δ − Γ) + λ"], "w": ["Υπόθεση (Β − Α = λ(Δ − Γ)) και γραμμικότητα.", "Ο Μ φεύγει.", "Πρόσθεση."], "h": "Αντικατέστησε το Β − Α."}, {"s": ["= λ·(f(Δ) − f(Γ))", "= f(Δ) − f(Γ)", "= λ·(Δ − Γ)"], "w": ["Ίδιο σκεπτικό με το βήμα 1 για τα Γ, Δ.", "λ = 1.", "Ο Μ φεύγει."], "h": "Τι είναι το Μ(Δ − Γ);"}, {"s": ["Τα διανύσματα f(Β) − f(Α) και f(Δ) − f(Γ) είναι παράλληλα και μη μηδενικά: f(Α)f(Β) // f(Γ)f(Δ).", "Οι εικόνες τέμνονται.", "Οι εικόνες είναι κάθετες."], "w": ["Ο Μ είναι αντιστρέψιμος, άρα Μ(Δ − Γ) ≠ 0· διανύσματα με λόγο λ ≠ 0 είναι παράλληλα.", "Προοπτική.", "Στροφή."], "h": "Πότε δύο διανύσματα είναι παράλληλα;"}], "done": "Ο προβολικός μετασχηματισμός έχει παρονομαστή (gx·x + gy·y + 1): γι' αυτό «σπάει» την παραλληλία. Παράλληλες σιδηροδρομικές γραμμές σε μια φωτογραφία συγκλίνουν!"}];
  /*</S67>*/
  /*<S71>*/

  /* =====================================================================
     ΚΕΦ. 7 · ΒΟΗΘΗΤΙΚΑ: ΚΑΡΤΕΣΙΑΝΟ ΠΛΕΓΜΑ
     ===================================================================== */
  function Grid7(svg, VW, VH, X0, Y0, U, opt) {
    opt = opt || {};
    for (var x = X0 % U; x < VW; x += U) K.mk('line', { x1: x, y1: 0, x2: x, y2: VH, stroke: '#e3e3e3', 'stroke-width': 1 }, svg);
    for (var y = Y0 % U; y < VH; y += U) K.mk('line', { x1: 0, y1: y, x2: VW, y2: y, stroke: '#e3e3e3', 'stroke-width': 1 }, svg);
    if (opt.axes !== false) {
      K.mk('line', { x1: 0, y1: Y0, x2: VW, y2: Y0, stroke: '#8a8478', 'stroke-width': 1.4 }, svg); K.mk('line', { x1: X0, y1: 0, x2: X0, y2: VH, stroke: '#8a8478', 'stroke-width': 1.4 }, svg);
      K.txt(svg, VW - 14, Y0 - 6, 'x', { 'font-size': 13, 'font-style': 'italic', fill: '#8a8478' }); K.txt(svg, X0 + 6, 14, 'y', { 'font-size': 13, 'font-style': 'italic', fill: '#8a8478' });
      for (var k = -20; k <= 20; k++) { if (!k) continue; var px = X0 + k * U, py = Y0 - k * U; if (px > 6 && px < VW - 6 && k % (opt.step || 1) === 0) K.txt(svg, px - 3, Y0 + 14, String(k), { 'font-size': 10, fill: '#a09a8e' }); if (py > 6 && py < VH - 6 && k % (opt.step || 1) === 0) K.txt(svg, X0 - 16, py + 4, String(k), { 'font-size': 10, fill: '#a09a8e' }); }
    }
  }
  function fr7(v) { var r = Math.round(v * 100) / 100; return String(r).replace('.', ',').replace('-', '−'); }
  function sq7(v, c) { return Math.abs(c) < 1e-9 ? v + '²' : '(' + v + sgn7(-c) + ')²'; }
  function sgn7(v) { return v < 0 ? ' − ' + fr7(-v) : ' + ' + fr7(v); }

  /* =====================================================================
     7.1 ΑΝΑΛΥΤΙΚΗ ΓΕΩΜΕΤΡΙΑ
     ===================================================================== */
  function CoordApp7(root) {
    var VW = 620, VH = 420, U = 40, X0 = 310, Y0 = 220;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Θέμα: ', b0));
    [['dist', 'Απόσταση και μέσο'], ['line', 'Εξίσωση ευθείας'], ['circle', 'Εξίσωση κύκλου'], ['conic', 'Κωνικές τομές (εστία–διευθετούσα)']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var sl = K.el('div', 'k4-rngs', null, root), rE = rng(sl, 'εκκεντρότητα ε', 0.2, 2, 0.05, 0.6, draw);
    var svg = K.board(root, VW, VH, 'Καρτεσιανό επίπεδο'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    function sc(p) { return [X0 + U * p[0], Y0 - U * p[1]]; } function un(q) { return [Math.round((q[0] - X0) / U * 2) / 2, Math.round((Y0 - q[1]) / U * 2) / 2]; }
    var P = [sc([-4, -1]), sc([3, 3]), sc([2, -3])];
    function draw() {
      var m = selM.value; bg(svg, VW, VH); Grid7(svg, VW, VH, X0, Y0, U); sl.style.display = m === 'conic' ? '' : 'none';
      var A = un(P[0]), B = un(P[1]), C = un(P[2]);
      if (m === 'dist') {
        var M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], d = Math.hypot(B[0] - A[0], B[1] - A[1]);
        seg(svg, sc(A), sc([B[0], A[1]]), '#e07a00', 2, '5 4'); seg(svg, sc([B[0], A[1]]), sc(B), '#e07a00', 2, '5 4'); seg(svg, sc(A), sc(B), '#23262b', 3);
        K.txt(svg, (sc(A)[0] + sc(B)[0]) / 2, sc(A)[1] + 18, 'Δx = ' + fr7(B[0] - A[0]), { 'font-size': 13, fill: '#e07a00', 'font-weight': 700 }); K.txt(svg, sc(B)[0] + 8, (sc(A)[1] + sc(B)[1]) / 2, 'Δy = ' + fr7(B[1] - A[1]), { 'font-size': 13, fill: '#e07a00', 'font-weight': 700 });
        ptL(svg, sc(M), 'Μ', '#d1495b', 8, -8, 6); handle(svg, P[0], 'Α', null, -18, 18); handle(svg, P[1], 'Β', null, 10, -10);
        live.innerHTML = '<span>Α(' + fr7(A[0]) + ', ' + fr7(A[1]) + ')</span><span>Β(' + fr7(B[0]) + ', ' + fr7(B[1]) + ')</span><span>ΑΒ = √(Δx² + Δy²) = ' + fr7(d) + '</span><span style="color:#d1495b;border-color:#d1495b">Μ(' + fr7(M[0]) + ', ' + fr7(M[1]) + ')</span>';
        K.say(inf, 'Η απόσταση είναι το Πυθαγόρειο θεώρημα στο πορτοκαλί ορθογώνιο τρίγωνο: ΑΒ² = (x₂ − x₁)² + (y₂ − y₁)². Το μέσο έχει συντεταγμένες τους μέσους όρους: ((x₁ + x₂)/2, (y₁ + y₂)/2). Σύρε τα σημεία (κουμπώνουν ανά 0,5).');
      } else if (m === 'line') {
        var dx = B[0] - A[0], dy = B[1] - A[1], eq, lam, beta;
        if (Math.abs(dx) < 1e-9) { eq = 'x = ' + fr7(A[0]); K.mk('line', { x1: sc(A)[0], y1: 0, x2: sc(A)[0], y2: VH, stroke: '#2e86ab', 'stroke-width': 2.4 }, svg); }
        else { lam = dy / dx; beta = A[1] - lam * A[0]; eq = 'y = ' + fr7(lam) + 'x' + sgn7(beta); var L1 = sc([-10, lam * -10 + beta]), L2 = sc([10, lam * 10 + beta]); seg(svg, L1, L2, '#2e86ab', 2.4);
          var Fp = footOn(sc(C), sc(A), sc(B)); seg(svg, sc(C), Fp, '#2f7a4a', 2, '5 4'); rightAt(svg, Fp, sc(B), sc(C));
          var dist = Math.abs(lam * C[0] - C[1] + beta) / Math.hypot(lam, 1); }
        seg(svg, sc(A), sc([B[0], A[1]]), '#e07a00', 1.6, '4 3'); seg(svg, sc([B[0], A[1]]), sc(B), '#e07a00', 1.6, '4 3');
        handle(svg, P[0], 'Α', null, -18, 18); handle(svg, P[1], 'Β', null, 10, -10); handle(svg, P[2], 'Γ', '#2f7a4a', 10, 16);
        live.innerHTML = '<span style="color:#2e86ab;border-color:#2e86ab">' + eq + '</span>' + (lam !== undefined ? '<span>κλίση λ = Δy/Δx = ' + fr7(lam) + '</span><span>κάθετη: κλίση −1/λ = ' + (Math.abs(lam) > 1e-9 ? fr7(-1 / lam) : '∞') + '</span><span style="color:#2f7a4a;border-color:#2f7a4a">απόσταση Γ από την ευθεία = ' + fr7(dist) + '</span>' : '');
        K.say(inf, 'Η κλίση λ = Δy/Δx είναι η εφαπτομένη της γωνίας της ευθείας με τον άξονα x. Δύο ευθείες είναι παράλληλες αν έχουν ίδια κλίση, κάθετες αν λ₁·λ₂ = −1. Η απόσταση σημείου (x₀, y₀) από την ευθεία y = λx + β είναι |λx₀ − y₀ + β| / √(λ² + 1).');
      } else if (m === 'circle') {
        var R = Math.hypot(B[0] - A[0], B[1] - A[1]); circ(svg, sc(A), R * U, '#2e86ab', 2.6); seg(svg, sc(A), sc(B), '#d1495b', 2);
        var inside = Math.hypot(C[0] - A[0], C[1] - A[1]) - R;
        handle(svg, P[0], 'Κ', null, -18, 18); handle(svg, P[1], 'Β', null, 10, -10); handle(svg, P[2], 'Γ', '#2f7a4a', 10, 16);
        live.innerHTML = '<span style="color:#2e86ab;border-color:#2e86ab">' + sq7('x', A[0]) + ' + ' + sq7('y', A[1]) + ' = ' + fr7(R * R) + '</span><span>ρ = ' + fr7(R) + '</span><span style="color:#2f7a4a;border-color:#2f7a4a">Γ: ' + (Math.abs(inside) < 1e-6 ? 'ΠΑΝΩ στον κύκλο' : inside < 0 ? 'μέσα στον κύκλο' : 'έξω από τον κύκλο') + '</span>';
        K.say(inf, 'Κύκλος = σημεία σε απόσταση ρ από το κέντρο Κ(α, β). Με τον τύπο της απόστασης: (x − α)² + (y − β)² = ρ². Βάλε το Γ σε σημείο του κύκλου (π.χ. με Πυθαγόρεια τριάδα 3, 4, 5).');
      } else {
        var e = +rE.value, Dd = -2, F = [0, 0];
        K.mk('line', { x1: sc([Dd, 0])[0], y1: 0, x2: sc([Dd, 0])[0], y2: VH, stroke: '#6a4c93', 'stroke-width': 2.4 }, svg); K.txt(svg, sc([Dd, 0])[0] - 64, 20, 'διευθετούσα', { 'font-size': 12, fill: '#6a4c93' });
        var pts = [], pts2 = [];
        for (var k2 = 0; k2 <= 720; k2++) { var th = k2 / 720 * 2 * Math.PI, den = 1 - e * Math.cos(th); if (Math.abs(den) < 0.02) { if (pts.length > 1) K.mk('polyline', { points: K.P(pts), fill: 'none', stroke: '#2e86ab', 'stroke-width': 2.6 }, svg); pts = []; continue; } var r = e * 2 / den; if (r < 0) { if (pts.length > 1) K.mk('polyline', { points: K.P(pts), fill: 'none', stroke: '#2e86ab', 'stroke-width': 2.6 }, svg); pts = []; var r2 = -r; pts2.push(sc([-r2 * Math.cos(th), -r2 * Math.sin(th)])); continue; } var q = sc([r * Math.cos(th), r * Math.sin(th)]); if (Math.abs(q[0]) < 3000 && Math.abs(q[1]) < 3000) pts.push(q); }
        if (pts.length > 1) K.mk('polyline', { points: K.P(pts), fill: 'none', stroke: '#2e86ab', 'stroke-width': 2.6 }, svg);
        if (pts2.length > 1) K.mk('polyline', { points: K.P(pts2), fill: 'none', stroke: '#2e86ab', 'stroke-width': 2.6, 'stroke-dasharray': '6 4' }, svg);
        var th0 = 1.1, den0 = 1 - e * Math.cos(th0), r0 = e * 2 / den0;
        if (r0 > 0) { var Pp = [r0 * Math.cos(th0), r0 * Math.sin(th0)]; seg(svg, sc(F), sc(Pp), '#d1495b', 2); seg(svg, sc(Pp), sc([Dd, Pp[1]]), '#e07a00', 2, '5 4'); ptL(svg, sc(Pp), 'Ρ', '#23262b', 8, -8, 5);
          live.innerHTML = '<span>ΡΕ = ' + fr7(r0) + '</span><span>απόσταση Ρ από διευθετούσα = ' + fr7(Pp[0] - Dd) + '</span><span style="color:#2e86ab;border-color:#2e86ab">λόγος = ' + fr7(r0 / (Pp[0] - Dd)) + ' = ε</span>'; }
        ptL(svg, sc(F), 'Ε', '#d1495b', 8, 16, 6);
        var typ = Math.abs(e - 1) < 0.026 ? 'ΠΑΡΑΒΟΛΗ (ε = 1)' : e < 1 ? 'ΕΛΛΕΙΨΗ (ε < 1)' : 'ΥΠΕΡΒΟΛΗ (ε > 1)';
        K.say(inf, typ + '. Κάθε κωνική τομή είναι το σύνολο των σημείων Ρ για τα οποία ο λόγος (απόσταση από την εστία Ε) : (απόσταση από τη διευθετούσα) είναι σταθερός, ίσος με ε. Η διακεκομμένη καμπύλη είναι ο δεύτερος κλάδος της υπερβολής. Άλλαξε το ε.', 'ok');
      }
    }
    dragPts(svg, P, draw, { active: function (i) { var m = selM.value; return m === 'dist' ? i < 2 : m === 'conic' ? false : true; }, constrain: function (i, q) { return sc(un(q)); } });
    var DEF = { dist: [[-4, -1], [3, 3], [2, -3]], line: [[-4, -1], [3, 3], [2, -3]], circle: [[1, 0], [4, 4], [-2, 2]], conic: [[-4, -1], [3, 3], [2, -3]] };
    selM.addEventListener('change', function () { DEF[selM.value].forEach(function (p, i) { var q = sc(p); P[i][0] = q[0]; P[i][1] = q[1]; }); draw(); }); draw();
  }

  PROOFS5['s7-1'] = [{"n": "Οι διαγώνιοι παραλληλογράμμου διχοτομούνται (αναλυτικά)", "m": "Ευθεία απόδειξη", "giv": "Παραλληλόγραμμο ΑΒΓΔ.", "goal": "Οι διαγώνιοι ΑΓ και ΒΔ έχουν το ίδιο μέσο.", "fig": {"P": {"Α": [60, 210], "Β": [220, 210], "Γ": [280.0, 90], "Δ": [120.0, 90], "Μ": [170.0, 150.0], "_x": [340, 210], "_y": [60, 20]}, "s": "Α-Β Β-Γ Γ-Δ Δ-Α", "d": "Α-_x Α-_y", "hide": "Μ"}, "st": [{"s": ["Επιλέγουμε άξονες: Α(0, 0), Β(α, 0), Δ(β, γ).", "Α(1, 1), Β(2, 3), Δ(4, 1).", "Α(0, 0), Β(1, 0), Δ(0, 1)."], "w": ["Τοποθετούμε την αρχή σε μια κορυφή και τον άξονα x πάνω σε μια πλευρά: λιγότερες μεταβλητές, ίδια γενικότητα.", "Συγκεκριμένο παράδειγμα.", "Τετράγωνο."], "h": "Θέλουμε ΓΕΝΙΚΟ παραλληλόγραμμο, αλλά με «βολικές» συντεταγμένες."}, {"s": ["Γ(α + β, γ)", "Γ(α, γ)", "Γ(α + β, 0)"], "w": ["ΔΓ = ΑΒ ως διανύσματα (ΑΒΓΔ παραλληλόγραμμο): το Γ προκύπτει από το Δ μετακινώντας κατά α οριζόντια.", "Ορθογώνιο.", "Στον άξονα x."], "h": "Η ΔΓ είναι παράλληλη και ίση με την ΑΒ."}, {"s": ["Μέσο της ΑΓ: ((α + β)/2, γ/2)· μέσο της ΒΔ: ((α + β)/2, γ/2).", "Μέσο της ΑΓ: (α + β, γ)", "Μέσο της ΒΔ: ((α − β)/2, γ/2)"], "w": ["Τύπος του μέσου: μέσος όρος των συντεταγμένων.", "Άθροισμα.", "Διαφορά."], "h": "Μέσο = ((x₁ + x₂)/2, (y₁ + y₂)/2).", "add": "Α-Γ Β-Δ", "pts": "Μ"}, {"s": ["Τα μέσα ταυτίζονται, άρα οι διαγώνιοι διχοτομούνται.", "Τα μέσα είναι διαφορετικά.", "Οι διαγώνιοι είναι ίσες."], "w": ["Ίσες συντεταγμένες σημαίνουν το ίδιο σημείο.", "Γενικά.", "Ορθογώνιο."], "h": "Σύγκρινε τα δύο αποτελέσματα."}], "done": "Σύγκρινε με τη συνθετική απόδειξη (ίσα τρίγωνα με εντός εναλλάξ γωνίες): η αναλυτική είναι πιο «μηχανική» αλλά δεν χρειάζεται καμία έμπνευση!"}, {"n": "Η εγγεγραμμένη γωνία σε ημικύκλιο είναι ορθή (αναλυτικά)", "m": "Ευθεία απόδειξη", "giv": "Κύκλος x² + y² = ρ², Α(−ρ, 0), Β(ρ, 0), σημείο Ρ(x, y) του κύκλου, Ρ ≠ Α, Β.", "goal": "ΡΑ ⊥ ΡΒ", "fig": {"P": {"Α": [60, 190], "Β": [300, 190], "Ρ": [240.0, 86.1], "_o": [180, 190]}, "s": "Α-Β Ρ-Α Ρ-Β", "c": [["_o", 120]], "ra": [["Ρ", "Α", "Β"]]}, "st": [{"s": ["Κλίση ΡΑ: y/(x + ρ), κλίση ΡΒ: y/(x − ρ).", "Κλίση ΡΑ: (x + ρ)/y.", "Κλίση ΡΑ: y/(x − ρ)."], "w": ["Κλίση = Δy/Δx.", "Αντίστροφη.", "Λάθος σημείο."], "h": "Κλίση ευθείας από (x₁, y₁) σε (x₂, y₂): (y₂ − y₁)/(x₂ − x₁)."}, {"s": ["Γινόμενο κλίσεων = y² / (x² − ρ²).", "Γινόμενο = y²/(x² + ρ²).", "Γινόμενο = 2y/x."], "w": ["Πολλαπλασιασμός· (x + ρ)(x − ρ) = x² − ρ².", "Άθροισμα τετραγώνων.", "Πρόσθεση."], "h": "Ταυτότητα (α + β)(α − β)."}, {"s": ["Αφού x² + y² = ρ², είναι y² = ρ² − x² = −(x² − ρ²), άρα γινόμενο = −1.", "Γινόμενο = 1.", "Γινόμενο = 0."], "w": ["Το Ρ είναι πάνω στον κύκλο (επαληθεύει την εξίσωσή του).", "Ίσες κλίσεις.", "Οριζόντια."], "h": "Χρησιμοποίησε την εξίσωση του κύκλου."}, {"s": ["Άρα ΡΑ ⊥ ΡΒ.", "Άρα ΡΑ // ΡΒ.", "Άρα ΡΑ = ΡΒ."], "w": ["Δύο ευθείες (μη κατακόρυφες) είναι κάθετες αν και μόνο αν λ₁·λ₂ = −1.", "Ίσες κλίσεις.", "Ισοσκελές."], "h": "Ποιο κριτήριο καθετότητας ξέρουμε για κλίσεις;"}], "done": "Αν το Ρ είναι στον κατακόρυφο άξονα (x = 0) οι κλίσεις είναι y/ρ και −y/ρ, πάλι γινόμενο −1. Και τα Α, Β δεν επιτρέπονται: εκεί η «γωνία» δεν ορίζεται."}, {"n": "Θεώρημα διαμέσων (αναλυτικά)", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνο ΑΒΓ, Μ μέσο της ΒΓ, ΑΜ = μ.", "goal": "ΑΒ² + ΑΓ² = 2μ² + ΒΓ²/2", "fig": {"P": {"Β": [60, 200], "Γ": [300, 200], "Μ": [180, 200], "Α": [130, 60]}, "s": "Α-Β Β-Γ Γ-Α Α-Μ", "tk": [["Β", "Μ", 1], ["Μ", "Γ", 1]]}, "st": [{"s": ["Άξονες: Μ(0, 0), Β(−κ, 0), Γ(κ, 0), Α(x, y).", "Β(0, 0), Γ(κ, 0), Α(x, y).", "Μ(0, 0), Β(κ, 0), Γ(κ, 0)."], "w": ["Αρχή στο μέσο Μ, άξονας x η ΒΓ: συμμετρικές συντεταγμένες.", "Αρχή στο Β (δουλεύει, αλλά με περισσότερες πράξεις).", "Ίδιο σημείο."], "h": "Ποια θέση της αρχής κάνει τις πράξεις συμμετρικές;"}, {"s": ["ΑΒ² = (x + κ)² + y², ΑΓ² = (x − κ)² + y².", "ΑΒ² = (x + κ) + y.", "ΑΒ² = x² + κ² + y."], "w": ["Τύπος της απόστασης.", "Χωρίς τετράγωνα.", "Πράξεις."], "h": "Απόσταση: √((Δx)² + (Δy)²)."}, {"s": ["ΑΒ² + ΑΓ² = 2x² + 2y² + 2κ².", "ΑΒ² + ΑΓ² = 2x² + 2y².", "ΑΒ² + ΑΓ² = 4xκ."], "w": ["Ανάπτυξη· τα ±2xκ διαγράφονται.", "Ξεχνάμε το κ².", "Μόνο οι μικτοί όροι."], "h": "(x + κ)² + (x − κ)² = ;"}, {"s": ["= 2(x² + y²) + (2κ)²/2 = 2μ² + ΒΓ²/2", "= μ² + ΒΓ²", "= 2μ² + ΒΓ²"], "w": ["μ² = ΑΜ² = x² + y² και ΒΓ = 2κ, άρα 2κ² = (2κ)²/2.", "Πράξεις.", "Χωρίς το 1/2."], "h": "Εκφράσε το 2κ² μέσω του ΒΓ."}], "done": "Σύγκρινε με την απόδειξη της 5.4 (γενίκευση του Πυθαγορείου σε δύο τρίγωνα): η αναλυτική είναι πιο σύντομη εδώ."}, {"n": "Οι διάμεσοι τριγώνου συντρέχουν (αναλυτικά)", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνο με κορυφές Α(x₁, y₁), Β(x₂, y₂), Γ(x₃, y₃).", "goal": "Οι τρεις διάμεσοι περνούν από το Θ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3).", "fig": {"P": {"Α": [60, 210], "Β": [300, 190], "Γ": [150, 40], "Μ": [225.0, 115.0], "Θ": [170.0, 146.7]}, "s": "Α-Β Β-Γ Γ-Α", "hide": "Θ"}, "st": [{"s": ["Το μέσο της ΒΓ είναι Μ((x₂ + x₃)/2, (y₂ + y₃)/2).", "Μ(x₂ + x₃, y₂ + y₃).", "Μ((x₁ + x₂)/2, (y₁ + y₂)/2)."], "w": ["Τύπος του μέσου.", "Άθροισμα.", "Λάθος πλευρά."], "h": "Η διάμεσος από το Α πάει στο μέσο της απέναντι πλευράς.", "add": "Α-Μ"}, {"s": ["Το σημείο της ΑΜ που απέχει τα 2/3 από το Α είναι Α + (2/3)(Μ − Α).", "Το σημείο είναι (Α + Μ)/2.", "Το σημείο είναι Μ − Α."], "w": ["Σημείο ευθύγραμμου τμήματος σε δοσμένο λόγο (διανυσματικά ή με όμοια τρίγωνα).", "Μέσο.", "Διάνυσμα."], "h": "Θυμήσου ότι το βαρύκεντρο χωρίζει τη διάμεσο σε λόγο 2 : 1."}, {"s": ["Α + (2/3)(Μ − Α) = (1/3)Α + (2/3)Μ = (Α + Β + Γ)/3 = Θ.", "= (Α + Β)/2", "= Α + Β + Γ"], "w": ["Πράξεις: (2/3)Μ = (Β + Γ)/3.", "Μέσο.", "Χωρίς διαίρεση."], "h": "Αντικατέστησε το Μ = (Β + Γ)/2.", "pts": "Θ"}, {"s": ["Ο τύπος του Θ είναι συμμετρικός ως προς Α, Β, Γ, άρα το Θ είναι και στις άλλες δύο διαμέσους.", "Το Θ είναι μόνο στη διάμεσο από το Α.", "Οι διάμεσοι είναι παράλληλες."], "w": ["Με τον ίδιο υπολογισμό για τις διαμέσους από Β και Γ παίρνουμε το ίδιο σημείο.", "Υπολογίστηκε μόνο αυτή.", "Από το σχήμα."], "h": "Τι αλλάζει στον τύπο (Α + Β + Γ)/3 αν ξεκινήσουμε από το Β;", "add": "Β-Θ Γ-Θ"}], "done": "Μια γραμμή άλγεβρας αντικαθιστά τη συνθετική απόδειξη με παράλληλες και όμοια τρίγωνα. Αυτή είναι η δύναμη της μεθόδου του Descartes."}];
  /*</S71>*/
  /*<S72>*/

  /* =====================================================================
     7.2 ΔΙΑΝΥΣΜΑΤΙΚΗ ΓΕΩΜΕΤΡΙΑ
     ===================================================================== */
  function cx7(z) { var re = Math.round(z[0] * 100) / 100, im = Math.round(z[1] * 100) / 100; if (!im) return fr7(re); var ims = (Math.abs(im) === 1 ? '' : fr7(Math.abs(im))) + 'i'; if (!re) return (im < 0 ? '−' : '') + ims; return fr7(re) + (im < 0 ? ' − ' : ' + ') + ims; }
  function arrow7(svg, A, B, col, w, lab, dx, dy) { var d = vsub(B, A), L = Math.hypot(d[0], d[1]); if (L < 1) return; var u = vmul(d, 1 / L), n = [-u[1], u[0]], h = 12;
    seg(svg, A, vsub(B, vmul(u, h * 0.6)), col, w || 2.6); K.mk('polygon', { points: K.P([B, vadd(vsub(B, vmul(u, h)), vmul(n, h * 0.45)), vsub(vsub(B, vmul(u, h)), vmul(n, h * 0.45))]), fill: col }, svg);
    if (lab) K.txt(svg, (A[0] + B[0]) / 2 + (dx || 0), (A[1] + B[1]) / 2 + (dy || 0), lab, { 'font-size': 15, 'font-weight': 700, fill: col, 'font-style': 'italic' }); }
  function VectorApp7(root) {
    var VW = 620, VH = 420, U = 40, X0 = 310, Y0 = 230;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Θέμα: ', b0));
    [['sum', 'Άθροισμα, διαφορά, πολλαπλασιασμός'], ['dot', 'Εσωτερικό γινόμενο και γωνία'], ['cmul', 'Γινόμενο μιγαδικών'], ['roots', 'Ρίζες της μονάδας']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var sl = K.el('div', 'k4-rngs', null, root), rL = rng(sl, 'λ', -2, 2, 0.1, 1.5, draw), rN = rng(sl, 'n', 2, 12, 1, 5, draw);
    var svg = K.board(root, VW, VH, 'Διανύσματα και μιγαδικοί'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    function sc(p) { return [X0 + U * p[0], Y0 - U * p[1]]; } function un(q) { return [Math.round((q[0] - X0) / U * 2) / 2, Math.round((Y0 - q[1]) / U * 2) / 2]; }
    var P = [sc([3, 1]), sc([1, 3])];
    function draw() {
      var m = selM.value; bg(svg, VW, VH); Grid7(svg, VW, VH, X0, Y0, U); rL.parentNode.style.display = m === 'sum' ? '' : 'none'; rN.parentNode.style.display = m === 'roots' ? '' : 'none';
      var u = un(P[0]), v = un(P[1]), O = sc([0, 0]);
      if (m === 'sum') {
        var s = [u[0] + v[0], u[1] + v[1]], df = [u[0] - v[0], u[1] - v[1]], lam = +rL.value, lu = [lam * u[0], lam * u[1]];
        seg(svg, sc(u), sc(s), '#c9c2b4', 1.4, '5 4'); seg(svg, sc(v), sc(s), '#c9c2b4', 1.4, '5 4');
        arrow7(svg, O, sc(s), '#2f7a4a', 3, 'α + β', -50, -10); arrow7(svg, sc(v), sc(u), '#d1495b', 2.2, 'α − β', 14, 22); arrow7(svg, O, sc(lu), 'rgba(106,76,147,.55)', 6);
        arrow7(svg, O, sc(u), '#2e86ab', 2.8, 'α', 0, 18); arrow7(svg, O, sc(v), '#e07a00', 2.8, 'β', -16, 0);
        handle(svg, P[0], '', '#2e86ab'); handle(svg, P[1], '', '#e07a00');
        live.innerHTML = '<span style="color:#2e86ab;border-color:#2e86ab">α⃗ = (' + fr7(u[0]) + ', ' + fr7(u[1]) + ')</span><span style="color:#e07a00;border-color:#e07a00">β⃗ = (' + fr7(v[0]) + ', ' + fr7(v[1]) + ')</span><span style="color:#2f7a4a;border-color:#2f7a4a">α⃗ + β⃗ = (' + fr7(s[0]) + ', ' + fr7(s[1]) + ')</span><span style="color:#d1495b;border-color:#d1495b">α⃗ − β⃗ = (' + fr7(df[0]) + ', ' + fr7(df[1]) + ')</span><span style="color:#6a4c93;border-color:#6a4c93">λα⃗ = (' + fr7(lu[0]) + ', ' + fr7(lu[1]) + ')</span>';
        K.say(inf, 'Το άθροισμα α⃗ + β⃗ είναι η διαγώνιος του παραλληλογράμμου (κανόνας του παραλληλογράμμου)· η διαφορά α⃗ − β⃗ είναι η άλλη διαγώνιος, από το πέρας του β⃗ στο πέρας του α⃗. Ο πολλαπλασιασμός με λ (μωβ) «τεντώνει» το διάνυσμα· για λ < 0 το αντιστρέφει. Οι συντεταγμένες απλώς προστίθενται!');
      } else if (m === 'dot') {
        var dp = u[0] * v[0] + u[1] * v[1], nu = Math.hypot(u[0], u[1]), nv = Math.hypot(v[0], v[1]), th = nu && nv ? Math.acos(Math.max(-1, Math.min(1, dp / nu / nv))) * 180 / Math.PI : 0, pr = nu ? dp / (nu * nu) : 0, Pj = [pr * u[0], pr * u[1]];
        extLine(svg, O, sc(u)); seg(svg, sc(v), sc(Pj), '#6a4c93', 1.8, '5 4'); if (nu) rightAt(svg, sc(Pj), sc(v), O);
        arrow7(svg, O, sc(Pj), 'rgba(106,76,147,.7)', 6); arrow7(svg, O, sc(u), '#2e86ab', 2.8, 'α', 0, 18); arrow7(svg, O, sc(v), '#e07a00', 2.8, 'β', -16, 0);
        if (nu && nv) arcAt(svg, O, mdeg(O, sc(u)), (function () { var s = norm360(mdeg(O, sc(v)) - mdeg(O, sc(u))); return s > 180 ? s - 360 : s; })(), 26, '#d1495b', 'rgba(209,73,91,.15)');
        handle(svg, P[0], '', '#2e86ab'); handle(svg, P[1], '', '#e07a00');
        live.innerHTML = '<span>α⃗ · β⃗ = x₁x₂ + y₁y₂ = ' + fr7(dp) + '</span><span>|α⃗| = ' + fr7(nu) + ', |β⃗| = ' + fr7(nv) + '</span><span style="color:#d1495b;border-color:#d1495b">γωνία = ' + fr7(th) + '°</span><span>' + (Math.abs(dp) < 1e-9 ? 'ΚΑΘΕΤΑ (α⃗ · β⃗ = 0)' : dp > 0 ? 'οξεία γωνία (α⃗ · β⃗ > 0)' : 'αμβλεία γωνία (α⃗ · β⃗ < 0)') + '</span>';
        K.say(inf, 'Το εσωτερικό γινόμενο α⃗ · β⃗ = x₁x₂ + y₁y₂ = |α⃗|·|β⃗|·συν θ. Έτσι υπολογίζουμε γωνίες από συντεταγμένες, και ελέγχουμε καθετότητα: α⃗ ⊥ β⃗ ⇔ α⃗ · β⃗ = 0. Η μωβ είναι η προβολή του β⃗ στο α⃗. Βρες δύο κάθετα διανύσματα με ακέραιες συντεταγμένες.');
      } else if (m === 'cmul') {
        var z = u, w = v, zw = [z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]], az = Math.atan2(z[1], z[0]) * 180 / Math.PI, aw = Math.atan2(w[1], w[0]) * 180 / Math.PI, azw = Math.atan2(zw[1], zw[0]) * 180 / Math.PI;
        circ(svg, O, U, '#c9c2b4', 1.2, '4 4');
        arrow7(svg, O, sc(zw), '#2f7a4a', 3, 'zw', 10, -4); arrow7(svg, O, sc(z), '#2e86ab', 2.8, 'z', 0, 18); arrow7(svg, O, sc(w), '#e07a00', 2.8, 'w', -16, 0);
        handle(svg, P[0], '', '#2e86ab'); handle(svg, P[1], '', '#e07a00');
        live.innerHTML = '<span style="color:#2e86ab;border-color:#2e86ab">z = ' + cx7(z) + '</span><span style="color:#e07a00;border-color:#e07a00">w = ' + cx7(w) + '</span><span style="color:#2f7a4a;border-color:#2f7a4a">zw = ' + cx7(zw) + '</span><span>|z|·|w| = ' + fr7(Math.hypot(z[0], z[1]) * Math.hypot(w[0], w[1])) + ' = |zw|</span><span>γωνίες: ' + fr7(az) + '° + ' + fr7(aw) + '° ≡ ' + fr7(azw) + '°</span>';
        K.say(inf, 'Ένας μιγαδικός z = x + yi είναι ένα σημείο (ή διάνυσμα) του επιπέδου. Ο πολλαπλασιασμός έχει γεωμετρικό νόημα: τα μέτρα πολλαπλασιάζονται και οι γωνίες (ορίσματα) προστίθενται. Βάλε w = i (το σημείο (0, 1)): το zw είναι το z στραμμένο κατά 90°!', 'ok');
      } else {
        var n = +rN.value, pts = [];
        circ(svg, O, U * 3, '#2e86ab', 1.6);
        for (var k = 0; k < n; k++) { var a = 2 * Math.PI * k / n; pts.push(sc([3 * Math.cos(a), 3 * Math.sin(a)])); }
        K.mk('polygon', { points: K.P(pts), fill: 'rgba(242,204,143,.4)', stroke: '#23262b', 'stroke-width': 2.2 }, svg);
        pts.forEach(function (p, k) { ptL(svg, p, k === 0 ? '1' : k === 1 ? 'ω' : 'ω' + (k > 1 ? String(k).split('').map(function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }).join('') : ''), '#d1495b', 8, -6, 5); });
        live.innerHTML = '<span>ω = συν(360°/' + n + ') + i·ημ(360°/' + n + ')</span><span>γωνία = ' + fr7(360 / n) + '°</span><span>ωⁿ = 1</span>';
        K.say(inf, 'Οι λύσεις της εξίσωσης zⁿ = 1 είναι οι κορυφές ενός κανονικού ν-γώνου (εδώ σε κύκλο που μεγεθύναμε 3 φορές για να φαίνεται). Πολλαπλασιάζοντας με ω, στρέφουμε κατά 360°/ν. Ο Gauss χρησιμοποίησε αυτή την ιδέα για να δείξει ότι το κανονικό 17-γωνο κατασκευάζεται με κανόνα και διαβήτη!', 'ok');
      }
    }
    dragPts(svg, P, draw, { active: function () { return selM.value !== 'roots'; }, constrain: function (i, q) { return sc(un(q)); } });
    selM.addEventListener('change', draw); draw();
  }

  PROOFS5['s7-2'] = [{"n": "Νόμος του παραλληλογράμμου", "m": "Ευθεία απόδειξη", "giv": "Διανύσματα α⃗, β⃗ (πλευρές παραλληλογράμμου).", "goal": "|α⃗ + β⃗|² + |α⃗ − β⃗|² = 2|α⃗|² + 2|β⃗|²", "fig": {"P": {"Ο": [90, 200], "Α": [240, 200], "Β": [150, 90], "Γ": [300, 90]}, "s": "Ο-Α Ο-Β Α-Γ Β-Γ", "d": "Ο-Γ Α-Β", "t": [[165, 218, "α"], [105, 140, "β"]]}, "st": [{"s": ["|α⃗ + β⃗|² = (α⃗ + β⃗)·(α⃗ + β⃗) = |α⃗|² + 2α⃗·β⃗ + |β⃗|²", "|α⃗ + β⃗|² = |α⃗|² + |β⃗|²", "|α⃗ + β⃗|² = (|α⃗| + |β⃗|)²"], "w": ["|χ⃗|² = χ⃗·χ⃗ και επιμεριστική ιδιότητα του εσωτερικού γινομένου.", "Πυθαγόρειο.", "Μέτρα."], "h": "Το τετράγωνο του μέτρου είναι το εσωτερικό γινόμενο του διανύσματος με τον εαυτό του.", "hl": "Ο-Γ"}, {"s": ["|α⃗ − β⃗|² = |α⃗|² − 2α⃗·β⃗ + |β⃗|²", "|α⃗ − β⃗|² = |α⃗|² − |β⃗|²", "|α⃗ − β⃗|² = |α⃗|² + 2α⃗·β⃗ + |β⃗|²"], "w": ["Ίδιο σκεπτικό με αφαίρεση.", "Διαφορά τετραγώνων.", "Πρόσημο."], "h": "Πρόσεξε το πρόσημο του μικτού όρου.", "hl": "Α-Β"}, {"s": ["Άθροισμα = 2|α⃗|² + 2|β⃗|²", "Άθροισμα = 4α⃗·β⃗", "Άθροισμα = |α⃗|² + |β⃗|²"], "w": ["Προσθέτουμε: οι όροι ±2α⃗·β⃗ διαγράφονται.", "Μικτοί όροι.", "Μισό."], "h": "Τι γίνεται με τα ±2α⃗·β⃗;"}], "done": "Γεωμετρικά: το άθροισμα των τετραγώνων των διαγωνίων ενός παραλληλογράμμου ισούται με το άθροισμα των τετραγώνων των πλευρών του. Συγγενεύει με το θεώρημα διαμέσων (5.4)."}, {"n": "Οι διαγώνιοι ρόμβου είναι κάθετες", "m": "Ευθεία απόδειξη", "giv": "Ρόμβος με πλευρές α⃗, β⃗ (|α⃗| = |β⃗|).", "goal": "(α⃗ + β⃗) ⊥ (α⃗ − β⃗)", "fig": {"P": {"Ο": [70, 150], "Α": [200, 200], "Β": [160, 40], "Γ": [290, 90]}, "s": "Ο-Α Ο-Β Α-Γ Β-Γ", "d": "Ο-Γ Α-Β"}, "st": [{"s": ["Οι διαγώνιοι του ρόμβου είναι τα διανύσματα α⃗ + β⃗ και α⃗ − β⃗.", "Οι διαγώνιοι είναι α⃗ και β⃗.", "Οι διαγώνιοι είναι 2α⃗ και 2β⃗."], "w": ["Κανόνας του παραλληλογράμμου (ο ρόμβος είναι παραλληλόγραμμο).", "Πλευρές.", "Διπλάσια."], "h": "Θυμήσου το εργαστήριο: ποια διανύσματα δίνουν τις διαγωνίους;"}, {"s": ["(α⃗ + β⃗)·(α⃗ − β⃗) = |α⃗|² − |β⃗|²", "(α⃗ + β⃗)·(α⃗ − β⃗) = |α⃗|² + |β⃗|²", "(α⃗ + β⃗)·(α⃗ − β⃗) = 2α⃗·β⃗"], "w": ["Επιμεριστική ιδιότητα· τα α⃗·β⃗ και β⃗·α⃗ διαγράφονται (το εσωτερικό γινόμενο είναι αντιμεταθετικό).", "Άθροισμα.", "Μικτοί όροι."], "h": "Μοιάζει με την ταυτότητα (x + y)(x − y)."}, {"s": ["= 0, αφού |α⃗| = |β⃗|· άρα οι διαγώνιοι είναι κάθετες.", "= 0, άρα οι διαγώνιοι είναι ίσες.", "≠ 0 γενικά."], "w": ["Ορισμός του ρόμβου (ίσες πλευρές) και κριτήριο καθετότητας: χ⃗·ψ⃗ = 0.", "Ορθογώνιο.", "Παραλληλόγραμμο."], "h": "Τι μας λέει ένα μηδενικό εσωτερικό γινόμενο;"}], "done": "Η απόδειξη δουλεύει και αντίστροφα: αν οι διαγώνιοι ενός παραλληλογράμμου είναι κάθετες, τότε |α⃗| = |β⃗|, δηλαδή είναι ρόμβος."}, {"n": "Η εγγεγραμμένη γωνία σε ημικύκλιο είναι ορθή (με διανύσματα)", "m": "Ευθεία απόδειξη", "giv": "Κύκλος κέντρου Ο, διάμετρος ΑΒ, σημείο Ρ του κύκλου. Θέτουμε α⃗ = ΟΒ⃗ (άρα ΟΑ⃗ = −α⃗) και ρ⃗ = ΟΡ⃗, με |ρ⃗| = |α⃗|.", "goal": "ΑΡ⃗ ⊥ ΒΡ⃗", "fig": {"P": {"Α": [70, 160], "Β": [290, 160], "Ρ": [133.5, 60.3], "Ο": [180, 160]}, "s": "Α-Β Ρ-Α Ρ-Β Ο-Ρ", "c": [["Ο", 110]], "ra": [["Ρ", "Α", "Β"]]}, "st": [{"s": ["ΑΡ⃗ = ρ⃗ + α⃗ και ΒΡ⃗ = ρ⃗ − α⃗.", "ΑΡ⃗ = ρ⃗ − α⃗ και ΒΡ⃗ = ρ⃗ + α⃗.", "ΑΡ⃗ = α⃗ και ΒΡ⃗ = ρ⃗."], "w": ["ΑΡ⃗ = ΟΡ⃗ − ΟΑ⃗ = ρ⃗ − (−α⃗) και ΒΡ⃗ = ΟΡ⃗ − ΟΒ⃗.", "Ανάποδα.", "Ακτίνες."], "h": "Διάνυσμα από Χ σε Υ: ΟΥ − ΟΧ."}, {"s": ["ΑΡ⃗ · ΒΡ⃗ = |ρ⃗|² − |α⃗|²", "ΑΡ⃗ · ΒΡ⃗ = |ρ⃗|² + |α⃗|²", "ΑΡ⃗ · ΒΡ⃗ = 2ρ⃗·α⃗"], "w": ["(ρ⃗ + α⃗)·(ρ⃗ − α⃗) και αντιμεταθετικότητα.", "Άθροισμα.", "Μικτοί."], "h": "Ίδια ταυτότητα με την προηγούμενη απόδειξη."}, {"s": ["= 0, γιατί |ρ⃗| = |α⃗| (ακτίνες)· άρα ΑΡ⃗ ⊥ ΒΡ⃗.", "= ρ⃗², άρα δεν είναι κάθετες.", "= 0, άρα ΑΡ⃗ = ΒΡ⃗."], "w": ["Ίσες ακτίνες και κριτήριο καθετότητας.", "Μέτρο.", "Ισοσκελές."], "h": "Πόσο είναι |ρ⃗| και |α⃗|;"}], "done": "Τρεις αποδείξεις του ίδιου θεωρήματος σε αυτό το βιβλίο: συνθετική (εγγεγραμμένη γωνία, 5.3), αναλυτική (κλίσεις, 7.1) και διανυσματική. Η διανυσματική είναι η πιο σύντομη!"}, {"n": "Ο πολλαπλασιασμός με i είναι στροφή κατά 90°", "m": "Ευθεία απόδειξη", "giv": "Μιγαδικός z = x + yi ≠ 0, που αντιστοιχεί στο διάνυσμα (x, y).", "goal": "Το iz προκύπτει από το z με στροφή κατά 90°.", "fig": {"P": {"Ο": [160, 180], "z": [280, 120], "iz": [220, 60], "_x": [330, 180], "_y": [160, 20]}, "s": "Ο-z Ο-iz", "d": "Ο-_x Ο-_y", "ra": [["Ο", "z", "iz"]]}, "st": [{"s": ["iz = i(x + yi) = −y + xi, δηλαδή το διάνυσμα (−y, x).", "iz = y + xi", "iz = x − yi"], "w": ["Επιμεριστική ιδιότητα και i² = −1.", "Αντιμετάθεση.", "Συζυγής."], "h": "Υπολόγισε i·x + i·yi."}, {"s": ["|iz| = √(y² + x²) = |z|", "|iz| = 2|z|", "|iz| = |x| + |y|"], "w": ["Τύπος του μέτρου (απόσταση από το Ο).", "Διπλασιασμός.", "Ταξί-απόσταση."], "h": "Μέτρο του (−y, x);"}, {"s": ["(x, y) · (−y, x) = −xy + yx = 0, άρα z ⊥ iz.", "(x, y) · (−y, x) = x² + y²", "(x, y) · (−y, x) = 1"], "w": ["Εσωτερικό γινόμενο και κριτήριο καθετότητας.", "Μέτρο.", "Μονάδα."], "h": "Χρησιμοποίησε το εσωτερικό γινόμενο."}, {"s": ["Ίδιο μέτρο και κάθετη διεύθυνση (αριστερόστροφα): το iz είναι το z στραμμένο κατά 90°.", "Το iz είναι το z στραμμένο κατά 180°.", "Το iz είναι συμμετρικό του z ως προς τον άξονα x."], "w": ["Το (−y, x) είναι στα αριστερά του (x, y): η ορίζουσα x·x − y·(−y) = x² + y² > 0.", "Αντίθετο.", "Συζυγής."], "h": "Από τα βήματα 2 και 3: ίδιο μέτρο, κάθετο. Προς ποια πλευρά;"}], "done": "Γενικότερα, ο πολλαπλασιασμός με συν θ + i ημ θ είναι στροφή κατά θ. Γι' αυτό οι μιγαδικοί είναι ιδανικοί για τη Γεωμετρία των στροφών και των κανονικών πολυγώνων."}];
  /*</S72>*/
  /*<S73>*/

  /* =====================================================================
     7.3 ΤΡΙΓΩΝΟΜΕΤΡΙΑ
     ===================================================================== */
  function TrigApp7(root) {
    var VW = 620, VH = 420;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Θέμα: ', b0));
    [['unit', 'Τριγωνομετρικός κύκλος'], ['SSS', 'Επίλυση: τρεις πλευρές (ΠΠΠ)'], ['SAS', 'Επίλυση: δύο πλευρές και η περιεχόμενη γωνία (ΠΓΠ)'], ['ASA', 'Επίλυση: πλευρά και δύο γωνίες (ΓΠΓ)'], ['SSA', 'Επίλυση: δύο πλευρές και μη περιεχόμενη γωνία (ΠΠΓ)']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var sl = K.el('div', 'k4-rngs', null, root), svg = K.board(root, VW, VH, 'Τριγωνομετρία'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    var R = {};
    function mkSl() { K.clear(sl); R = {}; var m = selM.value;
      if (m === 'unit') R.t = rng(sl, 'θ (°)', 0, 360, 1, 35, draw);
      if (m === 'SSS') { R.a = rng(sl, 'α', 1, 10, 0.5, 6, draw); R.b = rng(sl, 'β', 1, 10, 0.5, 5, draw); R.c = rng(sl, 'γ', 1, 10, 0.5, 4, draw); }
      if (m === 'SAS') { R.b = rng(sl, 'β', 1, 10, 0.5, 5, draw); R.c = rng(sl, 'γ', 1, 10, 0.5, 6, draw); R.A = rng(sl, 'Â (°)', 5, 175, 1, 50, draw); }
      if (m === 'ASA') { R.a = rng(sl, 'α', 1, 10, 0.5, 6, draw); R.B = rng(sl, 'B̂ (°)', 5, 170, 1, 50, draw); R.C = rng(sl, 'Γ̂ (°)', 5, 170, 1, 60, draw); }
      if (m === 'SSA') { R.a = rng(sl, 'α', 1, 10, 0.25, 4, draw); R.b = rng(sl, 'β', 1, 10, 0.25, 6, draw); R.A = rng(sl, 'Â (°)', 5, 175, 1, 35, draw); } }
    var D = Math.PI / 180;
    function tri(a, b, c, col, dash, lab) { /* Β αριστερά, Γ δεξιά */ var Bh = Math.acos(Math.max(-1, Math.min(1, (a * a + c * c - b * b) / (2 * a * c)))); return { B: [0, 0], C: [a, 0], A: [c * Math.cos(Bh), c * Math.sin(Bh)] }; }
    function drawTris(list) {
      var xs = [], ys = []; list.forEach(function (T) { [T.A, T.B, T.C].forEach(function (p) { xs.push(p[0]); ys.push(p[1]); }); });
      var mnx = Math.min.apply(null, xs), mxx = Math.max.apply(null, xs), mny = Math.min.apply(null, ys), mxy = Math.max.apply(null, ys), S = Math.min(480 / Math.max(1e-6, mxx - mnx), 300 / Math.max(1e-6, mxy - mny), 60);
      function sc(p) { return [VW / 2 + (p[0] - (mnx + mxx) / 2) * S, VH / 2 + 20 - (p[1] - (mny + mxy) / 2) * S]; }
      var ssa = selM.value === 'SSA';
      list.forEach(function (T, i) { K.mk('polygon', { points: K.P([T.A, T.B, T.C].map(sc)), fill: i ? 'rgba(46,134,171,.12)' : 'rgba(242,204,143,.45)', stroke: i ? '#2e86ab' : '#23262b', 'stroke-width': 2.4, 'stroke-dasharray': i ? '6 4' : '' }, svg);
        if (ssa) ptL(svg, sc(T.B), i ? 'Β′' : 'Β', i ? '#2e86ab' : '#23262b', -6, -10); else ptL(svg, sc(T.A), 'Α', '#23262b', -6, -10); });
      var T0 = list[0]; if (ssa) { ptL(svg, sc(T0.A), 'Α', '#23262b', -18, 16); ptL(svg, sc(T0.C), 'Γ', '#23262b', 8, 16); } else { ptL(svg, sc(T0.B), 'Β', '#23262b', -18, 16); ptL(svg, sc(T0.C), 'Γ', '#23262b', 8, 16); }
    }
    function show(a, b, c, A, B, C, law, n) { return '<span>α = ' + fr7(a) + ', β = ' + fr7(b) + ', γ = ' + fr7(c) + '</span><span>Â = ' + fr7(A) + '°, B̂ = ' + fr7(B) + '°, Γ̂ = ' + fr7(C) + '°</span><span style="color:#2f7a4a;border-color:#2f7a4a">' + law + '</span>' + (n != null ? '<span style="color:#d1495b;border-color:#d1495b">λύσεις: ' + n + '</span>' : ''); }
    function draw() {
      var m = selM.value; bg(svg, VW, VH);
      if (m === 'unit') {
        var X0 = 230, Y0 = 220, U = 150, th = +R.t.value * D, c = Math.cos(th), s = Math.sin(th);
        Grid7(svg, VW, VH, X0, Y0, U / 4, { step: 4 }); circ(svg, [X0, Y0], U, '#2e86ab', 2);
        var P = [X0 + U * c, Y0 - U * s]; seg(svg, [X0, Y0], P, '#23262b', 2.4); seg(svg, P, [P[0], Y0], '#d1495b', 3); seg(svg, [X0, Y0], [P[0], Y0], '#2f7a4a', 3);
        if (Math.abs(c) > 0.05) { var tn = s / c; K.mk('line', { x1: X0 + U, y1: 0, x2: X0 + U, y2: VH, stroke: '#c9c2b4', 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }, svg); var T = [X0 + U, Y0 - U * tn]; if (Math.abs(tn) < 3) { seg(svg, [X0, Y0], T, '#6a4c93', 1.4, '5 4'); seg(svg, [X0 + U, Y0], T, '#6a4c93', 3); } }
        arcAt(svg, [X0, Y0], 0, +R.t.value, 30, '#e07a00', 'rgba(224,122,0,.15)'); ptL(svg, P, 'Ρ', '#23262b', 8, -8, 5);
        live.innerHTML = '<span style="color:#2f7a4a;border-color:#2f7a4a">συν θ = ' + fr7(c) + '</span><span style="color:#d1495b;border-color:#d1495b">ημ θ = ' + fr7(s) + '</span><span style="color:#6a4c93;border-color:#6a4c93">εφ θ = ' + (Math.abs(c) < 1e-6 ? 'δεν ορίζεται' : fr7(s / c)) + '</span><span>ημ²θ + συν²θ = ' + fr7(s * s + c * c) + '</span>';
        K.say(inf, 'Στον κύκλο ακτίνας 1, το σημείο Ρ που αντιστοιχεί στη γωνία θ έχει συντεταγμένες (συν θ, ημ θ). Έτσι οι τριγωνομετρικοί αριθμοί ορίζονται για κάθε γωνία, όχι μόνο για οξείες. Η εφαπτομένη είναι το ύψος στη μωβ ευθεία x = 1. Πυθαγόρειο: ημ²θ + συν²θ = 1.');
        return;
      }
      var a, b, c, A, B, C, law, n = null, list = [];
      if (m === 'SSS') { a = +R.a.value; b = +R.b.value; c = +R.c.value;
        if (a >= b + c || b >= a + c || c >= a + b) { live.innerHTML = '<span style="color:#d1495b;border-color:#d1495b">Δεν υπάρχει τρίγωνο: παραβιάζεται η τριγωνική ανισότητα</span>'; K.say(inf, 'Κάθε πλευρά πρέπει να είναι μικρότερη από το άθροισμα των άλλων δύο (4.4).', 'warn'); return; }
        A = Math.acos((b * b + c * c - a * a) / (2 * b * c)) / D; B = Math.acos((a * a + c * c - b * b) / (2 * a * c)) / D; C = 180 - A - B; law = 'νόμος συνημιτόνων: συν Â = (β² + γ² − α²) / (2βγ)'; list = [tri(a, b, c)]; }
      if (m === 'SAS') { b = +R.b.value; c = +R.c.value; A = +R.A.value; a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(A * D)); B = Math.acos(Math.max(-1, Math.min(1, (a * a + c * c - b * b) / (2 * a * c)))) / D; C = 180 - A - B; law = 'νόμος συνημιτόνων: α² = β² + γ² − 2βγ συν Â'; list = [tri(a, b, c)]; }
      if (m === 'ASA') { a = +R.a.value; B = +R.B.value; C = +R.C.value; if (B + C >= 180) { live.innerHTML = '<span style="color:#d1495b;border-color:#d1495b">B̂ + Γ̂ ≥ 180°: δεν υπάρχει τρίγωνο</span>'; K.say(inf, 'Το άθροισμα των γωνιών τριγώνου είναι 180°.', 'warn'); return; } A = 180 - B - C; b = a * Math.sin(B * D) / Math.sin(A * D); c = a * Math.sin(C * D) / Math.sin(A * D); law = 'νόμος ημιτόνων: α/ημÂ = β/ημB̂ = γ/ημΓ̂'; list = [tri(a, b, c)]; }
      if (m === 'SSA') { a = +R.a.value; b = +R.b.value; A = +R.A.value; var sB = b * Math.sin(A * D) / a, sols = [];
        if (sB <= 1 + 1e-9) { var B1 = Math.asin(Math.min(1, sB)) / D; [B1, 180 - B1].forEach(function (Bx, k) { if (k === 1 && Math.abs(Bx - B1) < 1e-6) return; if (A + Bx < 180 - 1e-6) sols.push(Bx); }); }
        n = sols.length; law = 'νόμος ημιτόνων: ημB̂ = β·ημÂ / α = ' + fr7(sB);
        if (!n) { live.innerHTML = '<span>ημB̂ = ' + fr7(sB) + '</span><span style="color:#d1495b;border-color:#d1495b">λύσεις: 0</span>'; K.say(inf, sB > 1 ? 'Το ημB̂ βγαίνει μεγαλύτερο από 1: η πλευρά α είναι πολύ μικρή για να «φτάσει» τη βάση. Δεν υπάρχει τρίγωνο.' : 'Δεν υπάρχει τρίγωνο με αυτά τα στοιχεία.', 'warn'); return; }
        sols.forEach(function (Bx) { var Cx = 180 - A - Bx, cx = a * Math.sin(Cx * D) / Math.sin(A * D); list.push({ A: [0, 0], C: [b, 0], B: [cx * Math.cos(A * D), cx * Math.sin(A * D)] }); });
        B = sols[0]; C = 180 - A - B; c = a * Math.sin(C * D) / Math.sin(A * D); }
      drawTris(list); live.innerHTML = show(a, b, c, A, B, C, law, n);
      var msg = { SSS: 'Τρεις πλευρές: ο νόμος των συνημιτόνων δίνει κάθε γωνία. Μία λύση (κριτήριο ΠΠΠ).', SAS: 'Δύο πλευρές και η γωνία τους: ο νόμος των συνημιτόνων δίνει την τρίτη πλευρά. Μία λύση (κριτήριο ΠΓΠ).', ASA: 'Μία πλευρά και δύο γωνίες: η τρίτη γωνία από το άθροισμα 180°, οι πλευρές από τον νόμο των ημιτόνων. Μία λύση (κριτήριο ΓΠΓ).', SSA: n === 2 ? 'ΔΥΟ λύσεις! Δύο πλευρές και μια γωνία που ΔΕΝ είναι ανάμεσά τους δεν καθορίζουν το τρίγωνο: γι\' αυτό δεν υπάρχει κριτήριο ισότητας «ΠΠΓ». Η πλευρά α «πέφτει» σε δύο θέσεις πάνω στην ημιευθεία (Β, Β′).' : 'Εδώ μία λύση. Άλλαξε το α ώστε να βρεις δύο λύσεις ή καμία.' }[m];
      K.say(inf, msg, m === 'SSA' && n === 2 ? 'warn' : 'ok');
    }
    selM.addEventListener('change', function () { mkSl(); draw(); }); mkSl(); draw();
  }

  PROOFS5['s7-3'] = [{"n": "Νόμος των ημιτόνων", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνο ΑΒΓ με οξεία Â, περιγεγραμμένος κύκλος (Ο, R).", "goal": "α / ημÂ = 2R (και ομοίως για τις άλλες πλευρές)", "fig": {"P": {"Α": [151.5, 28.7], "Β": [89.9, 198.1], "Γ": [270.1, 198.1], "Δ": [270.1, 71.9], "Ο": [180, 135]}, "s": "Α-Β Β-Γ Γ-Α", "c": [["Ο", 110]], "hide": "Δ", "ang": [["Β", "Α", "Γ", "#d1495b"]]}, "st": [{"s": ["Φέρνουμε τη διάμετρο ΒΔ = 2R.", "Φέρνουμε το ύψος από το Α.", "Φέρνουμε τη διάμεσο από το Β."], "w": ["Βοηθητική κατασκευή: η διάμετρος από το Β.", "Μοναδική κάθετη.", "Μέσο."], "h": "Θέλουμε ένα ορθογώνιο τρίγωνο με υποτείνουσα 2R.", "add": "Β-Δ Δ-Γ", "pts": "Δ"}, {"s": ["ΒΔ̂Γ = Α̂", "ΒΔ̂Γ = 90°", "ΒΔ̂Γ = 2·Α̂"], "w": ["Εγγεγραμμένες γωνίες που βαίνουν στο ίδιο τόξο ΒΓ (5.3).", "Ημικύκλιο.", "Επίκεντρη."], "h": "Ποιες γωνίες «βλέπουν» το τόξο ΒΓ;", "ang": [["Β", "Δ", "Γ", "#d1495b"]]}, {"s": ["ΒΓ̂Δ = 90°", "ΒΓ̂Δ = Α̂", "ΒΓ̂Δ = 45°"], "w": ["Εγγεγραμμένη γωνία σε ημικύκλιο (η ΒΔ είναι διάμετρος).", "Ίδιο τόξο.", "Ισοσκελές."], "h": "Θυμήσου το θεώρημα του Θαλή για τον κύκλο.", "ra": [["Γ", "Β", "Δ"]]}, {"s": ["ημÂ = ημΒΔ̂Γ = ΒΓ / ΒΔ = α / (2R), άρα α / ημÂ = 2R.", "ημÂ = ΓΔ / ΒΔ.", "ημÂ = α · 2R."], "w": ["Ορισμός του ημιτόνου στο ορθογώνιο τρίγωνο ΒΓΔ (απέναντι κάθετη / υποτείνουσα).", "Συνημίτονο.", "Γινόμενο."], "h": "Ποια πλευρά είναι απέναντι από τη γωνία Δ;"}], "done": "Το ίδιο ισχύει για τις άλλες πλευρές: α/ημÂ = β/ημB̂ = γ/ημΓ̂ = 2R. (Για αμβλεία Â, το Δ πέφτει στο άλλο τόξο και χρησιμοποιούμε ημ(180° − Â) = ημÂ.)"}, {"n": "Νόμος των συνημιτόνων (με διανύσματα)", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνο ΑΒΓ· διανύσματα β = ΑΓ, γ = ΑΒ με |β| = β, |γ| = γ.", "goal": "α² = β² + γ² − 2βγ συνÂ", "fig": {"P": {"Α": [80, 200], "Β": [300, 200], "Γ": [170, 50]}, "s": "Α-Β Β-Γ Γ-Α", "ang": [["Β", "Α", "Γ", "#d1495b"]], "t": [[190, 218, "γ"], [112, 118, "β"], [250, 118, "α"]]}, "st": [{"s": ["ΒΓ = β − γ (ως διανύσματα).", "ΒΓ = β + γ.", "ΒΓ = γ − β."], "w": ["ΒΓ = ΑΓ − ΑΒ.", "Άθροισμα.", "Αντίθετη φορά."], "h": "Διάνυσμα από το Β στο Γ: ΑΓ − ΑΒ."}, {"s": ["α² = |β − γ|² = (β − γ)·(β − γ) = β² − 2β·γ + γ²", "α² = β² + γ²", "α² = β² − γ²"], "w": ["|χ|² = χ·χ και επιμεριστική ιδιότητα (7.2).", "Πυθαγόρειο.", "Διαφορά."], "h": "Ανάπτυξε το εσωτερικό γινόμενο."}, {"s": ["β·γ = βγ συνÂ, άρα α² = β² + γ² − 2βγ συνÂ.", "β·γ = βγ ημÂ", "β·γ = β + γ"], "w": ["Ορισμός του εσωτερικού γινομένου· η γωνία των β, γ είναι η Â.", "Ημίτονο.", "Άθροισμα."], "h": "Ποιος είναι ο «γεωμετρικός» τύπος του εσωτερικού γινομένου;"}], "done": "Για Â = 90° παίρνουμε το Πυθαγόρειο. Ο τύπος είναι η τριγωνομετρική μορφή της γενίκευσης του Πυθαγορείου (5.4): ΑΔ = γ συνÂ είναι η προβολή."}, {"n": "Εμβαδόν τριγώνου: Ε = ½ βγ ημÂ", "m": "Ευθεία απόδειξη", "giv": "Τρίγωνο ΑΒΓ με πλευρές β = ΑΓ, γ = ΑΒ και γωνία Â.", "goal": "Ε = ½ βγ ημÂ", "fig": {"P": {"Α": [60, 200], "Β": [300, 200], "Γ": [200, 60], "Δ": [200.0, 200.0]}, "s": "Α-Β Β-Γ Γ-Α", "hide": "Δ", "ang": [["Β", "Α", "Γ", "#d1495b"]]}, "st": [{"s": ["Φέρνουμε το ύψος ΓΔ προς την ΑΒ.", "Φέρνουμε τη διχοτόμο της Â.", "Φέρνουμε το ύψος από το Α."], "w": ["Ε = ½ · βάση · ύψος· βάση η ΑΒ = γ.", "Ι.9.", "Άλλη βάση."], "h": "Θέλουμε ύψος προς την πλευρά γ.", "add": "Γ-Δ", "pts": "Δ", "ra": [["Δ", "Β", "Γ"]]}, {"s": ["ΓΔ = β ημÂ", "ΓΔ = β συνÂ", "ΓΔ = γ ημÂ"], "w": ["Ορισμός του ημιτόνου στο ορθογώνιο τρίγωνο ΑΔΓ (απέναντι κάθετη = υποτείνουσα × ημίτονο).", "Προσκείμενη.", "Λάθος υποτείνουσα."], "h": "Στο ΑΔΓ, υποτείνουσα είναι η ΑΓ = β."}, {"s": ["Ε = ½ · γ · β ημÂ = ½ βγ ημÂ", "Ε = βγ ημÂ", "Ε = ½ βγ συνÂ"], "w": ["Αντικατάσταση στον τύπο του εμβαδού.", "Χωρίς ½.", "Συνημίτονο."], "h": "½ · βάση · ύψος."}], "done": "Ο τύπος ισχύει και για αμβλεία Â (ημ(180° − Â) = ημÂ). Συνδυασμένος με τον νόμο των ημιτόνων δίνει Ε = αβγ / (4R)."}];
  /*</S73>*/
  /*<S74>*/

  /* =====================================================================
     7.4 ΜΕΤΑΣΧΗΜΑΤΙΣΜΟΙ
     ===================================================================== */
  function reflP7(P, A, B) { var F = footOn(P, A, B); return vsub(vmul(F, 2), P); }
  function TransfApp7(root) {
    var VW = 620, VH = 420;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Μετασχηματισμός: ', b0));
    [['hom', 'Ομοιοθεσία'], ['inv', 'Αντιστροφή ως προς κύκλο'], ['rot', 'Δύο συμμετρίες με τεμνόμενους άξονες'], ['tr', 'Δύο συμμετρίες με παράλληλους άξονες']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var sl = K.el('div', 'k4-rngs', null, root), rL = rng(sl, 'λ', -2, 2, 0.1, 1.6, draw), rP = rng(sl, 'γωνία αξόνων φ (°)', 5, 90, 1, 35, draw), rD = rng(sl, 'απόσταση αξόνων d', 20, 150, 5, 70, draw);
    var svg = K.board(root, VW, VH, 'Μετασχηματισμοί του επιπέδου'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    var O = [200, 230], F = [[260, 150], [330, 190], [290, 250]], L2 = [[360, 80], [420, 360]], Pi = [[420, 200]];
    var pts = [O].concat(F).concat(L2).concat(Pi);
    function flag(svg, Q, col, fill, dash) { K.mk('polygon', { points: K.P(Q), fill: fill, stroke: col, 'stroke-width': 2.4, 'stroke-dasharray': dash || '' }, svg); }
    function draw() {
      var m = selM.value; bg(svg, VW, VH); Grid7(svg, VW, VH, 0, 0, 40, { axes: false });
      rL.parentNode.style.display = m === 'hom' ? '' : 'none'; rP.parentNode.style.display = m === 'rot' ? '' : 'none'; rD.parentNode.style.display = m === 'tr' ? '' : 'none';
      if (m === 'hom') {
        var l = +rL.value, Fi = F.map(function (p) { return vadd(O, vmul(vsub(p, O), l)); });
        F.forEach(function (p, i) { seg(svg, O, Fi[i], '#c9c2b4', 1.2, '4 4'); seg(svg, O, p, '#c9c2b4', 1.2, '4 4'); });
        flag(svg, F, '#23262b', 'rgba(242,204,143,.5)'); flag(svg, Fi, '#2e86ab', 'rgba(46,134,171,.15)', '6 4');
        ['Α', 'Β', 'Γ'].forEach(function (n, i) { handle(svg, F[i], n, null, 8, -8); ptL(svg, Fi[i], n + '′', '#2e86ab', 8, -8, 4); });
        handle(svg, O, 'Ο', '#d1495b', -18, -6);
        live.innerHTML = '<span>λ = ' + fr7(l) + '</span><span>Α′Β′ / ΑΒ = |λ| = ' + fr7(Math.abs(l)) + '</span><span>εμβαδόν × λ² = ' + fr7(l * l) + '</span>';
        K.say(inf, 'Ομοιοθεσία με κέντρο Ο και λόγο λ: κάθε σημείο Ρ πηγαίνει στο Ρ′ με ΟΡ′ = λ·ΟΡ (ως διανύσματα). Οι πλευρές γίνονται παράλληλες, τα μήκη επί |λ|. Για λ < 0 το σχήμα «αναποδογυρίζει» μέσα από το Ο. Για λ = −1 είναι συμμετρία ως προς κέντρο.');
      } else if (m === 'inv') {
        var r = 110; circ(svg, O, r, '#2e86ab', 2.4);
        function inv(P) { var d = vsub(P, O), q = vdot(d, d); return vadd(O, vmul(d, r * r / q)); }
        var A = L2[0], B = L2[1]; extLine(svg, A, B, '#e07a00');
        var cs = []; for (var k = -60; k <= 60; k++) { var t = Math.sinh(k / 12) * 2; var P = vadd(A, vmul(vsub(B, A), t)); cs.push(inv(P)); }
        K.mk('polyline', { points: K.P(cs), fill: 'none', stroke: '#d1495b', 'stroke-width': 2.6 }, svg);
        var P0 = Pi[0], Ps = inv(P0); seg(svg, O, vd(O, P0) > vd(O, Ps) ? P0 : Ps, '#c9c2b4', 1.2, '4 4');
        handle(svg, A, '', '#e07a00'); handle(svg, B, 'ε', '#e07a00', 10, 0); handle(svg, P0, 'Ρ', '#23262b'); ptL(svg, Ps, 'Ρ*', '#d1495b', 8, -8, 5); handle(svg, O, 'Ο', '#2e86ab', -18, -6);
        live.innerHTML = '<span>ΟΡ · ΟΡ* = ' + fr7(vd(O, P0) * vd(O, Ps) / 1600) + ' = ρ² = ' + fr7(r * r / 1600) + '</span><span style="color:#d1495b;border-color:#d1495b">η ευθεία ε γίνεται κύκλος από το Ο</span>';
        K.say(inf, 'Αντιστροφή ως προς κύκλο (Ο, ρ): το Ρ πηγαίνει στο Ρ* της ημιευθείας ΟΡ με ΟΡ · ΟΡ* = ρ². Τα εσωτερικά σημεία βγαίνουν έξω και αντίστροφα· ο κύκλος μένει σταθερός. Μια ευθεία που δεν περνά από το Ο γίνεται κύκλος που περνά από το Ο! Σύρε την ε και το Ρ. Η αντιστροφή διατηρεί τις γωνίες, όπως ο δίσκος του Poincaré (6.5).');
      } else {
        var Fm = F, l1a, l1b, l2a, l2b, label;
        if (m === 'rot') { var ph = +rP.value * Math.PI / 180; l1a = O; l1b = vadd(O, [1, 0]); l2a = O; l2b = vadd(O, [Math.cos(ph), -Math.sin(ph)]); }
        else { var dd = +rD.value; l1a = [O[0], 0]; l1b = [O[0], 1]; l2a = [O[0] + dd, 0]; l2b = [O[0] + dd, 1]; }
        extLine(svg, l1a, l1b, '#6a4c93'); extLine(svg, l2a, l2b, '#2f7a4a');
        var F1 = Fm.map(function (p) { return reflP7(p, l1a, l1b); }), F2 = F1.map(function (p) { return reflP7(p, l2a, l2b); });
        flag(svg, Fm, '#23262b', 'rgba(242,204,143,.5)'); flag(svg, F1, '#6a4c93', 'rgba(106,76,147,.1)', '5 4'); flag(svg, F2, '#2f7a4a', 'rgba(47,122,74,.18)');
        ['Α', 'Β', 'Γ'].forEach(function (n, i) { handle(svg, F[i], n, null, 8, -8); ptL(svg, F2[i], n + '″', '#2f7a4a', 8, -8, 4); });
        if (m === 'rot') { arcAt(svg, O, mdeg(O, F[0]), 2 * +rP.value, vd(O, F[0]), '#d1495b'); handle(svg, O, 'Ο', '#d1495b', -18, -6); var ang = norm360(mdeg(O, F[0]) - mdeg(O, F2[0])); live.innerHTML = '<span>γωνία αξόνων φ = ' + rP.value + '°</span><span style="color:#d1495b;border-color:#d1495b">στροφή κατά ' + fr7(ang > 180 ? 360 - ang : ang) + '° = 2φ</span>'; }
        else { var dv = vsub(F2[0], F[0]); arrow7(svg, F[0], F2[0], '#d1495b', 2); live.innerHTML = '<span>απόσταση αξόνων d = ' + fr7(+rD.value / 40) + '</span><span style="color:#d1495b;border-color:#d1495b">μεταφορά κατά ' + fr7(Math.hypot(dv[0], dv[1]) / 40) + ' = 2d</span>'; }
        K.say(inf, m === 'rot' ? 'Πρώτα συμμετρία ως προς τον μωβ άξονα (μωβ σχήμα), μετά ως προς τον πράσινο. Το αποτέλεσμα είναι ΣΤΡΟΦΗ γύρω από το σημείο τομής, κατά γωνία διπλάσια από τη γωνία των αξόνων. Κάθε ισομετρία είναι σύνθεση το πολύ τριών συμμετριών!' : 'Δύο συμμετρίες με παράλληλους άξονες δίνουν ΜΕΤΑΦΟΡΑ, κάθετη στους άξονες, κατά διπλάσια απόσταση από την απόσταση των αξόνων.', 'ok');
      }
    }
    dragPts(svg, pts, draw, { active: function (i) { var m = selM.value; return m === 'hom' ? i <= 3 : m === 'inv' ? (i === 4 || i === 5 || i === 6) : (i >= 1 && i <= 3) || (m === 'rot' && i === 0); } });
    selM.addEventListener('change', draw); draw();
  }

  PROOFS5['s7-4'] = [{"n": "Η ομοιοθεσία στέλνει κάθε ευθεία σε παράλληλη ευθεία", "m": "Ευθεία απόδειξη", "giv": "Ομοιοθεσία με κέντρο Ο και λόγο λ ≠ 0: κάθε σημείο Χ πηγαίνει στο Χ′ με ΟΧ′ = λ·ΟΧ (διανύσματα). Τμήμα ΑΒ.", "goal": "Α′Β′ // ΑΒ και Α′Β′ = |λ|·ΑΒ.", "fig": {"P": {"Ο": [60, 200], "Α": [140, 160], "Β": [150, 210], "Α′": [236.0, 112.0], "Β′": [258.0, 222.0]}, "s": "Α-Β Α′-Β′", "d": "Ο-Α′ Ο-Β′"}, "st": [{"s": ["Α′Β′ = ΟΒ′ − ΟΑ′ (ως διανύσματα).", "Α′Β′ = ΟΑ′ + ΟΒ′.", "Α′Β′ = ΟΒ − ΟΑ."], "w": ["Διάνυσμα από Χ σε Υ: ΟΥ − ΟΧ.", "Άθροισμα.", "Χωρίς τόνους."], "h": "Γράψε το διάνυσμα Α′Β′ με αρχή το Ο."}, {"s": ["= λ·ΟΒ − λ·ΟΑ = λ·(ΟΒ − ΟΑ) = λ·ΑΒ", "= λ²·ΑΒ", "= ΑΒ + λ"], "w": ["Ορισμός της ομοιοθεσίας και επιμεριστική ιδιότητα.", "Δύο φορές.", "Πρόσθεση."], "h": "Αντικατέστησε ΟΑ′ = λ·ΟΑ και ΟΒ′ = λ·ΟΒ."}, {"s": ["Άρα τα διανύσματα Α′Β′ και ΑΒ είναι συγγραμμικά (Α′Β′ // ΑΒ) και Α′Β′ = |λ|·ΑΒ.", "Άρα Α′Β′ ⊥ ΑΒ.", "Άρα Α′Β′ = ΑΒ."], "w": ["Διάνυσμα πολλαπλάσιο ενός άλλου είναι παράλληλο προς αυτό, με μέτρο |λ| φορές.", "Στροφή.", "Ισομετρία."], "h": "Τι σημαίνει γεωμετρικά ότι χ = λ·ψ;"}], "done": "Άρα η ομοιοθεσία διατηρεί γωνίες (οι πλευρές μένουν παράλληλες) και πολλαπλασιάζει τα μήκη επί |λ|: είναι ομοιότητα (6.7). Από αυτό προκύπτει άμεσα το θεώρημα του Θαλή."}, {"n": "Δύο συμμετρίες με τεμνόμενους άξονες δίνουν στροφή", "m": "Ευθεία απόδειξη", "giv": "Άξονες ε₁, ε₂ που τέμνονται στο Ο με γωνία φ. Σημείο Ρ· Ρ₁ το συμμετρικό του ως προς ε₁, Ρ₂ το συμμετρικό του Ρ₁ ως προς ε₂.", "goal": "ΟΡ₂ = ΟΡ και ΡΟ̂Ρ₂ = 2φ.", "fig": {"P": {"Ο": [70, 190], "Ρ": [243.9, 236.6], "Ρ₁": [243.9, 143.4], "Ρ₂": [173.3, 42.6], "_a": [330, 190], "_b": [283.0, 40.9]}, "s": "Ο-_a Ο-_b", "t": [[320, 192, "ε₁"], [270, 62, "ε₂"]], "hide": "Ρ₁ Ρ₂"}, "st": [{"s": ["ΟΡ₁ = ΟΡ και ΟΡ₂ = ΟΡ₁.", "ΟΡ₁ = 2·ΟΡ.", "ΟΡ₂ = ΟΡ₁ + ΟΡ."], "w": ["Το Ο ανήκει στους άξονες, και η συμμετρία ως προς άξονα διατηρεί τις αποστάσεις (το Ο είναι στη μεσοκάθετο του ΡΡ₁).", "Διπλασιασμός.", "Άθροισμα."], "h": "Κάθε σημείο του άξονα ισαπέχει από ένα σημείο και το συμμετρικό του.", "add": "Ο-Ρ Ο-Ρ₁ Ο-Ρ₂ Ρ-Ρ₁ Ρ₁-Ρ₂", "pts": "Ρ₁ Ρ₂"}, {"s": ["Ο άξονας ε₁ διχοτομεί τη γωνία ΡΟΡ₁, και ο ε₂ διχοτομεί τη γωνία Ρ₁ΟΡ₂.", "Οι άξονες είναι κάθετοι στις ΟΡ, ΟΡ₁.", "Ο ε₁ είναι παράλληλος στην ΟΡ₂."], "w": ["Η συμμετρία διατηρεί τις γωνίες: η γωνία της ΟΡ με τον άξονα ισούται με τη γωνία του άξονα με την ΟΡ₁.", "Μεσοκάθετοι.", "Από το σχήμα."], "h": "Στο ισοσκελές ΟΡΡ₁, ποιος είναι ο άξονας;"}, {"s": ["ΡΟ̂Ρ₂ = 2·(γωνία ε₁ με Ρ₁) + 2·(γωνία Ρ₁ με ε₂) = 2φ.", "ΡΟ̂Ρ₂ = φ", "ΡΟ̂Ρ₂ = φ/2"], "w": ["Πρόσθεση γωνιών· η γωνία ανάμεσα στους άξονες «περνά» από την ΟΡ₁ (για τη θέση του σχήματος).", "Ίση.", "Μισή."], "h": "Κάθε διχοτόμος «διπλασιάζει» μια γωνία."}, {"s": ["Άρα το Ρ₂ προκύπτει από το Ρ με στροφή κέντρου Ο κατά 2φ.", "Άρα το Ρ₂ είναι μεταφορά του Ρ.", "Άρα Ρ₂ = Ρ."], "w": ["Ορισμός της στροφής (ίση απόσταση από το κέντρο, σταθερή γωνία).", "Παράλληλοι άξονες.", "Ταυτότητα."], "h": "Ίδια απόσταση από το Ο, γωνία 2φ: τι μετασχηματισμός είναι;"}], "done": "Η φορά της στροφής είναι από τον ε₁ προς τον ε₂. Αν αλλάξουμε τη σειρά των συμμετριών, παίρνουμε στροφή κατά −2φ: η σύνθεση μετασχηματισμών γενικά δεν είναι αντιμεταθετική!"}, {"n": "Δύο συμμετρίες με παράλληλους άξονες δίνουν μεταφορά", "m": "Ευθεία απόδειξη", "giv": "Παράλληλοι άξονες ε₁, ε₂ σε απόσταση d. Ρ₁ το συμμετρικό του Ρ ως προς ε₁, Ρ₂ του Ρ₁ ως προς ε₂.", "goal": "ΡΡ₂ ⊥ ε₁ και ΡΡ₂ = 2d.", "fig": {"P": {"Ρ": [70, 130], "Ρ₁": [170, 130], "Ρ₂": [230, 130], "_a": [120, 40], "_b": [120, 230], "_c": [200, 40], "_d": [200, 230], "Μ": [120, 130], "Ν": [200, 130]}, "s": "_a-_b _c-_d", "t": [[110, 50, "ε₁"], [212, 50, "ε₂"]], "hide": "Ρ₁ Ρ₂ Μ Ν"}, "st": [{"s": ["Τα Ρ, Ρ₁, Ρ₂ βρίσκονται σε μία ευθεία κάθετη στους άξονες.", "Τα Ρ, Ρ₁, Ρ₂ σχηματίζουν ισόπλευρο.", "Η ΡΡ₂ είναι παράλληλη στους άξονες."], "w": ["Η ΡΡ₁ είναι κάθετη στον ε₁ και η Ρ₁Ρ₂ κάθετη στον ε₂ // ε₁· από το Ρ₁ άγεται μία μόνο κάθετη (5.2).", "Από το σχήμα.", "Αίτημα παραλληλίας."], "h": "Και οι δύο συμμετρίες «κινούν» το σημείο κάθετα στους άξονες.", "add": "Ρ-Ρ₂", "pts": "Ρ₁ Ρ₂ Μ Ν"}, {"s": ["Αν Μ, Ν τα ίχνη στους άξονες: ΡΜ = ΜΡ₁ και Ρ₁Ν = ΝΡ₂.", "ΡΜ = ΝΡ₂.", "ΡΜ = 2·ΜΡ₁."], "w": ["Ορισμός της συμμετρίας ως προς άξονα (ο άξονας είναι μεσοκάθετος).", "Ίσες αποστάσεις.", "Διπλάσιο."], "h": "Τι είναι ο άξονας για το τμήμα ΡΡ₁;"}, {"s": ["ΡΡ₂ = 2ΜΡ₁ + 2Ρ₁Ν = 2(ΜΡ₁ + Ρ₁Ν) = 2ΜΝ = 2d.", "ΡΡ₂ = d.", "ΡΡ₂ = d/2."], "w": ["Πρόσθεση τμημάτων (για το Ρ₁ ανάμεσα στους άξονες, όπως στο σχήμα· οι άλλες θέσεις δίνουν το ίδιο με προσημασμένα τμήματα).", "Απόσταση αξόνων.", "Μισή."], "h": "Μάζεψε τα ίσα τμήματα."}], "done": "Το διάνυσμα της μεταφοράς ΔΕΝ εξαρτάται από το Ρ: όλα τα σημεία μετακινούνται κατά το ίδιο διάνυσμα, κάθετο στους άξονες, με μέτρο 2d."}];
  /*</S74>*/
  /*<S75>*/

  /* =====================================================================
     7.5 ΣΤΕΡΕΟΜΕΤΡΙΑ
     ===================================================================== */
  function v3s(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; } function v3d(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function v3x(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; } function v3n(a) { return Math.hypot(a[0], a[1], a[2]); }
  function polyFromTri7(V, edge) { var F = [], n = V.length, i, j, k; for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) for (k = j + 1; k < n; k++) { if (Math.abs(v3n(v3s(V[i], V[j])) - edge) < 1e-6 && Math.abs(v3n(v3s(V[j], V[k])) - edge) < 1e-6 && Math.abs(v3n(v3s(V[i], V[k])) - edge) < 1e-6) F.push([i, j, k]); } return F; }
  function orient7(V, F) { return F.map(function (f) { var c = [0, 0, 0]; f.forEach(function (i) { c = [c[0] + V[i][0], c[1] + V[i][1], c[2] + V[i][2]]; }); c = c.map(function (x) { return x / f.length; });
      var nrm = v3x(v3s(V[f[1]], V[f[0]]), v3s(V[f[2]], V[f[0]])); if (v3d(nrm, c) < 0) f = f.slice().reverse(); return f; }); }
  function sortAround7(V, idx, n) { var c = [0, 0, 0]; idx.forEach(function (i) { c = [c[0] + V[i][0], c[1] + V[i][1], c[2] + V[i][2]]; }); c = c.map(function (x) { return x / idx.length; });
    var u = v3s(V[idx[0]], c), w = v3x(n, u); return idx.slice().sort(function (a, b) { var pa = v3s(V[a], c), pb = v3s(V[b], c); return Math.atan2(v3d(pa, w), v3d(pa, u)) - Math.atan2(v3d(pb, w), v3d(pb, u)); }); }
  function POLY7() {
    var p = (1 + Math.sqrt(5)) / 2, P = {}, V, F, i;
    P.tet = { n: 'Τετράεδρο', V: [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]] }; P.tet.F = polyFromTri7(P.tet.V, 2 * Math.SQRT2);
    V = []; [-1, 1].forEach(function (x) { [-1, 1].forEach(function (y) { [-1, 1].forEach(function (z) { V.push([x, y, z]); }); }); });
    P.cube = { n: 'Κύβος', V: V, F: [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]] };
    P.oct = { n: 'Οκτάεδρο', V: [[1.4, 0, 0], [-1.4, 0, 0], [0, 1.4, 0], [0, -1.4, 0], [0, 0, 1.4], [0, 0, -1.4]] }; P.oct.F = polyFromTri7(P.oct.V, 1.4 * Math.SQRT2);
    var IV = []; [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) { IV.push([0, a, b * p]); IV.push([a, b * p, 0]); IV.push([b * p, 0, a]); }); });
    P.ico = { n: 'Εικοσάεδρο', V: IV.map(function (v) { return v.map(function (x) { return x * 0.85; }); }) }; P.ico.F = polyFromTri7(P.ico.V, 2 * 0.85);
    var DV = []; [-1, 1].forEach(function (x) { [-1, 1].forEach(function (y) { [-1, 1].forEach(function (z) { DV.push([x, y, z]); }); }); });
    [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) { DV.push([0, a / p, b * p]); DV.push([a / p, b * p, 0]); DV.push([b * p, 0, a / p]); }); });
    var NV = []; [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) { NV.push([0, a * p, b]); NV.push([b, 0, a * p]); NV.push([a * p, b, 0]); }); });
    var DF = NV.map(function (nv) { var s = DV.map(function (v, k) { return [v3d(v, nv), k]; }).sort(function (x, y) { return y[0] - x[0]; }).slice(0, 5).map(function (x) { return x[1]; }); return sortAround7(DV, s, nv); });
    P.dod = { n: 'Δωδεκάεδρο', V: DV.map(function (v) { return v.map(function (x) { return x * 0.85; }); }), F: DF };
    var s3 = Math.sqrt(3) / 2; P.prism = { n: 'Τριγωνικό πρίσμα', V: [[-1, -s3 * 0.9, -1.2], [1, -s3 * 0.9, -1.2], [0, s3 * 1.1, -1.2], [-1, -s3 * 0.9, 1.2], [1, -s3 * 0.9, 1.2], [0, s3 * 1.1, 1.2]], F: [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]] };
    P.pyr = { n: 'Τετραγωνική πυραμίδα', V: [[-1.2, -1.2, -1], [1.2, -1.2, -1], [1.2, 1.2, -1], [-1.2, 1.2, -1], [0, 0, 1.4]], F: [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]] };
    var FV = [], o = 1.6, q = 0.7, h = 0.5; [[-o, -o], [o, -o], [o, o], [-o, o]].forEach(function (c) { FV.push([c[0], c[1], h]); }); [[-q, -q], [q, -q], [q, q], [-q, q]].forEach(function (c) { FV.push([c[0], c[1], h]); });
    [[-o, -o], [o, -o], [o, o], [-o, o]].forEach(function (c) { FV.push([c[0], c[1], -h]); }); [[-q, -q], [q, -q], [q, q], [-q, q]].forEach(function (c) { FV.push([c[0], c[1], -h]); });
    var FF = []; for (i = 0; i < 4; i++) { var j2 = (i + 1) % 4; FF.push([i, j2, 4 + j2, 4 + i]); FF.push([8 + i, 8 + j2, 12 + j2, 12 + i]); FF.push([i, j2, 8 + j2, 8 + i]); FF.push([4 + i, 4 + j2, 12 + j2, 12 + i]); }
    P.frame = { n: 'Πολύεδρο «κορνίζα» (με τρύπα)', V: FV, F: FF };
    Object.keys(P).forEach(function (k) { if (k !== 'frame') P[k].F = orient7(P[k].V, P[k].F); });
    return P;
  }
  function edges7(F) { var E = {}; F.forEach(function (f) { f.forEach(function (a, i) { var b = f[(i + 1) % f.length], key = Math.min(a, b) + '-' + Math.max(a, b); E[key] = [a, b]; }); }); return Object.keys(E).map(function (k) { return E[k]; }); }
  function SolidApp7(root) {
    var VW = 620, VH = 400, S = 95, X0 = 310, Y0 = 200, P = POLY7(), yaw = 0.6, pitch = 0.45;
    var b0 = K.bar(root), selM = K.el('select', null, null, K.el('label', null, 'Θέμα: ', b0));
    [['poly', 'Πολύεδρα και τύπος του Euler'], ['lines', 'Ευθείες στον κύβο']].forEach(function (o) { K.el('option', null, o[1], selM).value = o[0]; });
    var selP = K.el('select', null, null, K.el('label', null, ' Πολύεδρο: ', b0)); Object.keys(P).forEach(function (k) { K.el('option', null, P[k].n, selP).value = k; });
    var b1 = K.bar(root), CN = ['Α', 'Β', 'Γ', 'Δ', 'Ε', 'Ζ', 'Η', 'Θ'], CUBEV = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
    var SEGS = []; for (var i = 0; i < 8; i++) for (var j = i + 1; j < 8; j++) SEGS.push([i, j]);
    var s1 = K.el('select', null, null, K.el('label', null, 'Ευθεία 1: ', b1)), s2 = K.el('select', null, null, K.el('label', null, ' Ευθεία 2: ', b1));
    SEGS.forEach(function (sg, k) { K.el('option', null, CN[sg[0]] + CN[sg[1]], s1).value = k; K.el('option', null, CN[sg[0]] + CN[sg[1]], s2).value = k; });
    s1.value = SEGS.findIndex(function (x) { return x[0] === 0 && x[1] === 1; }); s2.value = SEGS.findIndex(function (x) { return x[0] === 6 && x[1] === 7; });
    var svg = K.board(root, VW, VH, 'Στερεά στον χώρο (σύρε για περιστροφή)'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    function rot(v) { var cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch); var x = cy * v[0] - sy * v[1], y = sy * v[0] + cy * v[1], z = v[2]; var y2 = cp * y - sp * z, z2 = sp * y + cp * z; return [x, y2, z2]; }
    function pr(v) { var r = rot(v); return [X0 + S * r[0], Y0 - S * r[2], r[1]]; }
    function drawSolid(V, F, hl) {
      var Q = V.map(pr), fs = F.map(function (f) { var d = 0; f.forEach(function (i) { d += Q[i][2]; }); return { f: f, d: d / f.length }; }).sort(function (a, b) { return b.d - a.d; });
      fs.forEach(function (o) { var R = o.f.map(function (i) { return rot(V[i]); }), nrm = v3x(v3s(R[1], R[0]), v3s(R[2], R[0])), nn = v3n(nrm) || 1, lum = Math.abs(nrm[1] / nn) * 0.5 + Math.abs(nrm[2] / nn) * 0.3;
        K.mk('polygon', { points: K.P(o.f.map(function (i) { return [Q[i][0], Q[i][1]]; })), fill: 'rgba(' + Math.round(242 - 60 * lum) + ',' + Math.round(204 - 50 * lum) + ',' + Math.round(143 - 30 * lum) + ',0.55)', stroke: '#23262b', 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, svg); });
      return Q;
    }
    function draw() {
      var m = selM.value; bg(svg, VW, VH); selP.parentNode.style.display = m === 'poly' ? '' : 'none'; b1.style.display = m === 'lines' ? '' : 'none';
      if (m === 'poly') {
        var D = P[selP.value], E = edges7(D.F), Q = drawSolid(D.V, D.F);
        Q.forEach(function (q) { K.mk('circle', { cx: q[0], cy: q[1], r: 3.2, fill: '#23262b' }, svg); });
        var chi = D.V.length - E.length + D.F.length;
        live.innerHTML = '<span>Κ (κορυφές) = ' + D.V.length + '</span><span>Α (ακμές) = ' + E.length + '</span><span>Ε (έδρες) = ' + D.F.length + '</span><span style="color:' + (chi === 2 ? '#2f7a4a' : '#d1495b') + ';border-color:' + (chi === 2 ? '#2f7a4a' : '#d1495b') + '">Κ − Α + Ε = ' + chi + '</span>';
        K.say(inf, chi === 2 ? 'Τύπος του Euler: για κάθε κυρτό πολύεδρο, Κ − Α + Ε = 2. Σύρε για να περιστρέψεις και μέτρησε μόνος σου. Τα πέντε πρώτα είναι τα κανονικά (πλατωνικά) στερεά.' : 'Η «κορνίζα» έχει μια τρύπα: εδώ Κ − Α + Ε = 0! Ο αριθμός Κ − Α + Ε δεν εξαρτάται από το σχήμα των εδρών, αλλά από το πόσες «τρύπες» έχει το στερεό. Αυτή είναι μια ιδέα της Τοπολογίας (7.6).', chi === 2 ? 'ok' : 'warn');
      } else {
        var Qc = drawSolid(CUBEV, P.cube.F); Qc.forEach(function (q, k) { K.mk('circle', { cx: q[0], cy: q[1], r: 3.2, fill: '#23262b' }, svg); K.txt(svg, q[0] + 8, q[1] - 6, CN[k], { 'font-size': 14, 'font-weight': 700 }); });
        var g1 = SEGS[+s1.value], g2 = SEGS[+s2.value];
        [[g1, '#d1495b'], [g2, '#2e86ab']].forEach(function (x) { var a = Qc[x[0][0]], b = Qc[x[0][1]], d = [b[0] - a[0], b[1] - a[1]]; seg(svg, [a[0] - d[0] * 0.25, a[1] - d[1] * 0.25], [b[0] + d[0] * 0.25, b[1] + d[1] * 0.25], x[1], 3.6); });
        var A1 = CUBEV[g1[0]], u = v3s(CUBEV[g1[1]], A1), A2 = CUBEV[g2[0]], w = v3s(CUBEV[g2[1]], A2), cr = v3x(u, w), rel, ang = Math.acos(Math.min(1, Math.abs(v3d(u, w)) / v3n(u) / v3n(w))) * 180 / Math.PI;
        if (v3n(cr) < 1e-9) rel = v3n(v3x(v3s(A2, A1), u)) < 1e-9 ? 'ταυτίζονται' : 'ΠΑΡΑΛΛΗΛΕΣ'; else rel = Math.abs(v3d(v3s(A2, A1), cr)) < 1e-9 ? 'ΤΕΜΝΟΝΤΑΙ' : 'ΑΣΥΜΒΑΤΕΣ';
        live.innerHTML = '<span style="color:#d1495b;border-color:#d1495b">' + s1.options[s1.selectedIndex].text + '</span><span style="color:#2e86ab;border-color:#2e86ab">' + s2.options[s2.selectedIndex].text + '</span><span>' + rel + '</span><span>γωνία = ' + fr7(ang) + '°</span>';
        K.say(inf, 'Δύο ευθείες στον χώρο είναι είτε στο ίδιο επίπεδο (τέμνονται ή είναι παράλληλες) είτε ΑΣΥΜΒΑΤΕΣ: δεν τέμνονται και δεν είναι παράλληλες. Η γωνία ασύμβατων ευθειών είναι η γωνία των παράλληλων προς αυτές που περνούν από ένα σημείο. Δοκίμασε: ΑΒ και ΗΘ, ΑΒ και ΓΗ, ΑΗ και ΒΘ. Σύρε για να περιστρέψεις τον κύβο.', 'ok');
      }
    }
    var drag = null; svg.addEventListener('pointerdown', function (e) { if (!K.onTap(e)) return; drag = K.svgPt(svg, e); try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } });
    svg.addEventListener('pointermove', function (e) { if (!drag) return; var q = K.svgPt(svg, e); yaw += (q[0] - drag[0]) * 0.01; pitch = Math.max(-1.4, Math.min(1.4, pitch + (q[1] - drag[1]) * 0.01)); drag = q; draw(); });
    svg.addEventListener('pointerup', function () { drag = null; }); svg.style.touchAction = 'none';
    [selM, selP, s1, s2].forEach(function (s) { s.addEventListener('change', draw); }); draw();
  }


  /* ---------- 7.5 (β) Στερεομετρία: χώρος, μετρήσεις, αναλυτική στον χώρο ---------- */
  function View3D(svg, X0, Y0, S, yaw, pitch) {
    var V = { yaw: yaw == null ? -0.65 : yaw, pitch: pitch == null ? 0.42 : pitch, S: S, X0: X0, Y0: Y0 };
    V.rot = function (p) { var cy = Math.cos(V.yaw), sy = Math.sin(V.yaw), x = cy * p[0] - sy * p[1], y = sy * p[0] + cy * p[1], z = p[2], cp = Math.cos(V.pitch), sp = Math.sin(V.pitch); return [x, cp * y - sp * z, sp * y + cp * z]; };
    V.P = function (p) { var r = V.rot(p); return [V.X0 + V.S * r[0], V.Y0 - V.S * r[2], r[1]]; };
    V.line = function (a, b, col, w, dash) { var A = V.P(a), B = V.P(b); return seg(svg, A, B, col, w, dash); };
    V.poly = function (pts, fill, stroke, w, op) { return K.mk('polygon', { points: K.P(pts.map(function (p) { var q = V.P(p); return [q[0], q[1]]; })), fill: fill || 'none', stroke: stroke || 'none', 'stroke-width': w || 1, 'fill-opacity': op == null ? 1 : op, 'stroke-linejoin': 'round' }, svg); };
    V.dot = function (p, col, r) { var q = V.P(p); K.mk('circle', { cx: q[0], cy: q[1], r: r || 4, fill: col || '#23262b' }, svg); return q; };
    V.label = function (p, t, col, dx, dy) { var q = V.P(p); K.txt(svg, q[0] + (dx == null ? 7 : dx), q[1] + (dy == null ? -7 : dy), t, { 'font-size': 14, 'font-weight': 700, fill: col || '#23262b' }); };
    V.arrow = function (a, b, col, w, lab) { var A = V.P(a), B = V.P(b), d = vsub([B[0], B[1]], [A[0], A[1]]), L = Math.hypot(d[0], d[1]) || 1, u = [d[0] / L, d[1] / L], n = [-u[1], u[0]], hl = Math.min(13, L * 0.4);
      seg(svg, A, vadd([B[0], B[1]], vmul(u, -hl * 0.6)), col, w);
      K.mk('polygon', { points: K.P([[B[0], B[1]], vadd(vadd([B[0], B[1]], vmul(u, -hl)), vmul(n, hl * 0.45)), vadd(vadd([B[0], B[1]], vmul(u, -hl)), vmul(n, -hl * 0.45))]), fill: col }, svg);
      if (lab) K.txt(svg, B[0] + 6, B[1] - 6, lab, { 'font-size': 14, 'font-weight': 700, fill: col }); };
    V.arc = function (C, u, w, a0, a1, r, col) { var pts = []; for (var i = 0; i <= 24; i++) { var t = a0 + (a1 - a0) * i / 24, p = [C[0] + r * (Math.cos(t) * u[0] + Math.sin(t) * w[0]), C[1] + r * (Math.cos(t) * u[1] + Math.sin(t) * w[1]), C[2] + r * (Math.cos(t) * u[2] + Math.sin(t) * w[2])]; var q = V.P(p); pts.push([q[0], q[1]]); } K.mk('polyline', { points: K.P(pts), fill: 'none', stroke: col || '#d1495b', 'stroke-width': 2 }, svg); };
    V.rightMark = function (O, u, w, s, col) { s = s || 0.28; var a = [O[0] + s * u[0], O[1] + s * u[1], O[2] + s * u[2]], b = [a[0] + s * w[0], a[1] + s * w[1], a[2] + s * w[2]], c = [O[0] + s * w[0], O[1] + s * w[1], O[2] + s * w[2]]; var pts = [a, b, c].map(function (p) { var q = V.P(p); return [q[0], q[1]]; }); K.mk('polyline', { points: K.P(pts), fill: 'none', stroke: col || '#23262b', 'stroke-width': 1.5 }, svg); };
    V.faces = function (F, col, op) { // F: λίστα από πολύγωνα (σημεία 3Δ)· ζωγράφος
      F.map(function (f) { var d = 0; f.forEach(function (p) { d += V.rot(p)[1]; }); return { f: f, d: d / f.length }; }).sort(function (a, b) { return b.d - a.d; }).forEach(function (o) {
        var R = o.f.map(V.rot), n = v3x(v3s(R[1], R[0]), v3s(R[2], R[0])), nn = v3n(n) || 1, l = Math.abs(n[1] / nn) * 0.45 + Math.abs(n[2] / nn) * 0.3, c = col || [242, 204, 143];
        V.poly(o.f, 'rgb(' + Math.round(c[0] - 60 * l) + ',' + Math.round(c[1] - 50 * l) + ',' + Math.round(c[2] - 30 * l) + ')', '#23262b', o.f.length > 8 ? 0.4 : 1.3, op == null ? 0.6 : op); });
    };
    V.drag = function (redraw) {
      var st = null;
      svg.addEventListener('pointerdown', function (e) { if (e.target.getAttribute && e.target.getAttribute('data-h')) return; st = K.svgPt(svg, e); try { svg.setPointerCapture(e.pointerId); } catch (x) { /* */ } });
      svg.addEventListener('pointermove', function (e) { if (!st) return; var q = K.svgPt(svg, e); V.yaw += (q[0] - st[0]) * 0.01; V.pitch = Math.max(-1.2, Math.min(1.45, V.pitch + (q[1] - st[1]) * 0.01)); st = q; redraw(); });
      svg.addEventListener('pointerup', function () { st = null; }); svg.style.touchAction = 'none';
    };
    return V;
  }
  function modeBar7(root, opts) { var b = K.bar(root), s = K.el('select', null, null, K.el('label', null, 'Θέμα: ', b)); opts.forEach(function (o) { K.el('option', null, o[1], s).value = o[0]; }); return s; }
  function grp7(root) { var g = K.bar(root); return g; }
  function ringPts(n, r, z, a0) { var p = []; for (var i = 0; i < n; i++) { var a = (a0 || 0) + 2 * Math.PI * i / n; p.push([r * Math.cos(a), r * Math.sin(a), z]); } return p; }
  function prismF(n, r, h, a0) { var B = ringPts(n, r, 0, a0), T = ringPts(n, r, h, a0), F = [B.slice().reverse(), T]; for (var i = 0; i < n; i++) { var j = (i + 1) % n; F.push([B[i], B[j], T[j], T[i]]); } return F; }
  function pyrF(n, r, h, a0) { var B = ringPts(n, r, 0, a0), A = [0, 0, h], F = [B.slice().reverse()]; for (var i = 0; i < n; i++) F.push([B[i], B[(i + 1) % n], A]); return F; }
  function sphF(R, m, k) { var F = []; for (var i = 0; i < m; i++) for (var j = 0; j < k; j++) { var t0 = Math.PI * i / m - Math.PI / 2, t1 = Math.PI * (i + 1) / m - Math.PI / 2, p0 = 2 * Math.PI * j / k, p1 = 2 * Math.PI * (j + 1) / k; function q(t, p) { return [R * Math.cos(t) * Math.cos(p), R * Math.cos(t) * Math.sin(p), R + R * Math.sin(t)]; } F.push([q(t0, p0), q(t0, p1), q(t1, p1), q(t1, p0)]); } return F; }

  /* (α) Σημεία, ευθείες, επίπεδα, στερεές γωνίες */
  function SpaceApp7(root) {
    var VW = 620, VH = 400, sel = modeBar7(root, [['perp', 'Ευθεία κάθετη σε επίπεδο · θεώρημα τριών καθέτων'], ['dih', 'Δίεδρη γωνία'], ['tri', 'Στερεά (πολύεδρη) γωνία']]);
    var g1 = grp7(root), sh = rng(g1, 'ύψος ΡΟ', 0.5, 3, 0.1, 2, function () { draw(); }), st = rng(g1, 'θέση του Α στην ε', -2.5, 2.5, 0.1, 1.5, function () { draw(); });
    var g2 = grp7(root), sth = rng(g2, 'γωνία θ', 10, 180, 1, 70, function () { draw(); });
    var g3 = grp7(root), sn = rng(g3, 'έδρες ν', 3, 6, 1, 3, function () { draw(); }), sa = rng(g3, 'ύψος κορυφής', 0.15, 4, 0.05, 1.6, function () { draw(); });
    var svg = K.board(root, VW, VH, 'Ο χώρος (σύρε για περιστροφή)'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root), V = View3D(svg, 300, 250, 52);
    function plane(z0, s, col) { V.poly([[-s, -s, z0], [s, -s, z0], [s, s, z0], [-s, s, z0]], col || 'rgba(46,134,171,.12)', '#2e86ab', 1.2); }
    function draw() {
      var m = sel.value; bg(svg, VW, VH); g1.style.display = m === 'perp' ? '' : 'none'; g2.style.display = m === 'dih' ? '' : 'none'; g3.style.display = m === 'tri' ? '' : 'none';
      if (m === 'perp') {
        var h = +sh.value, t = +st.value, O = [0, 0, 0], P = [0, 0, h], A = [2, t, 0];
        plane(0, 3); V.label([2.8, 2.8, 0], 'Π', '#2e86ab');
        V.line([2, -3, 0], [2, 3, 0], '#6a4c93', 2.6); V.label([2, -3, 0], 'ε', '#6a4c93', 6, 14);
        V.line(O, P, '#d1495b', 3); V.line(O, A, '#e07a00', 2.4, '6 4'); V.line(P, A, '#2f7a4a', 2.8);
        var oa = [2, t, 0], L = v3n(oa); V.rightMark(O, [oa[0] / L, oa[1] / L, 0], [0, 0, 1], 0.3, '#d1495b');
        if (Math.abs(t) < 0.05) { V.rightMark(A, [0, 1, 0], [-1, 0, 0], 0.28, '#e07a00'); V.rightMark(A, [0, 1, 0], [-2 / Math.hypot(2, h), 0, h / Math.hypot(2, h)], 0.28, '#2f7a4a'); }
        V.dot(O); V.dot(P); V.dot(A); V.label(O, 'Ο', null, -16, 16); V.label(P, 'Ρ'); V.label(A, 'Α', null, 8, 16);
        var pa = Math.hypot(L, h), phi = Math.atan2(h, L) * 180 / Math.PI;
        live.innerHTML = '<span>ΡΟ = ' + fr7(h) + '</span><span>ΟΑ = ' + fr7(L) + '</span><span>ΡΑ = √(ΡΟ² + ΟΑ²) = ' + fr7(pa) + '</span><span>γωνία ΡΑ με Π: ' + fr7(phi) + '°</span><span style="color:' + (Math.abs(t) < 0.05 ? '#2f7a4a' : '#8a8f98') + '">' + (Math.abs(t) < 0.05 ? 'ΟΑ ⊥ ε και ΡΑ ⊥ ε' : 'ΟΑ, ΡΑ όχι κάθετες στην ε') + '</span>';
        K.say(inf, 'Η ΡΟ είναι κάθετη στο επίπεδο Π: είναι κάθετη σε κάθε ευθεία του Π που περνά από το Ο. Το ΡΟ είναι η απόσταση του Ρ από το Π (το μικρότερο από όλα τα ΡΑ), και η γωνία της ΡΑ με το επίπεδο είναι η γωνία ΡΑΟ. Μετακίνησε το Α ώστε ΟΑ ⊥ ε: τότε και ΡΑ ⊥ ε. Αυτό είναι το θεώρημα των τριών καθέτων.', Math.abs(t) < 0.05 ? 'ok' : 'info');
      } else if (m === 'dih') {
        var th = +sth.value * Math.PI / 180, c = Math.cos(th), s = Math.sin(th);
        V.poly([[0, -2, 0], [3, -2, 0], [3, 2, 0], [0, 2, 0]], 'rgba(46,134,171,.18)', '#2e86ab', 1.4);
        V.poly([[0, -2, 0], [3 * c, -2, 3 * s], [3 * c, 2, 3 * s], [0, 2, 0]], 'rgba(224,122,0,.18)', '#e07a00', 1.4);
        V.line([0, -2.6, 0], [0, 2.6, 0], '#23262b', 3); V.label([0, 2.6, 0], 'ακμή', null, 6, 4);
        V.line([0, 0, 0], [2.2, 0, 0], '#2e86ab', 2.6); V.line([0, 0, 0], [2.2 * c, 0, 2.2 * s], '#e07a00', 2.6);
        V.arc([0, 0, 0], [1, 0, 0], [0, 0, 1], 0, th, 0.8, '#d1495b');
        V.rightMark([0, 0, 0], [0, 1, 0], [1, 0, 0], 0.22, '#2e86ab'); V.rightMark([0, 0, 0], [0, 1, 0], [c, 0, s], 0.22, '#e07a00');
        V.dot([0, 0, 0]); V.label([0, 0, 0], 'Κ', null, -18, 16);
        live.innerHTML = '<span>αντίστοιχη επίπεδη γωνία = ' + fr7(+sth.value) + '°</span><span>' + (Math.abs(+sth.value - 90) < 0.5 ? 'ΚΑΘΕΤΑ ΕΠΙΠΕΔΑ' : +sth.value === 180 ? 'τα ημιεπίπεδα σχηματίζουν επίπεδο' : 'δίεδρη γωνία') + '</span>';
        K.say(inf, 'Δύο ημιεπίπεδα με κοινή ακμή σχηματίζουν δίεδρη γωνία. Τη μετράμε με την αντίστοιχη επίπεδη γωνία: από ένα σημείο Κ της ακμής φέρνουμε σε κάθε έδρα την κάθετη στην ακμή. Το μέτρο της δεν εξαρτάται από το Κ. Όταν είναι 90°, τα επίπεδα είναι κάθετα, όπως ο τοίχος με το πάτωμα.', 'ok');
      } else {
        var n = +sn.value, hh = +sa.value, B = ringPts(n, 2, 0, Math.PI / 2), Aq = [0, 0, hh], sum = 0;
        V.faces(pyrF(n, 2, hh, Math.PI / 2).slice(1), [242, 204, 143], 0.5);
        for (var i = 0; i < n; i++) { var u = v3s(B[i], Aq), w = v3s(B[(i + 1) % n], Aq); sum += Math.acos(v3d(u, w) / v3n(u) / v3n(w)) * 180 / Math.PI; }
        V.dot(Aq, '#d1495b', 5); V.label(Aq, 'Κ', '#d1495b');
        var each = sum / n;
        live.innerHTML = '<span>' + n + ' έδρες στην κορυφή Κ</span><span>κάθε έδρα: ' + fr7(each) + '°</span><span style="color:' + (sum < 360 ? '#2f7a4a' : '#d1495b') + '">άθροισμα = ' + fr7(sum) + '° &lt; 360°</span>';
        K.say(inf, 'Η πολύεδρη (στερεά) γωνία σχηματίζεται από ν ≥ 3 επίπεδες γωνίες (έδρες) με κοινή κορυφή. Ισχύουν δύο βασικές ιδιότητες: το άθροισμα των εδρών είναι μικρότερο από 360°, και (για τρίεδρη) κάθε έδρα είναι μικρότερη από το άθροισμα των άλλων δύο. Χαμήλωσε την κορυφή: το άθροισμα πλησιάζει τις 360°, όταν η γωνία «ισιώνει» σε επίπεδο. Αυτό είναι το κλειδί για τα πέντε κανονικά πολύεδρα.', 'ok');
      }
    }
    V.drag(draw); sel.addEventListener('change', draw); draw();
  }

  /* (γ) Μετρήσεις */
  function MeasureApp7(root) {
    var VW = 620, VH = 400, sel = modeBar7(root, [['pri', 'Τετραγωνικό πρίσμα'], ['cyl', 'Κύλινδρος'], ['pyr', 'Τετραγωνική πυραμίδα'], ['con', 'Κώνος'], ['sph', 'Σφαίρα'], ['cube3', 'Ο κύβος σε 3 ίσες πυραμίδες'], ['cav', 'Αρχή του Cavalieri: όγκος σφαίρας']]);
    var g1 = grp7(root), sr = rng(g1, 'ρ (ή α)', 0.5, 2.5, 0.1, 1.5, function () { draw(); }), sh = rng(g1, 'υ', 0.5, 4, 0.1, 2.5, function () { draw(); });
    var g2 = grp7(root), se = rng(g2, 'άνοιγμα', 0, 1.5, 0.05, 0, function () { draw(); });
    var g3 = grp7(root), sy = rng(g3, 'ύψος τομής y', 0, 2, 0.02, 0.8, function () { draw(); });
    var svg = K.board(root, VW, VH, 'Μετρήσεις στερεών (σύρε για περιστροφή)'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root), V = View3D(svg, 310, 300, 55);
    function draw() {
      var m = sel.value, r = +sr.value, h = +sh.value, P = Math.PI; bg(svg, VW, VH);
      g1.style.display = /^(pri|cyl|pyr|con|sph)$/.test(m) ? '' : 'none'; sh.parentNode.style.display = m === 'sph' ? 'none' : ''; g2.style.display = m === 'cube3' ? '' : 'none'; g3.style.display = m === 'cav' ? '' : 'none';
      var B, El, Eo, Vo, txt;
      if (m === 'pri') { V.faces(prismF(4, r / Math.SQRT2, h, P / 4)); B = r * r; El = 4 * r * h; Eo = El + 2 * B; Vo = B * h;
        txt = ['Β = α² = ' + fr7(B), 'Ε<sub>π</sub> = 4α·υ = ' + fr7(El), 'Ε<sub>ολ</sub> = Ε<sub>π</sub> + 2Β = ' + fr7(Eo), 'V = Β·υ = ' + fr7(Vo)]; }
      else if (m === 'cyl') { V.faces(prismF(48, r, h)); B = P * r * r; El = 2 * P * r * h; Eo = El + 2 * B; Vo = B * h;
        txt = ['Β = πρ² = ' + fr7(B), 'Ε<sub>π</sub> = 2πρ·υ = ' + fr7(El), 'Ε<sub>ολ</sub> = 2πρυ + 2πρ² = ' + fr7(Eo), 'V = πρ²υ = ' + fr7(Vo)]; }
      else if (m === 'pyr') { V.faces(pyrF(4, r / Math.SQRT2, h, P / 4)); B = r * r; var ap = Math.hypot(h, r / 2); El = 2 * r * ap; Eo = El + B; Vo = B * h / 3;
        txt = ['Β = α² = ' + fr7(B), 'απόστημα = √(υ² + (α/2)²) = ' + fr7(ap), 'Ε<sub>π</sub> = ½·4α·απόστημα = ' + fr7(El), 'Ε<sub>ολ</sub> = ' + fr7(Eo), 'V = ⅓Β·υ = ' + fr7(Vo)]; }
      else if (m === 'con') { V.faces(pyrF(48, r, h)); B = P * r * r; var l = Math.hypot(r, h); El = P * r * l; Eo = El + B; Vo = B * h / 3;
        txt = ['λ = √(ρ² + υ²) = ' + fr7(l), 'Ε<sub>π</sub> = πρλ = ' + fr7(El), 'Ε<sub>ολ</sub> = πρλ + πρ² = ' + fr7(Eo), 'V = ⅓πρ²υ = ' + fr7(Vo), 'ανάπτυγμα: τομέας ' + fr7(360 * r / l) + '°']; }
      else if (m === 'sph') { V.faces(sphF(r, 10, 20), [229, 152, 155], 0.5); txt = ['Ε = 4πρ² = ' + fr7(4 * P * r * r), 'V = (4/3)πρ³ = ' + fr7(4 / 3 * P * r * r * r), 'V<sub>κυλ</sub> = 2πρ³ = ' + fr7(2 * P * r * r * r), 'V<sub>σφ</sub> : V<sub>κυλ</sub> = 2 : 3']; }
      if (/^(pri|cyl|pyr|con|sph)$/.test(m)) {
        live.innerHTML = txt.map(function (x) { return '<span>' + x + '</span>'; }).join('');
        K.say(inf, {
          pri: 'Πρίσμα: η παράπλευρη επιφάνεια ξεδιπλώνεται σε ορθογώνιο με μήκος την περίμετρο της βάσης και πλάτος το ύψος. Ο όγκος είναι «βάση επί ύψος».',
          cyl: 'Κύλινδρος: το ανάπτυγμα της παράπλευρης επιφάνειας είναι ορθογώνιο 2πρ × υ. Όπως στο πρίσμα, V = Β·υ.',
          pyr: 'Πυραμίδα: ο όγκος είναι το ένα τρίτο του πρίσματος με την ίδια βάση και το ίδιο ύψος (δες τον κύβο σε 3 πυραμίδες).',
          con: 'Κώνος: ο όγκος είναι το ένα τρίτο του κυλίνδρου με την ίδια βάση και ύψος. Το ανάπτυγμα της παράπλευρης επιφάνειας είναι κυκλικός τομέας ακτίνας λ.',
          sph: 'Σφαίρα: ο Αρχιμήδης απέδειξε ότι η σφαίρα έχει τα 2/3 του όγκου και της επιφάνειας του κυλίνδρου που την περιβάλλει. Ζήτησε να χαραχτεί στον τάφο του σφαίρα μέσα σε κύλινδρο.' }[m], 'ok');
      } else if (m === 'cube3') {
        var e = +se.value, a = 2.4, C = [[0, 0, 0], [a, 0, 0], [a, a, 0], [0, a, 0], [0, 0, a], [a, 0, a], [a, a, a], [0, a, a]], A = C[4];
        var pyrs = [{ b: [C[0], C[1], C[2], C[3]], d: [0, 0, -1], c: [156, 197, 227] }, { b: [C[1], C[2], C[6], C[5]], d: [1, 0, 0], c: [242, 204, 143] }, { b: [C[2], C[3], C[7], C[6]], d: [0, 1, 0], c: [181, 214, 167] }];
        var F = [];
        pyrs.forEach(function (p) { var off = function (q) { return [q[0] + e * p.d[0] - 1.2, q[1] + e * p.d[1] - 1.2, q[2] + e * p.d[2] - 0.2]; }, b = p.b.map(off), ap = off(A);
          V.faces([b].concat([0, 1, 2, 3].map(function (i) { return [b[i], b[(i + 1) % 4], ap]; })), p.c, 0.55); });
        live.innerHTML = '<span>3 ίσες πυραμίδες</span><span>καθεμιά: βάση α², ύψος α</span><span>3·V<sub>πυρ</sub> = α³ ⇒ V<sub>πυρ</sub> = ⅓α²·α</span>';
        K.say(inf, 'Ο κύβος χωρίζεται σε τρεις ίσες τετραγωνικές πυραμίδες με κοινή κορυφή (μια κορυφή του κύβου) και βάσεις τις τρεις απέναντι έδρες. Άρα κάθε πυραμίδα έχει όγκο ⅓α²·α = ⅓Β·υ. «Άνοιξε» τον κύβο με τον δρομέα.', 'ok');
      } else {
        var R = 2, y = +sy.value, ar = Math.sqrt(Math.max(0, R * R - y * y)), U = 70, X1 = 150, X2 = 450, Y = 330;
        K.mk('path', { d: 'M ' + (X1 - R * U) + ' ' + Y + ' A ' + R * U + ' ' + R * U + ' 0 0 1 ' + (X1 + R * U) + ' ' + Y + ' Z', fill: 'rgba(229,152,155,.35)', stroke: '#b3261e', 'stroke-width': 2 }, svg);
        K.mk('rect', { x: X2 - R * U, y: Y - R * U, width: 2 * R * U, height: R * U, fill: 'rgba(46,134,171,.25)', stroke: '#1d5f7a', 'stroke-width': 2 }, svg);
        K.mk('polygon', { points: K.P([[X2 - R * U, Y - R * U], [X2 + R * U, Y - R * U], [X2, Y]]), fill: '#fff', stroke: '#1d5f7a', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, svg);
        seg(svg, [X1 - ar * U, Y - y * U], [X1 + ar * U, Y - y * U], '#d1495b', 4); seg(svg, [X2 - R * U, Y - y * U], [X2 - y * U, Y - y * U], '#d1495b', 4); seg(svg, [X2 + y * U, Y - y * U], [X2 + R * U, Y - y * U], '#d1495b', 4);
        seg(svg, [20, Y - y * U], [600, Y - y * U], '#d1495b', 1, '4 4'); seg(svg, [20, Y], [600, Y], '#23262b', 1.5);
        K.txt(svg, X1, Y + 24, 'ημισφαίριο (ακτίνα R)', { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700 }); K.txt(svg, X2, Y + 24, 'κύλινδρος χωρίς κώνο', { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700 });
        var A1 = P * (R * R - y * y), A2 = P * R * R - P * y * y;
        live.innerHTML = '<span style="color:#b3261e;border-color:#b3261e">τομή σφαίρας: π(R² − y²) = ' + fr7(A1) + '</span><span style="color:#1d5f7a;border-color:#1d5f7a">δακτύλιος: πR² − πy² = ' + fr7(A2) + '</span><span>V<sub>ημισφ</sub> = πR³ − ⅓πR³ = ⅔πR³</span>';
        K.say(inf, 'Τα δύο στερεά τέμνονται από κάθε οριζόντιο επίπεδο σε ίσα εμβαδά: ο κύκλος ακτίνας √(R² − y²) και ο δακτύλιος ανάμεσα σε ακτίνες R και y. Σύμφωνα με την αρχή του Cavalieri, έχουν ίσους όγκους. Άρα ο όγκος του ημισφαιρίου είναι πR³ − ⅓πR³ = ⅔πR³ και της σφαίρας (4/3)πR³.', 'ok');
      }
    }
    V.drag(draw); sel.addEventListener('change', draw); draw();
  }

  /* (δ) Αναλυτική Γεωμετρία στον χώρο */
  function Coord3DApp7(root) {
    var VW = 620, VH = 420, sel = modeBar7(root, [['dist', 'Απόσταση και μέσο δύο σημείων'], ['plane', 'Εξίσωση επιπέδου'], ['cross', 'Εσωτερικό και εξωτερικό γινόμενο']]);
    function six(lbls, vals, mn, mx) { var g = grp7(root), out = lbls.map(function (l, i) { return rng(g, l, mn, mx, 1, vals[i], function () { draw(); }); }); out.g = g; return out; }
    var sd = six(['x₁', 'y₁', 'z₁', 'x₂', 'y₂', 'z₂'], [1, -2, 0, -2, 2, 3], -3, 3);
    var sp = six(['α', 'β', 'γ', 'δ'], [1, 2, 2, 3], -3, 3); sp[3].min = -6; sp[3].max = 6; sp[3].value = 4; if (sp[3]._o) sp[3]._o.textContent = '4';
    var sc = six(['u₁', 'u₂', 'u₃', 'v₁', 'v₂', 'v₃'], [2, 0, 0, 1, 2, 0], -3, 3);
    var svg = K.board(root, VW, VH, 'Σύστημα συντεταγμένων Oxyz (σύρε για περιστροφή)'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root), V = View3D(svg, 310, 230, 40, -0.55, 0.35);
    function axes() {
      for (var i = -4; i <= 4; i++) { V.line([i, -4, 0], [i, 4, 0], '#e3e3e3', 1); V.line([-4, i, 0], [4, i, 0], '#e3e3e3', 1); }
      V.arrow([-4.4, 0, 0], [4.6, 0, 0], '#5d6470', 1.6, 'x'); V.arrow([0, -4.4, 0], [0, 4.6, 0], '#5d6470', 1.6, 'y'); V.arrow([0, 0, -3.5], [0, 0, 4.4], '#5d6470', 1.6, 'z');
      V.label([0, 0, 0], 'O', '#5d6470', -14, 14);
    }
    function v(s) { return s.map(function (x) { return +x.value; }); }
    function draw() {
      var m = sel.value; bg(svg, VW, VH); sd.g.style.display = m === 'dist' ? '' : 'none'; sp.g.style.display = m === 'plane' ? '' : 'none'; sc.g.style.display = m === 'cross' ? '' : 'none';
      axes();
      if (m === 'dist') {
        var q = v(sd), A = q.slice(0, 3), B = q.slice(3), Mm = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2];
        var C = function (x, y, z) { return [x, y, z]; }, xs = [A[0], B[0]], ys = [A[1], B[1]], zs = [A[2], B[2]];
        [[0, 0, 0, 1, 0, 0], [0, 0, 0, 0, 1, 0], [0, 0, 0, 0, 0, 1], [1, 1, 0, 0, 1, 0], [1, 1, 0, 1, 0, 0], [1, 0, 1, 0, 0, 1], [1, 0, 1, 1, 0, 0], [0, 1, 1, 0, 0, 1], [0, 1, 1, 0, 1, 0], [1, 1, 1, 0, 1, 1], [1, 1, 1, 1, 0, 1], [1, 1, 1, 1, 1, 0]].forEach(function (e) { V.line(C(xs[e[0]], ys[e[1]], zs[e[2]]), C(xs[e[3]], ys[e[4]], zs[e[5]]), '#8a8f98', 1, '4 3'); });
        V.line([A[0], A[1], 0], A, '#2e86ab', 1, '2 3'); V.line([B[0], B[1], 0], B, '#e07a00', 1, '2 3');
        V.line(A, B, '#d1495b', 3); V.dot(A, '#2e86ab', 5); V.dot(B, '#e07a00', 5); V.dot(Mm, '#2f7a4a', 4); V.label(A, 'Α', '#2e86ab'); V.label(B, 'Β', '#e07a00'); V.label(Mm, 'Μ', '#2f7a4a');
        var dx = B[0] - A[0], dy = B[1] - A[1], dz = B[2] - A[2], d = Math.sqrt(dx * dx + dy * dy + dz * dz);
        live.innerHTML = '<span>Δx = ' + fr7(dx) + ', Δy = ' + fr7(dy) + ', Δz = ' + fr7(dz) + '</span><span style="color:#d1495b;border-color:#d1495b">ΑΒ = √(Δx² + Δy² + Δz²) = √' + (dx * dx + dy * dy + dz * dz) + ' = ' + fr7(d) + '</span><span style="color:#2f7a4a;border-color:#2f7a4a">Μ(' + fr7(Mm[0]) + ', ' + fr7(Mm[1]) + ', ' + fr7(Mm[2]) + ')</span>';
        K.say(inf, 'Το ΑΒ είναι η διαγώνιος του «κουτιού» με ακμές |Δx|, |Δy|, |Δz|: με δύο Πυθαγόρεια, ΑΒ = √(Δx² + Δy² + Δz²). Το μέσο Μ έχει συντεταγμένες τους μέσους όρους. Άλλαξε τις συντεταγμένες και σύρε για να δεις το κουτί από άλλη γωνία.', 'ok');
      } else if (m === 'plane') {
        var p = v(sp), n = p.slice(0, 3), dd = p[3], nn = v3n(n);
        if (nn < 1e-9) { live.innerHTML = '<span>α = β = γ = 0: δεν ορίζεται επίπεδο</span>'; K.say(inf, 'Χρειάζεται μη μηδενικό κάθετο διάνυσμα n⃗ = (α, β, γ).', 'warn'); return; }
        // τομή του επιπέδου με τον κύβο [-3.5,3.5]^3
        var L = 3.5, pts = [], E = [];
        [-L, L].forEach(function (a) { [-L, L].forEach(function (b) { E.push([[-L, a, b], [L, a, b]]); E.push([[a, -L, b], [a, L, b]]); E.push([[a, b, -L], [a, b, L]]); }); });
        E.forEach(function (e) { var f0 = v3d(n, e[0]) - dd, f1 = v3d(n, e[1]) - dd; if (f0 * f1 <= 0 && Math.abs(f0 - f1) > 1e-12) { var t = f0 / (f0 - f1); pts.push([e[0][0] + t * (e[1][0] - e[0][0]), e[0][1] + t * (e[1][1] - e[0][1]), e[0][2] + t * (e[1][2] - e[0][2])]); } });
        if (pts.length >= 3) { var c = [0, 0, 0]; pts.forEach(function (q) { c = [c[0] + q[0] / pts.length, c[1] + q[1] / pts.length, c[2] + q[2] / pts.length]; }); var u = v3s(pts[0], c), w = v3x(n, u);
          pts.sort(function (a, b) { var pa = v3s(a, c), pb = v3s(b, c); return Math.atan2(v3d(pa, w), v3d(pa, u)) - Math.atan2(v3d(pb, w), v3d(pb, u)); });
          V.poly(pts, 'rgba(46,134,171,.22)', '#2e86ab', 1.5);
          var P0 = [n[0] * dd / (nn * nn), n[1] * dd / (nn * nn), n[2] * dd / (nn * nn)]; V.arrow(P0, [P0[0] + 1.5 * n[0] / nn, P0[1] + 1.5 * n[1] / nn, P0[2] + 1.5 * n[2] / nn], '#d1495b', 2.6, 'n'); V.line([0, 0, 0], P0, '#2f7a4a', 2, '5 4'); V.dot(P0, '#2f7a4a', 4); }
        var ic = function (k) { return Math.abs(n[k]) < 1e-9 ? '—' : fr7(dd / n[k]); };
        var eq = [[n[0], 'x'], [n[1], 'y'], [n[2], 'z']].filter(function (o) { return o[0] !== 0; }).map(function (o, i) { var c2 = o[0]; return (i === 0 ? (c2 < 0 ? '−' : '') : (c2 < 0 ? ' − ' : ' + ')) + (Math.abs(c2) === 1 ? '' : Math.abs(c2)) + o[1]; }).join('');
        live.innerHTML = '<span>' + eq + ' = ' + (dd < 0 ? '−' + (-dd) : dd) + '</span><span style="color:#d1495b;border-color:#d1495b">n⃗ = (' + n.join(', ').replace(/-/g, '−') + ')</span><span>τομές με άξονες: x = ' + ic(0) + ', y = ' + ic(1) + ', z = ' + ic(2) + '</span><span style="color:#2f7a4a;border-color:#2f7a4a">απόσταση από Ο = |δ| / |n⃗| = ' + fr7(Math.abs(dd) / nn) + '</span>';
        K.say(inf, 'Κάθε επίπεδο έχει εξίσωση αx + βy + γz = δ. Το διάνυσμα n⃗ = (α, β, γ) είναι κάθετο στο επίπεδο: αν Ρ, Ρ₀ είναι σημεία του επιπέδου, τότε n⃗ · Ρ₀Ρ⃗ = 0. Η απόσταση του Ο από το επίπεδο είναι |δ| / |n⃗| (πράσινη). Άλλαξε τους συντελεστές: τι κάνει το δ;', 'ok');
      } else {
        var q2 = v(sc), U2 = q2.slice(0, 3), W2 = q2.slice(3), X = v3x(U2, W2), O = [0, 0, 0];
        V.poly([O, U2, [U2[0] + W2[0], U2[1] + W2[1], U2[2] + W2[2]], W2], 'rgba(242,204,143,.45)', '#c9b48a', 1);
        V.arrow(O, U2, '#2e86ab', 2.8, 'u'); V.arrow(O, W2, '#e07a00', 2.8, 'v');
        if (v3n(X) > 1e-9) { var sX = Math.min(1, 4 / v3n(X)); V.arrow(O, [X[0] * sX, X[1] * sX, X[2] * sX], '#d1495b', 3, 'u×v'); }
        var dp = v3d(U2, W2), ang = (v3n(U2) && v3n(W2)) ? Math.acos(Math.max(-1, Math.min(1, dp / v3n(U2) / v3n(W2)))) * 180 / Math.PI : 0;
        live.innerHTML = '<span>u⃗ · v⃗ = ' + dp + '</span><span>γωνία = ' + fr7(ang) + '°</span><span style="color:#d1495b;border-color:#d1495b">u⃗ × v⃗ = (' + X.join(', ').replace(/-/g, '−') + ')</span><span>|u⃗ × v⃗| = εμβαδόν = ' + fr7(v3n(X)) + '</span>';
        K.say(inf, 'Στον χώρο, το εσωτερικό γινόμενο είναι u⃗ · v⃗ = u₁v₁ + u₂v₂ + u₃v₃ και δίνει γωνίες και καθετότητα, όπως στο επίπεδο. Το εξωτερικό γινόμενο u⃗ × v⃗ είναι διάνυσμα κάθετο και στα δύο, με μέτρο το εμβαδόν του παραλληλογράμμου τους (κανόνας του δεξιού χεριού). Αν το u⃗ × v⃗ είναι μεγάλο, το βέλος του δείχνεται μικραμένο.', 'ok');
      }
    }
    V.drag(draw); sel.addEventListener('change', draw); draw();
  }

  PROOFS5['s7-5'] = [{"n": "Η διαγώνιος του κύβου", "m": "Ευθεία απόδειξη", "giv": "Κύβος ΑΒΓΔ.ΕΖΗΘ με ακμή α.", "goal": "Η διαγώνιος ΑΗ έχει μήκος α√3.", "fig": {"P": {"Α": [90, 230], "Β": [210, 230], "Γ": [265, 190], "Δ": [145, 190], "Ε": [90, 110], "Ζ": [210, 110], "Η": [265, 70], "Θ": [145, 70]}, "s": "Α-Β Β-Γ Α-Ε Β-Ζ Γ-Η Ε-Ζ Ζ-Η Η-Θ Θ-Ε", "d": "Α-Δ Δ-Γ Δ-Θ"}, "st": [{"s": ["Στο ορθογώνιο τρίγωνο ΑΒΓ (γωνία Β = 90°): ΑΓ² = α² + α² = 2α².", "ΑΓ = 2α.", "ΑΓ² = α²."], "w": ["Πυθαγόρειο θεώρημα στη βάση (τετράγωνο).", "Τα μήκη δεν προστίθενται.", "Ξεχνάς τη μία κάθετη."], "h": "Η ΑΓ είναι διαγώνιος του τετραγώνου της βάσης.", "add": "Α-Γ"}, {"s": ["Η ακμή ΓΗ είναι κάθετη στο επίπεδο της βάσης, άρα και στην ΑΓ: το ΑΓΗ είναι ορθογώνιο στο Γ.", "Το ΑΓΗ είναι ισόπλευρο.", "Το ΑΓΗ είναι ορθογώνιο στο Α."], "w": ["Ευθεία κάθετη σε επίπεδο είναι κάθετη σε κάθε ευθεία του επιπέδου που περνά από το ίχνος της.", "Οι πλευρές έχουν διαφορετικό μήκος.", "Η ορθή είναι στο ίχνος της κάθετης."], "h": "Η ΓΗ είναι «όρθια» ακμή.", "add": "Α-Η", "ra": [["Γ", "Α", "Η"]]}, {"s": ["ΑΗ² = ΑΓ² + ΓΗ² = 2α² + α² = 3α², άρα ΑΗ = α√3.", "ΑΗ = 3α.", "ΑΗ = α√2."], "w": ["Πυθαγόρειο θεώρημα στο ΑΓΗ.", "Ρίζα!", "Αυτή είναι η διαγώνιος της έδρας."], "h": "Ξανά Πυθαγόρειο, τώρα «όρθια»."}], "done": "Γενικά, ένα ορθογώνιο παραλληλεπίπεδο με διαστάσεις α, β, γ έχει διαγώνιο √(α² + β² + γ²): ο «Πυθαγόρας στις τρεις διαστάσεις», όπως η απόσταση σημείων στον χώρο με συντεταγμένες."}, {"n": "Ο τύπος του Euler για πρίσματα και πυραμίδες", "m": "Ευθεία απόδειξη", "giv": "Πρίσμα με βάση ν-γωνο, και πυραμίδα με βάση ν-γωνο (ν ≥ 3).", "goal": "Και στα δύο Κ − Α + Ε = 2.", "fig": {"P": {"Α₁": [170.0, 120.0], "Α₂": [79.6, 161.5], "Α₃": [114.2, 228.5], "Α₄": [225.8, 228.5], "Α₅": [260.4, 161.5], "Β₁": [170.0, 0.0], "Β₂": [79.6, 41.5], "Β₃": [114.2, 108.5], "Β₄": [225.8, 108.5], "Β₅": [260.4, 41.5]}, "s": "Α₁-Α₂ Α₂-Α₃ Α₃-Α₄ Α₄-Α₅ Α₅-Α₁ Β₁-Β₂ Β₂-Β₃ Β₃-Β₄ Β₄-Β₅ Β₅-Β₁ Α₁-Β₁ Α₂-Β₂ Α₃-Β₃ Α₄-Β₄ Α₅-Β₅"}, "st": [{"s": ["Πρίσμα: Κ = 2ν (ν κορυφές σε κάθε βάση).", "Κ = ν.", "Κ = ν + 2."], "w": ["Οι κορυφές βρίσκονται μόνο στις δύο βάσεις.", "Δύο βάσεις.", "Αυτές είναι οι έδρες."], "h": "Μέτρησε στο σχήμα: πόσες κορυφές πάνω, πόσες κάτω;"}, {"s": ["Πρίσμα: Α = 3ν (ν σε κάθε βάση και ν παράπλευρες).", "Α = 2ν.", "Α = 4ν."], "w": ["Οι ακμές είναι οι πλευρές των δύο βάσεων και οι «όρθιες» ακμές.", "Ξέχασες τις παράπλευρες.", "Μετράς κάποιες δύο φορές."], "h": "Τρεις ομάδες των ν ακμών."}, {"s": ["Πρίσμα: Ε = ν + 2 (ν παράπλευρα παραλληλόγραμμα και 2 βάσεις). Άρα Κ − Α + Ε = 2ν − 3ν + ν + 2 = 2.", "Ε = 2ν, άρα Κ − Α + Ε = ν.", "Ε = ν, άρα Κ − Α + Ε = 0."], "w": ["Καταμέτρηση και αλγεβρικός λογισμός.", "Παράπλευρες έδρες ν.", "Ξέχασες τις βάσεις."], "h": "Μία παράπλευρη έδρα για κάθε πλευρά της βάσης, συν οι βάσεις."}, {"s": ["Πυραμίδα: Κ = ν + 1, Α = 2ν, Ε = ν + 1, άρα Κ − Α + Ε = ν + 1 − 2ν + ν + 1 = 2.", "Πυραμίδα: Κ − Α + Ε = 1.", "Πυραμίδα: Α = ν + 1."], "w": ["Η πυραμίδα έχει τη βάση, την κορυφή, ν ακμές βάσης και ν παράπλευρες ακμές, ν τριγωνικές έδρες και τη βάση.", "Λάθος καταμέτρηση.", "Ακμές βάσης και παράπλευρες."], "h": "Κάνε τον ίδιο λογαριασμό για την πυραμίδα."}], "done": "Αυτό δεν είναι ακόμη απόδειξη για ΚΑΘΕ πολύεδρο: μόνο για δύο οικογένειες. Η γενική απόδειξη (π.χ. με «αφαίρεση» εδρών ή με προβολή σε επίπεδο) είναι πιο απαιτητική, και ο τύπος ισχύει μόνο για πολύεδρα χωρίς «τρύπες», όπως δείχνει η κορνίζα του εργαστηρίου."}, {"n": "Υπάρχουν μόνο πέντε κανονικά πολύεδρα", "m": "Ευθεία απόδειξη", "giv": "Κανονικό πολύεδρο: κυρτό, όλες οι έδρες ίσα κανονικά π-γωνα, και σε κάθε κορυφή συναντώνται k έδρες.", "goal": "Υπάρχουν το πολύ πέντε δυνατοί συνδυασμοί (π, k).", "fig": {"P": {"Κ": [180, 150], "_1": [260, 150], "_2": [260, 230], "_3": [180, 230], "_4": [100, 230], "_5": [100, 150], "_6": [180, 70], "_7": [260, 70]}, "pl": [[[[180, 150], [260, 150], [260, 230], [180, 230]], "#23262b", 2, "rgba(242,204,143,.5)"], [[[180, 150], [180, 230], [100, 230], [100, 150]], "#23262b", 2, "rgba(242,204,143,.5)"], [[[180, 150], [100, 150], [100, 70], [180, 70]], "#23262b", 2, "rgba(242,204,143,.5)"]], "hide": "_1 _2 _3 _4 _5 _6 _7"}, "st": [{"s": ["Σε κάθε κορυφή συναντώνται τουλάχιστον k = 3 έδρες, και το άθροισμα των γωνιών τους είναι μικρότερο από 360°.", "Το άθροισμα είναι ακριβώς 360°.", "Μπορεί να είναι και μεγαλύτερο από 360°."], "w": ["Με δύο έδρες δεν σχηματίζεται «γωνία» στερεού· με άθροισμα 360° οι έδρες «απλώνουν» σε επίπεδο (δεν κλείνει στερεό).", "Τότε είναι επίπεδο πλακόστρωτο.", "Σε κυρτό στερεό, όχι."], "h": "Κόψε το στερεό στην κορυφή και άπλωσέ το στο τραπέζι: τι μένει;"}, {"s": ["Η γωνία κανονικού π-γώνου είναι 180° − 360°/π, άρα k·(180° − 360°/π) < 360°.", "Η γωνία είναι 360°/π.", "Η γωνία είναι 180°/π."], "w": ["Άθροισμα γωνιών π-γώνου (π − 2)·180° (4.4), διαιρεμένο με π.", "Αυτή είναι η κεντρική γωνία.", "Λάθος τύπος."], "h": "Τετράγωνο: 90°, εξάγωνο: 120°."}, {"s": ["Για π = 3 (60°): k = 3, 4, 5. Για π = 4 (90°): k = 3. Για π = 5 (108°): k = 3. Για π ≥ 6 (≥ 120°): κανένα k ≥ 3.", "Για π = 4 και k = 4.", "Για π = 6 και k = 3."], "w": ["Δοκιμή όλων των περιπτώσεων: 3·120° = 360° ήδη δεν είναι μικρότερο από 360°.", "4·90° = 360°: επίπεδο.", "3·120° = 360°: κυψέλη μέλισσας."], "h": "Υπολόγισε k·γωνία για κάθε περίπτωση.", "pts": "_4 _5 _6 _7"}, {"s": ["Οι πέντε συνδυασμοί είναι: τετράεδρο (3,3), οκτάεδρο (3,4), εικοσάεδρο (3,5), κύβος (4,3), δωδεκάεδρο (5,3).", "Είναι άπειρα, γιατί τα κανονικά πολύγωνα είναι άπειρα.", "Είναι τρία."], "w": ["Κάθε συνδυασμός πραγματοποιείται από ένα πολύεδρο (το βλέπουμε στο εργαστήριο).", "Οι γωνίες «τελειώνουν».", "Μέτρησε ξανά."], "h": "Ονόμασε το στερεό για κάθε ζεύγος."}], "done": "Αυτό το αποτέλεσμα κλείνει τα «Στοιχεία» του Ευκλείδη (Βιβλίο XIII). Τα πέντε στερεά λέγονται «πλατωνικά», επειδή ο Πλάτων στον «Τίμαιο» τα συνέδεσε με τα στοιχεία της φύσης."}, {"n": "Το θεώρημα των τριών καθέτων", "m": "Ευθεία απόδειξη", "giv": "Επίπεδο Π, ευθεία ε του Π, σημείο Ρ εκτός του Π με ΡΟ ⊥ Π (Ο στο Π), και ΟΑ ⊥ ε (Α στην ε).", "goal": "ΡΑ ⊥ ε.", "fig": {"P": {"Ρ": [130, 85], "Ο": [130, 175], "Α": [214, 175], "_1": [156.4, 208.6], "_2": [271.6, 141.4], "Β": [245.2, 156.8], "_3": [4.6, 211.4], "_4": [202.0, 211.4], "_5": [326.8, 138.6], "_6": [129.4, 138.6]}, "pl": [[[[4.6, 211.4], [202.0, 211.4], [326.8, 138.6], [129.4, 138.6]], "#2e86ab", 1.2, "rgba(46,134,171,.10)"]], "s": "Ρ-Ο Ο-Α _1-_2", "hide": "_1 _2 _3 _4 _5 _6", "t": [[277.6, 141.4, "ε"], [308.8, 140.2, "Π"]]}, "st": [{"s": ["Πάρε ένα σημείο Β της ε, Β ≠ Α. Θα δείξουμε ότι ΡΒ² = ΡΑ² + ΑΒ².", "Θα δείξουμε ότι ΡΑ = ΡΒ.", "Θα δείξουμε ότι ΟΑ = ΟΒ."], "w": ["Αν ισχύει η ισότητα, το αντίστροφο του Πυθαγορείου θεωρήματος δίνει ΡΑΒ = 90°.", "Δεν ισχύει: το Β είναι πιο μακριά.", "Δεν ισχύει γενικά."], "h": "Ποιο θεώρημα «αναγνωρίζει» ορθή γωνία από μήκη;", "add": "Ρ-Β Ο-Β"}, {"s": ["ΡΒ² = ΡΟ² + ΟΒ², γιατί ΡΟ ⊥ Π, άρα ΡΟ ⊥ ΟΒ.", "ΡΒ² = ΡΟ² − ΟΒ².", "ΡΒ = ΡΟ + ΟΒ."], "w": ["Ευθεία κάθετη σε επίπεδο είναι κάθετη σε κάθε ευθεία του που περνά από το ίχνος της.", "Υποτείνουσα η ΡΒ.", "Τα μήκη δεν προστίθενται."], "h": "Τρίγωνο ΡΟΒ: πού είναι η ορθή γωνία;", "ra": [["Ο", "Ρ", "Β"]]}, {"s": ["ΟΒ² = ΟΑ² + ΑΒ², γιατί ΟΑ ⊥ ε.", "ΟΒ = ΟΑ.", "ΟΒ² = ΟΑ² − ΑΒ²."], "w": ["Πυθαγόρειο θεώρημα στο ορθογώνιο τρίγωνο ΟΑΒ (μέσα στο επίπεδο Π).", "Η ΟΒ είναι υποτείνουσα.", "Πρόσημο."], "h": "Τρίγωνο ΟΑΒ.", "ra": [["Α", "Ο", "Β"]]}, {"s": ["Άρα ΡΒ² = ΡΟ² + ΟΑ² + ΑΒ² = ΡΑ² + ΑΒ², αφού ΡΑ² = ΡΟ² + ΟΑ². Επομένως ΡΑ ⊥ ε.", "Άρα ΡΑ = ΑΒ.", "Άρα ΡΒ ⊥ ε."], "w": ["Αντικατάσταση, Πυθαγόρειο στο ΡΟΑ, και αντίστροφο του Πυθαγορείου στο ΡΑΒ.", "Δεν προκύπτει.", "Η ορθή είναι στο Α."], "h": "Ενώσε τις δύο ισότητες.", "add": "Ρ-Α", "ra": [["Α", "Ρ", "Β"]]}], "done": "Το θεώρημα λέγεται «των τριών καθέτων» επειδή συνδέει τρεις καθετότητες: ΡΟ ⊥ Π, ΟΑ ⊥ ε και ΡΑ ⊥ ε. Ισχύει και αντίστροφα: αν ΡΑ ⊥ ε, τότε ΟΑ ⊥ ε. Με αυτό βρίσκουμε την απόσταση σημείου από ευθεία του χώρου."}, {"n": "Ο όγκος της πυραμίδας είναι ⅓Β·υ (για τον κύβο)", "m": "Ευθεία απόδειξη", "giv": "Κύβος ΑΒΓΔ.ΕΖΗΘ με ακμή α. Πυραμίδες με κορυφή Ε και βάσεις τις έδρες ΑΒΓΔ, ΒΓΗΖ, ΓΔΘΗ.", "goal": "Καθεμιά έχει όγκο ⅓α²·α.", "fig": {"P": {"Α": [90, 225], "Β": [210, 225], "Γ": [265, 187], "Δ": [145, 187], "Ε": [90, 105], "Ζ": [210, 105], "Η": [265, 67], "Θ": [145, 67]}, "s": "Α-Β Β-Γ Α-Ε Β-Ζ Γ-Η Ε-Ζ Ζ-Η Η-Θ Θ-Ε", "d": "Α-Δ Δ-Γ Δ-Θ"}, "st": [{"s": ["Οι τρεις πυραμίδες γεμίζουν τον κύβο χωρίς επικαλύψεις.", "Οι πυραμίδες είναι έξι.", "Περισσεύει ένα κομμάτι στο κέντρο."], "w": ["Κάθε σημείο του κύβου βρίσκεται σε μία από τις τρεις: οι έδρες που δεν περιέχουν το Ε είναι ακριβώς αυτές οι τρεις.", "Οι έδρες που δεν περνούν από το Ε είναι τρεις.", "Δοκίμασε στο εργαστήριο «κύβος σε 3 πυραμίδες»."], "h": "Από το Ε περνούν τρεις έδρες· οι άλλες τρεις είναι οι βάσεις.", "add": "Ε-Γ Ε-Δ Ε-Η"}, {"s": ["Οι τρεις πυραμίδες είναι ίσες: έχουν τετράγωνη βάση α² και ύψος α (μια ακμή του κύβου).", "Έχουν διαφορετικά ύψη.", "Μόνο δύο είναι ίσες."], "w": ["Η απόσταση του Ε από κάθε απέναντι έδρα είναι μια ακμή του κύβου· οι πυραμίδες ταυτίζονται με στροφή γύρω από τη διαγώνιο ΕΓ.", "Κάθε ύψος είναι ακμή.", "Και οι τρεις έχουν τις ίδιες διαστάσεις."], "h": "Πόσο απέχει το Ε από το επίπεδο ΑΒΓΔ;"}, {"s": ["Άρα 3·V = α³, δηλαδή V = ⅓α³ = ⅓·α²·α = ⅓Β·υ.", "V = ½α³.", "V = α³."], "w": ["Ο όγκος του κύβου είναι το άθροισμα των όγκων των τριών ίσων κομματιών.", "Τα κομμάτια είναι τρία.", "Αυτός είναι ο κύβος."], "h": "Μοίρασε τον όγκο του κύβου σε τρία."}], "done": "Για κάθε πυραμίδα ο τύπος V = ⅓Β·υ αποδεικνύεται με την αρχή του Cavalieri: δύο πυραμίδες με ίσες βάσεις και ίσα ύψη έχουν ίσους όγκους. Ο τύπος ήταν γνωστός στους Αιγυπτίους (πάπυρος της Μόσχας, 1.1) και αποδείχθηκε αυστηρά από τον Εύδοξο."}, {"n": "Ο όγκος της σφαίρας (αρχή του Cavalieri)", "m": "Ευθεία απόδειξη", "giv": "Ημισφαίριο ακτίνας R. Κύλινδρος με ακτίνα R και ύψος R, από τον οποίο αφαιρούμε κώνο με βάση την πάνω βάση του κυλίνδρου και κορυφή το κέντρο της κάτω.", "goal": "V(σφαίρας) = (4/3)πR³.", "fig": {"P": {"Κ": [85, 200], "Λ": [255, 200], "_a": [25, 200], "_b": [145, 200], "_c": [195, 200], "_d": [315, 200], "_e": [195, 140], "_f": [315, 140], "_g": [30.9, 174], "_h": [139.1, 174], "_i": [195, 174], "_j": [229, 174], "_k": [281, 174], "_l": [315, 174]}, "semi": [["Κ", 60]], "s": "_a-_b _c-_d _c-_e _d-_f _e-_f", "d": "_e-Λ _f-Λ", "hide": "_a _b _c _d _e _f _g _h _i _j _k _l"}, "st": [{"s": ["Σε ύψος y, η τομή του ημισφαιρίου είναι κύκλος ακτίνας √(R² − y²), με εμβαδόν π(R² − y²).", "Η τομή έχει εμβαδόν πR².", "Η τομή έχει εμβαδόν π(R − y)²."], "w": ["Πυθαγόρειο θεώρημα στο τρίγωνο με υποτείνουσα την ακτίνα R.", "Μόνο για y = 0.", "Λάθος ακτίνα."], "h": "Ακτίνα R, ύψος y: ποια είναι η οριζόντια κάθετη;", "add": "_g-_h"}, {"s": ["Στο ίδιο ύψος, η τομή του δεύτερου στερεού είναι δακτύλιος με ακτίνες R και y, εμβαδού πR² − πy².", "Η τομή είναι κύκλος ακτίνας R.", "Η τομή είναι δακτύλιος με ακτίνες R και R − y."], "w": ["Ο κώνος έχει ύψος R και ακτίνα R, άρα σε ύψος y η ακτίνα του είναι y (όμοια τρίγωνα).", "Αφαιρέσαμε τον κώνο.", "Λάθος ακτίνα του κώνου."], "h": "Στον κώνο με ύψος = ακτίνα, η ακτίνα της τομής ισούται με το ύψος.", "add": "_i-_j _k-_l"}, {"s": ["Τα εμβαδά είναι ίσα σε κάθε ύψος, άρα (αρχή του Cavalieri) τα στερεά έχουν ίσους όγκους.", "Άρα έχουν ίσες επιφάνειες.", "Άρα είναι ίσα στερεά."], "w": ["Αρχή του Cavalieri: στερεά που τέμνονται από κάθε οριζόντιο επίπεδο σε ίσα εμβαδά έχουν ίσους όγκους.", "Η αρχή αφορά όγκους.", "Έχουν ίσους όγκους, όχι ίδιο σχήμα."], "h": "Ίσα εμβαδά τομών σε κάθε ύψος…"}, {"s": ["V(ημισφ.) = πR²·R − ⅓πR²·R = ⅔πR³, άρα V(σφαίρας) = (4/3)πR³.", "V(σφαίρας) = ⅔πR³.", "V(σφαίρας) = 4πR²."], "w": ["Όγκοι κυλίνδρου (Β·υ) και κώνου (⅓Β·υ).", "Αυτό είναι το ημισφαίριο.", "Αυτή είναι η επιφάνεια."], "h": "Κύλινδρος μείον κώνος, και μετά διπλασίασε."}], "done": "Αυτή η ιδέα είναι του Αρχιμήδη («Η μέθοδος»). Ο Bonaventura Cavalieri τη διατύπωσε ως γενική αρχή τον 17ο αιώνα, λίγο πριν από τον Ολοκληρωτικό Λογισμό."}, {"n": "Η εξίσωση του επιπέδου", "m": "Ευθεία απόδειξη", "giv": "Επίπεδο Π που περνά από το Ρ₀(x₀, y₀, z₀) και είναι κάθετο στο n⃗ = (α, β, γ) ≠ 0⃗.", "goal": "Ρ(x, y, z) ∈ Π ⇔ αx + βy + γz = δ, όπου δ = αx₀ + βy₀ + γz₀.", "fig": {"P": {"Ρ₀": [130, 170], "Ρ": [240, 195], "_n": [130, 70], "_1": [30, 215], "_2": [290, 215], "_3": [340, 140], "_4": [80, 140]}, "pl": [[[[30, 215], [290, 215], [340, 140], [80, 140]], "#2e86ab", 1.2, "rgba(46,134,171,.12)"]], "s": "Ρ₀-_n", "hide": "_n _1 _2 _3 _4", "t": [[142, 76, "n"], [305, 165, "Π"]]}, "st": [{"s": ["Ρ ∈ Π ⇔ Ρ₀Ρ⃗ ⊥ n⃗ (ή Ρ = Ρ₀).", "Ρ ∈ Π ⇔ Ρ₀Ρ⃗ ∥ n⃗.", "Ρ ∈ Π ⇔ |Ρ₀Ρ⃗| = |n⃗|."], "w": ["Το n⃗ είναι κάθετο στο Π, άρα σε κάθε ευθεία του Π· και ένα σημείο εκτός Π δίνει διάνυσμα που δεν είναι κάθετο στο n⃗.", "Παράλληλα είναι τα σημεία της κάθετης ευθείας.", "Το μέτρο δεν έχει σημασία."], "h": "Τι σχέση έχει κάθε «βέλος» μέσα στο επίπεδο με το n⃗;", "add": "Ρ₀-Ρ", "ra": [["Ρ₀", "_n", "Ρ"]]}, {"s": ["⇔ n⃗ · Ρ₀Ρ⃗ = 0.", "⇔ n⃗ × Ρ₀Ρ⃗ = 0⃗.", "⇔ n⃗ · Ρ₀Ρ⃗ = 1."], "w": ["Κριτήριο καθετότητας με εσωτερικό γινόμενο (7.2).", "Αυτό σημαίνει παράλληλα.", "Κάθετα: μηδέν."], "h": "Κάθετα διανύσματα ⇔ εσωτερικό γινόμενο …"}, {"s": ["⇔ α(x − x₀) + β(y − y₀) + γ(z − z₀) = 0 ⇔ αx + βy + γz = δ.", "⇔ αx₀ + βy₀ + γz₀ = 0.", "⇔ x + y + z = δ."], "w": ["Εσωτερικό γινόμενο σε συντεταγμένες, με Ρ₀Ρ⃗ = (x − x₀, y − y₀, z − z₀).", "Λείπουν οι μεταβλητές.", "Χάθηκαν οι συντελεστές."], "h": "Γράψε το Ρ₀Ρ⃗ με συντεταγμένες."}], "done": "Όπως η ευθεία του επιπέδου έχει εξίσωση πρώτου βαθμού αx + βy = γ (7.1), έτσι και το επίπεδο του χώρου έχει εξίσωση πρώτου βαθμού. Με τον ίδιο τρόπο προκύπτει η απόσταση σημείου από επίπεδο: |αx₁ + βy₁ + γz₁ − δ| / √(α² + β² + γ²)."}];
  /*</S75>*/
  /*<S76>*/

  /* =====================================================================
     7.6 ΣΥΓΧΡΟΝΑ ΘΕΜΑΤΑ
     ===================================================================== */
  function FractalApp7(root) {
    var VW = 620, VH = 420, b = K.bar(root), sel = K.el('select', null, null, K.el('label', null, 'Fractal: ', b));
    [['koch', 'Χιονονιφάδα του Koch'], ['sier', 'Τρίγωνο του Sierpiński']].forEach(function (o) { K.el('option', null, o[1], sel).value = o[0]; });
    var b2 = K.bar(root), n = 0, sl = rng(b2, 'βήμα ν', 0, 6, 1, 0, function () { n = +sl.value; draw(); });
    var svg = K.board(root, VW, VH, 'Fractal'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    function koch(A, B, d, out) { if (!d) { out.push(A); return; } var v = vsub(B, A), P1 = vadd(A, vmul(v, 1 / 3)), P3 = vadd(A, vmul(v, 2 / 3)), w = vsub(P3, P1), c = Math.cos(-Math.PI / 3), s = Math.sin(-Math.PI / 3), P2 = vadd(P1, [w[0] * c - w[1] * s, w[0] * s + w[1] * c]);
      koch(A, P1, d - 1, out); koch(P1, P2, d - 1, out); koch(P2, P3, d - 1, out); koch(P3, B, d - 1, out); }
    function sier(A, B, C, d) { if (!d) { K.mk('polygon', { points: K.P([A, B, C]), fill: '#2e86ab', stroke: '#1d5f7a', 'stroke-width': n > 4 ? 0.3 : 0.8 }, svg); return; }
      var ab = vmul(vadd(A, B), 0.5), bc = vmul(vadd(B, C), 0.5), ca = vmul(vadd(C, A), 0.5); sier(A, ab, ca, d - 1); sier(ab, B, bc, d - 1); sier(ca, bc, C, d - 1); }
    function draw() {
      bg(svg, VW, VH); var m = sel.value, h = Math.sqrt(3) / 2;
      if (m === 'koch') {
        var s = 300, cx = 310, cy = 225, R = s / Math.sqrt(3), T = [0, 1, 2].map(function (k) { var a = -Math.PI / 2 + k * 2 * Math.PI / 3; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
        var pts = []; for (var k = 0; k < 3; k++) koch(T[k], T[(k + 1) % 3], n, pts);
        K.mk('polygon', { points: K.P(pts), fill: 'rgba(46,134,171,.18)', stroke: '#1d5f7a', 'stroke-width': n > 4 ? 0.8 : 1.6, 'stroke-linejoin': 'round' }, svg);
        var per = 3 * Math.pow(4 / 3, n), area = 1 + (3 / 5) * (1 - Math.pow(4 / 9, n));
        live.innerHTML = '<span>πλευρές: 3 · 4<sup>ν</sup> = ' + (3 * Math.pow(4, n)) + '</span><span>περίμετρος = 3α · (4/3)<sup>ν</sup> = ' + fr7(per) + ' α</span><span>εμβαδόν = ' + fr7(area) + ' · Ε₀</span><span>όριο εμβαδού = 1,6 · Ε₀</span>';
        K.say(inf, 'Σε κάθε βήμα κάθε πλευρά χωρίζεται σε 3 ίσα μέρη και το μεσαίο αντικαθίσταται από δύο πλευρές ισόπλευρου τριγώνου. Η περίμετρος πολλαπλασιάζεται κάθε φορά επί 4/3, άρα γίνεται όσο μεγάλη θέλουμε (τείνει στο άπειρο). Το εμβαδόν όμως μένει πάντα μικρότερο από 8/5 του αρχικού τριγώνου! Διάσταση: log 4 / log 3 ≈ 1,26.', 'ok');
      } else {
        var S = 360, A = [130, 375], B = [130 + S, 375], C = [130 + S / 2, 375 - S * h]; sier(A, B, C, n);
        live.innerHTML = '<span>τρίγωνα: 3<sup>ν</sup> = ' + Math.pow(3, n) + '</span><span>εμβαδόν = (3/4)<sup>ν</sup> · Ε₀ = ' + fr7(Math.pow(0.75, n)) + ' · Ε₀</span><span>περίμετρος = (3/2)<sup>ν</sup> · Π₀ = ' + fr7(Math.pow(1.5, n)) + ' · Π₀</span>';
        K.say(inf, 'Σε κάθε βήμα αφαιρούμε το μεσαίο τρίγωνο από κάθε μπλε τρίγωνο: μένουν 3 τρίγωνα με τη μισή πλευρά. Το εμβαδόν πολλαπλασιάζεται επί 3/4 και τείνει στο 0, ενώ το συνολικό μήκος των περιγραμμάτων τείνει στο άπειρο. Διάσταση: log 3 / log 2 ≈ 1,58, ανάμεσα σε γραμμή (1) και επιφάνεια (2).', 'ok');
      }
    }
    sel.addEventListener('change', draw); draw();
  }
  function GridApp7(root) {
    var VW = 620, VH = 420, U = 30, X0 = 310, Y0 = 210, b = K.bar(root), sel = K.el('select', null, null, K.el('label', null, 'Θέμα: ', b));
    [['dist', 'Ταξί-απόσταση'], ['circ', 'Ταξί-κύκλος'], ['pix', 'Ευθύγραμμο τμήμα σε pixels']].forEach(function (o) { K.el('option', null, o[1], sel).value = o[0]; });
    var b2 = K.bar(root), r = 4, sl = rng(b2, 'ακτίνα ρ', 1, 6, 1, 4, function () { r = +sl.value; draw(); });
    var svg = K.board(root, VW, VH, 'Πλέγμα'), live = K.el('div', 'k5-ineqlive', null, root), inf = K.info(root);
    var P = [[X0 - 4 * U, Y0 + 3 * U], [X0 + 5 * U, Y0 - 2 * U], [X0, Y0]];
    function snap(q) { return [X0 + Math.round((q[0] - X0) / U) * U, Y0 + Math.round((q[1] - Y0) / U) * U]; }
    function co(p) { return [Math.round((p[0] - X0) / U), Math.round((Y0 - p[1]) / U)]; }
    function draw() {
      var m = sel.value; bg(svg, VW, VH); b2.style.display = m === 'circ' ? '' : 'none';
      if (m === 'pix') { Grid7(svg, VW, VH, X0, Y0, U, { axes: false }); } else Grid7(svg, VW, VH, X0, Y0, U, { step: 2 });
      var a = co(P[0]), c = co(P[1]), dx = c[0] - a[0], dy = c[1] - a[1];
      if (m === 'dist') {
        var mid = [P[1][0], P[0][1]], mid2 = [P[0][0], P[1][1]];
        K.mk('polyline', { points: K.P([P[0], mid, P[1]]), fill: 'none', stroke: '#e07a00', 'stroke-width': 4, 'stroke-linejoin': 'round' }, svg);
        var st = [P[0]], x = P[0][0], y = P[0][1], sx = Math.sign(P[1][0] - x), sy = Math.sign(P[1][1] - y), cnt = 0; while ((x !== P[1][0] || y !== P[1][1]) && cnt++ < 60) { if (cnt % 2 && x !== P[1][0] || y === P[1][1]) x += sx * U; else y += sy * U; st.push([x, y]); }
        K.mk('polyline', { points: K.P(st), fill: 'none', stroke: '#2f7a4a', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, svg);
        seg(svg, P[0], P[1], '#d1495b', 2.4, '5 4');
        handle(svg, P[0], 'Α', '#23262b'); handle(svg, P[1], 'Β', '#23262b');
        var dT = Math.abs(dx) + Math.abs(dy), dE = Math.hypot(dx, dy);
        live.innerHTML = '<span>Α(' + fr7(a[0]) + ', ' + fr7(a[1]) + ')  Β(' + fr7(c[0]) + ', ' + fr7(c[1]) + ')</span><span style="color:#e07a00;border-color:#e07a00">ταξί: |Δx| + |Δy| = ' + dT + '</span><span style="color:#d1495b;border-color:#d1495b">ευκλείδεια: √(Δx² + Δy²) = ' + fr7(dE) + '</span>';
        K.say(inf, 'Σε μια πόλη με τετράγωνα οικοδομικά τετράγωνα, το ταξί κινείται μόνο οριζόντια και κατακόρυφα. Η ταξί-απόσταση είναι |x₂ − x₁| + |y₂ − y₁|. Η πορτοκαλί και η πράσινη διαδρομή έχουν το ΙΔΙΟ μήκος: στην ταξί-Γεωμετρία υπάρχουν πολλές «ευθείες» (συντομότερες διαδρομές)! Σύρε τα Α, Β.', 'ok');
      } else if (m === 'circ') {
        var C0 = P[2];
        circ(svg, C0, r * U, '#d1495b', 1.6, '5 4');
        for (var i = -r; i <= r; i++) for (var j = -r; j <= r; j++) if (Math.abs(i) + Math.abs(j) === r) ptL(svg, [C0[0] + i * U, C0[1] - j * U], null, '#e07a00', 0, 0, 5);
        K.mk('polygon', { points: K.P([[C0[0] + r * U, C0[1]], [C0[0], C0[1] - r * U], [C0[0] - r * U, C0[1]], [C0[0], C0[1] + r * U]]), fill: 'rgba(224,122,0,.08)', stroke: '#e07a00', 'stroke-width': 2.4 }, svg);
        handle(svg, C0, 'Κ', '#23262b');
        live.innerHTML = '<span>ταξί-κύκλος: |x − x₀| + |y − y₀| = ' + r + '</span><span>σημεία πλέγματος: ' + (4 * r) + '</span><span>«περίμετρος» με ταξί-μέτρο = ' + (8 * r) + ' = 8ρ</span><span>«π» της ταξί-Γεωμετρίας = 4</span>';
        K.say(inf, 'Κύκλος είναι το σύνολο των σημείων που απέχουν ρ από το κέντρο. Με την ταξί-απόσταση, ο «κύκλος» είναι… τετράγωνο στραμμένο κατά 45°! Ο κόκκινος διακεκομμένος είναι ο ευκλείδειος κύκλος. Το πηλίκο περίμετρος / διάμετρος είναι 8ρ / 2ρ = 4: στην ταξί-Γεωμετρία «π = 4». Σύρε το κέντρο, άλλαξε την ακτίνα.', 'ok');
      } else {
        var x0 = a[0], y0 = a[1], x1 = c[0], y1 = c[1], ddx = Math.abs(x1 - x0), ddy = -Math.abs(y1 - y0), sx2 = x0 < x1 ? 1 : -1, sy2 = y0 < y1 ? 1 : -1, err = ddx + ddy, cells = [], g = 0;
        while (g++ < 200) { cells.push([x0, y0]); if (x0 === x1 && y0 === y1) break; var e2 = 2 * err; if (e2 >= ddy) { err += ddy; x0 += sx2; } if (e2 <= ddx) { err += ddx; y0 += sy2; } }
        cells.forEach(function (q) { K.mk('rect', { x: X0 + q[0] * U - U / 2 + 1, y: Y0 - q[1] * U - U / 2 + 1, width: U - 2, height: U - 2, fill: '#2e86ab', opacity: 0.75, rx: 2 }, svg); });
        seg(svg, P[0], P[1], '#d1495b', 2.2); handle(svg, P[0], 'Α', '#23262b'); handle(svg, P[1], 'Β', '#23262b');
        live.innerHTML = '<span>pixels: ' + cells.length + '</span><span>= max(|Δx|, |Δy|) + 1 = ' + (Math.max(Math.abs(dx), Math.abs(dy)) + 1) + '</span>';
        K.say(inf, 'Η οθόνη είναι ένα πλέγμα από pixels: δεν μπορεί να δείξει «αληθινή» ευθεία. Ο αλγόριθμος του Bresenham (1962) επιλέγει, στήλη προς στήλη (ή γραμμή προς γραμμή), το pixel που είναι πιο κοντά στο ευθύγραμμο τμήμα, χρησιμοποιώντας μόνο προσθέσεις ακεραίων. Δες τα «σκαλοπάτια» σε τμήματα με μικρή κλίση. Σύρε τα Α, Β.', 'ok');
      }
    }
    dragPts(svg, P, draw, { constrain: function (i, q) { return snap(q); }, active: function (i) { return sel.value === 'circ' ? i === 2 : i < 2; } });
    sel.addEventListener('change', draw); draw();
  }
  CLS6['s7-6'] = { cats: [['0 τρύπες', '#2f7a4a'], ['1 τρύπα', '#e07a00'], ['2 τρύπες', '#6a4c93']], intro: 'Στην Τοπολογία δύο σχήματα είναι «ίδια» αν το ένα παραμορφώνεται στο άλλο χωρίς σκίσιμο ή κόλλημα. Πόσες τρύπες έχει κάθε αντικείμενο (ως επιφάνεια ή ως γράμμα από σύρμα);', items: [
    ['Το κεφαλαίο γράμμα Ο', 1, 'Ένας κλειστός βρόχος: όπως ο κύκλος.'],
    ['Το κεφαλαίο γράμμα Β', 2, 'Δύο κλειστοί βρόχοι.'],
    ['Το κεφαλαίο γράμμα Λ', 0, 'Παραμορφώνεται σε ευθύγραμμο τμήμα.'],
    ['Το κεφαλαίο γράμμα Ρ', 1, 'Ένας βρόχος με μια «ουρά»: η ουρά δεν αλλάζει τις τρύπες.'],
    ['Το κεφαλαίο γράμμα Θ', 2, 'Η οριζόντια γραμμή χωρίζει το εσωτερικό σε δύο περιοχές.'],
    ['Μια κούπα με ένα χερούλι', 1, 'Το διάσημο αστείο: για τον τοπολόγο, η κούπα είναι ίδια με το ντόνατ!'],
    ['Μια μπάλα του μπάσκετ', 0, 'Η σφαίρα δεν έχει τρύπα (όπως ο κύβος και κάθε κυρτό πολύεδρο).'],
    ['Ένα ντόνατ', 1, 'Ο τόρος: η πιο απλή επιφάνεια με μία τρύπα.'],
    ['Ένα πιρούνι', 0, 'Παραμορφώνεται σε ένα συμπαγές κομμάτι χωρίς τρύπα.'],
    ['Ένα ψαλίδι (με δύο κρίκους)', 2, 'Δύο δαχτυλίδια ενωμένα.'],
    ['Ο κύβος', 0, 'Όπως η σφαίρα· γι\' αυτό Κ − Α + Ε = 2.'],
    ['Το γράμμα Α', 1, 'Το τρίγωνο πάνω μέρος σχηματίζει έναν βρόχο.']
  ] };

  PROOFS5['s7-6'] = [{"n": "Η περίμετρος της χιονονιφάδας του Koch τείνει στο άπειρο", "m": "Ευθεία απόδειξη", "giv": "Αρχικό ισόπλευρο τρίγωνο πλευράς α (περίμετρος Π₀ = 3α). Σε κάθε βήμα κάθε πλευρά χωρίζεται σε τρία ίσα μέρη και το μεσαίο αντικαθίσταται από δύο πλευρές ισόπλευρου τριγώνου.", "goal": "Η περίμετρος Πν γίνεται μεγαλύτερη από οποιονδήποτε αριθμό.", "fig": {"P": {"Α": [40, 220], "Β": [340, 220], "Γ": [140.0, 220.0], "Δ": [190.0, 133.4], "Ε": [240.0, 220.0]}, "s": "Α-Γ Γ-Δ Δ-Ε Ε-Β", "d": "Γ-Ε"}, "st": [{"s": ["Κάθε πλευρά μήκους ℓ αντικαθίσταται από 4 πλευρές μήκους ℓ/3.", "Από 3 πλευρές μήκους ℓ/3.", "Από 4 πλευρές μήκους ℓ/4."], "w": ["Το μεσαίο τρίτο αφαιρείται και προστίθενται δύο πλευρές του ισόπλευρου τριγώνου (καθεμιά ℓ/3).", "Ξέχασες ότι προστίθενται δύο.", "Τα τμήματα είναι τρίτα."], "h": "Μέτρησε τα κομμάτια στο σχήμα: ΑΓ, ΓΔ, ΔΕ, ΕΒ."}, {"s": ["Άρα σε κάθε βήμα η περίμετρος πολλαπλασιάζεται επί 4 · (1/3) = 4/3: Πν = 3α · (4/3)ⁿ.", "Πν = 3α + 4ν.", "Πν = 3α · (3/4)ⁿ."], "w": ["Το συνολικό μήκος κάθε πλευράς γίνεται 4/3 του προηγούμενου, άρα και το άθροισμα.", "Δεν προστίθεται σταθερό μήκος.", "Ο λόγος είναι μεγαλύτερος από 1."], "h": "Γεωμετρική πρόοδος: τι λόγο έχει;"}, {"s": ["Επειδή 4/3 > 1, η (4/3)ⁿ γίνεται όσο μεγάλη θέλουμε· άρα και η Πν (π.χ. για ν = 100 είναι πάνω από ένα τρισεκατομμύριο φορές το 3α).", "Η (4/3)ⁿ τείνει στο 4/3.", "Η (4/3)ⁿ τείνει στο 0."], "w": ["Οι δυνάμεις αριθμού μεγαλύτερου από 1 αυξάνονται απεριόριστα (ανισότητα Bernoulli: (1 + x)ⁿ ≥ 1 + νx).", "Αυτός είναι μόνο ο πρώτος όρος.", "Αυτό ισχύει για λόγο μικρότερο του 1."], "h": "(4/3)ⁿ = (1 + 1/3)ⁿ ≥ 1 + ν/3."}], "done": "Η χιονονιφάδα έχει άπειρη περίμετρο. Και όμως, όπως θα αποδείξουμε, περικλείει πεπερασμένο εμβαδόν: ένα από τα πρώτα «παράδοξα» σχήματα που οδήγησαν στη θεωρία των fractals."}, {"n": "Το εμβαδόν της χιονονιφάδας του Koch είναι πεπερασμένο", "m": "Ευθεία απόδειξη", "giv": "Το αρχικό τρίγωνο έχει εμβαδόν Ε₀. Στο βήμα ν, σε κάθε πλευρά προστίθεται ένα μικρό ισόπλευρο τρίγωνο με πλευρά το 1/3 της πλευράς.", "goal": "Εν < 8/5 · Ε₀ για κάθε ν.", "fig": {"P": {"Α": [40, 220], "Β": [340, 220], "Γ": [140.0, 220.0], "Δ": [190.0, 133.4], "Ε": [240.0, 220.0]}, "s": "Α-Γ Γ-Δ Δ-Ε Ε-Β", "d": "Γ-Ε", "pl": [[[[140.0, 220.0], [190.0, 133.4], [240.0, 220.0]], "#2e86ab", 1.5, "rgba(46,134,171,.25)"]]}, "st": [{"s": ["Στο βήμα κ προστίθενται 3 · 4^(κ−1) τρίγωνα (ένα σε κάθε πλευρά του προηγούμενου σχήματος).", "Προστίθενται 3κ τρίγωνα.", "Προστίθενται 4κ τρίγωνα."], "w": ["Οι πλευρές είναι 3 στην αρχή και τετραπλασιάζονται σε κάθε βήμα.", "Οι πλευρές δεν αυξάνονται γραμμικά.", "Ξεκινάμε με 3 πλευρές."], "h": "Πόσες πλευρές είχε το σχήμα στο βήμα κ − 1;"}, {"s": ["Καθένα έχει εμβαδόν Ε₀ / 9^κ, επειδή η πλευρά του είναι α / 3^κ.", "Ε₀ / 3^κ.", "Ε₀ / 4^κ."], "w": ["Τα όμοια σχήματα με λόγο λ έχουν λόγο εμβαδών λ² (6.7 και 7.4).", "Τα εμβαδά πάνε με το τετράγωνο του λόγου.", "Λάθος λόγος."], "h": "Λόγος ομοιότητας 1/3^κ, λόγος εμβαδών;"}, {"s": ["Άρα Εν = Ε₀ + Ε₀ · (1/3) · [1 + 4/9 + (4/9)² + … + (4/9)^(ν−1)].", "Εν = Ε₀ · (4/3)ⁿ.", "Εν = Ε₀ · ν/3."], "w": ["Άθροιση: 3 · 4^(κ−1) / 9^κ = (1/3) · (4/9)^(κ−1).", "Αυτό είναι για την περίμετρο.", "Οι όροι μικραίνουν."], "h": "Γράψε τον όρο για κ = 1, 2, 3."}, {"s": ["Το άθροισμα της γεωμετρικής προόδου είναι μικρότερο από 1 / (1 − 4/9) = 9/5, άρα Εν < Ε₀ + Ε₀ · (1/3) · (9/5) = 8/5 · Ε₀.", "Το άθροισμα τείνει στο άπειρο.", "Το άθροισμα είναι 4/9."], "w": ["Άθροισμα γεωμετρικής προόδου με λόγο 0 < λ < 1: 1 + λ + … + λ^(ν−1) = (1 − λⁿ) / (1 − λ) < 1 / (1 − λ).", "Ο λόγος είναι μικρότερος από 1.", "Αυτός είναι ο λόγος, όχι το άθροισμα."], "h": "Λόγος 4/9 < 1."}], "done": "Η χιονονιφάδα έχει εμβαδόν 8/5 του αρχικού τριγώνου (στο όριο) και άπειρη περίμετρο. Η «διάστασή» της είναι log 4 / log 3 ≈ 1,26: κάτι ανάμεσα σε γραμμή και επιφάνεια."}, {"n": "Ο ταξί-κύκλος είναι τετράγωνο", "m": "Ευθεία απόδειξη", "giv": "Ταξί-απόσταση: d(Α, Β) = |x₂ − x₁| + |y₂ − y₁|. Ταξί-κύκλος με κέντρο Κ(0, 0) και ακτίνα ρ: τα σημεία (x, y) με |x| + |y| = ρ.", "goal": "Ο ταξί-κύκλος είναι το τετράγωνο με κορυφές (ρ, 0), (0, ρ), (−ρ, 0), (0, −ρ).", "fig": {"P": {"Κ": [190, 140], "Α": [278, 140], "Β": [190, 52], "Γ": [102, 140], "Δ": [190, 228], "Μ": [234, 96]}, "s": "Α-Β Β-Γ Γ-Δ Δ-Α", "d": "Γ-Α Δ-Β", "hide": "Μ"}, "st": [{"s": ["Στο 1ο τεταρτημόριο (x ≥ 0, y ≥ 0) η εξίσωση γίνεται x + y = ρ.", "x² + y² = ρ².", "x − y = ρ."], "w": ["Για μη αρνητικούς αριθμούς |x| = x και |y| = y.", "Αυτός είναι ο ευκλείδειος κύκλος.", "Πρόσημα."], "h": "Τι είναι η απόλυτη τιμή ενός θετικού αριθμού;", "pts": "Μ"}, {"s": ["Αυτή είναι η ευθεία y = −x + ρ, και στο 1ο τεταρτημόριο δίνει το τμήμα ΑΒ από (ρ, 0) σε (0, ρ).", "Δίνει τόξο κύκλου.", "Δίνει ολόκληρη ευθεία."], "w": ["Εξίσωση ευθείας (7.1)· τα άκρα βρίσκονται θέτοντας x = 0 ή y = 0.", "Η εξίσωση είναι πρώτου βαθμού.", "Περιορίζεται στο τεταρτημόριο."], "h": "Είναι εξίσωση πρώτου βαθμού.", "hl": "Α-Β"}, {"s": ["Όμοια στα άλλα τεταρτημόρια: −x + y = ρ, −x − y = ρ, x − y = ρ, που δίνουν τα τμήματα ΒΓ, ΓΔ, ΔΑ.", "Στα άλλα τεταρτημόρια δεν υπάρχουν σημεία.", "Τα άλλα τεταρτημόρια δίνουν κύκλους."], "w": ["Ίδιος συλλογισμός με τα πρόσημα κάθε τεταρτημορίου (συμμετρία ως προς τους άξονες).", "Υπάρχουν, π.χ. (−ρ, 0).", "Ξανά εξισώσεις πρώτου βαθμού."], "h": "Η εξίσωση δεν αλλάζει αν αλλάξουμε το πρόσημο του x ή του y."}, {"s": ["Οι διαγώνιοι ΑΓ, ΒΔ είναι ίσες (2ρ), διχοτομούνται και είναι κάθετες, άρα το ΑΒΓΔ είναι τετράγωνο.", "Είναι ρόμβος αλλά όχι τετράγωνο.", "Είναι ορθογώνιο αλλά όχι τετράγωνο."], "w": ["Χαρακτηρισμός τετραγώνου από τις διαγώνιες (4.6).", "Οι διαγώνιοι είναι και ίσες.", "Οι διαγώνιοι είναι και κάθετες."], "h": "Οι διαγώνιοι βρίσκονται στους άξονες."}], "done": "Η «περίμετρος» του ταξί-κύκλου, μετρημένη με την ταξί-απόσταση, είναι 4 · 2ρ = 8ρ, και η διάμετρος 2ρ: στην ταξί-Γεωμετρία το «π» είναι 4! Η Γεωμετρία εξαρτάται από τον τρόπο που μετράμε αποστάσεις."}];
  /*</S76>*/
  document.addEventListener('DOMContentLoaded', function () {
    K = window.SGKit; G = window.SGK3; if (!K || !G) return;
    function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), function (r) { try { fn(r); } catch (e) { if (window.console) console.error(e); } }); }
    each('.k4-mindef', MinDefApp);
    each('.k4-hier', HierApp);
    each('.k4-ai', AIApp);
    each('.k4-venn', VennApp);
    each('.k4-convq', ConvApp);
    each('.k4-quant', QuantApp);
    each('.k4-euclid', EuclidApp);
    each('.k4-whyc', WhyApp);
    each('.k4-ggb', GgbApp);
    each('.k4-tri', TriIneqApp);
    each('.k4-sol', SolApp);
    each('.k4-par', ParallelApp);
    each('.k4-chain', ChainApp);
    each('.k4-cong', CongApp);
    each('.k4-pyth', PythApp);
    each('.k4-locus', LocusApp);
    each('.k4-conc', ConcApp);
    each('.k4-find', FindApp);
    each('.k4-flow', FlowApp);
    each('.k4-order', OrderApp);
    each('.k4-err', ErrApp);
    each('.k5-tree', TreeApp);
    each('.k5-sort', SortApp);
    each('.k5-forms', FormsApp);
    each('.k5-absurd', AbsurdApp);
    each('.k5-anal', AnalApp);
    each('.k5-ineq', IneqApp);
    each('.k5-centers', CentersApp);
    each('.k5-cyclic', CyclicApp);
    each('.k5-prop', PropApp);
    each('.k5-gpyth', GenPythApp);
    each('.k5-stew', StewartApp);
    each('.k5-power', PowerApp);
    each('.k5-area', AreaApp);
    each('.k5-reg', RegPolyApp);
    each('.k5-arch', ArchApp);
    each('.k5-named', NamedApp);
    each('.k5-which', WhichApp);
    each('.k5-method', MethodApp);
    each('.k5-cloc', CLocusApp);
    each('.k5-proof', ProofApp);
    each('.k6-gap', GapApp6);
    each('.k6-fallacy', FallacyApp6);
    each('.k6-cls', ClassifyApp6);
    each('.k6-pasch', PaschApp6);
    each('.k6-models', ModelApp6);
    each('.k6-saccheri', SaccheriApp6);
    each('.k6-poincare', PoincareApp6);
    each('.k6-sphere', SphereApp6);
    each('.k6-fano', FanoApp6);
    each('.k6-affine', AffineApp6);
    each('.k6-klein', KleinApp6);
    each('.k7-coord', CoordApp7);
    each('.k7-vector', VectorApp7);
    each('.k7-trig', TrigApp7);
    each('.k7-transf', TransfApp7);
    each('.k7-solid', SolidApp7);
    each('.k7-fractal', FractalApp7);
    each('.k7-grid', GridApp7);
    each('.k7-space', SpaceApp7);
    each('.k7-measure', MeasureApp7);
    each('.k7-coord3', Coord3DApp7);
    
  });
})();
