// what holds a theme together, with the polkas as the yardstick: how many of the other 28 cards open with the shape of the King's first beat (its rhythm, single notes or thirds, and which way it
// turns), and how often the four suits of a card come to rest on the same note at the start of its last beat
const M=require('../src/music.js'),top=n=>Math.max(...n.ps.map(p=>p.midi));let bad=0;
const beat=(c,b)=>{const L=c.rh.filter(n=>n.ps.length&&n.t>=b*4-.01&&n.t<b*4+3.99),up=L.slice(1).map((n,i)=>Math.sign(top(n)-top(L[i]))),f=up.find(x=>x)||1;return L.map((n,i)=>[(n.t%4).toFixed(2),n.d.toFixed(2),n.ps.length,i?up[i-1]*f:''].join()).join('/')},rest=c=>top(c.rh.filter(n=>n.ps.length&&n.t<12.01).at(-1));
for(const d of ['polka','galop'])for(const th of 'SHDC'){const open=beat(M.cell(d,'K',th,0,th),0);let same=0,land=0;for(const r of M.RANKS.slice(1)){const C=[...'SHDC'].map(s=>M.cell(d,r,s,0,th)),n={};same+=C.filter(c=>beat(c,0)===open).length;for(const c of C)n[rest(c)]=(n[rest(c)]||0)+1;land+=Math.max(...Object.values(n))}
 console.log(d,th,`cards that open as the King does ${same} of 28 | cards that land where their fellows do ${land} of 28`);if(M.DANCES[d].themes[th].feel&&(same<8||land<16)){bad++;console.log('  too loose')}}
// and in a polka the King's tune has to come back: the Jack and the eight begin with his first beat, on his own notes (one may bend to the new chord, and a long note counts with the turn written over it)
const say=c=>c.rh.filter(n=>n.ps.length&&n.t<6).flatMap(n=>n.orn&&n.orn.k==='turn'?[n.ps[0],n.orn.up,n.ps[0],n.orn.lo,n.ps[0]].map(p=>p.midi):[top(n)]),head=c=>c.rh.filter(n=>n.ps.length&&n.t<3.99).map(top);
for(const th of 'SHDC'){const tune=head(M.cell('polka','K',th,0,th)),back=r=>[...'SHDC'].filter(s=>{const c=say(M.cell('polka',r,s,0,th));return tune.every((p,i)=>i?Math.abs(p-c[i])<3:p===c[i])}).length;let near=0,all=0;
 for(let i=0;i<7;i++)for(const s of i?'SHDC':th)for(const u of 'SHDC'){const a=M.cell('polka',M.RANKS[i],s,0,th).rh.filter(n=>n.ps.length).at(-1),b=M.cell('polka',M.RANKS[i+1],u,0,th).rh[0];all++;near+=Math.abs(top(a)-top(b))<6}
 console.log('polka',th,`the King's tune comes back in ${back('J')} of 4 Jacks and ${back('8')} of 4 eights | cards joined within a fourth ${Math.round(near/all*100)}%`);if(back('J')<3||back('8')<3||near/all<.6){bad++;console.log('  the tune is not repeated, or the cards do not lead into each other')}}
// and it has to breathe. The King and Queen are one phrase, the Jack and Ace the next, the ten and nine the third, the eight and seven the last: each ends in a rest, whatever the suit, and no hand runs on for much longer than
// the diamonds do, who set the measure
let worst=0;const run=c=>{let r=0;return c.reduce((z,n)=>{r=n.ps.length&&n.d<1.9?r+n.d:0;return Math.max(z,r)},0)};
for(const th of 'DSHC'){const open=[];for(const r of ['Q','A','9','7'])for(const s of 'SHDC')if(M.cell('polka',r,s,0,th).rh.at(-1).ps.length)open.push(r+s);let most=0;for(let k=0;k<4**7;k+=7)most=Math.max(most,run(M.RANKS.flatMap((r,i)=>M.cell('polka',r,i?'SHDC'[k>>2*(i-1)&3]:th,0,th).rh)));
 if(th==='D')worst=most;console.log('polka',th,'phrases that end without a rest',open.join(' ')||'none','| longest run without a breath',(most/8).toFixed(1),'bars');if(th!=='D'&&(open.length||most>worst)){bad++;console.log('  it does not breathe')}}
process.exit(bad?1:0);
