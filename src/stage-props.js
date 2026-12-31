import * as T from 'three'
import {pi,tau,V,group,mesh,loft,band,oval,tube,wheel,patch,gold,ivory,ink,bake,paint,ramp,sat,mix,flower} from './parts.js'
import {sheep,fortuneBag} from './companions.js'
import {between} from './encore.js'
const {sin,cos,abs,max,floor}=Math
const scarlet=0xda2341,mint=0x0ba995,blue=0x225cdb,pink=0xff6883,lemon=0xffd145,wood=0xb75a24
const glow=color=>new T.MeshBasicMaterial({color})
const box=(p,c,x,y,z,w,h,d)=>mesh(p,new T.BoxGeometry(w,h,d),c,x,y,z)
const disc=(p,c,x,y,z,r,d)=>{let n=mesh(p,new T.CylinderGeometry(r,r,d,36),c,x,y,z);n.rotation.x=pi/2;return n}
function letters(p,txt,w,h,x,y,z,col='#fff',bg='',outline=''){
 const map=paint(384,Math.round(384*h/w),(c,W,H)=>{
  if(bg){
   c.beginPath();c.roundRect(3,3,W-6,H-6,H*.27);c.fillStyle=bg;c.fill()
   c.lineWidth=H*.036;c.strokeStyle='#ffffffde';c.stroke()
  }
  c.font='900 '+Math.round(H*(bg ? .64 : .78))+'px "Malgun Gothic","Apple SD Gothic Neo",Arial,sans-serif'
  c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
  if(outline){c.strokeStyle=outline;c.lineWidth=.105*H;c.strokeText(txt,W/2,H*.532,W*.93)}
  c.fillStyle=col;c.fillText(txt,W/2,H*.532,W*.93)
 })
 return mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide}),x,y,z)
}
function pop(p,x,y,z,k=1,rz=0){
 p.visible=k>.002
 p.position.set(x,y,z);p.scale.setScalar(max(.001,k));p.rotation.z=rz
}
function pulse(p,w,k){p.scale.setScalar(w*(1+.098*sin(k)))}
function lineBetween(p,a,b){
 p.position.lerpVectors(a,b,.5)
 const dir=b.clone().sub(a)
 p.scale.y=dir.length();p.quaternion.setFromUnitVectors(V(0,1,0),dir.normalize())
}
function candyHeart(p){
 const g=group(p),pts=[]
 for(let i=0;i<48;i++){
  const a=i*tau/48
  pts.push([.018*16*sin(a)**3,.018*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))])
 }
 patch(g,scarlet,pts,.073)
 oval(g,0xfff3f8,-.167,.123,.09,.063,.028,.014).rotation.z=.465
 return bake(g)
}
function note(p){
 const g=group(p)
 box(g,0x007953,0,0,0,.95,.446,.025)
 box(g,0xa3eca2,0,0,.022,.89,.387,.015)
 for(let s of [-1,1])disc(g,0x168954,s*.336,0,.035,.059,.016)
 disc(g,0x12815d,0,0,.037,.172,.021)
 letters(g,'₩',.29,.305,0,0,.055)
 return bake(g)
}
function spark(p,x,y,z,r,c=lemon){
 const g=group(p,x,y,z),pts=[]
 for(let i=0;i<10;i++){
  const a=i*pi/5;pts.push([sin(a)*r*(i%2?.48:1),cos(a)*r*(i%2?.48:1)])
 }
 patch(g,c,pts,.027)
 return g
}
const factories={
 grow(g){
  const lamb=group(g);const head=sheep(lamb)
  return ({p,a})=>{
   head.rotation.z=.116*cos(a)
   pop(lamb,0,.67-.51*p,.894+.14*p,p*.99,.083*sin(a))
  }
 },
 ie(g){
  const shy=letters(g,'I',.48,.54,-.97,2.44,.293,'#fff','#5875d4'),loud=letters(g,'E!',.788,.604,1.07,2.485,.295,'#fff','#e22c46')
  return ({p,a})=>{shy.visible=p<.51;loud.visible=!shy.visible;pulse(loud,1,2*a);loud.rotation.z=-.246}
 },
 phone(g){
  const n=group(g)
  tube(n,scarlet,.096,[[.009,-.374,0],[.124,-.252,0],[.16,.15,0],[.076,.419,0]])
  for(let s of [-1,1]){
   oval(n,scarlet,-.019,.35*s,0,.184,.144,.127)
   oval(n,0x982039,-.025,.35*s,.108,.104,.081,.032)
   for(let x of [-1,0,1])oval(n,ivory,-.025+x*.048,.35*s,.137,.012)
  }
  bake(n)
  const rings=[1,2].map(i=>mesh(g,new T.TorusGeometry(.24*i,.021,7,24,1.26),gold))
  return ({r,a})=>{
   n.position.copy(r);n.position.z+=.063;n.rotation.z=-.24+.074*sin(a*2)
   rings.forEach((m,i)=>{m.position.copy(r);m.position.x+=.152;m.position.y+=.21;m.rotation.z=-.417;pulse(m,1,a*2+i)})
  }
 },
 lookback(g){
  for(let i=0;i<3;i++)spark(g,.838+.198*i,2.331-.136*i,.44,.153-.02*i,i===1?pink:lemon)
  return ({t,a})=>{g.visible=t>.49;g.rotation.z=.047*sin(2*a)}
 },
 tree(g){
  const branches=[-1,1].map(s=>{
   const b=group(g)
   tube(b,wood,.035,[[0,0,0],[s*.09,.27,.018],[s*.047,.56,0]])
   for(let j=0;j<5;j++)oval(b,j%2?0x11945c:0x76c947,s*(.09+.102*(j%2?1:-1)),.191+.101*j,.035,.109,.163,.052).rotation.z=-.87*s*(j%2?1:-1)
   return bake(b)
  })
  return ({l,r,a})=>branches.forEach((n,i)=>pop(n,...(i?r:l).toArray(),1,.481*sin(a*2+i)))
 },
 knock(g){
  const rings=[0,1,2].map(i=>wheel(g,glow(i===1?0x2072ee:0xffe468),0,0,0,.42,.026))
  const mark=letters(g,'똑!',.7,.475,0,0,0,'#2355af','#fff')
  return ({r,t,p})=>{
   const u=t<.369?(t-.191)/.177:(t-.431)/.211
   mark.visible=p>.69;mark.position.set(r.x+.473,r.y+.482,r.z+.24);mark.rotation.z=-.137
   rings.forEach((m,i)=>{const k=(u-.16*i)*1.37
    m.visible=k>0&&k<1;m.position.copy(r);m.position.z+=.351;m.scale.setScalar(.4+1.26*k)})
  }
 },
 aura(g){
  const halos=[0,1,2].map(i=>{
   const h=wheel(g,glow(i===1?0xfff6cb:0xffb222),0,1.88,-.54,.951+.133*i,i===1?.036:.019)
   return h
  })
  for(let i=0;i<11;i++)spark(g,1.35*cos(i*tau/11),1.88+1.159*sin(i*tau/11),-.475,.073,lemon)
  return ({a})=>halos.forEach((h,i)=>pulse(h,.977,.511*a+.862*i))
 },
 catch(g){
  const heart=candyHeart(g)
  return ({a,p})=>pop(heart,(1-p)*1.22*cos(a*.5),1.09+(1-p)*(.47+.32*sin(a*.5)),.963,.864+.35*p,.21*sin(a))
 },
 brush(g){
  const n=group(g)
  box(n,mint,.272,0,0,.811,.067,.071);oval(n,mint,.67,0,0,.089,.039,.048)
  for(let i=0;i<7;i++)box(n,i%2?ivory:0xa7efff,.47+i*.033,.078,0,.032,.091,.085)
  bake(n)
  const foam=Array.from({length:9},(_,i)=>oval(g,i%2?0xbbeaff:ivory,0,0,0,.06+.011*(i%3)))
  return ({l,a})=>{
   pop(n,l.x-.43,l.y-.007,l.z+.046,1,.071*sin(3*a))
   foam.forEach((m,i)=>{const k=(a*.22+i*.187)%1;pop(m,i*.066-.246,1.738+k*.238,.85,(.058+.011*(i%3))*(1-k))})
  }
 },
 envelope(g){
  const n=group(g)
  box(n,0xcb2036,0,0,0,1.02,.573,.051)
  box(n,0xff5155,0,0,.032,.96,.512,.012)
  patch(n,scarlet,[[-.507,.282],[.507,.282],[0,-.051]],.011).position.z=.05
  disc(n,gold,0,-.038,.076,.149,.026)
  letters(n,'福',.266,.25,0,-.035,.096,'#b82031')
  bake(n)
  const cash=note(g)
  return ({p,a,t})=>{
   pop(n,0,.716,.926,p,-.077*sin(a))
   pop(cash,0,.74+.259*ramp(.57,.72,t),.868,p,.142)
  }
 },
 soup(g){
  const n=group(g)
  loft(n,ivory,[[-.25,.001],[-.242,.238],[-.172,.263],[-.1,.38],[.054,.492],[.137,.526],[.14,.482]])
  band(n,blue,.068,.042,.516);band(n,gold,.123,.034,.534)
  oval(n,0xffce77,0,.115,0,.491,.036,.49)
  for(let i=0;i<12;i++){
   const d=i%2?.36:.21
   oval(n,ivory,d*cos(2.39*i),.163,d*sin(2.39*i),.108,.032,.073).rotation.y=i
  }
  for(let i=-2;i<=2;i++)box(n,i%2?mint:ink,.092*i,.207,.064*i,.152,.027,.04).rotation.y=i*2.4
  bake(n)
  const more=letters(g,'+1',.637,.424,0,0,0,'#fff','#e53c41')
  const steam=[0,1,2].map(i=>tube(g,ivory,.017,[[0,0,0],[.062,.107,0],[-.01,.24,0]]))
  return ({r,p,t,a})=>{
   pop(n,0,r.y,.78,1,.057*sin(a));n.rotation.x=.27-.641*p
   pop(more,.86,r.y+.69,.917,between(t,.3,.345,.403,.465)+between(t,.639,.694,.796,.854),-.13)
   steam.forEach((m,i)=>pop(m,(i-1)*.17,r.y+.292+.053*sin(a+i),.844,1-p))
  }
 },
 jegi(g){
  const n=group(g)
  oval(n,gold,0,.051,0,.137,.051,.137)
  for(let i=0;i<14;i++){
   const x=cos(i*2.4),z=sin(i*2.4)
   tube(n,[scarlet,blue,lemon,mint,ivory][i%5],.028,[[x*.045,.082,z*.045],[x*.07,.26,z*.074],[x*.165,.461+.081*z,z*.158]])
  }
  bake(n)
  return ({p,t,a})=>{
   const high=t>.6375&&t<.8875?2.4:1.245
   pop(n,.612+.105*sin(pi*p),1.038+4*p*(1-p)*high,.985,1,.247*sin(a))
   n.rotation.y=a
  }
 },
 yut(g){
  const sticks=Array.from({length:4},(_,i)=>{
   const n=group(g),stick=new T.CylinderGeometry(.097,.097,.895,20,1,false,-pi/2,pi)
   mesh(n,stick,0xd48839)
   box(n,0xffcf80,0,0,0,.19,.893,.018)
   for(let k of [-1,0,1])for(let s of [-1,1])box(n,0xa03626,0,.28*k,.096,.137,.022,.017).rotation.z=s*.97
   return bake(n)
  })
  return ({p,t})=>{
   const y=4*p*(1-p),spread=ramp(.28,.45,t)
   sticks.forEach((n,i)=>{
    const end=.09+.058*i+(1-p)*1.405
    pop(n,(i-1.5)*(.187+spread*.143)+y*(i>1?.56:-.56),end+(2.41-.24*(i%2))*y,.846+.117*i,1,(i-1.5)*(.13+.426*y)+tau*p*(i%2?1:-1))
    n.rotation.x=p*(tau+pi/2);n.rotation.y=(1-p)*.27
   })
  }
 },
 fan(g){
  const n=group(g)
  const folds=Array.from({length:14},(_,i)=>{
   const k=group(n)
   const c=[0xb01b32,0xe8323b,0xff514b,0xf83745][i%4]
   patch(k,c,[[-.038,.213],[.038,.213],[.099,.974],[-.099,.974]],.022)
   box(k,wood,-.01,.478,.034,.021,.985,.018)
   box(k,gold,0,.913,.054,.199,.041,.019)
   if(i%3===1)flower(k,0,.736,.066,.089,ivory,lemon)
   return bake(k)
  })
  disc(n,gold,0,0,.08,.067,.046)
  return ({l,p,a})=>{
   n.position.copy(l);n.position.z+=.117;n.rotation.z=.336+.27*sin(a)
   folds.forEach((f,i)=>{f.rotation.z=(i-6.5)*(.012+.143*p);f.position.z=i*.001})
  }
 },
 scroll(g){
  const roll=group(g),sheet=group(roll)
  box(sheet,ivory,0,0,0,1.64,.753,.054)
  for(let s of [-1,1])box(sheet,scarlet,0,.334*s,.034,1.629,.055,.009)
  letters(sheet,'합 격',1.07,.622,0,0,.039,'#b11c2d')
  for(let s of [-1,1])flower(sheet,s*.652,0,.051,.098,gold,scarlet)
  bake(sheet)
  const rods=[-1,1].map(s=>{
   const rod=group(roll)
   mesh(rod,new T.CylinderGeometry(.073,.073,.953),0x552634)
   for(let v of [-1,1])oval(rod,gold,0,.453*v,0,.082)
   return bake(rod)
  })
  return ({l,r,p})=>{
   roll.position.set(0,.889,.884)
   roll.rotation.z=Math.atan2(r.y-l.y,r.x-l.x)
   sheet.scale.x=.226+.773*p
   rods.forEach((m,i)=>m.position.x=(i?1:-1)*.817*sheet.scale.x)
  }
 },
 drum(g){
  const n=group(g),stick=group(g)
  box(n,wood,0,.11,0,.066,.407,.063)
  disc(n,scarlet,0,.449,0,.392,.184)
  disc(n,0xfff5cf,0,.449,.092,.358,.013)
  wheel(n,gold,0,.449,.11,.35,.024)
  for(let i=0;i<12;i++)oval(n,wood,.303*sin(i*pi/6),.449+.303*cos(i*pi/6),.106,.022)
  flower(n,0,.449,.114,.134,scarlet,lemon)
  tube(stick,wood,.034,[[0,0,0],[-.39,.27,.039],[-.866,.576,.16]])
  oval(stick,lemon,-.866,.576,.16,.084);bake(n);bake(stick)
  return ({l,r,p})=>{
   n.position.copy(l);n.position.z+=.079;n.rotation.z=.153
   stick.position.copy(r);stick.position.z+=.092;stick.rotation.z=-.273+.355*p
  }
 },
 kite(g){
  const k=group(g)
  for(let i=0;i<4;i++)patch(k,[scarlet,lemon,blue,mint][i],[[0,0],[.438,0],[0,.438]]).rotation.z=i*pi/2
  oval(k,gold,0,0,.054,.117,.117,.041)
  tube(k,scarlet,.018,[[0,-.422,0],[.1,-.68,0],[.052,-.867,0],[.089,-1.031,0]])
  for(let i=0;i<3;i++)box(k,i===1?blue:lemon,.077,-.551-.189*i,0,.205,.064,.041).rotation.z=i*.39-.38
  bake(k)
  const line=mesh(g,new T.CylinderGeometry(.009,.009,1,6),ivory)
  return ({r,p,a})=>{
   pop(k,1.277+.191*p,2.448+.19*cos(.5*a),.26,1,-.16+.13*sin(a))
   lineBetween(line,r,k.position)
  }
 },
 haul(g){
  const n=group(g);fortuneBag(n)
  return ({a,p})=>pop(n,0,-.02+.013*sin(a),.835,.99+.699*p,.056*sin(a))
 },
 buffer(g){
  const tag=letters(g,'99%',.793,.396,.986,2.26,.56,'#fff','#254cb1')
  const err=letters(g,'404',.793,.396,.986,2.26,.56,'#fff','#e23a48')
  const n=group(g,0,1.042,.967)
  for(let i=0;i<10;i++)oval(n,glow(new T.Color().setHSL(.589,.95,.326+i*.064)),.264*sin(.628*i),.264*cos(.628*i),0,.054)
  return ({a,t})=>{n.rotation.z=-floor(a*1.3)*.628;err.visible=t>.66;tag.visible=n.visible=!err.visible}
 },
 logout(g){
  const n=group(g)
  wheel(n,wood,0,-.12,0,.141,.036)
  box(n,0x682831,0,-.466,0,.764,.551,.213)
  box(n,0xb3552c,0,-.363,.112,.784,.288,.043)
  for(let s of [-1,1])box(n,0x421d28,s*.246,-.468,.131,.086,.539,.024)
  box(n,gold,0,-.491,.15,.15,.126,.057);bake(n)
  return ({l,p})=>{pop(n,l.x-.115,l.y,l.z+.109,.924,.425*p);n.rotation.y=.42}
 },
 bug(g){
  const bees=[0,1,2,3].map(i=>{
   const n=group(g)
   oval(n,ink,0,0,0,.191,.218,.156)
   for(let s of [-1,1]){
    tube(n,ink,.014,[[.071*s,.12,0],[.144*s,.269,0],[.193*s,.261,0]])
    oval(n,i%2?mint:scarlet,.094*s,-.073,.086,.1,.185,.118).rotation.z=.14*s
    oval(n,ivory,.066*s,.098,.14,.051);oval(n,ink,.066*s,.096,.181,.024)
    for(let j=-1;j<2;j++)box(n,ink,.202*s,.101*j,0,.17,.021,.033).rotation.z=.34*j*s
    oval(n,ink,.193*s,.261,0,.032)
   }
   return bake(n)
  })
  return ({t,a})=>{
   const split=ramp(.535,.641,t)
   pop(bees[0],.373*sin(a),1.066+.296*cos(a),1,.977*ramp(.369,.314,t),a*.216)
   for(let i=1;i<4;i++)pop(bees[i],(i-2)*1.13*split,1.06+(i===2?-.26:.734)*split+.152*sin(2*a+i),1,.94*split,.33*sin(a+i))
  }
 },
 ping(g){
  const n=group(g)
  box(n,ink,0,.091,0,.389,.774,.07)
  box(n,0x6288eb,0,.091,.034,.329,.697,.018)
  disc(n,ink,-.087,.331,.068,.058,.041);disc(n,blue,-.087,.331,.095,.026,.017)
  flower(n,0,.083,.062,.096,ivory,gold);bake(n)
  const alert=letters(g,'99+',.563,.345,0,0,0,'#fff','#f22249')
  return ({r,p,a})=>{
   pop(n,r.x-.116,r.y,r.z+.16,1,-.15+.072*sin(4*a))
   pop(alert,n.position.x+.225,r.y+.433,r.z+.216,1-p,-.119)
  }
 },
 interview(g){
  const n=letters(g,'면접',.478,.271,-.264,1.083,.474,'#2452b6','#fff')
  const y=spark(g,0,0,0,.215)
  return ({a,t})=>{const u=between(t,.49,.54,.753,.918);pop(y,1.27,2+.149*sin(a),.273,u,a);n.visible=t<.5}
 },
 coffee(g){
  const n=group(g)
  loft(n,ivory,[[-.31,.001],[-.307,.174],[.26,.225],[.268,.001]])
  band(n,wood,-.012,.266,.213)
  band(n,ink,.244,.084,.249);oval(n,ink,0,.294,0,.224,.031,.223)
  flower(n,0,-.024,.215,.105,lemon,ivory);bake(n)
  const bolt=patch(g,lemon,[[1.11,2.49],[.714,1.924],[.942,1.924],[.806,1.494],[1.325,2.102],[1.08,2.102]])
  return ({r,p,t})=>{pop(n,r.x-.083,r.y+.07,r.z+.17,1,p*.931);bolt.visible=t>.475}
 },
 alarm(g){
  const n=group(g)
  disc(n,scarlet,0,0,0,.364,.194)
  disc(n,ivory,0,0,.103,.309,.026)
  for(let i=0;i<12;i++)oval(n,ink,.266*cos(i*pi/6),.266*sin(i*pi/6),.136,.016)
  for(let s of [-1,1]){
   oval(n,gold,s*.239,.303,0,.153,.094,.143).rotation.z=-s*.56
   oval(n,ink,s*.226,-.284,0,.05,.118,.065).rotation.z=s*.34
  }
  box(n,ink,.086,0,.143,.193,.025,.016);bake(n)
  const minute=group(n);box(minute,scarlet,0,.117,.16,.029,.235,.018)
  return ({r,a,p})=>{pop(n,r.x,r.y+.176,r.z+.135,1,.19*sin(a*4)*(1-p));minute.rotation.z=-a}
 },
 deploy(g){
  const n=group(g)
  box(n,0x293859,0,-.31,-.28,1.44,.078,.68)
  box(n,0x596580,0,0,0,1.446,.74,.065)
  box(n,ink,0,0,.032,1.35,.643,.029)
  for(let j=0;j<3;j++)disc(n,[scarlet,lemon,mint][j],-.567+j*.079,.231,.054,.024,.019)
  bake(n)
  const loading=letters(n,'DEPLOY…',1.076,.39,0,-.029,.062,'#ffdb74')
  const deployed=letters(n,'200 OK',1.11,.397,0,-.029,.062,'#55efc9')
  return ({p})=>{n.position.set(0,.679,1.023);loading.visible=p<.5;deployed.visible=!loading.visible}
 },
 pay(g){
  const n=note(g)
  const wings=[-1,1].map(s=>{
   const w=group(n,.451*s,0,0)
   for(let j=0;j<3;j++)oval(w,ivory,s*(.148-.039*j),.127-.088*j,0,.205-.039*j,.059,.047).rotation.z=s*(.39-.259*j)
   return bake(w)
  })
  return ({t,a})=>{
   const x=-1.663+1.52*ramp(.124,.363,t)+1.859*ramp(.484,.759,t)
   pop(n,x,1.12+.133*sin(a*2),1.065,.827*between(t,.073,.197,.682,.791),-.13*sin(a))
   wings.forEach((w,i)=>w.rotation.z=(i?1:-1)*.591*sin(3*a))
  }
 },
 slick(g){
  for(let j=0;j<3;j++)for(let s of [-1,1])
   oval(g,glow(j%2?0x2688ff:0xfffdf3),s*(.926+.097*j),.216+.127*j,.35,.281-.04*j,.028,.027)
  return ({a})=>{g.position.x=.21*sin(a)}
 },
 box(g){
  // Thin beveled edges make the illusion legible in a still shot.
  const n=group(g)
  const wire=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(.928,.581,.827)),new T.LineBasicMaterial({color:0x278afc,transparent:true,opacity:.55}))
  n.add(wire)
  box(n,new T.MeshBasicMaterial({color:0x72dbff,transparent:true,opacity:.31,depthWrite:false}),0,.288,0,.931,.018,.829)
  return ({p})=>pop(n,.223,.292,.385,p)
 },
 light(g){
  const gloves=[-1,1].map(s=>{
   const n=group(g)
   oval(n,ink,0,0,0,.185,.177,.115)
   for(let j=0;j<5;j++){
    const x=(j-2)*.084,y=.283-.032*abs(j-2)
    tube(n,ink,.043,[[x*.56,.036,.018],[x,.164,.013],[x*1.277,y,.022]])
    oval(n,glow([0xff3461,0xffcf3a,0x14f8ba,0x4890ff,0xad69ff][j]),x*1.277,y,.066,.065)
   }
   return bake(n)
  })
  const lights=Array.from({length:16},(_,i)=>oval(g,glow(i%2?0xff3081:0x08e5f7),0,0,0,.049))
  return ({a,r,l})=>{
   gloves.forEach((m,i)=>{const b=i?r:l;pop(m,b.x,b.y,b.z+.106,1,.312*cos(a+i))})
   lights.forEach((m,i)=>{
    const s=i%2?1:-1,u=(a-.054*i)*1.24+.58*s
    pop(m,.567*s+.673*sin(u),1.01+.626*cos(u),.697,.059*(1-i*.053))
   })
  }
 },
 cheer(g){
  const pom=[-1,1].map(s=>{
   const n=group(g)
   for(let i=0;i<32;i++){
    const a=i*2.399,r=.372+.074*cos(i*7)
    const c=i%4===0?ivory:i%3===0?lemon:s>0?scarlet:blue
    tube(n,c,.043,[[0,0,0],[.23*sin(a+.22),.23*cos(a+.22),.066*sin(i)],[r*sin(a),r*cos(a),.171*cos(i)]])
   }
   oval(n,s>0?scarlet:blue,0,0,0,.222)
   return bake(n)
  })
  return ({l,r,a})=>pom.forEach((m,i)=>{const h=i?r:l;pop(m,h.x,h.y,h.z+.126,1,a*(i?1:-1))})
 },
 freeze(g){
  for(let s of [-1,1])for(let v of [-1,1]){
   box(g,ivory,s*.913,1.859+v*.984,.963,.337,.054,.049)
   box(g,ivory,s*1.052,1.859+v*.846,.963,.054,.328,.049)
  }
  const ns=[1,2,3].map(i=>letters(g,'0'+i,.424,.322,.952,.665,.913,'#fff','#d82045'))
  return ({p})=>ns.forEach((m,i)=>m.visible=Math.round(p)===i+1)
 },
 fairy(g){
  const hs=[candyHeart(g),candyHeart(g)]
  return ({l,r,a,p})=>hs.forEach((n,i)=>{const v=i?r:l,s=i?1:-1;pop(n,v.x+s*.112,v.y+.148,v.z+.158,(.52+.066*sin(a*2))*p,-.341*s)})
 },
 mic(g){
  const n=group(g)
  mesh(n,new T.CylinderGeometry(.079,.052,.568,14),ink)
  oval(n,0x697594,0,.373,0,.161,.17,.154)
  band(n,gold,.235,.044,.092);band(n,ink,.373,.031,.161)
  for(let s of [-1,1])band(n,ivory,.373+.063*s,.011,.149)
  bake(n)
  return ({t,r})=>{
   const u=sat((t-.381)/.227),drop=u*u,rebound=between(t,.606,.695,.704,.859)
   pop(n,mix(r.x,1.056,u),mix(r.y,.173,drop)+.179*rebound,.849,1,.528+drop*(pi*1.5-.528)+.319*rebound)
  }
 },
 dj(g){
  const desk=group(g,0,.558,.873)
  box(desk,ink,0,0,0,1.951,.246,.794)
  box(desk,0x38527d,0,.139,0,1.954,.07,.801)
  for(let i=0;i<8;i++)box(desk,[pink,lemon,mint][i%3],-.213+i*.059,.198,.223,.046,.045,.113)
  for(let s of [-1,1])for(let j=0;j<4;j++)box(desk,glow(j<3?0x41efaa:0xff3868),s*(.342+.127*j),0,.402,.094,.085,.027)
  letters(desk,'DJ',.379,.255,0,.012,.414,'#fff')
  bake(desk);desk.rotation.x=.328
  const decks=[-1,1].map(s=>{
   const n=group(desk,s*.562,.189,0)
   mesh(n,new T.CylinderGeometry(.326,.326,.047,36),ink)
   mesh(n,new T.CylinderGeometry(.141,.141,.062,36),s>0?pink:mint)
   box(n,ivory,.203,.029,0,.131,.017,.034);return bake(n)
  })
  return ({a,p})=>decks.forEach((n,i)=>n.rotation.y=(i?a*2:2.111*cos(a))*(1-p))
 },
 limbo(g){
  for(let s of [-1,1]){
   mesh(g,new T.CylinderGeometry(.041,.071,2.874),wood,1.411*s,1.436,0)
   oval(g,gold,1.411*s,2.882,0,.107)
  }
  for(let j=-8;j<=8;j++)mesh(g,new T.CylinderGeometry(.055,.055,.178),j%2?scarlet:ivory,j*.176,2.713,0).rotation.z=pi/2
  bake(g)
  return ()=>{}
 }
}

// Instantiate only the active props. Persistent objects are reused for portraits and repeat plays.
const floorProps=new Set(['jegi','yut','slick','box','limbo'])
export function stageProps(body,sides,rotor){
 const cache=new Map()
 let active
 return (id,t,q,a,p)=>{
  if(active)active.root.visible=false
  if(q<.015||!Object.prototype.hasOwnProperty.call(factories,id))return
  if(!cache.has(id)){
   const root=group(floorProps.has(id)?rotor:body)
   cache.set(id,{root,update:factories[id](root)})
  }
  active=cache.get(id)
  const {root,update}=active
  root.visible=true;root.scale.setScalar(q)
  const [left,right]=sides
  if(id==='light')left.glove.visible=right.glove.visible=false
  update({t,a,q,p,l:left.glove.position,r:right.glove.position})
 }
}
