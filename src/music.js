/* The deck's music. The King calls the tune: his suit chooses one of four themes for the dance, each with its own bass and harmony,
   and the other seven cards answer, develop and close that theme. Their suits say how: broken chords, sighs, runs or skips.
   King: the idea, up in one bar, down in the next onto a note that wants to resolve. Queen: the answer, and a breath. Jack: the idea again, over another chord. Ace: the first true close.
   Ten and nine: a piece of the idea, worked in steps. Eight: the idea returns at the top of the dance. Seven: home.
   Every card is two bars of 2/4, written out by hand. Durations are in semiquavers, 8 to a bar; t is a note of an eighth-note triplet, s of a semiquaver triplet.
   Marks:  .  staccato   >  accent   (  slur starts   )  slur ends   ;  a bar line   {x}  a crushed grace note before
           ~x_y  trill with x, leaving through y   %x_y  turn over x and under y   ^x  a quick shake with x  */
"use strict";
if (typeof THEMES === 'undefined') globalThis.THEMES = require('./themes.js');
const Music = (() => {
  const RANKS = ['K', 'Q', 'J', 'A', '10', '9', '8', '7'], SUITS = ['S', 'H', 'D', 'C'];
  // harmony: [bass, off-beat chord, second bass, end of the bar, symbol(s)]; the end is 0, 'lead x' (a step into the next bass), 'rest', or a second chord
  // home: how far the dance sits from the key it is written in, in half steps. Galops are at home in C sharp minor, polkas in G sharp minor
  const G = { name: 'Galop', key: 'd', home: -1, fifths: -1, bpm: 126, meter: '2/4', themes: THEMES.galop };
  const P = { name: 'Polka', key: 'g', home: 1, fifths: -2, bpm: 96, meter: '2/4', themes: {
    // a broken chord that falls and springs up over its own head, then drops onto the leading note; the bass climbs by half steps under it until the Ace lets go
    S: { harmony: {
      K: [['g2', 'bb3 d4', 'd3', 0, 'i'], ['a2', 'f#3 eb4', 'c3', 0, 'viio65']],
      Q: [['bb2', 'g3 d4', 'd3', 0, 'i6'], ['b2', 'f3 d4', 'g2', 'lead b2', 'V65/iv']],
      J: [['c3', 'g3 eb4', 'g2', 0, 'iv'], ['c#3', 'g3 bb3', 'e3', 0, 'viio7/V']],
      A: [['d3', 'g3 bb3', 'd3', 'f#3 c4', 'i64 V7'], ['g2', 'bb3 d4', 'g2', 'rest', 'i']],
      10: [['bb2', 'f3 d4', 'f2', 0, 'III'], ['f2', 'a3 eb4', 'c3', 0, 'V7/III']],
      9: [['c#3', 'g3 bb3', 'e3', 0, 'viio7/V'], ['d3', 'f#3 c4', 'd3', 'lead f#2', 'V7']],
      8: [['g2', 'bb3 d4', 'd3', 0, 'i'], ['c3', 'g3 eb4', 'g2', 0, 'iv']],
      7: [['d3', 'g3 bb3', 'd3', 'f#3 c4', 'i64 V7'], ['g2', 'bb3 d4', 'g2 d3', 'rest', 'i']] },
      rh: {
      K: { S: '(g5 d5 bb4 d5 g5 bb5 d6:2). ; (eb6 c6 a5 c6 eb6:2). f#5:2.' },
      Q: { S: '(bb5 g5 d5 g5 bb5:2). d6:2. ; (f6 d6 b5 d6 b5:2). r:2',
           H: '(bb5 g5 d5 g5 d6:3 bb5) ; (f6:3^g6 d6 b5:2). r:2',
           D: '(bb5 c6 bb5 a5 bb5 c6 d6:2). ; (f6 eb6 d6 c6 b5:2). r:2',
           C: '(bb5 g5 d5 g5) bb5:2. d6:2. ; (f6:s g6:s f6:s) d6:2. b5:2.> r:2' },
      J: { S: '(g5 eb5 c5 eb5 g5 c6 eb6:2). ; (e6 c#6 bb5 c#6 e6:2). g5:2.',
           H: '(g5 eb5 c5 eb5 eb6:3 c6) ; (e6:3^f6 c#6 bb5:2 g5:2)',
           D: '(g5 eb5 c5 eb5 g5 c6 eb6 c6 ; e6 f6 e6 d6 c#6 bb5 g5:2).',
           C: '(g5 eb5 c5 eb5) g5:2. eb6:2. ; (e6:s f6:s e6:s) c#6:2. bb5:2. g5:2.' },
      A: { S: '(g6 d6 bb5 d6 c6 a5 f#5 a5 ; g5 d5 bb4 d5 g5:2). r:2',
           H: '(g6:3 d6 c6:3 a5) ; (a5:2 g5:4) r:2',
           D: '(g6 f#6 g6 d6 c6 bb5 a5 f#5 ; g5 a5 g5 f#5 g5:2). r:2',
           C: '{f#6}g6:2. d6:2. (c6:s d6:s c6:s) a5:2. ; {f#5}g5:2. d5:2. g5:2.> r:2' },
      10: { S: '(f5 d5 bb4 d5 f5:2). bb5:2. ; (a5 f5 c5 f5 eb6:2). c6:2.',
           H: '(f5 d5 bb4 d5 bb5:3 f5) ; (a5 f5 c5 f5 eb6:2 c6:2)',
           D: '(f5 g5 f5 e5 d5 f5 bb5:2). ; (a5 bb5 a5 g#5 a5 c6 eb6:2).',
           C: '(f5 d5 bb4 d5) f5:2. {a5}bb5:2. ; (a5:s bb5:s a5:s) f5:2. eb6:2. c6:2.' },
      9: { S: '(e6 c#6 bb5 c#6 g5 bb5 c#6 e6 ; eb6 c6 a5 c6 a5:2). r:2',
           H: '(e6 c#6 bb5 c#6 g5:3 bb5) ; (bb5:2 a5:4) r:2',
           D: '(e6 f6 e6 d#6 e6 c#6 bb5 g5 ; f#5 a5 bb5 c6 a5:2). r:2',
           C: '(e6 c#6 bb5 c#6) bb5:2. e6:2. ; (eb6:s f6:s eb6:s) c6:2. a5:2. r:2' },
      8: { S: '(g5 d5 bb4 d5 g5 bb5 d6:2). ; (g6 eb6 c6 eb6 g6:2). c6:2.',
           H: '(g5 d5 bb4 d5 d6:3 bb5) ; (g6:3 eb6 c6:2 g5:2)',
           D: '(g5 d5 bb4 d5 g5 bb5 d6 bb5 ; g6 f6 eb6 d6 eb6 d6 c6:2).',
           C: '(g5 d5 bb4 d5) g5:2. d6:2. ; {f#6}g6:2. eb6:2. (c6:s d6:s c6:s) g5:2.' },
      7: { S: '(bb5 g5 d5 g5 a5 f#5 d5 f#5 ; g5 d5 bb4 d5) [bb4_d5_g5]:2.> r:2',
           H: '(c6:2 bb5:2 a5:4~bb5_g5 ; [bb4_g5]:6) r:2',
           D: '(bb5 c6 bb5 a5 bb5 a5 g5 f#5 ; g5 d5 bb4 d5) [bb4_d5_g5]:2.> r:2',
           C: '(bb5:s c6:s bb5:s) g5:2. (a5:s bb5:s a5:s) f#5:2. ; g5:2. (a5 f#5) [bb4_d5_g5]:2.> r:2' } } },
    // a dotted sigh: it leans up out of the leading note, climbs, and sighs back down. In the ten and nine the lean climbs in three steps before it lets go
    H: { harmony: {
      K: [['g2', 'bb3 d4', 'd3', 0, 'i'], ['a2', 'f#3 eb4', 'c3', 0, 'viio65']],
      Q: [['bb2', 'g3 d4', 'd3', 0, 'i6'], ['d3', 'f#3 c4', 'd3', 'lead c3', 'V7']],
      J: [['b2', 'f3 d4', 'g2', 0, 'V65/iv'], ['c3', 'g3 eb4', 'g2', 0, 'iv']],
      A: [['d3', 'g3 bb3', 'd3', 'f#3 c4', 'i64 V7'], ['g2', 'bb3 d4', 'g2', 'rest', 'i']],
      10: [['bb2', 'f3 d4', 'f2', 0, 'III'], ['f2', 'a3 eb4', 'c3', 0, 'V7/III']],
      9: [['eb3', 'g3 c#4', 'bb2', 0, 'Ger6'], ['d3', 'f#3 c4', 'd3', 'lead f#2', 'V7']],
      8: [['g2', 'bb3 d4', 'd3', 0, 'i'], ['c3', 'g3 eb4', 'g2', 0, 'iv']],
      7: [['d3', 'g3 bb3', 'd3', 'f#3 c4', 'i64 V7'], ['g2', 'bb3 d4', 'g2 d3', 'rest', 'i']] },
      rh: {
      K: { H: '(f#5:3 g5 bb5:2 d6:2) ; (eb6:3^f6 d6 c6:2 f#5:2)' },
      Q: { S: '(bb5 a5 bb5 g5 d6 c#6 d6 bb5 ; eb6 c6 a5 c6 d6:2). r:2',
           H: '(a5:2 bb5:2 c#6:2 d6:2) ; (eb6:2 d6:4) r:2',
           D: '(bb5 c6 bb5 a5 g5 bb5 d6:2). ; (eb6 f6 eb6 c#6 d6:2). r:2',
           C: '{a5}bb5:3. {c#6}d6:3. bb5:2. ; (eb6:s f6:s eb6:s) c6:2. {c#6}d6:2.> r:2' },
      J: { S: '(f#5:3 g5 b5 g5 d6:2) ; (f6:3 eb6 c6 g5 c6:2).',
           H: '(f#5:3 g5 b5:2 d6:2) ; (f6:3^g6 eb6 d6:2 c6:2)',
           D: '(f#5:3 g5 a5 b5 c6 d6 ; f6:3 eb6 d6 eb6 c6:2).',
           C: '(f#5:3 g5) b5:2. d6:2. ; (f6:3 eb6) g5:2. {b5}c6:2.' },
      A: { S: '(bb5 d6 g6 d6 c6 a5 f#5 a5 ; g5 d5 bb4 d5 g5:2). r:2',
           H: '(bb5:3^c6 a5 a5:2 f#5:2) ; (a5:2 g5:4) r:2',
           D: '(bb5 c6 d6 bb5 c6 bb5 a5 f#5 ; g5 a5 g5 f#5 g5:2). r:2',
           C: '(bb5:s c6:s bb5:s) g5:2. (a5:s bb5:s a5:s) f#5:2. ; {f#5}g5:2. d5:2. g5:2.> r:2' },
      10: { S: '(e5:3 f5 bb5 f5 d6:2) ; (g#5:3 a5 c6 a5 eb6:2).',
           H: '(e5:3 f5 bb5:2 d6:2) ; (g#5:3 a5 c6:2 eb6:2)',
           D: '(e5:3 f5 g5 a5 bb5 d6 ; g#5:3 a5 bb5 c6 eb6:2).',
           C: '{e5}f5:3. {a5}bb5:3. d6:2. ; {g#5}a5:3. {b5}c6:3. eb6:2.' },
      9: { S: '(a5:3 bb5 c#6 bb5 eb6:2) ; (eb6:2 d6 c6 a5:2). r:2',
           H: '(a5:3 bb5 c#6:2 eb6:2) ; (d6:3^eb6 c6 a5:2). r:2',
           D: '(a5:3 bb5 a5 bb5 c#6 eb6 ; d6 c6 b5 c6 a5:2). r:2',
           C: '(a5:3 bb5) c#6:2. eb6:2. ; (d6:s eb6:s d6:s) c6:2. a5:2. r:2' },
      8: { S: '(f#5:3 g5 bb5 g5 d6:2) ; (g6:3 eb6 c6 g5 c6:2).',
           H: '(f#5:3 g5 bb5:2 d6:2) ; (g6:3 f6 eb6:2 c6:2)',
           D: '(f#5:3 g5 a5 bb5 c6 d6 ; g6:3 f6 eb6 d6 c6:2).',
           C: '(f#5:3 g5) bb5:2. d6:2. ; {f#6}g6:3. eb6 c6:2. {b5}c6:2.' },
      7: { S: '(bb5 g5 d5 g5 a5:2 f#5:2 ; g5 d5 bb4 d5) [bb4_d5_g5]:2.> r:2',
           H: '(bb5:3^c6 a5 a5:2 f#5:2 ; [bb4_g5]:6) r:2',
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
    // a quick triplet that dips and hops. Every card grows out of that triplet, each suit in its own way: clubs hop with it as the King does, spades open it into broken chords that rise and fall,
    // diamonds let it turn and run on, hearts play his tune and lean on the top note, then trill on the way down
    C: { harmony: {
      K: [['g2', 'bb3 d4', 'd3', 0, 'i'], ['c3', 'f#3 a3', 'd3', 0, 'V42']],
      Q: [['bb2', 'g3 d4', 'd3', 0, 'i65'], ['d3', 'f#3 c4', 'd3', 'lead c3', 'V7']],
      J: [['b2', 'f3 d4', 'g2', 0, 'V65/iv'], ['c3', 'g3 eb4', 'g2', 0, 'iv']],
      A: [['d3', 'g3 bb3', 'd3', 'f#3 c4', 'i64 V7'], ['g2', 'bb3 d4', 'g2', 'rest', 'i']],
      10: [['eb3', 'g3 bb3', 'bb2', 0, 'VI'], ['ab2', 'eb3 c4', 'eb3', 0, 'bII']],
      9: [['a2', 'g3 c#4', 'e3', 0, 'V7/V'], ['d3', 'f#3 c4', 'd3', 'lead f#2', 'V7']],
      8: [['g2', 'bb3 d4', 'd3', 0, 'i'], ['c3', 'g3 eb4', 'g2', 0, 'iv']],
      7: [['d3', 'g3 bb3', 'd3', 'f#3 c4', 'i64 V7'], ['g2', 'bb3 d4', 'g2 d3', 'rest', 'i']] },
      rh: {
      K: { C: '(g5:s f#5:s g5:s) bb5:2. (bb5:s a5:s bb5:s) d6:2. ; (eb6:s d6:s eb6:s) c6:2. {g#5}a5:2. f#5:2.' },
      Q: { S: '(bb5:s d6:s f6:s) d6:2. (f6:s d6:s bb5:s) g5:2. ; (a5:s c6:s eb6:s) c6:2. a5:2. r:2',
           H: '(bb5:s a5:s bb5:s) d6:2. (d6:s c#6:s d6:s g6 f6) ; (eb6:3~f6_d6 c6 a5:2). r:2',
           D: '(bb5:s a5:s bb5:s c6:s d6:s eb6:s) f6:2. d6:2. ; (eb6:s f6:s eb6:s d6:s c6:s bb5:s) a5:2. r:2',
           C: '(bb5:s a5:s bb5:s) d6:2. (d6:s c#6:s d6:s) f6:2. ; (eb6:s d6:s eb6:s) c6:2. {g#5}a5:2. r:2' },
      J: { S: '(g5:s b5:s d6:s) f6:2. (d6:s b5:s g5:s) d5:2. ; (eb5:s g5:s c6:s) eb6:2. c6:2. g5:2.',
           H: '(g5:s f#5:s g5:s) b5:2. (b5:s a5:s b5:s eb6 d6) ; (f6:2 eb6:4~f6_d6 c6:2)',
           D: '(g5:s f#5:s g5:s a5:s b5:s c6:s) d6:2. b5:2. ; (f6:s e6:s f6:s eb6:s d6:s eb6:s) c6:2. g5:2.',
           C: '(g5:s f#5:s g5:s) b5:2. (b5:s a5:s b5:s) d6:2. ; (f6:s e6:s f6:s) eb6:2. {b5}c6:2. g5:2.' },
      A: { S: '(bb5:s d6:s g6:s) d6:2. (c6:s a5:s f#5:s) a5:2. ; (g5:s bb5:s d6:s) bb5:2. g5:2.> r:2',
           H: '(bb5:s a5:s bb5:s a5 g5) (a5:s g#5:s a5:s g5 f#5) ; (a5:2 g5:4) r:2',
           D: '(bb5:s a5:s bb5:s c6:s d6:s bb5:s) c6:2. a5:2. ; (g5:s f#5:s g5:s a5:s bb5:s a5:s) g5:2. r:2',
           C: '(bb5:s a5:s bb5:s) g5:2. {b5}c6:2. f#5:2. ; (g5:s f#5:s g5:s) d5:2. g5:2.> r:2' },
      10: { S: '(bb5:s g5:s eb5:s) g5:2. (eb5:s g5:s bb5:s) eb6:2. ; (c6:s ab5:s eb5:s) ab5:2. (eb5:s ab5:s c6:s) eb6:2.',
           H: '(bb5:s a5:s bb5:s) g5:2. (bb5:s a5:s bb5:s f6 eb6) ; (c6:s b5:s c6:s) ab5:2. (c6:s b5:s c6:s f6 eb6)',
           D: '(bb5:s a5:s bb5:s ab5:s g5:s ab5:s) bb5:2. eb6:2. ; (c6:s b5:s c6:s bb5:s ab5:s bb5:s) c6:2. eb6:2.',
           C: '(bb5:s a5:s bb5:s) g5:2. bb5:2. eb6:2. ; (c6:s b5:s c6:s) ab5:2. c6:2. eb6:2.' },
      9: { S: '(c#6:s a5:s g5:s) a5:2. (g5:s a5:s c#6:s) e6:2. ; (eb6:s c6:s a5:s) c6:2. a5:2. r:2',
           H: '(c#6:s b5:s c#6:s) a5:2. (c#6:s b5:s c#6:s f6 e6) ; (f6:2 eb6 c6 a5:2). r:2',
           D: '(c#6:s b5:s c#6:s b5:s a5:s b5:s) c#6:2. e6:2. ; (eb6:s d6:s eb6:s d6:s c6:s bb5:s) a5:2. r:2',
           C: '(c#6:s b5:s c#6:s) a5:2. c#6:2. e6:2. ; (eb6:s d6:s eb6:s) c6:2. a5:2. r:2' },
      8: { S: '(g5:s bb5:s d6:s) g6:2. (d6:s bb5:s g5:s) d5:2. ; (eb5:s g5:s c6:s) g6:2. eb6:2. c6:2.',
           H: '(g5:s f#5:s g5:s) bb5:2. (bb5:s a5:s bb5:s eb6 d6) ; (g6:2 eb6:4~f6_d6 c6:2)',
           D: '(g5:s f#5:s g5:s a5:s bb5:s c6:s d6:s eb6:s f6:s) g6:2. ; (eb6:s d6:s eb6:s f6:s eb6:s d6:s) c6:2. g5:2.',
           C: '(g5:s f#5:s g5:s) bb5:2. (bb5:s a5:s bb5:s) d6:2. ; (g6:s f#6:s g6:s) eb6:2. {b5}c6:2. g5:2.' },
      7: { S: '(bb5:s g5:s d5:s) g5:2. (a5:s f#5:s d5:s) f#5:2. ; (g5:s d5:s bb4:s) d5:2. [bb4_d5_g5]:2.> r:2',
           H: '(bb5:s a5:s bb5:s a5 g5 a5:4~bb5_g5 ; [bb4_g5]:6) r:2',
           D: '(bb5:s a5:s bb5:s g5:s a5:s bb5:s) a5:2. f#5:2. ; (g5:s f#5:s g5:s a5:s g5:s f#5:s) [bb4_d5_g5]:2.> r:2',
           C: '(bb5:s a5:s bb5:s) g5:2. (a5:s g5:s a5:s) f#5:2. ; (g5:s f#5:s g5:s) d5:2. [bb4_d5_g5]:2.> r:2' } } } } };
  const PC = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
  const pitch = s => { const m = /^([a-g])([#b]?)(\d)$/.exec(s); if (!m) throw Error('pitch ' + s); return { step: m[1], alt: m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0, oct: +m[3], midi: 12 * (+m[3] + 1) + PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) }; };
  const LEN = { t: 4 / 3, s: 2 / 3 }, near = (a, b) => Math.abs(a - b) < 1e-6;
  function parse(str) { // -> [{t, d, ps, st, ac, sOn, sOff, tup, orn, gr}]; rests have no ps. tup: 3 when the note is one of a triplet
    const out = []; let t = 0;
    for (const tok of str.trim().split(/\s+/)) { if (tok === ';') { if (!near(t, 8)) throw Error('bar line at ' + t + ' in ' + str); t = 8; continue; }
      const m = /^(\()?(?:\{([a-g0-9#b]+)\})?(\[?[a-g0-9#b_r]+\]?)(?::([\d.]*\d|[ts]))?([~%^][a-g0-9#b_]+)?(\))?([.>]*)$/.exec(tok); if (!m) throw Error('token ' + tok + ' in ' + str); const body = m[3].replace(/[[\]]/g, ''), d = LEN[m[4]] || (m[4] ? +m[4] : 1), near8 = Math.round(t); if (near(t, near8)) t = near8;
      out.push({ t, d, tup: LEN[m[4]] ? 3 : 0, ps: body === 'r' ? [] : body.split('_').map(pitch), gr: m[2] ? pitch(m[2]) : null, orn: m[5] ? { k: { '~': 'trill', '%': 'turn', '^': 'shake' }[m[5][0]], up: pitch(m[5].slice(1).split('_')[0]), lo: m[5].includes('_') ? pitch(m[5].split('_')[1]) : null } : null, st: m[7].includes('.'), ac: m[7].includes('>'), sOn: !!m[1], sOff: !!m[6] }); t += d; }
    if (!near(t, 16)) throw Error('length ' + t + ' in ' + str); return out; }
  function left(D, T, rank, card) { // a galop's accompaniment is the King's, a polka's is the card's
    const suit = T.feel || card, out = []; (T.harmony[rank]).forEach((h, b) => { const [bass, ch, b2, end] = !b && T.swap && T.swap[rank + card] || h, at = b * 8, C = ch.split(' ').map(pitch), n = (t, d, ps, x = {}) => out.push({ t: at + t, d, ps, st: false, ac: false, sOn: false, sOff: false, bass: ps.length === 1 && ps[0].midi < 60 && (t === 0 || t === 4 && ps[0] === B2[0] || t === 6 && !!end && ps === last), ...x });
      const split = end && !/^(lead|rest)/.test(end), E = split ? end.split(' ').map(pitch) : C, last = end === 'rest' ? null : end && end.startsWith('lead') ? [pitch(end.slice(5))] : E, B2 = b2.split(' ').map(pitch);
      if (end === 'rest') { n(0, 2, [pitch(bass)], { st: true }); n(2, 2, C, { st: true }); n(4, 2, B2, { st: true, ac: rank === '7' }); n(6, 2, []); return; }
      if (suit === 'S' && !split) { n(0, 2, [pitch(bass)], { sOn: true }); n(2, 2, [C[0]]); n(4, 2, [C[1]], { sOff: !!end }); n(6, 2, end ? last : [C[0]], { sOff: !end }); return; }          // broken chord
      if (suit === 'H' && !split) { n(0, 2, [pitch(bass)]); n(2, 2, C, { st: true }); n(4, 2, C, { st: true }); n(6, 2, last, { st: !end }); return; }                        // one bass, three soft chords
      if (suit === 'C' && D.kind === 'polka' && !end) { n(0, 2, [pitch(bass)], { st: true }); n(2, 2, C, { st: true }); n(4, 2, C, { st: true }); n(6, 2, []); return; }                 // the polka's hop
      n(0, 2, [pitch(bass)], { st: true }); n(2, 2, C, { st: true }); n(4, 2, B2, { st: true }); n(6, 2, last, { st: !(end && !split) }); });
    return out; }
  G.kind = 'galop'; P.kind = 'polka';
  const DANCES = { galop: G, polka: P }, cache = {};
  // a long note that leans on the harmony before it steps into it is played with weight, and so is a short one that sighs at the end of a quick triplet
  const top1 = n => n.ps.length ? n.ps[n.ps.length - 1].midi : 0;
  function lean(rh, lh) { rh.forEach((n, i) => { const sigh = n.d === 1 && n.t % 4 === 2 && i && rh[i - 1].tup && rh[i - 1].d < 1 && rh[i + 1] && rh[i + 1].d === 1 && top1(rh[i + 1]) < top1(n); if (!n.ps.length || !sigh && (n.d < 1.9 || n.st || n.t % 4)) return; const half = n.t - n.t % 4, pcs = new Set(lh.filter(x => x.t >= half && x.t < half + 4 || x.t >= n.t - n.t % 8 && x.t < half).flatMap(x => x.ps.map(p => p.midi % 12))), b = rh[i + 1], p = n.ps[n.ps.length - 1].midi; if (b && b.ps.length && !pcs.has(p % 12) && Math.abs(b.ps[b.ps.length - 1].midi - p) < 3 && b.ps[b.ps.length - 1].midi !== p) { n.lean = 1; b.eased = 1; } }); return rh; }
  // moving the whole dance by n semitones: by letter as well as by pitch, so an F sharp stays a leading note in every key
  const KEYS = [['c', 0, -3], ['c', 1, 4], ['d', 0, -1], ['e', -1, -6], ['e', 0, 1], ['f', 0, -4], ['f', 1, 3], ['g', 0, -2], ['g', 1, 5], ['a', 0, 0], ['b', -1, -5], ['b', 0, 2]], LET = 'cdefgab', WHITE = [0, 2, 4, 5, 7, 9, 11];
  const keyOf = (dance, n) => { const D = DANCES[dance], [step, alt, fifths] = KEYS[((PC[D.key] + n) % 12 + 12) % 12]; return { step, alt, fifths, name: step.toUpperCase() + (alt > 0 ? '♯' : alt < 0 ? '♭' : '') + ' minor' }; };
  function shift(p, dance, n) { if (!n) return p; const k = keyOf(dance, n), from = DANCES[dance].key; let up = LET.indexOf(k.step) - LET.indexOf(from); const semis = WHITE[LET.indexOf(k.step)] + k.alt - PC[from]; up += 7 * Math.round((n - semis) / 12); const d = p.oct * 7 + LET.indexOf(p.step) + up, li = ((d % 7) + 7) % 7, oct = Math.floor(d / 7), midi = p.midi + n; return { step: LET[li], oct, alt: midi - 12 * (oct + 1) - WHITE[li], midi }; }
  // the cards of one dance under one theme (the King's suit). The King himself only knows his own
  function cell(dance, rank, suit, n = 0, th = suit) { if (rank === 'K') th = suit; const k = dance + rank + suit + n + th; if (cache[k]) return cache[k]; if (!n) { const D = DANCES[dance], T = D.themes[th], lh = left(D, T, rank, suit); return cache[k] = { rh: lean(parse(T.rh[rank][suit]), lh), lh }; }
    const c = cell(dance, rank, suit, 0, th), low = DANCES[dance].kind === 'galop' && n > 3, sh = p => p && shift(p, dance, n), mv = L => L.map(x => ({ ...x, gr: sh(x.gr), orn: x.orn ? { k: x.orn.k, up: sh(x.orn.up), lo: sh(x.orn.lo) } : null, ps: x.ps.map(p => { const q = shift(p, dance, n); return low && x.bass && p.midi >= 48 ? { ...q, oct: q.oct - 1, midi: q.midi - 12 } : q; }) })); return cache[k] = { rh: mv(c.rh), lh: mv(c.lh) }; }
  const symbols = (dance, rank, suit, th = suit) => { const T = DANCES[dance].themes[rank === 'K' ? suit : th]; return T.harmony[rank].map((h, b) => (!b && T.swap && T.swap[rank + suit] || h)[4]); };
  // a hand is eight suits, 0 to 3, in rank order; its number is those digits read in base four, plus one
  const number = hand => hand.reduce((a, s) => a * 4 + s, 0) + 1;
  const fromNumber = n => { let k = Math.max(1, Math.min(65536, Math.round(n) || 1)) - 1; const h = []; for (let i = 0; i < 8; i++) { h.unshift(k % 4); k = Math.floor(k / 4); } return h; };
  // what the King calls: the four tunes of each dance, by name
  const TUNES = { polka: { S: 'The spring', H: 'The sigh', D: 'The turn', C: 'The hop' }, galop: { S: 'The rocket', H: 'The plea', D: 'The friska', C: 'The csárdás' } };
  return { RANKS, SUITS, DANCES, TUNES, keyOf, cell, symbols, number, fromNumber };
})();
if (typeof module !== 'undefined') module.exports = Music;
