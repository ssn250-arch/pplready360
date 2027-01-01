const priority=[10,10,10,35,25,10]
const workItems=[
 {
  "code": "C01-W01",
  "cu": 0,
  "title": "Sediakan komponen",
  "cp": "20–21",
  "cc": "45",
  "w": 10,
  "steps": "1.1–1.4",
  "mods": [
   "IKR3013"
  ],
  "q": "PC baharu sudah tiba. Apa perlu dipadankan sebelum pemasangan?",
  "a": "Bandingkan CPU, RAM, storage, PSU, OS, driver dan versi installer dengan spesifikasi pengguna.",
  "b": "Senarai spesifikasi dan versi yang sepadan"
 },
 {
  "code": "C01-W02",
  "cu": 0,
  "title": "Pasang hardware",
  "cp": "21",
  "cc": "48",
  "w": 30,
  "steps": "2.1–2.5",
  "mods": [
   "IKR3013"
  ],
  "q": "Apa yang perlu disemak sebelum dan selepas boot pertama?",
  "a": "Semak kedudukan komponen, kabel dan peripheral. Selepas kuasa dihidupkan, pastikan POST selesai tanpa ralat.",
  "b": "Checklist pemasangan dan keputusan POST"
 },
 {
  "code": "C01-W03",
  "cu": 0,
  "title": "Pasang OS",
  "cp": "21–22",
  "cc": "50",
  "w": 30,
  "steps": "3.1–3.5",
  "mods": [
   "IKR3013"
  ],
  "q": "Bagaimana buktikan OS berjaya dipasang?",
  "a": "Semak media dan prosedur pemasangan, lesen yang sah dan tetapan sistem. Boot semula dan semak status OS.",
  "b": "Versi OS dan hasil boot"
 },
 {
  "code": "C01-W04",
  "cu": 0,
  "title": "Pasang aplikasi dan driver",
  "cp": "22",
  "cc": "52",
  "w": 20,
  "steps": "4.1–4.6",
  "mods": [
   "IKR3013"
  ],
  "q": "Adapter hilang selepas pemasangan OS. Apa yang perlu diuji?",
  "a": "Padankan driver dengan model dan OS. Selepas pemasangan, semak Device Manager dan uji aplikasi yang diperlukan.",
  "b": "Status peranti dan ujian aplikasi"
 },
 {
  "code": "C01-W05",
  "cu": 0,
  "title": "Sediakan rekod pemasangan",
  "cp": "22–23",
  "cc": "54",
  "w": 10,
  "steps": "5.1–5.4",
  "mods": [
   "IKR3013"
  ],
  "q": "Apakah tiga kumpulan maklumat untuk rekod PC?",
  "a": "Senaraikan hardware, aplikasi dan driver berserta spesifikasi atau versi. Satukan dalam rekod pemasangan.",
  "b": "Borang pemasangan PC"
 },
 {
  "code": "C02-W01",
  "cu": 1,
  "title": "Kenal pasti keperluan kabel",
  "cp": "24",
  "cc": "57",
  "w": 10,
  "steps": "1.1–1.5",
  "mods": [
   "IKR3023",
   "IKR3082"
  ],
  "q": "Bagaimana anggar keperluan kabel sebuah makmal?",
  "a": "Baca topologi, kenal pasti media, kira cable run dan semak titik sambungan serta peralatan.",
  "b": "Jadual laluan dan bahan"
 },
 {
  "code": "C02-W02",
  "cu": 1,
  "title": "Sediakan tools, equipment and materials (TEM)",
  "cp": "25",
  "cc": "59",
  "w": 10,
  "steps": "2.1–2.4",
  "mods": [
   "IKR3023",
   "IKR3033"
  ],
  "q": "Apa perlu dibuat sebelum membawa TEM ke tapak?",
  "a": "Pilih alat dan aksesori mengikut jenis kabel, uji fungsi alat dan semak bahan sebelum dihantar.",
  "b": "Checklist TEM dengan status fungsi"
 },
 {
  "code": "C02-W03",
  "cu": 1,
  "title": "Pasang kabel",
  "cp": "25",
  "cc": "61",
  "w": 30,
  "steps": "3.1–3.5",
  "mods": [
   "IKR3023"
  ],
  "q": "Bagaimana bezakan dua kabel pada patch panel?",
  "a": "Ikut laluan pelan, pasang aksesori dan buat termination ikut nombor port. Padankan tag di kedua-dua hujung.",
  "b": "Pelan port dan label"
 },
 {
  "code": "C02-W04",
  "cu": 1,
  "title": "Laksanakan fiber splicing",
  "cp": "26",
  "cc": "63",
  "w": 30,
  "steps": "4.1–4.6",
  "mods": [
   "IKR3033"
  ],
  "q": "Adakah kerja selesai selepas fusion splicing?",
  "a": "Belum. Selepas penyediaan, cleave dan splice, lindungi sambungan dengan sleeve dan susun di tray mengikut prosedur.",
  "b": "Rekod sambungan dan lokasi tray"
 },
 {
  "code": "C02-W05",
  "cu": 1,
  "title": "Uji kabel rangkaian",
  "cp": "26",
  "cc": "65",
  "w": 20,
  "steps": "5.1–5.4",
  "mods": [
   "IKR3023",
   "IKR3033"
  ],
  "q": "Tester menunjukkan pin terbuka. Bagaimana merekod hasilnya?",
  "a": "Semak ID kabel, rekod wire map dan continuity, baiki dan uji semula. Catat attenuation apabila berkenaan.",
  "b": "Laporan ujian setiap ID kabel"
 },
 {
  "code": "C03-W01",
  "cu": 2,
  "title": "Tinjauan tapak peralatan",
  "cp": "27–28",
  "cc": "69",
  "w": 10,
  "steps": "1.1–1.6",
  "mods": [
   "IKR3082"
  ],
  "q": "Apa perlu disemak sebelum memasang rack?",
  "a": "Semak ruang peralatan, kuasa, lokasi dan keadaan sambungan patch panel serta faceplate menggunakan checklist.",
  "b": "Laporan tapak dengan lokasi"
 },
 {
  "code": "C03-W02",
  "cu": 2,
  "title": "Tinjauan tapak wireless",
  "cp": "28",
  "cc": "72",
  "w": 15,
  "steps": "2.1–2.5",
  "mods": [
   "IKR3053"
  ],
  "q": "Bagaimana pilih lokasi AP berdasarkan simulasi NOSS?",
  "a": "Gunakan pelan berskala dan sasaran throughput. Simulasikan pertindihan isyarat 25% bagi tugasan ini, kemudian semak tapak pemasangan dan kuasa.",
  "b": "Peta liputan serta cadangan lokasi AP"
 },
 {
  "code": "C03-W03",
  "cu": 2,
  "title": "Sediakan pelan pemasangan",
  "cp": "28–29",
  "cc": "74",
  "w": 15,
  "steps": "3.1–3.7",
  "mods": [
   "IKR3082",
   "IKR3122"
  ],
  "q": "Apa perlu ada dalam pelan pemasangan?",
  "a": "Nyatakan skop, pihak terlibat, akses tapak dan jadual. Sertakan rajah fizikal, susun atur rack serta rajah logikal.",
  "b": "Jadual kerja dan tiga rajah"
 },
 {
  "code": "C03-W04",
  "cu": 2,
  "title": "Pasang peralatan wired",
  "cp": "29",
  "cc": "77",
  "w": 25,
  "steps": "4.1–4.5",
  "mods": [
   "IKR3043",
   "IKR3082"
  ],
  "q": "Apa beza memasang switch dengan mengkonfigurasi VLAN?",
  "a": "Pemasangan meliputi jenis dan bilangan peranti, lokasi rack, pemasangan fizikal, patching dan kuasa. VLAN berada di C04-W03.",
  "b": "Kedudukan rack, port dan status kuasa"
 },
 {
  "code": "C03-W05",
  "cu": 2,
  "title": "Pasang peralatan wireless",
  "cp": "30",
  "cc": "79",
  "w": 25,
  "steps": "5.1–5.5",
  "mods": [
   "IKR3053"
  ],
  "q": "AP belum dipasang. Apa perlu dibuat sebelum konfigurasi?",
  "a": "Sahkan jenis dan lokasi AP, semak mounting, sambungkan patch cable dan sahkan bekalan kuasa mengikut pelan.",
  "b": "Lokasi, port dan status AP"
 },
 {
  "code": "C03-W06",
  "cu": 2,
  "title": "Pasang end node",
  "cp": "30",
  "cc": "82",
  "w": 10,
  "steps": "6.1–6.4",
  "mods": [
   "IKR3043"
  ],
  "q": "Bagaimana sambungkan PC baharu ke rangkaian berwayar?",
  "a": "Sahkan jenis dan lokasi end node. Padankan port, buat patching dan hidupkan peranti mengikut prosedur.",
  "b": "ID peranti, port dan status sambungan"
 },
 {
  "code": "C04-W01",
  "cu": 3,
  "title": "Sediakan jadual alamat IP",
  "cp": "31",
  "cc": "85",
  "w": 10,
  "steps": "1.1–1.5",
  "mods": [
   "IKR3043",
   "IKR3073",
   "IKR3082",
   "IKR3163"
  ],
  "q": "Apa diperlukan untuk membina jadual IP?",
  "a": "Bezakan IP awam daripada ISP dan IP persendirian. Kira host dan subnet, tentukan mask dan rekod interface serta gateway.",
  "b": "Jadual IP awam dan persendirian"
 },
 {
  "code": "C04-W02",
  "cu": 3,
  "title": "Konfigurasi router Layer 3",
  "cp": "32",
  "cc": "87",
  "w": 20,
  "steps": "2.1–2.10",
  "mods": [
   "IKR3073"
  ],
  "q": "Router sudah boleh ping. Apa lagi perlu disemak?",
  "a": "Padankan interface awam dan dalaman, default route serta IP pengurusan dengan jadual. Rekod ujian dan simpan konfigurasi.",
  "b": "Jadual interface, laluan dan hasil ping"
 },
 {
  "code": "C04-W03",
  "cu": 3,
  "title": "Konfigurasi switch Layer 2",
  "cp": "33",
  "cc": "90",
  "w": 20,
  "steps": "3.1–3.9",
  "mods": [
   "IKR3063"
  ],
  "q": "Bagaimana sahkan port makmal berada dalam VLAN yang betul?",
  "a": "Semak VLAN dan kumpulan port, gateway dan IP pengurusan. Semak port tidak digunakan, uji ping dan simpan tetapan.",
  "b": "Pemetaan port kepada VLAN dan hasil ujian"
 },
 {
  "code": "C04-W04",
  "cu": 3,
  "title": "Konfigurasi firewall",
  "cp": "33–34",
  "cc": "93",
  "w": 20,
  "steps": "4.1–4.12",
  "mods": [
   "IKR3133"
  ],
  "q": "Apakah yang perlu direkod selain firewall rules?",
  "a": "Catat mode, interface, zon dalaman, luaran dan DMZ, tahap keselamatan, IP pengurusan, NAT/PAT serta gateway. Sahkan polisi dan simpan tetapan.",
  "b": "Matriks zon dan ujian trafik dibenarkan atau disekat"
 },
 {
  "code": "C04-W05",
  "cu": 3,
  "title": "Konfigurasi access point",
  "cp": "35",
  "cc": "96",
  "w": 20,
  "steps": "5.1–5.8",
  "mods": [
   "IKR3053"
  ],
  "q": "SSID kelihatan. Adakah sambungan sudah terbukti?",
  "a": "Belum. Sahkan IP AP, radio, SSID dan kaedah perlindungan. Uji association client dan simpan konfigurasi.",
  "b": "Bukti client berjaya menyertai SSID"
 },
 {
  "code": "C04-W06",
  "cu": 3,
  "title": "Sediakan rekod konfigurasi",
  "cp": "35–36",
  "cc": "99",
  "w": 10,
  "steps": "6.1–6.4",
  "mods": [
   "IKR3082"
  ],
  "q": "Apa yang patut diserah selepas konfigurasi?",
  "a": "Gabungkan inventori, nombor siri, waranti, tetapan IP, switch, router, firewall dan Wi-Fi bersama rajah kabel, fizikal dan logikal.",
  "b": "Rekod konfigurasi bertarikh tanpa rahsia akses"
 },
 {
  "code": "C05-W01",
  "cu": 4,
  "title": "Pasang hardware server",
  "cp": "37",
  "cc": "103",
  "w": 10,
  "steps": "1.1–1.5",
  "mods": [
   "IKR3093"
  ],
  "q": "Adakah VM yang hidup membuktikan pemasangan fizikal server?",
  "a": "Belum. Semak pemasangan komponen, peripheral, kedudukan komponen dan kabel pada server fizikal. Periksa boot tanpa ralat.",
  "b": "Checklist hardware dan status boot"
 },
 {
  "code": "C05-W02",
  "cu": 4,
  "title": "Pasang software server",
  "cp": "38",
  "cc": "106",
  "w": 10,
  "steps": "2.1–2.5",
  "mods": [
   "IKR3093"
  ],
  "q": "Apa tanda pemasangan server OS berjaya?",
  "a": "Semak installer, prosedur, lesen dan nama server. Boot semula dan pastikan status pemasangan bebas ralat.",
  "b": "Versi, nama server dan status permulaan"
 },
 {
  "code": "C05-W03",
  "cu": 4,
  "title": "Pasang servis aplikasi rangkaian",
  "cp": "38",
  "cc": "108",
  "w": 30,
  "steps": "3.1–3.5",
  "mods": [
   "IKR3103"
  ],
  "q": "Empat servis apa yang perlu disemak pada server?",
  "a": "Uji laman web, resolusi nama DNS, agihan alamat DHCP dan log masuk melalui directory server.",
  "b": "Keputusan empat ujian daripada client"
 },
 {
  "code": "C05-W04",
  "cu": 4,
  "title": "Pasang perisian network monitoring",
  "cp": "39",
  "cc": "110",
  "w": 10,
  "steps": "4.1–4.7",
  "mods": [
   "IKR3113"
  ],
  "q": "Dashboard kosong selepas pemasangan. Apa perlu disemak?",
  "a": "Semak perisian dan pemasangan, status SNMPv3 pada peranti serta sistem pemantauan. Sahkan aplikasi memaparkan peranti selepas restart.",
  "b": "Senarai peranti dengan bacaan semasa"
 },
 {
  "code": "C05-W05",
  "cu": 4,
  "title": "Pasang sistem network automation",
  "cp": "39–40",
  "cc": "112",
  "w": 20,
  "steps": "5.1–5.5",
  "mods": [
   "IKR3153"
  ],
  "q": "Apa hasil automasi router yang perlu dibuktikan?",
  "a": "Pilih bahasa dan tools yang serasi. Semak pelaksanaan skrip backup konfigurasi router harian dan sahkan fail keluaran.",
  "b": "Log bertarikh dan status fail backup"
 },
 {
  "code": "C05-W06",
  "cu": 4,
  "title": "Pasang Network Attached Storage (NAS)",
  "cp": "40",
  "cc": "114",
  "w": 20,
  "steps": "6.1–6.7",
  "mods": [],
  "q": "NAS boleh diping. Adakah pemasangan lengkap?",
  "a": "Belum. Semak IP tetap, LAN, pengurus NAS, status inisialisasi drive dan RAID. Bezakan akaun pentadbir dan pengguna, kemudian uji akses folder serta kuota.",
  "b": "Status storage dan matriks akses folder"
 },
 {
  "code": "C06-W01",
  "cu": 5,
  "title": "Sediakan pelan hardening",
  "cp": "41",
  "cc": "118",
  "w": 30,
  "steps": "1.1–1.5",
  "mods": [
   "IKR3143"
  ],
  "q": "Apa perlu diteliti sebelum menyediakan pelan hardening?",
  "a": "Semak ciri lalai, servis, port dan akses pengurusan. Rujuk advisory serta patch yang tersedia dan nyatakan perubahan yang dicadang.",
  "b": "Pelan tindakan mengikut aset"
 },
 {
  "code": "C06-W02",
  "cu": 5,
  "title": "Kukuhkan keselamatan peralatan rangkaian",
  "cp": "42",
  "cc": "121",
  "w": 50,
  "steps": "2.1–2.7",
  "mods": [
   "IKR3143"
  ],
  "q": "Bagaimana semak hardening switch mengikut pelan?",
  "a": "Semak logging, kata laluan, protokol pengurusan selamat, perlindungan port dan patch. Sahkan servis serta port yang tidak digunakan telah ditutup mengikut pelan.",
  "b": "Checklist sebelum dan selepas perubahan"
 },
 {
  "code": "C06-W03",
  "cu": 5,
  "title": "Kukuhkan keselamatan end node",
  "cp": "42–43",
  "cc": "123",
  "w": 20,
  "steps": "3.1–3.6",
  "mods": [
   "IKR3163"
  ],
  "q": "Adakah update OS sahaja mencukupi untuk PC?",
  "a": "Semak kata laluan, patch OS, service pack yang berkenaan, firewall, anti-malware, Secure Boot dan TPM 2.0 mengikut spesifikasi.",
  "b": "Status perlindungan end node"
 }
];
let selectedCU=0
function openWork(item){
 selectedCU=item.cu
 go('NOSS & CU')
 const row=$(item.code)
 row.open=true
 row.querySelector('summary').focus({preventScroll:true})
 row.scrollIntoView({block:'center'})
}
const workSearch=workItems.map(item=>({
 name:item.title,group:item.code+' · NOSS',k:'layers',
 terms:[item.code,item.code.replace('-',' '),item.title,item.q,item.a].join(' '),
 open:()=>openWork(item)
}))
function workLinks(code){
 return '<div class="wa-links">'+workItems.filter(x=>x.mods.includes(code)).map(x=>
 '<button data-work="'+x.code+'">'+x.code+' · '+x.title+' ↗</button>').join('')+'</div>'
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-work],[data-module-link]')
 if(!b)return
 if(b.dataset.work)return openWork(workItems.find(x=>x.code===b.dataset.work))
 const mod=MODS.find(m=>m[0]===b.dataset.moduleLink)
 revCode=mod[0];revSem=String(mod[2]);studio.clear();go('Ulang Kaji')
})
