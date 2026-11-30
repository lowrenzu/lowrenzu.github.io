import{D as e,j as t}from"./three-math-BIK3jXBq.js";var n=68,r=[{id:`lac`,start:0,end:8,shortLabel:`Le grand lac`,accent:`#38bdf8`,kicker:`Vue d’ensemble · Landes & Gironde`,title:`Le deuxième plus grand lac d’eau douce de France`,desc:`Retenu derrière le cordon dunaire atlantique, le lac de Cazaux-Sanguinet couvre 5 800 hectares entre forêt landaise et océan. Cette carte 3D réunit le relief LiDAR HD de l’IGN et la bathymétrie complète du bassin.`,metrics:[{to:5800,suffix:` ha`,label:`Surface en eau`},{value:`20,70 m NGF`,label:`Niveau réel`},{value:`5 m`,label:`Maille du fond`}],links:[],chips:[]},{id:`fosse`,start:8,end:22,shortLabel:`La fosse · 21,6 m`,accent:`#38bdf8`,kicker:`Bathymétrie & Clarté`,title:`Des plages en pente douce jusqu’à la fosse de 21,6 m`,desc:`À l’est, les plages descendent en pente très douce ; vers l’ouest, le fond plonge jusqu’à 21,6 m au pied des dunes littorales. L’eau devient transparente, le relief se creuse et les courbes de niveau dessinent la fosse.`,liveGauge:{label:`Profondeur sondée`,tone:`#38bdf8`},metrics:[],links:[],chips:[]},{id:`gourgue`,start:22,end:32,shortLabel:`Vallée noyée`,accent:`#fb923c`,kicker:`Simulation du niveau NGF`,title:`Sous le lac : l’ancienne vallée de la Gourgue`,desc:`En abaissant virtuellement le plan d’eau sous sa cote réelle de 20,70 m NGF, le lit sinueux de l’ancienne rivière Gourgue réapparaît. Le barrage éolien des dunes a lentement ennoyé toute la vallée.`,liveGauge:{label:`Niveau d’eau simulé`,tone:`#fb923c`},metrics:[],links:[],chips:[]},{id:`archeo`,start:32,end:43,shortLabel:`5 villages CRESS`,accent:`#fbbf24`,kicker:`Archéologie subaquatique · CRESS`,title:`Cinq villages engloutis sur 3 800 ans`,desc:`Plus un site est profond, plus il est ancien : Matocq (13 m, âge du Bronze), Put Blanc et ses 23 pirogues (12 m), La Forêt (10 m), l’enceinte de L’Estey du Large (7 m) et le temple gallo-romain de Losa (4 m).`,metrics:[],links:[{label:`Ouvrir l’animation Histoire 3D (3 800 ans) →`,href:`./musee.html`,primary:!0}],chips:[]},{id:`baie`,start:43,end:51,shortLabel:`Baie & ports`,accent:`#2dd4bf`,kicker:`Littoral & Maquettes LiDAR 3 m`,title:`La baie de Sanguinet, ses plages et ses trois ports`,desc:`Les hauts-fonds de sable clair relient la plage de Caton aux ports de Beau-Rivage, du Pavillon et de l’Estey. Chaque secteur dispose d’une maquette 3D en coupe dédiée.`,metrics:[],links:[{label:`Baie de Sanguinet →`,href:`./sanguinet.html`},{label:`Plage de Caton →`,href:`./caton.html`},{label:`Les 6 ports →`,href:`./ports.html`}],chips:[]},{id:`bourg`,start:51,end:59,shortLabel:`Bourg & Musée`,accent:`#34d399`,kicker:`Bourg 3D & Patrimoine`,title:`Le centre-bourg de Sanguinet et le Musée du Lac`,desc:`Sur le plateau oriental s’étend le bourg actuel : Place de la Mairie, Musée du Lac abritant les collections du CRESS, Église Saint-Sauveur, Café du Lac, voirie et plus de 7 700 bâtiments.`,metrics:[{to:7739,suffix:``,label:`Bâtiments IGN`},{to:23788,suffix:``,label:`Arbres LiDAR`},{to:39,suffix:``,label:`Pirogues recensées`}],links:[{label:`Musée · Histoire 3D →`,href:`./musee.html`,primary:!0},{label:`Parcourir Sanguinet →`,href:`./jeu.html`}],chips:[]},{id:`outils`,start:59,end:68,shortLabel:`Explorer`,accent:`#38bdf8`,kicker:`Outils d’analyse & Navigation libre`,title:`Explorer et mesurer le lac librement`,desc:`Survolez l’eau pour sonder la profondeur exacte, tracez une coupe entre deux rives, modifiez la cote NGF ou cliquez sur un lieu pour ouvrir sa fiche.`,metrics:[],links:[],chips:[`Sondeur temps réel`,`Outil Coupe 2D`,`Curseur NGF & Ères`,`Fiches Archéo CRESS`]}],i={lac:[{label:`Baie de Sanguinet`,sub:`Est`,x:4200,y:12,z:-820},{label:`Fosse centrale`,sub:`21,6 m`,x:-3498,y:12,z:-1097},{label:`Plage de Cazaux`,sub:`Nord`,x:-808,y:12,z:-4911},{label:`Port de Navarrosse`,sub:`Sud`,x:-3308,y:12,z:4897}],fosse:[{label:`Fosse centrale`,sub:`21,6 m`,x:-3498,y:6,z:-1097},{label:`Embouchure de la Gourgue`,sub:`15 m`,x:950,y:6,z:-1480}],gourgue:[{label:`Vallée noyée de la Gourgue`,sub:`Talweg`,x:2150,y:-4,z:-1310}],archeo:[{label:`Matocq`,sub:`13 m · Bronze`,x:1200,y:-13,z:-1500},{label:`Put Blanc`,sub:`12 m · 23 pirogues`,x:1850,y:-12,z:-1440},{label:`La Forêt`,sub:`10 m · Âges du Fer`,x:2500,y:-10,z:-1180},{label:`L’Estey du Large`,sub:`7 m · Enceinte`,x:3150,y:-7,z:-985},{label:`Losa`,sub:`4 m · Fanum & Ponts`,x:4225,y:-4,z:-990}],baie:[{label:`Plage de Caton`,sub:`Hauts-fonds`,x:4640,y:12,z:-1410},{label:`Port de Beau-Rivage`,sub:`Sud-est`,x:4985,y:12,z:-765},{label:`Halte du Pavillon`,sub:`Voile`,x:4195,y:12,z:-670},{label:`Port de l’Estey`,sub:`Nord`,x:2875,y:12,z:-105}],bourg:[{label:`Musée du Lac`,sub:`112 Pl. Mairie`,x:4973.3,y:14,z:-212.8},{label:`Mairie de Sanguinet`,sub:`Bourg`,x:4905.4,y:14,z:-328.2},{label:`Café du Lac`,sub:`Place Mairie`,x:4963,y:12,z:-306},{label:`Église Saint-Sauveur`,sub:`Centre`,x:5129.5,y:16,z:-486.7}],outils:[]},a=[{t:0,pos:new e(6480,1220,-960),tgt:new e(3600,0,-1050)},{t:8,pos:new e(4650,1220,420),tgt:new e(1850,0,-980)},{t:11.5,pos:new e(-400,1350,1150),tgt:new e(-3200,-14,-1100)},{t:15,pos:new e(-2100,640,650),tgt:new e(-3500,-18,-1100)},{t:18,pos:new e(-4950,430,250),tgt:new e(-3500,-18,-1100)},{t:20.5,pos:new e(-5250,560,-2050),tgt:new e(-3450,-18,-1150)},{t:22,pos:new e(-1800,1250,900),tgt:new e(-300,-14,-1150)},{t:26,pos:new e(600,1050,900),tgt:new e(1500,-12,-1250)},{t:32,pos:new e(2480,680,-180),tgt:new e(2250,-10,-1260)},{t:37.5,pos:new e(2520,235,-660),tgt:new e(2850,-8,-1060)},{t:43,pos:new e(3960,195,-650),tgt:new e(4225,-4,-990)},{t:47,pos:new e(3780,430,-1520),tgt:new e(4520,0,-920)},{t:51,pos:new e(4520,280,-1040),tgt:new e(4760,4,-640)},{t:59,pos:new e(4785,108,-430),tgt:new e(4960,14,-255)},{t:68,pos:new e(6480,1220,-960),tgt:new e(3600,0,-1050)}];function o(e,t,n,r){if(t<=e[0].t)return r.copy(e[0][n]);let i=e.length-1;if(t>=e[i].t)return r.copy(e[i][n]);let a=0;for(;a<i-1&&t>e[a+1].t;)a++;let o=e[a][n],s=e[a+1][n],c=(t-e[a].t)/Math.max(.001,e[a+1].t-e[a].t),l=c*c*c*(c*(c*6-15)+10);return r.lerpVectors(o,s,l)}var s=(e,t=0)=>e.toLocaleString(`fr-FR`,{minimumFractionDigits:t,maximumFractionDigits:t}),c=({camera:c,controls:l,sampleGroundYAt:ee,setWaterStyle:u,getWaterStyle:d,applyHour:f,getHour:p,setClarity:m,getClarity:h,setWire:g,getWire:te,setPhotoLandFast:_,getPhotoLand:ne,setExagBoost:v,setExagDiscrete:y,getExag:re,setLakeOnly:ie,getLakeOnly:ae,setDryLakeFast:b,setSceneDecorVisible:x,setWaterLevelFast:S,restoreWaterLevel:oe,getNgf:se,refNgf:C=20.7,setFillGlow:w,onTourToggle:ce})=>{let T=e=>document.getElementById(e),E=T(`btn-tour`);if(!E)return{isActive:()=>!1,start:()=>{},step:()=>!1};let le=document.createElement(`style`);le.textContent=`
    #lac-tour {
      --lt-accent: #38bdf8;
      --lt-glass: var(--glass-bg, rgba(10, 17, 27, 0.72));
      --lt-glass-strong: var(--glass-bg-strong, rgba(10, 17, 27, 0.84));
      --lt-ring: 0 0 0 1px rgba(255, 255, 255, 0.10);
      --lt-text: var(--text, #eef5fc);
      --lt-muted: var(--muted, rgba(203, 219, 236, 0.85));
      --lt-font-ui: var(--font-ui, "IBM Plex Sans Variable", "IBM Plex Sans", -apple-system, "Segoe UI", system-ui, sans-serif);
      --lt-font-num: var(--font-num, "Geist Mono Variable", "Geist Mono", ui-monospace, monospace);
      position: fixed; inset: 0; z-index: 45; pointer-events: none;
      display: none; overflow: hidden;
      font-family: var(--lt-font-ui);
      font-weight: 300;
      font-synthesis-weight: none;
      color: var(--lt-text);
    }
    #lac-tour *, #lac-tour *::before, #lac-tour *::after {
      box-sizing: border-box;
      font-weight: 300 !important;
      font-synthesis-weight: none;
    }
    #lac-tour.open { display: block; }

    /* Masquage propre des interfaces de fond (version normale + ?ui=a|b|c), #src reste TOUJOURS visible */
    body.tour-on :is(
      #ui, #top-tools, #pois, #probe-tip, #hud-left, #quick-dock,
      #sonar-box, #zone-map-card, #archeo-card, #profile-box, #app-toast,
      #ui-a-headbar, #ui-a-toggle,
      #ui-b-title, #ui-b-rail, #ui-b-ruler,
      #ui-c-title, #ui-c-sub, #ui-c-dock
    ),
    body.tour-on #bottom-bar > :not(#src) {
      opacity: 0 !important;
      visibility: hidden !important;
      pointer-events: none !important;
    }
    html:not(#_a) body.tour-on:not(#_b) #bottom-bar {
      display: flex !important;
      visibility: visible !important;
      opacity: 1 !important;
      background: transparent !important;
      border: 0 !important;
      box-shadow: none !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
      pointer-events: none !important;
    }
    html:not(#_a) body.tour-on:not(#_b) #src {
      display: inline-block !important;
      visibility: visible !important;
      opacity: 1 !important;
      position: fixed !important;
      left: auto !important;
      top: auto !important;
      transform: none !important;
      right: 20px !important;
      bottom: 108px !important;
      z-index: 48 !important;
      pointer-events: auto !important;
    }

    .lt-vignette {
      position: absolute; inset: 0; pointer-events: none;
      background: radial-gradient(ellipse at 50% 48%, transparent 58%, rgba(4, 10, 20, 0.36) 100%);
    }

    /* 1. En-tête compact en haut */
    #lt-topbar {
      position: fixed; top: 16px; left: 20px; right: 20px; z-index: 47;
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      pointer-events: none;
    }
    .lt-top-grp { display: flex; align-items: center; gap: 8px; pointer-events: auto; }
    .lt-brand {
      display: flex; flex-direction: column; gap: 1px;
      padding: 6px 12px; border-radius: 6px;
      background: var(--lt-glass); box-shadow: var(--lt-ring), 0 10px 26px rgba(0, 0, 0, 0.26);
      backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
    }
    .lt-brand-kicker { font-size: 10.5px; color: var(--lt-muted); letter-spacing: 0.02em; }
    .lt-brand-name { font-size: 14px; color: var(--lt-text); }

    .lt-top-btn {
      display: inline-flex; align-items: center; gap: 6px;
      height: 34px; padding: 0 12px; border: 0; border-radius: 3px;
      background: linear-gradient(180deg, rgba(125, 211, 252, 0.11), rgba(4, 10, 20, 0.42)), var(--lt-glass);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), var(--lt-ring), 0 8px 20px rgba(0, 0, 0, 0.26);
      backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
      color: var(--lt-text); font-family: inherit; font-size: 12px;
      cursor: pointer; white-space: nowrap;
      transition: background 0.18s ease, box-shadow 0.18s ease, color 0.18s ease;
    }
    .lt-top-btn:hover {
      background: radial-gradient(120% 140% at 50% 0%, color-mix(in srgb, var(--lt-accent) 28%, transparent), transparent 70%), linear-gradient(135deg, rgba(255, 255, 255, 0.14), rgba(8, 18, 32, 0.65)), var(--lt-glass-strong);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 0 0 1px var(--lt-accent), 0 10px 24px -4px color-mix(in srgb, var(--lt-accent) 38%, transparent);
      color: #ffffff;
    }
    .lt-top-btn.close { box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), inset 0 -2px 0 var(--lt-accent), var(--lt-ring); }

    /* Repères 3D sobres style Maquette A (profondeur positive, aucun chevauchement) */
    #lt-pins { position: absolute; inset: 0; z-index: 44; pointer-events: none; overflow: hidden; }
    .lt-pin {
      position: absolute; left: 0; top: 0; display: none; align-items: center; gap: 6px;
      height: 24px; padding: 0 10px 0 8px; border-radius: 3px;
      background: var(--lt-glass-strong);
      box-shadow: 0 0 0 1px color-mix(in srgb, var(--lt-accent) 48%, rgba(255, 255, 255, 0.14)), 0 6px 18px rgba(0, 0, 0, 0.34);
      backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      color: var(--lt-text); font-size: 11.5px; white-space: nowrap; will-change: translate;
    }
    .lt-pin-dot {
      width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0;
      background: var(--lt-accent);
    }
    .lt-pin::after {
      content: ''; position: absolute; left: 50%; bottom: -8px; transform: translateX(-50%);
      width: 1px; height: 8px; background: rgba(255, 255, 255, 0.45);
    }
    .lt-pin-sub {
      font-family: var(--lt-font-num); font-size: 10.5px; color: var(--lt-muted);
      font-variant-numeric: tabular-nums;
    }

    /* 2. Carte narrative unifiée en bas à gauche */
    #lt-card {
      position: fixed; left: 20px; bottom: 108px; z-index: 47;
      width: min(404px, calc(100vw - 40px));
      padding: 14px 16px; border-radius: 6px;
      background: var(--lt-glass-strong);
      backdrop-filter: blur(18px) saturate(140%); -webkit-backdrop-filter: blur(18px) saturate(140%);
      box-shadow: var(--lt-ring), 0 18px 46px rgba(0, 0, 0, 0.38);
      display: flex; flex-direction: column; gap: 10px;
      pointer-events: auto;
    }
    .lt-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .lt-head-l { display: flex; align-items: center; gap: 8px; min-width: 0; }
    #lt-badge {
      padding: 2px 7px; border-radius: 2px;
      font-family: var(--lt-font-num); font-size: 10.5px; font-variant-numeric: tabular-nums;
      background: color-mix(in srgb, var(--lt-accent) 18%, transparent);
      color: color-mix(in srgb, var(--lt-accent) 65%, #ffffff);
      white-space: nowrap;
    }
    #lt-kicker {
      font-size: 11.5px; color: var(--lt-muted);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    #lt-clock {
      font-family: var(--lt-font-num); font-size: 11.5px; color: var(--lt-muted);
      font-variant-numeric: tabular-nums; white-space: nowrap;
    }

    #lt-title { font-size: 17px; line-height: 1.26; color: #ffffff; margin: 0; }
    #lt-desc { font-size: 12.5px; line-height: 1.48; color: rgba(226, 232, 240, 0.92); margin: 0; }

    /* Jauge en direct (chapitres Clarté & Simulation NGF) */
    #lt-gauge {
      display: none; flex-direction: column; gap: 6px;
      padding: 9px 11px; border-radius: 4px;
      background: rgba(255, 255, 255, 0.04); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.06);
    }
    #lt-gauge.show { display: flex; }
    .lt-gauge-top { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; font-size: 11.5px; }
    #lt-gauge-lbl { color: var(--lt-muted); }
    #lt-gauge-val { font-family: var(--lt-font-num); font-size: 12.5px; color: var(--lt-accent); font-variant-numeric: tabular-nums; }
    .lt-gauge-track { width: 100%; height: 4px; border-radius: 2px; background: rgba(255, 255, 255, 0.12); overflow: hidden; }
    #lt-gauge-fill {
      width: 100%; height: 100%; transform-origin: left center; transform: scaleX(0);
      background: var(--lt-accent); will-change: transform;
    }

    /* Indicateurs chiffrés sobres */
    #lt-metrics { display: none; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
    #lt-metrics.show { display: grid; }
    .lt-metric {
      padding: 7px 9px; border-radius: 4px;
      background: rgba(255, 255, 255, 0.04); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.06);
      display: flex; flex-direction: column; gap: 2px;
    }
    .lt-metric-val { font-family: var(--lt-font-num); font-size: 13px; color: #ffffff; font-variant-numeric: tabular-nums; }
    .lt-metric-lbl { font-size: 10.5px; color: var(--lt-muted); }

    /* Puces & liens d'action contextuels */
    #lt-chips { display: none; flex-wrap: wrap; gap: 6px; }
    #lt-chips.show { display: flex; }
    .lt-chip {
      padding: 4px 9px; border-radius: 3px; font-size: 11px;
      background: rgba(255, 255, 255, 0.05); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);
      color: var(--lt-text);
    }

    #lt-links { display: none; flex-wrap: wrap; gap: 6px; }
    #lt-links.show { display: flex; }
    .lt-link {
      display: inline-flex; align-items: center; height: 28px; padding: 0 10px; border-radius: 3px;
      background: linear-gradient(180deg, rgba(125, 211, 252, 0.10), rgba(4, 10, 20, 0.38));
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), inset 0 0 0 1px rgba(255, 255, 255, 0.11);
      color: var(--lt-text); text-decoration: none; font-size: 11.5px;
      transition: background 0.18s ease, box-shadow 0.18s ease, color 0.18s ease;
    }
    .lt-link:hover {
      background: radial-gradient(120% 140% at 50% 0%, color-mix(in srgb, var(--lt-accent) 30%, transparent), transparent 70%), linear-gradient(135deg, rgba(255, 255, 255, 0.14), rgba(8, 18, 32, 0.55));
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28), inset 0 0 0 1px var(--lt-accent), 0 6px 16px -4px color-mix(in srgb, var(--lt-accent) 38%, transparent);
      color: #ffffff;
    }
    .lt-link.primary {
      background: linear-gradient(135deg, color-mix(in srgb, var(--lt-accent) 34%, transparent), color-mix(in srgb, var(--lt-accent) 14%, rgba(6, 15, 28, 0.65)));
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.26), inset 0 0 0 1px color-mix(in srgb, var(--lt-accent) 55%, transparent);
      color: #ffffff;
    }

    /* Contrôles de chapitre en bas de carte */
    .lt-nav {
      display: flex; align-items: center; justify-content: space-between; gap: 6px;
      padding-top: 8px; border-top: 1px solid rgba(255, 255, 255, 0.08);
    }
    .lt-nav-grp { display: flex; gap: 5px; }
    .lt-btn {
      height: 30px; padding: 0 11px; border: 0; border-radius: 3px;
      background: linear-gradient(180deg, rgba(125, 211, 252, 0.10), rgba(4, 10, 20, 0.36));
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), inset 0 0 0 1px rgba(255, 255, 255, 0.09);
      color: var(--lt-text);
      font-family: inherit; font-size: 11.5px; cursor: pointer; white-space: nowrap;
      transition: background 0.18s ease, box-shadow 0.18s ease, color 0.18s ease;
    }
    .lt-btn:hover:not(:disabled) {
      background: radial-gradient(120% 140% at 50% 0%, color-mix(in srgb, var(--lt-accent) 28%, transparent), transparent 70%), linear-gradient(135deg, rgba(255, 255, 255, 0.14), rgba(8, 18, 32, 0.55));
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.26), inset 0 0 0 1px var(--lt-accent), 0 6px 16px -4px color-mix(in srgb, var(--lt-accent) 36%, transparent);
      color: #ffffff;
    }
    .lt-btn:disabled { opacity: 0.36; cursor: default; }
    .lt-btn.primary {
      background: linear-gradient(135deg, color-mix(in srgb, var(--lt-accent) 44%, #0284c7), color-mix(in srgb, var(--lt-accent) 22%, #082f49));
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.32), inset 0 0 0 1px color-mix(in srgb, var(--lt-accent) 65%, #ffffff);
      color: #ffffff;
    }
    .lt-btn.primary:hover {
      background: linear-gradient(135deg, color-mix(in srgb, var(--lt-accent) 62%, #38bdf8), color-mix(in srgb, var(--lt-accent) 32%, #0369a1));
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.45), inset 0 0 0 1px #ffffff, 0 8px 20px -4px color-mix(in srgb, var(--lt-accent) 50%, transparent);
    }

    /* 3. Frise basse des 7 chapitres */
    #lt-dock {
      position: fixed; left: 20px; right: 20px; bottom: 16px; z-index: 47;
      padding: 8px 10px; border-radius: 6px;
      background: var(--lt-glass-strong);
      backdrop-filter: blur(18px) saturate(140%); -webkit-backdrop-filter: blur(18px) saturate(140%);
      box-shadow: var(--lt-ring), 0 16px 40px rgba(0, 0, 0, 0.36);
      pointer-events: auto;
    }
    .lt-ep-row { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px; }
    .lt-ep {
      position: relative; padding: 7px 9px 10px; border: 0; border-radius: 3px;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.06), rgba(4, 10, 20, 0.25));
      color: var(--lt-muted);
      font-family: inherit; text-align: left; cursor: pointer; overflow: hidden;
      display: flex; flex-direction: column; gap: 2px;
      transition: background 0.18s ease, box-shadow 0.18s ease, color 0.18s ease;
    }
    .lt-ep:hover {
      background: radial-gradient(120% 140% at 50% 0%, color-mix(in srgb, var(--lt-accent) 22%, transparent), transparent 70%), rgba(255, 255, 255, 0.10);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), inset 0 0 0 1px color-mix(in srgb, var(--lt-accent) 45%, transparent);
      color: #ffffff;
    }
    .lt-ep.active {
      background: linear-gradient(180deg, color-mix(in srgb, var(--lt-accent) 22%, rgba(255, 255, 255, 0.08)), rgba(6, 15, 28, 0.48));
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22), inset 0 -2px 0 var(--lt-accent);
      color: #ffffff;
    }
    .lt-ep-n { font-family: var(--lt-font-num); font-size: 10.5px; color: var(--lt-accent); font-variant-numeric: tabular-nums; }
    .lt-ep-t { font-size: 11.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: inherit; }
    .lt-ep-bar {
      position: absolute; left: 0; right: 0; bottom: 0; height: 2px;
      background: var(--lt-accent); transform-origin: left center; transform: scaleX(0);
      opacity: 0.72; will-change: transform;
    }
    .lt-ep.active .lt-ep-bar { opacity: 1; }

    #lac-tour button:focus-visible, #lac-tour a:focus-visible {
      outline: 2px solid var(--lt-accent); outline-offset: 2px;
    }

    @media (max-width: 860px) {
      .lt-ep-row { display: flex; overflow-x: auto; gap: 6px; scrollbar-width: none; }
      .lt-ep-row::-webkit-scrollbar { display: none; }
      .lt-ep { flex: 0 0 auto; min-width: 118px; }
    }
    @media (max-width: 640px) {
      #lt-topbar { top: 10px; left: 10px; right: 10px; }
      .lt-brand-kicker { display: none; }
      .lt-brand { padding: 6px 10px; }
      .lt-brand-name { font-size: 12.5px; }
      .lt-top-btn { height: 30px; padding: 0 9px; font-size: 11px; }
      #lt-card { left: 10px; right: 10px; width: auto; bottom: 128px; padding: 11px 12px; gap: 8px; }
      #lt-title { font-size: 15px; }
      #lt-desc { font-size: 12px; }
      #lt-metrics { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 5px; }
      .lt-btn { min-height: 36px; padding: 0 10px; }
      #lt-dock { left: 10px; right: 10px; bottom: 10px; padding: 6px 8px; }
      .lt-ep { padding: 6px 8px 8px; min-width: 108px; }
      html:not(#_a) body.tour-on:not(#_b) #src {
        right: 10px !important; bottom: 98px !important;
        font-size: 9.5px !important; padding: 3px 7px !important;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .lt-top-btn, .lt-btn, .lt-ep, .lt-link { transition: none; }
    }

    /* ===== Habillage « Portail » (30/11/2026) : verre sombre, arrondis 8–12 px, choix actif blanc ===== */
    #lac-tour { --lt-ease: cubic-bezier(0.22, 1, 0.36, 1); --lt-blur: saturate(160%) blur(20px); }
    .lt-vignette { background: radial-gradient(ellipse at 50% 46%, transparent 55%, rgba(4, 8, 14, 0.5) 100%); }
    :is(.lt-brand, #lt-card, #lt-dock) {
      border-radius: 12px !important;
      background: rgba(11, 16, 24, 0.74) !important;
      box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08), 0 24px 60px -24px rgba(0, 0, 0, 0.8) !important;
      backdrop-filter: var(--lt-blur) !important; -webkit-backdrop-filter: var(--lt-blur) !important;
    }
    .lt-brand { padding: 8px 14px !important; }
    .lt-brand-kicker { font-size: 10px; letter-spacing: 0.09em; text-transform: uppercase; color: color-mix(in srgb, var(--lt-accent) 70%, #d6e8f5); }
    #lt-card {
      padding: 18px 18px 14px !important; gap: 12px !important; width: min(420px, calc(100vw - 40px)) !important;
      background:
        radial-gradient(90% 60% at 100% 0%, color-mix(in srgb, var(--lt-accent) 14%, transparent), transparent 70%),
        rgba(11, 16, 24, 0.76) !important;
    }
    #lt-card.lt-swap > :not(.lt-nav) { animation: ltIn 0.7s var(--lt-ease) both; }
    #lt-card.lt-swap > :nth-child(2) { animation-delay: 0.05s; }
    #lt-card.lt-swap > :nth-child(3) { animation-delay: 0.1s; }
    #lt-card.lt-swap > :nth-child(n+4) { animation-delay: 0.15s; }
    @keyframes ltIn { from { opacity: 0; translate: 0 8px; filter: blur(4px); } to { opacity: 1; translate: 0 0; filter: none; } }
    #lt-badge { border-radius: 6px !important; padding: 3px 8px !important; }
    #lt-kicker { font-size: 10.5px; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(226, 233, 242, 0.5); }
    #lt-title { font-size: 21px !important; line-height: 1.2 !important; letter-spacing: -0.02em; }
    #lt-desc { font-size: 13px !important; line-height: 1.55 !important; color: rgba(226, 233, 242, 0.72) !important; }
    :is(#lt-gauge, .lt-metric) { border-radius: 10px !important; background: rgba(255, 255, 255, 0.035) !important; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.07) !important; }
    #lt-gauge { padding: 11px 13px !important; }
    #lt-gauge-val { font-size: 15px !important; color: #fff !important; }
    .lt-gauge-track { height: 3px !important; }
    #lt-gauge-fill { background: linear-gradient(90deg, color-mix(in srgb, var(--lt-accent) 60%, #fff), var(--lt-accent)) !important; }
    .lt-metric-val { font-size: 15px !important; }
    :is(.lt-top-btn, .lt-btn, .lt-link, .lt-chip) {
      border-radius: 8px !important;
      background: rgba(255, 255, 255, 0.05) !important;
      box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.10) !important;
      transition: background 0.25s var(--lt-ease), box-shadow 0.25s var(--lt-ease), color 0.25s var(--lt-ease), translate 0.25s var(--lt-ease) !important;
    }
    .lt-top-btn { background: rgba(11, 16, 24, 0.7) !important; backdrop-filter: var(--lt-blur) !important; -webkit-backdrop-filter: var(--lt-blur) !important; }
    :is(.lt-top-btn, .lt-btn, .lt-link):hover:not(:disabled) {
      background: color-mix(in srgb, var(--lt-accent) 16%, rgba(255, 255, 255, 0.05)) !important;
      box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--lt-accent) 55%, transparent) !important;
      color: #fff !important; translate: 0 -1px;
    }
    :is(.lt-btn.primary, .lt-link.primary) {
      background: linear-gradient(135deg, color-mix(in srgb, var(--lt-accent) 34%, #0f1c2e), color-mix(in srgb, var(--lt-accent) 16%, #0a1220)) !important;
      color: #f5f9ff !important;
      box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--lt-accent) 58%, rgba(255, 255, 255, 0.2)), 0 10px 26px -12px color-mix(in srgb, var(--lt-accent) 68%, transparent) !important;
    }
    :is(.lt-btn.primary, .lt-link.primary):hover {
      background: linear-gradient(135deg, color-mix(in srgb, var(--lt-accent) 46%, #13253c), color-mix(in srgb, var(--lt-accent) 24%, #0d1a2c)) !important;
      box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--lt-accent) 78%, #ffffff), 0 14px 32px -12px color-mix(in srgb, var(--lt-accent) 78%, transparent) !important;
      color: #ffffff !important;
    }
    .lt-nav { border-top-color: rgba(255, 255, 255, 0.07) !important; padding-top: 12px !important; }
    #lt-dock { padding: 8px !important; }
    .lt-ep { border-radius: 8px !important; background: transparent !important; box-shadow: none !important; transition: background 0.25s var(--lt-ease), color 0.25s var(--lt-ease) !important; }
    .lt-ep:hover { background: rgba(255, 255, 255, 0.06) !important; }
    .lt-ep.active { background: rgba(255, 255, 255, 0.08) !important; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--lt-accent) 35%, transparent) !important; }
    .lt-ep-bar { height: 2px !important; border-radius: 2px; left: 9px !important; right: 9px !important; bottom: 5px !important; }

    /* repères : étiquettes de verre, apparition en cascade, la fosse « respire » pendant le sondage */
    .lt-pin {
      height: 26px !important; border-radius: 7px !important; padding: 0 10px 0 9px !important; gap: 7px !important;
      background: rgba(9, 13, 20, 0.66) !important;
      box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.10), 0 10px 24px -12px rgba(0, 0, 0, 0.75) !important;
      backdrop-filter: saturate(160%) blur(14px) !important; -webkit-backdrop-filter: saturate(160%) blur(14px) !important;
      animation: ltPin 0.7s var(--lt-ease) both; animation-delay: calc(var(--i, 0) * 140ms + 250ms);
    }
    @keyframes ltPin { from { opacity: 0; scale: 0.9; } to { opacity: 1; scale: 1; } }
    .lt-pin-dot { box-shadow: 0 0 0 3px color-mix(in srgb, var(--lt-accent) 20%, transparent), 0 0 10px var(--lt-accent); }
    .lt-pin::after { bottom: -10px !important; height: 10px !important; background: linear-gradient(to bottom, rgba(255, 255, 255, 0.55), rgba(255, 255, 255, 0.05)) !important; }
    .lt-pin-sub { color: rgba(226, 233, 242, 0.5) !important; }
    #lac-tour.lt-sounding .lt-pin.hot { box-shadow: 0 0 0 1px color-mix(in srgb, var(--lt-accent) 70%, transparent), 0 0 0 6px color-mix(in srgb, var(--lt-accent) 14%, transparent), 0 10px 24px -12px rgba(0, 0, 0, 0.75) !important; }
    #lac-tour.lt-sounding .lt-pin.hot .lt-pin-dot { animation: ltPing 1.1s ease-out infinite; }
    @keyframes ltPing { 0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--lt-accent) 70%, transparent); } 100% { box-shadow: 0 0 0 12px transparent; } }
    #lac-tour.lt-sounding #lt-gauge { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--lt-accent) 40%, transparent) !important; }
  `,document.head.appendChild(le);let D=document.createElement(`div`);D.id=`lac-tour`,D.setAttribute(`role`,`region`),D.setAttribute(`aria-label`,`Visite guidée du lac`),D.innerHTML=`
    <div class="lt-vignette" aria-hidden="true"></div>
    <div id="lt-pins"></div>

    <header id="lt-topbar">
      <div class="lt-top-grp">
        <div class="lt-brand">
          <span class="lt-brand-kicker">Présentation interactive · 7 chapitres</span>
          <span class="lt-brand-name">Lac de Cazaux-Sanguinet</span>
        </div>
      </div>
      <div class="lt-top-grp">
        <button class="lt-top-btn" id="lt-replay" type="button">Rejouer</button>
        <button class="lt-top-btn close" id="lt-close" type="button" title="Quitter la visite (Échap)">Quitter · Échap</button>
      </div>
    </header>

    <section id="lt-card" aria-live="polite">
      <div class="lt-head">
        <div class="lt-head-l">
          <span id="lt-badge">Chapitre 1 / 7</span>
          <span id="lt-kicker"></span>
        </div>
        <span id="lt-clock">0,0 s / 68,0 s</span>
      </div>

      <h2 id="lt-title"></h2>
      <p id="lt-desc"></p>

      <div id="lt-gauge">
        <div class="lt-gauge-top">
          <span id="lt-gauge-lbl"></span>
          <span id="lt-gauge-val"></span>
        </div>
        <div class="lt-gauge-track"><div id="lt-gauge-fill"></div></div>
      </div>

      <div id="lt-metrics"></div>
      <div id="lt-chips"></div>
      <div id="lt-links"></div>

      <div class="lt-nav">
        <div class="lt-nav-grp">
          <button class="lt-btn" id="lt-prev" type="button">← Précédent</button>
          <button class="lt-btn" id="lt-play" type="button">Pause</button>
        </div>
        <button class="lt-btn primary" id="lt-next" type="button">Suivant →</button>
      </div>
    </section>

    <footer id="lt-dock">
      <div class="lt-ep-row" id="lt-ep-row">
        ${r.map((e,t)=>`
          <button class="lt-ep" type="button" data-ep="${t}">
            <span class="lt-ep-n">${String(t+1).padStart(2,`0`)}</span>
            <span class="lt-ep-t">${e.shortLabel}</span>
            <span class="lt-ep-bar"></span>
          </button>
        `).join(``)}
      </div>
    </footer>
  `,document.body.appendChild(D);let ue=D.querySelector(`#lt-topbar`),O=D.querySelector(`#lt-card`),de=D.querySelector(`#lt-dock`),fe=D.querySelector(`#lt-pins`),pe=D.querySelector(`#lt-badge`),me=D.querySelector(`#lt-kicker`),he=D.querySelector(`#lt-clock`),ge=D.querySelector(`#lt-title`),_e=D.querySelector(`#lt-desc`),ve=D.querySelector(`#lt-gauge`),ye=D.querySelector(`#lt-gauge-lbl`),be=D.querySelector(`#lt-gauge-val`),k=D.querySelector(`#lt-gauge-fill`),A=D.querySelector(`#lt-metrics`),j=D.querySelector(`#lt-chips`),M=D.querySelector(`#lt-links`),N=D.querySelector(`#lt-prev`),P=D.querySelector(`#lt-play`),F=D.querySelector(`#lt-next`),xe=D.querySelector(`#lt-replay`),Se=D.querySelector(`#lt-close`),I=[...D.querySelectorAll(`.lt-ep`)],Ce=I.map(e=>e.querySelector(`.lt-ep-bar`)),L=e=>{let t=T(`archeo`);t&&t.checked!==e&&(t.checked=e,t.dispatchEvent(new Event(`change`,{bubbles:!0})))},R=!1,z=!1,B=0,V=-1,H=null,U=[],W=[],G=-1,K=null,q=new e,J=new e,Y=new e;function we(t){if(fe.replaceChildren(),W=[],t&&t.length)for(let n of t){let t=document.createElement(`div`);t.className=`lt-pin`;let r=document.createElement(`span`);r.className=`lt-pin-dot`,r.setAttribute(`aria-hidden`,`true`);let i=document.createElement(`span`);if(i.textContent=n.label,t.append(r,i),n.sub){let e=document.createElement(`span`);e.className=`lt-pin-sub`,e.textContent=n.sub,t.append(e)}t.style.setProperty(`--i`,String(W.length)),/^Fosse/.test(n.label)&&t.classList.add(`hot`),fe.append(t),W.push({el:t,pos:new e(n.x,n.y,n.z)})}}function Te(){if(!W.length)return;let e=window.innerWidth,t=window.innerHeight,n=[ue.getBoundingClientRect(),O.getBoundingClientRect(),de.getBoundingClientRect()],r=[];c.updateMatrixWorld();for(let i of W){if(Y.copy(i.pos).project(c),!(Y.z>=-1&&Y.z<=1&&Math.abs(Y.x)<=.92&&Y.y>=-.82&&Y.y<=.86)){i.el.style.display=`none`;continue}let a=(Y.x*.5+.5)*e,o=(-Y.y*.5+.5)*t,s=!1;for(let e of n)if(a>=e.left-58&&a<=e.right+58&&o>=e.top-10&&o<=e.bottom+30){s=!0;break}if(!s){for(let e of r)if(Math.abs(a-e.sx)<142&&Math.abs(o-e.sy)<30){s=!0;break}}s?i.el.style.display=`none`:(r.push({sx:a,sy:o}),i.el.style.display=`inline-flex`,i.el.style.translate=`${a.toFixed(1)}px ${o.toFixed(1)}px`,i.el.style.transform=`translate(-50%, -100%)`)}}function Ee(e){v?.(0),ie?.(!1),b?.(!1),x?.(!0,e.id===`bourg`),e.id===`lac`?(L(!1),H&&y?.(H.exag),u?.(`hybrid`,!0),m?.(.72),g?.(0),w?.(0),S?.(C),_?.(.35),f?.(16.6)):e.id===`fosse`?(L(!1),H&&y?.(H.exag),_?.(1),u?.(`bathy`,!0),m?.(.22),g?.(0),w?.(0),S?.(C),f?.(15.6)):e.id===`gourgue`?(L(!1),H&&y?.(Math.max(4,H.exag)),_?.(1),u?.(`bathy`,!0),m?.(.86),g?.(.12),S?.(C),f?.(15)):e.id===`archeo`?(y?.(3),_?.(1),w?.(0),S?.(C),u?.(`bathy`,!0),m?.(.98),g?.(0),L(!0),f?.(15.4)):e.id===`baie`?(H&&y?.(H.exag),L(!1),_?.(1),w?.(0),S?.(C),u?.(`hybrid`,!0),m?.(.72),g?.(0),f?.(17)):e.id===`bourg`?(H&&y?.(H.exag),L(!1),_?.(1),w?.(0),S?.(C),u?.(`natural`,!0),m?.(.66),g?.(0),f?.(18.1)):(H&&y?.(H.exag),L(!1),_?.(1),w?.(0),S?.(C),u?.(H?.style||`natural`,!0),m?.(H?.clarity??.62),g?.(0),f?.(H?.hour??16.5))}function X(e){V=e;let t=r[e];D.classList.remove(`lt-sounding`),O.classList.remove(`lt-swap`),O.offsetWidth,O.classList.add(`lt-swap`),D.style.setProperty(`--lt-accent`,t.accent),pe.textContent=`Chapitre ${e+1} / ${r.length}`,me.textContent=t.kicker,ge.textContent=t.title,_e.textContent=t.desc,N.disabled=e===0,F.textContent=e===r.length-1?`Explorer le lac`:`Suivant →`,I.forEach((t,n)=>{t.classList.toggle(`active`,n===e),n===e&&t.scrollIntoView({behavior:`smooth`,inline:`nearest`,block:`nearest`})}),ve.classList.toggle(`show`,!!t.liveGauge),t.liveGauge&&(ye.textContent=t.liveGauge.label,k.style.background=t.liveGauge.tone||t.accent),A.replaceChildren(),U=[],A.classList.toggle(`show`,t.metrics.length>0);for(let e of t.metrics){let t=document.createElement(`div`);t.className=`lt-metric`;let n=document.createElement(`span`);n.className=`lt-metric-val`,n.textContent=e.value||`${e.prefix||``}0${e.suffix||``}`;let r=document.createElement(`span`);r.className=`lt-metric-lbl`,r.textContent=e.label,t.append(n,r),A.append(t),typeof e.to==`number`&&U.push({el:n,spec:e})}j.replaceChildren(),j.classList.toggle(`show`,t.chips.length>0);for(let e of t.chips){let t=document.createElement(`span`);t.className=`lt-chip`,t.textContent=e,j.append(t)}M.replaceChildren(),M.classList.toggle(`show`,t.links.length>0);for(let e of t.links){let t=document.createElement(`a`);t.className=e.primary?`lt-link primary`:`lt-link`,t.href=e.href,t.textContent=e.label,M.append(t)}we(i[t.id]||null),Ee(t)}function Z(e){let n=r[t.clamp(e,0,r.length-1)];K={fromPos:c.position.clone(),fromTgt:l.target.clone(),t0:performance.now(),dur:650},B=n.start+.01,V=-1,G=-1}function De(e){if(!R)return!1;let t=Math.min(e/1e3,.05);if(!z&&(B+=t,B>=n))return B=n,$(),!1;let i=r.length-1;for(let e=0;e<r.length;e++)if(B<r[e].end){i=e;break}i!==V&&X(i);let u=r[i],d=Math.min(1,Math.max(0,(B-u.start)/Math.max(.01,u.end-u.start)));if(o(a,B,`pos`,q),o(a,B,`tgt`,J),typeof ee==`function`){let e=Math.max(ee(q.x,q.z),0)+38;q.y<e&&(q.y=e)}if(K){let e=Math.min(1,(performance.now()-K.t0)/K.dur),t=1-(1-e)**3;c.position.lerpVectors(K.fromPos,q,t),l.target.lerpVectors(K.fromTgt,J,t),e>=1&&(K=null)}else c.position.copy(q),l.target.copy(J);c.lookAt(l.target),Te();let f=0,p=``;if(u.id===`lac`){let e=Math.min(1,.35+d*.85);_?.(e)}else if(u.id===`fosse`){let e=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};m?.(.22+.74*e(0,.3,d));let t=e(.28,.55,d)*(1-e(.82,1,d));v?.(t*14);let n=e(.22,.42,d)*(1-e(.86,1,d));g?.(n*(.42+.12*Math.sin(B*3.2))),w?.(Math.sin(e(.3,.62,d)*Math.PI)*.45);let r=21.6*e(.18,.6,d);f=r/21.6,p=`${s(r,1)} m`,D.classList.toggle(`lt-sounding`,d>.18&&d<.66)}else if(u.id===`gourgue`){let e=0;if(d<.5){let t=d/.5;e=t*t*(3-2*t)}else if(d<.66)e=1;else{let t=(d-.66)/.34;e=1-t*t*(3-2*t)}let t=C-(C-9.4)*e;S?.(t),w?.(Math.sin(e*Math.PI*.5)*.55),f=(t-9.4)/(C-9.4),p=`${s(t,2)} m NGF`}u.liveGauge&&(k.style.transform=`scaleX(${Math.max(0,Math.min(1,f)).toFixed(4)})`);for(let e=0;e<r.length;e++){let t=Ce[e];if(!t)continue;let n=e<i?1:e>i?0:d;t.style.transform=`scaleX(${n.toFixed(4)})`}if(B-G>.05||G<0){G=B,u.liveGauge&&(be.textContent=p);let e=z?1:1-2**(-9*Math.min(1,d*2.2));for(let t of U){let n=t.spec.to*e;t.el.textContent=`${t.spec.prefix||``}${s(n,t.spec.dec||0)}${t.spec.suffix||``}`}he.textContent=`${s(B,1)} s / ${s(n,1)} s`}return!0}function Q(){if(R)return;document.body.classList.add(`tour-on`),ce?.(!0);let e=T(`ui`);H={archeo:!!(T(`archeo`)&&T(`archeo`).checked),uiOpen:!(!e||e.classList.contains(`collapsed`)),style:d?d():`natural`,hour:p?p():18.75,clarity:h?h():.62,wire:te?te():0,ngf:se?se():C,photoLand:ne?ne():1,exag:re?re():10,lakeOnly:ae?ae():!1,dryLake:!!(T(`drylake`)&&T(`drylake`).checked)},H.uiOpen&&T(`toggle-ui`)?.click(),T(`archeo-card`)?.classList.remove(`open`),c.clearViewOffset(),c.updateProjectionMatrix(),a[0].pos.copy(c.position),a[0].tgt.copy(l.target),R=!0,z=!1,B=0,V=-1,G=-1,K=null,P.textContent=`Pause`,E.classList.add(`active`),T(`ui-a-tour`)?.classList.add(`active`),D.classList.add(`open`),X(0)}function $(){R&&(R=!1,K=null,we(null),D.classList.remove(`open`,`lt-sounding`),document.body.classList.remove(`tour-on`),E.classList.remove(`active`),T(`ui-a-tour`)?.classList.remove(`active`),ce?.(!1),H&&=(w?.(0),v?.(0),ie?.(H.lakeOnly),b?.(H.dryLake),x?.(!0),_?.(H.photoLand),y?.(H.exag),oe?.(H.ngf),L(H.archeo),u?.(H.style,!0),m?.(H.clarity),g?.(H.wire),f?.(H.hour),H.uiOpen&&T(`ui`)?.classList.contains(`collapsed`)&&T(`toggle-ui`)?.click(),null),requestAnimationFrame(()=>E.focus({preventScroll:!0})))}return E.addEventListener(`click`,Q),Se.addEventListener(`click`,$),P.addEventListener(`click`,()=>{z=!z,P.textContent=z?`Reprendre`:`Pause`}),xe.addEventListener(`click`,()=>{z=!1,P.textContent=`Pause`,Z(0)}),N.addEventListener(`click`,()=>{V>0&&Z(V-1)}),F.addEventListener(`click`,()=>{V>=r.length-1?$():Z(V+1)}),I.forEach((e,t)=>{e.addEventListener(`click`,()=>Z(t))}),addEventListener(`keydown`,e=>{R&&(e.key===`Escape`?(e.preventDefault(),$()):e.code===`Space`?(e.preventDefault(),P.click()):e.key===`ArrowRight`?(e.preventDefault(),V<r.length-1&&Z(V+1)):e.key===`ArrowLeft`&&(e.preventDefault(),V>0&&Z(V-1)))}),{isActive:()=>R,start:Q,step:De}};export{c as createTour};