import{C as e,D as t,S as n,b as r,k as i}from"./three-math-B6IS4Y1A.js";import{Ln as a,Rn as o,et as s,sn as c,wn as l,xn as u}from"./three-DxSktQ2r.js";var d=.02;function f(){let e=[],t=[],n=[],i=[],a=40461,o=()=>((a=a*16807%2147483647)-1)/2147483646,s=new r(`#233c18`),c=new r(`#3d6826`),d=new r(`#5e9137`),f=new r(`#b4d15e`),p=new r,m=e=>e<.35?p.copy(s).lerp(c,e/.35):e<.72?p.copy(c).lerp(d,(e-.35)/.37):p.copy(d).lerp(f,(e-.72)/.28);for(let r=0;r<7;r++){let a=r/7*Math.PI*2+(o()-.5)*.55,s=r===0?o()*.04:.04+o()*.16,c=Math.cos(a),l=Math.sin(a),u=-l,d=c,f=c*s,p=l*s,h=.26+o()*.26,g=.032+o()*.016,_=.1+o()*.18,v=.559,y=.829,b=(r,a,o,s,f)=>{e.push(r,a,o);let p=.38+s*.54,h=c*y+u*f*v,g=l*y+d*f*v,_=Math.hypot(h,p,g)||1;t.push(h/_,p/_,g/_);let b=m(s);n.push(b.r,b.g,b.b),i.push(s)};for(let e=0;e<3;e++){let t=e/3,n=(e+1)/3,r=t*t*_,i=n*n*_,a=g*(1-t*.85),o=g*(1-n*.85),s=f+c*r,m=p+l*r,v=h*(t-.06*t*t),y=f+c*i,x=p+l*i,S=h*(n-.06*n*n);e<2?(b(s-u*a,v,m-d*a,t,-1),b(s+u*a,v,m+d*a,t,1),b(y+u*o,S,x+d*o,n,1),b(s-u*a,v,m-d*a,t,-1),b(y+u*o,S,x+d*o,n,1),b(y-u*o,S,x-d*o,n,-1)):(b(s-u*a,v,m-d*a,t,-1),b(s+u*a,v,m+d*a,t,1),b(y,S,x,1,0))}}let h=new u;return h.setAttribute(`position`,new l(e,3)),h.setAttribute(`normal`,new l(t,3)),h.setAttribute(`color`,new l(n,3)),h.setAttribute(`aBladeT`,new l(i,1)),h.computeBoundingSphere(),h}function p(){let e=[],t=[],n=[],i=[],a=new r(`#3f6b24`),o=new r(`#ffffff`);for(let[r,s,c,l]of[[0,0,.34,.075],[-.12,.08,.27,.062],[.11,-.09,.29,.066]]){let u=.017,d=[[r-u,0,s-u],[r+u,0,s-u],[r,0,s+u]];for(let o=0;o<3;o++){let l=d[o],u=d[(o+1)%3];e.push(l[0],0,l[2],u[0],0,u[2],r,c,s),t.push(0,.8,.6,0,.8,.6,0,1,0),n.push(a.r,a.g,a.b,a.r,a.g,a.b,a.r,a.g,a.b),i.push(0,0,.88)}for(let a=0;a<5;a++){let u=a/5*Math.PI*2,d=(a+1)/5*Math.PI*2;e.push(r,c+l*.55,s,r+Math.cos(u)*l,c,s+Math.sin(u)*l,r+Math.cos(d)*l,c,s+Math.sin(d)*l),t.push(0,1,0,Math.cos(u)*.5,.86,Math.sin(u)*.5,Math.cos(d)*.5,.86,Math.sin(d)*.5),n.push(o.r,o.g,o.b,o.r,o.g,o.b,o.r,o.g,o.b),i.push(1,.92,.92)}}let s=new u;return s.setAttribute(`position`,new l(e,3)),s.setAttribute(`normal`,new l(t,3)),s.setAttribute(`color`,new l(n,3)),s.setAttribute(`aBladeT`,new l(i,1)),s.computeBoundingSphere(),s}function m(e,t=28){let n=new Map;if(!Array.isArray(e))return{grid:n,cell:t};for(let r=0;r<e.length;r++){let i=e[r];if(!(!Array.isArray(i)||i.length<2))for(let e=0;e<i.length-1;e++){let r=i[e][0],a=i[e][1],o=i[e+1][0],s=i[e+1][1],c=o-r,l=s-a,u={ax:r,az:a,dx:c,dz:l,l2:c*c+l*l},d=Math.floor(Math.min(r,o)/t)-1,f=Math.floor(Math.max(r,o)/t)+1,p=Math.floor(Math.min(a,s)/t)-1,m=Math.floor(Math.max(a,s)/t)+1;for(let e=d;e<=f;e++)for(let t=p;t<=m;t++){let r=`${e},${t}`,i=n.get(r);i||(i=[],n.set(r,i)),i.push(u)}}}return{grid:n,cell:t}}function h(e,t,n,r){let{grid:i,cell:a}=e,o=Math.floor(t/a),s=Math.floor(n/a),c=r*r;for(let e=-1;e<=1;e++)for(let r=-1;r<=1;r++){let a=i.get(`${o+e},${s+r}`);if(a)for(let e=0;e<a.length;e++){let r=a[e],i=r.l2>1e-4?Math.max(0,Math.min(1,((t-r.ax)*r.dx+(n-r.az)*r.dz)/r.l2)):0,o=t-(r.ax+r.dx*i),s=n-(r.az+r.dz*i);if(o*o+s*s<c)return!0}}return!1}function g(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>1e-6?Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c)):0,u=e-(n+o*l),d=t-(r+s*l);return u*u+d*d}function _(e,t,n){let r=n.length>>1,i=!1;for(let a=0,o=r-1;a<r;o=a++){let r=n[a*2],s=n[a*2+1],c=n[o*2],l=n[o*2+1];s>t!=l>t&&e<(c-r)*(t-s)/(l-s)+r&&(i=!i)}return i}function v(e,t=1.2){let n=new Map,r=t*t,i=(Math.sqrt(28)+1.4)**2;if(Array.isArray(e))for(let r=0;r<e.length;r++){let a=e[r],o=a[0]*.1,s=a[1]*.1,c=a[3],l,u,d,f,p;if(!Array.isArray(c)||c.length<6){let e=Math.sqrt(i);u=o-e,d=o+e,f=s-e,p=s+e,l={isDisk:!0,cx:o,cz:s,r2:i}}else{let e=new Float32Array(c.length);u=1/0,d=-1/0,f=1/0,p=-1/0;for(let t=0;t<c.length;t+=2){let n=(a[0]+c[t])*.1,r=(a[1]+c[t+1])*.1;e[t]=n,e[t+1]=r,n<u&&(u=n),n>d&&(d=n),r<f&&(f=r),r>p&&(p=r)}u-=t,d+=t,f-=t,p+=t,l={isDisk:!1,verts:e,minX:u,maxX:d,minZ:f,maxZ:p}}let m=Math.floor(u/32),h=Math.floor(d/32),g=Math.floor(f/32),_=Math.floor(p/32);for(let e=m;e<=h;e++)for(let t=g;t<=_;t++){let r=`${e},${t}`,i=n.get(r);i||(i=[],n.set(r,i)),i.push(l)}}return(e,t)=>{let i=n.get(`${Math.floor(e/32)},${Math.floor(t/32)}`);if(!i)return!1;for(let n=0;n<i.length;n++){let a=i[n];if(a.isDisk){let n=e-a.cx,r=t-a.cz;if(n*n+r*r<a.r2)return!0;continue}if(e<a.minX||e>a.maxX||t<a.minZ||t>a.maxZ)continue;let o=a.verts;if(_(e,t,o))return!0;let s=o.length>>1;for(let n=0,i=s-1;n<s;i=n++)if(g(e,t,o[i*2],o[i*2+1],o[n*2],o[n*2+1])<r)return!0}return!1}}function y(e,t){return e>=4892&&e<=4928&&t>=-326&&t<=-292||e>=4952&&e<=4976&&t>=-316&&t<=-294||e>=5088&&e<=5172&&t>=-528&&t<=-448||e>=5025&&e<=5205&&t>=-435&&t<=-285||e>=4512&&e<=4618&&t>=-162&&t<=-72}var b=[new r(`#9ec466`),new r(`#8ab556`),new r(`#b0cc68`),new r(`#7ca64e`),new r(`#bcc46c`)],x=[new r(`#facc15`),new r(`#f472b6`),new r(`#f8fafc`),new r(`#fb923c`),new r(`#a855f7`)];function S(e,{includeFlowers:t=!0}={}){let{windTime:n,uSunDir:r,uSunCol:i,uInteractor:a,uFadeRange:o}=e,c=(e,t,s,c)=>{let l={value:s};return e.onBeforeCompile=e=>{e.uniforms.uWindTime=n,e.uniforms.uWindAmp=l,e.uniforms.uSunDir=r,e.uniforms.uSunCol=i,e.uniforms.uInteractor=a,e.uniforms.uFadeRange=o,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aBladeT;
uniform float uWindTime;
uniform float uWindAmp;
uniform vec4 uInteractor;
uniform vec2 uFadeRange;
varying float vBladeT;
varying float vWindGust;
varying vec2 vGrassWp;
varying vec3 vWorldPos;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
float glGust = 0.0;
vec2 glWp = mod(position.xz, 256.0);
#ifdef USE_INSTANCING
vec3 instW = (modelMatrix * vec4(instanceMatrix[3].xyz, 1.0)).xyz;
glWp = mod(instW.xz, 256.0);
float camDist = length(cameraPosition - instW);
float distScale = 1.0 - smoothstep(uFadeRange.x, uFadeRange.y, camDist);
transformed *= distScale;

vec2 wDir = vec2(0.82, 0.57);
float wave1 = sin(dot(glWp, wDir) * 0.19 - uWindTime * 2.15 + sin(glWp.y * 0.09) * 1.4);
float wave2 = sin(dot(glWp, vec2(-0.55, 0.84)) * 0.34 - uWindTime * 3.1 + 1.7);
glGust = wave1 * 0.65 + wave2 * 0.35;
float flutter = sin(uWindTime * 6.4 + dot(glWp, vec2(1.7, 2.3))) * 0.14;
float bend = aBladeT * aBladeT;
vec2 windDispXZ = wDir * ((glGust + 0.22 + flutter) * uWindAmp * bend);

vec2 dInt = instW.xz - uInteractor.xz;
float distI = length(dInt);
float push = (1.0 - smoothstep(0.4, uInteractor.w, distI)) * step(abs(instW.y - uInteractor.y), 3.0);
vec2 pushDir = dInt / max(distI, 1e-4);
vec2 worldDispXZ = windDispXZ + pushDir * (push * 0.42 * aBladeT);

vec3 axX = instanceMatrix[0].xyz;
vec3 axZ = instanceMatrix[2].xyz;
float invLx = 1.0 / max(dot(axX, axX), 1e-4);
float invLz = 1.0 / max(dot(axZ, axZ), 1e-4);
transformed.x += dot(worldDispXZ, axX.xz) * invLx;
transformed.z += dot(worldDispXZ, axZ.xz) * invLz;
transformed.y -= abs(glGust) * uWindAmp * 0.26 * bend;
transformed.y *= (1.0 - push * 0.50 * aBladeT);
#endif
vBladeT = aBladeT;
vWindGust = glGust;
vGrassWp = glWp;
vec4 glGpW = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
glGpW = instanceMatrix * glGpW;
#endif
vWorldPos = (modelMatrix * glGpW).xyz;`),e.fragmentShader=c?e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uSunDir;
uniform vec3 uSunCol;
varying float vBladeT;
varying float vWindGust;
varying vec2 vGrassWp;
varying vec3 vWorldPos;`):e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uSunDir;
uniform vec3 uSunCol;
varying float vBladeT;
varying float vWindGust;
varying vec2 vGrassWp;
varying vec3 vWorldPos;
float glHash21(vec2 p) {
  p = mod(p, 289.0);
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float glNoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(glHash21(i), glHash21(i + vec2(1.0, 0.0)), f.x),
    mix(glHash21(i + vec2(0.0, 1.0)), glHash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}`).replace(`#include <map_fragment>`,`#include <map_fragment>
float glMacroA = glNoise2(vGrassWp * 0.055);
float glMacroB = glNoise2(vGrassWp * 0.16 + 7.4);
vec3 glTint = mix(vec3(0.84, 0.96, 0.80), vec3(1.14, 1.06, 0.82), glMacroA * 0.72 + glMacroB * 0.28);
diffuseColor.rgb *= glTint;
float gustGlow = smoothstep(0.15, 0.95, vWindGust) * vBladeT * 0.18;
diffuseColor.rgb *= (1.0 + gustGlow);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
vec3 gViewDir = normalize(cameraPosition - vWorldPos);
float backLit = pow(max(dot(gViewDir, -normalize(uSunDir)), 0.0), 3.2);
float rimUp = smoothstep(0.25, 1.0, vBladeT);
totalEmissiveRadiance += diffuseColor.rgb * uSunCol * (backLit * 0.48 + 0.07) * rimUp * max(0.15, uSunDir.y * 1.4);`)},e.customProgramCacheKey=()=>t,e},l=globalThis.__LAKE_TSL__;return l?.createGrassNodeMaterialTSL?{grassMat:l.createGrassNodeMaterialTSL({uniformsShared:e,windAmp:.22,isFlower:!1}),flowerMat:t?l.createGrassNodeMaterialTSL({uniformsShared:e,windAmp:.14,isFlower:!0}):null}:{grassMat:c(new s({vertexColors:!0,roughness:.76,metalness:0,side:2}),`grassland-meadow-v2`,.22,!1),flowerMat:t?c(new s({vertexColors:!0,roughness:.72,metalness:0,side:2}),`grassland-flower-v2`,.14,!0):null}}function C(s,{bounds:l={x0:2740,x1:5460,z0:-1950,z1:620},sampleGroundYAt:u,sampleSdfAt:g,roadPaths:_=[],buildingsData:C=[],grassCount:w=6500,flowerCount:T=850,fadeRange:E=[180,260]}={}){let D=new a;D.name=`SanguinetLowPolyGrass`,s.add(D);let ee=m(_,28),te=v(C),O=[];for(let e=0;e<_.length;e++){let t=_[e];if(!(!t||t.length<2))for(let e=0;e<t.length-1;e++){let n=t[e][0],r=t[e][1],i=t[e+1][0],a=t[e+1][1],o=Math.hypot(i-n,a-r);if(o<1)continue;let s=(i-n)/o,c=(a-r)/o,u=Math.max(1,Math.ceil(o/5.5));for(let e=0;e<=u;e++){let t=e/u,o=n+(i-n)*t,d=r+(a-r)*t;o>l.x0&&o<l.x1&&d>l.z0&&d<l.z1&&O.push([o,d,-c,s])}}}let k={value:0},A={value:new t(.45,.65,.55).normalize()},j={value:new r(`#fff2d4`)},M={value:new e(0,-9999,0,2.45)},ne={value:new i(E[0],E[1])},N=f(),P=p(),{grassMat:F,flowerMat:I}=S({windTime:k,uSunDir:A,uSunCol:j,uInteractor:M,uFadeRange:ne}),L=Math.max(1,l.x1-l.x0),R=Math.max(1,l.z1-l.z0),z=Array.from({length:36},()=>[]),B=Array.from({length:36},()=>[]),V=73856093,H=()=>((V=V*16807%2147483647)-1)/2147483646,U=[[4950,-305,300],[4260,-320,260],[4950,-720,260],[4920,-1020,260],[4640,-1380,260],[4210,-650,240],[4650,-130,320]],W=(e,t)=>{if(e<l.x0||e>l.x1||t<l.z0||t>l.z1||y(e,t)||h(ee,e,t,4.4)||te(e,t)||g&&g(e,t)>-14)return!1;let n=u(e,t);return n>=d?n:-1},G=new o,K=new r,q=0,J=0,re=(w+T)*4;for(let e=0;e<re&&(q<w||J<T);e++){let e,t;if(O.length>0&&H()<.72){let n=O[H()*O.length|0],r=H()>.5?1:-1,i=5.4+H()**1.35*18,a=(H()-.5)*7;e=n[0]+n[2]*r*i-n[3]*a,t=n[1]+n[3]*r*i+n[2]*a}else if(H()<.7){let n=U[H()*U.length|0],r=H()*Math.PI*2,i=Math.sqrt(H())*n[2];e=n[0]+Math.cos(r)*i,t=n[1]+Math.sin(r)*i}else e=l.x0+H()*(l.x1-l.x0),t=l.z0+H()*(l.z1-l.z0);let n=W(e,t);if(!(n===!1||n<d)){if(q<w){let r=Math.min(w-q,5+(H()*4|0)),i=b[H()*b.length|0];for(let a=0;a<r;a++){let r=H()*Math.PI*2,o=a===0?0:.35+H()*1.25,s=e+Math.cos(r)*o,c=t+Math.sin(r)*o,u=a===0?n:W(s,c);if(u===!1||u<d)continue;let f=Math.min(5,Math.max(0,Math.floor((s-l.x0)/L*6))),p=Math.min(5,Math.max(0,Math.floor((c-l.z0)/R*6)))*6+f,m=.72+H()*.58;G.position.set(s,u-.02,c),G.rotation.set((H()-.5)*.12,H()*Math.PI*2,(H()-.5)*.12),G.scale.set(m,m*(.82+H()*.5),m),G.updateMatrix(),K.copy(i).multiplyScalar(.88+H()*.24),z[p].push({m:G.matrix.toArray(),r:K.r,g:K.g,b:K.b}),q++}}if(J<T&&H()<.35){let n=e+(H()-.5)*1.4,r=t+(H()-.5)*1.4,i=W(n,r);if(i!==!1&&i>=d){let e=Math.min(5,Math.max(0,Math.floor((n-l.x0)/L*6))),t=Math.min(5,Math.max(0,Math.floor((r-l.z0)/R*6)))*6+e,a=.85+H()*.65;G.position.set(n,i-.01,r),G.rotation.set(0,H()*Math.PI*2,0),G.scale.set(a,a*(.85+H()*.4),a),G.updateMatrix();let o=x[H()*x.length|0];B[t].push({m:G.matrix.toArray(),r:o.r,g:o.g,b:o.b}),J++}}}}let ie=[],Y=[],ae=(e,t,i,a)=>{let o=new n,s=new r;for(let n of e){if(!n.length)continue;let e=new c(t,i,n.length);e.castShadow=!1,e.receiveShadow=!0,e.frustumCulled=!0;for(let t=0;t<n.length;t++)o.fromArray(n[t].m),e.setMatrixAt(t,o),s.setRGB(n[t].r,n[t].g,n[t].b),e.setColorAt(t,s);e.count=n.length,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.computeBoundingSphere(),e.matrixAutoUpdate=!1,e.updateMatrix(),D.add(e),ie.push(e);let r=e.boundingSphere;Y.push({im:e,cx:r?r.center.x:0,cz:r?r.center.z:0,r:r?r.radius:120,maxDist:a})}};ae(z,N,F,E[1]+20),ae(B,P,I,Math.min(E[1]+10,320));let oe=!1,se=!0,X=!1,Z=new t,Q=s.onBeforeRender,$=function(...e){if(typeof Q==`function`&&Q.apply(this,e),oe)return;let t=e[2];if(!t||!t.isPerspectiveCamera||!se)return;Z.setFromMatrixPosition(t.matrixWorld);let n=Z.x<l.x0?l.x0-Z.x:Z.x>l.x1?Z.x-l.x1:0,r=Z.z<l.z0?l.z0-Z.z:Z.z>l.z1?Z.z-l.z1:0,i=Math.hypot(n,r);if(!X&&(Z.y>260||i>900))X=!0,D.visible=!1;else if(X&&Z.y<220&&i<780&&(X=!1,D.visible=!0),!X)for(let e=0;e<Y.length;e++){let t=Y[e],n=Math.max(0,Math.hypot(Z.x-t.cx,Z.z-t.cz)-t.r);t.im.visible=t.im.visible?n<=t.maxDist+40:n<=t.maxDist}};return $._prev=Q,$._setPrev=e=>{Q=e},s.onBeforeRender=$,{group:D,update:(e,t=null,n=null,r=null)=>{k.value=e,t?M.value.set(t.x,t.y,t.z,2.45):M.value.y=-9999,n&&A.value.copy(n).normalize(),r&&j.value.set(r)},setVisible:e=>{se=!!e,D.visible=se&&!X},dispose:()=>{if(oe=!0,s.onBeforeRender===$)s.onBeforeRender=Q;else{let e=s.onBeforeRender;for(;e&&typeof e==`function`;){if(e._prev===$){e._prev=Q,e._setPrev?.(Q);break}e=e._prev}}N.dispose(),P.dispose(),F.dispose(),I.dispose();for(let e of ie)e.dispose()},counts:{grass:q,flowers:J}}}function w(n,{bounds:s={x0:2740,x1:5460,z0:-1950,z1:620},sampleGroundYAt:l,sampleSdfAt:u,roadPaths:p=[],buildingsData:g=[],radius:_=55,cell:x=16,density:C=1.2,minRoadDist:w=4.2,maxCellsPerFrame:T=2,fadeRange:E=[_*.7,_]}={}){let D=new a;D.name=`GrassLandNearField`,n.add(D);let ee=m(p,28),te=v(g),O={value:0},k={value:new t(.45,.65,.55).normalize()},A={value:new r(`#fff2d4`)},j={value:new e(0,-9999,0,2.45)},M={value:new i(E[0],E[1])},ne=f(),{grassMat:N}=S({windTime:O,uSunDir:k,uSunCol:A,uInteractor:j,uFadeRange:M},{includeFlowers:!1}),P=Math.max(32,Math.ceil(x*x*C*1.25)),F=Math.max(16,Math.round(x*x*C)),I=[],L=new Map,R=new o,z=new r,B=(e,t)=>{if(e<s.x0||e>s.x1||t<s.z0||t>s.z1||y(e,t)||h(ee,e,t,w)||te(e,t)||u&&u(e,t)>-14)return!1;let n=l(e,t);return n>=d?n:-1},V=(e,t)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263);return n=(n^n>>>13)>>>0,n=Math.imul(n,1274126177)>>>0,(n^n>>>16)>>>0||1},H=()=>{let e=new c(ne,N,P);return e.castShadow=!1,e.receiveShadow=!0,e.frustumCulled=!0,e.count=0,e.visible=!1,e.matrixAutoUpdate=!1,e.updateMatrix(),D.add(e),e},U=(e,t)=>{let n=I.length?I.pop():H(),r=e*x,i=t*x,a=V(e,t),o=()=>{a=a+1831565813|0;let e=Math.imul(a^a>>>15,1|a);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},s=0,c=Math.max(4,Math.ceil(F/4.5));for(let e=0;e<c&&s<P;e++){let e=r+o()*x,t=i+o()*x,a=B(e,t);if(a===!1||a<d)continue;let c=3+(o()*4|0),l=b[o()*b.length|0];for(let r=0;r<c&&s<P;r++){let i=o()*Math.PI*2,c=r===0?0:.25+o()*.65,u=e+Math.cos(i)*c,f=t+Math.sin(i)*c,p=r===0?a:B(u,f);if(p===!1||p<d)continue;let m=.75+o()*.55;R.position.set(u,p-.02,f),R.rotation.set((o()-.5)*.1,o()*Math.PI*2,(o()-.5)*.1),R.scale.set(m,m*(.85+o()*.45),m),R.updateMatrix(),n.setMatrixAt(s,R.matrix),z.copy(l).multiplyScalar(.88+o()*.24),n.setColorAt(s,z),s++}}return n.count=s,s>0?(n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.computeBoundingBox(),n.computeBoundingSphere(),n.visible=!0):n.visible=!1,n},W=1e9,G=1e9,K=[];return{group:D,update:(e,t=null,n=null,r=null,i=null)=>{O.value=e,t?j.value.set(t.x,t.y,t.z,2.45):j.value.y=-9999,n&&k.value.copy(n).normalize(),r&&A.value.set(r);let a=i||t;if(!a)return;let o=Math.floor(a.x/x),c=Math.floor(a.z/x),l=_+x,u=_+2*x,d=l*l,f=u*u;if(o!==W||c!==G||L.size===0&&K.length===0){W=o,G=c;for(let[e,t]of L.entries()){let n=(t.gx+.5)*x,r=(t.gz+.5)*x,i=n-a.x,o=r-a.z;i*i+o*o>f&&(t.im.count=0,t.im.visible=!1,I.push(t.im),L.delete(e))}K.length=0;let e=Math.ceil(l/x);for(let t=o-e;t<=o+e;t++)for(let n=c-e;n<=c+e;n++){let e=`${t},${n}`;if(L.has(e))continue;let r=(t+.5)*x,i=(n+.5)*x;if(r+x*.5<s.x0||r-x*.5>s.x1||i+x*.5<s.z0||i-x*.5>s.z1)continue;let o=r-a.x,c=i-a.z,l=o*o+c*c;l<=d&&K.push({key:e,gx:t,gz:n,d2:l})}K.sort((e,t)=>e.d2-t.d2)}let p=L.size===0?Math.max(T,8):T,m=0;for(;K.length&&m<p;){let e=K.shift();if(L.has(e.key))continue;let t=U(e.gx,e.gz);L.set(e.key,{gx:e.gx,gz:e.gz,im:t}),m++}},dispose:()=>{for(let e of L.values())e.im.dispose();L.clear();for(let e of I)e.dispose();I.length=0,K.length=0,ne.dispose(),N.dispose(),D.removeFromParent()},getCounts:()=>{let e=0,t=0;for(let n of L.values())n.im.count>0&&(e+=n.im.count,t++);return{cells:t,tufts:e}}}}export{C as n,w as t};