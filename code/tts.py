import json,wave,sys,numpy as np
from piper import PiperVoice, SynthesisConfig
v=PiperVoice.load('voice/id_ID-news_tts-medium.onnx')
ls=float(sys.argv[1]) if len(sys.argv)>1 else 1.0
tot=0
for k,t in json.load(open('proj/vo.json')):
    ph=v.phonemize(t)
    a=np.concatenate([c.audio_float_array for c in v.synthesize(t,syn_config=SynthesisConfig(length_scale=ls,noise_scale=.5,noise_w_scale=.333))])
    with wave.open(f'proj/vo_{k}.wav','wb') as w:
        w.setnchannels(1);w.setsampwidth(2);w.setframerate(22050);w.writeframes((np.clip(a,-1,1)*32767).astype(np.int16).tobytes())
    tot+=len(a)/22050; print(k,round(len(a)/22050,2),' | '.join(''.join(p) for p in ph))
print('total',tot)
