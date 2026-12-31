import {V,group,oval,skin,ink,bake,tau,pi,tube,wheel,mesh,paint,ramp,sat} from './parts.js'
import * as T from 'three'
export const memes=[
 {id:'takeL',name:'L을 가져가',sec:4.6,sample:.49,line:'작년의 액운아, L을 받아라!',fx:'letter'},
 {id:'six',name:'식스세븐',sec:3.8,sample:.38,line:'여섯? 일곱? 복은 무한대!',fx:'numbers'},
 {id:'huss',name:'후스후스',sec:4.4,sample:.413,line:'다들 놀 때 난 연습 중',fx:'basket'},
 {id:'cuff',name:'체포하겠어',sec:3.6,sample:.4,line:'복을 훔친 널 체포하겠어!',fx:'police'},
 {id:'balance',name:'언발란스',sec:4.5,sample:.39,line:'어라, 균형이 왜 이래?',fx:'note'}
]
function fingers(p){
 const g=group(p)
 oval(g,skin,-.012,.096,0,.145,.164,.091)
 for(let i=0;i<3;i++){
  oval(g,skin,-.139+i*.064,.187,.044,.044,.081,.065)
  oval(g,skin,-.139+i*.064,.145,.074,.041,.056,.042)
 }
 tube(g,skin,.054,[[.04,.166,0],[.044,.306,.01],[.036,.487,0]])
 oval(g,skin,.036,.487,0,.054)
 tube(g,skin,.052,[[.04,.139,.013],[.147,.18,.027],[.293,.18,.01]])
 oval(g,skin,.293,.18,.01,.052)
 return bake(g)
}
function number(p,n,c){
 const tex=paint(128,128,(ctx,w,h)=>{
  ctx.font='1000 105px Arial';ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.lineWidth=14;ctx.strokeStyle='white';ctx.strokeText(n,w/2,h*.55)
  ctx.fillStyle=c;ctx.fillText(n,w/2,h*.55)
 })
 return mesh(p,new T.PlaneGeometry(.55,.55),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,side:T.DoubleSide}))
}
function makeBall(p){
 const b=group(p)
 oval(b,0xf5771c,0,0,0,.31)
 for(let i=0;i<3;i++){
  const loop=wheel(b,0x3b191f,0,0,0,.31,.009)
  if(i===0)loop.rotation.x=pi*.5
  else loop.rotation.y=i===1?pi*.273:-pi*.273
 }
 return bake(b)
}
export function createProps(body,sides,rotor){
 const l=fingers(body),ball=makeBall(rotor)
 const digits=[number(body,'6','#306aff'),number(body,'7','#ff4830')]
 for(const s of sides){
  s.cuff=wheel(body,0x7f97b9,0,0,0,.184,.042)
 }
 return function props(id,t,q,sec,dx,dy){
  const {sin,cos,abs}=Math
  l.visible=id==='takeL'&&q>.12
  ball.visible=id==='huss'
  for(const b of sides){
   const s=b.side,neg=s<0
   const digit=digits[neg?0:1]
   digit.visible=id==='six'
   b.glove.visible=!(neg&&l.visible)
   if(neg&&l.visible){
    const wrist=b.glove.position
    l.position.copy(wrist)
    l.rotation.z=.048*sin(7*sec)
    l.scale.setScalar(.9+q*.19)
   }
   b.cuff.visible=id==='cuff'&&q>.48
   if(b.cuff.visible){
    b.cuff.position.copy(b.glove.position);b.cuff.position.z+=.094
    b.cuff.rotation.z=-s*.54
    b.cuff.scale.setScalar(q)
   }
   if(digit.visible){
    b.glove.rotation.set(-1.57,0,s*.08)
    digit.position.copy(b.glove.position);digit.position.y+=.431;digit.position.z+=.158
    digit.rotation.z=.17*s*sin(sec*tau)
    digit.scale.setScalar(q*(1+.19*sin(sec*tau*1.5)*s))
   }
  }
  if(ball.visible){
   const f=(sec*2+.5)%1,rise=4*f*(1-f)
   const travel=cos(sec*pi*2)
   ball.position.set(dx+1.015*travel,.31+1.116*rise,.624)
   ball.rotation.set(-sec*6.283,-sec*2.6,sec*1.16)
   ball.scale.set(q,q*(1-.125*(1-ramp(0,.275,rise))),q)
  }
 }
}