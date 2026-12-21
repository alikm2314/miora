const $=s=>document.querySelector(s), main=$('main'), audio=$('audio'), dlg=$('dialog')
const titles=['شامِ نیمه‌شب','شونه نزن!','کجایی آدمیزاد؟','یه لقمه دیگه','نازمو بکش','کنسرتِ تنهایی','قوطی رو باز کن','پشمام کو؟','پشتِ در']
const cats=['موچی','فندق','دودی','دارچین','پشمک','نوری','زیتون','تافی','ابری']
const lyrics=['میووو… ساعت سه شد، ظرفم هنوز خالیه!','میو میو! با همین موهای ژولیده خوشگلم.','میاااو… دو دقیقه‌ست رفتی، دو سال شد!','میو؟ سهم اون یکی رو هم می‌خورم.','میو میو، فقط زیر چونه‌م لطفاً.','می‌آآآو… این قسمت رو با من بخون!','تق! صدای قوطی بود یا خواب دیدم؟','میووو… با این همه پشم یه گربه دیگه بساز.','میو؟ درو باز کن. حالا ببند. حالا باز کن.']
// Peak-normalized loudness envelope in 80 time bins for each local WAV file.
const levels=[[1,2,2,5,12,11,9,7,5,5,7,3,1,1,1,1,1,1,1,1,4,8,13,12,6,6,5,1,1,1,1,1,1,2,2,2,6,9,14,12,11,8,6,5,2,2,2,1,1,1,1,1,4,13,12,12,9,6,5,2,1,1,1,1,1,1,1,1,6,13,14,12,9,8,5,1,1,1,1,1],[3,3,11,11,11,8,6,10,7,5,5,6,6,5,7,3,2,1,2,3,14,14,12,12,11,9,11,7,8,9,11,3,2,1,1,1,7,8,6,8,3,4,6,6,6,5,3,1,1,1,1,1,4,4,4,14,4,1,1,3,10,11,1,1,1,1,1,1,4,12,10,9,6,10,11,8,3,1,1,1],[1,1,1,10,13,9,6,8,7,9,6,9,6,1,1,1,1,1,1,1,5,12,13,11,9,7,5,3,1,1,1,1,1,1,1,1,9,13,12,11,10,8,5,3,1,1,1,1,1,1,1,5,12,14,11,12,12,11,7,5,1,1,1,1,1,1,1,9,7,9,7,8,6,6,6,5,1,1,1,1],[1,1,1,3,8,12,13,13,12,8,5,1,1,1,1,1,1,1,1,1,7,10,11,10,9,7,5,1,1,1,1,1,1,2,2,5,10,10,10,14,14,10,5,2,2,2,1,1,1,4,3,2,6,5,4,5,8,7,9,4,2,5,2,1,1,2,2,2,8,12,14,12,10,9,6,2,2,2,1,1],[1,1,3,5,13,13,11,9,8,9,11,10,5,2,1,1,1,1,1,1,3,5,5,7,8,11,13,14,13,8,1,1,1,1,1,1,6,14,7,6,5,4,3,5,7,7,1,1,1,2,3,3,3,5,8,6,9,5,7,8,4,4,3,3,1,1,1,1,7,9,8,9,10,14,13,8,1,1,1,1],[1,1,1,6,13,12,7,13,10,8,6,4,1,1,1,1,1,1,1,6,12,13,14,13,11,10,9,7,3,1,1,1,1,1,1,1,5,12,14,11,9,7,4,2,1,1,1,1,1,1,1,1,6,12,12,7,5,4,3,1,1,1,1,1,1,1,1,2,9,12,9,14,13,10,10,7,1,1,1,1],[1,1,1,1,8,13,14,14,10,8,6,2,1,1,1,1,1,1,1,1,4,9,13,10,8,5,2,1,1,1,1,1,1,1,1,1,4,9,12,11,6,5,2,1,1,1,1,1,2,2,2,2,6,12,13,13,11,8,3,2,2,2,2,1,1,1,1,1,4,5,8,9,7,8,4,1,1,1,1,1],[1,1,1,9,13,9,6,6,7,7,6,6,1,1,1,1,1,1,1,3,10,9,10,11,11,10,8,5,1,1,1,1,1,2,2,2,9,6,8,9,8,8,6,5,2,2,2,1,1,1,2,4,13,14,11,9,6,7,5,3,1,1,1,1,1,1,1,3,11,12,13,14,11,9,6,3,1,1,1,1],[1,1,1,7,10,13,8,5,3,3,6,3,1,1,1,1,1,1,1,2,5,10,8,6,6,5,4,1,1,1,1,1,1,1,1,2,8,11,7,6,5,4,3,2,1,1,1,1,1,1,1,1,5,8,8,12,11,6,3,1,1,1,1,1,1,1,1,3,8,11,12,14,8,5,5,2,1,1,1,1]]
const fa=n=>n.toLocaleString('fa-IR'),dur=[12,19,15,12,15,14,11,13,13]
const icon=n=>'<i data-lucide="'+n+'"></i>', btn=(a,n,label,c='')=>'<button class="'+c+'" data-a="'+a+'" aria-label="'+label+'">'+icon(n)+'</button>'
const draw=()=>lucide.createIcons({attrs:{'aria-hidden':'true','stroke-width':1.85}})
function art(i) {
  if (!i) return '<span class="art mochi" aria-hidden="true"></span>'
  const x=(i-1)%3, y=Math.floor((i-1)/3)
  return `<span aria-hidden="true" class="art" style="background-position:${0.65+49.35*x}% ${0.65+49.35*y}%"></span>`
}
const digits="۰۱۲۳۴۵۶۷۸۹"
function clock(seconds){
  return digits[Math.floor(seconds/60)]+':'+String(seconds%60).padStart(2,'0').replace(/\d/g,d=>digits[d])
}
let shelf='all'
const popular=[1,2,3,4,5]
function shelfTracks(){
  if(shelf==='recent')return state.recent
  return shelf==='popular'?popular:all
}
function home(){
  return `<div class="studio">
    <section class="stage" aria-label="پخش‌کنندهٔ میورا"></section>
    <section class="crate" id="collection" aria-label="فهرست میوها">
      <div class="collection-title">
        <h2>میوهای میورا</h2>
        <div class="filters" role="group" aria-label="فیلتر میوها">
          ${[['all','همه'],['popular','محبوب‌ها'],['recent','تازه شنیدی']].map(([key,label])=>
            `<button data-a="filter:${key}" aria-pressed="${key===shelf}">${label}</button>`).join('')}
        </div>
        ${btn('random','shuffle','پخش تصادفی از فهرست','disc')}
      </div>
      <div class="songs"></div>
    </section>
  </div>`
}
function fillShelf(){
  if(!$('.songs'))return
  const ids=shelfTracks()
  $('.songs').innerHTML=ids.length?cards(ids):'<p class="empty">یه میو پخش کن تا اینجا پیداش کنی.</p>'
  $('.collection-title [data-a="random"]').disabled=!ids.length
  document.querySelectorAll('[data-a^="filter:"]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.a==='filter:'+shelf))
  $('.filters').style.setProperty('--index',['all','popular','recent'].indexOf(shelf))
}
const neighbor=step=>all[(current+step+all.length)%all.length]
const updateDock=()=>{
 const expanded=$('.stage .transport')
 const dock=$('footer')
 dock.hidden=!!expanded&&expanded.getBoundingClientRect().bottom>45
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const inks=['#294e82','#7c462c','#185868','#484777','#3b5446','#3a415a','#785627','#37636c','#33446f']
let scrollFilm,scrollFrame,scrollEnd=500
function scored(){
 if(scrollFrame||!scrollFilm)return
 scrollFrame=requestAnimationFrame(()=>{
   scrollFrame=0
   scrollFilm?.progress(Math.max(0,Math.min(1,scrollY/scrollEnd)))
 })
}
function direct(){
 scrollFilm?.revert()
 scrollFilm=null
 if(!$('.records')||reduced.matches||!window.gsap)return
 scrollEnd=Math.max(300,$('.stage').offsetHeight+60)
 scrollFilm=gsap.timeline({paused:true,defaults:{ease:'none'}})
   .to('.vinyl',{xPercent:-43,rotation:-54,duration:.72},0)
   .to('.records',{yPercent:13,scale:.88,rotation:-4,duration:1},0)
   .to('.ambient',{opacity:.28,yPercent:-9,duration:1},0)
   .to('.jacket',{rotationY:-7,duration:.8},0)
 scored()
}
addEventListener('scroll',()=>{scored();updateDock()},{passive:true})
addEventListener('resize',()=>{direct();updateDock()})
reduced.addEventListener('change',direct)
function stage(){
 const panel=$('.stage')
 if(!panel)return
 if(panel.dataset.song!==String(current)){
   panel.dataset.song=current
   panel.innerHTML=`<div class="records" dir="ltr">
     <div class="vinyl" aria-hidden="true"><div class="label">${art(current)}</div></div>
     <button class="jacket" data-a="full" aria-label="باز کردن پخش‌کنندهٔ ${titles[current]}">${art(current)}</button>
   </div>
   <div class="console">
     <div class="caption" aria-live="polite"><h1 class="ts-title">${titles[current]}</h1>
       <p>${cats[current]}</p></div>
     ${progress()}
     <div class="transport"></div>
     <div class="extras">${like(current)}${btn('add:'+current,'circle-plus','افزودن به پلی‌لیست')}
       ${btn('queue','list-music','صف پخش')}${btn('lyrics','quote','متن میو')}${btn('share','share-2','اشتراک‌گذاری')}</div>
   </div>`
   bindSwipe($('.records'))
   direct()
   if(!reduced.matches)panel.querySelector('.jacket').animate([{opacity:.72,transform:'translateX(-12px)'},{opacity:1,transform:'translateX(0)'}],{duration:290,easing:'ease-out'})
 }
 panel.querySelector('.transport').innerHTML=mode('repeat')+controls()+mode('shuffle')
}
function cards(ids){
 return ids.map(i=>`<article data-id="${i}" class="album" style="view-transition-name:record-${i}">
  <button class="record" data-a="track:${i}">
   <span class="print">${art(i)}<span class="mark">${icon('play')}${icon('pause')}</span></span>
   ${info(i)}
  </button>
  ${btn('more:'+i,'ellipsis','گزینه‌های '+titles[i])}
 </article>`).join('')
}
function transition(change){
 if(!document.startViewTransition||reduced.matches||document.hidden){change();return}
 document.startViewTransition(change)
}
function actionSheet(i){
 sheet(`<div class="identity">${art(i)}${info(i)}</div>`+
   option('like:'+i,'heart',state.likes.includes(i)?'حذف از دوست‌داشتنی‌ها':'افزودن به دوست‌داشتنی‌ها')+
   option('add:'+i,'list-plus','افزودن به پلی‌لیست')+
   option('share:'+i,'share-2','فرستادن لینک'))
}
function playlistView(l,i){
 return `<a href="#list-${i}" class="playlist"><span class="mosaic">
  ${l.ids.length?l.ids.slice(0,4).map(art).join(''):icon('music-2')}</span>
  <span class="info"><b>${esc(l.name)}</b><small>${fa(l.ids.length)} میو</small></span>${icon('chevron-left')}</a>`
}
function library(){
 return '<div class="heading"><h1>کتابخانه</h1><button class="pill" data-a="create">'+icon('plus')+'پلی‌لیست جدید</button></div>'+
  '<section class="playlists">'+state.lists.map(playlistView).join('')+'</section>'+
  '<h2>دوست‌داشتنی‌ها</h2>'+ (state.likes.length?rows(state.likes):blank('heart','هنوز میویی رو لایک نکردی.','با زدن قلب کنار هر میو، اینجا ذخیره‌اش کن.'))
}
function blank(symbol,title,copy){
 return '<div class="empty">'+icon(symbol)+'<b>'+title+'</b><p>'+copy+'</p><a href="#">شنیدن میوها</a></div>'
}
function normal(s){return s.replace(/[َُِ\s‌]/g,'').replace(/ي/g,'ی').replace(/ك/g,'ک')}
function find(query){
 const found=all.filter(i=>normal(titles[i]+cats[i]).includes(normal(query)))
 return found.length?rows(found):blank('search','میویی پیدا نشد.','اسم گربه یا میو رو کوتاه‌تر بنویس.')
}
function showQueue(){
 sheet('<h2>صف پخش</h2><div class="queue">'+(queue.length?rows(queue):blank('list-music','صف پخش خالیه.','یک میو انتخاب کن.'))+'</div>')
 syncPlayback()
}

function bindSwipe(deck){
  let start=null
  deck.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return
    start=e.clientX
  }
  deck.onpointermove=e=>{
    if(start===null||!e.isPrimary)return
    const dx=e.clientX-start
    if(Math.abs(dx)>8){
      deck.classList.add('dragging')
      deck.setPointerCapture(e.pointerId)
      deck.style.setProperty('--shift',Math.max(-88,Math.min(88,dx))+'px')
    }
  }
  deck.onpointercancel=()=>{start=null;deck.classList.remove('dragging')}
  deck.onpointerup=e=>{
    if(start===null||!e.isPrimary)return
    const dx=e.clientX-start
    deck.onpointercancel()
    if(Math.abs(dx)>44){queue=all;requestAnimationFrame(()=>play(neighbor(dx>0?-1:1)))}
  }
}

function premium(){
  return `<article class="premium">
    <a class="back" href="#">${icon('arrow-right')} برگشت به خانه</a>
    ${art(9)}
    <h1>میورای ویژه</h1>
    <p>فقط یک میو، اون هم از خودِ کت‌بوی!</p>
    <strong>${fa(100000000)} <span>تومان</span></strong>
    <button class="pill" data-a="buy">${icon('crown')} خرید اشتراک</button>
    <small>فقط برای شوخی، هیچ پولی پرداخت نمی‌کنی.</small>
  </article>`
}
function navigation(page){
  const nav=$('nav')
  const pages=[['','house','خانه'],['search','search','جستجو'],['library','library','کتابخانه']]
  if (!nav.children.length){
    nav.innerHTML=pages.map(([key,n,l])=>'<a href="#'+key+'" data-a="'+(key||'home')+'">'+icon(n)+l+'</a>').join('')+
      '<button data-a="create" aria-haspopup="dialog">'+icon('plus')+'ساختن</button>'
  }
  const index=pages.findIndex(([key])=>key===page)
  nav.style.setProperty('--index',Math.max(index,0))
  nav.classList.toggle('away',index<0)
  nav.querySelectorAll('a').forEach((a,i)=>{
    if(i===index)a.setAttribute('aria-current','page')
    else a.removeAttribute('aria-current')
  })
}
function restore(){try{const s=JSON.parse(localStorage.miora);if(s.likes&&s.lists&&s.recent)return s}catch{}return {likes:[],lists:[],recent:[]}}
let state=restore(),current=0,queue=titles.map((_,i)=>i),repeat=false,shuffle=false,editing=-1,pending=null,timer
function save(){try{localStorage.miora=JSON.stringify(state)}catch{toast('ذخیره در مرورگر ممکن نشد')}}
function toast(s){const el=$('output');(dlg.open?dlg:document.body).append(el);el.textContent=s;clearTimeout(timer);timer=setTimeout(()=>el.textContent='',3000)}
function info(i){return '<span class="info"><b>'+titles[i]+'</b><small>'+cats[i]+'</small></span>'}
function like(i){return btn('like:'+i,'heart','پسندیدن '+titles[i],state.likes.includes(i)?'liked':'')}
function rows(ids){return ids.map(i=>`<div class="row" data-id="${i}"><button class="track" data-a="track:${i}"><span class="thumb">${art(i)}<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span></span>${info(i)}</button><small>${clock(dur[i])}</small>${like(i)}${btn('add:'+i,'circle-plus','افزودن به پلی‌لیست')}${editing<0?'':btn('remove:'+i,'minus','حذف از فهرست')}</div>`).join('')||'<p>هنوز میویی اینجا نیست.</p>'}
const all=titles.map((_,i)=>i)
function render(){
let page=location.hash.slice(1),html='',lib=page==='library'||page.startsWith('list-')
editing=-1
navigation(lib?'library':page.startsWith('song-')?'':page)
if(page==='search')html='<h1>جستجو</h1><div class="searchbox">'+icon('search')+'<input type="search" name="query" autocomplete="off" placeholder="اسم میو یا گربه…" aria-label="جستجو"></div><section class="results">'+rows(all)+'</section>'
else if(page==='library')html=library()
else if(page.startsWith('list-')&&state.lists[+page.slice(5)]){
editing=+page.slice(5);let l=state.lists[editing]
html='<h1>'+esc(l.name)+'</h1><button class="pill" data-a="pick">افزودن میو</button> <button class="pill" data-a="send">اشتراک فهرست</button>'+rows(l.ids)
}else if(page==='recent')html='<h1>تازه شنیدی</h1>'+rows(state.recent)
else html=page==='gold'?premium():home()
main.innerHTML=html
main.className=$('.studio')?'':page==='gold'?'offer':'page'
if($('.studio')){fillShelf();stage()}
if(!$('.studio'))direct();syncPlayback();tick();updateDock();glass.sync()
if(page==='search')$('.searchbox input').focus({preventScroll:true})
}
function esc(t){let e=document.createElement('div');e.textContent=t;return e.innerHTML}

function controls(){
  return '<div class="controls" dir="ltr">'+btn('prev','skip-back','قبلی')+
    btn('play',audio.paused?'play':'pause',audio.paused?'پخش':'مکث','play')+
    btn('next','skip-forward','بعدی')+'</div>'
}
function progress(){
  const bars=levels[current].map((v,i)=>`M${i*4+2} ${16-v}v${v*2}`).join('')
  return `<div class="progress" dir="ltr">
    <small class="elapsed">۰:۰۰</small>
    <div class="seek">
      <svg class="wave" viewBox="0 0 320 32" preserveAspectRatio="none" aria-hidden="true">
        <path d="${bars}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.4"/>
        <path class="played" d="${bars}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.4"/>
      </svg>
      <input type="range" min="0" max="1000" value="0" dir="ltr" aria-label="زمان پخش">
    </div>
    <small>${clock(dur[current])}</small>
  </div>`
}
function mode(key){
 const isRepeat=key==='repeat'
 return btn(key,isRepeat?'repeat-1':'shuffle',isRepeat?'تکرار':'تصادفی',(isRepeat?repeat:shuffle)?'active':'')
}
function syncPlayback(){
 document.querySelectorAll('[data-a^="track:"]').forEach(el=>{
   const selected=el.dataset.a==='track:'+current
   el.parentElement.classList.toggle('selected',selected)
   el.classList.toggle('playing',selected&&!audio.paused)
   el.setAttribute('aria-pressed',selected&&!audio.paused)
 })
 document.querySelectorAll('[data-a^="like:"], [data-a="repeat"], [data-a="shuffle"]').forEach(el=>
   el.setAttribute('aria-pressed',el.matches('.active,.liked')))
 draw()
}
function player(){
 const focused=document.activeElement,key=focused.dataset.a,parent=focused.closest('#mini,#large,.stage')
 const lyricsOpen=$('#large details')?.open
 document.body.style.setProperty('--ink',inks[current])
 document.body.classList.toggle('spinning',!audio.paused&&!audio.error)
 stage()
 $('#mini').innerHTML=`<div class="now">
    <button class="track" data-a="full" aria-label="پخش‌کنندهٔ کامل، ${titles[current]} از ${cats[current]}">${art(current)}${info(current)}</button>
    ${like(current)}</div>
    <div class="center"><div class="transport">${mode('repeat')}${controls()}${mode('shuffle')}</div>${progress()}</div>
    <div class="extra">${btn('queue','list-music','صف پخش')}${btn('mute',audio.muted||!audio.volume?'volume-x':'volume-2','قطع یا وصل صدا')}
    <input dir="ltr" type="range" class="volume" aria-label="بلندی صدا" value="${audio.muted?0:Math.round(audio.volume*100)}">
    ${btn('full','maximize-2','باز کردن پخش‌کننده')}</div>`
 if($('#large'))$('#large').innerHTML=`<div class="bigArt">${art(current)}</div><div class="details">
    <div class="large-title">${like(current)}<div><h2>${titles[current]}</h2>${cats[current]}</div>${btn('add:'+current,'circle-plus','افزودن')}</div>
    ${progress()}<div class="transport">${mode('repeat')}${controls()}${mode('shuffle')}</div>
    <div class="line">${btn('queue','list-music','صف پخش')}${btn('share','share-2','اشتراک')}</div>
    <details ${lyricsOpen?'open':''}><summary>متن میو</summary>${lyrics[current]}</details></div>`
 syncPlayback()
 tick()
 if(key&&parent)parent.querySelector('[data-a="'+key+'"]')?.focus({preventScroll:true})
}
function tick(){
 const duration=Number.isFinite(audio.duration)?audio.duration:dur[current]
 const t=audio.currentTime/duration||0
 document.querySelectorAll('.progress').forEach(el=>{
   const input=el.querySelector('input')
   const time=clock(Math.floor(audio.currentTime))
   el.querySelector('.elapsed').textContent=time
   el.lastElementChild.textContent=clock(Math.round(duration))
   input.value=t*1000
   input.setAttribute('aria-valuetext',time)
   el.style.setProperty('--t',t*100+'%')
 })
}
let busy
function waiting(on){
 clearTimeout(busy)
 if(on)busy=setTimeout(()=>document.body.classList.add('waiting'),250)
 else document.body.classList.remove('waiting')
}
function failure(){
 waiting(false)
 player()
 toast('پخش میو ممکن نشد. دوباره پخش رو بزن.')
}
function resume(){
 audio.play().catch(e=>{if(e.name!=='AbortError')failure()})
}
function togglePlay(){
 if(!audio.src||audio.error)play(current)
 else if(audio.paused)resume()
 else audio.pause()
}
function play(i){
 current=i
 audio.src=i+'.wav'
 resume()
 player()
}
function step(n){
 if(!queue.length||!queue.includes(current))queue=all
 let k=queue.indexOf(current)
 play(queue[(k+(shuffle&&queue.length>1?1+Math.floor(Math.random()*(queue.length-1)):n)+queue.length)%queue.length])
}
audio.onwaiting=()=>waiting(true)
audio.onplaying=()=>{
 waiting(false)
 state.recent=[current,...state.recent.filter(x=>x!==current)]
 save()
 if(shelf==='recent'){fillShelf();syncPlayback()}
}
audio.onpause=()=>{waiting(false);player()}
audio.onplay=player
audio.onerror=failure
audio.ontimeupdate=tick
audio.onloadedmetadata=tick
audio.onended=()=>step(1)
function expand(){
 const from=$('#mini .art')
 const active=scrollY<180&&$('.jacket')?$('.jacket .art'):from
 const before=active?.getBoundingClientRect()
 sheet('<div id="large"></div>')
 player()
 const artEl=$('#large .art')
 if(!reduced.matches&&before?.width){
   const after=artEl.getBoundingClientRect()
   artEl.animate([{transformOrigin:'0 0',transform:'translate('+(before.left-after.left)+'px,'+(before.top-after.top)+'px) scale('+before.width/after.width+')'},{transformOrigin:'0 0',transform:'none'}],{duration:360,easing:'cubic-bezier(.2,.8,.2,1)'})
 }
}

function sheet(content){if(dlg.querySelector('output'))document.body.append($('output'));dlg.scrollTop=0;dlg.setAttribute('aria-label',content.match(/<h2>([^<]+)/)?.[1]||'پخش‌کننده');dlg.innerHTML='<div class="bar"></div>'+btn('close','x','بستن','close')+content;dlg.showModal();draw()}
dlg.addEventListener('close',()=>{if(!dlg.open){if(dlg.querySelector('output'))document.body.append($('output'));dlg.replaceChildren()}})
function option(a,n,t){return '<button class="option" data-a="'+a+'">'+icon(n)+esc(t)+'</button>'}
function go(a){dlg.close();location.hash=a==='home'?'':a}
function toggle(arr,i){if(arr.includes(i))arr.splice(arr.indexOf(i),1);else arr.unshift(i);save()}
async function share(hash){
let url=location.href.split('#')[0]+'#'+hash
try{if(navigator.share)await navigator.share({title:'Miora',url});else{await navigator.clipboard.writeText(url);toast('لینک کپی شد')}}catch(e){if(e.name!=='AbortError')prompt('لینک میورا',url)}
}
function pick(){sheet('<h2>انتخاب میوها</h2>'+all.map(i=>option('select:'+i,state.lists[editing].ids.includes(i)?'check':'plus',titles[i])).join('')+'<button class="pill" data-a="close">تمام</button>')}
function setShelf(key){
 if(shelf===key)return
 shelf=key
 transition(()=>{fillShelf();syncPlayback()})
}
// Mobile browsers can suppress a compatibility click on the first tap after a swipe.
document.addEventListener('pointerup',event=>{
 if(event.pointerType!=='touch'||!event.isPrimary)return
 const filter=event.target.closest('.filters button')
 if(filter && document.elementFromPoint(event.clientX,event.clientY)?.closest('.filters button')===filter){
   setShelf(filter.dataset.a.split(':')[1])
 }
})
document.onclick=e=>{
let el=e.target.closest('[data-a]')
if(!el||el.tagName==='A'){if(e.target===dlg&&e.clientY<dlg.getBoundingClientRect().top)dlg.close();return}
let [a,x]=el.dataset.a.split(':'),i=+x
switch(a){
case 'close':dlg.close();break
case 'menu':sheet('<h2>میورا</h2>'+option('gold','crown','خرید اشتراک ویژه')+option('recent','history','تازه شنیدی')+option('about','info','دربارهٔ میورا'));break
case 'about':sheet(`<h2>دربارهٔ میورا</h2><p>۹ قطعه از میوهای واقعی، با اسم‌ها، تصویرها و شعرهای خیالی. هر قطعه از پنج صدای تنظیم‌شده از نظر بلندی ساخته شده. استفاده غیرتجاری است.</p><p dir="ltr"><a href="https://doi.org/10.5281/zenodo.4008297">CatMeows v1.0.2</a> · L. A. Ludovico, S. Ntalampiras, G. Presti, S. Cannas, M. Battini, S. Mattiello (2020) · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a> · <a href="tracks.txt">Tracks</a> · <a href="OFL.txt">Vazirmatn</a> · <a href="icons-license.txt">Lucide</a></p>`);break
case 'buy':sheet('<div class="refusal">'+art(9)+'<h2>کت‌بوی گفت نه!</h2><p>متأسفانه فعلاً کت‌بوی مورد نظر راضی نیست که فایلش پخش بشه.</p><button class="pill" data-a="home">برگشت به خانه</button></div>');break
case 'filter':
  setShelf(x);break
case 'lyrics':
  sheet('<h2>متن میو</h2><p class="verse">'+lyrics[current]+'</p>');break
case 'browse':
  queue=all;play(i);break
case 'random':
  queue=shelfTracks().slice();shuffle=true
  if(queue.length)play(queue[Math.floor(Math.random()*queue.length)])
  break
case 'track':
  if(!el.closest('.queue'))queue=Array.from(main.querySelectorAll('[data-id]'),r=>+r.dataset.id)
  if(!queue.includes(i))queue=all
  if(el.closest('.queue'))dlg.close();if(i===current)togglePlay()
  else play(i)
  break
case 'play':togglePlay();break
case 'full':expand();break
case 'more':actionSheet(i);break
case 'queue':showQueue();break
case 'mute':audio.muted=!audio.muted;if(!audio.muted&&!audio.volume)audio.volume=.7;player();break
case 'prev':step(-1);break
case 'next':step(1);break
case 'repeat':audio.loop=repeat=!repeat;player();break
case 'shuffle':shuffle=!shuffle;player();break
case 'share':share('song-'+(Number.isInteger(i)?i:current));break
case 'send':share('mix-'+encodeURIComponent(JSON.stringify(state.lists[editing])));break
case 'like':if(el.closest('.option'))dlg.close();toggle(state.likes,i);document.querySelectorAll('[data-a="like:'+i+'"]').forEach(b=>b.classList.toggle('liked',state.likes.includes(i)));if(location.hash==='#library')render();else syncPlayback();break
case 'add':pending=i;sheet('<h2>افزودن به پلی‌لیست</h2>'+option('new','plus','پلی‌لیست جدید')+state.lists.map((l,j)=>option('put:'+j,l.ids.includes(i)?'check':'list-music',l.name)).join(''));break
case 'put':{let ids=state.lists[i].ids;if(!ids.includes(pending))ids.push(pending);save();dlg.close();if(editing>=0||location.hash==='#library')render();toast('در پلی‌لیست ذخیره شد');break}
case 'create':pending=null
case 'new':sheet('<h2>ساخت پلی‌لیست</h2><form><input required name="title" autocomplete="off" maxlength="35" placeholder="اسم پلی‌لیست، مثلاً میوهای شب…" aria-label="اسم پلی‌لیست"><p>بعد از ساخت، لینک فهرست رو برای دوستات بفرست تا نسخهٔ خودشون رو ویرایش کنن و برگردونن.</p><button class="pill">ساختن</button></form>');break
case 'remove':toggle(state.lists[editing].ids,i);render();break
case 'pick':pick();break
case 'select':toggle(state.lists[editing].ids,i);render();pick();break
default:go(a)
}}
document.onsubmit=e=>{e.preventDefault();let name=$('form input').value.trim();if(!name){$('form input').focus();$('form input').setCustomValidity('یک اسم برای پلی‌لیست بنویس');$('form input').reportValidity();return;}state.lists.push({name,ids:pending===null?[]:[pending]});save();go('list-'+(state.lists.length-1))}
document.oninput=e=>{
 const t=e.target
 if(t.matches('form input'))t.setCustomValidity('')
 if(t.matches('.volume')){audio.muted=false;audio.volume=t.value/100;return}
 if(t.type==='range'){
   const ratio=t.value/1000
   if(!audio.src)audio.src=current+'.wav'
   audio.currentTime=(audio.duration||dur[current])*ratio
   tick()
 }
 if(t.type==='search'){ $('.results').innerHTML=find(t.value);syncPlayback() }
}
document.querySelector('.skip').onclick=e=>{e.preventDefault();main.focus()}
function route(){dlg.close();scrollTo(0,0);let hash=location.hash.slice(1)
if(hash.startsWith('mix-')){
try{let {name,ids}=JSON.parse(decodeURIComponent(hash.slice(4)))
if(typeof name==='string'&&name.length<=35&&Array.isArray(ids)&&ids.length<=9&&ids.every(i=>all.includes(i))){
let index=state.lists.findIndex(l=>l.name===name&&l.ids.join()===ids.join())
if(index<0){index=state.lists.push({name,ids:[...new Set(ids)]})-1;save()}
history.replaceState(null,'','#list-'+index)
}}catch{}}
render()
if(/^song-[0-8]$/.test(hash)){audio.pause();current=+hash.slice(-1);queue=all;audio.src=current+'.wav';player()}}
window.onhashchange=()=>transition(route)
route();player()
for(const [name,cls] of [['midnight','mochi'],['portraits','portraits']]){
 const image=new Image()
 image.onerror=()=>document.body.classList.add('missing-'+cls)
 image.src=name+'.webp'
}
