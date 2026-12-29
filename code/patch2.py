s=open('code/scene_v1.js').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
r("const W=1080,H=1920,DUR=58;","const W=1080,H=1920,DUR=window.DATA.dur;")
# waktu kata lama tetap dipakai adegan; caption memakai waktu suara baru
r("PH=Object.fromEntries(D.ph.map(p=>[p.id,p]));","PH=Object.fromEntries(D.ph.map(p=>[p.id,p])),NEW=Object.fromEntries(D.nph.map(p=>[p.id,p]));")
r("for(const id in CUT){const w=PH[id].w.map","for(const id in CUT){const w=NEW[id].w.map"); r(":PH[id].e+.12})})}",":NEW[id].e+.12})})}")
r("const lt=t>18.3&&t<28;","const lt=OLD(t)>18.3&&OLD(t)<27.9;")
# pemetaan waktu halus (Hermite monoton) dari waktu suara baru ke waktu adegan
r("// ---------- transisi ----------","""const OLD=(()=>{const A=D.anchor,x=A.map(a=>a[0]),y=A.map(a=>a[1]),n=x.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((y[i+1]-y[i])/(x[i+1]-x[i]));m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=2*d[i-1]*d[i]/(d[i-1]+d[i]);return t=>{if(t<=x[0])return y[0]+(t-x[0])*m[0];if(t>=x[n-1])return y[n-1]+(t-x[n-1]);let i=0;while(t>x[i+1])i++;const h=x[i+1]-x[i],f=(t-x[i])/h,q=f*f,c=q*f;return(2*c-3*q+1)*y[i]+(c-2*q+f)*h*m[i]+(3*q-2*c)*y[i+1]+(c-q)*h*m[i+1]}})();
// watermark tetap: tepi bawah, tengah, dari bingkai pertama sampai terakhir
function watermark(g){g.save();g.font=F(700,34);const s='@kanghamdan.s',w=g.measureText(s).width,cy=1865,h=58,x=540-w/2-26;g.fillStyle='rgba(8,12,32,.4)';g.beginPath();g.roundRect(x,cy-h/2,w+52,h,h/2);g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='alphabetic';g.fillText(s,540,cy+11);g.restore()}
// ajakan follow (memakai waktu asli)
function follow(g,t){const t0=NEW.f1.s;if(t<t0-.1)return;g.save();g.font=F(900,100);const sz=Math.min(128,912/g.measureText('@kanghamdan.s').width*100);g.restore();rise(g,'Follow',84,372,104,t,t0-.02,{w:700});rise(g,'@kanghamdan.s',80,516,sz,t,t0+.28,{w:900,col:C.goldHi,d:.6});riseWords(g,NEW.f1.w.slice(4).map(q=>[q[0],q[1]]),84,598,42,t,{w:500})}
// ---------- transisi ----------""")
r("function draw(g,t){g.save();g.clearRect(0,0,W,H);","function draw(g,T0){const t=OLD(T0);g.save();g.clearRect(0,0,W,H);")
r(" caption(g,t);g.restore()}"," follow(g,T0);caption(g,T0);watermark(g);g.restore()}")
# penutup: tiga kata keluar saat ajakan follow; ayat muncul lebih awal dan bertahan sampai akhir
r("rise(g,'Buka.',84,400,140,t,53.05,{w:900});rise(g,'Baca.',560,400,140,t,54.15,{w:900});rise(g,'Renungkan.',80,570,142,t,54.84,{w:900,col:C.goldHi,d:.6});",
  "const x1=OLD(NEW.f1.s-.32);rise(g,'Buka.',84,400,140,t,53.05,{w:900,t1:x1});rise(g,'Baca.',560,400,140,t,54.15,{w:900,t1:x1});rise(g,'Renungkan.',80,570,142,t,54.84,{w:900,col:C.goldHi,d:.6,t1:x1+.04});")
r("const a=P(t,55.35,.7)","const a=P(t,54.0,.7)"); r("a:P(t,55.6,.5)","a:P(t,54.25,.5)"); r("a:P(t,55.8,.5)","a:P(t,54.45,.5)")
r("const gs=P(t,19.8,.6)","const gs=P(t,20.28,.5)")
r("const k=P(t,19.95+i*.011,.5,'back')","const k=P(t,20.34+i*.008,.45,'back')")
r("Math.round(114*P(t,19.95,1.3))","Math.round(114*P(t,20.3,1.05))")
r("swap(19.95,21.6)","swap(20.3,21.6)")
open('code/scene.js','w').write(s)
