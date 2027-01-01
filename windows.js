// PC-01. Only fixed training responses are accepted. Never execute trainee input.
function softwareLab(dlg,w,saveStep,back,finish,quick){
 const get=q=>dlg.querySelector(q),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 w.tests??=[]
 function shell(content,step,total,phase,tip){
 dlg.innerHTML=`<div class="pc-shell wl"><div class="pc-bar"><button id="wback">‹ Makmal</button><strong>PC-01 · ${quick?'Latihan bebas':'C01'}</strong><button data-pc="close">Tutup ×</button></div>
 <div class="wgrid"><div class="wscreen win${w.os||11}">${content}</div>
 <aside><small>${step?'LANGKAH '+step+' / '+total:'C01 · W03 – W04'}</small><progress value="${step}" max="${total}"></progress><h2>${phase}</h2><div>${tip}</div><div role="status" id="werror"></div>
 ${w.os?`<div class="wstats">Windows ${w.os} Pro · x64　${w.tests.length} / 7 ujian lulus</div>`:''}
 <div class="wfoot">SIMULASI · ${quick?'Kemajuan sesi ini sahaja':'Kemajuan disimpan pada peranti'} · Guna akaun demo sahaja.</div></aside></div></div>`
 get('#wback').onclick=back;dlg.scrollTop=0
 }
 if(!w.os){
 shell(`<div class="ww"><div class="wb">Windows Setup</div><div class="wi"><i class="wlogo"></i><div class="wh">Pilih sistem operasi</div><div class="wopts"><button data-ver="11">Windows 11 Pro <span>→</span></button><button data-ver="10">Windows 10 Pro · Legasi <span>→</span></button></div><div class="wsub">Sokongan standard Windows 10 dan Office 2019 tamat pada 14 Oktober 2025. Untuk latihan legasi sahaja.</div></div></div>`,0,1,'Pasang Windows','Mulakan dengan USB, pasang driver dan aplikasi, kemudian uji PC. Tiada perubahan pada komputer sebenar.')
 dlg.querySelectorAll('[data-ver]').forEach(b=>b.onclick=()=>{w.os=+b.dataset.ver;w.at=0;saveStep();softwareLab(dlg,w,saveStep,back,finish,quick)})
 return
 }
 const eleven=w.os===11,os='Windows '+w.os+' Pro',seq=[]
 let phase='Sediakan PC',app='Windows Setup',type='setup'
 const part=(p,a,t='setup')=>{phase=p;app=a;type=t}
 function page(title,tip,body,choices='Next',error='Semak arahan dan cuba lagi.',test=''){
 const lines=choices.split('|'),key=Math.max(0,lines.findIndex(l=>l.startsWith('*')))
 seq.push({phase,app,type,title,tip,body,lines,key,error,test})
 }
 function input(title,tip,body,value,label,test=''){page(title,tip,body,label,'Masukkan teks seperti dalam arahan.',test);seq.at(-1).value=value}
 function wait(title,body){page(title,'Tunggu sehingga proses selesai.',body);seq.at(-1).wait=true}
 page('Semak sebelum memasang','Pastikan salinan data telah diuji. Putuskan sambungan pemacu backup sebelum bermula.',`PC-01 · CPU AM5 serasi · RAM 16 GB<br>UEFI · Secure Boot On · TPM 2.0<br>SSD kosong 512 GB · USB ${os} x64<br>Backup disahkan · Pemacu backup dicabut`,'*Sahkan dan buka Boot Menu|Terus format semua drive','Jangan format pemacu tanpa menyemak data dan sasaran.')
 part('Boot daripada USB','UEFI · Boot Menu','console')
 page('Please select boot device','Pilih media pemasangan Windows dalam mod UEFI.','PC-01 &nbsp; / &nbsp; Boot override','NVMe SSD 512 GB|*UEFI: USB Flash Drive 32 GB|Network PXE','SSD masih kosong. Gunakan USB pemasangan.')
 part('Windows Setup','Windows Setup')
 page('Language preferences','Semak bahasa, format masa dan keyboard.','Language to install &nbsp; · &nbsp; English (United States)<br>Time and currency &nbsp; · &nbsp; English (Malaysia)<br>Keyboard &nbsp; · &nbsp; US')
 page(eleven?'Select setup option':'Windows 10','Pasang Windows pada SSD baharu.',eleven?'Windows 11 · Clean installation':'Windows Setup',eleven?'*Install Windows 11|Repair my PC':'Repair your computer|*Install now')
 if(eleven)page('Confirm installation','Sahkan SSD kosong dan backup sudah dicabut sebelum bersetuju.','I agree everything will be deleted including files, apps and settings.','Agree and continue')
 page('Activate Windows','PC latihan pernah diaktifkan dengan lesen digital edisi Pro yang sama. Teruskan tanpa menaip key.','Product key &nbsp; · &nbsp; XXXXX-XXXXX-XXXXX-XXXXX-XXXXX',"I don’t have a product key")
 page('Select operating system','Padankan edisi dengan lesen digital Pro.','Architecture · x64','Windows '+w.os+' Home|*'+os+'|Windows '+w.os+' Education','Lesen Pro perlu dipadankan dengan edisi Pro.')
 page('Applicable notices and license terms','Semak dan terima syarat untuk meneruskan simulasi.','Microsoft Software License Terms · '+os,'I accept the license terms')
 if(!eleven)page('Which type of installation do you want?','Pilih pemasangan baharu. SSD belum mempunyai OS.','','Upgrade: Keep files and apps|*Custom: Install Windows only (advanced)')
 page('Where do you want to install Windows?','Pilih ruang kosong pada NVMe. Kenal pasti saiz dan jenis drive.','Name &nbsp; / &nbsp; Total size &nbsp; / &nbsp; Type','Disk 1 Partition 1 · 32 GB · USB|*Disk 0 Unallocated Space · 512 GB','USB ialah media pemasangan. Cari NVMe 512 GB.')
 page('Ready to install','Pastikan sasaran betul. Setup akan mencipta partition sistem.',os+' · Disk 0 · NVMe 512 GB<br>Keep nothing',eleven?'Install':'Next')
 wait('Installing Windows','Copying files → Installing features → Finishing up')
 part('Boot pertama','UEFI · Boot Menu','console')
 page('Restart · Boot device','Boot daripada SSD untuk sambung konfigurasi.','Installation files copied successfully.','UEFI: USB Flash Drive|*Windows Boot Manager (NVMe)','USB akan memulakan Setup dari awal.')
 part('Tetapan awal',os,'oobe')
 page(eleven?'Is this the right country or region?':'Let’s start with region','Tetapkan negara tempat PC ini digunakan.','Region','Singapore|*Malaysia|United States')
 page('Keyboard layout','Pilih susun atur US untuk keyboard makmal.','English','United Kingdom|*US')
 page('Add a second keyboard layout?','Satu layout sudah mencukupi.','','Add layout|*Skip')
 page('Let’s connect you to a network','Gunakan Wi-Fi makmal sementara driver Ethernet belum dipasang.','Wi-Fi · Saved lab profile<br>Ethernet · Unavailable','*ADTEC-Lab · Connect|Ethernet','Adapter Ethernet belum tersedia.')
 if(eleven)page('Let’s name your device','Gunakan nama pada pelekat aset.','Asset tag · PC-01','PC-10|*PC-01')
 page('How would you like to set up this device?','PC latihan ini menggunakan akaun peribadi demo.','','*Set up for personal use|Set up for work or school')
 page('Microsoft account','Simulasikan log masuk dengan profil latihan yang disediakan.','Pelajar · pc01@example.invalid','Sign in · Demo')
 page('Create a PIN','Gunakan PIN simulasi. Jangan masukkan PIN sebenar.','Windows Hello &nbsp; · &nbsp; ••••••','Create PIN · Demo')
 page('Choose privacy settings','Semak profil privasi makmal.','Location · Off<br>Diagnostic data · Required only<br>Advertising ID · Off','Accept')
 wait('Getting things ready','This might take a few minutes. Don’t turn off your PC.')
 const desktop=seq.length
 part('Kemas kini Windows','Settings','desktop')
 page('Windows Update','Semak kemas kini yang tersedia untuk imej latihan.',eleven?'Settings › Windows Update':'Settings › Update & Security › Windows Update','Check for updates')
 page('Windows Update','Gunakan pakej yang tersedia dalam imej latihan.','Lab image · Pending updates<br>Digital license · Activated','Download & install')
 wait('Working on updates','Installing updates · Restarting PC-01')
 part('Pulihkan Ethernet','Device Manager','desktop')
 page('Other devices','Cari peranti yang belum mempunyai driver.','⚠ &nbsp; Driver missing · Code 28','Display adapters|*⚠ Ethernet Controller|Sound controllers')
 page('Install driver','Pilih driver LAN bertandatangan untuk model motherboard dan OS ini.',os+' x64 · Support › LAN','LAN x86 · Unknown publisher|*Board manufacturer · LAN 2.1 x64|Wi-Fi 2.1 x64','Pastikan pengeluar, jenis adapter dan seni bina tepat.')
 page('LAN driver setup','Pasang driver, sambung kabel LAN dan matikan Wi-Fi untuk ujian.','Signed package · LAN 2.1 · x64','Install & restart · Ethernet only')
 wait('Restarting','Applying device settings')
 part('Pasang Word 2019','Microsoft account · Services & subscriptions','desktop')
 page('Services & subscriptions','Gunakan produk yang telah dipaut pada akaun demo. Word 2019 disertakan dalam pakej Office ini.','account.microsoft.com/services · Demo','Microsoft 365 · Try now|*Office Home & Student 2019 · Install')
 page('Install Office','Sahkan bahasa dan seni bina.','English · 64-bit · Office 2019','Install')
 page('Downloads','Jalankan installer rasmi.','Microsoft Edge · Downloads','OfficePatch.zip|*Open file · OfficeSetup.exe')
 page('User Account Control','Semak nama publisher sebelum membenarkan pemasangan.','Microsoft Office<br>Verified publisher · Microsoft Corporation','*Yes|No')
 wait('Installing Office','Word &nbsp; • &nbsp; Excel &nbsp; • &nbsp; PowerPoint')
 part('Aktifkan Word','Word 2019','word')
 page('First launch','Buka Word dan terima syarat lesen latihan.','Start › Word › Microsoft Office License Agreement','Accept')
 page('Activate Office','Pilih akaun yang mempunyai lesen Office 2019.','Office Home & Student 2019','Buy Microsoft 365|*Sign in · Pelajar (Demo)')
 page('File › Account','Sahkan status lesen.','Product Activated<br>Microsoft Office Home & Student 2019','Close Word')
 part('Pasang Chrome','Microsoft Edge','desktop')
 input('New tab','Taip google.com/chrome dalam address bar.','Search or enter web address','google.com/chrome','Go')
 page('Google Chrome','Muat turun versi Windows.','https://www.google.com/chrome/ · Windows x64','Download Chrome')
 page('Downloads','Buka fail pemasangan yang baru dimuat turun.','ChromeSetup.exe · Completed','Open file')
 page('User Account Control','Pastikan publisher ialah Google LLC.','Google Update<br>Verified publisher · Google LLC','No|*Yes')
 wait('Installing Google Chrome','Downloading → Installing → Launching Chrome')
 page('Welcome to Chrome','Teruskan tanpa akaun Google.','','Sign in|*Continue without an account')
 part('Ujian 1 · OS','Run','desktop')
 input('Run','Taip winver untuk semak edisi Windows.','Open','winver','OK')
 page('About Windows','Bandingkan dengan pesanan PC-01.',os+' · 64-bit<br>Windows is activated.','Home|*Pro','Semak edisi pada skrin.', 'Windows Pro · winver')
 part('Ujian 2 · Driver','Device Manager','desktop')
 page('Network adapters','Buka Properties untuk Ethernet.','▾ Network adapters','Wi-Fi adapter|*Ethernet · Properties')
 page('Device status','Semak sama ada driver sudah berfungsi.','Ethernet · LAN 2.1<br>This device is working properly.','*Berfungsi|Driver tiada','Baca status peranti.','Ethernet · LAN 2.1')
 part('Ujian 3–5 · LAN','Command Prompt','console')
 input('C:&#92;Users&#92;Pelajar&gt;','Taip ipconfig untuk cari Default Gateway.','Microsoft Windows · PC-01','ipconfig','Enter')
 input('Ethernet adapter','Taip ping diikuti alamat Default Gateway.','IPv4 Address . . . 192.168.1.20<br>Subnet Mask . . . 255.255.255.0<br>Default Gateway . 192.168.1.1','ping 192.168.1.1','Enter','IPv4 · ipconfig')
 input('Reply from 192.168.1.1','Taip nslookup example.com untuk menguji DNS.','Sent = 4, Received = 4, Lost = 0 (0% loss)','nslookup example.com','Enter','Gateway · 0% packet loss')
 page('DNS response','Kenal pasti hasil resolusi nama.','Name: example.com<br>Address: 192.0.2.10 (lab)','Timeout|*Nama berjaya dipadankan dengan IP','Alamat IP telah diterima.','DNS · example.com')
 part('Ujian 6 · Word','Word 2019','word')
 page('Home','Cipta dokumen baharu.','New','*Blank document|Open recent')
 input('Document1 · Home','Taip PPLReady PC-01 pada dokumen, kemudian simpan.','Calibri (Body) &nbsp; 11 &nbsp; | &nbsp; B &nbsp; I &nbsp; U','PPLReady PC-01','File › Save As')
 input('Save As','Namakan fail Ujian.docx dan simpan di Documents.','This PC › Documents · Word Document (*.docx)','Ujian.docx','Save & close')
 page('File › Open','Buka semula fail yang disimpan.','Documents','Latihan.docx|*Ujian.docx')
 page('Ujian.docx','Pastikan kandungan fail kekal.','PPLReady PC-01','*Teks betul|Fail kosong','Semak teks yang dipaparkan.','Word · simpan dan buka semula')
 part('Ujian 7 · Web','Google Chrome','chrome')
 input('New Tab','Taip https://example.com untuk uji pelayaran.','Address bar','https://example.com','Go')
 page('Example Domain','Semak hasil paparan dalam Chrome.','https://example.com<br>This domain is for use in documentation examples.','DNS gagal|*Halaman dibuka','Halaman berjaya dimuatkan.','Chrome · HTTPS')
 part('Keputusan ujian','PC-01 · Test report','desktop')
 page('Semua ujian lulus','Semak tujuh keputusan ujian simulasi.', '',quick?'Kembali ke makmal':'Lengkapkan rekod →')
 function show(){
 const s=seq[w.at],last=w.at===seq.length-1
 const controls=s.wait?'<progress max="100" value="0"></progress>':(s.value?'<input id="winput" aria-label="Input simulasi" maxlength="64" spellcheck="false" autocomplete="off" autocapitalize="off">':'')+`<div class="wopts">${s.lines.map((l,i)=>`<button data-choice="${i}">${l.replace(/^\*/,'')}</button>`).join('')}</div>`
 shell(`<div class="ww ${s.type}"><div class="wb">${s.app}<span>─　□　×</span></div><div class="wi">${s.type==='setup'||s.type==='oobe'?'<i class="wlogo"></i>':''}<div class="wh">${s.title}</div><div class="wsub">${last?w.tests.map(t=>'✓　'+t).join('<br>'):s.body}</div>${controls}</div></div>${['word','desktop','chrome'].includes(s.type)?'<div class="wtask"><i class="wlogo"></i><b>⌕　Search</b><em>W</em><i></i></div>':''}`,w.at+1,seq.length,s.phase,s.tip)
 const box=get('.ww'),field=get('#winput')
 function advance(k){
 if(!box.isConnected||!dlg.open)return
 if(k!==s.key||field&&field.value.trim().replace(/\s+/g,' ').toLowerCase()!==s.value.toLowerCase()){
 get('#werror').textContent=s.value?.startsWith('ping ')?'Cuba ping 192.168.1.1':s.error
 get('#werror').scrollIntoView({block:'nearest'});return}
 if(last)return finish()
 if(s.test&&!w.tests.includes(s.test))w.tests.push(s.test)
 w.at++;w.osDone=w.at>=desktop;saveStep();show()
 }
 box.onclick=e=>{const b=e.target.closest('[data-choice]');if(b)advance(+b.dataset.choice)}
 if(field)field.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();advance(0)}}
 if(s.wait){let n=0;const timer=setInterval(()=>{if(!box.isConnected||!dlg.open)return clearInterval(timer);n+=reduced?100:5;box.querySelector('progress').value=n;if(n>=100){clearInterval(timer);advance(0)}},85)}
 }
 show()
}
