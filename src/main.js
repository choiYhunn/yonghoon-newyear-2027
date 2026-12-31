import {soundDesk} from './sound.js'
import {portraitDialog} from './portrait.js'
import {world} from './world.js'
import {moves,byId} from './moves.js'
import {encore,shows} from './encore.js'
import {stunts,stuntIds,medley} from './stunts.js'
import {fabrics} from './costumes.js'
import {decorate,icon} from './icons.js'
import {sparkles} from './effects.js'
import {postcard} from './postcard.js'
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)]
const html=(el,str)=>{el.innerHTML=str}
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x))
const ui={stage:$('#stage'),canvas:$('#snow'),dlg:$('#panel'),content:$('#content'),music:$('#song'),loading:$('#loading')}
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
const touch=matchMedia('(pointer: coarse)').matches
const fx=ui.canvas.getContext('2d')
let game,view,layout,clock=0,prev=0,burst,move='',elapsed=0,progress=0,queue=[],sequence=[],paused=false,cycle=false,speed=1
let outfit=0,hat=0,night=false,look=0,noticeTimer,greetingTime=Infinity,drawn='',cardText='새해 복 많이 받으세요!',editing=false
const guest={active:false,name:''}
let portraitRev=0
function changePortrait(source,name=''){
 const rev=++portraitRev
 guest.active=!!source;guest.name=name
 reset()
 const host=guest.active?(name?name+'의':'나의'):'용훈이의'
 $('#host').textContent=host
 $('#host').style.fontSize=host.length>5?'.405em':'.56em'
 $('.logo').setAttribute('aria-label',host+' 2027 새해인사')
 $('#face span').textContent=guest.active?'얼굴 변경':'내 얼굴'
 $('#face').classList.toggle('selected',guest.active)
 $('.camera span').textContent=guest.active?'사진 찍기':'사진 · 영상'
 $('#take').setAttribute('aria-label',guest.active?'사진 찍기':'사진과 영상')
 $('#take').title=guest.active?'나만의 연하장':'연하장 만들기와 인사 영상'
 $('#stage').setAttribute('aria-label',(guest.active?'내':'용훈이')+' 3D 캐릭터. 드래그나 방향키로 돌리고 휠이나 두 손가락으로 확대하세요.')
 document.body.classList.toggle('guest',guest.active)
 document.body.style.removeProperty('--my-poses')
 cardText=normal
 const version=game.useFace(source)
 if(source){
  document.body.classList.add('fitting')
  game.portraits(version).then(pics=>{
   if(!pics||rev!==portraitRev)return
   document.body.style.setProperty('--my-poses','url("'+pics+'")')
   document.body.classList.remove('fitting')
  }).catch(()=>{if(rev===portraitRev)document.body.classList.remove('fitting')})
  speak(name?name+'의 새해 인사!':'나의 새해 인사!',2.5)
 }else{
  document.body.classList.remove('fitting')
  notice('내 사진과 이름을 지웠어요.')
 }
}
const normal='새해 복 많이 받으세요!'
const seen=new Set()
try{for(const id of JSON.parse(localStorage.getItem('yh-2027-moves')||'[]'))if(byId[id])seen.add(id)}catch{}
decorate()
$('#bubble').appendChild($('#player'))
const audioDesk=soundDesk(ui.music,notice)
const rows=Math.ceil((moves.length+8)/5)
document.body.style.setProperty('--sheet-height',rows*100+'%')
const thumb=n=>'<i aria-hidden="true" class="mini" style="--sx:'+n%5*25+'%;--sy:'+Math.floor(n/5)*100/(rows-1)+'%"></i>'
function miniButton(m,i,mark=''){
 return '<button data-action="'+m.id+'" aria-label="'+m.name+'">'+thumb(i)+'<span>'+m.name+'</span>'+mark+'</button>'
}
$('#more').insertAdjacentHTML('beforebegin',moves.slice(0,5).map((m,i)=>miniButton(m,i)).join(''))
const moreBadge=document.createElement('b')
moreBadge.id='new-count';moreBadge.setAttribute('aria-hidden','true')
$('#more').append(moreBadge)
function updateBadge(){
 const left=moves.filter(m=>m.genre&&!seen.has(m.id)).length
 moreBadge.hidden=!left
 moreBadge.textContent='+'+left
 $('#more').setAttribute('aria-label',left?'더보기, 새 동작 '+left+'개 남음':'더보기')
}
updateBadge()
if(touch)html($('#zoomText'),icon('zoom')+'두 손가락으로 확대')
function notice(text){
 const e=$('#notice');e.textContent=text;e.hidden=false
 clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>{e.hidden=true},2300)
}
function speak(text=normal,ttl=Infinity){
 greetingTime=clock+ttl
 if(drawn===text)return
 drawn=text
 const w=$('#words')
 if(text===normal)html(w,'새해 <b>복</b> 많이 받으세요!')
 else w.textContent=text
 w.classList.remove('pop');void w.offsetWidth;w.classList.add('pop')
}
function resize(){
 const {width:w,height:h}=$('#app').getBoundingClientRect()
 const dock=h-$('.dock').getBoundingClientRect().top
 $('#app').style.setProperty('--dock-edge',dock+'px')
 const bar=parseFloat(getComputedStyle($('#app')).getPropertyValue('--stunt-bar'))||0
 game.resize(w,h,devicePixelRatio||1,dock,bar)
 const ratio=Math.min(2,devicePixelRatio||1)
 ui.canvas.width=w*ratio;ui.canvas.height=h*ratio
 fx.setTransform(ratio,0,0,ratio,0,0)
}
function setNight(on){
 night=on;document.body.classList.toggle('night',on)
 game.night(on)
 html($('#night'),icon(on?'sun':'moon')+'<span>'+(on?'낮으로':'밤으로')+'</span>')
 $('#night').setAttribute('aria-label',on?'낮 풍경으로 전환':'밤 풍경으로 전환')
}
function panel(title,kind,content){
 audioDesk.closeMixer();audioDesk.stop()
 $('#title').textContent=title
 $('#rush').hidden=kind!=='moves'
 ui.dlg.dataset.kind=kind
 html(ui.content,content)
 if(!ui.dlg.open)ui.dlg.showModal()
 ui.dlg.scrollTop=0
}
function close(){ui.dlg.close()}
ui.dlg.addEventListener('click',e=>{
 if(e.target!==ui.dlg)return
 const r=ui.dlg.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()
})
ui.dlg.addEventListener('close',()=>{
 $('#movie')?.pause()
 audioDesk.background()
 prev=performance.now();editing=false
})
$('#close').onclick=close

function fire(x,y,type){burst={x,y,type,start:clock}}
function play(id,next=[],loop=false){
 if(!byId[id])return
 audioDesk.stop()
 document.body.classList.toggle('stunting',!!byId[id].stunt)
 move=id;queue=[...next];cycle=loop
 elapsed=progress=0;paused=false
 speak(byId[id].line)
 $$('.dock [data-action]').forEach(b=>{b.classList.toggle('current',b.dataset.action===id);b.setAttribute('aria-pressed',b.dataset.action===id)})
 $('#more').classList.toggle('current',!moves.slice(0,5).some(m=>m.id===id))
 $('#now').textContent=byId[id].name+(queue.length?' · '+(queue.length+1)+'개 남음':'')
 html($('#pause'),icon('pause'));$('#pause').setAttribute('aria-label','일시 정지')
 $('#player i').style.width='0'
 $('#player').hidden=false
}
function finished(){
 const unlocked=!seen.has(move)&&seen.size===moves.length-1
 seen.add(move)
 updateBadge()
 try{localStorage.setItem('yh-2027-moves',JSON.stringify([...seen]))}catch{}
 if(cycle)queue.push(move)
 if(queue.length)play(queue.shift(),queue,cycle)
 else stopMove()
 if(unlocked){
  if(move)notice('모든 동작을 모았어요!')
  else speak('모든 동작을 모았어요!',4)
  fire(layout.x,layout.y*.67,'win')
 }
}
function stopMove(){
 audioDesk.stop();document.body.classList.remove('stunting')
 move='';elapsed=progress=0;paused=false;queue=[];cycle=false
 $$('.dock button').forEach(b=>{b.classList.remove('current');b.removeAttribute('aria-pressed')})
 $('#player').hidden=true;speak()
}
function tick(now){
 const dt=prev===0?.016:Math.max(0,Math.min(.12,(now-prev)/1000));prev=now
 const active=!ui.dlg.open&&!paused&&!document.hidden
 if(active){
  clock+=dt
  if(move){
   elapsed+=dt*speed
   progress=Math.min(1,elapsed/byId[move].sec)
   $('#player i').style.width=progress*100+'%'
   const scene=byId[move]
   if(scene.reveal&&progress>=scene.beat&&drawn!==scene.reveal)speak(scene.reveal)
   if(progress>=1)finished()
  }
  if(clock>greetingTime)speak()
 }
 audioDesk.tick(byId[move],progress,active,speed)
 layout=game.draw(move,progress,reduced?0:clock,dt,look)
 const {lamb,bag,top,zoom,unit,h,w}=layout
 const safeTop=h<=540?38:Math.max(w<701?135:104,top)
 const yHead=Math.round(safeTop)
 if($('#app').style.getPropertyValue('--head')!==yHead+'px')$('#app').style.setProperty('--head',yHead+'px')
 $('#bubble').style.opacity=(zoom>1.1&&!move)||ui.dlg.open?'0':'1'
 $('#bubble').classList.toggle('active',!!move)
 for(let [id,point] of [['lamb',lamb],['bag',bag]]){
  const btn=$('#'+id);btn.style.left=point.x+'px';btn.style.top=point.y+'px'
  btn.hidden=point.r<1
  btn.style.width=btn.style.height=Math.max(48,point.r*2.07)+'px'
 }
 sparkles(fx,layout,clock,move,progress,burst,reduced)
 requestAnimationFrame(tick)
}

function openWardrobe(){
 const tiles=(name,k,names,selected)=>names.map((txt,i)=>'<button data-'+name+'="'+i+'" class="'+(selected===i?'chosen':'')+'" aria-pressed="'+(selected===i)+'">'+thumb(k+i)+txt+'</button>').join('')
 panel(guest.active?'나의 옷장':'용훈이의 옷장','wardrobe',
 '<h3>의상</h3><div class="picker">'+tiles('wear',moves.length,fabrics.map(f=>f.name),outfit)+'</div>'+
 '<h3>소품</h3><div class="picker">'+tiles('hat',moves.length+4,['기본','갓','선글라스','고양이 귀'],hat)+'</div>'+
 '<div class="line"><button class="option" id="shuffle">'+icon('dice')+'랜덤</button><button class="primary" id="apply">입고 놀기</button></div>')
 function wear(k,h){
  outfit=k;hat=h;game.dress(k,h)
  for(let [name,v] of [['wear',k],['hat',h]]) for(let b of $$('[data-'+name+']')){
   const selected=+b.dataset[name]===v;b.classList.toggle('chosen',selected);b.setAttribute('aria-pressed',selected)
  }
 }
 for(let b of $$('[data-wear]'))b.onclick=()=>wear(+b.dataset.wear,hat)
 for(let b of $$('[data-hat]'))b.onclick=()=>wear(outfit,+b.dataset.hat)
 $('#shuffle').onclick=()=>{const ix=(outfit*4+hat+1+Math.floor(Math.random()*15))%16;wear(Math.floor(ix/4),ix%4)}
 $('#apply').onclick=()=>{close();fire(layout.x,layout.y*.88,'dress')}
}

const genres=[...new Set(encore.map(m=>m.genre))]
const tabs=['기본','폭주','신상',...genres,'전체']
const firstUp=['grow','envelope','bug','aura','ie','slick','jegi','deploy','phone','fan','logout','cheer']
const fresh=[...stunts,...firstUp.map(id=>byId[id]),...encore.filter(m=>!firstUp.includes(m.id))]
const library=key=>key==='폭주'?stunts:key==='신상'?fresh:key==='기본'?moves.filter(m=>!m.genre):key==='전체'?moves:encore.filter(m=>m.genre===key)
const tileFor=id=>thumb(moves.indexOf(byId[id]))
let lastPick=''
function openMoves(){
 // Reopening the library always starts with the original 20 moves.
 let shelf='기본',showing=false
 editing=false
 panel('동작 모음','moves',
 '<div class="line modebar"><button class="option small" id="stories"></button>'+
 '<span id="progress">해 본 동작 '+seen.size+' / '+moves.length+'</span>'+
 '<button id="makeSeq" class="option small">이어 붙이기</button></div>'+
 '<div id="filters" role="group" aria-label="동작 분류">'+tabs.map(k=>'<button data-tab="'+k+'">'+k+'</button>').join('')+'</div>'+
 '<div id="sequence" hidden></div><div class="picker" id="list"></div>'+
 '<div class="line playback"><label class="small"><span>속도</span><select aria-label="동작 속도" id="speed">'+[.5,1,1.5,2].map(v=>'<option value="'+v+'" '+(speed===v?'selected':'')+'>'+v+'배</option>').join('')+
 '</select></label><label class="small"><input type="checkbox" id="repeat" '+(cycle?'checked':'')+'>반복</label><button id="run" class="primary"></button></div>')
 const list=$('#list')
 const render=(rewind=false)=>{
  const offset=rewind?0:list.scrollTop
  const grid=library(shelf)
  $('#makeSeq').classList.toggle('chosen',editing)
  $('#makeSeq').textContent=editing?'한 개씩 보기':'이어 붙이기'
  $('#stories').classList.toggle('chosen',showing)
  $('#stories').setAttribute('aria-pressed',showing)
  html($('#stories'),icon('play')+(showing?'동작 보기':'상황극 '+shows.length))
  $('#filters').hidden=showing
  $('#rush').hidden=editing||showing
  for(const el of $$('[data-tab]'))el.setAttribute('aria-pressed',el.dataset.tab===shelf)
  $('#sequence').hidden=!editing
  html($('#sequence'),sequence.length?sequence.map((id,i)=>'<button data-del="'+i+'" aria-label="'+(i+1)+'번째 '+byId[id].name+' 빼기">'+(i+1)+'. '+byId[id].name+icon('close')+'</button>').join(''):'<p class="small">동작을 차례로 골라 보세요. 최대 8개까지 담을 수 있어요.</p>')
  $('#sequence').scrollLeft=$('#sequence').scrollWidth
  list.classList.toggle('stories',showing)
  if(showing){
   html(list,shows.map(([name,subtitle,ids],index)=>{
    const seconds=Math.round(ids.reduce((n,id)=>n+byId[id].sec,0)/speed)
    return '<button class="episode" data-show="'+index+'" aria-label="'+name+' 재생, '+seconds+'초">'+
     '<span class="strip">'+ids.slice(0,3).map(tileFor).join('')+'</span><span class="story-name"><strong>'+name+'</strong><small>'+subtitle+'</small></span>'+
     '<span class="duration">'+icon('play')+seconds+'초</span></button>'
   }).join(''))
  }else{
   html(list,grid.map(m=>{
    const count=sequence.filter(id=>id===m.id).length,tag=editing?count:seen.has(m.id)
    return miniButton(m,moves.indexOf(m),tag?'<span class="mark">'+(editing?count:icon('check'))+'</span>':'')
   }).join(''))
  }
  list.scrollTop=offset
  html($('#run'),icon(editing?'play':'dice')+(editing?'재생 '+sequence.length+'/8':showing?'랜덤 한 편':'랜덤'))
  $('#run').disabled=editing&&!sequence.length
 }
 $('#filters').onclick=e=>{
  const tab=e.target.closest('[data-tab]')
  if(tab){shelf=tab.dataset.tab;render(true)}
 }
 $('#stories').onclick=()=>{showing=!showing;editing=false;render(true)}
 $('#makeSeq').onclick=()=>{editing=!editing;showing=false;render()}
 $('#sequence').onclick=e=>{let b=e.target.closest('[data-del]');if(b){sequence.splice(+b.dataset.del,1);render()}}
 const perform=ids=>{const loop=$('#repeat').checked;lastPick=ids[0];close();play(ids[0],ids.slice(1),loop)}
 $('#rush').onclick=()=>perform(medley)
 list.onclick=e=>{
  const item=e.target.closest('[data-show]')
  if(item){perform(shows[+item.dataset.show][2]);return}
  const btn=e.target.closest('[data-action]')
  if(!btn)return
  if(editing){
   if(sequence.length>=8){$('#sequence').animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],170);return}
   sequence.push(btn.dataset.action);render()
  }else perform([btn.dataset.action])
 }
 $('#speed').onchange=e=>{speed=+e.target.value;if(showing)render()}
 const pick=items=>items[Math.floor(Math.random()*items.length)]
 $('#run').onclick=()=>{
  if(editing)return perform([...sequence])
  if(showing)return perform(pick(shows.filter(row=>row[2][0]!==lastPick))[2])
  const pool=library(shelf),unseen=pool.filter(m=>!seen.has(m.id))
  const eligible=unseen.length?unseen:pool
  perform([pick(eligible.length>1?eligible.filter(m=>m.id!==lastPick):eligible).id])
 }
 render(true)
}
const wishes=[
 ['도전운','한 번 더 눌러 본 지원 버튼이 올해의 풍경을 바꿔요.'],
 ['합격운','기다리던 메일의 첫 문장에 ‘축하’가 보일지도 몰라요.'],
 ['재물운','통장에 들어온 돈이 올해는 제법 오래 머물 거예요.'],
 ['여행운','오래 미뤄 둔 여행, 올해는 창가 자리가 비어 있어요.'],
 ['인연운','오랜만에 보낸 안부가 반가운 약속으로 돌아와요.'],
 ['개발운','샤워하다 떠오른 한 줄이 묵은 버그를 잡아요.'],
 ['행복운','달력에 빨간 날보다 웃을 날이 더 많아요.'],
 ['먹을 복','오늘 마지막 한 입은 제일 맛있는 녀석으로 남겨 뒀어요.'],
 ['휴식운','알람을 안 맞춰도 되는 토요일이 늘어나요.'],
 ['행운의 양','뜻밖의 선물이 찾아올 거양!']
]
let lucky=-1
function fortune(){
 game.tap('bag',clock)
 fire(layout.bag.x,layout.bag.y,'lucky')
 lucky=(lucky+1+Math.floor(Math.random()*(wishes.length-(lucky>=0?1:0))))%wishes.length
 const [title,body]=wishes[lucky]
 panel('새해 복주머니','fortune','<div class="fortune"><div class="seal">福</div><strong>'+title+'</strong><p>'+body+'</p></div><div class="line"><button class="option" id="again">'+icon('dice')+'또 뽑기</button><button class="primary" id="sendWish">연하장에 담기</button></div>')
 $('#again').onclick=fortune
 $('#sendWish').onclick=()=>{cardText=body;takePhoto()}
}
const film='assets/yonghoon-2027.mp4'
function movie(){
 audioDesk.background(false)
 panel('용훈이의 새해 영상','film',
 '<video id="movie" playsinline controls preload="metadata"></video>'+
 '<p class="small film-info">정장 인사부터 세배, L을 가져가, 그랜절, 손하트까지 담은 16.5초 영상이에요.</p>'+
 '<div class="line"><button class="option" id="backToCard">'+icon('camera')+'연하장</button><button class="primary" id="saveFilm">'+icon('save')+'영상 저장</button></div>')
 const player=$('#movie')
 player.src=film
 player.play().catch(()=>{})
 $('#saveFilm').onclick=()=>{
  const a=document.createElement('a')
  a.href=film;a.download='용훈이의_새해인사_2027.mp4'
  document.body.appendChild(a);a.click();a.remove()
 }
 $('#backToCard').onclick=()=>{
  player.pause();audioDesk.background();takePhoto()
 }
}
function takePhoto(){
 const shot=game.photograph(move,progress,clock)
 panel('나만의 연하장','card','<button class="film-link" id="seeMovie">'+icon('play')+'새해 영상 보기</button><canvas id="postcard" width="1080" height="1350"></canvas>'+
 '<div id="letter"><label for="greeting">새해 인사</label><input id="greeting" type="text" maxlength="48" autocomplete="off"></div>'+
 '<div class="line"><button class="option" id="retake">'+icon('reset')+'다시 찍기</button><button class="primary" id="save">'+icon('save')+'사진 저장</button></div><p id="result" class="small"></p>')
 $('#seeMovie').onclick=movie;$('#seeMovie').hidden=guest.active
 const entry=$('#greeting'),cv=$('#postcard')
 entry.value=cardText
 const paint=postcard(cv,shot,night,clock,move,progress,guest.active?guest.name:'용훈')
 const save=$('#save')
 save.disabled=true
 async function update(){
  cardText=entry.value
  await paint(cardText.trim()||normal)
  save.disabled=false
 }
 entry.oninput=update;update()
 $('#retake').onclick=close
 const data=()=>new Promise(resolve=>cv.toBlob(resolve,'image/png'))
 save.onclick=async()=>{
  const blob=await data(),a=document.createElement('a')
  a.href=URL.createObjectURL(blob);a.download=guest.active?'나의_2027_새해인사.png':'용훈이의_2027_새해인사.png'
  document.body.appendChild(a);a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  $('#result').textContent='저장 창이 열리지 않으면 아래 사진을 길게 눌러 저장하세요.'
  const img=new Image();img.alt='완성된 연하장';img.src=cv.toDataURL()
  img.style.cssText="width:100%;border-radius:13px;margin-top:8px"
  $('#result').appendChild(img)
 }
 try{
  if(navigator.canShare?.({files:[new File(['ok'],'연하장.png',{type:'image/png'})]})){
   save.insertAdjacentHTML('afterend','<button id="share" class="option" aria-label="연하장 공유">'+icon('share')+'</button>')
   $('#share').onclick=async()=>{
    try{await navigator.share({files:[new File([await data()],'새해인사.png',{type:'image/png'})],title:'2027 새해 인사'})}
    catch(e){if(e.name!=='AbortError')$('#result').textContent='사진을 저장해서 보내 주세요.'}
   }
  }
 }catch{}
}
function help(){
 panel('이렇게 놀아 보세요','help','<ul class="how"><li><b>내 얼굴로 놀기</b>내 얼굴에서 사진을 고르고 노란 선에 눈을 맞추세요. 얼굴 변경에서 지우거나 페이지를 닫으면 사진이 사라져요.</li><li><b>배경음과 효과음</b>오른쪽 위 스피커를 누르면 소리가 켜져요. 아래에 뜨는 스위치 두 개로 음악과 효과음을 따로 고를 수 있어요.</li><li><b>한 바퀴 돌려 보기</b>화면을 끌어 돌리고, 휠이나 두 손가락으로 크기를 바꿔 보세요. 캐릭터를 톡 누르면 손을 흔들어요.</li><li><b>꼬마 양과 복주머니</b>양을 눌러 함께 뛰고, 복주머니에서 뽑은 덕담을 연하장에 담을 수 있어요.</li><li><b>새 동작 찾기</b>더보기는 항상 기본 동작부터 열려요. 폭주에서 헬리콥터와 토네이도 등 12개를 골라 보세요. 폭주 메들리를 누르면 6개가 줄줄이 나와요.</li><li><b>상황극 한 편 보기</b>더보기에서 상황극을 눌러 보세요. 여러 동작을 한 이야기로 이어서 보여 줘요. 랜덤은 지금 고른 분류에서 안 본 동작을 먼저 뽑아요.</li><li><b>나만의 안무 만들기</b>더보기에서 이어 붙이기를 켜고 동작을 차례로 고르세요. 같은 동작도 여러 번 담을 수 있어요.</li><li><b>딱 그 순간을 남기기</b>동작 중 일시 정지를 누른 뒤 사진을 찍어 보세요. 문구는 48자까지 쓸 수 있어요. 용훈이 모드의 ‘새해 영상 보기’에서 인사 영상도 저장할 수 있어요.</li><li class="small">방향키로 회전 · 숫자 1~5로 동작 · 스페이스로 일시 정지 · R로 초기화</li></ul>')
}
function reset(){
 stopMove();speed=1;sequence=[];outfit=hat=0;look=0;burst=null;game.reset();setNight(false);game.dress(0,0)
}
function pause(){
 if(!move)return
 paused=!paused;html($('#pause'),icon(paused?'play':'pause'));$('#pause').setAttribute('aria-label',paused?'다시 재생':'일시 정지')
}
function controls(){
 const points=new Map()
 let pinch=0,moved=false,startX,startY
 const distance=()=>{const [a,b]=[...points.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
 const zoom=amount=>view.targetScale=clamp(view.targetScale*amount,.74,1.65)
 const el=ui.stage
 el.addEventListener('pointerdown',e=>{
  if(e.button!==0)return
  el.setPointerCapture(e.pointerId);points.set(e.pointerId,{x:e.clientX,y:e.clientY})
  if(points.size===1){moved=false;startX=e.clientX;startY=e.clientY}
  if(points.size===2){pinch=distance();moved=true}
 })
 el.addEventListener('pointermove',e=>{
  if(!points.has(e.pointerId)){
   if(e.pointerType==='mouse')look=(e.clientX/layout.w-.5)*.091
   return
  }
  const {x,y}=points.get(e.pointerId)
  points.set(e.pointerId,{x:e.clientX,y:e.clientY})
  if(points.size>1){const d=distance();if(pinch>0)zoom(d/pinch);pinch=d;return}
  moved||=Math.hypot(e.clientX-startX,e.clientY-startY)>5
  if(moved){
   view.targetYaw+=(e.clientX-x)*.012
   view.targetElev=clamp(view.targetElev+(e.clientY-y)*.0039,.061,.56)
   look=0
  }
 })
 el.addEventListener('pointerup',e=>{
  if(!points.has(e.pointerId))return
  points.delete(e.pointerId)
  if(moved)return
  const {x,y,unit:u}=layout
  if(Math.abs(e.clientX-x)<u&&e.clientY<y&&e.clientY>y-4.6*u)play('wave')
  else fire(e.clientX,e.clientY,'star')
 })
 el.addEventListener('lostpointercapture',e=>points.delete(e.pointerId))
 el.addEventListener('pointercancel',e=>points.delete(e.pointerId))
 el.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.001))},{passive:false})
 el.ondblclick=()=>game.reset()
 window.addEventListener('keydown',e=>{
  if(ui.dlg.open||e.ctrlKey||e.metaKey||e.altKey)return
  if(e.key==='ArrowLeft')view.targetYaw-=.22
  else if(e.key==='ArrowRight')view.targetYaw+=.22
  else if(e.key==='ArrowUp')view.targetElev=clamp(view.targetElev+.067,.061,.56)
  else if(e.key==='ArrowDown')view.targetElev=clamp(view.targetElev-.067,.061,.56)
  else if(e.key==='='||e.key==='+')zoom(1.1)
  else if(e.key==='-')zoom(1/1.1)
  else if(/^[1-5]$/.test(e.key))play(moves[+e.key-1].id)
  else if(e.key.toLowerCase()==='r')reset()
  else if(e.key==='Escape')stopMove()
  else if(e.code==='Space'&&e.target.tagName!=='BUTTON')pause()
  else return
  e.preventDefault()
 })
}
async function start(){
 game=await world(ui.stage);view=game.view;resize();tick(performance.now())
 window.addEventListener('resize',resize)
 $('#reset').onclick=reset;$('#night').onclick=()=>setNight(!night)
 $('#face').onclick=()=>portraitDialog({panel,close,apply:changePortrait,restore:()=>changePortrait(null),current:guest})
 $('#outfit').onclick=openWardrobe;$('#more').onclick=openMoves
 $('#lamb').onclick=()=>{game.tap('lamb',clock);fire(layout.lamb.x,layout.lamb.y,'love');play('rich');speak('올해는 다 잘될 거양!',3.2)}
 $('#bag').onclick=fortune;$('#help').onclick=help;$('#take').onclick=takePhoto
 $('#pause').onclick=pause;$('#finish').onclick=stopMove
 $$('.dock [data-action]').forEach(b=>b.onclick=()=>play(b.dataset.action))
 controls()
 await document.fonts.ready;resize();ui.loading.hidden=true
 const requested=new URLSearchParams(location.search).get('play')
 if(requested==='stunts'||stuntIds.includes(requested)){
  if(reduced)openMoves()
  else if(requested==='stunts')play(medley[0],medley.slice(1))
  else play(requested)
 }
 document.addEventListener('visibilitychange',()=>{
  prev=performance.now()
  if(document.hidden)audioDesk.stop()
  audioDesk.background(!document.hidden&&!(ui.dlg.open&&ui.dlg.dataset.kind==='film'))
 })
}
start().catch(err=>{
 console.error(err)
 ui.loading.textContent='3D 화면을 열지 못했어요. 브라우저에서 그래픽 가속을 켜고 다시 열어 주세요.'
})