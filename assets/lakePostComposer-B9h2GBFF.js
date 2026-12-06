const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/EffectComposer-CGoO99XM.js","assets/three-post-DbeEKtZ6.js","assets/three-math-BIK3jXBq.js","assets/three-Cb9jm0gg.js","assets/rolldown-runtime-DK3Fl9T5.js","assets/three-addons-DJcE5pQI.js","assets/RenderPass-D6qwk0rb.js","assets/ShaderPass-CcuLMrln.js","assets/UnrealBloomPass-DjQJfYY5.js","assets/OutputPass-DS4heYrm.js","assets/GTAOPass-AClb5VlB.js","assets/SMAAPass-DuLbPjdZ.js"])))=>i.map(i=>d[i]);
import{t as e}from"./tiltShiftPost-kFeUknmx.js";import{Qt as t,_r as n,gn as r,j as i,ji as a,k as o}from"./three-math-BIK3jXBq.js";import{Vn as s}from"./three-Cb9jm0gg.js";import{t as c}from"./preload-helper-7y9sWmk5.js";var l=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,u=`
precision highp float;

uniform sampler2D tDiffuse;
uniform vec2 uTexel;
uniform float uFocusY;
uniform float uBandHalf;
uniform float uFalloff;
uniform float uMaxBlurPx;
uniform float uStrength;
uniform float uVibrance;
uniform float uVignette;

varying vec2 vUv;

const vec2 VOGEL_16[16] = vec2[16](
  vec2( 0.1768,  0.0000),
  vec2(-0.1842,  0.1680),
  vec2( 0.0268, -0.3049),
  vec2( 0.2512,  0.2449),
  vec2(-0.3956, -0.0445),
  vec2( 0.2966, -0.3204),
  vec2( 0.0195,  0.4765),
  vec2(-0.4272,  0.2896),
  vec2( 0.5469,  0.0566),
  vec2(-0.3086, -0.4932),
  vec2(-0.1848,  0.5866),
  vec2( 0.5625, -0.3125),
  vec2(-0.6656, -0.0975),
  vec2( 0.3695,  0.5944),
  vec2( 0.0518, -0.7273),
  vec2(-0.5646,  0.4959)
);

vec3 safeSampleHdr(vec2 uv) {
  vec3 c = texture2D(tDiffuse, clamp(uv, vec2(0.0005), vec2(0.9995))).rgb;
  // Protège la pyramide mip HalfFloat d'UnrealBloomPass contre tout NaN/Inf ou reflet spéculaire extrême
  if (!(c.r >= 0.0) || !(c.g >= 0.0) || !(c.b >= 0.0)) return vec3(0.0);
  return min(c, vec3(14.0));
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  float dist = abs(vUv.y - uFocusY);
  float coc = smoothstep(uBandHalf, uBandHalf + max(uFalloff, 0.04), dist) * uStrength;
  float radiusPx = coc * uMaxBlurPx;

  vec3 col;
  if (radiusPx < 0.35) {
    col = safeSampleHdr(vUv);
  } else {
    float ang = hash12(gl_FragCoord.xy) * 6.2831853;
    float ca = cos(ang);
    float sa = sin(ang);
    mat2 rot = mat2(ca, -sa, sa, ca);
    vec2 stepUv = uTexel * radiusPx;

    vec3 center = safeSampleHdr(vUv);
    vec3 acc = center * 1.35;
    float wSum = 1.35;

    for (int i = 0; i < 16; i++) {
      vec2 off = (rot * VOGEL_16[i]) * stepUv;
      vec3 s = safeSampleHdr(vUv + off);
      float luma = dot(s, vec3(0.2126, 0.7152, 0.0722));
      // Pondération bokeh HDR modérée pour faire scintiller l'eau sans écraser le seuil Bloom
      float highlightW = 1.0 + 0.34 * coc * smoothstep(0.65, 2.4, luma);
      acc += s * highlightW;
      wSum += highlightW;
    }
    col = acc / wSum;

    float caShift = coc * 0.0011;
    if (caShift > 0.00015) {
      vec2 dir = (vUv - vec2(0.5)) * caShift;
      col.r = mix(col.r, safeSampleHdr(vUv + dir).r, 0.42);
      col.b = mix(col.b, safeSampleHdr(vUv - dir).b, 0.42);
    }
  }

  if (uStrength > 0.001) {
    float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
    float sat = max(max(col.r, col.g), col.b) - min(min(col.r, col.g), col.b);
    float vib = uVibrance * min(uStrength, 1.0) * (1.0 - clamp(sat * 1.4, 0.0, 1.0));
    col = mix(vec3(luma), col, 1.0 + vib);

    vec2 vc = (vUv - vec2(0.5)) * vec2(1.08, 0.94);
    float vig = 1.0 - uVignette * min(uStrength, 1.0) * smoothstep(0.32, 0.86, length(vc));
    col *= vig;
  }

  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
}
`;function d({hour:e=17,userBloom:t=1,introActive:n=!1,introReveal:r=!1,isLakeOnly:a=!1}={}){let o=Math.max(0,Math.min(1.5,Number(t)||0));if(o<=.005||n&&!r)return{enabled:!1,strength:0,radius:.42,threshold:1.08};let s=((Number(e)||17)%24+24)%24,c=i.smoothstep(s,6.2,7.3)*(1-i.smoothstep(s,7.9,9.4)),l=i.smoothstep(s,17.4,19.2)*(1-i.smoothstep(s,20,20.9)),u=Math.max(c,l),d=i.smoothstep(s,6.9,8.8)*(1-i.smoothstep(s,19.3,20.5)),f=Math.max(0,1-d-.55*u),p=.09+.095*u+.15*f,m=1.14-.12*u-.24*f,h=.36+.09*u+.14*f;n&&(p*=.65),a&&(p*=.85);let g=+Math.min(.42,p*o).toFixed(4);return{enabled:g>.004,strength:g,radius:+h.toFixed(3),threshold:+m.toFixed(3)}}function f({xrPresenting:e=!1,postEnabled:t=!0,tiltStrength:n=0,bloomStrength:r=0,gtaoActive:i=!1}={}){return e||!t?!0:n<=.005&&r<=.004&&!i}function p(e,t={},{integrated:n=!1,isMobile:r=!1,isOrtho:i=!1,introActive:a=!1,userGtao:o=!0}={}){return Number.isFinite(t.emaDt)||(t.emaDt=16.6),typeof t.degraded!=`boolean`&&(t.degraded=!1),Number.isFinite(t.slowFrames)||(t.slowFrames=0),Number.isFinite(t.fastFrames)||(t.fastFrames=0),e>0&&e<110&&(t.emaDt+=(e-t.emaDt)*.08),n||r||i||a||!o?!1:(t.degraded?t.emaDt<16.5?(t.fastFrames+=1,t.fastFrames>90&&(t.degraded=!1,t.slowFrames=0)):t.fastFrames=Math.max(0,t.fastFrames-2):t.emaDt>25.5?(t.slowFrames+=1,t.slowFrames>36&&(t.degraded=!0,t.fastFrames=0)):t.slowFrames=Math.max(0,t.slowFrames-2),!t.degraded)}function m(m,h,g,{integrated:_=!1,isMobile:v=!1,postEnabled:y=!0,tiltIntensity:b=1,bloomIntensity:x=1,gtaoEnabled:S=null}={}){let C=!_&&!v&&!!m.capabilities?.isWebGL2,w=!!y,T=i.clamp(Number.isFinite(b)?b:1,0,1.5),E=i.clamp(Number.isFinite(x)?x:1,0,1.5),D=(S==null||!!S)&&C,O=w?T:0,k=.43,A={enabled:!1,strength:0,radius:.42,threshold:1.08},j=!1,M={emaDt:16.6,degraded:!1,slowFrames:0,fastFrames:0},N=!1,P=!1,F=null,I=null,L=null,R=null,z=null,B=null,V=null,H=null,U=new o,W=()=>{if(!z)return;m.getDrawingBufferSize(U);let e=Math.max(1,Math.round(U.x)),t=Math.max(1,Math.round(U.y));z.uniforms.uTexel.value.set(1/e,1/t)};return{ready:(async()=>{let[{EffectComposer:e},{RenderPass:i},{ShaderPass:d},{UnrealBloomPass:f},{OutputPass:p},y,b]=await Promise.all([c(()=>import(`./EffectComposer-CGoO99XM.js`),__vite__mapDeps([0,1,2,3,4,5])),c(()=>import(`./RenderPass-D6qwk0rb.js`),__vite__mapDeps([6,1,2,3,4,5])),c(()=>import(`./ShaderPass-CcuLMrln.js`),__vite__mapDeps([7,1,2,3,4,5])),c(()=>import(`./UnrealBloomPass-DjQJfYY5.js`),__vite__mapDeps([8,1,2,3,4,5])),c(()=>import(`./OutputPass-DS4heYrm.js`),__vite__mapDeps([9,1,2,3,4,5])),C?c(()=>import(`./GTAOPass-AClb5VlB.js`),__vite__mapDeps([10,1,2,3,4,5])):Promise.resolve(null),_&&!v?c(()=>import(`./SMAAPass-DuLbPjdZ.js`),__vite__mapDeps([11,1,2,3,4,5])):Promise.resolve(null)]);if(P)return null;let x=!!m.capabilities?.isWebGL2,S=!!(x&&(m.extensions?.has?.(`EXT_color_buffer_half_float`)||m.extensions?.has?.(`EXT_color_buffer_float`))),w=!_&&!v&&x?Math.min(4,m.capabilities?.maxSamples||4):0,T=m.getPixelRatio()||1,E=Math.max(1,window.innerWidth||1),k=Math.max(1,window.innerHeight||1),A=Math.max(1,Math.round(E*T)),j=Math.max(1,Math.round(k*T));if(I=new s(A,j,{type:S?t:a,minFilter:r,magFilter:r,format:n,depthBuffer:!0,stencilBuffer:!1,samples:w}),F=new e(m,I),F.setPixelRatio(T),F.setSize(E,k),L=new i(h,g),F.addPass(L),y?.GTAOPass){let e=Math.max(1,Math.round(A*.5)),t=Math.max(1,Math.round(j*.5));R=new y.GTAOPass(h,g,e,t);let n=R.setSize.bind(R);R.setSize=(e,t)=>{n(Math.max(1,Math.round(e*.5)),Math.max(1,Math.round(t*.5)))},R.output=y.GTAOPass.OUTPUT.Default,R.blendIntensity=.62,R.updateGtaoMaterial({radius:.42,distanceExponent:1.4,thickness:1,scale:1,samples:12,distanceFallOff:1}),R.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:4,rings:2,samples:12}),R._overrideVisibility=function(){let e=this._visibilityCache;this.scene.traverse(t=>{if(!t.visible)return;let n=t.material,r=n&&!Array.isArray(n)&&(n.transparent&&n.depthWrite===!1||n.side===1&&n.depthWrite===!1);(t.isPoints||t.isLine||t.isLine2||t.userData?.noAO||r)&&(t.visible=!1,e.push(t))})},R.enabled=D,F.addPass(R)}return z=new d({name:`LakeLinearHdrTiltShiftShader`,uniforms:{tDiffuse:{value:null},uTexel:{value:new o(1/A,1/j)},uFocusY:{value:.43},uBandHalf:{value:.2},uFalloff:{value:.26},uMaxBlurPx:{value:5.4*T},uStrength:{value:O},uVibrance:{value:.14},uVignette:{value:.13}},vertexShader:l,fragmentShader:u}),F.addPass(z),B=new f(new o(A,j),.16,.44,1.04),F.addPass(B),b?.SMAAPass&&w===0&&(V=new b.SMAAPass,F.addPass(V)),H=new p,F.addPass(H),N=!0,F})().catch(e=>(console.warn(`[lakePostComposer] fallback rendu direct:`,e),null)),isReady:()=>N&&!!F,canUseGtao:()=>C,update:({camY:t=60,camDist:n=200,pitchRad:r=.25,hour:i=17,walking:a=!1,isOrtho:o=!1,isLakeOnly:s=!1,introActive:c=!1,introReveal:l=!1}={},u=16)=>{if(!w){O=0,A={enabled:!1,strength:0,radius:.42,threshold:1.08},j=!1;return}let f=e({camY:t,camDist:n,pitchRad:r,walking:a,introActive:c,introReveal:l,userIntensity:T}),h=1-Math.exp(-Math.min(u,60)/140);if(O+=(f.strength-O)*h,k+=(f.focusY-k)*h,A=d({hour:i,userBloom:E,introActive:c,introReveal:l,isLakeOnly:s}),j=!!R&&p(u,M,{integrated:_,isMobile:v,isOrtho:o,introActive:c,userGtao:D}),z){let e=m.getPixelRatio()||1;z.uniforms.uStrength.value=O,z.uniforms.uFocusY.value=k,z.uniforms.uBandHalf.value=f.bandHalf,z.uniforms.uFalloff.value=f.falloff,z.uniforms.uMaxBlurPx.value=f.maxBlurPx*e,z.enabled=O>.005||A.enabled}B&&(B.enabled=A.enabled,B.strength=A.strength,B.radius=A.radius,B.threshold=A.threshold),R&&(R.enabled=j)},render:(e,t,n=null)=>{if(!N||!F)n?n(e,t):m.render(e,t);else if(f({xrPresenting:!!m.xr?.isPresenting,postEnabled:w,tiltStrength:O,bloomStrength:A.strength,gtaoActive:j}))m.render(e,t);else{L.scene=e,L.camera=t,R&&(R.scene=e,R.camera=t),W();try{F.render()}catch{m.setRenderTarget(null),m.render(e,t)}}},setSize:(e,t,n=m.getPixelRatio()||1)=>{if(!F)return;let r=Math.max(1,Math.round(e)),i=Math.max(1,Math.round(t));F.setPixelRatio(n),F.setSize(r,i),W()},setPostEnabled:e=>{w=!!e},isPostEnabled:()=>w,setTiltIntensity:e=>{T=i.clamp(Number(e)||0,0,1.5)},getTiltIntensity:()=>T,setBloomIntensity:e=>{E=i.clamp(Number(e)||0,0,1.5)},getBloomIntensity:()=>E,setGtaoEnabled:e=>{D=!!e&&C},isGtaoEnabled:()=>D,getState:()=>({ready:N,enabled:w,bypassed:f({xrPresenting:!!m.xr?.isPresenting,postEnabled:w,tiltStrength:O,bloomStrength:A.strength,gtaoActive:j}),tiltStrength:+O.toFixed(3),bloomStrength:A.strength,bloomThreshold:A.threshold,gtaoActive:j,gtaoDegraded:M.degraded,emaDt:+M.emaDt.toFixed(1),samples:I?.samples??0,passes:F?F.passes.filter(e=>e.enabled).map(e=>e.constructor.name):[]}),dispose:()=>{P=!0,N=!1,R?.dispose?.(),z?.dispose?.(),B?.dispose?.(),V?.dispose?.(),H?.dispose?.(),F?.dispose?.(),I?.dispose?.(),F=null,I=null}}}export{m as createLakePostComposer};