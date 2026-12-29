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
const PAGE={};for(const k in IMG){const im=IMG[k],c=mk(im.width,im.height),x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='multiply';x.fillStyle='#FFF3D8';x.fillRect(0,0,c.width,c.height);PAGE[k]=c}

function T(g,s,x,y,sz,{w=700,col=C.white,al='left',a=1,font}={}){if(a<=0)return 0;g.save();g.globalAlpha*=a;g.font=font||F(w,sz);g.fillStyle=col;g.textAlign=al;g.fillText(s,x,y);const m=g.measureText(s).width;g.restore();return m}
function rise(g,s,x,y,sz,t,t0,o={}){const k=P(t,t0,o.d||.5),q=o.t1!=null?P(t,o.t1,.3,'inn'):0;if(k<=0||q>=1)return;g.save();g.beginPath();g.rect(-50,y-sz*1.02,W+100,sz*1.36);g.clip();T(g,s,x,y+(1-k)*sz*1.35-q*sz*1.35,sz,o);g.restore()}
function riseWords(g,L,x,y,sz,t,o={}){g.save();g.font=F(o.w||700,sz);const sp=g.measureText(' ').width;let X=x;for(const[s,t0,col]of L){const m=g.measureText(s).width;rise(g,s,X,y,sz,t,t0,{...o,col:col||o.col});X+=m+sp}g.restore()}
function fit(g,s,w,mx,max){g.save();g.font=F(w,100);const m=g.measureText(s).width;g.restore();return Math.min(max,mx/m*100)}
function wrap(g,s,mw){const L=[];let c='';for(const w of s.split(' ')){const n=c?c+' '+w:w;if(g.measureText(n).width>mw&&c){L.push(c);c=w}else c=n}L.push(c);return L}

// ---------- dokumen ----------
const B0=636,B1=1352,BY=994; // pita dokumen
// kunci kamera: [waktu, x, y pada halaman, skala, putaran]
const DOC={
 frag:{w:1500,h:1880,hl:[[405,942,252,52,()=>wt('a3',5)-.1,.6],[490,476,232,52,()=>wt('a3',6),.6]],
  cam:()=>[[st('a1')-.6,750,940,.40,-.035],[wt('a1',3),750,900,.47,-.02],[wt('a2',0),720,700,.66,-.008],[wt('a2',5),700,800,.70,-.004],[wt('a3',3),700,940,.86,0],[wt('a3',5)+.2,570,950,1.5,0],[wt('a3',7),600,720,1.0,0],[en('a3')+.5,600,720,1.04,0]]},
 khuz:{w:1520,h:2300,hl:[[222,922,540,50,()=>wt('b2',0)-.05,.6],[1038,928,430,50,()=>wt('b2',4)-.1,.6],[128,983,335,50,()=>wt('b2',6)-.1,.4],[483,985,675,50,()=>wt('b3',1)-.05,.9]],
  cam:()=>[[st('b1')-.55,760,1150,.34,.03],[wt('b1',3),760,1120,.40,.015],[wt('b2',0),520,960,1.15,.004],[wt('b2',4),1180,965,1.15,.002],[wt('b2',6)+.3,700,975,1.0,0],[wt('b3',1),800,1005,1.35,0],[en('b3')+.6,800,1005,1.44,0]]},
 memo:{w:1560,h:900,hl:[[322,143,880,48,()=>wt('c2',1)-.1,1.6],[696,558,246,50,()=>wt('c2',3),.5]],
  cam:()=>[[st('c1')-.55,780,450,.40,-.03],[wt('c1',4),780,420,.55,-.012],[wt('c1',8),780,330,.72,-.004],[wt('c2',1),770,190,1.12,0],[wt('c2',4),770,180,1.14,0],[wt('c3',2),780,450,.72,0],[en('c4')+.6,780,450,.76,0]]}};
for(const k in DOC){DOC[k].k=k;DOC[k].cam=DOC[k].cam();DOC[k].hl.forEach(h=>h[4]=h[4]())}
function cam(c,t){if(t<=c[0][0])return c[0].slice(1);for(let i=0;i<c.length-1;i++)if(t<c[i+1][0]){const k=E.soft(cl((t-c[i][0])/(c[i+1][0]-c[i][0])));const a=c[i],b=c[i+1];const s=Math.exp(mix(Math.log(a[3]),Math.log(b[3]),k));return[mix(a[1],b[1],k),mix(a[2],b[2],k),s,mix(a[4],b[4],k)]}return c[c.length-1].slice(1)}
function sheet(g,d,t,px,py,cx,cy,s,r,hl=true){g.save();g.translate(px,py);g.rotate(r);g.scale(s,s);g.translate(-cx,-cy);g.save();g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=46;g.shadowOffsetY=22;g.fillStyle='#E9DFC6';g.fillRect(0,0,d.w,d.h);g.restore();g.imageSmoothingQuality='high';g.drawImage(PAGE[d.k],0,0);
 if(hl)for(const[x,y,w,h,t0,du]of d.hl){const k=P(t,t0,du,'soft');if(k<=0)continue;const rtl=d.k==='sy';g.save();g.globalCompositeOperation='multiply';g.fillStyle=C.hl;const ww=w*k,xx=rtl?x+w-ww:x;g.beginPath();g.moveTo(xx-3,y+3);g.lineTo(xx+ww+4,y-1);g.lineTo(xx+ww+1,y+h);g.lineTo(xx-5,y+h-3);g.closePath();g.fill();g.restore()}
 g.restore()}
// pita dokumen dengan tepi yang memudar
const band=mk(),bx=band.getContext('2d');
function docBand(g,t,list){bx.clearRect(0,0,W,H);bx.save();for(const[d,off]of list){if(Math.abs(off)>=.998)continue;const[cx,cy,s,r]=cam(d.cam,t);sheet(bx,d,t,540+off*(620+s*Math.max(cx,d.w-cx)),BY+Math.abs(off)*40,cx,cy,s,r+off*.05)}
 bx.globalCompositeOperation='destination-in';const m=bx.createLinearGradient(0,B0-26,0,B1+26);const e=44/(B1-B0+52);m.addColorStop(0,'rgba(0,0,0,0)');m.addColorStop(e,'#000');m.addColorStop(1-e,'#000');m.addColorStop(1,'rgba(0,0,0,0)');bx.fillStyle=m;bx.fillRect(0,0,W,H);bx.restore();g.drawImage(band,0,0)}

// ---------- garis waktu (skala 630-730) ----------
const TX=y=>84+(y-630)/100*912;const MARK=[['a1',636],['b1',661],['c1',724]];
function timeline(g,t){const a=P(t,st('a1')+.05,.5)*(1-P(t,st('e1')-.35,.4,'inn'));if(a<=0)return;g.save();g.globalAlpha=a;const y=262;g.strokeStyle='rgba(246,242,230,.35)';g.lineWidth=3;g.beginPath();g.moveTo(84,y);g.lineTo(84+912*P(t,st('a1')+.05,.8),y);g.stroke();g.beginPath();g.moveTo(TX(700),y-9);g.lineTo(TX(700),y+9);g.stroke();T(g,'700',TX(700),y-24,28,{w:500,col:C.sub,al:'center'});
 let X=TX(633);for(const[id,yr]of MARK)X=mix(X,TX(yr),P(t,st(id)-.3,.8,'io'));T(g,'632 wafat',84,y-24,28,{w:500,col:C.sub});g.fillStyle=C.sub;g.beginPath();g.arc(TX(632),y,8,0,7);g.fill();
 g.strokeStyle=C.hl;g.lineWidth=7;g.beginPath();g.moveTo(TX(632),y);g.lineTo(X,y);g.stroke();for(const[id,yr]of MARK){const k=P(t,st(id)+.35,.4,'back');if(k>0){g.fillStyle=C.hl;g.beginPath();g.arc(TX(yr),y,9*k,0,7);g.fill()}}
 g.fillStyle=C.hl;g.beginPath();g.moveTo(X,y+14);g.lineTo(X-15,y+38);g.lineTo(X+15,y+38);g.fill();g.restore()}
const HEAD=[['a1','±636 M','Catatan di lembar Bible','Lembar kosong kitab Matius–Markus','b1'],['b1','660-an M','Kronik Khuzistan','Kronik Kristen Suriah Timur','c1'],['c1','±724 M','Daftar penguasa Arab','Berbahasa Suriah','e1']];
function heads(g,t){for(const[id,yr,nm,sb,nx]of HEAD){const t0=st(id),o=st(nx)-.5;if(t<t0-.4||t>o+.6)continue;const nmT={a1:wt('a2',0),b1:wt('b1',2),c1:wt('c1',4)}[id];
 rise(g,yr,80,440,122,t,t0-.1,{w:900,col:C.gold,t1:o});rise(g,nm,84,526,fit(g,nm,900,912,60),t,nmT-.1,{w:900,t1:o+.04});rise(g,sb,84,580,36,t,nmT+.3,{w:500,col:C.sub,t1:o+.08})}}
const TR=[[()=>wt('a3',5),()=>st('b1')-.5,'“…Muhammad, dan banyak orang terbunuh…”','Terjemah Latin J.-B. Chabot, Chronica Minora (teks Suriah hlm. 75)'],
 [()=>wt('b2',0),()=>wt('b3',1)-.15,'“…anak-anak Ismail, tak terhitung seperti pasir di tepi laut.”','Terjemah Latin, Chronica Minora, hlm. 26'],
 [()=>wt('b3',1),()=>st('c1')-.5,'“Pemimpin mereka adalah Muhammad.”','Terjemah Latin, Chronica Minora, hlm. 26'],
 [()=>wt('c2',1),()=>wt('c3',0)-.1,'“Riwayat hidup Muhammad, utusan Allah”','Terjemah Latin J.-B. Chabot, Chronica Minora, hlm. 119'],
 [()=>wt('c3',2),()=>st('e1')-.5,'Diduga salinan dari sumber Muslim','Bukan pengakuan iman penyalinnya']].map(r=>[r[0](),r[1](),r[2],r[3]]);
function trans(g,t){for(const[a,b,s,c]of TR){const k=P(t,a,.4)*(1-P(t,b,.25,'inn'));if(k<=0)continue;g.save();g.globalAlpha=k;g.translate(0,(1-P(t,a,.45))*26);g.font=F(700,41);const L=wrap(g,s,940);const y0=L.length>1?1412:1436;L.forEach((l,i)=>T(g,l,540,y0+i*54,41,{w:700,al:'center'}));T(g,c,540,y0+L.length*54+4,fit(g,c,500,960,29),{w:500,col:C.sub,al:'center'});g.restore()}}

// ---------- pembuka ----------
const FP={frag:[310,1190,-.12],khuz:[545,1150,-.01],memo:[760,1250,.1]},FS={frag:500/1880,khuz:570/2300,memo:470/1560};
function push(g,cx,cy,k){g.translate(cx,cy);g.scale(k,k);g.translate(-cx,-cy)}
function S0(g,t){const o=st('a1')-.55,q=P(t,o,.55,'inn');g.save();push(g,300,760,1+.04*E.soft(cl(t/6)));
 if(q<1){g.save();g.globalAlpha=1-q;g.translate(0,-q*120);const k0=P(t,-.3,.5,'back');g.fillStyle=C.gold;g.beginPath();g.roundRect(80,300,250*k0,70,35);g.fill();T(g,'BAGIAN 2',205,348,36,{w:900,col:C.bg2,al:'center',a:cl(k0)});
  rise(g,'Nama Muhammad',80,500,fit(g,'Nama Muhammad',900,912,110),t,.0,{w:700});g.font=F(700,74);rise(g,'di lembar',80,630,110,t,wt('h2',6)-.2,{w:700});rise(g,'Bible',76,850,250,t,wt('h2',10)-.15,{w:900,col:C.gold});g.restore()}
 for(const k of ['memo','khuz','frag']){const d=DOC[k];const at={memo:wt('h2',2),khuz:wt('h2',3),frag:wt('h2',5)}[k];const e=P(t,at-.15,.6,'back');if(t<at-.15)continue;const[fx,fy,fr]=FP[k],go=P(t,o,.75,'io');
  if(k==='frag'){if(t>=st('a1')+.2)continue;const c0=cam(d.cam,t);sheet(g,d,t,mix(fx,540,go),mix(fy+(1-e)*900+200*(1-go)*0,BY,go),d.w/2,d.h/2,mix(FS[k],c0[2],go),mix(fr,c0[3],go),false)}
  else sheet(g,d,t,fx+go*1500,fy+(1-e)*900-go*100,d.w/2,d.h/2,FS[k],fr+go*.4,false)}g.restore()}
// ---------- penutup ----------
const ROW=[['frag','636'],['khuz','660-an'],['memo','±724']];
function S5(g,t){g.save();push(g,84,900,1+.03*cl((t-st('e1'))/(DUR-st('e1'))));const t0=st('e1')-.2;ROW.forEach(([k,l],i)=>{const d=DOC[k],a=P(t,t0+i*.09,.75,'back');if(a<=0)return;const x=220+i*320,y=440,s=Math.min(260/d.w,300/d.h);sheet(g,d,t,x,y+(1-a)*900+Math.sin(t*1.3+i*1.1)*7,d.w/2,d.h/2,s,(i%2?1:-1)*.025+Math.sin(t*.9+i)*.016,false);T(g,l,x,y+196,40,{w:900,al:'center',col:C.gold,a:P(t,t0+.5+i*.09,.4)})});
 const o1=st('e3')-.3,of=st('f1')-.3;
 rise(g,'Namanya',78,900,150,t,wt('e2',0)-.1,{w:900,t1:o1});rise(g,'tercatat.',78,1060,150,t,wt('e2',1)-.05,{w:900,col:C.gold,t1:o1+.04});riseWords(g,[['dari',wt('e2',2)],['generasi',wt('e2',3)],['ke',wt('e2',4)],['generasi',wt('e2',5)]],84,1170,64,t,{w:500,col:C.sub,t1:o1+.08});
 const fz=fit(g,'Tokoh fiktif?',900,912,200);rise(g,'Tokoh fiktif?',78,960,fz,t,wt('e3',5)-.15,{w:900,t1:of});const sk=P(t,wt('e3',6)+.25,.35,'soft');if(sk>0&&t<of+.25){g.save();g.globalAlpha=1-P(t,of,.22);g.strokeStyle=C.red;g.lineWidth=17;g.lineCap='round';g.beginPath();g.moveTo(74,920);g.lineTo(74+920*sk,898);g.stroke();g.restore()}
 if(t>st('f1')-.1){rise(g,'Follow',84,900,112,t,st('f1')-.02,{w:700});rise(g,'@kanghamdan.s',80,1046,fit(g,'@kanghamdan.s',900,912,128),t,st('f1')+.25,{w:900,col:C.gold,d:.6});riseWords(g,PH.f1.w.slice(4).map(q=>[q[0],q[1]]),84,1132,42,t,{w:500})}
 g.restore()}

// ---------- caption ----------
const CAP=[],CUTS={h1:[2],h2:[2,4,3,2],a1:[3,3,3],a2:[3,3],a3:[3,2,3],b1:[2,4,2],b2:[3,4],b3:[3,2],c1:[3,3,3],c2:[1,3,2],c3:[3,4],c4:[3,3],e1:[4],e2:[2,4],e3:[3,4]};
for(const id in CUTS){const w=PH[id].w;if(CUTS[id].reduce((a,b)=>a+b)!==w.length)throw Error('potongan '+id);let i=0;for(const n of CUTS[id]){const c=w.slice(i,i+n);i+=n;CAP.push({w:c,s:c[0][1]-.06,e:i<w.length?w[i][1]-.06:PH[id].e+.12})}}
function caption(g,t){const c=CAP.find(c=>t>=c.s&&t<c.e);if(!c)return;g.save();const sz=54;g.font=F(700,sz);const sp=g.measureText(' ').width,tw=c.w.reduce((s,w)=>s+g.measureText(w[0]).width,0)+sp*(c.w.length-1);let x=540-tw/2;const k=P(t,c.s,.16),y=1626;c.w.forEach((w,i)=>{const on=t>=w[1]-.04&&(i+1===c.w.length||t<c.w[i+1][1]-.04),past=t>=w[1]-.04,m=g.measureText(w[0]).width;g.save();g.translate(x+m/2,y+(1-k)*14);if(on){const z=1+.07*(1-P(t,w[1],.25));g.scale(z,z)}g.globalAlpha=k*(past?1:.5);g.shadowColor='rgba(0,8,6,.85)';g.shadowBlur=18;T(g,w[0],0,0,sz,{w:700,al:'center',col:on?C.hl:C.white});g.restore();x+=m+sp});g.restore()}
function watermark(g){g.save();g.font=F(700,34);const s='@kanghamdan.s',w=g.measureText(s).width,cy=1865,h=58,x=540-w/2-26;g.fillStyle='rgba(8,12,32,.4)';g.beginPath();g.roundRect(x,cy-h/2,w+52,h,h/2);g.fill();g.fillStyle='#fff';g.textAlign='center';g.fillText(s,540,cy+11);g.restore()}

function draw(g,t){g.save();g.clearRect(0,0,W,H);g.drawImage(desk,0,0);
 for(let i=0;i<34;i++){const y=(rnd(i)*H-t*(9+14*rnd(i*3)))%H;g.globalAlpha=.05+.13*rnd(i*7);g.fillStyle=C.paper;g.beginPath();g.arc(rnd(i*5)*W+Math.sin(t*.4+i)*18,(y+H)%H,1.5+2.6*rnd(i*9),0,7);g.fill()}g.globalAlpha=1;
 const E1=st('e1');
 if(t<st('a1')+.2)S0(g,t);
 if(t>=st('a1')+.2&&t<E1+.35){const sw=[[DOC.frag,null],[DOC.khuz,st('b1')-.55],[DOC.memo,st('c1')-.55]];let pan=0;sw.forEach(([d,x])=>{if(x!=null)pan+=P(t,x,.75,'io')});const out=P(t,E1-.55,.6,'inn');g.save();g.translate(0,out*1300);docBand(g,t,sw.map(([d],i)=>[d,i-pan]));g.restore()}
 timeline(g,t);heads(g,t);trans(g,t);if(t>E1-.6)S5(g,t);
 caption(g,t);watermark(g);g.restore()}
