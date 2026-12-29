import numpy as np,wave
SR=48000;D=62;N=SR*D;t=np.arange(N)/SR;rg=np.random.default_rng(3)
import json
PH={p['id']:p for p in json.load(open('proj7/data.json'))['ph']}
W=lambda i,k:PH[i]['w'][k][1]
sfx=np.zeros((2,N))
def bands(n):
    X=np.fft.rfft(rg.standard_normal(n));fr=np.fft.rfftfreq(n,1/SR);o=[]
    for c in (180,350,700,1300,2400,4200): 
        y=np.fft.irfft(X*np.exp(-(np.log2(np.maximum(fr,1)/c))**2/.35),n);o.append(y/np.std(y))
    return o
def whoosh(at,d,g,up=True):
    n=int(d*SR);x=np.linspace(0,1,n);B=bands(n);pos=(x if up else 1-x)*5;y=sum(b*np.exp(-(pos-i)**2/1.2) for i,b in enumerate(B))*np.sin(np.pi*x)**2
    s=int(at*SR);m=min(n,N-s)
    for c in (0,1): sfx[c,s:s+m]+=g*(y*(1-x*.5 if c==0 else .5+x*.5))[:m]
def thud(at,g):
    n=int(.9*SR);x=np.arange(n)/SR;y=np.sin(2*np.pi*(46*x+22*(1-np.exp(-x*14))/14))*np.exp(-x*5);s=int(at*SR);m=min(n,N-s);sfx[:,s:s+m]+=g*y[:m]
def tick(at,g):
    n=int(.05*SR);x=np.arange(n)/SR;y=rg.standard_normal(n)*np.exp(-x*160)+.7*np.sin(2*np.pi*900*x)*np.exp(-x*90);s=int(at*SR);sfx[:,s:s+n]+=g*y
def mark(at,d,g):   # gesekan stabilo
    n=int(d*SR);x=np.arange(n)/SR;B=bands(n);y=(B[4]*.7+B[5]*.6)*np.sin(np.pi*np.linspace(0,1,n))**.6*(1+.35*np.sin(2*np.pi*23*x));s=int(at*SR);sfx[:,s:s+n]+=g*y
for k in ('d1','b1','k1','q1','j1','z1'): whoosh(PH[k]['s']-.45,.7,.04)
for i,k,d in (('b2',0,.5),('b2',9,.5),('k2',5,.3),('k3',1,.3),('k4',2,.3),('k4',5,.3),('q3',1,.3),('q3',3,.3),('q3',7,.3),('j2',10,1.2),('z1',3,.3),('z1',5,.3)): mark(W(i,k),d,.018)
whoosh(W('h',11)-.4,1.2,.05,False);thud(W('h',11)-.3,.34);thud(W('j2',12),.22);thud(PH['f']['s']-.2,.25)
def wr(n,x):
    w=wave.open(n,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x.T,-1,1)*32767).astype(np.int16).tobytes());w.close()
wr('proj7/sfx.wav',sfx)
