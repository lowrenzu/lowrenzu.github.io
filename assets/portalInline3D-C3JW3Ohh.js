var e=null;function t(){if(document.getElementById(`portal-inline-guard`))return;let e=document.createElement(`style`);e.id=`portal-inline-guard`,e.textContent=`
    body.portal-inline-3d #load,
    body.portal-inline-3d #intro-title {
      display: none !important;
    }
    body.pt-loading-3d {
      height: auto !important;
      min-height: 100% !important;
      overflow-x: hidden !important;
      overflow-y: auto !important;
      background: #05080d !important;
    }
    body.pt-loading-3d > canvas:not([id]) {
      position: fixed !important;
      inset: 0 !important;
      z-index: 0 !important;
      opacity: 0 !important;
      pointer-events: none !important;
    }
    body.pt-loading-3d :is(
      #ui, #top-tools, #pois, #bottom-bar, #sonar-box, #profile-box,
      #archeo-card, #tour-card, #pt-dock, #ui-a-headbar, #zone-map-card,
      #intro-skip-pill, #intro-lb-top, #intro-lb-bot, #hd-load-pill, #walk-pill
    ) {
      opacity: 0 !important;
      pointer-events: none !important;
    }
    html.pt-3d-live,
    body.pt-3d-live {
      width: 100% !important;
      height: 100% !important;
      overflow: hidden !important;
      background: #05080d !important;
    }
    body.pt-3d-live > canvas:not([id]) {
      position: fixed !important;
      inset: 0 !important;
      z-index: 0 !important;
      display: block !important;
      width: 100% !important;
      height: 100% !important;
    }
    body.pt-3d-live .pt-shell {
      position: relative;
      z-index: 40;
      pointer-events: none !important;
      opacity: 0 !important;
      transition: opacity 0.28s cubic-bezier(0.22, 1, 0.36, 1) !important;
    }
    body.pt-3d-live .pt-bg,
    body.pt-3d-live .pt-grain {
      position: fixed;
      z-index: 39;
      pointer-events: none !important;
      opacity: 0 !important;
      transition: opacity 0.52s cubic-bezier(0.22, 1, 0.36, 1) !important;
    }
  `,document.head.appendChild(e)}function n(){let e=()=>document.getElementById(`pt-dock`)?(globalThis.__reanchorSiteNav?.(),!0):!1;if(e())return;let t=new MutationObserver(()=>{e()&&t.disconnect()});t.observe(document.body,{childList:!0,subtree:!0}),setTimeout(()=>t.disconnect(),15e3)}function r({targetHtml:r=`./visite.html`,edition:i=`visite`}={}){return e||(e=(async()=>{t(),document.body.dataset.fixedEdition=i,document.body.classList.add(`portal-inline-3d`,`pt-loading-3d`,`intro`);let e=await fetch(r);if(!e.ok)throw Error(`HTTP ${e.status}`);let a=await e.text(),o=new DOMParser().parseFromString(a,`text/html`),s=[];for(let e of o.head.querySelectorAll(`link[rel="stylesheet"], link[rel="modulepreload"]`)){let t=e.getAttribute(`href`);if(!t||document.head.querySelector(`link[href="${CSS.escape(t)}"]`))continue;let n=document.createElement(`link`);for(let{name:t,value:r}of e.attributes)n.setAttribute(t,r);e.rel===`stylesheet`&&s.push(new Promise(e=>{let t=()=>e();n.addEventListener(`load`,t,{once:!0}),n.addEventListener(`error`,t,{once:!0}),setTimeout(t,2500)})),document.head.appendChild(n)}for(let e of o.head.querySelectorAll(`style`)){let t=document.createElement(`style`);t.dataset.fromVisite=`1`,t.textContent=e.textContent,document.head.insertBefore(t,document.getElementById(`portal-inline-guard`))}s.length&&await Promise.all(s);let c=document.querySelector(`.pt-foot #src`);c&&(c.id=`pt-foot-src`);let l=document.createDocumentFragment();for(let e of[...o.body.children]){if(e.tagName===`SCRIPT`)continue;let t=document.adoptNode(e);(t.id===`load`||t.id===`intro-title`)&&(t.hidden=!0,t.style.display=`none`),l.appendChild(t)}document.body.appendChild(l),globalThis.__onPortalInline3DReady=()=>{globalThis.__onPortalInline3DReady=null;try{globalThis.__portalWater?.dispose?.()}catch{}globalThis.__portalWater=null;try{window.scrollTo(0,0)}catch{}o.title&&(document.title=o.title),document.documentElement.classList.add(`pt-3d-live`),document.body.classList.remove(`pt-loading-3d`,`pt-launching`),document.body.classList.add(`pt-3d-live`),n(),setTimeout(()=>{for(let e of[`.pt-shell`,`.pt-bg`,`.pt-grain`])document.querySelector(e)?.remove()},580)};let u=[...o.querySelectorAll(`script[type="module"][src]`)],d=(u.find(e=>/\/main(?:-[^/?#]+)?\.js(?:[?#]|$)/.test(e.getAttribute(`src`)||``))||u.at(-1))?.getAttribute(`src`)||`/src/main.js`;await import(new URL(d,new URL(r,window.location.href)).href)})().catch(t=>{console.error(`[portalInline3D] échec du lancement 3D en page :`,t),e=null,window.location.href=r}),e)}export{r as launchInlineSanguinet3D};