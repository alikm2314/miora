const $=s=>document.querySelector(s), main=$('main'), audio=$('audio'), dlg=$('dialog')
const titles=['شامِ نیمه‌شب','شونه نزن!','کجایی آدمیزاد؟','یه لقمه دیگه','نازمو بکش','کنسرتِ تنهایی','قوطی رو باز کن','پشمام کو؟','پشتِ در']
const cats=['موچی','فندق','دودی','دارچین','پشمک','نوری','زیتون','تافی','ابری']
const lyrics=['میووو… ساعت سه شد، ظرفم هنوز خالیه!','میو میو! با همین موهای ژولیده خوشگلم.','میاااو… دو دقیقه‌ست رفتی، دو سال شد!','میو؟ سهم اون یکی رو هم می‌خورم.','میو میو، فقط زیر چونه‌م لطفاً.','می‌آآآو… این قسمت رو با من بخون!','تق! صدای قوطی بود یا خواب دیدم؟','میووو… با این همه پشم یه گربه دیگه بساز.','میو؟ درو باز کن. حالا ببند. حالا باز کن.']
const colors=['395cc0 f3bc61','aa6038 ffe5bd','377470 9faec6','674e9e ef924d','4269aa fff5dc','a08438 364263','588057 ffc379','874c34 f9dfac','5145a4 c0caf0']
const fa=n=>n.toLocaleString('fa-IR'),dur=[12,19,15,12,15,14,11,13,13]
const icon=n=>'<i data-lucide="'+n+'"></i>', btn=(a,n,label,c='')=>'<button class="'+c+'" data-a="'+a+'" aria-label="'+label+'">'+icon(n)+'</button>'
const draw=()=>lucide.createIcons()
function art(i,hero=false){
let [bg,fur]=colors[i].split(' ').map(x=>'#'+x),ink='#111c37',light='#fff4d6',accent=['#d6ed85','#80e4dc','#f8cb73'][i%3]
return `<svg aria-hidden="true" class="art" viewBox="0 0 300 300" fill="${fur}">
${hero?'':'<rect width="300" height="300" fill="'+bg+'"/>'}
<circle cx="150" cy="151" r="136" fill="${accent}" opacity=".16"/>
<circle cx="150" cy="151" r="118" fill="${accent}" opacity=".19"/>
<g fill="${accent}"><path d="M32 40q2 14 13 15-12 2-13 15-3-13-14-15 12-2 14-15M254 21q3 21 20 22-17 3-20 21-4-18-20-21 16-1 20-22M269 217q1 12 12 14-11 1-12 13-2-12-13-13 11-2 13-14"/></g>
<g transform="rotate(${[-7,8,-5,10,0,-9,6,0,-4][i]} 150 165)" stroke="${ink}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
<path d="M64 324Q72 214 150 216T236 324"/>
<path d="M103 323Q104 249 150 247T197 323" fill="${light}" stroke="none"/>
<path d="M47 159C28 17 267 0 251 162" stroke-width="22" fill="none"/><path d="M47 159C28 17 267 0 251 162" stroke="${accent}" stroke-width="9" fill="none"/>
<path d="M58 149Q49 96 62 43Q68 31 117 86Q151 77 183 86Q230 30 238 43Q250 88 242 146C293 286 8 286 58 149Z"/>
<path d="M71 111 73 63 101 94M199 94 227 63 229 111" stroke="none" fill="#bb673b"/>
<path d="M131 92l3 13m16-16v24m18-21-3 13" stroke="${ink}" opacity=".35" stroke-width="9"/>
<ellipse cx="150" cy="199" rx="66" ry="43" fill="${light}" stroke="none"/>
${[110,190].map(x=>i%3==0?'<path d="M'+(x-15)+' 157q14 16 30 0" fill="none" stroke-width="8"/>':i%3==1?'<path d="M'+(x-14)+' 160q14-21 28 0" fill="none" stroke-width="8"/>':'<circle cx="'+x+'" cy="155" r="12" fill="'+ink+'"/><circle cx="'+(x-3)+'" cy="151" r="5" stroke="none" fill="white"/>').join('')}
<path d="M143 177h14l-7 6z" fill="${ink}"/><path d="M130 191q10 13 20-5 10 18 20 5" fill="none"/>
${i%2?'<path d="M140 198q9 28 20 0" fill="#ef8552"/>':''}
<path d="M87 182l-25-6m25 19-26 4m152-17 25-6m-25 19 26 4" stroke-width="4"/>
${[29,232].map(x=>'<rect x="'+x+'" y="128" width="39" height="74" rx="18" fill="'+ink+'"/><rect x="'+(x<100?21:250)+'" y="141" width="29" height="49" rx="13" fill="'+accent+'"/>').join('')}
<path d="M71 221Q80 281 152 270" fill="none"/><rect x="137" y="260" width="32" height="17" rx="8" fill="${accent}"/></g></svg>`}
let state=JSON.parse(localStorage.miora||'{"likes":[],"lists":[],"recent":[]}'),current=0,queue=titles.map((_,i)=>i),repeat=false,shuffle=false,editing=-1,pending=null,timer
function save(){localStorage.miora=JSON.stringify(state)}
function toast(s){$('output').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('output').textContent='',2800)}
function info(i){return '<span class="info"><b>'+titles[i]+'</b><small>'+cats[i]+'</small></span>'}
function like(i){return btn('like:'+i,'heart','پسندیدن '+titles[i],state.likes.includes(i)?'liked':'')}
function rows(ids){return ids.map(i=>`<div class="row" data-id="${i}"><button class="track" data-a="track:${i}">${art(i)}${info(i)}</button><small>۰:${fa(dur[i])}</small>${like(i)}${btn('add:'+i,'circle-plus','افزودن به پلی‌لیست')}${editing<0?'':btn('remove:'+i,'minus','حذف از فهرست')}</div>`).join('')||'<p>هنوز میویی اینجا نیست.</p>'}
const all=titles.map((_,i)=>i)
function render(){
let page=location.hash.slice(1),html='',lib=page==='library'||page.startsWith('list-')
editing=-1
$('nav').innerHTML=[['','house','خانه'],['search','search','جستجو'],['library','library','کتابخانه'],['create','plus','ساختن']].map(([a,n,l])=>`<button class="${(lib?'library':page)===a?'active':''}" data-a="${a||'home'}">${icon(n)}${l}</button>`).join('')
if(page==='search')html='<h1>جستجو</h1><input type="search" placeholder="اسم میو یا گربه…" aria-label="جستجو"><section>'+rows(all)+'</section>'
else if(page==='library')html='<h1>کتابخانه</h1><button class="pill" data-a="create">＋ ساخت پلی‌لیست</button>'+state.lists.map((l,i)=>'<button class="option" data-a="list-'+i+'">'+icon('list-music')+esc(l.name)+' · '+fa(l.ids.length)+' میو</button>').join('')+'<h2>دوست‌داشتنی‌ها</h2>'+rows(state.likes)
else if(page.startsWith('list-')&&state.lists[+page.slice(5)]){
editing=+page.slice(5);let l=state.lists[editing]
html='<h1>'+esc(l.name)+'</h1><button class="pill" data-a="pick">افزودن میو</button> <button class="pill" data-a="send">اشتراک فهرست</button>'+rows(l.ids)
}else if(page==='recent')html='<h1>تازه شنیدی</h1>'+rows(state.recent)
else if(page==='gold')html=`<article>${icon('crown')}<h1>میورای ویژه</h1><p>دسترسی به یک فایل میمویی خاص از کت‌بوی افسانه‌ای</p><strong>۱۰۰٬۰۰۰٬۰۰۰ تومان</strong><button class="pill" data-a="buy">خرید اشتراک</button><small>فقط برای شوخی · بدون پرداخت واقعی</small><button data-a="home">برگشت</button></article>`
else html=`<div class="hero"><div><label>${icon('audio-lines')} میوی منتخب</label><h1>شامِ نیمه‌شب</h1><p>موچی · اجرای زنده کنار یخچال</p><button class="pill" data-a="hero">${icon('play')} پخش میو</button></div>${art(0,true)}</div>
<h2>میوهای محبوب <button data-a="random">${icon('shuffle')} پخش تصادفی</button></h2><div class="cards">${[1,2,3,4,5].map(i=>'<button data-a="track:'+i+'">'+art(i)+info(i)+'</button>').join('')}</div><h2>همهٔ میوها</h2>${rows(all)}`
main.innerHTML=html;draw();if(page==='search')$('input').focus()
}
function esc(t){let e=document.createElement('div');e.textContent=t;return e.innerHTML}

function controls(){return '<div class="controls" dir="ltr">'+btn('prev','skip-back','قبلی')+btn('play',audio.paused?'play':'pause',audio.paused?'پخش':'مکث','play')+btn('next','skip-forward','بعدی')+'</div>'}
function progress(){return '<input type="range" min="0" max="1000" value="0" dir="ltr" aria-label="زمان پخش">'}
function player(){
$('#mini').innerHTML='<button class="track" data-a="full">'+art(current)+info(current)+'</button>'+like(current)+controls()+progress()
if($('#large'))$('#large').innerHTML=art(current)+'<h2>'+titles[current]+'</h2>'+cats[current]+progress()+'<div class="line">'+btn('repeat','repeat-1','تکرار',repeat?'active':'')+controls()+btn('shuffle','shuffle','تصادفی',shuffle?'active':'')+'</div><div class="line">'+like(current)+btn('add:'+current,'circle-plus','افزودن')+btn('share','share-2','اشتراک')+'</div><details><summary>متن میو</summary>'+lyrics[current]+'</details>'
draw();tick()
}
function tick(){document.querySelectorAll('[type=range]').forEach(el=>{let t=audio.currentTime/audio.duration||0;el.value=t*1000;el.style.setProperty('--t',t*100+'%')})}
function play(i){
current=i;audio.src=i+'.wav';audio.play().catch(e=>{if(e.name!=='AbortError')toast('پخش نشد، دوباره امتحان کن')})
state.recent=[i,...state.recent.filter(x=>x!==i)];save();player()
}
function step(n){let k=queue.indexOf(current);play(queue[(k+(shuffle&&queue.length>1?1+Math.floor(Math.random()*(queue.length-1)):n)+queue.length)%queue.length])}
audio.onplay=audio.onpause=player;audio.ontimeupdate=tick;audio.onended=()=>step(1)
function sheet(content){dlg.innerHTML='<div class="bar"></div>'+btn('close','x','بستن','close')+content;dlg.showModal();draw()}
function option(a,n,t){return '<button class="option" data-a="'+a+'">'+icon(n)+esc(t)+'</button>'}
function go(a){dlg.close();location.hash=a==='home'?'':a}
function toggle(arr,i){if(arr.includes(i))arr.splice(arr.indexOf(i),1);else arr.unshift(i);save()}
async function share(hash){
let url=location.href.split('#')[0]+'#'+hash
try{if(navigator.share)await navigator.share({title:'Miora',url});else{await navigator.clipboard.writeText(url);toast('لینک کپی شد')}}catch(e){if(e.name!=='AbortError')prompt('لینک میورا',url)}
}
function pick(){sheet('<h2>انتخاب میوها</h2>'+all.map(i=>option('select:'+i,state.lists[editing].ids.includes(i)?'check':'plus',titles[i])).join('')+'<button class="pill" data-a="close">تمام</button>')}
document.onclick=e=>{
let el=e.target.closest('[data-a]')
if(!el){if(e.target===dlg&&e.clientY<dlg.getBoundingClientRect().top)dlg.close();return}
let [a,x]=el.dataset.a.split(':'),i=+x
switch(a){
case 'close':dlg.close();break
case 'menu':sheet('<h2>میورا</h2>'+option('gold','crown','خرید اشتراک ویژه')+option('recent','history','تازه شنیدی')+option('about','info','دربارهٔ میورا'));break
case 'about':sheet(`<h2>دربارهٔ میورا</h2><p>۹ قطعه از میوهای واقعی، با اسم‌ها، تصویرها و شعرهای خیالی. هر قطعه از پنج صدای تنظیم‌شده از نظر بلندی ساخته شده. استفاده غیرتجاری است.</p><p dir="ltr"><a href="https://doi.org/10.5281/zenodo.4008297">CatMeows v1.0.2</a> · L. A. Ludovico, S. Ntalampiras, G. Presti, S. Cannas, M. Battini, S. Mattiello (2020) · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a> · <a href="tracks.txt">Tracks</a> · <a href="OFL.txt">Vazirmatn</a> · <a href="icons-license.txt">Lucide</a></p>`);break
case 'buy':sheet('<h2>کت‌بوی گفت نه!</h2><p>متأسفانه فعلاً کت‌بوی مورد نظر راضی نیست که فایلش پخش بشه.</p><button class="pill" data-a="home">برگشت به خانه</button>');break
case 'hero':queue=all;shuffle=false;play(0);break
case 'random':queue=all;shuffle=true;step(1);break
case 'track':queue=Array.from(document.querySelectorAll('[data-id]'),r=>+r.dataset.id);if(!queue.includes(i))queue=all;play(i);break
case 'play':if(!audio.src)play(current);else if(audio.paused)audio.play().catch(()=>toast('دوباره امتحان کن'));else audio.pause();break
case 'full':sheet('<div id="large"></div>');player();break
case 'prev':step(-1);break
case 'next':step(1);break
case 'repeat':audio.loop=repeat=!repeat;player();break
case 'shuffle':shuffle=!shuffle;player();break
case 'share':share('song-'+current);break
case 'send':share('mix-'+encodeURIComponent(JSON.stringify(state.lists[editing])));break
case 'like':toggle(state.likes,i);document.querySelectorAll('[data-a="like:'+i+'"]').forEach(b=>b.classList.toggle('liked',state.likes.includes(i)));if(location.hash==='#library')render();break
case 'add':pending=i;sheet('<h2>افزودن به پلی‌لیست</h2>'+option('new','plus','پلی‌لیست جدید')+state.lists.map((l,j)=>option('put:'+j,l.ids.includes(i)?'check':'list-music',l.name)).join(''));break
case 'put':{let ids=state.lists[i].ids;if(!ids.includes(pending))ids.push(pending);save();dlg.close();if(editing>=0||location.hash==='#library')render();toast('در پلی‌لیست ذخیره شد');break}
case 'create':pending=null
case 'new':sheet('<h2>ساخت پلی‌لیست</h2><form><input required maxlength="35" placeholder="اسم پلی‌لیست" aria-label="اسم پلی‌لیست"><p>بعد از ساخت، لینک فهرست رو برای دوستات بفرست تا نسخهٔ خودشون رو ویرایش کنن و برگردونن.</p><button class="pill">ساختن</button></form>');break
case 'remove':toggle(state.lists[editing].ids,i);render();break
case 'pick':pick();break
case 'select':toggle(state.lists[editing].ids,i);render();pick();break
default:go(a)
}}
document.onsubmit=e=>{e.preventDefault();let name=$('form input').value.trim();if(!name)return;state.lists.push({name,ids:pending===null?[]:[pending]});save();go('list-'+(state.lists.length-1))}
document.oninput=e=>{let t=e.target;if(t.type==='range'&&audio.duration)audio.currentTime=audio.duration*t.value/1000
if(t.type==='search'){ $('section').innerHTML=rows(all.filter(i=>(titles[i]+cats[i]).replace(/[ِ‌]/g,'').includes(t.value.trim().replace(/[ِ‌]/g,''))));draw()}}
function route(){dlg.close();scrollTo(0,0);let hash=location.hash.slice(1)
if(hash.startsWith('mix-')){
try{let {name,ids}=JSON.parse(decodeURIComponent(hash.slice(4)))
if(typeof name==='string'&&name.length<=35&&Array.isArray(ids)&&ids.length<=9&&ids.every(i=>all.includes(i))){
let index=state.lists.findIndex(l=>l.name===name&&l.ids.join()===ids.join())
if(index<0){index=state.lists.push({name,ids:[...new Set(ids)]})-1;save()}
history.replaceState(null,'','#list-'+index)
}}catch{}}
render()
if(/^song-[0-8]$/.test(hash)){audio.pause();current=+hash.slice(-1);queue=all;audio.src=current+'.wav';sheet('<div id="large"></div>');player()}}
window.onhashchange=route;route();player()
