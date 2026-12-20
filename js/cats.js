// All drawings: cats, landmarks and the Bosphorus scene. Everything here is original SVG.
{
const COAT = {
  ginger:{b:'#f2943c',d:'#cc661b',l:'#ffe4bf',s:1,e:'#7fb24a'},
  tabby:{b:'#b0917a',d:'#5f4636',l:'#f0e2d2',s:1,e:'#d9a928'},
  grey:{b:'#93a0b3',d:'#657185',l:'#dfe5ed',s:1,e:'#e0b63a'},
  black:{b:'#352f45',d:'#211c2e',l:'#4d4562',s:0,e:'#f2cf3f'},
  white:{b:'#fffaf1',d:'#e2d5c3',l:'#ffffff',s:0,e:'#4c9fd6',e2:'#78b24c'},
  calico:{b:'#fff3e2',d:'#e3cfb4',l:'#ffffff',s:0,e:'#7fb24a',p1:'#f2943c',p2:'#3b3348'},
  tux:{b:'#352f45',d:'#211c2e',l:'#ffffff',s:0,e:'#8cc152',m:1},
  persian:{b:'#f1d3b0',d:'#cda27a',l:'#fff6ea',s:0,e:'#e08a2c',f:1}
};
let uid = 0;
const mirror = p => p + `<g transform="scale(-1 1)">${p}</g>`;

function head(c, mood, acc){
  const k = 'h' + (++uid), line = c.b === '#352f45' ? '#0f0c18' : '#3a2233';
  const H = 'M0 -42C34 -42 53 -20 51 6C49 31 28 42 0 42C-28 42 -49 31 -51 6C-53 -20 -34 -42 0 -42Z';
  let s = `<clipPath id="${k}"><path d="${H}"/></clipPath>`;
  if (c.f) s += mirror(`<path d="M-40 -20Q-66 0 -56 26Q-50 48 -18 50L0 20Z" fill="${c.d}"/><path d="M-38 -16Q-60 2 -52 24Q-44 42 -16 46L0 20Z" fill="${c.b}"/>`);
  const ear = (f) => `<path d="M-46 -10L-43 -55Q-42 -63 -35 -59L-6 -39Z" fill="${f}"/><path d="M-39 -22L-37 -48L-18 -36Z" fill="#f0a3ad"/>`;
  s += ear(c.p1 || c.b) + `<g transform="scale(-1 1)">${ear(c.p2 || c.b)}</g>`;
  s += `<path d="${H}" fill="${c.b}"/><g clip-path="url(#${k})">`;
  if (c.p1) s += `<path d="M-60 -50H-2Q-6 -18 -26 -10Q-44 -4 -60 4Z" fill="${c.p1}"/><path d="M60 -50H8Q10 -24 28 -14Q44 -8 60 10Z" fill="${c.p2}"/>`;
  if (c.m) s += `<path d="M0 -26C3 -2 28 8 29 25C28 42 12 46 0 46C-12 46 -28 42 -29 25C-28 8 -3 -2 0 -26Z" fill="#fff"/>`;
  s += `<path d="M60 -30Q40 30 -20 46H60Z" fill="${c.d}" opacity=".22"/>`;
  if (c.s) s += `<g stroke="${c.d}" stroke-width="5.5" stroke-linecap="round"><path d="M0 -44V-27M-13 -42L-11 -30M13 -42L11 -30M-54 4L-40 6M-52 16L-40 16M54 4L40 6M52 16L40 16"/></g>`;
  s += `</g><ellipse cx="-10" cy="20" rx="14" ry="10.5" fill="${c.l}"/><ellipse cx="10" cy="20" rx="14" ry="10.5" fill="${c.l}"/>`;
  const st = `fill="none" stroke="${c.b === '#352f45' ? '#f5e9c8' : '#3a2233'}" stroke-width="4" stroke-linecap="round"`;
  if (mood === 'happy') s += `<path d="M-31 1Q-21 -12 -11 1M11 1Q21 -12 31 1" ${st}/>`;
  else if (mood === 'sleep') s += `<path d="M-31 -3Q-21 7 -11 -3M11 -3Q21 7 31 -3" ${st}/>`;
  else {
    const dx = mood === 'oops' ? 4 : 0, r = mood === 'oops' ? 6.5 : 4.6;
    s += [[-21, c.e], [21, c.e2 || c.e]].map(([x, f]) => `<ellipse cx="${x}" cy="-2" rx="11" ry="${mood === 'oops' ? 12.5 : 11.5}" fill="${f}" stroke="${line}" stroke-width="2.5"/><ellipse cx="${x + dx}" cy="-2" rx="${r}" ry="9" fill="#17101f"/><circle cx="${x - 3.5 + dx}" cy="-6.5" r="3" fill="#fff"/>`).join('');
  }
  s += `<path d="M-5.5 10Q0 7.5 5.5 10L0 15.5Z" fill="#e9788a"/><path d="M0 15V19Q-6 26 -12 20M0 19Q6 26 12 20" fill="none" stroke="${c.m || c.b !== '#352f45' ? '#3a2233' : '#12101c'}" stroke-width="2.4" stroke-linecap="round"/>`;
  s += `<g stroke="${c.b === '#352f45' ? '#cfc6de' : '#8a6f72'}" stroke-width="1.6" stroke-linecap="round" opacity=".85"><path d="M-27 17L-62 11M-27 22L-60 26M27 17L62 11M27 22L60 26"/></g>`;
  if (acc === 'glasses') s += `<g fill="none" stroke="#2a2036" stroke-width="3.5"><circle cx="-21" cy="-2" r="16"/><circle cx="21" cy="-2" r="16"/><path d="M-5 -4Q0 -8 5 -4"/></g>`;
  if (acc === 'cap') s += `<path d="M-36 -34Q-38 -66 0 -68Q38 -66 36 -34Z" fill="#fff"/><path d="M-38 -40H38V-29Q0 -20 -38 -29Z" fill="#1d3a5c"/><path d="M-32 -27Q0 -14 32 -27Q18 -10 0 -10Q-18 -10 -32 -27Z" fill="#15253c"/><circle cy="-36" r="6" fill="#f5c542"/>`;
  if (acc === 'doc') s += `<path d="M-40 -32Q0 -54 40 -32L38 -22Q0 -42 -38 -22Z" fill="#2a2036"/><circle cy="-42" r="12" fill="#dfe8f2"/><circle cy="-42" r="5" fill="#8fa4bd"/>`;
  return s;
}

function paw(x, y, c){ return `<ellipse cx="${x}" cy="${y}" rx="17" ry="10.5" fill="${c.m || c.p1 ? '#fff' : c.l}"/><path d="M${x - 5} ${y + 2}v6M${x + 5} ${y + 2}v6" stroke="${c.d}" stroke-width="2" stroke-linecap="round"/>`; }

// local box 200 x 240, feet at y = 232
function sit(c, mood, acc){
  const k = 'b' + (++uid), B = 'M100 92C62 92 44 146 42 196Q40 232 72 232H128Q160 232 158 196C156 146 138 92 100 92Z';
  let s = `<path class="tail" d="M146 218Q196 224 190 176Q186 150 168 158" fill="none" stroke="${c.p2 || c.b}" stroke-width="19" stroke-linecap="round"/>` + (c.s ? `<path d="M186 196l-14 -2M190 178l-15 2" stroke="${c.d}" stroke-width="5"/>` : '');
  s += `<clipPath id="${k}"><path d="${B}"/></clipPath><path d="${B}" fill="${c.b}"/><g clip-path="url(#${k})">`;
  if (c.p1) s += `<path d="M30 140Q80 150 70 200Q60 230 30 236Z" fill="${c.p1}"/><path d="M172 110Q130 130 138 170Q146 190 172 190Z" fill="${c.p2}"/>`;
  s += `<path d="M172 100Q150 190 96 240H172Z" fill="${c.d}" opacity=".28"/>`;
  if (c.s) s += `<g stroke="${c.d}" stroke-width="7" stroke-linecap="round"><path d="M40 160L62 164M36 180L58 182M36 200L56 199M160 160L138 164M164 180L142 182M164 200L144 199"/></g>`;
  s += `<path d="M100 108C80 112 76 150 84 178Q100 196 116 178C124 150 120 112 100 108Z" fill="${c.l}"/>`;
  if (acc === 'doc') s += `<path d="M44 240V150Q58 108 82 104L100 170L118 104Q142 108 156 150V240Z" fill="#fff"/><path d="M82 104L100 170L118 104L132 112L102 196H98L68 112Z" fill="#e3ebf3"/>`;
  s += `</g><path d="M86 186V224M114 186V224" stroke="${c.d}" stroke-width="2.5" opacity=".6"/>` + paw(82, 225, c) + paw(118, 225, c);
  if (acc === 'doc') s += `<path d="M72 112Q70 160 98 162Q128 160 128 112M98 162V180" fill="none" stroke="#b3246f" stroke-width="5" stroke-linecap="round"/><circle cx="98" cy="186" r="9" fill="#c9d3df" stroke="#59677a" stroke-width="3"/>`;
  if (acc === 'scarf') s += `<path d="M60 108Q100 138 140 108L142 124Q100 152 58 124Z" fill="#b3246f"/><path d="M120 128L138 176L118 180L108 134Z" fill="#8e1856"/>`;
  if (acc === 'bell') s += `<path d="M62 112Q100 138 138 112" fill="none" stroke="#0f7c8a" stroke-width="8"/><circle cx="100" cy="132" r="9" fill="#f5c542" stroke="#b98a12" stroke-width="2"/>`;
  return s + `<g transform="translate(100 68)">${head(c, mood, acc)}</g>`;
}
// local box 220 x 140, lies on y = 132
function loaf(c, mood, acc){
  const k = 'l' + (++uid), B = 'M28 132Q14 132 16 108C20 62 62 46 112 46C168 46 206 70 206 110Q206 132 188 132Z';
  let s = `<clipPath id="${k}"><path d="${B}"/></clipPath><path d="${B}" fill="${c.b}"/><g clip-path="url(#${k})">`;
  if (c.p1) s += `<path d="M120 40Q150 80 190 70L220 40Z" fill="${c.p2}"/><path d="M110 140Q140 96 180 110L200 140Z" fill="${c.p1}"/>`;
  s += `<path d="M220 60Q180 120 60 136H220Z" fill="${c.d}" opacity=".28"/>`;
  if (c.s) s += `<path d="M132 44L128 66M152 48L147 70M172 56L165 76M190 70L180 86" stroke="${c.d}" stroke-width="7" stroke-linecap="round"/>`;
  s += `</g><path d="M200 122Q150 142 96 128" fill="none" stroke="${c.p2 || c.b}" stroke-width="17" stroke-linecap="round"/><path d="M200 129Q150 150 94 136" fill="none" stroke="${c.d}" stroke-width="2.5" opacity=".5"/>`;
  return s + `<g transform="translate(70 ${mood === 'sleep' ? 84 : 66})">${head(c, mood, acc)}</g>` +
    (mood === 'sleep' ? `<g class="zz" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M138 24h12l-12 14h12"/><path d="M162 4h9l-9 11h9" stroke-width="3"/></g>` : '');
}

window.catG = (coat, pose, mood, acc) => (pose === 'loaf' ? loaf : sit)(COAT[coat], mood, acc);
window.catSvg = (coat, pose = 'sit', mood = '', acc = '', cls = '') =>
  `<svg class="cat ${cls}" viewBox="${pose === 'loaf' ? '-4 -8 222 150' : '0 -6 204 244'}" aria-hidden="true">${catG(coat, pose, mood, acc)}</svg>`;
window.catHead = (coat, mood = '', acc = '') => `<svg class="chead" viewBox="-66 -72 132 120" aria-hidden="true">${head(COAT[coat], mood, acc)}</svg>`;

/* ---------- Istanbul ---------- */
const at = (x, y, k, s) => `<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
// every landmark stands on y = 0
const galata = `<path d="M-34 0V-176H34V0Z" fill="var(--st)"/><path d="M6 0V-176H34V0Z" fill="var(--sh)" opacity=".35"/><path d="M-41 -176H41V-192H-41Z" fill="var(--st)"/><path d="M-36 -192V-232H36V-192Z" fill="var(--st)"/><path d="M6 -192V-232H36V-192Z" fill="var(--sh)" opacity=".35"/><path d="M-41 -232H41L0 -318Z" fill="var(--roof)"/><path d="M4 -232H41L0 -318Z" fill="var(--sh)" opacity=".35"/><path d="M0 -318V-334" stroke="var(--gold)" stroke-width="4"/><g fill="var(--win)"><path d="M-28 -198v-18a6 6 0 0 1 12 0v18zM-8 -198v-18a6 6 0 0 1 12 0v18zM14 -198v-18a6 6 0 0 1 12 0v18z"/><path d="M-20 -130v-16a5 5 0 0 1 10 0v16zM10 -130v-16a5 5 0 0 1 10 0v16zM-5 -80v-16a5 5 0 0 1 10 0v16zM-22 -36v-16a5 5 0 0 1 10 0v16zM12 -36v-16a5 5 0 0 1 10 0v16z"/></g>`;
const minaret = x => `<path d="M${x - 5} 0V-150H${x + 5}V0ZM${x - 9} -100H${x + 9}V-92H${x - 9}ZM${x - 7} -150H${x + 7}L${x} -192Z"/>`;
const mosque = `<g fill="var(--far)">${minaret(-128)}${minaret(128)}<path d="M-108 0V-48H108V0Z"/><path d="M-100 -46A36 36 0 0 1 -30 -46ZM30 -46A36 36 0 0 1 100 -46Z"/><path d="M-62 -44A62 62 0 0 1 62 -44Z"/><path d="M-2 -104h4v-24h-4z"/></g>`;
const kiz = `<path d="M-92 4Q-70 -14 0 -14Q76 -14 96 4Z" fill="var(--rock)"/><path d="M-66 -10V-52H58V-10Z" fill="var(--st)"/><path d="M-70 -52H62L50 -72H-58Z" fill="var(--roof)"/><path d="M-20 -60V-142H26V-60Z" fill="var(--st)"/><path d="M8 -60V-142H26V-60Z" fill="var(--sh)" opacity=".35"/><path d="M-27 -142H33V-151H-27Z" fill="var(--st)"/><path d="M-14 -151V-174H20V-151Z" fill="var(--win)"/><path d="M-22 -174H28Q22 -204 3 -210Q-16 -204 -22 -174Z" fill="var(--roof)"/><path d="M3 -210V-244" stroke="var(--gold)" stroke-width="3.5"/><g fill="var(--win)"><path d="M-50 -22v-12a5 5 0 0 1 10 0v12zM-34 -22v-12a5 5 0 0 1 10 0v12zM34 -22v-12a5 5 0 0 1 10 0v12zM-4 -100v-12a5 5 0 0 1 10 0v12z"/></g>`;
const ferry = `<g><path d="M-118 0L-106 -24H112L126 0Q60 12 -118 0Z" fill="#2a2136"/><path d="M-100 -24V-46H98V-24Z" fill="#fff"/><path d="M-78 -46V-66H74V-46Z" fill="#f4eef2"/><path d="M-22 -66V-76H30V-66Z" fill="#fff"/><path d="M2 -70L6 -104H28L26 -70Z" fill="#f5c542"/><path d="M5 -94L6 -104H28L27 -94Z" fill="#2a2136"/><g fill="var(--fw)"><path d="M-90 -41h14v10h-14zM-68 -41h14v10h-14zM-46 -41h14v10h-14zM-24 -41h14v10h-14zM-2 -41h14v10h-14zM20 -41h14v10h-14zM42 -41h14v10h-14zM64 -41h14v10h-14zM-66 -61h12v9h-12zM-44 -61h12v9h-12zM-22 -61h12v9h-12zM0 -61h12v9h-12zM22 -61h12v9h-12zM44 -61h12v9h-12z"/></g><path d="M-112 -10H119" stroke="#b3246f" stroke-width="4"/></g>`;
const gull = `<path d="M-30 -6Q-16 -20 0 0Q16 -20 30 -6Q14 -10 0 8Q-14 -10 -30 -6Z" fill="#fff"/><path d="M-30 -6l-8 1 9 4zM30 -6l8 1 -9 4z" fill="#4a4056"/>`;
const houses = ['#f4b53f', '#d9466f', '#2f9aa5', '#f07f3c', '#7f5fb0', '#f3d9b8', '#3f7fbf', '#e25c4a'].map((c, i) => {
  const x = i * 92, h = 150 + [0, 34, 12, 48, 20, 40, 6, 30][i];
  const w = (X, Y) => `<path d="M${X} ${Y}h22v32h-22z" fill="var(--win)"/><path d="M${X - 3} ${Y + 32}h28v5h-28z" fill="#fff"/>`;
  return `<path d="M${x} 0V${-h}H${x + 92}V0Z" fill="${c}"/><path d="M${x - 4} ${-h}H${x + 96}L${x + 86} ${-h - 20}H${x + 6}Z" fill="var(--roof)"/><path d="M${x + 16} ${-h + 64}h60v46h-60z" fill="#fff" opacity=".22"/>${w(x + 18, -h + 18)}${w(x + 52, -h + 18)}${w(x + 18, -h + 72)}${w(x + 52, -h + 72)}<path d="M${x + 34} 0v-38a12 12 0 0 1 24 0V0z" fill="#4b2a44"/>`;
}).join('');
const bridge = `<g fill="none" stroke="var(--far)" stroke-width="6"><path d="M-420 -40H420"/><path d="M-230 20V-170M230 20V-170" stroke-width="12"/><path d="M-420 -60Q-320 -70 -230 -168Q0 -10 230 -168Q320 -70 420 -60" stroke-width="4"/></g><g stroke="var(--far)" stroke-width="2">${[...Array(21)].map((_, i) => { const x = -200 + i * 20, t = (x + 230) / 460, y = -168 + 4 * 79 * t * (1 - t) ; return `<path d="M${x} -40V${y.toFixed(0)}"/>`; }).join('')}</g>`;
const blossom = (() => { // erguvan (Judas tree) branch
  let s = `<path d="M0 0Q-120 60 -210 70Q-300 78 -350 130M-120 48Q-150 100 -200 130M-230 72Q-250 40 -300 30" fill="none" stroke="#5d3048" stroke-width="10" stroke-linecap="round"/>`;
  const P = [[-30,20],[-60,34],[-90,40],[-120,60],[-150,56],[-180,74],[-210,62],[-240,84],[-270,76],[-300,100],[-325,118],[-350,136],[-150,92],[-170,112],[-200,134],[-215,120],[-255,46],[-280,34],[-304,26],[-135,30],[-75,60],[-45,-2],[-195,48],[-340,96]];
  P.forEach(([x, y], i) => { const r = 14 + (i * 7) % 9; s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${['#c92d7f', '#e0559b', '#a81f68'][i % 3]}"/><circle cx="${x - 5}" cy="${y - 5}" r="${r * .4}" fill="#f391c0"/>`; });
  return s;
})();
const tea = `<path d="M-30 0H30Q24 8 0 8T-30 0Z" fill="#e8d8df"/><path d="M-13 -44Q-8 -24 -14 -10Q-12 0 0 0Q12 0 14 -10Q8 -24 13 -44Z" fill="#b5361c"/><path d="M-13 -44Q-12 -38 -11 -34H11Q12 -38 13 -44Z" fill="#fff" opacity=".7"/><path d="M6 -30Q4 -20 8 -8" stroke="#ff9a6b" stroke-width="3" fill="none"/>`;
const bowl = `<path d="M-34 -20H34L26 4H-26Z" fill="#0f7c8a"/><ellipse cy="-20" rx="34" ry="9" fill="#0a5963"/><g fill="#b06a2c"><circle cx="-14" cy="-23" r="6"/><circle cx="0" cy="-26" r="6"/><circle cx="13" cy="-23" r="6"/><circle cx="5" cy="-20" r="5"/></g>`;

// kind: home | A1 | A2 | B1 | B2 | MED
window.scene = kind => {
  const g = 'g' + (++uid), full = kind === 'home';
  let s = `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1)"/><stop offset="1" style="stop-color:var(--sky2)"/></linearGradient><linearGradient id="${g}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sea1)"/><stop offset="1" style="stop-color:var(--sea2)"/></linearGradient></defs><path d="M0 0H1440V620H0Z" fill="url(#${g})"/>`;
  s += `<circle cx="${full ? 1010 : 790}" cy="${full ? 250 : 270}" r="${full ? 92 : 62}" fill="var(--sun)"/>`;
  s += `<path d="M0 392Q150 336 330 366T700 350T1050 360T1440 330V440H0Z" fill="var(--hill)"/>`;
  const waves = `<g stroke="var(--foam)" stroke-width="4" stroke-linecap="round" opacity=".55"><path d="M60 462h70M220 496h50M400 450h60M540 486h40M690 456h70M960 470h60M1120 500h80M1290 456h60M840 506h46"/></g>`;
  const sea = `<path d="M0 418H1440V620H0Z" fill="url(#${g}w)"/>` + waves;
  const quay = `<path d="M0 540H1440V620H0Z" fill="var(--quay)"/><path d="M0 540H1440V552H0Z" fill="var(--edge)"/><g stroke="var(--edge)" stroke-width="3" opacity=".5"><path d="M0 586H1440M130 552v34M390 552v34M650 552v34M910 552v34M1170 552v34M260 586v34M520 586v34M780 586v34M1040 586v34M1300 586v34"/></g>`;
  if (full) {
    s += at(1230, 366, .95, mosque) + at(850, 372, .92, galata) + at(170, 384, .62, mosque) + sea + at(320, 470, .95, ferry) + quay;
    s += at(980, 130, .9, gull) + at(700, 92, .6, gull) + at(1120, 60, .7, gull);
    s += `<g class="flower">${at(1450, -10, 1.15, blossom)}</g>`;
    s += at(560, 330, .98, catG('tabby', 'sit', '', '')) + at(730, 300, 1.12, catG('ginger', 'sit', 'happy', 'scarf')) + at(960, 428, .98, catG('black', 'loaf', '', '')) + at(1195, 350, .9, catG('white', 'sit', '', 'bell')) + at(300, 456, .78, catG('calico', 'loaf', 'sleep', ''));
    s += at(528, 574, 1, bowl) + at(930, 566, 1, tea);
  } else if (kind === 'A1') {
    s += at(1130, 372, .7, mosque) + sea + at(660, 480, 1.15, ferry) + quay + at(470, 150, .8, gull) + at(820, 90, .6, gull) + at(930, 326, 1, catG('ginger', 'sit', 'happy', '')) + at(1130, 440, .95, catG('calico', 'loaf', '', '')) + at(900, 574, 1, bowl);
  } else if (kind === 'A2') {
    s += at(880, 420, 1.12, galata) + at(1180, 386, .62, mosque) + sea + at(560, 486, .9, ferry) + quay + at(700, 120, .8, gull) + at(1010, 330, .98, catG('tux', 'sit', '', 'cap')) + at(1200, 440, .92, catG('grey', 'loaf', 'happy', '')) + at(660, 566, 1, tea);
  } else if (kind === 'B1') {
    s += at(640, 560, 1.28, houses) + quay + at(800, 338, .96, catG('tabby', 'sit', 'oops', '')) + at(1000, 440, .92, catG('white', 'loaf', '', '')) + at(1210, 340, .94, catG('ginger', 'sit', '', 'bell'));
  } else if (kind === 'B2') {
    s += at(560, 380, .9, bridge) + sea + at(860, 478, 1.15, kiz) + quay + `<path d="M850 506h26M842 522h42" stroke="var(--win)" stroke-width="5" stroke-linecap="round" opacity=".7"/>` + at(1020, 330, .98, catG('white', 'sit', '', '')) + at(1200, 440, .92, catG('black', 'loaf', '', ''));
  } else if (kind === 'MED') {
    s += at(1180, 366, .62, mosque) + sea + at(560, 482, .9, ferry) + quay + at(800, 304, 1.1, catG('grey', 'sit', '', 'doc')) + at(1010, 428, .98, catG('ginger', 'loaf', 'oops', '')) + at(1226, 344, .92, catG('calico', 'sit', 'happy', '')) ;
  }
  return `<svg class="scene k-${kind}" viewBox="0 0 1440 620" preserveAspectRatio="${full ? 'xMidYMax' : 'xMaxYMax'} slice" aria-hidden="true">${s}</svg>`;
};
window.bowlSvg = `<svg viewBox="-38 -36 76 44" aria-hidden="true">${bowl}</svg>`;
}
