import{Et as e,Tt as t,Wt as n}from"./PlanCanvas-DsXpGmlg.js";import{ct as r,it as i}from"./garden-C4qkxLTT.js";import{$t as a,Bt as o,I as s,Jt as c,L as l,Lt as u,P as d,Qt as f,Rt as p,T as m,V as h,X as g,Yt as _,Zt as v,dt as y,ft as b,jt as x,ot as S,qt as C}from"./framing-BN5QlIUe.js";var w=2048,T=4096;function E(e,t=3){let n=0,r=0,i=0;return{size:e,add(a,o){let s=Math.ceil(a)+t*2,c=Math.ceil(o)+t*2;if(s>e||c>e||(i+s>e&&(n+=r,r=0,i=0),n+c>e))return null;let l={x:i+t,y:n+t,w:Math.ceil(a),h:Math.ceil(o)};return i+=s,r=Math.max(r,c),l}}}function D(e,t,n=3){let r=[...e].sort((e,t)=>t.h-e.h||t.w-e.w||(e.id<t.id?-1:1)),i=E(t,n),a=new Map;for(let e of r){let t=i.add(e.w,e.h);if(!t)return null;a.set(e.id,t)}return a}function ee(e,t=512,n=w,r=3,i=n,a=1){let o=t=>e.map(e=>({id:e.id,w:Math.max(4,Math.floor(e.w*t)),h:Math.max(4,Math.floor(e.h*t))})),s=Math.min(i,n);for(let n=t;n<=s;n*=2){let t=D(e,n,r);if(t)return{size:n,scale:1,cells:t}}let c=1;if(s<n){for(;c*.9>=a-1e-9;){c*=.9;let e=D(o(c),s,r);if(e)return{size:s,scale:c,cells:e}}for(let e=s*2;e<=n;e*=2){let t=D(o(c),e,r);if(t)return{size:e,scale:c,cells:t}}}for(let e=0;e<20;e++){c*=.8;let e=D(o(c),n,r);if(e)return{size:n,scale:c,cells:e}}return{size:n,scale:c,cells:new Map}}function te(e,t){let n=e.x+.5,r=e.y+.5,i=Math.max(0,e.w-1),a=Math.max(0,e.h-1);return[n/t,1-(r+a)/t,i/t,a/t]}function O(e){let t=e.min??512,n=e.pad??3,r=Math.min(e.soft??e.max,e.max),i=e.minScale??1,a=e.fullShare??.25,o=e.maxInflight??8,s=e.maxPartial??4,c=e.fullIntervalMs??120,l=e.now??(()=>typeof performance<`u`?performance.now():Date.now()),u=-1/0,d=[],f=t,p=1,m=E(f,n),h=!1,g=new Map,_=new Map,v=new Map,y=new Map,b=new Map,x=new Set,S=[],C=new Map,w=!1,T=!1,D=!1,O=e=>Math.max(4,Math.floor(e.px*p)),k=e=>Math.max(4,Math.floor(e.pxH*p));function A(t,n,r){e.surface.draw(n,r),g.set(t,r),v.set(t,n),d.push({id:t,cell:r,bitmap:n})}function j(){_.clear();for(let[e,t]of g)_.set(e,te(t,f));d=[]}function M(i){let a=0;for(let e of i)a+=(e.px+n*2)*(e.pxH+n*2);let o=t;for(;o<r&&o*o<a*1.2;)o*=2;f=o,m=E(f,n),e.surface.resize(f),T=!0,D=!0}function ne(){let a=[],o=new Map;for(let[e,t]of C){let n=v.get(e)??b.get(e);n&&(a.push({id:e,px:t.px,pxH:t.pxH}),o.set(e,n))}let s=ee(a.map(e=>({id:e.id,w:e.px,h:e.pxH})),t,e.max,n,r,i);s.size===f?e.surface.clear():(f=s.size,e.surface.resize(f),T=!0),p=s.scale,g.clear(),v.clear(),b.clear(),d=[],m=E(f,n);let c=[...s.cells.entries()].sort((e,t)=>e[1].y-t[1].y||e[1].x-t[1].x);for(let[e]of c){let t=C.get(e),n=m.add(O(t),k(t));n&&A(e,o.get(e),n)}D=!0}function N(){for(;!w&&x.size<o&&S.length>0;){let t=S.shift(),n=t.id;g.has(n)||x.has(n)||y.has(n)||b.has(n)||(x.add(n),e.source.ensure(t).then(t=>{x.delete(n),!w&&(y.set(n,t.bitmap),N(),e.onArrive?.())},()=>{x.delete(n),!w&&(N(),e.onArrive?.())}))}}return{get size(){return f},get scale(){return p},get cellCount(){return g.size},want(e){C=e,!h&&e.size>0&&(h=!0,M(e.values())),S=[];for(let[t,n]of e)g.has(t)||x.has(t)||y.has(t)||b.has(t)||S.push(n);S.sort((e,t)=>e.px*e.pxH-t.px*t.pxH),N()},flush(){let e={changed:!1,full:!1,resized:!1,partial:[],retryMs:0};for(let[e,t]of y){y.delete(e);let n=C.get(e);if(!n||g.has(e))continue;let r=b.size===0?m.add(O(n),k(n)):null;if(!r){b.set(e,t);continue}A(e,t,r)}let t=S.length>0;for(let e of x)C.has(e)&&(t=!0);b.size>0&&!t&&ne();let n=l(),r=D,i=[];if(!r&&d.length>0){let o=0;for(let e of d)o+=e.cell.w*e.cell.h;let l=d.length<=s&&o<=a*f*f;_.size===0?l?i=d:r=!0:t?n-u>=c?r=!0:e.retryMs=Math.ceil(c-(n-u)):l?i=d:r=!0}if(r)e.full=!0,D=!1,u=n,j(),e.changed=!0;else if(i.length>0){for(let e of i)_.set(e.id,te(e.cell,f));e.partial=i,d=[],e.changed=!0}return e.resized=T,T=!1,e.resized&&(e.changed=!0),e},uv:e=>_.get(e)??null,has:e=>g.has(e),pending:()=>x.size+y.size+S.length,dispose(){w=!0,S=[],g.clear(),_.clear(),v.clear(),y.clear(),b.clear(),d=[]}}}function k(e){let t=e.svg??(()=>r(i(e.look,e.state,e.view)));return{key:e.id,svg:t,widthPx:e.px,aspect:e.aspect}}function A(e){let t=e.renderer,r=e.cache??n,i=document.createElement(`canvas`);i.width=i.height=1;let a=i.getContext(`2d`);if(!a)throw Error(`3D view: 2D canvas unavailable for the plant atlas`);let o=document.createElement(`canvas`),s=o.getContext(`2d`),c=g(),l=0,u=!1,f=0,m=new C;m.premultiplyAlpha=!0;let h=new v;function g(){let t=new d(i);return t.colorSpace=p,t.generateMipmaps=!0,t.minFilter=b,t.magFilter=y,t.anisotropy=Math.max(1,e.anisotropy),t.premultiplyAlpha=!0,t}let _=O({source:{ensure:e=>r.ensure(k(e))},surface:{resize(e){i.width=i.height=e},clear(){a.clearRect(0,0,i.width,i.height)},draw(e,t){a.clearRect(t.x-3,t.y-3,t.w+6,t.h+6),a.drawImage(e,t.x,t.y,t.w,t.h)}},onArrive:()=>{u||e.onArrive()},max:e.maxSize??2048,soft:e.softSize,minScale:e.minScale});function x(e,t,n){return e.width===t&&e.height===n&&typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement?e:(o.width!==t||o.height!==n?(o.width=t,o.height=n):s.clearRect(0,0,t,n),s.drawImage(e,0,0,t,n),o)}return{get texture(){return c},get size(){return _.size},get cellCount(){return _.cellCount},get uploadMs(){return l},ensure:e=>_.want(e),flush(){let n=_.flush();if(n.retryMs>0&&!f&&(f=window.setTimeout(()=>{f=0,u||e.onArrive()},n.retryMs)),!n.changed&&!n.full)return`none`;let r=!1;n.resized&&(c.dispose(),c=g(),r=!0);let i=performance.now();if(n.full)c.needsUpdate=!0,t.initTexture(c);else if(n.partial.length>0){let e=_.size,r=n.partial.length-1;n.partial.forEach((n,i)=>{c.mipmapsAutoUpdate=i===r,m.image=x(n.bitmap,n.cell.w,n.cell.h),h.set(n.cell.x,e-n.cell.y-n.cell.h),t.copyTextureToTexture(m,c,null,h)}),c.mipmapsAutoUpdate=!0}return l+=performance.now()-i,r?`texture`:n.changed?`uv`:`none`},uv:e=>_.uv(e),has:e=>_.has(e),pending:()=>_.pending(),restore(){c.needsUpdate=!0},dispose(){u=!0,window.clearTimeout(f),_.dispose(),c.dispose(),i.width=i.height=1,o.width=o.height=1}}}function j(){return{uSunDir:{value:new f(.4,.8,.3).normalize()},uSunColor:{value:new l(1,.96,.88)},uSkyColor:{value:new l(.42,.5,.6)},uGroundColor:{value:new l(.22,.24,.16)},uLightmap:{value:null},uLightmapRect:{value:new a(0,0,1,1)},uLightmapOn:{value:0},uFogColor:{value:new l(.78,.84,.88)},uFogNear:{value:60},uFogFar:{value:260},uTime:{value:0},uWind:{value:0}}}var M=`
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyColor;
uniform vec3 uGroundColor;
uniform sampler2D uLightmap;
uniform vec4 uLightmapRect;
uniform float uLightmapOn;
uniform vec3 uFogColor;
uniform float uFogNear;
uniform float uFogFar;
uniform float uTime;
uniform float uWind;

vec4 lightmapAt(vec3 p) {
  if (uLightmapOn < 0.5) return vec4(1.0);
  vec2 uv = vec2((p.x - uLightmapRect.x) * uLightmapRect.z, (p.z - uLightmapRect.y) * uLightmapRect.w);
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return vec4(1.0);
  return texture2D(uLightmap, uv);
}
float sunVisibility(vec3 p) {
  vec4 t = lightmapAt(p);
  float top = t.b * ${16 .toFixed(1)};
  // above the shadow volume: lit; a 0.4 m soft band at its top
  return mix(t.r, 1.0, smoothstep(top - 0.4, top + 0.05, p.y));
}
float groundAO(vec3 p) { return lightmapAt(p).g; }
vec3 worldLight(vec3 albedo, vec3 n, vec3 p, float ao) {
  float ndl = max(dot(n, uSunDir), 0.0);
  vec3 hemi = mix(uGroundColor, uSkyColor, n.y * 0.5 + 0.5);
  return albedo * (uSunColor * ndl * sunVisibility(p) + hemi * ao);
}
vec3 applyFog(vec3 col, float d) {
  return mix(col, uFogColor, smoothstep(uFogNear, uFogFar, d));
}
`;function ne(e,t){e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWorldPosWL;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vWorldPosWL = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWorldPosWL;
`+M).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
  vec3 besideWL = vWorldPosWL + 0.35 * vec3(1.0, 0.0, 1.0) * inverseTransformDirection(normal, viewMatrix);
  float sunWL = sunVisibility(besideWL);
  reflectedLight.directDiffuse *= sunWL;
  reflectedLight.directSpecular *= sunWL;
  reflectedLight.indirectDiffuse *= groundAO(vWorldPosWL);`)},e.customProgramCacheKey=()=>`worldLight2`,e.needsUpdate=!0}var N=`
vec3 gradeColor(vec3 c) {
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  // split toning: shade a touch cool, sunlight a touch warm
  c *= mix(vec3(0.955, 0.99, 1.05), vec3(1.03, 1.0, 0.955), smoothstep(0.03, 0.5, l));
  // a little extra saturation, mostly on foliage greens
  float l2 = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float green = clamp((c.g - 0.5 * (c.r + c.b)) * 5.0, 0.0, 1.0);
  c = mix(vec3(l2), c, 1.02 + 0.04 * green);
  // lifted toe: the darkest shade keeps a little air
  c += vec3(0.005, 0.006, 0.008) * (1.0 - smoothstep(0.0, 0.07, l2));
  // filmic shoulder: identity below 0.72, highlights roll off softly toward 1 (sun glint, bright sky)
  vec3 hi = max(c - 0.72, 0.0);
  c = min(c, 0.72) + 0.28 * (1.0 - exp(-hi / 0.28));
  return max(c, vec3(0.0));
}
`;function re(e){let t=e.onBeforeCompile;e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.fragmentShader.includes(`gradeColor(`)||(n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
`+N).replace(`#include <tonemapping_fragment>`,`gl_FragColor.rgb = gradeColor(gl_FragColor.rgb);
#include <tonemapping_fragment>`))};let n=e.customProgramCacheKey.bind(e);e.customProgramCacheKey=()=>n()+`|grade1`,e.needsUpdate=!0}function ie(){return{map:{value:null},uAtlasSize:{value:512},uAlphaTest:{value:.45},uDither:{value:.3},uCapFade:{value:[1,1]},uMipAlpha:{value:.28},uExposure:{value:1},uLodDist:{value:55},uGrassFade:{value:[16,34]},uGrassElev:{value:1},uGrassColor:{value:new l(`#6b8f47`)},uLight:{value:1},uTint:{value:new l(1,1,1)},uSun:{value:[-.45,.8,-.3]},uShadowDark:{value:.58}}}function ae(e,t){e instanceof o&&Object.assign(e.uniforms,t)}var P=`
${M}
${N}
// interleaved gradient noise (Jimenez): a cheap, stable blue-noise-like pattern
float ign( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
vec3 rawRgb( float f ) {
  float r = floor( f / 65536.0 );
  float g = floor( ( f - r * 65536.0 ) / 256.0 );
  return vec3( r, g, f - r * 65536.0 - g * 256.0 ) / 255.0;
}
vec3 unpackRgb( float f ) {
  vec3 c = rawRgb( f );
  return c * c * ( c * 0.305306011 + 0.682171111 ) + 0.012522878; // sRGB → linear (fit)
}
// the same wind for wood and leaves: they stay attached
vec3 windSway( vec3 p, float w, float ph ) {
  float t = uTime;
  return vec3( sin( t * 1.37 + ph + p.x * 0.31 ) + 0.35 * sin( t * 2.9 + ph * 1.7 ), 0.0, sin( t * 1.13 + ph * 1.3 + p.z * 0.29 ) ) * ( w * uWind * 0.07 );
}
`,F=`
// light of a foliage pixel: wrapped sun · visibility + hemisphere · AO + translucency + rim
vec3 foliageLight( vec3 n, vec3 toCam, vec3 p, float ao, float wrap, float thin ) {
  float vis = sunVisibility( p );
  #ifdef PLANT_LIT
    vis *= getShadowMask();
  #endif
  float ndl = dot( n, uSunDir );
  float diff = max( 0.0, ( ndl + wrap ) / ( 1.0 + wrap ) );
  vec3 hemi = mix( uGroundColor, uSkyColor, n.y * 0.5 + 0.5 );
  // backlit: looking toward the sun through the leaves
  float back = pow( max( 0.0, dot( - toCam, uSunDir ) ), 3.0 );
  float rimF = 1.0 - abs( dot( n, toCam ) );
  vec3 trans = uSunColor * vec3( 1.0, 1.06, 0.62 ) * ( back * ( 0.3 + 0.7 * rimF ) * thin * vis * 0.75 );
  vec3 rim = uSkyColor * ( pow( rimF, 3.0 ) * 0.22 * ao );
  // leaves scatter: a little more sky than a solid would get
  return uSunColor * ( diff * vis ) + hemi * ( ao * 1.12 ) + trans + rim;
}
vec4 finish( vec3 col, vec3 p ) {
  col = applyFog( col, length( cameraPosition - p ) );
  return vec4( gradeColor( col ), 1.0 );
}
`,I=`
uniform sampler2D map;
uniform float uAtlasSize;
uniform float uAlphaTest;
uniform float uMipAlpha;
uniform float uDither;
float cardAlpha( float a, vec2 uv ) {
  vec2 t = uv * uAtlasSize;
  vec2 dx = dFdx( t );
  vec2 dy = dFdy( t );
  float lod = max( 0.0, 0.5 * log2( max( dot( dx, dx ), dot( dy, dy ) ) ) );
  return a * ( 1.0 + lod * uMipAlpha );
}
// screen-door threshold: a soft, stable edge instead of a hard cut
float alphaCut() { return uAlphaTest + ( ign( gl_FragCoord.xy ) - 0.5 ) * uDither; }
`,L=`
#ifdef PLANT_LIT
  #include <shadowmap_pars_vertex>
#endif
`,R=`
#ifdef PLANT_LIT
  #include <bsdfs>
  #include <lights_pars_begin>
  #include <shadowmap_pars_fragment>
  #include <shadowmask_pars_fragment>
#endif
`,oe=`
attribute vec4 iA;
attribute vec4 iB;
attribute vec4 iC;
attribute vec4 iUv;
uniform vec2 uCapFade;
varying vec2 vUv;
varying vec3 vWorld;
varying vec2 vLocal;
varying vec3 vAcross;
varying vec3 vFace;
varying float vGrad;
varying float vJit;
varying float vFlat;

bool cardWorld( out vec3 world ) {
  float u = position.x;
  float v = position.y;
  float k = position.z;
  float mode = iB.w;
  world = vec3( 0.0 );
  vGrad = 0.0;
  vJit = iC.x;
  vFlat = 0.0;
  if ( iUv.z <= 0.0 ) return false;
  if ( mode < 0.5 ) {
    float ang = iA.w + k * iB.z;
    vec2 d = vec2( cos( ang ), - sin( ang ) );
    // a little width variance per plane: the crossing is less obvious
    float w = iB.x * ( 1.0 + 0.08 * sin( iC.y * 6.2832 + k * 2.4 ) );
    world = iA.xyz + vec3( d.x * u * w, v * iB.y, d.y * u * w );
    // wind: the top sways, the base stays
    world += windSway( iA.xyz, v * v * min( 1.0, iB.y ) * 0.6, iC.y * 6.2832 );
    vAcross = vec3( d.x, 0.0, d.y );
    vFace = vec3( - d.y, 0.0, d.x );
    vLocal = vec2( u * 2.0, v * 2.0 - 1.0 );
    vGrad = iC.z * ( 1.0 - smoothstep( 0.0, 0.55, v ) );
    // alternate planes (and half the plants) show the sprite mirrored
    float m = mod( k + iC.w, 2.0 );
    float uu = m > 0.5 ? 0.5 - u : u + 0.5;
    vUv = iUv.xy + vec2( uu, v ) * iUv.zw;
  } else {
    #ifdef CARD_DEPTH
      return false; // caps and flats cast nothing
    #endif
    float fade = mode < 1.5 ? 1.0 : ( mode < 2.5 ? uCapFade.x : uCapFade.y );
    if ( fade < 0.01 ) return false;
    float c = cos( iA.w );
    float sn = sin( iA.w );
    vec2 p = vec2( u * iB.x, - ( v - 0.5 ) * iB.y ) * fade;
    world = iA.xyz + vec3( p.x * c + p.y * sn, 0.0, - p.x * sn + p.y * c );
    vAcross = vec3( 1.0, 0.0, 0.0 );
    vFace = vec3( 0.0, 1.0, 0.0 );
    vLocal = vec2( u * 2.0, ( v - 0.5 ) * 2.0 );
    vFlat = 1.0;
    vUv = iUv.xy + vec2( u + 0.5, v ) * iUv.zw;
  }
  vWorld = world;
  return true;
}
`;function se(e,t){let n=t.world??j();return t.lit?{...c.merge([m.lights]),...n,...e}:{...n,...e}}function ce(e){return e.a2c?{blending:5,blendEquation:100,blendSrc:201,blendDst:200,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201}:{}}var z=e=>({...e.lit?{PLANT_LIT:``}:{},...e.a2c?{PLANT_A2C:``}:{}}),le=`
  #ifdef PLANT_A2C
    float outA = clamp( ( a - uAlphaTest ) / max( fwidth( a ), 1e-4 ) + 0.5, 0.0, 1.0 );
    if ( outA <= 0.0 ) discard;
  #else
    if ( a < alphaCut() ) discard;
    float outA = 1.0;
  #endif
`;function ue(e,t={}){return new o({uniforms:se(e,t),defines:z(t),vertexShader:`
      #include <common>
      ${L}
      ${P}
      ${oe}
      void main() {
        vec3 world;
        if ( ! cardWorld( world ) ) {
          gl_Position = vec4( 0.0, 0.0, 2.0, 1.0 ); // outside the clip volume
          return;
        }
        vec4 worldPosition = modelMatrix * vec4( world, 1.0 );
        vec4 mvPosition = viewMatrix * worldPosition;
        gl_Position = projectionMatrix * mvPosition;
        #ifdef PLANT_LIT
          #include <shadowmap_vertex>
        #endif
      }
    `,fragmentShader:`
      uniform float uExposure;
      varying vec3 vWorld;
      varying vec2 vLocal;
      varying vec3 vAcross;
      varying vec3 vFace;
      varying float vGrad;
      varying float vJit;
      varying float vFlat;
      varying vec2 vUv;
      #include <common>
      ${R}
      ${P}
      ${F}
      ${I}
      void main() {
        vec4 c = texture2D( map, vUv );
        float a = cardAlpha( c.a, vUv );
        ${le}
        vec3 alb = c.rgb / max( c.a, 1e-3 );
        vec3 toCam = normalize( cameraPosition - vWorld );
        vec3 n;
        if ( vFlat > 0.5 ) {
          n = normalize( vec3( vLocal.x * 0.25, 1.0, vLocal.y * 0.25 ) );
        } else {
          // the card is a slice through the plant's ellipsoid: a ball normal per pixel
          vec3 f = vFace * ( dot( vFace, toCam ) < 0.0 ? -1.0 : 1.0 );
          float lu = vLocal.x;
          float lv = vLocal.y;
          float k = sqrt( max( 0.0, 1.0 - lu * lu - lv * lv * 0.5 ) );
          n = normalize( vAcross * ( lu * 0.9 ) + vec3( 0.0, lv * 0.55 + 0.3, 0.0 ) + f * ( k + 0.15 ) );
        }
        float ao = ( 1.0 - vGrad ) * mix( groundAO( vWorld ), 1.0, smoothstep( 0.25, 1.4, vWorld.y ) );
        // flowers keep their colour in the shade: saturated, non-green texels get a lift
        float mx = max( alb.r, max( alb.g, alb.b ) );
        float sat = ( mx - min( alb.r, min( alb.g, alb.b ) ) ) / max( mx, 1e-3 );
        float bloom = smoothstep( 0.35, 0.7, sat ) * smoothstep( 0.12, 0.4, mx ) * step( alb.g, max( alb.r, alb.b ) * 1.05 );
        vec3 L = foliageLight( n, toCam, vWorld, ao, 0.55 + 0.3 * bloom, 1.0 - vFlat );
        vec3 col = alb * ( L + bloom * 0.22 * ( uSkyColor + uSunColor * 0.4 ) ) * ( vJit * uExposure );
        gl_FragColor = finish( col, vWorld );
        gl_FragColor.a = outA;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,side:2,fog:!1,lights:!!t.lit,transparent:!1,depthWrite:!0,alphaToCoverage:!!t.a2c,...ce(t)})}function de(e,t){return new o({uniforms:{...t??j(),...e},defines:{CARD_DEPTH:``},vertexShader:`
      #include <common>
      ${P}
      ${oe}
      void main() {
        vec3 world;
        if ( ! cardWorld( world ) ) {
          gl_Position = vec4( 0.0, 0.0, 2.0, 1.0 );
          return;
        }
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4( world, 1.0 );
      }
    `,fragmentShader:`
      #include <common>
      ${P}
      ${I}
      varying vec2 vUv;
      void main() {
        if ( cardAlpha( texture2D( map, vUv ).a, vUv ) < 0.5 ) discard;
        gl_FragColor = vec4( 1.0 );
      }
    `,side:2})}function fe(e){let t=[],n=[];for(let r=0;r<e;r++){let e=r*4;t.push(-.5,0,r,.5,0,r,.5,1,r,-.5,1,r),n.push(e,e+1,e+2,e,e+2,e+3)}let r=new S;return r.setAttribute(`position`,new g(t,3)),r.setIndex(n),r.instanceCount=0,r}var B=`
attribute vec4 iA;
attribute vec4 iB;
attribute vec4 iC;
attribute vec4 iD;
attribute vec4 iUv;
uniform float uLodDist;
uniform vec2 uGrassFade;
uniform float uGrassElev;
uniform vec3 uGrassColor;
varying vec2 vUv;
varying vec2 vCorner;
varying vec3 vBall;
varying vec3 vWorld;
varying vec3 vNc;
varying float vCore;
varying float vLow;
varying vec3 vLeaf;
varying vec3 vFlower;
varying vec3 vWood;
varying float vFade;
varying float vMode;

bool clumpWorld( out vec3 world ) {
  vec2 q = position.xy;
  vec3 c = iA.xyz;
  float s = iA.w;
  float mode = iB.w;
  float aspect = floor( iD.w ) / 100.0;
  float rank = fract( iD.w );
  world = vec3( 0.0 );
  if ( iUv.z <= 0.0 ) return false;
  float dist = length( cameraPosition - c );
  float fade;
  if ( mode < 1.5 ) {
    // LOD: far crowns keep an even subset of their clumps; the survivors grow
    float keepRaw = max( 0.42, 1.35 - dist / uLodDist );
    float keep = min( 1.0, keepRaw );
    if ( rank > keepRaw ) return false;
    s *= inversesqrt( keep );
    fade = clamp( ( keepRaw - rank ) * 14.0, 0.0, 1.0 );
  } else {
    // grass: dissolves with distance and from high above
    fade = ( 1.0 - smoothstep( uGrassFade.x, uGrassFade.y, dist ) ) * uGrassElev;
    if ( rank > fade * 1.15 ) return false;
    fade = clamp( ( fade * 1.15 - rank ) * 6.0, 0.0, 1.0 );
  }
  vec3 sway = windSway( c, iC.z, iC.w );
  vec3 camR = vec3( viewMatrix[ 0 ][ 0 ], viewMatrix[ 1 ][ 0 ], viewMatrix[ 2 ][ 0 ] );
  vec3 camU = vec3( viewMatrix[ 0 ][ 1 ], viewMatrix[ 1 ][ 1 ], viewMatrix[ 2 ][ 1 ] );
  if ( mode < 0.5 ) {
    // a ball facing the camera, turned so it grows AWAY from the crown's
    // centre on screen (twig fans radiate outward from any side)
    vec3 d = c - iB.xyz;
    vec2 sd = vec2( dot( d, camR ), dot( d, camU ) ) / max( 0.05, iC.x );
    float h = fract( sin( dot( c.xz, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
    vec2 up2 = normalize( sd + vec2( 0.0, 0.45 ) + vec2( h - 0.5, 0.0 ) * 0.6 );
    vec2 rt = vec2( up2.y, - up2.x );
    vec2 p2 = ( rt * q.x + up2 * ( q.y * aspect ) ) * s;
    world = c + camR * p2.x + camU * p2.y + sway;
    // the pixel's place on the ball, in world space (the quad is turned)
    vBall = camR * ( rt.x * q.x + up2.x * q.y ) + camU * ( rt.y * q.x + up2.y * q.y );
    // leaf flutter
    world += camR * ( sin( uTime * 5.3 + iC.w + q.y * 2.1 ) * 0.015 * s * uWind );
  } else {
    // turn about the vertical toward the camera
    vec3 toC = cameraPosition - c;
    vec3 hz = normalize( vec3( toC.x, 0.0, toC.z ) + vec3( 1e-4, 0.0, 0.0 ) );
    vec3 rgt = vec3( hz.z, 0.0, - hz.x );
    float hh = s * 2.0 * aspect;
    float t = q.y * 0.5 + 0.5;
    vBall = rgt * q.x + vec3( 0.0, q.y, 0.0 );
    if ( mode < 1.5 ) world = c + rgt * ( q.x * s ) + vec3( 0.0, ( t - 1.0 ) * hh, 0.0 ) + sway * ( 1.6 - t );
    else world = c + rgt * ( q.x * s ) + vec3( 0.0, t * hh, 0.0 ) + sway * t;
  }
  vec3 R = vec3( iC.x, iC.y, iC.x );
  vec3 e = ( c - iB.xyz ) / R;
  vNc = normalize( e / R + vec3( 0.0, 1e-4, 0.0 ) );
  vCore = length( e );
  vLow = e.y;
  vUv = iUv.xy + ( q * 0.5 + 0.5 ) * iUv.zw;
  vCorner = q;
  vWorld = world;
  // grass: the lawn's own colour × the tuft's jitter (bytes around 128 = × 1)
  vLeaf = mode > 1.5 ? uGrassColor * ( rawRgb( iD.x ) * 1.9922 ) : unpackRgb( iD.x );
  vFlower = unpackRgb( iD.y );
  vWood = unpackRgb( iD.z );
  vFade = fade;
  vMode = mode;
  return true;
}
`;function pe(e,t={}){return new o({uniforms:se(e,t),defines:z(t),vertexShader:`
      #include <common>
      ${L}
      ${P}
      ${B}
      void main() {
        vec3 world;
        if ( ! clumpWorld( world ) ) {
          gl_Position = vec4( 0.0, 0.0, 2.0, 1.0 );
          return;
        }
        vec4 worldPosition = modelMatrix * vec4( world, 1.0 );
        vec4 mvPosition = viewMatrix * worldPosition;
        gl_Position = projectionMatrix * mvPosition;
        #ifdef PLANT_LIT
          #include <shadowmap_vertex>
        #endif
      }
    `,fragmentShader:`
      uniform float uExposure;
      varying vec2 vUv;
      varying vec2 vCorner;
      varying vec3 vBall;
      varying vec3 vWorld;
      varying vec3 vNc;
      varying float vCore;
      varying float vLow;
      varying vec3 vLeaf;
      varying vec3 vFlower;
      varying vec3 vWood;
      varying float vFade;
      varying float vMode;
      #include <common>
      ${R}
      ${P}
      ${F}
      ${I}
      void main() {
        // dissolve (LOD, distance) as a screen door
        if ( vFade < 0.999 && ign( gl_FragCoord.yx + 17.0 ) > vFade ) discard;
        vec4 t = texture2D( map, vUv );
        float a = cardAlpha( t.a, vUv );
        ${le}
        // palette swap: r = shade, g = flower mask, b = wood mask
        vec3 m = t.rgb / max( t.a, 1e-3 );
        vec3 alb = mix( mix( vLeaf, vWood, m.b ), vFlower, m.g ) * ( m.r * 2.0 );
        vec3 toCam = normalize( cameraPosition - vWorld );
        vec3 n;
        float ao;
        if ( vMode < 0.5 ) {
          // crown ellipsoid normal + the clump's own ball normal
          float k = sqrt( max( 0.0, 1.0 - dot( vBall, vBall ) ) );
          vec3 nb = normalize( vBall + toCam * ( k + 0.1 ) );
          n = normalize( vNc * 1.1 + nb * 0.85 );
          // dark core and underside of the crown, the inner side of each ball
          float deep = 1.0 - vMode * 2.4; // trees 1, shrubs 0.4
          ao = mix( 1.0, mix( 0.3, 1.0, smoothstep( 0.15, 0.95, vCore ) ) * mix( 0.45, 1.0, smoothstep( -0.9, 0.4, vLow ) ), deep ) * ( 0.75 + 0.25 * k );
        } else if ( vMode < 1.5 ) {
          n = normalize( vNc + toCam * 0.6 + vec3( 0.0, 0.2, 0.0 ) );
          ao = mix( 0.5, 1.0, smoothstep( 0.0, 1.0, vCorner.y * 0.5 + 0.5 ) );
        } else {
          n = normalize( vec3( 0.0, 1.0, 0.0 ) + toCam * 0.25 );
          ao = mix( 0.78, 1.0, vCorner.y * 0.5 + 0.5 );
        }
        ao *= mix( groundAO( vWorld ), 1.0, smoothstep( 0.3, 2.5, vWorld.y ) );
        float thin = ( 1.0 - m.b ) * ( 1.0 - 0.5 * m.g );
        vec3 L = foliageLight( n, toCam, vWorld, ao, mix( 0.32, 0.8, m.g ), thin );
        vec3 col = alb * L * uExposure;
        gl_FragColor = finish( col, vWorld );
        gl_FragColor.a = outA;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,side:2,fog:!1,lights:!!t.lit,transparent:!1,depthWrite:!0,alphaToCoverage:!!t.a2c,...ce(t)})}function me(e,t){return new o({uniforms:{...t??j(),...e},vertexShader:`
      #include <common>
      ${P}
      ${B}
      void main() {
        vec3 world;
        if ( ! clumpWorld( world ) || vMode > 1.5 ) {
          gl_Position = vec4( 0.0, 0.0, 2.0, 1.0 ); // grass casts nothing
          return;
        }
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4( world, 1.0 );
      }
    `,fragmentShader:`
      #include <common>
      ${P}
      ${I}
      varying vec2 vUv;
      void main() {
        if ( cardAlpha( texture2D( map, vUv ).a, vUv ) < 0.5 ) discard;
        gl_FragColor = vec4( 1.0 );
      }
    `,side:2})}function he(){let e=new S;return e.setAttribute(`position`,new g([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.instanceCount=0,e}function ge(e={}){let t=e.world??j();return new o({uniforms:{...e.lit?c.merge([m.lights]):{},...t,uExposure:e.exposure??{value:1}},defines:e.lit?{PLANT_LIT:``}:{},vertexShader:`
      #include <common>
      ${L}
      ${P}
      attribute vec3 color;
      attribute vec2 aWind;
      varying vec3 vCol;
      varying vec3 vN;
      varying vec3 vWorld;
      void main() {
        vec3 p = position + windSway( position, aWind.x, aWind.y );
        vec4 worldPosition = modelMatrix * vec4( p, 1.0 );
        vec4 mvPosition = viewMatrix * worldPosition;
        gl_Position = projectionMatrix * mvPosition;
        vCol = color;
        vN = normal;
        vWorld = worldPosition.xyz;
        #ifdef PLANT_LIT
          vec3 transformedNormal = normalMatrix * normal;
          #include <shadowmap_vertex>
        #endif
      }
    `,fragmentShader:`
      uniform float uExposure;
      varying vec3 vCol;
      varying vec3 vN;
      varying vec3 vWorld;
      #include <common>
      ${R}
      ${P}
      ${F}
      void main() {
        vec3 n = normalize( vN );
        float vis = sunVisibility( vWorld );
        #ifdef PLANT_LIT
          vis *= getShadowMask();
        #endif
        float ndl = dot( n, uSunDir );
        float diff = max( 0.0, ( ndl + 0.25 ) / 1.25 );
        vec3 hemi = mix( uGroundColor, uSkyColor, n.y * 0.5 + 0.5 );
        float ao = mix( groundAO( vWorld ), 1.0, smoothstep( 0.2, 1.5, vWorld.y ) );
        // bark grain: fine vertical streaks, no texture
        float grain = 0.9 + 0.1 * sin( dot( vWorld.xz, vec2( 61.0, 47.0 ) ) + vWorld.y * 3.0 );
        vec3 col = vCol * grain * ( uSunColor * diff * vis + hemi * ao ) * uExposure;
        gl_FragColor = finish( col, vWorld );
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,side:0,fog:!1,lights:!!e.lit})}var V=`
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
}
`,H=`
varying vec3 vWorld;
varying vec3 vNormalW;
#ifdef USE_VCOLOR
  attribute vec3 color;
  varying vec3 vColor;
#endif
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  #ifdef USE_VCOLOR
    vColor = color;
  #endif
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,U=`
  gl_FragColor = vec4(gradeColor(col), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb = applyFog(gl_FragColor.rgb, length(cameraPosition - vWorld));
`,W=null,G=null,K=null,q=null,J=[.09,.055,.032];function Y(e,t,n,r){let i=new h(new Uint8Array(e.buffer,e.byteOffset,e.byteLength),t,t,x,_);return i.colorSpace=n?p:``,i.wrapS=i.wrapT=u,i.magFilter=y,i.minFilter=b,i.generateMipmaps=!0,i.anisotropy=r,i.needsUpdate=!0,i}var X=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},_e=256,ve=128;function ye(e){let t=new h(new Uint8Array(e),1,1,x,_);return t.colorSpace=p,t.wrapS=t.wrapT=u,t.needsUpdate=!0,t}var be=e=>{let t=window;t.requestIdleCallback?t.requestIdleCallback(e,{timeout:400}):window.setTimeout(e,50)};function xe(e=4){if(W)return W;let n=t(_e);return W=Y(n.data,n.width,!0,e)}function Se(e,t){return W||(be(()=>t(xe(e))),ye([0,0,0,0]))}function Ce(t=4){if(G)return G;let n=e(ve),r=n.data,i=0,a=0,o=0,s=r.length/4;for(let e=0;e<r.length;e+=4)i+=X(r[e]),a+=X(r[e+1]),o+=X(r[e+2]);return J=[i/s,a/s,o/s],G=Y(r,n.width,!0,t)}function we(){if(K)return K;let e=new Uint8ClampedArray(4096*4),t=[[1,2,.9,.3],[3,-1,.55,1.7],[-2,3,.45,2.4],[5,4,.25,.9],[-6,1,.2,4.1],[2,-7,.15,5.3]];for(let n=0;n<64;n++)for(let r=0;r<64;r++){let i=0,a=0;for(let[e,o,s,c]of t){let t=(e*r+o*n)/64*Math.PI*2+c,l=Math.cos(t)*s;i+=l*e,a+=l*o}let o=(n*64+r)*4;e[o]=128+Math.max(-127,Math.min(127,i*9)),e[o+1]=128+Math.max(-127,Math.min(127,a*9)),e[o+2]=255,e[o+3]=255}return K=Y(e,64,!1,1)}function Te(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Z=-.012,Ee=.12,Q=2048,$=256;function De(e=1729){if(q)return q;let t=document.createElement(`canvas`);t.width=Q,t.height=$;let n=t.getContext(`2d`);n.fillStyle=`#000`,n.fillRect(0,0,Q,$);let r=Te(e),i=Q,a=$/2,o=e=>a+(1-(e-Z)/(Ee-Z))*a,c=e=>Math.sin(e*Math.PI/180),l=e=>{e(0),e(-2048),e(i)};n.globalCompositeOperation=`lighten`;let f=[r()*6.3,r()*6.3,r()*6.3,r()*6.3],p=e=>{let t=e/i*Math.PI*2;return 1.5+.55*Math.sin(t*2+f[0])+.35*Math.sin(t*5+f[1])+.22*Math.sin(t*11+f[2])+.12*Math.sin(t*23+f[3])};n.fillStyle=`#ff0000`,n.beginPath(),n.moveTo(0,$);for(let e=0;e<=i;e+=4)n.lineTo(e,o(c(p(e))));n.lineTo(i,$),n.closePath(),n.fill();for(let e=0;e<260;e++){let e=r()*i,t=o(c(p(e))),a=1.5+r()*2.5;l(r=>{n.beginPath(),n.arc(e+r,t+.5,a,0,Math.PI*2),n.fill()})}let m=e=>`rgb(0,${Math.round(110+145*Math.max(0,Math.min(1,e)))},0)`,h=o(c(.15)),g=0;for(;g<i;){let e=r()<.62,t=e?60+r()*260:40+r()*160;if(e){let e=Math.ceil(t/7);for(let i=0;i<e;i++){let a=i/Math.max(1,e-1),s=g+a*t+(r()-.5)*6,u=o(c(1.3+2.9*Math.sin(Math.PI*a)**.6*(.6+.5*r()))),d=4+r()*6;l(e=>{n.fillStyle=m(.35),n.beginPath(),n.arc(s+e,u+d*.3,d,0,Math.PI*2),n.fill(),n.fillRect(s+e-d,u+d*.3,d*2,h-u),n.fillStyle=m(.75+r()*.25),n.beginPath(),n.arc(s+e-d*.15,u-d*.15,d*.62,0,Math.PI*2),n.fill()})}}else{let e=o(c(.45+r()*.35));if(l(i=>{n.fillStyle=m(.45),n.beginPath(),n.moveTo(g+i,h);for(let a=0;a<=t;a+=3)n.lineTo(g+i+a,e+Math.sin(a*.7+g)*1.2-r()*1.5);n.lineTo(g+i+t,h),n.closePath(),n.fill()}),r()<.6){let e=1+Math.floor(r()*2);for(let i=0;i<e;i++){let e=g+t*(.2+.6*r()),i=14+r()*20,a=o(c(.75+r()*.4)),s=a-(5+r()*6);l(t=>{n.fillStyle=`rgb(0,0,140)`,n.fillRect(e+t,a,i,h-a),n.fillStyle=`rgb(0,0,255)`,n.beginPath(),n.moveTo(e+t-2,a+.5),n.lineTo(e+t+i*.5,s),n.lineTo(e+t+i+2,a+.5),n.closePath(),n.fill()})}}if(r()<.5){let e=g+t*r(),i=o(c(4+r()*2));l(t=>{n.fillStyle=m(.5),n.beginPath(),n.ellipse(e+t,(i+h)/2,3.2,(h-i)/2,0,0,Math.PI*2),n.fill(),n.fillStyle=m(.9),n.beginPath(),n.ellipse(e+t-.8,(i+h)/2-2,1.6,(h-i)/2-2,0,0,Math.PI*2),n.fill()})}}g+=t}n.fillStyle=m(.3),n.fillRect(0,h,i,$-h),n.globalCompositeOperation=`source-over`;let _=document.createElement(`canvas`);_.width=i,_.height=a;let v=_.getContext(`2d`);v.globalCompositeOperation=`lighten`;let b=(e,t,n,r,a)=>{for(let o of[0,-2048,i]){let i=v.createRadialGradient(e+o,t,0,e+o,t,n);i.addColorStop(0,a),i.addColorStop(.55,a.replace(/,1\)$/,`,0.75)`)),i.addColorStop(1,a.replace(/,1\)$/,`,0)`)),v.save(),v.translate(e+o,t),v.scale(1,r/n),v.translate(-(e+o),-t),v.fillStyle=i,v.fillRect(e+o-n,t-n,n*2,n*2),v.restore()}};for(let e=0;e<22;e++){let e=r()*i,t=.06+r()*.7,n=a-Math.sqrt(t)*a,o=(16+r()*40)*(1-.55*Math.sqrt(t)),s=7+Math.floor(r()*9);for(let t=0;t<s;t++){let t=(r()-.5)*2,i=e+t*o*1.6,a=o*(.22+.3*r())*(1-.45*Math.abs(t)),s=n-a*(.35+.7*r())*(1-.5*Math.abs(t));b(i,s,a,a*.62,`rgba(255,0,0,1)`),b(i-a*.08,s-a*.25,a*.72,a*.42,`rgba(0,255,0,1)`)}}v.globalCompositeOperation=`source-over`,n.drawImage(_,0,0);let x=new d(t);return x.colorSpace=``,x.wrapS=u,x.wrapT=s,x.magFilter=y,x.minFilter=y,x.generateMipmaps=!1,q=x}function Oe(){return{uTop:{value:new l(`#94bde2`)},uMid:{value:new l(`#c3dbea`)},uHorizon:{value:new l(`#dfe9e4`)},uNight:{value:0},uSunVis:{value:1},uPano:{value:null},uPanoTurn:{value:0}}}function ke(e,t){return new o({uniforms:{...e,...t},defines:{PANO_H0:Z.toFixed(4),PANO_H1:Ee.toFixed(4)},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = p.xyww; // on the far plane
      }
    `,fragmentShader:`
      ${M}
      ${N}
      ${V}
      uniform vec3 uTop;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform float uNight;
      uniform float uSunVis;
      uniform sampler2D uPano;
      uniform float uPanoTurn;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 c = mix(uHorizon, uMid, smoothstep(0.0, 0.22, h));
        c = mix(c, uTop, smoothstep(0.18, 0.9, h));
        vec3 sd = normalize(uSunDir);
        float s = max(dot(d, sd), 0.0);
        // a low sun warms its side of the horizon (Mie-ish), and the haze around it
        float az = max(dot(normalize(d.xz + 1e-5), normalize(sd.xz + 1e-5)), 0.0);
        float low = 1.0 - smoothstep(0.05, 0.45, sd.y);
        vec3 sunC = uSunColor / max(max(uSunColor.r, uSunColor.g), 1e-3);
        c += sunC * (pow(az, 5.0) * (1.0 - smoothstep(0.0, 0.32, h)) * 0.32 * low + pow(s, 7.0) * 0.1) * uSunVis;
        // stars
        if (uNight > 0.01) {
          vec3 q = floor(d * 380.0);
          float st = step(0.9982, hash12(q.xy + q.z * 17.0));
          c += vec3(st * uNight * smoothstep(0.04, 0.3, h) * 0.8);
        }
        float u = atan(d.x, d.z) / 6.2831853 + 0.5 + uPanoTurn;
        // clouds
        float ce = clamp(h / 0.6, 0.0, 1.0);
        vec3 cl = texture2D(uPano, vec2(u, 0.505 + 0.49 * sqrt(ce))).rgb;
        float dens = smoothstep(0.08, 0.75, cl.r) * smoothstep(0.015, 0.09, h) * (1.0 - 0.6 * uNight);
        vec3 lit = mix(uMid, vec3(1.0), 0.55) * (0.55 + 0.45 * (1.0 - uNight)) + sunC * 0.25 * uSunVis;
        vec3 shade = mix(uHorizon, uMid, 0.4) * 0.82;
        vec3 cloudC = mix(shade, lit, clamp(cl.g * 1.2, 0.0, 1.0));
        cloudC = mix(cloudC, uHorizon, 1.0 - smoothstep(0.0, 0.18, h)); // far clouds melt into the haze
        c = mix(c, cloudC, clamp(dens * 0.9, 0.0, 1.0));
        // sun disc over the clouds
        c += sunC * (smoothstep(0.99955, 0.99985, s) * 2.0 + pow(s, 90.0) * 0.4) * uSunVis * (1.0 - dens * 0.7);
        // horizon panorama: far hills, houses, near trees, each in its own haze
        float t = (h - PANO_H0) / (PANO_H1 - PANO_H0);
        if (t < 1.0) {
          vec3 p = texture2D(uPano, vec2(u, 0.004 + 0.49 * clamp(t, 0.0, 1.0))).rgb;
          vec3 amb = uSkyColor * 2.2 + uSunColor * 1.2;
          vec3 farC = mix(vec3(0.05, 0.075, 0.06) * amb, uHorizon, 0.52);
          float nk = smoothstep(0.43, 1.0, p.g);
          float grain = 0.82 + 0.3 * vnoise(vec2(u * 1400.0, t * 60.0));
          vec3 nearC = mix(vec3(0.022, 0.04, 0.018), vec3(0.06, 0.09, 0.035), nk) * amb * grain;
          nearC = mix(nearC, uHorizon, 0.2 + 0.35 * (1.0 - smoothstep(0.02, 0.3, t)));
          vec3 roofC = mix(vec3(0.19, 0.07, 0.045), vec3(0.32, 0.3, 0.27), step(p.b, 0.75)) * amb;
          roofC = mix(roofC, uHorizon, 0.45);
          c = mix(c, farC, smoothstep(0.35, 0.65, p.r));
          c = mix(c, roofC, smoothstep(0.3, 0.5, p.b));
          c = mix(c, nearC, smoothstep(0.25, 0.45, p.g));
        }
        gl_FragColor = vec4(gradeColor(c), 1.0);
        #include <colorspace_fragment>
        // below the horizon: exactly the fog colour, so the lawn's far edge melts in
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uFogColor, 1.0 - smoothstep(PANO_H0, PANO_H0 + 0.012, h));
      }
    `,side:1,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1})}function Ae(){return{uLawnTile:{value:null},uLawnBase:{value:new l(`#6b8f47`)},uGarden:{value:new a(0,0,10,10)}}}function je(e,t){return new o({uniforms:{...e,...t},vertexShader:H,fragmentShader:`
      ${M}
      ${N}
      ${V}
      uniform sampler2D uLawnTile;
      uniform vec3 uLawnBase;
      uniform vec4 uGarden;
      varying vec3 vWorld;
      varying vec3 vNormalW;
      vec4 tileAt(vec2 p, float size, float a) {
        float c = cos(a), s = sin(a);
        return texture2D(uLawnTile, vec2(c * p.x - s * p.y, s * p.x + c * p.y) / size);
      }
      void main() {
        vec2 p = vWorld.xz;
        float dist = length(cameraPosition - vWorld);
        vec2 q = max(uGarden.xy - p, p - uGarden.zw);
        float outside = length(max(q, 0.0));
        // detail texturing like the plan: two base layers + a close-up layer that fades with distance
        vec3 col = uLawnBase;
        vec4 a = tileAt(p, 6.3, 0.0);
        vec4 b = tileAt(p + 3.7, 14.9, 0.66);
        col = mix(col, a.rgb, min(1.0, a.a * 1.3));
        col = mix(col, b.rgb, min(1.0, b.a * 0.95));
        float near = 1.0 - smoothstep(5.0, 26.0, dist);
        if (near > 0.0) {
          vec4 f = tileAt(p + 1.3, 1.7, 1.31);
          col = mix(col, f.rgb, min(1.0, f.a * 1.2) * near);
        }
        // mowing stripes: blades bent toward or away from you (they flip as you walk round)
        float inG = 1.0 - smoothstep(-0.2, 0.6, outside);
        vec2 vd = normalize(cameraPosition.xz - p + 1e-4);
        float stripe = smoothstep(-0.15, 0.15, sin(p.x * 3.14159 / 1.15));
        col *= 1.0 + inG * (stripe - 0.5) * 0.085 * vd.y;
        // the neighbours' lawn, then fields with hedgerows, fading into the haze
        if (outside > 0.3) {
          float n1 = vnoise(p * 0.11);
          float n2 = vnoise(p * 0.023 + 7.0);
          vec3 neigh = col * mix(vec3(1.06, 1.0, 0.86), vec3(0.9, 1.02, 0.92), n2) * (0.92 + 0.16 * n1);
          col = mix(col, neigh, smoothstep(0.3, 2.5, outside));
          vec2 g = p / vec2(46.0, 33.0) + vec2(vnoise(p * 0.013), vnoise(p * 0.017 + 3.0)) * 0.5;
          vec2 cell = floor(g);
          vec2 fr = fract(g);
          float hsh = hash12(cell);
          vec3 field = uLawnBase * mix(vec3(0.97, 1.03, 0.92), vec3(1.12, 1.06, 0.78), step(0.62, hsh));
          field = mix(field, uLawnBase * vec3(0.88, 0.97, 0.86), step(hsh, 0.25));
          field = mix(field, uLawnBase * vec3(1.5, 1.0, 0.9) * 0.7, step(0.92, hsh)); // a ploughed one
          field *= 0.94 + 0.12 * vnoise(p * 0.21 + hsh * 50.0);
          float edge = min(min(fr.x, 1.0 - fr.x) * 46.0, min(fr.y, 1.0 - fr.y) * 33.0);
          field = mix(field * vec3(0.8, 0.88, 0.78), field, smoothstep(0.3, 1.0, edge)); // field margins
          col = mix(col, field, smoothstep(10.0, 26.0, outside));
        }
        float ao = groundAO(vWorld);
        // lusher and a bit bluer in the canopy's shade
        col = mix(col, col * vec3(0.82, 1.0, 0.86), (1.0 - ao) * 0.7);
        vec4 lm = lightmapAt(vWorld);
        float ndl = max(uSunDir.y, 0.0);
        vec3 hemi = mix(uGroundColor, uSkyColor, 0.75 + 0.25 * vNormalW.y);
        col = col * (uSunColor * ndl * lm.r + hemi * ao);
        ${U}
      }
    `,fog:!1})}function Me(e){if(G)return{uSoilTile:{value:G},uSoilMean:{value:new l(...J)}};let t={uSoilTile:{value:ye([128,128,128,255])},uSoilMean:{value:new l(.2159,.2159,.2159)}};return be(()=>{let n=t.uSoilTile.value;t.uSoilTile.value=Ce(),t.uSoilMean.value.setRGB(...J),n?.dispose(),e?.()}),t}function Ne(e,t){return new o({uniforms:{...e,...t},defines:{USE_VCOLOR:``},vertexShader:H,fragmentShader:`
      ${M}
      ${N}
      ${V}
      uniform sampler2D uSoilTile;
      uniform vec3 uSoilMean;
      varying vec3 vWorld;
      varying vec3 vNormalW;
      varying vec3 vColor;
      void main() {
        vec3 n = normalize(vNormalW);
        vec2 p = n.y > 0.5 ? vWorld.xz : vec2(vWorld.x + vWorld.z, vWorld.y * 3.0);
        float dist = length(cameraPosition - vWorld);
        vec3 t1 = texture2D(uSoilTile, p / 0.95).rgb / uSoilMean;
        vec3 t2 = texture2D(uSoilTile, p / 3.3 + 0.41).rgb / uSoilMean;
        vec3 detail = mix(t1, vec3(1.0), smoothstep(8.0, 40.0, dist)) * mix(vec3(1.0), t2, 0.45);
        vec3 col = vColor * detail * (0.92 + 0.16 * vnoise(vWorld.xz * 0.7));
        float ao = groundAO(vWorld);
        float vis = n.y > 0.5 ? lightmapAt(vWorld).r : sunVisibility(vWorld);
        float ndl = max(dot(n, uSunDir), 0.0);
        vec3 hemi = mix(uGroundColor, uSkyColor, n.y * 0.5 + 0.5);
        col = col * (uSunColor * ndl * vis + hemi * ao);
        ${U}
      }
    `,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,fog:!1})}function Pe(){return{uRipple:{value:we()},uSkyTop:{value:new l(`#94bde2`)},uSkyHorizon:{value:new l(`#dfe9e4`)}}}function Fe(e,t){return new o({uniforms:{...e,...t},defines:{USE_VCOLOR:``},vertexShader:H,fragmentShader:`
      ${M}
      ${N}
      uniform sampler2D uRipple;
      uniform vec3 uSkyTop;
      uniform vec3 uSkyHorizon;
      varying vec3 vWorld;
      varying vec3 vNormalW;
      varying vec3 vColor;
      void main() {
        vec3 n0 = normalize(vNormalW);
        float ao = groundAO(vWorld);
        float vis = sunVisibility(vWorld);
        vec3 col;
        if (n0.y < 0.6) {
          // pool walls / banks: plain lit tint
          vec3 hemi = mix(uGroundColor, uSkyColor, n0.y * 0.5 + 0.5);
          col = vColor * (uSunColor * max(dot(n0, uSunDir), 0.0) * vis + hemi * ao);
        } else {
          vec2 p = vWorld.xz;
          vec2 r1 = texture2D(uRipple, p * 0.31 + vec2(uTime * 0.021, uTime * 0.013)).rg * 2.0 - 1.0;
          vec2 r2 = texture2D(uRipple, p * 0.83 + vec2(-uTime * 0.017, uTime * 0.027)).rg * 2.0 - 1.0;
          vec2 sl = (r1 + r2 * 0.6) * 0.16;
          vec3 n = normalize(vec3(sl.x, 1.0, sl.y));
          vec3 V = normalize(cameraPosition - vWorld);
          float cosT = clamp(dot(n, V), 0.0, 1.0);
          float F = 0.03 + 0.97 * pow(1.0 - cosT, 5.0);
          vec3 R = reflect(-V, n);
          vec3 skyR = mix(uSkyHorizon, uSkyTop, smoothstep(0.0, 0.6, R.y));
          // depth: the vertex tint, darker toward the middle and under the banks (AO)
          vec3 hemi = mix(uGroundColor, uSkyColor, 0.8);
          vec3 deep = vColor * (hemi * (0.55 + 0.45 * ao) + uSunColor * max(uSunDir.y, 0.0) * vis * 0.35);
          col = mix(deep, skyR * (0.55 + 0.45 * ao), F * 0.9);
          float gl = pow(max(dot(R, uSunDir), 0.0), 220.0);
          col += uSunColor * (gl * 6.0 + pow(max(dot(R, uSunDir), 0.0), 24.0) * 0.12) * vis;
          col *= 0.75 + 0.25 * ao;
        }
        ${U}
      }
    `,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!1})}export{j as C,k as D,A as E,w as O,M as S,ne as T,me as _,Ne as a,ae as b,Pe as c,De as d,fe as f,ie as g,ue as h,Oe as i,T as k,Se as l,de as m,Ae as n,Me as o,he as p,ke as r,Fe as s,je as t,xe as u,pe as v,re as w,N as x,ge as y};