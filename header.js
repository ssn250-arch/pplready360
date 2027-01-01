const readyBrand=document.querySelector('.brand-link').innerHTML
function simHeader(back=''){
 return `<div class="pc-bar">${readyBrand}<strong>Simulator C01</strong><button type="button" data-pc="close" aria-label="Tutup simulator">×</button></div>${back?'<div class="sim-return">'+back+'</div>':''}`
}
function pageHeader(name,code){
 const module=name==='Ulang Kaji'&&MODS.find(m=>m[0]===code)
 const title=document.getElementById('section-title')
 title.textContent=module?module[0]+' · '+module[1]:name==='Dashboard'?'':name
 title.title=title.textContent
 document.getElementById('profile-open').hidden=name!=='Dashboard'
}
document.getElementById('profile-open').onclick=()=>{
 const panel=document.getElementById('progress-profile')
 panel.querySelector('output').textContent=state.attempts?state.best+'%':'—'
 panel.querySelector('b').textContent=state.attempts
 panel.showModal()
}
