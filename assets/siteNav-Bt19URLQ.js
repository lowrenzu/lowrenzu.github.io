import{n as e,t}from"./appScope-BwZftbMU.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=[{group:`Espaces`,accent:`#7dc4f2`,items:[[`index.html`,`Portail`,`Accueil et choix de l’espace`],[`carte.html`,`Carte du lac`,`Le lac complet en 3D`],[`strates.html`,`Strates 3D`,`Explorer & composer par calques HQ`],[`bibliotheque.html`,`Bibliothèque 3D`,`Catalogue visuel des assets HQ`],[`visite.html`,`Visite réaliste`,`Visite guidée en 7 chapitres`],[`metiers.html`,`Acteurs & Métiers`,`Mairie, commerces, relevés`],[`studio.html`,`Atelier & Données libres`,`Import GeoJSON/CSV, labos`],[`arcade.html`,`Fun & Jeux 3D`,`Tous les jeux et records`]]},{group:`Maquettes`,accent:`#5fd3a0`,items:[[`gourgue.html`,`Vallée de la Gourgue`,`Sites engloutis en coupe`],[`caton.html`,`Plage de Caton`,`Maquette 960 × 480 m`],[`ports.html`,`Les ports`,`Beaurivage, Pavillon, l’Estey…`],[`sanguinet.html`,`Baie de Sanguinet`,`Maquette en coupe`],[`apercu_sanguinet.html`,`Aperçu du bourg`,`Bâtiments de Sanguinet`]]},{group:`Jeux`,accent:`#b9a2f0`,items:[[`jeu.html`,`Sanguinet Drive`,`Conduite dans le bourg`],[`conduire.html`,`Conduire sur le lac`,`Bateau et véhicules`],[`balade.html`,`Route des Lacs`,`Balade en voiture`]]},{group:`Histoire`,accent:`#eab66a`,items:[[`musee.html`,`Musée du lac`,`3 800 ans d’histoire en 3D`],[`guide.html`,`Station de terrain`,`La vallée avant le lac`]]},{group:`Outils & données`,accent:`#8ab4f8`,items:[[`assets.html`,`Tableau de bord`,`Inventaire des assets`],[`donnees.html`,`Données`,`Bathymétrie, ortho, vecteurs`],[`intro_lab.html`,`Labo intro`,`Introduction rapide`],[`splat_lab.html`,`Labo 3DStreet & Splats`,`Assets Draco et Gaussian Splats`]]}].filter(e=>e.group!==`Maquettes`).map(e=>e.group===`Outils & données`?{...e,items:[[`apercu_sanguinet.html`,`Aperçu du bourg`,`Bâtiments HD de Sanguinet`],...e.items]}:e),r=t.annexPages?n:n.map(t=>({...t,items:t.items.filter(([t])=>e.includes(t))})).filter(e=>e.items.length).map(e=>({...e,items:e.items.map(([e,t,n])=>e===`visite.html`?[e,`Sanguinet 3D`,`Le lac, la végétation et la ville entière`]:[e,t,n])})),i=r.flatMap(e=>e.items.map(([t,n,r])=>({href:t,title:n,desc:r,group:e.group,accent:e.accent}))),a=e=>String(e||``).normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase(),o=`
body.sn-leaving{opacity:0!important;transition:opacity .16s cubic-bezier(.22,1,.36,1)!important}
#site-nav-btn{position:fixed;z-index:70;left:20px;bottom:20px;height:34px;padding:0 12px;display:inline-flex;align-items:center;gap:7px;touch-action:manipulation;
  border-radius:8px;border:1px solid rgba(255,255,255,.14);background:rgba(12,17,25,.72);color:rgba(236,242,249,.88);
  font:300 12px/1 "IBM Plex Sans Variable","IBM Plex Sans",system-ui,sans-serif;letter-spacing:0;cursor:pointer;
  backdrop-filter:saturate(160%) blur(16px);-webkit-backdrop-filter:saturate(160%) blur(16px);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 18px 40px -20px rgba(0,0,0,.8);
  transition:background .24s cubic-bezier(.22,1,.36,1),border-color .24s cubic-bezier(.22,1,.36,1),color .24s,transform .22s cubic-bezier(.22,1,.36,1),box-shadow .24s}
#site-nav-btn:hover{color:#fff;border-color:rgba(125,196,242,.48);background:linear-gradient(180deg,rgba(125,196,242,.16),rgba(125,196,242,.06)),rgba(16,24,36,.84);transform:translateY(-1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 10px 24px -12px rgba(125,196,242,.48)}
#site-nav-btn:active{transform:scale(.97)}
#site-nav-btn svg{width:14px;height:14px;flex-shrink:0}
#site-nav-btn .sn-kbd{font-family:"Geist Mono Variable",ui-monospace,monospace;font-size:10px;padding:2px 5px;border-radius:5px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.10);color:rgba(226,233,242,.56);margin-left:2px}
#site-nav{position:fixed;inset:0;z-index:90;display:none;place-items:center;padding:20px;background:rgba(3,6,11,.68);
  backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font-family:"IBM Plex Sans Variable","IBM Plex Sans",system-ui,sans-serif;font-weight:300}
#site-nav.open{display:grid;animation:sn-bg-in .28s cubic-bezier(.22,1,.36,1)}
@keyframes sn-bg-in{from{opacity:0}to{opacity:1}}
@keyframes sn-box-in{from{opacity:0;transform:translateY(10px) scale(.985);filter:blur(4px)}to{opacity:1;transform:none;filter:none}}
#site-nav .sn-box{position:relative;isolation:isolate;width:min(940px,100%);max-height:calc(100vh - 40px);max-height:calc(100dvh - 40px);display:flex;flex-direction:column;overflow:hidden;padding:22px 24px 20px;border-radius:14px;
  background:radial-gradient(90% 50% at 100% 0%,rgba(125,196,242,.11),transparent 68%),linear-gradient(170deg,rgba(14,20,30,.94),rgba(8,12,19,.95));
  border:1px solid rgba(255,255,255,.10);box-shadow:0 40px 100px -28px rgba(0,0,0,.92),inset 0 1px 0 rgba(255,255,255,.07);
  color:#f5f7fa;animation:sn-box-in .34s cubic-bezier(.22,1,.36,1) both}
#site-nav .sn-scroll{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:2px 10px 4px;margin:0 -10px;
  scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.16) transparent}
#site-nav .sn-head,#site-nav .sn-search-row{flex-shrink:0}
#site-nav .sn-box::after{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;
  background:radial-gradient(300px circle at var(--mx,50%) var(--my,0%),rgba(125,196,242,.55),transparent 70%);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;
  opacity:0;transition:opacity .4s cubic-bezier(.22,1,.36,1)}
#site-nav .sn-box:hover::after{opacity:.55}
#site-nav .sn-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px}
#site-nav .sn-kicker{display:inline-flex;align-items:center;gap:8px;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:rgba(226,233,242,.56)}
#site-nav .sn-kicker::before{content:"";width:18px;height:1px;background:currentColor;opacity:.55}
#site-nav .sn-title{font-size:21px;font-weight:400;letter-spacing:-.025em;margin-top:3px;
  background:linear-gradient(180deg,#fff 0%,#fff 50%,rgba(214,226,240,.72) 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
#site-nav .sn-head-r{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
#site-nav .sn-quick{height:32px;padding:0 11px;border-radius:8px;border:1px solid rgba(255,255,255,.10);background:rgba(255,255,255,.04);
  color:rgba(236,242,249,.84);text-decoration:none;font:inherit;font-size:12px;display:inline-flex;align-items:center;gap:6px;cursor:pointer;
  transition:background .22s cubic-bezier(.22,1,.36,1),border-color .22s,color .22s,transform .2s}
#site-nav .sn-quick:hover{color:#fff;border-color:rgba(125,196,242,.48);background:rgba(125,196,242,.14);transform:translateY(-1px)}
#site-nav .sn-close{width:32px;height:32px;border-radius:8px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:rgba(236,242,249,.86);cursor:pointer;font-size:15px;display:grid;place-items:center;
  transition:background .22s,border-color .22s,color .22s}
#site-nav .sn-close:hover{background:rgba(248,113,113,.16);border-color:rgba(248,113,113,.45);color:#fff}
#site-nav .sn-search-row{display:flex;align-items:center;gap:10px;margin-bottom:16px;padding:0 12px;height:38px;border-radius:10px;
  background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);transition:border-color .22s,background .22s}
#site-nav .sn-search-row:focus-within{border-color:rgba(125,196,242,.52);background:rgba(125,196,242,.06)}
#site-nav .sn-search-row svg{width:14px;height:14px;color:rgba(226,233,242,.48);flex-shrink:0}
#site-nav #sn-search{flex:1;min-width:0;border:0;background:transparent;color:#f5f7fa;font:inherit;font-size:13px;outline:none}
#site-nav #sn-search::placeholder{color:rgba(226,233,242,.40)}
#site-nav .sn-hint{font-family:"Geist Mono Variable",ui-monospace,monospace;font-size:10.5px;color:rgba(226,233,242,.42);white-space:nowrap}
#site-nav .sn-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(256px,1fr));gap:16px 20px}
#site-nav .sn-group[hidden]{display:none}
#site-nav .sn-group h3{display:flex;align-items:center;gap:7px;font-size:10.5px;font-weight:400;letter-spacing:.08em;text-transform:uppercase;color:rgba(226,233,242,.54);margin:0 0 8px;
  padding-bottom:6px;border-bottom:1px solid rgba(255,255,255,.08)}
#site-nav .sn-group h3 i{width:6px;height:6px;border-radius:50%;background:var(--g-acc,#7dc4f2);box-shadow:0 0 8px color-mix(in srgb,var(--g-acc,#7dc4f2) 60%,transparent)}
#site-nav .sn-item{position:relative;display:flex;flex-direction:column;gap:2px;padding:8px 26px 8px 10px;margin:2px -10px;border-radius:8px;border:1px solid transparent;text-decoration:none;color:#f5f7fa;
  transition:background .22s cubic-bezier(.22,1,.36,1),border-color .22s,translate .26s cubic-bezier(.22,1,.36,1),box-shadow .22s}
#site-nav .sn-item[hidden]{display:none}
#site-nav .sn-item::after{content:"→";position:absolute;right:10px;top:50%;translate:0 -50%;font-size:12px;color:rgba(226,233,242,.36);opacity:0;transition:opacity .22s,translate .26s cubic-bezier(.22,1,.36,1),color .22s}
#site-nav .sn-item:hover,#site-nav .sn-item.sn-focus{background:color-mix(in srgb,var(--g-acc,#7dc4f2) 13%,rgba(255,255,255,.03));border-color:color-mix(in srgb,var(--g-acc,#7dc4f2) 42%,rgba(255,255,255,.10));translate:3px 0}
#site-nav .sn-item:hover::after,#site-nav .sn-item.sn-focus::after{opacity:1;translate:3px -50%;color:#fff}
#site-nav .sn-item .t{font-size:13.5px;font-weight:400;letter-spacing:-.01em;display:inline-flex;align-items:center;gap:7px}
#site-nav .sn-item .d{font-size:11.5px;color:rgba(226,233,242,.54)}
#site-nav .sn-item.cur{background:linear-gradient(180deg,color-mix(in srgb,var(--g-acc,#7dc4f2) 22%,rgba(16,24,36,.8)),color-mix(in srgb,var(--g-acc,#7dc4f2) 10%,rgba(11,17,27,.84)));
  border-color:color-mix(in srgb,var(--g-acc,#7dc4f2) 50%,rgba(255,255,255,.12));box-shadow:inset 0 1px 0 rgba(255,255,255,.14)}
#site-nav .sn-item.cur .t::after{content:"actuelle";font-family:"Geist Mono Variable",ui-monospace,monospace;font-size:9.5px;letter-spacing:.04em;text-transform:uppercase;
  padding:1px 6px;border-radius:5px;background:color-mix(in srgb,var(--g-acc,#7dc4f2) 22%,transparent);color:color-mix(in srgb,var(--g-acc,#7dc4f2) 85%,#fff);border:1px solid color-mix(in srgb,var(--g-acc,#7dc4f2) 42%,transparent)}
#site-nav .sn-empty{padding:28px 12px;text-align:center;color:rgba(226,233,242,.52);font-size:13px}
#site-nav-link{display:inline-flex;align-items:center;gap:6px}
#site-nav-link svg{width:13px;height:13px;flex-shrink:0}
/* Socle commun (spécificité nulle) : le bouton Pages et le lien « ← Portail » gardent le même aspect
   sur toutes les pages, même quand la barre hôte ne les stylise pas (ex. splat_lab). */
:where(#site-nav-link,#site-portal-link){height:32px;padding:0 11px;border-radius:8px;border:1px solid rgba(255,255,255,.14);background:rgba(12,17,25,.62);
  color:rgba(236,242,249,.88);font:300 12px/1 "IBM Plex Sans Variable","IBM Plex Sans",system-ui,sans-serif;letter-spacing:0;text-decoration:none;cursor:pointer;
  white-space:nowrap;flex:0 0 auto;align-self:flex-start;width:auto;display:inline-flex;align-items:center;gap:6px;
  transition:background .22s cubic-bezier(.22,1,.36,1),border-color .22s,color .22s}
:where(#site-nav-link,#site-portal-link):hover{color:#fff;border-color:rgba(125,196,242,.48);background:rgba(125,196,242,.14)}
#site-portal-link.in-dock,#site-nav-btn.in-dock{height:32px;padding:0 10px;font-size:11.5px;background:rgba(255,255,255,.045);border-color:rgba(255,255,255,.12)}
/* En-tête du menu 3D (#pt-dock) : titre + repli sur la 1re ligne, commandes sur la 2e (plus de titre tronqué) */
#pt-dock .ptd-head{flex-wrap:wrap;row-gap:10px}
#pt-dock .ptd-head .uah-brand{flex:1 1 calc(100% - 52px)!important;order:0}
#pt-dock .ptd-head .ptd-collapse{order:1}
#pt-dock .ptd-head > :not(.uah-brand):not(.ptd-collapse){order:2}
#pt-dock.is-collapsed .ptd-head > :not(.uah-brand):not(.ptd-collapse){display:none!important}
#site-nav-btn.sn-inline{position:static;margin-right:8px;height:36px;padding:0 14px;border-radius:999px;background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.16);box-shadow:none}
#site-nav-btn.sn-inline:hover{background:rgba(125,196,242,.14);border-color:rgba(125,196,242,.48)}
#site-nav-btn.in-dock{position:static;height:32px;padding:0 10px;box-shadow:none;background:rgba(255,255,255,.045);border-color:rgba(255,255,255,.12);flex-shrink:0;font-size:11.5px}
#site-nav-btn.in-dock .sn-kbd{display:none}
#site-nav-btn.in-dock:hover{background:rgba(125,196,242,.14);border-color:rgba(125,196,242,.48);transform:none}

/* Effet reflet de verre au curseur sur les panneaux à couleur de fond explicite */
:is(#zone-map-card,#doc-banner,#timeline-dock,#hub-console,#history-panel,#depth-legend,#sonar-box,#archeo-card,#tour-card,.camera-card,.ledger-card,.ar-side,#info):not(#_fx){
  background-image:radial-gradient(260px circle at var(--mx,50%) var(--my,0%),rgba(125,196,242,.08),transparent 65%)
}

@media (max-width:640px){
  #site-nav-link.hud-pill span,#site-nav-link.pill-btn span,#site-nav-btn .sn-kbd,#site-nav .sn-hint{display:none}
  #site-nav-btn{left:12px;bottom:max(12px,env(safe-area-inset-bottom))}
  #site-nav{padding:max(12px,env(safe-area-inset-top)) 12px max(12px,env(safe-area-inset-bottom));align-items:flex-start}
  #site-nav .sn-box{padding:14px 16px 16px;max-height:calc(100dvh - 24px)}
  #site-nav .sn-head{gap:10px;margin-bottom:10px}
  #site-nav .sn-title{font-size:18px}
  #site-nav .sn-quick{height:30px;padding:0 9px;font-size:11.5px}
  #site-nav .sn-close{width:34px;height:34px}
  #site-nav .sn-search-row{margin-bottom:12px;height:40px}
  #site-nav .sn-grid{grid-template-columns:1fr;gap:14px}
  #site-nav .sn-item{min-height:44px;justify-content:center;padding:8px 26px 8px 10px}
}
@media (max-width:440px){#site-nav-btn.in-dock span{display:none}#site-nav-btn.in-dock{padding:0 8px}}
#site-nav-btn:focus-visible,#site-nav :is(.sn-quick,.sn-close,.sn-item):focus-visible{outline:2px solid #9fd2f5;outline-offset:2px}
#site-nav :is(.sn-quick,.sn-close,.sn-item){touch-action:manipulation}
@media (prefers-reduced-motion:reduce){#site-nav.open,#site-nav .sn-box{animation:none!important}body.sn-leaving,#site-nav-btn,#site-nav :is(.sn-quick,.sn-close,.sn-item){transition:none!important}}
@media print{#site-nav-btn,#site-nav,#site-portal-link{display:none!important}}
`,s=()=>location.pathname.split(`/`).pop()||`index.html`;function c(){if(window.__snSheenBound||!matchMedia(`(pointer: fine)`).matches||matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;window.__snSheenBound=!0;let e=`#pt-dock,#zone-map-card,#mvs-hud,#doc-banner,#timeline-dock,#hub-console,#history-panel,#depth-legend,#sonar-box,#archeo-card,#tour-card,.camera-card,.ledger-card,.ar-card,.ar-side,.ed-card,.hp-card,#site-nav .sn-box,#info`,t=0,n=null,r=()=>{if(t=0,!(n?.target instanceof Element))return;let r=n.target.closest(e);if(!r)return;let i=r.getBoundingClientRect();r.style.setProperty(`--mx`,`${(n.clientX-i.left).toFixed(1)}px`),r.style.setProperty(`--my`,`${(n.clientY-i.top).toFixed(1)}px`)};document.addEventListener(`pointermove`,i=>{i.target instanceof Element&&i.target.closest(e)&&(n=i,t||=requestAnimationFrame(r))},{passive:!0})}function l(){window.__snTransBound||(window.__snTransBound=!0,window.addEventListener(`pageshow`,()=>document.body.classList.remove(`sn-leaving`)),matchMedia(`(prefers-reduced-motion: reduce)`).matches||document.addEventListener(`click`,e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let t=e.target instanceof Element?e.target.closest(`a[href]`):null;if(!t||t.target===`_blank`||t.hasAttribute(`download`))return;let n=t.getAttribute(`href`)||``;if(!n||n.startsWith(`#`)||n.startsWith(`mailto:`)||n.startsWith(`tel:`)||n.startsWith(`javascript:`))return;let r;try{r=new URL(t.href,location.href)}catch{return}r.origin===location.origin&&(r.pathname!==location.pathname||r.search!==location.search)&&(e.preventDefault(),document.body.classList.add(`sn-leaving`),setTimeout(()=>{location.href=r.href},145))}))}var u=null;function d({position:e}={}){if(document.getElementById(`site-nav-btn`)||document.getElementById(`site-nav-link`))return;let t=document.createElement(`style`);t.id=`site-nav-css`,t.textContent=o,document.head.appendChild(t),c(),l();let n=document.createElement(`button`);n.type=`button`,n.id=`site-nav-btn`,n.title=`Toutes les pages (Ctrl+K)`,n.setAttribute(`aria-haspopup`,`dialog`),n.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg><span>Pages</span>`,e&&Object.assign(n.style,e);let d=s(),f=Math.max(0,i.findIndex(e=>e.href===d)),p=i[(f-1+i.length)%i.length],m=i[(f+1)%i.length],h=document.createElement(`div`);h.id=`site-nav`,h.setAttribute(`role`,`dialog`),h.setAttribute(`aria-modal`,`true`),h.setAttribute(`aria-label`,`Toutes les pages`),h.innerHTML=`<div class="sn-box">
    <div class="sn-head">
      <div>
        <div class="sn-kicker">Lac de Cazaux-Sanguinet 3D</div>
        <div class="sn-title">Navigation rapide</div>
      </div>
      <div class="sn-head-r">
        ${d===`index.html`?``:`<a class="sn-quick" href="./index.html">← Portail</a>`}
        <a class="sn-quick" href="./${p.href}" title="${p.title}">← ${p.title}</a>
        <a class="sn-quick" href="./${m.href}" title="${m.title}">${m.title} →</a>
        <button type="button" class="sn-close" aria-label="Fermer">✕</button>
      </div>
    </div>
    <div class="sn-search-row">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
      <input id="sn-search" name="site-nav-search" type="search" spellcheck="false" placeholder="Filtrer les ${i.length} pages (ex. Gourgue, Musée, Conduire, Données…)" autocomplete="off" aria-label="Filtrer les pages" />
      <span class="sn-hint">↑↓ · Entrée · Échap</span>
    </div>
    <div class="sn-scroll">
      <div class="sn-grid">${r.map(e=>`<section class="sn-group" style="--g-acc:${e.accent}"><h3><i></i>${e.group}</h3>${e.items.map(([t,n,r])=>`<a class="sn-item${t===d?` cur`:``}" href="./${t}" data-q="${a(`${e.group} ${n} ${r} ${t}`)}"${t===d?` aria-current="page"`:``}><span class="t">${n}</span><span class="d">${r}</span></a>`).join(``)}</section>`).join(``)}</div>
      <div class="sn-empty" role="status" aria-live="polite" hidden>Aucune page ne correspond à cette recherche.</div>
    </div>
  </div>`;let g=h.querySelector(`.sn-scroll`),_=h.querySelector(`#sn-search`),v=[...h.querySelectorAll(`.sn-group`)],y=[...h.querySelectorAll(`.sn-item`)],b=h.querySelector(`.sn-empty`),x=-1,S=()=>y.filter(e=>!e.hidden),C=e=>{let t=S();y.forEach(e=>e.classList.remove(`sn-focus`)),e<0||!t.length?x=-1:(x=(e%t.length+t.length)%t.length,t[x].classList.add(`sn-focus`),t[x].scrollIntoView({block:`nearest`}))},w=()=>{let e=a(_.value.trim()),t=0;for(let n of v){let r=0;for(let t of n.querySelectorAll(`.sn-item`)){let n=!e||t.dataset.q.includes(e);t.hidden=!n,n&&r++}n.hidden=r===0,t+=r}b.hidden=t>0,C(e?0:-1)};_.addEventListener(`input`,w);let T=e=>{let t=h.classList.contains(`open`);h.classList.toggle(`open`,e),e?(_.value=``,w(),g&&(g.scrollTop=0),matchMedia(`(pointer: fine)`).matches&&setTimeout(()=>_.focus({preventScroll:!0}),10)):t&&n.focus({preventScroll:!0})};n.addEventListener(`click`,()=>T(!0)),h.addEventListener(`click`,e=>{(e.target===h||e.target.closest(`.sn-close`))&&T(!1)}),addEventListener(`keydown`,e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`k`)e.preventDefault(),T(!h.classList.contains(`open`));else if(h.classList.contains(`open`)){if(e.key===`Escape`)e.stopPropagation(),T(!1);else if(e.key===`ArrowDown`)e.preventDefault(),C(x+1);else if(e.key===`ArrowUp`)e.preventDefault(),C(x<=0?S().length-1:x-1);else if(e.key===`Enter`&&document.activeElement===_){let t=S()[Math.max(0,x)];t&&(e.preventDefault(),t.click())}}},!0),document.body.append(n,h);let E=e=>/^(?:\.\/)?(?:index\.html)?(?:[?#].*)?$/.test(e.getAttribute(`href`)||`x`)&&(e.getAttribute(`href`)||``)!==``,D=e=>{let t=document.body.classList.contains(`portal-inline-3d`);if(d===`index.html`&&!t||document.getElementById(`site-portal-link`))return;let r=e=>{let t=e.getBoundingClientRect();return t.width>0&&t.height>0&&getComputedStyle(e).visibility!==`hidden`},i=[...document.querySelectorAll(`a[href]`)].filter(e=>E(e)&&!e.closest(`#site-nav`));for(let e of i){let t=e.textContent.replace(/\s+/g,` `).trim();/^(←\s*)?Portail(\s*V2)?$/i.test(t)&&!e.querySelector(`svg`)&&(e.textContent=`← Portail`)}let a=i.filter(e=>/portail/i.test(`${e.textContent} ${e.title} ${e.getAttribute(`aria-label`)||``}`)&&!e.closest(`[id*="menu"],[role="menu"],details:not([open])`));if((e?.mode===`dock`?a.filter(e=>e.closest(`#pt-dock`)):a).some(e=>r(e)||n.parentElement?.contains(e)))return;let o=document.createElement(`a`);o.id=`site-portal-link`,o.href=`./index.html`,o.textContent=`← Portail`,o.title=`Retour au portail`,t&&o.addEventListener(`click`,e=>{e.preventDefault(),window.location.reload()}),e?.mode===`dock`?o.className=`in-dock`:e?.mode!==`before`&&e?.cls&&(o.className=e.cls);let s=n.parentElement;if(!s)return;let c=getComputedStyle(s);if(c.display!==`flex`&&c.display!==`inline-flex`||c.flexDirection.startsWith(`column`)){let e=document.createElement(`div`);e.className=`sn-pair`,e.style.cssText=`display:flex;gap:8px;align-items:center;flex-wrap:wrap`,s.insertBefore(e,n),e.append(o,n)}else s.insertBefore(o,n)},O=[{sel:`#pt-dock .ptd-head`,mode:`dock`},{sel:`#hud .hud-top .hud-tools`,cls:`hud-pill`},{sel:`.tb-group`,cls:`pill-btn`},{sel:`.vs-bar`,cls:`vs-pill`},{sel:`.cluster`,cls:`pill`},{sel:`nav.dock`,cls:``},{sel:`#lab-right`,cls:`top-link`,prepend:!0},{sel:`.pt-topbar .pt-auth-wrap`,mode:`before`},{sel:`.shell .top-r`,cls:`top-btn`,prepend:!0},{sel:`header .live`,cls:`btn`},{sel:`.ap-head`,cls:``}],k=()=>{for(let e of O){let t=document.querySelector(e.sel);if(t)return n.removeAttribute(`style`),n.classList.remove(`in-dock`,`sn-inline`),e.mode===`dock`?(n.id=`site-nav-btn`,n.className=`in-dock`,t.insertBefore(n,t.querySelector(`.ptd-collapse`))):e.mode===`before`?(n.classList.add(`sn-inline`),t.parentElement.insertBefore(n,t)):(n.id=`site-nav-link`,n.className=e.cls,e.prepend?t.insertBefore(n,t.firstChild):t.appendChild(n)),D(e),!0}return!1};if(u=()=>{if(document.body.classList.contains(`portal-inline-3d`)){for(let e of y){let t=e.getAttribute(`href`)===`./visite.html`;e.classList.toggle(`cur`,t),t?e.setAttribute(`aria-current`,`page`):e.removeAttribute(`aria-current`)}let e=y.find(e=>e.getAttribute(`href`)===`./index.html`);e&&!e._inlineBound&&(e._inlineBound=!0,e.addEventListener(`click`,e=>{e.preventDefault(),window.location.reload()}))}k()},globalThis.__reanchorSiteNav=u,!k()){let e=0,t=new MutationObserver(()=>{e||=requestAnimationFrame(()=>{e=0,k()&&t.disconnect()})});t.observe(document.body,{childList:!0,subtree:!0}),setTimeout(()=>t.disconnect(),3e4)}}var f=()=>d();document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,f,{once:!0}):f();