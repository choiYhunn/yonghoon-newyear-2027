import * as T from 'three'
import {pi,tau,V,mix,sat,ramp,group,oval,mesh,mat,patch,loft,band,tube,wheel,flower,ink,gold,bake,ivory,skin,paint} from './parts.js'

export const fabrics=[
 {name:"청연 한복",coat:0x1861bc,trim:0x142e64,sleeve:0xfff5dc,tie:0xca2036,pants:0xe1ebfb},
 {name:"홍매 한복",coat:0xbc1531,trim:0x680e2c,sleeve:0xffedc7,tie:0x173e74,pants:0xfff0df},
 {name:"비취 한복",coat:0x008a83,trim:0x104456,sleeve:0xfffce5,tie:0xea4e50,pants:0xdbf6ef},
 {name:"면접 정장",coat:0x151b2b,trim:0x212839,sleeve:0x151b2b,tie:0x151827,pants:0x141927,suit:true}
]

function embroidery({coat}){
 const base='#'+coat.toString(16).padStart(6,'0')
 const map=paint(768,384,(c,w,h)=>{
  c.fillStyle=base;c.fillRect(0,0,w,h)
  for(let i=0;i<9;i++)for(let j=0;j<16;j++){
   const x=(j+(i%2)*.5)*48,y=i*48
   c.save();c.translate(x,y);c.rotate(pi/4)
   c.strokeStyle="rgba(209,224,251,.14)";c.lineWidth=1.1;c.strokeRect(-16,-16,32,32)
   for(let t=0;t<4;t++){c.rotate(pi/2);c.beginPath();c.arc(5,0,3.4,0,tau);c.stroke()}
   c.restore()
  }
 })
 return mat(0xffffff,{map,roughness:.57})
}
function front(p,c,z,points,depth){
 let m=patch(p,c,points,depth);m.position.z=z;return m
}
function jacket(p,f){
 // Three overlapping layers: inner shirt, woven coat and white dongjeong.
 const brocade=embroidery(f)
 loft(p,brocade,[[-.077,.001,.001],[-.07,.613,.396],[-.025,.632,.404],[.21,.578,.37],[.395,.538,.365],[.56,.512,.35],[.835,.554,.362],[1.12,.573,.358],[1.23,.553,.329],[1.325,.411,.297],[1.37,.276,.255],[1.372,.001,.001]],64,.012)
 band(p,f.trim,-.002,.116,.64,.418)
 for(const y of [-.045,.034])band(p,gold,y,.014,.646,.423)
 // Wrapping seams and dark overlapping sash
 tube(p,f.trim,.038,[[.282,1.27,.233],[-.067,.939,.365],[-.362,.713,.281],[-.49,.4,.151],[-.566,.027,.19]])
 band(p,f.trim,.405,.15,.558,.38)
 for(const y of [.34,.465])band(p,gold,y,.014,.562,.385)
 band(p,f.trim,1.335,.119,.31,.282)
 band(p,ivory,1.401,.057,.27,.24)
 for(let s of [1,-1]){
  const a=s<0?.04:0
  const side=group(p,0,0,a);side.scale.x=s
  front(side,f.trim,.322,[[-.36,1.29],[-.198,1.39],[.093,1.01],[0,.898]],.03)
  front(side,ivory,.356,[[-.312,1.32],[-.196,1.395],[.048,1.08],[-.029,1.018]],.017)
 }
 front(p,ivory,.327,[[-.195,1.362],[.19,1.362],[0,1.094]])
 const knot=group(p,.21,.78,.4)
 front(knot,f.tie,0,[[0,.03],[-.09,0],[-.24,-.52],[-.094,-.5]])
 front(knot,f.tie,.018,[[-.025,.03],[.083,.022],[.12,-.38],[.008,-.33]])
 front(knot,f.tie,.027,[[0,-.058],[-.05,.07],[-.245,.126],[-.286,.082],[-.263,-.021]])
 oval(knot,f.tie,-.01,.01,.069,.079,.074,.048)
 flower(knot,0,.013,.119,.045,gold,f.trim)
 // Pendant with an openwork jade ring and silk tassel.
 const nor=group(p,-.293,.415,.336);nor.rotation.y=-.32
 tube(nor,gold,.011,[[0,0,0],[.034,-.095,.015],[.004,-.137,.025],[-.032,-.094,.02],[0,0,0]])
 wheel(nor,0x60dbbd,0,-.164,.04,.073,.023)
 for(let i=0;i<7;i++)tube(nor,f.tie,.009,[[0,-.23,.05],[.006*(i-3),-.325,.084],[.017*(i-3),-.474,.09]])
 oval(nor,gold,0,-.274,.07,.039,.046,.033)
 flower(nor,0,0,.024,.065,gold,0xff8162)
 // Gold blossoms stitched on the skirt, curving around to the back.
 for(let i=0;i<18;i++){
  const a=i*tau/18
  let m=flower(p,Math.sin(a)*.611,.145,.394*Math.cos(a),.044,gold,f.trim)
  m.rotation.y=a
 }
 const emblem=group(p,0,.875,-.366)
 emblem.rotation.y=pi;wheel(emblem,gold,0,0,0,.248,.014);wheel(emblem,gold,0,0,0,.208,.008)
 flower(emblem,0,0,.012,.159,gold,f.trim)
}
function suit(p,f){
 loft(p,f.coat,[[.003,.001,.001],[.01,.538,.379],[.075,.554,.368],[.41,.499,.322],[.97,.536,.334],[1.164,.588,.319],[1.252,.531,.296],[1.32,.287,.244],[1.331,.001,.001]])
 front(p,0xf7fcff,.336,[[-.258,1.345],[.25,1.345],[0,.536]])
 front(p,f.tie,.369,[[0,1.066],[-.108,1.202],[.116,1.202]])
 front(p,f.tie,.368,[[0,1.107],[.088,.75],[0,.55],[-.084,.75]])
 for(let i=0;i<3;i++){
  const b=.7+i*.12
  tube(p,0x9ea4b2,.008,[[-.052,b-.058,.397],[0,b,.397],[.05,b+.059,.397]])
 }
 for(let s of [-1,1]){
  let half=group(p);half.scale.x=s
  front(half,0xfcfcff,.37,[[0,1.22],[.221,1.364],[.219,1.135],[.158,1.054],[.091,1.2]])
  front(half,f.trim,.36,[[.255,1.34],[.413,1.15],[.291,1.136],[.381,1.064],[0,.468]])
  tube(p,f.trim,.017,[[s*.292,.31,.298],[s*.453,.324,.215]])
 }
 for(const y of [.162,.384])oval(p,ink,.013,y,.376,.04,.042,.019)
 front(p,ivory,.334,[[.287,.886],[.387,.936],[.42,.894]])
 tube(p,f.trim,.024,[[.258,.872,.354],[.458,.89,.344]])
 flower(p,-.289,1.111,.405,.042,gold,f.trim)
}
function sleeve(top,bottom,f){
 const c=f.sleeve
 const r=f.suit?.173:.218
 loft(top,c,[[-.658,.01],[-.613,r*.9],[-.555,r],[-.334,r*.956],[-.184,r],[.016,r*1.06],[.105,r*.85],[.168,r*.56],[.19,.01]],30,.017)
 loft(bottom,c,[[-.53,.001],[-.519,r*1.03],[-.391,r*1.09],[-.165,r*1.13],[0,r],[.09,r*.8],[.134,r*.43],[.144,.01]],30,.02)
 if(f.suit){
  band(bottom,0xf6f9ff,-.513,.081,.169)
  for(let i=0;i<3;i++)oval(bottom,0x272846,0,-.387+.06*i,.178,.022)
 }else{
  oval(top,f.coat,0,.043,0,.244,.222,.247)
  band(top,f.trim,-.054,.085,.242)
  band(top,gold,-.081,.017,.245)
  band(top,f.coat,-.124,.076,.24)
  const stripes=[f.trim,0xeb4736,0xffbe43,0x1d9985,f.coat]
  stripes.forEach((col,i)=>band(bottom,col,-.465+i*.058,.062,.247))
  for(let y of [-.49,-.203])band(bottom,gold,y,.012,.25)
 }
}
function pants(top,bottom,foot,f){
 const r=f.suit?.224:.257
 loft(top,f.pants,[[-.596,.01],[-.55,r*.845],[-.488,r*.908],[-.341,r],[0,r*.98],[.11,.132],[.14,.001]],38,.026)
 loft(bottom,f.pants,[[-.514,.01],[-.506,.186],[-.44,.183],[-.378,r*.88],[-.25,r],[-.116,r*.989],[0,r*.941],[.095,r*.899],[.172,r*.731],[.19,.001]],32,f.suit?.01:.046)
 if(!f.suit){
  band(bottom,f.trim,-.451,.085,.195)
  band(bottom,gold,-.447,.014,.197)
 }
 foot.scale.set(1.112,1,1.087)
 const shoe=f.suit?0x161827:0x132039
 loft(foot,shoe,[[-.176,.001,.001,.07],[-.168,.181,.296,.072],[-.14,.218,.362,.072],[-.068,.225,.37,.084],[-.014,.206,.336,.069],[.048,.174,.214,-.02],[.075,.063,.113,-.023]],32)
 band(foot,f.suit?0x33313e:0xe2c496,-.132,.036,.222,.368,.076)
 if(!f.suit){
  tube(foot,0xe7c388,.017,[[0,.059,.05],[0,.029,.24],[0,-.017,.374],[0,-.04,.44]])
  oval(foot,f.trim,0,-.025,.408,.058,.076,.06)
 }
}
function hand(at,s){
 oval(at,skin,0,-.066,0,.124,.139,.101)
 for(let i=0;i<4;i++){
  let x=(i-1.5)*.05
  oval(at,skin,x,-.143+.008*Math.abs(i-1),.006,.041,.091-.01*Math.abs(i-1),.077)
 }
 oval(at,skin,-s*.108,-.062,.049,.059,.099,.06).rotation.z=-s*.51
}
export function tailor(body,sides,k){
 const f=fabrics[k],outfit=[]
 function layer(g){let el=group(g);outfit.push(el);return el}
 const shirt=layer(body)
 if(f.suit)suit(shirt,f);else jacket(shirt,f)
 for(let {side,upper,lower,thigh,shin,foot,glove} of sides){
  sleeve(layer(upper),layer(lower),f)
  pants(layer(thigh),layer(shin),layer(foot),f)
  hand(layer(glove),side)
 }
 outfit.forEach(bake)
 return outfit
}