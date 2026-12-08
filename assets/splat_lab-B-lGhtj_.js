import"./siteNav-Bt19URLQ.js";import{D as e,It as t,S as n,j as r,k as i,v as a}from"./three-math-B6IS4Y1A.js";import{Fn as o,I as s,Ln as c,N as l,Nn as u,T as d,Vt as f,cn as p,et as m,k as h,mt as g,nt as _,pn as v,r as y,x as b,zt as x}from"./three-DxSktQ2r.js";import{i as S,l as ee,m as te}from"./three-leaf-C-uqBE-g.js";import{v as ne}from"./three-addons-D08vpAXJ.js";import{o as re}from"./landmarks-Co7W4aAH.js";var C=.28209479177387814;function ie(e){let t=Math.floor(e.byteLength/32),n=new Float32Array(e,0,t*8),r=new Uint8Array(e,0,t*32),i=new Float32Array(t*3),a=new Float32Array(t*3),o=new Float32Array(t*4),s=new Float32Array(t*4),c=[1/0,1/0,1/0],l=[-1/0,-1/0,-1/0];for(let e=0;e<t;e++){let t=e*8,u=e*32,d=n[t],f=-n[t+1],p=-n[t+2];i[e*3]=d,i[e*3+1]=f,i[e*3+2]=p,Number.isFinite(d)&&Number.isFinite(f)&&Number.isFinite(p)&&(d<c[0]&&(c[0]=d),f<c[1]&&(c[1]=f),p<c[2]&&(c[2]=p),d>l[0]&&(l[0]=d),f>l[1]&&(l[1]=f),p>l[2]&&(l[2]=p)),a[e*3]=Math.max(1e-4,Math.min(20,n[t+3])),a[e*3+1]=Math.max(1e-4,Math.min(20,n[t+4])),a[e*3+2]=Math.max(1e-4,Math.min(20,n[t+5])),s[e*4]=r[u+24]/255,s[e*4+1]=r[u+25]/255,s[e*4+2]=r[u+26]/255,s[e*4+3]=r[u+27]/255;let m=(r[u+28]-128)/128,h=(r[u+29]-128)/128,g=(r[u+30]-128)/128,_=(r[u+31]-128)/128,v=Math.hypot(m,h,g,_)||1;o[e*4]=m/v,o[e*4+1]=h/v,o[e*4+2]=-g/v,o[e*4+3]=-_/v}return{count:t,positions:i,scales:a,rotations:o,colors:s,min:c,max:l}}function ae(e){let t=new Uint8Array(e),n=new TextDecoder().decode(t.subarray(0,Math.min(8192,t.length))),r=n.indexOf(`end_header
`);if(r<0)throw Error(`En-tête PLY introuvable.`);let i=n.slice(0,r),a=r+11,o=0,s=[],c=!1,l={float:4,float32:4,double:8,uchar:1,uint8:1,int:4,uint:4,short:2,ushort:2};for(let e of i.split(/\r?\n/)){let t=e.trim();if(t.startsWith(`element vertex`))o=parseInt(t.split(/\s+/)[2],10),c=!0;else if(t.startsWith(`element `))c=!1;else if(c&&t.startsWith(`property `)){let[,e,n]=t.split(/\s+/);s.push({type:e,name:n,size:l[e]??4})}}if(!o)throw Error(`Aucun sommet dans le fichier PLY.`);let u=0,d={};for(let e of s)d[e.name]={offset:u,type:e.type},u+=e.size;let f=new DataView(e,a),p=(e,t,n=0)=>{let r=d[t];return r?r.type===`uchar`||r.type===`uint8`?f.getUint8(e+r.offset):r.type===`double`?f.getFloat64(e+r.offset,!0):f.getFloat32(e+r.offset,!0):n},m=new Float32Array(o*3),h=new Float32Array(o*3),g=new Float32Array(o*4),_=new Float32Array(o*4),v=[1/0,1/0,1/0],y=[-1/0,-1/0,-1/0],b=!!d.f_dc_0;for(let e=0;e<o;e++){let t=e*u,n=p(t,`x`),r=-p(t,`y`),i=-p(t,`z`);m[e*3]=n,m[e*3+1]=r,m[e*3+2]=i,n<v[0]&&(v[0]=n),r<v[1]&&(v[1]=r),i<v[2]&&(v[2]=i),n>y[0]&&(y[0]=n),r>y[1]&&(y[1]=r),i>y[2]&&(y[2]=i),h[e*3]=Math.min(20,Math.exp(p(t,`scale_0`,-4))),h[e*3+1]=Math.min(20,Math.exp(p(t,`scale_1`,-4))),h[e*3+2]=Math.min(20,Math.exp(p(t,`scale_2`,-4))),b?(_[e*4]=Math.min(1,Math.max(0,.5+C*p(t,`f_dc_0`))),_[e*4+1]=Math.min(1,Math.max(0,.5+C*p(t,`f_dc_1`))),_[e*4+2]=Math.min(1,Math.max(0,.5+C*p(t,`f_dc_2`)))):(_[e*4]=p(t,`red`,200)/255,_[e*4+1]=p(t,`green`,200)/255,_[e*4+2]=p(t,`blue`,200)/255);let a=p(t,`opacity`,2);_[e*4+3]=1/(1+Math.exp(-a));let o=p(t,`rot_0`,1),s=p(t,`rot_1`,0),c=p(t,`rot_2`,0),l=p(t,`rot_3`,0),d=Math.hypot(o,s,c,l)||1;g[e*4]=o/d,g[e*4+1]=s/d,g[e*4+2]=-c/d,g[e*4+3]=-l/d}return{count:o,positions:m,scales:h,rotations:g,colors:_,min:v,max:y}}var oe=`
precision highp float;

attribute vec3 aSplatPos;
attribute vec3 aSplatScale;
attribute vec4 aSplatRot;
attribute vec4 aSplatColor;

uniform vec2 uViewport;
uniform vec2 uFocal;
uniform float uSplatScale;

varying vec4 vColor;
varying vec2 vQuad;

mat3 quatToMat3(vec4 q) {
  float w = q.x, x = q.y, y = q.z, z = q.w;
  return mat3(
    1.0 - 2.0*(y*y + z*z), 2.0*(x*y + w*z),       2.0*(x*z - w*y),
    2.0*(x*y - w*z),       1.0 - 2.0*(x*x + z*z), 2.0*(y*z + w*x),
    2.0*(x*z + w*y),       2.0*(y*z - w*x),       1.0 - 2.0*(x*x + y*y)
  );
}

void main() {
  vec4 viewPos = modelViewMatrix * vec4(aSplatPos, 1.0);
  if (viewPos.z > -0.15) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
    vColor = vec4(0.0);
    vQuad = vec2(0.0);
    return;
  }

  vec4 clipCenter = projectionMatrix * viewPos;
  vec3 ndcCenter = clipCenter.xyz / clipCenter.w;
  if (abs(ndcCenter.x) > 1.35 || abs(ndcCenter.y) > 1.35) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
    vColor = vec4(0.0);
    vQuad = vec2(0.0);
    return;
  }

  mat3 R = quatToMat3(aSplatRot);
  vec3 sc = aSplatScale * uSplatScale;
  mat3 S = mat3(sc.x, 0.0, 0.0, 0.0, sc.y, 0.0, 0.0, 0.0, sc.z);
  mat3 M = mat3(modelViewMatrix) * R * S;
  mat3 cov3d = M * transpose(M);

  float z = -viewPos.z;
  float tx = clamp(viewPos.x / z, -1.3, 1.3) * z;
  float ty = clamp(viewPos.y / z, -1.3, 1.3) * z;

  mat3 J = mat3(
    uFocal.x / z, 0.0, -(uFocal.x * tx) / (z * z),
    0.0, uFocal.y / z, -(uFocal.y * ty) / (z * z),
    0.0, 0.0, 0.0
  );
  mat3 cov2d = J * cov3d * transpose(J);

  float a = cov2d[0][0] + 0.3;
  float b = cov2d[0][1];
  float c = cov2d[1][1] + 0.3;

  float mid = 0.5 * (a + c);
  float det = max(0.0, a * c - b * b);
  float root = sqrt(max(0.01, mid * mid - det));
  float lambda1 = mid + root;
  float lambda2 = max(0.1, mid - root);

  vec2 diagVec = normalize(vec2(b, lambda1 - a) + vec2(1e-6, 0.0));
  vec2 majorAxis = min(sqrt(2.0 * lambda1), 240.0) * diagVec;
  vec2 minorAxis = min(sqrt(2.0 * lambda2), 240.0) * vec2(diagVec.y, -diagVec.x);

  vec2 quad = position.xy;
  vec2 offsetPx = quad.x * majorAxis + quad.y * minorAxis;
  vec2 offsetNdc = (offsetPx / uViewport) * 2.0;

  gl_Position = vec4(ndcCenter.xy + offsetNdc, ndcCenter.z, 1.0);
  vColor = aSplatColor;
  vQuad = quad * 2.0;
}
`,se=`
precision highp float;
varying vec4 vColor;
varying vec2 vQuad;

void main() {
  float r2 = dot(vQuad, vQuad);
  if (r2 > 4.0) discard;
  float alpha = exp(-0.5 * r2) * vColor.a;
  if (alpha < 0.012) discard;
  gl_FragColor = vec4(vColor.rgb * alpha, alpha);
}
`,ce=class extends v{constructor(n){let r=new g(2,2),a=new d;a.index=r.index,a.attributes.position=r.attributes.position,a.instanceCount=n.count,r.dispose();let o=new p(new Float32Array(n.positions),3),s=new p(new Float32Array(n.scales),3),c=new p(new Float32Array(n.rotations),4),l=new p(new Float32Array(n.colors),4);o.setUsage(t),s.setUsage(t),c.setUsage(t),l.setUsage(t),a.setAttribute(`aSplatPos`,o),a.setAttribute(`aSplatScale`,s),a.setAttribute(`aSplatRot`,c),a.setAttribute(`aSplatColor`,l);let u=new _({vertexShader:oe,fragmentShader:se,uniforms:{uViewport:{value:new i(1280,720)},uFocal:{value:new i(800,800)},uSplatScale:{value:1}},transparent:!0,depthTest:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205});super(a,u),this.frustumCulled=!1,this.renderOrder=2,this._src=n,this._count=n.count,this._depths=new Float32Array(n.count),this._order=new Uint32Array(n.count),this._buckets=new Uint32Array(65536),this._lastViewDir=new e(99,99,99),this._lastCamPos=new e(99,99,99);let f=(n.min[0]+n.max[0])*.5,m=(n.min[2]+n.max[2])*.5,h=n.min[1];this.position.set(-f,-h,-m)}get splatCount(){return this._count}update(t,n){let a=n.getSize(new i),o=n.getPixelRatio(),s=a.x*o,c=a.y*o;this.material.uniforms.uViewport.value.set(s,c);let l=c/(2*Math.tan(r.degToRad(t.fov*.5)));this.material.uniforms.uFocal.value.set(l,l);let u=new e;t.getWorldDirection(u),u.distanceToSquared(this._lastViewDir)<1e-4&&t.position.distanceToSquared(this._lastCamPos)<1e-4||(this._lastViewDir.copy(u),this._lastCamPos.copy(t.position),this._sortFrontToBack(t))}_sortFrontToBack(e){let t=this._count;if(!t)return;let r=new n().multiplyMatrices(e.matrixWorldInverse,this.matrixWorld).elements,i=r[2],a=r[6],o=r[10],s=r[14],c=this._src.positions,l=this._depths,u=1/0,d=-1/0;for(let e=0;e<t;e++){let t=e*3,n=-(i*c[t]+a*c[t+1]+o*c[t+2]+s);l[e]=n,n<u&&(u=n),n>d&&(d=n)}let f=65535/Math.max(1e-5,d-u),p=this._buckets;p.fill(0);for(let e=0;e<t;e++){let t=Math.min(65535,Math.max(0,(l[e]-u)*f|0));p[t]++}let m=0;for(let e=0;e<65536;e++){let t=p[e];p[e]=m,m+=t}let h=this._order;for(let e=0;e<t;e++){let n=Math.min(65535,Math.max(0,(l[e]-u)*f|0));h[t-1-p[n]++]=e}let g=this.geometry.attributes.aSplatPos.array,_=this.geometry.attributes.aSplatScale.array,v=this.geometry.attributes.aSplatRot.array,y=this.geometry.attributes.aSplatColor.array,{scales:b,rotations:x,colors:S}=this._src;for(let e=0;e<t;e++){let t=h[e],n=e*3,r=t*3,i=e*4,a=t*4;g[n]=c[r],g[n+1]=c[r+1],g[n+2]=c[r+2],_[n]=b[r],_[n+1]=b[r+1],_[n+2]=b[r+2],v[i]=x[a],v[i+1]=x[a+1],v[i+2]=x[a+2],v[i+3]=x[a+3],y[i]=S[a],y[i+1]=S[a+1],y[i+2]=S[a+2],y[i+3]=S[a+3]}this.geometry.attributes.aSplatPos.needsUpdate=!0,this.geometry.attributes.aSplatScale.needsUpdate=!0,this.geometry.attributes.aSplatRot.needsUpdate=!0,this.geometry.attributes.aSplatColor.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}},w={"dutch_cyclist_anim.glb":`Cycliste adulte (animé)`,"kid_cyclist_anim.glb":`Cycliste enfant (animé)`,"pedestrian_walk_anim.glb":`Piéton marche (animé)`,"stroller_walk_anim.glb":`Piéton poussette (animé)`,"dutch_cycle.glb":`Vélo hollandais`,"cargo_bike.glb":`Vélo cargo`,"bench.glb":`Banc public`,"bin.glb":`Corbeille urbaine`,"bollard.glb":`Potelet de voirie`,"food_trailer.glb":`Remorque food-truck`},le=document.getElementById(`lab-canvas`),T=new y({canvas:le,antialias:!0,powerPreference:`high-performance`});T.setPixelRatio(Math.min(window.devicePixelRatio,2)),T.setSize(window.innerWidth,window.innerHeight),T.setClearColor(395792,1),T.toneMapping=4,T.toneMappingExposure=1.1;var E=new u;E.fog=new o(395792,.018);var D=new l(45,window.innerWidth/window.innerHeight,.05,200);D.position.set(3.2,2.2,4.2);var O=new ne(D,T.domElement);O.enableDamping=!0,O.dampingFactor=.06,O.zoomToCursor=!0,O.target.set(0,.9,0);var ue=new s(14281983,1712688,1.35);E.add(ue);var de=new h(16774368,2.2);de.position.set(6,10,7),E.add(de);var fe=new h(8242418,.85);fe.position.set(-6,5,-6),E.add(fe);var pe=new x(14,64),me=new m({color:791067,roughness:.92,metalness:.04}),k=new v(pe,me);k.rotation.x=-Math.PI/2,E.add(k);var he=new ee(16,32,2504783,1318443);he.position.y=.002,E.add(he);var ge=re(),A=new c;E.add(A);var j=null,M=null,N=null,P=null,F=[],I=!(window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1),_e=!1,L=`dutch_cyclist_anim.glb`,R=document.getElementById(`asset-list`),ve=document.getElementById(`lab-metrics`),ye=document.getElementById(`lab-status`),z=document.getElementById(`splat-scale`),be=document.getElementById(`splat-scale-val`),B=document.getElementById(`toggle-occluder`),xe=document.getElementById(`toggle-bounds`),V=document.getElementById(`toggle-anim`),H=document.getElementById(`btn-combo`),Se=document.getElementById(`splat-file-input`),U=document.getElementById(`splat-dropzone`),W=[...document.querySelectorAll(`[data-tab]`)],Ce=[...document.querySelectorAll(`[data-panel]`)];function G(e){ye&&(ye.textContent=e)}function K(e){ve&&(ve.innerHTML=e.map(([e,t])=>`<div class="m-row"><span>${e}</span><strong>${t}</strong></div>`).join(``))}function q(){for(F.length=0,P&&=(E.remove(P),P.geometry?.dispose(),P.material?.dispose(),null),M&&=(A.remove(M),M.dispose(),null),N&&=(A.remove(N),N.geometry.dispose(),N.material.dispose(),null);A.children.length>0;){let e=A.children[0];A.remove(e),e.traverse(e=>{e.isMesh&&(e.geometry?.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>e?.dispose()))})}}function we(t,n=1.65){let r=new a().setFromObject(t);if(r.isEmpty())return;let i=r.getSize(new e),o=r.getCenter(new e),s=Math.max(.5,i.length()*.5);O.target.copy(o),D.position.set(o.x+s*n,o.y+s*.72,o.z+s*n),O.update()}function J(){if(P&&=(E.remove(P),P.geometry?.dispose(),P.material?.dispose(),null),!_e||A.children.length===0)return;let e=new a().setFromObject(A);e.isEmpty()||(P=new S(e,8242418),E.add(P))}async function Y(e){L=e,q(),G(`Chargement de ${e}…`);for(let t of R.querySelectorAll(`.asset-btn`))t.classList.toggle(`active`,t.dataset.file===e);H?.classList.remove(`active`);try{let t=await ge.loadAsync(`/props_v2/3dstreet/${e}`),n=t.scene;if(A.add(n),t.animations?.length){let e=new te(n);t.animations.forEach(t=>e.clipAction(t).play()),F.push(e)}we(n,1.75),J();let r=j?.models?.[e];K([[`Fichier`,e],[`Poids Draco`,r?`${r.kb} Ko`:`—`],[`Dimensions`,r?`${r.size[0]} × ${r.size[1]} × ${r.size[2]} m`:`—`],[`Triangles`,r?r.triangles.toLocaleString(`fr-FR`):`—`],[`Animations`,t.animations?.length?`${t.animations.length} piste`:`statique`],[`Sol (groundY)`,r?`${r.groundY} m`:`0 m`]]),G(w[e]||e)}catch(e){console.error(e),G(`Erreur : ${e.message}`)}}async function Te(){q(),G(`Assemblage de la scène piste cyclable…`);for(let e of R.querySelectorAll(`.asset-btn`))e.classList.remove(`active`);H?.classList.add(`active`);let e=[{file:`food_trailer.glb`,pos:[-3.2,0,-2.6],rotY:.25},{file:`bench.glb`,pos:[2.2,0,-2],rotY:-.3},{file:`bin.glb`,pos:[3.4,0,-1.7],rotY:0},{file:`bollard.glb`,pos:[-.8,0,1.8],rotY:0},{file:`bollard.glb`,pos:[1.4,0,1.8],rotY:0},{file:`dutch_cyclist_anim.glb`,pos:[-.4,0,.2],rotY:Math.PI*.5},{file:`kid_cyclist_anim.glb`,pos:[-2.1,0,.5],rotY:Math.PI*.5},{file:`stroller_walk_anim.glb`,pos:[1.5,0,-.3],rotY:-Math.PI*.35},{file:`cargo_bike.glb`,pos:[3.2,0,.4],rotY:-.8}],t=0,n=0;await Promise.all(e.map(async e=>{let r=await ge.loadAsync(`/props_v2/3dstreet/${e.file}`);if(r.scene.position.set(...e.pos),r.scene.rotation.y=e.rotY,A.add(r.scene),r.animations?.length){let e=new te(r.scene);r.animations.forEach(t=>e.clipAction(t).play()),F.push(e)}let i=j?.models?.[e.file];i&&(t+=i.triangles,n+=i.kb)})),O.target.set(0,1.1,-.4),D.position.set(5.8,3.8,6.8),O.update(),J(),K([[`Instances`,`${e.length} props 3DStreet`],[`Poids total`,`${n.toFixed(0)} Ko`],[`Triangles`,t.toLocaleString(`fr-FR`)],[`Mixers actifs`,`${F.length} animés`],[`Licence`,`CC BY-NC-SA 4.0`]]),G(`Scène combinée — bord de piste cyclable`)}function Ee(e,t,n){q(),M=new ce(e),M.material.uniforms.uSplatScale.value=parseFloat(z.value||`1`),A.add(M);let r=new f(.45,.45,.45),i=new m({color:3900150,roughness:.35,metalness:.25});N=new v(r,i),N.position.set(.35,.225,.35),N.visible=B.checked,A.add(N);let a=e.max[0]-e.min[0],o=e.max[1]-e.min[1],s=e.max[2]-e.min[2],c=Math.max(1.2,Math.hypot(a,o,s)*.42);O.target.set(0,Math.min(o*.5,2.2),0),D.position.set(c*.9,Math.min(o*.6,2.4),c*1.15),O.update(),K([[`Fichier`,t],[`Splats`,e.count.toLocaleString(`fr-FR`)],[`Poids`,`${(n/1024).toFixed(1)} Ko`],[`Emprise`,`${a.toFixed(2)} × ${o.toFixed(2)} × ${s.toFixed(2)} m`],[`Tri`,`Back-to-front O(N)`],[`Compositing`,`depthTest actif`]]),G(`Gaussian Splat — ${t}`)}async function De(){G(`Chargement de gs_stop_sign.splat…`);try{let e=await fetch(`/splats/gs_stop_sign.splat`);if(!e.ok)throw Error(`HTTP ${e.status}`);let t=await e.arrayBuffer();Ee(ie(t),`gs_stop_sign.splat (MIT)`,t.byteLength)}catch(e){console.error(e),G(`Erreur splat (${e.message}) — déposez un fichier .splat ou .ply valide.`)}}async function Oe(e){if(e){G(`Lecture de ${e.name}…`);try{let t=await e.arrayBuffer();Ee(e.name.toLowerCase().endsWith(`.ply`)?ae(t):ie(t),e.name,t.byteLength)}catch(e){console.error(e),G(`Format non reconnu (${e.message}) — utilisez un .splat binaire ou un .ply 3DGS.`)}}}function X(e){let t=new URL(window.location.href);t.searchParams.delete(`tab`),t.searchParams.delete(`asset`),t.searchParams.delete(`combo`);for(let[n,r]of Object.entries(e))r!=null&&r!==``&&t.searchParams.set(n,String(r));window.history.replaceState(null,``,t)}function Z(e,{syncUrl:t=!0}={}){W.forEach(t=>{let n=t.dataset.tab===e;t.classList.toggle(`active`,n),t.setAttribute(`aria-selected`,String(n))}),Ce.forEach(t=>{t.hidden=t.dataset.panel!==e}),e===`splat`?(t&&X({tab:`splat`}),De()):(t&&X({tab:`assets`,asset:L}),Y(L))}W.forEach((e,t)=>{e.addEventListener(`click`,()=>Z(e.dataset.tab)),e.addEventListener(`keydown`,e=>{if(e.key===`ArrowRight`||e.key===`ArrowLeft`){e.preventDefault();let n=W[(t+(e.key===`ArrowRight`?1:W.length-1))%W.length];n.focus(),Z(n.dataset.tab)}})}),z?.addEventListener(`input`,()=>{let e=parseFloat(z.value);be.textContent=`${e.toFixed(2)}×`,M&&(M.material.uniforms.uSplatScale.value=e)}),B?.addEventListener(`change`,()=>{N&&(N.visible=B.checked)}),xe?.addEventListener(`change`,()=>{_e=xe.checked,J()}),V?.addEventListener(`change`,()=>{I=V.checked}),H?.addEventListener(`click`,Te),Se?.addEventListener(`change`,e=>{let t=e.target.files?.[0];t&&Oe(t)}),[`dragenter`,`dragover`].forEach(e=>{U?.addEventListener(e,e=>{e.preventDefault(),U.classList.add(`dragover`)})}),[`dragleave`,`drop`].forEach(e=>{U?.addEventListener(e,e=>{e.preventDefault(),U.classList.remove(`dragover`)})}),U?.addEventListener(`drop`,e=>{let t=e.dataTransfer?.files?.[0];t&&Oe(t)}),window.addEventListener(`resize`,()=>{D.aspect=window.innerWidth/window.innerHeight,D.updateProjectionMatrix(),T.setSize(window.innerWidth,window.innerHeight)});var Q=new b;Q.connect(document);function $(){requestAnimationFrame($),Q.update();let e=Math.min(Q.getDelta(),.05);if(O.update(),I)for(let t of F)t.update(e);M&&M.update(D,T),T.render(E,D)}$();async function ke(){V&&(V.checked=I);try{let e=await fetch(`/props_v2/3dstreet/bounds.json`);e.ok&&(j=await e.json())}catch{}let e=Object.keys(j?j.models:w);R.innerHTML=``;for(let t of e){let e=j?.models?.[t],n=document.createElement(`button`);n.type=`button`,n.className=`asset-btn`,n.dataset.file=t,n.innerHTML=`<span class="a-name">${w[t]||t}</span><span class="a-meta">${e?`${e.kb} Ko`:``}</span>`,n.addEventListener(`click`,()=>{X({tab:`assets`,asset:t}),Y(t)}),R.appendChild(n)}H?.addEventListener(`click`,()=>X({tab:`assets`,combo:1}));let t=new URLSearchParams(window.location.search),n=t.get(`asset`);n&&e.includes(n)&&(L=n),t.get(`tab`)===`splat`?Z(`splat`,{syncUrl:!1}):t.get(`combo`)===`1`?await Te():await Y(L)}ke();