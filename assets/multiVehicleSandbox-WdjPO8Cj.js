import{n as e,r as t,t as n}from"./spatialVehicleAudio-JSlSTV6b.js";import{D as r,O as i,j as a}from"./three-math-BIK3jXBq.js";import{Pn as o,dn as s,k as c,ot as l,un as u}from"./three-Cb9jm0gg.js";import{t as ee}from"./explorerPhysics-BmohADwj.js";import{i as te,n as ne,r as re,t as d}from"./sandboxRules-DyNMb0vs.js";import{t as ie}from"./preload-helper-7y9sWmk5.js";var f={x:4952.1,z:-294.3,yaw:-2.625},p={x:4915,z:-810,yaw:1.48},m={x:4820,y:48,z:-520,yaw:.42},h=[{name:`Départ · Port de Beaurivage`,x:4880,z:-820},{name:`Balise Est · Seuil de Losa`,x:4540,z:-930},{name:`Bouée Large · Baie Centrale`,x:4230,z:-1060},{name:`Virage Nord · Pointe de Caton`,x:4610,z:-1310},{name:`Arrivée · Chenal de Beaurivage`,x:4935,z:-920}],g=[`Poursuite`,`Vue large`,`Cockpit`];function ae(){if(document.getElementById(`mvs-sandbox-css`))return;let e=document.createElement(`style`);e.id=`mvs-sandbox-css`,e.textContent=`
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
      background:
        radial-gradient(90% 60% at 100% 0%, rgba(125, 196, 242, 0.10), transparent 70%),
        linear-gradient(170deg, rgba(16, 22, 32, 0.80), rgba(10, 14, 21, 0.80));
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
      border-color: transparent !important;
      background: #f2f5f8 !important;
      box-shadow: none !important;
      color: #0a0f16 !important;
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
  `,document.head.appendChild(e)}function _({scene:_,camera:v,controls:y,domElement:b,sampleSurfaceYAt:x,sampleSdfAt:oe,sampleDepthAt:se,getWaterY:ce,buildingCollision:S=null,obstacleIndex:le=null,worldBounds:C=null,onEnter:w,onExit:T,showToast:E}){ae();let D=new o;D.name=`MultiVehicleSandboxRoot`;let O=new o;O.name=`MultiVehicleRegattaGates`,_.add(D,O);let k=new c(`#fff3d6`,0,52,.54,.48,1.5);k.castShadow=!1,D.add(k,k.target);let A=n({camera:v,scene:_,enableEngine:!0}),j={},M=!1,N=`drive`,P=0,F=0,I=!1,L=-99,R=f.yaw,z=0,B=0,V=0,H=.22,U=11.5,W=!1,G=0,K=0,q=new r(f.x,4,f.z),J=new Set,ue={hit:!1,pushX:0,pushZ:0,nx:0,nz:0,kind:``,count:0},de={hit:!1,pushX:0,pushZ:0,nx:0,nz:0},fe=new r(0,1,0),pe=new r,me=new i,he=new i,ge=new i,Y=null,_e=(e,t)=>!C||e>=C.x0&&e<=C.x1&&t>=C.z0&&t<=C.z1,ve=(e,t)=>{if(e===`drive`){let e=t?.userData?.getCarSize?.();return[Math.max(.65,(e?.w||1.85)*.46),Math.max(1.2,(e?.l||4.4)*.47)]}return e===`cycle`?[.42,.95]:[1.4,1.4]},ye=(e,t,n,r,i)=>{if(!S)return!1;if(n===`drive`||n===`cycle`){let[a,o]=ve(n,i);return S.hitsOBB?S.hitsOBB(e,t,r,a,o):S(e,t,n===`drive`?1.35:.65)}if(n===`boat`)return S(e,t,1.5);if(n===`fly`){let n=S.buildingHeightAt?.(e,t,2.8)??0;if(!(n>0))return!1;let r=x?.(e,t)??0;return q.y<r+n+1.4}return!1};function be(e){if(j[e])return j[e];let n=d.find(t=>t.id===e)||d[0],r=e===`cycle`?`#334155`:n.color,i=t(e,r,!0);return i.visible=!1,D.add(i),j[e]=i,i}function xe(e){let t=be(e);for(let[t,n]of Object.entries(j))n.visible=t===e;return t}function Se(){let e=new Set;for(;O.children.length;){let t=O.children.pop();t.geometry&&!e.has(t.geometry)&&(e.add(t.geometry),t.geometry.dispose?.()),t.material?.dispose?.()}}function Ce(){Se();let e=new l(11,.85,10,28);h.forEach((t,n)=>{let r=(ce?.()??0)+2.2,i=n===0,a=new s({color:i?`#34d399`:`#38bdf8`,transparent:!0,opacity:i?.92:.36}),o=new u(e,a);o.position.set(t.x,r+6,t.z),o.userData.gateIdx=n,O.add(o)})}function we(e,t){for(let n of O.children){let r=n.userData.gateIdx,i=r===e,a=r<e;n.material.color.set(a?`#64748b`:i?`#fbbf24`:`#38bdf8`),n.material.opacity=a?.16:i?.95:.34;let o=i?1+Math.sin(t*4.5)*.08:1;n.scale.setScalar(o)}}let X=document.createElement(`section`);X.id=`mvs-hud`,X.setAttribute(`aria-label`,`Contrôles Multi-Véhicules 3D`),X.innerHTML=`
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
  `,document.body.appendChild(X);let Te=X.querySelector(`#mvs-spd`),Ee=X.querySelector(`#mvs-unit`),De=X.querySelector(`#mvs-veh-name`),Oe=X.querySelector(`#mvs-env-meta`),ke=X.querySelector(`#mvs-race-meta`),Ae=X.querySelector(`#mvs-cam-btn`),je=X.querySelector(`#mvs-car-btn`),Me=X.querySelector(`#mvs-light-btn`),Ne=X.querySelector(`#mvs-mute-btn`),Pe=X.querySelector(`#mvs-race-btn`),Fe=X.querySelector(`#mvs-hint`),Ie=[...X.querySelectorAll(`[data-mvs]`)];function Z(){let t=d.find(e=>e.id===N)||d[0];Ie.forEach(e=>e.classList.toggle(`active`,e.dataset.mvs===N)),Ee.textContent=t.unit,je.style.display=N===`drive`?``:`none`,Me.style.display=N===`drive`||N===`cycle`?``:`none`,Me.classList.toggle(`active`,I),Me.setAttribute(`aria-pressed`,String(I));let n=!A.getMuted();Ne.classList.toggle(`active`,n),Ne.setAttribute(`aria-pressed`,String(n)),Ae.textContent=g[F];let r=e[P]?.label||`Golf R`;De.textContent=N===`drive`?`Voiture · ${r}`:t.label,Fe.textContent=N===`fly`?`ZQSD diriger · Espace / E monter · C / Ctrl descendre · Shift Turbo · N Son`:N===`boat`?`ZQSD naviguer sur le lac · Shift Turbo · M Véhicule · N Son`:`ZQSD / Flèches · Shift Turbo · L Phares · G Modèle · N Son`,Pe.classList.toggle(`active`,!!Y),ke.hidden=!Y}function Le(e,t=!1){let n=ce?.()??0,r=oe?.(q.x,q.z)??0;if(e===`boat`)!t||r<=.6?(q.set(p.x,n+.08,p.z),R=p.yaw):q.y=n+.08,U=14.5;else if(e===`fly`)t?q.y=Math.max(q.y+24,n+28):(q.set(m.x,m.y,m.z),R=m.yaw),U=13.5;else{let i=be(e);if(!t||r>=.25||!_e(q.x,q.z)){let e=Math.max(x?.(f.x,f.z)??4,n+.2);q.set(f.x,e,f.z),R=f.yaw}else if(ye(q.x,q.z,e,R,i)){let t=(t,n)=>_e(t,n)&&re(e,oe?.(t,n)??0),[r,a]=S?.findClearPoint?.(q.x,q.z,2.6,t)||[f.x,f.z],o=ye(r,a,e,R,i)||!t(r,a),s=o?f.x:r,c=o?f.z:a;o&&(R=f.yaw),q.set(s,Math.max(x?.(s,c)??4,n+.2),c)}else q.y=Math.max(x?.(q.x,q.z)??4,n+.1);U=e===`cycle`?6.4:9.5}z=0,B=0,V=e===`fly`?.42:e===`cycle`?.34:.22,H=e===`fly`?.19:.22}function Re(){I=!I,j.drive?.userData?.setHeadlights?.(I),Z(),E?.(I?`Phares allumés`:`Phares éteints`)}function ze(){let e=A.setMuted(!A.getMuted());Z(),E?.(e?`Audio coupé`:`Audio 3D activé`)}function Q(e){if(!d.some(t=>t.id===e))return;N=e;let t=xe(e);e===`drive`&&t.userData?.setHeadlights?.(I),Le(e,M),t.position.copy(q),t.rotation.set(0,R,0,`YXZ`),Z()}function Be(){let t=j.drive;if(!t?.userData?.setCarModel)return;P=(P+1)%e.length;let n=t.userData.setCarModel(P);t.userData?.setHeadlights?.(I),Z(),E?.(`Modèle : ${n?.label||e[P].label}`)}function Ve(){M?(N!==`boat`&&N!==`fly`&&Q(`boat`),q.set(p.x,(ce?.()??0)+.08,p.z),R=p.yaw,z=0,Ce(),Y={gateIdx:0,startMs:performance.now()},Z(),E?.(`Régate lancée : passez les ${h.length} bouées de la baie`)):We(`boat`,{startRegatta:!0})}function He(){Y=null,Se(),Z()}function Ue(){let e=Math.cos(H)*U;v.position.set(q.x-Math.sin(R+V)*e,q.y+Math.sin(H)*U+(N===`fly`?3.2:1.8),q.z-Math.cos(R+V)*e);let t=N===`fly`?2.45:1.3;v.lookAt(q.x,q.y+t,q.z),y.target.set(q.x,q.y+t,q.z)}function We(e=`drive`,{startRegatta:t=!1}={}){M||(M=!0,w?.(),y.enabled=!1,document.body.classList.add(`mvs-active`)),A.setActive(!0),Q(d.some(t=>t.id===e)?e:`drive`),Ue(),t&&Ve()}function Ge(){if(M){M=!1,W=!1,J.clear(),A.setActive(!1),k.intensity=0,He();for(let e of Object.values(j))e.visible=!1;document.body.classList.remove(`mvs-active`),y.enabled=!0,y.target.set(q.x,Math.max(0,q.y),q.z),v.position.set(q.x-Math.sin(R)*44,Math.max(18,q.y+24),q.z-Math.cos(R)*44),y.update(),T?.()}}Ie.forEach(e=>e.addEventListener(`click`,()=>Q(e.dataset.mvs))),Ae.addEventListener(`click`,()=>{F=(F+1)%g.length,Z()}),je.addEventListener(`click`,Be),Me.addEventListener(`click`,Re),Ne.addEventListener(`click`,ze),Pe.addEventListener(`click`,()=>{Y?He():Ve()}),X.querySelector(`#mvs-exit-btn`).addEventListener(`click`,Ge),b.addEventListener(`pointerdown`,e=>{M&&e.button===0&&(W=!0,G=e.clientX,K=e.clientY)}),window.addEventListener(`pointermove`,e=>{M&&W&&(V-=(e.clientX-G)*.0046,H=a.clamp(H+(e.clientY-K)*.0038,.05,1.08),G=e.clientX,K=e.clientY)}),window.addEventListener(`pointerup`,()=>{W=!1}),b.addEventListener(`wheel`,e=>{M&&F!==2&&(e.preventDefault(),U=a.clamp(U+e.deltaY*.012,5.5,44))},{passive:!1}),window.addEventListener(`keydown`,e=>{if(!M)return;let t=document.activeElement?.tagName;if(t!==`INPUT`&&t!==`TEXTAREA`&&t!==`SELECT`){if(e.code===`Escape`)e.preventDefault(),Ge();else if(e.code===`Digit1`)Q(`drive`);else if(e.code===`Digit2`)Q(`boat`);else if(e.code===`Digit3`)Q(`fly`);else if(e.code===`Digit4`)Q(`cycle`);else if(e.code===`KeyM`){let e=(d.findIndex(e=>e.id===N)+1)%d.length;Q(d[e].id)}else e.code===`KeyG`&&N===`drive`?Be():e.code===`KeyL`&&(N===`drive`||N===`cycle`)?Re():e.code===`KeyN`?ze():e.code===`KeyV`?(F=(F+1)%g.length,Z()):(J.add(e.code),[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`].includes(e.code)&&e.preventDefault())}},!0),window.addEventListener(`keyup`,e=>J.delete(e.code));let Ke=new r,$=new r;function qe(t,n=performance.now()*.001){if(!M)return!1;let r=Math.min(Math.max(t,0)/1e3,.05),i=be(N),o=J.has(`KeyW`)||J.has(`ArrowUp`)?1:0,s=J.has(`KeyS`)||J.has(`ArrowDown`)?1:0,c=J.has(`KeyA`)||J.has(`ArrowLeft`)?1:0,l=J.has(`KeyD`)||J.has(`ArrowRight`)?1:0,u=J.has(`ShiftLeft`)||J.has(`ShiftRight`),d=N!==`fly`&&J.has(`Space`),f=o-s,p=N===`drive`&&e[P]?.maxMul||1;z=ee(z,f,r,N,d,u,p);let m=c-l;B+=(m-B)*Math.min(1,r*(m?7.5:10.5));let g=N===`fly`?1:Math.min(1,Math.abs(z)/2.2)*(z>=0?1:-1);R+=B*(N===`boat`?1.45:N===`fly`?1.75:2.15)/(1+Math.abs(z)*.035)*g*r;let ae=Math.abs(z*r),_=Math.max(1,Math.min(8,Math.ceil(ae/.45))),b=r/_,[C,w]=ve(N,i),T=(e,t)=>_e(e,t)&&re(N,oe?.(e,t)??0),D=(e,t)=>T(e,t)&&!ye(e,t,N,R,i);for(let e=0;e<_;e++){let e=q.x+Math.sin(R)*z*b,t=q.z+Math.cos(R)*z*b;if(N===`drive`||N===`cycle`){if(!T(e,t)){if(T(e,q.z))t=q.z,z*=.85;else if(T(q.x,t))e=q.x,z*=.85;else{z=Math.abs(z)>3?-z*.24:0;break}}if(S?.resolveBuildingOBB){let r=N===`drive`?.38:.22,i=S.resolveBuildingOBB(e,t,R,C,w,r,de);if(i.hit){let r=e+i.pushX,a=t+i.pushZ;T(r,a)?(e=r,t=a):(e=q.x,t=q.z);let o=Math.abs(z),s=Math.sin(R)*z,c=Math.cos(R)*z,l=s*i.nx+c*i.nz,u=o>.05?Math.abs(l)/o:1;if(o>2.2&&n-L>.25){L=n;let r=Math.sin(R),i=Math.cos(R);A.playImpactAt(e+r*w,q.y+.65,t+i*w,Math.min(1,o/18))}if(q.x=e,q.z=t,l<0){if(u>.55){z=o>3?-z*.22:0;break}z*=.78}}else q.x=e,q.z=t}else if(D(e,t))q.x=e,q.z=t;else{z=Math.abs(z)>3?-z*.22:0;break}}else if(D(e,t))q.x=e,q.z=t;else if(D(e,q.z))q.x=e,z*=.85;else if(D(q.x,t))q.z=t,z*=.85;else{z=Math.abs(z)>3?-z*.22:0;break}if((N===`drive`||N===`cycle`)&&le){let e=le.resolveCarOBB(q.x,q.z,R,C,w,ue);if(e.hit){let t=q.x+e.pushX,r=q.z+e.pushZ;D(t,r)&&(q.x=t,q.z=r);let i=Math.abs(z),a=Math.sin(R)*z,o=Math.cos(R)*z,s=a*e.nx+o*e.nz,c=i>.05?Math.abs(s)/i:1;if(i>2.2&&n-L>.25&&(L=n,A.playImpactAt(q.x,q.y+.6,q.z,Math.min(1,i/16))),s<0&&(z=c>.52?i>3?-z*.22:0:z*.7),c>.52)break}}}let O=ce?.()??0,j=x?.(q.x,q.z)??0;if(N===`boat`){let e=O+.06+Math.sin(n*2.2)*.06;q.y+=(e-q.y)*Math.min(1,r*10),i.userData.updateWake?.(r,z,B,n)}else if(N===`fly`){let e=(J.has(`Space`)||J.has(`KeyE`)?1:0)-(J.has(`KeyC`)||J.has(`ControlLeft`)?1:0),t=S?.buildingHeightAt?.(q.x,q.z,2.8)??0,a=Math.max(O,j+t)+2.2;q.y=te(q.y,a,e,r),i.userData.updateHeli?i.userData.updateHeli(r,z,B,e,n):i.userData.rotor&&(i.userData.rotor.rotation.y+=r*24)}else{let e=Math.max(j,O+.08);if(q.y+=(e-q.y)*Math.min(1,r*16),N===`drive`)i.userData.updateSuspension?.(r,z,B,d,u);else if(i.userData.updateCycle)i.userData.updateCycle(r,z,B);else if(i.userData.wheels)for(let e of i.userData.wheels)e.rotation.x+=z*r*2.4}if(i.position.copy(q),N===`drive`||N===`cycle`){let e=Math.sin(R),t=Math.cos(R),n=x?.(q.x+e*1.4,q.z+t*1.4)??j,o=x?.(q.x-e*1.4,q.z-t*1.4)??j,s=x?.(q.x-t*.9,q.z+e*.9)??j,c=x?.(q.x+t*.9,q.z-e*.9)??j,l=a.clamp((n-o)/2.8,-.22,.22),u=a.clamp((s-c)/1.8,-.22,.22);pe.set(-e*l+t*u,1,-t*l-e*u).normalize(),me.setFromAxisAngle(fe,R),he.setFromUnitVectors(fe,pe),ge.multiplyQuaternions(he,me),i.quaternion.slerp(ge,Math.min(1,r*12))}else i.rotation.order=`YXZ`,i.rotation.y=R,i.rotation.x=0,i.rotation.z=0;if(k.intensity+=(((N===`drive`||N===`cycle`)&&I?N===`drive`?20:10:0)-k.intensity)*Math.min(1,r*12),k.intensity>.05){let e=Math.sin(R),t=Math.cos(R),n=N===`drive`?1.75:.75;k.position.set(q.x+e*n,q.y+.85,q.z+t*n),k.target.position.set(q.x+e*20,q.y-.35,q.z+t*20),k.target.updateMatrixWorld()}A.update({kind:N,speed:z,boost:u}),!W&&Math.abs(z)>1.5&&F!==2&&(V*=Math.max(0,1-r*2.5));let G=N===`fly`?2.45:1.3;if(F===2)v.position.set(q.x+Math.sin(R)*.8,q.y+(N===`fly`?2.6:1.45),q.z+Math.cos(R)*.8),$.set(q.x+Math.sin(R)*32,q.y+(N===`fly`?1.8:1.1),q.z+Math.cos(R)*32),v.lookAt($),y.target.copy($);else{let e=F===1?U*1.65:U,t=R+V,n=Math.cos(H),i=Math.sin(H),a=Math.sin(t),o=Math.cos(t),s=e;if(S){let t=n*e,r=q.x-a*t,c=q.y+i*e+(N===`fly`?3.2:1.8),l=q.z-o*t;if(S.castCameraRay){let t=S.castCameraRay(q.x,q.y+G,q.z,r,c,l,j,.78);t<1&&(s=Math.max(2.5,e*t))}else{let t=.2*e;for(let r=0;r<12;r++){let i=e*(.2+r/11*.8),c=n*i;if(S(q.x-a*c,q.z-o*c,.85)){s=Math.max(2.6,t-.5);break}t=i}}}let c=n*s,l=s<e*.7?(e*.7-s)*.45:0,u=q.x-a*c,ee=q.z-o*c,te=x?.(u,ee)??j;Ke.set(u,Math.max(Math.max(O,te)+1.1,q.y+i*s+l+(N===`fly`?3.2:1.8)),ee),v.position.lerp(Ke,Math.min(1,r*10)),S&&N!==`fly`&&S(v.position.x,v.position.z,.6)&&v.position.copy(Ke),$.set(q.x+Math.sin(R)*2.5,q.y+G,q.z+Math.cos(R)*2.5),v.lookAt($),y.target.copy($)}let K=Math.round(N===`boat`?Math.abs(z)*1.94384:Math.abs(z)*3.6);Te.textContent=`${K}`;let xe=se?.(q.x,q.z)??0;if(Oe.textContent=N===`fly`?`Alt. ${Math.max(0,q.y-Math.max(O,j)).toFixed(1).replace(`.`,`,`)} m`:xe>.05?`Fond -${xe.toFixed(1).replace(`.`,`,`)} m`:`Sol +${Math.max(0,q.y-O).toFixed(1).replace(`.`,`,`)} m`,Y){let e=(performance.now()-Y.startMs)/1e3;ke.textContent=`Bouée ${Y.gateIdx+1}/${h.length} · ${e.toFixed(2).replace(`.`,`,`)} s`,we(Y.gateIdx,n);let t=h[Y.gateIdx];if(t&&Math.hypot(q.x-t.x,q.z-t.z)<42){if(A.playChimeAt(t.x,O+2,t.z),Y.gateIdx++,Y.gateIdx>=h.length){let t=Number(e.toFixed(2));He(),E?.(`Régate terminée en ${ne(`regate_baie`,t)} !`),ie(async()=>{let{submitArcadeScore:e}=await import(`./supabaseClient-hO3hqAsM.js`);return{submitArcadeScore:e}},[]).then(({submitArcadeScore:e})=>e({boardId:`regate_baie`,metricValue:t,lowerIsBetter:!0,vehicleLabel:N===`fly`?`Hélicoptère`:`Bateau Hors-Bord`})).catch(()=>{})}else E?.(`Bouée ${Y.gateIdx}/${h.length} validée · Suivante : ${h[Y.gateIdx].name}`)}}return!0}return{get active(){return M},get kind(){return N},enter:We,exit:Ge,switchVehicle:Q,startRegatta:Ve,stopRegatta:He,step:qe}}export{d as VEHICLE_SPECS,_ as createMultiVehicleSandbox,ne as formatArcadeValue,re as isVehicleTerrainAllowed,te as stepHeliAltitude};