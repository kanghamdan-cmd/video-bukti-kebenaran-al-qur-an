set -e
lu(){ ffmpeg -hide_banner -nostats -i $1 -af ebur128=framelog=quiet -f null - 2>&1 | awk '/I:/{i=$2}END{print i}'; }
vox(){ ffmpeg -v error -y -i $1 -af "highpass=f=70,equalizer=f=250:t=q:w=1:g=-1,equalizer=f=3500:t=q:w=1.2:g=1.5,acompressor=threshold=0.14:ratio=2.2:attack=8:release=140,pan=stereo|c0=c0|c1=c0" el4/a.wav; I=$(lu el4/a.wav); ffmpeg -v error -y -i el4/a.wav -af "volume=$(awk -v i=$I 'BEGIN{print -15-i}')dB,aresample=192000,alimiter=limit=0.82:level=0:attack=3:release=70,aresample=48000" $2; }
duck(){ ffmpeg -v error -y -i $1 -i $2 -filter_complex "[0][1]sidechaincompress=threshold=0.05:ratio=1.8:attack=60:release=500:knee=4[o]" -map "[o]" -t $3 el4/m.wav; }
mx(){ ffmpeg -v error -y -i $1 -i el4/m.wav -i $2 -filter_complex "amix=inputs=3:normalize=0:duration=first,alimiter=limit=0.84:level=0,atrim=0:$3" -ar 48000 $4; }
# bagian 1 & 2 dengan kalimat "fiktif"
vox el4/vo2.wav el4/v2.wav; duck el3/m1.wav el4/v2.wav 56; mx el4/v2.wav proj3/sfx.wav 56 el4/final2.wav
