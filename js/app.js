{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $('#main');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0];
const hash = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
const LV = {
  A1:{ where:'Kadıköy market', cat:['ginger','sit','happy',''], line:'First words, first sentences. Boncuk the market cat will wait for you. He has nothing else on.', t:'Say who you are, count, tell the time, find your way and order tea.', w:['#ffd28a','#f7a04b','#ffe3b5','#f4b966'] },
  A2:{ where:'Galata and the ferries', cat:['tux','sit','','cap'], line:'Past, future, habits and plans. Kaptan crosses the Bosphorus every day without a ticket.', t:'Talk about yesterday and tomorrow, compare things, say what you can and must do.', w:['#8fd6da','#58b5bf','#c4ebe8','#78c6c4'] },
  B1:{ where:'The coloured houses of Balat', cat:['tabby','sit','oops',''], line:'Gossip, conditions and long sentences. Hırsız steals fish, and you’ll describe exactly which fish.', t:'Report what you heard, say if and when, and build long sentences before the noun.', w:['#f3a3c6','#f7c65e','#8fd0cf','#e98a76'] },
  B2:{ where:'Üsküdar and the Maiden’s Tower', cat:['white','sit','','bell'], line:'Nuance, formality and cat proverbs. The white cat keeps the light on.', t:'Passives, causatives, reported speech, regrets, official style and idioms.', w:['#b7b5f2','#8f8be0','#d8d2f7','#a69be6'] },
  MED:{ where:'The clinic by the sea', cat:['grey','sit','','doc'] }
};
const LNAME = { A1:'A1 Beginner', A2:'A2 Elementary', B1:'B1 Intermediate', B2:'B2 Upper intermediate', MED:'Medical' };

const LO = ['A1', 'A2', 'B1', 'B2', 'MED'];
LESSONS.sort((a, b) => a.id < b.id ? -1 : 1);
STORIES.sort((a, b) => LO.indexOf(a.lv) - LO.indexOf(b.lv) || a.id.slice(1) - b.id.slice(1));
DECKS.sort((a, b) => LO.indexOf(a.lv) - LO.indexOf(b.lv));
const SC = { s1:['ginger', ''], s2:['white', ''], s3:['tux', 'cap'], s4:['grey', 'scarf'], s5:['calico', 'doc'], s6:['tabby', ''], s7:['white', 'bell'], s8:['black', ''], s9:['grey', 'bell'], s10:['tabby', 'scarf'], s11:['ginger', ''], s12:['black', 'glasses'] };

/* ---------- saved progress ---------- */
const KEY = 'kedidili-1';
let S = { done:{}, miss:{}, known:{}, best:{}, read:{}, mama:0, day:{ d:'', n:0 }, streak:0, set:{ auto:true, slow:false, dir:'tr', tiles:false, hl:true } };
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o) S = { ...S, ...o, set:{ ...S.set, ...o.set } }; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} top(); };

const dstr = (o = 0) => { const d = new Date(); d.setDate(d.getDate() - o); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const tick = () => { const t = dstr(); if (S.day.d !== t) { S.streak = (S.day.d === dstr(1) ? S.streak : 0) + 1; S.day = { d:t, n:0 }; } S.day.n++; };
const streak = () => S.day.d === dstr() || S.day.d === dstr(1) ? S.streak : 0, today = () => S.day.d === dstr() ? S.day.n : 0;

/* ---------- voice ---------- */
const synth = window.speechSynthesis; let voice = null;
const findVoice = () => { if (synth) { const v = synth.getVoices().filter(x => /^tr/i.test(x.lang)); voice = v.find(x => /natural|premium|enhanced|yelda|google/i.test(x.name)) || v[0] || null; } };
findVoice(); if (synth) synth.onvoiceschanged = findVoice;
const say = t => { if (!synth || !t) return; try { synth.cancel(); const u = new SpeechSynthesisUtterance(t.replace(/\([^)]*\)/g, '').replace(/[“”]/g, '').split(' / ')[0]); u.lang = 'tr-TR'; if (voice) u.voice = voice; u.rate = S.set.slow ? .65 : .92; synth.speak(u); } catch (e) {} };
const auto = t => S.set.auto && say(t);
const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const sayB = t => `<button class="say" data-say="${esc(t)}" aria-label="Listen">${ICON}</button>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) { e.stopPropagation(); say(b.dataset.say); } }, true);
const voiceNote = () => synth && !voice && synth.getVoices().length ? '<p class="note">This device has no Turkish voice installed, so the sound may be missing or wrong. You can add one in your system’s speech settings: look for Turkish (Türkçe).</p>' : '';

/* ---------- checking Turkish answers ---------- */
const norm = s => s.replace(/\([^)]*\)/g, ' ').toLocaleLowerCase('tr').replace(/â/g, 'a').replace(/î/g, 'i').replace(/û/g, 'u').replace(/[’'‘`]/g, '').replace(/[^a-zçğıöşü0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const fold = s => s.replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ö/g, 'o').replace(/ü/g, 'u');
const PRO = new Set('ben sen o biz siz onlar benim senin onun bizim sizin onların'.split(' '));
const drop = s => s.split(' ').filter(w => !PRO.has(w)).join(' ') || s;
const alts = a => a.split(/ ?\/ ?/);
function judge(input, answer) {
  const u = norm(input); if (!u) return 'empty';
  const A = alts(answer).map(norm);
  if (A.some(a => a === u || drop(a) === drop(u))) return 'ok';
  if (A.some(a => fold(drop(a)) === fold(drop(u)))) return 'letters';
  const key = s => fold(drop(s)).split(' ').sort().join(' ');
  if (A.some(a => key(a) === key(u))) return 'order';
  return 'no';
}
const nearest = (input, answer) => { const w = new Set(norm(input).split(' ')); let best = null, sc = -1; for (const a of alts(answer)) { const t = norm(a).split(' '), n = t.filter(x => w.has(x)).length / t.length; if (n > sc) { sc = n; best = a; } } return best; };
const markup = (input, a) => { const w = new Set(norm(input).split(' ')); return a.split(' ').map(x => w.has(norm(x)) ? esc(x) : `<mark>${esc(x)}</mark>`).join(' '); };

/* ---------- every question on the site, by id ---------- */
const BANK = new Map();
const KIND = { c:'Choose the right one', f:'Fill the gap', o:'Put the words in order', m:'Match the pairs', t:'Translate into Turkish', l:'What is your patient saying?', v:'Choose the meaning', w:'Write it in Turkish', k:'Flashcard' };
const endP = (p, a) => { const m = p.replace(/\([^)]*\)/g, '').trim().match(/[.?!]$/); return a.replace(/[.?!]$/, '') + (m ? m[0] : ''); };
const full = (p, a) => p.replace(/___/g, alts(a)[0]).replace(/\([^)]*\)/g, '').trim();
LESSONS.forEach(l => { l.q = l.d.split('\n').map(r => {
  const [k, p, a, o, why] = r.split('|'), id = `L.${l.id}.${hash(p + a)}`;
  const q = { id, g:'Lessons', lv:l.lv, from:`${l.lv} · ${l.t}`, k, p, a, why };
  if (k === 'c') { q.o = o.split(';'); if (/[ğşıçöü]/i.test(a) || /…|___/.test(p)) q.say = /…/.test(p) && !/[“”]/.test(p) ? p.replace('…', a) : a; }
  if (k === 'f') q.say = full(p, a);
  if (k === 'o') q.say = endP(p, alts(a)[0]);
  if (k === 'm') q.pairs = a.split(';').map(x => x.split('='));
  BANK.set(id, q); return q; }); });
DECKS.forEach(d => { d.c = d.x.split('\n').map(r => { const [tr, en] = r.split('|'); return { tr, en, id:`V.${d.id}.${hash(tr)}`, d }; }); });
const KN = { w:'Words', p:'Phrases', s:'Sentences' };
function vq(c, mode, dir) { // mode: k flashcard, v choose, w write
  const id = `${c.id}.${mode}.${dir}`; if (BANK.has(id)) return BANK.get(id);
  const q = { id, g:c.d.lv === 'MED' ? 'Medical vocabulary' : 'Vocabulary', lv:c.d.lv, from:`${LNAME[c.d.lv]} · ${c.d.t}`, k:mode, c, dir, say:c.tr };
  if (mode === 'v') {
    const f = dir === 'tr' ? 'en' : 'tr', same = c.d.c.filter(x => x[f] !== c[f]);
    q.p = dir === 'tr' ? c.tr : c.en; q.a = c[f]; q.mk = () => shuf([c[f], ...[...new Set(shuf(same).map(x => x[f]))].slice(0, 3)]);
    if (dir === 'en') q.kl = 'Choose the Turkish';
  }
  if (mode === 'w') { q.p = c.en; q.a = c.tr.replace(/ \/ /g, '/'); }
  if (mode === 'k') { q.p = dir === 'tr' ? c.tr : c.en; q.a = dir === 'tr' ? c.en : c.tr; }
  if (mode === 'h') { q.k = 'l'; q.p = c.tr; q.a = c.en; q.kl = 'Listen. What does it mean?'; q.lb = 'Play it'; q.mk = () => shuf([c.en, ...[...new Set(shuf(c.d.c.filter(x => x.en !== c.en)).map(x => x.en))].slice(0, 3)]); }
  BANK.set(id, q); return q;
}
DECKS.forEach(d => d.c.forEach(c => ['k', 'v', 'w'].forEach(m => ['tr', 'en'].forEach(r => { if (m !== 'w' || r === 'en') vq(c, m, r); })))); DECKS.forEach(d => d.c.forEach(c => vq(c, 'h', 'tr')));
TRANS.forEach(s => {
  const rows = s.x.split('\n').map(r => r.split('|'));
  if (s.kind === 'l') { s.q = rows.map(([en, tr]) => ({ id:`T.${s.id}.${hash(en)}`, g:'Medical translation', lv:s.lv, from:'Medical · ' + s.t, k:'l', p:tr, a:en, say:tr, mk:() => shuf([en, ...shuf(rows.map(r => r[0]).filter(x => x !== en)).slice(0, 3)]) })); }
  else if (s.kind === 'd') { const log = []; s.q = []; rows.forEach(([who, en, tr]) => {
      if (who === 'D') s.q.push({ id:`T.${s.id}.${hash(en)}`, g:'Medical translation', lv:s.lv, from:'Medical · ' + s.t, k:'t', p:en, a:tr, say:endP(en, alts(tr)[0]), ctx:[...log], kl:'You are the doctor. Say this in Turkish' });
      log.push({ me:who === 'D', en, tr:endP(en, alts(tr)[0]) }); }); s.end = log; }
  else { const log = []; s.q = rows.map(([en, tr]) => { const q = { id:`T.${s.id}.${hash(en)}`, g:s.lv === 'MED' ? 'Medical translation' : 'Translation', lv:s.lv, from:`${LNAME[s.lv]} · ${s.t}`, k:'t', p:en, a:tr, say:endP(en, alts(tr)[0]) }; if (s.kind === 't') { q.ctx = [...log]; log.push({ en, tr:endP(en, alts(tr)[0]) }); } return q; }); }
  s.q.forEach(q => { q.pool = rows.map(r => alts(r[r.length - 1])[0]); BANK.set(q.id, q); });
});
const TQ = {}; for (const lv in TESTS) TQ[lv] = TESTS[lv].split('\n').map(r => { const [p, a, o, why] = r.split('|'), q = { id:`Q.${lv}.${hash(p + a)}`, g:lv === 'MED' ? 'Medical test' : 'Tests', lv, from:`${LNAME[lv]} test`, k:'c', p, a, o:o.split(';'), why }; BANK.set(q.id, q); return q; });
STORIES.forEach(s => { s.qq = s.q.split('\n').map(r => { const [p, a, o] = r.split('|'), q = { id:`S.${s.id}.${hash(p)}`, g:'Stories', lv:s.lv, from:`${s.lv} · ${s.t}`, k:'c', p, a, o:o.split(';') }; BANK.set(q.id, q); return q; }); });

/* numbers and clock, generated */
const rnd = n => Math.random() * n | 0;
const N1 = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'], N10 = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];
const trNum = n => [n >= 1000 ? (n >= 2000 ? N1[n / 1000 | 0] + ' ' : '') + 'bin' : '', n % 1000 >= 100 ? (n % 1000 >= 200 ? N1[n % 1000 / 100 | 0] + ' ' : '') + 'yüz' : '', N10[n % 100 / 10 | 0], N1[n % 10]].filter(Boolean).join(' ');
const HA = ['', 'biri', 'ikiyi', 'üçü', 'dördü', 'beşi', 'altıyı', 'yediyi', 'sekizi', 'dokuzu', 'onu', 'on biri', 'on ikiyi'], HD = ['', 'bire', 'ikiye', 'üçe', 'dörde', 'beşe', 'altıya', 'yediye', 'sekize', 'dokuza', 'ona', 'on bire', 'on ikiye'];
const trClock = (h, m) => m === 0 ? `Saat ${trNum(h)}.` : m === 30 ? `Saat ${trNum(h)} buçuk.` : m < 30 ? `Saat ${HA[h]} ${m === 15 ? 'çeyrek' : trNum(m)} geçiyor.` : `Saat ${HD[h % 12 + 1]} ${m === 45 ? 'çeyrek' : trNum(60 - m)} var.`;
const hm = (h, m) => h + ':' + String(m).padStart(2, '0');
function numQ(n, dir) {
  const id = `N.n.${n}.${dir}`; if (BANK.has(id)) return BANK.get(id);
  const f = x => dir === 'tr' ? trNum(x) : x.toLocaleString('en'), near = () => [...new Set([n + 1, n - 1, n + 10, n - 10, n + 100, n - 100, +[...String(n)].reverse().join(''), n + 11])].filter(x => x > 0 && x < 10000 && x !== n);
  const q = { id, g:'Numbers', lv:'A1', from:'A1 · Number practice', k:'c', p:dir === 'tr' ? n.toLocaleString('en') : trNum(n), a:f(n), say:trNum(n), kl:dir === 'tr' ? 'Choose the Turkish' : 'Which number is it?', mk:() => shuf([n, ...shuf(near()).slice(0, 3)]).map(f) };
  BANK.set(id, q); return q;
}
function clockQ(h, m, dir) {
  const id = `N.c.${h}.${m}.${dir}`; if (BANK.has(id)) return BANK.get(id);
  const f = ([a, b]) => dir === 'tr' ? trClock(a, b) : hm(a, b), near = () => { const o = {}; [[h, (m + 30) % 60], [h % 12 + 1, m], [(h + 10) % 12 + 1, m], [h, (60 - m) % 60], [h, (m + 15) % 60], [h % 12 + 1, (60 - m) % 60]].forEach(x => { if (!(x[0] === h && x[1] === m) && !(x[0] === 12 && x[1] === 30)) o[x] = x; }); return Object.values(o); };
  const q = { id, g:'Numbers', lv:'A1', from:'A1 · Clock practice', k:'c', p:dir === 'tr' ? hm(h, m) : trClock(h, m), a:f([h, m]), say:trClock(h, m), kl:dir === 'tr' ? 'Choose the Turkish' : 'What time is it?', mk:() => shuf([[h, m], ...shuf(near()).slice(0, 3)]).map(f) };
  BANK.set(id, q); return q;
}
const numSet = () => Array.from({ length:12 }, (_, i) => numQ(i < 4 ? 1 + rnd(99) : i < 8 ? 100 + rnd(900) : 1000 + rnd(9000), i % 2 ? 'en' : 'tr'));
const clockSet = () => Array.from({ length:10 }, (_, i) => { let h, m; do { h = 1 + rnd(12); m = i < 3 ? pick([0, 30]) : i < 6 ? pick([15, 45]) : pick([5, 10, 20, 25, 35, 40, 50, 55]); } while (h === 12 && m === 30); return clockQ(h, m, i % 2 ? 'en' : 'tr'); });
Object.keys(S.miss).forEach(i => { const p = i.split('.'); if (p[0] === 'N') p[1] === 'n' ? numQ(+p[2], p[3]) : clockQ(+p[2], +p[3], p[4]); });
const shown = q => q.k === 'f' ? full(q.p, q.a) : q.k === 't' || q.k === 'o' ? endP(q.p, alts(q.a)[0]) : 'cvlk'.includes(q.k) ? q.a : alts(q.a)[0];
const missIds = () => Object.keys(S.miss).filter(i => BANK.has(i));
const addMiss = q => { if (q.k === 'm') return; const m = S.miss[q.id] || { n:0 }; m.n++; m.t = Date.now(); S.miss[q.id] = m; };

/* ---------- top bar ---------- */
const TABS = [['a1','A1'],['a2','A2'],['b1','B1'],['b2','B2'],['vocab','Vocab'],['stories','Stories'],['translate','Translate'],['test','Test'],['clinic','Clinic'],['mistakes','Mistakes']];
let route = '';
const DI = { clinic:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>', vocab:'<rect x="3" y="7" width="12" height="14" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v12"/>', stories:'<path d="M12 6c-2-2-5-2-8-1v13c3-1 6-1 8 1 2-2 5-2 8-1V5c-3-1-6-1-8 1zM12 6v13"/>', translate:'<path d="M4 8h13l-3-3M20 16H7l3 3"/>', test:'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>', mistakes:'<path d="M5 12a7 7 0 1 1 2 5M5 19v-4h4"/>' };
function top() {
  const n = missIds().length, cur = /^s\d/.test(route) ? 'stories' : route.split('-')[0], bd = h => h === 'mistakes' && n ? `<b>${n}</b>` : '', on = h => cur === h ? 'aria-current="page"' : '';
  $('.tabs').innerHTML = TABS.map(([h, t], i) => `<a class="${i < 4 ? 'lv' : 'sec'} ${h === 'clinic' ? 'cl' : ''}" href="#${h}" ${on(h)}>${t}${bd(h)}</a>`).join('');
  $('.dock').innerHTML = TABS.slice(4).map(([h, t]) => `<a class="${h === 'clinic' ? 'cl' : ''}" href="#${h}" ${on(h)} aria-label="${t}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${DI[h]}</svg><span>${t}</span>${bd(h)}</a>`).join('');
  $('.mama span').textContent = S.mama;
  const c = $('.tabs [aria-current]'), box = $('.tabs'); if (c) box.scrollLeft = c.offsetLeft - box.offsetLeft - box.clientWidth / 2 + c.offsetWidth / 2;
}

/* ---------- the exercise player ---------- */
const YES = ['Aferin!', 'Harika!', 'Çok iyi!', 'Süper!', 'Mırrr…', 'Bravo!'], NO = ['Olsun.', 'Neredeyse!', 'Olur böyle şeyler.', 'Bir daha dene.'];
let keyH = null;
// opt: title, lv, exam, redo, coat, done(result), close()
function play(box, qs, opt) {
  let i = 0, res = [], total = qs.length, queue = [...qs], seen = new Set();
  const coat = opt.coat || 'ginger', lv = opt.lv || qs[0].lv;
  const finish = (q, ok, given) => { // first answer counts
    if (!seen.has(q.id)) { seen.add(q.id); res.push({ q, ok, given }); if (ok) { S.mama++; tick(); } }
    if (ok) { if (opt.redo) delete S.miss[q.id]; if (q.c) S.known[q.c.id] = 1; } else { addMiss(q); if (q.c) delete S.known[q.c.id]; }
    save();
  };
  const undo = q => { const r = res.find(x => x.q === q); if (r) { r.ok = true; S.mama++; } const m = S.miss[q.id]; if (m && (--m.n <= 0 || opt.redo)) delete S.miss[q.id]; save(); };
  const frame = (q, inner) => {
    box.innerHTML = `<section class="play ${lv}" aria-live="polite"><div class="phead"><button class="btn alt" data-x>Close</button><div class="bar"><i style="width:${100 * i / queue.length}%"></i></div><span>${i + 1} / ${queue.length}</span></div>${inner}</section>`;
    $('[data-x]', box).onclick = () => { keyH = null; synth && synth.cancel(); opt.close(); };
  };
  const go = () => { i++; i < queue.length ? show() : end(); };
  const feed = (q, ok, html, extra = '') => {
    const f = document.createElement('div');
    f.innerHTML = `<div class="fb ${ok ? 'y' : 'n'}">${catHead(coat, ok ? 'happy' : 'oops')}<div><strong>${ok ? pick(YES) : pick(NO)}</strong>${html}</div></div><div class="acts"><button class="btn" data-n>${i + 1 < queue.length ? 'Next' : 'Finish'}</button>${q.say ? `<button class="btn alt" data-say="${esc(q.say)}">Listen</button>` : ''}${extra}</div>`;
    $('.play', box).append(f); const n = $('[data-n]', f); n.onclick = go; n.focus({ preventScroll:true }); f.scrollIntoView({ block:'nearest', behavior:'smooth' });
    if (q.say) auto(q.say); keyH = null; return f;
  };
  const ask = q => `<div class="kind">${q.kl || KIND[q.k]}</div>`;
  const ctx = q => q.ctx && q.ctx.length ? `<div class="chat ${lv}">${q.ctx.map(l => `<div class="bub ${l.me ? 'me' : ''}">${sayB(l.tr)}<span lang="tr">${esc(l.tr)}</span><small>${esc(l.en)}</small></div>`).join('')}</div>` : '';

  function show() {
    const q = queue[i]; window.scrollTo({ top:Math.max(0, box.getBoundingClientRect().top + scrollY - 80) });
    ({ c:choose, v:choose, l:choose, f:fill, w:write, t:write, o:order, m:match, k:flash })[q.k](q);
  }
  function choose(q) {
    const o = q.mk ? q.mk() : shuf(q.o), lis = q.k === 'l';
    frame(q, ask(q) + (lis ? `<div class="row" style="margin-bottom:14px"><button class="btn big" data-say="${esc(q.say)}">${ICON.replace('<svg', '<svg width="24"')} ${q.lb || 'Play the patient'}</button><button class="btn alt" data-tx>Show the Turkish</button></div><p class="q s" lang="tr" hidden>${esc(q.p)}</p>` : `<div class="q">${esc(q.p)} ${q.k === 'v' && q.dir === 'tr' ? `<button class="say" style="display:inline-grid;vertical-align:middle" data-say="${esc(q.say)}" aria-label="Listen">${ICON}</button>` : ''}</div>`) +
      `<div class="opts">${o.map((x, n) => `<button class="opt" data-o="${n}">${esc(x)}</button>`).join('')}</div>`);
    if (lis) { const tx = $('[data-tx]', box), p = $('.q', box); tx.onclick = () => { p.hidden = false; tx.remove(); }; if (!voice) tx.click(); auto(q.say); }
    if (q.k === 'v' && q.dir === 'tr') auto(q.say);
    const B = $$('.opt', box), choice = n => {
      const ok = o[n] === q.a; finish(q, ok, o[n]); if (opt.exam) return go();
      B.forEach((b, m) => { b.disabled = true; if (o[m] === q.a) b.classList.add('y'); else if (m === n) b.classList.add('n'); });
      feed(q, ok, (ok ? '' : `<p>Right answer: <b>${esc(q.a)}</b></p>`) + (lis ? `<p lang="tr">${esc(q.p)}</p>` : '') + (q.why ? `<p>${esc(q.why)}</p>` : ''));
    };
    B.forEach((b, n) => b.onclick = () => choice(n));
    keyH = e => { const n = +e.key - 1; if (n >= 0 && n < o.length) choice(n); };
  }
  const KEYS = `<div class="keys">${[...'çğıöşüİ'].map(c => `<button type="button" data-k="${c}" aria-label="Letter ${c}">${c}</button>`).join('')}</div>`;
  const bindKeys = inp => $$('[data-k]', box).forEach(b => { b.onmousedown = e => e.preventDefault(); b.onclick = () => { const s = inp.selectionStart, v = inp.value; inp.value = v.slice(0, s) + b.dataset.k + v.slice(inp.selectionEnd); inp.focus(); inp.setSelectionRange(s + 1, s + 1); }; });
  function fill(q) {
    frame(q, ask(q) + `<div class="q">${esc(q.p).replace('___', '<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>')}</div><form><input class="inp" id="answer" lang="tr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type the missing part" aria-label="Missing part">${KEYS}<div class="acts"><button class="btn">Check</button><button type="button" class="btn alt" data-skip>I don’t know</button></div></form>`);
    const inp = $('.inp', box), fm = $('form', box); bindKeys(inp); inp.focus({ preventScroll:true });
    const word = (q.p.split(' ').find(w => w.includes('___')) || '').replace(/[.,?!“”]/g, '');
    const done = v => { const ok = alts(q.a).some(a => norm(v) === norm(a) || norm(v) === norm(word.replace('___', a)) || norm(v) === norm(full(q.p, a))); finish(q, ok, v); if (opt.exam) return go(); inp.disabled = true; $('.acts', fm).remove(); const k = $('.keys', fm); k && k.remove();
      feed(q, ok, `<p lang="tr"><b>${esc(full(q.p, q.a))}</b></p>${q.why ? `<p>${esc(q.why)}</p>` : ''}`); };
    fm.onsubmit = e => { e.preventDefault(); if (inp.value.trim()) done(inp.value); }; $('[data-skip]', box).onclick = () => done('');
  }
  function write(q) {
    if (q.k === 't' && S.set.tiles) return order(q);
    frame(q, ctx(q) + ask(q) + `<div class="q">${esc(q.p)}</div><form><textarea class="inp" id="answer" rows="2" lang="tr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Türkçesi…" aria-label="Your Turkish"></textarea>${KEYS}<div class="acts"><button class="btn">Check</button><button type="button" class="btn alt" data-skip>Show me</button>${q.k === 't' ? '<button type="button" class="btn alt" data-tiles>Use word tiles</button>' : ''}</div></form>`);
    const inp = $('.inp', box), fm = $('form', box); bindKeys(inp); inp.focus({ preventScroll:true });
    inp.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); fm.requestSubmit(); } };
    const tb = $('[data-tiles]', box); if (tb) tb.onclick = () => { S.set.tiles = true; save(); order(q); };
    fm.onsubmit = e => { e.preventDefault(); if (inp.value.trim()) answered(q, inp.value, fm, inp); }; $('[data-skip]', box).onclick = () => answered(q, '', fm, inp);
  }
  function answered(q, v, fm, inp) {
    const j = judge(v, q.a), ok = j === 'ok' || j === 'letters', near = nearest(v, q.a), best = q.k === 'w' ? near : endP(q.p, near); finish(q, ok, v); if (opt.exam) return go();
    if (inp) inp.disabled = true; $('.acts', fm).remove(); const k = $('.keys', fm); k && k.remove();
    const others = alts(q.a).filter(a => a !== near).slice(0, 3);
    let h = j === 'letters' ? '<p>Right words. Watch the Turkish letters:</p>' : j === 'order' ? '<p>You have all the right words, in another order. The neutral order is:</p>' : '';
    h += `<p lang="tr" style="font-size:19px">${ok && j === 'ok' || j === 'empty' ? `<b>${esc(best)}</b>` : markup(v, best)}</p>` + (others.length ? `<p class="soft">Also right: ${others.map(esc).join(' · ')}</p>` : '');
    const f = feed(q, ok, h, !ok && v ? '<button class="btn alt" data-mine>My answer is right too</button>' : '');
    const m = $('[data-mine]', f); if (m) m.onclick = () => { undo(q); m.outerHTML = '<span class="soft">Counted as right</span>'; };
  }
  function order(q) {
    const t = q.k === 't', words = alts(q.a)[0].split(' ');
    const extra = t ? shuf([...new Set(q.pool.flatMap(x => x.split(' ')))].filter(w => !words.map(norm).includes(norm(w)))).slice(0, 3) : [];
    const T = shuf([...words, ...extra]); let sel = [];
    frame(q, (t ? ctx(q) : '') + ask(q) + `<div class="q">${esc(q.p)}</div><form><div class="line" lang="tr"></div><div class="tiles" lang="tr"></div><div class="acts"><button class="btn">Check</button><button type="button" class="btn alt" data-clr>Clear</button>${t ? '<button type="button" class="btn alt" data-type>Type it instead</button>' : ''}</div></form>`);
    const fm = $('form', box), draw = () => {
      $('.line', box).innerHTML = sel.map(n => `<button type="button" class="tile" data-t="${n}">${esc(T[n])}</button>`).join('');
      $('.tiles', box).innerHTML = T.map((w, n) => sel.includes(n) ? '' : `<button type="button" class="tile" data-t="${n}">${esc(w)}</button>`).join('');
      $$('.tile', box).forEach(b => b.onclick = () => { const n = +b.dataset.t; sel = sel.includes(n) ? sel.filter(x => x !== n) : [...sel, n]; draw(); });
    }; draw();
    $('[data-clr]', box).onclick = () => { sel = []; draw(); };
    const ty = $('[data-type]', box); if (ty) ty.onclick = () => { S.set.tiles = false; save(); write(q); };
    fm.onsubmit = e => { e.preventDefault(); if (!sel.length) return; $$('.tile', box).forEach(b => b.disabled = true); answered(q, sel.map(n => T[n]).join(' '), fm); };
  }
  function match(q) {
    const R = shuf(q.pairs.map((p, n) => n)), L = shuf(q.pairs.map((p, n) => n)); let a = null, left = q.pairs.length, slips = 0;
    frame(q, `<div class="kind">${KIND.m}</div><div class="q">${esc(q.p)}</div><div class="opts" style="grid-template-columns:repeat(2,minmax(0,1fr))">${L.map((n, r) => `<button class="opt" lang="tr" data-l="${n}">${esc(q.pairs[n][0])}</button><button class="opt" data-r="${R[r]}">${esc(q.pairs[R[r]][1])}</button>`).join('')}</div>`);
    $$('.opt', box).forEach(b => b.onclick = () => {
      if (b.dataset.l) { $$('.sel', box).forEach(x => x.classList.remove('sel')); a = b; b.classList.add('sel'); auto(q.pairs[+b.dataset.l][0]); return; }
      if (!a) return; if (a.dataset.l === b.dataset.r) { [a, b].forEach(x => { x.classList.remove('sel'); x.classList.add('y'); x.disabled = true; }); a = null; if (!--left) { finish(q, slips < 3, ''); feed(q, true, `<p>${slips ? `All matched, with ${slips} slip${slips > 1 ? 's' : ''}.` : 'All matched without a single slip.'}</p>`); } }
      else { slips++; b.classList.add('n'); setTimeout(() => b.classList.remove('n'), 500); }
    });
  }
  function flash(q) {
    const tf = q.dir === 'tr'; let open = false;
    const mark = ok => { finish(q, ok); if (!ok) queue.splice(Math.min(i + 5, queue.length), 0, q); go(); };
    const draw = () => {
      frame(q, `<button class="card ${lv}" id="card"><small>${open ? '' : 'Tap to turn'}</small><span class="big" lang="${tf ? 'tr' : 'en'}">${esc(q.p)}</span>${open ? `<span class="bk" lang="${tf ? 'en' : 'tr'}">${esc(q.a)}</span>` : ''}${catHead(coat, open ? 'happy' : '')}</button>
      <div class="acts" style="justify-content:center">${open ? '<button class="btn alt big" data-f="0">Again</button><button class="btn big" data-f="1">I knew it</button>' : '<button class="btn big" data-turn>Show the other side</button>'}${open || tf ? `<button class="btn alt big" data-say="${esc(q.say)}">Listen</button>` : ''}</div><p class="soft hint">${open ? 'Swipe the card right if you knew it, left to see it again.' : 'Tap the card to turn it.'} <span class="kb">Keyboard: space, then 1 or 2.</span></p>`);
      const turn = () => { if (!open) { open = true; draw(); if (!tf) auto(q.say); } };
      const card = $('#card', box); let sx = null, moved = false;
      card.onpointerdown = e => { sx = e.clientX; moved = false; };
      card.onpointermove = e => { if (sx === null) return; const dx = e.clientX - sx; if (Math.abs(dx) > 10) moved = true; if (open && moved) card.style.transform = `translateX(${dx}px) rotate(${dx / 28}deg)`; };
      card.onpointerup = card.onpointercancel = e => { if (sx === null) return; const dx = e.clientX - sx; sx = null; card.style.transform = ''; if (open && e.type === 'pointerup' && Math.abs(dx) > 70) mark(dx > 0); };
      card.onclick = () => { if (!moved) turn(); };
      const t = $('[data-turn]', box); if (t) t.onclick = turn;
      $$('[data-f]', box).forEach(b => b.onclick = () => mark(b.dataset.f === '1'));
      keyH = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); turn(); } if (open && e.key === '1') mark(false); if (open && e.key === '2') mark(true); };
    }; draw(); if (tf) auto(q.say);
  }
  function end() {
    keyH = null; const good = res.filter(r => r.ok).length, bad = res.filter(r => !r.ok), pc = Math.round(100 * good / res.length);
    const extra = opt.done ? opt.done({ good, total:res.length, pc, res }) || '' : '';
    const can = bad.filter(r => r.q.k !== 'm');
    box.innerHTML = `<section class="play ${lv}"><div class="row" style="flex-wrap:nowrap;align-items:flex-end;gap:20px"><div style="width:130px;flex:none">${catSvg(coat, 'sit', pc >= 70 ? 'happy' : '')}</div><div><h2>${good} of ${res.length} right</h2><p style="margin-top:8px">${pc === 100 ? 'Purrfect. Not one slip.' : pc >= 70 ? 'Very good. The cats approve.' : pc >= 40 ? 'A solid start. Go over the missed ones once more.' : 'Hard round. Read the explanation again, then redo the missed ones.'}</p>${extra}</div></div>
      ${can.length ? `<h3 style="margin-top:22px">What you missed</h3><ul class="missed">${can.map(r => `<li><div><span class="soft">${esc(r.q.p)}</span><b lang="tr">${esc(shown(r.q))}</b>${r.q.why ? `<span style="font-size:15px">${esc(r.q.why)}</span>` : ''}</div>${r.q.say ? sayB(r.q.say) : ''}</li>`).join('')}</ul>` : ''}
      <div class="acts">${can.length ? `<button class="btn big" data-redo>Redo the ${can.length} I missed</button>` : ''}<button class="btn ${can.length ? 'alt' : ''} big" data-again>Start again</button><button class="btn alt big" data-x>Done</button></div>${can.length ? '<p class="soft" style="margin:14px 0 0;font-size:15px">They are also waiting under Mistakes until you get them right in a redo round.</p>' : ''}</section>`;
    window.scrollTo({ top:Math.max(0, box.getBoundingClientRect().top + scrollY - 80) });
    const rd = $('[data-redo]', box); if (rd) rd.onclick = () => play(box, shuf(can.map(r => r.q)), { ...opt, exam:false, redo:true, done:null });
    $('[data-again]', box).onclick = () => opt.again ? opt.again() : play(box, qs, opt); $('[data-x]', box).onclick = opt.close;
  }
  show();
}
document.addEventListener('keydown', e => { if (keyH && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && !e.metaKey && !e.ctrlKey) keyH(e); });

/* ---------- pages ---------- */
const catOf = (l, awake) => awake ? catSvg(l.cat[1], 'sit', 'happy', ACC[l.id] || '') : catSvg(l.cat[1], 'loaf', 'sleep');
const ACC = { 'a1-2':'glasses', 'a1-6':'cap', 'a1-7':'bell', 'a2-1':'cap', 'a2-6':'bell', 'b1-1':'scarf', 'b1-6':'cap', 'b1-7':'glasses', 'b2-2':'scarf', 'b2-5':'glasses', 'b2-1':'bell' };
const header = (lv, h, p, extra = '') => `<header class="band lvhead ${lv}">${scene(lv)}<div class="in"><h1>${h}</h1><p>${p}</p>${extra}</div></header>`;

function home() {
  const nx = LESSONS.find(l => !S.done[l.id]), n = missIds().length, aw = LESSONS.filter(l => S.done[l.id]).length;
  main.innerHTML = `<header class="band hero">${scene('home')}<div class="in"><h1>Kedi Dili</h1><p>Learn Turkish with the cats who run Istanbul. Four levels, from your first merhaba to cat proverbs, and a full section for doctors.</p><div class="row"><a class="btn big" href="#${nx ? nx.id : 'test'}">${aw ? 'Carry on' : 'Start with A1'}</a><a class="btn alt big" href="#clinic">Medical Turkish</a></div></div></header>
  <nav class="lv4" aria-label="Levels">${['A1', 'A2', 'B1', 'B2'].map(v => { const L = LESSONS.filter(l => l.lv === v), d = L.filter(l => S.done[l.id]).length; return `<a class="${v}" href="#${v.toLowerCase()}"><strong>${v}</strong><span>${LV[v].where}</span><small>${d ? `${d} of ${L.length} cats awake` : `${L.length} lessons`}</small>${catSvg(...LV[v].cat)}</a>`; }).join('')}</nav>
  <section class="band next"><h2>${n ? `${n} mistake${n > 1 ? 's' : ''} waiting for another go` : nx ? `Next: ${nx.t}` : 'Every lesson done'}</h2><p style="margin-top:8px">${n ? 'Anything you get wrong anywhere on the site is kept until you get it right in a redo round.' : nx ? `${nx.cat[0]} is asleep in this lesson. Get 60% of the exercises right to wake up the cat.` : 'All the cats are awake. Try the B2 test.'}</p><div class="today"><span><b>${today()}</b> right today, goal 20</span><div class="bar"><i style="width:${Math.min(100, today() * 5)}%"></i></div><span><b>${streak()}</b>-day streak</span></div><div class="row"><a class="btn" href="#${n ? 'mistakes' : nx ? nx.id : 'test'}">${n ? 'Redo my mistakes' : nx ? 'Open the lesson' : 'Go to tests'}</a><a class="btn alt" href="#stories">Read a story</a><a class="btn alt" href="#translate">Translate something</a><a class="btn alt" href="#cheat">Cheat sheet</a></div></section>
  <section class="band medband">${catSvg('grey', 'sit', 'happy', 'doc')}<div><h2>Dr. Pati’s clinic</h2><p style="margin:10px 0 18px">For doctors with Turkish-speaking patients: ${DECKS.filter(d => d.lv === 'MED').reduce((a, d) => a + d.c.length, 0)} words and phrases, from taking a history to breaking bad news, what patients really say, and four full consultations where you play the doctor.</p><div class="row"><a class="btn" href="#clinic">Open the clinic</a><a class="btn" href="#clinic-vocab">Medical vocab</a><a class="btn" href="#clinic-consult">Consultations</a><a class="btn" href="#clinic-test">Medical test</a></div></div></section>
  <section class="band night"><h2>${aw ? `${aw} of ${LESSONS.length} cats awake` : `${LESSONS.length} cats are asleep`}</h2><p style="margin-top:8px">Each lesson belongs to one cat. Finish its exercises and it wakes up.</p><div class="gallery">${LESSONS.map(l => `<a href="#${l.id}" class="${S.done[l.id] ? '' : 'no'}">${S.done[l.id] ? catSvg(l.cat[1], 'sit', 'happy', ACC[l.id] || '') : catSvg(l.cat[1], 'loaf', 'sleep')}${l.cat[0]}</a>`).join('')}</div></section>`;
}
function level(lv) {
  const L = LESSONS.filter(l => l.lv === lv), v = LV[lv];
  main.innerHTML = header(lv, `${lv} · ${v.where}`, v.line) + `<nav class="facade" aria-label="Lessons">${L.map((l, i) => { const d = S.done[l.id]; return `<a class="flat" style="--w:${v.w[(i + (i / 4 | 0)) % 4]}" href="#${l.id}"><span class="win ${d ? '' : 'zz'}">${catOf(l, d)}</span><strong>${l.t}</strong><em lang="tr">${l.tr}</em><small>${d ? `${l.cat[0]} is awake · best ${d}%` : `${l.cat[0]} is asleep`}</small></a>`; }).join('')}
  <a class="flat" style="--w:${v.w[L.length % 4]}" href="#test"><span class="win">${catSvg(v.cat[0], 'loaf', '')}</span><strong>${lv} test</strong><em>Twenty questions on everything here</em><small>${S.best[lv] ? `Best ${S.best[lv]}%` : 'Not taken yet'}</small></a></nav>
  <section class="band"><h2>What you’ll be able to do</h2><p style="margin:10px 0 18px">${v.t}</p><div class="row"><button class="btn" data-mix>Mixed ${lv} practice, 15 questions</button><button class="btn alt" data-voc>${lv} vocabulary</button><button class="btn alt" data-tra>${lv} translation</button>${lv === 'A1' ? '<button class="btn alt" data-num>Number practice</button><button class="btn alt" data-clk>Clock practice</button>' : ''}<a class="btn alt" href="#cheat">Cheat sheet</a></div><div id="stage" style="margin-top:24px"></div></section>`;
  const st = $('#stage'), mix = () => play(st, shuf(L.flatMap(l => l.q.filter(q => q.k !== 'm'))).slice(0, 15), { lv, coat:v.cat[0], close:() => st.innerHTML = '', again:mix });
  $('[data-mix]').onclick = mix;
  const gen = (sel, mk) => { const b = $(sel); if (b) b.onclick = () => { const run = () => play(st, mk(), { lv, coat:v.cat[0], close:() => st.innerHTML = '', again:run }); run(); }; }; gen('[data-num]', numSet); gen('[data-clk]', clockSet);
  $('[data-voc]').onclick = () => { VF.lv = lv; location.hash = 'vocab'; }; $('[data-tra]').onclick = () => { TF = lv; location.hash = 'translate'; };
}
const table = t => { const r = t.split('\n').map(x => x.split('|')); return `<div class="scroll"><table><thead><tr>${r[0].map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${r.slice(1).map(x => `<tr>${x.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; };
const pipes = t => t.split('\n').map(r => r.split('|'));
function minis(l) {
  const P = PLUS[l.id]; if (!P) return {};
  const so = P.so.split('|');
  return {
    tf:`<div class="mini"><h3>Quick check: true or false?</h3>${pipes(P.tf).map(([q, a, w]) => `<div class="tfr" data-a="${a}"><p>${q}</p><div class="row"><button class="opt" data-v="T">True</button><button class="opt" data-v="F">False</button></div><p class="why" hidden>${w}</p></div>`).join('')}</div>`,
    so:`<div class="mini"><h3>Sort them: tap a word, then tap its basket</h3><div class="tiles pool">${shuf(so[2].split(';')).map(x => { const [w, b] = x.split('='); return `<button class="tile" data-b="${b}">${w}</button>`; }).join('')}</div><div class="bk2"><div class="basket" data-b="A" tabindex="0" role="button"><strong>${so[0]}</strong></div><div class="basket" data-b="B" tabindex="0" role="button"><strong>${so[1]}</strong></div></div><p class="why" hidden>All sorted.</p></div>`,
    er:`<section class="sec"><h2>Common mistakes</h2><p>Learners make these again and again. Tap the sentence you think is right.</p><div class="mini">${pipes(P.er).map(([w, r, y, c]) => `<div class="tfr">${c ? `<p class="soft">${c}</p>` : ''}<div class="opts">${shuf([[w, 0], [r, 1]]).map(([t, ok]) => `<button class="opt" lang="tr" data-ok="${ok}">${t}</button>`).join('')}</div><p class="why" hidden><b lang="tr">${r}</b> ${sayB(r)}<br>${y}</p></div>`).join('')}</div></section>`,
    dg:`<section class="sec"><h2>In real life</h2><p>The same grammar in a short conversation. Listen, say it aloud, then tap a line to check its meaning.</p><div class="chat talk">${pipes(P.dg).map(([t, e], i) => `<div class="bub ${i % 2 ? 'me' : ''}" tabindex="0">${sayB(t.replace(/^– /, ''))}<span lang="tr">${t.replace(/^– /, '')}</span><small hidden>${e}</small></div>`).join('')}</div><button class="btn alt" data-all>Show all the English</button></section>`
  };
}
function miniClick(e) {
  const b = e.target.closest('button, .basket, .bub'); if (!b || e.target.closest('[data-say]')) return;
  const row = b.closest('.tfr'), mini = b.closest('.mini');
  if (b.dataset.v && row && !row.dataset.done) { const ok = b.dataset.v === row.dataset.a; b.classList.add(ok ? 'y' : 'n'); if (!ok) $(`[data-v="${row.dataset.a}"]`, row).classList.add('y'); }
  else if (b.dataset.ok && row && !row.dataset.done) { b.classList.add(b.dataset.ok === '1' ? 'y' : 'n'); $('[data-ok="1"]', row).classList.add('y'); }
  else if (b.matches('.pool .tile')) { $$('.pool .sel', mini).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); return; }
  else if (b.matches('.basket')) { const t = $('.pool .sel', mini); if (!t) return; if (t.dataset.b === b.dataset.b) { t.classList.remove('sel'); t.classList.add('y'); t.disabled = true; b.append(t); if (!$('.pool .tile', mini)) $('.why', mini).hidden = false; } else { t.classList.add('n'); setTimeout(() => t.classList.remove('n'), 500); } return; }
  else if (b.matches('.talk .bub')) { const s = $('small', b); s.hidden = !s.hidden; return; }
  else if (b.dataset.all !== undefined) { $$('.talk small', b.closest('.sec')).forEach(x => x.hidden = false); b.remove(); return; }
  else return;
  row.dataset.done = 1; $$('.opt', row).forEach(x => x.disabled = true); $('.why', row).hidden = false;
}
function lesson(l) {
  const k = LESSONS.indexOf(l), nx = LESSONS[k + 1], d = S.done[l.id], M = minis(l);
  main.innerHTML = `<div class="band ${l.lv}"><p><a href="#${l.lv.toLowerCase()}">All ${l.lv} lessons</a></p><h1>${l.t}</h1><p class="soft" lang="tr" style="font-size:20px;margin:6px 0 28px">${l.tr}</p><div class="lesson"><article>${l.secs.map((s, i) => `<section class="sec"><h2>${s.h}</h2><p>${s.p || ''}</p>${s.tb ? table(s.tb) : ''}${s.ex ? `<ul class="ex">${s.ex.split('\n').map(e => { const [tr, en] = e.split('|'); return `<li>${sayB(tr.includes('→') ? tr.replace('→', ',') : tr)}<div><b lang="tr">${tr}</b><span>${en}</span></div></li>`; }).join('')}</ul>` : ''}${s.tip ? `<p class="tip">${s.tip}</p>` : ''}</section>${(i === 0 ? M.tf : i === 1 ? M.so : '') || ''}`).join('')}${M.er || ''}${M.dg || ''}</article>
  <aside><div>${catOf(l, d)}<div><h3>${l.cat[0]}</h3><p style="margin:6px 0 0">${d ? l.cat[2] : `Fast asleep. Get 60% of the exercises right to wake ${l.cat[0]} up.`}</p></div></div></aside></div>
  <h2 id="pr" style="margin:10px 0 16px">Main exercises: ${l.q.length} questions</h2><div id="stage"></div>${nx ? `<p style="margin-top:28px"><a class="btn alt" href="#${nx.id}">Next lesson: ${nx.t}</a></p>` : ''}</div>`;
  main.onclick = miniClick;
  const st = $('#stage'), idle = () => { st.innerHTML = `<div class="play ${l.lv}"><p>Choose, fill, build and match. Every answer is explained, and whatever you miss is saved for later.</p><button class="btn big">Start the exercises</button></div>`; $('.btn', st).onclick = run; };
  const run = () => play(st, [...l.q.slice(0, -1), l.q[l.q.length - 1]], { lv:l.lv, coat:l.cat[1], close:idle, again:run, done:r => { const was = S.done[l.id]; if (r.pc >= 60) { S.done[l.id] = Math.max(was || 0, r.pc); save(); $('aside>div', main).innerHTML = `${catOf(l, 1)}<div><h3>${l.cat[0]}</h3><p style="margin:6px 0 0">${l.cat[2]}</p></div>`; return was ? '' : `<p><b>${l.cat[0]} is awake!</b> ${l.cat[2]}</p>`; } return `<p>${l.cat[0]} is still asleep. 60% wakes the cat up.</p>`; } });
  idle();
}

/* ---------- vocabulary ---------- */
const VF = { med:false, lv:'A1', kind:'' };
function vocab(med) {
  VF.med = med; const lv = med ? 'MED' : VF.lv;
  main.innerHTML = header(med ? 'MED' : 'A2', med ? 'Medical vocabulary' : 'Vocabulary', med ? 'Dr. Pati’s word bank: what you ask, what patients answer, and everything on the chart.' : 'Flashcards, quizzes and lists. Words, phrases and whole sentences for every level.') +
  `<section class="band"><div class="seg" role="group"><button data-m="" aria-pressed="${!med}">Everyday Turkish</button><button data-m="1" class="med" aria-pressed="${med}">For doctors</button></div><div id="vbox"></div></section>`;
  $$('[data-m]').forEach(b => b.onclick = () => location.hash = b.dataset.m ? 'vocab-medical' : 'vocab'); decks();
}
function decks() {
  const box = $('#vbox'), D = DECKS.filter(d => (VF.med ? d.lv === 'MED' : d.lv !== 'MED' && (VF.lv === 'all' || d.lv === VF.lv)) && (!VF.kind || d.k === VF.kind));
  const all = D.flatMap(d => d.c), kn = all.filter(c => S.known[c.id]).length;
  box.innerHTML = `<div class="row" style="margin-top:18px">${VF.med ? '' : `<label>Level <select class="sel" id="vlv">${['all', 'A1', 'A2', 'B1', 'B2'].map(x => `<option value="${x}" ${x === VF.lv ? 'selected' : ''}>${x === 'all' ? 'All levels' : LNAME[x]}</option>`).join('')}</select></label>`}<label>Show <select class="sel" id="vk"><option value="">Words, phrases and sentences</option>${Object.entries(KN).map(([k, t]) => `<option value="${k}" ${k === VF.kind ? 'selected' : ''}>${t}</option>`).join('')}</select></label><label>Find <input class="sel" id="vq" type="search" placeholder="Turkish or English"></label></div>${voiceNote()}<div id="vres"></div>`;
  const list = () => {
    $('#vres').innerHTML = `<div class="decks">${all.length ? `<button class="deck ${VF.med ? 'MED' : VF.lv === 'all' ? 'B1' : VF.lv}" data-d="mix"><strong>Surprise mix</strong><small>20 cards from everything shown here, unknown ones first</small><small>${kn} of ${all.length} known</small><div class="bar"><i style="width:${100 * kn / all.length}%"></i></div></button>` : ''}${D.map(d => { const n = d.c.filter(c => S.known[c.id]).length; return `<button class="deck ${d.lv}" data-d="${d.id}"><strong>${d.t}</strong><small>${VF.med ? (d.who ? d.who + ' · ' : '') : d.lv + ' · '}${d.c.length} ${KN[d.k].toLowerCase()}</small><small>${n ? `${n} known` : 'New'}</small><div class="bar"><i style="width:${100 * n / d.c.length}%"></i></div></button>`; }).join('')}</div>`;
    $$('[data-d]').forEach(b => b.onclick = () => deck(b.dataset.d === 'mix' ? { t:'Surprise mix', lv:D[0].lv, c:[...shuf(all.filter(c => !S.known[c.id])), ...shuf(all.filter(c => S.known[c.id]))].slice(0, 20) } : D.find(d => d.id === b.dataset.d)));
  };
  list();
  const a = $('#vlv'); if (a) a.onchange = () => { VF.lv = a.value; decks(); }; $('#vk').onchange = e => { VF.kind = e.target.value; decks(); };
  $('#vq').oninput = e => { const v = fold(norm(e.target.value)); if (!v) return list(); const pool = DECKS.filter(d => VF.med === (d.lv === 'MED')).flatMap(d => d.c).filter(c => fold(norm(c.tr)).includes(v) || fold(norm(c.en)).includes(v)).slice(0, 60); $('#vres').innerHTML = pool.length ? rows(pool) : '<p class="note">No match. Try a shorter piece of the word.</p>'; };
}
const rows = c => `<ul class="list">${c.map(x => `<li>${sayB(x.tr)}<b lang="tr">${esc(x.tr)}</b><span>${esc(x.en)}</span></li>`).join('')}</ul>`;
function deck(d) {
  const box = $('#vbox'), s = S.set;
  box.innerHTML = `<div class="${d.lv}" style="margin-top:22px"><button class="lnk" data-b>All decks</button><h2>${d.t}</h2><div class="row" style="margin:16px 0"><label>Direction <select class="sel" id="dir"><option value="tr">Turkish to English</option><option value="en">English to Turkish</option><option value="mix">Both ways, mixed</option></select></label><label class="chk"><input type="checkbox" id="au"> Say the Turkish automatically</label><label class="chk"><input type="checkbox" id="sl"> Slow voice</label><label class="chk"><input type="checkbox" id="nw"> Only cards I don’t know yet</label></div>${voiceNote()}<div class="row"><button class="btn big" data-g="k">Flashcards</button><button class="btn alt big" data-g="v">Quiz</button><button class="btn alt big" data-g="h">Listen</button><button class="btn alt big" data-g="w">Write it</button></div><div id="stage" style="margin-top:22px">${rows(d.c)}</div></div>`;
  const D = $('#dir'), st = $('#stage'); D.value = s.dir; $('#au').checked = s.auto; $('#sl').checked = s.slow;
  D.onchange = () => { s.dir = D.value; save(); }; $('#au').onchange = e => { s.auto = e.target.checked; save(); }; $('#sl').onchange = e => { s.slow = e.target.checked; save(); };
  $('[data-b]').onclick = () => { keyH = null; decks(); };
  $$('[data-g]').forEach(b => b.onclick = () => { const run = () => {
    let c = $('#nw').checked ? d.c.filter(x => !S.known[x.id]) : d.c; if (!c.length) { st.innerHTML = '<p class="note">You know every card in this deck. Untick “Only cards I don’t know yet” to go round again.</p>'; return; }
    play(st, shuf(c).map(x => vq(x, b.dataset.g, b.dataset.g === 'w' ? 'en' : b.dataset.g === 'h' ? 'tr' : s.dir === 'mix' ? pick(['tr', 'en']) : s.dir)), { lv:d.lv, coat:d.lv === 'MED' ? 'grey' : LV[d.lv].cat[0], close:() => st.innerHTML = rows(d.c), again:run }); }; run(); });
}

/* ---------- stories ---------- */
const gr = g => g.replace(/-[^\s,]+/g, m => `<span style="white-space:nowrap">${m}</span>`);
function stories() {
  main.innerHTML = header('B1', 'Stories', STORIES.length + ' Istanbul tales with at least one cat in each. Tap any word for its meaning. The highlighted words are grammar from your lessons.') + `<section class="band"><div class="shelf">${STORIES.map((s, i) => `<a class="${s.lv}" href="#${s.id}"><div><small>${s.lv} · ${s.place}</small><strong lang="tr">${s.t}</strong><small>${s.en}</small><small>${S.read[s.id] ? `Read · questions ${S.read[s.id]}%` : `Grammar: ${gr(s.g)}`}</small></div>${catSvg(SC[s.id][0], 'sit', i % 2 ? 'happy' : '', SC[s.id][1])}</a>`).join('')}</div></section>`;
}
function story(s) {
  let n = 0; const G = [], L = [];
  const body = s.x.split('\n\n').map(p => `<p>${p.split('\n').map(line => { const [tr, en] = line.split(' // '); const words = tr.split(' ').map(t => { const g = t[0] === '*', [w, m, les] = (g ? t.slice(1) : t).split('|'); G.push({ w, m:(m || '').replace(/_/g, ' '), les }); return /^[–—]$/.test(w) ? '– ' : `<span class="w ${g ? 'g' : ''}" data-w="${G.length - 1}">${w}</span>`; }).join(' '); L.push(tr.split(' ').map(t => t.replace('*', '').split('|')[0]).join(' ')); return `<span class="ln ${/^[–—]/.test(tr) ? 'd' : ''}">${words} ${sayB(L[n++].replace('– ', ''))}<i>${en}</i></span>`; }).join(' ')}</p>`).join('');
  main.innerHTML = `<div class="band ${s.lv}"><p><a href="#stories">All stories</a></p><h1 lang="tr">${s.t}</h1><p class="soft" style="font-size:20px;margin:6px 0 4px">${s.en} · ${s.lv} · ${s.place}</p><p class="soft">Grammar in this story: ${gr(s.g)}</p><div class="row" style="margin:14px 0 22px"><label class="chk"><input type="checkbox" id="hl" ${S.set.hl ? 'checked' : ''}> Highlight grammar</label><label class="chk"><input type="checkbox" id="en"> Show English</label><label class="chk"><input type="checkbox" id="sl" ${S.set.slow ? 'checked' : ''}> Slow voice</label><button class="btn alt" id="pa">Read it to me</button></div>${voiceNote()}<article class="read ${S.set.hl ? 'gr' : ''}" lang="tr">${body}</article><h2 style="margin:26px 0 16px">Did you follow the story?</h2><div id="stage"></div></div>`;
  const rd = $('.read'); $('#hl').onchange = e => { S.set.hl = e.target.checked; save(); rd.classList.toggle('gr', S.set.hl); }; $('#en').onchange = e => rd.classList.toggle('en', e.target.checked); $('#sl').onchange = e => { S.set.slow = e.target.checked; save(); };
  const pa = $('#pa'), lns = $$('.ln', rd), unmark = () => { const x = $('.ln.now', rd); x && x.classList.remove('now'); }; let playing = false;
  pa.onclick = () => { if (!synth) return; synth.cancel(); unmark(); if (playing) { playing = false; pa.textContent = 'Read it to me'; return; } playing = true; pa.textContent = 'Stop reading';
    L.forEach((t, i) => { const u = new SpeechSynthesisUtterance(t.replace(/^– /, '')); u.lang = 'tr-TR'; if (voice) u.voice = voice; u.rate = S.set.slow ? .65 : .92; u.onstart = () => { unmark(); lns[i].classList.add('now'); lns[i].scrollIntoView({ block:'center', behavior:'smooth' }); }; if (i === L.length - 1) u.onend = () => { playing = false; pa.textContent = 'Read it to me'; unmark(); }; synth.speak(u); }); };
  rd.onclick = e => { const old = $('.pop', rd); if (e.target.closest('.pop')) return; old && old.remove(); const was = $('.w.on', rd); was && was.classList.remove('on'); const w = e.target.closest('.w'); if (!w || w === was) return; const g = G[+w.dataset.w], l = g.les && LESSONS.find(x => x.id === g.les); w.classList.add('on');
    const p = document.createElement('div'); p.className = 'pop'; p.lang = 'en'; p.innerHTML = `<b lang="tr">${g.w.replace(/[.,:!?“”]/g, '')}</b><br>${g.m}${l ? `<a href="#${l.id}">Grammar: ${l.t} (${l.lv})</a>` : ''}`; rd.append(p);
    const r = w.getBoundingClientRect(), b = rd.getBoundingClientRect(); p.style.left = Math.max(0, Math.min(r.left - b.left, b.width - p.offsetWidth)) + 'px'; p.style.top = r.bottom - b.top + 4 + 'px'; say(g.w); };
  const st = $('#stage'), idle = () => { st.innerHTML = `<div class="play"><button class="btn big">Answer ${s.qq.length} questions</button></div>`; $('.btn', st).onclick = run; };
  const run = () => play(st, s.qq, { lv:s.lv, coat:LV[s.lv].cat[0], close:idle, again:run, done:r => { S.read[s.id] = Math.max(S.read[s.id] || 0, r.pc); save(); } }); idle();
}

/* ---------- translate ---------- */
let TF = 'A1';
function translate(med) {
  const lv = med ? 'MED' : TF;
  main.innerHTML = header(med ? 'MED' : 'A1', med ? 'Medical translation' : 'Translate', med ? 'Say it to the patient in Turkish, then understand what comes back. Polite siz forms throughout.' : 'One sentence at a time, from English into Turkish. Different right answers are accepted, and the ones you miss are kept for later.') +
  `<section class="band"><div class="seg" role="group"><button data-m="" aria-pressed="${!med}">Everyday Turkish</button><button data-m="1" class="med" aria-pressed="${med}">For doctors</button></div><div class="row" style="margin-top:18px">${med ? '' : `<label>Level <select class="sel" id="tlv">${['A1', 'A2', 'B1', 'B2'].map(x => `<option value="${x}" ${x === lv ? 'selected' : ''}>${LNAME[x]}</option>`).join('')}</select></label>`}<label class="chk"><input type="checkbox" id="ti" ${S.set.tiles ? 'checked' : ''}> Word tiles instead of typing</label><label class="chk"><input type="checkbox" id="au" ${S.set.auto ? 'checked' : ''}> Say the answer</label></div><div id="stage"></div></section>`;
  $$('[data-m]').forEach(b => b.onclick = () => location.hash = b.dataset.m ? 'translate-medical' : 'translate');
  $('#ti').onchange = e => { S.set.tiles = e.target.checked; save(); }; $('#au').onchange = e => { S.set.auto = e.target.checked; save(); };
  const t = $('#tlv'); if (t) t.onchange = () => { TF = t.value; translate(false); };
  const st = $('#stage'), sets = TRANS.filter(s => s.lv === lv), K = { s:'sentences', t:'sentences, one story', d:'lines to say', l:'patients to understand' };
  const menu = () => { st.innerHTML = `<div class="decks"><button class="deck ${lv}" data-s="mix"><strong>Quick mix</strong><small>10 random sentences</small></button>${sets.map((s, i) => `<button class="deck ${lv}" data-s="${i}"><strong>${s.t}</strong><small>${s.q.length} ${K[s.kind]}</small><small>${S.best[s.id] ? `Best ${S.best[s.id]}%` : 'New'}</small></button>`).join('')}</div>${med ? '<p class="note">Dr. Pati teaches language, not medicine. For consent, diagnoses and anything critical, use a qualified interpreter.</p>' : ''}`;
    $$('[data-s]', st).forEach(b => b.onclick = () => { const run = () => { const s = sets[+b.dataset.s], qs = s ? (s.kind === 's' || s.kind === 'l' ? shuf(s.q) : s.q) : shuf(sets.filter(x => x.kind === 's' || x.kind === 'l').flatMap(x => x.q)).slice(0, 10);
      st.innerHTML = '<div style="margin-top:20px"></div>'; play(st.firstChild, qs, { lv, coat:LV[lv].cat[0], close:menu, again:run, done:r => { if (s) { S.best[s.id] = Math.max(S.best[s.id] || 0, r.pc); save(); } } }); }; run(); }); };
  menu();
}

/* ---------- tests ---------- */
function build(lv) {
  const own = shuf(TQ[lv]).slice(0, lv === 'MED' ? 12 : 11), pool = DECKS.filter(d => d.lv === lv), w = shuf(pool.flatMap(d => d.c)), v = w.slice(0, lv === 'MED' ? 5 : 5).map((c, i) => vq(c, 'v', i % 2 ? 'en' : 'tr'));
  const rest = lv === 'MED' ? shuf(TRANS.filter(t => t.id === 'm-listen')[0].q).slice(0, 3) : shuf(LESSONS.filter(l => l.lv === lv).flatMap(l => l.q.filter(q => q.k === 'f' || q.k === 'o'))).slice(0, 4);
  return [...shuf([...own, ...v]), ...rest];
}
function tests(med) {
  main.innerHTML = header('B2', 'Tests', 'Twenty questions, no hints until the end. Then you see every answer, and you can redo what you missed.') + `<section class="band"><div id="stage"></div></section>`;
  const st = $('#stage'), T = [['A1'], ['A2'], ['B1'], ['B2'], ['MED']];
  const run = k => { const qs = k === 'place' ? ['A1', 'A2', 'B1', 'B2'].flatMap(l => shuf(TQ[l]).slice(0, 6)) : build(k);
    play(st, qs, { lv:k === 'place' ? 'B1' : k, exam:true, coat:k === 'place' ? 'calico' : LV[k].cat[0], close:menu, again:() => run(k), done:r => {
      if (k !== 'place') { S.best[k] = Math.max(S.best[k] || 0, r.pc); save(); return `<p><b>${r.pc}%.</b> ${r.pc >= 70 ? (k === 'MED' ? 'Dr. Pati would let you run the ward round.' : `You have a good hold on ${k}.`) : `70% is the pass mark for ${k === 'MED' ? 'the clinic' : k}.`}</p>`; }
      let s = 'B2'; for (const l of ['A1', 'A2', 'B1', 'B2']) { const x = r.res.filter(y => y.q.lv === l); if (x.filter(y => y.ok).length < 4) { s = l; break; } } return `<p>Start at <a href="#${s.toLowerCase()}"><b>${s}</b></a>. ${['A1', 'A2', 'B1', 'B2'].map(l => `${l}: ${r.res.filter(y => y.q.lv === l && y.ok).length}/6`).join(' · ')}</p>`; } }); };
  const menu = () => { st.innerHTML = `<div class="decks">${T.map(([k]) => `<button class="deck ${k}" data-t="${k}"><strong>${k === 'MED' ? 'Medical test' : k + ' test'}</strong><small>20 questions: ${k === 'MED' ? 'symptoms, instructions, understanding patients' : 'grammar, words, sentences'}</small><small>${S.best[k] ? `Best ${S.best[k]}%${S.best[k] >= 70 ? ', passed' : ''}` : 'Not taken yet'}</small><div class="bar"><i style="width:${S.best[k] || 0}%"></i></div></button>`).join('')}<button class="deck B1" data-t="place"><strong>Where should I start?</strong><small>24 questions across all four levels</small></button></div>`; $$('[data-t]', st).forEach(b => b.onclick = () => run(b.dataset.t)); };
  med ? run('MED') : menu();
}

/* ---------- mistakes ---------- */
let MF = '';
function mistakes() {
  const ids = missIds().sort((a, b) => S.miss[b].t - S.miss[a].t), all = ids.map(i => BANK.get(i)), groups = [...new Set(all.map(q => q.g))]; if (MF && !groups.includes(MF)) MF = '';
  const Q = MF ? all.filter(q => q.g === MF) : all;
  main.innerHTML = `<section class="band"><div class="row" style="flex-wrap:nowrap;gap:22px;align-items:flex-end"><div style="width:140px;flex:none">${catSvg('calico', 'sit', all.length ? 'oops' : 'happy')}</div><div><h1>Mistakes</h1><p style="margin-top:8px">${all.length ? 'Everything you got wrong, from every tab. Answer one correctly in a redo round and it leaves the list.' : 'Nothing here. Whatever you miss in lessons, vocab, stories, translation or tests will wait for you on this page.'}</p></div></div>
  ${all.length ? `<div class="row" style="margin:20px 0"><div class="seg" role="group"><button data-g="" aria-pressed="${!MF}">All ${all.length}</button>${groups.map(g => `<button data-g="${g}" class="${/Med/.test(g) ? 'med' : ''}" aria-pressed="${MF === g}">${g} ${all.filter(q => q.g === g).length}</button>`).join('')}</div></div><div id="stage"><button class="btn big" data-r>Redo ${Q.length > 20 ? 'the latest 20' : Q.length > 1 ? `these ${Q.length}` : 'this one'}</button><ul class="missed">${Q.map(q => `<li><div><span class="soft" style="font-size:15px">${esc(q.from)}${S.miss[q.id].n > 1 ? ` · missed ${S.miss[q.id].n} times` : ''}</span><b>${esc(q.p)}</b><details><summary>Show the answer</summary><span lang="tr">${esc(shown(q))}</span>${q.why ? `<br>${esc(q.why)}` : ''}</details></div><div class="row">${q.say ? sayB(q.say) : ''}<button class="btn alt" data-del="${q.id}" aria-label="Remove from the list">Remove</button></div></li>`).join('')}</ul></div>` : '<p style="margin-top:20px"><a class="btn" href="#test">Take a test</a></p>'}</section>`;
  $$('[data-g]').forEach(b => b.onclick = () => { MF = b.dataset.g; mistakes(); }); $$('[data-del]').forEach(b => b.onclick = () => { delete S.miss[b.dataset.del]; save(); mistakes(); });
  const r = $('[data-r]'); if (r) r.onclick = () => play($('#stage'), shuf(Q.slice(0, 20)), { lv:'B1', coat:'calico', redo:true, close:mistakes, again:mistakes });
}

const sayAll = (texts, onI, onEnd) => { if (!synth) return; synth.cancel(); texts.forEach((t, i) => { const u = new SpeechSynthesisUtterance(t); u.lang = 'tr-TR'; if (voice) u.voice = voice; u.rate = S.set.slow ? .65 : .92; u.onstart = () => onI && onI(i); if (i === texts.length - 1) u.onend = () => onEnd && onEnd(); synth.speak(u); }); };
const CSUB = [['', 'Overview'], ['vocab', 'Vocab'], ['consult', 'Consultations'], ['listen', 'Understand patients'], ['translate', 'Say it'], ['test', 'Test'], ['guide', 'Guide']];
function clinic(sub) {
  const M = TRANS.filter(s => s.lv === 'MED'), K = k => M.filter(s => s.kind === k), cards = DECKS.filter(d => d.lv === 'MED').flatMap(d => d.c), kn = cards.filter(c => S.known[c.id]).length;
  main.innerHTML = (sub ? `<div class="band MED" style="padding-bottom:0"><h1>Dr. Pati’s clinic</h1></div>` : header('MED', 'Dr. Pati’s clinic', 'Turkish for doctors: the words, the questions, what patients answer, and whole consultations to rehearse.')) +
    `<section class="band MED" style="padding-top:18px"><nav class="seg cseg" aria-label="Clinic sections">${CSUB.map(([h, t]) => `<a href="#clinic${h ? '-' + h : ''}" ${h === sub ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav><div id="cl"></div></section>`;
  const box = $('#cl'), cur = $('.cseg [aria-current]'); if (cur) $('.cseg').scrollLeft = cur.offsetLeft - 60;
  const sets = (list, intro, word) => { const menu = () => {
    box.innerHTML = `<p class="lead">${intro}</p><div class="decks">${list.map((s, i) => `<div class="ctile"><strong>${s.t.replace('Consultation: ', '').replace(/^./, c => c.toUpperCase())}</strong><small>${s.q.length} ${word}${S.best[s.id] ? ` · best ${S.best[s.id]}%` : ''}</small><div class="row"><button class="btn" data-s="${i}">Practise</button>${s.end ? `<button class="btn alt" data-rd="${i}">Read and listen</button>` : ''}</div></div>`).join('')}</div><p class="note">Dr. Pati teaches language, not medicine. For consent, diagnoses and anything critical, use a qualified interpreter.</p>`;
    const start = s => { const run = () => play(box, s.kind === 'd' ? s.q : shuf(s.q), { lv:'MED', coat:'grey', close:menu, again:run, done:r => { S.best[s.id] = Math.max(S.best[s.id] || 0, r.pc); save(); } }); run(); };
    $$('[data-s]', box).forEach(b => b.onclick = () => start(list[+b.dataset.s]));
    $$('[data-rd]', box).forEach(b => b.onclick = () => { const s = list[+b.dataset.rd];
      box.innerHTML = `<button class="lnk" data-b>All consultations</button><h2>${s.t}</h2><div class="row" style="margin:12px 0 16px"><button class="btn" data-pl>Play the whole consultation</button><label class="chk"><input type="checkbox" id="he"> Hide the English</label><label class="chk"><input type="checkbox" id="sl2" ${S.set.slow ? 'checked' : ''}> Slow voice</label></div>${voiceNote()}<div class="chat full">${s.end.map(l => `<div class="bub ${l.me ? 'me' : ''}">${sayB(l.tr)}<span lang="tr">${esc(l.tr)}</span><small>${esc(l.en)}</small></div>`).join('')}</div><div class="row"><button class="btn big" data-go>Now you play the doctor</button></div>`;
      const bubs = $$('.bub', box), off = () => bubs.forEach(x => x.classList.remove('now')), pl = $('[data-pl]', box); let on = false;
      pl.onclick = () => { if (on) { synth && synth.cancel(); on = false; off(); pl.textContent = 'Play the whole consultation'; return; } on = true; pl.textContent = 'Stop'; sayAll(s.end.map(l => l.tr), i => { off(); bubs[i].classList.add('now'); bubs[i].scrollIntoView({ block:'center', behavior:'smooth' }); }, () => { on = false; off(); pl.textContent = 'Play the whole consultation'; }); };
      $('#he', box).onchange = e => $('.chat', box).classList.toggle('noen', e.target.checked); $('#sl2', box).onchange = e => { S.set.slow = e.target.checked; save(); };
      $('[data-b]', box).onclick = () => { synth && synth.cancel(); menu(); }; $('[data-go]', box).onclick = () => { synth && synth.cancel(); start(s); }; window.scrollTo(0, 0); });
  }; menu(); };
  if (sub === 'vocab') { box.innerHTML = '<div id="vbox"></div>'; VF.med = true; decks(); }
  else if (sub === 'consult') sets(K('d'), 'You are the doctor. The patient speaks, you answer in Turkish, line by line. Read and listen to a consultation first if you like, then play it.', 'lines to say');
  else if (sub === 'listen') sets(K('l'), 'Patients don’t speak like textbooks. Listen to what they say and pick the meaning.', 'patients');
  else if (sub === 'translate') sets(K('s'), 'From English into Turkish, one sentence at a time, in the polite siz form.', 'sentences');
  else if (sub === 'guide') box.innerHTML = `<p class="lead">What a textbook won’t tell you: how to address people, what patients mean, and how the system works.</p>${CLINIC.map(c => `<section class="sec"><h2>${c.h}</h2>${c.p ? `<p>${c.p}</p>` : ''}${table(c.tb)}</section>`).join('')}`;
  else if (sub === 'test') { const menu = () => { box.innerHTML = `<div class="play MED"><h2>Medical test</h2><p style="margin-top:8px">Twenty questions on symptoms, instructions, medicines and understanding patients. No hints until the end. 70% is a pass.</p><p><b>${S.best.MED ? `Your best: ${S.best.MED}%${S.best.MED >= 70 ? ', passed' : ''}` : 'Not taken yet'}</b></p><button class="btn big">Start the test</button></div>`;
      $('.btn', box).onclick = () => { const run = () => play(box, build('MED'), { lv:'MED', exam:true, coat:'grey', close:menu, again:run, done:r => { S.best.MED = Math.max(S.best.MED || 0, r.pc); save(); return `<p><b>${r.pc}%.</b> ${r.pc >= 70 ? 'Dr. Pati would let you run the ward round.' : '70% is the pass mark for the clinic.'}</p>`; } }); run(); }; }; menu(); }
  else { const dn = K('d').filter(s => S.best[s.id]).length, T = [['vocab', 'Vocab', `${cards.length} words and phrases in ${DECKS.filter(d => d.lv === 'MED').length} decks, from body parts to breaking bad news`], ['consult', 'Consultations', `${K('d').length} full conversations where you play the doctor`], ['listen', 'Understand patients', 'Hear real patient phrases and pick what they mean'], ['translate', 'Say it', 'History, examination, results, emergencies and comfort'], ['test', 'Test', 'Twenty questions, 70% to pass'], ['guide', 'Guide', 'Addressing patients, hidden meanings, dosing, the health system']];
    box.innerHTML = `<div class="stats"><div><b>${kn}</b><span>of ${cards.length} cards known</span></div><div><b>${dn}</b><span>of ${K('d').length} consultations rehearsed</span></div><div><b>${S.best.MED || 0}%</b><span>best test score</span></div></div>
    <div class="row"><button class="btn big" data-ward>Ward round: 10 mixed questions</button></div><div id="stage" style="margin-top:18px"></div>
    <div class="decks">${T.map(([h, t, d]) => `<a class="deck MED" href="#clinic-${h}"><strong>${t}</strong><small>${d}</small></a>`).join('')}</div>
    <section class="sec" style="margin-top:34px"><h2>Four rules before you start</h2><ol class="rules"><li><b>Always use siz.</b> Every phrase here is in the polite form. Sen is only for children.</li><li><b>Open with “Geçmiş olsun”.</b> It costs two words and patients expect it from you.</li><li><b>Learn what patients say, not only the nouns.</b> They say “Başım dönüyor” (my head is spinning), not “baş dönmesi” (dizziness). The deck “What patients really say” covers this.</li><li><b>Ask them to say it back.</b> “İlacı nasıl kullanacaksınız, bana anlatır mısınız?” tells you whether your Turkish worked.</li></ol></section>
    <p class="note">Dr. Pati teaches language, not medicine. For consent, diagnoses and anything critical, use a qualified interpreter.</p>`;
    const st = $('#stage'), ward = () => { const c = [...shuf(cards.filter(x => !S.known[x.id])), ...shuf(cards)], ls = shuf(K('l').flatMap(s => s.q)), ts = shuf(K('s').flatMap(s => s.q));
      play(st, shuf([...c.slice(0, 4).map(x => vq(x, 'v', 'tr')), ...c.slice(4, 6).map(x => vq(x, 'h', 'tr')), ...ls.slice(0, 2), ...ts.slice(0, 2)]), { lv:'MED', coat:'grey', close:() => st.innerHTML = '', again:ward }); };
    $('[data-ward]').onclick = ward; }
}
function cheat() {
  main.innerHTML = `<section class="band B1"><h1>Cheat sheet</h1><p style="margin:10px 0 26px">Every ending on one page. Each table is explained step by step in the lessons.</p>${CHEAT.map(c => `<section class="sec"><h2>${c.h}</h2>${c.p ? `<p>${c.p}</p>` : ''}${table(c.tb)}</section>`).join('')}<p><a class="btn" href="#a1">Go to the lessons</a></p></section>`;
}

/* ---------- routing ---------- */
function go() {
  keyH = null; synth && synth.cancel(); main.onclick = null; const h = ({ 'vocab-medical':'clinic-vocab', 'translate-medical':'clinic-consult', 'test-medical':'clinic-test' })[location.hash.slice(1)] || location.hash.slice(1); route = h;
  const l = LESSONS.find(x => x.id === h), s = STORIES.find(x => x.id === h);
  if (l) lesson(l); else if (s) story(s);
  else if (/^[ab][12]$/.test(h)) level(h.toUpperCase());
  else if (h === 'vocab' || h === 'vocab-medical') vocab(h !== 'vocab');
  else if (h === 'translate' || h === 'translate-medical') translate(h !== 'translate');
  else if (h === 'test' || h === 'test-medical') tests(h !== 'test');
  else if (h === 'stories') stories(); else if (h === 'cheat') cheat(); else if (/^clinic/.test(h)) clinic(h.slice(7)); else if (h === 'mistakes') mistakes(); else home();
  top(); window.scrollTo(0, 0);
}
$('.logo .ic').innerHTML = catHead('ginger', 'happy'); $('.mama i').innerHTML = bowlSvg;
const rs = $('#reset'); rs.onclick = () => { if (rs.dataset.sure) { S.done = {}; S.miss = {}; S.known = {}; S.best = {}; S.read = {}; S.mama = 0; S.day = { d:'', n:0 }; S.streak = 0; save(); delete rs.dataset.sure; rs.textContent = 'Progress erased'; go(); } else { rs.dataset.sure = 1; rs.textContent = 'Really erase all progress? Tap again'; setTimeout(() => { if (rs.dataset.sure) { delete rs.dataset.sure; rs.textContent = 'Erase my progress'; } }, 5000); } };
addEventListener('focusin', e => document.body.classList.toggle('typing', /^(INPUT|TEXTAREA)$/.test(e.target.tagName) && !/checkbox|search/.test(e.target.type)));
addEventListener('focusout', () => document.body.classList.remove('typing'));
addEventListener('hashchange', go); go();
}
