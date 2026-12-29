const {chromium}=require('playwright'),fs=require('fs');
const N='node_modules/@fontsource/',b=p=>fs.readFileSync(p).toString('base64');
const ff=(n,w,p)=>`@font-face{font-family:${n};font-weight:${w};src:url(data:font/woff2;base64,${b(N+p)})}`;
const css=[500,700,900].map(w=>ff('Kufam',w,`kufam/files/kufam-latin-${w}-normal.woff2`)).join('')+ff('AmiriQ',400,'amiri-quran/files/amiri-quran-arabic-400-normal.woff2');
const J=p=>JSON.parse(fs.readFileSync(p));
// sorotan: kata dari anotasi halaman, diskalakan ke lebar unduhan 1500
function words(k,i,re){const c=J(`moon/can_${k}_${i}.json`),a=J(`moon/ann_${k}_${i}.json`),s=1500/c.width;return a.items.filter(x=>re.test(x.body.value)).map(x=>x.target.split('xywh=')[1].split(',').map(v=>v*s))}
const img=f=>'data:image/jpeg;base64,'+b('moon/'+f);
const q=J('q2/ara-quranuthmanihaf.json').quran.filter(v=>v.chapter==54&&(v.verse==1||v.verse==2)).map(v=>v.text);
const CARDS=[
 {f:'01-quran-al-qamar-1-2',t:'Al-Qur’an, QS Al-Qamar: 1–2',s:'Ayat tentang bulan terbelah',ar:q,tr:'“Saat (hari Kiamat) semakin dekat, bulan pun terbelah. Dan jika mereka melihat suatu tanda (mukjizat), mereka berpaling dan berkata, ‘(Ini adalah) sihir yang terus menerus.’”',src:'Terjemah Kementerian Agama RI'},
 {f:'02-bukhari-3868-3869',t:'Shahih Bukhari no. 3868–3869',s:'Dari Anas bin Malik dan Abdullah bin Mas’ud',im:'bk5_122.jpg',hl:words('bk5',122,/^(3868|3869|moon|split)/i),tr:'“Penduduk Makkah meminta bukti, lalu beliau memperlihatkan bulan terbelah dua, sampai mereka melihat Gua Hira di antaranya.”',src:'Sahih al-Bukhari Arab–Inggris, terj. M. Muhsin Khan (Darussalam), jilid 5'},
 {f:'03-bukhari-3870-3871',t:'Shahih Bukhari no. 3870–3871',s:'Dari Abdullah bin Abbas dan Abdullah bin Mas’ud',im:'bk5_123.jpg',hl:words('bk5',123,/^(3870|3871|moon|split)/i),tr:'“Pada zaman Rasulullah ﷺ, bulan terbelah.”',src:'Sahih al-Bukhari Arab–Inggris, terj. M. Muhsin Khan (Darussalam), jilid 5'},
 {f:'04-india-office-1044',t:'Katalog Naskah India Office, no. 1044',s:'Naskah Arab tentang raja Malabar (Cranganore)',im:'cat_310.jpg',hl:words('cat',310,/fabulous|account|division|moon/i),tr:'Katalog menyebutnya “kisah legendaris” tentang raja Shakruti yang masuk Islam karena mukjizat bulan terbelah.',src:'O. Loth, A Catalogue of the Arabic Manuscripts in the Library of the India Office (1877), hlm. 299'},
 {f:'05-tuhfat-hlm49',t:'Tuhfat al-Mujahidin, hlm. 49',s:'Karya ulama Malabar, Syaikh Zainuddin (abad 16)',im:'tuh_68.jpg',man:[[0.04,0.0]],lines:[[115,418,370,22],[115,442,180,22]],tr:'Seorang syaikh menceritakan kepada raja “mukjizat terbelahnya bulan”. (Catatan kaki di bawah adalah pendapat penerjemah Inggrisnya.)',src:'Tohfut-ul-Mujahideen, terj. M. J. Rowlandson (1833)'},
 {f:'06-tuhfat-hlm55',t:'Tuhfat al-Mujahidin, hlm. 55',s:'Kapan raja itu masuk Islam?',im:'tuh_74.jpg',lines:[[110,536,370,22],[110,559,370,22]],tr:'Penulisnya menduga peristiwa itu terjadi sekitar 200 tahun setelah hijrah, walau umat Islam Malabar meyakini terjadi di zaman Nabi ﷺ.',src:'Tohfut-ul-Mujahideen, terj. M. J. Rowlandson (1833)'},
 {f:'07-tuhfat-hlm56',t:'Tuhfat al-Mujahidin, hlm. 56',s:'Penilaian penulisnya sendiri',im:'tuh_75.jpg',lines:[[352,311,192,21],[178,333,198,21]],tr:'“Namun, kisah ini sedikit sekali benarnya.” Ia menyebut makam raja itu ada di Zofar (Dhofar).',src:'Tohfut-ul-Mujahideen, terj. M. J. Rowlandson (1833)'},
 {f:'08-logan-hlm192',t:'Malabar Manual, hlm. 192',s:'Catatan pejabat Inggris tentang tradisi Malayali',im:'log_235.jpg',hl:words('log',235,/apocryphal|split|two,/i),tr:'Menurut tradisi setempat, Cheraman Perumal bermimpi bulan purnama terbelah dua di Makkah.',src:'William Logan, Malabar Manual, jilid 1 (1887), hlm. 192'}];
(async()=>{const br=await chromium.launch(),p=await br.newPage();await p.setContent(`<style>${css}</style><canvas id=c width=1080 height=1350></canvas>`);await p.evaluate(async()=>{await Promise.all(['500 40px Kufam','700 40px Kufam','900 40px Kufam'].map(f=>document.fonts.load(f)).concat(document.fonts.load('400 40px AmiriQ','قمر')))});
const O='rujukan/bulan-terbelah';fs.mkdirSync(O,{recursive:true});
for(const C of CARDS){if(C.im)C.data=img(C.im);
 const u=await p.evaluate(async C=>{const g=c.getContext('2d');c.width=1080;const gr=g.createRadialGradient(540,600,80,540,600,1000);gr.addColorStop(0,'#1D4740');gr.addColorStop(.5,'#0F2A27');gr.addColorStop(1,'#071412');g.fillStyle=gr;g.fillRect(0,0,1080,1350);
 const T=(s,x,y,sz,w,col,al='left',f)=>{g.font=f||`${w} ${sz}px Kufam`;g.fillStyle=col;g.textAlign=al;g.fillText(s,x,y)};const fit=(s,w,sz,mx)=>{g.font=`${w} ${sz}px Kufam`;return Math.min(sz,mx/g.measureText(s).width*sz)};
 const wrap=(s,mw)=>{const L=[];let l='';for(const w of s.split(' ')){const n=l?l+' '+w:w;if(g.measureText(n).width>mw&&l){L.push(l);l=w}else l=n}L.push(l);return L};
 T(C.t,60,108,fit(C.t,900,58,960),900,'#FFD465');T(C.s,62,166,fit(C.s,500,32,960),500,'#A9C7BC');
 let y=200;
 if(C.data){const im=new Image();im.src=C.data;await im.decode();
  const off=document.createElement('canvas');off.width=im.width;off.height=im.height;const o=off.getContext('2d');o.drawImage(im,0,0);o.globalCompositeOperation='multiply';o.fillStyle='#FFD33D';
  const scale=im.width/1500;
  if(C.hl)for(const[x,yy,w,h]of C.hl)o.fillRect(x*scale-3,yy*scale-2,w*scale+6,h*scale+4);
  if(C.lines){const k=im.height/1050;for(const[x,yy,w,h]of C.lines)o.fillRect(x*k,(yy-h/2)*k,w*k,h*k)}
  // potong margin kosong
  const full=C.im.startsWith('log'),sx=full?0:im.width*.04,sw=full?im.width:im.width*.92,sy=im.height*.04,sh=C.im.startsWith('tuh')?im.height*.82:im.height*.92;const s=Math.min(960/sw,800/sh),dw=sw*s,dh=sh*s,dx=540-dw/2;g.fillStyle='#fff';g.fillRect(dx-6,y-6,dw+12,dh+12);g.drawImage(off,sx,sy,sw,sh,dx,y,dw,dh);y+=dh+54}
 if(C.ar){g.direction='rtl';let yy=330;for(const a of C.ar){g.font='400 62px AmiriQ';const L=wrap(a,900);for(const l of L){T(l,540,yy,62,400,'#FFD465','center','400 62px AmiriQ');yy+=132}yy+=20}g.direction='ltr';y=yy+20}
 g.font='700 34px Kufam';for(const l of wrap(C.tr,960)){T(l,60,y,34,700,'#F6F2E6');y+=48}
 g.font='500 26px Kufam';let z=1350-100;const S=wrap(C.src,960);S.forEach((l,i)=>T(l,60,z-(S.length-1-i)*36,26,500,'#A9C7BC'));T('@kanghamdan.s',1020,1320,28,700,'#F6F2E6','right');
 return c.toDataURL('image/jpeg',.92).split(',')[1]},C);fs.writeFileSync(`${O}/${C.f}.jpg`,Buffer.from(u,'base64'))}
await br.close()})()
