lu(){ ffmpeg -hide_banner -nostats -i $1 -af ebur128=framelog=quiet -f null - 2>&1 | awk '/I:/{i=$2}END{print i}'; }
ffmpeg -v error -y -i el7/vo_final2.wav -af "highpass=f=70,equalizer=f=250:t=q:w=1:g=-1,equalizer=f=3500:t=q:w=1.2:g=1.5,acompressor=threshold=0.14:ratio=2.2:attack=8:release=140,pan=stereo|c0=c0|c1=c0" el7/v1.wav
I=$(lu el7/v1.wav); ffmpeg -v error -y -i el7/v1.wav -af "volume=$(awk -v i=$I 'BEGIN{print -15-i}')dB,aresample=192000,alimiter=limit=0.82:level=0:attack=3:release=70,aresample=48000" el7/v2.wav
ffmpeg -v error -y -i el7/music.wav -af "atrim=0:71,asetpts=PTS-STARTPTS" el7/m0.wav; I=$(lu el7/m0.wav); ffmpeg -v error -y -i el7/m0.wav -af "volume=$(awk -v i=$I 'BEGIN{print -25.5-i}')dB,equalizer=f=1800:t=q:w=0.9:g=-3,afade=t=in:d=0.2,afade=t=out:st=69.2:d=1.8" el7/m1.wav
ffmpeg -v error -y -i el7/m1.wav -i el7/v2.wav -filter_complex "[0][1]sidechaincompress=threshold=0.05:ratio=1.8:attack=60:release=500:knee=4[o]" -map "[o]" -t 71 el7/m2.wav
ffmpeg -v error -y -i el7/v2.wav -i el7/m2.wav -i proj7/sfx.wav -filter_complex "amix=inputs=3:normalize=0:duration=first,alimiter=limit=0.84:level=0,atrim=0:71" -ar 48000 el7/final.wav
