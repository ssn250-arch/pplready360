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
