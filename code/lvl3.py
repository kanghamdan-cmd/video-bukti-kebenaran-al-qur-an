import wave,numpy as np
rd=lambda p:(lambda w:np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,w.getnchannels())/32768)(wave.open(p))
n=4800
db=lambda x:20*np.log10(np.sqrt((x[:len(x)//n*n].reshape(-1,n,x.shape[1])**2).mean((1,2)))+1e-7)
V,M=db(rd('el2/v2.wav')),db(rd('el2/m2.wav'));k=min(len(V),len(M));V,M=V[:k],M[:k];on=V>-32
print('selisih saat bicara median %.1f dB, 10%% terketat %.1f'%(np.median((V-M)[on]),np.percentile((V-M)[on],10)),'| musik saat bicara %.1f, jeda %.1f, 2 dtk akhir %.1f'%(np.median(M[on]),np.median(M[~on]),np.median(M[-20:])))
