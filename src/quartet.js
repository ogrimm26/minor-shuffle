/* The same dance for two violins, viola and cello. The first violin has the tune with all its ornaments, the cello the bass,
   and the inner players share the off-beat chords. The suit of a card says how they bow it: spades held, hearts a long bass
   under light strokes, diamonds light strokes, clubs plucked. */
"use strict";
const Quartet = (() => {
  const PARTS = ['v1', 'v2', 'va', 'vc'], NAMES = { v1: ['Violin I', 'Vln. I', 40], v2: ['Violin II', 'Vln. II', 40], va: ['Viola', 'Vla.', 41], vc: ['Cello', 'Vc.', 42] };
  const up = (p, k) => ({ ...p, oct: p.oct + k, midi: p.midi + 12 * k });
  // two inner notes inside the range of a viola (from C3) and a second violin (from G3), the viola below
  function inner(a, b) { let L = [a, b].sort((x, y) => x.midi - y.midi); if (L[1].midi < 55) L = [L[1], up(L[0], 1)]; if (L[0].midi < 48) L[0] = up(L[0], 1); L.sort((x, y) => x.midi - y.midi); if (L[1].midi < 55) L = [L[1], up(L[0], 1)]; return L; }
  const cache = new Map();
  // each player's own line, two bars of notes and rests, same shape as a hand of the piano cell; src names the piano note it comes from
  function lines(dance, rank, suit, tr = 0, th = suit) { const key = [dance, rank, suit, tr, th].join(); if (cache.has(key)) return cache.get(key);
    const c = Music.cell(dance, rank, suit, tr, th), out = { v1: [], v2: [], va: [], vc: [] }, plain = { gr: null, orn: null, tup: 0, st: false, ac: false, sOn: false, sOff: false }, held = []; let bow = 0, on = false;
    const put = (part, n, p, x) => out[part].push({ ...plain, t: n.t, d: n.d, ps: p, st: n.st, ac: n.ac, ...x });
    c.rh.forEach((n, k) => { const src = 'r' + k; if (n.sOn) { on = true; bow++; } const sl = on ? bow : 0; if (n.sOff) on = false; if (!n.ps.length) { out.v1.push({ ...n }); return; } const low = n.ps.slice(0, -1); out.v1.push({ ...n, ps: n.ps.slice(-1), src }); if (!low.length) return; held.push([n.t, n.t + n.d, low.length]);
      const x = { src, how: 'bow', st: n.st, ac: n.ac, tup: n.tup, sl }; if (low.length === 1) put('v2', n, [low[0].midi < 55 ? up(low[0], 1) : low[0]], x); else { const [a, b] = inner(...low); put('va', n, [a.midi > 72 ? up(a, -1) : a], x); put('v2', n, [b], x); } });
    const busy = (t, part) => held.some(([a, z, k]) => t >= a && t < z && (part === 'v2' || k > 1)), low = p => p.midi < 36 ? up(p, 1) : p;
    for (const b of [0, 8]) { const L = c.lh.map((n, k) => ({ ...n, src: 'l' + k })).filter(n => n.t >= b && n.t < b + 8 && n.ps.length), end = rank === '7' && b === 8, broken = suit === 'S' && L.length === 4 && L[1].ps.length === 1 && !L[1].bass, long = suit === 'H' && !L[0].st, how = end ? 'bow' : suit === 'C' ? 'pizz' : 'spic', lead = L.some(n => n.t === b + 6 && n.bass);
      for (const n of L) { const at = n.t - b;
        if (n.bass || at === 4 && end) { let ps = n.ps.map(low); if (ps.length > 1 && (ps[0].midi === ps[1].midi || ps[1].midi - ps[0].midi > 12)) ps = ps.slice(-1); if (at === 0 && (broken || long)) put('vc', n, ps, { d: lead ? 6 : 8, st: false, how: 'bow', src: n.src }); else put('vc', n, ps, { how: at === 6 && (broken || long) ? 'bow' : how, st: at === 6 ? false : n.st, src: n.src }); continue; }
        if (broken) { if (at === 6) continue; const p = at === 2 ? inner(L[1].ps[0], (L[2].bass ? L[1] : L[2]).ps[0])[0] : inner(L[1].ps[0], n.ps[0])[1], part = at === 2 ? 'va' : 'v2'; if (!busy(n.t, part)) put(part, n, [p], { d: 8 - at, st: false, how: 'bow', src: n.src }); continue; }
        const [a, z] = n.ps.length > 1 ? inner(...n.ps) : inner(n.ps[0], n.ps[0]); if (!busy(n.t, 'va')) put('va', n, [a], { how, st: true, src: n.src }); if (!busy(n.t, 'v2')) put('v2', n, [z], { how, st: true, src: n.src }); } }
    for (const p of ['v2', 'va', 'vc']) { const L = out[p].sort((a, b) => a.t - b.t), F = []; let t = 0; const rest = to => { while (t < to - 1e-4) { const room = Math.min(to, t < 8 ? 8 : 16) - t, d = t % 2 ? 1 : t % 8 === 0 && room >= 8 ? 8 : t % 4 === 0 && room >= 4 ? 4 : Math.min(2, room); F.push({ ...plain, t, d, ps: [] }); t += d; } }; for (const n of L) { rest(n.t); F.push(n); t = Math.round((n.t + n.d) * 1e6) / 1e6; } rest(16); F.forEach((n, k) => { if (!n.sl) return; const a = F[k - 1]?.sl === n.sl, z = F[k + 1]?.sl === n.sl; n.sOn = !a && z; n.sOff = a && !z; }); out[p] = F; } // thirds are bowed as the tune is
    cache.set(key, out); return out; }
  const inSlur = (L, k) => { let on = false; for (let j = 0; j < k; j++) { if (L[j].sOn) on = true; if (L[j].sOff) on = false; } return on; };
  const store = new Map(), HAND = { v1: 'r', v2: 'l', va: 'l', vc: 'l' };
  // all that sounds in a card. how: bow (a fresh stroke), leg (the same bow carries on), spic (a light short stroke), pizz
  function whole(dance, rank, suit, i, round, last, tr, th) { const key = [dance, rank, suit, i, round ? 1 : 0, last ? 1 : 0, tr, th].join(); if (store.has(key)) return store.get(key); const out = [], P = lines(dance, rank, suit, tr, th);
    for (const part of PARTS) { const L = P[part]; L.forEach((n, k) => { if (!n.ps.length) return; const fin = last && n.t >= 12, v = Player.touch(i, n, HAND[part], round, dance, tr) * (part === 'v1' ? 1 : n.src[0] === 'r' ? .9 : part === 'vc' ? 1.12 : 1.38); let how = n.how, len;
        if (part === 'v1') { const tied = inSlur(L, k), prev = L[k - 1]; how = tied && prev && prev.ps.length && prev.ps[0].midi !== n.ps[0].midi ? 'leg' : n.st && n.d <= 2 && !n.gr && !fin ? 'spic' : 'bow'; const on = n.sOn || tied; len = on && !n.sOff ? n.d + .12 : n.st ? n.d * .55 : n.sOff ? n.d * .86 : n.d * .9; }
        else if (n.sl && (n.sOn || inSlur(L, k))) { how = n.sOn ? 'bow' : 'leg'; len = n.sOff ? n.d * .86 : n.d + .12; } else if (n.src[0] === 'r') { how = n.st && n.d <= 2 ? 'spic' : 'bow'; len = n.st ? n.d * .55 : n.d * .9; }
        else len = how === 'pizz' ? 7 : how === 'spic' ? 1.1 : n.d >= 4 ? n.d * .97 : n.d * .85;
        if (fin) len = 5.5; else if (last && n.t >= 8 && n.d >= 6) len = 5.4;
        const base = { part, hand: HAND[part], id: n.src };
        if (part === 'v1' && (n.orn || n.gr)) Player.spin(dance, n, len, v).forEach((e, j) => out.push({ ...e, ...base, t: n.t + e.t, how: j ? 'leg' : how === 'spic' ? 'bow' : how, full: len }));
        else for (const p of n.ps) out.push({ ...base, t: n.t, len, midi: p.midi, vel: v, how }); }); }
    out.sort((a, b) => a.t - b.t); store.set(key, out); return out; }
  return { PARTS, NAMES, lines, whole };
})();
if (typeof module !== 'undefined') module.exports = Quartet;
