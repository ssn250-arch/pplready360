(()=>{
 const mobile=matchMedia('(max-width:959px)')
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 const drawer=$('drawer'),dock=$('dock'),navigation=$('navigation')
 const workspace=navigation.parentElement,tools=$('drawer-tools')
 const actions=document.querySelector('.header-actions')
 const shortcuts=[['Dashboard','home','Home'],['Ulang Kaji','file','Ulang Kaji'],['Interactive Lab','game','Lab'],['Kuiz','check','Kuiz']]
 dock.innerHTML='<i aria-hidden="true"></i>'+shortcuts.map(([target,key,label])=>
   '<button data-page="'+target+'">'+svgIcon(key)+'<span>'+label+'</span></button>'
 ).join('')+'<button id="menu-toggle" aria-controls="drawer" aria-haspopup="dialog" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg><span>Menu</span></button>'
 const toggle=$('menu-toggle')
 // Keep the current page intact while previewing destinations.
 const tabs=Array.from(dock.querySelectorAll('button'))
 let tracking,blockUntil=0
 function preview(x){
   const {left,width}=tracking.box
   const slot=width/tabs.length
   const pos=Math.max(0,Math.min(tabs.length-1,(x-left)/slot-.5))
   tracking.index=Math.round(pos)
   dock.style.setProperty('--slide',pos)
   tabs.forEach((button,i)=>{
     const near=Math.max(0,1-Math.abs(pos-i))
     button.style.setProperty('--zoom',1+.24*near)
     button.toggleAttribute('data-near',tracking.index===i)
   })
   dock.classList.add('sliding')
 }
 function clearSlide(){
   if(!tracking)return
   clearTimeout(tracking.timer)
   tracking=null
   dock.classList.remove('sliding')
   dock.style.removeProperty('--slide')
   tabs.forEach(b=>{b.removeAttribute('data-near');b.style.removeProperty('--zoom')})
 }
 dock.addEventListener('pointerdown',e=>{
   const button=e.target.closest('button')
   if(!button||!e.isPrimary||e.button!==0||tracking)return
   blockUntil=0
   tracking={id:e.pointerId,x:e.clientX,box:dock.getBoundingClientRect()}
   button.setPointerCapture(e.pointerId)
   tracking.timer=setTimeout(()=>preview(e.clientX),155)
 })
 function outside(e){
   const b=tracking.box
   return e.clientY<b.top-45||e.clientY>b.bottom+36
 }
 function abortSlide(){
   if(!tracking)return
   blockUntil=performance.now()+550
   clearSlide()
 }
 dock.addEventListener('pointermove',e=>{
   if(!tracking||e.pointerId!==tracking.id)return
   if(outside(e))return abortSlide()
   if(Math.abs(e.clientX-tracking.x)<5&&!dock.classList.contains('sliding'))return
   clearTimeout(tracking.timer)
   preview(e.clientX)
 })
 dock.addEventListener('pointerup',e=>{
   if(!tracking||tracking.id!==e.pointerId)return
   if(outside(e))return abortSlide()
   if(!dock.classList.contains('sliding')&&Math.abs(e.clientX-tracking.x)<5)return clearSlide()
   preview(e.clientX)
   const target=tabs[tracking.index]
   abortSlide()
   if(target===toggle||!target.hasAttribute('aria-current'))target.click()
 })
 // A native click may still arrive at the original button after capture.
 dock.addEventListener('click',e=>{
   if(e.detail&&performance.now()<blockUntil){e.preventDefault();e.stopImmediatePropagation()}
 },true)
 for(const event of ['pointercancel','lostpointercapture'])
   dock.addEventListener(event,e=>{if(tracking?.id===e.pointerId)abortSlide()})
 dock.addEventListener('contextmenu',e=>e.preventDefault())
 window.addEventListener('blur',abortSlide)
 window.addEventListener('resize',abortSlide)
 window.syncDock=()=>{
   if(!mobile.matches)return
   const n=shortcuts.findIndex(([t])=>page===t)
   const index=n<0?4:n
   dock.style.setProperty('--tab',index)
   Array.from(dock.querySelectorAll('button')).forEach((b,i)=>{
     if(i===index)b.setAttribute('aria-current',i===4?'true':'page')
     else b.removeAttribute('aria-current')
   })
   const group=navGroups.find(([,items])=>items.some(([name])=>name===page))
   const category=group?group[0].toLowerCase().replace(/^.|\bppl\b/g,v=>v.toUpperCase()):'Utama'
   $('breadcrumb').textContent=category+'   /   '+page
   if(page==='Persijilan'){
     const subtitle=document.querySelector('.page-heading .small')
     if(subtitle)subtitle.textContent='Bandingkan peranan JTM dan JPK.'
   }
 }
 let closing
 function close(){
   clearTimeout(closing)
   drawer.classList.remove('leaving')
   if(drawer.open)drawer.close()
   toggle.setAttribute('aria-expanded','false')
   document.documentElement.classList.remove('menu-open')
 }
 window.closeDrawer=close
 function dismiss(){
   if(!drawer.open||drawer.classList.contains('leaving'))return
   if(reduced.matches)return close()
   drawer.classList.add('leaving')
   closing=setTimeout(close,190)
 }
 function layout(){
   close()
   if(mobile.matches)drawer.insertBefore(navigation,tools)
   else workspace.prepend(navigation)
   ;(mobile.matches?tools:actions).append($('install-app'),$('share-app'))
   if(mobile.matches)syncDock()
   else {$('breadcrumb').textContent='Ruang pembelajaran / '+page;if(page==='Persijilan')render()}
 }
 toggle.addEventListener('click',()=>{
   if(drawer.open)return
   $('theme-picker').open=false
   drawer.showModal()
   document.documentElement.classList.add('menu-open')
   toggle.setAttribute('aria-expanded','true')
   drawer.scrollTop=0
   const active=navigation.querySelector('[aria-current]')
   if(active&&active.getBoundingClientRect().bottom>drawer.clientHeight)
     active.scrollIntoView({block:'center'})
 })
 $('drawer-close').addEventListener('click',dismiss)
 drawer.addEventListener('cancel',e=>{e.preventDefault();dismiss()})
 drawer.addEventListener('click',e=>{
   if(e.target===drawer&&e.clientX>=drawer.getBoundingClientRect().right)dismiss()
 })
 tools.addEventListener('click',close)
 let touch
 drawer.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true})
 drawer.addEventListener('touchend',e=>{
   if(!touch)return
   const end=e.changedTouches[0],dx=touch.clientX-end.clientX,dy=Math.abs(end.clientY-touch.clientY)
   touch=null
   if(dx>55&&dx>dy*1.8)dismiss()
 },{passive:true})
 drawer.addEventListener('touchcancel',()=>{touch=null})
 mobile.addEventListener('change',layout)
 layout()
})()
