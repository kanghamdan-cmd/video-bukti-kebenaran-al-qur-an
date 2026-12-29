import json,wave,numpy as np,subprocess
S=48000
def rd(p):
    w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)
def wr(p,x):
    w=wave.open(p,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(S);w.writeframes(np.clip(x,-32768,32767).astype(np.int16).tobytes());w.close()
subprocess.run('ffmpeg -v error -y -i el4/s2.mp3 -ac 1 -ar 48000 el4/s2r.wav',shell=True,check=True)
a=rd('el4/s2r.wav');F=480
loud=np.array([np.abs(a[i:i+F]).max()>900 for i in range(0,len(a),F)])
# buang hening panjang, sisakan paling banyak 90 ms di setiap jeda
keep=[];q=0
for i,l in enumerate(loud):
    q=0 if l else q+1
    if l or q<=9: keep.append(i)
while keep and not loud[keep[0]]: keep.pop(0)
y=np.concatenate([a[i*F:(i+1)*F] for i in keep]);wr('el4/s2t.wav',y);L=len(y)/S
sp=max(1.0,L/3.9);subprocess.run(f'ffmpeg -v error -y -i el4/s2t.wav -af atempo={sp:.4f} el4/s2f.wav',shell=True,check=True)
y=rd('el4/s2f.wav');print('panjang',L,'tempo',sp,'hasil',len(y)/S)
orig=rd('el3/vo_final.wav');cur=rd('el4/vo2.wav');D=json.load(open('proj3/data.json'));P={p['id']:p for p in D['ph']}
s0=int(48.2*S);sh=int(.9*S);a0=int(51.05*S)
cur[s0:]=0
y=y.copy();y[:240]*=np.linspace(0,1,240);y[-960:]*=np.linspace(1,0,960)
ref=orig[s0:int(50.6*S)];rms=lambda v:np.sqrt((v[np.abs(v)>600]**2).mean());y*=rms(ref)/rms(y)
cur[s0:s0+len(y)]=y
tail=orig[a0:].copy();tail[:240]*=np.linspace(0,1,240);b=a0+sh;assert s0+len(y)<b+int(.2*S);cur[b:]+=tail[:len(cur)-b];wr('el4/vo2.wav',cur)
# waktu kata untuk caption
pos={k:n for n,k in enumerate(keep)}
def mp(t):
    i=int(t*S/F); 
    while i not in pos and i<len(loud)-1: i+=1
    return 48.2+pos.get(i,len(keep)-1)*F/S/sp
P['e3']['w']=[[w,round(mp(t),3)] for (w,_),t in zip(P['e3']['w'],[.24,1.56,1.84,2.08,3.04,4.08,4.4])];P['e3']['s']=P['e3']['w'][0][1];P['e3']['e']=round(48.2+len(y)/S,3)
for w in P['f1']['w']: w[1]=round(w[1]+.5,3)
P['f1']['s']=round(P['f1']['s']+.5,3);P['f1']['e']=round(P['f1']['e']+.5,3)
json.dump(D,open('proj3/data.json','w'),ensure_ascii=False);print(P['e3'],P['f1']['s'],P['f1']['e'])
