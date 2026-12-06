const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFExporter-Bf8ovwkZ.js","assets/three-exporters-C5zDDtid.js","assets/three-Cb9jm0gg.js","assets/rolldown-runtime-DK3Fl9T5.js","assets/three-math-BIK3jXBq.js","assets/three-leaf-C4qch2cP.js"])))=>i.map(i=>d[i]);
import{t as e}from"./Three-DqVfjUSu.js";import{D as t,k as n,v as r}from"./three-math-BIK3jXBq.js";import{Ft as i,Pn as a,Z as o,ct as s,dn as c,f as l,gt as u,nn as d,tn as f,un as p,vn as m,xn as h}from"./three-Cb9jm0gg.js";import{i as g,l as ee,o as te,s as ne,t as re}from"./three-leaf-C4qch2cP.js";import{a as ie,n as ae,o as oe,r as se,t as ce}from"./studioFormats-BkXZl9Ue.js";import{t as le}from"./preload-helper-7y9sWmk5.js";function ue(e){let[t,n]=e(44.4876,-1.0748),[r,i]=e(44.4937,-1.0772);return[{id:`mairie`,name:`Place de la Mairie`,sub:`Cœur de bourg HD & rues commerçantes`,x:4918,z:-340,dx:-250,dy:145,dz:300,walk:{x:4944,z:-296,yaw:1.08}},{id:`eglise`,name:`Église Saint-Sauveur`,sub:`Néo-roman landais & parvis monumental`,x:5122,z:-484,dx:-185,dy:105,dz:195,walk:{x:5104.5,z:-476.5,yaw:-1.18}},{id:`grands-lacs`,name:`Av. des Grands Lacs`,sub:`Commerces, boutiques & promenade HD`,x:4835,z:-175,dx:165,dy:95,dz:-185,walk:{x:4862.5,z:-211,yaw:2.43}},{id:`place-marche`,name:`Place du Marché`,sub:`Halle landaise, étals, L’Amassa & arbres`,x:4872,z:-136,dx:-52,dy:34,dz:-52,walk:{x:4854,z:-154.5,yaw:-2.42}},{id:`cafe`,name:`Café du Lac`,sub:`Terrasse animée & portail jeu bourg`,x:4963,z:-306,dx:-185,dy:98,dz:195,walk:{x:4947.5,z:-298.5,yaw:-1.12}},{id:`musee`,name:`Musée du Lac`,sub:`CRESS, pirogue illuminée & totem 3D`,x:4973.3,z:-212.8,dx:-155,dy:88,dz:-185,walk:{x:4960.8,z:-233.2,yaw:-2.59}},{id:`beaurivage`,name:`Port de Beaurivage`,sub:`Pontons, plage sud-est & plaisance`,x:t,z:n,dx:-320,dy:165,dz:340,walk:{x:t+18,z:n+22,yaw:2.2}},{id:`estey`,name:`Port de l’Estey`,sub:`Cinq pontons, flotte & passe ouest`,x:2875,z:-105,dx:240,dy:135,dz:260,walk:{x:2890,z:-8,yaw:.16}},{id:`caton`,name:`Plage de Caton`,sub:`Rivage de sable, pins & poste de secours`,x:r,z:i,dx:-340,dy:175,dz:360,walk:{x:4862,z:-1418,yaw:1.38}}]}var de=[{id:`losa`,name:`Losa`,period:`Gallo-romain (Ier–IIIe s.)`,lat:44.4962,lon:-1.0785,hint:`Au nord de la baie de Sanguinet, près de l’exutoire`},{id:`estey`,name:`L’Estey du Large`,period:`Âge du Fer (~7 m de fond)`,lat:44.4872,lon:-1.0965,hint:`Entre l’Estey et le seuil central de la baie`},{id:`put-blanc`,name:`Put Blanc`,period:`23 pirogues monoxyles`,lat:44.4898,lon:-1.089,hint:`Hauts-fonds au large de Sanguinet et du Pavillon`},{id:`matocq`,name:`Matocq`,period:`Âge du Bronze (1800 av. J.-C.)`,lat:44.4935,lon:-1.1165,hint:`Ancien méandre profond de la vallée de la Gourgue`},{id:`fort-eau`,name:`Fort-de-l’Eau`,period:`Site submergé ouest Estey`,lat:44.4835,lon:-1.1025,hint:`Au sud-ouest vers le port de l’Estey`}],fe=JSON.stringify({type:`FeatureCollection`,features:[{type:`Feature`,properties:{name:`Pointe de Caton · Mesure`,value:4.5,color:`#38bdf8`},geometry:{type:`Point`,coordinates:[-1.0802,44.4948]}},{type:`Feature`,properties:{name:`Sonde Fosse Centrale`,value:21.6,color:`#fbbf24`},geometry:{type:`Point`,coordinates:[-1.1819,44.4907]}},{type:`Feature`,properties:{name:`Halte Bourg / Place Mairie`,value:8,color:`#34d399`},geometry:{type:`Point`,coordinates:[-1.0758,44.4836]}},{type:`Feature`,properties:{name:`Transect Baie → Estey`,color:`#f59e0b`},geometry:{type:`LineString`,coordinates:[[-1.0762,44.4867],[-1.0875,44.4865],[-1.1015,44.482]]}}]},null,2),_=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function pe(){if(document.getElementById(`editions-ws-css`))return;let e=document.createElement(`style`);e.id=`editions-ws-css`,e.textContent=`
    body:is(.intro, .tour-on) :is(#visite-panel, #studio-panel, #fun-panel, #studio-custom-banner) {
      display: none !important;
    }
    body:not([data-profile="visite"]) #visite-panel,
    body:not([data-profile="studio"]) :is(#studio-panel, #studio-custom-banner),
    body:not([data-profile="fun"]) #fun-panel {
      display: none !important;
    }
    body.visite-contemplation :is(#visite-panel, #ui, #top-tools, #hud-left, #src, #pois, #zone-map-card, #sonar-box, #walk-btn, #walk-hint, #walk-minimap, #walk-portal-prompt) {
      opacity: 0 !important;
      pointer-events: none !important;
    }
    #vp-contemplation-exit {
      position: fixed;
      top: 14px;
      right: 14px;
      z-index: 60;
      height: 30px;
      padding: 0 11px;
      border-radius: var(--r-ctl, 3px);
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: var(--glass-bg-strong, rgba(10, 17, 27, 0.84));
      color: #eef5fc;
      font: inherit;
      font-weight: 300;
      font-size: 11.2px;
      cursor: pointer;
      display: none;
      align-items: center;
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
    }
    body.visite-contemplation #vp-contemplation-exit { display: inline-flex; }
    #vp-contemplation-exit:hover { border-color: rgba(125, 211, 252, 0.72); color: #ffffff; }
    .ed-panel {
      position: fixed;
      top: 66px;
      right: 20px;
      z-index: 26;
      width: min(362px, calc(100vw - 24px));
      max-height: calc(100vh - 190px);
      display: flex;
      flex-direction: column;
      border-radius: var(--r-panel, 6px);
      background:
        radial-gradient(120% 70% at 15% 0%, color-mix(in srgb, var(--ed-accent, #38bdf8) 14%, transparent), transparent 64%),
        var(--glass-bg-strong, rgba(10, 17, 27, 0.86));
      backdrop-filter: blur(18px) saturate(145%);
      -webkit-backdrop-filter: blur(18px) saturate(145%);
      border: 1px solid color-mix(in srgb, var(--ed-accent, #38bdf8) 32%, rgba(255, 255, 255, 0.11));
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 18px 46px rgba(0, 0, 0, 0.42);
      color: #eef5fc;
      overflow: hidden;
      font-weight: 300;
    }
    .ed-panel.collapsed { max-height: none; width: auto; min-width: 196px; max-width: 260px; }
    .ed-panel.collapsed .ed-body { display: none; }
    .ed-panel.collapsed .ed-kicker { display: none; }
    .ed-panel [hidden] { display: none !important; }
    .ed-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 10px 12px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
    .ed-panel.collapsed .ed-head { border-bottom: 0; padding: 6px 10px; gap: 8px; }
    .ed-panel.collapsed .ed-title { font-size: 12.5px; white-space: nowrap; }
    .ed-head-l { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
    .ed-kicker {
      font-size: 10.6px;
      font-weight: 300;
      color: color-mix(in srgb, var(--ed-accent, #38bdf8) 76%, #ffffff);
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .ed-title {
      font-size: 13.5px;
      font-weight: 300;
      color: #ffffff;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .ed-body {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 10px 12px 12px;
      overflow-y: auto;
      min-height: 0;
    }
    .ed-sec-lbl {
      font-size: 11px;
      font-weight: 300;
      color: rgba(203, 219, 236, 0.85);
      margin-bottom: 4px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
    }
    .ed-row {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
    }
    .ed-btn {
      height: 29px;
      padding: 0 9px;
      border-radius: var(--r-ctl, 3px);
      border: 1px solid rgba(255, 255, 255, 0.13);
      background: rgba(255, 255, 255, 0.06);
      color: #eef5fc;
      font: inherit;
      font-weight: 300;
      font-size: 11px;
      cursor: pointer;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      transition: border-color 0.16s ease, background 0.16s ease;
    }
    .ed-btn:hover {
      border-color: color-mix(in srgb, var(--ed-accent, #38bdf8) 74%, #ffffff);
      background: color-mix(in srgb, var(--ed-accent, #38bdf8) 18%, rgba(8, 18, 32, 0.72));
      color: #ffffff;
    }
    .ed-btn.active {
      border-color: var(--ed-accent, #38bdf8);
      background: color-mix(in srgb, var(--ed-accent, #38bdf8) 24%, rgba(8, 18, 32, 0.78));
      box-shadow: inset 0 -2px 0 var(--ed-accent, #38bdf8);
    }
    .ed-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
    }
    .ed-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .ed-card {
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 8px 10px;
      border-radius: var(--r-ctl, 3px);
      border: 1px solid rgba(255, 255, 255, 0.10);
      background: rgba(8, 15, 26, 0.62);
      color: #eef5fc;
      text-align: left;
      text-decoration: none;
      font: inherit;
      font-weight: 300;
      cursor: pointer;
      transition: border-color 0.16s ease, background 0.16s ease;
    }
    .ed-card:hover {
      border-color: color-mix(in srgb, var(--ed-accent, #38bdf8) 76%, #ffffff);
      background: color-mix(in srgb, var(--ed-accent, #38bdf8) 14%, rgba(12, 22, 38, 0.88));
    }
    .ed-card-title { font-size: 12px; font-weight: 300; color: #ffffff; }
    .ed-card-sub { font-size: 10.6px; font-weight: 300; color: rgba(203, 219, 236, 0.80); line-height: 1.32; }
    .ed-mono {
      font-family: var(--font-num, "Geist Mono Variable", monospace);
      font-size: 10.5px;
      font-weight: 300;
      color: #e2e8f0;
    }
    .ed-telem {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 5px;
      padding: 8px 9px;
      border-radius: var(--r-ctl, 3px);
      background: rgba(6, 13, 24, 0.68);
      border: 1px solid rgba(255, 255, 255, 0.09);
    }
    .ed-telem-cell { display: flex; flex-direction: column; gap: 1px; }
    .ed-telem-cell span { font-size: 10px; color: rgba(203, 219, 236, 0.68); }
    #studio-data-txt {
      width: 100%;
      padding: 7px 8px;
      border-radius: var(--r-ctl, 3px);
      border: 1px solid rgba(255, 255, 255, 0.13);
      background: rgba(6, 13, 24, 0.78);
      color: #e2e8f0;
      font-family: var(--font-num, "Geist Mono Variable", monospace);
      font-size: 10.5px;
      font-weight: 300;
      resize: vertical;
    }
    .ed-status {
      font-size: 11px;
      font-weight: 300;
      color: color-mix(in srgb, var(--ed-accent, #38bdf8) 78%, #ffffff);
      min-height: 15px;
    }
    .st-tabs {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 4px;
      padding: 2px;
      border-radius: var(--r-ctl, 3px);
      background: rgba(6, 13, 24, 0.52);
      border: 1px solid rgba(255, 255, 255, 0.08);
    }
    .st-tab {
      height: 27px;
      border: 0;
      border-radius: 2px;
      background: transparent;
      color: rgba(203, 219, 236, 0.82);
      font: inherit;
      font-weight: 300;
      font-size: 11px;
      cursor: pointer;
    }
    .st-tab.active {
      background: linear-gradient(180deg, color-mix(in srgb, var(--ed-accent, #f59e0b) 26%, transparent), rgba(8, 18, 32, 0.72));
      box-shadow: inset 0 -2px 0 var(--ed-accent, #f59e0b);
      color: #ffffff;
    }
    .st-input {
      width: 100%;
      height: 28px;
      padding: 0 8px;
      border-radius: var(--r-ctl, 3px);
      border: 1px solid rgba(255, 255, 255, 0.13);
      background: rgba(6, 13, 24, 0.78);
      color: #eef5fc;
      font: inherit;
      font-weight: 300;
      font-size: 11.4px;
      outline: none;
    }
    .st-input:focus { border-color: var(--ed-accent, #f59e0b); }
    .st-swatch {
      width: 17px;
      height: 17px;
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.35);
      cursor: pointer;
      padding: 0;
    }
    .st-swatch.active { outline: 2px solid #ffffff; outline-offset: 1px; }
    .st-field-pill {
      padding: 3px 7px;
      border-radius: var(--r-ctl, 3px);
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.04);
      color: rgba(203, 219, 236, 0.82);
      font-family: var(--font-num, "Geist Mono Variable", monospace);
      font-size: 10px;
      font-weight: 300;
      cursor: pointer;
    }
    .st-field-pill.active {
      border-color: var(--ed-accent, #f59e0b);
      background: color-mix(in srgb, var(--ed-accent, #f59e0b) 22%, rgba(8, 18, 32, 0.78));
      color: #ffffff;
    }
    #studio-js-code {
      width: 100%;
      padding: 8px 9px;
      border-radius: var(--r-ctl, 3px);
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(5, 11, 20, 0.88);
      color: #e2e8f0;
      font-family: var(--font-num, "Geist Mono Variable", monospace);
      font-size: 10.6px;
      font-weight: 300;
      line-height: 1.42;
      resize: vertical;
      tab-size: 2;
    }
    #studio-js-console {
      max-height: 112px;
      overflow-y: auto;
      padding: 7px 9px;
      border-radius: var(--r-ctl, 3px);
      border: 1px solid rgba(255, 255, 255, 0.10);
      background: rgba(4, 9, 17, 0.84);
      font-family: var(--font-num, "Geist Mono Variable", monospace);
      font-size: 10.2px;
      font-weight: 300;
      line-height: 1.4;
      color: #bae6fd;
      white-space: pre-wrap;
    }
    #studio-js-console.err {
      border-color: rgba(244, 63, 94, 0.55);
      color: #fda4af;
    }
    #studio-custom-banner {
      position: fixed;
      top: 62px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 22;
      max-width: min(460px, calc(100vw - 40px));
      padding: 8px 13px;
      border-radius: var(--r-panel, 6px);
      background: var(--glass-bg-strong, rgba(10, 17, 27, 0.84));
      backdrop-filter: blur(18px) saturate(145%);
      -webkit-backdrop-filter: blur(18px) saturate(145%);
      border: 1px solid color-mix(in srgb, var(--st-accent, #f59e0b) 44%, rgba(255, 255, 255, 0.12));
      box-shadow: 0 14px 36px rgba(0, 0, 0, 0.42);
      color: #eef5fc;
      display: flex;
      flex-direction: column;
      gap: 4px;
      font-weight: 300;
    }
    #studio-custom-banner[hidden] { display: none !important; }
    .scb-top { display: flex; align-items: center; gap: 8px; }
    .scb-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--st-accent, #f59e0b); flex-shrink: 0; }
    .scb-title { font-size: 13px; font-weight: 300; color: #ffffff; }
    .scb-sub { font-size: 11px; font-weight: 300; color: rgba(203, 219, 236, 0.82); }
    .scb-fields { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 2px; }
    .scb-kv {
      padding: 2px 6px;
      border-radius: 3px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.10);
      font-family: var(--font-num, "Geist Mono Variable", monospace);
      font-size: 10px;
      font-weight: 300;
      color: #e2e8f0;
    }
    @media (max-width: 640px) {
      .ed-panel {
        top: auto;
        right: 10px;
        left: 10px;
        bottom: 92px;
        width: auto;
        max-height: 46vh;
      }
      .ed-panel.collapsed { left: auto; width: auto; }
    }
  `,document.head.appendChild(e)}function me(e,t,n,r){let i=document.createElement(`aside`);i.id=e,i.className=`ed-panel`,i.style.setProperty(`--ed-accent`,t),i.setAttribute(`aria-label`,r),i.innerHTML=`
    <div class="ed-head">
      <div class="ed-head-l">
        <span class="ed-kicker">${n}</span>
        <span class="ed-title">${r}</span>
      </div>
      <button type="button" class="ed-btn ed-collapse" aria-expanded="true" title="Réduire / Ouvrir">−</button>
    </div>
    <div class="ed-body"></div>
  `;let a=i.querySelector(`.ed-collapse`);return a.addEventListener(`click`,()=>{let e=i.classList.toggle(`collapsed`);a.textContent=e?`+`:`−`,a.setAttribute(`aria-expanded`,String(!e))}),document.body.appendChild(i),{el:i,body:i.querySelector(`.ed-body`)}}function he(e,t){let n=(Math.atan2(e,-t)*180/Math.PI+360)%360;return[`Nord`,`Nord-Est`,`Est`,`Sud-Est`,`Sud`,`Sud-Ouest`,`Ouest`,`Nord-Ouest`][Math.round(n/45)%8]}function v({scene:v,camera:y,controls:ge,renderer:b,sunLight:_e=null,flyTo:x,clickPing:ve,toXZ:S,toLatLon:ye,sampleDepthAt:be,sampleSurfaceYAt:xe=null,getLandInfoAt:Se,getWaterY:C,getExag:Ce,getCurNgf:we,animateWaterLevel:Te,getWaterStyle:Ee,setWaterStyle:De,walkMode:w,multiVehicleSandbox:Oe,setMapInterceptor:ke,onSelectEdition:Ae,forceRender:T,showToast:E}){pe();let D=`visite`,je=ue(S),O=me(`visite-panel`,`#38bdf8`,`Version Découverte photoréaliste`,`Visite réaliste de Sanguinet`);O.body.innerHTML=`
    <div>
      <div class="ed-sec-lbl"><span>Mode d’exploration</span></div>
      <div class="ed-row">
        <button type="button" class="ed-btn active" id="vp-mode-drone">Drone libre</button>
        <button type="button" class="ed-btn" id="vp-mode-walk">Piéton 1,72 m</button>
        <button type="button" class="ed-btn" id="vp-start-tour">Visite 7 chapitres</button>
      </div>
    </div>
    <div>
      <div class="ed-sec-lbl"><span>Ambiance &amp; immersion</span></div>
      <div class="ed-row">
        <button type="button" class="ed-btn" data-vlight="morning">Matin</button>
        <button type="button" class="ed-btn" data-vlight="noon">Midi</button>
        <button type="button" class="ed-btn" data-vlight="sunset">Soir</button>
        <button type="button" class="ed-btn" id="vp-sound-btn">Son nature</button>
        <button type="button" class="ed-btn" id="vp-contemplation-btn" title="Masquer l’interface (touche H)">Plein écran (H)</button>
      </div>
    </div>
    <div>
      <div class="ed-sec-lbl"><span>Objectif caméra</span></div>
      <div class="ed-row" id="vp-lenses">
        <button type="button" class="ed-btn active" data-vlens="wide">48°</button>
        <button type="button" class="ed-btn" data-vlens="cinema">36°</button>
        <button type="button" class="ed-btn" data-vlens="tele">26°</button>
        <button type="button" class="ed-btn" data-vlens="ortho">Ortho</button>
      </div>
    </div>
    <div>
      <div class="ed-sec-lbl"><span>Escales à Sanguinet</span></div>
      <div class="ed-grid" id="vp-stops"></div>
    </div>
    <div>
      <div class="ed-sec-lbl"><span>Jeux &amp; applications découverte</span></div>
      <div class="ed-list">
        <a class="ed-card" href="./jeu.html">
          <span class="ed-card-title">Jeu Sanguinet · Exploration bourg 3D</span>
          <span class="ed-card-sub">Circuits Tour Mairie, Grand Tour et circulation locale</span>
        </a>
        <a class="ed-card" href="./musee.html">
          <span class="ed-card-title">Musée &amp; Villages engloutis 3D</span>
          <span class="ed-card-sub">4 000 ans d’histoire subaquatique et collection CRESS</span>
        </a>
        <a class="ed-card" href="./balade.html">
          <span class="ed-card-title">Route des Lacs · Balade parallaxe</span>
          <span class="ed-card-sub">Promenade entre pins maritimes et rivages landais</span>
        </a>
      </div>
    </div>
    
  `;let Me=O.body.querySelector(`#vp-mode-drone`),Ne=O.body.querySelector(`#vp-mode-walk`),Pe=e=>{let t=O.el.querySelector(`.ed-collapse`);O.el.classList.toggle(`collapsed`,!!e),t&&(t.textContent=e?`+`:`−`,t.setAttribute(`aria-expanded`,String(!e)))},Fe=e=>{Me?.classList.toggle(`active`,!e),Ne?.classList.toggle(`active`,!!e)};Me?.addEventListener(`click`,()=>{w?.exit?.(),Fe(!1),Pe(!1)}),Ne?.addEventListener(`click`,()=>{w?.enter?.(),Fe(!!w?.active),w?.active&&Pe(!0)});let Ie=O.body.querySelector(`#vp-stops`);for(let e of je){let n=document.createElement(`div`);n.className=`ed-card`,n.role=`button`,n.tabIndex=0,n.innerHTML=`
      <span class="ed-card-title">${e.name}</span>
      <span class="ed-card-sub">${e.sub}</span>
      <div class="ed-row" style="margin-top:5px">
        <button type="button" class="ed-btn" data-walk-stop="${e.id}" style="height:22px;padding:0 7px;font-size:10px">À pied</button>
      </div>
    `;let r=()=>{w?.active&&w.exit(),w?.setPreferredSpawn?.(e.walk),x(new t(e.x,8,e.z),new t(e.x+e.dx,e.dy,e.z+e.dz),950),ve?.trigger?.(e.x,C?.()??0,e.z,`#38bdf8`)};n.addEventListener(`click`,r),n.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),r())}),n.querySelector(`[data-walk-stop]`)?.addEventListener(`click`,t=>{t.stopPropagation(),w?.enter?.(e.walk),Fe(!!w?.active),w?.active&&Pe(!0)}),Ie.appendChild(n)}O.body.querySelectorAll(`[data-vlight]`).forEach(e=>{e.addEventListener(`click`,()=>{document.querySelector(`#light-presets [data-light="${e.dataset.vlight}"]`)?.click()})}),O.body.querySelectorAll(`[data-vlens]`).forEach(e=>{e.addEventListener(`click`,()=>{document.querySelector(`#cam-lenses [data-lens="${e.dataset.vlens}"]`)?.click()})}),O.body.querySelector(`#vp-start-tour`)?.addEventListener(`click`,()=>{w?.active&&w.exit(),document.getElementById(`btn-tour`)?.click()});let k=null,Le=!1,Re=O.body.querySelector(`#vp-sound-btn`),ze=e=>{let t=e===void 0?!Le:!!e;if(Le=t,Re?.classList.toggle(`active`,t),t){if(!k){let e=window.AudioContext||window.webkitAudioContext;if(!e){E?.(`Audio Web non disponible sur ce navigateur`),Le=!1,Re?.classList.remove(`active`);return}let t=new e,n=t.createGain();n.gain.value=0,n.connect(t.destination);let r=t.sampleRate*3,i=t.createBuffer(1,r,t.sampleRate),a=i.getChannelData(0),o=0,s=0,c=0;for(let e=0;e<r;e++){let t=Math.random()*2-1;o=.997*o+t*.029,s=.985*s+t*.032,c=.95*c+t*.048,a[e]=(o+s+c)*.25}let l=t.createBufferSource();l.buffer=i,l.loop=!0;let u=t.createBiquadFilter();u.type=`bandpass`,u.frequency.value=340,u.Q.value=.7;let d=t.createGain();d.gain.value=.22;let f=t.createOscillator();f.frequency.value=.14;let p=t.createGain();p.gain.value=120,f.connect(p),p.connect(u.frequency),l.connect(u),u.connect(d),d.connect(n);let m=t.createBufferSource();m.buffer=i,m.loop=!0;let h=t.createBiquadFilter();h.type=`lowpass`,h.frequency.value=210;let g=t.createGain();g.gain.value=.18;let ee=t.createOscillator();ee.frequency.value=.22;let te=t.createGain();te.gain.value=.09,ee.connect(te),te.connect(g.gain),m.connect(h),h.connect(g),g.connect(n),l.start(),f.start(),m.start(),ee.start(),k={ctx:t,master:n,chirpTimer:setInterval(()=>{if(!Le||t.state!==`running`)return;let e=t.currentTime,r=t.createOscillator(),i=t.createGain();r.type=`sine`;let a=2600+Math.random()*1100;r.frequency.setValueAtTime(a,e),r.frequency.exponentialRampToValueAtTime(a*(1.18+Math.random()*.2),e+.08),i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(.018,e+.02),i.gain.exponentialRampToValueAtTime(1e-4,e+.14),r.connect(i),i.connect(n),r.start(e),r.stop(e+.16)},4200)}}k.ctx.resume?.(),k.master.gain.setTargetAtTime(.65,k.ctx.currentTime,.35),E?.(`Ambiance sonore des Landes activée`)}else k&&(k.master.gain.setTargetAtTime(1e-4,k.ctx.currentTime,.2),E?.(`Son nature coupé`))};Re?.addEventListener(`click`,()=>ze());let A=document.createElement(`button`);A.id=`vp-contemplation-exit`,A.type=`button`,A.textContent=`Afficher l’interface · H`,document.body.appendChild(A);let Be=O.body.querySelector(`#vp-contemplation-btn`),j=e=>{let t=!!e&&D===`visite`;document.body.classList.toggle(`visite-contemplation`,t),Be?.classList.toggle(`active`,t)};Be?.addEventListener(`click`,()=>j(!document.body.classList.contains(`visite-contemplation`))),A.addEventListener(`click`,()=>j(!1)),window.addEventListener(`keydown`,e=>{if(D!==`visite`)return;let t=document.activeElement?.tagName;t!==`INPUT`&&t!==`TEXTAREA`&&t!==`SELECT`&&(e.code===`KeyH`&&!e.repeat?j(!document.body.classList.contains(`visite-contemplation`)):e.code===`Escape`&&document.body.classList.contains(`visite-contemplation`)&&j(!1))});let M=me(`studio-panel`,`#f59e0b`,`Double Studio Sans-Code & SDK`,`Atelier, Code & Données libres`),N=new a;N.name=`StudioCustomGeoLayer`;let P=new a;P.name=`StudioPluginLayer`,v.add(N,P);let Ve=`<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1">
  <wpt lat="44.4948" lon="-1.0802"><name>Pointe de Caton</name><ele>21.2</ele><desc>Départ parcours nautique</desc></wpt>
  <wpt lat="44.4876" lon="-1.0748"><name>Port de Beaurivage</name><ele>20.7</ele><desc>Mise à l'eau principale</desc></wpt>
  <trk><name>Boucle Baie de Sanguinet</name><trkseg>
    <trkpt lat="44.4876" lon="-1.0748"></trkpt>
    <trkpt lat="44.4912" lon="-1.0842"></trkpt>
    <trkpt lat="44.4948" lon="-1.0802"></trkpt>
    <trkpt lat="44.4876" lon="-1.0748"></trkpt>
  </trkseg></trk>
</gpx>`,He={bouees:`// Exemple 1 : Couronne de 12 bouées lumineuses autour de Losa
const [lx, lz] = sdk.toXZ(44.4962, -1.0785);
const buoys = [];
for (let i = 0; i < 12; i++) {
  const a = (i / 12) * Math.PI * 2;
  const x = lx + Math.cos(a) * 190;
  const z = lz + Math.sin(a) * 190;
  const mesh = new sdk.THREE.Mesh(
    new sdk.THREE.SphereGeometry(8, 12, 10),
    new sdk.THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#38bdf8', emissiveIntensity: 0.7 })
  );
  mesh.position.set(x, 6, z);
  sdk.pluginGroup.add(mesh);
  buoys.push({ mesh, phase: a });
}
sdk.onTick((_dt, t) => {
  for (const b of buoys) b.mesh.position.y = 5 + Math.sin(t * 2.4 + b.phase) * 2.2;
});
sdk.flyTo({ x: lx, y: 0, z: lz }, { x: lx - 480, y: 310, z: lz + 540 }, 950);
sdk.log('12 bouées 3D animées créées autour de Losa');`,scan:`// Exemple 2 : Scan bathymétrique le long d'un transect
const [x0, z0] = sdk.toXZ(44.4876, -1.0748);
const [x1, z1] = sdk.toXZ(44.4962, -1.0965);
let maxD = 0, sum = 0;
const n = 20;
for (let i = 0; i <= n; i++) {
  const k = i / n;
  const x = x0 + (x1 - x0) * k;
  const z = z0 + (z1 - z0) * k;
  const d = sdk.sampleDepthAt(x, z) || 0;
  if (d > maxD) maxD = d;
  sum += d;
  const h = Math.max(8, d * 12);
  const col = new sdk.THREE.Mesh(
    new sdk.THREE.CylinderGeometry(3.5, 5.5, h, 8),
    new sdk.THREE.MeshStandardMaterial({ color: d > 5 ? '#f59e0b' : '#34d399', emissive: '#0ea5e9', emissiveIntensity: 0.25 })
  );
  col.position.set(x, h * 0.5, z);
  sdk.pluginGroup.add(col);
}
sdk.flyTo({ x: (x0 + x1) * 0.5, y: 0, z: (z0 + z1) * 0.5 }, { x: x0 + 280, y: 620, z: z0 + 780 }, 950);
sdk.log(\`Scan 21 sondes · prof. max \${maxD.toFixed(2)} m · moy. \${(sum / (n + 1)).toFixed(2)} m\`);`,ngf:`// Exemple 3 : Simulation douce d'étiage NGF
let phase = 0;
sdk.setWaterNgf(19.65, 900);
sdk.onTick(dt => {
  phase += dt * 0.45;
  const target = 20.15 + Math.sin(phase) * 0.65;
  sdk.setWaterNgf(target, 0);
});
sdk.log('Oscillation NGF active (19,50 m à 20,80 m NGF)');`},F=[],I=`nocode`,L={title:``,subtitle:``,accent:`#f59e0b`,visibleFields:null},R=null,z=[],Ue=[],We=0,B=document.createElement(`aside`);B.id=`studio-custom-banner`,B.hidden=!0,document.body.appendChild(B),M.body.innerHTML=`
    <div class="st-tabs" role="tablist">
      <button type="button" class="st-tab active" data-sttab="nocode">Sans-Code &amp; Données</button>
      <button type="button" class="st-tab" data-sttab="dev">Code JS &amp; Inspecteur</button>
    </div>

    <div id="st-pane-nocode" style="display:flex;flex-direction:column;gap:9px">
      <div>
        <div class="ed-sec-lbl">
          <span>Multi-formats (CSV, GeoJSON, GPX, KML)</span>
          <span class="ed-mono" id="studio-layer-count">0 entité</span>
        </div>
        <input type="file" id="studio-file-in" accept=".geojson,.json,.csv,.tsv,.gpx,.kml" hidden />
        <div class="ed-row" style="margin-bottom:5px">
          <button type="button" class="ed-btn" id="studio-import-btn">Importer</button>
          <button type="button" class="ed-btn" id="studio-gpx-btn">Exemple GPX</button>
          <button type="button" class="ed-btn" id="studio-sample-btn">Exemple GeoJSON</button>
          <button type="button" class="ed-btn" id="studio-tpl-btn">Modèle CSV</button>
          <button type="button" class="ed-btn" id="studio-clear-btn">Vider</button>
        </div>
        <textarea id="studio-data-txt" rows="4" placeholder='GeoJSON, CSV (lat,lon,name,value,color), GPX (<gpx>), KML (<kml>) ou Pack JSON'></textarea>
        <div class="ed-row" style="margin-top:5px">
          <button type="button" class="ed-btn active" id="studio-apply-btn" style="flex:1">Projeter sur le lac 3D</button>
        </div>
        <div class="ed-status" id="studio-status"></div>
      </div>

      <div>
        <div class="ed-sec-lbl"><span>Personnalisation sans code</span></div>
        <div style="display:flex;flex-direction:column;gap:5px">
          <input type="text" class="st-input" id="studio-cfg-title" placeholder="Titre personnalisé de la carte…" />
          <input type="text" class="st-input" id="studio-cfg-sub" placeholder="Sous-titre / organisme (optionnel)" />
          <div class="ed-row" style="align-items:center">
            <span class="ed-card-sub" style="margin-right:2px">Accent</span>
            <button type="button" class="st-swatch active" data-stcol="#f59e0b" style="background:#f59e0b" aria-label="Ambre"></button>
            <button type="button" class="st-swatch" data-stcol="#38bdf8" style="background:#38bdf8" aria-label="Bleu lac"></button>
            <button type="button" class="st-swatch" data-stcol="#34d399" style="background:#34d399" aria-label="Émeraude"></button>
            <button type="button" class="st-swatch" data-stcol="#f43f5e" style="background:#f43f5e" aria-label="Rubis"></button>
            <button type="button" class="st-swatch" data-stcol="#a78bfa" style="background:#a78bfa" aria-label="Violet"></button>
          </div>
          <div id="studio-fields-wrap" class="ed-row" style="gap:4px"></div>
        </div>
      </div>

      <div>
        <div class="ed-sec-lbl"><span>Export clé-en-main</span></div>
        <div class="ed-row">
          <button type="button" class="ed-btn active" id="studio-export-html">HTML autonome</button>
          <button type="button" class="ed-btn" id="studio-export-pack">Pack JSON</button>
          <button type="button" class="ed-btn" id="studio-copy-pack">Lien clé-en-main</button>
          <button type="button" class="ed-btn" id="studio-export-glb">Modèle .GLB 3D</button>
        </div>
      </div>

      <div class="ed-list" id="studio-items"></div>
    </div>

    <div id="st-pane-dev" hidden style="display:flex;flex-direction:column;gap:9px">
      <div>
        <div class="ed-sec-lbl">
          <span>Plugin JS en direct · window.SanguinetSDK</span>
        </div>
        <div class="ed-row" style="margin-bottom:5px">
          <button type="button" class="ed-btn active" data-sdkpreset="bouees">Bouées Losa</button>
          <button type="button" class="ed-btn" data-sdkpreset="scan">Scan bathy</button>
          <button type="button" class="ed-btn" data-sdkpreset="ngf">Étiage NGF</button>
        </div>
        <textarea id="studio-js-code" rows="7" spellcheck="false"></textarea>
        <div class="ed-row" style="margin-top:5px">
          <button type="button" class="ed-btn active" id="studio-js-run" style="flex:1">Exécuter sur le lac</button>
          <button type="button" class="ed-btn" id="studio-js-clear">Nettoyer plugins</button>
        </div>
        <pre id="studio-js-console" style="margin-top:6px">Prêt · window.SanguinetSDK v2.1 disponible.</pre>
      </div>

      <div>
        <div class="ed-sec-lbl"><span>Inspecteur 3D &amp; GPU en direct</span></div>
        <div class="ed-telem">
          <div class="ed-telem-cell"><span>FPS</span><b class="ed-mono" id="st-fps">—</b></div>
          <div class="ed-telem-cell"><span>Appels dessin</span><b class="ed-mono" id="st-calls">—</b></div>
          <div class="ed-telem-cell"><span>Triangles</span><b class="ed-mono" id="st-tris">—</b></div>
          <div class="ed-telem-cell"><span>Géométries / Tex.</span><b class="ed-mono" id="st-mem">—</b></div>
          <div class="ed-telem-cell"><span>Shaders actifs</span><b class="ed-mono" id="st-prog">—</b></div>
          <div class="ed-telem-cell"><span>Caméra (m)</span><b class="ed-mono" id="st-cam">—</b></div>
        </div>
      </div>

      <div>
        <div class="ed-sec-lbl"><span>Outils techniques &amp; maillage</span></div>
        <div class="ed-row">
          <button type="button" class="ed-btn" data-stcheck="wire">Filaire</button>
          <button type="button" class="ed-btn" data-stcheck="drylake">Sans eau</button>
          <button type="button" class="ed-btn" data-stcheck="lakeonly">Lac seul</button>
          <button type="button" class="ed-btn" id="st-ps-btn">Console PS</button>
          <button type="button" class="ed-btn" id="st-ui-btn">Réglages</button>
        </div>
        <div class="ed-row" style="margin-top:5px">
          <button type="button" class="ed-btn" data-sthelper="grid">Axes &amp; Grille</button>
          <button type="button" class="ed-btn" data-sthelper="shadow">Ombre solaire</button>
          <button type="button" class="ed-btn" data-sthelper="bounds">Boîtes 3D</button>
        </div>
      </div>

      <div>
        <div class="ed-sec-lbl"><span>Labos &amp; Dépôt</span></div>
        <div class="ed-row">
          <a class="ed-btn" href="./intro_lab.html">Labo Intro GPU</a>
          <a class="ed-btn" href="./test_webgpu.html">Test WebGPU</a>
          <a class="ed-btn" href="./apercu_sanguinet.html">Aperçu bourg</a>
          <a class="ed-btn" href="./apercu_decors.html">Aperçu décors</a>
          <a class="ed-btn" href="https://github.com/lowrenzu/lac-sanguinet-3d" target="_blank" rel="noopener">GitHub</a>
        </div>
      </div>
    </div>
  `;let Ge=M.body.querySelector(`#studio-layer-count`),V=M.body.querySelector(`#studio-status`),Ke=M.body.querySelector(`#studio-data-txt`),H=M.body.querySelector(`#studio-items`),qe=M.body.querySelector(`#studio-file-in`),Je=M.body.querySelector(`#studio-cfg-title`),Ye=M.body.querySelector(`#studio-cfg-sub`),Xe=M.body.querySelector(`#studio-fields-wrap`),U=M.body.querySelector(`#studio-js-code`),Ze=M.body.querySelector(`#studio-js-console`),Qe=M.body.querySelector(`#st-pane-nocode`),$e=M.body.querySelector(`#st-pane-dev`);U.value=He.bouees;function et(e,t=!1){let n=typeof e==`string`?e:JSON.stringify(e);Ze.classList.toggle(`err`,!!t),Ze.textContent=n}function W(){if(!(L.title||``).trim()&&!R){B.hidden=!0;return}B.hidden=!1,B.style.setProperty(`--st-accent`,L.accent||`#f59e0b`),M.el.style.setProperty(`--ed-accent`,L.accent||`#f59e0b`);let e=(L.title||``).trim()||R?.name||`Carte personnalisée`,t=R?`${R.name} (${R.kind})`:L.subtitle||``,n=``;if(R?.fields){let e=L.visibleFields;n=Object.entries(R.fields).filter(([t])=>!e||e.includes(t)).slice(0,6).map(([e,t])=>`<span class="scb-kv">${_(e)} : ${_(t)}</span>`).join(``)}B.innerHTML=`
      <div class="scb-top">
        <span class="scb-dot"></span>
        <span class="scb-title">${_(e)}</span>
        ${L.subtitle&&!R?`<span class="scb-sub">· ${_(L.subtitle)}</span>`:``}
      </div>
      ${R?`<div class="scb-sub">${_(t)}</div>`:``}
      ${n?`<div class="scb-fields">${n}</div>`:``}
    `}function tt(){let e=se(F);if(Xe.replaceChildren(),e.length){L.visibleFields||=[...e];for(let t of e){let n=document.createElement(`button`);n.type=`button`,n.className=`st-field-pill${L.visibleFields.includes(t)?` active`:``}`,n.textContent=t,n.addEventListener(`click`,()=>{let n=new Set(L.visibleFields||e);n.has(t)?n.delete(t):n.add(t),L.visibleFields=[...n],tt(),W()}),Xe.appendChild(n)}}}let nt=[`map`,`emissiveMap`,`roughnessMap`,`metalnessMap`,`normalMap`,`bumpMap`,`alphaMap`];function rt(e){if(e){for(let t of nt){let n=e[t];n&&n.isTexture&&!n.userData?.shared&&n.dispose()}e.dispose?.()}}function it(e){e&&(e.traverse(t=>{t!==e&&(t.geometry?.dispose?.(),Array.isArray(t.material)?t.material.forEach(rt):rt(t.material))}),e.clear())}function at(){z=[];for(let e of Ue)try{e()}catch{}Ue=[],it(P),T?.()}function ot(){it(N),F=[],R=null,Ge.textContent=`0 entité`,H.replaceChildren(),V.textContent=``,tt(),W(),T?.()}function G(e,t){let n=C?.()??0;if((be?.(e,t)??0)>.02)return n+.8;if(typeof xe==`function`)return Math.max(n+.8,xe(e,t)+.8);let r=1+((Ce?.()??1)-1)*.04,i=Se?.(e,t);return Math.max(n+.8,(i?.relM??4)*r+.8)}let st=e=>(e.raycast=()=>{},e),ct=new l;ct.params.Line.threshold=18;let lt=new n;function ut(e,{fly:n=!1}={}){if(!e)return;R=e;let r=F.indexOf(e);H.querySelectorAll(`.ed-card`).forEach((e,t)=>{e.classList.toggle(`active`,t===r)}),W(),ve?.trigger?.(e.x,C?.()??0,e.z,e.color||L.accent),n&&x(new t(e.x,8,e.z),new t(e.x-420,290,e.z+480),850),T?.()}function dt(e){if(D!==`studio`||!N.children.length||!e)return!1;let t=b?.domElement?.getBoundingClientRect?.();if(!t||t.width<=0||t.height<=0)return!1;lt.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),ct.setFromCamera(lt,y);let n=ct.intersectObjects(N.children,!0).find(e=>e.object?.userData?.studioItem);return n?(ut(n.object.userData.studioItem,{fly:!1}),!0):!1}function ft(e,r=``){if(it(N),F=Array.isArray(e)?e:[],R=null,!F.length)return Ge.textContent=`0 entité`,V.textContent=`Aucune entité géométrique valide détectée.`,H.replaceChildren(),tt(),W(),0;let a=new i(7,11,1,12),l=new s(18,12,10);for(let e of F){let r=e.color||L.accent||`#f59e0b`;if(e.kind===`Point`){let[t,n]=e.coords,[i,s]=S(n,t),c=G(i,s),u=Math.max(36,Math.min(240,36+(Number(e.value)||1)*7)),d=new o({color:r,emissive:r,emissiveIntensity:.42,roughness:.35}),f=new p(a.clone(),d);f.name=`StudioPointColumn:${e.name}`,f.userData.studioItem=e,f.scale.set(1,u,1),f.position.set(i,c+u*.5,s),f.matrixAutoUpdate=!1,f.updateMatrix();let m=new p(l.clone(),d.clone());m.name=`StudioPointOrb:${e.name}`,m.userData.studioItem=e,m.position.set(i,c+u+14,s),m.matrixAutoUpdate=!1,m.updateMatrix(),N.add(f,m),e.x=i,e.z=s}else if(e.kind===`LineString`&&e.coords.length>=2){let n=e.coords.map(([e,n])=>{let[r,i]=S(n,e);return new t(r,G(r,i)+6,i)}),i=new m().setFromPoints(n);i.computeBoundingSphere();let a=new d({color:r}),o=new f(i,a);o.name=`StudioLine:${e.name}`,o.userData.studioItem=e,o.matrixAutoUpdate=!1,o.updateMatrix(),N.add(o),e.x=n[0].x,e.z=n[0].z}else if(e.kind===`Polygon`&&e.coords.length>=3){let i=e.coords.map(([e,t])=>S(t,e)),a=i.map(([e,n])=>new t(e,G(e,n)+4,n)),o=new m().setFromPoints([...a,a[0]]),s=st(new f(o,new d({color:r})));s.name=`StudioPolyOutline:${e.name}`,s.matrixAutoUpdate=!1,s.updateMatrix(),N.add(s);let l=i.map(([e,t])=>new n(e,t));u.isClockWise(l)&&l.reverse();let g=u.triangulateShape(l,[]);if(g.length){let t=[];for(let[e,n,r]of g){let a=i[e]||i[0],o=i[n]||i[0],s=i[r]||i[0];t.push(a[0],G(a[0],a[1])+2,a[1],o[0],G(o[0],o[1])+2,o[1],s[0],G(s[0],s[1])+2,s[1])}let n=new m;n.setAttribute(`position`,new h(t,3)),n.computeVertexNormals(),n.computeBoundingSphere();let a=new p(n,new c({color:r,transparent:!0,opacity:.28,depthWrite:!1,side:2}));a.name=`StudioPolyFill:${e.name}`,a.userData.studioItem=e,a.matrixAutoUpdate=!1,a.updateMatrix(),N.add(a)}e.x=i[0][0],e.z=i[0][1]}}a.dispose(),l.dispose(),Ge.textContent=`${F.length} entité${F.length>1?`s`:``}`,V.textContent=`${F.length} entité(s) projetée(s)${r?` · format ${r.toUpperCase()}`:``}.`,tt(),W(),H.replaceChildren();for(let e of F){let t=document.createElement(`button`);t.type=`button`,t.className=`ed-card`,t.innerHTML=`<span class="ed-card-title">${_(e.name)}</span><span class="ed-card-sub">${_(e.kind)} · valeur ${_(e.value)}</span>`,t.addEventListener(`click`,()=>ut(e,{fly:!0})),H.appendChild(t)}return T?.(),F.length}function pt(e){if(!e||typeof e!=`object`)return 0;L.title=e.title||``,L.subtitle=e.subtitle||``,L.accent=e.accent||`#f59e0b`,L.visibleFields=Array.isArray(e.visibleFields)?[...e.visibleFields]:null,Je.value=L.title,Ye.value=L.subtitle,M.body.querySelectorAll(`[data-stcol]`).forEach(e=>e.classList.toggle(`active`,e.dataset.stcol===L.accent)),e.waterStyle&&De?.(e.waterStyle,!0),Number.isFinite(+e.ngf)&&Te?.(+e.ngf,900);let n=ft(e.items||[],`pack`);return e.pluginCode&&(U.value=e.pluginCode),F[0]&&x(new t(F[0].x,8,F[0].z),new t(F[0].x-650,520,F[0].z+820),900),n}function K(e){let t=oe(e,{defaultColor:L.accent||`#f59e0b`});return t.format===`pack`&&t.packMeta?pt({...t.packMeta,items:t.items}):(L.visibleFields=null,ft(t.items,t.format))}function mt(){return ae({title:L.title||`Carte personnalisée Sanguinet 3D`,subtitle:L.subtitle,accent:L.accent,visibleFields:L.visibleFields,waterStyle:Ee?.()||`hybrid`,ngf:we?.()??20.7,items:F.map(({x:e,z:t,...n})=>n),pluginCode:U.value})}M.body.querySelectorAll(`.st-tab`).forEach(e=>{e.addEventListener(`click`,()=>{I=e.dataset.sttab,M.body.querySelectorAll(`.st-tab`).forEach(t=>t.classList.toggle(`active`,t===e)),Qe.hidden=I!==`nocode`,Qe.style.display=I===`nocode`?`flex`:`none`,$e.hidden=I!==`dev`,$e.style.display=I===`dev`?`flex`:`none`})}),Je.addEventListener(`input`,()=>{L.title=Je.value,W()}),Ye.addEventListener(`input`,()=>{L.subtitle=Ye.value,W()}),M.body.querySelectorAll(`[data-stcol]`).forEach(e=>{e.addEventListener(`click`,()=>{L.accent=e.dataset.stcol,M.body.querySelectorAll(`[data-stcol]`).forEach(t=>t.classList.toggle(`active`,t===e)),W()})}),M.body.querySelector(`#studio-import-btn`)?.addEventListener(`click`,()=>qe?.click()),qe?.addEventListener(`change`,async e=>{let t=e.target.files?.[0];if(!t)return;let n=await t.text();Ke.value=n;try{let e=K(n);E?.(`${t.name} : ${e} entité(s) affichée(s) en 3D`)}catch(e){V.textContent=e.message||`Erreur de lecture du fichier`}e.target.value=``}),M.body.querySelector(`#studio-gpx-btn`)?.addEventListener(`click`,()=>{Ke.value=Ve,K(Ve),F[0]&&x(new t(F[0].x,8,F[0].z),new t(F[0].x-650,520,F[0].z+820),900)}),M.body.querySelector(`#studio-sample-btn`)?.addEventListener(`click`,()=>{Ke.value=fe,K(fe),F[0]&&x(new t(F[0].x,8,F[0].z),new t(F[0].x-650,520,F[0].z+820),900)}),M.body.querySelector(`#studio-apply-btn`)?.addEventListener(`click`,()=>{try{K(Ke.value)}catch(e){V.textContent=e.message||`Format invalide`}}),M.body.querySelector(`#studio-clear-btn`)?.addEventListener(`click`,ot),M.body.querySelector(`#studio-tpl-btn`)?.addEventListener(`click`,()=>{let e=new Blob([`lat,lon,name,value,color,secteur
44.4948,-1.0802,Balise Caton,5,#38bdf8,Nord
44.4836,-1.0758,Place Mairie,8,#34d399,Bourg
44.4907,-1.1819,Fosse 21 m,21.6,#fbbf24,Centre
`],{type:`text/csv;charset=utf-8`}),t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=`sanguinet_modele_donnees.csv`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1500)}),M.body.querySelector(`#studio-export-html`)?.addEventListener(`click`,()=>{let e=mt(),t=ce(e,window.location.origin),n=new Blob([t],{type:`text/html;charset=utf-8`}),r=document.createElement(`a`);r.href=URL.createObjectURL(n),r.download=`sanguinet-carte-personnalisee.html`,r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),1500),E?.(`Application HTML clé-en-main exportée`)}),M.body.querySelector(`#studio-export-pack`)?.addEventListener(`click`,()=>{let e=mt(),t=new Blob([JSON.stringify(e,null,2)],{type:`application/json;charset=utf-8`}),n=document.createElement(`a`);n.href=URL.createObjectURL(t),n.download=`sanguinet-pack.sanguinet.json`,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1500),E?.(`Pack clé-en-main JSON exporté`)}),M.body.querySelector(`#studio-copy-pack`)?.addEventListener(`click`,async()=>{let e=mt(),t=ie(e);if(t.length>8e3){E?.(`Jeu de données volumineux : utilisez Export Pack JSON ou HTML autonome`);return}let n=`${window.location.origin}/studio.html?pack=${t}`;try{await navigator.clipboard.writeText(n),E?.(`Lien clé-en-main copié`)}catch{E?.(n)}}),M.body.querySelector(`#studio-export-glb`)?.addEventListener(`click`,async()=>{let e=N.children.length>0,t=P.children.length>0;if(!e&&!t)E?.(`Projetez d’abord des données 3D ou exécutez un plugin SDK pour exporter en .GLB`);else try{let{GLTFExporter:n}=await le(async()=>{let{GLTFExporter:e}=await import(`./GLTFExporter-Bf8ovwkZ.js`);return{GLTFExporter:e}},__vite__mapDeps([0,1,2,3,4,5])),r=new n,i=new a;i.name=`LacSanguinetStudioExport`,e&&i.add(N.clone()),t&&i.add(P.clone());let o=await new Promise((e,t)=>{r.parse(i,e,t,{binary:!0})}),s=new Blob([o],{type:`model/gltf-binary`}),c=document.createElement(`a`);c.href=URL.createObjectURL(s),c.download=`sanguinet-studio-3d.glb`,c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),1500),E?.(`Modèle binaire .GLB exporté (${Math.max(1,Math.round(s.size/1024))} Ko)`)}catch(e){E?.(`Erreur export .GLB : ${e?.message||e}`)}}),M.body.querySelectorAll(`[data-sdkpreset]`).forEach(e=>{e.addEventListener(`click`,()=>{M.body.querySelectorAll(`[data-sdkpreset]`).forEach(t=>t.classList.toggle(`active`,t===e)),U.value=He[e.dataset.sdkpreset]||He.bouees})});async function ht(t){at();try{await Function(`sdk`,`THREE`,`"use strict";\nreturn (async () => {\n${t}\n})();`)(window.SanguinetSDK,e),Ze.textContent===`Prêt · window.SanguinetSDK v2.1 disponible.`&&et(`Plugin exécuté avec succès.`),T?.()}catch(e){et(`Erreur JS : ${e?.message||e}`,!0)}}M.body.querySelector(`#studio-js-run`)?.addEventListener(`click`,()=>ht(U.value)),M.body.querySelector(`#studio-js-clear`)?.addEventListener(`click`,()=>{at(),et(`Plugins nettoyés.`)}),U.addEventListener(`keydown`,e=>{(e.ctrlKey||e.metaKey)&&e.key===`Enter`&&(e.preventDefault(),ht(U.value))}),M.body.querySelectorAll(`[data-stcheck]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=document.getElementById(e.dataset.stcheck);t&&(t.checked=!t.checked,t.dispatchEvent(new Event(`change`)),e.classList.toggle(`active`,t.checked))})}),M.body.querySelector(`#st-ps-btn`)?.addEventListener(`click`,()=>document.getElementById(`btn-ps`)?.click()),M.body.querySelector(`#st-ui-btn`)?.addEventListener(`click`,()=>document.getElementById(`toggle-ui`)?.click());let q=new a;q.name=`StudioDebugHelpers`,v.add(q);let J={grid:!1,shadow:!1,bounds:!1},Y={grid:[],shadow:[],bounds:[]},X=e=>(e.traverse(e=>{e.raycast=()=>{}}),e);function gt(e){let t=Y[e];if(t)for(;t.length;){let e=t.pop();q.remove(e),e.dispose?.()}}function _t(){for(let e of Object.keys(J))J[e]=!1,gt(e);M.body.querySelectorAll(`[data-sthelper]`).forEach(e=>e.classList.remove(`active`))}function vt(e,t){if(J[e]=!!t,gt(e),M.body.querySelectorAll(`[data-sthelper="${e}"]`).forEach(t=>t.classList.toggle(`active`,J[e])),!J[e])T?.();else{if(e===`grid`){let e=ge?.target?.x??4160,t=ge?.target?.z??-760,n=(C?.()??0)+.45,r=X(new ee(4e3,20,3718648,3359061));r.name=`StudioDebugGrid`,r.position.set(e,n,t);let i=X(new re(350));i.name=`StudioDebugAxes`,i.position.set(e,n+.5,t),q.add(r,i),Y.grid.push(r,i)}else if(e===`shadow`){if(_e?.shadow?.camera){let e=X(new te(_e.shadow.camera));e.name=`StudioShadowFrustumHelper`;let t=X(new ne(_e,180,16498468));t.name=`StudioSunDirHelper`,e.update(),t.update(),q.add(e,t),Y.shadow.push(e,t)}else J.shadow=!1,E?.(`Lumière directionnelle indisponible pour CameraHelper`)}else if(e===`bounds`){let e=[...N.children,...P.children];if(!e.length){let t=v.getObjectByName(`IGNBuildings3D`);t&&e.push(t)}let t=new r;for(let n of e.slice(0,48)){if(t.setFromObject(n),t.isEmpty())continue;let e=X(new g(t.clone(),16096779));e.name=`StudioBoxHelper:${n.name||n.type}`,q.add(e),Y.bounds.push(e)}}T?.()}}M.body.querySelectorAll(`[data-sthelper]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.sthelper;t in J&&vt(t,!J[t])})});let yt=0,bt=performance.now(),xt=60,St=M.body.querySelector(`#st-fps`),Ct=M.body.querySelector(`#st-calls`),wt=M.body.querySelector(`#st-tris`),Tt=M.body.querySelector(`#st-mem`),Et=M.body.querySelector(`#st-prog`),Dt=M.body.querySelector(`#st-cam`),Ot=e=>{St.textContent=`${e}`,Ct.textContent=`${b.info.render.calls}`,wt.textContent=b.info.render.triangles.toLocaleString(`fr-FR`),Tt.textContent=`${b.info.memory.geometries} / ${b.info.memory.textures}`,Et.textContent=`${b.info.programs?.length??0}`,Dt.textContent=`${Math.round(y.position.x)}, ${Math.round(y.position.y)}, ${Math.round(y.position.z)}`},kt=(e=16,t=performance.now())=>{let n=Math.min(.05,Math.max(0,(e||0)/1e3));if(J.shadow&&D===`studio`)for(let e of Y.shadow)e.update?.();if(z.length){We+=n;for(let e of z)try{e(n,We)}catch{}}D===`studio`&&(yt++,t-bt>=600&&(xt=Math.round(yt*1e3/Math.max(t-bt,1)),yt=0,bt=t,Ot(xt)))},Z=me(`fun-panel`,`#c084fc`,`Version Fun & Arcade 3D`,`Jeux & Défis du Lac`),Q=new Set,At=0;Z.body.innerHTML=`
    <div>
      <div class="ed-sec-lbl"><span>Sandbox Multi-Véhicules sur le lac</span></div>
      <div class="ed-row" style="margin-bottom:4px">
        <button type="button" class="ed-btn" data-funveh="drive">Voiture</button>
        <button type="button" class="ed-btn" data-funveh="boat">Bateau</button>
        <button type="button" class="ed-btn" data-funveh="fly">Hélicoptère</button>
        <button type="button" class="ed-btn" data-funveh="cycle">Vélo</button>
        <button type="button" class="ed-btn active" id="fun-regatta-btn">Régate Chrono</button>
      </div>
    </div>
    <div>
      <div class="ed-sec-lbl"><span>Jeux complets Sanguinet</span></div>
      <div class="ed-list">
        <a class="ed-card" href="./jeu.html">
          <span class="ed-card-title">GTA Sanguinet · Missions, Courses &amp; Mode Fun</span>
          <span class="ed-card-sub">Conduite dans le bourg 3D, trafic et radio embarquée</span>
        </a>
        <a class="ed-card" href="./conduire.html">
          <span class="ed-card-title">Conduite Libre sur tout le Lac</span>
          <span class="ed-card-sub">Circulez sur le relief complet et les plages</span>
        </a>
        <a class="ed-card" href="./balade.html">
          <span class="ed-card-title">Route des Lacs · Course sans fin</span>
          <span class="ed-card-sub">Défilement arcade à travers les pins landais</span>
        </a>
      </div>
    </div>
    <div>
      <div class="ed-sec-lbl">
        <span>Défi carte 3D · Chasse aux 5 cités englouties</span>
        <span class="ed-mono" id="fun-score">0 / 5</span>
      </div>
      <div class="ed-row" style="margin-bottom:5px">
        <button type="button" class="ed-btn" id="fun-hunt-btn" style="flex:1">Activer le radar de chasse</button>
      </div>
      <div class="ed-status" id="fun-hunt-msg">Activez le radar puis cliquez sur le lac pour localiser les cités immergées.</div>
      <div class="ed-list" id="fun-found-list" style="margin-top:4px"></div>
    </div>
    <div>
      <div class="ed-sec-lbl"><span>Modes spectaculaires en 1 clic</span></div>
      <div class="ed-row">
        <button type="button" class="ed-btn" id="fun-canyon-btn">Canyon Asséché ×8</button>
        <button type="button" class="ed-btn" id="fun-reset-btn">Remettre le lac en eau</button>
      </div>
    </div>
  `;let jt=Z.body.querySelector(`#fun-score`),Mt=Z.body.querySelector(`#fun-hunt-msg`),$=Z.body.querySelector(`#fun-hunt-btn`),Nt=Z.body.querySelector(`#fun-found-list`),Pt=!1;function Ft(){Pt&&(Pt=!1,$.classList.remove(`active`),$.textContent=`Activer le radar de chasse`,ke?.(null))}function It(){jt.textContent=`${Q.size} / ${de.length}`,Nt.replaceChildren();for(let e of de){if(!Q.has(e.id))continue;let t=document.createElement(`div`);t.className=`ed-card`,t.style.cursor=`default`,t.innerHTML=`<span class="ed-card-title">${e.name} · trouvée</span><span class="ed-card-sub">${e.period}</span>`,Nt.appendChild(t)}}if(Z.body.querySelectorAll(`[data-funveh]`).forEach(e=>{e.addEventListener(`click`,()=>Oe?.enter?.(e.dataset.funveh))}),Z.body.querySelector(`#fun-regatta-btn`)?.addEventListener(`click`,()=>{Oe?.enter?.(`boat`,{startRegatta:!0})}),$?.addEventListener(`click`,()=>{if(Pt){Ft();return}Q.size>=de.length&&Q.clear(),It(),Pt=!0,At=performance.now(),$.classList.add(`active`),$.textContent=`Radar actif (cliquer sur le lac)`;let e=()=>de.find(e=>!Q.has(e.id)),n=e();n&&(Mt.textContent=`Cible en cours : ${n.name} — ${n.hint}`),ke?.(n=>{let r=e();if(!r){Ft();return}let[i,a]=S(r.lat,r.lon),o=i-n.x,s=a-n.z,c=Math.hypot(o,s);if(c<=320){Q.add(r.id),ve?.trigger?.(i,C?.()??0,a,`#fbbf24`),x(new t(i,4,a),new t(i-260,190,a+310),850),It();let n=e();if(n)Mt.textContent=`${r.name} validée ! Prochaine cible : ${n.name} (${n.hint})`,E?.(`${r.name} trouvée (${Q.size}/5)`);else{let e=Number(((performance.now()-At)/1e3).toFixed(2));Mt.textContent=`Bravo : les 5 cités englouties localisées en ${e.toFixed(2).replace(`.`,`,`)} s !`,E?.(`Chasse aux 5 cités réussie (${e.toFixed(2).replace(`.`,`,`)} s)`),le(async()=>{let{submitArcadeScore:e}=await import(`./supabaseClient-Se9WIilh.js`);return{submitArcadeScore:e}},[]).then(({submitArcadeScore:t})=>t({boardId:`chasse_cites`,metricValue:e,lowerIsBetter:!0,vehicleLabel:`Radar 3D`})).catch(()=>{}),Ft()}}else{ve?.trigger?.(n.x,C?.()??0,n.z,`#c084fc`);let e=he(o,s);Mt.textContent=`Écho radar à ${Math.round(c)} m au ${e} de votre clic (${r.name}).`}})}),Z.body.querySelector(`#fun-canyon-btn`)?.addEventListener(`click`,()=>{let e=document.getElementById(`drylake`);e&&!e.checked&&(e.checked=!0,e.dispatchEvent(new Event(`change`)));let n=document.getElementById(`exag`);n&&(n.value=`8`,n.dispatchEvent(new Event(`input`))),x(new t(1850,0,-1080),new t(3100,1250,760),1100),E?.(`Canyon de la Gourgue asséché ×8`)}),Z.body.querySelector(`#fun-reset-btn`)?.addEventListener(`click`,()=>{let e=document.getElementById(`drylake`);e&&e.checked&&(e.checked=!1,e.dispatchEvent(new Event(`change`)));let t=document.getElementById(`exag`);t&&(t.value=`1`,t.dispatchEvent(new Event(`input`))),E?.(`Lac remis à la cote réelle (×1)`)}),window.SanguinetSDK=Object.freeze({version:`2.1`,THREE:e,scene:v,camera:y,controls:ge,renderer:b,pluginGroup:P,flyTo:x,toXZ:S,toLatLon:ye,sampleDepthAt:be,getLandInfoAt:Se,getWaterNgf:()=>we?.()??20.7,setWaterNgf:(e,t=600)=>Te?.(e,t),getWaterStyle:()=>Ee?.()||`hybrid`,setWaterStyle:(e,t=!0)=>De?.(e,t),importGeoData:K,clearGeoData:ot,loadPack:pt,exportPack:mt,onTick:e=>{typeof e==`function`&&z.push(e)},registerCleanup:e=>{typeof e==`function`&&Ue.push(e)},clearPlugins:at,loadingStats:()=>({...globalThis.__loadingTelemetry||{active:0,loaded:0,total:0,errors:0,lastUrl:``}}),log:et,setEdition:e=>Ae?.(e)}),window.addEventListener(`message`,e=>{e.data&&e.data.type===`SANGUINET_LOAD_PACK`&&e.data.pack&&pt(e.data.pack)}),window.parent&&window.parent!==window)try{window.parent.postMessage({type:`SANGUINET_READY`},`*`)}catch{}return{setEdition(e){D=e,e===`studio`&&(yt=0,bt=performance.now(),Ot(xt)),e!==`studio`&&_t(),e!==`fun`&&Ft(),e!==`visite`&&w?.active&&w.exit()},stepTelemetry:kt,isStudioAnimActive:()=>D===`studio`&&(z.length>0||J.shadow),syncWalkUi(e){Fe(e),e&&Pe(!0)},tryPickStudioEntity:dt,importGeoData:K,clearGeoData:ot,loadStudioPack:pt}}export{v as createEditionsWorkspace};