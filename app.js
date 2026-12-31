(()=>{var Ze=i=>document.querySelector(i),mo=(i,t,e)=>Math.max(t,Math.min(e,i)),Nh=Math.PI/180,Dh=new Path2D("M112 265 C76 265 58 245 42 198 C24 199 13 151 22 136 C3 58 35 3 103 13 C163 -18 229 47 201 137 C218 160 197 201 181 198 C166 244 143 265 112 265 Z"),Fh=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e};async function Td(i,t){if(location.protocol==="file:"||document.querySelector('meta[name="offline"]'))return null;let e=o=>new URL("fit/"+o,document.baseURI).href,n={wasmLoaderPath:e("vision_wasm_internal.js"),wasmBinaryPath:e("vision_wasm_internal.wasm")},{FaceLandmarker:s}=await import(e("vision_bundle.mjs"));if(t())return null;let r=await s.createFromOptions(n,{baseOptions:{modelAssetPath:e("face_landmarker.task"),delegate:"CPU"},runningMode:"IMAGE",numFaces:1,minFaceDetectionConfidence:.48});try{if(t())return null;let{width:o,height:a}=i,l=r.detect(i)?.faceLandmarks?.[0];if(!l)return null;let c=L=>[l[L].x*o,l[L].y*a],h=c(468),u=c(473),d=(h[0]+u[0])*.5,f=(h[1]+u[1])*.5,m=Math.atan2(h[1]-u[1],u[0]-h[0]),_=Math.cos(m),g=Math.sin(m),p=L=>{let[S,b]=c(L);return(S-d)*_-(b-f)*g},v=Math.max(1,(L=>{let[S,b]=c(L);return(b-f)*_+(S-d)*g})(152)),y=p(454)-p(234),I=Math.max(120/v,159/Math.max(1,y));if(!Number.isFinite(I)||I>14||y<=0)return null;let T=112-(p(234)+p(454))*I*.39,P=145-Math.max(0,v*I-119)*.5;return{x:T,y:P,anchorX:d,anchorY:f,zoom:1,base:I,angle:m/Nh,mirror:1}}finally{r.close()}}async function Ed(i){let t=URL.createObjectURL(i);try{let e=new Image;e.src=t,await e.decode();let n=Math.min(1,2048/Math.max(e.naturalWidth,e.naturalHeight)),s=Fh(Math.max(1,Math.round(e.naturalWidth*n)),Math.max(1,Math.round(e.naturalHeight*n))),r=s.getContext("2d");return r.imageSmoothingQuality="high",r.drawImage(e,0,0,s.width,s.height),s}finally{URL.revokeObjectURL(t)}}function Uh(i,t,e,n){let s=i.getContext("2d"),r=i.width/224;s.setTransform(r,0,0,r,0,0),s.fillStyle="#222531",s.fillRect(0,0,224,272);let{x:o,y:a,anchorX:l,anchorY:c,zoom:h,base:u,angle:d,mirror:f}=e;if(s.save(),s.translate(o,a),s.scale(h*u*f,h*u),s.rotate(d*Nh),s.imageSmoothingQuality="high",s.drawImage(t,-l,-c),s.restore(),n){s.save();let m=new Path2D(Dh);m.rect(0,0,224,272),s.fillStyle="#071b42ae",s.fill(m,"evenodd"),s.lineWidth=2,s.strokeStyle="#fcfcff",s.stroke(Dh),s.lineWidth=1,s.strokeStyle="#ffffffc2",s.setLineDash([4,4]),s.beginPath(),s.moveTo(38,145),s.lineTo(186,145),s.stroke(),s.setLineDash([]),s.lineWidth=1.65,s.strokeStyle="#ffca44";for(let _ of[80,144])s.beginPath(),s.ellipse(_,145,18,10,0,0,Math.PI*2),s.stroke();s.restore()}}function Oh({panel:i,close:t,apply:e,restore:n,current:s}){i("\uB0B4 \uC5BC\uAD74\uB85C \uB180\uAE30","portrait",'<p id="privacy">\uC0AC\uC9C4\uC740 \uC774 \uAE30\uAE30\uC5D0\uC11C\uB9CC \uCC98\uB9AC\uD574\uC694. \uC11C\uBC84\uC5D0 \uBCF4\uB0B4\uAC70\uB098 \uBE0C\uB77C\uC6B0\uC800\uC5D0 \uC800\uC7A5\uD558\uC9C0 \uC54A\uC544\uC694.</p><div class="pick-area"><input hidden id="localPhoto" type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/heic,image/heif"><button id="pickPhoto" class="wide"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="26" height="23" rx="5"/><circle cx="12" cy="14" r="3"/><path d="m4 25 7-5 4 3 7-8 7 7M23 2v8m-4-4h8" /></svg><span>\uC815\uBA74 \uC0AC\uC9C4 \uACE0\uB974\uAE30</span></button></div><p role="status" id="fitMsg" class="small">\uC5BC\uAD74 \uC804\uCCB4\uC640 \uBA38\uB9AC\uCE74\uB77D\uC774 \uBCF4\uC774\uB294 \uBC1D\uC740 \uC0AC\uC9C4\uC774 \uC88B\uC544\uC694.</p><div id="fitArea" hidden><div class="editphoto"><canvas id="cropper" width="672" height="816" aria-label="\uC0AC\uC9C4\uC744 \uB04C\uC5B4 \uB208 \uC704\uCE58\uB97C \uB9DE\uCD94\uC138\uC694"></canvas><div class="fit-controls"><label>\uD06C\uAE30<input id="fitZoom" aria-label="\uC0AC\uC9C4 \uD06C\uAE30" type="range" min=".32" max="3.6" step=".005" value="1"></label><label>\uAC01\uB3C4<input id="fitAngle" aria-label="\uC0AC\uC9C4 \uAC01\uB3C4" type="range" min="-180" max="180" step="1" value="0"></label><button id="mirror" class="option small">\uC88C\uC6B0 \uBC18\uC804</button><button id="recenter" class="option small">\uB2E4\uC2DC \uB9DE\uCDA4</button></div></div><label for="nickname">\uC5F0\uD558\uC7A5\uC5D0 \uC4F8 \uC774\uB984</label><input type="text" maxlength="7" autocomplete="off" placeholder="\uC774\uB984 \uB610\uB294 \uBCC4\uBA85 (\uC120\uD0DD)" id="nickname"><button class="wide primary" id="tryFace">\uB0B4 \uC5BC\uAD74\uB85C \uC2DC\uC791</button></div><button id="returnHost" class="wide option" '+(s.active?"":"hidden")+">\uB0B4 \uC0AC\uC9C4 \uC9C0\uC6B0\uACE0 \uC6A9\uD6C8\uC774\uB85C \uB3CC\uC544\uAC00\uAE30</button>");let r=Ze("#localPhoto"),o=Ze("#cropper"),a=Ze("#fitZoom"),l=Ze("#fitAngle"),c=Ze("#fitMsg"),h=Ze("#fitArea"),u=Ze("#pickPhoto");Ze("#nickname").value=s.name,Ze("#returnHost").onclick=()=>{n(),t()};let d,f,m,_=0,g=!1,p=()=>!Ze("#panel").open||!o.isConnected,A=()=>{!f||!d||(a.value=f.zoom,l.value=f.angle,Uh(o,d,f,!0))},v=()=>{g=!0,c.textContent="\uC0AC\uC9C4\uC744 \uB04C\uC5B4 \uC591\uCABD \uB208\uC744 \uB178\uB780 \uD0C0\uC6D0\uC5D0 \uB9DE\uCDB0 \uBCF4\uC138\uC694."};u.onclick=()=>r.click(),r.onchange=async()=>{let T=r.files?.[0];if(r.value="",!T)return;let P=++_,L=()=>p()||P!==_;c.textContent="\uC0AC\uC9C4\uC744 \uC5EC\uB294 \uC911\uC774\uC5D0\uC694.",h.hidden=!0,d=null,f=m=null,g=!1;try{let x=await Ed(T);if(L())return;d=x}catch{L()||(c.textContent="\uC774 \uC0AC\uC9C4\uC744 \uC77D\uC744 \uC218 \uC5C6\uC5B4\uC694. JPG\uB098 PNG \uD30C\uC77C\uB85C \uB2E4\uC2DC \uACE8\uB77C \uC8FC\uC138\uC694.");return}if(L())return;let S=d.width,b=d.height;m={anchorX:S/2,anchorY:b*.41,x:112,y:145,zoom:1,base:Math.max(224/S,272/b)*1.23,angle:0,mirror:1},f={...m},h.hidden=!1,A(),u.classList.add("compact"),u.querySelector("span").textContent="\uB2E4\uB978 \uC0AC\uC9C4 \uACE0\uB974\uAE30",c.textContent="\uB208\uACFC \uD131 \uC704\uCE58\uB97C \uCC3E\uACE0 \uC788\uC5B4\uC694. \uC9C1\uC811 \uC870\uC808\uD574\uB3C4 \uB3FC\uC694.";let D=null;try{D=await Td(d,L)}catch{}L()||(D&&(m=D),g||(f={...m},A(),c.textContent=D?"\uC790\uB3D9\uC73C\uB85C \uB9DE\uCDC4\uC5B4\uC694. \uB208\uC774 \uB178\uB780 \uD0C0\uC6D0 \uC548\uC5D0 \uC788\uB294\uC9C0 \uD655\uC778\uD574 \uC8FC\uC138\uC694.":"\uC0AC\uC9C4\uC744 \uB04C\uC5B4 \uC591\uCABD \uB208\uC744 \uB178\uB780 \uD0C0\uC6D0\uC5D0 \uB9DE\uCDB0 \uBCF4\uC138\uC694."))};let y=new Map,I=()=>{let[T,P]=[...y.values()];return Math.hypot(T[0]-P[0],T[1]-P[1])};o.onpointerdown=T=>{o.setPointerCapture(T.pointerId),y.set(T.pointerId,[T.clientX,T.clientY])},o.onpointermove=T=>{if(!f||!y.has(T.pointerId))return;let[P,L]=y.get(T.pointerId),S=224/o.getBoundingClientRect().width,b=y.size===2?I():0;y.set(T.pointerId,[T.clientX,T.clientY]),b>0?f.zoom=mo(f.zoom*I()/b,+a.min,+a.max):(f.x=mo(f.x+(T.clientX-P)*S,-160,390),f.y=mo(f.y+(T.clientY-L)*S,-160,420)),v(),A()},o.onlostpointercapture=T=>y.delete(T.pointerId),o.onwheel=T=>{T.preventDefault(),f.zoom=mo(f.zoom*Math.exp(-T.deltaY*.001),+a.min,+a.max),v(),A()},a.oninput=()=>{f.zoom=+a.value,v(),A()},l.oninput=()=>{f.angle=+l.value,v(),A()},Ze("#mirror").onclick=()=>{f.mirror*=-1,v(),A()},Ze("#recenter").onclick=()=>{f={...m},g=!1,A()},Ze("#tryFace").onclick=()=>{if(!d)return;let T=Fh(896,1088);Uh(T,d,f,!1);let P=Ze("#nickname").value.trim().replace(/\s+/g," ");e(T,P),t()},Ze("#panel").addEventListener("close",()=>{++_,d&&(d.width=d.height=1),d=f=m=null,o.width=1,r.value="",o.isConnected&&Ze("#content").replaceChildren()},{once:!0})}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var uu=0,gc=1,fu=2;var _c=1,du=2,$n=3,di=0,rn=1,Ke=2,xi=0,Ki=1,xc=2,vc=3,yc=4,pu=5,Ui=100,mu=101,gu=102,_u=103,xu=104,vu=200,yu=201,Mu=202,bu=203,Xo=204,qo=205,Su=206,wu=207,Tu=208,Eu=209,Au=210,Cu=211,Ru=212,Iu=213,Pu=214,ba=0,Sa=1,wa=2,ji=3,Ta=4,Ea=5,Aa=6,Ca=7,Mc=0,Lu=1,Du=2,vi=0,Uu=1,Nu=2,Fu=3,Ou=4,Bu=5,zu=6,ku=7;var bc=300,ls=301,cs=302,Ra=303,Ia=304,$r=306,Yo=1e3,Di=1001,Zo=1002,Rn=1003,Vu=1004;var Kr=1005;var zn=1006,Pa=1007;var zi=1008;var Hn=1009,Sc=1010,wc=1011,Ks=1012,La=1013,ki=1014,Kn=1015,js=1016,Da=1017,Ua=1018,Qs=1020,Tc=35902,Ec=35899,Ac=1021,Cc=1022,In=1023,zs=1026,tr=1027,Rc=1028,Na=1029,Ic=1030,Fa=1031;var Oa=1033,jr=33776,Qr=33777,to=33778,eo=33779,Ba=35840,za=35841,ka=35842,Va=35843,Ha=36196,Ga=37492,Wa=37496,Xa=37808,qa=37809,Ya=37810,Za=37811,Ja=37812,$a=37813,Ka=37814,ja=37815,Qa=37816,tl=37817,el=37818,nl=37819,il=37820,sl=37821,rl=36492,ol=36494,al=36495,ll=36283,cl=36284,hl=36285,ul=36286;var yr=2300,Jo=2301,Ho=2302,rc=2400,oc=2401,ac=2402;var Hu=3200,Gu=3201;var Pc=0,Wu=1,yi="",He="srgb",Qi="srgb-linear",Mr="linear",me="srgb";var Ji=7680;var lc=519,Xu=512,qu=513,Yu=514,Lc=515,Zu=516,Ju=517,$u=518,Ku=519,cc=35044;var Dc="300 es",Bn=2e3,br=2001;var pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Go=Math.PI/180,$o=180/Math.PI;function er(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Ad(i,t){return(i%t+t)%t}function Pl(i,t,e){return(1-e)*i+e*t}function ur(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==m){let g=1-a,p=l*d+c*f+h*m+u*_,A=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let I=Math.sqrt(v),T=Math.atan2(I,p*A);g=Math.sin(g*T)/I,a=Math.sin(a*T)/I}let y=a*A;if(l=l*g+d*y,c=c*g+f*y,h=h*g+m*y,u=u*g+_*y,g===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ll.copy(this).projectOnVector(t),this.sub(Ll)}reflect(t){return this.sub(Ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ll=new N,Bh=new mi,Kt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],A=s[1],v=s[4],y=s[7],I=s[2],T=s[5],P=s[8];return r[0]=o*_+a*A+l*I,r[3]=o*g+a*v+l*T,r[6]=o*p+a*y+l*P,r[1]=c*_+h*A+u*I,r[4]=c*g+h*v+u*T,r[7]=c*p+h*y+u*P,r[2]=d*_+f*A+m*I,r[5]=d*g+f*v+m*T,r[8]=d*p+f*y+m*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Dl.makeScale(t,e)),this}rotate(t){return this.premultiply(Dl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new Kt;function Uc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ju(){let i=ks("canvas");return i.style.display="block",i}var zh={};function Vs(i){i in zh||(zh[i]=!0,console.warn(i))}function Qu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var kh=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cd(){let i={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?Mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Vs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Vs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qi]:{primaries:t,whitePoint:n,transfer:Mr,toXYZ:kh,fromXYZ:Vh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:me,toXYZ:kh,fromXYZ:Vh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}var le=Cd();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,Ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ts===void 0&&(Ts=ks("canvas")),Ts.width=t.width,Ts.height=t.height;let s=Ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rd=0,Hs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ul(s[o].image)):r.push(Ul(s[o]))}else r=Ul(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Id=0,Nl=new N,sn=class i extends pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Di,s=Di,r=zn,o=zi,a=In,l=Hn,c=i.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=er(),this.name="",this.source=new Hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Nl).x}get height(){return this.source.getSize(Nl).y}get depth(){return this.source.getSize(Nl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yo:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case Zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yo:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case Zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=bc;sn.DEFAULT_ANISOTROPY=1;var Pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(f+1)/2,I=(p+1)/2,T=(h+d)/4,P=(u+_)/4,L=(m+g)/4;return v>y&&v>I?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=P/n):y>I?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=L/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=P/r,s=L/r),this.set(n,s,r,e),this}let A=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(g-m)/A,this.y=(u-_)/A,this.z=(d-h)/A,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new sn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends jo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Sr=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ni=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),go.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(t.matrixWorld),this.union(go)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fr),_o.subVectors(this.max,fr),Es.subVectors(t.a,fr),As.subVectors(t.b,fr),Cs.subVectors(t.c,fr),Ai.subVectors(As,Es),Ci.subVectors(Cs,As),Xi.subVectors(Es,Cs);let e=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-Xi.z,Xi.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,Xi.z,0,-Xi.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-Xi.y,Xi.x,0];return!Fl(e,Es,As,Cs,_o)||(e=[1,0,0,0,1,0,0,0,1],!Fl(e,Es,As,Cs,_o))?!1:(xo.crossVectors(Ai,Ci),e=[xo.x,xo.y,xo.z],Fl(e,Es,As,Cs,_o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ri=[new N,new N,new N,new N,new N,new N,new N,new N],Nn=new N,go=new Ni,Es=new N,As=new N,Cs=new N,Ai=new N,Ci=new N,Xi=new N,fr=new N,_o=new N,xo=new N,qi=new N;function Fl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qi.fromArray(i,r);let a=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),l=t.dot(qi),c=e.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Pd=new Ni,dr=new N,Ol=new N,ts=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dr.subVectors(t,this.center);let e=dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ol.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dr.copy(t.center).add(Ol)),this.expandByPoint(dr.copy(t.center).sub(Ol))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},oi=new N,Bl=new N,vo=new N,Ri=new N,zl=new N,yo=new N,kl=new N,wr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Bl.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(Bl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(vo),a=Ri.dot(this.direction),l=-Ri.dot(vo),c=Ri.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Bl).addScaledVector(vo,d),f}intersectSphere(t,e){oi.subVectors(t.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,s,r){zl.subVectors(e,t),yo.subVectors(n,t),kl.crossVectors(zl,yo);let o=this.direction.dot(kl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,t);let l=a*this.direction.dot(yo.crossVectors(Ri,yo));if(l<0)return null;let c=a*this.direction.dot(zl.cross(Ri));if(c<0||l+c>o)return null;let h=-a*Ri.dot(kl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,m,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,m,_,g)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),o=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d+_*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ld,t,Dd)}lookAt(t,e,n){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Ii.crossVectors(n,vn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Ii.crossVectors(n,vn)),Ii.normalize(),Mo.crossVectors(vn,Ii),s[0]=Ii.x,s[4]=Mo.x,s[8]=vn.x,s[1]=Ii.y,s[5]=Mo.y,s[9]=vn.y,s[2]=Ii.z,s[6]=Mo.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],A=n[3],v=n[7],y=n[11],I=n[15],T=s[0],P=s[4],L=s[8],S=s[12],b=s[1],D=s[5],x=s[9],R=s[13],U=s[2],H=s[6],W=s[10],$=s[14],V=s[3],G=s[7],st=s[11],lt=s[15];return r[0]=o*T+a*b+l*U+c*V,r[4]=o*P+a*D+l*H+c*G,r[8]=o*L+a*x+l*W+c*st,r[12]=o*S+a*R+l*$+c*lt,r[1]=h*T+u*b+d*U+f*V,r[5]=h*P+u*D+d*H+f*G,r[9]=h*L+u*x+d*W+f*st,r[13]=h*S+u*R+d*$+f*lt,r[2]=m*T+_*b+g*U+p*V,r[6]=m*P+_*D+g*H+p*G,r[10]=m*L+_*x+g*W+p*st,r[14]=m*S+_*R+g*$+p*lt,r[3]=A*T+v*b+y*U+I*V,r[7]=A*P+v*D+y*H+I*G,r[11]=A*L+v*x+y*W+I*st,r[15]=A*S+v*R+y*$+I*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],A=u*g*c-_*d*c+_*l*f-a*g*f-u*l*p+a*d*p,v=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,y=h*_*c-m*u*c+m*a*f-o*_*f-h*a*p+o*u*p,I=m*u*l-h*_*l-m*a*d+o*_*d+h*a*g-o*u*g,T=e*A+n*v+s*y+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return t[0]=A*P,t[1]=(_*d*r-u*g*r-_*s*f+n*g*f+u*s*p-n*d*p)*P,t[2]=(a*g*r-_*l*r+_*s*c-n*g*c-a*s*p+n*l*p)*P,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*P,t[4]=v*P,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*P,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*P,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*P,t[8]=y*P,t[9]=(m*u*r-h*_*r-m*n*f+e*_*f+h*n*p-e*u*p)*P,t[10]=(o*_*r-m*a*r+m*n*c-e*_*c-o*n*p+e*a*p)*P,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*P,t[12]=I*P,t[13]=(h*_*s-m*u*s+m*n*d-e*_*d-h*n*g+e*u*g)*P,t[14]=(m*a*s-o*_*s-m*n*l+e*_*l+o*n*g-e*a*g)*P,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,A=l*c,v=l*h,y=l*u,I=n.x,T=n.y,P=n.z;return s[0]=(1-(_+p))*I,s[1]=(f+y)*I,s[2]=(m-v)*I,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(d+p))*T,s[6]=(g+A)*T,s[7]=0,s[8]=(m+v)*P,s[9]=(g-A)*P,s[10]=(1-(d+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Rs.set(s[0],s[1],s[2]).length(),o=Rs.set(s[4],s[5],s[6]).length(),a=Rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Fn.copy(this);let c=1/r,h=1/o,u=1/a;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,e.setFromRotationMatrix(Fn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Bn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Bn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===br)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Bn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Bn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===br)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Rs=new N,Fn=new Ee,Ld=new N(0,0,0),Dd=new N(1,1,1),Ii=new N,Mo=new N,vn=new N,Hh=new Ee,Gh=new mi,kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ud=0,Wh=new N,Is=new mi,ai=new Ee,bo=new N,pr=new N,Nd=new N,Fd=new mi,Xh=new N(1,0,0),qh=new N(0,1,0),Yh=new N(0,0,1),Zh={type:"added"},Od={type:"removed"},Ps={type:"childadded",child:null},Vl={type:"childremoved",child:null},Xe=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new kn,n=new mi,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Kt}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(Xh,t)}rotateY(t){return this.rotateOnAxis(qh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,e){return Wh.copy(t).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xh,t)}translateY(t){return this.translateOnAxis(qh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?bo.copy(t):bo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(pr,bo,this.up):ai.lookAt(bo,pr,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(ai),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zh),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Od),Vl.child=t,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zh),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,Nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,Fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Xe.DEFAULT_UP=new N(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new N,li=new N,Hl=new N,ci=new N,Ls=new N,Ds=new N,Jh=new N,Gl=new N,Wl=new N,Xl=new N,ql=new Pe,Yl=new Pe,Zl=new Pe,hi=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),li.subVectors(n,e),Hl.subVectors(t,e);let o=On.dot(On),a=On.dot(li),l=On.dot(Hl),c=li.dot(li),h=li.dot(Hl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(o,ci.y),l.addScaledVector(a,ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ql.setScalar(0),Yl.setScalar(0),Zl.setScalar(0),ql.fromBufferAttribute(t,e),Yl.fromBufferAttribute(t,n),Zl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ql,r.x),o.addScaledVector(Yl,r.y),o.addScaledVector(Zl,r.z),o}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),li.subVectors(t,e),On.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),li.subVectors(this.a,this.b),On.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ls.subVectors(s,n),Ds.subVectors(r,n),Gl.subVectors(t,n);let l=Ls.dot(Gl),c=Ds.dot(Gl);if(l<=0&&c<=0)return e.copy(n);Wl.subVectors(t,s);let h=Ls.dot(Wl),u=Ds.dot(Wl);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ls,o);Xl.subVectors(t,r);let f=Ls.dot(Xl),m=Ds.dot(Xl);if(m>=0&&f<=m)return e.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Ds,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Jh.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Jh,a);let p=1/(g+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Ls,o).addScaledVector(Ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},So={h:0,s:0,l:0};function Jl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=Ad(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Jl(o,r,t+1/3),this.g=Jl(o,r,t),this.b=Jl(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=tf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return le.workingToColorSpace($e.copy(this),t),Math.round(ie($e.r*255,0,255))*65536+Math.round(ie($e.g*255,0,255))*256+Math.round(ie($e.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace($e.copy(this),e);let n=$e.r,s=$e.g,r=$e.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=He){le.workingToColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,s=$e.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(So);let n=Pl(Pi.h,So.h,e),s=Pl(Pi.s,So.s,e),r=Pl(Pi.l,So.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new ne;ne.NAMES=tf;var Bd=0,gi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=er(),this.name="",this.type="Material",this.blending=Ki,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xo,this.blendDst=qo,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xo&&(n.blendSrc=this.blendSrc),this.blendDst!==qo&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qe=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ne=new N,wo=new yt,zd=0,nn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cc,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wo.fromBufferAttribute(this,e),wo.applyMatrix3(t),this.setXY(e,wo.x,wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ur(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=hn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ur(e,this.array)),e}setX(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ur(e,this.array)),e}setY(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ur(e,this.array)),e}setZ(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ur(e,this.array)),e}setW(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cc&&(t.usage=this.usage),t}};var Er=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ar=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},kd=0,Cn=new Ee,$l=new Xe,Us=new N,yn=new Ni,mr=new Ni,Ve=new N,Be=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uc(t)?Ar:Er)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return $l.lookAt(t),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];mr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(yn.min,mr.min),yn.expandByPoint(Ve),Ve.addVectors(yn.max,mr.max),yn.expandByPoint(Ve)):(yn.expandByPoint(mr.min),yn.expandByPoint(mr.max))}yn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ve.fromBufferAttribute(a,c),l&&(Us.fromBufferAttribute(t,c),Ve.add(Us)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new N,l[L]=new N;let c=new N,h=new N,u=new N,d=new yt,f=new yt,m=new yt,_=new N,g=new N;function p(L,S,b){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let D=1/(f.x*m.y-m.x*f.y);isFinite(D)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(D),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(D),a[L].add(_),a[S].add(_),a[b].add(_),l[L].add(g),l[S].add(g),l[b].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let L=0,S=A.length;L<S;++L){let b=A[L],D=b.start,x=b.count;for(let R=D,U=D+x;R<U;R+=3)p(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let v=new N,y=new N,I=new N,T=new N;function P(L){I.fromBufferAttribute(s,L),T.copy(I);let S=a[L];v.copy(S),v.sub(I.multiplyScalar(I.dot(S))).normalize(),y.crossVectors(T,S);let D=y.dot(l[L])<0?-1:1;o.setXYZW(L,v.x,v.y,v.z,D)}for(let L=0,S=A.length;L<S;++L){let b=A[L],D=b.start,x=b.count;for(let R=D,U=D+x;R<U;R+=3)P(t.getX(R+0)),P(t.getX(R+1)),P(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new nn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$h=new Ee,Yi=new wr,To=new ts,Kh=new N,Eo=new N,Ao=new N,Co=new N,Kl=new N,Ro=new N,jh=new N,Io=new N,fn=class extends Xe{constructor(t=new Be,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Kl.fromBufferAttribute(u,t),o?Ro.addScaledVector(Kl,h):Ro.addScaledVector(Kl.sub(e),h))}e.add(Ro)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(To.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(To,Kh)===null||Yi.origin.distanceToSquared(Kh)>(t.far-t.near)**2))&&($h.copy(r).invert(),Yi.copy(t.ray).applyMatrix4($h),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],A=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=A,I=v;y<I;y+=3){let T=a.getX(y),P=a.getX(y+1),L=a.getX(y+2);s=Po(this,p,t,n,c,h,u,T,P,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let A=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);s=Po(this,o,t,n,c,h,u,A,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],A=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=A,I=v;y<I;y+=3){let T=y,P=y+1,L=y+2;s=Po(this,p,t,n,c,h,u,T,P,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let A=g,v=g+1,y=g+2;s=Po(this,o,t,n,c,h,u,A,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Vd(i,t,e,n,s,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===di,a),l===null)return null;Io.copy(a),Io.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Io);return c<e.near||c>e.far?null:{distance:c,point:Io.clone(),object:i}}function Po(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Eo),i.getVertexPosition(l,Ao),i.getVertexPosition(c,Co);let h=Vd(i,t,e,n,Eo,Ao,Co,jh);if(h){let u=new N;hi.getBarycoord(jh,Eo,Ao,Co,u),s&&(h.uv=hi.getInterpolatedAttribute(s,a,l,c,u,new yt)),r&&(h.uv1=hi.getInterpolatedAttribute(r,a,l,c,u,new yt)),o&&(h.normal=hi.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new N,materialIndex:0};hi.getNormal(Eo,Ao,Co,d.normal),h.face=d,h.barycoord=u}return h}var _i=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function m(_,g,p,A,v,y,I,T,P,L,S){let b=y/P,D=I/L,x=y/2,R=I/2,U=T/2,H=P+1,W=L+1,$=0,V=0,G=new N;for(let st=0;st<W;st++){let lt=st*D-R;for(let At=0;At<H;At++){let Rt=At*b-x;G[_]=Rt*A,G[g]=lt*v,G[p]=U,c.push(G.x,G.y,G.z),G[_]=0,G[g]=0,G[p]=T>0?1:-1,h.push(G.x,G.y,G.z),u.push(At/P),u.push(1-st/L),$+=1}}for(let st=0;st<L;st++)for(let lt=0;lt<P;lt++){let At=d+lt+H*st,Rt=d+lt+H*(st+1),Wt=d+(lt+1)+H*(st+1),Ot=d+(lt+1)+H*st;l.push(At,Rt,Ot),l.push(Rt,Wt,Ot),V+=6}a.addGroup(f,V,S),f+=V,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){let t={};for(let e=0;e<i.length;e++){let n=hs(i[e]);for(let s in n)t[s]=n[s]}return t}function Hd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var ef={clone:hs,merge:je},Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=Hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Cr=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new N,Qh=new yt,tu=new yt,un=class extends Cr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,Qh,tu),e.subVectors(tu,Qh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Go*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ns=-90,Fs=1,ta=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Ns,Fs,t,e);s.layers=this.layers,this.add(s);let r=new un(Ns,Fs,t,e);r.layers=this.layers,this.add(r);let o=new un(Ns,Fs,t,e);o.layers=this.layers,this.add(o);let a=new un(Ns,Fs,t,e);a.layers=this.layers,this.add(a);let l=new un(Ns,Fs,t,e);l.layers=this.layers,this.add(l);let c=new un(Ns,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Rr=class extends sn{constructor(t=[],e=ls,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ea=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new _i(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:xi});r.uniforms.tEquirect.value=e;let o=new fn(s,r),a=e.minFilter;return e.minFilter===zi&&(e.minFilter=zn),new ta(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ui=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xd={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Ir=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var jl=new N,qd=new N,Yd=new Kt,Zn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jl.subVectors(n,e).cross(qd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(jl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yd.getNormalMatrix(t),s=this.coplanarPoint(jl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new ts,Zd=new yt(.5,.5),Lo=new N,Ws=class{constructor(t=new Zn,e=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],A=r[12],v=r[13],y=r[14],I=r[15];if(s[0].setComponents(c-o,f-h,p-m,I-A).normalize(),s[1].setComponents(c+o,f+h,p+m,I+A).normalize(),s[2].setComponents(c+a,f+u,p+_,I+v).normalize(),s[3].setComponents(c-a,f-u,p-_,I-v).normalize(),n)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,p-g,I-y).normalize();else if(s[4].setComponents(c-l,f-d,p-g,I-y).normalize(),e===Bn)s[5].setComponents(c+l,f+d,p+g,I+y).normalize();else if(e===br)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);let e=Zd.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Lo.x=s.normal.x>0?t.max.x:t.min.x,Lo.y=s.normal.y>0?t.max.y:t.min.y,Lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xs=class extends gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},na=new N,ia=new N,eu=new Ee,gr=new wr,Do=new ts,Ql=new N,nu=new N,sa=class extends Xe{constructor(t=new Be,e=new Xs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)na.fromBufferAttribute(e,s-1),ia.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=na.distanceTo(ia);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,t.ray.intersectsSphere(Do)===!1)return;eu.copy(s).invert(),gr.copy(t.ray).applyMatrix4(eu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){let p=h.getX(_),A=h.getX(_+1),v=Uo(this,t,gr,l,p,A,_);v&&e.push(v)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(f),p=Uo(this,t,gr,l,_,g,m-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){let p=Uo(this,t,gr,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){let _=Uo(this,t,gr,l,m-1,f,m-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Uo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(na.fromBufferAttribute(a,s),ia.fromBufferAttribute(a,r),e.distanceSqToSegment(na,ia,Ql,nu)>n)return;Ql.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ql);if(!(c<t.near||c>t.far))return{distance:c,point:nu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var iu=new N,su=new N,Pr=class extends sa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)iu.fromBufferAttribute(e,s),su.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+iu.distanceTo(su);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var es=class extends sn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Lr=class extends sn{constructor(t,e,n=ki,s,r,o,a=Rn,l=Rn,c,h=zs,u=1){if(h!==zs&&h!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Dr=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Mn=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],g=n/2,p=0;A(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(f,2));function A(){let y=new N,I=new N,T=0,P=(e-t)/n;for(let L=0;L<=r;L++){let S=[],b=L/r,D=b*(e-t)+t;for(let x=0;x<=s;x++){let R=x/s,U=R*l+a,H=Math.sin(U),W=Math.cos(U);I.x=D*H,I.y=-b*n+g,I.z=D*W,u.push(I.x,I.y,I.z),y.set(H,P,W).normalize(),d.push(y.x,y.y,y.z),f.push(R,1-b),S.push(m++)}_.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){let b=_[S][L],D=_[S+1][L],x=_[S+1][L+1],R=_[S][L+1];(t>0||S!==0)&&(h.push(b,D,R),T+=3),(e>0||S!==r-1)&&(h.push(D,x,R),T+=3)}c.addGroup(p,T,0),p+=T}function v(y){let I=m,T=new yt,P=new N,L=0,S=y===!0?t:e,b=y===!0?1:-1;for(let x=1;x<=s;x++)u.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),m++;let D=m;for(let x=0;x<=s;x++){let U=x/s*l+a,H=Math.cos(U),W=Math.sin(U);P.x=S*W,P.y=g*b,P.z=S*H,u.push(P.x,P.y,P.z),d.push(0,b,0),T.x=H*.5+.5,T.y=W*.5*b+.5,f.push(T.x,T.y),m++}for(let x=0;x<s;x++){let R=I+x,U=D+x;y===!0?h.push(U,U+1,R):h.push(U+1,U,R),L+=3}c.addGroup(p,L,y===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var No=new N,Fo=new N,tc=new N,Oo=new hi,Ur=class extends Be{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Go*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:_,b:g,c:p}=Oo;if(_.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Oo.getNormal(tc),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let A=0;A<3;A++){let v=(A+1)%3,y=u[A],I=u[v],T=Oo[h[A]],P=Oo[h[v]],L=`${y}_${I}`,S=`${I}_${y}`;S in d&&d[S]?(tc.dot(d[S].normal)<=r&&(f.push(T.x,T.y,T.z),f.push(P.x,P.y,P.z)),d[S]=null):L in d||(d[L]={index0:c[A],index1:c[v],normal:tc.clone()})}}for(let m in d)if(d[m]){let{index0:_,index1:g}=d[m];No.fromBufferAttribute(a,_),Fo.fromBufferAttribute(a,g),f.push(No.x,No.y,No.z),f.push(Fo.x,Fo.y,Fo.z)}this.setAttribute("position",new ce(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new yt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new Ee;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ie(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ie(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qs=class extends bn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ra=class extends qs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Bo=new N,ec=new Fc,nc=new Fc,ic=new Fc,Ys=class extends bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Bo.subVectors(s[0],s[1]).add(s[0]),c=Bo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),ec.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,g),nc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,g),ic.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(ec.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),nc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ic.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ec.calc(l),nc.calc(l),ic.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ru(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Jd(i,t){let e=1-i;return e*e*t}function $d(i,t){return 2*(1-i)*i*t}function Kd(i,t){return i*i*t}function xr(i,t,e,n){return Jd(i,t)+$d(i,e)+Kd(i,n)}function jd(i,t){let e=1-i;return e*e*e*t}function Qd(i,t){let e=1-i;return 3*e*e*i*t}function tp(i,t){return 3*(1-i)*i*i*t}function ep(i,t){return i*i*i*t}function vr(i,t,e,n,s){return jd(i,t)+Qd(i,e)+tp(i,n)+ep(i,s)}var Nr=class extends bn{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vr(t,s.x,r.x,o.x,a.x),vr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oa=class extends bn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vr(t,s.x,r.x,o.x,a.x),vr(t,s.y,r.y,o.y,a.y),vr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fr=class extends bn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends bn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Or=class extends bn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Br=class extends bn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y),xr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ru(a,l.x,c.x,h.x,u.x),ru(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},la=Object.freeze({__proto__:null,ArcCurve:ra,CatmullRomCurve3:Ys,CubicBezierCurve:Nr,CubicBezierCurve3:oa,EllipseCurve:qs,LineCurve:Fr,LineCurve3:aa,QuadraticBezierCurve:Or,QuadraticBezierCurve3:Br,SplineCurve:zr}),ca=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new la[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new la[s.type]().fromJSON(s))}return this}},kr=class extends ca{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Fr(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Or(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Nr(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new zr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new qs(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Fi=class extends kr{constructor(t){super(t),this.uuid=er(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new kr().fromJSON(s))}return this}};function np(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=nf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=ap(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Vr(r,o,e,a,l,c,0),o}function nf(i,t,e,n,s){let r;if(s===xp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=ou(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ou(o/n|0,i[o],i[o+1],r);return r&&Zs(r,r.next)&&(Gr(r),r=r.next),r}function ns(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Zs(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Gr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&fp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?sp(i,n,s,r):ip(i)){t.push(l.i,i.i,c.i),Gr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=rp(ns(i),t),Vr(i,t,e,n,s,r,2)):o===2&&op(i,t,e,n,s,r):Vr(ns(i),t,e,n,s,r,1);break}}}function ip(i){let t=i.prev,e=i,n=i.next;if(Ie(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&_r(s,a,r,l,o,c,m.x,m.y)&&Ie(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function sp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ie(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(h,u,d),_=Math.max(a,l,c),g=Math.max(h,u,d),p=hc(f,m,t,e,n),A=hc(_,g,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=p&&y&&y.z<=A;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&_r(a,h,l,u,c,d,v.x,v.y)&&Ie(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&_r(a,h,l,u,c,d,y.x,y.y)&&Ie(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&_r(a,h,l,u,c,d,v.x,v.y)&&Ie(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=A;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&_r(a,h,l,u,c,d,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function rp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Zs(n,s)&&rf(n,e,e.next,s)&&Hr(n,s)&&Hr(s,n)&&(t.push(n.i,e.i,s.i),Gr(e),Gr(e.next),e=i=s),e=e.next}while(e!==i);return ns(e)}function op(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mp(o,a)){let l=of(o,a);o=ns(o,o.next),l=ns(l,l.next),Vr(o,t,e,n,s,r,0),Vr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ap(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=nf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(pp(c))}s.sort(lp);for(let r=0;r<s.length;r++)e=cp(s[r],e);return e}function lp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function cp(i,t){let e=hp(i,t);if(!e)return t;let n=of(e,i);return ns(n,n.next),ns(e,e.next)}function hp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Zs(i,e))return e;do{if(Zs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&sf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Hr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&up(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function up(i,t){return Ie(i.prev,i,t.prev)<0&&Ie(t.next,i,i.next)<0}function fp(i,t,e,n){let s=i;do s.z===0&&(s.z=hc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dp(s)}function dp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function hc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function pp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function sf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function _r(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&sf(i,t,e,n,s,r,o,a)}function mp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!gp(i,t)&&(Hr(i,t)&&Hr(t,i)&&_p(i,t)&&(Ie(i.prev,i,t.prev)||Ie(i,t.prev,t))||Zs(i,t)&&Ie(i.prev,i,i.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Zs(i,t){return i.x===t.x&&i.y===t.y}function rf(i,t,e,n){let s=ko(Ie(i,t,e)),r=ko(Ie(i,t,n)),o=ko(Ie(e,n,i)),a=ko(Ie(e,n,t));return!!(s!==r&&o!==a||s===0&&zo(i,e,t)||r===0&&zo(i,n,t)||o===0&&zo(e,i,n)||a===0&&zo(e,t,n))}function zo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ko(i){return i>0?1:i<0?-1:0}function gp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&rf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Hr(i,t){return Ie(i.prev,i,i.next)<0?Ie(i,t,i.next)>=0&&Ie(i,i.prev,t)>=0:Ie(i,t,i.prev)<0||Ie(i,i.next,t)<0}function _p(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function of(i,t){let e=uc(i.i,i.x,i.y),n=uc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ou(i,t,e,n){let s=uc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var fc=class{static triangulate(t,e,n=2){return np(t,e,n)}},$i=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];au(t),lu(n,t);let o=t.length;e.forEach(au);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,lu(n,e[l]);let a=fc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function au(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function lu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var is=class i extends Be{constructor(t=new Fi([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:vp,v,y=!1,I,T,P,L;p&&(v=p.getSpacedPoints(h),y=!0,d=!1,I=p.computeFrenetFrames(h,!1),T=new N,P=new N,L=new N),d||(g=0,f=0,m=0,_=0);let S=a.extractPoints(c),b=S.shape,D=S.holes;if(!$i.isClockWise(b)){b=b.reverse();for(let k=0,Q=D.length;k<Q;k++){let et=D[k];$i.isClockWise(et)&&(D[k]=et.reverse())}}function R(k){let et=10000000000000001e-36,tt=k[0];for(let ct=1;ct<=k.length;ct++){let ot=ct%k.length,dt=k[ot],Vt=dt.x-tt.x,zt=dt.y-tt.y,C=Vt*Vt+zt*zt,M=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(tt.x),Math.abs(tt.y)),z=et*M*M;if(C<=z){k.splice(ot,1),ct--;continue}tt=dt}}R(b),D.forEach(R);let U=D.length,H=b;for(let k=0;k<U;k++){let Q=D[k];b=b.concat(Q)}function W(k,Q,et){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(Q,et)}let $=b.length;function V(k,Q,et){let tt,ct,ot,dt=k.x-Q.x,Vt=k.y-Q.y,zt=et.x-k.x,C=et.y-k.y,M=dt*dt+Vt*Vt,z=dt*C-Vt*zt;if(Math.abs(z)>Number.EPSILON){let J=Math.sqrt(M),rt=Math.sqrt(zt*zt+C*C),K=Q.x-Vt/J,Nt=Q.y+dt/J,gt=et.x-C/rt,Lt=et.y+zt/rt,Dt=((gt-K)*C-(Lt-Nt)*zt)/(dt*C-Vt*zt);tt=K+dt*Dt-k.x,ct=Nt+Vt*Dt-k.y;let ht=tt*tt+ct*ct;if(ht<=2)return new yt(tt,ct);ot=Math.sqrt(ht/2)}else{let J=!1;dt>Number.EPSILON?zt>Number.EPSILON&&(J=!0):dt<-Number.EPSILON?zt<-Number.EPSILON&&(J=!0):Math.sign(Vt)===Math.sign(C)&&(J=!0),J?(tt=-Vt,ct=dt,ot=Math.sqrt(M)):(tt=dt,ct=Vt,ot=Math.sqrt(M/2))}return new yt(tt/ot,ct/ot)}let G=[];for(let k=0,Q=H.length,et=Q-1,tt=k+1;k<Q;k++,et++,tt++)et===Q&&(et=0),tt===Q&&(tt=0),G[k]=V(H[k],H[et],H[tt]);let st=[],lt,At=G.concat();for(let k=0,Q=U;k<Q;k++){let et=D[k];lt=[];for(let tt=0,ct=et.length,ot=ct-1,dt=tt+1;tt<ct;tt++,ot++,dt++)ot===ct&&(ot=0),dt===ct&&(dt=0),lt[tt]=V(et[tt],et[ot],et[dt]);st.push(lt),At=At.concat(lt)}let Rt;if(g===0)Rt=$i.triangulateShape(H,D);else{let k=[],Q=[];for(let et=0;et<g;et++){let tt=et/g,ct=f*Math.cos(tt*Math.PI/2),ot=m*Math.sin(tt*Math.PI/2)+_;for(let dt=0,Vt=H.length;dt<Vt;dt++){let zt=W(H[dt],G[dt],ot);Z(zt.x,zt.y,-ct),tt===0&&k.push(zt)}for(let dt=0,Vt=U;dt<Vt;dt++){let zt=D[dt];lt=st[dt];let C=[];for(let M=0,z=zt.length;M<z;M++){let J=W(zt[M],lt[M],ot);Z(J.x,J.y,-ct),tt===0&&C.push(J)}tt===0&&Q.push(C)}}Rt=$i.triangulateShape(k,Q)}let Wt=Rt.length,Ot=m+_;for(let k=0;k<$;k++){let Q=d?W(b[k],At[k],Ot):b[k];y?(P.copy(I.normals[0]).multiplyScalar(Q.x),T.copy(I.binormals[0]).multiplyScalar(Q.y),L.copy(v[0]).add(P).add(T),Z(L.x,L.y,L.z)):Z(Q.x,Q.y,0)}for(let k=1;k<=h;k++)for(let Q=0;Q<$;Q++){let et=d?W(b[Q],At[Q],Ot):b[Q];y?(P.copy(I.normals[k]).multiplyScalar(et.x),T.copy(I.binormals[k]).multiplyScalar(et.y),L.copy(v[k]).add(P).add(T),Z(L.x,L.y,L.z)):Z(et.x,et.y,u/h*k)}for(let k=g-1;k>=0;k--){let Q=k/g,et=f*Math.cos(Q*Math.PI/2),tt=m*Math.sin(Q*Math.PI/2)+_;for(let ct=0,ot=H.length;ct<ot;ct++){let dt=W(H[ct],G[ct],tt);Z(dt.x,dt.y,u+et)}for(let ct=0,ot=D.length;ct<ot;ct++){let dt=D[ct];lt=st[ct];for(let Vt=0,zt=dt.length;Vt<zt;Vt++){let C=W(dt[Vt],lt[Vt],tt);y?Z(C.x,C.y+v[h-1].y,v[h-1].x+et):Z(C.x,C.y,u+et)}}}X(),j();function X(){let k=s.length/3;if(d){let Q=0,et=$*Q;for(let tt=0;tt<Wt;tt++){let ct=Rt[tt];vt(ct[2]+et,ct[1]+et,ct[0]+et)}Q=h+g*2,et=$*Q;for(let tt=0;tt<Wt;tt++){let ct=Rt[tt];vt(ct[0]+et,ct[1]+et,ct[2]+et)}}else{for(let Q=0;Q<Wt;Q++){let et=Rt[Q];vt(et[2],et[1],et[0])}for(let Q=0;Q<Wt;Q++){let et=Rt[Q];vt(et[0]+$*h,et[1]+$*h,et[2]+$*h)}}n.addGroup(k,s.length/3-k,0)}function j(){let k=s.length/3,Q=0;wt(H,Q),Q+=H.length;for(let et=0,tt=D.length;et<tt;et++){let ct=D[et];wt(ct,Q),Q+=ct.length}n.addGroup(k,s.length/3-k,1)}function wt(k,Q){let et=k.length;for(;--et>=0;){let tt=et,ct=et-1;ct<0&&(ct=k.length-1);for(let ot=0,dt=h+g*2;ot<dt;ot++){let Vt=$*ot,zt=$*(ot+1),C=Q+tt+Vt,M=Q+ct+Vt,z=Q+ct+zt,J=Q+tt+zt;Zt(C,M,z,J)}}}function Z(k,Q,et){l.push(k),l.push(Q),l.push(et)}function vt(k,Q,et){pe(k),pe(Q),pe(et);let tt=s.length/3,ct=A.generateTopUV(n,s,tt-3,tt-2,tt-1);E(ct[0]),E(ct[1]),E(ct[2])}function Zt(k,Q,et,tt){pe(k),pe(Q),pe(tt),pe(Q),pe(et),pe(tt);let ct=s.length/3,ot=A.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);E(ot[0]),E(ot[1]),E(ot[3]),E(ot[1]),E(ot[2]),E(ot[3])}function pe(k){s.push(l[k*3+0]),s.push(l[k*3+1]),s.push(l[k*3+2])}function E(k){r.push(k.x),r.push(k.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return yp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new la[s.type]().fromJSON(s)),new i(n,t.options)}},vp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new yt(r,o),new yt(a,l),new yt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new yt(o,1-l),new yt(c,1-u),new yt(d,1-m),new yt(_,1-p)]:[new yt(a,1-l),new yt(h,1-u),new yt(f,1-m),new yt(g,1-p)]}};function yp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Sn=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let A=p*d-o;for(let v=0;v<c;v++){let y=v*u-r;m.push(y,-A,0),_.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<a;A++){let v=A+c*p,y=A+c*(p+1),I=A+1+c*(p+1),T=A+1+c*p;f.push(v,y,T),f.push(y,I,T)}this.setIndex(f),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Js=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,d=new N,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let A=[],v=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let I=0;I<=e;I++){let T=I/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(T+y,1-v),A.push(c++)}h.push(A)}for(let p=0;p<n;p++)for(let A=0;A<e;A++){let v=h[p][A+1],y=h[p][A],I=h[p+1][A],T=h[p+1][A+1];(p!==0||o>0)&&f.push(v,y,T),(p!==n-1||l<Math.PI)&&f.push(y,I,T)}this.setIndex(f),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ss=class i extends Be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new N,u=new N,d=new N;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let _=m/s*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,A=(s+1)*f+m;o.push(_,g,A),o.push(g,p,A)}this.setIndex(o),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Wr=class i extends Be{constructor(t=new Br(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new yt,h=new N,u=[],d=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(f,2));function _(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),A(),p()}function g(v){h=t.getPointAt(v/e,h);let y=o.normals[v],I=o.binormals[v];for(let T=0;T<=s;T++){let P=T/s*Math.PI*2,L=Math.sin(P),S=-Math.cos(P);l.x=S*y.x+L*I.x,l.y=S*y.y+L*I.y,l.z=S*y.z+L*I.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let I=(s+1)*(v-1)+(y-1),T=(s+1)*v+(y-1),P=(s+1)*v+y,L=(s+1)*(v-1)+y;m.push(I,T,L),m.push(T,P,L)}}function A(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)c.x=v/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new la[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Xr=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ha=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ua=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Mp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var rs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fa=class extends rs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rc,endingEnd:rc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case oc:r=t,a=2*e-n;break;case ac:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case oc:o=t,l=2*n-e;break;case ac:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,A=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*_+.5*m,y=f*g-f*_;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+A*o[c+I]+v*o[l+I]+y*o[u+I];return r}},da=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},pa=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vo(e,this.TimeBufferType),this.values=Vo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vo(t.times,Array),values:Vo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case yr:e=this.InterpolantFactoryMethodDiscrete;break;case Jo:e=this.InterpolantFactoryMethodLinear;break;case Ho:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return Ho}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Mp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ho,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let _=e[u+m];if(_!==e[d+m]||_!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Jo;var Oi=class extends wn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=yr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};ma.prototype.ValueTypeName="color";var ga=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};ga.prototype.ValueTypeName="number";var _a=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)mi.slerpFlat(r,0,o,c-a,o,c,l);return r}},qr=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new _a(this.times,this.values,this.getValueSize(),t)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends wn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=yr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};xa.prototype.ValueTypeName="vector";var Wo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},va=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},af=new va,$s=class{constructor(t){this.manager=t!==void 0?t:af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};$s.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=new WeakMap,ya=class extends $s{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Wo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Os.get(o);u===void 0&&(u=[],Os.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=ks("img");function l(){h(),e&&e(this);let u=Os.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Os.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Wo.remove(`image:${t}`);let d=Os.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}Os.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Wo.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var Yr=class extends $s{constructor(t){super(t)}load(t,e,n,s){let r=new sn,o=new ya(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Zr=class extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Jr=class extends Zr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},sc=new Ee,cu=new N,hu=new N,dc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(cu),hu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hu),e.updateMatrixWorld(),sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var os=class extends Cr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pc=class extends dc{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends Zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new pc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ma=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Oc="\\[\\]\\.:\\/",bp=new RegExp("["+Oc+"]","g"),Bc="[^"+Oc+"]",Sp="[^"+Oc.replace("\\.","")+"]",wp=/((?:WC+[\/:])*)/.source.replace("WC",Bc),Tp=/(WCOD+)?/.source.replace("WCOD",Sp),Ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),Ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),Cp=new RegExp("^"+wp+Tp+Ep+Ap+"$"),Rp=["material","materials","bones","map"],mc=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bp,"")}static parseTrackName(t){let e=Cp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=mc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a1=new Float32Array(1);function zc(i,t,e,n){let s=Ip(n);switch(e){case Ac:return i*t;case Rc:return i*t/s.components*s.byteLength;case Na:return i*t/s.components*s.byteLength;case Ic:return i*t*2/s.components*s.byteLength;case Fa:return i*t*2/s.components*s.byteLength;case Cc:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case Oa:return i*t*4/s.components*s.byteLength;case jr:case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case za:case Va:return Math.max(i,16)*Math.max(t,8)/4;case Ba:case ka:return Math.max(i,8)*Math.max(t,8)/2;case Ha:case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case rl:case ol:case al:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ll:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ip(i){switch(i){case Hn:case Sc:return{byteLength:1,components:1};case Ks:case wc:case js:return{byteLength:2,components:1};case Da:case Ua:return{byteLength:2,components:4};case ki:case La:case Kn:return{byteLength:4,components:1};case Tc:case Ec:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Pf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,jp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Qp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,lm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,hm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_m=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Em=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Im=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Pm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Om=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Bm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,zm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,km=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Zm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,e0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,i0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,a0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,l0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,p0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,b0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,S0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,w0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,E0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,C0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,L0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,D0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,O0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,B0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,X0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,q0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Y0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,K0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,j0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Q0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ng=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ig=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,rg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,og=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ag=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,cg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ug=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,dg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,gg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_g=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qt={alphahash_fragment:zp,alphahash_pars_fragment:kp,alphamap_fragment:Vp,alphamap_pars_fragment:Hp,alphatest_fragment:Gp,alphatest_pars_fragment:Wp,aomap_fragment:Xp,aomap_pars_fragment:qp,batching_pars_vertex:Yp,batching_vertex:Zp,begin_vertex:Jp,beginnormal_vertex:$p,bsdfs:Kp,iridescence_fragment:jp,bumpmap_pars_fragment:Qp,clipping_planes_fragment:tm,clipping_planes_pars_fragment:em,clipping_planes_pars_vertex:nm,clipping_planes_vertex:im,color_fragment:sm,color_pars_fragment:rm,color_pars_vertex:om,color_vertex:am,common:lm,cube_uv_reflection_fragment:cm,defaultnormal_vertex:hm,displacementmap_pars_vertex:um,displacementmap_vertex:fm,emissivemap_fragment:dm,emissivemap_pars_fragment:pm,colorspace_fragment:mm,colorspace_pars_fragment:gm,envmap_fragment:_m,envmap_common_pars_fragment:xm,envmap_pars_fragment:vm,envmap_pars_vertex:ym,envmap_physical_pars_fragment:Pm,envmap_vertex:Mm,fog_vertex:bm,fog_pars_vertex:Sm,fog_fragment:wm,fog_pars_fragment:Tm,gradientmap_pars_fragment:Em,lightmap_pars_fragment:Am,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Rm,lights_pars_begin:Im,lights_toon_fragment:Lm,lights_toon_pars_fragment:Dm,lights_phong_fragment:Um,lights_phong_pars_fragment:Nm,lights_physical_fragment:Fm,lights_physical_pars_fragment:Om,lights_fragment_begin:Bm,lights_fragment_maps:zm,lights_fragment_end:km,logdepthbuf_fragment:Vm,logdepthbuf_pars_fragment:Hm,logdepthbuf_pars_vertex:Gm,logdepthbuf_vertex:Wm,map_fragment:Xm,map_pars_fragment:qm,map_particle_fragment:Ym,map_particle_pars_fragment:Zm,metalnessmap_fragment:Jm,metalnessmap_pars_fragment:$m,morphinstance_vertex:Km,morphcolor_vertex:jm,morphnormal_vertex:Qm,morphtarget_pars_vertex:t0,morphtarget_vertex:e0,normal_fragment_begin:n0,normal_fragment_maps:i0,normal_pars_fragment:s0,normal_pars_vertex:r0,normal_vertex:o0,normalmap_pars_fragment:a0,clearcoat_normal_fragment_begin:l0,clearcoat_normal_fragment_maps:c0,clearcoat_pars_fragment:h0,iridescence_pars_fragment:u0,opaque_fragment:f0,packing:d0,premultiplied_alpha_fragment:p0,project_vertex:m0,dithering_fragment:g0,dithering_pars_fragment:_0,roughnessmap_fragment:x0,roughnessmap_pars_fragment:v0,shadowmap_pars_fragment:y0,shadowmap_pars_vertex:M0,shadowmap_vertex:b0,shadowmask_pars_fragment:S0,skinbase_vertex:w0,skinning_pars_vertex:T0,skinning_vertex:E0,skinnormal_vertex:A0,specularmap_fragment:C0,specularmap_pars_fragment:R0,tonemapping_fragment:I0,tonemapping_pars_fragment:P0,transmission_fragment:L0,transmission_pars_fragment:D0,uv_pars_fragment:U0,uv_pars_vertex:N0,uv_vertex:F0,worldpos_vertex:O0,background_vert:B0,background_frag:z0,backgroundCube_vert:k0,backgroundCube_frag:V0,cube_vert:H0,cube_frag:G0,depth_vert:W0,depth_frag:X0,distanceRGBA_vert:q0,distanceRGBA_frag:Y0,equirect_vert:Z0,equirect_frag:J0,linedashed_vert:$0,linedashed_frag:K0,meshbasic_vert:j0,meshbasic_frag:Q0,meshlambert_vert:tg,meshlambert_frag:eg,meshmatcap_vert:ng,meshmatcap_frag:ig,meshnormal_vert:sg,meshnormal_frag:rg,meshphong_vert:og,meshphong_frag:ag,meshphysical_vert:lg,meshphysical_frag:cg,meshtoon_vert:hg,meshtoon_frag:ug,points_vert:fg,points_frag:dg,shadow_vert:pg,shadow_frag:mg,sprite_vert:gg,sprite_frag:_g},bt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},jn={basic:{uniforms:je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ne(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:je([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:je([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new ne(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:je([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:je([bt.points,bt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:je([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:je([bt.common,bt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:je([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:je([bt.sprite,bt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:je([bt.common,bt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:je([bt.lights,bt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};jn.physical={uniforms:je([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var fl={r:0,b:0,g:0},us=new kn,xg=new Ee;function vg(i,t,e,n,s,r,o){let a=new ne(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function _(v){let y=!1,I=m(v);I===null?p(a,l):I&&I.isColor&&(p(I,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,y){let I=m(y);I&&(I.isCubeTexture||I.mapping===$r)?(h===void 0&&(h=new fn(new _i(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:hs(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),us.copy(y.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xg.makeRotationFromEuler(us)),h.material.toneMapped=le.getTransfer(I.colorSpace)!==me,(u!==I||d!==I.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=I,d=I.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new fn(new Sn(2,2),new Vn({name:"BackgroundMaterial",uniforms:hs(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=le.getTransfer(I.colorSpace)!==me,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||d!==I.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=I,d=I.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(fl,Nc(i)),n.buffers.color.setClear(fl.r,fl.g,fl.b,y,o)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:_,addToRenderList:g,dispose:A}}function yg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,D,x,R,U){let H=!1,W=u(R,x,D);r!==W&&(r=W,c(r.object)),H=f(b,R,x,U),H&&m(b,R,x,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,y(b,D,x,R),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,D,x){let R=x.wireframe===!0,U=n[b.id];U===void 0&&(U={},n[b.id]=U);let H=U[D.id];H===void 0&&(H={},U[D.id]=H);let W=H[R];return W===void 0&&(W=d(l()),H[R]=W),W}function d(b){let D=[],x=[],R=[];for(let U=0;U<e;U++)D[U]=0,x[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:x,attributeDivisors:R,object:b,attributes:{},index:null}}function f(b,D,x,R){let U=r.attributes,H=D.attributes,W=0,$=x.getAttributes();for(let V in $)if($[V].location>=0){let st=U[V],lt=H[V];if(lt===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(lt=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(lt=b.instanceColor)),st===void 0||st.attribute!==lt||lt&&st.data!==lt.data)return!0;W++}return r.attributesNum!==W||r.index!==R}function m(b,D,x,R){let U={},H=D.attributes,W=0,$=x.getAttributes();for(let V in $)if($[V].location>=0){let st=H[V];st===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(st=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(st=b.instanceColor));let lt={};lt.attribute=st,st&&st.data&&(lt.data=st.data),U[V]=lt,W++}r.attributes=U,r.attributesNum=W,r.index=R}function _(){let b=r.newAttributes;for(let D=0,x=b.length;D<x;D++)b[D]=0}function g(b){p(b,0)}function p(b,D){let x=r.newAttributes,R=r.enabledAttributes,U=r.attributeDivisors;x[b]=1,R[b]===0&&(i.enableVertexAttribArray(b),R[b]=1),U[b]!==D&&(i.vertexAttribDivisor(b,D),U[b]=D)}function A(){let b=r.newAttributes,D=r.enabledAttributes;for(let x=0,R=D.length;x<R;x++)D[x]!==b[x]&&(i.disableVertexAttribArray(x),D[x]=0)}function v(b,D,x,R,U,H,W){W===!0?i.vertexAttribIPointer(b,D,x,U,H):i.vertexAttribPointer(b,D,x,R,U,H)}function y(b,D,x,R){_();let U=R.attributes,H=x.getAttributes(),W=D.defaultAttributeValues;for(let $ in H){let V=H[$];if(V.location>=0){let G=U[$];if(G===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(G=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(G=b.instanceColor)),G!==void 0){let st=G.normalized,lt=G.itemSize,At=t.get(G);if(At===void 0)continue;let Rt=At.buffer,Wt=At.type,Ot=At.bytesPerElement,X=Wt===i.INT||Wt===i.UNSIGNED_INT||G.gpuType===La;if(G.isInterleavedBufferAttribute){let j=G.data,wt=j.stride,Z=G.offset;if(j.isInstancedInterleavedBuffer){for(let vt=0;vt<V.locationSize;vt++)p(V.location+vt,j.meshPerAttribute);b.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let vt=0;vt<V.locationSize;vt++)g(V.location+vt);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let vt=0;vt<V.locationSize;vt++)v(V.location+vt,lt/V.locationSize,Wt,st,wt*Ot,(Z+lt/V.locationSize*vt)*Ot,X)}else{if(G.isInstancedBufferAttribute){for(let j=0;j<V.locationSize;j++)p(V.location+j,G.meshPerAttribute);b.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let j=0;j<V.locationSize;j++)g(V.location+j);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let j=0;j<V.locationSize;j++)v(V.location+j,lt/V.locationSize,Wt,st,lt*Ot,lt/V.locationSize*j*Ot,X)}}else if(W!==void 0){let st=W[$];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(V.location,st);break;case 3:i.vertexAttrib3fv(V.location,st);break;case 4:i.vertexAttrib4fv(V.location,st);break;default:i.vertexAttrib1fv(V.location,st)}}}}A()}function I(){L();for(let b in n){let D=n[b];for(let x in D){let R=D[x];for(let U in R)h(R[U].object),delete R[U];delete D[x]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let D=n[b.id];for(let x in D){let R=D[x];for(let U in R)h(R[U].object),delete R[U];delete D[x]}delete n[b.id]}function P(b){for(let D in n){let x=n[D];if(x[b.id]===void 0)continue;let R=x[b.id];for(let U in R)h(R[U].object),delete R[U];delete x[b.id]}}function L(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:g,disableUnusedAttributes:A}}function Mg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function bg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==In&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let L=P===js&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Hn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Kn&&!L)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:A,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:I,maxSamples:T}}function Sg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Zn,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let A=r?0:n,v=A*4,y=p.clippingState||null;l.value=y,y=h(m,d,v,f);for(let I=0;I!==v;++I)y[I]=e[I];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=f+_*4,A=d.matrixWorldInverse;a.getNormalMatrix(A),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=f;v!==_;++v,y+=4)o.copy(u[v]).applyMatrix4(A,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function wg(i){let t=new WeakMap;function e(o,a){return a===Ra?o.mapping=ls:a===Ia&&(o.mapping=cs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ra||a===Ia)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ea(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ir=4,lf=[.125,.215,.35,.446,.526,.582],ps=20,kc=new os,cf=new ne,Vc=null,Hc=0,Gc=0,Wc=!1,ds=(1+Math.sqrt(5))/2,nr=1/ds,hf=[new N(-ds,nr,0),new N(ds,nr,0),new N(-nr,0,ds),new N(nr,0,ds),new N(0,ds,-nr),new N(0,ds,nr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Tg=new N,ml=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Tg}=r;Vc=this._renderer.getRenderTarget(),Hc=this._renderer.getActiveCubeFace(),Gc=this._renderer.getActiveMipmapLevel(),Wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vc,Hc,Gc),this._renderer.xr.enabled=Wc,t.scissorTest=!1,dl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vc=this._renderer.getRenderTarget(),Hc=this._renderer.getActiveCubeFace(),Gc=this._renderer.getActiveMipmapLevel(),Wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:js,format:In,colorSpace:Qi,depthBuffer:!1},s=uf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Eg(r)),this._blurMaterial=Ag(r,t,e)}return s}_compileMaterial(t){let e=new fn(this._lodPlanes[0],t);this._renderer.compile(e,kc)}_sceneToCubeUV(t,e,n,s,r){let l=new un(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(cf),u.toneMapping=vi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new qe({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),g=new fn(new _i,_),p=!1,A=t.background;A?A.isColor&&(_.color.copy(A),t.background=null,p=!0):(_.color.copy(cf),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let I=this._cubeSize;dl(s,y*I,v>2?I:0,I,I),u.setRenderTarget(s),p&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=A}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ls||t.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=df()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ff());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new fn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;dl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,kc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=hf[(s-r-1)%hf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new fn(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ps-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):ps;g>ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ps}`);let p=[],A=0;for(let P=0;P<ps;++P){let L=P/_,S=Math.exp(-L*L/2);p.push(S),P===0?A+=S:P<g&&(A+=2*S)}for(let P=0;P<p.length;P++)p[P]=p[P]/A;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;let y=this._sizeLods[s],I=3*y*(s>v-ir?s-v+ir:0),T=4*(this._cubeSize-y);dl(e,I,T,3*y,2*y),l.setRenderTarget(e),l.render(u,kc)}};function Eg(i){let t=[],e=[],n=[],s=i,r=i-ir+1+lf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ir?l=lf[o-i+ir-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,A=new Float32Array(_*m*f),v=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let T=0;T<f;T++){let P=T%3*2/3-1,L=T>2?0:-1,S=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];A.set(S,_*m*T),v.set(d,g*m*T);let b=[T,T,T,T,T,T];y.set(b,p*m*T)}let I=new Be;I.setAttribute("position",new nn(A,_)),I.setAttribute("uv",new nn(v,g)),I.setAttribute("faceIndex",new nn(y,p)),t.push(I),s>ir&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function uf(i,t,e){let n=new Jn(i,t,e);return n.texture.mapping=$r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ag(i,t,e){let n=new Float32Array(ps),s=new N(0,1,0);return new Vn({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function ff(){return new Vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function df(){return new Vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function th(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Cg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ra||l===Ia,h=l===ls||l===cs;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ml(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ml(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Rg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Vs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ig(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,m=u.attributes.position,_=0;if(f!==null){let A=f.array;_=f.version;for(let v=0,y=A.length;v<y;v+=3){let I=A[v+0],T=A[v+1],P=A[v+2];d.push(I,T,T,P,P,I)}}else if(m!==void 0){let A=m.array;_=m.version;for(let v=0,y=A.length/3-1;v<y;v+=3){let I=v+0,T=v+1,P=v+2;d.push(I,T,T,P,P,I)}}else return;let g=new(Uc(d)?Ar:Er)(d,1);g.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Pg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,_){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,m);let p=0;for(let A=0;A<m;A++)p+=f[A]*_[A];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Lg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Dg(i,t,e){let n=new WeakMap,s=new Pe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),_===!0&&(v=3);let y=a.attributes.position.count*v,I=1;y>t.maxTextureSize&&(I=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*I*4*u),P=new Sr(T,y,I,u);P.type=Kn,P.needsUpdate=!0;let L=v*4;for(let b=0;b<u;b++){let D=g[b],x=p[b],R=A[b],U=y*I*4*b;for(let H=0;H<D.count;H++){let W=H*L;f===!0&&(s.fromBufferAttribute(D,H),T[U+W+0]=s.x,T[U+W+1]=s.y,T[U+W+2]=s.z,T[U+W+3]=0),m===!0&&(s.fromBufferAttribute(x,H),T[U+W+4]=s.x,T[U+W+5]=s.y,T[U+W+6]=s.z,T[U+W+7]=0),_===!0&&(s.fromBufferAttribute(R,H),T[U+W+8]=s.x,T[U+W+9]=s.y,T[U+W+10]=s.z,T[U+W+11]=R.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new yt(y,I)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ug(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Lf=new sn,pf=new Lr(1,1),Df=new Sr,Uf=new Qo,Nf=new Rr,mf=[],gf=[],_f=new Float32Array(16),xf=new Float32Array(9),vf=new Float32Array(4);function rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=mf[s];if(r===void 0&&(r=new Float32Array(s),mf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _l(i,t){let e=gf[t];e===void 0&&(e=new Int32Array(t),gf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ng(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;vf.set(n),i.uniformMatrix2fv(this.addr,!1,vf),ke(e,n)}}function kg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;xf.set(n),i.uniformMatrix3fv(this.addr,!1,xf),ke(e,n)}}function Vg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;_f.set(n),i.uniformMatrix4fv(this.addr,!1,_f),ke(e,n)}}function Hg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function $g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(pf.compareFunction=Lc,r=pf):r=Lf,e.setTexture2D(t||r,s)}function Kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Uf,s)}function jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Nf,s)}function Qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Df,s)}function t_(i){switch(i){case 5126:return Ng;case 35664:return Fg;case 35665:return Og;case 35666:return Bg;case 35674:return zg;case 35675:return kg;case 35676:return Vg;case 5124:case 35670:return Hg;case 35667:case 35671:return Gg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return qg;case 36294:return Yg;case 36295:return Zg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Qg}}function e_(i,t){i.uniform1fv(this.addr,t)}function n_(i,t){let e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function i_(i,t){let e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function s_(i,t){let e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function r_(i,t){let e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function o_(i,t){let e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function a_(i,t){let e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function l_(i,t){i.uniform1iv(this.addr,t)}function c_(i,t){i.uniform2iv(this.addr,t)}function h_(i,t){i.uniform3iv(this.addr,t)}function u_(i,t){i.uniform4iv(this.addr,t)}function f_(i,t){i.uniform1uiv(this.addr,t)}function d_(i,t){i.uniform2uiv(this.addr,t)}function p_(i,t){i.uniform3uiv(this.addr,t)}function m_(i,t){i.uniform4uiv(this.addr,t)}function g_(i,t,e){let n=this.cache,s=t.length,r=_l(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Lf,r[o])}function __(i,t,e){let n=this.cache,s=t.length,r=_l(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Uf,r[o])}function x_(i,t,e){let n=this.cache,s=t.length,r=_l(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Nf,r[o])}function v_(i,t,e){let n=this.cache,s=t.length,r=_l(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Df,r[o])}function y_(i){switch(i){case 5126:return e_;case 35664:return n_;case 35665:return i_;case 35666:return s_;case 35674:return r_;case 35675:return o_;case 35676:return a_;case 5124:case 35670:return l_;case 35667:case 35671:return c_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return f_;case 36294:return d_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return v_}}var qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=t_(e.type)}},Yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=y_(e.type)}},Zc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Xc=/(\w+)(\])?(\[|\.)?/g;function yf(i,t){i.seq.push(t),i.map[t.id]=t}function M_(i,t,e){let n=i.name,s=n.length;for(Xc.lastIndex=0;;){let r=Xc.exec(n),o=Xc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){yf(e,c===void 0?new qc(a,i,t):new Yc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Zc(a),yf(e,u)),e=u}}}var sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);M_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Mf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var b_=37297,S_=0;function w_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var bf=new Kt;function T_(i){le._getMatrix(bf,le.workingColorSpace,i);let t=`mat3( ${bf.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Mr:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+w_(i.getShaderSource(t),a)}else return r}function E_(i,t){let e=T_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function A_(i,t){let e;switch(t){case Uu:e="Linear";break;case Nu:e="Reinhard";break;case Fu:e="Cineon";break;case Ou:e="ACESFilmic";break;case zu:e="AgX";break;case ku:e="Neutral";break;case Bu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pl=new N;function C_(){le.getLuminanceCoefficients(pl);let i=pl.x.toFixed(4),t=pl.y.toFixed(4),e=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function I_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function P_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function no(i){return i!==""}function wf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var L_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jc(i){return i.replace(L_,U_)}var D_=new Map;function U_(i,t){let e=Qt[t];if(e===void 0){let n=D_.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Jc(e)}var N_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ef(i){return i.replace(N_,F_)}function F_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Af(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function O_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_c?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===du?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$n&&(t="SHADOWMAP_TYPE_VSM"),t}function B_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ls:case cs:t="ENVMAP_TYPE_CUBE";break;case $r:t="ENVMAP_TYPE_CUBE_UV";break}return t}function z_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===cs&&(t="ENVMAP_MODE_REFRACTION"),t}function k_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Mc:t="ENVMAP_BLENDING_MULTIPLY";break;case Lu:t="ENVMAP_BLENDING_MIX";break;case Du:t="ENVMAP_BLENDING_ADD";break}return t}function V_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function H_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=O_(e),c=B_(e),h=z_(e),u=k_(e),d=V_(e),f=R_(e),m=I_(r),_=s.createProgram(),g,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(no).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(no).join(`
`),p.length>0&&(p+=`
`)):(g=[Af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),p=[Af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==vi?A_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,E_("linearToOutputTexel",e.outputColorSpace),C_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(no).join(`
`)),o=Jc(o),o=wf(o,e),o=Tf(o,e),a=Jc(a),a=wf(a,e),a=Tf(a,e),o=Ef(o),a=Ef(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=A+g+o,y=A+p+a,I=Mf(s,s.VERTEX_SHADER,v),T=Mf(s,s.FRAGMENT_SHADER,y);s.attachShader(_,I),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(D){if(i.debug.checkShaderErrors){let x=s.getProgramInfoLog(_)||"",R=s.getShaderInfoLog(I)||"",U=s.getShaderInfoLog(T)||"",H=x.trim(),W=R.trim(),$=U.trim(),V=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,I,T);else{let st=Sf(s,I,"vertex"),lt=Sf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+st+`
`+lt)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(W===""||$==="")&&(G=!1);G&&(D.diagnostics={runnable:V,programLog:H,vertexShader:{log:W,prefix:g},fragmentShader:{log:$,prefix:p}})}s.deleteShader(I),s.deleteShader(T),L=new sr(s,_),S=P_(s,_)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,b_)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=T,this}var G_=0,$c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kc(t),e.set(t,n)),n}},Kc=class{constructor(t){this.id=G_++,this.code=t,this.usedTimes=0}};function W_(i,t,e,n,s,r,o){let a=new Tr,l=new $c,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,b,D,x,R){let U=x.fog,H=R.geometry,W=S.isMeshStandardMaterial?x.environment:null,$=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),V=$&&$.mapping===$r?$.image.height:null,G=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let st=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,lt=st!==void 0?st.length:0,At=0;H.morphAttributes.position!==void 0&&(At=1),H.morphAttributes.normal!==void 0&&(At=2),H.morphAttributes.color!==void 0&&(At=3);let Rt,Wt,Ot,X;if(G){let de=jn[G];Rt=de.vertexShader,Wt=de.fragmentShader}else Rt=S.vertexShader,Wt=S.fragmentShader,l.update(S),Ot=l.getVertexShaderID(S),X=l.getFragmentShaderID(S);let j=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Z=R.isInstancedMesh===!0,vt=R.isBatchedMesh===!0,Zt=!!S.map,pe=!!S.matcap,E=!!$,k=!!S.aoMap,Q=!!S.lightMap,et=!!S.bumpMap,tt=!!S.normalMap,ct=!!S.displacementMap,ot=!!S.emissiveMap,dt=!!S.metalnessMap,Vt=!!S.roughnessMap,zt=S.anisotropy>0,C=S.clearcoat>0,M=S.dispersion>0,z=S.iridescence>0,J=S.sheen>0,rt=S.transmission>0,K=zt&&!!S.anisotropyMap,Nt=C&&!!S.clearcoatMap,gt=C&&!!S.clearcoatNormalMap,Lt=C&&!!S.clearcoatRoughnessMap,Dt=z&&!!S.iridescenceMap,ht=z&&!!S.iridescenceThicknessMap,Et=J&&!!S.sheenColorMap,Xt=J&&!!S.sheenRoughnessMap,Ft=!!S.specularMap,St=!!S.specularColorMap,jt=!!S.specularIntensityMap,F=rt&&!!S.transmissionMap,pt=rt&&!!S.thicknessMap,_t=!!S.gradientMap,It=!!S.alphaMap,ut=S.alphaTest>0,it=!!S.alphaHash,Ut=!!S.extensions,$t=vi;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&($t=i.toneMapping);let ye={shaderID:G,shaderType:S.type,shaderName:S.name,vertexShader:Rt,fragmentShader:Wt,defines:S.defines,customVertexShaderID:Ot,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:vt,batchingColor:vt&&R._colorsTexture!==null,instancing:Z,instancingColor:Z&&R.instanceColor!==null,instancingMorph:Z&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Qi,alphaToCoverage:!!S.alphaToCoverage,map:Zt,matcap:pe,envMap:E,envMapMode:E&&$.mapping,envMapCubeUVHeight:V,aoMap:k,lightMap:Q,bumpMap:et,normalMap:tt,displacementMap:d&&ct,emissiveMap:ot,normalMapObjectSpace:tt&&S.normalMapType===Wu,normalMapTangentSpace:tt&&S.normalMapType===Pc,metalnessMap:dt,roughnessMap:Vt,anisotropy:zt,anisotropyMap:K,clearcoat:C,clearcoatMap:Nt,clearcoatNormalMap:gt,clearcoatRoughnessMap:Lt,dispersion:M,iridescence:z,iridescenceMap:Dt,iridescenceThicknessMap:ht,sheen:J,sheenColorMap:Et,sheenRoughnessMap:Xt,specularMap:Ft,specularColorMap:St,specularIntensityMap:jt,transmission:rt,transmissionMap:F,thicknessMap:pt,gradientMap:_t,opaque:S.transparent===!1&&S.blending===Ki&&S.alphaToCoverage===!1,alphaMap:It,alphaTest:ut,alphaHash:it,combine:S.combine,mapUv:Zt&&_(S.map.channel),aoMapUv:k&&_(S.aoMap.channel),lightMapUv:Q&&_(S.lightMap.channel),bumpMapUv:et&&_(S.bumpMap.channel),normalMapUv:tt&&_(S.normalMap.channel),displacementMapUv:ct&&_(S.displacementMap.channel),emissiveMapUv:ot&&_(S.emissiveMap.channel),metalnessMapUv:dt&&_(S.metalnessMap.channel),roughnessMapUv:Vt&&_(S.roughnessMap.channel),anisotropyMapUv:K&&_(S.anisotropyMap.channel),clearcoatMapUv:Nt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:gt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&_(S.sheenRoughnessMap.channel),specularMapUv:Ft&&_(S.specularMap.channel),specularColorMapUv:St&&_(S.specularColorMap.channel),specularIntensityMapUv:jt&&_(S.specularIntensityMap.channel),transmissionMapUv:F&&_(S.transmissionMap.channel),thicknessMapUv:pt&&_(S.thicknessMap.channel),alphaMapUv:It&&_(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(tt||zt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!H.attributes.uv&&(Zt||It),fog:!!U,useFog:S.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:R.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:At,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:$t,decodeVideoTexture:Zt&&S.map.isVideoTexture===!0&&le.getTransfer(S.map.colorSpace)===me,decodeVideoTextureEmissive:ot&&S.emissiveMap.isVideoTexture===!0&&le.getTransfer(S.emissiveMap.colorSpace)===me,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ke,flipSided:S.side===rn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ut&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&S.extensions.multiDraw===!0||vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ye.vertexUv1s=c.has(1),ye.vertexUv2s=c.has(2),ye.vertexUv3s=c.has(3),c.clear(),ye}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)b.push(D),b.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(A(b,S),v(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function A(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function v(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let b=m[S.type],D;if(b){let x=jn[b];D=ef.clone(x.uniforms)}else D=S.uniforms;return D}function I(S,b){let D;for(let x=0,R=h.length;x<R;x++){let U=h[x];if(U.cacheKey===b){D=U,++D.usedTimes;break}}return D===void 0&&(D=new H_(i,b,S,r),h.push(D)),D}function T(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function P(S){l.remove(S)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:I,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:L}}function X_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function q_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Cf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,m,_,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function a(u,d,f,m,_,g){let p=o(u,d,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,m,_,g){let p=o(u,d,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||q_),n.length>1&&n.sort(d||Cf),s.length>1&&s.sort(d||Cf)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Y_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Rf,i.set(n,[o])):s>=r.length?(o=new Rf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Z_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new ne};break;case"SpotLight":e={position:new N,direction:new N,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function J_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $_=0;function K_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function j_(i){let t=new Z_,e=J_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new Ee,o=new Ee;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,A=0,v=0,y=0,I=0,T=0,P=0;c.sort(K_);for(let S=0,b=c.length;S<b;S++){let D=c[S],x=D.color,R=D.intensity,U=D.distance,H=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=x.r*R,u+=x.g*R,d+=x.b*R;else if(D.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(D.sh.coefficients[W],R);P++}else if(D.isDirectionalLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,V=e.get(D);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=D.shadow.matrix,A++}n.directional[f]=W,f++}else if(D.isSpotLight){let W=t.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(x).multiplyScalar(R),W.distance=U,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[_]=W;let $=D.shadow;if(D.map&&(n.spotLightMap[I]=D.map,I++,$.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[_]=$.matrix,D.castShadow){let V=e.get(D);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=H,y++}_++}else if(D.isRectAreaLight){let W=t.get(D);W.color.copy(x).multiplyScalar(R),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=W,g++}else if(D.isPointLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){let $=D.shadow,V=e.get(D);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=D.shadow.matrix,v++}n.point[m]=W,m++}else if(D.isHemisphereLight){let W=t.get(D);W.skyColor.copy(D.color).multiplyScalar(R),W.groundColor.copy(D.groundColor).multiplyScalar(R),n.hemi[p]=W,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==f||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==A||L.numPointShadows!==v||L.numSpotShadows!==y||L.numSpotMaps!==I||L.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+I-T,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,L.directionalLength=f,L.pointLength=m,L.spotLength=_,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=A,L.numPointShadows=v,L.numSpotShadows=y,L.numSpotMaps=I,L.numLightProbes=P,n.version=$_++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0,g=h.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){let v=c[p];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(v.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function If(i){let t=new j_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Q_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new If(i),t.set(s,[a])):r>=o.length?(a=new If(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ex=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function nx(i,t,e){let n=new Ws,s=new yt,r=new yt,o=new Pe,a=new ha({depthPacking:Gu}),l=new ua,c={},h=e.maxTextureSize,u={[di]:rn,[rn]:di,[Ke]:Ke},d=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:tx,fragmentShader:ex}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Be;m.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new fn(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_c;let p=this.type;this.render=function(T,P,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),x=i.state;x.setBlending(xi),x.buffers.depth.getReversed()===!0?x.buffers.color.setClear(0,0,0,0):x.buffers.color.setClear(1,1,1,1),x.buffers.depth.setTest(!0),x.setScissorTest(!1);let R=p!==$n&&this.type===$n,U=p===$n&&this.type!==$n;for(let H=0,W=T.length;H<W;H++){let $=T[H],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let G=V.getFrameExtents();if(s.multiply(G),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,V.mapSize.y=r.y)),V.map===null||R===!0||U===!0){let lt=this.type!==$n?{minFilter:Rn,magFilter:Rn}:{};V.map!==null&&V.map.dispose(),V.map=new Jn(s.x,s.y,lt),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let st=V.getViewportCount();for(let lt=0;lt<st;lt++){let At=V.getViewport(lt);o.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),x.viewport(o),V.updateMatrices($,lt),n=V.getFrustum(),y(P,L,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===$n&&A(V,L),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,b,D)};function A(T,P){let L=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Jn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(P,null,L,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(P,null,L,f,_,null)}function v(T,P,L,S){let b=null,D=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)b=D;else if(b=L.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let x=b.uuid,R=P.uuid,U=c[x];U===void 0&&(U={},c[x]=U);let H=U[R];H===void 0&&(H=b.clone(),U[R]=H,P.addEventListener("dispose",I)),b=H}if(b.visible=P.visible,b.wireframe=P.wireframe,S===$n?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:u[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let x=i.properties.get(b);x.light=L}return b}function y(T,P,L,S,b){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===$n)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let R=t.update(T),U=T.material;if(Array.isArray(U)){let H=R.groups;for(let W=0,$=H.length;W<$;W++){let V=H[W],G=U[V.materialIndex];if(G&&G.visible){let st=v(T,G,S,b);T.onBeforeShadow(i,T,P,L,R,st,V),i.renderBufferDirect(L,null,R,st,T,V),T.onAfterShadow(i,T,P,L,R,st,V)}}}else if(U.visible){let H=v(T,U,S,b);T.onBeforeShadow(i,T,P,L,R,H,null),i.renderBufferDirect(L,null,R,H,T,null),T.onAfterShadow(i,T,P,L,R,H,null)}}let x=T.children;for(let R=0,U=x.length;R<U;R++)y(x[R],P,L,S,b)}function I(T){T.target.removeEventListener("dispose",I);for(let L in c){let S=c[L],b=T.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var ix={[ba]:Sa,[wa]:Aa,[Ta]:Ca,[ji]:Ea,[Sa]:ba,[Aa]:wa,[Ca]:Ta,[Ea]:ji};function sx(i,t){function e(){let F=!1,pt=new Pe,_t=null,It=new Pe(0,0,0,0);return{setMask:function(ut){_t!==ut&&!F&&(i.colorMask(ut,ut,ut,ut),_t=ut)},setLocked:function(ut){F=ut},setClear:function(ut,it,Ut,$t,ye){ye===!0&&(ut*=$t,it*=$t,Ut*=$t),pt.set(ut,it,Ut,$t),It.equals(pt)===!1&&(i.clearColor(ut,it,Ut,$t),It.copy(pt))},reset:function(){F=!1,_t=null,It.set(-1,0,0,0)}}}function n(){let F=!1,pt=!1,_t=null,It=null,ut=null;return{setReversed:function(it){if(pt!==it){let Ut=t.get("EXT_clip_control");it?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),pt=it;let $t=ut;ut=null,this.setClear($t)}},getReversed:function(){return pt},setTest:function(it){it?j(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(it){_t!==it&&!F&&(i.depthMask(it),_t=it)},setFunc:function(it){if(pt&&(it=ix[it]),It!==it){switch(it){case ba:i.depthFunc(i.NEVER);break;case Sa:i.depthFunc(i.ALWAYS);break;case wa:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case Ea:i.depthFunc(i.GEQUAL);break;case Aa:i.depthFunc(i.GREATER);break;case Ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=it}},setLocked:function(it){F=it},setClear:function(it){ut!==it&&(pt&&(it=1-it),i.clearDepth(it),ut=it)},reset:function(){F=!1,_t=null,It=null,ut=null,pt=!1}}}function s(){let F=!1,pt=null,_t=null,It=null,ut=null,it=null,Ut=null,$t=null,ye=null;return{setTest:function(de){F||(de?j(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(de){pt!==de&&!F&&(i.stencilMask(de),pt=de)},setFunc:function(de,si,Yn){(_t!==de||It!==si||ut!==Yn)&&(i.stencilFunc(de,si,Yn),_t=de,It=si,ut=Yn)},setOp:function(de,si,Yn){(it!==de||Ut!==si||$t!==Yn)&&(i.stencilOp(de,si,Yn),it=de,Ut=si,$t=Yn)},setLocked:function(de){F=de},setClear:function(de){ye!==de&&(i.clearStencil(de),ye=de)},reset:function(){F=!1,pt=null,_t=null,It=null,ut=null,it=null,Ut=null,$t=null,ye=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,A=null,v=null,y=null,I=null,T=null,P=new ne(0,0,0),L=0,S=!1,b=null,D=null,x=null,R=null,U=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,$=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=$>=2);let G=null,st={},lt=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),Rt=new Pe().fromArray(lt),Wt=new Pe().fromArray(At);function Ot(F,pt,_t,It){let ut=new Uint8Array(4),it=i.createTexture();i.bindTexture(F,it),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<_t;Ut++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(pt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return it}let X={};X[i.TEXTURE_2D]=Ot(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(ji),et(!1),tt(gc),j(i.CULL_FACE),k(xi);function j(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function wt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Z(F,pt){return u[F]!==pt?(i.bindFramebuffer(F,pt),u[F]=pt,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pt),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function vt(F,pt){let _t=f,It=!1;if(F){_t=d.get(pt),_t===void 0&&(_t=[],d.set(pt,_t));let ut=F.textures;if(_t.length!==ut.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let it=0,Ut=ut.length;it<Ut;it++)_t[it]=i.COLOR_ATTACHMENT0+it;_t.length=ut.length,It=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,It=!0);It&&i.drawBuffers(_t)}function Zt(F){return m!==F?(i.useProgram(F),m=F,!0):!1}let pe={[Ui]:i.FUNC_ADD,[mu]:i.FUNC_SUBTRACT,[gu]:i.FUNC_REVERSE_SUBTRACT};pe[_u]=i.MIN,pe[xu]=i.MAX;let E={[vu]:i.ZERO,[yu]:i.ONE,[Mu]:i.SRC_COLOR,[Xo]:i.SRC_ALPHA,[Au]:i.SRC_ALPHA_SATURATE,[Tu]:i.DST_COLOR,[Su]:i.DST_ALPHA,[bu]:i.ONE_MINUS_SRC_COLOR,[qo]:i.ONE_MINUS_SRC_ALPHA,[Eu]:i.ONE_MINUS_DST_COLOR,[wu]:i.ONE_MINUS_DST_ALPHA,[Cu]:i.CONSTANT_COLOR,[Ru]:i.ONE_MINUS_CONSTANT_COLOR,[Iu]:i.CONSTANT_ALPHA,[Pu]:i.ONE_MINUS_CONSTANT_ALPHA};function k(F,pt,_t,It,ut,it,Ut,$t,ye,de){if(F===xi){_===!0&&(wt(i.BLEND),_=!1);return}if(_===!1&&(j(i.BLEND),_=!0),F!==pu){if(F!==g||de!==S){if((p!==Ui||y!==Ui)&&(i.blendEquation(i.FUNC_ADD),p=Ui,y=Ui),de)switch(F){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xc:i.blendFunc(i.ONE,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}A=null,v=null,I=null,T=null,P.set(0,0,0),L=0,g=F,S=de}return}ut=ut||pt,it=it||_t,Ut=Ut||It,(pt!==p||ut!==y)&&(i.blendEquationSeparate(pe[pt],pe[ut]),p=pt,y=ut),(_t!==A||It!==v||it!==I||Ut!==T)&&(i.blendFuncSeparate(E[_t],E[It],E[it],E[Ut]),A=_t,v=It,I=it,T=Ut),($t.equals(P)===!1||ye!==L)&&(i.blendColor($t.r,$t.g,$t.b,ye),P.copy($t),L=ye),g=F,S=!1}function Q(F,pt){F.side===Ke?wt(i.CULL_FACE):j(i.CULL_FACE);let _t=F.side===rn;pt&&(_t=!_t),et(_t),F.blending===Ki&&F.transparent===!1?k(xi):k(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let It=F.stencilWrite;a.setTest(It),It&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ot(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(F){b!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),b=F)}function tt(F){F!==uu?(j(i.CULL_FACE),F!==D&&(F===gc?i.cullFace(i.BACK):F===fu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),D=F}function ct(F){F!==x&&(W&&i.lineWidth(F),x=F)}function ot(F,pt,_t){F?(j(i.POLYGON_OFFSET_FILL),(R!==pt||U!==_t)&&(i.polygonOffset(pt,_t),R=pt,U=_t)):wt(i.POLYGON_OFFSET_FILL)}function dt(F){F?j(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function Vt(F){F===void 0&&(F=i.TEXTURE0+H-1),G!==F&&(i.activeTexture(F),G=F)}function zt(F,pt,_t){_t===void 0&&(G===null?_t=i.TEXTURE0+H-1:_t=G);let It=st[_t];It===void 0&&(It={type:void 0,texture:void 0},st[_t]=It),(It.type!==F||It.texture!==pt)&&(G!==_t&&(i.activeTexture(_t),G=_t),i.bindTexture(F,pt||X[F]),It.type=F,It.texture=pt)}function C(){let F=st[G];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ht(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(F){Rt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Rt.copy(F))}function Xt(F){Wt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Wt.copy(F))}function Ft(F,pt){let _t=c.get(pt);_t===void 0&&(_t=new WeakMap,c.set(pt,_t));let It=_t.get(F);It===void 0&&(It=i.getUniformBlockIndex(pt,F.name),_t.set(F,It))}function St(F,pt){let It=c.get(pt).get(F);l.get(pt)!==It&&(i.uniformBlockBinding(pt,It,F.__bindingPointIndex),l.set(pt,It))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,st={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,A=null,v=null,y=null,I=null,T=null,P=new ne(0,0,0),L=0,S=!1,b=null,D=null,x=null,R=null,U=null,Rt.set(0,0,i.canvas.width,i.canvas.height),Wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:wt,bindFramebuffer:Z,drawBuffers:vt,useProgram:Zt,setBlending:k,setMaterial:Q,setFlipSided:et,setCullFace:tt,setLineWidth:ct,setPolygonOffset:ot,setScissorTest:dt,activeTexture:Vt,bindTexture:zt,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:z,texImage2D:Dt,texImage3D:ht,updateUBOMapping:Ft,uniformBlockBinding:St,texStorage2D:gt,texStorage3D:Lt,texSubImage2D:J,texSubImage3D:rt,compressedTexSubImage2D:K,compressedTexSubImage3D:Nt,scissor:Et,viewport:Xt,reset:jt}}function rx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,M){return f?new OffscreenCanvas(C,M):ks("canvas")}function _(C,M,z){let J=1,rt=zt(C);if((rt.width>z||rt.height>z)&&(J=z/Math.max(rt.width,rt.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let K=Math.floor(J*rt.width),Nt=Math.floor(J*rt.height);u===void 0&&(u=m(K,Nt));let gt=M?m(K,Nt):u;return gt.width=K,gt.height=Nt,gt.getContext("2d").drawImage(C,0,0,K,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+K+"x"+Nt+")."),gt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,M,z,J,rt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=M;if(M===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8)),M===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),M===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8)),M===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),M===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),M===i.RGBA){let Nt=rt?Mr:le.getTransfer(J);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=Nt===me?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(C,M){let z;return C?M===null||M===ki||M===Qs?z=i.DEPTH24_STENCIL8:M===Kn?z=i.DEPTH32F_STENCIL8:M===Ks&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ki||M===Qs?z=i.DEPTH_COMPONENT24:M===Kn?z=i.DEPTH_COMPONENT32F:M===Ks&&(z=i.DEPTH_COMPONENT16),z}function I(C,M){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Rn&&C.minFilter!==zn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function T(C){let M=C.target;M.removeEventListener("dispose",T),L(M),M.isVideoTexture&&h.delete(M)}function P(C){let M=C.target;M.removeEventListener("dispose",P),b(M)}function L(C){let M=n.get(C);if(M.__webglInit===void 0)return;let z=C.source,J=d.get(z);if(J){let rt=J[M.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(C),Object.keys(J).length===0&&d.delete(z)}n.remove(C)}function S(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let z=C.source,J=d.get(z);delete J[M.__cacheKey],o.memory.textures--}function b(C){let M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let rt=0;rt<M.__webglFramebuffer[J].length;rt++)i.deleteFramebuffer(M.__webglFramebuffer[J][rt]);else i.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)i.deleteFramebuffer(M.__webglFramebuffer[J]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let z=C.textures;for(let J=0,rt=z.length;J<rt;J++){let K=n.get(z[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(z[J])}n.remove(C)}let D=0;function x(){D=0}function R(){let C=D;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function U(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function H(C,M){let z=n.get(C);if(C.isVideoTexture&&dt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,C,M);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+M)}function W(C,M){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){X(z,C,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+M)}function $(C,M){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){X(z,C,M);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+M)}function V(C,M){let z=n.get(C);if(C.version>0&&z.__version!==C.version){j(z,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+M)}let G={[Yo]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[Zo]:i.MIRRORED_REPEAT},st={[Rn]:i.NEAREST,[Vu]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},lt={[Xu]:i.NEVER,[Ku]:i.ALWAYS,[qu]:i.LESS,[Lc]:i.LEQUAL,[Yu]:i.EQUAL,[$u]:i.GEQUAL,[Zu]:i.GREATER,[Ju]:i.NOTEQUAL};function At(C,M){if(M.type===Kn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===zn||M.magFilter===Pa||M.magFilter===Kr||M.magFilter===zi||M.minFilter===zn||M.minFilter===Pa||M.minFilter===Kr||M.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,G[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,G[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,G[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,st[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,st[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,lt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Rn||M.minFilter!==Kr&&M.minFilter!==zi||M.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Rt(C,M){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",T));let J=M.source,rt=d.get(J);rt===void 0&&(rt={},d.set(J,rt));let K=U(M);if(K!==C.__cacheKey){rt[K]===void 0&&(rt[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),rt[K].usedTimes++;let Nt=rt[C.__cacheKey];Nt!==void 0&&(rt[C.__cacheKey].usedTimes--,Nt.usedTimes===0&&S(M)),C.__cacheKey=K,C.__webglTexture=rt[K].texture}return z}function Wt(C,M,z){return Math.floor(Math.floor(C/z)/M)}function Ot(C,M,z,J){let K=C.updateRanges;if(K.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,z,J,M.data);else{K.sort((ht,Et)=>ht.start-Et.start);let Nt=0;for(let ht=1;ht<K.length;ht++){let Et=K[Nt],Xt=K[ht],Ft=Et.start+Et.count,St=Wt(Xt.start,M.width,4),jt=Wt(Et.start,M.width,4);Xt.start<=Ft+1&&St===jt&&Wt(Xt.start+Xt.count-1,M.width,4)===St?Et.count=Math.max(Et.count,Xt.start+Xt.count-Et.start):(++Nt,K[Nt]=Xt)}K.length=Nt+1;let gt=i.getParameter(i.UNPACK_ROW_LENGTH),Lt=i.getParameter(i.UNPACK_SKIP_PIXELS),Dt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let ht=0,Et=K.length;ht<Et;ht++){let Xt=K[ht],Ft=Math.floor(Xt.start/4),St=Math.ceil(Xt.count/4),jt=Ft%M.width,F=Math.floor(Ft/M.width),pt=St,_t=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,jt,F,pt,_t,z,J,M.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,gt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function X(C,M,z){let J=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=i.TEXTURE_3D);let rt=Rt(C,M),K=M.source;e.bindTexture(J,C.__webglTexture,i.TEXTURE0+z);let Nt=n.get(K);if(K.version!==Nt.__version||rt===!0){e.activeTexture(i.TEXTURE0+z);let gt=le.getPrimaries(le.workingColorSpace),Lt=M.colorSpace===yi?null:le.getPrimaries(M.colorSpace),Dt=M.colorSpace===yi||gt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let ht=_(M.image,!1,s.maxTextureSize);ht=Vt(M,ht);let Et=r.convert(M.format,M.colorSpace),Xt=r.convert(M.type),Ft=v(M.internalFormat,Et,Xt,M.colorSpace,M.isVideoTexture);At(J,M);let St,jt=M.mipmaps,F=M.isVideoTexture!==!0,pt=Nt.__version===void 0||rt===!0,_t=K.dataReady,It=I(M,ht);if(M.isDepthTexture)Ft=y(M.format===tr,M.type),pt&&(F?e.texStorage2D(i.TEXTURE_2D,1,Ft,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Ft,ht.width,ht.height,0,Et,Xt,null));else if(M.isDataTexture)if(jt.length>0){F&&pt&&e.texStorage2D(i.TEXTURE_2D,It,Ft,jt[0].width,jt[0].height);for(let ut=0,it=jt.length;ut<it;ut++)St=jt[ut],F?_t&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,St.width,St.height,Et,Xt,St.data):e.texImage2D(i.TEXTURE_2D,ut,Ft,St.width,St.height,0,Et,Xt,St.data);M.generateMipmaps=!1}else F?(pt&&e.texStorage2D(i.TEXTURE_2D,It,Ft,ht.width,ht.height),_t&&Ot(M,ht,Et,Xt)):e.texImage2D(i.TEXTURE_2D,0,Ft,ht.width,ht.height,0,Et,Xt,ht.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){F&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Ft,jt[0].width,jt[0].height,ht.depth);for(let ut=0,it=jt.length;ut<it;ut++)if(St=jt[ut],M.format!==In)if(Et!==null)if(F){if(_t)if(M.layerUpdates.size>0){let Ut=zc(St.width,St.height,M.format,M.type);for(let $t of M.layerUpdates){let ye=St.data.subarray($t*Ut/St.data.BYTES_PER_ELEMENT,($t+1)*Ut/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,$t,St.width,St.height,1,Et,ye)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,St.width,St.height,ht.depth,Et,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,Ft,St.width,St.height,ht.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,St.width,St.height,ht.depth,Et,Xt,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,Ft,St.width,St.height,ht.depth,0,Et,Xt,St.data)}else{F&&pt&&e.texStorage2D(i.TEXTURE_2D,It,Ft,jt[0].width,jt[0].height);for(let ut=0,it=jt.length;ut<it;ut++)St=jt[ut],M.format!==In?Et!==null?F?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,St.width,St.height,Et,St.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,Ft,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?_t&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,St.width,St.height,Et,Xt,St.data):e.texImage2D(i.TEXTURE_2D,ut,Ft,St.width,St.height,0,Et,Xt,St.data)}else if(M.isDataArrayTexture)if(F){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Ft,ht.width,ht.height,ht.depth),_t)if(M.layerUpdates.size>0){let ut=zc(ht.width,ht.height,M.format,M.type);for(let it of M.layerUpdates){let Ut=ht.data.subarray(it*ut/ht.data.BYTES_PER_ELEMENT,(it+1)*ut/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ht.width,ht.height,1,Et,Xt,Ut)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Et,Xt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,ht.width,ht.height,ht.depth,0,Et,Xt,ht.data);else if(M.isData3DTexture)F?(pt&&e.texStorage3D(i.TEXTURE_3D,It,Ft,ht.width,ht.height,ht.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Et,Xt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,ht.width,ht.height,ht.depth,0,Et,Xt,ht.data);else if(M.isFramebufferTexture){if(pt)if(F)e.texStorage2D(i.TEXTURE_2D,It,Ft,ht.width,ht.height);else{let ut=ht.width,it=ht.height;for(let Ut=0;Ut<It;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,Ft,ut,it,0,Et,Xt,null),ut>>=1,it>>=1}}else if(jt.length>0){if(F&&pt){let ut=zt(jt[0]);e.texStorage2D(i.TEXTURE_2D,It,Ft,ut.width,ut.height)}for(let ut=0,it=jt.length;ut<it;ut++)St=jt[ut],F?_t&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Et,Xt,St):e.texImage2D(i.TEXTURE_2D,ut,Ft,Et,Xt,St);M.generateMipmaps=!1}else if(F){if(pt){let ut=zt(ht);e.texStorage2D(i.TEXTURE_2D,It,Ft,ut.width,ut.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Xt,ht)}else e.texImage2D(i.TEXTURE_2D,0,Ft,Et,Xt,ht);g(M)&&p(J),Nt.__version=K.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function j(C,M,z){if(M.image.length!==6)return;let J=Rt(C,M),rt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);let K=n.get(rt);if(rt.version!==K.__version||J===!0){e.activeTexture(i.TEXTURE0+z);let Nt=le.getPrimaries(le.workingColorSpace),gt=M.colorSpace===yi?null:le.getPrimaries(M.colorSpace),Lt=M.colorSpace===yi||Nt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Dt=M.isCompressedTexture||M.image[0].isCompressedTexture,ht=M.image[0]&&M.image[0].isDataTexture,Et=[];for(let it=0;it<6;it++)!Dt&&!ht?Et[it]=_(M.image[it],!0,s.maxCubemapSize):Et[it]=ht?M.image[it].image:M.image[it],Et[it]=Vt(M,Et[it]);let Xt=Et[0],Ft=r.convert(M.format,M.colorSpace),St=r.convert(M.type),jt=v(M.internalFormat,Ft,St,M.colorSpace),F=M.isVideoTexture!==!0,pt=K.__version===void 0||J===!0,_t=rt.dataReady,It=I(M,Xt);At(i.TEXTURE_CUBE_MAP,M);let ut;if(Dt){F&&pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,jt,Xt.width,Xt.height);for(let it=0;it<6;it++){ut=Et[it].mipmaps;for(let Ut=0;Ut<ut.length;Ut++){let $t=ut[Ut];M.format!==In?Ft!==null?F?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,0,0,$t.width,$t.height,Ft,$t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,jt,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,0,0,$t.width,$t.height,Ft,St,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,jt,$t.width,$t.height,0,Ft,St,$t.data)}}}else{if(ut=M.mipmaps,F&&pt){ut.length>0&&It++;let it=zt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,jt,it.width,it.height)}for(let it=0;it<6;it++)if(ht){F?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Et[it].width,Et[it].height,Ft,St,Et[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,jt,Et[it].width,Et[it].height,0,Ft,St,Et[it].data);for(let Ut=0;Ut<ut.length;Ut++){let ye=ut[Ut].image[it].image;F?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,0,0,ye.width,ye.height,Ft,St,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,jt,ye.width,ye.height,0,Ft,St,ye.data)}}else{F?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ft,St,Et[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,jt,Ft,St,Et[it]);for(let Ut=0;Ut<ut.length;Ut++){let $t=ut[Ut];F?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,0,0,Ft,St,$t.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,jt,Ft,St,$t.image[it])}}}g(M)&&p(i.TEXTURE_CUBE_MAP),K.__version=rt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function wt(C,M,z,J,rt,K){let Nt=r.convert(z.format,z.colorSpace),gt=r.convert(z.type),Lt=v(z.internalFormat,Nt,gt,z.colorSpace),Dt=n.get(M),ht=n.get(z);if(ht.__renderTarget=M,!Dt.__hasExternalTextures){let Et=Math.max(1,M.width>>K),Xt=Math.max(1,M.height>>K);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,K,Lt,Et,Xt,M.depth,0,Nt,gt,null):e.texImage2D(rt,K,Lt,Et,Xt,0,Nt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ot(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,rt,ht.__webglTexture,0,ct(M)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,rt,ht.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(C,M,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let J=M.depthTexture,rt=J&&J.isDepthTexture?J.type:null,K=y(M.stencilBuffer,rt),Nt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=ct(M);ot(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,K,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,C)}else{let J=M.textures;for(let rt=0;rt<J.length;rt++){let K=J[rt],Nt=r.convert(K.format,K.colorSpace),gt=r.convert(K.type),Lt=v(K.internalFormat,Nt,gt,K.colorSpace),Dt=ct(M);z&&ot(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,Lt,M.width,M.height):ot(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,Lt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(M.depthTexture);J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),H(M.depthTexture,0);let rt=J.__webglTexture,K=ct(M);if(M.depthTexture.format===zs)ot(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(M.depthTexture.format===tr)ot(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Zt(C){let M=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let J=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){let rt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",rt)};J.addEventListener("dispose",rt),M.__depthDisposeCallback=rt}M.__boundDepthTexture=J}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let J=C.texture.mipmaps;J&&J.length>0?vt(M.__webglFramebuffer[0],C):vt(M.__webglFramebuffer,C)}else if(z){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=i.createRenderbuffer(),Z(M.__webglDepthbuffer[J],C,!1);else{let rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,K)}}else{let J=C.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Z(M.__webglDepthbuffer,C,!1);else{let rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,K)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(C,M,z){let J=n.get(C);M!==void 0&&wt(J.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Zt(C)}function E(C){let M=C.texture,z=n.get(C),J=n.get(M);C.addEventListener("dispose",P);let rt=C.textures,K=C.isWebGLCubeRenderTarget===!0,Nt=rt.length>1;if(Nt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=M.version,o.memory.textures++),K){z.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[gt]=[];for(let Lt=0;Lt<M.mipmaps.length;Lt++)z.__webglFramebuffer[gt][Lt]=i.createFramebuffer()}else z.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let gt=0;gt<M.mipmaps.length;gt++)z.__webglFramebuffer[gt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let gt=0,Lt=rt.length;gt<Lt;gt++){let Dt=n.get(rt[gt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ot(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let gt=0;gt<rt.length;gt++){let Lt=rt[gt];z.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[gt]);let Dt=r.convert(Lt.format,Lt.colorSpace),ht=r.convert(Lt.type),Et=v(Lt.internalFormat,Dt,ht,Lt.colorSpace,C.isXRRenderTarget===!0),Xt=ct(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Et,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,z.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),At(i.TEXTURE_CUBE_MAP,M);for(let gt=0;gt<6;gt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Lt=0;Lt<M.mipmaps.length;Lt++)wt(z.__webglFramebuffer[gt][Lt],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Lt);else wt(z.__webglFramebuffer[gt],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let gt=0,Lt=rt.length;gt<Lt;gt++){let Dt=rt[gt],ht=n.get(Dt),Et=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Et=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,ht.__webglTexture),At(Et,Dt),wt(z.__webglFramebuffer,C,Dt,i.COLOR_ATTACHMENT0+gt,Et,0),g(Dt)&&p(Et)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(gt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,J.__webglTexture),At(gt,M),M.mipmaps&&M.mipmaps.length>0)for(let Lt=0;Lt<M.mipmaps.length;Lt++)wt(z.__webglFramebuffer[Lt],C,M,i.COLOR_ATTACHMENT0,gt,Lt);else wt(z.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,gt,0);g(M)&&p(gt),e.unbindTexture()}C.depthBuffer&&Zt(C)}function k(C){let M=C.textures;for(let z=0,J=M.length;z<J;z++){let rt=M[z];if(g(rt)){let K=A(C),Nt=n.get(rt).__webglTexture;e.bindTexture(K,Nt),p(K),e.unbindTexture()}}}let Q=[],et=[];function tt(C){if(C.samples>0){if(ot(C)===!1){let M=C.textures,z=C.width,J=C.height,rt=i.COLOR_BUFFER_BIT,K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(C),gt=M.length>1;if(gt)for(let Dt=0;Dt<M.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);let Lt=C.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Dt=0;Dt<M.length;Dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);let ht=n.get(M[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ht,0)}i.blitFramebuffer(0,0,z,J,0,0,z,J,rt,i.NEAREST),l===!0&&(Q.length=0,et.length=0,Q.push(i.COLOR_ATTACHMENT0+Dt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Q.push(K),et.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,et)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Dt=0;Dt<M.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);let ht=n.get(M[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ct(C){return Math.min(s.maxSamples,C.samples)}function ot(C){let M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function dt(C){let M=o.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Vt(C,M){let z=C.colorSpace,J=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Qi&&z!==yi&&(le.getTransfer(z)===me?(J!==In||rt!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}function zt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=x,this.setTexture2D=H,this.setTexture2DArray=W,this.setTexture3D=$,this.setTextureCube=V,this.rebindTextures=pe,this.setupRenderTarget=E,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=ot}function ox(i,t){function e(n,s=yi){let r,o=le.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===Da)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ua)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sc)return i.BYTE;if(n===wc)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===La)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===js)return i.HALF_FLOAT;if(n===Ac)return i.ALPHA;if(n===Cc)return i.RGB;if(n===In)return i.RGBA;if(n===zs)return i.DEPTH_COMPONENT;if(n===tr)return i.DEPTH_STENCIL;if(n===Rc)return i.RED;if(n===Na)return i.RED_INTEGER;if(n===Ic)return i.RG;if(n===Fa)return i.RG_INTEGER;if(n===Oa)return i.RGBA_INTEGER;if(n===jr||n===Qr||n===to||n===eo)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===za||n===ka||n===Va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ha||n===Ga||n===Wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ha||n===Ga)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===ja||n===Qa||n===tl||n===el||n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ya)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Za)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$a)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ka)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ja)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===el)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===il)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rl||n===ol||n===al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rl)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ll||n===cl||n===hl||n===ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Dr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Vn({vertexShader:ax,fragmentShader:lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fn(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qc=class extends pi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new jc,p={},A=e.getContextAttributes(),v=null,y=null,I=[],T=[],P=new yt,L=null,S=new un;S.viewport=new Pe;let b=new un;b.viewport=new Pe;let D=[S,b],x=new Ma,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=I[X];return j===void 0&&(j=new Gs,I[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=I[X];return j===void 0&&(j=new Gs,I[X]=j),j.getGripSpace()},this.getHand=function(X){let j=I[X];return j===void 0&&(j=new Gs,I[X]=j),j.getHandSpace()};function H(X){let j=T.indexOf(X.inputSource);if(j===-1)return;let wt=I[j];wt!==void 0&&(wt.update(X.inputSource,X.frame,c||o),wt.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",$);for(let X=0;X<I.length;X++){let j=T[X];j!==null&&(T[X]=null,I[X].disconnect(j))}R=null,U=null,g.reset();for(let X in p)delete p[X];t.setRenderTarget(v),f=null,d=null,u=null,s=null,y=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",W),s.addEventListener("inputsourceschange",$),A.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Z=null,vt=null;A.depth&&(vt=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=A.stencil?tr:zs,Z=A.stencil?Qs:ki);let Zt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Zt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Jn(d.textureWidth,d.textureHeight,{format:In,type:Hn,depthTexture:new Lr(d.textureWidth,d.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let wt={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Jn(f.framebufferWidth,f.framebufferHeight,{format:In,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(X){for(let j=0;j<X.removed.length;j++){let wt=X.removed[j],Z=T.indexOf(wt);Z>=0&&(T[Z]=null,I[Z].disconnect(wt))}for(let j=0;j<X.added.length;j++){let wt=X.added[j],Z=T.indexOf(wt);if(Z===-1){for(let Zt=0;Zt<I.length;Zt++)if(Zt>=T.length){T.push(wt),Z=Zt;break}else if(T[Zt]===null){T[Zt]=wt,Z=Zt;break}if(Z===-1)break}let vt=I[Z];vt&&vt.connect(wt)}}let V=new N,G=new N;function st(X,j,wt){V.setFromMatrixPosition(j.matrixWorld),G.setFromMatrixPosition(wt.matrixWorld);let Z=V.distanceTo(G),vt=j.projectionMatrix.elements,Zt=wt.projectionMatrix.elements,pe=vt[14]/(vt[10]-1),E=vt[14]/(vt[10]+1),k=(vt[9]+1)/vt[5],Q=(vt[9]-1)/vt[5],et=(vt[8]-1)/vt[0],tt=(Zt[8]+1)/Zt[0],ct=pe*et,ot=pe*tt,dt=Z/(-et+tt),Vt=dt*-et;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Vt),X.translateZ(dt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),vt[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let zt=pe+dt,C=E+dt,M=ct-Vt,z=ot+(Z-Vt),J=k*E/C*zt,rt=Q*E/C*zt;X.projectionMatrix.makePerspective(M,z,J,rt,zt,C),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function lt(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let j=X.near,wt=X.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),x.near=b.near=S.near=j,x.far=b.far=S.far=wt,(R!==x.near||U!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,U=x.far),x.layers.mask=X.layers.mask|6,S.layers.mask=x.layers.mask&3,b.layers.mask=x.layers.mask&5;let Z=X.parent,vt=x.cameras;lt(x,Z);for(let Zt=0;Zt<vt.length;Zt++)lt(vt[Zt],Z);vt.length===2?st(x,S,b):x.projectionMatrix.copy(S.projectionMatrix),At(X,x,Z)};function At(X,j,wt){wt===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(wt.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=$o*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(x)},this.getCameraTexture=function(X){return p[X]};let Rt=null;function Wt(X,j){if(h=j.getViewerPose(c||o),m=j,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Z=!1;wt.length!==x.cameras.length&&(x.cameras.length=0,Z=!0);for(let E=0;E<wt.length;E++){let k=wt[E],Q=null;if(f!==null)Q=f.getViewport(k);else{let tt=u.getViewSubImage(d,k);Q=tt.viewport,E===0&&(t.setRenderTargetTextures(y,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(y))}let et=D[E];et===void 0&&(et=new un,et.layers.enable(E),et.viewport=new Pe,D[E]=et),et.matrix.fromArray(k.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(k.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Q.x,Q.y,Q.width,Q.height),E===0&&(x.matrix.copy(et.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),Z===!0&&x.cameras.push(et)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let E=u.getDepthInformation(wt[0]);E&&E.isValid&&E.texture&&g.init(E,s.renderState)}if(vt&&vt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let E=0;E<wt.length;E++){let k=wt[E].camera;if(k){let Q=p[k];Q||(Q=new Dr,p[k]=Q);let et=u.getCameraImage(k);Q.sourceTexture=et}}}}for(let wt=0;wt<I.length;wt++){let Z=T[wt],vt=I[wt];Z!==null&&vt!==void 0&&vt.update(Z,j,c||o)}Rt&&Rt(X,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),m=null}let Ot=new Pf;Ot.setAnimationLoop(Wt),this.setAnimationLoop=function(X){Rt=X},this.dispose=function(){}}},fs=new kn,cx=new Ee;function hx(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Nc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,A,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,A,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let A=t.get(p),v=A.envMap,y=A.envMapRotation;v&&(g.envMap.value=v,fs.copy(y),fs.x*=-1,fs.y*=-1,fs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),g.envMapRotation.value.setFromMatrix4(cx.makeRotationFromEuler(fs)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,A,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*A,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,A){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let A=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ux(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,v){let y=v.program;n.uniformBlockBinding(A,y)}function c(A,v){let y=s[A.id];y===void 0&&(m(A),y=h(A),s[A.id]=y,A.addEventListener("dispose",g));let I=v.program;n.updateUBOMapping(A,I);let T=t.render.frame;r[A.id]!==T&&(d(A),r[A.id]=T)}function h(A){let v=u();A.__bindingPointIndex=v;let y=i.createBuffer(),I=A.__size,T=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,I,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let v=s[A.id],y=A.uniforms,I=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,P=y.length;T<P;T++){let L=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,b=L.length;S<b;S++){let D=L[S];if(f(D,T,S,I)===!0){let x=D.__offset,R=Array.isArray(D.value)?D.value:[D.value],U=0;for(let H=0;H<R.length;H++){let W=R[H],$=_(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,x+U,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,U),U+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,x,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(A,v,y,I){let T=A.value,P=v+"_"+y;if(I[P]===void 0)return typeof T=="number"||typeof T=="boolean"?I[P]=T:I[P]=T.clone(),!0;{let L=I[P];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return I[P]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function m(A){let v=A.uniforms,y=0,I=16;for(let P=0,L=v.length;P<L;P++){let S=Array.isArray(v[P])?v[P]:[v[P]];for(let b=0,D=S.length;b<D;b++){let x=S[b],R=Array.isArray(x.value)?x.value:[x.value];for(let U=0,H=R.length;U<H;U++){let W=R[U],$=_(W),V=y%I,G=V%$.boundary,st=V+G;y+=G,st!==0&&I-st<$.storage&&(y+=I-st),x.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),x.__offset=y,y+=$.storage}}}let T=y%I;return T>0&&(y+=I-T),A.__size=y,A.__cache={},this}function _(A){let v={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(v.boundary=4,v.storage=4):A.isVector2?(v.boundary=8,v.storage=8):A.isVector3||A.isColor?(v.boundary=16,v.storage=12):A.isVector4?(v.boundary=16,v.storage=16):A.isMatrix3?(v.boundary=48,v.storage=48):A.isMatrix4?(v.boundary=64,v.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),v}function g(A){let v=A.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var gl=class{constructor(t={}){let{canvas:e=ju(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,A=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,I=!1;this._outputColorSpace=He;let T=0,P=0,L=null,S=-1,b=null,D=new Pe,x=new Pe,R=null,U=new ne(0),H=0,W=e.width,$=e.height,V=1,G=null,st=null,lt=new Pe(0,0,W,$),At=new Pe(0,0,W,$),Rt=!1,Wt=new Ws,Ot=!1,X=!1,j=new Ee,wt=new N,Z=new Pe,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function pe(){return L===null?V:1}let E=n;function k(w,O){return e.getContext(w,O)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",ut,!1),E===null){let O="webgl2";if(E=k(O,w),E===null)throw k(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Q,et,tt,ct,ot,dt,Vt,zt,C,M,z,J,rt,K,Nt,gt,Lt,Dt,ht,Et,Xt,Ft,St,jt;function F(){Q=new Rg(E),Q.init(),Ft=new ox(E,Q),et=new bg(E,Q,t,Ft),tt=new sx(E,Q),et.reversedDepthBuffer&&d&&tt.buffers.depth.setReversed(!0),ct=new Lg(E),ot=new X_,dt=new rx(E,Q,tt,ot,et,Ft,ct),Vt=new wg(y),zt=new Cg(y),C=new Bp(E),St=new yg(E,C),M=new Ig(E,C,ct,St),z=new Ug(E,M,C,ct),ht=new Dg(E,et,dt),gt=new Sg(ot),J=new W_(y,Vt,zt,Q,et,St,gt),rt=new hx(y,ot),K=new Y_,Nt=new Q_(Q),Dt=new vg(y,Vt,zt,tt,z,f,l),Lt=new nx(y,z,et),jt=new ux(E,ct,et,tt),Et=new Mg(E,Q,ct),Xt=new Pg(E,Q,ct),ct.programs=J.programs,y.capabilities=et,y.extensions=Q,y.properties=ot,y.renderLists=K,y.shadowMap=Lt,y.state=tt,y.info=ct}F();let pt=new Qc(y,E);this.xr=pt,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let w=Q.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Q.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(w){w!==void 0&&(V=w,this.setSize(W,$,!1))},this.getSize=function(w){return w.set(W,$)},this.setSize=function(w,O,q=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,$=O,e.width=Math.floor(w*V),e.height=Math.floor(O*V),q===!0&&(e.style.width=w+"px",e.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(W*V,$*V).floor()},this.setDrawingBufferSize=function(w,O,q){W=w,$=O,V=q,e.width=Math.floor(w*q),e.height=Math.floor(O*q),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(lt)},this.setViewport=function(w,O,q,Y){w.isVector4?lt.set(w.x,w.y,w.z,w.w):lt.set(w,O,q,Y),tt.viewport(D.copy(lt).multiplyScalar(V).round())},this.getScissor=function(w){return w.copy(At)},this.setScissor=function(w,O,q,Y){w.isVector4?At.set(w.x,w.y,w.z,w.w):At.set(w,O,q,Y),tt.scissor(x.copy(At).multiplyScalar(V).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(w){tt.setScissorTest(Rt=w)},this.setOpaqueSort=function(w){G=w},this.setTransparentSort=function(w){st=w},this.getClearColor=function(w){return w.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,q=!0){let Y=0;if(w){let B=!1;if(L!==null){let ft=L.texture.format;B=ft===Oa||ft===Fa||ft===Na}if(B){let ft=L.texture.type,Tt=ft===Hn||ft===ki||ft===Ks||ft===Qs||ft===Da||ft===Ua,Pt=Dt.getClearColor(),Ct=Dt.getClearAlpha(),Ht=Pt.r,qt=Pt.g,Bt=Pt.b;Tt?(m[0]=Ht,m[1]=qt,m[2]=Bt,m[3]=Ct,E.clearBufferuiv(E.COLOR,0,m)):(_[0]=Ht,_[1]=qt,_[2]=Bt,_[3]=Ct,E.clearBufferiv(E.COLOR,0,_))}else Y|=E.COLOR_BUFFER_BIT}O&&(Y|=E.DEPTH_BUFFER_BIT),q&&(Y|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Dt.dispose(),K.dispose(),Nt.dispose(),ot.dispose(),Vt.dispose(),zt.dispose(),z.dispose(),St.dispose(),jt.dispose(),J.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Yn),pt.removeEventListener("sessionend",Ah),Gi.stop()};function _t(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=ct.autoReset,O=Lt.enabled,q=Lt.autoUpdate,Y=Lt.needsUpdate,B=Lt.type;F(),ct.autoReset=w,Lt.enabled=O,Lt.autoUpdate=q,Lt.needsUpdate=Y,Lt.type=B}function ut(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function it(w){let O=w.target;O.removeEventListener("dispose",it),Ut(O)}function Ut(w){$t(w),ot.remove(w)}function $t(w){let O=ot.get(w).programs;O!==void 0&&(O.forEach(function(q){J.releaseProgram(q)}),w.isShaderMaterial&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,q,Y,B,ft){O===null&&(O=vt);let Tt=B.isMesh&&B.matrixWorld.determinant()<0,Pt=vd(w,O,q,Y,B);tt.setMaterial(Y,Tt);let Ct=q.index,Ht=1;if(Y.wireframe===!0){if(Ct=M.getWireframeAttribute(q),Ct===void 0)return;Ht=2}let qt=q.drawRange,Bt=q.attributes.position,se=qt.start*Ht,xe=(qt.start+qt.count)*Ht;ft!==null&&(se=Math.max(se,ft.start*Ht),xe=Math.min(xe,(ft.start+ft.count)*Ht)),Ct!==null?(se=Math.max(se,0),xe=Math.min(xe,Ct.count)):Bt!=null&&(se=Math.max(se,0),xe=Math.min(xe,Bt.count));let Le=xe-se;if(Le<0||Le===1/0)return;St.setup(B,Y,Pt,q,Ct);let we,ve=Et;if(Ct!==null&&(we=C.get(Ct),ve=Xt,ve.setIndex(we)),B.isMesh)Y.wireframe===!0?(tt.setLineWidth(Y.wireframeLinewidth*pe()),ve.setMode(E.LINES)):ve.setMode(E.TRIANGLES);else if(B.isLine){let kt=Y.linewidth;kt===void 0&&(kt=1),tt.setLineWidth(kt*pe()),B.isLineSegments?ve.setMode(E.LINES):B.isLineLoop?ve.setMode(E.LINE_LOOP):ve.setMode(E.LINE_STRIP)}else B.isPoints?ve.setMode(E.POINTS):B.isSprite&&ve.setMode(E.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))ve.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let kt=B._multiDrawStarts,Ce=B._multiDrawCounts,fe=B._multiDrawCount,_n=Ct?C.get(Ct).bytesPerElement:1,ws=ot.get(Y).currentProgram.getUniforms();for(let xn=0;xn<fe;xn++)ws.setValue(E,"_gl_DrawID",xn),ve.render(kt[xn]/_n,Ce[xn])}else if(B.isInstancedMesh)ve.renderInstances(se,Le,B.count);else if(q.isInstancedBufferGeometry){let kt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ce=Math.min(q.instanceCount,kt);ve.renderInstances(se,Le,Ce)}else ve.render(se,Le)};function ye(w,O,q){w.transparent===!0&&w.side===Ke&&w.forceSinglePass===!1?(w.side=rn,w.needsUpdate=!0,po(w,O,q),w.side=di,w.needsUpdate=!0,po(w,O,q),w.side=Ke):po(w,O,q)}this.compile=function(w,O,q=null){q===null&&(q=w),p=Nt.get(q),p.init(O),v.push(p),q.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),w!==q&&w.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let Y=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ft=B.material;if(ft)if(Array.isArray(ft))for(let Tt=0;Tt<ft.length;Tt++){let Pt=ft[Tt];ye(Pt,q,B),Y.add(Pt)}else ye(ft,q,B),Y.add(ft)}),p=v.pop(),Y},this.compileAsync=function(w,O,q=null){let Y=this.compile(w,O,q);return new Promise(B=>{function ft(){if(Y.forEach(function(Tt){ot.get(Tt).currentProgram.isReady()&&Y.delete(Tt)}),Y.size===0){B(w);return}setTimeout(ft,10)}Q.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let de=null;function si(w){de&&de(w)}function Yn(){Gi.stop()}function Ah(){Gi.start()}let Gi=new Pf;Gi.setAnimationLoop(si),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(w){de=w,pt.setAnimationLoop(w),w===null?Gi.stop():Gi.start()},pt.addEventListener("sessionstart",Yn),pt.addEventListener("sessionend",Ah),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(O),O=pt.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,O,L),p=Nt.get(w,v.length),p.init(O),v.push(p),j.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Wt.setFromProjectionMatrix(j,Bn,O.reversedDepth),X=this.localClippingEnabled,Ot=gt.init(this.clippingPlanes,X),g=K.get(w,A.length),g.init(),A.push(g),pt.enabled===!0&&pt.isPresenting===!0){let ft=y.xr.getDepthSensingMesh();ft!==null&&Rl(ft,O,-1/0,y.sortObjects)}Rl(w,O,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(G,st),Zt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Zt&&Dt.addToRenderList(g,w),this.info.render.frame++,Ot===!0&&gt.beginShadows();let q=p.state.shadowsArray;Lt.render(q,w,O),Ot===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,B=g.transmissive;if(p.setupLights(),O.isArrayCamera){let ft=O.cameras;if(B.length>0)for(let Tt=0,Pt=ft.length;Tt<Pt;Tt++){let Ct=ft[Tt];Rh(Y,B,w,Ct)}Zt&&Dt.render(w);for(let Tt=0,Pt=ft.length;Tt<Pt;Tt++){let Ct=ft[Tt];Ch(g,w,Ct,Ct.viewport)}}else B.length>0&&Rh(Y,B,w,O),Zt&&Dt.render(w),Ch(g,w,O);L!==null&&P===0&&(dt.updateMultisampleRenderTarget(L),dt.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(y,w,O),St.resetDefaultState(),S=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],Ot===!0&&gt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?g=A[A.length-1]:g=null};function Rl(w,O,q,Y){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Wt.intersectsSprite(w)){Y&&Z.setFromMatrixPosition(w.matrixWorld).applyMatrix4(j);let Tt=z.update(w),Pt=w.material;Pt.visible&&g.push(w,Tt,Pt,q,Z.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Wt.intersectsObject(w))){let Tt=z.update(w),Pt=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Z.copy(w.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Z.copy(Tt.boundingSphere.center)),Z.applyMatrix4(w.matrixWorld).applyMatrix4(j)),Array.isArray(Pt)){let Ct=Tt.groups;for(let Ht=0,qt=Ct.length;Ht<qt;Ht++){let Bt=Ct[Ht],se=Pt[Bt.materialIndex];se&&se.visible&&g.push(w,Tt,se,q,Z.z,Bt)}}else Pt.visible&&g.push(w,Tt,Pt,q,Z.z,null)}}let ft=w.children;for(let Tt=0,Pt=ft.length;Tt<Pt;Tt++)Rl(ft[Tt],O,q,Y)}function Ch(w,O,q,Y){let B=w.opaque,ft=w.transmissive,Tt=w.transparent;p.setupLightsView(q),Ot===!0&&gt.setGlobalState(y.clippingPlanes,q),Y&&tt.viewport(D.copy(Y)),B.length>0&&fo(B,O,q),ft.length>0&&fo(ft,O,q),Tt.length>0&&fo(Tt,O,q),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Rh(w,O,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Jn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?js:Hn,minFilter:zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let ft=p.state.transmissionRenderTarget[Y.id],Tt=Y.viewport||D;ft.setSize(Tt.z*y.transmissionResolutionScale,Tt.w*y.transmissionResolutionScale);let Pt=y.getRenderTarget(),Ct=y.getActiveCubeFace(),Ht=y.getActiveMipmapLevel();y.setRenderTarget(ft),y.getClearColor(U),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),Zt&&Dt.render(q);let qt=y.toneMapping;y.toneMapping=vi;let Bt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),Ot===!0&&gt.setGlobalState(y.clippingPlanes,Y),fo(w,q,Y),dt.updateMultisampleRenderTarget(ft),dt.updateRenderTargetMipmap(ft),Q.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let xe=0,Le=O.length;xe<Le;xe++){let we=O[xe],ve=we.object,kt=we.geometry,Ce=we.material,fe=we.group;if(Ce.side===Ke&&ve.layers.test(Y.layers)){let _n=Ce.side;Ce.side=rn,Ce.needsUpdate=!0,Ih(ve,q,Y,kt,Ce,fe),Ce.side=_n,Ce.needsUpdate=!0,se=!0}}se===!0&&(dt.updateMultisampleRenderTarget(ft),dt.updateRenderTargetMipmap(ft))}y.setRenderTarget(Pt,Ct,Ht),y.setClearColor(U,H),Bt!==void 0&&(Y.viewport=Bt),y.toneMapping=qt}function fo(w,O,q){let Y=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ft=w.length;B<ft;B++){let Tt=w[B],Pt=Tt.object,Ct=Tt.geometry,Ht=Tt.group,qt=Tt.material;qt.allowOverride===!0&&Y!==null&&(qt=Y),Pt.layers.test(q.layers)&&Ih(Pt,O,q,Ct,qt,Ht)}}function Ih(w,O,q,Y,B,ft){w.onBeforeRender(y,O,q,Y,B,ft),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(y,O,q,Y,w,ft),B.transparent===!0&&B.side===Ke&&B.forceSinglePass===!1?(B.side=rn,B.needsUpdate=!0,y.renderBufferDirect(q,O,Y,B,w,ft),B.side=di,B.needsUpdate=!0,y.renderBufferDirect(q,O,Y,B,w,ft),B.side=Ke):y.renderBufferDirect(q,O,Y,B,w,ft),w.onAfterRender(y,O,q,Y,B,ft)}function po(w,O,q){O.isScene!==!0&&(O=vt);let Y=ot.get(w),B=p.state.lights,ft=p.state.shadowsArray,Tt=B.state.version,Pt=J.getParameters(w,B.state,ft,O,q),Ct=J.getProgramCacheKey(Pt),Ht=Y.programs;Y.environment=w.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(w.isMeshStandardMaterial?zt:Vt).get(w.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Ht===void 0&&(w.addEventListener("dispose",it),Ht=new Map,Y.programs=Ht);let qt=Ht.get(Ct);if(qt!==void 0){if(Y.currentProgram===qt&&Y.lightsStateVersion===Tt)return Lh(w,Pt),qt}else Pt.uniforms=J.getUniforms(w),w.onBeforeCompile(Pt,y),qt=J.acquireProgram(Pt,Ct),Ht.set(Ct,qt),Y.uniforms=Pt.uniforms;let Bt=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Bt.clippingPlanes=gt.uniform),Lh(w,Pt),Y.needsLights=Md(w),Y.lightsStateVersion=Tt,Y.needsLights&&(Bt.ambientLightColor.value=B.state.ambient,Bt.lightProbe.value=B.state.probe,Bt.directionalLights.value=B.state.directional,Bt.directionalLightShadows.value=B.state.directionalShadow,Bt.spotLights.value=B.state.spot,Bt.spotLightShadows.value=B.state.spotShadow,Bt.rectAreaLights.value=B.state.rectArea,Bt.ltc_1.value=B.state.rectAreaLTC1,Bt.ltc_2.value=B.state.rectAreaLTC2,Bt.pointLights.value=B.state.point,Bt.pointLightShadows.value=B.state.pointShadow,Bt.hemisphereLights.value=B.state.hemi,Bt.directionalShadowMap.value=B.state.directionalShadowMap,Bt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Bt.spotShadowMap.value=B.state.spotShadowMap,Bt.spotLightMatrix.value=B.state.spotLightMatrix,Bt.spotLightMap.value=B.state.spotLightMap,Bt.pointShadowMap.value=B.state.pointShadowMap,Bt.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=qt,Y.uniformsList=null,qt}function Ph(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=sr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Lh(w,O){let q=ot.get(w);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function vd(w,O,q,Y,B){O.isScene!==!0&&(O=vt),dt.resetTextureUnits();let ft=O.fog,Tt=Y.isMeshStandardMaterial?O.environment:null,Pt=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Qi,Ct=(Y.isMeshStandardMaterial?zt:Vt).get(Y.envMap||Tt),Ht=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,qt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Bt=!!q.morphAttributes.position,se=!!q.morphAttributes.normal,xe=!!q.morphAttributes.color,Le=vi;Y.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Le=y.toneMapping);let we=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ve=we!==void 0?we.length:0,kt=ot.get(Y),Ce=p.state.lights;if(Ot===!0&&(X===!0||w!==b)){let en=w===b&&Y.id===S;gt.setState(Y,w,en)}let fe=!1;Y.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Ce.state.version||kt.outputColorSpace!==Pt||B.isBatchedMesh&&kt.batching===!1||!B.isBatchedMesh&&kt.batching===!0||B.isBatchedMesh&&kt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&kt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&kt.instancing===!1||!B.isInstancedMesh&&kt.instancing===!0||B.isSkinnedMesh&&kt.skinning===!1||!B.isSkinnedMesh&&kt.skinning===!0||B.isInstancedMesh&&kt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&kt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&kt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&kt.instancingMorph===!1&&B.morphTexture!==null||kt.envMap!==Ct||Y.fog===!0&&kt.fog!==ft||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==gt.numPlanes||kt.numIntersection!==gt.numIntersection)||kt.vertexAlphas!==Ht||kt.vertexTangents!==qt||kt.morphTargets!==Bt||kt.morphNormals!==se||kt.morphColors!==xe||kt.toneMapping!==Le||kt.morphTargetsCount!==ve)&&(fe=!0):(fe=!0,kt.__version=Y.version);let _n=kt.currentProgram;fe===!0&&(_n=po(Y,O,B));let ws=!1,xn=!1,hr=!1,Re=_n.getUniforms(),En=kt.uniforms;if(tt.useProgram(_n.program)&&(ws=!0,xn=!0,hr=!0),Y.id!==S&&(S=Y.id,xn=!0),ws||b!==w){tt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Re.setValue(E,"projectionMatrix",w.projectionMatrix),Re.setValue(E,"viewMatrix",w.matrixWorldInverse);let cn=Re.map.cameraPosition;cn!==void 0&&cn.setValue(E,wt.setFromMatrixPosition(w.matrixWorld)),et.logarithmicDepthBuffer&&Re.setValue(E,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Re.setValue(E,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,xn=!0,hr=!0)}if(B.isSkinnedMesh){Re.setOptional(E,B,"bindMatrix"),Re.setOptional(E,B,"bindMatrixInverse");let en=B.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Re.setValue(E,"boneTexture",en.boneTexture,dt))}B.isBatchedMesh&&(Re.setOptional(E,B,"batchingTexture"),Re.setValue(E,"batchingTexture",B._matricesTexture,dt),Re.setOptional(E,B,"batchingIdTexture"),Re.setValue(E,"batchingIdTexture",B._indirectTexture,dt),Re.setOptional(E,B,"batchingColorTexture"),B._colorsTexture!==null&&Re.setValue(E,"batchingColorTexture",B._colorsTexture,dt));let An=q.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&ht.update(B,q,_n),(xn||kt.receiveShadow!==B.receiveShadow)&&(kt.receiveShadow=B.receiveShadow,Re.setValue(E,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(En.envMap.value=Ct,En.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(En.envMapIntensity.value=O.environmentIntensity),xn&&(Re.setValue(E,"toneMappingExposure",y.toneMappingExposure),kt.needsLights&&yd(En,hr),ft&&Y.fog===!0&&rt.refreshFogUniforms(En,ft),rt.refreshMaterialUniforms(En,Y,V,$,p.state.transmissionRenderTarget[w.id]),sr.upload(E,Ph(kt),En,dt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(sr.upload(E,Ph(kt),En,dt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Re.setValue(E,"center",B.center),Re.setValue(E,"modelViewMatrix",B.modelViewMatrix),Re.setValue(E,"normalMatrix",B.normalMatrix),Re.setValue(E,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let en=Y.uniformsGroups;for(let cn=0,Il=en.length;cn<Il;cn++){let Wi=en[cn];jt.update(Wi,_n),jt.bind(Wi,_n)}}return _n}function yd(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Md(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,O,q){let Y=ot.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ot.get(w.texture).__webglTexture=O,ot.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let q=ot.get(w);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};let bd=E.createFramebuffer();this.setRenderTarget=function(w,O=0,q=0){L=w,T=O,P=q;let Y=!0,B=null,ft=!1,Tt=!1;if(w){let Ct=ot.get(w);if(Ct.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(E.FRAMEBUFFER,null),Y=!1;else if(Ct.__webglFramebuffer===void 0)dt.setupRenderTarget(w);else if(Ct.__hasExternalTextures)dt.rebindTextures(w,ot.get(w.texture).__webglTexture,ot.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Bt=w.depthTexture;if(Ct.__boundDepthTexture!==Bt){if(Bt!==null&&ot.has(Bt)&&(w.width!==Bt.image.width||w.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(w)}}let Ht=w.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Tt=!0);let qt=ot.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qt[O])?B=qt[O][q]:B=qt[O],ft=!0):w.samples>0&&dt.useMultisampledRTT(w)===!1?B=ot.get(w).__webglMultisampledFramebuffer:Array.isArray(qt)?B=qt[q]:B=qt,D.copy(w.viewport),x.copy(w.scissor),R=w.scissorTest}else D.copy(lt).multiplyScalar(V).floor(),x.copy(At).multiplyScalar(V).floor(),R=Rt;if(q!==0&&(B=bd),tt.bindFramebuffer(E.FRAMEBUFFER,B)&&Y&&tt.drawBuffers(w,B),tt.viewport(D),tt.scissor(x),tt.setScissorTest(R),ft){let Ct=ot.get(w.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ct.__webglTexture,q)}else if(Tt){let Ct=O;for(let Ht=0;Ht<w.textures.length;Ht++){let qt=ot.get(w.textures[Ht]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Ht,qt.__webglTexture,q,Ct)}}else if(w!==null&&q!==0){let Ct=ot.get(w.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ct.__webglTexture,q)}S=-1},this.readRenderTargetPixels=function(w,O,q,Y,B,ft,Tt,Pt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ct=Ct[Tt]),Ct){tt.bindFramebuffer(E.FRAMEBUFFER,Ct);try{let Ht=w.textures[Pt],qt=Ht.format,Bt=Ht.type;if(!et.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-Y&&q>=0&&q<=w.height-B&&(w.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Pt),E.readPixels(O,q,Y,B,Ft.convert(qt),Ft.convert(Bt),ft))}finally{let Ht=L!==null?ot.get(L).__webglFramebuffer:null;tt.bindFramebuffer(E.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(w,O,q,Y,B,ft,Tt,Pt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ct=Ct[Tt]),Ct)if(O>=0&&O<=w.width-Y&&q>=0&&q<=w.height-B){tt.bindFramebuffer(E.FRAMEBUFFER,Ct);let Ht=w.textures[Pt],qt=Ht.format,Bt=Ht.type;if(!et.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,se),E.bufferData(E.PIXEL_PACK_BUFFER,ft.byteLength,E.STREAM_READ),w.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Pt),E.readPixels(O,q,Y,B,Ft.convert(qt),Ft.convert(Bt),0);let xe=L!==null?ot.get(L).__webglFramebuffer:null;tt.bindFramebuffer(E.FRAMEBUFFER,xe);let Le=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Qu(E,Le,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,se),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,ft),E.deleteBuffer(se),E.deleteSync(Le),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,q=0){let Y=Math.pow(2,-q),B=Math.floor(w.image.width*Y),ft=Math.floor(w.image.height*Y),Tt=O!==null?O.x:0,Pt=O!==null?O.y:0;dt.setTexture2D(w,0),E.copyTexSubImage2D(E.TEXTURE_2D,q,0,0,Tt,Pt,B,ft),tt.unbindTexture()};let Sd=E.createFramebuffer(),wd=E.createFramebuffer();this.copyTextureToTexture=function(w,O,q=null,Y=null,B=0,ft=null){ft===null&&(B!==0?(Vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=B,B=0):ft=0);let Tt,Pt,Ct,Ht,qt,Bt,se,xe,Le,we=w.isCompressedTexture?w.mipmaps[ft]:w.image;if(q!==null)Tt=q.max.x-q.min.x,Pt=q.max.y-q.min.y,Ct=q.isBox3?q.max.z-q.min.z:1,Ht=q.min.x,qt=q.min.y,Bt=q.isBox3?q.min.z:0;else{let An=Math.pow(2,-B);Tt=Math.floor(we.width*An),Pt=Math.floor(we.height*An),w.isDataArrayTexture?Ct=we.depth:w.isData3DTexture?Ct=Math.floor(we.depth*An):Ct=1,Ht=0,qt=0,Bt=0}Y!==null?(se=Y.x,xe=Y.y,Le=Y.z):(se=0,xe=0,Le=0);let ve=Ft.convert(O.format),kt=Ft.convert(O.type),Ce;O.isData3DTexture?(dt.setTexture3D(O,0),Ce=E.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(dt.setTexture2DArray(O,0),Ce=E.TEXTURE_2D_ARRAY):(dt.setTexture2D(O,0),Ce=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,O.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,O.unpackAlignment);let fe=E.getParameter(E.UNPACK_ROW_LENGTH),_n=E.getParameter(E.UNPACK_IMAGE_HEIGHT),ws=E.getParameter(E.UNPACK_SKIP_PIXELS),xn=E.getParameter(E.UNPACK_SKIP_ROWS),hr=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,we.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,we.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ht),E.pixelStorei(E.UNPACK_SKIP_ROWS,qt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Bt);let Re=w.isDataArrayTexture||w.isData3DTexture,En=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let An=ot.get(w),en=ot.get(O),cn=ot.get(An.__renderTarget),Il=ot.get(en.__renderTarget);tt.bindFramebuffer(E.READ_FRAMEBUFFER,cn.__webglFramebuffer),tt.bindFramebuffer(E.DRAW_FRAMEBUFFER,Il.__webglFramebuffer);for(let Wi=0;Wi<Ct;Wi++)Re&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ot.get(w).__webglTexture,B,Bt+Wi),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ot.get(O).__webglTexture,ft,Le+Wi)),E.blitFramebuffer(Ht,qt,Tt,Pt,se,xe,Tt,Pt,E.DEPTH_BUFFER_BIT,E.NEAREST);tt.bindFramebuffer(E.READ_FRAMEBUFFER,null),tt.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(B!==0||w.isRenderTargetTexture||ot.has(w)){let An=ot.get(w),en=ot.get(O);tt.bindFramebuffer(E.READ_FRAMEBUFFER,Sd),tt.bindFramebuffer(E.DRAW_FRAMEBUFFER,wd);for(let cn=0;cn<Ct;cn++)Re?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,An.__webglTexture,B,Bt+cn):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,An.__webglTexture,B),En?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,en.__webglTexture,ft,Le+cn):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,en.__webglTexture,ft),B!==0?E.blitFramebuffer(Ht,qt,Tt,Pt,se,xe,Tt,Pt,E.COLOR_BUFFER_BIT,E.NEAREST):En?E.copyTexSubImage3D(Ce,ft,se,xe,Le+cn,Ht,qt,Tt,Pt):E.copyTexSubImage2D(Ce,ft,se,xe,Ht,qt,Tt,Pt);tt.bindFramebuffer(E.READ_FRAMEBUFFER,null),tt.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else En?w.isDataTexture||w.isData3DTexture?E.texSubImage3D(Ce,ft,se,xe,Le,Tt,Pt,Ct,ve,kt,we.data):O.isCompressedArrayTexture?E.compressedTexSubImage3D(Ce,ft,se,xe,Le,Tt,Pt,Ct,ve,we.data):E.texSubImage3D(Ce,ft,se,xe,Le,Tt,Pt,Ct,ve,kt,we):w.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,ft,se,xe,Tt,Pt,ve,kt,we.data):w.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,ft,se,xe,we.width,we.height,ve,we.data):E.texSubImage2D(E.TEXTURE_2D,ft,se,xe,Tt,Pt,ve,kt,we);E.pixelStorei(E.UNPACK_ROW_LENGTH,fe),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,_n),E.pixelStorei(E.UNPACK_SKIP_PIXELS,ws),E.pixelStorei(E.UNPACK_SKIP_ROWS,xn),E.pixelStorei(E.UNPACK_SKIP_IMAGES,hr),ft===0&&O.generateMipmaps&&E.generateMipmap(Ce),tt.unbindTexture()},this.initRenderTarget=function(w){ot.get(w).__webglFramebuffer===void 0&&dt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?dt.setTextureCube(w,0):w.isData3DTexture?dt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?dt.setTexture2DArray(w,0):dt.setTexture2D(w,0),tt.unbindTexture()},this.resetState=function(){T=0,P=0,L=null,tt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};function Of(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Be,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Ff(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let m=Ff(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Ff(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new nn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let _=h.getComponent(d,m);a.setComponent(d+u,m,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Yt=Math.PI,re=2*Yt,nt=(i=0,t=0,e=0)=>new N(i,t,e),Qn=i=>Math.min(1,Math.max(0,i)),dn=(i,t,e)=>i+(t-i)*e;function mt(i,t,e){let n=Qn((e-i)/(t-i));return n*n*(3-2*n)}function xt(i,t=0,e=0,n=0){let s=new ui;return s.position.set(t,e,n),i&&i.add(s),s}var eh=new Map;function ms(i,t){return i?.isMaterial?i:t?new Xr({color:i,roughness:.72,...t}):(eh.has(i)||eh.set(i,ms(i,{})),eh.get(i))}var Gt=ms(16761166,{metalness:.35,roughness:.35,emissive:4794368}),he=16775141,Me=1186354,pn=15973273;function be(i,t,e,n=0,s=0,r=0){let o=new fn(t,ms(e));return i&&i.add(o),o.position.set(n,s,r),o}var fx=new Js(1,24,16),dx=new Js(1,12,10);function Mt(i,t,e,n,s,r,o=r,a=r){let l=be(i,r<.09?dx:fx,t,e,n,s);return l.scale.set(r,o,a),l}function ue(i,t,e,n){let s=new Ys(n.map(r=>nt(...r)));return be(i,new Wr(s,Math.max(8,n.length*4),e,8,!1),t)}function Ge(i,t,e,n,s,r,o){return be(i,new ss(r,o,8,48),t,e,n,s)}function Mi(i,t,e,n=.015){let s=new Fi;e.forEach(([o,a],l)=>l?s.lineTo(o,a):s.moveTo(o,a)),s.closePath();let r=new is(s,{depth:n,bevelSize:.008,bevelThickness:.008,bevelSegments:3});return be(i,r,t)}function Fe(i,t,e,n=36,s=0){let r=[],o=[],a=[];for(let l=0;l<e.length;l++){let[c,h,u=h,d=0,f=0]=e[l];for(let m=0;m<=n;m++){let _=re*m/n,g=1+s*(Math.cos(_*8+.17*c)+.5*Math.sin(13*_+c));r.push(f+g*h*Math.sin(_),c,d+g*u*Math.cos(_)),a.push(m/n,l/(e.length-1));let p=l*(n+1)+m;l&&m&&o.push(p-n-2,p-n-1,p,p-n-2,p,p-1)}}return nh(i,t,r,a,o)}function nh(i,t,e,n,s){let r=new Be;return r.setAttribute("position",new ce(e,3)),r.setAttribute("uv",new ce(n,2)),r.setIndex(s),r.computeVertexNormals(),be(i,r,t)}function ae(i,t,e,n,s,r=s,o=0){return Fe(i,t,[[e-n/2,s-.005,r-.005,o],[e-n/2+.006,s,r,o],[e+n/2-.006,s,r,o],[e+n/2,s-.005,r-.005,o]])}function Pn(i,t,e,n,s,r=Gt,o=he){let a=xt(i,t,e,n);a.scale.setScalar(s);for(let l=0;l<5;l++){let c=l*re/5;Mt(a,r,.55*Math.sin(c),.55*Math.cos(c),0,.37,.48,.13).rotation.z=-c}return Mt(a,o,0,0,.1,.26,.26,.13),a}function Jt(i){let t=new Map;i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert();i.traverse(n=>{if(!n.isMesh)return;let s=t.get(n.material);s||t.set(n.material,s=[]);let r=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();s.push(r.applyMatrix4(new Ee().multiplyMatrices(e,n.matrixWorld)))}),i.clear();for(let[n,s]of t){be(i,Of(s),n);for(let r of s)r.dispose()}return i}function bi(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new es(n);return s.colorSpace=He,s.anisotropy=4,s}function Si(i,t,e,n,s,r,o=.46,a=1647177){let l=bi(128,128,(h,u,d)=>{let f=h.createRadialGradient(64,64,0,64,64,64);f.addColorStop(0,"white"),f.addColorStop(.5,"rgba(255,255,255,.45)"),f.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=f,h.fillRect(0,0,u,d)}),c=be(i,new Sn(s,r),new qe({color:a,map:l,opacity:o,transparent:!0,depthWrite:!1}),t,e,n);return c.rotation.x=-Yt/2,c}function ih(i){let o=xt(i);Mt(o,16774881,0,.45,0,.376,.335,.315);for(let l=0;l<14;l++){let c=re*l/14;Mt(o,16774881,.278*Math.sin(c),.366+.02*Math.cos(3*c),.214*Math.cos(c),.11,.129,.117)}for(let l of[-1,1]){for(let c of[-1,1])Mt(o,4595752,l*.186,.109,c*.142,.094,.12,.091);Mt(o,16774881,l*.305,.368,.1,.115,.146,.133)}ae(o,13705518,.595,.146,.368,.327),Mt(o,13705518,.242,.479,.252,.098,.2,.063).rotation.z=.31,Mt(o,Gt,0,.542,.366,.074),ue(o,4595752,.007,[[-.047,.521,.418],[0,.52,.439],[.047,.521,.418]]),Jt(o);let a=xt(i,0,.872,.037);Mt(a,16774881,0,0,0,.452,.402,.354),Mt(a,15842441,0,-.033,.205,.358,.301,.214);for(let l=0;l<16;l++){let c=re*l/16;Mt(a,16774881,.368*Math.sin(c),.304*Math.cos(c),.101,.127,.129,.193)}for(let l=0;l<7;l++){let c=(l-3)*.413;Mt(a,16774881,.325*Math.sin(c),.251*Math.cos(c)+.025,.293,.113,.106,.099)}for(let l of[-1,1]){Mt(a,4595752,.145*l,-.036,.401,.037,.052,.019),Mt(a,he,.142*l-.009,-.021,.416,.011),Mt(a,16747644,.226*l,-.102,.37,.051,.025,.012).rotation.y=.522*l,Mt(a,15842441,.444*l,-.02,.133,.15,.081,.063).rotation.z=-l*.39;let c=[];for(let h=0;h<=24;h++){let u=Yt*1.98*h/24,d=.169-.13*(h/24);c.push([l*(.4-d*Math.cos(u)),.135+d*Math.sin(u),.067+.008*h])}ue(a,10178855,.074,c),Mt(a,14258767,...c.at(-1),.058),ue(a,4595752,.008,[[0,-.103,.416],[.032*l,-.139,.411],[.059*l,-.128,.412]])}return Mt(a,4595752,0,-.094,.423,.029,.018,.012),Jt(a)}function sh(i){let t=ms(13439525,{roughness:.478}),e=xt(i);Fe(e,t,[[.002,.001],[.018,.319,.222],[.067,.421,.321],[.146,.467,.35],[.322,.477,.371],[.477,.406,.32],[.58,.282,.241],[.674,.218,.166],[.787,.301,.233],[.893,.35,.272],[.92,.314,.239],[.795,.16,.101],[.681,.001]],60,.052),ae(e,16161044,.638,.088,.28,.22);for(let o of[.62,.666])ae(e,Gt,o,.03,.289,.224);let n=10360614,s=1943446;for(let o of[-1,1])ue(e,Gt,.027,[[0,.637,.235],[o*.291,.769,.222],[o*.338,.631,.189],[o*.126,.614,.227],[0,.637,.235]]),ue(e,Gt,.016,[[0,.641,.257],[o*.295,.561,.257],[o*.418,.393,.21]]),Mt(e,s,.417*o,.371,.209,.046),ue(e,Gt,.013,[[.418*o,.326,.211],[.432*o,.274,.229],[.467*o,.202,.232]]);Mt(e,Gt,0,.645,.256,.075),Mt(e,n,0,.315,.333,.218,.228,.055),Ge(e,Gt,0,.31,.36,.212,.015),Jt(e);let r=bi(256,256,(o,a,l)=>{o.fillStyle="#ffdf8c",o.textAlign="center",o.textBaseline="middle",o.font='bold 208px "Malgun Gothic",serif',o.fillText("\u798F",a/2,l/2+7)});be(i,new Sn(.408,.408),new qe({map:r,transparent:!0}),0,.324,.39)}function Bf(i){let t=xt(i),e=xt(i),n=xt(t),s=xt(e),r=ih(n);sh(s);let o=Si(t,0,.005,0,1.684,1.007,.56,3162233),a=Si(e,0,.004,0,1.745,1.15,.52,3424631),l=Si(t,0,.009,0,.98,.817,.61,3162233);n.rotation.y=.28,s.rotation.y=-.24;let c=-50,h=-50;function u(d,f,m,_,g=!1){let p=Math.min(2.38,f-.435),A=Math.min(.966,.545+(f-1.81)*.436),v=p<1.83?.021:.049;t.position.set(-p,-.197,v),e.position.set(p,-.197,v),t.scale.setScalar(A),e.scale.setScalar(A);let y=Math.max(0,1-(d-c)/1.35)*Math.abs(Math.sin((d-c)*7.5)),I=Math.max(0,1-(d-h)/1.22);return r.rotation.z=.063+.083*Math.sin(d*1.69),r.rotation.y=.12*Math.cos(1.14*d),n.position.y=y*.764+(_?.086:0)*Math.abs(Math.sin(6.28*d)),n.rotation.z=-.213*y,l.material.opacity=.64*(1-y),o.material.opacity=.57-y*.44,s.position.y=.057+.062*Math.sin(2.15*d)+I*.328,s.rotation.z=-.082+.053*Math.sin(d*1.83)+I*.33*Math.sin(19*d),a.material.opacity=.55-s.position.y*.657,{off:p,size:A,space:v}}return{left:t,right:e,tick:u,tap(d,f){d==="lamb"?c=f:h=f}}}var rh=[{id:"takeL",name:"L\uC744 \uAC00\uC838\uAC00",sec:4.6,sample:.49,line:"\uC791\uB144\uC758 \uC561\uC6B4\uC544, L\uC744 \uBC1B\uC544\uB77C!",fx:"letter"},{id:"six",name:"\uC2DD\uC2A4\uC138\uBE10",sec:3.8,sample:.38,line:"\uC5EC\uC12F? \uC77C\uACF1? \uBCF5\uC740 \uBB34\uD55C\uB300!",fx:"numbers"},{id:"huss",name:"\uD6C4\uC2A4\uD6C4\uC2A4",sec:4.4,sample:.413,line:"\uB2E4\uB4E4 \uB180 \uB54C \uB09C \uC5F0\uC2B5 \uC911",fx:"basket"},{id:"cuff",name:"\uCCB4\uD3EC\uD558\uACA0\uC5B4",sec:3.6,sample:.4,line:"\uBCF5\uC744 \uD6D4\uCE5C \uB110 \uCCB4\uD3EC\uD558\uACA0\uC5B4!",fx:"police"},{id:"balance",name:"\uC5B8\uBC1C\uB780\uC2A4",sec:4.5,sample:.39,line:"\uC5B4\uB77C, \uADE0\uD615\uC774 \uC65C \uC774\uB798?",fx:"note"}];function px(i){let t=xt(i);Mt(t,pn,-.012,.096,0,.145,.164,.091);for(let e=0;e<3;e++)Mt(t,pn,-.139+e*.064,.187,.044,.044,.081,.065),Mt(t,pn,-.139+e*.064,.145,.074,.041,.056,.042);return ue(t,pn,.054,[[.04,.166,0],[.044,.306,.01],[.036,.487,0]]),Mt(t,pn,.036,.487,0,.054),ue(t,pn,.052,[[.04,.139,.013],[.147,.18,.027],[.293,.18,.01]]),Mt(t,pn,.293,.18,.01,.052),Jt(t)}function zf(i,t,e){let n=bi(128,128,(s,r,o)=>{s.font="1000 105px Arial",s.textAlign="center",s.textBaseline="middle",s.lineWidth=14,s.strokeStyle="white",s.strokeText(t,r/2,o*.55),s.fillStyle=e,s.fillText(t,r/2,o*.55)});return be(i,new Sn(.55,.55),new qe({map:n,transparent:!0,depthWrite:!1,side:Ke}))}function mx(i){let t=xt(i);Mt(t,16086812,0,0,0,.31);for(let e=0;e<3;e++){let n=Ge(t,3873055,0,0,0,.31,.009);e===0?n.rotation.x=Yt*.5:n.rotation.y=e===1?Yt*.273:-Yt*.273}return Jt(t)}function kf(i,t,e){let n=px(i),s=mx(e),r=[zf(i,"6","#306aff"),zf(i,"7","#ff4830")];for(let o of t)o.cuff=Ge(i,8361913,0,0,0,.184,.042);return function(a,l,c,h,u,d){let{sin:f,cos:m,abs:_}=Math;n.visible=a==="takeL"&&c>.12,s.visible=a==="huss";for(let g of t){let p=g.side,A=p<0,v=r[A?0:1];if(v.visible=a==="six",g.glove.visible=!(A&&n.visible),A&&n.visible){let y=g.glove.position;n.position.copy(y),n.rotation.z=.048*f(7*h),n.scale.setScalar(.9+c*.19)}g.cuff.visible=a==="cuff"&&c>.48,g.cuff.visible&&(g.cuff.position.copy(g.glove.position),g.cuff.position.z+=.094,g.cuff.rotation.z=-p*.54,g.cuff.scale.setScalar(c)),v.visible&&(g.glove.rotation.set(-1.57,0,p*.08),v.position.copy(g.glove.position),v.position.y+=.431,v.position.z+=.158,v.rotation.z=.17*p*f(h*re),v.scale.setScalar(c*(1+.19*f(h*re*1.5)*p)))}if(s.visible){let g=(h*2+.5)%1,p=4*g*(1-g),A=m(h*Yt*2);s.position.set(u+1.015*A,.31+1.116*p,.624),s.rotation.set(-h*6.283,-h*2.6,h*1.16),s.scale.set(c,c*(1-.125*(1-mt(0,.275,p))),c)}}}var{sin:Se,cos:ti,abs:wi,max:gx,pow:Vf,floor:_x}=Math,xx={\uBC08:[["grow","\uC591 \uD0A4\uC6B0\uAE30",4.2,.74,"\uC870\uADF8\uB9CC \uC591 \uD55C \uB9C8\uB9AC\u2026",.56,"\uB108 \uBB50 \uBA39\uACE0 \uCEF8\uC5B4?!","heart"],["ie","I \u2192 E",4.1,.63,"\uB0AF\uC744 \uC880 \uAC00\uB824\uC694",.44,"\uC544\uB294 \uB178\uB798\uB2E4!!!","note",.4],["phone","\uBAA8\uC2DC\uBAA8\uC2DC",3.6,.4,"\uC5EC\uBCF4\uC138\uC694? 2027\uB144\uC774\uC8E0?",.52,"\uD589\uC6B4 \uB354 \uBCF4\uB0B4 \uC8FC\uC138\uC694!","flower"],["lookback","\uC774\uB984 \uBD88\uB7EC\uC918",3.6,.59,"\uB204\uAC00 \uB098 \uBD88\uB800\uC5B4?",.53,"\uC5B4, \uB098 \uB9DE\uC544.","star"],["tree","\uC778\uAC04 \uB098\uBB34",3.8,.46,"\uBC14\uB78C\uC774 \uC880 \uBD80\uB124",.49,"\uBFCC\uB9AC\uC9F8 \uBF51\uD788\uACA0\uC5B4","gold",.2],["knock","\uD654\uBA74 \uB178\uD06C",3.3,.51,"\uB611\uB611, \uAC70\uAE30 \uACC4\uC138\uC694?",.62,"\uBCF5 \uB450\uACE0 \uAC11\uB2C8\uB2E4","star"],["aura","\uC544\uC6B0\uB77C \uD30C\uBC0D",4.1,.52,"\uB2E4\uB4E4 \uB178 \uC800\uC744 \uB54C",.44,"\uB09C \uBD84\uC704\uAE30 \uB2F4\uB2F9","gold"],["catch","\uBCF5 \uCE90\uCE58",3.4,.68,"\uC5B4? \uC800\uAE30 \uBCF5\uC774\uB2E4!",.58,"\uC7A1\uC558\uB2E4, \uB124 \uAC70\uC57C!","heart",.14],["brush","\uCE58\uCE74\uCE58\uCE74",3.3,.42,"\uC62C\uD574\uB294 \uC9C4\uC9DC \uAC13\uC0DD",.57,"\uC77C\uB2E8 \uC591\uCE58\uBD80\uD130.","star"]],\uC124\uB0A0:[["envelope","\uB410\uC5B4 \uB410\uC5B4",3.95,.7,"\uC544\uC720, \uC9C4\uC9DC \uAD1C\uCC2E\uC740\uB370\u2026",.55,"\uC5B4\uB290 \uCABD\uC73C\uB85C \uBC1B\uC8E0?","coin"],["soup","\uB5A1\uAD6D \uB9AC\uD544",4,.398,"\uD55C \uADF8\uB987\uC5D0 \uD55C \uC0B4?",.56,"\uC544\uAE4C \uACF1\uBE7C\uAE30 \uC2DC\uCF30\uB294\uB370","gold"],["jegi","\uC81C\uAE30\uC655",4,.766,"\uD558\uB098, \uB458, \uC14B\u2026",.61,"\uC5B4? \uC548 \uB5A8\uC5B4\uC9C4\uB2E4!","flower",.18],["yut","\uC737\uC774\uC57C!",3.9,.46,"\uC774\uBC88\uC5D4 \uBAA8 \uC544\uB2C8\uBA74 \uB3C4",.61,"\uC737\uC774\uB2E4! \uD55C \uBC88 \uB354!","gold"],["fan","\uBD80\uCC44 \uB3C4\uC0AC",3.65,.52,"\uC62C\uD574\uC758 \uC6B4\uC138\uB294\u2026",.56,"\uB0B4\uAC00 \uBD10\uB3C4 \uB300\uAE38\uC774\uC624","flower"],["scroll","\uC7A5\uC6D0 \uAE09\uC81C",3.9,.65,"\uACB0\uACFC\uB97C \uD655\uC778\uD569\uB2C8\uB2E4",.45,"\uC5B4\uBA38\uB2C8, \uC800 \uBD99\uC5C8\uC5B4\uC694!","gold",.19],["drum","\uC5BC\uC464 \uC18C\uACE0",4.3,.4,"\uC7A5\uB2E8 \uD55C \uBC88 \uB9DE\uCDB0 \uBCFC\uAE4C?",.48,"\uC5BC\uC464, \uC88B\uB2E4!","note"],["kite","\uC5F0\uB0A0\uB9AC\uAE30",4.3,.61,"\uC561\uC6B4\uC744 \uC2E4\uC5B4 \uBCF4\uB0C5\uB2C8\uB2E4",.65,"\uC904 \uD480\uC5B4! \uB354 \uBA40\uB9AC!","flower"],["haul","\uBCF5 \uACFC\uC801",4.1,.65,"\uBCF5 \uB9CE\uC774 \uBC1B\uC73C\uB77C\uAE38\uB798",.54,"\uC880 \uB9CE\uC774 \uBC1B\uC558\uC5B4\uC694","coin"]],\uD604\uC0DD:[["buffer","\uC778\uAC04 \uBC84\uD37C\uB9C1",3.9,.49,"\uC0C8\uD574 \uB2E4\uC9D0 \uBD88\uB7EC\uC624\uB294 \uC911",.66,"\uB2E4\uC9D0\uC744 \uCC3E\uC744 \uC218 \uC5C6\uC74C","star"],["logout","\uCE7C\uD1F4\uB7F0",3.4,.481,"\uD1F4\uADFC\uD558\uC2DC\uB294 \uAE38\uC774\uC5D0\uC694?",.36,"\uB124. \uC774\uBBF8 \uC9D1\uC785\uB2C8\uB2E4.","star",.19],["bug","\uBC84\uADF8 \uC7A1\uAE30",4.3,.74,"\uB4DC\uB514\uC5B4 \uB9C8\uC9C0\uB9C9 \uBC84\uADF8!",.58,"\uAC00\uC871\uC774 \uC624\uC168\uB124","flower"],["ping","\uC77D\uACE0 \uD280\uAE30",3.6,.37,"\uB2E8\uD1A1\uBC29 \uC548 \uC77D\uC740 \uCC99\u2026",.48,"\uC544. \uB20C\uB800\uB2E4.","star",.12],["interview","\uBA74\uC811 \uB05D",4.1,.652,"\uAC10\uC0AC\uD569\uB2C8\uB2E4. \uC774\uC0C1\uC785\uB2C8\uB2E4.",.49,"\uBB38 \uB2EB\uD614\uC9C0? \uC640\uC544\uC544!","star",.55],["coffee","\uCEE4\uD53C \uC218\uD608",3.65,.58,"\uC544\uC9C1 \uC804\uC6D0 \uAEBC\uC9D0",.49,"\uBD80\uD305 \uC644\uB8CC!","note",.18],["alarm","5\uBD84\uB9CC \uB354",3.9,.41,"\uBD84\uBA85 5\uBD84\uB9CC \uC7A4\uB294\uB370",.57,"\uC65C \uC810\uC2EC\uC774\uC9C0?","star",.28],["deploy","\uBC30\uD3EC \uAE30\uB3C4",4.75,.49,"\uC81C \uCEF4\uC5D0\uC120 \uB410\uB294\uB370\u2026",.66,"\uB410\uB2E4! \uC544\uBB34\uB3C4 \uB9CC\uC9C0\uC9C0 \uB9C8","gold"],["pay","\uC6D4\uAE09 \uC2A4\uCE68",3.7,.46,"\uC6D4\uAE09 \uB4E4\uC5B4\uC654\uB2E4!",.55,"\uC7A0\uAE50, \uC778\uC0AC\uB294 \uD558\uACE0 \uAC00","coin"]],\uBB34\uB300:[["slick","\uD55C\uBCF5 \uC2AC\uB9AD\uBC31",4,.46,"\uBC14\uB2E5\uC5D0 \uAE30\uB984\uCE60\uD588\uB0D0\uACE0\uC694?",.46,"\uBC84\uC120\uC758 \uD798\uC785\uB2C8\uB2E4","note",.22],["box","\uD22C\uBA85 \uACC4\uB2E8",3.9,.53,"\uACC4\uB2E8\uC774 \uBCF4\uC774\uC2DC\uB098\uC694?",.62,"\uC800\uB3C4 \uC548 \uBCF4\uC5EC\uC694","star",.52],["light","\uB124\uC628 \uC7A5\uAC11",4.4,.41,"\uC591\uC190\uC5D0 \uBD88 \uCF1C\uACE0",.5,"\uC624\uB298 \uBC24\uC740 \uB0B4\uAC00 \uC870\uBA85","note"],["cheer","\uC751\uC6D0\uC11D 1\uC5F4",4.3,.57,"\uCE74\uBA54\uB77C \uC800 \uC7A1\uC544\uC694?",.43,"\uC9C0\uAE08\uBD80\uD130 \uC81C \uBB34\uB300\uC608\uC694","note",.21],["freeze","\uC778\uC0DD \uC138 \uCEF7",4.15,.48,"\uC14B, \uB458, \uD558\uB098!",.64,"\uB9C8\uC9C0\uB9C9\uC740 \uC790\uC720 \uD3EC\uC988","star",.18],["fairy","\uC5D4\uB529 \uC694\uC815",3.6,.56,"\uBC29\uC1A1 \uB05D\uB09C \uC904 \uC54C\uC558\uB294\uB370",.43,"\uC544\uC9C1 \uCC0D\uACE0 \uACC4\uC138\uC694?","heart"],["mic","\uB9C8\uC774\uD06C \uB4DC\uB86D",3.85,.63,"\uC5EC\uAE30\uAE4C\uC9C0 \uD558\uACA0\uC2B5\uB2C8\uB2E4",.56,"\uC774\uAC70 \uBE4C\uB9B0 \uAC74\uB370!","star"],["dj","\uB514\uC81C\uC774 \uD55C\uBCF5",4.6,.56,"\uB2E4 \uAC19\uC774 \uC190 \uBA38\uB9AC \uC704\uB85C!",.52,"\uC606\uC9D1\uC5D0\uC11C \uC5F0\uB77D \uC654\uC5B4\uC694","note"],["limbo","\uC544\uC2AC \uB9BC\uBCF4",4.1,.476,"\uC62C\uD574 \uBAA9\uD45C\uB97C \uB192\uAC8C!",.45,"\uC790\uC138\uB294 \uB0AE\uAC8C!","gold"]]},gs=Object.entries(xx).flatMap(([i,t])=>t.map(([e,n,s,r,o,a,l,c,h=0])=>({id:e,name:n,sec:s,sample:r,line:o,beat:a,reveal:l,fx:c,extra:h,genre:i}))),io=[["\uC138\uBC43\uB3C8 \uACF5\uB7B5\uBC95","\uC77C\uB2E8 \uC608\uC758\uBD80\uD130 \uAC16\uCD94\uACE0 \uBD05\uB2C8\uB2E4",["sebae","envelope","haul","logout"]],["\uAC1C\uBC1C\uC790\uC758 \uC0C8\uD574","\uC62C\uD574\uB294 \uAE08\uC694\uC77C \uBC30\uD3EC \uAE08\uC9C0",["coffee","deploy","bug","buffer"]],["\uC0AC\uC6D0\uC99D\uC758 \uBB34\uAC8C","\uD569\uACA9\uBD80\uD130 \uCCAB \uC6D4\uAE09\uAE4C\uC9C0",["interview","scroll","pay","logout"]],["\uD68C\uC2DD 2\uCC28","\uB9C8\uC774\uD06C\uB97C \uAC74\uB124\uBA74 \uC0DD\uAE30\uB294 \uC77C",["ie","dj","mic","freeze"]],["\uD55C\uBCF5 \uCC4C\uB9B0\uC9C0","\uBC84\uC120 \uC2E0\uACE0 \uCD9C\uADFC\uD55C \uC778\uD50C\uB8E8\uC5B8\uC11C",["lookback","aura","slick","takeL","fairy"]],["\uC591\uC721 \uC77C\uAE30","\uBCF5\uB3C4 \uD0A4\uC6B0\uACE0 \uC591\uB3C4 \uD0A4\uC6B0\uACE0",["knock","grow","haul","grand"]],["\uB3D9\uB124 \uCCB4\uC721\uC655","\uD63C\uC790\uC11C\uB3C4 \uC5F4\uB9AC\uB294 \uC6B4\uB3D9\uD68C",["huss","jegi","box","limbo","cheer"]],["\uC124\uB0A0 \uD480\uCF54\uC2A4","\uB5A1\uAD6D \uBA39\uACE0 \uD55C \uD310 \uB354",["bow","soup","yut","drum","fan"]]],Ae=(i,t,e,n,s)=>mt(t,e,i)*mt(s,n,i),xl=i=>gx(0,i),vx=i=>Math.tanh(3*Se(i));function Hf(i,t,e,n){let s=Se(n),r=ti(n),o=wi(s),a=Se(.5*n),l=0,c=0,h=0,u=0,d=0,f=0,m=0,_=0,g=0,p=0,A=0,v=0,y=0,I=0,T=x=>nt(.72*x,.125,.175),P=x=>nt(x,-.79,.016),L,S,b=0;switch(i){case"grow":{let x=.21+.34*mt(.22,.29,t)+.48*mt(.49,.57,t)+.13*Ae(t,.49,.56,.59,.7);b=x,m=.39-.26*x,g=.12*a,A=.71*x,u=-.19*x,T=R=>nt(R*(.12+.46*x),.89-.25*x+.067*s,.66+.14*x),P=R=>nt(R,-1,.21);break}case"ie":{let x=mt(.39,.47,t),R=Se(n*1.45);b=x,m=.26-.39*x,f=(.037+.22*x)*R,g=-.16*R,l=-R*(.035+.18*x),c=.36*wi(R)*x,A=.32*(1-wi(R)),v=x*R,T=U=>nt(U*(.29+x*.93),.88+.07*R*U+x*(.57+.38*U*R),.52-.29*x);break}case"phone":g=-.19+.12*s,l=-.086*s,d=-.17,_=.21,u=Se(n*2)*.04,T=x=>x>0?nt(.762,1.882+.05*s,.464):nt(-.96,.94+.37*s,.409);break;case"lookback":{let x=mt(.36,.55,t);p=Yt*mt(.042,.236,t)+Yt*x,_=.88*Ae(t,.21,.35,.39,.61),g=-.19*x,f=.13*x,v=.8*Se(2*n),T=R=>R===-1?nt(-.62,.16+1.48*x,.24+.49*x):nt(.58,.47,.36);break}case"tree":{let x=Se(n*1.7);b=x,v=x,l=-x*.16,f=.245*x,g=-f,_=-.03*x,c=.12*wi(x),y=.11,d=.23*ti(n*1.7),T=R=>nt(R*(1.04+.24*ti(2*n+R)),1.59+.43*Se(2.4*n+R*1.2),.13),P=R=>nt(R,-.16,.38);break}case"knock":{let x=Ae(t,.09,.22,.27,.35)+Ae(t,.36,.47,.52,.63);b=x,u=.21*x,d=-.19,_=.15,m=-.11*x,g=.17*x,l=-.083*x,T=R=>R>0?nt(.74,1.1+.51*x,.3+.77*x):nt(-.54,.49,.34);break}case"aura":S=2,u=-.09,g=-.131,m=-.105,f=.096*a,_=.26*s,d=-.34*s,A=.17+.09*r,T=x=>nt(.78*x+.37*s,.82+.48*ti(n+x*1.29),.43+.27*x*s),P=x=>nt(x,-.25,-.34);break;case"catch":{let x=mt(.42,.58,t);b=x,l=-.32*Se(n*.5)*(1-x),g=.19*a,_=.4*ti(n*.5)*(1-x),c=.205*Se(Yt*x),T=R=>nt(R*(1.35-x*1.07),1.06+.29*a*(1-x)*R,.16+.67*x);break}case"brush":g=.085*s,_=.165*Se(2*n),m=.09,l=.123*a,f=-.087*a,T=x=>x<0?nt(-.103+.185*Se(3*n),1.7,.718):nt(.52,.37,.43);break;case"envelope":{let x=mt(.46,.58,t);b=x,_=.46*Se(1.7*n)*(1-x),m=.16*x,f=-.12*s*(1-x),u=-.12+.34*x,c=.11*Se(Yt*x),A=.36*x,T=R=>nt(R*(.83+.24*s-.55*x),1.12-.36*x,.66+.18*x);break}case"soup":{let x=Ae(t,.15,.29,.37,.46)+Ae(t,.55,.65,.71,.84);b=x,m=.32*x,u=.06-.185*x,I=.06*x,g=.06*a,T=R=>nt(R*.449,.715+.74*x,.69);break}case"jegi":{let x=(t*4+.45)%1,R=Vf(wi(ti(Yt*x)),4);b=x,l=-.14,f=.125+.14*R,m=.4-.19*Se(Yt*x),_=.29,c=.038*R,T=U=>nt(U*(1.23+.1*U),.86+.26*R*U,.185),L=(U,H,W)=>{if(U>0)return H.lerp(nt(.54,-.19+.28*R,.42),e),W.lerp(nt(.723,-.659+.433*R,.762),e),.32+.55*R};break}case"yut":{let x=Qn((t-.28)/.38),R=Ae(t,.19,.35,.4,.57);b=x,A=.57-.41*R,m=.29-.58*4*x*(1-x),c=.144*R,T=U=>nt(U*(.33+.65*R),.65+.89*R,.684);break}case"fan":{b=Ae(t,.18,.31,.76,.86),d=.263,_=-.27+.18*s,g=-.176*a,l=.108*a,T=x=>x<0?nt(-.44+.195*a,.98+.12*s,.821):nt(.536,.442,.378);break}case"scroll":{let x=mt(.2,.42,t);b=x,m=.292*(1-x),c=.185*x*o,g=.14*x*s,T=R=>nt(R*(.202+.64*x),.899+.066*R*s,.717);break}case"drum":{let x=Vf(xl(ti(n*2)),.6);b=x,v=s,l=.132*s,c=.098*o,f=-.11*s,d=.2*r,T=R=>R<0?nt(-.654,.884+.14*s,.613):nt(.994-.58*x,1.27-.52*x+.142*s,.59+.23*x);break}case"kite":u=-.15,m=-.18,_=.394,f=-.16*a,l=.164*a,v=r,b=a,T=x=>x>0?nt(.79,1.36+.29*s,.48):nt(-.26,.695,.594);break;case"haul":{let x=mt(.27,.55,t);b=x,l=.177*s,A=.89-.45*x+.142*s,u=.44-.81*x,f=.138*s,m=.2*x,T=R=>nt(R*(.45+.28*x),.31+.48*x,.72);break}case"buffer":{let x=Ae(t,.24,.29,.66,.7),R=dn(s,.64+.145*_x(Se(n*3)+.7),x);f=-.18*R,_=-.31*R,m=.47*mt(.65,.72,t),l=.167*R,v=R,A=.46*mt(.66,.73,t),I=0,T=U=>nt(U*(.84+.178*R),1.11+.62*U*R,.48),b=x;break}case"logout":{let x=mt(.22,.36,t),R=Se(1.68*n);p=.92*mt(.23,.36,t)*mt(1,.8,t),l=(-.39+.92*mt(.27,.8,t))*x,m=-.195*x,u=.32*x,c=.18*wi(R)*x,_=-.51*x,b=R,T=U=>nt(U*.75,.43+.53*xl(R*U)*x,.065+.674*U*R*x),L=(U,H,W)=>{let $=R*U;return H.lerp(nt(U*.31,-.42+.35*xl($),.23+.238*$),e*x),W.lerp(nt(U*.32,-.964+.51*wi($),.66*$),e*x),$*x};break}case"bug":{let x=Ae(t,.27,.38,.42,.51);b=x,m=.215*x,_=.414*a,l=.15*s,u=.225*x,A=.514*x,f=.133*r,g=-.25*mt(.58,.67,t),T=R=>nt(R*(1.05-.93*x),.98+.39*R*s*(1-x),.513+.32*x);break}case"ping":{let x=mt(.42,.5,t);m=.32-.41*x,_=.13,f=.12*x*s,c=.23*x*o,l=-.32*x*a,v=s*x,b=x,d=-.743*x,_+=.475*x,T=R=>R>0?nt(.435+.51*x,1.1-.32*x,.708):nt(-.182-.97*x,.988+.55*x,.7-.4*x);break}case"interview":{let x=Ae(t,.05,.21,.32,.468),R=mt(.45,.54,t);u=.86*x,m=.187*x,I=.37*x,f=.194*s*R,c=.54*R*o,A=.37*R*(1-o),y=.19*R,T=U=>nt(U*(.744+.28*R),.142+R*(1.62+.17*s*U),.14);break}case"coffee":{let x=Ae(t,.17,.32,.41,.53),R=mt(.45,.54,t);b=x,m=.36-.76*x-.386*R,u=.267-.47*x-.269*R,I=.086*(1-R),c=.17*R*wi(Se(2*n)),g=.11*r*R,T=U=>U>0?nt(.703-.464*x,.45+1.04*x+R*.496,.621+.16*x):nt(-.75,.148+1.87*R,.177);break}case"alarm":{let x=mt(.48,.58,t);b=x,I=.08*(1-x),g=.422-.48*x,u=.186-.26*x,m=.215-.31*x,c=.29*Se(Yt*x),T=R=>R>0?nt(.641+.178*x,.75+.15*s+.58*x,.544):nt(-.31-.65*x,1.36+.44*x,.612);break}case"deploy":{let x=Ae(t,.21,.37,.6,.68),R=mt(.61,.705,t);b=R,m=.26+.053*s-.42*R,I=.075*x,A=.224*x,T=U=>nt(U*(.43-.343*x+.62*R),.78+.393*x+.969*R+.04*Se(4*n+U),.517);break}case"pay":{let x=Ae(t,.2,.41,.51,.68);_=-.61+1.32*mt(.18,.69,t),l=-.41+.86*mt(.233,.64,t),u=.102*x,f=-.216*_,v=.66*s,m=.35*mt(.69,.76,t),T=R=>nt(R*(.915-.804*x)+.197*_,1.07+.191*a,.666);break}case"slick":{let x=n*1.22,R=ti(x);l=-.463*ti(n*.52),c=.081+.133*wi(R),d=.21,_=-.29,f=-.111*s,T=U=>nt(.73*U,.21+.104*U*R,.16-.454*U*R),L=(U,H,W)=>{let $=R*U,V=xl(-U*Se(x));return H.lerp(nt(.26*U+.232*$,-.43+.18*V,.175+.21*$),e),W.lerp(nt(.296*U+.411*$+l*.315,-1.006+.351*V,.517*$-.12),e),-.5*V+.157*$};break}case"box":{let x=Ae(t,.31,.5,.65,.77),R=Ae(t,.14,.29,.59,.8);b=R,l=-.362+.76*mt(.22,.75,t),c=.53*x,m=.24,d=.61,_=-.18,f=.158*(R-2*x),T=U=>nt(U*1.23,.893+.285*U*(1-2*x),.261),L=(U,H,W)=>{let $=U>0?R*(1-x):x,V=U>0?-.2:.15;return H.lerp(nt(.279*U+.214*$,-.496+.341*$,.141+.281*$),e),W.lerp(nt(.291*U+V*$,-.998+.489*$,.026+.5*$),e),$*.25};break}case"light":u=.054,d=.194*a,g=.14*r,l=.116*s,T=x=>nt(.567*x+.673*Se(n*1.24+.58*x),1.01+.626*ti(n*1.24+.58*x),.706);break;case"cheer":f=.202*s,v=Se(n*1.5),c=.16*o,l=-.182*s,g=-.18*r,T=x=>nt(x*(1.05+.139*r),1.128+.65*x*vx(n)+.11*Se(5*n),.25);break;case"freeze":{let x=mt(.287,.365,t),R=mt(.573,.661,t);f=-.245+.571*x-.281*R,g=.267-.395*x+.39*R,v=-.95+1.91*x-.96*R,c=.185*Se(Yt*R),y=.259*R,b=1+x+R,T=U=>nt(U*(.537+.638*x-.58*R),1.32+U*(.833*x-.852*R)+.51*R,.614-.414*x+.357*R);break}case"fairy":{let x=mt(.325,.48,t);b=x,g=-.23*x,_=.76*(1-x),d=-.133*x,f=.12*x,m=.216-.238*x,T=R=>nt(R*(.66-.145*x),.139+1.51*x,.18+.507*x);break}case"mic":{let x=mt(.37,.58,t),R=Ae(t,.52,.68,.755,.883);b=x,m=.524*R,u=.576*R,_=.268*R,l=.235*R,A=.85*R,T=U=>U>0?nt(.39+.686*x-.24*R,1.38-.872*x-.264*R,.686):nt(-1.23+.79*R,.98-.5*R,.234+.4*R);break}case"dj":{let x=mt(.46,.57,t);b=x,m=.14+.12*Se(n*2)*(1-x),d=-.11*s,g=-.166*s*(1-x),_=-.69*x,T=R=>R<0?nt(-.54+.168*r,.71,.638+.19*s):nt(1.05-.55*x,1.64+.26*s-x,.326+.352*x);break}case"limbo":{let x=Ae(t,.124,.358,.66,.891);b=x,u=-1.04*x,m=.21*x,f=.075*s,h=e*(-.84+1.92*mt(.2,.85,t)),A=.98*x,v=.966*s,y=.13*x,p=-.52*e,T=R=>nt(R*1.25,.486+.249*s*R,.321);break}}let D=.094+A*e;return{dx:l*e,dy:c*e,dz:h*e,rx:.012+u*e,ry:d*e,rz:f*e,hx:-.154+m*e,hy:_*e,hz:g*e,turn:p,thighA:D,shinA:D,step:v*e,spread:.266+y*e,closed:I*e,hand:T,pole:P,leg:L,wear:S,prop:b}}var{sin:te,cos:De,abs:yx,max:Mx,floor:bx}=Math,We=14295873,Ti=764309,_s=2251995,oh=16738435,mn=16765253,Vi=12016164,xs=i=>new qe({color:i}),oe=(i,t,e,n,s,r,o,a)=>be(i,new _i(r,o,a),t,e,n,s),Gn=(i,t,e,n,s,r,o)=>{let a=be(i,new Mn(r,r,o,36),t,e,n,s);return a.rotation.x=Yt/2,a};function on(i,t,e,n,s,r,o,a="#fff",l="",c=""){let h=bi(384,Math.round(384*n/e),(u,d,f)=>{l&&(u.beginPath(),u.roundRect(3,3,d-6,f-6,f*.27),u.fillStyle=l,u.fill(),u.lineWidth=f*.036,u.strokeStyle="#ffffffde",u.stroke()),u.font="900 "+Math.round(f*(l?.64:.78))+'px "Malgun Gothic","Apple SD Gothic Neo",Arial,sans-serif',u.textAlign="center",u.textBaseline="middle",u.lineJoin="round",c&&(u.strokeStyle=c,u.lineWidth=.105*f,u.strokeText(t,d/2,f*.532,d*.93)),u.fillStyle=a,u.fillText(t,d/2,f*.532,d*.93)});return be(i,new Sn(e,n),new qe({map:h,transparent:!0,depthWrite:!1,side:Ke}),s,r,o)}function ge(i,t,e,n,s=1,r=0){i.visible=s>.002,i.position.set(t,e,n),i.scale.setScalar(Mx(.001,s)),i.rotation.z=r}function ah(i,t,e){i.scale.setScalar(t*(1+.098*te(e)))}function Sx(i,t,e){i.position.lerpVectors(t,e,.5);let n=e.clone().sub(t);i.scale.y=n.length(),i.quaternion.setFromUnitVectors(nt(0,1,0),n.normalize())}function lh(i){let t=xt(i),e=[];for(let n=0;n<48;n++){let s=n*re/48;e.push([.018*16*te(s)**3,.018*(13*De(s)-5*De(2*s)-2*De(3*s)-De(4*s))])}return Mi(t,We,e,.073),Mt(t,16774136,-.167,.123,.09,.063,.028,.014).rotation.z=.465,Jt(t)}function Gf(i){let t=xt(i);oe(t,31059,0,0,0,.95,.446,.025),oe(t,10742946,0,0,.022,.89,.387,.015);for(let e of[-1,1])Gn(t,1476948,e*.336,0,.035,.059,.016);return Gn(t,1212765,0,0,.037,.172,.021),on(t,"\u20A9",.29,.305,0,0,.055),Jt(t)}function ch(i,t,e,n,s,r=mn){let o=xt(i,t,e,n),a=[];for(let l=0;l<10;l++){let c=l*Yt/5;a.push([te(c)*s*(l%2?.48:1),De(c)*s*(l%2?.48:1)])}return Mi(o,r,a,.027),o}var Wf={grow(i){let t=xt(i),e=ih(t);return({p:n,a:s})=>{e.rotation.z=.116*De(s),ge(t,0,.67-.51*n,.894+.14*n,n*.99,.083*te(s))}},ie(i){let t=on(i,"I",.48,.54,-.97,2.44,.293,"#fff","#5875d4"),e=on(i,"E!",.788,.604,1.07,2.485,.295,"#fff","#e22c46");return({p:n,a:s})=>{t.visible=n<.51,e.visible=!t.visible,ah(e,1,2*s),e.rotation.z=-.246}},phone(i){let t=xt(i);ue(t,We,.096,[[.009,-.374,0],[.124,-.252,0],[.16,.15,0],[.076,.419,0]]);for(let n of[-1,1]){Mt(t,We,-.019,.35*n,0,.184,.144,.127),Mt(t,9969721,-.025,.35*n,.108,.104,.081,.032);for(let s of[-1,0,1])Mt(t,he,-.025+s*.048,.35*n,.137,.012)}Jt(t);let e=[1,2].map(n=>be(i,new ss(.24*n,.021,7,24,1.26),Gt));return({r:n,a:s})=>{t.position.copy(n),t.position.z+=.063,t.rotation.z=-.24+.074*te(s*2),e.forEach((r,o)=>{r.position.copy(n),r.position.x+=.152,r.position.y+=.21,r.rotation.z=-.417,ah(r,1,s*2+o)})}},lookback(i){for(let t=0;t<3;t++)ch(i,.838+.198*t,2.331-.136*t,.44,.153-.02*t,t===1?oh:mn);return({t,a:e})=>{i.visible=t>.49,i.rotation.z=.047*te(2*e)}},tree(i){let t=[-1,1].map(e=>{let n=xt(i);ue(n,Vi,.035,[[0,0,0],[e*.09,.27,.018],[e*.047,.56,0]]);for(let s=0;s<5;s++)Mt(n,s%2?1152092:7784775,e*(.09+.102*(s%2?1:-1)),.191+.101*s,.035,.109,.163,.052).rotation.z=-.87*e*(s%2?1:-1);return Jt(n)});return({l:e,r:n,a:s})=>t.forEach((r,o)=>ge(r,...(o?n:e).toArray(),1,.481*te(s*2+o)))},knock(i){let t=[0,1,2].map(n=>Ge(i,xs(n===1?2126574:16770152),0,0,0,.42,.026)),e=on(i,"\uB611!",.7,.475,0,0,0,"#2355af","#fff");return({r:n,t:s,p:r})=>{let o=s<.369?(s-.191)/.177:(s-.431)/.211;e.visible=r>.69,e.position.set(n.x+.473,n.y+.482,n.z+.24),e.rotation.z=-.137,t.forEach((a,l)=>{let c=(o-.16*l)*1.37;a.visible=c>0&&c<1,a.position.copy(n),a.position.z+=.351,a.scale.setScalar(.4+1.26*c)})}},aura(i){let t=[0,1,2].map(e=>Ge(i,xs(e===1?16774859:16757282),0,1.88,-.54,.951+.133*e,e===1?.036:.019));for(let e=0;e<11;e++)ch(i,1.35*De(e*re/11),1.88+1.159*te(e*re/11),-.475,.073,mn);return({a:e})=>t.forEach((n,s)=>ah(n,.977,.511*e+.862*s))},catch(i){let t=lh(i);return({a:e,p:n})=>ge(t,(1-n)*1.22*De(e*.5),1.09+(1-n)*(.47+.32*te(e*.5)),.963,.864+.35*n,.21*te(e))},brush(i){let t=xt(i);oe(t,Ti,.272,0,0,.811,.067,.071),Mt(t,Ti,.67,0,0,.089,.039,.048);for(let n=0;n<7;n++)oe(t,n%2?he:11005951,.47+n*.033,.078,0,.032,.091,.085);Jt(t);let e=Array.from({length:9},(n,s)=>Mt(i,s%2?12315391:he,0,0,0,.06+.011*(s%3)));return({l:n,a:s})=>{ge(t,n.x-.43,n.y-.007,n.z+.046,1,.071*te(3*s)),e.forEach((r,o)=>{let a=(s*.22+o*.187)%1;ge(r,o*.066-.246,1.738+a*.238,.85,(.058+.011*(o%3))*(1-a))})}},envelope(i){let t=xt(i);oe(t,13312054,0,0,0,1.02,.573,.051),oe(t,16732501,0,0,.032,.96,.512,.012),Mi(t,We,[[-.507,.282],[.507,.282],[0,-.051]],.011).position.z=.05,Gn(t,Gt,0,-.038,.076,.149,.026),on(t,"\u798F",.266,.25,0,-.035,.096,"#b82031"),Jt(t);let e=Gf(i);return({p:n,a:s,t:r})=>{ge(t,0,.716,.926,n,-.077*te(s)),ge(e,0,.74+.259*mt(.57,.72,r),.868,n,.142)}},soup(i){let t=xt(i);Fe(t,he,[[-.25,.001],[-.242,.238],[-.172,.263],[-.1,.38],[.054,.492],[.137,.526],[.14,.482]]),ae(t,_s,.068,.042,.516),ae(t,Gt,.123,.034,.534),Mt(t,16764535,0,.115,0,.491,.036,.49);for(let s=0;s<12;s++){let r=s%2?.36:.21;Mt(t,he,r*De(2.39*s),.163,r*te(2.39*s),.108,.032,.073).rotation.y=s}for(let s=-2;s<=2;s++)oe(t,s%2?Ti:Me,.092*s,.207,.064*s,.152,.027,.04).rotation.y=s*2.4;Jt(t);let e=on(i,"+1",.637,.424,0,0,0,"#fff","#e53c41"),n=[0,1,2].map(s=>ue(i,he,.017,[[0,0,0],[.062,.107,0],[-.01,.24,0]]));return({r:s,p:r,t:o,a})=>{ge(t,0,s.y,.78,1,.057*te(a)),t.rotation.x=.27-.641*r,ge(e,.86,s.y+.69,.917,Ae(o,.3,.345,.403,.465)+Ae(o,.639,.694,.796,.854),-.13),n.forEach((l,c)=>ge(l,(c-1)*.17,s.y+.292+.053*te(a+c),.844,1-r))}},jegi(i){let t=xt(i);Mt(t,Gt,0,.051,0,.137,.051,.137);for(let e=0;e<14;e++){let n=De(e*2.4),s=te(e*2.4);ue(t,[We,_s,mn,Ti,he][e%5],.028,[[n*.045,.082,s*.045],[n*.07,.26,s*.074],[n*.165,.461+.081*s,s*.158]])}return Jt(t),({p:e,t:n,a:s})=>{let r=n>.6375&&n<.8875?2.4:1.245;ge(t,.612+.105*te(Yt*e),1.038+4*e*(1-e)*r,.985,1,.247*te(s)),t.rotation.y=s}},yut(i){let t=Array.from({length:4},(e,n)=>{let s=xt(i),r=new Mn(.097,.097,.895,20,1,!1,-Yt/2,Yt);be(s,r,13928505),oe(s,16764800,0,0,0,.19,.893,.018);for(let o of[-1,0,1])for(let a of[-1,1])oe(s,10499622,0,.28*o,.096,.137,.022,.017).rotation.z=a*.97;return Jt(s)});return({p:e,t:n})=>{let s=4*e*(1-e),r=mt(.28,.45,n);t.forEach((o,a)=>{let l=.09+.058*a+(1-e)*1.405;ge(o,(a-1.5)*(.187+r*.143)+s*(a>1?.56:-.56),l+(2.41-.24*(a%2))*s,.846+.117*a,1,(a-1.5)*(.13+.426*s)+re*e*(a%2?1:-1)),o.rotation.x=e*(re+Yt/2),o.rotation.y=(1-e)*.27})}},fan(i){let t=xt(i),e=Array.from({length:14},(n,s)=>{let r=xt(t),o=[11541298,15217211,16732491,16267077][s%4];return Mi(r,o,[[-.038,.213],[.038,.213],[.099,.974],[-.099,.974]],.022),oe(r,Vi,-.01,.478,.034,.021,.985,.018),oe(r,Gt,0,.913,.054,.199,.041,.019),s%3===1&&Pn(r,0,.736,.066,.089,he,mn),Jt(r)});return Gn(t,Gt,0,0,.08,.067,.046),({l:n,p:s,a:r})=>{t.position.copy(n),t.position.z+=.117,t.rotation.z=.336+.27*te(r),e.forEach((o,a)=>{o.rotation.z=(a-6.5)*(.012+.143*s),o.position.z=a*.001})}},scroll(i){let t=xt(i),e=xt(t);oe(e,he,0,0,0,1.64,.753,.054);for(let s of[-1,1])oe(e,We,0,.334*s,.034,1.629,.055,.009);on(e,"\uD569 \uACA9",1.07,.622,0,0,.039,"#b11c2d");for(let s of[-1,1])Pn(e,s*.652,0,.051,.098,Gt,We);Jt(e);let n=[-1,1].map(s=>{let r=xt(t);be(r,new Mn(.073,.073,.953),5580340);for(let o of[-1,1])Mt(r,Gt,0,.453*o,0,.082);return Jt(r)});return({l:s,r,p:o})=>{t.position.set(0,.889,.884),t.rotation.z=Math.atan2(r.y-s.y,r.x-s.x),e.scale.x=.226+.773*o,n.forEach((a,l)=>a.position.x=(l?1:-1)*.817*e.scale.x)}},drum(i){let t=xt(i),e=xt(i);oe(t,Vi,0,.11,0,.066,.407,.063),Gn(t,We,0,.449,0,.392,.184),Gn(t,16774607,0,.449,.092,.358,.013),Ge(t,Gt,0,.449,.11,.35,.024);for(let n=0;n<12;n++)Mt(t,Vi,.303*te(n*Yt/6),.449+.303*De(n*Yt/6),.106,.022);return Pn(t,0,.449,.114,.134,We,mn),ue(e,Vi,.034,[[0,0,0],[-.39,.27,.039],[-.866,.576,.16]]),Mt(e,mn,-.866,.576,.16,.084),Jt(t),Jt(e),({l:n,r:s,p:r})=>{t.position.copy(n),t.position.z+=.079,t.rotation.z=.153,e.position.copy(s),e.position.z+=.092,e.rotation.z=-.273+.355*r}},kite(i){let t=xt(i);for(let n=0;n<4;n++)Mi(t,[We,mn,_s,Ti][n],[[0,0],[.438,0],[0,.438]]).rotation.z=n*Yt/2;Mt(t,Gt,0,0,.054,.117,.117,.041),ue(t,We,.018,[[0,-.422,0],[.1,-.68,0],[.052,-.867,0],[.089,-1.031,0]]);for(let n=0;n<3;n++)oe(t,n===1?_s:mn,.077,-.551-.189*n,0,.205,.064,.041).rotation.z=n*.39-.38;Jt(t);let e=be(i,new Mn(.009,.009,1,6),he);return({r:n,p:s,a:r})=>{ge(t,1.277+.191*s,2.448+.19*De(.5*r),.26,1,-.16+.13*te(r)),Sx(e,n,t.position)}},haul(i){let t=xt(i);return sh(t),({a:e,p:n})=>ge(t,0,-.02+.013*te(e),.835,.99+.699*n,.056*te(e))},buffer(i){let t=on(i,"99%",.793,.396,.986,2.26,.56,"#fff","#254cb1"),e=on(i,"404",.793,.396,.986,2.26,.56,"#fff","#e23a48"),n=xt(i,0,1.042,.967);for(let s=0;s<10;s++)Mt(n,xs(new ne().setHSL(.589,.95,.326+s*.064)),.264*te(.628*s),.264*De(.628*s),0,.054);return({a:s,t:r})=>{n.rotation.z=-bx(s*1.3)*.628,e.visible=r>.66,t.visible=n.visible=!e.visible}},logout(i){let t=xt(i);Ge(t,Vi,0,-.12,0,.141,.036),oe(t,6826033,0,-.466,0,.764,.551,.213),oe(t,11752748,0,-.363,.112,.784,.288,.043);for(let e of[-1,1])oe(t,4332840,e*.246,-.468,.131,.086,.539,.024);return oe(t,Gt,0,-.491,.15,.15,.126,.057),Jt(t),({l:e,p:n})=>{ge(t,e.x-.115,e.y,e.z+.109,.924,.425*n),t.rotation.y=.42}},bug(i){let t=[0,1,2,3].map(e=>{let n=xt(i);Mt(n,Me,0,0,0,.191,.218,.156);for(let s of[-1,1]){ue(n,Me,.014,[[.071*s,.12,0],[.144*s,.269,0],[.193*s,.261,0]]),Mt(n,e%2?Ti:We,.094*s,-.073,.086,.1,.185,.118).rotation.z=.14*s,Mt(n,he,.066*s,.098,.14,.051),Mt(n,Me,.066*s,.096,.181,.024);for(let r=-1;r<2;r++)oe(n,Me,.202*s,.101*r,0,.17,.021,.033).rotation.z=.34*r*s;Mt(n,Me,.193*s,.261,0,.032)}return Jt(n)});return({t:e,a:n})=>{let s=mt(.535,.641,e);ge(t[0],.373*te(n),1.066+.296*De(n),1,.977*mt(.369,.314,e),n*.216);for(let r=1;r<4;r++)ge(t[r],(r-2)*1.13*s,1.06+(r===2?-.26:.734)*s+.152*te(2*n+r),1,.94*s,.33*te(n+r))}},ping(i){let t=xt(i);oe(t,Me,0,.091,0,.389,.774,.07),oe(t,6457579,0,.091,.034,.329,.697,.018),Gn(t,Me,-.087,.331,.068,.058,.041),Gn(t,_s,-.087,.331,.095,.026,.017),Pn(t,0,.083,.062,.096,he,Gt),Jt(t);let e=on(i,"99+",.563,.345,0,0,0,"#fff","#f22249");return({r:n,p:s,a:r})=>{ge(t,n.x-.116,n.y,n.z+.16,1,-.15+.072*te(4*r)),ge(e,t.position.x+.225,n.y+.433,n.z+.216,1-s,-.119)}},interview(i){let t=on(i,"\uBA74\uC811",.478,.271,-.264,1.083,.474,"#2452b6","#fff"),e=ch(i,0,0,0,.215);return({a:n,t:s})=>{let r=Ae(s,.49,.54,.753,.918);ge(e,1.27,2+.149*te(n),.273,r,n),t.visible=s<.5}},coffee(i){let t=xt(i);Fe(t,he,[[-.31,.001],[-.307,.174],[.26,.225],[.268,.001]]),ae(t,Vi,-.012,.266,.213),ae(t,Me,.244,.084,.249),Mt(t,Me,0,.294,0,.224,.031,.223),Pn(t,0,-.024,.215,.105,mn,he),Jt(t);let e=Mi(i,mn,[[1.11,2.49],[.714,1.924],[.942,1.924],[.806,1.494],[1.325,2.102],[1.08,2.102]]);return({r:n,p:s,t:r})=>{ge(t,n.x-.083,n.y+.07,n.z+.17,1,s*.931),e.visible=r>.475}},alarm(i){let t=xt(i);Gn(t,We,0,0,0,.364,.194),Gn(t,he,0,0,.103,.309,.026);for(let n=0;n<12;n++)Mt(t,Me,.266*De(n*Yt/6),.266*te(n*Yt/6),.136,.016);for(let n of[-1,1])Mt(t,Gt,n*.239,.303,0,.153,.094,.143).rotation.z=-n*.56,Mt(t,Me,n*.226,-.284,0,.05,.118,.065).rotation.z=n*.34;oe(t,Me,.086,0,.143,.193,.025,.016),Jt(t);let e=xt(t);return oe(e,We,0,.117,.16,.029,.235,.018),({r:n,a:s,p:r})=>{ge(t,n.x,n.y+.176,n.z+.135,1,.19*te(s*4)*(1-r)),e.rotation.z=-s}},deploy(i){let t=xt(i);oe(t,2701401,0,-.31,-.28,1.44,.078,.68),oe(t,5858688,0,0,0,1.446,.74,.065),oe(t,Me,0,0,.032,1.35,.643,.029);for(let s=0;s<3;s++)Gn(t,[We,mn,Ti][s],-.567+s*.079,.231,.054,.024,.019);Jt(t);let e=on(t,"DEPLOY\u2026",1.076,.39,0,-.029,.062,"#ffdb74"),n=on(t,"200 OK",1.11,.397,0,-.029,.062,"#55efc9");return({p:s})=>{t.position.set(0,.679,1.023),e.visible=s<.5,n.visible=!e.visible}},pay(i){let t=Gf(i),e=[-1,1].map(n=>{let s=xt(t,.451*n,0,0);for(let r=0;r<3;r++)Mt(s,he,n*(.148-.039*r),.127-.088*r,0,.205-.039*r,.059,.047).rotation.z=n*(.39-.259*r);return Jt(s)});return({t:n,a:s})=>{let r=-1.663+1.52*mt(.124,.363,n)+1.859*mt(.484,.759,n);ge(t,r,1.12+.133*te(s*2),1.065,.827*Ae(n,.073,.197,.682,.791),-.13*te(s)),e.forEach((o,a)=>o.rotation.z=(a?1:-1)*.591*te(3*s))}},slick(i){for(let t=0;t<3;t++)for(let e of[-1,1])Mt(i,xs(t%2?2525439:16776691),e*(.926+.097*t),.216+.127*t,.35,.281-.04*t,.028,.027);return({a:t})=>{i.position.x=.21*te(t)}},box(i){let t=xt(i),e=new Pr(new Ur(new _i(.928,.581,.827)),new Xs({color:2591484,transparent:!0,opacity:.55}));return t.add(e),oe(t,new qe({color:7527423,transparent:!0,opacity:.31,depthWrite:!1}),0,.288,0,.931,.018,.829),({p:n})=>ge(t,.223,.292,.385,n)},light(i){let t=[-1,1].map(n=>{let s=xt(i);Mt(s,Me,0,0,0,.185,.177,.115);for(let r=0;r<5;r++){let o=(r-2)*.084,a=.283-.032*yx(r-2);ue(s,Me,.043,[[o*.56,.036,.018],[o,.164,.013],[o*1.277,a,.022]]),Mt(s,xs([16725089,16764730,1374394,4755711,11364863][r]),o*1.277,a,.066,.065)}return Jt(s)}),e=Array.from({length:16},(n,s)=>Mt(i,xs(s%2?16724097:583159),0,0,0,.049));return({a:n,r:s,l:r})=>{t.forEach((o,a)=>{let l=a?s:r;ge(o,l.x,l.y,l.z+.106,1,.312*De(n+a))}),e.forEach((o,a)=>{let l=a%2?1:-1,c=(n-.054*a)*1.24+.58*l;ge(o,.567*l+.673*te(c),1.01+.626*De(c),.697,.059*(1-a*.053))})}},cheer(i){let t=[-1,1].map(e=>{let n=xt(i);for(let s=0;s<32;s++){let r=s*2.399,o=.372+.074*De(s*7),a=s%4===0?he:s%3===0?mn:e>0?We:_s;ue(n,a,.043,[[0,0,0],[.23*te(r+.22),.23*De(r+.22),.066*te(s)],[o*te(r),o*De(r),.171*De(s)]])}return Mt(n,e>0?We:_s,0,0,0,.222),Jt(n)});return({l:e,r:n,a:s})=>t.forEach((r,o)=>{let a=o?n:e;ge(r,a.x,a.y,a.z+.126,1,s*(o?1:-1))})},freeze(i){for(let e of[-1,1])for(let n of[-1,1])oe(i,he,e*.913,1.859+n*.984,.963,.337,.054,.049),oe(i,he,e*1.052,1.859+n*.846,.963,.054,.328,.049);let t=[1,2,3].map(e=>on(i,"0"+e,.424,.322,.952,.665,.913,"#fff","#d82045"));return({p:e})=>t.forEach((n,s)=>n.visible=Math.round(e)===s+1)},fairy(i){let t=[lh(i),lh(i)];return({l:e,r:n,a:s,p:r})=>t.forEach((o,a)=>{let l=a?n:e,c=a?1:-1;ge(o,l.x+c*.112,l.y+.148,l.z+.158,(.52+.066*te(s*2))*r,-.341*c)})},mic(i){let t=xt(i);be(t,new Mn(.079,.052,.568,14),Me),Mt(t,6911380,0,.373,0,.161,.17,.154),ae(t,Gt,.235,.044,.092),ae(t,Me,.373,.031,.161);for(let e of[-1,1])ae(t,he,.373+.063*e,.011,.149);return Jt(t),({t:e,r:n})=>{let s=Qn((e-.381)/.227),r=s*s,o=Ae(e,.606,.695,.704,.859);ge(t,dn(n.x,1.056,s),dn(n.y,.173,r)+.179*o,.849,1,.528+r*(Yt*1.5-.528)+.319*o)}},dj(i){let t=xt(i,0,.558,.873);oe(t,Me,0,0,0,1.951,.246,.794),oe(t,3691133,0,.139,0,1.954,.07,.801);for(let n=0;n<8;n++)oe(t,[oh,mn,Ti][n%3],-.213+n*.059,.198,.223,.046,.045,.113);for(let n of[-1,1])for(let s=0;s<4;s++)oe(t,xs(s<3?4321194:16726120),n*(.342+.127*s),0,.402,.094,.085,.027);on(t,"DJ",.379,.255,0,.012,.414,"#fff"),Jt(t),t.rotation.x=.328;let e=[-1,1].map(n=>{let s=xt(t,n*.562,.189,0);return be(s,new Mn(.326,.326,.047,36),Me),be(s,new Mn(.141,.141,.062,36),n>0?oh:Ti),oe(s,he,.203,.029,0,.131,.017,.034),Jt(s)});return({a:n,p:s})=>e.forEach((r,o)=>r.rotation.y=(o?n*2:2.111*De(n))*(1-s))},limbo(i){for(let t of[-1,1])be(i,new Mn(.041,.071,2.874),Vi,1.411*t,1.436,0),Mt(i,Gt,1.411*t,2.882,0,.107);for(let t=-8;t<=8;t++)be(i,new Mn(.055,.055,.178),t%2?We:he,t*.176,2.713,0).rotation.z=Yt/2;return Jt(i),()=>{}}},wx=new Set(["jegi","yut","slick","box","limbo"]);function Xf(i,t,e){let n=new Map,s;return(r,o,a,l,c)=>{if(s&&(s.root.visible=!1),a<.015||!Object.prototype.hasOwnProperty.call(Wf,r))return;if(!n.has(r)){let m=xt(wx.has(r)?e:i);n.set(r,{root:m,update:Wf[r](m)})}s=n.get(r);let{root:h,update:u}=s;h.visible=!0,h.scale.setScalar(a);let[d,f]=t;r==="light"&&(d.glove.visible=f.glove.visible=!1),u({t:o,a:l,q:a,p:c,l:d.glove.position,r:f.glove.position})}}var hh=[[27,202,202,0,0,0],[29,182,226,19,-23,-3],[32,169,240,30,-32,-3],[35,160,251,36,-39,-3],[39,151,262,44,-47,-5],[46,139,272,51,-61,-7],[55,130,281,65,-72,-8],[65,124,288,76,-84,-8],[81,117,295,87,-99,-7],[98,113,300,89,-108,-6],[113,112,301,90,-112,-5],[130,113,299,88,-115,-6],[143,116,297,86,-114,-7],[155,118,294,82,-112,-8],[167,122,291,81,-108,-7],[180,126,286,82,-104,-6],[194,130,283,84,-98,-4],[205,134,280,85,-91,0],[218,138,276,84,-80,5],[231,143,271,83,-64,12],[244,149,266,82,-43,19],[253,153,261,80,-24,28],[262,158,255,78,-4,36],[270,166,247,77,17,45],[276,175,238,75,32,52],[281,186,227,71,40,56],[285,197,216,67,47,56],[287,206,207,59,55,57]],Wn=(i,t,e,n)=>Math.exp(-((i/e)**2+(t/n)**2));function Tx(i,t){let e=Math.abs(i-206);return 18*Wn(i-206,t-210,13,10)+13*Wn(i-206,t-196,10,28)+7*Wn(e-14,t-213,8,7)-4*Wn(i-206,t-221,10,4)+4*Wn(e-34,t-145,25,9)-6*Wn(e-32,t-167,18,11)+3*Wn(e-46,t-190,18,18)+6*Wn(i-206,t-238,23,6)+4*Wn(i-206,t-247,21,5)+9*Wn(e-55,t-101,22,45)+5*Wn(e-32,t-59,25,28)}var uh=[[112,103],[115,86],[118,78],[125,64],[133,54],[144,46],[155,40],[166,36],[178,33.8],[187,34.4],[196,35.7],[201,34.2],[209,31.7],[218,29.1],[228,28.8],[239,30.2],[249,33.1],[260,38.6],[270,46.7],[280,55.9],[289,67],[295,80],[300,99],[303,107]];function Ex(i){let t=uh.findIndex(([o])=>i<o);if(t<1)return 110;let[e,n]=uh[t-1],[s,r]=uh[t];return dn(n,r,(i-e)/(s-e))}function Ax(i,t){let e=[],n=[],s=[],r=[],o=[],c=(f,m)=>[(f-94)/224,1-(m-22)/272];for(let f=0;f<=192;f++){let m=dn(27,287,f/192),_=0;for(;hh[_+1][0]<m;)_++;let g=hh[_],p=hh[_+1],[,A,v,y,I,T]=g.map((P,L)=>dn(P,p[L],(m-g[0])/(p[0]-g[0])));for(let P=0;P<=112;P++){let L=re*(P/112-.5),S=Math.cos(L),b=Math.sin(L),D=Math.abs(b),x=dn(A,v,(b+1)/2),R=mt(50,85,m)*mt(287,266,m),U=S<0,H=U?T+(T-I)*S:T+(y-T)*Math.pow(S,.77)+Tx(x,m)*mt(0,.5,S),W=x,$=m,V=mt(0,.22,-S),G=169-60*S+5*Math.cos(x*.089);if(U){let vt=.95*Math.sin(51*L+.026*m)+.77*Math.sin(29*L-.037*m),Zt=b<0?159:256;H-=vt*V*R*mt(G,G-13,m),W=dn(x,Zt,V),$=dn(m,220+15*mt(158,245,m),V)}let st=Ex(x),lt=m+Math.max(0,st-m)*mt(101,72,m);U||($=lt,m<114&&($=Math.max($,st+.86))),m<145&&Math.abs(S)<.18&&(W-=Math.sign(b)*mt(.18,.01,Math.abs(S))*2.1);let At=(x-206.4)*.00768,Rt=(287-lt)*.00657+.11,Wt=H*.0067;e.push(At,Rt,Wt);let Ot=Math.max(mt(49,30,m),mt(1,.51,S)*mt(95,47,m),mt(.36,0,S)*mt(G+7,G-9,m)),X=.014+.004*Math.cos(3*L)+.0028*Math.sin(45*L+m*.055)+.0017*Math.cos(107*L+.16*m);o.push(Ot,X,mt(.085,-.18,S)*(.14+.38*mt(195,270,m))),n.push(...c(W,$));let j=m-167.4,wt=Math.abs(x-206.1)-32;if(!U&&Math.abs(wt)<24&&Math.abs(j)<18){let vt=-Math.min(6,Math.abs(j)*.9)*Math.sign(j)*mt(21,13,Math.abs(wt))*mt(18,8,Math.abs(j));r.push([e.length-2,Rt,-vt*.00657])}let Z=f*113+P;f&&P&&s.push(Z-112-2,Z,Z-112-1,Z-112-2,Z-1,Z)}}let u=qf(i,t,e,n,s,o).geometry.attributes.position;for(let f of[-1,1]){let m=[],_=[],g=[],p=f<0?125:289;for(let A=0;A<=20;A++)for(let v=0;v<=24;v++){let y=v/24*re,I=A/20*Yt,T=Math.cos(y)*10.9*Math.sin(I),P=-Math.cos(I)*27,L=p+T-f*P*.24,S=189+P;m.push((L-206)*.00768,(287-S)*.00657+.11,(Math.sin(y)*14*Math.sin(I)+2)*.0067),_.push(...c(Math.min(298.5,Math.max(114.9,L)),S));let b=A*25+v;A&&v&&g.push(b-26,b-25,b,b-26,b,b-1)}qf(i,t,m,_,g)}let d=0;return f=>{if(d!==f){for(let[m,_,g]of r)u.array[m]=_+g*f;u.needsUpdate=!0,d=f}}}function qf(i,t,e,n,s,r){let o=new qe({map:t,side:Ke,toneMapped:!1});o.userData.portrait=!0,o.onBeforeCompile=l=>{l.vertexShader=`attribute vec3 hairTone; varying vec3 tone;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 tone=hairTone;`),l.fragmentShader=`varying vec3 tone;
`+l.fragmentShader.replace("#include <map_fragment>","diffuseColor *= texture2D(map, vMapUv, -0.72); diffuseColor.rgb = mix(diffuseColor.rgb * (1.0 - tone.z), vec3(tone.y, tone.y*.96, tone.y*1.12),tone.x);")};let a=nh(i,o,e,n,s);return a.geometry.setAttribute("hairTone",new ce(r||new Array(e.length).fill(0),3)),a}function Zf(i,t){let e=xt(i,0,1.286,.008);e.scale.set(.888,1.107,.969);let n=Ax(e,t),s=xt(e,0,1.42,-.04);Fe(s,Me,[[0,1.07],[.02,1.085],[.057,1.042],[.065,.69],[.09,.729],[.145,.71],[.62,.541],[.654,.51],[.68,.48],[.69,.001]],64),ae(s,Gt,.108,.035,.742),ae(s,3162724,.19,.1,.712);for(let l of[-1,1]){ue(s,Me,.014,[[l*.8,0,0],[l*.805,-.55,.03],[l*.739,-1.04,.15],[l*.64,-1.35,.21]]);for(let c=0;c<6;c++)Mt(s,c%2?Gt:13124406,l*(.78-c*.02),-.87-c*.081,.12+c*.02,.04)}Jt(s);let r=xt(e,0,.912,.575);for(let l of[-1,1]){let c=xt(r,l*.256,0,-.03);c.rotation.y=l*.24,Mt(c,1118757,0,0,0,.203,.162,.029),Ge(c,Gt,0,0,.002,.2,.015).scale.y=.81,ue(c,5464962,.012,[[-.135,.044,.025],[-.09,.083,.028],[-.04,.11,.022]]),ue(c,Gt,.012,[[l*.2,.026,.005],[l*.25,.056,-.06],[l*.34,.051,-.43]])}ue(r,Gt,.016,[[-.072,.02,.008],[0,.045,.047],[.072,.02,.008]]),Jt(r);let o=xt(e);for(let l of[-1,1]){let c=xt(o,l*.46,1.55,-.09);c.rotation.z=-l*.35;let h=[[-.26,0],[0,.44],[.26,0]];Yf(c,h,2433846,.12);let u=xt(c,0,.044,.127);u.scale.setScalar(.6),Yf(u,h,16749222,.01)}Jt(o);let a=[null,s,r,o];return{root:e,close:n,wear(l){a.forEach((c,h)=>{c&&(c.visible=h===l)})}}}function Yf(i,t,e,n){let s=new Fi(t.map(([o,a])=>new yt(o,a))),r=be(i,new is(s,{depth:n,bevelSize:.043,bevelThickness:.05,bevelSegments:5}),e);r.position.z=-.07}var fh=[{name:"\uCCAD\uC5F0 \uD55C\uBCF5",coat:1597884,trim:1322596,sleeve:16774620,tie:13246518,pants:14806011},{name:"\uD64D\uB9E4 \uD55C\uBCF5",coat:12326193,trim:6819372,sleeve:16772551,tie:1523316,pants:16773343},{name:"\uBE44\uCDE8 \uD55C\uBCF5",coat:35459,trim:1066070,sleeve:16776421,tie:15355472,pants:14415599},{name:"\uBA74\uC811 \uC815\uC7A5",coat:1383211,trim:2172985,sleeve:1383211,tie:1382439,pants:1317159,suit:!0}];function Cx({coat:i}){let t="#"+i.toString(16).padStart(6,"0"),e=bi(768,384,(n,s,r)=>{n.fillStyle=t,n.fillRect(0,0,s,r);for(let o=0;o<9;o++)for(let a=0;a<16;a++){let l=(a+o%2*.5)*48,c=o*48;n.save(),n.translate(l,c),n.rotate(Yt/4),n.strokeStyle="rgba(209,224,251,.14)",n.lineWidth=1.1,n.strokeRect(-16,-16,32,32);for(let h=0;h<4;h++)n.rotate(Yt/2),n.beginPath(),n.arc(5,0,3.4,0,re),n.stroke();n.restore()}});return ms(16777215,{map:e,roughness:.57})}function Ln(i,t,e,n,s){let r=Mi(i,t,n,s);return r.position.z=e,r}function Rx(i,t){let e=Cx(t);Fe(i,e,[[-.077,.001,.001],[-.07,.613,.396],[-.025,.632,.404],[.21,.578,.37],[.395,.538,.365],[.56,.512,.35],[.835,.554,.362],[1.12,.573,.358],[1.23,.553,.329],[1.325,.411,.297],[1.37,.276,.255],[1.372,.001,.001]],64,.012),ae(i,t.trim,-.002,.116,.64,.418);for(let o of[-.045,.034])ae(i,Gt,o,.014,.646,.423);ue(i,t.trim,.038,[[.282,1.27,.233],[-.067,.939,.365],[-.362,.713,.281],[-.49,.4,.151],[-.566,.027,.19]]),ae(i,t.trim,.405,.15,.558,.38);for(let o of[.34,.465])ae(i,Gt,o,.014,.562,.385);ae(i,t.trim,1.335,.119,.31,.282),ae(i,he,1.401,.057,.27,.24);for(let o of[1,-1]){let a=o<0?.04:0,l=xt(i,0,0,a);l.scale.x=o,Ln(l,t.trim,.322,[[-.36,1.29],[-.198,1.39],[.093,1.01],[0,.898]],.03),Ln(l,he,.356,[[-.312,1.32],[-.196,1.395],[.048,1.08],[-.029,1.018]],.017)}Ln(i,he,.327,[[-.195,1.362],[.19,1.362],[0,1.094]]);let n=xt(i,.21,.78,.4);Ln(n,t.tie,0,[[0,.03],[-.09,0],[-.24,-.52],[-.094,-.5]]),Ln(n,t.tie,.018,[[-.025,.03],[.083,.022],[.12,-.38],[.008,-.33]]),Ln(n,t.tie,.027,[[0,-.058],[-.05,.07],[-.245,.126],[-.286,.082],[-.263,-.021]]),Mt(n,t.tie,-.01,.01,.069,.079,.074,.048),Pn(n,0,.013,.119,.045,Gt,t.trim);let s=xt(i,-.293,.415,.336);s.rotation.y=-.32,ue(s,Gt,.011,[[0,0,0],[.034,-.095,.015],[.004,-.137,.025],[-.032,-.094,.02],[0,0,0]]),Ge(s,6347709,0,-.164,.04,.073,.023);for(let o=0;o<7;o++)ue(s,t.tie,.009,[[0,-.23,.05],[.006*(o-3),-.325,.084],[.017*(o-3),-.474,.09]]);Mt(s,Gt,0,-.274,.07,.039,.046,.033),Pn(s,0,0,.024,.065,Gt,16744802);for(let o=0;o<18;o++){let a=o*re/18,l=Pn(i,Math.sin(a)*.611,.145,.394*Math.cos(a),.044,Gt,t.trim);l.rotation.y=a}let r=xt(i,0,.875,-.366);r.rotation.y=Yt,Ge(r,Gt,0,0,0,.248,.014),Ge(r,Gt,0,0,0,.208,.008),Pn(r,0,0,.012,.159,Gt,t.trim)}function Ix(i,t){Fe(i,t.coat,[[.003,.001,.001],[.01,.538,.379],[.075,.554,.368],[.41,.499,.322],[.97,.536,.334],[1.164,.588,.319],[1.252,.531,.296],[1.32,.287,.244],[1.331,.001,.001]]),Ln(i,16252159,.336,[[-.258,1.345],[.25,1.345],[0,.536]]),Ln(i,t.tie,.369,[[0,1.066],[-.108,1.202],[.116,1.202]]),Ln(i,t.tie,.368,[[0,1.107],[.088,.75],[0,.55],[-.084,.75]]);for(let e=0;e<3;e++){let n=.7+e*.12;ue(i,10396850,.008,[[-.052,n-.058,.397],[0,n,.397],[.05,n+.059,.397]])}for(let e of[-1,1]){let n=xt(i);n.scale.x=e,Ln(n,16579839,.37,[[0,1.22],[.221,1.364],[.219,1.135],[.158,1.054],[.091,1.2]]),Ln(n,t.trim,.36,[[.255,1.34],[.413,1.15],[.291,1.136],[.381,1.064],[0,.468]]),ue(i,t.trim,.017,[[e*.292,.31,.298],[e*.453,.324,.215]])}for(let e of[.162,.384])Mt(i,Me,.013,e,.376,.04,.042,.019);Ln(i,he,.334,[[.287,.886],[.387,.936],[.42,.894]]),ue(i,t.trim,.024,[[.258,.872,.354],[.458,.89,.344]]),Pn(i,-.289,1.111,.405,.042,Gt,t.trim)}function Px(i,t,e){let n=e.sleeve,s=e.suit?.173:.218;if(Fe(i,n,[[-.658,.01],[-.613,s*.9],[-.555,s],[-.334,s*.956],[-.184,s],[.016,s*1.06],[.105,s*.85],[.168,s*.56],[.19,.01]],30,.017),Fe(t,n,[[-.53,.001],[-.519,s*1.03],[-.391,s*1.09],[-.165,s*1.13],[0,s],[.09,s*.8],[.134,s*.43],[.144,.01]],30,.02),e.suit){ae(t,16185855,-.513,.081,.169);for(let r=0;r<3;r++)Mt(t,2566214,0,-.387+.06*r,.178,.022)}else{Mt(i,e.coat,0,.043,0,.244,.222,.247),ae(i,e.trim,-.054,.085,.242),ae(i,Gt,-.081,.017,.245),ae(i,e.coat,-.124,.076,.24),[e.trim,15419190,16760387,1939845,e.coat].forEach((o,a)=>ae(t,o,-.465+a*.058,.062,.247));for(let o of[-.49,-.203])ae(t,Gt,o,.012,.25)}}function Lx(i,t,e,n){let s=n.suit?.224:.257;Fe(i,n.pants,[[-.596,.01],[-.55,s*.845],[-.488,s*.908],[-.341,s],[0,s*.98],[.11,.132],[.14,.001]],38,.026),Fe(t,n.pants,[[-.514,.01],[-.506,.186],[-.44,.183],[-.378,s*.88],[-.25,s],[-.116,s*.989],[0,s*.941],[.095,s*.899],[.172,s*.731],[.19,.001]],32,n.suit?.01:.046),n.suit||(ae(t,n.trim,-.451,.085,.195),ae(t,Gt,-.447,.014,.197)),e.scale.set(1.112,1,1.087);let r=n.suit?1447975:1253433;Fe(e,r,[[-.176,.001,.001,.07],[-.168,.181,.296,.072],[-.14,.218,.362,.072],[-.068,.225,.37,.084],[-.014,.206,.336,.069],[.048,.174,.214,-.02],[.075,.063,.113,-.023]],32),ae(e,n.suit?3354942:14861462,-.132,.036,.222,.368,.076),n.suit||(ue(e,15188872,.017,[[0,.059,.05],[0,.029,.24],[0,-.017,.374],[0,-.04,.44]]),Mt(e,n.trim,0,-.025,.408,.058,.076,.06))}function Dx(i,t){Mt(i,pn,0,-.066,0,.124,.139,.101);for(let e=0;e<4;e++){let n=(e-1.5)*.05;Mt(i,pn,n,-.143+.008*Math.abs(e-1),.006,.041,.091-.01*Math.abs(e-1),.077)}Mt(i,pn,-t*.108,-.062,.049,.059,.099,.06).rotation.z=-t*.51}function Jf(i,t,e){let n=fh[e],s=[];function r(a){let l=xt(a);return s.push(l),l}let o=r(i);n.suit?Ix(o,n):Rx(o,n);for(let{side:a,upper:l,lower:c,thigh:h,shin:u,foot:d,glove:f}of t)Px(r(l),r(c),n),Lx(r(h),r(u),r(d),n),Dx(r(f),a);return s.forEach(Jt),s}var{sin:ee,cos:an,abs:vl,max:yl,min:Ux,acos:JM,sqrt:Nx}=Math,Fx=nt(0,-1,0),Ye=[{id:"bow",name:"\uAFB8\uBC85",sec:2.5,sample:.45,line:"\uC62C\uD574\uB3C4 \uC798 \uBD80\uD0C1\uB4DC\uB824\uC694!",fx:"flower"},{id:"sebae",name:"\uC138\uBC30",sec:4.7,sample:.44,line:"\uC0C8\uD574 \uBCF5 \uB9CE\uC774 \uBC1B\uC73C\uC138\uC694!",fx:"gold"},{id:"heart",name:"\uC190\uD558\uD2B8",sec:3.2,sample:.38,line:"\uC62C\uD574\uB3C4 \uB9CE\uC774 \uC88B\uC544\uD574\uC694!",fx:"heart"},...rh.slice(0,1),{id:"grand",name:"\uADF8\uB79C\uC808",sec:3.9,sample:.53,line:"\uC628\uBAB8\uC73C\uB85C \uB4DC\uB9BD\uB2C8\uB2E4!",fx:"star"},...rh.slice(1),{id:"dance",name:"\uB369\uC2E4\uB369\uC2E4",sec:4.5,sample:.45,line:"\uC5B4\uAE68\uAC00 \uC808\uB85C \uB4E4\uC369\uB4E4\uC369!",fx:"note"},{id:"wave",name:"\uC190\uC778\uC0AC",sec:3,sample:.42,line:"\uBC18\uAC00\uC6CC\uC694, 2027!",fx:"flower"},{id:"deep",name:"90\uB3C4 \uC778\uC0AC",sec:3.2,sample:.51,line:"\uB298 \uAC10\uC0AC\uD55C \uB9C8\uC74C\uC73C\uB85C",fx:"flower"},{id:"cat",name:"\uACE0\uC591\uC774",sec:3.4,sample:.38,line:"\uBCF5 \uB9CE\uC774 \uBC1B\uC73C\uB77C\uC639!",fx:"heart"},{id:"spin",name:"\uC778\uAC04 \uD33D\uC774",sec:3.5,sample:.5,line:"\uBE59\uAE00\uBE59\uAE00, \uBCF5\uC774 \uC628\uB2E4!",fx:"star"},{id:"disco",name:"\uB514\uC2A4\uCF54",sec:4.5,sample:.3,line:"\uC62C\uD574\uB294 \uB0B4\uAC00 \uC8FC\uC778\uACF5!",fx:"note"},{id:"kick",name:"\uD0DC\uAD8C\uB3C4",sec:2.8,sample:.52,line:"\uAC71\uC815\uC740 \uC800 \uBA40\uB9AC, \uC58D!",fx:"star"},{id:"rich",name:"\uB3C8\uBCBC\uB77D",sec:3.6,sample:.51,line:"\uD1B5\uC7A5\uC5D0 \uBCF5\uC774 \uC3DF\uC544\uC9C4\uB2E4!",fx:"coin"},{id:"robot",name:"\uB85C\uBD07 \uCDA4",sec:4.5,sample:.4,line:"\uD589\uBCF5 \uCDA9\uC804 \uC644\uB8CC!",fx:"note"},{id:"flip",name:"\uACF5\uC911\uC81C\uBE44",sec:2.4,sample:.51,line:"\uD798\uCC28\uAC8C \uCD9C\uBC1C\uD574\uC694!",fx:"star"},{id:"swing",name:"\uD48D\uCC28 \uB3CC\uB9AC\uAE30",sec:3.7,sample:.33,line:"\uD589\uC6B4\uC744 \uBAB0\uACE0 \uC654\uC5B4\uC694!",fx:"gold"},...gs],Ue=Object.fromEntries(Ye.map(i=>[i.id,i]));function Ml(i,t,e,n){let s=e.clone().sub(t);i.position.copy(t),i.scale.y=s.length()/n,i.quaternion.setFromUnitVectors(Fx,s.normalize())}function Ox(i,t,e,n,s){let r=i.side,o=nt(.511*r,1.14,0),a=t.clone().sub(o),l=a.length();a.normalize();let c=Ux(l,1.134+.694*s),h=(.562**2-.524**2+c*c)/(2*c),u=Nx(yl(0,.562**2-h**2)),d=t.copy(o).addScaledVector(a,c),f=e.addScaledVector(a,-a.dot(e)).normalize(),m=o.clone().addScaledVector(a,h).addScaledVector(f,u);s>0&&m.lerp(nt(-.979,1.932,.683),s),Ml(i.upper,o,m,.56),Ml(i.lower,m,d,.52),i.glove.position.copy(d),i.glove.quaternion.copy(i.lower.quaternion),i.glove.rotateX(n*1.18)}function $f(i,t){let e=xt(i),n=xt(e),s=xt(n);Fe(s,pn,[[1.232,.202],[1.41,.2],[1.778,.216],[1.845,.152]]);let r=Zf(s,t),o=[-1,1].map(f=>({side:f,upper:xt(s),lower:xt(s),glove:xt(s),thigh:xt(n),shin:xt(n),foot:xt(n)})),a={},l=kf(s,o,e),c=Xf(s,o,e),h=0;function u(f,m){a[f]??(a[f]=Jf(s,o,f));for(let _ in a)a[_].forEach(g=>g.visible=+_===f);h=m,r.wear(m)}u(0,0);function d(f,m,_=0,g=0){let p=Ue[f],A=m*(p?.sec||1),v=A*re,y=mt(0,.15,m)*mt(1,.84,m),I=mt(0,.39,m)*mt(1,.6,m),T=ee(_*2.27)*.012,P=0,L=0,S=0,b=.012,D=.003*ee(_*1.4),x=.01*ee(_*1.12),R=-.154+.007*ee(_*2.25+.3),U=.005*ee(_*1.65)+g,H=.009*ee(_*1.92),W=0,$=0,V=.094,G=.094,st=0,lt=0,At=0,Rt=0,Wt=.266,Ot=0,X=E=>nt(.108*E,.515+E*.045,.502-E*.069),j=E=>nt(E,-.79,.016),wt=E=>nt(.72*E,.125,.175),Z=y,vt;switch(f){case"bow":case"deep":b+=(f==="deep"?1.46:.545)*I,R+=.255*I,Rt=I,f==="deep"&&(X=wt);break;case"sebae":{At=mt(.06,.32,m)*mt(.94,.7,m);let E=mt(.245,.468,m)*mt(.754,.56,m);V+=1.261*At,G+=1.184*At,S=-.54*At,b+=.13*At+1.03*E,R+=.19*At+.174*E;let k=mt(0,.195,m)*mt(.4,.224,m)+mt(.65,.785,m)*mt(1,.795,m);X=Q=>nt(.104*Q,.521+.892*k+.53*E+Q*.032,.558+.12*k+.301*E-Q*.058),Rt=E;break}case"wave":H=-.168*Z,x=.085*Z,D=.14*Z,X=E=>E===1?nt(1.067+.21*ee(v*1.85),1.65+.127*an(v*1.85),.272):wt(E);break;case"heart":H=.2*Z,x=-.08*Z,L=.036*Z*(1+ee(v*2)),U-=.11*Z,X=E=>nt(.141*E,1.095+.063*ee(v*2),.686),j=E=>nt(E,-.645,.016);break;case"takeL":{let E=ee(v);P=.106*E*Z,L=.167*vl(E)*Z,x=-.119*E*Z,D=-.073*E*Z,H=.055*Z,X=k=>k<0?nt(-.518,2.526,.842):nt(.51,.402,.287),j=k=>nt(1.3*k,-.06,.27);break}case"six":{let E=ee(v*1.5);P=.097*Z*E,x=-.093*Z*E,H=.135*Z*E,X=k=>nt(.996*k,.914+.418*E*k,.506),j=k=>nt(.56*k,-1,0),V+=Z*(.248+.164*an(v*3)),G=V;break}case"huss":{let E=an(v);V+=.55*Z,G=V,Wt+=.181*Z,P=.195*Z*E,x=-.12*Z*E,b+=.167*Z,U=.097*Z*E,R+=.106*Z,H=.075*Z*ee(v),X=k=>nt(k*.969,.547+.291*k*E,.578),j=k=>nt(k,-.303,-.1);break}case"cuff":{let E=mt(.17,.31,m)*mt(.85,.665,m);D=.204*Z*ee(v),R+=.151*Z,P=.12*ee(v)*Z,X=k=>nt(k*(.943-1.195*E),.766+.297*E+.068*ee(2*v),.704+k*.158),j=k=>nt(k,-.83,.021);break}case"balance":{let E=ee(v*.728)*Z;x=.393*E,H=-.294*E,P=-.165*E,X=k=>nt(k*1.404,1.12+E*.57*k+.126*an(3*v),.207),j=k=>nt(k,-1,.35);break}case"dance":lt=Z*ee(v),P=.168*lt,x=-.175*lt,D=.334*lt,H=.077*Z*an(v),V+=Z*(.4+.22*ee(v*2)),G=V,X=E=>nt(E*(1.28+.19*ee(v*E)),1.1+.699*an(v+.77*E),.205),j=E=>nt(E,-.75,.35);break;case"grand":{let E=mt(.054,.365,m)*mt(.964,.708,m),k=ee(2*v)*I;$=Yt*E,L=(2.088+(h===1?.352:h===3?.204:0))*E+1.31*ee(Yt*E),R+=.28*Z,x=.041*k,Wt+=.36*I,G+=.28*I,X=Q=>nt(Q*1.13,1.733+.16*k*Q,.201);break}case"cat":H=Z*.241*ee(v),x=Z*.12*ee(v-.6),Ot=Z,X=E=>nt(.386*E,1.156+.16*an(v*1.5+E*1.56),.658),j=E=>nt(E*.46,-1,.01);break;case"spin":W=3*re*mt(.08,.922,m),L=.107*Z*vl(ee(v)),R-=.055*Z,X=E=>nt(1.592*E,1.12,.075);break;case"disco":x=.154*Z*ee(v),H=-.18*Z*an(v),D=-.276*Z*an(v),Wt+=Z*.135,X=E=>E===1?nt(1.087+.163*an(v*2),1.49+.55*ee(v*2),.27):nt(-.49,.491,.336),j=E=>nt(E,-.1,.06);break;case"kick":st=mt(.22,.377,m)*mt(.766,.58,m),x=.356*st,P=-.14*st,U-=.214*st,D=.6*st,X=E=>nt(.485*E,.94+.165*E,.6);break;case"rich":L=Z*.305*vl(ee(v)),R-=Z*.16,X=E=>nt(1.05*E,1.708+.22*ee(v*2),.31);break;case"robot":{let E=2*Qn((ee(v)+.22)*2.27)-1;x=.149*E*Z,U=-.308*E*Z,P=Z*E*.135,X=k=>nt(k*1.063,1.132+k*E*.539,.08),j=k=>nt(k,0,0);break}case"flip":{let E=mt(.215,.728,m);$=-re*E,L=1.312*ee(E*Yt),V+=Z*(.62+.5*ee(E*Yt)),G=V,X=k=>nt(1.13*k,1.435,.14),R+=Z*.227;break}case"swing":D=.187*ee(v*2)*Z,x=.11*ee(v*2)*Z,U=.174*an(v)*Z,X=E=>nt(E*(.995+.45*an(v*1.5*E)),1.1+.958*ee(v*1.5*E),.45);break;default:p?.genre?(vt=Hf(f,m,Z,v),{dx:P,dy:L,dz:S,rx:b,ry:D,rz:x,hx:R,hy:U,hz:H,turn:W,thighA:G,shinA:V,step:lt,spread:Wt,closed:Rt,hand:X,pole:j}=vt,U+=g):Z=0}let Zt=.177+.49*an(V)+.514*an(G);e.rotation.y=W,n.position.set(P+(f==="grand"?(h===1?1.12:.936)*ee($):0),Zt+L+T,S),n.rotation.set(f==="grand"?0:$,0,f==="grand"?$:0),s.rotation.set(b,D,x,"YXZ"),r.root.rotation.set(R,U,H,"YXZ");let pe=(_+1.31)%4.44;r.close(yl(Rt,(p?.genre?.23:1)*(1-mt(0,.105,vl(pe-.18))))),r.wear(Ot>.4?3:Z>.51&&vt?.wear!=null?vt.wear:h);for(let E of o){let k=E.side,Q=st*(k===1?1:0),et=nt(.256*k,0,0),tt=nt(k*(.247+Wt)*.5-P*.46,-.514*an(G),.514*ee(G)),ct=nt(Wt*k-P,-Zt+.177-T,.514*ee(G)-.49*ee(V));Q>0&&(tt.lerp(nt(.661,.173,.332),Q),ct.lerp(nt(1.061,.374,.553),Q));let ot=0;if(f==="takeL"||f==="balance"){let zt=ee(v*(f==="takeL"?1:.728)),C=Z*yl(0,k*zt),M=f==="takeL";tt.lerp(nt(k*(M?.471:.607),M?.012:-.212,.449),C),ct.lerp(nt(k*(M?.783:1.097),M?-.186:-.38,M?.855:.526),C),ot=C}vt?.leg&&(ot=Z*(vt.leg(k,tt,ct)||0));let dt=yl(0,-k*lt);ct.y+=dt*.163,ct.z+=.18*dt,tt.z+=.128*dt,Ml(E.thigh,et,tt,.51),Ml(E.shin,tt,ct,.49),E.foot.position.copy(ct),E.foot.rotation.set(At*1.23-.45*Q-.449*ot,.155*k,.535*Q+k*.245*ot);let Vt=nt(.108*k,.515+k*.045,.502-k*.069);Ox(E,Vt.lerp(X(k),Z),j(k),Ot,f==="takeL"&&k===-1?Z:0)}return l(f,m,Z,A,P,L),c(f,m,Z,v,vt?.prop),{dy:L,kneel:At,dx:P,pitch:$,q:Z}}return{pose:d,dress:u,rotor:e}}function Bx(i){let t=xt(i);Fe(t,15398143,[[-.22,.001],[-.208,1.411],[-.185,1.51],[-.098,1.548],[-.045,1.535],[-.024,1.49],[-.016,1.425],[-.013,.001]],88);let e=Ge(t,16775649,0,-.036,0,1.514,.031);e.rotation.x=Yt/2;for(let r of[-.164,-.065])ae(t,Gt,r,.024,1.556);ae(t,11804972,-.111,.084,1.555);for(let r=0;r<64;r++){let o=r*re/64;Mt(t,r%2?Gt:he,1.555*Math.sin(o),-.115,1.555*Math.cos(o),.018)}Jt(t),Si(i,0,-.212,-.023,4.42,4.42,.56,3694756),Si(i,-.13,-.208,.016,3.98,3.96,.48,5270693);let n=Si(i,0,-.008,0,2.48,1.92,.39),s=[-1,1].map(r=>Si(i,r*.28,-.005,.096,.758,1.044,.78,2176848));return({dy:r,kneel:o,dx:a,pitch:l})=>{n.position.x=a,n.material.opacity=.4-.16*Qn(r);for(let c of s)c.material.opacity=.71*(1-Qn(Math.abs(l)*3+r+2*o))}}async function Kf(i){let t=await new Yr().loadAsync("assets/head-uv.webp");t.colorSpace=He,t.anisotropy=4;let e=new gl({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});e.setClearColor(0,0);let n=new Ir,s=new os(-4,4,4,-4,.01,60),r=new Jr(16774639,15722239,1.57),o=new as(16773599,1.86),a=new as(16769207,2.1),l=new as(12573951,.641);o.position.set(3.8,6.5,4.75),a.position.set(3,3,-5),l.position.set(-5,2,3),n.add(r,o,a,l);let c=xt(n),h=xt(c),u=Bx(h),d=xt(n);d.scale.set(1.065,1,1.018);let f=$f(d,t),m=Bf(c),_={yaw:0,elev:.142,scale:1,targetYaw:0,targetElev:.142,targetScale:1},g=1,p=1,A=150,v=1,y=1,I=0,T=0,P=0;function L(G,st,lt=window.devicePixelRatio||1,At=A){A=At,g=G,p=st,v=Math.min(lt,2,2080/Math.max(g,p)),e.setSize(Math.round(g*v),Math.round(p*v),!1)}function S(G,st,lt,At,Rt=g/p){let Wt=(lt-.5)*At/st;s.top=.5*At/st,s.bottom=-s.top,s.right=Rt*s.top,s.left=-s.right;let Ot=nt(0,Wt/Math.cos(G),0);s.position.copy(Ot).add(nt(0,Math.sin(G)*16,Math.cos(G)*16)),s.lookAt(Ot),s.updateProjectionMatrix()}function b(G,st,lt,At,Rt=0){let Wt=1-Math.exp(-13*At);for(let[dt,Vt]of[["yaw","targetYaw"],["elev","targetElev"],["scale","targetScale"]])_[dt]=dn(_[dt],_[Vt],Wt);d.rotation.y=_.yaw;let Ot=f.pose(G,st,lt,Rt);u(Ot);let X=p<=540,j=p-A-(X?9:g<=700?17:21),wt=X?44:Math.min(Math.max(p*.18,g<701?137:113),153),Z=4.48+(T===1?.383:T===3?.218:0),vt=Ot.q;Z+=(Ue[G]?.extra||0)*vt,(G==="flip"||G==="grand")&&(Z+=.6*vt),(G==="rich"||G==="takeL")&&(Z+=.205*vt),G==="sebae"&&(Z-=.36*Ot.kneel);let Zt=(j-wt)/(Z+.424),E=G==="grand"||G==="flip"?Math.pow(Math.abs(Math.sin(Ot.pitch)),.84):0,k=3.64+vt*.36+E*(1.65+(T===1?.56:T===3?.32:0));y=Math.max(.01,Math.min(Zt,g/k)),I=j-.424*y-Math.max(0,Zt-y)*(Z+.424)*.49;let Q=Math.max(1.82,g/(y*2));h.scale.x=Math.min(1,.609+(Q-1.82)*.424);let et=(I+(_.scale-1)*y*2.44)/p;S(_.elev,_.scale,et,p/y);let tt=_.scale<1.45;m.left.visible=m.right.visible=tt;let{size:ct}=m.tick(lt,Q,_.scale,Ue[G]?.fx==="note"||["dance","disco","takeL","huss","six","ie","cheer"].includes(G));e.render(n,s);function ot(dt,Vt){let zt=dt.position.clone();return zt.y+=Vt*ct,zt.project(s),{x:g*(zt.x+1)/2,y:p*(1-zt.y)/2,r:tt?ct*y*_.scale*.66:0}}return{lamb:ot(m.left,.66),bag:ot(m.right,.544),w:g,h:p,x:g*.5,y:et*p,unit:y*_.scale,base:I,top:I-Z*y,zoom:_.scale}}let D=null,x=0;function R(G){let st=++x;return D&&(D.dispose(),D.image.width=1,D=null),G&&(D=new es(G),D.colorSpace=He,D.anisotropy=4),d.traverse(lt=>{lt.isMesh&&lt.material.userData.portrait&&(lt.material.map=D||t)}),st}async function U(G){let st=document.createElement("canvas");st.width=800,st.height=160*Math.ceil((Ye.length+8)/5);let lt=st.getContext("2d"),At=Ye.map(Rt=>[Rt.id,0,0]).concat([0,1,2,3].map(Rt=>["",Rt,0]),[0,1,2,3].map(Rt=>["",0,Rt]));for(let Rt=0;Rt<At.length;Rt++){if(G!==x)return null;H(...At[Rt],lt,Rt),(Rt%4===3||Rt===At.length-1)&&(c.visible=!0,f.dress(P,T),L(g,p,v),await new Promise(Wt=>requestAnimationFrame(Wt)))}return G===x?st.toDataURL("image/webp",.9):null}function H(G,st=P,lt=T,At,Rt){e.setSize(196,196,!1),c.visible=!1,d.rotation.y=G==="sebae"?-.84:G==="bow"?-.49:G==="deep"?-.88:-.154,f.dress(st,lt),f.pose(G,Ue[G]?.sample||0,.023);let Ot=G==="sebae"||G==="deep";if(S(Ot?.209:.092,1,Ot?.775:G==="flip"?.91:.954,Ot?3.55:G==="bow"?4.51:G==="flip"?5.36:lt===1?5.18:4.88+(Ue[G]?.extra||0),1),Ot&&(s.position.x-=G==="sebae"?.698:.96),G==="flip"&&S(.12,1,.686,5.18,1),e.render(n,s),At){At.drawImage(i,Rt%5*160,Math.floor(Rt/5)*160,160,160);return}let X=i.toDataURL();return c.visible=!0,f.dress(P,T),L(g,p,v),X}function W(G,st,lt,At=4/5){let Wt=Math.round(1080/At);e.setSize(1080,Wt,!1),d.rotation.y=_.yaw,h.scale.x=1;let Ot=f.pose(G,st,lt);u(Ot);let X=(T===1?.35:T===3?.2:0)+(G==="flip"||G==="grand"?.69:Ue[G]?.extra||0)*Ot.q;S(_.elev,Math.min(1.035,Math.max(.92,_.scale)),.824+(Math.min(1.035,Math.max(.92,_.scale))-1)*.265,7.92+X,At),m.left.visible=m.right.visible=!0,m.tick(lt,2.81,1,!1),e.render(n,s);let j=document.createElement("canvas");return j.width=1080,j.height=Wt,j.getContext("2d").drawImage(i,0,0),L(g,p,v),j}function $(G,st){P=G,T=st,f.dress(G,st)}function V(G){r.color.setHex(G?13360383:16775407),o.color.setHex(G?16769483:16773599),a.color.setHex(G?10399231:16769207),a.intensity=G?3.45:2.1}return{useFace:R,portraits:U,tap:m.tap,resize:L,draw:b,view:_,preview:H,dress:$,night:V,photograph:W,reset(){_.targetElev=.142,_.targetScale=1,_.targetYaw=Math.round(_.yaw/re)*re}}}var zx={mute:'<path d="M11 4 5.9 8H3.5Q2 8 2 9.5v5Q2 16 3.5 16h2.4l5.1 4zM16 9.5l5 5m0-5-5 5"/>',sound:'<path d="M11 4 5.9 8H3.5Q2 8 2 9.5v5Q2 16 3.5 16h2.4l5.1 4zM15 9a4.4 4.4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',reset:'<path d="M4 10a8.3 8.3 0 1 1 .6 6.1M4 4.5V10h5.5"/>',camera:'<path d="M4.5 6.5H7L9 3.7h6l2 2.8h2.5a2.4 2.4 0 0 1 2.5 2.4v9a2.4 2.4 0 0 1-2.5 2.4h-15A2.4 2.4 0 0 1 2 18V9a2.4 2.4 0 0 1 2.5-2.5Z"/><circle cx="12" cy="13" r="4"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',drag:'<path d="M5.8 7.8C3.6 9 2 10.2 2 12c0 3.2 4.5 5.5 10 5.5s10-2.3 10-5.5-4.5-5.5-10-5.5m2.5-3-3.2 3 3.2 3"/>',zoom:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M10 7v6m-3-3h6"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9.4a2.9 2.9 0 1 1 4.9 2C12.5 12.5 12 12.5 12 14M12 17h.01"/>',play:'<path d="M6 4v16l13-8Z" fill="currentColor"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',check:'<path d="M4 12.5 10 18 20 6" stroke-width="3"/>',save:'<path d="M5 3h12l4 4v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM7 3v6h9V3M7 20v-6h10v6"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.5 10.5 15 6.6M8.5 13.5l6.5 3.9"/>',dice:'<rect x="3.2" y="3.2" width="17.6" height="17.6" rx="4"/><path stroke-width="3" d="M8 8h.1M16 8h.1M12 12h.1M8 16h.1M16 16h.1"/>'},jf={portrait:'<path fill="none" stroke="#3164cf" stroke-linecap="round" stroke-width="3.5" d="M5 15V9q0-4 4-4h6m18 0h6q4 0 4 4v6M5 33v6q0 4 4 4h6"/><path fill="#ffbf88" d="M11 19a13 13 0 1 1 26 0v5a13 13 0 0 1-26 0z"/><path fill="#293c6b" d="M10 22Q8 5 24 5q15 0 14 17-9-1-13-9-4 7-15 9"/><circle cx="18" cy="23" r="1.8" fill="#202f52"/><circle cx="29" cy="23" r="1.8" fill="#202f52"/><path d="M20 28q4 5 8 0" stroke="#b44537" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="37" cy="36" r="10" fill="#e94c40" stroke="white" stroke-width="2"/><path d="M37 31v10m-5-5h10" stroke="white" stroke-width="3" stroke-linecap="round"/>',tiles:'<g fill="#435cbc"><rect x="5" y="5" width="16" height="16" rx="5"/><rect x="27" y="5" width="16" height="16" rx="5"/><rect x="5" y="27" width="16" height="16" rx="5"/><rect x="27" y="27" width="16" height="16" rx="5"/></g>',moon:'<path fill="#ef9217" d="M37 33A19 19 0 1 1 18 6a2 2 0 0 1 2 3c-5 14 3 23 17 21 3 0 3 2 0 3"/> <path fill="#ffd34b" d="M37 30C26 44 3 37 6 20A18 18 0 0 1 19 6C12 20 22 33 37 30Z"/><path fill="#658aff" d="M33 2q1 8 9 9-8 2-9 10-1-8-9-10 8-1 9-9"/><path fill="#ffa735" d="M42 17q0 4 5 5-5 1-5 6-1-5-5-6 4-1 5-5"/>',sun:'<circle cx="24" cy="24" r="13" fill="#ffc32e"/><circle cx="21" cy="20" r="6.5" fill="#ffdb58"/><g stroke="#ffa232" stroke-width="4" stroke-linecap="round">'+Array.from({length:8},(i,t)=>'<path d="M24 3v3" transform="rotate('+t*45+' 24 24)"/>').join("")+"</g>",hanbok:'<path d="M17 6 5 12 2 30l10 2 5-10m14-16 12 6 3 18-10 2-5-10" fill="#71b6f7"/><path d="m5 15 9 2-3 13-9-2m41-13-9 2 3 13 9-2" fill="#ff584f"/><path d="m4 19 9 2-1 4-9-2m41-4-9 2 1 4 9-2" fill="#ffdb56"/><path d="m3 23 9 2-1 4-9-2m42-4-9 2 1 4 9-2" fill="#10b7a1"/><path d="M16 7h16l3 8-1 12 4 13q-14 6-28 0l4-13-1-12" fill="#3264c3"/><path d="m18 4 6 9 6-9 4 3-10 13L14 7" fill="#eaf6ff"/><path d="M13 25h22v4H13z" fill="#ffce4c"/><path d="M24 18l-6-2-1 5 6-1-2 14 4-1V20l5 11 3-3-5-8 4 1-1-6" fill="#fa443e"/>'},Oe=i=>jf[i]?'<svg aria-hidden="true" viewBox="0 0 48 48">'+jf[i]+"</svg>":'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+zx[i]+"</svg>";function Qf(i=document){i.querySelectorAll("[data-icon]").forEach(t=>t.insertAdjacentHTML("afterbegin",Oe(t.dataset.icon)))}var{sin:vs,cos:kx,abs:Vx,floor:Hx}=Math,Xn=i=>{let t=vs(i*3642.38+12.3)*4358;return t-Hx(t)};function ar(i,t,e,n,s){i.save(),i.translate(t,e),i.fillStyle=s,i.beginPath(),i.moveTo(0,-n);for(let r=0;r<4;r++)i.quadraticCurveTo(n*.12,-n*.12,n,0),i.rotate(Math.PI/2);i.closePath(),i.fill(),i.restore()}function dh(i,t,e,n,s=0){i.save(),i.translate(t,e),i.rotate(s),i.scale(n,n);let r=i.createLinearGradient(0,-.7,0,.8);r.addColorStop(0,"#ff7990"),r.addColorStop(.65,"#ff3556"),r.addColorStop(1,"#dc1541"),i.fillStyle=r,i.beginPath(),i.moveTo(0,-.425),i.bezierCurveTo(-.39,-1.21,-1.24,-.676,-.898,.033),i.quadraticCurveTo(-.7,.43,0,.937),i.quadraticCurveTo(.7,.43,.898,.033),i.bezierCurveTo(1.24,-.676,.39,-1.21,0,-.425),i.fill(),i.fillStyle="#ffffffaa",i.beginPath(),i.ellipse(-.555,-.452,.156,.075,-.81,0,re),i.fill(),i.restore()}function Gx(i,t,e,n,s){i.save(),i.translate(t,e),i.scale(.53+.47*Vx(kx(s)),1),i.fillStyle="#ffbc25",i.strokeStyle="#e48712",i.lineWidth=n*.135,i.beginPath(),i.arc(0,0,n,0,re),i.fill(),i.stroke(),i.fillStyle="#fff3b1",i.font="900 "+n*1.18+"px Arial",i.textAlign="center",i.textBaseline="middle",i.fillText("\u20A9",0,1),i.restore()}var td=["#eb405b","#387aff","#ffb310","#7742cf","#009c94"];function Wx(i,t,e,n,s=1){i.save();for(let r=1;r<89*s;r++){let o=Xn(r+120),a=(t*Xn(r)+vs(n*.65+r)*18+t)%t,l=(n*(.024+.07*o)+Xn(r+76))%1*e,c=(.7+o*o*2.4)*Math.max(.78,e/920);i.globalAlpha=.34+.48*Xn(r+13),r%9===0?ar(i,a,l,c*2.45,"white"):(i.fillStyle="#fff",i.beginPath(),i.arc(a,l,c,0,re),i.fill())}i.restore()}function bl(i,t,e,n,s,r,o){let{x:a,y:l,w:c,h,unit:u,bag:d,lamb:f}=t;i.clearRect(0,0,c,h);let m=o?10.45:e;if(Wx(i,c,h,m,Math.min(c/840,1.23)),d&&d.r>0)for(let p=0;p<3;p++){let A=1.39+vs(m*3.28+p*2.25);ar(i,d.x+d.r*[.928,-.837,.693][p],d.y-d.r*[.563,.945,1.11][p],A*d.r*.073,"#ffb32e"),ar(i,d.x+d.r*[.928,-.837,.693][p],d.y-d.r*[.563,.945,1.11][p],A*d.r*.052,"#fffbd6")}let _=Ue[n],g=s*(_?.sec||1);if(_&&!o){let p=_.fx,A=mt(0,.17,s)*mt(1,.85,s);i.save(),i.globalAlpha=A;for(let v=0;v<20;v++){let y=(g*.66+Xn(v)*1.64)%1,I=u*(.04+.088*Xn(v+34))*Math.sin(y*Math.PI),T=a+(v%2?1:-1)*u*(.87+Xn(v+32)*.661+y*.58),P=l-u*(.821+Xn(v+44)*2+y*1.427);if(p==="heart")dh(i,T,P,I*1.3,vs(v+g*3)*.4);else if(p==="letter"&&v%3===0)i.save(),i.translate(T,P),i.rotate(.43*vs(v+4*m)),i.font="1000 "+I*3.1+"px Arial",i.lineWidth=3,i.strokeStyle="#fff",i.fillStyle=v%2?"#2672ff":"#f9423c",i.strokeText("L",0,0),i.fillText("L",0,0),i.restore();else if(p==="police")ar(i,T,P,I*1.7,v%2?"#2988ff":"#ff3933");else if(p==="note")i.save(),i.fillStyle=td[v%5],i.translate(T,P),i.rotate(.266*vs(m*5+v)),i.font="900 "+I*3.45+"px Arial",i.fillText(v%2?"\u266B":"\u266A",0,0),i.restore();else if(p==="coin")Gx(i,a+(Xn(v+76)-.5)*Math.min(c,u*7),l+u*(-5+5.153*y),I*1.318,g*5+v);else if(p==="flower"||p==="gold"){i.save(),i.translate(T,P),i.rotate(y*re),i.fillStyle=p==="flower"?"#ff8294":"#f8ae17";for(let L=0;L<5;L++)i.rotate(re/5),i.beginPath(),i.ellipse(0,I*.77,I*.439,I*.624,0,0,re),i.fill();i.fillStyle="#fff7bc",i.beginPath(),i.arc(0,0,.39*I,0,re),i.fill(),i.restore()}else ar(i,T,P,I*1.82,v%3?"#ffbd25":"#fff")}n==="heart"&&dh(i,a+.093*u,l-2.19*u,u*(.246+.038*vs(g*12)),-.064),i.restore()}if(r&&e-r.start<1.92){let p=(e-r.start)/1.92;i.save(),i.globalAlpha=1-mt(.48,.885,p);for(let A=0;A<42;A++){let v=r.x+(Xn(125+A)-.5)*p*u*6.4,y=r.y+u*(p*p*6.08-p*(3+Xn(12+A)*5.48));A%4===0?ar(i,v,y,u*.094,"#ffb021"):r.type==="love"?dh(i,v,y,u*.097,A*.53):(i.save(),i.translate(v,y),i.rotate(8*p+A),i.fillStyle=td[A%5],i.fillRect(-u*.046,-u*.026,u*.092,u*.056),i.restore())}i.restore()}}var ph={},Xx=i=>{let t=i?"assets/night-p.webp":"assets/snow-p.webp";if(!ph[t]){let e=new Image;e.src=t,ph[t]=e.decode().then(()=>e)}return ph[t]};function qx(i,t){let e=[...i];if(e.length<=t)return[i];let n=[];for(;e.length;){let s=t;if(e.length>t){let r=e.lastIndexOf(" ",t);r>t*.62&&(s=r)}n.push(e.splice(0,s).join("").trim()),e[0]===" "&&e.shift()}return n}function ed(i,t,e,n,s){i.font=n+"px Jua, sans-serif",i.textAlign="center",i.textBaseline="middle";let r=i.measureText(t).width;r>927&&(n*=927/r,i.font=n+"px Jua, sans-serif"),i.lineWidth=n*.129,i.lineJoin="round",i.strokeStyle=s?"#16245c":"#fff",i.strokeText(t,540,e),i.fillStyle=s?"#fff8e9":"#163969",i.fillText(t,540,e)}function nd(i,t,e,n){i.save(),i.translate(t,e),i.fillStyle="#fc5447";for(let s=0;s<5;s++)i.rotate(Math.PI*2/5),i.beginPath(),i.ellipse(0,n*.67,n*.493,n*.558,0,0,Math.PI*2),i.fill();i.fillStyle="#ffdc77",i.beginPath(),i.arc(0,0,.33*n,0,Math.PI*2),i.fill(),i.restore()}function id(i,t,e,n,s,r,o="\uC6A9\uD6C8"){let a=i.getContext("2d"),l=document.createElement("canvas");l.width=1080,l.height=1350;let c=Promise.all([Xx(e),document.fonts.ready]);return async h=>{let[u]=await c;a.drawImage(u,0,0,1080,1350),a.drawImage(t,0,0,1080,1350);let d=l.getContext("2d");bl(d,{x:540,y:1112,h:1350,w:1080,unit:175},n,s,r,null,!1),a.drawImage(l,0,0),a.save(),a.lineWidth=4,a.strokeStyle="rgba(255,255,255,.73)",a.beginPath(),a.roundRect(30,30,1020,1290,43),a.stroke(),a.textBaseline="middle",a.textAlign="center",a.fillStyle=e?"#ffda89":"#fffae7",a.font="bold 65px Arial",a.lineWidth=6,a.lineJoin="round",a.strokeStyle=e?"#46346a":"#e84d32",a.strokeText("2027",540,106),a.fillText("2027",540,106),nd(a,420,104,17),nd(a,660,104,17);let f=qx(h,17),m=f.length===1?86:f.length===2?63:48;f.forEach((_,g)=>ed(a,_,221+(g-(f.length-1)/2)*m*1.12,m,e)),ed(a,o?o+" \uB4DC\uB9BC":"\uD589\uBCF5\uD55C 2027\uB144",1251,43,e),a.restore()}}var at=i=>document.querySelector(i),Ms=i=>[...document.querySelectorAll(i)],Un=(i,t)=>{i.innerHTML=t},Sl=(i,t,e)=>Math.max(t,Math.min(e,i)),_e={stage:at("#stage"),canvas:at("#snow"),dlg:at("#panel"),content:at("#content"),music:at("#song"),loading:at("#loading")},sd=matchMedia("(prefers-reduced-motion:reduce)").matches,Yx=matchMedia("(pointer: coarse)").matches,hd=_e.canvas.getContext("2d"),gn,Dn,Tn,ii=0,oo=0,yh,tn="",Tl=0,ni=0,Hi=[],ei=[],ys=!1,co=!1,ao=1,so=0,ro=0,Mh=!1,qn=!1,El=0,rd,ud=1/0,vh="",lo="\uC0C8\uD574 \uBCF5 \uB9CE\uC774 \uBC1B\uC73C\uC138\uC694!",ln=!1,Qe={active:!1,name:""},mh=0;function od(i,t=""){let e=++mh;Qe.active=!!i,Qe.name=t,Eh();let n=Qe.active?t?t+"\uC758":"\uB098\uC758":"\uC6A9\uD6C8\uC774\uC758";at("#host").textContent=n,at("#host").style.fontSize=n.length>5?".405em":".56em",at(".logo").setAttribute("aria-label",n+" 2027 \uC0C8\uD574\uC778\uC0AC"),at("#face span").textContent=Qe.active?"\uC5BC\uAD74 \uBCC0\uACBD":"\uB0B4 \uC5BC\uAD74",at("#face").classList.toggle("selected",Qe.active),at(".camera span").textContent=Qe.active?"\uC0AC\uC9C4 \uCC0D\uAE30":"\uC0AC\uC9C4 \xB7 \uC601\uC0C1",at("#take").setAttribute("aria-label",Qe.active?"\uC0AC\uC9C4 \uCC0D\uAE30":"\uC0AC\uC9C4\uACFC \uC601\uC0C1"),at("#take").title=Qe.active?"\uB098\uB9CC\uC758 \uC5F0\uD558\uC7A5":"\uC5F0\uD558\uC7A5 \uB9CC\uB4E4\uAE30\uC640 \uC778\uC0AC \uC601\uC0C1",at("#stage").setAttribute("aria-label",(Qe.active?"\uB0B4":"\uC6A9\uD6C8\uC774")+" 3D \uCE90\uB9AD\uD130. \uB4DC\uB798\uADF8\uB098 \uBC29\uD5A5\uD0A4\uB85C \uB3CC\uB9AC\uACE0 \uD720\uC774\uB098 \uB450 \uC190\uAC00\uB77D\uC73C\uB85C \uD655\uB300\uD558\uC138\uC694."),document.body.classList.toggle("guest",Qe.active),document.body.style.removeProperty("--my-poses"),lo=Al;let s=gn.useFace(i);i?(document.body.classList.add("fitting"),gn.portraits(s).then(r=>{!r||e!==mh||(document.body.style.setProperty("--my-poses",'url("'+r+'")'),document.body.classList.remove("fitting"))}).catch(()=>{e===mh&&document.body.classList.remove("fitting")}),bs(t?t+"\uC758 \uC0C8\uD574 \uC778\uC0AC!":"\uB098\uC758 \uC0C8\uD574 \uC778\uC0AC!",2.5)):(document.body.classList.remove("fitting"),Sh("\uB0B4 \uC0AC\uC9C4\uACFC \uC774\uB984\uC744 \uC9C0\uC6E0\uC5B4\uC694."))}var Al="\uC0C8\uD574 \uBCF5 \uB9CE\uC774 \uBC1B\uC73C\uC138\uC694!",Ei=new Set;try{for(let i of JSON.parse(localStorage.getItem("yh-2027-moves")||"[]"))Ue[i]&&Ei.add(i)}catch{}Qf();at("#bubble").appendChild(at("#player"));_e.music.volume=.48;var fd=Math.ceil((Ye.length+8)/5);document.body.style.setProperty("--sheet-height",fd*100+"%");var bh=i=>'<i aria-hidden="true" class="mini" style="--sx:'+i%5*25+"%;--sy:"+Math.floor(i/5)*100/(fd-1)+'%"></i>';function dd(i,t,e=""){return'<button data-action="'+i.id+'" aria-label="'+i.name+'">'+bh(t)+"<span>"+i.name+"</span>"+e+"</button>"}at("#more").insertAdjacentHTML("beforebegin",Ye.slice(0,5).map((i,t)=>dd(i,t)).join(""));var ho=document.createElement("b");ho.id="new-count";ho.setAttribute("aria-hidden","true");at("#more").append(ho);function pd(){let i=gs.filter(t=>!Ei.has(t.id)).length;ho.hidden=!i,ho.textContent="+"+i,at("#more").setAttribute("aria-label",i?"\uB354\uBCF4\uAE30, \uC0C8 \uB3D9\uC791 "+i+"\uAC1C \uB0A8\uC74C":"\uB354\uBCF4\uAE30")}pd();Yx&&Un(at("#zoomText"),Oe("zoom")+"\uB450 \uC190\uAC00\uB77D\uC73C\uB85C \uD655\uB300");function Sh(i){let t=at("#notice");t.textContent=i,t.hidden=!1,clearTimeout(rd),rd=setTimeout(()=>{t.hidden=!0},2300)}function bs(i=Al,t=1/0){if(ud=ii+t,vh===i)return;vh=i;let e=at("#words");i===Al?Un(e,"\uC0C8\uD574 <b>\uBCF5</b> \uB9CE\uC774 \uBC1B\uC73C\uC138\uC694!"):e.textContent=i,e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop")}function gh(){let{width:i,height:t}=at("#app").getBoundingClientRect();gn.resize(i,t,devicePixelRatio||1,t-at(".dock").getBoundingClientRect().top);let e=Math.min(2,devicePixelRatio||1);_e.canvas.width=i*e,_e.canvas.height=t*e,hd.setTransform(e,0,0,e,0,0)}function wh(){at("#sound").title=qn?"\uC18C\uB9AC \uB044\uAE30":"\uC18C\uB9AC \uCF1C\uAE30",at("#sound").setAttribute("aria-label",at("#sound").title),Un(at("#sound"),Oe(qn?"sound":"mute"))}async function Zx(){if(qn=!qn,qn)try{await _e.music.play()}catch{qn=!1,Sh("\uC18C\uB9AC\uB97C \uCF1C\uB824\uBA74 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.")}else _e.music.pause();wh()}function md(i){Mh=i,document.body.classList.toggle("night",i),gn.night(i),Un(at("#night"),Oe(i?"sun":"moon")+"<span>"+(i?"\uB0AE\uC73C\uB85C":"\uBC24\uC73C\uB85C")+"</span>"),at("#night").setAttribute("aria-label",i?"\uB0AE \uD48D\uACBD\uC73C\uB85C \uC804\uD658":"\uBC24 \uD48D\uACBD\uC73C\uB85C \uC804\uD658")}function Ss(i,t,e){at("#title").textContent=i,_e.dlg.dataset.kind=t,Un(_e.content,e),_e.dlg.open||_e.dlg.showModal(),_e.dlg.scrollTop=0}function cr(){_e.dlg.close()}_e.dlg.addEventListener("click",i=>{if(i.target!==_e.dlg)return;let t=_e.dlg.getBoundingClientRect();(i.clientX<t.left||i.clientX>t.right||i.clientY<t.top||i.clientY>t.bottom)&&cr()});_e.dlg.addEventListener("close",()=>{at("#movie")?.pause(),qn&&_e.music.paused&&!document.hidden&&_e.music.play().catch(()=>{qn=!1,wh()}),oo=performance.now(),ln=!1});at("#close").onclick=cr;function uo(i,t,e){yh={x:i,y:t,type:e,start:ii}}function lr(i,t=[],e=!1){Ue[i]&&(tn=i,Hi=[...t],co=e,Tl=ni=0,ys=!1,bs(Ue[i].line),Ms(".dock [data-action]").forEach(n=>{n.classList.toggle("current",n.dataset.action===i),n.setAttribute("aria-pressed",n.dataset.action===i)}),at("#more").classList.toggle("current",!Ye.slice(0,5).some(n=>n.id===i)),at("#now").textContent=Ue[i].name+(Hi.length?" \xB7 "+(Hi.length+1)+"\uAC1C \uB0A8\uC74C":""),Un(at("#pause"),Oe("pause")),at("#pause").setAttribute("aria-label","\uC77C\uC2DC \uC815\uC9C0"),at("#player i").style.width="0",at("#player").hidden=!1)}function Jx(){let i=!Ei.has(tn)&&Ei.size===Ye.length-1;Ei.add(tn),pd();try{localStorage.setItem("yh-2027-moves",JSON.stringify([...Ei]))}catch{}co&&Hi.push(tn),Hi.length?lr(Hi.shift(),Hi,co):Cl(),i&&(tn?Sh("\uBAA8\uB4E0 \uB3D9\uC791\uC744 \uBAA8\uC558\uC5B4\uC694!"):bs("\uBAA8\uB4E0 \uB3D9\uC791\uC744 \uBAA8\uC558\uC5B4\uC694!",4),uo(Tn.x,Tn.y*.67,"win"))}function Cl(){tn="",Tl=ni=0,ys=!1,Hi=[],co=!1,Ms(".dock button").forEach(i=>{i.classList.remove("current"),i.removeAttribute("aria-pressed")}),at("#player").hidden=!0,bs()}function gd(i){let t=oo===0?.016:Math.max(0,Math.min(.12,(i-oo)/1e3));if(oo=i,!_e.dlg.open&&!ys){if(ii+=t,tn){Tl+=t*ao,ni=Math.min(1,Tl/Ue[tn].sec),at("#player i").style.width=ni*100+"%";let d=Ue[tn];d.reveal&&ni>=d.beat&&vh!==d.reveal&&bs(d.reveal),ni>=1&&Jx()}ii>ud&&bs()}Tn=gn.draw(tn,ni,sd?0:ii,t,El);let{lamb:n,bag:s,top:r,zoom:o,unit:a,h:l,w:c}=Tn,h=l<=540?38:Math.max(c<701?135:104,r),u=Math.round(h);at("#app").style.getPropertyValue("--head")!==u+"px"&&at("#app").style.setProperty("--head",u+"px"),at("#bubble").style.opacity=o>1.1&&!tn||_e.dlg.open?"0":"1",at("#bubble").classList.toggle("active",!!tn);for(let[d,f]of[["lamb",n],["bag",s]]){let m=at("#"+d);m.style.left=f.x+"px",m.style.top=f.y+"px",m.hidden=f.r<1,m.style.width=m.style.height=Math.max(48,f.r*2.07)+"px"}bl(hd,Tn,ii,tn,ni,yh,sd),requestAnimationFrame(gd)}function $x(){let i=(e,n,s,r)=>s.map((o,a)=>"<button data-"+e+'="'+a+'" class="'+(r===a?"chosen":"")+'" aria-pressed="'+(r===a)+'">'+bh(n+a)+o+"</button>").join("");Ss(Qe.active?"\uB098\uC758 \uC637\uC7A5":"\uC6A9\uD6C8\uC774\uC758 \uC637\uC7A5","wardrobe",'<h3>\uC758\uC0C1</h3><div class="picker">'+i("wear",Ye.length,fh.map(e=>e.name),so)+'</div><h3>\uC18C\uD488</h3><div class="picker">'+i("hat",Ye.length+4,["\uAE30\uBCF8","\uAC13","\uC120\uAE00\uB77C\uC2A4","\uACE0\uC591\uC774 \uADC0"],ro)+'</div><div class="line"><button class="option" id="shuffle">'+Oe("dice")+'\uB79C\uB364</button><button class="primary" id="apply">\uC785\uACE0 \uB180\uAE30</button></div>');function t(e,n){so=e,ro=n,gn.dress(e,n);for(let[s,r]of[["wear",e],["hat",n]])for(let o of Ms("[data-"+s+"]")){let a=+o.dataset[s]===r;o.classList.toggle("chosen",a),o.setAttribute("aria-pressed",a)}}for(let e of Ms("[data-wear]"))e.onclick=()=>t(+e.dataset.wear,ro);for(let e of Ms("[data-hat]"))e.onclick=()=>t(so,+e.dataset.hat);at("#shuffle").onclick=()=>{let e=(so*4+ro+1+Math.floor(Math.random()*15))%16;t(Math.floor(e/4),e%4)},at("#apply").onclick=()=>{cr(),uo(Tn.x,Tn.y*.88,"dress")}}var Kx=[...new Set(gs.map(i=>i.genre))],jx=["\uAE30\uBCF8","\uC2E0\uC0C1",...Kx,"\uC804\uCCB4"],ad=["grow","envelope","bug","aura","ie","slick","jegi","deploy","phone","fan","logout","cheer"],Qx=[...ad.map(i=>Ue[i]),...gs.filter(i=>!ad.includes(i.id))],ld=i=>i==="\uC2E0\uC0C1"?Qx:i==="\uAE30\uBCF8"?Ye.filter(t=>!t.genre):i==="\uC804\uCCB4"?Ye:gs.filter(t=>t.genre===i),t1=i=>bh(Ye.indexOf(Ue[i])),_h="";function e1(){let i="\uAE30\uBCF8",t=!1;ln=!1,Ss("\uB3D9\uC791 \uBAA8\uC74C","moves",'<div class="line modebar"><button class="option small" id="stories"></button><span id="progress">\uD574 \uBCF8 \uB3D9\uC791 '+Ei.size+" / "+Ye.length+'</span><button id="makeSeq" class="option small">\uC774\uC5B4 \uBD99\uC774\uAE30</button></div><div id="filters" role="group" aria-label="\uB3D9\uC791 \uBD84\uB958">'+jx.map(o=>'<button data-tab="'+o+'">'+o+"</button>").join("")+'</div><div id="sequence" hidden></div><div class="picker" id="list"></div><div class="line playback"><label class="small"><span>\uC18D\uB3C4</span><select aria-label="\uB3D9\uC791 \uC18D\uB3C4" id="speed">'+[.5,1,1.5,2].map(o=>'<option value="'+o+'" '+(ao===o?"selected":"")+">"+o+"\uBC30</option>").join("")+'</select></label><label class="small"><input type="checkbox" id="repeat" '+(co?"checked":"")+'>\uBC18\uBCF5</label><button id="run" class="primary"></button></div>');let e=at("#list"),n=(o=!1)=>{let a=o?0:e.scrollTop,l=ld(i);at("#makeSeq").classList.toggle("chosen",ln),at("#makeSeq").textContent=ln?"\uD55C \uAC1C\uC529 \uBCF4\uAE30":"\uC774\uC5B4 \uBD99\uC774\uAE30",at("#stories").classList.toggle("chosen",t),at("#stories").setAttribute("aria-pressed",t),Un(at("#stories"),Oe("play")+(t?"\uB3D9\uC791 \uBCF4\uAE30":"\uC0C1\uD669\uADF9 "+io.length)),at("#filters").hidden=t;for(let c of Ms("[data-tab]"))c.setAttribute("aria-pressed",c.dataset.tab===i);at("#sequence").hidden=!ln,Un(at("#sequence"),ei.length?ei.map((c,h)=>'<button data-del="'+h+'" aria-label="'+(h+1)+"\uBC88\uC9F8 "+Ue[c].name+' \uBE7C\uAE30">'+(h+1)+". "+Ue[c].name+Oe("close")+"</button>").join(""):'<p class="small">\uB3D9\uC791\uC744 \uCC28\uB840\uB85C \uACE8\uB77C \uBCF4\uC138\uC694. \uCD5C\uB300 8\uAC1C\uAE4C\uC9C0 \uB2F4\uC744 \uC218 \uC788\uC5B4\uC694.</p>'),at("#sequence").scrollLeft=at("#sequence").scrollWidth,e.classList.toggle("stories",t),t?Un(e,io.map(([c,h,u],d)=>{let f=Math.round(u.reduce((m,_)=>m+Ue[_].sec,0)/ao);return'<button class="episode" data-show="'+d+'" aria-label="'+c+" \uC7AC\uC0DD, "+f+'\uCD08"><span class="strip">'+u.slice(0,3).map(t1).join("")+'</span><span class="story-name"><strong>'+c+"</strong><small>"+h+'</small></span><span class="duration">'+Oe("play")+f+"\uCD08</span></button>"}).join("")):Un(e,l.map(c=>{let h=ei.filter(d=>d===c.id).length,u=ln?h:Ei.has(c.id);return dd(c,Ye.indexOf(c),u?'<span class="mark">'+(ln?h:Oe("check"))+"</span>":"")}).join("")),e.scrollTop=a,Un(at("#run"),Oe(ln?"play":"dice")+(ln?"\uC7AC\uC0DD "+ei.length+"/8":t?"\uB79C\uB364 \uD55C \uD3B8":"\uB79C\uB364")),at("#run").disabled=ln&&!ei.length};at("#filters").onclick=o=>{let a=o.target.closest("[data-tab]");a&&(i=a.dataset.tab,n(!0))},at("#stories").onclick=()=>{t=!t,ln=!1,n(!0)},at("#makeSeq").onclick=()=>{ln=!ln,t=!1,n()},at("#sequence").onclick=o=>{let a=o.target.closest("[data-del]");a&&(ei.splice(+a.dataset.del,1),n())};let s=o=>{let a=at("#repeat").checked;_h=o[0],cr(),lr(o[0],o.slice(1),a)};e.onclick=o=>{let a=o.target.closest("[data-show]");if(a){s(io[+a.dataset.show][2]);return}let l=o.target.closest("[data-action]");if(l)if(ln){if(ei.length>=8){at("#sequence").animate([{transform:"translateX(-6px)"},{transform:"translateX(6px)"},{transform:"none"}],170);return}ei.push(l.dataset.action),n()}else s([l.dataset.action])},at("#speed").onchange=o=>{ao=+o.target.value,t&&n()};let r=o=>o[Math.floor(Math.random()*o.length)];at("#run").onclick=()=>{if(ln)return s([...ei]);if(t)return s(r(io.filter(c=>c[2][0]!==_h))[2]);let o=ld(i),a=o.filter(c=>!Ei.has(c.id)),l=a.length?a:o;s([r(l.length>1?l.filter(c=>c.id!==_h):l).id])},n(!0)}var xh=[["\uB3C4\uC804\uC6B4","\uD55C \uBC88 \uB354 \uB20C\uB7EC \uBCF8 \uC9C0\uC6D0 \uBC84\uD2BC\uC774 \uC62C\uD574\uC758 \uD48D\uACBD\uC744 \uBC14\uAFD4\uC694."],["\uD569\uACA9\uC6B4","\uAE30\uB2E4\uB9AC\uB358 \uBA54\uC77C\uC758 \uCCAB \uBB38\uC7A5\uC5D0 \u2018\uCD95\uD558\u2019\uAC00 \uBCF4\uC77C\uC9C0\uB3C4 \uBAB0\uB77C\uC694."],["\uC7AC\uBB3C\uC6B4","\uD1B5\uC7A5\uC5D0 \uB4E4\uC5B4\uC628 \uB3C8\uC774 \uC62C\uD574\uB294 \uC81C\uBC95 \uC624\uB798 \uBA38\uBB3C \uAC70\uC608\uC694."],["\uC5EC\uD589\uC6B4","\uC624\uB798 \uBBF8\uB904 \uB454 \uC5EC\uD589, \uC62C\uD574\uB294 \uCC3D\uAC00 \uC790\uB9AC\uAC00 \uBE44\uC5B4 \uC788\uC5B4\uC694."],["\uC778\uC5F0\uC6B4","\uC624\uB79C\uB9CC\uC5D0 \uBCF4\uB0B8 \uC548\uBD80\uAC00 \uBC18\uAC00\uC6B4 \uC57D\uC18D\uC73C\uB85C \uB3CC\uC544\uC640\uC694."],["\uAC1C\uBC1C\uC6B4","\uC0E4\uC6CC\uD558\uB2E4 \uB5A0\uC624\uB978 \uD55C \uC904\uC774 \uBB35\uC740 \uBC84\uADF8\uB97C \uC7A1\uC544\uC694."],["\uD589\uBCF5\uC6B4","\uB2EC\uB825\uC5D0 \uBE68\uAC04 \uB0A0\uBCF4\uB2E4 \uC6C3\uC744 \uB0A0\uC774 \uB354 \uB9CE\uC544\uC694."],["\uBA39\uC744 \uBCF5","\uC624\uB298 \uB9C8\uC9C0\uB9C9 \uD55C \uC785\uC740 \uC81C\uC77C \uB9DB\uC788\uB294 \uB140\uC11D\uC73C\uB85C \uB0A8\uACA8 \uB480\uC5B4\uC694."],["\uD734\uC2DD\uC6B4","\uC54C\uB78C\uC744 \uC548 \uB9DE\uCDB0\uB3C4 \uB418\uB294 \uD1A0\uC694\uC77C\uC774 \uB298\uC5B4\uB098\uC694."],["\uD589\uC6B4\uC758 \uC591","\uB73B\uBC16\uC758 \uC120\uBB3C\uC774 \uCC3E\uC544\uC62C \uAC70\uC591!"]],wl=-1;function _d(){gn.tap("bag",ii),uo(Tn.bag.x,Tn.bag.y,"lucky"),wl=(wl+1+Math.floor(Math.random()*(xh.length-(wl>=0?1:0))))%xh.length;let[i,t]=xh[wl];Ss("\uC0C8\uD574 \uBCF5\uC8FC\uBA38\uB2C8","fortune",'<div class="fortune"><div class="seal">\u798F</div><strong>'+i+"</strong><p>"+t+'</p></div><div class="line"><button class="option" id="again">'+Oe("dice")+'\uB610 \uBF51\uAE30</button><button class="primary" id="sendWish">\uC5F0\uD558\uC7A5\uC5D0 \uB2F4\uAE30</button></div>'),at("#again").onclick=_d,at("#sendWish").onclick=()=>{lo=t,Th()}}var cd="assets/yonghoon-2027.mp4";function n1(){_e.music.pause(),Ss("\uC6A9\uD6C8\uC774\uC758 \uC0C8\uD574 \uC601\uC0C1","film",'<video id="movie" playsinline controls preload="metadata"></video><p class="small film-info">\uC815\uC7A5 \uC778\uC0AC\uBD80\uD130 \uC138\uBC30, L\uC744 \uAC00\uC838\uAC00, \uADF8\uB79C\uC808, \uC190\uD558\uD2B8\uAE4C\uC9C0 \uB2F4\uC740 16.5\uCD08 \uC601\uC0C1\uC774\uC5D0\uC694.</p><div class="line"><button class="option" id="backToCard">'+Oe("camera")+'\uC5F0\uD558\uC7A5</button><button class="primary" id="saveFilm">'+Oe("save")+"\uC601\uC0C1 \uC800\uC7A5</button></div>");let i=at("#movie");i.src=cd,i.play().catch(()=>{}),at("#saveFilm").onclick=()=>{let t=document.createElement("a");t.href=cd,t.download="\uC6A9\uD6C8\uC774\uC758_\uC0C8\uD574\uC778\uC0AC_2027.mp4",document.body.appendChild(t),t.click(),t.remove()},at("#backToCard").onclick=()=>{i.pause(),qn&&_e.music.play().catch(()=>{}),Th()}}function Th(){let i=gn.photograph(tn,ni,ii);Ss("\uB098\uB9CC\uC758 \uC5F0\uD558\uC7A5","card",'<button class="film-link" id="seeMovie">'+Oe("play")+'\uC0C8\uD574 \uC601\uC0C1 \uBCF4\uAE30</button><canvas id="postcard" width="1080" height="1350"></canvas><div id="letter"><label for="greeting">\uC0C8\uD574 \uC778\uC0AC</label><input id="greeting" type="text" maxlength="48" autocomplete="off"></div><div class="line"><button class="option" id="retake">'+Oe("reset")+'\uB2E4\uC2DC \uCC0D\uAE30</button><button class="primary" id="save">'+Oe("save")+'\uC0AC\uC9C4 \uC800\uC7A5</button></div><p id="result" class="small"></p>'),at("#seeMovie").onclick=n1,at("#seeMovie").hidden=Qe.active;let t=at("#greeting"),e=at("#postcard");t.value=lo;let n=id(e,i,Mh,ii,tn,ni,Qe.active?Qe.name:"\uC6A9\uD6C8"),s=at("#save");s.disabled=!0;async function r(){lo=t.value,await n(lo.trim()||Al),s.disabled=!1}t.oninput=r,r(),at("#retake").onclick=cr;let o=()=>new Promise(a=>e.toBlob(a,"image/png"));s.onclick=async()=>{let a=await o(),l=document.createElement("a");l.href=URL.createObjectURL(a),l.download=Qe.active?"\uB098\uC758_2027_\uC0C8\uD574\uC778\uC0AC.png":"\uC6A9\uD6C8\uC774\uC758_2027_\uC0C8\uD574\uC778\uC0AC.png",document.body.appendChild(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(l.href),3e4),at("#result").textContent="\uC800\uC7A5 \uCC3D\uC774 \uC5F4\uB9AC\uC9C0 \uC54A\uC73C\uBA74 \uC544\uB798 \uC0AC\uC9C4\uC744 \uAE38\uAC8C \uB20C\uB7EC \uC800\uC7A5\uD558\uC138\uC694.";let c=new Image;c.alt="\uC644\uC131\uB41C \uC5F0\uD558\uC7A5",c.src=e.toDataURL(),c.style.cssText="width:100%;border-radius:13px;margin-top:8px",at("#result").appendChild(c)};try{navigator.canShare?.({files:[new File(["ok"],"\uC5F0\uD558\uC7A5.png",{type:"image/png"})]})&&(s.insertAdjacentHTML("afterend",'<button id="share" class="option" aria-label="\uC5F0\uD558\uC7A5 \uACF5\uC720">'+Oe("share")+"</button>"),at("#share").onclick=async()=>{try{await navigator.share({files:[new File([await o()],"\uC0C8\uD574\uC778\uC0AC.png",{type:"image/png"})],title:"2027 \uC0C8\uD574 \uC778\uC0AC"})}catch(a){a.name!=="AbortError"&&(at("#result").textContent="\uC0AC\uC9C4\uC744 \uC800\uC7A5\uD574\uC11C \uBCF4\uB0B4 \uC8FC\uC138\uC694.")}})}catch{}}function i1(){Ss("\uC774\uB807\uAC8C \uB180\uC544 \uBCF4\uC138\uC694","help",'<ul class="how"><li><b>\uB0B4 \uC5BC\uAD74\uB85C \uB180\uAE30</b>\uB0B4 \uC5BC\uAD74\uC5D0\uC11C \uC0AC\uC9C4\uC744 \uACE0\uB974\uACE0 \uB178\uB780 \uC120\uC5D0 \uB208\uC744 \uB9DE\uCD94\uC138\uC694. \uC5BC\uAD74 \uBCC0\uACBD\uC5D0\uC11C \uC9C0\uC6B0\uAC70\uB098 \uD398\uC774\uC9C0\uB97C \uB2EB\uC73C\uBA74 \uC0AC\uC9C4\uC774 \uC0AC\uB77C\uC838\uC694.</li><li><b>\uD55C \uBC14\uD034 \uB3CC\uB824 \uBCF4\uAE30</b>\uD654\uBA74\uC744 \uB04C\uC5B4 \uB3CC\uB9AC\uACE0, \uD720\uC774\uB098 \uB450 \uC190\uAC00\uB77D\uC73C\uB85C \uD06C\uAE30\uB97C \uBC14\uAFD4 \uBCF4\uC138\uC694. \uCE90\uB9AD\uD130\uB97C \uD1A1 \uB204\uB974\uBA74 \uC190\uC744 \uD754\uB4E4\uC5B4\uC694.</li><li><b>\uAF2C\uB9C8 \uC591\uACFC \uBCF5\uC8FC\uBA38\uB2C8</b>\uC591\uC744 \uB20C\uB7EC \uD568\uAED8 \uB6F0\uACE0, \uBCF5\uC8FC\uBA38\uB2C8\uC5D0\uC11C \uBF51\uC740 \uB355\uB2F4\uC744 \uC5F0\uD558\uC7A5\uC5D0 \uB2F4\uC744 \uC218 \uC788\uC5B4\uC694.</li><li><b>\uC0C8 \uB3D9\uC791 \uCC3E\uAE30</b>\uB354\uBCF4\uAE30\uB294 \uD56D\uC0C1 \uAE30\uBCF8 \uB3D9\uC791\uBD80\uD130 \uC5F4\uB824\uC694. \uC2E0\uC0C1\uC744 \uB204\uB974\uBA74 \uC0C8\uB85C \uCD94\uAC00\uD55C 36\uAC1C\uB97C \uBAA8\uC544 \uBCFC \uC218 \uC788\uC5B4\uC694.</li><li><b>\uC0C1\uD669\uADF9 \uD55C \uD3B8 \uBCF4\uAE30</b>\uB354\uBCF4\uAE30\uC5D0\uC11C \uC0C1\uD669\uADF9\uC744 \uB20C\uB7EC \uBCF4\uC138\uC694. \uC5EC\uB7EC \uB3D9\uC791\uC744 \uD55C \uC774\uC57C\uAE30\uB85C \uC774\uC5B4\uC11C \uBCF4\uC5EC \uC918\uC694. \uB79C\uB364\uC740 \uC9C0\uAE08 \uACE0\uB978 \uBD84\uB958\uC5D0\uC11C \uC548 \uBCF8 \uB3D9\uC791\uC744 \uBA3C\uC800 \uBF51\uC544\uC694.</li><li><b>\uB098\uB9CC\uC758 \uC548\uBB34 \uB9CC\uB4E4\uAE30</b>\uB354\uBCF4\uAE30\uC5D0\uC11C \uC774\uC5B4 \uBD99\uC774\uAE30\uB97C \uCF1C\uACE0 \uB3D9\uC791\uC744 \uCC28\uB840\uB85C \uACE0\uB974\uC138\uC694. \uAC19\uC740 \uB3D9\uC791\uB3C4 \uC5EC\uB7EC \uBC88 \uB2F4\uC744 \uC218 \uC788\uC5B4\uC694.</li><li><b>\uB531 \uADF8 \uC21C\uAC04\uC744 \uB0A8\uAE30\uAE30</b>\uB3D9\uC791 \uC911 \uC77C\uC2DC \uC815\uC9C0\uB97C \uB204\uB978 \uB4A4 \uC0AC\uC9C4\uC744 \uCC0D\uC5B4 \uBCF4\uC138\uC694. \uBB38\uAD6C\uB294 48\uC790\uAE4C\uC9C0 \uC4F8 \uC218 \uC788\uC5B4\uC694. \uC6A9\uD6C8\uC774 \uBAA8\uB4DC\uC758 \u2018\uC0C8\uD574 \uC601\uC0C1 \uBCF4\uAE30\u2019\uC5D0\uC11C \uC778\uC0AC \uC601\uC0C1\uB3C4 \uC800\uC7A5\uD560 \uC218 \uC788\uC5B4\uC694.</li><li class="small">\uBC29\uD5A5\uD0A4\uB85C \uD68C\uC804 \xB7 \uC22B\uC790 1~5\uB85C \uB3D9\uC791 \xB7 \uC2A4\uD398\uC774\uC2A4\uB85C \uC77C\uC2DC \uC815\uC9C0 \xB7 R\uB85C \uCD08\uAE30\uD654</li></ul>')}function Eh(){Cl(),ao=1,ei=[],so=ro=0,El=0,yh=null,gn.reset(),md(!1),gn.dress(0,0)}function xd(){tn&&(ys=!ys,Un(at("#pause"),Oe(ys?"play":"pause")),at("#pause").setAttribute("aria-label",ys?"\uB2E4\uC2DC \uC7AC\uC0DD":"\uC77C\uC2DC \uC815\uC9C0"))}function s1(){let i=new Map,t=0,e=!1,n,s,r=()=>{let[l,c]=[...i.values()];return Math.hypot(l.x-c.x,l.y-c.y)},o=l=>Dn.targetScale=Sl(Dn.targetScale*l,.74,1.65),a=_e.stage;a.addEventListener("pointerdown",l=>{l.button===0&&(a.setPointerCapture(l.pointerId),i.set(l.pointerId,{x:l.clientX,y:l.clientY}),i.size===1&&(e=!1,n=l.clientX,s=l.clientY),i.size===2&&(t=r(),e=!0))}),a.addEventListener("pointermove",l=>{if(!i.has(l.pointerId)){l.pointerType==="mouse"&&(El=(l.clientX/Tn.w-.5)*.091);return}let{x:c,y:h}=i.get(l.pointerId);if(i.set(l.pointerId,{x:l.clientX,y:l.clientY}),i.size>1){let u=r();t>0&&o(u/t),t=u;return}e||(e=Math.hypot(l.clientX-n,l.clientY-s)>5),e&&(Dn.targetYaw+=(l.clientX-c)*.012,Dn.targetElev=Sl(Dn.targetElev+(l.clientY-h)*.0039,.061,.56),El=0)}),a.addEventListener("pointerup",l=>{if(!i.has(l.pointerId)||(i.delete(l.pointerId),e))return;let{x:c,y:h,unit:u}=Tn;Math.abs(l.clientX-c)<u&&l.clientY<h&&l.clientY>h-4.6*u?lr("wave"):uo(l.clientX,l.clientY,"star")}),a.addEventListener("lostpointercapture",l=>i.delete(l.pointerId)),a.addEventListener("pointercancel",l=>i.delete(l.pointerId)),a.addEventListener("wheel",l=>{l.preventDefault(),o(Math.exp(-l.deltaY*.001))},{passive:!1}),a.ondblclick=()=>gn.reset(),window.addEventListener("keydown",l=>{if(!(_e.dlg.open||l.ctrlKey||l.metaKey||l.altKey)){if(l.key==="ArrowLeft")Dn.targetYaw-=.22;else if(l.key==="ArrowRight")Dn.targetYaw+=.22;else if(l.key==="ArrowUp")Dn.targetElev=Sl(Dn.targetElev+.067,.061,.56);else if(l.key==="ArrowDown")Dn.targetElev=Sl(Dn.targetElev-.067,.061,.56);else if(l.key==="="||l.key==="+")o(1.1);else if(l.key==="-")o(1/1.1);else if(/^[1-5]$/.test(l.key))lr(Ye[+l.key-1].id);else if(l.key.toLowerCase()==="r")Eh();else if(l.key==="Escape")Cl();else if(l.code==="Space"&&l.target.tagName!=="BUTTON")xd();else return;l.preventDefault()}})}async function r1(){gn=await Kf(_e.stage),Dn=gn.view,gh(),gd(performance.now()),window.addEventListener("resize",gh),at("#sound").onclick=Zx,at("#reset").onclick=Eh,at("#night").onclick=()=>md(!Mh),at("#face").onclick=()=>Oh({panel:Ss,close:cr,apply:od,restore:()=>od(null),current:Qe}),at("#outfit").onclick=$x,at("#more").onclick=e1,at("#lamb").onclick=()=>{gn.tap("lamb",ii),uo(Tn.lamb.x,Tn.lamb.y,"love"),lr("rich"),bs("\uC62C\uD574\uB294 \uB2E4 \uC798\uB420 \uAC70\uC591!",3.2)},at("#bag").onclick=_d,at("#help").onclick=i1,at("#take").onclick=Th,at("#pause").onclick=xd,at("#finish").onclick=Cl,Ms(".dock [data-action]").forEach(i=>i.onclick=()=>lr(i.dataset.action)),s1(),await document.fonts.ready,gh(),_e.loading.hidden=!0,document.addEventListener("visibilitychange",()=>{oo=performance.now(),document.hidden?_e.music.pause():qn&&_e.music.play().catch(()=>{qn=!1,wh()})})}r1().catch(i=>{console.error(i),_e.loading.textContent="3D \uD654\uBA74\uC744 \uC5F4\uC9C0 \uBABB\uD588\uC5B4\uC694. \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uADF8\uB798\uD53D \uAC00\uC18D\uC744 \uCF1C\uACE0 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694."});})();
