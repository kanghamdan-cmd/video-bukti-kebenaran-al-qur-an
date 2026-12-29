import json,wave,subprocess,numpy as np
R=[("h1","Bagian dua.",[.08,.48],.88),
("h2","Kali ini, ada catatan yang ditulis di lembar kosong sebuah Bible.",[1.28,1.52,2.16,2.4,2.84,3.0,3.4,3.52,3.84,4.24,4.64],5.12),
("a1","Sekitar tahun 636, hanya empat tahun setelah beliau wafat,",[5.58,5.92,6.24,7.84,8.16,8.4,8.8,9.12,9.36],10.0),
("a2","seseorang mencoretkan berita perang di Suriah.",[10.04,10.56,11.12,11.44,11.76,11.96],12.52),
("a3","Halamannya sudah rusak, tapi nama Muhammad masih terbaca.",[12.72,13.16,13.48,14.13,14.48,14.8,15.36,15.6],16.36),
("b1","Tahun 660-an, sebuah kronik Kristen Suriah Timur menulis:",[16.56,16.88,18.32,18.64,18.96,19.36,19.68,20.0],20.56),
("b2","anak-anak Ismail datang sebanyak pasir di pantai,",[20.88,21.32,21.92,22.4,22.8,23.2,23.36],24.0),
("b3","dan pemimpin mereka adalah Muhammad.",[24.08,24.2,24.68,25.2,25.6],26.16),
("c1","Sekitar tahun 724, ada daftar penguasa Arab berbahasa Suriah.",[26.48,26.88,27.2,28.64,28.88,29.2,29.76,30.0,30.6],31.04),
("c2","Judulnya: riwayat hidup Muhammad, utusan Allah.",[31.28,32.16,32.72,32.96,33.68,34.16],34.56),
("c3","Daftar ini diduga disalin dari sumber Muslim,",[34.88,35.32,35.52,35.96,36.36,36.56,36.88],37.52),
("c4","jadi bukan pengakuan iman orang Kristen.",[37.68,37.92,38.24,38.64,38.88,39.2],39.6),
("e1","Tapi satu hal jelas:",[39.91,40.32,40.64,40.8],41.36),
("e2","namanya tercatat, dari generasi ke generasi.",[41.6,42.0,42.84,43.12,43.76,43.92],44.56),
("e3","Jadi, masih mau bilang beliau tokoh fiksi?",[45.0,45.68,45.88,46.08,46.32,46.56,46.84],47.36),
("f1","Follow Kang Hamdan ya, biar nggak ketinggalan video berikutnya!",[47.88,47.96,48.16,48.48,48.92,49.08,49.2,49.76,50.0],50.8)]
CUT=[(5.35,.4,.05),(12.62,.3,.05),(16.46,.45,.06),(26.32,.45,.08),(39.72,.35,.05),(44.72,.35,.08),(47.55,.4,.06)]
sh=lambda x:1+x+sum(g for c,g,_ in CUT if x>c)
ph=[]
for i,s,t,e in R:
    w=s.split(); assert len(w)==len(t),(i,len(w),len(t)); ph.append(dict(id=i,s=round(sh(t[0]),3),e=round(sh(e),3),w=[[a,round(sh(b),3)] for a,b in zip(w,t)]))
VO=sh(50.8); dur=int(np.ceil(VO+1.5)); json.dump(dict(ph=ph,dur=dur),open('proj3/data.json','w'),ensure_ascii=False)
print('akhir suara',VO,'durasi',dur,'frame',dur*30); print({p['id']:(p['s'],p['e']) for p in ph})
subprocess.run('ffmpeg -v error -y -i el3/t2.mp3 -ac 1 -ar 48000 el3/vo48.wav',shell=True,check=True)
w=wave.open('el3/vo48.wav');a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float);S=48000;

o=[np.zeros(S)];p=0
for c,g,r in CUT:
    k,n=int(c*S),int(r*S);env=np.convolve(np.abs(a[k-n-480:k+n+480]),np.ones(480)/480,'same')[480:-480];j=k-n+int(env.argmin());seg=a[p:j].copy();seg[-360:]*=np.linspace(1,0,360);o+=[seg,np.zeros(int(g*S))];p=j;print('potong',round(j/S,3),'tingkat',round(env.min()))
q=a[p:].copy();q[:240]*=np.linspace(0,1,240);o.append(q);x=np.concatenate(o);x=np.concatenate([x,np.zeros(max(0,dur*S-len(x)))])[:dur*S]
w=wave.open('el3/vo_final.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(S);w.writeframes(x.astype(np.int16).tobytes())
