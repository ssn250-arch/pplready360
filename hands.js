// First-person AM5 lesson. Attachment points are in socket image coordinates.
function handsLab(dlg,done,exit,practice,esdOnly=false){
 const keys=['esd','bond','unlock','raise','align','seat','cover','lock','done']
 const steps=[
 ['Sediakan meja ESD','Matikan PC dan cabut kabel AC. Tanggalkan jam dan barang kemas. Pakai gelang ESD berwayar dengan bahagian konduktif rapat pada kulit.','Pakai rapat pada kulit'],
 ['Gelang lulus. Klip di mana?','Casis ini disambung ke titik bumi bersama stesen ESD yang disahkan. Pilih permukaan yang memberi sentuhan elektrik terus.','Teruskan'],
 ['Lepaskan lever','Tekan lever sedikit ke bawah dan gerakkan ke sisi untuk melepasi cangkuk.','Lepaskan & angkat lever'],
 ['Angkat bingkai','Buka load plate dengan memegang tepinya. Elakkan sentuhan dengan pin socket.','Angkat bingkai'],
 ['Jajarkan CPU','Padankan tanda ▲ emas pada CPU dengan tanda di kiri atas socket. Pegang pada tepi.','Semak orientasi'],
 ['Letakkan CPU','Turunkan CPU rata ke dalam socket tanpa menekan. Seret ke tengah atau gunakan butang di bawah.','Turunkan CPU'],
 ['Tutup bingkai','Semak keempat-empat bucu rata. Turunkan load plate dengan perlahan.','Turunkan bingkai'],
 ['Kunci lever','Turunkan lever dan selitkan di bawah cangkuk. Jangan tekan permukaan CPU.','Kunci lever'],
 ['CPU terkunci','Periksa semula bingkai dan cangkuk. Cooler perlu dipasang sebelum kuasa dihidupkan.',practice?'Kembali ke makmal':'Simpan pemasangan']
 ]
 let i=practice||esdOnly?0:2,latched=false,tested=false,angle=90,busy=false,drag=null,heldY=676
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
 const hand='assets/fit/hands.webp'
 dlg.innerHTML=`<div class="pc-shell"><div class="pc-bar"><button id="handBack">‹ Kembali</button><strong>C01 · ${esdOnly?"ESD":"Socket AM5"}</strong><small>PC-01</small></div>
 <div class="fit-layout pov"><div class="pov-mat" style="--hand:url(${hand})">
  <div class="clip-scene" hidden>
 <svg viewBox="0 0 600 550" role="img" aria-label="Bahagian belakang casis. Titik B ialah bibir logam tanpa cat yang dibonding ke stesen ESD.">
 <defs>
 <linearGradient id="rail"><stop stop-color="#5a6570"/><stop offset=".12" stop-color="#fff"/><stop offset=".25" stop-color="#a3b1ba"/><stop offset=".78" stop-color="#cbd1d7"/><stop offset=".9" stop-color="#707980"/><stop offset="1" stop-color="#eef4f7"/></linearGradient>
 <linearGradient id="steel" x2="0" y2="1"><stop stop-color="#fafbff"/><stop offset=".24" stop-color="#8d9aa3"/><stop offset=".65" stop-color="#e7edef"/><stop offset="1" stop-color="#586472"/></linearGradient>
 <linearGradient id="boot" x2="0" y2="1"><stop stop-color="#07101e"/><stop offset=".32" stop-color="#384552"/><stop offset=".7" stop-color="#080e14"/><stop offset="1" stop-color="#18202a"/></linearGradient>
 <pattern id="vent" width="17" height="20" patternUnits="userSpaceOnUse"><path d="M1 5L8 1 16 5V14L8 19 1 14Z" fill="#070d13" stroke="#42484d"/></pattern>
 </defs>
 <rect x="-8" y="16" width="334" height="539" rx="15" fill="#22282e" stroke="#0c1116" stroke-width="8"/>
 <rect x="12" y="30" width="283" height="506" rx="10" fill="#343d45" stroke="#687581" stroke-width="2"/>
 <circle cx="153" cy="169" r="125" fill="#10181f" stroke="#535e68" stroke-width="5"/>
 <circle cx="153" cy="169" r="120" fill="url(#vent)"/>
 <circle cx="153" cy="169" r="44" fill="#191e22" stroke="#303b47" stroke-width="5"/>
 <path d="M45 65h12m-6 -6v12M249 65h12m-6 -6v12M45 273h12m-6 -6v12M249 273h12m-6 -6v12" stroke="#828b91" stroke-width="4"/>
 <rect x="40" y="324" width="228" height="182" rx="11" fill="#101417" stroke="#515963" stroke-width="5"/>
 <path d="M62 353H245M62 382H245M62 411H245M62 440H245M62 469H245" stroke="#303841" stroke-width="18"/>
 <path d="M62 349H245M62 378H245M62 407H245M62 436H245M62 465H245" stroke="#62696c" stroke-width="2"/>
 <rect x="309" y="22" width="37" height="528" fill="url(#rail)"/>
 <rect x="309" y="22" width="37" height="140" fill="#1d242c" stroke="#454f57"/>
 <rect x="297" y="390" width="61" height="104" rx="10" fill="url(#boot)" stroke="#0a131e" stroke-width="5"/>
 <circle cx="327" cy="209" r="9" fill="#0c1921" stroke="#f2f2ef" stroke-width="2"/>
 <circle cx="327" cy="348" r="9" fill="#0c1921" stroke="#f2f2ef" stroke-width="2"/>
 <g class="clip-assembly">
 <path d="M531 272 Q561 274 548 326 C534 392 484 414 493 561" fill="none" stroke="#070c12" stroke-width="12"/>
 <path d="M531 270 Q561 272 548 324 C534 390 484 412 493 561" fill="none" stroke="#485560" stroke-width="3"/>
 <path d="M321 268L324 259L393 245L442 259L441 278L388 261L353 265L347 270L341 265L335 270L330 266Z" fill="url(#steel)" stroke="#364754"/>
 <path d="M319 274L329 277L335 272L341 277L347 272L354 277L391 271L437 246L446 268L394 295L324 284Z" fill="url(#steel)" stroke="#42525f"/>
 <path d="M402 242Q446 232 486 250L529 253Q544 271 529 289L469 292L415 306L405 286L429 270L397 265Z" fill="url(#boot)" stroke="#0f1721" stroke-width="3"/>
 <circle cx="390" cy="269" r="14" fill="url(#steel)" stroke="#535963" stroke-width="2"/><circle cx="390" cy="269" r="7" fill="#465260"/>
 <path d="M500 255V287M509 255V287M518 255V287" stroke="#070b10" stroke-width="4"/>
 </g>
 </svg>
 <button data-metal="A" aria-label="A panel bercat">A</button><button data-metal="B" aria-label="B logam tanpa cat">B</button><button data-metal="C" aria-label="C plastik">C</button>
 <div class="clip-ok">✓ &nbsp; Logam tanpa cat</div>
 </div>
<div class="strap-meter" hidden><b>WRIST STRAP</b><span>TEST</span></div><div class="pov-label">ESD &nbsp; / &nbsp; <span id="bondState">OFF</span></div>
 <div class="pov-board" style="background-image:url(assets/fit/socket.webp)">
 <div class="pin-one"></div><div class="pov-plate"></div><div class="pov-hook"></div><div class="pov-arm"></div>
 <div class="pov-cpu"><img alt="CPU AM5" draggable="false" src="assets/fit/cpu.webp"></div>
 <div class="pov-hand grab"></div><div class="pov-hand point"></div>
 </div>
 <div class="pov-bond">⏚ &nbsp; ESD</div>
 </div><section><small id="povStep"></small><h2 id="povTitle"></h2><p id="povMsg"></p><div class="fit-actions2" id="povActions"></div><div class="fit-alert" role="status" id="povNote"></div>
 <div class="fit-caption">SIMULASI · KUASA DIPUTUSKAN</div></section></div></div>`
 dlg.scrollTop=0
 const el=s=>dlg.querySelector(s),mat=el('.pov-mat'),cpu=el('.pov-cpu'),plate=el('.pov-plate'),arm=el('.pov-arm'),pointer=el('.point'),grab=el('.grab'),note=el('#povNote')
 el('#handBack').onclick=exit
 const clip=el('.clip-scene'),meter=el('.strap-meter')
 meter.onclick=()=>{if(i===0&&tested)advance()}
 function connect(k){
 if(i!==1||latched)return
 if(k!=='B'){note.textContent=k==='A'?'Cat boleh menghalang sentuhan elektrik. Cari logam yang terdedah.':'Plastik ialah penebat. Klip tidak bersentuh dengan logam.';return}
 latched=true;paint()
 }
 clip.querySelectorAll('button').forEach(b=>b.onclick=()=>connect(b.dataset.metal))
 function pos(obj,x,y){obj.style.left=x/10+'%';obj.style.top=y/8.8+'%'}
 function carry(x,y){pos(cpu,x,y);pos(grab,x,y)}
 function rig(t){
 const a=t*1.52,side=Math.min(1,t*8)*42
 arm.style.transform='rotateZ('+(-side/7)+'deg) rotateX('+(-a)+'rad)'
 pointer.style.width=Math.max(74,(1510-88-384*Math.cos(a))*.077)+'%'
 pos(pointer,729+side*Math.cos(a),88+384*Math.cos(a))
 }
 function paint(){
 const [title,msg,action]=steps[i]
 el('#povTitle').textContent=title;el('#povMsg').textContent=msg;note.textContent=''
 el('#povStep').textContent=i===8?'✓ SELESAI':i<2?'PERSEDIAAN ESD · '+(i+1)+' / 2':'CPU · '+(i-1)+' / 6'
 meter.hidden=i!==0||!tested
 clip.hidden=i!==1
 clip.classList.toggle('latched',latched)
 el('#povActions').innerHTML=(i===4?'<button id="twist">↻ Pusing 90°</button>':'')+`<button class="go" data-hand="${keys[i]}">${action}</button>`+(i<2?'<button id="badEsd">'+(i?'Klip pada plastik':'Pakai di atas lengan baju')+'</button>':'')
 el('[data-hand]').onclick=advance
 if(i===0&&tested){
 el('#povTitle').textContent='Uji gelang dan kord'
 el('#povMsg').textContent='Sambung kord ke wrist strap tester. Dengan gelang masih dipakai, tekan TEST. Hanya teruskan jika PASS.'
 el('#povActions').innerHTML='<button class="go" data-hand="tester">Tekan TEST</button>'
 el('[data-hand]').onclick=advance
 }else if(i===1){
 if(!latched){
 el('#povActions').innerHTML=['A · Panel bercat','B · Tepi logam tanpa cat','C · Penutup plastik'].map((l,n)=>'<button data-spot="'+('ABC'[n])+'">'+l+'</button>').join('')
 el('#povActions').querySelectorAll('button').forEach(b=>b.onclick=()=>connect(b.dataset.spot))
 }else{
 el('#povTitle').textContent='Klip pada logam terdedah'
 el('#povMsg').textContent='Pastikan rahang klip mencengkam logam dengan kukuh. Casis yang dicabut daripada bekalan AC tidak semestinya dibumikan. Gunakan titik ESD yang disahkan oleh pengajar.'
 el('#badEsd').remove()
 }
 }else if(i===0)el('#badEsd').onclick=()=>note.textContent=i?'Plastik tidak memberikan sambungan bumi ESD.':'Kain menghalang sentuhan terus dengan kulit.'
 if(i===4)el('#twist').onclick=()=>{angle=(angle+90)%360;cpu.style.transform='translate(-50%,-50%) rotate('+angle+'deg)';note.textContent='Semak tanda segi tiga sekali lagi.'}
 mat.classList.toggle('checking',i<2)
 el('#bondState').textContent=i===0?(tested?'TEST':'OFF'):'PASS'
 el('.pov-bond').textContent=i>=2?'⏚  ESD':'AC · OFF'
 el('.pov-bond').classList.toggle('connected',i>=2)
 rig(i>=3&&i<8?1:0)
 plate.style.transform='rotateX('+(i>=4&&i<7?-86:0)+'deg)'
 pointer.style.opacity=i<4||i===7?1:0
 if(i<2)pos(pointer,480,i===0&&tested?148:-50)
 if(i===3){pointer.style.width="83%";pos(pointer,490,463)}
 grab.style.opacity=i===5?1:0
 cpu.style.visibility=i>=4?'visible':'hidden'
 cpu.style.pointerEvents=i===5?'auto':'none'
 cpu.style.transform='translate(-50%,-50%) rotate('+angle+'deg)'
 carry(500,i>=6?284:676)
 }
 function animate(duration,fn){
 return new Promise(resolve=>{
 const start=performance.now()
 function tick(t){
 if(!mat.isConnected||!dlg.open)return resolve()
 const r=reduce?1:Math.min(1,Math.max(0,(t-start)/duration))
 fn(r*r*(3-2*r))
 if(r<1)requestAnimationFrame(tick);else resolve()
 }
 requestAnimationFrame(tick)
 })
 }
 async function advance(){
 if(busy)return
 if(i===0&&!tested){tested=true;return paint()}
 if(i===1&&!latched)return
 if(i===8||i===1&&esdOnly)return done()
 if(i===4&&angle)return note.textContent='Orientasi CPU belum tepat. Pusing sehingga kedua-dua ▲ berada di kiri atas.'
 busy=true
 if(i===0&&tested){
 meter.querySelector('span').textContent='PASS'
 meter.classList.add('pass')
 el('#bondState').textContent='PASS'
 await animate(1050,()=>{})
 }
 if(i===2||i===7)await animate(1250,t=>rig(i===2?t:1-t))
 if(i===3||i===6){
 pointer.style.opacity=1
 await animate(1100,t=>{const a=i===3?t:1-t;plate.style.transform='rotateX('+(-86*a)+'deg)';pointer.style.width=(111-29*Math.cos(a*1.5))+"%";pos(pointer,490,90+375*Math.cos(a*1.5))})
 }
 if(i===5){
 const from=heldY;await animate(1350,t=>carry(500,from+(284-from)*t))
 await animate(680,t=>{pos(grab,500-t*300,284+t*230);grab.style.opacity=1-t})
 }
 if(!mat.isConnected||!dlg.open)return
 busy=false;i++;paint()
 }
 cpu.onpointerdown=e=>{if(i!==5||busy)return;drag=[e.clientX,e.clientY,el('.pov-board').clientWidth];cpu.setPointerCapture(e.pointerId)}
 cpu.onpointermove=e=>{if(!drag||busy)return;heldY=676+(e.clientY-drag[1])*1000/drag[2];carry(500+(e.clientX-drag[0])*1000/drag[2],heldY)}
 cpu.onpointerup=e=>{if(!drag||busy)return;const dx=Math.abs(e.clientX-drag[0])*1000/drag[2];drag=null
 if(dx<47&&Math.abs(heldY-284)<55)advance()
 else{heldY=676;carry(500,heldY);note.textContent='Jajarkan CPU di tengah socket. Jangan paksa.'}}
 cpu.onpointercancel=()=>{drag=null;heldY=676;carry(500,676)}
 arm.onclick=()=>{if(i===2||i===7)advance()}
 plate.onclick=()=>{if(i===3||i===6)advance()}
 paint()
}
