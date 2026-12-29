import json,wave,numpy as np
S=48000
def rd(p):
    w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)
def wr(p,x):
    w=wave.open(p,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(S);w.writeframes(np.clip(x,-32768,32767).astype(np.int16).tobytes());w.close()
orig=rd('el3/vo_final.wav');cur=rd('el4/vo2.wav');D=json.load(open('proj3/data.json'));P={p['id']:p for p in D['ph']}
# awal "Follow" diambil utuh dari rekaman asli (mulai jeda sisipan), digeser 0,4 detik
a=int(51.05*S);tail=orig[a:].copy();tail[:240]*=np.linspace(0,1,240);sh=int(.4*S)
cur[a:]=0;b=a+sh;cur[b:]=tail[:len(cur)-b]
wr('el4/vo2.wav',cur)
for w in P['f1']['w']: w[1]=round(w[1]+.4,3)
P['f1']['s']=round(P['f1']['s']+.4,3);P['f1']['e']=round(P['f1']['e']+.4,3)
json.dump(D,open('proj3/data.json','w'),ensure_ascii=False)
q=orig[int(50.9*S):int(52.0*S)];print('tingkat per 50ms dari 50.9:',[int(np.abs(q[i:i+2400]).max()) for i in range(0,len(q),2400)]);print('e3',P['e3']['s'],P['e3']['e'],'f1',P['f1']['s'],P['f1']['e'])
