/* The deck's music. The King calls the tune: his suit chooses one of four themes for the dance, each with its own bass and harmony,
   and the other seven cards answer, develop and close that theme. Their suits say how: broken chords, sighs, runs or skips.
   King: the idea. Queen: the answer. Jack: the idea again, higher or turned over. Ace: a close, or a question left open.
   Ten and nine: a piece of the idea, worked in steps. Eight: the idea returns at the top of the dance. Seven: home.
   Every card is two bars of 2/4, written out by hand. Durations are in semiquavers, 8 to a bar; t is a note of an eighth-note triplet, s of a semiquaver triplet.
   Marks:  .  staccato   >  accent   (  slur starts   )  slur ends   ;  a bar line   {x}  a crushed grace note before
           ~x_y  trill with x, leaving through y   %x_y  turn over x and under y   ^x  a quick shake with x  */
"use strict";
const MAJORS = typeof MAJOR !== 'undefined' ? MAJOR : require('./major.js');
const Music = (() => {
  const RANKS = ['K', 'Q', 'J', 'A', '10', '9', '8', '7'], SUITS = ['S', 'H', 'D', 'C'];
  // harmony: [bass, off-beat chord, second bass, end of the bar, symbol(s)]; the end is 0, 'lead x' (a step into the next bass), 'rest', or a second chord
  const G = { name: 'Galop', key: 'd', fifths: -1, bpm: 126, meter: '2/4', themes: {
    // a rocket of a broken chord, then two hops
    S: { harmony: {
      K: [['d3', 'f3 a3', 'a2', 0, 'i'], ['f2', 'a3 d4', 'a2', 0, 'i6']],
      Q: [['g2', 'g3 bb3', 'd3', 0, 'iv'], ['a2', 'g3 c#4', 'a2', 'lead c#3', 'V7']],
      J: [['d3', 'f3 a3', 'a2', 0, 'i'], ['bb2', 'g3 d4', 'g2', 0, 'iv6']],
      A: [['g2', 'e3 bb3', 'a2', 'g3 c#4', 'iio65 V7'], ['d3', 'f3 a3', 'd3', 'rest', 'i']],
      10: [['g3', 'bb3 d4', 'd3', 0, 'iv'], ['f3', 'a3 d4', 'd3', 0, 'i6']],
      9: [['e3', 'bb3 d4', 'g3', 0, 'iio7'], ['a2', 'g3 c#4', 'a2', 'lead c#3', 'V7']],
      8: [['d3', 'f3 a3', 'a2', 0, 'i'], ['g2', 'g3 bb3', 'd3', 0, 'iv']],
      7: [['a2', 'a3 d4', 'a2', 'g3 c#4', 'i64 V7'], ['d3', 'f3 a3', 'd2 d3', 'rest', 'i']] },
      swap: { '9S': ['g3', 'bb3 eb4', 'g3', 0, 'bII6'], '9C': ['g3', 'bb3 eb4', 'g3', 0, 'bII6'] },
      rh: {
      K: { S: '(d4 f4 a4 d5 f5:2). d5:2. ; (a4 d5 f5 a5 f5 e5 f5 d5)' },
      Q: { S: '(bb4 d5 g5 d5 bb5:2). g5:2. ; (a5 e5 c#5 e5 a4:2). r:2',
           H: '(bb4 d5 g5 bb5 d6:3 bb5) ; (bb5:2 a5:4~bb5) r:2',
           D: '(bb4 d5 g5 bb5 a5 g5 f#5 g5 ; e5 f5 e5 d#5 e5:2). r:2',
           C: '{a5}bb5:3. g5 d6:2. bb5:2. ; {g#5}a5:3. g5 e5:2. r:2' },
      J: { S: '(d4 f4 a4 d5 f5:2). a5:2. ; (g5 d5 bb4 d5 g5:2). d5:2.',
           H: '(d4 f4 a4 d5 f5:3 a5) ; (a5:2 g5:3 a5 bb5:2)',
           D: '(d4 f4 a4 d5 f5 e5 d5 f5 ; g5 a5 bb5 a5 g5 f#5 g5:2).',
           C: '{c#5}d5:3. f5 a5:2. f5:2. ; {f#5}g5:3. bb5 d6:2. bb5:2.' },
      A: { S: '(bb4 e5 g5 bb5 a5 g5 e5 c#5 ; d5 f5 a5 f5 d5:2). r:2',
           H: '(bb4 e5 g5 bb5 a5:2 c#5:2) ; (e5:2 d5:4%e5_c#5) r:2',
           D: '(bb5 a5 g5 f5 e5 d5 c#5 e5 ; d5 f5 a5 g#5 a5:2). r:2',
           C: '{a5}bb5:3. g5 e5:2. c#5:2. ; {c#5}d5:3. a4 d5:2.> r:2' },
      10: { S: '(d6 bb5 g5 bb5 d5:2). g5:2. ; (a5 f5 d5 f5 a4:2). d5:2.',
           H: '(d6 bb5 g5 bb5 d5:3 g5) ; (g5:2 f5:3 e5 d5:2)',
           D: '(d6 c#6 c6 b5 bb5 a5 g5 bb5 ; a5 g#5 g5 f#5 f5 e5 d5 f5)',
           C: '{c#6}d6:3. {a5}bb5:3. g5:2. ; {g#5}a5:3. {e5}f5:3. d5:2.' },
      9: { S: '(bb5 g5 eb5 g5 bb4:2). eb5:2. ; (c#5 e5 g5 e5 a5:2). r:2',
           H: '(bb4 e5 g5 bb5 d6:3 bb5) ; (bb5:2 a5:4~bb5_g#5) r:2',
           D: '(g5 e5 g5 bb5 a5 g5 f5 e5 ; c#5 e5 g5 g#5 a5:2). r:2',
           C: '{d5}eb5:3. g5 bb5:2. g5:2. ; {d5}e5:3. g5 a5:2. r:2' },
      8: { S: '(a4 d5 f5 a5 d6:2). a5:2. ; (bb4 d5 g5 bb5 d6:2). bb5:2.',
           H: '(a4 d5 f5 a5 d6:4~e6) ; (eb6:2 d6:3 c6 bb5:2)',
           D: '(a4 d5 f5 a5 d6 c#6 d6 a5 ; bb5 d6 c#6 d6 g5 bb5 d6 bb5)',
           C: '{c#6}d6:3. a5 f5:2. a5:2. ; {c#6}d6:3. bb5 g5:2. bb5:2.' },
      7: { S: '(a5 f5 d5 f5 e5 c#5 a4 c#5 ; d5 f5 a5 f5) [f5_a5_d6]:2.> r:2',
           H: '(a5:2 f5:2 e5:4~f5_d5 ; [f4_d5]:6) r:2',
           D: '(a5 bb5 a5 f5 e5 f5 e5 c#5 ; d4 f4 a4 d5) [f5_a5_d6]:2.> r:2',
           C: '{g#5}a5:3. f5 e5:2. c#5:2. ; {c#5}d5:3. a4 [f4_a4_d5]:2.> r:2' } } },
    // a long note, a flick, and a sigh
    H: { harmony: {
      K: [['d3', 'f3 a3', 'a2', 0, 'i'], ['g2', 'g3 bb3', 'd3', 0, 'iv']],
      Q: [['a2', 'g3 c#4', 'e3', 0, 'V7'], ['a2', 'g3 c#4', 'a2', 'lead c#3', 'V7']],
      J: [['d3', 'f3 a3', 'a2', 0, 'i'], ['bb2', 'f3 d4', 'bb2', 0, 'VI']],
      A: [['bb2', 'e3 g3', 'a2', 'g3 c#4', 'iio65 V7'], ['d3', 'f3 a3', 'd3', 'rest', 'i']],
      10: [['g2', 'bb3 d4', 'd3', 0, 'iv'], ['f2', 'a3 c4', 'c3', 0, 'III']],
      9: [['g#2', 'f3 b3', 'd3', 0, 'viio7/V'], ['a2', 'g3 c#4', 'a2', 'lead c#3', 'V7']],
      8: [['d3', 'f3 a3', 'a2', 0, 'i'], ['g2', 'bb3 eb4', 'g2', 0, 'bII6']],
      7: [['a2', 'a3 d4', 'a2', 'g3 c#4', 'i64 V7'], ['d3', 'f3 a3', 'd2 d3', 'rest', 'i']] },
      rh: {
      K: { H: '(a5:6 g#5 a5) ; (bb5:3 a5 g5:4)' },
      Q: { S: '(g5 e5 c#5 e5 g5 f#5 g5:2). ; (a5 e5 c#5 e5 a4:2). r:2',
           H: '(g5:6 f#5 g5) ; (a5:3 g5 e5:2) r:2',
           D: '(g5:4 f#5 g5 a5 bb5 ; a5 g5 f5 e5 c#5:2). r:2',
           C: 'g5:3. g5 (g5:s f#5:s g5:s) a5:2. ; {g#5}a5:2. (g5:s f5:s e5:s) c#5:2. r:2' },
      J: { S: '(a5 f5 d5 f5 a5 g#5 a5:2). ; (d6 bb5 f5 bb5 d6:2). bb5:2.',
           H: '(a5:6 g#5 a5) ; (d6:3 c6 bb5:4)',
           D: '(a5:4 g#5 a5 b5 c#6 ; d6 eb6 d6 c6 bb5 a5 bb5:2).',
           C: 'a5:3. a5 (a5:s g#5:s a5:s) f5:2. ; {c#6}d6:2. (d6:s c6:s bb5:s) f5:2. bb5:2.' },
      A: { S: '(g5 bb5 g5 e5 c#5 e5 a5 g5 ; f5 d5 a4 d5 f5:2). r:2',
           H: '(g5:3 f5 e5:4~f5_d5) ; (d5:6) r:2',
           D: '(g5:3 a5 bb5 a5 g5 e5 ; f5 e5 d5 c#5 d5:2). r:2',
           C: '{f#5}g5:2. (bb5:s a5:s g5:s) e5:2. c#5:2. ; d5:2. (d5:s e5:s c#5:s) d5:2.> r:2' },
      10: { S: '(bb5 g5 d5 g5 bb5 a5 bb5:2). ; (c6 a5 f5 a5 c6:2). a5:2.',
           H: '(bb5:6 a5 bb5) ; (c6:3 bb5 a5:4%bb5_g#5)',
           D: '(bb5:4 a5 bb5 c6 d6 ; c6 d6 c6 b5 c6 bb5 a5:2).',
           C: '{a5}bb5:3. {f#5}g5:3. d5:2. ; {b5}c6:3. {g#5}a5:3. f5:2.' },
      9: { S: '(f5 d5 b4 d5 g#5:2). b5:2. ; (a5 e5 c#5 e5 g5:2). r:2',
           H: '(f5:6 e5 f5) ; (g5:3 f5 e5:2) r:2',
           D: '(f5:4 e5 f5 g#5 b5 ; a5 bb5 a5 g#5 a5:2). r:2',
           C: 'f5:3. f5 (f5:s e5:s f5:s) d5:2. ; {d#5}e5:2. (g5:s f5:s e5:s) a5:2. r:2' },
      8: { S: '(d6 a5 f5 a5 d6 c#6 d6:2). ; (eb6 bb5 g5 bb5 eb6:2). bb5:2.',
           H: '(d6:6 c#6 d6) ; (eb6:3 d6 c6:2 bb5:2)',
           D: '(d6:4 c#6 d6 e6 f6 ; eb6 f6 eb6 d6 eb6 g5 bb5:2).',
           C: 'd6:3. d6 (d6:s c#6:s d6:s) a5:2. ; {d6}eb6:2. (eb6:s d6:s c6:s) bb5:2. eb6:2.' },
      7: { S: '(a5 f5 d5 f5 e5 g5 e5 c#5 ; d5 a4 f4 a4) [f4_a4_d5]:2.> r:2',
           H: '(a5:3 f5 e5:4~f5_d5 ; [f4_d5]:6) r:2',
           D: '(a5 bb5 a5 g#5 a5 g5 e5 c#5 ; d5 e5 d5 c#5) [f4_a4_d5]:2.> r:2',
           C: '{g#5}a5:2. (a5:s g5:s f5:s) e5:2. c#5:2. ; d5:3. d5 [f4_a4_d5]:2.> r:2' } } },
    // a slide down by half steps, and two hops
    D: { harmony: {
      K: [['d3', 'f3 a3', 'a2', 0, 'i'], ['f2', 'a3 d4', 'a2', 0, 'i6']],
      Q: [['bb2', 'g3 d4', 'g2', 0, 'iv6'], ['a2', 'g3 c#4', 'a2', 'lead c#3', 'V7']],
      J: [['d3', 'f3 a3', 'a2', 0, 'i'], ['g2', 'f3 b3', 'd3', 0, 'V7/VII']],
      A: [['e3', 'g3 bb3', 'c3', 0, 'V7/III'], ['f2', 'a3 c4', 'f2', 'rest', 'III']],
      10: [['d3', 'f#3 c4', 'a2', 0, 'V7/iv'], ['g2', 'g3 bb3', 'd3', 0, 'iv']],
      9: [['e3', 'g3 bb3', 'g2', 0, 'iio7'], ['a2', 'g3 c#4', 'a2', 'lead c#3', 'V7']],
      8: [['d3', 'f3 a3', 'a2', 0, 'i'], ['bb2', 'f3 d4', 'bb2', 0, 'VI']],
      7: [['a2', 'a3 d4', 'a2', 'g3 c#4', 'i64 V7'], ['d3', 'f3 a3', 'd2 d3', 'rest', 'i']] },
      rh: {
      K: { D: '(a5 g#5 g5 f#5 f5:2). d5:2. ; (a5 bb5 a5 g#5 a5:2). f5:2.' },
      Q: { S: '(d6 c#6 c6 b5 bb5 g5 d5 g5 ; e5 a5 c#6 a5 e5:2). r:2',
           H: '(d6:3 c#6 c6:2 bb5:2) ; (bb5:2 a5:4~bb5_g#5) r:2',
           D: '(d6 c#6 c6 b5 bb5:2). g5:2. ; (e5 f5 e5 d#5 e5:2). r:2',
           C: '{c#6}d6:3. bb5 g5:2. bb5:2. ; (a5:s g#5:s g5:s) e5:2. c#5:2. r:2' },
      J: { S: '(a5 g#5 g5 f#5 f5 a5 d6 a5 ; b5 g5 d5 g5 b5:2). d6:2.',
           H: '(a5:3 g#5 g5:2 f5:2) ; (c6:2 b5:4%c6_a#5 d6:2)',
           D: '(a5 g#5 g5 f#5 f5:2). a5:2. ; (d6 c#6 c6 b5 g5:2). f5:2.',
           C: '{g#5}a5:3. f5 d5:2. a5:2. ; (d6:s c#6:s c6:s) b5:2. g5:2. f5:2.' },
      A: { S: '(c6 b5 bb5 a5 g5 e5 c5 e5 ; f5 a5 c6 a5 f5:2). r:2',
           H: '(c6:3 b5 bb5:2 g5:2) ; (g5:2 f5:4%g5_e5) r:2',
           D: '(c6 b5 bb5 a5 g5:2). e5:2. ; (f5 g5 f5 e5 f5:2). r:2',
           C: '{b5}c6:3. bb5 g5:2. e5:2. ; (f5:s g5:s e5:s) f5:2. a5:2.> r:2' },
      10: { S: '(f#5 a5 c6 a5 d6:2). c6:2. ; (bb5 g5 d5 g5 a5 ab5 g5:2).',
           H: '(eb6:2 d6:3 c6 a5:2) ; (c6:2 bb5:3 a5 g5:2)',
           D: '(c6 b5 bb5 a5 f#5:2). a5:2. ; (bb5 a5 ab5 g5 d5:2). g5:2.',
           C: '{b5}c6:3. {g#5}a5:3. f#5:2. ; {a5}bb5:3. {f#5}g5:3. d5:2.' },
      9: { S: '(bb5 g5 e5 g5 d6:2). bb5:2. ; (a5 g#5 g5 e5 c#5:2). r:2',
           H: '(bb5:3 a5 a5:2 g5:2) ; (f5:2 e5:4~f5_d5) r:2',
           D: '(bb5 a5 ab5 g5 e5:2). g5:2. ; (a5 g#5 g5 f5 e5:2). r:2',
           C: '{a5}bb5:3. g5 e5:2. bb5:2. ; (a5:s g#5:s g5:s) e5:2. a5:2. r:2' },
      8: { S: '(a5 g#5 g5 f#5 f5 a5 d6 a5 ; f6 d6 bb5 d6 f5:2). bb5:2.',
           H: '(d6:3 c#6 d6:2 a5:2) ; (eb6:2 d6:3 c6 bb5:2)',
           D: '(d6 c#6 c6 b5 a5:2). f5:2. ; (f6 e6 eb6 d6 bb5:2). d6:2.',
           C: '{c#6}d6:3. a5 f5:2. a5:2. ; (f6:s e6:s eb6:s) d6:2. bb5:2. f5:2.' },
      7: { S: '(f5 a5 d6 a5 g5 e5 c#5 e5 ; d5 f5 a5 f5) [f5_a5_d6]:2.> r:2',
           H: '(bb5:2 a5:2 e5:4~f5_d5 ; [f4_d5]:6) r:2',
           D: '(d6 c#6 c6 b5 bb5 a5 g5 g#5 ; a5 g#5 g5 f5) [f4_a4_d5]:2.> r:2',
           C: '{c#6}d6:3. a5 (e5:s f5:s e5:s) c#5:2. ; d5:2. (f5:s e5:s c#5:s) [f4_a4_d5]:2.> r:2' } } },
    // a crushed note and a hop, like a hunting horn with a wink
    C: { harmony: {
      K: [['d3', 'f3 a3', 'a2', 0, 'i'], ['a2', 'g3 c#4', 'e3', 0, 'V7']],
      Q: [['a2', 'g3 c#4', 'e3', 0, 'V7'], ['d3', 'f3 a3', 'd3', 'lead c3', 'i']],
      J: [['bb2', 'f3 d4', 'f2', 0, 'VI'], ['g2', 'g3 bb3', 'd3', 0, 'iv']],
      A: [['bb2', 'g#3 d4', 'bb2', 0, 'Ger6'], ['a2', 'a3 c#4', 'a2', 'rest', 'V']],
      10: [['a2', 'f3 c4', 'c3', 0, 'III'], ['c3', 'e3 bb3', 'g2', 0, 'V7/III']],
      9: [['g2', 'bb3 eb4', 'g2', 0, 'bII6'], ['a2', 'g3 c#4', 'a2', 'lead c#3', 'V7']],
      8: [['d3', 'f3 a3', 'a2', 0, 'i'], ['g2', 'g3 bb3', 'd3', 0, 'iv']],
      7: [['a2', 'a3 d4', 'a2', 'g3 c#4', 'i64 V7'], ['d3', 'f3 a3', 'd2 d3', 'rest', 'i']] },
      rh: {
      K: { C: '{c#5}d5:2. (e5 f5) a5:2. f5:2. ; {d#5}e5:2. (f5 g5) e5:2. c#5:2.' },
      Q: { S: '{d#5}e5:2. (g5 bb5 a5 g5 e5 c#5 ; d5 f5 a5 f5 d5:2). r:2',
           H: '{d#5}e5:2. (bb5:2 a5:3 g5 ; g5:2 f5:4%g5_e5) r:2',
           D: '{d#5}e5:2. (f5 g5 g#5 a5 bb5 g5 ; f5 g5 a5 g#5 a5:2). r:2',
           C: '{d#5}e5:2. (f5 g5) a5:2. c#5:2. ; {e5}f5:2. (g5:s g#5:s a5:s) d5:2. r:2' },
      J: { S: '{c#5}d5:2. (f5 bb5 d6 bb5 f5 bb5 ; g5 bb5 d6 bb5 g5:2). d5:2.',
           H: '{c#5}d5:2. (d6:3 c6 bb5:2 ; a5:2 g5:3 a5 bb5:2)',
           D: '{c#5}d5:2. (e5 f5 g5 a5 bb5 a5 ; g5 a5 bb5 c6 d6 c#6 d6:2).',
           C: '{c#5}d5:2. (e5 f5) bb5:2. f5:2. ; {f#5}g5:2. (a5 bb5) d6:2. bb5:2.' },
      A: { S: '{c#5}d5:2. (f5 g#5 bb5 g#5 f5 d5 ; e5 a5 c#6 a5 e5:2). r:2',
           H: '{c#5}d5:2. (d6:3 bb5 g#5:2) ; (bb5:2 a5:4%bb5_g#5) r:2',
           D: '{c#5}d5:2. (f5 g#5 a5 bb5 g#5 f5 ; e5 f5 e5 d#5 e5:2). r:2',
           C: '{c#5}d5:2. (d5 f5) g#5:2. f5:2. ; {d#5}e5:2. (f5 d#5) e5:2.> r:2' },
      10: { S: '{e5}f5:2. (a5 c6 f5 a5 c6 a5 ; g5 bb5 e5 g5 bb5:2). g5:2.',
           H: '{e5}f5:2. (d6:2 c6:3 a5) ; (c6:2 bb5:3 a5 g5:2)',
           D: '{e5}f5:2. (g5 a5 b5 c6 d6 c6 ; bb5 a5 g5 f#5 g5 bb5 e5:2).',
           C: '{e5}f5:2. (c6:s bb5:s a5:s) c6:2. f5:2. ; {f#5}g5:2. (bb5:s a5:s g5:s) bb5:2. e5:2.' },
      9: { S: '{a5}bb5:2. (eb6 bb5 g5 bb5 eb5 g5 ; a5 e5 c#5 e5 g5:2). r:2',
           H: '{a5}bb5:2. (eb6:2 d6 c6 bb5:2) ; (bb5:2 a5:4~bb5_g#5) r:2',
           D: '{a5}bb5:2. (ab5 g5 f5 g5 ab5 bb5 ; a5 g#5 a5 bb5 a5:2). r:2',
           C: '{a5}bb5:2. (c6 d6) eb6:2. bb5:2. ; {g#5}a5:2. (g5 f5) e5:2. r:2' },
      8: { S: '{g#5}a5:2. (f5 a5 d6 a5 f5 a5 ; bb5 d6 g5 bb5 d6:2). bb5:2.',
           H: '{g#5}a5:2. (d6:3 e6 f6:2) ; (eb6:2 d6:3 c6 bb5:2)',
           D: '{g#5}a5:2. (b5 c#6 d6 e6 f6 d6 ; eb6 d6 c6 bb5 a5 bb5 g5:2).',
           C: '{g#5}a5:2. (b5 c#6) d6:2. a5:2. ; {c#6}d6:2. (c6 bb5) g5:2. bb5:2.' },
      7: { S: '{g#5}a5:2. (d6 a5 g5 e5 c#5 e5 ; d5 a4 f4 a4) [f4_a4_d5]:2.> r:2',
           H: '{g#5}a5:2. (f5:2 e5:4~f5_d5 ; [f4_d5]:6) r:2',
           D: '{g#5}a5:2. (bb5 a5 g5 f5 e5 c#5 ; d5 e5 d5 c#5) [f4_a4_d5]:2.> r:2',
           C: '{g#5}a5:2. (g5 f5) e5:2. c#5:2. ; {c#5}d5:2. (e5 c#5) [f4_a4_d5]:2.> r:2' } } } } };
  const P = { name: 'Polka', key: 'g', fifths: -2, bpm: 96, meter: '2/4', themes: {
    // a broken chord that falls and springs back, and two hops
    S: { harmony: {
      K: [['g2', 'bb3 d4', 'd3', 0, 'i'], ['g2', 'c4 eb4', 'g2', 0, 'iv64']],
      Q: [['f#2', 'a3 c4', 'd3', 0, 'V65'], ['g2', 'bb3 d4', 'g2', 'lead a2', 'i']],
      J: [['bb2', 'g3 d4', 'd3', 0, 'i6'], ['c3', 'g3 eb4', 'g2', 0, 'iv']],
      A: [['c#3', 'g3 e4', 'a2', 0, 'V65/v'], ['d3', 'f3 a3', 'd3', 'rest', 'v']],
      10: [['eb3', 'g3 c4', 'c3', 0, 'iv6'], ['d3', 'g3 bb3', 'bb2', 0, 'i64']],
      9: [['c3', 'g3 eb4', 'c3', 0, 'iv'], ['d3', 'a3 c4', 'd3', 'lead f#2', 'V7']],
      8: [['g2', 'bb3 d4', 'd3', 0, 'i'], ['c3', 'g3 eb4', 'g2', 0, 'iv']],
      7: [['d3', 'g3 bb3', 'd3', 'f#3 c4', 'i64 V7'], ['g2', 'bb3 d4', 'g2 d3', 'rest', 'i']] },
      swap: { '9S': ['c3', 'ab3 eb4', 'c3', 0, 'bII6'], '9H': ['c3', 'a3 eb4', 'c3', 0, 'iio6'], '9C': ['c3', 'ab3 eb4', 'c3', 0, 'bII6'] },
      rh: {
      K: { S: '(g5 d5 bb4 d5 g5:2). bb5:2. ; (c6 g5 eb5 g5 c6:2). g5:2.' },
      Q: { S: '(a5 f#5 d5 f#5 c6:2). a5:2. ; (bb5 g5 d5 g5 d5:2). r:2',
           H: '(a5 f#5 d5 f#5 c6:3 bb5) ; (a5:2 g5:4%a5_f#5) r:2',
           D: '(a5 bb5 a5 g#5 a5 c6 a5 f#5 ; g5 bb5 c6 c#6 d6:2). r:2',
           C: '(a5 f#5 d5 f#5) c6:2. a5:2. ; (g5:s a5:s g5:s) bb5:2. {f#5}g5:2. r:2' },
      J: { S: '(d6 bb5 g5 bb5 d6:2). g5:2. ; (c6 g5 eb5 g5 c5:2). eb5:2.',
           H: '(d6 bb5 g5 bb5 d6:3 eb6) ; (d6:2 c6:4%d6_b5 g5:2)',
           D: '(d6 eb6 d6 c#6 d6 bb5 g5 bb5 ; c6 d6 c6 b5 c6 g5 eb5:2).',
           C: '(d6 bb5 g5 bb5) d6:2. g5:2. ; (c6:s d6:s c6:s) eb6:2. {b5}c6:2. g5:2.' },
      A: { S: '(bb5 g5 e5 g5 a5:2). e5:2. ; (d5 a4 f4 a4 d5:2). r:2',
           H: '(bb5 g5 e5 g5 a5:3 g5) ; (e5:2 d5:4%e5_c#5) r:2',
           D: '(bb5 c6 bb5 a5 bb5 g5 e5 c#5 ; d5 f5 g5 g#5 a5:2). r:2',
           C: '(bb5 g5 e5 g5) a5:2. c#5:2. ; (d5:s e5:s d5:s) f5:2. {c#5}d5:2.> r:2' },
      10: { S: '(c5 eb5 g5 eb5 c6:2). g5:2. ; (bb4 d5 g5 d5 bb5:2). g5:2.',
           H: '(c5 eb5 g5 eb5 c6:3 d6) ; (c6:2 bb5:3 a5 g5:2)',
           D: '(c5 d5 eb5 e5 f5 f#5 g5 c6 ; bb5 c6 bb5 a5 bb5 g5 d5 g5)',
           C: 'c6:3. g5:3. eb5:2. ; bb5:3. g5:3. d5:2.' },
      9: { S: '(ab5 eb5 c5 eb5 ab5:2). c6:2. ; (c6 a5 f#5 a5 d5:2). r:2',
           H: '(eb5 a5 c6 a5 eb6:3 d6) ; (c6:2 a5:4~bb5_g5) r:2',
           D: '(eb5 f5 eb5 d5 eb5 g5 c6 g5 ; f#5 a5 c6 c#6 d6:2). r:2',
           C: '(ab5 eb5 c5 eb5) ab5:2. c6:2. ; (c6:s d6:s c6:s) a5:2. {e5}f#5:2. r:2' },
      8: { S: '(bb5 g5 d5 g5 d6:2). bb5:2. ; (eb6 c6 g5 c6 eb6:2). c6:2.',
           H: '(bb5 g5 d5 g5 d6:4~eb6) ; (f6:2 eb6:3 d6 c6:2)',
           D: '(bb5 c6 d6 c#6 d6 g5 bb5 d6 ; eb6 f6 eb6 d6 eb6 c6 g5 c6)',
           C: '(bb5 g5 d5 g5) d6:2. {c#6}d6:2. ; (eb6:s f6:s eb6:s) c6:2. g5:2. eb6:2.' },
      7: { S: '(g5 d5 bb4 d5 c5 d5 f#5 a5 ; g5 d5 bb4 d5) [bb4_d5_g5]:2.> r:2',
           H: '(c6:2 bb5:2 a5:4~bb5_g5 ; [bb4_g5]:6) r:2',
           D: '(bb5 c6 bb5 a5 bb5 a5 g5 f#5 ; g5 d5 bb4 d5) [bb4_d5_g5]:2.> r:2',
           C: '(bb5:s c6:s bb5:s) g5:2. (a5:s bb5:s a5:s) f#5:2. ; g5:2. (a5 f#5) [bb4_d5_g5]:2.> r:2' } } },
    // a dotted sigh: a step down, leaned on, and the same again a step lower
    H: { harmony: {
      K: [['g2', 'bb3 d4', 'd3', 0, 'i'], ['a2', 'f#3 c4', 'd3', 0, 'V43']],
      Q: [['g2', 'bb3 d4', 'bb2', 0, 'i'], ['d3', 'f#3 c4', 'd3', 0, 'V7']],
      J: [['eb3', 'g3 bb3', 'bb2', 0, 'VI'], ['c3', 'g3 eb4', 'g2', 0, 'iv']],
      A: [['f2', 'a3 eb4', 'c3', 0, 'V7/III'], ['bb2', 'f3 d4', 'bb2', 'rest', 'III']],
      10: [['g2', 'f3 b3', 'd3', 0, 'V7/iv'], ['c3', 'g3 eb4', 'g2', 0, 'iv']],
      9: [['eb3', 'g3 c#4', 'bb2', 0, 'Ger6'], ['d3', 'f#3 c4', 'd3', 'lead f#2', 'V7']],
      8: [['g2', 'bb3 d4', 'd3', 0, 'i'], ['c3', 'ab3 eb4', 'c3', 0, 'bII6']],
      7: [['d3', 'g3 bb3', 'd3', 'f#3 c4', 'i64 V7'], ['g2', 'bb3 d4', 'g2 d3', 'rest', 'i']] },
      rh: {
      K: { H: '(d6:3^eb6 c6 c6:2 bb5:2) ; (c6:3 bb5 bb5:2 a5:2)' },
      Q: { S: '(bb5:3 a5 a5 g5 d5 g5) ; (g5:3 f#5 d5:2). r:2',
           H: '(bb5:3^c6 a5 a5:2 g5:2) ; (g5:2 f#5:4%g5_e5) r:2',
           D: '(bb5:3 a5 a5 g5 f#5 g5 ; a5 bb5 c6 c#6 d6:2). r:2',
           C: '(bb5:3 a5:.5 bb5:.5 a5:2 g5:2). ; (f#5:s g5:s f#5:s) a5:2. {c#5}d5:2. r:2' },
      J: { S: '(eb6 bb5 g5 bb5 c6:2 bb5:2) ; (g5 c6 eb6 c6 b5:2 c6:2)',
           H: '(eb6:3 d6 c6:2 bb5:2) ; (g5:3 a5 b5:2 c6:2)',
           D: '(eb6:3 d6 c6 bb5 a5 bb5 ; g5 a5 bb5 b5 c6 d6 eb6 c6)',
           C: '(eb6:3 d6:.5 eb6:.5 c6:2 bb5:2). ; (g5:s a5:s b5:s) c6:2. {b5}c6:2. eb6:2.' },
      A: { S: '(eb6 c6 a5 c6 d6:2 c6:2) ; (bb5 f5 d5 f5 bb5:2). r:2',
           H: '(eb6:3 d6 c6:2 a5:2) ; (c6:2 bb5:4%c6_a5) r:2',
           D: '(eb6:3 d6 c6 bb5 a5 c6 ; bb5 c6 bb5 a5 bb5:2). r:2',
           C: '(eb6:3 d6:.5 eb6:.5) c6:2. a5:2. ; (bb5:s c6:s bb5:s) d6:2. {a5}bb5:2.> r:2' },
      10: { S: '(f5 d5 b4 d5 eb5:2 d5:2) ; (eb5 c5 g4 c5 d5:2 c5:2)',
           H: '(f5:3^g5 eb5 eb5:2 d5:2) ; (eb5:3 d5 d5:2 c5:2)',
           D: '(f5:3 eb5 eb5 d5 c#5 d5 ; eb5 f5 g5 f#5 g5 a5 b5 c6)',
           C: '{e5}f5:3. {c#5}d5:3. b4:2. ; {d5}eb5:3. {b4}c5:3. g5:2.' },
      9: { S: '(g5 eb5 c#5 eb5 bb5:2). c#6:2. ; (d6 a5 f#5 a5 d5:2). r:2',
           H: '(g5:3 a5 bb5:2 c#6:2 ; d6:3^eb6 c6 a5:2) r:2',
           D: '(g5 a5 bb5 a5 g5 a5 bb5 c#6 ; d6 c6 b5 c6 a5:2). r:2',
           C: '(g5:s a5:s g5:s) bb5:2. g5:2. c#6:2. ; (d6:s eb6:s d6:s) c6:2. {g#5}a5:2. r:2' },
      8: { S: '(d6 bb5 g5 bb5 c6:2 bb5:2) ; (eb6 c6 ab5 c6 db6:2 c6:2)',
           H: '(d6:3^eb6 c6 c6:2 bb5:2) ; (eb6:3 db6 db6:2 c6:2)',
           D: '(d6:3 c6 c6 bb5 a5 bb5 ; eb6:3 db6 db6 c6 b5 c6)',
           C: '(d6:3 c6:.5 d6:.5 c6:2 bb5:2). ; (eb6:3 db6:.5 eb6:.5 db6:2 c6:2).' },
      7: { S: '(bb5 g5 d5 g5 a5:2 f#5:2 ; g5 d5 bb4 d5) [bb4_d5_g5]:2.> r:2',
           H: '(bb5:3 a5 a5:4~bb5_g5 ; [bb4_g5]:6) r:2',
           D: '(bb5:3 a5 a5 g5 f#5 a5 ; g5 a5 g5 f#5) [bb4_d5_g5]:2.> r:2',
           C: '(bb5:3 a5:.5 bb5:.5) a5:2. f#5:2. ; (g5:s a5:s g5:s) d5:2. [bb4_d5_g5]:2.> r:2' } } },
    // a turn written out, then a spring; the bass walks down under it by half steps
    D: { harmony: {
      K: [['g3', 'bb3 d4', 'g2', 0, 'i'], ['f#3', 'a3 d4', 'd3', 0, 'V6']],
      Q: [['f3', 'bb3 d4', 'd3', 0, 'i42'], ['e3', 'g3 c4', 'c3', 0, 'IV6']],
      J: [['eb3', 'g3 bb3', 'bb2', 0, 'VI'], ['d3', 'f#3 c4', 'd3', 0, 'V7']],
      A: [['c3', 'g3 eb4', 'd3', 'f#3 c4', 'iv V7'], ['g2', 'bb3 d4', 'g2', 'rest', 'i']],
      10: [['bb2', 'f3 d4', 'f2', 0, 'III'], ['f2', 'a3 eb4', 'c3', 0, 'V7/III']],
      9: [['c#3', 'g3 bb3', 'e3', 0, 'viio7/V'], ['d3', 'f#3 c4', 'd3', 'lead f#2', 'V7']],
      8: [['g2', 'bb3 d4', 'd3', 0, 'i'], ['c3', 'g3 eb4', 'eb3', 0, 'iv']],
      7: [['d3', 'g3 bb3', 'd3', 'f#3 c4', 'i64 V7'], ['g2', 'bb3 d4', 'g2 d3', 'rest', 'i']] },
      rh: {
      K: { D: '(g5 a5 g5 f#5 g5 bb5 d6:2). ; (d6 eb6 d6 c#6 d6 a5 f#5:2).' },
      Q: { S: '(bb5 c6 bb5 a5 bb5 f5 d5 f5 ; g5 e5 c5 e5 g5:2). r:2',
           H: '(bb5:4%c6_a5 d6:3 c6) ; (d6:2 c6:4) r:2',
           D: '(d5 eb5 d5 c#5 d5 f5 bb5:2). ; (g5 a5 g5 f#5 g5 e5 c5:2).',
           C: '(bb5:s c6:s bb5:s a5:s bb5:s d6:s) f6:2. d6:2. ; (e6:s f6:s e6:s) c6:2. {f#5}g5:2. r:2' },
      J: { S: '(g5 a5 g5 f#5 g5 eb5 bb4 eb5 ; f#5 a5 c6 a5 d6:2). c6:2.',
           H: '(g5:4%a5_f#5 eb6:3 d6) ; (eb6:2 d6:4~eb6 c6:2)',
           D: '(g5 a5 g5 f#5 g5 bb5 eb6:2). ; (d6 eb6 d6 c#6 c6 a5 f#5:2).',
           C: '(g5:s a5:s g5:s f#5:s g5:s bb5:s) eb6:2. bb5:2. ; {c#6}d6:3. c6 a5:2. f#5:2.' },
      A: { S: '(eb6 c6 g5 c6 a5 f#5 d5 f#5 ; g5 d5 bb4 d5 g5:2). r:2',
           H: '(d6:2 c6:2 bb5:2 a5:2) ; (a5:2 g5:4%a5_f#5) r:2',
           D: '(eb6 f6 eb6 d6 c6 bb5 a5 f#5 ; g5 a5 g5 f#5 g5:2). r:2',
           C: '(eb6:s f6:s eb6:s) c6:2. (a5:s bb5:s a5:s) f#5:2. ; {f#5}g5:3. d5 g5:2.> r:2' },
      10: { S: '(f5 bb5 d6 bb5 f5 g5 f5 e5 ; f5 a5 c6 a5 f5 g5 f5 eb5)',
           H: '(d6:4%eb6_c#6 bb5:3 d6) ; (d6:2 c6:3 bb5 a5:2)',
           D: '(d6 eb6 d6 c#6 d6 bb5 f5 bb5 ; c6 d6 c6 b5 c6 a5 f5 a5)',
           C: '{c#6}d6:3. {a5}bb5:3. f5:2. ; {b5}c6:3. {g#5}a5:3. eb5:2.' },
      9: { S: '(bb5 g5 e5 g5 c#6:2). bb5:2. ; (a5 f#5 d5 f#5 a5:2). r:2',
           H: '(bb5:4%c6_a5 g5:3 bb5) ; (bb5:2 a5:4~bb5_g5) r:2',
           D: '(bb5 c6 bb5 a5 bb5 g5 e5 g5 ; a5 bb5 a5 g#5 a5:2). r:2',
           C: '(bb5:s c6:s bb5:s a5:s bb5:s g5:s) e5:2. g5:2. ; (a5:s bb5:s a5:s g#5:s a5:s c6:s) d6:2. r:2' },
      8: { S: '(d6 bb5 g5 bb5 d6 eb6 d6 c#6 ; eb6 c6 g5 c6 eb6:2). c6:2.',
           H: '(g5:4%a5_f#5 d6:3 eb6) ; (f6:2 eb6:3 d6 c6:2)',
           D: '(g5 a5 g5 f#5 g5 bb5 d6 bb5 ; eb6 f6 eb6 d6 eb6 c6 g5:2).',
           C: '(g5:s a5:s g5:s f#5:s g5:s bb5:s) d6:2. bb5:2. ; (eb6:s f6:s eb6:s d6:s eb6:s c6:s) g5:2. eb6:2.' },
      7: { S: '(g5 bb5 d6 bb5 a5 f#5 d5 f#5 ; g5 d5 bb4 d5) [bb4_d5_g5]:2.> r:2',
           H: '(bb5:4%c6_a5 a5:3 f#5 ; [bb4_g5]:6) r:2',
           D: '(g5 a5 g5 bb5 a5 bb5 a5 f#5 ; g5 a5 g5 f#5) [bb4_d5_g5]:2.> r:2',
           C: '(bb5:s c6:s bb5:s a5:s bb5:s d6:s) a5:2. f#5:2. ; {f#5}g5:3. d5 [bb4_d5_g5]:2.> r:2' } } },
    // a hop, three quick steps, and two more hops
    C: { harmony: {
      K: [['g2', 'bb3 d4', 'd3', 0, 'i'], ['bb2', 'g3 d4', 'd3', 0, 'i6']],
      Q: [['a2', 'f#3 c4', 'd3', 0, 'V43'], ['d3', 'f#3 c4', 'd3', 'lead f#2', 'V7']],
      J: [['g2', 'bb3 d4', 'd3', 0, 'i'], ['b2', 'f3 d4', 'g2', 0, 'V65/iv']],
      A: [['eb3', 'g3 c#4', 'bb2', 0, 'Ger6'], ['d3', 'f#3 a3', 'd3', 'rest', 'V']],
      10: [['eb3', 'g3 bb3', 'bb2', 0, 'VI'], ['ab2', 'eb3 c4', 'eb3', 0, 'bII']],
      9: [['c3', 'g3 eb4', 'a2', 0, 'iio7'], ['d3', 'f#3 c4', 'd3', 'lead f#2', 'V7']],
      8: [['g2', 'bb3 d4', 'd3', 0, 'i'], ['c3', 'g3 eb4', 'g2', 0, 'iv']],
      7: [['d3', 'g3 bb3', 'd3', 'f#3 c4', 'i64 V7'], ['g2', 'bb3 d4', 'g2 d3', 'rest', 'i']] },
      rh: {
      K: { C: 'd5:2. (d5:s e5:s f#5:s) g5:2. bb5:2. ; bb5:2. (a5:s g5:s f#5:s) g5:2. d5:2.' },
      Q: { S: 'd5:2. (f#5:s a5:s c6:s) d6:2. c6:2. ; (c6 a5 f#5 a5 d5:2). r:2',
           H: 'd5:2. (e5:s f#5:s g5:s bb5:2 a5:2) ; (c6:2 a5:4~bb5_g5) r:2',
           D: 'd5:2. (e5:s f#5:s g5:s a5 bb5 b5 c6 ; c6 bb5 a5 g#5 a5:2). r:2',
           C: 'd5:2. (f#5:s g5:s g#5:s) a5:2. c6:2. ; c6:2. (bb5:s a5:s g#5:s) a5:2. r:2' },
      J: { S: 'g5:2. (bb5 d6 g5 bb5) d6:2. ; (f6 d6 b5 d6 g5:2). b5:2.',
           H: 'd5:2. (bb5:3 a5 g5:2) ; (c6:2 b5:3 c6 d6:2)',
           D: 'd5:2. (e5 f#5 g5 a5 bb5 d6 ; f6 eb6 d6 c6 b5 a5 g5 b5)',
           C: 'd5:2. (d5:s e5:s f#5:s) g5:2. bb5:2. ; d6:2. (d6:s c6:s b5:s) g5:2. f5:2.' },
      A: { S: 'g5:2. (bb5 g5 c#5 g5) bb5:2. ; (a5 f#5 d5 f#5 a5:2).> r:2',
           H: 'g5:2. (c#6:3 bb5 g5:2) ; (bb5:2 a5:4%bb5_g#5) r:2',
           D: 'g5:2. (a5 bb5 c#6 bb5 a5 g5 ; f#5 g5 a5 g#5 a5:2). r:2',
           C: 'g5:2. (g5:s a5:s bb5:s) c#6:2. bb5:2. ; a5:2. (g5:s f#5:s e#5:s) f#5:2.> r:2' },
      10: { S: 'eb5:2. (g5 bb5 eb6 bb5) g5:2. ; (ab5 eb5 c5 eb5 ab5:2). c6:2.',
           H: 'eb5:2. (c6:2 bb5:4%c6_a5) ; (bb5:2 ab5:3 bb5 c6:2)',
           D: 'eb5:2. (f5 g5 ab5 a5 bb5 g5 ; ab5 bb5 c6 d6 eb6 d6 c6 ab5)',
           C: 'bb5:2. (bb5:s a5:s ab5:s) g5:2. eb5:2. ; ab5:2. (ab5:s bb5:s b5:s) c6:2. eb5:2.' },
      9: { S: 'a5:2. (c6 eb6 a5 c6) eb6:2. ; (d6 a5 f#5 a5 c6:2). r:2',
           H: 'a5:2. (d6:2 c6:3 a5) ; (bb5:2 a5:4~bb5_g5) r:2',
           D: 'a5:2. (b5 c6 d6 eb6 d6 c6 ; a5 bb5 c6 c#6 d6:2). r:2',
           C: 'a5:2. (c6:s d6:s eb6:s) c6:2. a5:2. ; f#5:2. (g5:s g#5:s a5:s) d6:2. r:2' },
      8: { S: 'g5:2. (bb5 d6 g5 bb5) d6:2. ; (eb6 c6 g5 c6 eb6:2). c6:2.',
           H: 'g5:2. (d6:3 eb6 d6:2) ; (f6:2 eb6:3 d6 c6:2)',
           D: 'g5:2. (a5 bb5 c6 c#6 d6 bb5 ; eb6 f6 eb6 d6 c6 bb5 a5 g5)',
           C: 'g5:2. (g5:s a5:s bb5:s) d6:2. bb5:2. ; eb6:2. (c6:s c#6:s d6:s) eb6:2. c6:2.' },
      7: { S: 'bb5:2. (d6 bb5 a5 f#5) d5:2. ; (g5 d5 bb4 d5) [bb4_d5_g5]:2.> r:2',
           H: 'g5:2. (bb5:2 a5:4~bb5_g5 ; [bb4_g5]:6) r:2',
           D: 'bb5:2. (a5 bb5 a5 g5 f#5 a5 ; g5 a5 g5 f#5) [bb4_d5_g5]:2.> r:2',
           C: 'bb5:2. (bb5:s a5:s g5:s) f#5:2. a5:2. ; g5:2. (g5:s a5:s f#5:s) [bb4_d5_g5]:2.> r:2' } } } } };
  const PC = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
  const pitch = s => { const m = /^([a-g])([#b]?)(\d)$/.exec(s); if (!m) throw Error('pitch ' + s); return { step: m[1], alt: m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0, oct: +m[3], midi: 12 * (+m[3] + 1) + PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) }; };
  const LEN = { t: 4 / 3, s: 2 / 3 }, near = (a, b) => Math.abs(a - b) < 1e-6;
  function parse(str) { // -> [{t, d, ps, st, ac, sOn, sOff, tup, orn, gr}]; rests have no ps. tup: 3 when the note is one of a triplet
    const out = []; let t = 0;
    for (const tok of str.trim().split(/\s+/)) { if (tok === ';') { if (!near(t, 8)) throw Error('bar line at ' + t + ' in ' + str); t = 8; continue; }
      const m = /^(\()?(?:\{([a-g0-9#b]+)\})?(\[?[a-g0-9#b_r]+\]?)(?::([\d.]*\d|[ts]))?([~%^][a-g0-9#b_]+)?(\))?([.>]*)$/.exec(tok); if (!m) throw Error('token ' + tok + ' in ' + str); const body = m[3].replace(/[[\]]/g, ''), d = LEN[m[4]] || (m[4] ? +m[4] : 1), near8 = Math.round(t); if (near(t, near8)) t = near8;
      out.push({ t, d, tup: LEN[m[4]] ? 3 : 0, ps: body === 'r' ? [] : body.split('_').map(pitch), gr: m[2] ? pitch(m[2]) : null, orn: m[5] ? { k: { '~': 'trill', '%': 'turn', '^': 'shake' }[m[5][0]], up: pitch(m[5].slice(1).split('_')[0]), lo: m[5].includes('_') ? pitch(m[5].split('_')[1]) : null } : null, st: m[7].includes('.'), ac: m[7].includes('>'), sOn: !!m[1], sOff: !!m[6] }); t += d; }
    if (!near(t, 16)) throw Error('length ' + t + ' in ' + str); return out; }
  function left(D, T, rank, suit) {
    const out = []; (T.harmony[rank]).forEach((h, b) => { const [bass, ch, b2, end] = !b && T.swap && T.swap[rank + suit] || h, at = b * 8, C = ch.split(' ').map(pitch), n = (t, d, ps, x = {}) => out.push({ t: at + t, d, ps, st: false, ac: false, sOn: false, sOff: false, bass: ps.length === 1 && ps[0].midi < 60 && (t === 0 || t === 4 && ps[0] === B2[0] || t === 6 && !!end && ps === last), ...x });
      const split = end && !/^(lead|rest)/.test(end), E = split ? end.split(' ').map(pitch) : C, last = end === 'rest' ? null : end && end.startsWith('lead') ? [pitch(end.slice(5))] : E, B2 = b2.split(' ').map(pitch);
      if (end === 'rest') { n(0, 2, [pitch(bass)], { st: true }); n(2, 2, C, { st: true }); n(4, 2, B2, { st: true, ac: rank === '7' }); n(6, 2, []); return; }
      if (suit === 'S' && !split) { n(0, 2, [pitch(bass)], { sOn: true }); n(2, 2, [C[0]]); n(4, 2, [C[1]], { sOff: !!end }); n(6, 2, end ? last : [C[0]], { sOff: !end }); return; }          // broken chord
      if (suit === 'H' && !split) { n(0, 2, [pitch(bass)]); n(2, 2, C, { st: true }); n(4, 2, C, { st: true }); n(6, 2, last, { st: !end }); return; }                        // one bass, three soft chords
      if (suit === 'C' && D.kind === 'polka' && !end) { n(0, 2, [pitch(bass)], { st: true }); n(2, 2, C, { st: true }); n(4, 2, C, { st: true }); n(6, 2, []); return; }                 // the polka's hop
      n(0, 2, [pitch(bass)], { st: true }); n(2, 2, C, { st: true }); n(4, 2, B2, { st: true }); n(6, 2, last, { st: !(end && !split) }); });
    return out; }
  G.kind = 'galop'; P.kind = 'polka'; // a dance in the major goes by its name and a plus
  const DANCES = { galop: G, polka: P, 'galop+': { ...G, major: true, themes: MAJORS.galop }, 'polka+': { ...P, major: true, themes: MAJORS.polka } }, cache = {};
  // a long note that leans on the harmony before it steps into it is played with weight
  function lean(rh, lh) { rh.forEach((n, i) => { if (!n.ps.length || n.d < 1.9 || n.st || n.t % 4) return; const half = n.t - n.t % 4, pcs = new Set(lh.filter(x => x.t >= half && x.t < half + 4 || x.t >= n.t - n.t % 8 && x.t < half).flatMap(x => x.ps.map(p => p.midi % 12))), b = rh[i + 1], p = n.ps[n.ps.length - 1].midi; if (b && b.ps.length && !pcs.has(p % 12) && Math.abs(b.ps[b.ps.length - 1].midi - p) < 3 && b.ps[b.ps.length - 1].midi !== p) { n.lean = 1; b.eased = 1; } }); return rh; }
  // moving the whole dance by n semitones: by letter as well as by pitch, so an F sharp stays a leading note in every key
  const KEYS = [['c', 0, -3], ['c', 1, 4], ['d', 0, -1], ['e', -1, -6], ['e', 0, 1], ['f', 0, -4], ['f', 1, 3], ['g', 0, -2], ['g', 1, 5], ['a', 0, 0], ['b', -1, -5], ['b', 0, 2]], MKEYS = [['c', 0, 0], ['d', -1, -5], ['d', 0, 2], ['e', -1, -3], ['e', 0, 4], ['f', 0, -1], ['f', 1, 6], ['g', 0, 1], ['a', -1, -4], ['a', 0, 3], ['b', -1, -2], ['b', 0, 5]], LET = 'cdefgab', WHITE = [0, 2, 4, 5, 7, 9, 11];
  const keyOf = (dance, n) => { const D = DANCES[dance], [step, alt, fifths] = (D.major ? MKEYS : KEYS)[((PC[D.key] + n) % 12 + 12) % 12]; return { step, alt, fifths, name: step.toUpperCase() + (alt > 0 ? '♯' : alt < 0 ? '♭' : '') + (D.major ? ' major' : ' minor') }; };
  function shift(p, dance, n) { if (!n) return p; const k = keyOf(dance, n), from = DANCES[dance].key; let up = LET.indexOf(k.step) - LET.indexOf(from); const semis = WHITE[LET.indexOf(k.step)] + k.alt - PC[from]; up += 7 * Math.round((n - semis) / 12); const d = p.oct * 7 + LET.indexOf(p.step) + up, li = ((d % 7) + 7) % 7, oct = Math.floor(d / 7), midi = p.midi + n; return { step: LET[li], oct, alt: midi - 12 * (oct + 1) - WHITE[li], midi }; }
  // the cards of one dance under one theme (the King's suit). The King himself only knows his own
  function cell(dance, rank, suit, n = 0, th = suit) { if (rank === 'K') th = suit; const k = dance + rank + suit + n + th; if (cache[k]) return cache[k]; if (!n) { const D = DANCES[dance], T = D.themes[th], lh = left(D, T, rank, suit); return cache[k] = { rh: lean(parse(T.rh[rank][suit]), lh), lh }; }
    const c = cell(dance, rank, suit, 0, th), low = DANCES[dance].kind === 'galop' && n > 3, sh = p => p && shift(p, dance, n), mv = L => L.map(x => ({ ...x, gr: sh(x.gr), orn: x.orn ? { k: x.orn.k, up: sh(x.orn.up), lo: sh(x.orn.lo) } : null, ps: x.ps.map(p => { const q = shift(p, dance, n); return low && x.bass && p.midi >= 48 ? { ...q, oct: q.oct - 1, midi: q.midi - 12 } : q; }) })); return cache[k] = { rh: mv(c.rh), lh: mv(c.lh) }; }
  const symbols = (dance, rank, suit, th = suit) => { const T = DANCES[dance].themes[rank === 'K' ? suit : th]; return T.harmony[rank].map((h, b) => (!b && T.swap && T.swap[rank + suit] || h)[4]); };
  // a hand is eight suits, 0 to 3, in rank order; its number is those digits read in base four, plus one
  const number = hand => hand.reduce((a, s) => a * 4 + s, 0) + 1;
  const fromNumber = n => { let k = Math.max(1, Math.min(65536, Math.round(n) || 1)) - 1; const h = []; for (let i = 0; i < 8; i++) { h.unshift(k % 4); k = Math.floor(k / 4); } return h; };
  return { RANKS, SUITS, DANCES, keyOf, cell, symbols, number, fromNumber };
})();
if (typeof module !== 'undefined') module.exports = Music;
