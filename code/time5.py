import json,wave,subprocess,numpy as np
S=48000
P=[("p1","Benarkah Nabi Muhammad shallallahu ‘alaihi wasallam cuma tokoh fiktif?",[.13,.56,.8,1.2,1.72,2.0,2.56,2.8,3.12],3.8,[3,3,3]),
("p2","Di Barat, ada Robert Spencer yang menulis buku Did Muhammad Exist, untuk meragukan keberadaan beliau.",[4.07,4.2,4.72,5.0,5.2,5.76,5.88,6.24,6.8,7.04,7.6,8.44,8.64,9.2,9.68],10.48,[2,3,3,3,4]),
("p3","Di Indonesia pun ada yang ikut menyebut beliau tokoh fiktif.",[10.52,10.64,11.12,11.44,11.68,11.88,12.08,12.48,12.8,13.12],14.0,[3,4,3]),
("p4","Yang tepat: beliau bukan tokoh fiktif.",[14.08,14.24,15.04,15.56,16.0,16.28],16.96,[2,4]),
("p5","Catatan orang-orang non-Muslim sendiri menyebutnya.",[17.04,17.36,17.76,18.28,18.64],19.52,[3,2]),
("p6","Dua video ini jawabannya.",[19.59,19.76,20.08,20.32],21.12,[4]),
("p7","Kita mulai dari bagian pertama.",[21.17,21.36,21.76,22.0,22.44],23.04,[5])]
OFF=.6
ph=[]
for i,s,t,e,c in P:
    w=s.split(); assert len(w)==len(t)==sum(c),(i,len(w),len(t),sum(c))
    ph.append(dict(id=i,s=t[0]+OFF,e=e+OFF,cut=c,w=[[a,round(b+OFF,3)] for a,b in zip(w,t)]))
dur=24.0
json.dump(dict(ph=ph,dur=dur),open('proj5/data.json','w'),ensure_ascii=False)
def rd(p):
    subprocess.run(f'ffmpeg -v error -y -i {p} -ac 1 -ar {S} el4/t.wav',shell=True,check=True)
    w=wave.open('el4/t.wav');return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)
def wr(p,x):
    w=wave.open(p,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(S);w.writeframes(np.clip(x,-32768,32767).astype(np.int16).tobytes());w.close()
a=rd('el4/intro.mp3');x=np.zeros(int(dur*S));o=int(OFF*S);n=min(len(a),len(x)-o);x[o:o+n]=a[:n];wr('el4/intro_vo.wav',x)
# ganti dua kalimat "fiktif" pada rekaman lama
short=rd('el4/short.wav')
def seg(a,b):
    y=short[int(a*S):int(b*S)].copy();y[:240]*=np.linspace(0,1,240);y[-960:]*=np.linspace(1,0,960);return y
def rms(v):
    v=v[np.abs(v)>600];return np.sqrt((v**2).mean())
for proj,src,pid,cut,times,words,out in [('proj2','el2/vo_final.wav','e2',(.04,1.68),[.08,.64,1.0],"Tapi tokoh fiktif?",'el4/vo1.wav'),('proj3','el3/vo_final.wav','e3',(2.28,5.34),[2.32,3.12,3.4,3.6,3.92,4.24,4.48],"Jadi, masih mau bilang beliau tokoh fiktif?",'el4/vo2.wav')]:
    D=json.load(open(proj+'/data.json'));ids=[p['id'] for p in D['ph']];k=ids.index(pid);p=D['ph'][k];nx=D['ph'][k+1]
    v=rd(src);y=seg(*cut);s0=int((p['s']-.04)*S);s1=int((nx['s']-.08)*S)
    assert s0+len(y)<s1,(pid,(s0+len(y))/S,s1/S)
    y*=rms(v[s0:int(p['e']*S)])/rms(y);z=v[s0-480:s0].copy();v[s0:s1]=0;v[s0:s0+len(y)]=y;wr(out,v)
    t0=p['s']-.04-cut[0];p['w']=[[w,round(t+t0,3)] for w,t in zip(words.split(),times)];p['s']=p['w'][0][1];p['e']=round(t0+cut[1]-.06,3)
    json.dump(D,open(proj+'/data.json','w'),ensure_ascii=False);print(pid,p['s'],p['e'],'sebelum',nx['s'])
