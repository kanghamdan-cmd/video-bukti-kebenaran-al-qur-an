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

// ---------- dokumen ----------
const B0=636,B1=1352,BY=994; // pita dokumen
// kunci kamera: [waktu, x, y pada halaman, skala, putaran]
const DOC={
 doc:{w:2230,h:2900,hl:[[1812,908,262,64,()=>wt('a1',9)-.1,.4],[216,972,926,64,()=>wt('a1',10)-.05,1.25]],
  cam:()=>[[st('a1')-.6,1115,1450,.27,-.035],[wt('a1',3),1115,1300,.33,-.02],[wt('a1',7)+.05,1560,960,.92,-.008],[wt('a1',9)+.25,1560,955,.96,-.006],[wt('a1',10)+.5,690,1010,1.02,0],[en('a2'),700,1010,1.07,0]]},
 sy:{w:1110,h:1960,hl:[[888,1606,186,62,()=>wt('b1',3)-.05,.55]],
  cam:()=>[[st('b1')-.55,555,980,.40,.03],[wt('b1',2),555,1000,.44,.02],[wt('b1',3)+.1,862,1626,2.0,.004],[wt('b2',1),866,1630,2.12,.002],[wt('b2',4),866,1630,2.16,0]]},
 cm:{w:1560,h:2660,hl:[[346,846,392,52,()=>wt('b2',5)-.05,.5],[138,898,376,52,()=>wt('b2',7),.45],[830,838,408,58,()=>wt('b2',10)+.1,.65]],
  cam:()=>[[wt('b2',4)-.75,780,1330,.30,-.03],[wt('b2',4)-.1,760,1000,.6,-.012],[wt('b2',5)+.35,590,880,1.1,-.005],[wt('b2',8)+.15,575,890,1.13,-.003],[wt('b2',10)+.2,1010,872,1.72,0],[en('b2')+.5,1010,872,1.8,0]]},
 mac:{w:1760,h:2700,hl:[[76,1180,232,62,()=>wt('c2',0)-.05,.4],[328,1180,312,62,()=>wt('c2',1),.6],[552,1327,384,62,()=>wt('c2',4)-.05,.6],[338,1403,478,62,()=>wt('c2',8)-.1,.6]],
  cam:()=>[[st('c1')-.55,880,1350,.29,.03],[wt('c1',2),880,1330,.33,.02],[wt('c1',9),700,1240,.78,.006],[wt('c2',0)+.1,390,1225,1.36,.002],[wt('c2',2)+.5,392,1235,1.38,.002],[wt('c2',4)+.1,650,1345,1.4,0],[wt('c2',7),640,1395,1.42,0],[en('c2')+.5,620,1410,1.48,0]]},
 pg:{w:1900,h:2900,hl:[[72,120,136,58,()=>wt('d2',2)-.05,.4],[1042,120,286,58,()=>wt('d2',2)+.3,.5]],
  cam:()=>[[st('d1')-.55,950,1450,.27,-.03],[wt('d1',4),950,1380,.32,-.02],[wt('d1',7),950,560,.5,-.01],[wt('d2',0),700,300,.92,-.004],[wt('d2',2)+.1,560,290,1.0,0],[wt('d2',4),1130,290,1.02,0],[en('d2')+.6,1150,290,1.06,0]]}};
for(const k in DOC){DOC[k].k=k;DOC[k].cam=DOC[k].cam();DOC[k].hl.forEach(h=>h[4]=h[4]())}
function cam(c,t){if(t<=c[0][0])return c[0].slice(1);for(let i=0;i<c.length-1;i++)if(t<c[i+1][0]){const k=E.soft(cl((t-c[i][0])/(c[i+1][0]-c[i][0])));const a=c[i],b=c[i+1];const s=Math.exp(mix(Math.log(a[3]),Math.log(b[3]),k));return[mix(a[1],b[1],k),mix(a[2],b[2],k),s,mix(a[4],b[4],k)]}return c[c.length-1].slice(1)}
function sheet(g,d,t,px,py,cx,cy,s,r,hl=true){g.save();g.translate(px,py);g.rotate(r);g.scale(s,s);g.translate(-cx,-cy);g.save();g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=46;g.shadowOffsetY=22;g.fillStyle='#E9DFC6';g.fillRect(0,0,d.w,d.h);g.restore();g.imageSmoothingQuality='high';g.drawImage(PAGE[d.k],0,0);
 if(hl)for(const[x,y,w,h,t0,du]of d.hl){const k=P(t,t0,du,'soft');if(k<=0)continue;const rtl=d.k==='sy';g.save();g.globalCompositeOperation='multiply';g.fillStyle=C.hl;const ww=w*k,xx=rtl?x+w-ww:x;g.beginPath();g.moveTo(xx-3,y+3);g.lineTo(xx+ww+4,y-1);g.lineTo(xx+ww+1,y+h);g.lineTo(xx-5,y+h-3);g.closePath();g.fill();g.restore()}
 g.restore()}
// pita dokumen dengan tepi yang memudar
const band=mk(),bx=band.getContext('2d');
function docBand(g,t,list){bx.clearRect(0,0,W,H);bx.save();for(const[d,off]of list){if(Math.abs(off)>=.998)continue;const[cx,cy,s,r]=cam(d.cam,t);sheet(bx,d,t,540+off*(620+s*Math.max(cx,d.w-cx)),BY+Math.abs(off)*40,cx,cy,s,r+off*.05)}
 bx.globalCompositeOperation='destination-in';const m=bx.createLinearGradient(0,B0-26,0,B1+26);const e=44/(B1-B0+52);m.addColorStop(0,'rgba(0,0,0,0)');m.addColorStop(e,'#000');m.addColorStop(1-e,'#000');m.addColorStop(1,'rgba(0,0,0,0)');bx.fillStyle=m;bx.fillRect(0,0,W,H);bx.restore();g.drawImage(band,0,0)}

// ---------- garis waktu (skala sebenarnya 630-750) ----------
const TX=y=>84+(y-630)/120*912;const MARK=[['a1',634],['b1',640],['c1',661],['d1',743]];
function timeline(g,t){const a=P(t,st('a1')+.05,.5)*(1-P(t,st('e1')-.35,.4,'inn'));if(a<=0)return;g.save();g.globalAlpha=a;const y=262;g.strokeStyle='rgba(246,242,230,.35)';g.lineWidth=3;g.beginPath();g.moveTo(84,y);g.lineTo(84+912*P(t,st('a1')+.05,.8),y);g.stroke();for(const v of[700,750]){g.beginPath();g.moveTo(TX(v),y-9);g.lineTo(TX(v),y+9);g.stroke();T(g,''+v,TX(v)-(v===750?0:0),y-24,28,{w:500,col:C.sub,al:v===750?'right':'center'})}
 let X=TX(632);for(const[id,yr]of MARK)X=mix(X,TX(yr),P(t,st(id)-.3,.8,'io'));T(g,'632 wafat',84,y-24,28,{w:500,col:C.sub,a:1-P(t,st('b1')-.2,.3)*0});g.fillStyle=C.sub;g.beginPath();g.arc(TX(632),y,8,0,7);g.fill();
 g.strokeStyle=C.hl;g.lineWidth=7;g.beginPath();g.moveTo(TX(632),y);g.lineTo(X,y);g.stroke();for(const[id,yr]of MARK){const k=P(t,st(id)+.35,.4,'back');if(k>0){g.fillStyle=C.hl;g.beginPath();g.arc(TX(yr),y,9*k,0,7);g.fill()}}
 g.fillStyle=C.hl;g.beginPath();g.moveTo(X,y+14);g.lineTo(X-15,y+38);g.lineTo(X+15,y+38);g.fill();g.restore()}

// ---------- judul saksi, terjemah, rujukan ----------
const HEAD=[['a1','±634 M','Doctrina Jacobi','Naskah Kristen berbahasa Yunani','b1'],['b1','±640 M','Thomas','Imam gereja Suriah','c1'],['c1','660-an M','Sebeos','Catatan Armenia yang dikaitkan dengannya','d1'],['d1','Abad ke-8','Yohanes dari Damaskus','Bapa Gereja, pengkritik beliau','e1']];
function heads(g,t){for(const[id,yr,nm,sb,nx]of HEAD){const t0=st(id),o=st(nx)-.5;if(t<t0-.4||t>o+.6)continue;const nmT={a1:wt('a1',5)-.1,b1:wt('b2',0)-.1,c1:wt('c1',7)-.1,d1:wt('d1',4)-.1}[id],sbT={a1:wt('a1',3),b1:wt('b2',1),c1:wt('c1',2),d1:wt('d1',2)}[id];
 rise(g,yr,80,440,122,t,t0-.1,{w:900,col:C.gold,t1:o});rise(g,nm,84,526,fit(g,nm,900,912,62),t,nmT,{w:900,t1:o+.04});rise(g,sb,84,580,36,t,sbT,{w:500,col:C.sub,t1:o+.08})}}
const TR=[[()=>wt('a1',8),()=>st('b1')-.5,'“Nabi telah muncul, datang bersama orang-orang Sarasen.”','Doctrina Jacobi, ed. Bonwetsch (1910), hlm. 86'],
 [()=>wt('b1',3)+.1,()=>wt('b2',4)-.45,'“…Arab-nya Muhammad”','Teks Suriah asli, ed. Brooks, Chronica Minora II, hlm. 147'],
 [()=>wt('b2',4)+.1,()=>st('c1')-.5,'“…perang Romawi dengan Arab-nya Muhammad di Palestina, di timur Gaza…”','Terjemah Latin J.-B. Chabot, Chronica Minora, hlm. 114'],
 [()=>wt('c2',0)-.1,()=>wt('c2',3)-.12,'“…bernama Mahomet, seorang pedagang…”','Terjemah Prancis F. Macler (1904), hlm. 95'],
 [()=>wt('c2',3)+.05,()=>st('d1')-.5,'“…mengenal Tuhan Abraham; karena ia sangat paham sejarah Musa.”','Terjemah Prancis F. Macler (1904), hlm. 95'],
 [()=>wt('d2',1),()=>st('e1')-.5,'“…bernama Mamed”','De Haeresibus, Patrologia Graeca 94, kolom 765']].map(r=>[r[0](),r[1](),r[2],r[3]]);
function trans(g,t){for(const[a,b,s,c]of TR){const k=P(t,a,.4)*(1-P(t,b,.25,'inn'));if(k<=0)continue;g.save();g.globalAlpha=k;g.translate(0,(1-P(t,a,.45))*26);g.font=F(700,41);const L=wrap(g,s,940);const y0=L.length>1?1412:1436;L.forEach((l,i)=>T(g,l,540,y0+i*54,41,{w:700,al:'center'}));T(g,c,540,y0+L.length*54+4,29,{w:500,col:C.sub,al:'center'});g.restore()}}

// ---------- pembuka: kartu halaman menyebar ----------
const FAN=[['pg',.17],['mac',.12],['cm',.06],['doc',-.02]];
const FP={doc:[330,1060,-.12],cm:[505,1010,-.03],mac:[665,1035,.06],pg:[790,1095,.14]};
function push(g,cx,cy,k){g.translate(cx,cy);g.scale(k,k);g.translate(-cx,-cy)}
function S0(g,t){g.save();push(g,300,760,1.0+.045*E.soft(cl(t/6)));S0b(g,t);g.restore()}
function S0b(g,t){const o=st('a1')-.55;const up=P(t,st('h2')-.15,.7,'io'),q=P(t,o,.55,'inn');
 const y=mix(760,470,up);if(q<1){g.save();g.globalAlpha=1-q;g.translate(0,-q*120);
  g.font=F(700,74);const m=T(g,'Nabi Muhammad',84,y-150,74,{w:700});T(g,'ﷺ',84+m+22,y-146,84,{font:AR(84),col:C.gold});
  const a=P(t,-.35,.6);g.save();g.beginPath();g.rect(0,y-150+22,W,220);g.clip();T(g,'Tokoh fiktif?',76,y+(1-a)*190,fit(g,'Tokoh fiktif?',900,928,190),{w:900,col:C.white});g.restore();
  const u=P(t,wt('h1',9)-.05,.55,'soft');if(u>0){g.strokeStyle=C.red;g.lineWidth=13;g.lineCap='round';g.beginPath();for(let i=0;i<=40*u;i++){const xx=84+i/40*890;g[i?'lineTo':'moveTo'](xx,y+46+Math.sin(i*.42)*7)}g.stroke()}g.restore()}
 const ord=['pg','mac','cm','doc'],at={pg:wt('h2',1),mac:wt('h2',3)-.05,cm:wt('h2',4)+.05,doc:wt('h2',6)};
 for(const k of ord){const d=DOC[k],e=P(t,at[k]-.15,.6,'back');if(t<at[k]-.15)continue;const[fx,fy,fr]=FP[k];const go=P(t,o,.75,'io');
  if(k==='doc'){if(t>=st('a1')+.2)continue;const c0=cam(d.cam,t);const s0=.205;sheet(g,d,t,mix(fx,540,go),mix(fy+(1-e)*900,BY,go),d.w/2,d.h/2,mix(s0,c0[2],go),mix(fr,c0[3],go),false)}
  else{const s0=(k==='cm'?610:600)/d.h*1.0;sheet(g,d,t,fx+go*1500,fy+(1-e)*900-go*100,d.w/2,d.h/2,s0,fr+go*.4,false)}}}

// ---------- penutup ----------
const ROW=[['doc','634'],['cm','640'],['mac','660-an'],['pg','Abad ke-8']];
function S5(g,t){g.save();push(g,84,900,1+.03*cl((t-st('e1'))/(DUR-st('e1'))));S5b(g,t);g.restore()}
function S5b(g,t){const t0=st('e1')-.2;ROW.forEach(([k,l],i)=>{const d=DOC[k],a=P(t,t0+i*.09,.75,'back');if(a<=0)return;const x=192+i*232,y=420,s=262/d.h;sheet(g,d,t,x,y+(1-a)*900+Math.sin(t*1.3+i*1.1)*7,d.w/2,d.h/2,s,(i%2?1:-1)*.025+Math.sin(t*.9+i)*.016,false);T(g,l,x,y+186,34,{w:900,al:'center',col:C.gold,a:P(t,t0+.5+i*.09,.4)})});
 const o1=st('e2')-.32,of=st('f1')-.3;
 riseWords(g,[['Kenabian',wt('e1',4)-.05]],80,900,150,t,{w:900,t1:o1});riseWords(g,[['itu',wt('e1',5)],['soal',wt('e1',6)],['iman.',wt('e1',7)]],84,1040,92,t,{w:700,col:C.sub,t1:o1+.04});
 const fz=fit(g,'Tokoh fiktif?',900,912,200);rise(g,'Tokoh fiktif?',78,900,fz,t,wt('e2',1)-.15,{w:900,t1:of});const sk=P(t,wt('e3',2)-.05,  .35,'soft');if(sk>0&&t<of+.25){g.save();g.globalAlpha=1-P(t,of,.22);g.strokeStyle=C.red;g.lineWidth=17;g.lineCap='round';g.beginPath();g.moveTo(74,860);g.lineTo(74+920*sk,838);g.stroke();g.restore()}
 riseWords(g,[['Sejarah',wt('e3',0)-.03],['berkata',wt('e3',1)-.03]],84,1070,98,t,{w:700,t1:of+.03});rise(g,'tidak.',78,1290,230,t,wt('e3',2)-.08,{w:900,col:C.gold,t1:of+.06});
 if(t>st('f1')-.1){rise(g,'Follow',84,880,112,t,st('f1')-.02,{w:700});rise(g,'@kanghamdan.s',80,1026,fit(g,'@kanghamdan.s',900,912,128),t,st('f1')+.25,{w:900,col:C.gold,d:.6});riseWords(g,PH.f1.w.slice(4).map(q=>[q[0],q[1]]),84,1112,42,t,{w:500})}}

// ---------- caption ----------
const CAP=[],CUTS={h1:[3,2,3,3],h2:[1,5,1],a1:[3,2,2,4,4],a2:[3],b1:[3,2],b2:[1,3,2,3,1,3],c1:[2,2,3,2,2],c2:[3,3,4],d1:[2,2,3,2,2],d2:[3,3]};
for(const id in CUTS){const w=PH[id].w;if(CUTS[id].reduce((a,b)=>a+b)!==w.length)throw Error('potongan '+id);let i=0;for(const n of CUTS[id]){const c=w.slice(i,i+n);i+=n;CAP.push({w:c,s:c[0][1]-.06,e:i<w.length?w[i][1]-.06:PH[id].e+.12})}}
CAP.push({w:PH.e1.w.slice(0,4),s:st('e1')-.06,e:wt('e1',4)-.05});
function caption(g,t){const c=CAP.find(c=>t>=c.s&&t<c.e);if(!c)return;g.save();const sz=54;g.font=F(700,sz);const sp=g.measureText(' ').width,tw=c.w.reduce((s,w)=>s+g.measureText(w[0]).width,0)+sp*(c.w.length-1);let x=540-tw/2;const k=P(t,c.s,.16),y=1626;c.w.forEach((w,i)=>{const on=t>=w[1]-.04&&(i+1===c.w.length||t<c.w[i+1][1]-.04),past=t>=w[1]-.04,m=g.measureText(w[0]).width;g.save();g.translate(x+m/2,y+(1-k)*14);if(on){const z=1+.07*(1-P(t,w[1],.25));g.scale(z,z)}g.globalAlpha=k*(past?1:.5);g.shadowColor='rgba(0,8,6,.85)';g.shadowBlur=18;T(g,w[0],0,0,sz,{w:700,al:'center',col:on?C.hl:C.white});g.restore();x+=m+sp});g.restore()}
function watermark(g){g.save();g.font=F(700,34);const s='@kanghamdan.s',w=g.measureText(s).width,cy=1865,h=58,x=540-w/2-26;g.fillStyle='rgba(8,12,32,.4)';g.beginPath();g.roundRect(x,cy-h/2,w+52,h,h/2);g.fill();g.fillStyle='#fff';g.textAlign='center';g.fillText(s,540,cy+11);g.restore()}

function draw(g,t){g.save();g.clearRect(0,0,W,H);g.drawImage(desk,0,0);
 for(let i=0;i<34;i++){const y=(rnd(i)*H-t*(9+14*rnd(i*3)))%H;g.globalAlpha=.05+.13*rnd(i*7);g.fillStyle=C.paper;g.beginPath();g.arc(rnd(i*5)*W+Math.sin(t*.4+i)*18,(y+H)%H,1.5+2.6*rnd(i*9),0,7);g.fill()}g.globalAlpha=1;
 const E1=st('e1');
 if(t<st('a1')+.2)S0(g,t);
 if(t>=st('a1')+.2&&t<E1+.35){const sw=[[DOC.doc,null],[DOC.sy,st('b1')-.55],[DOC.cm,wt('b2',4)-.6],[DOC.mac,st('c1')-.55],[DOC.pg,st('d1')-.55]];let pan=0;sw.forEach(([d,x],i)=>{if(x!=null)pan+=P(t,x,.75,'io')});const out=P(t,E1-.55,.6,'inn');g.save();g.translate(0,out*1300);docBand(g,t,sw.map(([d],i)=>[d,i-pan]));g.restore()}
 timeline(g,t);heads(g,t);trans(g,t);if(t>E1-.6)S5(g,t);
 caption(g,t);watermark(g);g.restore()}
