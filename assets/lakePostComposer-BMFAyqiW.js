const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/EffectComposer-7xYGtE6z.js","assets/three-post-ConSWuvN.js","assets/three-math-B6IS4Y1A.js","assets/three-DxSktQ2r.js","assets/rolldown-runtime-DK3Fl9T5.js","assets/three-addons-D08vpAXJ.js","assets/RenderPass-D3NCWajc.js","assets/ShaderPass-CZ45DAsU.js","assets/UnrealBloomPass-B4HpjcMa.js","assets/OutputPass-DVgMBb8I.js","assets/GTAOPass-0UQBRE1Z.js","assets/SMAAPass-BJ-LcHxY.js"])))=>i.map(i=>d[i]);
import{t as e}from"./tiltShiftPost-BScc63Ho.js";import{$t as t,Mi as n,_n as r,j as i,k as a,vr as o}from"./three-math-B6IS4Y1A.js";import{Wn as s}from"./three-DxSktQ2r.js";import{t as c}from"./preload-helper-7y9sWmk5.js";var l=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,u={blurFrac:.011,band:.72,falloff:1.3,bokeh:.55,vibrance:.2,vignette:.15,contrast:.07};typeof window<`u`&&(window.__tiltLook=u);var d=`
precision highp float;
uniform sampler2D tDiffuse;
uniform vec2 uTexel;
uniform float uFocusY;
uniform float uBandHalf;
uniform float uFalloff;
uniform float uMaxBlurPx;
uniform float uStrength;
uniform float uBokeh;      // poids des hautes lumières dans le flou (reflets d'eau → disques crémeux)
varying vec2 vUv;

vec3 safeSampleHdr(vec2 uv) {
  vec3 c = texture2D(tDiffuse, clamp(uv, vec2(0.0005), vec2(0.9995))).rgb;
  if (!(c.r >= 0.0) || !(c.g >= 0.0) || !(c.b >= 0.0)) return vec3(0.0);
  return min(c, vec3(14.0));
}

float tiltCoc(float y) {
  bool isFg = y < uFocusY;
  float band = isFg ? uBandHalf * 1.55 : uBandHalf;
  float fall = isFg ? max(uFalloff * 1.25, 0.06) : max(uFalloff, 0.04);
  float fgWeight = isFg ? 0.32 : 1.0;
  float c = smoothstep(band, band + fall, abs(y - uFocusY));
  return c * c * (3.0 - 2.0 * c) * uStrength * fgWeight; // sortie douce et premier plan préservé
}

// Gaussienne 25 prises le long de dir (en pixels), sigma proportionnel au rayon de flou
vec3 gaussBlur(vec2 uv, vec2 dir, float radiusPx) {
  if (radiusPx < 0.3) return safeSampleHdr(uv);
  float sigma = max(radiusPx * 0.6, 0.45);
  float stepPx = (2.7 * sigma) / 12.0;
  float inv2s2 = 0.5 / (sigma * sigma);
  vec3 acc = vec3(0.0);
  float wSum = 0.0;
  for (int i = -12; i <= 12; i++) {
    float x = float(i) * stepPx;
    vec3 s = safeSampleHdr(uv + dir * (x * uTexel));
    float lum = dot(s, vec3(0.2126, 0.7152, 0.0722));
    float w = exp(-x * x * inv2s2) * (1.0 + uBokeh * min(max(lum - 0.85, 0.0), 3.0));
    acc += s * w;
    wSum += w;
  }
  return acc / wSum;
}
`,f=d+`
void main() {
  float radiusPx = tiltCoc(vUv.y) * uMaxBlurPx;
  gl_FragColor = vec4(gaussBlur(vUv, vec2(1.0, 0.0), radiusPx), 1.0);
}
`,p=d+`
uniform float uVibrance;
uniform float uVignette;
uniform float uContrast;   // micro-contraste « maquette » autour du gris moyen (espace linéaire)

void main() {
  float coc = tiltCoc(vUv.y);
  float radiusPx = coc * uMaxBlurPx;
  vec3 col = gaussBlur(vUv, vec2(0.0, 1.0), radiusPx);

  // Aberration chromatique très légère, seulement dans le flou
  float caShift = coc * 0.0007;
  if (caShift > 0.00012) {
    vec2 dir = (vUv - vec2(0.5)) * caShift;
    col.r = mix(col.r, safeSampleHdr(vUv + dir).r, 0.3);
    col.b = mix(col.b, safeSampleHdr(vUv - dir).b, 0.3);
  }

  if (uStrength > 0.001) {
    float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
    float sat = max(max(col.r, col.g), col.b) - min(min(col.r, col.g), col.b);
    float vib = uVibrance * min(uStrength, 1.0) * (1.0 - clamp(sat * 1.4, 0.0, 1.0));
    col = mix(vec3(luma), col, 1.0 + vib);

    vec2 vc = (vUv - vec2(0.5)) * vec2(1.08, 0.94);
    float vig = 1.0 - uVignette * min(uStrength, 1.0) * smoothstep(0.32, 0.86, length(vc));
    col *= vig;

    // contraste photographique doux : pente > 1 autour du gris moyen 0.18, en log (aucune saturation dure)
    float ct = uContrast * min(uStrength, 1.0);
    col = 0.18 * pow(max(col, vec3(1e-5)) / 0.18, vec3(1.0 + ct));
  }

  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
}
`;function m({hour:e=17,userBloom:t=1,introActive:n=!1,introReveal:r=!1,isLakeOnly:a=!1}={}){let o=Math.max(0,Math.min(1.5,Number(t)||0));if(o<=.005||n&&!r)return{enabled:!1,strength:0,radius:.42,threshold:1.08};let s=((Number(e)||17)%24+24)%24,c=i.smoothstep(s,6.2,7.3)*(1-i.smoothstep(s,7.9,9.4)),l=i.smoothstep(s,17.4,19.2)*(1-i.smoothstep(s,20,20.9)),u=Math.max(c,l),d=i.smoothstep(s,6.9,8.8)*(1-i.smoothstep(s,19.3,20.5)),f=Math.max(0,1-d-.55*u),p=.09+.095*u+.15*f,m=1.14-.12*u-.24*f,h=.36+.09*u+.14*f;n&&(p*=.65),a&&(p*=.85);let g=+Math.min(.42,p*o).toFixed(4);return{enabled:g>.004,strength:g,radius:+h.toFixed(3),threshold:+m.toFixed(3)}}function h({xrPresenting:e=!1,postEnabled:t=!0,tiltStrength:n=0,bloomStrength:r=0,gtaoActive:i=!1}={}){return e||!t?!0:n<=.005&&r<=.004&&!i}function g(e,t={},{integrated:n=!1,isMobile:r=!1,isOrtho:i=!1,introActive:a=!1,userGtao:o=!0}={}){return Number.isFinite(t.emaDt)||(t.emaDt=16.6),typeof t.degraded!=`boolean`&&(t.degraded=!1),Number.isFinite(t.slowFrames)||(t.slowFrames=0),Number.isFinite(t.fastFrames)||(t.fastFrames=0),e>0&&e<110&&(t.emaDt+=(e-t.emaDt)*.08),n||r||i||a||!o?!1:(t.degraded?t.emaDt<16.5?(t.fastFrames+=1,t.fastFrames>90&&(t.degraded=!1,t.slowFrames=0)):t.fastFrames=Math.max(0,t.fastFrames-2):t.emaDt>25.5?(t.slowFrames+=1,t.slowFrames>36&&(t.degraded=!0,t.fastFrames=0)):t.slowFrames=Math.max(0,t.slowFrames-2),!t.degraded)}function _(d,_,v,{integrated:y=!1,isMobile:b=!1,postEnabled:x=!0,tiltIntensity:S=1,bloomIntensity:C=1,gtaoEnabled:w=null}={}){let T=!y&&!b&&!!d.capabilities?.isWebGL2,E=!!x,D=i.clamp(Number.isFinite(S)?S:1,0,1.5),O=i.clamp(Number.isFinite(C)?C:1,0,1.5),k=(w==null||!!w)&&T,A=E?D:0,j=.43,M={enabled:!1,strength:0,radius:.42,threshold:1.08},N=!1,P={emaDt:16.6,degraded:!1,slowFrames:0,fastFrames:0},F=!1,I=!1,L=null,R=null,z=null,B=null,V=null,H=null,U=null,W=null,G=null,K=new a,q=()=>{if(!V)return;d.getDrawingBufferSize(K);let e=Math.max(1,Math.round(K.x)),t=Math.max(1,Math.round(K.y));V.uniforms.uTexel.value.set(1/e,1/t),H?.uniforms.uTexel.value.set(1/e,1/t)};return{ready:(async()=>{let[{EffectComposer:e},{RenderPass:i},{ShaderPass:m},{UnrealBloomPass:h},{OutputPass:g},x,S]=await Promise.all([c(()=>import(`./EffectComposer-7xYGtE6z.js`),__vite__mapDeps([0,1,2,3,4,5])),c(()=>import(`./RenderPass-D3NCWajc.js`),__vite__mapDeps([6,1,2,3,4,5])),c(()=>import(`./ShaderPass-CZ45DAsU.js`),__vite__mapDeps([7,1,2,3,4,5])),c(()=>import(`./UnrealBloomPass-B4HpjcMa.js`),__vite__mapDeps([8,1,2,3,4,5])),c(()=>import(`./OutputPass-DVgMBb8I.js`),__vite__mapDeps([9,1,2,3,4,5])),T?c(()=>import(`./GTAOPass-0UQBRE1Z.js`),__vite__mapDeps([10,1,2,3,4,5])):Promise.resolve(null),y&&!b?c(()=>import(`./SMAAPass-BJ-LcHxY.js`),__vite__mapDeps([11,1,2,3,4,5])):Promise.resolve(null)]);if(I)return null;let C=!!d.capabilities?.isWebGL2,w=!!(C&&(d.extensions?.has?.(`EXT_color_buffer_half_float`)||d.extensions?.has?.(`EXT_color_buffer_float`))),E=!y&&!b&&C?Math.min(4,d.capabilities?.maxSamples||4):0,D=d.getPixelRatio()||1,O=Math.max(1,window.innerWidth||1),j=Math.max(1,window.innerHeight||1),M=Math.max(1,Math.round(O*D)),N=Math.max(1,Math.round(j*D));if(R=new s(M,N,{type:w?t:n,minFilter:r,magFilter:r,format:o,depthBuffer:!0,stencilBuffer:!1,samples:E}),L=new e(d,R),L.setPixelRatio(D),L.setSize(O,j),z=new i(_,v),L.addPass(z),x?.GTAOPass){let e=Math.max(1,Math.round(M*.5)),t=Math.max(1,Math.round(N*.5));B=new x.GTAOPass(_,v,e,t);let n=B.setSize.bind(B);B.setSize=(e,t)=>{n(Math.max(1,Math.round(e*.5)),Math.max(1,Math.round(t*.5)))},B.output=x.GTAOPass.OUTPUT.Default,B.blendIntensity=.62,B.updateGtaoMaterial({radius:.42,distanceExponent:1.4,thickness:1,scale:1,samples:12,distanceFallOff:1}),B.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:4,rings:2,samples:12}),B._overrideVisibility=function(){let e=this._visibilityCache;this.scene.traverse(t=>{if(!t.visible)return;let n=t.material,r=n&&!Array.isArray(n)&&(n.transparent&&n.depthWrite===!1||n.side===1&&n.depthWrite===!1);(t.isPoints||t.isLine||t.isLine2||t.userData?.noAO||r)&&(t.visible=!1,e.push(t))})},B.enabled=k,L.addPass(B)}return H=new m({name:`LakeTiltShiftBlurH`,uniforms:{tDiffuse:{value:null},uTexel:{value:new a(1/M,1/N)},uFocusY:{value:.43},uBandHalf:{value:.2},uFalloff:{value:.26},uMaxBlurPx:{value:5.4*D},uStrength:{value:A},uBokeh:{value:u.bokeh}},vertexShader:l,fragmentShader:f}),L.addPass(H),V=new m({name:`LakeLinearHdrTiltShiftShader`,uniforms:{tDiffuse:{value:null},uTexel:{value:new a(1/M,1/N)},uFocusY:{value:.43},uBandHalf:{value:.2},uFalloff:{value:.26},uMaxBlurPx:{value:5.4*D},uStrength:{value:A},uVibrance:{value:u.vibrance},uVignette:{value:u.vignette},uBokeh:{value:u.bokeh},uContrast:{value:u.contrast}},vertexShader:l,fragmentShader:p}),L.addPass(V),U=new h(new a(M,N),.16,.44,1.04),L.addPass(U),S?.SMAAPass&&E===0&&(W=new S.SMAAPass,L.addPass(W)),G=new g,L.addPass(G),F=!0,L})().catch(e=>(console.warn(`[lakePostComposer] fallback rendu direct:`,e),null)),isReady:()=>F&&!!L,canUseGtao:()=>T,update:({camY:t=60,camDist:n=200,pitchRad:r=.25,hour:i=17,walking:a=!1,isOrtho:o=!1,isLakeOnly:s=!1,introActive:c=!1,introReveal:l=!1}={},f=16)=>{if(!E){A=0,M={enabled:!1,strength:0,radius:.42,threshold:1.08},N=!1;return}let p=e({camY:t,camDist:n,pitchRad:r,walking:a,introActive:c,introReveal:l,userIntensity:D}),h=1-Math.exp(-Math.min(f,60)/140);if(A+=(p.strength-A)*h,j+=(p.focusY-j)*h,M=m({hour:i,userBloom:O,introActive:c,introReveal:l,isLakeOnly:s}),N=!!B&&g(f,P,{integrated:y,isMobile:b,isOrtho:o,introActive:c,userGtao:k}),V){d.getDrawingBufferSize(K);let e=u,t=p.maxBlurPx/5.4*e.blurFrac*Math.max(1,K.y),n=p.bandHalf*e.band,r=p.falloff*e.falloff;if(V.uniforms.uStrength.value=A,V.uniforms.uFocusY.value=j,V.uniforms.uBandHalf.value=n,V.uniforms.uFalloff.value=r,V.uniforms.uMaxBlurPx.value=t,V.uniforms.uVibrance.value=e.vibrance,V.uniforms.uVignette.value=e.vignette,V.uniforms.uBokeh.value=e.bokeh,V.uniforms.uContrast.value=e.contrast,V.enabled=A>.005||M.enabled,H){let i=H.uniforms;i.uStrength.value=A,i.uFocusY.value=j,i.uBandHalf.value=n,i.uFalloff.value=r,i.uMaxBlurPx.value=t,i.uBokeh.value=e.bokeh,H.enabled=A>.005}}U&&(U.enabled=M.enabled,U.strength=M.strength,U.radius=M.radius,U.threshold=M.threshold),B&&(B.enabled=N)},render:(e,t,n=null)=>{if(!F||!L)n?n(e,t):d.render(e,t);else if(h({xrPresenting:!!d.xr?.isPresenting,postEnabled:E,tiltStrength:A,bloomStrength:M.strength,gtaoActive:N}))d.render(e,t);else{z.scene=e,z.camera=t,B&&(B.scene=e,B.camera=t),q();try{L.render()}catch{d.setRenderTarget(null),d.render(e,t)}}},setSize:(e,t,n=d.getPixelRatio()||1)=>{if(!L)return;let r=Math.max(1,Math.round(e)),i=Math.max(1,Math.round(t));L.setPixelRatio(n),L.setSize(r,i),q()},setPostEnabled:e=>{E=!!e},isPostEnabled:()=>E,setTiltIntensity:e=>{D=i.clamp(Number(e)||0,0,1.5)},getTiltIntensity:()=>D,setBloomIntensity:e=>{O=i.clamp(Number(e)||0,0,1.5)},getBloomIntensity:()=>O,setGtaoEnabled:e=>{k=!!e&&T},isGtaoEnabled:()=>k,getState:()=>({ready:F,enabled:E,bypassed:h({xrPresenting:!!d.xr?.isPresenting,postEnabled:E,tiltStrength:A,bloomStrength:M.strength,gtaoActive:N}),tiltStrength:+A.toFixed(3),bloomStrength:M.strength,bloomThreshold:M.threshold,gtaoActive:N,gtaoDegraded:P.degraded,emaDt:+P.emaDt.toFixed(1),samples:R?.samples??0,passes:L?L.passes.filter(e=>e.enabled).map(e=>e.constructor.name):[]}),dispose:()=>{I=!0,F=!1,B?.dispose?.(),V?.dispose?.(),H?.dispose?.(),U?.dispose?.(),W?.dispose?.(),G?.dispose?.(),L?.dispose?.(),R?.dispose?.(),L=null,R=null}}}export{g as i,_ as n,h as r,m as t};