import"./three-math-B6IS4Y1A.js";import{_ as e,a as t,b as n,h as r,l as i,m as a,r as o,y as s}from"./landmarks-Co7W4aAH.js";var c=()=>{let e=r(512),n=e.getContext(`2d`),s=a(909);n.fillStyle=i(215),n.fillRect(0,0,512,512);for(let e=0;e<512;e++)n.fillStyle=`rgba(${s()<.5?`0,0,0`:`255,255,255`},${.02+s()*.07})`,n.fillRect(e,0,1,512);return t(e,26,18,70,!0,.22,21),t(e,14,14,50,!1,.1,22),o(e,26,23),{col:e,period:1}},l=()=>{let e=r(256),n=e.getContext(`2d`);a(515),n.fillStyle=i(228),n.fillRect(0,0,256,256);for(let e=0;e<256;e+=4)n.fillStyle=`rgba(0,0,0,0.10)`,n.fillRect(e,0,1,256),n.fillRect(0,e,256,1),n.fillStyle=`rgba(255,255,255,0.08)`,n.fillRect(e+2,0,1,256);return t(e,14,24,60,!0,.07,31),o(e,16,32),{col:e,period:.25}},u=()=>{let e=r(512),n=e.getContext(`2d`);return n.fillStyle=i(210),n.fillRect(0,0,512,512),t(e,90,6,26,!0,.3,41),t(e,70,6,22,!1,.22,42),t(e,20,40,100,!0,.12,43),o(e,40,44),{col:e,period:1.5}},d=()=>{let e=r(512),n=e.getContext(`2d`),s=a(707);n.fillStyle=i(95),n.fillRect(0,0,512,512);for(let e=0;e<120;e++){let e=s()*512,t=s()*512,r=18+s()*40,a=14+s()*30,o=s()*Math.PI,c=150+s()*90;for(let s of[-512,0,512])for(let l of[-512,0,512])n.beginPath(),n.ellipse(e+s,t+l,r,a,o,0,2*Math.PI),n.fillStyle=i(c),n.fill()}return t(e,40,20,80,!0,.14,51),o(e,40,52),{col:e,period:2}},f=[[`beacon`,/feu_de_port/],[`rock`,/digue_enrochement/],[`concrete`,/quai_beton|jetee_beton|cale_mise/],[`metal`,/lampadaire|borne_incendie|borne_services|echelle|remorque|chandelle|rack_velos|poubelle|douche|filet_volley/],[`fabric`,/parasol|serviette|drapeau|ballon/],[`plastic`,/bouee|corps_mort|cordon/],[`foliage`,/pin_maritime|chene|peuplier|ajonc|fougere|roseaux|jonc|sagittaire|lobelie|isoete|littorelle|characee|lagarosiphon|pelouse|cresson/],[`wood`,/banc|ponton|passerelle|palissade|lisse|ganivelle|piquet|pieu|bitte|borne_bois|table_pique|transat|bain_de_soleil|cabine|poste_secours|panneau|souche|tronc|pirogue|mobil_home/]],p={wood:{maps:()=>n(1,91),gain:1.18,strength:.9,roughness:.86,aoH:.75,aoAmt:.24,roughVar:.26},concrete:{maps:()=>e(4,3,111),gain:1.15,strength:.9,roughness:.92,frontOnly:!0,aoH:.9,aoAmt:.26,roughVar:.22},rock:{maps:d,gain:1.45,strength:1,roughness:.94,frontOnly:!0,aoH:.8,aoAmt:.3,roughVar:.3},metal:{maps:c,gain:1.1,strength:.75,roughness:.42,metalness:.48,frontOnly:!0,aoH:.6,aoAmt:.18,roughVar:.28},fabric:{maps:l,gain:1.1,strength:.6,roughness:.85,sway:.045,aoH:.5,aoAmt:.14,roughVar:.12},foliage:{maps:u,gain:1.15,strength:.6,roughness:.88,sway:.065,aoH:1.4,aoAmt:.28,roughVar:.18},plastic:{roughness:.28,metalness:.05,frontOnly:!0,wetBase:!0},beacon:{roughness:.32,metalness:.35,frontOnly:!0,emissivePulse:!0}},m=e=>{for(let[t,n]of f)if(n.test(e))return t;return null};function h(e){let t=globalThis.__LAKE_TSL__;if(t?.createDecorNodeMaterials)return t.createDecorNodeMaterials(e);let n=new Map,r=[],i={value:0},a=t=>{let n=p[t],a=e.clone();a.roughness=n.roughness??e.roughness,a.metalness=n.metalness??e.metalness,n.frontOnly&&(a.side=0);let o=n.sway||0,c=n.aoH||.7,l=n.aoAmt||.18,u=n.roughVar||0;if(n.maps){let{col:e,period:t}=n.maps(),d=s(e,t,!0);r.push(d);let f={uDetail:{value:d},uScale:{value:1/t},uGain:{value:n.gain},uStrength:{value:n.strength},uTime:i,uSway:{value:o},uAoH:{value:c},uAoAmt:{value:l},uRoughVar:{value:u}};a.onBeforeCompile=e=>{Object.assign(e.uniforms,f),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vObjP;
uniform float uTime, uSway;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vObjP = position;
if (uSway > 0.001 && position.y > 0.35) {
  vec4 wOrig = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  #ifdef USE_INSTANCING
    wOrig = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  #endif
  float ph = wOrig.x * 0.17 + wOrig.z * 0.23 + uTime * 1.45;
  float hFac = min((position.y - 0.35) * 0.35, 1.6);
  transformed.x += sin(ph) * uSway * hFac;
  transformed.z += cos(ph * 0.83) * uSway * 0.7 * hFac;
}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vObjP;
uniform sampler2D uDetail;
uniform float uScale, uGain, uStrength, uAoH, uAoAmt, uRoughVar;`).replace(`#include <color_fragment>`,`#include <color_fragment>
float _decorDetailLum = 0.5;
{
  vec3 an = abs(normalize(cross(dFdx(vObjP), dFdy(vObjP))));
  an = pow(an, vec3(4.0)); an /= (an.x + an.y + an.z + 1e-5);
  vec3 tx = texture2D(uDetail, vObjP.zy * uScale).rgb * an.x
          + texture2D(uDetail, vObjP.xz * uScale).rgb * an.y
          + texture2D(uDetail, vObjP.xy * uScale).rgb * an.z;
  _decorDetailLum = dot(tx, vec3(0.30, 0.59, 0.11));
  float contactAO = mix(1.0 - uAoAmt, 1.04, smoothstep(0.0, uAoH, max(vObjP.y, 0.0)));
  diffuseColor.rgb *= mix(vec3(1.0), tx * uGain, uStrength) * contactAO;
}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + (0.5 - _decorDetailLum) * uRoughVar, 0.14, 0.98);`)},a.customProgramCacheKey=()=>`decor-triplanar`}else if(n.wetBase||n.emissivePulse){let e={uTime:i,uWetBase:{value:+!!n.wetBase},uBeacon:{value:+!!n.emissivePulse}};a.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vObjP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vObjP = position;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vObjP;
uniform float uTime, uWetBase, uBeacon;`).replace(`#include <color_fragment>`,`#include <color_fragment>
if (uWetBase > 0.5) {
  float wet = 1.0 - smoothstep(0.0, 0.24, max(vObjP.y, 0.0));
  diffuseColor.rgb *= mix(1.0, 0.72, wet);
}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
if (uBeacon > 0.5 && vObjP.y > 1.8) {
  float pulse = 0.55 + 0.45 * sin(uTime * 2.6);
  totalEmissiveRadiance += diffuseColor.rgb * (1.25 * pulse);
}`)},a.customProgramCacheKey=()=>`decor-plastic`}return a};return{forModel(t){let r=m(t);return r?(n.has(r)||n.set(r,a(r)),n.get(r)):e},setTime(e){i.value=e},dispose(){for(let e of r)e.dispose();r.length=0;for(let e of n.values())e.map?.dispose?.(),e.dispose();n.clear()}}}export{m as n,h as t};