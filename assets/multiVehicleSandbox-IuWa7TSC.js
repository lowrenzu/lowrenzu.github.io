import{n as e,r as t,t as n}from"./explorerVehicles-C7wtImpH.js";import{D as r,j as i}from"./three-math-BIK3jXBq.js";import{Pn as a,dn as o,ot as s,un as ee}from"./three-Cb9jm0gg.js";import{i as c,n as l,r as u,t as d}from"./sandboxRules-DyNMb0vs.js";import{t as te}from"./preload-helper-7y9sWmk5.js";var f={x:4948,z:-292,yaw:-2.35},p={x:4915,z:-810,yaw:1.48},m={x:4820,y:48,z:-520,yaw:.42},h=[{name:`Départ · Port de Beaurivage`,x:4880,z:-820},{name:`Balise Est · Seuil de Losa`,x:4540,z:-930},{name:`Bouée Large · Baie Centrale`,x:4230,z:-1060},{name:`Virage Nord · Pointe de Caton`,x:4610,z:-1310},{name:`Arrivée · Chenal de Beaurivage`,x:4935,z:-920}],g=[`Poursuite`,`Vue large`,`Cockpit`];function _(){if(document.getElementById(`mvs-sandbox-css`))return;let e=document.createElement(`style`);e.id=`mvs-sandbox-css`,e.textContent=`
    body.mvs-active :is(#ui, #top-tools, #hub-panel, #visite-panel, #studio-panel, #fun-panel, #sonar-box, #archeo-card, #version-switcher, #walk-dock, #walk-prompt, #studio-custom-banner, #hud-left, #legend, #read, #btn-profile, #profile-menu) {
      display: none !important;
    }
    #mvs-hud {
      position: fixed;
      bottom: 50px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 55;
      width: min(590px, calc(100vw - 24px));
      padding: 10px 14px;
      border-radius: var(--r-panel, 6px);
      background:
        radial-gradient(120% 80% at 15% 0%, rgba(56, 189, 248, 0.14), transparent 60%),
        var(--glass-bg-strong, rgba(10, 17, 27, 0.86));
      backdrop-filter: blur(18px) saturate(150%);
      -webkit-backdrop-filter: blur(18px) saturate(150%);
      border: 1px solid rgba(125, 211, 252, 0.34);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 18px 46px rgba(0, 0, 0, 0.52);
      color: #eef5fc;
      display: none;
      flex-direction: column;
      gap: 8px;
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
      gap: 12px;
      flex-wrap: wrap;
    }
    .mvs-speed {
      font-family: var(--font-num, "Geist Mono Variable", monospace);
      font-variant-numeric: tabular-nums;
      font-size: 20px;
      color: #7dd3fc;
    }
    .mvs-unit {
      font-family: var(--font-num, "Geist Mono Variable", monospace);
      font-size: 11px;
      color: rgba(203, 219, 236, 0.78);
    }
    .mvs-meta {
      font-family: var(--font-num, "Geist Mono Variable", monospace);
      font-variant-numeric: tabular-nums;
      font-size: 11px;
      color: #cbd5e1;
      padding: 2px 7px;
      border-radius: var(--r-ctl, 3px);
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.10);
    }
    .mvs-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      flex-wrap: wrap;
    }
    .mvs-grp {
      display: flex;
      align-items: center;
      gap: 5px;
      flex-wrap: wrap;
    }
    .mvs-btn {
      height: 28px;
      padding: 0 9px;
      border-radius: var(--r-ctl, 3px);
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(255, 255, 255, 0.06);
      color: #eef5fc;
      font: inherit;
      font-weight: 300;
      font-size: 11.2px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      transition: border-color 0.15s ease, background 0.15s ease;
    }
    .mvs-btn:hover {
      border-color: rgba(125, 211, 252, 0.7);
      background: rgba(56, 189, 248, 0.18);
      color: #ffffff;
    }
    .mvs-btn.active {
      border-color: #38bdf8;
      background: rgba(14, 165, 233, 0.28);
      box-shadow: inset 0 -2px 0 #38bdf8;
      color: #ffffff;
    }
    .mvs-btn.exit {
      border-color: rgba(248, 113, 113, 0.45);
      background: rgba(239, 68, 68, 0.16);
      color: #fecaca;
    }
    .mvs-hint {
      font-size: 10.6px;
      color: rgba(203, 219, 236, 0.78);
    }
  `,document.head.appendChild(e)}function v({scene:v,camera:y,controls:b,domElement:x,sampleSurfaceYAt:S,sampleSdfAt:C,sampleDepthAt:ne,getWaterY:w,onEnter:T,onExit:re,showToast:E}){_();let D=new a;D.name=`MultiVehicleSandboxRoot`;let O=new a;O.name=`MultiVehicleRegattaGates`,v.add(D,O);let k={},A=!1,j=`drive`,M=0,N=0,P=f.yaw,F=0,I=0,L=0,R=.22,z=11.5,B=!1,V=0,H=0,U=new r(f.x,4,f.z),W=new Set,G=null;function K(t){if(k[t])return k[t];let n=d.find(e=>e.id===t)||d[0],r=t===`cycle`?`#334155`:n.color,i=e(t,r,!0);return i.visible=!1,D.add(i),k[t]=i,i}function ie(e){let t=K(e);for(let[t,n]of Object.entries(k))n.visible=t===e;return t}function ae(){let e=new Set;for(;O.children.length;){let t=O.children.pop();t.geometry&&!e.has(t.geometry)&&(e.add(t.geometry),t.geometry.dispose?.()),t.material?.dispose?.()}}function oe(){ae();let e=new s(11,.85,10,28);h.forEach((t,n)=>{let r=(w?.()??0)+2.2,i=n===0,a=new o({color:i?`#34d399`:`#38bdf8`,transparent:!0,opacity:i?.92:.36}),s=new ee(e,a);s.position.set(t.x,r+6,t.z),s.userData.gateIdx=n,O.add(s)})}function se(e,t){for(let n of O.children){let r=n.userData.gateIdx,i=r===e,a=r<e;n.material.color.set(a?`#64748b`:i?`#fbbf24`:`#38bdf8`),n.material.opacity=a?.16:i?.95:.34;let o=i?1+Math.sin(t*4.5)*.08:1;n.scale.setScalar(o)}}let q=document.createElement(`section`);q.id=`mvs-hud`,q.setAttribute(`aria-label`,`Contrôles Multi-Véhicules 3D`),q.innerHTML=`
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
  `,document.body.appendChild(q);let ce=q.querySelector(`#mvs-spd`),le=q.querySelector(`#mvs-unit`),ue=q.querySelector(`#mvs-veh-name`),de=q.querySelector(`#mvs-env-meta`),fe=q.querySelector(`#mvs-race-meta`),pe=q.querySelector(`#mvs-cam-btn`),me=q.querySelector(`#mvs-car-btn`),he=q.querySelector(`#mvs-race-btn`),ge=q.querySelector(`#mvs-hint`),_e=[...q.querySelectorAll(`[data-mvs]`)];function J(){let e=d.find(e=>e.id===j)||d[0];_e.forEach(e=>e.classList.toggle(`active`,e.dataset.mvs===j)),le.textContent=e.unit,me.style.display=j===`drive`?``:`none`,pe.textContent=g[N];let t=n[M]?.label||`Golf R`;ue.textContent=j===`drive`?`Voiture · ${t}`:e.label,ge.textContent=j===`fly`?`ZQSD diriger · Espace / E monter · C / Ctrl descendre · Shift Turbo`:j===`boat`?`ZQSD naviguer sur le lac · Shift Turbo · M Changer véhicule`:`ZQSD / Flèches · Shift Turbo · G Modèle · M Changer véhicule`,he.classList.toggle(`active`,!!G),fe.hidden=!G}function ve(e,t=!1){let n=w?.()??0,r=C?.(U.x,U.z)??0;if(e===`boat`)!t||r<=.6?(U.set(p.x,n+.08,p.z),P=p.yaw):U.y=n+.08,z=14.5;else if(e===`fly`)t?U.y=Math.max(U.y+24,n+28):(U.set(m.x,m.y,m.z),P=m.yaw),z=13.5;else{if(!t||r>=.25){let e=Math.max(S?.(f.x,f.z)??4,n+.2);U.set(f.x,e,f.z),P=f.yaw}else U.y=Math.max(S?.(U.x,U.z)??4,n+.1);z=e===`cycle`?6.4:9.5}F=0,I=0,L=e===`fly`?.42:e===`cycle`?.34:.22,R=e===`fly`?.19:.22}function Y(e){if(!d.some(t=>t.id===e))return;j=e;let t=ie(e);ve(e,A),t.position.copy(U),t.rotation.set(0,P,0,`YXZ`),J()}function ye(){let e=k.drive;if(!e?.userData?.setCarModel)return;M=(M+1)%n.length;let t=e.userData.setCarModel(M);J(),E?.(`Modèle : ${t?.label||n[M].label}`)}function X(){A?(j!==`boat`&&j!==`fly`&&Y(`boat`),U.set(p.x,(w?.()??0)+.08,p.z),P=p.yaw,F=0,oe(),G={gateIdx:0,startMs:performance.now()},J(),E?.(`Régate lancée : passez les ${h.length} bouées de la baie`)):xe(`boat`,{startRegatta:!0})}function Z(){G=null,ae(),J()}function be(){let e=Math.cos(R)*z;y.position.set(U.x-Math.sin(P+L)*e,U.y+Math.sin(R)*z+(j===`fly`?3.2:1.8),U.z-Math.cos(P+L)*e);let t=j===`fly`?2.45:1.3;y.lookAt(U.x,U.y+t,U.z),b.target.set(U.x,U.y+t,U.z)}function xe(e=`drive`,{startRegatta:t=!1}={}){A||(A=!0,T?.(),b.enabled=!1,document.body.classList.add(`mvs-active`)),Y(d.some(t=>t.id===e)?e:`drive`),be(),t&&X()}function Q(){if(A){A=!1,B=!1,W.clear(),Z();for(let e of Object.values(k))e.visible=!1;document.body.classList.remove(`mvs-active`),b.enabled=!0,b.target.set(U.x,Math.max(0,U.y),U.z),y.position.set(U.x-Math.sin(P)*44,Math.max(18,U.y+24),U.z-Math.cos(P)*44),b.update(),re?.()}}_e.forEach(e=>e.addEventListener(`click`,()=>Y(e.dataset.mvs))),pe.addEventListener(`click`,()=>{N=(N+1)%g.length,J()}),me.addEventListener(`click`,ye),he.addEventListener(`click`,()=>{G?Z():X()}),q.querySelector(`#mvs-exit-btn`).addEventListener(`click`,Q),x.addEventListener(`pointerdown`,e=>{A&&e.button===0&&(B=!0,V=e.clientX,H=e.clientY)}),window.addEventListener(`pointermove`,e=>{A&&B&&(L-=(e.clientX-V)*.0046,R=i.clamp(R+(e.clientY-H)*.0038,.05,1.08),V=e.clientX,H=e.clientY)}),window.addEventListener(`pointerup`,()=>{B=!1}),x.addEventListener(`wheel`,e=>{A&&N!==2&&(e.preventDefault(),z=i.clamp(z+e.deltaY*.012,5.5,44))},{passive:!1}),window.addEventListener(`keydown`,e=>{if(!A)return;let t=document.activeElement?.tagName;if(t!==`INPUT`&&t!==`TEXTAREA`&&t!==`SELECT`){if(e.code===`Escape`)e.preventDefault(),Q();else if(e.code===`Digit1`)Y(`drive`);else if(e.code===`Digit2`)Y(`boat`);else if(e.code===`Digit3`)Y(`fly`);else if(e.code===`Digit4`)Y(`cycle`);else if(e.code===`KeyM`){let e=(d.findIndex(e=>e.id===j)+1)%d.length;Y(d[e].id)}else e.code===`KeyG`&&j===`drive`?ye():e.code===`KeyV`?(N=(N+1)%g.length,J()):(W.add(e.code),[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`].includes(e.code)&&e.preventDefault())}},!0),window.addEventListener(`keyup`,e=>W.delete(e.code));let Se=new r,$=new r;function Ce(e,r=performance.now()*.001){if(!A)return!1;let i=Math.min(Math.max(e,0)/1e3,.05),a=K(j),o=W.has(`KeyW`)||W.has(`ArrowUp`)?1:0,s=W.has(`KeyS`)||W.has(`ArrowDown`)?1:0,ee=W.has(`KeyA`)||W.has(`ArrowLeft`)?1:0,d=W.has(`KeyD`)||W.has(`ArrowRight`)?1:0,f=W.has(`ShiftLeft`)||W.has(`ShiftRight`),p=j!==`fly`&&W.has(`Space`),m=o-s,g=j===`drive`&&n[M]?.maxMul||1;F=t(F,m,i,j,p,f,g);let _=ee-d;I+=(_-I)*Math.min(1,i*(_?7.5:10.5));let v=j===`fly`?1:Math.min(1,Math.abs(F)/2.2)*(F>=0?1:-1);P+=I*(j===`boat`?1.45:j===`fly`?1.75:2.15)/(1+Math.abs(F)*.035)*v*i;let x=U.x+Math.sin(P)*F*i,T=U.z+Math.cos(P)*F*i,re=C?.(x,T)??0;u(j,re)?(U.x=x,U.z=T):u(j,C?.(x,U.z)??0)?(U.x=x,F*=.85):u(j,C?.(U.x,T)??0)?(U.z=T,F*=.85):F*=-.15;let D=w?.()??0,O=S?.(U.x,U.z)??0;if(j===`boat`){let e=D+.06+Math.sin(r*2.2)*.06;U.y+=(e-U.y)*Math.min(1,i*10),a.userData.updateWake?.(i,F,I,r)}else if(j===`fly`){let e=(W.has(`Space`)||W.has(`KeyE`)?1:0)-(W.has(`KeyC`)||W.has(`ControlLeft`)?1:0),t=Math.max(D,O)+1.8;U.y=c(U.y,t,e,i),a.userData.updateHeli?a.userData.updateHeli(i,F,I,e,r):a.userData.rotor&&(a.userData.rotor.rotation.y+=i*24)}else{let e=Math.max(O,D+.08);if(U.y+=(e-U.y)*Math.min(1,i*16),j===`drive`)a.userData.updateSuspension?.(i,F,I,p,f);else if(a.userData.updateCycle)a.userData.updateCycle(i,F,I);else if(a.userData.wheels)for(let e of a.userData.wheels)e.rotation.x+=F*i*2.4}a.position.copy(U),a.rotation.order=`YXZ`,a.rotation.y=P,a.rotation.x=0,a.rotation.z=0,!B&&Math.abs(F)>1.5&&N!==2&&(L*=Math.max(0,1-i*2.5));let k=j===`fly`?2.45:1.3;if(N===2)y.position.set(U.x+Math.sin(P)*.8,U.y+(j===`fly`?2.6:1.45),U.z+Math.cos(P)*.8),$.set(U.x+Math.sin(P)*32,U.y+(j===`fly`?1.8:1.1),U.z+Math.cos(P)*32),y.lookAt($),b.target.copy($);else{let e=N===1?z*1.65:z,t=P+L,n=Math.cos(R)*e;Se.set(U.x-Math.sin(t)*n,Math.max(Math.max(D,O)+1.1,U.y+Math.sin(R)*e+(j===`fly`?3.2:1.8)),U.z-Math.cos(t)*n),y.position.lerp(Se,Math.min(1,i*10)),$.set(U.x+Math.sin(P)*2.5,U.y+k,U.z+Math.cos(P)*2.5),y.lookAt($),b.target.copy($)}let V=Math.round(j===`boat`?Math.abs(F)*1.94384:Math.abs(F)*3.6);ce.textContent=`${V}`;let H=ne?.(U.x,U.z)??0;if(de.textContent=j===`fly`?`Alt. ${Math.max(0,U.y-Math.max(D,O)).toFixed(1).replace(`.`,`,`)} m`:H>.05?`Fond -${H.toFixed(1).replace(`.`,`,`)} m`:`Sol +${Math.max(0,U.y-D).toFixed(1).replace(`.`,`,`)} m`,G){let e=(performance.now()-G.startMs)/1e3;fe.textContent=`Bouée ${G.gateIdx+1}/${h.length} · ${e.toFixed(2).replace(`.`,`,`)} s`,se(G.gateIdx,r);let t=h[G.gateIdx];if(t&&Math.hypot(U.x-t.x,U.z-t.z)<42){if(G.gateIdx++,G.gateIdx>=h.length){let t=Number(e.toFixed(2));Z(),E?.(`Régate terminée en ${l(`regate_baie`,t)} !`),te(async()=>{let{submitArcadeScore:e}=await import(`./supabaseClient-hO3hqAsM.js`);return{submitArcadeScore:e}},[]).then(({submitArcadeScore:e})=>e({boardId:`regate_baie`,metricValue:t,lowerIsBetter:!0,vehicleLabel:j===`fly`?`Hélicoptère`:`Bateau Hors-Bord`})).catch(()=>{})}else E?.(`Bouée ${G.gateIdx}/${h.length} validée · Suivante : ${h[G.gateIdx].name}`)}}return!0}return{get active(){return A},get kind(){return j},enter:xe,exit:Q,switchVehicle:Y,startRegatta:X,stopRegatta:Z,step:Ce}}export{d as VEHICLE_SPECS,v as createMultiVehicleSandbox,l as formatArcadeValue,u as isVehicleTerrainAllowed,c as stepHeliAltitude};