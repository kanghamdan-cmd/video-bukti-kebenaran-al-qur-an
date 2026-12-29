// PDF bonus untuk dikirim lewat DM. Jalankan dari akar repo; argumen: folder berisi data Al-Qur'an (quran-api).
const {chromium}=require('playwright'),fs=require('fs');
const Q=process.argv[2],N='node_modules/@fontsource/',b=p=>fs.readFileSync(p).toString('base64');
const load=f=>Object.fromEntries(JSON.parse(fs.readFileSync(`${Q}/${f}.json`)).quran.map(v=>[v.chapter+':'+v.verse,v.text]));
const id=load('ind-indonesianislam');
// teks Arab Utsmani; spasi sebelum alif tanwin di data sumber dirapatkan
const ar=Object.fromEntries(Object.entries(load('ara-quranuthmanihaf')).map(([k,t])=>[k,t.replace(/([\u08F0-\u08F2]) \u0627/g,'$1\u0627')]));
const css=[500,700,900].map(w=>`@font-face{font-family:Kufam;font-weight:${w};src:url(data:font/woff2;base64,${b(N+`kufam/files/kufam-latin-${w}-normal.woff2`)})}`).join('')+`@font-face{font-family:AmiriQ;src:url(data:font/woff2;base64,${b(N+'amiri-quran/files/amiri-quran-arabic-400-normal.woff2')})}
*{box-sizing:border-box}body{margin:0;font-family:Kufam;font-weight:500;color:#14201e;font-size:11pt;line-height:1.55}
h1{font-weight:900;font-size:30pt;line-height:1.2;margin:0 0 8pt;color:#0F2A27}h2{font-weight:900;font-size:19pt;line-height:1.25;color:#0F2A27;margin:0 0 4pt;border-bottom:3px solid #E0A800;padding-bottom:6pt}h3{font-weight:700;font-size:12.5pt;margin:14pt 0 4pt;color:#1D4740;break-after:avoid}
section{break-before:page}.ay{break-inside:avoid;margin:8pt 0 12pt;background:#F7F3E6;border-radius:8pt;padding:10pt 14pt}.ar{font-family:AmiriQ;font-weight:400;font-size:18pt;line-height:2.3;direction:rtl;text-align:right}
.ref{font-weight:700;color:#8a6500;font-size:10pt}.note{break-inside:avoid;border-left:4px solid #E0A800;background:#FFF8E1;padding:8pt 12pt;margin:12pt 0}
.two{display:flex;flex-wrap:wrap;gap:10pt;justify-content:center}.two figure{width:48%;margin:0;break-inside:avoid}.two img{width:100%;border-radius:6pt}
figure.pg{break-inside:avoid;text-align:center;margin:10pt 0}figure.pg img{max-width:88%;max-height:120mm;border:1px solid #ccc}figcaption{font-size:9pt;color:#555;margin-top:4pt}a{color:#1D4740}`;
const Y=(k,ref)=>`<div class=ay><div class=ar>${ar[k]}</div><div>“${id[k].replace(/\d{3,}\)?/g,'')}”</div><div class=ref>QS ${ref}</div></div>`;
const img=(p,cap)=>`<figure class=pg><img src="data:image/jpeg;base64,${b(p)}">${cap?`<figcaption>${cap}</figcaption>`:''}</figure>`;
const cards=ps=>`<div class=two>${ps.map(p=>`<figure><img src="data:image/jpeg;base64,${b('rujukan/'+p)}"></figure>`).join('')}</div>`;
const L=(u,t)=>`<a href="${u}">${t||u.replace('https://','')}</a>`,A=i=>L('https://archive.org/details/'+i);
const html=`<meta charset=utf8><style>${css}</style>
<div style="padding-top:55mm;text-align:center"><div class=ref style="font-size:14pt">BONUS</div><h1 style="font-size:36pt">Rujukan Lengkap<br>Seri Bukti Kebenaran<br>Al-Qur’an dan Kenabian</h1><p style="font-size:14pt">Keterangan, sumber, dan halaman buku di balik video</p><p style="margin-top:30mm;font-weight:900;font-size:18pt">@kanghamdan.s</p></div>
<section><h2>Cara membaca dokumen ini</h2>
<p>Dokumen ini memuat keterangan dan sumber dari lima video. Silakan buka sumbernya dan periksa sendiri.</p>
<div class=note>Tiga hal yang perlu dibedakan:<br><b>1. Dalil iman:</b> Al-Qur’an dan hadits shahih.<br><b>2. Catatan sejarah:</b> menunjukkan suatu tokoh atau peristiwa tercatat, bukan membuktikan kenabian.<br><b>3. Tradisi atau kisah:</b> boleh diceritakan, tetapi tingkat kepastiannya berbeda.</div>
<p>Terjemahan ayat memakai terjemah Kementerian Agama RI versi digital. Terjemahan dari buku berbahasa asing adalah terjemahan bebas untuk seri ini; mohon dicocokkan dengan teks aslinya.</p>
<h3>Daftar isi</h3><p>1. Dari mana Al-Qur’an berasal?<br>2. Nabi Muhammad ﷺ bukan tokoh fiktif, bagian 1<br>3. Nama Muhammad di lembar Bible, bagian 2<br>4. Hidup yang bisa diperiksa<br>5. Terbelahnya bulan dan raja India</p></section>

<section><h2>1. Dari mana Al-Qur’an berasal?</h2><p>Tiga alasan umat Islam meyakini Al-Qur’an datang dari Allah.</p>
<h3>Pertama: pembawanya seorang ummi</h3><p>Wahyu mulai turun di Makkah sekitar tahun 610 M, abad ke-7.</p>${Y('29:48','Al-‘Ankabut: 48')}
<h3>Kedua: tantangannya</h3><p>Yang ragu ditantang membuat satu surah yang semisal. Umat Islam meyakini belum ada yang mampu.</p>${Y('2:23','Al-Baqarah: 23')}
<h3>Ketiga: kabar masa depan</h3>${Y('30:2','Ar-Rum: 2')}${Y('30:3','Ar-Rum: 3')}${Y('30:4','Ar-Rum: 4')}<p>Yerusalem jatuh ke Persia pada 614 M. Heraklius menyerang balik mulai 622 M dan menang di Niniwe pada 627 M.</p>
<div class=note>Kata <i>bidh‘</i> berarti 3–9 tahun. Kecocokannya bergantung pada tahun turunnya ayat dan kemenangan mana yang dihitung.</div>
<h3>Tentang sains</h3><p>Isyarat tentang janin dan pertemuan air tawar dan air asin adalah tanda untuk direnungkan, bukan rumus laboratorium. Air tawar dan air asin tetap bercampur secara bertahap di zona peralihan.</p>${Y('23:13','Al-Mu’minun: 13')}${Y('23:14','Al-Mu’minun: 14')}${Y('25:53','Al-Furqan: 53')}${Y('4:82','An-Nisa’: 82')}</section>

<section><h2>2. Nabi Muhammad ﷺ bukan tokoh fiktif (bagian 1)</h2>
<p>Robert Spencer, dalam buku <i>Did Muhammad Exist?</i> (2012), meragukan keberadaan beliau. Catatan orang-orang non-Muslim berikut menyebut beliau atau nabi yang muncul di tengah bangsa Arab.</p>
${cards(['nabi-muhammad/1-doctrina-jacobi-634.jpg','nabi-muhammad/4-sebeos-660an.jpg','nabi-muhammad/2-thomas-640-teks-suriah.jpg','nabi-muhammad/3-thomas-640-terjemah-latin.jpg','nabi-muhammad/5-yohanes-damaskus-abad-8.jpg'])}
<h3>Catatan penting</h3><ul><li>Doctrina Jacobi belum menyebut nama, dan menilai nabi itu palsu. Sebagian ahli menilai naskahnya lebih muda.</li><li>Naskah Thomas yang tersisa adalah salinan sekitar tahun 724.</li><li>Kepenulisan Sebeos belum pasti.</li><li>Yohanes dari Damaskus menulis sekitar seabad kemudian sebagai pengkritik.</li></ul>
<div class=note>Catatan ini tidak membuktikan kenabian. Ia menunjukkan bahwa beliau tokoh nyata. Sejarawan Patricia Crone juga menulis bahwa keberadaan Muhammad tidak diragukan: ${L('https://www.ias.edu/sites/default/files/hs/Crone_Articles/Crone_What_do_we_actually_know_about_Mohammed.pdf','“What do we actually know about Mohammed?”')}</div></section>

<section><h2>3. Nama Muhammad di lembar Bible (bagian 2)</h2>
<h3>Fragmen sekitar tahun 636</h3><p>Ditulis di lembar kosong naskah Injil Matius dan Markus oleh orang sezaman. Sangat rusak, tetapi nama Muhammad terbaca di baris 2 dan 10.</p>${img('proj3/frag.jpg','Chronica Minora, terjemah Latin J.-B. Chabot: Narratio de expugnatione Syriae')}
<h3>Kronik Khuzistan, 660-an</h3><p><i>“Quorum rector fuit Muhammad”</i>: pemimpin mereka adalah Muhammad.</p>${img('proj3/khuz.jpg','Chronica Minora, hlm. 26. Kronik ini keliru menyebut beliau memimpin penaklukan Persia, yang terjadi setelah beliau wafat.')}
<h3>Daftar penguasa Arab, sekitar 724</h3><p><i>“Memoriale vitae Mohammeti legati Dei”</i>: riwayat hidup Muhammad, utusan Allah.</p>${img('proj3/memo.jpg','Chronica Minora, hlm. 119. Diduga disalin dari sumber Muslim, jadi bukan pengakuan iman penyalinnya.')}
<p>Pindaian: ${A('chronicaminora0000unse')}</p></section>

<section><h2>4. Hidup yang bisa diperiksa</h2><p>Hidup Nabi Muhammad ﷺ termasuk yang paling rinci tercatat di antara pembawa agama. Catatan yang rinci bukan bukti kenabian dengan sendirinya, tetapi membuat hidup beliau bisa diperiksa.</p>
<h3>Kesaksian sejarawan Kristen</h3><p>R. Bosworth Smith menulis bahwa di sini, bukan bayang-bayang dan misteri, kita punya sejarah. Ia bukan Muslim, dan kalimat ini berbicara tentang kelengkapan sejarah, bukan pengakuan kenabian.</p>${img('proj6/bs.jpg','Mohammed and Mohammedanism (1874), hlm. 17')}<p>${A('mohammedmohammed00smit')}</p>
<h3>Rincian hidup dan periwayatnya</h3><p>Sifat fisik, pakaian, makanan, dan kebiasaan beliau dihimpun antara lain dalam <i>Asy-Syamail</i> karya Imam Tirmidzi. Para periwayat diteliti melalui ilmu <i>rijal</i> serta <i>jarh wa ta‘dil</i>.</p>
<h3>Heraklius dan Abu Sufyan (diringkas)</h3><p>Heraklius bertanya kepada Abu Sufyan, yang saat itu masih memusuhi beliau: pernahkah kalian menuduhnya berdusta? Jawabnya: tidak. Heraklius menyimpulkan bahwa orang yang tidak mau berdusta atas manusia tidak akan berdusta atas nama Allah.<br><span class=ref>Shahih Bukhari no. 7</span> · ${L('https://sunnah.com/bukhari:7')}</p>
<h3>Ajarannya</h3><p>Menyembah Allah Yang Esa, shalat, jujur, menyambung silaturahmi, dan menjaga kehormatan.</p>${Y('10:16','Yunus: 16')}${Y('33:21','Al-Ahzab: 21')}</section>

<section><h2>5. Terbelahnya bulan</h2>${Y('54:1','Al-Qamar: 1')}${Y('54:2','Al-Qamar: 2')}
<h3>Hadits shahih</h3><p>Anas bin Malik meriwayatkan: penduduk Makkah meminta bukti, lalu Rasulullah ﷺ memperlihatkan bulan terbelah dua, sampai mereka melihat Gua Hira di antaranya.<br><span class=ref>Shahih Bukhari no. 3868</span> · ${L('https://sunnah.com/bukhari:3868')}</p><p>Riwayat lain: Bukhari no. 3636–3638, 3869–3871, 4864–4868; Muslim no. 2800–2803.</p>
<h3>Kenapa bangsa lain tidak mencatatnya?</h3><p>Jawaban yang biasa dipakai ulama: peristiwanya singkat, terjadi malam hari, dan tidak semua wilayah bisa melihatnya.</p></section>

<section><h2>5 (lanjutan). Raja India</h2><p>Menurut tradisi Muslim Malabar, seorang raja masuk Islam terkait peristiwa bulan terbelah. Dalam salah satu versi, ia melihatnya dari atap istana; versi lain menyebut ia bermimpi.</p>
<div class=note><b>Yang masih diperdebatkan:</b> waktunya, dan apakah ia sempat bertemu Nabi ﷺ. Syaikh Zainuddin menduga keislaman raja itu sekitar 200 tahun setelah hijrah. Sejumlah sejarawan modern menganggap seluruh kisahnya legenda. Dalil utama terbelahnya bulan tetap Al-Qur’an dan hadits shahih.</div>
${cards(['bulan-terbelah/04-india-office-1044.jpg','bulan-terbelah/05-tuhfat-hlm49.jpg','bulan-terbelah/06-tuhfat-hlm55.jpg','bulan-terbelah/07-tuhfat-hlm56.jpg','bulan-terbelah/08-logan-hlm192.jpg'])}
<p>Pindaian: ${A('TohfutUlMujahideen')} · ${A('catalogueofarabi01greauoft')} · ${A('malabarmanual0000loga')}</p>
<p style="text-align:center;margin-top:24pt;font-weight:900;font-size:14pt">Periksa, lalu nilai dengan jujur.<br>@kanghamdan.s</p></section>`;
(async()=>{const br=await chromium.launch(),p=await br.newPage();await p.setContent(html,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);
await p.pdf({path:'bonus/rujukan-lengkap-kanghamdan.pdf',format:'A4',printBackground:true,margin:{top:'16mm',bottom:'18mm',left:'17mm',right:'17mm'},displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="width:100%;font-size:8px;text-align:center;color:#666">@kanghamdan.s · <span class="pageNumber"></span>/<span class="totalPages"></span></div>'});await br.close()})();
