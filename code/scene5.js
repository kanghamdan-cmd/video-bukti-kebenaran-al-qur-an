const W=1080,H=1920,D=window.DATA,DUR=D.dur,PH=Object.fromEntries(D.ph.map(p=>[p.id,p])),IMG=window.IMGS;
const C={bg0:'#1D4740',bg1:'#0F2A27',bg2:'#071412',paper:'#F2E9D3',hl:'#FFD33D',red:'#F0563A',white:'#F6F2E6',sub:'#A9C7BC',gold:'#FFD465'};
const F=(w,s)=>`${w} ${s}px Kufam`,AR=s=>`400 ${s}px AmiriQ`;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k;
const E={out:x=>1-Math.pow(1-x,4),inn:x=>x*x*x,io:x=>x<.5?8*x*x*x*x:1-Math.pow(-2*x+2,4)/2,back:x=>{const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)},lin:x=>x,soft:x=>.5-.5*Math.cos(Math.PI*x)};
const P=(t,a,d,e='out')=>E[e](cl((t-a)/d));
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const wt=(id,i)=>PH[id].w[i][1],st=id=>PH[id].s,en=id=>PH[id].e;
const mk=(w=W,h=H)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// meja arsip: cahaya lampu + serat halus
const desk=(()=>{const c=mk(),x=c.getContext('2d');const g=x.createRadialGradient(560,900,80,560,900,1250);g.addColorStop(0,C.bg0);g.addColorStop(.5,C.bg1);g.addColorStop(1,C.bg2);x.fillStyle=g;x.fillRect(0,0,W,H);
 const n=mk(540,960),y=n.getContext('2d'),d=y.createImageData(540,960);for(let i=0;i<540*960;i++){const v=128+(rnd(i)-.5)*150;d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=v;d.data[i*4+3]=255}y.putImageData(d,0,0);x.globalAlpha=.07;x.globalCompositeOperation='overlay';x.drawImage(n,0,0,W,H);return c})();
// halaman diberi rona kertas (gambar aslinya tetap, hanya warna kertas)
const PAGE={};for(const k in IMG){const im=IMG[k],c=mk(im.width,im.height),x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='multiply';x.fillStyle={mac:'#F3E8CC',pg:'#F1E6CC',sy:'#EFE5CF',doc:'#FBF3E2',cm:'#FFF6DC'}[k];x.fillRect(0,0,c.width,c.height);PAGE[k]=c}

function T(g,s,x,y,sz,{w=700,col=C.white,al='left',a=1,font}={}){if(a<=0)return 0;g.save();g.globalAlpha*=a;g.font=font||F(w,sz);g.fillStyle=col;g.textAlign=al;g.fillText(s,x,y);const m=g.measureText(s).width;g.restore();return m}
function rise(g,s,x,y,sz,t,t0,o={}){const k=P(t,t0,o.d||.5),q=o.t1!=null?P(t,o.t1,.3,'inn'):0;if(k<=0||q>=1)return;g.save();g.beginPath();g.rect(-50,y-sz*1.02,W+100,sz*1.36);g.clip();T(g,s,x,y+(1-k)*sz*1.35-q*sz*1.35,sz,o);g.restore()}
function riseWords(g,L,x,y,sz,t,o={}){g.save();g.font=F(o.w||700,sz);const sp=g.measureText(' ').width;let X=x;for(const[s,t0,col]of L){const m=g.measureText(s).width;rise(g,s,X,y,sz,t,t0,{...o,col:col||o.col});X+=m+sp}g.restore()}
function fit(g,s,w,mx,max){g.save();g.font=F(w,100);const m=g.measureText(s).width;g.restore();return Math.min(max,mx/m*100)}
function wrap(g,s,mw){const L=[];let c='';for(const w of s.split(' ')){const n=c?c+' '+w:w;if(g.measureText(n).width>mw&&c){L.push(c);c=w}else c=n}L.push(c);return L}


function sheet(g,d,t,px,py,cx,cy,s,r,hl=true){g.save();g.translate(px,py);g.rotate(r);g.scale(s,s);g.translate(-cx,-cy);g.save();g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=46;g.shadowOffsetY=22;g.fillStyle='#E9DFC6';g.fillRect(0,0,d.w,d.h);g.restore();g.imageSmoothingQuality='high';g.drawImage(PAGE[d.k],0,0);
 if(hl)for(const[x,y,w,h,t0,du]of d.hl){const k=P(t,t0,du,'soft');if(k<=0)continue;const rtl=d.k==='sy';g.save();g.globalCompositeOperation='multiply';g.fillStyle=C.hl;const ww=w*k,xx=rtl?x+w-ww:x;g.beginPath();g.moveTo(xx-3,y+3);g.lineTo(xx+ww+4,y-1);g.lineTo(xx+ww+1,y+h);g.lineTo(xx-5,y+h-3);g.closePath();g.fill();g.restore()}
 g.restore()}
const DOCS={doc:{w:2230,h:2900},cm:{w:1560,h:2660},mac:{w:1760,h:2700},pg:{w:1900,h:2900}};for(const k in DOCS){DOCS[k].k=k;DOCS[k].hl=[]}
const CAP=[];for(const p of D.ph){let i=0;for(const n of p.cut){const c=p.w.slice(i,i+n);i+=n;CAP.push({w:c,s:c[0][1]-.06,e:i<p.w.length?p.w[i][1]-.06:p.e+.12})}}
function caption(g,t){const c=CAP.find(c=>t>=c.s&&t<c.e);if(!c)return;g.save();const sz=54;g.font=F(700,sz);const sp=g.measureText(' ').width,tw=c.w.reduce((s,w)=>s+g.measureText(w[0]).width,0)+sp*(c.w.length-1);let x=540-tw/2;const k=P(t,c.s,.16),y=1626;c.w.forEach((w,i)=>{const on=t>=w[1]-.04&&(i+1===c.w.length||t<c.w[i+1][1]-.04),past=t>=w[1]-.04,m=g.measureText(w[0]).width;g.save();g.translate(x+m/2,y+(1-k)*14);if(on){const z=1+.07*(1-P(t,w[1],.25));g.scale(z,z)}g.globalAlpha=k*(past?1:.5);g.shadowColor='rgba(0,8,6,.85)';g.shadowBlur=18;T(g,w[0],0,0,sz,{w:700,al:'center',col:on?C.hl:C.white});g.restore();x+=m+sp});g.restore()}
function watermark(g){g.save();g.font=F(700,34);const s='@kanghamdan.s',w=g.measureText(s).width,cy=1865,h=58,x=540-w/2-26;g.fillStyle='rgba(8,12,32,.4)';g.beginPath();g.roundRect(x,cy-h/2,w+52,h,h/2);g.fill();g.fillStyle='#fff';g.textAlign='center';g.fillText(s,540,cy+11);g.restore()}


function pill(g,s,x,y,t,t0){const k=P(t,t0,.45,'back');if(k<=0)return;g.save();g.font=F(900,36);const w=g.measureText(s).width+70;g.fillStyle=C.gold;g.beginPath();g.roundRect(x,y-48,w*k,70,35);g.fill();T(g,s,x+35,y,36,{w:900,col:C.bg2,a:cl(k)});g.restore()}
function sect(g,t,a,b,fn){const i=P(t,a,.35),o=P(t,b-.25,.3,'inn');if(i<=0||o>=1)return;g.save();g.globalAlpha=(1-o)*cl(i*1.5);const k=1+.035*cl((t-a)/(b-a));g.translate(84,800);g.scale(k,k);g.translate(-84,-800-o*60);fn();g.restore()}
const fan=(g,t,t0,y,sc)=>{[['doc',250,-.12],['cm',440,-.03],['mac',640,.06],['pg',830,.13]].forEach(([k,x,r],i)=>{const d=DOCS[k],a=P(t,t0+i*.12,.6,'back');if(a<=0)return;sheet(g,d,t,x,y+(1-a)*900+Math.sin(t*1.2+i)*7,d.w/2,d.h/2,sc/d.h,r+Math.sin(t*.8+i)*.012,false)})};
function draw(g,t){g.save();g.clearRect(0,0,W,H);g.drawImage(desk,0,0);
 for(let i=0;i<34;i++){const y=(rnd(i)*H-t*(9+14*rnd(i*3)))%H;g.globalAlpha=.05+.13*rnd(i*7);g.fillStyle=C.paper;g.beginPath();g.arc(rnd(i*5)*W+Math.sin(t*.4+i)*18,(y+H)%H,1.5+2.6*rnd(i*9),0,7);g.fill()}g.globalAlpha=1;
 const p=D.ph,w=(i,k)=>p[i].w[k][1],A=p[1].s-.15,B=p[2].s-.15,Cc=p[3].s-.15,E_=p[4].s-.15,Fv=p[5].s-.15;
 sect(g,t,-.3,A,()=>{g.font=F(700,74);const m=T(g,'Nabi Muhammad',84,700,74,{w:700});T(g,'ﷺ',84+m+22,704,84,{font:AR(84),col:C.gold});rise(g,'Tokoh fiktif?',76,940,fit(g,'Tokoh fiktif?',900,928,190),t,-.1,{w:900})});
 sect(g,t,A,B,()=>{pill(g,'DI BARAT',84,470,t,w(1,0)-.1);rise(g,'Robert',80,660,150,t,w(1,3)-.1,{w:900});rise(g,'Spencer',80,820,150,t,w(1,4)-.1,{w:900});
   const k=P(t,w(1,8)-.2,.5);g.save();g.globalAlpha*=k;g.translate(0,(1-k)*40);g.fillStyle='rgba(246,242,230,.1)';g.fillRect(84,880,912,250);g.fillStyle=C.gold;g.fillRect(84,880,10,250);T(g,'BUKUNYA',130,940,30,{w:900,col:C.sub});T(g,'“Did Muhammad Exist?”',130,1025,fit(g,'“Did Muhammad Exist?”',900,830,72),{w:900,col:C.white});T(g,'terbit 2012',130,1090,36,{w:500,col:C.sub});g.restore();
   riseWords(g,[['meragukan',w(1,12)-.05],['keberadaan',w(1,13)-.05],['beliau.',w(1,14)-.05]],84,1240,54,t,{w:700,col:C.gold})});
 sect(g,t,B,Cc,()=>{pill(g,'DI INDONESIA',84,520,t,w(2,0)-.1);rise(g,'Ada yang ikut',80,750,fit(g,'Ada yang ikut',900,912,110),t,w(2,3)-.1,{w:700});rise(g,'menyebut beliau',80,890,fit(g,'menyebut beliau',900,912,100),t,w(2,6)-.1,{w:700});rise(g,'“fiktif”',76,1140,230,t,w(2,9)-.15,{w:900,col:C.gold})});
 sect(g,t,Cc,E_,()=>{rise(g,'Yang tepat:',80,640,90,t,w(3,0)-.05,{w:500,col:C.sub});rise(g,'BUKAN',76,900,230,t,w(3,3)-.12,{w:900});rise(g,'TOKOH',76,1100,190,t,w(3,4)-.1,{w:900,col:C.gold});rise(g,'FIKTIF',76,1300,230,t,w(3,5)-.1,{w:900,col:C.gold});const k=P(t,w(3,5)+.2,.35,'soft');if(k>0){g.strokeStyle=C.red;g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(84,1350);g.lineTo(84+820*k,1340);g.stroke()}});
 sect(g,t,E_,Fv,()=>{rise(g,'Catatan non-Muslim',80,450,fit(g,'Catatan non-Muslim',900,912,96),t,w(4,0)-.05,{w:900});rise(g,'sendiri menyebutnya.',80,580,fit(g,'sendiri menyebutnya.',900,912,80),t,w(4,3)-.1,{w:700,col:C.gold});fan(g,t,w(4,0)-.1,1050,560)});
 if(t>Fv-.1){g.save();rise(g,'2 video',80,450,190,t,w(5,0)-.1,{w:900,col:C.gold});rise(g,'ini jawabannya.',84,580,fit(g,'ini jawabannya.',900,912,96),t,w(5,2)-.1,{w:700});fan(g,t,w(5,0)-.2,960,440);
   const bx=(s,x,t0,on)=>{const k=P(t,t0,.45,'back');if(k<=0)return;g.save();g.translate(x+210,1310);g.scale(k,k);g.fillStyle=on?C.gold:'rgba(246,242,230,.14)';g.beginPath();g.roundRect(-210,-65,420,130,32);g.fill();T(g,s,0,20,56,{w:900,al:'center',col:on?C.bg2:C.white});g.restore()};
   const on=P(t,w(6,3)-.1,.2)>.5;bx('Bagian 1',84,w(5,1),on);bx('Bagian 2',576,w(5,2),false);g.restore()}
 const o=P(t,DUR-.25,.25,'inn');if(o>0){g.globalAlpha=o*.85;g.drawImage(desk,0,0);g.globalAlpha=1}
 caption(g,t);watermark(g);g.restore()}
