// ---------- Dessins (SVG "cartoon" avec petite tête kawaii) ----------
const INK = '#3b2a20';
const O = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const BROWN = '#6b4423';
const GREEN = '#5fb84a';

// ---------- Thème selon la période (forçable avec ?theme=noel, ete, ...) ----------
function easter(y) { // algorithme de Meeus
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25),
    g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4,
    l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31);
  return new Date(y, mo - 1, ((h + l - 7 * m + 114) % 31) + 1);
}
function themeFor(d) {
  const m = d.getMonth() + 1, day = d.getDate(), e = easter(d.getFullYear()), diff = (d - e) / 864e5;
  if (m === 12) return 'noel';
  if (m === 2 && day >= 10 && day <= 14) return 'valentin';
  if (m === 10 && day >= 25) return 'halloween';
  if (diff >= -7 && diff <= 1) return 'paques';
  if (m <= 2) return 'hiver';
  if (m <= 5) return 'printemps';
  if (m <= 8) return 'ete';
  return 'automne';
}
const THEMES = ['noel', 'hiver', 'valentin', 'printemps', 'paques', 'ete', 'automne', 'halloween'];
const forced = new URLSearchParams(location.search).get('theme');
const THEME = THEMES.includes(forced) ? forced : themeFor(new Date());

// Accessoires posés sur chaque bouille (coordonnées relatives au visage)
const ACC = {
  noel: `<path d="M-16 -11 Q-14 -30 6 -35 Q20 -37 25 -24 Q14 -26 14 -11Z" fill="#e53935" ${O}/><circle cx="25" cy="-24" r="4.5" fill="#fff" ${O}/><rect x="-19" y="-16" width="38" height="8" rx="4" fill="#fff" ${O}/>`,
  hiver: `<path d="M-16 -12 Q-16 -34 0 -34 Q16 -34 16 -12Z" fill="#3f7fd9" ${O}/><path d="M-8 -14 Q-8 -28 -3 -32 M3 -32 Q8 -28 8 -14" fill="none" stroke="#fff" stroke-width="2" opacity=".45" stroke-linecap="round"/><circle cx="0" cy="-36" r="5.5" fill="#fff" ${O}/><rect x="-19" y="-16" width="38" height="8" rx="4" fill="#9cc3f5" ${O}/>`,
  printemps: [0, 72, 144, 216, 288].map(a => `<circle cx="${14 + 5 * Math.cos(a * Math.PI / 180)}" cy="${-15 + 5 * Math.sin(a * Math.PI / 180)}" r="4.5" fill="#ff9ec4" stroke="${INK}" stroke-width="1.5"/>`).join('') + `<circle cx="14" cy="-15" r="3.2" fill="#ffd23f" stroke="${INK}" stroke-width="1.5"/>`,
  paques: [-1, 1].map(k => `<g transform="rotate(${k * 16} ${k * 11} -28)"><ellipse cx="${k * 11}" cy="-28" rx="6" ry="15" fill="#fff" ${O}/><ellipse cx="${k * 11}" cy="-28" rx="2.8" ry="9.5" fill="#ffb3c7"/></g>`).join(''),
  ete: `<path d="M-18 -4 H18" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/><rect x="-16" y="-6" width="13" height="10" rx="4" fill="#1d1d1d" stroke="${INK}" stroke-width="1.5"/><rect x="3" y="-6" width="13" height="10" rx="4" fill="#1d1d1d" stroke="${INK}" stroke-width="1.5"/><path d="M-13 -3 h4 M6 -3 h4" stroke="#fff" stroke-width="1.6" opacity=".7" stroke-linecap="round"/>`,
  automne: `<g transform="translate(6 -16) rotate(-20)"><path d="M0 0 Q0 -12 12 -12 Q12 0 0 0Z" fill="#e8731c" ${O}/><path d="M0 0 L8 -8" stroke="${INK}" stroke-width="1.5"/></g>`,
  halloween: `<path d="M-12 -13 Q-6 -30 8 -40 Q4 -28 12 -13Z" fill="#3a2a55" ${O}/><ellipse cx="0" cy="-12" rx="22" ry="4.5" fill="#3a2a55" ${O}/><path d="M-11 -18 Q0 -16 11 -18 L11.5 -14.5 Q0 -12.5 -11.5 -14.5Z" fill="#ff8c2a"/>`,
  valentin: `<path d="M15 -10 C5 -16 9 -24 15 -19 C21 -24 25 -16 15 -10Z" fill="#ff4f7b" ${O}/>`,
};

const face = (x, y, s = 1, acc = true) => `<g transform="translate(${x} ${y}) scale(${s})">
<ellipse cx="-8" cy="0" rx="3" ry="3.8" fill="${INK}"/><ellipse cx="8" cy="0" rx="3" ry="3.8" fill="${INK}"/>
<circle cx="-7" cy="-1.4" r="1.2" fill="#fff"/><circle cx="9" cy="-1.4" r="1.2" fill="#fff"/>
<path d="M-4 5 Q0 9 4 5" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<ellipse cx="-13.5" cy="5" rx="3.6" ry="2.1" fill="#ff6f9c" opacity=".55"/><ellipse cx="13.5" cy="5" rx="3.6" ry="2.1" fill="#ff6f9c" opacity=".55"/>${acc ? ACC[THEME] || '' : ''}</g>`;
const hl = (x, y, r = 6) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.6}" fill="#fff" opacity=".45" transform="rotate(-35 ${x} ${y})"/>`;
const stem = (y = 30) => `<path d="M50 ${y} Q49 ${y - 10} 54 ${y - 17}" fill="none" stroke="${BROWN}" stroke-width="4.5" stroke-linecap="round"/>`;
const leaf = (x = 54, y = 20, c = '#7ac943') => `<path d="M${x} ${y} q12 -12 22 -4 q-10 10 -22 4z" fill="${c}" ${O}/>`;
// trait épais avec contour (feuilles, tiges)
const thick = (d, c, w = 7) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 5}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const spots = (pts, c = INK, op = 0.22, r = 1.8) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${op}"/>`).join('');
const DOTS = [[32, 44], [68, 46], [28, 64], [72, 66], [40, 80], [60, 80], [50, 36], [38, 54], [62, 56]];

const SHAPES = {
  round: ({ c, c2, top = 'leaf', tex }) => {
    let s = top === 'leaf' ? stem(30) : '';
    s += `<circle cx="50" cy="58" r="31" fill="${c}" ${O}/>`;
    if (tex === 'dots') s += spots(DOTS, INK, 0.15, 1.5);
    if (tex === 'lines') s += [ 'M50 27 Q28 58 50 89', 'M50 27 Q72 58 50 89', 'M50 27 Q10 58 50 89', 'M50 27 Q90 58 50 89' ].map(d => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="1.6" opacity=".2"/>`).join('');
    if (tex === 'scales') for (let y = 36; y <= 84; y += 8) for (let x = 24; x <= 76; x += 8) { const xo = x + ((y / 8) % 2 ? 4 : 0); if ((xo - 50) ** 2 + (y - 58) ** 2 < 26 ** 2) s += `<path d="M${xo - 3.5} ${y} q3.5 -4 7 0" fill="none" stroke="${INK}" stroke-width="1.4" opacity=".3"/>`; }
    if (tex === 'crease') s += `<path d="M50 28 Q36 42 38 62" fill="none" stroke="${INK}" stroke-width="2" opacity=".25" stroke-linecap="round"/>`;
    s += hl(34, 42);
    if (top === 'leaf') s += leaf(54, 20);
    if (top === 'sepal') s += `<path d="M50 30 v-10" stroke="${BROWN}" stroke-width="4" stroke-linecap="round"/><path d="M50 24 L55 31 L65 29 L58 35 L61 42 L50 37 L39 42 L42 35 L35 29 L45 31Z" fill="#5cb85c" ${O}/>`;
    if (top === 'crown') s += `<path d="M42 28 L46 33 L50 25 L54 33 L58 28 L57 36 L43 36Z" fill="${c2 || '#2f3f8f'}" ${O}/>`;
    return s + face(50, 62);
  },
  pear: ({ c }) => stem(24) + `<path d="M50 20 C42 20 42 34 38 44 C24 56 24 90 50 90 C76 90 76 56 62 44 C58 34 58 20 50 20Z" fill="${c}" ${O}/>` + hl(40, 58) + leaf(54, 14) + face(50, 68),
  drop: ({ c }) => `<path d="M50 14 v8" stroke="${BROWN}" stroke-width="5" stroke-linecap="round"/><path d="M50 20 Q70 32 78 60 Q80 88 50 88 Q20 88 22 60 Q30 32 50 20Z" fill="${c}" ${O}/>` + hl(36, 50) + face(50, 62),
  oval: ({ c, tex, nubs, vertical, crease }) => {
    const [rx, ry] = vertical ? [27, 34] : [35, 27];
    let s = nubs ? `<ellipse cx="14" cy="56" rx="6" ry="5" fill="${c}" ${O}/><ellipse cx="86" cy="56" rx="6" ry="5" fill="${c}" ${O}/>` : '';
    s += `<ellipse cx="50" cy="56" rx="${rx}" ry="${ry}" fill="${c}" ${O}/>`;
    if (tex === 'dots') s += spots(DOTS.map(([x, y]) => [x, y + 2]), INK, 0.2, 1.6);
    if (crease) s += `<path d="M50 24 Q38 50 46 88" fill="none" stroke="${INK}" stroke-width="2" opacity=".25"/>`;
    return s + hl(36, 44) + face(50, 58);
  },
  long: ({ c }) => thick('M50 32 Q40 16 32 12', '#4caf50') + thick('M50 32 Q50 14 52 8', '#4caf50') + thick('M50 32 Q60 16 70 12', '#4caf50') +
    `<path d="M28 32 Q50 26 72 32 Q66 66 50 94 Q34 66 28 32Z" fill="${c}" ${O}/>` +
    ['M34 60 h8', 'M58 68 h7', 'M44 80 h6'].map(d => `<path d="${d}" stroke="${INK}" stroke-width="2.4" opacity=".35" stroke-linecap="round"/>`).join('') + face(50, 46, .85),
  cluster: ({ c }) => {
    const pts = [[34, 40], [50, 38], [66, 40], [26, 56], [42, 56], [58, 56], [74, 56], [34, 72], [50, 72], [66, 72], [50, 86]];
    return stem(30) + pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}" ${O}/>` + hl(x - 4, y - 4, 3)).join('') + leaf(54, 20) + face(50, 58, .85);
  },
  bumpy: ({ c }) => {
    let s = `<ellipse cx="50" cy="60" rx="27" ry="31" fill="${c}" ${O}/>`;
    for (let y = 38; y <= 84; y += 9) for (let x = 28; x <= 72; x += 9) {
      const xo = x + (((y - 38) / 9) % 2 ? 4.5 : 0);
      if (((xo - 50) / 24) ** 2 + ((y - 60) / 28) ** 2 < 1) s += `<circle cx="${xo}" cy="${y}" r="5" fill="${c}" stroke="${INK}" stroke-opacity=".3" stroke-width="1.5"/>`;
    }
    return s + `<path d="M36 30 Q44 22 50 30 Q56 22 64 30 Q56 36 50 33 Q44 36 36 30Z" fill="#5cb85c" ${O}/>` + face(50, 60, .85);
  },
  strawberry: () => `<path d="M50 30 v-10" stroke="${BROWN}" stroke-width="4" stroke-linecap="round"/><path d="M50 92 C24 78 16 42 30 34 Q50 26 70 34 C84 42 76 78 50 92Z" fill="#ff3b4f" ${O}/>` +
    spots([[34, 46], [66, 46], [30, 60], [70, 60], [40, 76], [60, 76], [50, 84], [50, 42]], '#ffe680', 1, 1.8) + hl(34, 52) +
    `<path d="M28 33 Q40 22 50 32 Q60 22 72 33 Q60 41 50 37 Q40 41 28 33Z" fill="#5cb85c" ${O}/>` + face(50, 58),
  cherry: ({ c }) => `<path d="M33 62 Q38 30 56 14 M67 62 Q62 34 56 14" fill="none" stroke="${BROWN}" stroke-width="3.5" stroke-linecap="round"/>` + leaf(56, 16) +
    `<circle cx="33" cy="68" r="19" fill="${c}" ${O}/><circle cx="67" cy="68" r="19" fill="${c}" ${O}/>` + hl(26, 60, 4) + hl(60, 60, 4) + face(33, 70, .6) + face(67, 70, .6),
  watermelon: () => `<ellipse cx="50" cy="56" rx="39" ry="31" fill="#3fae4f" ${O}/>` +
    ['M28 30 Q20 56 28 82', 'M42 26 Q36 56 42 86', 'M58 26 Q64 56 58 86', 'M72 30 Q80 56 72 82'].map(d => `<path d="${d}" fill="none" stroke="#1f7a33" stroke-width="5" stroke-linecap="round"/>`).join('') + hl(30, 40) + face(50, 58),
  stalk: ({ c, c2, kind, id }) => {
    if (kind === 'asparagus') return [36, 64].map(x => `<rect x="${x - 9}" y="34" width="18" height="58" rx="9" fill="${c}" ${O}/><path d="M${x - 9} 40 Q${x} 8 ${x + 9} 40Z" fill="#4f8f34" ${O}/><path d="M${x - 6} 58 l5 -3 M${x + 2} 72 l5 -3" stroke="${INK}" stroke-width="2" opacity=".35" stroke-linecap="round"/>`).join('') + face(36, 66, .55) + face(64, 66, .55);
    if (kind === 'rhubarb') return `<rect x="41" y="40" width="18" height="54" rx="9" fill="${c}" ${O}/><path d="M50 44 C20 42 12 16 32 10 Q50 2 68 10 C88 16 80 42 50 44Z" fill="#6cc04a" ${O}/><path d="M50 42 V14 M50 30 L36 20 M50 30 L64 20" stroke="${INK}" stroke-width="2" opacity=".35" fill="none" stroke-linecap="round"/>` + face(50, 72, .55);
    return `<defs><linearGradient id="${id}" x1="0" y1="1" x2="0" y2="0"><stop offset=".35" stop-color="${c}"/><stop offset=".8" stop-color="${c2}"/></linearGradient></defs>` +
      thick('M46 44 Q36 22 24 12', c2, 9) + thick('M54 44 Q66 20 78 10', c2, 9) + thick('M50 44 Q50 20 52 6', c2, 9) +
      `<rect x="37" y="34" width="26" height="58" rx="13" fill="url(#${id})" ${O}/><path d="M44 92 l-3 5 M50 92 v6 M56 92 l3 5" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>` + face(50, 72, .65);
  },
  leafy: ({ c, c2 }) => {
    let d = '', n = 11;
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2, p = [50 + 34 * Math.cos(a), 56 + 32 * Math.sin(a)];
      if (i === 0) { d += `M${p[0].toFixed(1)} ${p[1].toFixed(1)}`; continue; }
      const m = ((i - 0.5) / n) * Math.PI * 2;
      d += ` Q${(50 + 42 * Math.cos(m)).toFixed(1)} ${(56 + 40 * Math.sin(m)).toFixed(1)} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
    }
    return `<path d="${d}Z" fill="${c2}" ${O}/><circle cx="50" cy="58" r="24" fill="${c}" ${O}/><path d="M50 82 V70 M50 76 L40 68 M50 76 L60 68" stroke="${INK}" stroke-width="2" opacity=".3" fill="none" stroke-linecap="round"/>` + face(50, 56, .85);
  },
  leaf: ({ c }) => `<path d="M50 94 Q48 84 50 76 C18 72 14 32 50 12 C86 32 82 72 50 76" fill="${c}" ${O}/><path d="M50 74 V26 M50 60 L36 48 M50 60 L64 48 M50 44 L40 36 M50 44 L60 36" stroke="#fff" stroke-width="2" opacity=".35" fill="none" stroke-linecap="round"/>` + face(50, 50, .75),
  tree: ({ c, leaves }) => {
    const cs = [[30, 50, 17], [50, 36, 20], [70, 50, 17], [50, 56, 18], [38, 40, 14], [62, 40, 14]];
    let s = leaves ? `<path d="M50 90 Q8 86 10 50 Q30 60 50 76Z M50 90 Q92 86 90 50 Q70 60 50 76Z" fill="#6cb84a" ${O}/>` : '';
    s += `<path d="M40 92 L44 62 L56 62 L60 92Z" fill="#a7d36b" ${O}/>`;
    s += cs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-width="6"/>`).join('');
    s += cs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
    return s + hl(36, 34) + face(50, 50, .85);
  },
  pod: () => `<path d="M88 46 q6 -8 2 -14" stroke="#4f8f34" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M10 60 Q50 20 90 46 Q62 82 10 60Z" fill="#7cc84b" ${O}/><path d="M16 59 Q50 34 86 47" stroke="${INK}" stroke-width="2" opacity=".3" fill="none"/>` + face(52, 58, .75),
  bean: () => thick('M12 28 Q50 64 88 24', '#3f9b3c', 13) + thick('M10 44 Q50 84 90 42', '#5fbf3f', 15) + face(50, 62, .5),
  mushroom: ({ c }) => `<path d="M38 56 Q34 88 44 90 L56 90 Q66 88 62 56Z" fill="#f6ead2" ${O}/><path d="M12 58 Q12 18 50 16 Q88 18 88 58 Q50 68 12 58Z" fill="${c}" ${O}/>` +
    spots([[32, 36], [54, 28], [70, 44], [40, 50]], '#fff', .7, 4) + face(50, 74, .6),
  squash: ({ c }) => thick('M50 32 q2 -12 9 -16', '#6b8e23', 7) +
    `<ellipse cx="30" cy="60" rx="20" ry="28" fill="${c}" ${O}/><ellipse cx="70" cy="60" rx="20" ry="28" fill="${c}" ${O}/><ellipse cx="50" cy="60" rx="22" ry="30" fill="${c}" ${O}/>` + hl(42, 44) + face(50, 62, .85),
  corn: () => {
    let s = `<ellipse cx="50" cy="50" rx="19" ry="38" fill="#ffd23f" ${O}/>`;
    for (let y = 22; y < 80; y += 8) s += `<path d="M36 ${y} Q50 ${y + 3} 64 ${y}" stroke="${INK}" stroke-width="1.5" opacity=".2" fill="none"/>`;
    return s + `<path d="M50 94 Q16 84 20 40 Q32 74 50 94Z M50 94 Q84 84 80 40 Q68 74 50 94Z" fill="#6cc04a" ${O}/>` + face(50, 48, .7);
  },
  pepper: ({ c }) => thick('M50 34 q0 -12 8 -16', '#3f9b3c', 6) +
    `<path d="M30 36 Q50 28 70 36 Q86 52 74 80 Q62 94 50 84 Q38 94 26 80 Q14 52 30 36Z" fill="${c}" ${O}/><ellipse cx="50" cy="34" rx="10" ry="4" fill="#3f9b3c" ${O}/>` + hl(36, 48) + face(50, 60, .85),
  bulb: ({ c, c2, leaves, root, lines, id }) => {
    let s = `<defs><linearGradient id="${id}" x1="0" y1="1" x2="0" y2="0"><stop offset=".4" stop-color="${c}"/><stop offset=".75" stop-color="${c2}"/></linearGradient></defs>`;
    if (leaves) s += thick('M50 30 Q38 16 28 8', leaves, 7) + thick('M50 30 Q50 14 50 4', leaves, 7) + thick('M50 30 Q62 16 72 8', leaves, 7);
    else s += `<path d="M50 24 q-2 -8 4 -14" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    if (root) s += `<path d="M50 90 q3 6 -1 11" stroke="${INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
    s += `<path d="M50 22 Q56 36 72 46 Q88 64 70 84 Q50 96 30 84 Q12 64 28 46 Q44 36 50 22Z" fill="url(#${id})" ${O}/>`;
    if (lines) s += `<path d="M50 26 Q36 50 40 88 M50 26 Q64 50 60 88" stroke="${INK}" stroke-width="1.8" opacity=".25" fill="none"/>`;
    return s + hl(34, 56) + face(50, 66, .8);
  },
  cucumber: ({ c, tex }) => {
    let s = `<g transform="rotate(-28 50 55)"><rect x="8" y="40" width="84" height="30" rx="15" fill="${c}" ${O}/><path d="M92 55 h5" stroke="#4f8f34" stroke-width="5" stroke-linecap="round"/>`;
    if (tex === 'stripes') s += [46, 55, 64].map(y => `<path d="M18 ${y} H82" stroke="#fff" stroke-width="2" opacity=".25" stroke-linecap="round"/>`).join('');
    else s += spots([[20, 50], [30, 62], [70, 48], [80, 60], [24, 58], [76, 54]], '#fff', .5, 1.6);
    return s + '</g>' + face(50, 56, .75);
  },
  eggplant: () => `<path d="M60 30 C84 36 86 84 52 90 C22 94 20 62 40 46 C48 38 46 30 60 30Z" fill="#6b2f8a" ${O}/>` + hl(66, 46) +
    thick('M60 30 l4 -14', '#4f8f34', 5) + `<path d="M46 34 Q60 20 74 34 Q60 42 46 34Z" fill="#5cb85c" ${O}/>` + face(52, 66, .8),
  artichoke: () => {
    let s = `<path d="M50 88 v8" stroke="#4f8f34" stroke-width="6" stroke-linecap="round"/><ellipse cx="50" cy="56" rx="29" ry="33" fill="#6fae5a" ${O}/>`;
    [[30, 3, 10], [44, 4, 12], [60, 4, 13], [76, 3, 11]].forEach(([y, n, w]) => {
      for (let i = 0; i < n; i++) { const x = 50 + (i - (n - 1) / 2) * w * 1.3; s += `<path d="M${x - w / 2} ${y} Q${x} ${y - 12} ${x + w / 2} ${y}" fill="#8cc56e" stroke="${INK}" stroke-width="1.8" stroke-opacity=".5"/>`; }
    });
    return s + `<path d="M44 24 Q50 14 56 24Z" fill="#9b59b6" ${O}/>` + face(50, 58, .75);
  },
  rosette: ({ c }) => [0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="50" cy="33" rx="12" ry="21" fill="${c}" ${O} transform="rotate(${a} 50 56)"/>`).join('') +
    `<circle cx="50" cy="56" r="17" fill="#a8dc6e" ${O}/>` + face(50, 56, .7),
  sprouts: ({ c }) => [[30, 56, 18], [70, 56, 18], [50, 64, 23]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${O}/><path d="M${x - r * .6} ${y - r * .3} Q${x} ${y + r * .5} ${x + r * .6} ${y - r * .3}" fill="none" stroke="${INK}" stroke-width="1.8" opacity=".3"/>`).join('') + hl(42, 50, 4) + face(50, 66, .75),
  banana: () => `<path d="M24 26 C10 60 40 90 86 78 L88 68 C58 72 36 54 34 26Z" fill="#ffd23f" ${O}/><path d="M24 26 l-2 -8 l10 -2 l2 10Z" fill="#7a5a2a" ${O}/><path d="M86 78 l5 -1 l-1 -8 l-2 -1Z" fill="#5a4320" stroke="${INK}" stroke-width="2"/><path d="M30 40 C30 60 50 76 76 76" fill="none" stroke="#fff" stroke-width="3" opacity=".4" stroke-linecap="round"/>` + face(48, 68, .7),
  pineapple: () => thick('M50 40 Q40 22 30 18', '#4caf50', 7) + thick('M50 40 Q50 18 50 6', '#4caf50', 7) + thick('M50 40 Q60 22 70 18', '#4caf50', 7) + thick('M50 40 Q44 28 40 12', '#3f9b3c', 6) + thick('M50 40 Q56 28 60 12', '#3f9b3c', 6) +
    `<ellipse cx="50" cy="66" rx="25" ry="28" fill="#f7b733" ${O}/>` + ['M30 50 L62 90', 'M38 40 L74 80', 'M28 66 L48 92', 'M70 50 L38 90', 'M62 40 L26 80', 'M72 66 L52 92'].map(d => `<path d="${d}" stroke="${INK}" stroke-width="1.6" opacity=".25"/>`).join('') + face(50, 68, .8),
  mango: ({ id }) => `<defs><linearGradient id="${id}" x1="0" y1="1" x2="1" y2="0"><stop offset=".2" stop-color="#ffc533"/><stop offset=".65" stop-color="#ff7043"/><stop offset="1" stop-color="#e53950"/></linearGradient></defs>` + stem(26) +
    `<path d="M32 28 Q62 14 78 42 Q92 74 60 86 Q24 94 20 62 Q18 38 32 28Z" fill="url(#${id})" ${O}/>` + hl(34, 46) + leaf(54, 16) + face(52, 60),
  avocado: () => `<path d="M50 14 C40 14 40 30 36 40 C20 54 20 92 50 92 C80 92 80 54 64 40 C60 30 60 14 50 14Z" fill="#3f6b2a" ${O}/>` +
    `<path d="M50 21 C43 21 43 34 40 43 C27 56 28 85 50 85 C72 85 73 56 60 43 C57 34 57 21 50 21Z" fill="#d6ec92" ${O}/>` +
    `<circle cx="50" cy="66" r="13" fill="#9b5a2e" ${O}/>` + hl(45, 61, 4) + face(50, 42, .65),
  chestnut: () => `<path d="M50 14 v8" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M50 20 Q70 32 78 60 Q80 88 50 88 Q20 88 22 60 Q30 32 50 20Z" fill="#8a4b25" ${O}/><path d="M23 70 Q50 78 77 70 Q78 88 50 88 Q22 88 23 70Z" fill="#d9b48a" ${O}/>` + hl(38, 44) + face(50, 54, .8),
};

let uid = 0;
const draw = (item) => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${SHAPES[item.shape]({ ...item, id: 'g' + (uid++) })}</svg>`;

// ---------- Données de saison (France métropolitaine) ----------
const ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const FRUITS = [
  { name: 'Pomme', shape: 'round', c: '#ff5a4e', m: [1, 2, 3, 4, 8, 9, 10, 11, 12] },
  { name: 'Poire', shape: 'pear', c: '#c9d94a', m: [1, 2, 3, 8, 9, 10, 11, 12] },
  { name: 'Orange', imp: true, note: 'Surtout d’Espagne.', shape: 'round', c: '#ff9f1c', tex: 'dots', m: [1, 2, 3, 4, 12] },
  { name: 'Clémentine', alias: 'mandarine', note: 'Surtout de Corse.', shape: 'round', c: '#ff7a00', top: 'none', tex: 'dots', m: [1, 2, 11, 12] },
  { name: 'Citron', imp: true, note: 'Surtout d’Espagne (un peu de Corse).', shape: 'oval', c: '#ffe14d', nubs: true, tex: 'dots', m: [1, 2, 3, 4, 12] },
  { name: 'Pamplemousse', alias: 'pomelo', note: 'Surtout de Corse.', shape: 'round', c: '#ffb36b', top: 'none', tex: 'dots', m: [1, 2, 3, 4] },
  { name: 'Avocat', shape: 'avocado', imp: true, note: 'Importé, surtout d’Espagne : il ne pousse pas en France métropolitaine.', m: [1, 2, 3, 4, 11, 12] },
  { name: 'Litchi', shape: 'round', c: '#e04a5f', tex: 'scales', imp: true, note: 'Importé de Madagascar ou de La Réunion, le fruit des fêtes.', m: [1, 11, 12] },
  { name: 'Ananas', shape: 'pineapple', imp: true, note: 'Importé (Costa Rica, Côte d’Ivoire) ou de La Réunion pour l’ananas Victoria.', m: [1, 2, 3, 10, 11, 12] },
  { name: 'Mangue', shape: 'mango', imp: true, note: 'Importée (Pérou, Brésil, Afrique de l’Ouest).', m: [1, 2, 3, 4, 5, 11, 12] },
  { name: 'Fruit de la passion', shape: 'round', c: '#5b2c6f', tex: 'dots', alias: 'maracuja passion', imp: true, note: 'Importé (Afrique, Amérique du Sud) ou de La Réunion.', m: [1, 2, 3, 10, 11, 12] },
  { name: 'Grenade', shape: 'round', c: '#c62b3b', c2: '#8e1f2b', top: 'crown', imp: true, note: 'Importée, surtout d’Espagne.', m: [1, 9, 10, 11, 12] },
  { name: 'Banane', shape: 'banana', imp: true, note: 'Toute l’année. Souvent des Antilles françaises (Guadeloupe, Martinique), sinon d’Afrique ou d’Amérique latine.', m: ALL },
  { name: 'Kiwi', shape: 'oval', c: '#9b6b3c', tex: 'dots', m: [1, 2, 3, 4, 11, 12] },
  { name: 'Kaki', shape: 'round', c: '#ff8c1a', top: 'sepal', m: [10, 11, 12] },
  { name: 'Châtaigne', alias: 'marron', shape: 'chestnut', m: [10, 11, 12] },
  { name: 'Coing', shape: 'pear', c: '#f2d04b', m: [10, 11] },
  { name: 'Rhubarbe', shape: 'stalk', kind: 'rhubarb', c: '#e0435a', m: [4, 5, 6] },
  { name: 'Fraise', shape: 'strawberry', m: [5, 6, 7] },
  { name: 'Cerise', shape: 'cherry', c: '#e2263b', m: [5, 6, 7] },
  { name: 'Abricot', shape: 'round', c: '#ffae42', tex: 'crease', m: [6, 7, 8] },
  { name: 'Pêche', shape: 'round', c: '#ff9c8a', tex: 'crease', m: [6, 7, 8, 9] },
  { name: 'Nectarine', shape: 'round', c: '#ff6b4a', tex: 'crease', m: [6, 7, 8, 9] },
  { name: 'Framboise', shape: 'bumpy', c: '#ff4f79', m: [6, 7, 8, 9] },
  { name: 'Melon', shape: 'round', c: '#f2c063', top: 'none', tex: 'lines', m: [6, 7, 8, 9] },
  { name: 'Pastèque', shape: 'watermelon', m: [7, 8, 9] },
  { name: 'Myrtille', alias: 'bleuet', shape: 'round', c: '#5466c9', top: 'crown', m: [7, 8, 9] },
  { name: 'Prune', shape: 'oval', c: '#7b4fa0', vertical: true, crease: true, m: [7, 8, 9] },
  { name: 'Groseille', shape: 'cluster', c: '#e8304a', m: [6, 7, 8] },
  { name: 'Mûre', shape: 'bumpy', c: '#4b2a5e', m: [8, 9] },
  { name: 'Raisin', shape: 'cluster', c: '#8e5bb5', m: [8, 9, 10] },
  { name: 'Figue', shape: 'drop', c: '#7d4a8c', m: [8, 9, 10] },
];
const LEGUMES = [
  { name: 'Carotte', shape: 'long', c: '#ff8a2a', m: ALL },
  { name: 'Pomme de terre', alias: 'patate', shape: 'oval', c: '#d9a86c', tex: 'dots', m: ALL },
  { name: 'Oignon', shape: 'bulb', c: '#e8a25a', c2: '#d98b3a', lines: true, m: ALL },
  { name: 'Poireau', shape: 'stalk', c: '#f7f7ee', c2: '#5fb84a', m: [1, 2, 3, 4, 9, 10, 11, 12] },
  { name: 'Céleri', shape: 'stalk', c: '#d6eca8', c2: '#7cc84b', m: [1, 2, 9, 10, 11, 12] },
  { name: 'Panais', shape: 'long', c: '#f0e2b6', m: [1, 2, 3, 10, 11, 12] },
  { name: 'Navet', shape: 'bulb', c: '#fbf7ee', c2: '#b45fc0', leaves: GREEN, root: true, m: [1, 2, 3, 10, 11, 12] },
  { name: 'Betterave', shape: 'bulb', c: '#8e1f4f', c2: '#8e1f4f', leaves: '#c2185b', root: true, m: [1, 2, 3, 7, 8, 9, 10, 11, 12] },
  { name: 'Chou', shape: 'leafy', c: '#b6e07c', c2: '#6cb84a', m: [1, 2, 3, 10, 11, 12] },
  { name: 'Chou-fleur', shape: 'tree', c: '#f7efd6', leaves: true, m: [1, 2, 3, 9, 10, 11, 12] },
  { name: 'Endive', shape: 'bulb', c: '#fffbea', c2: '#efe57a', lines: true, m: [1, 2, 3, 4, 10, 11, 12] },
  { name: 'Mâche', alias: 'doucette', shape: 'rosette', c: '#4f9e3a', m: [1, 2, 3, 10, 11, 12] },
  { name: 'Chou de Bruxelles', shape: 'sprouts', c: '#8fcf5a', m: [1, 2, 10, 11, 12] },
  { name: 'Topinambour', shape: 'oval', c: '#c9926b', nubs: true, tex: 'dots', m: [1, 2, 3, 10, 11, 12] },
  { name: 'Potiron', alias: 'courge citrouille butternut', shape: 'squash', c: '#ff8c2a', m: [1, 9, 10, 11, 12] },
  { name: 'Champignon', shape: 'mushroom', c: '#c58e5b', m: [9, 10, 11] },
  { name: 'Épinard', shape: 'leaf', c: '#3f9b3c', m: [3, 4, 5, 9, 10, 11] },
  { name: 'Radis', shape: 'bulb', c: '#ffffff', c2: '#ff3d6e', leaves: GREEN, root: true, m: [4, 5, 6, 7, 8, 9] },
  { name: 'Asperge', shape: 'stalk', kind: 'asparagus', c: '#8fcf5a', m: [4, 5, 6] },
  { name: 'Salade', alias: 'laitue', shape: 'leafy', c: '#d4f59a', c2: '#8fd14f', m: [4, 5, 6, 7, 8, 9, 10] },
  { name: 'Petits pois', shape: 'pod', m: [5, 6, 7] },
  { name: 'Artichaut', shape: 'artichoke', m: [5, 6, 7, 8, 9] },
  { name: 'Concombre', shape: 'cucumber', c: '#5cae4a', m: [5, 6, 7, 8, 9] },
  { name: 'Ail', shape: 'bulb', c: '#fbf8f0', c2: '#efe6d8', lines: true, m: [6, 7, 8, 9] },
  { name: 'Brocoli', shape: 'tree', c: '#3f9b3c', m: [6, 7, 8, 9, 10, 11] },
  { name: 'Fenouil', shape: 'bulb', c: '#f0f6dc', c2: '#cde6a0', leaves: '#8fd14f', m: [6, 7, 8, 9, 10] },
  { name: 'Courgette', shape: 'cucumber', c: '#3d8b3d', tex: 'stripes', m: [6, 7, 8, 9] },
  { name: 'Tomate', shape: 'round', c: '#ff4433', top: 'sepal', m: [6, 7, 8, 9] },
  { name: 'Aubergine', shape: 'eggplant', m: [6, 7, 8, 9] },
  { name: 'Haricot vert', shape: 'bean', m: [6, 7, 8, 9] },
  { name: 'Poivron', shape: 'pepper', c: '#ff3b30', m: [7, 8, 9, 10] },
  { name: 'Maïs', shape: 'corn', m: [8, 9] },
];

// ---------- UI ----------
const MOIS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
const today = new Date().getMonth() + 1;
const state = { tab: localStorage.getItem('tab') || 'fruits', month: today, q: '' };
const norm = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const key = (i) => (FRUITS.includes(i) ? 'f' : 'l') + (FRUITS.includes(i) ? FRUITS : LEGUMES).indexOf(i);
const byKey = (k) => (k[0] === 'f' ? FRUITS : LEGUMES)[+k.slice(1)];
const $ = (s) => document.querySelector(s);
const prev = (m) => (m === 1 ? 12 : m - 1);
const next = (m) => (m === 12 ? 1 : m + 1);

function render() {
  $('#month').textContent = MOIS[state.month - 1];
  $('#today').hidden = state.month === today;
  document.querySelectorAll('.tab').forEach((b) => b.setAttribute('aria-selected', !state.q && b.dataset.tab === state.tab));
  document.body.dataset.tab = state.tab;
  $('#clear').hidden = !state.q;
  const card = (i, tag, off = false) => `<button class="card${off ? ' off' : ''}" data-k="${key(i)}">${tag}${i.imp ? '<span class="tag imp">🌍 Importé</span>' : ''}${draw(i)}<span class="name">${i.name}</span></button>`;

  if (state.q) { // recherche dans les fruits ET les légumes, quel que soit le mois
    const q = norm(state.q), q2 = q.replace(/s$/, '');
    const found = [...FRUITS, ...LEGUMES].filter((i) => { const t = norm(i.name + ' ' + (i.alias || '')); return t.includes(q) || t.includes(q2); });
    $('#count').textContent = found.length ? `${found.length} résultat${found.length > 1 ? 's' : ''} en ${MOIS[state.month - 1].toLowerCase()}` : '';
    $('#grid').innerHTML = found.length
      ? found.map((i) => { const ok = i.m.includes(state.month); return card(i, ok ? '<span class="tag ok">De saison ✓</span>' : '<span class="tag no">Pas de saison</span>', !ok); }).join('')
      : `<p class="empty">Rien trouvé pour « ${state.q.replace(/[<>&"]/g, '')} » 🥲<br>Il n'est peut-être pas encore dans l'app.</p>`;
    return;
  }
  const list = (state.tab === 'fruits' ? FRUITS : LEGUMES).filter((i) => i.m.includes(state.month)).sort((a, b) => !!a.imp - !!b.imp); // produits français d'abord
  $('#count').textContent = `${list.length} ${state.tab === 'fruits' ? 'fruits' : 'légumes'} de saison`;
  $('#grid').innerHTML = list.map((i) => {
    const full = i.m.length === 12;
    const tag = full ? '' : !i.m.includes(prev(state.month)) ? '<span class="tag new">Nouveau !</span>' : !i.m.includes(next(state.month)) ? '<span class="tag end">Dernier mois</span>' : '';
    return card(i, tag);
  }).join('');
}

function openSheet(item) {
  $('#sheet-body').innerHTML = `${draw(item)}<h2>${item.name}</h2>${item.note ? `<p class="note">${item.note}</p>` : ''}
    <div class="months">${MOIS.map((m, k) => `<span class="${item.m.includes(k + 1) ? 'on' : ''} ${k + 1 === state.month ? 'cur' : ''}">${m.slice(0, 3)}</span>`).join('')}</div>`;
  $('#sheet').showModal();
}

document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-tab],[data-k],#prev,#next,#today,#clear');
  if (e.target.id === 'sheet') return $('#sheet').close();
  if (!t) return;
  if (t.dataset.tab) { state.tab = t.dataset.tab; state.q = $('#q').value = ''; localStorage.setItem('tab', state.tab); window.scrollTo({ top: 0 }); }
  else if (t.dataset.k) return openSheet(byKey(t.dataset.k));
  else if (t.id === 'clear') { state.q = $('#q').value = ''; $('#q').focus(); }
  else if (t.id === 'prev') state.month = prev(state.month);
  else if (t.id === 'next') state.month = next(state.month);
  else if (t.id === 'today') state.month = today;
  render();
});
document.addEventListener('input', (e) => { if (e.target.id === 'q') { state.q = e.target.value; window.scrollTo({ top: 0 }); render(); } });

// ---------- Décor du thème : personnage dans le coin + particules ----------
const svg = (inner) => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
const DECO = {
  ete: `<g class="spin">${[...Array(10)].map((_, i) => `<path d="M50 4 V14" stroke="#ffb703" stroke-width="7" stroke-linecap="round" transform="rotate(${i * 36} 50 50)"/>`).join('')}</g><circle cx="50" cy="50" r="30" fill="#ffd23f" ${O}/>` + face(50, 52),
  noel: `<rect x="44" y="80" width="12" height="14" fill="#8a5a3c" ${O}/><path d="M50 12 L80 50 H64 L88 84 H12 L36 50 H20Z" fill="#2e9e55" ${O}/>` +
    [[34, 74, '#e53935'], [66, 72, '#ffd23f'], [58, 44, '#3f7fd9']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${c}" ${O}/>`).join('') +
    `<path d="M50 2 L54 10 L62 10 L56 15 L58 23 L50 18 L42 23 L44 15 L38 10 L46 10Z" fill="#ffd23f" ${O}/>` + face(50, 60, .75, false),
  hiver: `<circle cx="50" cy="70" r="24" fill="#fff" ${O}/><circle cx="50" cy="36" r="18" fill="#fff" ${O}/><rect x="36" y="8" width="28" height="14" rx="3" fill="#3b2a20"/><rect x="30" y="20" width="40" height="5" rx="2.5" fill="#3b2a20"/>` + face(50, 38, .7),
  printemps: [0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="50" cy="24" rx="12" ry="18" fill="#ff9ec4" ${O} transform="rotate(${a} 50 50)"/>`).join('') + `<circle cx="50" cy="50" r="20" fill="#ffd23f" ${O}/>` + face(50, 50, .7, false),
  paques: `<ellipse cx="50" cy="54" rx="30" ry="38" fill="#cdb8ff" ${O}/><path d="M22 54 l7 -7 l7 7 l7 -7 l7 7 l7 -7 l7 7 l7 -7 l7 7" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>` + face(50, 70, .8, false),
  valentin: `<path d="M50 90 C8 62 10 20 32 16 Q44 14 50 28 Q56 14 68 16 C90 20 92 62 50 90Z" fill="#ff4f7b" ${O}/>` + face(50, 50, .85, false),
  automne: '', halloween: '',
};
DECO.automne = SHAPES.mushroom({ c: '#c0602b' });
DECO.halloween = SHAPES.squash({ c: '#ff8c2a' });

const PARTICLE = {
  noel: () => `<circle cx="5" cy="5" r="5" fill="#fff"/>`,
  hiver: () => `<circle cx="5" cy="5" r="5" fill="#fff"/>`,
  printemps: () => `<ellipse cx="5" cy="5" rx="5" ry="3" fill="${['#ffb3c7', '#ffd1e0', '#fff'][Math.floor(Math.random() * 3)]}"/>`,
  paques: () => `<ellipse cx="5" cy="5" rx="5" ry="3" fill="${['#cdb8ff', '#ffd1e0', '#bff0d4'][Math.floor(Math.random() * 3)]}"/>`,
  automne: () => `<path d="M1 9 Q1 1 9 1 Q9 9 1 9Z" fill="${['#e8731c', '#c0392b', '#d4a017', '#8a4b25'][Math.floor(Math.random() * 4)]}"/>`,
  halloween: () => `<path d="M1 9 Q1 1 9 1 Q9 9 1 9Z" fill="${['#e8731c', '#3a2a55'][Math.floor(Math.random() * 2)]}"/>`,
  valentin: () => `<path d="M5 9 C-2 5 1 0 5 3 C9 0 12 5 5 9Z" fill="#ff4f7b"/>`,
};
const SIZE = { noel: [5, 11], hiver: [4, 9], printemps: [9, 15], paques: [9, 15], automne: [14, 22], halloween: [14, 22], valentin: [10, 18] };

function applyTheme() {
  document.body.dataset.theme = THEME;
  document.querySelector('meta[name=theme-color]').content = getComputedStyle(document.body).getPropertyValue('--bg').trim();
  $('#deco').innerHTML = DECO[THEME] ? svg(DECO[THEME]) : '';
  if (THEME === 'noel') $('#garland').innerHTML = `<svg viewBox="0 0 400 30" preserveAspectRatio="none"><path d="M0 6 Q50 24 100 6 Q150 24 200 6 Q250 24 300 6 Q350 24 400 6" fill="none" stroke="${INK}" stroke-width="2"/></svg>` +
    [...Array(12)].map((_, i) => `<i style="left:${4 + i * 8.2}%;top:${i % 2 ? 13 : 9}px;background:${['#ff4d4d', '#ffd23f', '#4dd0e1', '#7ed957'][i % 4]};animation-delay:${(i % 3) * .5}s"></i>`).join('');
  const make = PARTICLE[THEME];
  if (!make) return;
  const [a, b] = SIZE[THEME];
  $('#fx').innerHTML = [...Array(24)].map(() => {
    const s = a + Math.random() * (b - a);
    return `<span style="left:${Math.random() * 100}%;width:${s}px;height:${s}px;animation-duration:${9 + Math.random() * 9}s;animation-delay:-${Math.random() * 18}s;--sway:${(Math.random() * 60 - 30).toFixed(0)}px"><svg viewBox="0 0 10 10">${make()}</svg></span>`;
  }).join('');
}

applyTheme();
render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js');
