const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFExporter-DZQwsaHv.js","assets/three-exporters-B0ECRZek.js","assets/three-DxSktQ2r.js","assets/rolldown-runtime-DK3Fl9T5.js","assets/three-math-B6IS4Y1A.js","assets/three-leaf-C-uqBE-g.js"])))=>i.map(i=>d[i]);
import{t as e}from"./Three-_YGf2vdR.js";import{t}from"./appScope-BwZftbMU.js";import{D as n,k as r,v as i}from"./three-math-B6IS4Y1A.js";import{Ln as a,Rt as o,an as s,dt as c,et as l,h as u,in as d,mn as f,pn as p,wn as m,xn as h,yt as g}from"./three-DxSktQ2r.js";import{i as _,l as ee,o as te,s as ne,t as re}from"./three-leaf-C-uqBE-g.js";import{a as ie,n as ae,o as oe,r as se,t as ce}from"./studioFormats-BkXZl9Ue.js";import{t as le}from"./preload-helper-7y9sWmk5.js";function ue(e){let[t,n]=e(44.4876,-1.0748),[r,i]=e(44.4937,-1.0772);return[{id:`mairie`,name:`Place de la Mairie`,sub:`Cœur de bourg HD & rues commerçantes`,x:4918,z:-340,dx:-250,dy:145,dz:300,walk:{x:4944,z:-296,yaw:1.08}},{id:`eglise`,name:`Église Saint-Sauveur`,sub:`Néo-roman landais & parvis monumental`,x:5122,z:-484,dx:-185,dy:105,dz:195,walk:{x:5104.5,z:-476.5,yaw:-1.18}},{id:`grands-lacs`,name:`Av. des Grands Lacs`,sub:`Commerces, boutiques & promenade HD`,x:4835,z:-175,dx:165,dy:95,dz:-185,walk:{x:4862.5,z:-211,yaw:2.43}},{id:`place-marche`,name:`Place du Marché`,sub:`Halle landaise, étals, L’Amassa & arbres`,x:4872,z:-136,dx:-52,dy:34,dz:-52,walk:{x:4854,z:-154.5,yaw:-2.42}},{id:`cafe`,name:`Café du Lac`,sub:`Terrasse animée & portail jeu bourg`,x:4963,z:-306,dx:-185,dy:98,dz:195,walk:{x:4947.5,z:-298.5,yaw:-1.12}},{id:`musee`,name:`Musée du Lac`,sub:`CRESS, pirogue illuminée & totem 3D`,x:4973.3,z:-212.8,dx:-155,dy:88,dz:-185,walk:{x:4960.8,z:-233.2,yaw:-2.59}},{id:`beaurivage`,name:`Port de Beaurivage`,sub:`Pontons, plage sud-est & plaisance`,x:t,z:n,dx:-320,dy:165,dz:340,walk:{x:t+18,z:n+22,yaw:2.2}},{id:`estey`,name:`Port de l’Estey`,sub:`Cinq pontons, flotte & passe ouest`,x:2875,z:-105,dx:240,dy:135,dz:260,walk:{x:2890,z:-8,yaw:.16}},{id:`caton`,name:`Plage de Caton`,sub:`Rivage de sable, pins & poste de secours`,x:r,z:i,dx:-340,dy:175,dz:360,walk:{x:4862,z:-1418,yaw:1.38}}]}var de=[{id:`losa`,name:`Losa`,period:`Gallo-romain (Ier–IIIe s.)`,lat:44.4962,lon:-1.0785,hint:`Au nord de la baie de Sanguinet, près de l’exutoire`},{id:`estey`,name:`L’Estey du Large`,period:`Âge du Fer (~7 m de fond)`,lat:44.4872,lon:-1.0965,hint:`Entre l’Estey et le seuil central de la baie`},{id:`put-blanc`,name:`Put Blanc`,period:`23 pirogues monoxyles`,lat:44.4898,lon:-1.089,hint:`Hauts-fonds au large de Sanguinet et du Pavillon`},{id:`matocq`,name:`Matocq`,period:`Âge du Bronze (1800 av. J.-C.)`,lat:44.4935,lon:-1.1165,hint:`Ancien méandre profond de la vallée de la Gourgue`},{id:`fort-eau`,name:`Fort-de-l’Eau`,period:`Site submergé ouest Estey`,lat:44.4835,lon:-1.1025,hint:`Au sud-ouest vers le port de l’Estey`}],fe=JSON.stringify({type:`FeatureCollection`,features:[{type:`Feature`,properties:{name:`Pointe de Caton · Mesure`,value:4.5,color:`#38bdf8`},geometry:{type:`Point`,coordinates:[-1.0802,44.4948]}},{type:`Feature`,properties:{name:`Sonde Fosse Centrale`,value:21.6,color:`#fbbf24`},geometry:{type:`Point`,coordinates:[-1.1819,44.4907]}},{type:`Feature`,properties:{name:`Halte Bourg / Place Mairie`,value:8,color:`#34d399`},geometry:{type:`Point`,coordinates:[-1.0758,44.4836]}},{type:`Feature`,properties:{name:`Transect Baie → Estey`,color:`#f59e0b`},geometry:{type:`LineString`,coordinates:[[-1.0762,44.4867],[-1.0875,44.4865],[-1.1015,44.482]]}}]},null,2),v=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function pe(){if(document.getElementById(`editions-ws-css`))return;let e=document.createElement(`style`);e.id=`editions-ws-css`,e.textContent=`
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
  `;let a=i.querySelector(`.ed-collapse`);return a.addEventListener(`click`,()=>{let e=i.classList.toggle(`collapsed`);a.textContent=e?`+`:`−`,a.setAttribute(`aria-expanded`,String(!e))}),document.body.appendChild(i),{el:i,body:i.querySelector(`.ed-body`)}}function he(e,t){let n=(Math.atan2(e,-t)*180/Math.PI+360)%360;return[`Nord`,`Nord-Est`,`Est`,`Sud-Est`,`Sud`,`Sud-Ouest`,`Ouest`,`Nord-Ouest`][Math.round(n/45)%8]}function y({scene:y,camera:b,controls:ge,renderer:x,sunLight:_e=null,flyTo:S,clickPing:ve,toXZ:C,toLatLon:ye,sampleDepthAt:be,sampleSurfaceYAt:xe=null,getLandInfoAt:Se,getWaterY:w,getExag:Ce,getCurNgf:we,animateWaterLevel:Te,getWaterStyle:Ee,setWaterStyle:De,setWaveStrength:Oe=null,getWaveStrength:ke=null,setFoam:Ae=null,walkMode:T,multiVehicleSandbox:je,setMapInterceptor:Me,onSelectEdition:Ne,forceRender:E,showToast:D}){pe();let O=`visite`,Pe=ue(C),k=me(`visite-panel`,`#38bdf8`,`Version Découverte photoréaliste`,`Visite réaliste de Sanguinet`);if(k.body.innerHTML=`
    <div>
      <div class="ed-sec-lbl"><span>Exploration</span></div>
      <div class="ed-row">
        <button type="button" class="ed-btn active" id="vp-mode-drone">Drone libre</button>
        <button type="button" class="ed-btn" id="vp-mode-walk">Piéton 1,72 m</button>
        <button type="button" class="ed-btn" id="vp-start-tour">Visite 7 chapitres</button>
      </div>
    </div>
    <div>
      <div class="ed-sec-lbl"><span>Moment de la journée</span></div>
      <div class="ed-row">
        <button type="button" class="ed-btn" data-vlight="morning">Matin</button>
        <button type="button" class="ed-btn" data-vlight="noon">Midi</button>
        <button type="button" class="ed-btn" data-vlight="sunset">Soir</button>
      </div>
    </div>
    <div class="vp-water">
      <div class="ed-sec-lbl"><span>Eau du lac</span></div>
      <div class="vp-wrow">
        <span class="vp-wlbl">Aspect</span>
        <div class="ed-row vp-seg" id="vp-wstyle">
          <button type="button" class="ed-btn" data-vwstyle="natural">Naturel</button>
          <button type="button" class="ed-btn" data-vwstyle="hybrid">Photo</button>
          <button type="button" class="ed-btn" data-vwstyle="bathy">Profondeurs</button>
        </div>
      </div>
      <div class="vp-wrow">
        <span class="vp-wlbl">Clarté</span>
        <input type="range" class="vp-range" id="vp-clarity" min="0" max="100" step="1" value="100" aria-label="Clarté de l’eau" />
        <span class="vp-wval" id="vp-clarity-v">100 %</span>
      </div>
      <div class="vp-wrow">
        <span class="vp-wlbl">Niveau</span>
        <div class="ed-row vp-seg" id="vp-level">
          <button type="button" class="ed-btn active" data-vngf="real" title="Niveau actuel du lac (20,70 m NGF)">Actuel</button>
          <button type="button" class="ed-btn" data-vngf="16.50" title="Époque gallo-romaine · −4,2 m">−4 m</button>
          <button type="button" class="ed-btn" data-vngf="13.40" title="Âge du Fer · −7,3 m">−7 m</button>
          <button type="button" class="ed-btn" data-vngf="7.40" title="Âge du Bronze · −13,3 m">−13 m</button>
        </div>
      </div>
      <div class="vp-wrow">
        <span class="vp-wlbl">Écume</span>
        <div class="ed-row vp-seg" id="vp-foam">
          <button type="button" class="ed-btn active" data-vfoam="1">Oui</button>
          <button type="button" class="ed-btn" data-vfoam="0">Non</button>
        </div>
      </div>
    </div>
    <div>
      <div class="ed-sec-lbl"><span>Immersion</span></div>
      <div class="ed-row">
        <button type="button" class="ed-btn" id="vp-sound-btn">Son nature</button>
        <button type="button" class="ed-btn" id="vp-contemplation-btn" title="Masquer l’interface (touche H)">Plein écran (H)</button>
      </div>
    </div>
    <!-- 07/12/2026 : section « Objectif caméra » retirée du menu à la demande de Low (la caméra reste en 48°).
    <div>
      <div class="ed-sec-lbl"><span>Objectif caméra</span></div>
      <div class="ed-row" id="vp-lenses">
        <button type="button" class="ed-btn active" data-vlens="wide">48°</button>
        <button type="button" class="ed-btn" data-vlens="cinema">36°</button>
        <button type="button" class="ed-btn" data-vlens="tele">26°</button>
        <button type="button" class="ed-btn" data-vlens="ortho">Ortho</button>
      </div>
    </div> -->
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
    
  `,!t.guidedTour){k.body.querySelector(`#vp-start-tour`)?.style.setProperty(`display`,`none`);let e=k.body.querySelector(`#vp-stops`)?.parentElement;e&&(e.style.display=`none`)}if(!t.annexPages)for(let e of k.body.querySelectorAll(`.ed-sec-lbl`))/Jeux/.test(e.textContent)&&(e.parentElement.style.display=`none`);let Fe=k.body.querySelector(`#vp-mode-drone`),Ie=k.body.querySelector(`#vp-mode-walk`),Le=e=>{let t=k.el.querySelector(`.ed-collapse`);k.el.classList.toggle(`collapsed`,!!e),t&&(t.textContent=e?`+`:`−`,t.setAttribute(`aria-expanded`,String(!e)))},Re=e=>{Fe?.classList.toggle(`active`,!e),Ie?.classList.toggle(`active`,!!e)};Fe?.addEventListener(`click`,()=>{T?.exit?.(),Re(!1),Le(!1)}),Ie?.addEventListener(`click`,()=>{T?.enter?.(),Re(!!T?.active),T?.active&&Le(!0)});let ze=k.body.querySelector(`#vp-stops`);for(let e of Pe){let t=document.createElement(`div`);t.className=`ed-card`,t.role=`button`,t.tabIndex=0,t.innerHTML=`
      <span class="ed-card-title">${e.name}</span>
      <span class="ed-card-sub">${e.sub}</span>
      <div class="ed-row" style="margin-top:5px">
        <button type="button" class="ed-btn" data-walk-stop="${e.id}" style="height:22px;padding:0 7px;font-size:10px">À pied</button>
      </div>
    `;let r=()=>{T?.active&&T.exit(),T?.setPreferredSpawn?.(e.walk),S(new n(e.x,8,e.z),new n(e.x+e.dx,e.dy,e.z+e.dz),950),ve?.trigger?.(e.x,w?.()??0,e.z,`#38bdf8`)};t.addEventListener(`click`,r),t.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),r())}),t.querySelector(`[data-walk-stop]`)?.addEventListener(`click`,t=>{t.stopPropagation(),T?.enter?.(e.walk),Re(!!T?.active),T?.active&&Le(!0)}),ze.appendChild(t)}if(k.body.querySelectorAll(`[data-vlight]`).forEach(e=>{e.addEventListener(`click`,()=>{document.querySelector(`#light-presets [data-light="${e.dataset.vlight}"]`)?.click()})}),!document.getElementById(`vp-water-style`)){let e=document.createElement(`style`);e.id=`vp-water-style`,e.textContent=`
      .vp-water { display: flex; flex-direction: column; gap: 7px; }
      .vp-water .ed-sec-lbl { margin-bottom: 0; }
      .vp-wrow { display: grid; grid-template-columns: 52px 1fr auto; align-items: center; gap: 8px; }
      .vp-wrow .vp-seg { grid-column: 2 / 4; flex-wrap: nowrap; gap: 4px; }
      .vp-wrow .vp-seg .ed-btn { flex: 1 1 0; min-width: 0; height: 26px; padding: 0 6px; }
      .vp-wlbl { font-size: 10.5px; font-weight: 300; color: rgba(203, 219, 236, 0.62); letter-spacing: 0.02em; }
      .vp-wval { font-size: 10.5px; font-weight: 300; color: rgba(226, 238, 250, 0.82); font-variant-numeric: tabular-nums; min-width: 34px; text-align: right; }
      .vp-range { -webkit-appearance: none; appearance: none; width: 100%; height: 22px; background: transparent; margin: 0; cursor: pointer; }
      .vp-range::-webkit-slider-runnable-track { height: 2px; border-radius: 2px;
        background: linear-gradient(90deg, var(--ed-accent, #38bdf8) var(--vp-fill, 100%), rgba(255, 255, 255, 0.14) var(--vp-fill, 100%)); }
      .vp-range::-moz-range-track { height: 2px; border-radius: 2px; background: rgba(255, 255, 255, 0.14); }
      .vp-range::-moz-range-progress { height: 2px; border-radius: 2px; background: var(--ed-accent, #38bdf8); }
      .vp-range::-webkit-slider-thumb { -webkit-appearance: none; width: 12px; height: 12px; margin-top: -5px; border-radius: 50%;
        background: #f1f7fd; border: 0; box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.22); }
      .vp-range::-moz-range-thumb { width: 12px; height: 12px; border-radius: 50%; background: #f1f7fd; border: 0; box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.22); }
    `,document.head.appendChild(e)}let Be=(e,t,n)=>{for(let r of k.body.querySelectorAll(e))r.classList.toggle(`active`,r.dataset[t]===String(n))},Ve=()=>{Be(`[data-vwstyle]`,`vwstyle`,Ee?.()??`hybrid`);let e=document.getElementById(`op`),t=k.body.querySelector(`#vp-clarity`);e&&t&&document.activeElement!==t&&(t.value=e.value,t.style.setProperty(`--vp-fill`,`${e.value}%`),k.body.querySelector(`#vp-clarity-v`).textContent=`${Math.round(+e.value)} %`);let n=we?.();if(Number.isFinite(n))for(let e of k.body.querySelectorAll(`[data-vngf]`)){let t=document.querySelector(`#ngf-eras [data-ngf="${e.dataset.vngf}"]`);e.classList.toggle(`active`,!!t?.classList.contains(`active`))}};k.body.querySelectorAll(`[data-vwstyle]`).forEach(e=>{e.addEventListener(`click`,()=>{De?.(e.dataset.vwstyle,!1),Ve()})}),k.body.querySelectorAll(`[data-vwave]`).forEach(e=>{e.addEventListener(`click`,()=>{Oe?.(+e.dataset.vwave),Be(`[data-vwave]`,`vwave`,e.dataset.vwave),E?.()})}),k.body.querySelectorAll(`[data-vfoam]`).forEach(e=>{e.addEventListener(`click`,()=>{Ae?.(+e.dataset.vfoam),Be(`[data-vfoam]`,`vfoam`,e.dataset.vfoam),E?.()})}),k.body.querySelector(`#vp-clarity`)?.addEventListener(`input`,e=>{let t=document.getElementById(`op`);t&&(t.value=e.target.value,t.dispatchEvent(new Event(`input`,{bubbles:!0})),e.target.style.setProperty(`--vp-fill`,`${e.target.value}%`),k.body.querySelector(`#vp-clarity-v`).textContent=`${Math.round(+e.target.value)} %`)}),k.body.querySelectorAll(`[data-vngf]`).forEach(e=>{e.addEventListener(`click`,()=>{document.querySelector(`#ngf-eras [data-ngf="${e.dataset.vngf}"]`)?.click(),setTimeout(Ve,1300)})}),Ve(),k.body.querySelectorAll(`[data-vlens]`).forEach(e=>{e.addEventListener(`click`,()=>{document.querySelector(`#cam-lenses [data-lens="${e.dataset.vlens}"]`)?.click()})}),k.body.querySelector(`#vp-start-tour`)?.addEventListener(`click`,()=>{T?.active&&T.exit(),document.getElementById(`btn-tour`)?.click()});let A=null,He=!1,Ue=k.body.querySelector(`#vp-sound-btn`),We=e=>{let n=e===void 0?!He:!!e;if(He=n,Ue?.classList.toggle(`active`,n),n){if(!A){let e=window.AudioContext||window.webkitAudioContext;if(!e){D?.(`Audio Web non disponible sur ce navigateur`),He=!1,Ue?.classList.remove(`active`);return}let n=new e,r=n.createGain();r.gain.value=0,r.connect(n.destination);let i=n.sampleRate*3,a=n.createBuffer(1,i,n.sampleRate),o=a.getChannelData(0),s=0,c=0,l=0;for(let e=0;e<i;e++){let t=Math.random()*2-1;s=.997*s+t*.029,c=.985*c+t*.032,l=.95*l+t*.048,o[e]=(s+c+l)*.25}let u=n.createBufferSource();u.buffer=a,u.loop=!0;let d=n.createBiquadFilter();d.type=`bandpass`,d.frequency.value=340,d.Q.value=.7;let f=n.createGain();f.gain.value=.22;let p=n.createOscillator();p.frequency.value=.14;let m=n.createGain();m.gain.value=120,p.connect(m),m.connect(d.frequency),u.connect(d),d.connect(f),f.connect(r);let h=n.createBufferSource();h.buffer=a,h.loop=!0;let g=n.createBiquadFilter();g.type=`lowpass`,g.frequency.value=210;let _=n.createGain();_.gain.value=.18;let ee=n.createOscillator();ee.frequency.value=.22;let te=n.createGain();te.gain.value=.09,ee.connect(te),te.connect(_.gain),h.connect(g),g.connect(_),_.connect(r),u.start(),p.start(),h.start(),ee.start(),A={ctx:n,master:r,chirpTimer:t.birds?setInterval(()=>{if(!He||n.state!==`running`)return;let e=n.currentTime,t=n.createOscillator(),i=n.createGain();t.type=`sine`;let a=2600+Math.random()*1100;t.frequency.setValueAtTime(a,e),t.frequency.exponentialRampToValueAtTime(a*(1.18+Math.random()*.2),e+.08),i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(.018,e+.02),i.gain.exponentialRampToValueAtTime(1e-4,e+.14),t.connect(i),i.connect(r),t.start(e),t.stop(e+.16)},4200):0}}A.ctx.resume?.(),A.master.gain.setTargetAtTime(.65,A.ctx.currentTime,.35),D?.(`Ambiance sonore des Landes activée`)}else A&&(A.master.gain.setTargetAtTime(1e-4,A.ctx.currentTime,.2),D?.(`Son nature coupé`))};Ue?.addEventListener(`click`,()=>We());let j=document.createElement(`button`);j.id=`vp-contemplation-exit`,j.type=`button`,j.textContent=`Afficher l’interface · H`,document.body.appendChild(j);let Ge=k.body.querySelector(`#vp-contemplation-btn`),Ke=e=>{let t=!!e&&O===`visite`;document.body.classList.toggle(`visite-contemplation`,t),Ge?.classList.toggle(`active`,t)};Ge?.addEventListener(`click`,()=>Ke(!document.body.classList.contains(`visite-contemplation`))),j.addEventListener(`click`,()=>Ke(!1)),window.addEventListener(`keydown`,e=>{if(O!==`visite`)return;let t=document.activeElement?.tagName;t!==`INPUT`&&t!==`TEXTAREA`&&t!==`SELECT`&&(e.code===`KeyH`&&!e.repeat?Ke(!document.body.classList.contains(`visite-contemplation`)):e.code===`Escape`&&document.body.classList.contains(`visite-contemplation`)&&Ke(!1))});let M=me(`studio-panel`,`#f59e0b`,`Double Studio Sans-Code & SDK`,`Atelier, Code & Données libres`),N=new a;N.name=`StudioCustomGeoLayer`;let P=new a;P.name=`StudioPluginLayer`,y.add(N,P);let qe=`<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1">
  <wpt lat="44.4948" lon="-1.0802"><name>Pointe de Caton</name><ele>21.2</ele><desc>Départ parcours nautique</desc></wpt>
  <wpt lat="44.4876" lon="-1.0748"><name>Port de Beaurivage</name><ele>20.7</ele><desc>Mise à l'eau principale</desc></wpt>
  <trk><name>Boucle Baie de Sanguinet</name><trkseg>
    <trkpt lat="44.4876" lon="-1.0748"></trkpt>
    <trkpt lat="44.4912" lon="-1.0842"></trkpt>
    <trkpt lat="44.4948" lon="-1.0802"></trkpt>
    <trkpt lat="44.4876" lon="-1.0748"></trkpt>
  </trkseg></trk>
</gpx>`,Je={bouees:`// Exemple 1 : Couronne de 12 bouées lumineuses autour de Losa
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
sdk.log('Oscillation NGF active (19,50 m à 20,80 m NGF)');`},F=[],I=`nocode`,L={title:``,subtitle:``,accent:`#f59e0b`,visibleFields:null},R=null,z=[],Ye=[],Xe=0,B=document.createElement(`aside`);B.id=`studio-custom-banner`,B.hidden=!0,document.body.appendChild(B),M.body.innerHTML=`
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
  `;let Ze=M.body.querySelector(`#studio-layer-count`),V=M.body.querySelector(`#studio-status`),Qe=M.body.querySelector(`#studio-data-txt`),H=M.body.querySelector(`#studio-items`),$e=M.body.querySelector(`#studio-file-in`),et=M.body.querySelector(`#studio-cfg-title`),tt=M.body.querySelector(`#studio-cfg-sub`),nt=M.body.querySelector(`#studio-fields-wrap`),U=M.body.querySelector(`#studio-js-code`),rt=M.body.querySelector(`#studio-js-console`),it=M.body.querySelector(`#st-pane-nocode`),at=M.body.querySelector(`#st-pane-dev`);U.value=Je.bouees;function ot(e,t=!1){let n=typeof e==`string`?e:JSON.stringify(e);rt.classList.toggle(`err`,!!t),rt.textContent=n}function W(){if(!(L.title||``).trim()&&!R){B.hidden=!0;return}B.hidden=!1,B.style.setProperty(`--st-accent`,L.accent||`#f59e0b`),M.el.style.setProperty(`--ed-accent`,L.accent||`#f59e0b`);let e=(L.title||``).trim()||R?.name||`Carte personnalisée`,t=R?`${R.name} (${R.kind})`:L.subtitle||``,n=``;if(R?.fields){let e=L.visibleFields;n=Object.entries(R.fields).filter(([t])=>!e||e.includes(t)).slice(0,6).map(([e,t])=>`<span class="scb-kv">${v(e)} : ${v(t)}</span>`).join(``)}B.innerHTML=`
      <div class="scb-top">
        <span class="scb-dot"></span>
        <span class="scb-title">${v(e)}</span>
        ${L.subtitle&&!R?`<span class="scb-sub">· ${v(L.subtitle)}</span>`:``}
      </div>
      ${R?`<div class="scb-sub">${v(t)}</div>`:``}
      ${n?`<div class="scb-fields">${n}</div>`:``}
    `}function st(){let e=se(F);if(nt.replaceChildren(),e.length){L.visibleFields||=[...e];for(let t of e){let n=document.createElement(`button`);n.type=`button`,n.className=`st-field-pill${L.visibleFields.includes(t)?` active`:``}`,n.textContent=t,n.addEventListener(`click`,()=>{let n=new Set(L.visibleFields||e);n.has(t)?n.delete(t):n.add(t),L.visibleFields=[...n],st(),W()}),nt.appendChild(n)}}}let ct=[`map`,`emissiveMap`,`roughnessMap`,`metalnessMap`,`normalMap`,`bumpMap`,`alphaMap`];function lt(e){if(e){for(let t of ct){let n=e[t];n&&n.isTexture&&!n.userData?.shared&&n.dispose()}e.dispose?.()}}function ut(e){e&&(e.traverse(t=>{t!==e&&(t.geometry?.dispose?.(),Array.isArray(t.material)?t.material.forEach(lt):lt(t.material))}),e.clear())}function dt(){z=[];for(let e of Ye)try{e()}catch{}Ye=[],ut(P),E?.()}function ft(){ut(N),F=[],R=null,Ze.textContent=`0 entité`,H.replaceChildren(),V.textContent=``,st(),W(),E?.()}function G(e,t){let n=w?.()??0;if((be?.(e,t)??0)>.02)return n+.8;if(typeof xe==`function`)return Math.max(n+.8,xe(e,t)+.8);let r=1+((Ce?.()??1)-1)*.04,i=Se?.(e,t);return Math.max(n+.8,(i?.relM??4)*r+.8)}let pt=e=>(e.raycast=()=>{},e),mt=new u;mt.params.Line.threshold=18;let ht=new r;function gt(e,{fly:t=!1}={}){if(!e)return;R=e;let r=F.indexOf(e);H.querySelectorAll(`.ed-card`).forEach((e,t)=>{e.classList.toggle(`active`,t===r)}),W(),ve?.trigger?.(e.x,w?.()??0,e.z,e.color||L.accent),t&&S(new n(e.x,8,e.z),new n(e.x-420,290,e.z+480),850),E?.()}function _t(e){if(O!==`studio`||!N.children.length||!e)return!1;let t=x?.domElement?.getBoundingClientRect?.();if(!t||t.width<=0||t.height<=0)return!1;ht.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),mt.setFromCamera(ht,b);let n=mt.intersectObjects(N.children,!0).find(e=>e.object?.userData?.studioItem);return n?(gt(n.object.userData.studioItem,{fly:!1}),!0):!1}function vt(e,t=``){if(ut(N),F=Array.isArray(e)?e:[],R=null,!F.length)return Ze.textContent=`0 entité`,V.textContent=`Aucune entité géométrique valide détectée.`,H.replaceChildren(),st(),W(),0;let i=new o(7,11,1,12),a=new c(18,12,10);for(let e of F){let t=e.color||L.accent||`#f59e0b`;if(e.kind===`Point`){let[n,r]=e.coords,[o,s]=C(r,n),c=G(o,s),u=Math.max(36,Math.min(240,36+(Number(e.value)||1)*7)),d=new l({color:t,emissive:t,emissiveIntensity:.42,roughness:.35}),f=new p(i.clone(),d);f.name=`StudioPointColumn:${e.name}`,f.userData.studioItem=e,f.scale.set(1,u,1),f.position.set(o,c+u*.5,s),f.matrixAutoUpdate=!1,f.updateMatrix();let m=new p(a.clone(),d.clone());m.name=`StudioPointOrb:${e.name}`,m.userData.studioItem=e,m.position.set(o,c+u+14,s),m.matrixAutoUpdate=!1,m.updateMatrix(),N.add(f,m),e.x=o,e.z=s}else if(e.kind===`LineString`&&e.coords.length>=2){let r=e.coords.map(([e,t])=>{let[r,i]=C(t,e);return new n(r,G(r,i)+6,i)}),i=new h().setFromPoints(r);i.computeBoundingSphere();let a=new s({color:t}),o=new d(i,a);o.name=`StudioLine:${e.name}`,o.userData.studioItem=e,o.matrixAutoUpdate=!1,o.updateMatrix(),N.add(o),e.x=r[0].x,e.z=r[0].z}else if(e.kind===`Polygon`&&e.coords.length>=3){let i=e.coords.map(([e,t])=>C(t,e)),a=i.map(([e,t])=>new n(e,G(e,t)+4,t)),o=new h().setFromPoints([...a,a[0]]),c=pt(new d(o,new s({color:t})));c.name=`StudioPolyOutline:${e.name}`,c.matrixAutoUpdate=!1,c.updateMatrix(),N.add(c);let l=i.map(([e,t])=>new r(e,t));g.isClockWise(l)&&l.reverse();let u=g.triangulateShape(l,[]);if(u.length){let n=[];for(let[e,t,r]of u){let a=i[e]||i[0],o=i[t]||i[0],s=i[r]||i[0];n.push(a[0],G(a[0],a[1])+2,a[1],o[0],G(o[0],o[1])+2,o[1],s[0],G(s[0],s[1])+2,s[1])}let r=new h;r.setAttribute(`position`,new m(n,3)),r.computeVertexNormals(),r.computeBoundingSphere();let a=new p(r,new f({color:t,transparent:!0,opacity:.28,depthWrite:!1,side:2}));a.name=`StudioPolyFill:${e.name}`,a.userData.studioItem=e,a.matrixAutoUpdate=!1,a.updateMatrix(),N.add(a)}e.x=i[0][0],e.z=i[0][1]}}i.dispose(),a.dispose(),Ze.textContent=`${F.length} entité${F.length>1?`s`:``}`,V.textContent=`${F.length} entité(s) projetée(s)${t?` · format ${t.toUpperCase()}`:``}.`,st(),W(),H.replaceChildren();for(let e of F){let t=document.createElement(`button`);t.type=`button`,t.className=`ed-card`,t.innerHTML=`<span class="ed-card-title">${v(e.name)}</span><span class="ed-card-sub">${v(e.kind)} · valeur ${v(e.value)}</span>`,t.addEventListener(`click`,()=>gt(e,{fly:!0})),H.appendChild(t)}return E?.(),F.length}function yt(e){if(!e||typeof e!=`object`)return 0;L.title=e.title||``,L.subtitle=e.subtitle||``,L.accent=e.accent||`#f59e0b`,L.visibleFields=Array.isArray(e.visibleFields)?[...e.visibleFields]:null,et.value=L.title,tt.value=L.subtitle,M.body.querySelectorAll(`[data-stcol]`).forEach(e=>e.classList.toggle(`active`,e.dataset.stcol===L.accent)),e.waterStyle&&De?.(e.waterStyle,!0),Number.isFinite(+e.ngf)&&Te?.(+e.ngf,900);let t=vt(e.items||[],`pack`);return e.pluginCode&&(U.value=e.pluginCode),F[0]&&S(new n(F[0].x,8,F[0].z),new n(F[0].x-650,520,F[0].z+820),900),t}function K(e){let t=oe(e,{defaultColor:L.accent||`#f59e0b`});return t.format===`pack`&&t.packMeta?yt({...t.packMeta,items:t.items}):(L.visibleFields=null,vt(t.items,t.format))}function bt(){return ae({title:L.title||`Carte personnalisée Sanguinet 3D`,subtitle:L.subtitle,accent:L.accent,visibleFields:L.visibleFields,waterStyle:Ee?.()||`hybrid`,ngf:we?.()??20.7,items:F.map(({x:e,z:t,...n})=>n),pluginCode:U.value})}M.body.querySelectorAll(`.st-tab`).forEach(e=>{e.addEventListener(`click`,()=>{I=e.dataset.sttab,M.body.querySelectorAll(`.st-tab`).forEach(t=>t.classList.toggle(`active`,t===e)),it.hidden=I!==`nocode`,it.style.display=I===`nocode`?`flex`:`none`,at.hidden=I!==`dev`,at.style.display=I===`dev`?`flex`:`none`})}),et.addEventListener(`input`,()=>{L.title=et.value,W()}),tt.addEventListener(`input`,()=>{L.subtitle=tt.value,W()}),M.body.querySelectorAll(`[data-stcol]`).forEach(e=>{e.addEventListener(`click`,()=>{L.accent=e.dataset.stcol,M.body.querySelectorAll(`[data-stcol]`).forEach(t=>t.classList.toggle(`active`,t===e)),W()})}),M.body.querySelector(`#studio-import-btn`)?.addEventListener(`click`,()=>$e?.click()),$e?.addEventListener(`change`,async e=>{let t=e.target.files?.[0];if(!t)return;let n=await t.text();Qe.value=n;try{let e=K(n);D?.(`${t.name} : ${e} entité(s) affichée(s) en 3D`)}catch(e){V.textContent=e.message||`Erreur de lecture du fichier`}e.target.value=``}),M.body.querySelector(`#studio-gpx-btn`)?.addEventListener(`click`,()=>{Qe.value=qe,K(qe),F[0]&&S(new n(F[0].x,8,F[0].z),new n(F[0].x-650,520,F[0].z+820),900)}),M.body.querySelector(`#studio-sample-btn`)?.addEventListener(`click`,()=>{Qe.value=fe,K(fe),F[0]&&S(new n(F[0].x,8,F[0].z),new n(F[0].x-650,520,F[0].z+820),900)}),M.body.querySelector(`#studio-apply-btn`)?.addEventListener(`click`,()=>{try{K(Qe.value)}catch(e){V.textContent=e.message||`Format invalide`}}),M.body.querySelector(`#studio-clear-btn`)?.addEventListener(`click`,ft),M.body.querySelector(`#studio-tpl-btn`)?.addEventListener(`click`,()=>{let e=new Blob([`lat,lon,name,value,color,secteur
44.4948,-1.0802,Balise Caton,5,#38bdf8,Nord
44.4836,-1.0758,Place Mairie,8,#34d399,Bourg
44.4907,-1.1819,Fosse 21 m,21.6,#fbbf24,Centre
`],{type:`text/csv;charset=utf-8`}),t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=`sanguinet_modele_donnees.csv`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1500)}),M.body.querySelector(`#studio-export-html`)?.addEventListener(`click`,()=>{let e=bt(),t=ce(e,window.location.origin),n=new Blob([t],{type:`text/html;charset=utf-8`}),r=document.createElement(`a`);r.href=URL.createObjectURL(n),r.download=`sanguinet-carte-personnalisee.html`,r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),1500),D?.(`Application HTML clé-en-main exportée`)}),M.body.querySelector(`#studio-export-pack`)?.addEventListener(`click`,()=>{let e=bt(),t=new Blob([JSON.stringify(e,null,2)],{type:`application/json;charset=utf-8`}),n=document.createElement(`a`);n.href=URL.createObjectURL(t),n.download=`sanguinet-pack.sanguinet.json`,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1500),D?.(`Pack clé-en-main JSON exporté`)}),M.body.querySelector(`#studio-copy-pack`)?.addEventListener(`click`,async()=>{let e=bt(),t=ie(e);if(t.length>8e3){D?.(`Jeu de données volumineux : utilisez Export Pack JSON ou HTML autonome`);return}let n=`${window.location.origin}/studio.html?pack=${t}`;try{await navigator.clipboard.writeText(n),D?.(`Lien clé-en-main copié`)}catch{D?.(n)}}),M.body.querySelector(`#studio-export-glb`)?.addEventListener(`click`,async()=>{let e=N.children.length>0,t=P.children.length>0;if(!e&&!t)D?.(`Projetez d’abord des données 3D ou exécutez un plugin SDK pour exporter en .GLB`);else try{let{GLTFExporter:n}=await le(async()=>{let{GLTFExporter:e}=await import(`./GLTFExporter-DZQwsaHv.js`);return{GLTFExporter:e}},__vite__mapDeps([0,1,2,3,4,5])),r=new n,i=new a;i.name=`LacSanguinetStudioExport`,e&&i.add(N.clone()),t&&i.add(P.clone());let o=await new Promise((e,t)=>{r.parse(i,e,t,{binary:!0})}),s=new Blob([o],{type:`model/gltf-binary`}),c=document.createElement(`a`);c.href=URL.createObjectURL(s),c.download=`sanguinet-studio-3d.glb`,c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),1500),D?.(`Modèle binaire .GLB exporté (${Math.max(1,Math.round(s.size/1024))} Ko)`)}catch(e){D?.(`Erreur export .GLB : ${e?.message||e}`)}}),M.body.querySelectorAll(`[data-sdkpreset]`).forEach(e=>{e.addEventListener(`click`,()=>{M.body.querySelectorAll(`[data-sdkpreset]`).forEach(t=>t.classList.toggle(`active`,t===e)),U.value=Je[e.dataset.sdkpreset]||Je.bouees})});async function xt(t){dt();try{await Function(`sdk`,`THREE`,`"use strict";\nreturn (async () => {\n${t}\n})();`)(window.SanguinetSDK,e),rt.textContent===`Prêt · window.SanguinetSDK v2.1 disponible.`&&ot(`Plugin exécuté avec succès.`),E?.()}catch(e){ot(`Erreur JS : ${e?.message||e}`,!0)}}M.body.querySelector(`#studio-js-run`)?.addEventListener(`click`,()=>xt(U.value)),M.body.querySelector(`#studio-js-clear`)?.addEventListener(`click`,()=>{dt(),ot(`Plugins nettoyés.`)}),U.addEventListener(`keydown`,e=>{(e.ctrlKey||e.metaKey)&&e.key===`Enter`&&(e.preventDefault(),xt(U.value))}),M.body.querySelectorAll(`[data-stcheck]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=document.getElementById(e.dataset.stcheck);t&&(t.checked=!t.checked,t.dispatchEvent(new Event(`change`)),e.classList.toggle(`active`,t.checked))})}),M.body.querySelector(`#st-ps-btn`)?.addEventListener(`click`,()=>document.getElementById(`btn-ps`)?.click()),M.body.querySelector(`#st-ui-btn`)?.addEventListener(`click`,()=>document.getElementById(`toggle-ui`)?.click());let q=new a;q.name=`StudioDebugHelpers`,y.add(q);let J={grid:!1,shadow:!1,bounds:!1},Y={grid:[],shadow:[],bounds:[]},X=e=>(e.traverse(e=>{e.raycast=()=>{}}),e);function St(e){let t=Y[e];if(t)for(;t.length;){let e=t.pop();q.remove(e),e.dispose?.()}}function Ct(){for(let e of Object.keys(J))J[e]=!1,St(e);M.body.querySelectorAll(`[data-sthelper]`).forEach(e=>e.classList.remove(`active`))}function wt(e,t){if(J[e]=!!t,St(e),M.body.querySelectorAll(`[data-sthelper="${e}"]`).forEach(t=>t.classList.toggle(`active`,J[e])),!J[e])E?.();else{if(e===`grid`){let e=ge?.target?.x??4160,t=ge?.target?.z??-760,n=(w?.()??0)+.45,r=X(new ee(4e3,20,3718648,3359061));r.name=`StudioDebugGrid`,r.position.set(e,n,t);let i=X(new re(350));i.name=`StudioDebugAxes`,i.position.set(e,n+.5,t),q.add(r,i),Y.grid.push(r,i)}else if(e===`shadow`){if(_e?.shadow?.camera){let e=X(new te(_e.shadow.camera));e.name=`StudioShadowFrustumHelper`;let t=X(new ne(_e,180,16498468));t.name=`StudioSunDirHelper`,e.update(),t.update(),q.add(e,t),Y.shadow.push(e,t)}else J.shadow=!1,D?.(`Lumière directionnelle indisponible pour CameraHelper`)}else if(e===`bounds`){let e=[...N.children,...P.children];if(!e.length){let t=y.getObjectByName(`IGNBuildings3D`);t&&e.push(t)}let t=new i;for(let n of e.slice(0,48)){if(t.setFromObject(n),t.isEmpty())continue;let e=X(new _(t.clone(),16096779));e.name=`StudioBoxHelper:${n.name||n.type}`,q.add(e),Y.bounds.push(e)}}E?.()}}M.body.querySelectorAll(`[data-sthelper]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.sthelper;t in J&&wt(t,!J[t])})});let Tt=0,Et=performance.now(),Dt=60,Ot=M.body.querySelector(`#st-fps`),kt=M.body.querySelector(`#st-calls`),At=M.body.querySelector(`#st-tris`),jt=M.body.querySelector(`#st-mem`),Mt=M.body.querySelector(`#st-prog`),Nt=M.body.querySelector(`#st-cam`),Pt=e=>{Ot.textContent=`${e}`,kt.textContent=`${x.info.render.calls}`,At.textContent=x.info.render.triangles.toLocaleString(`fr-FR`),jt.textContent=`${x.info.memory.geometries} / ${x.info.memory.textures}`,Mt.textContent=`${x.info.programs?.length??0}`,Nt.textContent=`${Math.round(b.position.x)}, ${Math.round(b.position.y)}, ${Math.round(b.position.z)}`},Ft=(e=16,t=performance.now())=>{let n=Math.min(.05,Math.max(0,(e||0)/1e3));if(J.shadow&&O===`studio`)for(let e of Y.shadow)e.update?.();if(z.length){Xe+=n;for(let e of z)try{e(n,Xe)}catch{}}O===`studio`&&(Tt++,t-Et>=600&&(Dt=Math.round(Tt*1e3/Math.max(t-Et,1)),Tt=0,Et=t,Pt(Dt)))},Z=me(`fun-panel`,`#c084fc`,`Version Fun & Arcade 3D`,`Jeux & Défis du Lac`),Q=new Set,It=0;Z.body.innerHTML=`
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
  `;let Lt=Z.body.querySelector(`#fun-score`),Rt=Z.body.querySelector(`#fun-hunt-msg`),$=Z.body.querySelector(`#fun-hunt-btn`),zt=Z.body.querySelector(`#fun-found-list`),Bt=!1;function Vt(){Bt&&(Bt=!1,$.classList.remove(`active`),$.textContent=`Activer le radar de chasse`,Me?.(null))}function Ht(){Lt.textContent=`${Q.size} / ${de.length}`,zt.replaceChildren();for(let e of de){if(!Q.has(e.id))continue;let t=document.createElement(`div`);t.className=`ed-card`,t.style.cursor=`default`,t.innerHTML=`<span class="ed-card-title">${e.name} · trouvée</span><span class="ed-card-sub">${e.period}</span>`,zt.appendChild(t)}}if(Z.body.querySelectorAll(`[data-funveh]`).forEach(e=>{e.addEventListener(`click`,()=>je?.enter?.(e.dataset.funveh))}),Z.body.querySelector(`#fun-regatta-btn`)?.addEventListener(`click`,()=>{je?.enter?.(`boat`,{startRegatta:!0})}),$?.addEventListener(`click`,()=>{if(Bt){Vt();return}Q.size>=de.length&&Q.clear(),Ht(),Bt=!0,It=performance.now(),$.classList.add(`active`),$.textContent=`Radar actif (cliquer sur le lac)`;let e=()=>de.find(e=>!Q.has(e.id)),t=e();t&&(Rt.textContent=`Cible en cours : ${t.name} — ${t.hint}`),Me?.(t=>{let r=e();if(!r){Vt();return}let[i,a]=C(r.lat,r.lon),o=i-t.x,s=a-t.z,c=Math.hypot(o,s);if(c<=320){Q.add(r.id),ve?.trigger?.(i,w?.()??0,a,`#fbbf24`),S(new n(i,4,a),new n(i-260,190,a+310),850),Ht();let t=e();if(t)Rt.textContent=`${r.name} validée ! Prochaine cible : ${t.name} (${t.hint})`,D?.(`${r.name} trouvée (${Q.size}/5)`);else{let e=Number(((performance.now()-It)/1e3).toFixed(2));Rt.textContent=`Bravo : les 5 cités englouties localisées en ${e.toFixed(2).replace(`.`,`,`)} s !`,D?.(`Chasse aux 5 cités réussie (${e.toFixed(2).replace(`.`,`,`)} s)`),le(async()=>{let{submitArcadeScore:e}=await import(`./supabaseClient-Se9WIilh.js`);return{submitArcadeScore:e}},[]).then(({submitArcadeScore:t})=>t({boardId:`chasse_cites`,metricValue:e,lowerIsBetter:!0,vehicleLabel:`Radar 3D`})).catch(()=>{}),Vt()}}else{ve?.trigger?.(t.x,w?.()??0,t.z,`#c084fc`);let e=he(o,s);Rt.textContent=`Écho radar à ${Math.round(c)} m au ${e} de votre clic (${r.name}).`}})}),Z.body.querySelector(`#fun-canyon-btn`)?.addEventListener(`click`,()=>{let e=document.getElementById(`drylake`);e&&!e.checked&&(e.checked=!0,e.dispatchEvent(new Event(`change`)));let t=document.getElementById(`exag`);t&&(t.value=`8`,t.dispatchEvent(new Event(`input`))),S(new n(1850,0,-1080),new n(3100,1250,760),1100),D?.(`Canyon de la Gourgue asséché ×8`)}),Z.body.querySelector(`#fun-reset-btn`)?.addEventListener(`click`,()=>{let e=document.getElementById(`drylake`);e&&e.checked&&(e.checked=!1,e.dispatchEvent(new Event(`change`)));let t=document.getElementById(`exag`);t&&(t.value=`1`,t.dispatchEvent(new Event(`input`))),D?.(`Lac remis à la cote réelle (×1)`)}),window.SanguinetSDK=Object.freeze({version:`2.1`,THREE:e,scene:y,camera:b,controls:ge,renderer:x,pluginGroup:P,flyTo:S,toXZ:C,toLatLon:ye,sampleDepthAt:be,getLandInfoAt:Se,getWaterNgf:()=>we?.()??20.7,setWaterNgf:(e,t=600)=>Te?.(e,t),getWaterStyle:()=>Ee?.()||`hybrid`,setWaterStyle:(e,t=!0)=>De?.(e,t),importGeoData:K,clearGeoData:ft,loadPack:yt,exportPack:bt,onTick:e=>{typeof e==`function`&&z.push(e)},registerCleanup:e=>{typeof e==`function`&&Ye.push(e)},clearPlugins:dt,loadingStats:()=>({...globalThis.__loadingTelemetry||{active:0,loaded:0,total:0,errors:0,lastUrl:``}}),log:ot,setEdition:e=>Ne?.(e)}),window.addEventListener(`message`,e=>{e.data&&e.data.type===`SANGUINET_LOAD_PACK`&&e.data.pack&&yt(e.data.pack)}),window.parent&&window.parent!==window)try{window.parent.postMessage({type:`SANGUINET_READY`},`*`)}catch{}return{setEdition(e){O=e,e===`studio`&&(Tt=0,Et=performance.now(),Pt(Dt)),e!==`studio`&&Ct(),e!==`fun`&&Vt(),e!==`visite`&&T?.active&&T.exit()},stepTelemetry:Ft,isStudioAnimActive:()=>O===`studio`&&(z.length>0||J.shadow),syncWalkUi(e){Re(e),e&&Le(!0)},tryPickStudioEntity:_t,importGeoData:K,clearGeoData:ft,loadStudioPack:yt}}export{y as createEditionsWorkspace};