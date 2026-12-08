const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/XRControllerModelFactory-C8hhfZjd.js","assets/three-xr-Dy9UYTV4.js","assets/three-math-B6IS4Y1A.js","assets/three-DxSktQ2r.js","assets/rolldown-runtime-DK3Fl9T5.js","assets/three-loaders-CQj4a5SW.js","assets/three-leaf-C-uqBE-g.js","assets/three-addons-D08vpAXJ.js","assets/XRHandModelFactory-LDF1_dT-.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-7y9sWmk5.js";import{D as t,S as n,j as r}from"./three-math-B6IS4Y1A.js";import{Ln as i,Sn as a,an as o,in as s,mn as c,pn as l,pt as u,xn as d}from"./three-DxSktQ2r.js";var f=Math.PI/6,p=.65,m=.3;function h(e,t={latched:!1},n={}){let{angle:r=f,threshold:i=p,release:a=m}=n,o=Number(e)||0,s=Math.abs(o),c=!!t?.latched,l=0,u=c;return s>=i?c||(l=o>0?-r:r,u=!0):s<=a&&(u=!1),t&&typeof t==`object`&&(t.latched=u),{deltaYaw:l,latched:u}}function g({origin:e,direction:n,speed:i=28,gravity:a=9.81,maxSteps:o=32,stepDt:s=.14,sampleFloorY:c}={}){let l=e?.x??0,u=e?.y??0,d=e?.z??0,f=n?.x??0,p=n?.y??0,m=n?.z??-1,h=Math.hypot(f,p,m);h>1e-6?(f/=h,p/=h,m/=h):(f=0,p=0,m=-1);let g=Math.max(i,Math.min(180,i+Math.max(0,u-25)*.65)),_=f*g,v=p*g,y=m*g,b=typeof c==`function`?c:()=>0,x=[],S=l,C=u,w=d,T=b(l,d);for(let e=0;e<=o;e++){let n=e*s,i=l+_*n,o=u+v*n-.5*a*n*n,c=d+y*n,f=b(i,c);if(e===0){if(x.push(new t(i,o,c)),o<=f)return{hit:null,points:x}}else if(o<=f){let e=C-T,n=e-(o-f),a=n>1e-6?r.clamp(e/n,0,1):1,s=r.lerp(S,i,a),l=r.lerp(w,c,a),u=b(s,l);return x.push(new t(s,u,l)),{hit:{x:s,y:u,z:l},points:x}}else x.push(new t(i,o,c));S=i,C=o,w=c,T=f}return{hit:null,points:x}}function _(e,t,{sampleSurfaceYAt:n=null,getWaterY:r=()=>0,floorOffset:i=.15}={}){let a=typeof r==`function`?r()??0:0,o=typeof n==`function`?n(e,t):a;return Math.max(a+i,Number.isFinite(o)?o:a)}var v=`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="3"/><circle cx="8.5" cy="12" r="2.2"/><circle cx="15.5" cy="12" r="2.2"/><path d="M10.7 12c.4-.8 2.2-.8 2.6 0"/></svg>`,y=!1;function b(){if(y||typeof document>`u`)return;y=!0;let e=document.createElement(`style`);e.id=`lac-webxr-css`,e.textContent=`
    html body.xr-active :is(#ui, #top-tools, #pt-dock, #visite-walk-fab, #site-nav-wrap, #walk-hud, #sb-hud, #zone-map-card, #pois, #bottom-bar, #hud-bottom, #sonar-box, #archeo-card, #profile-box, #tour-card, #src) {
      opacity: 0 !important;
      pointer-events: none !important;
    }
    #btn-xr {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      font-weight: 400;
    }
    html body #btn-xr.active {
      background: rgba(56, 189, 248, 0.24);
      color: #e0f2fe;
      box-shadow: inset 0 0 0 1px rgba(125, 211, 252, 0.42);
    }
    .xr-dom-overlay {
      display: none;
      position: fixed;
      left: 50%;
      bottom: max(18px, env(safe-area-inset-bottom));
      transform: translateX(-50%);
      z-index: 90;
      align-items: center;
      gap: 6px;
      padding: 6px;
      border-radius: 10px;
      background: rgba(11, 17, 27, 0.78);
      border: 1px solid rgba(255, 255, 255, 0.14);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      box-shadow: 0 18px 42px rgba(2, 6, 14, 0.55);
    }
    .xr-dom-overlay.active {
      display: flex;
    }
    .xr-dom-overlay button {
      height: 34px;
      padding: 0 12px;
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.06);
      color: rgba(236, 242, 249, 0.92);
      font: 400 12px/1 'IBM Plex Sans', system-ui, sans-serif;
      cursor: pointer;
    }
    .xr-dom-overlay button.primary {
      background: rgba(255, 255, 255, 0.92);
      color: #0b111b;
      border-color: transparent;
    }
  `,document.head.appendChild(e)}function x(e,t,n){let r=document.getElementById(`btn-xr`);if(r)return r;let i=document.querySelector(`#pt-dock .ptd-tools`)||e;return i?(r=document.createElement(`button`),r.id=`btn-xr`,r.type=`button`,r.className=i.classList.contains(`ptd-tools`)?`ua-tool-btn`:`ua-tool-btn tool-pill`,r.title=n,r.innerHTML=`${v}<span>${t}</span>`,i.appendChild(r),r):null}function S(e,t,n){if(!e)return;let r=e.querySelector(`span`);r&&(clearTimeout(e._xrHintTimer),r.textContent=t,e._xrHintTimer=setTimeout(()=>{e.classList.contains(`active`)||(r.textContent=n)},2800))}function C({renderer:f,scene:p,camera:m,controls:v,topToolsEl:y=document.getElementById(`top-tools`),homePos:C=new t(6480,1180,-960),homeTarget:w=new t(3820,0,-1060),sampleSurfaceYAt:T=null,getWaterY:ee=()=>0,beforeEnter:te=null,onEnter:ne=null,onExit:re=null}){b();let E=new i;E.name=`xr-lake-rig`;let D=new t,O=new t,ie=new t(0,1,0),k=new t,A=new t,ae=new t,j=new t,M=new n,N=new Float32Array(99),P=new d;P.setAttribute(`position`,new a(N,3)),P.setDrawRange(0,0);let F=new o({color:3718648,transparent:!0,opacity:.9}),I=new s(P,F);I.name=`XRTeleportArc`,I.visible=!1,I.frustumCulled=!1;let L=new u(.45,.72,28);L.rotateX(-Math.PI/2);let R=new c({color:3718648,transparent:!0,opacity:.85,side:2,depthWrite:!1}),z=new l(L,R);z.name=`XRTeleportMarker`,z.visible=!1,z.raycast=()=>{};let B={latched:!1},V=(e,t)=>_(e,t,{sampleSurfaceYAt:T,getWaterY:ee}),H=null,U=null,W=!1,G=!1,K=null,q=null,J=null,Y=null,X=null,Z=!1,Q=5,oe=14e4,$=(e,t)=>{let n=V(e.x,e.z);E.position.set(e.x,Math.max(e.y,n),e.z);let r=t.x-e.x,i=t.z-e.z;E.rotation.set(0,Math.atan2(-r,-i),0)},se=()=>{z.visible=!1,I.visible=!1,P.setDrawRange(0,0),Y=null},ce=async()=>{if(!W){W=!0;try{let{XRControllerModelFactory:n}=await e(async()=>{let{XRControllerModelFactory:e}=await import(`./XRControllerModelFactory-C8hhfZjd.js`);return{XRControllerModelFactory:e}},__vite__mapDeps([0,1,2,3,4,5,6,7])),r=new n;K=new d().setFromPoints([new t(0,0,0),new t(0,0,-24)]),q=new o({color:`#7dd3fc`,transparent:!0,opacity:.65});let i=e=>{let t=f.xr.getController(e);t.name=`XRController_${e}`,t.add(new s(K,q)),t.addEventListener(`selectstart`,()=>{J=t}),t.addEventListener(`selectend`,()=>{J===t&&Y&&E.position.set(Y.x,Y.y,Y.z),J===t&&(J=null),se()}),t.addEventListener(`squeezestart`,()=>$(C,w)),E.add(t);let n=f.xr.getControllerGrip(e);return n.name=`XRControllerGrip_${e}`,n.add(r.createControllerModel(n)),E.add(n),t};i(0),i(1)}catch{}}if(!G){G=!0;try{let{XRHandModelFactory:t}=await e(async()=>{let{XRHandModelFactory:e}=await import(`./XRHandModelFactory-LDF1_dT-.js`);return{XRHandModelFactory:e}},__vite__mapDeps([8,1,2,3,4,5,6,7])),n=new t;for(let e of[0,1]){let t=f.xr.getHand(e);t.name=`XRHand_${e}`,t.add(n.createHandModel(t,`spheres`)),E.add(t)}}catch{}}},le=()=>{H&&(H=null,J=null,B.latched=!1,se(),p.remove(z),p.remove(I),f.xr.setFoveation?.(0),k.copy(E.position),p.remove(E),m.parent===E&&E.remove(m),X&&m.parent!==X&&X.add(m),X=null,m.position.copy(k),m.near=Q,m.far=oe,m.updateProjectionMatrix(),v.target.copy(A),v.enabled=!0,v.update(),document.body.classList.remove(`xr-active`),Z&&document.body.classList.add(`cinema-mode`),U&&(U.classList.remove(`active`),U.querySelector(`span`).textContent=`VR`),re?.(),window.dispatchEvent(new Event(`resize`)))},ue=async()=>{if(H)await H.end().catch(()=>{});else if(!(navigator.xr&&await navigator.xr.isSessionSupported(`immersive-vr`).catch(()=>!1)))console.info(`[WebXR VR] Aucun casque ou runtime WebXR détecté.`),S(U,`Casque VR requis`,`VR`);else try{te?.(),f.xr.enabled=!0,f.xr.setReferenceSpaceType(`local-floor`);let e=await navigator.xr.requestSession(`immersive-vr`,{optionalFeatures:[`local-floor`,`bounded-floor`,`hand-tracking`]});H=e,e.addEventListener(`end`,le,{once:!0}),X=m.parent,k.copy(m.position),A.copy(v.target),Q=m.near,oe=m.far,Z=document.body.classList.contains(`cinema-mode`),Z&&document.body.classList.remove(`cinema-mode`),v.enabled=!1,$(k,A),m.position.set(0,0,0),m.rotation.set(0,0,0),E.add(m),p.add(E),p.add(z),p.add(I),await ce(),await f.xr.setSession(e),f.xr.setFoveation?.(.75),document.body.classList.add(`xr-active`),U&&(U.classList.add(`active`),U.querySelector(`span`).textContent=`Quitter VR`),ne?.()}catch(e){e?.name===`NotSupportedError`||e?.name===`SecurityError`||e?.name===`AbortError`?(console.info(`[WebXR VR] Session indisponible ou annulée :`,e.message||e.name),S(U,`Casque VR requis`,`VR`)):console.warn(`[WebXR VR] Impossible de démarrer la session :`,e)}};return(async()=>{(new URLSearchParams(location.search).get(`xr`)===`1`||navigator.xr&&await navigator.xr.isSessionSupported(`immersive-vr`).catch(()=>!1))&&(f.xr.enabled=!0,U=x(y,`VR`,`Explorer le lac en réalité virtuelle (WebXR)`),U&&U.addEventListener(`click`,ue))})(),{step:e=>{if(!f.xr.isPresenting||!H)return;if(J){M.identity().extractRotation(J.matrixWorld),ae.setFromMatrixPosition(J.matrixWorld),j.set(0,0,-1).applyMatrix4(M);let{hit:e,points:t}=g({origin:ae,direction:j,maxSteps:32,sampleFloorY:V}),n=Math.min(t.length,33);for(let e=0;e<n;e++)N[e*3]=t[e].x,N[e*3+1]=t[e].y,N[e*3+2]=t[e].z;if(P.attributes.position.needsUpdate=!0,P.setDrawRange(0,n),F.color.setHex(e?3718648:9741240),I.visible=n>1,e){let t=r.clamp(E.position.distanceTo(e)*.03,.8,12);z.position.set(e.x,e.y+.12,e.z),z.scale.setScalar(t),z.visible=!0,Y=e}else z.visible=!1,Y=null}let t=f.xr.getCamera(),n=0,i=0,a=0,o=0,s=!1,c=!1;for(let e of H.inputSources){let t=e.gamepad;if(!t)continue;let r=t.axes,l=Math.abs(r[2]??r[0]??0)>.14?r[2]??r[0]??0:0,u=Math.abs(r[3]??r[1]??0)>.14?r[3]??r[1]??0:0;e.handedness===`right`?(o=r[2]??r[0]??0,a-=u):(n+=l,i+=u),t.buttons[0]?.pressed&&(s=!0),t.buttons[1]?.pressed&&e.handedness===`left`&&(c=!0)}if(c){$(C,w);return}let{deltaYaw:l}=h(o,B);l!==0&&(E.rotation.y+=l);let u=r.clamp(Math.max(0,E.position.y)*.45,22,900)*(s?3:1)*e;(Math.abs(i)>.01||Math.abs(n)>.01)&&(t.getWorldDirection(D),D.y=0,D.lengthSq()>1e-4&&D.normalize(),O.crossVectors(D,ie).normalize(),E.position.addScaledVector(D,-i*u),E.position.addScaledVector(O,n*u));let d=V(E.position.x,E.position.z);Math.abs(a)>.01?E.position.y=r.clamp(E.position.y+a*u*.75,d,16e3):E.position.y<d&&(E.position.y=d)},get presenting(){return f.xr.isPresenting},dispose(){H&&H.end().catch(()=>{}),p.remove(z),p.remove(I),L.dispose(),R.dispose(),P.dispose(),F.dispose(),K?.dispose(),q?.dispose(),U?.remove()}}}export{C as setupLakeVR};