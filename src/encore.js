import {stuntShows} from './stunts.js'
import {V,pi,ramp,sat,mix} from './parts.js'
const {sin,cos,abs,max,pow,floor}=Math

// Each cut uses a fraction of the move, including its punchline and prop cues.
//                             ID, title, seconds, thumbnail time, opening, beat, reveal, particles, clearance
const acts={
 '밈':[
  ['grow','양 키우기',4.2,.74,'조그만 양 한 마리…',.56,'너 뭐 먹고 컸어?!','heart'],
  ['ie','I → E',4.1,.63,'낯을 좀 가려요',.44,'아는 노래다!!!','note',.4],
  ['phone','모시모시',3.6,.4,'여보세요? 2027년이죠?',.52,'행운 더 보내 주세요!','flower'],
  ['lookback','이름 불러줘',3.6,.59,'누가 나 불렀어?',.53,'어, 나 맞아.', 'star'],
  ['tree','인간 나무',3.8,.46,'바람이 좀 부네',.49,'뿌리째 뽑히겠어','gold',.2],
  ['knock','화면 노크',3.3,.51,'똑똑, 거기 계세요?',.62,'복 두고 갑니다','star'],
  ['aura','아우라 파밍',4.1,.52,'다들 노 저을 때',.44,'난 분위기 담당','gold'],
  ['catch','복 캐치',3.4,.68,'어? 저기 복이다!',.58,'잡았다, 네 거야!','heart',.14],
  ['brush','치카치카',3.3,.42,'올해는 진짜 갓생',.57,'일단 양치부터.','star']
 ],
 '설날':[
  ['envelope','됐어 됐어',3.95,.7,'아유, 진짜 괜찮은데…',.55,'어느 쪽으로 받죠?','coin'],
  ['soup','떡국 리필',4,.398,'한 그릇에 한 살?',.56,'아까 곱빼기 시켰는데','gold'],
  ['jegi','제기왕',4,.766,'하나, 둘, 셋…',.61,'어? 안 떨어진다!','flower',.18],
  ['yut','윷이야!',3.9,.46,'이번엔 모 아니면 도',.61,'윷이다! 한 번 더!','gold'],
  ['fan','부채 도사',3.65,.52,'올해의 운세는…',.56,'내가 봐도 대길이오','flower'],
  ['scroll','장원 급제',3.9,.65,'결과를 확인합니다',.45,'어머니, 저 붙었어요!','gold',.19],
  ['drum','얼쑤 소고',4.3,.4,'장단 한 번 맞춰 볼까?',.48,'얼쑤, 좋다!','note'],
  ['kite','연날리기',4.3,.61,'액운을 실어 보냅니다',.65,'줄 풀어! 더 멀리!','flower'],
  ['haul','복 과적',4.1,.65,'복 많이 받으라길래',.54,'좀 많이 받았어요','coin']
 ],
 '현생':[
  ['buffer','인간 버퍼링',3.9,.49,'새해 다짐 불러오는 중',.66,'다짐을 찾을 수 없음','star'],
  ['logout','칼퇴런',3.4,.481,'퇴근하시는 길이에요?',.36,'네. 이미 집입니다.','star',.19],
  ['bug','버그 잡기',4.3,.74,'드디어 마지막 버그!',.58,'가족이 오셨네','flower'],
  ['ping','읽고 튀기',3.6,.37,'단톡방 안 읽은 척…',.48,'아. 눌렀다.','star',.12],
  ['interview','면접 끝',4.1,.652,'감사합니다. 이상입니다.',.49,'문 닫혔지? 와아아!','star',.55],
  ['coffee','커피 수혈',3.65,.58,'아직 전원 꺼짐',.49,'부팅 완료!','note',.18],
  ['alarm','5분만 더',3.9,.41,'분명 5분만 잤는데',.57,'왜 점심이지?','star',.28],
  ['deploy','배포 기도',4.75,.49,'제 컴에선 됐는데…',.66,'됐다! 아무도 만지지 마','gold'],
  ['pay','월급 스침',3.7,.46,'월급 들어왔다!',.55,'잠깐, 인사는 하고 가','coin']
 ],
 '무대':[
  ['slick','한복 슬릭백',4,.46,'바닥에 기름칠했냐고요?',.46,'버선의 힘입니다','note',.22],
  ['box','투명 계단',3.9,.53,'계단이 보이시나요?',.62,'저도 안 보여요','star',.52],
  ['light','네온 장갑',4.4,.41,'양손에 불 켜고',.5,'오늘 밤은 내가 조명','note'],
  ['cheer','응원석 1열',4.3,.57,'카메라 저 잡아요?',.43,'지금부터 제 무대예요','note',.21],
  ['freeze','인생 세 컷',4.15,.48,'셋, 둘, 하나!',.64,'마지막은 자유 포즈','star',.18],
  ['fairy','엔딩 요정',3.6,.56,'방송 끝난 줄 알았는데',.43,'아직 찍고 계세요?','heart'],
  ['mic','마이크 드롭',3.85,.63,'여기까지 하겠습니다',.56,'이거 빌린 건데!','star'],
  ['dj','디제이 한복',4.6,.56,'다 같이 손 머리 위로!',.52,'옆집에서 연락 왔어요','note'],
  ['limbo','아슬 림보',4.1,.476,'올해 목표를 높게!',.45,'자세는 낮게!','gold']
 ]
}
export const encore=Object.entries(acts).flatMap(([genre,rows])=>rows.map(
 ([id,name,sec,sample,line,beat,reveal,fx,extra=0])=>({id,name,sec,sample,line,beat,reveal,fx,extra,genre})
))

export const shows=[
 ...stuntShows,
 ['세뱃돈 공략법','일단 예의부터 갖추고 봅니다',['sebae','envelope','haul','logout']],
 ['개발자의 새해','올해는 금요일 배포 금지',['coffee','deploy','bug','buffer']],
 ['사원증의 무게','합격부터 첫 월급까지',['interview','scroll','pay','logout']],
 ['회식 2차','마이크를 건네면 생기는 일',['ie','dj','mic','freeze']],
 ['한복 챌린지','버선 신고 출근한 인플루언서',['lookback','aura','slick','takeL','fairy']],
 ['양육 일기','복도 키우고 양도 키우고',['knock','grow','haul','grand']],
 ['동네 체육왕','혼자서도 열리는 운동회',['huss','jegi','box','limbo','cheer']],
 ['설날 풀코스','떡국 먹고 한 판 더',['bow','soup','yut','drum','fan']]
]

// Body-local IK targets. +Z faces the camera, +Y points up.
// Apply a common entry/exit envelope so even cuts in a random playlist meet at rest.
export const between=(t,a,b,c,d)=>ramp(a,b,t)*ramp(d,c,t)
const positive=x=>max(0,x)
const swing=x=>Math.tanh(3*sin(x))
export function act(id,t,q,a){
 const beat=sin(a),back=cos(a),bop=abs(beat),sway=sin(.5*a)
 let dx=0,dy=0,dz=0,rx=0,ry=0,rz=0,hx=0,hy=0,hz=0,turn=0,bend=0,step=0,spread=0,closed=0
 let hand=s=>V(.72*s,.125,.175),pole=s=>V(s,-.79,.016),leg,wear,prop=0
 switch(id){
  case 'grow':{
   const weight=.21+.34*ramp(.22,.29,t)+.48*ramp(.49,.57,t)+.13*between(t,.49,.56,.59,.7)
   prop=weight;hx=.39-.26*weight;hz=.12*sway;bend=.71*weight;rx=-.19*weight
   hand=s=>V(s*(.12+.46*weight),.89-.25*weight+.067*beat,.66+.14*weight)
   pole=s=>V(s,-1,.21);break
  }
  case 'ie':{
   const e=ramp(.39,.47,t),fast=sin(a*1.45)
   prop=e;hx=.26-.39*e;rz=(.037+.22*e)*fast;hz=-.16*fast;dx=-fast*(.035+.18*e)
   dy=.36*abs(fast)*e;bend=.32*(1-abs(fast));step=e*fast
   hand=s=>V(s*(.29+e*.93),.88+.07*fast*s+e*(.57+.38*s*fast),.52-.29*e)
   break
  }
  case 'phone':
   hz=-.19+.12*beat;dx=-.086*beat;ry=-.17;hy=.21;rx=sin(a*2)*.04
   hand=s=>s>0?V(.762,1.882+.05*beat,.464):V(-.96,.94+.37*beat,.409)
   break
  case 'lookback':{
   const face=ramp(.36,.55,t)
   turn=pi*ramp(.042,.236,t)+pi*face
   hy=.88*between(t,.21,.35,.39,.61);hz=-.19*face;rz=.13*face;step=.8*sin(2*a)
   hand=s=>s===-1?V(-.62,.16+1.48*face,.24+.49*face):V(.58,.47,.36)
   break
  }
  case 'tree':{
   const wind=sin(a*1.7);prop=wind;step=wind;dx=-wind*.16;rz=.245*wind;hz=-rz;hy=-.03*wind
   dy=.12*abs(wind);spread=.11;ry=.23*cos(a*1.7)
   hand=s=>V(s*(1.04+.24*cos(2*a+s)),1.59+.43*sin(2.4*a+s*1.2),.13)
   pole=s=>V(s,-.16,.38);break
  }
  case 'knock':{
   const r=between(t,.09,.22,.27,.35)+between(t,.36,.47,.52,.63)
   prop=r;rx=.21*r;ry=-.19;hy=.15;hx=-.11*r;hz=.17*r;dx=-.083*r
   hand=s=>s>0?V(.74,1.1+.51*r,.3+.77*r):V(-.54,.49,.34)
   break
  }
  case 'aura':
   wear=2;rx=-.09;hz=-.131;hx=-.105;rz=.096*sway;hy=.26*beat;ry=-.34*beat;bend=.17+.09*back
   hand=s=>V(.78*s+.37*beat,.82+.48*cos(a+s*1.29),.43+.27*s*beat)
   pole=s=>V(s,-.25,-.34);break
  case 'catch':{
   const snap=ramp(.42,.58,t)
   prop=snap;dx=-.32*sin(a*.5)*(1-snap);hz=.19*sway;hy=.4*cos(a*.5)*(1-snap);dy=.205*sin(pi*snap)
   hand=s=>V(s*(1.35-snap*1.07),1.06+.29*sway*(1-snap)*s,.16+.67*snap)
   break
  }
  case 'brush':
   hz=.085*beat;hy=.165*sin(2*a);hx=.09;dx=.123*sway;rz=-.087*sway
   hand=s=>s<0?V(-.103+.185*sin(3*a),1.7,.718):V(.52,.37,.43)
   break
  case 'envelope':{
   const grab=ramp(.46,.58,t)
   prop=grab;hy=.46*sin(1.7*a)*(1-grab);hx=.16*grab;rz=-.12*beat*(1-grab)
   rx=-.12+.34*grab;dy=.11*sin(pi*grab);bend=.36*grab
   hand=s=>V(s*(.83+.24*beat-.55*grab),1.12-.36*grab,.66+.18*grab)
   break
  }
  case 'soup':{
   const slurp=between(t,.15,.29,.37,.46)+between(t,.55,.65,.71,.84)
   prop=slurp;hx=.32*slurp;rx=.06-.185*slurp;closed=.06*slurp;hz=.06*sway
   hand=s=>V(s*.449,.715+.74*slurp,.69)
   break
  }
  case 'jegi':{
   const f=(t*4+.45)%1,k=pow(abs(cos(pi*f)),4)
   prop=f;dx=-.14;rz=.125+.14*k;hx=.4-.19*sin(pi*f);hy=.29;dy=.038*k
   hand=s=>V(s*(1.23+.1*s),.86+.26*k*s,.185)
   leg=(s,knee,ankle)=>{if(s>0){
    knee.lerp(V(.54,-.19+.28*k,.42),q)
    ankle.lerp(V(.723,-.659+.433*k,.762),q)
    return .32+.55*k
   }}
   break
  }
  case 'yut':{
   const p=sat((t-.28)/.38),toss=between(t,.19,.35,.4,.57)
   prop=p;bend=.57-.41*toss;hx=.29-.58*4*p*(1-p);dy=.144*toss
   hand=s=>V(s*(.33+.65*toss),.65+.89*toss,.684)
   break
  }
  case 'fan':{
   prop=between(t,.18,.31,.76,.86)
   ry=.263;hy=-.27+.18*beat;hz=-.176*sway;dx=.108*sway
   hand=s=>s<0?V(-.44+.195*sway,.98+.12*beat,.821):V(.536,.442,.378)
   break
  }
  case 'scroll':{
   const unroll=ramp(.2,.42,t)
   prop=unroll;hx=.292*(1-unroll);dy=.185*unroll*bop;hz=.14*unroll*beat
   hand=s=>V(s*(.202+.64*unroll),.899+.066*s*beat,.717);break
  }
  case 'drum':{
   const hit=pow(positive(cos(a*2)),.6)
   prop=hit;step=beat;dx=.132*beat;dy=.098*bop;rz=-.11*beat;ry=.2*back
   hand=s=>s<0?V(-.654,.884+.14*beat,.613):V(.994-.58*hit,1.27-.52*hit+.142*beat,.59+.23*hit)
   break
  }
  case 'kite':
   rx=-.15;hx=-.18;hy=.394;rz=-.16*sway;dx=.164*sway;step=back;prop=sway
   hand=s=>s>0?V(.79,1.36+.29*beat,.48):V(-.26,.695,.594)
   break
  case 'haul':{
   const strain=ramp(.27,.55,t)
   prop=strain;dx=.177*beat;bend=.89-.45*strain+.142*beat;rx=.44-.81*strain;rz=.138*beat;hx=.2*strain
   hand=s=>V(s*(.45+.28*strain),.31+.48*strain,.72)
   break
  }
  case 'buffer':{
   const stuck=between(t,.24,.29,.66,.7)
   const lag=mix(beat,.64+.145*floor(sin(a*3)+.7),stuck)
   rz=-.18*lag;hy=-.31*lag;hx=.47*ramp(.65,.72,t);dx=.167*lag
   step=lag;bend=.46*ramp(.66,.73,t);closed=0
   hand=s=>V(s*(.84+.178*lag),1.11+.62*s*lag,.48)
   prop=stuck;break
  }
  case 'logout':{
   const sprint=ramp(.22,.36,t),run=sin(1.68*a)
   turn=.92*ramp(.23,.36,t)*ramp(1,.8,t)
   dx=(-.39+.92*ramp(.27,.8,t))*sprint;hx=-.195*sprint;rx=.32*sprint;dy=.18*abs(run)*sprint
   hy=-.51*sprint;prop=run
   hand=s=>V(s*.75,.43+.53*positive(run*s)*sprint,.065+.674*s*run*sprint)
   leg=(s,knee,ankle)=>{
    const k=run*s
    knee.lerp(V(s*.31,-.42+.35*positive(k),.23+.238*k),q*sprint)
    ankle.lerp(V(s*.32,-.964+.51*abs(k),.66*k),q*sprint)
    return k*sprint
   };break
  }
  case 'bug':{
   const smash=between(t,.27,.38,.42,.51)
   prop=smash;hx=.215*smash;hy=.414*sway;dx=.15*beat;rx=.225*smash
   bend=.514*smash;rz=.133*back;hz=-.25*ramp(.58,.67,t)
   hand=s=>V(s*(1.05-.93*smash),.98+.39*s*beat*(1-smash),.513+.32*smash)
   break
  }
  case 'ping':{
   const panic=ramp(.42,.5,t)
   hx=.32-.41*panic;hy=.13;rz=.12*panic*beat;dy=.23*panic*bop;dx=-.32*panic*sway
   step=beat*panic;prop=panic;ry=-.743*panic;hy+=.475*panic
   hand=s=>s>0?V(.435+.51*panic,1.1-.32*panic,.708):V(-.182-.97*panic,.988+.55*panic,.70-.4*panic)
   break
  }
  case 'interview':{
   const polite=between(t,.05,.21,.32,.468),party=ramp(.45,.54,t)
   rx=.86*polite;hx=.187*polite;closed=.37*polite;rz=.194*beat*party;dy=.54*party*bop
   bend=.37*party*(1-bop);spread=.19*party
   hand=s=>V(s*(.744+.28*party),.142+party*(1.62+.17*beat*s),.14)
   break
  }
  case 'coffee':{
   const sip=between(t,.17,.32,.41,.53),power=ramp(.45,.54,t)
   prop=sip;hx=.36-.76*sip-.386*power;rx=.267-.47*sip-.269*power
   closed=.086*(1-power);dy=.17*power*abs(sin(2*a));hz=.11*back*power
   hand=s=>s>0?V(.703-.464*sip,.45+1.04*sip+power*.496,.621+.16*sip):V(-.75,.148+1.87*power,.177)
   break
  }
  case 'alarm':{
   const awake=ramp(.48,.58,t);prop=awake
   closed=.08*(1-awake);hz=.422-.48*awake;rx=.186-.26*awake;hx=.215-.31*awake;dy=.29*sin(pi*awake)
   hand=s=>s>0?V(.641+.178*awake,.75+.15*beat+.58*awake,.544):V(-.31-.65*awake,1.36+.44*awake,.612)
   break
  }
  case 'deploy':{
   const pray=between(t,.21,.37,.6,.68),success=ramp(.61,.705,t)
   prop=success;hx=.26+.053*beat-.42*success;closed=.075*pray;bend=.224*pray
   hand=s=>V(s*(.43-.343*pray+.62*success),.78+.393*pray+.969*success+.04*sin(4*a+s),.517)
   break
  }
  case 'pay':{
   const grab=between(t,.2,.41,.51,.68)
   hy=-.61+1.32*ramp(.18,.69,t);dx=-.41+.86*ramp(.233,.64,t);rx=.102*grab
   rz=-.216*hy;step=.66*beat;hx=.35*ramp(.69,.76,t)
   hand=s=>V(s*(.915-.804*grab)+.197*hy,1.07+.191*sway,.666)
   break
  }
  case 'slick':{
   const phase=a*1.22,glide=cos(phase)
   dx=-.463*cos(a*.52);dy=.081+.133*abs(glide);ry=.21;hy=-.29;rz=-.111*beat
   hand=s=>V(.73*s,.21+.104*s*glide,.16-.454*s*glide)
   leg=(s,knee,ankle)=>{
    const k=glide*s,rise=positive(-s*sin(phase))
    knee.lerp(V(.26*s+.232*k,-.43+.18*rise,.175+.21*k),q)
    ankle.lerp(V(.296*s+.411*k+dx*.315,-1.006+.351*rise,.517*k-.12),q)
    return -.5*rise+.157*k
   };break
  }
  case 'box':{
   const left=between(t,.31,.5,.65,.77),right=between(t,.14,.29,.59,.8)
   prop=right;dx=-.362+.76*ramp(.22,.75,t);dy=.53*left
   hx=.24;ry=.61;hy=-.18;rz=.158*(right-2*left)
   hand=s=>V(s*1.23,.893+.285*s*(1-2*left),.261)
   leg=(s,knee,ankle)=>{
    const k=s>0?right*(1-left):left,walk=s>0?-.2:.15
    knee.lerp(V(.279*s+.214*k,-.496+.341*k,.141+.281*k),q)
    ankle.lerp(V(.291*s+walk*k,-.998+.489*k,.026+.5*k),q)
    return k*.25
   };break
  }
  case 'light':
   rx=.054;ry=.194*sway;hz=.14*back;dx=.116*beat
   hand=s=>V(.567*s+.673*sin(a*1.24+.58*s),1.01+.626*cos(a*1.24+.58*s),.706)
   break
  case 'cheer':
   rz=.202*beat;step=sin(a*1.5);dy=.16*bop;dx=-.182*beat;hz=-.18*back
   hand=s=>V(s*(1.05+.139*back),1.128+.65*s*swing(a)+.11*sin(5*a),.25)
   break
  case 'freeze':{
   const b=ramp(.287,.365,t),c=ramp(.573,.661,t)
   rz=-.245+.571*b-.281*c;hz=.267-.395*b+.39*c
   step=-.95+1.91*b-.96*c;dy=.185*sin(pi*c);spread=.259*c;prop=1+b+c
   hand=s=>V(s*(.537+.638*b-.58*c),1.32+s*(.833*b-.852*c)+.51*c,.614-.414*b+.357*c)
   break
  }
  case 'fairy':{
   const reveal=ramp(.325,.48,t)
   prop=reveal;hz=-.23*reveal;hy=.76*(1-reveal);ry=-.133*reveal;rz=.12*reveal
   hx=.216-.238*reveal
   hand=s=>V(s*(.66-.145*reveal),.139+1.51*reveal,.18+.507*reveal)
   break
  }
  case 'mic':{
   const fall=ramp(.37,.58,t),oops=between(t,.52,.68,.755,.883)
   prop=fall;hx=.524*oops;rx=.576*oops;hy=.268*oops;dx=.235*oops;bend=.85*oops
   hand=s=>s>0?V(.39+.686*fall-.24*oops,1.38-.872*fall-.264*oops,.686):V(-1.23+.79*oops,.98-.5*oops,.234+.4*oops)
   break
  }
  case 'dj':{
   const hush=ramp(.46,.57,t)
   prop=hush;hx=.14+.12*sin(a*2)*(1-hush);ry=-.11*beat;hz=-.166*beat*(1-hush);hy=-.69*hush
   hand=s=>s<0?V(-.54+.168*back,.71,.638+.19*beat):V(1.05-.55*hush,1.64+.26*beat-hush,.326+.352*hush)
   break
  }
  case 'limbo':{
   const duck=between(t,.124,.358,.66,.891)
   prop=duck;rx=-1.04*duck;hx=.21*duck;rz=.075*beat;dz=q*(-.84+1.92*ramp(.2,.85,t))
   bend=.98*duck;step=.966*beat;spread=.13*duck;turn=-.52*q
   hand=s=>V(s*1.25,.486+.249*beat*s,.321)
   break
  }
 }
 const k=.094+bend*q
 return {dx:dx*q,dy:dy*q,dz:dz*q,rx:.012+rx*q,ry:ry*q,rz:rz*q,hx:-.154+hx*q,hy:hy*q,hz:hz*q,
  turn,thighA:k,shinA:k,step:step*q,spread:.266+spread*q,closed:closed*q,hand,pole,leg,wear,prop}
}
