import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

export const pi=Math.PI, tau=2*pi, V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
export const sat=n=>Math.min(1,Math.max(0,n)), mix=(a,b,t)=>a+(b-a)*t
export function ramp(a,b,x){const q=sat((x-a)/(b-a));return q*q*(3-2*q)}
export function group(parent,x=0,y=0,z=0){
 let g=new T.Group();g.position.set(x,y,z);if(parent)parent.add(g);return g
}
const colors=new Map()
export function mat(color,params){
 if(color?.isMaterial) return color
 if(params) return new T.MeshStandardMaterial({color,roughness:.72,...params})
 if(!colors.has(color))colors.set(color,mat(color,{}))
 return colors.get(color)
}
export const gold=mat(0xffc14e,{metalness:.35,roughness:.35,emissive:0x492800}), ivory=0xfff7e5, ink=0x121a32,skin=0xf3bb99
export function mesh(parent,geo,color,x=0,y=0,z=0){
 const m=new T.Mesh(geo,mat(color));if(parent)parent.add(m);m.position.set(x,y,z);return m
}
const sphere=new T.SphereGeometry(1,24,16),small=new T.SphereGeometry(1,12,10)
export function oval(p,c,x,y,z,w,h=w,d=w){
 const m=mesh(p,w<.09?small:sphere,c,x,y,z);m.scale.set(w,h,d);return m
}
export function tube(p,c,r,points){
 const path=new T.CatmullRomCurve3(points.map(a=>V(...a)))
 return mesh(p,new T.TubeGeometry(path,Math.max(8,points.length*4),r,8,false),c)
}
export function wheel(p,c,x,y,z,r,width){
 return mesh(p,new T.TorusGeometry(r,width,8,48),c,x,y,z)
}
export function patch(p,c,points,depth=.015){
 let sh=new T.Shape()
 points.forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));sh.closePath()
 let geo=new T.ExtrudeGeometry(sh,{depth,bevelSize:.008,bevelThickness:.008,bevelSegments:3})
 return mesh(p,geo,c)
}
// A series of elliptical cloth cross sections, with optional gathers.
export function loft(parent,color,sections,n=36,folds=0){
 const vert=[],idx=[],uv=[]
 for(let i=0;i<sections.length;i++){
  const [y,rx,rz=rx,cz=0,cx=0]=sections[i]
  for(let j=0;j<=n;j++){
   const a=tau*j/n, k=1+folds*(Math.cos(a*8+.17*y)+.5*Math.sin(13*a+y))
   vert.push(cx+k*rx*Math.sin(a),y,cz+k*rz*Math.cos(a))
   uv.push(j/n,i/(sections.length-1))
   const b=i*(n+1)+j
   if(i&&j)idx.push(b-n-2,b-n-1,b,b-n-2,b,b-1)
  }
 }
 return surface(parent,color,vert,uv,idx)
}
export function surface(p,c,vert,uv,idx){
 let g=new T.BufferGeometry()
 g.setAttribute("position",new T.Float32BufferAttribute(vert,3))
 g.setAttribute("uv",new T.Float32BufferAttribute(uv,2))
 g.setIndex(idx);g.computeVertexNormals();return mesh(p,g,c)
}
export function band(parent,c,y,h,w,d=w,cz=0){
 return loft(parent,c,[[y-h/2,w-.005,d-.005,cz],[y-h/2+.006,w,d,cz],[y+h/2-.006,w,d,cz],[y+h/2,w-.005,d-.005,cz]])
}
export function flower(p,x,y,z,size,c=gold,b=ivory){
 const g=group(p,x,y,z);g.scale.setScalar(size)
 for(let i=0;i<5;i++){
  const a=i*tau/5
  oval(g,c,.55*Math.sin(a),.55*Math.cos(a),0,.37,.48,.13).rotation.z=-a
 }
 oval(g,b,0,0,.1,.26,.26,.13)
 return g
}
// Batch rigid embellishments by material so embroidery and buttons need few draw calls.
export function bake(node){
 const groups=new Map()
 node.updateWorldMatrix(true,true)
 const inverse=node.matrixWorld.clone().invert()
 node.traverse(m=>{
  if(!m.isMesh)return
  let list=groups.get(m.material)
  if(!list)groups.set(m.material,list=[])
  const geo=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()
  list.push(geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,m.matrixWorld)))
 })
 node.clear()
 for(let [material,geos] of groups){
  mesh(node,mergeGeometries(geos),material)
  for (const g of geos) g.dispose()
 }
 return node
}
export function paint(w,h,fn){
 const cv=document.createElement("canvas");cv.width=w;cv.height=h
 fn(cv.getContext("2d"),w,h)
 const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex
}
export function shadow(p,x,y,z,w,d,opacity=.46,color=0x192249){
 const map=paint(128,128,(c,w,h)=>{
  const grad=c.createRadialGradient(64,64,0,64,64,64)
  grad.addColorStop(0,"white");grad.addColorStop(.5,"rgba(255,255,255,.45)");grad.addColorStop(1,"rgba(255,255,255,0)")
  c.fillStyle=grad;c.fillRect(0,0,w,h)
 })
 const m=mesh(p,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({color,map,opacity,transparent:true,depthWrite:false}),x,y,z)
 m.rotation.x=-pi/2;return m
}