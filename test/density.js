// how busy the music is. The minor polkas are the yardstick: right-hand notes to a bar, and to a second; bars full of semiquavers; ornaments to a card; and runs by half steps, which the King's themes don't have:
// a chromatic note there only ever leads into the next one
const M=require('../src/music.js'),top=n=>Math.max(...n.ps.map(p=>p.midi));let bad=0;
for(const d of ['polka','galop','polka+','galop+'])for(const th of 'SHDC'){let notes=0,bars=0,full=0,orn=0,cards=0,runs=[];for(const r of M.RANKS)for(const s of r==='K'?[th]:'SHDC'){const L=M.cell(d,r,s,0,th).rh.filter(n=>n.ps.length);cards++;for(const n of L)orn+=!!n.orn+!!n.gr;for(const b of [0,8]){const q=L.filter(n=>n.t>=b-.01&&n.t<b+7.99).length;notes+=q;bars++;full+=q>=8}
  for(let i=2;i<L.length;i++){const a=top(L[i-1])-top(L[i-2]),b=top(L[i])-top(L[i-1]);if(Math.abs(a)===1&&a===b)runs.push(r+s)}}
 const perBar=notes/bars,led=!!M.DANCES[d].themes[th].feel;console.log(d,th,'notes a bar',perBar.toFixed(1),'| a second',(perBar*M.DANCES[d].bpm/120).toFixed(1),'| bars of eight or more',Math.round(full/bars*100)+'%','| ornaments a card',(orn/cards).toFixed(2),'| runs by half steps',runs.length,led?[...new Set(runs)].join(' '):'');if(led&&(runs.length||perBar>5.5||orn/cards>.9||perBar<4||orn/cards<.2)){bad++;console.log('  too busy, or too bare')}}
process.exit(bad?1:0);
