/* Σχολικά Στοχαστικά Μαθηματικά — κοινά σενάρια: πίνακας περιεχομένων, σημειώσεις, σελιδοδείκτης, εκτύπωση */
(function () {
  var KEY = 'sxolika-stoxastika:';
  function get(k) { try { return localStorage.getItem(KEY + k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(KEY + k, v); } catch (e) {} }

  // Εκτύπωση: ανοίγουν όλες οι απαντήσεις/σημειώσεις εκπαιδευτικού
  var openedForPrint = [];
  window.addEventListener('beforeprint', function () {
    document.querySelectorAll('details:not([open])').forEach(function (d) {
      if (!d.classList.contains('notes')) { d.open = true; openedForPrint.push(d); }
    });
  });
  window.addEventListener('afterprint', function () {
    openedForPrint.forEach(function (d) { d.open = false; }); openedForPrint = [];
  });

  document.addEventListener('DOMContentLoaded', function () {
    // Κουμπιά κεφαλίδας
    var pb = document.getElementById('btn-print');
    if (pb) pb.addEventListener('click', function () { window.print(); });

    var tb = document.getElementById('btn-teacher');
    if (tb) {
      var hidden = get('hideTeacher') === '1';
      function applyT() {
        document.body.classList.toggle('hide-teacher', hidden);
        tb.textContent = hidden ? 'Εμφάνιση οδηγιών εκπαιδευτικού' : 'Απόκρυψη οδηγιών εκπαιδευτικού';
      }
      applyT();
      tb.addEventListener('click', function () { hidden = !hidden; set('hideTeacher', hidden ? '1' : '0'); applyT(); });
    }

    // Ενεργή ενότητα στον πίνακα περιεχομένων + σελιδοδείκτης
    var page = document.body.getAttribute('data-page');
    var links = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
    var targets = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
    function onScroll() {
      var cur = null;
      targets.forEach(function (t, i) { if (t && t.getBoundingClientRect().top < 120) cur = i; });
      links.forEach(function (a, i) { a.classList.toggle('active', i === cur); });
      if (page && cur !== null && targets[cur]) {
        set('last', JSON.stringify({ page: document.body.getAttribute('data-file') || page, id: targets[cur].id, title: links[cur].textContent.trim() }));
      }
    }
    if (links.length) { window.addEventListener('scroll', onScroll, { passive: true }); onScroll(); }

    // Σημειώσεις ανά ενότητα
    document.querySelectorAll('section.unit[data-notes]').forEach(function (sec) {
      var id = (page || 'p') + '#' + sec.id;
      var wrap = document.createElement('details');
      wrap.className = 'notes';
      wrap.innerHTML = '<summary>Οι σημειώσεις μου για την ενότητα</summary>' +
        '<textarea aria-label="Σημειώσεις"></textarea><div class="saved"></div>';
      sec.appendChild(wrap);
      var ta = wrap.querySelector('textarea'), st = wrap.querySelector('.saved');
      ta.value = get('note:' + id) || '';
      if (ta.value) wrap.open = true;
      var t;
      ta.addEventListener('input', function () {
        clearTimeout(t);
        t = setTimeout(function () { set('note:' + id, ta.value); st.textContent = 'Αποθηκεύτηκε σε αυτόν τον υπολογιστή.'; }, 400);
      });
    });


    // ---------- Σελιδοδείκτες (πολλοί, με όνομα θέσης) ----------
    (function () {
      var inCh = /\/Chapters\//.test(location.pathname) || !!document.body.getAttribute('data-file') || !!document.body.getAttribute('data-page');
      var base = inCh ? '' : 'Chapters/';
      function load() { try { return JSON.parse(get('bookmarks') || '[]'); } catch (e) { return []; } }
      function save(b) { set('bookmarks', JSON.stringify(b)); }
      function here() {
        var file = document.body.getAttribute('data-file') || (location.pathname.split('/').pop() || '');
        var h1 = document.querySelector('main h1, h1'); var t1 = h1 ? h1.textContent.trim() : document.title.replace(/\s*·\s*Σχολικά Στοχαστικά Μαθηματικά\s*$/, '');
        var best = null;
        var sub = '';
        document.querySelectorAll('.toc a[href^="#"]').forEach(function (a) { var t = document.getElementById(a.getAttribute('href').slice(1)); if (t && t.getBoundingClientRect().top < 140) { best = t; sub = a.textContent.trim(); } });
        return { file: file, id: best ? best.id : '', title: t1 + (sub && sub !== t1 ? ' › ' + sub : ''), t: Date.now() };
      }
      var panel = document.createElement('div');
      panel.className = 'bm-panel'; panel.hidden = true;
      document.body.appendChild(panel);
      function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
      function render() {
        var b = load();
        panel.innerHTML = '<div class="bm-head"><b>🔖 Οι σελιδοδείκτες μου</b><button type="button" class="bm-x" aria-label="Κλείσιμο">✕</button></div>' +
          (inCh ? '<button type="button" class="bm-add">＋ Σελιδοδείκτης σε αυτό το σημείο</button>' : '') +
          (b.length ? '<ol>' + b.map(function (m, i) {
            return '<li><a href="' + base + esc(m.file) + (m.id ? '#' + esc(m.id) : '') + '">' + esc(m.title) + '</a>' +
              '<button type="button" class="bm-del" data-i="' + i + '" title="Διαγραφή">✕</button></li>'; }).join('') + '</ol>'
            : '<p class="bm-empty">Δεν υπάρχουν ακόμη σελιδοδείκτες. Σε οποιαδήποτε σελίδα του βιβλίου πάτα «🔖 Σελιδοδείκτης» για να κρατήσεις το σημείο όπου διαβάζεις.</p>') +
          '<p class="bm-note">Αποθηκεύονται σε αυτόν τον υπολογιστή και φυλλομετρητή.</p>';
        panel.querySelector('.bm-x').onclick = function () { panel.hidden = true; };
        var add = panel.querySelector('.bm-add');
        if (add) add.onclick = function () {
          var m = here(), b2 = load().filter(function (x) { return !(x.file === m.file && x.id === m.id); });
          b2.unshift(m); save(b2.slice(0, 30)); render();
          add = panel.querySelector('.bm-add'); if (add) { add.textContent = '✓ Ο σελιδοδείκτης μπήκε'; }
        };
        panel.querySelectorAll('.bm-del').forEach(function (x) { x.onclick = function () { var b2 = load(); b2.splice(+x.dataset.i, 1); save(b2); render(); }; });
      }
      var top = document.querySelector('header.topbar');
      if (top) {
        var btn = document.createElement('button'); btn.type = 'button'; btn.id = 'btn-bookmark'; btn.textContent = '🔖 Σελιδοδείκτης';
        btn.title = 'Βάλε σελιδοδείκτη ή δες τους σελιδοδείκτες σου';
        var pr = document.getElementById('btn-print');
        if (pr) top.insertBefore(btn, pr); else top.appendChild(btn);
        btn.addEventListener('click', function () { render(); panel.hidden = !panel.hidden; });
      }
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') panel.hidden = true; });
      // στο εξώφυλλο: λίστα σελιδοδεικτών κάτω από τη «Συνέχεια ανάγνωσης»
      var resume = document.getElementById('resume');
      var bms = load();
      if (resume && bms.length) {
        var box = document.createElement('div'); box.className = 'bm-index';
        box.innerHTML = '<b>🔖 Οι σελιδοδείκτες μου:</b> ' + bms.slice(0, 8).map(function (m) {
          return '<a href="Chapters/' + esc(m.file) + (m.id ? '#' + esc(m.id) : '') + '">' + esc(m.title) + '</a>'; }).join(' · ');
        resume.parentNode.insertBefore(box, resume.nextSibling);
      }
    })();

    // Συνέχεια ανάγνωσης στο index
    var res = document.getElementById('resume');
    if (res) {
      var last = null;
      try { last = JSON.parse(get('last') || 'null'); } catch (e) {}
      if (last && last.page) {
        res.innerHTML = 'Συνέχισε από εκεί που σταμάτησες: <a href="Chapters/' + last.page + '#' + last.id + '"></a>';
        res.querySelector('a').textContent = last.title;
      }
    }
  });
})();
