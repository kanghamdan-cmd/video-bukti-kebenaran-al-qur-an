import json,wave,sys,numpy as np
from piper import PiperVoice, SynthesisConfig
SR=22050
# (id, teks layar/naskah, teks untuk mesin suara, jeda sesudahnya)
L=[
("h1","Dari mana Al-Qur'an berasal?","Dari mana Alkur-an berasal?",.25),
("h2","Ini tiga alasan umat Islam yakin: dari Allah.","Ini tiga alasan umat Islam yakin, dari Al-lah.",.45),
("a1","Pertama, pembawanya.","Pertama, pembawanya.",.18),
("a2","Di Makkah, abad ketujuh, wahyu turun kepada Nabi Muhammad shallallahu 'alaihi wasallam.","Di Makkah, abad ketujuh, wahyu turun kepada Nabi Muhammad, sollallahu alaihi wasallam.",.18),
("a3","Beliau ummi: tidak membaca kitab, tidak pula menulisnya.","Beliau ummi, tidak membaca kitab, tidak pula menulisnya.",.45),
("b1","Kedua, tantangannya.","Kedua, tantangannya.",.18),
("b2","Yang ragu ditantang: buatlah satu surah saja yang semisal.","Yang ragu, ditantang: buatlah satu surah saja yang semisal.",.2),
("b3","Empat belas abad berlalu, umat Islam meyakini belum ada yang mampu.","Empat belas abad berlalu, umat Islam meyakini belum ada yang mampu.",.45),
("c1","Ketiga, kabar masa depan.","Ketiga, kabar masa depan.",.18),
("c2","Saat Romawi dikalahkan Persia, Al-Qur'an mengabarkan: mereka akan menang lagi dalam beberapa tahun.","Saat Romawi dikalahkan Persia, Alkur-an mengabarkan: mereka akan menang lagi, dalam beberapa tahun.",.18),
("c3","Sejarah mencatat, Romawi berbalik menang.","Sejarah mencatat, Romawi berbalik menang.",.45),
("d1","Bagaimana dengan sains?","Bagaimana dengan sains?",.18),
("d2","Al-Qur'an menyebut tahapan janin, juga pertemuan air tawar dan air asin.","Alkur-an menyebut tahapan janin, juga pertemuan air tawar dan air asin.",.18),
("d3","Itu tanda untuk direnungkan, bukan rumus laboratorium.","Itu tanda untuk direnungkan, bukan rumus laboratorium.",.45),
("e1","Jangan berhenti di video ini.","Jangan berhenti di video ini.",.18),
("e2","Buka mushafnya, baca, dan renungkan sendiri.","Buka mus-hafnya, baca, dan renungkan sendiri.",0),
]
v=PiperVoice.load('voice/id_ID-news_tts-medium.onnx')
np.random.seed(7)
out=[];t=0;tl=[]
for k,txt,say,gap in L:
    a=np.concatenate([c.audio_float_array for c in v.synthesize(say,syn_config=SynthesisConfig(length_scale=.93,noise_scale=.45,noise_w_scale=.3))])
    nz=np.where(np.abs(a)>.012)[0]; a=a[max(0,nz[0]-400):nz[-1]+1200]   # buang hening di tepi
    f=np.linspace(0,1,200); a[:200]*=f; a[-600:]*=np.linspace(1,0,600)
    tl.append(dict(id=k,text=txt,start=round(t,3),end=round(t+len(a)/SR,3)))
    print(k,tl[-1]['start'],tl[-1]['end'],''.join(''.join(p) for p in v.phonemize(say)))
    out+= [a,np.zeros(int(gap*SR),np.float32)]; t+=len(a)/SR+int(gap*SR)/SR
a=np.concatenate(out); a=a/np.abs(a).max()*.9
w=wave.open('proj/vo.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((a*32767).astype(np.int16).tobytes());w.close()
json.dump(tl,open('proj/tl.json','w'),ensure_ascii=False,indent=1)
print('kata',sum(len(x[1].split()) for x in L),'durasi',len(a)/SR)
