// writes a spread of dances as MusicXML and MIDI into /tmp/ex4, to be read back elsewhere
global.Music=require('../src/music.js');global.Player=require('../src/player.js');const E=require('../src/export.js'),fs=require('fs');fs.mkdirSync('/tmp/ex4',{recursive:true});
for(const [d,n,t] of [['polka',21846,0],['polka',43691,3],...['polka','galop'].flatMap(d=>[[d,12345,1],[d,40217,-6],[d,65536,6]]),['galop',21846,0]]){const h=Music.fromNumber(n),f='/tmp/ex4/'+d+n+'_'+t;fs.writeFileSync(f+'.xml',E.xml(d,h,t));fs.writeFileSync(f+'.mid',E.midi(d,h,t))}
