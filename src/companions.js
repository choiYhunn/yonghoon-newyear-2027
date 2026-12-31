import * as T from 'three'
import {V,pi,tau,mix,sat,ramp,group,mesh,mat,oval,shadow,bake,wheel,band,loft,tube,gold,ivory,flower,paint} from './parts.js'

export function sheep(p){
 const cream=0xfff6e1,rose=0xff8c7c,skin=0xf1bc89,brown=0x462028,red=0xd1212e
 const coat=group(p)
 oval(coat,cream,0,.45,0,.376,.335,.315)
 for(let i=0;i<14;i++){
  const a=tau*i/14
  oval(coat,cream,.278*Math.sin(a),.366+.02*Math.cos(3*a),.214*Math.cos(a),.11,.129,.117)
 }
 for(let s of [-1,1]){
  for(let z of [-1,1])oval(coat,brown,s*.186,.109,z*.142,.094,.12,.091)
  oval(coat,cream,s*.305,.368,.1,.115,.146,.133)
 }
 band(coat,red,.595,.146,.368,.327)
 oval(coat,red,.242,.479,.252,.098,.2,.063).rotation.z=.31
 oval(coat,gold,0,.542,.366,.074)
 tube(coat,brown,.007,[[-.047,.521,.418],[0,.52,.439],[.047,.521,.418]])
 bake(coat)
 const head=group(p,0,.872,.037)
 oval(head,cream,0,0,0,.452,.402,.354)
 oval(head,skin,0,-.033,.205,.358,.301,.214)
 for(let i=0;i<16;i++){
  const a=tau*i/16
  oval(head,cream,.368*Math.sin(a),.304*Math.cos(a),.101,.127,.129,.193)
 }
 for(let i=0;i<7;i++){
  const a=(i-3)*.413
  oval(head,cream,.325*Math.sin(a),.251*Math.cos(a)+.025,.293,.113,.106,.099)
 }
 for(let s of [-1,1]){
  oval(head,brown,.145*s,-.036,.401,.037,.052,.019)
  oval(head,ivory,.142*s-.009,-.021,.416,.011)
  oval(head,rose,.226*s,-.102,.37,.051,.025,.012).rotation.y=.522*s
  oval(head,skin,.444*s,-.02,.133,.15,.081,.063).rotation.z=-s*.39
  const pts=[]
  for(let i=0;i<=24;i++){
   const a=pi*1.98*i/24,r=.169-.13*(i/24)
   pts.push([s*(.4-r*Math.cos(a)),.135+r*Math.sin(a),.067+.008*i])
  }
  tube(head,0x9b5127,.074,pts)
  oval(head,0xd9924f,...pts.at(-1),.058)
  tube(head,brown,.008,[[0,-.103,.416],[.032*s,-.139,.411],[.059*s,-.128,.412]])
 }
 oval(head,brown,0,-.094,.423,.029,.018,.012)
 return bake(head)
}
export function fortuneBag(p){
 const c=mat(0xcd1225,{roughness:.478})
 const root=group(p)
 loft(root,c,[[.002,.001],[.018,.319,.222],[.067,.421,.321],[.146,.467,.35],[.322,.477,.371],[.477,.406,.32],[.58,.282,.241],[.674,.218,.166],[.787,.301,.233],[.893,.35,.272],[.92,.314,.239],[.795,.16,.101],[.681,.001]],60,.052)
 band(root,0xf69914,.638,.088,.28,.22)
 for(const y of [.62,.666])band(root,gold,y,.03,.289,.224)
 const red=0x9e1726,teal=0x1da796
 for(const s of [-1,1]){
  tube(root,gold,.027,[[0,.637,.235],[s*.291,.769,.222],[s*.338,.631,.189],[s*.126,.614,.227],[0,.637,.235]])
  tube(root,gold,.016,[[0,.641,.257],[s*.295,.561,.257],[s*.418,.393,.21]])
  oval(root,teal,.417*s,.371,.209,.046)
  tube(root,gold,.013,[[.418*s,.326,.211],[.432*s,.274,.229],[.467*s,.202,.232]])
 }
 oval(root,gold,0,.645,.256,.075)
 oval(root,red,0,.315,.333,.218,.228,.055)
 wheel(root,gold,0,.31,.36,.212,.015)
 bake(root)
 const tex=paint(256,256,(ctx,w,h)=>{
  ctx.fillStyle="#ffdf8c";ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.font='bold 208px "Malgun Gothic",serif';ctx.fillText('福',w/2,h/2+7)
 })
 mesh(p,new T.PlaneGeometry(.408,.408),new T.MeshBasicMaterial({map:tex,transparent:true}),0,.324,.39)
}
export function companions(scene){
 const left=group(scene),right=group(scene),lamb=group(left),bag=group(right)
 const head=sheep(lamb);fortuneBag(bag)
 const a=shadow(left,0,.005,0,1.684,1.007,.56,0x304079),b=shadow(right,0,.004,0,1.745,1.15,.52,0x344177)
 const contact=shadow(left,0,.009,0,.98,.817,.61,0x304079)
 lamb.rotation.y=.28;bag.rotation.y=-.24
 let jump=-50,shake=-50
 function tick(time,ratio,zoom,action,frame=null){
  const off=Math.min(2.38,ratio-.435)
  const size=Math.min(.966,.545+(ratio-1.81)*.436)
  const space=off<1.83?.021:.049
  left.position.set(-off,-.197,space);right.position.set(off,-.197,space)
  left.scale.setScalar(size);right.scale.setScalar(size)
  const bounce=Math.max(0,1-(time-jump)/1.35)*Math.abs(Math.sin((time-jump)*7.5))
  const surprise=Math.max(0,1-(time-shake)/1.22)
  head.rotation.z=.063+.083*Math.sin(time*1.69)
  head.rotation.y=.12*Math.cos(1.14*time)
  lamb.position.y=bounce*.764+(action?.086:0)*Math.abs(Math.sin(6.28*time))
  lamb.rotation.z= -.213*bounce
  contact.material.opacity=.64*(1-bounce);a.material.opacity=.57-bounce*.44
  bag.position.y=.057+.062*Math.sin(2.15*time)+surprise*.328
  bag.rotation.z=-.082+.053*Math.sin(time*1.83)+surprise*.33*Math.sin(19*time)
  b.material.opacity=.55-bag.position.y*.657
  left.rotation.z=right.rotation.z=0
  if(frame?.stunt){
   const {id,t,stunt}=frame,f=stunt.fx.flight
   const rush=stunt.fx.rush
   if(id==='tornado'){
    // The mascot and the lucky bag swap front and back every half turn.
    const angle=tau*3*ramp(.201,.843,t)
    for(const [s,obj] of [[-1,left],[1,right]]){
     obj.position.set(s*mix(off,1.776,rush)*Math.cos(angle),-.197+rush*(2.347+.934*s*Math.sin(angle*1.5+.13)),space+s*1.182*Math.sin(angle))
     obj.rotation.z=s*rush*(.616+.416*Math.cos(angle))
    }
    a.material.opacity*=1-rush;contact.material.opacity*=1-rush;b.material.opacity*=1-rush
   }else if(id==='ram'){
    const run=ramp(.13,.309,t)*ramp(.739,.379,t)
    const leap=ramp(.19,.314,t)*ramp(.53,.325,t)
    left.position.x=mix(-off,-.581,run)
    left.position.y+=leap*.803+.12*run*Math.abs(Math.sin(51*t))
    left.position.z+=.682*run;left.rotation.z=-.527*run
    a.material.opacity*=1-leap;contact.material.opacity*=1-leap
   }
   const dt=t-stunt.fx.hit
   if(dt>0&&dt<.167){
    const hop=Math.sin(pi*dt/.167)
    lamb.position.y+=hop*.738;bag.position.y+=hop*.618
    contact.material.opacity*=1-hop;a.material.opacity*=1-hop;b.material.opacity*=1-hop
   }
   if(id==='heli'||id==='launch'||id==='lens'){
    left.rotation.z=.215*f;right.rotation.z=-.195*f
   }
  }
  return {off,size,space}
 }
 return {left,right,tick,tap(id,now){if(id==='lamb')jump=now;else shake=now}}
}