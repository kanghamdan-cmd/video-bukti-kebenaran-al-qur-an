import numpy as np,wave
SR=48000;D=58;N=SR*D;t=np.arange(N)/SR;rg=np.random.default_rng(3)
pad=np.zeros((2,N));sfx=np.zeros((2,N));bell=np.zeros((2,N))
# bantalan nada lembut: tiap akor saling menyilang, tanpa ketukan
ch=[(0,[73.4,110,146.8,220,293.7]),(18,[65.4,98,130.8,196,261.6]),(28,[58.3,87.3,116.5,174.6,293.7]),(39.8,[65.4,98,155.6,196,293.7]),(50.6,[73.4,110,146.8,220,370])]
for i,(a,f) in enumerate(ch):
    b=ch[i+1][0] if i+1<len(ch) else D+2
    e=np.clip((t-a+1.5)/3,0,1)*np.clip((b+1.5-t)/3,0,1); e=np.sin(e*np.pi/2)
    for j,q in enumerate(f):
        for c in (0,1):
            for dt in (-.35,.35):
                p=rg.random()*6.28; pad[c]+=e*(.9/(1+j*.55))*(np.sin(2*np.pi*(q+dt+c*.13)*t+p)+.16*np.sin(4*np.pi*(q+dt)*t+p))*(1+.18*np.sin(2*np.pi*(.07+.02*j)*t+c+j))
pad*=np.clip(t/1.2,0,1)*np.clip((D-t)/2.4,0,1); pad/=np.abs(pad).max()
def bands(n):
    X=np.fft.rfft(rg.standard_normal(n));fr=np.fft.rfftfreq(n,1/SR);o=[]
    for c in (180,350,700,1300,2400,4200): 
        y=np.fft.irfft(X*np.exp(-(np.log2(np.maximum(fr,1)/c))**2/.35),n);o.append(y/np.std(y))
    return o
def whoosh(at,d,g,up=True):
    n=int(d*SR);x=np.linspace(0,1,n);B=bands(n);pos=(x if up else 1-x)*5;y=sum(b*np.exp(-(pos-i)**2/1.2) for i,b in enumerate(B))*np.sin(np.pi*x)**2
    s=int(at*SR);m=min(n,N-s)
    for c in (0,1): sfx[c,s:s+m]+=g*(y*(1-x*.5 if c==0 else .5+x*.5))[:m]
def ting(at,f,g,d=1.8):
    n=int(d*SR);x=np.arange(n)/SR;y=sum(a*np.sin(2*np.pi*f*r*x)*np.exp(-x*k) for r,a,k in((1,1,3),(2.01,.45,5),(3.03,.18,8)))*np.clip(x/.004,0,1);s=int(at*SR);m=min(n,N-s);bell[:,s:s+m]+=g*y[:m]
def thud(at,g):
    n=int(.9*SR);x=np.arange(n)/SR;y=np.sin(2*np.pi*(46*x+22*(1-np.exp(-x*14))/14))*np.exp(-x*5);s=int(at*SR);m=min(n,N-s);sfx[:,s:s+m]+=g*y[:m]
def tick(at,g):
    n=int(.05*SR);x=np.arange(n)/SR;y=rg.standard_normal(n)*np.exp(-x*160)+.7*np.sin(2*np.pi*900*x)*np.exp(-x*90);s=int(at*SR);sfx[:,s:s+n]+=g*y
for a,u in((6.2,1),(17.8,0),(27.6,1),(39.5,1),(50.3,0)): whoosh(a,.85,.055,bool(u))
for a,f in((6.65,587),(18.3,587),(28.1,587),(41.95,587)): ting(a,f,.09)
ting(5.25,880,.07,2.4);ting(39.0,880,.08,2.2);ting(21.76,740,.07);ting(46.7,440,.08,2.4)
whoosh(9.8,1.5,.03,False);thud(5.25,.3);thud(31.1,.3);thud(39.0,.28)
for i in range(14): tick(24.0+i*.115,.05)
whoosh(53.0,.55,.05);whoosh(53.35,.45,.035);whoosh(53.6,.4,.03)
def wr(n,x):
    w=wave.open(n,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x.T,-1,1)*32767).astype(np.int16).tobytes());w.close()
wr('proj/pad.wav',pad*.7);wr('proj/sfx.wav',sfx);wr('proj/bell.wav',bell)
