import json,re,wave,numpy as np
from difflib import SequenceMatcher as SM
S=48000;OFF=.5;DUR=62
P=[("h","Konon, seorang raja di India sedang di atap istananya, lalu melihat bulan terbelah dua."),
("d1","Bagi umat Islam, peristiwa ini nyata."),("d2","Allah berfirman: saat Kiamat semakin dekat, bulan pun terbelah."),
("b1","Dalam Shahih Bukhari, Anas bin Malik meriwayatkan:"),("b2","penduduk Makkah meminta bukti, lalu Nabi shallallahu ‘alaihi wasallam memperlihatkan bulan terbelah dua,"),("b3","sampai Gua Hira terlihat di antaranya."),
("k1","Lalu raja itu?"),("k2","Dalam salah satu versi, ia bertanya tentang apa yang dilihatnya."),("k3","Setelah mendengar kabar tentang Nabi dari para musafir,"),("k4","ia pun masuk Islam dan berlayar menuju Arab."),
("q1","Ada yang bertanya: kalau bulan benar terbelah, kenapa bangsa lain tidak mencatatnya?"),("q2","Ulama biasa menjawab:"),("q3","peristiwanya singkat, terjadi malam hari, dan tidak semua wilayah bisa melihatnya."),
("j1","Kisah raja India ini sendiri diperdebatkan."),("j2","Ulama India, Syaikh Zainuddin, menilai cerita pertemuan raja itu dengan Nabi sedikit sekali benarnya."),
("z1","Jadi, dalil utamanya Al-Qur’an dan hadits shahih."),("z2","Kisah raja India adalah tradisi yang menarik."),("f","Follow Kang Hamdan ya!")]
A=json.load(open('el7/w.json'));n=lambda s:re.sub(r'[^a-z0-9]','',s.lower())
toks=[(i,w) for i,s in P for w in s.split()];a=[n(w) for _,w in toks];b=[n(w[0]) for w in A]
T=[None]*len(toks);E=[None]*len(toks)
for tag,i1,i2,j1,j2 in SM(None,a,b,autojunk=False).get_opcodes():
    if tag=='equal' or (tag=='replace' and i2-i1==j2-j1):
        for k in range(i2-i1): T[i1+k]=A[j1+k][1];E[i1+k]=A[j1+k][2]
    elif tag=='replace':
        s0=A[j1][1];e0=A[j2-1][2]
        for k in range(i2-i1): T[i1+k]=s0+(e0-s0)*k/(i2-i1);E[i1+k]=s0+(e0-s0)*(k+1)/(i2-i1)
for i in range(len(T)):
    if T[i] is None:
        j=i
        while j<len(T) and T[j] is None: j+=1
        t0=E[i-1] if i else 0;t1=T[j] if j<len(T) else t0+1.2
        for k in range(i,j): T[k]=t0+(t1-t0)*(k-i)/(j-i);E[k]=t0+(t1-t0)*(k-i+1)/(j-i)
ph=[]
for pid,s in P:
    ix=[k for k,(i,_) in enumerate(toks) if i==pid]
    ph.append(dict(id=pid,s=round(T[ix[0]]+OFF,3),e=round(E[ix[-1]]+OFF,3),w=[[toks[k][1],round(T[k]+OFF,3)] for k in ix]))
for p in ph:
    cut=[];c=0;L=0
    for k,(w,_) in enumerate(p['w']):
        if c and L+len(w)+1>26: cut.append(c);c=0;L=0
        c+=1;L+=len(w)+1
    cut.append(c);p['cut']=cut
w=wave.open('el7/vo48.wav');x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float);y=np.zeros(DUR*S);o=int(OFF*S);m=min(len(x),len(y)-o);y[o:o+m]=x[:m]
# ajakan follow: potongan rekaman yang sudah jelas
def rd(p):
    w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)
f=ph[-1];cutat=int((f['s']-.12)*S);s=rd('el2/vo48.wav')[int(49.05*S):int(50.22*S)].copy();s[:240]*=np.linspace(0,1,240);s[-1200:]*=np.linspace(1,0,1200)
rms=lambda q:np.sqrt((q[np.abs(q)>600]**2).mean());s*=rms(y[cutat-4*S:cutat])/rms(s);y[cutat:]=0;y[cutat:cutat+len(s)]=s
t0=cutat/S;f['w']=[[a,round(t0+t,3)] for a,t in zip(['Follow','Kang','Hamdan','ya!'],[.19,.3,.47,.8])];f['s']=f['w'][0][1];f['e']=round(t0+1.15,3)
w=wave.open('el7/vo_final.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(S);w.writeframes(np.clip(y,-32768,32767).astype(np.int16).tobytes())
json.dump(dict(ph=ph,dur=DUR),open('proj7/data.json','w'),ensure_ascii=False)
for p in ph: print(p['id'],p['s'],p['e'],len(p['w']),p['cut'])
