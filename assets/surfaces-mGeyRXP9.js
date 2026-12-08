import{ii as e,k as t}from"./three-math-B6IS4Y1A.js";import{R as n}from"./three-DxSktQ2r.js";import{i as r}from"./pbrTextures-BtoA3Rb7.js";import{r as i}from"./roofTilesPbr-C2Hqao8x.js";import{i as a}from"./ktx2Loader-DkMJ3x4D.js";var o=`/textures/rue/`,s={plaster:[2,2],roof:[1,1],brick:[1.38,1.2],boards:[1.12,1.12]},c=3,l={plaster:.45,roof:1.28,brick:.8,boards:.8},u=async(t,n,{dir:i=o,srgb:s=!1,repeat:c=[1,1],anisotropy:l=8,maxDim:u=512}={})=>{let d=i+n.replace(/\.jpg$/,`.webp`),f=await a(d,{srgb:s,wrapS:e,wrapT:e,repeat:c,anisotropy:l,fallbackUrl:null,loader:t});return f.isCompressedTexture||r(f,u),f};async function d(e,{maxAniso:t=8}={}){let r=new n,a={},c=[];return await Promise.all(Object.entries(s).map(async([n,[s,d]])=>{let f={repeat:[1/s,1/d],anisotropy:Math.min(8,t),maxDim:n===`roof`?1024:512},p=n===`roof`?{dir:`/textures/pbr/`,files:[`clay_roof_tiles_diff.webp`,`clay_roof_tiles_nor.webp`,`clay_roof_tiles_rough.webp`]}:{dir:o,files:[`${n}_color.webp`,`${n}_normal.webp`,`${n}_rough.webp`]},m=(await Promise.allSettled([u(r,p.files[0],{...f,dir:p.dir,srgb:!0}),u(r,p.files[1],{...f,dir:p.dir}),u(r,p.files[2],{...f,dir:p.dir})])).filter(e=>e.status===`fulfilled`).map(e=>e.value);if(m.length<3){m.forEach(e=>e.dispose()),console.warn(`[matières] ${n} : images absentes`);return}let[h,g,_]=m;c.push(...m);let v=(e[n]||(n===`boards`?e.woodh:e.plaster)||e.misc).clone();Object.assign(v,{map:h,normalMap:g,roughnessMap:_,bumpMap:null,roughness:1,metalness:0}),v.normalScale.set(l[n],l[n]),n===`brick`&&v.color.set(`#ffffff`),n===`roof`&&(v.vertexColors=!1,v.flatShading=!1,v.normalScale.set(1.28,1.28),v.roughness=.95,v.envMapIntensity=1.08,v.color.set(`#ffffff`),v=i(v,{cacheTag:`polyhaven-rue-roof-pbr`})),v.needsUpdate=!0,a[n]=v})),{materials:a,dispose:()=>{c.forEach(e=>e.dispose()),Object.values(a).forEach(e=>e.dispose())}}}function f({maxAniso:i=8}={}){let o=new n,s={anisotropy:Math.min(8,i)},l=!1,u=[],d=new Map,f=Promise.all([`asphalt_detail.webp`,`asphalt_normal.webp`,`asphalt_rough.webp`].map(t=>a(`/textures/pbr/${t}`,{srgb:!1,wrapS:e,wrapT:e,anisotropy:s.anisotropy,loader:o}).then(e=>(e.isCompressedTexture||r(e,512),e)))).then(e=>(l?e.forEach(e=>e.dispose()):u.push(...e),e));return{apply:async(e,{width:n,vScale:r,strength:i=1,relief:a=.55})=>{let o;try{o=await f}catch(e){console.warn(`[matières] asphalte : images absentes`,e);return}if(l)return;let[s,p,m]=o,h=e=>e<=1.25?1:e<=2.75?2:4,g=h(n/c),_=h(r/c),v=new t(g,_),y=e=>{if(g===1&&_===1)return e;let t=`${e.uuid}|${g}|${_}`,n=d.get(t);return n||(n=e.clone(),n.repeat.copy(v),n.userData.shared=!0,d.set(t,n),u.push(n)),n};e.normalMap=y(p),e.normalScale.set(a,a),e.roughnessMap=y(m),e.roughness=1,e.bumpMap=null,e.onBeforeCompile=e=>{e.uniforms.asphaltDetail={value:s},e.uniforms.asphaltRepeat={value:v},e.uniforms.asphaltStrength={value:i},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
roughnessFactor = clamp(roughnessFactor - asphRut * 0.14 - asphCrack * 0.25 + (asphPatch - 0.5) * 0.10, 0.34, 0.98);`)},e.customProgramCacheKey=()=>`asphalt-surface-v2`,e.needsUpdate=!0},dispose:()=>{l=!0,d.clear(),u.forEach(e=>e.dispose()),u.length=0}}}export{d as n,f as t};