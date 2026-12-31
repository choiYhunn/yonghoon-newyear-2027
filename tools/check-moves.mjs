import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
const esbuild=createRequire(import.meta.url)('esbuild')
const js=esbuild.buildSync({
 stdin:{contents:"export {moves,byId} from './src/moves.js';export {act,encore,shows} from './src/encore.js';export {stunts,stuntPose,medley} from './src/stunts.js';export {clips,cues} from './src/audio-cues.js'",resolveDir:process.cwd()},
 bundle:true,format:'esm',platform:'node',write:false,nodePaths:process.env.NODE_PATH?[process.env.NODE_PATH]:[]
}).outputFiles[0].text
const {moves,byId,act,encore,shows,stunts,stuntPose,medley,clips,cues}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'))
assert.deepEqual(moves.slice(0,5).map(m=>m.name),['꾸벅','세배','손하트','L을 가져가','그랜절'])
assert.equal(moves.length,68);assert.equal(Object.keys(byId).length,moves.length)
assert.equal(encore.length,36)
assert.equal(stunts.length,12)
assert.equal(shows.length,11)
assert.equal(moves.filter(m=>!m.genre).length,20)
assert.deepEqual(medley,['heli','tornado','mill','ram','trio','launch'])
assert.ok(medley.every(id=>byId[id]?.stunt))
assert.deepEqual(moves.filter(m=>m.genre==='폭주'),stunts)
assert.deepEqual(Object.keys(cues).sort(),Object.keys(byId).sort())
for(const track of Object.values(cues)){
 let previous=-1
 for(const [t,key,level,rate=1] of track){
  assert.ok(t>=0&&t>previous&&t<1&&clips[key]&&level>0&&level<=1&&rate>0,key)
  previous=t
 }
}
for(const genre of ['밈','설날','현생','무대'])assert.equal(encore.filter(m=>m.genre===genre).length,9)
for(const [title,,ids] of shows){
 assert.ok(ids.length>1&&ids.length<=8)
 for(const id of ids)assert.ok(byId[id],title+' '+id)
}
for(const m of [...encore,...stunts]){
 const motion=m.stunt?stuntPose:act
 assert.ok(m.sample>0&&m.sample<1&&m.beat>0&&m.beat<1&&m.line&&m.reveal)
 for(let i=0;i<=100;i++){
  const t=i/100
  const pose=motion(m.id,t,Math.min(t/.15,1,(1-t)/.16),m.sec*t*Math.PI*2)
  for(const val of Object.values(pose))if(typeof val==='number')assert.ok(Number.isFinite(val),m.id)
  if(m.stunt){
   assert.ok(pose.scale>0&&pose.heads>0&&pose.elastic>0&&pose.fx,m.id)
   for(const val of Object.values(pose.fx))if(typeof val==='number')assert.ok(Number.isFinite(val),m.id)
  }
  for(const side of [-1,1]){
   const wrist=pose.hand(side),pole=pose.pole(side)
   const foot=wrist.clone(),knee=wrist.clone()
   pose.leg?.(side,knee,foot)
   for(const v of [wrist,pole,foot,knee])assert.ok(v.toArray().every(Number.isFinite),m.id)
  }
 }
}
console.log('OK. 5 dock slots, 68 moves, 48 x 101 pose samples, 5 genres, '+shows.length+' stories, '+Object.keys(clips).length+' effects.')
