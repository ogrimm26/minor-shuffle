# renders what test/sound.js wrote down, player by player, and reports loudness, balance and peaks
import json,numpy as np,subprocess,sys,wave
from concurrent.futures import ProcessPoolExecutor as X
SR=48000
def bank(f): 
    b=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout;return np.frombuffer(b,np.float32)
def one(a):
    name,L=a;B={k:bank('snd/%s.webm'%{'quartet':'strings'}.get(k,k)) for k in ('piano','quartet')};end=max(e['stop'] for e in L)+.2;N=int(end*SR);out={}
    for e in L:
        b=B[e['bank']];i0=int(e['t']*SR);n=int((e['stop']-e['t'])*SR)
        if n<=0: continue
        pos=e['o']*SR+np.arange(n)*e['r'];k=pos.astype(int);k=np.minimum(k,len(b)-2);fr=pos-pos.astype(int);y=b[k]*(1-fr)+b[k+1]*fr;t=np.arange(n)/SR+e['t'];g=np.zeros(n);v=0.
        ev=e['G']['gE']
        for j,q in enumerate(ev):
            m=t>=(q[2] if q[0]!='lin' else ev[j-1][2])
            if q[0]=='set': g[m]=q[1];v=q[1]
            elif q[0]=='lin':
                a0=ev[j-1][2];u=np.clip((t[m]-a0)/(q[2]-a0),0,1);g[m]=v+(q[1]-v)*u;v=q[1]
            else: g[m]=q[1]+(g[m]-q[1])*np.exp(-(t[m]-q[2])/q[3])
        y=y*g
        if 'f' in e: # second-order lowpass
            F=np.fft.rfft(y,2*n);f=np.fft.rfftfreq(2*n,1/SR);w=f/e['f'];y=np.fft.irfft(F/(1-w**2+1j*w/.75),2*n)[:n]
        o=out.setdefault(e['part'],np.zeros(N));z=min(N,i0+n);o[i0:z]+=y[:z-i0]
    return name,out
def lufs(x):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR)+1e-9;A=12194**2*f**4/((f**2+20.6**2)*np.sqrt((f**2+107.7**2)*(f**2+737.9**2))*(f**2+12194**2));return 10*np.log10((np.abs(F*A)**2).sum()*2/len(x)**2+1e-12)
if __name__=='__main__':
    D=json.load(open('/tmp/strokes.json'))
    with X(4) as ex:
        for name,o in ex.map(one,D.items()):
            m=sum(o.values());print(f'{name:28s} {len(m)/SR:5.1f}s all {lufs(m):6.1f} peak {np.abs(m).max():.2f} |',' '.join(f'{k} {lufs(v):.1f}' for k,v in sorted(o.items())));w=wave.open('/tmp/'+name+'.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(m*.7,-1,1)*32767).astype(np.int16).tobytes());w.close();np.savez('/tmp/'+name+'.npz',**o)
