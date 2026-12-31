(()=>{var Jh={rotor:[.072,1.9442],vortex:[2.1122,1.5777],jet:[3.7859,.7489],beam:[4.6308,1.1761],camera:[5.9029,.334],bell:[6.3329,1.2807],wood:[7.7096,.3834],fan:[8.189,.3498],applause:[8.6348,1.559]},Co={heli:[[.13,"rotor",.83,.74],[.851,"wood",.53,.73]],tornado:[[.179,"vortex",.88,.643],[.565,"vortex",.42,1.24],[.859,"fan",.49,.68]],mill:[[.213,"fan",.59,.69],[.273,"vortex",.64,.78],[.785,"wood",.58,.76]],launch:[[.193,"wood",.37,.81],[.333,"jet",.86,.92],[.628,"beam",.49,1.57],[.817,"wood",.76,.59]],ram:[[.169,"wood",.24,1.54],[.233,"wood",.32,1.68],[.308,"jet",.91,.76],[.822,"fan",.62,.54]],ball:[[.146,"jet",.61,1.48],...[.305,.444,.584,.723,.863].map((i,t)=>[i,"wood",.64,.73+t*.21])],trio:[[.11,"jet",.65,1.34],[.192,"jet",.5,1.78],[.491,"applause",.55,1.08],[.862,"fan",.41,1.39]],lens:[[.198,"jet",.75,.74],[.544,"camera",.85],[.726,"fan",.49,.79]],pogo:[[.158,"jet",.42,1.46],[.315,"wood",.54,.81],[.338,"jet",.49,1.22],[.518,"wood",.59,.68],[.55,"jet",.63,.9],[.809,"wood",.52,.59]],triple:[[.224,"fan",.61,1.32],[.403,"fan",.69,.93],[.612,"fan",.79,.66],[.745,"applause",.42,1.6]],ufo:[[.118,"beam",.75,.95],[.369,"beam",.56,.69],[.69,"jet",.61,1.15],[.866,"wood",.63,.73]],top:[[.255,"wood",.67,.59],[.289,"rotor",.72,.84],[.889,"fan",.54,1.07]],bow:[[.346,"fan",.21,.73]],sebae:[[.344,"wood",.3,.64],[.668,"bell",.38,.89]],heart:[[.306,"bell",.41,1.19]],takeL:[[.106,"fan",.4,1.09],[.27,"wood",.53,.86],[.488,"wood",.54,1.33],[.706,"wood",.56,.86]],grand:[[.145,"jet",.65,.9],[.353,"wood",.59,.58],[.41,"vortex",.39,1.5],[.739,"applause",.59,1.43]],six:[[.27,"wood",.44,.89],[.535,"wood",.44,1.22]],huss:[[.277,"wood",.52,.66],[.609,"bell",.4,1.11]],cuff:[[.377,"camera",.55,.78]],balance:[[.46,"beam",.39,1.41]],dance:[[.48,"applause",.48,1.08]],wave:[[.278,"fan",.25,1.24]],deep:[[.327,"wood",.25,.74]],cat:[[.368,"bell",.39,1.43]],spin:[[.171,"rotor",.63,.865],[.861,"wood",.51,.75]],disco:[[.541,"applause",.42]],kick:[[.222,"fan",.74,.71]],rich:[[.311,"bell",.53,1.13]],robot:[[.25,"camera",.43,.67],[.527,"camera",.43,1.28]],flip:[[.226,"vortex",.53,1.36],[.727,"wood",.64,.63]],swing:[[.292,"vortex",.45,1.17]],grow:[[.486,"jet",.63,.84]],ie:[[.428,"applause",.55]],phone:[[.195,"bell",.37,1.13],[.344,"bell",.33,1.13]],lookback:[[.439,"camera",.57]],tree:[[.306,"vortex",.51,.86]],knock:[[.285,"wood",.52,.71],[.414,"wood",.51,.735]],aura:[[.419,"bell",.44,.72]],catch:[[.46,"fan",.47,1.11]],brush:[[.571,"bell",.34,1.32]],envelope:[[.541,"fan",.45,1.36]],soup:[[.562,"bell",.48,1.25]],jegi:[[.256,"wood",.42,1.44],[.517,"wood",.47,1.22],[.721,"jet",.46,1.41]],yut:[[.346,"fan",.35],[.654,"wood",.48,.94],[.703,"wood",.52,1.22]],fan:[[.321,"fan",.58,.923]],scroll:[[.421,"applause",.64]],drum:[[.274,"wood",.46,.67],[.484,"wood",.47,.88],[.669,"wood",.48,.72]],kite:[[.558,"jet",.55,.91]],haul:[[.497,"wood",.48,.58]],buffer:[[.65,"beam",.42,1.68]],logout:[[.357,"jet",.52,1.11]],bug:[[.474,"fan",.45],[.68,"jet",.45,1.62]],ping:[[.191,"bell",.41,1.35],[.472,"jet",.5,1.46]],interview:[[.484,"applause",.58]],coffee:[[.532,"beam",.46,1.38]],alarm:[[.356,"bell",.51,1.11],[.466,"bell",.45,1.11]],deploy:[[.193,"wood",.32,1.33],[.652,"bell",.48,1.01]],pay:[[.416,"jet",.59,1.45]],slick:[[.342,"vortex",.38,1.18]],box:[[.302,"wood",.34,.87],[.498,"wood",.34,1.13],[.675,"wood",.39,1.32]],light:[[.472,"beam",.47,1.11]],cheer:[[.394,"applause",.71]],freeze:[[.251,"camera",.63],[.473,"camera",.63],[.714,"camera",.63]],fairy:[[.561,"camera",.63],[.685,"applause",.4,1.53]],mic:[[.578,"wood",.61,.53]],dj:[[.41,"applause",.57,.92]],limbo:[[.611,"fan",.43,1.15]]};function $h(i,t){return i==="ram"&&t>.25&&t<.405?.2:Co[i]?Co[i].length>2?.67:.84:1}var Jd={mute:'<path d="M11 4 5.9 8H3.5Q2 8 2 9.5v5Q2 16 3.5 16h2.4l5.1 4zM16 9.5l5 5m0-5-5 5"/>',sound:'<path d="M11 4 5.9 8H3.5Q2 8 2 9.5v5Q2 16 3.5 16h2.4l5.1 4zM15 9a4.4 4.4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',reset:'<path d="M4 10a8.3 8.3 0 1 1 .6 6.1M4 4.5V10h5.5"/>',camera:'<path d="M4.5 6.5H7L9 3.7h6l2 2.8h2.5a2.4 2.4 0 0 1 2.5 2.4v9a2.4 2.4 0 0 1-2.5 2.4h-15A2.4 2.4 0 0 1 2 18V9a2.4 2.4 0 0 1 2.5-2.5Z"/><circle cx="12" cy="13" r="4"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',drag:'<path d="M5.8 7.8C3.6 9 2 10.2 2 12c0 3.2 4.5 5.5 10 5.5s10-2.3 10-5.5-4.5-5.5-10-5.5m2.5-3-3.2 3 3.2 3"/>',zoom:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M10 7v6m-3-3h6"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9.4a2.9 2.9 0 1 1 4.9 2C12.5 12.5 12 12.5 12 14M12 17h.01"/>',play:'<path d="M6 4v16l13-8Z" fill="currentColor"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',check:'<path d="M4 12.5 10 18 20 6" stroke-width="3"/>',save:'<path d="M5 3h12l4 4v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM7 3v6h9V3M7 20v-6h10v6"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.5 10.5 15 6.6M8.5 13.5l6.5 3.9"/>',dice:'<rect x="3.2" y="3.2" width="17.6" height="17.6" rx="4"/><path stroke-width="3" d="M8 8h.1M16 8h.1M12 12h.1M8 16h.1M16 16h.1"/>'},Kh={portrait:'<path fill="none" stroke="#3164cf" stroke-linecap="round" stroke-width="3.5" d="M5 15V9q0-4 4-4h6m18 0h6q4 0 4 4v6M5 33v6q0 4 4 4h6"/><path fill="#ffbf88" d="M11 19a13 13 0 1 1 26 0v5a13 13 0 0 1-26 0z"/><path fill="#293c6b" d="M10 22Q8 5 24 5q15 0 14 17-9-1-13-9-4 7-15 9"/><circle cx="18" cy="23" r="1.8" fill="#202f52"/><circle cx="29" cy="23" r="1.8" fill="#202f52"/><path d="M20 28q4 5 8 0" stroke="#b44537" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="37" cy="36" r="10" fill="#e94c40" stroke="white" stroke-width="2"/><path d="M37 31v10m-5-5h10" stroke="white" stroke-width="3" stroke-linecap="round"/>',tiles:'<g fill="#435cbc"><rect x="5" y="5" width="16" height="16" rx="5"/><rect x="27" y="5" width="16" height="16" rx="5"/><rect x="5" y="27" width="16" height="16" rx="5"/><rect x="27" y="27" width="16" height="16" rx="5"/></g>',moon:'<path fill="#ef9217" d="M37 33A19 19 0 1 1 18 6a2 2 0 0 1 2 3c-5 14 3 23 17 21 3 0 3 2 0 3"/> <path fill="#ffd34b" d="M37 30C26 44 3 37 6 20A18 18 0 0 1 19 6C12 20 22 33 37 30Z"/><path fill="#658aff" d="M33 2q1 8 9 9-8 2-9 10-1-8-9-10 8-1 9-9"/><path fill="#ffa735" d="M42 17q0 4 5 5-5 1-5 6-1-5-5-6 4-1 5-5"/>',sun:'<circle cx="24" cy="24" r="13" fill="#ffc32e"/><circle cx="21" cy="20" r="6.5" fill="#ffdb58"/><g stroke="#ffa232" stroke-width="4" stroke-linecap="round">'+Array.from({length:8},(i,t)=>'<path d="M24 3v3" transform="rotate('+t*45+' 24 24)"/>').join("")+"</g>",hanbok:'<path d="M17 6 5 12 2 30l10 2 5-10m14-16 12 6 3 18-10 2-5-10" fill="#71b6f7"/><path d="m5 15 9 2-3 13-9-2m41-13-9 2 3 13 9-2" fill="#ff584f"/><path d="m4 19 9 2-1 4-9-2m41-4-9 2 1 4 9-2" fill="#ffdb56"/><path d="m3 23 9 2-1 4-9-2m42-4-9 2 1 4 9-2" fill="#10b7a1"/><path d="M16 7h16l3 8-1 12 4 13q-14 6-28 0l4-13-1-12" fill="#3264c3"/><path d="m18 4 6 9 6-9 4 3-10 13L14 7" fill="#eaf6ff"/><path d="M13 25h22v4H13z" fill="#ffce4c"/><path d="M24 18l-6-2-1 5 6-1-2 14 4-1V20l5 11 3-3-5-8 4 1-1-6" fill="#fa443e"/>'},Be=i=>Kh[i]?'<svg aria-hidden="true" viewBox="0 0 48 48">'+Kh[i]+"</svg>":'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+Jd[i]+"</svg>";function jh(i=document){i.querySelectorAll("[data-icon]").forEach(t=>t.insertAdjacentHTML("afterbegin",Be(t.dataset.icon)))}function Qh(i,t){let e=document.querySelector("#sound"),n=document.querySelector("#mix"),s=document.querySelector("#bgm"),r=document.querySelector("#sfx"),o,a,l,c,h=!1,u=!1,f=!1,d=[!0,!0],m="",x=0,g=0,p=.405,T=!1,y,_=new Set;i.volume=p;function R(){let O=u||f;e.title=O?"\uC18C\uB9AC \uB044\uAE30":"\uC18C\uB9AC \uCF1C\uAE30",e.setAttribute("aria-label",e.title),e.innerHTML=Be(O?"sound":"mute"),s.setAttribute("aria-pressed",u),r.setAttribute("aria-pressed",f),O&&(d=[u,f])}function w(){clearTimeout(c),n.hidden=!0,e.setAttribute("aria-expanded",!1)}function P(O){clearTimeout(c),n.hidden=!1,e.setAttribute("aria-expanded",!0),O.detail&&(c=setTimeout(w,4300))}function I(){if(!o){let O=window.AudioContext||window.webkitAudioContext;if(!O)return;o=new O;try{y=o.createGain(),y.gain.value=p,o.createMediaElementSource(i).connect(y).connect(o.destination),i.volume=1}catch{y=null}}o.state!=="running"&&o.resume().catch(()=>{})}function S(){for(let O of _){let X=o.currentTime;O.amp.gain.setTargetAtTime(0,X,.004),O.source.stop(X+.025)}_.clear(),m="",x=0,h=!1}function M(O,X,H=1,rt=0){let F=a?.[O];if(!f||!F||rt>=F.duration)return;let Z=o.createBufferSource(),it=o.createGain(),W={source:Z,amp:it};Z.buffer=F,Z.playbackRate.value=H,it.gain.value=rt>.025?0:X,rt>.025&&it.gain.linearRampToValueAtTime(X,o.currentTime+.008),Z.connect(it).connect(o.destination),_.add(W),Z.onended=()=>{_.delete(W),Z.disconnect(),it.disconnect()},Z.start(0,rt)}async function D(){let O=await fetch("assets/action.mp3");if(!O.ok)throw Error("Effect track unavailable");let X=await o.decodeAudioData(await O.arrayBuffer()),H=X.sampleRate;return Object.fromEntries(Object.entries(Jh).map(([rt,[F,Z]])=>{let it=Math.round(F*H),W=o.createBuffer(1,Math.round(Z*H),H);return W.copyToChannel(X.getChannelData(0).subarray(it,it+W.length),0),[rt,W]}))}async function v(){try{if(!o)throw Error("Web Audio unavailable");a||(l??(l=D()),a=await l),f&&!document.hidden&&!document.querySelector("dialog[open]")&&!T&&M("bell",.33,1.21)}catch{l=null,f=!1,R(),t("\uD6A8\uACFC\uC74C\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694.")}}function A(O=!0){if(!O||!u||document.hidden){i.pause();return}i.paused&&i.play().catch(X=>{X.name!=="AbortError"&&u&&(u=!1,R(),t("\uC74C\uC545\uC744 \uCF1C\uB824\uBA74 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694."))})}function U(O,X){let H=X&&!f;u=O,f=X,(O||X)&&I(),R(),A(),H&&v(),f||S()}e.onclick=O=>{u||f?U(!1,!1):U(...d),P(O)},s.onclick=O=>{U(!u,f),P(O)},r.onclick=O=>{U(u,!f),P(O)},document.addEventListener("pointerdown",O=>{!n.hidden&&!e.contains(O.target)&&!n.contains(O.target)&&w(),(u||f)&&o?.state==="suspended"&&I()}),document.addEventListener("focusin",O=>{!n.hidden&&!e.contains(O.target)&&!n.contains(O.target)&&w()}),document.addEventListener("keydown",O=>{!n.hidden&&O.key==="Escape"&&(w(),e.focus(),O.stopImmediatePropagation())},!0);function Y(O,X,H,rt){T=!!O&&H&&!document.hidden;let F=.405*(f&&T?$h(O.id,X):1);if(Math.abs(F-p)>.002&&(p+=(F-p)*(F<p?.31:.117),y?y.gain.setTargetAtTime(p,o.currentTime,.012):i.volume=p),!T||!f||!a){h&&S();return}(m!==O.id||rt!==g)&&(S(),m=O.id,g=rt,h=!0);let Z=Co[O.id]||[];for(;x<Z.length&&Z[x][0]<=X;){let[it,W,pt,mt=1]=Z[x++];M(W,pt,mt*rt,(X-it)*O.sec*mt)}}return{stop:S,tick:Y,background:A,closeMixer:w}}var tn=i=>document.querySelector(i),Ro=(i,t,e)=>Math.max(t,Math.min(e,i)),nu=Math.PI/180,tu=new Path2D("M112 265 C76 265 58 245 42 198 C24 199 13 151 22 136 C3 58 35 3 103 13 C163 -18 229 47 201 137 C218 160 197 201 181 198 C166 244 143 265 112 265 Z"),iu=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e};async function $d(i,t){if(location.protocol==="file:"||document.querySelector('meta[name="offline"]'))return null;let e=o=>new URL("fit/"+o,document.baseURI).href,n={wasmLoaderPath:e("vision_wasm_internal.js"),wasmBinaryPath:e("vision_wasm_internal.wasm")},{FaceLandmarker:s}=await import(e("vision_bundle.mjs"));if(t())return null;let r=await s.createFromOptions(n,{baseOptions:{modelAssetPath:e("face_landmarker.task"),delegate:"CPU"},runningMode:"IMAGE",numFaces:1,minFaceDetectionConfidence:.48});try{if(t())return null;let{width:o,height:a}=i,l=r.detect(i)?.faceLandmarks?.[0];if(!l)return null;let c=I=>[l[I].x*o,l[I].y*a],h=c(468),u=c(473),f=(h[0]+u[0])*.5,d=(h[1]+u[1])*.5,m=Math.atan2(h[1]-u[1],u[0]-h[0]),x=Math.cos(m),g=Math.sin(m),p=I=>{let[S,M]=c(I);return(S-f)*x-(M-d)*g},y=Math.max(1,(I=>{let[S,M]=c(I);return(M-d)*x+(S-f)*g})(152)),_=p(454)-p(234),R=Math.max(120/y,159/Math.max(1,_));if(!Number.isFinite(R)||R>14||_<=0)return null;let w=112-(p(234)+p(454))*R*.39,P=145-Math.max(0,y*R-119)*.5;return{x:w,y:P,anchorX:f,anchorY:d,zoom:1,base:R,angle:m/nu,mirror:1}}finally{r.close()}}async function Kd(i){let t=URL.createObjectURL(i);try{let e=new Image;e.src=t,await e.decode();let n=Math.min(1,2048/Math.max(e.naturalWidth,e.naturalHeight)),s=iu(Math.max(1,Math.round(e.naturalWidth*n)),Math.max(1,Math.round(e.naturalHeight*n))),r=s.getContext("2d");return r.imageSmoothingQuality="high",r.drawImage(e,0,0,s.width,s.height),s}finally{URL.revokeObjectURL(t)}}function eu(i,t,e,n){let s=i.getContext("2d"),r=i.width/224;s.setTransform(r,0,0,r,0,0),s.fillStyle="#222531",s.fillRect(0,0,224,272);let{x:o,y:a,anchorX:l,anchorY:c,zoom:h,base:u,angle:f,mirror:d}=e;if(s.save(),s.translate(o,a),s.scale(h*u*d,h*u),s.rotate(f*nu),s.imageSmoothingQuality="high",s.drawImage(t,-l,-c),s.restore(),n){s.save();let m=new Path2D(tu);m.rect(0,0,224,272),s.fillStyle="#071b42ae",s.fill(m,"evenodd"),s.lineWidth=2,s.strokeStyle="#fcfcff",s.stroke(tu),s.lineWidth=1,s.strokeStyle="#ffffffc2",s.setLineDash([4,4]),s.beginPath(),s.moveTo(38,145),s.lineTo(186,145),s.stroke(),s.setLineDash([]),s.lineWidth=1.65,s.strokeStyle="#ffca44";for(let x of[80,144])s.beginPath(),s.ellipse(x,145,18,10,0,0,Math.PI*2),s.stroke();s.restore()}}function su({panel:i,close:t,apply:e,restore:n,current:s}){i("\uB0B4 \uC5BC\uAD74\uB85C \uB180\uAE30","portrait",'<p id="privacy">\uC0AC\uC9C4\uC740 \uC774 \uAE30\uAE30\uC5D0\uC11C\uB9CC \uCC98\uB9AC\uD574\uC694. \uC11C\uBC84\uC5D0 \uBCF4\uB0B4\uAC70\uB098 \uBE0C\uB77C\uC6B0\uC800\uC5D0 \uC800\uC7A5\uD558\uC9C0 \uC54A\uC544\uC694.</p><div class="pick-area"><input hidden id="localPhoto" type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/heic,image/heif"><button id="pickPhoto" class="wide"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="26" height="23" rx="5"/><circle cx="12" cy="14" r="3"/><path d="m4 25 7-5 4 3 7-8 7 7M23 2v8m-4-4h8" /></svg><span>\uC815\uBA74 \uC0AC\uC9C4 \uACE0\uB974\uAE30</span></button></div><p role="status" id="fitMsg" class="small">\uC5BC\uAD74 \uC804\uCCB4\uC640 \uBA38\uB9AC\uCE74\uB77D\uC774 \uBCF4\uC774\uB294 \uBC1D\uC740 \uC0AC\uC9C4\uC774 \uC88B\uC544\uC694.</p><div id="fitArea" hidden><div class="editphoto"><canvas id="cropper" width="672" height="816" aria-label="\uC0AC\uC9C4\uC744 \uB04C\uC5B4 \uB208 \uC704\uCE58\uB97C \uB9DE\uCD94\uC138\uC694"></canvas><div class="fit-controls"><label>\uD06C\uAE30<input id="fitZoom" aria-label="\uC0AC\uC9C4 \uD06C\uAE30" type="range" min=".32" max="3.6" step=".005" value="1"></label><label>\uAC01\uB3C4<input id="fitAngle" aria-label="\uC0AC\uC9C4 \uAC01\uB3C4" type="range" min="-180" max="180" step="1" value="0"></label><button id="mirror" class="option small">\uC88C\uC6B0 \uBC18\uC804</button><button id="recenter" class="option small">\uB2E4\uC2DC \uB9DE\uCDA4</button></div></div><label for="nickname">\uC5F0\uD558\uC7A5\uC5D0 \uC4F8 \uC774\uB984</label><input type="text" maxlength="7" autocomplete="off" placeholder="\uC774\uB984 \uB610\uB294 \uBCC4\uBA85 (\uC120\uD0DD)" id="nickname"><button class="wide primary" id="tryFace">\uB0B4 \uC5BC\uAD74\uB85C \uC2DC\uC791</button></div><button id="returnHost" class="wide option" '+(s.active?"":"hidden")+">\uB0B4 \uC0AC\uC9C4 \uC9C0\uC6B0\uACE0 \uC6A9\uD6C8\uC774\uB85C \uB3CC\uC544\uAC00\uAE30</button>");let r=tn("#localPhoto"),o=tn("#cropper"),a=tn("#fitZoom"),l=tn("#fitAngle"),c=tn("#fitMsg"),h=tn("#fitArea"),u=tn("#pickPhoto");tn("#nickname").value=s.name,tn("#returnHost").onclick=()=>{n(),t()};let f,d,m,x=0,g=!1,p=()=>!tn("#panel").open||!o.isConnected,T=()=>{!d||!f||(a.value=d.zoom,l.value=d.angle,eu(o,f,d,!0))},y=()=>{g=!0,c.textContent="\uC0AC\uC9C4\uC744 \uB04C\uC5B4 \uC591\uCABD \uB208\uC744 \uB178\uB780 \uD0C0\uC6D0\uC5D0 \uB9DE\uCDB0 \uBCF4\uC138\uC694."};u.onclick=()=>r.click(),r.onchange=async()=>{let w=r.files?.[0];if(r.value="",!w)return;let P=++x,I=()=>p()||P!==x;c.textContent="\uC0AC\uC9C4\uC744 \uC5EC\uB294 \uC911\uC774\uC5D0\uC694.",h.hidden=!0,f=null,d=m=null,g=!1;try{let v=await Kd(w);if(I())return;f=v}catch{I()||(c.textContent="\uC774 \uC0AC\uC9C4\uC744 \uC77D\uC744 \uC218 \uC5C6\uC5B4\uC694. JPG\uB098 PNG \uD30C\uC77C\uB85C \uB2E4\uC2DC \uACE8\uB77C \uC8FC\uC138\uC694.");return}if(I())return;let S=f.width,M=f.height;m={anchorX:S/2,anchorY:M*.41,x:112,y:145,zoom:1,base:Math.max(224/S,272/M)*1.23,angle:0,mirror:1},d={...m},h.hidden=!1,T(),u.classList.add("compact"),u.querySelector("span").textContent="\uB2E4\uB978 \uC0AC\uC9C4 \uACE0\uB974\uAE30",c.textContent="\uB208\uACFC \uD131 \uC704\uCE58\uB97C \uCC3E\uACE0 \uC788\uC5B4\uC694. \uC9C1\uC811 \uC870\uC808\uD574\uB3C4 \uB3FC\uC694.";let D=null;try{D=await $d(f,I)}catch{}I()||(D&&(m=D),g||(d={...m},T(),c.textContent=D?"\uC790\uB3D9\uC73C\uB85C \uB9DE\uCDC4\uC5B4\uC694. \uB208\uC774 \uB178\uB780 \uD0C0\uC6D0 \uC548\uC5D0 \uC788\uB294\uC9C0 \uD655\uC778\uD574 \uC8FC\uC138\uC694.":"\uC0AC\uC9C4\uC744 \uB04C\uC5B4 \uC591\uCABD \uB208\uC744 \uB178\uB780 \uD0C0\uC6D0\uC5D0 \uB9DE\uCDB0 \uBCF4\uC138\uC694."))};let _=new Map,R=()=>{let[w,P]=[..._.values()];return Math.hypot(w[0]-P[0],w[1]-P[1])};o.onpointerdown=w=>{o.setPointerCapture(w.pointerId),_.set(w.pointerId,[w.clientX,w.clientY])},o.onpointermove=w=>{if(!d||!_.has(w.pointerId))return;let[P,I]=_.get(w.pointerId),S=224/o.getBoundingClientRect().width,M=_.size===2?R():0;_.set(w.pointerId,[w.clientX,w.clientY]),M>0?d.zoom=Ro(d.zoom*R()/M,+a.min,+a.max):(d.x=Ro(d.x+(w.clientX-P)*S,-160,390),d.y=Ro(d.y+(w.clientY-I)*S,-160,420)),y(),T()},o.onlostpointercapture=w=>_.delete(w.pointerId),o.onwheel=w=>{w.preventDefault(),d.zoom=Ro(d.zoom*Math.exp(-w.deltaY*.001),+a.min,+a.max),y(),T()},a.oninput=()=>{d.zoom=+a.value,y(),T()},l.oninput=()=>{d.angle=+l.value,y(),T()},tn("#mirror").onclick=()=>{d.mirror*=-1,y(),T()},tn("#recenter").onclick=()=>{d={...m},g=!1,T()},tn("#tryFace").onclick=()=>{if(!f)return;let w=iu(896,1088);eu(w,f,d,!1);let P=tn("#nickname").value.trim().replace(/\s+/g," ");e(w,P),t()},tn("#panel").addEventListener("close",()=>{++x,f&&(f.width=f.height=1),f=d=m=null,o.width=1,r.value="",o.isConnected&&tn("#content").replaceChildren()},{once:!0})}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Lu=0,Rc=1,Du=2;var Ic=1,Uu=2,ei=3,vi=0,un=1,Ye=2,wi=0,rs=1,Pc=2,Lc=3,Dc=4,Nu=5,ki=100,Fu=101,Ou=102,Bu=103,ku=104,zu=200,Vu=201,Hu=202,Gu=203,ra=204,oa=205,Wu=206,Xu=207,qu=208,Yu=209,Zu=210,Ju=211,$u=212,Ku=213,ju=214,Fa=0,Oa=1,Ba=2,os=3,ka=4,za=5,Va=6,Ha=7,Uc=0,Qu=1,tf=2,Ti=0,ef=1,nf=2,sf=3,rf=4,of=5,af=6,lf=7;var Nc=300,gs=301,xs=302,Ga=303,Wa=304,lo=306,aa=1e3,Bi=1001,la=1002,Nn=1003,cf=1004;var co=1005;var Gn=1006,Xa=1007;var Xi=1008;var Xn=1009,Fc=1010,Oc=1011,ar=1012,qa=1013,qi=1014,ni=1015,lr=1016,Ya=1017,Za=1018,cr=1020,Bc=35902,kc=35899,zc=1021,Vc=1022,Fn=1023,$s=1026,hr=1027,Hc=1028,Ja=1029,Gc=1030,$a=1031;var Ka=1033,ho=33776,uo=33777,fo=33778,po=33779,ja=35840,Qa=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37808,ol=37809,al=37810,ll=37811,cl=37812,hl=37813,ul=37814,fl=37815,dl=37816,pl=37817,ml=37818,gl=37819,xl=37820,_l=37821,vl=36492,yl=36494,Ml=36495,bl=36283,Sl=36284,wl=36285,Tl=36286;var Lr=2300,ca=2301,na=2302,_c=2400,vc=2401,yc=2402;var hf=3200,uf=3201;var Wc=0,ff=1,Ei="",qe="srgb",as="srgb-linear",Dr="linear",ge="srgb";var is=7680;var Mc=519,df=512,pf=513,mf=514,Xc=515,gf=516,xf=517,_f=518,vf=519,bc=35044;var qc="300 es",Hn=2e3,Ur=2001;var yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ia=Math.PI/180,ha=180/Math.PI;function ur(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function jd(i,t){return(i%t+t)%t}function Wl(i,t,e){return(1-e)*i+e*t}function Sr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Et=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,T=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let R=Math.sqrt(y),w=Math.atan2(R,p*T);g=Math.sin(g*w)/R,a=Math.sin(a*w)/R}let _=a*T;if(l=l*g+f*_,c=c*g+d*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xl.copy(this).projectOnVector(t),this.sub(Xl)}reflect(t){return this.sub(Xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xl=new B,ru=new Mi,Qt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],T=s[1],y=s[4],_=s[7],R=s[2],w=s[5],P=s[8];return r[0]=o*x+a*T+l*R,r[3]=o*g+a*y+l*w,r[6]=o*p+a*_+l*P,r[1]=c*x+h*T+u*R,r[4]=c*g+h*y+u*w,r[7]=c*p+h*_+u*P,r[2]=f*x+d*T+m*R,r[5]=f*g+d*y+m*w,r[8]=f*p+d*_+m*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ql.makeScale(t,e)),this}rotate(t){return this.premultiply(ql.makeRotation(-t)),this}translate(t,e){return this.premultiply(ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ql=new Qt;function Yc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yf(){let i=Ks("canvas");return i.style.display="block",i}var ou={};function js(i){i in ou||(ou[i]=!0,console.warn(i))}function Mf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var au=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qd(){let i={enabled:!0,workingColorSpace:as,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[as]:{primaries:t,whitePoint:n,transfer:Dr,toXYZ:au,fromXYZ:lu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:au,fromXYZ:lu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var fe=Qd();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fs,ua=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fs===void 0&&(Fs=Ks("canvas")),Fs.width=t.width,Fs.height=t.height;let s=Fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tp=0,Qs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yl(s[o].image)):r.push(Yl(s[o]))}else r=Yl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ep=0,Zl=new B,cn=class i extends yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bi,s=Bi,r=Gn,o=Xi,a=Fn,l=Xn,c=i.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=ur(),this.name="",this.source=new Qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zl).x}get height(){return this.source.getSize(Zl).y}get depth(){return this.source.getSize(Zl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case aa:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case la:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case aa:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case la:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Nc;cn.DEFAULT_ANISOTROPY=1;var Le=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,R=(p+1)/2,w=(h+f)/4,P=(u+x)/4,I=(m+g)/4;return y>_&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=P/n):_>R?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=I/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=P/r,s=I/r),this.set(n,s,r,e),this}let T=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(g-m)/T,this.y=(u-x)/T,this.z=(f-h)/T,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fa=class extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new cn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends fa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Nr=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var da=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Io.copy(n.boundingBox)),Io.applyMatrix4(t.matrixWorld),this.union(Io)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wr),Po.subVectors(this.max,wr),Os.subVectors(t.a,wr),Bs.subVectors(t.b,wr),ks.subVectors(t.c,wr),Li.subVectors(Bs,Os),Di.subVectors(ks,Bs),Qi.subVectors(Os,ks);let e=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-Qi.z,Qi.y,Li.z,0,-Li.x,Di.z,0,-Di.x,Qi.z,0,-Qi.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-Qi.y,Qi.x,0];return!Jl(e,Os,Bs,ks,Po)||(e=[1,0,0,0,1,0,0,0,1],!Jl(e,Os,Bs,ks,Po))?!1:(Lo.crossVectors(Li,Di),e=[Lo.x,Lo.y,Lo.z],Jl(e,Os,Bs,ks,Po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new B,new B,new B,new B,new B,new B,new B,new B],kn=new B,Io=new zi,Os=new B,Bs=new B,ks=new B,Li=new B,Di=new B,Qi=new B,wr=new B,Po=new B,Lo=new B,ts=new B;function Jl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ts.fromArray(i,r);let a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var np=new zi,Tr=new B,$l=new B,ls=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):np.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($l.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add($l)),this.expandByPoint(Tr.copy(t.center).sub($l))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fi=new B,Kl=new B,Do=new B,Ui=new B,jl=new B,Uo=new B,Ql=new B,Fr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Kl.copy(t).add(e).multiplyScalar(.5),Do.copy(e).sub(t).normalize(),Ui.copy(this.origin).sub(Kl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Do),a=Ui.dot(this.direction),l=-Ui.dot(Do),c=Ui.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Kl).addScaledVector(Do,f),d}intersectSphere(t,e){fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){jl.subVectors(e,t),Uo.subVectors(n,t),Ql.crossVectors(jl,Uo);let o=this.direction.dot(Ql),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ui.subVectors(this.origin,t);let l=a*this.direction.dot(Uo.crossVectors(Ui,Uo));if(l<0)return null;let c=a*this.direction.dot(jl.cross(Ui));if(c<0||l+c>o)return null;let h=-a*Ui.dot(Ql);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,x,g)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),o=1/zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ip,t,sp)}lookAt(t,e,n){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ni.crossVectors(n,wn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ni.crossVectors(n,wn)),Ni.normalize(),No.crossVectors(wn,Ni),s[0]=Ni.x,s[4]=No.x,s[8]=wn.x,s[1]=Ni.y,s[5]=No.y,s[9]=wn.y,s[2]=Ni.z,s[6]=No.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],T=n[3],y=n[7],_=n[11],R=n[15],w=s[0],P=s[4],I=s[8],S=s[12],M=s[1],D=s[5],v=s[9],A=s[13],U=s[2],Y=s[6],O=s[10],X=s[14],H=s[3],rt=s[7],F=s[11],Z=s[15];return r[0]=o*w+a*M+l*U+c*H,r[4]=o*P+a*D+l*Y+c*rt,r[8]=o*I+a*v+l*O+c*F,r[12]=o*S+a*A+l*X+c*Z,r[1]=h*w+u*M+f*U+d*H,r[5]=h*P+u*D+f*Y+d*rt,r[9]=h*I+u*v+f*O+d*F,r[13]=h*S+u*A+f*X+d*Z,r[2]=m*w+x*M+g*U+p*H,r[6]=m*P+x*D+g*Y+p*rt,r[10]=m*I+x*v+g*O+p*F,r[14]=m*S+x*A+g*X+p*Z,r[3]=T*w+y*M+_*U+R*H,r[7]=T*P+y*D+_*Y+R*rt,r[11]=T*I+y*v+_*O+R*F,r[15]=T*S+y*A+_*X+R*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],T=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,y=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,_=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,R=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,w=e*T+n*y+s*_+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/w;return t[0]=T*P,t[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*P,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*P,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*P,t[4]=y*P,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*P,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*P,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*P,t[8]=_*P,t[9]=(m*u*r-h*x*r-m*n*d+e*x*d+h*n*p-e*u*p)*P,t[10]=(o*x*r-m*a*r+m*n*c-e*x*c-o*n*p+e*a*p)*P,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*P,t[12]=R*P,t[13]=(h*x*s-m*u*s+m*n*f-e*x*f-h*n*g+e*u*g)*P,t[14]=(m*a*s-o*x*s-m*n*l+e*x*l+o*n*g-e*a*g)*P,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,T=l*c,y=l*h,_=l*u,R=n.x,w=n.y,P=n.z;return s[0]=(1-(x+p))*R,s[1]=(d+_)*R,s[2]=(m-y)*R,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+p))*w,s[6]=(g+T)*w,s[7]=0,s[8]=(m+y)*P,s[9]=(g-T)*P,s[10]=(1-(f+x))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),a=zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);let c=1/r,h=1/o,u=1/a;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,e.setFromRotationMatrix(zn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Hn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Hn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ur)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Hn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Hn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ur)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zs=new B,zn=new Te,ip=new B(0,0,0),sp=new B(1,1,1),Ni=new B,No=new B,wn=new B,cu=new Te,hu=new Mi,Wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hu.setFromEuler(this),this.setFromQuaternion(hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rp=0,uu=new B,Vs=new Mi,di=new Te,Fo=new B,Er=new B,op=new B,ap=new Mi,fu=new B(1,0,0),du=new B(0,1,0),pu=new B(0,0,1),mu={type:"added"},lp={type:"removed"},Hs={type:"childadded",child:null},tc={type:"childremoved",child:null},$e=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Wn,n=new Mi,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new Qt}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(fu,t)}rotateY(t){return this.rotateOnAxis(du,t)}rotateZ(t){return this.rotateOnAxis(pu,t)}translateOnAxis(t,e){return uu.copy(t).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fu,t)}translateY(t){return this.translateOnAxis(du,t)}translateZ(t){return this.translateOnAxis(pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fo.copy(t):Fo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Er,Fo,this.up):di.lookAt(Fo,Er,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(di),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mu),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lp),tc.child=t,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mu),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};$e.DEFAULT_UP=new B(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new B,pi=new B,ec=new B,mi=new B,Gs=new B,Ws=new B,gu=new B,nc=new B,ic=new B,sc=new B,rc=new Le,oc=new Le,ac=new Le,gi=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vn.subVectors(s,e),pi.subVectors(n,e),ec.subVectors(t,e);let o=Vn.dot(Vn),a=Vn.dot(pi),l=Vn.dot(ec),c=pi.dot(pi),h=pi.dot(ec),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return rc.setScalar(0),oc.setScalar(0),ac.setScalar(0),rc.fromBufferAttribute(t,e),oc.fromBufferAttribute(t,n),ac.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(rc,r.x),o.addScaledVector(oc,r.y),o.addScaledVector(ac,r.z),o}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),pi.subVectors(t,e),Vn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Vn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Gs.subVectors(s,n),Ws.subVectors(r,n),nc.subVectors(t,n);let l=Gs.dot(nc),c=Ws.dot(nc);if(l<=0&&c<=0)return e.copy(n);ic.subVectors(t,s);let h=Gs.dot(ic),u=Ws.dot(ic);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Gs,o);sc.subVectors(t,r);let d=Gs.dot(sc),m=Ws.dot(sc);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Ws,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return gu.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(gu,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(Gs,o).addScaledVector(Ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Oo={h:0,s:0,l:0};function lc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=jd(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=lc(o,r,t+1/3),this.g=lc(o,r,t),this.b=lc(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=bf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return fe.workingToColorSpace(nn.copy(this),t),Math.round(oe(nn.r*255,0,255))*65536+Math.round(oe(nn.g*255,0,255))*256+Math.round(oe(nn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(nn.copy(this),e);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=qe){fe.workingToColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,s=nn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(Oo);let n=Wl(Fi.h,Oo.h,e),s=Wl(Fi.s,Oo.s,e),r=Wl(Fi.l,Oo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new ee;ee.NAMES=bf;var cp=0,bi=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=rs,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ra,this.blendDst=oa,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ra&&(n.blendSrc=this.blendSrc),this.blendDst!==oa&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},He=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new B,Bo=new Et,hp=0,ln=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bc,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bo.fromBufferAttribute(this,e),Bo.applyMatrix3(t),this.setXY(e,Bo.x,Bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Sr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Sr(e,this.array)),e}setX(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Sr(e,this.array)),e}setY(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Sr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Sr(e,this.array)),e}setW(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),s=mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bc&&(t.usage=this.usage),t}};var Br=class extends ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var kr=class extends ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends ln{constructor(t,e,n){super(new Float32Array(t),e,n)}},up=0,Un=new Te,cc=new $e,Xs=new B,Tn=new zi,Ar=new zi,Xe=new B,ke=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yc(t)?kr:Br)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return cc.lookAt(t),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(Tn.min,Ar.min),Tn.expandByPoint(Xe),Xe.addVectors(Tn.max,Ar.max),Tn.expandByPoint(Xe)):(Tn.expandByPoint(Ar.min),Tn.expandByPoint(Ar.max))}Tn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xe.fromBufferAttribute(a,c),l&&(Xs.fromBufferAttribute(t,c),Xe.add(Xs)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new B,l[I]=new B;let c=new B,h=new B,u=new B,f=new Et,d=new Et,m=new Et,x=new B,g=new B;function p(I,S,M){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let D=1/(d.x*m.y-m.x*d.y);isFinite(D)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(D),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(D),a[I].add(x),a[S].add(x),a[M].add(x),l[I].add(g),l[S].add(g),l[M].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,S=T.length;I<S;++I){let M=T[I],D=M.start,v=M.count;for(let A=D,U=D+v;A<U;A+=3)p(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let y=new B,_=new B,R=new B,w=new B;function P(I){R.fromBufferAttribute(s,I),w.copy(R);let S=a[I];y.copy(S),y.sub(R.multiplyScalar(R.dot(S))).normalize(),_.crossVectors(w,S);let D=_.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,D)}for(let I=0,S=T.length;I<S;++I){let M=T[I],D=M.start,v=M.count;for(let A=D,U=D+v;A<U;A+=3)P(t.getX(A+0)),P(t.getX(A+1)),P(t.getX(A+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new ln(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xu=new Te,es=new Fr,ko=new ls,_u=new B,zo=new B,Vo=new B,Ho=new B,hc=new B,Go=new B,vu=new B,Wo=new B,xn=class extends $e{constructor(t=new ke,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Go.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(hc.fromBufferAttribute(u,t),o?Go.addScaledVector(hc,h):Go.addScaledVector(hc.sub(e),h))}e.add(Go)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(ko.containsPoint(es.origin)===!1&&(es.intersectSphere(ko,_u)===null||es.origin.distanceToSquared(_u)>(t.far-t.near)**2))&&(xu.copy(r).invert(),es.copy(t.ray).applyMatrix4(xu),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],T=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=T,R=y;_<R;_+=3){let w=a.getX(_),P=a.getX(_+1),I=a.getX(_+2);s=Xo(this,p,t,n,c,h,u,w,P,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let T=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);s=Xo(this,o,t,n,c,h,u,T,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],T=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=T,R=y;_<R;_+=3){let w=_,P=_+1,I=_+2;s=Xo(this,p,t,n,c,h,u,w,P,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let T=g,y=g+1,_=g+2;s=Xo(this,o,t,n,c,h,u,T,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function fp(i,t,e,n,s,r,o,a){let l;if(t.side===un?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===vi,a),l===null)return null;Wo.copy(a),Wo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Wo);return c<e.near||c>e.far?null:{distance:c,point:Wo.clone(),object:i}}function Xo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,zo),i.getVertexPosition(l,Vo),i.getVertexPosition(c,Ho);let h=fp(i,t,e,n,zo,Vo,Ho,vu);if(h){let u=new B;gi.getBarycoord(vu,zo,Vo,Ho,u),s&&(h.uv=gi.getInterpolatedAttribute(s,a,l,c,u,new Et)),r&&(h.uv1=gi.getInterpolatedAttribute(r,a,l,c,u,new Et)),o&&(h.normal=gi.getInterpolatedAttribute(o,a,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new B,materialIndex:0};gi.getNormal(zo,Vo,Ho,f.normal),h.face=f,h.barycoord=u}return h}var Si=class i extends ke{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function m(x,g,p,T,y,_,R,w,P,I,S){let M=_/P,D=R/I,v=_/2,A=R/2,U=w/2,Y=P+1,O=I+1,X=0,H=0,rt=new B;for(let F=0;F<O;F++){let Z=F*D-A;for(let it=0;it<Y;it++){let W=it*M-v;rt[x]=W*T,rt[g]=Z*y,rt[p]=U,c.push(rt.x,rt.y,rt.z),rt[x]=0,rt[g]=0,rt[p]=w>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(it/P),u.push(1-F/I),X+=1}}for(let F=0;F<I;F++)for(let Z=0;Z<P;Z++){let it=f+Z+Y*F,W=f+Z+Y*(F+1),pt=f+(Z+1)+Y*(F+1),mt=f+(Z+1)+Y*F;l.push(it,W,mt),l.push(W,pt,mt),H+=6}a.addGroup(d,H,S),d+=H,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=_s(i[e]);for(let s in n)t[s]=n[s]}return t}function dp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Sf={clone:_s,merge:sn},pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},zr=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new B,yu=new Et,Mu=new Et,gn=class extends zr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,yu,Mu),e.subVectors(Mu,yu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ia*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qs=-90,Ys=1,pa=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(qs,Ys,t,e);s.layers=this.layers,this.add(s);let r=new gn(qs,Ys,t,e);r.layers=this.layers,this.add(r);let o=new gn(qs,Ys,t,e);o.layers=this.layers,this.add(o);let a=new gn(qs,Ys,t,e);a.layers=this.layers,this.add(a);let l=new gn(qs,Ys,t,e);l.layers=this.layers,this.add(l);let c=new gn(qs,Ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Vr=class extends cn{constructor(t=[],e=gs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ma=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Si(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:wi});r.uniforms.tEquirect.value=e;let o=new xn(s,r),a=e.minFilter;return e.minFilter===Xi&&(e.minFilter=Gn),new pa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},xi=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},gp={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Hr=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var uc=new B,xp=new B,_p=new Qt,Qn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=uc.subVectors(n,e).cross(xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(uc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_p.getNormalMatrix(t),s=this.coplanarPoint(uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new ls,vp=new Et(.5,.5),qo=new B,er=class{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],T=r[12],y=r[13],_=r[14],R=r[15];if(s[0].setComponents(c-o,d-h,p-m,R-T).normalize(),s[1].setComponents(c+o,d+h,p+m,R+T).normalize(),s[2].setComponents(c+a,d+u,p+x,R+y).normalize(),s[3].setComponents(c-a,d-u,p-x,R-y).normalize(),n)s[4].setComponents(l,f,g,_).normalize(),s[5].setComponents(c-l,d-f,p-g,R-_).normalize();else if(s[4].setComponents(c-l,d-f,p-g,R-_).normalize(),e===Hn)s[5].setComponents(c+l,d+f,p+g,R+_).normalize();else if(e===Ur)s[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=vp.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(qo.x=s.normal.x>0?t.max.x:t.min.x,qo.y=s.normal.y>0?t.max.y:t.min.y,qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var nr=class extends bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ga=new B,xa=new B,bu=new Te,Cr=new Fr,Yo=new ls,fc=new B,Su=new B,_a=class extends $e{constructor(t=new ke,e=new nr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ga.fromBufferAttribute(e,s-1),xa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ga.distanceTo(xa);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,t.ray.intersectsSphere(Yo)===!1)return;bu.copy(s).invert(),Cr.copy(t.ray).applyMatrix4(bu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=h.getX(x),T=h.getX(x+1),y=Zo(this,t,Cr,l,p,T,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Zo(this,t,Cr,l,x,g,m-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=Zo(this,t,Cr,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Zo(this,t,Cr,l,m-1,d,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(ga.fromBufferAttribute(a,s),xa.fromBufferAttribute(a,r),e.distanceSqToSegment(ga,xa,fc,Su)>n)return;fc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fc);if(!(c<t.near||c>t.far))return{distance:c,point:Su.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var wu=new B,Tu=new B,Gr=class extends _a{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)wu.fromBufferAttribute(e,s),Tu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+wu.distanceTo(Tu);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var cs=class extends cn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wr=class extends cn{constructor(t,e,n=qi,s,r,o,a=Nn,l=Nn,c,h=$s,u=1){if(h!==$s&&h!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xr=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var hn=class i extends ke{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;T(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(d,2));function T(){let _=new B,R=new B,w=0,P=(e-t)/n;for(let I=0;I<=r;I++){let S=[],M=I/r,D=M*(e-t)+t;for(let v=0;v<=s;v++){let A=v/s,U=A*l+a,Y=Math.sin(U),O=Math.cos(U);R.x=D*Y,R.y=-M*n+g,R.z=D*O,u.push(R.x,R.y,R.z),_.set(Y,P,O).normalize(),f.push(_.x,_.y,_.z),d.push(A,1-M),S.push(m++)}x.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let M=x[S][I],D=x[S+1][I],v=x[S+1][I+1],A=x[S][I+1];(t>0||S!==0)&&(h.push(M,D,A),w+=3),(e>0||S!==r-1)&&(h.push(D,v,A),w+=3)}c.addGroup(p,w,0),p+=w}function y(_){let R=m,w=new Et,P=new B,I=0,S=_===!0?t:e,M=_===!0?1:-1;for(let v=1;v<=s;v++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let D=m;for(let v=0;v<=s;v++){let U=v/s*l+a,Y=Math.cos(U),O=Math.sin(U);P.x=S*O,P.y=g*M,P.z=S*Y,u.push(P.x,P.y,P.z),f.push(0,M,0),w.x=Y*.5+.5,w.y=O*.5*M+.5,d.push(w.x,w.y),m++}for(let v=0;v<s;v++){let A=R+v,U=D+v;_===!0?h.push(U,U+1,A):h.push(U+1,U,A),I+=3}c.addGroup(p,I,_===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Jo=new B,$o=new B,dc=new B,Ko=new gi,qr=class extends ke{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(ia*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:x,b:g,c:p}=Ko;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Ko.getNormal(dc),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let T=0;T<3;T++){let y=(T+1)%3,_=u[T],R=u[y],w=Ko[h[T]],P=Ko[h[y]],I=`${_}_${R}`,S=`${R}_${_}`;S in f&&f[S]?(dc.dot(f[S].normal)<=r&&(d.push(w.x,w.y,w.z),d.push(P.x,P.y,P.z)),f[S]=null):I in f||(f[I]={index0:c[T],index1:c[y],normal:dc.clone()})}}for(let m in f)if(f[m]){let{index0:x,index1:g}=f[m];Jo.fromBufferAttribute(a,x),$o.fromBufferAttribute(a,g),d.push(Jo.x,Jo.y,Jo.z),d.push($o.x,$o.y,$o.z)}this.setAttribute("position",new le(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Et:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],o=[],a=new B,l=new Te;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(oe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(oe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ir=class extends An{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},va=class extends ir{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Jc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var jo=new B,pc=new Jc,mc=new Jc,gc=new Jc,sr=class extends An{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(jo.subVectors(s[0],s[1]).add(s[0]),c=jo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(jo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),pc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),mc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),gc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(pc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),mc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),gc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(pc.calc(l),mc.calc(l),gc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Eu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function yp(i,t){let e=1-i;return e*e*t}function Mp(i,t){return 2*(1-i)*i*t}function bp(i,t){return i*i*t}function Ir(i,t,e,n){return yp(i,t)+Mp(i,e)+bp(i,n)}function Sp(i,t){let e=1-i;return e*e*e*t}function wp(i,t){let e=1-i;return 3*e*e*i*t}function Tp(i,t){return 3*(1-i)*i*i*t}function Ep(i,t){return i*i*i*t}function Pr(i,t,e,n,s){return Sp(i,t)+wp(i,e)+Tp(i,n)+Ep(i,s)}var Yr=class extends An{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(t,s.x,r.x,o.x,a.x),Pr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ya=class extends An{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(t,s.x,r.x,o.x,a.x),Pr(t,s.y,r.y,o.y,a.y),Pr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zr=class extends An{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends An{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends An{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ir(t,s.x,r.x,o.x),Ir(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends An{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ir(t,s.x,r.x,o.x),Ir(t,s.y,r.y,o.y),Ir(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Eu(a,l.x,c.x,h.x,u.x),Eu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},ba=Object.freeze({__proto__:null,ArcCurve:va,CatmullRomCurve3:sr,CubicBezierCurve:Yr,CubicBezierCurve3:ya,EllipseCurve:ir,LineCurve:Zr,LineCurve3:Ma,QuadraticBezierCurve:Jr,QuadraticBezierCurve3:$r,SplineCurve:Kr}),Sa=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ba[s.type]().fromJSON(s))}return this}},jr=class extends Sa{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Zr(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Jr(this.currentPoint.clone(),new Et(t,e),new Et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Yr(this.currentPoint.clone(),new Et(t,e),new Et(n,s),new Et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Kr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ir(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Vi=class extends jr{constructor(t){super(t),this.uuid=ur(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new jr().fromJSON(s))}return this}};function Ap(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=wf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Lp(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Qr(r,o,e,a,l,c,0),o}function wf(i,t,e,n,s){let r;if(s===Gp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Au(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Au(o/n|0,i[o],i[o+1],r);return r&&rr(r,r.next)&&(eo(r),r=r.next),r}function hs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(rr(e,e.next)||Pe(e.prev,e,e.next)===0)){if(eo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Op(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Rp(i,n,s,r):Cp(i)){t.push(l.i,i.i,c.i),eo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ip(hs(i),t),Qr(i,t,e,n,s,r,2)):o===2&&Pp(i,t,e,n,s,r):Qr(hs(i),t,e,n,s,r,1);break}}}function Cp(i){let t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Rr(s,a,r,l,o,c,m.x,m.y)&&Pe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Rp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Pe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),p=Sc(d,m,t,e,n),T=Sc(x,g,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=T;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Rr(a,h,l,u,c,f,y.x,y.y)&&Pe(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Rr(a,h,l,u,c,f,_.x,_.y)&&Pe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Rr(a,h,l,u,c,f,y.x,y.y)&&Pe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=T;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Rr(a,h,l,u,c,f,_.x,_.y)&&Pe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ip(i,t){let e=i;do{let n=e.prev,s=e.next.next;!rr(n,s)&&Ef(n,e,e.next,s)&&to(n,s)&&to(s,n)&&(t.push(n.i,e.i,s.i),eo(e),eo(e.next),e=i=s),e=e.next}while(e!==i);return hs(e)}function Pp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zp(o,a)){let l=Af(o,a);o=hs(o,o.next),l=hs(l,l.next),Qr(o,t,e,n,s,r,0),Qr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Lp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=wf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(kp(c))}s.sort(Dp);for(let r=0;r<s.length;r++)e=Up(s[r],e);return e}function Dp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Up(i,t){let e=Np(i,t);if(!e)return t;let n=Af(e,i);return hs(n,n.next),hs(e,e.next)}function Np(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(rr(i,e))return e;do{if(rr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Tf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);to(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Fp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Fp(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function Op(i,t,e,n){let s=i;do s.z===0&&(s.z=Sc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Bp(s)}function Bp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Sc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function kp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Tf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Rr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Tf(i,t,e,n,s,r,o,a)}function zp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Vp(i,t)&&(to(i,t)&&to(t,i)&&Hp(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||rr(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function rr(i,t){return i.x===t.x&&i.y===t.y}function Ef(i,t,e,n){let s=ta(Pe(i,t,e)),r=ta(Pe(i,t,n)),o=ta(Pe(e,n,i)),a=ta(Pe(e,n,t));return!!(s!==r&&o!==a||s===0&&Qo(i,e,t)||r===0&&Qo(i,n,t)||o===0&&Qo(e,i,n)||a===0&&Qo(e,t,n))}function Qo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ta(i){return i>0?1:i<0?-1:0}function Vp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ef(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function to(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function Hp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Af(i,t){let e=wc(i.i,i.x,i.y),n=wc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Au(i,t,e,n){let s=wc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function eo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Tc=class{static triangulate(t,e,n=2){return Ap(t,e,n)}},ss=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Cu(t),Ru(n,t);let o=t.length;e.forEach(Cu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ru(n,e[l]);let a=Tc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Cu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ru(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var us=class i extends ke{constructor(t=new Vi([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:Wp,y,_=!1,R,w,P,I;p&&(y=p.getSpacedPoints(h),_=!0,f=!1,R=p.computeFrenetFrames(h,!1),w=new B,P=new B,I=new B),f||(g=0,d=0,m=0,x=0);let S=a.extractPoints(c),M=S.shape,D=S.holes;if(!ss.isClockWise(M)){M=M.reverse();for(let lt=0,ot=D.length;lt<ot;lt++){let st=D[lt];ss.isClockWise(st)&&(D[lt]=st.reverse())}}function A(lt){let st=10000000000000001e-36,N=lt[0];for(let tt=1;tt<=lt.length;tt++){let ct=tt%lt.length,St=lt[ct],Gt=St.x-N.x,Vt=St.y-N.y,C=Gt*Gt+Vt*Vt,b=Math.max(Math.abs(St.x),Math.abs(St.y),Math.abs(N.x),Math.abs(N.y)),z=st*b*b;if(C<=z){lt.splice(ct,1),tt--;continue}N=St}}A(M),D.forEach(A);let U=D.length,Y=M;for(let lt=0;lt<U;lt++){let ot=D[lt];M=M.concat(ot)}function O(lt,ot,st){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(ot,st)}let X=M.length;function H(lt,ot,st){let N,tt,ct,St=lt.x-ot.x,Gt=lt.y-ot.y,Vt=st.x-lt.x,C=st.y-lt.y,b=St*St+Gt*Gt,z=St*C-Gt*Vt;if(Math.abs(z)>Number.EPSILON){let K=Math.sqrt(b),at=Math.sqrt(Vt*Vt+C*C),et=ot.x-Gt/K,kt=ot.y+St/K,wt=st.x-C/at,Ft=st.y+Vt/at,Ot=((wt-et)*C-(Ft-kt)*Vt)/(St*C-Gt*Vt);N=et+St*Ot-lt.x,tt=kt+Gt*Ot-lt.y;let _t=N*N+tt*tt;if(_t<=2)return new Et(N,tt);ct=Math.sqrt(_t/2)}else{let K=!1;St>Number.EPSILON?Vt>Number.EPSILON&&(K=!0):St<-Number.EPSILON?Vt<-Number.EPSILON&&(K=!0):Math.sign(Gt)===Math.sign(C)&&(K=!0),K?(N=-Gt,tt=St,ct=Math.sqrt(b)):(N=St,tt=Gt,ct=Math.sqrt(b/2))}return new Et(N/ct,tt/ct)}let rt=[];for(let lt=0,ot=Y.length,st=ot-1,N=lt+1;lt<ot;lt++,st++,N++)st===ot&&(st=0),N===ot&&(N=0),rt[lt]=H(Y[lt],Y[st],Y[N]);let F=[],Z,it=rt.concat();for(let lt=0,ot=U;lt<ot;lt++){let st=D[lt];Z=[];for(let N=0,tt=st.length,ct=tt-1,St=N+1;N<tt;N++,ct++,St++)ct===tt&&(ct=0),St===tt&&(St=0),Z[N]=H(st[N],st[ct],st[St]);F.push(Z),it=it.concat(Z)}let W;if(g===0)W=ss.triangulateShape(Y,D);else{let lt=[],ot=[];for(let st=0;st<g;st++){let N=st/g,tt=d*Math.cos(N*Math.PI/2),ct=m*Math.sin(N*Math.PI/2)+x;for(let St=0,Gt=Y.length;St<Gt;St++){let Vt=O(Y[St],rt[St],ct);xt(Vt.x,Vt.y,-tt),N===0&&lt.push(Vt)}for(let St=0,Gt=U;St<Gt;St++){let Vt=D[St];Z=F[St];let C=[];for(let b=0,z=Vt.length;b<z;b++){let K=O(Vt[b],Z[b],ct);xt(K.x,K.y,-tt),N===0&&C.push(K)}N===0&&ot.push(C)}}W=ss.triangulateShape(lt,ot)}let pt=W.length,mt=m+x;for(let lt=0;lt<X;lt++){let ot=f?O(M[lt],it[lt],mt):M[lt];_?(P.copy(R.normals[0]).multiplyScalar(ot.x),w.copy(R.binormals[0]).multiplyScalar(ot.y),I.copy(y[0]).add(P).add(w),xt(I.x,I.y,I.z)):xt(ot.x,ot.y,0)}for(let lt=1;lt<=h;lt++)for(let ot=0;ot<X;ot++){let st=f?O(M[ot],it[ot],mt):M[ot];_?(P.copy(R.normals[lt]).multiplyScalar(st.x),w.copy(R.binormals[lt]).multiplyScalar(st.y),I.copy(y[lt]).add(P).add(w),xt(I.x,I.y,I.z)):xt(st.x,st.y,u/h*lt)}for(let lt=g-1;lt>=0;lt--){let ot=lt/g,st=d*Math.cos(ot*Math.PI/2),N=m*Math.sin(ot*Math.PI/2)+x;for(let tt=0,ct=Y.length;tt<ct;tt++){let St=O(Y[tt],rt[tt],N);xt(St.x,St.y,u+st)}for(let tt=0,ct=D.length;tt<ct;tt++){let St=D[tt];Z=F[tt];for(let Gt=0,Vt=St.length;Gt<Vt;Gt++){let C=O(St[Gt],Z[Gt],N);_?xt(C.x,C.y+y[h-1].y,y[h-1].x+st):xt(C.x,C.y,u+st)}}}$(),q();function $(){let lt=s.length/3;if(f){let ot=0,st=X*ot;for(let N=0;N<pt;N++){let tt=W[N];J(tt[2]+st,tt[1]+st,tt[0]+st)}ot=h+g*2,st=X*ot;for(let N=0;N<pt;N++){let tt=W[N];J(tt[0]+st,tt[1]+st,tt[2]+st)}}else{for(let ot=0;ot<pt;ot++){let st=W[ot];J(st[2],st[1],st[0])}for(let ot=0;ot<pt;ot++){let st=W[ot];J(st[0]+X*h,st[1]+X*h,st[2]+X*h)}}n.addGroup(lt,s.length/3-lt,0)}function q(){let lt=s.length/3,ot=0;gt(Y,ot),ot+=Y.length;for(let st=0,N=D.length;st<N;st++){let tt=D[st];gt(tt,ot),ot+=tt.length}n.addGroup(lt,s.length/3-lt,1)}function gt(lt,ot){let st=lt.length;for(;--st>=0;){let N=st,tt=st-1;tt<0&&(tt=lt.length-1);for(let ct=0,St=h+g*2;ct<St;ct++){let Gt=X*ct,Vt=X*(ct+1),C=ot+N+Gt,b=ot+tt+Gt,z=ot+tt+Vt,K=ot+N+Vt;Rt(C,b,z,K)}}}function xt(lt,ot,st){l.push(lt),l.push(ot),l.push(st)}function J(lt,ot,st){re(lt),re(ot),re(st);let N=s.length/3,tt=T.generateTopUV(n,s,N-3,N-2,N-1);L(tt[0]),L(tt[1]),L(tt[2])}function Rt(lt,ot,st,N){re(lt),re(ot),re(N),re(ot),re(st),re(N);let tt=s.length/3,ct=T.generateSideWallUV(n,s,tt-6,tt-3,tt-2,tt-1);L(ct[0]),L(ct[1]),L(ct[3]),L(ct[1]),L(ct[2]),L(ct[3])}function re(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function L(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Xp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ba[s.type]().fromJSON(s)),new i(n,t.options)}},Wp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Et(r,o),new Et(a,l),new Et(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Et(o,1-l),new Et(c,1-u),new Et(f,1-m),new Et(x,1-p)]:[new Et(a,1-l),new Et(h,1-u),new Et(d,1-m),new Et(g,1-p)]}};function Xp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Cn=class i extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let T=p*f-o;for(let y=0;y<c;y++){let _=y*u-r;m.push(_,-T,0),x.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<a;T++){let y=T+c*p,_=T+c*(p+1),R=T+1+c*(p+1),w=T+1+c*p;d.push(y,_,w),d.push(_,R,w)}this.setIndex(d),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Hi=class i extends ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,f=new B,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let T=[],y=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){let w=R/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(w+_,1-y),T.push(c++)}h.push(T)}for(let p=0;p<n;p++)for(let T=0;T<e;T++){let y=h[p][T+1],_=h[p][T],R=h[p+1][T],w=h[p+1][T+1];(p!==0||o>0)&&d.push(y,_,w),(p!==n-1||l<Math.PI)&&d.push(_,R,w)}this.setIndex(d),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fs=class i extends ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new B,u=new B,f=new B;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,T=(s+1)*d+m;o.push(x,g,T),o.push(g,p,T)}this.setIndex(o),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var no=class i extends ke{constructor(t=new $r(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,l=new B,c=new Et,h=new B,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(d,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),T(),p()}function g(y){h=t.getPointAt(y/e,h);let _=o.normals[y],R=o.binormals[y];for(let w=0;w<=s;w++){let P=w/s*Math.PI*2,I=Math.sin(P),S=-Math.cos(P);l.x=S*_.x+I*R.x,l.y=S*_.y+I*R.y,l.z=S*_.z+I*R.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let R=(s+1)*(y-1)+(_-1),w=(s+1)*y+(_-1),P=(s+1)*y+_,I=(s+1)*(y-1)+_;m.push(R,w,I),m.push(w,P,I)}}function T(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)c.x=y/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ba[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var io=class extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var wa=class extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ta=class extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ea(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function qp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ea=class extends ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_c,endingEnd:_c}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vc:r=t,a=2*e-n;break;case yc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vc:o=t,l=2*n-e;break;case yc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,T=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+T*o[c+R]+y*o[l+R]+_*o[u+R];return r}},Aa=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Ca=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ea(e,this.TimeBufferType),this.values=ea(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ea(t.times,Array),values:ea(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ea(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Lr:e=this.InterpolantFactoryMethodDiscrete;break;case ca:e=this.InterpolantFactoryMethodLinear;break;case na:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return na}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&qp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===na,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=ca;var Gi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Lr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Ra.prototype.ValueTypeName="color";var Ia=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Ia.prototype.ValueTypeName="number";var Pa=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Mi.slerpFlat(r,0,o,c-a,o,c,l);return r}},so=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Lr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};La.prototype.ValueTypeName="vector";var sa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Da=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Cf=new Da,or=class{constructor(t){this.manager=t!==void 0?t:Cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};or.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=new WeakMap,Ua=class extends or{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=sa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Zs.get(o);u===void 0&&(u=[],Zs.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Ks("img");function l(){h(),e&&e(this);let u=Zs.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Zs.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),sa.remove(`image:${t}`);let f=Zs.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Zs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),sa.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var ro=class extends or{constructor(t){super(t)}load(t,e,n,s){let r=new cn,o=new Ua(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},oo=class extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ao=class extends oo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},xc=new Te,Iu=new B,Pu=new B,Ec=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Iu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Iu),Pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pu),e.updateMatrixWorld(),xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ps=class extends zr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ac=class extends Ec{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends oo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Ac}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Na=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var $c="\\[\\]\\.:\\/",Yp=new RegExp("["+$c+"]","g"),Kc="[^"+$c+"]",Zp="[^"+$c.replace("\\.","")+"]",Jp=/((?:WC+[\/:])*)/.source.replace("WC",Kc),$p=/(WCOD+)?/.source.replace("WCOD",Zp),Kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kc),jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kc),Qp=new RegExp("^"+Jp+$p+Kp+jp+"$"),tm=["material","materials","bones","map"],Cc=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yp,"")}static parseTrackName(t){let e=Qp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Cc;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z_=new Float32Array(1);function jc(i,t,e,n){let s=em(n);switch(e){case zc:return i*t;case Hc:return i*t/s.components*s.byteLength;case Ja:return i*t/s.components*s.byteLength;case Gc:return i*t*2/s.components*s.byteLength;case $a:return i*t*2/s.components*s.byteLength;case Vc:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case Ka:return i*t*4/s.components*s.byteLength;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:case el:return Math.max(i,16)*Math.max(t,8)/4;case ja:case tl:return Math.max(i,8)*Math.max(t,8)/2;case nl:case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vl:case yl:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bl:case Sl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wl:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function em(i){switch(i){case Xn:case Fc:return{byteLength:1,components:1};case ar:case Oc:case lr:return{byteLength:2,components:1};case Ya:case Za:return{byteLength:2,components:4};case qi:case qa:case ni:return{byteLength:4,components:1};case Bc:case kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function cm(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,um=`#ifdef USE_ALPHAHASH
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
#endif`,fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gm=`#ifdef USE_AOMAP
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
#endif`,xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_m=`#ifdef USE_BATCHING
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
#endif`,vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sm=`#ifdef USE_IRIDESCENCE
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
#endif`,wm=`#ifdef USE_BUMPMAP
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dm=`#define PI 3.141592653589793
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
} // validated`,Um=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nm=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Km=`#ifdef USE_GRADIENTMAP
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
}`,jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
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
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a0=`PhysicalMaterial material;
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
#endif`,l0=`struct PhysicalMaterial {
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
}`,c0=`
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v0=`#if defined( USE_POINTS_UV )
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
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L0=`#ifdef USE_NORMALMAP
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
#endif`,D0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z0=`float getShadowMask() {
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
}`,J0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,Q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hg=`uniform sampler2D t2D;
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`#include <common>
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
}`,gg=`#if DEPTH_PACKING == 3200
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
}`,xg=`#define DISTANCE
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
}`,_g=`#define DISTANCE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`uniform float scale;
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
}`,bg=`uniform vec3 diffuse;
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
}`,Sg=`#include <common>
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
}`,wg=`uniform vec3 diffuse;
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
}`,Tg=`#define LAMBERT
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
}`,Eg=`#define LAMBERT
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
}`,Ag=`#define MATCAP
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
}`,Cg=`#define MATCAP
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
}`,Rg=`#define NORMAL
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
}`,Ig=`#define NORMAL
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
}`,Pg=`#define PHONG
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
}`,Lg=`#define PHONG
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
}`,Dg=`#define STANDARD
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
}`,Ug=`#define STANDARD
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
}`,Ng=`#define TOON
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
}`,Fg=`#define TOON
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
}`,Og=`uniform float size;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,zg=`uniform vec3 color;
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
}`,Vg=`uniform float rotation;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:hm,alphahash_pars_fragment:um,alphamap_fragment:fm,alphamap_pars_fragment:dm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:gm,aomap_pars_fragment:xm,batching_pars_vertex:_m,batching_vertex:vm,begin_vertex:ym,beginnormal_vertex:Mm,bsdfs:bm,iridescence_fragment:Sm,bumpmap_pars_fragment:wm,clipping_planes_fragment:Tm,clipping_planes_pars_fragment:Em,clipping_planes_pars_vertex:Am,clipping_planes_vertex:Cm,color_fragment:Rm,color_pars_fragment:Im,color_pars_vertex:Pm,color_vertex:Lm,common:Dm,cube_uv_reflection_fragment:Um,defaultnormal_vertex:Nm,displacementmap_pars_vertex:Fm,displacementmap_vertex:Om,emissivemap_fragment:Bm,emissivemap_pars_fragment:km,colorspace_fragment:zm,colorspace_pars_fragment:Vm,envmap_fragment:Hm,envmap_common_pars_fragment:Gm,envmap_pars_fragment:Wm,envmap_pars_vertex:Xm,envmap_physical_pars_fragment:n0,envmap_vertex:qm,fog_vertex:Ym,fog_pars_vertex:Zm,fog_fragment:Jm,fog_pars_fragment:$m,gradientmap_pars_fragment:Km,lightmap_pars_fragment:jm,lights_lambert_fragment:Qm,lights_lambert_pars_fragment:t0,lights_pars_begin:e0,lights_toon_fragment:i0,lights_toon_pars_fragment:s0,lights_phong_fragment:r0,lights_phong_pars_fragment:o0,lights_physical_fragment:a0,lights_physical_pars_fragment:l0,lights_fragment_begin:c0,lights_fragment_maps:h0,lights_fragment_end:u0,logdepthbuf_fragment:f0,logdepthbuf_pars_fragment:d0,logdepthbuf_pars_vertex:p0,logdepthbuf_vertex:m0,map_fragment:g0,map_pars_fragment:x0,map_particle_fragment:_0,map_particle_pars_fragment:v0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:M0,morphinstance_vertex:b0,morphcolor_vertex:S0,morphnormal_vertex:w0,morphtarget_pars_vertex:T0,morphtarget_vertex:E0,normal_fragment_begin:A0,normal_fragment_maps:C0,normal_pars_fragment:R0,normal_pars_vertex:I0,normal_vertex:P0,normalmap_pars_fragment:L0,clearcoat_normal_fragment_begin:D0,clearcoat_normal_fragment_maps:U0,clearcoat_pars_fragment:N0,iridescence_pars_fragment:F0,opaque_fragment:O0,packing:B0,premultiplied_alpha_fragment:k0,project_vertex:z0,dithering_fragment:V0,dithering_pars_fragment:H0,roughnessmap_fragment:G0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:q0,shadowmap_vertex:Y0,shadowmask_pars_fragment:Z0,skinbase_vertex:J0,skinning_pars_vertex:$0,skinning_vertex:K0,skinnormal_vertex:j0,specularmap_fragment:Q0,specularmap_pars_fragment:tg,tonemapping_fragment:eg,tonemapping_pars_fragment:ng,transmission_fragment:ig,transmission_pars_fragment:sg,uv_pars_fragment:rg,uv_pars_vertex:og,uv_vertex:ag,worldpos_vertex:lg,background_vert:cg,background_frag:hg,backgroundCube_vert:ug,backgroundCube_frag:fg,cube_vert:dg,cube_frag:pg,depth_vert:mg,depth_frag:gg,distanceRGBA_vert:xg,distanceRGBA_frag:_g,equirect_vert:vg,equirect_frag:yg,linedashed_vert:Mg,linedashed_frag:bg,meshbasic_vert:Sg,meshbasic_frag:wg,meshlambert_vert:Tg,meshlambert_frag:Eg,meshmatcap_vert:Ag,meshmatcap_frag:Cg,meshnormal_vert:Rg,meshnormal_frag:Ig,meshphong_vert:Pg,meshphong_frag:Lg,meshphysical_vert:Dg,meshphysical_frag:Ug,meshtoon_vert:Ng,meshtoon_frag:Fg,points_vert:Og,points_frag:Bg,shadow_vert:kg,shadow_frag:zg,sprite_vert:Vg,sprite_frag:Hg},At={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ii={basic:{uniforms:sn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:sn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ee(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:sn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:sn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:sn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new ee(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:sn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:sn([At.points,At.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:sn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:sn([At.common,At.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:sn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:sn([At.sprite,At.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:sn([At.common,At.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:sn([At.lights,At.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};ii.physical={uniforms:sn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var El={r:0,b:0,g:0},vs=new Wn,Gg=new Te;function Wg(i,t,e,n,s,r,o){let a=new ee(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,R=m(y);R===null?p(a,l):R&&R.isColor&&(p(R,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,_){let R=m(_);R&&(R.isCubeTexture||R.mapping===lo)?(h===void 0&&(h=new xn(new Si(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:_s(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vs.copy(_.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(vs)),h.material.toneMapped=fe.getTransfer(R.colorSpace)!==ge,(u!==R||f!==R.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,f=R.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new xn(new Cn(2,2),new En({name:"BackgroundMaterial",uniforms:_s(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=fe.getTransfer(R.colorSpace)!==ge,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||f!==R.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,f=R.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(El,Zc(i)),n.buffers.color.setClear(El.r,El.g,El.b,_,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:g,dispose:T}}function Xg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,D,v,A,U){let Y=!1,O=u(A,v,D);r!==O&&(r=O,c(r.object)),Y=d(M,A,v,U),Y&&m(M,A,v,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,_(M,D,v,A),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,D,v){let A=v.wireframe===!0,U=n[M.id];U===void 0&&(U={},n[M.id]=U);let Y=U[D.id];Y===void 0&&(Y={},U[D.id]=Y);let O=Y[A];return O===void 0&&(O=f(l()),Y[A]=O),O}function f(M){let D=[],v=[],A=[];for(let U=0;U<e;U++)D[U]=0,v[U]=0,A[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:v,attributeDivisors:A,object:M,attributes:{},index:null}}function d(M,D,v,A){let U=r.attributes,Y=D.attributes,O=0,X=v.getAttributes();for(let H in X)if(X[H].location>=0){let F=U[H],Z=Y[H];if(Z===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),F===void 0||F.attribute!==Z||Z&&F.data!==Z.data)return!0;O++}return r.attributesNum!==O||r.index!==A}function m(M,D,v,A){let U={},Y=D.attributes,O=0,X=v.getAttributes();for(let H in X)if(X[H].location>=0){let F=Y[H];F===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(F=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(F=M.instanceColor));let Z={};Z.attribute=F,F&&F.data&&(Z.data=F.data),U[H]=Z,O++}r.attributes=U,r.attributesNum=O,r.index=A}function x(){let M=r.newAttributes;for(let D=0,v=M.length;D<v;D++)M[D]=0}function g(M){p(M,0)}function p(M,D){let v=r.newAttributes,A=r.enabledAttributes,U=r.attributeDivisors;v[M]=1,A[M]===0&&(i.enableVertexAttribArray(M),A[M]=1),U[M]!==D&&(i.vertexAttribDivisor(M,D),U[M]=D)}function T(){let M=r.newAttributes,D=r.enabledAttributes;for(let v=0,A=D.length;v<A;v++)D[v]!==M[v]&&(i.disableVertexAttribArray(v),D[v]=0)}function y(M,D,v,A,U,Y,O){O===!0?i.vertexAttribIPointer(M,D,v,U,Y):i.vertexAttribPointer(M,D,v,A,U,Y)}function _(M,D,v,A){x();let U=A.attributes,Y=v.getAttributes(),O=D.defaultAttributeValues;for(let X in Y){let H=Y[X];if(H.location>=0){let rt=U[X];if(rt===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),rt!==void 0){let F=rt.normalized,Z=rt.itemSize,it=t.get(rt);if(it===void 0)continue;let W=it.buffer,pt=it.type,mt=it.bytesPerElement,$=pt===i.INT||pt===i.UNSIGNED_INT||rt.gpuType===qa;if(rt.isInterleavedBufferAttribute){let q=rt.data,gt=q.stride,xt=rt.offset;if(q.isInstancedInterleavedBuffer){for(let J=0;J<H.locationSize;J++)p(H.location+J,q.meshPerAttribute);M.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let J=0;J<H.locationSize;J++)g(H.location+J);i.bindBuffer(i.ARRAY_BUFFER,W);for(let J=0;J<H.locationSize;J++)y(H.location+J,Z/H.locationSize,pt,F,gt*mt,(xt+Z/H.locationSize*J)*mt,$)}else{if(rt.isInstancedBufferAttribute){for(let q=0;q<H.locationSize;q++)p(H.location+q,rt.meshPerAttribute);M.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let q=0;q<H.locationSize;q++)g(H.location+q);i.bindBuffer(i.ARRAY_BUFFER,W);for(let q=0;q<H.locationSize;q++)y(H.location+q,Z/H.locationSize,pt,F,Z*mt,Z/H.locationSize*q*mt,$)}}else if(O!==void 0){let F=O[X];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(H.location,F);break;case 3:i.vertexAttrib3fv(H.location,F);break;case 4:i.vertexAttrib4fv(H.location,F);break;default:i.vertexAttrib1fv(H.location,F)}}}}T()}function R(){I();for(let M in n){let D=n[M];for(let v in D){let A=D[v];for(let U in A)h(A[U].object),delete A[U];delete D[v]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let D=n[M.id];for(let v in D){let A=D[v];for(let U in A)h(A[U].object),delete A[U];delete D[v]}delete n[M.id]}function P(M){for(let D in n){let v=n[D];if(v[M.id]===void 0)continue;let A=v[M.id];for(let U in A)h(A[U].object),delete A[U];delete v[M.id]}}function I(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:g,disableUnusedAttributes:T}}function qg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Yg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Fn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let I=P===lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Xn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==ni&&!I)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:T,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:R,maxSamples:w}}function Zg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Qn,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let T=r?0:n,y=T*4,_=p.clippingState||null;l.value=_,_=h(m,f,y,d);for(let R=0;R!==y;++R)_[R]=e[R];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(T,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Jg(i){let t=new WeakMap;function e(o,a){return a===Ga?o.mapping=gs:a===Wa&&(o.mapping=xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ga||a===Wa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ma(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var dr=4,Rf=[.125,.215,.35,.446,.526,.582],bs=20,Qc=new ps,If=new ee,th=null,eh=0,nh=0,ih=!1,Ms=(1+Math.sqrt(5))/2,fr=1/Ms,Pf=[new B(-Ms,fr,0),new B(Ms,fr,0),new B(-fr,0,Ms),new B(fr,0,Ms),new B(0,Ms,-fr),new B(0,Ms,fr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],$g=new B,Rl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=$g}=r;th=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(th,eh,nh),this._renderer.xr.enabled=ih,t.scissorTest=!1,Al(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),th=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:lr,format:Fn,colorSpace:as,depthBuffer:!1},s=Lf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kg(r)),this._blurMaterial=jg(r,t,e)}return s}_compileMaterial(t){let e=new xn(this._lodPlanes[0],t);this._renderer.compile(e,Qc)}_sceneToCubeUV(t,e,n,s,r){let l=new gn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(If),u.toneMapping=Ti,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new He({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),g=new xn(new Si,x),p=!1,T=t.background;T?T.isColor&&(x.color.copy(T),t.background=null,p=!0):(x.color.copy(If),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let R=this._cubeSize;Al(s,_*R,y>2?R:0,R,R),u.setRenderTarget(s),p&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=T}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===gs||t.mapping===xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Df());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new xn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Al(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Qc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pf[(s-r-1)%Pf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new xn(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*bs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):bs;g>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${bs}`);let p=[],T=0;for(let P=0;P<bs;++P){let I=P/x,S=Math.exp(-I*I/2);p.push(S),P===0?T+=S:P<g&&(T+=2*S)}for(let P=0;P<p.length;P++)p[P]=p[P]/T;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;let _=this._sizeLods[s],R=3*_*(s>y-dr?s-y+dr:0),w=4*(this._cubeSize-_);Al(e,R,w,3*_,2*_),l.setRenderTarget(e),l.render(u,Qc)}};function Kg(i){let t=[],e=[],n=[],s=i,r=i-dr+1+Rf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-dr?l=Rf[o-i+dr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,T=new Float32Array(x*m*d),y=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let w=0;w<d;w++){let P=w%3*2/3-1,I=w>2?0:-1,S=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];T.set(S,x*m*w),y.set(f,g*m*w);let M=[w,w,w,w,w,w];_.set(M,p*m*w)}let R=new ke;R.setAttribute("position",new ln(T,x)),R.setAttribute("uv",new ln(y,g)),R.setAttribute("faceIndex",new ln(_,p)),t.push(R),s>dr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Lf(i,t,e){let n=new ti(i,t,e);return n.texture.mapping=lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Al(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function jg(i,t,e){let n=new Float32Array(bs),s=new B(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dh(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Df(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dh(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Uf(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function dh(){return`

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
	`}function Qg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ga||l===Wa,h=l===gs||l===xs;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Rl(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Rl(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function t1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&js("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function e1(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let T=d.array;x=d.version;for(let y=0,_=T.length;y<_;y+=3){let R=T[y+0],w=T[y+1],P=T[y+2];f.push(R,w,w,P,P,R)}}else if(m!==void 0){let T=m.array;x=m.version;for(let y=0,_=T.length/3-1;y<_;y+=3){let R=y+0,w=y+1,P=y+2;f.push(R,w,w,P,P,R)}}else return;let g=new(Yc(f)?kr:Br)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function n1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let T=0;T<m;T++)p+=d[T]*x[T];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function i1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function s1(i,t,e){let n=new WeakMap,s=new Le;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,R=1;_>t.maxTextureSize&&(R=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*R*4*u),P=new Nr(w,_,R,u);P.type=ni,P.needsUpdate=!0;let I=y*4;for(let M=0;M<u;M++){let D=g[M],v=p[M],A=T[M],U=_*R*4*M;for(let Y=0;Y<D.count;Y++){let O=Y*I;d===!0&&(s.fromBufferAttribute(D,Y),w[U+O+0]=s.x,w[U+O+1]=s.y,w[U+O+2]=s.z,w[U+O+3]=0),m===!0&&(s.fromBufferAttribute(v,Y),w[U+O+4]=s.x,w[U+O+5]=s.y,w[U+O+6]=s.z,w[U+O+7]=0),x===!0&&(s.fromBufferAttribute(A,Y),w[U+O+8]=s.x,w[U+O+9]=s.y,w[U+O+10]=s.z,w[U+O+11]=A.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new Et(_,R)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function r1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Qf=new cn,Nf=new Wr(1,1),td=new Nr,ed=new da,nd=new Vr,Ff=[],Of=[],Bf=new Float32Array(16),kf=new Float32Array(9),zf=new Float32Array(4);function mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ff[s];if(r===void 0&&(r=new Float32Array(s),Ff[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Pl(i,t){let e=Of[t];e===void 0&&(e=new Int32Array(t),Of[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function o1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function l1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function c1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function h1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;zf.set(n),i.uniformMatrix2fv(this.addr,!1,zf),We(e,n)}}function u1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),We(e,n)}}function f1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Bf.set(n),i.uniformMatrix4fv(this.addr,!1,Bf),We(e,n)}}function d1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function x1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function M1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Nf.compareFunction=Xc,r=Nf):r=Qf,e.setTexture2D(t||r,s)}function b1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ed,s)}function S1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||nd,s)}function w1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||td,s)}function T1(i){switch(i){case 5126:return o1;case 35664:return a1;case 35665:return l1;case 35666:return c1;case 35674:return h1;case 35675:return u1;case 35676:return f1;case 5124:case 35670:return d1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return g1;case 5125:return x1;case 36294:return _1;case 36295:return v1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return M1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return w1}}function E1(i,t){i.uniform1fv(this.addr,t)}function A1(i,t){let e=mr(t,this.size,2);i.uniform2fv(this.addr,e)}function C1(i,t){let e=mr(t,this.size,3);i.uniform3fv(this.addr,e)}function R1(i,t){let e=mr(t,this.size,4);i.uniform4fv(this.addr,e)}function I1(i,t){let e=mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function P1(i,t){let e=mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function L1(i,t){let e=mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function D1(i,t){i.uniform1iv(this.addr,t)}function U1(i,t){i.uniform2iv(this.addr,t)}function N1(i,t){i.uniform3iv(this.addr,t)}function F1(i,t){i.uniform4iv(this.addr,t)}function O1(i,t){i.uniform1uiv(this.addr,t)}function B1(i,t){i.uniform2uiv(this.addr,t)}function k1(i,t){i.uniform3uiv(this.addr,t)}function z1(i,t){i.uniform4uiv(this.addr,t)}function V1(i,t,e){let n=this.cache,s=t.length,r=Pl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Qf,r[o])}function H1(i,t,e){let n=this.cache,s=t.length,r=Pl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ed,r[o])}function G1(i,t,e){let n=this.cache,s=t.length,r=Pl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||nd,r[o])}function W1(i,t,e){let n=this.cache,s=t.length,r=Pl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||td,r[o])}function X1(i){switch(i){case 5126:return E1;case 35664:return A1;case 35665:return C1;case 35666:return R1;case 35674:return I1;case 35675:return P1;case 35676:return L1;case 5124:case 35670:return D1;case 35667:case 35671:return U1;case 35668:case 35672:return N1;case 35669:case 35673:return F1;case 5125:return O1;case 36294:return B1;case 36295:return k1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return V1;case 35679:case 36299:case 36307:return H1;case 35680:case 36300:case 36308:case 36293:return G1;case 36289:case 36303:case 36311:case 36292:return W1}}var rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=T1(e.type)}},oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=X1(e.type)}},ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},sh=/(\w+)(\])?(\[|\.)?/g;function Vf(i,t){i.seq.push(t),i.map[t.id]=t}function q1(i,t,e){let n=i.name,s=n.length;for(sh.lastIndex=0;;){let r=sh.exec(n),o=sh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Vf(e,c===void 0?new rh(a,i,t):new oh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ah(a),Vf(e,u)),e=u}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);q1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Hf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Y1=37297,Z1=0;function J1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Gf=new Qt;function $1(i){fe._getMatrix(Gf,fe.workingColorSpace,i);let t=`mat3( ${Gf.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Dr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+J1(i.getShaderSource(t),a)}else return r}function K1(i,t){let e=$1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function j1(i,t){let e;switch(t){case ef:e="Linear";break;case nf:e="Reinhard";break;case sf:e="Cineon";break;case rf:e="ACESFilmic";break;case af:e="AgX";break;case lf:e="Neutral";break;case of:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Cl=new B;function Q1(){fe.getLuminanceCoefficients(Cl);let i=Cl.x.toFixed(4),t=Cl.y.toFixed(4),e=Cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function ex(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function nx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function mo(i){return i!==""}function Xf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function lh(i){return i.replace(ix,rx)}var sx=new Map;function rx(i,t){let e=ie[t];if(e===void 0){let n=sx.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return lh(e)}var ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(i){return i.replace(ox,ax)}function ax(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function lx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ic?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Uu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function cx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gs:case xs:t="ENVMAP_TYPE_CUBE";break;case lo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function hx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===xs&&(t="ENVMAP_MODE_REFRACTION"),t}function ux(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Uc:t="ENVMAP_BLENDING_MULTIPLY";break;case Qu:t="ENVMAP_BLENDING_MIX";break;case tf:t="ENVMAP_BLENDING_ADD";break}return t}function fx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function dx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=lx(e),c=cx(e),h=hx(e),u=ux(e),f=fx(e),d=tx(e),m=ex(r),x=s.createProgram(),g,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(mo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(mo).join(`
`),p.length>0&&(p+=`
`)):(g=[Zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),p=[Zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?ie.tonemapping_pars_fragment:"",e.toneMapping!==Ti?j1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,K1("linearToOutputTexel",e.outputColorSpace),Q1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mo).join(`
`)),o=lh(o),o=Xf(o,e),o=qf(o,e),a=lh(a),a=Xf(a,e),a=qf(a,e),o=Yf(o),a=Yf(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=T+g+o,_=T+p+a,R=Hf(s,s.VERTEX_SHADER,y),w=Hf(s,s.FRAGMENT_SHADER,_);s.attachShader(x,R),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(D){if(i.debug.checkShaderErrors){let v=s.getProgramInfoLog(x)||"",A=s.getShaderInfoLog(R)||"",U=s.getShaderInfoLog(w)||"",Y=v.trim(),O=A.trim(),X=U.trim(),H=!0,rt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,w);else{let F=Wf(s,R,"vertex"),Z=Wf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+F+`
`+Z)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(O===""||X==="")&&(rt=!1);rt&&(D.diagnostics={runnable:H,programLog:Y,vertexShader:{log:O,prefix:g},fragmentShader:{log:X,prefix:p}})}s.deleteShader(R),s.deleteShader(w),I=new pr(s,x),S=nx(s,x)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Y1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Z1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=w,this}var px=0,ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hh(t),e.set(t,n)),n}},hh=class{constructor(t){this.id=px++,this.code=t,this.usedTimes=0}};function mx(i,t,e,n,s,r,o){let a=new Or,l=new ch,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,D,v,A){let U=v.fog,Y=A.geometry,O=S.isMeshStandardMaterial?v.environment:null,X=(S.isMeshStandardMaterial?e:t).get(S.envMap||O),H=X&&X.mapping===lo?X.image.height:null,rt=m[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let F=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Z=F!==void 0?F.length:0,it=0;Y.morphAttributes.position!==void 0&&(it=1),Y.morphAttributes.normal!==void 0&&(it=2),Y.morphAttributes.color!==void 0&&(it=3);let W,pt,mt,$;if(rt){let pe=ii[rt];W=pe.vertexShader,pt=pe.fragmentShader}else W=S.vertexShader,pt=S.fragmentShader,l.update(S),mt=l.getVertexShaderID(S),$=l.getFragmentShaderID(S);let q=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),xt=A.isInstancedMesh===!0,J=A.isBatchedMesh===!0,Rt=!!S.map,re=!!S.matcap,L=!!X,lt=!!S.aoMap,ot=!!S.lightMap,st=!!S.bumpMap,N=!!S.normalMap,tt=!!S.displacementMap,ct=!!S.emissiveMap,St=!!S.metalnessMap,Gt=!!S.roughnessMap,Vt=S.anisotropy>0,C=S.clearcoat>0,b=S.dispersion>0,z=S.iridescence>0,K=S.sheen>0,at=S.transmission>0,et=Vt&&!!S.anisotropyMap,kt=C&&!!S.clearcoatMap,wt=C&&!!S.clearcoatNormalMap,Ft=C&&!!S.clearcoatRoughnessMap,Ot=z&&!!S.iridescenceMap,_t=z&&!!S.iridescenceThicknessMap,Pt=K&&!!S.sheenColorMap,Jt=K&&!!S.sheenRoughnessMap,zt=!!S.specularMap,Ct=!!S.specularColorMap,te=!!S.specularIntensityMap,k=at&&!!S.transmissionMap,Mt=at&&!!S.thicknessMap,Tt=!!S.gradientMap,Dt=!!S.alphaMap,vt=S.alphaTest>0,ht=!!S.alphaHash,Bt=!!S.extensions,jt=Ti;S.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(jt=i.toneMapping);let ye={shaderID:rt,shaderType:S.type,shaderName:S.name,vertexShader:W,fragmentShader:pt,defines:S.defines,customVertexShaderID:mt,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:J,batchingColor:J&&A._colorsTexture!==null,instancing:xt,instancingColor:xt&&A.instanceColor!==null,instancingMorph:xt&&A.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:as,alphaToCoverage:!!S.alphaToCoverage,map:Rt,matcap:re,envMap:L,envMapMode:L&&X.mapping,envMapCubeUVHeight:H,aoMap:lt,lightMap:ot,bumpMap:st,normalMap:N,displacementMap:f&&tt,emissiveMap:ct,normalMapObjectSpace:N&&S.normalMapType===ff,normalMapTangentSpace:N&&S.normalMapType===Wc,metalnessMap:St,roughnessMap:Gt,anisotropy:Vt,anisotropyMap:et,clearcoat:C,clearcoatMap:kt,clearcoatNormalMap:wt,clearcoatRoughnessMap:Ft,dispersion:b,iridescence:z,iridescenceMap:Ot,iridescenceThicknessMap:_t,sheen:K,sheenColorMap:Pt,sheenRoughnessMap:Jt,specularMap:zt,specularColorMap:Ct,specularIntensityMap:te,transmission:at,transmissionMap:k,thicknessMap:Mt,gradientMap:Tt,opaque:S.transparent===!1&&S.blending===rs&&S.alphaToCoverage===!1,alphaMap:Dt,alphaTest:vt,alphaHash:ht,combine:S.combine,mapUv:Rt&&x(S.map.channel),aoMapUv:lt&&x(S.aoMap.channel),lightMapUv:ot&&x(S.lightMap.channel),bumpMapUv:st&&x(S.bumpMap.channel),normalMapUv:N&&x(S.normalMap.channel),displacementMapUv:tt&&x(S.displacementMap.channel),emissiveMapUv:ct&&x(S.emissiveMap.channel),metalnessMapUv:St&&x(S.metalnessMap.channel),roughnessMapUv:Gt&&x(S.roughnessMap.channel),anisotropyMapUv:et&&x(S.anisotropyMap.channel),clearcoatMapUv:kt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:wt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&x(S.sheenRoughnessMap.channel),specularMapUv:zt&&x(S.specularMap.channel),specularColorMapUv:Ct&&x(S.specularColorMap.channel),specularIntensityMapUv:te&&x(S.specularIntensityMap.channel),transmissionMapUv:k&&x(S.transmissionMap.channel),thicknessMapUv:Mt&&x(S.thicknessMap.channel),alphaMapUv:Dt&&x(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(N||Vt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!Y.attributes.uv&&(Rt||Dt),fog:!!U,useFog:S.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:A.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:it,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:jt,decodeVideoTexture:Rt&&S.map.isVideoTexture===!0&&fe.getTransfer(S.map.colorSpace)===ge,decodeVideoTextureEmissive:ct&&S.emissiveMap.isVideoTexture===!0&&fe.getTransfer(S.emissiveMap.colorSpace)===ge,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ye,flipSided:S.side===un,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Bt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&S.extensions.multiDraw===!0||J)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ye.vertexUv1s=c.has(1),ye.vertexUv2s=c.has(2),ye.vertexUv3s=c.has(3),c.clear(),ye}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)M.push(D),M.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(T(M,S),y(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function T(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let M=m[S.type],D;if(M){let v=ii[M];D=Sf.clone(v.uniforms)}else D=S.uniforms;return D}function R(S,M){let D;for(let v=0,A=h.length;v<A;v++){let U=h[v];if(U.cacheKey===M){D=U,++D.usedTimes;break}}return D===void 0&&(D=new dx(i,M,S,r),h.push(D)),D}function w(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function P(S){l.remove(S)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:w,releaseShaderCache:P,programs:h,dispose:I}}function gx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function xx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Jf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $f(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||xx),n.length>1&&n.sort(f||Jf),s.length>1&&s.sort(f||Jf)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function _x(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new $f,i.set(n,[o])):s>=r.length?(o=new $f,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function vx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ee};break;case"SpotLight":e={position:new B,direction:new B,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function yx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Mx=0;function bx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Sx(i){let t=new vx,e=yx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new Te,o=new Te;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,T=0,y=0,_=0,R=0,w=0,P=0;c.sort(bx);for(let S=0,M=c.length;S<M;S++){let D=c[S],v=D.color,A=D.intensity,U=D.distance,Y=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=v.r*A,u+=v.g*A,f+=v.b*A;else if(D.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(D.sh.coefficients[O],A);P++}else if(D.isDirectionalLight){let O=t.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,H=e.get(D);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=D.shadow.matrix,T++}n.directional[d]=O,d++}else if(D.isSpotLight){let O=t.get(D);O.position.setFromMatrixPosition(D.matrixWorld),O.color.copy(v).multiplyScalar(A),O.distance=U,O.coneCos=Math.cos(D.angle),O.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),O.decay=D.decay,n.spot[x]=O;let X=D.shadow;if(D.map&&(n.spotLightMap[R]=D.map,R++,X.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[x]=X.matrix,D.castShadow){let H=e.get(D);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=Y,_++}x++}else if(D.isRectAreaLight){let O=t.get(D);O.color.copy(v).multiplyScalar(A),O.halfWidth.set(D.width*.5,0,0),O.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=O,g++}else if(D.isPointLight){let O=t.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),O.distance=D.distance,O.decay=D.decay,D.castShadow){let X=D.shadow,H=e.get(D);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,H.shadowCameraNear=X.camera.near,H.shadowCameraFar=X.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=D.shadow.matrix,y++}n.point[m]=O,m++}else if(D.isHemisphereLight){let O=t.get(D);O.skyColor.copy(D.color).multiplyScalar(A),O.groundColor.copy(D.groundColor).multiplyScalar(A),n.hemi[p]=O,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==T||I.numPointShadows!==y||I.numSpotShadows!==_||I.numSpotMaps!==R||I.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=P,I.directionalLength=d,I.pointLength=m,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=T,I.numPointShadows=y,I.numSpotShadows=_,I.numSpotMaps=R,I.numLightProbes=P,n.version=Mx++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){let y=c[p];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Kf(i){let t=new Sx(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function wx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Kf(i),t.set(s,[a])):r>=o.length?(a=new Kf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ex=`uniform sampler2D shadow_pass;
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
}`;function Ax(i,t,e){let n=new er,s=new Et,r=new Et,o=new Le,a=new wa({depthPacking:uf}),l=new Ta,c={},h=e.maxTextureSize,u={[vi]:un,[un]:vi,[Ye]:Ye},f=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:Tx,fragmentShader:Ex}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ke;m.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xn(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ic;let p=this.type;this.render=function(w,P,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),v=i.state;v.setBlending(wi),v.buffers.depth.getReversed()===!0?v.buffers.color.setClear(0,0,0,0):v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);let A=p!==ei&&this.type===ei,U=p===ei&&this.type!==ei;for(let Y=0,O=w.length;Y<O;Y++){let X=w[Y],H=X.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let rt=H.getFrameExtents();if(s.multiply(rt),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,H.mapSize.y=r.y)),H.map===null||A===!0||U===!0){let Z=this.type!==ei?{minFilter:Nn,magFilter:Nn}:{};H.map!==null&&H.map.dispose(),H.map=new ti(s.x,s.y,Z),H.map.texture.name=X.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let F=H.getViewportCount();for(let Z=0;Z<F;Z++){let it=H.getViewport(Z);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),v.viewport(o),H.updateMatrices(X,Z),n=H.getFrustum(),_(P,I,H.camera,X,this.type)}H.isPointLightShadow!==!0&&this.type===ei&&T(H,I),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,D)};function T(w,P){let I=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ti(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(P,null,I,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(P,null,I,d,x,null)}function y(w,P,I,S){let M=null,D=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)M=D;else if(M=I.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let v=M.uuid,A=P.uuid,U=c[v];U===void 0&&(U={},c[v]=U);let Y=U[A];Y===void 0&&(Y=M.clone(),U[A]=Y,P.addEventListener("dispose",R)),M=Y}if(M.visible=P.visible,M.wireframe=P.wireframe,S===ei?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:u[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let v=i.properties.get(M);v.light=I}return M}function _(w,P,I,S,M){if(w.visible===!1)return;if(w.layers.test(P.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===ei)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);let A=t.update(w),U=w.material;if(Array.isArray(U)){let Y=A.groups;for(let O=0,X=Y.length;O<X;O++){let H=Y[O],rt=U[H.materialIndex];if(rt&&rt.visible){let F=y(w,rt,S,M);w.onBeforeShadow(i,w,P,I,A,F,H),i.renderBufferDirect(I,null,A,F,w,H),w.onAfterShadow(i,w,P,I,A,F,H)}}}else if(U.visible){let Y=y(w,U,S,M);w.onBeforeShadow(i,w,P,I,A,Y,null),i.renderBufferDirect(I,null,A,Y,w,null),w.onAfterShadow(i,w,P,I,A,Y,null)}}let v=w.children;for(let A=0,U=v.length;A<U;A++)_(v[A],P,I,S,M)}function R(w){w.target.removeEventListener("dispose",R);for(let I in c){let S=c[I],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Cx={[Fa]:Oa,[Ba]:Va,[ka]:Ha,[os]:za,[Oa]:Fa,[Va]:Ba,[Ha]:ka,[za]:os};function Rx(i,t){function e(){let k=!1,Mt=new Le,Tt=null,Dt=new Le(0,0,0,0);return{setMask:function(vt){Tt!==vt&&!k&&(i.colorMask(vt,vt,vt,vt),Tt=vt)},setLocked:function(vt){k=vt},setClear:function(vt,ht,Bt,jt,ye){ye===!0&&(vt*=jt,ht*=jt,Bt*=jt),Mt.set(vt,ht,Bt,jt),Dt.equals(Mt)===!1&&(i.clearColor(vt,ht,Bt,jt),Dt.copy(Mt))},reset:function(){k=!1,Tt=null,Dt.set(-1,0,0,0)}}}function n(){let k=!1,Mt=!1,Tt=null,Dt=null,vt=null;return{setReversed:function(ht){if(Mt!==ht){let Bt=t.get("EXT_clip_control");ht?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),Mt=ht;let jt=vt;vt=null,this.setClear(jt)}},getReversed:function(){return Mt},setTest:function(ht){ht?q(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(ht){Tt!==ht&&!k&&(i.depthMask(ht),Tt=ht)},setFunc:function(ht){if(Mt&&(ht=Cx[ht]),Dt!==ht){switch(ht){case Fa:i.depthFunc(i.NEVER);break;case Oa:i.depthFunc(i.ALWAYS);break;case Ba:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case za:i.depthFunc(i.GEQUAL);break;case Va:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Dt=ht}},setLocked:function(ht){k=ht},setClear:function(ht){vt!==ht&&(Mt&&(ht=1-ht),i.clearDepth(ht),vt=ht)},reset:function(){k=!1,Tt=null,Dt=null,vt=null,Mt=!1}}}function s(){let k=!1,Mt=null,Tt=null,Dt=null,vt=null,ht=null,Bt=null,jt=null,ye=null;return{setTest:function(pe){k||(pe?q(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(pe){Mt!==pe&&!k&&(i.stencilMask(pe),Mt=pe)},setFunc:function(pe,hi,jn){(Tt!==pe||Dt!==hi||vt!==jn)&&(i.stencilFunc(pe,hi,jn),Tt=pe,Dt=hi,vt=jn)},setOp:function(pe,hi,jn){(ht!==pe||Bt!==hi||jt!==jn)&&(i.stencilOp(pe,hi,jn),ht=pe,Bt=hi,jt=jn)},setLocked:function(pe){k=pe},setClear:function(pe){ye!==pe&&(i.clearStencil(pe),ye=pe)},reset:function(){k=!1,Mt=null,Tt=null,Dt=null,vt=null,ht=null,Bt=null,jt=null,ye=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,T=null,y=null,_=null,R=null,w=null,P=new ee(0,0,0),I=0,S=!1,M=null,D=null,v=null,A=null,U=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,X=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=X>=1):H.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=X>=2);let rt=null,F={},Z=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),W=new Le().fromArray(Z),pt=new Le().fromArray(it);function mt(k,Mt,Tt,Dt){let vt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(k,ht),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<Tt;Bt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Mt,0,i.RGBA,1,1,Dt,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(Mt+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return ht}let $={};$[i.TEXTURE_2D]=mt(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(os),st(!1),N(Rc),q(i.CULL_FACE),lt(wi);function q(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function gt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function xt(k,Mt){return u[k]!==Mt?(i.bindFramebuffer(k,Mt),u[k]=Mt,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Mt),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Mt),!0):!1}function J(k,Mt){let Tt=d,Dt=!1;if(k){Tt=f.get(Mt),Tt===void 0&&(Tt=[],f.set(Mt,Tt));let vt=k.textures;if(Tt.length!==vt.length||Tt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Bt=vt.length;ht<Bt;ht++)Tt[ht]=i.COLOR_ATTACHMENT0+ht;Tt.length=vt.length,Dt=!0}}else Tt[0]!==i.BACK&&(Tt[0]=i.BACK,Dt=!0);Dt&&i.drawBuffers(Tt)}function Rt(k){return m!==k?(i.useProgram(k),m=k,!0):!1}let re={[ki]:i.FUNC_ADD,[Fu]:i.FUNC_SUBTRACT,[Ou]:i.FUNC_REVERSE_SUBTRACT};re[Bu]=i.MIN,re[ku]=i.MAX;let L={[zu]:i.ZERO,[Vu]:i.ONE,[Hu]:i.SRC_COLOR,[ra]:i.SRC_ALPHA,[Zu]:i.SRC_ALPHA_SATURATE,[qu]:i.DST_COLOR,[Wu]:i.DST_ALPHA,[Gu]:i.ONE_MINUS_SRC_COLOR,[oa]:i.ONE_MINUS_SRC_ALPHA,[Yu]:i.ONE_MINUS_DST_COLOR,[Xu]:i.ONE_MINUS_DST_ALPHA,[Ju]:i.CONSTANT_COLOR,[$u]:i.ONE_MINUS_CONSTANT_COLOR,[Ku]:i.CONSTANT_ALPHA,[ju]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(k,Mt,Tt,Dt,vt,ht,Bt,jt,ye,pe){if(k===wi){x===!0&&(gt(i.BLEND),x=!1);return}if(x===!1&&(q(i.BLEND),x=!0),k!==Nu){if(k!==g||pe!==S){if((p!==ki||_!==ki)&&(i.blendEquation(i.FUNC_ADD),p=ki,_=ki),pe)switch(k){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pc:i.blendFunc(i.ONE,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}T=null,y=null,R=null,w=null,P.set(0,0,0),I=0,g=k,S=pe}return}vt=vt||Mt,ht=ht||Tt,Bt=Bt||Dt,(Mt!==p||vt!==_)&&(i.blendEquationSeparate(re[Mt],re[vt]),p=Mt,_=vt),(Tt!==T||Dt!==y||ht!==R||Bt!==w)&&(i.blendFuncSeparate(L[Tt],L[Dt],L[ht],L[Bt]),T=Tt,y=Dt,R=ht,w=Bt),(jt.equals(P)===!1||ye!==I)&&(i.blendColor(jt.r,jt.g,jt.b,ye),P.copy(jt),I=ye),g=k,S=!1}function ot(k,Mt){k.side===Ye?gt(i.CULL_FACE):q(i.CULL_FACE);let Tt=k.side===un;Mt&&(Tt=!Tt),st(Tt),k.blending===rs&&k.transparent===!1?lt(wi):lt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Dt=k.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ct(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(k){M!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),M=k)}function N(k){k!==Lu?(q(i.CULL_FACE),k!==D&&(k===Rc?i.cullFace(i.BACK):k===Du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),D=k}function tt(k){k!==v&&(O&&i.lineWidth(k),v=k)}function ct(k,Mt,Tt){k?(q(i.POLYGON_OFFSET_FILL),(A!==Mt||U!==Tt)&&(i.polygonOffset(Mt,Tt),A=Mt,U=Tt)):gt(i.POLYGON_OFFSET_FILL)}function St(k){k?q(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function Gt(k){k===void 0&&(k=i.TEXTURE0+Y-1),rt!==k&&(i.activeTexture(k),rt=k)}function Vt(k,Mt,Tt){Tt===void 0&&(rt===null?Tt=i.TEXTURE0+Y-1:Tt=rt);let Dt=F[Tt];Dt===void 0&&(Dt={type:void 0,texture:void 0},F[Tt]=Dt),(Dt.type!==k||Dt.texture!==Mt)&&(rt!==Tt&&(i.activeTexture(Tt),rt=Tt),i.bindTexture(k,Mt||$[k]),Dt.type=k,Dt.texture=Mt)}function C(){let k=F[rt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ft(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ot(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(k){W.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),W.copy(k))}function Jt(k){pt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),pt.copy(k))}function zt(k,Mt){let Tt=c.get(Mt);Tt===void 0&&(Tt=new WeakMap,c.set(Mt,Tt));let Dt=Tt.get(k);Dt===void 0&&(Dt=i.getUniformBlockIndex(Mt,k.name),Tt.set(k,Dt))}function Ct(k,Mt){let Dt=c.get(Mt).get(k);l.get(Mt)!==Dt&&(i.uniformBlockBinding(Mt,Dt,k.__bindingPointIndex),l.set(Mt,Dt))}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,F={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,T=null,y=null,_=null,R=null,w=null,P=new ee(0,0,0),I=0,S=!1,M=null,D=null,v=null,A=null,U=null,W.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:gt,bindFramebuffer:xt,drawBuffers:J,useProgram:Rt,setBlending:lt,setMaterial:ot,setFlipSided:st,setCullFace:N,setLineWidth:tt,setPolygonOffset:ct,setScissorTest:St,activeTexture:Gt,bindTexture:Vt,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:z,texImage2D:Ot,texImage3D:_t,updateUBOMapping:zt,uniformBlockBinding:Ct,texStorage2D:wt,texStorage3D:Ft,texSubImage2D:K,texSubImage3D:at,compressedTexSubImage2D:et,compressedTexSubImage3D:kt,scissor:Pt,viewport:Jt,reset:te}}function Ix(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return d?new OffscreenCanvas(C,b):Ks("canvas")}function x(C,b,z){let K=1,at=Vt(C);if((at.width>z||at.height>z)&&(K=z/Math.max(at.width,at.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let et=Math.floor(K*at.width),kt=Math.floor(K*at.height);u===void 0&&(u=m(et,kt));let wt=b?m(et,kt):u;return wt.width=et,wt.height=kt,wt.getContext("2d").drawImage(C,0,0,et,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+et+"x"+kt+")."),wt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,b,z,K,at=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let et=b;if(b===i.RED&&(z===i.FLOAT&&(et=i.R32F),z===i.HALF_FLOAT&&(et=i.R16F),z===i.UNSIGNED_BYTE&&(et=i.R8)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(et=i.R8UI),z===i.UNSIGNED_SHORT&&(et=i.R16UI),z===i.UNSIGNED_INT&&(et=i.R32UI),z===i.BYTE&&(et=i.R8I),z===i.SHORT&&(et=i.R16I),z===i.INT&&(et=i.R32I)),b===i.RG&&(z===i.FLOAT&&(et=i.RG32F),z===i.HALF_FLOAT&&(et=i.RG16F),z===i.UNSIGNED_BYTE&&(et=i.RG8)),b===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(et=i.RG8UI),z===i.UNSIGNED_SHORT&&(et=i.RG16UI),z===i.UNSIGNED_INT&&(et=i.RG32UI),z===i.BYTE&&(et=i.RG8I),z===i.SHORT&&(et=i.RG16I),z===i.INT&&(et=i.RG32I)),b===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(et=i.RGB8UI),z===i.UNSIGNED_SHORT&&(et=i.RGB16UI),z===i.UNSIGNED_INT&&(et=i.RGB32UI),z===i.BYTE&&(et=i.RGB8I),z===i.SHORT&&(et=i.RGB16I),z===i.INT&&(et=i.RGB32I)),b===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),z===i.UNSIGNED_INT&&(et=i.RGBA32UI),z===i.BYTE&&(et=i.RGBA8I),z===i.SHORT&&(et=i.RGBA16I),z===i.INT&&(et=i.RGBA32I)),b===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),b===i.RGBA){let kt=at?Dr:fe.getTransfer(K);z===i.FLOAT&&(et=i.RGBA32F),z===i.HALF_FLOAT&&(et=i.RGBA16F),z===i.UNSIGNED_BYTE&&(et=kt===ge?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function _(C,b){let z;return C?b===null||b===qi||b===cr?z=i.DEPTH24_STENCIL8:b===ni?z=i.DEPTH32F_STENCIL8:b===ar&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===qi||b===cr?z=i.DEPTH_COMPONENT24:b===ni?z=i.DEPTH_COMPONENT32F:b===ar&&(z=i.DEPTH_COMPONENT16),z}function R(C,b){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Nn&&C.minFilter!==Gn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function w(C){let b=C.target;b.removeEventListener("dispose",w),I(b),b.isVideoTexture&&h.delete(b)}function P(C){let b=C.target;b.removeEventListener("dispose",P),M(b)}function I(C){let b=n.get(C);if(b.__webglInit===void 0)return;let z=C.source,K=f.get(z);if(K){let at=K[b.__cacheKey];at.usedTimes--,at.usedTimes===0&&S(C),Object.keys(K).length===0&&f.delete(z)}n.remove(C)}function S(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let z=C.source,K=f.get(z);delete K[b.__cacheKey],o.memory.textures--}function M(C){let b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let at=0;at<b.__webglFramebuffer[K].length;at++)i.deleteFramebuffer(b.__webglFramebuffer[K][at]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let z=C.textures;for(let K=0,at=z.length;K<at;K++){let et=n.get(z[K]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(z[K])}n.remove(C)}let D=0;function v(){D=0}function A(){let C=D;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function U(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function Y(C,b){let z=n.get(C);if(C.isVideoTexture&&St(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(z,C,b);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function O(C,b){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){$(z,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function X(C,b){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){$(z,C,b);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function H(C,b){let z=n.get(C);if(C.version>0&&z.__version!==C.version){q(z,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}let rt={[aa]:i.REPEAT,[Bi]:i.CLAMP_TO_EDGE,[la]:i.MIRRORED_REPEAT},F={[Nn]:i.NEAREST,[cf]:i.NEAREST_MIPMAP_NEAREST,[co]:i.NEAREST_MIPMAP_LINEAR,[Gn]:i.LINEAR,[Xa]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},Z={[df]:i.NEVER,[vf]:i.ALWAYS,[pf]:i.LESS,[Xc]:i.LEQUAL,[mf]:i.EQUAL,[_f]:i.GEQUAL,[gf]:i.GREATER,[xf]:i.NOTEQUAL};function it(C,b){if(b.type===ni&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Gn||b.magFilter===Xa||b.magFilter===co||b.magFilter===Xi||b.minFilter===Gn||b.minFilter===Xa||b.minFilter===co||b.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,rt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,rt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,rt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,F[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,F[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Z[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Nn||b.minFilter!==co&&b.minFilter!==Xi||b.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function W(C,b){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",w));let K=b.source,at=f.get(K);at===void 0&&(at={},f.set(K,at));let et=U(b);if(et!==C.__cacheKey){at[et]===void 0&&(at[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),at[et].usedTimes++;let kt=at[C.__cacheKey];kt!==void 0&&(at[C.__cacheKey].usedTimes--,kt.usedTimes===0&&S(b)),C.__cacheKey=et,C.__webglTexture=at[et].texture}return z}function pt(C,b,z){return Math.floor(Math.floor(C/z)/b)}function mt(C,b,z,K){let et=C.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,z,K,b.data);else{et.sort((_t,Pt)=>_t.start-Pt.start);let kt=0;for(let _t=1;_t<et.length;_t++){let Pt=et[kt],Jt=et[_t],zt=Pt.start+Pt.count,Ct=pt(Jt.start,b.width,4),te=pt(Pt.start,b.width,4);Jt.start<=zt+1&&Ct===te&&pt(Jt.start+Jt.count-1,b.width,4)===Ct?Pt.count=Math.max(Pt.count,Jt.start+Jt.count-Pt.start):(++kt,et[kt]=Jt)}et.length=kt+1;let wt=i.getParameter(i.UNPACK_ROW_LENGTH),Ft=i.getParameter(i.UNPACK_SKIP_PIXELS),Ot=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let _t=0,Pt=et.length;_t<Pt;_t++){let Jt=et[_t],zt=Math.floor(Jt.start/4),Ct=Math.ceil(Jt.count/4),te=zt%b.width,k=Math.floor(zt/b.width),Mt=Ct,Tt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,te),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,te,k,Mt,Tt,z,K,b.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,wt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ot)}}function $(C,b,z){let K=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=i.TEXTURE_3D);let at=W(C,b),et=b.source;e.bindTexture(K,C.__webglTexture,i.TEXTURE0+z);let kt=n.get(et);if(et.version!==kt.__version||at===!0){e.activeTexture(i.TEXTURE0+z);let wt=fe.getPrimaries(fe.workingColorSpace),Ft=b.colorSpace===Ei?null:fe.getPrimaries(b.colorSpace),Ot=b.colorSpace===Ei||wt===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let _t=x(b.image,!1,s.maxTextureSize);_t=Gt(b,_t);let Pt=r.convert(b.format,b.colorSpace),Jt=r.convert(b.type),zt=y(b.internalFormat,Pt,Jt,b.colorSpace,b.isVideoTexture);it(K,b);let Ct,te=b.mipmaps,k=b.isVideoTexture!==!0,Mt=kt.__version===void 0||at===!0,Tt=et.dataReady,Dt=R(b,_t);if(b.isDepthTexture)zt=_(b.format===hr,b.type),Mt&&(k?e.texStorage2D(i.TEXTURE_2D,1,zt,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,zt,_t.width,_t.height,0,Pt,Jt,null));else if(b.isDataTexture)if(te.length>0){k&&Mt&&e.texStorage2D(i.TEXTURE_2D,Dt,zt,te[0].width,te[0].height);for(let vt=0,ht=te.length;vt<ht;vt++)Ct=te[vt],k?Tt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Ct.width,Ct.height,Pt,Jt,Ct.data):e.texImage2D(i.TEXTURE_2D,vt,zt,Ct.width,Ct.height,0,Pt,Jt,Ct.data);b.generateMipmaps=!1}else k?(Mt&&e.texStorage2D(i.TEXTURE_2D,Dt,zt,_t.width,_t.height),Tt&&mt(b,_t,Pt,Jt)):e.texImage2D(i.TEXTURE_2D,0,zt,_t.width,_t.height,0,Pt,Jt,_t.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){k&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,zt,te[0].width,te[0].height,_t.depth);for(let vt=0,ht=te.length;vt<ht;vt++)if(Ct=te[vt],b.format!==Fn)if(Pt!==null)if(k){if(Tt)if(b.layerUpdates.size>0){let Bt=jc(Ct.width,Ct.height,b.format,b.type);for(let jt of b.layerUpdates){let ye=Ct.data.subarray(jt*Bt/Ct.data.BYTES_PER_ELEMENT,(jt+1)*Bt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,jt,Ct.width,Ct.height,1,Pt,ye)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,Ct.width,Ct.height,_t.depth,Pt,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,zt,Ct.width,Ct.height,_t.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,Ct.width,Ct.height,_t.depth,Pt,Jt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,zt,Ct.width,Ct.height,_t.depth,0,Pt,Jt,Ct.data)}else{k&&Mt&&e.texStorage2D(i.TEXTURE_2D,Dt,zt,te[0].width,te[0].height);for(let vt=0,ht=te.length;vt<ht;vt++)Ct=te[vt],b.format!==Fn?Pt!==null?k?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,Ct.width,Ct.height,Pt,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,zt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?Tt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Ct.width,Ct.height,Pt,Jt,Ct.data):e.texImage2D(i.TEXTURE_2D,vt,zt,Ct.width,Ct.height,0,Pt,Jt,Ct.data)}else if(b.isDataArrayTexture)if(k){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,zt,_t.width,_t.height,_t.depth),Tt)if(b.layerUpdates.size>0){let vt=jc(_t.width,_t.height,b.format,b.type);for(let ht of b.layerUpdates){let Bt=_t.data.subarray(ht*vt/_t.data.BYTES_PER_ELEMENT,(ht+1)*vt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,_t.width,_t.height,1,Pt,Jt,Bt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Pt,Jt,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,_t.width,_t.height,_t.depth,0,Pt,Jt,_t.data);else if(b.isData3DTexture)k?(Mt&&e.texStorage3D(i.TEXTURE_3D,Dt,zt,_t.width,_t.height,_t.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Pt,Jt,_t.data)):e.texImage3D(i.TEXTURE_3D,0,zt,_t.width,_t.height,_t.depth,0,Pt,Jt,_t.data);else if(b.isFramebufferTexture){if(Mt)if(k)e.texStorage2D(i.TEXTURE_2D,Dt,zt,_t.width,_t.height);else{let vt=_t.width,ht=_t.height;for(let Bt=0;Bt<Dt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,zt,vt,ht,0,Pt,Jt,null),vt>>=1,ht>>=1}}else if(te.length>0){if(k&&Mt){let vt=Vt(te[0]);e.texStorage2D(i.TEXTURE_2D,Dt,zt,vt.width,vt.height)}for(let vt=0,ht=te.length;vt<ht;vt++)Ct=te[vt],k?Tt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Pt,Jt,Ct):e.texImage2D(i.TEXTURE_2D,vt,zt,Pt,Jt,Ct);b.generateMipmaps=!1}else if(k){if(Mt){let vt=Vt(_t);e.texStorage2D(i.TEXTURE_2D,Dt,zt,vt.width,vt.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Jt,_t)}else e.texImage2D(i.TEXTURE_2D,0,zt,Pt,Jt,_t);g(b)&&p(K),kt.__version=et.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function q(C,b,z){if(b.image.length!==6)return;let K=W(C,b),at=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);let et=n.get(at);if(at.version!==et.__version||K===!0){e.activeTexture(i.TEXTURE0+z);let kt=fe.getPrimaries(fe.workingColorSpace),wt=b.colorSpace===Ei?null:fe.getPrimaries(b.colorSpace),Ft=b.colorSpace===Ei||kt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let Ot=b.isCompressedTexture||b.image[0].isCompressedTexture,_t=b.image[0]&&b.image[0].isDataTexture,Pt=[];for(let ht=0;ht<6;ht++)!Ot&&!_t?Pt[ht]=x(b.image[ht],!0,s.maxCubemapSize):Pt[ht]=_t?b.image[ht].image:b.image[ht],Pt[ht]=Gt(b,Pt[ht]);let Jt=Pt[0],zt=r.convert(b.format,b.colorSpace),Ct=r.convert(b.type),te=y(b.internalFormat,zt,Ct,b.colorSpace),k=b.isVideoTexture!==!0,Mt=et.__version===void 0||K===!0,Tt=at.dataReady,Dt=R(b,Jt);it(i.TEXTURE_CUBE_MAP,b);let vt;if(Ot){k&&Mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,te,Jt.width,Jt.height);for(let ht=0;ht<6;ht++){vt=Pt[ht].mipmaps;for(let Bt=0;Bt<vt.length;Bt++){let jt=vt[Bt];b.format!==Fn?zt!==null?k?Tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt,0,0,jt.width,jt.height,zt,jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt,te,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt,0,0,jt.width,jt.height,zt,Ct,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt,te,jt.width,jt.height,0,zt,Ct,jt.data)}}}else{if(vt=b.mipmaps,k&&Mt){vt.length>0&&Dt++;let ht=Vt(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,te,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(_t){k?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Pt[ht].width,Pt[ht].height,zt,Ct,Pt[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,te,Pt[ht].width,Pt[ht].height,0,zt,Ct,Pt[ht].data);for(let Bt=0;Bt<vt.length;Bt++){let ye=vt[Bt].image[ht].image;k?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt+1,0,0,ye.width,ye.height,zt,Ct,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt+1,te,ye.width,ye.height,0,zt,Ct,ye.data)}}else{k?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,zt,Ct,Pt[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,te,zt,Ct,Pt[ht]);for(let Bt=0;Bt<vt.length;Bt++){let jt=vt[Bt];k?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt+1,0,0,zt,Ct,jt.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt+1,te,zt,Ct,jt.image[ht])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),et.__version=at.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function gt(C,b,z,K,at,et){let kt=r.convert(z.format,z.colorSpace),wt=r.convert(z.type),Ft=y(z.internalFormat,kt,wt,z.colorSpace),Ot=n.get(b),_t=n.get(z);if(_t.__renderTarget=b,!Ot.__hasExternalTextures){let Pt=Math.max(1,b.width>>et),Jt=Math.max(1,b.height>>et);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,et,Ft,Pt,Jt,b.depth,0,kt,wt,null):e.texImage2D(at,et,Ft,Pt,Jt,0,kt,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ct(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,at,_t.__webglTexture,0,tt(b)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,at,_t.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(C,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let K=b.depthTexture,at=K&&K.isDepthTexture?K.type:null,et=_(b.stencilBuffer,at),kt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=tt(b);ct(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,et,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,et,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,et,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,C)}else{let K=b.textures;for(let at=0;at<K.length;at++){let et=K[at],kt=r.convert(et.format,et.colorSpace),wt=r.convert(et.type),Ft=y(et.internalFormat,kt,wt,et.colorSpace),Ot=tt(b);z&&ct(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,Ft,b.width,b.height):ct(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,Ft,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ft,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function J(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);let at=K.__webglTexture,et=tt(b);if(b.depthTexture.format===$s)ct(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(b.depthTexture.format===hr)ct(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Rt(C){let b=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let K=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){let at=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",at)};K.addEventListener("dispose",at),b.__depthDisposeCallback=at}b.__boundDepthTexture=K}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let K=C.texture.mipmaps;K&&K.length>0?J(b.__webglFramebuffer[0],C):J(b.__webglFramebuffer,C)}else if(z){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=i.createRenderbuffer(),xt(b.__webglDepthbuffer[K],C,!1);else{let at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=b.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,et)}}else{let K=C.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),xt(b.__webglDepthbuffer,C,!1);else{let at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,et)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(C,b,z){let K=n.get(C);b!==void 0&&gt(K.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Rt(C)}function L(C){let b=C.texture,z=n.get(C),K=n.get(b);C.addEventListener("dispose",P);let at=C.textures,et=C.isWebGLCubeRenderTarget===!0,kt=at.length>1;if(kt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=b.version,o.memory.textures++),et){z.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[wt]=[];for(let Ft=0;Ft<b.mipmaps.length;Ft++)z.__webglFramebuffer[wt][Ft]=i.createFramebuffer()}else z.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let wt=0;wt<b.mipmaps.length;wt++)z.__webglFramebuffer[wt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(kt)for(let wt=0,Ft=at.length;wt<Ft;wt++){let Ot=n.get(at[wt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ct(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let wt=0;wt<at.length;wt++){let Ft=at[wt];z.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[wt]);let Ot=r.convert(Ft.format,Ft.colorSpace),_t=r.convert(Ft.type),Pt=y(Ft.internalFormat,Ot,_t,Ft.colorSpace,C.isXRRenderTarget===!0),Jt=tt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Pt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,z.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),it(i.TEXTURE_CUBE_MAP,b);for(let wt=0;wt<6;wt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ft=0;Ft<b.mipmaps.length;Ft++)gt(z.__webglFramebuffer[wt][Ft],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ft);else gt(z.__webglFramebuffer[wt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);g(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let wt=0,Ft=at.length;wt<Ft;wt++){let Ot=at[wt],_t=n.get(Ot),Pt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Pt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Pt,_t.__webglTexture),it(Pt,Ot),gt(z.__webglFramebuffer,C,Ot,i.COLOR_ATTACHMENT0+wt,Pt,0),g(Ot)&&p(Pt)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(wt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,K.__webglTexture),it(wt,b),b.mipmaps&&b.mipmaps.length>0)for(let Ft=0;Ft<b.mipmaps.length;Ft++)gt(z.__webglFramebuffer[Ft],C,b,i.COLOR_ATTACHMENT0,wt,Ft);else gt(z.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,wt,0);g(b)&&p(wt),e.unbindTexture()}C.depthBuffer&&Rt(C)}function lt(C){let b=C.textures;for(let z=0,K=b.length;z<K;z++){let at=b[z];if(g(at)){let et=T(C),kt=n.get(at).__webglTexture;e.bindTexture(et,kt),p(et),e.unbindTexture()}}}let ot=[],st=[];function N(C){if(C.samples>0){if(ct(C)===!1){let b=C.textures,z=C.width,K=C.height,at=i.COLOR_BUFFER_BIT,et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(C),wt=b.length>1;if(wt)for(let Ot=0;Ot<b.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);let Ft=C.texture.mipmaps;Ft&&Ft.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Ot=0;Ot<b.length;Ot++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Ot]);let _t=n.get(b[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_t,0)}i.blitFramebuffer(0,0,z,K,0,0,z,K,at,i.NEAREST),l===!0&&(ot.length=0,st.length=0,ot.push(i.COLOR_ATTACHMENT0+Ot),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ot.push(et),st.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,st)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let Ot=0;Ot<b.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Ot]);let _t=n.get(b[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,_t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function tt(C){return Math.min(s.maxSamples,C.samples)}function ct(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function St(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Gt(C,b){let z=C.colorSpace,K=C.format,at=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==as&&z!==Ei&&(fe.getTransfer(z)===ge?(K!==Fn||at!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function Vt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=v,this.setTexture2D=Y,this.setTexture2DArray=O,this.setTexture3D=X,this.setTextureCube=H,this.rebindTextures=re,this.setupRenderTarget=L,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ct}function Px(i,t){function e(n,s=Ei){let r,o=fe.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fc)return i.BYTE;if(n===Oc)return i.SHORT;if(n===ar)return i.UNSIGNED_SHORT;if(n===qa)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===lr)return i.HALF_FLOAT;if(n===zc)return i.ALPHA;if(n===Vc)return i.RGB;if(n===Fn)return i.RGBA;if(n===$s)return i.DEPTH_COMPONENT;if(n===hr)return i.DEPTH_STENCIL;if(n===Hc)return i.RED;if(n===Ja)return i.RED_INTEGER;if(n===Gc)return i.RG;if(n===$a)return i.RG_INTEGER;if(n===Ka)return i.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===Qa||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nl||n===il)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===al)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ll)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ul)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vl||n===yl||n===Ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vl)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bl||n===Sl||n===wl||n===Tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dx=`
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

}`,uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new En({vertexShader:Lx,fragmentShader:Dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xn(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fh=class extends yi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new uh,p={},T=e.getContextAttributes(),y=null,_=null,R=[],w=[],P=new Et,I=null,S=new gn;S.viewport=new Le;let M=new gn;M.viewport=new Le;let D=[S,M],v=new Na,A=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let q=R[$];return q===void 0&&(q=new tr,R[$]=q),q.getTargetRaySpace()},this.getControllerGrip=function($){let q=R[$];return q===void 0&&(q=new tr,R[$]=q),q.getGripSpace()},this.getHand=function($){let q=R[$];return q===void 0&&(q=new tr,R[$]=q),q.getHandSpace()};function Y($){let q=w.indexOf($.inputSource);if(q===-1)return;let gt=R[q];gt!==void 0&&(gt.update($.inputSource,$.frame,c||o),gt.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",X);for(let $=0;$<R.length;$++){let q=w[$];q!==null&&(w[$]=null,R[$].disconnect(q))}A=null,U=null,g.reset();for(let $ in p)delete p[$];t.setRenderTarget(y),d=null,f=null,u=null,s=null,_=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",O),s.addEventListener("inputsourceschange",X),T.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,xt=null,J=null;T.depth&&(J=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=T.stencil?hr:$s,xt=T.stencil?cr:qi);let Rt={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Rt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new ti(f.textureWidth,f.textureHeight,{format:Fn,type:Xn,depthTexture:new Wr(f.textureWidth,f.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let gt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new ti(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),mt.setContext(s),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X($){for(let q=0;q<$.removed.length;q++){let gt=$.removed[q],xt=w.indexOf(gt);xt>=0&&(w[xt]=null,R[xt].disconnect(gt))}for(let q=0;q<$.added.length;q++){let gt=$.added[q],xt=w.indexOf(gt);if(xt===-1){for(let Rt=0;Rt<R.length;Rt++)if(Rt>=w.length){w.push(gt),xt=Rt;break}else if(w[Rt]===null){w[Rt]=gt,xt=Rt;break}if(xt===-1)break}let J=R[xt];J&&J.connect(gt)}}let H=new B,rt=new B;function F($,q,gt){H.setFromMatrixPosition(q.matrixWorld),rt.setFromMatrixPosition(gt.matrixWorld);let xt=H.distanceTo(rt),J=q.projectionMatrix.elements,Rt=gt.projectionMatrix.elements,re=J[14]/(J[10]-1),L=J[14]/(J[10]+1),lt=(J[9]+1)/J[5],ot=(J[9]-1)/J[5],st=(J[8]-1)/J[0],N=(Rt[8]+1)/Rt[0],tt=re*st,ct=re*N,St=xt/(-st+N),Gt=St*-st;if(q.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Gt),$.translateZ(St),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),J[10]===-1)$.projectionMatrix.copy(q.projectionMatrix),$.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Vt=re+St,C=L+St,b=tt-Gt,z=ct+(xt-Gt),K=lt*L/C*Vt,at=ot*L/C*Vt;$.projectionMatrix.makePerspective(b,z,K,at,Vt,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Z($,q){q===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(q.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let q=$.near,gt=$.far;g.texture!==null&&(g.depthNear>0&&(q=g.depthNear),g.depthFar>0&&(gt=g.depthFar)),v.near=M.near=S.near=q,v.far=M.far=S.far=gt,(A!==v.near||U!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),A=v.near,U=v.far),v.layers.mask=$.layers.mask|6,S.layers.mask=v.layers.mask&3,M.layers.mask=v.layers.mask&5;let xt=$.parent,J=v.cameras;Z(v,xt);for(let Rt=0;Rt<J.length;Rt++)Z(J[Rt],xt);J.length===2?F(v,S,M):v.projectionMatrix.copy(S.projectionMatrix),it($,v,xt)};function it($,q,gt){gt===null?$.matrix.copy(q.matrixWorld):($.matrix.copy(gt.matrixWorld),$.matrix.invert(),$.matrix.multiply(q.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(q.projectionMatrix),$.projectionMatrixInverse.copy(q.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ha*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(v)},this.getCameraTexture=function($){return p[$]};let W=null;function pt($,q){if(h=q.getViewerPose(c||o),m=q,h!==null){let gt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let xt=!1;gt.length!==v.cameras.length&&(v.cameras.length=0,xt=!0);for(let L=0;L<gt.length;L++){let lt=gt[L],ot=null;if(d!==null)ot=d.getViewport(lt);else{let N=u.getViewSubImage(f,lt);ot=N.viewport,L===0&&(t.setRenderTargetTextures(_,N.colorTexture,N.depthStencilTexture),t.setRenderTarget(_))}let st=D[L];st===void 0&&(st=new gn,st.layers.enable(L),st.viewport=new Le,D[L]=st),st.matrix.fromArray(lt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(lt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ot.x,ot.y,ot.width,ot.height),L===0&&(v.matrix.copy(st.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),xt===!0&&v.cameras.push(st)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let L=u.getDepthInformation(gt[0]);L&&L.isValid&&L.texture&&g.init(L,s.renderState)}if(J&&J.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<gt.length;L++){let lt=gt[L].camera;if(lt){let ot=p[lt];ot||(ot=new Xr,p[lt]=ot);let st=u.getCameraImage(lt);ot.sourceTexture=st}}}}for(let gt=0;gt<R.length;gt++){let xt=w[gt],J=R[gt];xt!==null&&J!==void 0&&J.update(xt,q,c||o)}W&&W($,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),m=null}let mt=new jf;mt.setAnimationLoop(pt),this.setAnimationLoop=function($){W=$},this.dispose=function(){}}},ys=new Wn,Ux=new Te;function Nx(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Zc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,T,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,T,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===un&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===un&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let T=t.get(p),y=T.envMap,_=T.envMapRotation;y&&(g.envMap.value=y,ys.copy(_),ys.x*=-1,ys.y*=-1,ys.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),g.envMapRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(ys)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,T,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*T,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,T){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let T=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,y){let _=y.program;n.uniformBlockBinding(T,_)}function c(T,y){let _=s[T.id];_===void 0&&(m(T),_=h(T),s[T.id]=_,T.addEventListener("dispose",g));let R=y.program;n.updateUBOMapping(T,R);let w=t.render.frame;r[T.id]!==w&&(f(T),r[T.id]=w)}function h(T){let y=u();T.__bindingPointIndex=y;let _=i.createBuffer(),R=T.__size,w=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,R,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let y=s[T.id],_=T.uniforms,R=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,P=_.length;w<P;w++){let I=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,M=I.length;S<M;S++){let D=I[S];if(d(D,w,S,R)===!0){let v=D.__offset,A=Array.isArray(D.value)?D.value:[D.value],U=0;for(let Y=0;Y<A.length;Y++){let O=A[Y],X=x(O);typeof O=="number"||typeof O=="boolean"?(D.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,v+U,D.__data)):O.isMatrix3?(D.__data[0]=O.elements[0],D.__data[1]=O.elements[1],D.__data[2]=O.elements[2],D.__data[3]=0,D.__data[4]=O.elements[3],D.__data[5]=O.elements[4],D.__data[6]=O.elements[5],D.__data[7]=0,D.__data[8]=O.elements[6],D.__data[9]=O.elements[7],D.__data[10]=O.elements[8],D.__data[11]=0):(O.toArray(D.__data,U),U+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,v,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(T,y,_,R){let w=T.value,P=y+"_"+_;if(R[P]===void 0)return typeof w=="number"||typeof w=="boolean"?R[P]=w:R[P]=w.clone(),!0;{let I=R[P];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return R[P]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function m(T){let y=T.uniforms,_=0,R=16;for(let P=0,I=y.length;P<I;P++){let S=Array.isArray(y[P])?y[P]:[y[P]];for(let M=0,D=S.length;M<D;M++){let v=S[M],A=Array.isArray(v.value)?v.value:[v.value];for(let U=0,Y=A.length;U<Y;U++){let O=A[U],X=x(O),H=_%R,rt=H%X.boundary,F=H+rt;_+=rt,F!==0&&R-F<X.storage&&(_+=R-F),v.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),v.__offset=_,_+=X.storage}}}let w=_%R;return w>0&&(_+=R-w),T.__size=_,T.__cache={},this}function x(T){let y={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(y.boundary=4,y.storage=4):T.isVector2?(y.boundary=8,y.storage=8):T.isVector3||T.isColor?(y.boundary=16,y.storage=12):T.isVector4?(y.boundary=16,y.storage=16):T.isMatrix3?(y.boundary=48,y.storage=48):T.isMatrix4?(y.boundary=64,y.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),y}function g(T){let y=T.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Il=class{constructor(t={}){let{canvas:e=yf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,T=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,R=!1;this._outputColorSpace=qe;let w=0,P=0,I=null,S=-1,M=null,D=new Le,v=new Le,A=null,U=new ee(0),Y=0,O=e.width,X=e.height,H=1,rt=null,F=null,Z=new Le(0,0,O,X),it=new Le(0,0,O,X),W=!1,pt=new er,mt=!1,$=!1,q=new Te,gt=new B,xt=new Le,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function re(){return I===null?H:1}let L=n;function lt(E,V){return e.getContext(E,V)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),L===null){let V="webgl2";if(L=lt(V,E),L===null)throw lt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ot,st,N,tt,ct,St,Gt,Vt,C,b,z,K,at,et,kt,wt,Ft,Ot,_t,Pt,Jt,zt,Ct,te;function k(){ot=new t1(L),ot.init(),zt=new Px(L,ot),st=new Yg(L,ot,t,zt),N=new Rx(L,ot),st.reversedDepthBuffer&&f&&N.buffers.depth.setReversed(!0),tt=new i1(L),ct=new gx,St=new Ix(L,ot,N,ct,st,zt,tt),Gt=new Jg(_),Vt=new Qg(_),C=new cm(L),Ct=new Xg(L,C),b=new e1(L,C,tt,Ct),z=new r1(L,b,C,tt),_t=new s1(L,st,St),wt=new Zg(ct),K=new mx(_,Gt,Vt,ot,st,Ct,wt),at=new Nx(_,ct),et=new _x,kt=new wx(ot),Ot=new Wg(_,Gt,Vt,N,z,d,l),Ft=new Ax(_,z,st),te=new Fx(L,tt,st,N),Pt=new qg(L,ot,tt),Jt=new n1(L,ot,tt),tt.programs=K.programs,_.capabilities=st,_.extensions=ot,_.properties=ct,_.renderLists=et,_.shadowMap=Ft,_.state=N,_.info=tt}k();let Mt=new fh(_,L);this.xr=Mt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=ot.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ot.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(O,X,!1))},this.getSize=function(E){return E.set(O,X)},this.setSize=function(E,V,j=!0){if(Mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=E,X=V,e.width=Math.floor(E*H),e.height=Math.floor(V*H),j===!0&&(e.style.width=E+"px",e.style.height=V+"px"),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(O*H,X*H).floor()},this.setDrawingBufferSize=function(E,V,j){O=E,X=V,H=j,e.width=Math.floor(E*j),e.height=Math.floor(V*j),this.setViewport(0,0,E,V)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(Z)},this.setViewport=function(E,V,j,Q){E.isVector4?Z.set(E.x,E.y,E.z,E.w):Z.set(E,V,j,Q),N.viewport(D.copy(Z).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(it)},this.setScissor=function(E,V,j,Q){E.isVector4?it.set(E.x,E.y,E.z,E.w):it.set(E,V,j,Q),N.scissor(v.copy(it).multiplyScalar(H).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(E){N.setScissorTest(W=E)},this.setOpaqueSort=function(E){rt=E},this.setTransparentSort=function(E){F=E},this.getClearColor=function(E){return E.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,j=!0){let Q=0;if(E){let G=!1;if(I!==null){let yt=I.texture.format;G=yt===Ka||yt===$a||yt===Ja}if(G){let yt=I.texture.type,It=yt===Xn||yt===qi||yt===ar||yt===cr||yt===Ya||yt===Za,Nt=Ot.getClearColor(),Lt=Ot.getClearAlpha(),Yt=Nt.r,$t=Nt.g,Wt=Nt.b;It?(m[0]=Yt,m[1]=$t,m[2]=Wt,m[3]=Lt,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=Yt,x[1]=$t,x[2]=Wt,x[3]=Lt,L.clearBufferiv(L.COLOR,0,x))}else Q|=L.COLOR_BUFFER_BIT}V&&(Q|=L.DEPTH_BUFFER_BIT),j&&(Q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ot.dispose(),et.dispose(),kt.dispose(),ct.dispose(),Gt.dispose(),Vt.dispose(),z.dispose(),Ct.dispose(),te.dispose(),K.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",jn),Mt.removeEventListener("sessionend",Gh),Ki.stop()};function Tt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=tt.autoReset,V=Ft.enabled,j=Ft.autoUpdate,Q=Ft.needsUpdate,G=Ft.type;k(),tt.autoReset=E,Ft.enabled=V,Ft.autoUpdate=j,Ft.needsUpdate=Q,Ft.type=G}function vt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ht(E){let V=E.target;V.removeEventListener("dispose",ht),Bt(V)}function Bt(E){jt(E),ct.remove(E)}function jt(E){let V=ct.get(E).programs;V!==void 0&&(V.forEach(function(j){K.releaseProgram(j)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,j,Q,G,yt){V===null&&(V=J);let It=G.isMesh&&G.matrixWorld.determinant()<0,Nt=Gd(E,V,j,Q,G);N.setMaterial(Q,It);let Lt=j.index,Yt=1;if(Q.wireframe===!0){if(Lt=b.getWireframeAttribute(j),Lt===void 0)return;Yt=2}let $t=j.drawRange,Wt=j.attributes.position,ae=$t.start*Yt,_e=($t.start+$t.count)*Yt;yt!==null&&(ae=Math.max(ae,yt.start*Yt),_e=Math.min(_e,(yt.start+yt.count)*Yt)),Lt!==null?(ae=Math.max(ae,0),_e=Math.min(_e,Lt.count)):Wt!=null&&(ae=Math.max(ae,0),_e=Math.min(_e,Wt.count));let Ue=_e-ae;if(Ue<0||Ue===1/0)return;Ct.setup(G,Q,Nt,j,Lt);let Se,ve=Pt;if(Lt!==null&&(Se=C.get(Lt),ve=Jt,ve.setIndex(Se)),G.isMesh)Q.wireframe===!0?(N.setLineWidth(Q.wireframeLinewidth*re()),ve.setMode(L.LINES)):ve.setMode(L.TRIANGLES);else if(G.isLine){let qt=Q.linewidth;qt===void 0&&(qt=1),N.setLineWidth(qt*re()),G.isLineSegments?ve.setMode(L.LINES):G.isLineLoop?ve.setMode(L.LINE_LOOP):ve.setMode(L.LINE_STRIP)}else G.isPoints?ve.setMode(L.POINTS):G.isSprite&&ve.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))ve.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let qt=G._multiDrawStarts,Re=G._multiDrawCounts,de=G._multiDrawCount,bn=Lt?C.get(Lt).bytesPerElement:1,Ns=ct.get(Q).currentProgram.getUniforms();for(let Sn=0;Sn<de;Sn++)Ns.setValue(L,"_gl_DrawID",Sn),ve.render(qt[Sn]/bn,Re[Sn])}else if(G.isInstancedMesh)ve.renderInstances(ae,Ue,G.count);else if(j.isInstancedBufferGeometry){let qt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Re=Math.min(j.instanceCount,qt);ve.renderInstances(ae,Ue,Re)}else ve.render(ae,Ue)};function ye(E,V,j){E.transparent===!0&&E.side===Ye&&E.forceSinglePass===!1?(E.side=un,E.needsUpdate=!0,Ao(E,V,j),E.side=vi,E.needsUpdate=!0,Ao(E,V,j),E.side=Ye):Ao(E,V,j)}this.compile=function(E,V,j=null){j===null&&(j=E),p=kt.get(j),p.init(V),y.push(p),j.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),E!==j&&E.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let Q=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let yt=G.material;if(yt)if(Array.isArray(yt))for(let It=0;It<yt.length;It++){let Nt=yt[It];ye(Nt,j,G),Q.add(Nt)}else ye(yt,j,G),Q.add(yt)}),p=y.pop(),Q},this.compileAsync=function(E,V,j=null){let Q=this.compile(E,V,j);return new Promise(G=>{function yt(){if(Q.forEach(function(It){ct.get(It).currentProgram.isReady()&&Q.delete(It)}),Q.size===0){G(E);return}setTimeout(yt,10)}ot.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let pe=null;function hi(E){pe&&pe(E)}function jn(){Ki.stop()}function Gh(){Ki.start()}let Ki=new jf;Ki.setAnimationLoop(hi),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(E){pe=E,Mt.setAnimationLoop(E),E===null?Ki.stop():Ki.start()},Mt.addEventListener("sessionstart",jn),Mt.addEventListener("sessionend",Gh),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(V),V=Mt.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,V,I),p=kt.get(E,y.length),p.init(V),y.push(p),q.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),pt.setFromProjectionMatrix(q,Hn,V.reversedDepth),$=this.localClippingEnabled,mt=wt.init(this.clippingPlanes,$),g=et.get(E,T.length),g.init(),T.push(g),Mt.enabled===!0&&Mt.isPresenting===!0){let yt=_.xr.getDepthSensingMesh();yt!==null&&Hl(yt,V,-1/0,_.sortObjects)}Hl(E,V,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(rt,F),Rt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Rt&&Ot.addToRenderList(g,E),this.info.render.frame++,mt===!0&&wt.beginShadows();let j=p.state.shadowsArray;Ft.render(j,E,V),mt===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=g.opaque,G=g.transmissive;if(p.setupLights(),V.isArrayCamera){let yt=V.cameras;if(G.length>0)for(let It=0,Nt=yt.length;It<Nt;It++){let Lt=yt[It];Xh(Q,G,E,Lt)}Rt&&Ot.render(E);for(let It=0,Nt=yt.length;It<Nt;It++){let Lt=yt[It];Wh(g,E,Lt,Lt.viewport)}}else G.length>0&&Xh(Q,G,E,V),Rt&&Ot.render(E),Wh(g,E,V);I!==null&&P===0&&(St.updateMultisampleRenderTarget(I),St.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(_,E,V),Ct.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],mt===!0&&wt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function Hl(E,V,j,Q){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||pt.intersectsSprite(E)){Q&&xt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(q);let It=z.update(E),Nt=E.material;Nt.visible&&g.push(E,It,Nt,j,xt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||pt.intersectsObject(E))){let It=z.update(E),Nt=E.material;if(Q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),xt.copy(E.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),xt.copy(It.boundingSphere.center)),xt.applyMatrix4(E.matrixWorld).applyMatrix4(q)),Array.isArray(Nt)){let Lt=It.groups;for(let Yt=0,$t=Lt.length;Yt<$t;Yt++){let Wt=Lt[Yt],ae=Nt[Wt.materialIndex];ae&&ae.visible&&g.push(E,It,ae,j,xt.z,Wt)}}else Nt.visible&&g.push(E,It,Nt,j,xt.z,null)}}let yt=E.children;for(let It=0,Nt=yt.length;It<Nt;It++)Hl(yt[It],V,j,Q)}function Wh(E,V,j,Q){let G=E.opaque,yt=E.transmissive,It=E.transparent;p.setupLightsView(j),mt===!0&&wt.setGlobalState(_.clippingPlanes,j),Q&&N.viewport(D.copy(Q)),G.length>0&&Eo(G,V,j),yt.length>0&&Eo(yt,V,j),It.length>0&&Eo(It,V,j),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function Xh(E,V,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new ti(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?lr:Xn,minFilter:Xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));let yt=p.state.transmissionRenderTarget[Q.id],It=Q.viewport||D;yt.setSize(It.z*_.transmissionResolutionScale,It.w*_.transmissionResolutionScale);let Nt=_.getRenderTarget(),Lt=_.getActiveCubeFace(),Yt=_.getActiveMipmapLevel();_.setRenderTarget(yt),_.getClearColor(U),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),Rt&&Ot.render(j);let $t=_.toneMapping;_.toneMapping=Ti;let Wt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),mt===!0&&wt.setGlobalState(_.clippingPlanes,Q),Eo(E,j,Q),St.updateMultisampleRenderTarget(yt),St.updateRenderTargetMipmap(yt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let _e=0,Ue=V.length;_e<Ue;_e++){let Se=V[_e],ve=Se.object,qt=Se.geometry,Re=Se.material,de=Se.group;if(Re.side===Ye&&ve.layers.test(Q.layers)){let bn=Re.side;Re.side=un,Re.needsUpdate=!0,qh(ve,j,Q,qt,Re,de),Re.side=bn,Re.needsUpdate=!0,ae=!0}}ae===!0&&(St.updateMultisampleRenderTarget(yt),St.updateRenderTargetMipmap(yt))}_.setRenderTarget(Nt,Lt,Yt),_.setClearColor(U,Y),Wt!==void 0&&(Q.viewport=Wt),_.toneMapping=$t}function Eo(E,V,j){let Q=V.isScene===!0?V.overrideMaterial:null;for(let G=0,yt=E.length;G<yt;G++){let It=E[G],Nt=It.object,Lt=It.geometry,Yt=It.group,$t=It.material;$t.allowOverride===!0&&Q!==null&&($t=Q),Nt.layers.test(j.layers)&&qh(Nt,V,j,Lt,$t,Yt)}}function qh(E,V,j,Q,G,yt){E.onBeforeRender(_,V,j,Q,G,yt),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(_,V,j,Q,E,yt),G.transparent===!0&&G.side===Ye&&G.forceSinglePass===!1?(G.side=un,G.needsUpdate=!0,_.renderBufferDirect(j,V,Q,G,E,yt),G.side=vi,G.needsUpdate=!0,_.renderBufferDirect(j,V,Q,G,E,yt),G.side=Ye):_.renderBufferDirect(j,V,Q,G,E,yt),E.onAfterRender(_,V,j,Q,G,yt)}function Ao(E,V,j){V.isScene!==!0&&(V=J);let Q=ct.get(E),G=p.state.lights,yt=p.state.shadowsArray,It=G.state.version,Nt=K.getParameters(E,G.state,yt,V,j),Lt=K.getProgramCacheKey(Nt),Yt=Q.programs;Q.environment=E.isMeshStandardMaterial?V.environment:null,Q.fog=V.fog,Q.envMap=(E.isMeshStandardMaterial?Vt:Gt).get(E.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,Yt===void 0&&(E.addEventListener("dispose",ht),Yt=new Map,Q.programs=Yt);let $t=Yt.get(Lt);if($t!==void 0){if(Q.currentProgram===$t&&Q.lightsStateVersion===It)return Zh(E,Nt),$t}else Nt.uniforms=K.getUniforms(E),E.onBeforeCompile(Nt,_),$t=K.acquireProgram(Nt,Lt),Yt.set(Lt,$t),Q.uniforms=Nt.uniforms;let Wt=Q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Wt.clippingPlanes=wt.uniform),Zh(E,Nt),Q.needsLights=Xd(E),Q.lightsStateVersion=It,Q.needsLights&&(Wt.ambientLightColor.value=G.state.ambient,Wt.lightProbe.value=G.state.probe,Wt.directionalLights.value=G.state.directional,Wt.directionalLightShadows.value=G.state.directionalShadow,Wt.spotLights.value=G.state.spot,Wt.spotLightShadows.value=G.state.spotShadow,Wt.rectAreaLights.value=G.state.rectArea,Wt.ltc_1.value=G.state.rectAreaLTC1,Wt.ltc_2.value=G.state.rectAreaLTC2,Wt.pointLights.value=G.state.point,Wt.pointLightShadows.value=G.state.pointShadow,Wt.hemisphereLights.value=G.state.hemi,Wt.directionalShadowMap.value=G.state.directionalShadowMap,Wt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Wt.spotShadowMap.value=G.state.spotShadowMap,Wt.spotLightMatrix.value=G.state.spotLightMatrix,Wt.spotLightMap.value=G.state.spotLightMap,Wt.pointShadowMap.value=G.state.pointShadowMap,Wt.pointShadowMatrix.value=G.state.pointShadowMatrix),Q.currentProgram=$t,Q.uniformsList=null,$t}function Yh(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=pr.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function Zh(E,V){let j=ct.get(E);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function Gd(E,V,j,Q,G){V.isScene!==!0&&(V=J),St.resetTextureUnits();let yt=V.fog,It=Q.isMeshStandardMaterial?V.environment:null,Nt=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:as,Lt=(Q.isMeshStandardMaterial?Vt:Gt).get(Q.envMap||It),Yt=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,$t=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Wt=!!j.morphAttributes.position,ae=!!j.morphAttributes.normal,_e=!!j.morphAttributes.color,Ue=Ti;Q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ue=_.toneMapping);let Se=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ve=Se!==void 0?Se.length:0,qt=ct.get(Q),Re=p.state.lights;if(mt===!0&&($===!0||E!==M)){let an=E===M&&Q.id===S;wt.setState(Q,E,an)}let de=!1;Q.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Re.state.version||qt.outputColorSpace!==Nt||G.isBatchedMesh&&qt.batching===!1||!G.isBatchedMesh&&qt.batching===!0||G.isBatchedMesh&&qt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&qt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&qt.instancing===!1||!G.isInstancedMesh&&qt.instancing===!0||G.isSkinnedMesh&&qt.skinning===!1||!G.isSkinnedMesh&&qt.skinning===!0||G.isInstancedMesh&&qt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&qt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&qt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&qt.instancingMorph===!1&&G.morphTexture!==null||qt.envMap!==Lt||Q.fog===!0&&qt.fog!==yt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==wt.numPlanes||qt.numIntersection!==wt.numIntersection)||qt.vertexAlphas!==Yt||qt.vertexTangents!==$t||qt.morphTargets!==Wt||qt.morphNormals!==ae||qt.morphColors!==_e||qt.toneMapping!==Ue||qt.morphTargetsCount!==ve)&&(de=!0):(de=!0,qt.__version=Q.version);let bn=qt.currentProgram;de===!0&&(bn=Ao(Q,V,G));let Ns=!1,Sn=!1,br=!1,Ie=bn.getUniforms(),Ln=qt.uniforms;if(N.useProgram(bn.program)&&(Ns=!0,Sn=!0,br=!0),Q.id!==S&&(S=Q.id,Sn=!0),Ns||M!==E){N.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ie.setValue(L,"projectionMatrix",E.projectionMatrix),Ie.setValue(L,"viewMatrix",E.matrixWorldInverse);let pn=Ie.map.cameraPosition;pn!==void 0&&pn.setValue(L,gt.setFromMatrixPosition(E.matrixWorld)),st.logarithmicDepthBuffer&&Ie.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ie.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Sn=!0,br=!0)}if(G.isSkinnedMesh){Ie.setOptional(L,G,"bindMatrix"),Ie.setOptional(L,G,"bindMatrixInverse");let an=G.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ie.setValue(L,"boneTexture",an.boneTexture,St))}G.isBatchedMesh&&(Ie.setOptional(L,G,"batchingTexture"),Ie.setValue(L,"batchingTexture",G._matricesTexture,St),Ie.setOptional(L,G,"batchingIdTexture"),Ie.setValue(L,"batchingIdTexture",G._indirectTexture,St),Ie.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&Ie.setValue(L,"batchingColorTexture",G._colorsTexture,St));let Dn=j.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&_t.update(G,j,bn),(Sn||qt.receiveShadow!==G.receiveShadow)&&(qt.receiveShadow=G.receiveShadow,Ie.setValue(L,"receiveShadow",G.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Ln.envMap.value=Lt,Ln.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&V.environment!==null&&(Ln.envMapIntensity.value=V.environmentIntensity),Sn&&(Ie.setValue(L,"toneMappingExposure",_.toneMappingExposure),qt.needsLights&&Wd(Ln,br),yt&&Q.fog===!0&&at.refreshFogUniforms(Ln,yt),at.refreshMaterialUniforms(Ln,Q,H,X,p.state.transmissionRenderTarget[E.id]),pr.upload(L,Yh(qt),Ln,St)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(pr.upload(L,Yh(qt),Ln,St),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ie.setValue(L,"center",G.center),Ie.setValue(L,"modelViewMatrix",G.modelViewMatrix),Ie.setValue(L,"normalMatrix",G.normalMatrix),Ie.setValue(L,"modelMatrix",G.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let an=Q.uniformsGroups;for(let pn=0,Gl=an.length;pn<Gl;pn++){let ji=an[pn];te.update(ji,bn),te.bind(ji,bn)}}return bn}function Wd(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function Xd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,V,j){let Q=ct.get(E);Q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ct.get(E.texture).__webglTexture=V,ct.get(E.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){let j=ct.get(E);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0};let qd=L.createFramebuffer();this.setRenderTarget=function(E,V=0,j=0){I=E,w=V,P=j;let Q=!0,G=null,yt=!1,It=!1;if(E){let Lt=ct.get(E);if(Lt.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(L.FRAMEBUFFER,null),Q=!1;else if(Lt.__webglFramebuffer===void 0)St.setupRenderTarget(E);else if(Lt.__hasExternalTextures)St.rebindTextures(E,ct.get(E.texture).__webglTexture,ct.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Wt=E.depthTexture;if(Lt.__boundDepthTexture!==Wt){if(Wt!==null&&ct.has(Wt)&&(E.width!==Wt.image.width||E.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");St.setupDepthRenderbuffer(E)}}let Yt=E.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(It=!0);let $t=ct.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($t[V])?G=$t[V][j]:G=$t[V],yt=!0):E.samples>0&&St.useMultisampledRTT(E)===!1?G=ct.get(E).__webglMultisampledFramebuffer:Array.isArray($t)?G=$t[j]:G=$t,D.copy(E.viewport),v.copy(E.scissor),A=E.scissorTest}else D.copy(Z).multiplyScalar(H).floor(),v.copy(it).multiplyScalar(H).floor(),A=W;if(j!==0&&(G=qd),N.bindFramebuffer(L.FRAMEBUFFER,G)&&Q&&N.drawBuffers(E,G),N.viewport(D),N.scissor(v),N.setScissorTest(A),yt){let Lt=ct.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+V,Lt.__webglTexture,j)}else if(It){let Lt=V;for(let Yt=0;Yt<E.textures.length;Yt++){let $t=ct.get(E.textures[Yt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Yt,$t.__webglTexture,j,Lt)}}else if(E!==null&&j!==0){let Lt=ct.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Lt.__webglTexture,j)}S=-1},this.readRenderTargetPixels=function(E,V,j,Q,G,yt,It,Nt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(Lt=Lt[It]),Lt){N.bindFramebuffer(L.FRAMEBUFFER,Lt);try{let Yt=E.textures[Nt],$t=Yt.format,Wt=Yt.type;if(!st.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-Q&&j>=0&&j<=E.height-G&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Nt),L.readPixels(V,j,Q,G,zt.convert($t),zt.convert(Wt),yt))}finally{let Yt=I!==null?ct.get(I).__webglFramebuffer:null;N.bindFramebuffer(L.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(E,V,j,Q,G,yt,It,Nt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(Lt=Lt[It]),Lt)if(V>=0&&V<=E.width-Q&&j>=0&&j<=E.height-G){N.bindFramebuffer(L.FRAMEBUFFER,Lt);let Yt=E.textures[Nt],$t=Yt.format,Wt=Yt.type;if(!st.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ae),L.bufferData(L.PIXEL_PACK_BUFFER,yt.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Nt),L.readPixels(V,j,Q,G,zt.convert($t),zt.convert(Wt),0);let _e=I!==null?ct.get(I).__webglFramebuffer:null;N.bindFramebuffer(L.FRAMEBUFFER,_e);let Ue=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Mf(L,Ue,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ae),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,yt),L.deleteBuffer(ae),L.deleteSync(Ue),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,j=0){let Q=Math.pow(2,-j),G=Math.floor(E.image.width*Q),yt=Math.floor(E.image.height*Q),It=V!==null?V.x:0,Nt=V!==null?V.y:0;St.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,j,0,0,It,Nt,G,yt),N.unbindTexture()};let Yd=L.createFramebuffer(),Zd=L.createFramebuffer();this.copyTextureToTexture=function(E,V,j=null,Q=null,G=0,yt=null){yt===null&&(G!==0?(js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=G,G=0):yt=0);let It,Nt,Lt,Yt,$t,Wt,ae,_e,Ue,Se=E.isCompressedTexture?E.mipmaps[yt]:E.image;if(j!==null)It=j.max.x-j.min.x,Nt=j.max.y-j.min.y,Lt=j.isBox3?j.max.z-j.min.z:1,Yt=j.min.x,$t=j.min.y,Wt=j.isBox3?j.min.z:0;else{let Dn=Math.pow(2,-G);It=Math.floor(Se.width*Dn),Nt=Math.floor(Se.height*Dn),E.isDataArrayTexture?Lt=Se.depth:E.isData3DTexture?Lt=Math.floor(Se.depth*Dn):Lt=1,Yt=0,$t=0,Wt=0}Q!==null?(ae=Q.x,_e=Q.y,Ue=Q.z):(ae=0,_e=0,Ue=0);let ve=zt.convert(V.format),qt=zt.convert(V.type),Re;V.isData3DTexture?(St.setTexture3D(V,0),Re=L.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(St.setTexture2DArray(V,0),Re=L.TEXTURE_2D_ARRAY):(St.setTexture2D(V,0),Re=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,V.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,V.unpackAlignment);let de=L.getParameter(L.UNPACK_ROW_LENGTH),bn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ns=L.getParameter(L.UNPACK_SKIP_PIXELS),Sn=L.getParameter(L.UNPACK_SKIP_ROWS),br=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Se.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Se.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Yt),L.pixelStorei(L.UNPACK_SKIP_ROWS,$t),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Wt);let Ie=E.isDataArrayTexture||E.isData3DTexture,Ln=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let Dn=ct.get(E),an=ct.get(V),pn=ct.get(Dn.__renderTarget),Gl=ct.get(an.__renderTarget);N.bindFramebuffer(L.READ_FRAMEBUFFER,pn.__webglFramebuffer),N.bindFramebuffer(L.DRAW_FRAMEBUFFER,Gl.__webglFramebuffer);for(let ji=0;ji<Lt;ji++)Ie&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ct.get(E).__webglTexture,G,Wt+ji),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ct.get(V).__webglTexture,yt,Ue+ji)),L.blitFramebuffer(Yt,$t,It,Nt,ae,_e,It,Nt,L.DEPTH_BUFFER_BIT,L.NEAREST);N.bindFramebuffer(L.READ_FRAMEBUFFER,null),N.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||ct.has(E)){let Dn=ct.get(E),an=ct.get(V);N.bindFramebuffer(L.READ_FRAMEBUFFER,Yd),N.bindFramebuffer(L.DRAW_FRAMEBUFFER,Zd);for(let pn=0;pn<Lt;pn++)Ie?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dn.__webglTexture,G,Wt+pn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Dn.__webglTexture,G),Ln?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,an.__webglTexture,yt,Ue+pn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,an.__webglTexture,yt),G!==0?L.blitFramebuffer(Yt,$t,It,Nt,ae,_e,It,Nt,L.COLOR_BUFFER_BIT,L.NEAREST):Ln?L.copyTexSubImage3D(Re,yt,ae,_e,Ue+pn,Yt,$t,It,Nt):L.copyTexSubImage2D(Re,yt,ae,_e,Yt,$t,It,Nt);N.bindFramebuffer(L.READ_FRAMEBUFFER,null),N.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ln?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Re,yt,ae,_e,Ue,It,Nt,Lt,ve,qt,Se.data):V.isCompressedArrayTexture?L.compressedTexSubImage3D(Re,yt,ae,_e,Ue,It,Nt,Lt,ve,Se.data):L.texSubImage3D(Re,yt,ae,_e,Ue,It,Nt,Lt,ve,qt,Se):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,yt,ae,_e,It,Nt,ve,qt,Se.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,yt,ae,_e,Se.width,Se.height,ve,Se.data):L.texSubImage2D(L.TEXTURE_2D,yt,ae,_e,It,Nt,ve,qt,Se);L.pixelStorei(L.UNPACK_ROW_LENGTH,de),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,bn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ns),L.pixelStorei(L.UNPACK_SKIP_ROWS,Sn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,br),yt===0&&V.generateMipmaps&&L.generateMipmap(Re),N.unbindTexture()},this.initRenderTarget=function(E){ct.get(E).__webglFramebuffer===void 0&&St.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?St.setTextureCube(E,0):E.isData3DTexture?St.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?St.setTexture2DArray(E,0):St.setTexture2D(E,0),N.unbindTexture()},this.resetState=function(){w=0,P=0,I=null,N.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};function sd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ke,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=id(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let m=id(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function id(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ln(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Ut=Math.PI,Ht=2*Ut,nt=(i=0,t=0,e=0)=>new B(i,t,e),Ke=i=>Math.min(1,Math.max(0,i)),je=(i,t,e)=>i+(t-i)*e;function ut(i,t,e){let n=Ke((e-i)/(t-i));return n*n*(3-2*n)}function dt(i,t=0,e=0,n=0){let s=new xi;return s.position.set(t,e,n),i&&i.add(s),s}var ph=new Map;function ws(i,t){return i?.isMaterial?i:t?new io({color:i,roughness:.72,...t}):(ph.has(i)||ph.set(i,ws(i,{})),ph.get(i))}var Xt=ws(16761166,{metalness:.35,roughness:.35,emissive:4794368}),Zt=16775141,Me=1186354,_n=15973273;function me(i,t,e,n=0,s=0,r=0){let o=new xn(t,ws(e));return i&&i.add(o),o.position.set(n,s,r),o}var Ox=new Hi(1,24,16),Bx=new Hi(1,12,10);function bt(i,t,e,n,s,r,o=r,a=r){let l=me(i,r<.09?Bx:Ox,t,e,n,s);return l.scale.set(r,o,a),l}function ce(i,t,e,n){let s=new sr(n.map(r=>nt(...r)));return me(i,new no(s,Math.max(8,n.length*4),e,8,!1),t)}function Ne(i,t,e,n,s,r,o){return me(i,new fs(r,o,8,48),t,e,n,s)}function qn(i,t,e,n=.015){let s=new Vi;e.forEach(([o,a],l)=>l?s.lineTo(o,a):s.moveTo(o,a)),s.closePath();let r=new us(s,{depth:n,bevelSize:.008,bevelThickness:.008,bevelSegments:3});return me(i,r,t)}function Fe(i,t,e,n=36,s=0){let r=[],o=[],a=[];for(let l=0;l<e.length;l++){let[c,h,u=h,f=0,d=0]=e[l];for(let m=0;m<=n;m++){let x=Ht*m/n,g=1+s*(Math.cos(x*8+.17*c)+.5*Math.sin(13*x+c));r.push(d+g*h*Math.sin(x),c,f+g*u*Math.cos(x)),a.push(m/n,l/(e.length-1));let p=l*(n+1)+m;l&&m&&o.push(p-n-2,p-n-1,p,p-n-2,p,p-1)}}return mh(i,t,r,a,o)}function mh(i,t,e,n,s){let r=new ke;return r.setAttribute("position",new le(e,3)),r.setAttribute("uv",new le(n,2)),r.setIndex(s),r.computeVertexNormals(),me(i,r,t)}function ue(i,t,e,n,s,r=s,o=0){return Fe(i,t,[[e-n/2,s-.005,r-.005,o],[e-n/2+.006,s,r,o],[e+n/2-.006,s,r,o],[e+n/2,s-.005,r-.005,o]])}function vn(i,t,e,n,s,r=Xt,o=Zt){let a=dt(i,t,e,n);a.scale.setScalar(s);for(let l=0;l<5;l++){let c=l*Ht/5;bt(a,r,.55*Math.sin(c),.55*Math.cos(c),0,.37,.48,.13).rotation.z=-c}return bt(a,o,0,0,.1,.26,.26,.13),a}function Kt(i){let t=new Map;i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert();i.traverse(n=>{if(!n.isMesh)return;let s=t.get(n.material);s||t.set(n.material,s=[]);let r=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();s.push(r.applyMatrix4(new Te().multiplyMatrices(e,n.matrixWorld)))}),i.clear();for(let[n,s]of t){me(i,sd(s),n);for(let r of s)r.dispose()}return i}function Ai(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new cs(n);return s.colorSpace=qe,s.anisotropy=4,s}function Ci(i,t,e,n,s,r,o=.46,a=1647177){let l=Ai(128,128,(h,u,f)=>{let d=h.createRadialGradient(64,64,0,64,64,64);d.addColorStop(0,"white"),d.addColorStop(.5,"rgba(255,255,255,.45)"),d.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=d,h.fillRect(0,0,u,f)}),c=me(i,new Cn(s,r),new He({color:a,map:l,opacity:o,transparent:!0,depthWrite:!1}),t,e,n);return c.rotation.x=-Ut/2,c}var{cos:Ts,sin:fn,abs:kx,sqrt:zx}=Math,go=16531790,gr=4584191,Vx=3310335,Yi=16760877,Es=(i,t=1)=>new He({color:i,opacity:t,transparent:!0,depthWrite:!1,side:Ye}),In=(i,t)=>{i.visible=t>.001,i.visible&&i.scale.setScalar(t)};function si(i,t,e,n,s,r=0,o=.9,a=.37){let l=[],c=[],h=[],u=new ee(t);for(let m=0;m<=56;m++){let x=m/56,g=x*n,p=s*fn(x*Ut)**.78,T=e*(.962+.038*x);for(let _ of[-1,1]){l.push((T+_*p)*Ts(g),(T+_*p)*fn(g),(x-.5)*r+a*p*_);let R=u.clone().lerp(new ee(16777215),.49*x);h.push(R.r,R.g,R.b)}let y=2*m;m&&c.push(y-2,y-1,y,y,y-1,y+1)}let f=new ke;f.setAttribute("position",new le(l,3)),f.setAttribute("color",new le(h,3)),f.setIndex(c);let d=Es(Zt,o);return d.vertexColors=!0,me(i,f,d)}function Hx(i){let t=dt(i);for(let e=0;e<3;e++){let n=dt(t);n.rotation.z=e*Ht/3,si(n,[go,gr,Yi][e],2.16,1.85,.079,.322),si(n,Zt,2.284,1.14,.025,.021,.92),si(n,Zt,1.86,.963,.042,.15,.7).rotation.z=.43}return({center:e,stunt:n})=>{t.position.set(n.x,e,-.17),t.rotation.z=n.roll+.036,In(t,n.fx.rush)}}function Gx(i){let t=[];for(let e=0;e<10;e++){let n=dt(i),s=.498+.171*e;si(n,[Zt,gr,Vx,Zt,Yi][e%5],s,3.95,.062,-1.061,.83,1.14),si(n,Zt,s+.066,2.02,.031,-.597,.88,1.01).rotation.z=2,n.rotation.x=-Ut*.5;let r=dt(n,s,0,.436);e%3===0?vn(r,0,0,0,.131,e%2?16736117:Yi):bt(r,Zt,0,0,0,.063,.043,.052),t.push(n)}return({a:e,stunt:n})=>{let s=n.fx.rush;i.position.x=n.x,t.forEach((r,o)=>{In(r,s*(1+.054*fn(e+o))),r.position.y=(.302+.364*o)*s,r.rotation.z=2.43*o+e*(o*.049+1.713),r.rotation.y=.157*fn(.71*e+o*.2)})}}function rd(i){let t=dt(i,0,.174,0);t.rotation.x=-Ut/2;for(let n=0;n<3;n++)si(t,[gr,Zt,Yi][n],1.46+.123*n,2.21,.077,.227).rotation.z=Ht*n/3;let e=dt(i);for(let n of[-1,1])si(e,n<0?gr:Zt,1.637,2.46,.075,.271,.76).rotation.z=n*Ut/2;return({id:n,a:s,stunt:r})=>{let o=r.fx.rush;In(t,o),t.rotation.z=s*1.38,In(e,o),e.position.y=n==="top"?3.757:1.667,e.rotation.set(-1.311+.163*Ts(s),.29*fn(s),r.turn)}}function Wx(i){let t=[-1,1].map(e=>{let n=dt(i);for(let s=0;s<3;s++){let r=.173-.047*s,o=2.12-.471*s,a=Fe(n,Es([go,Yi,Zt][s],s===0?.82:.95),[[-o,.001],[-.61*o,r*.75],[-.17,r],[.074,r*.612],[.109,.001]],16);a.position.z=.043*s}return n});return({dy:e,a:n,stunt:s})=>t.forEach((r,o)=>{r.position.set((o?.43:-.43)*s.scale,e+.088*s.scale,.12),In(r,s.fx.rush*zx(s.scale)),r.scale.y*=.883+.187*fn(n*6+o)})}function Xx(i){let t=dt(i),e=new En({transparent:!0,depthWrite:!1,vertexShader:`varying vec3 n;void main(){
   n=normalize(normalMatrix*normal);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`varying vec3 n;void main(){
   vec3 N=normalize(n);
   float edge=pow(1.-abs(N.z),2.);
   vec3 tint=mix(vec3(.24,.68,1.),vec3(1.,.42,.61),smoothstep(-.9,.7,N.y));
   float shine=smoothstep(.964,.996,dot(N,normalize(vec3(-.59,.7,.46))));
   gl_FragColor=vec4(mix(tint,vec3(1.),shine),.055+edge*.86+shine*.8);
   #include <colorspace_fragment>
  }`});return me(t,new Hi(1.38,48,36),e),si(t,Zt,1.331,1.139,.043).rotation.z=1.52,si(t,gr,1.349,.982,.033).rotation.z=-1.42,({center:n,stunt:s})=>{In(t,s.fx.flight),t.position.set(s.x,n,.01),t.scale.y*=1-.164*(1-Ke(s.fx.rush*4))}}function qx(i){let t=[];for(let n=0;n<114;n++){let s=n/113,r=Ht*4.6*s;t.push([.759*Ts(r),s,.759*fn(r)])}let e=dt(i);return ce(e,Xt,.05,t),ce(e,16770211,.013,t.map(([n,s,r])=>[n,s+.025,r+.029])),({dy:n,q:s,stunt:r})=>{e.position.set(r.x,.157+n,0),In(e,s),e.scale.y*=1.596-1.081*r.fx.load+.354*r.air}}function Yx(i){let t=dt(i);for(let e=0;e<3;e++){let n=si(t,[go,Yi,Zt][e],1.375+e*.122,2.298-e*.28,.087,.438);n.rotation.z=-1.52+.123*e}return({center:e,t:n,stunt:s})=>{let r=s.fx.kick;t.position.set(0,e-.883,.382),In(t,kx(r)),t.rotation.set(.17,r<0?Ut:0,.62*fn(n*33))}}function Zx(i){let t=dt(i),e=dt(t);bt(e,2443128,0,-.045,0,1.24,.265,1.24),bt(e,14542846,0,.075,0,1.102,.228,1.102),bt(e,3791549,0,.247,0,.639,.398,.639),bt(e,Zt,-.327,.474,.314,.146,.063,.068).rotation.z=.54;for(let r=0;r<18;r++){let o=Ht*r/18;bt(e,r%2?Yi:go,1.184*Ts(o),.011,1.184*fn(o),.096,.064,.096)}for(let[r,o,a]of[[.208,.68,Xt],[-.198,.784,gr]])Ne(e,a,0,r,0,o,.059).rotation.x=Ut*.5;Kt(e);let n=me(t,new hn(.44,1.64,4.566,48,1,!0),Es(6684650,.151),0,-2.47,0),s=[0,1,2].map(r=>Ne(t,Es(6291440,.727),0,0,0,1,.027));return({a:r,t:o,stunt:a})=>{let l=a.fx.saucer,c=a.fx.rush;In(t,l),t.position.set((1-l)*3.13,5.448+.107*fn(r*1.56),0),e.rotation.y=r*1.33,e.rotation.z=.053*fn(r),n.material.opacity=.152*c,s.forEach((h,u)=>{let f=(o*4.55+u/3)%1;h.position.y=-4.686+4.475*f,h.rotation.x=Ut/2,In(h,(1.621-f*1.15)*c)})}}function Jx(i){let t=dt(i);for(let e=0;e<6;e++)bt(t,Es(e%2?Yi:Zt),-1.317+.107*e,1.129+.39*e,-.38,.512+.111*(e%3),.03,.024);return({t:e,stunt:n})=>{In(t,n.fx.flight*ut(.676,.455,e)),t.rotation.z=.267,t.position.x=.57+n.x*.66}}var od={heli:Hx,tornado:Gx,mill:rd,top:rd,launch:Wx,ball:Xx,pogo:qx,triple:Yx,ufo:Zx,ram:Jx};function $x(i){let t=Ne(i,Es(16764230),0,.05,0,1,.041),e=Array.from({length:13},(s,r)=>bt(i,Es(r%2?15334143:Zt),0,0,0,.1)),n=dt(i);for(let s=0;s<12;s++){let r=dt(n);r.rotation.z=Ht*s/12;let o=s%2?.714:1.12;qn(r,s%3?16763937:go,[[-.085,.279],[.08,.266],[.02,o]])}return Kt(n),({t:s,id:r,stunt:o})=>{let a=o?.fx;if(i.visible=!!a,!a)return;let l=a.beats?.filter(u=>u<=s).pop()??a.hit,c=Ke((s-l)*7.74);In(t,c*1.784),t.rotation.x=Ut/2,t.material.opacity=(1-c)*.92,e.forEach((u,f)=>{let d=Ht*f/13,m=.574+c*(1.15+.314*Ts(f)),x=(.27+.11*Ts(f))*fn(Ut*c);u.position.set(m*Ts(d),.101+.754*(1+.27*fn(f))*4*c*(1-c),m*fn(d)),u.scale.set(1.24*x,x,x),u.material.opacity=(1-c)*.914,u.visible=c>0&&c<1});let h=a.blast==null?0:Ke((s-a.blast)*8);n.position.set(r==="ram"?-.477:0,r==="ram"?1.216:r==="lens"?2.189:.44,r==="lens"?-.897:1.014),In(n,1.18*fn(Ut*h))}}function ad(i){let t=new Map,e=$x(dt(i)),n;return s=>{if(n&&(n.root.visible=!1),e(s),!s.stunt||!od[s.id])return;let r=s.id;if(!t.has(r)){let o=dt(i);t.set(r,{root:o,tick:od[r](o)})}n=t.get(r),n.root.visible=!0,n.tick(s)}}function gh(i){let o=dt(i);bt(o,16774881,0,.45,0,.376,.335,.315);for(let l=0;l<14;l++){let c=Ht*l/14;bt(o,16774881,.278*Math.sin(c),.366+.02*Math.cos(3*c),.214*Math.cos(c),.11,.129,.117)}for(let l of[-1,1]){for(let c of[-1,1])bt(o,4595752,l*.186,.109,c*.142,.094,.12,.091);bt(o,16774881,l*.305,.368,.1,.115,.146,.133)}ue(o,13705518,.595,.146,.368,.327),bt(o,13705518,.242,.479,.252,.098,.2,.063).rotation.z=.31,bt(o,Xt,0,.542,.366,.074),ce(o,4595752,.007,[[-.047,.521,.418],[0,.52,.439],[.047,.521,.418]]),Kt(o);let a=dt(i,0,.872,.037);bt(a,16774881,0,0,0,.452,.402,.354),bt(a,15842441,0,-.033,.205,.358,.301,.214);for(let l=0;l<16;l++){let c=Ht*l/16;bt(a,16774881,.368*Math.sin(c),.304*Math.cos(c),.101,.127,.129,.193)}for(let l=0;l<7;l++){let c=(l-3)*.413;bt(a,16774881,.325*Math.sin(c),.251*Math.cos(c)+.025,.293,.113,.106,.099)}for(let l of[-1,1]){bt(a,4595752,.145*l,-.036,.401,.037,.052,.019),bt(a,Zt,.142*l-.009,-.021,.416,.011),bt(a,16747644,.226*l,-.102,.37,.051,.025,.012).rotation.y=.522*l,bt(a,15842441,.444*l,-.02,.133,.15,.081,.063).rotation.z=-l*.39;let c=[];for(let h=0;h<=24;h++){let u=Ut*1.98*h/24,f=.169-.13*(h/24);c.push([l*(.4-f*Math.cos(u)),.135+f*Math.sin(u),.067+.008*h])}ce(a,10178855,.074,c),bt(a,14258767,...c.at(-1),.058),ce(a,4595752,.008,[[0,-.103,.416],[.032*l,-.139,.411],[.059*l,-.128,.412]])}return bt(a,4595752,0,-.094,.423,.029,.018,.012),Kt(a)}function xh(i){let t=ws(13439525,{roughness:.478}),e=dt(i);Fe(e,t,[[.002,.001],[.018,.319,.222],[.067,.421,.321],[.146,.467,.35],[.322,.477,.371],[.477,.406,.32],[.58,.282,.241],[.674,.218,.166],[.787,.301,.233],[.893,.35,.272],[.92,.314,.239],[.795,.16,.101],[.681,.001]],60,.052),ue(e,16161044,.638,.088,.28,.22);for(let o of[.62,.666])ue(e,Xt,o,.03,.289,.224);let n=10360614,s=1943446;for(let o of[-1,1])ce(e,Xt,.027,[[0,.637,.235],[o*.291,.769,.222],[o*.338,.631,.189],[o*.126,.614,.227],[0,.637,.235]]),ce(e,Xt,.016,[[0,.641,.257],[o*.295,.561,.257],[o*.418,.393,.21]]),bt(e,s,.417*o,.371,.209,.046),ce(e,Xt,.013,[[.418*o,.326,.211],[.432*o,.274,.229],[.467*o,.202,.232]]);bt(e,Xt,0,.645,.256,.075),bt(e,n,0,.315,.333,.218,.228,.055),Ne(e,Xt,0,.31,.36,.212,.015),Kt(e);let r=Ai(256,256,(o,a,l)=>{o.fillStyle="#ffdf8c",o.textAlign="center",o.textBaseline="middle",o.font='bold 208px "Malgun Gothic",serif',o.fillText("\u798F",a/2,l/2+7)});me(i,new Cn(.408,.408),new He({map:r,transparent:!0}),0,.324,.39)}function ld(i){let t=dt(i),e=dt(i),n=dt(t),s=dt(e),r=gh(n);xh(s);let o=Ci(t,0,.005,0,1.684,1.007,.56,3162233),a=Ci(e,0,.004,0,1.745,1.15,.52,3424631),l=Ci(t,0,.009,0,.98,.817,.61,3162233);n.rotation.y=.28,s.rotation.y=-.24;let c=-50,h=-50;function u(f,d,m,x,g=null){let p=Math.min(2.38,d-.435),T=Math.min(.966,.545+(d-1.81)*.436),y=p<1.83?.021:.049;t.position.set(-p,-.197,y),e.position.set(p,-.197,y),t.scale.setScalar(T),e.scale.setScalar(T);let _=Math.max(0,1-(f-c)/1.35)*Math.abs(Math.sin((f-c)*7.5)),R=Math.max(0,1-(f-h)/1.22);if(r.rotation.z=.063+.083*Math.sin(f*1.69),r.rotation.y=.12*Math.cos(1.14*f),n.position.y=_*.764+(x?.086:0)*Math.abs(Math.sin(6.28*f)),n.rotation.z=-.213*_,l.material.opacity=.64*(1-_),o.material.opacity=.57-_*.44,s.position.y=.057+.062*Math.sin(2.15*f)+R*.328,s.rotation.z=-.082+.053*Math.sin(f*1.83)+R*.33*Math.sin(19*f),a.material.opacity=.55-s.position.y*.657,t.rotation.z=e.rotation.z=0,g?.stunt){let{id:w,t:P,stunt:I}=g,S=I.fx.flight,M=I.fx.rush;if(w==="tornado"){let v=Ht*3*ut(.201,.843,P);for(let[A,U]of[[-1,t],[1,e]])U.position.set(A*je(p,1.776,M)*Math.cos(v),-.197+M*(2.347+.934*A*Math.sin(v*1.5+.13)),y+A*1.182*Math.sin(v)),U.rotation.z=A*M*(.616+.416*Math.cos(v));o.material.opacity*=1-M,l.material.opacity*=1-M,a.material.opacity*=1-M}else if(w==="ram"){let v=ut(.13,.309,P)*ut(.739,.379,P),A=ut(.19,.314,P)*ut(.53,.325,P);t.position.x=je(-p,-.581,v),t.position.y+=A*.803+.12*v*Math.abs(Math.sin(51*P)),t.position.z+=.682*v,t.rotation.z=-.527*v,o.material.opacity*=1-A,l.material.opacity*=1-A}let D=P-I.fx.hit;if(D>0&&D<.167){let v=Math.sin(Ut*D/.167);n.position.y+=v*.738,s.position.y+=v*.618,l.material.opacity*=1-v,o.material.opacity*=1-v,a.material.opacity*=1-v}(w==="heli"||w==="launch"||w==="lens")&&(t.rotation.z=.215*S,e.rotation.z=-.195*S)}return{off:p,size:T,space:y}}return{left:t,right:e,tick:u,tap(f,d){f==="lamb"?c=d:h=d}}}var _h=[{id:"takeL",name:"L\uC744 \uAC00\uC838\uAC00",sec:4.6,sample:.49,line:"\uC791\uB144\uC758 \uC561\uC6B4\uC544, L\uC744 \uBC1B\uC544\uB77C!",fx:"letter"},{id:"six",name:"\uC2DD\uC2A4\uC138\uBE10",sec:3.8,sample:.38,line:"\uC5EC\uC12F? \uC77C\uACF1? \uBCF5\uC740 \uBB34\uD55C\uB300!",fx:"numbers"},{id:"huss",name:"\uD6C4\uC2A4\uD6C4\uC2A4",sec:4.4,sample:.413,line:"\uB2E4\uB4E4 \uB180 \uB54C \uB09C \uC5F0\uC2B5 \uC911",fx:"basket"},{id:"cuff",name:"\uCCB4\uD3EC\uD558\uACA0\uC5B4",sec:3.6,sample:.4,line:"\uBCF5\uC744 \uD6D4\uCE5C \uB110 \uCCB4\uD3EC\uD558\uACA0\uC5B4!",fx:"police"},{id:"balance",name:"\uC5B8\uBC1C\uB780\uC2A4",sec:4.5,sample:.39,line:"\uC5B4\uB77C, \uADE0\uD615\uC774 \uC65C \uC774\uB798?",fx:"note"}];function Kx(i){let t=dt(i);bt(t,_n,-.012,.096,0,.145,.164,.091);for(let e=0;e<3;e++)bt(t,_n,-.139+e*.064,.187,.044,.044,.081,.065),bt(t,_n,-.139+e*.064,.145,.074,.041,.056,.042);return ce(t,_n,.054,[[.04,.166,0],[.044,.306,.01],[.036,.487,0]]),bt(t,_n,.036,.487,0,.054),ce(t,_n,.052,[[.04,.139,.013],[.147,.18,.027],[.293,.18,.01]]),bt(t,_n,.293,.18,.01,.052),Kt(t)}function cd(i,t,e){let n=Ai(128,128,(s,r,o)=>{s.font="1000 105px Arial",s.textAlign="center",s.textBaseline="middle",s.lineWidth=14,s.strokeStyle="white",s.strokeText(t,r/2,o*.55),s.fillStyle=e,s.fillText(t,r/2,o*.55)});return me(i,new Cn(.55,.55),new He({map:n,transparent:!0,depthWrite:!1,side:Ye}))}function jx(i){let t=dt(i);bt(t,16086812,0,0,0,.31);for(let e=0;e<3;e++){let n=Ne(t,3873055,0,0,0,.31,.009);e===0?n.rotation.x=Ut*.5:n.rotation.y=e===1?Ut*.273:-Ut*.273}return Kt(t)}function hd(i,t,e){let n=Kx(i),s=jx(e),r=[cd(i,"6","#306aff"),cd(i,"7","#ff4830")];for(let o of t)o.cuff=Ne(i,8361913,0,0,0,.184,.042);return function(a,l,c,h,u,f){let{sin:d,cos:m,abs:x}=Math;n.visible=a==="takeL"&&c>.12,s.visible=a==="huss";for(let g of t){let p=g.side,T=p<0,y=r[T?0:1];if(y.visible=a==="six",g.glove.visible=!(T&&n.visible),T&&n.visible){let _=g.glove.position;n.position.copy(_),n.rotation.z=.048*d(7*h),n.scale.setScalar(.9+c*.19)}g.cuff.visible=a==="cuff"&&c>.48,g.cuff.visible&&(g.cuff.position.copy(g.glove.position),g.cuff.position.z+=.094,g.cuff.rotation.z=-p*.54,g.cuff.scale.setScalar(c)),y.visible&&(g.glove.rotation.set(-1.57,0,p*.08),y.position.copy(g.glove.position),y.position.y+=.431,y.position.z+=.158,y.rotation.z=.17*p*d(h*Ht),y.scale.setScalar(c*(1+.19*d(h*Ht*1.5)*p)))}if(s.visible){let g=(h*2+.5)%1,p=4*g*(1-g),T=m(h*Ut*2);s.position.set(u+1.015*T,.31+1.116*p,.624),s.rotation.set(-h*6.283,-h*2.6,h*1.16),s.scale.set(c,c*(1-.125*(1-ut(0,.275,p))),c)}}}var{sin:Ee,cos:ri,abs:vh,max:yh,min:Qx}=Math,t_=[["heli","\uD5EC\uB9AC\uCF65\uD130",4.25,.383,"\uD314\uB9CC \uC880 \uBC8C\uB838\uB294\uB370\u2026",.48,"\uAD00\uC81C\uD0D1, \uC800 \uBABB \uB0B4\uB824\uC694","wind",.94,5.74],["tornado","\uD1A0\uB124\uC774\uB3C4",4.6,.516,"\uBC14\uB78C \uC880 \uC42C\uACE0 \uC62C\uAC8C",.4,"\uC591\uAE4C\uC9C0 \uB0A0\uC544\uAC00\uC796\uC544!","wind",1.18,5.42],["mill","\uC708\uB4DC\uBC00",4.35,.463,"\uC138\uBC30\uC778 \uC904 \uC54C\uC558\uC9C0?",.39,"\uC774 \uBC14\uB2E5 \uB0B4\uAC00 \uB2E6\uB294\uB2E4","wind",.15,5.54],["launch","\uB85C\uCF13 \uC138\uBC30",3.95,.433,"\uC0C8\uD574 \uBCF5 \uB9CE\uC774 \uBC1B\uC73C\u2026",.419,"\uC138\uC694\uC624\uC624\uC624\uC624\uC624!","jets",1.94,4.62],["ram","\uC591 \uB3CC\uC9C4",4,.414,"\uC21C\uD574\uC11C \uC548 \uBC1B\uB294\uB2E4\uBA70",.342,"\uBCF5 \uBC1B\uC73C\uB77C\uBA70!!!","star",1.31,6.59],["ball","\uC778\uAC04 \uD540\uBCFC",4.15,.497,"\uB531 \uD55C \uBC88\uB9CC \uD295\uAE38\uAC8C",.42,"\uD55C \uBC88\uC774 \uC548 \uB05D\uB098","wind",.89,5.76],["trio","\uBD84\uC2E0\uC220",4.95,.521,"\uD63C\uC790 \uCD94\uAE30 \uBED8\uCB58\uD574\uC11C",.314,"\uB450 \uBA85 \uB354 \uB370\uB824\uC654\uC5B4","note",.45,6.28],["lens","\uC655\uB300\uB450",3.75,.582,"\uC5BC\uAD74 \uC798 \uBCF4\uC5EC?",.328,"\uBAA8\uACF5\uAE4C\uC9C0 \uBCF4\uC774\uACA0\uB124","heart",1.827,4.55],["pogo","\uC778\uAC04 \uC6A9\uC218\uCCA0",3.95,.632,"\uD0A4 \uC880 \uD06C\uACE0 \uC2F6\uC5C8\uB294\uB370",.46,"\uBA48\uCD94\uB294 \uBC95 \uC544\uC2DC\uB294 \uBD84","wind",1.817,4.78],["triple","\uACF5\uC911 \uC0BC\uB2E8\uD0A5",4.3,.669,"\uAC71\uC815 \uD558\uB098, \uB458\u2026",.595,"\uB098\uBA38\uC9C0 \uC2F9 \uB2E4 \uB0A0\uB824!","wind",1.09,5.42],["ufo","\uC678\uACC4\uC778 \uD53D",5,.325,"\uC62C\uD574\uB294 \uBA40\uB9AC \uAC00\uBCFC\uAE4C",.465,"\uC9C0\uAD6C \uBC16\uC740 \uC880\u2026","wind",1.78,4.86],["top","\uD5E4\uB4DC\uC2A4\uD540",4.5,.417,"\uBA38\uB9AC \uC880 \uAD74\uB824 \uBCF4\uC790",.414,"\uBB3C\uB9AC\uC801\uC73C\uB85C\uC694?","wind",.58,5.47]],xr=t_.map(([i,t,e,n,s,r,o,a,l,c])=>({id:i,name:t,sec:e,sample:n,line:s,beat:r,reveal:o,fx:a,extra:l,width:c,genre:"\uD3ED\uC8FC",stunt:!0})),ud=xr.map(i=>i.id),xo=["heli","tornado","mill","ram","trio","launch"],fd=[["\uD3ED\uC8FC \uBA54\uB4E4\uB9AC","\uD5EC\uB9AC\uCF65\uD130\uBD80\uD130 \uB85C\uCF13 \uC138\uBC30\uAE4C\uC9C0",xo],["\uC9C0\uAD6C \uD0C8\uCD9C\uAE30","\uD295\uAE30\uB2E4 \uBCF4\uB2C8 \uC6B0\uC8FC\uAE4C\uC9C0",["pogo","ball","triple","ufo"]],["\uBA38\uB9AC \uC4F0\uB294 \uB0A0","\uC9D1\uC911\uD558\uB2E4\uAC00 \uB3CC\uAE30 \uC2DC\uC791\uD588\uB2E4",["lens","buffer","top","grand"]]];function dd(i,t,e,n,s=0){let r=(F,Z)=>ut(F,Z,t),o=(F,Z,it,W)=>r(F,Z)*r(W,it),a=(F,Z)=>{let it=Ke((t-F)/(Z-F));return 4*it*(1-it)},l=(F,Z)=>Ke((t-F)/(Z-F)),c=Ee(n),h=ri(n),u=s===1?.42:s===3?.25:0,f=0,d=0,m=0,x=0,g=0,p=0,T=0,y=0,_=0,R=0,w=0,P=0,I=0,S=0,M=1,D=1,v=1,A=0,U=F=>nt(.68*F,.25,.18),Y=F=>nt(F,-.64,.12),O;function X(F){O=(Z,it,W)=>{let[pt,mt,$=0,q=0,gt=0]=F(Z),xt=(Rt,re)=>nt(Rt*Z*Ee(mt)*ri(re),-Rt*ri(mt)*ri(re),Rt*Ee(re)),J=nt(.256*Z,0,0).add(xt(.514,$));return it.lerp(J,pt),W.lerp(J.add(xt(.49,$-q)),pt),gt*pt}}let H={};switch(i){case"heli":{let F=o(.012,.096,.137,.211),Z=o(.146,.247,.783,.859),it=r(.177,.83),W=o(.195,.335,.73,.824),pt=o(.828,.87,.891,.985);w=-(Ht*(4*it+.241*o(.278,.395,.433,.542)))+.296*F-.212*pt,f=1.02*F+.81*pt,g=.247*F+.171*pt,y=(.552+.186*Ee(n*1.13)+.47*u)*Z+.17*a(.84,.954),I=.19*Z*Ee(n*.72),S=.12*Z*h,A=Z,U=$=>nt($*(.71+.916*Z),.285+Z*(.874+.174*$*c),.13),X($=>[Z,.774+.259*Ee(n*1.42+$),.074*$,.053,.19]),H={flight:Z,rush:W,hit:.849};break}case"tornado":{let F=o(.186,.393,.732,.884),Z=r(.155,.872),it=o(0,.112,.15,.299),W=o(.812,.885,.91,.99);A=F,R=-1.326*it+Ht*6*Z,m=-.49*it,p=1.06*it,I=.32*F*ri(n*.837),y=F*(.771+.267*Ee(n*.867)),w=.326*F*Ee(2*n)-.28*W,x=.135*F*h,f=.773*it+.831*W,T=.23*W,g=.144*it,U=pt=>nt(pt*(.686+.832*F),.71+F*(.437+pt*.598*h),-pt*.52*it+.15),X(pt=>[F,.305+.286*pt*Ee(n),.742*pt*h,.523,.32]),H={flight:F,rush:o(.15,.314,.764,.886),hit:.853};break}case"mill":{let F=o(.093,.306,.732,.905),Z=r(.269,.785),it=o(.718,.784,.809,.897);f=.888*(o(.01,.102,.138,.243)+o(.827,.904,.925,.99)),R=Ht*3*Z,A=F,P=-F*(1.774+.185*ri(n*1.42))-.425*it,w=.249*F*Ee(n*1.42)-.433*it,g=.35*F,y=-.99*F+.375*it+.28*F*ri(n*1.42)+.16*u*F,U=pt=>nt(pt*(.58+.66*F),.782+.427*F+pt*.26*Ee(n),.27-.84*F),X(pt=>[F,1.097+.236*ri(n*1.42+pt),.497+.621*pt*Ee(n*1.42),.091,.6]),H={flight:F,rush:o(.194,.32,.727,.858),hit:.906};break}case"launch":{let F=o(.024,.169,.267,.357),Z=o(.286,.369,.744,.821),it=l(.333,.552),W=l(.595,.813),pt=o(.785,.835,.862,.99);f=1.23*F+1.01*pt,d=1.065*F+.28*pt,g=.247*F-.274*Z,y=4.76*(it**2-W**2)+.34*a(.836,.96),M=1-.814*(it**3-W**1.24),w=.074*Z*Ee(2*n)+Ht*r(.56,.794),U=mt=>nt(mt*(.127+.66*Z+.56*pt),.982-.715*Z+.25*pt,.778-.779*Z),X(mt=>[Z,.185,.083*mt,.248,.71]),A=Z,H={flight:Z,rush:o(.297,.364,.555,.65),hit:.812,blast:.34};break}case"ram":{let F=o(.003,.127,.292,.388),Z=l(.316,.817),it=a(.312,.823),W=o(.304,.434,.746,.856),pt=o(.777,.84,.873,.963);p=-.871*F,m=-.341*F,T=.28*F,w=-Ht*2*r(.325,.811)+.215*F-.346*pt,I=.913*Ee(Ut*Z)*(.89+.086*h)-.115*F,y=(1.23+.2*u)*it+.261*a(.817,.951),A=W,f=.83*pt,U=mt=>nt(.834*mt+W*.434*mt,.391+W*(1.16+.35*mt*h),.265+.238*F),X(mt=>[W,.744+.379*mt,1.042*h*mt,.371,.31]),H={flight:W,rush:W,blast:.314,hit:.824};break}case"ball":{let F=o(.082,.22,.799,.911),Z=l(.165,.863)*5,it=Z%1,W=F*4*it*(1-it),pt=Ee(Ut*Z);M=1-.432*F,A=F,f=.75*F+.524*o(.857,.909,.927,.991),w=Ht*(2*l(.164,.864)+.323*pt*F)+.126*Ee(n)*F,I=1.03*pt*F,y=2.75*W+.193*F,U=mt=>nt(.477*mt,1.199,.667),g=.235*F,X(mt=>[F,.39,1.705,.839,1.07]),H={flight:F,rush:W,hit:.863,ball:it,beat:Z};break}case"trio":{let F=o(.069,.221,.805,.955),Z=Ee(n*1.278),it=vh(Z);A=.47*F*it,y=.454*it*F,_=Z*e,x=.352*Z,m=.407*ri(n*1.278),T=-.261*Z,f=.835*(1-it)*F,U=W=>nt(W*(1.147+.294*ri(n*2)),1.135+.916*W*Z,.214),X(W=>[F*yh(0,W*Z),1.23,.211,.664,.63]),H={flight:F,rush:it*F,hit:.909};break}case"lens":{let F=o(.197,.335,.684,.818),Z=a(.319,.451)-a(.451,.55);D=1+.998*F+.102*Z,y=.099*a(.164,.354),f=.97*F+.64*o(.048,.12,.17,.234),g=.139*F,p=.238*c*F,T=.194*h*F,U=it=>nt((.543+.588*F)*it,1.254+.484*F,.526+.124*F),H={flight:F,rush:F,blast:.321,hit:.788};break}case"pogo":{let F=a(.15,.318)*.72+a(.33,.508)*1.04+a(.532,.797)*1.37+a(.817,.933)*.298,Z=o(0,.097,.121,.162)+o(.284,.32,.328,.366)+o(.464,.514,.526,.568)+o(.761,.804,.81,.864)+o(.908,.936,.94,1)*.48;A=Qx(1,F),v=1-.534*Z+.207*F,f=1.065*Z,y=F,I=.325*e*Ee(n*.68),w=.166*c*A,g=.24*Z-.18*A,U=it=>nt(it*(.557+A*.705),.327+1.501*A,.213),X(it=>[A,.542+.253*h,.26*it,.3,.55]),H={flight:A,rush:F,load:Z,hit:.798,beats:[.318,.51,.798,.932]};break}case"triple":{let F=a(.132,.829),Z=o(.157,.227,.772,.844),it=o(.182,.249,.288,.348),W=o(.369,.429,.463,.55),pt=o(.554,.63,.725,.777),mt=it-W+pt;A=Z,R=Ht*(r(.282,.438)+r(.454,.637))+.349*mt,y=1.118*F,w=.562*mt,g=.147*Z,p=-.292*mt,f=.847*(o(.01,.088,.1,.164)+o(.8,.863,.878,.998)),U=$=>nt($*(.414+.78*yh(0,-$*mt)),1.083+.411*$*mt,.628-.436*vh(mt)),X($=>{let q=yh(0,mt*$);return[Z,.396+1.539*q,.793-.773*q,1.36*(1-q),.624*q]}),H={flight:Z,rush:vh(mt),kick:mt,hit:.823};break}case"ufo":{let F=o(.15,.274,.657,.735),Z=o(.258,.604,.683,.86);d=-.115*e,g=-.445*F+.35*Z,p=.297*h,A=Z,y=Z*3.98,M=1-.728*Z,w=(.352*Ee(n)+.32)*Z-Ht*r(.688,.867),R=Ht*2*r(.36,.652),f=.94*o(.823,.876,.893,.998),U=it=>nt(it*(.926+.359*c),1.186+.774*Ee(2.33*n+it*1.54),.283),X(it=>[F,.442+.44*it*Ee(2*n),.508*it*h,.326,.654]),H={flight:Z,rush:F,saucer:o(.013,.176,.686,.833),hit:.861};break}case"top":{let F=o(.095,.28,.786,.928),Z=r(.242,.841);f=.73*(o(.006,.095,.116,.184)+o(.858,.924,.952,1)),w=Ut*F,R=Ht*5*Z,A=F,y=(.105+u)*F+.722*Ee(F*Ut),g=.134*F,T=.067*h*F,x=.077*F*h,U=W=>nt(W*1.23,1.605+.38*Ee(2*n+W),.216),X(W=>[F,.832+.604*Ee(n),.405*W*h,.242,.186]),H={flight:F,rush:o(.213,.341,.761,.883),hit:.903};break}}let rt=.094+f;return{dx:0,dz:0,dy:y,rx:.012+e*d,ry:e*m,rz:e*x,hx:-.154+e*g,hy:e*p,hz:e*T,turn:R,thighA:rt,shinA:rt,spread:.266,step:_,closed:0,hand:U,pole:Y,leg:O,roll:w,pitch:P,x:I,z:S,scale:M,heads:D,elastic:v,air:A,fx:H}}var{sin:be,cos:oi,abs:Ri,max:e_,pow:pd,floor:n_}=Math,i_={\uBC08:[["grow","\uC591 \uD0A4\uC6B0\uAE30",4.2,.74,"\uC870\uADF8\uB9CC \uC591 \uD55C \uB9C8\uB9AC\u2026",.56,"\uB108 \uBB50 \uBA39\uACE0 \uCEF8\uC5B4?!","heart"],["ie","I \u2192 E",4.1,.63,"\uB0AF\uC744 \uC880 \uAC00\uB824\uC694",.44,"\uC544\uB294 \uB178\uB798\uB2E4!!!","note",.4],["phone","\uBAA8\uC2DC\uBAA8\uC2DC",3.6,.4,"\uC5EC\uBCF4\uC138\uC694? 2027\uB144\uC774\uC8E0?",.52,"\uD589\uC6B4 \uB354 \uBCF4\uB0B4 \uC8FC\uC138\uC694!","flower"],["lookback","\uC774\uB984 \uBD88\uB7EC\uC918",3.6,.59,"\uB204\uAC00 \uB098 \uBD88\uB800\uC5B4?",.53,"\uC5B4, \uB098 \uB9DE\uC544.","star"],["tree","\uC778\uAC04 \uB098\uBB34",3.8,.46,"\uBC14\uB78C\uC774 \uC880 \uBD80\uB124",.49,"\uBFCC\uB9AC\uC9F8 \uBF51\uD788\uACA0\uC5B4","gold",.2],["knock","\uD654\uBA74 \uB178\uD06C",3.3,.51,"\uB611\uB611, \uAC70\uAE30 \uACC4\uC138\uC694?",.62,"\uBCF5 \uB450\uACE0 \uAC11\uB2C8\uB2E4","star"],["aura","\uC544\uC6B0\uB77C \uD30C\uBC0D",4.1,.52,"\uB2E4\uB4E4 \uB178 \uC800\uC744 \uB54C",.44,"\uB09C \uBD84\uC704\uAE30 \uB2F4\uB2F9","gold"],["catch","\uBCF5 \uCE90\uCE58",3.4,.68,"\uC5B4? \uC800\uAE30 \uBCF5\uC774\uB2E4!",.58,"\uC7A1\uC558\uB2E4, \uB124 \uAC70\uC57C!","heart",.14],["brush","\uCE58\uCE74\uCE58\uCE74",3.3,.42,"\uC62C\uD574\uB294 \uC9C4\uC9DC \uAC13\uC0DD",.57,"\uC77C\uB2E8 \uC591\uCE58\uBD80\uD130.","star"]],\uC124\uB0A0:[["envelope","\uB410\uC5B4 \uB410\uC5B4",3.95,.7,"\uC544\uC720, \uC9C4\uC9DC \uAD1C\uCC2E\uC740\uB370\u2026",.55,"\uC5B4\uB290 \uCABD\uC73C\uB85C \uBC1B\uC8E0?","coin"],["soup","\uB5A1\uAD6D \uB9AC\uD544",4,.398,"\uD55C \uADF8\uB987\uC5D0 \uD55C \uC0B4?",.56,"\uC544\uAE4C \uACF1\uBE7C\uAE30 \uC2DC\uCF30\uB294\uB370","gold"],["jegi","\uC81C\uAE30\uC655",4,.766,"\uD558\uB098, \uB458, \uC14B\u2026",.61,"\uC5B4? \uC548 \uB5A8\uC5B4\uC9C4\uB2E4!","flower",.18],["yut","\uC737\uC774\uC57C!",3.9,.46,"\uC774\uBC88\uC5D4 \uBAA8 \uC544\uB2C8\uBA74 \uB3C4",.61,"\uC737\uC774\uB2E4! \uD55C \uBC88 \uB354!","gold"],["fan","\uBD80\uCC44 \uB3C4\uC0AC",3.65,.52,"\uC62C\uD574\uC758 \uC6B4\uC138\uB294\u2026",.56,"\uB0B4\uAC00 \uBD10\uB3C4 \uB300\uAE38\uC774\uC624","flower"],["scroll","\uC7A5\uC6D0 \uAE09\uC81C",3.9,.65,"\uACB0\uACFC\uB97C \uD655\uC778\uD569\uB2C8\uB2E4",.45,"\uC5B4\uBA38\uB2C8, \uC800 \uBD99\uC5C8\uC5B4\uC694!","gold",.19],["drum","\uC5BC\uC464 \uC18C\uACE0",4.3,.4,"\uC7A5\uB2E8 \uD55C \uBC88 \uB9DE\uCDB0 \uBCFC\uAE4C?",.48,"\uC5BC\uC464, \uC88B\uB2E4!","note"],["kite","\uC5F0\uB0A0\uB9AC\uAE30",4.3,.61,"\uC561\uC6B4\uC744 \uC2E4\uC5B4 \uBCF4\uB0C5\uB2C8\uB2E4",.65,"\uC904 \uD480\uC5B4! \uB354 \uBA40\uB9AC!","flower"],["haul","\uBCF5 \uACFC\uC801",4.1,.65,"\uBCF5 \uB9CE\uC774 \uBC1B\uC73C\uB77C\uAE38\uB798",.54,"\uC880 \uB9CE\uC774 \uBC1B\uC558\uC5B4\uC694","coin"]],\uD604\uC0DD:[["buffer","\uC778\uAC04 \uBC84\uD37C\uB9C1",3.9,.49,"\uC0C8\uD574 \uB2E4\uC9D0 \uBD88\uB7EC\uC624\uB294 \uC911",.66,"\uB2E4\uC9D0\uC744 \uCC3E\uC744 \uC218 \uC5C6\uC74C","star"],["logout","\uCE7C\uD1F4\uB7F0",3.4,.481,"\uD1F4\uADFC\uD558\uC2DC\uB294 \uAE38\uC774\uC5D0\uC694?",.36,"\uB124. \uC774\uBBF8 \uC9D1\uC785\uB2C8\uB2E4.","star",.19],["bug","\uBC84\uADF8 \uC7A1\uAE30",4.3,.74,"\uB4DC\uB514\uC5B4 \uB9C8\uC9C0\uB9C9 \uBC84\uADF8!",.58,"\uAC00\uC871\uC774 \uC624\uC168\uB124","flower"],["ping","\uC77D\uACE0 \uD280\uAE30",3.6,.37,"\uB2E8\uD1A1\uBC29 \uC548 \uC77D\uC740 \uCC99\u2026",.48,"\uC544. \uB20C\uB800\uB2E4.","star",.12],["interview","\uBA74\uC811 \uB05D",4.1,.652,"\uAC10\uC0AC\uD569\uB2C8\uB2E4. \uC774\uC0C1\uC785\uB2C8\uB2E4.",.49,"\uBB38 \uB2EB\uD614\uC9C0? \uC640\uC544\uC544!","star",.55],["coffee","\uCEE4\uD53C \uC218\uD608",3.65,.58,"\uC544\uC9C1 \uC804\uC6D0 \uAEBC\uC9D0",.49,"\uBD80\uD305 \uC644\uB8CC!","note",.18],["alarm","5\uBD84\uB9CC \uB354",3.9,.41,"\uBD84\uBA85 5\uBD84\uB9CC \uC7A4\uB294\uB370",.57,"\uC65C \uC810\uC2EC\uC774\uC9C0?","star",.28],["deploy","\uBC30\uD3EC \uAE30\uB3C4",4.75,.49,"\uC81C \uCEF4\uC5D0\uC120 \uB410\uB294\uB370\u2026",.66,"\uB410\uB2E4! \uC544\uBB34\uB3C4 \uB9CC\uC9C0\uC9C0 \uB9C8","gold"],["pay","\uC6D4\uAE09 \uC2A4\uCE68",3.7,.46,"\uC6D4\uAE09 \uB4E4\uC5B4\uC654\uB2E4!",.55,"\uC7A0\uAE50, \uC778\uC0AC\uB294 \uD558\uACE0 \uAC00","coin"]],\uBB34\uB300:[["slick","\uD55C\uBCF5 \uC2AC\uB9AD\uBC31",4,.46,"\uBC14\uB2E5\uC5D0 \uAE30\uB984\uCE60\uD588\uB0D0\uACE0\uC694?",.46,"\uBC84\uC120\uC758 \uD798\uC785\uB2C8\uB2E4","note",.22],["box","\uD22C\uBA85 \uACC4\uB2E8",3.9,.53,"\uACC4\uB2E8\uC774 \uBCF4\uC774\uC2DC\uB098\uC694?",.62,"\uC800\uB3C4 \uC548 \uBCF4\uC5EC\uC694","star",.52],["light","\uB124\uC628 \uC7A5\uAC11",4.4,.41,"\uC591\uC190\uC5D0 \uBD88 \uCF1C\uACE0",.5,"\uC624\uB298 \uBC24\uC740 \uB0B4\uAC00 \uC870\uBA85","note"],["cheer","\uC751\uC6D0\uC11D 1\uC5F4",4.3,.57,"\uCE74\uBA54\uB77C \uC800 \uC7A1\uC544\uC694?",.43,"\uC9C0\uAE08\uBD80\uD130 \uC81C \uBB34\uB300\uC608\uC694","note",.21],["freeze","\uC778\uC0DD \uC138 \uCEF7",4.15,.48,"\uC14B, \uB458, \uD558\uB098!",.64,"\uB9C8\uC9C0\uB9C9\uC740 \uC790\uC720 \uD3EC\uC988","star",.18],["fairy","\uC5D4\uB529 \uC694\uC815",3.6,.56,"\uBC29\uC1A1 \uB05D\uB09C \uC904 \uC54C\uC558\uB294\uB370",.43,"\uC544\uC9C1 \uCC0D\uACE0 \uACC4\uC138\uC694?","heart"],["mic","\uB9C8\uC774\uD06C \uB4DC\uB86D",3.85,.63,"\uC5EC\uAE30\uAE4C\uC9C0 \uD558\uACA0\uC2B5\uB2C8\uB2E4",.56,"\uC774\uAC70 \uBE4C\uB9B0 \uAC74\uB370!","star"],["dj","\uB514\uC81C\uC774 \uD55C\uBCF5",4.6,.56,"\uB2E4 \uAC19\uC774 \uC190 \uBA38\uB9AC \uC704\uB85C!",.52,"\uC606\uC9D1\uC5D0\uC11C \uC5F0\uB77D \uC654\uC5B4\uC694","note"],["limbo","\uC544\uC2AC \uB9BC\uBCF4",4.1,.476,"\uC62C\uD574 \uBAA9\uD45C\uB97C \uB192\uAC8C!",.45,"\uC790\uC138\uB294 \uB0AE\uAC8C!","gold"]]},_r=Object.entries(i_).flatMap(([i,t])=>t.map(([e,n,s,r,o,a,l,c,h=0])=>({id:e,name:n,sec:s,sample:r,line:o,beat:a,reveal:l,fx:c,extra:h,genre:i}))),_o=[...fd,["\uC138\uBC43\uB3C8 \uACF5\uB7B5\uBC95","\uC77C\uB2E8 \uC608\uC758\uBD80\uD130 \uAC16\uCD94\uACE0 \uBD05\uB2C8\uB2E4",["sebae","envelope","haul","logout"]],["\uAC1C\uBC1C\uC790\uC758 \uC0C8\uD574","\uC62C\uD574\uB294 \uAE08\uC694\uC77C \uBC30\uD3EC \uAE08\uC9C0",["coffee","deploy","bug","buffer"]],["\uC0AC\uC6D0\uC99D\uC758 \uBB34\uAC8C","\uD569\uACA9\uBD80\uD130 \uCCAB \uC6D4\uAE09\uAE4C\uC9C0",["interview","scroll","pay","logout"]],["\uD68C\uC2DD 2\uCC28","\uB9C8\uC774\uD06C\uB97C \uAC74\uB124\uBA74 \uC0DD\uAE30\uB294 \uC77C",["ie","dj","mic","freeze"]],["\uD55C\uBCF5 \uCC4C\uB9B0\uC9C0","\uBC84\uC120 \uC2E0\uACE0 \uCD9C\uADFC\uD55C \uC778\uD50C\uB8E8\uC5B8\uC11C",["lookback","aura","slick","takeL","fairy"]],["\uC591\uC721 \uC77C\uAE30","\uBCF5\uB3C4 \uD0A4\uC6B0\uACE0 \uC591\uB3C4 \uD0A4\uC6B0\uACE0",["knock","grow","haul","grand"]],["\uB3D9\uB124 \uCCB4\uC721\uC655","\uD63C\uC790\uC11C\uB3C4 \uC5F4\uB9AC\uB294 \uC6B4\uB3D9\uD68C",["huss","jegi","box","limbo","cheer"]],["\uC124\uB0A0 \uD480\uCF54\uC2A4","\uB5A1\uAD6D \uBA39\uACE0 \uD55C \uD310 \uB354",["bow","soup","yut","drum","fan"]]],Ae=(i,t,e,n,s)=>ut(t,e,i)*ut(s,n,i),Ll=i=>e_(0,i),s_=i=>Math.tanh(3*be(i));function md(i,t,e,n){let s=be(n),r=oi(n),o=Ri(s),a=be(.5*n),l=0,c=0,h=0,u=0,f=0,d=0,m=0,x=0,g=0,p=0,T=0,y=0,_=0,R=0,w=v=>nt(.72*v,.125,.175),P=v=>nt(v,-.79,.016),I,S,M=0;switch(i){case"grow":{let v=.21+.34*ut(.22,.29,t)+.48*ut(.49,.57,t)+.13*Ae(t,.49,.56,.59,.7);M=v,m=.39-.26*v,g=.12*a,T=.71*v,u=-.19*v,w=A=>nt(A*(.12+.46*v),.89-.25*v+.067*s,.66+.14*v),P=A=>nt(A,-1,.21);break}case"ie":{let v=ut(.39,.47,t),A=be(n*1.45);M=v,m=.26-.39*v,d=(.037+.22*v)*A,g=-.16*A,l=-A*(.035+.18*v),c=.36*Ri(A)*v,T=.32*(1-Ri(A)),y=v*A,w=U=>nt(U*(.29+v*.93),.88+.07*A*U+v*(.57+.38*U*A),.52-.29*v);break}case"phone":g=-.19+.12*s,l=-.086*s,f=-.17,x=.21,u=be(n*2)*.04,w=v=>v>0?nt(.762,1.882+.05*s,.464):nt(-.96,.94+.37*s,.409);break;case"lookback":{let v=ut(.36,.55,t);p=Ut*ut(.042,.236,t)+Ut*v,x=.88*Ae(t,.21,.35,.39,.61),g=-.19*v,d=.13*v,y=.8*be(2*n),w=A=>A===-1?nt(-.62,.16+1.48*v,.24+.49*v):nt(.58,.47,.36);break}case"tree":{let v=be(n*1.7);M=v,y=v,l=-v*.16,d=.245*v,g=-d,x=-.03*v,c=.12*Ri(v),_=.11,f=.23*oi(n*1.7),w=A=>nt(A*(1.04+.24*oi(2*n+A)),1.59+.43*be(2.4*n+A*1.2),.13),P=A=>nt(A,-.16,.38);break}case"knock":{let v=Ae(t,.09,.22,.27,.35)+Ae(t,.36,.47,.52,.63);M=v,u=.21*v,f=-.19,x=.15,m=-.11*v,g=.17*v,l=-.083*v,w=A=>A>0?nt(.74,1.1+.51*v,.3+.77*v):nt(-.54,.49,.34);break}case"aura":S=2,u=-.09,g=-.131,m=-.105,d=.096*a,x=.26*s,f=-.34*s,T=.17+.09*r,w=v=>nt(.78*v+.37*s,.82+.48*oi(n+v*1.29),.43+.27*v*s),P=v=>nt(v,-.25,-.34);break;case"catch":{let v=ut(.42,.58,t);M=v,l=-.32*be(n*.5)*(1-v),g=.19*a,x=.4*oi(n*.5)*(1-v),c=.205*be(Ut*v),w=A=>nt(A*(1.35-v*1.07),1.06+.29*a*(1-v)*A,.16+.67*v);break}case"brush":g=.085*s,x=.165*be(2*n),m=.09,l=.123*a,d=-.087*a,w=v=>v<0?nt(-.103+.185*be(3*n),1.7,.718):nt(.52,.37,.43);break;case"envelope":{let v=ut(.46,.58,t);M=v,x=.46*be(1.7*n)*(1-v),m=.16*v,d=-.12*s*(1-v),u=-.12+.34*v,c=.11*be(Ut*v),T=.36*v,w=A=>nt(A*(.83+.24*s-.55*v),1.12-.36*v,.66+.18*v);break}case"soup":{let v=Ae(t,.15,.29,.37,.46)+Ae(t,.55,.65,.71,.84);M=v,m=.32*v,u=.06-.185*v,R=.06*v,g=.06*a,w=A=>nt(A*.449,.715+.74*v,.69);break}case"jegi":{let v=(t*4+.45)%1,A=pd(Ri(oi(Ut*v)),4);M=v,l=-.14,d=.125+.14*A,m=.4-.19*be(Ut*v),x=.29,c=.038*A,w=U=>nt(U*(1.23+.1*U),.86+.26*A*U,.185),I=(U,Y,O)=>{if(U>0)return Y.lerp(nt(.54,-.19+.28*A,.42),e),O.lerp(nt(.723,-.659+.433*A,.762),e),.32+.55*A};break}case"yut":{let v=Ke((t-.28)/.38),A=Ae(t,.19,.35,.4,.57);M=v,T=.57-.41*A,m=.29-.58*4*v*(1-v),c=.144*A,w=U=>nt(U*(.33+.65*A),.65+.89*A,.684);break}case"fan":{M=Ae(t,.18,.31,.76,.86),f=.263,x=-.27+.18*s,g=-.176*a,l=.108*a,w=v=>v<0?nt(-.44+.195*a,.98+.12*s,.821):nt(.536,.442,.378);break}case"scroll":{let v=ut(.2,.42,t);M=v,m=.292*(1-v),c=.185*v*o,g=.14*v*s,w=A=>nt(A*(.202+.64*v),.899+.066*A*s,.717);break}case"drum":{let v=pd(Ll(oi(n*2)),.6);M=v,y=s,l=.132*s,c=.098*o,d=-.11*s,f=.2*r,w=A=>A<0?nt(-.654,.884+.14*s,.613):nt(.994-.58*v,1.27-.52*v+.142*s,.59+.23*v);break}case"kite":u=-.15,m=-.18,x=.394,d=-.16*a,l=.164*a,y=r,M=a,w=v=>v>0?nt(.79,1.36+.29*s,.48):nt(-.26,.695,.594);break;case"haul":{let v=ut(.27,.55,t);M=v,l=.177*s,T=.89-.45*v+.142*s,u=.44-.81*v,d=.138*s,m=.2*v,w=A=>nt(A*(.45+.28*v),.31+.48*v,.72);break}case"buffer":{let v=Ae(t,.24,.29,.66,.7),A=je(s,.64+.145*n_(be(n*3)+.7),v);d=-.18*A,x=-.31*A,m=.47*ut(.65,.72,t),l=.167*A,y=A,T=.46*ut(.66,.73,t),R=0,w=U=>nt(U*(.84+.178*A),1.11+.62*U*A,.48),M=v;break}case"logout":{let v=ut(.22,.36,t),A=be(1.68*n);p=.92*ut(.23,.36,t)*ut(1,.8,t),l=(-.39+.92*ut(.27,.8,t))*v,m=-.195*v,u=.32*v,c=.18*Ri(A)*v,x=-.51*v,M=A,w=U=>nt(U*.75,.43+.53*Ll(A*U)*v,.065+.674*U*A*v),I=(U,Y,O)=>{let X=A*U;return Y.lerp(nt(U*.31,-.42+.35*Ll(X),.23+.238*X),e*v),O.lerp(nt(U*.32,-.964+.51*Ri(X),.66*X),e*v),X*v};break}case"bug":{let v=Ae(t,.27,.38,.42,.51);M=v,m=.215*v,x=.414*a,l=.15*s,u=.225*v,T=.514*v,d=.133*r,g=-.25*ut(.58,.67,t),w=A=>nt(A*(1.05-.93*v),.98+.39*A*s*(1-v),.513+.32*v);break}case"ping":{let v=ut(.42,.5,t);m=.32-.41*v,x=.13,d=.12*v*s,c=.23*v*o,l=-.32*v*a,y=s*v,M=v,f=-.743*v,x+=.475*v,w=A=>A>0?nt(.435+.51*v,1.1-.32*v,.708):nt(-.182-.97*v,.988+.55*v,.7-.4*v);break}case"interview":{let v=Ae(t,.05,.21,.32,.468),A=ut(.45,.54,t);u=.86*v,m=.187*v,R=.37*v,d=.194*s*A,c=.54*A*o,T=.37*A*(1-o),_=.19*A,w=U=>nt(U*(.744+.28*A),.142+A*(1.62+.17*s*U),.14);break}case"coffee":{let v=Ae(t,.17,.32,.41,.53),A=ut(.45,.54,t);M=v,m=.36-.76*v-.386*A,u=.267-.47*v-.269*A,R=.086*(1-A),c=.17*A*Ri(be(2*n)),g=.11*r*A,w=U=>U>0?nt(.703-.464*v,.45+1.04*v+A*.496,.621+.16*v):nt(-.75,.148+1.87*A,.177);break}case"alarm":{let v=ut(.48,.58,t);M=v,R=.08*(1-v),g=.422-.48*v,u=.186-.26*v,m=.215-.31*v,c=.29*be(Ut*v),w=A=>A>0?nt(.641+.178*v,.75+.15*s+.58*v,.544):nt(-.31-.65*v,1.36+.44*v,.612);break}case"deploy":{let v=Ae(t,.21,.37,.6,.68),A=ut(.61,.705,t);M=A,m=.26+.053*s-.42*A,R=.075*v,T=.224*v,w=U=>nt(U*(.43-.343*v+.62*A),.78+.393*v+.969*A+.04*be(4*n+U),.517);break}case"pay":{let v=Ae(t,.2,.41,.51,.68);x=-.61+1.32*ut(.18,.69,t),l=-.41+.86*ut(.233,.64,t),u=.102*v,d=-.216*x,y=.66*s,m=.35*ut(.69,.76,t),w=A=>nt(A*(.915-.804*v)+.197*x,1.07+.191*a,.666);break}case"slick":{let v=n*1.22,A=oi(v);l=-.463*oi(n*.52),c=.081+.133*Ri(A),f=.21,x=-.29,d=-.111*s,w=U=>nt(.73*U,.21+.104*U*A,.16-.454*U*A),I=(U,Y,O)=>{let X=A*U,H=Ll(-U*be(v));return Y.lerp(nt(.26*U+.232*X,-.43+.18*H,.175+.21*X),e),O.lerp(nt(.296*U+.411*X+l*.315,-1.006+.351*H,.517*X-.12),e),-.5*H+.157*X};break}case"box":{let v=Ae(t,.31,.5,.65,.77),A=Ae(t,.14,.29,.59,.8);M=A,l=-.362+.76*ut(.22,.75,t),c=.53*v,m=.24,f=.61,x=-.18,d=.158*(A-2*v),w=U=>nt(U*1.23,.893+.285*U*(1-2*v),.261),I=(U,Y,O)=>{let X=U>0?A*(1-v):v,H=U>0?-.2:.15;return Y.lerp(nt(.279*U+.214*X,-.496+.341*X,.141+.281*X),e),O.lerp(nt(.291*U+H*X,-.998+.489*X,.026+.5*X),e),X*.25};break}case"light":u=.054,f=.194*a,g=.14*r,l=.116*s,w=v=>nt(.567*v+.673*be(n*1.24+.58*v),1.01+.626*oi(n*1.24+.58*v),.706);break;case"cheer":d=.202*s,y=be(n*1.5),c=.16*o,l=-.182*s,g=-.18*r,w=v=>nt(v*(1.05+.139*r),1.128+.65*v*s_(n)+.11*be(5*n),.25);break;case"freeze":{let v=ut(.287,.365,t),A=ut(.573,.661,t);d=-.245+.571*v-.281*A,g=.267-.395*v+.39*A,y=-.95+1.91*v-.96*A,c=.185*be(Ut*A),_=.259*A,M=1+v+A,w=U=>nt(U*(.537+.638*v-.58*A),1.32+U*(.833*v-.852*A)+.51*A,.614-.414*v+.357*A);break}case"fairy":{let v=ut(.325,.48,t);M=v,g=-.23*v,x=.76*(1-v),f=-.133*v,d=.12*v,m=.216-.238*v,w=A=>nt(A*(.66-.145*v),.139+1.51*v,.18+.507*v);break}case"mic":{let v=ut(.37,.58,t),A=Ae(t,.52,.68,.755,.883);M=v,m=.524*A,u=.576*A,x=.268*A,l=.235*A,T=.85*A,w=U=>U>0?nt(.39+.686*v-.24*A,1.38-.872*v-.264*A,.686):nt(-1.23+.79*A,.98-.5*A,.234+.4*A);break}case"dj":{let v=ut(.46,.57,t);M=v,m=.14+.12*be(n*2)*(1-v),f=-.11*s,g=-.166*s*(1-v),x=-.69*v,w=A=>A<0?nt(-.54+.168*r,.71,.638+.19*s):nt(1.05-.55*v,1.64+.26*s-v,.326+.352*v);break}case"limbo":{let v=Ae(t,.124,.358,.66,.891);M=v,u=-1.04*v,m=.21*v,d=.075*s,h=e*(-.84+1.92*ut(.2,.85,t)),T=.98*v,y=.966*s,_=.13*v,p=-.52*e,w=A=>nt(A*1.25,.486+.249*s*A,.321);break}}let D=.094+T*e;return{dx:l*e,dy:c*e,dz:h*e,rx:.012+u*e,ry:f*e,rz:d*e,hx:-.154+m*e,hy:x*e,hz:g*e,turn:p,thighA:D,shinA:D,step:y*e,spread:.266+_*e,closed:R*e,hand:w,pole:P,leg:I,wear:S,prop:M}}var{sin:se,cos:Oe,abs:r_,max:o_,floor:a_}=Math,Ze=14295873,Ii=764309,As=2251995,Mh=16738435,yn=16765253,Zi=12016164,Cs=i=>new He({color:i}),he=(i,t,e,n,s,r,o,a)=>me(i,new Si(r,o,a),t,e,n,s),Yn=(i,t,e,n,s,r,o)=>{let a=me(i,new hn(r,r,o,36),t,e,n,s);return a.rotation.x=Ut/2,a};function dn(i,t,e,n,s,r,o,a="#fff",l="",c=""){let h=Ai(384,Math.round(384*n/e),(u,f,d)=>{l&&(u.beginPath(),u.roundRect(3,3,f-6,d-6,d*.27),u.fillStyle=l,u.fill(),u.lineWidth=d*.036,u.strokeStyle="#ffffffde",u.stroke()),u.font="900 "+Math.round(d*(l?.64:.78))+'px "Malgun Gothic","Apple SD Gothic Neo",Arial,sans-serif',u.textAlign="center",u.textBaseline="middle",u.lineJoin="round",c&&(u.strokeStyle=c,u.lineWidth=.105*d,u.strokeText(t,f/2,d*.532,f*.93)),u.fillStyle=a,u.fillText(t,f/2,d*.532,f*.93)});return me(i,new Cn(e,n),new He({map:h,transparent:!0,depthWrite:!1,side:Ye}),s,r,o)}function xe(i,t,e,n,s=1,r=0){i.visible=s>.002,i.position.set(t,e,n),i.scale.setScalar(o_(.001,s)),i.rotation.z=r}function bh(i,t,e){i.scale.setScalar(t*(1+.098*se(e)))}function l_(i,t,e){i.position.lerpVectors(t,e,.5);let n=e.clone().sub(t);i.scale.y=n.length(),i.quaternion.setFromUnitVectors(nt(0,1,0),n.normalize())}function Sh(i){let t=dt(i),e=[];for(let n=0;n<48;n++){let s=n*Ht/48;e.push([.018*16*se(s)**3,.018*(13*Oe(s)-5*Oe(2*s)-2*Oe(3*s)-Oe(4*s))])}return qn(t,Ze,e,.073),bt(t,16774136,-.167,.123,.09,.063,.028,.014).rotation.z=.465,Kt(t)}function gd(i){let t=dt(i);he(t,31059,0,0,0,.95,.446,.025),he(t,10742946,0,0,.022,.89,.387,.015);for(let e of[-1,1])Yn(t,1476948,e*.336,0,.035,.059,.016);return Yn(t,1212765,0,0,.037,.172,.021),dn(t,"\u20A9",.29,.305,0,0,.055),Kt(t)}function wh(i,t,e,n,s,r=yn){let o=dt(i,t,e,n),a=[];for(let l=0;l<10;l++){let c=l*Ut/5;a.push([se(c)*s*(l%2?.48:1),Oe(c)*s*(l%2?.48:1)])}return qn(o,r,a,.027),o}var xd={grow(i){let t=dt(i),e=gh(t);return({p:n,a:s})=>{e.rotation.z=.116*Oe(s),xe(t,0,.67-.51*n,.894+.14*n,n*.99,.083*se(s))}},ie(i){let t=dn(i,"I",.48,.54,-.97,2.44,.293,"#fff","#5875d4"),e=dn(i,"E!",.788,.604,1.07,2.485,.295,"#fff","#e22c46");return({p:n,a:s})=>{t.visible=n<.51,e.visible=!t.visible,bh(e,1,2*s),e.rotation.z=-.246}},phone(i){let t=dt(i);ce(t,Ze,.096,[[.009,-.374,0],[.124,-.252,0],[.16,.15,0],[.076,.419,0]]);for(let n of[-1,1]){bt(t,Ze,-.019,.35*n,0,.184,.144,.127),bt(t,9969721,-.025,.35*n,.108,.104,.081,.032);for(let s of[-1,0,1])bt(t,Zt,-.025+s*.048,.35*n,.137,.012)}Kt(t);let e=[1,2].map(n=>me(i,new fs(.24*n,.021,7,24,1.26),Xt));return({r:n,a:s})=>{t.position.copy(n),t.position.z+=.063,t.rotation.z=-.24+.074*se(s*2),e.forEach((r,o)=>{r.position.copy(n),r.position.x+=.152,r.position.y+=.21,r.rotation.z=-.417,bh(r,1,s*2+o)})}},lookback(i){for(let t=0;t<3;t++)wh(i,.838+.198*t,2.331-.136*t,.44,.153-.02*t,t===1?Mh:yn);return({t,a:e})=>{i.visible=t>.49,i.rotation.z=.047*se(2*e)}},tree(i){let t=[-1,1].map(e=>{let n=dt(i);ce(n,Zi,.035,[[0,0,0],[e*.09,.27,.018],[e*.047,.56,0]]);for(let s=0;s<5;s++)bt(n,s%2?1152092:7784775,e*(.09+.102*(s%2?1:-1)),.191+.101*s,.035,.109,.163,.052).rotation.z=-.87*e*(s%2?1:-1);return Kt(n)});return({l:e,r:n,a:s})=>t.forEach((r,o)=>xe(r,...(o?n:e).toArray(),1,.481*se(s*2+o)))},knock(i){let t=[0,1,2].map(n=>Ne(i,Cs(n===1?2126574:16770152),0,0,0,.42,.026)),e=dn(i,"\uB611!",.7,.475,0,0,0,"#2355af","#fff");return({r:n,t:s,p:r})=>{let o=s<.369?(s-.191)/.177:(s-.431)/.211;e.visible=r>.69,e.position.set(n.x+.473,n.y+.482,n.z+.24),e.rotation.z=-.137,t.forEach((a,l)=>{let c=(o-.16*l)*1.37;a.visible=c>0&&c<1,a.position.copy(n),a.position.z+=.351,a.scale.setScalar(.4+1.26*c)})}},aura(i){let t=[0,1,2].map(e=>Ne(i,Cs(e===1?16774859:16757282),0,1.88,-.54,.951+.133*e,e===1?.036:.019));for(let e=0;e<11;e++)wh(i,1.35*Oe(e*Ht/11),1.88+1.159*se(e*Ht/11),-.475,.073,yn);return({a:e})=>t.forEach((n,s)=>bh(n,.977,.511*e+.862*s))},catch(i){let t=Sh(i);return({a:e,p:n})=>xe(t,(1-n)*1.22*Oe(e*.5),1.09+(1-n)*(.47+.32*se(e*.5)),.963,.864+.35*n,.21*se(e))},brush(i){let t=dt(i);he(t,Ii,.272,0,0,.811,.067,.071),bt(t,Ii,.67,0,0,.089,.039,.048);for(let n=0;n<7;n++)he(t,n%2?Zt:11005951,.47+n*.033,.078,0,.032,.091,.085);Kt(t);let e=Array.from({length:9},(n,s)=>bt(i,s%2?12315391:Zt,0,0,0,.06+.011*(s%3)));return({l:n,a:s})=>{xe(t,n.x-.43,n.y-.007,n.z+.046,1,.071*se(3*s)),e.forEach((r,o)=>{let a=(s*.22+o*.187)%1;xe(r,o*.066-.246,1.738+a*.238,.85,(.058+.011*(o%3))*(1-a))})}},envelope(i){let t=dt(i);he(t,13312054,0,0,0,1.02,.573,.051),he(t,16732501,0,0,.032,.96,.512,.012),qn(t,Ze,[[-.507,.282],[.507,.282],[0,-.051]],.011).position.z=.05,Yn(t,Xt,0,-.038,.076,.149,.026),dn(t,"\u798F",.266,.25,0,-.035,.096,"#b82031"),Kt(t);let e=gd(i);return({p:n,a:s,t:r})=>{xe(t,0,.716,.926,n,-.077*se(s)),xe(e,0,.74+.259*ut(.57,.72,r),.868,n,.142)}},soup(i){let t=dt(i);Fe(t,Zt,[[-.25,.001],[-.242,.238],[-.172,.263],[-.1,.38],[.054,.492],[.137,.526],[.14,.482]]),ue(t,As,.068,.042,.516),ue(t,Xt,.123,.034,.534),bt(t,16764535,0,.115,0,.491,.036,.49);for(let s=0;s<12;s++){let r=s%2?.36:.21;bt(t,Zt,r*Oe(2.39*s),.163,r*se(2.39*s),.108,.032,.073).rotation.y=s}for(let s=-2;s<=2;s++)he(t,s%2?Ii:Me,.092*s,.207,.064*s,.152,.027,.04).rotation.y=s*2.4;Kt(t);let e=dn(i,"+1",.637,.424,0,0,0,"#fff","#e53c41"),n=[0,1,2].map(s=>ce(i,Zt,.017,[[0,0,0],[.062,.107,0],[-.01,.24,0]]));return({r:s,p:r,t:o,a})=>{xe(t,0,s.y,.78,1,.057*se(a)),t.rotation.x=.27-.641*r,xe(e,.86,s.y+.69,.917,Ae(o,.3,.345,.403,.465)+Ae(o,.639,.694,.796,.854),-.13),n.forEach((l,c)=>xe(l,(c-1)*.17,s.y+.292+.053*se(a+c),.844,1-r))}},jegi(i){let t=dt(i);bt(t,Xt,0,.051,0,.137,.051,.137);for(let e=0;e<14;e++){let n=Oe(e*2.4),s=se(e*2.4);ce(t,[Ze,As,yn,Ii,Zt][e%5],.028,[[n*.045,.082,s*.045],[n*.07,.26,s*.074],[n*.165,.461+.081*s,s*.158]])}return Kt(t),({p:e,t:n,a:s})=>{let r=n>.6375&&n<.8875?2.4:1.245;xe(t,.612+.105*se(Ut*e),1.038+4*e*(1-e)*r,.985,1,.247*se(s)),t.rotation.y=s}},yut(i){let t=Array.from({length:4},(e,n)=>{let s=dt(i),r=new hn(.097,.097,.895,20,1,!1,-Ut/2,Ut);me(s,r,13928505),he(s,16764800,0,0,0,.19,.893,.018);for(let o of[-1,0,1])for(let a of[-1,1])he(s,10499622,0,.28*o,.096,.137,.022,.017).rotation.z=a*.97;return Kt(s)});return({p:e,t:n})=>{let s=4*e*(1-e),r=ut(.28,.45,n);t.forEach((o,a)=>{let l=.09+.058*a+(1-e)*1.405;xe(o,(a-1.5)*(.187+r*.143)+s*(a>1?.56:-.56),l+(2.41-.24*(a%2))*s,.846+.117*a,1,(a-1.5)*(.13+.426*s)+Ht*e*(a%2?1:-1)),o.rotation.x=e*(Ht+Ut/2),o.rotation.y=(1-e)*.27})}},fan(i){let t=dt(i),e=Array.from({length:14},(n,s)=>{let r=dt(t),o=[11541298,15217211,16732491,16267077][s%4];return qn(r,o,[[-.038,.213],[.038,.213],[.099,.974],[-.099,.974]],.022),he(r,Zi,-.01,.478,.034,.021,.985,.018),he(r,Xt,0,.913,.054,.199,.041,.019),s%3===1&&vn(r,0,.736,.066,.089,Zt,yn),Kt(r)});return Yn(t,Xt,0,0,.08,.067,.046),({l:n,p:s,a:r})=>{t.position.copy(n),t.position.z+=.117,t.rotation.z=.336+.27*se(r),e.forEach((o,a)=>{o.rotation.z=(a-6.5)*(.012+.143*s),o.position.z=a*.001})}},scroll(i){let t=dt(i),e=dt(t);he(e,Zt,0,0,0,1.64,.753,.054);for(let s of[-1,1])he(e,Ze,0,.334*s,.034,1.629,.055,.009);dn(e,"\uD569 \uACA9",1.07,.622,0,0,.039,"#b11c2d");for(let s of[-1,1])vn(e,s*.652,0,.051,.098,Xt,Ze);Kt(e);let n=[-1,1].map(s=>{let r=dt(t);me(r,new hn(.073,.073,.953),5580340);for(let o of[-1,1])bt(r,Xt,0,.453*o,0,.082);return Kt(r)});return({l:s,r,p:o})=>{t.position.set(0,.889,.884),t.rotation.z=Math.atan2(r.y-s.y,r.x-s.x),e.scale.x=.226+.773*o,n.forEach((a,l)=>a.position.x=(l?1:-1)*.817*e.scale.x)}},drum(i){let t=dt(i),e=dt(i);he(t,Zi,0,.11,0,.066,.407,.063),Yn(t,Ze,0,.449,0,.392,.184),Yn(t,16774607,0,.449,.092,.358,.013),Ne(t,Xt,0,.449,.11,.35,.024);for(let n=0;n<12;n++)bt(t,Zi,.303*se(n*Ut/6),.449+.303*Oe(n*Ut/6),.106,.022);return vn(t,0,.449,.114,.134,Ze,yn),ce(e,Zi,.034,[[0,0,0],[-.39,.27,.039],[-.866,.576,.16]]),bt(e,yn,-.866,.576,.16,.084),Kt(t),Kt(e),({l:n,r:s,p:r})=>{t.position.copy(n),t.position.z+=.079,t.rotation.z=.153,e.position.copy(s),e.position.z+=.092,e.rotation.z=-.273+.355*r}},kite(i){let t=dt(i);for(let n=0;n<4;n++)qn(t,[Ze,yn,As,Ii][n],[[0,0],[.438,0],[0,.438]]).rotation.z=n*Ut/2;bt(t,Xt,0,0,.054,.117,.117,.041),ce(t,Ze,.018,[[0,-.422,0],[.1,-.68,0],[.052,-.867,0],[.089,-1.031,0]]);for(let n=0;n<3;n++)he(t,n===1?As:yn,.077,-.551-.189*n,0,.205,.064,.041).rotation.z=n*.39-.38;Kt(t);let e=me(i,new hn(.009,.009,1,6),Zt);return({r:n,p:s,a:r})=>{xe(t,1.277+.191*s,2.448+.19*Oe(.5*r),.26,1,-.16+.13*se(r)),l_(e,n,t.position)}},haul(i){let t=dt(i);return xh(t),({a:e,p:n})=>xe(t,0,-.02+.013*se(e),.835,.99+.699*n,.056*se(e))},buffer(i){let t=dn(i,"99%",.793,.396,.986,2.26,.56,"#fff","#254cb1"),e=dn(i,"404",.793,.396,.986,2.26,.56,"#fff","#e23a48"),n=dt(i,0,1.042,.967);for(let s=0;s<10;s++)bt(n,Cs(new ee().setHSL(.589,.95,.326+s*.064)),.264*se(.628*s),.264*Oe(.628*s),0,.054);return({a:s,t:r})=>{n.rotation.z=-a_(s*1.3)*.628,e.visible=r>.66,t.visible=n.visible=!e.visible}},logout(i){let t=dt(i);Ne(t,Zi,0,-.12,0,.141,.036),he(t,6826033,0,-.466,0,.764,.551,.213),he(t,11752748,0,-.363,.112,.784,.288,.043);for(let e of[-1,1])he(t,4332840,e*.246,-.468,.131,.086,.539,.024);return he(t,Xt,0,-.491,.15,.15,.126,.057),Kt(t),({l:e,p:n})=>{xe(t,e.x-.115,e.y,e.z+.109,.924,.425*n),t.rotation.y=.42}},bug(i){let t=[0,1,2,3].map(e=>{let n=dt(i);bt(n,Me,0,0,0,.191,.218,.156);for(let s of[-1,1]){ce(n,Me,.014,[[.071*s,.12,0],[.144*s,.269,0],[.193*s,.261,0]]),bt(n,e%2?Ii:Ze,.094*s,-.073,.086,.1,.185,.118).rotation.z=.14*s,bt(n,Zt,.066*s,.098,.14,.051),bt(n,Me,.066*s,.096,.181,.024);for(let r=-1;r<2;r++)he(n,Me,.202*s,.101*r,0,.17,.021,.033).rotation.z=.34*r*s;bt(n,Me,.193*s,.261,0,.032)}return Kt(n)});return({t:e,a:n})=>{let s=ut(.535,.641,e);xe(t[0],.373*se(n),1.066+.296*Oe(n),1,.977*ut(.369,.314,e),n*.216);for(let r=1;r<4;r++)xe(t[r],(r-2)*1.13*s,1.06+(r===2?-.26:.734)*s+.152*se(2*n+r),1,.94*s,.33*se(n+r))}},ping(i){let t=dt(i);he(t,Me,0,.091,0,.389,.774,.07),he(t,6457579,0,.091,.034,.329,.697,.018),Yn(t,Me,-.087,.331,.068,.058,.041),Yn(t,As,-.087,.331,.095,.026,.017),vn(t,0,.083,.062,.096,Zt,Xt),Kt(t);let e=dn(i,"99+",.563,.345,0,0,0,"#fff","#f22249");return({r:n,p:s,a:r})=>{xe(t,n.x-.116,n.y,n.z+.16,1,-.15+.072*se(4*r)),xe(e,t.position.x+.225,n.y+.433,n.z+.216,1-s,-.119)}},interview(i){let t=dn(i,"\uBA74\uC811",.478,.271,-.264,1.083,.474,"#2452b6","#fff"),e=wh(i,0,0,0,.215);return({a:n,t:s})=>{let r=Ae(s,.49,.54,.753,.918);xe(e,1.27,2+.149*se(n),.273,r,n),t.visible=s<.5}},coffee(i){let t=dt(i);Fe(t,Zt,[[-.31,.001],[-.307,.174],[.26,.225],[.268,.001]]),ue(t,Zi,-.012,.266,.213),ue(t,Me,.244,.084,.249),bt(t,Me,0,.294,0,.224,.031,.223),vn(t,0,-.024,.215,.105,yn,Zt),Kt(t);let e=qn(i,yn,[[1.11,2.49],[.714,1.924],[.942,1.924],[.806,1.494],[1.325,2.102],[1.08,2.102]]);return({r:n,p:s,t:r})=>{xe(t,n.x-.083,n.y+.07,n.z+.17,1,s*.931),e.visible=r>.475}},alarm(i){let t=dt(i);Yn(t,Ze,0,0,0,.364,.194),Yn(t,Zt,0,0,.103,.309,.026);for(let n=0;n<12;n++)bt(t,Me,.266*Oe(n*Ut/6),.266*se(n*Ut/6),.136,.016);for(let n of[-1,1])bt(t,Xt,n*.239,.303,0,.153,.094,.143).rotation.z=-n*.56,bt(t,Me,n*.226,-.284,0,.05,.118,.065).rotation.z=n*.34;he(t,Me,.086,0,.143,.193,.025,.016),Kt(t);let e=dt(t);return he(e,Ze,0,.117,.16,.029,.235,.018),({r:n,a:s,p:r})=>{xe(t,n.x,n.y+.176,n.z+.135,1,.19*se(s*4)*(1-r)),e.rotation.z=-s}},deploy(i){let t=dt(i);he(t,2701401,0,-.31,-.28,1.44,.078,.68),he(t,5858688,0,0,0,1.446,.74,.065),he(t,Me,0,0,.032,1.35,.643,.029);for(let s=0;s<3;s++)Yn(t,[Ze,yn,Ii][s],-.567+s*.079,.231,.054,.024,.019);Kt(t);let e=dn(t,"DEPLOY\u2026",1.076,.39,0,-.029,.062,"#ffdb74"),n=dn(t,"200 OK",1.11,.397,0,-.029,.062,"#55efc9");return({p:s})=>{t.position.set(0,.679,1.023),e.visible=s<.5,n.visible=!e.visible}},pay(i){let t=gd(i),e=[-1,1].map(n=>{let s=dt(t,.451*n,0,0);for(let r=0;r<3;r++)bt(s,Zt,n*(.148-.039*r),.127-.088*r,0,.205-.039*r,.059,.047).rotation.z=n*(.39-.259*r);return Kt(s)});return({t:n,a:s})=>{let r=-1.663+1.52*ut(.124,.363,n)+1.859*ut(.484,.759,n);xe(t,r,1.12+.133*se(s*2),1.065,.827*Ae(n,.073,.197,.682,.791),-.13*se(s)),e.forEach((o,a)=>o.rotation.z=(a?1:-1)*.591*se(3*s))}},slick(i){for(let t=0;t<3;t++)for(let e of[-1,1])bt(i,Cs(t%2?2525439:16776691),e*(.926+.097*t),.216+.127*t,.35,.281-.04*t,.028,.027);return({a:t})=>{i.position.x=.21*se(t)}},box(i){let t=dt(i),e=new Gr(new qr(new Si(.928,.581,.827)),new nr({color:2591484,transparent:!0,opacity:.55}));return t.add(e),he(t,new He({color:7527423,transparent:!0,opacity:.31,depthWrite:!1}),0,.288,0,.931,.018,.829),({p:n})=>xe(t,.223,.292,.385,n)},light(i){let t=[-1,1].map(n=>{let s=dt(i);bt(s,Me,0,0,0,.185,.177,.115);for(let r=0;r<5;r++){let o=(r-2)*.084,a=.283-.032*r_(r-2);ce(s,Me,.043,[[o*.56,.036,.018],[o,.164,.013],[o*1.277,a,.022]]),bt(s,Cs([16725089,16764730,1374394,4755711,11364863][r]),o*1.277,a,.066,.065)}return Kt(s)}),e=Array.from({length:16},(n,s)=>bt(i,Cs(s%2?16724097:583159),0,0,0,.049));return({a:n,r:s,l:r})=>{t.forEach((o,a)=>{let l=a?s:r;xe(o,l.x,l.y,l.z+.106,1,.312*Oe(n+a))}),e.forEach((o,a)=>{let l=a%2?1:-1,c=(n-.054*a)*1.24+.58*l;xe(o,.567*l+.673*se(c),1.01+.626*Oe(c),.697,.059*(1-a*.053))})}},cheer(i){let t=[-1,1].map(e=>{let n=dt(i);for(let s=0;s<32;s++){let r=s*2.399,o=.372+.074*Oe(s*7),a=s%4===0?Zt:s%3===0?yn:e>0?Ze:As;ce(n,a,.043,[[0,0,0],[.23*se(r+.22),.23*Oe(r+.22),.066*se(s)],[o*se(r),o*Oe(r),.171*Oe(s)]])}return bt(n,e>0?Ze:As,0,0,0,.222),Kt(n)});return({l:e,r:n,a:s})=>t.forEach((r,o)=>{let a=o?n:e;xe(r,a.x,a.y,a.z+.126,1,s*(o?1:-1))})},freeze(i){for(let e of[-1,1])for(let n of[-1,1])he(i,Zt,e*.913,1.859+n*.984,.963,.337,.054,.049),he(i,Zt,e*1.052,1.859+n*.846,.963,.054,.328,.049);let t=[1,2,3].map(e=>dn(i,"0"+e,.424,.322,.952,.665,.913,"#fff","#d82045"));return({p:e})=>t.forEach((n,s)=>n.visible=Math.round(e)===s+1)},fairy(i){let t=[Sh(i),Sh(i)];return({l:e,r:n,a:s,p:r})=>t.forEach((o,a)=>{let l=a?n:e,c=a?1:-1;xe(o,l.x+c*.112,l.y+.148,l.z+.158,(.52+.066*se(s*2))*r,-.341*c)})},mic(i){let t=dt(i);me(t,new hn(.079,.052,.568,14),Me),bt(t,6911380,0,.373,0,.161,.17,.154),ue(t,Xt,.235,.044,.092),ue(t,Me,.373,.031,.161);for(let e of[-1,1])ue(t,Zt,.373+.063*e,.011,.149);return Kt(t),({t:e,r:n})=>{let s=Ke((e-.381)/.227),r=s*s,o=Ae(e,.606,.695,.704,.859);xe(t,je(n.x,1.056,s),je(n.y,.173,r)+.179*o,.849,1,.528+r*(Ut*1.5-.528)+.319*o)}},dj(i){let t=dt(i,0,.558,.873);he(t,Me,0,0,0,1.951,.246,.794),he(t,3691133,0,.139,0,1.954,.07,.801);for(let n=0;n<8;n++)he(t,[Mh,yn,Ii][n%3],-.213+n*.059,.198,.223,.046,.045,.113);for(let n of[-1,1])for(let s=0;s<4;s++)he(t,Cs(s<3?4321194:16726120),n*(.342+.127*s),0,.402,.094,.085,.027);dn(t,"DJ",.379,.255,0,.012,.414,"#fff"),Kt(t),t.rotation.x=.328;let e=[-1,1].map(n=>{let s=dt(t,n*.562,.189,0);return me(s,new hn(.326,.326,.047,36),Me),me(s,new hn(.141,.141,.062,36),n>0?Mh:Ii),he(s,Zt,.203,.029,0,.131,.017,.034),Kt(s)});return({a:n,p:s})=>e.forEach((r,o)=>r.rotation.y=(o?n*2:2.111*Oe(n))*(1-s))},limbo(i){for(let t of[-1,1])me(i,new hn(.041,.071,2.874),Zi,1.411*t,1.436,0),bt(i,Xt,1.411*t,2.882,0,.107);for(let t=-8;t<=8;t++)me(i,new hn(.055,.055,.178),t%2?Ze:Zt,t*.176,2.713,0).rotation.z=Ut/2;return Kt(i),()=>{}}},c_=new Set(["jegi","yut","slick","box","limbo"]);function _d(i,t,e){let n=new Map,s;return(r,o,a,l,c)=>{if(s&&(s.root.visible=!1),a<.015||!Object.prototype.hasOwnProperty.call(xd,r))return;if(!n.has(r)){let m=dt(c_.has(r)?e:i);n.set(r,{root:m,update:xd[r](m)})}s=n.get(r);let{root:h,update:u}=s;h.visible=!0,h.scale.setScalar(a);let[f,d]=t;r==="light"&&(f.glove.visible=d.glove.visible=!1),u({t:o,a:l,q:a,p:c,l:f.glove.position,r:d.glove.position})}}var Th=[[27,202,202,0,0,0],[29,182,226,19,-23,-3],[32,169,240,30,-32,-3],[35,160,251,36,-39,-3],[39,151,262,44,-47,-5],[46,139,272,51,-61,-7],[55,130,281,65,-72,-8],[65,124,288,76,-84,-8],[81,117,295,87,-99,-7],[98,113,300,89,-108,-6],[113,112,301,90,-112,-5],[130,113,299,88,-115,-6],[143,116,297,86,-114,-7],[155,118,294,82,-112,-8],[167,122,291,81,-108,-7],[180,126,286,82,-104,-6],[194,130,283,84,-98,-4],[205,134,280,85,-91,0],[218,138,276,84,-80,5],[231,143,271,83,-64,12],[244,149,266,82,-43,19],[253,153,261,80,-24,28],[262,158,255,78,-4,36],[270,166,247,77,17,45],[276,175,238,75,32,52],[281,186,227,71,40,56],[285,197,216,67,47,56],[287,206,207,59,55,57]],Zn=(i,t,e,n)=>Math.exp(-((i/e)**2+(t/n)**2));function h_(i,t){let e=Math.abs(i-206);return 18*Zn(i-206,t-210,13,10)+13*Zn(i-206,t-196,10,28)+7*Zn(e-14,t-213,8,7)-4*Zn(i-206,t-221,10,4)+4*Zn(e-34,t-145,25,9)-6*Zn(e-32,t-167,18,11)+3*Zn(e-46,t-190,18,18)+6*Zn(i-206,t-238,23,6)+4*Zn(i-206,t-247,21,5)+9*Zn(e-55,t-101,22,45)+5*Zn(e-32,t-59,25,28)}var Eh=[[112,103],[115,86],[118,78],[125,64],[133,54],[144,46],[155,40],[166,36],[178,33.8],[187,34.4],[196,35.7],[201,34.2],[209,31.7],[218,29.1],[228,28.8],[239,30.2],[249,33.1],[260,38.6],[270,46.7],[280,55.9],[289,67],[295,80],[300,99],[303,107]];function u_(i){let t=Eh.findIndex(([o])=>i<o);if(t<1)return 110;let[e,n]=Eh[t-1],[s,r]=Eh[t];return je(n,r,(i-e)/(s-e))}function f_(i,t){let e=[],n=[],s=[],r=[],o=[],c=(d,m)=>[(d-94)/224,1-(m-22)/272];for(let d=0;d<=192;d++){let m=je(27,287,d/192),x=0;for(;Th[x+1][0]<m;)x++;let g=Th[x],p=Th[x+1],[,T,y,_,R,w]=g.map((P,I)=>je(P,p[I],(m-g[0])/(p[0]-g[0])));for(let P=0;P<=112;P++){let I=Ht*(P/112-.5),S=Math.cos(I),M=Math.sin(I),D=Math.abs(M),v=je(T,y,(M+1)/2),A=ut(50,85,m)*ut(287,266,m),U=S<0,Y=U?w+(w-R)*S:w+(_-w)*Math.pow(S,.77)+h_(v,m)*ut(0,.5,S),O=v,X=m,H=ut(0,.22,-S),rt=169-60*S+5*Math.cos(v*.089);if(U){let J=.95*Math.sin(51*I+.026*m)+.77*Math.sin(29*I-.037*m),Rt=M<0?159:256;Y-=J*H*A*ut(rt,rt-13,m),O=je(v,Rt,H),X=je(m,220+15*ut(158,245,m),H)}let F=u_(v),Z=m+Math.max(0,F-m)*ut(101,72,m);U||(X=Z,m<114&&(X=Math.max(X,F+.86))),m<145&&Math.abs(S)<.18&&(O-=Math.sign(M)*ut(.18,.01,Math.abs(S))*2.1);let it=(v-206.4)*.00768,W=(287-Z)*.00657+.11,pt=Y*.0067;e.push(it,W,pt);let mt=Math.max(ut(49,30,m),ut(1,.51,S)*ut(95,47,m),ut(.36,0,S)*ut(rt+7,rt-9,m)),$=.014+.004*Math.cos(3*I)+.0028*Math.sin(45*I+m*.055)+.0017*Math.cos(107*I+.16*m);o.push(mt,$,ut(.085,-.18,S)*(.14+.38*ut(195,270,m))),n.push(...c(O,X));let q=m-167.4,gt=Math.abs(v-206.1)-32;if(!U&&Math.abs(gt)<24&&Math.abs(q)<18){let J=-Math.min(6,Math.abs(q)*.9)*Math.sign(q)*ut(21,13,Math.abs(gt))*ut(18,8,Math.abs(q));r.push([e.length-2,W,-J*.00657])}let xt=d*113+P;d&&P&&s.push(xt-112-2,xt,xt-112-1,xt-112-2,xt-1,xt)}}let u=vd(i,t,e,n,s,o).geometry.attributes.position;for(let d of[-1,1]){let m=[],x=[],g=[],p=d<0?125:289;for(let T=0;T<=20;T++)for(let y=0;y<=24;y++){let _=y/24*Ht,R=T/20*Ut,w=Math.cos(_)*10.9*Math.sin(R),P=-Math.cos(R)*27,I=p+w-d*P*.24,S=189+P;m.push((I-206)*.00768,(287-S)*.00657+.11,(Math.sin(_)*14*Math.sin(R)+2)*.0067),x.push(...c(Math.min(298.5,Math.max(114.9,I)),S));let M=T*25+y;T&&y&&g.push(M-26,M-25,M,M-26,M,M-1)}vd(i,t,m,x,g)}let f=0;return d=>{if(f!==d){for(let[m,x,g]of r)u.array[m]=x+g*d;u.needsUpdate=!0,f=d}}}function vd(i,t,e,n,s,r){let o=new He({map:t,side:Ye,toneMapped:!1});o.userData.portrait=!0,o.onBeforeCompile=l=>{l.vertexShader=`attribute vec3 hairTone; varying vec3 tone;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 tone=hairTone;`),l.fragmentShader=`varying vec3 tone;
`+l.fragmentShader.replace("#include <map_fragment>","diffuseColor *= texture2D(map, vMapUv, -0.72); diffuseColor.rgb = mix(diffuseColor.rgb * (1.0 - tone.z), vec3(tone.y, tone.y*.96, tone.y*1.12),tone.x);")};let a=mh(i,o,e,n,s);return a.geometry.setAttribute("hairTone",new le(r||new Array(e.length).fill(0),3)),a}function Md(i,t){let e=dt(i,0,1.286,.008);e.scale.set(.888,1.107,.969);let n=f_(e,t),s=dt(e,0,1.42,-.04);Fe(s,Me,[[0,1.07],[.02,1.085],[.057,1.042],[.065,.69],[.09,.729],[.145,.71],[.62,.541],[.654,.51],[.68,.48],[.69,.001]],64),ue(s,Xt,.108,.035,.742),ue(s,3162724,.19,.1,.712);for(let l of[-1,1]){ce(s,Me,.014,[[l*.8,0,0],[l*.805,-.55,.03],[l*.739,-1.04,.15],[l*.64,-1.35,.21]]);for(let c=0;c<6;c++)bt(s,c%2?Xt:13124406,l*(.78-c*.02),-.87-c*.081,.12+c*.02,.04)}Kt(s);let r=dt(e,0,.912,.575);for(let l of[-1,1]){let c=dt(r,l*.256,0,-.03);c.rotation.y=l*.24,bt(c,1118757,0,0,0,.203,.162,.029),Ne(c,Xt,0,0,.002,.2,.015).scale.y=.81,ce(c,5464962,.012,[[-.135,.044,.025],[-.09,.083,.028],[-.04,.11,.022]]),ce(c,Xt,.012,[[l*.2,.026,.005],[l*.25,.056,-.06],[l*.34,.051,-.43]])}ce(r,Xt,.016,[[-.072,.02,.008],[0,.045,.047],[.072,.02,.008]]),Kt(r);let o=dt(e);for(let l of[-1,1]){let c=dt(o,l*.46,1.55,-.09);c.rotation.z=-l*.35;let h=[[-.26,0],[0,.44],[.26,0]];yd(c,h,2433846,.12);let u=dt(c,0,.044,.127);u.scale.setScalar(.6),yd(u,h,16749222,.01)}Kt(o);let a=[null,s,r,o];return{root:e,close:n,wear(l){a.forEach((c,h)=>{c&&(c.visible=h===l)})}}}function yd(i,t,e,n){let s=new Vi(t.map(([o,a])=>new Et(o,a))),r=me(i,new us(s,{depth:n,bevelSize:.043,bevelThickness:.05,bevelSegments:5}),e);r.position.z=-.07}var Ah=[{name:"\uCCAD\uC5F0 \uD55C\uBCF5",coat:1597884,trim:1322596,sleeve:16774620,tie:13246518,pants:14806011},{name:"\uD64D\uB9E4 \uD55C\uBCF5",coat:12326193,trim:6819372,sleeve:16772551,tie:1523316,pants:16773343},{name:"\uBE44\uCDE8 \uD55C\uBCF5",coat:35459,trim:1066070,sleeve:16776421,tie:15355472,pants:14415599},{name:"\uBA74\uC811 \uC815\uC7A5",coat:1383211,trim:2172985,sleeve:1383211,tie:1382439,pants:1317159,suit:!0}];function d_({coat:i}){let t="#"+i.toString(16).padStart(6,"0"),e=Ai(768,384,(n,s,r)=>{n.fillStyle=t,n.fillRect(0,0,s,r);for(let o=0;o<9;o++)for(let a=0;a<16;a++){let l=(a+o%2*.5)*48,c=o*48;n.save(),n.translate(l,c),n.rotate(Ut/4),n.strokeStyle="rgba(209,224,251,.14)",n.lineWidth=1.1,n.strokeRect(-16,-16,32,32);for(let h=0;h<4;h++)n.rotate(Ut/2),n.beginPath(),n.arc(5,0,3.4,0,Ht),n.stroke();n.restore()}});return ws(16777215,{map:e,roughness:.57})}function On(i,t,e,n,s){let r=qn(i,t,n,s);return r.position.z=e,r}function p_(i,t){let e=d_(t);Fe(i,e,[[-.077,.001,.001],[-.07,.613,.396],[-.025,.632,.404],[.21,.578,.37],[.395,.538,.365],[.56,.512,.35],[.835,.554,.362],[1.12,.573,.358],[1.23,.553,.329],[1.325,.411,.297],[1.37,.276,.255],[1.372,.001,.001]],64,.012),ue(i,t.trim,-.002,.116,.64,.418);for(let o of[-.045,.034])ue(i,Xt,o,.014,.646,.423);ce(i,t.trim,.038,[[.282,1.27,.233],[-.067,.939,.365],[-.362,.713,.281],[-.49,.4,.151],[-.566,.027,.19]]),ue(i,t.trim,.405,.15,.558,.38);for(let o of[.34,.465])ue(i,Xt,o,.014,.562,.385);ue(i,t.trim,1.335,.119,.31,.282),ue(i,Zt,1.401,.057,.27,.24);for(let o of[1,-1]){let a=o<0?.04:0,l=dt(i,0,0,a);l.scale.x=o,On(l,t.trim,.322,[[-.36,1.29],[-.198,1.39],[.093,1.01],[0,.898]],.03),On(l,Zt,.356,[[-.312,1.32],[-.196,1.395],[.048,1.08],[-.029,1.018]],.017)}On(i,Zt,.327,[[-.195,1.362],[.19,1.362],[0,1.094]]);let n=dt(i,.21,.78,.4);On(n,t.tie,0,[[0,.03],[-.09,0],[-.24,-.52],[-.094,-.5]]),On(n,t.tie,.018,[[-.025,.03],[.083,.022],[.12,-.38],[.008,-.33]]),On(n,t.tie,.027,[[0,-.058],[-.05,.07],[-.245,.126],[-.286,.082],[-.263,-.021]]),bt(n,t.tie,-.01,.01,.069,.079,.074,.048),vn(n,0,.013,.119,.045,Xt,t.trim);let s=dt(i,-.293,.415,.336);s.rotation.y=-.32,ce(s,Xt,.011,[[0,0,0],[.034,-.095,.015],[.004,-.137,.025],[-.032,-.094,.02],[0,0,0]]),Ne(s,6347709,0,-.164,.04,.073,.023);for(let o=0;o<7;o++)ce(s,t.tie,.009,[[0,-.23,.05],[.006*(o-3),-.325,.084],[.017*(o-3),-.474,.09]]);bt(s,Xt,0,-.274,.07,.039,.046,.033),vn(s,0,0,.024,.065,Xt,16744802);for(let o=0;o<18;o++){let a=o*Ht/18,l=vn(i,Math.sin(a)*.611,.145,.394*Math.cos(a),.044,Xt,t.trim);l.rotation.y=a}let r=dt(i,0,.875,-.366);r.rotation.y=Ut,Ne(r,Xt,0,0,0,.248,.014),Ne(r,Xt,0,0,0,.208,.008),vn(r,0,0,.012,.159,Xt,t.trim)}function m_(i,t){Fe(i,t.coat,[[.003,.001,.001],[.01,.538,.379],[.075,.554,.368],[.41,.499,.322],[.97,.536,.334],[1.164,.588,.319],[1.252,.531,.296],[1.32,.287,.244],[1.331,.001,.001]]),On(i,16252159,.336,[[-.258,1.345],[.25,1.345],[0,.536]]),On(i,t.tie,.369,[[0,1.066],[-.108,1.202],[.116,1.202]]),On(i,t.tie,.368,[[0,1.107],[.088,.75],[0,.55],[-.084,.75]]);for(let e=0;e<3;e++){let n=.7+e*.12;ce(i,10396850,.008,[[-.052,n-.058,.397],[0,n,.397],[.05,n+.059,.397]])}for(let e of[-1,1]){let n=dt(i);n.scale.x=e,On(n,16579839,.37,[[0,1.22],[.221,1.364],[.219,1.135],[.158,1.054],[.091,1.2]]),On(n,t.trim,.36,[[.255,1.34],[.413,1.15],[.291,1.136],[.381,1.064],[0,.468]]),ce(i,t.trim,.017,[[e*.292,.31,.298],[e*.453,.324,.215]])}for(let e of[.162,.384])bt(i,Me,.013,e,.376,.04,.042,.019);On(i,Zt,.334,[[.287,.886],[.387,.936],[.42,.894]]),ce(i,t.trim,.024,[[.258,.872,.354],[.458,.89,.344]]),vn(i,-.289,1.111,.405,.042,Xt,t.trim)}function g_(i,t,e){let n=e.sleeve,s=e.suit?.173:.218;if(Fe(i,n,[[-.658,.01],[-.613,s*.9],[-.555,s],[-.334,s*.956],[-.184,s],[.016,s*1.06],[.105,s*.85],[.168,s*.56],[.19,.01]],30,.017),Fe(t,n,[[-.53,.001],[-.519,s*1.03],[-.391,s*1.09],[-.165,s*1.13],[0,s],[.09,s*.8],[.134,s*.43],[.144,.01]],30,.02),e.suit){ue(t,16185855,-.513,.081,.169);for(let r=0;r<3;r++)bt(t,2566214,0,-.387+.06*r,.178,.022)}else{bt(i,e.coat,0,.043,0,.244,.222,.247),ue(i,e.trim,-.054,.085,.242),ue(i,Xt,-.081,.017,.245),ue(i,e.coat,-.124,.076,.24),[e.trim,15419190,16760387,1939845,e.coat].forEach((o,a)=>ue(t,o,-.465+a*.058,.062,.247));for(let o of[-.49,-.203])ue(t,Xt,o,.012,.25)}}function x_(i,t,e,n){let s=n.suit?.224:.257;Fe(i,n.pants,[[-.596,.01],[-.55,s*.845],[-.488,s*.908],[-.341,s],[0,s*.98],[.11,.132],[.14,.001]],38,.026),Fe(t,n.pants,[[-.514,.01],[-.506,.186],[-.44,.183],[-.378,s*.88],[-.25,s],[-.116,s*.989],[0,s*.941],[.095,s*.899],[.172,s*.731],[.19,.001]],32,n.suit?.01:.046),n.suit||(ue(t,n.trim,-.451,.085,.195),ue(t,Xt,-.447,.014,.197)),e.scale.set(1.112,1,1.087);let r=n.suit?1447975:1253433;Fe(e,r,[[-.176,.001,.001,.07],[-.168,.181,.296,.072],[-.14,.218,.362,.072],[-.068,.225,.37,.084],[-.014,.206,.336,.069],[.048,.174,.214,-.02],[.075,.063,.113,-.023]],32),ue(e,n.suit?3354942:14861462,-.132,.036,.222,.368,.076),n.suit||(ce(e,15188872,.017,[[0,.059,.05],[0,.029,.24],[0,-.017,.374],[0,-.04,.44]]),bt(e,n.trim,0,-.025,.408,.058,.076,.06))}function __(i,t){bt(i,_n,0,-.066,0,.124,.139,.101);for(let e=0;e<4;e++){let n=(e-1.5)*.05;bt(i,_n,n,-.143+.008*Math.abs(e-1),.006,.041,.091-.01*Math.abs(e-1),.077)}bt(i,_n,-t*.108,-.062,.049,.059,.099,.06).rotation.z=-t*.51}function bd(i,t,e){let n=Ah[e],s=[];function r(a){let l=dt(a);return s.push(l),l}let o=r(i);n.suit?m_(o,n):p_(o,n);for(let{side:a,upper:l,lower:c,thigh:h,shin:u,foot:f,glove:d}of t)g_(r(l),r(c),n),x_(r(h),r(u),r(f),n),__(r(d),a);return s.forEach(Kt),s}var{sin:ne,cos:Ve,abs:Rs,max:Dl,min:v_,acos:zb,sqrt:y_}=Math,M_=nt(0,-1,0),Je=[{id:"bow",name:"\uAFB8\uBC85",sec:2.5,sample:.45,line:"\uC62C\uD574\uB3C4 \uC798 \uBD80\uD0C1\uB4DC\uB824\uC694!",fx:"flower"},{id:"sebae",name:"\uC138\uBC30",sec:4.7,sample:.44,line:"\uC0C8\uD574 \uBCF5 \uB9CE\uC774 \uBC1B\uC73C\uC138\uC694!",fx:"gold"},{id:"heart",name:"\uC190\uD558\uD2B8",sec:3.2,sample:.38,line:"\uC62C\uD574\uB3C4 \uB9CE\uC774 \uC88B\uC544\uD574\uC694!",fx:"heart"},..._h.slice(0,1),{id:"grand",name:"\uADF8\uB79C\uC808",sec:3.9,sample:.384,line:"\uC628\uBAB8\uC73C\uB85C \uB4DC\uB9BD\uB2C8\uB2E4!",fx:"star"},..._h.slice(1),{id:"dance",name:"\uB369\uC2E4\uB369\uC2E4",sec:4.5,sample:.45,line:"\uC5B4\uAE68\uAC00 \uC808\uB85C \uB4E4\uC369\uB4E4\uC369!",fx:"note"},{id:"wave",name:"\uC190\uC778\uC0AC",sec:3,sample:.42,line:"\uBC18\uAC00\uC6CC\uC694, 2027!",fx:"flower"},{id:"deep",name:"90\uB3C4 \uC778\uC0AC",sec:3.2,sample:.51,line:"\uB298 \uAC10\uC0AC\uD55C \uB9C8\uC74C\uC73C\uB85C",fx:"flower"},{id:"cat",name:"\uACE0\uC591\uC774",sec:3.4,sample:.38,line:"\uBCF5 \uB9CE\uC774 \uBC1B\uC73C\uB77C\uC639!",fx:"heart"},{id:"spin",name:"\uC778\uAC04 \uD33D\uC774",sec:3.5,sample:.5,line:"\uBE59\uAE00\uBE59\uAE00, \uBCF5\uC774 \uC628\uB2E4!",fx:"star"},{id:"disco",name:"\uB514\uC2A4\uCF54",sec:4.5,sample:.3,line:"\uC62C\uD574\uB294 \uB0B4\uAC00 \uC8FC\uC778\uACF5!",fx:"note"},{id:"kick",name:"\uD0DC\uAD8C\uB3C4",sec:2.8,sample:.52,line:"\uAC71\uC815\uC740 \uC800 \uBA40\uB9AC, \uC58D!",fx:"star"},{id:"rich",name:"\uB3C8\uBCBC\uB77D",sec:3.6,sample:.51,line:"\uD1B5\uC7A5\uC5D0 \uBCF5\uC774 \uC3DF\uC544\uC9C4\uB2E4!",fx:"coin"},{id:"robot",name:"\uB85C\uBD07 \uCDA4",sec:4.5,sample:.4,line:"\uD589\uBCF5 \uCDA9\uC804 \uC644\uB8CC!",fx:"note"},{id:"flip",name:"\uACF5\uC911\uC81C\uBE44",sec:2.4,sample:.51,line:"\uD798\uCC28\uAC8C \uCD9C\uBC1C\uD574\uC694!",fx:"star"},{id:"swing",name:"\uD48D\uCC28 \uB3CC\uB9AC\uAE30",sec:3.7,sample:.33,line:"\uD589\uC6B4\uC744 \uBAB0\uACE0 \uC654\uC5B4\uC694!",fx:"gold"},..._r,...xr],Ce=Object.fromEntries(Je.map(i=>[i.id,i]));function Ul(i,t,e,n){let s=e.clone().sub(t);i.position.copy(t),i.scale.y=s.length()/n,i.quaternion.setFromUnitVectors(M_,s.normalize())}function b_(i,t,e,n,s){let r=i.side,o=nt(.511*r,1.14,0),a=t.clone().sub(o),l=a.length();a.normalize();let c=v_(l,1.134+.694*s),h=(.562**2-.524**2+c*c)/(2*c),u=y_(Dl(0,.562**2-h**2)),f=t.copy(o).addScaledVector(a,c),d=e.addScaledVector(a,-a.dot(e)).normalize(),m=o.clone().addScaledVector(a,h).addScaledVector(d,u);s>0&&m.lerp(nt(-.979,1.932,.683),s),Ul(i.upper,o,m,.56),Ul(i.lower,m,f,.52),i.glove.position.copy(f),i.glove.quaternion.copy(i.lower.quaternion),i.glove.rotateX(n*1.18)}function Ch(i,t){let e=dt(i),n=dt(e),s=dt(n);Fe(s,_n,[[1.232,.202],[1.41,.2],[1.778,.216],[1.845,.152]]);let r=Md(s,t),o=r.root.scale.clone(),a=[-1,1].map(m=>({side:m,upper:dt(s),lower:dt(s),glove:dt(s),thigh:dt(n),shin:dt(n),foot:dt(n)})),l={},c=hd(s,a,e),h=_d(s,a,e),u=0;function f(m,x){l[m]??(l[m]=bd(s,a,m));for(let g in l)l[g].forEach(p=>p.visible=+g===m);u=x,r.wear(x)}f(0,0);function d(m,x,g=0,p=0){let T=Ce[m],y=x*(T?.sec||1),_=y*Ht,R=ut(0,.15,x)*ut(1,.84,x),w=ut(0,.39,x)*ut(1,.6,x),P=ne(g*2.27)*.012,I=0,S=0,M=0,D=.012,v=.003*ne(g*1.4),A=.01*ne(g*1.12),U=-.154+.007*ne(g*2.25+.3),Y=.005*ne(g*1.65)+p,O=.009*ne(g*1.92),X=0,H=0,rt=.094,F=.094,Z=0,it=0,W=0,pt=0,mt=.266,$=0,q=N=>nt(.108*N,.515+N*.045,.502-N*.069),gt=N=>nt(N,-.79,.016),xt=N=>nt(.72*N,.125,.175),J=R,Rt;switch(m){case"bow":case"deep":D+=(m==="deep"?1.46:.545)*w,U+=.255*w,pt=w,m==="deep"&&(q=xt);break;case"sebae":{W=ut(.06,.32,x)*ut(.94,.7,x);let N=ut(.245,.468,x)*ut(.754,.56,x);rt+=1.261*W,F+=1.184*W,M=-.54*W,D+=.13*W+1.03*N,U+=.19*W+.174*N;let tt=ut(0,.195,x)*ut(.4,.224,x)+ut(.65,.785,x)*ut(1,.795,x);q=ct=>nt(.104*ct,.521+.892*tt+.53*N+ct*.032,.558+.12*tt+.301*N-ct*.058),pt=N;break}case"wave":O=-.168*J,A=.085*J,v=.14*J,q=N=>N===1?nt(1.067+.21*ne(_*1.85),1.65+.127*Ve(_*1.85),.272):xt(N);break;case"heart":O=.2*J,A=-.08*J,S=.036*J*(1+ne(_*2)),Y-=.11*J,q=N=>nt(.141*N,1.095+.063*ne(_*2),.686),gt=N=>nt(N,-.645,.016);break;case"takeL":{let N=ne(_);I=.198*N*J,S=.365*Rs(N)*J,A=-.252*N*J,v=-.174*N*J,O=.131*N*J,q=tt=>tt<0?nt(-.518,2.526,.842):nt(.705,.476+.229*N,.298),gt=tt=>nt(1.3*tt,-.06,.27);break}case"six":{let N=ne(_*1.5);I=.097*J*N,A=-.093*J*N,O=.135*J*N,q=tt=>nt(.996*tt,.914+.418*N*tt,.506),gt=tt=>nt(.56*tt,-1,0),rt+=J*(.248+.164*Ve(_*3)),F=rt;break}case"huss":{let N=Ve(_);rt+=.55*J,F=rt,mt+=.181*J,I=.195*J*N,A=-.12*J*N,D+=.167*J,Y=.097*J*N,U+=.106*J,O=.075*J*ne(_),q=tt=>nt(tt*.969,.547+.291*tt*N,.578),gt=tt=>nt(tt,-.303,-.1);break}case"cuff":{let N=ut(.17,.31,x)*ut(.85,.665,x);v=.204*J*ne(_),U+=.151*J,I=.12*ne(_)*J,q=tt=>nt(tt*(.943-1.195*N),.766+.297*N+.068*ne(2*_),.704+tt*.158),gt=tt=>nt(tt,-.83,.021);break}case"balance":{let N=ne(_*.728)*J;A=.68*N,O=-.397*N,I=-.214*N,S=.142*Rs(N),q=tt=>nt(tt*1.404,1.12+N*.57*tt+.126*Ve(3*_),.207),gt=tt=>nt(tt,-1,.35);break}case"dance":it=J*ne(_),I=.253*it,A=-.31*it,v=.484*it,O=.196*J*Ve(_),rt+=J*(.51+.31*ne(_*2)),S=.276*Rs(it),F=rt,q=N=>nt(N*(1.28+.19*ne(_*N)),1.1+.699*Ve(_+.77*N),.205),gt=N=>nt(N,-.75,.35);break;case"grand":{let N=ut(.054,.365,x)*ut(.964,.708,x),tt=ne(2*_)*w;H=Ut*N,S=(2.088+(u===1?.352:u===3?.204:0))*N+1.31*ne(Ut*N),U+=.28*J,A=.041*tt,mt+=(.47+.31*ne(2*_))*w,F+=(.465+.29*Ve(2*_))*w,X=Ht*ut(.407,.671,x),S+=N*(.072+.514*(Ve(.094)-Ve(F))),q=ct=>nt(ct*1.13,1.733+.16*tt*ct,.201);break}case"cat":O=J*.241*ne(_),A=J*.12*ne(_-.6),$=J,q=N=>nt(.386*N,1.156+.16*Ve(_*1.5+N*1.56),.658),gt=N=>nt(N*.46,-1,.01);break;case"spin":X=4*Ht*ut(.124,.864,x),S=.38*J*Rs(ne(_)),U-=.116*J,A=.216*J*ne(_),it=J*Ve(2*_),mt+=.244*J,q=N=>nt(1.592*N,1.12,.075);break;case"disco":A=.154*J*ne(_),O=-.18*J*Ve(_),v=-.276*J*Ve(_),mt+=J*.135,q=N=>N===1?nt(1.087+.163*Ve(_*2),1.49+.55*ne(_*2),.27):nt(-.49,.491,.336),gt=N=>nt(N,-.1,.06);break;case"kick":Z=ut(.22,.377,x)*ut(.766,.58,x),A=.356*Z,I=-.14*Z,Y-=.214*Z,v=.6*Z,q=N=>nt(.485*N,.94+.165*N,.6);break;case"rich":S=J*.305*Rs(ne(_)),U-=J*.16,q=N=>nt(1.05*N,1.708+.22*ne(_*2),.31);break;case"robot":{let N=2*Ke((ne(_)+.22)*2.27)-1;A=.149*N*J,Y=-.308*N*J,I=J*N*.135,q=tt=>nt(tt*1.063,1.132+tt*N*.539,.08),gt=tt=>nt(tt,0,0);break}case"flip":{let N=ut(.215,.728,x);H=-Ht*N,S=1.312*ne(N*Ut),rt+=J*(.62+.5*ne(N*Ut)),F=rt,q=tt=>nt(1.13*tt,1.435,.14),U+=J*.227;break}case"swing":v=.46*ne(_*2)*J,A=.36*ne(_*2)*J,Y=.264*Ve(_)*J,it=J*Ve(_),S=.208*Rs(it),I=.197*it,q=N=>nt(N*(.995+.45*Ve(_*1.5*N)),1.1+.958*ne(_*1.5*N),.45);break;default:T?.genre?(Rt=T.stunt?dd(m,x,J,_,u):md(m,x,J,_),{dx:I,dy:S,dz:M,rx:D,ry:v,rz:A,hx:U,hy:Y,hz:O,turn:X,thighA:F,shinA:rt,step:it,spread:mt,closed:pt,hand:q,pole:gt}=Rt,Y+=p):J=0}let re=.177+.49*Ve(rt)+.514*Ve(F),L=T?.stunt?Rt:null,lt=L?.scale??1,ot=L?.elastic??1;e.rotation.y=X,e.scale.setScalar(lt),e.position.set(L?.x||0,S,L?.z||0),L?(n.rotation.set(L.pitch,0,L.roll,"ZXY"),n.position.set(0,re+1.03+P,0).sub(nt(0,1.03,0).applyQuaternion(n.quaternion))):(e.position.y=0,n.position.set(I+(m==="grand"?(u===1?1.12:.936)*ne(H):0),re+S+P,M),n.rotation.set(m==="grand"?0:H,0,m==="grand"?H:0)),s.scale.set(1/Math.sqrt(ot),ot,1),r.root.scale.copy(o).divide(s.scale).multiplyScalar(L?.heads??1),s.rotation.set(D,v,A,"YXZ"),r.root.rotation.set(U,Y,O,"YXZ");let st=(g+1.31)%4.44;r.close(Dl(pt,(T?.genre?.23:1)*(1-ut(0,.105,Rs(st-.18))))),r.wear($>.4?3:J>.51&&Rt?.wear!=null?Rt.wear:u);for(let N of a){let tt=N.side,ct=Z*(tt===1?1:0),St=nt(.256*tt,0,0),Gt=nt(tt*(.247+mt)*.5-I*.46,-.514*Ve(F),.514*ne(F)),Vt=nt(mt*tt-I,-re+.177-P,.514*ne(F)-.49*ne(rt));ct>0&&(Gt.lerp(nt(.661,.173,.332),ct),Vt.lerp(nt(1.061,.374,.553),ct));let C=0;if(m==="takeL"||m==="balance"){let K=ne(_*(m==="takeL"?1:.728)),at=J*Dl(0,tt*K),et=m==="takeL";Gt.lerp(nt(tt*(et?.561:.629),et?.115:-.151,.449),at),Vt.lerp(nt(tt*(et?.911:1.201),et?-.075:-.21,et?.855:.526),at),C=at}Rt?.leg&&(C=J*(Rt.leg(tt,Gt,Vt)||0));let b=Dl(0,-tt*it);Vt.y+=b*.163,Vt.z+=.18*b,Gt.z+=.128*b,Ul(N.thigh,St,Gt,.51),Ul(N.shin,Gt,Vt,.49),N.foot.position.copy(Vt),N.foot.rotation.set(W*1.23-.45*ct-.449*C,.155*tt,.535*ct+tt*.245*C);let z=nt(.108*tt,.515+tt*.045,.502-tt*.069);b_(N,z.lerp(q(tt),J),gt(tt),$,m==="takeL"&&tt===-1?J:0)}return c(m,x,J,y,I,S),h(m,x,J,_,Rt?.prop),{dy:S,kneel:W,dx:L?.x??I,pitch:H,q:J,stunt:L,id:m,t:x,a:_,center:S+lt*(re+1.03+P)}}return{pose:d,dress:f,rotor:e,head:r.root}}function S_(i){let t=dt(i);Fe(t,15398143,[[-.22,.001],[-.208,1.411],[-.185,1.51],[-.098,1.548],[-.045,1.535],[-.024,1.49],[-.016,1.425],[-.013,.001]],88);let e=Ne(t,16775649,0,-.036,0,1.514,.031);e.rotation.x=Ut/2;for(let r of[-.164,-.065])ue(t,Xt,r,.024,1.556);ue(t,11804972,-.111,.084,1.555);for(let r=0;r<64;r++){let o=r*Ht/64;bt(t,r%2?Xt:Zt,1.555*Math.sin(o),-.115,1.555*Math.cos(o),.018)}Kt(t),Ci(i,0,-.212,-.023,4.42,4.42,.56,3694756),Ci(i,-.13,-.208,.016,3.98,3.96,.48,5270693);let n=Ci(i,0,-.008,0,2.48,1.92,.39),s=[-1,1].map(r=>Ci(i,r*.28,-.005,.096,.758,1.044,.78,2176848));return({dy:r,kneel:o,dx:a,pitch:l,stunt:c})=>{n.position.x=a,n.material.opacity=.4-.16*Ke(r);for(let h of s)h.material.opacity=.71*(1-Ke(Math.abs(l)*3+r+2*o+(c?.air||0)))}}async function Sd(i){let t=await new ro().loadAsync("assets/head-uv.webp");t.colorSpace=qe,t.anisotropy=4;let e=new Il({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});e.setClearColor(0,0);let n=new Hr,s=new ps(-4,4,4,-4,.01,60),r=new ao(16774639,15722239,1.57),o=new ms(16773599,1.86),a=new ms(16769207,2.1),l=new ms(12573951,.641);o.position.set(3.8,6.5,4.75),a.position.set(3,3,-5),l.position.set(-5,2,3),n.add(r,o,a,l);let c=dt(n),h=dt(c),u=S_(h),f=dt(n);f.scale.set(1.065,1,1.018);let d=Ch(f,t),m=ld(c),x=ad(f),g=[];function p(W,pt,mt,$=0,q=D,gt=M){let xt=d.pose(W,pt,mt,$);if(x(xt),W==="trio"&&!g.length)for(let J of[-1,1]){let Rt=dt(f);g.push({s:J,root:Rt,rig:Ch(Rt,Y||t)})}for(let J of g){let Rt=W==="trio"?xt.stunt.fx.flight:0;J.root.visible=Rt>.001,J.root.visible&&(J.root.scale.setScalar(.677*Rt),J.root.position.set(J.s*1.685*Rt,.05,-.547),J.root.rotation.y=-J.s*.23,J.rig.dress(q,gt),J.rig.pose("trio",pt+J.s*.034*Rt,mt,$))}return xt}let T={yaw:0,elev:.142,scale:1,targetYaw:0,targetElev:.142,targetScale:1},y=1,_=1,R=150,w=0,P=1,I=1,S=0,M=0,D=0;function v(W,pt,mt=window.devicePixelRatio||1,$=R,q=w){R=$,w=q,y=W,_=pt,P=Math.min(mt,2,2080/Math.max(y,_)),e.setSize(Math.round(y*P),Math.round(_*P),!1)}function A(W,pt,mt,$,q=y/_){let gt=(mt-.5)*$/pt;s.top=.5*$/pt,s.bottom=-s.top,s.right=q*s.top,s.left=-s.right;let xt=nt(0,gt/Math.cos(W),0);s.position.copy(xt).add(nt(0,Math.sin(W)*16,Math.cos(W)*16)),s.lookAt(xt),s.updateProjectionMatrix()}function U(W,pt,mt,$,q=0){let gt=1-Math.exp(-13*$);for(let[z,K]of[["yaw","targetYaw"],["elev","targetElev"],["scale","targetScale"]])T[z]=je(T[z],T[K],gt);f.rotation.y=T.yaw;let xt=p(W,pt,mt,q);u(xt);let J=_<=540,Rt=_-R-(xt.stunt?w*xt.q:0)-(J?9:y<=700?17:21),re=J?44:Math.min(Math.max(_*.18,y<701?137:113),153),L=4.48+(M===1?.383:M===3?.218:0),lt=xt.q;L+=(Ce[W]?.extra||0)*lt,(W==="flip"||W==="grand")&&(L+=.6*lt),(W==="rich"||W==="takeL")&&(L+=.367*lt),W==="lens"&&M===1&&(L+=.471*lt),W==="sebae"&&(L-=.36*xt.kneel);let ot=(Rt-re)/(L+.424),N=W==="grand"||W==="flip"?Math.pow(Math.abs(Math.sin(xt.pitch)),.84):0,tt=3.64+lt*((Ce[W]?.width||4)-3.64)+N*(1.65+(M===1?.56:M===3?.32:0));I=Math.max(.01,Math.min(ot,y/tt)),S=Rt-.424*I-Math.max(0,ot-I)*(L+.424)*.49;let ct=Math.max(1.82,y/(I*2));h.scale.x=Math.min(1,.609+(ct-1.82)*.424);let St=(S+(T.scale-1)*I*2.44)/_;A(T.elev,T.scale,St,_/I);let Gt=T.scale<1.45;m.left.visible=m.right.visible=Gt;let{size:Vt}=m.tick(mt,ct,T.scale,Ce[W]?.fx==="note"||["dance","disco","takeL","huss","six","ie","cheer"].includes(W),xt);e.render(n,s);function C(z,K){let at=z.position.clone();return at.y+=K*Vt,at.project(s),{x:y*(at.x+1)/2,y:_*(1-at.y)/2,r:Gt&&!xt.stunt?Vt*I*T.scale*.66:0}}let b=[];if(xt.stunt){let z=K=>{let at=nt(0,.806,.212).applyMatrix4(K.matrixWorld).project(s),et=nt().setFromMatrixScale(K.matrixWorld);b.push({x:y*(at.x+1)/2,y:_*(1-at.y)/2,r:I*T.scale*.804*et.y})};z(d.head);for(let K of g)K.root.visible&&z(K.rig.head)}return{faces:b,lamb:C(m.left,.66),bag:C(m.right,.544),w:y,h:_,x:y*.5,y:St*_,unit:I*T.scale,base:S,top:S-L*I,zoom:T.scale}}let Y=null,O=0;function X(W){let pt=++O;return Y&&(Y.dispose(),Y.image.width=1,Y=null),W&&(Y=new cs(W),Y.colorSpace=qe,Y.anisotropy=4),f.traverse(mt=>{mt.isMesh&&mt.material.userData.portrait&&(mt.material.map=Y||t)}),pt}async function H(W){let pt=document.createElement("canvas");pt.width=800,pt.height=160*Math.ceil((Je.length+8)/5);let mt=pt.getContext("2d"),$=Je.map(q=>[q.id,0,0]).concat([0,1,2,3].map(q=>["",q,0]),[0,1,2,3].map(q=>["",0,q]));for(let q=0;q<$.length;q++){if(W!==O)return null;rt(...$[q],mt,q),(q%4===3||q===$.length-1)&&(c.visible=!0,d.dress(D,M),v(y,_,P),await new Promise(gt=>requestAnimationFrame(gt)))}return W===O?pt.toDataURL("image/webp",.9):null}function rt(W,pt=D,mt=M,$,q){e.setSize(196,196,!1),c.visible=!1,f.rotation.y=W==="sebae"?-.84:W==="bow"?-.49:W==="deep"?-.88:-.154,d.dress(pt,mt);let xt=Ce[W],J=p(W,xt?.sample||0,.023,0,pt,mt),Rt=W==="sebae"||W==="deep";if(A(Rt?.209:.092,1,Rt?.775:W==="flip"?.91:.954,Rt?3.55:W==="bow"?4.51:W==="flip"?5.36:mt===1?5.18:4.88+(Ce[W]?.extra||0),1),Rt&&(s.position.x-=W==="sebae"?.698:.96),W==="flip"&&A(.12,1,.686,5.18,1),W==="grand"&&A(.097,1,.942,5.23,1),W==="takeL"&&A(.108,1,.971,5.187,1),xt?.stunt){let L=W==="ball"?3.54:W==="launch"?5.815:W==="mill"?4.86:W==="trio"?6.04:W==="ram"?6.72:W==="lens"?6.61:W==="top"?5.56:5.24+xt.extra*.943,lt=W==="ball"?J.center:W==="mill"?1.83:W==="trio"?2.325:W==="top"?2.43:W==="ram"?3:L*.51;A(W==="mill"?.395:.093,1,.5+lt/L,L,1),W==="ball"&&(s.position.x+=J.stunt.x*f.scale.x)}if(e.render(n,s),$){$.drawImage(i,q%5*160,Math.floor(q/5)*160,160,160);return}let re=i.toDataURL();return c.visible=!0,d.dress(D,M),v(y,_,P),re}function F(W,pt,mt,$=4/5){let gt=Math.round(1080/$);e.setSize(1080,gt,!1),f.rotation.y=T.yaw,h.scale.x=1;let xt=p(W,pt,mt);u(xt);let J=(M===1?.35:M===3?.2:0)+(W==="flip"||W==="grand"?.69:Ce[W]?.extra||0)*xt.q;A(T.elev,Math.min(1.035,Math.max(.92,T.scale)),.824+(Math.min(1.035,Math.max(.92,T.scale))-1)*.265,7.92+J,$),m.left.visible=m.right.visible=!0,m.tick(mt,2.81,1,!1,xt),e.render(n,s);let Rt=document.createElement("canvas");return Rt.width=1080,Rt.height=gt,Rt.getContext("2d").drawImage(i,0,0),v(y,_,P),Rt}function Z(W,pt){D=W,M=pt,d.dress(W,pt)}function it(W){r.color.setHex(W?13360383:16775407),o.color.setHex(W?16769483:16773599),a.color.setHex(W?10399231:16769207),a.intensity=W?3.45:2.1}return{useFace:X,portraits:H,tap:m.tap,resize:v,draw:U,view:T,preview:rt,dress:Z,night:it,photograph:F,reset(){T.targetElev=.142,T.targetScale=1,T.targetYaw=Math.round(T.yaw/Ht)*Ht}}}var{sin:Is,cos:w_,abs:T_,floor:E_}=Math,Jn=i=>{let t=Is(i*3642.38+12.3)*4358;return t-E_(t)};function vr(i,t,e,n,s){i.save(),i.translate(t,e),i.fillStyle=s,i.beginPath(),i.moveTo(0,-n);for(let r=0;r<4;r++)i.quadraticCurveTo(n*.12,-n*.12,n,0),i.rotate(Math.PI/2);i.closePath(),i.fill(),i.restore()}function Rh(i,t,e,n,s=0){i.save(),i.translate(t,e),i.rotate(s),i.scale(n,n);let r=i.createLinearGradient(0,-.7,0,.8);r.addColorStop(0,"#ff7990"),r.addColorStop(.65,"#ff3556"),r.addColorStop(1,"#dc1541"),i.fillStyle=r,i.beginPath(),i.moveTo(0,-.425),i.bezierCurveTo(-.39,-1.21,-1.24,-.676,-.898,.033),i.quadraticCurveTo(-.7,.43,0,.937),i.quadraticCurveTo(.7,.43,.898,.033),i.bezierCurveTo(1.24,-.676,.39,-1.21,0,-.425),i.fill(),i.fillStyle="#ffffffaa",i.beginPath(),i.ellipse(-.555,-.452,.156,.075,-.81,0,Ht),i.fill(),i.restore()}function A_(i,t,e,n,s){i.save(),i.translate(t,e),i.scale(.53+.47*T_(w_(s)),1),i.fillStyle="#ffbc25",i.strokeStyle="#e48712",i.lineWidth=n*.135,i.beginPath(),i.arc(0,0,n,0,Ht),i.fill(),i.stroke(),i.fillStyle="#fff3b1",i.font="900 "+n*1.18+"px Arial",i.textAlign="center",i.textBaseline="middle",i.fillText("\u20A9",0,1),i.restore()}var wd=["#eb405b","#387aff","#ffb310","#7742cf","#009c94"];function C_(i,t,e,n,s=1){i.save();for(let r=1;r<89*s;r++){let o=Jn(r+120),a=(t*Jn(r)+Is(n*.65+r)*18+t)%t,l=(n*(.024+.07*o)+Jn(r+76))%1*e,c=(.7+o*o*2.4)*Math.max(.78,e/920);i.globalAlpha=.34+.48*Jn(r+13),r%9===0?vr(i,a,l,c*2.45,"white"):(i.fillStyle="#fff",i.beginPath(),i.arc(a,l,c,0,Ht),i.fill())}i.restore()}function Nl(i,t,e,n,s,r,o){let{x:a,y:l,w:c,h,unit:u,bag:f,lamb:d}=t;i.clearRect(0,0,c,h);let m=o?10.45:e;if(C_(i,c,h,m,Math.min(c/840,1.23)),f&&f.r>0)for(let p=0;p<3;p++){let T=1.39+Is(m*3.28+p*2.25);vr(i,f.x+f.r*[.928,-.837,.693][p],f.y-f.r*[.563,.945,1.11][p],T*f.r*.073,"#ffb32e"),vr(i,f.x+f.r*[.928,-.837,.693][p],f.y-f.r*[.563,.945,1.11][p],T*f.r*.052,"#fffbd6")}let x=Ce[n],g=s*(x?.sec||1);if(x&&!o){let p=x.fx,T=ut(0,.17,s)*ut(1,.85,s);i.save(),i.globalAlpha=T;for(let y=0;y<20;y++){let _=(g*.66+Jn(y)*1.64)%1,R=u*(.04+.088*Jn(y+34))*Math.sin(_*Math.PI),w=a+(y%2?1:-1)*u*(.87+Jn(y+32)*.661+_*.58),P=l-u*(.821+Jn(y+44)*2+_*1.427);if(x.stunt&&t.faces){let I=1;for(let S of t.faces){let M=Math.hypot(w-S.x,P-S.y);I=Math.min(I,ut(S.r+R*.25,S.r+R*3.6,M))}if(!I)continue;i.globalAlpha=T*I}if(p==="heart")Rh(i,w,P,R*1.3,Is(y+g*3)*.4);else if(p==="letter"&&y%3===0)i.save(),i.translate(w,P),i.rotate(.43*Is(y+4*m)),i.font="1000 "+R*3.1+"px Arial",i.lineWidth=3,i.strokeStyle="#fff",i.fillStyle=y%2?"#2672ff":"#f9423c",i.strokeText("L",0,0),i.fillText("L",0,0),i.restore();else if(p==="police")vr(i,w,P,R*1.7,y%2?"#2988ff":"#ff3933");else if(p==="note")i.save(),i.fillStyle=wd[y%5],i.translate(w,P),i.rotate(.266*Is(m*5+y)),i.font="900 "+R*3.45+"px Arial",i.fillText(y%2?"\u266B":"\u266A",0,0),i.restore();else if(p==="coin")A_(i,a+(Jn(y+76)-.5)*Math.min(c,u*7),l+u*(-5+5.153*_),R*1.318,g*5+y);else if(p==="flower"||p==="gold"){i.save(),i.translate(w,P),i.rotate(_*Ht),i.fillStyle=p==="flower"?"#ff8294":"#f8ae17";for(let I=0;I<5;I++)i.rotate(Ht/5),i.beginPath(),i.ellipse(0,R*.77,R*.439,R*.624,0,0,Ht),i.fill();i.fillStyle="#fff7bc",i.beginPath(),i.arc(0,0,.39*R,0,Ht),i.fill(),i.restore()}else vr(i,w,P,R*1.82,y%3?"#ffbd25":"#fff")}n==="heart"&&Rh(i,a+.093*u,l-2.19*u,u*(.246+.038*Is(g*12)),-.064),i.restore()}if(r&&e-r.start<1.92){let p=(e-r.start)/1.92;i.save(),i.globalAlpha=1-ut(.48,.885,p);for(let T=0;T<42;T++){let y=r.x+(Jn(125+T)-.5)*p*u*6.4,_=r.y+u*(p*p*6.08-p*(3+Jn(12+T)*5.48));T%4===0?vr(i,y,_,u*.094,"#ffb021"):r.type==="love"?Rh(i,y,_,u*.097,T*.53):(i.save(),i.translate(y,_),i.rotate(8*p+T),i.fillStyle=wd[T%5],i.fillRect(-u*.046,-u*.026,u*.092,u*.056),i.restore())}i.restore()}}var Ih={},R_=i=>{let t=i?"assets/night-p.webp":"assets/snow-p.webp";if(!Ih[t]){let e=new Image;e.src=t,Ih[t]=e.decode().then(()=>e)}return Ih[t]};function I_(i,t){let e=[...i];if(e.length<=t)return[i];let n=[];for(;e.length;){let s=t;if(e.length>t){let r=e.lastIndexOf(" ",t);r>t*.62&&(s=r)}n.push(e.splice(0,s).join("").trim()),e[0]===" "&&e.shift()}return n}function Td(i,t,e,n,s){i.font=n+"px Jua, sans-serif",i.textAlign="center",i.textBaseline="middle";let r=i.measureText(t).width;r>927&&(n*=927/r,i.font=n+"px Jua, sans-serif"),i.lineWidth=n*.129,i.lineJoin="round",i.strokeStyle=s?"#16245c":"#fff",i.strokeText(t,540,e),i.fillStyle=s?"#fff8e9":"#163969",i.fillText(t,540,e)}function Ed(i,t,e,n){i.save(),i.translate(t,e),i.fillStyle="#fc5447";for(let s=0;s<5;s++)i.rotate(Math.PI*2/5),i.beginPath(),i.ellipse(0,n*.67,n*.493,n*.558,0,0,Math.PI*2),i.fill();i.fillStyle="#ffdc77",i.beginPath(),i.arc(0,0,.33*n,0,Math.PI*2),i.fill(),i.restore()}function Ad(i,t,e,n,s,r,o="\uC6A9\uD6C8"){let a=i.getContext("2d"),l=document.createElement("canvas");l.width=1080,l.height=1350;let c=Promise.all([R_(e),document.fonts.ready]);return async h=>{let[u]=await c;a.drawImage(u,0,0,1080,1350),a.drawImage(t,0,0,1080,1350);let f=l.getContext("2d");Nl(f,{x:540,y:1112,h:1350,w:1080,unit:175},n,s,r,null,!1),a.drawImage(l,0,0),a.save(),a.lineWidth=4,a.strokeStyle="rgba(255,255,255,.73)",a.beginPath(),a.roundRect(30,30,1020,1290,43),a.stroke(),a.textBaseline="middle",a.textAlign="center",a.fillStyle=e?"#ffda89":"#fffae7",a.font="bold 65px Arial",a.lineWidth=6,a.lineJoin="round",a.strokeStyle=e?"#46346a":"#e84d32",a.strokeText("2027",540,106),a.fillText("2027",540,106),Ed(a,420,104,17),Ed(a,660,104,17);let d=I_(h,17),m=d.length===1?86:d.length===2?63:48;d.forEach((x,g)=>Td(a,x,221+(g-(d.length-1)/2)*m*1.12,m,e)),Td(a,o?o+" \uB4DC\uB9BC":"\uD589\uBCF5\uD55C 2027\uB144",1251,43,e),a.restore()}}var ft=i=>document.querySelector(i),Ls=i=>[...document.querySelectorAll(i)],Kn=(i,t)=>{i.innerHTML=t},Fl=(i,t,e)=>Math.max(t,Math.min(e,i)),De={stage:ft("#stage"),canvas:ft("#snow"),dlg:ft("#panel"),content:ft("#content"),music:ft("#song"),loading:ft("#loading")},Nh=matchMedia("(prefers-reduced-motion:reduce)").matches,P_=matchMedia("(pointer: coarse)").matches,Ud=De.canvas.getContext("2d"),Mn,Bn,Pn,li=0,Mo=0,Oh,Qe="",Bl=0,$n=0,Ji=[],ai=[],Ps=!1,So=!1,yr=1,vo=0,yo=0,Bh=!1,kl=0,Cd,Nd=1/0,Fh="",bo="\uC0C8\uD574 \uBCF5 \uB9CE\uC774 \uBC1B\uC73C\uC138\uC694!",rn=!1,on={active:!1,name:""},Ph=0;function Rd(i,t=""){let e=++Ph;on.active=!!i,on.name=t,Hh();let n=on.active?t?t+"\uC758":"\uB098\uC758":"\uC6A9\uD6C8\uC774\uC758";ft("#host").textContent=n,ft("#host").style.fontSize=n.length>5?".405em":".56em",ft(".logo").setAttribute("aria-label",n+" 2027 \uC0C8\uD574\uC778\uC0AC"),ft("#face span").textContent=on.active?"\uC5BC\uAD74 \uBCC0\uACBD":"\uB0B4 \uC5BC\uAD74",ft("#face").classList.toggle("selected",on.active),ft(".camera span").textContent=on.active?"\uC0AC\uC9C4 \uCC0D\uAE30":"\uC0AC\uC9C4 \xB7 \uC601\uC0C1",ft("#take").setAttribute("aria-label",on.active?"\uC0AC\uC9C4 \uCC0D\uAE30":"\uC0AC\uC9C4\uACFC \uC601\uC0C1"),ft("#take").title=on.active?"\uB098\uB9CC\uC758 \uC5F0\uD558\uC7A5":"\uC5F0\uD558\uC7A5 \uB9CC\uB4E4\uAE30\uC640 \uC778\uC0AC \uC601\uC0C1",ft("#stage").setAttribute("aria-label",(on.active?"\uB0B4":"\uC6A9\uD6C8\uC774")+" 3D \uCE90\uB9AD\uD130. \uB4DC\uB798\uADF8\uB098 \uBC29\uD5A5\uD0A4\uB85C \uB3CC\uB9AC\uACE0 \uD720\uC774\uB098 \uB450 \uC190\uAC00\uB77D\uC73C\uB85C \uD655\uB300\uD558\uC138\uC694."),document.body.classList.toggle("guest",on.active),document.body.style.removeProperty("--my-poses"),bo=zl;let s=Mn.useFace(i);i?(document.body.classList.add("fitting"),Mn.portraits(s).then(r=>{!r||e!==Ph||(document.body.style.setProperty("--my-poses",'url("'+r+'")'),document.body.classList.remove("fitting"))}).catch(()=>{e===Ph&&document.body.classList.remove("fitting")}),Ds(t?t+"\uC758 \uC0C8\uD574 \uC778\uC0AC!":"\uB098\uC758 \uC0C8\uD574 \uC778\uC0AC!",2.5)):(document.body.classList.remove("fitting"),zh("\uB0B4 \uC0AC\uC9C4\uACFC \uC774\uB984\uC744 \uC9C0\uC6E0\uC5B4\uC694."))}var zl="\uC0C8\uD574 \uBCF5 \uB9CE\uC774 \uBC1B\uC73C\uC138\uC694!",Pi=new Set;try{for(let i of JSON.parse(localStorage.getItem("yh-2027-moves")||"[]"))Ce[i]&&Pi.add(i)}catch{}jh();ft("#bubble").appendChild(ft("#player"));var ci=Qh(De.music,zh),Fd=Math.ceil((Je.length+8)/5);document.body.style.setProperty("--sheet-height",Fd*100+"%");var kh=i=>'<i aria-hidden="true" class="mini" style="--sx:'+i%5*25+"%;--sy:"+Math.floor(i/5)*100/(Fd-1)+'%"></i>';function Od(i,t,e=""){return'<button data-action="'+i.id+'" aria-label="'+i.name+'">'+kh(t)+"<span>"+i.name+"</span>"+e+"</button>"}ft("#more").insertAdjacentHTML("beforebegin",Je.slice(0,5).map((i,t)=>Od(i,t)).join(""));var wo=document.createElement("b");wo.id="new-count";wo.setAttribute("aria-hidden","true");ft("#more").append(wo);function Bd(){let i=Je.filter(t=>t.genre&&!Pi.has(t.id)).length;wo.hidden=!i,wo.textContent="+"+i,ft("#more").setAttribute("aria-label",i?"\uB354\uBCF4\uAE30, \uC0C8 \uB3D9\uC791 "+i+"\uAC1C \uB0A8\uC74C":"\uB354\uBCF4\uAE30")}Bd();P_&&Kn(ft("#zoomText"),Be("zoom")+"\uB450 \uC190\uAC00\uB77D\uC73C\uB85C \uD655\uB300");function zh(i){let t=ft("#notice");t.textContent=i,t.hidden=!1,clearTimeout(Cd),Cd=setTimeout(()=>{t.hidden=!0},2300)}function Ds(i=zl,t=1/0){if(Nd=li+t,Fh===i)return;Fh=i;let e=ft("#words");i===zl?Kn(e,"\uC0C8\uD574 <b>\uBCF5</b> \uB9CE\uC774 \uBC1B\uC73C\uC138\uC694!"):e.textContent=i,e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop")}function Lh(){let{width:i,height:t}=ft("#app").getBoundingClientRect(),e=t-ft(".dock").getBoundingClientRect().top;ft("#app").style.setProperty("--dock-edge",e+"px");let n=parseFloat(getComputedStyle(ft("#app")).getPropertyValue("--stunt-bar"))||0;Mn.resize(i,t,devicePixelRatio||1,e,n);let s=Math.min(2,devicePixelRatio||1);De.canvas.width=i*s,De.canvas.height=t*s,Ud.setTransform(s,0,0,s,0,0)}function kd(i){Bh=i,document.body.classList.toggle("night",i),Mn.night(i),Kn(ft("#night"),Be(i?"sun":"moon")+"<span>"+(i?"\uB0AE\uC73C\uB85C":"\uBC24\uC73C\uB85C")+"</span>"),ft("#night").setAttribute("aria-label",i?"\uB0AE \uD48D\uACBD\uC73C\uB85C \uC804\uD658":"\uBC24 \uD48D\uACBD\uC73C\uB85C \uC804\uD658")}function Us(i,t,e){ci.closeMixer(),ci.stop(),ft("#title").textContent=i,ft("#rush").hidden=t!=="moves",De.dlg.dataset.kind=t,Kn(De.content,e),De.dlg.open||De.dlg.showModal(),De.dlg.scrollTop=0}function Mr(){De.dlg.close()}De.dlg.addEventListener("click",i=>{if(i.target!==De.dlg)return;let t=De.dlg.getBoundingClientRect();(i.clientX<t.left||i.clientX>t.right||i.clientY<t.top||i.clientY>t.bottom)&&Mr()});De.dlg.addEventListener("close",()=>{ft("#movie")?.pause(),ci.background(),Mo=performance.now(),rn=!1});ft("#close").onclick=Mr;function To(i,t,e){Oh={x:i,y:t,type:e,start:li}}function $i(i,t=[],e=!1){Ce[i]&&(ci.stop(),document.body.classList.toggle("stunting",!!Ce[i].stunt),Qe=i,Ji=[...t],So=e,Bl=$n=0,Ps=!1,Ds(Ce[i].line),Ls(".dock [data-action]").forEach(n=>{n.classList.toggle("current",n.dataset.action===i),n.setAttribute("aria-pressed",n.dataset.action===i)}),ft("#more").classList.toggle("current",!Je.slice(0,5).some(n=>n.id===i)),ft("#now").textContent=Ce[i].name+(Ji.length?" \xB7 "+(Ji.length+1)+"\uAC1C \uB0A8\uC74C":""),Kn(ft("#pause"),Be("pause")),ft("#pause").setAttribute("aria-label","\uC77C\uC2DC \uC815\uC9C0"),ft("#player i").style.width="0",ft("#player").hidden=!1)}function L_(){let i=!Pi.has(Qe)&&Pi.size===Je.length-1;Pi.add(Qe),Bd();try{localStorage.setItem("yh-2027-moves",JSON.stringify([...Pi]))}catch{}So&&Ji.push(Qe),Ji.length?$i(Ji.shift(),Ji,So):Vl(),i&&(Qe?zh("\uBAA8\uB4E0 \uB3D9\uC791\uC744 \uBAA8\uC558\uC5B4\uC694!"):Ds("\uBAA8\uB4E0 \uB3D9\uC791\uC744 \uBAA8\uC558\uC5B4\uC694!",4),To(Pn.x,Pn.y*.67,"win"))}function Vl(){ci.stop(),document.body.classList.remove("stunting"),Qe="",Bl=$n=0,Ps=!1,Ji=[],So=!1,Ls(".dock button").forEach(i=>{i.classList.remove("current"),i.removeAttribute("aria-pressed")}),ft("#player").hidden=!0,Ds()}function zd(i){let t=Mo===0?.016:Math.max(0,Math.min(.12,(i-Mo)/1e3));Mo=i;let e=!De.dlg.open&&!Ps&&!document.hidden;if(e){if(li+=t,Qe){Bl+=t*yr,$n=Math.min(1,Bl/Ce[Qe].sec),ft("#player i").style.width=$n*100+"%";let f=Ce[Qe];f.reveal&&$n>=f.beat&&Fh!==f.reveal&&Ds(f.reveal),$n>=1&&L_()}li>Nd&&Ds()}ci.tick(Ce[Qe],$n,e,yr),Pn=Mn.draw(Qe,$n,Nh?0:li,t,kl);let{lamb:n,bag:s,top:r,zoom:o,unit:a,h:l,w:c}=Pn,h=l<=540?38:Math.max(c<701?135:104,r),u=Math.round(h);ft("#app").style.getPropertyValue("--head")!==u+"px"&&ft("#app").style.setProperty("--head",u+"px"),ft("#bubble").style.opacity=o>1.1&&!Qe||De.dlg.open?"0":"1",ft("#bubble").classList.toggle("active",!!Qe);for(let[f,d]of[["lamb",n],["bag",s]]){let m=ft("#"+f);m.style.left=d.x+"px",m.style.top=d.y+"px",m.hidden=d.r<1,m.style.width=m.style.height=Math.max(48,d.r*2.07)+"px"}Nl(Ud,Pn,li,Qe,$n,Oh,Nh),requestAnimationFrame(zd)}function D_(){let i=(e,n,s,r)=>s.map((o,a)=>"<button data-"+e+'="'+a+'" class="'+(r===a?"chosen":"")+'" aria-pressed="'+(r===a)+'">'+kh(n+a)+o+"</button>").join("");Us(on.active?"\uB098\uC758 \uC637\uC7A5":"\uC6A9\uD6C8\uC774\uC758 \uC637\uC7A5","wardrobe",'<h3>\uC758\uC0C1</h3><div class="picker">'+i("wear",Je.length,Ah.map(e=>e.name),vo)+'</div><h3>\uC18C\uD488</h3><div class="picker">'+i("hat",Je.length+4,["\uAE30\uBCF8","\uAC13","\uC120\uAE00\uB77C\uC2A4","\uACE0\uC591\uC774 \uADC0"],yo)+'</div><div class="line"><button class="option" id="shuffle">'+Be("dice")+'\uB79C\uB364</button><button class="primary" id="apply">\uC785\uACE0 \uB180\uAE30</button></div>');function t(e,n){vo=e,yo=n,Mn.dress(e,n);for(let[s,r]of[["wear",e],["hat",n]])for(let o of Ls("[data-"+s+"]")){let a=+o.dataset[s]===r;o.classList.toggle("chosen",a),o.setAttribute("aria-pressed",a)}}for(let e of Ls("[data-wear]"))e.onclick=()=>t(+e.dataset.wear,yo);for(let e of Ls("[data-hat]"))e.onclick=()=>t(vo,+e.dataset.hat);ft("#shuffle").onclick=()=>{let e=(vo*4+yo+1+Math.floor(Math.random()*15))%16;t(Math.floor(e/4),e%4)},ft("#apply").onclick=()=>{Mr(),To(Pn.x,Pn.y*.88,"dress")}}var U_=[...new Set(_r.map(i=>i.genre))],N_=["\uAE30\uBCF8","\uD3ED\uC8FC","\uC2E0\uC0C1",...U_,"\uC804\uCCB4"],Id=["grow","envelope","bug","aura","ie","slick","jegi","deploy","phone","fan","logout","cheer"],F_=[...xr,...Id.map(i=>Ce[i]),..._r.filter(i=>!Id.includes(i.id))],Pd=i=>i==="\uD3ED\uC8FC"?xr:i==="\uC2E0\uC0C1"?F_:i==="\uAE30\uBCF8"?Je.filter(t=>!t.genre):i==="\uC804\uCCB4"?Je:_r.filter(t=>t.genre===i),O_=i=>kh(Je.indexOf(Ce[i])),Dh="";function Ld(){let i="\uAE30\uBCF8",t=!1;rn=!1,Us("\uB3D9\uC791 \uBAA8\uC74C","moves",'<div class="line modebar"><button class="option small" id="stories"></button><span id="progress">\uD574 \uBCF8 \uB3D9\uC791 '+Pi.size+" / "+Je.length+'</span><button id="makeSeq" class="option small">\uC774\uC5B4 \uBD99\uC774\uAE30</button></div><div id="filters" role="group" aria-label="\uB3D9\uC791 \uBD84\uB958">'+N_.map(o=>'<button data-tab="'+o+'">'+o+"</button>").join("")+'</div><div id="sequence" hidden></div><div class="picker" id="list"></div><div class="line playback"><label class="small"><span>\uC18D\uB3C4</span><select aria-label="\uB3D9\uC791 \uC18D\uB3C4" id="speed">'+[.5,1,1.5,2].map(o=>'<option value="'+o+'" '+(yr===o?"selected":"")+">"+o+"\uBC30</option>").join("")+'</select></label><label class="small"><input type="checkbox" id="repeat" '+(So?"checked":"")+'>\uBC18\uBCF5</label><button id="run" class="primary"></button></div>');let e=ft("#list"),n=(o=!1)=>{let a=o?0:e.scrollTop,l=Pd(i);ft("#makeSeq").classList.toggle("chosen",rn),ft("#makeSeq").textContent=rn?"\uD55C \uAC1C\uC529 \uBCF4\uAE30":"\uC774\uC5B4 \uBD99\uC774\uAE30",ft("#stories").classList.toggle("chosen",t),ft("#stories").setAttribute("aria-pressed",t),Kn(ft("#stories"),Be("play")+(t?"\uB3D9\uC791 \uBCF4\uAE30":"\uC0C1\uD669\uADF9 "+_o.length)),ft("#filters").hidden=t,ft("#rush").hidden=rn||t;for(let c of Ls("[data-tab]"))c.setAttribute("aria-pressed",c.dataset.tab===i);ft("#sequence").hidden=!rn,Kn(ft("#sequence"),ai.length?ai.map((c,h)=>'<button data-del="'+h+'" aria-label="'+(h+1)+"\uBC88\uC9F8 "+Ce[c].name+' \uBE7C\uAE30">'+(h+1)+". "+Ce[c].name+Be("close")+"</button>").join(""):'<p class="small">\uB3D9\uC791\uC744 \uCC28\uB840\uB85C \uACE8\uB77C \uBCF4\uC138\uC694. \uCD5C\uB300 8\uAC1C\uAE4C\uC9C0 \uB2F4\uC744 \uC218 \uC788\uC5B4\uC694.</p>'),ft("#sequence").scrollLeft=ft("#sequence").scrollWidth,e.classList.toggle("stories",t),t?Kn(e,_o.map(([c,h,u],f)=>{let d=Math.round(u.reduce((m,x)=>m+Ce[x].sec,0)/yr);return'<button class="episode" data-show="'+f+'" aria-label="'+c+" \uC7AC\uC0DD, "+d+'\uCD08"><span class="strip">'+u.slice(0,3).map(O_).join("")+'</span><span class="story-name"><strong>'+c+"</strong><small>"+h+'</small></span><span class="duration">'+Be("play")+d+"\uCD08</span></button>"}).join("")):Kn(e,l.map(c=>{let h=ai.filter(f=>f===c.id).length,u=rn?h:Pi.has(c.id);return Od(c,Je.indexOf(c),u?'<span class="mark">'+(rn?h:Be("check"))+"</span>":"")}).join("")),e.scrollTop=a,Kn(ft("#run"),Be(rn?"play":"dice")+(rn?"\uC7AC\uC0DD "+ai.length+"/8":t?"\uB79C\uB364 \uD55C \uD3B8":"\uB79C\uB364")),ft("#run").disabled=rn&&!ai.length};ft("#filters").onclick=o=>{let a=o.target.closest("[data-tab]");a&&(i=a.dataset.tab,n(!0))},ft("#stories").onclick=()=>{t=!t,rn=!1,n(!0)},ft("#makeSeq").onclick=()=>{rn=!rn,t=!1,n()},ft("#sequence").onclick=o=>{let a=o.target.closest("[data-del]");a&&(ai.splice(+a.dataset.del,1),n())};let s=o=>{let a=ft("#repeat").checked;Dh=o[0],Mr(),$i(o[0],o.slice(1),a)};ft("#rush").onclick=()=>s(xo),e.onclick=o=>{let a=o.target.closest("[data-show]");if(a){s(_o[+a.dataset.show][2]);return}let l=o.target.closest("[data-action]");if(l)if(rn){if(ai.length>=8){ft("#sequence").animate([{transform:"translateX(-6px)"},{transform:"translateX(6px)"},{transform:"none"}],170);return}ai.push(l.dataset.action),n()}else s([l.dataset.action])},ft("#speed").onchange=o=>{yr=+o.target.value,t&&n()};let r=o=>o[Math.floor(Math.random()*o.length)];ft("#run").onclick=()=>{if(rn)return s([...ai]);if(t)return s(r(_o.filter(c=>c[2][0]!==Dh))[2]);let o=Pd(i),a=o.filter(c=>!Pi.has(c.id)),l=a.length?a:o;s([r(l.length>1?l.filter(c=>c.id!==Dh):l).id])},n(!0)}var Uh=[["\uB3C4\uC804\uC6B4","\uD55C \uBC88 \uB354 \uB20C\uB7EC \uBCF8 \uC9C0\uC6D0 \uBC84\uD2BC\uC774 \uC62C\uD574\uC758 \uD48D\uACBD\uC744 \uBC14\uAFD4\uC694."],["\uD569\uACA9\uC6B4","\uAE30\uB2E4\uB9AC\uB358 \uBA54\uC77C\uC758 \uCCAB \uBB38\uC7A5\uC5D0 \u2018\uCD95\uD558\u2019\uAC00 \uBCF4\uC77C\uC9C0\uB3C4 \uBAB0\uB77C\uC694."],["\uC7AC\uBB3C\uC6B4","\uD1B5\uC7A5\uC5D0 \uB4E4\uC5B4\uC628 \uB3C8\uC774 \uC62C\uD574\uB294 \uC81C\uBC95 \uC624\uB798 \uBA38\uBB3C \uAC70\uC608\uC694."],["\uC5EC\uD589\uC6B4","\uC624\uB798 \uBBF8\uB904 \uB454 \uC5EC\uD589, \uC62C\uD574\uB294 \uCC3D\uAC00 \uC790\uB9AC\uAC00 \uBE44\uC5B4 \uC788\uC5B4\uC694."],["\uC778\uC5F0\uC6B4","\uC624\uB79C\uB9CC\uC5D0 \uBCF4\uB0B8 \uC548\uBD80\uAC00 \uBC18\uAC00\uC6B4 \uC57D\uC18D\uC73C\uB85C \uB3CC\uC544\uC640\uC694."],["\uAC1C\uBC1C\uC6B4","\uC0E4\uC6CC\uD558\uB2E4 \uB5A0\uC624\uB978 \uD55C \uC904\uC774 \uBB35\uC740 \uBC84\uADF8\uB97C \uC7A1\uC544\uC694."],["\uD589\uBCF5\uC6B4","\uB2EC\uB825\uC5D0 \uBE68\uAC04 \uB0A0\uBCF4\uB2E4 \uC6C3\uC744 \uB0A0\uC774 \uB354 \uB9CE\uC544\uC694."],["\uBA39\uC744 \uBCF5","\uC624\uB298 \uB9C8\uC9C0\uB9C9 \uD55C \uC785\uC740 \uC81C\uC77C \uB9DB\uC788\uB294 \uB140\uC11D\uC73C\uB85C \uB0A8\uACA8 \uB480\uC5B4\uC694."],["\uD734\uC2DD\uC6B4","\uC54C\uB78C\uC744 \uC548 \uB9DE\uCDB0\uB3C4 \uB418\uB294 \uD1A0\uC694\uC77C\uC774 \uB298\uC5B4\uB098\uC694."],["\uD589\uC6B4\uC758 \uC591","\uB73B\uBC16\uC758 \uC120\uBB3C\uC774 \uCC3E\uC544\uC62C \uAC70\uC591!"]],Ol=-1;function Vd(){Mn.tap("bag",li),To(Pn.bag.x,Pn.bag.y,"lucky"),Ol=(Ol+1+Math.floor(Math.random()*(Uh.length-(Ol>=0?1:0))))%Uh.length;let[i,t]=Uh[Ol];Us("\uC0C8\uD574 \uBCF5\uC8FC\uBA38\uB2C8","fortune",'<div class="fortune"><div class="seal">\u798F</div><strong>'+i+"</strong><p>"+t+'</p></div><div class="line"><button class="option" id="again">'+Be("dice")+'\uB610 \uBF51\uAE30</button><button class="primary" id="sendWish">\uC5F0\uD558\uC7A5\uC5D0 \uB2F4\uAE30</button></div>'),ft("#again").onclick=Vd,ft("#sendWish").onclick=()=>{bo=t,Vh()}}var Dd="assets/yonghoon-2027.mp4";function B_(){ci.background(!1),Us("\uC6A9\uD6C8\uC774\uC758 \uC0C8\uD574 \uC601\uC0C1","film",'<video id="movie" playsinline controls preload="metadata"></video><p class="small film-info">\uC815\uC7A5 \uC778\uC0AC\uBD80\uD130 \uC138\uBC30, L\uC744 \uAC00\uC838\uAC00, \uADF8\uB79C\uC808, \uC190\uD558\uD2B8\uAE4C\uC9C0 \uB2F4\uC740 16.5\uCD08 \uC601\uC0C1\uC774\uC5D0\uC694.</p><div class="line"><button class="option" id="backToCard">'+Be("camera")+'\uC5F0\uD558\uC7A5</button><button class="primary" id="saveFilm">'+Be("save")+"\uC601\uC0C1 \uC800\uC7A5</button></div>");let i=ft("#movie");i.src=Dd,i.play().catch(()=>{}),ft("#saveFilm").onclick=()=>{let t=document.createElement("a");t.href=Dd,t.download="\uC6A9\uD6C8\uC774\uC758_\uC0C8\uD574\uC778\uC0AC_2027.mp4",document.body.appendChild(t),t.click(),t.remove()},ft("#backToCard").onclick=()=>{i.pause(),ci.background(),Vh()}}function Vh(){let i=Mn.photograph(Qe,$n,li);Us("\uB098\uB9CC\uC758 \uC5F0\uD558\uC7A5","card",'<button class="film-link" id="seeMovie">'+Be("play")+'\uC0C8\uD574 \uC601\uC0C1 \uBCF4\uAE30</button><canvas id="postcard" width="1080" height="1350"></canvas><div id="letter"><label for="greeting">\uC0C8\uD574 \uC778\uC0AC</label><input id="greeting" type="text" maxlength="48" autocomplete="off"></div><div class="line"><button class="option" id="retake">'+Be("reset")+'\uB2E4\uC2DC \uCC0D\uAE30</button><button class="primary" id="save">'+Be("save")+'\uC0AC\uC9C4 \uC800\uC7A5</button></div><p id="result" class="small"></p>'),ft("#seeMovie").onclick=B_,ft("#seeMovie").hidden=on.active;let t=ft("#greeting"),e=ft("#postcard");t.value=bo;let n=Ad(e,i,Bh,li,Qe,$n,on.active?on.name:"\uC6A9\uD6C8"),s=ft("#save");s.disabled=!0;async function r(){bo=t.value,await n(bo.trim()||zl),s.disabled=!1}t.oninput=r,r(),ft("#retake").onclick=Mr;let o=()=>new Promise(a=>e.toBlob(a,"image/png"));s.onclick=async()=>{let a=await o(),l=document.createElement("a");l.href=URL.createObjectURL(a),l.download=on.active?"\uB098\uC758_2027_\uC0C8\uD574\uC778\uC0AC.png":"\uC6A9\uD6C8\uC774\uC758_2027_\uC0C8\uD574\uC778\uC0AC.png",document.body.appendChild(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(l.href),3e4),ft("#result").textContent="\uC800\uC7A5 \uCC3D\uC774 \uC5F4\uB9AC\uC9C0 \uC54A\uC73C\uBA74 \uC544\uB798 \uC0AC\uC9C4\uC744 \uAE38\uAC8C \uB20C\uB7EC \uC800\uC7A5\uD558\uC138\uC694.";let c=new Image;c.alt="\uC644\uC131\uB41C \uC5F0\uD558\uC7A5",c.src=e.toDataURL(),c.style.cssText="width:100%;border-radius:13px;margin-top:8px",ft("#result").appendChild(c)};try{navigator.canShare?.({files:[new File(["ok"],"\uC5F0\uD558\uC7A5.png",{type:"image/png"})]})&&(s.insertAdjacentHTML("afterend",'<button id="share" class="option" aria-label="\uC5F0\uD558\uC7A5 \uACF5\uC720">'+Be("share")+"</button>"),ft("#share").onclick=async()=>{try{await navigator.share({files:[new File([await o()],"\uC0C8\uD574\uC778\uC0AC.png",{type:"image/png"})],title:"2027 \uC0C8\uD574 \uC778\uC0AC"})}catch(a){a.name!=="AbortError"&&(ft("#result").textContent="\uC0AC\uC9C4\uC744 \uC800\uC7A5\uD574\uC11C \uBCF4\uB0B4 \uC8FC\uC138\uC694.")}})}catch{}}function k_(){Us("\uC774\uB807\uAC8C \uB180\uC544 \uBCF4\uC138\uC694","help",'<ul class="how"><li><b>\uB0B4 \uC5BC\uAD74\uB85C \uB180\uAE30</b>\uB0B4 \uC5BC\uAD74\uC5D0\uC11C \uC0AC\uC9C4\uC744 \uACE0\uB974\uACE0 \uB178\uB780 \uC120\uC5D0 \uB208\uC744 \uB9DE\uCD94\uC138\uC694. \uC5BC\uAD74 \uBCC0\uACBD\uC5D0\uC11C \uC9C0\uC6B0\uAC70\uB098 \uD398\uC774\uC9C0\uB97C \uB2EB\uC73C\uBA74 \uC0AC\uC9C4\uC774 \uC0AC\uB77C\uC838\uC694.</li><li><b>\uBC30\uACBD\uC74C\uACFC \uD6A8\uACFC\uC74C</b>\uC624\uB978\uCABD \uC704 \uC2A4\uD53C\uCEE4\uB97C \uB204\uB974\uBA74 \uC18C\uB9AC\uAC00 \uCF1C\uC838\uC694. \uC544\uB798\uC5D0 \uB728\uB294 \uC2A4\uC704\uCE58 \uB450 \uAC1C\uB85C \uC74C\uC545\uACFC \uD6A8\uACFC\uC74C\uC744 \uB530\uB85C \uACE0\uB97C \uC218 \uC788\uC5B4\uC694.</li><li><b>\uD55C \uBC14\uD034 \uB3CC\uB824 \uBCF4\uAE30</b>\uD654\uBA74\uC744 \uB04C\uC5B4 \uB3CC\uB9AC\uACE0, \uD720\uC774\uB098 \uB450 \uC190\uAC00\uB77D\uC73C\uB85C \uD06C\uAE30\uB97C \uBC14\uAFD4 \uBCF4\uC138\uC694. \uCE90\uB9AD\uD130\uB97C \uD1A1 \uB204\uB974\uBA74 \uC190\uC744 \uD754\uB4E4\uC5B4\uC694.</li><li><b>\uAF2C\uB9C8 \uC591\uACFC \uBCF5\uC8FC\uBA38\uB2C8</b>\uC591\uC744 \uB20C\uB7EC \uD568\uAED8 \uB6F0\uACE0, \uBCF5\uC8FC\uBA38\uB2C8\uC5D0\uC11C \uBF51\uC740 \uB355\uB2F4\uC744 \uC5F0\uD558\uC7A5\uC5D0 \uB2F4\uC744 \uC218 \uC788\uC5B4\uC694.</li><li><b>\uC0C8 \uB3D9\uC791 \uCC3E\uAE30</b>\uB354\uBCF4\uAE30\uB294 \uD56D\uC0C1 \uAE30\uBCF8 \uB3D9\uC791\uBD80\uD130 \uC5F4\uB824\uC694. \uD3ED\uC8FC\uC5D0\uC11C \uD5EC\uB9AC\uCF65\uD130\uC640 \uD1A0\uB124\uC774\uB3C4 \uB4F1 12\uAC1C\uB97C \uACE8\uB77C \uBCF4\uC138\uC694. \uD3ED\uC8FC \uBA54\uB4E4\uB9AC\uB97C \uB204\uB974\uBA74 6\uAC1C\uAC00 \uC904\uC904\uC774 \uB098\uC640\uC694.</li><li><b>\uC0C1\uD669\uADF9 \uD55C \uD3B8 \uBCF4\uAE30</b>\uB354\uBCF4\uAE30\uC5D0\uC11C \uC0C1\uD669\uADF9\uC744 \uB20C\uB7EC \uBCF4\uC138\uC694. \uC5EC\uB7EC \uB3D9\uC791\uC744 \uD55C \uC774\uC57C\uAE30\uB85C \uC774\uC5B4\uC11C \uBCF4\uC5EC \uC918\uC694. \uB79C\uB364\uC740 \uC9C0\uAE08 \uACE0\uB978 \uBD84\uB958\uC5D0\uC11C \uC548 \uBCF8 \uB3D9\uC791\uC744 \uBA3C\uC800 \uBF51\uC544\uC694.</li><li><b>\uB098\uB9CC\uC758 \uC548\uBB34 \uB9CC\uB4E4\uAE30</b>\uB354\uBCF4\uAE30\uC5D0\uC11C \uC774\uC5B4 \uBD99\uC774\uAE30\uB97C \uCF1C\uACE0 \uB3D9\uC791\uC744 \uCC28\uB840\uB85C \uACE0\uB974\uC138\uC694. \uAC19\uC740 \uB3D9\uC791\uB3C4 \uC5EC\uB7EC \uBC88 \uB2F4\uC744 \uC218 \uC788\uC5B4\uC694.</li><li><b>\uB531 \uADF8 \uC21C\uAC04\uC744 \uB0A8\uAE30\uAE30</b>\uB3D9\uC791 \uC911 \uC77C\uC2DC \uC815\uC9C0\uB97C \uB204\uB978 \uB4A4 \uC0AC\uC9C4\uC744 \uCC0D\uC5B4 \uBCF4\uC138\uC694. \uBB38\uAD6C\uB294 48\uC790\uAE4C\uC9C0 \uC4F8 \uC218 \uC788\uC5B4\uC694. \uC6A9\uD6C8\uC774 \uBAA8\uB4DC\uC758 \u2018\uC0C8\uD574 \uC601\uC0C1 \uBCF4\uAE30\u2019\uC5D0\uC11C \uC778\uC0AC \uC601\uC0C1\uB3C4 \uC800\uC7A5\uD560 \uC218 \uC788\uC5B4\uC694.</li><li class="small">\uBC29\uD5A5\uD0A4\uB85C \uD68C\uC804 \xB7 \uC22B\uC790 1~5\uB85C \uB3D9\uC791 \xB7 \uC2A4\uD398\uC774\uC2A4\uB85C \uC77C\uC2DC \uC815\uC9C0 \xB7 R\uB85C \uCD08\uAE30\uD654</li></ul>')}function Hh(){Vl(),yr=1,ai=[],vo=yo=0,kl=0,Oh=null,Mn.reset(),kd(!1),Mn.dress(0,0)}function Hd(){Qe&&(Ps=!Ps,Kn(ft("#pause"),Be(Ps?"play":"pause")),ft("#pause").setAttribute("aria-label",Ps?"\uB2E4\uC2DC \uC7AC\uC0DD":"\uC77C\uC2DC \uC815\uC9C0"))}function z_(){let i=new Map,t=0,e=!1,n,s,r=()=>{let[l,c]=[...i.values()];return Math.hypot(l.x-c.x,l.y-c.y)},o=l=>Bn.targetScale=Fl(Bn.targetScale*l,.74,1.65),a=De.stage;a.addEventListener("pointerdown",l=>{l.button===0&&(a.setPointerCapture(l.pointerId),i.set(l.pointerId,{x:l.clientX,y:l.clientY}),i.size===1&&(e=!1,n=l.clientX,s=l.clientY),i.size===2&&(t=r(),e=!0))}),a.addEventListener("pointermove",l=>{if(!i.has(l.pointerId)){l.pointerType==="mouse"&&(kl=(l.clientX/Pn.w-.5)*.091);return}let{x:c,y:h}=i.get(l.pointerId);if(i.set(l.pointerId,{x:l.clientX,y:l.clientY}),i.size>1){let u=r();t>0&&o(u/t),t=u;return}e||(e=Math.hypot(l.clientX-n,l.clientY-s)>5),e&&(Bn.targetYaw+=(l.clientX-c)*.012,Bn.targetElev=Fl(Bn.targetElev+(l.clientY-h)*.0039,.061,.56),kl=0)}),a.addEventListener("pointerup",l=>{if(!i.has(l.pointerId)||(i.delete(l.pointerId),e))return;let{x:c,y:h,unit:u}=Pn;Math.abs(l.clientX-c)<u&&l.clientY<h&&l.clientY>h-4.6*u?$i("wave"):To(l.clientX,l.clientY,"star")}),a.addEventListener("lostpointercapture",l=>i.delete(l.pointerId)),a.addEventListener("pointercancel",l=>i.delete(l.pointerId)),a.addEventListener("wheel",l=>{l.preventDefault(),o(Math.exp(-l.deltaY*.001))},{passive:!1}),a.ondblclick=()=>Mn.reset(),window.addEventListener("keydown",l=>{if(!(De.dlg.open||l.ctrlKey||l.metaKey||l.altKey)){if(l.key==="ArrowLeft")Bn.targetYaw-=.22;else if(l.key==="ArrowRight")Bn.targetYaw+=.22;else if(l.key==="ArrowUp")Bn.targetElev=Fl(Bn.targetElev+.067,.061,.56);else if(l.key==="ArrowDown")Bn.targetElev=Fl(Bn.targetElev-.067,.061,.56);else if(l.key==="="||l.key==="+")o(1.1);else if(l.key==="-")o(1/1.1);else if(/^[1-5]$/.test(l.key))$i(Je[+l.key-1].id);else if(l.key.toLowerCase()==="r")Hh();else if(l.key==="Escape")Vl();else if(l.code==="Space"&&l.target.tagName!=="BUTTON")Hd();else return;l.preventDefault()}})}async function V_(){Mn=await Sd(De.stage),Bn=Mn.view,Lh(),zd(performance.now()),window.addEventListener("resize",Lh),ft("#reset").onclick=Hh,ft("#night").onclick=()=>kd(!Bh),ft("#face").onclick=()=>su({panel:Us,close:Mr,apply:Rd,restore:()=>Rd(null),current:on}),ft("#outfit").onclick=D_,ft("#more").onclick=Ld,ft("#lamb").onclick=()=>{Mn.tap("lamb",li),To(Pn.lamb.x,Pn.lamb.y,"love"),$i("rich"),Ds("\uC62C\uD574\uB294 \uB2E4 \uC798\uB420 \uAC70\uC591!",3.2)},ft("#bag").onclick=Vd,ft("#help").onclick=k_,ft("#take").onclick=Vh,ft("#pause").onclick=Hd,ft("#finish").onclick=Vl,Ls(".dock [data-action]").forEach(t=>t.onclick=()=>$i(t.dataset.action)),z_(),await document.fonts.ready,Lh(),De.loading.hidden=!0;let i=new URLSearchParams(location.search).get("play");(i==="stunts"||ud.includes(i))&&(Nh?Ld():i==="stunts"?$i(xo[0],xo.slice(1)):$i(i)),document.addEventListener("visibilitychange",()=>{Mo=performance.now(),document.hidden&&ci.stop(),ci.background(!document.hidden&&!(De.dlg.open&&De.dlg.dataset.kind==="film"))})}V_().catch(i=>{console.error(i),De.loading.textContent="3D \uD654\uBA74\uC744 \uC5F4\uC9C0 \uBABB\uD588\uC5B4\uC694. \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uADF8\uB798\uD53D \uAC00\uC18D\uC744 \uCF1C\uACE0 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694."});})();
