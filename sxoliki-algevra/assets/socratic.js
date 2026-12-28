/* Σχολική Άλγεβρα — υποδείξεις και Σωκρατικός βοηθός για τις ασκήσεις.
   Λειτουργεί τοπικά, χωρίς σύνδεση και χωρίς Τεχνητή Νοημοσύνη: οι ερωτήσεις
   είναι γραμμένες από πριν, μέσα σε κάθε άσκηση (<script type="application/json" class="soc">). */
(function () {
  var BASE = (document.currentScript && document.currentScript.src || '').replace(/socratic\.js.*$/, '');
  var KEY = 'sxoliki-algevra:sol:';
  function sget(k) { try { return localStorage.getItem(KEY + k); } catch (e) { return null; } }
  function sset(k, v) { try { if (v == null) localStorage.removeItem(KEY + k); else localStorage.setItem(KEY + k, v); } catch (e) {} }

  // Φόρτωση του MathLive (τοπικά, μόνο όταν χρειαστεί)
  var mlState = 0, mlQueue = [];
  function withMathLive(cb) {
    if (mlState >= 2) return cb();
    if (window.MathLive && window.MathfieldElement) { try { window.MathfieldElement.soundsDirectory = null; window.MathfieldElement.fontsDirectory = BASE + 'vendor/mathlive/fonts'; } catch (e) {} mlState = 2; return cb(); }
    mlQueue.push(cb);
    if (mlState === 1) return;
    mlState = 1;
    var prev = document.querySelector('script[src*="mathlive.min.js"]');
    if (prev) { var poll = setInterval(function () { if (window.MathLive) { clearInterval(poll); try { window.MathfieldElement.soundsDirectory = null; window.MathfieldElement.fontsDirectory = BASE + 'vendor/mathlive/fonts'; } catch (e) {} mlState = 2; mlQueue.splice(0).forEach(function (f) { f(); }); } }, 50); return; }
    var sc = document.createElement('script');
    sc.src = BASE + 'vendor/mathlive/mathlive.min.js';
    sc.onload = function () {
      try { window.MathfieldElement.soundsDirectory = null; window.MathfieldElement.fontsDirectory = BASE + 'vendor/mathlive/fonts'; } catch (e) {}
      mlState = 2; mlQueue.splice(0).forEach(function (f) { f(); });
    };
    sc.onerror = function () { mlState = 3; mlQueue.splice(0).forEach(function (f) { f(); }); };
    document.head.appendChild(sc);
  }

  var SYMBOLS = [
    ['x²', '#@^{2}', 'Δύναμη'], ['√', '\\sqrt{#0}', 'Τετραγωνική ρίζα'], ['∛', '\\sqrt[3]{#0}', 'Κυβική ρίζα'],
    ['a/b', '\\frac{#@}{#?}', 'Κλάσμα'], ['π', '\\pi', 'π'], ['·', '\\cdot ', 'Επί'],
    ['≠', '\\ne ', 'Διάφορο'], ['≈', '\\approx ', 'Περίπου ίσο'], ['≤', '\\le ', 'Μικρότερο ή ίσο'], ['≥', '\\ge ', 'Μεγαλύτερο ή ίσο'],
    ['°', '^{\\circ}', 'Μοίρες'], ['∠', '\\angle ', 'Γωνία'], ['△', '\\triangle ', 'Τρίγωνο'], ['AB̅', '\\overline{#0}', 'Ευθύγραμμο τμήμα'],
    ['⊥', '\\perp ', 'Κάθετη'], ['∥', '\\parallel ', 'Παράλληλη'], ['≅', '\\cong ', 'Ίσα σχήματα'], ['∼', '\\sim ', 'Όμοια'],
    ['⇒', '\\Rightarrow ', 'Άρα'], ['⇔', '\\Leftrightarrow ', 'Ισοδύναμα']
  ];

  // Ο editor «Η λύση μου»
  function solutionEditor(li, key) {
    var btn = el('button', 'tool-btn sol-btn', 'Η λύση μου ✎'); btn.type = 'button';
    var panel = el('div', 'sol-panel'); panel.hidden = true;
    var note = el('div', 'sol-note no-print', 'Γράψε τη λύση σου σε γραμμές: κείμενο για τις εξηγήσεις, εξισώσεις για τους υπολογισμούς (Enter = νέα γραμμή εξίσωσης). Αποθηκεύεται αυτόματα σε αυτόν τον υπολογιστή.');
    var tools = el('div', 'sol-tools no-print');
    var rows = el('div', 'sol-rows');
    var actions = el('div', 'sol-actions no-print');
    panel.appendChild(note); panel.appendChild(tools); panel.appendChild(rows); panel.appendChild(actions);
    var lastMf = null, built = false, saveT;

    function data() {
      return Array.prototype.map.call(rows.children, function (r) {
        var mf = r.querySelector('math-field'), ta = r.querySelector('textarea');
        return mf ? { t: 'm', v: mf.value } : { t: r.classList.contains('math') ? 'm' : 't', v: ta ? ta.value : '' };
      }).filter(function (x) { return x.v && x.v.trim(); });
    }
    function save() {
      clearTimeout(saveT);
      saveT = setTimeout(function () {
        var d = data(); sset(key, d.length ? JSON.stringify(d) : null);
        btn.classList.toggle('has', d.length > 0);
      }, 300);
    }
    function addRow(type, value, focus) {
      var r = el('div', 'sol-row ' + (type === 'm' ? 'math' : 'text'));
      r.appendChild(el('span', 'sol-tag no-print', type === 'm' ? 'ƒx' : 'Aa'));
      if (type === 'm' && window.MathfieldElement) {
        var mf = new window.MathfieldElement();
        mf.value = value || '';
        mf.setAttribute('math-virtual-keyboard-policy', 'auto');
        mf.addEventListener('input', save);
        mf.addEventListener('focus', function () { lastMf = mf; });
        mf.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') { e.preventDefault(); addRow('m', '', true); save(); }
        });
        r.appendChild(mf);
        lastMf = mf;
        if (focus) setTimeout(function () { mf.focus(); }, 0);
      } else {
        var ta = el('textarea'); ta.rows = 1; ta.value = value || '';
        ta.placeholder = type === 'm' ? 'Εξίσωση (π.χ. 5^2 + 12^2 = 13^2)' : 'Εξήγηση…';
        function grow() { ta.style.height = 'auto'; ta.style.height = (ta.scrollHeight + 2) + 'px'; }
        ta.addEventListener('input', function () { grow(); save(); });
        r.appendChild(ta);
        setTimeout(grow, 0);
        if (focus) setTimeout(function () { ta.focus(); }, 0);
      }
      var del = el('button', 'sol-del no-print', '✕'); del.type = 'button'; del.title = 'Διαγραφή γραμμής';
      del.addEventListener('click', function () { r.remove(); save(); });
      r.appendChild(del);
      rows.appendChild(r);
    }
    function build() {
      built = true;
      SYMBOLS.forEach(function (sy) {
        var b = el('button', 'sym-btn', sy[0]); b.type = 'button'; b.title = sy[2];
        b.addEventListener('mousedown', function (e) { e.preventDefault(); });
        b.addEventListener('click', function () {
          if (!lastMf || !lastMf.isConnected) addRow('m', '', false);
          if (lastMf && lastMf.insert) {
            lastMf.focus();
            lastMf.insert(sy[1], { insertionMode: 'replaceSelection', selectionMode: 'placeholder', format: 'latex' });
            save();
          }
        });
        tools.appendChild(b);
      });
      if (!window.MathfieldElement) tools.hidden = true;
      var addM = el('button', 'tool-btn', '+ Εξίσωση'); addM.type = 'button';
      var addT = el('button', 'tool-btn', '+ Κείμενο'); addT.type = 'button';
      var cp = el('button', 'tool-btn', 'Αντιγραφή λύσης'); cp.type = 'button';
      cp.title = 'Αντιγράφει τη λύση ως κείμενο (οι εξισώσεις σε LaTeX)';
      var clr = el('button', 'link-btn', 'Καθαρισμός'); clr.type = 'button';
      addM.addEventListener('click', function () { addRow('m', '', true); });
      addT.addEventListener('click', function () { addRow('t', '', true); });
      cp.addEventListener('click', function () { copyText(li._solutionText() || '(κενή λύση)', cp); });
      clr.addEventListener('click', function () {
        if (!data().length || window.confirm('Να σβηστεί όλη η λύση;')) { rows.innerHTML = ''; addRow('t', '', false); addRow('m', '', false); save(); }
      });
      actions.appendChild(addM); actions.appendChild(addT); actions.appendChild(cp); actions.appendChild(clr);
      var saved = null; try { saved = JSON.parse(sget(key) || 'null'); } catch (e) {}
      if (saved && saved.length) saved.forEach(function (x) { addRow(x.t, x.v, false); });
      else { addRow('t', '', false); addRow('m', '', false); }
    }
    li._solutionText = function () {
      var d = built ? data() : (function () { try { return JSON.parse(sget(key) || '[]'); } catch (e) { return []; } })();
      return d.map(function (x) { return x.t === 'm' ? '$' + x.v + '$' : x.v; }).join('\n');
    };
    btn.classList.toggle('has', !!sget(key));
    btn.addEventListener('click', function () {
      panel.hidden = !panel.hidden;
      btn.classList.toggle('on', !panel.hidden);
      if (!panel.hidden && !built) withMathLive(build);
    });
    return { btn: btn, panel: panel };
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) { if (/<su[bp]>/.test(text)) e.innerHTML = text; else e.textContent = text; }
    return e;
  }

  // Μετατρέπει την απάντηση του μαθητή σε αριθμό: δέχεται 10,5 · 3/4 · 5√2 · √50 · 2π · 9^2
  function parseNum(s) {
    s = String(s).trim().replace(/\s+/g, '').replace(/,/g, '.').replace(/[·×]/g, '*').replace(/−/g, '-').replace(/²/g, '^2');
    if (!s) return NaN;
    s = s.replace(/√\(([^()]+)\)/g, 'Math.sqrt($1)').replace(/√([0-9.]+)/g, 'Math.sqrt($1)');
    s = s.replace(/([0-9.)])(?=(Math|π|\())/g, '$1*').replace(/π/g, 'Math.PI').replace(/\^/g, '**');
    if (!/^([0-9.+\-*/()]|Math\.sqrt|Math\.PI)+$/.test(s)) return NaN;
    try { var v = Function('"use strict";return (' + s + ')')(); return typeof v === 'number' && isFinite(v) ? v : NaN; }
    catch (e) { return NaN; }
  }
  function close(a, b, tol) { return Math.abs(a - b) <= (tol != null ? tol : Math.max(1e-6, Math.abs(b) * 0.005)); }


  function copyText(text, btn) {
    function done() { var t = btn.textContent; btn.textContent = 'Αντιγράφηκε ✓'; btn.classList.add('copied');
      setTimeout(function () { btn.textContent = t; btn.classList.remove('copied'); }, 1600); }
    function fallback() {
      var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { window.prompt('Αντίγραψε το κείμενο:', text); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
  }

  function setup(li) {
    var node = li.querySelector('script.soc');
    if (!node) return;
    var data;
    try { data = JSON.parse(node.textContent); } catch (e) { return; }

    var bar = el('div', 'ex-tools no-print');
    li.appendChild(bar);
    var secEl = li.closest('section.unit');
    var exIdx = Array.prototype.indexOf.call(li.parentNode.children, li) + 1;
    var solKey = (document.body.getAttribute('data-page') || 'p') + '#' + (secEl ? secEl.id : '') + '#' + exIdx;
    var sol = solutionEditor(li, solKey);

    // ---- Υποδείξεις: εμφανίζονται μία-μία ----
    if (data.hints && data.hints.length) {
      var hintBtn = el('button', 'tool-btn'); hintBtn.type = 'button';
      var hintBox = el('ol', 'hint-list');
      var shown = 0;
      function label() {
        hintBtn.textContent = shown < data.hints.length
          ? 'Υπόδειξη (' + shown + '/' + data.hints.length + ')'
          : 'Όλες οι υποδείξεις (' + shown + '/' + data.hints.length + ')';
        hintBtn.disabled = shown >= data.hints.length;
      }
      hintBtn.addEventListener('click', function () {
        if (shown >= data.hints.length) return;
        hintBox.appendChild(el('li', null, data.hints[shown])); shown++; label();
      });
      label();
      bar.appendChild(hintBtn);
      li.appendChild(hintBox);
    }

    // ---- Prompt ΤΝ για αξιολόγηση της λύσης μου ----
    var sec = li.closest('section.unit'), secTitle = sec ? sec.querySelector('h2').textContent.trim() : '';
    var exText = Array.prototype.filter.call(li.childNodes, function (n) {
      return n.nodeType === 3 || (n.nodeType === 1 && !/^(SCRIPT|DIV|OL)$/.test(n.tagName));
    }).map(function (n) { return n.nodeType === 1 && n.classList.contains('mx') ? n.getAttribute('data-orig') : (n.nodeType === 1 && window.mxPlain ? window.mxPlain(n) : n.textContent); }).join('').replace(/\s+/g, ' ').trim();
    var aiBtn = el('button', 'tool-btn', 'Prompt ΤΝ: έλεγξε τη λύση μου'); aiBtn.type = 'button';
    aiBtn.title = 'Αντιγράφει ένα έτοιμο prompt για να ζητήσεις από μια ΤΝ να αξιολογήσει τη λύση σου χωρίς να σου τη δώσει';
    aiBtn.addEventListener('click', function () {
      copyText('Είμαι μαθητής και λύνω μια άσκηση Γεωμετρίας από την ενότητα «' + secTitle + '».\n' +
        'Μη μου δώσεις τη λύση. Έλεγξε τη λύση μου βήμα-βήμα: πες μου τι είναι σωστό, σε ποιο βήμα υπάρχει λάθος ή κενό στην αιτιολόγηση, ' +
        'και κάνε μου μία καθοδηγητική ερώτηση για να το διορθώσω μόνος μου. Στο τέλος βαθμολόγησε τη λύση μου (σωστή / μερικώς σωστή / λανθασμένη).\n\n' +
        'Άσκηση: ' + exText + '\n\nΗ λύση μου (οι εξισώσεις σε LaTeX):\n' + (li._solutionText() || '[γράψε εδώ τη λύση σου]'), aiBtn);
    });

    // ---- Σωκρατικός βοηθός ----
    if (data.steps && data.steps.length) {
      var socBtn = el('button', 'tool-btn soc-btn', 'Σωκρατικός βοηθός'); socBtn.type = 'button';
      bar.appendChild(socBtn);
      var panel = el('div', 'soc-panel no-print'); panel.hidden = true;
      li.appendChild(panel);
      var log = el('div', 'soc-log'), input = el('div', 'soc-input');
      var foot = el('div', 'soc-foot');
      var restart = el('button', 'link-btn', 'Ξεκίνα από την αρχή'); restart.type = 'button';
      foot.appendChild(restart);
      panel.appendChild(log); panel.appendChild(input); panel.appendChild(foot);
      var idx = 0, tries = 0;

      function say(text, who) {
        var b = el('div', 'bubble ' + (who || 'tutor'));
        if (who !== 'me') b.appendChild(el('span', 'who', who === 'ok' ? 'Σωκράτης ✓' : 'Σωκράτης'));
        b.appendChild(document.createTextNode(text));
        log.appendChild(b); log.scrollTop = log.scrollHeight;
      }
      function next() {
        idx++; tries = 0;
        if (idx < data.steps.length) ask(); else finish();
      }
      function finish() {
        input.innerHTML = '';
        say(data._doneSaid ? 'Τώρα γράψε τη λύση με δικά σου λόγια στο τετράδιό σου.' : data.done || 'Τα κατάφερες! Τώρα γράψε τη λύση με δικά σου λόγια στο τετράδιό σου.', 'ok');
      }
      function reveal(st) {
        var t = st.show || (st.type === 'num' ? 'Η απάντηση είναι ' + String(st.answer).replace('.', ',') + '.' : '');
        if (t) say(t);
        next();
      }
      function norm(st) {
        if (st.type === 'num' && st.answer == null && st.a != null) { st.answer = st.a; if (st.fb && !st.ok) st.ok = 'Σωστά! ' + st.fb; if (st.fb && !st.show) st.show = 'Η απάντηση είναι ' + String(st.a).replace('.', ',') + '. ' + st.fb; }
        if (st.type === 'choice' && !st.options && st.opts) st.options = st.opts.map(function (t, i) { return i === st.a ? { t: t, ok: true, fb: st.fb ? 'Σωστά! ' + st.fb : null } : { t: t }; });
        if (st.type === 'open' && !st.model) { st.model = data.done || 'Σύγκρινε την απάντησή σου με τις «Απαντήσεις».'; if (data.done) data._doneSaid = true; }
        return st;
      }
      function ask() {
        var st = norm(data.steps[idx]);
        say(st.q);
        input.innerHTML = '';
        if (st.type === 'choice') {
          st.options.forEach(function (o) {
            var b = el('button', 'opt-btn', o.t); b.type = 'button';
            b.addEventListener('click', function () {
              say(o.t, 'me');
              if (o.ok) { say(o.fb || 'Σωστά!', 'ok'); next(); }
              else { b.disabled = true; say(o.fb || 'Όχι ακριβώς. Ξανασκέψου το.'); }
            });
            input.appendChild(b);
          });
        } else if (st.type === 'open') {
          var ta = el('textarea'); ta.rows = 2; ta.placeholder = 'Γράψε τη σκέψη σου…';
          var go = el('button', 'tool-btn', 'Σύγκρινε με μια ενδεικτική απάντηση'); go.type = 'button';
          go.addEventListener('click', function () {
            if (ta.value.trim()) say(ta.value.trim(), 'me');
            say(st.model, 'ok'); next();
          });
          input.appendChild(ta); input.appendChild(go);
        } else { // num
          var inp = el('input'); inp.type = 'text'; inp.inputMode = 'decimal';
          inp.placeholder = st.unit ? 'Απάντηση (' + st.unit + ')' : 'Απάντηση';
          var ok = el('button', 'tool-btn', 'Έλεγχος'); ok.type = 'button';
          var show = el('button', 'link-btn', 'Δείξε μου'); show.type = 'button'; show.hidden = true;
          function check() {
            var raw = inp.value; if (!raw.trim()) return;
            var v = parseNum(raw);
            say(raw, 'me'); inp.value = '';
            if (isNaN(v)) { say('Δεν κατάλαβα τον αριθμό. Γράψε π.χ. 10,5 ή 3/4 ή √50.'); return; }
            if (close(v, st.answer, st.tol)) { say(st.ok || 'Σωστά!', 'ok'); next(); return; }
            tries++;
            var trap = (st.traps || []).filter(function (t) { return close(v, t.value, t.tol); })[0];
            say(trap ? trap.fb : (tries === 1 ? (st.help || 'Όχι ακόμη. Ξαναδές τι ακριβώς ζητείται.') : (st.help2 || st.help || 'Ξαναπροσπάθησε βήμα-βήμα.')));
            if (tries >= 2) show.hidden = false;
          }
          ok.addEventListener('click', check);
          inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); check(); } });
          show.addEventListener('click', function () { reveal(st); });
          input.appendChild(inp); input.appendChild(ok); input.appendChild(show);
          setTimeout(function () { inp.focus(); }, 0);
        }
      }
      function start() {
        log.innerHTML = ''; idx = 0; tries = 0;
        say(data.intro || 'Ας το λύσουμε μαζί, με ερωτήσεις. Δεν θα σου πω την απάντηση: θα τη βρεις εσύ.');
        ask();
      }
      restart.addEventListener('click', start);
      socBtn.addEventListener('click', function () {
        panel.hidden = !panel.hidden;
        socBtn.classList.toggle('on', !panel.hidden);
        if (!panel.hidden && !log.childNodes.length) start();
      });
    }
    bar.appendChild(aiBtn);
    bar.insertBefore(sol.btn, bar.firstChild);
    bar.parentNode.insertBefore(sol.panel, bar.nextSibling);
  }

  function setupPrompts(box) {
    box.querySelectorAll('.prompt').forEach(function (p) {
      var b = el('button', 'tool-btn', 'Αντιγραφή'); b.type = 'button';
      b.addEventListener('click', function () { copyText((window.mxPlain ? window.mxPlain(p.querySelector('p')) : p.querySelector('p').textContent).trim(), b); });
      p.appendChild(b);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.ai-prompts').forEach(setupPrompts);
    document.querySelectorAll('li.ex').forEach(setup);
  });
})();
