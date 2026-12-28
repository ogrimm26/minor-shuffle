# python3 test/export.py : reads back what node test/export.js wrote, with music21 and mido

import music21 as m,mido,glob,subprocess,json
for f in sorted(glob.glob('/tmp/ex4/*.xml')):
    s=m.converter.parse(f);bad=[(i,x.number,x.duration.quarterLength) for i,p in enumerate(s.parts) for x in p.getElementsByClass('Measure') if abs(float(x.duration.quarterLength)-2)>1e-6]
    n=[x for x in s.flatten().notes];orn=[e.classes[0] for x in n for e in x.expressions];gr=sum(1 for x in n if x.duration.isGrace);tr=sum(1 for x in n if x.duration.tuplets)
    c=0
    for t in mido.MidiFile(f[:-3]+'mid').tracks:
        on={};T=0
        for q in t:
            T+=q.time
            if q.type=='note_on': assert q.note not in on,(f,T,q);on[q.note]=T;c+=1
            elif q.type=='note_off': assert T>on.pop(q.note)
        assert not on
    print(f[9:-4],s.analyze('key'),'bad bars',bad,'notes',len(n),'graces',gr,'in triplets',tr,'marks',{k:orn.count(k) for k in set(orn)},'midi notes',c)
