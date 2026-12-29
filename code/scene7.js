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


const X=window.DATA.extra;
const DOC={bk:{w:X.bk.w,h:X.bk.h,k:'bk',hl:X.bk.hl.map((h,i)=>[h[0],h[1],h[2],h[3],()=>PH.b2.s+.2+i*.35,.5])},
 t56:{w:X.t56.w,h:X.t56.h,k:'t56',hl:X.t56.hl.map((h,i)=>[h[0],h[1],h[2],h[3],()=>PH.j3.w[7][1]+i*.6,.6])},
 t55:{w:X.t55.w,h:X.t55.h,k:'t55',hl:X.t55.hl.map((h,i)=>[h[0],h[1],h[2],h[3],()=>PH.j3.w[4][1]-.1+i*.5,.5])}};
for(const k in DOC){const d=DOC[k];d.hl.forEach(h=>h[4]=h[4]())}
{const d=DOC.bk,c=(x,y,sc,t)=>[t,x,y,sc,0];d.cam=[c(d.w*.5,d.h*.45,940/d.w*.95,PH.b1.s-.4),c(d.w*.5,d.h*.38,940/d.w*1.08,PH.b2.s),c(d.w*.5,d.h*.46,940/d.w*1.09,PH.b2.w[9][1]),c(d.w*.5,d.h*.52,940/d.w*1.1,PH.b3.e+.3)];
 const hy=k=>(X[k].hl[0][1]+X[k].hl[1][1])/2;
 DOC.t55.cam=[[PH.j3.s-.4,DOC.t55.w*.5,DOC.t55.h*.4,.62,0],[PH.j3.w[4][1],DOC.t55.w*.52,hy('t55'),.9,0],[PH.j3.w[7][1],DOC.t55.w*.52,hy('t55'),.92,0]];
 DOC.t56.cam=[[PH.j3.w[7][1]-.5,DOC.t56.w*.545,DOC.t56.h*.35,.8,0],[PH.j3.w[7][1]+.5,DOC.t56.w*.545,hy('t56'),1.08,0],[PH.j3.e+.4,DOC.t56.w*.545,hy('t56'),1.1,0]]}
const CAP=[];for(const p of D.ph){let i=0;for(const n of p.cut){const c=p.w.slice(i,i+n);i+=n;CAP.push({w:c,s:c[0][1]-.06,e:i<p.w.length?p.w[i][1]-.06:p.e+.12})}}
function caption(g,t){const c=CAP.find(c=>t>=c.s&&t<c.e);if(!c)return;g.save();const sz=54;g.font=F(700,sz);const sp=g.measureText(' ').width,tw=c.w.reduce((s,w)=>s+g.measureText(w[0]).width,0)+sp*(c.w.length-1);let x=540-tw/2;const k=P(t,c.s,.16),y=1626;c.w.forEach((w,i)=>{const on=t>=w[1]-.04&&(i+1===c.w.length||t<c.w[i+1][1]-.04),past=t>=w[1]-.04,m=g.measureText(w[0]).width;g.save();g.translate(x+m/2,y+(1-k)*14);if(on){const z=1+.07*(1-P(t,w[1],.25));g.scale(z,z)}g.globalAlpha=k*(past?1:.5);g.shadowColor='rgba(0,8,6,.85)';g.shadowBlur=18;T(g,w[0],0,0,sz,{w:700,al:'center',col:on?C.hl:C.white});g.restore();x+=m+sp});g.restore()}
function watermark(g){g.save();g.font=F(700,34);const s='@kanghamdan.s',w=g.measureText(s).width,cy=1865,h=58,x=540-w/2-26;g.fillStyle='rgba(8,12,32,.4)';g.beginPath();g.roundRect(x,cy-h/2,w+52,h,h/2);g.fill();g.fillStyle='#fff';g.textAlign='center';g.fillText(s,540,cy+11);g.restore()}


function sect(g,t,a,b,fn){const i=P(t,a,.35),o=b?P(t,b-.25,.3,'inn'):0;if(i<=0||o>=1)return;g.save();g.globalAlpha=(1-o)*cl(i*1.5);const k=1+.03*cl((t-a)/((b||DUR)-a));g.translate(84,800);g.scale(k,k);g.translate(-84,-800-o*60);fn();g.restore()}
function pill(g,s,x,y,t,t0){const k=P(t,t0,.45,'back');if(k<=0)return;g.save();g.font=F(900,34);const w=g.measureText(s).width+64;g.fillStyle=C.gold;g.beginPath();g.roundRect(x,y-46,w*k,66,33);g.fill();T(g,s,x+32,y,34,{w:900,col:C.bg2,a:cl(k)});g.restore()}
function card(g,x,y,w,h,t,t0,fill,dy=30){const k=P(t,t0,.45);if(k<=0)return 0;g.save();g.globalAlpha*=k;g.translate(0,(1-k)*dy);g.fillStyle=fill||'rgba(246,242,230,.1)';g.beginPath();g.roundRect(x,y,w,h,30);g.fill();g.restore();return k}
function big(g,s,y,t,t0,max,col,o={}){rise(g,s,80,y,fit(g,s,o.w||900,900,max),t,t0,{w:o.w||900,col})}
function lines(g,arr,x,y,sz,lh,col,al){arr.forEach((l,i)=>T(g,l,x,y+i*lh,sz,{w:700,col,al}))}

function moon(g,x,y,r,split,glow=1){g.save();g.translate(x,y);const gr=g.createRadialGradient(0,0,r*.6,0,0,r*2.4);gr.addColorStop(0,`rgba(255,244,200,${.35*glow})`);gr.addColorStop(1,'rgba(255,244,200,0)');g.fillStyle=gr;g.fillRect(-r*2.5,-r*2.5,r*5,r*5);
 for(const sd of[-1,1]){g.save();g.translate(sd*split*r*.42,sd*split*r*.06);g.rotate(sd*split*.12);g.beginPath();g.arc(0,0,r,sd<0?Math.PI/2:-Math.PI/2,sd<0?Math.PI*1.5:Math.PI/2);g.closePath();g.fillStyle='#F6ECC4';g.fill();g.save();g.clip();g.fillStyle='rgba(150,135,95,.35)';for(let i=0;i<9;i++){g.beginPath();g.arc((rnd(i*3)-.5)*r*1.7,(rnd(i*5+1)-.5)*r*1.7,r*(.06+.12*rnd(i*7)),0,7);g.fill()}g.restore();g.restore()}
 if(split>.02){g.strokeStyle=`rgba(255,212,101,${cl(split*2)*.8})`;g.lineWidth=5;g.beginPath();g.moveTo(0,-r*1.05);for(let i=1;i<=10;i++)g.lineTo((i%2?9:-9)*(1-split),-r*1.05+i*r*.21);g.stroke()}g.restore()}
function stars(g,t,n,h){for(let i=0;i<n;i++){g.globalAlpha=.25+.55*Math.abs(Math.sin(t*1.2+i*2.1));g.fillStyle=i%7?'#F6F2E6':'#FFD465';g.beginPath();g.arc(rnd(i)*W,rnd(i*3+2)*h+40,1.3+2.6*rnd(i*7),0,7);g.fill()}g.globalAlpha=1}
function palace(g,dy){g.save();g.translate(0,dy);g.fillStyle='#06110F';
 const dome=(x,y,r)=>{g.beginPath();g.moveTo(x-r,y);g.bezierCurveTo(x-r*1.25,y-r*.9,x-r*.2,y-r*1.15,x,y-r*1.6);g.bezierCurveTo(x+r*.2,y-r*1.15,x+r*1.25,y-r*.9,x+r,y);g.fill();g.fillRect(x-4,y-r*1.95,8,r*.4)};
 g.fillRect(0,1240,1080,400);g.fillRect(80,1150,200,100);dome(180,1150,90);g.fillRect(830,1120,190,130);dome(925,1120,84);g.fillRect(330,1200,420,60);
 for(let x=10;x<1080;x+=54)g.fillRect(x,1214,30,30);
 for(let x=60;x<1040;x+=130){g.fillStyle='#FFD465';g.globalAlpha=.55;g.beginPath();g.moveTo(x,1400);g.lineTo(x,1340);g.arc(x+22,1340,22,Math.PI,0);g.lineTo(x+44,1400);g.fill();g.globalAlpha=1;g.fillStyle='#06110F'}
 // raja: siluet bermahkota di atap
 g.translate(540,1200);g.fillStyle='#030A09';g.beginPath();g.moveTo(-52,0);g.quadraticCurveTo(-44,-96,0,-104);g.quadraticCurveTo(44,-96,52,0);g.fill();g.beginPath();g.arc(0,-130,27,0,7);g.fill();g.beginPath();g.moveTo(-28,-148);g.lineTo(-30,-184);g.lineTo(-12,-164);g.lineTo(0,-194);g.lineTo(12,-164);g.lineTo(30,-184);g.lineTo(28,-148);g.fill();g.strokeStyle='#030A09';g.lineWidth=20;g.lineCap='round';g.beginPath();g.moveTo(30,-80);g.lineTo(78,-142);g.stroke();g.restore()}
function ship(g,x,y,t){g.save();g.translate(x,y+Math.sin(t*2.1)*9);g.rotate(Math.sin(t*1.6)*.04);g.fillStyle='#06110F';g.beginPath();g.moveTo(-150,0);g.quadraticCurveTo(-110,82,0,84);g.quadraticCurveTo(120,82,175,-24);g.lineTo(110,0);g.fill();g.fillRect(-6,-200,12,200);g.fillStyle='#F2E9D3';g.beginPath();g.moveTo(8,-195);g.quadraticCurveTo(150,-120,10,-24);g.fill();g.beginPath();g.moveTo(-8,-170);g.quadraticCurveTo(-110,-100,-10,-30);g.fill();g.restore()}
function sea(g,t,y){for(let l=0;l<3;l++){g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=14)g.lineTo(x,y+l*46+Math.sin(x*.012+t*(1.6+l*.4)+l*2)*(14+l*5));g.lineTo(W,H);g.closePath();g.fillStyle=['#1F5A58','#15413F','#0B2625'][l];g.fill()}}
function icon(g,i,x,y){g.save();g.translate(x,y);g.strokeStyle=C.gold;g.lineWidth=9;g.lineCap='round';g.beginPath();
 if(i===0){g.arc(0,0,46,0,7);g.moveTo(0,0);g.lineTo(0,-28);g.moveTo(0,0);g.lineTo(20,12);g.stroke()}
 if(i===1){g.arc(0,0,46,.45,Math.PI*1.75);g.quadraticCurveTo(-4,4,41,20);g.stroke()}
 if(i===2){g.arc(0,0,46,0,7);g.stroke();g.fillStyle=C.gold;g.beginPath();g.arc(0,0,46,-Math.PI/2,Math.PI/2);g.fill()}g.restore()}
function draw(g,t){g.save();g.clearRect(0,0,W,H);g.drawImage(desk,0,0);
 const w=(id,k)=>PH[id].w[Math.min(k,PH[id].w.length-1)][1];
 const A=PH.d1.s-.3,B=PH.b1.s-.35,K=PH.k1.s-.35,Q=PH.q1.s-.35,J=PH.j1.s-.35,Z=PH.z1.s-.35;
 if(t<A+.3){const o=P(t,A,.3,'inn');g.save();g.globalAlpha=1-o;stars(g,t,90,1000);const sp=P(t,w('h',11)-.35,1.1,'io');moon(g,640,720-20*P(t,0,5,'lin'),180,sp,1);palace(g,0);
   rise(g,'Raja di India,',80,300,84,t,-.3,{w:900});rise(g,'di atap istananya…',80,390,58,t,w('h',5)-.2,{w:700,col:C.sub});rise(g,'bulan terbelah!',80,480,84,t,w('h',11)-.2,{w:900,col:C.gold});pill(g,'ILUSTRASI · SALAH SATU VERSI KISAH',190,1520,t,.6);g.restore()}
 sect(g,t,A,B,()=>{moon(g,540,380,110,1,.8);rise(g,'QS Al-Qamar: 1',540-190,610,48,t,w('d2',0),{w:900,col:C.gold});const k=P(t,w('d2',2)-.3,.6);if(k>0){g.save();g.globalAlpha*=k;g.direction='rtl';g.font=AR(74);g.textAlign='center';g.fillStyle=C.white;const L=wrap(g,X.ayat,900);L.forEach((l,i)=>g.fillText(l,540,800+i*140));g.restore()}
   const q=P(t,w('d2',3)-.2,.5);if(q>0){g.save();g.globalAlpha*=q;lines(g,['“Saat (hari Kiamat) semakin dekat,','bulan pun terbelah.”'],540,1150,48,66,C.white,'center');g.restore()}rise(g,'Peristiwa ini nyata bagi umat Islam',84,1380,fit(g,'Peristiwa ini nyata bagi umat Islam',700,912,48),t,w('d1',3)-.1,{w:700,col:C.sub})});
 sect(g,t,B,K,()=>{pill(g,'HADITS SHAHIH',84,330,t,w('b1',0)-.1);big(g,'Shahih Bukhari 3868',450,t,w('b1',2)-.1,76);rise(g,'Dari Anas bin Malik, terj. Muhsin Khan (Darussalam)',84,515,fit(g,'Dari Anas bin Malik, terj. Muhsin Khan (Darussalam)',500,912,34),t,w('b1',3),{w:500,col:C.sub});docBand(g,t,[[DOC.bk,0]]);const k=P(t,w('b2',9),.4);if(k>0){g.save();g.globalAlpha*=k;lines(g,['“…bulan terbelah dua, sampai mereka','melihat Gua Hira di antaranya.”'],540,1432,42,56,C.white,'center');g.restore()}});
 sect(g,t,K,Q,()=>{stars(g,t,50,700);moon(g,850,400,80,1,.6);big(g,'Lalu raja itu?',360,t,w('k1',0)-.1,100,C.gold);
   [['Bertanya tentang yang dilihatnya',w('k2',5)],['Mendengar kabar tentang Nabi ﷺ',w('k3',1)],['Masuk Islam',w('k4',2)],['Berlayar menuju Arab',w('k4',5)]].forEach(([s,t0],i)=>{const y=520+i*150,k=card(g,84,y,912,124,t,t0-.2);if(k){g.save();g.globalAlpha*=k;g.fillStyle=C.gold;g.beginPath();g.arc(160,y+62,38,0,7);g.fill();T(g,''+(i+1),160,y+78,44,{w:900,al:'center',col:C.bg2});T(g,s,230,y+78,fit(g,s,700,740,46),{w:700});g.restore()}});
   sea(g,t,1360);ship(g,mix(220,860,P(t,w('k4',4)-.6,4,'io')),1340,t);T(g,'Ilustrasi · salah satu versi',540,1180,32,{w:500,al:'center',col:C.sub})});
 sect(g,t,Q,J,()=>{pill(g,'ADA YANG BERTANYA',84,330,t,w('q1',0)-.1);rise(g,'Kenapa bangsa lain',80,480,fit(g,'Kenapa bangsa lain',900,912,100),t,w('q1',7)-.1,{w:900});rise(g,'tidak mencatatnya?',80,600,fit(g,'tidak mencatatnya?',900,912,100),t,w('q1',10)-.15,{w:900,col:C.gold});
   rise(g,'Jawaban yang biasa dipakai ulama:',84,720,fit(g,'Jawaban yang biasa dipakai ulama:',700,912,46),t,w('q2',0)-.1,{w:700,col:C.sub});
   [['Peristiwanya singkat',0,w('q3',1)],['Terjadi malam hari',1,w('q3',3)],['Tak semua wilayah bisa melihat',2,w('q3',7)]].forEach(([s,i,t0],n)=>{const y=780+n*220,k=card(g,84,y,912,188,t,t0-.2);if(k){g.save();g.globalAlpha*=k;icon(g,i,190,y+94);T(g,s,280,y+112,fit(g,s,900,690,50),{w:900});g.restore()}})});
 const J3=PH.j3.s-.3;
 sect(g,t,J,J3,()=>{stars(g,t,50,700);moon(g,850,380,80,0,.6);pill(g,'MENURUT TRADISI MALABAR',84,330,t,w('j1',4)-.2);big(g,'Raja itu',560,t,w('j1',0)-.1,170);big(g,'masuk Islam.',740,t,w('j1',2)-.1,170,C.gold);const k=card(g,84,860,912,200,t,w('j2',3)-.2);if(k){g.save();g.globalAlpha*=k;T(g,'Juga dicatat ulama India',540,945,46,{w:700,al:'center'});T(g,'Syaikh Zainuddin',540,1018,56,{w:900,al:'center',col:C.gold});g.restore()}sea(g,t,1360);ship(g,mix(300,760,P(t,PH.j1.s,6,'io')),1340,t)});
 sect(g,t,J3,Z,()=>{const two=P(t,w('j3',7)-.3,.6,'io');pill(g,'YANG MASIH DIPERDEBATKAN',84,330,t,w('j3',2)-.3);if(two<.5){big(g,'1. Waktunya',450,t,w('j3',3)-.2,88)}else{big(g,'2. Pertemuannya',450,t,w('j3',7)-.1,88)}
   rise(g,'Tuhfat al-Mujahidin, terj. Rowlandson (1833), hlm. '+(two<.5?'55':'56'),84,515,fit(g,'Tuhfat al-Mujahidin, terj. Rowlandson (1833), hlm. 55',500,912,34),t,w('j3',2),{w:500,col:C.sub});docBand(g,t,[[DOC.t55,-two],[DOC.t56,1-two]]);
   const k=P(t,w('j3',4),.4);if(k>0){g.save();g.globalAlpha*=k;lines(g,two<.5?['Dugaan penulisnya: sekitar','200 tahun setelah hijrah.']:['Cerita bertemu Nabi ﷺ:','“sedikit sekali benarnya.”'],540,1432,44,58,C.white,'center');g.restore()}});
 sect(g,t,Z,null,()=>{const o=PH.f.s-.3,q=P(t,o,.3,'inn');if(q<1){g.save();g.globalAlpha*=1-q;rise(g,'Dalil utama:',80,430,80,t,w('z1',1)-.15,{w:700});[['Al-Qur’an',w('z1',6)],['Hadits shahih',w('z1',8)]].forEach(([s,t0],i)=>{const y=520+i*230,k=card(g,84,y,912,200,t,t0-.2,C.gold);if(k){g.save();g.globalAlpha*=k;T(g,s,540,y+130,90,{w:900,al:'center',col:C.bg2});g.restore()}});const k=card(g,84,1060,912,250,t,w('z2',1)-.2);if(k){g.save();g.globalAlpha*=k;T(g,'Kisah raja India',540,1140,56,{w:900,al:'center'});T(g,'bagian dari tradisi',540,1212,40,{w:500,al:'center',col:C.sub});T(g,'masuknya Islam di Malabar',540,1268,40,{w:700,al:'center',col:C.gold});g.restore()}g.restore()}
   if(t>o+.1){moon(g,540,420,120,0,1);rise(g,'Follow',84,800,130,t,o+.1,{w:700});rise(g,'@kanghamdan.s',80,970,fit(g,'@kanghamdan.s',900,912,130),t,o+.3,{w:900,col:C.gold,d:.6})}});
 caption(g,t);watermark(g);g.restore()}
