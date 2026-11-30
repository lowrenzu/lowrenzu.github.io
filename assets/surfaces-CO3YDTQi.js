import{gn as e,k as t,ri as n,ui as r,yn as i}from"./three-math-BIK3jXBq.js";import{F as a}from"./three-Cb9jm0gg.js";import{i as o}from"./pbrTextures-B8X1bsbq.js";var s=`/textures/rue/`,c={plaster:[2,2],roof:[4,1.44],brick:[1.38,1.2],boards:[1.12,1.12]},l=3,u={plaster:.45,roof:.8,brick:.8,boards:.8},d=async(e,t,{srgb:i=!1,repeat:a=[1,1],anisotropy:c=8}={})=>{let l=t.replace(/\.jpg$/,`.webp`),u=await(l===t?e.loadAsync(s+t):e.loadAsync(s+l).catch(()=>e.loadAsync(s+t)));return o(u,512),u.colorSpace=i?r:``,u.wrapS=u.wrapT=n,u.repeat.set(a[0],a[1]),u.anisotropy=c,u};async function f(e,{maxAniso:t=8}={}){let n=new a,r={},i=[];return await Promise.all(Object.entries(c).map(async([a,[o,s]])=>{let c={repeat:[1/o,1/s],anisotropy:Math.min(8,t)},l=(await Promise.allSettled([d(n,`${a}_color.jpg`,{...c,srgb:!0}),d(n,`${a}_normal.jpg`,c),d(n,`${a}_rough.jpg`,c)])).filter(e=>e.status===`fulfilled`).map(e=>e.value);if(l.length<3){l.forEach(e=>e.dispose()),console.warn(`[matières] ${a} : images absentes`);return}let[f,p,m]=l;i.push(...l);let h=(e[a]||(a===`boards`?e.woodh:e.plaster)||e.misc).clone();Object.assign(h,{map:f,normalMap:p,roughnessMap:m,bumpMap:null,roughness:1,metalness:0}),h.normalScale.set(u[a],u[a]),a===`brick`&&h.color.set(`#ffffff`),a===`roof`&&(h.flatShading=!1,h.normalScale.set(.52,.52),h.roughness=.88,h.color.set(`#f2e2d4`),h.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
{
  // Cannelures fines de tuiles canal (~26 cm) & panachage terre cuite naturel sur les UV du pan
  float uCol = vMapUv.x * 11.0;
  float vRow = vMapUv.y * 4.5;
  float aaU = 1.0 - smoothstep(0.25, 0.80, fwidth(uCol));
  float aaV = 1.0 - smoothstep(0.25, 0.80, fwidth(vRow));
  float flute = 0.88 + 0.20 * sin(fract(uCol) * 3.14159265);
  float lip = mix(0.84, 1.04, smoothstep(0.0, 0.16, fract(vRow)));
  float rnd = fract(sin(dot(floor(vec2(uCol, vRow)), vec2(127.1, 311.7))) * 43758.5453);
  vec3 tint = mix(vec3(0.90, 0.84, 0.80), vec3(1.12, 1.04, 0.96), rnd);
  diffuseColor.rgb *= mix(vec3(1.0), tint, max(aaU, aaV) * 0.65);
  diffuseColor.rgb *= mix(1.0, flute, aaU * 0.78) * mix(1.0, lip, aaV * 0.70);
}`)},h.customProgramCacheKey=()=>`canal-roof-surface`),h.needsUpdate=!0,r[a]=h})),{materials:r,dispose:()=>{i.forEach(e=>e.dispose()),Object.values(r).forEach(e=>e.dispose())}}}function p({maxAniso:r=8}={}){let s=new a,c={anisotropy:Math.min(8,r)},u=!1,f=[],p=new Map,m=Promise.all([`asphalt_detail.webp`,`asphalt_normal.webp`,`asphalt_rough.webp`].map(t=>s.loadAsync(`/textures/pbr/${t}`).then(t=>(o(t,512),t.colorSpace=``,t.wrapS=t.wrapT=n,t.generateMipmaps=!0,t.minFilter=i,t.magFilter=e,t.anisotropy=c.anisotropy,t)))).catch(()=>Promise.all([`asphalt_detail.jpg`,`asphalt_normal.jpg`,`asphalt_rough.jpg`].map(e=>d(s,e,c)))).then(e=>(u?e.forEach(e=>e.dispose()):f.push(...e),e));return{apply:async(e,{width:n,vScale:r,strength:i=1,relief:a=.55})=>{let o;try{o=await m}catch(e){console.warn(`[matières] asphalte : images absentes`,e);return}if(u)return;let[s,c,d]=o,h=e=>e<=1.25?1:e<=2.75?2:4,g=h(n/l),_=h(r/l),v=new t(g,_),y=e=>{if(g===1&&_===1)return e;let t=`${e.uuid}|${g}|${_}`,n=p.get(t);return n||(n=e.clone(),n.repeat.copy(v),n.userData.shared=!0,p.set(t,n),f.push(n)),n};e.normalMap=y(c),e.normalScale.set(a,a),e.roughnessMap=y(d),e.roughness=1,e.bumpMap=null,e.onBeforeCompile=e=>{e.uniforms.asphaltDetail={value:s},e.uniforms.asphaltRepeat={value:v},e.uniforms.asphaltStrength={value:i},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
roughnessFactor = clamp(roughnessFactor - asphRut * 0.14 - asphCrack * 0.25 + (asphPatch - 0.5) * 0.10, 0.34, 0.98);`)},e.customProgramCacheKey=()=>`asphalt-surface-v2`,e.needsUpdate=!0},dispose:()=>{u=!0,p.clear(),f.forEach(e=>e.dispose()),f.length=0}}}export{f as n,p as t};