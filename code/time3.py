import json,wave,subprocess,numpy as np
R=[("h1","Ada yang bilang Nabi Muhammad shallallahu ‘alaihi wasallam itu tokoh fiksi.",[.2,.32,.56,1.04,1.36,1.76,2.2,2.52,2.92,3.12,3.44],3.93),
("h2","Padahal, orang yang menolak beliau pun mencatatnya.",[4.19,5.12,5.36,5.52,5.84,6.32,6.453],7.17),
("a1","Sekitar tahun 634, naskah Kristen Doctrina Jacobi menyebut seorang nabi muncul di antara bangsa Arab.",[7.47,7.96,8.16,9.64,10.16,10.48,10.96,11.6,12.08,12.48,12.88,13.4,13.52,13.84,14.08],14.41),
("a2","Namanya belum ditulis.",[14.72,15.2,15.36],15.95),
("b1","Sekitar tahun 640, namanya muncul.",[16.29,16.64,16.92,18.16,18.52],18.98),
("b2","Thomas, imam gereja Suriah, mencatat perang di dekat Gaza melawan orang Arab Muhammad.",[19.4,20.0,20.24,20.68,21.16,21.68,22.0,22.12,22.4,22.88,23.36,23.6,23.84],24.26),
("c1","Tahun 660-an, catatan Armenia yang dikaitkan dengan Uskup Sebeos lebih rinci.",[24.66,24.96,26.32,26.72,27.28,27.4,27.92,28.16,28.56,29.04,29.24],29.7),
("c2","Muhammad seorang pedagang, mengajarkan Tuhan Abraham, dan paham kisah Musa.",[30.1,30.64,30.96,31.65,32.2,32.48,33.2,33.36,33.76,34.08],34.44),
("d1","Abad kedelapan, Bapa Gereja Yohanes dari Damaskus mengkritik beliau dengan keras.",[34.78,35.04,35.84,36.16,36.48,36.92,37.12,37.76,38.4,38.72,38.96],39.4),
("d2","Tapi ia menulisnya sebagai orang nyata.",[39.6,40.16,40.4,40.88,41.24,41.4],41.8),
("e1","Catatan ini tidak membuktikan kenabian, itu soal iman.",[42.1,42.64,42.88,43.093,43.6,44.5,44.8,45.04],45.49),
("e2","Tapi tokoh fiksi?",[45.78,46.24,46.56],47.02),
("e3","Sejarah berkata tidak.",[47.25,47.92,48.32],48.81),
("f1","Follow Kang Hamdan ya, biar nggak ketinggalan video berikutnya!",[49.03,49.333,49.52,49.84,50.24,50.4,50.533,51.04,51.28],51.83)]
CUT=[(7.32,.35,.02),(16.22,.45,.09),(24.46,.4,.02),(34.61,.4,.02),(41.95,.4,.02),(47.13,.35,.02),(48.92,.4,.02)]
sh=lambda x:1+x+sum(g for c,g,_ in CUT if x>c)
ph=[]
for i,s,t,e in R:
    w=s.split(); assert len(w)==len(t),(i,len(w),len(t)); ph.append(dict(id=i,s=round(sh(t[0]),3),e=round(sh(e),3),w=[[a,round(sh(b),3)] for a,b in zip(w,t)]))
VO=sh(51.83); dur=int(np.ceil(VO+1.5)); json.dump(dict(ph=ph,dur=dur),open('proj2/data.json','w'),ensure_ascii=False)
print('akhir suara',VO,'durasi',dur,'frame',dur*30); print({p['id']:(p['s'],p['e']) for p in ph})
subprocess.run('ffmpeg -v error -y -i el2/t2.mp3 -ac 1 -ar 48000 el2/vo48.wav',shell=True,check=True)
w=wave.open('el2/vo48.wav');a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float);S=48000;
subprocess.run('ffmpeg -v error -y -i el2/t1.mp3 -ac 1 -ar 48000 el2/vo48b.wav',shell=True,check=True)
w=wave.open('el2/vo48b.wav');b=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float);n=int(4.07*S);print('sambungan',np.abs(a[n-960:n+960]).max(),np.abs(b[n-960:n+960]).max(),'rms',np.sqrt((a[:n]**2).mean()),np.sqrt((b[:n]**2).mean()))
f=np.linspace(0,1,960);b2=b[:n+480].copy();a=a.copy();a[:n-480]=b2[:n-480];a[n-480:n+480]=b[n-480:n+480]*(1-f)+a[n-480:n+480]*f
o=[np.zeros(S)];p=0
for c,g,r in CUT:
    k,n=int(c*S),int(r*S);env=np.convolve(np.abs(a[k-n-480:k+n+480]),np.ones(480)/480,'same')[480:-480];j=k-n+int(env.argmin());seg=a[p:j].copy();seg[-360:]*=np.linspace(1,0,360);o+=[seg,np.zeros(int(g*S))];p=j;print('potong',round(j/S,3),'tingkat',round(env.min()))
q=a[p:].copy();q[:240]*=np.linspace(0,1,240);o.append(q);x=np.concatenate(o);x=np.concatenate([x,np.zeros(max(0,dur*S-len(x)))])[:dur*S]
w=wave.open('el2/vo_final.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(S);w.writeframes(x.astype(np.int16).tobytes())
