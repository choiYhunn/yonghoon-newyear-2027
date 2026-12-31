import {byId} from './moves.js'
import {ramp,sat,tau} from './parts.js'
const {sin,cos,abs,floor}=Math
const rand=i=>{const v=sin(i*3642.38+12.3)*4358;return v-floor(v)}
function star(c,x,y,r,col){
 c.save();c.translate(x,y);c.fillStyle=col;c.beginPath();c.moveTo(0,-r)
 for(let i=0;i<4;i++){c.quadraticCurveTo(r*.12,-r*.12,r,0);c.rotate(Math.PI/2)}
 c.closePath();c.fill();c.restore()
}
function heart(c,x,y,r,angle=0){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(r,r)
 const g=c.createLinearGradient(0,-.7,0,.8);g.addColorStop(0,"#ff7990");g.addColorStop(.65,"#ff3556");g.addColorStop(1,"#dc1541")
 c.fillStyle=g
 c.beginPath();c.moveTo(0,-.425);c.bezierCurveTo(-.39,-1.21,-1.24,-.676,-.898,.033);c.quadraticCurveTo(-.7,.43,0,.937);c.quadraticCurveTo(.7,.43,.898,.033);c.bezierCurveTo(1.24,-.676,.39,-1.21,0,-.425);c.fill()
 c.fillStyle="#ffffffaa";c.beginPath();c.ellipse(-.555,-.452,.156,.075,-.81,0,tau);c.fill();c.restore()
}
function medal(c,x,y,r,a){
 c.save();c.translate(x,y);c.scale(.53+.47*abs(cos(a)),1)
 c.fillStyle="#ffbc25";c.strokeStyle="#e48712";c.lineWidth=r*.135;c.beginPath();c.arc(0,0,r,0,tau);c.fill();c.stroke()
 c.fillStyle="#fff3b1";c.font="900 "+r*1.18+"px Arial";c.textAlign="center";c.textBaseline="middle";c.fillText("₩",0,1);c.restore()
}
const folios=["#eb405b","#387aff","#ffb310","#7742cf","#009c94"]
export function flakes(c,w,h,time,area=1){
 c.save()
 for(let i=1;i<89*area;i++){
  const z=rand(i+120),x=(w*rand(i)+sin(time*.65+i)*18+w)%w
  const y=((time*(.024+.07*z)+rand(i+76))%1)*h
  const r=(.7+z*z*2.4)*Math.max(.78,h/920)
  c.globalAlpha=.34+.48*rand(i+13)
  if(i%9===0)star(c,x,y,r*2.45,"white")
  else{c.fillStyle="#fff";c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
 }
 c.restore()
}
export function sparkles(c,layout,clock,id,t,burst,reduced){
 const {x,y,w,h,unit:u,bag,lamb}=layout
 c.clearRect(0,0,w,h)
 const ct=reduced?10.45:clock
 flakes(c,w,h,ct,Math.min(w/840,1.23))
 if(bag&&bag.r>0){
  for(let i=0;i<3;i++){
   const f=1.39+sin(ct*3.28+i*2.25)
   star(c,bag.x+bag.r*[.928,-.837,.693][i],bag.y-bag.r*[.563,.945,1.11][i],f*bag.r*.073,"#ffb32e")
   star(c,bag.x+bag.r*[.928,-.837,.693][i],bag.y-bag.r*[.563,.945,1.11][i],f*bag.r*.052,"#fffbd6")
  }
 }
 const g=byId[id],elapsed=t*(g?.sec||1)
 if(g&&!reduced){
  const mode=g.fx
  const amp=ramp(0,.17,t)*ramp(1,.85,t)
  c.save();c.globalAlpha=amp
  for(let i=0;i<20;i++){
   const phase=(elapsed*.66+rand(i)*1.64)%1
   let size=u*(.04+.088*rand(i+34))*Math.sin(phase*Math.PI)
   const px=x+(i%2?1:-1)*u*(.87+rand(i+32)*.661+phase*.58)
   const py=y-u*(.821+rand(i+44)*2+phase*1.427)
   if(g.stunt&&layout.faces){
    let clear=1
    for(const face of layout.faces){
     const dist=Math.hypot(px-face.x,py-face.y)
     clear=Math.min(clear,ramp(face.r+size*.25,face.r+size*3.6,dist))
    }
    if(!clear)continue
    c.globalAlpha=amp*clear
   }
   if(mode==='heart')heart(c,px,py,size*1.3,sin(i+elapsed*3)*.4)
   else if(mode==='letter'&&i%3===0){
    c.save();c.translate(px,py);c.rotate(.43*sin(i+4*ct));c.font="1000 "+size*3.1+"px Arial"
    c.lineWidth=3;c.strokeStyle='#fff';c.fillStyle=i%2?'#2672ff':'#f9423c';c.strokeText('L',0,0);c.fillText('L',0,0);c.restore()
   }
   else if(mode==='police'){
    star(c,px,py,size*1.7,i%2?"#2988ff":"#ff3933")
   }
   else if(mode==='note'){
    c.save();c.fillStyle=folios[i%5];c.translate(px,py);c.rotate(.266*sin(ct*5+i));c.font="900 "+(size*3.45)+"px Arial";c.fillText(i%2?"♫":"♪",0,0);c.restore()
   }else if(mode==='coin')medal(c,x+(rand(i+76)-.5)*Math.min(w,u*7),y+u*(-5+5.153*phase),size*1.318,elapsed*5+i)
   else if(mode==='flower'||mode==='gold'){
    c.save();c.translate(px,py);c.rotate(phase*tau)
    c.fillStyle=mode==='flower'?"#ff8294":"#f8ae17"
    for(let l=0;l<5;l++){c.rotate(tau/5);c.beginPath();c.ellipse(0,size*.77,size*.439,size*.624,0,0,tau);c.fill()}
    c.fillStyle="#fff7bc";c.beginPath();c.arc(0,0,.39*size,0,tau);c.fill();c.restore()
   }else star(c,px,py,size*1.82,i%3?"#ffbd25":"#fff")
  }
  if(id==='heart')heart(c,x+.093*u,y-2.19*u,u*(.246+.038*sin(elapsed*12)),-.064)
  c.restore()
 }
 if(burst&&clock-burst.start<1.92){
  const p=(clock-burst.start)/1.92
  c.save();c.globalAlpha=1-ramp(.48,.885,p)
  for(let i=0;i<42;i++){
   const px=burst.x+(rand(125+i)-.5)*p*u*6.4,py=burst.y+u*(p*p*6.08-p*(3+rand(12+i)*5.48))
   if(i%4===0)star(c,px,py,u*.094,"#ffb021")
   else if(burst.type==='love')heart(c,px,py,u*.097,i*.53)
   else {c.save();c.translate(px,py);c.rotate(8*p+i);c.fillStyle=folios[i%5];c.fillRect(-u*.046,-u*.026,u*.092,u*.056);c.restore()}
  }
  c.restore()
 }
}