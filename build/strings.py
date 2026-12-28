# python3 build/strings.py <vsco-2-ce/Strings> <karoryfer-bigcat.cello/Samples> : builds a small string orchestra into snd/strings.webm and snd/quartet.json
# Every sound is three or four single players close up, each a different recording, over the recorded section behind them; all their attacks are lined up,
# so that a chord starts as one. Both libraries are CC0. In stereo. Kinds: violins 0 1 2, violas 3 4 5, cellos (with a double bass an octave under them) 6 7 8; each held, short, plucked
import numpy as np,subprocess,sys,glob,re,json,os
from concurrent.futures import ProcessPoolExecutor
SR=48000;V,C=sys.argv[1:3] if len(sys.argv)>2 else ('','')
PC=dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11)
def midi(n,o): return PC[n[0]]+n.count('#')-n.count('b')+12*(int(o)+1)
def load(f):
    b=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout;return np.frombuffer(b,np.float32).reshape(-1,2).astype(np.float64)
def env(m,n=240): k=len(m)//n;return np.sqrt((m[:k*n].reshape(k,n)**2).mean(1)+1e-14)
def pitch(m,g): # near the named note, from all the partials together
    N=1<<17;s=m[:N];F=np.abs(np.fft.rfft(s*np.hanning(len(s)),N));fr=np.fft.rfftfreq(N,1/SR);c=np.arange(-90,91,2);f=440*2**((g-69+c/100)/12);H=sum(np.interp(f*h,fr,F)/h**.3 for h in range(1,9) if f[0]*h<6500);return g+c[int(np.argmax(H))]/100
def take(a): # one recording: cleaned under its lowest note, its attack found, its pitch measured
    f,g,kind,solo=a;x=load(f);m=x.mean(1) if np.abs(x.mean(1)).max()>.3*np.abs(x).max() else x[:,0];e=env(m);w=e[:int(1.2*SR)//240] if kind else e[:int(.9*SR)//240];top=w.max();i=int(np.argmax(w>.5*top));on=int(np.argmax(e>.08*top))
    s=i*240;p=pitch(m[s+int(.03*SR):s+int(.4*SR)],g) if kind else float(np.median([pitch(m[s+int(q*SR):s+int((q+.4)*SR)],g) for q in (.03,.25,.5,.75,1.,1.25,1.5)]));F=np.fft.rfft(x,axis=0);fr=np.fft.rfftfreq(len(x),1/SR)+1e-9;F*=(1/(1+(440*2**((p-69)/12)*.7/fr)**8))[:,None];x=np.fft.irfft(F,len(x),axis=0);return dict(f=os.path.basename(f),x=x,s=s,on=on*240,p=p,named=g,kind=kind)
def shift(x,r): # played r times as fast, from 0; band-limited by going through four times the rate
    n=len(x);k=int(n/r);F=np.fft.rfft(x,axis=0);Y=np.zeros((2*n+1,x.shape[1]),complex);Y[:len(F)]=F;y=np.fft.irfft(Y,4*n,axis=0)*4;t=np.arange(k)*r*4;i=t.astype(int);u=(t-i)[:,None];i=np.minimum(i,4*n-2);return y[i]*(1-u)+y[i+1]*u
def loud(x): F=np.abs(np.fft.rfft(x*np.hanning(len(x))[:,None],axis=0))**2;f=np.fft.rfftfreq(len(x),1/SR)+1e-9;A=12194**2*f**4/((f**2+20.6**2)*np.sqrt((f**2+107.7**2)*(f**2+737.9**2))*(f**2+12194**2));return 10*np.log10((F.sum(1)*A**2).sum()/len(x)**2+1e-14)
def tone(x,part): # less box, more bow
    dip,bite,air={'v':((420,-2.5),(3300,4.),3.),'a':((380,-3.),(2600,5.),4.),'c':((230,-3.),(2000,6.),5.)}[part];n=len(x);F=np.fft.rfft(x,2*n,axis=0);f=np.fft.rfftfreq(2*n,1/SR)+1e-9;b=lambda c,g,w:g*np.exp(-(np.log2(f/c)/w)**2);return np.fft.irfft(F*(10**((b(*dip,.8)+b(*bite,.9)+air/(1+(6000/f)**4))/20))[:,None],2*n,axis=0)[:n]
def files(): # (part, kind, dynamic, solo) -> recordings
    J=[]
    def add(key,pat,rx,kind,solo,oct=0):
        for f in sorted(glob.glob(pat)):
            q=re.search(rx,os.path.basename(f))
            if q: J.append((key,(f,midi(q[1],q[2])+12*oct,kind,solo)))
    n=r'([A-G][#b]?)(\d)'
    for d,s,v,z in ((0,'p','1','mp'),(1,'f','2','f')):
        add(('v',0,d,1),V+'/Solo Violin/Arco Vib/*.wav',n+'_'+s+r'\.',0,1);add(('v',1,d,1),V+'/Solo Violin/spic/*.wav','spic_'+n+'_v'+v,1,1,1);add(('v',2,d,1),V+'/Solo Violin/Pizz/*.wav',n+'_'+s,2,1)
        add(('v',0,d,0),V+'/Violin Section/susVib/*.wav',n+'_v'+v,0,0,1);add(('v',1,d,0),V+'/Violin Section/Spic/*.wav',n+'_v'+v,1,0,1);add(('v',2,d,0),V+'/Violin Section/Pizz/*.wav',n+'_v'+v,2,0,1)
        add(('a',0,d,0),V+'/Viola Section/susvib/*.wav',n+'_v'+v,0,0,1);add(('a',1,d,0),V+'/Viola Section/spic/*.wav',n+'_v'+v,1,0,1);add(('a',2,d,0),V+'/Viola Section/pizz/*.wav',n+'_v'+v,2,0,1)
        w='1' if d==0 else '3';add(('c',0,d,0),V+'/Cello Section/susvib/*.wav',n+'_v'+w,0,0,1);add(('c',1,d,0),V+'/Cello Section/spic/*.wav',n+'_v'+v,1,0,1);add(('c',2,d,0),V+'/Cello Section/pizzT/*.wav',n+'_v'+v,2,0,1)
        add(('c',0,d,1),C+'/sus/*.wav','^'+n+'_'+z+'_',0,1,1);add(('c',1,d,1),C+'/staccato/*.wav','^'+n+'_'+z+r'_?\d',1,1,1);add(('c',2,d,1),C+'/pizzcato/*.wav','^'+n+'_',2,1,1)
        add(('b',0,d,1),V+'/Solo Contrabass/SusVib/*.wav',n+'_v'+('1' if d==0 else '3'),0,1,1);add(('b',1,d,1),V+'/Solo Contrabass/Spic/*.wav',n+'_v'+('1' if d==0 else '3'),1,1,1);add(('b',2,d,1),V+'/Solo Contrabass/Pizz/*.wav',n+'_v1',2,1,1)
    return J
PLAN={ # part: lowest, highest, single players, where they sit (pan and level), how loud the section is behind them
 'v':(55,97,[(-.55,1.),(-.15,.9),(.25,.85),(.6,.75)],{0:.62,1:.8,2:.7}),'a':(48,78,[(-.4,.8),(.1,.7),(.5,.65)],{0:1.,1:1.15,2:1.1}),'c':(36,70,[(-.4,1.),(.05,.9),(.45,.8)],{0:.5,1:.6,2:.5})}
LONG={0:2.0,1:.44,2:.75};STEP={0:4,1:3,2:3};LEAD=.016 # seconds of a sound before its beat
def near(L,m,k,far): return sorted((t for t in L if abs(t['p']-m)<=far),key=lambda t:(abs(t['p']-m)>2.6,abs(t['p']-m)))[:k]
def lay(t,m,secs,cents=0.,late=0.): # one recording at pitch m, its attack put on the line
    r=2**((m-t['p']+cents/100)/12);a=max(0,t['s']-int((LEAD+.05)*SR*r));x=t['x'][a:a+int((secs+.2)*SR*r)];y=shift(x,r);off=int((t['s']-a)/r)-int((LEAD+late)*SR);y=y[max(0,off):] if off>=0 else np.vstack([np.zeros((-off,2)),y]);n=int(secs*SR);y=y[:n];y=np.vstack([y,np.zeros((n-len(y),2))]);h=int(.007*SR);y[:h]*=(.5-.5*np.cos(np.pi*np.arange(h)/h))[:,None];return y
def even(y): # a held note keeps its level: swells down, sags up a little
    w=int(.1*SR);s=np.sqrt(np.convolve((y**2).mean(1),np.ones(w)/w,'same')+1e-12);ref=np.median(s[int(.15*SR):int(1.5*SR)]);k=np.clip((np.arange(len(y))/SR-.06)/.12,0,1);g=np.clip((ref/np.maximum(s,ref*.3))**.8,.4,2.2);return y*(1+(g-1)*k)[:,None]
def unit(y,kind): c=y[int(.12*SR):int(1.2*SR)] if kind==0 else y[:int(.22*SR)];return y/np.sqrt((c**2).mean()+1e-14)
def build(a):
    part,kind,dyn,rr,m=a;lo,hi,seats,back=PLAN[part];secs=LONG[kind]*(1.25 if part=='c' and kind else 1);rng=np.random.default_rng(m*100+kind*10+dyn*3+rr);out=np.zeros((int(secs*SR),2))
    solo=B.get((part,kind,dyn,1),[]);
    if part=='a': solo=B[('c',kind,dyn,1)]+B[('v',kind,dyn,1)] # the violas' single players: a cello high up and a violin low down
    far=5.5 if part=='v' or kind==2 else 4.5;pool=near(solo,m,99,far);pool=[pool[(i+rr*len(seats))%len(pool)] for i in range(len(seats))] if part=='c' and len(pool) else [pool[i%len(pool)] for i in (range(len(seats)) if not rr else list(range(len(seats)))[::-1])] if pool else []
    used={}
    for (pan,lv),t in zip(seats,pool):
        k=used[t['f']]=used.get(t['f'],0)+1;y=lay(t,m,secs,rng.uniform(-5,5) if kind else (-6,5,-2,8)[len(used)%4],0 if kind==2 else rng.uniform(0,.006)+(.011 if k>1 else 0));y=unit(even(y) if kind==0 else y,kind).mean(1);th=(pan+1)*np.pi/4;lv*=.55 if k>1 else 1;out+=np.stack([y*np.cos(th),y*np.sin(th)],1)*lv
    S=near(B[(part,kind,dyn,0)],m,4,7);S=S[:2] if kind==1 or kind==2 else S[:1]
    if S: y=lay(S[rr%len(S)],m,secs);out+=unit(even(y) if kind==0 else y,kind)*back[kind]*1.2
    if part=='c' and m-12>=27: # the double bass
        L=near([t for t in B[('b',kind,dyn,1)] if t['p']>26],m-12,3,6)
        if L: y=lay(L[rr%len(L)],m-12,secs);out+=unit(even(y) if kind==0 else y,kind).mean(1)[:,None]*.45
    out=tone(out,part);t=np.arange(len(out))/SR
    if kind==0: # a bite at the front of the held notes: the short stroke of the same players, laid over the start
        k=B.get(('v' if part=='v' else 'c',1,dyn,1));q=near(k,m,2,6)
        for i,z in enumerate(q): y=unit(lay(z,m,.4,0),1).mean(1);n=len(y);u=np.arange(n)/SR;y=y*np.exp(-u/.07);th=(.3-.6*i+1)*np.pi/4;out[:n]+=tone(np.stack([y*np.cos(th),y*np.sin(th)],1),part)*.8
    else: out*=(1+.7*np.exp(-np.maximum(0,t-LEAD)/.03))[:,None];out*=np.exp(-np.maximum(0,t-(.2 if kind==1 else .35))/(.13 if kind==1 else .25))[:,None]
    f=int(.09*SR);out[-f:]*=np.linspace(1,0,f)[:,None];pk=np.abs(out).max();out*=.8/pk;c=out[int(.1*SR):int(1.2*SR)] if kind==0 else out[:int(.2*SR)];L=.6*loud(c)+.4*(10*np.log10((c**2).mean()+1e-14)-(8 if part=='c' else 5));e=env(out.mean(1),96);w=e[:int(.12*SR)//96];hit=int(np.argmax(w>.6*w.max()))*96/SR
    return a,out.astype(np.float32),round(hit,4),L
def init(p):
    global B;import pickle;B=pickle.load(open(p,'rb'))
if __name__=='__main__':
    import pickle;PK='/tmp/strings.pkl'
    if not os.path.exists(PK):
        J=files();D={}
        with ProcessPoolExecutor(4) as ex: T=list(ex.map(take,[j[1] for j in J],chunksize=8))
        for (key,_),t in zip(J,T): t['x']=t['x'][max(0,t['s']-int(.25*SR)):t['s']+int(3.6*SR)].astype(np.float32);t['s']=min(t['s'],int(.25*SR));D.setdefault(key,[]).append(t)
        pickle.dump(D,open(PK,'wb'))
    W=[(p,k,d,r,m) for p in 'vac' for k in (0,1,2) for m in range(PLAN[p][0]+(1 if k==0 else 0),PLAN[p][1]+2,STEP[k]) for d in ((0,1) if k<2 else (1,)) for r in ((0,1) if k==1 else (0,))]
    with ProcessPoolExecutor(4,initializer=init,initargs=(PK,)) as ex: R=list(ex.map(build,W,chunksize=4))
    out=[np.zeros((int(.05*SR),2),np.float32)];at=len(out[0]);Z=[]
    for (part,kind,dyn,rr,m),x,hit,L in R: Z.append([m,'vac'.index(part)*3+kind,round(at/SR,4),round(len(x)/SR,3),hit,round(float(10**((-24-L)/20)),3),dyn]);gap=np.zeros((int(.04*SR),2),np.float32);out+=[x,gap];at+=len(x)+len(gap)
    a=np.concatenate(out);print('zones',len(Z),'seconds',round(len(a)/SR,1));subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','libopus','-b:a','128k','-vbr','on','snd/strings.webm'],input=a.astype(np.float32).tobytes(),check=True);json.dump(Z,open('snd/quartet.json','w'));a.tofile('/tmp/quartet.f32');print(os.path.getsize('snd/strings.webm'))
    for k in range(9): q=[z for z in Z if z[1]==k];print(k,len(q),'gain',min(z[5] for z in q),float(np.median([z[5] for z in q])),max(z[5] for z in q),'hit ms',[round(z[4]*1000) for z in q])
