import {V,pi,tau,ramp,sat} from './parts.js'
const {sin,cos,abs,max,min}=Math

// Width and height reserve the camera's field of view for the entire trick.
// Each stunt has its own anticipation, flight, impact and recovery times.
const roster=[
 ['heli','헬리콥터',4.25,.383,'팔만 좀 벌렸는데…',.48,'관제탑, 저 못 내려요','wind',.94,5.74],
 ['tornado','토네이도',4.6,.516,'바람 좀 쐬고 올게',.4,'양까지 날아가잖아!','wind',1.18,5.42],
 ['mill','윈드밀',4.35,.463,'세배인 줄 알았지?',.39,'이 바닥 내가 닦는다','wind',.15,5.54],
 ['launch','로켓 세배',3.95,.433,'새해 복 많이 받으…',.419,'세요오오오오오!','jets',1.94,4.62],
 ['ram','양 돌진',4,.414,'순해서 안 받는다며',.342,'복 받으라며!!!','star',1.31,6.59],
 ['ball','인간 핀볼',4.15,.497,'딱 한 번만 튕길게',.42,'한 번이 안 끝나','wind',.89,5.76],
 ['trio','분신술',4.95,.521,'혼자 추기 뻘쭘해서',.314,'두 명 더 데려왔어','note',.45,6.28],
 ['lens','왕대두',3.75,.582,'얼굴 잘 보여?',.328,'모공까지 보이겠네','heart',1.827,4.55],
 ['pogo','인간 용수철',3.95,.632,'키 좀 크고 싶었는데',.46,'멈추는 법 아시는 분','wind',1.817,4.78],
 ['triple','공중 삼단킥',4.3,.669,'걱정 하나, 둘…',.595,'나머지 싹 다 날려!','wind',1.09,5.42],
 ['ufo','외계인 픽',5,.325,'올해는 멀리 가볼까',.465,'지구 밖은 좀…','wind',1.78,4.86],
 ['top','헤드스핀',4.5,.417,'머리 좀 굴려 보자',.414,'물리적으로요?','wind',.58,5.47]
]
export const stunts=roster.map(([id,name,sec,sample,line,beat,reveal,fx,extra,width])=>
 ({id,name,sec,sample,line,beat,reveal,fx,extra,width,genre:'폭주',stunt:true}))
export const stuntIds=stunts.map(m=>m.id)
export const medley=['heli','tornado','mill','ram','trio','launch']
export const stuntShows=[
 ['폭주 메들리','헬리콥터부터 로켓 세배까지',medley],
 ['지구 탈출기','튕기다 보니 우주까지',['pogo','ball','triple','ufo']],
 ['머리 쓰는 날','집중하다가 돌기 시작했다',['lens','buffer','top','grand']]
]
export function stuntPose(id,t,q,a,hat=0){
 const S=(lo,hi)=>ramp(lo,hi,t)
 const gate=(a,b,c,d)=>S(a,b)*S(d,c)
 const arc=(a,b)=>{const u=sat((t-a)/(b-a));return 4*u*(1-u)}
 const at=(lo,hi)=>sat((t-lo)/(hi-lo))
 const phase=sin(a),beat=cos(a)
 const brim=hat===1 ? .42 : hat===3 ? .25 : 0
 let bend=0,rx=0,ry=0,rz=0,hx=0,hy=0,hz=0,dy=0,step=0,turn=0
 let roll=0,pitch=0,x=0,z=0,scale=1,heads=1,elastic=1,air=0
 let hand=s=>V(.68*s,.25,.18),pole=s=>V(s,-.64,.12),leg
 // Rotate each thigh from the hip and the shin from its knee. In flight the
 // soles can separate without dragging or stretching the opposite leg.
 function reach(fn){
  leg=(s,knee,ankle)=>{
   const [k,open,front=0,fold=0,toe=0]=fn(s)
   const dir=(r,theta)=>V(r*s*sin(open)*cos(theta),-r*cos(open)*cos(theta),r*sin(theta))
   const joint=V(.256*s,0,0).add(dir(.514,front))
   knee.lerp(joint,k);ankle.lerp(joint.add(dir(.49,front-fold)),k)
   return toe*k
  }
 }
 let fx={}
 switch(id){
  case 'heli':{
   const wind=gate(.012,.096,.137,.211),f=gate(.146,.247,.783,.859),u=S(.177,.83)
   const speed=gate(.195,.335,.73,.824),land=gate(.828,.87,.891,.985)
   const w=tau*(4*u+.241*gate(.278,.395,.433,.542))
   roll=-w+.296*wind-.212*land
   bend=1.02*wind+.81*land;hx=.247*wind+.171*land
   dy=(.552+.186*sin(a*1.13)+.47*brim)*f+.17*arc(.84,.954)
   x=.19*f*sin(a*.72);z=.12*f*beat;air=f
   hand=s=>V(s*(.71+.916*f),.285+f*(.874+.174*s*phase),.13)
   reach(s=>[f,.774+.259*sin(a*1.42+s),.074*s,.053,.19])
   fx={flight:f,rush:speed,hit:.849}
   break
  }
  case 'tornado':{
   const f=gate(.186,.393,.732,.884),turns=S(.155,.872),twist=gate(0,.112,.15,.299),land=gate(.812,.885,.91,.99)
   air=f;turn=-1.326*twist+tau*6*turns;ry=-.49*twist;hy=1.06*twist
   x=.32*f*cos(a*.837);dy=f*(.771+.267*sin(a*.867))
   roll=.326*f*sin(2*a)-.28*land;rz=.135*f*beat
   bend=.773*twist+.831*land;hz=.23*land;hx=.144*twist
   hand=s=>V(s*(.686+.832*f),.71+f*(.437+s*.598*beat),-s*.52*twist+.15)
   reach(s=>[f,.305+.286*s*sin(a),.742*s*beat,.523,.32])
   fx={flight:f,rush:gate(.15,.314,.764,.886),hit:.853}
   break
  }
  case 'mill':{
   const fall=gate(.093,.306,.732,.905),spin=S(.269,.785),freeze=gate(.718,.784,.809,.897)
   const low=gate(.01,.102,.138,.243)+gate(.827,.904,.925,.99)
   bend=.888*low;turn=tau*3*spin;air=fall
   pitch=-fall*(1.774+.185*cos(a*1.42))-.425*freeze
   roll=.249*fall*sin(a*1.42)-.433*freeze
   hx=.35*fall;dy=-.99*fall+.375*freeze+.28*fall*cos(a*1.42)+.16*brim*fall
   hand=s=>V(s*(.58+.66*fall),.782+.427*fall+s*.26*sin(a),.27-.84*fall)
   reach(s=>[fall,1.097+.236*cos(a*1.42+s),.497+.621*s*sin(a*1.42),.091,.6])
   fx={flight:fall,rush:gate(.194,.32,.727,.858),hit:.906}
   break
  }
  case 'launch':{
   const down=gate(.024,.169,.267,.357),lift=gate(.286,.369,.744,.821)
   const boost=at(.333,.552),fall=at(.595,.813),shock=gate(.785,.835,.862,.99)
   bend=1.23*down+1.01*shock;rx=1.065*down+.28*shock;hx=.247*down-.274*lift
   dy=4.76*(boost**2-fall**2)+.34*arc(.836,.96)
   scale=1-.814*(boost**3-fall**1.24)
   roll=.074*lift*sin(2*a)+tau*S(.56,.794)
   hand=s=>V(s*(.127+.66*lift+.56*shock),.982-.715*lift+.25*shock,.778-.779*lift)
   reach(s=>[lift,.185,.083*s,.248,.71])
   air=lift;fx={flight:lift,rush:gate(.297,.364,.555,.65),hit:.812,blast:.34}
   break
  }
  case 'ram':{
   const approach=gate(.003,.127,.292,.388),u=at(.316,.817),f=arc(.312,.823)
   const fly=gate(.304,.434,.746,.856),impact=gate(.777,.84,.873,.963)
   hy=-.871*approach;ry=-.341*approach;hz=.28*approach
   roll=-tau*2*S(.325,.811)+.215*approach-.346*impact
   x=.913*sin(pi*u)*(.89+.086*beat)-.115*approach
   dy=(1.23+.2*brim)*f+.261*arc(.817,.951);air=fly;bend=.83*impact
   hand=s=>V(.834*s+fly*.434*s,.391+fly*(1.16+.35*s*beat),.265+.238*approach)
   reach(s=>[fly,.744+.379*s,1.042*beat*s,.371,.31])
   fx={flight:fly,rush:fly,blast:.314,hit:.824}
   break
  }
  case 'ball':{
   const f=gate(.082,.22,.799,.911),u=at(.165,.863)*5
   const m=u%1,j=f*4*m*(1-m),sweep=sin(pi*u)
   scale=1-.432*f;air=f;bend=.75*f+.524*gate(.857,.909,.927,.991)
   roll=tau*(2*at(.164,.864)+.323*sweep*f)+.126*sin(a)*f;x=1.03*sweep*f
   dy=2.75*j+.193*f
   hand=s=>V(.477*s,1.199,.667);hx=.235*f
   reach(s=>[f,.39,1.705,.839,1.07])
   fx={flight:f,rush:j,hit:.863,ball:m,beat:u}
   break
  }
  case 'trio':{
   const f=gate(.069,.221,.805,.955),stepper=sin(a*1.278),b=abs(stepper)
   air=.47*f*b;dy=.454*b*f;step=stepper*q
   rz=.352*stepper;ry=.407*cos(a*1.278);hz=-.261*stepper
   bend=.835*(1-b)*f
   hand=s=>V(s*(1.147+.294*cos(a*2)),1.135+.916*s*stepper,.214)
   reach(s=>[f*max(0,s*stepper),1.23,.211,.664,.63])
   fx={flight:f,rush:b*f,hit:.909}
   break
  }
  case 'lens':{
   const close=gate(.197,.335,.684,.818),bounce=arc(.319,.451)-arc(.451,.55)
   heads=1+.998*close+.102*bounce
   dy=.099*arc(.164,.354);bend=.97*close+.64*gate(.048,.12,.17,.234)
   hx=.139*close;hy=.238*phase*close;hz=.194*beat*close
   hand=s=>V((.543+.588*close)*s,1.254+.484*close,.526+.124*close)
   fx={flight:close,rush:close,blast:.321,hit:.788};break
  }
  case 'pogo':{
   const bounce=arc(.15,.318)*.72+arc(.33,.508)*1.04+arc(.532,.797)*1.37+arc(.817,.933)*.298
   const load=gate(0,.097,.121,.162)+gate(.284,.32,.328,.366)+gate(.464,.514,.526,.568)+gate(.761,.804,.81,.864)+gate(.908,.936,.94,1)*.48
   air=min(1,bounce);elastic=1-.534*load+.207*bounce;bend=1.065*load
   dy=bounce;x=.325*q*sin(a*.68);roll=.166*phase*air
   hx=.24*load-.18*air;hand=s=>V(s*(.557+air*.705),.327+1.501*air,.213)
   reach(s=>[air,.542+.253*beat,.26*s,.3,.55])
   fx={flight:air,rush:bounce,load,hit:.798,beats:[.318,.51,.798,.932]}
   break
  }
  case 'triple':{
   const leap=arc(.132,.829),f=gate(.157,.227,.772,.844)
   const one=gate(.182,.249,.288,.348),two=gate(.369,.429,.463,.55),three=gate(.554,.63,.725,.777)
   const k=one-two+three
   air=f;turn=tau*(S(.282,.438)+S(.454,.637))+.349*k
   dy=1.118*leap;roll=.562*k;hx=.147*f;hy=-.292*k
   bend=.847*(gate(.01,.088,.1,.164)+gate(.8,.863,.878,.998))
   hand=s=>V(s*(.414+.78*max(0,-s*k)),1.083+.411*s*k,.628-.436*abs(k))
   reach(s=>{
    const u=max(0,k*s)
    return [f,.396+1.539*u,.793-.773*u,1.36*(1-u),.624*u]
   })
   fx={flight:f,rush:abs(k),kick:k,hit:.823};break
  }
  case 'ufo':{
   const beam=gate(.15,.274,.657,.735),lift=gate(.258,.604,.683,.86)
   rx=-.115*q;hx=-.445*beam+.35*lift;hy=.297*beat
   air=lift;dy=lift*3.98;scale=1-.728*lift
   roll=(.352*sin(a)+.32)*lift-tau*S(.688,.867);turn=tau*2*S(.36,.652)
   bend=.94*gate(.823,.876,.893,.998)
   hand=s=>V(s*(.926+.359*phase),1.186+.774*sin(2.33*a+s*1.54),.283)
   reach(s=>[beam,.442+.44*s*sin(2*a),.508*s*beat,.326,.654])
   fx={flight:lift,rush:beam,saucer:gate(.013,.176,.686,.833),hit:.861};break
  }
  case 'top':{
   const invert=gate(.095,.28,.786,.928),spin=S(.242,.841)
   const crouch=gate(.006,.095,.116,.184)+gate(.858,.924,.952,1)
   bend=.73*crouch;roll=pi*invert;turn=tau*5*spin;air=invert
   dy=(.105+brim)*invert+.722*sin(invert*pi)
   hx=.134*invert;hz=.067*beat*invert;rz=.077*invert*beat
   hand=s=>V(s*1.23,1.605+.38*sin(2*a+s),.216)
   reach(s=>[invert,.832+.604*sin(a),.405*s*beat,.242,.186])
   fx={flight:invert,rush:gate(.213,.341,.761,.883),hit:.903}
   break
  }
 }
 const knee=.094+bend
 return {dx:0,dz:0,dy,rx:.012+q*rx,ry:q*ry,rz:q*rz,hx:-.154+q*hx,hy:q*hy,hz:q*hz,turn,
  thighA:knee,shinA:knee,spread:.266,step,closed:0,hand,pole,leg,roll,pitch,x,z,scale,heads,elastic,air,fx}
}
