import sys,wave,numpy as np
from faster_whisper import WhisperModel
w=wave.open(sys.argv[1]);a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
s,_=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=2).transcribe(a,language='id',beam_size=3)
for x in s: print(f'{x.start:.1f}',x.text)
