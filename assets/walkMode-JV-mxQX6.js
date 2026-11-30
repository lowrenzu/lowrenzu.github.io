import{D as e,j as t,x as n}from"./three-math-BIK3jXBq.js";function r({camera:r,controls:i,domElement:a,sampleSurfaceYAt:o,sampleSdfAt:s,getWaterY:c,portals:l=[],buildingColliders:u=[],onEnter:d,onExit:f}){let p=!1,m=0,h=-.04,g=0,_=!1,v=0,y=0,b=new e,x=new e,S=new Set,C=document.createElement(`style`);C.textContent=`
    body:is(.intro, .tour-on) :is(#walk-btn, #walk-hint, #walk-minimap, #walk-portal-prompt) {
      display: none !important;
    }
    #walk-btn {
      position: fixed; bottom: 84px; left: 20px; z-index: 25;
      display: none; align-items: center; gap: 7px;
      height: 32px; padding: 0 12px; border-radius: var(--r-ctl, 3px); cursor: pointer;
      font: 300 12px/1 "IBM Plex Sans Variable", "IBM Plex Sans", system-ui, sans-serif;
      color: #e6f4fb; background: var(--glass-bg-strong, rgba(10, 17, 27, 0.84));
      border: 1px solid rgba(125, 211, 252, 0.28);
      backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.34);
      transition: transform 0.16s ease, border-color 0.16s ease, background 0.16s ease;
    }
    #walk-btn:hover { border-color: rgba(56, 189, 248, 0.65); background: rgba(14, 34, 54, 0.90); transform: translateY(-1px); }
    #walk-btn.active {
      background: rgba(16, 185, 129, 0.28); border-color: rgba(52, 211, 153, 0.72); color: #ecfdf5;
    }
    #walk-hint {
      position: fixed; bottom: 86px; left: 164px; z-index: 25;
      padding: 6px 12px; border-radius: var(--r-ctl, 3px); font: 300 11px/1.2 "IBM Plex Sans Variable", "IBM Plex Sans", system-ui, sans-serif;
      color: rgba(236, 248, 255, 0.92); background: var(--glass-bg-strong, rgba(10, 17, 27, 0.82));
      border: 1px solid rgba(125, 211, 252, 0.24); backdrop-filter: blur(12px);
      display: none; pointer-events: none; white-space: nowrap;
    }
    #walk-portal-prompt {
      position: fixed; bottom: 96px; left: 50%; transform: translateX(-50%); z-index: 27;
      padding: 8px 14px; border-radius: var(--r-ctl, 3px); cursor: pointer;
      font: 300 12px/1.2 "IBM Plex Sans Variable", "IBM Plex Sans", system-ui, sans-serif;
      color: #eef5fc; background: var(--glass-bg-strong, rgba(10, 17, 27, 0.88));
      border: 1px solid rgba(56, 189, 248, 0.56);
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.48);
      display: none; align-items: center; gap: 8px; white-space: nowrap;
    }
    #walk-portal-prompt:hover { border-color: #ffffff; color: #ffffff; }
    #walk-minimap {
      position: fixed; bottom: 54px; right: 18px; z-index: 26;
      width: 132px; height: 132px; border-radius: 50%;
      border: 2px solid rgba(255, 255, 255, 0.36);
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.48), inset 0 0 14px rgba(0, 0, 0, 0.35);
      display: none; pointer-events: none; overflow: hidden;
      background: #0d3a4f;
    }
    @media (max-width: 1140px) {
      body.walk-mode #walk-hint { display: none !important; }
    }
    @media (max-width: 640px) {
      #walk-btn { bottom: 102px; left: 10px; }
    }
    body.walk-mode #walk-btn { bottom: 14px; }
    body.walk-mode #walk-hint { bottom: 14px; left: 162px; }
    body.walk-mode #walk-portal-prompt { bottom: 54px; }
    body.walk-mode #src { margin-left: auto; }
    body.walk-mode #hud-left,
    body.walk-mode #sonar, body.walk-mode #sonar-box, body.walk-mode .sonar-box {
      visibility: hidden !important;
      opacity: 0 !important;
      pointer-events: none !important;
    }
  `,document.head.appendChild(C);let w=document.createElement(`button`);w.id=`walk-btn`,w.type=`button`,w.innerHTML=`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2"/><path d="M9 20l2-6 3 2v4"/><path d="M13 10l-3 1-2 4"/><path d="M13 10l3 2 2-1"/></svg><span>Balade à pied</span>`,document.body.appendChild(w);let T=document.createElement(`div`);T.id=`walk-hint`,T.textContent=`ZQSD / Flèches : marcher · Shift : courir · Clic-glissé : regarder · E : ouvrir portail · Échap : quitter`,document.body.appendChild(T);let E=null,D=document.createElement(`button`);D.id=`walk-portal-prompt`,D.type=`button`,D.addEventListener(`click`,()=>{E?.href&&window.open(E.href,`_blank`,`noopener`)}),document.body.appendChild(D);let O=document.createElement(`canvas`);O.id=`walk-minimap`,O.width=O.height=132,document.body.appendChild(O);let k=O.getContext(`2d`),A=document.createElement(`canvas`);A.width=A.height=132;let j=A.getContext(`2d`),M=1e9,N=1e9;function P(e,t){let n=j.createImageData(132,132),r=n.data;for(let n=0;n<132;n++){let i=(n-66)/66*140;for(let a=0;a<132;a++){let o=(a-66)/66*140,c=(n*132+a)*4;if(o*o+i*i>19600){r[c+3]=0;continue}let l=s(e+o,t+i),u,d,f;if(l>2.2){let e=Math.min(1,l/45);u=Math.round(48*(1-e)+16*e),d=Math.round(168*(1-e)+92*e),f=Math.round(186*(1-e)+134*e)}else l>-1.5?(u=216,d=210,f=182):l>-22?(u=228,d=212,f=166):(u=74,d=114,f=62);r[c]=u,r[c+1]=d,r[c+2]=f,r[c+3]=255}}j.putImageData(n,0,0),M=e,N=t}function F(e,t){Math.hypot(e-M,t-N)>8&&P(e,t);let n=(e-M)/140*66,r=(t-N)/140*66;k.clearRect(0,0,132,132),k.drawImage(A,-n,-r);let i=-m-Math.PI*.5;k.save(),k.translate(66,66),k.rotate(i);let a=k.createRadialGradient(0,0,4,0,0,38);a.addColorStop(0,`rgba(255, 255, 255, 0.42)`),a.addColorStop(1,`rgba(255, 255, 255, 0.0)`),k.fillStyle=a,k.beginPath(),k.moveTo(0,0),k.arc(0,0,38,-.45,.45),k.closePath(),k.fill(),k.fillStyle=`#fb923c`,k.strokeStyle=`#ffffff`,k.lineWidth=1.6,k.beginPath(),k.moveTo(9,0),k.lineTo(-6,-5.5),k.lineTo(-3.5,0),k.lineTo(-6,5.5),k.closePath(),k.fill(),k.stroke(),k.restore(),k.fillStyle=`rgba(9, 20, 32, 0.78)`,k.beginPath(),k.arc(66,12,8.5,0,Math.PI*2),k.fill(),k.fillStyle=`#f8fafc`,k.font=`300 9.5px "Geist Mono Variable", monospace`,k.textAlign=`center`,k.textBaseline=`middle`,k.fillText(`N`,66,12.5)}a.addEventListener(`pointerdown`,e=>{p&&e.button===0&&(_=!0,v=e.clientX,y=e.clientY)}),window.addEventListener(`pointermove`,e=>{if(!p||!_)return;let n=e.clientX-v,r=e.clientY-y;v=e.clientX,y=e.clientY,m-=n*.0042,h=t.clamp(h-r*.0036,-1.05,1.05)}),window.addEventListener(`pointerup`,()=>{_=!1}),window.addEventListener(`keydown`,e=>{p&&(e.code===`Escape`?G():(!e.target||e.target.tagName!==`INPUT`&&e.target.tagName!==`TEXTAREA`)&&(e.code===`KeyE`&&E?.href?(e.preventDefault(),window.open(E.href,`_blank`,`noopener`)):(S.add(e.code),[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`].includes(e.code)&&e.preventDefault())))},!0),window.addEventListener(`keyup`,e=>S.delete(e.code));let I=new n(0,0,0,`YXZ`),L=new e,R=new e,z=new e;function B(e,t){for(let n=0;n<u.length;n++){let r=u[n],i=e-r.cx,a=t-r.cz;if(i*i+a*a>r.rMaxSq)continue;let o=r.pts,s=o.length>>1;if(s<3)continue;let c=!1;for(let n=0,r=s-1;n<s;r=n++){let i=o[2*n],a=o[2*n+1],s=o[2*r],l=o[2*r+1];a>t!=l>t&&e<(s-i)*(t-a)/(l-a+1e-12)+i&&(c=!c);let u=s-i,d=l-a,f=u*u+d*d;if(f>1e-6){let n=Math.max(0,Math.min(1,((e-i)*u+(t-a)*d)/f)),r=i+u*n-e,o=a+d*n-t;if(r*r+o*o<.17639999999999997)return!0}}if(c)return!0}return!1}let V=!1,H=null;function U(e,t){if(!B(e,t)&&s(e,t)<-1.5)return[e,t];for(let n=2;n<=20;n+=2)for(let r=0;r<12;r++){let i=r/12*Math.PI*2,a=e+Math.cos(i)*n,o=t+Math.sin(i)*n;if(!B(a,o)&&s(a,o)<-1.5)return[a,o]}return[e,t]}function W(e=null){if(p){if(e){let t=Math.max(o(e.x,e.z),c()+.15);r.position.set(e.x,t+1.72,e.z),m=e.yaw??m,h=-.05,I.set(h,m,0,`YXZ`),r.quaternion.setFromEuler(I),M=1e9,F(e.x,e.z)}return}d&&d(),b.copy(r.position),x.copy(i.target);let t,n,a;if(e)t=e.x,n=e.z,a=e.yaw??1.15;else if(H&&(r.position.y>180||Math.hypot(i.target.x-H.x,i.target.z-H.z)<165))t=H.x,n=H.z,a=H.yaw??1.08;else if(r.position.y>180||s(i.target.x,i.target.z)>-2)t=4944,n=-296,a=1.08;else{t=i.target.x,n=i.target.z;let e=i.target.x-r.position.x,o=i.target.z-r.position.z;a=Math.atan2(-e,-o),[t,n]=U(t,n)}let l=Math.max(o(t,n),c()+.15);r.position.set(t,l+1.72,n),m=a,h=-.05,I.set(h,m,0,`YXZ`),r.quaternion.setFromEuler(I),p=!0,i.enabled=!1,document.body.classList.add(`walk-mode`),w.classList.add(`active`),w.querySelector(`span`).textContent=`Quitter balade`,T.style.display=`block`,O.style.display=`block`,M=1e9,F(t,n)}function G(){if(!p)return;p=!1,_=!1,E=null,D.style.display=`none`,S.clear(),i.enabled=!0,document.body.classList.remove(`walk-mode`);let e=r.position.x,t=r.position.z,n=Math.max(o(e,t),c());i.target.set(e,n,t),r.position.set(e+Math.sin(m)*48,n+28,t+Math.cos(m)*48),i.update(),w.classList.remove(`active`),w.querySelector(`span`).textContent=`Balade à pied`,T.style.display=`none`,O.style.display=`none`,f&&f()}w.addEventListener(`click`,()=>p?G():W());function K(e){if(!p)return!1;let t=Math.min(e/1e3,.05),n=(S.has(`ShiftLeft`)||S.has(`ShiftRight`)?13.5:5.4)*t;L.set(-Math.sin(m),0,-Math.cos(m)),R.set(Math.cos(m),0,-Math.sin(m)),z.set(0,0,0),(S.has(`KeyW`)||S.has(`ArrowUp`))&&z.add(L),(S.has(`KeyS`)||S.has(`ArrowDown`))&&z.sub(L),(S.has(`KeyD`)||S.has(`ArrowRight`))&&z.add(R),(S.has(`KeyA`)||S.has(`ArrowLeft`))&&z.sub(R);let a=!1;if(z.lengthSq()>0){a=!0,z.normalize().multiplyScalar(n);let e=r.position.x+z.x,i=r.position.z+z.z,o=(e,t)=>s(e,t)<1.8&&!B(e,t);o(e,i)?(r.position.x=e,r.position.z=i):Math.abs(z.x)>1e-4&&o(e,r.position.z)?r.position.x=e:Math.abs(z.z)>1e-4&&o(r.position.x,i)&&(r.position.z=i),g+=t*(S.has(`ShiftLeft`)||S.has(`ShiftRight`)?11.5:7.5)}let u=Math.max(o(r.position.x,r.position.z),c()+.12),d=a?Math.sin(g)*.042:0,f=u+1.72+d;r.position.y+=(f-r.position.y)*Math.min(1,t*14),I.set(h,m,0,`YXZ`),r.quaternion.setFromEuler(I),i.target.set(r.position.x+L.x*26,u,r.position.z+L.z*26),F(r.position.x,r.position.z);let _=null,v=34;for(let e=0;e<l.length;e++){let t=l[e],n=t.x??t.pos?.x??0,i=t.z??t.pos?.z??0,a=Math.hypot(r.position.x-n,r.position.z-i);a<v&&(v=a,_=t)}return _!==E&&(E=_,_?(D.textContent=`À proximité : ${_.label} — ${_.actionLabel||`Ouvrir`} (touche E ou clic)`,D.style.display=`inline-flex`):D.style.display=`none`),!0}return{get active(){return p},enter:W,exit:G,step:K,setPreferredSpawn(e){H=e||null},setUiVisible(e){V=!!e,w.style.display=V?`inline-flex`:`none`,!V&&p&&G()}}}export{r as createWalkMode};