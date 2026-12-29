import json,wave,sys,numpy as np
from faster_whisper import WhisperModel
i0,i1,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
tl=json.load(open('proj/tl.json')); T0=max(0,tl[i0]['start']-.05); T1=tl[i1]['end']+.1
w=wave.open('proj/vo16.wav'); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
a=a[int(T0*16000):int(T1*16000)]
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=2)
s,_=m.transcribe(a,language='id',beam_size=3,word_timestamps=True)
W=[]
for x in s:
    print(f'[{x.start+T0:.2f}]',x.text)
    W+=[dict(w=y.word.strip(),s=round(float(y.start)+T0,2),e=round(float(y.end)+T0,2)) for y in x.words]
json.dump(W,open(out,'w'),ensure_ascii=False)
print(' '.join(f"{y['w']}@{y['s']}" for y in W))
