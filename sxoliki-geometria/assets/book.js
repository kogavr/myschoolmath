/* Σχολική Γεωμετρία — κοινά σενάρια: πίνακας περιεχομένων, σημειώσεις, σελιδοδείκτης, εκτύπωση */
(function () {
  var KEY = 'sxoliki-geometria:';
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
