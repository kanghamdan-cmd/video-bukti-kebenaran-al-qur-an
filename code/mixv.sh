set -e
lu(){ ffmpeg -hide_banner -nostats -i $1 -af ebur128=framelog=quiet -f null - 2>&1 | awk '/I:/{i=$2}END{print i}'; }
vox(){ ffmpeg -v error -y -i $1 -af "highpass=f=70,equalizer=f=250:t=q:w=1:g=-1,equalizer=f=3500:t=q:w=1.2:g=1.5,acompressor=threshold=0.14:ratio=2.2:attack=8:release=140,pan=stereo|c0=c0|c1=c0" el4/a.wav; I=$(lu el4/a.wav); ffmpeg -v error -y -i el4/a.wav -af "volume=$(awk -v i=$I 'BEGIN{print -15-i}')dB,aresample=192000,alimiter=limit=0.82:level=0:attack=3:release=70,aresample=48000" $2; }
duck(){ ffmpeg -v error -y -i $1 -i $2 -filter_complex "[0][1]sidechaincompress=threshold=0.05:ratio=1.8:attack=60:release=500:knee=4[o]" -map "[o]" -t $3 el4/m.wav; }
mx(){ ffmpeg -v error -y -i $1 -i el4/m.wav -i $2 -filter_complex "amix=inputs=3:normalize=0:duration=first,alimiter=limit=0.84:level=0,atrim=0:$3" -ar 48000 $4; }
# bagian 1 & 2 dengan kalimat "fiktif"
vox el4/vo1.wav el4/v1.wav; duck el2/m1.wav el4/v1.wav 58; mx el4/v1.wav proj2/sfx.wav 58 el4/final1.wav
vox el4/vo2.wav el4/v2.wav; duck el3/m1.wav el4/v2.wav 56; mx el4/v2.wav proj3/sfx.wav 56 el4/final2.wav
# pengantar
vox el4/intro_vo.wav el4/vi.wav
ffmpeg -v error -y -i el/m.wav -af "atrim=0:24,asetpts=PTS-STARTPTS" el4/mi0.wav; I=$(lu el4/mi0.wav); ffmpeg -v error -y -i el4/mi0.wav -af "volume=$(awk -v i=$I 'BEGIN{print -25.5-i}')dB,equalizer=f=1800:t=q:w=0.9:g=-3,afade=t=in:d=0.2" el4/mi.wav
python3 -I - <<'P'
import wave,numpy as np,json
S=48000;N=24*S;sfx=np.zeros((N,2));r=np.random.default_rng(5)
D={p['id']:p for p in json.load(open('proj5/data.json'))['ph']}
def add(at,y):
    s=int(at*S);n=min(len(y),N-s);sfx[s:s+n]+=y[:n,None]
def whoosh(at,d=.6,g=.05):
    n=int(d*S);X=np.fft.rfft(r.standard_normal(n));f=np.fft.rfftfreq(n,1/S);y=np.fft.irfft(X*np.exp(-(np.log2(np.maximum(f,1)/900))**2/1.5),n);add(at,g*y/y.std()*np.sin(np.pi*np.linspace(0,1,n))**2)
def thud(at,g=.28):
    n=int(.8*S);x=np.arange(n)/S;add(at,g*np.sin(2*np.pi*(46*x+22*(1-np.exp(-x*14))/14))*np.exp(-x*5))
for k in ('p2','p3','p4','p5','p6'): whoosh(D[k]['s']-.35)
for k,i in (('p1',8),('p2',4),('p3',9),('p4',3),('p4',5)): thud(D[k]['w'][i][1])
w=wave.open('el4/sfxi.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(S);w.writeframes((np.clip(sfx,-1,1)*32767).astype(np.int16).tobytes())
P
duck el4/mi.wav el4/vi.wav 24; mx el4/vi.wav el4/sfxi.wav 24 el4/finali.wav
ffmpeg -v error -y -i el4/finali.wav -i el4/final1.wav -filter_complex "[0]afade=t=out:st=23.85:d=0.15[a];[1]atrim=5:58,asetpts=PTS-STARTPTS,afade=t=in:d=0.12[b];[a][b]concat=n=2:v=0:a=1[o]" -map "[o]" -ar 48000 el4/combo.wav
