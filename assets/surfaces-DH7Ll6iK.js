import{k as e,ri as t}from"./three-math-BIK3jXBq.js";import{F as n}from"./three-Cb9jm0gg.js";import{i as r}from"./pbrTextures-D_JsVWwN.js";import{r as i}from"./roofTilesPbr-CYI8Glgz.js";import{i as a}from"./ktx2Loader-D4RJ0t1N.js";var o=`/textures/rue/`,s={plaster:[2,2],roof:[1,1],brick:[1.38,1.2],boards:[1.12,1.12]},c=3,l={plaster:.45,roof:1.28,brick:.8,boards:.8},u=async(e,n,{srgb:i=!1,repeat:s=[1,1],anisotropy:c=8,maxDim:l=512}={})=>{let u=n.replace(/\.jpg$/,`.webp`),d=o+u,f=u===n?null:o+n,p=await a(d,{srgb:i,wrapS:t,wrapT:t,repeat:s,anisotropy:c,fallbackUrl:f,loader:e});return p.isCompressedTexture||r(p,l),p};async function d(e,{maxAniso:t=8}={}){let r=new n,a={},o=[];return await Promise.all(Object.entries(s).map(async([n,[s,c]])=>{let d={repeat:[1/s,1/c],anisotropy:Math.min(8,t),maxDim:n===`roof`?1024:512},f=(await Promise.allSettled([u(r,`${n}_color.jpg`,{...d,srgb:!0}),u(r,`${n}_normal.jpg`,d),u(r,`${n}_rough.jpg`,d)])).filter(e=>e.status===`fulfilled`).map(e=>e.value);if(f.length<3){f.forEach(e=>e.dispose()),console.warn(`[matières] ${n} : images absentes`);return}let[p,m,h]=f;o.push(...f);let g=(e[n]||(n===`boards`?e.woodh:e.plaster)||e.misc).clone();Object.assign(g,{map:p,normalMap:m,roughnessMap:h,bumpMap:null,roughness:1,metalness:0}),g.normalScale.set(l[n],l[n]),n===`brick`&&g.color.set(`#ffffff`),n===`roof`&&(g.vertexColors=!1,g.flatShading=!1,g.normalScale.set(1.28,1.28),g.roughness=.95,g.envMapIntensity=1.08,g.color.set(`#ffffff`),i(g,{cacheTag:`polyhaven-rue-roof-pbr`})),g.needsUpdate=!0,a[n]=g})),{materials:a,dispose:()=>{o.forEach(e=>e.dispose()),Object.values(a).forEach(e=>e.dispose())}}}function f({maxAniso:i=8}={}){let o=new n,s={anisotropy:Math.min(8,i)},l=!1,d=[],f=new Map,p=Promise.all([`asphalt_detail.webp`,`asphalt_normal.webp`,`asphalt_rough.webp`].map(e=>a(`/textures/pbr/${e}`,{srgb:!1,wrapS:t,wrapT:t,anisotropy:s.anisotropy,loader:o}).then(e=>(e.isCompressedTexture||r(e,512),e)))).catch(()=>Promise.all([`asphalt_detail.jpg`,`asphalt_normal.jpg`,`asphalt_rough.jpg`].map(e=>u(o,e,s)))).then(e=>(l?e.forEach(e=>e.dispose()):d.push(...e),e));return{apply:async(t,{width:n,vScale:r,strength:i=1,relief:a=.55})=>{let o;try{o=await p}catch(e){console.warn(`[matières] asphalte : images absentes`,e);return}if(l)return;let[s,u,m]=o,h=e=>e<=1.25?1:e<=2.75?2:4,g=h(n/c),_=h(r/c),v=new e(g,_),y=e=>{if(g===1&&_===1)return e;let t=`${e.uuid}|${g}|${_}`,n=f.get(t);return n||(n=e.clone(),n.repeat.copy(v),n.userData.shared=!0,f.set(t,n),d.push(n)),n};t.normalMap=y(u),t.normalScale.set(a,a),t.roughnessMap=y(m),t.roughness=1,t.bumpMap=null,t.onBeforeCompile=e=>{e.uniforms.asphaltDetail={value:s},e.uniforms.asphaltRepeat={value:v},e.uniforms.asphaltStrength={value:i},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vAsphWp;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vec4 asphW = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  asphW = instanceMatrix * asphW;
#endif
vAsphWp = (modelMatrix * asphW).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D asphaltDetail;
uniform vec2 asphaltRepeat;
uniform float asphaltStrength;
varying vec3 vAsphWp;
float asphHash(vec2 p) {
  p = mod(p, 289.0);
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float asphNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(asphHash(i), asphHash(i + vec2(1.0, 0.0)), f.x),
    mix(asphHash(i + vec2(0.0, 1.0)), asphHash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}`).replace(`#include <map_fragment>`,`#include <map_fragment>
vec2 ap = mod(vAsphWp.xz, 256.0);
float asphRut = clamp(exp(-pow((vMapUv.x - 0.28) * 9.5, 2.0)) + exp(-pow((vMapUv.x - 0.72) * 9.5, 2.0)), 0.0, 1.0);
float asphCr1 = abs(asphNoise(ap * 0.55) - 0.5);
float asphCr2 = abs(asphNoise(ap * 1.65 + 7.3) - 0.5);
float asphCrack = smoothstep(0.022, 0.0, asphCr1) * smoothstep(0.18, 0.02, asphCr2);
float asphGutter = clamp(smoothstep(0.11, 0.0, vMapUv.x) + smoothstep(0.89, 1.0, vMapUv.x), 0.0, 1.0);
float asphPatch = asphNoise(ap * 0.28);
diffuseColor.rgb *= mix(1.0, texture2D(asphaltDetail, vMapUv * asphaltRepeat).g * 2.0, asphaltStrength)
  * (0.94 + asphPatch * 0.12)
  * (1.0 - asphRut * 0.09)
  * (1.0 - asphCrack * 0.28)
  * (1.0 - asphGutter * 0.18);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor - asphRut * 0.14 - asphCrack * 0.25 + (asphPatch - 0.5) * 0.10, 0.34, 0.98);`)},t.customProgramCacheKey=()=>`asphalt-surface-v2`,t.needsUpdate=!0},dispose:()=>{l=!0,f.clear(),d.forEach(e=>e.dispose()),d.length=0}}}export{d as n,f as t};