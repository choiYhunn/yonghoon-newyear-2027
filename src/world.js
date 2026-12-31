import * as T from 'three'
import {V,pi,tau,mix,sat,ramp,group,mesh,oval,mat,shadow,bake,wheel,band,loft,gold,ivory,flower,paint} from './parts.js'
import {companions} from './companions.js'
import {makeRig,byId,moves} from './moves.js'

function plinth(p){
 const g=group(p)
 loft(g,0xeaf4ff,[[-.22,.001],[-.208,1.411],[-.185,1.51],[-.098,1.548],[-.045,1.535],[-.024,1.49],[-.016,1.425],[-.013,.001]],88)
 const rim=wheel(g,0xfff9e1,0,-.036,0,1.514,.031)
 rim.rotation.x=pi/2
 for(const y of [-.164,-.065])band(g,gold,y,.024,1.556)
 band(g,0xb4212c,-.111,.084,1.555)
 for(let i=0;i<64;i++){
  const a=i*tau/64
  oval(g,i%2?gold:ivory,1.555*Math.sin(a),-.115,1.555*Math.cos(a),.018)
 }
 bake(g)
 shadow(p,0,-.212,-.023,4.42,4.42,.56,0x3860a4)
 shadow(p,-.13,-.208,.016,3.98,3.96,.48,0x506ca5)
 const ground=shadow(p,0,-.008,0,2.48,1.92,.39)
 const feet=[-1,1].map(s=>shadow(p,s*.28,-.005,.096,.758,1.044,.78,0x213750))
 return ({dy,kneel,dx,pitch})=>{
  ground.position.x=dx;ground.material.opacity=.4-.16*sat(dy)
  for(let f of feet)f.material.opacity=.71*(1-sat(Math.abs(pitch)*3+dy+2*kneel))
 }
}

export async function world(canvas){
 const atlas=await new T.TextureLoader().loadAsync('assets/head-uv.webp')
 atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=4
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:true})
 renderer.setClearColor(0,0)
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-4,4,4,-4,.01,60)
 const sky=new T.HemisphereLight(0xfff5ef,0xefe6ff,1.57)
 const key=new T.DirectionalLight(0xfff1df,1.86),rim=new T.DirectionalLight(0xffe0b7,2.1),fill=new T.DirectionalLight(0xbfdcff,.641)
 key.position.set(3.8,6.5,4.75);rim.position.set(3,3,-5);fill.position.set(-5,2,3)
 scene.add(sky,key,rim,fill)
 const deck=group(scene),podium=group(deck),updateShadow=plinth(podium)
 const model=group(scene);model.scale.set(1.065,1,1.018);const rig=makeRig(model,atlas)
 const friends=companions(deck)
 const view={yaw:0,elev:.142,scale:1,targetYaw:0,targetElev:.142,targetScale:1}
 let W=1,H=1,bottom=150,dpr=1,units=1,base=0,hat=0,style=0
 function resize(w,h,ratio=window.devicePixelRatio||1,dockHeight=bottom){
  bottom=dockHeight
  W=w;H=h;dpr=Math.min(ratio,2,2080/Math.max(W,H))
  renderer.setSize(Math.round(W*dpr),Math.round(H*dpr),false)
 }
 function frame(angle,zoom,baseY,height,aspect=W/H){
  const center=(baseY-.5)*height/zoom
  cam.top=.5*height/zoom;cam.bottom=-cam.top;cam.right=aspect*cam.top;cam.left=-cam.right
  const target=V(0,center/Math.cos(angle),0)
  cam.position.copy(target).add(V(0,Math.sin(angle)*16,Math.cos(angle)*16))
  cam.lookAt(target);cam.updateProjectionMatrix()
 }
 function draw(id,t,clock,dt,look=0){
  const k=1-Math.exp(-13*dt)
  for(let [key,end] of [['yaw','targetYaw'],['elev','targetElev'],['scale','targetScale']])view[key]=mix(view[key],view[end],k)
  model.rotation.y=view.yaw
  const movement=rig.pose(id,t,clock,look)
  updateShadow(movement)
  const small=H<=540
  const avail=H-bottom-(small?9:W<=700?17:21)
  const y0=small?44:Math.min(Math.max(H*.18,W<701?137:113),153)
  let h=4.48+(hat===1?.383:hat===3?.218:0)
  const f=movement.q
  h+=(byId[id]?.extra||0)*f
  if(id==='flip'||id==='grand')h+=.6*f
  if(id==='rich'||id==='takeL')h+=.205*f
  if(id==='sebae')h-=.36*movement.kneel
  const full=(avail-y0)/(h+.424)
  const wideMove=id==='grand'||id==='flip'
  const turning=wideMove?Math.pow(Math.abs(Math.sin(movement.pitch)),.84):0
  const width=3.64+f*.36+turning*(1.65+(hat===1?.56:hat===3?.32:0))
  units=Math.max(.01,Math.min(full,W/width))
  base=avail-.424*units-Math.max(0,full-units)*(h+.424)*.49
  const spacing=Math.max(1.82,W/(units*2))
  podium.scale.x=Math.min(1, .609+(spacing-1.82)*.424)
  const origin=(base+(view.scale-1)*units*2.44)/H
  frame(view.elev,view.scale,origin,H/units)
  const visible=view.scale<1.45
  friends.left.visible=friends.right.visible=visible
  const {size}=friends.tick(clock,spacing,view.scale,byId[id]?.fx==='note'||['dance','disco','takeL','huss','six','ie','cheer'].includes(id))
  renderer.render(scene,cam)
  function project(item,y){
    const v=item.position.clone();v.y+=y*size;v.project(cam)
    return {x:W*(v.x+1)/2,y:H*(1-v.y)/2,r:visible?size*units*view.scale*.66:0}
  }
  return {lamb:project(friends.left,.66),bag:project(friends.right,.544),w:W,h:H,x:W*.5,y:origin*H,unit:units*view.scale,base,top:base-h*units,zoom:view.scale}
 }
 let guestMap=null,version=0
 function useFace(source){
  const v=++version
  if(guestMap){guestMap.dispose();guestMap.image.width=1;guestMap=null}
  if(source){
   guestMap=new T.CanvasTexture(source)
   guestMap.colorSpace=T.SRGBColorSpace;guestMap.anisotropy=4
  }
  model.traverse(m=>{
   if(m.isMesh&&m.material.userData.portrait)m.material.map=guestMap||atlas
  })
  return v
 }
 async function portraits(v){
  // Render the visitor's own poses and wardrobe entirely in memory.
  const sheet=document.createElement('canvas');sheet.width=800;sheet.height=160*Math.ceil((moves.length+8)/5)
  const ctx=sheet.getContext('2d')
  const poses=moves.map(m=>[m.id,0,0]).concat([0,1,2,3].map(k=>['',k,0]),[0,1,2,3].map(h=>['',0,h]))
  for(let i=0;i<poses.length;i++){
   if(v!==version)return null
   preview(...poses[i],ctx,i)
   if(i%4===3||i===poses.length-1){
    deck.visible=true;rig.dress(style,hat);resize(W,H,dpr)
    await new Promise(resolve=>requestAnimationFrame(resolve))
   }
  }
  return v===version?sheet.toDataURL('image/webp',.9):null
 }
 function preview(id,clothing=style,accessory=hat,target,index){
  const box=196
  renderer.setSize(box,box,false)
  deck.visible=false;model.rotation.y=id==='sebae'?-.84:id==='bow'?-.49:id==='deep'?-.88:-.154
  rig.dress(clothing,accessory)
  rig.pose(id,byId[id]?.sample||0,.023)
  const low=id==='sebae'||id==='deep'
  frame(low?.209:.092,1,low?.775:id==='flip'?.91:.954,low?3.55:id==='bow'?4.51:id==='flip'?5.36:accessory===1?5.18:4.88+(byId[id]?.extra||0),1)
  if(low)cam.position.x-=id==='sebae'?.698:.96
  if(id==='flip')frame(.12,1,.686,5.18,1)
  renderer.render(scene,cam)
  if(target){target.drawImage(canvas,index%5*160,Math.floor(index/5)*160,160,160);return}
  const img=canvas.toDataURL()
  deck.visible=true;rig.dress(style,hat)
  resize(W,H,dpr)
  return img
 }
 // Export the same rig into a high-density portrait frame without touching the live pose.
 function photograph(id,t,clock,ratio=4/5){
  const w=1080,h=Math.round(w/ratio)
  renderer.setSize(w,h,false)
  model.rotation.y=view.yaw
  podium.scale.x=1
  const p=rig.pose(id,t,clock)
  updateShadow(p)
  const stretch=(hat===1?.35:hat===3?.2:0)+((id==='flip'||id==='grand')?.69:byId[id]?.extra||0)*p.q
  frame(view.elev,Math.min(1.035,Math.max(.92,view.scale)),.824+(Math.min(1.035,Math.max(.92,view.scale))-1)*.265,7.92+stretch,ratio)
  friends.left.visible=friends.right.visible=true
  friends.tick(clock,2.81,1,false)
  renderer.render(scene,cam)
  const copy=document.createElement("canvas");copy.width=w;copy.height=h;copy.getContext("2d").drawImage(canvas,0,0)
  resize(W,H,dpr);return copy
 }
 function dress(k,h){style=k;hat=h;rig.dress(k,h)}
 function night(on){sky.color.setHex(on?0xcbdcff:0xfff8ef);key.color.setHex(on?0xffe1cb:0xfff1df);rim.color.setHex(on?0x9eadff:0xffe0b7);rim.intensity=on?3.45:2.1}
 return {useFace,portraits,tap:friends.tap,resize,draw,view,preview,dress,night,photograph,
 reset(){view.targetElev=.142;view.targetScale=1;view.targetYaw=Math.round(view.yaw/tau)*tau}}
}