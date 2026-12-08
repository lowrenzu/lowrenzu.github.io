import{D as e,ii as t,k as n}from"./three-math-B6IS4Y1A.js";import{R as r,Sn as i,et as a}from"./three-DxSktQ2r.js";import{i as o}from"./ktx2Loader-DkMJ3x4D.js";var s=2.6,c=new Map;function l(e=`a`,n=8){let i=e===`b`?`clay_roof_tiles_03`:`clay_roof_tiles`;if(!c.has(i)){let e=new r,a=Math.min(8,n||8),s=(n,r)=>o(`/textures/pbr/${i}_${n}.webp`,{srgb:r,wrapS:t,wrapT:t,anisotropy:a,loader:e}).then(e=>(e.userData.shared=!0,e)),l=Promise.all([s(`diff`,!0),s(`nor`,!1),s(`rough`,!1)]).then(([e,t,n])=>({map:e,normalMap:t,roughnessMap:n}));c.set(i,l)}return c.get(i)}function u(t,n=null,r=s){let a=t.index?t.toNonIndexed():t.clone(),o=a.attributes.position;if(!o||o.count<3)return a;let c=new Float32Array(o.count*2),l=new e,u=new e,d=new e,f=new e,p=new e,m=new e,h=new e,g=new e,_=1/r;for(let e=0;e+2<o.count;e+=3){l.fromBufferAttribute(o,e),u.fromBufferAttribute(o,e+1),d.fromBufferAttribute(o,e+2),n&&(l.applyMatrix4(n),u.applyMatrix4(n),d.applyMatrix4(n)),f.subVectors(u,l),p.subVectors(d,l),m.crossVectors(f,p);let t=m.length();t<1e-8?(g.set(1,0,0),h.set(0,0,1)):(m.divideScalar(t),Math.abs(m.y)>.97?(g.set(1,0,0),h.set(0,0,1)):(h.set(m.x*m.y,m.y*m.y-1,m.z*m.y).normalize(),g.crossVectors(m,h).normalize())),c[e*2]=l.dot(g)*_,c[e*2+1]=-l.dot(h)*_,c[(e+1)*2]=u.dot(g)*_,c[(e+1)*2+1]=-u.dot(h)*_,c[(e+2)*2]=d.dot(g)*_,c[(e+2)*2+1]=-d.dot(h)*_}return a.setAttribute(`uv`,new i(c,2)),a.attributes.normal||a.computeVertexNormals(),a}function d(e,{cacheTag:t=`polyhaven-roof-pbr`}={}){let n=globalThis.__LAKE_TSL__;if(n?.enhanceRoofMaterialTSL)return n.enhanceRoofMaterialTSL(e);let r=e.onBeforeCompile;return e.onBeforeCompile=(e,t)=>{r?.(e,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vRoofWorldPos;
varying vec3 vRoofWorldN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec4 rWp = modelMatrix * vec4(transformed, 1.0);
vRoofWorldPos = rWp.xyz;
vRoofWorldN = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRoofWorldPos;
varying vec3 vRoofWorldN;
float roofHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float roofNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(roofHash(i), roofHash(i + vec2(1.0, 0.0)), f.x),
             mix(roofHash(i + vec2(0.0, 1.0)), roofHash(i + vec2(1.0, 1.0)), f.x), f.y);
}`).replace(`#include <map_fragment>`,`#include <map_fragment>
{
  // Patine douce par bâtiment (~16 m) + micro-variation organique de tuiles (~0,35 m)
  float houseVar = roofHash(floor(vRoofWorldPos.xz * 0.062));
  float weather = roofNoise(vRoofWorldPos.xz * 0.35) * 0.65 + roofNoise(vRoofWorldPos.xz * 1.15) * 0.35;
  float shade = mix(0.86, 1.12, houseVar) * mix(0.88, 1.08, weather);
  vec3 warmShift = mix(vec3(0.97, 0.94, 0.91), vec3(1.05, 1.00, 0.95), houseVar);
  // Évite d'assombrir les toits plats / terrasses (normale quasi verticale)
  float sloped = 1.0 - smoothstep(0.95, 0.99, abs(vRoofWorldN.y));
  diffuseColor.rgb *= mix(vec3(1.0), warmShift * shade, 0.78 * sloped + 0.22);
}`)},e.customProgramCacheKey=()=>t,e.needsUpdate=!0,e}async function f({variant:e=`a`,maxAniso:t=8,vertexColors:r=!1,color:i=`#f4eae0`,normalStrength:o=1.28}={}){let{map:s,normalMap:c,roughnessMap:u}=await l(e,t);return d(new a({color:i,map:s,normalMap:c,normalScale:new n(o,o),roughnessMap:u,roughness:.95,metalness:0,vertexColors:r,envMapIntensity:1.08}),{cacheTag:`polyhaven-roof-${e}-${r?`vc`:`nvc`}`})}export{u as i,f as n,d as r,s as t};