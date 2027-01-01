// C01 training sandbox. Input is matched against fixed tokens only.
const pcLab=(()=>{
 const dlg=document.createElement('dialog')
 dlg.id='pcSim';dlg.setAttribute('aria-label','Simulator C01');document.body.append(dlg)
 const names=['Komponen','Hardware','OS','Driver & app','Rekod']
 const stations=['Rak komponen','Meja PC','Windows']
 const parts=['CPU','RAM','SSD','Cooler','PSU','ATX 24-pin','ATX12V · CPU 8-pin','Monitor & USB']
 const targets=['Socket AM5','DDR5_A','M2B_CPU · NVMe','Atas CPU','Ruang PSU','Kuasa utama','ATX12V / 12V_2X4','Panel I/O']
 const hint=['Selaraskan tanda segi tiga CPU dengan socket. Kunci tanpa memaksa.','Untuk tugasan ini, pilih DDR5_A di sebelah CPU. Jajarkan takuk dan kunci klip.','Masukkan SSD ke M2B_CPU di bawah PCIEX16 dan kunci pada standoff.','Gunakan thermal paste mengikut manual dan sambung kipas ke CPU_FAN.','Pasang PSU pada ruang bawah casing. Kabel AC masih dicabut.','Sambungkan kuasa utama motherboard ke ATX 24-pin.','Gunakan kabel EPS untuk CPU. Jangan tukar dengan PCIe GPU.','Sambung monitor ke HDMI motherboard (CPU ini ada grafik terbina), keyboard dan mouse ke USB.']
 const spec=['AM5 · grafik terbina','16 GB DDR5','512 GB NVMe','650 W · ATX','OS x64 · lesen sah','LAN 2.1 + Word 2019 + Chrome']
 const alt=['LGA1700','8 GB DDR4','256 GB SATA','350 W · ATX','OS x86','LAN 1.0 + Word 2016']
 let d,view,chosen=-1,msg='',wrong=false
 const stage=()=>d.done?5:d.kit<6?0:!d.boot?1:d.cmd<4?2:d.cmd<10?3:4
 const station=()=>Math.min(2,stage())
 const fresh=()=>({kit:0,esd:0,placed:[],boot:false,cmd:0,done:false})
 const btn=(action,label,cls='',extra='')=>`<button type="button" data-pc="${action}" class="${cls}" ${extra}>${label}</button>`
 function card(){
 const p=state.pc01
 return btn('open',`<small>C01 &nbsp; / &nbsp; SIMULATOR</small><strong>Bina PC dalam 3D</strong><span>${p?.done?'Lihat rekod':p?'Sambung simulasi':'Masuk makmal'} &nbsp; →</span>`,'pc-promo')
 }
 const notice=()=>`<div role="status" id="pcNote" class="${wrong?'bad':''}">${esc(msg)}</div>`
 function say(t,bad=true){msg=t;wrong=bad;const n=$('pcNote');if(n){n.textContent=t;n.className=bad?'bad':'';n.scrollIntoView({block:'nearest'})}}
 function room(){
 const n=station()
 return `<div class="pc-room">${stations.map((t,i)=>btn('room'+i,`<i>${i===n?'＋':i<n?'✓':i+1}</i><span>${t}</span>`,i===n?'here':'')).join('')}</div>
 <div class="pc-guide"><div><small>${stage()===5?'SELESAI':'TUGAS SEKARANG'}</small><h2>${['Semak spesifikasi pesanan','Pasang PC dan uji POST','Pasang OS daripada USB','Pulihkan LAN dan uji aplikasi','Lengkapkan rekod PC-01','Rekod pemasangan PC-01'][stage()]}</h2></div>${btn('room'+n,stations[n]+' →','go')}</div><div class="quick-fit"><strong>Latihan bebas</strong>${btn('practiceESD','Klip ESD')}${[0,1,6,5].map(i=>btn('quick'+i,['CPU','RAM','','','','ATX 24-pin','ATX12V'][i])).join('')}${btn('practiceOS','Windows 10 / 11')}</div><div class="fault-box">${btn('fault','Troubleshooting · 4 kes →')}</div>${notice()}`
 }
 const faults=[
 [1,'POST terhenti · DRAM','Lampu DRAM menyala. Tiada modul memori dikesan.','RAM diperlukan semasa POST. Pasang modul serasi di DDR5_A dan pastikan klip terkunci.'],
 [6,'Kipas hidup, CPU gagal bermula','PSU dan ATX 24-pin dipasang tetapi CPU tiada bekalan kuasa.','Sambung EPS 8-pin di bahagian atas motherboard.'],
 [2,'No bootable device','UEFI tidak mengesan drive sistem. Dalam kes ini SSD telah dikeluarkan.','Pasang semula SSD sistem yang mengandungi OS. Semak drive dan turutan boot.'],
 [3,'Penyejukan CPU tidak lengkap','Pemeriksaan sebelum kuasa dihidupkan mendapati permukaan CPU terdedah.','Semak thermal paste, pasang cooler dan sambung CPU_FAN sebelum menghidupkan PC.']]
 let fault=-1,fixed=false
 function faultModel(){return {placed:parts.map((_,i)=>i).filter(i=>fixed||i!==faults[fault][0]),locked:true,clip:true,screw:true,fan:true}}
 function diagnose(){
 const [id,title,symptom,solution]=faults[fault]
 return `<div class="pc-build">${viewer("",true)}<div><small>DIAGNOSIS · KES ${fault+1} / 4</small><h2>${fixed?'✓ Punca dikenal pasti':title}</h2><p>${fixed?solution:symptom}</p>
 ${fixed?btn('nextcase',fault===3?'Selesai':'Kes seterusnya →','go'):`<p>Pilih komponen yang hilang pada model. Kuasa telah diputuskan.</p><div class="pc-tray">${[1,6,2,3].map(k=>btn('fix'+k,parts[k])).join('')}</div>${notice()}`}</div></div>`
 }
 function rack(){
 const i=d.kit
 return `<div class="pc-split"><section><small>PESANAN &nbsp; / &nbsp; PC-01</small><h2>Spesifikasi makmal</h2>${spec.map((t,k)=>`<div class="spec ${k===i?'now':''}">${k<i?'✓':k+1} &nbsp; ${t}</div>`).join('')}</section>
 <section><small>PILIH ITEM &nbsp; ${i+1} / 6</small><h2>${['CPU','RAM','Storage','PSU','Installer','Pakej software'][i]}</h2>
 ${[0,1].map(k=>{const ok=k===[1,0,0,1,0,1][i];return btn(ok?'right':'wrong',(k?'B':'A')+' &nbsp; · &nbsp; '+(ok?spec[i]:alt[i]),'pick')}).join('')}${notice()}</section></div>`
 }
 let stopOrbit,solo=-1
 function viewer(cells='',power=false){
 const title=solo===-1||solo===8?'B850M FORCE WIFI6E V2':parts[solo]
 return `<div class="pc-view"><div class="pc-glass"><strong>${title}</strong><small>3D · 360°</small></div>
 <div class="pc-stage"><canvas aria-label="Model 3D ${title}"></canvas>${cells}</div>
 <div class="pc-camera">${solo===-1&&!power&&fault<0?'<button data-camera="board" aria-pressed="false" title="Zum motherboard">Papan</button>'+(cells?'<button data-camera="marks" aria-pressed="false" title="Sorok atau tunjuk nombor">Label</button>':''):''}${[['left','↶','Pusing kiri'],['right','↷','Pusing kanan'],['out','−','Zum keluar'],['zoom','+','Zum masuk'],['home','◎','Pandangan asal'],['full','⛶','Skrin penuh']].map(([id,s,t])=>`<button type="button" data-camera="${id}" title="${t}" aria-label="${t}">${s}</button>`).join('')}</div>
 </div>`
 }
 function pending(){
 if(d.placed.includes(0)&&!d.locked)return 'lock'
 if(d.placed.includes(1)&&!d.clip)return 'clip'
 if(d.placed.includes(2)&&!d.screw)return 'screw'
 if(d.placed.includes(3)&&!d.fan)return 'fan'
 return ''
 }
 const guidance={
 lever:['Buka lever untuk mengangkat bingkai socket.','Buka lever'],
 align:['Padankan segi tiga emas pada CPU dengan bucu bertanda pada socket ini.','Kiri atas','Kanan bawah'],
 lock:['Pastikan CPU duduk rata. Turunkan bingkai dan kunci lever.','Kunci CPU'],
 notch:['Perhatikan takuk pada RAM. Pilih orientasi yang sepadan dengan kunci slot DDR5_A.','B','A'],
 clip:['Pastikan kedua-dua hujung RAM duduk rata. Semak klip pengunci.','Kunci klip'],
 screw:['Turunkan SSD ke standoff 2280. Kunci tanpa mengetatkan skru berlebihan.','Kunci skru M.2'],
 paste:['Permukaan cooler latihan bersih dan tiada pes. Ikut sukatan pengeluar.','Sapukan pes'],
 fan:['Cooler dipasang. Pilih header untuk kipas CPU.','CPU_FAN','RGB 12V']
 }
 function promptStep(step){
 const [desc,ok,bad]=guidance[step]
 const diagram=step==='notch'?'<div class="ram-demo"><span>Slot DDR5_A</span><i></i><span>A</span><i></i><span>B</span><i></i></div>':''
 const options=[btn(step,ok,'go')]
 if(bad)options.splice(step==='align'?1:0,0,btn('miss'+step,bad,'go'))
 return `<div class="guide-text">${desc}${diagram}<div class="fit-actions">${options.join('')}</div></div>`
 }
 function board(){
 const has=i=>d.placed.includes(i)
 const cells=targets.map((t,i)=>{
 if(pending()||i===3&&!has(0)||i===0&&has(0)||has(i)||solo>=0||d.esd<2)return ''
 return btn('slot'+i,i+1,'mount',`aria-label="${t}" title="${t}"`)
 }).join('')
 const step=pending()||(chosen===3&&has(0)&&!d.paste?'paste':'')
 return `<div class="pc-build"><div>${viewer(cells)}
 <div class="cam-note">Seret untuk pusing · Cubit atau skrol untuk zum</div>
 <label class="inspect">Periksa <select id="inspect">${['PC-01 · Pemasangan',...parts,'Motherboard'].map((name,i)=>`<option value="${i-1}" ${solo===i-1?'selected':''}>${name}</option>`).join('')}</select></label>
 ${solo>=0?btn('return3d','← Kembali ke pemasangan','go'):''}</div>
 <div><small>CASING TERBUKA &nbsp; · &nbsp; AC DICABUT</small>
 ${d.esd<2?`<h2>Persediaan meja</h2><p>Motherboard sudah dipasang. Semak bekalan kuasa dan ESD sebelum menyentuh komponen.</p>${btn('safe',d.esd?'Pakai gelang dan pasang klip ESD':'Sahkan suis OFF dan kabel AC dicabut','go')}`:
 `<h2>Pasang komponen · ${d.placed.length}/8</h2>
 <div class="pc-help">${step?promptStep(step):chosen<0?'Pilih komponen dan ketik lokasi pemasangan pada model.':hint[chosen]}
 ${chosen>=0&&!step?btn('where','Petunjuk lokasi',''):''}</div>
 ${notice()} <div class="pc-tray">${parts.map((t,i)=>btn('part'+i,has(i)?'✓ '+t:t,'part',`draggable="true" aria-pressed="${chosen===i}" ${has(i)?'disabled':''}`)).join('')}</div>
${btn('post',d.placed.length===8?'Sambung AC & tekan Power':'Semak sebelum POST','go')}`}
 </div></div>`
 }
 dlg.addEventListener('change',e=>{if(e.target.id==='inspect'){solo=Number(e.target.value);draw()}})
 function launchSetup(quick){
 const w=quick?{}:(d.windows??={})
 const back=()=>{view=false;msg='';draw()}
 softwareLab(dlg,w,()=>{if(!quick){d.cmd=w.osDone?4:0;state.pc01=d;save()}},back,()=>{if(quick)return back();d.cmd=10;view=true;update()},quick)
 }
  const records=()=>[['Hardware','AM5 / DDR5 16 GB / NVMe 512 GB / 650 W','AM5 / DDR5 8 GB / SATA 256 GB / 650 W'],['OS & ujian',(d.windows?.os?'Windows '+d.windows.os+' Pro · ':'')+'x64 · POST dan boot OK','x86 · boot gagal'],['Aplikasi',d.windows?.os?'Word 2019 + Chrome · diuji':'Editor 4.0 · fail diuji','Editor 3.0 · belum diuji'],['Driver','LAN 2.1 · OK','Ethernet · driver tiada']]
 function report(){
 return `<div class="pc-record"><small>PC-01 &nbsp; / &nbsp; ${d.done?'SIMULASI SELESAI':'C01-W05'}</small><h2>Rekod pemasangan</h2>
 ${d.done?`<p>5/5 aktiviti simulasi selesai · ${esc(d.date)}</p>${records().map(([k,t])=>`<p><small>${k}</small><br>${t}</p>`).join('')}${btn('download','Muat turun rekod (.txt)','go')}`:
 `<form id="pcRecord">${records().map(([k,t,a],i)=>`<label>${k}<select required><option value="">Pilih hasil kerja</option>${(i%2?[t,a]:[a,t]).map(v=>`<option value="${v===t?1:0}">${v}</option>`).join('')}</select></label>`).join('')}<button class="go">Sahkan rekod</button></form>${notice()}`}
 <p>Latihan kendiri. Pengajar perlu menyemak pemasangan sebenar.</p></div>`
 }
 function draw(){
 stopOrbit?.()
 const n=stage()
 dlg.innerHTML=`<div class="pc-shell"><div class="pc-bar">${btn(view?'lobby':'close',view?'‹ Makmal':'‹ Lab')}<strong>C01 &nbsp; / &nbsp; PC Lab</strong>${btn('close','Tutup ×')}</div>
 <div class="pc-steps">${names.map((t,i)=>`<span class="${i<n?'past':i===n?'pc-current':''}">${i<n?'✓':'W0'+(i+1)} <b>${t}</b></span>`).join('')}</div>
 ${fault>=0?diagnose():view?[rack,board,room,room,report,report][n]():room()}
 <div class="pc-end"><span>J619-003-3:2023 &nbsp; · &nbsp; ${n===5?'5/5':'C01-W0'+(n+1)}</span>${btn('reset','Mula semula')}</div></div>`
 const host=dlg.querySelector('.pc-view')
 if(host)stopOrbit=pcOrbit(host,fault>=0?faultModel():d,solo,false,fault<0&&solo<0?(pending()||chosen):null)
 dlg.scrollTop=0
 }
 function update(t=''){state.pc01=d;save();msg=t;wrong=false;chosen=-1;draw()}
 function place(i){
 if(d.esd<2)return say('Selesaikan semakan kuasa dan ESD dahulu.')
 if(pending())return say(guidance[pending()][0])
 if(chosen<0)return say('Pilih komponen dahulu.')
 
 
 if(i===3&&chosen===3&&(!d.locked||!d.paste))return say('Kunci CPU dan sapukan thermal paste dahulu.')
 if(chosen!==i)return say('Lokasi tak sepadan. '+hint[chosen])
 if(i>=5&&i<=6&&!d.placed.includes(4))return say('Pasang PSU dahulu.')
 if([0,1,5,6].includes(i)){
  stopOrbit?.()
  return fitBench.open(dlg,i,()=>{
   if(i===0)d.locked=d.aligned=d.lever=true
   if(i===1)d.notch=d.clip=true
   if(!d.placed.includes(i))d.placed.push(i)
   update(parts[i]+' dipasang dan dikunci.')
  },()=>{chosen=-1;draw()},false)
 }
 if(!d.placed.includes(i))d.placed.push(i)
 update(parts[i]+' dipasang. '+(i===0?'Kunci bingkai socket dahulu.':''))
 }
 document.addEventListener('click',e=>{
 const a=e.target.closest('[data-pc]')?.dataset.pc
 if(!a)return
 if(a==='open'){fault=-1;solo=-1;d=state.pc01||fresh();if(!d.hardware18){d.clip=d.placed.includes(1);d.screw=d.placed.includes(2);d.fan=d.placed.includes(3);d.hardware18=true}
 if(d.placed.includes(0)&&d.lever===undefined){d.locked=d.lever=d.aligned=true;if(d.placed.includes(3))d.paste=true}
 view=false;chosen=-1;msg='';draw();dlg.showModal();return}
 if(a==='close')return dlg.close()
 if(a==='lobby'){fault=-1;solo=-1;view=false;msg='';chosen=-1;return draw()}
 if(a==='reset'){if(confirm('Mulakan semula simulator C01? Rekod simulasi ini akan dipadam.')){fault=-1;solo=-1;d={...fresh(),hardware18:true};view=false;update()}return}
 if(a.startsWith('room')){
 if(+a[4]!==station())return say('Stesen semasa ialah '+stations[station()]+'.')
 if(station()===2&&stage()<4)return launchSetup(false)
 view=true;msg=''
 const scene=dlg.querySelector('.pc-room')
 if(scene&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const n=station()
   draw()
   const overlay=document.createElement('div')
   overlay.className='zoomScene'
   overlay.append(scene)
   overlay.inert=true
   dlg.append(overlay)
   scene.animate([{transform:'scale(1)'},{transform:'scale(2.4)'}],{duration:460,easing:'ease-in-out'});scene.style.transformOrigin=['14% 52%','50% 52%','85% 52%'][n]
   overlay.animate([{opacity:1,offset:0},{opacity:1,offset:.5},{opacity:0,offset:1}],460).finished.then(()=>overlay.remove())
   return
 }
 return draw()
 }
 if(a.startsWith('quick')){stopOrbit?.();return fitBench.open(dlg,+a[5],draw,draw,true)}
 if(a==='practiceESD')return handsLab(dlg,draw,draw,false,true)
 if(a==='practiceOS')return launchSetup(true)
 if(a==='fault'){fault=0;fixed=false;view=true;msg='';solo=-1;return draw()}
 if(a.startsWith('fix')){
 if(+a[3]!==faults[fault][0])return say('Cuba lagi. Bandingkan model dengan simptom.')
 fixed=true;return draw()
 }
 if(a==='nextcase'){fixed=false;msg='';if(++fault===4){fault=-1;view=false}return draw()}
 if(a==='wrong')return say('Semak pesanan. Spesifikasi yang diperlukan ialah '+spec[d.kit]+'.')
 if(a==='right'){d.kit++;if(d.kit===6)view=false;return update()}
 if(a==='safe'){
 if(!d.esd){d.esd=1;return update()}
 stopOrbit?.();return handsLab(dlg,()=>{d.esd=2;update('Gelang ESD diuji dan klip disambungkan.')},draw,false,true)
 }
 if(a==='return3d'){solo=-1;return draw()}
 if(a==='where')return say(chosen===3&&!d.placed.includes(0)?'Pasang CPU dahulu.':'Cari '+targets[chosen]+' · lokasi '+(chosen+1),false)
 if(a.startsWith('miss'))return say(({missalign:'Tanda socket ada di kiri atas. Jangan paksa CPU masuk.',missnotch:'Takuk A tidak sejajar dengan kunci slot. Bandingkan kedudukan garis kuning.',missfan:'Header RGB untuk pencahayaan. Cari header kawalan kipas CPU.'})[a])
 if(Object.hasOwn(guidance,a)){
 if(a==='clip'||a==='screw'||a==='fan'||a==='lock')chosen=-1
 d[a==='align'?'aligned':a==='lock'?'locked':a]=true
 state.pc01=d;save();msg='';solo=-1;return draw()
 }
 if(a.startsWith('part')){if(pending())return say(guidance[pending()][0]);solo=-1;chosen=+a[4];msg='';return draw()}
 if(a.startsWith('slot'))return place(+a[4])
 if(a==='continue'){view=false;return update('POST berjaya. Pilih stesen Windows.')}
 if(a==='post'){
 if(pending())return say(guidance[pending()][0])
 const i=parts.findIndex((_,k)=>!d.placed.includes(k))
 if(i>=0)return say((['CPU tiada. POST akan gagal.','Tanpa RAM, POST gagal.','SSD tiada. Tiada drive sasaran untuk OS.','Risiko suhu CPU tinggi. Pasang cooler dan sambungkan CPU_FAN.','PSU belum dipasang.','ATX 24-pin tiada. Motherboard belum menerima kuasa.','CPU tidak mendapat kuasa. Sambung EPS 8-pin.','Sambung monitor dan USB dahulu.'])[i])
 if(!d.locked)return say('Kunci CPU dahulu.')
 solo=-1;stopOrbit?.()
 d.boot=true;state.pc01=d;save();chosen=-1
 dlg.querySelector('.pc-build').outerHTML='<div class="pc-build">'+viewer("",true)+'<div class="pc-console pc-post"><small>POWER-ON SELF-TEST &nbsp; / &nbsp; PC-01</small><h2>POST berjaya</h2>'+['CPU · AM5 + CPU_FAN','RAM · DDR5 16 GB','NVMe · 512 GB','Monitor · Keyboard · Mouse'].map((v,i)=>'<p style="animation-delay:'+i*.2+'s">✓ &nbsp; '+v+'</p>').join('')+'<p>SSD kosong. Pasang OS daripada media USB.</p>'+btn('continue','Kembali ke makmal →','go')+'</div></div>'
 stopOrbit=pcOrbit(dlg.querySelector('.pc-view'),d,-1,true)
 dlg.scrollTop=0;return
 }
 if(a==='download'){
 const text=['PPLReady · Rekod simulasi C01 · PC-01',d.date,...records().map(([k,t])=>k+' — '+t),...(d.windows?.tests||[]).map(t=>'Lulus · '+t),'Latihan kendiri sahaja. Tiada pengesahan kompetensi.'].join('\n')
 const el=document.createElement('a');el.download='C01-PC01.txt';el.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));el.click();setTimeout(()=>URL.revokeObjectURL(el.href),2000)
 }
 })
 dlg.addEventListener('submit',e=>{
 e.preventDefault()
 if(e.target.id!=='pcRecord')return;{
 const bad=[...dlg.querySelectorAll('select')].findIndex(el=>el.value!=='1')
 if(bad>=0)return say('Semak semula bahagian '+records()[bad][0]+'.')
 d.done=true;d.date=new Date().toLocaleDateString('ms-MY');update()
 }
 })
 dlg.addEventListener('dragstart',e=>{if(e.target.matches('.part:enabled')){chosen=+e.target.dataset.pc[4];e.dataTransfer.setData('text/plain',String(chosen))}else e.preventDefault()})
 dlg.addEventListener('dragover',e=>{if(e.target.closest('.mount'))e.preventDefault()})
 dlg.addEventListener('drop',e=>{e.preventDefault();const t=e.target.closest('.mount:enabled');if(t){const id=+t.dataset.pc[4];draw();place(id)}})
 dlg.addEventListener('close',()=>{stopOrbit?.();const top=scrollY;render();scrollTo(0,top);document.querySelector('.pc-promo')?.focus({preventScroll:true})})
 return {card}
})()
