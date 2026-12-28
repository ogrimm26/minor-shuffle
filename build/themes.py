# python3 build/themes.py build/major-themes.txt : the eight major themes, one opening idea each, written out one card to a line. Then: node build/major.js build/major-themes.txt
# (theme, comment, harmony by rank, cards). R: the run or the head a rank opens with, written once
T=[]
def th(key,say,H,C): T.append((key,say,H,C))
GI7='b2,g3 d4,d3,f#3 c4,I6 V7 | g2,b3 d4,g2 d3,rest,I'
DI7='f#2,a3 d4,a2,g3 c#4,I6 V7 | d3,f#3 a3,d2 d3,rest,I'
LO=' [b4_d5_g5]:2.> r:2';lo=' [f#4_a4_d5]:2.> r:2';hi=' [f#5_a5_d6]:2.> r:2'
k='(d5 g5 b5 g5 d6';q='(e5 a5 c6 a5';a='(f#5 a5 d6 a5';t='(e6 c6 g5 c6';n='(c6 a5 eb5 a5';e='(g5 b5 d6 b5';s='(d6 b5 g5 b5'
th('polka S','four notes that spring up, and two hops; the bass chord warms by a half step into the next bar',
 dict(K='g2,b3 d4,d3,0,I | g2,b3 d#4,c3,g3 e4,I+ IV',Q='a2,e3 c4,e3,0,ii | d3,f#3 c4,d3,lead f#2,V7',J='g2,b3 d4,d3,0,I | c3,g3 e4,g2,0,IV',A='d3,f#3 c4,a2,0,V7 | g2,b3 d4,g2,rest,I',
  **{'10':'c3,g3 e4,g2,0,IV | b2,g3 d4,d3,0,I6','9':'a2,g3 eb4,c3,0,iio7 | d3,f#3 c4,d3,lead f#2,V7','8':'g2,b3 d4,d3,0,I | c3,g3 e4,e3,0,IV','7':GI7}),
 {'KS':k+':2). b5:2. ; (d#5 g5 b5 g5 e6:2). c6:2.',
  'QS':q+' e6:2). c6:2. ; (d6 a5 f#5 d5 a5:2). r:2','QH':q+' e6:3 c6) ; (b5:2 a5:4%b5_g#5) r:2','QD':q+' e6 d6 c6 d6 ; c6 b5 a5 g#5 a5:2). r:2','QC':q+') e6:2. c6:2. ; (b5:s c6:s b5:s) a5:2. {g#5}a5:2. r:2',
  'JS':k+':2). b5:2. ; (e5 g5 c6 g5 e6:2). c6:2.','JH':k+':3 d#6) ; (e6:2 d6:3 e6 c6:2)','JD':k+' c#6 d6 d#6 ; e6 f#6 e6 d6 c6 e6 d6 c6)','JC':k[:-3]+') d6:2. b5:2. ; (e6:s f#6:s e6:s) c6:2. e6:2. c6:2.',
  'AS':a+' c6:2). a5:2. ; (g5 b5 d6 b5 g5:2). r:2','AH':a+' c6:3 a5) ; (a5:2 g5:4%a5_f#5) r:2','AD':a+' c6 b5 a5 f#5 ; g5 a5 b5 a5 g5:2). r:2','AC':a+') c6:2. a5:2. ; (b5:s c6:s b5:s) d6:2. {f#5}g5:2.> r:2',
  '10S':t+' e6:2). c6:2. ; (d6 b5 g5 b5 d6:2). b5:2.','10H':t+' e6:3 d6) ; (d6:2 b5:3 c6 d6:2)','10D':t+' e6 d6 c6 e6 ; d6 b5 g5 b5 d6 c6 b5 d6)','10C':t+') e6:2. c6:2. ; (d6:s e6:s d6:s) b5:2. g5:2. b5:2.',
  '9S':n+' c6:2). a5:2. ; (f#5 a5 d6 c6 a5:2). r:2','9H':n+' c6:3 eb6) ; (d6:2 a5:4~b5_g#5) r:2','9D':n+' c6 d6 eb6 c6 ; d6 c6 a5 f#5 a5:2). r:2','9C':n+') c6:2. eb6:2. ; (d6:s c6:s b5:s) a5:2. {g#5}a5:2. r:2',
  '8S':e+' g6:2). d6:2. ; (g5 c6 e6 c6 g6:2). e6:2.','8H':e+' g6:4~a6) ; (f#6:2 e6:3 d6 c6:2)','8D':e+' g6 f#6 g6 d6 ; e6 f#6 g6 f#6 e6 d6 c6 e6)','8C':e+') g6:2. d6:2. ; (e6:s f#6:s e6:s) g6:2. e6:2. c6:2.',
  '7S':s+' c6 a5 f#5 a5 ; g5 d5 b4 d5)'+LO,'7H':s+' a5:4~b5_g5 ; [b4_g5]:6) r:2','7D':s+' a5 c6 a5 f#5 ; g5 b5 a5 f#5)'+LO,'7C':s+') a5:2. f#5:2. ; (g5:s a5:s g5:s) d5:2.'+LO})
k='(a#5:2 b5:3 c6';q='(g#5:2 a5:3 b5';a='(c#6:2 d6:3 c6';t='(d#6:2 e6:3 d6';n='(b5:2 c6:3 b5';e='(f#6:2 g6:3 d6'
th('polka H','a sigh: a note leans in from a half step under, and the line walks on from it',
 dict(K='g2,b3 d4,d3,0,I | a2,f#3 c4,d3,0,V43',Q='a2,g3 c4,e3,0,ii7 | d3,f#3 c4,d3,0,V7',J='g2,b3 d4,d3,0,I | c3,g3 e4,g2,0,IV',A='d3,f#3 c4,a2,0,V7 | g2,b3 d4,g2,rest,I',
  **{'10':'c3,g3 e4,g2,0,IV | b2,g3 d4,d3,0,I6','9':'a2,g3 eb4,c3,0,iio7 | d3,f#3 c4,d3,lead f#2,V7','8':'g2,b3 d4,d3,0,I | c3,g3 e4,e3,0,IV','7':GI7}),
 {'KH':k+' d6:2) ; (d6:2 c6:3 b5 a5:2)',
  'QS':q+' c6:2) ; (d6 a5 f#5 d5 a5:2). r:2','QH':q+' c6:2) ; (b5:2 a5:4%b5_g#5) r:2','QD':q+' c6 d6 ; c6 b5 a5 g#5 a5:2). r:2','QC':q+') c6:2. ; (b5:s c6:s b5:s) a5:2. {g#5}a5:2. r:2',
  'JS':k+' d6:2) ; (g5 c6 e6 c6 g5:2). e6:2.','JH':k+' d6:2) ; (d#6:2 e6:3 d6 c6:2)','JD':k+' d6 d#6 ; e6 f#6 e6 d6 c6 d6 e6:2).','JC':k+') d6:2. ; (e6:s f#6:s e6:s) c6:2. {d#6}e6:2. c6:2.',
  'AS':a+' a5:2) ; (g5 b5 d6 b5 g5:2). r:2','AH':a+' a5:2) ; (a5:2 g5:4%a5_f#5) r:2','AD':a+' a5 f#5 ; g5 a5 b5 a5 g5:2). r:2','AC':a+') a5:2. ; {f#5}g5:3. b5 g5:2.> r:2',
  '10S':t+' c6:2) ; (d6 b5 g5 b5 d6:2). b5:2.','10H':t+' c6:2) ; (c#6:2 d6:3 c6 b5:2)','10D':t+' c6 e6 ; d6 e6 d6 c6 b5 c6 d6 b5)','10C':t+') c6:2. ; (d6:s e6:s d6:s) b5:2. {c#6}d6:2. b5:2.',
  '9S':n+' a5:2) ; (f#5 a5 d6 c6 a5:2). r:2','9H':n+' a5:2) ; (b5:2 a5:4~b5_g#5) r:2','9D':n+' a5 c6 ; d6 c6 a5 f#5 a5:2). r:2','9C':n+') a5:2. ; (d6:s c6:s b5:s) a5:2. {g#5}a5:2. r:2',
  '8S':e+' b5:2) ; (e6 c6 g5 c6 g6:2). e6:2.','8H':e+' b5:2) ; (d#6:2 e6:3 d6 c6:2)','8D':'(f#6:2 g6:3 f#6 e6 d6 ; e6 f#6 g6 f#6 e6 d6 c6 e6)','8C':e+') b5:2. ; (e6:s f#6:s e6:s) g6:2. {d#6}e6:2. c6:2.',
  '7S':'(c#6:2 d6:3 c6 a5 f#5 ; g5 d5 b4 d5)'+LO,'7H':'(c#6:2 d6:2 a5:4~b5_g5 ; [b4_g5]:6) r:2','7D':'(c#6:2 d6:3 c6 a5 f#5 ; g5 b5 a5 f#5)'+LO,'7C':'(c#6:2 d6:3 c6) a5:2. ; {f#5}g5:3. d5'+LO})
R=lambda *x:'('+' '.join(y+':.5' for y in x)
k=R('g5','a5','b5','c6');q=R('f#5','g5','a5','b5');a=R('a5','b5','c6','c#6');t=R('a5','b5','c6','d6');n=R('a5','bb5','c6','d6');e=R('c6','d6','e6','f#6')
th('polka D','a quick run up and three hops, answered a step higher',
 dict(K='g2,b3 d4,d3,0,I | c3,a3 e4,a2,0,ii6',Q='a2,f#3 c4,d3,0,V43 | d3,f#3 c4,d3,0,V7',J='g2,b3 d4,d3,0,I | c3,g3 e4,g2,0,IV',A='d3,f#3 c4,a2,0,V7 | g2,b3 d4,g2,rest,I',
  **{'10':'c3,g3 e4,g2,0,IV | b2,g3 d4,d3,0,I6','9':'c3,g3 eb4,a2,0,iio65 | d3,f#3 c4,d3,lead f#2,V7','8':'g2,b3 d4,d3,0,I | c3,g3 e4,e3,0,IV','7':GI7}),
 {'KD':k+' d6:2). b5:2. g5:2. ; '+t+' e6:2). c6:2. a5:2.',
  'QS':q+' c6:2). a5:2. f#5:2. ; (d6 a5 f#5 d5 a5:2). r:2','QH':q+' c6:4~d6_b5 a5:2) ; (b5:2 a5:4%b5_g#5) r:2','QD':q+' c6:2 b5 a5 g5 f#5 ; e5 f#5 g5 g#5 a5:2). r:2','QC':q+') c6:2. a5:2. f#5:2. ; (b5:s c6:s b5:s) a5:2. {g#5}a5:2. r:2',
  'JS':k+' d6:2). b5:2. g5:2. ; (e5 g5 c6 g5 e6:2). c6:2.','JH':k+' d6:4~e6_c#6 b5:2) ; (d#6:2 e6:3 d6 c6:2)','JD':k+' d6:2 c6 b5 a5 b5 ; e6:2 d6 c6 d6:.5 e6:.5 f#6:.5 e6:.5 d6 c6)','JC':k+') d6:2. b5:2. g5:2. ; (e6:s f#6:s e6:s) c6:2. e6:2. c6:2.',
  'AS':a+' d6:2). a5:2. f#5:2. ; (g5 b5 d6 b5 g5:2). r:2','AH':a+' d6:4~e6_c#6 a5:2) ; (a5:2 g5:4%a5_f#5) r:2','AD':a+' d6:2 c6 b5 a5 f#5 ; g5:.5 a5:.5 b5:.5 c6:.5 d6:2 g5:2). r:2','AC':a+') d6:2. a5:2. f#5:2. ; (b5:s c6:s b5:s) d6:2. {f#5}g5:2.> r:2',
  '10S':t+' e6:2). c6:2. g5:2. ; (d6 b5 g5 b5 d6:2). b5:2.','10H':t+' e6:4~f#6_d6 c6:2) ; '+k+' d6:4~e6_c#6 b5:2)','10D':t+' e6:2 d6 c6 b5 c6 ; '+k[1:]+' d6:2 c6 b5 a5 b5)','10C':t+') e6:2. c6:2. g5:2. ; (d6:s e6:s d6:s) b5:2. g5:2. b5:2.',
  '9S':n+' eb6:2). c6:2. a5:2. ; (f#5 a5 d6 c6 a5:2). r:2','9H':n+' eb6:4~f6_d6 c6:2) ; (b5:2 a5:4~b5_g#5) r:2','9D':n+' eb6:2 d6 c6 bb5 c6 ; d6 c6 a5 f#5 a5:2). r:2','9C':n+') eb6:2. c6:2. a5:2. ; (d6:s c6:s b5:s) a5:2. {g#5}a5:2. r:2',
  '8S':e+' g6:2). d6:2. b5:2. ; (e6 c6 g5 c6 g6:2). e6:2.','8H':e+' g6:4~a6_f#6 d6:2) ; (f#6:2 e6:3 d6 c6:2)','8D':e+' g6:2 f#6 e6 d6 b5 ; c6:.5 d6:.5 e6:.5 f#6:.5 g6:2 f#6 e6 d6 e6)','8C':e+') g6:2. d6:2. b5:2. ; (e6:s f#6:s e6:s) g6:2. e6:2. c6:2.',
  '7S':k+' d6:2 a5 c6 a5 f#5 ; g5 d5 b4 d5)'+LO,'7H':k+' d6:2 a5:4~b5_g5 ; [b4_g5]:6) r:2','7D':k+' d6:2 c6 b5 a5 f#5 ; g5:.5 a5:.5 b5:.5 c6:.5 d6:2) [b4_d5_g5]:2.> r:2','7C':k+') d6:2. a5:2. f#5:2. ; (g5:s a5:s g5:s) d5:2.'+LO})
M=lambda x,y,z,w=None:f'[{x}]:2. [{x}]:2. ([{y}] [{z}]) [{w or x}]:2.'
k=M('b5_d6','a5_c6','g5_b5');q=M('g5_b5','f#5_a5','e5_g5');a=M('a5_c6','b5_d6','a5_c6','f#5_a5');t=M('c6_e6','b5_d6','a5_c6');n=M('a5_c6','c6_eb6','b5_d6','a5_c6');e=M('b5_d6','c6_e6','d6_f#6','d6_g6');s='[b5_d6]:2. [b5_d6]:2. ([a5_c6] [g5_b5]) [f#5_a5]:2. ; '
th('polka C','thirds in the right hand: two stamps, a flick and a stamp',
 dict(K='g2,b3 d4,d3,0,I | a2,f#3 c4,d3,0,V43',Q='e3,g3 b3,b2,0,vi | d3,f#3 c4,d3,0,V7',J='g2,b3 d4,d3,0,I | c3,g3 e4,g2,0,IV',A='d3,f#3 c4,a2,0,V7 | g2,b3 d4,g2,rest,I',
  **{'10':'c3,g3 e4,g2,0,IV | b2,g3 d4,d3,0,I6','9':'a2,g3 eb4,c3,0,iio7 | d3,f#3 c4,d3,0,V7','8':'g2,b3 d4,d3,0,I | c3,g3 e4,e3,0,IV','7':GI7}),
 {'KC':k+' ; '+M('a5_c6','g5_b5','f#5_a5'),
  'QS':q+' ; (d6 a5 f#5 d5 a5:2). r:2','QH':q+' ; ([g5_b5]:2 [f#5_a5]:4) r:2','QD':q+' ; (c6 b5 a5 g#5 a5:2). r:2','QC':q+' ; (b5:s c6:s b5:s) a5:2. [f#5_a5]:2. r:2',
  'JS':k+' ; (e6 c6 g5 c6 e6:2). c6:2.','JH':k+' ; ([c6_e6]:3 [b5_d6] [a5_c6]:2 [c6_e6]:2)','JD':k+' ; (e6 d6 c6 b5 c6 d6 e6 c6)','JC':k+' ; '+t,
  'AS':a+' ; (g5 b5 d6 b5 g5:2). r:2','AH':a+' ; (a5:2 g5:4%a5_f#5) r:2','AD':a+' ; (g5 a5 b5 a5 g5:2). r:2','AC':a+' ; ([b5_d6] [a5_c6]) [g5_b5]:2. g5:2.> r:2',
  '10S':t+' ; (d6 b5 g5 b5 d6:2). b5:2.','10H':t+' ; ([b5_d6]:3 [a5_c6] [g5_b5]:2 [b5_d6]:2)','10D':t+' ; (d6 c6 b5 a5 b5 c6 d6 b5)','10C':t+' ; '+k,
  '9S':n+' ; (f#5 a5 d6 c6 a5:2). r:2','9H':n+' ; ([a5_c6]:3 [g5_b5] [f#5_a5]:2). r:2','9D':n+' ; (d6 c6 a5 f#5 a5:2). r:2','9C':n+' ; (d6:s c6:s b5:s) a5:2. [f#5_a5]:2. r:2',
  '8S':e+' ; (e6 c6 g5 c6 [e6_g6]:2). e6:2.','8H':e+' ; ([c6_e6]:3 [d6_f#6] [e6_g6]:2 [c6_e6]:2)','8D':e+' ; (e6 f#6 g6 f#6 e6 d6 c6 e6)','8C':e+' ; '+M('c6_e6','d6_f#6','e6_g6','c6_e6'),
  '7S':s+'(g5 d5 b4 d5)'+LO,'7H':'[b5_d6]:2. [b5_d6]:2. (a5:4~b5_g5 ; [b4_g5]:6) r:2','7D':s+'(g5 b5 a5 f#5)'+LO,'7C':s+'g5:2. (a5:s g5:s f#5:s)'+LO})
t3=lambda x,y,z:f'({x}:t {y}:t {z}:t'
k=t3('d5','f#5','a5');q=t3('e5','g5','b5');a=t3('e5','a5','c#6');t=t3('b5','g5','d5');n=t3('bb5','g5','e5');e=t3('f#5','a5','d6');s=t3('a5','f#5','d5')
th('galop S','a triplet up the chord and two hops, and the same again over the next chord',
 dict(K='d3,f#3 a3,a2,0,I | a2,g3 c#4,e3,0,V7',Q='e3,g3 b3,b2,0,ii | a2,g3 c#4,a2,lead c#3,V7',J='d3,f#3 a3,a2,0,I | g2,g3 b3,d3,0,IV',A='a2,g3 c#4,e3,0,V7 | d3,f#3 a3,d3,rest,I',
  **{'10':'g2,b3 d4,d3,0,IV | f#2,a3 d4,a2,0,I6','9':'g2,bb3 e4,bb2,0,iio65 | a2,g3 c#4,a2,lead c#3,V7','8':'d3,f#3 a3,a2,0,I | g2,b3 d4,b2,0,IV','7':DI7}),
 {'KS':k+' d6:2). a5:2. ; '+t3('e5','g5','a5')+' c#6:2). a5:2.',
  'QS':q+' e6:2). b5:2. ; (c#6 a5 g5 e5 a5:2). r:2','QH':q+' e6:2 b5:2) ; (b5:2 a5:4%b5_g#5) r:2','QD':q+' e6 d6 c#6 b5 ; a5 b5 a5 g#5 a5:2). r:2','QC':q+') e6:2. b5:2. ; (b5:s c#6:s b5:s) a5:2. {g#5}a5:2. r:2',
  'JS':k+' d6:2). a5:2. ; '+t3('d5','g5','b5')+' d6:2). b5:2.','JH':k+' d6:3 a5) ; (c#6:2 d6:3 c#6 b5:2)','JD':k+' d6 c#6 d6 a5 ; b5 c#6 d6 c#6 b5 a5 g5 b5)','JC':k+') d6:2. a5:2. ; (b5:s c#6:s b5:s) d6:2. g5:2. b5:2.',
  'AS':a+' e6:2). c#6:2. ; (d6 a5 f#5 a5 d5:2). r:2','AH':a+' e6:3 c#6) ; (e6:2 d6:4%e6_c#6) r:2','AD':a+' e6 d6 c#6 e6 ; d6 a5 f#5 e5 d5:2). r:2','AC':a+') e6:2. c#6:2. ; {c#6}d6:3. a5 d6:2.> r:2',
  '10S':t+' b5:2). d6:2. ; '+t3('a5','f#5','d5')+' a5:2). d6:2.','10H':t+' b5:3 d6) ; (b5:2 a5:3 g5 f#5:2)','10D':t+' b5 c#6 d6 b5 ; a5 b5 a5 g#5 a5 f#5 d5 f#5)','10C':t+') b5:2. d6:2. ; (a5:s b5:s a5:s) f#5:2. d5:2. a5:2.',
  '9S':n+' bb5:2). d6:2. ; (c#6 a5 e5 g5 a5:2). r:2','9H':n+' bb5:3 g5) ; (b5:2 a5:4~b5_g#5) r:2','9D':n+' bb5 c6 d6 bb5 ; a5 b5 c#6 b5 a5:2). r:2','9C':n+') bb5:2. d6:2. ; (c#6:s b5:s a5:s) g5:2. {g#5}a5:2. r:2',
  '8S':e+' f#6:2). d6:2. ; '+t3('g5','b5','d6')+' g6:2). d6:2.','8H':e+' f#6:4~g6_e6) ; (g6:3 f#6 e6:2 d6:2)','8D':e+' f#6 e6 f#6 d6 ; g6 f#6 e6 d6 b5 c#6 d6 b5)','8C':e+') f#6:2. d6:2. ; (d6:s e6:s d6:s) g6:2. d6:2. b5:2.',
  '7S':s+' e5 g5 e5 c#5 ; d5 f#5 a5 f#5)'+hi,'7H':s+' e5:4~f#5_d5 ; [f#4_d5]:6) r:2','7D':s+' g5 f#5 e5 c#5 ; d5 e5 f#5 a5)'+hi,'7C':s+') e5:2. c#5:2. ; {c#5}d5:3. f#5'+lo})
k='(a5:4~b5_g#5';q='(g5:4~a5_f#5';a='(c#6:4~d6_b#5';t='(b5:4~c#6_a5';n='(g5:4~a5_f#5';e='(f#6:4~g6_e6'
th('galop H','a trill that leaps up at the end, then a walk down',
 dict(K='d3,f#3 a3,a2,0,I | e3,g3 c#4,a2,0,V43',Q='c#3,g3 a3,e3,0,V65 | a2,g3 c#4,a2,lead c#3,V7',J='d3,f#3 a3,a2,0,I | g2,g3 b3,d3,0,IV',A='a2,g3 c#4,e3,0,V7 | d3,f#3 a3,d3,rest,I',
  **{'10':'g2,b3 d4,d3,0,IV | f#2,a3 d4,a2,0,I6','9':'e3,bb3 d4,g2,0,iio7 | a2,g3 c#4,a2,lead c#3,V7','8':'d3,f#3 a3,a2,0,I | g2,b3 d4,b2,0,IV','7':DI7}),
 {'KH':k+' d6:2 a5:2) ; (c#6:2 a5:2 g5:2 e5:2)',
  'QS':q+' c#6:2 g5:2) ; (e5 a5 c#6 a5 e5:2). r:2','QH':q+' c#6:2 g5:2) ; (f#5:2 e5:4%f#5_d#5) r:2','QD':q+' c#6 b5 a5 g5 ; f#5 g5 f#5 d#5 e5:2). r:2','QC':q+') c#6:2. g5:2. ; (f#5:s g5:s f#5:s) e5:2. {d#5}e5:2. r:2',
  'JS':k+' d6:2 a5:2) ; (g5 b5 d6 b5 g5:2). b5:2.','JH':k+' d6:2 a5:2) ; (c#6:2 d6:2 c#6:2 b5:2)','JD':k+' d6 c#6 d6 a5 ; b5 c#6 d6 c#6 b5 a5 g5 b5)','JC':k+') d6:2. a5:2. ; (b5:s c#6:s b5:s) d6:2. g5:2. b5:2.',
  'AS':a+' a5:2 c#6:2) ; (d6 a5 f#5 a5 d5:2). r:2','AH':a+' a5:2 c#6:2) ; (e6:2 d6:4%e6_c#6) r:2','AD':a+' a5 b5 c#6 e6 ; d6 c#6 b5 c#6 d6:2). r:2','AC':a+') a5:2. c#6:2. ; {c#6}d6:3. a5 d6:2.> r:2',
  '10S':t+' d6:2 b5:2) ; (a5 f#5 d5 f#5 a5:2). d6:2.','10H':t+' d6:2 b5:2) ; (b5:2 a5:2 g5:2 f#5:2)','10D':t+' d6 c#6 b5 d6 ; a5 b5 a5 g#5 a5 f#5 d5 f#5)','10C':t+') d6:2. b5:2. ; (a5:s b5:s a5:s) f#5:2. d5:2. a5:2.',
  '9S':n+' bb5:2 g5:2) ; (e5 a5 c#6 b5 a5:2). r:2','9H':n+' bb5:2 g5:2) ; (b5:2 a5:4%b5_g#5) r:2','9D':n+' bb5 a5 g5 bb5 ; a5 b5 c#6 b5 a5:2). r:2','9C':n+') bb5:2. g5:2. ; (c#6:s b5:s a5:s) g5:2. {g#5}a5:2. r:2',
  '8S':e+' d6:2 f#6:2) ; (g6 d6 b5 d6 g6:2). d6:2.','8H':e+' d6:2 f#6:2) ; (g6:2 f#6:2 e6:2 d6:2)','8D':e+' e6 d6 c#6 d6 ; g6 f#6 e6 d6 b5 c#6 d6 b5)','8C':e+') d6:2. f#6:2. ; (d6:s e6:s d6:s) g6:2. d6:2. b5:2.',
  '7S':k+' g5 e5 c#5 e5 ; d5 f#5 a5 f#5)'+hi,'7H':'(a5:2 f#5:2 e5:4~f#5_d5 ; [f#4_d5]:6) r:2','7D':k+' g5 f#5 e5 c#5 ; d5 e5 f#5 a5)'+hi,'7C':k+') e5:2. c#5:2. ; (d5:s e5:s d5:s) f#5:2.'+lo})
k='(d6 c#6 d6 a5';q='(e6 d#6 e6 b5';a='(c#6 b5 c#6 a5';t='(b5 a#5 b5 g5';u='(a5 g#5 a5 f#5';n='(g5 f#5 g5 e5';e='(f#6 e6 f#6 d6'
th('galop D','a friska: a note, the one under it, the note again and a drop, spinning on',
 dict(K='d3,f#3 a3,a2,0,I | a2,g3 c#4,e3,0,V7',Q='e3,g3 d4,b2,0,ii7 | a2,g3 c#4,a2,lead c#3,V7',J='d3,f#3 a3,a2,0,I | g2,g3 b3,d3,0,IV',A='a2,g3 c#4,e3,0,V7 | d3,f#3 a3,d3,rest,I',
  **{'10':'g2,b3 d4,d3,0,IV | f#2,a3 d4,a2,0,I6','9':'e3,bb3 d4,g2,0,iio7 | a2,g3 c#4,a2,lead c#3,V7','8':'d3,f#3 a3,a2,0,I | g2,b3 d4,b2,0,IV','7':DI7}),
 {'KD':k+' b5 a5 f#5 a5 ; g5 f#5 g5 e5 a5 g5 e5 g5)',
  'QS':q+' g5 b5 e6 b5 ; c#6 a5 g5 e5 a5:2). r:2','QH':q+' d6:2 b5:2) ; (b5:2 a5:4%b5_g#5) r:2','QD':q+' c#6 b5 g5 b5 ; c#6 b5 a5 g#5 a5:2). r:2','QC':q+') d6:2. b5:2. ; (b5:s c#6:s b5:s) a5:2. {g#5}a5:2. r:2',
  'JS':k+' f#5 a5 d6 a5 ; b5 g5 d5 g5 b5:2). d6:2.','JH':k+' f#5:2 a5:2) ; (c#6:2 d6:3 c#6 b5:2)','JD':k+' b5 a5 f#5 a5 ; b5 a#5 b5 g5 d6 c#6 b5 g5)','JC':k+') f#5:2. a5:2. ; (b5:s c#6:s b5:s) d6:2. g5:2. b5:2.',
  'AS':a+' e5 a5 c#6 e6 ; d6 a5 f#5 a5 d5:2). r:2','AH':a+' e6:2 c#6:2) ; (e6:2 d6:4%e6_c#6) r:2','AD':a+' b5 c#6 d6 e6 ; f#6 e6 d6 c#6 d6:2). r:2','AC':a+') e6:2. c#6:2. ; {c#6}d6:3. a5 d6:2.> r:2',
  '10S':t+' d5 g5 b5 g5 ; a5 g#5 a5 f#5 d5 f#5 a5 f#5)','10H':t+' d6:2 b5:2) ; (b5:2 a5:3 g5 f#5:2)','10D':t+' a5 b5 c#6 d6 ; a5 g#5 a5 f#5 g5 f#5 e5 d5)','10C':t+') d6:2. b5:2. ; '+u+') d5:2. a5:2.',
  '9S':n+' bb5 g5 e5 g5 ; c#6 a5 e5 g5 a5:2). r:2','9H':n+' bb5:2 g5:2) ; (b5:2 a5:4~b5_g#5) r:2','9D':n+' g5 a5 bb5 g5 ; a5 b5 c#6 b5 a5:2). r:2','9C':n+') bb5:2. g5:2. ; (a5:s b5:s c#6:s) e6:2. {g#5}a5:2. r:2',
  '8S':e+' a5 d6 f#6 d6 ; g6 d6 b5 d6 g6:2). d6:2.','8H':e+' a5:2 f#6:2) ; (g6:3 f#6 e6:2 d6:2)','8D':e+' e6 d6 c#6 d6 ; g6 f#6 g6 d6 b5 c#6 d6 b5)','8C':e+') a5:2. d6:2. ; (d6:s e6:s d6:s) g6:2. d6:2. b5:2.',
  '7S':u+' g5 e5 c#5 e5 ; d5 f#5 a5 f#5)'+hi,'7H':u+' e5:4~f#5_d5 ; [f#4_d5]:6) r:2','7D':u+' g5 f#5 e5 c#5 ; d5 e5 f#5 a5)'+hi,'7C':u+') e5:2. c#5:2. ; (d5:s e5:s d5:s) f#5:2.'+lo})
C=lambda x,y:f'[{x}]. [{y}]:2.> [{x}].'
P=lambda x,y,s=0:f' ([{x}]:2 [{y}]:2)' if s else f' [{x}]:2. [{y}]:2.'
k=C('f#5_a5','a5_d6');q=C('g5_b5','b5_e6');a=C('e5_g5','g5_c#6');t=C('g5_b5','b5_d6');n=C('g5_bb5','bb5_d6');e=C('a5_d6','d6_f#6')
kp=('g5_b5','f#5_a5');tp=('a5_c#6','g5_b5');np=('e5_g5','g5_bb5');ep=('c#6_e6','d6_f#6');ap=('f#5_a5','e5_g5')
th('galop C','thirds in the csardas rhythm: short, long, short, and two steps',
 dict(K='d3,f#3 a3,a2,0,I | a2,g3 c#4,e3,0,V7',Q='e3,g3 b3,b2,0,ii | a2,g3 c#4,a2,lead c#3,V7',J='d3,f#3 a3,a2,0,I | g2,g3 b3,d3,0,IV',A='a2,g3 c#4,e3,0,V7 | d3,f#3 a3,d3,rest,I',
  **{'10':'g2,b3 d4,d3,0,IV | f#2,a3 d4,a2,0,I6','9':'g2,bb3 e4,bb2,0,iio65 | a2,g3 c#4,a2,lead c#3,V7','8':'d3,f#3 a3,a2,0,I | g2,b3 d4,b2,0,IV','7':DI7}),
 {'KC':k+P(*kp)+' ; '+a+P('f#5_a5','e5_g5'),
  'QS':q+P(*tp)+' ; (c#6 a5 g5 e5 a5:2). r:2','QH':q+P('a5_c#6','g5_b5',1)+' ; (b5:2 a5:4%b5_g#5) r:2','QD':q+' (d6 c#6 b5 g5 ; a5 b5 a5 g#5 a5:2). r:2','QC':q+P(*tp)+' ; (b5:s c#6:s b5:s) a5:2. {g#5}a5:2. r:2',
  'JS':k+P(*kp)+' ; (b5 g5 d5 g5 d6:2). b5:2.','JH':k+P(*kp,1)+' ; ([g5_b5]:3 [a5_c#6] [b5_d6]:2 [g5_b5]:2)','JD':k+' (d6 c#6 b5 a5 ; b5 c#6 d6 c#6 b5 a5 g5 b5)','JC':k+P(*kp)+' ; '+t+' d6:2. b5:2.',
  'AS':a+P(*ap)+' ; (d5 f#5 a5 f#5 d5:2). r:2','AH':a+P(*ap,1)+' ; (e5:2 d5:4%e5_c#5) r:2','AD':a+' (g5 f#5 e5 c#5 ; d5 e5 f#5 e5 d5:2). r:2','AC':a+P(*ap)+' ; {c#5}d5:3. f#5 d5:2.> r:2',
  '10S':t+P(*tp)+' ; (a5 f#5 d5 f#5 a5:2). d6:2.','10H':t+P(*tp,1)+' ; ([f#5_a5]:3 [g5_b5] [f#5_a5]:2 [d5_f#5]:2)','10D':t+' (d6 c#6 b5 d6 ; a5 b5 a5 g#5 a5 f#5 d5 f#5)','10C':t+P(*tp)+' ; '+k+P(*kp),
  '9S':n+P(*np)+' ; (e5 a5 c#6 b5 a5:2). r:2','9H':n+P(*np,1)+' ; (b5:2 a5:4~b5_g#5) r:2','9D':n+' (d6 c6 bb5 g5 ; a5 b5 c#6 b5 a5:2). r:2','9C':n+P(*np)+' ; (a5:s b5:s c#6:s) e6:2. {g#5}a5:2. r:2',
  '8S':e+P(*ep)+' ; (g6 d6 b5 d6 g6:2). d6:2.','8H':e+P(*ep,1)+' ; ([e6_g6]:3 [d6_f#6] [c#6_e6]:2 [b5_d6]:2)','8D':e+' (d6 e6 f#6 d6 ; g6 f#6 e6 d6 b5 c#6 d6 b5)','8C':e+P(*ep)+' ; '+C('b5_d6','d6_g6')+P('c#6_e6','b5_d6'),
  '7S':k+' (g5 e5 c#5 e5 ; d5 f#5 a5 f#5)'+hi,'7H':k+' (e5:4~f#5_d5 ; [f#4_d5]:6) r:2','7D':k+' (g5 f#5 e5 c#5 ; d5 e5 f#5 a5)'+hi,'7C':k+' e5:2. c#5:2. ; d5. f#5:2.> d5.'+lo})
import sys
with open(sys.argv[1],'w') as f:
    for key,say,H,cards in T:
        f.write(f'@{key} | {say}\n')
        for r in ('K','Q','J','A','10','9','8','7'): f.write(f'{r} {H[r]}\n')
        for r in ('K','Q','J','A','10','9','8','7'):
            for s in 'SHDC':
                if r+s in cards: f.write(f'{r}{s} {cards[r+s]}\n')
        f.write('\n')
