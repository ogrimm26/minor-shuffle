/* From cards to sound: how the dance is phrased, and a recorded piano to play it on. */
"use strict";
const Player = (() => {
  // ---- phrasing: pure functions, so they can be tested without sound
  const ORDER = rep => rep ? [0, 1, 2, 3, 0, 1, 2, 3, 4, 5, 6, 7, 4, 5, 6, 7] : [0, 1, 2, 3, 4, 5, 6, 7];
  // seconds per semiquaver at semiquaver t (0 to 16) of card i; the dance leans into a phrase and breathes at its end
  function pace(dance, i, t, speed, last, more) { // last: the dance ends here; more: another hand follows
    const D = Music.DANCES[dance], base = 15 / (D.bpm * speed), friska = D.major && i > 3; let k = friska ? 1 - .08 * Math.min(1, ((i - 4) * 16 + t) / 48) : 1; // the major's second half is a friska and gathers speed up to the eight
     const phrase = (i % 2) * 16 + t;               // four-bar phrases
    k -= .018 * Math.sin(Math.PI * Math.min(1, phrase / 24));
    if (i === 1 && t >= 12) k += .05; if (i === 3 && t >= 8) k += .02 + .05 * (t - 8) / 8; if (i === 5 && t >= 8 && !friska) k += .03 + .12 * (t - 8) / 8;
    if (i === 7) { if (last) k += t < 2 ? 0 : t < 8 ? .14 * (t - 2) / 6 : .14 + .12 * Math.min(1, (t - 8) / 6); else if (t >= 4) k += .04 * (t - 4) / 12 + (more && t >= 12 ? .1 : 0); }
    return base * k; }
  const PEAK = [.6, .63, .67, .6, .5, .54, .7, .72]; // how strongly each card speaks: a quiet turn on the ten, the climax on the eight
  function touch(i, n, hand, round, dance, tr = 0) {
    dance = Music.DANCES[dance].kind; const b = n.t % 8, next = PEAK[Math.min(7, i + 1)], lvl = PEAK[i] + (i === 3 || i === 7 ? 0 : (next - PEAK[i]) * n.t / 24) - (round ? .07 : 0); let v = lvl;
    if (hand === 'l') { v = lvl * (b === 0 ? .7 : b === 4 ? .6 : .45); if (dance === 'polka' && b === 2) v *= .96; if (tr <= -4 && n.t % 4) v *= .85; if (n.ac) v = lvl * .95; return v; }
    v += (Math.max(...n.ps.map(p => p.midi)) - tr - 74) * .006; v += b === 0 ? .06 : b === 4 ? .025 : n.t % 2 ? -.035 : 0; if (n.sOff && n.t % 8) v -= .07; if (n.ac) v += .1; if (n.st && b === 6) v -= .04; if (n.lean) v += .07; if (n.eased) v -= .06; if (n.orn) v += .02; return v - .012 * Math.max(0, n.ps[n.ps.length - 1].midi - 84); }
  const slurred = (list, k) => { let on = false; for (let j = 0; j <= k; j++) { if (list[j].sOn) on = true; if (j < k && list[j].sOff) on = false; } return on && !list[k].sOff; };
  function hold(list, k, suit, hand, last, tr = 0) { // sounding length, in semiquavers
    const n = list[k]; if (last && n.t === 12) return 14; if (last && hand === 'r' && n.t >= 8 && n.d >= 6) return 11;
    if (suit === 'S' && hand === 'l' && !n.st) return tr <= -4 ? Math.max(n.d, 4 - n.t % 4) : Math.max(n.d, 8 - n.t % 8 - (n.t % 8 === 6 ? 0 : .3));                                // a broken chord is held under the hand
    if (suit === 'S' && n.d === 1 && slurred(list, k) && list[k + 1] && Math.abs(list[k + 1].ps[0].midi - n.ps[0].midi) > 2) return 1.9; if (slurred(list, k)) return n.d * 1.06; if (n.st) return n.d * (n.d <= 1 ? .7 : .5); return n.d * .88; }
  // one written note as it is played: grace notes are crushed in on the beat, shakes and turns are spun out, and the main note keeps the rest
  const SHAKE = { polka: .5, galop: .62 }; // semiquavers to each note of a trill, about twelve or thirteen a second
  function spin(dance, n, len, v) { const m = n.ps[n.ps.length - 1].midi, o = n.orn, w = SHAKE[dance = Music.DANCES[dance].kind], out = [], add = (t, d, midi, k) => out.push({ t, len: d, midi, vel: v * k, sub: out.length > 0 }); let t = 0; if (n.gr) { add(0, .55, n.gr.midi, .78); t = dance === 'galop' ? .5 : .42; }
    if (!o) { add(t, Math.max(.3, len - t), m, 1); } else if (o.k === 'shake') { add(t, w * .9, m, .95); add(t + w * .8, w * .9, o.up.midi, .8); add(t + w * 1.6, Math.max(.3, len - t - w * 1.6), m, 1); }
    else if (o.k === 'turn') { const at = Math.max(t + 1, n.d - 4 * w); add(t, at - t, m, 1); [o.up.midi, m, o.lo ? o.lo.midi : m - 1].forEach((x, i) => add(at + i * w, w * 1.05, x, .8)); add(at + 3 * w, Math.max(w, len - at - 3 * w), m, .86); }
    else { const tail = o.lo ? 2 : 0, room = n.d - t - w * .5, k = Math.max(3, Math.floor(room / w)), c = k - tail - ((k - tail) % 2 ? 0 : 1), u = room / (c + tail); add(t, w * .5 + u * 1.02, m, 1); for (let i = 1; i < c; i++) add(t + w * .5 + i * u, u * 1.05, i % 2 ? o.up.midi : m, .74 + .16 * i / c); if (tail) { add(t + w * .5 + c * u, u * 1.05, o.lo.midi, .84); add(t + w * .5 + (c + 1) * u, Math.max(u, len - t - w * .5 - (c + 1) * u), m, .86); } else out[out.length - 1].len = Math.max(u, len - out[out.length - 1].t); }
    return out; }
  // all that sounds from beat q (0 to 3) of a card, under the King's theme th
  const store = new Map(); function whole(dance, rank, suit, i, round, last, tr, th) { const key = [dance, rank, suit, i, round ? 1 : 0, last ? 1 : 0, tr, th].join(); let out = store.get(key); if (out) return out; out = []; const c = Music.cell(dance, rank, suit, tr, th);
    for (const [hand, list] of [['r', c.rh], ['l', c.lh]]) list.forEach((n, k) => { if (!n.ps.length) return; const v = touch(i, n, hand, round, dance, tr), long = hold(list, k, suit, hand, last, tr), top = n.ps.length - 1, until = midi => { const z = list.find((x, y) => y > k && x.t < n.t + long && x.ps.some(p => p.midi === midi)); return z ? z.t - n.t - .1 : long; }; n.ps.forEach((p, j) => { if (hand === 'r' && j === top && (n.orn || n.gr)) { for (const e of spin(dance, n, until(p.midi), v)) out.push({ ...e, t: n.t + e.t, hand, id: hand + k, full: long }); } else out.push({ t: n.t, len: until(p.midi), midi: p.midi, vel: hand === 'r' && j < top ? v * (top === 1 && Music.DANCES[dance].major ? .84 : .72) : v, hand, id: hand + k }); }); });
    // the same key is let go before it is struck again
    out.sort((a, b) => a.t - b.t); out.forEach((a, i) => { for (let j = i + 1; j < out.length && out[j].t < a.t + a.len; j++) if (out[j].midi === a.midi && out[j].t > a.t + .01) { a.len = Math.max(.12, out[j].t - a.t - .04); break; } }); store.set(key, out); return out; }
  function beat(dance, rank, suit, i, q, round, last, tr = 0, th = suit, by = 'piano') { return (by === 'quartet' ? Quartet.whole : whole)(dance, rank, suit, i, round, last, tr, th).filter(e => e.t >= q * 4 - 1e-6 && e.t < q * 4 + 4 - 1e-6).map(e => ({ ...e, t: Math.max(e.t, q * 4) })); }
  // ---- the recordings: a piano, and the players of a string quartet, each fetched when it is first wanted
  const bank = (url, size) => ({ url, size, buf: null, raw: null, state: 'idle' }), BANK = { piano: bank('piano.webm', 2044314), quartet: bank('strings.webm', typeof QUARTET_SIZE === 'undefined' ? 2e6 : QUARTET_SIZE) };
  let ctx = null, out, wet, hall, live = [], S = { onload: () => { }, noises: true, voice: 'piano' };
  const told = (B, n, done) => { if (B === BANK[S.voice]) S.onload(Math.min(99, Math.round(n / B.size * 100)), done); };
  async function load(name = S.voice) { const B = BANK[name]; if (B.state !== 'idle' && B.state !== 'failed') return; B.state = 'loading'; try { const r = await fetch(B.url); if (!r.ok) throw Error(r.status); const parts = []; let got = 0; if (r.body && r.body.getReader) { const rd = r.body.getReader(); for (; ;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; told(B, got); } B.raw = await new Blob(parts).arrayBuffer(); } else B.raw = await r.arrayBuffer(); B.state = 'raw'; decode(B); } catch (e) { B.state = 'failed'; told(B, 0, true); } }
  function decode(B) { if (B.state !== 'raw') return; const OA = window.OfflineAudioContext || window.webkitOfflineAudioContext, by = ctx || (OA ? new OA(2, 1, 48000) : null); if (!by) { told(B, 0, true); return; } B.state = 'decoding'; const no = () => { B.state = 'failed'; told(B, 0, true); }; try { const p = by.decodeAudioData(B.raw, b => { B.buf = b; B.state = 'ready'; told(B, 0, true); }, no); if (p && p.catch) p.catch(() => { }); } catch (e) { no(); } B.raw = null; }
  function wake() { // only from a press
    if (!ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false; ctx = new AC(); out = ctx.createDynamicsCompressor(); out.threshold.value = -14; out.ratio.value = 3; const g = ctx.createGain(); g.gain.value = .76; out.connect(g); g.connect(ctx.destination);
      const n = Math.floor(ctx.sampleRate * 1.5), ir = ctx.createBuffer(2, n, ctx.sampleRate); for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let lp = 0; for (let i = 0; i < n; i++) { const t = i / ctx.sampleRate, k = .2 + .6 * Math.min(1, t); lp += (Math.random() * 2 - 1 - lp) * (1 - k); d[i] = lp * Math.exp(-t * 5) * Math.min(1, t / .008); } } // a small ballroom
      const cv = ctx.createConvolver(); cv.buffer = ir; wet = ctx.createGain(); wet.gain.value = .22; wet.connect(cv); cv.connect(out); hall = ctx.createGain(); hall.gain.value = .15; hall.connect(cv); }
    if (ctx.state !== 'running') ctx.resume(); decode(BANK.piano); decode(BANK.quartet); return true; }
  const DARK = .6; // below this the softer recording plays
  function tone(midi, t, len, vel) { if (by() === 'quartet') return bow({ midi, how: 'pizz', part: midi < 55 ? 'vc' : midi < 62 ? 'va' : 'v2' }, t, 1, vel); const buf = BANK.piano.buf, v = Math.max(.12, Math.min(1, vel)), g = ctx.createGain(); let s, stop;
    if (buf) { const L = v > DARK ? 1 : 0; let z = null; for (const q of PIANO) if (q[1] === L && (!z || Math.abs(q[0] - midi) < Math.abs(z[0] - midi))) z = q; const r = 2 ** ((midi - z[0]) / 12), pre = Math.max(0, z[4] - .004); s = ctx.createBufferSource(); s.buffer = buf; s.playbackRate.value = r; g.gain.setValueAtTime((z[5] || 1) * .9 * (.12 + 1.25 * v * v + .2 * v), t); stop = Math.min(t + len + .5, t + (z[3] - pre) / r); s.start(t, z[2] + pre); }
    else { s = ctx.createOscillator(); s.type = 'triangle'; s.frequency.value = 440 * 2 ** ((midi - 69) / 12); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.3 * v, t + .006); g.gain.setTargetAtTime(.02, t + .01, .35); stop = t + len + .5; s.start(t); } // if the recording can't be read
    g.gain.setTargetAtTime(0, t + len, midi > 88 ? .2 : .06); s.stop(stop); s.connect(g); let e = g; if (ctx.createStereoPanner) { e = ctx.createStereoPanner(); e.pan.value = Math.max(-.35, Math.min(.35, (midi - 64) / 60)); g.connect(e); } e.connect(out); e.connect(wet);
    const now = ctx.currentTime; live = live.filter(x => x.end > now); live.push({ g, s, t, off: t + len, end: stop }); }
  // who plays: the quartet once its recording is here, the piano until then
  const by = () => S.voice === 'quartet' && BANK.quartet.buf ? 'quartet' : 'piano';
  // one stroke of a string section: a few players close up over the whole section, in stereo. Violins, violas, and cellos with a bass under them
  const SEAT = { v1: [-.32, 0, 1, 0], v2: [.12, 1.6, .95, 0], va: [.3, 0, 1, 3], vc: [.2, 0, 1, 6] }, KIND = { bow: 0, leg: 0, spic: 1, pizz: 2 }, last = {};
  function bow(e, t, len, vel) { const [pan, off, lvl, first] = SEAT[e.part], stroke = KIND[e.how], kind = first + stroke, v = Math.max(.12, Math.min(1.05, vel)), loud = stroke === 2 || v > .56 ? 1 : 0, want = e.midi + off;
    let near = 1e9; for (const q of STRINGS) if (q[1] === kind && q[6] === loud) near = Math.min(near, Math.abs(q[0] - want)); const Z = STRINGS.filter(q => q[1] === kind && q[6] === loud && Math.abs(q[0] - want) < near + (stroke ? 1.7 : .4)), was = last[e.part + stroke], pick = Z.length > 1 ? Z.filter(q => q !== was) : Z, z = last[e.part + stroke] = pick[(last.n = (last.n || 0) + 1) % pick.length], r = 2 ** ((e.midi - z[0]) / 12); // never the same take twice running
    const s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter(), leg = e.how === 'leg', long = stroke === 0, quick = len < .26, amp = z[5] * lvl * (.10 + .5 * v * v + .32 * v) * (leg ? .92 : 1); s.buffer = BANK.quartet.buf; s.playbackRate.value = r; f.type = 'lowpass'; f.frequency.value = Math.min(18000, 6500 + 11000 * v); f.Q.value = .3;
    const pre = leg ? quick ? .016 : .10 : .006, room = (z[3] - pre) / r, off2 = t + (long ? len : Math.max(len, stroke === 2 ? .5 : .2)), stop = Math.min(off2 + .4, t + room);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp, t + (leg ? quick ? .008 : .022 : .003)); if (off2 < stop) g.gain.setTargetAtTime(0, off2, long ? .04 : .07); s.start(t, z[2] + pre); s.stop(stop); s.connect(f); f.connect(g); let o = g; if (ctx.createStereoPanner) { o = ctx.createStereoPanner(); o.pan.value = pan; g.connect(o); } o.connect(out); if (hall) o.connect(hall); const now = ctx.currentTime; live = live.filter(x => x.end > now); live.push({ g, s, t, off: off2, end: stop }); }
  const play = (e, t, len) => e.part ? bow(e, t, len, e.vel) : tone(e.midi, t, len, e.vel);
  // ---- the table's own small noises: card on felt, a riffle, a tick, a button
  let hiss = null; const nz = () => { if (hiss) return hiss; const n = Math.floor(ctx.sampleRate * .3), b = hiss = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return b; };
  function puff(t, freq, q, len, vol, type = 'bandpass') { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = nz(); f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.setValueAtTime(vol, t); g.gain.setTargetAtTime(0, t + .002, len); s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random() * .1); s.stop(Math.min(t + .19, t + len * 7 + .02)); }
  function thump(t, f0, vol, len) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * .45, t + len); g.gain.setValueAtTime(vol, t); g.gain.setTargetAtTime(0, t + .004, len * .4); o.connect(g); g.connect(out); o.start(t); o.stop(t + len * 3); }
  // k: loudness 0..1, x: pitch or place, depending on the noise
  const FX = {
    land: (t, k, f0 = 150) => { puff(t, 2100 + Math.random() * 700, .8, .012, .34 * k); thump(t, f0, .20 * k, .05); },
    last: t => { puff(t, 1700, .7, .02, .36); thump(t, 95, .32, .09); },
    flip: t => { puff(t, 3400, 1.2, .010, .20); puff(t + .045, 2300, .9, .014, .30); thump(t + .045, 170, .14, .04); },
    riffle: (t, k) => { for (let i = 0; i < 11; i++) puff(t + i * .016 + Math.random() * .004, 2600 + i * 90, 1.4, .006, (.10 + .012 * i) * k); },
    sweep: t => puff(t, 1500, .7, .035, .10),
    tick: (t, k, n = 0) => { puff(t, 3000 + 220 * n, 3, .004, .22); if (!n) thump(t, 180, .16, .05); },
    press: t => { thump(t, 210, .26, .05); puff(t, 1200, .8, .006, .14); },
    curtain: t => puff(t, 700, .5, .07, .12, 'lowpass'),
    claps: t => { for (let i = 0; i < 74; i++) { const u = Math.random(), at = u < .25 ? .4 * Math.sqrt(u * 4) : .4 + 1.9 * (1 - Math.sqrt(1 - (u - .25) / .75)); puff(t + at, 900 + 1300 * Math.random(), 1.1, .008, (.018 + .03 * Math.random()) * Math.min(1, 1.25 - at / 2.4)); } } };
  function fx(kind, k = 1, x) { if (!ctx || !S.noises) return; const go = () => FX[kind](ctx.currentTime + .004, k, x); if (ctx.state === 'running') return go(); const at = Date.now(), p = ctx.resume(); if (p && p.then) p.then(() => { if (Date.now() - at < 400) go(); }).catch(() => { }); }
  // let go of everything. Notes still to come are taken out, sounding ones fade over s seconds
  function hush(s = .05) { if (!ctx) return; const now = ctx.currentTime; for (const x of live) try { if (x.t > now) { x.g.disconnect(); x.s.stop(now); continue; } x.g.gain.cancelScheduledValues(now); x.g.gain.setTargetAtTime(0, now, s); x.s.stop(now + s * 7); } catch (e) { } live = []; }
  // the key changes at time t: nothing from the old key rings into the new one
  function trim(t) { for (const x of live) if (x.off > t && x.t < t) try { x.g.gain.setTargetAtTime(0, t, .03); x.off = t; } catch (e) { } }
  return { ORDER, pace, touch, hold, spin, beat, load, wake, tone, play, by, hush, trim, fx, S, get ctx() { return ctx; }, get state() { return BANK[S.voice].state; }, get voices() { return live.length; } };
})();
if (typeof module !== 'undefined') module.exports = Player;
