const W=1080,H=1920,DUR=window.DATA.dur;
const C={ink:'#0B1433',indigo:'#15245A',mid:'#22397F',lift:'#4463B4',gold:'#D9A544',goldHi:'#F6D680',red:'#E0492F',leather:'#8A2B20',leatherD:'#5E1A14',paper:'#E6EAF1',paper2:'#CDD5E3',white:'#F7F5EE'};
const D=window.DATA, PH=Object.fromEntries(D.ph.map(p=>[p.id,p])),NEW=Object.fromEntries(D.nph.map(p=>[p.id,p]));
const F=(w,s)=>`${w} ${s}px Kufam`, AR=s=>`400 ${s}px AmiriQ`;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), mix=(a,b,k)=>a+(b-a)*k;
const E={out:x=>1-Math.pow(1-x,4),inn:x=>x*x*x,io:x=>x<.5?8*x*x*x*x:1-Math.pow(-2*x+2,4)/2,back:x=>{const c=1.5;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)},lin:x=>x,sine:x=>.5-.5*Math.cos(Math.PI*x)};
const P=(t,a,d,e='out')=>E[e](cl((t-a)/d));
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const wt=(id,i)=>PH[id].w[i][1];
const mk=(w=W,h=H)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};

// ---------- latar yang dihitung sekali ----------
const grain=(()=>{const c=mk(540,960),x=c.getContext('2d'),d=x.createImageData(540,960);for(let i=0;i<540*960;i++){const v=128+(rnd(i)-.5)*150;d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=v;d.data[i*4+3]=255}x.putImageData(d,0,0);return c})();
function bg(stops,cx=540,cy=760,r=1350,ga=.07){const c=mk(),x=c.getContext('2d');const g=x.createRadialGradient(cx,cy,60,cx,cy,r);stops.forEach(([o,k])=>g.addColorStop(o,k));x.fillStyle=g;x.fillRect(0,0,W,H);x.globalAlpha=ga;x.globalCompositeOperation='overlay';x.drawImage(grain,0,0,W,H);return c}
const BG={ind:bg([[0,'#20377F'],[.5,C.indigo],[1,C.ink]]),night:bg([[0,'#263F8C'],[.55,'#16265E'],[1,'#0A112C']],600,900,1300),pap:bg([[0,'#F0F3F8'],[.6,C.paper],[1,C.paper2]],540,820,1300,.12),
 sea:bg([[0,'#1B3B78'],[.55,'#12285E'],[1,'#0A1536']],540,500,1400)};

// ---------- bentuk ----------
function star(g,x,y,r,rot=0,n=8,k=.7654){g.beginPath();for(let i=0;i<n*2;i++){const a=rot-Math.PI/2+i*Math.PI/n,q=i%2?r*k:r;g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath()}
const girihStars=(()=>{const L=[],r=108,d=2*r;for(let j=-5;j<=5;j++)for(let i=-3;i<=3;i++)L.push([540+i*d,960+j*d,r,Math.hypot(i*d,j*d)]);return L})();
function girih(g,t,t0,col,al,spd=900,rot=0){g.save();g.strokeStyle=col;g.lineWidth=2.5;for(const[x,y,r,ds]of girihStars){const k=P(t,t0+ds/spd,1.1,'io');if(k<=0)continue;const len=r*8.7;g.globalAlpha=al*k;g.setLineDash([len*k,len]);star(g,x,y,r,rot);g.stroke();g.globalAlpha=al*.6*k;star(g,x,y,r*.52,Math.PI/8+rot);g.setLineDash([len*k*.6,len]);g.stroke()}g.restore()}
// rosette penanda ayat
function rosette(g,x,y,r,txt,t,k=1,dark=false){if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);const rot=(1-Math.min(k,1))*-1.6+t*.12;
 g.shadowColor='rgba(5,10,30,.4)';g.shadowBlur=r*.35;g.shadowOffsetY=r*.12;star(g,0,0,r,rot);const gr=g.createLinearGradient(-r,-r,r,r);gr.addColorStop(0,C.goldHi);gr.addColorStop(.5,C.gold);gr.addColorStop(1,'#B27C24');g.fillStyle=gr;g.fill();g.shadowColor='transparent';
 g.fillStyle=C.indigo;g.beginPath();g.arc(0,0,r*.66,0,7);g.fill();g.strokeStyle=C.goldHi;g.lineWidth=r*.022;g.beginPath();g.arc(0,0,r*.585,0,7);g.stroke();
 for(let i=0;i<8;i++){const a=rot-Math.PI/2+i*Math.PI/4;g.fillStyle=C.red;g.beginPath();g.arc(Math.cos(a)*r*1.17,Math.sin(a)*r*1.17,r*.07,0,7);g.fill()}
 g.fillStyle=C.white;g.font=F(900,r*.72);g.textAlign='center';g.textBaseline='alphabetic';const m=g.measureText(txt);g.fillText(txt,0,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);g.restore()}

// ---------- teks ----------
function T(g,s,x,y,sz,{w=700,col=C.white,al='left',a=1,tr=0,font}={}){if(a<=0)return 0;g.save();g.globalAlpha*=a;g.font=font||F(w,sz);g.fillStyle=col;g.textAlign=al;g.textBaseline='alphabetic';if(tr)g.letterSpacing=tr+'px';g.fillText(s,x,y);const m=g.measureText(s).width;g.restore();return m}
// teks naik dari balik garis (mask), keluar ke atas pada t1
function rise(g,s,x,y,sz,t,t0,o={}){const k=P(t,t0,o.d||.55),q=o.t1?P(t,o.t1,.32,'inn'):0;if(k<=0||q>=1)return;g.save();g.beginPath();g.rect(-50,y-sz*1.02,W+100,sz*1.36);g.clip();T(g,s,x,y+(1-k)*sz*1.35-q*sz*1.35,sz,o);g.restore()}
function riseWords(g,L,x,y,sz,t,o={}){g.save();g.font=F(o.w||700,sz);const sp=g.measureText(' ').width;let tot=L.reduce((s,l)=>s+g.measureText(l[0]).width,0)+sp*(L.length-1);let X=o.al==='center'?x-tot/2:x;for(const[s,t0,col]of L){const m=g.measureText(s).width;rise(g,s,X,y,sz,t,t0,{...o,al:'left',col:col||o.col});X+=m+sp}g.restore();return tot}
function wrap(g,s,mw){const L=[];let c='';for(const w of s.split(' ')){const n=c?c+' '+w:w;if(g.measureText(n).width>mw&&c){L.push(c);c=w}else c=n}L.push(c);return L}
// ayat: selalu utuh, tidak dianimasikan per huruf
function ayah(g,s,x,y,sz,mw,lh,a,col=C.goldHi){if(a<=0)return 0;g.save();g.globalAlpha*=a;g.font=AR(sz);g.direction='rtl';g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle=col;const L=wrap(g,s,mw);L.forEach((l,i)=>g.fillText(l,x,y+i*lh));g.restore();return L.length}
function para(g,s,x,y,sz,mw,lh,{w=500,col=C.white,al='center',a=1}={}){if(a<=0)return 0;g.save();g.globalAlpha*=a;g.font=F(w,sz);g.textAlign=al;g.fillStyle=col;const L=wrap(g,s,mw);L.forEach((l,i)=>g.fillText(l,x,y+i*lh));g.restore();return L.length}
function rule(g,x,y,w,k,col=C.gold){if(k<=0)return;g.save();g.strokeStyle=col;g.fillStyle=col;g.lineWidth=2.5;g.beginPath();g.moveTo(x-w/2*k,y);g.lineTo(x-26,y);g.moveTo(x+26,y);g.lineTo(x+w/2*k,y);g.stroke();star(g,x,y,13*k,0);g.fill();g.restore()}

// ---------- mushaf ----------
function ornCover(g,w,h){ // digambar dari punggung (x=0) ke tepi (x=-w)
 g.fillStyle=C.leather;g.fillRect(-w,-h/2,w,h);const gr=g.createLinearGradient(-w,-h/2,0,h/2);gr.addColorStop(0,'rgba(255,190,150,.22)');gr.addColorStop(.5,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(30,0,0,.45)');g.fillStyle=gr;g.fillRect(-w,-h/2,w,h);
 g.strokeStyle=C.gold;g.lineWidth=5;g.strokeRect(-w+22,-h/2+22,w-44,h-44);g.lineWidth=2;g.strokeRect(-w+36,-h/2+36,w-72,h-72);
 g.fillStyle=C.gold;const s=30;for(let i=0;i<12;i++){}
 g.save();g.beginPath();g.rect(-w+36,-h/2+36,w-72,h-72);g.clip();for(const[a,b]of[[-w+36,-h/2+36],[-36,-h/2+36],[-w+36,h/2-36],[-36,h/2-36]]){star(g,a,b,96,0,8);g.fillStyle='rgba(217,165,68,.95)';g.fill();star(g,a,b,66,Math.PI/8);g.fillStyle=C.leatherD;g.fill()}g.restore();
 const cx=-w/2;star(g,cx,0,w*.31,0,16,.86);g.fillStyle=C.gold;g.fill();star(g,cx,0,w*.26,0,8);g.fillStyle=C.leatherD;g.fill();star(g,cx,0,w*.2,Math.PI/8,8);g.strokeStyle=C.goldHi;g.lineWidth=3;g.stroke();
 for(const q of[-1,1]){g.beginPath();g.ellipse(cx,q*w*.405,w*.035,w*.075,0,0,7);g.fillStyle=C.gold;g.fill()}
 g.fillStyle=C.goldHi;g.font=AR(w*.125);g.textAlign='center';g.direction='rtl';g.fillText('ٱلۡقُرۡءَان',cx,w*.045)}
function page(g,w,h,side){ // side -1 = halaman kiri, 1 = kanan ; x dari punggung
 const X=side<0?-w:0;g.fillStyle='#F3F1E6';g.fillRect(X,-h/2,w,h);const gr=g.createLinearGradient(0,0,side*w,0);gr.addColorStop(0,'rgba(60,45,20,.42)');gr.addColorStop(.16,'rgba(60,45,20,.08)');gr.addColorStop(1,'rgba(60,45,20,0)');g.fillStyle=gr;g.fillRect(X,-h/2,w,h);
 const m=34,x=X+m,y=-h/2+m,ww=w-2*m,hh=h-2*m;g.strokeStyle=C.mid;g.lineWidth=7;g.strokeRect(x,y,ww,hh);g.strokeStyle=C.gold;g.lineWidth=3;g.strokeRect(x+11,y+11,ww-22,hh-22);
 g.fillStyle=C.mid;g.fillRect(x+20,y+20,ww-40,56);star(g,x+ww/2,y+48,24);g.fillStyle=C.gold;g.fill();
 g.fillStyle='rgba(21,36,90,.55)';const n=9,lh=(hh-130)/n;for(let i=0;i<n;i++){const yy=y+100+i*lh,r=rnd(i*7+(side>0?3:50)),cut=ww-68,s=.25+.5*r;g.fillRect(x+34,yy,cut*s-14,8);g.fillRect(x+34+cut*s+14,yy,cut*(1-s)-14,8);star(g,x+34+cut*s,yy+4,11);g.save();g.fillStyle=C.gold;g.fill();g.restore()}}
function mushaf(g,x,y,w,h,f,rot,sc,glow=0){ // f 0 tutup .. 1 terbuka
 g.save();g.translate(x+w/2*(1-f),y);g.rotate(rot);g.scale(sc,sc);
 if(glow>0){const r=w*1.9,gr=g.createRadialGradient(-w/2*(1-f),0,20,-w/2*(1-f),0,r);gr.addColorStop(0,`rgba(246,214,128,${.55*glow})`);gr.addColorStop(1,'rgba(246,214,128,0)');g.fillStyle=gr;g.fillRect(-r*1.6,-r,r*3.2,r*2)}
 g.save();g.shadowColor='rgba(3,6,22,.6)';g.shadowBlur=70;g.shadowOffsetY=46;g.fillStyle=C.leatherD;g.fillRect(-w-8,-h/2-8,w+14,h+16);if(f>.55){g.fillRect(0,-h/2-8,(w+8)*cl((f-.5)*2),h+16)}g.restore();
 for(let i=5;i>=0;i--){g.fillStyle=i%2?'#D9D2BC':'#F3EFE0';g.fillRect(-w+i*0-4+i*1.2,-h/2+2+i*1.6,w,h-4)}
 page(g,w-6,h-12,-1);
 // lembar dan sampul yang berayun ke kanan
 const leaf=(ff,cover)=>{const th=ff*Math.PI,c=-Math.cos(th),s=Math.sin(th);if(Math.abs(c)<.004)return;g.save();const k=s*.16;
  if(ff<.5){g.transform(-c,(-c>0?1:-1)*k*0+ k*.9,0,1,0,0);if(cover)ornCover(g,w,h);else page(g,w-6,h-12,-1);g.fillStyle=`rgba(0,0,0,${.35*s})`;g.fillRect(-w,-h/2,w,h)}
  else{g.transform(c,-k*.9,0,1,0,0);if(cover){g.fillStyle=C.leather;g.fillRect(0,-h/2-8,w+8,h+16)}else page(g,w-6,h-12,1);g.fillStyle=`rgba(0,0,0,${.35*s})`;g.fillRect(0,-h/2,w,h)}g.restore()};
 leaf(cl(f*1.35),true);
 if(f>.12)leaf(cl((f-.12)*1.3),false);if(f>.2)leaf(cl((f-.2)*1.25),false);
 if(f<=0){} g.restore()}
if(!('dummy'in window))window.dummy=1;

function dust(g,t,n,x0,x1,y0,y1,col,al=.8,seed=0){g.save();g.fillStyle=col;for(let i=0;i<n;i++){const s=rnd(i+seed),v=30+60*rnd(i*3+seed),h=y0-y1,yy=y0-((t*v+rnd(i*5+seed)*h)%h),xx=mix(x0,x1,s)+Math.sin(t*.8+i)*22,q=(y0-yy)/h;g.globalAlpha=al*Math.sin(Math.PI*q)*(.4+.6*rnd(i*9));star(g,xx,yy,3+6*rnd(i*11),t*.5+i,4,.38);g.fill()}g.restore()}

// ---------- kepala bagian: rosette besar di tengah lalu pindah ke atas ----------
function head(g,t,num,title,t0,tT,tM,col,ty=1150){const k=P(t,t0,.7,'back'),m=P(t,tM,.75,'io');const X=mix(540,150,m),Y=mix(780,318,m),R=mix(230,70,m);rosette(g,X,Y,R,num,t,k);
 g.save();g.font=F(900,100);const w100=g.measureText(title).width;g.restore();const s0=Math.min(150,880/w100*100),s1=Math.min(88,690/w100*100);const sz=mix(s0,s1,m),wd=w100*sz/100;const x=mix(540-wd/2,256,m),y=mix(ty,318+s1*.34,m);
 if(m>0&&m<1||m>=1)T(g,title,x,y,sz,{w:900,col});else rise(g,title,x,y,sz,t,tT,{w:900,col,d:.6})}

// =================== ADEGAN ===================
function S0(g,t){g.drawImage(BG.ind,0,0);girih(g,t,-1.3,C.gold,.3,1100);
 const v=g.createRadialGradient(540,1080,80,540,1080,900);v.addColorStop(0,'rgba(18,30,78,.9)');v.addColorStop(.6,'rgba(18,30,78,.55)');v.addColorStop(1,'rgba(18,30,78,0)');g.fillStyle=v;g.fillRect(0,0,W,H);
 const o=2.92,b=P(t,-.5,1.3,'out');const gl=P(t,5.45,.7,'out');
 rise(g,'Dari mana',84,390,118,t,-.4,{w:500,t1:o});rise(g,'Al-Qur’an',80,575,166,t,-.3,{w:900,col:C.goldHi,t1:o+.05});rise(g,'berasal?',84,715,118,t,.05,{w:500,t1:o+.1});
 const pulse=t>1.5&&t<2.3?Math.sin((t-1.5)/.8*Math.PI)*.03:0;
 const up=P(t,3.0,.8,'io');mushaf(g,540,mix(1160,1190,up)+Math.sin(t*1.5)*10+(1-b)*300,430,600,0,-.07+Math.sin(t*.9)*.02+up*.07,1+pulse-up*.04,.35+.65*gl);
 if(gl>0)dust(g,t,40,180,900,1500,700,C.goldHi,.9*gl);
 if(t>3){rise(g,'3',84,560,330,t,3.16,{w:900,col:C.goldHi,d:.5});rise(g,'alasan',300,430,120,t,3.5,{w:900});riseWords(g,[['umat',4.0],['Islam',4.36],['yakin:',4.62]],304,560,82,t,{w:500});rise(g,'dari Allah',84,742,150,t,5.22,{w:900,col:C.goldHi})}}

const hills=[[1010,.0,'#2B4592',90,3],[1180,.6,'#1E3476',110,5],[1370,1.3,'#142657',90,8],[1560,2.2,'#0C173C',70,12]];
function hill(g,i,base,ph,col,amp,par,t){g.beginPath();g.moveTo(-60,H);for(let x=-60;x<=W+60;x+=14){let y=base+Math.sin(x*.0052+ph*3)*amp*.6+Math.sin(x*.013+ph*7)*amp*.28+Math.sin(x*.041+ph)*7;if(i===0){const d=Math.abs(x-850)/470;y=Math.min(y+70,mix(870,1230,Math.pow(cl(d),.86))+Math.sin(x*.06)*7+Math.sin(x*.023)*11)}g.lineTo(x+Math.sin(t*.12)*par,y)}g.lineTo(W+60,H);g.closePath();g.fillStyle=col;g.fill()}
function S1(g,t){g.drawImage(BG.night,0,0);
 for(let i=0;i<70;i++){g.globalAlpha=.25+.6*Math.abs(Math.sin(t*1.1+i*2.4));g.fillStyle=i%6?C.white:C.goldHi;star(g,rnd(i)*W,170+rnd(i*3+1)*800,1.5+3.4*rnd(i*7),0,4,.4);g.fill()}g.globalAlpha=1;
 const bm=P(t,9.9,1.0,'io'),dim=P(t,13.8,.6,'io');
 // cahaya wahyu turun ke gua
 if(bm>0){g.save();g.globalAlpha=bm*(1-.55*dim);const yb=mix(-100,1010,bm);const gr=g.createLinearGradient(0,0,0,yb);gr.addColorStop(0,'rgba(246,214,128,.05)');gr.addColorStop(1,'rgba(246,214,128,.62)');g.fillStyle=gr;g.beginPath();g.moveTo(790,-20);g.lineTo(970,-20);g.lineTo(886,yb);g.lineTo(854,yb);g.fill();g.restore();dust(g,-t*1.6+100,46,800,940,1010,40,C.goldHi,.95*bm*(1-dim*.6),9)}
 const up=1-P(t,6.4,1.5,'out');hills.forEach((h,i)=>{g.save();g.translate(0,up*(160+i*130));if(i===0){g.save();hill(g,i,...h,t);g.restore();
   const gl=.35+.65*bm+Math.sin(t*3)*.05*bm;const cg=g.createRadialGradient(870,1022,4,870,1022,170);cg.addColorStop(0,`rgba(246,214,128,${.8*gl})`);cg.addColorStop(1,'rgba(246,214,128,0)');g.fillStyle=cg;g.fillRect(690,850,360,350);
   g.beginPath();g.moveTo(838,1052);g.quadraticCurveTo(836,1000,870,990);g.quadraticCurveTo(906,1002,902,1052);g.closePath();g.fillStyle=bm>0?C.goldHi:'#B98A3A';g.fill()}else hill(g,i,...h,t);g.restore()});
 if(dim>0){g.fillStyle=`rgba(9,15,42,${.62*dim})`;g.fillRect(0,0,W,H)}
 head(g,t,'1','Pembawanya',6.55,7.2,7.95,C.white);
 const yr=Math.round(mix(500,610,P(t,8.5,1.5,'out')));const o=13.62;
 rise(g,'Makkah, abad ke-7',84,520,60,t,8.3,{w:500,col:C.goldHi,t1:o});
 if(t>8.7)rise(g,yr+' M',78,700,190,t,8.75,{w:900,t1:o+.05});
 if(t>10.8){const k=P(t,10.85,.5),q=P(t,o+.1,.32,'inn');if(q<1){g.save();g.beginPath();g.rect(0,745,W,130);g.clip();const y=830+(1-k)*130-q*130;const m=T(g,'Nabi Muhammad',84,y,70,{w:700});g.font=AR(78);g.fillStyle=C.goldHi;g.textAlign='left';g.fillText('ﷺ',84+m+22,y+4);g.restore()}}
 if(t>13.9){rise(g,'Ummi',76,640,230,t,14.3,{w:900,col:C.goldHi,d:.5});
  const a=P(t,14.75,.7);g.save();g.translate(0,(1-a)*70);rule(g,540,770,860,a);ayah(g,D.V.ummi,540,890,62,850,128,a,C.white);
  para(g,'“Dan engkau (Muhammad) tidak pernah membaca sesuatu kitab sebelum (Alquran) dan engkau tidak (pernah) menulis suatu kitab dengan tangan kananmu…”',540,1130,40,860,58,{a:P(t,15.1,.6)});T(g,'QS Al-‘Ankabut: 48',540,1362,36,{w:700,col:C.goldHi,al:'center',a:P(t,15.3,.6)});rule(g,540,1412,860,a);g.restore()}}

const SX=540,SY=890;
function S2(g,t){g.drawImage(BG.pap,0,0);girih(g,t,17.6,C.lift,.13,1500);
 const cn=P(t,24.0-.35,.55,'io'); // 114 sinar menjadi 14
 const foc=P(t,21.72,.45,'io');
 if(t>19.7){const gs=P(t,20.28,.5);g.save();g.translate(SX,SY);const rot=-.02*(t-20)+cn*.9*0;
  const n=114;for(let i=0;i<n;i++){const k=P(t,20.34+i*.008,.45,'back');if(k<=0)continue;const a=-Math.PI/2+(i+.5)/n*Math.PI*2+rot,on=i===107;let len=(10+Math.sqrt(D.ayat[i])*11.5)*k*(1-cn);if(on)len=mix(len,96*k,foc)*(1-cn);if(len<.5)continue;
   g.save();g.rotate(a+Math.PI/2);g.globalAlpha=on?1:mix(1,.28,foc);g.fillStyle=on&&foc>0?C.red:(i%2?C.indigo:C.lift);const w=on?mix(6,13,foc):7;g.fillRect(-w/2,-(200+len),w,len);g.beginPath();g.arc(0,-(200+len+9),on?mix(4,10,foc):3.6,0,7);g.fillStyle=on?C.red:C.gold;g.fill();g.restore()}
  // 14 abad
  if(cn>0){for(let i=0;i<14;i++){const tt=24.0+i*.115,k=P(t,tt,.4,'back');const a=(i+.5)/14*Math.PI*2;g.save();g.rotate(a);g.fillStyle=C.paper2;g.globalAlpha=cn;const L=170;g.beginPath();g.moveTo(-34,-215);g.lineTo(34,-215);g.lineTo(52,-215-L);g.lineTo(-52,-215-L);g.closePath();g.fill();if(k>0){g.globalAlpha=1;g.fillStyle=C.indigo;const q=L*k,ww=34+18*k;g.beginPath();g.moveTo(-34,-215);g.lineTo(34,-215);g.lineTo(ww,-215-q);g.lineTo(-ww,-215-q);g.closePath();g.fill();g.fillStyle=C.gold;star(g,0,-215-q-26,13*Math.min(k,1));g.fill()}g.restore()}}
  g.scale(gs,gs);g.save();g.shadowColor='rgba(20,30,80,.35)';g.shadowBlur=40;g.shadowOffsetY=16;g.fillStyle=C.indigo;g.beginPath();g.arc(0,0,182,0,7);g.fill();g.restore();g.strokeStyle=C.gold;g.lineWidth=5;g.beginPath();g.arc(0,0,166,0,7);g.stroke();
  const c1=Math.round(114*P(t,20.3,1.05)),c14=cl(Math.floor((t-24.0)/.115)+1,0,14);
  const swap=(a,b)=>P(t,a,.25)*(1-P(t,b,.2));
  let a=swap(20.3,21.6);if(a>0){T(g,''+c1,0,30,140,{w:900,al:'center',a});T(g,'surah',0,92,50,{w:500,col:C.goldHi,al:'center',a})}
  a=swap(21.76,23.6);if(a>0){const z=1+.25*(1-P(t,21.76,.4,'back'));g.save();g.scale(z,z);T(g,'1',0,46,190,{w:900,al:'center',a});T(g,'surah saja',0,104,44,{w:500,col:C.goldHi,al:'center',a});g.restore()}
  a=P(t,23.8,.25);if(a>0){T(g,''+Math.max(c14,1),0,34,170,{w:900,al:'center',a});T(g,'abad',0,98,54,{w:500,col:C.goldHi,al:'center',a})}
  g.restore();
  const lb=P(t,22.05,.5)*(1-P(t,23.55,.25,'inn'));if(lb>0){g.save();g.globalAlpha=lb;const x=SX-172;T(g,'Al-Kautsar',84,488+(1-lb)*20,58,{w:900,col:C.red});T(g,'3 ayat, surah terpendek',84,540+(1-lb)*20,36,{w:500,col:C.indigo});g.restore()}
 }
 head(g,t,'2','Tantangannya',18.2,19.0,19.85,C.indigo);
 const va=P(t,21.2,.6)*(1-P(t,23.5,.3,'inn'));ayah(g,D.V.surah,540,1392,68,900,100,va,C.indigo);T(g,'QS Al-Baqarah: 23',540,1482,34,{w:700,col:'#A66F12',al:'center',a:va});
}

// garis waktu: x sesuai tahun, y hanya ilustrasi
const X=y=>84+(y-608)*(912/20.5);const GY=[608.5,611,614,615,618,622,625,627],GV=[640,700,1015,1040,1000,820,690,560];
const GM=(()=>{const n=GY.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((GV[i+1]-GV[i])/(GY[i+1]-GY[i]));m[0]=d[0]*.3;m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);return m})();
function curve(u){const n=GY.length-1,s=cl(u,0,n-1e-6),i=Math.floor(s),f=s-i,h=GY[i+1]-GY[i],q=f*f,r=q*f;return[X(GY[i]+f*h),(2*r-3*q+1)*GV[i]+(r-2*q+f)*h*GM[i]+(3*q-2*r)*GV[i+1]+(r-q)*h*GM[i+1]]}
function pathTo(g,a,b){g.beginPath();const N=80;for(let i=0;i<=N;i++){const[x,y]=curve(mix(a,b,i/N));g[i?'lineTo':'moveTo'](x,y)}}
function S3(g,t){g.drawImage(BG.ind,0,0);girih(g,t,27.4,C.gold,.09,1800);
 head(g,t,'3','Kabar masa depan',28.0,28.7,30.05,C.white);
 const ax=P(t,30.2,.7,'io');if(ax>0){g.save();g.strokeStyle='rgba(247,245,238,.35)';g.lineWidth=2;g.beginPath();g.moveTo(84,1110);g.lineTo(84+912*ax,1110);g.stroke();for(const y of[610,615,620,625]){const k=P(t,30.3+(y-610)*.03,.4);g.globalAlpha=k*.8;g.beginPath();g.moveTo(X(y),1100);g.lineTo(X(y),1120);g.strokeStyle=C.white;g.stroke();T(g,''+y,X(y),1160,32,{w:500,al:'center'})}g.restore()}
 const band=P(t,34.95,.8,'io');if(band>0){g.save();g.fillStyle='rgba(217,165,68,.2)';g.fillRect(X(618),560,(X(624)-X(618))*band,550);g.fillStyle=C.goldHi;g.globalAlpha=band;T(g,'3–9 tahun',(X(618)+X(624))/2,612,40,{w:900,col:C.goldHi,al:'center'});g.restore()}
 const d=P(t,30.6,1.5,'io')*3,u=3+P(t,37.5,1.6,'io')*4;
 g.save();g.lineCap='round';g.lineJoin='round';g.lineWidth=13;if(d>0){pathTo(g,0,d);g.strokeStyle=C.gold;g.stroke();const rk=P(t,31.0,.6);if(rk>0){g.globalAlpha=rk;pathTo(g,Math.min(1,d),d);g.strokeStyle=C.red;g.stroke();g.globalAlpha=1}}
 const f=P(t,33.4,1.4,'io');if(f>0&&u<7){g.setLineDash([4,26]);g.lineWidth=9;g.strokeStyle='rgba(246,214,128,.75)';pathTo(g,3,3+4*f);g.stroke();g.setLineDash([])}
 if(u>3){g.lineWidth=13;pathTo(g,3,u);g.strokeStyle=C.goldHi;g.shadowColor=C.gold;g.shadowBlur=26;g.stroke();g.shadowBlur=0}g.restore();
 if(d>0){const[x,y]=curve(u>3?u:d),k=P(t,30.5,.4,'back');g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=20;star(g,x,y,30*k,t*.8);g.fillStyle=u<3.01&&t>31.2?C.red:C.goldHi;g.fill();g.restore();T(g,'Romawi',84,590,44,{w:900,a:k})}
 const l1=P(t,31.7,.5);if(l1>0){g.save();g.globalAlpha=l1;T(g,'614',X(614)-46,1000+(1-l1)*20,58,{w:900,col:'#FF9279',al:'right'});T(g,'Yerusalem jatuh',X(614)-46,1046+(1-l1)*20,28,{w:500,al:'right'});T(g,'ke Persia',X(614)-46,1080+(1-l1)*20,28,{w:500,al:'right'});g.restore()}
 T(g,'±615, ayat turun',X(615)+36,1090,28,{w:700,col:C.goldHi,a:P(t,32.6,.5)});const l2=P(t,38.0,.4);if(l2>0){g.save();g.globalAlpha=l2;const[x,y]=curve(5);star(g,x,y,17,0);g.fillStyle=C.white;g.fill();T(g,'622',x+36,y+36,50,{w:900,col:C.goldHi});T(g,'Serangan balik',x+36,y+78,31,{w:500});T(g,'Heraklius',x+36,y+114,31,{w:500});g.restore()}
 const l3=P(t,39.0,.4);if(l3>0){const[x,y]=curve(7);const z=P(t,38.95,.6,'back');g.save();g.globalAlpha=(1-P(t,39.0,.7))*.8;g.strokeStyle=C.goldHi;g.lineWidth=5;star(g,x,y,30+130*P(t,39,.7),0);g.stroke();g.restore();star(g,x,y,44*z,t*.8);g.fillStyle=C.goldHi;g.fill();T(g,'627',x-62,y-14,58,{w:900,col:C.goldHi,al:'right',a:l3});T(g,'Menang di Niniwe',x+44,y-76,36,{w:700,al:'right',a:l3})}
 const va=P(t,32.34,.7);if(va>0){g.save();g.translate(0,(1-va)*50);rule(g,540,1202,860,va);ayah(g,D.V.rum1+' ۝٣ '+D.V.rum2,540,1332,54,960,100,va,C.white);para(g,'“…dan mereka setelah kekalahannya itu akan menang dalam beberapa tahun (lagi)…”',540,1404,34,900,46,{a:P(t,32.7,.5)});T(g,'QS Ar-Rum: 3–4',540,1500,32,{w:700,col:C.goldHi,al:'center',a:P(t,32.9,.5)});g.restore()}}

function wave(g,y,amp,t,ph,col,x0=-20,x1=W+20){g.beginPath();g.moveTo(x0,H);for(let x=x0;x<=x1;x+=12)g.lineTo(x,y+Math.sin(x*.008+t*2.2+ph)*amp+Math.sin(x*.019-t*1.6+ph*2)*amp*.4);g.lineTo(x1,H);g.closePath();if(col){g.fillStyle=col;g.fill()}}
function embryo(g,i,x,y,r,t,k){if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);const gr=g.createRadialGradient(-r*.3,-r*.35,r*.1,0,0,r);gr.addColorStop(0,'#3B5BB0');gr.addColorStop(1,'#1A2D6B');g.fillStyle=gr;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.strokeStyle=C.gold;g.lineWidth=5;g.stroke();
 const b=1+Math.sin(t*3+i)*.035;g.scale(b,b);const q=g.createLinearGradient(-60,-60,60,60);q.addColorStop(0,'#FFC2A6');q.addColorStop(1,'#D9614A');g.fillStyle=q;
 if(i===0){g.beginPath();g.moveTo(0,-62);g.bezierCurveTo(16,-22,42,-2,42,26);g.arc(0,26,42,0,Math.PI);g.bezierCurveTo(-42,-2,-16,-22,0,-62);g.fill()}
 if(i===1){g.strokeStyle='#8FA7E0';g.lineWidth=12;g.beginPath();g.arc(0,0,r-14,Math.PI*1.1,Math.PI*1.9);g.stroke();g.beginPath();g.moveTo(-8,-84);g.bezierCurveTo(34,-70,56,-20,30,30);g.bezierCurveTo(14,62,-26,60,-30,28);g.bezierCurveTo(-34,-2,-8,-10,-14,-40);g.bezierCurveTo(-16,-60,-20,-74,-8,-84);g.fill()}
 if(i===2){g.beginPath();g.moveTo(-6,-66);g.bezierCurveTo(50,-72,66,-14,46,30);g.bezierCurveTo(30,70,-22,74,-38,44);g.bezierCurveTo(-20,40,-6,28,-10,6);g.bezierCurveTo(-40,8,-60,-54,-6,-66);g.fill();g.fillStyle='rgba(120,30,25,.55)';for(let j=0;j<7;j++){const a=-.95+j*.36;g.save();g.translate(6+Math.cos(a)*42,2+Math.sin(a)*54);g.rotate(a);g.beginPath();g.ellipse(0,0,10,5.5,0,0,7);g.fill();g.restore()}}
 g.restore()}
function S4(g,t){g.drawImage(BG.sea,0,0);dust(g,t,26,0,W,1800,300,'#A9C4F5',.35,40);
 const m=P(t,41.55,.7,'io'),dm=P(t,46.35,.5,'io');
 g.save();g.globalAlpha=1;rise(g,'Bagaimana dengan',84,700,86,t,40.0,{w:500,t1:41.5});
 const s=mix(270,88,m);if(m>0)T(g,'Sains?',mix(74,256,m),mix(930,348,m),s,{w:900,col:C.goldHi});else rise(g,'Sains?',74,930,270,t,40.95,{w:900,col:C.goldHi,d:.5});rosette(g,150,318,70,'?',t,P(t,41.9,.5,'back'));g.restore();
 g.save();g.globalAlpha=1-dm;
 const y=590,xs=[212,540,868];[['Nutfah','setetes'],['‘Alaqah','melekat'],['Mudghah','segumpal daging']].forEach((l,i)=>{const t0=42.7+i*.26,k=P(t,t0,.55,'back');if(i&&k>0){const q=P(t,t0-.05,.4);g.strokeStyle=C.gold;g.lineWidth=4;g.beginPath();g.moveTo(xs[i-1]+122,y);g.lineTo(xs[i-1]+122+84*q,y);g.stroke()}embryo(g,i,xs[i],y,118,t,k);const a=P(t,t0+.1,.4);T(g,l[0],xs[i],y+182,42,{w:900,al:'center',a});T(g,l[1],xs[i],y+226,31,{w:500,al:'center',a:a*.9})});
 T(g,'QS Al-Mu’minun: 13–14',540,876,32,{w:700,col:C.goldHi,al:'center',a:P(t,43.4,.5)});
 // dua air
 const k=P(t,43.75,.9,'out');if(k>0){const y0=1010,y1=1360;g.save();g.beginPath();g.rect(0,y0-40,W,y1-y0+40);g.clip();const off=(1-k)*700;
  const mid=y=>540+Math.sin(y*.012+t*1.3)*26+Math.sin(y*.027-t*.9)*12;
  // kiri: tawar
  g.save();g.beginPath();g.moveTo(-20,y1);for(let x=-20;x<=560;x+=12)g.lineTo(x-off,y0+Math.sin(x*.012+t*2)*10);g.lineTo(560-off,y1);g.closePath();const a1=g.createLinearGradient(0,y0,0,y1);a1.addColorStop(0,'#A8DDE0');a1.addColorStop(1,'#5FA9BC');g.fillStyle=a1;g.fill();g.restore();
  g.save();g.beginPath();g.moveTo(520+off,y1);for(let x=520;x<=W+20;x+=12)g.lineTo(x+off,y0+Math.sin(x*.012+t*2)*10);g.lineTo(W+20,y1);g.closePath();const a2=g.createLinearGradient(0,y0,0,y1);a2.addColorStop(0,'#2F62B8');a2.addColorStop(1,'#17357A');g.fillStyle=a2;g.fill();g.restore();
  // zona peralihan: butir kecil saling masuk, makin tipis menjauh
  const z=P(t,44.6,.9);if(z>0){const gg=g.createLinearGradient(430,0,650,0);gg.addColorStop(0,'rgba(95,169,188,0)');gg.addColorStop(.5,`rgba(86,142,190,${.95*z})`);gg.addColorStop(1,'rgba(35,75,150,0)');g.fillStyle=gg;g.fillRect(430,y0+12,220,y1-y0);for(let i=0;i<90;i++){const v=rnd(i+3)-.5,xx=mid(y0+rnd(i*5)*370)+Math.sign(v)*Math.pow(Math.abs(v)*2,1.6)*120+Math.sin(t*1.4+i)*9,yy=y0+30+((rnd(i*5)*340+t*(12+16*rnd(i)))%340);g.globalAlpha=.75*z*(1-dm);g.fillStyle=v>0?'#A8DDE0':'#1B3F8A';g.beginPath();g.arc(xx,yy,4+7*rnd(i*13),0,7);g.fill()}g.globalAlpha=1-dm}
  g.restore();
  T(g,'Air tawar',84,1205,54,{w:900,col:C.ink,a:P(t,44.6,.4)});T(g,'Air asin',996,1205,54,{w:900,al:'right',a:P(t,45.5,.4)});const zl=P(t,45.0,.5);if(zl>0){g.save();g.globalAlpha*=zl;T(g,'zona peralihan',540,962,34,{w:700,al:'center'});g.fillStyle=C.white;g.beginPath();g.moveTo(528,976);g.lineTo(552,976);g.lineTo(540,992);g.fill();g.restore()}
  T(g,'QS Al-Furqan: 53',540,1420,32,{w:700,col:C.goldHi,al:'center',a:P(t,44.4,.5)})}
 g.restore();
 if(t>46.4){girih(g,t,46.4,C.gold,.22,1500);rise(g,'Tanda',74,790,250,t,46.62,{w:900,col:C.goldHi,d:.5});riseWords(g,[['untuk',47.1],['direnungkan,',47.45]],84,925,80,t,{w:700});riseWords(g,[['bukan',48.25],['rumus',48.7]],84,1100,74,t,{w:500});rise(g,'laboratorium.',84,1200,74,t,49.15,{w:500});
 }}

function S5(g,t){g.drawImage(BG.ind,0,0);girih(g,t,50.2,C.gold,mix(.1,.26,P(t,54.5,2,'io')),1300);
 const v=g.createRadialGradient(540,1050,80,540,1050,950);v.addColorStop(0,'rgba(18,30,78,.92)');v.addColorStop(.6,'rgba(18,30,78,.55)');v.addColorStop(1,'rgba(18,30,78,0)');g.fillStyle=v;g.fillRect(0,0,W,H);
 const f=P(t,53.0,1.15,'io'),o=52.82;
 riseWords(g,[['Jangan',50.8],['berhenti',51.2]],84,470,100,t,{w:900,t1:o});riseWords(g,[['di',51.72],['video',51.94],['ini.',52.28]],84,596,100,t,{w:900,t1:o+.05});
 mushaf(g,540,mix(1010,945,f)+Math.sin(t*1.5)*8,mix(430,400,f),mix(600,540,f),f,mix(-.05,0,f),1,.3+.7*f+Math.sin(t*2)*.05);
 if(f>.3)dust(g,t,60,120,960,1150,250,C.goldHi,.9*cl((f-.3)*2),70);
 const x1=OLD(NEW.f1.s-.32);rise(g,'Buka.',84,400,140,t,53.05,{w:900,t1:x1});rise(g,'Baca.',560,400,140,t,54.15,{w:900,t1:x1});rise(g,'Renungkan.',80,570,142,t,54.84,{w:900,col:C.goldHi,d:.6,t1:x1+.04});
 const a=P(t,54.0,.7);if(a>0){g.save();g.translate(0,(1-a)*50);ayah(g,D.V.tadabbur,540,1420,78,960,110,a,C.white);para(g,'“Maka tidakkah mereka menghayati (mendalami) Alquran?”',540,1504,37,760,52,{a:P(t,54.25,.5)});T(g,'QS An-Nisa’: 82',540,1622,33,{w:700,col:C.goldHi,al:'center',a:P(t,54.45,.5)});g.restore()}}

// ---------- teks ucapan (bagian yang judulnya belum menampilkan ucapan itu) ----------
const CAP=[],CUT={a2:[4,3,2,3],a3:[2,3,3],b2:[3,4,2],b3:[4,3,4],c2:[4,2,4,3],c3:[2,3],d2:[2,2,2,5]};
for(const id in CUT){const w=NEW[id].w.map(q=>[q[0].replace("Al-Qur'an",'Al-Qur’an').replace("'alaihi",'‘alaihi'),q[1]]);if(CUT[id].reduce((a,b)=>a+b)!==w.length)throw Error('potongan '+id);let i=0;CUT[id].forEach((n,j)=>{const c=w.slice(i,i+n);i+=n;CAP.push({w:c,s:c[0][1]-.06,e:i<w.length?w[i][1]-.06:NEW[id].e+.12})})}
function caption(g,t){const c=CAP.find(c=>t>=c.s&&t<c.e);if(!c)return;const lt=OLD(t)>18.3&&OLD(t)<27.9;g.save();const sz=54;g.font=F(700,sz);const sp=g.measureText(' ').width,tw=c.w.reduce((s,w)=>s+g.measureText(w[0]).width,0)+sp*(c.w.length-1);let x=540-tw/2;const k=P(t,c.s,.18),y=1590;c.w.forEach((w,i)=>{const on=t>=w[1]-.04&&(i+1===c.w.length||t<c.w[i+1][1]-.04),past=t>=w[1]-.04;const m=g.measureText(w[0]).width;g.save();g.translate(x+m/2,y+(1-k)*16);if(on){const z=1+.07*(1-P(t,w[1],.25));g.scale(z,z)}g.globalAlpha=k*(past?1:.5);if(!lt){g.shadowColor='rgba(4,8,28,.85)';g.shadowBlur=18}T(g,w[0],0,0,sz,{w:700,al:'center',col:on?(lt?C.red:C.goldHi):(lt?C.indigo:C.white)});g.restore();x+=m+sp});g.restore()}

const OLD=(()=>{const A=D.anchor,x=A.map(a=>a[0]),y=A.map(a=>a[1]),n=x.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((y[i+1]-y[i])/(x[i+1]-x[i]));m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=2*d[i-1]*d[i]/(d[i-1]+d[i]);return t=>{if(t<=x[0])return y[0]+(t-x[0])*m[0];if(t>=x[n-1])return y[n-1]+(t-x[n-1]);let i=0;while(t>x[i+1])i++;const h=x[i+1]-x[i],f=(t-x[i])/h,q=f*f,c=q*f;return(2*c-3*q+1)*y[i]+(c-2*q+f)*h*m[i]+(3*q-2*c)*y[i+1]+(c-q)*h*m[i+1]}})();
// watermark tetap: tepi bawah, tengah, dari bingkai pertama sampai terakhir
function watermark(g){g.save();g.font=F(700,34);const s='@kanghamdan.s',w=g.measureText(s).width,cy=1865,h=58,x=540-w/2-26;g.fillStyle='rgba(8,12,32,.4)';g.beginPath();g.roundRect(x,cy-h/2,w+52,h,h/2);g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='alphabetic';g.fillText(s,540,cy+11);g.restore()}
// ajakan follow (memakai waktu asli)
function follow(g,t){const t0=NEW.f1.s;if(t<t0-.1)return;g.save();g.font=F(900,100);const sz=Math.min(128,912/g.measureText('@kanghamdan.s').width*100);g.restore();rise(g,'Follow',84,372,104,t,t0-.02,{w:700});rise(g,'@kanghamdan.s',80,516,sz,t,t0+.28,{w:900,col:C.goldHi,d:.6});riseWords(g,NEW.f1.w.slice(4).map(q=>[q[0],q[1]]),84,598,42,t,{w:500})}
// ---------- transisi ----------
const tmp=mk(),tg=tmp.getContext('2d');
function draw(g,T0){const t=OLD(T0);g.save();g.clearRect(0,0,W,H);
 const X1=6.3,X2=17.9,X3=27.72,X4=39.62,X5=50.4,d=.62;
 if(t<X1)S0(g,t);
 else if(t<X1+d){S0(g,t);const k=P(t,X1,d,'io');g.save();star(g,540,1190,mix(0,1900,k),k*1.2);g.fillStyle=C.goldHi;g.fill();star(g,540,1190,mix(0,1900,k)*.93,k*1.2);g.clip();S1(g,t);g.restore()}
 else if(t<X2)S1(g,t);
 else if(t<X2+d){S1(g,t);const k=P(t,X2,d,'io'),x=mix(-140,W+260,k);g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=80;g.beginPath();g.moveTo(-200,-10);g.lineTo(x,-10);g.quadraticCurveTo(x-150*Math.sin(Math.PI*k),H/2,x-120,H+10);g.lineTo(-200,H+10);g.closePath();g.fillStyle=C.paper;g.fill();g.shadowColor='transparent';g.clip();S2(g,t);const gr=g.createLinearGradient(x-260,0,x,0);gr.addColorStop(0,'rgba(40,55,110,0)');gr.addColorStop(1,'rgba(40,55,110,.4)');g.fillStyle=gr;g.fillRect(x-300,0,320,H);g.restore()}
 else if(t<X3)S2(g,t);
 else if(t<X3+d){S2(g,t);const k=P(t,X3,d,'io');g.save();g.beginPath();g.arc(SX,SY,mix(166,1500,k),0,7);g.lineWidth=16;g.strokeStyle=C.gold;g.stroke();g.clip();g.globalAlpha=cl(k*5);S3(g,t);g.restore()}
 else if(t<X4)S3(g,t);
 else if(t<X4+d+.1){S3(g,t);const k=P(t,X4,d+.1,'io'),y=mix(H+120,-140,k);wave(g,y-46,42,t,2,'rgba(168,221,224,.55)');wave(g,y-18,46,t,.8,'#4C86C6');g.save();wave(g,y+16,50,t,0);g.clip();S4(g,t);g.restore()}
 else if(t<X5)S4(g,t);
 else if(t<X5+d){S5(g,t);tg.clearRect(0,0,W,H);S4(tg,t);const k=P(t,X5,d,'io'),sx=1-k;for(const s of[-1,1]){g.save();if(s<0){g.transform(Math.max(sx,.001),0,0,1,0,0);g.beginPath();g.rect(0,0,540,H);g.clip();g.drawImage(tmp,0,0)}else{g.translate(W,0);g.transform(Math.max(sx,.001),0,0,1,0,0);g.beginPath();g.rect(-540,0,540,H);g.clip();g.drawImage(tmp,-W,0)}g.fillStyle=`rgba(5,10,32,${.6*k})`;g.fillRect(-W,0,2*W,H);g.restore()}}
 else S5(g,t);
 follow(g,T0);caption(g,T0);watermark(g);g.restore()}
window.CAPS=CAP;
