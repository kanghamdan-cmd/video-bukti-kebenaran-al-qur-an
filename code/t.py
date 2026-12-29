import sys, wave, numpy as np
from faster_whisper import WhisperModel
off=float(sys.argv[2])
w=wave.open(sys.argv[1]); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
m=WhisperModel("small",device="cpu",compute_type="int8",cpu_threads=int(sys.argv[3]))
s,i=m.transcribe(a,vad_filter=True,language="en",beam_size=2)
for x in s: print(f"[{x.start+off:.1f}-{x.end+off:.1f}] {x.text}",flush=True)
