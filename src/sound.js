import {clips,cues,duck} from './audio-cues.js'
import {icon} from './icons.js'

// Keep background playback separate: pausing a pose stops just its moving parts.
export function soundDesk(song,notice){
 const master=document.querySelector('#sound'),options=document.querySelector('#mix')
 const music=document.querySelector('#bgm'),effects=document.querySelector('#sfx')
 let context,bank,loading,alarm,started=false,bgm=false,sfx=false,last=[true,true]
 let current='',next=0,oldSpeed=0,level=.405,enabled=false,bgmNode
 const playing=new Set()
 song.volume=level
 function refresh(){
  const on=bgm||sfx
  master.title=on?'소리 끄기':'소리 켜기'
  master.setAttribute('aria-label',master.title)
  master.innerHTML=icon(on?'sound':'mute')
  music.setAttribute('aria-pressed',bgm)
  effects.setAttribute('aria-pressed',sfx)
  if(on)last=[bgm,sfx]
 }
 function closeMixer(){
  clearTimeout(alarm);options.hidden=true;master.setAttribute('aria-expanded',false)
 }
 function reveal(e){
  clearTimeout(alarm)
  options.hidden=false;master.setAttribute('aria-expanded',true)
  if(e.detail)alarm=setTimeout(closeMixer,4300)
 }
 function wake(){
  if(!context){
   const WebAudio=window.AudioContext||window.webkitAudioContext
   if(!WebAudio)return
   context=new WebAudio()
   // The same gain control works on devices with a fixed media-element volume.
   try{
    bgmNode=context.createGain()
    bgmNode.gain.value=level
    context.createMediaElementSource(song).connect(bgmNode).connect(context.destination)
    song.volume=1
   }catch{bgmNode=null}
  }
  if(context.state!=='running')context.resume().catch(()=>{})
 }
 function stop(){
  for(const track of playing){
   const now=context.currentTime
   track.amp.gain.setTargetAtTime(0,now,.004)
   track.source.stop(now+.025)
  }
  playing.clear()
  current='';next=0;started=false
 }
 function hit(key,gain,pitch=1,offset=0){
  const clip=bank?.[key]
  if(!sfx||!clip||offset>=clip.duration)return
  const source=context.createBufferSource(),amp=context.createGain(),track={source,amp}
  source.buffer=clip;source.playbackRate.value=pitch
  amp.gain.value=offset>.025?0:gain
  if(offset>.025)amp.gain.linearRampToValueAtTime(gain,context.currentTime+.008)
  source.connect(amp).connect(context.destination)
  playing.add(track)
  source.onended=()=>{playing.delete(track);source.disconnect();amp.disconnect()}
  source.start(0,offset)
 }
 async function prepare(){
  const response=await fetch('assets/action.mp3')
  if(!response.ok)throw Error('Effect track unavailable')
  const raw=await context.decodeAudioData(await response.arrayBuffer()),hz=raw.sampleRate
  return Object.fromEntries(Object.entries(clips).map(([name,[start,length]])=>{
   const from=Math.round(start*hz),out=context.createBuffer(1,Math.round(length*hz),hz)
   out.copyToChannel(raw.getChannelData(0).subarray(from,from+out.length),0)
   return [name,out]
  }))
 }
 async function loadEffects(){
  try{
   if(!context)throw Error('Web Audio unavailable')
   if(!bank){loading??=prepare();bank=await loading}
   if(sfx&&!document.hidden&&!document.querySelector('dialog[open]')&&!enabled)hit('bell',.33,1.21)
  }catch{
   loading=null;sfx=false;refresh();notice('효과음을 불러오지 못했어요.')
  }
 }
 function background(on=true){
  if(!on||!bgm||document.hidden){song.pause();return}
  if(song.paused)song.play().catch(err=>{
   if(err.name!=='AbortError'&&bgm){bgm=false;refresh();notice('음악을 켜려면 다시 눌러 주세요.')}
  })
 }
 function set(m,e){
  const cue=e&&!sfx
  bgm=m;sfx=e
  if(m||e)wake()
  refresh()
  background()
  if(cue)loadEffects()
  if(!sfx)stop()
 }
 master.onclick=e=>{if(bgm||sfx)set(false,false);else set(...last);reveal(e)}
 music.onclick=e=>{set(!bgm,sfx);reveal(e)}
 effects.onclick=e=>{set(bgm,!sfx);reveal(e)}
 document.addEventListener('pointerdown',e=>{
  if(!options.hidden&&!master.contains(e.target)&&!options.contains(e.target))closeMixer()
  if((bgm||sfx)&&context?.state==='suspended')wake()
 })
 document.addEventListener('focusin',e=>{
  if(!options.hidden&&!master.contains(e.target)&&!options.contains(e.target))closeMixer()
 })
 document.addEventListener('keydown',e=>{
  if(!options.hidden&&e.key==='Escape'){closeMixer();master.focus();e.stopImmediatePropagation()}
 },true)
 function tick(m,t,run,speed){
  enabled=!!m&&run&&!document.hidden
  const desired=.405*(sfx&&enabled?duck(m.id,t):1)
  if(Math.abs(desired-level)>.002){
   level+=(desired-level)*(desired<level?.31:.117)
   if(bgmNode)bgmNode.gain.setTargetAtTime(level,context.currentTime,.012)
   else song.volume=level
  }
  if(!enabled||!sfx||!bank){if(started)stop();return}
  if(current!==m.id||speed!==oldSpeed){
   stop();current=m.id;oldSpeed=speed;started=true
  }
  const track=cues[m.id]||[]
  while(next<track.length&&track[next][0]<=t){
   const [at,key,gain,pitch=1]=track[next++]
   hit(key,gain,pitch*speed,(t-at)*m.sec*pitch)
  }
 }
 return {stop,tick,background,closeMixer}
}
