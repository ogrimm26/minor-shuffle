# is every rendered note of the quartet in tune, and does it speak in time? (after test/sound.py)
import json,numpy as np
SR=48000;D=json.load(open('/tmp/strokes.json'))
for name,L in D.items():
    if 'quartet' not in name: continue
    o=np.load('/tmp/'+name+'.npz');c={};lateall={}
    for e in L:
        x=o[e['part']];a=int((e['t']+.02)*SR);n=int(min(max(e['len'],.09),.4)*SR)
        if e['len']<.05: continue
        y=x[a:a+n]*np.hanning(n);f=440*2**((e['midi']-69)/12);N=1<<18;F=np.abs(np.fft.rfft(y,N));fr=np.fft.rfftfreq(N,1/SR);s=np.arange(-250,251,5);H=sum(np.interp(f*h*2**(s/1200),fr,F)/h**.5 for h in range(1,7) if f*h<9000);d=int(s[np.argmax(H)]);c.setdefault((e['part'],e['how']),[]).append((d,e['midi'],round(e['t'],2)))
        z=x[int(e['t']*SR):int((e['t']+.25)*SR)];w=240;q=np.sqrt((z[:len(z)//w*w].reshape(-1,w)**2).mean(1));q=q[:int(max(e['len'],.1)*SR/w)+1]
        if len(q): lateall.setdefault((e['part'],e['how']),[]).append(int(np.argmax(q>.5*q.max()))*5)
    print(name);
    for k,v in sorted(c.items()):
        a=np.array([q[0] for q in v]);print('  ',*k,len(a),'cents median',int(np.median(a)),'worst',max(v,key=lambda q:abs(q[0])),'over 35:',int((abs(a)>35).sum()),'| ms to half loudness: median',int(np.median(lateall[k])),'95%',int(np.percentile(lateall[k],95)))
