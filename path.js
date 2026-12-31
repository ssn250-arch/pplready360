const route=[
 ['Kenali persijilan','Persijilan','award','Apakah perbezaan antara Sijil Teknologi JTM dengan SKM daripada JPK?','Terangkan peranan JTM dan JPK serta nama sijil masing-masing.'],
 ['Fahami NOSS dan CU','NOSS & CU','layers','Kenali enam Competency Unit (CU) dalam program anda.','Pilih satu CU dan terangkan kerja amali yang berkaitan.'],
 ['Ulang kaji modul','Ulang Kaji','book','Pilih semester dan baca nota satu modul.','Tutup nota. Boleh sebut kod modul dan terangkan satu topik?'],
 ['Cuba Interactive Lab','Interactive Lab','game','Pilih satu misi yang berkaitan dengan modul tadi.','Terangkan urutan kerja dan cara menyemak hasilnya.'],
 ['Ingat kod modul','Flashcards','cards','Cuba sebut nama modul sebelum membuka kad.','Boleh padankan kod dan nama modul tanpa melihat jawapan?'],
 ['Uji kefahaman','Kuiz','check','Jawab satu kuiz dan semak jawapan yang salah.','Terangkan sebab jawapan yang betul itu sesuai.'],
 ['Berlatih untuk viva','Viva PPL','mic','Jawab dengan suara sendiri sebelum menyemak contoh jawapan.','Boleh beri contoh daripada amali anda dan jelaskan hasilnya?'],
 ['Semak persediaan PPL','Checklist','list','Tandakan perkara yang anda boleh buat sendiri.','Semak bukti kerja dan ulang bahagian yang belum dikuasai.']
]
function completed(i){return (state.steps||[]).includes(i)}
function pending(){return route.findIndex((_,i)=>!completed(i))}
function pathList(){
const next=pending()
return `<div class="pathhead"><h2>Langkah ulang kaji</h2><span>${route.filter((_,i)=>completed(i)).length} / 8 selesai</span></div><div class="steps">${route.map(([name,page,key,desc],i)=>`<button class="step ${next===i?'current':''} ${completed(i)?'finished':''}" data-page="${page}"><b>${completed(i)?'✓':i+1}</b><span><strong>${name}</strong><small>${i===0?"Kenal pasti peranan JTM dan JPK.":desc}</small></span><i>›</i></button>`).join('')}</div>`
}
function dashboard(){
const n=pending(), end=n<0, [title,target,,intro]=end?['Ulang latihan viva','Viva PPL','','Semua langkah telah ditanda selesai. Cuba jawab soalan lain tanpa melihat nota.']:route[n]
const metrics=[['Kod modul diingati','Flashcards','cards',state.known.length,16],['Misi Lab selesai','Interactive Lab','game',labDone().length,64],['Skor kuiz terbaik','Kuiz','check',state.best,100],['Checklist PPL','Checklist','list',state.check.length,10]]
return `<div class="welcome"><h1>Persediaan PPL</h1><button data-page="Panduan">${svgIcon('compass')} Cara belajar</button></div>
<section class="focusbox"><div class="lesson"><div class="cap">${end?'Latihan tambahan':'Langkah '+(n+1)+' daripada 8'}</div><h2>${title}</h2><p>${intro}</p><button data-page="${target}">${end?'Cuba lagi':n===0?'Mula belajar':'Sambung belajar'} <span>→</span></button></div>
<div class="study-dial" aria-hidden="true"><svg viewBox="0 0 180 180"><defs><linearGradient id="meterGrad" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#59e8cf"/><stop offset="1" stop-color="#aef8ff"/></linearGradient></defs><circle cx="90" cy="90" r="76" fill="none" stroke="#e1ffff30" stroke-width="12" pathLength="80" stroke-dasharray="9.2 .8"/><circle cx="90" cy="90" r="76" fill="none" stroke="url(#meterGrad)" stroke-width="12" pathLength="80" stroke-dasharray="9.2 .8" style="clip-path:inset(0)" mask="url(#stepsMask)"/><mask id="stepsMask"><circle cx="90" cy="90" r="76" fill="none" stroke="white" stroke-width="16" pathLength="80" stroke-dasharray="${route.filter((_,i)=>completed(i)).length*10} 80"/></mask></svg><strong>${route.filter((_,i)=>completed(i)).length}<small>/8</small></strong><span>selesai</span></div></section>
<div class="panels"><section>${pathList()}</section><section><div class="pathhead"><h2>Kemajuan saya</h2></div><div class="metrics">${metrics.map(([t,p,k,x,y],i)=>`<button data-page="${p}"><span class="med">${svgIcon(k)}</span><span class="measure">${t}<strong>${i===2?(state.attempts?x+'%':'Belum dicuba'):x+'<small> / '+y+'</small>'}</strong>${bar(x,y)}</span></button>`).join('')}<p>Kemajuan disimpan dalam browser ini sahaja.</p></div><button class="noss" data-page="NOSS & CU">Kod NOSS · SKM Tahap 3<strong>J619-003-3:2023 →</strong>Computer Network Services</button></section></div>`
}
function selfCheck(){
const i=route.findIndex(r=>r[1]===page)
if(i<0)return ''
return `<section class="review"><strong>Semak diri · Langkah ${i+1} daripada 8</strong><p>${route[i][4]}</p><div class="row"><button class="primary" data-complete="${i}">${completed(i)?'Kembali ke dashboard':'Tandakan selesai & teruskan'} →</button><button data-page="Dashboard">Dashboard</button>${completed(i)?'<button data-undo="'+i+'">Tandakan untuk ulang kaji</button>':''}</div></section>`
}
document.addEventListener('click',e=>{
const el=e.target.closest('[data-complete],[data-undo]')
if(!el)return
if(el.hasAttribute('data-complete')&&completed(Number(el.dataset.complete))){go('Dashboard');return}
if(el.hasAttribute('data-undo')){state.steps=state.steps.filter(x=>x!==Number(el.dataset.undo));save();go('Dashboard');return}
const i=Number(el.dataset.complete)
state.steps=[...new Set([...(state.steps||[]),i])];save()
const next=route.findIndex((_,j)=>j>i&&!completed(j))
go(next<0?'Dashboard':route[next][1])
})
