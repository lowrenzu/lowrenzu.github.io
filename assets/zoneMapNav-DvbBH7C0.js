import{D as e,Qt as t,Zr as n,g as r,gn as i,j as a,k as o,ui as s}from"./three-math-BIK3jXBq.js";import{$ as c,A as l,An as u,It as d,Pn as ee,Ut as te,dn as f,f as ne,nn as re,sn as p,t as m,tn as ie,un as h,ut as g,vn as _,xn as v}from"./three-Cb9jm0gg.js";import{a as ae,i as oe,n as se,r as ce,s as le,t as ue}from"./loadingWireframe-BqLHjrgh.js";import{t as y}from"./lakeZones-Bf0fvnBq.js";var de=!1;function fe(){if(de)return;de=!0;let e=document.createElement(`style`);e.id=`zone-map-nav-css`,e.textContent=`
    html body #zone-map-card {
      position: fixed;
      top: 56px;
      right: 14px;
      z-index: 22;
      width: 312px;
      border-radius: 16px;
      background: var(--glass-bg-strong);
      backdrop-filter: blur(22px) saturate(155%);
      -webkit-backdrop-filter: blur(22px) saturate(155%);
      box-shadow: var(--ring, 0 0 0 1px rgba(255,255,255,0.085)), 0 24px 60px rgba(0, 0, 0, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      overflow: hidden;
      transition:
        width 0.24s cubic-bezier(0.22, 1, 0.36, 1),
        border-radius 0.24s cubic-bezier(0.22, 1, 0.36, 1),
        opacity 0.2s ease,
        transform 0.24s cubic-bezier(0.22, 1, 0.36, 1),
        box-shadow 0.22s ease;
    }
    html body.intro #zone-map-card,
    html body.tour-on #zone-map-card {
      opacity: 0;
      pointer-events: none;
      visibility: hidden;
    }
    html body #zone-map-card.collapsed {
      width: auto;
      border-radius: 999px;
      background: var(--glass-bg);
    }
    html body #zone-map-card.collapsed .zm-body {
      display: none;
    }
    html body #zone-map-card.expanded {
      top: 50%;
      right: auto;
      left: 50%;
      transform: translate(-50%, -50%);
      width: min(820px, calc(100vw - 28px));
      z-index: 44;
      box-shadow: 0 0 0 1px var(--accent-border), 0 32px 90px rgba(0, 0, 0, 0.72);
    }
    html body #zone-map-backdrop {
      position: fixed;
      inset: 0;
      z-index: 43;
      background: var(--glass-bg-strong);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease;
    }
    html body #zone-map-backdrop.open {
      opacity: 1;
      pointer-events: auto;
    }
    html body .zm-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 7px 9px 7px 12px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }
    html body #zone-map-card.collapsed .zm-head {
      padding: 5px 8px 5px 12px;
      border-bottom: none;
    }
    html body .zm-title-wrap {
      display: flex;
      align-items: center;
      gap: 7px;
      min-width: 0;
      cursor: pointer;
    }
    html body .zm-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--accent);
      flex-shrink: 0;
    }
    html body .zm-title {
      font-size: 12px;
      color: var(--text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    html body .zm-actions {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }
    html body .zm-icon-btn {
      width: 25px;
      height: 25px;
      border-radius: 999px;
      border: none;
      background: rgba(255, 255, 255, 0.07);
      color: var(--muted);
      font: inherit;
      font-size: 12px;
      display: grid;
      place-items: center;
      cursor: pointer;
      transition: background 0.16s ease, color 0.16s ease, transform 0.14s cubic-bezier(0.22, 1, 0.36, 1);
    }
    html body .zm-icon-btn:hover {
      background: rgba(255, 255, 255, 0.15);
      color: var(--text);
    }
    html body .zm-icon-btn:active {
      transform: scale(0.92);
    }
    html body .zm-icon-btn:focus-visible,
    html body .zm-chip:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }
    html body #zone-map-card.collapsed #zm-expand {
      display: none;
    }
    html body .zm-stage {
      position: relative;
      width: 100%;
      height: 172px;
      background: #060f1a;
      overflow: hidden;
    }
    html body #zone-map-card.expanded .zm-stage {
      height: min(58vh, 460px);
    }
    html body .zm-canvas {
      display: block;
      width: 100%;
      height: 100%;
      cursor: pointer;
      touch-action: none;
    }
    html body .zm-badge {
      position: absolute;
      left: 9px;
      bottom: 8px;
      padding: 3px 8px;
      border-radius: 999px;
      background: var(--glass-bg-strong);
      box-shadow: var(--ring, 0 0 0 1px rgba(255,255,255,0.08));
      font-size: 10.5px;
      color: #e0f2fe;
      pointer-events: none;
      max-width: calc(100% - 18px);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    html body .zm-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      padding: 7px 8px 8px;
      border-top: 1px solid rgba(255, 255, 255, 0.06);
    }
    html body .zm-chip {
      padding: 4px 8px;
      border-radius: 7px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.07);
      color: var(--muted);
      font-size: 11px;
      text-decoration: none;
      white-space: nowrap;
      transition: background 0.22s cubic-bezier(0.22, 1, 0.36, 1), color 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease, transform 0.14s cubic-bezier(0.22, 1, 0.36, 1);
    }
    html body .zm-chip:active {
      transform: scale(0.96);
    }
    html body #zone-map-card.expanded .zm-chip {
      padding: 5px 10px;
      font-size: 12px;
    }
    html body .zm-chip:hover,
    html body .zm-chip.hovered {
      background: rgba(125, 196, 242, 0.14);
      border-color: rgba(125, 196, 242, 0.45);
      color: #ffffff;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12);
    }
    html body .zm-chip.active {
      background: linear-gradient(180deg, rgba(125, 196, 242, 0.26), rgba(125, 196, 242, 0.12));
      border-color: rgba(125, 196, 242, 0.56);
      color: #f5f9ff;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 6px 16px -8px rgba(125, 196, 242, 0.62);
    }
    @media (min-width: 641px) {
      html body:has(#zone-map-card.collapsed) #archeo-card {
        top: 98px;
        max-height: calc(100vh - 156px);
        overflow-y: auto;
      }
      html body:has(#zone-map-card:not(.collapsed):not(.expanded)) #archeo-card {
        top: 362px;
        max-height: calc(100vh - 416px);
        overflow-y: auto;
      }
      html body:has(#spec-drawer.open) #zone-map-card:not(.expanded) {
        right: 372px;
      }
    }
    @media (max-width: 640px) {
      html body #zone-map-card {
        top: 56px;
        right: 14px;
        width: min(312px, calc(100vw - 28px));
      }
      html body:has(#ui.collapsed) #zone-map-card {
        top: 104px;
      }
    }
  `,document.head.appendChild(e)}var pe=y.filter(e=>e.box).toSorted((e,t)=>e.box.len*e.box.wid-t.box.len*t.box.wid);function me(e,t,n,r=0){let i=e-n.cx,a=t-n.cz,o=Math.cos(n.theta||0),s=Math.sin(n.theta||0),c=i*o+a*s,l=-i*s+a*o;return Math.abs(c)<=n.len*.5+r&&Math.abs(l)<=n.wid*.5+r}function b({activeZone:de=`lac`,initialCollapsed:b=window.innerWidth<640||window.innerHeight<520,onSelectZone:x=null,onClickLakePoint:he=null}={}){fe();let S=de,C=null,w=document.createElement(`div`);w.id=`zone-map-backdrop`,document.body.appendChild(w);let T=document.createElement(`aside`);T.id=`zone-map-card`,T.setAttribute(`aria-label`,`Carte 3D des zones du lac`),b&&T.classList.add(`collapsed`),T.innerHTML=`
    <div class="zm-head">
      <div class="zm-title-wrap" id="zm-head-toggle" title="Afficher ou replier la carte des zones">
        <span class="zm-dot"></span>
        <span class="zm-title" id="zm-title">Zones du lac</span>
      </div>
      <div class="zm-actions">
        <button type="button" class="zm-icon-btn" id="zm-expand" title="Agrandir la carte 3D des zones" aria-label="Agrandir la carte 3D des zones">⤢</button>
        <button type="button" class="zm-icon-btn" id="zm-collapse" title="Replier / ouvrir la carte" aria-label="Replier ou ouvrir la carte">${b?`+`:`−`}</button>
      </div>
    </div>
    <div class="zm-body">
      <div class="zm-stage">
        <canvas class="zm-canvas"></canvas>
        <div class="zm-badge" id="zm-badge"></div>
      </div>
      <nav class="zm-chips" aria-label="Choisir une zone ou le lac entier"></nav>
    </div>
  `,document.body.appendChild(T);let ge=T.querySelector(`#zm-title`),_e=T.querySelector(`#zm-badge`),ve=T.querySelector(`.zm-chips`),E=T.querySelector(`.zm-canvas`),D=T.querySelector(`.zm-stage`),ye=T.querySelector(`#zm-expand`),O=T.querySelector(`#zm-collapse`),be=T.querySelector(`#zm-head-toggle`),k=new Map,xe=e=>{if(T.classList.contains(`expanded`)&&$(!1),x&&x(e)===!0){ot(e.id);return}let t=k.get(e.id);t?t.click():window.location.href=e.href};for(let e of y){let t=document.createElement(`a`);t.className=`zm-chip`,t.href=e.href,t.textContent=e.short,t.title=`${e.name} (${e.sub})`,t.addEventListener(`pointerenter`,()=>Q(e.id)),t.addEventListener(`pointerleave`,()=>Q(null)),t.addEventListener(`click`,t=>{x&&x(e)===!0&&(t.preventDefault(),T.classList.contains(`expanded`)&&$(!1),ot(e.id))}),ve.appendChild(t),k.set(e.id,t)}let A=null;try{A=new m({canvas:E,antialias:!0,alpha:!1,powerPreference:`low-power`})}catch{return D.style.display=`none`,{setActive(){}}}A.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),A.setClearColor(`#060f1a`,1),A.outputColorSpace=s,A.toneMapping=4,A.toneMappingExposure=1.12;let j=new u,M=new l(38,1.8,40,6e4),{raw:Se,half:Ce}=le(),N=new p(Ce,142,153,n,t);N.minFilter=N.magFilter=i,N.needsUpdate=!0;let P=document.createElement(`canvas`);P.width=256,P.height=1;let F=P.getContext(`2d`),we=F.createLinearGradient(0,0,256,0);for(let[e,t]of ue)we.addColorStop(e/22,t);F.fillStyle=we,F.fillRect(0,0,256,1);let Te=new te(P);Te.colorSpace=s;let Ee=ae(2),I={uData:{value:N},uRamp:{value:Te},uOrigin:{value:new o(se,ce)},uSize:{value:new o(10575,11400)},uN:{value:new o(142,153)},uExag:{value:36},uTime:{value:1.35},uProgress:{value:1},uExit:{value:0},uDMax:{value:22},uFocusCenter:{value:new o(0,0)},uFocusHalf:{value:new o(0,0)},uFocusRot:{value:new o(1,0)},uFocusMode:{value:0}},De=new c({uniforms:I,transparent:!0,depthWrite:!0,side:2,forceSinglePass:!0,vertexShader:`
      attribute float aSink;
      uniform float uExag;
      varying vec3 vW;
      void main() {
        vec3 p = position;
        p.y = -aSink * uExag;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vW = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:oe});j.add(new h(Ee,De));let Oe=new Map,ke=new g(85,135,24);ke.rotateX(-Math.PI/2);let Ae=new d(58,16);Ae.rotateX(-Math.PI/2);for(let e of y){if(!e.box)continue;let{cx:t,cz:n,len:r,wid:i,theta:a=0}=e.box,o=Math.cos(a),s=Math.sin(a),c=r*.5,l=i*.5,u=[[-c,-l],[c,-l],[c,l],[-c,l],[-c,-l]].map(([e,r])=>[t+e*o-r*s,n+e*s+r*o]),d=[];for(let[e,t]of u)d.push(e,26,t);let te=new _().setAttribute(`position`,new v(d,3)),ne=new re({color:`#7dd3fc`,transparent:!0,opacity:.55}),p=new ie(te,ne);j.add(p);let m=null,g=null;r<1200&&(g=new f({color:`#7dd3fc`,transparent:!0,opacity:.75,side:2,depthWrite:!1,forceSinglePass:!0}),m=new ee,m.add(new h(ke,g),new h(Ae,g)),m.position.set(t,32,n),j.add(m)),Oe.set(e.id,{zone:e,line:p,lMat:ne,marker:m,markerMat:g})}let L=new ee;L.visible=!1,L.renderOrder=8,j.add(L);let R=1450,z=.4,je=[0,0,0];for(let e=0;e<=12;e++){let t=-.4+2*z*e/12;je.push(Math.sin(t)*R,0,Math.cos(t)*R)}let Me=[];for(let e=1;e<=12;e++)Me.push(0,e,e+1);let B=new _;B.setAttribute(`position`,new v(je,3)),B.setIndex(Me);let Ne=new f({color:`#ffd166`,transparent:!0,opacity:.2,side:2,depthWrite:!1,depthTest:!1,forceSinglePass:!0});L.add(new h(B,Ne));let Pe=[Math.sin(-.4)*R,2,Math.cos(-.4)*R,0,2,0,Math.sin(z)*R,2,Math.cos(z)*R],Fe=new _().setAttribute(`position`,new v(Pe,3)),Ie=new re({color:`#ffd166`,transparent:!0,opacity:.88,depthTest:!1});L.add(new ie(Fe,Ie));let Le=new d(105,20);Le.rotateX(-Math.PI/2);let Re=new f({color:`#fffbeb`,transparent:!0,opacity:.96,side:2,depthWrite:!1,depthTest:!1,forceSinglePass:!0});L.add(new h(Le,Re));let V=new h(new g(70,118,24).rotateX(-Math.PI/2),new f({color:`#ffd166`,transparent:!0,opacity:.82,side:2,depthWrite:!1,depthTest:!1,forceSinglePass:!0}));V.visible=!1,V.renderOrder=8,j.add(V);let H=new h(new g(95,148,24).rotateX(-Math.PI/2),new f({color:`#38bdf8`,transparent:!0,opacity:.9,side:2,depthWrite:!1,depthTest:!1,forceSinglePass:!0}));H.visible=!1,H.renderOrder=9,j.add(H);let ze=1e9,Be=1e9,Ve=1e9,He=1e9,Ue=0,We=(e,t)=>{let n=performance.now();if(n-Ue<60||Math.hypot(e.x-ze,e.z-Be)<18&&Math.hypot(t.x-Ve,t.z-He)<18)return;Ue=n,ze=e.x,Be=e.z,Ve=t.x,He=t.z;let r=a.clamp(e.x,-5600,5600),i=a.clamp(e.z,-5900,5900),o=a.clamp(t.x,-5400,5400),s=a.clamp(t.z,-5750,5750),c=t.x-e.x,l=t.z-e.z,u=Math.hypot(c,l);L.position.set(r,54,i),L.rotation.y=Math.atan2(c,l);let d=a.clamp(u/2400,.55,1.55);L.scale.setScalar(d),L.visible=!0,V.position.set(o,46,s),V.visible=!0,!T.classList.contains(`collapsed`)&&!G&&requestAnimationFrame(e=>Xe(e))},U=.08,W=.5,Ge=.08,Ke=.5,G=0,K=!1,qe=performance.now(),q=new e(-120,-240,-150),Je=new e(-120,-240,-150),Ye=()=>{let e=C||S,t=y.find(t=>t.id===e)||y[0];ge.textContent=t.short===`Lac entier`?`Carte des zones · Lac entier`:`Zone : ${t.short}`,_e.textContent=`${t.name} · ${t.sub}`;for(let[e,t]of k)t.classList.toggle(`active`,e===S),t.classList.toggle(`hovered`,e===C&&e!==S);if(t.box){let e=t.box;I.uFocusCenter.value.set(e.cx,e.cz),I.uFocusHalf.value.set(e.len*.5,e.wid*.5),I.uFocusRot.value.set(Math.cos(e.theta||0),Math.sin(e.theta||0)),I.uFocusMode.value=C?2:1,Je.set(e.cx*.18-100,-240,e.cz*.18-120)}else I.uFocusMode.value=0,Je.set(-120,-240,-150);for(let[e,t]of Oe){let n=e===C,r=e===S;t.lMat.color.set(n?`#ffd166`:r?`#38bdf8`:`#7dd3fc`),t.lMat.opacity=n?1:r?.95:.46,t.line.position.y=n?36:r?16:0,t.markerMat&&(t.markerMat.color.set(n?`#ffd166`:r?`#38bdf8`:`#7dd3fc`),t.markerMat.opacity=n?1:r?.95:.68,t.marker.scale.setScalar(n?1.45:r?1.2:1))}Y()},J=()=>{if(T.classList.contains(`collapsed`))return;let e=Math.max(D.clientWidth,160),t=Math.max(D.clientHeight,100);A.setSize(e,t,!1),M.aspect=e/t,M.updateProjectionMatrix()},Xe=e=>{if(T.classList.contains(`collapsed`))return;J(),I.uTime.value=e/1e3,U+=(Ge-U)*.12,W+=(Ke-W)*.12,q.lerp(Je,.12);let t=Math.max(1,1.72/Math.max(M.aspect,.5)),n=(T.classList.contains(`expanded`)?13200:14200)*t;M.position.set(q.x+Math.sin(U)*Math.cos(W)*n,q.y+Math.sin(W)*n,q.z+Math.cos(U)*Math.cos(W)*n),M.lookAt(q),A.render(j,M)},Ze=e=>{G=0,Xe(e);let t=T.classList.contains(`expanded`);(K||t||e-qe<650)&&(G=requestAnimationFrame(Ze))};function Y(){qe=performance.now(),!G&&!T.classList.contains(`collapsed`)&&(G=requestAnimationFrame(Ze))}let Qe=new ne,$e=new o,et=new r(new e(0,1,0),0),X=new e,tt=(e,t)=>{let n=E.getBoundingClientRect();if(!n.width||!n.height||($e.set((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),Qe.setFromCamera($e,M),!Qe.ray.intersectPlane(et,X)))return null;let r=T.classList.contains(`expanded`)?160:280;for(let e of pe){let t=e.box.len<1200?r:0;if(me(X.x,X.z,e.box,t))return e}let i=Math.round((X.x-se)/75),a=Math.round((X.z-ce)/75);return i>=0&&a>=0&&i<142&&a<153&&Se[a*142+i]>0?y[0]:null},nt=!1,rt=0,it=0,Z=0,at=0;E.addEventListener(`pointerdown`,e=>{nt=!0,rt=Z=e.clientX,it=at=e.clientY,Y()}),window.addEventListener(`pointerup`,()=>{nt=!1},{passive:!0}),E.addEventListener(`pointermove`,e=>{if(K=!0,Y(),nt&&Math.hypot(e.clientX-rt,e.clientY-it)>5){Ge=a.clamp(Ge-(e.clientX-Z)*.005,-.65,.85),Ke=a.clamp(Ke+(e.clientY-at)*.004,.26,1.15),Z=e.clientX,at=e.clientY;return}let t=tt(e.clientX,e.clientY);t&&t.id===`lac`&&he?(H.position.set(X.x,48,X.z),H.visible=!0,Q(null),_e.textContent=`Cliquer pour voler vers ce secteur du lac`):(H.visible=!1,Q(t?t.id:null))}),E.addEventListener(`pointerup`,e=>{if(Math.hypot(e.clientX-rt,e.clientY-it)>6)return;let t=tt(e.clientX,e.clientY);t&&(t.id===`lac`&&he?(T.classList.contains(`expanded`)&&$(!1),he({x:X.x,z:X.z})):xe(t))}),T.addEventListener(`pointerenter`,()=>{K=!0,Y()}),T.addEventListener(`pointerleave`,()=>{K=!1,H.visible=!1,Q(null)});function Q(e){C!==e&&(C=e,Ye())}function ot(e){S=e,Ye()}function $(e){T.classList.remove(`collapsed`),T.classList.toggle(`expanded`,e),w.classList.toggle(`open`,e),ye.textContent=e?`⤡`:`⤢`,O.textContent=`−`,setTimeout(()=>{J(),Y()},20)}let st=()=>{if(T.classList.contains(`expanded`)){$(!1);return}let e=T.classList.toggle(`collapsed`);O.textContent=e?`+`:`−`,e||setTimeout(()=>{J(),Y()},20)};return ye.addEventListener(`click`,e=>{e.stopPropagation(),$(!T.classList.contains(`expanded`))}),O.addEventListener(`click`,e=>{e.stopPropagation(),st()}),be.addEventListener(`click`,st),w.addEventListener(`click`,()=>$(!1)),window.addEventListener(`keydown`,e=>{e.key===`Escape`&&T.classList.contains(`expanded`)&&$(!1)}),window.addEventListener(`resize`,()=>{J(),Y()}),Ye(),requestAnimationFrame(e=>Xe(e)),{setActive:ot,setExpanded:$,setCameraPose:We,element:T}}export{b as mountZoneMapNav};