import {world} from './world.js'
import {sparkles} from './effects.js'
import {ramp,tau} from './parts.js'
const cues=[
 [0,'wave',3,false,'안녕하세요!','용훈이 왔습니다'],
 [2.5,'sebae',0,false,'새해 복','많이 받으세요!'],
 [6.5,'takeL',1,false,'작년 걱정은','저 멀리!'],
 [10.5,'grand',0,true,'감사의 마음을','온몸으로!'],
 [13.5,'heart',2,true,'올해도 우리','행복합시다!']
]
const duration=16.5
const W=1080,H=1920,rate=30
const layer=()=>{const el=document.createElement('canvas');el.width=W;el.height=H;return el}
const image=async src=>{const im=new Image();im.src=src;await im.decode();return im}
async function render(){
 const [day,night]=await Promise.all([image('assets/snow-p.webp'),image('assets/night-p.webp'),document.fonts.load('100px Jua','새해 복'),document.fonts.load('90px Bagel','용훈')])
 const figure=layer(),game=await world(figure)
 game.resize(W,H,1,302)
 const art=layer(),c=art.getContext('2d',{alpha:false}),fx=layer(),snow=fx.getContext('2d')
 const renderText=(line,y,size,font,fill,stroke,width)=>{
  c.font=size+'px '+font;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
  c.save();c.shadowColor='#10325440';c.shadowOffsetY=7;c.lineWidth=width;c.strokeStyle=stroke;c.strokeText(line,540,y)
  c.restore();c.fillStyle=fill;c.fillText(line,540,y)
 }
 let scene=-1
 for(let i=0;i<duration*rate;i++){
  const time=i/rate
  const j=cues.findLastIndex(v=>v[0]<=time)
  const [start,id,k,dark,text1,text2]=cues[j]
  const end=cues[j+1]?.[0]||duration
  const phase=(time-start)/(end-start)
  if(j!==scene){game.dress(k,0);game.night(dark);scene=j}
  const dt=1/rate
  game.view.targetYaw=id==='sebae'?-.836*ramp(.074,.404,phase)*ramp(.95,.592,phase):id==='takeL'?.18*Math.sin(tau*phase):.062*Math.sin(phase*tau)
  const t=j===4?Math.min(.683,phase*.95):phase
  const d=game.draw(id,t,time,dt,0)
  // Put the entire stage below the two-line greeting, leaving the bottom safe for messaging overlays.
  const bottom=1512,scale=.752
  const y=bottom-scale*d.y
  c.drawImage(dark?night:day,0,0,W,H)
  c.drawImage(figure,540*(1-scale),y,W*scale,H*scale)
  sparkles(snow,d,time,id,t,null,false)
  c.drawImage(fx,540*(1-scale),y,W*scale,H*scale)
  const up=(1-ramp(0,.185,time-start))*34
  c.save()
  c.translate(0,up)
  const color=dark?'#ffdf7f':'#ef422f',navy=dark?'#fffdf4':'#173870',outline=dark?'#172659':'#ffffff'
  renderText('2027',175,71,'Arial Black, sans-serif',color,outline,12)
  renderText(text1,286,108,'Bagel',navy,outline,19)
  renderText(text2,404,108,'Bagel',j===1||j===4?color:navy,outline,19)
  c.restore()
  renderText('용훈 드림',1700,55,'Jua',navy,outline,11)
  const left=Math.min(end-time,j===0?1:time-start)
  if(left<.096&&time<16.2){c.fillStyle='rgba(255,252,236,'+(.86*(1-left/.096))+')';c.fillRect(0,0,W,H)}
  const frame=await new Promise(resolve=>art.toBlob(resolve,'image/jpeg',.959))
  const r=await fetch('/frame/'+i,{method:'POST',body:frame})
  if(!r.ok)throw Error('Frame write '+i)
 }
 await fetch('/done',{method:'POST'})
}
render().catch(err=>fetch('/error',{method:'POST',body:String(err.stack||err)}))