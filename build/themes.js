// node build/themes.js : lays the twelve themes the King leads, build/themes.txt, out as src/themes.js
const fs = require('fs'), RK = ['K', 'Q', 'J', 'A', '10', '9', '8', '7'], D = {}, bad = m => { throw Error('build/themes.txt: ' + m); };
const HOME = { galop: { HI: '[f5_a5_d6]:2.> r:2', LO: '[f4_a4_d5]:2.> r:2' }, 'galop+': { HI: '[f#5_a5_d6]:2.> r:2', LO: '[f#4_a4_d5]:2.> r:2' }, 'polka+': { HI: '[b5_d6_g6]:2.> r:2', LO: '[b4_d5_g5]:2.> r:2' } }; // the last chord
let T = null, m; for (const l of fs.readFileSync(__dirname + '/themes.txt', 'utf8').split('\n')) { if (!l.trim() || l[0] === '#') continue;
  if (m = /^@(\S+) ([SHDC]) \| ([HDCP]) \| (.*)$/.exec(l)) T = (D[m[1]] ||= {})[m[2]] = { dance: m[1], feel: m[3], say: m[4], h: {}, p: {}, c: {} };
  else if (m = /^(K|Q|J|A|10|9|8|7)([@&=]) (.*)$/.exec(l)) (T.p[m[1]] ||= {})[m[2]] = m[3];
  else if (m = /^((?:K|Q|J|A|10|9|8|7)[SHDC]) (.*)$/.exec(l)) T.c[m[1]] = m[2];
  else if (m = /^(K|Q|J|A|10|9|8|7) (.*)$/.exec(l)) T.h[m[1]] = m[2].split(' | ').map(b => { const x = b.split(','); if (x.length !== 5) bad(l); x[3] = x[3] === '0' ? 0 : x[3]; return x; });
  else bad(l); }
const q = x => typeof x === 'number' ? x : `'${x}'`, card = (T, r, s) => { const c = T.c[r + s], p = T.p[r] || {}, all = c && (c.includes(' ; ') ? c : p['='] && `${c} ; ${p['=']}`); if (!all) bad(`no ${r + s} in ${T.dance}`); return all.split(' ').map(w => /^[@&]$/.test(w) ? p[w] || bad(`${r + s} wants ${w}`) : HOME[T.dance][w] || w).join(' '); };
const out = Object.entries(D).map(([d, W]) => `  '${d}': {\n` + [...'SHDC'].map(k => { const T = W[k]; return `    // ${T.say}\n    ${k}: { feel: '${T.feel}', harmony: {\n` + RK.map(r => `      ${r}: [${T.h[r].map(h => '[' + h.map(q).join(', ') + ']').join(', ')}]`).join(',\n') + ' },\n      rh: {\n' + RK.map(r => `      ${r}: { ` + (r === 'K' ? [k] : [...'SHDC']).map(s => `${s}: '${card(T, r, s)}'`).join(',\n           ') + ' }').join(',\n') + ' } }'; }).join(',\n') + ' }').join(',\n');
fs.writeFileSync(__dirname + '/../src/themes.js', `/* The minor galops, major galops and major polkas. Written by build/themes.js from build/themes.txt: change that, not this. Same notation as music.js. */\n"use strict";\nconst THEMES = {\n${out}\n};\nif (typeof module !== 'undefined') module.exports = THEMES;\n`);
