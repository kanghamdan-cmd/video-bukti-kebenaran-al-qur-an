s=open('code/scene.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)>=1,('TIDAK ADA',a[:70]); s=s.replace(a,b) if n==0 else s.replace(a,b,n)
# S0
r("rise(g,'Dari mana',84,390,118,t,.05,","rise(g,'Dari mana',84,390,118,t,-.4,")
r("rise(g,'Al-Qur’an',78,592,196,t,.2,","rise(g,'Al-Qur’an',80,575,166,t,-.3,")
r("rise(g,'berasal?',84,742,118,t,.4,","rise(g,'berasal?',84,715,118,t,.05,")
r("S0(g,t){g.drawImage(BG.ind,0,0);girih(g,t,-1.0,","S0(g,t){g.drawImage(BG.ind,0,0);girih(g,t,-1.3,")
# S1: gunung & gua digeser ke kanan
r("Math.abs(x-640)/430","Math.abs(x-850)/470")
r("g.moveTo(560,-20);g.lineTo(760,-20);g.lineTo(676,yb);g.lineTo(644,yb)","g.moveTo(790,-20);g.lineTo(970,-20);g.lineTo(886,yb);g.lineTo(854,yb)")
r("590,730,1010,40","800,940,1010,40")
r("createRadialGradient(660,1022,4,660,1022,170)","createRadialGradient(870,1022,4,870,1022,170)")
r("g.fillRect(480,850,360,350)","g.fillRect(690,850,360,350)")
r("g.moveTo(628,1052);g.quadraticCurveTo(626,1000,660,990);g.quadraticCurveTo(696,1002,692,1052)","g.moveTo(838,1052);g.quadraticCurveTo(836,1000,870,990);g.quadraticCurveTo(906,1002,902,1052)")
# S2 label
r("len=mix(len,120*k,foc)","len=mix(len,96*k,foc)")
r("'Al-Kautsar',84,520+","'Al-Kautsar',84,488+"); r("'3 ayat, surah terpendek',84,572+","'3 ayat, surah terpendek',84,540+")
# S3 kurva monoton terhadap tahun
a=s.index("const X=y=>84"); b=s.index("function pathTo")
s=s[:a]+'''const X=y=>84+(y-608)*(912/20.5);const GY=[608.5,611,614,615,618,622,625,627],GV=[640,700,1015,1040,1000,820,690,560];
const GM=(()=>{const n=GY.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((GV[i+1]-GV[i])/(GY[i+1]-GY[i]));m[0]=d[0]*.3;m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);return m})();
function curve(u){const n=GY.length-1,s=cl(u,0,n-1e-6),i=Math.floor(s),f=s-i,h=GY[i+1]-GY[i],q=f*f,r=q*f;return[X(GY[i]+f*h),(2*r-3*q+1)*GV[i]+(r-2*q+f)*h*GM[i]+(3*q-2*r)*GV[i+1]+(r-q)*h*GM[i+1]]}
'''+s[b:]
r("T(g,'Romawi',G[0][0]-10,G[0][1]-48","T(g,'Romawi',84,590")
r("T(g,'614',X(614)-28,930,60,{w:900,col:'#FF8A70',a:l1*0});","")
r("X(614)-46,1048+(1-l1)*20,31","X(614)-46,1046+(1-l1)*20,28"); r("X(614)-46,1086+(1-l1)*20,31","X(614)-46,1080+(1-l1)*20,28")
r("const l2=P(t,38.0,.4)","T(g,'±615, ayat turun',X(615)+36,1090,28,{w:700,col:C.goldHi,a:P(t,32.6,.5)});const l2=P(t,38.0,.4)")
r("rule(g,540,1222,860,va)","rule(g,540,1202,860,va)"); r("540,1318,54,960,100","540,1332,54,960,100"); r("540,1392,34,900,48","540,1404,34,900,46"); r("'QS Ar-Rum: 3–4',540,1492","'QS Ar-Rum: 3–4',540,1500")
# S4
r("const s=mix(270,100,m);if(m>0)T(g,'sains?',mix(74,84,m),mix(930,350,m),s,{w:900,col:C.goldHi});else rise(g,'sains?',74,930,270,t,40.95,{w:900,col:C.goldHi,d:.5});","const s=mix(270,88,m);if(m>0)T(g,'Sains?',mix(74,256,m),mix(930,348,m),s,{w:900,col:C.goldHi});else rise(g,'Sains?',74,930,270,t,40.95,{w:900,col:C.goldHi,d:.5});rosette(g,150,318,70,'?',t,P(t,41.9,.5,'back'));")
s=s.replace("1-dm*.86","1-dm")
r("const y0=960,y1=1330","const y0=1010,y1=1360"); r("'Air tawar',84,1130","'Air tawar',84,1205"); r("'Air asin',996,1130","'Air asin',996,1205")
r("T(g,'zona peralihan',540,1290,34,{w:700,al:'center'})","T(g,'zona peralihan',540,962,34,{w:700,al:'center'});g.fillStyle=C.white;g.beginPath();g.moveTo(528,976);g.lineTo(552,976);g.lineTo(540,992);g.fill()")
r("'QS Al-Furqan: 53',540,1384","'QS Al-Furqan: 53',540,1420")
r("if(t>46.4){","if(t>46.4){girih(g,t,46.4,C.gold,.22,1500);")
r("rise(g,'Tanda',74,800,250","rise(g,'Tanda',74,790,250")
# S5
r("['berhenti',51.2]],84,470,112","['berhenti',51.2]],84,470,100"); r("['ini.',52.28]],84,610,112","['ini.',52.28]],84,596,100")
r("mushaf(g,540,1010+","mushaf(g,540,mix(1010,945,f)+")
r("'Renungkan.',80,585,164","'Renungkan.',80,570,142")
r("540,1436,78,960,110","540,1420,78,960,110"); r("540,1512,35,900,50","540,1504,37,760,52"); r("540,1572,33","540,1622,33")
# caption: potongan ditentukan menurut frasa
a=s.index("const CAP=[]"); b=s.index("function caption")
s=s[:a]+'''const CAP=[],CUT={a2:[4,3,2,3],a3:[2,3,3],b2:[3,4,2],b3:[4,3,4],c2:[4,2,4,3],c3:[2,3],d2:[2,2,2,5]};
for(const id in CUT){const w=PH[id].w.map(q=>[q[0].replace("Al-Qur'an",'Al-Qur’an').replace("'alaihi",'‘alaihi'),q[1]]);if(CUT[id].reduce((a,b)=>a+b)!==w.length)throw Error('potongan '+id);let i=0;CUT[id].forEach((n,j)=>{const c=w.slice(i,i+n);i+=n;CAP.push({w:c,s:c[0][1]-.06,e:i<w.length?w[i][1]-.06:PH[id].e+.12})})}
'''+s[b:]
open('code/scene.js','w').write(s)
