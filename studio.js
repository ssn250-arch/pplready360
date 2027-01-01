// Each map pairs a visual cue with a short explanation and a recall prompt.
const studio=(()=>{
const maps={
 IKR3013:['Bayangkan komputer sebagai pejabat','disk|SSD|Kabinet fail|Fail kekal disimpan walaupun PC dimatikan.','ram|RAM|Meja kerja|Aplikasi yang dibuka menggunakan ruang sementara ini.','chip|CPU|Pekerja|CPU memproses arahan, seperti pekerja yang membuat pengiraan.'],
 IKR3023:['Satu sambungan kabel','cable|UTP|Laluan|Pasangan wayar berpintal membawa isyarat.','plug|RJ45|Penyambung|Susun wayar ikut T568A atau T568B sebelum crimp.','meter|Cable tester|Pemeriksa pin|Semak wire map untuk mengesan pin terputus atau tersalah sambung.'],
 IKR3033:['Keratan kabel fiber, dari dalam ke luar','light|Core|Laluan cahaya|Isyarat cahaya bergerak melalui teras fiber.','target|Cladding|Sempadan optik|Indeks biasan yang lebih rendah membantu memandu cahaya dalam core.','shield|Coating|Lapisan pelindung|Salutan luar ini melindungi kaca daripada calar dan kelembapan.'],
 IKR3043:['Perjalanan data keluar dari LAN','pc|PC|Pengirim|Semak IP dan subnet untuk tentukan sama ada destinasi berada di luar LAN.','switch|Switch|Penghubung LAN|Switch menghantar frame ke port yang sesuai berdasarkan alamat MAC.','router|Router|Pintu keluar|Default gateway membawa paket ke rangkaian lain.'],
 IKR3053:['Wi-Fi di dalam kelas','map|Site survey|Kaji ruang|Kenal pasti dinding, gangguan dan lokasi pengguna.','wifi|Access point|Pancar isyarat|Pilih lokasi, channel, SSID dan tetapan keselamatan yang sesuai.','meter|Ujian|Semak liputan|Ukur signal dan kelajuan di beberapa tempat, termasuk belakang kelas.'],
 IKR3063:['Bayangkan sekolah dengan beberapa kelas','switch|Access port|Pintu kelas|Port ini biasanya menghubungkan PC kepada satu VLAN.','grid|VLAN|Kumpulan kelas|VLAN memisahkan kumpulan peranti secara logik pada switch.','cable|Trunk|Koridor bersama|Satu link boleh membawa trafik beberapa VLAN menggunakan tag 802.1Q.'],
 IKR3073:['Router seperti pusat pengagihan pos','mail|Paket IP|Surat beralamat|Router membaca alamat IP destinasi pada paket.','list|Routing table|Direktori laluan|Router mencari laluan dengan prefix sepadan paling panjang.','router|Next hop|Hentian seterusnya|Paket dihantar ke router seterusnya jika destinasi tidak bersambung terus.'],
 IKR3082:['Jejak satu PC dalam dokumentasi','map|Pelan fizikal|Di mana?|Tandakan lokasi PC, rack dan laluan kabel sebenar.','grid|Pelan logik|Rangkaian mana?|Tunjukkan subnet, VLAN dan hubungan antara rangkaian.','list|Inventori|Peranti mana?|Padankan label PC dengan alamat IP dan port switch.'],
 IKR3093:['Satu mesin, beberapa komputer maya','server|Host|Bangunan|Mesin fizikal menyediakan CPU, RAM dan storage.','grid|Hypervisor|Pengurus ruang|Hypervisor mengagihkan sumber host kepada setiap VM.','pc|Guest VM|Bilik sendiri|Setiap mesin maya boleh menjalankan OS sendiri seperti Windows Server.'],
 IKR3103:['Tiga servis di makmal komputer','router|DHCP|Kaunter alamat|Client menerima tetapan IP secara automatik untuk satu tempoh.','list|DNS|Buku telefon|Nama seperti intranet.lab dipadankan dengan alamat IP.','lock|AD DS|Kaunter identiti|Domain controller mengesahkan identiti pengguna domain.'],
 IKR3113:['Baca perubahan seperti bacaan nadi','pulse|Baseline|Bacaan biasa|Contoh latency biasa untuk rangkaian ini ialah 10 ms.','meter|Monitoring|Bacaan semasa|Bacaan naik ke 90 ms. Bandingkan dengan baseline dan trend.','bell|Alert|Amaran|Jika ambang yang ditetapkan dilepasi, siasat punca dan rekod hasil.'],
 IKR3122:['Projek pemasangan makmal','target|Skop|Apa yang perlu siap?|Tetapkan hasil kerja, contohnya 20 sambungan LAN.','list|Gantt chart|Bila perlu siap?|Susun tempoh pemasangan dan pengujian pada garis masa.','check|Serahan|Apa buktinya?|Serahkan laporan ujian dan dokumentasi bersama hasil kerja.'],
 IKR3133:['Ingat CIA melalui fail markah','lock|Confidentiality|Rahsia|Hanya pengguna yang dibenarkan boleh membaca fail.','shield|Integrity|Tepat|Lindungi markah daripada perubahan tanpa kebenaran.','server|Availability|Tersedia|Pengguna sah boleh membuka fail apabila diperlukan.'],
 IKR3143:['Kukuhkan konfigurasi seperti menjaga rumah','list|Inventori|Kenal pintu|Senaraikan servis aktif dan semak kegunaannya.','lock|Hardening|Kunci pintu|Matikan servis yang tidak diperlukan dan hadkan akses pentadbir.','check|Validasi|Uji kunci|Pastikan servis penting masih berfungsi dan rekod perubahan.'],
 IKR3153:['Satu tugasan untuk banyak switch','list|Input|Senarai peranti|Sediakan senarai switch yang perlu disemak.','code|Loop|Ulang arahan|Skrip mengulangi semakan pada setiap switch.','check|Output|Laporan hasil|Bandingkan hasil setiap peranti dan asingkan ralat.'],
 IKR3163:['PC bermasalah di makmal','meter|Diagnosis|Cari punca|Kenal pasti simptom dan semak sambungan satu demi satu.','tool|Pembaikan|Pulihkan fungsi|Buat backup sebelum perubahan dan baiki punca yang dikenal pasti.','check|Pengesahan|Uji dan rekod|Ulang ujian asal, kemudian catat tindakan serta hasilnya.']
}
const paths={
 pc:'M3 4h26v18H3zM11 28h10m-5-6v6M6 18h20',
 chip:'M6 6h20v20H6zM11 11h10v10H11zM10 2v4m6-4v4m6-4v4M10 26v4m6-4v4m6-4v4M2 10h4m-4 6h4m-4 6h4M26 10h4m-4 6h4m-4 6h4',
 ram:'M2 8h28v15H18l-2-2-2 2H2zM6 12h4v6H6zM14 12h4v6h-4zM22 12h4v6h-4zM5 23v3m5-3v3m12-3v3m5-3v3',
 disk:'M5 8a11 5 0 1 0 22 0 11 5 0 1 0-22 0v16c0 7 22 7 22 0V8M5 16c0 7 22 7 22 0',
 cable:'M8 3v6m-4-6v6m-2 0h8v6H2zM6 15v5a5 5 0 0 0 10 0v-8a5 5 0 0 1 10 0v5m-4 0h8v6h-8zM24 23v5m4-5v5',
 plug:'M6 4h20v16l-6 5v5h-8v-5l-6-5zM10 4v8m4-8v8m4-8v8m4-8v8M12 17h8',
 meter:'M4 24a14 14 0 1 1 24 0zM16 20l7-8M7 17h2m7-10v2m7 8h2',
 light:'M2 7h28M2 25h28M2 21L10 9l10 14L30 9m-6 0h6v6',
 target:'M16 3a13 13 0 1 0 .1 0M16 9a7 7 0 1 0 .1 0M16 16h.2',
 shield:'M16 2L28 7q0 17-12 23Q4 24 4 7zM10 15l4 4 8-8',
 switch:'M2 12h28v12H2zM6 16h3v4H6zM13 16h3v4h-3zM23 18h3M7 8h18l-3-3M25 28H7l3 3',
 router:'M3 17h26v10H3zM6 17V5m20 12V5M8 22h1m4 0h1M11 9q5-5 10 0m-7 3q2-2 4 0',
 wifi:'M2 10q14-13 28 0M6 15q10-9 20 0M10 20q6-5 12 0M15 25h2',
 grid:'M3 3h10v10H3zM19 3h10v10H19zM3 19h10v10H3zM19 19h10v10H19z',
 map:'M3 7l9-4 8 4 9-4v22l-9 4-8-4-9 4zM12 3v22m8 4V7',
 list:'M5 3h22v26H5zM9 10h1m4 0h9M9 16h1m4 0h9M9 22h1m4 0h9',
 mail:'M2 6h28v20H2zM2 6l14 12L30 6',
 server:'M3 3h26v11H3zM3 18h26v11H3zM7 8h2m6 0h10M7 23h2m6 0h10',
 lock:'M6 13h20v16H6zM10 13V9a6 6 0 1 1 12 0v4M16 19v4',
 pulse:'M2 17h7l4-13 6 24 4-11h7',
 bell:'M5 23h22l-3-5v-6a8 8 0 0 0-16 0v6zM13 27q3 4 6 0',
 check:'M16 3a13 13 0 1 0 .1 0M9 16l5 5 9-10',
 code:'M9 9l-7 7 7 7M23 9l7 7-7 7M19 4l-6 24',
 tool:'M28 4l-6 6-4-4 4-4q-11-1-9 11L3 23q-2 7 5 5l10-10Q30 20 28 4z'
}
const svg=k=>`<svg class="s-icon" viewBox="0 0 32 32" aria-hidden="true"><path d="${paths[k]}"/></svg>`
const data=c=>maps[c].slice(1).map(x=>x.split('|'))
const icon=c=>svg(data(c)[1][0])
const palette=i=>['#81efda','#ffd58a','#a9caff'][i]
function catalog(lab){
 const sem=lab?labSem:revSem
 const count=c=>labDone().filter(k=>k.startsWith(c+':')).length
 return `<div class="st">${heading(lab?'Interactive Lab':'Ulang kaji',lab?'Pilih misi dan cuba sampai berjaya. Setiap misi baharu yang selesai memberi 10 XP.':'Pilih modul untuk teroka peta konsep, praktis dan jawab soalan viva.')}
 <div class="s-stats"><div><b>${lab?'Misi selesai':'Kemajuan latihan'}</b><div>${labDone().length} / 64 misi · ${labDone().length*10} XP</div></div>${bar(labDone().length,64)}</div>
 <div class="s-three">${['1','2','3'].map(s=>`<button data-${lab?'labsem':'sem'}="${s}" aria-pressed="${s===sem}">Semester ${s}<small>${MODS.filter(m=>m[2]==s).length*(lab?4:1)} ${lab?'misi':'modul'}</small></button>`).join('')}</div>
 ${lab&&sem==="1"?pcLab.card():""}
 <div class="s-grid">${MODS.filter(m=>m[2]==sem).map(([c,n,,,,,,desc])=>`<button class="s-tile" data-${lab?'labopen':'rev'}="${c}" ${lab?'data-labstart="'+Math.max(0,LAB_DATA[c].findIndex((_,i)=>!labDone().includes(c+':'+i)))+'"':''}>${icon(c)}<span><small>${c} · ${count(c)}/4 misi</small><strong>${n}</strong><span>${esc(desc)}</span></span><b>›</b></button>`).join('')}</div></div>`
}
let focus=0,recall=null
function board(c){
 const a=data(c)
 const t=recall?recall.order[recall.pos]:focus
 const done=recall&&t===undefined
 return `<div class="s-dark">
 <div class="s-line"><b>${recall?'Padankan petunjuk':'Peta konsep'}</b><button data-study="swap">${recall?'Lihat peta':'Uji ingatan ↗'}</button></div>
 <h3>${done?'Semua 3 padanan betul!':recall?'Apakah istilah untuk “'+a[t][2]+'”?':maps[c][0]}</h3>
 <div class="s-map">${a.map(([k,n,h],i)=>`<button style="--tone:${palette(i)};--wait:${i*150}ms" data-study="node" data-n="${i}" aria-pressed="${recall?recall.found.includes(i):i===focus}" ${recall&&recall.found.includes(i)?'disabled':''}>${svg(k)}<strong>${n}</strong>${!recall?`<small>${h}</small>`:recall.found.includes(i)?'✓':''}</button>`).join('')}</div>
 <div class="s-tip" role="status">${recall?(done?'Bagus! Cuba satu misi di bawah.':recall.miss?'Cuba lagi. '+a[t][3]:'Pilih istilah yang sepadan · '+(recall.pos+1)+'/3'):`<b>${a[t][1]}</b> · ${a[t][3]}`}</div></div>`
}
function review(){
 if(!revCode)return catalog(false)
 const m=MODS.find(x=>x[0]===revCode),c=m[0],r=REVISION[c]
 return `<div class="st"><div class="s-line"><button data-act="revback">← Semester ${m[2]}</button>${status(m)}</div>
 <h2>${c} · ${m[1]}</h2><details class="s-meta"><summary>CU · ${m[4]}</summary>${workLinks(m[0])}<small>Cadangan belajar. Semak JPW kohort.</small></details>
 <div id="s-board">${board(c)}</div>
 <div class="s-cue">${svg('pulse')}<span><b>Ingat cepat</b> · ${esc(r.cue)}</span></div>
 <div class="s-line"><h3>Praktis ikut topik</h3><small>4 misi</small></div>
 <div class="s-grid">${r.topics.map((v,i)=>`<button class="s-tile" data-labopen="${c}" data-labstart="${i}"><b>${labDone().includes(c+':'+i)?'✓':'0'+(i+1)}</b><span>${esc(v)}</span>›</button>`).join('')}</div>
 <div class="s-white"><h3>Latihan viva · 5 soalan</h3><small>Cuba jawab secara lisan sebelum membuka panduan. Soalan ini untuk latihan kendiri.</small>
 ${r.qa.map(([q,a],i)=>`<details><summary>${i+1}. ${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
 <button class="primary" data-techquiz="${c}">Kuiz modul · 5 soalan →</button></div></div>`
}
function flash(){
 const list=mode==='weak'?MODS.filter(m=>!state.known.includes(m[0])):MODS
 const m=list[flashIndex%list.length]
 return `<div class="st">${heading('Flashcards','Sebut jawapan dahulu. Tekan kad untuk semak.')}
 <div class="s-three">${['code','name','weak'].map((k,i)=>`<button data-mode="${k}" aria-pressed="${mode===k}">${['Kod → Nama','Nama → Kod','Belum ingat'][i]}</button>`).join('')}</div>
 ${m?`<button class="s-dark s-card ${flipped?'s-turned':''}" data-act="flip">
 <span>Kad ${flashIndex%list.length+1} / ${list.length} · ${state.known.includes(m[0])?'Sudah ingat':'Belum ingat'}</span>
 ${flipped?`<strong>${m[0]} · ${m[1]}</strong><span class="s-map">${data(m[0]).map(([k,n,h],i)=>`<span style="--tone:${palette(i)}">${svg(k)}${n}<small>${h}</small></span>`).join('')}</span><span>${esc(REVISION[m[0]].cue)}</span>`:`${svg('grid')}<strong>${mode==='name'?m[1]:m[0]}</strong><span>${mode==='name'?'Apakah kod modul ini?':'Apakah nama modul ini?'}</span>`}
 <span class="s-pill">↻ ${flipped?'Tutup jawapan':'Balikkan kad'}</span></button>
 ${!flipped?`<details class="s-meta"><summary>Perlu petunjuk?</summary>${mode==='name'?'Semester '+m[2]+' · '+m[0].slice(-1)+' kredit':maps[m[0]][0]}</details>`:''}
 <div class="s-line"><button data-act="prev">← Sebelum</button><button class="primary" data-act="known">${state.known.includes(m[0])?'Belum ingat':'Saya ingat ✓'}</button><button data-act="next">Seterusnya →</button></div>`:'<div class="s-white">Semua kod sudah ditanda ingat. <button data-page="Kuiz">Cuba kuiz</button></div>'}
 <div class="s-white"><b>${state.known.length} / 16 kod diingati</b>${bar(state.known.length,16)}<small>Pilih nombor kad · hijau menandakan kod yang sudah diingati.</small>
 <div class="s-dots">${list.map((x,i)=>`<button data-study="jump" data-n="${i}" aria-label="Kad ${i+1}" aria-current="${m===x}" aria-pressed="${state.known.includes(x[0])}">${i+1}</button>`).join('')}</div></div></div>`
}
const categories=[['mix','Campuran','Semua kategori','grid'],['mod','Kod Modul','Padankan kod dan nama','chip'],['cu','NOSS & CU','Kenal CU dan aktiviti kerja','list'],['fact','Persijilan','Sijil dan istilah penting','shield'],['tech','Teknikal','Situasi dan konsep amali','tool']]
function quizView(){
 let h=`<div class="st">${heading('Kuiz',quiz?categories.find(x=>x[0]===quiz.type)?.[1]||quiz.type:'Pilih kategori untuk 10 soalan atau fokus pada satu modul.') }`
 if(!quiz)return h+`<div class="s-grid">${categories.map(([id,n,d,k])=>`<button class="s-tile" data-quiz="${id}">${svg(k)}<span><strong>${n}</strong>${d}</span>›</button>`).join('')}</div>
 <div class="s-white"><h3>Kuiz modul · 5 soalan</h3><select id="s-module" aria-label="Modul kuiz">${MODS.map(m=>`<option value="${m[0]}">${m[0]} · ${m[1]}</option>`).join('')}</select> <button class="primary" data-study="begin">Mula kuiz →</button></div></div>`
 const {q,i,answers,score}=quiz,n=q.length
 if(i>=n){
 const misses=q.map((x,j)=>j).filter(j=>answers[j]!==q[j].a)
 return h+`<div class="s-white"><div class="s-line"><div class="s-ring" style="--score:${pct(score,n)}%"><b>${pct(score,n)}%</b></div><div><h3>${score} / ${n} betul</h3>${misses.length?misses.length+' soalan untuk diulang':'Semua jawapan tepat!'}</div></div>
 ${misses.map(j=>`<details><summary>${esc(q[j].q)}</summary><p>Pilihan anda · ${esc(answers[j])}</p><p><b>Jawapan tepat</b> · ${esc(q[j].a)}</p></details>`).join('')}
 <div class="s-line">${misses.length?'<button class="primary" data-study="retry">Ulang yang salah</button>':''}<button data-act="restart">Kuiz baharu</button><button data-page="Ulang Kaji">Ulang kaji</button></div></div></div>`
 }
 const current=q[i],picked=answers[i],code=current.q.split(':')[0]
 return h+`<div class="s-white"><div class="s-line"><b>Soalan ${i+1} / ${n}</b><span>${score} betul</span><button data-act="restart">Keluar kuiz</button></div>
 <div class="s-track">${q.map((item,j)=>`<span class="${answers[j]!==undefined?answers[j]===item.a?'hit':'miss':j===i?'now':''}">${answers[j]!==undefined?answers[j]===item.a?'✓':'×':j+1}</span>`).join('')}</div>
 <h3>${esc(current.q)}</h3>
 ${current.opts.map((v,j)=>`<button class="s-opt ${picked!==undefined?v===current.a?'hit':v===picked?'miss':'':''}" data-answer="${j}" ${picked!==undefined?'disabled':''}><b>${'ABCD'[j]}</b>${esc(v)}</button>`).join('')}
 ${picked!==undefined?`<div class="s-cue" role="status"><span><b>${picked===current.a?'Betul!':'Jawapan tepat · '+esc(current.a)}</b>${REVISION[code]?'<br>Ingat cepat · '+esc(REVISION[code].cue):''}</span></div><button class="primary" data-act="quiznext">${i===n-1?'Lihat keputusan':'Seterusnya →'}</button>`:''}</div></div>`
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const {study,n,rev,labact,labtopic,act}=b.dataset
 if(rev){focus=0;recall=null}
 if(study==='node'||study==='swap'){
 const i=Number(n)
 if(study==='swap')recall=recall?null:{order:labShuffle([0,1,2]),found:[],pos:0,miss:false}
 else if(!recall)focus=i
 else if(i===recall.order[recall.pos]){recall.found.push(i);recall.pos++;recall.miss=false}
 else recall.miss=true
 $('s-board').innerHTML=board(revCode)
 $('s-board').querySelector('[data-study="node"]:not(:disabled)'+(recall?'':'[aria-pressed=true]'))?.focus({preventScroll:true})
 }
 if(study==='jump'){flashIndex=Number(n);flipped=false;render()}
 if(study==='begin'){startQuiz($('s-module').value);window.scrollTo(0,0)}
 if(study==='retry'){
 const q=quiz.q.filter((x,i)=>x.a!==quiz.answers[i]).map(x=>({...x,opts:labShuffle(x.opts)}))
 quiz={type:'Ulang soalan',q:labShuffle(q),answers:[],score:0,i:0,retry:true};render();window.scrollTo(0,0)
 }
 if(labact==='next'||labact==='back'||labtopic!==undefined||act==='quiznext'||act==='restart'||act==='revback')window.scrollTo(0,0)
},true)
return {clear(){focus=0;recall=null},catalog,review,flash,quizView,svg,icon}
})()

