// how far a theme travels in its sixteen bars, with the King's own suit on every card: how many different chords it visits, how far apart its cards begin, and the lowest and highest notes of all its cards.
// A theme that keeps to the tonic and the dominant, and starts each card on the same note, sounds like one bar over and over
const M=require('../src/music.js'),top=n=>Math.max(...n.ps.map(p=>p.midi)),low=n=>Math.min(...n.ps.map(p=>p.midi));let bad=0;
for(const d of ['polka','galop','polka+','galop+'])for(const th of 'SHDC'){const H=[],Y=[];let lo=99,hi=0;for(const r of M.RANKS){H.push(top(M.cell(d,r,th,0,th).rh.find(n=>n.ps.length)));Y.push(M.symbols(d,r,th,th).join(' '));for(const s of r==='K'?th:'SHDC')for(const n of M.cell(d,r,s,0,th).rh)if(n.ps.length){lo=Math.min(lo,low(n));hi=Math.max(hi,top(n))}}
 const m=H.reduce((a,b)=>a+b)/8,sp=Math.sqrt(H.reduce((a,b)=>a+(b-m)**2,0)/8),ch=new Set(Y.join(' ').split(' ')).size;console.log(d,th,'chords',ch,'| spread of beginnings',sp.toFixed(1),'| range',lo+'-'+hi,'|',Y.join(' / '));if(ch<8||sp<1.8){bad++;console.log('  it stays at home')}}
process.exit(bad?1:0);
