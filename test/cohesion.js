// what holds a theme together, with the minor polkas as the yardstick: how many of the other 28 cards open with the shape of the King's first beat (its rhythm, single notes or thirds, and which way it
// turns), and how often the four suits of a card come to rest on the same note at the start of its last beat
const M=require('../src/music.js'),top=n=>Math.max(...n.ps.map(p=>p.midi));let bad=0;
const beat=(c,b)=>{const L=c.rh.filter(n=>n.ps.length&&n.t>=b*4-.01&&n.t<b*4+3.99),up=L.slice(1).map((n,i)=>Math.sign(top(n)-top(L[i]))),f=up.find(x=>x)||1;return L.map((n,i)=>[(n.t%4).toFixed(2),n.d.toFixed(2),n.ps.length,i?up[i-1]*f:''].join()).join('/')},rest=c=>top(c.rh.filter(n=>n.ps.length&&n.t<12.01).at(-1));
for(const d of ['polka','galop','polka+','galop+'])for(const th of 'SHDC'){const open=beat(M.cell(d,'K',th,0,th),0);let same=0,land=0;for(const r of M.RANKS.slice(1)){const C=[...'SHDC'].map(s=>M.cell(d,r,s,0,th)),n={};same+=C.filter(c=>beat(c,0)===open).length;for(const c of C)n[rest(c)]=(n[rest(c)]||0)+1;land+=Math.max(...Object.values(n))}
 console.log(d,th,`cards that open as the King does ${same} of 28 | cards that land where their fellows do ${land} of 28`);if(M.DANCES[d].themes[th].feel&&(same<8||land<16)){bad++;console.log('  too loose')}}
process.exit(bad?1:0);
