import{a as e,i as t,o as n,s as r}from"./metiersTools-Dd-FY4uI.js";import{t as i}from"./preload-helper-7y9sWmk5.js";var a=null,o=()=>a??=i(()=>import(`./supabaseClient-Se9WIilh.js`),[]),s=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function c(){if(document.getElementById(`hub-panel-css`))return;let e=document.createElement(`style`);e.id=`hub-panel-css`,e.textContent=`
    body:is(.intro, .tour-on) #hub-panel,
    body:is(.intro, .tour-on) #hub-actor-modal,
    body:not([data-profile="metiers"]) #hub-panel {
      display: none !important;
    }
    #hub-panel {
      position: fixed;
      top: 66px;
      right: 20px;
      z-index: 26;
      width: min(358px, calc(100vw - 24px));
      max-height: calc(100vh - 190px);
      display: flex;
      flex-direction: column;
      border-radius: var(--r-panel, 6px);
      background:
        radial-gradient(120% 70% at 15% 0%, color-mix(in srgb, var(--hub-accent, #38bdf8) 14%, transparent), transparent 64%),
        var(--glass-bg-strong, rgba(10, 17, 27, 0.86));
      backdrop-filter: blur(18px) saturate(145%);
      -webkit-backdrop-filter: blur(18px) saturate(145%);
      border: 1px solid color-mix(in srgb, var(--hub-accent, #38bdf8) 32%, rgba(255, 255, 255, 0.11));
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 18px 46px rgba(0, 0, 0, 0.42);
      color: #eef5fc;
      overflow: hidden;
      transition: transform 0.2s ease, opacity 0.2s ease;
    }
    #hub-panel.collapsed {
      max-height: none;
      width: auto;
    }
    #hub-panel.collapsed .hp-body {
      display: none;
    }
    .hp-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 10px 12px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
    #hub-panel.collapsed .hp-head {
      border-bottom: 0;
    }
    .hp-head-l {
      display: flex;
      flex-direction: column;
      gap: 1px;
      min-width: 0;
    }
    .hp-kicker {
      font-size: 10.5px;
      color: color-mix(in srgb, var(--hub-accent, #38bdf8) 72%, #ffffff);
      letter-spacing: 0.03em;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .hp-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #34d399;
      box-shadow: 0 0 8px rgba(52, 211, 153, 0.85);
      flex-shrink: 0;
    }
    .hp-dot.off {
      background: #fbbf24;
      box-shadow: none;
    }
    .hp-title {
      font-size: 13.5px;
      color: #ffffff;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .hp-head-actions {
      display: flex;
      align-items: center;
      gap: 5px;
      flex-shrink: 0;
    }
    .hp-btn {
      height: 28px;
      padding: 0 9px;
      border-radius: 3px;
      border: 1px solid rgba(255, 255, 255, 0.13);
      background: linear-gradient(180deg, rgba(125, 211, 252, 0.12), rgba(4, 10, 20, 0.42));
      color: #eef5fc;
      font: inherit;
      font-size: 11px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      transition: border-color 0.18s ease, background 0.18s ease, box-shadow 0.18s ease;
    }
    .hp-btn:hover {
      border-color: color-mix(in srgb, var(--hub-accent, #38bdf8) 72%, #ffffff);
      background: radial-gradient(120% 140% at 50% 0%, color-mix(in srgb, var(--hub-accent, #38bdf8) 32%, transparent), transparent 70%), linear-gradient(135deg, rgba(255, 255, 255, 0.14), rgba(8, 18, 32, 0.56));
      box-shadow: 0 6px 18px -4px color-mix(in srgb, var(--hub-accent, #38bdf8) 38%, transparent);
      color: #ffffff;
    }
    .hp-body {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 10px 12px 12px;
      overflow-y: auto;
      min-height: 0;
    }
    .hp-spaces {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }
    .hp-sp-pill {
      padding: 4px 8px;
      border-radius: 3px;
      border: 1px solid rgba(255, 255, 255, 0.10);
      background: rgba(255, 255, 255, 0.04);
      color: rgba(203, 219, 236, 0.88);
      font: inherit;
      font-size: 10.8px;
      cursor: pointer;
      transition: border-color 0.16s ease, background 0.16s ease, color 0.16s ease;
    }
    .hp-sp-pill:hover {
      border-color: color-mix(in srgb, var(--sp-c, #38bdf8) 65%, #ffffff);
      color: #ffffff;
    }
    .hp-sp-pill.active {
      background: linear-gradient(180deg, color-mix(in srgb, var(--sp-c, #38bdf8) 26%, transparent), color-mix(in srgb, var(--sp-c, #38bdf8) 10%, rgba(6, 15, 28, 0.6)));
      border-color: color-mix(in srgb, var(--sp-c, #38bdf8) 62%, transparent);
      box-shadow: inset 0 -2px 0 var(--sp-c, #38bdf8);
      color: #ffffff;
    }
    .hp-search-row {
      display: flex;
      gap: 6px;
    }
    #hub-search {
      flex: 1;
      height: 30px;
      padding: 0 10px;
      border-radius: 3px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(6, 13, 24, 0.65);
      color: #eef5fc;
      font: inherit;
      font-size: 12px;
      outline: none;
    }
    #hub-search:focus {
      border-color: var(--hub-accent, #38bdf8);
    }
    .hp-tabs {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 3px;
      padding: 2px;
      border-radius: 3px;
      background: rgba(6, 13, 24, 0.5);
      border: 1px solid rgba(255, 255, 255, 0.08);
    }
    .hp-tab {
      height: 26px;
      padding: 0 3px;
      border: 0;
      border-radius: 2px;
      background: transparent;
      color: rgba(203, 219, 236, 0.82);
      font: inherit;
      font-weight: 300;
      font-size: 10.6px;
      white-space: nowrap;
      cursor: pointer;
    }
    .hp-tab.active {
      background: linear-gradient(180deg, color-mix(in srgb, var(--hub-accent, #38bdf8) 28%, transparent), rgba(8, 18, 32, 0.65));
      box-shadow: inset 0 -2px 0 var(--hub-accent, #38bdf8);
      color: #ffffff;
    }
    .hp-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
      overflow-y: auto;
      max-height: 360px;
      padding-right: 2px;
    }
    .hp-card {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 3px;
      padding: 8px 10px;
      border-radius: 4px;
      text-align: left;
      cursor: pointer;
      border: 1px solid rgba(255, 255, 255, 0.09);
      background: linear-gradient(160deg, rgba(255, 255, 255, 0.06), rgba(8, 15, 26, 0.62));
      color: #eef5fc;
      font: inherit;
      transition: border-color 0.18s ease, background 0.18s ease, box-shadow 0.18s ease;
    }
    .hp-card:hover {
      border-color: color-mix(in srgb, var(--hub-accent, #38bdf8) 72%, #ffffff);
      background: radial-gradient(125% 120% at 10% 0%, color-mix(in srgb, var(--hub-accent, #38bdf8) 24%, transparent), transparent 68%), linear-gradient(155deg, rgba(24, 42, 66, 0.90), rgba(9, 17, 29, 0.92));
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 8px 20px -6px color-mix(in srgb, var(--hub-accent, #38bdf8) 38%, transparent);
    }
    .hp-card-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
    }
    .hp-card-name {
      font-size: 12.2px;
      color: #ffffff;
    }
    .hp-badge {
      font-family: var(--font-num, "Geist Mono Variable", monospace);
      font-size: 9.8px;
      padding: 2px 6px;
      border-radius: 999px;
      background: rgba(52, 211, 153, 0.16);
      border: 1px solid rgba(52, 211, 153, 0.45);
      color: #a7f3d0;
      white-space: nowrap;
    }
    .hp-badge.pending {
      background: rgba(251, 191, 36, 0.16);
      border-color: rgba(251, 191, 36, 0.45);
      color: #fde68a;
    }
    .hp-card-sub {
      font-size: 11px;
      color: rgba(203, 219, 236, 0.82);
    }
    .hp-card-meta {
      font-size: 10.5px;
      color: color-mix(in srgb, var(--hub-accent, #38bdf8) 65%, #ffffff);
    }
    .hp-mod-bar {
      display: flex;
      gap: 6px;
      margin-top: 4px;
    }
    /* Modale Espace Acteurs */
    #hub-actor-modal {
      position: fixed;
      inset: 0;
      z-index: 130;
      background: rgba(4, 9, 17, 0.65);
      backdrop-filter: blur(8px);
      display: grid;
      place-items: center;
      padding: 16px;
    }
    #hub-actor-modal[hidden] {
      display: none;
    }
    .ham-box {
      width: min(460px, 100%);
      max-height: 86vh;
      overflow-y: auto;
      padding: 16px 18px;
      border-radius: 8px;
      background: radial-gradient(110% 70% at 15% 0%, rgba(56, 189, 248, 0.14), transparent 60%), var(--glass-bg-strong, rgba(10, 17, 27, 0.94));
      border: 1px solid rgba(125, 211, 252, 0.35);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.62);
      color: #eef5fc;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .ham-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .ham-head h3 {
      margin: 0;
      font-size: 15px;
      color: #ffffff;
    }
    .ham-field {
      display: flex;
      flex-direction: column;
      gap: 4px;
      font-size: 11px;
      color: rgba(203, 219, 236, 0.85);
    }
    .ham-field :is(input, select, textarea) {
      width: 100%;
      padding: 7px 9px;
      border-radius: 3px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(6, 13, 24, 0.78);
      color: #ffffff;
      font: inherit;
      font-size: 12px;
    }
    .ham-cta {
      height: 34px;
      padding: 0 14px;
      border-radius: 3px;
      border: 1px solid rgba(125, 211, 252, 0.68);
      background: linear-gradient(135deg, #0ea5e9, #0369a1 52%, #082f49);
      color: #ffffff;
      font: inherit;
      font-size: 12.2px;
      cursor: pointer;
    }
    .ham-google-btn {
      width: 100%;
      height: 36px;
      padding: 0 12px;
      border-radius: 3px;
      border: 1px solid rgba(255, 255, 255, 0.22);
      background: rgba(255, 255, 255, 0.08);
      color: #ffffff;
      font: inherit;
      font-size: 12.2px;
      font-weight: 300;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 9px;
      cursor: pointer;
      transition: background 0.16s ease, border-color 0.16s ease;
    }
    .ham-google-btn:hover {
      background: rgba(255, 255, 255, 0.14);
      border-color: rgba(255, 255, 255, 0.36);
    }
    .ham-google-btn:disabled {
      opacity: 0.6;
      cursor: wait;
    }
    .ham-sep {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 10.5px;
      color: rgba(203, 219, 236, 0.6);
    }
    .ham-sep::before,
    .ham-sep::after {
      content: '';
      flex: 1;
      height: 1px;
      background: rgba(255, 255, 255, 0.1);
    }
    .ham-err {
      font-size: 11.2px;
      color: #fda4af;
      min-height: 14px;
    }
    .ham-info {
      font-size: 11.2px;
      color: #7dd3fc;
      min-height: 14px;
    }
    .hp-precision-bar,
    .hp-footer-bar {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .hp-pick-box {
      display: flex;
      flex-direction: column;
      gap: 3px;
      padding: 7px 9px;
      border-radius: var(--r-ctl, 3px);
      background: rgba(6, 13, 24, 0.72);
      border: 1px solid color-mix(in srgb, var(--hub-accent, #34d399) 34%, rgba(255, 255, 255, 0.1));
      font-size: 10.6px;
      font-weight: 300;
      color: #e2e8f0;
    }
    .hp-pick-box[hidden] { display: none; }
    .hp-pick-mono {
      font-family: var(--font-num, "Geist Mono Variable", monospace);
      font-size: 10.3px;
      color: #a7f3d0;
    }
    .hp-btn.active {
      border-color: var(--hub-accent, #34d399);
      background: color-mix(in srgb, var(--hub-accent, #34d399) 24%, rgba(8, 18, 32, 0.75));
      color: #ffffff;
    }
    .hp-draw-bar {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 8px 9px;
      border-radius: var(--r-ctl, 3px);
      background: rgba(6, 13, 24, 0.82);
      border: 1px solid color-mix(in srgb, var(--hub-accent, #38bdf8) 44%, rgba(255, 255, 255, 0.12));
    }
    .hp-draw-bar[hidden] { display: none; }
    .hp-draw-row {
      display: flex;
      align-items: center;
      gap: 5px;
      flex-wrap: wrap;
    }
    .hp-input {
      flex: 1;
      min-width: 110px;
      height: 26px;
      padding: 0 8px;
      border-radius: var(--r-ctl, 3px);
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(8, 17, 30, 0.78);
      color: #eef5fc;
      font: inherit;
      font-weight: 300;
      font-size: 11.2px;
      outline: none;
    }
    .hp-input:focus {
      border-color: var(--hub-accent, #38bdf8);
    }
    .hp-swatch {
      width: 16px;
      height: 16px;
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.35);
      cursor: pointer;
      padding: 0;
      flex-shrink: 0;
    }
    .hp-swatch.active {
      outline: 2px solid #ffffff;
      outline-offset: 1px;
    }
    .hp-editor-box {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 9px 10px;
      border-radius: var(--r-ctl, 3px);
      background: rgba(6, 14, 26, 0.72);
      border: 1px solid color-mix(in srgb, var(--hub-accent, #38bdf8) 28%, rgba(255, 255, 255, 0.10));
    }
    .hp-editor-lbl {
      font-size: 10.6px;
      font-weight: 300;
      color: rgba(203, 219, 236, 0.85);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
    }
    .hp-feat-chip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 5px 7px;
      border-radius: 3px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      font-size: 11px;
      cursor: pointer;
    }
    .hp-feat-chip:hover {
      border-color: color-mix(in srgb, var(--hub-accent, #38bdf8) 55%, #ffffff);
    }
    .hp-num {
      font-family: var(--font-num, "Geist Mono Variable", monospace);
      font-variant-numeric: tabular-nums;
      font-size: 10.2px;
      color: #a7f3d0;
    }
    .hp-badge.link {
      background: rgba(56, 189, 248, 0.16);
      border-color: rgba(56, 189, 248, 0.45);
      color: #bae6fd;
    }
    .hp-badge.priv {
      background: rgba(148, 163, 184, 0.16);
      border-color: rgba(148, 163, 184, 0.42);
      color: #cbd5e1;
    }
    @media (max-width: 640px) {
      #hub-panel {
        top: auto;
        right: 10px;
        left: 10px;
        bottom: 92px;
        width: auto;
        max-height: 46vh;
      }
      #hub-panel.collapsed {
        left: auto;
        width: auto;
      }
    }
  `,document.head.appendChild(e)}var l=[{id:`tous`,short:`Tous domaines`,title:`Tous les acteurs & domaines`,accent:`#34d399`,spaceMatch:null},{id:`mairie`,short:`Mairie`,title:`Mairie, Services & Territoire`,accent:`#60a5fa`,spaceMatch:`mairie`},{id:`commerces`,short:`Commerces`,title:`Commerces & Entreprises locales`,accent:`#34d399`,spaceMatch:`commerces`},{id:`associations`,short:`Assos & Lac`,title:`Associations, Nautisme & Pêche`,accent:`#f59e0b`,spaceMatch:`associations`},{id:`patrimoine`,short:`Patrimoine`,title:`Patrimoine & Musée (CRESS)`,accent:`#fbbf24`,spaceMatch:`patrimoine`}];function u({flyTo:i,clickPing:a,getWaterY:u,requestMapPick:d,metiersTools:f,toLatLon:p,sampleDepthAt:m,getLandInfoAt:ee,getCurNgf:te,onDomainSwitch:ne,onSpaceSwitch:re,showToast:h}){c();let g=`tous`,_=`dossiers`,v={communes:[],places:[],events:[],zones:[],dossiers:[],online:!1},y={user:null,profile:null},b=null,x=!1,S=null,C=[],w=[],T=`#38bdf8`,E=``,D={mode:`none`,count:0,stats:{length_m:0,area_m2:0,perimeter_m:0}},O=()=>({id:null,commune_id:`sanguinet`,owner_id:null,author_label:``,domain:g===`tous`?`mairie`:g,title:`Nouveau relevé territorial`,description:``,visibility:`private`,share_token:null,approved:!1,features:[],slides:[]}),k=O(),A=document.createElement(`aside`);A.id=`hub-panel`,A.setAttribute(`aria-label`,`Acteurs, Domaines & Précision`),A.innerHTML=`
    <div class="hp-head">
      <div class="hp-head-l">
        <span class="hp-kicker"><span class="hp-dot off" id="hp-dot"></span><span id="hp-commune-lbl">Sanguinet · Live Supabase</span></span>
        <span class="hp-title" id="hp-space-title">Tous les acteurs &amp; domaines</span>
      </div>
      <div class="hp-head-actions">
        <button type="button" class="hp-btn" id="hub-auth-btn" title="Connexion Commerçant, Association ou Mairie">Acteurs</button>
        <button type="button" class="hp-btn" id="hub-collapse-btn" aria-expanded="true" title="Réduire / Ouvrir">−</button>
      </div>
    </div>
    <div class="hp-body">
      <div class="hp-spaces" id="hp-spaces"></div>
      <div class="hp-precision-bar">
        <button type="button" class="hp-btn" data-draw="point" title="Poser un point GPS / cote NGF sur la carte">Point NGF</button>
        <button type="button" class="hp-btn" data-draw="line" title="Mesurer une distance multi-points en 3D">Distance</button>
        <button type="button" class="hp-btn" data-draw="polygon" title="Mesurer une surface et un périmètre en 3D">Surface</button>
        <button type="button" class="hp-btn" id="hp-cut-btn" title="Tracer une coupe bathymétrique">Coupe</button>
        <button type="button" class="hp-btn" id="hp-export-btn" title="Exporter en GeoJSON">GeoJSON</button>
        <button type="button" class="hp-btn" id="hp-export-dxf-btn" title="Exporter en DXF (AutoCAD / QGIS)">DXF</button>
        <button type="button" class="hp-btn" id="hp-shot-btn" title="Télécharger une capture PNG">PNG</button>
      </div>
      <div class="hp-draw-bar" id="hp-draw-bar" hidden>
        <div class="hp-draw-row">
          <input type="text" class="hp-input" id="hp-draw-label" placeholder="Nom du relevé ou de la zone…" />
          <button type="button" class="hp-swatch active" data-dcol="#38bdf8" style="background:#38bdf8" aria-label="Bleu lac"></button>
          <button type="button" class="hp-swatch" data-dcol="#34d399" style="background:#34d399" aria-label="Vert émeraude"></button>
          <button type="button" class="hp-swatch" data-dcol="#f59e0b" style="background:#f59e0b" aria-label="Ambre"></button>
          <button type="button" class="hp-swatch" data-dcol="#f43f5e" style="background:#f43f5e" aria-label="Rubis"></button>
        </div>
        <div class="hp-editor-lbl">
          <span class="hp-num" id="hp-draw-metrics">Cliquez sur la carte 3D…</span>
        </div>
        <div class="hp-draw-row">
          <button type="button" class="hp-btn active" id="hp-draw-finish">Terminer tracé</button>
          <button type="button" class="hp-btn" id="hp-draw-undo">Retirer 1 pt</button>
          <button type="button" class="hp-btn" id="hp-draw-cancel">Annuler</button>
        </div>
      </div>
      <div class="hp-pick-box" id="hp-pick-readout" hidden></div>
      <div class="hp-search-row">
        <input type="search" id="hub-search" placeholder="Rechercher dossier, lieu, commerce, asso…" aria-label="Rechercher dans les domaines" />
      </div>
      <div class="hp-tabs" role="tablist">
        <button type="button" class="hp-tab active" data-htab="dossiers">Dossiers (0)</button>
        <button type="button" class="hp-tab" data-htab="places">Lieux (0)</button>
        <button type="button" class="hp-tab" data-htab="events">Agenda (0)</button>
        <button type="button" class="hp-tab" data-htab="zones">Zones (0)</button>
      </div>
      <div class="hp-list" id="hp-list"></div>
    </div>
  `,document.body.appendChild(A);let j=document.createElement(`div`);j.id=`hub-actor-modal`,j.hidden=!0,j.innerHTML=`
    <div class="ham-box" role="dialog" aria-modal="true" aria-label="Espace Acteurs Locaux">
      <div class="ham-head">
        <h3>Espace Acteurs · Sanguinet Hub</h3>
        <button type="button" class="hp-btn" id="ham-close">Fermer</button>
      </div>
      <div id="ham-content"></div>
    </div>
  `,document.body.appendChild(j);let ie=A.querySelector(`#hp-dot`),ae=A.querySelector(`#hp-commune-lbl`),oe=A.querySelector(`#hp-space-title`),M=A.querySelector(`#hp-spaces`),N=A.querySelector(`#hub-search`),P=A.querySelector(`#hp-list`),F=A.querySelector(`#hub-auth-btn`),I=A.querySelector(`#hub-collapse-btn`),L=[...A.querySelectorAll(`[data-draw]`)],se=A.querySelector(`#hp-draw-bar`),R=A.querySelector(`#hp-draw-label`),z=A.querySelector(`#hp-draw-metrics`),B=A.querySelector(`#hp-draw-finish`),V=A.querySelector(`#hp-draw-undo`),ce=A.querySelector(`#hp-draw-cancel`),le=A.querySelector(`#hp-cut-btn`),H=A.querySelector(`#hp-pick-readout`),ue=A.querySelector(`#hp-export-btn`),de=A.querySelector(`#hp-export-dxf-btn`),fe=A.querySelector(`#hp-shot-btn`),U=[...A.querySelectorAll(`.hp-tab`)],W=j.querySelector(`#ham-content`);for(let e of l){let t=document.createElement(`button`);t.type=`button`,t.className=`hp-sp-pill`,t.dataset.space=e.id,t.style.setProperty(`--sp-c`,e.accent),t.textContent=e.short,t.addEventListener(`click`,()=>{Q(e.id),ne?.(e.id),re?.(e.id)}),M.appendChild(t)}function G(){if(!S){H.hidden=!0;return}H.hidden=!1;let e=S.depth_m>.02?`Profondeur ${S.depth_m.toFixed(2).replace(`.`,`,`)} m · Fond ${(S.ngf_m-S.depth_m).toFixed(2).replace(`.`,`,`)} m NGF`:`Sol IGN +${S.rel_m.toFixed(2).replace(`.`,`,`)} m · Cote ${(S.ngf_m+S.rel_m).toFixed(2).replace(`.`,`,`)} m NGF`;H.innerHTML=`
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
        <span class="hp-pick-mono">WGS84 ${S.lat.toFixed(5)}, ${S.lon.toFixed(5)}</span>
        <button type="button" class="hp-btn" id="hp-copy-pick" style="height:22px;padding:0 7px;font-size:10px">Copier</button>
      </div>
      <span class="hp-pick-mono">Carte (${S.x_m} m, ${S.z_m} m) · ${e}</span>
    `,H.querySelector(`#hp-copy-pick`)?.addEventListener(`click`,async()=>{let t=`${S.lat}, ${S.lon} | x=${S.x_m}m z=${S.z_m}m | ${e}`;try{await navigator.clipboard.writeText(t),h?.(`Coordonnées copiées`)}catch{h?.(t)}})}function pe({onPicked:e}={}){d&&(x?(x=!1,d(null)):(f?.cancelDraw?.(),x=!0,d(t=>{if(x=!1,!t)return;let n=p?.(t.x,t.z)||{lat:44.4838,lon:-1.076},r=m?.(t.x,t.z)??0,i=ee?.(t.x,t.z),o=te?.()??20.7;S={x_m:Math.round(t.x),z_m:Math.round(t.z),lat:Number(n.lat.toFixed(6)),lon:Number(n.lon.toFixed(6)),depth_m:Number(r.toFixed(2)),rel_m:Number((i?.relM??0).toFixed(2)),ngf_m:Number(o.toFixed(2))},a?.trigger?.(t.x,u?.()??0,t.z,`#34d399`),G(),e?.(S)})))}function K(){let e=D.mode;L.forEach(t=>t.classList.toggle(`active`,t.dataset.draw===e)),se.hidden=e===`none`,e!==`none`&&(e===`point`?(z.textContent=`Cliquez sur la carte pour relever un point GPS / NGF`,B.style.display=`none`,V.style.display=`none`):e===`line`?(B.style.display=``,V.style.display=``,B.disabled=D.count<2,z.textContent=D.count<2?`${D.count} point — cliquez au moins 2 points`:`${D.count} pts · Distance : ${r(D.stats.length_m)}`):e===`polygon`&&(B.style.display=``,V.style.display=``,B.disabled=D.count<3,z.textContent=D.count<3?`${D.count} sommet — cliquez au moins 3 sommets`:`${D.count} pts · Surface : ${n(D.stats.area_m2)} · Pér. ${r(D.stats.perimeter_m)}`))}function me(e){if(!f)return;x=!1;let t=document.getElementById(`btn-cut`);t?.classList.contains(`active`)&&t.click(),f.startDraw(e,{label:E,color:T,onPointSampled:e=>{S=e,G()},onFeatureAdded:e=>{k.features=[...k.features,e],f.renderFeatures(k.features),_=`dossiers`,U.forEach(e=>e.classList.toggle(`active`,e.dataset.htab===`dossiers`)),R.value=``,E=``,h?.(`${e.label} ajouté au dossier`),X()},onDraftUpdate:e=>{D=e,K()},onDrawModeChange:e=>{D={mode:e,count:0,stats:{length_m:0,area_m2:0,perimeter_m:0}},K()}})}L.forEach(e=>e.addEventListener(`click`,()=>me(e.dataset.draw))),R?.addEventListener(`input`,()=>{E=R.value,f?.setDraftStyle?.({label:E})}),A.querySelectorAll(`[data-dcol]`).forEach(e=>{e.addEventListener(`click`,()=>{T=e.dataset.dcol,A.querySelectorAll(`[data-dcol]`).forEach(t=>t.classList.toggle(`active`,t===e)),f?.setDraftStyle?.({color:T})})}),B?.addEventListener(`click`,()=>f?.finishDraw?.()),V?.addEventListener(`click`,()=>f?.undoLastVertex?.()),ce?.addEventListener(`click`,()=>f?.cancelDraw?.()),le?.addEventListener(`click`,()=>{f?.cancelDraw?.(),document.getElementById(`btn-cut`)?.click()}),fe?.addEventListener(`click`,()=>document.getElementById(`btn-shot`)?.click()),de?.addEventListener(`click`,()=>{let e=k.features.length?k.features:[...C.map(e=>({kind:`point`,label:e.name,coords:[[e.lon,e.lat]]})),...w.filter(e=>Array.isArray(e.geom)&&e.geom.length>=3).map(e=>({kind:`polygon`,label:e.label,coords:e.geom}))];if(!e.length){h?.(`Aucune géométrie à exporter en DXF`);return}let n=t({...k,features:e}),r=new Blob([n],{type:`application/dxf;charset=utf-8`}),i=document.createElement(`a`);i.href=URL.createObjectURL(r),i.download=`sanguinet-dossier-${k.domain||g}.dxf`,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),1500),h?.(`Export DXF (${e.length} entité(s))`)}),ue?.addEventListener(`click`,()=>{if(k.features.length){let t=e(k),n=new Blob([JSON.stringify(t,null,2)],{type:`application/geo+json;charset=utf-8`}),r=document.createElement(`a`);r.href=URL.createObjectURL(n),r.download=`sanguinet-dossier-${k.domain||g}.geojson`,r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),1500),h?.(`Export GeoJSON (${t.features.length} mesure(s))`);return}let t=[...C.map(e=>({type:`Feature`,properties:{kind:`place`,name:e.name,space:e.space,category:e.category,subtitle:e.subtitle,opening_hours:e.opening_hours,status:e.status,x_m:e.x_m,z_m:e.z_m},geometry:{type:`Point`,coordinates:[e.lon,e.lat]}})),...w.map(e=>({type:`Feature`,properties:{kind:`zone`,label:e.label,zone_kind:e.kind,description:e.description,color:e.color},geometry:null}))],n={type:`FeatureCollection`,exported_at:new Date().toISOString(),domain:g,features:t},r=new Blob([JSON.stringify(n,null,2)],{type:`application/geo+json;charset=utf-8`}),i=document.createElement(`a`);i.href=URL.createObjectURL(r),i.download=`sanguinet-${g}.geojson`,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),1500),h?.(`Export GeoJSON (${t.length} entité(s))`)}),I.addEventListener(`click`,()=>{let e=A.classList.toggle(`collapsed`);I.textContent=e?`+`:`−`,I.setAttribute(`aria-expanded`,String(!e))}),U.forEach(e=>{e.addEventListener(`click`,()=>{_=e.dataset.htab,U.forEach(t=>t.classList.toggle(`active`,t===e)),X()})});let q=()=>{b?.abort(),b=null,j.hidden=!0};N.addEventListener(`input`,()=>X()),j.querySelector(`#ham-close`).addEventListener(`click`,q),j.addEventListener(`click`,e=>{e.target===j&&q()}),F.addEventListener(`click`,async()=>{let{getSessionActor:e}=await o();y=await e(),Z(),j.hidden=!1});function he(e){return e.kind===`polygon`&&Number.isFinite(e.area_m2)?`${n(e.area_m2)} · ${r(e.perimeter_m||0)}`:e.kind===`line`&&Number.isFinite(e.length_m)?r(e.length_m):Number.isFinite(e.depth_m)&&e.depth_m>.02?`-${e.depth_m.toFixed(2).replace(`.`,`,`)} m`:`${(e.ngf_m??20.7).toFixed(2).replace(`.`,`,`)} m NGF`}function J(e,{fly:t=!0}={}){k={id:e.id||null,commune_id:e.commune_id||`sanguinet`,owner_id:e.owner_id||null,author_label:e.author_label||``,domain:e.domain||`mairie`,title:e.title||`Dossier sans titre`,description:e.description||``,visibility:e.visibility||`private`,share_token:e.share_token||null,approved:!!e.approved,features:Array.isArray(e.features)?e.features.map(e=>({...e,coords:(e.coords||[]).map(e=>[...e])})):[],slides:Array.isArray(e.slides)?e.slides.map(e=>({...e})):[]},f?.renderFeatures?.(k.features),t&&k.features[0]&&f?.flyToFeature?.(k.features[0]),X()}async function Y(e,t=!0){if(!e)return;let n=`${window.location.origin}/metiers.html?dossier=${encodeURIComponent(e)}${t?`&pres=1`:``}`;try{await navigator.clipboard.writeText(n),h?.(`Lien partageable copié dans le presse-papiers`)}catch{h?.(n)}}function X(){let e=(N.value||``).trim().toLowerCase(),t=l.find(e=>e.id===g)||l[0],n=!!(y.profile&&(y.profile.role===`admin`||y.profile.role===`mairie`&&y.profile.verified)),r=(v.dossiers||[]).filter(r=>e?`${r.title} ${r.description} ${r.author_label} ${r.domain}`.toLowerCase().includes(e):t.id===`mairie`&&n&&r.visibility===`public`&&!r.approved||t.id===`tous`?!0:r.domain===t.id),c=v.places.filter(r=>e?`${r.name} ${r.subtitle} ${r.description} ${(r.tags||[]).join(` `)}`.toLowerCase().includes(e):t.id===`mairie`&&n&&r.status===`pending`||!t.spaceMatch?!0:r.space===t.spaceMatch),d=v.events.filter(n=>e?`${n.title} ${n.description}`.toLowerCase().includes(e):!t.spaceMatch||t.id===`mairie`||n.space===t.spaceMatch),p=v.zones.filter(t=>`${t.label} ${t.description} ${t.kind}`.toLowerCase().includes(e));C=c,w=p,U[0].textContent=`Dossiers (${r.length})`,U[1].textContent=`Lieux (${c.length})`,U[2].textContent=`Agenda (${d.length})`,U[3].textContent=`Zones (${p.length})`,P.replaceChildren();let m=e=>{let t=document.createElement(`div`);t.className=`hp-card-sub`,t.style.padding=`8px 2px`,t.textContent=e,P.appendChild(t)};if(_===`dossiers`){let e=document.createElement(`div`);e.className=`hp-editor-box`;let t=k.share_token&&k.visibility!==`private`?`${window.location.origin}/metiers.html?dossier=${encodeURIComponent(k.share_token)}&pres=1`:``;e.innerHTML=`
        <div class="hp-editor-lbl">
          <span>Dossier actif · ${k.id?`Enregistré`:`Brouillon local`}</span>
          <span class="hp-num">${k.features.length} mesure(s) · ${k.slides.length} vue(s)</span>
        </div>
        <input type="text" class="hp-input" id="hp-dos-title" maxlength="140" value="${s(k.title)}" placeholder="Titre du dossier 3D" />
        <select class="hp-input" id="hp-dos-vis" aria-label="Visibilité du dossier">
          <option value="private" ${k.visibility===`private`?`selected`:``}>Privé (brouillon interne)</option>
          <option value="link" ${k.visibility===`link`?`selected`:``}>Lien partageable immédiat</option>
          <option value="public" ${k.visibility===`public`?`selected`:``}>Public communal (soumis à validation Mairie)</option>
        </select>
        <div id="hp-dos-feats" style="display:flex;flex-direction:column;gap:4px"></div>
        <div class="hp-draw-row">
          <button type="button" class="hp-btn" id="hp-add-slide-btn">+ Capturer vue 3D</button>
          <button type="button" class="hp-btn active" id="hp-pres-btn">Présentation 3D</button>
          <button type="button" class="hp-btn" id="hp-save-dos-btn">Enregistrer</button>
          <button type="button" class="hp-btn" id="hp-new-dos-btn">Nouveau</button>
        </div>
        ${t?`
          <div class="hp-draw-row" style="padding-top:2px">
            <span class="hp-num" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${s(t)}</span>
            <button type="button" class="hp-btn" id="hp-copy-dos-link" style="height:22px;padding:0 7px;font-size:10px">Copier lien</button>
          </div>
        `:``}
      `;let i=e.querySelector(`#hp-dos-title`),a=e.querySelector(`#hp-dos-vis`),c=e.querySelector(`#hp-dos-feats`);i.addEventListener(`input`,()=>{k.title=i.value}),a.addEventListener(`change`,()=>{k.visibility=a.value});for(let e of k.features){let t=document.createElement(`div`);t.className=`hp-feat-chip`,t.innerHTML=`
          <span style="display:flex;align-items:center;gap:6px;min-width:0;overflow:hidden">
            <span style="width:7px;height:7px;border-radius:50%;background:${s(e.color||`#38bdf8`)};flex-shrink:0"></span>
            <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${s(e.label)}</span>
          </span>
          <span style="display:flex;align-items:center;gap:6px;flex-shrink:0">
            <span class="hp-num">${s(he(e))}</span>
            <button type="button" class="hp-btn" data-rm-feat="${s(e.id)}" style="height:20px;padding:0 6px;font-size:10px" title="Retirer">×</button>
          </span>
        `,t.addEventListener(`click`,()=>f?.flyToFeature?.(e)),t.querySelector(`[data-rm-feat]`)?.addEventListener(`click`,t=>{t.stopPropagation(),k.features=k.features.filter(t=>t.id!==e.id),f?.renderFeatures?.(k.features),X()}),c.appendChild(t)}if(e.querySelector(`#hp-add-slide-btn`).addEventListener(`click`,()=>{let e=k.slides.length+1,t=f?.captureCurrentSlide?.({title:`${e}. ${k.title||`Vue 3D`}`,note:k.features.length?`${k.features.length} mesure(s) affichée(s)`:`Panorama sur la baie`});t&&(k.slides=[...k.slides,t],h?.(`Vue 3D ${e} capturée (${t.ngf.toFixed(2).replace(`.`,`,`)} m NGF)`),X())}),e.querySelector(`#hp-pres-btn`).addEventListener(`click`,()=>{f?.startPresentation?.(k,0)}),e.querySelector(`#hp-new-dos-btn`).addEventListener(`click`,()=>{k=O(),f?.renderFeatures?.([]),X()}),e.querySelector(`#hp-copy-dos-link`)?.addEventListener(`click`,()=>{Y(k.share_token,!0)}),e.querySelector(`#hp-save-dos-btn`).addEventListener(`click`,async()=>{let{getSessionActor:e,saveHubDossier:t}=await o();if(y=await e(),!y.user){h?.(`Connectez-vous (Google ou Email) pour enregistrer sur Supabase`),Z(`signin`),j.hidden=!1;return}let r=(k.title||``).trim();if(!r){h?.(`Saisissez un titre pour le dossier`);return}let i=k.domain&&k.domain!==`tous`?k.domain:g===`tous`?`mairie`:g,a=n&&k.visibility===`public`;try{let e=await t({id:k.id||void 0,commune_id:y.profile?.commune_id||`sanguinet`,owner_id:y.user.id,author_label:y.profile?.org_name||y.user.email||`Acteur Sanguinet`,domain:i,title:r,description:k.description||``,visibility:k.visibility,approved:a,features:k.features,slides:k.slides});k={...e},h?.(e.visibility===`private`?`Dossier enregistré en brouillon privé`:e.visibility===`link`?`Dossier enregistré — lien partageable prêt`:a?`Dossier publié sur le Hub communal`:`Dossier transmis pour validation Mairie`),await $()}catch(e){h?.(e.message||`Erreur lors de l’enregistrement`)}}),P.appendChild(e),!r.length)m(`Aucun dossier publié pour ce domaine.`);else for(let e of r){let t=document.createElement(`div`);t.className=`hp-card`,t.style.cursor=`default`;let r=e.visibility===`public`?e.approved?`<span class="hp-badge">Public</span>`:`<span class="hp-badge pending">À valider</span>`:e.visibility===`link`?`<span class="hp-badge link">Lien partagé</span>`:`<span class="hp-badge priv">Privé</span>`,i=Array.isArray(e.features)?e.features.length:0,a=Array.isArray(e.slides)?e.slides.length:0,c=y.user&&y.user.id===e.owner_id;t.innerHTML=`
            <div class="hp-card-top">
              <span class="hp-card-name">${s(e.title)}</span>
              ${r}
            </div>
            <span class="hp-card-sub">${s(e.author_label||e.domain)}${e.description?` · ${s(e.description)}`:``}</span>
            <span class="hp-num">${i} mesure(s) · ${a} vue(s)</span>
            <div class="hp-mod-bar" style="flex-wrap:wrap">
              <button type="button" class="hp-btn" data-dos-load="${s(e.id)}">Charger</button>
              <button type="button" class="hp-btn active" data-dos-pres="${s(e.id)}">Présentation 3D</button>
              ${e.visibility!==`private`&&e.share_token?`<button type="button" class="hp-btn" data-dos-link="${s(e.share_token)}">Lien</button>`:``}
              ${n&&e.visibility===`public`&&!e.approved?`<button type="button" class="hp-btn" data-dos-mod="${s(e.id)}">Valider</button>`:``}
              ${c||n?`<button type="button" class="hp-btn" data-dos-del="${s(e.id)}">Suppr.</button>`:``}
            </div>
          `,t.querySelector(`[data-dos-load]`)?.addEventListener(`click`,()=>{J(e,{fly:!0}),h?.(`Dossier chargé : ${e.title}`)}),t.querySelector(`[data-dos-pres]`)?.addEventListener(`click`,()=>{J(e,{fly:!1}),f?.startPresentation?.(e,0)}),t.querySelector(`[data-dos-link]`)?.addEventListener(`click`,()=>{Y(e.share_token,!0)}),t.querySelector(`[data-dos-mod]`)?.addEventListener(`click`,async()=>{let{moderateHubDossier:t}=await o();await t(e.id,!0),h?.(`${e.title} validé et publié`),await $()}),t.querySelector(`[data-dos-del]`)?.addEventListener(`click`,async()=>{let{deleteHubDossier:t}=await o();await t(e.id),k.id===e.id&&(k=O()),h?.(`Dossier supprimé`),await $()}),P.appendChild(t)}}else if(_===`places`){if(!c.length)return m(`Aucun lieu pour ce filtre.`);for(let e of c){let r=document.createElement(`button`);r.type=`button`,r.className=`hp-card`;let s=e.status===`pending`?`<span class="hp-badge pending">À valider</span>`:e.is_open_now?`<span class="hp-badge">Ouvert</span>`:``;if(r.innerHTML=`
          <div class="hp-card-top">
            <span class="hp-card-name">${e.name}</span>
            ${s}
          </div>
          <span class="hp-card-sub">${e.subtitle||e.category}</span>
          ${e.opening_hours?`<span class="hp-card-meta">${e.opening_hours}</span>`:``}
        `,r.addEventListener(`click`,()=>{let n={x:e.x_m,y:8,z:e.z_m},r={x:e.x_m-260,y:170,z:e.z_m+340};i?.(n,r,950),a?.trigger?.(e.x_m,u?.()??0,e.z_m,t.accent)}),n&&e.status===`pending`){let t=document.createElement(`div`);t.className=`hp-mod-bar`;let n=document.createElement(`button`);n.type=`button`,n.className=`hp-btn`,n.textContent=`Valider & publier`,n.addEventListener(`click`,async t=>{t.stopPropagation();let{moderateHubPlace:n}=await o();await n(e.id,`published`),h?.(`${e.name} publié`),await $()}),t.appendChild(n),r.appendChild(t)}P.appendChild(r)}}else if(_===`events`){if(!d.length)return m(`Aucun événement à venir.`);for(let e of d){let n=document.createElement(`button`);n.type=`button`,n.className=`hp-card`;let r=new Date(e.starts_at).toLocaleDateString(`fr-FR`,{weekday:`short`,day:`numeric`,month:`short`});n.innerHTML=`
          <div class="hp-card-top">
            <span class="hp-card-name">${e.title}</span>
            <span class="hp-badge">${r}</span>
          </div>
          <span class="hp-card-sub">${e.description}</span>
        `,n.addEventListener(`click`,()=>{i?.({x:e.x_m,y:8,z:e.z_m},{x:e.x_m-280,y:185,z:e.z_m+360},950),a?.trigger?.(e.x_m,u?.()??0,e.z_m,t.accent)}),P.appendChild(n)}}else{if(!p.length)return m(`Aucune zone réglementaire active.`);for(let e of p){let t=document.createElement(`div`);t.className=`hp-card`,t.style.cursor=`default`,t.innerHTML=`
          <div class="hp-card-top">
            <span class="hp-card-name">${e.label}</span>
            <span class="hp-badge" style="border-color:${e.color};color:${e.color}">${e.kind}</span>
          </div>
          <span class="hp-card-sub">${e.description}</span>
        `,P.appendChild(t)}}}function Z(e=`signin`){if(y.user){let e=y.profile||{role:`visiteur`,org_name:y.user.email,verified:!1},t=y.user.app_metadata?.provider===`google`?`Compte Google`:`Email`,n=e.role||`visiteur`;W.innerHTML=`
        <div class="hp-card" style="cursor:default">
          <div class="hp-card-top">
            <span class="hp-card-name">${s(e.org_name||y.user.email)}</span>
            <span class="hp-badge">${s(n)}${e.verified?` · vérifié`:` · en attente`}</span>
          </div>
          <span class="hp-card-sub">Commune : ${s(e.commune_id||`sanguinet`)} · ${t}${y.user.email?` (${s(y.user.email)})`:``}</span>
        </div>
        ${e.verified?``:`
          <form id="ham-profile-form" style="display:flex;flex-direction:column;gap:6px;padding:8px 10px;border:1px solid rgba(255,255,255,0.1);border-radius:4px;background:rgba(255,255,255,0.03)">
            <span class="hp-card-meta">Compléter votre profil acteur local</span>
            <label class="ham-field">Rôle sur le territoire
              <select name="role">
                <option value="commercant" ${n===`commercant`?`selected`:``}>Commerçant / Hébergement / Camping</option>
                <option value="association" ${n===`association`?`selected`:``}>Association / Club nautique / AAPPMA</option>
                <option value="cress" ${n===`cress`?`selected`:``}>Patrimoine / CRESS / Musée</option>
                <option value="visiteur" ${n===`visiteur`?`selected`:``}>Citoyen / Contributeur</option>
              </select>
            </label>
            <label class="ham-field">Nom de la structure
              <input name="org_name" required value="${s(e.org_name||``)}" placeholder="Ex. Club Voile Sanguinet" />
            </label>
            <button type="submit" class="hp-btn" style="align-self:flex-start">Mettre à jour le profil</button>
          </form>
        `}
        <div class="ham-field"><span>Ajouter une fiche sur la carte 3D (Sanguinet)</span></div>
        <form id="ham-place-form" style="display:flex;flex-direction:column;gap:8px">
          <label class="ham-field">Nom du lieu / commerce / asso
            <input name="name" required placeholder="Ex. Restaurant du Port" />
          </label>
          <label class="ham-field">Espace Hub
            <select name="space">
              <option value="commerces">Vie Locale &amp; Commerces</option>
              <option value="associations">Associations, Nautisme &amp; Pêche</option>
              <option value="decouverte">Découverte &amp; Tourisme</option>
              <option value="patrimoine">Patrimoine &amp; Musée</option>
              <option value="mairie">Mairie &amp; Territoire</option>
            </select>
          </label>
          <label class="ham-field">Adresse / sous-titre
            <input name="subtitle" placeholder="Ex. Av. des Grands Lacs" />
          </label>
          <label class="ham-field">Horaires
            <input name="opening_hours" placeholder="Ex. 09h-19h" />
          </label>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
            <span class="hp-card-sub" id="ham-coord-lbl">${S?`Position relevée : ${S.lat.toFixed(5)}, ${S.lon.toFixed(5)}`:`Position par défaut : Bourg de Sanguinet`}</span>
            <button type="button" class="hp-btn" id="ham-pick-coord">Pointer sur la carte</button>
          </div>
          <div style="display:flex;gap:6px">
            <button type="submit" class="ham-cta" style="flex:1">Enregistrer la fiche</button>
            <button type="button" class="hp-btn" id="ham-signout">Déconnexion</button>
          </div>
          <div class="ham-err" id="ham-err"></div>
        </form>
      `,W.querySelector(`#ham-pick-coord`)?.addEventListener(`click`,()=>{j.hidden=!0,h?.(`Cliquez sur la carte 3D pour placer votre fiche`),pe({onPicked:e=>{j.hidden=!1;let t=W.querySelector(`#ham-coord-lbl`);t&&e&&(t.textContent=`Position relevée : ${e.lat.toFixed(5)}, ${e.lon.toFixed(5)}`)}})});let r=W.querySelector(`#ham-profile-form`);r&&r.addEventListener(`submit`,async t=>{t.preventDefault();let n=new FormData(t.target);try{let{updateActorProfile:t}=await o(),r=await t({userId:y.user.id,role:n.get(`role`),orgName:String(n.get(`org_name`)||``).trim(),communeId:e.commune_id||`sanguinet`});y={user:y.user,profile:r},F.textContent=r?.role||`Acteurs`,h?.(`Profil acteur mis à jour`),Z()}catch(e){W.querySelector(`#ham-err`).textContent=e.message||`Impossible de mettre à jour le profil`}}),W.querySelector(`#ham-signout`).addEventListener(`click`,async()=>{let{signOutActor:e}=await o();await e(),y={user:null,profile:null},F.textContent=`Acteurs`,Z(`signin`)}),W.querySelector(`#ham-place-form`).addEventListener(`submit`,async t=>{t.preventDefault();let n=new FormData(t.target);try{let{submitHubPlace:t}=await o();await t({commune_id:e.commune_id||`sanguinet`,owner_id:y.user.id,space:n.get(`space`),category:e.role===`association`?`association`:`commerce`,name:n.get(`name`),subtitle:n.get(`subtitle`)||``,opening_hours:n.get(`opening_hours`)||``,lat:S?.lat??44.4838,lon:S?.lon??-1.076,x_m:S?.x_m??4905,z_m:S?.z_m??-328,status:`pending`}),h?.(`Fiche transmise pour validation Mairie`),j.hidden=!0,await $()}catch(e){W.querySelector(`#ham-err`).textContent=e.message||`Erreur lors de l’envoi`}});return}let t=e===`signup`;W.innerHTML=`
      <div style="display:flex;gap:6px">
        <button type="button" class="hp-btn" id="ham-tab-in" style="flex:1;justify-content:center">Connexion</button>
        <button type="button" class="hp-btn" id="ham-tab-up" style="flex:1;justify-content:center">Créer un compte acteur</button>
      </div>
      <button type="button" class="ham-google-btn" id="ham-google-btn">
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.46a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.55-5.15 3.55-8.86z"/>
          <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.87-3c-1.07.72-2.44 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.11A12 12 0 0 0 12 24z"/>
          <path fill="#FBBC05" d="M5.27 14.29A7.22 7.22 0 0 1 4.89 12c0-.79.14-1.56.38-2.29V6.6H1.27a12 12 0 0 0 0 10.8l4-3.11z"/>
          <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.6l4 3.11C6.22 6.86 8.87 4.75 12 4.75z"/>
        </svg>
        <span>Continuer avec Google</span>
      </button>
      <div class="ham-sep">ou par email</div>
      <form id="ham-auth-form" style="display:flex;flex-direction:column;gap:8px">
        <label class="ham-field">Email professionnel / associatif
          <input type="email" name="email" required placeholder="contact@..." />
        </label>
        <label class="ham-field">Mot de passe
          <input type="password" name="password" required minlength="6" />
        </label>
        ${t?`
          <label class="ham-field">Rôle sur le territoire
            <select name="role">
              <option value="commercant">Commerçant / Hébergement / Camping</option>
              <option value="association">Association / Club nautique / AAPPMA</option>
              <option value="cress">Patrimoine / CRESS / Musée</option>
              <option value="visiteur">Citoyen / Contributeur</option>
            </select>
          </label>
          <label class="ham-field">Nom de la structure
            <input name="org_name" required placeholder="Ex. Club Voile Sanguinet" />
          </label>
        `:``}
        <button type="submit" class="ham-cta">${t?`Créer le compte acteur`:`Se connecter`}</button>
        <div class="ham-err" id="ham-err"></div>
      </form>
    `,W.querySelector(`#ham-tab-in`).addEventListener(`click`,()=>{b?.abort(),b=null,Z(`signin`)}),W.querySelector(`#ham-tab-up`).addEventListener(`click`,()=>{b?.abort(),b=null,Z(`signup`)});let n=W.querySelector(`#ham-google-btn`);n.addEventListener(`click`,async()=>{b?.abort();let e=new AbortController;b=e;let t=W.querySelector(`#ham-err`);t.className=`ham-info`,t.textContent=`Validation Google ouverte dans un nouvel onglet — sélectionnez votre compte Google…`,n.disabled=!0;try{let{signInWithGoogle:t,getSessionActor:n}=await o();await t({signal:e.signal}),b===e&&(b=null),y=await n(),F.textContent=y.profile?.role||`Acteurs`,h?.(`Connecté avec Google`),Z(),await $()}catch(r){if(b===e&&(b=null),r?.name===`AbortError`)return;t.className=`ham-err`,t.textContent=r.message||`Connexion Google indisponible`,n.disabled=!1}}),W.querySelector(`#ham-auth-form`).addEventListener(`submit`,async e=>{e.preventDefault();let n=new FormData(e.target);try{let{signUpActor:e,signInActor:r,getSessionActor:i}=await o();t?(await e({email:n.get(`email`),password:n.get(`password`),role:n.get(`role`),orgName:n.get(`org_name`)}),h?.(`Compte créé — vérifiez votre boîte mail ou connectez-vous`)):await r(n.get(`email`),n.get(`password`)),y=await i(),F.textContent=y.profile?.org_name?y.profile.role:`Acteurs`,Z(),await $()}catch(e){W.querySelector(`#ham-err`).textContent=e.message||`Authentification refusée`}})}let ge=!1,_e=async()=>{if(!ge){ge=!0;try{let{onActorAuthChange:e,getSessionActor:t}=await o();e(async e=>{[`SIGNED_IN`,`TOKEN_REFRESHED`,`SIGNED_OUT`].includes(e)&&(y=await t(),F.textContent=y.profile?.role||`Acteurs`,j.hidden||Z(),(e===`SIGNED_IN`||e===`SIGNED_OUT`)&&await $())})}catch{}}};function Q(e){let t=l.find(t=>t.id===e)||l[0];g=t.id,A.style.setProperty(`--hub-accent`,t.accent),oe.textContent=t.title,M.querySelectorAll(`.hp-sp-pill`).forEach(e=>e.classList.toggle(`active`,e.dataset.space===t.id)),X()}Q(g);async function $(){await _e();let{fetchHubDirectory:e,getSessionActor:t}=await o();v=await e(`sanguinet`),y=await t(),ie.classList.toggle(`off`,!v.online),ae.textContent=v.online?`Sanguinet · Live Supabase`:`Sanguinet · Mode hors-ligne`,y.profile?.role&&(F.textContent=y.profile.role),X()}async function ve(e,{autoPresent:t=!1}={}){if(!e)return null;try{let n=(v.dossiers||[]).find(t=>t.share_token===e)||await(await o()).fetchSharedDossierByToken(e);return n?(_=`dossiers`,U.forEach(e=>e.classList.toggle(`active`,e.dataset.htab===`dossiers`)),J(n,{fly:!t}),t?f?.startPresentation?.(n,0):h?.(`Dossier partagé chargé : ${n.title}`),n):(h?.(`Dossier partagé introuvable ou expiré`),null)}catch(e){return h?.(e.message||`Impossible d’ouvrir le dossier partagé`),null}}if(document.body.dataset.profile===`metiers`)$();else{let e=new MutationObserver(()=>{document.body.dataset.profile===`metiers`&&(e.disconnect(),$())});e.observe(document.body,{attributes:!0,attributeFilter:[`data-profile`]})}return{setDomain:Q,getDomain:()=>g,setSpace:Q,refresh:$,openSharedDossier:ve,getDirectory:()=>v,setCollapsed:e=>{A.classList.toggle(`collapsed`,e),I.textContent=e?`+`:`−`,I.setAttribute(`aria-expanded`,String(!e))}}}export{u as createHubPanelController};