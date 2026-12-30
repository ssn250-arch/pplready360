// Run before first paint so saved preferences also apply on offline reload.
(() => {
 const key='pplready-theme'
 const labels={auto:'Auto',light:'Cerah',dark:'Gelap'}
 const root=document.documentElement
 const valid=v=>Object.keys(labels).includes(v)?v:'auto'
 let mode='auto',timer
 try{mode=valid(localStorage.getItem(key))}catch{}
 function update(){
   clearTimeout(timer)
   const now=new Date(),h=now.getHours()
   const actual=mode==='auto'?(h>=7&&h<19?'light':'dark'):mode
   root.dataset.theme=actual
   document.querySelector('meta[name="theme-color"]').content=actual==='dark'?'#101e2c':'#ffffff'
   if(mode==='auto'){
     const next=new Date(now)
     next.setHours(h<7?7:h<19?19:31,0,0,0)
     timer=setTimeout(update,Math.min(60000,Math.max(1,next-now)))
   }
   const menu=document.getElementById('theme-picker')
   if(!menu)return
   menu.querySelector('summary').setAttribute('aria-label','Mod paparan · '+labels[mode]+(mode==='auto'?' · '+labels[actual]:''))
   document.getElementById('mode-name').textContent=labels[mode]
   menu.querySelectorAll('[data-theme-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeChoice===mode)))
 }
 update()
 document.addEventListener('DOMContentLoaded',()=>{
   const menu=document.getElementById('theme-picker')
   function close(){menu.open=false;menu.querySelector('summary').focus({preventScroll:true})}
   menu.addEventListener('click',e=>{
     const b=e.target.closest('[data-theme-choice]')
     if(!b)return
     mode=b.dataset.themeChoice
     try{localStorage.setItem(key,mode)}catch{}
     update()
     close()
   })
   document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false})
   document.addEventListener('keydown',e=>{if(menu.open&&e.key==='Escape')close()})
   document.addEventListener('focusin',e=>{if(!menu.contains(e.target))menu.open=false})
   update()
 })
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null){mode=valid(e.newValue);update()}})
 window.addEventListener('pageshow',update)
 window.addEventListener('focus',update)
 document.addEventListener('visibilitychange',update)
})()
