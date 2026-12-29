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
const PAGE={};for(const k in IMG){const im=IMG[k],c=mk(im.width,im.height),x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='multiply';x.fillStyle='#FFF1D2';x.fillRect(0,0,c.width,c.height);PAGE[k]=c}

function T(g,s,x,y,sz,{w=700,col=C.white,al='left',a=1,font}={}){if(a<=0)return 0;g.save();g.globalAlpha*=a;g.font=font||F(w,sz);g.fillStyle=col;g.textAlign=al;g.fillText(s,x,y);const m=g.measureText(s).width;g.restore();return m}
function rise(g,s,x,y,sz,t,t0,o={}){const k=P(t,t0,o.d||.5),q=o.t1!=null?P(t,o.t1,.3,'inn'):0;if(k<=0||q>=1)return;g.save();g.beginPath();g.rect(-50,y-sz*1.02,W+100,sz*1.36);g.clip();T(g,s,x,y+(1-k)*sz*1.35-q*sz*1.35,sz,o);g.restore()}
function riseWords(g,L,x,y,sz,t,o={}){g.save();g.font=F(o.w||700,sz);const sp=g.measureText(' ').width;let X=x;for(const[s,t0,col]of L){const m=g.measureText(s).width;rise(g,s,X,y,sz,t,t0,{...o,col:col||o.col});X+=m+sp}g.restore()}
function fit(g,s,w,mx,max){g.save();g.font=F(w,100);const m=g.measureText(s).width;g.restore();return Math.min(max,mx/m*100)}
function wrap(g,s,mw){const L=[];let c='';for(const w of s.split(' ')){const n=c?c+' '+w:w;if(g.measureText(n).width>mw&&c){L.push(c);c=w}else c=n}L.push(c);return L}

// ---------- dokumen ----------
const B0=636,B1=1352,BY=994; // pita dokumen
function cam(c,t){if(t<=c[0][0])return c[0].slice(1);for(let i=0;i<c.length-1;i++)if(t<c[i+1][0]){const k=E.soft(cl((t-c[i][0])/(c[i+1][0]-c[i][0])));const a=c[i],b=c[i+1];const s=Math.exp(mix(Math.log(a[3]),Math.log(b[3]),k));return[mix(a[1],b[1],k),mix(a[2],b[2],k),s,mix(a[4],b[4],k)]}return c[c.length-1].slice(1)}
function sheet(g,d,t,px,py,cx,cy,s,r,hl=true){g.save();g.translate(px,py);g.rotate(r);g.scale(s,s);g.translate(-cx,-cy);g.save();g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=46;g.shadowOffsetY=22;g.fillStyle='#E9DFC6';g.fillRect(0,0,d.w,d.h);g.restore();g.imageSmoothingQuality='high';g.drawImage(PAGE[d.k],0,0);
 if(hl)for(const[x,y,w,h,t0,du]of d.hl){const k=P(t,t0,du,'soft');if(k<=0)continue;const rtl=d.k==='sy';g.save();g.globalCompositeOperation='multiply';g.fillStyle=C.hl;const ww=w*k,xx=rtl?x+w-ww:x;g.beginPath();g.moveTo(xx-3,y+3);g.lineTo(xx+ww+4,y-1);g.lineTo(xx+ww+1,y+h);g.lineTo(xx-5,y+h-3);g.closePath();g.fill();g.restore()}
 g.restore()}
// pita dokumen dengan tepi yang memudar
const band=mk(),bx=band.getContext('2d');
function docBand(g,t,list){bx.clearRect(0,0,W,H);bx.save();for(const[d,off]of list){if(Math.abs(off)>=.998)continue;const[cx,cy,s,r]=cam(d.cam,t);sheet(bx,d,t,540+off*(620+s*Math.max(cx,d.w-cx)),BY+Math.abs(off)*40,cx,cy,s,r+off*.05)}
 bx.globalCompositeOperation='destination-in';const m=bx.createLinearGradient(0,B0-26,0,B1+26);const e=44/(B1-B0+52);m.addColorStop(0,'rgba(0,0,0,0)');m.addColorStop(e,'#000');m.addColorStop(1-e,'#000');m.addColorStop(1,'rgba(0,0,0,0)');bx.fillStyle=m;bx.fillRect(0,0,W,H);bx.restore();g.drawImage(band,0,0)}


const DOC={bs:{w:1800,h:2500,k:'bs',
 hl:[[130,1205,1630,68,()=>wt('a3',0)-.05,1.6],[135,1307,335,66,()=>wt('a3',7)-.1,.4],[462,1304,1295,68,()=>wt('a3',7)+.45,1.0],[130,1407,1050,66,()=>wt('a3',7)+1.4,.7]]}};
DOC.bs.cam=[[PH.a2.s-.5,900,1250,.36,-.03],[wt('a2',2),900,1200,.5,-.01],[wt('a3',0),940,1260,.62,0],[wt('a3',7),940,1320,.62,0],[PH.a3.e+.5,940,1320,.625,0]];
for(const k in DOC)DOC[k].hl.forEach(h=>h[4]=h[4]());
const CAP=[];for(const p of D.ph){let i=0;for(const n of p.cut){const c=p.w.slice(i,i+n);i+=n;CAP.push({w:c,s:c[0][1]-.06,e:i<p.w.length?p.w[i][1]-.06:p.e+.12})}}
function caption(g,t){const c=CAP.find(c=>t>=c.s&&t<c.e);if(!c)return;g.save();const sz=54;g.font=F(700,sz);const sp=g.measureText(' ').width,tw=c.w.reduce((s,w)=>s+g.measureText(w[0]).width,0)+sp*(c.w.length-1);let x=540-tw/2;const k=P(t,c.s,.16),y=1626;c.w.forEach((w,i)=>{const on=t>=w[1]-.04&&(i+1===c.w.length||t<c.w[i+1][1]-.04),past=t>=w[1]-.04,m=g.measureText(w[0]).width;g.save();g.translate(x+m/2,y+(1-k)*14);if(on){const z=1+.07*(1-P(t,w[1],.25));g.scale(z,z)}g.globalAlpha=k*(past?1:.5);g.shadowColor='rgba(0,8,6,.85)';g.shadowBlur=18;T(g,w[0],0,0,sz,{w:700,al:'center',col:on?C.hl:C.white});g.restore();x+=m+sp});g.restore()}
function watermark(g){g.save();g.font=F(700,34);const s='@kanghamdan.s',w=g.measureText(s).width,cy=1865,h=58,x=540-w/2-26;g.fillStyle='rgba(8,12,32,.4)';g.beginPath();g.roundRect(x,cy-h/2,w+52,h,h/2);g.fill();g.fillStyle='#fff';g.textAlign='center';g.fillText(s,540,cy+11);g.restore()}


function sect(g,t,a,b,fn){const i=P(t,a,.35),o=b?P(t,b-.25,.3,'inn'):0;if(i<=0||o>=1)return;g.save();g.globalAlpha=(1-o)*cl(i*1.5);const k=1+.03*cl((t-a)/((b||DUR)-a));g.translate(84,800);g.scale(k,k);g.translate(-84,-800-o*60);fn();g.restore()}
function pill(g,s,x,y,t,t0){const k=P(t,t0,.45,'back');if(k<=0)return;g.save();g.font=F(900,34);const w=g.measureText(s).width+64;g.fillStyle=C.gold;g.beginPath();g.roundRect(x,y-46,w*k,66,33);g.fill();T(g,s,x+32,y,34,{w:900,col:C.bg2,a:cl(k)});g.restore()}
function card(g,x,y,w,h,t,t0,fill,dy=30){const k=P(t,t0,.45);if(k<=0)return 0;g.save();g.globalAlpha*=k;g.translate(0,(1-k)*dy);g.fillStyle=fill||'rgba(246,242,230,.1)';g.beginPath();g.roundRect(x,y,w,h,30);g.fill();g.restore();return k}
function big(g,s,y,t,t0,max,col,o={}){rise(g,s,80,y,fit(g,s,o.w||900,900,max),t,t0,{w:o.w||900,col})}
function lines(g,arr,x,y,sz,lh,col,al){arr.forEach((l,i)=>T(g,l,x,y+i*lh,sz,{w:700,col,al}))}
function mag(g,x,y,r,t){g.save();g.strokeStyle=C.gold;g.lineWidth=22;g.lineCap='round';g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.beginPath();g.moveTo(x+r*.72,y+r*.72);g.lineTo(x+r*1.65,y+r*1.65);g.stroke();g.restore()}
const ICON=[['Wajah',0],['Pakaian',1],['Makan',2],['Di rumah',3]];
function icon(g,i,x,y){g.save();g.translate(x,y);g.strokeStyle=C.gold;g.fillStyle=C.gold;g.lineWidth=10;g.lineJoin='round';g.lineCap='round';g.beginPath();
 if(i===0){g.arc(0,-6,38,0,7);g.moveTo(-60,66);g.quadraticCurveTo(0,20,60,66)}
 if(i===1){g.moveTo(-30,-50);g.lineTo(-66,-20);g.lineTo(-46,4);g.lineTo(-34,-6);g.lineTo(-34,58);g.lineTo(34,58);g.lineTo(34,-6);g.lineTo(46,4);g.lineTo(66,-20);g.lineTo(30,-50);g.quadraticCurveTo(0,-20,-30,-50)}
 if(i===2){g.moveTo(-60,0);g.lineTo(60,0);g.quadraticCurveTo(50,56,0,56);g.quadraticCurveTo(-50,56,-60,0);g.moveTo(-20,-20);g.quadraticCurveTo(-32,-38,-18,-52);g.moveTo(20,-20);g.quadraticCurveTo(8,-38,22,-52)}
 if(i===3){g.moveTo(-62,0);g.lineTo(0,-54);g.lineTo(62,0);g.moveTo(-46,-10);g.lineTo(-46,56);g.lineTo(46,56);g.lineTo(46,-10)}
 g.stroke();g.restore()}
function draw(g,t){g.save();g.clearRect(0,0,W,H);g.drawImage(desk,0,0);
 for(let i=0;i<34;i++){const y=(rnd(i)*H-t*(9+14*rnd(i*3)))%H;g.globalAlpha=.05+.13*rnd(i*7);g.fillStyle=C.paper;g.beginPath();g.arc(rnd(i*5)*W+Math.sin(t*.4+i)*18,(y+H)%H,1.5+2.6*rnd(i*9),0,7);g.fill()}g.globalAlpha=1;
 const A=PH.a1.s-.25,A2=PH.a2.s-.3,B=PH.b1.s-.3,Cc=PH.c1.s-.3,Dd=PH.d1.s-.25,E_=PH.e1.s-.25;
 sect(g,t,-.4,A,()=>{big(g,'Mengaku nabi?',520,t,-.2,140);big(g,'Bagaimana',700,t,wt('h1',4)-.1,130,C.white,{w:700});big(g,'mengujinya?',850,t,wt('h1',6)-.1,130,C.white,{w:700});const m=P(t,wt('h2',0)-.2,.5,'back');if(m>0){big(g,'Periksa',1090,t,wt('h2',0)-.1,190,C.gold);big(g,'hidupnya.',1280,t,wt('h2',1)-.1,190,C.gold);g.save();g.translate(915,1030);g.scale(m,m);mag(g,Math.sin(t*2)*12,Math.cos(t*2)*8,56,t);g.restore()}});
 sect(g,t,A,A2,()=>{g.font=F(700,70);const m=T(g,'Nabi Muhammad',84,500,72,{w:700});T(g,'ﷺ',84+m+22,504,82,{font:AR(82),col:C.gold});rise(g,'Termasuk yang',80,720,fit(g,'Termasuk yang',900,912,110),t,wt('a1',6)-.1,{w:700});big(g,'paling rinci',900,t,wt('a1',8)-.1,170,C.gold);big(g,'tercatat',1070,t,wt('a1',10)-.1,170,C.gold);rise(g,'di antara pembawa agama.',84,1190,fit(g,'di antara pembawa agama.',700,912,60),t,wt('a1',11)-.1,{w:700,col:C.sub})});
 sect(g,t,A2,B,()=>{pill(g,'SEJARAWAN KRISTEN',84,380,t,wt('a2',0)-.15);big(g,'R. Bosworth Smith',490,t,wt('a2',2)-.1,80);rise(g,'Mohammed and Mohammedanism (1874), hlm. 17',84,560,fit(g,'Mohammed and Mohammedanism (1874), hlm. 17',500,912,34),t,wt('a2',3),{w:500,col:C.sub});
   docBand(g,t,[[DOC.bs,0]]);const k=P(t,wt('a3',0),.4);if(k>0){g.save();g.globalAlpha*=k;lines(g,['“Di sini, bukan bayang-bayang dan misteri,','kita punya sejarah.”'],540,1432,41,56,C.white,'center');g.restore()}});
 sect(g,t,B,Cc,()=>{ICON.forEach(([nm,i],n)=>{const x=84+(n%2)*468,y=330+Math.floor(n/2)*300,t0=[wt('b1',0),wt('b1',1),wt('b1',2),wt('b1',5)][n]-.15;const k=card(g,x,y,444,270,t,t0);if(k){g.save();g.globalAlpha*=k;icon(g,i,x+222,y+115);T(g,nm,x+222,y+236,48,{w:900,al:'center'});g.restore()}});
   const q=wt('b2',0)-.15;rise(g,'Setiap periwayat diteliti',84,1090,fit(g,'Setiap periwayat diteliti',900,912,80),t,q,{w:900,col:C.gold});const nm=['Saksi','Periwayat','Periwayat','Penulis kitab'];
   nm.forEach((s,i)=>{const x=150+i*260,k=P(t,q+.3+i*.22,.4,'back');if(k<=0)return;if(i){g.strokeStyle=C.gold;g.lineWidth=8;g.beginPath();g.moveTo(x-260+52,1220);g.lineTo(x-260+52+(260-104)*cl(k),1220);g.stroke()}g.save();g.translate(x,1220);g.scale(k,k);g.fillStyle=C.gold;g.beginPath();g.arc(0,0,50,0,7);g.fill();g.strokeStyle=C.bg2;g.lineWidth=10;g.lineCap='round';g.beginPath();g.moveTo(-20,2);g.lineTo(-5,17);g.lineTo(22,-15);g.stroke();g.restore();T(g,s,x,1312,30,{w:700,al:'center',col:C.sub,a:cl(k)})});
   T(g,'Ilmu rijal: jarh wa ta’dil',540,1400,32,{w:500,al:'center',col:C.sub,a:P(t,q+1.2,.4)})});
 sect(g,t,Cc,Dd,()=>{pill(g,'SAAT ITU MASIH MEMUSUHI',84,300,t,wt('c1',9)-.1);
   const bub=(y,h,who,txt,t0,right,gold)=>{const x=right?170:84,k=card(g,x,y,826,h,t,t0,gold?C.gold:'rgba(246,242,230,.12)');if(!k)return;g.save();g.globalAlpha*=k;g.translate(0,(1-k)*30);T(g,who,x+40,y+54,30,{w:900,col:gold?C.bg2:C.gold});txt.forEach((l,i)=>T(g,l,x+40,y+112+i*58,46,{w:700,col:gold?C.bg2:C.white}));g.restore()};
   bub(350,200,'HERAKLIUS, KAISAR ROMAWI',['Bertanya kepada Abu Sufyan:'],wt('c1',0)-.15,false);
   bub(580,240,'HERAKLIUS',['Pernahkah kalian','menuduhnya berdusta?'],wt('c2',0)-.15,false);
   bub(850,190,'ABU SUFYAN',['Tidak.'],wt('c3',1)-.15,true,true);
   bub(1070,360,'HERAKLIUS',['Orang yang tidak mau berdusta','atas manusia, mustahil','berdusta atas nama Allah.'],wt('c4',0)-.1,false);
   T(g,'Shahih Bukhari no. 7 (diringkas)',540,1496,34,{w:700,al:'center',col:C.sub,a:P(t,wt('c4',2),.4)})});
 sect(g,t,Dd,E_,()=>{rise(g,'Ajarannya jelas',80,440,fit(g,'Ajarannya jelas',900,912,120),t,wt('d1',0)-.15,{w:900,col:C.gold});
   [['Sembah Allah yang Esa',3],['Shalat',7],['Jujur',8],['Sambung silaturahmi',9],['Jaga kehormatan',11]].forEach(([s,i],n)=>{const y=530+n*185,t0=wt('d1',i)-.15,k=card(g,84,y,912,155,t,t0);if(k){g.save();g.globalAlpha*=k;g.fillStyle=C.gold;g.beginPath();g.arc(170,y+77,44,0,7);g.fill();T(g,''+(n+1),170,y+95,50,{w:900,al:'center',col:C.bg2});T(g,s,250,y+96,fit(g,s,700,720,56),{w:700});g.restore()}})});
 sect(g,t,E_,null,()=>{const o=PH.f1.s-.35;const q=P(t,o,.3,'inn');if(q<1){g.save();g.globalAlpha*=1-q;big(g,'Hidupnya terbuka.',520,t,wt('e1',0)-.1,120);big(g,'Ajarannya terang.',690,t,wt('e1',2)-.1,120,C.gold);big(g,'Periksa,',960,t,wt('e2',1)-.1,190);big(g,'lalu nilai',1140,t,wt('e2',2)-.1,150,C.white,{w:700});big(g,'dengan jujur.',1310,t,wt('e2',4)-.1,150,C.gold);g.restore()}
   if(t>o+.2){rise(g,'Follow',84,760,130,t,o+.2,{w:700});rise(g,'@kanghamdan.s',80,930,fit(g,'@kanghamdan.s',900,912,130),t,o+.4,{w:900,col:C.gold,d:.6});rise(g,'ya, biar nggak ketinggalan!',84,1030,48,t,o+.7,{w:500})}});
 caption(g,t);watermark(g);g.restore()}
