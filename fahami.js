const fahami = (() => {
  const roles = [['PP','Pegawai Penilai','Menilai kerja amali pelajar.'],['PPD','Pegawai Pengesah Dalaman','Menyemak penilaian di pusat latihan.'],['PPL','Pegawai Pengesah Luaran','Menjalankan verifikasi luaran mengikut panduan JPK.']]
  const drawings = [
    'M3 4h18v13H3z M12 17v4M7 21h10M6 14h12',
    'M5 3h9v9H5zM8 3v4m3-4v4M8 12v3h3v-3M9.5 15v2a4 4 0 0 0 8 0V9h3',
    'M3 14h18v6H3zM6 17h1m3 0h1m5 0h2M12 11v-.1M9 8q3-3 6 0M6 5q6-6 12 0',
    'M3 6h5m4 0h9M3 12h10m4 0h4M3 18h4m4 0h10M8 4h4v4H8zM13 10h4v4h-4zM7 16h4v4H7z',
    'M3 3h18v7H3zM3 14h18v7H3zM6 6h1m-1 11h1m6-11h5m-5 11h5',
    'M12 2l9 4q0 12-9 16Q3 18 3 6zM8 12l3 3 5-6'
  ]
  const icon=i=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${drawings[i]}"/></svg>`
  const medal=`<svg aria-hidden="true" viewBox="0 0 108 94">
    <g transform="rotate(-9 54 48)"><rect x="7" y="13" width="89" height="65" rx="6" fill="white" opacity=".23"/></g>
    <rect x="11" y="13" width="89" height="65" rx="6" fill="#fffcf1"/><rect x="16" y="18" width="79" height="55" rx="3" stroke="#d9bb76" fill="none"/>
    <path stroke="#4a6882" stroke-width="3" d="M27 31h37m-37 9h54m-54 7h32"/><path stroke="#148579" stroke-width="2" fill="none" d="M26 63q17-25 8 1l10-6-1 5 12-3"/>
    <g class="fhSeal"><path fill="#ed9952" d="M71 65l-6 23 11-6 7 10 5-26z"/><circle cx="80" cy="61" r="15" fill="#ffda79" stroke="#ce822c" stroke-width="2"/><path d="M73 61l5 5 9-10" stroke="#784110" stroke-width="3" fill="none"/></g></svg>`
  const pick=(key,i,name,on)=>`<button data-f="${key}" data-i="${i}" aria-pressed="${on}">${name}</button>`
  const role=i=>`<div class="appear"><b>${roles[i][1]}</b><span class="role-sep"> · </span>${roles[i][2]}</div>`
  function cert(){
    return `<div class="board">
      <div class="origin">SIKR03 · Teknologi Komputer Rangkaian</div>
      <svg class="fork" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0V14H25V30M50 14H75V30" fill="none" stroke="#48ab9e" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>
      <div class="fhPair">${[['JTM','Jabatan Tenaga Manusia','Sijil Teknologi','Latihan di ADTEC JTM'],['JPK','Jabatan Pembangunan Kemahiran','SKM Tahap 3','Sijil Kemahiran Malaysia']].map(([a,b,c,d])=>`<div class="fhDiploma"><div><strong>${a}</strong><small>${b}</small><h3>${c}</h3><span>${d}</span></div>${medal}</div>`).join('')}</div>
      <small class="condition">Setiap sijil tertakluk pada syarat penilaian dan penganugerahan masing-masing.</small>
      <h3>Siapa yang menilai dan mengesahkan?</h3>
      <div class="choices">${roles.map((r,i)=>pick('role',i,r[0],!i)).join('<span aria-hidden="true">→</span>')}</div>
      <div class="answer" id="role" aria-live="polite">${role(0)}</div></div>`
  }
  const noss=[['J','Sektor · Information and Communication'],['619','Other Telecommunications Activities'],['003','Kod bidang dalam J619-003-3:2023'],['3','Tahap 3'],['2023','Tahun standard']]
  function decode(parts,n=false){
    return `<div class="decoder"><div class="segments">${parts.map(([k,v],i)=>(n?['','','–','–',':'][i]:'')+pick('decode',i,k,i===(n?1:3))).join('')}</div><div class="meaning" aria-live="polite">${parts[n?1:3][1]}</div></div>`
  }
  function cu(i){
    const [id,name,label]=CUS[i]
    return `<section class="appear">
    <div class="cuTitle">${icon(i)}<div><small>${id} · ${label}</small><h3>${name}</h3></div></div>
    <div class="wa-head"><span>Aktiviti kerja</span><span>% dalam ${id}</span></div>
    ${workItems.filter(x=>x.cu===i).map(x=>`<details class="wa" id="${x.code}">
    <summary><span><small>${x.code}</small>${x.title}</span><strong>${x.w}%</strong></summary>
    <div class="wa-body"><small>LATIHAN SITUASI</small><h3>${x.q}</h3>
    <details><summary>Semak jawapan</summary><p>${x.a}</p><b>Contoh bukti amali</b><p>${x.b}.</p></details>
    <div class="wa-ref">CP ms. ${x.cp} · Langkah ${x.steps}<br>CoCU bermula pada ms. ${x.cc}</div>
    ${x.mods.length?`<div class="wa-links">${x.mods.map(m=>`<button data-module-link="${m}">${m} ↗</button>`).join('')}</div><small>Topik berkaitan sahaja · semak JPW kohort</small>`:'<small>Modul IKR untuk NAS perlu disahkan dengan pengajar.</small>'}</div></details>`).join('')}</section>`
  }
  function standard(){
    return `<div class="board atlas">
     <div class="wa-top"><b>J619-003-3:2023</b><span>6 CU · 31 aktiviti</span></div>
     <div class="atlas-grid"><div>
     <h3>Keutamaan latihan</h3>
     <div class="unit-list">${['Komputer','Kabel','Peralatan','Konfigurasi','Servis','Keselamatan'].map((label,i)=>pick('cu',i,
     `${icon(i)}<span><small>C0${i+1}</small> ${label}<i><em style="width:${priority[i]}%"></em></i></span><strong>${priority[i]}%</strong>`,i===selectedCU)).join('')}</div>
     <p class="wa-note">Pemberat CU ialah bahagian daripada keseluruhan latihan. Pemberat aktiviti dikira dalam CU masing-masing.</p>
     </div><div id="cu" aria-live="polite">${cu(selectedCU)}</div></div>
     <details class="wa-source"><summary>Rujukan NOSS dan maksud kod</summary>
     <p>Perkhidmatan Rangkaian Komputer · Tahap 3</p>${decode(noss,true)}
     <p>National Occupational Skills Standard (NOSS) menetapkan kompetensi pekerjaan. C01-W02 merujuk aktiviti kerja kedua dalam unit pertama.</p>
     <p>Rujuk halaman bercetak bagi carta kompetensi (CPC) ms. 16–19, profil kompetensi (CP) ms. 20–43 dan kurikulum (CoCU) ms. 45–127. Pemberat latihan di ms. 133–135 tidak menentukan markah peperiksaan.</p>
     <p>Soalan dan bukti ialah contoh latihan kendiri. Rujuk kriteria penuh dalam NOSS dan sahkan pemetaan modul dengan pengajar.</p></details>
    </div>`
  }
  const parts=code=>[['I','Kluster ICT'],['KR','Bidang'],[code[3],'Tahap '+code[3]],[code.slice(4,6),'Nombor rujukan modul · '+code.slice(4,6)],[code[6],code[6]+' kredit']]
  function codes(){
    return `<div class="board"><label for="example">Pilih modul untuk pecahkan kod</label><select id="example">${MODS.map(m=>`<option value="${m[0]}">${m[0]} · ${m[1]}</option>`).join('')}</select>
    <div id="exampleCode">${decode(parts(MODS[0][0]))}</div><small>IKR3082 dan IKR3122 masing-masing bernilai 2 kredit.</small></div>`
  }
  function directory(){
    return `<div class="board"><h3>Direktori modul</h3><div class="tools"><input type="search" id="search" value="${esc(search)}" placeholder="Cari kod, nama atau CU" aria-label="Cari modul"><select id="filter" aria-label="Tapis semester">${['all','1','2','3'].map(s=>`<option value="${s}" ${filter===s?'selected':''}>${s==='all'?'Semua semester':'Semester '+s}</option>`).join('')}</select></div>
    <small>Padanan topik ialah cadangan belajar. Semak WIM dan jadual rasmi kohort.</small><div id="modlist"></div></div>`
  }
  function modules(){
    const list=MODS.filter(m=>(filter==='all'||String(m[2])===filter)&&m.join(' ').toLowerCase().includes(search.trim().toLowerCase()))
    $('modlist').innerHTML=`<b>${list.length} modul</b>`+list.map(m=>`<details><summary>${m[0]} · ${m[1]}</summary>Sem ${m[2]} · ${m[3]} · ${m[4]}<p>${m[7]}</p>${status(m)} ${m[5]}</details>`).join('')
  }
  const sets=[
    [['Siapa yang mengurus persijilan SKM?',['JTM','JPK','PP'],1,'JPK mengurus persijilan kemahiran.'],['Siapa yang menjalankan verifikasi luaran?',['PP','PPD','PPL'],2,'PPL ialah Pegawai Pengesah Luaran.'],['Sijil manakah yang dikaitkan dengan JTM?',['Sijil Teknologi','SKM Tahap 3'],0,'JTM mengendalikan latihan Sijil Teknologi.']],
    [['CU mana melibatkan fiber splicing?',['C01','C02','C06'],1,'C02 meliputi pemasangan dan ujian kabel.'],['Konfigurasi router termasuk dalam CU mana?',['C04','C05','C03'],0,'C04 meliputi konfigurasi peralatan.'],['CU mana melibatkan security hardening?',['C02','C05','C06'],2,'C06 meliputi keselamatan peralatan dan end node.']],
    [['Berapa kredit untuk IKR3082?',['8','3','2'],2,'Digit terakhir menunjukkan kredit.'],['Apakah nombor rujukan IKR3093?',['09','30','93'],0,'Dua digit sebelum kredit ialah nombor rujukan.'],['Digit 3 selepas KR merujuk kepada apa?',['Kredit','Tahap','Semester'],1,'Digit selepas bidang menunjukkan tahap.']]
  ]
  let section=0,step=0
  function question(){
    const [title,opts]=sets[section][step]
    return `<small>CUBA JAWAB · ${step+1} / 3</small><h3>${title}</h3><div class="choices">${opts.map((v,i)=>pick('quiz',i,v,false)).join('')}</div><div id="feedback" role="status"></div>`
  }
  function view(p){
    section=['Persijilan','NOSS & CU','Kod Modul'].indexOf(p)
    step=0
    return heading(['Satu program, dua sijil','NOSS & CU','Kod modul JTM'][section],['Bandingkan sijil, kemudian pilih PP, PPD atau PPL.','Computer Network Services · Tahap 3','Tekan setiap bahagian kod untuk lihat maksudnya.'][section])+`<section class="fh">${[cert,standard,codes][section]()}<div class="board quick" id="quick">${question()}</div>${section===2?directory():section===0?`<details class="board"><summary>Rujukan pantas · 20 soalan</summary>${FACTS.slice(0,20).map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</details>`:''}</section>`
  }
  document.addEventListener('change',e=>{
    if(e.target.id==='example') $('exampleCode').innerHTML=decode(parts(e.target.value))
  })
  document.addEventListener('click',e=>{
    const b=e.target.closest('.fh [data-f]')
    if(!b)return
    const k=b.dataset.f,i=Number(b.dataset.i)
    if(k==='next'){
      step=(step+1)%3
      $('quick').innerHTML=question()
      $('quick').querySelector('button').focus({preventScroll:true})
      return
    }
    b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
    if(k==='role')$('role').innerHTML=role(i)
    if(k==='cu'){selectedCU=i;$('cu').innerHTML=cu(i)}
    if(k==='decode')b.closest('.decoder').querySelector('.meaning').innerHTML=`<span class="appear">${(section===1?noss:parts($('example').value))[i][1]}</span>`
    if(k==='quiz'){
      const [,opts,a,why]=sets[section][step]
      const ok=i===a
      b.classList.toggle('wrong',!ok)
      $('feedback').innerHTML=ok?`<b>Betul!</b> ${why} <button data-f="next">${step===2?'Ulang latihan':'Seterusnya →'}</button>`:'Cuba lagi. '+why
      if(ok)b.parentNode.querySelectorAll('button').forEach(x=>x.disabled=true)
    }
  })
  return {view,modules}
})()

