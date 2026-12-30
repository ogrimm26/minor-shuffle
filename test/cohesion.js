// how much of a theme is always there, whatever the suits. For the themes the King leads: how many of the other 28 cards open with the shape of his first beat (its rhythm, single notes or thirds, and
// which way it turns), and whether each rank has one answer for all four suits. For the minor polkas the same is counted, as a yardstick
const M=require('../src/music.js'),top=n=>Math.max(...n.ps.map(p=>p.midi));let bad=0;
const beat=(c,b)=>{const L=c.rh.filter(n=>n.ps.length&&n.t>=b*4-.01&&n.t<b*4+3.99),up=L.slice(1).map((n,i)=>Math.sign(top(n)-top(L[i]))),f=up.find(x=>x)||1;return L.map((n,i)=>[(n.t%4).toFixed(2),n.d.toFixed(2),n.ps.length,i?up[i-1]*f:''].join()).join('/')},bar2=c=>JSON.stringify(c.rh.filter(n=>n.t>=7.99).map(n=>[n.t,n.d,n.ps.map(p=>p.midi)]));
for(const d of ['polka','galop','polka+','galop+'])for(const th of 'SHDC'){const open=beat(M.cell(d,'K',th,0,th),0);let same=0,one=0;for(const r of M.RANKS.slice(1)){const C=[...'SHDC'].map(s=>M.cell(d,r,s,0,th));same+=C.filter(c=>beat(c,0)===open).length;one+=new Set(C.map(bar2)).size===1}
 console.log(d,th,`cards that open as the King does ${same} of 28 | ranks with one answer for every suit ${one} of 7`);if(M.DANCES[d].themes[th].feel&&(same<8||one<7)){bad++;console.log('  too loose')}}
process.exit(bad?1:0);
