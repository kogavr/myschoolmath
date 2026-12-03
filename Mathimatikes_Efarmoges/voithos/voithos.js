/* Ψηφιακός βοηθός του site «Μαθηματικές εφαρμογές».
   Δουλεύει χωρίς σύνδεση: ψάχνει στις εφαρμογές, στις οδηγίες, στους οδηγούς, σε λεξικό όρων και σε συχνές ερωτήσεις.
   Λειτουργία εκπαιδευτικού (με κωδικό): λύσεις από τους οδηγούς και προαιρετικός βοηθός ΤΝ (Claude) με δικό σας κλειδί. */
(function () {
  'use strict';
  if (window.VOITHOS) return;
  const ME = document.currentScript || document.querySelector('script[data-root][src*="voithos.js"]');
  const ROOT = (ME && ME.dataset.root) || './', APP = (ME && ME.dataset.app) || '', SUB = (ME && ME.dataset.sub) || '';
  const SUBN = { apeirou: '♾️ Το ρολόι του απείρου', fibonacci: '🌀 Το ρολόι Fibonacci' };
  const LS = { get: (k, d) => { try { const v = localStorage.getItem('voithos.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, put: (k, v) => { try { localStorage.setItem('voithos.' + k, JSON.stringify(v)); } catch (e) { } }, del: k => { try { localStorage.removeItem('voithos.' + k); } catch (e) { } } };
  const SS = { get: k => { try { return sessionStorage.getItem('voithos.' + k); } catch (e) { return null; } }, put: (k, v) => { try { v == null ? sessionStorage.removeItem('voithos.' + k) : sessionStorage.setItem('voithos.' + k, v); } catch (e) { } } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ======================= ΚΕΙΜΕΝΟ: ΚΑΝΟΝΙΚΟΠΟΙΗΣΗ, ΘΕΜΑΤΑ ======================= */
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ς/g, 'σ').replace(/[^a-zα-ω0-9]+/g, ' ').trim();
  const STOP = new Set('και το τα η ο οι του τησ των τον την τουσ τισ σε στο στη στην στα στον στουσ στισ για με να που τι πωσ ποιο ποια ποιοσ ποιεσ ποιουσ ειναι ενα ενασ μια μιασ απο θελω θα μου μασ σου κατι εχει εχω υπαρχει υπαρχουν αυτο αυτη αυτοσ αυτα εδω εκει ή η αν δεν μη μην πολυ πιο λιγο ολα ολεσ ολοι κανω κανει μπορω μπορει δωσε δειξε πεσ πεισ βρεσ βρειτε εσυ εγω ειμαι εισαι ηθελα παρακαλω γεια ενω ομωσ οπωσ σαν δυο τρια π χ οτι'.split(' '));
  const ENDS = ['ουσ', 'εισ', 'ων', 'ου', 'εσ', 'οσ', 'ησ', 'ασ', 'ια', 'οι', 'αι', 'ει', 'α', 'η', 'ο', 'ι', 'υ', 'ε', 'σ'];
  const stem = w => { if (/^\d+$/.test(w)) return w; let x = w; for (const e of ENDS) if (x.length - e.length >= 3 && x.endsWith(e)) { x = x.slice(0, -e.length); break; } return x; };
  const toks = s => norm(s).split(' ').filter(w => w && (w.length > 1 || /\d/.test(w)) && !STOP.has(w)).map(stem);
  const lev1 = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0, j = 0, d = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++d > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } } return d + (a.length - i) + (b.length - j) <= 1; };
  const LEVELS = [['Δημοτικό', /δημοτικ|δημοτ|^(α|β|γ|δ|ε|στ)\s*(ταξη|δημ)|νηπιαγ/], ['Γυμνάσιο', /γυμνασι/], ['Λύκειο', /λυκει|πανελλαδικ/]];
  const levelOf = q => { const n = norm(q); for (const [L, r] of LEVELS) if (r.test(n)) return L; return null; };
  const INTENT = {
    def: /^(τι ειναι|τι σημαινει|τι λεμε|τι λεγεται|ορισμο|εξηγησε( μου)?( τι)?|ποια ειναι η εννοια)/,
    rec: /(ποια εφαρμογ|ποιεσ εφαρμογ|προτειν|θελω (κατι|μια|μια εφαρμογ|δραστηριοτ|να μαθω)|ψαχνω|κατι για|δραστηριοτητ(α|εσ) για|για (το|τη|την)? ?(δημοτικ|γυμνασι|λυκει)|ειμαι (μαθητ|δασκαλ|καθηγητ))/,
    how: /^(πωσ|που|μπορω|γινεται|γιατι|τι κανω|οταν)/
  };

  /* ======================= ΓΝΩΣΗ ======================= */
  let K = null, loading = null;
  const loadScript = src => new Promise(res => { const s = document.createElement('script'); s.src = src; s.onload = () => res(true); s.onerror = () => res(false); document.head.appendChild(s); });
  function load() { if (K) return Promise.resolve(K); if (loading) return loading;
    loading = (async () => { if (!window.VOITHOS_GNOSI) await loadScript(ROOT + 'voithos/gnosi.js'); if (!window.APPS) await loadScript(ROOT + 'apps.js'); K = build(window.VOITHOS_GNOSI); return K; })(); return loading; }
  function build(G) { if (!G) return null;
    const apps = (G.apps || []).slice(); (window.APPS || []).forEach(a => { if (a && a.fakelos && !apps.some(x => x.fakelos === a.fakelos)) apps.push(a); });
    const docs = [], df = new Map();
    const add = (type, ref, fields) => { const tf = new Map(); let n = 0; fields.forEach(([txt, w]) => toks(txt).forEach(t => { tf.set(t, Math.max(tf.get(t) || 0, w)); n++; })); docs.push({ type, ref, tf, len: Math.max(n, 1) }); tf.forEach((_, t) => df.set(t, (df.get(t) || 0) + 1)); };
    apps.forEach(a => add('app', a, [[a.titlos, 4], [(a.themata || []).join(' '), 3], [a.perigrafi, 1], [(a.vathmides || []).join(' '), 1]]));
    (G.sec || []).forEach(c => add('sec', c, [[c.t, 2.5], [c.x, 1]]));
    (G.lex || []).forEach(l => add('lex', l, [[l.t, 6], [(l.al || []).join(' '), 4], [l.d, .6]]));
    (G.faq || []).forEach(f => add('faq', f, [[f.q.join(' · '), 4], [f.a, .5]]));
    const appBy = Object.fromEntries(apps.map(a => [a.fakelos, a]));
    return { apps, appBy, docs, df, N: docs.length, vocab: [...df.keys()], G }; }
  function expand(q) { const out = []; toks(q).forEach(t => { const g = []; if (K.df.has(t)) g.push([t, 1]);
      if (t.length >= 4) { const pre = K.vocab.filter(v => v !== t && v.length >= 4 && (v.startsWith(t) || t.startsWith(v)) && Math.abs(v.length - t.length) <= 3); pre.sort((a, b) => K.df.get(b) - K.df.get(a)).slice(0, 4).forEach(v => g.push([v, .8]));
        if (!g.length && t.length >= 5) K.vocab.filter(v => v.length >= 5 && lev1(t, v)).slice(0, 3).forEach(v => g.push([v, .6])); }
      if (g.length) out.push(g); }); return out; }
  function search(q, o = {}) { const Q = expand(q); if (!Q.length) return [];
    const res = []; K.docs.forEach(d => { if (d.type === 'sec' && d.ref.tch && !o.teacher) return; if (o.types && !o.types.includes(d.type)) return; let s = 0, hit = 0;
      Q.forEach(g => { let best = 0; g.forEach(([t, w]) => { const v = d.tf.get(t); if (v) best = Math.max(best, v * w * Math.log(1 + K.N / K.df.get(t))); }); if (best) { s += best; hit++; } }); if (!s) return;
      s *= (hit / Q.length) ** 1.5; if (d.type === 'lex' && hit < Q.length) s *= .3; if (d.type === 'sec') s /= Math.sqrt(1 + d.len / 60); if (o.app && (d.ref.a === o.app || d.ref.fakelos === o.app)) s *= 1.6;
      if (o.level && d.type === 'app') s *= (d.ref.vathmides || []).includes(o.level) ? 1.4 : .2; res.push({ d, s }); });
    return res.sort((a, b) => b.s - a.s); }

  /* ======================= ΠΛΑΙΣΙΟ ΤΗΣ ΣΕΛΙΔΑΣ ======================= */
  const curApp = () => K && APP ? K.appBy[APP] : null;
  function activity() { try { /* εφαρμογές με κοινό κέλυφος: καθολική μεταβλητή S με S.act */
      const s = (typeof S !== 'undefined') ? S : null; if (!s || !s.act || !Array.isArray(s.act.items)) return null; const a = s.act, i = Math.min(+s.ii || 0, a.items.length), it = a.items[i];
      return { title: a.title || '', intro: a.intro || '', i, n: a.items.length, q: it ? it.q || '' : '', done: i >= a.items.length, mine: !!a.mine }; } catch (e) { return null; } }
  const teacher = () => SS.get('teacher') === '1';

  /* ======================= ΑΠΑΝΤΗΣΕΙΣ ======================= */
  const first = s => { const m = String(s || '').match(/^.{20,220}?[.;!](\s|$)/); return m ? m[0].trim() : String(s || '').slice(0, 200); };
  function snippet(x, q) { const T = new Set(expand(q).flat().map(a => a[0])), words = x.split(/\s+/); let at = words.findIndex(w => T.has(stem(norm(w)))); if (at < 0) at = 0; const a = Math.max(0, at - 18), b = Math.min(words.length, a + 55);
    return (a > 0 ? '… ' : '') + words.slice(a, b).map(w => T.has(stem(norm(w))) ? `<mark>${esc(w)}</mark>` : esc(w)).join(' ') + (b < words.length ? ' …' : ''); }
  const appLink = (f, file) => ROOT + 'efarmoges/' + f + '/' + (file || 'efarmogi.html');
  function appCard(a, why) { return `<div class="vth-card vth-app" style="--c:${esc(a.xroma || '#17463f')}"><div class="vth-ah"><span class="vth-ai">${esc(a.eikonidio || '🧮')}</span><div><b>${esc(a.titlos)}</b><small>${esc((a.vathmides || []).join(' · '))}</small></div></div><p>${esc(why || first(a.perigrafi))}</p>
    <div class="vth-row">${a.fakelos === APP ? '<span class="vth-here">εδώ είσαι</span>' : `<button class="vth-b vth-pri" data-open="${esc(a.fakelos)}">▶ Άνοιξε</button>`}${a.odigies ? `<a class="vth-b" href="${esc(appLink(a.fakelos, a.odigies))}" target="_blank" rel="noopener">📄 Οδηγίες</a>` : ''}</div></div>`; }
  function secCard(c, q) { const a = K.appBy[c.a] || { titlos: c.a, eikonidio: '📄' }; return `<div class="vth-card"><div class="vth-src">${esc(a.eikonidio || '📄')} ${esc(a.titlos)} · ${c.s === 'odigos' ? '📘 Οδηγός' : '📄 Οδηγίες'}${c.tch ? ' · <span class="vth-tch">λύσεις</span>' : ''}</div><b>${esc(c.t)}</b><p>${snippet(c.x, q)}</p><a class="vth-more" href="${esc(appLink(c.a, c.f) + (c.id ? '#' + c.id : ''))}" target="_blank" rel="noopener">Διάβασε όλη την ενότητα ↗</a></div>`; }
  function lexCard(l) { const ap = (l.ap || []).map(f => K.appBy[f]).filter(Boolean); return `<div class="vth-card vth-lex"><div class="vth-src">📖 Λεξικό</div><b>${esc(l.t)}</b><p>${esc(l.d)}</p>${ap.length ? `<div class="vth-src">Θα το βρεις σε:</div><div class="vth-row">${ap.map(a => a.fakelos === APP ? `<span class="vth-here">${esc(a.eikonidio)} εδώ</span>` : `<button class="vth-b" data-open="${esc(a.fakelos)}">${esc(a.eikonidio)} ${esc(a.titlos)}</button>`).join('')}</div>` : ''}</div>`; }
  const faqCard = f => `<div class="vth-card"><div class="vth-src">❓ Συχνή ερώτηση</div><p>${esc(f.a)}</p></div>`;
  const chips = L => `<div class="vth-chips">${L.map(c => { const [l, q] = Array.isArray(c) ? c : [c, c]; return `<button class="vth-chip" data-q="${esc(q)}">${esc(l)}</button>`; }).join('')}</div>`;

  function recommend(level, q) { const all = K.apps.filter(a => !level || (a.vathmides || []).includes(level));
    let ranked = q && toks(q).length ? search(q, { types: ['app'], level }).filter(r => !level || (r.d.ref.vathmides || []).includes(level)).map(r => r.d.ref) : []; if (!ranked.length) ranked = all.slice().sort((a, b) => (a.vathmides || []).length - (b.vathmides || []).length);
    return ranked.slice(0, 4); }
  function answer(q) { const t = teacher(), nq = norm(q), level = levelOf(q), act = activity();
    if (/^(πού|που) (ειμαι|βρισκομαι)|^βοηθησε με (εδω|σε αυτο)|κολλησα|δεν (το )?καταλαβαινω (αυτο|την ασκηση)/.test(nq)) return whereAmI();
    if (/λυση (αυτησ |τησ )+δραστηριοτ|λυση εδω|τη λυση|^λυση$/.test(nq) && t) return solutionHere();
    if (/^πωσ δουλευει (αυτη|η εφαρμογη)|^οδηγιεσ (αυτησ|εδω)/.test(nq) && curApp()) return howThisApp();
    if (/^(εξηγησε μου εναν ορο|λεξικο|οροι)$/.test(nq)) return termsHere();
    if (/^(βρεσ μου κατι αλλο|αλλη εφαρμογη|ολεσ οι εφαρμογεσ|(τι|ποιεσ) εφαρμογεσ (εχει|υπαρχουν))/.test(nq)) return `<p>Όλες οι εφαρμογές του site. Διάλεξε μία ή γράψε τι ψάχνεις (π.χ. «κλάσματα», «πιθανότητες στο Λύκειο»).</p>${chips(K.apps.map(a => [a.eikonidio + ' ' + a.titlos, a.titlos]))}`;
    const exact = K.apps.find(a => norm(a.titlos) === nq); if (exact) return appCard(exact) + (exact.fakelos === APP ? howThisApp() : '');
    const R = search(q, { teacher: t, app: APP, level }); const top = R[0];
    const recI = INTENT.rec.test(nq) || (level && R.filter(r => r.d.type === 'app').length) || (level && toks(q).length <= 3);
    if (recI) { const rest = (' ' + nq + ' ').replace(/\s(δημοτικ|γυμνασι|λυκει|ειμαι|μαθητ|δασκαλ|καθηγητ|ψαχνω|θελω|κατι|προτειν|εφαρμογ|ταξη|ταξησ|δραστηριοτ)\S*/g, ' ').replace(/\s(α|β|γ|δ|ε|στ)(?=\s)/g, ' ').trim(), L = recommend(level, rest); if (!L.length) return noHit(q);
      const others = level && !toks(rest).length ? K.apps.filter(a => (a.vathmides || []).includes(level) && !L.includes(a)) : [], lvn = level === 'Δημοτικό' ? 'το Δημοτικό' : level === 'Γυμνάσιο' ? 'το Γυμνάσιο' : 'το Λύκειο';
      return `<p>${level ? `Για ${lvn}` : 'Για αυτό που ψάχνεις'} θα σου πρότεινα:</p>${L.map(a => appCard(a)).join('')}${others.length ? `<p class="vth-mini">Κι άλλες εφαρμογές για ${lvn}:</p>${chips(others.map(a => [a.eikonidio + ' ' + a.titlos, a.titlos]))}` : chips([['Όλες οι εφαρμογές', 'Ποιες εφαρμογές υπάρχουν;']])}`; }
    if (!top || top.s < .9) return noHit(q);
    const defI = INTENT.def.test(nq), lex = R.find(r => r.d.type === 'lex'), faq = R.find(r => r.d.type === 'faq');
    let h = '';
    if (lex && (defI || lex === top || lex.s > top.s * .6)) h += lexCard(lex.d.ref);
    if (faq && (faq === top || faq.s > top.s * .7) && !defI) h += faqCard(faq.d.ref);
    const seen = new Set(), secs = R.filter(r => { if (r.d.type !== 'sec' || r.s <= top.s * .35) return false; const k = r.d.ref.a + '|' + r.d.ref.t; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, h ? 2 : 3); secs.forEach(r => { h += secCard(r.d.ref, q); });
    const apps = R.filter(r => r.d.type === 'app' && r.s > top.s * .5).slice(0, 2); if (apps.length && !defI) h += `<p class="vth-mini">Σχετικές εφαρμογές:</p>` + apps.map(r => appCard(r.d.ref)).join('');
    return h || noHit(q); }
  const noHit = q => `<p>Δεν βρήκα κάτι που να ταιριάζει στο «${esc(q)}». Δοκίμασε με άλλες λέξεις, π.χ. το όνομα μιας έννοιας («κλάσματα», «ανατοκισμός») ή μιας τάξης («Β΄ Γυμνασίου»).</p>${chips(['Ποιες εφαρμογές υπάρχουν;', ['Λεξικό όρων', 'Λεξικό'], 'Δουλεύει χωρίς ίντερνετ;'])}`;
  function whereAmI() { const a = curApp(), act = activity(); if (!a) return `<p>Είσαι στην αρχική σελίδα. Γράψε τι θέλεις να μάθεις και θα σου δείξω εφαρμογές.</p>${chips(['Είμαι μαθητής Δημοτικού', 'Ψάχνω για Γυμνάσιο', 'Ψάχνω για Λύκειο'])}`;
    if (!act) return `<p>Είσαι στην εφαρμογή <b>${esc(a.titlos)}</b>. Δεν μπορώ να δω σε ποια δραστηριότητα βρίσκεσαι εδώ, αλλά οι οδηγίες θα βοηθήσουν.</p>` + howThisApp();
    if (act.done) return `<p>Ολοκλήρωσες τη δραστηριότητα <b>«${esc(act.title)}»</b>. Μπράβο! Διάλεξε την επόμενη από τη λίστα.</p>`;
    const terms = K.G.lex.filter(l => { const T = new Set(toks(act.intro + ' ' + act.q)); return [l.t].concat(l.al || []).some(x => { const xs = toks(x); return xs.length && xs.every(s => T.has(s)); }); }).slice(0, 4);
    let h = `<p>Είσαι στη δραστηριότητα <b>«${esc(act.title)}»</b>, στο στοιχείο ${act.i + 1} από ${act.n}:</p><blockquote class="vth-q">${esc(act.q)}</blockquote>
      <p>Μερικές ιδέες πριν πατήσεις 💡 Βοήθεια:</p><ul class="vth-ul"><li>Ξαναδιάβασε την εισαγωγή πάνω από τις ερωτήσεις: συνήθως κρύβει τα δεδομένα.</li><li>Γράψε σε ένα χαρτί τι ξέρεις και τι ψάχνεις.</li><li>Δοκίμασε με έναν απλό αριθμό και δες αν βγαίνει λογικό.</li></ul>`;
    if (terms.length) h += `<p class="vth-mini">Λέξεις της άσκησης που ίσως χρειαστείς:</p>${terms.map(lexCard).join('')}`;
    h += `<p class="vth-mini">Η 💡 Βοήθεια της εφαρμογής δίνει πιο συγκεκριμένα βήματα· παίρνεις λιγότερους βαθμούς, αλλά μαθαίνεις.</p>`;
    if (teacher()) h += solutionHere(true); return h; }
  function solutionHere(inline) { const a = curApp(), act = activity(); if (!a || !act || act.mine) return inline ? '' : `<p>Δεν βρίσκω λύση εδώ. Οι λύσεις υπάρχουν στον 📘 Οδηγό κάθε εφαρμογής.</p>`;
    const nt = norm(act.title), S1 = K.G.sec.filter(c => c.tch && c.a === APP && norm(c.t).includes(nt));
    if (!S1.length) return inline ? '' : `<p>Δεν βρήκα τη λύση της «${esc(act.title)}» στον οδηγό. Δες την ενότητα «Λύσεις» του <a href="${esc(appLink(APP, a.odigos))}" target="_blank" rel="noopener">📘 Οδηγού</a>.</p>`;
    return `<div class="vth-card vth-sol"><div class="vth-src">👩‍🏫 Λύση από τον οδηγό</div>${S1.map(c => c.x.split(/\s*•\s+/).map((ln, i) => `<p${i ? ' class="vth-li"' : ''}>${esc(ln.replace(/\.\s*$/, '')).replace(/Απάντηση:/g, '<b>Απάντηση:</b>')}</p>`).join('')).join('')}</div>`; }
  function howThisApp() { const a = curApp(); if (!a) return noHit('');
    const S1 = K.G.sec.filter(c => c.a === APP && c.s === 'odigies' && !c.tch && (SUB ? c.f === 'lykeio/odigies-' + SUB + '.html' : !c.f.startsWith('lykeio'))).slice(0, 3);
    return `<p><b>${SUB ? esc(SUBN[SUB]) : esc(a.eikonidio + ' ' + a.titlos)}</b>${SUB ? ', μέρος του μαθηματικού ρολογιού.' : ': ' + esc(first(a.perigrafi))}</p>${S1.map(c => secCard(c, c.t)).join('')}<div class="vth-row"><a class="vth-b" href="${esc(appLink(APP, SUB ? 'lykeio/odigies-' + SUB + '.html' : a.odigies))}" target="_blank" rel="noopener">📄 Όλες οι οδηγίες</a>${a.odigos ? `<a class="vth-b" href="${esc(appLink(APP, a.odigos))}" target="_blank" rel="noopener">📘 Οδηγός</a>` : ''}</div>`; }
  function termsHere() { const L = K.G.lex.filter(l => !APP || (l.ap || []).includes(APP)); const T = (L.length ? L : K.G.lex).slice(0, 24);
    return `<p>${APP && L.length ? 'Όροι που συναντάς σε αυτή την εφαρμογή' : 'Μερικοί όροι του λεξικού'}. Πάτα έναν:</p>${chips(T.map(l => [l.t, 'Τι είναι ' + l.t + ';']))}`; }

  /* ======================= ΒΟΗΘΟΣ ΤΝ (εκπαιδευτικοί) ======================= */
  const AI = () => LS.get('ai', { key: '', model: 'claude-sonnet-5-5', proxy: '', max: 1200 });
  const MODELS = [['claude-sonnet-5-5', 'Claude Sonnet 5.5 (ισορροπημένο)'], ['claude-haiku-5-5', 'Claude Haiku 5.5 (γρήγορο, φθηνό)'], ['claude-opus-5-5', 'Claude Opus 5.5 (το πιο ικανό)']];
  let aiHist = (() => { try { return JSON.parse(SS.get('aihist') || '[]'); } catch (e) { return []; } })();
  function aiContext(q) { const a = curApp(), act = activity(), R = search(q, { teacher: true, app: APP }).filter(r => r.d.type === 'sec').slice(0, 6);
    let c = 'ΕΦΑΡΜΟΓΕΣ ΤΟΥ SITE:\n' + K.apps.map(x => `- ${x.titlos} (${(x.vathmides || []).join(', ')}): ${(x.themata || []).join(', ')}`).join('\n');
    if (a) c += `\n\nΤΡΕΧΟΥΣΑ ΕΦΑΡΜΟΓΗ: ${a.titlos}. ${a.perigrafi || ''}`;
    if (act) { c += `\nΤΡΕΧΟΥΣΑ ΔΡΑΣΤΗΡΙΟΤΗΤΑ: «${act.title}». Εισαγωγή: ${act.intro}\nΤρέχον στοιχείο (${act.i + 1}/${act.n}): ${act.q}`; const nt = norm(act.title); K.G.sec.filter(s => s.tch && s.a === APP && norm(s.t).includes(nt)).forEach(s => { c += `\nΛΥΣΕΙΣ ΑΠΟ ΤΟΝ ΟΔΗΓΟ: ${s.x}`; }); }
    if (R.length) c += '\n\nΣΧΕΤΙΚΑ ΑΠΟΣΠΑΣΜΑΤΑ ΑΠΟ ΟΔΗΓΙΕΣ ΚΑΙ ΟΔΗΓΟΥΣ:\n' + R.map(r => { const s = r.d.ref, ap = K.appBy[s.a]; return `[${ap ? ap.titlos : s.a} · ${s.s === 'odigos' ? 'Οδηγός' : 'Οδηγίες'} · ${s.t}] ${s.x}`; }).join('\n');
    return c; }
  const SYS = 'Είσαι ο βοηθός για εκπαιδευτικούς στο site «Μαθηματικές εφαρμογές»: διαδραστικές εφαρμογές Μαθηματικών για Δημοτικό, Γυμνάσιο και Λύκειο στην Ελλάδα. Απαντάς σε εκπαιδευτικό, στα ελληνικά, με φυσικό λόγο σαν συνάδελφος, σύντομα και συγκεκριμένα, με σωστή μαθηματική ορολογία και ελληνική τυπογραφία (εισαγωγικά «», ελληνικό ερωτηματικό ;). Χρησιμοποίησε πρώτα το υλικό του site που ακολουθεί και ανάφερε ποια εφαρμογή ή δραστηριότητα εννοείς. Αν κάτι δεν υπάρχει στο υλικό, πες το καθαρά και μην επινοείς λειτουργίες των εφαρμογών. Έλεγξε κάθε μαθηματικό υπολογισμό. Μη ζητάς και μην επεξεργάζεσαι προσωπικά δεδομένα μαθητών· αν σου δοθούν, μην τα επαναλάβεις. Μορφή: σύντομες παράγραφοι, λίστες με «- » όπου βοηθούν, **έντονα** με φειδώ.';
  async function aiAsk(q) { const cfg = AI(); if (!cfg.key && !cfg.proxy) throw new Error('setup');
    const msgs = aiHist.slice(-10).concat([{ role: 'user', content: q }]);
    const url = cfg.proxy || 'https://api.anthropic.com/v1/messages', hd = { 'content-type': 'application/json', 'anthropic-version': '2023-06-01' };
    if (!cfg.proxy) { hd['x-api-key'] = cfg.key; hd['anthropic-dangerous-direct-browser-access'] = 'true'; }
    let r; try { r = await fetch(url, { method: 'POST', headers: hd, body: JSON.stringify({ model: cfg.model || 'claude-sonnet-5-5', max_tokens: +cfg.max || 1200, system: SYS + '\n\n' + aiContext(q), messages: msgs }) }); }
    catch (e) { throw new Error('Δεν έγινε σύνδεση με την υπηρεσία. Ελέγξτε τη σύνδεση στο διαδίκτυο. Αν το site ανοίγει από φάκελο ή USB, ο φυλλομετρητής μπορεί να μπλοκάρει το αίτημα· ανοίξτε το από το διαδίκτυο (π.χ. GitHub Pages).'); }
    let j = null; try { j = await r.json(); } catch (e) { }
    if (!r.ok) { const m = j && j.error && j.error.message ? j.error.message : ''; throw new Error(r.status === 401 ? 'Το κλειδί δεν έγινε δεκτό (401). Ελέγξτε το στις ρυθμίσεις.' : r.status === 429 ? 'Πολλά αιτήματα ή όριο χρήσης (429). Δοκιμάστε σε λίγο.' : r.status >= 500 ? `Η υπηρεσία είναι προσωρινά απασχολημένη (${r.status}). Δοκιμάστε ξανά σε λίγο.` : `Σφάλμα ${r.status}${m ? ': ' + m : ''}`); }
    const txt = ((j && j.content) || []).filter(b => b.type === 'text').map(b => b.text).join('\n').trim() || '(κενή απάντηση)';
    aiHist = msgs.concat([{ role: 'assistant', content: txt }]).slice(-20); SS.put('aihist', JSON.stringify(aiHist)); return txt; }
  const md = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/^#{1,4} (.+)$/gm, '<b>$1</b>').replace(/^[-•] (.+)$/gm, '<span class="vth-li">$1</span>').replace(/\n/g, '<br>');

  /* ======================= ΚΩΔΙΚΟΣ ΕΚΠΑΙΔΕΥΤΙΚΟΥ ======================= */
  const hash = s => { let h = 2166136261; for (const c of 'μαθεφ:' + s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };

  /* ======================= ΔΙΕΠΑΦΗ ======================= */
  const CSS = `
.vth-fab{position:fixed;right:16px;bottom:16px;z-index:2147483000;width:54px;height:54px;border-radius:50%;border:0;background:#17463f;color:#fff;font-size:27px;box-shadow:0 6px 20px rgba(0,0,0,.28);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:transform .15s}
.vth-fab:hover{transform:scale(1.07)}.vth-fab.vth-hide{display:none}
.vth-pan{position:fixed;right:16px;bottom:80px;z-index:2147483001;width:min(400px,calc(100vw - 24px));height:min(620px,calc(100vh - 100px));background:#fff;border-radius:16px;box-shadow:0 18px 60px rgba(0,0,0,.32);display:none;flex-direction:column;overflow:hidden;font:15px/1.45 'Segoe UI',system-ui,-apple-system,Roboto,'Noto Sans',Arial,sans-serif;color:#1c2b29;text-align:left}
.vth-pan.vth-on{display:flex}.vth-pan *{box-sizing:border-box}
.vth-hd{background:#17463f;color:#fff;padding:10px 12px;display:flex;align-items:center;gap:8px}.vth-hd b{font-size:16px}.vth-hd small{display:block;font-size:12px;opacity:.85;font-weight:400}
.vth-hd .vth-x{margin-left:auto}.vth-hb{border:0;background:rgba(255,255,255,.15);color:#fff;border-radius:9px;padding:5px 9px;cursor:pointer;font-size:14px}.vth-hb:hover{background:rgba(255,255,255,.28)}.vth-hb.vth-onb{background:#e9b949;color:#1c2b29}
.vth-tabs{display:flex;gap:4px;padding:6px 8px;background:#eef4f2;border-bottom:1px solid #d8e3e0}.vth-tabs button{border:0;background:transparent;padding:5px 10px;border-radius:8px;cursor:pointer;font-weight:600;font-size:13.5px;color:#36514c}.vth-tabs button.vth-ont{background:#fff;color:#17463f;box-shadow:0 1px 3px rgba(0,0,0,.1)}
.vth-body{flex:1;overflow:auto;padding:12px;background:#f6f8f7}
.vth-m{margin:0 0 10px;max-width:100%}.vth-u{margin-left:auto;background:#17463f;color:#fff;border-radius:14px 14px 4px 14px;padding:7px 11px;width:fit-content;max-width:85%}
.vth-a{background:#fff;border:1px solid #dde6e3;border-radius:14px 14px 14px 4px;padding:9px 11px}.vth-a p{margin:0 0 7px}.vth-a p:last-child{margin-bottom:0}
.vth-card{border:1px solid #dde6e3;border-left:4px solid var(--c,#17463f);border-radius:10px;padding:8px 10px;margin:7px 0;background:#fbfcfc}.vth-card b{display:block}.vth-card p{margin:4px 0;font-size:14px}
.vth-ah{display:flex;gap:8px;align-items:center}.vth-ai{font-size:24px}.vth-ah small{display:block;color:#5d6f6b;font-size:12px}
.vth-src{font-size:12px;color:#5d6f6b;margin-bottom:2px}.vth-tch{color:#b45309;font-weight:700}.vth-lex{border-left-color:#7c3aed}.vth-sol{border-left-color:#b45309;background:#fffaf2}
.vth-row{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.vth-b{border:1px solid #c9d6d2;background:#fff;color:#17463f;border-radius:9px;padding:5px 10px;cursor:pointer;font-size:13.5px;text-decoration:none;display:inline-block;font-weight:600}.vth-b:hover{background:#eef4f2}.vth-pri{background:#17463f;color:#fff;border-color:#17463f}.vth-pri:hover{background:#1e5a51}
.vth-here{font-size:12.5px;color:#5d6f6b;padding:5px 2px}.vth-more{font-size:13px;color:#17463f}
.vth-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.vth-chip{border:1px solid #b9cdc8;background:#eef4f2;color:#17463f;border-radius:99px;padding:5px 11px;cursor:pointer;font-size:13.5px}.vth-chip:hover{background:#dfeae7}
.vth-mini{font-size:13px;color:#5d6f6b;margin:8px 0 2px!important}.vth-q{margin:6px 0;padding:6px 10px;border-left:3px solid #e9b949;background:#fffbea;font-size:14px}.vth-ul{margin:4px 0 6px;padding-left:20px;font-size:14px}
mark{background:#fff1a8;padding:0 1px;border-radius:2px}.vth-li{display:block;padding-left:14px;position:relative}.vth-li:before{content:'•';position:absolute;left:2px}
.vth-in{display:flex;gap:6px;padding:8px;border-top:1px solid #d8e3e0;background:#fff}.vth-in input,.vth-in textarea{flex:1;border:1.5px solid #c9d6d2;border-radius:10px;padding:8px 10px;font:inherit;font-size:15px;resize:none;min-width:0}.vth-in input:focus,.vth-in textarea:focus{outline:2px solid #17463f33;border-color:#17463f}
.vth-send{border:0;background:#17463f;color:#fff;border-radius:10px;padding:0 14px;cursor:pointer;font-size:17px}
.vth-form label{display:block;margin:8px 0 2px;font-size:13.5px;font-weight:600}.vth-form input,.vth-form select{width:100%;border:1.5px solid #c9d6d2;border-radius:8px;padding:7px 9px;font:inherit;font-size:14px}.vth-note{font-size:12.5px;color:#5d6f6b;margin:6px 0}
.vth-err{color:#b91c1c;font-size:13.5px;margin:6px 0}.vth-ok{color:#166534;font-size:13.5px;margin:6px 0}.vth-dots:after{content:'…';animation:vthd 1s steps(3) infinite}@keyframes vthd{0%{content:'.'}50%{content:'..'}100%{content:'...'}}

.vth-fab.vth-up{bottom:64px}.vth-pan.vth-up{bottom:128px}
@media (max-width:520px){.vth-pan{right:0;left:0;bottom:0;width:100vw;height:min(88vh,calc(100vh - 20px));border-radius:16px 16px 0 0}.vth-fab{width:48px;height:48px;font-size:24px;right:12px;bottom:12px}}
@media print{.vth-fab,.vth-pan{display:none!important}}`;
  let fab, pan, tab = 'chat', chatHTML = '';
  function mount() { const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    fab = document.createElement('button'); fab.className = 'vth-fab'; fab.type = 'button'; fab.title = 'Ψηφιακός βοηθός'; fab.setAttribute('aria-label', 'Ψηφιακός βοηθός'); fab.textContent = '🦉';
    pan = document.createElement('div'); pan.className = 'vth-pan'; pan.setAttribute('role', 'dialog'); pan.setAttribute('aria-label', 'Ψηφιακός βοηθός');
    if (ME && ME.dataset.pos === 'up') { fab.classList.add('vth-up'); pan.classList.add('vth-up'); }
    document.body.appendChild(fab); document.body.appendChild(pan); fab.onclick = toggle;
    pan.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') toggle(false); }); pan.addEventListener('keyup', e => e.stopPropagation()); pan.addEventListener('keypress', e => e.stopPropagation());
    pan.addEventListener('click', onClick);
    const vw = document.getElementById('viewer'); if (vw && !APP) { const sync = () => { const o = vw.classList.contains('open'); fab.classList.toggle('vth-hide', o); if (o) toggle(false); }; new MutationObserver(sync).observe(vw, { attributes: true, attributeFilter: ['class'] }); sync(); } }
  function toggle(on) { const want = typeof on === 'boolean' ? on : !pan.classList.contains('vth-on'); pan.classList.toggle('vth-on', want); fab.textContent = want ? '✕' : '🦉';
    if (want) { if (!K) { pan.innerHTML = '<div class="vth-body"><p class="vth-dots">Ετοιμάζομαι</p></div>'; load().then(() => render(true)); } else render(); } }
  function render(fresh) { if (!K) { pan.innerHTML = `<div class="vth-hd"><b>🦉 Ψηφιακός βοηθός</b><button class="vth-hb vth-x" data-a="close" aria-label="Κλείσιμο">✕</button></div><div class="vth-body"><p class="vth-err">Δεν βρέθηκε το αρχείο γνώσης του βοηθού (voithos/gnosi.js). Ανοίξτε την εφαρμογή μέσα από τον φάκελο του site.</p></div>`; return; }
    const t = teacher(), a = curApp();
    pan.innerHTML = `<div class="vth-hd"><span style="font-size:24px">🦉</span><div><b>Ψηφιακός βοηθός</b><small>${t ? '👩‍🏫 λειτουργία εκπαιδευτικού' : a ? esc(SUB ? SUBN[SUB] : a.eikonidio + ' ' + a.titlos) : 'Μαθηματικές εφαρμογές'}</small></div>
      <button class="vth-hb vth-x ${t ? 'vth-onb' : ''}" data-a="teacher" title="${t ? 'Έξοδος από τη λειτουργία εκπαιδευτικού' : 'Λειτουργία εκπαιδευτικού'}" aria-label="Λειτουργία εκπαιδευτικού">👩‍🏫</button><button class="vth-hb" data-a="close" aria-label="Κλείσιμο">✕</button></div>
      ${t ? `<div class="vth-tabs">${[['chat', '💬 Βοηθός'], ['ai', '✨ Βοηθός ΤΝ'], ['set', '⚙ Ρυθμίσεις']].map(([k, n]) => `<button data-tab="${k}" class="${tab === k ? 'vth-ont' : ''}">${n}</button>`).join('')}</div>` : ''}
      <div class="vth-body" id="vthBody"></div><div class="vth-in" id="vthIn"></div>`;
    if (!t && tab !== 'chat') tab = 'chat';
    if (tab === 'chat') { if (fresh || !chatHTML) chatHTML = greet(); body(chatHTML, true); input('Γράψε την ερώτησή σου…', q => ask(q)); }
    if (tab === 'ai') renderAI(); if (tab === 'set') renderSet(); }
  const body = (h, scroll) => { const b = pan.querySelector('#vthBody'); b.innerHTML = h; if (scroll) b.scrollTop = b.scrollHeight; };
  function input(ph, fn, multi) { const box = pan.querySelector('#vthIn'); box.innerHTML = (multi ? `<textarea rows="2" placeholder="${esc(ph)}" aria-label="${esc(ph)}"></textarea>` : `<input placeholder="${esc(ph)}" aria-label="${esc(ph)}" autocomplete="off">`) + '<button class="vth-send" aria-label="Αποστολή">➤</button>';
    const f = box.querySelector('input,textarea'), go = () => { const q = f.value.trim(); if (!q) return; f.value = ''; fn(q); };
    box.querySelector('.vth-send').onclick = go; f.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); go(); } }; setTimeout(() => { try { f.focus({ preventScroll: true }); } catch (e) { } }, 30); }
  function greet() { const a = curApp(), act = activity(), t = teacher();
    if (!a) return `<div class="vth-m vth-a"><p>Γεια! Είμαι ο ψηφιακός βοηθός του site. Ρώτα με για μια εφαρμογή, μια έννοια ή πώς δουλεύει κάτι.</p>${chips(t ? ['Ιδέες για Λύκειο', 'Πώς φτιάχνω δική μου δραστηριότητα;', 'Δεδομένα μαθητών και ιδιωτικότητα', 'Ποιες εφαρμογές υπάρχουν;'] : ['Είμαι μαθητής Δημοτικού', 'Ψάχνω για Γυμνάσιο', 'Ψάχνω για Λύκειο', 'Τι είναι η διάμεσος;', 'Δουλεύει χωρίς ίντερνετ;'])}</div>`;
    return `<div class="vth-m vth-a"><p>Γεια! Είσαι στην εφαρμογή <b>${esc(SUB ? SUBN[SUB] : a.titlos)}</b>. Πώς να βοηθήσω;</p>${chips([act && !act.done ? 'Πού είμαι;' : null, 'Πώς δουλεύει αυτή η εφαρμογή;', t && act ? 'Λύση αυτής της δραστηριότητας' : null, 'Εξήγησέ μου έναν όρο', 'Βρες μου κάτι άλλο'].filter(Boolean))}</div>`; }
  function ask(q) { if (!K) return; const h = answer(q); chatHTML += `<div class="vth-m vth-u">${esc(q)}</div><div class="vth-m vth-a">${h}</div>`; body(chatHTML, false);
    const b = pan.querySelector('#vthBody'), last = b.querySelectorAll('.vth-u'); if (last.length) b.scrollTop = last[last.length - 1].offsetTop - 8; }
  function onClick(e) { const el = e.target.closest('[data-a],[data-tab],[data-q],[data-open]'); if (!el) return;
    if (el.dataset.a === 'close') return toggle(false); if (el.dataset.a === 'teacher') return teacher() ? (SS.put('teacher', null), tab = 'chat', chatHTML = '', render(true)) : pinUI();
    if (el.dataset.tab) { tab = el.dataset.tab; return render(); }
    if (el.dataset.q) { if (tab === 'ai') { const f = pan.querySelector('#vthIn textarea'); if (f) { f.value = el.dataset.q; f.focus(); } return; } return ask(el.dataset.q === 'Κι άλλες εφαρμογές' ? 'Ποιες εφαρμογές υπάρχουν;' : el.dataset.q); }
    if (el.dataset.open) return openApp(el.dataset.open); }
  function openApp(f) { const a = K.appBy[f]; if (!a) return;
    if (!APP && typeof window.MATHEF_OPEN === 'function') { toggle(false); window.MATHEF_OPEN(f, 'app'); return; }
    try { if (window.top !== window && typeof window.top.MATHEF_OPEN === 'function') { window.top.MATHEF_OPEN(f, 'app'); return; } } catch (e) { }
    location.href = appLink(f, a.efarmogi); }

  function pinUI() { const has = !!LS.get('pin', ''); tab = 'chat';
    pan.querySelector('#vthBody').innerHTML = `<div class="vth-m vth-a vth-form"><p><b>👩‍🏫 Λειτουργία εκπαιδευτικού</b></p><p>Δείχνει τις λύσεις από τους οδηγούς, ιδέες για την τάξη και τον προαιρετικό βοηθό ΤΝ.</p>
      ${has ? '<label>Κωδικός</label><input type="password" id="vp1" inputmode="numeric" autocomplete="off">' : '<p class="vth-note">Πρώτη φορά σε αυτόν τον υπολογιστή: ορίστε έναν κωδικό τουλάχιστον 4 ψηφίων.</p><label>Νέος κωδικός</label><input type="password" id="vp1" inputmode="numeric" autocomplete="off"><label>Ξανά ο κωδικός</label><input type="password" id="vp2" inputmode="numeric" autocomplete="off">'}
      <div id="vpm"></div><div class="vth-row"><button class="vth-b vth-pri" id="vpok">Είσοδος</button><button class="vth-b" id="vpx">Άκυρο</button></div>
      <p class="vth-note">Ο κωδικός αποτρέπει τους μαθητές να δουν κατά λάθος τις λύσεις μέσα από τον βοηθό. Δεν είναι κλειδαριά ασφαλείας: οι λύσεις υπάρχουν και στον 📘 Οδηγό κάθε εφαρμογής.</p>${has ? '<p class="vth-note"><a href="#" id="vpreset">Ξέχασα τον κωδικό</a></p>' : ''}</div>`;
    pan.querySelector('#vthIn').innerHTML = '';
    const go = () => { const p1 = pan.querySelector('#vp1').value.trim(), p2 = pan.querySelector('#vp2'), m = pan.querySelector('#vpm');
      if (!has) { if (!/^\d{4,}$/.test(p1)) { m.innerHTML = '<p class="vth-err">Ο κωδικός θέλει τουλάχιστον 4 ψηφία.</p>'; return; } if (p1 !== p2.value.trim()) { m.innerHTML = '<p class="vth-err">Οι δύο κωδικοί δεν είναι ίδιοι.</p>'; return; } LS.put('pin', hash(p1)); }
      else if (hash(p1) !== LS.get('pin', '')) { m.innerHTML = '<p class="vth-err">Λάθος κωδικός.</p>'; return; }
      SS.put('teacher', '1'); chatHTML = ''; render(true); };
    pan.querySelector('#vpok').onclick = go; pan.querySelectorAll('.vth-form input').forEach(i => i.onkeydown = e => { if (e.key === 'Enter') go(); }); pan.querySelector('#vpx').onclick = () => render();
    const rs = pan.querySelector('#vpreset'); if (rs) rs.onclick = e => { e.preventDefault(); if (confirm('Να σβηστεί ο κωδικός; Για ασφάλεια σβήνεται μαζί και το κλειδί του βοηθού ΤΝ από αυτόν τον υπολογιστή.')) { LS.del('pin'); const c = AI(); c.key = ''; LS.put('ai', c); pinUI(); } };
    setTimeout(() => pan.querySelector('#vp1').focus(), 30); }
  function renderAI() { const cfg = AI();
    if (!cfg.key && !cfg.proxy) { body(`<div class="vth-m vth-a"><p><b>✨ Βοηθός ΤΝ</b></p><p>Εδώ μπορείτε να συζητήσετε ελεύθερα με ένα μοντέλο τεχνητής νοημοσύνης (Claude), που ξέρει τις εφαρμογές του site και τη δραστηριότητα όπου βρίσκεστε. Π.χ. «φτιάξε 3 παρόμοιες ασκήσεις», «πρότεινε σενάριο 2 ωρών», «εξήγησε τη λύση με απλά λόγια».</p><p>Χρειάζεται σύνδεση στο διαδίκτυο και δικό σας κλειδί API (με χρέωση ανά χρήση) ή έναν διακομιστή-μεσάζοντα του σχολείου.</p><div class="vth-row"><button class="vth-b vth-pri" data-tab="set">⚙ Ρύθμιση</button><a class="vth-b" href="${esc(ROOT)}voithos/odigies.html#s4" target="_blank" rel="noopener">📄 Οδηγίες</a></div></div>`); pan.querySelector('#vthIn').innerHTML = ''; return; }
    const act = activity(); let h = `<div class="vth-m vth-a"><p>Γράψτε ελεύθερα. Ο βοηθός ΤΝ βλέπει ${curApp() ? `την εφαρμογή «${esc(curApp().titlos)}»${act ? ` και τη δραστηριότητα «${esc(act.title)}»` : ''}` : 'τον κατάλογο των εφαρμογών'} και σχετικά αποσπάσματα από οδηγίες και οδηγούς.</p><p class="vth-note">⚠️ Μη γράφετε ονόματα ή στοιχεία μαθητών. Ελέγχετε πάντα την απάντηση πριν τη δώσετε στην τάξη.</p>${chips(act ? ['Φτιάξε 3 παρόμοιες ασκήσεις για αυτό το στοιχείο', 'Εξήγησε τη λύση με απλά λόγια για μαθητή', 'Ποιες παρανοήσεις εμφανίζονται εδώ;'] : ['Πρότεινε σενάριο 2 ωρών για Β΄ Γυμνασίου με εφαρμογές του site', 'Ποια εφαρμογή ταιριάζει για πιθανότητες στο Λύκειο;', 'Γράψε φύλλο εργασίας με 5 ερωτήσεις'])}</div>`;
    aiHist.forEach(m => { h += m.role === 'user' ? `<div class="vth-m vth-u">${esc(m.content)}</div>` : `<div class="vth-m vth-a">${md(m.content)}</div>`; });
    if (aiHist.length) h += `<div class="vth-row" style="justify-content:flex-end"><button class="vth-b" id="vaiclr">🗑 Νέα συζήτηση</button></div>`;
    body(h, true); const c = pan.querySelector('#vaiclr'); if (c) c.onclick = () => { aiHist = []; SS.put('aihist', null); renderAI(); };
    input('Ρωτήστε τον βοηθό ΤΝ…', async q => { const b = pan.querySelector('#vthBody'); b.insertAdjacentHTML('beforeend', `<div class="vth-m vth-u">${esc(q)}</div><div class="vth-m vth-a vth-dots" id="vaiw">Σκέφτομαι</div>`); b.scrollTop = b.scrollHeight;
      try { await aiAsk(q); if (tab === 'ai') renderAI(); } catch (e) { const w = pan.querySelector('#vaiw'); if (w) { w.classList.remove('vth-dots'); w.innerHTML = `<p class="vth-err">${esc(e.message === 'setup' ? 'Δεν έχει ρυθμιστεί κλειδί.' : e.message)}</p>`; } } }, true); }
  function renderSet() { const cfg = AI();
    body(`<div class="vth-m vth-a vth-form"><p><b>⚙ Ρυθμίσεις βοηθού ΤΝ</b></p>
      <label>Κλειδί API της Anthropic</label><input type="password" id="vk" value="${esc(cfg.key)}" placeholder="sk-ant-…" autocomplete="off">
      <p class="vth-note">Το κλειδί μένει μόνο σε αυτόν τον φυλλομετρητή και στέλνεται μόνο στην Anthropic. Μη ρυθμίζετε κλειδί σε υπολογιστή που χρησιμοποιούν μαθητές.</p>
      <label>Μοντέλο</label><select id="vm">${MODELS.map(([k, n]) => `<option value="${k}" ${cfg.model === k ? 'selected' : ''}>${n}</option>`).join('')}${MODELS.some(m => m[0] === cfg.model) ? '' : `<option value="${esc(cfg.model)}" selected>${esc(cfg.model)}</option>`}</select>
      <label>Μέγιστο μήκος απάντησης (tokens)</label><input type="number" id="vmax" value="${esc(cfg.max || 1200)}" min="200" max="8000" step="100">
      <label>Διακομιστής-μεσάζοντας (προαιρετικά)</label><input id="vpx2" value="${esc(cfg.proxy)}" placeholder="https://… (αν το σχολείο έχει δικό του)">
      <p class="vth-note">Αν συμπληρώσετε διακομιστή, τα αιτήματα πηγαίνουν εκεί χωρίς το κλειδί· ο διακομιστής προσθέτει το δικό του.</p>
      <div id="vsm"></div><div class="vth-row"><button class="vth-b vth-pri" id="vsok">💾 Αποθήκευση</button><button class="vth-b" id="vsdel">🗑 Σβήσιμο κλειδιού</button></div>
      <hr style="border:0;border-top:1px solid #dde6e3;margin:12px 0"><p><b>Κωδικός εκπαιδευτικού</b></p><label>Νέος κωδικός (τουλάχιστον 4 ψηφία)</label><input type="password" id="vnp" inputmode="numeric" autocomplete="off"><div class="vth-row"><button class="vth-b" id="vnpok">Αλλαγή κωδικού</button></div>
      <p class="vth-note"><a href="${esc(ROOT)}voithos/odigies.html" target="_blank" rel="noopener">📄 Οδηγίες για τον ψηφιακό βοηθό</a></p></div>`);
    pan.querySelector('#vthIn').innerHTML = ''; const m = pan.querySelector('#vsm');
    pan.querySelector('#vsok').onclick = () => { const k = pan.querySelector('#vk').value.trim(), px = pan.querySelector('#vpx2').value.trim();
      if (px && !/^https:\/\//i.test(px)) { m.innerHTML = '<p class="vth-err">Ο διακομιστής πρέπει να ξεκινά με https://</p>'; return; }
      if (k && !/^sk-ant-/.test(k)) { m.innerHTML = '<p class="vth-err">Τα κλειδιά της Anthropic ξεκινούν με «sk-ant-». Ελέγξτε ότι το αντιγράψατε ολόκληρο.</p>'; return; }
      LS.put('ai', { key: k, model: pan.querySelector('#vm').value, proxy: px, max: Math.max(200, Math.min(8000, +pan.querySelector('#vmax').value || 1200)) }); m.innerHTML = '<p class="vth-ok">Αποθηκεύτηκε.</p>'; };
    pan.querySelector('#vsdel').onclick = () => { const c = AI(); c.key = ''; LS.put('ai', c); renderSet(); };
    pan.querySelector('#vnpok').onclick = () => { const p = pan.querySelector('#vnp').value.trim(); if (!/^\d{4,}$/.test(p)) { m.innerHTML = '<p class="vth-err">Ο κωδικός θέλει τουλάχιστον 4 ψηφία.</p>'; return; } LS.put('pin', hash(p)); pan.querySelector('#vnp').value = ''; m.innerHTML = '<p class="vth-ok">Ο κωδικός άλλαξε.</p>'; }; }

  const start = () => { if (!document.body) return setTimeout(start, 50); mount(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.VOITHOS = { open: () => toggle(true), close: () => toggle(false), ask: q => load().then(() => { toggle(true); setTimeout(() => ask(q), 0); }), _answer: q => load().then(() => answer(q)), _search: (q, o) => load().then(() => search(q, o || {})), _norm: norm, _stem: stem };
})();
