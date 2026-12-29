import numpy as np,wave
SR=48000;D=58;N=SR*D;t=np.arange(N)/SR;rg=np.random.default_rng(3)
import json
A=np.array(json.load(open('proj/data.json'))['anchor']);T=lambda o:float(np.interp(o,A[:,1],A[:,0]))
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
for a,u in((6.2,1),(17.8,0),(27.6,1),(39.5,1),(50.3,0)): whoosh(T(a),.85,.05,bool(u))
whoosh(T(9.8),1.5,.028,False)
for a in (5.25,31.1,39.0): thud(T(a),.26)
for i in range(14): tick(T(24.0+i*.115),.04)
for a,g in((53.0,.05),(53.35,.035),(53.6,.03)): whoosh(T(a),.5,g)
def wr(n,x):
    w=wave.open(n,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x.T,-1,1)*32767).astype(np.int16).tobytes());w.close()
wr('proj/sfx2.wav',sfx)
