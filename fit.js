// Close-up fitting bench. All hit tests use the camera's 1000 x 880 plane.
const fitBench=(()=>{
 const models={
  0:['CPU · Socket AM5','socket','cpu',326,326,284,676],
  1:['RAM · DDR5','dimm','ram',760,190,553,225],
  5:['ATX_PWR1 · 24-pin','atxsocket','atx',660,110,257,644],
  6:['ATX12V · CPU 8-pin','epssocket','eps',344,172,257,630]
 }
 const urls={socket:'assets/fit/socket.webp',cpu:'assets/fit/cpu.webp',ram:'assets/fit/ram.webp',back:'assets/fit/back.webp',dimm:'assets/fit/dimm.webp',atxsocket:'assets/fit/atxsocket.webp',epssocket:'assets/fit/epssocket.webp',atx:'assets/fit/atx.webp',eps:'assets/fit/eps.webp'}
 const button=(id,t,cls='')=>`<button type="button" data-fit="${id}" class="${cls}">${t}</button>`
 function open(dlg,id,done,exit,practice){
 if(id===0)return handsLab(dlg,done,exit,practice)
  const [title,bg,piece,w,h,y,start]=models[id],ram=id===1,cpu=id===0,cable=id>=5
  let turn=cpu?90:180,phase=0,drag=null,armed=false
  const titleText=practice?'Latihan bebas':'Pemasangan PC-01'
  const steps=cpu?['Buka socket','Jajarkan CPU','Kunci CPU']:ram?['Pilih DIMM','Buka klip','Jajarkan RAM','Kunci RAM']:['Pilih kabel','Cantum plug','Jajarkan klip','Kunci plug']
  const move=steps.length-2
  const help=cpu?'Padankan ▲ emas dengan tanda di socket. Turunkan CPU rata tanpa menekan pin.':ram?'Pastikan takuk sebaris dengan kunci putih slot. Bahagian emas menghadap slot.':'Pastikan klip pengunci menghadap bonggol pada soket. Jangan paksa plug.'
  const fail=t=>{
   const n=dlg.querySelector('.fit-alert');n.textContent=t;n.classList.add('warn-fit')
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)n.animate([{transform:'translateX(-3px)'},{transform:'translateX(3px)'},{transform:'none'}],180)
  }
  function show(){
   drag=null;armed=false
   const end=phase===steps.length,seated=phase>move,held=phase===move
   const yNow=seated?y+(ram&&end?19:0):start
   let text,actions=''
   const tabs=steps.map((name,i)=>`<span class="${phase===i?'hot':phase>i?'ok':''}">${phase>i?'✓':i+1} ${name}</span>`).join('')
   if(end){
    text=cpu?'CPU duduk rata dan lever terkunci di bawah cangkuk.':ram?'Kedua-dua klip mengunci modul. Takuk dan kedudukan RAM sepadan.':'Tiada ruang antara plug dan soket. Klip mengait pada bonggol.'
    actions=button('done',practice?'Kembali ke makmal':'Simpan & kembali ke PC','go')+(practice?button('again','Cuba lagi'):'')
   }else if(held){
    text=help
    actions=button('turn',cpu?'↻ Pusing 90°':ram?'⇄ Balikkan RAM':'↻ Pusing 180°','go')+button('hint','Petunjuk')
   }else if(seated){
    text=cpu?'Semak CPU rata dalam socket. Turunkan bingkai, kemudian selitkan lever di bawah cangkuk.':ram?'Tekan kedua-dua hujung secara sekata sehingga klip mengunci.':'Tekan badan plug hingga rapat. Tarik perlahan pada badan plug untuk menyemak kunci.'
    actions=button('secure',cpu?'Turunkan bingkai':ram?'Tekan kedua-dua hujung':'Tekan hingga terkunci','go')
   }else if(cpu){
    text='Suis PSU OFF, AC dicabut dan ESD disemak. Lepaskan lever daripada cangkuk, kemudian angkat bingkai.'
    actions=button('unlock','Buka lever & bingkai','go')
   }else if(ram){
    text=phase?'Model ini menggunakan dua klip. Buka kedua-duanya sebelum memasukkan modul.':'Untuk PC-01, pasang satu modul pada DDR5_A, slot paling hampir dengan CPU.'
    actions=phase?button('left','Buka kiri')+button('right','Buka kanan'):['DDR5_A','DDR5_B'].map(v=>button(v,v)).join('')
   }else{
    text=phase?'Seret bahagian kanan ke kiri untuk mencantumkan plug. Ratakan kedua-dua bahagian.':'Pilih kabel PSU yang sesuai untuk '+(id===5?'kuasa utama motherboard.':'kuasa CPU. Perhatikan label CPU dan PCIe.')
    actions=phase?button('join',id===5?'Cantum 20 + 4':'Cantum 4 + 4','go'):button('eps','CPU / EPS 4+4')+button('pcie','PCIe 6+2')+button('atx','ATX 20+4')
   }
   const split=cable&&phase===1
   const field=ram&&!phase?`<div class="fit-dimms"><img src="${boardPhoto.src}" alt="Dua slot DDR5 di sebelah kanan socket AM5">${['DDR5_A','DDR5_B'].map(v=>button(v,v)).join('')}</div>`:
   `<div class="fit-field ${cable?'with-cable':''}" style="--bg:url(${urls[bg]});--imgw:${100000/w}%;--imgh:${88000/h}%;--w:${w/10}%;--h:${h/8.8}%;--ty:${y/8.8}%">
    ${cpu&&(phase===0||end)?'<div class="fit-frame"></div>':''}
    ${ram?'<i class="clip-l"></i><i class="clip-r"></i>':''}
    ${held?button('target','','fit-target'):''}
    ${split?`<div class="fit-couple" style="--cut:${id===5?72:50}%"><img alt="" src="${urls[piece]}"><img alt="" src="${urls[piece]}"></div>`:''}
    ${phase>=move||cpu||ram?`<button type="button" data-fit="piece" aria-label="Pegang ${title}" class="fit-piece ${held?'loose':''}" style="top:${yNow/8.8}%;--angle:${seated||!held?0:turn}deg" ${!held?'disabled':''}><img draggable="false" alt="" src="${urls[piece]}"></button>`:''}
    ${ram&&phase>0?`<div class="fit-rail ${end?"seated":""}"></div>`:""}
    ${!cable&&!phase&&!ram?'<span class="fit-chip">Lever terkunci</span>':''}
    ${cable&&!phase?'<span class="fit-chip">AC dicabut</span>':''}
    ${cable&&phase===1?'<span class="fit-chip">Semak garisan pemisah</span>':''}
    </div>`
   dlg.innerHTML=`<div class="pc-shell fit-shell"><div class="pc-bar">${button('exit','‹ Kembali')}<strong>C01 · W02</strong>${button('exit','Batal')}</div>
    <div class="fit-steps">${tabs}</div><div class="fit-layout">${field}
    <section><small>${titleText} &nbsp; / &nbsp; ${end?'SELESAI':(phase+1)+' DARI '+steps.length}</small>
    <h2>${title}</h2><p>${text}</p><div class="fit-actions2">${actions}</div>
    <div class="fit-alert" role="status">${held?'Seret komponen ke tempatnya atau ketik komponen, kemudian ketik sasaran.':end?'✓ Sambungan disemak.':''}</div>
    <div class="fit-caption">PC-01 &nbsp; / &nbsp; AC DICABUT · ESD</div></section></div></div>`
   dlg.scrollTop=0
   const fieldEl=dlg.querySelector('.fit-field'),part=dlg.querySelector('.fit-piece'),target=dlg.querySelector('.fit-target')
   const note=dlg.querySelector('.fit-alert')
   if(split){
    const pair=dlg.querySelector('.fit-couple')
    let startX
    pair.onpointerdown=e=>{startX=e.clientX;pair.setPointerCapture(e.pointerId)}
    pair.onpointermove=e=>{if(startX!=null)pair.style.setProperty('--shift',Math.max(0,10+100*(e.clientX-startX)/pair.clientWidth)+'%')}
    pair.onpointerup=e=>{
     if(startX-e.clientX>pair.clientWidth*.076){phase++;show()}
     else{pair.style.removeProperty('--shift');fail('Seret bahagian kanan ke kiri sehingga rapat.')}
     startX=null
    }
    pair.onpointercancel=()=>{startX=null;pair.style.removeProperty('--shift')}
   }
   const tell=t=>{note.classList.remove('warn-fit');note.textContent=t}
   const next=()=>{phase++;show()}
   if(ram&&phase>=2&&!end)fieldEl.classList.add('left-open','right-open')
   if(held){
    target.setAttribute('aria-label','Letak pada '+title)
    const orient=()=>{
     if(ram){
      part.querySelector('img').src=urls[turn?'back':'ram']
      part.style.transform='translate(-50%,-50%) scaleX('+(turn?-1:1)+')'
     }else {part.style.setProperty('--angle',turn+'deg');part.classList.toggle('inverted',turn===180)}
    }
    orient()
    const place=()=>{
     if(turn!==0)return fail(cpu?'▲ belum sepadan. Pusing CPU tanpa menekan socket.':ram?'Takuk tersasar. Balikkan modul dan jajarkan semula.':'Klip berada di sebelah yang salah. Pusing plug 180°.')
     next()
    }
    const arm=()=>{armed=true;fieldEl.classList.add('armed');tell('Ketik sasaran atau seret ke kedudukan yang betul.')}
    part.onpointerdown=e=>{
     if(!e.isPrimary||e.button!==0)return
     arm();const rect=fieldEl.getBoundingClientRect()
     drag={x:e.clientX,y:e.clientY,w:rect.width,h:rect.height,id:e.pointerId}
     part.setPointerCapture(e.pointerId);part.classList.add('moving')
    }
    part.onpointermove=e=>{
     if(!drag||drag.id!==e.pointerId)return
     drag.dx=(e.clientX-drag.x)*1000/drag.w;drag.dy=(e.clientY-drag.y)*880/drag.h
     part.style.left=(500+drag.dx)/10+'%';part.style.top=(start+drag.dy)/8.8+'%'
    }
    function release(e){
     if(!drag||drag.id!==e.pointerId)return
     const {dx=0,dy=0}=drag;drag=null;part.classList.remove('moving')
     part.style.left='50%';part.style.top=start/8.8+'%'
     if(e.type==='pointercancel'||Math.hypot(dx,dy)<12)return
     if(Math.abs(dx)>(ram?48:62)||Math.abs(start+dy-y)>66)return fail('Kedudukan tersasar. Jajarkan bahagian tengah komponen dengan sasaran.')
     place()
    }
    part.onpointerup=part.onpointercancel=release
    target.onclick=()=>armed?place():fail('Pilih komponen dahulu.')
   }
   dlg.querySelector('.fit-shell').onclick=e=>{
    const btn=e.target.closest('button[data-fit]');if(!btn)return
    const k=btn.dataset.fit
    if(k==='exit')return exit()
    if(k==='done')return done()
    if(k==='again'){phase=0;turn=cpu?90:180;return show()}
    if(k==='piece'&&held){armed=true;fieldEl.classList.add('armed');return}
    if(k==='target')return
    if(k==='turn'){
     turn=(turn+(cpu?90:180))%360;armed=true;fieldEl.classList.add('armed')
     if(ram){part.querySelector('img').src=urls[turn?'back':'ram'];part.style.transform='translate(-50%,-50%) scaleX('+(turn?-1:1)+')'}
     else {part.style.setProperty('--angle',turn+'deg');part.classList.toggle('inverted',turn===180)}
     return tell('Semak orientasi, kemudian seret atau ketik sasaran.')
    }
    if(k==='hint')return tell(cpu?'▲ perlu berada di kiri atas.':ram?'Kunci putih terletak sedikit ke kanan dari tengah.':'Klip dan bonggol kedua-duanya perlu di sebelah atas.')
    if(ram&&!phase&&k!=='DDR5_A')return fail('Itu DDR5_B. Tugasan ini meminta DDR5_A, slot di sebelah CPU.')
    if(cable&&!phase&&k!==(id===5?'atx':'eps'))return fail(k==='pcie'?'PCIe 6+2 untuk GPU. Jangan paksa ke soket CPU.':'Kabel tidak sepadan. Semak label dan bilangan pin.')
    if(k==='left'||k==='right'){
     btn.disabled=true;btn.textContent='✓ Terbuka';fieldEl.classList.add(k+'-open')
     if(!fieldEl.classList.contains('left-open')||!fieldEl.classList.contains('right-open'))return
    }
    if(k==='secure'&&cpu){fieldEl.insertAdjacentHTML('beforeend','<div class="fit-frame"></div>');btn.dataset.fit='lock';btn.textContent='Kunci lever';return}
    if(k==='secure'&&cable){btn.dataset.fit='verify';btn.textContent='Semak klip pengunci';tell('Pegang badan plug, bukan wayar.');return}
    next()
   }
  }
  show()
 }
 return {open}
})()
