// how far the King rules his theme. Every beat has a shape: when its notes fall, how long they are, single or in thirds, ornaments, and which way the tune turns (upside down counts too).
// Counts the beats of the other 28 cards that have the shape of his hook (his first beat) or his seal (his third). Under half a theme would be too loose; much over it, all the same
const M=require('../src/music.js'),top=n=>Math.max(...n.ps.map(p=>p.midi));let bad=0;
const beat=(c,b)=>{const L=c.rh.filter(n=>n.ps.length&&n.t>=b*4-.01&&n.t<b*4+3.99),up=L.slice(1).map((n,i)=>Math.sign(top(n)-top(L[i]))),f=up.find(x=>x)||1;return L.map((n,i)=>[(n.t%4).toFixed(2),n.d.toFixed(2),n.ps.length,n.gr?'g':'',n.orn?n.orn.k:'',i?up[i-1]*f:''].join()).join('/')};
for(const d of ['polka','galop','polka+','galop+'])for(const th of 'SHDC'){const K=M.cell(d,'K',th,0,th),hook=beat(K,0),seal=beat(K,2);let with_=0,n=0,fit=0;for(const r of M.RANKS.slice(1))for(const s of 'SHDC'){const B=[0,1,2,3].map(b=>beat(M.cell(d,r,s,0,th),b)),k=B.filter(x=>x===hook||x===seal).length;n++;with_+=k>0;fit+=k}
 const pc=Math.round(fit/n*25);console.log(d,th,`cards with the King's hook or seal ${with_} of ${n} | beats in his shapes ${pc}%`);if(M.DANCES[d].themes[th].feel&&(with_<24||pc<25||pc>65)){bad++;console.log('  the King has lost his hold, or never lets go')}}
process.exit(bad?1:0);
