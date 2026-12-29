import wave,numpy as np,json
from faster_whisper import WhisperModel
w=wave.open('el7/t16.wav');a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
s,_=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4).transcribe(a,language='id',beam_size=3,word_timestamps=True)
W=[]
for x in s:
    print(f'{x.start:.1f}',x.text); W+=[[y.word.strip(),round(float(y.start),2),round(float(y.end),2)] for y in x.words]
json.dump(W,open('el7/w.json','w'))
