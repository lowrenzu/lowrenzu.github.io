import{D as e,j as t,x as n}from"./three-math-B6IS4Y1A.js";function r({camera:r,controls:i,domElement:a,sampleSurfaceYAt:o,sampleSdfAt:s,getWaterY:c,portals:l=[],buildingColliders:u=[],buildingCollision:d=null,worldBounds:f=null,onEnter:p,onExit:m}){let h=!1,g=0,_=-.04,v=0,y=!1,b=0,x=0,S=new e,C=new e,w=new Set,T=document.createElement(`style`);T.textContent=`
    body:is(.intro, .tour-on) :is(#walk-btn, #walk-hint, #walk-minimap, #walk-portal-prompt) {
      display: none !important;
    }
    #walk-btn {
      position: fixed; bottom: 84px; left: 20px; z-index: 25;
      display: none; align-items: center; gap: 7px;
      height: 34px; padding: 0 12px; border-radius: 8px; cursor: pointer;
      font: 300 12px/1 "IBM Plex Sans Variable", "IBM Plex Sans", system-ui, sans-serif;
      color: rgba(236, 242, 249, 0.88); background: rgba(11, 16, 24, 0.72);
      border: 1px solid rgba(255, 255, 255, 0.15);
      backdrop-filter: saturate(160%) blur(18px); -webkit-backdrop-filter: saturate(160%) blur(18px);
      box-shadow: 0 18px 40px -20px rgba(0, 0, 0, 0.75);
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s, background 0.25s, color 0.25s;
    }
    #walk-btn:hover:not(.active) { border-color: rgba(125, 196, 242, 0.5); background: rgba(125, 196, 242, 0.14); color: #fff; transform: translateY(-1px); }
    #walk-btn.active {
      background: linear-gradient(180deg, rgba(125, 196, 242, 0.26), rgba(125, 196, 242, 0.12)), rgba(14, 22, 34, 0.86) !important;
      border-color: rgba(125, 196, 242, 0.56) !important;
      color: #f5f9ff !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 8px 20px -10px rgba(125, 196, 242, 0.62) !important;
    }
    #walk-hint {
      position: fixed; bottom: 86px; left: 164px; z-index: 25;
      padding: 7px 12px; border-radius: 8px; font: 300 11px/1.2 "IBM Plex Sans Variable", "IBM Plex Sans", system-ui, sans-serif;
      color: rgba(226, 233, 242, 0.72); background: rgba(11, 16, 24, 0.76);
      border: 1px solid rgba(255, 255, 255, 0.08); backdrop-filter: saturate(160%) blur(16px); -webkit-backdrop-filter: saturate(160%) blur(16px);
      display: none; pointer-events: none; white-space: nowrap;
    }
    #walk-portal-prompt {
      position: fixed; bottom: 96px; left: 50%; transform: translateX(-50%); z-index: 27;
      height: 38px; padding: 0 16px; border-radius: 8px; cursor: pointer;
      font: 400 12.5px/1 "IBM Plex Sans Variable", "IBM Plex Sans", system-ui, sans-serif;
      color: #f5f9ff;
      background: linear-gradient(135deg, rgba(125, 196, 242, 0.34), rgba(14, 24, 38, 0.90));
      border: 1px solid rgba(125, 196, 242, 0.58);
      backdrop-filter: saturate(160%) blur(18px); -webkit-backdrop-filter: saturate(160%) blur(18px);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 16px 36px -14px rgba(0, 0, 0, 0.8);
      display: none; align-items: center; gap: 8px; white-space: nowrap;
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), background 0.25s, border-color 0.25s;
    }
    #walk-portal-prompt:hover {
      background: linear-gradient(135deg, rgba(125, 196, 242, 0.48), rgba(18, 32, 50, 0.94));
      border-color: rgba(159, 210, 245, 0.85);
      transform: translateX(-50%) translateY(-1px);
    }
    #walk-minimap {
      position: fixed; bottom: 54px; right: 18px; z-index: 26;
      width: 136px; height: 136px; border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      box-shadow: 0 24px 60px -24px rgba(0, 0, 0, 0.8);
      display: none; pointer-events: none; overflow: hidden;
      background: #05080d;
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
  `,document.head.appendChild(T);let E=document.createElement(`button`);E.id=`walk-btn`,E.type=`button`,E.innerHTML=`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2"/><path d="M9 20l2-6 3 2v4"/><path d="M13 10l-3 1-2 4"/><path d="M13 10l3 2 2-1"/></svg><span>Balade à pied</span>`,document.body.appendChild(E);let D=document.createElement(`div`);D.id=`walk-hint`,D.textContent=`ZQSD / Flèches : marcher · Shift : courir · Clic-glissé : regarder · E : ouvrir portail · Échap : quitter`,document.body.appendChild(D);let O=null,k=document.createElement(`button`);k.id=`walk-portal-prompt`,k.type=`button`,k.addEventListener(`click`,()=>{O?.href&&window.open(O.href,`_blank`,`noopener`)}),document.body.appendChild(k);let A=document.createElement(`canvas`);A.id=`walk-minimap`,A.width=A.height=132,document.body.appendChild(A);let j=A.getContext(`2d`),M=document.createElement(`canvas`);M.width=M.height=132;let N=M.getContext(`2d`),P=1e9,F=1e9;function I(e,t){let n=N.createImageData(132,132),r=n.data;for(let n=0;n<132;n++){let i=(n-66)/66*140;for(let a=0;a<132;a++){let o=(a-66)/66*140,c=(n*132+a)*4,l=s(e+o,t+i),u,d,f;if(l>2.2){let e=Math.min(1,l/45);u=Math.round(48*(1-e)+16*e),d=Math.round(168*(1-e)+92*e),f=Math.round(186*(1-e)+134*e)}else l>-1.5?(u=216,d=210,f=182):l>-22?(u=228,d=212,f=166):(u=74,d=114,f=62);r[c]=u,r[c+1]=d,r[c+2]=f,r[c+3]=255}}N.putImageData(n,0,0),P=e,F=t}function L(e,t){Math.hypot(e-P,t-F)>8&&I(e,t);let n=(e-P)/140*66,r=(t-F)/140*66;j.clearRect(0,0,132,132),j.drawImage(M,-n,-r);let i=-g-Math.PI*.5;j.save(),j.translate(66,66),j.rotate(i);let a=j.createRadialGradient(0,0,4,0,0,38);a.addColorStop(0,`rgba(255, 255, 255, 0.42)`),a.addColorStop(1,`rgba(255, 255, 255, 0.0)`),j.fillStyle=a,j.beginPath(),j.moveTo(0,0),j.arc(0,0,38,-.45,.45),j.closePath(),j.fill(),j.fillStyle=`#fb923c`,j.strokeStyle=`#ffffff`,j.lineWidth=1.6,j.beginPath(),j.moveTo(9,0),j.lineTo(-6,-5.5),j.lineTo(-3.5,0),j.lineTo(-6,5.5),j.closePath(),j.fill(),j.stroke(),j.restore(),j.fillStyle=`rgba(9, 20, 32, 0.78)`,j.beginPath(),j.arc(66,12,8.5,0,Math.PI*2),j.fill(),j.fillStyle=`#f8fafc`,j.font=`300 9.5px "Geist Mono Variable", monospace`,j.textAlign=`center`,j.textBaseline=`middle`,j.fillText(`N`,66,12.5)}a.addEventListener(`pointerdown`,e=>{h&&e.button===0&&(y=!0,b=e.clientX,x=e.clientY)}),window.addEventListener(`pointermove`,e=>{if(!h||!y)return;let n=e.clientX-b,r=e.clientY-x;b=e.clientX,x=e.clientY,g-=n*.0042,_=t.clamp(_-r*.0036,-1.05,1.05)}),window.addEventListener(`pointerup`,()=>{y=!1}),window.addEventListener(`keydown`,e=>{h&&(e.code===`Escape`?q():(!e.target||e.target.tagName!==`INPUT`&&e.target.tagName!==`TEXTAREA`)&&(e.code===`KeyE`&&O?.href?(e.preventDefault(),window.open(O.href,`_blank`,`noopener`)):(w.add(e.code),[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`].includes(e.code)&&e.preventDefault())))},!0),window.addEventListener(`keyup`,e=>w.delete(e.code));let R=new n(0,0,0,`YXZ`),z=new e,B=new e,V=new e;function H(e,t){if(d)return d(e,t,.45);for(let n=0;n<u.length;n++){let r=u[n],i=e-r.cx,a=t-r.cz;if(i*i+a*a>r.rMaxSq)continue;let o=r.pts,s=o.length>>1;if(s<3)continue;let c=!1;for(let n=0,r=s-1;n<s;r=n++){let i=o[2*n],a=o[2*n+1],s=o[2*r],l=o[2*r+1];a>t!=l>t&&e<(s-i)*(t-a)/(l-a+1e-12)+i&&(c=!c);let u=s-i,d=l-a,f=u*u+d*d;if(f>1e-6){let n=Math.max(0,Math.min(1,((e-i)*u+(t-a)*d)/f)),r=i+u*n-e,o=a+d*n-t;if(r*r+o*o<.17639999999999997)return!0}}if(c)return!0}return!1}let U=!1,W=null;function G(e,t){if(!H(e,t)&&s(e,t)<-1.5)return[e,t];for(let n=2;n<=20;n+=2)for(let r=0;r<12;r++){let i=r/12*Math.PI*2,a=e+Math.cos(i)*n,o=t+Math.sin(i)*n;if(!H(a,o)&&s(a,o)<-1.5)return[a,o]}return[e,t]}function K(e=null){if(h){if(e){let t=Math.max(o(e.x,e.z),c()+.15);r.position.set(e.x,t+1.72,e.z),g=e.yaw??g,_=-.05,R.set(_,g,0,`YXZ`),r.quaternion.setFromEuler(R),P=1e9,L(e.x,e.z)}return}p&&p(),S.copy(r.position),C.copy(i.target);let t,n,a;if(e)t=e.x,n=e.z,a=e.yaw??1.15;else if(W&&(r.position.y>180||Math.hypot(i.target.x-W.x,i.target.z-W.z)<165))t=W.x,n=W.z,a=W.yaw??1.08;else if(r.position.y>180||s(i.target.x,i.target.z)>-2)t=4944,n=-296,a=1.08;else{t=i.target.x,n=i.target.z;let e=i.target.x-r.position.x,o=i.target.z-r.position.z;a=Math.atan2(-e,-o),[t,n]=G(t,n)}let l=Math.max(o(t,n),c()+.15);r.position.set(t,l+1.72,n),g=a,_=-.05,R.set(_,g,0,`YXZ`),r.quaternion.setFromEuler(R),h=!0,i.enabled=!1,document.body.classList.add(`walk-mode`),E.classList.add(`active`),E.querySelector(`span`).textContent=`Quitter balade`,D.style.display=`block`,A.style.display=`block`,P=1e9,L(t,n)}function q(){if(!h)return;h=!1,y=!1,O=null,k.style.display=`none`,w.clear(),i.enabled=!0,document.body.classList.remove(`walk-mode`);let e=r.position.x,t=r.position.z,n=Math.max(o(e,t),c());i.target.set(e,n,t),r.position.set(e+Math.sin(g)*48,n+28,t+Math.cos(g)*48),i.update(),E.classList.remove(`active`),E.querySelector(`span`).textContent=`Balade à pied`,D.style.display=`none`,A.style.display=`none`,m&&m()}E.addEventListener(`click`,()=>h?q():K());function J(e){if(!h)return!1;let t=Math.min(e/1e3,.05),n=(w.has(`ShiftLeft`)||w.has(`ShiftRight`)?13.5:5.4)*t;z.set(-Math.sin(g),0,-Math.cos(g)),B.set(Math.cos(g),0,-Math.sin(g)),V.set(0,0,0),(w.has(`KeyW`)||w.has(`ArrowUp`))&&V.add(z),(w.has(`KeyS`)||w.has(`ArrowDown`))&&V.sub(z),(w.has(`KeyD`)||w.has(`ArrowRight`))&&V.add(B),(w.has(`KeyA`)||w.has(`ArrowLeft`))&&V.sub(B);let a=!1;if(V.lengthSq()>0){a=!0,V.normalize().multiplyScalar(n);let e=r.position.x+V.x,i=r.position.z+V.z,o=(e,t)=>(!f||e>=f.x0&&e<=f.x1&&t>=f.z0&&t<=f.z1)&&s(e,t)<1.8&&!H(e,t);o(e,i)?(r.position.x=e,r.position.z=i):Math.abs(V.x)>1e-4&&o(e,r.position.z)?r.position.x=e:Math.abs(V.z)>1e-4&&o(r.position.x,i)&&(r.position.z=i),v+=t*(w.has(`ShiftLeft`)||w.has(`ShiftRight`)?11.5:7.5)}let u=Math.max(o(r.position.x,r.position.z),c()+.12),d=a?Math.sin(v)*.042:0,p=u+1.72+d;r.position.y+=(p-r.position.y)*Math.min(1,t*14),R.set(_,g,0,`YXZ`),r.quaternion.setFromEuler(R),i.target.set(r.position.x+z.x*26,u,r.position.z+z.z*26),L(r.position.x,r.position.z);let m=null,y=34;for(let e=0;e<l.length;e++){let t=l[e],n=t.x??t.pos?.x??0,i=t.z??t.pos?.z??0,a=Math.hypot(r.position.x-n,r.position.z-i);a<y&&(y=a,m=t)}return m!==O&&(O=m,m?(k.textContent=`À proximité : ${m.label} — ${m.actionLabel||`Ouvrir`} (touche E ou clic)`,k.style.display=`inline-flex`):k.style.display=`none`),!0}return{get active(){return h},enter:K,exit:q,step:J,setPreferredSpawn(e){W=e||null},setUiVisible(e){U=!!e,E.style.display=U?`inline-flex`:`none`,!U&&h&&q()}}}export{r as createWalkMode};