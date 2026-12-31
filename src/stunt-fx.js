import * as T from 'three'
import {pi,tau,sat,ramp,group,oval,wheel,bake,loft,mesh,tube,patch,flower,gold,ivory} from './parts.js'
const {cos,sin,abs,sqrt}=Math
const red=0xfc414e,ice=0x45f2ff,blue=0x3282ff,sun=0xffc02d
const lit=(color,opacity=1)=>new T.MeshBasicMaterial({color,opacity,transparent:true,depthWrite:false,side:T.DoubleSide})
const pop=(n,s)=>{n.visible=s>.001;if(n.visible)n.scale.setScalar(s)}
// Tapered mesh strips have real depth. The far side hides behind the sleeves.
function ribbon(parent,color,radius,arc,width,rise=0,fade=.9,depth=.37){
 const v=[],tri=[],colors=[]
 const base=new T.Color(color)
 for(let i=0;i<=56;i++){
  const t=i/56,a=t*arc,w=width*sin(t*pi)**.78
  const r=radius*(.962+.038*t)
  for(let s of [-1,1]){
   v.push((r+s*w)*cos(a),(r+s*w)*sin(a),(t-.5)*rise+depth*w*s)
   const c=base.clone().lerp(new T.Color(0xffffff),.49*t)
   colors.push(c.r,c.g,c.b)
  }
  const j=2*i
  if(i)tri.push(j-2,j-1,j,j,j-1,j+1)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(v,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(tri)
 const material=lit(ivory,fade);material.vertexColors=true
 return mesh(parent,geo,material)
}
function turbine(g){
 const wind=group(g)
 for(let i=0;i<3;i++){
  const b=group(wind)
  b.rotation.z=i*tau/3
  ribbon(b,[red,ice,sun][i],2.16,1.85,.079,.322)
  ribbon(b,ivory,2.284,1.14,.025,.021,.92)
  ribbon(b,ivory,1.86,.963,.042,.15,.7).rotation.z=.43
 }
 return ({center,stunt:m})=>{
  wind.position.set(m.x,center,-.17)
  wind.rotation.z=m.roll+.036
  pop(wind,m.fx.rush)
 }
}
function funnel(g){
 const rings=[]
 for(let i=0;i<10;i++){
  const pivot=group(g)
  const r=.498+.171*i
  ribbon(pivot,[ivory,ice,blue,ivory,sun][i%5],r,3.95,.062,-1.061,.83,1.14)
  ribbon(pivot,ivory,r+.066,2.02,.031,-.597,.88,1.01).rotation.z=2
  pivot.rotation.x=-pi*.5
  const n=group(pivot,r,0,.436)
  if(i%3===0)flower(n,0,0,0,.131,i%2?0xff5f75:sun)
  else oval(n,ivory,0,0,0,.063,.043,.052)
  rings.push(pivot)
 }
 return ({a,stunt:m})=>{
  const v=m.fx.rush;g.position.x=m.x
  rings.forEach((n,i)=>{
   pop(n,v*(1+.054*sin(a+i)));n.position.y=(.302+.364*i)*v
   n.rotation.z=2.43*i+a*(i*.049+1.713)
   n.rotation.y=.157*sin(.71*a+i*.2)
  })
 }
}
function floorWind(g){
 const swirls=group(g,0,.174,0);swirls.rotation.x=-pi/2
 for(let i=0;i<3;i++)ribbon(swirls,[ice,ivory,sun][i],1.46+.123*i,2.21,.077,.227).rotation.z=tau*i/3
 const upper=group(g)
 for(let s of [-1,1])ribbon(upper,s<0?ice:ivory,1.637,2.46,.075,.271,.76).rotation.z=s*pi/2
 return ({id,a,stunt:m})=>{
  const f=m.fx.rush
  pop(swirls,f);swirls.rotation.z=a*1.38
  pop(upper,f);upper.position.y=id==='top'?3.757:1.667
  upper.rotation.set(-1.311+.163*cos(a),.29*sin(a),m.turn)
 }
}
function rocket(g){
 const thrusters=[-1,1].map(s=>{
  const n=group(g)
  for(let j=0;j<3;j++){
   const r=.173-.047*j,h=2.12-.471*j
   const flame=loft(n,lit([red,sun,ivory][j],j===0?.82:.95),[[-h,.001],[-.61*h,r*.75],[-.17,r],[.074,r*.612],[.109,.001]],16)
   flame.position.z=.043*j
  }
  return n
 })
 return ({dy,a,stunt:m})=>thrusters.forEach((n,i)=>{
  n.position.set((i?.43:-.43)*m.scale,dy+.088*m.scale,.12)
  pop(n,m.fx.rush*sqrt(m.scale));n.scale.y*=.883+.187*sin(a*6+i)
 })
}
function soap(g){
 const n=group(g)
 const rim=new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  vertexShader:`varying vec3 n;void main(){
   n=normalize(normalMatrix*normal);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,
  fragmentShader:`varying vec3 n;void main(){
   vec3 N=normalize(n);
   float edge=pow(1.-abs(N.z),2.);
   vec3 tint=mix(vec3(.24,.68,1.),vec3(1.,.42,.61),smoothstep(-.9,.7,N.y));
   float shine=smoothstep(.964,.996,dot(N,normalize(vec3(-.59,.7,.46))));
   gl_FragColor=vec4(mix(tint,vec3(1.),shine),.055+edge*.86+shine*.8);
   #include <colorspace_fragment>
  }`
 })
 mesh(n,new T.SphereGeometry(1.38,48,36),rim)
 ribbon(n,ivory,1.331,1.139,.043).rotation.z=1.52
 ribbon(n,ice,1.349,.982,.033).rotation.z=-1.42
 return ({center,stunt:m})=>{
  pop(n,m.fx.flight);n.position.set(m.x,center,.01)
  n.scale.y*=1-.164*(1-sat(m.fx.rush*4))
 }
}
function spring(g){
 const points=[]
 for(let i=0;i<114;i++){
  const f=i/113,a=tau*4.6*f
  points.push([.759*cos(a),f,.759*sin(a)])
 }
 const coil=group(g)
 tube(coil,gold,.05,points)
 tube(coil,0xffe4a3,.013,points.map(([x,y,z])=>[x,y+.025,z+.029]))
 return ({dy,q,stunt:m})=>{
  coil.position.set(m.x,.157+dy,0)
  pop(coil,q)
  coil.scale.y*=1.596-1.081*m.fx.load+.354*m.air
 }
}
function kick(g){
 const trail=group(g)
 for(let j=0;j<3;j++){
  const cut=ribbon(trail,[red,sun,ivory][j],1.375+j*.122,2.298-j*.28,.087,.438)
  cut.rotation.z=-1.52+.123*j
 }
 return ({center,t,stunt:m})=>{
  const y=m.fx.kick
  trail.position.set(0,center-.883,.382)
  pop(trail,abs(y))
  trail.rotation.set(.17,y<0?pi:0,.62*sin(t*33))
 }
}
function saucer(g){
 const disk=group(g),shell=group(disk)
 oval(shell,0x254778,0,-.045,0,1.24,.265,1.24)
 oval(shell,0xdde7fe,0,.075,0,1.102,.228,1.102)
 oval(shell,0x39dabd,0,.247,0,.639,.398,.639)
 oval(shell,ivory,-.327,.474,.314,.146,.063,.068).rotation.z=.54
 for(let i=0;i<18;i++){
  const a=tau*i/18
  oval(shell,i%2?sun:red,1.184*cos(a),.011,1.184*sin(a),.096,.064,.096)
 }
 for(const [y,r,c] of [[.208,.68,gold],[-.198,.784,ice]])wheel(shell,c,0,y,0,r,.059).rotation.x=pi*.5
 bake(shell)
 const cone=mesh(disk,new T.CylinderGeometry(.44,1.64,4.566,48,1,true),lit(0x65ffea,.151),0,-2.47,0)
 const discs=[0,1,2].map(i=>wheel(disk,lit(0x5ffff0,.727),0,0,0,1,.027))
 return ({a,t,stunt:m})=>{
  const f=m.fx.saucer,beam=m.fx.rush
  pop(disk,f);disk.position.set((1-f)*3.13,5.448+.107*sin(a*1.56),0)
  shell.rotation.y=a*1.33;shell.rotation.z=.053*sin(a)
  cone.material.opacity=.152*beam
  discs.forEach((n,i)=>{
   const p=(t*4.55+i/3)%1
   n.position.y=-4.686+4.475*p;n.rotation.x=pi/2
   pop(n,(1.621-p*1.15)*beam)
  })
 }
}
function ram(g){
 const speed=group(g)
 for(let j=0;j<6;j++)oval(speed,lit(j%2?sun:ivory),-1.317+.107*j,1.129+.39*j,-.38,.512+.111*(j%3),.03,.024)
 return ({t,stunt:m})=>{
  pop(speed,m.fx.flight*ramp(.676,.455,t))
  speed.rotation.z=.267;speed.position.x=.57+m.x*.66
 }
}
const builds={heli:turbine,tornado:funnel,mill:floorWind,top:floorWind,launch:rocket,ball:soap,pogo:spring,triple:kick,ufo:saucer,ram}
// Landing ring, tossed snow and impact rays are shared by all the stunts.
function impact(g){
 const ring=wheel(g,lit(0xffcd46),0,.05,0,1,.041)
 const clouds=Array.from({length:13},(_,i)=>oval(g,lit(i%2?0xe9faff:ivory),0,0,0,.1))
 const popper=group(g)
 for(let i=0;i<12;i++){
  const s=group(popper);s.rotation.z=tau*i/12
  const r=i%2?.714:1.12
  patch(s,i%3?0xffcc21:red,[[-.085,.279],[.08,.266],[.02,r]])
 }
 bake(popper)
 return ({t,id,stunt:m})=>{
  const fx=m?.fx
  g.visible=!!fx
  if(!fx)return
  const moment=fx.beats?.filter(v=>v<=t).pop()??fx.hit
  const p=sat((t-moment)*7.74)
  pop(ring,p*1.784);ring.rotation.x=pi/2;ring.material.opacity=(1-p)*.92
  clouds.forEach((n,i)=>{
   const a=tau*i/13,r=.574+p*(1.15+.314*cos(i))
   const amp=(.27+.11*cos(i))*sin(pi*p)
   n.position.set(r*cos(a),.101+.754*(1+.27*sin(i))*4*p*(1-p),r*sin(a))
   n.scale.set(1.24*amp,amp,amp);n.material.opacity=(1-p)*.914;n.visible=p>0&&p<1
  })
  const f=fx.blast==null?0:sat((t-fx.blast)*8)
  popper.position.set(id==='ram'?-.477:0,id==='ram'?1.216:id==='lens'?2.189:.44,id==='lens'?-.897:1.014)
  pop(popper,1.18*sin(pi*f))
 }
}
export function stuntEffects(parent){
 const cache=new Map(),flash=impact(group(parent))
 let active
 return frame=>{
  if(active)active.root.visible=false
  flash(frame)
  if(!frame.stunt||!builds[frame.id])return
  const id=frame.id
  if(!cache.has(id)){
   const root=group(parent)
   cache.set(id,{root,tick:builds[id](root)})
  }
  active=cache.get(id)
  active.root.visible=true;active.tick(frame)
 }
}
