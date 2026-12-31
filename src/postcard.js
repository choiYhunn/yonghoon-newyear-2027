import {flakes,sparkles} from './effects.js'
const layers={}
const sky=night=>{
 const key=night?'assets/night-p.webp':'assets/snow-p.webp'
 if(!layers[key]){
  const pic=new Image();pic.src=key
  layers[key]=pic.decode().then(()=>pic)
 }
 return layers[key]
}
function split(text,width){
 const vals=[...text]
 if(vals.length<=width)return [text]
 const out=[]
 while(vals.length){
  let i=width
  if(vals.length>width){const prev=vals.lastIndexOf(' ',width);if(prev>width*.62)i=prev}
  out.push(vals.splice(0,i).join('').trim())
  if(vals[0]===' ')vals.shift()
 }
 return out
}
function writing(ctx,msg,y,size,night){
 ctx.font=size+'px Jua, sans-serif';ctx.textAlign="center";ctx.textBaseline="middle"
 const width=ctx.measureText(msg).width
 if(width>927){size*=927/width;ctx.font=size+'px Jua, sans-serif'}
 ctx.lineWidth=size*.129;ctx.lineJoin="round"
 ctx.strokeStyle=night?"#16245c":"#fff";ctx.strokeText(msg,540,y)
 ctx.fillStyle=night?"#fff8e9":"#163969";ctx.fillText(msg,540,y)
}
function flower(ctx,x,y,r){
 ctx.save();ctx.translate(x,y);ctx.fillStyle="#fc5447"
 for(let i=0;i<5;i++){
  ctx.rotate(Math.PI*2/5)
  ctx.beginPath();ctx.ellipse(0,r*.67,r*.493,r*.558,0,0,Math.PI*2);ctx.fill()
 }
 ctx.fillStyle="#ffdc77";ctx.beginPath();ctx.arc(0,0,.33*r,0,Math.PI*2);ctx.fill()
 ctx.restore()
}
export function postcard(canvas,figure,night,clock,move,t,signature="용훈"){
 const ctx=canvas.getContext('2d')
 const fx=document.createElement('canvas');fx.width=1080;fx.height=1350
 const wait=Promise.all([sky(night),document.fonts.ready])
 return async (msg)=>{
  const [land]=await wait
  ctx.drawImage(land,0,0,1080,1350)
  ctx.drawImage(figure,0,0,1080,1350)
  const c=fx.getContext('2d')
  sparkles(c,{x:540,y:1112,h:1350,w:1080,unit:175},clock,move,t,null,false)
  ctx.drawImage(fx,0,0)
  ctx.save()
  ctx.lineWidth=4;ctx.strokeStyle='rgba(255,255,255,.73)'
  ctx.beginPath();ctx.roundRect(30,30,1020,1290,43);ctx.stroke()
  ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillStyle=night?'#ffda89':'#fffae7'
  ctx.font='bold 65px Arial';ctx.lineWidth=6;ctx.lineJoin='round'
  ctx.strokeStyle=night?'#46346a':'#e84d32'
  ctx.strokeText('2027',540,106);ctx.fillText('2027',540,106)
  flower(ctx,420,104,17);flower(ctx,660,104,17)
  const lines=split(msg,17),size=lines.length===1?86:lines.length===2?63:48
  lines.forEach((str,i)=>writing(ctx,str,221+(i-(lines.length-1)/2)*size*1.12,size,night))
  writing(ctx,signature?signature+' 드림':'행복한 2027년',1251,43,night)
  ctx.restore()
 }
}