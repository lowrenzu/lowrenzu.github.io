import{gn as e,mt as t,ui as n,yn as r}from"./three-math-BIK3jXBq.js";import{$ as i,Un as a,Ut as o,Z as s,dt as c,en as l,nn as u,un as d,vn as f,yn as p}from"./three-Cb9jm0gg.js";import{r as m,t as h}from"./maquettePerf-B75p0D9k.js";import{r as g}from"./rangeFill-Dub9b6hR.js";import{c as _}from"./loadingWireframe-CNpDM4i4.js";var v=[[0,`#ede0b2`],[.7,`#b5e3cc`],[1.6,`#58c7cb`],[3,`#229ac2`],[5.5,`#126da8`],[9,`#0a4886`],[14,`#062b5f`],[22,`#03122c`]];function y({label:e=`Chargement de la maquette…`,focusBox:t}={}){let n={got:0,total:0,raf:0},r=document.querySelector(`#load-bar > span`),i=document.getElementById(`load-msg`),o=_({focusBox:t}),s=()=>{if(n.raf=0,!n.total)return;let t=Math.min(.99,n.got/n.total);if(o.setProgress(t),r&&(r.style.transform=`scaleX(${t})`),i){let r=e=>(e/1e6).toLocaleString(`fr-FR`,{maximumFractionDigits:1});i.textContent=`${e} ${Math.round(t*100)} % · ${r(n.got)} / ${r(n.total)} Mo`}},c=async e=>{let t=+e.headers.get(`content-length`)||0;n.total+=t;let r=[],i=0;if(e.body){let a=e.body.getReader();for(;;){let{done:e,value:o}=await a.read();if(e)break;r.push(o);let c=i;i+=o.length,n.got+=t?Math.max(0,Math.min(i,t)-Math.min(c,t)):o.length,t||(n.total+=o.length),n.raf||=requestAnimationFrame(s)}}else{let a=new Uint8Array(await e.arrayBuffer());r.push(a),i=a.length,n.got+=t?Math.min(i,t):i,t||(n.total+=i)}let a=new Uint8Array(i),o=0;for(let e of r)a.set(e,o),o+=e.length;return a},l=async e=>{let t=h.test(e)&&typeof DecompressionStream<`u`?await fetch(`${e}.gz`):null;if(t&&t.ok||(t=await fetch(e)),!t.ok)throw Error(`${e} : ${t.status}`);let n=await m(await c(t));return new Response(n)};return{wireLoad:o,loadBar:r,fetchT:l,loadOrtho:e=>l(`/data/${e}.webp`).then(e=>e.blob()).then(e=>createImageBitmap(new Blob([e],{type:`image/webp`}))).then(e=>{let t=new a(e);return t.needsUpdate=!0,t})}}function b({dMax:r=22,stops:i=v,ticks:a=[0,3,6,10,14,22]}={}){let s=document.createElement(`canvas`);s.width=512,s.height=1;let c=s.getContext(`2d`,{willReadFrequently:!0}),l=c.createLinearGradient(0,0,512,0);i.forEach(([e,t])=>l.addColorStop(e/r,t)),c.fillStyle=l,c.fillRect(0,0,512,1);let u=c.getImageData(0,0,512,1).data,d=new o(s);d.colorSpace=n,d.generateMipmaps=!1,d.minFilter=e,d.magFilter=e,d.wrapS=d.wrapT=t,d.userData.shared=!0;let f=e=>{let t=Math.min(511,Math.max(0,Math.round(e/r*511)))*4;return`rgb(${u[t]}, ${u[t+1]}, ${u[t+2]})`},p=document.getElementById(`legend-bar`);p&&(p.style.background=`linear-gradient(90deg, ${i.map(([e,t])=>`${t} ${(e/r*100).toFixed(1)}%`).join(`, `)})`);let m=document.getElementById(`legend-ticks`);return m&&m.replaceChildren(...a.map(e=>{let t=document.createElement(`span`);return t.style.left=`${(e/r*100).toFixed(1)}%`,t.textContent=`${e}`,t})),{DMAX:r,DEPTH_STOPS:i,rampTex:d,depthToHex:f}}function x(e,t){for(let i of e)i.flipY=!1,i.colorSpace=n,i.minFilter=r,i.anisotropy=t,i.userData.shared=!0}function S({scene:e,perim:t,edgeNormals:n,skirtBaseY:r=-42,capLen:a=1,capWid:o=1,capTheta:m=0,capColor:h=`#0e1622`,capPos:_=null,wnu:v,wnv:y,fillWaterTop:b=null,sunDir:x,waterAlpha:S,waterDelta:C,exag:ee,rampTex:te,dMax:ne=22,waterTopOpts:re={},waterWallOpts:ie={}}){let w=t.reduce((e,t)=>e+t.length*2,0),T=new Float32Array(w*3),E=new Float32Array(w*3),D=new Float32Array(w),O=new Float32Array(w),k=[];{let e=0;for(let r=0;r<4;r++){let i=t[r],a=n[r];for(let t=0;t<i.length;t++){let n=e+t*2,r=n+1;E[n*3]=a.x,E[n*3+1]=0,E[n*3+2]=a.z,E[r*3]=a.x,E[r*3+1]=0,E[r*3+2]=a.z,t<i.length-1&&k.push(n,n+2,r,r,n+2,r+2)}e+=i.length*2}}let A=new f;A.setAttribute(`position`,new p(T,3)),A.setAttribute(`normal`,new p(E,3)),A.setAttribute(`aTop`,new p(D,1)),A.setAttribute(`aSd`,new p(O,1)),A.setIndex(k);let j={uBaseY:{value:r}},M=new s({color:`#ffffff`,roughness:.95,metalness:0,side:2});g(M,j);let N=new d(A,M);e.add(N);let P=new c(a,o);P.rotateX(Math.PI/2),m&&P.rotateY(-m);let F=new d(P,new s({color:h,roughness:.96,metalness:.02}));_&&F.position.set(_[0],_[1],_[2]),e.add(F);let I=(v+1)*(y+1),L=new Float32Array(I*3),R=new Float32Array(I),z=new Float32Array(I);b&&b(L,R,z);let B=[];for(let e=0;e<y;e++)for(let t=0;t<v;t++){let n=e*(v+1)+t,r=n+1,i=n+(v+1),a=i+1;B.push(n,i,r,r,i,a)}let V=new f;V.setAttribute(`position`,new p(L,3)),V.setAttribute(`aDepth`,new p(R,1)),V.setAttribute(`aSdf`,new p(z,1)),V.setIndex(B);let{hasNat:H=!1,sdfCut:U=-1.2,depCut:W=.03,freqX:ae=.16,freqZ:oe=.14,freqD:se=.24,speedZ:ce=.9,speedD:le=1.4,normAmp:G=.016,fresnelPow:ue=3,shallowCol:de=`vec3(0.32, 0.82, 0.86)`,deepCol:fe=`vec3(0.06, 0.34, 0.54)`,colDepLo:pe=.25,colDepHi:me=5.5,skyCol:he=`vec3(0.78, 0.94, 1.0)`,shoreSdfHi:ge=2.5,shoreDepHi:_e=.22,alphaBase:ve=.2,alphaDepHi:ye=5.5,alphaFresnel:be=.34,alphaMax:xe=.86}=re,K={uAlpha:{value:S},uWaterDelta:{value:C},uSunDir:{value:x.clone()},uTime:{value:0},...H?{uNat:{value:0}}:{}},Se=new i({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:K,vertexShader:`
      attribute float aDepth;
      attribute float aSdf;
      varying vec3 vW;
      varying float vDepth;
      varying float vSdf;
      void main() {
        vDepth = aDepth; vSdf = aSdf;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vW = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uAlpha, uWaterDelta, uTime${H?`, uNat`:``};
      uniform vec3 uSunDir;
      varying vec3 vW;
      varying float vDepth;
      varying float vSdf;
      void main() {
        float dep = vDepth + uWaterDelta;
        if (vSdf < ${U.toFixed(2)} || dep <= ${W.toFixed(2)} || uAlpha <= 0.01) discard;
        vec3 V = normalize(cameraPosition - vW);
        float r1 = sin(vW.x * ${ae} + uTime * 1.1) * cos(vW.z * ${oe} - uTime * ${ce});
        float r2 = sin((vW.x + vW.z) * ${se} - uTime * ${le});
        vec3 N = normalize(vec3((r1 + r2) * ${G}, 1.0, (r1 - r2) * ${G}));
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), ${ue.toFixed(1)});
        vec3 H = normalize(normalize(uSunDir) + V);
        float spec = pow(max(dot(N, H), 0.0), 96.0) * 0.65;
        vec3 shallowCol = ${de};
        vec3 deepCol = ${fe};
        ${H?`shallowCol = mix(shallowCol, vec3(0.22, 0.46, 0.48), uNat); deepCol = mix(deepCol, vec3(0.05, 0.18, 0.30), uNat);`:``}
        vec3 col = mix(shallowCol, deepCol, smoothstep(${pe.toFixed(2)}, ${me.toFixed(1)}, dep));
        col = mix(col, ${he}, fresnel * 0.55) + vec3(1.0, 0.97, 0.90) * spec;
        float shoreFade = smoothstep(${U.toFixed(2)}, ${ge.toFixed(1)}, vSdf) * smoothstep(${W.toFixed(2)}, ${_e.toFixed(2)}, dep);
        float a = clamp((${ve.toFixed(2)} + 0.42 * smoothstep(0.0, ${ye.toFixed(1)}, dep) + fresnel * ${be.toFixed(2)}) * uAlpha, 0.0, ${xe.toFixed(2)}) * shoreFade;
        ${H?`a *= mix(1.0, 0.35, uNat);`:``}
        gl_FragColor = vec4(col, a);
      }
    `}),q=new d(V,Se);q.renderOrder=2,e.add(q);let Ce=new Float32Array(w*3),J=new Float32Array(w*3),Y=new Float32Array(w*2),we=[];{let e=0;for(let r=0;r<4;r++){let i=t[r],a=n[r];for(let t=0;t<i.length;t++){let n=e+t*2,r=n+1;J[n*3]=a.x,J[n*3+1]=0,J[n*3+2]=a.z,J[r*3]=a.x,J[r*3+1]=0,J[r*3+2]=a.z,Y[n*2]=t/(i.length-1),Y[n*2+1]=1,Y[r*2]=t/(i.length-1),Y[r*2+1]=0,t<i.length-1&&we.push(n,n+2,r,r,n+2,r+2)}e+=i.length*2}}let X=new f;X.setAttribute(`position`,new p(Ce,3)),X.setAttribute(`normal`,new p(J,3)),X.setAttribute(`uv`,new p(Y,2)),X.setIndex(we);let{meniscusCol:Te=`vec3(0.86, 0.97, 1.0)`,alphaBase:Ee=.3,alphaMax:De=.88}=ie,Oe={uAlpha:{value:S},uSunDir:{value:x.clone()},uWaterY:{value:0},uExag:{value:ee},uRamp:{value:te},uDMax:{value:ne}},ke=new i({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:Oe,vertexShader:`
      varying vec3 vW; varying vec3 vN; varying vec2 vUv;
      void main() {
        vUv = uv;
        vN = normalize(mat3(modelMatrix) * normal);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vW = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uAlpha, uWaterY, uExag, uDMax;
      uniform sampler2D uRamp;
      varying vec3 vW; varying vec3 vN; varying vec2 vUv;
      void main() {
        if (uAlpha <= 0.01) discard;
        vec3 V = normalize(cameraPosition - vW);
        vec3 N = gl_FrontFacing ? vN : -vN;
        float fresnel = pow(1.0 - abs(dot(N, V)), 2.2);
        float d = max((uWaterY - vW.y) / max(uExag, 0.1), 0.0);
        vec3 col = pow(texture2D(uRamp, vec2(clamp(d / uDMax, 0.0, 1.0), 0.5)).rgb, vec3(1.0 / 2.2));
        col = mix(col, vec3(0.34, 0.82, 0.90), 0.18);
        float fd = max(fwidth(d), 1e-4);
        float m1 = 1.0 - smoothstep(0.6, 1.6, abs(fract(d + 0.5) - 0.5) / fd);
        float m5 = 1.0 - smoothstep(0.8, 2.0, abs(fract(d / 5.0 + 0.5) - 0.5) * 5.0 / fd);
        float ticks = max(m1 * 0.45, m5 * 0.8) * step(0.4, d) * (1.0 - smoothstep(0.3, 0.7, fd));
        col = mix(col, vec3(0.92, 0.98, 1.0), ticks);
        float meniscus = smoothstep(0.955, 1.0, vUv.y);
        col = mix(col, ${Te}, meniscus * 0.85 + fresnel * 0.35);
        float sideGlow = smoothstep(0.992, 1.0, abs(vUv.x * 2.0 - 1.0)) * 0.35;
        col += vec3(0.45, 0.82, 0.98) * sideGlow;
        float a = clamp((${Ee.toFixed(2)} + 0.34 * fresnel + meniscus * 0.32 + sideGlow + ticks * 0.35) * uAlpha, 0.0, ${De.toFixed(2)});
        gl_FragColor = vec4(col, a);
      }
    `}),Z=new d(X,ke);Z.renderOrder=3,e.add(Z);let Ae=new Float32Array(72),Q=new f;Q.setAttribute(`position`,new p(Ae,3));let $=new l(Q,new u({color:`#7dd3fc`,transparent:!0,opacity:.28}));return $.renderOrder=4,e.add($),{skirtGeo:A,skirtPos:T,skirtTop:D,skirtSd:O,skirtU:j,skirtMat:M,skirtMesh:N,capGeo:P,capMesh:F,waterTopGeo:V,wtPos:L,wtDep:R,wtSdf:z,waterTopU:K,waterTopMat:Se,waterTopMesh:q,waterWallGeo:X,wWallPos:Ce,waterWallU:Oe,waterWallMat:ke,waterWallMesh:Z,frameGeo:Q,framePts:Ae,frameLines:$}}function C({perim:e,terrainGeo:t,tPos:n,tSdf:r,waterTopMesh:i,waterWallGeo:a,waterWallU:o,waterTopU:s,bedU:c,getExag:l,landScale:u,eps:d=.03}){return f=>{let p=l(),m=f>=0?f*u(p):f*p;i.position.y=m,o.uWaterY.value=m,c.uWaterDelta.value=f,s.uWaterDelta.value=f;let h=t.attributes.position,g=a.attributes.position,_=0;for(let t=0;t<4;t++){let i=e[t];for(let e=0;e<i.length;e++){let t=i[e],a=n[t*3],o=h.getY(t),s=n[t*3+2],c=_+e*2,l=c+1,u=r[t]>-1&&o<m-d;g.setXYZ(c,a,u?m:o,s),g.setXYZ(l,a,o,s)}_+=i.length*2}g.needsUpdate=!0}}export{C as a,y as i,b as n,S as r,x as t};