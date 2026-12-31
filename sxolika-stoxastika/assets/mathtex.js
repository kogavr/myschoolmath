/* Σχολική Γεωμετρία · Απόδοση των μαθηματικών εκφράσεων με LaTeX (MathLive, offline).
   Εντοπίζει τις εκφράσεις στο κείμενο (π.χ. «ΑΗ² = ΑΓ² + ΓΗ²», «√(α² + β²)», «(4/3)ⁿ»),
   τις μετατρέπει σε LaTeX και τις αποδίδει. Δουλεύει και για ό,τι γράφουν δυναμικά
   οι εφαρμογές (αποδείξεις, ενδείξεις, μηνύματα). Η αρχική μορφή μένει στο aria-label. */
(function () {
  'use strict';
  var GL = { 'α': '\\alpha', 'β': '\\beta', 'γ': '\\gamma', 'δ': '\\delta', 'ε': '\\varepsilon', 'ζ': '\\zeta', 'η': '\\eta', 'θ': '\\theta', 'ι': '\\iota', 'κ': '\\kappa', 'λ': '\\lambda', 'μ': '\\mu', 'ν': '\\nu', 'ξ': '\\xi', 'ο': 'o', 'π': '\\pi', 'ρ': '\\rho', 'σ': '\\sigma', 'ς': '\\sigma', 'τ': '\\tau', 'υ': '\\upsilon', 'φ': '\\varphi', 'χ': '\\chi', 'ψ': '\\psi', 'ω': '\\omega' };
  var SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', 'ⁿ': '\\nu ', '⁻': '-', '⁺': '+', 'ˣ': 'x', 'ᵏ': 'k', 'ᵐ': 'm', 'ᵗ': 't' };
  var SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₙ': 'n', 'ₖ': 'k', 'ₘ': 'm', '₊': '+', '₋': '-' };
  var FUN = { 'ημ': 1, 'συν': 1, 'εφ': 1, 'σφ': 1, 'log': 1, 'ln': 1, 'sin': 1, 'cos': 1, 'tan': 1, 'max': 1, 'min': 1, 'd': 0 };
  var GSTOP = {}; 'το τα τη της την του των τον τις με σε να θα και ως αν ας οι στο στη στα για που πως δεν μη μην ενα εως ουτε ναι ηδη απο κι αλλ'.split(' ').forEach(function (w) { GSTOP[w] = 1; });
  var UNITS = { 'cm': 1, 'km': 1, 'mm': 1, 'm': 1, 'kg': 1, 'cm²': 1, 'm²': 1, 'cm³': 1, 'm³': 1 };
  var STRONG = /[\u20D7ÂÊÔ=<>≤≥≠≈√·×±⊥∥∞→⇒⇔∈∉⊂∪∩∠△^\u0304\u0302\uE000\uE002]|[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ]|\/\/|\d\/\d|\)\/|\/\(|[\wα-ω]\/[\wα-ω(]/;
  var HAT = '\u0302';
  // ---------- tokenizer ----------
  var reTok = /(\uE000[^\uE001]*\uE001)|(\uE002[^\uE003]*\uE003)|(\d+(?:[.,]\d+)?|[½⅓⅔¼¾⅛])|([A-Za-zÂÊÎÔÛ\u0386-\u03CEϊϋΐΰℓ\u20D7\u0304\u0302′″ʹ'*₀-₉ₙₖₘ⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ⁻⁺]+)|(\s+)|(\/\/|…|\^|[=<>≤≥≠≈±√·×+\-−\/()\[\]|⊥∥∞°%→⇒⇔∈∉⊂∪∩∠△!])|([\s\S])/g;
  function tokenize(s) {
    var out = [], m; reTok.lastIndex = 0;
    while ((m = reTok.exec(s))) {
      if (m[6] === '·' && m.index > 0 && /\S/.test(s[m.index - 1]) && /\s/.test(s[m.index + 1] || ' ')) { out.push({ t: 'x', v: '·' }); continue; }
      if (m[1]) out.push({ t: 'sup', v: m[1].slice(1, -1) });
      else if (m[2]) out.push({ t: 'sub', v: m[2].slice(1, -1) });
      else if (m[3]) out.push({ t: 'num', v: m[3] });
      else if (m[4]) out.push({ t: 'w', v: m[4] });
      else if (m[5]) out.push({ t: 's', v: m[5] });
      else if (m[6]) out.push({ t: 'op', v: m[6] });
      else out.push({ t: 'x', v: m[7] });
    }
    return splitFun(out);
  }
  function splitFun(T) {
    var out = [];
    T.forEach(function (x) {
      var m = x.t === 'w' && /^(ημ|συν|εφ|σφ)([²³]?)([A-Za-zÂÊÎÔΑ-Ωα-ω\u0302′'₀-₉]{1,4})$/.exec(x.v);
      if (m && (core(m[3]).length === 1 || /^[Α-Ω]+$/.test(core(m[3])))) { out.push({ t: 'w', v: m[1] + m[2] }); out.push({ t: 's', v: '' }); out.push({ t: 'w', v: m[3] }); } else out.push(x);
    });
    return out;
  }
  function core(w) { w = w.replace(/[ÂÊÎÔÛ]/g, function (c) { return PRE[c]; }); return w.replace(/[\u20D7\u0304\u0302′″ʹ'*₀-₉ₙₖₘ⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ⁻⁺]/g, ''); }
  function isMathWord(w) {
    var c = core(w);
    if (!c) return true;
    if (FUN[c]) return true;
    if (UNITS[w] || UNITS[c]) return true;
    if (c.length === 1) return !/[άέήίόύώ]/.test(c);
    if (/^[ΠΕΣΡΚΤΜ][νκ]$/.test(c)) return true;
    if (/^(?=.*[α-ωℓ])(?=.*[A-Za-z])[α-ωA-Za-zℓ]{2,4}$/.test(c) && !/[ςάέήίόύώ]/.test(c)) return true;
    if (/^[ΔΑ-Ω][a-zα-ω]$/.test(c) && !/[ςάέήίόύώ]/.test(c) && !GSTOP[c.toLowerCase()] && c !== 'Αν' && c !== 'Οι' && c !== 'Ως') return true;
    if (/^[α-ω]{2,3}$/.test(c) && !/[ςάέήίόύώ]/.test(c) && !GSTOP[c]) return true;
    if (/^[Α-Ω]{2,4}$/.test(c) || /^[A-Z]{2,4}$/.test(c)) return true;           // ΑΒ, ΑΒΓ, ΑΒΓΔ
    if (/^[a-z]{2,3}$/.test(c) && !/^(and|or|the|of|to|in|is|it|on|at|by|cm|km|mm)$/.test(c)) return /[a-z]/.test(c) && c.length <= 2; // zw, xy
    if (w !== c && c.length <= 4 && /^[Α-ΩA-Z]+$/.test(c)) return true;
    return false;
  }
  // ---------- εντοπισμός «μαθηματικών» τμημάτων ----------
  function segments(s) {
    var T = tokenize(s), runs = [], i = 0;
    for (var z = 0; z < T.length; z++) if (T[z].t === 'num' && /^\d+\.\d+$/.test(T[z].v) && /^\d{1,2}\.\d{1,2}$/.test(T[z].v)) T[z] = { t: 'x', v: T[z].v };
    function mathy(k) {
      var x = T[k]; if (!x) return false;
      if (x.t === 'num' || x.t === 'sup' || x.t === 'sub') return true;
      if (x.t === 'op') return x.v !== '!';
      if (x.t === 'w') return isMathWord(x.v);
      if (x.t === 'x') return x.v === ',' && depth > 0;
      return false;
    }
    var depth = 0;
    while (i < T.length) {
      if (T[i].t === 's' || !mathy(i)) { i++; continue; }
      var a = i, b = i; depth = 0;
      while (i < T.length) {
        if (T[i].t === 's') { if (/\n/.test(T[i].v)) break; i++; continue; }
        if (!mathy(i)) break;
        if (T[i].v === '(' || T[i].v === '[') depth++; else if ((T[i].v === ')' || T[i].v === ']') && depth > 0) depth--;
        b = i; i++;
      }
      runs.push([a, b]);
    }
    var res = [];
    runs.forEach(function (r) {
      var a = r[0], b = r[1];
      // κόψε άκρα: τελεστές, αταίριαστες παρενθέσεις, μοναχικά γράμματα-άρθρα
      var changed = true;
      while (changed && a <= b) {
        changed = false;
        var A = T[a], B = T[b];
        if (A.t === 'op' && /^[=·×+\-−\/<>≤≥≈≠→⇒⇔|,%°!)\]]$/.test(A.v) && !(A.v === '−' || A.v === '-') && !(A.v === '|' && hasClose(a, b, '|'))) { a++; changed = true; }
        else if (A.t === 'op' && (A.v === '−' || A.v === '-') && !(T[a + 1] && T[a + 1].t !== 's')) { a++; changed = true; }
        else if (A.t === 'x' || A.t === 'sup' || A.t === 'sub') { a++; changed = true; }
        else if (B.t === 'op' && /^[=·×+\-−\/<>≤≥≈≠→⇒⇔,(\[√!]$/.test(B.v)) { b--; changed = true; }
        else if (B.t === 'x') { b--; changed = true; }
        else if (A.t === 'op' && (A.v === '(' || A.v === '[') && unmatchedOpen(a, b)) { a++; changed = true; }
        else if (B.t === 'op' && (B.v === ')' || B.v === ']') && unmatchedClose(a, b)) { b--; changed = true; }
        else if (A.t === 'w' && core(A.v).length === 1 && /^[οηΗΟ]$/.test(A.v) && !opNear(a, 1)) { a++; changed = true; }
        else if (B.t === 'w' && core(B.v).length === 1 && /^[οη]$/.test(B.v) && !opNear(b, -1)) { b--; changed = true; }
        while (a <= b && T[a].t === 's') a++;
        while (b >= a && T[b].t === 's') b--;
      }
      if (a > b) return;
      var dd = 0, firstOpen = [];
      for (var q = a; q <= b; q++) { if (T[q].v === '(' || T[q].v === '[') firstOpen.push(q); else if ((T[q].v === ')' || T[q].v === ']')) { if (firstOpen.length) firstOpen.pop(); else { a = q + 1; } } }
      if (firstOpen.length) { if (firstOpen[0] === a) a++; else b = firstOpen[0] - 1; }
      while (a <= b && (T[a].t === 's' || (T[a].t === 'op' && /^[=·×+\/<>≤≥≈≠→,]$/.test(T[a].v)))) a++;
      while (b >= a && (T[b].t === 's' || (T[b].t === 'op' && /^[=·×+\-−\/<>≤≥≈≠→,√]$/.test(T[b].v)))) b--;
      if (a > b) return;
      var str = T.slice(a, b + 1).map(function (x) { return x.t === 'sup' ? '\uE000' + x.v + '\uE001' : x.t === 'sub' ? '\uE002' + x.v + '\uE003' : x.v; }).join('');
      var hasFun = false; for (var q2 = a; q2 <= b; q2++) if (T[q2].t === 'w' && FUN[core(T[q2].v)] && core(T[q2].v) !== 'd') hasFun = true;
      if (!STRONG.test(str) && !hasFun) return;
      var nonSpace = 0; for (var k = a; k <= b; k++) if (T[k].t !== 's') nonSpace++;
      if (nonSpace < 2 && !/[√²³ⁿ\uE000\u0304\u0302\u20D7ÂÊÔ]/.test(str)) return;
      // όχι ημερομηνίες/αριθμοί σελίδων τύπου 1/2 μόνο αν ... (κρατάμε)
      var start = 0; for (k = 0; k < a; k++) start += T[k].v.length + (T[k].t === 'sup' || T[k].t === 'sub' ? 2 : 0);
      res.push([start, start + str.length, str]);
    });
    return res;
    function hasClose(a, b, ch) { for (var k = a + 1; k <= b; k++) if (T[k].v === ch) return true; return false; }
    function unmatchedOpen(a, b) { var d = 0; for (var k = a; k <= b; k++) { if (T[k].v === '(' || T[k].v === '[') d++; else if (T[k].v === ')' || T[k].v === ']') { d--; if (d === 0) return false; } } return true; }
    function unmatchedClose(a, b) { var d = 0; for (var k = b; k >= a; k--) { if (T[k].v === ')' || T[k].v === ']') d++; else if (T[k].v === '(' || T[k].v === '[') { d--; if (d === 0) return false; } } return true; }
    function opNear(k, dir) { k += dir; while (T[k] && T[k].t === 's') k += dir; return T[k] && T[k].t === 'op' && !/[()\[\]]/.test(T[k].v); }
  }
  // ---------- μετατροπή σε LaTeX ----------
  var LG = { A: 'Α', B: 'Β', E: 'Ε', Z: 'Ζ', H: 'Η', I: 'Ι', K: 'Κ', M: 'Μ', N: 'Ν', O: 'Ο', P: 'Ρ', T: 'Τ', X: 'Χ', Y: 'Υ' };
  function normW(w) { w = w.replace(/[ÂÊÎÔÛ]/g, function (c) { return PRE[c] + HAT; }); return w.indexOf(HAT) >= 0 ? w.replace(/([ABEZHIKMNOPTXY])\u0302/g, function (m, c) { return LG[c] + HAT; }) : w; }
  function word2tex(w) {
    w = normW(w);
    if (w.indexOf('\u0304') >= 0) { var wb = w.replace(/\u0304/g, ''), mb = /^([\s\S]*?)([²³⁰¹⁴⁵⁶⁷⁸⁹ⁿ]*)$/.exec(wb); return '\\bar{' + word2tex(mb[1]) + '}' + (mb[2] ? '^{' + mb[2].split('').map(function (c) { return SUP[c] || c; }).join('') + '}' : ''); }
    if (w.indexOf('\u20D7') >= 0) { var wv = w.replace(/\u20D7/g, ''), mm = /^([\s\S]*?)([²³⁰¹⁴⁵⁶⁷⁸⁹ⁿ]*)$/.exec(wv) || [wv, wv, ''], body = word2tex(mm[1]), cnt = core(mm[1]).length; return (cnt > 1 ? '\\overrightarrow{' + body + '}' : '\\vec{' + body + '}') + (mm[2] ? '^{' + mm[2].split('').map(function (c) { return SUP[c] || c; }).join('') + '}' : ''); }
    var mi = /^([ΠΕΣΡΚΤΜ])([νκ])$/.exec(w); if (mi) return '\\mathrm{' + mi[1] + '}_{' + GL[mi[2]] + '}';
    var mj = /^([υμδρ])([αβγ])$/.exec(w); if (mj) return GL[mj[1]] + '_{' + GL[mj[2]] + '}';
    var hat = w.indexOf(HAT) >= 0, base = '', sup = '', sub = '', prime = '';
    for (var i = 0; i < w.length; i++) {
      var ch = w[i];
      if (ch === HAT) continue;
      if (SUP[ch]) sup += SUP[ch]; else if (SUB[ch]) sub += SUB[ch];
      else if (ch === '′' || ch === 'ʹ' || ch === "'") prime += "'"; else if (ch === '″') prime += "''";
      else if (ch === '*') sup += '*';
      else { if (sup || sub || prime) { base += fin('', sup, sub, prime); sup = sub = prime = ''; } var lt = letter(ch, w[i + 1] === HAT ? w[i + 2] : w[i + 1]); base += (w[i + 1] === HAT ? '\\hat{' + lt + '}' : lt); }
    }
    var c = core(w);
    if (FUN[c]) return '\\operatorname{' + c + '}' + fin('', sup, sub, prime);
    if (UNITS[c]) return '\\,\\mathrm{' + c + '}' + fin('', sup, sub, prime);
    var t = base + fin('', sup, sub, prime);
    return t;
  }
  function fin(b, sup, sub, prime) { return b + (prime || '') + (sub ? '_{' + sub + '}' : '') + (sup ? '^{' + sup.replace(/\*/g, '\\ast ') + '}' : ''); }
  function letter(ch, next) {
    if (ch === 'ℓ') return '\\ell ';
    if (GL[ch]) return GL[ch] + ' ';
    if (ch === 'Δ' && /[a-zα-ω]/.test(next || '')) return '\\Delta ';
    if (/[Α-Ω]/.test(ch)) return '\\mathrm{' + ch + '}';
    return ch;
  }
  var OPS = { '=': '=', '<': '<', '>': '>', '≤': '\\le ', '≥': '\\ge ', '≠': '\\ne ', '≈': '\\approx ', '±': '\\pm ', '·': '\\cdot ', '×': '\\times ', '+': '+', '-': '-', '−': '-', '/': '/', '(': '(', ')': ')', '[': '[', ']': ']', '|': '|', '⊥': '\\perp ', '∥': '\\parallel ', '//': '\\parallel ', '∞': '\\infty ', '°': '^{\\circ}', '%': '\\%', '…': '\\ldots ', '→': '\\to ', '⇒': '\\Rightarrow ', '⇔': '\\Leftrightarrow ', '∈': '\\in ', '∉': '\\notin ', '⊂': '\\subset ', '∪': '\\cup ', '∩': '\\cap ', '∠': '\\angle ', '△': '\\triangle ', ',': ',\\,' };
  function toTex(str) {
    var T = tokenize(str);
    // ομάδες (atoms) για √ και κλάσματα
    var items = [];   // {tex, atom:bool, sp:bool(space before)}
    var sp = false;
    function atomFrom(k) { // επιστρέφει [tex, nextIndex] για ένα «άτομο» ξεκινώντας από k
      var x = T[k]; if (!x) return null;
      if (x.t === 'num') { if (T[k + 1] && T[k + 1].t === 'w' && T[k + 1].v === '\u20D7') return ['\\vec{' + num(x.v) + '}', k + 2]; return [num(x.v), k + 1]; }
      if (x.t === 'w') {
        if (FUN[core(x.v)]) { var q = k + 1; while (T[q] && T[q].t === 's') q++; var arg = (T[q] && (T[q].t === 'w' || T[q].t === 'num' || (T[q].t === 'op' && T[q].v === '('))) ? atomFrom(q) : null; if (arg) return [word2tex(x.v) + ' ' + arg[0], arg[1]]; }
        return [word2tex(x.v), k + 1];
      }
      if (x.t === 'op' && x.v === '(') { var d = 0, j = k; for (; j < T.length; j++) { if (T[j].v === '(') d++; else if (T[j].v === ')') { d--; if (!d) break; } } if (j >= T.length) return null; return ['(' + conv(T.slice(k + 1, j)) + ')', j + 1, conv(T.slice(k + 1, j))]; }
      if (x.t === 'op' && x.v === '√') { var r = atomFrom(k + 1); if (!r) return null; return ['\\sqrt{' + (r[2] != null ? r[2] : r[0]) + '}', r[1]]; }
      return null;
    }
    var VF = { '½': '\\tfrac{1}{2}', '⅓': '\\tfrac{1}{3}', '⅔': '\\tfrac{2}{3}', '¼': '\\tfrac{1}{4}', '¾': '\\tfrac{3}{4}', '⅛': '\\tfrac{1}{8}' };
    function num(v) { return VF[v] || v.replace(',', '{,}'); }
    function conv(TT) {
      var save = T; T = TT; var out = '', k = 0, prevAtom = null, termStart = 0;
      while (k < T.length) {
        var x = T[k];
        if (x.t === 's') { k++; termStart = out.length; continue; }
        if (x.t === 'sup') { out += '^{' + conv(tokenize(x.v)) + '}'; k++; continue; }
        if (x.t === 'sub') { out += '_{' + conv(tokenize(x.v)) + '}'; k++; continue; }
        var a = atomFrom(k);
        if (a) {
          var tex = a[0], nk = a[1];
          if (x.t === 'w' && UNITS[core(x.v)] && T[nk] && T[nk].v === '/' && T[nk + 1] && T[nk + 1].t === 'w' && /^(h|s|min)$/.test(T[nk + 1].v)) { out += '\\,\\mathrm{' + x.v + '/' + T[nk + 1].v + '}'; k = nk + 2; continue; }
          // κλάσμα χωρίς κενά: atom/atom
          if (T[nk] && T[nk].t === 'op' && T[nk].v === '/' && T[nk + 1] && T[nk + 1].t !== 's' && !(T[k - 1] && T[k - 1].t === 'op' && T[k - 1].v === '/')) {
            var bAt = atomFrom(nk + 1);
            if (bAt && !(T[bAt[1]] && T[bAt[1]].t === 'op' && T[bAt[1]].v === '/')) {
              var pre = out.slice(termStart); out = out.slice(0, termStart);
              out += '\\frac{' + pre + (a[2] != null && !pre ? a[2] : tex) + '}{' + (bAt[2] != null ? bAt[2] : bAt[0]) + '}'; k = bAt[1]; termStart = out.length; continue;
            }
          }
          if (a[2] != null && /\\frac|\\sqrt/.test(tex)) tex = '\\left(' + a[2] + '\\right)';
          out += tex; k = nk; continue;
        }
        if (x.t === 'op' && x.v === '^') { var ex = atomFrom(k + 1); if (ex) { out += '^{' + (ex[2] != null ? ex[2] : ex[0]) + '}'; k = ex[1]; continue; } }
        if (x.t === 'op') { out += OPS[x.v] != null ? OPS[x.v] : x.v; k++; termStart = out.length; continue; }
        out += x.v; k++;
      }
      T = save; return out;
    }
    return conv(T).replace(/\s+/g, ' ').trim().replace(/\\mathrm\{([^}]*)\}\\mathrm\{/g, '\\mathrm{$1').replace(/\\mathrm\{([^}]*)\}\\mathrm\{/g, '\\mathrm{$1');
  }
  // ---------- DOM ----------
  var SKIP = /^(SCRIPT|STYLE|SVG|TEXTAREA|INPUT|SELECT|OPTION|CODE|PRE|MATH-FIELD|TITLE|NOSCRIPT|KBD)$/i;
  function skipEl(el) {
    for (var e = el; e && e.nodeType === 1; e = e.parentNode) {
      if (SKIP.test(e.nodeName) || e.namespaceURI === 'http://www.w3.org/2000/svg') return true;
      if (e.classList && (e.classList.contains('mx') || e.classList.contains('no-math') || e.classList.contains('soc-input'))) return true;
    }
    return false;
  }
  var ML = null;
  function render(tex, orig) {
    var sp = document.createElement('span'); sp.className = 'mx'; sp.setAttribute('data-orig', orig); sp.setAttribute('aria-label', orig); sp.setAttribute('role', 'math');
    try { sp.innerHTML = ML.convertLatexToMarkup(tex); } catch (e) { sp.textContent = orig; }
    return sp;
  }
  function flatStr(el) {
    var kids = el.childNodes, ok = false;
    for (var i = 0; i < kids.length; i++) { var n = kids[i]; if (n.nodeType === 3) continue; if (n.nodeType === 1 && /^(SUP|SUB)$/.test(n.nodeName) && n.children.length === 0) { ok = true; continue; } return null; }
    if (!ok) return null;
    var s = '';
    for (i = 0; i < kids.length; i++) { n = kids[i]; s += n.nodeType === 3 ? n.nodeValue : (n.nodeName === 'SUP' ? '\uE000' + n.textContent + '\uE001' : '\uE002' + n.textContent + '\uE003'); }
    return s;
  }
  function richText(s) { // κείμενο με δείκτες -> κόμβοι με <sup>/<sub>
    var frag = document.createDocumentFragment(), re = /\uE000([^\uE001]*)\uE001|\uE002([^\uE003]*)\uE003/g, p = 0, m;
    while ((m = re.exec(s))) { if (m.index > p) frag.appendChild(document.createTextNode(s.slice(p, m.index))); var e = document.createElement(m[1] != null ? 'sup' : 'sub'); e.textContent = m[1] != null ? m[1] : m[2]; frag.appendChild(e); p = re.lastIndex; }
    if (p < s.length) frag.appendChild(document.createTextNode(s.slice(p)));
    return frag;
  }
  function fixFrac(s) { return s.replace(/\uE000([^\uE001]*)\uE001\u2044\uE002([^\uE003]*)\uE003/g, function (m, a, b) { return (/^\w+$/.test(a) ? a : '(' + a + ')') + '/' + (/^\w+$/.test(b) ? b : '(' + b + ')'); }).replace(/\u2044/g, '/'); }
  function plainOf(s) { return s.replace(/\uE000([^\uE001]*)\uE001/g, '^$1').replace(/\uE002([^\uE003]*)\uE003/g, '_$1'); }
  var PRE0 = 0;
  var PRE = { 'Â': 'Α', 'Ê': 'Ε', 'Î': 'Ι', 'Ô': 'Ο', 'Û': 'U', 'â': 'a', 'ê': 'e', 'î': 'i', 'ô': 'o', 'û': 'u' };
  function convertStr(s) { // επιστρέφει fragment ή null
    if (!s || !/[\u20D7ÂÊÔ=<>≤≥≠≈√·×±²³ⁿ\/⊥∥∞→^\u0304\u0302\u2044\uE000\uE002]/.test(s)) return null;
    var s2 = fixFrac(s), segs = segments(s2); if (!segs.length) return null;
    var frag = document.createDocumentFragment(), pos = 0;
    segs.forEach(function (g) {
      if (g[0] > pos) frag.appendChild(richText(s2.slice(pos, g[0])));
      frag.appendChild(render(toTex(g[2]), plainOf(g[2])));
      pos = g[1];
    });
    if (pos < s2.length) frag.appendChild(richText(s2.slice(pos)));
    return frag;
  }
  function doText(node) {
    var f = convertStr(node.nodeValue); if (f) node.parentNode.replaceChild(f, node);
  }
  function doFlat(el) {
    var s = flatStr(el);
    if (s == null) return doRuns(el);
    var f = convertStr(s); if (!f) return true;
    while (el.firstChild) el.removeChild(el.firstChild); el.appendChild(f); return true;
  }
  function isRun(n) { return n.nodeType === 3 || (n.nodeType === 1 && /^(SUP|SUB)$/.test(n.nodeName) && n.children.length === 0); }
  function doRuns(el) { // στοιχεία με μεικτό περιεχόμενο: κάθε συνεχόμενη σειρά κειμένου και δεικτών μετατρέπεται χωριστά
    var kids = [].slice.call(el.childNodes), run = [], any = false;
    function flush() {
      if (run.length && run.some(function (n) { return n.nodeType === 1; })) {
        var str = '';
        run.forEach(function (n) { str += n.nodeType === 3 ? n.nodeValue : (n.nodeName === 'SUP' ? '\uE000' + n.textContent + '\uE001' : '\uE002' + n.textContent + '\uE003'); });
        var f = convertStr(str);
        if (f) { el.insertBefore(f, run[0]); run.forEach(function (n) { el.removeChild(n); }); any = true; }
        else { var rt = richText(str); el.insertBefore(rt, run[0]); run.forEach(function (n) { el.removeChild(n); }); }
      } else run.forEach(function (n) { if (n.nodeType === 3) doText(n); });
      run = [];
    }
    kids.forEach(function (n) { if (isRun(n)) run.push(n); else flush(); });
    flush();
    return true;
  }
  function walk(root) {
    if (!ML || !root) return;
    if (root.nodeType === 3) { if (root.parentNode && !skipEl(root.parentNode)) doText(root); return; }
    if (root.nodeType !== 1 || skipEl(root)) return;
    var els = [root].concat([].slice.call(root.querySelectorAll('*')));
    var flat = [];
    els.forEach(function (e) { if (!skipEl(e) && e.querySelector && e.querySelector(':scope > sup, :scope > sub') && doFlat(e)) flat.push(e); });
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), list = [], n;
    while ((n = tw.nextNode())) if (!skipEl(n.parentNode) && !/^(SUP|SUB)$/.test(n.parentNode.nodeName) && flat.indexOf(n.parentNode) < 0) list.push(n);
    list.forEach(doText);
  }
  window.mxPlain = function (el) {
    if (!el) return '';
    var c = el.cloneNode(true);
    [].slice.call(c.querySelectorAll('.mx')).forEach(function (m) { m.parentNode.replaceChild(document.createTextNode(m.getAttribute('data-orig') || ''), m); });
    return c.textContent;
  };
  window.mxTex = { segments: segments, toTex: toTex, walk: function (r) { walk(r); } };
  // ---------- φόρτωση ----------
  var me = document.currentScript, BASE = me ? me.src.replace(/mathtex\.js.*$/, '') : 'assets/';
  var pending = [], timer = null, obs = null;
  function flush() { timer = null; var p = pending.splice(0); obs.disconnect(); p.forEach(function (n) { if (n.isConnected) walk(n); }); obs.observe(document.body, { childList: true, subtree: true, characterData: true }); }
  function start() {
    ML = window.MathLive; if (!ML) return;
    document.documentElement.classList.add('mx-on');
    try { var d = document.createElement('div'); d.style.cssText = 'position:absolute;left:-9999px;top:0'; d.textContent = '\\(x^2\\)'; document.body.appendChild(d); ML.renderMathInElement(d); setTimeout(function () { d.remove(); }, 50); } catch (e) { /* */ }
    walk(document.body);
    obs = new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === 'characterData') pending.push(m.target);
        else m.addedNodes.forEach(function (n) { pending.push(n); });
      });
      if (!timer) timer = setTimeout(flush, 0);
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  function load() {
    if (window.MathLive) { setTimeout(start, 0); return; }
    var sc = document.createElement('script'); sc.src = BASE + 'vendor/mathlive/mathlive.min.js';
    sc.onload = function () { try { window.MathfieldElement.soundsDirectory = null; window.MathfieldElement.fontsDirectory = null; } catch (e) { /* */ } setTimeout(start, 0); };
    document.head.appendChild(sc);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(load, 0); }); else setTimeout(load, 0);
})();
