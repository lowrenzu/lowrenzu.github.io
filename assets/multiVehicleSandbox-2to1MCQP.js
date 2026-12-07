import{n as e,r as t,t as n}from"./spatialVehicleAudio-C5Kgfwwq.js";import{D as r,O as i,j as a}from"./three-math-BIK3jXBq.js";import{Pn as o,dn as s,k as c,ot as l,un as u}from"./three-Cb9jm0gg.js";import{t as ee}from"./explorerPhysics-Bp9yA-VH.js";import{i as te,n as ne,r as re,t as d}from"./sandboxRules-DyNMb0vs.js";import{t as ie}from"./preload-helper-7y9sWmk5.js";var f={x:4952.1,z:-294.3,yaw:-2.625},p={x:4915,z:-810,yaw:1.48},m={x:4820,y:48,z:-520,yaw:.42},h=[{name:`Départ · Port de Beaurivage`,x:4880,z:-820},{name:`Balise Est · Seuil de Losa`,x:4540,z:-930},{name:`Bouée Large · Baie Centrale`,x:4230,z:-1060},{name:`Virage Nord · Pointe de Caton`,x:4610,z:-1310},{name:`Arrivée · Chenal de Beaurivage`,x:4935,z:-920}],g=[`Poursuite`,`Vue large`,`Cockpit`];function ae(){if(document.getElementById(`mvs-sandbox-css`))return;let e=document.createElement(`style`);e.id=`mvs-sandbox-css`,e.textContent=`
    body.mvs-active :is(#ui, #top-tools, #hub-panel, #visite-panel, #studio-panel, #fun-panel, #sonar-box, #archeo-card, #version-switcher, #walk-dock, #walk-prompt, #studio-custom-banner, #hud-left, #legend, #read, #btn-profile, #profile-menu) {
      display: none !important;
    }
    #mvs-hud {
      position: fixed;
      bottom: 46px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 55;
      width: min(620px, calc(100vw - 24px));
      padding: 12px 16px;
      border-radius: 12px;
      background-color: rgba(11, 16, 24, 0.86);
      background-image:
        radial-gradient(260px circle at var(--mx, 50%) var(--my, 0%), rgba(125, 196, 242, 0.09), transparent 65%),
        linear-gradient(170deg, rgba(16, 22, 32, 0.86), rgba(10, 14, 21, 0.88));
      backdrop-filter: saturate(160%) blur(20px);
      -webkit-backdrop-filter: saturate(160%) blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.08);
      box-shadow: 0 24px 60px -24px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(255, 255, 255, 0.04);
      color: #f5f7fa;
      display: none;
      flex-direction: column;
      gap: 9px;
      font-weight: 300;
    }
    body.mvs-active #mvs-hud { display: flex; }
    .mvs-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }
    .mvs-telem {
      display: flex;
      align-items: baseline;
      gap: 10px;
      flex-wrap: wrap;
    }
    .mvs-speed {
      font-family: var(--font-num, "Geist Mono Variable", monospace);
      font-variant-numeric: tabular-nums;
      font-size: 22px;
      letter-spacing: -0.02em;
      color: #ffffff;
    }
    .mvs-unit {
      font-family: var(--font-num, "Geist Mono Variable", monospace);
      font-size: 11px;
      color: rgba(226, 233, 242, 0.58);
    }
    .mvs-meta {
      font-family: var(--font-num, "Geist Mono Variable", monospace);
      font-variant-numeric: tabular-nums;
      font-size: 11px;
      color: rgba(226, 233, 242, 0.72);
      padding: 3px 8px;
      border-radius: 6px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
    }
    .mvs-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      padding-top: 8px;
      border-top: 1px solid rgba(255, 255, 255, 0.07);
    }
    .mvs-grp {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .mvs-btn {
      height: 30px;
      padding: 0 11px;
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.09);
      background: rgba(255, 255, 255, 0.045);
      color: rgba(236, 242, 249, 0.86);
      font: inherit;
      font-weight: 300;
      font-size: 11.5px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      transition: color 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s cubic-bezier(0.22, 1, 0.36, 1), background 0.25s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .mvs-btn:hover:not(.active) {
      border-color: rgba(125, 196, 242, 0.50);
      background: rgba(125, 196, 242, 0.14);
      color: #ffffff;
      transform: translateY(-1px);
    }
    .mvs-btn.active {
      border-color: rgba(125, 196, 242, 0.56) !important;
      background: linear-gradient(180deg, rgba(125, 196, 242, 0.26), rgba(125, 196, 242, 0.12)), rgba(14, 22, 34, 0.84) !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 8px 20px -10px rgba(125, 196, 242, 0.62) !important;
      color: #f5f9ff !important;
    }
    .mvs-btn.exit {
      border-color: rgba(248, 113, 113, 0.36);
      background: rgba(248, 113, 113, 0.12);
      color: #fecaca;
    }
    .mvs-btn.exit:hover {
      border-color: rgba(248, 113, 113, 0.62);
      background: rgba(248, 113, 113, 0.22);
      color: #ffffff;
    }
    .mvs-hint {
      font-size: 11px;
      color: rgba(226, 233, 242, 0.56);
    }
    #mvs-touch {
      position: fixed;
      left: max(12px, env(safe-area-inset-left));
      right: max(12px, env(safe-area-inset-right));
      bottom: calc(max(10px, env(safe-area-inset-bottom)) + 28px);
      z-index: 56;
      display: none;
      align-items: flex-end;
      justify-content: space-between;
      gap: 10px;
      pointer-events: none;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
    }
    .mvs-t-grp {
      display: flex;
      align-items: flex-end;
      gap: 8px;
      pointer-events: auto;
      touch-action: none;
    }
    .mvs-t-grid {
      display: grid;
      grid-template-columns: repeat(2, auto);
      gap: 8px;
      align-items: end;
      pointer-events: auto;
      touch-action: none;
    }
    .mvs-t-btn {
      min-width: 58px;
      min-height: 54px;
      padding: 0 12px;
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: linear-gradient(170deg, rgba(16, 22, 32, 0.78), rgba(10, 14, 21, 0.82));
      backdrop-filter: saturate(160%) blur(16px);
      -webkit-backdrop-filter: saturate(160%) blur(16px);
      box-shadow: 0 16px 34px -18px rgba(0, 0, 0, 0.82), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      color: #f5f7fa;
      font: 300 11.5px/1 "IBM Plex Sans Variable", "IBM Plex Sans", system-ui, sans-serif;
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      cursor: pointer;
      touch-action: none;
      transition: transform 0.08s ease, background 0.12s ease, border-color 0.12s ease;
    }
    .mvs-t-btn svg { width: 16px; height: 16px; pointer-events: none; }
    .mvs-t-btn.gas {
      min-width: 68px;
      min-height: 70px;
      background: linear-gradient(180deg, rgba(125, 196, 242, 0.34), rgba(14, 24, 38, 0.90));
      border-color: rgba(125, 196, 242, 0.62);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 14px 28px -14px rgba(125, 196, 242, 0.52);
      color: #f5f9ff;
    }
    .mvs-t-btn.boost {
      border-color: rgba(234, 182, 106, 0.52);
      background: linear-gradient(180deg, rgba(234, 182, 106, 0.18), rgba(12, 17, 25, 0.84));
      color: #fde68a;
    }
    .mvs-t-btn.fly-only[hidden] { display: none; }
    .mvs-t-btn.pressed {
      transform: scale(0.94);
      border-color: rgba(159, 210, 245, 0.84);
      background: linear-gradient(180deg, rgba(125, 196, 242, 0.42), rgba(18, 30, 48, 0.94));
      color: #ffffff;
    }
    @media (max-width: 860px), (max-height: 520px), (pointer: coarse) {
      body.mvs-active #mvs-touch { display: flex; }
      #mvs-hud {
        top: calc(max(10px, env(safe-area-inset-top)) + 64px);
        bottom: auto;
        left: 10px;
        right: 10px;
        width: auto;
        transform: none;
        padding: 8px 10px;
        gap: 6px;
      }
      .mvs-top, .mvs-row {
        flex-wrap: nowrap;
        overflow-x: auto;
        scrollbar-width: none;
        -webkit-overflow-scrolling: touch;
        gap: 6px;
      }
      .mvs-top::-webkit-scrollbar, .mvs-row::-webkit-scrollbar { display: none; }
      .mvs-row { padding-top: 6px; }
      .mvs-telem, .mvs-grp { flex-wrap: nowrap; flex-shrink: 0; gap: 5px; }
      .mvs-speed { font-size: 18px; }
      .mvs-meta { font-size: 10.5px; padding: 2px 6px; white-space: nowrap; }
      .mvs-btn { height: 28px; padding: 0 9px; font-size: 11px; white-space: nowrap; flex-shrink: 0; }
      .mvs-hint { display: none; }
    }
    @media (min-width: 641px) and (max-height: 520px) {
      #mvs-hud {
        top: max(10px, env(safe-area-inset-top));
        left: max(10px, env(safe-area-inset-left));
        right: calc(min(300px, 36vw) + 18px);
        padding: 7px 10px;
        gap: 5px;
      }
      #mvs-touch {
        bottom: calc(max(6px, env(safe-area-inset-bottom)) + 44px);
      }
      .mvs-t-btn { min-width: 52px; min-height: 46px; padding: 0 10px; }
      .mvs-t-btn.gas { min-width: 62px; min-height: 58px; }
    }
    @media (max-height: 480px) and (pointer: coarse) {
      #mvs-touch { bottom: calc(max(6px, env(safe-area-inset-bottom)) + 44px); }
      .mvs-t-btn { min-width: 50px; min-height: 46px; }
      .mvs-t-btn.gas { min-width: 60px; min-height: 58px; }
    }
  `,document.head.appendChild(e)}function _({scene:_,camera:v,controls:y,domElement:oe,sampleSurfaceYAt:b,sampleSdfAt:se,sampleDepthAt:ce,getWaterY:x,buildingCollision:S=null,obstacleIndex:le=null,worldBounds:C=null,onEnter:w,onExit:T,showToast:E}){ae();let D=new o;D.name=`MultiVehicleSandboxRoot`;let O=new o;O.name=`MultiVehicleRegattaGates`,_.add(D,O);let k=new c(`#fff3d6`,0,52,.54,.48,1.5);k.castShadow=!1,D.add(k,k.target);let A=n({camera:v,scene:_,enableEngine:!0}),j={},M=!1,N=`drive`,P=0,F=0,I=!1,ue=-99,L=f.yaw,R=0,z=0,B=0,V=.22,H=11.5,U=!1,W=0,G=0,K=new r(f.x,4,f.z),q=new Set,de={hit:!1,pushX:0,pushZ:0,nx:0,nz:0,kind:``,count:0},fe={hit:!1,pushX:0,pushZ:0,nx:0,nz:0},pe=new r(0,1,0),me=new r,he=new i,ge=new i,_e=new i,J=null,ve=(e,t)=>!C||e>=C.x0&&e<=C.x1&&t>=C.z0&&t<=C.z1,ye=(e,t)=>{if(e===`drive`){let e=t?.userData?.getCarSize?.();return[Math.max(.65,(e?.w||1.85)*.46),Math.max(1.2,(e?.l||4.4)*.47)]}return e===`cycle`?[.42,.95]:[1.4,1.4]},be=(e,t,n,r,i)=>{if(!S)return!1;if(n===`drive`||n===`cycle`){let[a,o]=ye(n,i);return S.hitsOBB?S.hitsOBB(e,t,r,a,o):S(e,t,n===`drive`?1.35:.65)}if(n===`boat`)return S(e,t,1.5);if(n===`fly`){let n=S.buildingHeightAt?.(e,t,2.8)??0;if(!(n>0))return!1;let r=b?.(e,t)??0;return K.y<r+n+1.4}return!1};function xe(e){if(j[e])return j[e];let n=d.find(t=>t.id===e)||d[0],r=e===`cycle`?`#334155`:n.color,i=t(e,r,!0);return i.visible=!1,D.add(i),j[e]=i,i}function Se(e){let t=xe(e);for(let[t,n]of Object.entries(j))n.visible=t===e;return t}function Ce(){let e=new Set;for(;O.children.length;){let t=O.children.pop();t.geometry&&!e.has(t.geometry)&&(e.add(t.geometry),t.geometry.dispose?.()),t.material?.dispose?.()}}function we(){Ce();let e=new l(11,.85,10,28);h.forEach((t,n)=>{let r=(x?.()??0)+2.2,i=n===0,a=new s({color:i?`#34d399`:`#38bdf8`,transparent:!0,opacity:i?.92:.36}),o=new u(e,a);o.position.set(t.x,r+6,t.z),o.userData.gateIdx=n,O.add(o)})}function Te(e,t){for(let n of O.children){let r=n.userData.gateIdx,i=r===e,a=r<e;n.material.color.set(a?`#64748b`:i?`#fbbf24`:`#38bdf8`),n.material.opacity=a?.16:i?.95:.34;let o=i?1+Math.sin(t*4.5)*.08:1;n.scale.setScalar(o)}}let Y=document.createElement(`section`);Y.id=`mvs-hud`,Y.setAttribute(`aria-label`,`Contrôles Multi-Véhicules 3D`),Y.innerHTML=`
    <div class="mvs-top">
      <div class="mvs-telem">
        <div><span class="mvs-speed" id="mvs-spd">0</span> <span class="mvs-unit" id="mvs-unit">km/h</span></div>
        <span class="mvs-meta" id="mvs-veh-name">Voiture · Sanguinet Cabrio 40</span>
        <span class="mvs-meta" id="mvs-env-meta">Sol +0,0 m</span>
        <span class="mvs-meta" id="mvs-race-meta" hidden>Bouée 1/5 · 0,00 s</span>
      </div>
      <div class="mvs-grp">
        <button type="button" class="mvs-btn" id="mvs-cam-btn">Poursuite</button>
        <button type="button" class="mvs-btn" id="mvs-car-btn">Modèle (G)</button>
        <button type="button" class="mvs-btn" id="mvs-light-btn" title="Phares (L)">Phares</button>
        <button type="button" class="mvs-btn active" id="mvs-mute-btn" title="Audio 3D (N)">Son</button>
        <button type="button" class="mvs-btn" id="mvs-race-btn">Régate Chrono</button>
        <button type="button" class="mvs-btn exit" id="mvs-exit-btn">Quitter</button>
      </div>
    </div>
    <div class="mvs-row">
      <div class="mvs-grp" id="mvs-veh-btns">
        ${d.map(e=>`<button type="button" class="mvs-btn" data-mvs="${e.id}">${e.key} · ${e.label}</button>`).join(``)}
      </div>
      <span class="mvs-hint" id="mvs-hint">ZQSD / Flèches · Shift Turbo · C / Espace Vol hélico</span>
    </div>
  `,document.body.appendChild(Y);let X=document.createElement(`div`);X.id=`mvs-touch`,X.setAttribute(`aria-label`,`Commandes tactiles du véhicule`),X.innerHTML=`
    <div class="mvs-t-grp">
      <button type="button" class="mvs-t-btn" data-key="ArrowLeft" aria-label="Tourner à gauche">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
        <span>Gauche</span>
      </button>
      <button type="button" class="mvs-t-btn" data-key="ArrowRight" aria-label="Tourner à droite">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
        <span>Droite</span>
      </button>
    </div>
    <div class="mvs-t-grid">
      <button type="button" class="mvs-t-btn fly-only" data-key="Space" hidden aria-label="Monter"><span>Monter</span></button>
      <button type="button" class="mvs-t-btn fly-only" data-key="KeyC" hidden aria-label="Descendre"><span>Desc.</span></button>
      <button type="button" class="mvs-t-btn boost" data-key="ShiftLeft" aria-label="Turbo"><span>Turbo</span></button>
      <button type="button" class="mvs-t-btn gas" data-key="ArrowUp" aria-label="Accélérer"><span>Gaz</span></button>
      <button type="button" class="mvs-t-btn" data-key="ArrowDown" aria-label="Reculer" style="grid-column:2"><span>Recul</span></button>
    </div>
  `,document.body.appendChild(X);let Ee=[...X.querySelectorAll(`.mvs-t-btn`)],De=[...X.querySelectorAll(`.fly-only`)],Oe=()=>{for(let e of Ee)e.classList.remove(`pressed`),e.dataset.key&&q.delete(e.dataset.key)};for(let e of Ee){let t=e.dataset.key;if(!t)continue;let n=n=>{n.preventDefault(),n.stopPropagation();try{e.setPointerCapture(n.pointerId)}catch{}q.add(t),e.classList.add(`pressed`)},r=n=>{n.preventDefault(),q.delete(t),e.classList.remove(`pressed`)};e.addEventListener(`pointerdown`,n),e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`lostpointercapture`,r)}window.addEventListener(`blur`,Oe);let ke=Y.querySelector(`#mvs-spd`),Ae=Y.querySelector(`#mvs-unit`),je=Y.querySelector(`#mvs-veh-name`),Me=Y.querySelector(`#mvs-env-meta`),Ne=Y.querySelector(`#mvs-race-meta`),Pe=Y.querySelector(`#mvs-cam-btn`),Fe=Y.querySelector(`#mvs-car-btn`),Ie=Y.querySelector(`#mvs-light-btn`),Le=Y.querySelector(`#mvs-mute-btn`),Re=Y.querySelector(`#mvs-race-btn`),ze=Y.querySelector(`#mvs-hint`),Be=[...Y.querySelectorAll(`[data-mvs]`)];function Z(){let t=d.find(e=>e.id===N)||d[0];Be.forEach(e=>e.classList.toggle(`active`,e.dataset.mvs===N)),Ae.textContent=t.unit,Fe.style.display=N===`drive`?``:`none`,Ie.style.display=N===`drive`||N===`cycle`?``:`none`,Ie.classList.toggle(`active`,I),Ie.setAttribute(`aria-pressed`,String(I));let n=!A.getMuted();Le.classList.toggle(`active`,n),Le.setAttribute(`aria-pressed`,String(n)),Pe.textContent=g[F];let r=e[P]?.label||`Golf R`;je.textContent=N===`drive`?`Voiture · ${r}`:t.label,ze.textContent=N===`fly`?`ZQSD diriger · Espace / E monter · C / Ctrl descendre · Shift Turbo · N Son`:N===`boat`?`ZQSD naviguer sur le lac · Shift Turbo · M Véhicule · N Son`:`ZQSD / Flèches · Shift Turbo · L Phares · G Modèle · N Son`,Re.classList.toggle(`active`,!!J),Ne.hidden=!J,De.forEach(e=>{e.hidden=N!==`fly`})}function Ve(e,t=!1){let n=x?.()??0,r=se?.(K.x,K.z)??0;if(e===`boat`)!t||r<=.6?(K.set(p.x,n+.08,p.z),L=p.yaw):K.y=n+.08,H=14.5;else if(e===`fly`)t?K.y=Math.max(K.y+24,n+28):(K.set(m.x,m.y,m.z),L=m.yaw),H=13.5;else{let i=xe(e);if(!t||r>=.25||!ve(K.x,K.z)){let e=Math.max(b?.(f.x,f.z)??4,n+.2);K.set(f.x,e,f.z),L=f.yaw}else if(be(K.x,K.z,e,L,i)){let t=(t,n)=>ve(t,n)&&re(e,se?.(t,n)??0),[r,a]=S?.findClearPoint?.(K.x,K.z,2.6,t)||[f.x,f.z],o=be(r,a,e,L,i)||!t(r,a),s=o?f.x:r,c=o?f.z:a;o&&(L=f.yaw),K.set(s,Math.max(b?.(s,c)??4,n+.2),c)}else K.y=Math.max(b?.(K.x,K.z)??4,n+.1);H=e===`cycle`?6.4:9.5}R=0,z=0,B=e===`fly`?.42:e===`cycle`?.34:.22,V=e===`fly`?.19:.22}function He(){I=!I,j.drive?.userData?.setHeadlights?.(I),Z(),E?.(I?`Phares allumés`:`Phares éteints`)}function Ue(){let e=A.setMuted(!A.getMuted());Z(),E?.(e?`Audio coupé`:`Audio 3D activé`)}function Q(e){if(!d.some(t=>t.id===e))return;N=e;let t=Se(e);e===`drive`&&t.userData?.setHeadlights?.(I),Ve(e,M),t.position.copy(K),t.rotation.set(0,L,0,`YXZ`),Z()}function We(){let t=j.drive;if(!t?.userData?.setCarModel)return;P=(P+1)%e.length;let n=t.userData.setCarModel(P);t.userData?.setHeadlights?.(I),Z(),E?.(`Modèle : ${n?.label||e[P].label}`)}function Ge(){M?(N!==`boat`&&N!==`fly`&&Q(`boat`),K.set(p.x,(x?.()??0)+.08,p.z),L=p.yaw,R=0,we(),J={gateIdx:0,startMs:performance.now()},Z(),E?.(`Régate lancée : passez les ${h.length} bouées de la baie`)):Je(`boat`,{startRegatta:!0})}function Ke(){J=null,Ce(),Z()}function qe(){let e=Math.cos(V)*H;v.position.set(K.x-Math.sin(L+B)*e,K.y+Math.sin(V)*H+(N===`fly`?3.2:1.8),K.z-Math.cos(L+B)*e);let t=N===`fly`?2.45:1.3;v.lookAt(K.x,K.y+t,K.z),y.target.set(K.x,K.y+t,K.z)}function Je(e=`drive`,{startRegatta:t=!1}={}){M||(M=!0,w?.(),y.enabled=!1,document.body.classList.add(`mvs-active`)),A.setActive(!0),Q(d.some(t=>t.id===e)?e:`drive`),qe(),t&&Ge()}function Ye(){if(M){M=!1,U=!1,Oe(),q.clear(),A.setActive(!1),k.intensity=0,Ke();for(let e of Object.values(j))e.visible=!1;document.body.classList.remove(`mvs-active`),y.enabled=!0,y.target.set(K.x,Math.max(0,K.y),K.z),v.position.set(K.x-Math.sin(L)*44,Math.max(18,K.y+24),K.z-Math.cos(L)*44),y.update(),T?.()}}Be.forEach(e=>e.addEventListener(`click`,()=>Q(e.dataset.mvs))),Pe.addEventListener(`click`,()=>{F=(F+1)%g.length,Z()}),Fe.addEventListener(`click`,We),Ie.addEventListener(`click`,He),Le.addEventListener(`click`,Ue),Re.addEventListener(`click`,()=>{J?Ke():Ge()}),Y.querySelector(`#mvs-exit-btn`).addEventListener(`click`,Ye),oe.addEventListener(`pointerdown`,e=>{M&&e.button===0&&(U=!0,W=e.clientX,G=e.clientY)}),window.addEventListener(`pointermove`,e=>{M&&U&&(B-=(e.clientX-W)*.0046,V=a.clamp(V+(e.clientY-G)*.0038,.05,1.08),W=e.clientX,G=e.clientY)}),window.addEventListener(`pointerup`,()=>{U=!1}),oe.addEventListener(`wheel`,e=>{M&&F!==2&&(e.preventDefault(),H=a.clamp(H+e.deltaY*.012,5.5,44))},{passive:!1}),window.addEventListener(`keydown`,e=>{if(!M)return;let t=document.activeElement?.tagName;if(t!==`INPUT`&&t!==`TEXTAREA`&&t!==`SELECT`){if(e.code===`Escape`)e.preventDefault(),Ye();else if(e.code===`Digit1`)Q(`drive`);else if(e.code===`Digit2`)Q(`boat`);else if(e.code===`Digit3`)Q(`fly`);else if(e.code===`Digit4`)Q(`cycle`);else if(e.code===`KeyM`){let e=(d.findIndex(e=>e.id===N)+1)%d.length;Q(d[e].id)}else e.code===`KeyG`&&N===`drive`?We():e.code===`KeyL`&&(N===`drive`||N===`cycle`)?He():e.code===`KeyN`?Ue():e.code===`KeyV`?(F=(F+1)%g.length,Z()):(q.add(e.code),[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`].includes(e.code)&&e.preventDefault())}},!0),window.addEventListener(`keyup`,e=>q.delete(e.code));let Xe=new r,$=new r;function Ze(t,n=performance.now()*.001){if(!M)return!1;let r=Math.min(Math.max(t,0)/1e3,.05),i=xe(N),o=q.has(`KeyW`)||q.has(`ArrowUp`)?1:0,s=q.has(`KeyS`)||q.has(`ArrowDown`)?1:0,c=q.has(`KeyA`)||q.has(`ArrowLeft`)?1:0,l=q.has(`KeyD`)||q.has(`ArrowRight`)?1:0,u=q.has(`ShiftLeft`)||q.has(`ShiftRight`),d=N!==`fly`&&q.has(`Space`),f=o-s,p=N===`drive`&&e[P]?.maxMul||1;R=ee(R,f,r,N,d,u,p);let m=c-l;z+=(m-z)*Math.min(1,r*(m?7.5:10.5));let g=N===`fly`?1:Math.min(1,Math.abs(R)/2.2)*(R>=0?1:-1);L+=z*(N===`boat`?1.45:N===`fly`?1.75:2.15)/(1+Math.abs(R)*.035)*g*r;let ae=Math.abs(R*r),_=Math.max(1,Math.min(8,Math.ceil(ae/.45))),oe=r/_,[C,w]=ye(N,i),T=(e,t)=>ve(e,t)&&re(N,se?.(e,t)??0),D=(e,t)=>T(e,t)&&!be(e,t,N,L,i);for(let e=0;e<_;e++){let e=K.x+Math.sin(L)*R*oe,t=K.z+Math.cos(L)*R*oe;if(N===`drive`||N===`cycle`){if(!T(e,t)){if(T(e,K.z))t=K.z,R*=.85;else if(T(K.x,t))e=K.x,R*=.85;else{R=Math.abs(R)>3?-R*.24:0;break}}if(S?.resolveBuildingOBB){let r=N===`drive`?.38:.22,i=S.resolveBuildingOBB(e,t,L,C,w,r,fe);if(i.hit){let r=e+i.pushX,a=t+i.pushZ;T(r,a)?(e=r,t=a):(e=K.x,t=K.z);let o=Math.abs(R),s=Math.sin(L)*R,c=Math.cos(L)*R,l=s*i.nx+c*i.nz,u=o>.05?Math.abs(l)/o:1;if(o>2.2&&n-ue>.25){ue=n;let r=Math.sin(L),i=Math.cos(L);A.playImpactAt(e+r*w,K.y+.65,t+i*w,Math.min(1,o/18))}if(K.x=e,K.z=t,l<0){if(u>.55){R=o>3?-R*.22:0;break}R*=.78}}else K.x=e,K.z=t}else if(D(e,t))K.x=e,K.z=t;else{R=Math.abs(R)>3?-R*.22:0;break}}else if(D(e,t))K.x=e,K.z=t;else if(D(e,K.z))K.x=e,R*=.85;else if(D(K.x,t))K.z=t,R*=.85;else{R=Math.abs(R)>3?-R*.22:0;break}if((N===`drive`||N===`cycle`)&&le){let e=le.resolveCarOBB(K.x,K.z,L,C,w,de);if(e.hit){let t=K.x+e.pushX,r=K.z+e.pushZ;D(t,r)&&(K.x=t,K.z=r);let i=Math.abs(R),a=Math.sin(L)*R,o=Math.cos(L)*R,s=a*e.nx+o*e.nz,c=i>.05?Math.abs(s)/i:1;if(i>2.2&&n-ue>.25&&(ue=n,A.playImpactAt(K.x,K.y+.6,K.z,Math.min(1,i/16))),s<0&&(R=c>.52?i>3?-R*.22:0:R*.7),c>.52)break}}}let O=x?.()??0,j=b?.(K.x,K.z)??0;if(N===`boat`){let e=O+.06+Math.sin(n*2.2)*.06;K.y+=(e-K.y)*Math.min(1,r*10),i.userData.updateWake?.(r,R,z,n)}else if(N===`fly`){let e=(q.has(`Space`)||q.has(`KeyE`)?1:0)-(q.has(`KeyC`)||q.has(`ControlLeft`)?1:0),t=S?.buildingHeightAt?.(K.x,K.z,2.8)??0,a=Math.max(O,j+t)+2.2;K.y=te(K.y,a,e,r),i.userData.updateHeli?i.userData.updateHeli(r,R,z,e,n):i.userData.rotor&&(i.userData.rotor.rotation.y+=r*24)}else{let e=Math.max(j,O+.08);if(K.y+=(e-K.y)*Math.min(1,r*16),N===`drive`)i.userData.updateSuspension?.(r,R,z,d,u);else if(i.userData.updateCycle)i.userData.updateCycle(r,R,z);else if(i.userData.wheels)for(let e of i.userData.wheels)e.rotation.x+=R*r*2.4}if(i.position.copy(K),N===`drive`||N===`cycle`){let e=Math.sin(L),t=Math.cos(L),n=b?.(K.x+e*1.4,K.z+t*1.4)??j,o=b?.(K.x-e*1.4,K.z-t*1.4)??j,s=b?.(K.x-t*.9,K.z+e*.9)??j,c=b?.(K.x+t*.9,K.z-e*.9)??j,l=a.clamp((n-o)/2.8,-.22,.22),u=a.clamp((s-c)/1.8,-.22,.22);me.set(-e*l+t*u,1,-t*l-e*u).normalize(),he.setFromAxisAngle(pe,L),ge.setFromUnitVectors(pe,me),_e.multiplyQuaternions(ge,he),i.quaternion.slerp(_e,Math.min(1,r*12))}else i.rotation.order=`YXZ`,i.rotation.y=L,i.rotation.x=0,i.rotation.z=0;if(k.intensity+=(((N===`drive`||N===`cycle`)&&I?N===`drive`?20:10:0)-k.intensity)*Math.min(1,r*12),k.intensity>.05){let e=Math.sin(L),t=Math.cos(L),n=N===`drive`?1.75:.75;k.position.set(K.x+e*n,K.y+.85,K.z+t*n),k.target.position.set(K.x+e*20,K.y-.35,K.z+t*20),k.target.updateMatrixWorld()}A.update({kind:N,speed:R,boost:u}),!U&&Math.abs(R)>1.5&&F!==2&&(B*=Math.max(0,1-r*2.5));let W=N===`fly`?2.45:1.3;if(F===2)v.position.set(K.x+Math.sin(L)*.8,K.y+(N===`fly`?2.6:1.45),K.z+Math.cos(L)*.8),$.set(K.x+Math.sin(L)*32,K.y+(N===`fly`?1.8:1.1),K.z+Math.cos(L)*32),v.lookAt($),y.target.copy($);else{let e=F===1?H*1.65:H,t=L+B,n=Math.cos(V),i=Math.sin(V),a=Math.sin(t),o=Math.cos(t),s=e;if(S){let t=n*e,r=K.x-a*t,c=K.y+i*e+(N===`fly`?3.2:1.8),l=K.z-o*t;if(S.castCameraRay){let t=S.castCameraRay(K.x,K.y+W,K.z,r,c,l,j,.78);t<1&&(s=Math.max(2.5,e*t))}else{let t=.2*e;for(let r=0;r<12;r++){let i=e*(.2+r/11*.8),c=n*i;if(S(K.x-a*c,K.z-o*c,.85)){s=Math.max(2.6,t-.5);break}t=i}}}let c=n*s,l=s<e*.7?(e*.7-s)*.45:0,u=K.x-a*c,ee=K.z-o*c,te=b?.(u,ee)??j;Xe.set(u,Math.max(Math.max(O,te)+1.1,K.y+i*s+l+(N===`fly`?3.2:1.8)),ee),v.position.lerp(Xe,Math.min(1,r*10)),S&&N!==`fly`&&S(v.position.x,v.position.z,.6)&&v.position.copy(Xe),$.set(K.x+Math.sin(L)*2.5,K.y+W,K.z+Math.cos(L)*2.5),v.lookAt($),y.target.copy($)}let G=Math.round(N===`boat`?Math.abs(R)*1.94384:Math.abs(R)*3.6);ke.textContent=`${G}`;let Se=ce?.(K.x,K.z)??0;if(Me.textContent=N===`fly`?`Alt. ${Math.max(0,K.y-Math.max(O,j)).toFixed(1).replace(`.`,`,`)} m`:Se>.05?`Fond -${Se.toFixed(1).replace(`.`,`,`)} m`:`Sol +${Math.max(0,K.y-O).toFixed(1).replace(`.`,`,`)} m`,J){let e=(performance.now()-J.startMs)/1e3;Ne.textContent=`Bouée ${J.gateIdx+1}/${h.length} · ${e.toFixed(2).replace(`.`,`,`)} s`,Te(J.gateIdx,n);let t=h[J.gateIdx];if(t&&Math.hypot(K.x-t.x,K.z-t.z)<42){if(A.playChimeAt(t.x,O+2,t.z),J.gateIdx++,J.gateIdx>=h.length){let t=Number(e.toFixed(2));Ke(),E?.(`Régate terminée en ${ne(`regate_baie`,t)} !`),ie(async()=>{let{submitArcadeScore:e}=await import(`./supabaseClient-Se9WIilh.js`);return{submitArcadeScore:e}},[]).then(({submitArcadeScore:e})=>e({boardId:`regate_baie`,metricValue:t,lowerIsBetter:!0,vehicleLabel:N===`fly`?`Hélicoptère`:`Bateau Hors-Bord`})).catch(()=>{})}else E?.(`Bouée ${J.gateIdx}/${h.length} validée · Suivante : ${h[J.gateIdx].name}`)}}return!0}return{get active(){return M},get kind(){return N},enter:Je,exit:Ye,switchVehicle:Q,startRegatta:Ge,stopRegatta:Ke,step:Ze}}export{d as VEHICLE_SPECS,_ as createMultiVehicleSandbox,ne as formatArcadeValue,re as isVehicleTerrainAllowed,te as stepHeliAltitude};