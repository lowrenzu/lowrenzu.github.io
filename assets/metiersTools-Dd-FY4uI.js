import{D as e,k as t}from"./three-math-B6IS4Y1A.js";import{Ln as n,Rt as r,Sn as i,an as a,dt as o,et as s,in as c,mn as l,pn as u,pt as d,wn as f,xn as p,yt as m}from"./three-DxSktQ2r.js";function h(e){return Array.isArray(e)?[Number(e[0])||0,Number(e[1])||0]:[Number(e?.x)||0,Number(e?.z)||0]}function g(e){if(!Array.isArray(e)||e.length<2)return 0;let t=0,n=h(e[0]);for(let r=1;r<e.length;r++){let i=h(e[r]);t+=Math.hypot(i[0]-n[0],i[1]-n[1]),n=i}return t}function _(e){if(!Array.isArray(e)||e.length===0)return{area_m2:0,perimeter_m:0,centroid:[0,0]};let t=e.map(h);if(t.length<3){let e=t.reduce((e,t)=>[e[0]+t[0],e[1]+t[1]],[0,0]);return{area_m2:0,perimeter_m:g(t),centroid:[e[0]/t.length,e[1]/t.length]}}let n=0,r=0,i=0,a=0;for(let e=0;e<t.length;e++){let[o,s]=t[e],[c,l]=t[(e+1)%t.length];n+=o*l-c*s,r+=Math.hypot(c-o,l-s),i+=o,a+=s}return{area_m2:Math.abs(n)*.5,perimeter_m:r,centroid:[i/t.length,a/t.length]}}function v(e){let t=Math.max(0,Number(e)||0);return t>=1e3?`${(t/1e3).toFixed(2).replace(`.`,`,`)} km`:t>=100?`${Math.round(t)} m`:`${t.toFixed(1).replace(`.`,`,`)} m`}function y(e){let t=Math.max(0,Number(e)||0);return t>=1e4?`${(t/1e4).toFixed(2).replace(`.`,`,`)} ha`:`${Math.round(t)} m²`}function ee(e){let t=Array.isArray(e?.features)?e.features:[];return{type:`FeatureCollection`,exported_at:new Date().toISOString(),properties:{title:e?.title||`Dossier Sanguinet 3D`,domain:e?.domain||`mairie`,visibility:e?.visibility||`private`,share_token:e?.share_token||null},features:t.map((e,t)=>{let n=Array.isArray(e.coords)?e.coords:[],r=null;if(e.kind===`point`&&n.length>=1)r={type:`Point`,coordinates:n[0]};else if(e.kind===`line`&&n.length>=2)r={type:`LineString`,coordinates:n};else if(e.kind===`polygon`&&n.length>=3){let e=n[0],t=n[n.length-1];r={type:`Polygon`,coordinates:[e[0]===t[0]&&e[1]===t[1]?n:[...n,e]]}}return{type:`Feature`,id:e.id||`feat-${t+1}`,properties:{kind:e.kind,label:e.label||`Entité ${t+1}`,color:e.color||`#38bdf8`,length_m:e.length_m??null,area_m2:e.area_m2??null,perimeter_m:e.perimeter_m??null,depth_m:e.depth_m??null,rel_m:e.rel_m??null,ngf_m:e.ngf_m??null},geometry:r}})}}var b=-1.102,x=44.492,S=111132.95,C=111319.49*Math.cos(x*Math.PI/180);function w(e){let t=Number(e?.[0])||0,n=Number(e?.[1])||0;return Math.abs(t)>180||Math.abs(n)>90?[t,-n]:[(t-b)*C,(n-x)*S]}function T(e){return String(e??``).normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/[^\x20-\x7E]/g,` `).trim()}function E(e){let t=Array.isArray(e?.features)?e.features:[],n=`0.SECTION.2.HEADER.9.$ACADVER.1.AC1009.9.$INSUNITS.70.6.0.ENDSEC.0.SECTION.2.TABLES.0.TABLE.2.LAYER.70.4.0.LAYER.2.SANGUINET_POINTS.70.0.62.4.6.CONTINUOUS.0.LAYER.2.SANGUINET_LIGNES.70.0.62.3.6.CONTINUOUS.0.LAYER.2.SANGUINET_ZONES.70.0.62.2.6.CONTINUOUS.0.LAYER.2.SANGUINET_LABELS.70.0.62.7.6.CONTINUOUS.0.ENDTAB.0.ENDSEC.0.SECTION.2.ENTITIES`.split(`.`),r=(e,t,r,i)=>{let a=T(i);a&&n.push(`0`,`TEXT`,`8`,`SANGUINET_LABELS`,`10`,e.toFixed(3),`20`,t.toFixed(3),`30`,r.toFixed(3),`40`,`4.0`,`1`,a)};return t.forEach((e,t)=>{let i=Array.isArray(e.coords)?e.coords:[],a=Number.isFinite(Number(e.ngf_m))?Number(e.ngf_m):0,o=e.label||`Entite ${t+1}`;if(e.kind===`point`&&i.length>=1){let[e,t]=w(i[0]);n.push(`0`,`POINT`,`8`,`SANGUINET_POINTS`,`10`,e.toFixed(3),`20`,t.toFixed(3),`30`,a.toFixed(3)),r(e+2,t+2,a,o)}else if(e.kind===`line`&&i.length>=2||e.kind===`polygon`&&i.length>=3){let t=e.kind===`polygon`,s=t?`SANGUINET_ZONES`:`SANGUINET_LIGNES`,c=i.map(w);n.push(`0`,`POLYLINE`,`8`,s,`66`,`1`,`70`,t?`1`:`0`);let l=0,u=0;for(let[e,t]of c)l+=e,u+=t,n.push(`0`,`VERTEX`,`8`,s,`10`,e.toFixed(3),`20`,t.toFixed(3),`30`,a.toFixed(3));n.push(`0`,`SEQEND`,`8`,s);let d=t&&e.area_m2!=null?` (${y(e.area_m2)})`:!t&&e.length_m!=null?` (${v(e.length_m)})`:``;r(l/c.length,u/c.length,a,`${o}${d}`)}}),n.push(`0`,`ENDSEC`,`0`,`EOF`,``),n.join(`
`)}function te(){if(document.getElementById(`metiers-tools-css`))return;let e=document.createElement(`style`);e.id=`metiers-tools-css`,e.textContent=`
    body.pres-on :is(#ui, #top-tools, #hub-panel, #visite-panel, #studio-panel, #fun-panel, #quick-dock, #sonar-box, #archeo-card, #version-switcher) {
      display: none !important;
    }
    #metiers-pres-bar {
      position: fixed;
      left: 50%;
      bottom: 24px;
      transform: translateX(-50%);
      z-index: 65;
      width: min(680px, calc(100vw - 24px));
      padding: 12px 15px;
      border-radius: var(--r-panel, 6px);
      background:
        radial-gradient(110% 80% at 15% 0%, rgba(56, 189, 248, 0.14), transparent 60%),
        var(--glass-bg-strong, rgba(10, 17, 27, 0.88));
      backdrop-filter: blur(20px) saturate(150%);
      -webkit-backdrop-filter: blur(20px) saturate(150%);
      border: 1px solid rgba(125, 211, 252, 0.34);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 22px 54px rgba(0, 0, 0, 0.55);
      color: #eef5fc;
      display: none;
      flex-direction: column;
      gap: 9px;
      font-weight: 300;
    }
    body.pres-on #metiers-pres-bar {
      display: flex;
    }
    .mpb-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .mpb-meta {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }
    .mpb-count {
      font-family: var(--font-num, "Geist Mono Variable", monospace);
      font-variant-numeric: tabular-nums;
      font-size: 11px;
      padding: 2px 7px;
      border-radius: var(--r-ctl, 3px);
      background: rgba(56, 189, 248, 0.16);
      border: 1px solid rgba(125, 211, 252, 0.38);
      color: #bae6fd;
      white-space: nowrap;
    }
    .mpb-dossier {
      font-size: 11px;
      color: rgba(203, 219, 236, 0.8);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .mpb-title {
      font-size: 15px;
      color: #ffffff;
      line-height: 1.25;
    }
    .mpb-note {
      font-size: 12px;
      line-height: 1.45;
      color: rgba(219, 232, 246, 0.9);
    }
    .mpb-actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      padding-top: 4px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }
    .mpb-nav, .mpb-tools {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .mpb-btn {
      height: 29px;
      padding: 0 10px;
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
      transition: border-color 0.16s ease, background 0.16s ease;
    }
    .mpb-btn:hover:not(:disabled) {
      border-color: rgba(125, 211, 252, 0.65);
      background: rgba(56, 189, 248, 0.18);
      color: #ffffff;
    }
    .mpb-btn:disabled {
      opacity: 0.45;
      cursor: default;
    }
    .mpb-btn.primary {
      border-color: rgba(125, 211, 252, 0.55);
      background: rgba(14, 165, 233, 0.25);
    }
    @media (max-width: 640px) {
      #metiers-pres-bar {
        bottom: 14px;
        padding: 10px 12px;
      }
    }
  `,document.head.appendChild(e)}function D({scene:h,camera:ee,controls:b,toXZ:x,toLatLon:S,sampleDepthAt:C,getLandInfoAt:w,getWaterY:T,getExag:E,getCurNgf:D,animateWaterLevel:ne,getWaterStyle:re,setWaterStyle:ie,flyTo:O,clickPing:ae,setMapClickInterceptor:oe,forceRender:k,showToast:A}){te();let j=new n;j.name=`MetiersDossierLayer`;let M=new n;M.name=`MetiersDraftLayer`,h.add(j,M);let N=[],P=`none`,F=[],I=``,L=`#38bdf8`,R={},z=null,B=e=>(e.raycast=()=>{},e);function V(e){for(;e.children.length;){let t=e.children.pop();t.geometry?.dispose?.(),Array.isArray(t.material)?t.material.forEach(e=>e?.dispose?.()):t.material?.dispose?.()}}function H(e,t,n=1.8){let r=T?.()??0;if((C?.(e,t)??0)>.02)return r+n;let i=1+((E?.()??1)-1)*.04,a=w?.(e,t);return Math.max(r+n,(a?.relM??.6)*i+n)}function U(e,t,n,r,a=2.6,o=.92){let s=n.x-t.x,c=n.z-t.z,d=Math.hypot(s,c);if(d<.05)return;let f=-c/d*a,m=s/d*a,h=new Float32Array([t.x-f,t.y,t.z-m,t.x+f,t.y,t.z+m,n.x+f,n.y,n.z+m,t.x-f,t.y,t.z-m,n.x+f,n.y,n.z+m,n.x-f,n.y,n.z-m]),g=new p;g.setAttribute(`position`,new i(h,3)),g.computeVertexNormals();let _=new l({color:r,transparent:o<1,opacity:o,depthWrite:!1,side:2});e.add(B(new u(g,_)))}function W(e,t,n,r=6.5){let i=new o(r,12,10),a=new s({color:n,emissive:n,emissiveIntensity:.45,roughness:.35}),c=B(new u(i,a));c.position.set(t.x,t.y,t.z),e.add(c)}function G(n,i,{isDraft:h=!1}={}){let g=i?.color||`#38bdf8`,_=Array.isArray(i?.coords)?i.coords:[];if(!_.length)return;let v=_.map(([e,t])=>x(t,e)),y=v.map(([t,n])=>new e(t,H(t,n,i.kind===`polygon`?1.5:2.1),n));if(i.kind===`point`){let[e,t]=v[0],i=H(e,t,.4),a=new s({color:g,emissive:g,emissiveIntensity:.42,roughness:.32}),c=B(new u(new r(3.2,5.2,54,12),a));c.position.set(e,i+27,t);let f=B(new u(new o(11,14,10),a.clone()));f.position.set(e,i+54+7,t);let p=new d(10,15,24);p.rotateX(-Math.PI/2);let m=new l({color:g,transparent:!0,opacity:.72,side:2,depthWrite:!1}),h=B(new u(p,m));h.position.set(e,i+.6,t),n.add(c,f,h)}else if(i.kind===`line`){if(y.forEach((e,t)=>{W(n,e,g,t===0||t===y.length-1?7:4.8),t>0&&U(n,y[t-1],e,g,h?3.2:2.8,h?.85:.94)}),y.length>=2){let t=new p().setFromPoints(y.map(t=>new e(t.x,t.y+.6,t.z))),r=new a({color:`#ffffff`,transparent:!0,opacity:.75});n.add(B(new c(t,r)))}}else if(i.kind===`polygon`&&(y.forEach((e,t)=>{W(n,e,g,5.8),t>0&&U(n,y[t-1],e,g,2.8,.92)}),y.length>=3)){U(n,y[y.length-1],y[0],g,2.8,h?.6:.92);let e=v.map(([e,n])=>new t(e,n));m.isClockWise(e)&&e.reverse();let r=m.triangulateShape(e,[]);if(r.length){let e=[];for(let[t,n,i]of r){let r=v[t]||v[0],a=v[n]||v[0],o=v[i]||v[0],s=H(r[0],r[1],1.1),c=H(a[0],a[1],1.1),l=H(o[0],o[1],1.1);e.push(r[0],s,r[1],a[0],c,a[1],o[0],l,o[1])}let t=new p;t.setAttribute(`position`,new f(e,3)),t.computeVertexNormals();let i=new l({color:g,transparent:!0,opacity:h?.22:.3,depthWrite:!1,side:2});n.add(B(new u(t,i)))}}}function K(e=N){N=Array.isArray(e)?e:[],V(j);for(let e of N)G(j,e);k?.()}function q(){let e=F.map(([e,t])=>x(t,e));if(P===`line`)return{length_m:g(e),area_m2:0,perimeter_m:0};if(P===`polygon`){let t=_(e);return{length_m:0,area_m2:t.area_m2,perimeter_m:t.perimeter_m}}return{length_m:0,area_m2:0,perimeter_m:0}}function J(){V(M),P!==`none`&&F.length&&G(M,{kind:P,color:L,coords:F},{isDraft:!0}),R.onDraftUpdate?.({mode:P,count:F.length,stats:q()}),k?.()}function se(e){let t=S?.(e.x,e.z)||{lat:44.4838,lon:-1.076},n=C?.(e.x,e.z)??0,r=w?.(e.x,e.z),i=D?.()??20.7;return{x_m:Math.round(e.x),z_m:Math.round(e.z),lat:Number(t.lat.toFixed(6)),lon:Number(t.lon.toFixed(6)),depth_m:Number(n.toFixed(2)),rel_m:Number((r?.relM??0).toFixed(2)),ngf_m:Number(i.toFixed(2))}}function Y(e=!0){P=`none`,F=[],V(M),oe?.(null),e&&(R.onDrawModeChange?.(`none`),R.onDraftUpdate?.({mode:`none`,count:0,stats:{length_m:0,area_m2:0,perimeter_m:0}})),k?.()}function ce(){if(P===`line`&&F.length<2)return A?.(`Ajoutez au moins 2 points pour mesurer une distance`),null;if(P===`polygon`&&F.length<3)return A?.(`Ajoutez au moins 3 sommets pour mesurer une surface`),null;let e=q(),t=F[F.length-1],[n,r]=x(t[1],t[0]),i=C?.(n,r)??0,a={id:`feat-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,kind:P,label:(I||``).trim()||(P===`line`?`Tracé ${v(e.length_m)}`:`Zone ${y(e.area_m2)}`),color:L,coords:F.map(e=>[...e]),length_m:P===`line`?Math.round(e.length_m*10)/10:null,area_m2:P===`polygon`?Math.round(e.area_m2):null,perimeter_m:P===`polygon`?Math.round(e.perimeter_m):null,ngf_m:Number((D?.()??20.7).toFixed(2)),depth_m:Number(i.toFixed(2))};return Y(!0),R.onFeatureAdded?.(a),a}function le(e,{label:t=``,color:n=`#38bdf8`,onPointSampled:r,onFeatureAdded:i,onDraftUpdate:a,onDrawModeChange:o}={}){R={onPointSampled:r,onFeatureAdded:i,onDraftUpdate:a,onDrawModeChange:o},e===`none`||e===P?Y(!0):(P=e,F=[],I=t,L=n,V(M),o?.(e),a?.({mode:e,count:0,stats:{length_m:0,area_m2:0,perimeter_m:0}}),oe?.(e=>{if(!e)return;let t=se(e);if(r?.(t),ae?.trigger?.(e.x,T?.()??0,e.z,L),P===`point`){let e={id:`feat-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,kind:`point`,label:(I||``).trim()||`Relevé ${t.lat.toFixed(4)}, ${t.lon.toFixed(4)}`,color:L,coords:[[t.lon,t.lat]],depth_m:t.depth_m,rel_m:t.rel_m,ngf_m:t.ngf_m};Y(!0),i?.(e)}else F.push([t.lon,t.lat]),J()}))}function ue({label:e,color:t}={}){typeof e==`string`&&(I=e),typeof t==`string`&&t&&(L=t,P!==`none`&&J())}function de(){P!==`none`&&F.length&&(F.pop(),J())}function fe(e){let t=Array.isArray(e?.coords)?e.coords:[];if(!t.length)return;let n=t.map(([e,t])=>x(t,e)),r=_(n),[i,a]=n.length>=3?r.centroid:n[0],o=e.kind===`point`?280:Math.max(320,Math.min(2400,(e.perimeter_m||e.length_m||420)*.72));O?.({x:i,y:4,z:a},{x:i-o*.72,y:Math.max(190,o*.55),z:a+o*.84},950),ae?.trigger?.(i,T?.()??0,a,e.color||`#38bdf8`)}function pe({title:e=``,note:t=``}={}){let n=ee?.position,r=b?.target;return!n||!r?null:{id:`slide-${Date.now().toString(36)}`,title:(e||``).trim()||`Vue 3D enregistrée`,note:(t||``).trim(),camPos:[Math.round(n.x),Math.round(n.y),Math.round(n.z)],target:[Math.round(r.x),Math.round(r.y),Math.round(r.z)],ngf:Number((D?.()??20.7).toFixed(2)),waterStyle:re?.()||`natural`}}let X=document.createElement(`section`);X.id=`metiers-pres-bar`,X.setAttribute(`aria-label`,`Mode Présentation 3D`),X.innerHTML=`
    <div class="mpb-top">
      <div class="mpb-meta">
        <span class="mpb-count" id="mpb-count">1 / 1</span>
        <span class="mpb-count" id="mpb-ngf">20,70 m NGF</span>
        <span class="mpb-dossier" id="mpb-dossier"></span>
      </div>
      <button type="button" class="mpb-btn" id="mpb-exit">Quitter</button>
    </div>
    <div class="mpb-title" id="mpb-title"></div>
    <div class="mpb-note" id="mpb-note"></div>
    <div class="mpb-actions">
      <div class="mpb-nav">
        <button type="button" class="mpb-btn" id="mpb-prev">Précédent</button>
        <button type="button" class="mpb-btn primary" id="mpb-next">Suivant</button>
      </div>
      <div class="mpb-tools">
        <button type="button" class="mpb-btn" id="mpb-share">Copier lien</button>
        <button type="button" class="mpb-btn" id="mpb-shot">Capture PNG</button>
      </div>
    </div>
  `,document.body.appendChild(X);let me=X.querySelector(`#mpb-count`),he=X.querySelector(`#mpb-ngf`),ge=X.querySelector(`#mpb-dossier`),_e=X.querySelector(`#mpb-title`),ve=X.querySelector(`#mpb-note`),ye=X.querySelector(`#mpb-prev`),Z=X.querySelector(`#mpb-next`);function Q(e){if(!z)return;let t=z.slides,n=Math.max(0,Math.min(t.length-1,e));z.index=n;let r=t[n];me.textContent=`${n+1} / ${t.length}`;let i=Number.isFinite(r.ngf)?r.ngf:20.7;he.textContent=`${i.toFixed(2).replace(`.`,`,`)} m NGF`,ge.textContent=z.dossierTitle||`Présentation Sanguinet 3D`,_e.textContent=r.title||`Vue ${n+1}`,ve.textContent=r.note||``,ve.style.display=r.note?``:`none`,ye.disabled=n===0,Z.disabled=n>=t.length-1,r.waterStyle&&ie?.(r.waterStyle,!0),Number.isFinite(r.ngf)&&ne?.(r.ngf,900),Array.isArray(r.target)&&Array.isArray(r.camPos)&&O?.({x:r.target[0],y:r.target[1],z:r.target[2]},{x:r.camPos[0],y:r.camPos[1],z:r.camPos[2]},1150)}function be(e){let t=Array.isArray(e?.features)?e.features:[];return t.length?t.map((e,t)=>{let n=(Array.isArray(e.coords)?e.coords:[]).map(([e,t])=>x(t,e)),r=_(n),[i,a]=n.length>=3?r.centroid:n[0]||[4200,-900],o=Math.max(420,(e.perimeter_m||e.length_m||480)*.72);return{id:`auto-slide-${t+1}`,title:`${t+1}. ${e.label||`Entité`}`,note:e.area_m2?`Surface mesurée : ${y(e.area_m2)} · Périmètre ${v(e.perimeter_m)}`:e.length_m?`Longueur mesurée : ${v(e.length_m)}`:`Cote de référence : ${(e.ngf_m??20.7).toFixed(2).replace(`.`,`,`)} m NGF`,camPos:[Math.round(i-o*.72),Math.round(Math.max(240,o*.56)),Math.round(a+o*.84)],target:[Math.round(i),0,Math.round(a)],ngf:e.ngf_m??20.7,waterStyle:`natural`}}):[pe({title:e?.title||`Panorama Baie de Sanguinet`,note:e?.description||``})].filter(Boolean)}function xe(e,t=0){Y(!0),Array.isArray(e?.features)&&K(e.features);let n=Array.isArray(e?.slides)&&e.slides.length?e.slides:be(e);n.length&&(z={dossierTitle:e?.title||`Présentation Sanguinet 3D`,shareToken:e?.share_token||null,slides:n,index:0},document.body.classList.add(`pres-on`),Q(t))}function $(){z&&(z=null,document.body.classList.remove(`pres-on`))}return ye.addEventListener(`click`,()=>z&&Q(z.index-1)),Z.addEventListener(`click`,()=>z&&Q(z.index+1)),X.querySelector(`#mpb-exit`).addEventListener(`click`,$),X.querySelector(`#mpb-shot`).addEventListener(`click`,()=>document.getElementById(`btn-shot`)?.click()),X.querySelector(`#mpb-share`).addEventListener(`click`,async()=>{let e=z?.shareToken;if(!e){A?.(`Enregistrez le dossier sur Supabase en mode Lien ou Public pour obtenir un lien`);return}let t=`${window.location.origin}/metiers.html?dossier=${encodeURIComponent(e)}&pres=1`;try{await navigator.clipboard.writeText(t),A?.(`Lien de présentation copié`)}catch{A?.(t)}}),window.addEventListener(`keydown`,e=>{let t=document.activeElement?.tagName;t!==`INPUT`&&t!==`TEXTAREA`&&t!==`SELECT`&&(z?e.key===`ArrowRight`||e.key===` `?(e.preventDefault(),Q(z.index+1)):e.key===`ArrowLeft`?(e.preventDefault(),Q(z.index-1)):e.key===`Escape`&&(e.preventDefault(),$()):P!==`none`&&(e.key===`Enter`&&(P===`line`||P===`polygon`)?(e.preventDefault(),ce()):e.key===`Backspace`?(e.preventDefault(),de()):e.key===`Escape`&&(e.preventDefault(),Y(!0))))}),{renderFeatures:K,getFeatures:()=>N,startDraw:le,setDraftStyle:ue,finishDraw:ce,undoLastVertex:de,cancelDraw:()=>Y(!0),getDrawMode:()=>P,flyToFeature:fe,captureCurrentSlide:pe,startPresentation:xe,stopPresentation:$,isPresenting:()=>!!z,dispose:()=>{Y(!1),$(),V(j),V(M),h.remove(j,M),X.remove()}}}export{ee as a,E as i,g as n,y as o,D as r,v as s,_ as t};