import json,wave,numpy as np
S=48000;OFF=.6
P=[("h1","Kalau seseorang mengaku nabi, bagaimana cara mengujinya?",[.13,.32,.85,1.2,1.92,2.44,2.69],3.4,[4,3]),
("h2","Periksa hidupnya.",[3.6,3.92],4.6,[2]),
("a1","Hidup Nabi Muhammad shallallahu ‘alaihi wasallam termasuk yang paling rinci tercatat di antara pembawa agama.",[4.91,5.08,5.28,5.76,6.4,6.76,7.28,7.84,8.16,8.56,8.96,9.64,9.8,10.04,10.4],11.28,[3,3,4,5]),
("a2","Sejarawan Kristen, Bosworth Smith, menulis:",[11.36,11.84,12.48,12.96,13.44],14.32,[2,3]),
("a3","di sini bukan bayang-bayang dan misteri, tapi sejarah.",[14.36,14.48,14.88,15.2,15.84,15.96,16.8,17.08],18.08,[3,3,2]),
("b1","Wajahnya, pakaiannya, makannya, sampai kebiasaannya di rumah, diriwayatkan.",[18.12,19.12,20.08,20.96,21.28,21.92,22.12,22.56],23.76,[3,4,1]),
("b2","Setiap periwayat pun diteliti kejujurannya.",[23.84,24.2,24.64,24.8,25.36],26.48,[3,2]),
("c1","Heraklius, kaisar Romawi, bertanya kepada Abu Sufyan, yang saat itu masih memusuhi beliau:",[26.56,27.36,27.68,28.36,28.76,29.04,29.24,29.84,30.0,30.24,30.68,30.96,31.44],32.24,[3,4,3,3]),
("c2","pernahkah kalian menuduhnya berdusta?",[32.32,32.76,33.08,33.52],34.4,[2,2]),
("c3","Jawabnya: tidak.",[34.44,35.4],36.08,[2]),
("c4","Kata Heraklius, orang yang tidak mau berdusta atas manusia, mustahil berdusta atas nama Allah.",[36.12,36.4,37.28,37.6,37.76,37.96,38.16,38.68,38.88,39.76,40.36,40.84,41.04,41.28],41.84,[2,4,3,3,2]),
("d1","Ajarannya pun jelas: sembah Allah yang Esa, shalat, jujur, sambung silaturahmi, jaga kehormatan.",[42.08,42.6,42.72,43.56,43.84,44.16,44.32,45.04,45.88,46.52,46.88,47.88,48.24],49.2,[3,4,2,2,2]),
("e1","Hidupnya terbuka, ajarannya terang.",[49.32,49.68,50.64,51.04],51.76,[2,2]),
("e2","Silakan periksa, lalu nilai dengan jujur.",[51.84,52.16,52.84,53.2,53.6,53.84],54.48,[2,4]),
("f1","Follow Kang Hamdan ya!",[54.6,54.77,54.96,55.28],55.76,[4])]
ph=[]
for i,s,t,e,c in P:
    w=s.split(); assert len(w)==len(t)==sum(c),(i,len(w),len(t),sum(c))
    ph.append(dict(id=i,s=round(t[0]+OFF,3),e=round(e+OFF,3),cut=c,w=[[a,round(b+OFF,3)] for a,b in zip(w,t)]))
json.dump(dict(ph=ph,dur=58),open('proj6/data.json','w'),ensure_ascii=False)
w=wave.open('el6/vo48.wav');a=np.frombuffer(w.readframes(w.getnframes()),np.int16);x=np.zeros(58*S,np.int16);o=int(OFF*S);n=min(len(a),len(x)-o);x[o:o+n]=a[:n]
w=wave.open('el6/vo_final.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(S);w.writeframes(x.tobytes())
# ganti ajakan follow dengan potongan rekaman yang jelas
def rd(p):
    w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)
v=rd('el6/vo_final.wav');s=rd('el2/vo48.wav')[int(49.05*S):int(50.22*S)].copy();s[:240]*=np.linspace(0,1,240);s[-1200:]*=np.linspace(1,0,1200)
a=int(55.14*S);rms=lambda q:np.sqrt((q[np.abs(q)>600]**2).mean());s*=rms(v[int(52*S):a])/rms(s);v[a:]=0;v[a:a+len(s)]=s
w=wave.open('el6/vo_final.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(S);w.writeframes(np.clip(v,-32768,32767).astype(np.int16).tobytes())
D=json.load(open('proj6/data.json'));f=D['ph'][-1];f['w']=[[x,t] for x,t in zip(['Follow','Kang','Hamdan','ya!'],[55.34,55.45,55.62,55.95])];f['s']=55.34;f['e']=56.3;json.dump(D,open('proj6/data.json','w'),ensure_ascii=False)
