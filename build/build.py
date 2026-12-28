# python3 build/build.py : puts the page together in dist/ (run node build/engrave.js first when the music changes)
import os,shutil
r=lambda n:open('src/'+n).read()
js='const PIANO='+open('snd/piano.json').read().strip()+',STRINGS='+open('snd/quartet.json').read().strip()+',QUARTET_SIZE='+str(os.path.getsize('snd/strings.webm'))+';\n'+'\n'.join(r(f).replace('"use strict";\n','') for f in ['major.js','music.js','brush.js','cards.js','stage.js','player.js','quartet.js','export.js','ui.js'])
h=r('index.html').replace('/*CSS*/',r('style.css')).replace('/*JS*/',js)
shutil.rmtree('dist',ignore_errors=True);os.makedirs('dist/score');open('dist/index.html','w').write(h);shutil.copy('snd/piano.webm','dist/piano.webm');shutil.copy('snd/strings.webm','dist/strings.webm')
# the four themes of a dance in one key travel together
for M in ('','M'):
    for d in 'gp':
        for t in range(-6,7):open(f'dist/score/{M}{d}{t}.json','w').write('{'+','.join('"%s":%s'%(h,open(f'gen/score/{M}{d}{t}{h}.json').read()) for h in 'SHDC')+'}')
print(len(h))
