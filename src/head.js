import * as T from 'three'
import {pi,tau,V,mix,sat,ramp,group,oval,mesh,mat,surface,loft,band,tube,wheel,ink,gold,bake,ivory,skin} from './parts.js'

// Cross sections measured in the portrait's logical 413 x 531 coordinate space.
// y, left and right silhouette, brow/face depth, back of skull, temple depth.
const rows=[
 [27,202,202,0,0,0],[29,182,226,19,-23,-3],[32,169,240,30,-32,-3],[35,160,251,36,-39,-3],[39,151,262,44,-47,-5],
 [46,139,272,51,-61,-7],[55,130,281,65,-72,-8],[65,124,288,76,-84,-8],
 [81,117,295,87,-99,-7],[98,113,300,89,-108,-6],[113,112,301,90,-112,-5],
 [130,113,299,88,-115,-6],[143,116,297,86,-114,-7],[155,118,294,82,-112,-8],
 [167,122,291,81,-108,-7],[180,126,286,82,-104,-6],[194,130,283,84,-98,-4],
 [205,134,280,85,-91,0],[218,138,276,84,-80,5],[231,143,271,83,-64,12],
 [244,149,266,82,-43,19],[253,153,261,80,-24,28],[262,158,255,78,-4,36],
 [270,166,247,77,17,45],[276,175,238,75,32,52],[281,186,227,71,40,56],
 [285,197,216,67,47,56],[287,206,207,59,55,57]
]
const bump=(x,y,w,h)=>Math.exp(-((x/w)**2+(y/h)**2))
function shape(x,y){
 const tx=Math.abs(x-206)
 return 18*bump(x-206,y-210,13,10)+13*bump(x-206,y-196,10,28)
  +7*bump(tx-14,y-213,8,7)-4*bump(x-206,y-221,10,4)
  +4*bump(tx-34,y-145,25,9)-6*bump(tx-32,y-167,18,11)
  +3*bump(tx-46,y-190,18,18)+6*bump(x-206,y-238,23,6)+4*bump(x-206,y-247,21,5)
  +9*bump(tx-55,y-101,22,45)+5*bump(tx-32,y-59,25,28)
}
// Preserve the actual part and contour at the crown in the front projection.
const crown=[[112,103],[115,86],[118,78],[125,64],[133,54],[144,46],[155,40],[166,36],[178,33.8],[187,34.4],[196,35.7],[201,34.2],[209,31.7],[218,29.1],[228,28.8],[239,30.2],[249,33.1],[260,38.6],[270,46.7],[280,55.9],[289,67],[295,80],[300,99],[303,107]]
function hairline(x){
 const i=crown.findIndex(([xt])=>x<xt)
 if(i<1)return 110
 const [a,y]=crown[i-1],[b,z]=crown[i]
 return mix(y,z,(x-a)/(b-a))
}
const sinStrand=(a,y)=>Math.sin(a*26+y*.014)
function faceMesh(parent,atlas){
 const xyz=[],uv=[],idx=[],blinks=[],crownShade=[]
 const slices=112
 const ySteps=192
 const uvAt=(x,y)=>[(x-94)/224,1-(y-22)/272]
 for(let i=0;i<=ySteps;i++){
  const y=mix(27,287,i/ySteps)
  let k=0;while(rows[k+1][0]<y)k++
  const p=rows[k],q=rows[k+1]
  const [,left,right,front,back,mid]=p.map((a,j)=>mix(a,q[j],(y-p[0])/(q[0]-p[0])))
  for(let j=0;j<=slices;j++){
   const a=tau*(j/slices-.5),cs=Math.cos(a),sn=Math.sin(a),u=Math.abs(sn)
   const x=mix(left,right,(sn+1)/2)
   const r=ramp(50,85,y)*ramp(287,266,y)
   const isBack=cs<0
   let z=isBack?mid+(mid-back)*cs:mid+(front-mid)*Math.pow(cs,.77)+shape(x,y)*ramp(0,.5,cs)
   let xp=x,yp=y
   const soft=ramp(0,.22,-cs),nape=169-60*cs+5*Math.cos(x*.089)
   if(isBack){
    // Keep the UV field continuous across the nape, with skin underneath the hair.
    const strand=.95*Math.sin(51*a+.026*y)+.77*Math.sin(29*a-.037*y)
    const su=sn<0?159:256
    z-=strand*soft*r*ramp(nape,nape-13,y)
    xp=mix(x,su,soft)
    yp=mix(y,220+15*ramp(158,245,y),soft)
   }
   // Ear edges meet the profile below the hair.
   const limit=hairline(x)
   const yActual=y+Math.max(0,limit-y)*ramp(101,72,y)
   if(!isBack){
    yp=yActual
    if(y<114)yp=Math.max(yp,limit+.86)
   }
   if(y<145&&Math.abs(cs)<.18){xp-=Math.sign(sn)*ramp(.18,.01,Math.abs(cs))*2.1}
   const xx=(x-206.4)*.00768, yy=(287-yActual)*.00657+.11, zz=z*.0067
   xyz.push(xx,yy,zz)
   // Shade unseen scalp texels from the back. Keep the portrait exposure unchanged in front.
   const scalp=Math.max(ramp(49,30,y),ramp(1,.51,cs)*ramp(95,47,y),ramp(.36,.0,cs)*ramp(nape+7,nape-9,y))
   const tuft=.014+.004*Math.cos(3*a)+.0028*Math.sin(45*a+y*.055)+.0017*Math.cos(107*a+.16*y)
   crownShade.push(scalp,tuft,ramp(.085,-.18,cs)*(.14+.38*ramp(195,270,y)))
   uv.push(...uvAt(xp,yp))
   let dist=y-167.4,ex=Math.abs(x-206.1)-32
   if(!isBack&&Math.abs(ex)<24&&Math.abs(dist)<18){
    const close=-Math.min(6,Math.abs(dist)*.9)*Math.sign(dist)*ramp(21,13,Math.abs(ex))*ramp(18,8,Math.abs(dist))
    blinks.push([xyz.length-2,yy,-close*.00657])
   }
   const b=i*(slices+1)+j
   if(i&&j)idx.push(b-slices-2,b,b-slices-1,b-slices-2,b-1,b)
  }
 }
 const m=meshSurface(parent,atlas,xyz,uv,idx,crownShade)
 const pos=m.geometry.attributes.position

 // Curved auricles with their own front projection.
 for(const s of [-1,1]){
  const v=[],u=[],f=[],cx=s<0?125:289
  for(let i=0;i<=20;i++)for(let j=0;j<=24;j++){
   let a=j/24*tau, t=i/20*pi, dx=Math.cos(a)*10.9*Math.sin(t),dy=-Math.cos(t)*27
   let px=cx+dx-s*dy*.24,py=189+dy
   v.push((px-206)*.00768,(287-py)*.00657+.11,(Math.sin(a)*14*Math.sin(t)+2)*.0067)
   u.push(...uvAt(Math.min(298.5,Math.max(114.9,px)),py))
   const n=i*25+j
   if(i&&j)f.push(n-26,n-25,n,n-26,n,n-1)
  }
  meshSurface(parent,atlas,v,u,f)
 }
 let previous=0
 return b=>{
  if(previous===b)return
  for(const [i,y,d] of blinks)pos.array[i]=y+d*b
  pos.needsUpdate=true;previous=b
 }
}
function meshSurface(p,texture,v,u,f,crownShade){
 const finish=new T.MeshBasicMaterial({map:texture,side:T.DoubleSide,toneMapped:false})
 finish.userData.portrait=true
 finish.onBeforeCompile=shader=>{
  shader.vertexShader='attribute vec3 hairTone; varying vec3 tone;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n tone=hairTone;')
  shader.fragmentShader='varying vec3 tone;\n'+shader.fragmentShader.replace('#include <map_fragment>','diffuseColor *= texture2D(map, vMapUv, -0.72); diffuseColor.rgb = mix(diffuseColor.rgb * (1.0 - tone.z), vec3(tone.y, tone.y*.96, tone.y*1.12),tone.x);')
 }
 const m=surface(p,finish,v,u,f)
 m.geometry.setAttribute("hairTone",new T.Float32BufferAttribute(crownShade||new Array(v.length).fill(0),3))
 return m
}

export function makeHead(parent,atlas){
 const root=group(parent,0,1.286,.008);root.scale.set(.888,1.107,.969)
 const close=faceMesh(root,atlas)
 const gat=group(root,0,1.42,-.04)
 loft(gat,ink,[[0,1.07],[.02,1.085],[.057,1.042],[.065,.69],[.09,.729],[.145,.71],[.62,.541],[.654,.51],[.68,.48],[.69,.001]],64)
 band(gat,gold,.108,.035,.742)
 band(gat,0x304264,.19,.1,.712)
 for(const s of [-1,1]){
  tube(gat,ink,.014,[[s*.8,0,0],[s*.805,-.55,.03],[s*.739,-1.04,.15],[s*.64,-1.35,.21]])
  for(let i=0;i<6;i++)oval(gat,i%2?gold:0xc84336,s*(.78-i*.02),-.87-i*.081,.12+i*.02,.04)
 }
 bake(gat)
 const shades=group(root,0,.912,.575)
 for(const s of [-1,1]){
  const l=group(shades,s*.256,0,-.03)
  l.rotation.y=s*.24
  oval(l,0x111225,0,0,0,.203,.162,.029)
  wheel(l,gold,0,0,.002,.2,.015).scale.y=.81
  tube(l,0x536382,.012,[[-.135,.044,.025],[-.09,.083,.028],[-.04,.11,.022]])
  tube(l,gold,.012,[[s*.2,.026,.005],[s*.25,.056,-.06],[s*.34,.051,-.43]])
 }
 tube(shades,gold,.016,[[-.072,.02,.008],[0,.045,.047],[.072,.02,.008]])
 bake(shades)
 const ears=group(root)
 for(let s of [-1,1]){
  let ear=group(ears,s*.46,1.55,-.09)
  ear.rotation.z=-s*.35
  const pts=[[-.26,0],[0,.44],[.26,0]]
  patchEar(ear,pts,0x252336,.12)
  const earIn=group(ear,0,.044,.127);earIn.scale.setScalar(.6)
  patchEar(earIn,pts,0xff92a6,.01)
 }
 bake(ears)
 const styles=[null,gat,shades,ears]
 return {root,close,wear(i){styles.forEach((m,k)=>{if(m)m.visible=k===i})}}
}
function patchEar(p,pts,c,d){
 const sh=new T.Shape(pts.map(([x,y])=>new T.Vector2(x,y)))
 const m=mesh(p,new T.ExtrudeGeometry(sh,{depth:d,bevelSize:.043,bevelThickness:.05,bevelSegments:5}),c)
 m.position.z=-.07
}