// The model files are static resources. No file content leaves this document.
const $=selector=>document.querySelector(selector)
const bound=(n,a,b)=>Math.max(a,Math.min(b,n))
const rad=Math.PI/180
const mask=new Path2D("M112 265 C76 265 58 245 42 198 C24 199 13 151 22 136 C3 58 35 3 103 13 C163 -18 229 47 201 137 C218 160 197 201 181 198 C166 244 143 265 112 265 Z")
const makeCanvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c}
async function modelFit(photo,abort){
 if(location.protocol==='file:'||document.querySelector('meta[name="offline"]'))return null
 const asset=name=>new URL('fit/'+name,document.baseURI).href
 const wasm={wasmLoaderPath:asset('vision_wasm_internal.js'),wasmBinaryPath:asset('vision_wasm_internal.wasm')}
 const {FaceLandmarker}=await import(asset('vision_bundle.mjs'))
 if(abort())return null
 const engine=await FaceLandmarker.createFromOptions(wasm,{baseOptions:{modelAssetPath:asset('face_landmarker.task'),delegate:'CPU'},runningMode:'IMAGE',numFaces:1,minFaceDetectionConfidence:.48})
 try{
  if(abort())return null
  const {width:w,height:h}=photo
  const landmarks=engine.detect(photo)?.faceLandmarks?.[0]
  if(!landmarks)return null
  const xy=i=>[landmarks[i].x*w,landmarks[i].y*h]
  const left=xy(468),right=xy(473)
  const eyeX=(left[0]+right[0])*.5,eyeY=(left[1]+right[1])*.5
  const turn=Math.atan2(left[1]-right[1],right[0]-left[0])
  const cos=Math.cos(turn),sin=Math.sin(turn)
  const px=i=>{const [x,y]=xy(i);return (x-eyeX)*cos-(y-eyeY)*sin}
  const py=i=>{const [x,y]=xy(i);return (y-eyeY)*cos+(x-eyeX)*sin}
  const chin=Math.max(1,py(152)),span=px(454)-px(234)
  const scale=Math.max(120/chin,159/Math.max(1,span))
  if(!Number.isFinite(scale)||scale>14||span<=0)return null
  const x=112-(px(234)+px(454))*scale*.39
  const y=145-Math.max(0,chin*scale-119)*.5
  return {x,y,anchorX:eyeX,anchorY:eyeY,zoom:1,base:scale,angle:turn/rad,mirror:1}
 }finally{engine.close()}
}
async function decode(file){
 const url=URL.createObjectURL(file)
 try{
  const img=new Image();img.src=url;await img.decode()
  const scale=Math.min(1,2048/Math.max(img.naturalWidth,img.naturalHeight))
  const c=makeCanvas(Math.max(1,Math.round(img.naturalWidth*scale)),Math.max(1,Math.round(img.naturalHeight*scale)))
  const ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(img,0,0,c.width,c.height)
  return c
 }finally{URL.revokeObjectURL(url)}
}
function paint(cv,photo,transform,guides){
 const c=cv.getContext('2d'),ratio=cv.width/224
 c.setTransform(ratio,0,0,ratio,0,0)
 c.fillStyle='#222531';c.fillRect(0,0,224,272)
 const {x,y,anchorX,anchorY,zoom,base,angle,mirror}=transform
 c.save();c.translate(x,y);c.scale(zoom*base*mirror,zoom*base);c.rotate(angle*rad)
 c.imageSmoothingQuality='high';c.drawImage(photo,-anchorX,-anchorY);c.restore()
 if(guides){
  c.save();const outside=new Path2D(mask);outside.rect(0,0,224,272)
  c.fillStyle='#071b42ae';c.fill(outside,'evenodd')
  c.lineWidth=2;c.strokeStyle='#fcfcff';c.stroke(mask)
  c.lineWidth=1;c.strokeStyle='#ffffffc2';c.setLineDash([4,4]);c.beginPath();c.moveTo(38,145);c.lineTo(186,145);c.stroke()
  c.setLineDash([]);c.lineWidth=1.65;c.strokeStyle='#ffca44'
  for(const x of [80,144]){
   c.beginPath();c.ellipse(x,145,18,10,0,0,Math.PI*2);c.stroke()
  }
  c.restore()
 }
}
export function portraitDialog({panel,close,apply,restore,current}){
 panel('내 얼굴로 놀기','portrait',
 '<p id="privacy">사진은 이 기기에서만 처리해요. 서버에 보내거나 브라우저에 저장하지 않아요.</p>'+
 '<div class="pick-area"><input hidden id="localPhoto" type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/heic,image/heif">'+
 '<button id="pickPhoto" class="wide"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="26" height="23" rx="5"/><circle cx="12" cy="14" r="3"/><path d="m4 25 7-5 4 3 7-8 7 7M23 2v8m-4-4h8" /></svg><span>정면 사진 고르기</span></button></div>'+
 '<p role="status" id="fitMsg" class="small">얼굴 전체와 머리카락이 보이는 밝은 사진이 좋아요.</p>'+
 '<div id="fitArea" hidden><div class="editphoto"><canvas id="cropper" width="672" height="816" aria-label="사진을 끌어 눈 위치를 맞추세요"></canvas>'+
 '<div class="fit-controls"><label>크기<input id="fitZoom" aria-label="사진 크기" type="range" min=".32" max="3.6" step=".005" value="1"></label>'+
 '<label>각도<input id="fitAngle" aria-label="사진 각도" type="range" min="-180" max="180" step="1" value="0"></label>'+
 '<button id="mirror" class="option small">좌우 반전</button><button id="recenter" class="option small">다시 맞춤</button></div></div>'+
 '<label for="nickname">연하장에 쓸 이름</label><input type="text" maxlength="7" autocomplete="off" placeholder="이름 또는 별명 (선택)" id="nickname">'+
 '<button class="wide primary" id="tryFace">내 얼굴로 시작</button></div>'+
 '<button id="returnHost" class="wide option" '+(current.active?'':'hidden')+'>내 사진 지우고 용훈이로 돌아가기</button>')
 const file=$('#localPhoto'),cv=$('#cropper'),z=$('#fitZoom'),a=$('#fitAngle'),status=$('#fitMsg'),area=$('#fitArea'),pick=$('#pickPhoto')
 $('#nickname').value=current.name
 $('#returnHost').onclick=()=>{restore();close()}
 let photo,fit,initial,serial=0,manual=false
 const abort=()=>!$('#panel').open||!cv.isConnected
 const show=()=>{
  if(!fit||!photo)return
  z.value=fit.zoom; a.value=fit.angle;paint(cv,photo,fit,true)
 }
 const adjust=()=>{
  manual=true
  status.textContent='사진을 끌어 양쪽 눈을 노란 타원에 맞춰 보세요.'
 }
 pick.onclick=()=>file.click()
 file.onchange=async()=>{
  const image=file.files?.[0]
  file.value=''
  if(!image)return
  const token=++serial
  const cancelled=()=>abort()||token!==serial
  status.textContent='사진을 여는 중이에요.'
  area.hidden=true;photo=null;fit=initial=null;manual=false
  try{const next=await decode(image);if(cancelled())return;photo=next}catch{
   if(!cancelled())status.textContent='이 사진을 읽을 수 없어요. JPG나 PNG 파일로 다시 골라 주세요.'
   return
  }
  if(cancelled())return
  const w=photo.width,h=photo.height
  initial={anchorX:w/2,anchorY:h*.41,x:112,y:145,zoom:1,base:Math.max(224/w,272/h)*1.23,angle:0,mirror:1}
  fit={...initial};area.hidden=false;show()
  pick.classList.add('compact');pick.querySelector('span').textContent='다른 사진 고르기'
  status.textContent='눈과 턱 위치를 찾고 있어요. 직접 조절해도 돼요.'
  let auto=null
  try{auto=await modelFit(photo,cancelled)}catch{}
  if(cancelled())return
  if(auto)initial=auto
  if(!manual){
   fit={...initial};show()
   status.textContent=auto?'자동으로 맞췄어요. 눈이 노란 타원 안에 있는지 확인해 주세요.':'사진을 끌어 양쪽 눈을 노란 타원에 맞춰 보세요.'
  }
 }
 const points=new Map()
 const dist=()=>{const [p,q]=[...points.values()];return Math.hypot(p[0]-q[0],p[1]-q[1])}
 cv.onpointerdown=e=>{
  cv.setPointerCapture(e.pointerId);points.set(e.pointerId,[e.clientX,e.clientY])
 }
 cv.onpointermove=e=>{
  if(!fit||!points.has(e.pointerId))return
  const [x,y]=points.get(e.pointerId),r=224/cv.getBoundingClientRect().width
  const before=points.size===2?dist():0
  points.set(e.pointerId,[e.clientX,e.clientY])
  if(before>0)fit.zoom=bound(fit.zoom*dist()/before,+z.min,+z.max)
  else{fit.x=bound(fit.x+(e.clientX-x)*r,-160,390);fit.y=bound(fit.y+(e.clientY-y)*r,-160,420)}
  adjust();show()
 }
 cv.onlostpointercapture=e=>points.delete(e.pointerId)
 cv.onwheel=e=>{e.preventDefault();fit.zoom=bound(fit.zoom*Math.exp(-e.deltaY*.001),+z.min,+z.max);adjust();show()}
 z.oninput=()=>{fit.zoom=+z.value;adjust();show()}
 a.oninput=()=>{fit.angle=+a.value;adjust();show()}
 $('#mirror').onclick=()=>{fit.mirror*=-1;adjust();show()}
 $('#recenter').onclick=()=>{fit={...initial};manual=false;show()}
 $('#tryFace').onclick=()=>{
  if(!photo)return
  const cropped=makeCanvas(896,1088)
  paint(cropped,photo,fit,false)
  const name=$('#nickname').value.trim().replace(/\s+/g,' ')
  apply(cropped,name);close()
 }
 $('#panel').addEventListener('close',()=>{
  ++serial
  if(photo){photo.width=photo.height=1}
  photo=fit=initial=null;cv.width=1;file.value=''
  if(cv.isConnected)$('#content').replaceChildren()
 },{once:true})
}