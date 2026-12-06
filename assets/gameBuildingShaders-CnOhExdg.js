import{mt as e,ri as t,ui as n}from"./three-math-BIK3jXBq.js";import{Ut as r,dn as i}from"./three-Cb9jm0gg.js";var a=`#include <common>
varying vec3 vGbWorldPos;
varying vec3 vGbWorldNormal;`,o=`#include <project_vertex>
vec4 gbWp = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  gbWp = instanceMatrix * gbWp;
#endif
gbWp = modelMatrix * gbWp;
vGbWorldPos = gbWp.xyz;
vec3 gbN = normal;
#ifdef USE_INSTANCING
  gbN = mat3(instanceMatrix) * gbN;
#endif
vGbWorldNormal = normalize(mat3(modelMatrix) * gbN);`,s=`#include <common>
varying vec3 vGbWorldPos;
varying vec3 vGbWorldNormal;
float gbHash21(vec2 p) {
  p = mod(p, 289.0);
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float gbNoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = gbHash21(i);
  float b = gbHash21(i + vec2(1.0, 0.0));
  float c = gbHash21(i + vec2(0.0, 1.0));
  float d = gbHash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}`;function c(e,t){let n=typeof e.onBeforeCompile==`function`?e.onBeforeCompile.bind(e):null;e.onBeforeCompile=(e,r)=>{n&&n(e,r),t(e,r)}}function l(e,t){let n=typeof e.customProgramCacheKey==`function`?e.customProgramCacheKey.bind(e):null;e.customProgramCacheKey=()=>n?`${n()}|${t}`:t}function u(e,{grain:t=.12,mottle:n=.18,streaks:r=.2,underAo:i=.38,bump:u=.14,key:d=`wall`}={}){if(!e||e.userData?.gbWallEnhanced)return e;e.userData.gbWallEnhanced=!0;let f=typeof e.customProgramCacheKey==`function`?e.customProgramCacheKey.bind(e):null;return c(e,e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,a).replace(`#include <project_vertex>`,o),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,s).replace(`#include <map_fragment>`,`#include <map_fragment>
vec3 gbNA = abs(normalize(vGbWorldNormal));
vec2 gbP = mod(gbNA.y > 0.72 ? vGbWorldPos.xz : (gbNA.x > gbNA.z ? vGbWorldPos.zy : vGbWorldPos.xy), 256.0);
float gbG0 = gbNoise2(gbP * 14.0);
float gbG1 = gbNoise2(gbP * 5.2);
float gbG2 = gbNoise2(gbP * 1.65);
float gbG3 = gbNoise2(gbP * 0.42);
float gbSt1 = gbNoise2(vec2(gbP.x * 2.2, gbP.y * 0.22));
float gbSt2 = gbNoise2(vec2(gbP.x * 5.5, gbP.y * 0.34));
float gbStreakAmt = (1.0 - (gbSt1 * 0.65 + gbSt2 * 0.35)) * (1.0 - gbNA.y);
float gbNY = normalize(vGbWorldNormal).y;
vec3 gbAoCol = mix(vec3(${(1-i*.58).toFixed(3)}, ${(1-i*.62).toFixed(3)}, ${(1-i*.68).toFixed(3)}), vec3(1.03, 1.02, 1.00), smoothstep(-0.55, 0.15, gbNY)) * (1.0 + smoothstep(0.55, 0.95, gbNY) * 0.03);
float gbShade = 1.03 + (gbG0 - 0.5) * ${(t*.55).toFixed(3)} + (gbG1 - 0.5) * ${(t*.85).toFixed(3)} + (gbG2 - 0.5) * ${(n*.72).toFixed(3)} + (gbG3 - 0.5) * ${(n*.6).toFixed(3)} - gbStreakAmt * ${(r*.45).toFixed(3)};
float gbGrimeMix = clamp(gbStreakAmt * ${(r*.4).toFixed(3)} + (1.0 - gbG3) * 0.06, 0.0, 0.18);
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.91, 0.88, 0.82), gbGrimeMix);
diffuseColor.rgb *= clamp(gbShade, 0.86, 1.10) * gbAoCol;
float gbBumpH = gbG0 * 0.30 + gbG1 * 0.45 + gbG2 * 0.25;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + (gbG1 - 0.5) * 0.18 + (gbG2 - 0.5) * 0.12, 0.42, 0.98);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
float gbDistFade = mix(0.28, 1.0, smoothstep(110.0, 6.0, length(vViewPosition)));
if (gbDistFade > 0.01) {
  vec3 gbPosDx = dFdx(vViewPosition);
  vec3 gbPosDy = dFdy(vViewPosition);
  float gbHDx = dFdx(gbBumpH);
  float gbHDy = dFdy(gbBumpH);
  vec3 gbR1 = cross(gbPosDy, normal);
  vec3 gbR2 = cross(normal, gbPosDx);
  float gbDet = dot(gbPosDx, gbR1);
  if (abs(gbDet) > 1e-6) {
    vec3 gbSurfGrad = sign(gbDet) * (gbHDx * gbR1 + gbHDy * gbR2);
    normal = normalize(abs(gbDet) * normal - gbSurfGrad * (${u.toFixed(3)} * gbDistFade));
  }
}`)}),f?l(e,`gb-wall3-${d}`):e.customProgramCacheKey=()=>`gb-wall3-${d}`,e.needsUpdate=!0,e}function d(e,{key:t=`ground`}={}){if(!e||e.userData?.gbGroundEnhanced)return e;e.userData.gbGroundEnhanced=!0;let n=typeof e.customProgramCacheKey==`function`?e.customProgramCacheKey.bind(e):null;return c(e,e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,a).replace(`#include <project_vertex>`,o),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,s).replace(`#include <map_fragment>`,`#include <map_fragment>
vec2 gbGP = mod(vGbWorldPos.xz, 256.0);
float gbGd0 = gbNoise2(gbGP * 11.0);
float gbGd1 = gbNoise2(gbGP * 2.8);
float gbGd2 = gbNoise2(gbGP * 0.45);
float gbDryPatch = smoothstep(0.34, 0.78, gbGd2 * 0.65 + gbGd1 * 0.35);
vec3 gbDrySoil = vec3(0.62, 0.56, 0.44);
diffuseColor.rgb = mix(diffuseColor.rgb, gbDrySoil, gbDryPatch * 0.20);
float gbGdShade = 0.94 + gbGd0 * 0.11 + gbGd1 * 0.10;
diffuseColor.rgb *= clamp(gbGdShade, 0.86, 1.11);
float gbGdBump = gbGd0 * 0.55 + gbGd1 * 0.45;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
float gbGDistFade = mix(0.25, 1.0, smoothstep(95.0, 5.0, length(vViewPosition)));
if (gbGDistFade > 0.01) {
  vec3 gbGPosDx = dFdx(vViewPosition);
  vec3 gbGPosDy = dFdy(vViewPosition);
  float gbGHDx = dFdx(gbGdBump);
  float gbGHDy = dFdy(gbGdBump);
  vec3 gbGR1 = cross(gbGPosDy, normal);
  vec3 gbGR2 = cross(normal, gbGPosDx);
  float gbGDet = dot(gbGPosDx, gbGR1);
  if (abs(gbGDet) > 1e-6) {
    vec3 gbGSurfGrad = sign(gbGDet) * (gbGHDx * gbGR1 + gbGHDy * gbGR2);
    normal = normalize(abs(gbGDet) * normal - gbGSurfGrad * (0.14 * gbGDistFade));
  }
}`)}),n?l(e,`gb-gnd2-${t}`):e.customProgramCacheKey=()=>`gb-gnd2-${t}`,e.needsUpdate=!0,e}function f(e,{key:t=`roof`}={}){if(!e||e.userData?.gbRoofEnhanced)return e;e.userData.gbRoofEnhanced=!0,e.bumpScale=Math.max(e.bumpScale||0,.13);let n=typeof e.customProgramCacheKey==`function`?e.customProgramCacheKey.bind(e):null;return c(e,e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,a).replace(`#include <project_vertex>`,o),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,s).replace(`#include <map_fragment>`,`#include <map_fragment>
vec2 gbRP = mod(vGbWorldPos.xz, 256.0);
float gbTileVar = gbNoise2(gbRP * 2.6);
float gbMoss = gbNoise2(gbRP * 0.65);
float gbNY = normalize(vGbWorldNormal).y;
float gbV = (gbTileVar - 0.5) * 0.7 + (gbMoss - 0.5) * 0.5;
vec3 gbHue = vec3(1.06 + gbV * 0.09, 1.00 + gbV * 0.03, 0.94 - gbV * 0.06);
float gbMossShade = mix(0.89, 1.07, smoothstep(0.20, 0.80, gbMoss));
float gbEaveAo = mix(0.80, 1.05, smoothstep(-0.30, 0.25, gbNY));
diffuseColor.rgb *= gbHue * gbMossShade * gbEaveAo;`)}),n?l(e,`gb-roof2-${t}`):e.customProgramCacheKey=()=>`gb-roof2-${t}`,e.needsUpdate=!0,e}function p(e,{variant:t=`residential`,nightUniform:n={value:0},key:r=null}={}){if(!e||e.userData?.gbGlassEnhanced)return{mat:e,nightUniform:n};e.userData.gbGlassEnhanced=!0,e.userData.nightUniform=n,e.roughness=.07,e.metalness=.18,e.envMapIntensity=2.15;let i=t===`shopfront`,u=i?`2.6`:`1.45`,d=i?`2.8`:`2.6`,f=`gb-glass-${r||t}`,p=typeof e.customProgramCacheKey==`function`?e.customProgramCacheKey.bind(e):null;return c(e,e=>{e.uniforms.uGbNightGlow=n,e.vertexShader=e.vertexShader.replace(`#include <common>`,a).replace(`#include <project_vertex>`,o),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`${s}\nuniform float uGbNightGlow;`).replace(`#include <map_fragment>`,`#include <map_fragment>
vec3 gbN = normalize(vGbWorldNormal);
vec3 gbV = normalize(cameraPosition - vGbWorldPos);
vec3 gbT = abs(gbN.y) < 0.92 ? normalize(cross(vec3(0.0, 1.0, 0.0), gbN)) : vec3(1.0, 0.0, 0.0);
float gbUW = mod(dot(vGbWorldPos, gbT), 256.0);
float gbVW = mod(vGbWorldPos.y, 256.0);
vec2 gbCellSz = vec2(${u}, ${d});
vec2 gbCell = floor(vec2(gbUW, gbVW) / gbCellSz);
vec2 gbUvIn = fract(vec2(gbUW, gbVW) / gbCellSz);
float gbRnd = gbHash21(gbCell);
float gbRnd2 = gbHash21(gbCell + 17.3);

float gbVZ = max(0.25, abs(dot(gbV, gbN)));
vec3 gbB = cross(gbN, gbT);
vec2 gbPOff = vec2(dot(-gbV, gbT), dot(-gbV, gbB)) * (0.55 / gbVZ);
vec2 gbRoomUv = clamp(gbUvIn + gbPOff * 0.35, 0.0, 1.0);

vec3 gbRoomCol = mix(vec3(0.025, 0.042, 0.068), vec3(0.11, 0.095, 0.075), gbRnd * 0.72);
if (gbRoomUv.y > 0.78) {
  gbRoomCol = mix(gbRoomCol, vec3(0.19, 0.16, 0.13), 0.55);
}
${i?`
// Vitrines commerciales : étagères illuminées et profondeur boutique
float gbShelf = smoothstep(0.08, 0.0, abs(fract(gbRoomUv.y * 3.2) - 0.5));
float gbDisplay = step(0.18, gbRoomUv.x) * step(gbRoomUv.x, 0.86) * step(0.18, gbRoomUv.y) * step(gbRoomUv.y, 0.76);
gbRoomCol = mix(gbRoomCol, vec3(0.26, 0.22, 0.17), gbShelf * gbDisplay * 0.75);
float gbSpot = exp(-pow((gbRoomUv.x - 0.5) * 2.4, 2.0)) * smoothstep(0.15, 0.92, gbRoomUv.y);
gbRoomCol += vec3(0.16, 0.12, 0.08) * gbSpot * 0.65;
`:`
// Fenêtres résidentielles : stores vénitiens ou voilages latéraux
if (gbRnd > 0.58) {
  float gbBlindH = step(0.46, gbRoomUv.y);
  float gbSlats = 0.74 + 0.26 * sin(gbRoomUv.y * 74.0);
  gbRoomCol = mix(gbRoomCol, vec3(0.22, 0.20, 0.17) * gbSlats, gbBlindH * 0.78);
} else if (gbRnd < 0.35) {
  float gbCurtain = smoothstep(0.28, 0.06, gbRoomUv.x) + smoothstep(0.72, 0.94, gbRoomUv.x);
  gbRoomCol = mix(gbRoomCol, vec3(0.26, 0.23, 0.19), clamp(gbCurtain, 0.0, 1.0) * 0.68);
}
`}
float gbEdgeVig = smoothstep(0.0, 0.14, gbUvIn.x) * smoothstep(1.0, 0.86, gbUvIn.x) * smoothstep(0.0, 0.14, gbUvIn.y) * smoothstep(1.0, 0.86, gbUvIn.y);
gbRoomCol *= mix(0.42, 1.0, gbEdgeVig);

float gbNdv = max(dot(gbN, gbV), 0.0);
float gbFres = 0.09 + 0.91 * pow(1.0 - gbNdv, 3.8);
vec3 gbReflDir = reflect(-gbV, gbN);
vec3 gbDaySky = mix(vec3(0.68, 0.80, 0.92), vec3(0.24, 0.46, 0.74), clamp(gbReflDir.y * 1.5 + 0.15, 0.0, 1.0));
vec3 gbDuskSky = mix(vec3(0.88, 0.56, 0.36), vec3(0.22, 0.24, 0.42), clamp(gbReflDir.y * 1.5 + 0.15, 0.0, 1.0));
float gbDuskMix = clamp(uGbNightGlow * 1.4, 0.0, 1.0);
vec3 gbReflSky = mix(gbDaySky, gbDuskSky, gbDuskMix);
float gbCloud = gbNoise2(mod(gbReflDir.xz * 2.5 + vGbWorldPos.xz * 0.015, 256.0));
gbReflSky += vec3(0.14, 0.15, 0.16) * smoothstep(0.48, 0.82, gbCloud) * (1.0 - gbDuskMix * 0.5);
gbReflSky *= mix(1.0, 0.28, smoothstep(0.55, 1.0, uGbNightGlow));

diffuseColor.rgb = mix(gbRoomCol, gbReflSky, clamp(gbFres, 0.0, 0.94));`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
float gbLitMask = ${i?`0.82`:`step(0.42, gbRnd) * (0.55 + 0.45 * gbRnd2)`};
vec3 gbWarmTint = ${i?`vec3(1.0, 0.88, 0.68)`:`vec3(1.0, 0.76, 0.44)`};
float gbLampGrad = mix(0.45, 1.15, smoothstep(0.1, 0.85, gbRoomUv.y));
float gbGlowAmt = ${i?`(0.20 + uGbNightGlow * 1.65)`:`(0.04 + uGbNightGlow * 2.00)`};
totalEmissiveRadiance += gbWarmTint * gbLitMask * gbLampGrad * gbGlowAmt;`)}),p?l(e,f):e.customProgramCacheKey=()=>f,e.needsUpdate=!0,{mat:e,nightUniform:n}}function m(e,{key:t=`hedge`}={}){if(!e||e.userData?.gbHedgeEnhanced)return e;e.userData.gbHedgeEnhanced=!0;let n=typeof e.customProgramCacheKey==`function`?e.customProgramCacheKey.bind(e):null;return c(e,e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,a).replace(`#include <project_vertex>`,o),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,s).replace(`#include <map_fragment>`,`#include <map_fragment>
vec3 gbNA = abs(normalize(vGbWorldNormal));
vec2 gbP = mod(gbNA.y > 0.7 ? vGbWorldPos.xz : (gbNA.x > gbNA.z ? vGbWorldPos.zy : vGbWorldPos.xy), 256.0);
float gbLeaf1 = gbNoise2(gbP * 8.5);
float gbLeaf2 = gbNoise2(gbP * 21.0);
float gbDapple = gbNoise2(mod(vGbWorldPos.xz, 256.0) * 1.2);
float gbDepth = clamp(gbLeaf1 * 0.55 + gbLeaf2 * 0.45, 0.0, 1.0);
float gbNY = normalize(vGbWorldNormal).y;
float gbCrevice = mix(0.42, 1.14, smoothstep(0.18, 0.85, gbDepth));
float gbTopSun = mix(0.86, 1.16, smoothstep(-0.2, 0.55, gbNY));
vec3 gbLeafHue = mix(vec3(0.86, 0.96, 0.82), vec3(1.10, 1.04, 0.88), gbDapple);
diffuseColor.rgb *= gbCrevice * gbTopSun * gbLeafHue;`)}),n?l(e,`gb-hedge-${t}`):e.customProgramCacheKey=()=>`gb-hedge-${t}`,e.needsUpdate=!0,e}var h=null;function g(t=8){if(h)return h;let i=document.createElement(`canvas`);i.width=256,i.height=256;let a=document.createElement(`canvas`);a.width=256,a.height=256;let o=i.getContext(`2d`),s=a.getContext(`2d`);o.fillStyle=`#e6e6e6`,o.fillRect(0,0,256,256),s.fillStyle=`#c8c8c8`,s.fillRect(0,0,256,256),o.strokeStyle=`#ffffff`,o.lineWidth=22,o.strokeRect(11,11,234,234),s.strokeStyle=`#ececec`,s.lineWidth=22,s.strokeRect(11,11,234,234),o.strokeStyle=`#9a9a9a`,o.lineWidth=3,o.strokeRect(23,23,210,210),s.strokeStyle=`#505050`,s.lineWidth=4,s.strokeRect(23,23,210,210);let c=204/18;for(let e=0;e<18;e++){let t=26+e*c;Math.abs(t+c*.5-128)<10||(o.fillStyle=`#f2f2f2`,o.fillRect(26,t,204,c*.58),o.fillStyle=`#808080`,o.fillRect(26,t+c*.58,204,c*.42),s.fillStyle=`#e0e0e0`,s.fillRect(26,t,204,c*.55),s.fillStyle=`#383838`,s.fillRect(26,t+c*.55,204,c*.45))}o.fillStyle=`#ffffff`,o.fillRect(22,119,212,18),o.fillStyle=`#999999`,o.fillRect(22,136,212,3),s.fillStyle=`#f0f0f0`,s.fillRect(22,119,212,18);for(let e of[38,204])o.fillStyle=`#363a40`,o.fillRect(10,e,78,12),s.fillStyle=`#ffffff`,s.fillRect(10,e,78,12);let l=new r(i);l.colorSpace=n,l.wrapS=l.wrapT=e,l.anisotropy=Math.min(8,t),l.userData.shared=!0;let u=new r(a);return u.colorSpace=``,u.wrapS=u.wrapT=e,u.anisotropy=Math.min(8,t),u.userData.shared=!0,h={map:l,bumpMap:u},h}var _=null;function v(t=8){if(_)return _;let i=document.createElement(`canvas`);i.width=256,i.height=512;let a=document.createElement(`canvas`);a.width=256,a.height=512;let o=i.getContext(`2d`),s=a.getContext(`2d`);o.fillStyle=`#5a3b26`,o.fillRect(0,0,256,512),s.fillStyle=`#c8c8c8`,s.fillRect(0,0,256,512);for(let e=0;e<256;e+=6){let t=Math.sin(e*.37)*8|0;o.fillStyle=`rgb(${88+t},${58+Math.round(t*.7)},${38+Math.round(t*.5)})`,o.fillRect(e,0,5,512)}o.strokeStyle=`#332014`,o.lineWidth=22,o.strokeRect(11,11,234,490),s.strokeStyle=`#f2f2f2`,s.lineWidth=22,s.strokeRect(11,11,234,490),o.fillStyle=`#1d3242`,o.fillRect(42,40,172,180);let c=o.createLinearGradient(42,40,214,220);c.addColorStop(0,`rgba(180,220,248,0.34)`),c.addColorStop(.55,`rgba(40,65,90,0.08)`),c.addColorStop(1,`rgba(15,25,36,0.45)`),o.fillStyle=c,o.fillRect(42,40,172,180),s.fillStyle=`#303030`,s.fillRect(42,40,172,180),o.strokeStyle=`#e5ded2`,o.lineWidth=8,o.strokeRect(42,40,172,180),o.fillStyle=`#e5ded2`,o.fillRect(124,40,8,180),o.fillRect(42,126,172,8),s.fillStyle=`#d8d8d8`,s.fillRect(124,40,8,180),s.fillRect(42,126,172,8);for(let[e,t]of[[36,82],[138,82]])o.fillStyle=`#3c2516`,o.fillRect(e,258,t,186),o.fillStyle=`#6c472f`,o.fillRect(e+8,266,t-16,170),o.strokeStyle=`#855a3d`,o.lineWidth=3,o.strokeRect(e+10,268,t-20,166),s.fillStyle=`#505050`,s.fillRect(e,258,t,186),s.fillStyle=`#e8e8e8`,s.fillRect(e+8,266,t-16,170);o.fillStyle=`#7e8690`,o.fillRect(22,468,212,24),s.fillStyle=`#ececec`,s.fillRect(22,468,212,24),o.fillStyle=`#e0b84e`,o.fillRect(214,232,12,34),o.fillRect(200,244,22,8),s.fillStyle=`#ffffff`,s.fillRect(214,232,12,34);let l=new r(i);l.colorSpace=n,l.wrapS=l.wrapT=e,l.anisotropy=Math.min(8,t),l.userData.shared=!0;let u=new r(a);return u.colorSpace=``,u.wrapS=u.wrapT=e,u.anisotropy=Math.min(8,t),u.userData.shared=!0,_={map:l,bumpMap:u},_}var y=null;function b(e=8){if(y)return y;let i=document.createElement(`canvas`);i.width=256,i.height=256;let a=document.createElement(`canvas`);a.width=256,a.height=256;let o=i.getContext(`2d`),s=a.getContext(`2d`);for(let e=0;e<16;e++){let t=e*16;o.fillStyle=`#f4f6f8`,o.fillRect(t,0,10.4,256),o.fillStyle=`#d4dae0`,o.fillRect(t+10.4,0,5.6,256),s.fillStyle=`#eaeaea`,s.fillRect(t,0,10.4,256),s.fillStyle=`#484848`,s.fillRect(t+10.4,0,5.6,256)}for(let e of[0,128])o.fillStyle=`#b4bcc4`,o.fillRect(0,e,256,3),s.fillStyle=`#303030`,s.fillRect(0,e,256,3);let c=new r(i);c.colorSpace=n,c.wrapS=c.wrapT=t,c.repeat.set(6,2),c.anisotropy=Math.min(8,e),c.userData.shared=!0;let l=new r(a);return l.colorSpace=``,l.wrapS=l.wrapT=t,l.repeat.set(6,2),l.anisotropy=Math.min(8,e),l.userData.shared=!0,y={map:c,bumpMap:l},y}var x=null;function S(){if(x&&!x.userData?.disposed)return x;let t=document.createElement(`canvas`);t.width=t.height=128;let a=t.getContext(`2d`);a.clearRect(0,0,128,128);let o=a.createRadialGradient(64,64,15.36,64,64,62.72);o.addColorStop(0,`rgba(14, 16, 18, 0.52)`),o.addColorStop(.55,`rgba(14, 16, 18, 0.28)`),o.addColorStop(1,`rgba(14, 16, 18, 0.0)`),a.fillStyle=o,a.fillRect(0,0,128,128);let s=new r(t);return s.colorSpace=n,s.wrapS=s.wrapT=e,s.userData.shared=!0,x=new i({map:s,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),x.userData.shared=!0,x}export{u as a,S as c,f as i,g as l,d as n,b as o,m as r,v as s,p as t};