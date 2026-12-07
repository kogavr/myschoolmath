/* Κουμπί επιστροφής για τις σελίδες των εφαρμογών, των οδηγιών και των οδηγών.
   Στρογγυλό κουμπί ⌂ κάτω αριστερά. Ανοίγει δύο συνδέσμους: προς την αρχική σελίδα του site («Οι Εφαρμογές μου»)
   και προς τον κατάλογο «Μαθηματικές εφαρμογές». Η διαδρομή έρχεται από το data-root της ετικέτας script
   (π.χ. "../../" από το efarmoges/<fakelos>/). */
(function () {
  'use strict';
  if (document.getElementById('epi')) return;
  var ME = document.currentScript || document.querySelector('script[src*="epistrofi.js"]');
  var ROOT = (ME && ME.getAttribute('data-root')) || './';
  var css = '#epi{position:fixed;left:14px;bottom:14px;z-index:2147482000;font:600 14px/1.2 "Segoe UI",system-ui,Arial,sans-serif}' +
    '#epi button{width:46px;height:46px;border-radius:50%;border:0;background:#17463f;color:#fff;font-size:22px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.3)}' +
    '#epi button:hover,#epi button:focus-visible{background:#e9b949;color:#17463f;outline:none}' +
    '#epi nav{display:none;position:absolute;left:0;bottom:56px;min-width:215px;background:#fff;border:1px solid #cfd9d6;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.28);padding:6px}' +
    '#epi.open nav{display:block}' +
    '#epi nav a{display:block;padding:9px 12px;border-radius:8px;color:#17463f;text-decoration:none;white-space:nowrap}' +
    '#epi nav a:hover,#epi nav a:focus-visible{background:#e4f0ee;outline:none}' +
    '@media print{#epi{display:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var box = document.createElement('div'); box.id = 'epi';
  box.innerHTML = '<button type="button" id="epiB" aria-haspopup="true" aria-expanded="false" aria-label="Επιστροφή στην αρχική" title="Επιστροφή στην αρχική">⌂</button>' +
    '<nav aria-label="Επιστροφή"><a href="' + ROOT + '../index.html">← Οι εφαρμογές μου</a><a href="' + ROOT + 'index.html">Μαθηματικές εφαρμογές</a></nav>';
  document.body.appendChild(box);
  var b = box.querySelector('button');
  function set(o) { box.classList.toggle('open', o); b.setAttribute('aria-expanded', String(o)); }
  b.addEventListener('click', function (e) { e.stopPropagation(); set(!box.classList.contains('open')); });
  document.addEventListener('click', function (e) { if (!box.contains(e.target)) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();
