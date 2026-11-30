var e=[{group:`Espaces`,items:[[`index.html`,`Portail`,`Accueil et choix de l’espace`],[`carte.html`,`Carte du lac`,`Le lac complet en 3D`],[`visite.html`,`Visite réaliste`,`Visite guidée en 7 chapitres`],[`metiers.html`,`Acteurs & Métiers`,`Mairie, commerces, relevés`],[`studio.html`,`Atelier & Données libres`,`Import GeoJSON/CSV, labos`],[`arcade.html`,`Fun & Jeux 3D`,`Tous les jeux et records`]]},{group:`Maquettes`,items:[[`gourgue.html`,`Vallée de la Gourgue`,`Sites engloutis en coupe`],[`caton.html`,`Plage de Caton`,`Maquette 960 × 480 m`],[`ports.html`,`Les ports`,`Beaurivage, Pavillon, l’Estey…`],[`sanguinet.html`,`Baie de Sanguinet`,`Maquette en coupe`],[`apercu_sanguinet.html`,`Aperçu du bourg`,`Bâtiments de Sanguinet`]]},{group:`Jeux`,items:[[`jeu.html`,`Sanguinet Drive`,`Conduite dans le bourg`],[`conduire.html`,`Conduire sur le lac`,`Bateau et véhicules`],[`balade.html`,`Route des Lacs`,`Balade en voiture`]]},{group:`Histoire`,items:[[`musee.html`,`Musée du lac`,`3 800 ans d’histoire en 3D`],[`guide.html`,`Station de terrain`,`La vallée avant le lac`]]},{group:`Outils & données`,items:[[`assets.html`,`Tableau de bord`,`Inventaire des assets`],[`donnees.html`,`Données`,`Bathymétrie, ortho, vecteurs`],[`intro_lab.html`,`Labo intro`,`Introduction rapide`]]}],t=`
#site-nav-btn{position:fixed;z-index:70;left:20px;bottom:20px;height:34px;padding:0 12px;display:inline-flex;align-items:center;gap:8px;
  border-radius:8px;border:1px solid rgba(255,255,255,.16);background:rgba(12,17,25,.72);color:rgba(236,242,249,.88);
  font:400 12.5px/1 "IBM Plex Sans Variable","IBM Plex Sans",system-ui,sans-serif;letter-spacing:0;cursor:pointer;
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 18px 40px -20px rgba(0,0,0,.8);
  transition:background .25s,border-color .25s,color .25s}
#site-nav-btn:hover{color:#fff;border-color:rgba(125,196,242,.5);background:rgba(125,196,242,.12)}
#site-nav-btn svg{width:14px;height:14px}
#site-nav{position:fixed;inset:0;z-index:80;display:none;place-items:center;padding:20px;background:rgba(3,6,10,.62);
  backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);font-family:"IBM Plex Sans Variable","IBM Plex Sans",system-ui,sans-serif}
#site-nav.open{display:grid;animation:sn-in .35s cubic-bezier(.22,1,.36,1)}
@keyframes sn-in{from{opacity:0}to{opacity:1}}
#site-nav .sn-box{width:min(920px,100%);max-height:calc(100vh - 40px);overflow:auto;padding:22px 24px 24px;border-radius:12px;
  background:radial-gradient(90% 50% at 100% 0%,rgba(125,196,242,.10),transparent 70%),linear-gradient(170deg,rgba(14,20,30,.94),rgba(9,13,20,.94));
  border:1px solid rgba(255,255,255,.08);box-shadow:0 40px 100px -30px rgba(0,0,0,.9);color:#f5f7fa;scrollbar-width:thin}
#site-nav .sn-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px}
#site-nav .sn-kicker{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:rgba(226,233,242,.62)}
#site-nav .sn-title{font-size:22px;font-weight:500;letter-spacing:-.025em;margin-top:2px}
#site-nav .sn-close{width:34px;height:34px;border-radius:8px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#fff;cursor:pointer;font-size:16px}
#site-nav .sn-close:hover{background:rgba(255,255,255,.1)}
#site-nav .sn-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:18px 20px}
#site-nav .sn-group h3{font-size:11px;font-weight:400;letter-spacing:.08em;text-transform:uppercase;color:rgba(226,233,242,.5);margin:0 0 8px;
  padding-bottom:6px;border-bottom:1px solid rgba(255,255,255,.08)}
#site-nav a{display:flex;flex-direction:column;gap:1px;padding:8px 10px;margin:0 -10px;border-radius:8px;text-decoration:none;color:#f5f7fa;
  transition:background .2s,translate .3s cubic-bezier(.22,1,.36,1)}
#site-nav a:hover{background:rgba(125,196,242,.10);translate:3px 0}
#site-nav a .t{font-size:14px;font-weight:400;letter-spacing:-.01em}
#site-nav a .d{font-size:12px;color:rgba(226,233,242,.55)}
#site-nav a.cur{background:rgba(255,255,255,.06)}
#site-nav a.cur .t::after{content:" · ici";color:rgba(125,196,242,.9);font-size:12px}
#site-nav-link{display:inline-flex;align-items:center;gap:6px}
#site-nav-link svg{width:13px;height:13px;flex-shrink:0}
#site-nav-btn.sn-inline{position:static;margin-right:8px;box-shadow:none}
#site-nav-btn.in-dock{position:static;height:30px;padding:0 9px;box-shadow:none;background:rgba(255,255,255,.05);flex-shrink:0}
#site-nav-btn.in-dock span{display:none}
@media (max-width:640px){#site-nav-link.hud-pill span,#site-nav-link.pill-btn span{display:none}#site-nav-btn{left:12px;bottom:12px}#site-nav .sn-box{padding:18px}}
@media print{#site-nav-btn,#site-nav{display:none!important}}
`,n=()=>location.pathname.split(`/`).pop()||`index.html`;function r({position:r}={}){if(document.getElementById(`site-nav-btn`))return;let i=document.createElement(`style`);i.id=`site-nav-css`,i.textContent=t,document.head.appendChild(i);let a=document.createElement(`button`);a.type=`button`,a.id=`site-nav-btn`,a.title=`Toutes les pages`,a.setAttribute(`aria-haspopup`,`dialog`),a.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg><span>Pages</span>`,r&&Object.assign(a.style,r);let o=n(),s=document.createElement(`div`);s.id=`site-nav`,s.setAttribute(`role`,`dialog`),s.setAttribute(`aria-modal`,`true`),s.setAttribute(`aria-label`,`Toutes les pages`),s.innerHTML=`<div class="sn-box">
    <div class="sn-head"><div><div class="sn-kicker">Lac de Cazaux-Sanguinet 3D</div><div class="sn-title">Toutes les pages</div></div>
    <button type="button" class="sn-close" aria-label="Fermer">✕</button></div>
    <div class="sn-grid">${e.map(e=>`<section class="sn-group"><h3>${e.group}</h3>${e.items.map(([e,t,n])=>`<a href="./${e}"${e===o?` class="cur" aria-current="page"`:``}><span class="t">${t}</span><span class="d">${n}</span></a>`).join(``)}</section>`).join(``)}</div>
  </div>`;let c=e=>{s.classList.toggle(`open`,e),e&&s.querySelector(`a`)?.focus({preventScroll:!0})};a.addEventListener(`click`,()=>c(!0)),s.addEventListener(`click`,e=>{(e.target===s||e.target.closest(`.sn-close`))&&c(!1)}),addEventListener(`keydown`,e=>{e.key===`Escape`&&s.classList.contains(`open`)&&(e.stopPropagation(),c(!1))},!0),document.body.append(a,s);let l=[{sel:`#pt-dock .ptd-head`,mode:`dock`},{sel:`#hud .hud-top .hud-tools`,cls:`hud-pill`},{sel:`.tb-group`,cls:`pill-btn`},{sel:`.vs-bar`,cls:`vs-pill`},{sel:`.cluster`,cls:`pill`},{sel:`nav.dock`,cls:``},{sel:`#lab-right`,cls:`top-link`,prepend:!0},{sel:`.pt-topbar .pt-auth-wrap`,mode:`before`}],u=()=>{for(let e of l){let t=document.querySelector(e.sel);if(t)return a.removeAttribute(`style`),e.mode===`dock`?(a.classList.add(`in-dock`),t.insertBefore(a,t.querySelector(`.ptd-collapse`))):e.mode===`before`?(a.classList.add(`sn-inline`),t.parentElement.insertBefore(a,t)):(a.id=`site-nav-link`,a.className=e.cls,e.prepend?t.insertBefore(a,t.firstChild):t.appendChild(a)),!0}return!1};if(!u()){let e=0,t=new MutationObserver(()=>{e||=requestAnimationFrame(()=>{e=0,u()&&t.disconnect()})});t.observe(document.body,{childList:!0,subtree:!0}),setTimeout(()=>t.disconnect(),3e4)}}var i=()=>r();document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,i,{once:!0}):i();