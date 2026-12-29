import json,wave,numpy as np
# waktu mulai kata pada rekaman ElevenLabs (rekaman 2) dan akhir tiap frasa
R=[("h1",[.067,.32,.64,1.04],1.52),("h2",[1.84,2.16,2.4,2.8,2.96,3.28,4.01,4.48],5.03),
("a1",[5.44,6.16],6.88),("a2",[7.2,7.32,7.92,8.16,8.88,9.28,9.6,9.92,10.16,10.64,11.28,11.64],12.08),("a3",[12.3,12.64,13.26,13.493,13.84,14.48,14.76,15.04],15.6),
("b1",[15.99,16.64],17.4),("b2",[17.66,17.96,18.28,18.94,19.4,19.76,20.04,20.32,20.48],20.95),("b3",[21.19,21.44,21.68,21.92,22.6,22.88,23.16,23.84,24.32,24.64,24.8],25.17),
("c1",[25.51,26.23,26.64,26.88],27.18),("c2",[27.4,27.76,28.133,28.72,29.38,29.893,30.71,31.24,31.44,31.68,32.0,32.24,32.64],32.98),("c3",[33.25,33.64,34.29,34.92,35.36],35.62),
("d1",[35.98,36.44,36.72],37.15),("d2",[37.42,37.92,38.28,38.72,39.333,39.52,40.0,40.24,40.64,40.8,40.96],41.36),("d3",[41.58,41.947,42.24,42.48,43.18,43.6,43.92],44.55),
("e1",[44.885,45.28,45.56,45.68,45.92],46.2),("e2",[46.4,46.68,47.56,48.32,48.52,48.96],49.33),("f1",[49.57,49.893,50.08,50.4,50.71,50.92,51.04,51.64,51.8],52.32)]
CUT=[(5.24,.4),(15.8,.4),(25.34,.4),(35.8,.4),(44.72,.4),(49.45,.5)]  # tambahan jeda di tengah hening antarbagian
sh=lambda x:1.0+x+sum(g for c,g in CUT if x>c)
D=json.load(open('proj/data.json')); old={p['id']:p for p in D['ph']}
nph=[]
for i,t,e in R:
    ws=[w for w,_ in old[i]['w']] if i in old else "Follow Kang Hamdan ya, biar nggak ketinggalan video berikutnya!".split()
    assert len(ws)==len(t),(i,len(ws),len(t)); nph.append(dict(id=i,s=round(sh(t[0]),3),e=round(sh(e),3),w=[[w,round(sh(x),3)] for w,x in zip(ws,t)]))
N={p['id']:p for p in nph}
key=dict(h2=[1,6],a1=[1],a2=[1,4,7,9],a3=[1],b1=[1],b2=[4],b3=[3,7],c1=[1],c2=[2,4,10],c3=[3],d1=[2],d2=[2,6,9],d3=[4],e1=[2],e2=[2,4])
A=[[0,0]]
for p in D['ph']:
    q=N[p['id']];A.append([q['s'],p['s']])
    for k in key.get(p['id'],[]):A.append([q['w'][k][1],p['w'][k][1]])
A.append([N['e2']['e'],old['e2']['e']])
B=[A[0]]
for a in A[1:]:
    if a[0]-B[-1][0]>=.35 and a[1]-B[-1][1]>=.3: B.append(a)
sl=[(b[1]-a[1])/(b[0]-a[0]) for a,b in zip(B,B[1:])]
VO=sh(52.32); dur=int(np.ceil(VO+1.5)); D.update(nph=nph,anchor=B,dur=dur); json.dump(D,open('proj/data.json','w'),ensure_ascii=False)
print('akhir suara',VO,'durasi',dur,'frame',dur*30,'| kecepatan animasi',round(min(sl),2),'-',round(max(sl),2)); print([(round(a[0],2),round(s,2)) for a,s in zip(B,sl) if s>1.5 or s<.7])
# susun suara dengan jeda tambahan
import subprocess
subprocess.run('ffmpeg -v error -y -i el/t2.mp3 -ac 1 -ar 48000 el/vo48.wav',shell=True,check=True)
w=wave.open('el/vo48.wav');a=np.frombuffer(w.readframes(w.getnframes()),np.int16);SR=48000;o=[np.zeros(SR,np.int16)];p=0
for c,g in CUT:
    k=int(c*SR);j=k-600+int(np.argmin(np.abs(a[k-600:k+600].astype(int))));seg=a[p:j].astype(float);seg[-480:]*=np.linspace(1,0,480);o+=[seg.astype(np.int16),np.zeros(int(g*SR),np.int16)];p=j
o.append(a[p:]);x=np.concatenate(o);x=np.concatenate([x,np.zeros(max(0,dur*SR-len(x)),np.int16)])[:dur*SR]
w=wave.open('el/vo_final.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(x.tobytes())
# bentuk energi musik per detik
w=wave.open('el/m.wav');m=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2).mean(1)/32768
print('musik dB/detik',[int(round(20*np.log10(np.sqrt(np.mean(m[i*SR:(i+1)*SR]**2))+1e-6))) for i in range(len(m)//SR)])
