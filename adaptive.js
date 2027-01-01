(()=>{
 const root=document.documentElement, finder=$('finder'),input=$('find-text'),list=$('find-list')
 const get=(k)=>{try{return localStorage.getItem('pplready-'+k)}catch{return null}}
 const set=(k,v)=>{try{localStorage.setItem('pplready-'+k,v)}catch{}}
 function tint(){
   const level=Number($('tint').value)
   root.style.setProperty('--glass-opacity',1-level*.0036)
   root.style.setProperty('--dock-opacity',1-Math.sqrt(level/100)*.79)
   $('tint-value').textContent=level+'%'
   $('tint').setAttribute('aria-valuetext',level+' peratus')
 }
 $('tint').value=get('tint')??40
 tint()
 $('tint').addEventListener('input',()=>{tint();set('tint',$('tint').value)})
 const rail=$('rail-switch')
 function resizeRail(){
   const compact=get('rail')==='compact'
   root.classList.toggle('compact',compact)
   rail.setAttribute('aria-expanded',String(!compact))
   rail.title=compact?'Luaskan sidebar':'Kecilkan sidebar'
   rail.setAttribute('aria-label',rail.title)
 }
 resizeRail()
 rail.addEventListener('click',()=>{
   const compact=!root.classList.contains('compact')
   root.classList.toggle('compact',compact);set('rail',compact?'compact':'full')
   rail.setAttribute('aria-expanded',String(!compact))
   rail.title=compact?'Luaskan sidebar':'Kecilkan sidebar'
   rail.setAttribute('aria-label',rail.title)
 })
 const links=navGroups.flatMap(([group,rows])=>rows.map(([name,k])=>({name,k,group,terms:name,open:()=>go(name)})))
 const modules=MODS.map(([code,name,sem,tag,cu,,,desc])=>({
   name:code+' · '+name,k:'book',group:'Semester '+sem+' · '+cu,
   terms:[code,name,tag,cu,desc,...REVISION[code].topics].join(' '),
   open:()=>{revSem=String(sem);revCode=code;studio.clear();go('Ulang Kaji')}
 }))
 let results=[]
 function showResults(){
   const q=input.value.trim().toLowerCase().split(/\s+/)
   results=[...links,...modules,...(q[0]?workSearch:[])].filter(r=>q.every(x=>r.terms.toLowerCase().includes(x)))
   list.innerHTML=results.map((r,i)=>'<button data-result="'+i+'">'+svgIcon(r.k)+'<span>'+esc(r.name)+'<small>'+esc(r.group)+'</small></span><span aria-hidden="true">›</span></button>').join('')||'<p role="status">Tiada padanan. Cuba kod seperti IKR3013 atau topik seperti DNS.</p>'
   list.scrollTop=0
 }
 function find(){
   if($('drawer').open||finder.open)return
   $('theme-picker').open=false
   input.value=''
   showResults()
   finder.showModal()
   input.focus()
 }
 function pick(i){
   const item=results[i]
   if(!item)return
   finder.close()
   item.open()
   app.focus({preventScroll:true})
 }
 $('find-open').addEventListener('click',find)
 input.addEventListener('input',showResults)
 list.addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.result)})
 finder.addEventListener('click',e=>{
   const rect=finder.getBoundingClientRect()
   if(e.target===finder&&(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom))finder.close()
 })
 document.addEventListener('keydown',e=>{
   if(document.querySelector('#pcSim[open]'))return
   if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();find()}
   if(!finder.open||e.isComposing)return
   if(e.target===input&&e.key==='Enter'){e.preventDefault();pick(0)}
   if(['ArrowDown','ArrowUp'].includes(e.key)){
     e.preventDefault()
     const at=e.target===input?-1:Number(e.target.dataset.result)
     const next=at+(e.key==='ArrowDown'?1:-1)
     if(next<0)input.focus()
     else list.children[next]?.focus()
   }
 })
 window.showPage=()=>{
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
     app.animate([{opacity:.7,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:180,easing:'ease-out'})
 }
})()
