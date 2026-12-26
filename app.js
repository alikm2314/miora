const $=s=>document.querySelector(s), main=$('main'), audio=$('audio'), dlg=$('dialog')
// Each sheet has three columns. Inset the crop slightly to hide adjacent tiles.
function portrait(tile,sheet='portraits'){
  const x=0.65+49.35*(tile%3), row=Math.floor(tile/3)
  const y=sheet==='portraits-2'?1.27+97.46*row:0.65+49.35*row
  return `<span aria-hidden="true" class="art ${sheet}" style="background-position:${x}% ${y}%"></span>`
}
const catboyArt=portrait(8)
// Append only. The array index identifies a WAV, shared link and saved playlist entry.
// Each waveform contains 80 normalized amplitude readings from that WAV.
const tracks=[
  {title:'شامِ نیمه‌شب',cat:'موچی',ink:'#294e82',art:'<span class="art mochi" aria-hidden="true"></span>',
   verse:'میووو… ساعت سه شد، ظرفم هنوز خالیه!',duration:12,
   levels:[1,2,2,5,12,11,9,7,5,5,7,3,1,1,1,1,1,1,1,1,4,8,13,12,6,6,5,1,1,1,1,1,1,2,2,2,6,9,14,12,11,8,6,5,2,2,2,1,1,1,1,1,4,13,12,12,9,6,5,2,1,1,1,1,1,1,1,1,6,13,14,12,9,8,5,1,1,1,1,1]},
  {title:'شونه نزن!',cat:'فندق',ink:'#7c462c',art:portrait(0),
   verse:'میو میو! با همین موهای ژولیده خوشگلم.',duration:19,
   levels:[3,3,11,11,11,8,6,10,7,5,5,6,6,5,7,3,2,1,2,3,14,14,12,12,11,9,11,7,8,9,11,3,2,1,1,1,7,8,6,8,3,4,6,6,6,5,3,1,1,1,1,1,4,4,4,14,4,1,1,3,10,11,1,1,1,1,1,1,4,12,10,9,6,10,11,8,3,1,1,1]},
  {title:'کجایی آدمیزاد؟',cat:'دودی',ink:'#185868',art:portrait(1),
   verse:'میاااو… دو دقیقه‌ست رفتی، دو سال شد!',duration:15,
   levels:[1,1,1,10,13,9,6,8,7,9,6,9,6,1,1,1,1,1,1,1,5,12,13,11,9,7,5,3,1,1,1,1,1,1,1,1,9,13,12,11,10,8,5,3,1,1,1,1,1,1,1,5,12,14,11,12,12,11,7,5,1,1,1,1,1,1,1,9,7,9,7,8,6,6,6,5,1,1,1,1]},
  {title:'یه لقمه دیگه',cat:'دارچین',ink:'#484777',art:portrait(2),
   verse:'میو؟ سهم اون یکی رو هم می‌خورم.',duration:12,
   levels:[1,1,1,3,8,12,13,13,12,8,5,1,1,1,1,1,1,1,1,1,7,10,11,10,9,7,5,1,1,1,1,1,1,2,2,5,10,10,10,14,14,10,5,2,2,2,1,1,1,4,3,2,6,5,4,5,8,7,9,4,2,5,2,1,1,2,2,2,8,12,14,12,10,9,6,2,2,2,1,1]},
  {title:'نازمو بکش',cat:'پشمک',ink:'#3b5446',art:portrait(3),
   verse:'میو میو، فقط زیر چونه‌م لطفاً.',duration:15,
   levels:[1,1,3,5,13,13,11,9,8,9,11,10,5,2,1,1,1,1,1,1,3,5,5,7,8,11,13,14,13,8,1,1,1,1,1,1,6,14,7,6,5,4,3,5,7,7,1,1,1,2,3,3,3,5,8,6,9,5,7,8,4,4,3,3,1,1,1,1,7,9,8,9,10,14,13,8,1,1,1,1]},
  {title:'کنسرتِ تنهایی',cat:'نوری',ink:'#3a415a',art:portrait(4),
   verse:'می‌آآآو… این قسمت رو با من بخون!',duration:14,
   levels:[1,1,1,6,13,12,7,13,10,8,6,4,1,1,1,1,1,1,1,6,12,13,14,13,11,10,9,7,3,1,1,1,1,1,1,1,5,12,14,11,9,7,4,2,1,1,1,1,1,1,1,1,6,12,12,7,5,4,3,1,1,1,1,1,1,1,1,2,9,12,9,14,13,10,10,7,1,1,1,1]},
  {title:'قوطی رو باز کن',cat:'زیتون',ink:'#785627',art:portrait(5),
   verse:'تق! صدای قوطی بود یا خواب دیدم؟',duration:11,
   levels:[1,1,1,1,8,13,14,14,10,8,6,2,1,1,1,1,1,1,1,1,4,9,13,10,8,5,2,1,1,1,1,1,1,1,1,1,4,9,12,11,6,5,2,1,1,1,1,1,2,2,2,2,6,12,13,13,11,8,3,2,2,2,2,1,1,1,1,1,4,5,8,9,7,8,4,1,1,1,1,1]},
  {title:'پشمام کو؟',cat:'تافی',ink:'#37636c',art:portrait(6),
   verse:'میووو… با این همه پشم یه گربه دیگه بساز.',duration:13,
   levels:[1,1,1,9,13,9,6,6,7,7,6,6,1,1,1,1,1,1,1,3,10,9,10,11,11,10,8,5,1,1,1,1,1,2,2,2,9,6,8,9,8,8,6,5,2,2,2,1,1,1,2,4,13,14,11,9,6,7,5,3,1,1,1,1,1,1,1,3,11,12,13,14,11,9,6,3,1,1,1,1]},
  {title:'پشتِ در',cat:'ابری',ink:'#33446f',art:portrait(7),
   verse:'میو؟ درو باز کن. حالا ببند. حالا باز کن.',duration:13,
   levels:[1,1,1,7,10,13,8,5,3,3,6,3,1,1,1,1,1,1,1,2,5,10,8,6,6,5,4,1,1,1,1,1,1,1,1,2,8,11,7,6,5,4,3,2,1,1,1,1,1,1,1,1,5,8,8,12,11,6,3,1,1,1,1,1,1,1,1,3,8,11,12,14,8,5,5,2,1,1,1,1]},
  {title:'بغلم کن',cat:'نخود',ink:'#335893',art:portrait(0,'portraits-2'),
   verse:'میو! از این پایین فقط جوراباتو می‌بینم.',duration:11,
   levels:[1,4,10,9,6,4,1,1,3,11,11,8,5,3,1,9,13,9,5,4,1,1,1,1,7,13,11,9,7,1,1,1,1,3,14,12,6,2,1,7,9,8,5,4,2,1,1,1,1,6,10,5,3,1,1,1,1,4,11,12,6,5,3,1,6,9,10,8,9,10,5,1,1,1,7,12,8,5,5,4]},
  {title:'الو، میو؟',cat:'پاپیون',ink:'#8a4922',art:portrait(1,'portraits-2'),
   verse:'الو؟ میو؟ هفت بار گفتم میو، چرا جواب نمی‌دی؟',duration:14,
   levels:[1,1,4,11,14,9,3,1,1,1,1,1,1,6,10,12,6,1,1,1,1,1,1,1,5,9,12,7,2,1,1,1,1,1,2,8,12,10,6,3,1,1,1,1,1,1,4,9,12,7,4,2,1,1,1,1,1,2,7,10,12,10,3,1,1,1,1,1,1,7,12,8,3,1,1,1,1,1,1,1]},
  {title:'جیک یا میو؟',cat:'فلفل',ink:'#256577',art:portrait(2,'portraits-2'),
   verse:'جیک جیک… میو؟ گنجشکه فهمید گربه‌ام؟',duration:9,
   levels:[4,5,7,13,12,9,4,1,1,1,3,3,12,14,7,13,7,5,3,1,3,4,5,5,12,11,12,4,2,2,2,3,6,6,6,3,2,2,3,10,8,7,3,3,3,2,3,4,5,8,5,5,3,3,3,3,12,8,4,3,3,6,8,6,3,3,2,3,10,11,6,6,3,6,4,4,5,6,4,3]},
  {title:'جعبه مال منه!',cat:'موکا',ink:'#574478',art:portrait(3,'portraits-2'),
   verse:'میو! هرچی توشه مال تو، خود جعبه مال من.',duration:4,
   levels:[4,9,9,12,13,14,14,14,12,9,5,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,6,7,7,8,7,7,6,6,5,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,8,11,11,12,11,10,8,7,7,6,5,4,2,1,1,1,1,1]},
  {title:'بریم حیاط؟',cat:'انبه',ink:'#486128',art:portrait(4,'portraits-2'),
   verse:'میاااو… اون پروانهٔ زرده باز اومده!',duration:8,
   levels:[1,2,5,10,10,8,6,5,6,5,5,4,4,3,3,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,4,6,9,9,10,10,12,11,14,8,5,3,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,6,9,11,9,11,8,7,6,4,2,1,1,1,1,1]},
  {title:'پنج دقیقه دیگه',cat:'برفی',ink:'#293e79',art:portrait(5,'portraits-2'),
   verse:'خُررر… پاتو تکون نده، تازه خوابم برده.',duration:7,
   levels:[4,5,6,4,4,4,5,12,7,4,12,5,4,4,5,9,10,11,10,8,8,9,9,8,12,12,11,8,9,10,10,8,9,8,7,7,6,5,6,10,9,8,8,6,6,6,7,6,7,6,7,7,7,9,9,8,8,7,7,7,10,14,12,12,11,7,7,11,12,12,11,11,7,8,8,7,6,9,8,5]}
]
const all=tracks.map((_,i)=>i)
const art=i=>tracks[i].art
const fa=n=>n.toLocaleString('fa-IR')
const icon=n=>'<i data-lucide="'+n+'"></i>', btn=(a,n,label,c='')=>'<button class="'+c+'" data-a="'+a+'" aria-label="'+label+'">'+icon(n)+'</button>'
const draw=()=>lucide.createIcons({attrs:{'aria-hidden':'true','stroke-width':1.75}})
const root=document.documentElement
function syncSnow(){
 const snow=$('.snowfall')
 snow.hidden=!root.classList.contains('christmas')||reduced.matches||state.snow===false
 if(snow.hidden||snow.childElementCount)return
 // Stagger the flakes across the viewport from the first frame.
 const flakes=document.createDocumentFragment()
 for(let i=0;i<72;i++){
   const flake=document.createElement('i')
   const size=i%5===0?5:i%3===0?2:3
   const seconds=20-2.4*size+Math.random()*5
   flake.style.left=Math.random()*100+'%'
   flake.style.setProperty('--size',size+'px')
   flake.style.setProperty('--drift',(Math.random()-.5)*140+'px')
   flake.style.animationDuration=seconds+'s'
   flake.style.animationDelay=-Math.random()*seconds+'s'
   flakes.append(flake)
 }
 snow.append(flakes)
}
function applyTheme(){
 const festive=root.classList.contains('christmas')
 const logo=festive?'logo-christmas.svg':'logo.svg'
 $('.brand img').src=logo
 $('link[rel=icon]').href=logo
 syncSnow()
 $('meta[name="theme-color"]').content=getComputedStyle(root).getPropertyValue('--night').trim()
 // Cover failures are scoped to one theme. Try the original art before the logo.
 for(const [name,cls] of [['midnight','mochi'],['portraits','portraits'],['portraits-2','portraits-2']]){
   const image=new Image()
   const body=document.body
   if(cls==='mochi')image.fetchPriority='high'
   if(festive){
     image.onerror=()=>{
       body.classList.add('fallback-'+cls)
       image.onerror=()=>body.classList.add('missing-'+cls)
       image.src=name+'.webp'
     }
     image.src='christmas-'+cls+'.webp'
   }else{
     image.onerror=()=>body.classList.add('missing-'+cls)
     image.src=name+'.webp'
   }
 }
}
function themeSwitch(){
 const checked=root.classList.contains('christmas')
 return `<button class="option" data-a="theme" role="switch" aria-checked="${checked}">
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 6 9h3l-5 5h4l-5 5h18l-5-5h4l-5-5h3ZM12 19v3"/></svg>
  تم کریسمس<span class="switch-track" aria-hidden="true"></span>
 </button>
 <button class="option" data-a="snow" role="switch" aria-checked="${state.snow!==false}">
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h20M12 2v20m8-6-4-4 4-4M4 8l4 4-4 4M16 4l-4 4-4-4m0 16 4-4 4 4"/></svg>
  بارش برف<span class="switch-track" aria-hidden="true"></span>
 </button>`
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
  $('.songs').innerHTML=ids.length?cards(ids):'<p class="empty">میوهایی که می‌شنوی اینجا می‌مونن</p>'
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
reduced.addEventListener('change',syncSnow)
function stage(){
 const panel=$('.stage')
 if(!panel)return
 if(panel.dataset.song!==String(current)){
   panel.dataset.song=current
   panel.innerHTML=`<div class="winter-scene" aria-hidden="true"></div>
   <div class="records" dir="ltr">
     <div class="vinyl" aria-hidden="true"><div class="label">${art(current)}</div></div>
     <button class="jacket" data-a="full" aria-label="باز کردن پخش‌کنندهٔ ${tracks[current].title}">${art(current)}</button>
   </div>
   <div class="console">
     <div class="caption" aria-live="polite"><h1 class="ts-title">${tracks[current].title}</h1>
       <p>${tracks[current].cat}</p></div>
     ${progress()}
     <div class="transport"></div>
     <div class="extras">${like(current)}${btn('add:'+current,'circle-plus','افزودن به پلی‌لیست')}
       ${btn('queue','list-music','صف پخش')}${btn('lyrics','quote','متن میو')}${btn('share','share-2','اشتراک‌گذاری')}</div>
   </div>`
   bindSwipe($('.records'))
   direct()
   if(!reduced.matches)panel.querySelector('.jacket').animate([{opacity:.72,transform:'translateX(-8px)'},{opacity:1,transform:'translateX(0)'}],{duration:240,easing:'cubic-bezier(.22,1,.36,1)'})
 }
 panel.querySelector('.transport').innerHTML=mode('repeat')+controls()+mode('shuffle')
}
function cards(ids){
 return ids.map(i=>`<article data-id="${i}" class="album" style="view-transition-name:record-${i}">
  <button class="record" data-a="track:${i}">
   <span class="print">${art(i)}<span class="mark">${icon('play')}${icon('pause')}</span></span>
   ${info(i)}
  </button>
  ${btn('more:'+i,'ellipsis','گزینه‌های '+tracks[i].title)}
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
  <span class="info"><b><bdi>${esc(l.name)}</bdi></b><small>${fa(l.ids.length)} میو</small></span>${icon('chevron-left')}</a>`
}
function library(){
 return '<div class="heading"><h1>کتابخانه</h1><button class="pill" data-a="create">'+icon('plus')+'پلی‌لیست جدید</button></div>'+
  '<section class="playlists">'+state.lists.map(playlistView).join('')+'</section>'+
  '<h2>دوست‌داشتنی‌ها</h2>'+ (state.likes.length?rows(state.likes):blank('heart','هنوز میویی اینجا نیست','قلب کنار هر میو رو بزن تا اینجا ذخیره بشه'))
}
function blank(symbol,title,copy){
 return '<div class="empty">'+icon(symbol)+'<b>'+title+'</b><p>'+copy+'</p><a href="#">شنیدن میوها</a></div>'
}
function normal(s){return s.replace(/[َُِ\s‌]/g,'').replace(/ي/g,'ی').replace(/ك/g,'ک')}
function find(query){
 const found=all.filter(i=>normal(tracks[i].title+tracks[i].cat).includes(normal(query)))
 return found.length?rows(found):blank('search','میویی پیدا نشد','بخشی از اسم گربه یا میو رو بنویس')
}
function showQueue(){
 sheet('<h2>صف پخش</h2><div class="queue">'+(queue.length?rows(queue):blank('list-music','صف پخش خالیه','یه میو انتخاب کن'))+'</div>')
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
    ${catboyArt}
    <h1>میورای ویژه</h1>
    <p>فقط یک میو، اون هم از خودِ کت‌بوی</p>
    <strong><bdi dir="ltr">${fa(100000000)}</bdi> <span>تومان</span></strong>
    <button class="pill" data-a="buy">${icon('crown')} خرید اشتراک</button>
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
let state=restore(),current=0,queue=all,repeat=false,shuffle=false,editing=-1,pending=null,timer
function save(){try{localStorage.miora=JSON.stringify(state)}catch{toast('ذخیره در مرورگر ممکن نشد')}}
function toast(s){const el=$('output');(dlg.open?dlg:document.body).append(el);el.textContent=s;clearTimeout(timer);timer=setTimeout(()=>el.textContent='',3000)}
function info(i){return '<span class="info"><b>'+tracks[i].title+'</b><small>'+tracks[i].cat+'</small></span>'}
function like(i){return btn('like:'+i,'heart','پسندیدن '+tracks[i].title,state.likes.includes(i)?'liked':'')}
function rows(ids){return ids.map(i=>`<div class="row" data-id="${i}"><button class="track" data-a="track:${i}"><span class="thumb">${art(i)}<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span></span>${info(i)}</button><small>${clock(tracks[i].duration)}</small>${like(i)}${btn('add:'+i,'circle-plus','افزودن به پلی‌لیست')}${editing<0?'':btn('remove:'+i,'minus','حذف از فهرست')}</div>`).join('')||'<p>هنوز میویی اینجا نیست</p>'}
function render(){
let page=location.hash.slice(1),html='',lib=page==='library'||page.startsWith('list-')
editing=-1
navigation(lib?'library':page.startsWith('song-')?'':page)
if(page==='search')html='<h1>جستجو</h1><div class="searchbox">'+icon('search')+'<input type="search" name="query" dir="auto" autocomplete="off" placeholder="اسم گربه یا میو" aria-label="جستجو"></div><section class="results">'+rows(all)+'</section>'
else if(page==='library')html=library()
else if(page.startsWith('list-')&&state.lists[+page.slice(5)]){
editing=+page.slice(5);let l=state.lists[editing]
html='<h1><bdi>'+esc(l.name)+'</bdi></h1><button class="pill" data-a="pick">افزودن میو</button> <button class="pill" data-a="send">اشتراک فهرست</button>'+rows(l.ids)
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
  const bars=tracks[current].levels.map((v,i)=>`M${i*4+2} ${16-v}v${v*2}`).join('')
  return `<div class="progress" dir="ltr">
    <small class="elapsed">۰:۰۰</small>
    <div class="seek">
      <svg class="wave" viewBox="0 0 320 32" preserveAspectRatio="none" aria-hidden="true">
        <path d="${bars}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.4"/>
        <path class="played" d="${bars}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.4"/>
      </svg>
      <input type="range" min="0" max="1000" value="0" dir="ltr" aria-label="زمان پخش">
    </div>
    <small>${clock(tracks[current].duration)}</small>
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
 document.body.style.setProperty('--ink',tracks[current].ink)
 document.body.classList.toggle('spinning',!audio.paused&&!audio.error)
 stage()
 $('#mini').innerHTML=`<div class="now">
    <button class="track" data-a="full" aria-label="پخش‌کنندهٔ کامل، ${tracks[current].title} از ${tracks[current].cat}">${art(current)}${info(current)}</button>
    ${like(current)}</div>
    <div class="center"><div class="transport">${mode('repeat')}${controls()}${mode('shuffle')}</div>${progress()}</div>
    <div class="extra">${btn('queue','list-music','صف پخش')}${btn('mute',audio.muted||!audio.volume?'volume-x':'volume-2','قطع یا وصل صدا')}
    <input dir="ltr" type="range" class="volume" aria-label="بلندی صدا" value="${audio.muted?0:Math.round(audio.volume*100)}">
    ${btn('full','maximize-2','باز کردن پخش‌کننده')}</div>`
 if($('#large'))$('#large').innerHTML=`<div class="bigArt">${art(current)}</div><div class="details">
    <div class="large-title">${like(current)}<div><h2>${tracks[current].title}</h2>${tracks[current].cat}</div>${btn('add:'+current,'circle-plus','افزودن')}</div>
    ${progress()}<div class="transport">${mode('repeat')}${controls()}${mode('shuffle')}</div>
    <div class="line">${btn('queue','list-music','صف پخش')}${btn('share','share-2','اشتراک')}</div>
    <details ${lyricsOpen?'open':''}><summary>متن میو</summary>${tracks[current].verse}</details></div>`
 syncPlayback()
 tick()
 if(key&&parent)parent.querySelector('[data-a="'+key+'"]')?.focus({preventScroll:true})
}
function tick(){
 const duration=Number.isFinite(audio.duration)?audio.duration:tracks[current].duration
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
   artEl.animate([{transformOrigin:'0 0',transform:'translate('+(before.left-after.left)+'px,'+(before.top-after.top)+'px) scale('+before.width/after.width+')'},{transformOrigin:'0 0',transform:'none'}],{duration:360,easing:'cubic-bezier(.22,1,.36,1)'})
 }
}

function sheet(content){if(dlg.querySelector('output'))document.body.append($('output'));dlg.scrollTop=0;dlg.setAttribute('aria-label',content.match(/<h2>([^<]+)/)?.[1]||'پخش‌کننده');dlg.innerHTML='<div class="bar"></div>'+btn('close','x','بستن','close')+content;dlg.showModal();draw()}
dlg.addEventListener('close',()=>{if(!dlg.open){if(dlg.querySelector('output'))document.body.append($('output'));dlg.replaceChildren()}})
function option(a,n,t){return '<button class="option" data-a="'+a+'">'+icon(n)+'<bdi>'+esc(t)+'</bdi></button>'}
function go(a){dlg.close();location.hash=a==='home'?'':a}
function toggle(arr,i){if(arr.includes(i))arr.splice(arr.indexOf(i),1);else arr.unshift(i);save()}
async function share(hash){
let url=location.href.split('#')[0]+'#'+hash
try{if(navigator.share)await navigator.share({title:'Miora',url});else{await navigator.clipboard.writeText(url);toast('لینک کپی شد')}}catch(e){if(e.name!=='AbortError')prompt('لینک میورا',url)}
}
function pick(){sheet('<h2>انتخاب میوها</h2>'+all.map(i=>option('select:'+i,state.lists[editing].ids.includes(i)?'check':'plus',tracks[i].title)).join('')+'<button class="pill" data-a="close">تمام</button>')}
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
case 'menu':sheet('<h2>میورا</h2>'+option('gold','crown','خرید اشتراک ویژه')+themeSwitch()+option('recent','history','تازه شنیدی')+option('about','info','دربارهٔ میورا'));break
case 'snow':
 state.snow=state.snow===false
 el.setAttribute('aria-checked',state.snow)
 syncSnow()
 save()
 break
case 'theme':{
 const festive=root.classList.toggle('christmas')
 el.setAttribute('aria-checked',festive)
 applyTheme()
 try{localStorage.setItem('miora.theme',festive?'christmas':'classic')}catch{toast('تنظیم تم در مرورگر ذخیره نشد')}
 break
}
case 'about':
  sheet(`<h2>دربارهٔ میورا</h2>
    <p>میورا ${fa(tracks.length)} قطعه از صدای واقعی گربه‌ها داره. اسم‌ها، تصویرها و متن میوها خیالی‌ان. این مجموعه برای استفادهٔ غیرتجاریه.</p>
    <p>برای میوهای جدید، بخش‌هایی از ضبط‌ها رو برش زدیم و بلندی صدا رو تنظیم کردیم. <a href="tracks.txt">فهرست کامل منابع و برش‌ها</a></p>
    <p dir="ltr"><a href="https://doi.org/10.5281/zenodo.4008297">CatMeows v1.0.2</a> · L. A. Ludovico, S. Ntalampiras, G. Presti, S. Cannas, M. Battini, S. Mattiello (2020) · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></p>
    <p dir="ltr">Freesound · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a><br>
      <a href="https://freesound.org/people/Luke100000/sounds/476918/">Luke100000</a> ·
      <a href="https://freesound.org/people/Kinoton/sounds/584895/">Kinoton</a> ·
      <a href="https://freesound.org/people/mcroce/sounds/234333/">mcroce</a> ·
      <a href="https://freesound.org/people/KVV_Audio/sounds/728095/">KVV_Audio</a> ·
      <a href="https://freesound.org/people/dreamstobecome/sounds/424357/">dreamstobecome</a></p>
    <p dir="ltr"><a href="https://www.flickr.com/photos/77682540@N00/3392069087/">Chirping Holly</a> · Ali T · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> (edited audio)<br>
      <a href="https://commons.wikimedia.org/wiki/File:Meow_of_a_pleading_cat.oga">Meow of a pleading cat</a> · Heismark · Public domain</p>
    <p dir="ltr"><a href="OFL.txt">Vazirmatn</a> · <a href="icons-license.txt">Lucide</a></p>`)
  break
case 'buy':sheet('<div class="refusal">'+catboyArt+'<h2>کت‌بوی گفت نه</h2><p>کت‌بوی فعلاً راضی نیست میوش پخش بشه</p><button class="pill" data-a="home">برگشت به خانه</button></div>');break
case 'filter':
  setShelf(x);break
case 'lyrics':
  sheet('<h2>متن میو</h2><p class="verse">'+tracks[current].verse+'</p>');break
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
case 'new':sheet('<h2>ساخت پلی‌لیست</h2><form><input required name="title" dir="auto" autocomplete="off" maxlength="35" placeholder="اسم پلی‌لیست" aria-label="اسم پلی‌لیست"><p>دوستات با لینک پلی‌لیست می‌تونن نسخهٔ خودشون رو ویرایش کنن و برات بفرستن</p><button class="pill">ساختن</button></form>');break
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
   audio.currentTime=(audio.duration||tracks[current].duration)*ratio
   tick()
 }
 if(t.type==='search'){ $('.results').innerHTML=find(t.value);syncPlayback() }
}
document.querySelector('.skip').onclick=e=>{e.preventDefault();main.focus()}
function route(){dlg.close();scrollTo(0,0);let hash=location.hash.slice(1)
if(hash.startsWith('mix-')){
try{let {name,ids}=JSON.parse(decodeURIComponent(hash.slice(4)))
if(typeof name==='string'&&name.length<=35&&Array.isArray(ids)&&ids.length<=all.length&&ids.every(i=>all.includes(i))){
let index=state.lists.findIndex(l=>l.name===name&&l.ids.join()===ids.join())
if(index<0){index=state.lists.push({name,ids:[...new Set(ids)]})-1;save()}
history.replaceState(null,'','#list-'+index)
}}catch{}}
render()
const song=/^song-(\d+)$/.exec(hash)
if(song&&all.includes(Number(song[1]))){
 audio.pause()
 current=Number(song[1])
 queue=all
 audio.src=current+'.wav'
 player()
}
}
window.onhashchange=()=>transition(route)
applyTheme()
route();player()
