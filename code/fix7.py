import json,wave,subprocess,numpy as np
from PIL import Image
S=48000;DUR=71;CUT=45.15;NEW=45.35;off=NEW-.08
subprocess.run('ffmpeg -v error -y -i el7/fix.mp3 -ac 1 -ar 48000 el7/fix48.wav',shell=True,check=True)
def rd(p):
    w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)
old=rd('el7/vo_final.wav');n=rd('el7/fix48.wav');y=np.zeros(DUR*S);c=int(CUT*S);seg=old[:c].copy();seg[-480:]*=np.linspace(1,0,480);y[:c]=seg
rms=lambda q:np.sqrt((q[np.abs(q)>600]**2).mean());n*=rms(old[c-10*S:c])/rms(n);s=int(off*S);m=min(len(n),len(y)-s);y[s:s+m]+=n[:m]
w=wave.open('el7/vo_final2.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(S);w.writeframes(np.clip(y,-32768,32767).astype(np.int16).tobytes());w.close()
D=json.load(open('proj7/data_v1.json'));D['ph']=[p for p in D['ph'] if p['id'][0] not in 'jzf'];D['dur']=DUR
P=[("j1","Raja itu masuk Islam, menurut tradisi Muslim Malabar,",[.08,.52,.72,.96,1.76,2.08,2.48,2.8],3.44),
("j2","dan ini juga dicatat ulama India, Syaikh Zainuddin.",[3.56,3.8,4.0,4.24,4.6,5.08,5.52,5.76],6.8),
("j3","Yang masih diperdebatkan adalah waktunya, dan apakah ia sempat bertemu Nabi shallallahu ‘alaihi wasallam.",[6.88,7.04,7.28,8.08,8.4,9.44,9.68,10.08,10.24,10.64,11.0,11.28,11.84,12.2],12.96),
("z1","Jadi, dalil utama terbelahnya bulan adalah Al-Qur’an dan hadits shahih.",[13.03,13.8,14.08,14.4,14.96,15.36,15.72,16.4,16.56,16.88],17.6),
("z2","Sedangkan kisah raja India menjadi bagian dari tradisi masuknya Islam di Malabar.",[17.64,18.04,18.4,18.64,19.12,19.64,20.05,20.24,20.64,21.2,21.4,21.52],22.32),
("f","Follow Kang Hamdan ya!",[22.44,22.61,22.8,23.12],23.6)]
for i,s_,t,e in P:
    ws=s_.split();assert len(ws)==len(t),(i,len(ws),len(t));cut=[];k=0;L=0
    for x in ws:
        if k and L+len(x)+1>26: cut.append(k);k=0;L=0
        k+=1;L+=len(x)+1
    cut.append(k);D['ph'].append(dict(id=i,s=round(t[0]+off,3),e=round(e+off,3),cut=cut,w=[[a,round(b+off,3)] for a,b in zip(ws,t)]))
json.dump(D,open('proj7/data.json','w'),ensure_ascii=False)
tw,th=Image.open('moon/tuh_74.jpg').size;k=th/1050;ct=(0,int(th*.06),tw,int(th*.70))
Image.open('moon/tuh_74.jpg').convert('RGB').crop((0,ct[1],tw,ct[1]+ct[3])).save('proj7/t55.jpg',quality=90)
X=json.load(open('proj7/extra.json'));X['t55']=dict(w=tw,h=ct[3],hl=[[x*k,(yy-h/2)*k-ct[1],w_*k,h*k] for x,yy,w_,h in [[110,536,370,22],[110,559,370,22]]]);json.dump(X,open('proj7/extra.json','w'),ensure_ascii=False)
