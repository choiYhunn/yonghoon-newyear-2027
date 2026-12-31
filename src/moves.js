import {V,pi,tau,mix,sat,ramp,group,loft,skin,oval} from './parts.js'
import {memes,createProps} from './memes.js'
import {act,encore} from './encore.js'
import {stunts,stuntPose} from './stunts.js'
import {stageProps} from './stage-props.js'
import {makeHead} from './head.js'
import {tailor} from './costumes.js'
const {sin,cos,abs,max,min,acos,sqrt}=Math
const downward=V(0,-1,0)
export const moves=[
 {id:'bow',name:'꾸벅',sec:2.5,sample:.45,line:'올해도 잘 부탁드려요!',fx:'flower'},
 {id:'sebae',name:'세배',sec:4.7,sample:.44,line:'새해 복 많이 받으세요!',fx:'gold'},
 {id:'heart',name:'손하트',sec:3.2,sample:.38,line:'올해도 많이 좋아해요!',fx:'heart'},
 ...memes.slice(0,1),
 {id:'grand',name:'그랜절',sec:3.9,sample:.384,line:'온몸으로 드립니다!',fx:'star'},
 ...memes.slice(1),
 {id:'dance',name:'덩실덩실',sec:4.5,sample:.45,line:'어깨가 절로 들썩들썩!',fx:'note'},
 {id:'wave',name:'손인사',sec:3,sample:.42,line:'반가워요, 2027!',fx:'flower'},
 {id:'deep',name:'90도 인사',sec:3.2,sample:.51,line:'늘 감사한 마음으로',fx:'flower'},
 {id:'cat',name:'고양이',sec:3.4,sample:.38,line:'복 많이 받으라옹!',fx:'heart'},
 {id:'spin',name:'인간 팽이',sec:3.5,sample:.5,line:'빙글빙글, 복이 온다!',fx:'star'},
 {id:'disco',name:'디스코',sec:4.5,sample:.3,line:'올해는 내가 주인공!',fx:'note'},
 {id:'kick',name:'태권도',sec:2.8,sample:.52,line:'걱정은 저 멀리, 얍!',fx:'star'},
 {id:'rich',name:'돈벼락',sec:3.6,sample:.51,line:'통장에 복이 쏟아진다!',fx:'coin'},
 {id:'robot',name:'로봇 춤',sec:4.5,sample:.4,line:'행복 충전 완료!',fx:'note'},
 {id:'flip',name:'공중제비',sec:2.4,sample:.51,line:'힘차게 출발해요!',fx:'star'},
 {id:'swing',name:'풍차 돌리기',sec:3.7,sample:.33,line:'행운을 몰고 왔어요!',fx:'gold'},
 ...encore,...stunts
]
export const byId=Object.fromEntries(moves.map(m=>[m.id,m]))
function flex(part,from,to,L){
 const delta=to.clone().sub(from)
 part.position.copy(from)
 part.scale.y=delta.length()/L
 part.quaternion.setFromUnitVectors(downward,delta.normalize())
}
// Analytic two-link IK. Preserve the elbow plane as the wrist approaches its goal.
function arm(b,wrist,pole,cat,L){
 const s=b.side,a=V(.511*s,1.14,0)
 const u=wrist.clone().sub(a),len=u.length()
 u.normalize();const l=min(len,1.134+.694*L)
 const axial=(.562**2-.524**2+l*l)/(2*l)
 const bend=sqrt(max(0,.562**2-axial**2))
 const to=wrist.copy(a).addScaledVector(u,l)
 const d=pole.addScaledVector(u,-u.dot(pole)).normalize()
 const elbow=a.clone().addScaledVector(u,axial).addScaledVector(d,bend)
 if(L>0)elbow.lerp(V(-.979,1.932,.683),L)
 flex(b.upper,a,elbow,.56);flex(b.lower,elbow,to,.52)
 b.glove.position.copy(to)
 b.glove.quaternion.copy(b.lower.quaternion)
 b.glove.rotateX(cat*1.18)
}

export function makeRig(parent,atlas){
 const rotor=group(parent),g=group(rotor),body=group(g)
 loft(body,skin,[[1.232,.202],[1.41,.2],[1.778,.216],[1.845,.152]])
 const head=makeHead(body,atlas),natural=head.root.scale.clone()
 const sides=[-1,1].map(side=>({side,upper:group(body),lower:group(body),glove:group(body),thigh:group(g),shin:group(g),foot:group(g)}))
 const sets={}
 const extras=createProps(body,sides,rotor),stage=stageProps(body,sides,rotor)
 let hat=0
 function dress(k,h){
  sets[k]??=tailor(body,sides,k)
  for(const i in sets)sets[i].forEach(part=>part.visible=+i===k)
  hat=h;head.wear(h)
 }
 dress(0,0)
 function pose(id,t,clock=0,look=0){
  let p=byId[id],sec=t*(p?.sec||1),a=sec*tau
  const env=ramp(0,.15,t)*ramp(1,.84,t),half=ramp(0,.39,t)*ramp(1,.6,t)
  let bob=sin(clock*2.27)*.012,dx=0,dy=0,dz=0,rx=.012,ry=.003*sin(clock*1.4),rz=.01*sin(clock*1.12)
  let hx=-.154+.007*sin(clock*2.25+.3),hy=.005*sin(clock*1.65)+look,hz=.009*sin(clock*1.92)
  let turn=0,pitch=0,shinA=.094,thighA=.094,kick=0,step=0,kneel=0,closed=0,spread=.266,ears=0
  let hand=s=>V(.108*s,.515+s*.045,.502-s*.069)
  let pole=s=>V(s,-.79,.016)
  let relax=s=>V(.72*s,.125,.175)
  let q=env,scene
  switch(id){
   case 'bow':
   case 'deep':
    rx+=(id==='deep'?1.46:.545)*half;hx+=.255*half;closed=half
    if(id==='deep')hand=relax
    break
   case 'sebae':{
    kneel=ramp(.06,.32,t)*ramp(.94,.7,t)
    const lean=ramp(.245,.468,t)*ramp(.754,.56,t)
    shinA+=1.261*kneel;thighA+=1.184*kneel
    dz=-.54*kneel;rx+=.13*kneel+1.03*lean
    hx+=.19*kneel+.174*lean
    const lift=ramp(0,.195,t)*ramp(.4,.224,t)+ramp(.65,.785,t)*ramp(1,.795,t)
    hand=s=>V(.104*s,.521+.892*lift+.53*lean+s*.032,.558+.12*lift+.301*lean-s*.058)
    closed=lean
    break
   }
   case 'wave':
    hz=-.168*q;rz=.085*q;ry=.14*q
    hand=s=>s===1?V(1.067+.21*sin(a*1.85),1.65+.127*cos(a*1.85),.272):relax(s)
    break
   case 'heart':
    hz=.2*q;rz=-.08*q
    dy=.036*q*(1+sin(a*2));hy-=.11*q
    hand=s=>V(.141*s,1.095+.063*sin(a*2),.686)
    pole=s=>V(s,-.645,.016)
    break
   case 'takeL':{
    const stepBeat=sin(a)
    dx=.198*stepBeat*q
    dy=.365*abs(stepBeat)*q
    rz=-.252*stepBeat*q;ry=-.174*stepBeat*q;hz=.131*stepBeat*q
    hand=s=>s<0?V(-.518,2.526,.842):V(.705,.476+.229*stepBeat,.298)
    pole=s=>V(1.3*s,-.06,.27)
    break
   }
   case 'six':{
    const lift=sin(a*1.5)
    dx=.097*q*lift;rz=-.093*q*lift;hz=.135*q*lift
    hand=s=>V(.996*s,.914+.418*lift*s,.506)
    pole=s=>V(.56*s,-1,0)
    shinA+=q*(.248+.164*cos(a*3));thighA=shinA
    break
   }
   case 'huss':{
    const beat=cos(a)
    shinA+=.55*q;thighA=shinA;spread+=.181*q
    dx=.195*q*beat;rz=-.12*q*beat;rx+=.167*q
    hy=.097*q*beat;hx+=.106*q;hz=.075*q*sin(a)
    hand=s=>V(s*.969,.547+.291*s*beat,.578)
    pole=s=>V(s,-.303,-.1);break
   }
   case 'cuff':{
    const cross=ramp(.17,.31,t)*ramp(.85,.665,t)
    ry=.204*q*sin(a);hx+=.151*q;dx=.12*sin(a)*q
    hand=s=>V(s*(.943-1.195*cross),.766+.297*cross+.068*sin(2*a),.704+s*.158)
    pole=s=>V(s,-.83,.021)
    break
   }
   case 'balance':{
    const lean=sin(a*.728)*q
    rz=.68*lean;hz=-.397*lean;dx=-.214*lean;dy=.142*abs(lean)
    hand=s=>V(s*1.404,1.12+lean*.57*s+.126*cos(3*a),.207)
    pole=s=>V(s,-1,.35)
    break
   }
   case 'dance':
    step=q*sin(a);dx=.253*step;rz=-.31*step;ry=.484*step;hz=.196*q*cos(a);shinA+=q*(.51+.31*sin(a*2))
    dy=.276*abs(step)
    thighA=shinA
    hand=s=>V(s*(1.28+.19*sin(a*s)),1.1+.699*cos(a+.77*s),.205)
    pole=s=>V(s,-.75,.35)
    break
   case 'grand':{
    const tilt=ramp(.054,.365,t)*ramp(.964,.708,t)
    const wave=sin(2*a)*half
    pitch=pi*tilt;dy=(2.088+(hat===1?.352:hat===3?.204:0))*tilt+1.31*sin(pi*tilt)
    hx+=.28*q;rz=.041*wave
    spread+=(.47+.31*sin(2*a))*half;thighA+=(.465+.29*cos(2*a))*half
    turn=tau*ramp(.407,.671,t)
    dy+=tilt*(.072+.514*(cos(.094)-cos(thighA)))
    hand=s=>V(s*1.13,1.733+.16*wave*s,.201)
    break
   }
   case 'cat':
    hz=q*.241*sin(a);rz=q*.12*sin(a-.6);ears=q
    hand=s=>V(.386*s,1.156+.16*cos(a*1.5+s*1.56),.658)
    pole=s=>V(s*.46,-1,.01);break
   case 'spin':
    turn=4*tau*ramp(.124,.864,t);dy=.38*q*abs(sin(a));hx-=.116*q
    rz=.216*q*sin(a);step=q*cos(2*a);spread+=.244*q
    hand=s=>V(1.592*s,1.12,.075);break
   case 'disco':
    rz=.154*q*sin(a);hz=-.18*q*cos(a);ry=-.276*q*cos(a);spread+=q*.135
    hand=s=>s===1?V(1.087+.163*cos(a*2),1.49+.55*sin(a*2),.27):V(-.49,.491,.336)
    pole=s=>V(s,-.1,.06)
    break
   case 'kick':
    kick=ramp(.22,.377,t)*ramp(.766,.58,t);rz=.356*kick;dx=-.14*kick;hy-=.214*kick;ry=.6*kick
    hand=s=>V(.485*s,.94+.165*s,.6);break
   case 'rich':
    dy=q*.305*abs(sin(a));hx-=q*.16
    hand=s=>V(1.05*s,1.708+.22*sin(a*2),.31);break
   case 'robot':{
    let b=2*sat((sin(a)+.22)*2.27)-1
    rz=.149*b*q;hy=-.308*b*q;dx=q*b*.135
    hand=s=>V(s*1.063,1.132+s*b*.539,.08)
    pole=s=>V(s,0,0);break
   }
   case 'flip':{
    const f=ramp(.215,.728,t)
    pitch=-tau*f;dy=1.312*sin(f*pi);shinA+=q*(.62+.5*sin(f*pi));thighA=shinA
    hand=s=>V(1.13*s,1.435,.14);hx+=q*.227
    break
   }
   case 'swing':
    ry=.46*sin(a*2)*q;rz=.36*sin(a*2)*q;hy=.264*cos(a)*q
    step=q*cos(a);dy=.208*abs(step);dx=.197*step
    hand=s=>V(s*(.995+.45*cos(a*1.5*s)),1.1+.958*sin(a*1.5*s),.45)
    break
   default:
    if(p?.genre){
     scene=p.stunt?stuntPose(id,t,q,a,hat):act(id,t,q,a)
     ;({dx,dy,dz,rx,ry,rz,hx,hy,hz,turn,thighA,shinA,step,spread,closed,hand,pole}=scene)
     hy+=look
    }else q=0
  }
  const baseHeight=.177+.49*cos(shinA)+.514*cos(thighA)
  const stunt=p?.stunt?scene:null
  const size=stunt?.scale??1,elastic=stunt?.elastic??1
  rotor.rotation.y=turn
  rotor.scale.setScalar(size)
  rotor.position.set(stunt?.x||0,dy,stunt?.z||0)
  if(stunt){
   // Pivot around the chest so a face-on roll never swings out of shot.
   const pivot=1.03
   g.rotation.set(stunt.pitch,0,stunt.roll,'ZXY')
   g.position.set(0,baseHeight+pivot+bob,0).sub(V(0,pivot,0).applyQuaternion(g.quaternion))
  }else{
   rotor.position.y=0
   g.position.set(dx+(id==='grand'?(hat===1?1.12:.936)*sin(pitch):0),baseHeight+dy+bob,dz)
   g.rotation.set(id==='grand'?0:pitch,0,id==='grand'?pitch:0)
  }
  body.scale.set(1/Math.sqrt(elastic),elastic,1)
  head.root.scale.copy(natural).divide(body.scale).multiplyScalar(stunt?.heads??1)
  body.rotation.set(rx,ry,rz,'YXZ')
  head.root.rotation.set(hx,hy,hz,'YXZ')
  const cycle=(clock+1.31)%4.44
  head.close(max(closed,(p?.genre ? .23 : 1)*(1-ramp(0,.105,abs(cycle-.18)))))
  head.wear(ears>.4?3:q>.51&&scene?.wear!=null?scene.wear:hat)
  for(const b of sides){
   const s=b.side,off=kick*(s===1?1:0)
   const hip=V(.256*s,0,0)
   const knee=V(s*(.247+spread)*.5-dx*.46,-.514*cos(thighA),.514*sin(thighA))
   const ankle=V(spread*s-dx,-baseHeight+.177-bob,.514*sin(thighA)-.49*sin(shinA))
   if(off>0){
    knee.lerp(V(.661,.173,.332),off)
    ankle.lerp(V(1.061,.374,.553),off)
   }
   let footTilt=0
   if(id==='takeL'||id==='balance'){
    const b=sin(a*(id==='takeL'?1:.728))
    const lift=q*max(0,s*b)
    const forward=id==='takeL'
    knee.lerp(V(s*(forward?.561:.629),forward?.115:-.151,.449),lift)
    ankle.lerp(V(s*(forward?.911:1.201),forward?-.075:-.21,forward?.855:.526),lift)
    footTilt=lift
   }
   if(scene?.leg)footTilt=q*(scene.leg(s,knee,ankle)||0)
   let raise=max(0,-s*step)
   ankle.y+=raise*.163;ankle.z+=.18*raise;knee.z+=.128*raise
   flex(b.thigh,hip,knee, .51);flex(b.shin,knee,ankle,.49)
   b.foot.position.copy(ankle)
   b.foot.rotation.set(kneel*1.23-.45*off-.449*footTilt,.155*s,.535*off+s*.245*footTilt)
   const start=V(.108*s,.515+s*.045,.502-s*.069)
   arm(b,start.lerp(hand(s),q),pole(s),ears,id==='takeL'&&s===-1?q:0)
  }
  extras(id,t,q,sec,dx,dy)
  stage(id,t,q,a,scene?.prop)
  return {dy,kneel,dx:stunt?.x??dx,pitch,q,stunt,id,t,a,center:dy+size*(baseHeight+1.03+bob)}
 }
 return {pose,dress,rotor,head:head.root}
}