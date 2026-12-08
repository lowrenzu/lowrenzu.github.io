import{$t as e,Mi as t,_n as n,j as r,k as i,vr as a}from"./three-math-B6IS4Y1A.js";import{A as o,Nn as s,Wn as c,nt as l,pn as u,wn as d,xn as f}from"./three-DxSktQ2r.js";var p=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,m=`
precision highp float;
uniform sampler2D tDiffuse;
uniform vec2 uTexel;
uniform float uFocusY;      // centre vertical de la bande nette (0 = bas, 1 = haut)
uniform float uBandHalf;    // demi-largeur de la zone 100 % nette
uniform float uFalloff;     // largeur de transition vers le flou complet
uniform float uMaxBlurPx;   // rayon maximal du bokeh en pixels (en pixels CSS * PR)
uniform float uStrength;    // intensité globale 0..1
uniform float uVibrance;    // boost de vibrance photographique (0..0.25)
uniform float uVignette;    // vignettage optique doux (0..0.3)
varying vec2 vUv;

// Interleaved Gradient Noise (Jimenez 2014) : casse toute trame de 16 taps en bokeh lisse
float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

float luma(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}

void main() {
  vec4 centerSample = texture2D(tDiffuse, vUv);
  vec3 col = centerSample.rgb;

  // Distance au plan focal horizontal (légèrement pondérée en haut pour adoucir l'horizon plat)
  float dy = vUv.y - uFocusY;
  float dist = abs(dy);
  // L'horizon lointain (haut de l'image) entre un peu plus vite dans le flou optique que le premier plan
  float zoneHalf = dy > 0.0 ? uBandHalf * 0.92 : uBandHalf * 1.05;
  float coc = smoothstep(zoneHalf, zoneHalf + uFalloff, dist);
  // Courbe douce en puissance pour une sortie de netteté naturelle d'objectif basculé
  coc = pow(coc, 1.18) * uStrength;

  if (coc > 0.008 && uMaxBlurPx > 0.25) {
    float radius = coc * uMaxBlurPx;
    float rot = ign(gl_FragCoord.xy) * 6.2831853;
    float cRot = cos(rot);
    float sRot = sin(rot);
    mat2 spin = mat2(cRot, -sRot, sRot, cRot);

    // Disque de Vogel 16 échantillons (angle d'or = 2.39996323 rad) + pondération HDR des hautes lumières
    vec3 acc = col * 1.15;
    float wSum = 1.15;
    const float GOLDEN_ANGLE = 2.39996323;
    for (int i = 0; i < 16; i++) {
      float fi = float(i);
      float r = sqrt((fi + 0.5) / 16.0);
      float a = fi * GOLDEN_ANGLE;
      vec2 dir = spin * vec2(cos(a), sin(a));
      vec2 off = dir * (r * radius) * uTexel;
      vec2 suv = clamp(vUv + off, vec2(0.001), vec2(0.999));
      vec3 s = texture2D(tDiffuse, suv).rgb;
      // Poids de bokeh HDR : les reflets soleil/eau créent des disques lumineux crémeux
      float lum = luma(s);
      float w = 1.0 + pow(max(lum - 0.52, 0.0), 1.8) * 2.8;
      acc += s * w;
      wSum += w;
    }
    vec3 blurred = acc / wSum;

    // Légère aberration chromatique latérale uniquement dans les zones hors-focus (objectif à bascule)
    float caPx = coc * 1.15;
    vec2 caDir = (vUv - vec2(0.5, uFocusY)) * (caPx * uTexel);
    float rCh = texture2D(tDiffuse, clamp(vUv + caDir, vec2(0.001), vec2(0.999))).r;
    float bCh = texture2D(tDiffuse, clamp(vUv - caDir, vec2(0.001), vec2(0.999))).b;
    blurred.r = mix(blurred.r, rCh, 0.28 * coc);
    blurred.b = mix(blurred.b, bCh, 0.28 * coc);

    col = mix(col, blurred, smoothstep(0.01, 0.16, coc));
  }

  // Étalonnage cinéma léger en linéaire avant ACES : vibrance ciblée + micro-contraste chaud/froid
  if (uStrength > 0.005) {
    float g = uStrength;
    float lum = luma(col);
    float maxC = max(col.r, max(col.g, col.b));
    float minC = min(col.r, min(col.g, col.b));
    float sat = maxC > 1e-4 ? (maxC - minC) / maxC : 0.0;
    // Vibrance : rehausse les teintes naturelles sans jamais saturer ce qui est déjà vif
    float vib = uVibrance * g * (1.0 - sat * 0.72);
    col = mix(vec3(lum), col, 1.0 + vib);
    // Micro-teinte optique : ombres subtilement bleutées, hautes lumières légèrement dorées
    vec3 shadowTint = vec3(0.985, 0.995, 1.018);
    vec3 hiTint = vec3(1.018, 1.004, 0.985);
    col *= mix(shadowTint, hiTint, smoothstep(0.08, 0.78, lum));
    // Vignettage optique très doux en coins d'image
    vec2 vPos = (vUv - 0.5) * vec2(1.12, 1.0);
    float vig = 1.0 - dot(vPos, vPos) * (uVignette * g * 1.45);
    col *= clamp(vig, 0.76, 1.0);
  }

  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function h({camY:e=60,camDist:t=200,pitchRad:n=.25,walking:i=!1,introActive:a=!1,introReveal:o=!1,userIntensity:s=1}={}){let c=Math.max(0,Math.min(1.5,Number(s)||0));if(c<=.001||i||a&&!o)return{strength:0,focusY:.44,bandHalf:.24,falloff:.24,maxBlurPx:0};let l=r.smoothstep(e,12,34)*(1-.48*r.smoothstep(e,1200,3200))*(a?.65:1),u=Math.min(1.25,l*c),d=r.clamp((n-.12)/.85,0,1);return{strength:u,focusY:r.lerp(.41,.48,d),bandHalf:r.lerp(.18,.22,d),falloff:r.lerp(.24,.28,d),maxBlurPx:5.4*(.88+.16*r.smoothstep(t,120,700))}}function g(g,{integrated:_=!1,enabled:v=!0,intensity:y=1}={}){let b=!!g.capabilities?.isWebGL2,x=!!(b&&(g.extensions?.has?.(`EXT_color_buffer_half_float`)||g.extensions?.has?.(`EXT_color_buffer_float`))),S=new i;g.getDrawingBufferSize(S);let C=Math.max(1,S.x),w=Math.max(1,S.y),T=new c(C,w,{type:x?e:t,minFilter:n,magFilter:n,format:a,depthBuffer:!0,stencilBuffer:!1,samples:!_&&b?4:0}),E=new f;E.setAttribute(`position`,new d([-1,-1,0,3,-1,0,-1,3,0],3)),E.setAttribute(`uv`,new d([0,0,2,0,0,2],2));let D={tDiffuse:{value:T.texture},uTexel:{value:new i(1/C,1/w)},uFocusY:{value:.43},uBandHalf:{value:.2},uFalloff:{value:.26},uMaxBlurPx:{value:5.4},uStrength:{value:v?y:0},uVibrance:{value:.14},uVignette:{value:.13}},O=new l({vertexShader:p,fragmentShader:m,uniforms:D,depthTest:!1,depthWrite:!1,toneMapped:!0}),k=new s,A=new u(E,O);A.frustumCulled=!1,k.add(A);let j=new o(-1,1,1,-1,0,1),M=!!v,N=Number.isFinite(y)?y:1,P=M?N:0,F=.43,I=()=>{g.getDrawingBufferSize(S);let e=Math.max(1,Math.round(S.x)),t=Math.max(1,Math.round(S.y));(T.width!==e||T.height!==t)&&(T.setSize(e,t),D.uTexel.value.set(1/e,1/t))};return{render:(e,t)=>{if(!M||D.uStrength.value<=.005||g.xr?.isPresenting){g.render(e,t);return}I();let n=g.getRenderTarget();try{g.setRenderTarget(T),g.render(e,t),g.setRenderTarget(n),g.render(k,j)}catch{g.setRenderTarget(n),g.render(e,t)}},update:(e,t=16)=>{if(!M){P=0,D.uStrength.value=0;return}let n=h({...e,userIntensity:N}),r=1-Math.exp(-Math.min(t,60)/140);P+=(n.strength-P)*r,F+=(n.focusY-F)*r;let i=g.getPixelRatio()||1;D.uStrength.value=P,D.uFocusY.value=F,D.uBandHalf.value=n.bandHalf,D.uFalloff.value=n.falloff,D.uMaxBlurPx.value=n.maxBlurPx*i,D.uMaxBlurPx.value=0},setEnabled:e=>{M=!!e,M||(P=0,D.uStrength.value=0)},setIntensity:e=>{N=r.clamp(Number(e)||0,0,1.5)},isEnabled:()=>M,getIntensity:()=>N,getState:()=>({enabled:M,intensity:N,strength:+D.uStrength.value.toFixed(3),focusY:+D.uFocusY.value.toFixed(3),maxBlurPx:+D.uMaxBlurPx.value.toFixed(2),hdr:x,samples:T.samples}),dispose:()=>{T.dispose(),E.dispose(),O.dispose()}}}export{g as n,h as t};