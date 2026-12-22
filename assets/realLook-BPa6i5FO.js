import{$ as e,R as t,Y as n,q as r,x as i}from"./index-B44TTKn7.js";import{$ as a,A as o,B as s,Bt as c,C as l,Ct as u,Dt as d,Et as f,F as p,Ft as m,G as h,H as g,I as _,It as v,J as y,K as b,Lt as x,M as S,O as C,Ot as w,P as T,Q as E,R as D,Rt as O,S as k,St as A,T as j,Tt as M,U as N,V as P,Vt as F,W as I,X as L,Y as ee,Z as te,a as R,bt as ne,c as re,ct as ie,ft as ae,gt as oe,ht as se,i as ce,it as le,j as ue,k as de,kt as fe,lt as pe,mt as me,n as he,nt as ge,o as _e,ot as ve,pt as ye,r as be,rt as xe,st as Se,t as Ce,u as we,ut as Te,v as Ee,xt as De,y as Oe,yt as ke,z as Ae,zt as je}from"./tier-Dfakhk_U.js";function Me(){return{uTime:{value:0},uWind:{value:.35},uWindDir:{value:new O(.8,.6).normalize()},uSunDir:{value:new je(.4,.8,.3).normalize()},uSunColor:{value:new _(1,.96,.9)},uDay:{value:180}}}var Ne=`
uniform float uTime;
uniform float uWind;
uniform vec2 uWindDir;
`,Pe=`
vec3 realWind(vec3 worldPos, float flex, float phase) {
  if (uWind <= 0.0 || flex <= 0.0) return vec3(0.0);
  float along = dot(worldPos.xz, uWindDir);
  float gust = 0.55 + 0.45 * sin(uTime * 0.7 - along * 0.18 + phase * 1.3);
  gust *= 0.75 + 0.25 * sin(uTime * 0.23 - along * 0.05);
  float sway = sin(uTime * 1.9 + phase * 6.2831 + along * 0.6) * 0.35 + 0.65;
  float flutter = sin(uTime * 7.3 + phase * 40.0 + worldPos.y * 3.0) * 0.12;
  float k = uWind * flex * flex;
  vec2 push = uWindDir * k * (gust * sway * 0.22 + flutter * 0.05);
  return vec3(push.x, -k * gust * 0.04, push.y);
}
`,Fe={drawCalls:0,triangles:0,instances:0,textureMB:0,writeMs:0},Ie=`leaf-broad-a.leaf-broad-b.leaf-lobed.leaf-palmate.leaf-small-a.leaf-narrow-a.leaf-compound.twig.leaf-needle.leaf-pine.leaf-scale.leaf-yew.leaf-small-b.leaf-narrow-b.leaf-big.twig-b.bloom-blossom-a.bloom-blossom-b.bloom-star.bloom-rose.bloom-umbel.bloom-spike.bloom-rose-bud.bloom-umbel-b.fill-small.fill-needle`.split(`.`);function Le(e){let t=Ie.indexOf(e),n=t%8,r=Math.floor(t/8),i=1.5/(256*8),a=1.5/(256*4);return{u0:n/8+i,u1:(n+1)/8-i,v1:1-r/4-a,v0:1-(r+1)/4+a}}function Re(e){let t=Ie.indexOf(e);return{x:t%8*256,y:Math.floor(t/8)*256,w:256,h:256}}function ze(e){switch(e){case`broad`:return[`leaf-broad-a`,`leaf-broad-b`];case`lobed`:return[`leaf-lobed`];case`palmate`:return[`leaf-palmate`];case`small`:return[`leaf-small-a`,`leaf-small-b`];case`narrow`:return[`leaf-narrow-a`,`leaf-narrow-b`];case`compound`:return[`leaf-compound`];case`needle`:return[`leaf-needle`];case`pine`:return[`leaf-pine`];case`scale`:return[`leaf-scale`];case`yew`:return[`leaf-yew`]}}function Be(e){return e===`needle`||e===`yew`||e===`scale`||e===`pine`?`fill-needle`:`fill-small`}function Ve(e){switch(e){case`blossom`:return[`bloom-blossom-a`,`bloom-blossom-b`];case`star`:return[`bloom-star`];case`rose`:return[`bloom-rose`,`bloom-rose`,`bloom-rose-bud`];case`umbel`:return[`bloom-umbel`,`bloom-umbel-b`];case`spike`:return[`bloom-spike`];case`none`:return[]}}var He=[`smooth`,`birch`,`furrowed`,`plated`,`scaly`,`cherry`,`fibrous`,`twig`];function Ue(e){let t=Math.max(0,He.indexOf(e)),n=He.length,r=2/(256*n);return{u0:t/n+r,u1:(t+1)/n-r}}var We=class{tex;data;capacity;constructor(e){this.capacity=Math.max(16,Math.ceil(e/16)*16);let t=this.capacity/16;this.data=new Float32Array(this.capacity*4*4),this.tex=new s(this.data,64,t,A,b),this.tex.minFilter=se,this.tex.magFilter=se,this.tex.generateMipmaps=!1,this.tex.needsUpdate=!0}set(e,t,n,r,i,a){let o=(e*4+t)*4;this.data[o]=n,this.data[o+1]=r,this.data[o+2]=i,this.data[o+3]=a}dispose(){this.tex.dispose()}},Ge=`
#ifdef USE_BATCHING
  mat4 rtM = modelMatrix * batchingMatrix;
#else
  mat4 rtM = modelMatrix;
#endif
  vec3 rtWorld = (rtM * vec4(transformed, 1.0)).xyz;
  vec3 rtOrigin = (rtM * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  float rtPhase = fract(sin(dot(rtOrigin.xz, vec2(12.9898, 78.233))) * 43758.5453);
`,Ke=`
  {
    vec3 rtOff = realWind(rtWorld, aux.x, rtPhase);
    transformed += inverse(mat3(rtM)) * rtOff;
  }
`,qe=`
uniform highp sampler2D uTreeData;
vec4 rtData(float iid, int slot) {
  int i = int(iid + 0.5);
  return texelFetch(uTreeData, ivec2((i % 16) * 4 + slot, i / 16), 0);
}
`,Je=`
  vec3 rtTint = vec3(1.0);
  float rtKeep = 1.0;
  {
#ifdef USE_BATCHING
    float iid = getIndirectIndex(gl_DrawID);
#else
    float iid = 0.0;
#endif
    vec4 d0 = rtData(iid, 0);
    vec4 d1 = rtData(iid, 1);
    vec4 d2 = rtData(iid, 2);
    vec4 d3 = rtData(iid, 3);
    float rnd = aux.z;
    float kind = aux.w;
    if (kind < 0.5) {
      rtKeep = step(rnd, d0.a);
      // each spray its own shade; young leaves lighter, yellower
      vec3 summer = d0.rgb * (0.84 + 0.32 * fract(rnd * 3.731));
      summer = mix(summer, summer * vec3(1.35, 1.32, 0.62), d3.a);
      // autumn: sprays turn one by one, each a little different
      float r2 = fract(rnd * 7.13);
      float turn = smoothstep(r2 - 0.18, r2 + 0.18, d1.a * 1.25 - 0.1);
      vec3 aut = d1.rgb * (0.7 + 0.6 * fract(rnd * 13.7));
      aut = mix(aut, vec3(0.55, 0.36, 0.035), fract(rnd * 5.3) * 0.4);
      rtTint = mix(summer, aut, turn);
    } else if (kind < 1.5) {
      rtKeep = step(rnd, d2.a);
      rtTint = d2.rgb * (0.9 + 0.2 * fract(rnd * 3.1));
    } else {
      rtTint = d3.rgb * (0.85 + 0.3 * fract(rnd * 2.3));
    }
  }
`;function Ye(e,t){let n=e.uniforms,r={uTime:n.uTime,uWind:n.uWind,uWindDir:n.uWindDir},i={uTreeData:{value:null},uTransl:{value:1},uCrownLight:{value:.16}},a=e.track(new me({map:t.barkMap,normalMap:t.barkNormal,roughness:1,metalness:0}));a.normalScale.set(1.15,1.15),a.onBeforeCompile=e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${Ne}\n${Pe}\nattribute vec4 aux;\nvarying vec3 vRtAo;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${Ge}\n${Ke}\nvRtAo = aux.yzw;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRtAo;`).replace(`#include <color_fragment>`,`#if defined( USE_COLOR_ALPHA )
  diffuseColor.rgb *= vColor.rgb;
  float rtLeafy = vColor.a;
#else
  float rtLeafy = 1.0;
#endif
  // young wood: thin shoots darker and browner than the trunk's weathered bark
  diffuseColor.rgb *= mix( vec3( 0.62, 0.52, 0.42 ), vec3( 1.0 ), smoothstep( 0.05, 0.6, vRtAo.z ) );`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = roughness;
#ifdef USE_NORMALMAP
  roughnessFactor *= texture2D( normalMap, vNormalMapUv ).a;
#endif`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
  {
    float occ = vRtAo.x * mix(1.0, vRtAo.y, rtLeafy);
    reflectedLight.indirectDiffuse *= occ;
    reflectedLight.indirectSpecular *= occ;
    reflectedLight.directDiffuse *= mix(1.0, vRtAo.x, 0.5);
  }`)},a.customProgramCacheKey=()=>`real-tree-bark-1`;let o=new Te({depthPacking:De});o.onBeforeCompile=e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${Ne}\n${Pe}\nattribute vec4 aux;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${Ge}\n${Ke}`)},o.customProgramCacheKey=()=>`real-tree-bark-depth-1`;let s=e.track(new me({map:t.leafMap,normalMap:t.leafNormal,alphaTest:.5,side:2,roughness:.66,metalness:0}));s.normalScale.set(.9,.9);let c=l.normal_fragment_begin.replace(/#ifdef DOUBLE_SIDED\s*normal \*= faceDirection;\s*#endif/,``),u=l.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? (getShadow\( directionalShadowMap\[ i \][^;]*\) : 1\.0);/,`gRtSh = ( directLight.visible && receiveShadow ) ? $1;
		directLight.color *= mix( gRtSh, 1.0, uCrownLight );`);s.onBeforeCompile=e=>{Object.assign(e.uniforms,r,i),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${Ne}\n${Pe}\n${qe}\nattribute vec4 aux;\nvarying vec3 vRtTint;\nvarying vec2 vRtAk;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${Je}
${Ge}
${Ke}
  if (rtKeep < 0.5) transformed = vec3(0.0);
  vRtTint = rtTint;
  vRtAk = vec2(aux.y, aux.w);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRtTint;
varying vec2 vRtAk;
uniform float uTransl;
uniform float uCrownLight;
float gRtTr = 0.0;
float gRtSh = 1.0;`).replace(`#include <color_fragment>`,`if (vRtAk.y > 0.5 && vRtAk.y < 1.5) {
    // flowers: the petals take the flower colour, the (green-drawn) stalks stay green
    float rtStalk = smoothstep(0.02, 0.08, diffuseColor.g - max(diffuseColor.r, diffuseColor.b));
    diffuseColor.rgb *= mix(vRtTint, vec3(0.42, 0.48, 0.28), rtStalk);
  } else diffuseColor.rgb *= vRtTint;`).replace(`#include <normal_fragment_begin>`,c).replace(`#include <lights_fragment_begin>`,u).replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>
void RE_Direct_Leaf( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
  RE_Direct_Physical( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
  if (gRtTr > 0.0) {
    // light arriving from behind the leaf, strongest looking into the sun;
    // through the crown's own shadow some still arrives (a few leaf layers)
    vec3 sun = directLight.color / max( mix( gRtSh, 1.0, uCrownLight ), 1e-3 ) * mix( gRtSh, 1.0, 0.28 );
    float back = saturate( dot( -geometryNormal, directLight.direction ) );
    float into = pow( saturate( dot( -geometryViewDir, directLight.direction ) ), 4.0 );
    vec3 trans = pow( max( material.diffuseColor, vec3( 1e-4 ) ), vec3( 0.8 ) ) * vec3( 1.0, 1.05, 0.55 );
    reflectedLight.directDiffuse += sun * trans * gRtTr * uTransl * ( 0.25 * back + 1.2 * into );
  }
}
#undef RE_Direct
#define RE_Direct RE_Direct_Leaf`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
#ifdef USE_NORMALMAP
  gRtTr = vRtAk.y > 1.5 ? 0.0 : texture2D( normalMap, vNormalMapUv ).a;
#endif`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
  reflectedLight.indirectDiffuse *= vRtAk.x;
  reflectedLight.indirectSpecular *= vRtAk.x * vRtAk.x * 0.4;
  reflectedLight.directDiffuse *= mix(1.0, vRtAk.x, 0.3);`)},s.customProgramCacheKey=()=>`real-tree-foliage-1`;let d=new Te({depthPacking:De,map:t.leafMap,alphaTest:.5,side:2});return d.onBeforeCompile=e=>{Object.assign(e.uniforms,r,i),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${Ne}\n${Pe}\n${qe}\nattribute vec4 aux;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${Je}
${Ge}
${Ke}
  if (rtKeep < 0.5) transformed = vec3(0.0);`)},d.customProgramCacheKey=()=>`real-tree-foliage-depth-1`,{bark:a,barkDepth:o,foliage:s,foliageDepth:d,uniforms:i,bindData(e){i.uTreeData.value=e},setTextures(e){a.map=e.barkMap,a.normalMap=e.barkNormal,s.map=e.leafMap,s.normalMap=e.leafNormal,d.map=e.leafMap}}}function Xe(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Ze=(e,t,n)=>Math.min(n,Math.max(t,e)),Qe=(e,t,n)=>{let r=Ze((n-e)/(t-e),0,1);return r*r*(3-2*r)},$e=(e,t,n)=>e+(t-e)*n,et=2.39996323,z=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},tt=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],nt=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],rt=(e,t)=>{let n=e<t?(e-t)/t:(e-t)/(1-t);return Math.sqrt(Math.max(0,1-n*n))},it={round:e=>rt(e,.45),spreading:e=>rt(e,.42)**.55,blossom:e=>rt(e,.42)**.7,columnar:e=>rt(e,.42)**1.1,weeping:e=>e<.6?.78+.22*(e/.6)**.7:rt(.5+(e-.6)/.4*.5,.5),conical:e=>Math.max(0,1-e)**1.08*(e<.05?.75+5*e:1),column:e=>(e<.74?1:rt(.5+(e-.74)/.26*.5,.5))*(.84+.16*Math.min(1,e*5)),mound_conifer:e=>rt(e,.12)**.8,mound:e=>rt(e,.4)**.85,upright:e=>(.42+.58*Math.sin(Math.min(1,e*1.25)*Math.PI*.5))*rt(e,.66)**.6,clipped:e=>(e<.82?.9+.1*Math.sin(e/.82*Math.PI*.5):rt(.5+(e-.82)/.18*.5,.5))*(e<.08?.86+1.75*e:1),rose:e=>(.35+.65*Math.sin(Math.min(1,e*1.3)*Math.PI*.5))*rt(e,.7)**.5,dome:e=>rt(e,.25)**.9};function at(e,t,n){if(t<e.yb||t>e.yt)return 0;let r=(t-e.yb)/(e.yt-e.yb),i=1+e.l[0]*Math.sin(2*n+e.l[3]+r*2.3)+e.l[1]*Math.sin(3*n+e.l[4]-r*3.1)+e.l[2]*Math.sin(5*n+e.l[5]+r*4.7),a=e.box?1/(Math.abs(Math.cos(n))**4+Math.abs(Math.sin(n))**4)**.25:1;return e.R*it[e.form](r)*i*a}var ot=(e,t,n,r)=>Math.hypot(t,r)<=at(e,n,Math.atan2(r,t))+1e-6;function st(e,t,n){let r=2.2*Math.max(e.R,e.yt),i=Math.max(.01,Math.min(e.R,e.yt-e.yb)/28),a=!1;for(let o=0;o<=r;o+=i)if(ot(e,t[0]+n[0]*o,t[1]+n[1]*o,t[2]+n[2]*o))a=!0;else if(a)return o;return a?r:0}var ct=e=>({crownBase:.3,stems:[1,1],stemTilt:[0,0],leader:.62,levels:3,n:[6,6,5],angle:[1.05,.75,.7],angleTop:.5,spread:.25,startT:[.3,.2,.25],lenK:[1,.58,.5],apical:[.2,.35,.3],upBias:[.12,.3,.25],outBias:[0,.3,.45],gravity:[0,.05,.12,.16],photo:[.02,.08,.1,.12],gnarl:[.05,.4,.65,.9],whorl:!1,leafFrom:2,leafT0:.25,leafPerM:9,shell:0,hang:!1,radiusK:1,...e}),lt={round:ct({n:[7,10,8],leafPerM:12}),spreading:ct({crownBase:.16,leader:.4,n:[7,9,8],leafPerM:12,angle:[1.2,.85,.75],angleTop:.8,upBias:[.05,.12,.18],gravity:[0,.05,.1,.14],gnarl:[.08,.45,.7,.9],lenK:[1,.55,.5],radiusK:.85}),blossom:ct({crownBase:.24,leader:.45,n:[6,10,8],angle:[1,.8,.75],angleTop:.65,gnarl:[.1,.55,.8,1],gravity:[0,.06,.12,.15],leafPerM:12,radiusK:1.05}),columnar:ct({crownBase:.12,leader:.9,n:[12,6,6],angle:[.45,.5,.6],angleTop:.3,spread:.12,apical:[.4,.3,.3],upBias:[.35,.4,.3],gravity:[0,0,.04,.08],photo:[.02,.2,.15,.12],leafPerM:11}),weeping:ct({crownBase:.08,leader:.7,n:[7,9,8],outBias:[0,.2,.1],angle:[.9,.9,.6],angleTop:.6,upBias:[.2,-.3,-.4],gravity:[0,.05,.75,1.2],photo:[.02,.14,0,0],gnarl:[.05,.3,.3,.4],lenK:[1,.75,.6],startT:[.45,.15,.1],hang:!0,leafPerM:11}),conical:ct({crownBase:.03,leader:.97,n:[20,7,0],levels:2,angle:[1.45,.95,.7],angleTop:1.05,spread:.1,apical:[1,.6,0],upBias:[0,0,0],gravity:[0,.18,.1,0],photo:[0,.05,.05,0],gnarl:[.02,.12,.25,0],whorl:!0,leafFrom:1,leafT0:.12,leafPerM:10,startT:[.04,.1,0]}),column:ct({crownBase:.02,stems:[3,5],stemTilt:[.03,.12],levels:1,n:[7,0,0],angle:[.4,.5,.5],angleTop:.4,startT:[.1,0,0],lenK:[.4,0,0],upBias:[.5,0,0],gravity:[0,0,0,0],photo:[.1,.2,0,0],gnarl:[.1,.3,0,0],leafFrom:1,leafT0:.3,leafPerM:3,shell:1.15}),mound_conifer:ct({crownBase:0,stems:[5,9],stemTilt:[.7,1.25],levels:2,n:[5,4,0],angle:[.7,.6,.5],angleTop:.6,upBias:[.3,.2,0],gravity:[.15,.1,.1,0],photo:[.25,.15,.1,0],gnarl:[.3,.4,.5,0],leafFrom:1,leafT0:.3,leafPerM:8,shell:1.2}),mound:ct({crownBase:0,stems:[6,12],stemTilt:[.2,.95],levels:2,n:[5,4,0],angle:[.75,.7,.6],angleTop:.6,upBias:[.35,.25,0],gravity:[.25,.2,.25,0],photo:[.35,.15,.1,0],gnarl:[.35,.55,.7,0],startT:[.15,.25,0],leafFrom:1,leafT0:.1,leafPerM:12,shell:.75}),upright:ct({crownBase:0,stems:[6,11],stemTilt:[.08,.5],levels:2,n:[5,4,0],angle:[.6,.65,.6],angleTop:.55,upBias:[.3,.2,0],gravity:[.32,.2,.25,0],photo:[.3,.1,.05,0],gnarl:[.25,.5,.7,0],startT:[.18,.25,0],leafFrom:0,leafT0:.14,leafPerM:12,shell:.55}),clipped:ct({crownBase:0,stems:[3,6],stemTilt:[.1,.5],levels:1,n:[4,0,0],angle:[.6,.5,.5],angleTop:.5,lenK:[.45,0,0],upBias:[.3,0,0],gravity:[0,0,0,0],photo:[.2,.1,0,0],gnarl:[.2,.4,0,0],leafFrom:1,leafT0:.4,leafPerM:4,shell:1.5}),rose:ct({crownBase:0,stems:[4,7],stemTilt:[.15,.55],levels:2,n:[4,3,0],angle:[.7,.7,.6],angleTop:.6,upBias:[.3,.2,0],gravity:[.4,.3,.3,0],photo:[.25,.1,.05,0],gnarl:[.3,.5,.6,0],startT:[.2,.3,0],leafFrom:0,leafT0:.15,leafPerM:11,shell:.2}),dome:ct({crownBase:0,stems:[14,26],stemTilt:[.05,1.15],levels:1,n:[3,0,0],angle:[.45,.5,.5],angleTop:.45,startT:[.25,0,0],lenK:[.5,0,0],upBias:[.35,0,0],gravity:[.12,.1,0,0],photo:[.45,.2,0,0],gnarl:[.3,.5,0,0],leafFrom:0,leafT0:.15,leafPerM:22,shell:1.4})},ut={broad:1,lobed:1,palmate:1.45,small:1.2,narrow:1.3,compound:1.15,needle:1.15,pine:1.2,scale:1,yew:1.1},dt={broad:.42,lobed:.48,palmate:.38,small:.24,narrow:.24,compound:.44,needle:.46,pine:.5,scale:.36,yew:.34};function ft(e,t,n){let r=n?Ze((t/6)**.35,.55,1.2):.62*Ze((t/1.6)**.3,.6,1.05);return dt[e]*r}var pt=class{pos=[];nor=[];uv=[];aux=[];idx=[];get n(){return this.pos.length/3}v(e,t,n,r,i,a,o,s){return this.pos.push(e[0],e[1],e[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(n,r),this.aux.push(i,a,o,s),this.n-1}tri(e,t,n){this.idx.push(e,t,n)}build(){return{position:new Float32Array(this.pos),normal:new Float32Array(this.nor),uv:new Float32Array(this.uv),aux:new Float32Array(this.aux),index:new Uint32Array(this.idx),vertices:this.n,triangles:this.idx.length/3}}};function mt(e,t){let n=e.p.length-1,r=Ze(t,0,1)*n,i=Math.min(n-1,Math.floor(r)),a=r-i,o=e.p[i],s=e.p[i+1],c=e.d[i],l=e.d[i+1];return{p:[$e(o[0],s[0],a),$e(o[1],s[1],a),$e(o[2],s[2],a)],d:z([$e(c[0],l[0],a),$e(c[1],l[1],a),$e(c[2],l[2],a)]),r:$e(e.r[i],e.r[i+1],a),f:$e(e.f[i],e.f[i+1],a)}}function ht(e,t){let n=z(tt(e,Math.abs(e[1])<.92?[0,1,0]:[1,0,0])),r=tt(e,n),i=Math.cos(t),a=Math.sin(t);return[n[0]*i+r[0]*a,n[1]*i+r[1]*a,n[2]*i+r[2]*a]}function*gt(e){let t=e.species,n=e.lod===1,r=lt[t.form],i=n&&r.levels>1?{...r,levels:r.levels-1,leafFrom:Math.min(r.leafFrom,r.levels-1),n:[r.n[0],r.n[1],r.n[2]]}:r,a=Xe(e.seed*2654435761+977),o=Math.max(.2,e.h),s=Math.max(.15,e.w),c=s/2,l=Ze(e.detail,.3,1.5),u=Ze(e.density,.15,1),d=t.tree?Ze((3.4-s)/2.6,0,1):0,f=Ze(Math.sqrt(o*s)/(t.tree?6:1.6),.35,1.25),p=t.form===`dome`&&t.bloom===`spike`?o*.62:o,m=ft(t.leaf,o,t.tree)*(n?1.9:1),h=i.crownBase*o*(1-.3*d),g={yb:h,yt:Math.max(h+.3*(p-h),p-.35*m),R:Math.max(c*.6,c-.3*m),box:!!e.hedge&&(t.form===`clipped`||t.form===`column`),form:t.form,l:[.05+a()*.06,.03+a()*.05,.02+a()*.03,a()*6.28,a()*6.28,a()*6.28].map((n,r)=>r<3?n*(t.form===`clipped`?.35:t.form===`column`?e.hedge?.25:.5:1):n)},_=[0,(g.yb+g.yt)/2,0],v=Math.max(.1,(g.yt-g.yb)/2),y=g.R,b=e=>z([e[0]/(y*y),(e[1]-_[1])/(v*v),e[2]/(y*y)]),x=[],S=t.tree?.0035:.0022,C=[o/9,Math.max(.12,o/14),Math.max(.08,o/22),Math.max(.05,o/34)],w=n?[8,5,4,3]:[14,10,6,4],T=(e,t,n,r,o,s,c,l,u)=>{let d=Math.min(3,s),f=Ze(Math.ceil(n/C[d]),2,w[d]),p=n/f,m={level:s,p:[],d:[],r:[],f:[],len:n,parent:u},h=[e[0],e[1],e[2]],v=z(t);for(let e=0;e<=f;e++){let t=e/f,n=Math.max(S*.6,r+(o-r)*t**.85);if(m.p.push(h),m.d.push(v),m.r.push(n),m.f.push(Math.min(1,c+l*t)),e===f)break;let u=i.gnarl[d]*p/Math.max(.6,Math.sqrt(n*40)),y=i.gravity[d]*(.35+t)*p,b=i.photo[d]*(1-.5*t)*p,x=[v[0]+(a()-.5)*2*u,v[1]+(a()-.5)*2*u+b-y,v[2]+(a()-.5)*2*u];if(s>0){let e=[h[0]+x[0]*p,h[1]+x[1]*p,h[2]+x[2]*p];if(e[1]>g.yb&&!ot(g,e[0],e[1],e[2])){let t=z([-e[0],(_[1]-e[1])*.35,-e[2]]);x=[x[0]+t[0]*.45,x[1]+t[1]*.45,x[2]+t[2]*.45]}}v=z(x),h=[h[0]+v[0]*p,h[1]+v[1]*p,h[2]+v[2]*p],h[1]<.02&&s>0&&(h[1]=.02+a()*.02)}return x.push(m),x.length-1};function*E(e,r){let s=x[e],u=s.level+1;if(u>i.levels)return;let p=u-1,m=i.n[p];if(m<=0)return;let h=Ze(s.len/Math.max(.05,r),.35,1.6);m=Math.max(1,Math.round(m*h*$e(.55,1,Ze(f,0,1))*(1-.45*d)*Math.sqrt(l)*(n?.8:1)));let _=i.startT[p],y=a()*Math.PI*2,C=i.whorl&&u===1,w=[];if(C){let e=Ze(o/(9+4*f),.14,.55),t=g.yb+.04*o;for(let n=t,r=0;n<s.len*.94;n+=e*(.85+a()*.3),r++){let e=4+Math.floor(a()*2.5),t=a()*6.28;for(let r=0;r<e;r++)w.push({t:n/s.len,az:t+r/e*Math.PI*2+(a()-.5)*.4})}}else{for(let e=0;e<m;e++)w.push({t:_+(1-_)*((e+.5+(a()-.5)*.7)/m),az:y+e*et+(a()-.5)*.6});if(u===1&&s.level===0&&t.tree&&t.form!==`conical`&&t.form!==`columnar`){let e=2+Math.floor(a()*2),t=a()*6.28;for(let n=0;n<e;n++)w.push({t:.995,az:t+n/e*Math.PI*2+(a()-.5)*.5})}}let D=t.form===`conical`;for(let n of w){let r=Ze(n.t,.02,.985),l=mt(s,r),d;if(D&&u===2){let e=z(tt(l.d,[0,1,0])),t=Math.round(n.az*7)%2==0?1:-1,r=i.angle[p]+(a()-.5)*i.spread;d=z([l.d[0]*Math.cos(r)+e[0]*Math.sin(r)*t,l.d[1]*Math.cos(r)+.05,l.d[2]*Math.cos(r)+e[2]*Math.sin(r)*t])}else{let e=(u===1?$e(i.angle[0],i.angleTop,r**1.6):i.angle[p])+(a()-.5)*2*i.spread,t=ht(l.d,n.az),o=i.outBias[p],s=o>0?b(l.p):[0,0,0];d=z([l.d[0]*Math.cos(e)+t[0]*Math.sin(e)+s[0]*o,l.d[1]*Math.cos(e)+t[1]*Math.sin(e)+i.upBias[p]+s[1]*o*.5,l.d[2]*Math.cos(e)+t[2]*Math.sin(e)+s[2]*o])}let f=st(g,l.p,d),m=u===1?s.level===0&&t.tree?2.2*Math.max(c,v):i.lenK[0]*s.len:i.lenK[p]*s.len,h=Math.min(m*(1-i.apical[p]*r),f*(.78+a()*.2));if(D&&u===1&&(h=Math.max(h,f*.92)),h<Math.max(.03,o*.012))continue;let _=Math.max(S,Math.min(l.r*.82,l.r*Ze(.32+.6*Math.sqrt(h/Math.max(.05,s.len)),.3,.8))),y=Math.max(S*.7,_*.14),x=u===1?.38:u===2?.3:.22;yield*E(T(l.p,d,h,_,y,u,l.f,t.tree?x:x*.8,e),h),yield}}let D=i.stems[0]+Math.floor(a()*(i.stems[1]-i.stems[0]+1)),O=n&&D>1?Math.max(3,Math.round(D*.55)):D;if(t.tree){let e=Ee(o,s)*i.radiusK,n=o*$e(i.leader,Math.min(.97,i.leader+.2),d),r=T([0,-.12,0],z([(a()-.5)*.08,1,(a()-.5)*.08]),n+.12,e*1.15,e*(t.form===`conical`||t.form===`columnar`?.08:.42),0,0,.12,-1),c=x[r];c.r[0]=e*1.6;let l=Ze(.24/Math.max(.01,c.p[1][1]-c.p[0][1]),.05,.8),u=[$e(c.p[0][0],c.p[1][0],l),$e(c.p[0][1],c.p[1][1],l),$e(c.p[0][2],c.p[1][2],l)];c.p.splice(1,0,u),c.d.splice(1,0,c.d[0]),c.r.splice(1,0,e*1.2),c.f.splice(1,0,0),yield*E(r,n)}else{let e=Math.min(.06+c*.12,.3),n=Ze(.006+o*.008+s*.004,.006,.045);for(let r=0;r<O;r++){let s=a()*Math.PI*2,c=e*Math.sqrt(a()),l=[Math.cos(s)*c,-.04,Math.sin(s)*c],u=O===1?0:r/(O-1),d=$e(i.stemTilt[0],i.stemTilt[1],t.form===`dome`?u**.7:a()),f=s+(a()-.5)*.6,p=[Math.cos(f)*Math.sin(d),Math.cos(d),Math.sin(f)*Math.sin(d)],m=st(g,[l[0],Math.max(.01,l[1]),l[2]],p),h=Math.max(o*.25,m*(.86+a()*.14));yield*E(T(l,p,h,n*(.7+a()*.5),n*.18,0,0,.55,-1),h)}}let k=new pt,A=Ue(t.bark);for(let e=0;e<x.length;e++){e%8==7&&(yield);let r=x[e],i=r.r[0],o=i>.12?12:i>.05?9:i>.02?6:i>.007?4:3;l<.8&&(o=Math.max(3,Math.round(o*.7))),n&&(o=Math.max(3,Math.round(o*.6)));let s=2*Math.PI*Math.max(i,.012),c=a(),u=0,d=ht(r.d[0],0),f=k.n;for(let e=0;e<r.p.length;e++){let n=r.p[e],i=r.d[e];if(e>0){let t=r.p[e-1];u+=Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2])/(s*2);let a=nt(d,i);d=z([d[0]-i[0]*a,d[1]-i[1]*a,d[2]-i[2]*a])}let a=tt(i,d),l=.55+.45*Qe(-.05,.6,n[1]);r.parent>=0&&(l*=.62+.38*Qe(0,.3,e/Math.max(1,r.p.length-1)));let f=n[0]/y,p=(n[1]-_[1])/v,m=n[2]/y,h=t.form===`clipped`||t.form===`column`?.12:.35+.65*Qe(.15,1.05,Math.sqrt(f*f+p*p+m*m));for(let t=0;t<=o;t++){let i=t/o*Math.PI*2,s=Math.cos(i),f=Math.sin(i),p=[d[0]*s+a[0]*f,d[1]*s+a[1]*f,d[2]*s+a[2]*f],m=r.r[e];k.v([n[0]+p[0]*m,n[1]+p[1]*m,n[2]+p[2]*m],p,$e(A.u0,A.u1,t/o),u+c*7,r.f[e],l,h,Math.min(1,m/.06))}}for(let e=0;e<r.p.length-1;e++)for(let t=0;t<o;t++){let n=f+e*(o+1)+t,r=n+o+1;k.tri(n,r,n+1),k.tri(n+1,r,r+1)}}let j=new pt,M=t.bloom===`none`?null:new pt,N=t.evergreen?null:new pt,P=ze(t.leaf),F=Ve(t.bloom),I=m,L=0,ee=e=>{let t=e[0]/y,n=(e[1]-_[1])/v,r=e[2]/y;return Math.sqrt(t*t+n*n+r*r)},te=(e,t,n,r,i,o,s,c,l=1,u=.6,d=1)=>{let f=z(n),p=z([r[0]-f[0]*nt(r,f),r[1]-f[1]*nt(r,f),r[2]-f[2]*nt(r,f)]);(!Number.isFinite(p[0])||Math.abs(nt(p,f))>.99)&&(p=ht(f,0));let m=tt(f,p),h=i/Math.sqrt(l),_=i*Math.sqrt(l),v=Le(o),y=a(),x=(.32+.68*Qe(.25,1.02,ee(t)))*(.72+.28*Qe(g.yb,g.yt,t[1]))*d;x=Ze(x,.15,1);let S=[t[0]-f[0]*_*.08,t[1]-f[1]*_*.08,t[2]-f[2]*_*.08],C=h*.14,w=e.n,T=b(t),E=nt(p,T)<0?[-p[0],-p[1],-p[2]]:p;for(let t=0;t<2;t++){let n=t*_;for(let r=0;r<3;r++){let i=(r-1)*(h/2),a=r===1?C:0,o=[S[0]+f[0]*n+m[0]*i+E[0]*a,S[1]+f[1]*n+m[1]*i+E[1]*a,S[2]+f[2]*n+m[2]*i+E[2]*a],l=b(o),d=z([E[0]*(1-u)+l[0]*u,E[1]*(1-u)+l[1]*u,E[2]*(1-u)+l[2]*u]);e.v(o,d,$e(v.u0,v.u1,r/2),t===0?v.v0:v.v1,Math.min(1,s+(t?.1:.03)),x,y,c)}}e.tri(w,w+1,w+3),e.tri(w+1,w+4,w+3),e.tri(w+1,w+2,w+4),e.tri(w+2,w+5,w+4),L++},R=e=>e[Math.floor(a()*e.length)%e.length],ne=i.hang,re=Math.min(i.leafFrom,i.levels);for(let r=0;r<x.length;r++){let s=x[r];if(r%8==7&&(yield),s.level<re)continue;let c=s.level>=i.levels,d=i.leafPerM*ut[t.leaf]*(.35+.75*u)*l*(c?1:t.tree?.55:.85)*(n?t.tree?.8:.4:1),f=s.len*d;f=Math.floor(f)+ +(a()<f-Math.floor(f));let p=c?i.leafT0*.6:t.tree?Math.max(i.leafT0,.45):i.leafT0;for(let r=0;r<f;r++){let i=mt(s,p+(1-p)*((r+a())/Math.max(1,f))),o=b(i.p),l,u;ne?(l=z([i.d[0]*.25+(a()-.5)*.3,-1,i.d[2]*.25+(a()-.5)*.3]),u=z([o[0],.15,o[2]])):t.form===`conical`||t.leaf===`yew`&&t.tree?(l=z([i.d[0]+(a()-.5)*.5,i.d[1]*.4+(a()-.5)*.2,i.d[2]+(a()-.5)*.5]),u=z([(a()-.5)*.4,1,(a()-.5)*.4])):(l=z([i.d[0]*.55+o[0]*.55+(a()-.5)*.7,i.d[1]*.55+o[1]*.4+(a()-.5)*.6+.1,i.d[2]*.55+o[2]*.55+(a()-.5)*.7]),u=z([o[0]*.6+(a()-.5)*.8,.75+(a()-.5)*.6,o[2]*.6+(a()-.5)*.8]));let d=I*(.8+a()*.4)*(c?1:1.1);if(te(j,i.p,l,u,d,R(P),i.f,0),M&&(t.bloom===`blossom`||t.bloom===`umbel`)&&a()<(t.bloom===`blossom`?.8:.45)*Ze(e.bloomDensity+.2,.2,1.1)){let e=[i.p[0]+o[0]*d*.15,i.p[1]+d*.1,i.p[2]+o[2]*d*.15],r=d*(t.bloom===`umbel`?t.tree?.55:.75:.72)*(n?.75:1);te(M,e,z([l[0]+o[0],l[1]+o[1]+.4,l[2]+o[2]]),z([o[0]+(a()-.5)*.6,.6+o[1],o[2]+(a()-.5)*.6]),r,R(F),i.f,1,1,.5)}}if(!c){if(M&&t.bloom===`rose`&&s.level>=1&&a()<.6){let e=mt(s,1),t=b(e.p),n=Ze(.11+o*.02,.12,.17);te(M,[e.p[0]+t[0]*n*.4,e.p[1]+n*.1,e.p[2]+t[2]*n*.4],z([t[0]*.8,.7,t[2]*.8]),z([t[0],.9,t[2]]),n,R(F),e.f,1,1,.35)}continue}let m=mt(s,1),h=b(m.p),g=z(ne?[m.d[0]*.3,-1,m.d[2]*.3]:[m.d[0]+h[0]*.5,m.d[1]+h[1]*.5+.15,m.d[2]+h[2]*.5]);if(te(j,m.p,g,z([h[0]*.5,.9,h[2]*.5]),I*(.9+a()*.3),R(P),m.f,0),N){let e=I*(t.tree?1.1:1)*(.85+a()*.3),n=mt(s,1-(t.tree?.12:.05)).p;te(N,n,z([m.d[0]+h[0]*.3,m.d[1]+.25,m.d[2]+h[2]*.3]),ht(m.d,a()*6.28),e,a()<.5?`twig`:`twig-b`,m.f,2,1,.3,1)}if(M&&(t.bloom===`star`||t.bloom===`rose`)&&a()<Ze(.55+e.bloomDensity*.5,.3,1)){let e=t.bloom===`star`?Ze(.16+o*.012,.14,.24):Ze(.11+o*.02,.12,.17);te(M,[m.p[0]+h[0]*e*.4,m.p[1]+e*.1,m.p[2]+h[2]*e*.4],z([h[0]*.8+(a()-.5)*.6,.7,h[2]*.8+(a()-.5)*.6]),z([h[0]+(a()-.5)*.5,.9,h[2]+(a()-.5)*.5]),e,R(F),m.f,1,1,.35)}M&&t.bloom===`umbel`&&!t.tree&&a()<.7&&te(M,m.p,z([h[0]*.4,1,h[2]*.4]),z([h[0],.9,h[2]]),I*.75,R(F),m.f,1,1,.4)}if(t.form===`clipped`||t.form===`column`){let r=e.hedge??0,i=Le(Be(t.leaf)),s=n?.7:.35,c=Math.max(8,Math.round(2*Math.PI*y/s)),l=Math.max(n?3:4,Math.round((g.yt-g.yb)/s)),u=.86,d=(e,t)=>{let n=Math.min(1,e/l),r=$e(g.yb+.04,g.yt,n),i=t/c*Math.PI*2,a=at(g,r,i)*u,o=.02,s=(at(g,$e(g.yb,g.yt,Math.min(1,n+o)),i)-at(g,$e(g.yb,g.yt,Math.max(0,n-o)),i))/(2*o*(g.yt-g.yb));return{p:[Math.cos(i)*a,r,Math.sin(i)*a],n:z([Math.cos(i),-s*u,Math.sin(i)])}};for(let e=0;e<l;e++){yield;for(let t=0;t<c;t++){let n=d(e,t),s=d(e,t+1),c=d(e+1,t),l=d(e+1,t+1),u=(n.n[0]+l.n[0])/2;if(r===2&&Math.abs(u)>.6&&n.n[1]<.5||r===1&&u<-.6&&n.n[1]<.5)continue;let f=a(),p=e=>Ze(.08+.3*(e[1]/o),0,.45),m=j.n;j.v(n.p,n.n,i.u0,i.v0,p(n.p),.6,f,0),j.v(s.p,s.n,i.u1,i.v0,p(s.p),.6,f,0),j.v(c.p,c.n,i.u0,i.v1,p(c.p),.6,f,0),j.v(l.p,l.n,i.u1,i.v1,p(l.p),.6,f,0),j.tri(m,m+2,m+1),j.tri(m+1,m+2,m+3)}}}if(i.shell>0){let r=[],s=0;for(let e=0;e<48;e++){let n=e/48,i=(e+1)/48,a=$e(g.yb,g.yt,n),o=$e(g.yb,g.yt,i),c=y*it[t.form](n),l=y*it[t.form](i),u=Math.PI*(c+l)*Math.hypot(o-a,l-c);r.push(u),s+=u}let c=I*(t.form===`clipped`||t.form===`column`?.5*Math.max(1,(o/3)**.35):1)*(n?.8:1),d=Math.round(Ze(i.shell*s*(.45+.65*u)*l/(c*c*.8),0,6e3)),f=t.form===`clipped`||t.form===`column`,p=e.hedge??0,m=c;for(let e=0;e<d;e++){e%64==63&&(yield);let t=a()*s,n=0;for(;n<47&&t>r[n];)t-=r[n],n++;let i=(n+a())/48,c=$e(g.yb,g.yt,i),l=e*et+a()*.3,u=f&&a()<.25,d=at(g,c,l)*(u?.72+a()*.16:1-a()*.1),h=.01,_=(at(g,$e(g.yb,g.yt,Math.min(1,i+h)),l)-at(g,$e(g.yb,g.yt,Math.max(0,i-h)),l))/(2*h*(g.yt-g.yb)),v=z([Math.cos(l),-_,Math.sin(l)]);if(p===2&&Math.abs(v[0])>.55||p===1&&v[0]<-.55)continue;let y=[Math.cos(l)*d,Math.max(.03,c),Math.sin(l)*d],b=z([-v[0]*v[1],1-v[1]*v[1],-v[2]*v[1]]),x=f?a()*Math.PI*2:(a()-.5)*1.6,S=f?.15+a()*.3:.45,C=tt(v,b),w=z([b[0]*Math.cos(x)+C[0]*Math.sin(x)+v[0]*S,b[1]*Math.cos(x)+C[1]*Math.sin(x)+v[1]*S,b[2]*Math.cos(x)+C[2]*Math.sin(x)+v[2]*S]),T=Ze(.12+c/o*.4,0,.6)*(f?.5:1),E=m*(.8+a()*.45);te(j,[y[0]-w[0]*E*.45,y[1]-w[1]*E*.45,y[2]-w[2]*E*.45],w,v,E,R(P),T,0,1,.7,u?.55:1.08)}}if(M&&t.bloom===`spike`){let t=Math.round(Ze(s*s*38*Ze(e.bloomDensity+.3,.3,1.2)*l*(n?.4:1),n?3:6,90));for(let e=0;e<t;e++){let n=e*et+a()*.4,r=c*.75*Math.sqrt((e+.5)/t),i=Ze(r/c,0,1),s=[Math.cos(n)*r,g.yt*(.62+.25*(1-i*i)),Math.sin(n)*r],l=i*.45,u=z([Math.cos(n)*l+(a()-.5)*.2,1,Math.sin(n)*l+(a()-.5)*.2]),d=Math.max(.08,(o-s[1])*(.9+a()*.25)),f=Ze(.3+s[1]/o*.4,0,1),p=ht(u,a()*6.28),m=1.4,h=d/Math.sqrt(m);te(M,s,u,p,h,`bloom-spike`,f,1,m,.3,1.05),te(M,s,u,tt(u,p),h,`bloom-spike`,f,1,m,.3,1.05)}}return{bark:k.build(),leaves:j.build(),bloom:M&&M.n>0?M.build():null,twigs:N&&N.n>0?N.build():null,w:s,h:o,crown:{yb:g.yb,yt:g.yt,R:c},branches:x.length,cards:L}}var _t=e=>(e.split(/[_\s-]/)[0]??``).toLowerCase(),vt=new Set([`betula`]),yt=new Set([`quercus`,`fraxinus`,`juglans`,`castanea`,`robinia`,`tilia`,`populus`,`salix`,`ulmus`,`aesculus`,`platanus`,`catalpa`,`gleditsia`,`morus`,`sophora`,`styphnolobium`]),bt=new Set([`pinus`,`picea`,`larix`,`abies`,`pseudotsuga`,`cedrus`,`tsuga`]),xt=new Set([`malus`,`pyrus`,`cydonia`,`mespilus`,`crataegus`,`ficus`]),St=new Set([`prunus`,`sorbus`,`betula_x`]),Ct=new Set([`taxus`,`thuja`,`juniperus`,`chamaecyparis`,`cupressus`,`sequoia`,`sequoiadendron`,`metasequoia`,`taxodium`,`cryptomeria`,`calocedrus`,`xcuprocyparis`,`cupressocyparis`]),wt=new Set([`fagus`,`carpinus`,`acer`,`magnolia`,`ilex`,`amelanchier`,`cornus`,`cercis`,`laburnum`,`alnus`,`corylus`,`liquidambar`,`liriodendron`,`parrotia`,`cercidiphyllum`,`davidia`,`ginkgo`,`eucalyptus`,`arbutus`,`olea`,`laurus`]),Tt=new Set([`quercus`,`platanus`,`liquidambar`,`liriodendron`,`ficus`,`vitis`,`hydrangea_q`]),Et=new Set([`rosa`,`fraxinus`,`sorbus`,`juglans`,`robinia`,`sambucus`,`gleditsia`,`mahonia`,`rhus`,`aesculus`,`sophora`,`styphnolobium`,`ailanthus`]),Dt=new Set([`buxus`,`ligustrum`,`lonicera`,`ilex_c`,`myrtus`,`cotoneaster`,`berberis`,`euonymus`,`pittosporum`,`escallonia`,`osmanthus`,`thymus`,`erica`,`calluna`,`hebe`,`spiraea`,`deutzia`]),Ot=new Set([`salix`,`lavandula`,`rosmarinus`,`salvia`,`perovskia`,`santolina`,`helichrysum`,`olea`,`eleagnus`,`elaeagnus`,`hippophae`,`nerium`,`cistus`,`buddleja`,`phlomis`,`teucrium`,`hyssopus`,`caryopteris`]),kt=new Set([`thuja`,`chamaecyparis`,`cupressus`,`juniperus`,`xcuprocyparis`,`cupressocyparis`,`calocedrus`,`platycladus`,`cryptomeria`,`sequoiadendron`]),At=new Set([`taxus`,`abies`,`tsuga`,`sequoia`,`metasequoia`,`taxodium`,`torreya`,`cephalotaxus`]),jt=new Set([`pinus`,`cedrus`,`larix`]),Mt={tree_round:`round`,tree_columnar:`columnar`,tree_weeping:`weeping`,tree_blossom:`blossom`,conifer_cone:`conical`,conifer_column:`column`,conifer_mound:`mound_conifer`,shrub_mound:`mound`,shrub_upright:`upright`,shrub_clipped:`clipped`,rose:`rose`,subshrub:`dome`},Nt=new Set(Object.keys(Mt));function Pt(e,t){let n=_t(t),r=Mt[e.template]??`mound`,i=r===`round`||r===`spreading`||r===`blossom`||r===`columnar`||r===`weeping`||r===`conical`;r===`round`&&(e.spreadM>=e.heightM*1.05||n===`acer`&&/palmatum|japonicum/.test(t))&&(r=`spreading`);let a=r===`conical`||r===`column`||r===`mound_conifer`||e.leaf===`needle`,o;o=!i&&r!==`column`?`twig`:vt.has(n)?`birch`:Ct.has(n)?`fibrous`:bt.has(n)?`plated`:yt.has(n)?`furrowed`:St.has(n)?`cherry`:xt.has(n)?`scaly`:wt.has(n)?`smooth`:a?`plated`:r===`blossom`?`scaly`:`smooth`;let s;s=a?kt.has(n)?`scale`:jt.has(n)?`pine`:At.has(n)?`yew`:r===`column`?`scale`:`needle`:n===`acer`?/palmatum|japonicum|shirasawanum/.test(t)?`palmate`:`lobed`:Tt.has(n)?`lobed`:Et.has(n)||r===`rose`?`compound`:Ot.has(n)||e.leaf===`fine`&&r===`dome`?`narrow`:Dt.has(n)||r===`clipped`||r===`dome`||e.leaf===`fine`?`small`:`broad`;let c;switch(e.bloom){case`none`:c=`none`;break;case`blossom`:case`bell`:case`daisy`:c=`blossom`;break;case`cup`:c=n===`magnolia`?`star`:`blossom`;break;case`rose`:c=`rose`;break;case`spike`:c=`spike`;break;default:c=`umbel`}return r===`rose`&&(c=e.bloom===`none`?`none`:`rose`),r===`dome`&&c!==`none`&&(c=`spike`),a&&(c=`none`),{form:r,bark:o,leaf:s,bloom:c,evergreen:e.evergreen,tree:i,genus:n}}function Ft(e,t){return`${e.form}.${e.bark}.${e.leaf}.${e.bloom}.${Math.round(t.density*10)}`}var It=Math.log(1.18),Lt=Math.log(1.25);function Rt(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function zt(e,t,n){let r=Pt(e.look,t),i=Math.max(.2,e.h),a=Math.max(.15,e.w),o=Math.round(Math.log(i)/It),s=Math.round(Math.log(a/i)/Lt),c=Math.exp(o*It),l=c*Math.exp(s*Lt),u=Math.min(2,Math.floor(e.seed*3)),d=Ft(r,e.look),f=n?.hedge??0,p=`${t}|${d}|${o}|${s}|${u}|${f}`,m=Rt(`${t}|${u}|${o}`),h=n?Math.atan2(-n.dz,n.dx):Rt(e.key)%1e4/1e4*Math.PI*2;return{key:e.key,plantId:t,sp:r,wp:e,geo:p,genW:l,genH:c,genSeed:m,yaw:h,hedge:f}}var Bt=new Set([`column`,`clipped`,`mound`,`upright`,`mound_conifer`]);function Vt(e){let t=Array(e.length).fill(void 0),n=new Map;e.forEach((e,t)=>{if(!Bt.has(Pt(e.plant.look,e.plantId).form))return;let r=n.get(e.plantId);r?r.push(t):n.set(e.plantId,[t])});for(let r of n.values())if(!(r.length<2))for(let n of r){let i=e[n].plant,a=-1,o=1/0,s=[];for(let t of r){if(t===n)continue;let r=e[t].plant,c=Math.hypot(r.x-i.x,r.z-i.z);c>.75*(i.w+r.w)/2||c<1e-4||(s.push({d:c,ux:(r.x-i.x)/c,uz:(r.z-i.z)/c}),c<o&&(o=c,a=s.length-1))}if(a<0)continue;let c=s[a];t[n]=s.some(e=>e.ux*c.ux+e.uz*c.uz<-.5)?{hedge:2,dx:c.ux,dz:c.uz}:{hedge:1,dx:-c.ux,dz:-c.uz}}return t}function Ht(e,t){let n=Vt(e),r=[];return e.forEach(({plant:e,plantId:i},a)=>{t(e)&&r.push(zt(e,i,n[a]))}),r}function Ut(e){return e.bark.triangles+Math.max(e.leaves.triangles,e.twigs?.triangles??0)+(e.bloom?.triangles??0)}function Wt(e){let t=new Map,n=new Map;for(let r of e)t.set(r.geo,(t.get(r.geo)??0)+1),n.has(r.geo)||n.set(r.geo,r);return{count:t,first:n}}function*Gt(e,t,n,r){let i=`${e.geo}#${n?`far`:``}${t.toFixed(3)}`,a=r.get(i);if(a)return a;let o=yield*gt({species:e.sp,w:e.genW,h:e.genH,density:e.wp.look.density,bloomDensity:e.wp.look.bloomDensity,seed:e.genSeed,detail:t,hedge:e.hedge,lod:n});return r.set(i,o),o}function*Kt(e,t,n){let{first:r}=Wt(e),i=new Map;for(let[e,a]of r)i.set(e,yield*Gt(a,t,1,n)),yield;return i}function*qt(e,t,n,r){let{count:i,first:a}=Wt(e),o=new Map,s=new Map;function*c(e,t){let n=yield*Gt(a.get(e),t,0,r);return o.set(e,t),s.set(e,n),n}let l=0;for(let e of i.keys())l+=Ut(yield*c(e,t))*i.get(e),yield;for(let e=0;e<24&&l>n;e++){let e=``,t=0;for(let[n,r]of i){if(o.get(n)<=.3)continue;let i=Ut(s.get(n))*r;i>t&&(t=i,e=n)}if(!e)break;let n=Ut(yield*c(e,Math.max(.3,o.get(e)*.75)))*i.get(e);l+=n-t}return{models:s,detail:o,total:l}}function Jt(e){let t=e.next();for(;!t.done;)t=e.next();return t.value}var Yt=105,Xt=310,Zt=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Qt(e,t,n,r){let i=Oe(t,n),a=+!!i.flowers;if(e.evergreen||t.evergreen)return{presence:1,autumn:0,flush:.35*Zt(125,145,r)*(1-Zt(160,200,r)),bloom:a,twigs:!1};if(!i.leaves)return{presence:0,autumn:0,flush:0,bloom:a,twigs:!0};let o=1,s=0,c=0;return r<135?(o=r<Yt?.4:.4+.6*Zt(Yt,129,r),s=1-Zt(113,150,r)):r<150&&(s=1-Zt(113,150,r)),r>240&&(c=Zt(252,298,r),o=1-.72*Zt(284,Xt,r)),n===`autumn`&&(c=Math.max(c,.55)),a&&t.template===`tree_blossom`&&(o=Math.min(o,.45),s=1),{presence:o,autumn:c,flush:s,bloom:a,twigs:o<.75}}var $t=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;function en(e,t=[.15,.15,.1]){let n=(e??``).replace(`#`,``),r=parseInt(n.length===3?n.split(``).map(e=>e+e).join(``):n.slice(0,6),16);return Number.isFinite(r)?[$t((r>>16&255)/255),$t((r>>8&255)/255),$t((r&255)/255)]:t}var tn=.82,nn=.95,rn=en(`#6b5a45`),an=`#a8822e`;function on(e,t){let n=.92+.16*t,r=t*7.31%1-.5,i=en(e.foliage),a=.2126*i[0]+.7152*i[1]+.0722*i[2],o=i.map(e=>(e*.82+a*.18)*tn*n),s=.2126*o[0]+.7152*o[1]+.0722*o[2];s<.075&&(o=o.map(e=>.075/Math.max(1e-4,s)*e)),o[0]*=1+r*.12,o[2]*=1-r*.12;let c=en(!e.evergreen&&e.foliageAutumn===e.foliage?an:e.foliageAutumn).map(e=>e*tn*1.1),l=en(e.flower,[.8,.8,.8]).map(e=>e*nn),u=en(e.bark,rn).map((e,t)=>Math.min(2,Math.max(.5,e/rn[t]))),d=u.map(e=>(1+(e-1)*.35)*(.94+.12*t)),f=u.map(e=>e*.85);return{summer:o,autumn:c,bloom:l,twig:f,bark:d}}var sn=new Map;function*cn(e){return sn.get(e)||(e.startsWith(`bark-`)?yield*hn(e.slice(5)):yield*On(e))}function ln(e,t,n){let r=Xe(e),i=new Float32Array(t*n);for(let e=0;e<i.length;e++)i[e]=r();let a=e=>e*e*e*(e*(e*6-15)+10);return(e,r)=>{let o=Math.floor(e),s=Math.floor(r),c=a(e-o),l=a(r-s),u=(o%t+t)%t,d=(s%n+n)%n,f=(u+1)%t,p=(d+1)%n,m=i[d*t+u],h=i[d*t+f],g=i[p*t+u],_=i[p*t+f];return m+(h-m)*c+(g-m)*l+(m-h-g+_)*c*l}}function un(e,t,n,r,i=.5){let a=[];for(let i=0;i<r;i++)a.push(ln(e+i*1013,t<<i,n<<i));return(e,o)=>{let s=0,c=1,l=0;for(let u=0;u<r;u++)s+=a[u](e*(t<<u),o*(n<<u))*c,l+=c,c*=i;return s/l}}function dn(e,t,n){let r=Xe(e),i=new Float32Array(t*n*3);for(let e=0;e<t*n;e++)i[e*3]=r(),i[e*3+1]=r(),i[e*3+2]=r();return(e,r)=>{let a=e*t,o=r*n,s=Math.floor(a),c=Math.floor(o),l=9,u=9,d=0;for(let e=-1;e<=1;e++)for(let r=-1;r<=1;r++){let f=s+r,p=c+e,m=(f%t+t)%t,h=((p%n+n)%n*t+m)*3,g=f+i[h]-a,_=p+i[h+1]-o,v=Math.sqrt(g*g+_*_);v<l?(u=l,l=v,d=i[h+2]):v<u&&(u=v)}return[l,u,d]}}var fn=e=>e<0?0:e>1?1:e,pn=(e,t,n)=>{let r=fn((n-e)/(t-e));return r*r*(3-2*r)};function*mn(e,t,n,r,i,a){let o=new Uint8Array(e*t*4),s=new Uint8Array(e*t*4);for(let c=0;c<t;c++){(c&63)==63&&(yield);for(let l=0;l<e;l++){let u=c*e+l,d=c*e+(l-1+e)%e,f=c*e+(l+1)%e,p=(c-1+t)%t*e+l,m=(c+1)%t*e+l,h=(r[f]-r[d])*a,g=(r[m]-r[p])*a,_=-h,v=g,y=1,b=Math.hypot(_,v,y);_/=b,v/=b,y/=b,s[u*4]=Math.round((_*.5+.5)*255),s[u*4+1]=Math.round((v*.5+.5)*255),s[u*4+2]=Math.round((y*.5+.5)*255),s[u*4+3]=Math.round(fn(i[u])*255);for(let e=0;e<3;e++)o[u*4+e]=Math.round(fn(n[u*3+e])*255);o[u*4+3]=255}}return{albedo:{w:e,h:t,data:o},normal:{w:e,h:t,data:s}}}function*hn(e){let t=new Float32Array(256*512*3),n=new Float32Array(256*512),r=new Float32Array(256*512),i=1e3+He.indexOf(e)*7919;Xe(i);let a=(e,n,r)=>{t[e*3]=n[0]*r,t[e*3+1]=n[1]*r,t[e*3+2]=n[2]*r},o=6,s=un(i+1,4,8,5),c=un(i+2,16,32,3),l=un(i+3,32,64,2);switch(e){case`smooth`:{o=3;let e=dn(i+9,10,40);for(let t=0;t<512;t++){(t&31)==31&&(yield);for(let i=0;i<256;i++){let o=i/256,u=t/512,d=t*256+i,f=s(o,u),p=l(o,u),[m,,h]=e(o,u*.25+0),g=h>.6?1-pn(.05,.12,m*(1+2.2*Math.abs(u*40%1-.5))):0,_=pn(.62,.75,c(o*.5+.13,u*.5))*.5,v=[.47+.05*f,.46+.05*f,.43+.04*f],y=.86+.24*f+.06*p-.18*g;a(d,[v[0]-_*.06,v[1]+_*.03,v[2]-_*.08],y),n[d]=f*.6+p*.25-g*.4,r[d]=.78+.1*p}}break}case`birch`:{o=3.5;let e=dn(i+9,6,48),t=un(i+5,4,10,4);for(let i=0;i<512;i++){(i&31)==31&&(yield);for(let o=0;o<256;o++){let u=o/256,d=i/512,f=i*256+o,p=s(u,d),m=l(u,d),[h,,g]=e(u,d),_=g>.45?1-pn(.06,.16,Math.abs(h*1.6-.02)*(.6+2.4*Math.abs(d*48%1-.5))):0,v=pn(.76,.8,t(u,d)+.1*c(u,d)),y=[.86,.84,.8],b=[.14,.13,.12],x=Math.max(v,_*.85);a(f,[y[0]+(b[0]-y[0])*x,y[1]+(b[1]-y[1])*x,y[2]+(b[2]-y[2])*x],.9+.14*p+.05*m),n[f]=.4*p-.5*v-.3*_+.1*m,r[f]=.62+.25*x}}break}case`furrowed`:{o=16;let e=un(i+6,6,3,4,.55),t=dn(i+9,10,7);for(let i=0;i<512;i++){(i&31)==31&&(yield);for(let o=0;o<256;o++){let c=o/256,u=i/512,d=i*256+o,f=c*10+(e(c,u)-.5)*4.5,p=Math.abs(Math.sin(Math.PI*f)),m=pn(.22,.62,p),[h,g]=t(c,u),_=m*(1-.75*(1-pn(0,.07,g-h))*pn(.4,.8,p)),v=l(c,u),y=s(c,u);a(d,[.41+.06*y,.37+.05*y,.32+.04*y],.28+.78*_+.12*v),n[d]=_*.9+v*.12+y*.1,r[d]=.92-.05*_}}break}case`plated`:{o=10;let e=dn(i+8,6,9);for(let t=0;t<512;t++){(t&31)==31&&(yield);for(let i=0;i<256;i++){let o=i/256,u=t/512,d=t*256+i,[f,p,m]=e(o+.03*(c(o,u)-.5),u),h=pn(0,.09,p-f),g=l(o,u),_=s(o,u),v=[.42+.1*m,.31+.05*m,.26+.03*m],y=pn(.55,.7,c(o*2,u*2))*.25,b=(.35+.65*h)*(.85+.2*_+.08*g);a(d,[v[0]+y*.12,v[1]+y*.04,v[2]],b),n[d]=h*(.75+.25*(1-f))+.1*g,r[d]=.88}}break}case`scaly`:{o=5;let e=dn(i+8,18,16),t=un(i+7,6,6,3);for(let i=0;i<512;i++){(i&31)==31&&(yield);for(let o=0;o<256;o++){let c=o/256,u=i/512,d=i*256+o,[f,p,m]=e(c+.05*(t(c,u)-.5),u+.04*(t(u,c)-.5)),h=pn(0,.22,p-f),g=l(c,u),_=s(c,u),v=+(m>.86),y=.42+.06*_+.05*(m-.5);a(d,v?[.52,.4,.3]:[y,y*.9,y*.78],(.84+.16*h)*(.84+.22*g)*(.9+.2*_)),n[d]=h*(.5+.3*(1-f))-v*.15+.15*g+.2*_,r[d]=.86}}break}case`cherry`:{o=4;let e=dn(i+9,5,34);for(let t=0;t<512;t++){(t&31)==31&&(yield);for(let i=0;i<256;i++){let o=i/256,c=t/512,u=t*256+i,d=s(o,c),f=l(o,c),[p,,m]=e(o,c),h=m>.25?1-pn(.08,.2,Math.abs(c*34%1-.5)*2.2+p*.2):0,g=[.4+.05*d,.27+.03*d,.23+.02*d],_=[.5,.44,.38],v=h*.85;a(u,[g[0]+(_[0]-g[0])*v,g[1]+(_[1]-g[1])*v,g[2]+(_[2]-g[2])*v],.9+.15*d+.05*f),n[u]=.3*d+h*.5+f*.1,r[u]=.45+.35*v+.1*f}}break}case`fibrous`:{o=9;let e=un(i+6,22,2,4,.55),t=un(i+7,6,3,3);for(let i=0;i<512;i++){(i&31)==31&&(yield);for(let o=0;o<256;o++){let c=o/256,l=i/512,u=i*256+o,d=e(c+.05*(s(c,l)-.5),l),f=1-Math.abs(d*2-1),p=pn(.58,.66,t(c,l)),m=s(c,l),h=[.5+.06*m,.3+.04*m,.22+.03*m],g=[.44,.38,.34];a(u,p>.5?h:[g[0]*.6+h[0]*.4,g[1]*.6+h[1]*.4,g[2]*.6+h[2]*.4],.55+.5*f),n[u]=f*.7+p*.3,r[u]=.9}}break}case`twig`:{o=3;let e=dn(i+9,12,36);for(let t=0;t<512;t++){(t&31)==31&&(yield);for(let i=0;i<256;i++){let o=i/256,c=t/512,u=t*256+i,d=s(o,c),f=l(o,c),[p]=e(o,c),m=1-pn(.06,.12,p);a(u,[.44+.05*d,.37+.04*d,.3+.03*d],.85+.25*d+.1*f+.2*m),n[u]=.4*d+.2*f+.3*m,r[u]=.75}}break}}return yield*mn(256,512,t,n,r,o)}function gn(e,t){if(typeof OffscreenCanvas<`u`){let n=new OffscreenCanvas(e,t);return{c:n,ctx:n.getContext(`2d`,{willReadFrequently:!0})}}let n=document.createElement(`canvas`);return n.width=e,n.height=t,{c:n,ctx:n.getContext(`2d`,{willReadFrequently:!0})}}var B=(e,t,n,r=1)=>`rgba(${Math.round(e)},${Math.round(t)},${Math.round(n)},${r})`,_n=(e,t=1)=>B(e*255,e*255,e*255,t),vn={ovate:e=>Math.sin(Math.PI*e**.72)**.85,elliptic:e=>Math.sin(Math.PI*e)**.75,lance:e=>Math.sin(Math.PI*e**.85)**1.25,obovate:e=>Math.sin(Math.PI*e**1.35)**.8,oak:e=>Math.sin(Math.PI*e**.9)**.7*(.55+.45*Math.abs(Math.sin(Math.PI*4.5*e))**.55)};function yn(e,t,n,r,i,a,o,s=5){let{ctx:c,mode:l}=e,u=[];for(let e=0;e<=28;e++){let o=e/28,s=n*r(o);i>0&&(s*=1-a*(.5-.5*Math.cos(Math.PI*2*i*o))*(o>.08&&o<.97)),u.push([s,-t*o])}c.beginPath(),c.moveTo(0,0);for(let e of u)c.lineTo(e[0],e[1]);for(let e=u.length-1;e>=0;e--)c.lineTo(-u[e][0],u[e][1]);if(c.closePath(),l===`albedo`){let e=c.createLinearGradient(-n,0,n,0),t=168+o*40;e.addColorStop(0,B(t*.9,t*.95,t*.82)),e.addColorStop(.5,B(t*1.06,t*1.08,t*.96)),e.addColorStop(1,B(t*.86,t*.92,t*.8)),c.fillStyle=e}else if(l===`height`){let e=c.createLinearGradient(-n,0,n,0);e.addColorStop(0,_n(.25)),e.addColorStop(.45,_n(.62)),e.addColorStop(.55,_n(.62)),e.addColorStop(1,_n(.25)),c.fillStyle=e}else c.fillStyle=_n(.92);c.fill();let d=Math.max(.8,n*.07);if(c.lineCap=`round`,c.strokeStyle=l===`albedo`?B(222,226,196,.75):_n(l===`height`?.4:.55),c.lineWidth=d,c.beginPath(),c.moveTo(0,0),c.lineTo(0,-t*.96),c.stroke(),s>0&&n>3){c.lineWidth=d*.45,c.strokeStyle=l===`albedo`?B(210,216,186,.45):l===`height`?_n(.45,.8):_n(.7);for(let e=1;e<=s;e++){let i=e/(s+1),a=n*r(Math.min(1,i+.12))*.85;for(let e of[-1,1])c.beginPath(),c.moveTo(0,-t*i),c.quadraticCurveTo(e*a*.5,-t*(i+.05),e*a,-t*(i+.13)),c.stroke()}}}function bn(e,t,n,r,i=!1){let{ctx:a,mode:o}=e;a.lineCap=`round`,a.lineJoin=`round`;for(let e=0;e<t.length-1;e++){let s=e/Math.max(1,t.length-2);a.lineWidth=n+(r-n)*s,a.strokeStyle=o===`albedo`?i?B(138,118,98):B(150,172,110):_n(o===`height`?.7:.05),a.beginPath(),a.moveTo(t[e][0],t[e][1]),a.lineTo(t[e+1][0],t[e+1][1]),a.stroke()}}function xn(e,t,n,r,i,a=8){let o=[];for(let s=0;s<=a;s++){let c=s/a,l=n+i*c;o.push([e+Math.sin(l)*r*c,t-Math.cos(l)*r*c])}return o}function Sn(e,t){let n=Math.min(.9999,Math.max(0,t))*(e.length-1),r=Math.floor(n),i=n-r,a=e[r],o=e[r+1];return[a[0]+(o[0]-a[0])*i,a[1]+(o[1]-a[1])*i,Math.atan2(o[0]-a[0],-(o[1]-a[1]))]}function Cn(e,t){let{ctx:n,r,S:i}=e,a=xn(i/2+(r()-.5)*i*.06,i,(r()-.5)*.3,i*(t.twig??.72),t.curve??(r()-.5)*.5);bn(e,a,i*.022,i*.008,!0);let o=[];for(let e=0;e<t.n;e++)o.push({t:.16+e/Math.max(1,t.n-1)*.84,s:e%2?1:-1});for(let s of o){let[o,c,l]=Sn(a,Math.min(.995,s.t)),u=s.t>.99,d=(1-(t.sizeFall??.25)*s.t)*(.85+r()*.3),f=u?l:l+s.s*((t.angle??.85)+(r()-.5)*.4),p=(t.petiole??.1)*t.L*d;n.save(),n.translate(o,c),n.rotate(f),p>1&&bn(e,[[0,0],[0,-p]],i*.01,i*.008),n.translate(0,-p),yn(e,t.L*d,t.W*d,t.prof,t.teeth??0,t.tooth??0,r()-.5,t.veins??5),n.restore()}}function wn(e,t,n,r,i,a){let{ctx:o,mode:s}=e;o.beginPath();for(let e=0;e<=140;e++){let s=-Math.PI+e/140*Math.PI*2,c=0;for(let e=0;e<n;e++){let t=n===1?0:-r+e/(n-1)*r*2,a=(s-t)/i;c=Math.max(c,Math.exp(-a*a)*(1-.25*Math.abs(t)/Math.PI))}let l=t*(1-a+a*c)*(1+.04*Math.sin(s*40)),u=Math.sin(s)*l,d=-Math.cos(s)*l;e===0?o.moveTo(u,d):o.lineTo(u,d)}if(o.closePath(),s===`albedo`){let e=o.createRadialGradient(0,0,t*.1,0,0,t);e.addColorStop(0,B(212,214,188)),e.addColorStop(1,B(178,186,160)),o.fillStyle=e}else if(s===`height`){let e=o.createRadialGradient(0,0,t*.05,0,0,t);e.addColorStop(0,_n(.6)),e.addColorStop(1,_n(.3)),o.fillStyle=e}else o.fillStyle=_n(.92);o.fill(),o.strokeStyle=s===`albedo`?B(224,226,200,.6):_n(.42),o.lineWidth=Math.max(.7,t*.04);for(let e=0;e<n;e++){let i=n===1?0:-r+e/(n-1)*r*2;o.beginPath(),o.moveTo(0,0),o.lineTo(Math.sin(i)*t*.85,-Math.cos(i)*t*.85),o.stroke()}}function Tn(e,t,n,r,i,a,o=!1){let{ctx:s,mode:c,r:l}=e,u=0;for(let e=0;e<t.length-1;e++)u+=Math.hypot(t[e+1][0]-t[e][0],t[e+1][1]-t[e][1]);let d=Math.round(u*i);s.lineCap=`round`;for(let e=0;e<d;e++){let i=e/d,[u,f,p]=Sn(t,i),m=p+(o?e%2?1:-1:l()<.5?1:-1)*(r+(l()-.5)*.35),h=n*(.75+l()*.4)*(i>.85?1-(i-.85)*3:1);s.lineWidth=a;let g=150+l()*70;s.strokeStyle=c===`albedo`?B(g*.92,g,g*.84):_n(c===`height`?.55+l()*.2:.6),s.beginPath(),s.moveTo(u,f),s.lineTo(u+Math.sin(m)*h,f-Math.cos(m)*h),s.stroke()}}function En(e,t,n,r,i=!0){let{ctx:a,mode:o,r:s}=e,c=s()*Math.PI*2;for(let e=0;e<n;e++){let i=c+e/n*Math.PI*2;if(a.save(),a.scale(1,r),a.rotate(i),a.beginPath(),a.ellipse(0,-t*.55,t*.42,t*.55,0,0,Math.PI*2),o===`albedo`){let e=a.createRadialGradient(0,0,0,0,-t*.5,t*.7);e.addColorStop(0,B(236,232,226)),e.addColorStop(1,B(250,248,246)),a.fillStyle=e}else a.fillStyle=_n(o===`height`?.55+s()*.15:.8);a.fill(),o===`albedo`&&(a.strokeStyle=B(214,208,204,.5),a.lineWidth=.6,a.stroke()),a.restore()}if(i&&(a.beginPath(),a.ellipse(0,0,t*.2,t*.2*r,0,0,Math.PI*2),a.fillStyle=o===`albedo`?B(230,205,120):_n(o===`height`?.75:.4),a.fill(),o===`albedo`))for(let e=0;e<9;e++){let e=s()*6.28,n=t*(.15+s()*.15);a.beginPath(),a.arc(Math.cos(e)*n,Math.sin(e)*n*r,Math.max(.6,t*.05),0,6.28),a.fillStyle=B(200,160,70),a.fill()}}function*Dn(e,t){let{ctx:n,r,S:i,mode:a}=t;switch(e){case`leaf-broad-a`:Cn(t,{n:9,L:i*.26,W:i*.085,prof:vn.ovate,teeth:14,tooth:.06,angle:.95});break;case`leaf-broad-b`:Cn(t,{n:7,L:i*.3,W:i*.1,prof:vn.elliptic,teeth:0,angle:.8,curve:.35});break;case`leaf-big`:Cn(t,{n:5,L:i*.42,W:i*.15,prof:vn.obovate,angle:.75,twig:.55});break;case`leaf-lobed`:Cn(t,{n:7,L:i*.32,W:i*.11,prof:vn.oak,angle:.85,petiole:.04,veins:4});break;case`leaf-small-a`:Cn(t,{n:26,L:i*.13,W:i*.055,prof:vn.elliptic,angle:1.15,veins:0,twig:.82,sizeFall:.15,curve:.4});break;case`leaf-small-b`:for(let e=0;e<3;e++){let a=xn(i/2+(e-1)*i*.12,i,(e-1)*.45+(r()-.5)*.2,i*(.6+r()*.2),(r()-.5)*.5);bn(t,a,i*.014,i*.006,!0);for(let e=0;e<12;e++){let[o,s,c]=Sn(a,.15+e/11*.85);n.save(),n.translate(o,s),n.rotate(c+(e%2?1:-1)*(.9+(r()-.5)*.4)),yn(t,i*.09*(.85+r()*.3),i*.042,vn.elliptic,0,0,r()-.5,0),n.restore()}}break;case`leaf-narrow-a`:Cn(t,{n:13,L:i*.3,W:i*.035,prof:vn.lance,angle:.55,veins:0,twig:.8,curve:.2});break;case`leaf-narrow-b`:for(let e=0;e<4;e++){let a=xn(i/2+(e-1.5)*i*.09,i,(e-1.5)*.22,i*(.7+r()*.2),(r()-.5)*.2);bn(t,a,i*.01,i*.005);for(let e=0;e<16;e++){let[o,s,c]=Sn(a,.08+e/15*.9);n.save(),n.translate(o,s),n.rotate(c+(e%2?1:-1)*(.45+r()*.3)),yn(t,i*.12*(.8+r()*.4),i*.014,vn.lance,0,0,r()-.5,0),n.restore()}}break;case`leaf-palmate`:{let e=xn(i/2,i,(r()-.5)*.3,i*.62,(r()-.5)*.4);bn(t,e,i*.016,i*.007,!0);let a=[];for(let n=0;n<9;n++){let[o,s,c]=Sn(e,.12+n*.105),l=n%2?1:-1,u=i*(.13+r()*.06);a.push([o+Math.sin(c+l*1.1)*u,s-Math.cos(c+l*1.1)*u,c+l*.9]),bn(t,[[o,s],a[n].slice(0,2)],i*.007,i*.005)}a.push([e[e.length-1][0],e[e.length-1][1]-i*.06,0]);for(let[e,o,s]of a)n.save(),n.translate(e,o),n.rotate(s*.6+(r()-.5)*.6),wn(t,i*(.13+r()*.04),7,2.25,.2,.7),n.restore();break}case`leaf-compound`:{let e=xn(i/2,i,(r()-.5)*.2,i*.5,(r()-.5)*.3);bn(t,e,i*.016,i*.009,!0);for(let a=0;a<3;a++){let[o,s,c]=Sn(e,.35+a*.3),l=xn(o,s,c+(a===2?0:a%2?1:-1)*.7,i*(a===2?.45:.4),(r()-.5)*.4,6);bn(t,l,i*.008,i*.005);for(let e=0;e<7;e++){let a=.18+(e>>1)*.26,[o,s,c]=Sn(l,e===6?.999:a),u=e===6?0:e%2?1:-1;n.save(),n.translate(o,s),n.rotate(c+u*1.05),yn(t,i*.13,i*.042,vn.ovate,11,.1,r()-.5,3),n.restore()}}break}case`leaf-needle`:{let e=xn(i/2,i,(r()-.5)*.15,i*.9,(r()-.5)*.2,10);bn(t,e,i*.016,i*.008,!0),Tn(t,e,i*.06,.95,.9,i*.009);for(let n=0;n<8;n++){yield;let[r,a,o]=Sn(e,.12+n*.1),s=n%2?1:-1,c=xn(r,a,o+s*1.05,i*(.44-n*.03),-s*.3,6);bn(t,c,i*.008,i*.005,!0),Tn(t,c,i*.05,.95,.9,i*.008)}break}case`leaf-pine`:for(let e=0;e<3;e++){yield;let o=xn(i/2+(e-1)*i*.08,i,(e-1)*.5,i*(.42+r()*.12),(r()-.5)*.3,6);bn(t,o,i*.02,i*.012,!0);for(let e=0;e<34;e++){let[e,t,s]=Sn(o,.35+r()*.65),c=s+(r()-.5)*2.4,l=i*(.2+r()*.12);n.lineWidth=i*.006;let u=150+r()*70;n.strokeStyle=a===`albedo`?B(u*.9,u,u*.85):_n(.6),n.beginPath(),n.moveTo(e,t),n.quadraticCurveTo(e+Math.sin(c)*l*.5,t-Math.cos(c)*l*.5-l*.08,e+Math.sin(c)*l,t-Math.cos(c)*l),n.stroke()}}break;case`leaf-yew`:{let e=xn(i/2,i,(r()-.5)*.15,i*.85,(r()-.5)*.2,10);bn(t,e,i*.014,i*.007,!0),Tn(t,e,i*.085,1.3,.45,i*.018,!0);for(let n=0;n<6;n++){yield;let[r,a,o]=Sn(e,.12+n*.13),s=n%2?1:-1,c=xn(r,a,o+s*1,i*(.4-n*.03),-s*.25,6);bn(t,c,i*.007,i*.004,!0),Tn(t,c,i*.07,1.3,.45,i*.016,!0)}break}case`leaf-scale`:{let e=function*(t,o,s,c,l){let u=xn(t,o,s,c,(r()-.5)*.3,6),d=Math.max(1.1,i*.012*(l+1)*.6),f=Math.round(c/1.6);for(let e=0;e<f;e++){let[t,i,o]=Sn(u,e/f);n.save(),n.translate(t,i),n.rotate(o),n.beginPath(),n.ellipse(0,0,d*.75,d*1.1,0,0,6.28);let s=160+r()*60;n.fillStyle=a===`albedo`?B(s*.9,s,s*.82):_n(a===`height`?.45+r()*.3:.75),n.fill(),n.restore()}if(l<=0)return;let p=l===2?9:6;for(let t=0;t<p;t++){let n=.12+t/p*.8,[i,a,o]=Sn(u,n);yield*e(i,a,o+(t%2?1:-1)*(.8+r()*.2),c*(.48-n*.2),l-1),l===2&&(yield)}};yield*e(i/2,i,(r()-.5)*.15,i*.9,2);break}case`twig`:case`twig-b`:{let e=(i,o,s,c,l,u)=>{let d=xn(i,o,s,c,(r()-.5)*.35,5);bn(t,d,l,l*.7,!0);let[f,p]=d[d.length-1];if(u===0){n.beginPath(),n.arc(f,p,Math.max(.8,l*.9),0,6.28),n.fillStyle=a===`albedo`?B(128,104,84):_n(a===`height`?.8:.05),n.fill();return}for(let t=0;t<2;t++){let[n,i,a]=Sn(d,.4+t/2*.45+(r()-.5)*.12);e(n,i,a+(t%2?1:-1)*(.45+r()*.4),c*(.5+r()*.2),l*.7,u-1)}e(f,p,s+(r()-.5)*.35,c*.62,l*.72,u-1)};e(i/2,i,(r()-.5)*.2,i*.36,i*.016,3);break}case`bloom-blossom-a`:case`bloom-blossom-b`:{let o=e===`bloom-blossom-a`,s=xn(i/2,i,(r()-.5)*.3,i*.5,(r()-.5)*.4);bn(t,s,i*.018,i*.01,!0);let c=o?15:11;for(let e=0;e<c;e++){e%5==4&&(yield);let[c,l,u]=Sn(s,.3+r()*.7),d=u+(r()-.5)*2.6,f=i*(.08+r()*.16),p=c+Math.sin(d)*f,m=l-Math.cos(d)*f;bn(t,[[c,l],[p,m]],i*.006,i*.004),n.save(),n.translate(p,m),r()<.2?(n.beginPath(),n.ellipse(0,0,i*.025,i*.032,d,0,6.28),n.fillStyle=a===`albedo`?B(236,214,216):_n(.7),n.fill()):En(t,i*(o?.075:.09)*(.85+r()*.3),5,.6+r()*.4),n.restore()}break}case`bloom-star`:n.save(),n.translate(i/2,i*.52);for(let e=0;e<15;e++){let t=e/15*Math.PI*2+(r()-.5)*.2,o=i*(.36+r()*.08);if(n.save(),n.rotate(t),n.scale(1,.78),n.beginPath(),n.ellipse(0,-o*.5,i*.035,o*.5,0,0,6.28),a===`albedo`){let e=n.createLinearGradient(0,0,0,-o);e.addColorStop(0,B(236,220,224)),e.addColorStop(.3,B(250,248,246)),e.addColorStop(1,B(252,250,248)),n.fillStyle=e}else n.fillStyle=_n(a===`height`?.5+.2*r():.85);n.fill(),n.restore()}n.beginPath(),n.ellipse(0,0,i*.05,i*.04,0,0,6.28),n.fillStyle=a===`albedo`?B(218,214,150):_n(a===`height`?.8:.4),n.fill(),n.restore(),bn(t,[[i/2,i],[i/2,i*.56]],i*.02,i*.014,!0);break;case`bloom-rose`:{let e=i/2,o=i*.46;bn(t,[[i/2,i],[e,o]],i*.025,i*.018,!0);let s=i*.36;for(let t=0;t<5;t++){let i=5+t,c=s*(1-t*.18);for(let s=0;s<i;s++){let l=s/i*Math.PI*2+t*.7+(r()-.5)*.3;if(n.save(),n.translate(e,o),n.rotate(l),n.beginPath(),n.ellipse(0,-c*.48,c*.42,c*.5,0,0,6.28),a===`albedo`){let e=250-t*9,r=n.createRadialGradient(0,-c*.1,c*.05,0,-c*.5,c*.62);r.addColorStop(0,B(e*.9,e*.88,e*.88)),r.addColorStop(.7,B(e,e,e)),r.addColorStop(1,B(e*.96,e*.95,e*.95)),n.fillStyle=r}else n.fillStyle=_n(a===`height`?.35+t*.12:.75);n.fill(),a===`albedo`&&(n.strokeStyle=B(170,160,160,.55),n.lineWidth=1.6,n.beginPath(),n.ellipse(0,-c*.48,c*.42,c*.5,0,Math.PI*.15,Math.PI*.85),n.stroke()),n.restore()}}break}case`bloom-rose-bud`:for(let e=0;e<3;e++){let r=i*(.3+e*.2),o=i*(.35+e%2*.15);bn(t,[[i/2,i],[r,o+i*.08]],i*.016,i*.01,!0),n.beginPath(),n.ellipse(r,o,i*(e===1?.12:.06),i*(e===1?.13:.09),(e-1)*.3,0,6.28),n.fillStyle=a===`albedo`?B(226,214,214):_n(a===`height`?.65:.7),n.fill(),a===`albedo`&&(n.strokeStyle=B(160,150,150,.5),n.lineWidth=1.2,n.beginPath(),n.arc(r,o,i*.04,.2,2.6),n.stroke())}break;case`bloom-umbel`:case`bloom-umbel-b`:{let a=e===`bloom-umbel-b`,o=i/2,s=i*(a?.42:.5);bn(t,[[i/2,i],[o,s+i*.1]],i*.02,i*.012,!0);let c=a?70:56;for(let e=0;e<c;e++){e%12==11&&(yield);let l=Math.sqrt((e+.5)/c),u=e*2.39996,d=a?i*.25*(.3+.7*(e%13/13)):i*.32,f=Math.cos(u)*d*l,p=Math.sin(u)*i*(a?.3:.2)*l;if(a){let t=e/c*i*.62;f=(r()-.5)*2*i*.22*(1-t/(i*.7)),p=i*.28-t}n.save(),n.translate(o+f,s+p),En(t,i*(a?.038:.045)*(.8+r()*.4),a?4:5,.7+r()*.3),n.restore()}break}case`fill-small`:case`fill-needle`:{n.fillStyle=a===`albedo`?B(62,70,54):_n(a===`height`?.2:.35),n.fillRect(0,0,i,i);let o=e===`fill-needle`,s=o?900:260;for(let e=0;e<s;e++){e%120==119&&(yield);let s=r()*i,c=r()*i,l=r()*Math.PI*2,u=o?i*(.05+r()*.03):i*(.06+r()*.03),d=r()-.5;for(let e=-i;e<=i;e+=i)for(let r=-i;r<=i;r+=i)if(!(s+e<-u||s+e>i+u||c+r<-u||c+r>i+u)){if(n.save(),n.translate(s+e,c+r),n.rotate(l),o){n.lineCap=`round`,n.lineWidth=i*.012;let e=150+d*80;n.strokeStyle=a===`albedo`?B(e*.92,e,e*.84):_n(a===`height`?.55+d*.4:.7),n.beginPath(),n.moveTo(0,0),n.lineTo(0,-u),n.stroke()}else yn(t,u,u*.45,vn.elliptic,0,0,d,0);n.restore()}}break}case`bloom-spike`:{let e=1.4;n.save(),n.scale(1,1/e);let o=i*e;for(let e=0;e<7;e++){let s=(e/6-.5)*.55+(r()-.5)*.12,c=o*(.78+r()*.2),l=xn(i/2+(r()-.5)*i*.04,o,s,c,(r()-.5)*.15,8);bn(t,l,i*.012,i*.008);for(let e=0;e<9;e++){let[t,o]=Sn(l,.66+e/8*.33),s=i*.028*(1-e/9*.45);for(let e of[-1,1]){n.beginPath(),n.ellipse(t+e*s*.6,o,s*.75,s*1.25,e*.4,0,6.28);let i=215+r()*40;n.fillStyle=a===`albedo`?B(i,i,i):_n(a===`height`?.5+r()*.3:.75),n.fill()}}}n.restore();break}}}function*On(e){let t=5e4+Ie.indexOf(e)*104729,n=[`albedo`,`height`,`transl`],r=[];for(let i of n){let{ctx:n}=gn(256,256);n.clearRect(0,0,256,256),yield*Dn(e,{ctx:n,mode:i,r:Xe(t),S:256}),r.push(n.getImageData(0,0,256,256).data),yield}let[i,a,o]=r,s=new Uint8Array(256*256*4),c=(e,t)=>{let n=Math.min(255,Math.max(0,e)),r=(Math.min(255,Math.max(0,t))*256+n)*4;return a[r]/255*(a[r+3]/255)},l=3.2;for(let e=0;e<256;e++){(e&63)==63&&(yield);for(let t=0;t<256;t++){let n=(e*256+t)*4,r=(c(t+1,e)-c(t-1,e))*l,a=(c(t,e+1)-c(t,e-1))*l,u=-r,d=a,f=1,p=Math.hypot(u,d,f);u/=p,d/=p,f/=p,s[n]=Math.round((u*.5+.5)*255),s[n+1]=Math.round((d*.5+.5)*255),s[n+2]=Math.round((f*.5+.5)*255),s[n+3]=i[n+3]>0?o[n]:0}}return{albedo:{w:256,h:256,data:new Uint8Array(i)},normal:{w:256,h:256,data:s}}}function kn(e,t,n){let r={w:t,h:n,c:new Float32Array(t*n*3),a:new Float32Array(t*n)};for(let i=0;i<t*n;i++){let t=+(e[i*4+3]>0);r.a[i]=t,r.c[i*3]=e[i*4]*t,r.c[i*3+1]=e[i*4+1]*t,r.c[i*3+2]=e[i*4+2]*t}let i=[r];for(;i[i.length-1].w>1||i[i.length-1].h>1;){let e=i[i.length-1],t=Math.max(1,e.w>>1),n=Math.max(1,e.h>>1),r={w:t,h:n,c:new Float32Array(t*n*3),a:new Float32Array(t*n)};for(let i=0;i<n;i++)for(let n=0;n<t;n++){let a=i*t+n;for(let t=0;t<2;t++)for(let o=0;o<2;o++){let s=Math.min(e.w-1,n*2+o),c=Math.min(e.h-1,i*2+t)*e.w+s;r.a[a]+=e.a[c],r.c[a*3]+=e.c[c*3],r.c[a*3+1]+=e.c[c*3+1],r.c[a*3+2]+=e.c[c*3+2]}}i.push(r)}for(let e=i.length-2;e>=0;e--){let t=i[e],n=i[e+1];for(let e=0;e<t.h;e++)for(let r=0;r<t.w;r++){let i=e*t.w+r;if(t.a[i]>0)continue;let a=Math.min(n.h-1,e>>1)*n.w+Math.min(n.w-1,r>>1),o=n.a[a]||1;t.c[i*3]=n.c[a*3]/o,t.c[i*3+1]=n.c[a*3+1]/o,t.c[i*3+2]=n.c[a*3+2]/o,t.a[i]=1}}for(let i=0;i<t*n;i++)e[i*4+3]>0||(e[i*4]=r.c[i*3],e[i*4+1]=r.c[i*3+1],e[i*4+2]=r.c[i*3+2])}function An(e,t){let n=new Float64Array(256);for(let r=0;r<t;r++)n[e[r*4+3]]++;return n}function jn(e,t,n,r){let i=Math.ceil(n/r-1e-9),a=0;for(let t=Math.max(0,i);t<256;t++)a+=e[t];return a/t}function*Mn(e,t,n,r){let i=[{data:e,width:t,height:n}],a=r===null?0:jn(An(e,t*n),t*n,r,1),o=e,s=t,c=n;for(;s>1||c>1;){let e=Math.max(1,s>>1),t=Math.max(1,c>>1),n=new Uint8Array(e*t*4),l=Math.max(1,Math.floor(65536/e));for(let i=0;i<t;i++){i%l===l-1&&(yield);for(let t=0;t<e;t++){let a=(i*e+t)*4,l=0,u=0,d=0,f=0,p=0;for(let e=0;e<2;e++)for(let n=0;n<2;n++){let a=Math.min(s-1,t*2+n),m=(Math.min(c-1,i*2+e)*s+a)*4,h=r===null?1:o[m+3]+1;u+=o[m]*h,d+=o[m+1]*h,f+=o[m+2]*h,p+=o[m+3],l+=h}n[a]=u/l,n[a+1]=d/l,n[a+2]=f/l,n[a+3]=p/4}}if(r!==null&&a>0){let i=An(n,e*t),o=.5,s=4;for(let n=0;n<14;n++){let n=(o+s)/2;jn(i,e*t,r,n)<a?o=n:s=n}let c=(o+s)/2;for(let r=0;r<e*t;r++)n[r*4+3]=Math.min(255,n[r*4+3]*c);yield}i.push({data:n,width:e,height:t}),o=n,s=e,c=t}return i}function Nn(e,t,n,r){let i=new s(e[0].data,e[0].width,e[0].height,A,v);return i.mipmaps=e,i.generateMipmaps=!1,i.minFilter=xe,i.magFilter=ge,i.wrapS=p,i.wrapT=n?f:p,i.colorSpace=t?d:``,i.anisotropy=r,i.flipY=!1,i.needsUpdate=!0,i}function Pn(e,t,n,r,i,a){for(let o=0;o<r.h;o++){let s=o*r.w*4,c=((n-1-(a+o))*t+i)*4;e.set(r.data.subarray(s,s+r.w*4),c)}}var Fn=256*He.length,In=512,Ln=256*8,Rn=256*4,zn={ba:null,bn:null,fa:null,fn:null,doneBark:new Set,doneCells:new Set,barkMips:null,leafMips:null,barkVersion:0,leafVersion:0},Bn={},Vn=(e,t)=>(Bn[e]=Math.round((Bn[e]??0)+performance.now()-t),performance.now());function Hn(){if(!zn.ba){let e=(e,t)=>{let n=new Uint8Array(e*4);return new Uint32Array(n.buffer).fill(t[0]|t[1]<<8|t[2]<<16|t[3]<<24>>>0),n};zn.ba=e(Fn*In,[96,84,70,255]),zn.bn=e(Fn*In,[128,128,255,230]),zn.fa=new Uint8Array(Ln*Rn*4),zn.fn=e(Ln*Rn,[128,128,255,0])}return zn}function*Un(e){let t=Hn(),n=performance.now(),r=!1;for(let n of e){if(t.doneCells.has(n))continue;let e=yield*cn(n),i=new Uint8Array(e.albedo.data);kn(i,e.albedo.w,e.albedo.h);let a=new Uint8Array(e.normal.data);for(let t=0;t<e.albedo.w*e.albedo.h;t++)i[t*4+3]===0&&(a[t*4]=128,a[t*4+1]=128,a[t*4+2]=255);let o=Re(n);Pn(t.fa,Ln,Rn,{w:e.albedo.w,h:e.albedo.h,data:i},o.x,o.y),Pn(t.fn,Ln,Rn,{w:e.normal.w,h:e.normal.h,data:a},o.x,o.y),t.doneCells.add(n),r=!0,yield}n=Vn(`cells`,n),(r||!t.leafMips)&&(t.leafMips=[yield*Mn(t.fa,Ln,Rn,128),yield*Mn(t.fn,Ln,Rn,null)],t.leafVersion++),Vn(`mips`,n)}function*Wn(e){let t=Hn(),n=performance.now(),r=!1;for(let n of e){if(t.doneBark.has(n))continue;let e=yield*cn(`bark-${n}`),i=He.indexOf(n);Pn(t.ba,Fn,In,e.albedo,i*256,0),Pn(t.bn,Fn,In,e.normal,i*256,0),t.doneBark.add(n),r=!0,yield}n=Vn(`bark`,n),(r||!t.barkMips&&t.doneBark.size)&&(t.barkMips=[yield*Mn(t.ba,Fn,In,null),yield*Mn(t.bn,Fn,In,null)],t.barkVersion++),Vn(`mips`,n)}var Gn={smooth:[118,116,108],birch:[205,200,190],furrowed:[92,84,74],plated:[104,78,64],scaly:[104,94,84],cherry:[98,68,60],fibrous:[112,78,62],twig:[108,94,80]};function Kn(){let e=new Uint8Array(He.length*2*4);He.forEach((t,n)=>{for(let r of[0,1])e.set([...Gn[t],255],(r*He.length+n)*4)});let t=e=>new Uint8Array([128,128,255,e]),n=(e,t,n,r,i)=>{let a=new s(e,t,n,A,v);return a.colorSpace=r?d:``,a.magFilter=i?ge:se,a.minFilter=i?xe:se,a.generateMipmaps=i,a.wrapT=f,a.needsUpdate=!0,a},r=new Uint8Array(256*128*4),i=Xe(424242);return Ie.forEach((e,t)=>{let n=t%8*32,a=(3-Math.floor(t/8))*32,o=e.startsWith(`fill`),s=e.startsWith(`bloom`),c=e.startsWith(`twig`),l=s?[235,235,232]:c?[138,118,98]:[196,204,182],u=[];for(let e=0;e<(c?6:14);e++)u.push([32*(.25+i()*.5),32*(.2+i()*.7),32*(c?.05:.1+i()*.08)]);for(let e=0;e<32;e++)for(let t=0;t<32;t++){let s=o;for(let[n,r,i]of u)(t-n)**2+(e-r)**2<i*i&&(s=!0);let c=((a+e)*256+n+t)*4,d=.85+i()*.3;r[c]=l[0]*d,r[c+1]=l[1]*d,r[c+2]=l[2]*d,r[c+3]=s?255:0}}),{barkMap:n(e,He.length,2,!0,!1),barkNormal:n(t(230),1,1,!1,!1),leafMap:n(r,256,128,!0,!0),leafNormal:n(t(200),1,1,!1,!1)}}function qn(e){let t=Kn(),n=-1,r=-1,i={...t,mb:(Fn*In*4*2+Ln*Rn*4*2)*(4/3)/(1024*1024),parts:Bn,full:{foliage:!1,bark:!1},onSwap:null,update(e,t){let n=[...t],r=[...e],i=n.some(e=>!zn.doneCells.has(e)),s=r.some(e=>!zn.doneBark.has(e));return a(),{foliage:i||!zn.leafMips?o(Un(n)):null,bark:s?o(Wn(r)):null}},dispose(){for(let e of[i.barkMap,i.barkNormal,i.leafMap,i.leafNormal])e.dispose()}};function a(){let t=!1;zn.leafMips&&zn.leafVersion!==n&&(n=zn.leafVersion,i.leafMap.dispose(),i.leafNormal.dispose(),i.leafMap=Nn(zn.leafMips[0],!0,!1,Math.min(4,e)),i.leafNormal=Nn(zn.leafMips[1],!1,!1,Math.min(4,e)),i.full.foliage=!0,t=!0),zn.barkMips&&zn.barkVersion!==r&&(r=zn.barkVersion,i.barkMap.dispose(),i.barkNormal.dispose(),i.barkMap=Nn(zn.barkMips[0],!0,!0,e),i.barkNormal=Nn(zn.barkMips[1],!1,!0,e),i.full.bark=!0,t=!0),t&&i.onSwap?.()}function*o(e){yield*e,a()}return a(),i}var Jn={full:38e4,light:19e4},Yn=95,Xn=10,Zn=new Map,Qn=260;function $n(e){let t=new S;return t.setAttribute(`position`,new ue(e.position,3)),t.setAttribute(`normal`,new ue(e.normal,3)),t.setAttribute(`uv`,new ue(e.uv,2)),t.setAttribute(`aux`,new ue(e.aux,4)),t.setIndex(new ue(e.index,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}var er={plans:[],bark:null,foliage:null,data:null,hasNear:!1,ids:[],near:[],far:[],triNear:[],triFar:[],geometries:[],models:new Set},tr=115;function nr(e){let t=new Set,n=new Set;for(let r of e){t.add(r.sp.bark);for(let e of ze(r.sp.leaf))n.add(e);for(let e of Ve(r.sp.bloom))n.add(e);(r.sp.form===`clipped`||r.sp.form===`column`)&&n.add(Be(r.sp.leaf)),r.sp.evergreen||(n.add(`twig`),n.add(`twig-b`))}return{bark:t,cells:n}}function rr(e,t){for(;;){let n=e.next();if(n.done)return{done:!0,value:n.value};if(performance.now()>=t)return{done:!1}}}function*ir(e,t,n,r){let i=[],a=new Set;for(let t of e)a.has(t.geo)||(a.add(t.geo),i.push(t.geo));let o=i.map(e=>n.get(e)),s=t?i.map(e=>t.get(e)):o,c=[],l=e=>{if(!e||e.triangles===0)return null;let t=$n(e);return c.push(t),t},u=[],d=[],f=[],p=[],m=t?[...s,...o]:o;for(let e=0;e<m.length;e++){let t=m[e];u.push(l(t.bark)),d.push(l(t.leaves)),f.push(l(t.bloom)),p.push(l(t.twigs)),yield}let h=e=>e.reduce((e,t)=>e+(t?t.attributes.position.count:0),0),g=e=>e.reduce((e,t)=>e+(t?t.index.count:0),0),_=new C(e.length,Math.max(3,h(u)),Math.max(3,g(u)),r.bark);_.customDepthMaterial=r.barkDepth;let v=[...d,...f,...p],y=e.length*3,b=new C(y,Math.max(3,h(v)),Math.max(3,g(v)),r.foliage);b.customDepthMaterial=r.foliageDepth,_.name=`real-trees-bark`,b.name=`real-trees-foliage`;for(let e of[_,b])e.castShadow=!0,e.receiveShadow=!0,e.frustumCulled=!1,e.perObjectFrustumCulled=!0,e.sortObjects=!1;let x=[u,d,f,p],S=[_,b,b,b],w=[[],[],[],[]],T=0;for(let e=0;e<4;e++)for(let t of x[e])w[e].push(t?S[e].addGeometry(t):-1),t&&++T%6==0&&(yield);let[E,D,O,k]=w,A=new Map(i.map((e,t)=>[e,t])),j=new We(y),M=new Se,N=new ne,P=new je(0,1,0),F=new je,I=new je,L={plans:e,bark:_,foliage:b,data:j,hasNear:!!t,ids:[],near:[],far:[],triNear:[],triFar:[],geometries:c,models:new Set([...s,...o])},ee=i.length,te=e=>({bark:e.bark.triangles,leaf:e.leaves.triangles,bloom:e.bloom?.triangles??0,twig:e.twigs?.triangles??0});for(let n=0;n<e.length;n++){let r=e[n],i=A.get(r.geo),a=s[i];N.setFromAxisAngle(P,r.yaw),F.set(r.wp.x,r.wp.y,r.wp.z),I.set(r.wp.w/a.w,r.wp.h/a.h,r.wp.w/a.w),M.compose(F,N,I);let c=(e,t)=>{if(t<0)return-1;let n=e.addInstance(t);return e.setMatrixAt(n,M),n};L.ids.push({bark:c(_,E[i]),leaf:c(b,D[i]),bloom:c(b,O[i]),twig:c(b,k[i])}),L.near.push({bark:E[i],leaf:D[i],bloom:O[i],twig:k[i]});let l=te(a);if(L.triNear.push(l),t){let e=ee+i,t=te(o[i]);L.far.push({bark:E[e]>=0?E[e]:E[i],leaf:D[e]>=0?D[e]:D[i],bloom:O[e]>=0?O[e]:O[i],twig:k[e]>=0?k[e]:k[i]}),L.triFar.push({bark:E[e]>=0?t.bark:l.bark,leaf:D[e]>=0?t.leaf:l.leaf,bloom:O[e]>=0?t.bloom:l.bloom,twig:k[e]>=0?t.twig:l.twig})}else L.far.push(L.near[n]),L.triFar.push(l);n%16==15&&(yield)}return _.computeBoundingSphere(),b.computeBoundingSphere(),L}function ar(e){let t=performance.now(),n=e.tier===`light`?.55:1,r=e.tier===`light`?Jn.light:Jn.full,i=new ee;i.name=`real-trees`,e.scene.add(i);let a=qn(e.maxAnisotropy),o=Ye(e,a);a.onSwap=()=>{o.setTextures(a),e.invalidate()};let s=(()=>{let e=$n({position:new Float32Array(9),normal:new Float32Array([0,1,0,0,1,0,0,1,0]),uv:new Float32Array(6),aux:new Float32Array(12),index:new Uint32Array([0,1,2]),vertices:3,triangles:1}),t=(t,n,r)=>{let a=new C(1,3,3,t);return a.customDepthMaterial=n,a.addInstance(a.addGeometry(e)),r&&a.setColorAt(0,new c(1,1,1,1)),a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1,a.name=`real-trees-warmup`,i.add(a),a},n=new We(16);return o.bindData(n.tex),{g:e,data:n,meshes:[t(o.bark,o.barkDepth,!0),t(o.foliage,o.foliageDepth,!1)]}})(),l=!0,u=()=>{if(l){l=!1;for(let e of s.meshes)i.remove(e),e.dispose();s.g.dispose(),s.data.dispose()}},d=er,f=[],p=``,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0,S=0,w=180,T=!1,E={leaf:[],bloom:[],twig:[]},D=[],O=!1,k=0,A=0,j=new je,M={},N=[],P=null,F=globalThis.requestIdleCallback,I=globalThis.cancelIdleCallback,L=()=>{P!==null||T||N.length===0||(P=F?F(te,{timeout:60}):setTimeout(()=>te(),4))},te=t=>{if(P=null,T)return;let n=performance.now(),r=t&&!t.didTimeout?Math.min(12,Math.max(4,t.timeRemaining())):Xn;for(;N.length&&performance.now()-n<r;){let e=N[0];if(e.session!==null&&e.session!==m){N.shift();continue}let t=performance.now(),n=e.gen.next().done,r=performance.now()-t;r>(M[e.name]??0)&&(M[e.name]=Math.round(r*10)/10),n&&N.shift()}x=Math.max(x,performance.now()-n),N.length?L():!b&&h&&(b=performance.now()-h,e.invalidate())},R=(e,t,n)=>{e&&(N.push({gen:e,session:t,name:n}),L())},ne=e=>{e.bark&&i.remove(e.bark),e.foliage&&i.remove(e.foliage),e.bark?.dispose(),e.foliage?.dispose(),e.data?.dispose();for(let t of e.geometries)t.dispose()},re=t=>{u(),ne(d),f.length===t.plans.length&&(t.plans=f),d=t,i.add(t.bark,t.foliage),o.bindData(t.data.tex),E.leaf=t.ids.map(()=>!0),E.bloom=t.ids.map(()=>!0),E.twig=t.ids.map(()=>!0),D=t.ids.map(()=>+!t.hasNear),O=t.hasNear,se(w),t.hasNear?(y=performance.now()-h,ie()):v=performance.now()-h,e.invalidate()},ie=()=>{if(!(Zn.size<=Qn))for(let[e,t]of Zn){if(Zn.size<=Qn)break;d.models.has(t)||Zn.delete(e)}},ae=(e,t)=>{let n=d,r=t?n.far[e]:n.near[e],i=n.ids[e];i.bark>=0&&r.bark>=0&&n.bark.setGeometryIdAt(i.bark,r.bark),i.leaf>=0&&r.leaf>=0&&n.foliage.setGeometryIdAt(i.leaf,r.leaf),i.bloom>=0&&r.bloom>=0&&n.foliage.setGeometryIdAt(i.bloom,r.bloom),i.twig>=0&&r.twig>=0&&n.foliage.setGeometryIdAt(i.twig,r.twig),D[e]=t},oe=new c,se=e=>{let t=d;if(!(!t.data||!t.foliage||!t.bark)){for(let n=0;n<t.plans.length;n++){let r=t.plans[n],i=Qt(r.sp,r.wp.look,r.wp.state,e),a=on(r.wp.look,r.wp.seed),o=t.ids[n];for(let e of[o.leaf,o.bloom,o.twig])e<0||(t.data.set(e,0,a.summer[0],a.summer[1],a.summer[2],i.presence),t.data.set(e,1,a.autumn[0],a.autumn[1],a.autumn[2],i.autumn),t.data.set(e,2,a.bloom[0],a.bloom[1],a.bloom[2],i.bloom),t.data.set(e,3,a.twig[0],a.twig[1],a.twig[2],i.flush));let s=(e,r,i)=>{e<0||(t.foliage.setVisibleAt(e,r),i[n]=r)};s(o.leaf,i.presence>.001,E.leaf),s(o.bloom,i.bloom>.001,E.bloom),s(o.twig,i.twigs,E.twig),o.bark>=0&&t.bark.setColorAt(o.bark,oe.set(a.bark[0],a.bark[1],a.bark[2],Math.min(1,i.presence*1.2)))}t.data.tex.needsUpdate=!0}};function*ce(e,t,r){let i=yield*r;S=i.total;let a=yield*Kt(t,n,Zn),s=yield*ir(t,i.models,a,o);e===m&&re(s)}function*le(e,t,n){let r=yield*ir(t,null,yield*n,o);e===m&&re(r)}let ue=performance.now()-t;return{write(t){let i=performance.now(),s=Ht(t.woodyAll??t.woody.map(e=>({plant:e,plantId:``})),e=>Nt.has(e.template));w=t.day??e.uniforms.uDay.value;let c=s.map(e=>`${e.geo}@${e.wp.x.toFixed(2)},${e.wp.z.toFixed(2)},${e.wp.w.toFixed(3)},${e.wp.h.toFixed(3)},${e.yaw.toFixed(3)}`).join(`;`);if(f=s,c===p){d.plans.length===s.length&&(d.plans=s),se(w),g=performance.now()-i,e.invalidate();return}p=c;let l=++m;if(h=i,v=y=b=0,s.length===0)ne(d),d=er;else{let e=nr(s),t=a.update(e.bark,e.cells),c=Kt(s,n,Zn),u=qt(s,n,r,Zn),d=i+Yn,f=rr(c,d),p=f.done?rr(u,d):null;f.done&&p?.done?(S=p.value.total,re(Jt(ir(s,p.value.models,f.value,o)))):f.done?(re(Jt(ir(s,null,f.value,o))),R(t.foliage,null,`foliage`),R(ce(l,s,u),l,`near`),t.foliage=null):(R(le(l,s,c),l,`far`),R(t.foliage,null,`foliage`),R(ce(l,s,u),l,`near`),t.foliage=null),R(t.foliage,null,`foliage`),R(t.bark,null,`bark`)}g=performance.now()-i,_=g,N.length===0&&(b=g),e.invalidate()},frame(t){if(!d.bark)return!1;if(d.hasNear){let n=t.camera;j.setFromMatrixPosition(n.matrixWorld);let r=e.renderer.domElement.height/(2*Math.tan(ve.degToRad(n.fov)/2)*Math.max(.001,n.zoom));for(let e=0;e<d.plans.length;e++){let t=d.plans[e].wp,n=Math.max(.1,Math.hypot(t.x-j.x,t.y+t.h/2-j.y,t.z-j.z)),i=Math.max(t.h,t.w*.8)*r/n,a=D[e]===0?+(i<95):i>tr?0:1;(a!==D[e]||O)&&(a!==D[e]&&k++,ae(e,a))}O=!1}return k!==A&&(A=k,e.invalidate()),!1},stats(){if(!d.bark)return{...Fe,writeMs:g,makeMs:ue,pending:N.length};let e=0,t=!1,n=!1;for(let r=0;r<d.ids.length;r++){let i=D[r]?d.triFar[r]:d.triNear[r],a=d.ids[r];a.bark>=0&&(e+=i.bark,t=!0),E.leaf[r]&&a.leaf>=0&&(e+=i.leaf,n=!0),E.bloom[r]&&a.bloom>=0&&(e+=i.bloom,n=!0),E.twig[r]&&a.twig>=0&&(e+=i.twig,n=!0)}return{drawCalls:+!!t+ +!!n,triangles:e,instances:d.plans.length,textureMB:a.mb,writeMs:g,makeMs:ue,buildMs:_,farMs:v,fullMs:y,doneMs:b,pending:N.length,sliceMax:x,slowStep:M,phase:d.hasNear?`full`:`far`,textures:a.full,texParts:a.parts,geometries:d.geometries.length,models:Zn.size,worstTriangles:S,near:D.filter(e=>e===0).length,far:D.filter(e=>e===1).length,lodSwitches:k,day:w}},dispose(){T=!0,P!==null&&(F&&I&&typeof P==`number`?I(P):clearTimeout(P)),N.length=0,u(),ne(d),d=er,e.scene.remove(i),o.bark.dispose(),o.barkDepth.dispose(),o.foliage.dispose(),o.foliageDepth.dispose(),a.dispose()}}}var or=e=>e.slice(0,e.lastIndexOf(`:`));function sr(e){let t=we(e);return t.heightM/Math.max(.01,t.spreadM)}var cr=e=>e-Math.floor(e);function lr(e,t=[]){let n=t.slice();t.length=0;let r=new Set,i=new Set;for(let t=0;t<e.stand.n;t++){let n=e.stand.slot[t];r.add(n)}for(let t of r)i.add(or(e.slots[t].key));let a=e.quads;for(let t=0;t<a.n;t++){let n=t*12;if(a.data[n+7]!==0)continue;let o=a.slot[t];r.has(o)||i.add(or(e.slots[o].key))}let o=new Map,s=(r,i,s)=>{let c=i*12,l=r.data,u=e.slots[r.slot[i]];if(!u)return;let d=e.sprites.get(u.sprite);if(!d?.look||!d.state)return;let f=d.look,p=o.get(f);p===void 0&&(p=sr(f),o.set(f,p));let m=l[c+9],h,g;s?(h=l[c+4],g=Math.max(.02,h*p)):(g=l[c+5],h=g/Math.max(.05,p));let _=l[c],v=l[c+2],y=s||r===a?cr(m*7.31+_*.37+v*.53)*Math.PI*2:l[c+3],b=n[t.length],x=s?re-.008:l[c+1];b?(b.x=_,b.y=x,b.z=v,b.yaw=y,b.w=h,b.h=g,b.seed=m,b.look=f,b.state=d.state,b.flat=s,(b.plantingId.length+2!==u.key.length||!u.key.startsWith(b.plantingId))&&(b.plantingId=or(u.key)),t.push(b)):t.push({x:_,y:x,z:v,yaw:y,w:h,h:g,seed:m,look:f,state:d.state,plantingId:or(u.key),flat:s})};for(let t=0;t<e.stand.n;t++)s(e.stand,t,!1);for(let t=0;t<a.n;t++){let n=t*12,o=a.data[n+7];if(o===0)r.has(a.slot[t])||s(a,t,!1);else if(o===1){let n=e.slots[a.slot[t]];n&&!i.has(or(n.key))&&s(a,t,!0)}}return t}var ur=2048;ur/8;var dr=1024,V={LANCE:0,OVATE:1,HEART:2,LOBED:3,PALMATE:4,FROND:5,BLADE:6,FINE:7,NEEDLE:8,FLESHY:9,ROUND:10,HOSTA:11,LETTUCE:12,SPINY:13,SMALL:14,CHARD:15,CL_BROAD:16,CL_FINE:17,CL_GRASS:18,CL_STRAP:19,CL_FROND:20,CL_SMALL:21,PINNATE:22,DAISY:24,PETAL:25,PETAL_ROUND:26,BELL:27,STAR:28,FLORETS:29,SPIKE:30,GLOBE:31,SPRAY:32,POMPOM:33,CONE:34,TRUMPET:35,PLUME:36,FLORET:37,FRUIT:38,SEEDHEAD:39,BUD:40,UMBEL_SIDE:41,BELLS_CARD:42,CUP_CARD:43,DAISY_CARD:44,STEM:48,CANE:49,WOOD:50,POD:51};Object.values(V);var fr=new Map;function pr(e){let t=fr.get(e);if(t)return t;let n=e%8,r=Math.floor(e/8),i=6/ur,a=1/8;return t={u0:n*a+i,v0:r*a+i,u1:(n+1)*a-i,v1:(r+1)*a-i},fr.set(e,t),t}function mr(e,t,n){let r=pr(e),i=t<0?0:t>1?1:t,a=n<0?0:n>1?1:n;return[r.u0+(r.u1-r.u0)*i,r.v0+(r.v1-r.v0)*a]}function hr(e,t){let n=t<0?0:t>1?1:t;switch(e){case V.BLADE:return n<.8?1:1-(n-.8)*4.2;case V.FROND:case V.CL_FROND:return .35+.65*Math.sin(Math.PI*Math.min(1,n*.95+.08));case V.LANCE:case V.PINNATE:case V.FINE:case V.NEEDLE:case V.SPINY:return .2+.85*Math.sin(Math.PI*Math.min(1,n*.9+.1));case V.PETAL:case V.FLESHY:return .35+.7*Math.sin(Math.PI*Math.min(1,.15+n*.75));case V.PLUME:return .35+.7*Math.sin(Math.PI*Math.min(1,.1+n*.85));default:return 1}}var gr=[.25,.35,.5,.71,1,1.41,2,2.83,4,5.66],_r=[.14,.4,.85];function vr(e){let t=Math.round(Math.log2(Math.max(.2,e))*2)+4;return Math.max(0,Math.min(gr.length-1,t))}function yr(e){return e<.22?0:e<.6?1:2}var br={echinacea:`cone`,rudbeckia:`cone`,ratibida:`cone`,helenium:`cone`,helianthus:`daisy`,astrantia:`pincushion`,scabiosa:`pincushion`,knautia:`pincushion`,armeria:`pincushion`,digitalis:`foxglove`,narcissus:`trumpet`,galanthus:`nodding`,leucojum:`nodding`,fritillaria:`nodding`,aquilegia:`nodding`,cyclamen:`nodding`,helleborus:`cup`,erythronium:`nodding`,allium:`allium`,echinops:`globe`,phlox:`dome`,hydrangea:`dome`,sedum:`umbel`,hylotelephium:`umbel`,tulipa:`goblet`,crocus:`crocus`,colchicum:`crocus`,iris:`iris`,tagetes:`pompom`,dahlia:`pompom`,paeonia:`rose`,rosa:`rose`,zinnia:`pompom`,lavandula:`spike`,nepeta:`spike`,salvia:`spike`,perovskia:`spike`,veronica:`spike`,veronicastrum:`spike`,muscari:`spike`,hyacinthus:`spike`,agastache:`spike`,lythrum:`spike`,liatris:`spike`,solanum:`fruit`,lycopersicon:`fruit`},xr={geranium:V.LOBED,pelargonium:V.LOBED,aquilegia:V.LOBED,anemone:V.LOBED,eriocapitella:V.LOBED,thalictrum:V.LOBED,heuchera:V.LOBED,tellima:V.LOBED,malva:V.LOBED,alcea:V.LOBED,helleborus:V.PALMATE,paeonia:V.PALMATE,lupinus:V.PALMATE,aconitum:V.PALMATE,delphinium:V.PALMATE,astrantia:V.PALMATE,potentilla:V.PALMATE,fragaria:V.PALMATE,ricinus:V.PALMATE,alchemilla:V.ROUND,tropaeolum:V.ROUND,nymphaea:V.ROUND,nuphar:V.ROUND,darmera:V.ROUND,hosta:V.HOSTA,bergenia:V.HEART,brunnera:V.HEART,ligularia:V.HEART,viola:V.HEART,epimedium:V.HEART,pulmonaria:V.OVATE,cyclamen:V.HEART,asarum:V.HEART,petasites:V.HEART,echinops:V.SPINY,eryngium:V.SPINY,acanthus:V.SPINY,cirsium:V.SPINY,cynara:V.SPINY,onopordum:V.SPINY,lactuca:V.LETTUCE,beta:V.CHARD,brassica:V.CHARD,rheum:V.CHARD,spinacia:V.CHARD,rumex:V.CHARD,digitalis:V.OVATE,verbascum:V.OVATE,stachys:V.OVATE,ocimum:V.OVATE,solanum:V.PINNATE,rosa:V.PINNATE,phaseolus:V.OVATE,achillea:V.FINE,foeniculum:V.FINE,daucus:V.FINE,petroselinum:V.FINE,cosmos:V.FINE,lamprocapnos:V.LOBED,dicentra:V.LOBED,hylotelephium:V.FLESHY,sedum:V.FLESHY},Sr={allium_schoenoprasum:.3,allium_giganteum:1.4,allium_cristophii:1.15,allium_sphaerocephalon:.45,helianthus_annuus:2.4,paeonia_lactiflora:1.2,papaver_orientale:1.6,tagetes_patula:.7},Cr={clump:`clump`,spire:`spire`,airy:`airy`,mat:`mat`,bold_leaf:`bold`,fern:`fern`,grass:`grass`,bulb:`bulb`,succulent:`succulent`,bedding:`bedding`,veg_leafy:`lettuce`,veg_staked:`tomato`,aquatic:`aquatic`,sword:`sword`,palm:`palm`,bamboo:`bamboo`,climber:`climber`,subshrub:`shrublet`,rose:`shrublet`,shrub_mound:`shrublet`,shrub_upright:`shrublet`,shrub_clipped:`shrublet`,conifer_mound:`shrublet`,conifer_column:`shrublet`,conifer_cone:`shrublet`,tree_round:`shrublet`,tree_columnar:`shrublet`,tree_weeping:`shrublet`,tree_blossom:`shrublet`};function wr(e){if(!e)return``;let t=e.indexOf(`_`);return(t<0?e:e.slice(0,t)).toLowerCase()}function Tr(e,t,n,r){if(t===`none`)return`none`;let i=br[r];if(i)return i;if(n===`grass`)return`plume`;if(n===`tomato`&&t===`globe`)return`fruit`;switch(t){case`daisy`:return`daisy`;case`umbel`:return`umbel`;case`spike`:return`spike`;case`bell`:return e===`bulb`?`nodding`:`bell`;case`globe`:return n===`bedding`?`pompom`:e===`bulb`?`allium`:`globe`;case`spray`:return`spray`;case`cup`:return e===`bulb`?`goblet`:e===`sword`?`iris`:`cup`;case`rose`:return`rose`;case`blossom`:return`blossom`}return`blossom`}function Er(e,t,n,r,i){switch(t){case`strap`:return V.BLADE;case`frond`:return V.FROND;case`needle`:return V.NEEDLE;case`pad`:return V.ROUND;case`fleshy`:return V.FLESHY;case`fine`:{let e=xr[r];return e!==void 0&&e!==V.OVATE?e:n===`mat`||n===`shrublet`?V.SMALL:n===`parsley`||n===`tomato`||i?V.FINE:V.LANCE}default:{let t=xr[r];return t===void 0?n===`bold`?i?V.HOSTA:V.HEART:n===`lettuce`?V.LETTUCE:n===`chard`||n===`cabbage`?V.CHARD:n===`mat`?i?V.LOBED:V.ROUND:n===`spire`?i?V.OVATE:V.LANCE:n===`climber`?i?V.HEART:V.OVATE:n===`shrublet`?V.SMALL:e===`bulb`||i?V.OVATE:V.LANCE:t}}}function Dr(e,t,n){let r=wr(t),i=Cr[e.template]??`clump`,a=(e.seed>>>0)%7%2;i===`lettuce`&&(e.leaf===`strap`?i=`leek`:e.leaf===`fine`||r===`petroselinum`||r===`daucus`||r===`anethum`?i=`parsley`:r===`brassica`?i=`cabbage`:(r===`beta`||r===`rheum`||r===`spinacia`||e.heightM/Math.max(.05,e.spreadM)>1.3)&&(i=`chard`)),i===`tomato`&&r!==`solanum`&&r!==`lycopersicon`&&(i=`bean`);let o=n?.spreadM??e.spreadM,s=n?.heightM??e.heightM,c=yr(o),l=vr(s/Math.max(.03,o)),u=gr[l],d=Tr(e.template,e.bloom,i,r),f=Er(e.template,e.leaf,i,r,a),p=i===`shrublet`||i===`climber`&&e.bark!==e.foliage&&r!==`tropaeolum`&&r!==`ipomoea`&&r!==`lathyrus`,m=t&&Sr[t]!==void 0?Sr[t]:1;return{key:[i,d,f,l,c,a,m,+!!p].join(`|`),habit:i,bloom:d,leafCell:f,aspect:u,size:c,spreadM:_r[c],flavor:a,flowerK:m,woody:p}}function Or(e,t){return e===`bloom`?t.bloom===`none`?`leaf`:`bloom`:e===`bare`?`bare`:e===`autumn`?t.bloom===`none`||t.bloom===`rose`||t.bloom===`blossom`?`leaf`:`seed`:`leaf`}function kr(e){let t=[`leaf`];return e.bloom!==`none`&&t.push(`bloom`),e.bloom!==`none`&&e.bloom!==`rose`&&e.bloom!==`blossom`&&t.push(`seed`),(e.habit===`climber`||e.woody)&&t.push(`bare`),t}var H={LEAF:0,STEM:1,PETAL:2,CENTRE:3,SEED:4,WOOD:5,FRUIT:6,CANE:7};function Ar(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function jr(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Mr=Math.PI*(3-Math.sqrt(5)),Nr=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Pr=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Fr=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],U=(e,t,n)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],Ir=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Lr=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Rr=e=>Math.hypot(e[0],e[1],e[2]);function W(e){let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]}var zr=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function Br(e,t){let n=Math.cos(t);return[Math.cos(e)*n,Math.sin(t),Math.sin(e)*n]}function Vr(e){return W(Lr(e,Math.abs(e[1])<.9?[0,1,0]:[1,0,0]))}function Hr(e,t,n){let r=Math.cos(n),i=Math.sin(n),a=Lr(t,e),o=Ir(t,e)*(1-r);return[e[0]*r+a[0]*i+t[0]*o,e[1]*r+a[1]*i+t[1]*o,e[2]*r+a[2]*i+t[2]*o]}var Ur=e=>e<0?0:e>1?1:e,Wr=class{p=[];n=[];t=[];f=[];i=[];get vertexCount(){return this.p.length/3}get triangleCount(){return this.i.length/3}tone=16;vert(e,t,n,r,i,a,o,s){this.p.push(e[0],e[1],e[2]);let c=Math.hypot(t[0],t[1],t[2])||1;return this.n.push(t[0]/c,t[1]/c,t[2]/c),this.t.push(n,r),this.f.push((i&7)+(this.tone&31)*8,Ur(a),Ur(o),Ur(s)),this.p.length/3-1}tri(e,t,n){this.i.push(e,t,n)}quad(e,t,n,r){this.i.push(e,t,n,e,n,r)}build(){let e=this.p.length/3,t=new Float32Array(this.p),n=new Int8Array(e*3);for(let t=0;t<e*3;t++)n[t]=Math.max(-127,Math.min(127,Math.round(this.n[t]*127)));let r=new Uint16Array(e*2);for(let t=0;t<e*2;t++)r[t]=Math.round(Ur(this.t[t])*65535);let i=new Uint8Array(e*4);for(let t=0;t<e;t++)i[t*4]=this.f[t*4],i[t*4+1]=Math.round(this.f[t*4+1]*255),i[t*4+2]=Math.round(this.f[t*4+2]*255),i[t*4+3]=Math.round(this.f[t*4+3]*255);return{position:t,normal:n,uv:r,info:i,index:new Uint32Array(this.i),vertices:e,triangles:this.i.length/3}}};function Gr(e,t,n,r,i){let a=Math.max(1,Math.round(i.segs)),o=W(n),s=W(Lr(o,r));(!Number.isFinite(s[0])||Rr(Lr(o,r))<1e-4)&&(s=Vr(o));let c=W(Lr(s,o)),l=i.fold??0,u=-(i.droop??0)/a,d=(i.twist??0)/a,f=i.part??H.LEAF,p=i.trans??.5,m=i.len/a,h=i.centre?i.nBlend??.45:0,g=i.v0??0,_=i.v1??1,v=i.wave??0,y=t,b=Math.sin(t[0]*127.1+t[1]*311.7+t[2]*74.7+i.len*53.3)*43758.5453;e.tone=Math.floor((b-Math.floor(b))*32);let x=[];for(let t=0;t<=a;t++){let n=t/a,r=Math.max(.1,Math.min(1,hr(i.cell,g+(_-g)*n))),b=i.wid/2*r,S=i.flex0+(i.flex1-i.flex0)*n,C=i.ao0+(i.ao1-i.ao0)*n,w=g+(_-g)*n,T=v?Math.sin(n*17+i.len*40)*v*b:0,E=-l*b,D=U(U(y,s,b),c,E+T),O=U(U(y,s,-b),c,E-T),k=W(U(c,s,l*.9)),A=W(U(c,s,-l*.9)),j=c;if(h>0&&i.centre){let e=W(Pr(y,i.centre)),t=Fr(e,Ir(c,e)<0?-1:1);k=W(zr(k,t,h)),A=W(zr(A,t,h)),j=W(zr(j,t,h))}let[M,N]=mr(i.cell,.5+.5*r,w),[P,F]=mr(i.cell,.5-.5*r,w),I=[];if(I.push(e.vert(D,k,M,N,f,S,C,p)),!i.flat){let[t,n]=mr(i.cell,.5,w);I.push(e.vert(y,j,t,n,f,S,Math.min(1,C+.04),p))}if(I.push(e.vert(O,A,P,F,f,S,C,p)),x.push(I),t<a){y=U(y,o,m);let e=i.bendPow??0,n=e>0?(((t+1)/a)**+(e+1)-(t/a)**+(e+1))*a:1;o=W(Hr(o,s,u*n)),c=W(Hr(c,s,u*n)),d&&(s=W(Hr(s,o,d)),c=W(Lr(s,o)))}}for(let t=0;t<a;t++){let n=x[t],r=x[t+1];i.flat?(e.tri(n[0],r[0],r[1]),e.tri(n[0],r[1],n[1])):(e.tri(n[1],n[0],r[1]),e.tri(n[0],r[0],r[1]),e.tri(n[1],r[1],n[2]),e.tri(n[2],r[1],r[2]))}return y}function Kr(e,t,n){if(t.length<2)return;let r=n.part??H.STEM,i=n.cell??V.STEM,a=t.length,o=W(Pr(t[1],t[0])),s=Vr(o),c=[],l=0;for(let u=0;u<a;u++){let d=u===0?o:u===a-1?W(Pr(t[u],t[u-1])):W(Pr(t[u+1],t[u-1]));if(u>0){let e=Lr(o,d),n=Rr(e);n>1e-5&&(s=W(Hr(s,W(e),Math.asin(Math.min(1,n))))),o=d,l+=Rr(Pr(t[u],t[u-1]))}let f=W(Lr(d,s)),p=u/(a-1),m=n.r0+(n.r1-n.r0)*p,h=n.flex0+(n.flex1-n.flex0)*p,g=n.ao0+(n.ao1-n.ao0)*p,_=Math.min(1,l*2),v=[];if(n.sides>=3)for(let a=0;a<=n.sides;a++){let o=a/n.sides*Math.PI*2,c=Nr(Fr(s,Math.cos(o)),Fr(f,Math.sin(o))),[l,d]=mr(i,a/n.sides,_);v.push(e.vert(U(t[u],c,m),c,l,d,r,h,g,.08))}else{let n=W(Lr(d,[0,1,0])),a=Rr(n)<.1?f:n,o=W(Lr(a,d)),[s,c]=mr(i,0,_),[l,p]=mr(i,1,_);v.push(e.vert(U(t[u],a,m*1.6),o,s,c,r,h,g,.08)),v.push(e.vert(U(t[u],a,-m*1.6),o,l,p,r,h,g,.08))}c.push(v)}let u=n.sides>=3?n.sides:1;for(let t=0;t<a-1;t++){let n=c[t],r=c[t+1];for(let t=0;t<u;t++)e.tri(n[t],n[t+1],r[t+1]),e.tri(n[t],r[t+1],r[t])}}function qr(e,t,n,r){let i=[];for(let a=0;a<=r;a++){let o=a/r,s=Math.sin(Math.PI*o)*.5+o*.5;i.push(U(zr(e,t,o),n,s*o))}return i}function Jr(e,t,n,r,i,a){let o=W(n),s=Vr(o),c=Lr(o,s),l=a.part??H.PETAL,u=a.cup??0,d=a.dome??0,f=a.trans??.6,p=a.spin??0,[m,h]=mr(i,.5,.5),g=Math.sin(t[0]*91.3+t[1]*217.9+t[2]*51.1)*43758.5453;e.tone=Math.floor((g-Math.floor(g))*32);let _=e.vert(U(t,o,d*r),o,m,h,l,a.flex,a.ao,f),v=a.rings??2,y=(n,m,h)=>{let g=[];for(let _=0;_<a.segs;_++){let v=p+_/a.segs*Math.PI*2,y=Nr(Fr(s,Math.cos(v)),Fr(c,Math.sin(v))),b=U(U(t,y,r*m),o,h*r),x=W(U(o,y,-(u+d)*.8*m)),[S,C]=mr(i,.5+.5*m*Math.cos(v),.5+.5*m*Math.sin(v));g.push(e.vert(b,x,S,C,l,a.flex,a.ao*(.92+.08*n),f))}return g},b=v===2?y(0,.5,u*.25+d*.75):null,x=y(1,1,u),S=a.segs;if(b)for(let t=0;t<S;t++){let n=(t+1)%S;e.tri(_,b[t],b[n]),e.tri(b[t],x[t],x[n]),e.tri(b[t],x[n],b[n])}else for(let t=0;t<S;t++)e.tri(_,x[t],x[(t+1)%S])}function Yr(e,t,n,r,i,a,o){let s=W(n),c=Vr(s),l=Lr(s,c),u=o.part??H.CENTRE,[d,f]=mr(a,.5,.5),p=e.vert(U(t,s,i),s,d,f,u,o.flex,o.ao,.1),m=[];for(let n=0;n<o.sides;n++){let i=n/o.sides*Math.PI*2,d=Nr(Fr(c,Math.cos(i)),Fr(l,Math.sin(i))),[f,p]=mr(a,.5+.48*Math.cos(i),.5+.48*Math.sin(i));m.push(e.vert(U(t,d,r),W(U(d,s,.6)),f,p,u,o.flex,o.ao*.85,.1))}for(let t=0;t<o.sides;t++)e.tri(m[t],m[(t+1)%o.sides],p)}function Xr(e,t,n,r,i,a,o,s){let c=W(n),l=Vr(c),u=Lr(c,l),d=s.part??H.PETAL,f=s.flare??1.25,p=(s.rings??3)>=3?[[0,i],[.45,i+(a-i)*.55],[.85,a*.95],[1,a*f]]:[[0,i],[1,a*f]],m=[];for(let[n,i]of p){let a=[];for(let f=0;f<=s.sides;f++){let p=f/s.sides*Math.PI*2,m=Nr(Fr(l,Math.cos(p)),Fr(u,Math.sin(p))),[h,g]=mr(o,f/s.sides,n);a.push(e.vert(U(U(t,c,r*n),m,i),W(U(m,c,-.3)),h,g,d,s.flex,s.ao*(.75+.25*n),.65))}m.push(a)}for(let t=0;t<m.length-1;t++){let n=m[t],r=m[t+1];for(let t=0;t<s.sides;t++)e.tri(n[t],r[t+1],n[t+1]),e.tri(n[t],r[t],r[t+1])}}function Zr(e,t,n,r,i,a,o,s){let c=W(n),l=Vr(c),u=Lr(c,l),d=(1-s.open)*1.25+.12;for(let n=0;n<r;n++){let f=(s.spin??0)+n/r*Math.PI*2+n%2*.12,p=Nr(Fr(l,Math.cos(f)),Fr(u,Math.sin(f))),m=d+(n%2?-.08:.06),h=W(Nr(Fr(p,Math.cos(m)),Fr(c,Math.sin(m)))),g=W(Pr(Fr(c,.4),p));Gr(e,U(t,p,a*.12),h,g,{cell:o,len:i,wid:a,segs:s.segs,fold:s.flat?0:-.35,droop:-(s.curl??0),part:s.part??H.PETAL,flex0:s.flex,flex1:s.flex+.03,ao0:s.ao*.8,ao1:s.ao,trans:.7,flat:s.flat})}}function Qr(e,t,n,r,i,a,o){let s=W(Pr(n,t)),c=Rr(Pr(n,t)),l=Vr(s),u=Lr(s,l),d=o.part??H.PETAL;for(let n=0;n<i;n++){let f=(n+.5)/i,p=n*Mr*1+n%3*.4,m=Nr(Fr(l,Math.cos(p)),Fr(u,Math.sin(p))),h=1-f*.65,g=U(U(t,s,c*f),m,r*h*.4),_=W(U(m,s,o.up??.6)),v=o.size*(.55+.45*h),y=o.flex0+(o.flex1-o.flex0)*f;Gr(e,g,_,s,{cell:a,len:v,wid:v*.85,segs:1,flat:!0,part:d,flex0:y,flex1:y+.02,ao0:o.ao*(.75+.25*f),ao1:o.ao,trans:.6})}}function $r(e,t,n,r,i,a,o,s){let c=s.part??H.LEAF,l=s.tilt?W(s.tilt):[0,1,0];for(let u=0;u<a;u++){let d=o+u*Math.PI/a,f=W(Lr(l,[Math.cos(d),0,Math.sin(d)])),p=W(Lr(f,l)),m=[];for(let[a,o]of[[0,0],[1,0],[1,1],[0,1]]){let u=U(U(t,f,(a-.5)*n),l,o*r),d=p;if(s.centre){let e=W(Pr(u,s.centre));d=W(zr(Ir(p,e)<0?Fr(p,-1):p,e,.55))}let[h,g]=mr(i,a,o);m.push(e.vert(u,d,h,g,c,o?s.flex1:s.flex0,o?s.ao1:s.ao0,s.trans??.5))}e.quad(m[0],m[1],m[2],m[3])}}function ei(e,t,n,r,i,a){let o=a.part??H.PETAL,s=a.stretch??1;for(let c=0;c<r;c++){let l=(c+.5)/r,u=a.dome?1-l*.85:1-2*l,d=Math.sqrt(Math.max(0,1-u*u)),f=c*Mr,p=[Math.cos(f)*d,u,Math.sin(f)*d];Jr(e,[t[0]+p[0]*n,t[1]+p[1]*n*s,t[2]+p[2]*n],p,a.size,i,{segs:5,rings:1,part:o,flex:a.flex,ao:a.ao*(.7+.3*(u*.5+.5)),trans:.6,cup:.15,spin:f})}}function ti(e,t,n,r,i,a,o){let s=o.centre??[0,a,0];for(let c=0;c<n;c++){let l=(c+t()*.8)/n,u=Math.asin(Math.min(1,l*.98)),d=c*Mr+t()*.6,f=1-(o.inner??.35)*t()*t(),p=Math.cos(u),m=Math.sin(u),h=[Math.cos(d)*p*r*f,a+m*i*f,Math.sin(d)*p*r*f],g=W([Math.cos(d)*(.5+p),.35+m*.8+t()*.3,Math.sin(d)*(.5+p)]),_=U(h,g,-o.len*.45),v=.8+t()*.4,y=(h[1]-a)/Math.max(.001,i);Gr(e,_,g,[0,1,0],{cell:o.cell,len:o.len*v,wid:o.wid*v,segs:o.segs,fold:o.fold,droop:o.droop*(.6+t()*.8),twist:(t()-.5)*.8,flex0:o.flex*(.4+.5*y),flex1:o.flex*(.6+.5*y),ao0:.35+.4*f*(.4+.6*y),ao1:.55+.45*f*(.5+.5*y),trans:o.trans??.5,centre:s,nBlend:.5,flat:o.flat})}}function ni(e,t,n,r){let i=r.centre??[0,.15,0];for(let a=0;a<n;a++){let o=n>1?a/(n-1):.5,s=a*Mr*1+t()*.5;r.fan!==null&&r.fan!==void 0&&(s=r.fan+(t()<.5?0:Math.PI)+(t()-.5)*.3);let c=r.elevHi+(r.elevLo-r.elevHi)*o**.8+(t()-.5)*.25,l=.75+.45*t()*(.6+.4*o),u=r.crownR*t(),d=[Math.cos(s+1.7)*u,0,Math.sin(s+1.7)*u],f=Br(s,c),p=d;if(r.petiole>0){let t=r.petiole*l*r.reach,n=U(d,Br(s,Math.min(1.45,c+.35)),t);Kr(e,[d,U(zr(d,n,.5),[0,1,0],t*.06),n],{r0:r.stemR??.008,r1:(r.stemR??.008)*.7,sides:r.stemSides,flex0:.02,flex1:r.flex*.5,ao0:.3,ao1:.6}),p=n}let m=Math.max(0,Math.min(1,p[1]/Math.max(.05,r.len)));Gr(e,p,f,[0,1,0],{cell:r.cell,len:r.len*l*r.reach,wid:r.wid*l,segs:r.segs,fold:r.fold,droop:r.droop*(.7+.6*t())*(.6+.6*o),twist:(r.twist??.3)*(t()-.5),part:r.part,flex0:r.petiole>0?r.flex*.5:.02,flex1:r.flex,ao0:.3+.2*m,ao1:.65+.3*o,trans:r.trans??.5,centre:i,nBlend:.35,flat:r.flat,bendPow:r.bendPow})}}function ri(e,t,n,r,i){if(r<=0||n.length<2)return;let a=t()*Math.PI*2;for(let o=0;o<r;o++){let s=i.from+(i.to-i.from)*(r>1?o/(r-1):.5),c=s*(n.length-1),l=Math.min(n.length-2,Math.floor(c)),u=zr(n[l],n[l+1],c-l),d=W(Pr(n[l+1],n[l]));a+=i.opposite?Math.PI/2:Mr*1.4;let f=i.opposite?2:1;for(let n=0;n<f;n++){let r=a+n*Math.PI,o=W(U([Math.cos(r),0,Math.sin(r)],d,i.up??.55)),c=(1-s*.55)*(.85+.3*t()),l=i.flex0+(i.flex1-i.flex0)*s;Gr(e,u,o,d,{cell:i.cell,len:i.len*c,wid:i.wid*c,segs:i.segs,fold:i.fold,droop:i.droop*(.7+.6*t()),twist:(t()-.5)*.6,flex0:l,flex1:l+.12,ao0:.45+.35*s,ao1:.6+.4*s,trans:i.trans??.5,centre:i.centre,nBlend:.3,flat:i.flat})}}}function ii(e,t,n,r){let i=r.at??[0,0,0];for(let a=0;a<n;a++){let n=t(),o=a*Mr+t()*.8;r.fan!==null&&r.fan!==void 0&&(o=r.fan+(a%2?Math.PI:0)+(t()-.5)*.35);let s=r.elevHi+(r.elevLo-r.elevHi)*n,c=r.crownR*Math.sqrt(t()),l=[i[0]+Math.cos(o+2.2)*c,i[1],i[2]+Math.sin(o+2.2)*c],u=.65+.5*t(),d=Br(o,s),f=W([-Math.sin(o)*.3,1,Math.cos(o)*.3]);Gr(e,l,d,r.fan!==null&&r.fan!==void 0?[Math.cos(r.fan+Math.PI/2),0,Math.sin(r.fan+Math.PI/2)]:f,{cell:r.cell,len:r.len*u,wid:r.wid*(.7+.5*t()),segs:r.segs,fold:r.fold??.25,droop:r.droop*(.5+.9*n)*(.7+.5*t()),twist:(t()-.5)*1.2,flex0:0,flex1:r.flex,ao0:.25,ao1:.75+.25*n,trans:r.trans??.55,flat:r.flat,part:r.part,centre:[0,.05,0],nBlend:.2})}}function ai(e,t,n,r,i,a,o,s){let c=[0,a+i*.5,0];for(let l=0;l<n;l++){let n;if(s.column){let e=t()*Math.PI*2,o=r*Math.sqrt(t())*.8;n=[Math.cos(e)*o,a+i*t(),Math.sin(e)*o]}else{let e=t()*2-1,o=t()*Math.PI*2,s=Math.cbrt(t())*.85,c=Math.sqrt(1-e*e);n=[Math.cos(o)*c*r*s,a+(e*.5+.5)*i*s,Math.sin(o)*c*r*s]}let l=t()*Math.PI*2,u=(t()-.5)*1.2,d=W(Hr([0,1,0],[Math.cos(l),0,Math.sin(l)],u)),f=W(Lr(d,[-Math.sin(l),0,Math.cos(l)])),p=s.size*(.75+.5*t()),m=Math.max(0,Math.min(1,(n[1]-a)/Math.max(.001,i))),h=[];for(let[t,r]of[[0,0],[1,0],[1,1],[0,1]]){let i=U(U(n,f,(t-.5)*p),d,(r-.5)*p),a=W(Pr(i,c)),[l,u]=mr(o,t,r);h.push(e.vert(i,a,l,u,s.part??H.LEAF,s.flex*(.4+.6*m),s.ao0+(s.ao1-s.ao0)*m,.45))}e.quad(h[0],h[1],h[2],h[3])}}function oi(e,t,n,r,i,a,o,s){let c=s.part??H.PETAL;for(let l=0;l<a;l++){let u=((l+.5)/a)**.8,d=l*Mr+t()*.4,f=r*(1-u)**.75*(.55+.45*t());Jr(e,[n[0]+Math.cos(d)*f,n[1]+u*i,n[2]+Math.sin(d)*f],W([f/Math.max(.001,r)*Math.cos(d),.6+u,f/Math.max(.001,r)*Math.sin(d)]),s.size*(.8+.4*t()),o,{segs:5,rings:1,part:c,flex:s.flex,ao:s.ao*(.72+.28*u),trans:.6,cup:.15,spin:d})}}var si={0:{lod:0,n:1,seg:3,blade:4,flat:!1,sides:3,size:1},1:{lod:1,n:.4,seg:2,blade:2,flat:!0,sides:0,size:1.32}},ci={[V.LANCE]:.32,[V.OVATE]:.58,[V.HEART]:.85,[V.LOBED]:.95,[V.PALMATE]:.95,[V.FROND]:.42,[V.BLADE]:.07,[V.FINE]:.6,[V.NEEDLE]:.45,[V.FLESHY]:.45,[V.ROUND]:1,[V.HOSTA]:.78,[V.PINNATE]:.8,[V.LETTUCE]:.95,[V.SPINY]:.55,[V.SMALL]:.7,[V.CHARD]:.62},li={[V.LANCE]:.11,[V.OVATE]:.1,[V.HEART]:.11,[V.LOBED]:.075,[V.PALMATE]:.13,[V.FINE]:.1,[V.ROUND]:.1,[V.SPINY]:.16,[V.SMALL]:.05,[V.FLESHY]:.06,[V.PINNATE]:.14,[V.NEEDLE]:.05},ui=(e,t,n,r)=>Math.max(n,Math.min(r,e.u(li[t]??.1)))*e.q.size;function di(e,t,n,r,i,a,o,s){let c=Math.PI*(t*t+t*n),l=r/e.q.size*(r/e.q.size)*mi(i)*.55;return Math.round(Math.max(o,Math.min(s,a*c/Math.max(1e-4,l))))}var fi=new Set([V.HEART,V.LOBED,V.PALMATE,V.ROUND,V.HOSTA,V.CHARD]),pi={[V.HEART]:V.OVATE,[V.LOBED]:V.LOBED,[V.PALMATE]:V.PALMATE,[V.ROUND]:V.OVATE,[V.HOSTA]:V.LANCE,[V.LETTUCE]:V.OVATE,[V.CHARD]:V.OVATE,[V.FLESHY]:V.FLESHY},mi=e=>ci[e]??.5,G=(e,t=.25)=>e.q.flat?0:t,hi={daisy:.06,cone:.09,cup:.06,goblet:.07,crocus:.04,iris:.09,bell:.035,nodding:.025,trumpet:.06,foxglove:.045,spike:.12,umbel:.09,pincushion:.035,globe:.055,allium:.12,dome:.13,spray:.14,rose:.12,pompom:.065,blossom:.03,plume:.25,fruit:.05,none:0};function gi(e,t=1){let n=hi[e.f.bloom]*e.f.flowerK*t/e.f.spreadM;return Math.max(.035,Math.min(.55,n))}function _i(e,t,n,r,i,a){let{m:o,q:s}=e,c=s.lod,l=.95;if(e.st===`seed`)switch(t){case`daisy`:case`cone`:case`pompom`:Yr(o,U(n,r,-i*.05),r,i*(t===`cone`?.24:.17),i*(t===`cone`?.3:.14),V.SEEDHEAD,{sides:c?4:6,part:H.SEED,flex:a,ao:l});return;case`dome`:c?$r(o,U(n,[0,1,0],-i*.35),i*.7,i*.8,V.SPRAY,2,n[0]*7,{part:H.SEED,flex0:a,flex1:a,ao0:l,ao1:l,trans:.2}):oi(o,e.rb,U(n,[0,1,0],-i*.45),i*.4,i*.95,e.n(22*e.headK),V.SEEDHEAD,{flex:a,ao:l,size:i*.08,part:H.SEED});return;case`umbel`:case`pincushion`:Jr(o,n,r,i*.42,V.SEEDHEAD,{segs:c?5:7,rings:1,dome:.35,part:H.SEED,flex:a,ao:l,trans:.2});return;case`globe`:case`allium`:c?$r(o,U(n,[0,1,0],-i*.45),i*.9,i*.9,V.SEEDHEAD,2,n[0]*7,{part:H.SEED,flex0:a,flex1:a,ao0:l,ao1:l,trans:.2}):ei(o,n,i*.42,e.n(26),V.SEEDHEAD,{flex:a,ao:l,size:i*.12,part:H.SEED});return;case`spray`:case`plume`:$r(o,U(n,[0,1,0],-i*.3),i*.8,i*.7,V.SPRAY,2,n[2]*9,{part:H.SEED,flex0:a,flex1:a+.05,ao0:l,ao1:l,trans:.3});return;case`spike`:case`foxglove`:return;case`rose`:case`blossom`:return;default:Yr(o,U(n,r,-i*.25),r,i*.12,i*.32,V.POD,{sides:c?3:5,part:H.SEED,flex:a,ao:l});return}switch(t){case`daisy`:Jr(o,n,r,i/2,V.DAISY,{segs:c?6:10,rings:c?1:2,cup:.12,flex:a,ao:l,trans:.7}),c||Yr(o,U(n,r,-.002),r,i*.11,i*.07,V.CONE,{sides:6,flex:a,ao:l});return;case`cone`:Jr(o,U(n,r,-i*.04),r,i/2,V.DAISY,{segs:c?6:10,rings:c?1:2,cup:-.45,flex:a,ao:l,trans:.7}),Yr(o,U(n,r,-i*.06),r,i*.15,i*.2,V.CONE,{sides:c?4:7,flex:a,ao:l});return;case`cup`:c?Jr(o,n,r,i/2,V.STAR,{segs:6,rings:1,cup:.45,flex:a,ao:l}):Zr(o,n,r,5,i*.55,i*.48,V.PETAL_ROUND,{open:.62,curl:.15,segs:2,flex:a,ao:l});return;case`goblet`:Zr(o,n,r,c?3:6,i*.62,i*(c?.6:.44),V.PETAL,{open:.06,curl:.3,segs:c?1:3,flex:a,ao:l,flat:!!c});return;case`crocus`:Zr(o,n,r,c?3:6,i*.7,i*(c?.5:.36),V.PETAL,{open:.22,curl:.12,segs:c?1:2,flex:a,ao:l,flat:!!c});return;case`iris`:Zr(o,n,r,3,i*.55,i*.4,V.PETAL,{open:.95,curl:-1.1,segs:c?1:3,flex:a,ao:l,flat:!!c}),c||Zr(o,U(n,r,i*.05),r,3,i*.45,i*.3,V.PETAL,{open:.05,curl:.55,segs:2,flex:a,ao:l,spin:Math.PI/3});return;case`bell`:Xr(o,n,r,i*.85,i*.12,i*.38,V.BELL,{sides:c?4:6,rings:c?2:3,flex:a,ao:l});return;case`nodding`:{let e=W(Nr(r,[0,-1.6,0]));c?Xr(o,n,e,i*.8,i*.1,i*.35,V.BELL,{sides:4,rings:2,flex:a,ao:l}):(Zr(o,n,e,3,i*.75,i*.38,V.PETAL,{open:.25,curl:-.25,segs:2,flex:a,ao:l}),Xr(o,U(n,e,i*.1),e,i*.45,i*.08,i*.18,V.BELL,{sides:5,rings:2,flex:a,ao:l}));return}case`trumpet`:{let e=W(Nr(r,[0,-.35,0]));Zr(o,n,e,c?3:6,i*.42,i*.32,V.PETAL,{open:.92,curl:-.1,segs:1,flex:a,ao:l,flat:!0}),Xr(o,n,e,i*.42,i*.13,i*.16,V.TRUMPET,{sides:c?4:7,rings:c?2:3,flex:a,ao:l,part:H.CENTRE,flare:1.35});return}case`umbel`:Jr(o,n,r,i/2,V.FLORETS,{segs:c?6:9,rings:c?1:2,dome:.2,flex:a,ao:l,trans:.55});return;case`pincushion`:Jr(o,n,r,i*.55,V.STAR,{segs:c?5:8,rings:1,cup:.35,flex:a,ao:l,trans:.6}),c||Jr(o,U(n,r,i*.03),r,i*.3,V.FLORETS,{segs:6,rings:1,dome:.45,flex:a,ao:l});return;case`globe`:case`allium`:c?$r(o,U(n,[0,1,0],-i*.5),i,i,V.GLOBE,3,n[0]*5+n[2]*3,{part:H.PETAL,flex0:a,flex1:a,ao0:l*.85,ao1:l,trans:.55}):ei(o,n,i*.42,e.n((t===`allium`?64:40)*e.headK),V.STAR,{flex:a,ao:l,size:i*(t===`allium`?.13:.12)*(e.headK<1?1.25:1)});return;case`dome`:c?$r(o,U(n,[0,1,0],-i*.3),i,i*.9,V.GLOBE,2,n[0]*7+n[2]*3,{part:H.PETAL,flex0:a,flex1:a,ao0:l*.85,ao1:l,trans:.55}):oi(o,e.rb,U(n,[0,1,0],-i*.45),i*.5,i*1.05,e.n(46*e.headK),V.STAR,{flex:a,ao:l,size:i*.13*(e.headK<1?1.25:1)});return;case`spray`:$r(o,U(n,[0,1,0],-i*.35),i,i*.75,V.SPRAY,c?2:3,n[0]*11+n[2]*5,{part:H.PETAL,flex0:a,flex1:a+.05,ao0:l*.85,ao1:l,trans:.6});return;case`rose`:c?Jr(o,n,r,i*.42,V.POMPOM,{segs:7,rings:1,dome:.5,flex:a,ao:l}):(Zr(o,U(n,r,-i*.08),r,7,i*.48,i*.42,V.PETAL_ROUND,{open:.72,curl:.2,segs:2,flex:a,ao:l}),Zr(o,U(n,r,-i*.02),r,6,i*.36,i*.36,V.PETAL_ROUND,{open:.35,curl:.35,segs:2,flex:a,ao:l,spin:.5}),Jr(o,U(n,r,i*.12),r,i*.22,V.POMPOM,{segs:7,rings:1,dome:.6,flex:a,ao:l}));return;case`pompom`:Jr(o,n,r,i/2,V.POMPOM,{segs:c?6:10,rings:c?1:2,dome:.4,flex:a,ao:l}),c||Jr(o,U(n,r,-i*.06),r,i*.52,V.STAR,{segs:8,rings:1,cup:-.2,flex:a,ao:l});return;case`blossom`:Jr(o,n,r,i/2,V.STAR,{segs:5,rings:1,cup:.22,flex:a,ao:l,spin:n[0]*13});return;case`fruit`:vi(o,n,i*.5,c?1:2,V.FRUIT,H.FRUIT,a);return;case`spike`:case`foxglove`:case`plume`:case`none`:return}}function vi(e,t,n,r,i,a,o){let s=r>=2?4:2,c=r>=2?7:4,l=[];for(let r=0;r<=s;r++){let u=r/s*Math.PI,d=[];for(let r=0;r<=c;r++){let s=r/c*Math.PI*2,l=[Math.sin(u)*Math.cos(s),Math.cos(u),Math.sin(u)*Math.sin(s)],f=[.5+.45*Math.sin(u)*Math.cos(s),.5+.45*Math.sin(u)*Math.sin(s)],p=mr(i,f[0],f[1]);d.push(e.vert(U(t,l,n),l,p[0],p[1],a,o,.7+.3*(l[1]*.5+.5),.1))}l.push(d)}for(let t=0;t<s;t++)for(let n=0;n<c;n++){let r=l[t][n],i=l[t][n+1],a=l[t+1][n+1],o=l[t+1][n];t>0&&e.tri(r,a,i),t<s-1&&e.tri(r,o,a)}}function yi(e,t){let n=Math.max(0,Math.min(.9999,t))*(e.length-1),r=Math.floor(n);return{p:zr(e[r],e[r+1],n-r),d:W(Pr(e[r+1],e[r]))}}function bi(e,t,n,r={}){if(e.st!==`bloom`&&e.st!==`seed`)return;let i=e.f.bloom,a=t[t.length-1],o=yi(t,.999),s=gi(e),{rb:c,q:l}=e;if(i===`spike`||i===`foxglove`||i===`plume`){let o=r.spikeFrom??.62,u=yi(t,o),d=e.st===`seed`;if(i===`plume`){let r=Math.max(.05,(1-o)*xi(t));Gr(e.m,u.p,u.d,[Math.cos(a[0]*9),.2,Math.sin(a[2]*9)],{cell:V.PLUME,len:r,wid:Math.min(r*.5,s*.5),segs:l.lod?2:3,droop:.35+c()*.4,part:d?H.SEED:H.PETAL,flex0:n*.75,flex1:n,ao0:.8,ao1:1,trans:.65,flat:!0});return}if(l.lod){let r=xi(t)*(1-o);$r(e.m,u.p,Math.max(s*.35,r*.28),r,V.SPIKE,2,c()*3,{part:d?H.SEED:H.PETAL,flex0:n*.7,flex1:n,ao0:.8,ao1:1,trans:.55,tilt:u.d})}else if(i===`foxglove`){let r=e.n(d?10:14);for(let i=0;i<r;i++){let a=o+(1-o)*(i/r)*.92,l=yi(t,a),u=i*2.1+c()*.5,f=[Math.cos(u),-.7,Math.sin(u)],p=1-(a-o)/(1-o)*.45;d?Yr(e.m,l.p,W(Nr(f,[0,1.6,0])),s*.12,s*.35,V.POD,{sides:4,part:H.SEED,flex:n*a,ao:.9}):Xr(e.m,U(l.p,[f[0],0,f[2]],s*.08),W(f),s*.95*p,s*.16*p,s*.36*p,V.BELL,{sides:5,rings:3,flex:n*a,ao:.9,flare:1.15})}}else{let r=xi(t)*(1-o),i=e.n(Math.round(Math.min(46,10+r/Math.max(.004,e.u(.006)))));Qr(e.m,u.p,a,Math.max(e.u(.007),s*.18),Math.round(i*1.3),d?V.SEEDHEAD:V.FLORET,{flex0:n*.75,flex1:n,ao:.92,size:Math.max(e.u(.009),s*.21),part:d?H.SEED:H.PETAL})}return}if(i===`bell`||i===`nodding`){let a=r.bellsFrom??.7,o=e.n(i===`bell`?5:3);for(let r=0;r<o;r++){let u=a+(1-a)*(o>1?r/(o-1):1),d=yi(t,u),f=r*2.4+c()*.8,p=[Math.cos(f),i===`bell`?.35:-.2,Math.sin(f)],m=U(d.p,W(p),s*.35);l.sides>=3&&Kr(e.m,[d.p,m],{r0:e.u(.001),r1:e.u(8e-4),sides:3,flex0:n*u,flex1:n*u+.05,ao0:.8,ao1:.9}),_i(e,i,m,W(p),s*(.8+.25*c()),n*u+.05)}return}_i(e,i,a,W(Nr(o.d,[0,.4,0])),s*(.9+.2*c()),n);let u=r.laterals??0;for(let r=0;r<u;r++){let r=yi(t,.7+.1*c()),a=c()*Math.PI*2,o=W([Math.cos(a),.9,Math.sin(a)]),u=xi(t)*(.16+.1*c()),d=U(r.p,o,u);Kr(e.m,[r.p,zr(r.p,d,.5),d],{r0:e.u(.0018),r1:e.u(.0012),sides:l.sides,flex0:n*.7,flex1:n,ao0:.7,ao1:.9}),_i(e,i,d,W(Nr(o,[0,.8,0])),s*(.75+.2*c()),n)}}function xi(e){let t=0;for(let n=1;n<e.length;n++)t+=Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1],e[n][2]-e[n-1][2]);return t}function Si(e,t,n,r,i=.04,a=.0035,o){let s=qr([Math.cos(t)*i*e.rf(),0,Math.sin(t)*i*e.rf()],[Math.cos(t)*n,r,Math.sin(t)*n],[Math.cos(t)*n*.25,0,Math.sin(t)*n*.25],o??(e.q.lod?2:4));return Kr(e.m,s,{r0:e.u(a),r1:e.u(a*.6),sides:e.q.sides,flex0:0,flex1:.9,ao0:.3,ao1:.95}),s}var Ci={daisy:2,cone:1,blossom:3,pompom:1,umbel:1,pincushion:2,cup:1,globe:0,dome:0,rose:0,spray:1};function wi(e){let{m:t,rf:n,H:r,q:i,f:a}=e,o=r<.8,s=o?r*.82:Math.min(r*.58,Math.max(.45,r*.42)),c=a.leafCell,l=fi.has(c),u=ui(e,c,.13,.34),d=[0,s*.42,0];ni(t,n,e.n(16),{cell:c,len:u,wid:u*mi(c),segs:i.seg,fold:G(e),droop:.85,flat:i.flat,elevLo:.25,elevHi:1.05,petiole:l?s*.5:0,stemSides:i.sides,reach:1.2,flex:.35,crownR:.08,centre:d,stemR:e.u(.002)});let f=pi[c]??c;ti(t,n,e.n(di(e,.54,s,u,f,1.5,34,130)),.54,s,0,{cell:f,len:u,wid:u*mi(f),segs:i.seg,fold:G(e),droop:.55,flex:.45,flat:i.flat,centre:d,inner:.6});let p=e.n(o?12:13),m=o?3:a.bloom===`daisy`||a.bloom===`cone`||a.bloom===`umbel`||a.bloom===`pincushion`?5:11;for(let c=0;c<p;c++){let l=Si(e,c*Mr+n()*.6,.06+.28*Math.sqrt(n()),o?s*.8+(r-s*.8)*(.55+.45*n()):r*(.8+.2*n()),.08,.0024);ri(t,n,l,e.n(m),{cell:f,len:u*.78,wid:u*.78*mi(f),segs:Math.max(1,i.seg-1),fold:G(e),droop:.55,flat:i.flat,from:.08,to:o?.6:.9,flex0:.2,flex1:.85,centre:d,up:.4}),bi(e,l,.95,{laterals:e.q.lod?Math.min(1,Ci[a.bloom]??0):Ci[a.bloom]??0,spikeFrom:.68})}}function Ti(e){let{m:t,rf:n,H:r,q:i,f:a}=e,o=a.leafCell,s=fi.has(o),c=Math.min(.55,r*.3),l=ui(e,o,.16,.4)*1.2,u=[0,c*.4,0];ni(t,n,e.n(18),{cell:o,len:l,wid:l*mi(o),segs:i.seg,fold:G(e),droop:.75,flat:i.flat,elevLo:.2,elevHi:.95,petiole:s?c*.55:0,stemSides:i.sides,reach:1.05,flex:.3,crownR:.07,centre:u,stemR:e.u(.0025)});let d=pi[o]??o;ti(t,n,e.n(16),.45,c,0,{cell:d,len:l*.7,wid:l*.7*mi(d),segs:i.seg,fold:G(e),droop:.55,flex:.4,flat:i.flat,centre:u,inner:.5});let f=e.n(r>=2.8?5:r>=1.9?8:11);for(let o=0;o<f;o++){let s=Si(e,o*Mr+n()*.5,.04+.2*n()*(r>=2.8?.6:1.2),r*(.74+.26*n()),.07,r>=2.8?.004:.0028,i.lod?3:5);if(ri(t,n,s,e.n(9),{cell:d,len:l*.62,wid:l*.62*mi(d),segs:Math.max(1,i.seg-1),fold:G(e),droop:.45,flat:i.flat,from:.06,to:.52,flex0:.1,flex1:.6,up:.65}),bi(e,s,1,{spikeFrom:.5,bellsFrom:.45,laterals:0}),a.bloom!==`spike`&&a.bloom!==`foxglove`&&a.bloom!==`bell`&&a.bloom!==`nodding`&&e.st!==`leaf`)for(let t=0;t<e.n(3);t++){let n=yi(s,.55+.12*t),r=t*2.3+e.rb();_i(e,a.bloom,U(n.p,[Math.cos(r),0,Math.sin(r)],.03),W([Math.cos(r),.6,Math.sin(r)]),gi(e)*.85,.7+.3*t)}}}function Ei(e){let{m:t,rf:n,H:r,q:i,f:a}=e,o=a.leafCell===V.FINE?V.FINE:V.LANCE,s=.24*i.size,c=Math.min(.4,r*.25);ni(t,n,e.n(14),{cell:o,len:s,wid:s*mi(o),segs:i.seg,fold:G(e),droop:.7,flat:i.flat,elevLo:.2,elevHi:.9,petiole:0,stemSides:i.sides,reach:1,flex:.3,crownR:.06}),ti(t,n,e.n(12),.4,c,0,{cell:o,len:s*.8,wid:s*.8*mi(o),segs:i.seg,fold:G(e),droop:.5,flex:.4,flat:i.flat,inner:.5});let l=e.n(10);for(let o=0;o<l;o++){let c=o*Mr+n()*.5,l=Si(e,c,.05+.16*n(),r*(.6+.12*n()),.06,.002,i.lod?2:3);ri(t,n,l,e.n(4),{cell:V.LANCE,len:s*.7,wid:s*.7*.3,segs:1,fold:0,droop:.3,flat:!0,from:.12,to:.6,flex0:.1,flex1:.6,opposite:!0});let u=l[l.length-1],d=e.n(4);for(let o=0;o<d;o++){let s=c+o/d*Math.PI*2+n(),l=.06+.16*n(),f=[u[0]+Math.cos(s)*l,r*(.86+.14*n()),u[2]+Math.sin(s)*l],p=[u,zr(u,f,.5),f];if(Kr(t,p,{r0:e.u(.0014),r1:e.u(.001),sides:i.sides,flex0:.6,flex1:1,ao0:.8,ao1:1}),e.st===`bloom`||e.st===`seed`){let t=a.bloom===`spray`?`umbel`:a.bloom,n=gi(e,a.bloom===`spray`?.3:.8);if(t===`spike`?bi(e,p,1,{spikeFrom:.3}):_i(e,t,f,[0,1,0],n,1),t===`blossom`&&!i.lod)for(let r=0;r<3;r++)_i(e,t,zr(u,f,.45+.15*r),W([Math.cos(s+r),.6,Math.sin(s+r)]),n*.9,.9)}}}}function Di(e){let{m:t,rf:n,H:r,q:i,f:a}=e,o=a.leafCell,s=Math.min(r*.92,.42),c=ui(e,o,.12,o===V.SMALL?.26:.22),l=[0,s*.2,0];if(ti(t,n,e.n(di(e,.56,s,c,o,1.7,50,150)),.56,s,0,{cell:o,len:c,wid:c*mi(o),segs:i.seg,fold:G(e,.15),droop:.45,flex:.35,flat:i.flat,centre:l,inner:.5}),ni(t,n,e.n(16),{cell:o,len:c*1.1,wid:c*1.1*mi(o),segs:i.seg,fold:G(e,.15),droop:.4,flat:i.flat,elevLo:-.02,elevHi:.4,petiole:fi.has(o)?.12:0,stemSides:0,reach:1.4,flex:.25,crownR:.14,centre:l}),e.st!==`bloom`&&e.st!==`seed`)return;if(a.bloom===`spray`){for(let t=0;t<e.n(9);t++){let n=t*Mr+e.rb(),r=.36*Math.sqrt(e.rb());_i(e,`spray`,[Math.cos(n)*r,s*(.8+.25*e.rb()),Math.sin(n)*r],[0,1,0],gi(e)*1.2,.6)}return}let u=e.n(a.bloom===`blossom`?26:14);for(let n=0;n<u;n++){let r=Br(n*Mr*1.3+e.rb(),1.45-Math.sqrt((n+.5)/u)*1.05),o=[r[0]*.48,s*.15+r[1]*s*.95,r[2]*.48],c=U(o,W(Nr(r,[0,1.2,0])),e.u(.03));i.sides>=3&&Kr(t,[o,c],{r0:e.u(.0012),r1:e.u(.001),sides:3,flex0:.4,flex1:.6,ao0:.6,ao1:.9}),a.bloom===`spike`||a.bloom===`foxglove`?bi(e,[o,c,U(c,[0,1,0],e.u(.06))],.7,{spikeFrom:.3}):_i(e,a.bloom,c,W(Nr(r,[0,1.4,0])),gi(e)*(.85+.3*e.rb()),.6)}}function Oi(e){let{m:t,rf:n,H:r,q:i,f:a}=e,o=a.leafCell,s=Math.min(r*.62,.5),c=.32*i.size;if(ni(t,n,e.n(28),{cell:o,len:c,wid:c*Math.max(.82,mi(o)),segs:i.lod?2:4,fold:G(e,-.12),droop:.6,flat:i.flat,elevLo:.05,elevHi:.62,petiole:s*.55,stemSides:i.sides,reach:1,flex:.3,crownR:.06,centre:[0,s*.3,0],stemR:e.u(.004),twist:.4}),e.st===`leaf`||a.bloom===`none`)return;let l=e.n(5);for(let t=0;t<l;t++){let i=Si(e,t*Mr+n(),.05+.15*n(),r*(.85+.15*n()),.04,.0035);if(a.bloom===`daisy`||a.bloom===`cone`)for(let t=0;t<e.n(5);t++){let n=yi(i,.72+t/5*.28),r=t*2.4,o=U(n.p,[Math.cos(r),.6,Math.sin(r)],.05);_i(e,a.bloom,o,[0,1,0],gi(e),1)}else bi(e,i,1,{spikeFrom:.6,bellsFrom:.55,laterals:1})}}function ki(e){let{m:t,rf:n,H:r,q:i}=e,a=Math.min(.85,r*.95)*(i.lod?1.08:1);ni(t,n,e.n(i.lod?36:26),{cell:e.f.leafCell===V.BLADE?V.BLADE:V.FROND,len:a,wid:a*.32,segs:i.lod?3:7,fold:G(e,.1),droop:1.9,flat:i.flat,elevLo:.95,elevHi:1.48,petiole:0,stemSides:0,reach:1,flex:.65,crownR:.06,centre:[0,r*.3,0],trans:.55,twist:.7,bendPow:1.6})}function Ai(e){let{m:t,rf:n,H:r,q:i,f:a}=e,o=a.bloom!==`none`,s=r*(o?.72:1.25);if(ii(t,n,e.n(i.lod?160:140),{cell:V.BLADE,len:s,wid:e.u(.011)*(i.lod?1.6:1),segs:i.blade,elevLo:o?.55:.35,elevHi:1.45,droop:o?1.2:1.6,crownR:.12,flex:.85,flat:i.flat,fold:.3,trans:.55}),e.st!==`bloom`&&e.st!==`seed`)return;let c=e.n(18);for(let t=0;t<c;t++)bi(e,Si(e,t*Mr+n(),.06+.24*n(),r*(.82+.2*n()),.08,.0016,i.lod?2:3),1,{spikeFrom:.62})}var ji={goblet:.035,trumpet:.014,nodding:.007,crocus:.0035,allium:.02,spike:.005,cup:.02,globe:.012};function Mi(e){let{m:t,rf:n,rb:r,H:i,q:a,f:o}=e,s=o.bloom,c=e.u(ji[s]??.012),l=o.leafCell!==V.BLADE,u=e.n(s===`crocus`||s===`spike`?6:s===`nodding`?4:3)+ +(o.size===0),d=i*(s===`crocus`?.9:s===`allium`?.45:.6);if(l?ni(t,n,e.n(8),{cell:V.LOBED,len:.3,wid:.3,segs:a.seg,fold:G(e),droop:.5,flat:a.flat,elevLo:.1,elevHi:.7,petiole:i*.35,stemSides:a.sides,reach:1,flex:.3,crownR:.1,stemR:e.u(.0015)}):ii(t,n,u,{cell:V.BLADE,len:d,wid:Math.min(.35,c),segs:a.lod?2:3,elevLo:s===`allium`?.25:.85,elevHi:1.4,droop:s===`goblet`?.9:.7,crownR:.12,flex:.6,flat:a.flat,fold:-.25,trans:.5}),e.st!==`bloom`&&e.st!==`seed`)return;let f=o.size===0?s===`allium`?1:e.n(3):1;for(let n=0;n<f;n++){let o=n*2.4+r()*1.2,c=f>1?.12+.12*r():.03+.05*r();if(s===`crocus`){let n=[Math.cos(o)*c,i*(.42+.12*r()),Math.sin(o)*c];Kr(t,[[n[0]*.5,0,n[2]*.5],n],{r0:e.u(.002),r1:e.u(.0025),sides:a.sides,part:H.PETAL,cell:V.PETAL,flex0:0,flex1:.5,ao0:.4,ao1:.9}),_i(e,`crocus`,n,[0,1,0],gi(e),.5);continue}let l=Si(e,o,c,i*(.86+.14*r()),.03,s===`allium`?.003:.0025),u=l[l.length-1];if(s===`spike`)bi(e,l,1,{spikeFrom:.5});else if(s===`nodding`||s===`trumpet`||s===`bell`){let n=U(u,[Math.cos(o),0,Math.sin(o)],gi(e)*.25);Kr(t,[u,n],{r0:e.u(.0015),r1:e.u(.001),sides:a.sides,flex0:1,flex1:1,ao0:.9,ao1:.9}),_i(e,s,n,W([Math.cos(o),s===`trumpet`?.3:-.5,Math.sin(o)]),gi(e),1)}else _i(e,s,u,[0,1,0],gi(e),1)}}function Ni(e){let{m:t,rf:n,H:r,q:i,f:a}=e,o=.3*i.size;if(ni(t,n,e.n(i.lod?40:26),{cell:a.leafCell===V.FLESHY?V.FLESHY:a.leafCell,len:o,wid:o*.5,segs:i.lod?1:2,fold:G(e,-.4),droop:-.35,flat:i.flat,elevLo:.15,elevHi:1.35,petiole:0,stemSides:0,reach:1,flex:.1,crownR:.03,centre:[0,.05,0],trans:.3,twist:.1}),e.st===`bloom`||e.st===`seed`){let i=Si(e,n()*6,.05,Math.max(r,.4),0,.004);ri(t,n,i,e.n(4),{cell:V.FLESHY,len:.08,wid:.04,segs:1,fold:0,droop:0,flat:!0,from:.1,to:.7,flex0:.2,flex1:.6}),_i(e,a.bloom===`spray`||a.bloom===`umbel`?`umbel`:a.bloom,i[i.length-1],[0,1,0],gi(e),.8)}}function Pi(e){let{m:t,rf:n,rb:r,H:i,q:a,f:o}=e,s=o.leafCell,c=i*.78,l=ui(e,s,.12,.26),u=[0,c*.3,0];if(ti(t,n,e.n(di(e,.5,c,l,s,1.6,40,130)),.5,c,0,{cell:s,len:l,wid:l*mi(s),segs:a.seg,fold:G(e),droop:.5,flex:.4,flat:a.flat,centre:u,inner:.5}),e.st!==`bloom`&&e.st!==`seed`)return;let d=e.n(o.bloom===`spike`?9:18);for(let n=0;n<d;n++){let s=Br(n*Mr+r(),1.5-Math.sqrt((n+.5)/d)*.95),l=[s[0]*.46,s[1]*c*.98,s[2]*.46],u=U(l,W(Nr(s,[0,1.5,0])),i*.12+e.u(.02));Kr(t,[l,u],{r0:e.u(.0016),r1:e.u(.0012),sides:a.sides,flex0:.4,flex1:.7,ao0:.6,ao1:.9}),o.bloom===`spike`?bi(e,[l,u,U(u,[0,1,0],i*.25)],.8,{spikeFrom:.4}):_i(e,o.bloom,u,W(Nr(s,[0,1.2,0])),gi(e)*(.85+.3*r()),.7)}}function Fi(e){let{m:t,rf:n,q:r}=e;ni(t,n,e.n(r.lod?26:24),{cell:V.LETTUCE,len:.34*r.size,wid:.36*r.size,segs:r.lod?2:3,fold:G(e,-.45),droop:.55,flat:r.flat,elevLo:.35,elevHi:1.4,petiole:0,stemSides:0,reach:1.1,flex:.15,crownR:.03,centre:[0,.14,0],trans:.45,twist:.3})}function Ii(e){let{m:t,rf:n,q:r,H:i}=e;ni(t,n,e.n(10),{cell:V.CHARD,len:.42*r.size,wid:.26*r.size,segs:r.lod?2:3,fold:G(e,.12),droop:.5,flat:r.flat,elevLo:.85,elevHi:1.35,petiole:i*.35,stemSides:r.sides,reach:1,flex:.3,crownR:.03,stemR:e.u(.006),twist:.4})}function Li(e){let{m:t,rf:n,q:r,H:i}=e;ii(t,n,e.n(r.lod?12:8),{cell:V.BLADE,len:i*.85,wid:e.u(.02),segs:r.lod?2:3,elevLo:1.15,elevHi:1.5,droop:.55,crownR:.02,flex:.5,flat:r.flat,fold:-.45,fan:n()*Math.PI})}function Ri(e){let{m:t,rf:n,q:r,H:i}=e,a=.26*r.size;ni(t,n,e.n(18),{cell:V.FINE,len:a,wid:a*.75,segs:r.seg,fold:G(e,-.2),droop:.5,flat:r.flat,elevLo:.3,elevHi:1.2,petiole:i*.35,stemSides:r.sides?3:0,reach:1,flex:.35,crownR:.03,stemR:e.u(.0018)}),ti(t,n,e.n(8),.3,i*.8,0,{cell:V.FINE,len:a*.8,wid:a*.6,segs:r.seg,fold:0,droop:.4,flex:.4,flat:r.flat})}function zi(e){let{m:t,rf:n,q:r}=e;ni(t,n,e.n(9),{cell:V.CHARD,len:.42,wid:.4,segs:r.lod?2:3,fold:G(e,-.35),droop:.25,flat:r.flat,elevLo:.15,elevHi:.7,petiole:.08,stemSides:0,reach:1,flex:.15,crownR:.03}),vi(t,[0,.22,0],.2,r.lod?1:2,V.CHARD,H.LEAF,.05);for(let n=0;n<e.n(6);n++){let i=n*Mr;Gr(t,[Math.cos(i)*.12,.08,Math.sin(i)*.12],Br(i,1.3),[Math.cos(i),0,Math.sin(i)],{cell:V.CHARD,len:.34,wid:.3,segs:r.lod?2:3,droop:-1.4,fold:G(e,-.3),flex0:.05,flex1:.1,ao0:.5,ao1:.85,flat:r.flat})}}function Bi(e){let{m:t,rf:n,rb:r,H:i,q:a}=e;Kr(t,[[.03,0,.03],[.03,i*1.03,.03]],{r0:e.u(.007),r1:e.u(.006),sides:a.sides?4:0,part:H.CANE,cell:V.CANE,flex0:0,flex1:.05,ao0:.5,ao1:1});let o=[],s=a.lod?4:8;for(let e=0;e<=s;e++){let t=e/s,r=t*5+n()*.3;o.push([.03+Math.cos(r)*.05,i*.95*t,.03+Math.sin(r)*.05])}Kr(t,o,{r0:e.u(.008),r1:e.u(.004),sides:a.sides,flex0:0,flex1:.5,ao0:.4,ao1:.9});for(let r=0;r<e.n(6);r++){let i=yi(o,.15+.13*r),s=r*2.3+n(),c=U(i.p,[Math.cos(s),.5,Math.sin(s)],.22),l=[i.p,zr(i.p,c,.5),c];Kr(t,l,{r0:e.u(.004),r1:e.u(.0025),sides:a.sides,flex0:.3,flex1:.6,ao0:.5,ao1:.8}),ri(t,n,l,e.n(6),{cell:V.PINNATE,len:.36*a.size,wid:.3*a.size,segs:a.seg,fold:G(e,.15),droop:.9,flat:a.flat,from:.2,to:1,flex0:.4,flex1:.7,up:.2})}if(ri(t,n,o,e.n(30),{cell:V.PINNATE,len:.4*a.size,wid:.32*a.size,segs:a.seg,fold:G(e,.2),droop:1,flat:a.flat,from:.06,to:.95,flex0:.15,flex1:.6,up:.15}),!(e.st===`seed`||e.st===`bare`))for(let n=0;n<e.n(5);n++){let i=yi(o,.25+.14*n),s=n*2.1+r(),c=U(i.p,[Math.cos(s),-.3,Math.sin(s)],.09);Kr(t,[i.p,c],{r0:e.u(.002),r1:e.u(.0015),sides:a.sides,flex0:.3,flex1:.4,ao0:.6,ao1:.8});let l=a.lod?2:4;for(let t=0;t<l;t++)_i(e,`fruit`,U(c,[Math.cos(s+t*1.7),-.6-t*.3,Math.sin(s+t*1.7)],gi(e)*.55),[0,1,0],gi(e)*(.8+.3*r()),.4)}}function Vi(e){let{m:t,rf:n,rb:r,H:i,q:a}=e,o=i>=2,s=[];if(o){Kr(t,[[0,0,0],[0,i*1.02,0]],{r0:e.u(.008),r1:e.u(.007),sides:a.sides?4:0,part:H.CANE,cell:V.CANE,flex0:0,flex1:.05,ao0:.5,ao1:1});let r=a.lod?5:10;for(let e=0;e<=r;e++){let t=e/r,n=t*14;s.push([Math.cos(n)*.025,i*.97*t,Math.sin(n)*.025])}Kr(t,s,{r0:e.u(.003),r1:e.u(.002),sides:a.sides,flex0:0,flex1:.4,ao0:.4,ao1:.9}),ri(t,n,s,e.n(18),{cell:V.OVATE,len:.3*a.size,wid:.2*a.size,segs:a.seg,fold:G(e),droop:.7,flat:a.flat,from:.05,to:.97,flex0:.1,flex1:.55,up:.1})}else ti(t,n,e.n(30),.45,i*.85,0,{cell:V.OVATE,len:.26*a.size,wid:.17*a.size,segs:a.seg,fold:G(e),droop:.55,flex:.35,flat:a.flat}),s.push([0,0,0],[0,i*.5,0],[.05,i*.85,0]);if(e.st!==`leaf`)for(let n=0;n<e.n(8);n++){let n=yi(s,.25+.65*r()),i=r()*6.28,a=U(n.p,[Math.cos(i),0,Math.sin(i)],o?.06:.3);e.st===`bloom`?_i(e,`blossom`,a,W([Math.cos(i),.5,Math.sin(i)]),gi(e),.5):Gr(t,a,[0,-1,0],[Math.cos(i),0,Math.sin(i)],{cell:V.POD,len:e.u(.12),wid:e.u(.014),segs:1,flat:!0,part:H.LEAF,flex0:.5,flex1:.55,ao0:.8,ao1:.9,trans:.2})}}function Hi(e){let{m:t,rf:n,rb:r,H:i,q:a,f:o}=e;if(o.leafCell===V.ROUND){let i=e.n(a.lod?12:9);for(let e=0;e<i;e++){let r=e*Mr+n(),o=.42*Math.sqrt((e+.5)/i);Jr(t,[Math.cos(r)*o,.004+e*6e-4,Math.sin(r)*o],[0,1,0],.11+.07*n(),V.ROUND,{segs:a.lod?6:10,rings:1,part:H.LEAF,flex:.05,ao:.85,trans:.2,spin:n()*6.28,cup:.03})}if(e.st===`bloom`)for(let n=0;n<e.n(2);n++){let i=n*2.6+r(),o=[Math.cos(i)*.2,.02,Math.sin(i)*.2],s=Math.max(.12,gi(e,1.6));Zr(t,o,[0,1,0],a.lod?5:10,s*.5,s*.24,V.PETAL,{open:.62,curl:.1,segs:a.lod?1:2,flex:.05,ao:.95,flat:!!a.lod}),a.lod||Zr(t,U(o,[0,1,0],.01),[0,1,0],8,s*.38,s*.2,V.PETAL,{open:.2,curl:.25,segs:2,flex:.05,ao:.95,spin:.4})}return}if(ii(t,n,e.n(a.lod?40:26),{cell:V.BLADE,len:i*.9,wid:e.u(.01),segs:a.blade,elevLo:1,elevHi:1.5,droop:.5,crownR:.15,flex:.6,flat:a.flat}),e.st===`bloom`||e.st===`seed`)for(let t=0;t<e.n(4);t++)bi(e,Si(e,t*Mr,.08,i*(.9+.1*r()),.1,.003),1,{spikeFrom:.7})}function Ui(e){let{m:t,rf:n,rb:r,H:i,q:a,f:o}=e,s=o.size===2?3:2;for(let r=0;r<s;r++){let o=r*2.2+n(),s=[Math.cos(o)*.14*r,0,Math.sin(o)*.14*r];ii(t,n,e.n(a.lod?14:9),{cell:V.BLADE,len:i*.78,wid:e.u(.022),segs:a.lod?2:3,elevLo:1.12,elevHi:1.5,droop:.35,crownR:.02,flex:.45,flat:a.flat,fold:.3,fan:o+Math.PI/2,at:s})}if(!(e.st!==`bloom`&&e.st!==`seed`))for(let n=0;n<e.n(3);n++){let s=n*Mr+r(),c=Si(e,s,.06+.1*r(),i*(.9+.12*r()),.06,.004);if(o.bloom===`spike`){let n=c[c.length-1],r=[c[c.length-2],n,U(n,[Math.cos(s),-.2,Math.sin(s)],i*.2)];Kr(t,r,{r0:e.u(.002),r1:e.u(.0015),sides:a.sides,flex0:.9,flex1:1,ao0:.9,ao1:1}),bi(e,r,1,{spikeFrom:.1})}else bi(e,c,1,{bellsFrom:.75,laterals:+(o.bloom===`iris`)})}}function Wi(e){let{m:t,rf:n,H:r,q:i,f:a}=e,o=qr([0,0,0],[.04,r*.68,.02],[.03,0,0],i.lod?2:4);Kr(t,o,{r0:e.u(.09)*.5,r1:e.u(.06)*.5,sides:i.sides?6:0,part:H.WOOD,cell:V.WOOD,flex0:0,flex1:.1,ao0:.4,ao1:.8});let s=o[o.length-1],c=a.leafCell===V.BLADE?V.BLADE:V.FROND,l=e.n(c===V.BLADE?40:15);for(let r=0;r<l;r++){let a=r*Mr+n()*.4,o=1.3-r/l*1.6,u=(c===V.BLADE?.42:.6)*(.8+.3*n());Gr(t,s,Br(a,o),[0,1,0],{cell:c,len:u,wid:c===V.BLADE?e.u(.03):u*.42,segs:i.lod?2:5,fold:G(e,.2),droop:1.1,flat:i.flat,flex0:.15,flex1:.7,ao0:.5,ao1:.95,centre:s,nBlend:.3,trans:.5})}}function Gi(e){let{m:t,rf:n,H:r,q:i}=e,a=e.n(11);for(let o=0;o<a;o++){let a=o*Mr+n(),s=.05+.22*n(),c=qr([Math.cos(a)*.12*n(),0,Math.sin(a)*.12*n()],[Math.cos(a)*s,r*(.75+.25*n()),Math.sin(a)*s],[Math.cos(a)*.1,0,Math.sin(a)*.1],i.lod?3:6);Kr(t,c,{r0:e.u(.012),r1:e.u(.006),sides:i.sides,part:H.STEM,cell:V.CANE,flex0:0,flex1:.8,ao0:.4,ao1:1}),ri(t,n,c,e.n(16),{cell:V.LANCE,len:.14*i.size,wid:.035*i.size,segs:i.lod?1:2,fold:G(e,.15),droop:.6,flat:i.flat,from:.35,to:1,flex0:.4,flex1:1,up:.05,trans:.55})}}function Ki(e){let{m:t,rf:n,rb:r,H:i,q:a,f:o}=e,s=e.n(7),c=e.u(.075)*a.size;e.st!==`bare`&&ai(t,n,e.n(a.lod?40:70),.34,i*.92,0,V.CL_BROAD,{size:.26,flex:.6,ao0:.3,ao1:.7,column:!0});for(let l=0;l<s;l++){let s=[],l=a.lod?5:12,u=n()*Math.PI*2,d=i*(.7+.3*n()),f=(n()<.5?-1:1)*(2+3*n()),p=.12+.25*n();for(let e=0;e<=l;e++){let t=e/l,n=u+t*f,r=p*(.4+.6*Math.sin(Math.PI*Math.min(1,t*1.1+.1)));s.push([Math.cos(n)*r,d*t,Math.sin(n)*r])}if(Kr(t,s,{r0:e.u(o.woody?.004:.0025),r1:e.u(.0015),sides:a.sides,part:o.woody?H.WOOD:H.STEM,cell:o.woody?V.WOOD:V.STEM,flex0:0,flex1:.6,ao0:.4,ao1:.9}),e.st!==`bare`){ri(t,n,s,e.n(26),{cell:o.leafCell,len:c,wid:c*mi(o.leafCell),segs:Math.min(2,a.seg),fold:G(e),droop:.7,flat:a.flat,from:.05,to:1,flex0:.2,flex1:.8,up:.2,centre:[0,d*.5,0]});for(let r=0;r<e.n(5);r++){let r=yi(s,.15+.8*n()),i=W([r.p[0]+(n()-.5)*.3,.3,r.p[2]+(n()-.5)*.3]),l=U(r.p,i,.12+.12*n()),u=[r.p,zr(r.p,l,.5),l];Kr(t,u,{r0:e.u(.0015),r1:e.u(.001),sides:a.sides,flex0:.4,flex1:.8,ao0:.6,ao1:.9}),ri(t,n,u,e.n(6),{cell:o.leafCell,len:c,wid:c*mi(o.leafCell),segs:Math.min(2,a.seg),fold:G(e),droop:.7,flat:a.flat,from:.1,to:1,flex0:.5,flex1:.9,up:.25})}if(e.st===`bloom`||e.st===`seed`)for(let t=0;t<e.n(6);t++){let t=yi(s,.3+.7*r()),n=r()*6.28,i=U(t.p,[Math.cos(n),.1,Math.sin(n)],.06),a=o.bloom;a===`spike`?bi(e,[i,U(i,[0,-1,0],.2)],.8,{spikeFrom:0}):_i(e,a,i,W([Math.cos(n),.3,Math.sin(n)]),gi(e),.7)}}}}function qi(e){let{m:t,rf:n,H:r,q:i,f:a}=e,o=e.n(9),s=a.leafCell===V.NEEDLE?V.NEEDLE:a.leafCell===V.LANCE?V.LANCE:(a.leafCell,V.SMALL,V.SMALL),c=a.bloom===`spike`?r*.6:r*.9;for(let r=0;r<o;r++){let a=r*Mr+n(),o=.18+.25*n(),l=qr([Math.cos(a)*.03,0,Math.sin(a)*.03],[Math.cos(a)*o,c*(.7+.3*n()),Math.sin(a)*o],[Math.cos(a)*.08,0,Math.sin(a)*.08],i.lod?2:3);Kr(t,l,{r0:e.u(.004),r1:e.u(.002),sides:i.sides,part:H.WOOD,cell:V.WOOD,flex0:0,flex1:.4,ao0:.3,ao1:.8}),e.st!==`bare`&&ri(t,n,l,e.n(8),{cell:s,len:.16*i.size,wid:.16*i.size*mi(s),segs:i.lod?1:2,fold:G(e),droop:.3,flat:i.flat,from:.25,to:1,flex0:.2,flex1:.5,up:.5})}if(!(e.st!==`bloom`&&e.st!==`seed`)){if(a.bloom===`spike`){for(let t=0;t<e.n(12);t++)bi(e,Si(e,t*Mr+e.rb(),.12+.28*e.rb(),r*(.85+.15*e.rb()),.05,.0015,2),.8,{spikeFrom:.72});return}for(let t=0;t<e.n(10);t++){let n=Br(t*Mr+e.rb(),.6+.8*e.rb());_i(e,a.bloom,[n[0]*.42,c*(.5+.5*n[1]),n[2]*.42],W(Nr(n,[0,1,0])),gi(e),.5)}}}var Ji={clump:wi,spire:Ti,airy:Ei,mat:Di,bold:Oi,fern:ki,grass:Ai,bulb:Mi,succulent:Ni,bedding:Pi,lettuce:Fi,chard:Ii,leek:Li,parsley:Ri,cabbage:zi,tomato:Bi,bean:Vi,aquatic:Hi,sword:Ui,palm:Wi,bamboo:Gi,climber:Ki,shrublet:qi},Yi={[V.BLADE]:V.CL_GRASS,[V.FROND]:V.CL_FROND,[V.SMALL]:V.CL_SMALL,[V.NEEDLE]:V.CL_SMALL,[V.FINE]:V.CL_FINE,[V.LANCE]:V.CL_FINE},Xi={daisy:V.DAISY_CARD,cone:V.DAISY_CARD,pompom:V.DAISY_CARD,spike:V.SPIKE,foxglove:V.BELLS_CARD,plume:V.PLUME,globe:V.GLOBE,allium:V.GLOBE,dome:V.GLOBE,rose:V.CUP_CARD,umbel:V.UMBEL_SIDE,pincushion:V.UMBEL_SIDE,bell:V.BELLS_CARD,nodding:V.BELLS_CARD,trumpet:V.CUP_CARD,cup:V.CUP_CARD,goblet:V.CUP_CARD,crocus:V.CUP_CARD,iris:V.CUP_CARD,spray:V.SPRAY,blossom:V.SPRAY,fruit:V.GLOBE};function Zi(e){let{m:t,rf:n,H:r,f:i}=e,a=i.habit,o=a===`mat`||a===`aquatic`||a===`succulent`||a===`lettuce`||a===`cabbage`,s=a===`grass`||a===`sword`||a===`leek`||a===`bulb`,c=Yi[i.leafCell]??(s?V.CL_GRASS:V.CL_BROAD),l=n()*Math.PI,u=o?Math.min(r,.4):a===`spire`||a===`bold`?Math.min(r*.55,.6):a===`grass`||a===`fern`||a===`palm`||a===`bamboo`||a===`climber`||a===`tomato`?r:Math.min(r,Math.max(.45,r*.62)),d=[0,u*.4,0];a!==`aquatic`&&$r(t,[0,0,0],1.02,u*1.05,c,o?1:2,l,{flex0:0,flex1:.5,ao0:.45,ao1:1,centre:d});let f=o?u*.55:u*.62;if(Qi(t,[0,f,0],a===`aquatic`?.9:.86,a===`aquatic`?V.ROUND:c,l+.7,H.LEAF,.3,.9),(e.st===`bloom`||e.st===`seed`)&&i.bloom!==`none`){let n=Xi[i.bloom]??V.SPRAY,s=e.st===`seed`?H.SEED:i.bloom===`fruit`?H.FRUIT:H.PETAL;o||a===`bedding`?Qi(t,[0,f+.02,0],.8,V.SPRAY,l+1.9,s,.5,1):$r(t,[0,u*.55,0],.85,Math.max(.1,r-u*.55),n,2,l+.4,{part:s,flex0:.5,flex1:1,ao0:.85,ao1:1,trans:.55})}}function Qi(e,t,n,r,i,a,o,s){let c=[Math.cos(i),0,Math.sin(i)],l=[-Math.sin(i),0,Math.cos(i)],u=[];for(let[i,d]of[[0,0],[1,0],[1,1],[0,1]]){let f=U(U(t,c,(i-.5)*n),l,(d-.5)*n),[p,m]=mr(r,i,d);u.push(e.vert(f,[0,1,0],p,m,a,o,s,.4))}e.quad(u[0],u[3],u[2],u[1])}var $i={0:3,1:2,2:1};function ea(e,t,n,r,i={}){let a=new Wr,o=Ar(`${e.key}|v${r}`),s=n===2?null:si[n],c=s?{...s,n:s.n*(i.light?.6:1)}:{...si[1],lod:2},l={m:a,f:e,st:t,q:c,H:e.aspect,rf:jr(o),rb:jr(o^2654435769),headK:e.habit===`climber`||e.habit===`airy`?.42:e.habit===`mat`||e.habit===`bedding`||e.habit===`shrublet`?.55:1,u:t=>t/e.spreadM,n:e=>Math.max(1,Math.round(e*c.n))};return n===2?Zi(l):Ji[e.habit](l),a.build()}var ta=e=>Math.round(Math.sqrt(Math.max(0,Math.min(1,e)))*255),na=e=>Math.round(Math.max(0,Math.min(1,e))*255),ra=e=>`rgb(${ta(e.l)},${na(e.g??0)},${na(e.r??.6)})`,ia=e=>{let t=na(e.h??.5);return`rgb(${t},${t},${t})`},aa=class{col;alp;hgt;px;hpx;constructor(e){let t=e=>{let t=document.createElement(`canvas`);t.width=t.height=e;let n=t.getContext(`2d`,{willReadFrequently:!0});if(!n)throw Error(`herb atlas: no 2d canvas`);return n};this.col=t(e),this.alp=t(e),this.hgt=t(Math.round(e*dr/ur)),this.px=e,this.hpx=this.hgt.canvas.width,this.hgt.fillStyle=`rgb(128,128,128)`,this.hgt.fillRect(0,0,this.hpx,this.hpx)}cell(e,t){let n=e%8,r=Math.floor(e/8),i=(e,i)=>{let a=i/8,o=6/ur*i;e.setTransform(1,0,0,1,0,0),e===this.col&&(e.fillStyle=ra(t),e.fillRect(n*a,r*a,a,a)),e.setTransform(a-2*o,0,0,a-2*o,n*a+o,r*a+o),e.lineCap=`round`,e.lineJoin=`round`};i(this.col,this.px),i(this.alp,this.px),i(this.hgt,this.hpx)}style(e,t,n){if(`l`in t)return n(t);let r;r=`lin`in t?e.createLinearGradient(t.lin[0],t.lin[1],t.lin[2],t.lin[3]):e.createRadialGradient(t.rad[0],t.rad[1],t.rad[2],t.rad[3],t.rad[4],t.rad[5]);for(let[e,i]of t.stops)r.addColorStop(e,n(i));return r}hasH(e){return`l`in e?e.h!==void 0:e.stops.some(e=>e[1].h!==void 0)}fill(e,t,n={}){this.col.fillStyle=this.style(this.col,t,ra),this.col.fill(e),n.alpha!==!1&&(this.alp.fillStyle=`#fff`,this.alp.fill(e)),n.height!==!1&&this.hasH(t)&&(this.hgt.fillStyle=this.style(this.hgt,t,ia),this.hgt.fill(e))}stroke(e,t,n,r={}){this.col.lineWidth=t,this.col.strokeStyle=this.style(this.col,n,ra),this.col.stroke(e),r.alpha&&(this.alp.lineWidth=t,this.alp.strokeStyle=`#fff`,this.alp.stroke(e)),r.height!==!1&&this.hasH(n)&&(this.hgt.lineWidth=t,this.hgt.strokeStyle=this.style(this.hgt,n,ia),this.hgt.stroke(e))}flush(){for(let e of[this.col,this.alp,this.hgt])e.save(),e.setTransform(1,0,0,1,0,0),e.getImageData(0,0,1,1),e.restore()}clipped(e,t){for(let t of[this.col,this.hgt])t.save(),t.clip(e);t();for(let e of[this.col,this.hgt])e.restore()}};function oa(e,t=48,n=.5){let r=new Path2D;r.moveTo(n,0);for(let i=1;i<=t;i++){let a=i/t;r.lineTo(n+e(a),a)}for(let i=t;i>=0;i--){let a=i/t;r.lineTo(n-e(a),a)}return r.closePath(),r}var sa=(e,t,n)=>r=>{let i=r*t%1;return e(r)*(1-n*(1-Math.abs(2*i-1)))};function ca(e,t,n,r=96,i=0,a=Math.PI*2){let o=new Path2D;for(let s=0;s<=r;s++){let c=i+(a-i)*s/r,l=n(c),u=e+Math.cos(c)*l,d=t+Math.sin(c)*l;s===0?o.moveTo(u,d):o.lineTo(u,d)}return o.closePath(),o}function la(e){let t=new Path2D;return e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t}function ua(e,t,n,r,i,a){let o=new Path2D;return o.moveTo(e,t),o.quadraticCurveTo(n,r,i,a),o}function K(e,t,n,r,i=0){let a=new Path2D;return a.ellipse(e,t,Math.max(1e-4,n),Math.max(1e-4,r),i,0,Math.PI*2),a}function da(e,t,n,r,i,a=e=>Math.sin(Math.PI*e**.8)){let o=new Path2D,s=Math.cos(n),c=Math.sin(n),l=(n,i)=>[e+s*r*n-c*i,t+c*r*n+s*i];o.moveTo(...l(0,0));for(let e=1;e<=16;e++)o.lineTo(...l(e/16,i*a(e/16)));for(let e=16;e>=0;e--)o.lineTo(...l(e/16,-i*a(e/16)));return o.closePath(),o}var fa={l:.62,g:0,r:.62,h:.5};function pa(e,t,n,r,i={}){let a=i.l??.62,o=i.rough??.62;e.fill(n,{lin:[0,0,0,1],stops:[[0,{l:a*.8,r:o,h:.48}],[.45,{l:a*1.04,r:o,h:.5}],[1,{l:a*.95,r:o,h:.5}]]}),e.clipped(n,()=>{let s=Math.round((i.mottle??1)*40);for(let n=0;n<s;n++){let n=t(),r=t(),i=.03+t()*.08;e.fill(K(n,r,i,i*(.6+t()*.8),t()*3),{l:a*(.93+t()*.14),r:o,h:.47+t()*.06},{alpha:!1})}e.stroke(n,.025,{l:a*.82,r:o},{height:!1});let c=i.mid??.016;c>0&&e.stroke(la([[.5,-.02],[.5,.96]]),c,{l:Math.min(1,a*1.28),g:.85,r:o,h:.72});let l=i.veins??7;for(let t=0;t<l;t++){let n=.08+.82*(t+.5)/l,s=i.veinUp??.14;for(let t of[-1,1]){let l=r(Math.min(1,n+s))*.92,u=i.parallel?ua(.5,n*.3,.5+t*l*1.1,n*.55+.2,.5+t*l*.35,Math.min(.99,n+.35)):ua(.5,n,.5+t*l*.45,n+s*.35,.5+t*l,Math.min(.99,n+s));e.stroke(u,c*.45,{l:Math.min(1,a*1.15),g:.55,r:o,h:.62})}}if(i.glossy)for(let n=0;n<70;n++)e.fill(K(t(),t(),.02,.02),{l:a*1.08,r:o*.8,h:.58},{alpha:!1})})}var ma={lance:e=>.46*Math.sin(Math.PI*e**.85)**1.1,ovate:e=>.48*Math.sin(Math.PI*e**.68)**.9,blade:e=>.47*(e<.82?1-e*.12:Math.max(0,(1-e)/.18)*.9),spoon:e=>.46*Math.sin(Math.PI*e**1.25)**.75,lettuce:e=>.49*Math.sin(Math.PI*Math.min(1,e**1.6*.92+.05))**.45},ha={[V.LANCE]:(e,t)=>{let n=sa(ma.lance,22,.08);pa(e,t,oa(n),n,{veins:9,veinUp:.12})},[V.OVATE]:(e,t)=>{let n=sa(ma.ovate,26,.05);pa(e,t,oa(n),n,{veins:7,veinUp:.16})},[V.HEART]:(e,t)=>{let n=new Path2D;n.moveTo(.5,.16),n.bezierCurveTo(.38,.02,.06,0,.03,.28),n.bezierCurveTo(0,.55,.3,.8,.5,1),n.bezierCurveTo(.7,.8,1,.55,.97,.28),n.bezierCurveTo(.94,0,.62,.02,.5,.16),n.closePath(),pa(e,t,n,e=>e<.3?.47:.47*Math.sin(Math.PI/2*((1-e)/.7))+.02,{veins:5,veinUp:.22,parallel:!0})},[V.LOBED]:(e,t)=>{let n=ca(.5,.52,e=>{let t=e-Math.PI/2,n=Math.abs(Math.cos(7*(e+Math.PI/2)/2)),r=Math.abs(Math.sin(t/2))<.08?.35:1;return .47*(.6+.4*n**.5)*r*(1-.06*Math.abs(Math.sin(e*23)))});e.fill(n,{rad:[.5,.15,.02,.5,.5,.5],stops:[[0,{l:.5,r:.65,h:.5}],[1,{l:.66,r:.65,h:.5}]]}),e.clipped(n,()=>{for(let n=0;n<30;n++)e.fill(K(t(),t(),.06,.04,t()*3),{l:.58+t()*.12,r:.65,h:.5},{alpha:!1});for(let t=0;t<7;t++){let n=-Math.PI/2+Math.PI+((t+.5)/7-.5)*Math.PI*1.75;e.stroke(la([[.5,.06],[.5+Math.cos(n)*.45,.52+Math.sin(n)*.45]]),.012,{l:.78,g:.8,r:.65,h:.7})}e.stroke(n,.02,{l:.52},{height:!1})})},[V.PALMATE]:(e,t)=>{let n=new Path2D,r=[];for(let e=0;e<7;e++){let t=da(.5,.04,Math.PI/2+((e+.5)/7-.5)*2.6,.92-Math.abs(e-6/2)*.09,.085,e=>Math.sin(Math.PI*e**.75)**.8*(1-.15*(e*14%1>.5)*e));r.push(t),n.addPath(t)}e.fill(n,{rad:[.5,.04,.02,.5,.04,.9],stops:[[0,{l:.48,r:.55,h:.5}],[1,{l:.64,r:.55,h:.5}]]}),e.clipped(n,()=>{for(let t=0;t<7;t++){let n=Math.PI/2+((t+.5)/7-.5)*2.6,r=.92-Math.abs(t-6/2)*.09;e.stroke(la([[.5,.04],[.5+Math.cos(n)*r*.95,.04+Math.sin(n)*r*.95]]),.012,{l:.8,g:.8,h:.72})}for(let n=0;n<25;n++)e.fill(K(t(),t(),.05,.03,t()*3),{l:.56+t()*.12,r:.55,h:.5},{alpha:!1})})},[V.FROND]:(e,t)=>{let n=new Path2D;for(let e=0;e<17;e++){let t=.1+.86*e/17,r=.46*Math.sin(Math.PI*Math.min(1,.08+t*.92))**.75;for(let e of[-1,1]){let i=e<0?Math.PI-.32:.32,a=t+(e>0?.026:0);n.addPath(da(.5,a,i,r,.021,e=>Math.sin(Math.PI*e**.55)**.55*(.5+.5*Math.abs(Math.sin(e*Math.PI*8)))))}}e.fill(n,{lin:[0,0,0,1],stops:[[0,{l:.5,r:.7,h:.5}],[.5,{l:.64,r:.7,h:.5}],[1,{l:.7,r:.7,h:.5}]]}),e.clipped(n,()=>{for(let n=0;n<30;n++)e.fill(K(t(),t(),.04,.04),{l:.58+t()*.1,r:.7,h:.5},{alpha:!1})}),e.stroke(la([[.5,0],[.5,.99]]),.02,{l:.55,g:.7,r:.7,h:.7},{alpha:!0})},[V.BLADE]:(e,t)=>{let n=oa(ma.blade);e.fill(n,{lin:[0,0,0,1],stops:[[0,{l:.52,r:.55,h:.5}],[.4,{l:.66,r:.55,h:.5}],[1,{l:.6,r:.55,h:.5}]]}),e.clipped(n,()=>{for(let n=0;n<7;n++){let r=.12+n/6*.76;e.stroke(la([[r,0],[.5+(r-.5)*.3,1]]),.025,{l:.6+t()*.12,g:.2,r:.55,h:n===3?.42:.56})}for(let n=0;n<25;n++)e.fill(K(t(),t(),.08,.02),{l:.58+t()*.1,r:.55},{alpha:!1})})},[V.FINE]:(e,t)=>{let n=new Path2D;n.addPath(la([[.5,0],[.5,.98]]));let r=[];for(let e=0;e<9;e++){let t=.08+.84*e/9,i=.44*Math.sin(Math.PI*Math.min(1,.15+t*.85));for(let e of[-1,1]){let a=t+(e>0?.045:0),o=.5+e*i,s=Math.min(.99,a+i*.45);n.addPath(ua(.5,a,.5+e*i*.5,a+.02,o,s));for(let t=1;t<=2;t++){let o=t/3,s=.5+e*i*o,c=a+i*.45*o*o;n.addPath(la([[s,c],[s+e*.04,c+.07]])),r.push([s+e*.04,c+.07])}r.push([o,s])}}e.stroke(n,.02,{l:.6,r:.65,h:.6},{alpha:!0});for(let[n,i]of r)e.fill(K(n,i,.018,.028,t()),{l:.62+t()*.12,r:.65,h:.55})},[V.PINNATE]:(e,t)=>{let n=new Path2D,r=e=>Math.sin(Math.PI*Math.min(1,e**.7*.97+.02))**.8*(1-.18*(e*9%1>.5)*e);for(let e=0;e<3;e++){let t=.12+e*.24,i=.36-e*.03;for(let e of[-1,1])n.addPath(da(.5,t,e<0?Math.PI-.55:.55,i,.1,r))}n.addPath(da(.5,.7,Math.PI/2,.3,.11,r)),e.fill(n,{lin:[0,0,0,1],stops:[[0,{l:.55,r:.62,h:.5}],[1,{l:.66,r:.62,h:.5}]]}),e.clipped(n,()=>{for(let n=0;n<30;n++)e.fill(K(t(),t(),.04,.03,t()*3),{l:.58+t()*.1,r:.62,h:.5},{alpha:!1})}),e.stroke(la([[.5,0],[.5,.95]]),.022,{l:.62,g:.6,r:.65,h:.68},{alpha:!0})},[V.NEEDLE]:(e,t)=>{let n=new Path2D;for(let e=0;e<26;e++){let t=.05+.9*e/26,r=e%2?1:-1,i=.32*(1-t*.4);n.addPath(la([[.5,t],[.5+r*i*.85,t+i*.6]]))}e.stroke(n,.03,{l:.58,r:.6,h:.6},{alpha:!0}),e.stroke(la([[.5,0],[.5,1]]),.035,{l:.5,g:.5,r:.7,h:.65},{alpha:!0})},[V.FLESHY]:(e,t)=>{let n=oa(ma.spoon);e.fill(n,{lin:[.04,0,.96,0],stops:[[0,{l:.8,g:.45,r:.38,h:.45}],[.5,{l:.58,g:0,r:.4,h:.6}],[1,{l:.8,g:.45,r:.38,h:.45}]]}),e.clipped(n,()=>{e.fill(K(.5,.95,.1,.12),{l:.5,g:.6,r:.4},{alpha:!1});for(let n=0;n<20;n++)e.fill(K(t(),t(),.05,.05),{l:.62+t()*.1,g:.1,r:.4},{alpha:!1})})},[V.ROUND]:(e,t)=>{let n=ca(.5,.5,e=>{let t=Math.atan2(Math.sin(e+Math.PI/2),Math.cos(e+Math.PI/2)),n=Math.abs(t)<.09?.04:1;return .485*(1+.035*Math.sin(e*18))*n},160);e.fill(n,{rad:[.5,.5,.02,.5,.5,.5],stops:[[0,{l:.52,r:.5,h:.45}],[1,{l:.66,r:.5,h:.5}]]}),e.clipped(n,()=>{for(let t=0;t<11;t++){let n=-Math.PI/2+(t+.5)/11*Math.PI*2;e.stroke(la([[.5,.5],[.5+Math.cos(n)*.47,.5+Math.sin(n)*.47]]),.012,{l:.74,g:.7,r:.5,h:.66})}for(let n=0;n<40;n++)e.fill(K(t(),t(),.04,.04),{l:.58+t()*.1,r:.5},{alpha:!1})})},[V.HOSTA]:(e,t)=>{let n=e=>.48*Math.sin(Math.PI*Math.min(1,e**.62*1))**.75;pa(e,t,oa(n),n,{veins:9,veinUp:.3,parallel:!0,rough:.45,mid:.022,l:.6})},[V.LETTUCE]:(e,t)=>{let n=oa(e=>ma.lettuce(e)*(1-.07*Math.abs(Math.sin(e*46))),96);e.fill(n,{lin:[0,0,0,1],stops:[[0,{l:.85,g:.75,r:.55,h:.5}],[.35,{l:.72,g:.25,r:.55,h:.5}],[1,{l:.6,g:0,r:.55,h:.5}]]}),e.clipped(n,()=>{e.stroke(la([[.5,0],[.5,.9]]),.06,{l:.9,g:.95,r:.55,h:.7});for(let t=0;t<10;t++){let n=.1+t*.085;for(let t of[-1,1])e.stroke(ua(.5,n,.5+t*.2,n+.05,.5+t*.45,n+.2),.012,{l:.85,g:.7,h:.62})}for(let n=0;n<90;n++)e.fill(K(t(),t(),.025,.025),{l:.66+t()*.14,r:.55,h:.4+t()*.25},{alpha:!1})})},[V.SPINY]:(e,t)=>{let n=e=>{let t=.46*Math.sin(Math.PI*e**.8)**.9,n=e*7%1;return t*(.35+.65*(1-Math.abs(2*n-1))**.7)};pa(e,t,oa(n,140),n,{veins:7,veinUp:.08,mid:.03,l:.6}),e.stroke(la([[.5,0],[.5,.97]]),.03,{l:.88,g:1,h:.75},{alpha:!1})},[V.SMALL]:(e,t)=>{let n=new Path2D,r=la([[.5,0],[.48,.5],[.52,.98]]);for(let e=0;e<9;e++){let t=.1+e*.1;for(let e of[-1,1])n.addPath(da(.5,t,e<0?Math.PI-.7:.7,.24*(1-t*.35),.075,e=>Math.sin(Math.PI*e**.6)**.8))}n.addPath(K(.5,.96,.06,.05)),e.fill(n,{lin:[0,0,0,1],stops:[[0,{l:.5,r:.6,h:.52}],[1,{l:.66,r:.6,h:.52}]]}),e.clipped(n,()=>{for(let n=0;n<40;n++)e.fill(K(t(),t(),.03,.03),{l:.55+t()*.14,r:.6},{alpha:!1})}),e.stroke(r,.02,{l:.45,g:.6,r:.7},{alpha:!0})},[V.CHARD]:(e,t)=>{let n=e=>.48*Math.sin(Math.PI*e**.75)**.7;pa(e,t,oa(n),n,{veins:8,veinUp:.12,glossy:!0,rough:.4,mid:.06,l:.55})}};function ga(e,t,n){let r=new Path2D,i=[],a=n===`grass`?46:n===`strap`?10:n===`frond`?9:n===`small`?90:n===`fine`?60:26;for(let e=0;e<a;e++){let o=e/a,s;if(n===`frond`){let e=Math.PI/2+(t()-.5)*2.4,n=.5+t()*.45,a=(Math.cos(e)>0?1:-1)*.3,c=.5+Math.cos(e)*n+a*n*.3,l=.02+Math.sin(e)*n*(1-Math.abs(a)*.4);s=new Path2D;let u=.5+Math.cos(e)*n*.5,d=.02+Math.sin(e)*n*.75;s.addPath(ua(.5,.02,u,d,c,l));for(let e=1;e<12;e++){let t=e/12,n=(1-t)*(1-t)*.5+2*t*(1-t)*u+t*t*c,r=(1-t)*(1-t)*.02+2*t*(1-t)*d+t*t*l,i=.08*Math.sin(Math.PI*Math.min(1,t*.9+.1)),a=c-.5,o=l-.02,f=Math.hypot(a,o)||1;s.addPath(la([[n-o/f*i,r+a/f*i+i*.4],[n,r],[n+o/f*i,r-a/f*i+i*.4]]))}r.addPath(s),i.push([s,.42+.3*o+t()*.12]);continue}else if(n===`grass`||n===`strap`){let e=Math.PI/2+(t()-.5)*2,r=.55+t()*.42,i=n===`grass`?.012:.04,a=(Math.cos(e)>0?1:-1)*.35;s=new Path2D;let o=.5+Math.cos(e)*r+a*r*.3,c=.02+Math.sin(e)*r*(1-Math.abs(a)*.4);s.moveTo(.5-i,.02),s.quadraticCurveTo(.5+Math.cos(e)*r*.5,.02+Math.sin(e)*r*.75,o,c),s.quadraticCurveTo(.5+Math.cos(e)*r*.5+i*2,.02+Math.sin(e)*r*.75,.5+i,.02),s.closePath()}else{let e=Math.PI*(.05+.9*t()),r=.15+.3*Math.sqrt(t()),i=.5+Math.cos(e)*r*1.05,a=.04+Math.sin(e)*r*1.3,o=n===`small`?.05+t()*.04:n===`fine`?.1+t()*.08:.16+t()*.12,c=n===`fine`?o*.18:o*.4,l=Math.atan2(a-0,i-.5)+(t()-.5)*1.2;s=da(i-Math.cos(l)*o*.3,a-Math.sin(l)*o*.3,l,o,c)}r.addPath(s),i.push([s,.42+.3*o+t()*.12])}if(n===`frond`){for(let[t,n]of i)e.stroke(t,.016,{l:n,r:.7,h:.55},{alpha:!0});return}e.fill(r,{l:.4,r:.65,h:.5});for(let[t,n]of i)e.fill(t,{lin:[0,0,0,1],stops:[[0,{l:n*.7,r:.65,h:.5}],[1,{l:n,r:.65,h:.55}]]},{alpha:!1})}var _a={[V.DAISY]:(e,t)=>{let n=new Path2D,r=[];for(let e=0;e<18;e++){let i=e/18*Math.PI*2+(t()-.5)*.08,a=.36+t()*.04,o=da(.5+Math.cos(i)*.1,.5+Math.sin(i)*.1,i,a,.05,e=>Math.sin(Math.PI*Math.min(1,e*.92+.05))**.4*(e>.92?.6:1));n.addPath(o),r.push(o)}e.fill(n,{rad:[.5,.5,.08,.5,.5,.5],stops:[[0,{l:.65,r:.5,h:.5}],[.3,{l:.86,r:.5,h:.5}],[1,{l:.9,r:.5,h:.5}]]});for(let t of r)e.stroke(t,.006,{l:.72,r:.5,h:.45},{height:!1});let i=K(.5,.5,.14,.14);e.fill(i,{rad:[.5,.5,0,.5,.5,.14],stops:[[0,{l:.55,g:1,r:.85,h:.7}],[1,{l:.4,g:1,r:.85,h:.55}]]}),e.clipped(i,()=>{for(let t=0;t<60;t++){let n=t*2.39996,r=.13*Math.sqrt(t/60);e.fill(K(.5+Math.cos(n)*r,.5+Math.sin(n)*r,.012,.012),{l:.65,g:1,r:.85,h:.8},{alpha:!1})}})},[V.PETAL]:(e,t)=>{let n=oa(e=>.47*Math.sin(Math.PI*Math.min(1,e**.75*.97+.02))**.55);e.fill(n,{lin:[0,0,0,1],stops:[[0,{l:.6,g:1,r:.45,h:.5}],[.22,{l:.78,g:.35,r:.45,h:.5}],[.4,{l:.86,g:0,r:.45,h:.5}],[1,{l:.9,g:0,r:.45,h:.5}]]}),e.clipped(n,()=>{for(let n=0;n<15;n++){let r=.5+(n/14-.5)*.85;e.stroke(ua(.5,0,.5+(r-.5)*.6,.4,r,1),.008,{l:.8+t()*.1,r:.45,h:.55})}})},[V.PETAL_ROUND]:(e,t)=>{let n=oa(e=>.49*Math.sin(Math.PI*Math.min(1,e**.55*.98+.01))**.42*(1-.05*Math.abs(Math.sin(e*30))),90);e.fill(n,{lin:[0,0,0,1],stops:[[0,{l:.62,g:.6,r:.5,h:.5}],[.3,{l:.84,g:.1,r:.5,h:.5}],[1,{l:.9,g:0,r:.5,h:.5}]]}),e.clipped(n,()=>{for(let n=0;n<18;n++){let r=.5+(n/17-.5)*.95;e.stroke(ua(.5,0,.5+(r-.5)*.5,.45,r,1),.006,{l:.78+t()*.1,r:.5,h:.56})}for(let n=0;n<12;n++)e.fill(K(t(),.4+t()*.6,.1,.03,t()),{l:.8+t()*.1,r:.5,h:.45+t()*.1},{alpha:!1})})},[V.BELL]:(e,t)=>{let n=new Path2D;n.moveTo(0,0),n.lineTo(1,0);for(let e=0;e<=50;e++){let t=1-e/50,r=Math.abs(Math.sin(t*Math.PI*5))**.6;n.lineTo(t,.86+.14*r)}n.closePath(),e.fill(n,{lin:[0,0,0,1],stops:[[0,{l:.6,g:.25,r:.5,h:.5}],[.4,{l:.82,g:0,r:.5,h:.5}],[1,{l:.9,g:0,r:.5,h:.5}]]}),e.clipped(n,()=>{for(let t=0;t<10;t++)e.stroke(la([[(t+.5)/10,0],[(t+.5)/10,1]]),.015,{l:t%2?.76:.88,r:.5,h:t%2?.42:.6});for(let n=0;n<14;n++)e.fill(K(t(),.62+t()*.25,.018,.014),{l:.35,g:1,r:.5},{alpha:!1})})},[V.STAR]:(e,t)=>{let n=new Path2D;for(let e=0;e<5;e++){let t=e/5*Math.PI*2-Math.PI/2;n.addPath(da(.5,.5,t,.48,.16,e=>Math.sin(Math.PI*Math.min(1,e**.6*.95+.03))**.5))}e.fill(n,{rad:[.5,.5,.03,.5,.5,.48],stops:[[0,{l:.6,g:.6,r:.5,h:.5}],[.25,{l:.84,g:0,r:.5,h:.5}],[1,{l:.9,g:0,r:.5,h:.5}]]}),e.clipped(n,()=>{for(let t=0;t<25;t++){let n=t/25*Math.PI*2-Math.PI/2;e.stroke(la([[.5,.5],[.5+Math.cos(n)*.4,.5+Math.sin(n)*.4]]),.006,{l:.74,r:.5,h:.55})}}),e.fill(K(.5,.5,.07,.07),{l:.6,g:1,r:.7,h:.7});for(let t=0;t<8;t++){let n=t/8*Math.PI*2;e.fill(K(.5+Math.cos(n)*.08,.5+Math.sin(n)*.08,.012,.012),{l:.8,g:1,r:.7,h:.8})}},[V.FLORETS]:(e,t)=>{let n=new Path2D,r=[];for(let e=0;e<70;e++){let i=e*2.39996,a=.45*Math.sqrt((e+.5)/70),o=.5+Math.cos(i)*a,s=.5+Math.sin(i)*a,c=.034+t()*.012;r.push([o,s,c]),n.addPath(ca(o,s,e=>c*(.75+.25*Math.cos(e*5)),20))}e.fill(n,{l:.85,r:.55,h:.55});for(let[n,i,a]of r)e.fill(ca(n,i,e=>a*(.75+.25*Math.cos(e*5)),20),{l:.72+t()*.2,r:.55,h:.55},{alpha:!1}),e.fill(K(n,i,a*.3,a*.3),{l:.6,g:.7,r:.6,h:.7},{alpha:!1})},[V.SPIKE]:(e,t)=>{e.stroke(la([[.5,0],[.5,1]]),.03,{l:.3,g:1,r:.7},{alpha:!0});for(let n=0;n<46;n++){let r=.02+n/46*.96,i=.42*(1-r*.7),a=n%2?1:-1,o=.5+a*i*(.35+.45*t()),s=da(.5,r,a>0?.5:Math.PI-.5,i*.95,.05*(1-r*.4),e=>Math.sin(Math.PI*Math.min(1,e*.9+.1))**.6);e.fill(s,{l:r>.85?.62:.78+t()*.12,g:r>.85?.35:0,r:.55,h:.55}),e.fill(K(o,r,.035,.03),{l:.85,r:.55,h:.6})}},[V.GLOBE]:(e,t)=>{let n=new Path2D,r=[];for(let e=0;e<120;e++){let i=e*2.39996,a=.46*Math.sqrt((e+.5)/120),o=.5+Math.cos(i)*a,s=.5+Math.sin(i)*a,c=.035+t()*.015,l=t()*6;r.push([o,s,c,l]),n.addPath(ca(o,s,e=>c*(.35+.65*Math.abs(Math.cos((e+l)*6/2))**3),24))}e.fill(n,{l:.8,r:.55,h:.55});for(let[n,i,a,o]of r){let r=.5+.42*i+t()*.06;e.fill(ca(n,i,e=>a*(.35+.65*Math.abs(Math.cos((e+o)*6/2))**3),24),{l:r,g:t()<.15?.6:0,r:.55,h:.6},{alpha:!1})}},[V.SPRAY]:(e,t)=>{let n=new Path2D,r=[],i=(e,a,o,s,c)=>{let l=e+Math.cos(o)*s,u=a+Math.sin(o)*s;if(n.addPath(la([[e,a],[l,u]])),c===0){r.push([l,u]);return}for(let e=0;e<3;e++)i(l,u,o+(e-1)*.62+(t()-.5)*.3,s*.68,c-1)};i(.5,0,Math.PI/2,.3,4),e.stroke(n,.008,{l:.3,g:1,r:.7},{alpha:!0});for(let[n,i]of r)for(let r=0;r<2;r++){let r=.014+t()*.012;e.fill(ca(n+(t()-.5)*.06,i+(t()-.5)*.06,e=>r*(.7+.3*Math.cos(e*5)),14),{l:.8+t()*.12,g:t()<.2?.5:0,r:.55,h:.6})}},[V.POMPOM]:(e,t)=>{for(let n=0;n<6;n++){let r=.48-n*.075,i=22-n*2,a=.9-n*.06;for(let o=0;o<i;o++){let s=o/i*Math.PI*2+n*.3,c=da(.5+Math.cos(s)*r*.45,.5+Math.sin(s)*r*.45,s,r*.6,.06-n*.006,e=>Math.sin(Math.PI*Math.min(1,e*.85+.15))**.4);e.fill(c,{l:a*(.92+t()*.12),g:n>3?.4:0,r:.55,h:.45+n*.05}),e.stroke(c,.005,{l:a*.75,r:.55},{height:!1})}}e.fill(K(.5,.5,.06,.06),{l:.45,g:.7,r:.6,h:.75})},[V.CONE]:(e,t)=>{let n=K(.5,.5,.49,.49);e.fill(n,{rad:[.5,.5,0,.5,.5,.49],stops:[[0,{l:.5,g:1,r:.85,h:.6}],[1,{l:.32,g:1,r:.85,h:.5}]]}),e.clipped(n,()=>{for(let n=0;n<260;n++){let r=n*2.39996,i=.48*Math.sqrt(n/260);e.fill(K(.5+Math.cos(r)*i,.5+Math.sin(r)*i,.014,.014),{l:.45+t()*.25,g:1,r:.85,h:.75},{alpha:!1})}})},[V.TRUMPET]:(e,t)=>{let n=new Path2D;n.moveTo(0,0),n.lineTo(1,0);for(let e=0;e<=80;e++){let t=1-e/80;n.lineTo(t,.9+.08*Math.abs(Math.sin(t*Math.PI*12))+.02*Math.sin(t*80))}n.closePath(),e.fill(n,{lin:[0,0,0,1],stops:[[0,{l:.6,g:1,r:.5,h:.5}],[1,{l:.88,g:1,r:.5,h:.5}]]}),e.clipped(n,()=>{for(let n=0;n<12;n++)e.stroke(la([[(n+.5)/12,0],[(n+.5)/12,1]]),.02,{l:.72+t()*.1,g:1,r:.5,h:.6})})},[V.PLUME]:(e,t)=>{let n=new Path2D;n.addPath(la([[.5,0],[.5,1]]));for(let e=0;e<70;e++){let r=e/70,i=.46*Math.sin(Math.PI*Math.min(1,.1+r*.85)),a=e%2?1:-1,o=i*(.6+.4*t());n.addPath(ua(.5,r,.5+a*o*.5,r+.03,.5+a*o,Math.min(1,r+.1)))}e.stroke(n,.014,{l:.72,g:.5,r:.7,h:.55},{alpha:!0});for(let n=0;n<160;n++){let n=t(),r=.44*Math.sin(Math.PI*Math.min(1,.1+n*.85));e.fill(K(.5+(t()-.5)*2*r,n,.012,.03,(t()-.5)*.6),{l:.7+t()*.2,g:t(),r:.7,h:.6})}},[V.FLORET]:(e,t)=>{let n=new Path2D;n.moveTo(.42,0),n.lineTo(.58,0),n.quadraticCurveTo(.62,.4,.95,.62),n.quadraticCurveTo(1,.92,.6,.96),n.quadraticCurveTo(.52,.82,.5,.7),n.quadraticCurveTo(.45,.92,.12,.9),n.quadraticCurveTo(0,.62,.38,.45),n.closePath(),e.fill(n,{lin:[0,0,0,1],stops:[[0,{l:.6,g:.5,r:.5,h:.5}],[.5,{l:.82,g:0,r:.5,h:.5}],[1,{l:.9,g:0,r:.5,h:.5}]]})},[V.FRUIT]:(e,t)=>{let n=K(.5,.5,.49,.49);e.fill(n,{rad:[.42,.42,.02,.5,.5,.5],stops:[[0,{l:.95,r:.25}],[.5,{l:.78,r:.28}],[1,{l:.55,r:.3}]]}),e.clipped(n,()=>{for(let t=0;t<5;t++){let n=t/5*Math.PI*2;e.fill(da(.5,.5,n,.12,.025),{l:.5,g:1,r:.7,h:.6},{alpha:!1})}})},[V.SEEDHEAD]:(e,t)=>{let n=ca(.5,.5,e=>.46+.03*Math.sin(e*17),80);e.fill(n,{l:.42,g:.4,r:.9,h:.5}),e.clipped(n,()=>{for(let n=0;n<220;n++)e.fill(K(t(),t(),.02,.02),{l:.3+t()*.35,g:t(),r:.9,h:.4+t()*.4},{alpha:!1})})},[V.BUD]:(e,t)=>{let n=oa(e=>.4*Math.sin(Math.PI*Math.min(1,e*.95+.03))**.7);e.fill(n,{lin:[0,0,0,1],stops:[[0,{l:.55,g:.6,r:.5,h:.5}],[1,{l:.8,g:.2,r:.5,h:.5}]]})},[V.UMBEL_SIDE]:(e,t)=>{let n=new Path2D;for(let e=0;e<9;e++){let t=.08+e/8*.84;n.addPath(ua(.5,0,.5+(t-.5)*.3,.45,t,.78))}e.stroke(n,.012,{l:.3,g:1,r:.7},{alpha:!0});for(let n=0;n<90;n++){let n=.06+t()*.88,r=.76+(1-((n-.5)*2)**2)*.16*t()+t()*.05;e.fill(K(n,r,.035,.028),{l:.72+t()*.2,g:t()<.2?.5:0,r:.55,h:.6})}},[V.BELLS_CARD]:(e,t)=>{e.stroke(ua(.5,0,.45,.6,.55,1),.02,{l:.3,g:1,r:.7},{alpha:!0});for(let n=0;n<10;n++){let r=.3+n*.07,i=.5+(n%2?1:-1)*.13,a=new Path2D;a.moveTo(i-.04,r+.05),a.quadraticCurveTo(i-.11,r-.05,i-.12,r-.1),a.lineTo(i+.12,r-.1),a.quadraticCurveTo(i+.11,r-.05,i+.04,r+.05),a.closePath(),e.fill(a,{lin:[0,r+.05,0,r-.1],stops:[[0,{l:.62,r:.5}],[1,{l:.88+t()*.06,r:.5}]]})}},[V.CUP_CARD]:(e,t)=>{for(let n=0;n<3;n++){let r=.25+n*.25+(t()-.5)*.06,i=.55+t()*.3;e.stroke(ua(.5,0,r,i*.5,r,i),.02,{l:.3,g:1,r:.7},{alpha:!0});let a=new Path2D;a.moveTo(r-.1,i+.12),a.quadraticCurveTo(r-.09,i-.02,r,i-.02),a.quadraticCurveTo(r+.09,i-.02,r+.1,i+.12),a.lineTo(r+.05,i+.09),a.lineTo(r,i+.14),a.lineTo(r-.05,i+.09),a.closePath(),e.fill(a,{lin:[0,i-.02,0,i+.14],stops:[[0,{l:.65,g:.3,r:.5}],[1,{l:.9,r:.5}]]})}},[V.DAISY_CARD]:(e,t)=>{for(let n=0;n<4;n++){let r=.18+n*.21+(t()-.5)*.06,i=.6+t()*.3;e.stroke(ua(.5,0,r,i*.5,r,i),.016,{l:.3,g:1,r:.7},{alpha:!0});let a=new Path2D;for(let e=0;e<12;e++){let t=e/12*Math.PI*2;a.addPath(da(r,i,t,.09,.016))}e.fill(a,{l:.88,r:.5}),e.fill(K(r,i,.03,.02),{l:.45,g:1,r:.8})}}};function va(e,t,n){let r=new Path2D;if(n===`pod`){r.addPath(oa(e=>.42*Math.sin(Math.PI*Math.min(1,e*.95+.03))**.35)),e.fill(r,{lin:[0,0,1,0],stops:[[0,{l:.55,r:.55,h:.45}],[.5,{l:.75,r:.55,h:.6}],[1,{l:.55,r:.55,h:.45}]]}),e.clipped(r,()=>{for(let t=0;t<6;t++)e.fill(K(.5,.12+t*.15,.2,.06),{l:.7,r:.55,h:.65},{alpha:!1})});return}r.rect(-.05,-.05,1.1,1.1);let i=n===`stem`?{l:.74,r:.62}:n===`cane`?{l:.7,r:.6}:{l:.5,r:.92};e.fill(r,{...i,h:.5});for(let r=0;r<(n===`wood`?26:14);r++){let n=t();e.stroke(la([[n,0],[n+(t()-.5)*.05,1]]),.01+t()*.02,{l:i.l*(.8+t()*.35),r:i.r,h:.4+t()*.2})}if(n===`cane`)for(let t=0;t<4;t++){let n=.12+t*.25;e.stroke(la([[0,n],[1,n]]),.025,{l:.5,r:.6,h:.7})}}var ya=[];function ba(e){ya.length=0;let t=null,n=jr(24301),r=[],i=()=>t??=new aa(e);r.push(()=>void i());for(let[e,t]of Object.entries(ha))r.push(()=>{i().cell(Number(e),fa),t(i(),n),i().flush()});let a=[[V.CL_BROAD,`broad`],[V.CL_FINE,`fine`],[V.CL_GRASS,`grass`],[V.CL_STRAP,`strap`],[V.CL_FROND,`frond`],[V.CL_SMALL,`small`]];for(let[e,t]of a)r.push(()=>{i().cell(e,{l:.5,r:.65}),ga(i(),n,t),i().flush()});for(let[e,t]of Object.entries(_a))r.push(()=>{i().cell(Number(e),{l:.82,r:.5}),t(i(),n),i().flush()});let o=[[V.STEM,{l:.74,r:.62},`stem`],[V.CANE,{l:.7,r:.6},`cane`],[V.WOOD,{l:.5,r:.9},`wood`],[V.POD,{l:.65,r:.55},`pod`]];for(let[e,t,a]of o)r.push(()=>{i().cell(e,t),va(i(),n,a),i().flush()});let c=new Uint8Array(e*e*4);for(let t=0;t<e;t+=128)r.push(()=>{let n=Math.min(128,e-t),r=i().col.getImageData(0,t,e,n).data,a=i().alp.getImageData(0,t,e,n).data,o=t*e*4;for(let t=0;t<e*n;t++)c[o+t*4]=r[t*4],c[o+t*4+1]=r[t*4+1],c[o+t*4+2]=r[t*4+2],c[o+t*4+3]=a[t*4+3]});let l=Math.round(e*dr/ur),u=new Float32Array(l*l),d=new Uint8Array(l*l*4);for(let e=0;e<l;e+=128)r.push(()=>{let t=Math.min(128,l-e),n=i().hgt.getImageData(0,e,l,t).data;for(let r=0,i=e*l;r<l*t;r++)u[i+r]=n[r*4]*(3.2/255)});for(let e=0;e<l;e+=128)r.push(()=>{for(let t=e;t<Math.min(l,e+128);t++){let e=(t>0?t-1:t)*l,n=(t<l-1?t+1:t)*l,r=t*l;for(let t=0;t<l;t++){let i=t>0?t-1:t,a=u[r+(t<l-1?t+1:t)]-u[r+i],o=u[n+t]-u[e+t],s=127.5/Math.sqrt(a*a+o*o+1),c=(r+t)*4;d[c]=127.5-a*s|0,d[c+1]=127.5-o*s|0,d[c+2]=127.5+s|0,d[c+3]=255}}});let p=null;r.push(()=>{let n=new s(c,e,e,A,v);n.colorSpace=``,n.generateMipmaps=!0,n.minFilter=xe,n.magFilter=ge,n.wrapS=n.wrapT=f,n.anisotropy=4,n.needsUpdate=!0;let r=new s(d,l,l,A,v);r.colorSpace=``,r.generateMipmaps=!0,r.minFilter=xe,r.magFilter=ge,r.needsUpdate=!0;for(let e of[t.col,t.alp,t.hgt])e.canvas.width=e.canvas.height=1;t=null,p={map:n,normalMap:r,mb:(e*e*4+l*l*4)*4/3/(1024*1024),dispose(){n.dispose(),r.dispose()}}});let m=0;return{get atlas(){return p},step(e){let t=performance.now();for(;m<r.length;){let n=performance.now();if(r[m++](),ya.push(performance.now()-n),performance.now()-t>=e)break}return m>=r.length}}}var xa=new Map;function Sa(e){let t=xa.get(e);return t||(t=ba(e===`herb-atlas-light`?ur/2:ur),xa.set(e,t)),t}var Ca=1024;function wa(e){let t=Math.max(1,Math.ceil(e*4/Ca)),n=new s(new Float32Array(Ca*t*4),Ca,t,A,b);return n.minFilter=n.magFilter=se,n.generateMipmaps=!1,n.needsUpdate=!0,n}var Ta=`
attribute vec4 aInfo;
uniform highp sampler2D uHerbData;
uniform float uDay;
${Ne}
${Pe}
vec4 herbTexel(int id, int k) {
  int w = textureSize(uHerbData, 0).x;
  int j = id * 4 + k;
  return texelFetch(uHerbData, ivec2(j % w, j / w), 0);
}
#ifndef HERB_DEPTH
varying vec3 vTintA;
varying vec3 vTintB;
varying float vHAO;
varying float vHTrans;
#endif
`,Ea=`
#include <begin_vertex>
{
  #ifdef USE_BATCHING
    int hId = int(getIndirectIndex(gl_DrawID));
    mat4 hM = modelMatrix * batchingMatrix;
  #else
    int hId = 0;
    mat4 hM = modelMatrix;
  #endif
  vec4 h0 = herbTexel(hId, 0);
  vec4 h1 = herbTexel(hId, 1);
  vec4 h2 = herbTexel(hId, 2);
  vec4 h3 = herbTexel(hId, 3);
  float hFlex = aInfo.y / 255.0;
  int hPart = int(mod(aInfo.x + 0.5, 8.0));
  float hTone = floor((aInfo.x + 0.5) / 8.0) / 31.0;
  // fruit (tomatoes): h3.w < 0 = none today, else its ripeness (written per day)
  if (hPart == 6 && h3.w < 0.0) transformed = vec3(0.0);
  // spring growth of herbaceous plants, written per day (1 = full size)
  float hGrow = h2.w;
  transformed.y *= hGrow;
  transformed.xz *= mix(0.6, 1.0, hGrow);
  vec3 hW = (hM * vec4(transformed, 1.0)).xyz;
  vec3 hOff = realWind(hW, hFlex * h0.w, h1.w);
  transformed += inverse(mat3(hM)) * hOff;
  #ifndef HERB_DEPTH
    int part = hPart;
    // leaf to leaf: lighter young leaves, darker old ones, a few yellowing
    vec3 leafC = h0.rgb * (0.8 + 0.4 * hTone);
    leafC = mix(leafC, leafC * vec3(1.25, 1.12, 0.55), smoothstep(0.82, 1.0, hTone) * 0.6);
    vec3 stemC = mix(leafC * vec3(1.0, 1.02, 0.62), h3.rgb, 0.1);
    vec3 seedC = mix(vec3(0.15, 0.1, 0.055), h2.rgb * 0.6, 0.25) * (0.85 + 0.3 * hTone);
    vec3 a = leafC;
    vec3 b = leafC * vec3(1.35, 1.3, 0.85) + vec3(0.01, 0.012, 0.0);
    if (part == 1) { a = stemC; b = stemC * 1.15; }
    else if (part == 2) { a = h1.rgb * (0.9 + 0.2 * hTone); b = h2.rgb; }
    else if (part == 3) { a = h2.rgb; b = h2.rgb * 0.45; }
    else if (part == 4) { a = seedC; b = seedC * 0.55; }
    else if (part == 5) { a = h3.rgb; b = h3.rgb * 0.7; }
    else if (part == 6) { a = mix(vec3(0.1, 0.22, 0.04), h1.rgb, clamp(h3.w, 0.0, 1.0)); b = leafC; }
    else if (part == 7) { a = vec3(0.26, 0.19, 0.11); b = vec3(0.16, 0.11, 0.06); }
    vTintA = a;
    vTintB = b;
    vHAO = aInfo.z / 255.0;
    vHTrans = aInfo.w / 255.0;
  #endif
}
`,Da=`
varying vec3 vTintA;
varying vec3 vTintB;
varying float vHAO;
varying float vHTrans;
`,Oa=`
  vec2 hSz = vec2(textureSize(map, 0));
  vec2 hdx = dFdx(vMapUv * hSz);
  vec2 hdy = dFdy(vMapUv * hSz);
  float hLod = max(0.0, 0.5 * log2(max(dot(hdx, hdx), dot(hdy, hdy))));
  float hA = clamp(hTex.a * (1.0 + hLod * 0.26), 0.0, 1.0);
`,ka=`
#ifdef USE_MAP
  vec4 hTex = texture2D(map, vMapUv);
  ${Oa}
  vec3 hTint = mix(vTintA, vTintB, hTex.g);
  diffuseColor.rgb = hTint * (hTex.r * hTex.r) * mix(1.0, vHAO, 0.55);
  diffuseColor.a = hA;
#endif
`,Aa=`
#include <lights_physical_pars_fragment>
void RE_Direct_Herb( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
  RE_Direct_Physical( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
  float back = saturate( dot( -geometryNormal, directLight.direction ) );
  float fwd = pow( saturate( dot( -geometryViewDir, directLight.direction ) ), 4.0 );
  vec3 through = material.diffuseColor * vec3( 1.12, 1.18, 0.72 );
  reflectedLight.directDiffuse += directLight.color * through * RECIPROCAL_PI * vHTrans * ( back * 0.7 + fwd * 0.9 );
}
#undef RE_Direct
#define RE_Direct RE_Direct_Herb
`;function ja(e,t,n){let r={value:n},i=e.uniforms,a=new me({map:t.map,normalMap:t.normalMap,roughness:1,metalness:0,alphaTest:.5,side:2});a.normalScale.set(.9,.9),a.name=`real-herbs`,a.onBeforeCompile=e=>{e.uniforms.uHerbData=r,e.uniforms.uTime=i.uTime,e.uniforms.uWind=i.uWind,e.uniforms.uWindDir=i.uWindDir,e.uniforms.uDay=i.uDay,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${Ta}`).replace(`#include <begin_vertex>`,Ea),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${Da}`).replace(`#include <map_fragment>`,ka).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(0.32, 0.95, hTex.b);`).replace(`#include <lights_physical_pars_fragment>`,Aa).replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse *= vHAO; reflectedLight.indirectSpecular *= mix(vHAO, 1.0, 0.3);`)},a.customProgramCacheKey=()=>`real-herbs-1`;let o=new Te({depthPacking:De,map:t.map,alphaTest:.5,side:2});return o.name=`real-herbs-depth`,o.onBeforeCompile=e=>{e.uniforms.uHerbData=r,e.uniforms.uTime=i.uTime,e.uniforms.uWind=i.uWind,e.uniforms.uWindDir=i.uWindDir,e.uniforms.uDay=i.uDay,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n#define HERB_DEPTH\n${Ta}`).replace(`#include <begin_vertex>`,Ea),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#ifdef USE_MAP\n  vec4 hTex = texture2D(map, vMapUv);\n  ${Oa}\n  diffuseColor.a *= hA;\n#endif`)},o.customProgramCacheKey=()=>`real-herbs-depth-1`,e.track(a),e.track(o),{main:a,depth:o,data:r}}var Ma={full:.055,light:.085},Na={full:.016,light:.026},Pa={full:.0022,light:.0035},Fa={leaf:0,bloom:1,seed:2,bare:3},Ia=[`leaf`,`bloom`,`seed`,`bare`],La=new _(.2,.14,.05),Ra=new _(.78,.72,.58),za=e=>e-Math.floor(e),Ba=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},Va=new Map,Ha=4e3;function Ua(e,t,n,r,i){return Va.get(`${e.key}|${t}|${n}|${r}|${+!!i}`)}function Wa(e,t,n,r,i){let a=`${e.key}|${t}|${n}|${r}|${+!!i}`,o=Va.get(a);return o||(Va.size>Ha&&Va.clear(),o=ea(e,t,n,r,{light:i}),Va.set(a,o)),o}function Ga(e){let t=new S,{position:n,normal:r,uv:i,info:a,index:o}=e;return e.triangles===0&&(n=new Float32Array(9),r=new Int8Array(9),i=new Uint16Array(6),a=new Uint8Array(12),o=new Uint32Array([0,1,2])),t.setAttribute(`position`,new ue(n,3)),t.setAttribute(`normal`,new ue(r,3,!0)),t.setAttribute(`uv`,new ue(i,2,!0)),t.setAttribute(`aInfo`,new ue(a,4,!1)),t.setIndex(new ue(o,1)),t}function Ka(e){let t=new s(new Uint8Array(e),1,1,A,v);return t.needsUpdate=!0,t}var qa=typeof globalThis.requestIdleCallback==`function`?e=>globalThis.requestIdleCallback(e,{timeout:60}):e=>setTimeout(()=>e({timeRemaining:()=>8}),16);function Ja(e){let t=e.tier===`light`,n=Sa(t?`herb-atlas-light`:`herb-atlas`),r=n.atlas,i=Ka([200,0,150,0]),a=Ka([128,128,255,255]),o=256,s=wa(o),c=ja(e,r??{map:i,normalMap:a,mb:0,dispose(){}},s),l=1<<18,u=3<<18,d=new C(o,l,u,c.main);d.name=`real-herbs`,d.customDepthMaterial=c.depth,d.castShadow=!0,d.receiveShadow=!0,d.frustumCulled=!1,d.perObjectFrustumCulled=!0,d.sortObjects=!1,e.scene.add(d);function f(t){r=t,c.main.map=t.map,c.main.normalMap=t.normalMap,c.depth.map=t.map,L=!0,e.invalidate()}let p=new Map,m=[],h=0,g=0,v=[],y=new Map,b=(e,t,n,r)=>((e*4+t)*3+n)*4+r;function x(e,t){if(!(h+e<=l&&g+t<=u)){for(;h+e>l;)l=Math.ceil(l*1.6);for(;g+t>u;)u=Math.ceil(u*1.6);d.setGeometrySize(l,u)}}function S(e,n,r,i){let a=b(e,n,r,i),o=p.get(a);if(o!==void 0)return o;let s=Ga(Wa(v[e],Ia[n],r,i,t)),c=s.getAttribute(`position`).count,l=s.getIndex().count;x(c,l);let u=d.addGeometry(s);return s.dispose(),h+=c,g+=l,p.set(a,u),m[u]=l/3,u}function w(e,n,r,i){let a=p.get(b(e,n,r,i));return a===void 0?Ua(v[e],Ia[n],r,i,t)?S(e,n,r,i):-1:a}let T=new WeakMap;function E(e,t){let n=T.get(e);if(n&&n.pid===t)return n.f;let r=Dr(e,t,we(e)),i=y.get(r.key);return i===void 0&&(i=v.length,v.push(r),y.set(r.key,i)),T.set(e,{pid:t,f:i}),i}let D=[],O=0,k=0,A=new Int32Array(o),j=new Uint8Array(o),M=new Uint8Array(o*2),N=new Int8Array(o),P=new Float32Array(o*4),F=new Int32Array(o*3),I=new Uint8Array(o),L=!0,ee=new je(1/0,0,0),te=0,R=0,re=[0,0,0],ie=0;function ae(e){if(e<=o)return;let t=o;for(;t<e;)t*=2;let n=(e,n)=>{let r=new e.constructor(t*n);return r.set(e),r};A=n(A,1),j=n(j,1),M=n(M,2),N=n(N,1),P=n(P,4),F=n(F,3),I=n(I,1),d.setInstanceCount(t);let r=wa(t);r.image.data.set(s.image.data),s.dispose(),s=r,c.data.value=r,o=t}let oe=new Map;function se(e){let t=oe.get(e);if(t)return t;let n=new _(e.foliage),r=new _(e.foliageAutumn);return e.foliageAutumn===e.foliage&&(r=n.clone().lerp(La,.55)),t={leaf:n,leafAutumn:r,flower:new _(e.flower),centre:new _(e.flowerCentre),bark:new _(e.bark)},oe.set(e,t),t}let ce=new Map,le=null;function ue(e){if(!(!e||e.beds===le)){le=e.beds,ce.clear();for(let t of e.beds??[])for(let e of t.plantings)ce.set(e.id,e.plantId)}}let de=[],fe=[],pe=new Set,me=e=>{let t=e%4,n=Math.floor(e/4)%3,r=Math.floor(e/12);return{f:Math.floor(r/4),s:r%4,lod:n,v:t}};function he(e,t,n,r,i){let a=b(e,t,n,r);if(!p.has(a)){if(pe.has(a)){i&&!de.includes(a)&&de.push(a);return}pe.add(a),(i?de:fe).push(a)}}let ge=!1,_e=!1;function ve(){ge||_e||r&&de.length===0&&fe.length===0||(ge=!0,qa(t=>{if(ge=!1,_e)return;let i=performance.now(),a=Math.max(6,Math.min(16,t.timeRemaining()));if(!r){if(!n.step(a))return ve();f(n.atlas)}let o=!1;for(;performance.now()-i<a;){let e=de.length>0,t=e?de.shift():fe.shift();if(t===void 0)break;if(p.has(t))continue;let{f:n,s:r,lod:i,v:a}=me(t);S(n,r,i,a),pe.delete(t),o||=e}o&&(L=!0,e.invalidate()),ve()}))}let ye=new Se,be=new ne,xe=new ne,Ce=new je,Te=new je,Ee=new je,De=new je(0,1,0),Oe=new _;function ke(t,n){let r=performance.now();ue(n);let i=Number.isFinite(t.day)?t.day:e.uniforms.uDay.value,a=.32+.68*Ba(75,150,i),o=Math.max(1-Ba(25,75,i),Ba(320,350,i)),c=i>=190&&i<=300?Ba(205,235,i):-1;D=lr(t,D);let l=D.length;ae(l);let u=s.image.data,f=new Set;for(let e=0;e<l;e++){let t=D[e],n=E(t.look,ce.get(t.plantingId)),r=v[n];f.add(n);let i=Fa[Or(t.state,r)],s=Math.floor(za(t.seed*17.31)*$i[0]),l=Math.floor(za(t.seed*11.13)*$i[1]);A[e]=n,j[e]=i,M[e*2]=s,M[e*2+1]=l,F[e*3+2]=S(n,i,2,0),F[e*3+1]=w(n,i,1,l),F[e*3]=p.get(b(n,i,0,s))??-1,F[e*3+1]<0&&he(n,i,1,l,!0);let m=N[e];for(;m<2&&F[e*3+m]<0;)m++;N[e]=m;let h=F[e*3+m];e>=k?(d.addInstance(h),d.setVisibleAt(e,!1),I[e]=0,k++):d.getGeometryIdAt(e)!==h&&d.setGeometryIdAt(e,h),P[e*4]=t.x,P[e*4+1]=t.y+t.h*.4,P[e*4+2]=t.z,P[e*4+3]=Math.max(t.h,t.w*.7);let g=za(t.seed*5.31),_=za(t.seed*9.17),y=za(t.seed*3.71),x=za(t.seed*6.13);xe.setFromAxisAngle(De,t.yaw);let C=_*Math.PI*2;Ce.set(Math.cos(C),0,Math.sin(C));let T=r.habit===`aquatic`||r.habit===`mat`?0:(g-.5)*.12;be.setFromAxisAngle(Ce,T).multiply(xe),Te.set(t.x,t.y,t.z),Ee.set(t.w*(.94+.12*y),t.h/r.aspect,t.w*(.94+.12*x)),ye.compose(Te,be,Ee),d.setMatrixAt(e,ye);let O=se(t.look),L=t.state===`autumn`;Oe.copy(L?O.leafAutumn:O.leaf),o>0&&t.look.evergreen&&Oe.lerp(Oe.clone().multiply(Ra),o*.6);let ee=.86+.28*za(t.seed*13.7),te=(za(t.seed*23.3)-.5)*.1,R=e*4*4;u[R]=Oe.r*ee*(1+te),u[R+1]=Oe.g*ee,u[R+2]=Oe.b*ee*(1-te),u[R+3]=Math.sqrt(Math.max(.06,Math.min(2.5,t.h)))*(r.habit===`succulent`||r.habit===`aquatic`?.25:1);let ne=.92+.16*za(t.seed*31.1);u[R+4]=O.flower.r*ne,u[R+5]=O.flower.g*ne,u[R+6]=O.flower.b*ne,u[R+7]=t.seed,u[R+8]=O.centre.r,u[R+9]=O.centre.g,u[R+10]=O.centre.b;let re=!t.look.evergreen&&t.state===`leaf`&&r.habit!==`bulb`&&r.habit!==`aquatic`&&r.habit!==`succulent`&&!r.woody&&r.habit!==`palm`&&r.habit!==`bamboo`;u[R+11]=re?a:1,u[R+12]=O.bark.r,u[R+13]=O.bark.g,u[R+14]=O.bark.b,u[R+15]=c}for(let e=l;e<O;e++)I[e]&&d.setVisibleAt(e,!1),I[e]=0;O=l,s.needsUpdate=!0;for(let e of f)for(let t of kr(v[e])){let n=Fa[t];for(let t=0;t<$i[1];t++)he(e,n,1,t,!1);he(e,n,2,0,!1)}ve(),L=!0,R=performance.now()-r}let Ae=new je;function Me(e){if(e.camera.getWorldPosition(Ae),!(Ae.distanceToSquared(ee)>1e-4||e.camera.fov!==te)&&!L)return!1;ee.copy(Ae),te=e.camera.fov,L=!1;let n=.7854/Math.max(.1,e.camera.fov*Math.PI/180),i=(t?Ma.light:Ma.full)/n,a=(t?Na.light:Na.full)/n,o=(t?Pa.light:Pa.full)/n;re[0]=re[1]=re[2]=0,ie=0;let s=!1;for(let e=0;e<O;e++){let t=P[e*4]-Ae.x,n=P[e*4+1]-Ae.y,c=P[e*4+2]-Ae.z,l=P[e*4+3]/Math.max(.05,Math.sqrt(t*t+n*n+c*c)),u=r!==null&&l>o;if(+!!u!==I[e]&&(d.setVisibleAt(e,u),I[e]=+!!u),!u)continue;let f=N[e],h=f===0?i*.88:i*1.12,g=f<=1?a*.88:a*1.12,_=l>h?0:l>g?1:2;for(_===0&&F[e*3]<0&&(F[e*3]=w(A[e],j[e],0,M[e*2]),F[e*3]<0&&(he(A[e],j[e],0,M[e*2],!0),s=!0)),_===1&&F[e*3+1]<0&&(F[e*3+1]=p.get(b(A[e],j[e],1,M[e*2+1]))??-1);_<2&&F[e*3+_]<0;)_+=1;(_!==f||d.getGeometryIdAt(e)!==F[e*3+_])&&(d.setGeometryIdAt(e,F[e*3+_]),N[e]=_),re[N[e]]++,ie+=m[d.getGeometryIdAt(e)]??0}return s&&ve(),!1}function Ne(){if(_e)return{...Fe,lod:[0,0,0],geometries:0,geometryMB:0,queued:0,atlasReady:!1};let e=s.image.width*s.image.height*16/(1024*1024);return{drawCalls:+(O>0),triangles:ie,instances:O,textureMB:(r?.mb??0)+e,writeMs:R,lod:[...re],geometries:p.size,geometryMB:(l*23+u*4)/(1024*1024),queued:de.length+fe.length,atlasReady:r!==null}}function Pe(){_e=!0,e.scene.remove(d),d.dispose(),s.dispose(),i.dispose(),a.dispose(),c.main.dispose(),c.depth.dispose(),r?.dispose()}return r||ve(),{write:ke,frame:Me,stats:Ne,dispose:Pe}}var Ya=1.5,Xa=.16,Za=new Set([`pergola`,`arch`,`parasol`,`playset`,`trampoline`,`bench`,`table`,`gate`]);function Qa(e,t,n){let r=1/0,i=1/0,a=-1/0,o=-1/0;for(let t of e)r=Math.min(r,t.xM),a=Math.max(a,t.xM),i=Math.min(i,t.yM),o=Math.max(o,t.yM);return{x0:r,z0:i,x1:a,z1:o,key:t,inside:n}}function $a(e){let t=be([e]),n=[];for(let e of[t.solid,t.water]){let t=e.position;for(let r=0;r<e.triangles;r++){if(e.normal[r*9+1]<.9)continue;let i=r*9,a=t[i],o=t[i+2],s=t[i+3],c=t[i+5],l=t[i+6],u=t[i+8];n.push({x0:Math.min(a,s,l),z0:Math.min(o,c,u),x1:Math.max(a,s,l),z1:Math.max(o,c,u),key:`${a},${o},${s},${c},${l},${u}`,inside:(e,t)=>{let n=(e-s)*(o-c)-(a-s)*(t-c),r=(e-l)*(c-u)-(s-l)*(t-u),i=(e-a)*(u-o)-(l-a)*(t-o);return!((n<0||r<0||i<0)&&(n>0||r>0||i>0))}})}}return n}function eo(a){let o=[];for(let n of a.beds??[]){if(t(n))continue;let r=n.shape;o.push(Qa(i(r,48),JSON.stringify(r),(t,n)=>e({xM:t,yM:n},r)))}for(let e of a.structures??[]){if(Za.has(e.kind))continue;if(e.kind===`pond`||e.kind===`path`&&e.variant===`stepping_stones`){o.push(...$a(e));continue}let t=n(e);t.length<3||o.push(Qa(t,JSON.stringify(t),(e,n)=>r({xM:e,yM:n},t)))}return o}function to(e,t,n){for(let r of e)if(t>=r.x0&&t<=r.x1&&n>=r.z0&&n<=r.z1&&r.inside(t,n))return!0;return!1}function no(e,t,n,r){if(!e.some(e=>t>=e.x0-r&&t<=e.x1+r&&n>=e.z0-r&&n<=e.z1+r))return!1;let i=r*.707;return to(e,t,n)||to(e,t+r,n)||to(e,t-r,n)||to(e,t,n+r)||to(e,t,n-r)||to(e,t+i,n+i)||to(e,t-i,n-i)||to(e,t+i,n-i)||to(e,t-i,n+i)}function ro(e){let r=1/0,a=-1/0,o=1/0,s=-1/0,c=(e,t)=>{!Number.isFinite(e)||!Number.isFinite(t)||(r=Math.min(r,e),a=Math.max(a,e),o=Math.min(o,t),s=Math.max(s,t))};for(let n of e?.beds??[])if(t(n))for(let e of n.plantings)if(e.kind===`point`)c(e.xM,e.yM);else for(let t of i(e.shape,8))c(t.xM,t.yM);else for(let e of i(n.shape,16))c(e.xM,e.yM);for(let t of e?.structures??[])for(let e of n(t,12))c(e.xM,e.yM);return Number.isFinite(r)?{minX:Math.floor(r),maxX:Math.ceil(Math.max(a,r+1)),minZ:Math.floor(o),maxZ:Math.ceil(Math.max(s,o+1))}:{minX:-5,maxX:5,minZ:-4,maxZ:4}}function io(e){return e?JSON.stringify([ro(e),(e.beds??[]).map(e=>t(e)?0:e.shape),(e.structures??[]).map(e=>[e.id,e.kind,e.variant,e.geom,e.heightM])]):``}function ao(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function oo(e,t,n,r){let i=ro(e),a=i.minX-Ya,o=i.maxX+Ya,s=i.minZ-Ya,c=i.maxZ+Ya,l=Math.min(t,n/Math.max(1,(o-a)*(c-s))),u=Math.max(1,Math.round(2*Math.sqrt(l))),d=2/u,f=eo(e),p=[],m=0,h=new Float32Array(u*u*4),g=Xa,_=new Map;for(let e=Math.floor(s/2);e*2<c;e++)for(let t=Math.floor(a/2);t*2<o;t++){let n=t*2,i=e*2,l=f.filter(e=>e.x1>=n-g&&e.x0<=n+2+g&&e.z1>=i-g&&e.z0<=i+2+g),v=`${t},${e},${u},${Math.max(n,a)},${Math.min(n+2,o)},${Math.max(i,s)},${Math.min(i+2,c)}|${l.map(e=>e.key).join(`;`)}`,y=r?.get(v);if(y!==void 0){_.set(v,y),y&&(p.push(y),m+=y.count);continue}let b=ao(Math.imul(t,73856093)^Math.imul(e,19349663)^20907),x=0;for(let e=0;e<u;e++)for(let t=0;t<u;t++){let r=n+(t+.5+(b()-.5)*.95)*d,u=i+(e+.5+(b()-.5)*.95)*d,f=b();if(r<a||r>o||u<s||u>c)continue;let p=!1;if(l.length){if(no(l,r,u,.035))continue;p=no(l,r,u,Xa)}h[x*4]=r,h[x*4+1]=u,h[x*4+2]=(.75+.55*f)*(p&&f>.35?1.3:1),x++}if(x===0){_.set(v,null);continue}for(let e=x-1;e>0;e--){let t=Math.floor(b()*(e+1));for(let n=0;n<3;n++){let r=h[e*4+n];h[e*4+n]=h[t*4+n],h[t*4+n]=r}}for(let e=0;e<x;e++)h[e*4+3]=(e+.5)/x;let S={cx:n+2/2,cz:i+2/2,data:h.slice(0,x*4),count:x};_.set(v,S),p.push(S),m+=x}if(r){r.clear();for(let[e,t]of _)r.set(e,t)}return{chunks:p,total:m,bounds:i}}function so(e,n,r=1024){let a=n.maxX-n.minX,o=n.maxZ-n.minZ,s=Math.max(.025,Math.max(a,o)/r),c=Math.max(1,Math.ceil(a/s)),l=Math.max(1,Math.ceil(o/s)),u=new Uint8Array(c*l),d=.07500000000000001;for(let r of e.beds??[]){if(t(r))continue;let e=i(r.shape,48);for(let t=0;t<e.length;t++){let r=e[t],i=e[(t+1)%e.length],a=i.xM-r.xM,o=i.yM-r.yM,f=a*a+o*o||1e-9,p=Math.max(0,Math.floor((Math.min(r.xM,i.xM)-d-n.minX)/s)),m=Math.min(c-1,Math.ceil((Math.max(r.xM,i.xM)+d-n.minX)/s)),h=Math.max(0,Math.floor((Math.min(r.yM,i.yM)-d-n.minZ)/s)),g=Math.min(l-1,Math.ceil((Math.max(r.yM,i.yM)+d-n.minZ)/s));for(let e=h;e<=g;e++)for(let t=p;t<=m;t++){let i=n.minX+(t+.5)*s,l=n.minZ+(e+.5)*s,p=Math.max(0,Math.min(1,((i-r.xM)*a+(l-r.yM)*o)/f)),m=Math.hypot(i-r.xM-a*p,l-r.yM-o*p),h=Math.round(255*Math.max(0,Math.min(1,(d-m)/.035)));h>u[e*c+t]&&(u[e*c+t]=h)}}}return{data:u,w:c,h:l}}var co={full:{density:260,maxClumps:14e4,nearBlades:10,farBlades:4,nearTris:50,farTris:12,nearM:5,d0:6.5,budget:57e4},light:{density:220,maxClumps:7e4,nearBlades:8,farBlades:3,nearTris:40,farTris:9,nearM:5,d0:7,budget:285e3}},lo=1.35,uo=.07,fo=.15;function po(e,t){return e<=t?1:Math.max(uo,(t/e)**+lo)}function mo(e,t,n,r,i,a){let o=[];for(let r of e){if(!n(r))continue;let e=Math.max(0,Math.abs(t.x-r.cx)-1),i=Math.max(0,Math.abs(t.z-r.cz)-1);o.push({c:r,d:Math.hypot(e,i,t.y)})}let s=(e,t,n)=>Math.min(e.count,Math.ceil(e.count*Math.min(1,po(t,n)*1.15))),c=r.d0,l=0;for(let e=0;e<40;e++){l=0;for(let e of o)l+=s(e.c,e.d,c)*(e.d<r.nearM?r.nearTris:r.farTris);if(l<=r.budget)break;c*=.9}let u=0,d=0;l=0;for(let e of o){let t=s(e.c,e.d,c),n=e.d<r.nearM,o=n?r.nearTris:r.farTris;if(t=Math.min(t,Math.floor((r.budget-l)/o)),t<=0)continue;let f=e.c.data.subarray(0,t*4);n?(i.set(f,u*4),u+=t):(a.set(f,d*4),d+=t),l+=t*o}return{near:u,far:d,triangles:l,d0:c}}var ho=[[15,{tint:[1.12,.84,1.25],dry:.3,frost:.6,height:.85}],[75,{tint:[.95,.92,.9],dry:.18,frost:.08,height:.85}],[120,{tint:[.95,1.14,.85],dry:.03,frost:0,height:1.15}],[170,{tint:[1,1.02,.95],dry:.07,frost:0,height:1.05}],[230,{tint:[1.2,1,.82],dry:.22,frost:0,height:.95}],[285,{tint:[1,1,.95],dry:.1,frost:0,height:1}],[345,{tint:[1.05,.87,1.15],dry:.24,frost:.4,height:.87}]];function go(e){let t=((e-1)%365+365)%365+1,n=ho.findIndex(([e])=>e>t);n<0&&(n=0);let[r,i]=ho[n],[a,o]=ho[(n+ho.length-1)%ho.length],s=(r-a+365)%365||365,c=(t-a+365)%365/s,l=(e,t)=>e+(t-e)*c;return{tint:[l(o.tint[0],i.tint[0]),l(o.tint[1],i.tint[1]),l(o.tint[2],i.tint[2])],dry:l(o.dry,i.dry),frost:l(o.frost,i.frost),height:l(o.height,i.height)}}var _o=512,vo=1.6,yo=e=>Math.round(255*(e<=.0031308?e*12.92:1.055*Math.min(1,e)**(1/2.4)-.055));function*bo(e){let t=ao(7741),n=new Float32Array(e*e*3),r=new Float32Array(e*e);for(let r=0;r<e*e;r++){let e=.75+t()*.5;n[r*3]=.042*e,n[r*3+1]=.072*e,n[r*3+2]=.022*e}let i=Math.round(e*e*.11);for(let a=0;a<i;a++){a%1e3==0&&(yield);let i=t()*e,o=t()*e,s=t()*Math.PI*2,c=(9+t()*16)*(e/_o),l=t()<.025,u=.55+t()*.85,d=t(),f=l?.2:(.062+.045*d)*u,p=l?.19:(.165+.04*d)*u,m=l?.09:.032*u,h=.3+t()*.7,g=t()<.6,_=Math.cos(s),v=Math.sin(s);for(let t=0;t<c;t++){let a=t/c,s=.6+.55*a;for(let t=0;t<(g&&a<.7?2:1);t++){let c=(Math.round(i-v*t)%e+e)%e,l=(Math.round(o+_*t)%e+e)%e*e+c,u=h*(.3+.7*a)*(t?.75:1);u<r[l]||(r[l]=u,n[l*3]=f*s,n[l*3+1]=p*s,n[l*3+2]=m*s)}i+=_,o+=v}}let a=new Uint8Array(e*e*4),o=new Uint8Array(e*e*4),s=(t,n)=>r[(n%e+e)%e*e+(t%e+e)%e];for(let t=0;t<e;t++){t%48==0&&(yield);for(let i=0;i<e;i++){let c=t*e+i;a[c*4]=yo(n[c*3]),a[c*4+1]=yo(n[c*3+1]),a[c*4+2]=yo(n[c*3+2]),a[c*4+3]=255;let l=(s(i-1,t)-s(i+1,t))*1.4,u=(s(i,t-1)-s(i,t+1))*1.4;o[c*4]=128+Math.max(-127,Math.min(127,l*127)),o[c*4+1]=128+Math.max(-127,Math.min(127,u*127)),o[c*4+2]=Math.round(255*Math.min(1,.35+r[c]*.75)),o[c*4+3]=255}}return{albedo:a,detail:o}}var xo=new Map,So=!1,Co=!1,wo=new Set;function To(e,t,n){let r=new s(t,n,n,A,v);return r.colorSpace=e===`lawn-albedo`?d:``,r.wrapS=r.wrapT=f,r.magFilter=ge,r.minFilter=xe,r.generateMipmaps=!0,r.needsUpdate=!0,r}var Eo={"lawn-albedo":[yo(.085),yo(.125),yo(.031),255],"lawn-detail":[128,128,190,255]};function Do(e,t){let n=xo.get(e);return n||xo.set(e,n=To(e,new Uint8Array(Eo[e]),1)),n.anisotropy=t,n}function Oo(e){let t=globalThis;t.requestIdleCallback?t.requestIdleCallback(t=>e(()=>t.timeRemaining()),{timeout:200}):setTimeout(()=>{let t=performance.now()+8;e(()=>t-performance.now())},16)}function ko(e){if(So)return e(),()=>{};if(wo.add(e),!Co){Co=!0;let e=bo(_o),t=n=>{do{let t=e.next();if(t.done){for(let e of[`lawn-albedo`,`lawn-detail`])xo.get(e)?.dispose(),xo.set(e,To(e,e===`lawn-albedo`?t.value.albedo:t.value.detail,_o));So=!0;for(let e of wo)e();wo.clear();return}}while(n()>4);Oo(t)};Oo(t)}return()=>void wo.delete(e)}var Ao=2*_o*_o*4*1.334/1e6;function jo(){return{uTint:{value:new je(1,1,1)},uDry:{value:.08},uFrost:{value:0},uHeight:{value:1},uD0:{value:6},uGarden:{value:new c(-5,-5,5,5)},uAlbedo:{value:null},uDetail:{value:null},uEdge:{value:null}}}var Mo=`
uniform vec3 uTint;
uniform float uDry;
uniform float uFrost;
uniform vec4 uGarden;
float lgHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float lgNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(lgHash(i), lgHash(i + vec2(1.0, 0.0)), u.x), mix(lgHash(i + vec2(0.0, 1.0)), lgHash(i + vec2(1.0, 1.0)), u.x), u.y);
}
// rgb: colour multiplier, a: how dry this spot is (0…1)
vec4 lawnMacro(vec2 p) {
  float big = lgNoise(p * 0.33 + 3.1);
  float mid = lgNoise(p * 1.15 - 7.7);
  float fine = lgNoise(p * 4.3 + 11.0);
  vec3 k = vec3(1.0);
  // lusher and paler patches
  k *= mix(vec3(0.74, 0.82, 0.8), vec3(1.2, 1.13, 1.0), smoothstep(0.2, 0.8, big * 0.6 + mid * 0.4));
  k *= 0.88 + 0.24 * fine;
  // mowing stripes, 55 cm, faint; only inside the garden
  float inside = step(uGarden.x, p.x) * step(p.x, uGarden.z) * step(uGarden.y, p.y) * step(p.y, uGarden.w);
  float stripe = clamp(sin((p.x + p.y * 0.12) * 5.712) * 3.0, -1.0, 1.0);
  // (lighter where the blades are pressed away from the viewer)
  vec2 toCam = normalize(cameraPosition.xz - p + vec2(1e-4));
  k *= 1.0 + stripe * inside * (0.095 - 0.045 * toCam.y);
  // thin / worn and dry spots
  float spot = smoothstep(0.62, 0.86, lgNoise(p * 0.8 + 19.0) * 0.7 + fine * 0.3);
  float dry = clamp(spot * (uDry * 3.2) + uDry * 0.25, 0.0, 1.0);
  return vec4(k * uTint, dry);
}
`,No=`vec3(0.25, 0.2, 0.085)`;function Po(e,t){let n=new me({roughness:.62,metalness:0,side:2});return n.envMapIntensity=.8,n.onBeforeCompile=n=>{let r=e.uniforms;Object.assign(n.uniforms,t,{uTime:r.uTime,uWind:r.uWind,uWindDir:r.uWindDir,uSunDir:r.uSunDir}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aClump;   // x, z, height, rank
attribute vec4 aBlade;   // offset x, offset z, yaw, seed
attribute vec2 aSeg;     // t along the blade, side -1 / 0 / 1
uniform float uHeight;
uniform float uD0;
varying vec3 vLawn;
varying float vT;
${Ne}
${Pe}
${Mo}`).replace(`#include <beginnormal_vertex>`,`
float cs = lgHash(aClump.xy * 37.0);
float ca = cos(cs * 6.2831), sa = sin(cs * 6.2831);
mat2 turn = mat2(ca, sa, -sa, ca);
float seed = fract(aBlade.w + cs * 7.13);
vec2 base = aClump.xy + turn * aBlade.xy;
float yaw = aBlade.z + (seed - 0.5) * 1.6;
vec2 dir = turn * vec2(cos(yaw), sin(yaw));
vec2 across = vec2(-dir.y, dir.x);
// thinning: the same curve as lod.ts, per clump
float dist = distance(cameraPosition, vec3(aClump.x, 0.0, aClump.y));
float keep = dist <= uD0 ? 1.0 : max(${uo}, pow(uD0 / dist, ${lo}));
float alive = clamp((keep * ${(1+fo).toFixed(3)} - aClump.w) / ${fo}, 0.0, 1.0);
// past the garden the sward thins and settles into the ground
vec2 out2 = max(max(uGarden.xy - aClump.xy, aClump.xy - uGarden.zw), vec2(0.0));
alive *= 1.0 - smoothstep(0.3, 1.45, max(out2.x, out2.y) + cs * 0.3);
vec4 mac = lawnMacro(base);
float tuft = lgNoise(aClump.xy * 2.7);
float len = 0.05 * aClump.z * uHeight * (0.7 + 0.6 * seed) * (0.85 + 0.35 * tuft) * (1.0 - 0.3 * mac.a) * alive;
float t = aSeg.x;
float lean = 0.25 + 0.85 * fract(seed * 13.7);
// an arc: the tip leans further than the base
float ang = lean * (0.35 + 0.9 * t);
vec3 spine = vec3(dir.x * sin(ang) * t * len, cos(ang * 0.8) * t * len, dir.y * sin(ang) * t * len);
float wid = 0.0038 * (0.7 + 0.6 * fract(seed * 5.3)) * min(3.4, inversesqrt(keep)) * alive;
float taper = 1.0 - t * t * 0.72;
vec3 tang = normalize(vec3(dir.x * sin(ang) , cos(ang), dir.y * sin(ang)));
vec3 sideV = vec3(across.x, 0.0, across.y);
vec3 bladePos = vec3(base.x, 0.0, base.y) + spine + sideV * aSeg.y * wid * taper;
bladePos += realWind(bladePos, t * 0.42 * step(0.001, len), seed);
vec3 faceN = normalize(cross(sideV, tang));
if (faceN.y < 0.0) faceN = -faceN;
// bent toward up: soft, lawn-like lighting instead of glittering cards
vec3 objectNormal = normalize(mix(faceN + sideV * aSeg.y * 0.35, vec3(0.0, 1.0, 0.0), 0.62));
#ifdef USE_TANGENT
  vec3 objectTangent = vec3(1.0, 0.0, 0.0);
#endif
// colour
float young = fract(seed * 3.77);
vec3 green = mix(vec3(0.064, 0.172, 0.024), vec3(0.14, 0.27, 0.045), young) * mac.rgb;
float isDry = step(fract(seed * 91.7), mac.a * 0.55);
vec3 col = mix(green, ${No} * (0.75 + 0.5 * young), isDry);
vLawn = col * mix(0.56, 1.25, pow(t, 0.8));
vLawn = mix(vLawn, vec3(0.42, 0.47, 0.5), uFrost * smoothstep(0.35, 1.0, t) * step(0.4, fract(seed * 17.3)));
vT = t;
`).replace(`#include <begin_vertex>`,`vec3 transformed = bladePos;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uSunDir;
varying vec3 vLawn;
varying float vT;`).replace(`#include <color_fragment>`,`diffuseColor.rgb = vLawn;`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal = normalize(vNormal);
nonPerturbedNormal = normal;`).replace(`#include <lights_fragment_begin>`,`#include <lights_fragment_begin>
#if NUM_DIR_LIGHTS > 0
{
  // light through the blade when looking toward the sun (directLight is shadowed)
  vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
  float back = pow(max(dot(-normalize(vViewPosition), sunV), 0.0), 3.0);
  reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.25, 1.15, 0.45) * directLight.color * back * vT * 0.55;
}
#endif`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
reflectedLight.indirectDiffuse *= mix(0.68, 1.0, vT);
reflectedLight.indirectSpecular *= vT * 0.5;
reflectedLight.directSpecular *= vT * 0.45;`)},n.customProgramCacheKey=()=>`real-lawn-blades`,n}function Fo(e){let t=new me({roughness:.95,metalness:0});return t.envMapIntensity=.6,t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vXZ;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vXZ = (modelMatrix * vec4(position, 1.0)).xz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uAlbedo;
uniform sampler2D uDetail;
uniform sampler2D uEdge;
varying vec2 vXZ;
${Mo}
// far land: soft parcels (warped noise, no cell edges) and a few copses
vec3 fieldColour(vec2 p, float wob) {
  vec2 q = p + (vec2(lgNoise(p * 0.031), lgNoise(p * 0.031 + 5.0)) - 0.5) * 24.0;
  vec2 t = mat2(0.94, 0.34, -0.34, 0.94) * q;
  float a = lgNoise(t / vec2(54.0, 36.0) + vec2(2.7, 9.1));
  float b = lgNoise(t / vec2(33.0, 47.0) + vec2(17.0, 3.0));
  vec3 meadow = vec3(0.096, 0.155, 0.037) * uTint;
  vec3 c = mix(meadow * vec3(0.78, 0.86, 0.86), meadow, smoothstep(0.3, 0.46, a));
  c = mix(c, meadow * vec3(1.28, 1.1, 0.92), smoothstep(0.55, 0.7, a));
  c = mix(c, mix(meadow * 1.18, vec3(0.2, 0.17, 0.07), clamp(uDry * 3.0, 0.0, 1.0)), smoothstep(0.6, 0.76, b));
  c *= (0.88 + 0.24 * wob) * (0.9 + 0.2 * lgNoise(p * 0.21));
  float copse = smoothstep(0.6, 0.85, lgNoise(q * 0.07 + 40.0)) * smoothstep(0.45, 0.7, lgNoise(t * 0.018));
  // broken into crowns, so it reads as trees rather than a stain
  return c * (1.0 - 0.24 * copse * smoothstep(0.3, 0.6, lgNoise(q * 0.32)));
}`).replace(`#include <map_fragment>`,`
vec2 uv1 = vXZ / ${vo.toFixed(2)};
vec2 uv2 = mat2(0.8, 0.6, -0.6, 0.8) * vXZ / ${(vo*4.3).toFixed(2)};
vec3 turf = texture2D(uAlbedo, uv1).rgb;
// a second, larger sample breaks up the repeat (ratio to the tile's mean)
float g2 = texture2D(uAlbedo, uv2).g;
turf *= mix(1.0, g2 / 0.125, 0.3);
vec4 mac = lawnMacro(vXZ);
vec3 col = turf * mac.rgb * 1.08;
col = mix(col, ${No} * (turf.g * 4.0 + 0.4), mac.a * 0.5);
// near the eye this is the shade between the blades
float camD = distance(cameraPosition, vec3(vXZ.x, 0.0, vXZ.y));
vec2 out2 = max(max(uGarden.xy - vXZ, vXZ - uGarden.zw), vec2(0.0));
float outD = length(out2);
col *= mix(0.78, 1.0, max(smoothstep(4.0, 22.0, camD), smoothstep(0.3, 1.4, outD)));
// beyond the garden: neighbours' plots, then fields
float wob = lgNoise(vXZ * 0.11);
if (outD > 1.0) {
  // neighbours' gardens: gently different greens, no hard borders
  vec2 pq = (vXZ - uGarden.xy) / vec2(12.0, 15.0);
  vec3 other = col * (0.88 + 0.24 * lgNoise(pq)) * mix(vec3(1.0), vec3(1.1, 1.0, 0.87), lgNoise(pq + 7.0));
  col = mix(col, other, smoothstep(2.0, 9.0, outD) * 0.7);
  col = mix(col, fieldColour(vXZ, wob), smoothstep(14.0, 60.0, outD + (wob - 0.5) * 14.0));
}
// the spade-cut edge around the beds
vec2 euv = (vXZ - uGarden.xy) / (uGarden.zw - uGarden.xy);
float edge = (euv.x > 0.0 && euv.x < 1.0 && euv.y > 0.0 && euv.y < 1.0) ? texture2D(uEdge, euv).r : 0.0;
col = mix(col, vec3(0.045, 0.03, 0.019) * (0.6 + turf.g * 3.0), edge);
col = mix(col, vec3(0.4, 0.45, 0.48), uFrost * 0.3 * smoothstep(0.4, 0.8, lgNoise(vXZ * 3.0) * 0.5 + turf.g * 2.5));
diffuseColor.rgb = col;
`).replace(`#include <roughnessmap_fragment>`,`
vec4 det = texture2D(uDetail, uv1);
float roughnessFactor = clamp(roughness - (det.b - 0.6) * 0.2 - uFrost * 0.2, 0.5, 1.0);`).replace(`#include <normal_fragment_maps>`,`{
  vec2 s = (det.rg - 0.5) * 2.0 * (1.0 - smoothstep(20.0, 60.0, camD));
  normal = normalize((viewMatrix * vec4(s.x * 0.8, 1.0, s.y * 0.8, 0.0)).xyz);
}`)},t.customProgramCacheKey=()=>`real-lawn-ground`,t}var Io=-.004;function Lo(e,t,n=.042){let r=t*2+1,i=new Float32Array(e*r*4),o=new Float32Array(e*r*2),s=[],c=ao(4242);for(let a=0;a<e;a++){let l=a*2.39996+c()*.5,u=n*Math.sqrt((a+.5)/e),d=c(),f=a*r;for(let e=0;e<r;e++){let n=e===r-1,a=n?1:(e>>1)/t;i.set([Math.cos(l)*u,Math.sin(l)*u,l,d],(f+e)*4),o.set([a,n?0:e&1?1:-1],(f+e)*2)}for(let e=0;e<t-1;e++){let t=f+e*2;s.push(t,t+1,t+2,t+1,t+3,t+2)}let p=f+(t-1)*2;s.push(p,p+1,p+2)}let l=new a;return l.setAttribute(`position`,new ue(new Float32Array(e*r*3),3)),l.setAttribute(`normal`,new ue(new Float32Array(e*r*3),3)),l.setAttribute(`aBlade`,new ue(i,4)),l.setAttribute(`aSeg`,new ue(o,2)),l.setIndex(s),l.instanceCount=0,l}function Ro(e){let t=co[e.tier],n=jo(),r=Math.min(8,e.maxAnisotropy),i=()=>{n.uAlbedo.value=Do(`lawn-albedo`,r),n.uDetail.value=Do(`lawn-detail`,r)};i();let a=ko(()=>{i(),e.invalidate()}),o=new ke(1,1);o.rotateX(-Math.PI/2);let c=e.track(Fo(n)),l=new ie(o,c);l.receiveShadow=!0,l.position.y=Io,l.name=`real-lawn-ground`,e.scene.add(l);let u=e.track(Po(e,n)),d=[Lo(t.nearBlades,3),Lo(t.farBlades,2)].map((t,n)=>{let r=new ie(t,u);return r.receiveShadow=!0,r.castShadow=!1,r.frustumCulled=!1,r.visible=!1,r.name=n?`real-lawn-far`:`real-lawn-near`,e.scene.add(r),{geo:t,mesh:r,attr:null}}),[f,m]=d,h=new Map,g=null,_=null,b=null,x=!0,S=0,C=0,w=0,T=new Se().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),D=new Se,O=new y,k=new de,A=new je,j=new je,N=e=>{let t=1.15;return k.set(A.set(e.cx-t,0,e.cz-t),j.set(e.cx+t,.2,e.cz+t)),O.intersectsBox(k)};function P(e){for(let t of d)t.attr&&t.attr.count>=e||(t.geo.dispose(),t.attr=new E(new Float32Array(Math.ceil(e*1.15+16)*4),4),t.attr.setUsage(I),t.geo.setAttribute(`aClump`,t.attr))}function F(r,i){let a=performance.now(),o=io(i);if(o!==_){_=o,g=oo(i??{beds:[]},t.density,t.maxClumps,h);let r=g.bounds;n.uGarden.value.set(r.minX,r.minZ,r.maxX,r.maxZ);let a=so(i??{beds:[]},r);b?.dispose(),b=new s(a.data,a.w,a.h,M,v),b.unpackAlignment=1,b.wrapS=b.wrapT=p,b.magFilter=b.minFilter=ge,b.needsUpdate=!0,n.uEdge.value=b;let c=Math.hypot(r.maxX-r.minX,r.maxZ-r.minZ)/2,u=Math.max(1200,c*50);l.scale.set(u,1,u),l.position.set((r.minX+r.maxX)/2,Io,(r.minZ+r.maxZ)/2),l.updateMatrixWorld(),P(g.total),x=!0,e.invalidate()}S=performance.now()-a}function L(r){let i=go(e.uniforms.uDay.value);if(n.uTint.value.set(...i.tint),n.uDry.value=i.dry,n.uFrost.value=i.frost,n.uHeight.value=i.height,!g||!f.attr||!m.attr||(r.camera.updateMatrixWorld(),D.multiplyMatrices(r.camera.projectionMatrix,r.camera.matrixWorldInverse),!x&&D.elements.every((e,t)=>Math.abs(e-T.elements[t])<.02)))return!1;T.copy(D),x=!1,O.setFromProjectionMatrix(D);let a=mo(g.chunks,r.camera.position,N,t,f.attr.array,m.attr.array);n.uD0.value=a.d0;for(let[e,t]of[[f,a.near],[m,a.far]]){e.geo.instanceCount=t,e.mesh.visible=t>0;let n=e.attr;n.clearUpdateRanges(),t>0&&n.addUpdateRange(0,t*4),n.needsUpdate=!0}return C=a.triangles,w=a.near+a.far,!1}return{write:F,frame:L,stats:()=>({drawCalls:1+d.filter(e=>e.mesh.visible).length,triangles:C+2,instances:w,textureMB:Ao+(b?b.image.width*b.image.height/1e6:0),writeMs:S}),dispose(){e.scene.remove(l,f.mesh,m.mesh),o.dispose(),f.geo.dispose(),m.geo.dispose(),c.dispose(),u.dispose(),a(),n.uAlbedo.value?.dispose(),n.uDetail.value?.dispose(),b?.dispose()}}}var zo=[`roof-tiles`,`slate`,`render`,`brick`,`cladding`,`deck-boards`,`picket`,`slabs`,`stone-wall`,`gravel`,`sand`,`timber`,`wire-mesh`,`painted-metal`,`window-glass`,`canvas`,`brick-pavers`,`flagstones`,`bark-mulch`,`soil`,`stone`,`pool-tiles`,`shingles`,`fence-boards`],Bo=Object.fromEntries(zo.map((e,t)=>[e,t])),Vo={"roof-tiles":1.5,slate:1.2,render:1.8,brick:.9,cladding:1,"deck-boards":.9,picket:.9,slabs:1.2,"stone-wall":1.3,gravel:.8,sand:1,timber:.8,"wire-mesh":.5,"painted-metal":.8,"window-glass":1,canvas:.5,"brick-pavers":.9,flagstones:1.6,"bark-mulch":.6,soil:.7,stone:.7,"pool-tiles":.8,shingles:.9,"fence-boards":.9},Ho=()=>({uAlbedoArr:{value:null},uDetailArr:{value:null},uEnvBoost:{value:1}}),q=e=>e.toFixed(2),Uo=`
float surfLayer(float aTile, float ny, float y) {
  float tile = floor(aTile + 0.5);
  float sub = floor((aTile - tile) * 10.0 + 0.5);
  if (tile == ${q(_e.GRAVEL)} && sub == ${q(R.BARK)}) return ${q(Bo[`bark-mulch`])};
  if (tile == ${q(_e.GRAVEL)} && sub == ${q(R.SOIL)}) return ${q(Bo.soil)};
  if (tile == ${q(_e.FLAG)} && sub == ${q(R.STONE)}) return ${q(Bo.stone)};
  if (tile == ${q(_e.FLAG)} && ny > 0.9 && y < 0.3) return ${q(Bo.flagstones)};
  if (tile == ${q(_e.DECK)} && abs(ny) < 0.5) return ${q(Bo[`fence-boards`])};
  if (tile == ${q(_e.BRICK)} && ny > 0.9 && y < 0.6) return ${q(Bo[`brick-pavers`])};
  if (tile == ${q(_e.SLAB)} && sub == ${q(R.POOL_TILE)}) return ${q(Bo[`pool-tiles`])};
  if (tile == ${q(_e.SLATE)} && sub == ${q(R.SHINGLE)}) return ${q(Bo.shingles)};
  return tile;
}
`,Wo=`
float sHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float sNoise(vec2 p) {
  vec2 i = floor(p), t = fract(p);
  t = t * t * (3.0 - 2.0 * t);
  return mix(mix(sHash(i), sHash(i + vec2(1.0, 0.0)), t.x), mix(sHash(i + vec2(0.0, 1.0)), sHash(i + vec2(1.0, 1.0)), t.x), t.y);
}
`,Go=`
precision highp sampler2DArray;
uniform sampler2DArray uAlbedoArr;
uniform sampler2DArray uDetailArr;
uniform float uEnvBoost;
varying vec2 vSUv;
varying float vLayer;
varying vec3 vSWorld;
varying vec3 vSNormal;
`,Ko=`
{
  vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition);
  vec2 st0 = dFdx(vSUv), st1 = dFdy(vSUv);
  vec3 q1perp = cross(q1, normal), q0perp = cross(normal, q0);
  vec3 sT = q1perp * st0.x + q0perp * st1.x;
  vec3 sB = q1perp * st0.y + q0perp * st1.y;
  float det = max(dot(sT, sT), dot(sB, sB));
  float sc = det == 0.0 ? 0.0 : inversesqrt(det);
  vec2 m = sDetail.rg * 2.0 - 1.0;
  float mz = sqrt(max(0.05, 1.0 - dot(m, m)));
  normal = normalize(sT * (m.x * sc) + sB * (m.y * sc) + normal * mz);
}
`,qo=.65;function Jo(e,t,n){e.onBeforeCompile=e=>{Object.assign(e.uniforms,t);let r=n===`soil`;e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${r?``:`attribute float aTile;`}
varying vec2 vSUv;
varying float vLayer;
varying vec3 vSWorld;
varying vec3 vSNormal;
${r?``:Uo}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  vSWorld = (modelMatrix * vec4(position, 1.0)).xyz;
  vSNormal = normalize(mat3(modelMatrix) * normal);
${r?`  vSUv = (abs(vSNormal.y) > 0.5 ? vSWorld.xz : vec2(vSWorld.x + vSWorld.z, vSWorld.y)) / ${q(qo)};
  vLayer = ${q(Bo.soil)};`:`  vSUv = uv;
  vLayer = surfLayer(aTile, vSNormal.y, vSWorld.y);`}`);let i=`
  float sLay = floor(vLayer + 0.5);
  vec4 sAlbedo = texture(uAlbedoArr, vec3(vSUv, sLay));
  vec4 sDetail = texture(uDetailArr, vec3(vSUv, sLay));
  float sN1 = sNoise(vSWorld.xz * 1.3 + vSWorld.y * 1.7);
  float sN2 = sNoise(vSWorld.xz * 6.0 + vSWorld.y * 7.0);
`;r?i+=`
  // a second, larger sample breaks the repeat; drier and damper patches
  vec4 sMacro = texture(uAlbedoArr, vec3(vSUv.yx * 0.23 + 0.37, sLay));
  diffuseColor.rgb *= sAlbedo.rgb * (0.7 + 1.1 * sqrt(sMacro.g)) * (0.75 + 0.5 * sN1);
`:i+=`
  diffuseColor.rgb *= sAlbedo.rgb;
  float sNy = vSNormal.y;
  // the geometry's baked ground darkening is for the flat-lit views: keep half
  float sK = sNy < -0.6 ? 0.72 : sNy < 0.6 ? 0.62 + 0.38 * smoothstep(0.0, 1.3, vSWorld.y) : 1.0;
  diffuseColor.rgb *= mix(1.0, 1.0 / sK, 0.6);
  if (sLay != ${q(Bo[`window-glass`])}) {
    // uneven weathering, so no surface reads as one stamped tile
    diffuseColor.rgb *= 0.84 + 0.22 * sN1 + 0.1 * sN2;
    // splash-back grime and green damp at the foot of walls and fences
    if (abs(sNy) < 0.5) {
      float foot = (1.0 - smoothstep(0.02, 0.5, vSWorld.y - (sN2 - 0.5) * 0.22 - (sN1 - 0.5) * 0.25));
      diffuseColor.rgb *= mix(vec3(1.0), vec3(0.57, 0.53, 0.45), foot * 0.75);
    }
    // moss gathers on roofs
    if (sLay == ${q(Bo[`roof-tiles`])} || sLay == ${q(Bo.slate)} || sLay == ${q(Bo.shingles)}) {
      float moss = smoothstep(0.62, 0.85, sNoise(vSWorld.xz * 0.9 + 17.0) * 0.6 + sN2 * 0.4);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.055, 0.065, 0.02), moss * 0.55);
    }
  }
`,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${Go}\n${Wo}`).replace(`#include <map_fragment>`,i).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = roughness * sAlbedo.a;`).replace(`#include <normal_fragment_maps>`,Ko).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  if (sLay == ${q(Bo[`window-glass`])}) radiance *= max(1.0, uEnvBoost * 0.45);
#endif`).replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse *= sDetail.b;
  reflectedLight.indirectSpecular *= sDetail.b;`),n===`cutout`&&(e.fragmentShader=e.fragmentShader.replace(`#include <alphatest_fragment>`,`{
    vec2 px = vec2(textureSize(uDetailArr, 0).xy);
    float lod = max(0.0, 0.5 * log2(max(dot(dFdx(vSUv * px), dFdx(vSUv * px)), dot(dFdy(vSUv * px), dFdy(vSUv * px)))));
    diffuseColor.a = sDetail.a * (1.0 + lod * 0.2);
  }
#include <alphatest_fragment>`))},e.customProgramCacheKey=()=>`realStruct-${n}`}function Yo(e,t){let n=new me({color:`#ffffff`,roughness:1,metalness:0,vertexColors:!0});return t===`cutout`?(n.alphaTest=.45,n.side=2,n.shadowSide=2,n.alphaToCoverage=!0):(n.polygonOffset=!0,n.polygonOffsetFactor=0,n.polygonOffsetUnits=-4),Jo(n,e,t),n}function Xo(e){let t=new Te({side:2});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aTile;
varying vec2 vSUv;
varying float vLayer;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  vSUv = uv;
  vLayer = floor(aTile + 0.5);`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
precision highp sampler2DArray;
uniform sampler2DArray uDetailArr;
varying vec2 vSUv;
varying float vLayer;`).replace(`#include <alphatest_fragment>`,`if (texture(uDetailArr, vec3(vSUv, floor(vLayer + 0.5))).a < 0.45) discard;`)},t.customProgramCacheKey=()=>`realCutoutDepth`,t}function Zo(e,t){let n=new me({color:`#ffffff`,roughness:.04,metalness:0,vertexColors:!0});return n.polygonOffset=!0,n.polygonOffsetFactor=0,n.polygonOffsetUnits=-6,n.onBeforeCompile=n=>{Object.assign(n.uniforms,e,{uTime:t}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aTile;
varying vec3 vSWorld;
varying float vPool;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  vSWorld = (modelMatrix * vec4(position, 1.0)).xyz;
  vPool = abs(aTile - ${q(_e.SLAB)}) < 0.5 ? 1.0 : 0.0;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
precision highp sampler2DArray;
uniform sampler2DArray uAlbedoArr;
uniform float uEnvBoost;
uniform float uTime;
varying vec3 vSWorld;
varying float vPool;
${Wo}
// ripple slope (d height / d xz): a few drifting noise octaves
vec2 rippleSlope(vec2 p) {
  const float e = 0.06;
  vec2 s = vec2(0.0);
  float h;
  vec2 q;
  q = p * 1.7 + uTime * vec2(0.11, 0.07);
  h = sNoise(q);
  s += vec2(sNoise(q + vec2(e, 0.0)) - h, sNoise(q + vec2(0.0, e)) - h) / e * 0.03;
  q = p.yx * 4.3 + uTime * vec2(-0.19, 0.23);
  h = sNoise(q);
  s += vec2(sNoise(q + vec2(0.0, e)) - h, sNoise(q + vec2(e, 0.0)) - h) / e * 0.019;
  q = p * 11.0 + uTime * vec2(0.45, -0.31);
  h = sNoise(q);
  s += vec2(sNoise(q + vec2(e, 0.0)) - h, sNoise(q + vec2(0.0, e)) - h) / e * 0.006;
  return s;
}
// bright net of refracted sunlight on a pool floor
float caustic(vec2 p) {
  float a = sNoise(p * 3.1 + uTime * vec2(0.23, 0.17));
  float b = sNoise(p.yx * 3.7 - uTime * vec2(0.19, 0.21) + 5.0);
  return pow(1.0 - abs(a - b), 16.0);
}`).replace(`#include <color_fragment>`,`{
    vec3 toEye = normalize(cameraPosition - vSWorld);
    vec2 slope = rippleSlope(vSWorld.xz);
    if (vPool > 0.5) {
      // look through the surface onto a tiled floor 1.1 m down
      vec3 r = refract(-toEye, normalize(vec3(-slope.x, 1.0, -slope.y)), 0.75);
      float path = 1.1 / max(-r.y, 0.25);
      vec2 hit = vSWorld.xz + r.xz * path;
      vec3 floorTex = texture(uAlbedoArr, vec3(hit / 0.8, ${q(Bo[`pool-tiles`])})).rgb;
      vec3 absorb = exp(-path * vec3(1.15, 0.22, 0.13));
      diffuseColor.rgb = floorTex * absorb * (0.85 + 0.45 * caustic(hit)) + vColor.rgb * 0.12;
    } else {
      // murky garden water: what little comes back up from below
      float silt = sNoise(vSWorld.xz * 1.9) * 0.6 + sNoise(vSWorld.xz * 6.0) * 0.4;
      diffuseColor.rgb = vColor.rgb * vColor.rgb * 0.45 * (0.6 + 0.8 * silt) + vec3(0.003, 0.005, 0.003);
    }
  }`).replace(`#include <normal_fragment_maps>`,`{
    vec2 sl = rippleSlope(vSWorld.xz);
    normal = normalize((viewMatrix * vec4(normalize(vec3(-sl.x, 1.0, -sl.y)), 0.0)).xyz);
  }`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  // a little above physical: the sky is all a pond has to mirror here
  radiance *= 2.2 * max(1.0, uEnvBoost * 0.6);
#endif`)},n.customProgramCacheKey=()=>`realWater1`,n}function Qo(e){let t=new ye({color:`#b9cfc6`,roughness:.03,metalness:0,ior:1.5,transparent:!0,opacity:.1,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSWorld;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  vSWorld = (modelMatrix * vec4(position, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\nuniform float uEnvBoost;\nvarying vec3 vSWorld;\n${Wo}`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  radiance *= max(1.0, uEnvBoost * 0.18);
#endif`).replace(`#include <opaque_fragment>`,`{
    // dirt along the lower edge and faint rain runs
    float along = vSWorld.x + vSWorld.z;
    float dirt = (1.0 - smoothstep(0.42, 0.75, vSWorld.y)) * (0.4 + 0.6 * sNoise(vec2(along * 9.0, vSWorld.y * 14.0)));
    dirt += 0.25 * smoothstep(0.6, 0.9, sNoise(vec2(along * 17.0, vSWorld.y * 1.6)));
    float cosV = abs(dot(normalize(vViewPosition), normal));
    float fres = 0.04 + 0.96 * pow(1.0 - cosV, 5.0);
    float a = clamp(diffuseColor.a + dirt * 0.25, 0.0, 1.0);
    gl_FragColor = vec4(totalDiffuse * a + totalSpecular, clamp(a + fres * 0.8, 0.0, 1.0));
  }`)},t.customProgramCacheKey=()=>`realGlass1`,t}function $o(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var J=(e,t,n)=>{let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,2147483647);return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296},Y=(e,t)=>(e%t+t)%t,es=e=>e*e*(3-2*e),ts=e=>e<0?0:e>1?1:e,X=(e,t,n)=>es(ts((n-e)/(t-e))),ns=(e,t,n)=>e+(t-e)*n,Z=(e,t,n)=>[ns(e[0],t[0],n),ns(e[1],t[1],n),ns(e[2],t[2],n)],Q=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];function rs(e,t,n,r,i){let a=e*n,o=t*r,s=Math.floor(a),c=Math.floor(o),l=es(a-s),u=es(o-c),d=Y(s,n),f=Y(s+1,n),p=Y(c,r),m=Y(c+1,r);return ns(ns(J(d,p,i),J(f,p,i),l),ns(J(d,m,i),J(f,m,i),l),u)}function $(e,t,n,r,i=4,a=n){let o=0,s=.5,c=0;for(let l=0;l<i;l++)o+=s*rs(e,t,n<<l,a<<l,r+l*17),c+=s,s*=.55;return o/c}function is(e,t,n,r,i,a){let o=e*n,s=t*r,c=Math.floor(o),l=Math.floor(s),u=9,d=9,f=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let a=Y(c+t,n),p=Y(l+e,r),m=c+t+.15+.7*J(a,p,i),h=l+e+.15+.7*J(a,p,i+1),g=Math.hypot(o-m,s-h);g<u?(d=u,u=g,f=J(a,p,i+2)):g<d&&(d=g)}a.d1=u,a.d2=d,a.id=f}var as=class{h;r;g;b;rough;mask;n;steps=[];constructor(e){this.n=e;let t=e*e;this.h=new Float32Array(t),this.r=new Float32Array(t),this.g=new Float32Array(t),this.b=new Float32Array(t),this.rough=new Float32Array(t).fill(.85),this.mask=new Float32Array(t).fill(1)}set(e,t,n,r,i=1){this.h[e]=t,this.r[e]=n[0],this.g[e]=n[1],this.b[e]=n[2],this.rough[e]=r,this.mask[e]=i}each(e){let t=this.n;os(this.steps,t,4,n=>{for(let r=0;r<t;r++)e((r+.5)/t,(n+.5)/t,n*t+r)})}stamp(e,t,n,r,i,a,o,s,c,l=.5,u=0,d=1){this.steps.push(()=>this.stampNow(e,t,n,r,i,a,o,s,c,l,u,d))}stampNow(e,t,n,r,i,a,o,s,c,l,u,d){let f=this.n,p=Math.max(n,r),m=Math.cos(i),h=Math.sin(i),g=Math.floor((e-p)*f),_=Math.ceil((e+p)*f),v=Math.floor((t-p)*f),y=Math.ceil((t+p)*f);for(let i=v;i<=y;i++)for(let p=g;p<=_;p++){let g=(p+.5)/f-e,_=(i+.5)/f-t,v=(g*m+_*h)/n,y=(-g*h+_*m)/r,b=v*v+y*y;if(b>=1)continue;let x=(1-b)**l,S=a+(o-a)*x,C=Y(i,f)*f+Y(p,f);if(S<=this.h[C])continue;let w=(.78+.22*x)*(u?1+(J(p,i,d)-.5)*u:1);this.h[C]=S,this.r[C]=s[0]*w,this.g[C]=s[1]*w,this.b[C]=s[2]*w,this.rough[C]=c}}};function os(e,t,n,r){for(let i=0;i<t;i+=n)e.push(()=>{for(let e=i;e<Math.min(t,i+n);e++)r(e)})}var ss={d1:0,d2:0,id:0};function cs(e,t,n,r,i=.5){let a=t*n,o=Math.floor(a),s=e*r+o%2*i,c=Math.floor(s);return{fx:s-c,fy:a-o,row:Y(o,n),col:Y(c,r)}}function ls(e,t,n){let r=$(e,t,6,n,4,96),i=$(e,t,2,n+5,3,5),a=Math.abs(Math.sin((t*18+i*2.6)*Math.PI));return ts(r*.82+a**6*.26)}function us(e,t,n,r,i){return Q(Z([.82,.72,.6],[.7,.68,.66],X(.35,.75,$(e,t,3,i,3,5))*.8),(.72+.48*n)*(1.18-r*.55))}var ds={"roof-tiles":{ao:.03,paint(e){e.each((t,n,r)=>{let i=cs(t,n,5,6,0),a=J(i.col,i.row,3),o=i.fx<.42?Math.sin(i.fx/.42*Math.PI):0,s=i.fx>=.42?-.25*Math.sin((i.fx-.42)/.58*Math.PI):0,c=i.fx<.02||i.fx>.97?-.006:0,l=(1-i.fy)*.028,u=$(t,n,24,4),d=(o+s)*.05+l+c+u*.004+(a-.5)*.004,f=Z([.33,.105,.05],[.42,.18,.08],J(i.col,i.row,5));f=Q(f,.7+.55*a),J(i.col,i.row,7)<.07&&(f=Q(f,.55)),f=Z(f,[.09,.075,.06],X(.55,.8,$(t,n,5,11))*.6);let p=X(.68,.8,$(t,n,11,13,4));f=Z(f,[.34,.34,.24],p*.75),f=Z(f,[.06,.075,.025],X(.82,.98,i.fy)*X(.5,.75,$(t,n,9,17))*.8),f=Q(f,i.fx<.42?.9+.3*Math.sin(i.fx/.42*Math.PI*.8):.72+.28*X(.42,.75,i.fx));let m=.8+.08*Math.max(0,o);f=Q(f,(1-.7*X(m-.06,m+.04,i.fy))*(1+.22*(1-X(.04,.14,i.fy)))),i.fx<.025&&(f=Q(f,.45)),f=Q(f,.86+.28*u),e.set(r,d,f,.72+.2*p+.1*u)})}},slate:{ao:.008,paint(e){e.each((t,n,r)=>{let i=cs(t,n,9,5),a=J(i.col,i.row,21),o=rs(t,n,40,9,22)*.12,s=+(i.fx<.025),c=i.fy<o?0:(1-i.fy)*.009,l=$(t,n,20,23),u=c+l*.003+(a-.5)*.002-s*.004,d=Z([.07,.085,.1],[.115,.1,.11],J(i.col,i.row,24));d=Q(d,(.7+.6*a)*(.82+.36*l)),d=Z(d,[.2,.21,.16],X(.72,.85,$(t,n,12,25))*.5),d=Q(d,(1-.55*X(.82,1,i.fy))*(s?.4:1)),e.set(r,u,d,.45+.3*l)})}},render:{ao:.004,aoStrength:.25,paint(e){e.each((t,n,r)=>{let i=$(t,n,4,31,4),a=$(t,n,18,32,3),o=rs(t,n,190,190,33),s=X(.8,.92,rs(t,n,90,90,34)),c=i*.006+a*.0035+o*.0018-s*.0018,l=[.66,.645,.61];l=Q(l,.9+.2*i),l=Z(l,[.45,.42,.36],X(.55,.85,$(t,n,7,35,4,3))*.3),l=Q(l,.95+.1*o-s*.12),e.set(r,c,l,.88+.1*o)})}},brick:{ao:.006,paint(e){e.each((t,n,r)=>{let i=cs(t,n,12,4),a=J(i.col,i.row,41),o=$(t,n,30,42),s=(rs(t,n,60,60,43)-.5)*.07,c=Math.min(i.fx,1-i.fx)*.225+s*.02,l=Math.min(i.fy,1-i.fy)*.075+s*.02,u=X(.003,.0075,Math.min(c,l)),d=Z([.3,.085,.045],[.4,.17,.08],J(i.col,i.row,44));d=Q(d,.65+.6*a),J(i.col,i.row,45)<.1&&(d=[.12,.065,.06]),d=Q(d,.75+.5*o);let f=Q([.45,.42,.36],.75+.5*rs(t,n,130,130,46)),p=u*(.006+(a-.5)*.003+o*.003)+(1-u)*rs(t,n,90,90,47)*.002;e.set(r,p,Z(f,d,u),ns(.95,.8,u))})}},cladding:{ao:.012,paint(e){e.each((t,n,r)=>{let i=n*7,a=Y(Math.floor(i),7),o=i-Math.floor(i),s=J(a,0,51),c=t+J(a,1,52),l=ls(c,n,53+a),u=(1-o)*.016+l*.0012-(o>.96?.004:0),d=us(c,n,s,l,55);d=Q(d,(1-.55*X(.86,1,o))*(o<.05?1.12:1)),e.set(r,u,d,.7+.25*l)})}},"deck-boards":{ao:.01,aoStrength:.8,paint(e){e.each((t,n,r)=>{let i=n*6,a=Y(Math.floor(i),6),o=i-Math.floor(i),s=J(a,2,61),c=t-s-Math.floor(t-s),l=J(a,0,62),u=ls(c+l,n,63+a),d=1-X(.02,.055,Math.min(o,1-o)),f=+(c<.006||c>.994),p=Math.hypot(Math.min(Math.abs(c-.03),Math.abs(c-.97))*.9,(Math.abs(o-.5)-.22)*.15)<.006,m=X(.02,.14,Math.min(o,1-o)),h=.6*X(.8,.88,rs(c,n,9,120,64+a))*X(.5,.7,rs(c,n,4,12,65)),g=Math.max(d,f),_=g?-.012:m*.004+u*.0015-h*.002,v=us(c,n,l,u,66);v=Q(v,1-h*.4),p&&(v=[.09,.075,.065]),g&&(v=[.05,.04,.03]),e.set(r,_,v,p?.5:.68+.28*u)})}},"fence-boards":{ao:.01,aoStrength:.8,paint(e){e.each((t,n,r)=>{let i=n*7,a=Y(Math.floor(i),7),o=i-Math.floor(i),s=J(a,0,231),c=t+J(a,1,232),l=ls(c,n,233+a),u=1-X(.02,.06,Math.min(o,1-o)),d=X(.02,.16,Math.min(o,1-o)),f=c-Math.floor(c)-J(a,2,234),p=s>.45?1-X(.5,1,Math.hypot(f/.022,(o-.3-.4*J(a,3,235))/.16)):0,m=u?-.01:d*.004+l*.0018+p*8e-4,h=us(c,n,.25+.6*s,l,236);h=Z(h,[.2,.12,.065],p*.75),u&&(h=Z(h,[.06,.05,.035],u)),e.set(r,m,h,.7+.25*l)})}},picket:{ao:.008,paint(e){e.each((t,n,r)=>{let i=t*6,a=Y(Math.floor(i),6),o=i-Math.floor(i),s=Math.abs(o-.5)/.29,c=.98-.12*s,l=s<1&&n<c,u=ls(n*1+J(a,0,71),o/6+a/6,72+a),d=J(a,1,73),f=l?Math.sqrt(Math.max(0,1-s*s*s*s))*.008+u*8e-4:0,p=Q([.8,.79,.76],(.9+.2*d)*(1.08-u*.22));p=Z(p,[.3,.27,.22],X(.7,.78,$(t,n,14,74))*.8),e.set(r,f,p,.62+.3*u,+!!l)})}},slabs:{ao:.006,paint(e){e.each((t,n,r)=>{let i=t*2,a=n*2,o=J(Y(Math.floor(i),2),Y(Math.floor(a),2),81),s=i-Math.floor(i),c=a-Math.floor(a),l=X(.004,.012,Math.min(s,1-s,c,1-c)*.6),u=$(t,n,8,82,4),d=rs(t,n,160,160,83),f=l*(.008+u*.004+d*.0012),p=Q([.56,.54,.5],(.85+.3*o)*(.82+.36*u)*(.88+.24*d));p=Z(p,[.2,.22,.13],X(.62,.82,$(t,n,9,84))*.35);let m=Z([.13,.11,.08],[.08,.12,.035],X(.45,.65,rs(t,n,20,20,85)));e.set(r,f,Z(m,p,l),.82+.12*d)})}},"stone-wall":{ao:.02,paint(e){e.each((t,n,r)=>{is(t+($(t,n,7,91,3)-.5)*.07,n+($(t,n,7,92,3)-.5)*.07,4,6,93,ss);let i=ss.d2-ss.d1,a=X(.05,.13,i),o=$(t,n,14,94,4),s=a*(ts(i/.55)**.45*.025+o*.012+ss.id*.006),c=Z([.5,.45,.36],[.42,.43,.43],J(Math.floor(ss.id*997),1,95));c=Q(c,(.65+.7*ss.id)*(.7+.6*o));let l=Q([.4,.37,.31],.7+.5*rs(t,n,110,110,96));e.set(r,s,Z(l,c,a),.9)})}},gravel:{ao:.008,paint(e,t){e.each((t,n,r)=>{let i=rs(t,n,120,120,101);e.set(r,i*.002,Q([.2,.17,.12],.5+i),.95)});let n=$o(102);for(let r=0;r<2300;r++){let i=r<1900?1:1.5,a=(.006+n()*.008)*i/t,o=n(),s=o<.5?[.62,.57,.47]:o<.75?[.75,.73,.68]:o<.92?[.4,.38,.36]:[.55,.38,.25],c=(.004+n()*.008)*i;e.stamp(n(),n(),a,a*(.55+n()*.45),n()*3.14,0,c,Q(s,.65+n()*.7),.8,.45,.25,r)}}},sand:{ao:.006,aoStrength:.3,paint(e){e.each((t,n,r)=>{let i=$(t,n,5,111,4),a=rs(t,n,250,250,112),o=Math.sin((n*16+$(t,n,4,113)*5)*Math.PI*2)*.5+.5,s=i*.02+o*.002+a*.0012;e.set(r,s,Q([.72,.68,.6],(.85+.3*i)*(.75+.5*a)),.95)})}},timber:{ao:.003,aoStrength:.35,paint(e){e.each((t,n,r)=>{let i=ls(t,n,121),a=.5*X(.8,.88,rs(t,n,7,110,122))*X(.6,.8,rs(t,n,3,9,123));is(t,n,3,4,124,ss);let o=ss.id>.8?.55*(1-X(.04,.12,ss.d1)):0,s=i*.0015-a*.003+o*.001,c=us(t,n,.6,i,125);c=Q(c,(1-a*.55)*(.9+.2*$(t,n,40,126,2))),c=Z(c,[.2,.12,.06],o*.8),e.set(r,s,c,.66+.28*i)})}},"wire-mesh":{ao:.01,aoStrength:0,paint(e){e.each((t,n,r)=>{let i=(t+n)*4,a=(t-n)*4,o=Math.min(Math.abs(i-Math.round(i)),Math.abs(a-Math.round(a))),s=o<.03,c=s?Math.sqrt(Math.max(0,1-(o/.03)**2))*.002:0;e.set(r,c,[.17,.19,.19],.45,+!!s)})}},"painted-metal":{ao:.008,aoStrength:.2,paint(e){e.each((t,n,r)=>{let i=t*8,a=i-Math.floor(i),o=X(0,.18,a)*(1-X(.55,.73,a)),s=$(t,n,6,131,4,3),c=rs(t,n,150,150,132),l=X(.7,.82,$(t,n,13,133)),u=o*.006+c*4e-4+l*6e-4,d=Q([.62,.63,.63],(.88+.24*s)*(.96+.08*c));d=Z(d,[.3,.17,.09],l*.25),e.set(r,u,d,.35+.4*l+.15*s)})}},"window-glass":{ao:.01,aoStrength:0,paint(e){e.each((t,n,r)=>{let i=.5+.5*Math.sin((t*26+rs(t,n,8,3,141)*2)*Math.PI*2),a=1-X(.16,.3,Math.min(t,1-t)+(1-n)*.12),o=Q([.012,.016,.02],.5+1.2*$(t,n,3,142,3));o=Z(o,Q([.16,.15,.13],.5+.6*i),a),e.set(r,$(t,n,3,143,2)*.0015,o,.04)})}},canvas:{ao:.002,aoStrength:.3,paint(e){e.each((t,n,r)=>{let i=Math.abs(Math.sin(t*96*Math.PI))*.5+Math.abs(Math.sin(n*96*Math.PI))*.5,a=$(t,n,5,151);e.set(r,i*8e-4+a*.012,Q([.72,.71,.68],(.9+.2*a)*(.88+.16*i)),.92)})}},"brick-pavers":{ao:.006,paint(e){e.each((t,n,r)=>{let i=t*4,a=n*4,o=Math.floor(i),s=Math.floor(a),c=o+s&1,l=c?a-s:i-o,u=c?i-o:a-s,d=l<.5?0:1,f=l*2-d,p=J(Y(o,4)*2+d,Y(s,4),161),m=X(.002,.007,Math.min(Math.min(f,1-f)*.1125,Math.min(u,1-u)*.225)+(rs(t,n,70,70,162)-.5)*.003),h=$(t,n,26,163),g=Z([.3,.095,.052],[.36,.17,.09],J(Y(o,4)*2+d,Y(s,4),164));g=Q(g,(.65+.65*p)*(.72+.56*h)),g=Z(g,[.12,.13,.07],X(.62,.82,$(t,n,7,165))*.45);let _=Z([.22,.18,.11],[.07,.11,.025],X(.5,.68,$(t,n,9,166))),v=m*(.008+(p-.5)*.003+h*.002)+(1-m)*rs(t,n,110,110,167)*.003;e.set(r,v,Z(_,g,m),ns(.97,.78,m))})}},flagstones:{ao:.012,paint(e){e.each((t,n,r)=>{is(t+($(t,n,9,171,3)-.5)*.05,n+($(t,n,9,172,3)-.5)*.05,3,4,173,ss);let i=ss.d2-ss.d1,a=X(.07,.12,i),o=$(t,n,6,174,5),s=rs(t,n,170,170,175),c=a*(.012+Math.floor($(t,n,5,176,3)*9)/9*.01+s*.0012+X(.07,.3,i)*.003),l=Z([.54,.47,.36],[.44,.46,.47],J(Math.floor(ss.id*997),2,177));l=Q(l,(.72+.56*ss.id)*(.7+.6*o)*(.9+.2*s)),l=Z(l,[.62,.6,.5],X(.66,.8,$(t,n,14,178))*.4);let u=X(.42,.6,$(t,n,11,179)),d=Q(Z([.13,.095,.055],[.09,.15,.03],u),.6+.8*s),f=u*.006+s*.003;e.set(r,a>.5?c:Math.max(c,f),Z(d,l,a),ns(.97,.8,a))})}},"bark-mulch":{ao:.012,paint(e,t){e.each((t,n,r)=>{let i=rs(t,n,90,90,181);e.set(r,i*.003,Q([.16,.11,.07],.4+i),.95)});let n=$o(182);for(let r=0;r<1100;r++){let i=(.012+n()*.022)/t,a=n(),o=a<.55?[.75,.6,.48]:a<.85?[1,.75,.55]:[.5,.4,.36];e.stamp(n(),n(),i,i*(.22+n()*.25),n()*3.14,0,.004+n()*.018,Q(o,.5+n()*.65),.85,.18,.45,r)}}},soil:{ao:.012,paint(e,t){e.each((t,n,r)=>{let i=$(t,n,7,191,5),a=rs(t,n,130,130,192),o=i*.022+a*.003;e.set(r,o,Q([.62,.55,.46],.35+1.1*i*i+.5*a),.97)});let n=$o(193);for(let r=0;r<1500;r++){let i=(.003+n()*n()*.016)/t,a=.008+n()*.022;e.stamp(n(),n(),i,i*(.6+n()*.4),n()*3.14,.004,a,Q([.66,.56,.46],.45+n()*.9),.95,.55,.6,r)}for(let r=0;r<90;r++){let i=(.003+n()*.008)/t;e.stamp(n(),n(),i,i*(.6+n()*.4),n()*3.14,.012,.024+n()*.012,Q([1.5,1.6,1.7],.6+n()*.6),.75,.4,.3,r)}for(let r=0;r<120;r++){let r=(.008+n()*.012)/t;e.stamp(n(),n(),r,.0012/t,n()*3.14,.014,.026,Q([1.5,1.25,.75],.6+n()*.5),.8,.4)}}},stone:{ao:.008,paint(e){e.each((t,n,r)=>{let i=$(t,n,5,201,5),a=rs(t,n,140,140,202),o=Math.floor($(t,n,4,203,3)*10)/10,s=i*.012+o*.012+a*.0015,c=Q([.55,.52,.45],(.6+.8*i)*(.84+.32*a));c=Z(c,[.68,.67,.57],X(.62,.76,$(t,n,9,204))*.55),c=Z(c,[.11,.14,.05],X(.64,.8,$(t,n,6,205))*.6),e.set(r,s,c,.85+.1*a)})}},"pool-tiles":{ao:.003,paint(e){e.each((t,n,r)=>{let i=t*8,a=n*8,o=J(Y(Math.floor(i),8),Y(Math.floor(a),8),211),s=i-Math.floor(i),c=a-Math.floor(a),l=X(.025,.07,Math.min(s,1-s,c,1-c));e.set(r,l*.0025,Z([.4,.4,.38],Q([.6,.68,.71],.85+.3*o),l),ns(.8,.12,l))})}},shingles:{ao:.01,paint(e){e.each((t,n,r)=>{let i=n*7,a=Y(Math.floor(i),7),o=i-Math.floor(i),s=t*8+J(a,0,221)+Math.sin(t*Math.PI*6+a)*.22,c=Math.floor(s),l=s-c,u=J(Y(c,8),a,222),d=ls(n*2,t+u,223),f=+(l<.05),p=o<rs(t,n,8,7,224)*.08?.001:(1-o)*.012+d*.001-f*.005,m=Q([.55,.51,.46],(.6+.8*u)*(1.15-d*.45));m=Z(m,[.16,.2,.07],X(.66,.82,$(t,n,8,225))*.55),m=Q(m,(1-.55*X(.8,1,o))*(f?.35:1)),e.set(r,p,m,.85)})}}};function fs(e,t,n){let r=new Float32Array(e.length),i=new Float32Array(e.length),a=2*n+1,o=(e,r,i,o)=>{for(let s=0;s<t;s++){let c=s*o,l=0;for(let r=-n;r<=n;r++)l+=e[c+Y(r,t)*i];for(let o=0;o<t;o++)r[c+o*i]=l/a,l+=e[c+Y(o+n+1,t)*i]-e[c+Y(o-n,t)*i]}};return o(e,r,1,t),o(r,i,t,1),i}var ps=(()=>{let e=new Uint8Array(4097);for(let t=0;t<=4096;t++){let n=t/4096;e[t]=Math.round(255*(n<=.0031308?n*12.92:1.055*n**(1/2.4)-.055))}return e})(),ms=e=>ps[ts(e)*4096+.5|0],hs=e=>ts(e)*255+.5|0;function gs(e,t,n){let r=e.n,i=new Uint8Array(r*r*4),a=new Uint8Array(r*r*4),o;e.steps.push(()=>{o=fs(e.h,r,Math.max(2,Math.round(r/48)))});let s=n.aoStrength??.65,c=t/r;return os(e.steps,r,8,t=>{for(let l=0;l<r;l++){let u=t*r+l,d=(e.h[t*r+Y(l+1,r)]-e.h[t*r+Y(l-1,r)])/(2*c),f=(e.h[Y(t+1,r)*r+l]-e.h[Y(t-1,r)*r+l])/(2*c),p=Math.hypot(d,f,1),m=1-s*ts((o[u]-e.h[u])/n.ao),h=u*4,g=.7+.3*m;i[h]=ms(e.r[u]*g),i[h+1]=ms(e.g[u]*g),i[h+2]=ms(e.b[u]*g),i[h+3]=hs(e.rough[u]),a[h]=hs(-d/p/2+.5),a[h+1]=hs(-f/p/2+.5),a[h+2]=hs(m),a[h+3]=hs(e.mask[u])}}),{albedo:i,detail:a}}function _s(e,t){let n=ds[e],r=Vo[e],i=new as(t);n.paint(i,r);let a=gs(i,r,n);return{steps:i.steps,result:a}}var vs={full:384,light:256},ys=(e,t=zo.length)=>2*t*e*e*4*(4/3)/(1024*1024),bs={"roof-tiles":[.26,.11,.06],slate:[.08,.09,.1],brick:[.3,.14,.09],gravel:[.45,.42,.36],soil:[.35,.3,.25],"window-glass":[.03,.035,.04],"brick-pavers":[.25,.11,.07]},xs=new Map,Ss=new Map,Cs=(()=>{let e=[`render`,`roof-tiles`,`fence-boards`,`soil`,`flagstones`,`gravel`,`stone`,`timber`,`deck-boards`,`window-glass`,`stone-wall`,`brick`];return[...e,...zo.filter(t=>!e.includes(t))]})(),ws=8,Ts=6;function Es(e){if(typeof requestIdleCallback==`function`){let t=requestIdleCallback(t=>e(t.didTimeout?ws:Math.min(ws,t.timeRemaining())),{timeout:250});return()=>cancelIdleCallback(t)}let t=setTimeout(()=>e(ws),16);return()=>clearTimeout(t)}function Ds(e,t,n){let r=new Ae(new Uint8Array(e*e*4*zo.length),e,e,zo.length);return r.colorSpace=t?d:``,r.wrapS=r.wrapT=f,r.magFilter=ge,r.minFilter=xe,r.generateMipmaps=!0,r.anisotropy=n,r}function Os(e){let t=vs[e.tier],n=Math.min(e.tier===`light`?4:8,e.maxAnisotropy),r=Ds(t,!0,n),i=Ds(t,!1,n),a=t*t*4,o=r.image.data,s=i.image.data,c=(e,t)=>{o.set(t.albedo,e*a),s.set(t.detail,e*a)},l=(e,t,n,r)=>new Uint32Array(new Uint8Array([e,t,n,r]).buffer)[0],u=[];for(let e of Cs){let n=zo.indexOf(e),r=xs.get(`${e}@${t}`);if(r){c(n,r);continue}u.push(e);let i=bs[e]??[.5,.48,.45],d=e===`wire-mesh`||e===`picket`?0:255;new Uint32Array(o.buffer,n*a,t*t).fill(l(ms(i[0]),ms(i[1]),ms(i[2]),220)),new Uint32Array(s.buffer,n*a,t*t).fill(l(128,128,255,d))}let d=!1;r.onUpdate=()=>{d=!0},r.needsUpdate=!0,i.needsUpdate=!0;let f=Ho();f.uAlbedoArr.value=r,f.uDetailArr.value=i;let p=e.track(Yo(f,`opaque`)),m=e.track(Yo(f,`cutout`)),h=e.track(Yo(f,`soil`)),g=e.track(Zo(f,e.uniforms.uTime)),_=e.track(Qo(f)),v=Xo(f);m.userData.depthMaterial=v,m.onBeforeRender=(t,n,r,i,a)=>{let o=a;o.customDepthMaterial!==v&&(o.customDepthMaterial=v,t.shadowMap&&(t.shadowMap.needsUpdate=!0),e.invalidate())};let y=0,b=0,x=null,S=[],C=()=>{for(let e of[r,i]){if(d)for(let t of S)e.addLayerUpdate(t);else e.clearLayerUpdates();e.needsUpdate=!0}S.length=0,e.invalidate()},w=e=>{let n=performance.now();do{let e=u[y],n=`${e}@${t}`,r=xs.get(n);if(!r){let i=Ss.get(n);i?i.steps[i.next++]():Ss.set(n,i={..._s(e,t),next:0}),i.next>=i.steps.length&&(Ss.delete(n),xs.set(n,r=i.result))}if(r){let t=zo.indexOf(e);c(t,r),S.push(t),y++}}while(y<u.length&&performance.now()-n<e);(S.length>=Ts||y>=u.length)&&C(),b+=performance.now()-n,x=y<u.length?Es(w):null};return u.length&&(x=Es(w)),{structureOpaque:p,structureCutout:m,glass:_,paving:p,soil:h,water:g,frame(){let t=e.scene.environmentIntensity??1;return f.uEnvBoost.value=Math.min(9,Math.max(1,.8/Math.max(t,.01))),!1},stats:()=>({drawCalls:5,triangles:0,instances:0,textureMB:ys(t),writeMs:b}),dispose(){x?.();for(let e of[p,m,h,g,_,v])e.dispose();r.dispose(),i.dispose()}}}var ks=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},As=new oe(-1,1,1,-1,0,1),js=new class extends S{constructor(){super(),this.setAttribute(`position`,new h([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new h([0,2,0,0,2,0],2))}},Ms=class{constructor(e){this._mesh=new ie(js,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,As)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Ns={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new O},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Se},cameraProjectionMatrixInverse:{value:new Se},cameraWorldMatrix:{value:new Se},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new je(-1,-1,-1)},sceneBoxMax:{value:new je(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Ps={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Fs={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Is(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=Ls(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new je(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}let a=new s(i,t,t);return a.wrapS=f,a.wrapT=f,a.needsUpdate=!0,a}function Ls(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;){if(i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]!==0){a-=2,i++;continue}else r[i*t+a]=e++;a++,i--}return r}var Rs={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:zs(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new O},cameraProjectionMatrixInverse:{value:new Se},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function zs(e,t,n){let r=Bs(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function Bs(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new je(Math.cos(a),Math.sin(a),o))}return r}var Vs={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Hs=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,A=v-w+2*d,j=g-1+3*d,M=_-1+3*d,N=v-1+3*d,P=c&255,F=l&255,I=u&255,L=this.perm[P+this.perm[F+this.perm[I]]]%12,ee=this.perm[P+y+this.perm[F+b+this.perm[I+x]]]%12,te=this.perm[P+S+this.perm[F+C+this.perm[I+w]]]%12,R=this.perm[P+1+this.perm[F+1+this.perm[I+1]]]%12,ne=.6-g*g-_*_-v*v;ne<0?r=0:(ne*=ne,r=ne*ne*this._dot3(this.grad3[L],g,_,v));let re=.6-T*T-E*E-D*D;re<0?i=0:(re*=re,i=re*re*this._dot3(this.grad3[ee],T,E,D));let ie=.6-O*O-k*k-A*A;ie<0?a=0:(ie*=ie,a=ie*ie*this._dot3(this.grad3[te],O,k,A));let ae=.6-j*j-M*M-N*N;return ae<0?o=0:(ae*=ae,o=ae*ae*this._dot3(this.grad3[R],j,M,N)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,A=T>E?8:0,j=w>D?4:0,M=T>D?2:0,N=+(E>D),P=O+k+A+j+M+N,F=+(a[P][0]>=3),I=+(a[P][1]>=3),L=+(a[P][2]>=3),ee=+(a[P][3]>=3),te=+(a[P][0]>=2),R=+(a[P][1]>=2),ne=+(a[P][2]>=2),re=+(a[P][3]>=2),ie=+(a[P][0]>=1),ae=+(a[P][1]>=1),oe=+(a[P][2]>=1),se=+(a[P][3]>=1),ce=w-F+c,le=T-I+c,ue=E-L+c,de=D-ee+c,fe=w-te+2*c,pe=T-R+2*c,me=E-ne+2*c,he=D-re+2*c,ge=w-ie+3*c,_e=T-ae+3*c,ve=E-oe+3*c,ye=D-se+3*c,be=w-1+4*c,xe=T-1+4*c,Se=E-1+4*c,Ce=D-1+4*c,we=h&255,Te=g&255,Ee=_&255,De=v&255,Oe=o[we+o[Te+o[Ee+o[De]]]]%32,ke=o[we+F+o[Te+I+o[Ee+L+o[De+ee]]]]%32,Ae=o[we+te+o[Te+R+o[Ee+ne+o[De+re]]]]%32,je=o[we+ie+o[Te+ae+o[Ee+oe+o[De+se]]]]%32,Me=o[we+1+o[Te+1+o[Ee+1+o[De+1]]]]%32,Ne=.6-w*w-T*T-E*E-D*D;Ne<0?l=0:(Ne*=Ne,l=Ne*Ne*this._dot4(i[Oe],w,T,E,D));let Pe=.6-ce*ce-le*le-ue*ue-de*de;Pe<0?u=0:(Pe*=Pe,u=Pe*Pe*this._dot4(i[ke],ce,le,ue,de));let Fe=.6-fe*fe-pe*pe-me*me-he*he;Fe<0?d=0:(Fe*=Fe,d=Fe*Fe*this._dot4(i[Ae],fe,pe,me,he));let Ie=.6-ge*ge-_e*_e-ve*ve-ye*ye;Ie<0?f=0:(Ie*=Ie,f=Ie*Ie*this._dot4(i[je],ge,_e,ve,ye));let Le=.6-be*be-xe*xe-Se*Se-Ce*Ce;return Le<0?p=0:(Le*=Le,p=Le*Le*this._dot4(i[Me],be,xe,Se,Ce)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},Us=class e extends ks{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Is(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new F(this.width,this.height,{type:L,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new fe({defines:Object.assign({},Ns.defines),uniforms:m.clone(Ns.uniforms),vertexShader:Ns.vertexShader,fragmentShader:Ns.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ae,this.normalMaterial.blending=0,this.pdMaterial=new fe({defines:Object.assign({},Rs.defines),uniforms:m.clone(Rs.uniforms),vertexShader:Rs.vertexShader,fragmentShader:Rs.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new fe({defines:Object.assign({},Ps.defines),uniforms:m.clone(Ps.uniforms),vertexShader:Ps.vertexShader,fragmentShader:Ps.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new fe({uniforms:m.clone(Vs.uniforms),vertexShader:Vs.vertexShader,fragmentShader:Vs.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new fe({uniforms:m.clone(Fs.uniforms),vertexShader:Fs.vertexShader,fragmentShader:Fs.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new Ms(null),this._originalClearColor=new _,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let e=new g;e.format=P,e.type=x,this.normalRenderTarget=new F(this.width,this.height,{minFilter:se,magFilter:se,type:L,depthTexture:e})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=+!!this.normalTexture;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=zs(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Hs,n=e*e*4,r=new Uint8Array(n);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=n,o=i;r[(n*e+i)*4]=(t.noise(a,o)*.5+.5)*255,r[(n*e+i)*4+1]=(t.noise(a+e,o)*.5+.5)*255,r[(n*e+i)*4+2]=(t.noise(a,o+e)*.5+.5)*255,r[(n*e+i)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let i=new s(r,e,e,A,v);return i.wrapS=f,i.wrapT=f,i.needsUpdate=!0,i}};Us.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Ws={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Gs=class e extends ks{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new O(256,256):new O(e.x,e.y),this.clearColor=new _(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new F(i,a,{type:L,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new F(i,a,{type:L,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new F(i,a,{type:L,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Ws;this.highPassUniforms=m.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new fe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new O(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new je(1,1,1),new je(1,1,1),new je(1,1,1),new je(1,1,1),new je(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=m.clone(Vs.uniforms),this.blendMaterial=new fe({uniforms:this.copyUniforms,vertexShader:Vs.vertexShader,fragmentShader:Vs.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new _,this._oldClearAlpha=1,this._basic=new pe,this._fsQuad=new Ms(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new O(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new fe({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new O(.5,.5)},direction:{value:new O(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new fe({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Gs.BlurDirectionX=new O(1,0),Gs.BlurDirectionY=new O(0,1);var Ks={radius:.5,distanceExponent:2,thickness:.8,scale:1.1,distanceFallOff:1},qs=.5,Js={strength:.16,radius:.55,threshold:2.2},Ys=new O(1,0),Xs=new O(0,1),Zs=`
precision highp float;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
attribute vec3 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Qs=`
precision highp float;
uniform sampler2D tColor;
uniform sampler2D tAO;
uniform sampler2D tBloom;
uniform float uAO;
uniform float uBloom;
#include <tonemapping_pars_fragment>
#include <colorspace_pars_fragment>
varying vec2 vUv;
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
void main() {
  vec3 c = texture2D(tColor, vUv).rgb;
  #ifdef USE_AO
    c *= mix(1.0, texture2D(tAO, vUv).r, uAO);
  #endif
  #ifdef USE_BLOOM
    c += texture2D(tBloom, vUv).rgb * uBloom;
  #endif
  c = AgXToneMapping(c);
  vec4 o = sRGBTransferOETF(vec4(c, 1.0));
  // ±½ LSB of noise: no banding in the sky gradient
  o.rgb += (ign(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = vec4(o.rgb, 1.0);
}`;function $s(e,t,n,r){let i={w:2,h:2},a=new g(2,2,b),o=new F(2,2,{type:L,samples:r.msaa,depthBuffer:!0,stencilBuffer:!1,depthTexture:a});o.texture.name=`real.scene`;let s=r.aoSamples>0?new Us(t,n,1,1,{depthTexture:a}):null;s&&(s.output=Us.OUTPUT.Off,s.updateGtaoMaterial({...Ks,samples:r.aoSamples}),s.updatePdMaterial({radius:6,samples:r.aoSamples>=16?16:8,rings:2}));let c=r.bloom?new Gs(new O(2,2),Js.strength,Js.radius,Js.threshold):null,l=c?new Ms:null,d={tColor:{value:o.texture},tAO:{value:s?s.gtaoMap:null},tBloom:{value:c?c.renderTargetsHorizontal[0].texture:null},uAO:{value:qs},uBloom:{value:1},toneMappingExposure:{value:1}},f={SRGB_TRANSFER:``,AGX_TONE_MAPPING:``};s&&(f.USE_AO=``),c&&(f.USE_BLOOM=``);let p=new u({name:`real.final`,uniforms:d,defines:f,vertexShader:Zs,fragmentShader:Qs,depthTest:!1,depthWrite:!1,blending:0}),m=new Ms(p);function h(t){if(!c||!l)return;let n=c.highPassUniforms,r=e.autoClear;e.autoClear=!1,n.tDiffuse.value=t,n.luminosityThreshold.value=c.threshold,l.material=c.materialHighPassFilter,e.setRenderTarget(c.renderTargetBright),e.clear(),l.render(e);let i=c.renderTargetBright;for(let t=0;t<c.nMips;t++){let n=c.separableBlurMaterials[t];l.material=n,n.uniforms.colorTexture.value=i.texture,n.uniforms.direction.value=Ys,e.setRenderTarget(c.renderTargetsHorizontal[t]),e.clear(),l.render(e),n.uniforms.colorTexture.value=c.renderTargetsHorizontal[t].texture,n.uniforms.direction.value=Xs,e.setRenderTarget(c.renderTargetsVertical[t]),e.clear(),l.render(e),i=c.renderTargetsVertical[t]}let a=c.compositeMaterial;a.uniforms.bloomStrength.value=c.strength,a.uniforms.bloomRadius.value=c.radius,a.uniforms.bloomTintColors.value=c.bloomTintColors,l.material=a,e.setRenderTarget(c.renderTargetsHorizontal[0]),e.clear(),l.render(e),e.autoClear=r}return{options:r,size:i,renderScene(){e.setRenderTarget(o),e.render(t,n)},bindScene(){e.setRenderTarget(o)},finish(){s&&s.render(e,o,o,0,!1),h(o.texture),d.toneMappingExposure.value=e.toneMappingExposure,e.setRenderTarget(null),m.render(e)},setSize(e,t){e=Math.max(2,Math.round(e)),t=Math.max(2,Math.round(t)),!(e===i.w&&t===i.h)&&(i.w=e,i.h=t,o.setSize(e,t),s?.setSize(Math.max(1,Math.round(e/2)),Math.max(1,Math.round(t/2))),c?.setSize(e,t))},tune(e){e.ao!==void 0&&(d.uAO.value=e.ao),e.bloom!==void 0&&c&&(c.strength=e.bloom)},setClipBox(e){s?.setSceneClipBox(e)},dispose(){o.dispose(),a.dispose(),s?.dispose(),c?.dispose(),l?.dispose(),p.dispose(),m.dispose()}}}var ec=class e extends ie{constructor(){let t=e.SkyShader,n=new fe({name:t.name,uniforms:m.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new o(1,1,1),n),this.isSky=!0}};ec.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new je},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var tc={turbidity:4,rayleigh:1.2,mieCoefficient:.004,mieDirectionalG:.8},nc=.092,rc=.1,ic=[5804542996261093e-21,13562911419845635e-21,30265902468824876e-21],ac=[183999185144339.78,277980239196605.28,407904795438610.94],oc=1.6110731556870734,sc=1.5,cc=1e3,lc=8400,uc=1250,dc=(e,t,n)=>Math.min(n,Math.max(t,e));function fc(e){let t=dc(e,-1,1);return cc*Math.max(0,1-Math.exp(-(oc-Math.acos(t))/sc))}function pc(e,t,n=tc){let r=1-dc(1-Math.exp(t[1]/45e4),0,1),i=n.rayleigh-(1-r),a=.434*(.2*n.turbidity*1e-17),o=[ic[0]*i,ic[1]*i,ic[2]*i],s=[a*ac[0]*n.mieCoefficient,a*ac[1]*n.mieCoefficient,a*ac[2]*n.mieCoefficient],c=fc(t[1]),l=Math.acos(Math.max(0,e[1])),u=1/(Math.cos(l)+.15*(93.885-l*180/Math.PI)**-1.253),d=lc*u,f=uc*u,p=e[0]*t[0]+e[1]*t[1]+e[2]*t[2],m=3/(16*Math.PI)*(1+(p*.5+.5)**2),h=n.mieDirectionalG,g=1/(4*Math.PI)*((1-h*h)/(1-2*h*p+h*h)**1.5),_=dc((1-t[1])**5,0,1),v=[0,0,0],y=[0,3e-4,75e-5];for(let e=0;e<3;e++){let t=Math.exp(-(o[e]*d+s[e]*f)),n=(o[e]*m+s[e]*g)/(o[e]+s[e]),r=(c*n*(1-t))**1.5;r*=1+((c*n*t)**.5-1)*_;let i=.1*t;v[e]=(r+i)*.04+y[e]}return v}function mc(e,t=tc,n=1.5){let r=n*Math.PI/180,i=[0,0,0];for(let n=0;n<12;n++){let a=n/12*Math.PI*2,o=pc([Math.cos(a)*Math.cos(r),Math.sin(r),Math.sin(a)*Math.cos(r)],e,t);i[0]+=o[0]/12,i[1]+=o[1]/12,i[2]+=o[2]/12}return i}function hc(e,t=tc){let n=[0,0,0],r=0;for(let i of[8,25,45,70]){let a=i*Math.PI/180,o=Math.sin(a)*Math.cos(a);for(let i=0;i<8;i++){let s=i/8*Math.PI*2,c=pc([Math.cos(s)*Math.cos(a),Math.sin(a),Math.sin(s)*Math.cos(a)],e,t);n[0]+=c[0]*o,n[1]+=c[1]*o,n[2]+=c[2]*o,r+=o}}return[n[0]/r,n[1]/r,n[2]/r]}var gc=(e,t,n)=>{let r=dc((n-e)/(t-e),0,1);return r*r*(3-2*r)};function _c(e){if(e<=-.5)return 0;let t=Math.sin(Math.max(0,e+.5)*Math.PI/180);return Math.min(1,t*3)}function vc(e){return 1-gc(-8,3,e)}function yc(e){return(.085+.16499999999999998*gc(-12,2,e))*(1-gc(4,12,e))}function bc(e,t,n,r,i){let a=t*Math.max(0,n)/(Math.PI*Math.max(1e-4,i));return[e[0]*(a+r[0]),e[1]*(a+r[1]),e[2]*(a+r[2])]}function xc(e,t,n,r=5){return e*dc((n/Math.max(1e-4,t))**.55,1,r)}function Sc(e,t,n=1.5){let r=(t.minX+t.maxX)/2,i=(t.minZ+t.maxZ)/2,a=Math.max(1,t.maxH??0)+.5,o=Math.hypot(t.maxX-t.minX,t.maxZ-t.minZ,a)/2+40,s=e[0],c=Math.max(.02,e[1]),l=e[2],u=Math.hypot(s,c,l)||1,d=[s/u,c/u,l/u],f=d[2],p=-d[0],m=Math.hypot(f,p);m<1e-6&&(f=1,p=0,m=1);let h=[f/m,0,p/m],g=[d[1]*h[2]-d[2]*h[1],d[2]*h[0]-d[0]*h[2],d[0]*h[1]-d[1]*h[0]],_=1/0,v=-1/0,y=1/0,b=-1/0,x=1/0,S=-1/0;for(let e of[t.minX,t.maxX])for(let n of[0,a])for(let a of[t.minZ,t.maxZ]){let t=e-r,o=n,s=a-i,c=t*h[0]+o*h[1]+s*h[2],l=t*g[0]+o*g[1]+s*g[2],u=t*d[0]+o*d[1]+s*d[2];_=Math.min(_,c),v=Math.max(v,c),y=Math.min(y,l),b=Math.max(b,l),x=Math.min(x,u),S=Math.max(S,u)}let C=_-n,w=v+n,T=y-n,E=b+n;return{position:[r+d[0]*o,d[1]*o,i+d[2]*o],target:[r,0,i],left:C,right:w,top:E,bottom:T,near:Math.max(.1,o-S-n-2),far:o-x+n+2,texelM:e=>Math.max(w-C,E-T)/e}}var Cc=.68,wc=[.075,.11,.045],Tc=[.05,.085,.19],Ec=3.15,Dc=new _(`#c4bfd8`),Oc=new _(`#7f97c4`);function kc(e,t,n){e.uniforms.uSkyScale=t,e.uniforms.uNightSky=n,e.fragmentShader=e.fragmentShader.replace(`uniform float time;`,`uniform float time;
uniform float uSkyScale;
uniform vec3 uNightSky;`).replace(`gl_FragColor = vec4( texColor, 1.0 );`,`texColor += uNightSky * ( 1.0 - 0.55 * max( direction.y, 0.0 ) );
			gl_FragColor = vec4( texColor * uSkyScale, 1.0 );`),(!e.fragmentShader.includes(`uSkyScale;`)||!e.fragmentShader.includes(`texColor * uSkyScale`))&&console.warn(`[3D realistic] Sky.js changed: the sky is not scaled`)}function Ac(e,t,n){let r={value:rc},i={value:new je},a=new ec;a.name=`real.sky`,a.scale.setScalar(4e3),a.frustumCulled=!1,a.renderOrder=-10;let o=a.material,s=o.uniforms;s.turbidity.value=tc.turbidity,s.rayleigh.value=tc.rayleigh,s.mieCoefficient.value=tc.mieCoefficient,s.mieDirectionalG.value=tc.mieDirectionalG,s.cloudCoverage.value=.32,s.cloudDensity.value=.35,kc(o,r,i),t.add(a);let c=new w,l=new ec;l.scale.setScalar(1e3),l.frustumCulled=!1;let u=l.material;for(let e of Object.keys(s))e!==`showSunDisc`&&(u.uniforms[e]=s[e]);u.uniforms.showSunDisc={value:0},kc(u,r,i),c.add(l);let d=new pe({color:`#000000`,fog:!1}),f=new T(3e3,48);f.rotateX(-Math.PI/2);let p=new ie(f,d);p.position.y=-2,c.add(p);let m=new k(e),h={full:new j(n.envCube,{type:L}),quick:new j(32,{type:L})},g=new D(.5,5e3,h.full),_=null,v=0,y=0,b=0,x=!1,S=-1e9,C=new N(`#fff4e0`,3);C.name=`real.sun`,C.castShadow=!0,C.shadow.mapSize.set(n.shadowMap,n.shadowMap),C.shadow.radius=n.shadowRadius,C.shadow.bias=-25e-5,C.shadow.normalBias=.025,t.add(C,C.target);let E=new te(`#8ea4cc`,`#1f2619`,0);E.name=`real.nightFill`,t.add(E);let O=Cc,A=1,M=1,P=!0,F=!0,I=!0,ee=Cc,R=new je(.4,.8,.3).normalize();function ne(e){let t=Sc([R.x,R.y,R.z],e,1.5);C.position.set(...t.position),C.target.position.set(...t.target),C.target.updateMatrixWorld();let n=C.shadow.camera;n.left=t.left,n.right=t.right,n.top=t.top,n.bottom=t.bottom,n.near=t.near,n.far=t.far,n.updateProjectionMatrix(),I=!0}function re(n,r){let i=performance.now();g.renderTarget=n?h.quick:h.full,g.update(e,c);let a=_;_=m.fromCubemap(g.renderTarget.texture,a??void 0),a&&a!==_&&a.dispose(),t.environment=_.texture,t.environmentIntensity=nc/rc*A,v++,y=performance.now()-i,S=r}return{sun:C,toSun:R,get envUpdates(){return v},get envMs(){return y},get exposure(){return ee},get sunChanged(){return I},get envDueAt(){return b},clearSunChanged(){I=!1},setDay(e){s.time.value=e%365*1e3,b||=performance.now()},setLight(n,r){let a=n.elevationDeg,o=Math.hypot(n.toSun[0],n.toSun[2])||1,c=Math.max(-30,n.fixed?Math.asin(n.toSun[1])*(180/Math.PI):a)*Math.PI/180;R.set(n.toSun[0]/o*Math.cos(c),Math.sin(c),n.toSun[2]/o*Math.cos(c)),s.sunPosition.value.copy(R),s.showSunDisc.value=+(a>-1);let l=n.fixed?1:_c(a),u=n.fixed?0:vc(a);C.color.set(n.sunColor),C.intensity=3*M*l,F=l>.002,C.castShadow=P&&F,i.value.set(Tc[0]*u,Tc[1]*u,Tc[2]*u);let f=[R.x,R.y,R.z],p=mc(f,tc),m=t.fog;m&&m.color.setRGB((p[0]+Tc[0]*u*.8)*rc,(p[1]+Tc[1]*u*.8)*rc,(p[2]+Tc[2]*u*.8)*rc,le);let h=hc(f,tc),g=Math.PI*nc*A*(h[0]+h[1]+h[2])/3;E.intensity=n.fixed?0:Math.max(0,yc(a)-g),E.color.copy(Dc).lerp(Oc,u);let _=[(h[0]+Tc[0]*u)*rc,(h[1]+Tc[1]*u)*rc,(h[2]+Tc[2]*u)*rc],v=bc(wc,C.intensity,R.y,_,nc/rc);d.color.setRGB(v[0],v[1],v[2],le);let y=C.intensity*Math.max(0,R.y)+g+E.intensity;ee=n.fixed?O:xc(O,y,Ec),e.toneMappingExposure=ee;let w=performance.now(),T=w-S<400;x=T,b=T?Math.max(w,S+90):w,ne(r)},tune(e){e.exposure!==void 0&&(O=e.exposure),e.env!==void 0&&(A=e.env,t.environmentIntensity=nc/rc*A),e.sun!==void 0&&(M=e.sun)},setBounds(e){ne(e)},setShadows(e){P=e,C.castShadow=e&&F,I=!0},frame(e,t,n=!1){if(a.position.copy(e),!n&&(!b||t<b))return!1;let r=x;return re(r,t),x=!1,b=r?t+300:0,!0},dispose(){t.remove(a,C,C.target,E),a.geometry.dispose(),o.dispose(),l.geometry.dispose(),u.dispose(),f.dispose(),d.dispose(),h.full.dispose(),h.quick.dispose(),_?.dispose(),m.dispose(),C.shadow.map?.dispose()}}}var jc=.45,Mc=.6,Nc=.004;function Pc(e){let t=0,n=-1/0;return{get wind(){return t},step(r,i,a){a&&(n=r);let o=e>0&&r-n<1200,s=o?e:0,c=s>t?jc:Mc,l=t;t+=(s-t)*(1-Math.exp(-Math.max(0,i)/c));let u=!1;return!o&&t<Nc&&(u=l>0,t=0),{wind:t,more:o||t>0,settled:u}}}}var Fc=.35,Ic=4;function Lc(e){if(e.triangles===0)return null;let t=new S;return t.setAttribute(`position`,new h(e.position.subarray(0,e.triangles*9),3)),t.setAttribute(`normal`,new h(e.normal.subarray(0,e.triangles*9),3)),t.setAttribute(`color`,new h(e.color.subarray(0,e.triangles*9),3)),e.uv&&e.tile&&e.uv.length>=e.triangles*6&&(t.setAttribute(`uv`,new h(e.uv.subarray(0,e.triangles*6),2)),t.setAttribute(`aTile`,new h(e.tile.subarray(0,e.triangles*3),1))),t.computeBoundingSphere(),t}function Rc(e,t){let n=performance.now(),{renderer:r,scene:i,camera:a}=e,o=t.cfg;r.outputColorSpace=d,r.toneMapping=6,r.toneMappingExposure=Cc,r.shadowMap.enabled=!0,r.shadowMap.type=1,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0,r.info.autoReset=!1,r.debug.checkShaderErrors=!1;let s=[],c=!1,l=!0,u=!1,f={renderer:r,scene:i,uniforms:Me(),tier:o.tier,maxAnisotropy:r.capabilities.getMaxAnisotropy(),track:e=>(s.push(e),e),invalidate:()=>{c||(u=!0,e.invalidate())}},p=f.uniforms;p.uWind.value=0;let m=Ac(r,i,o),h=$s(r,i,a,{msaa:o.msaa,aoSamples:o.aoSamples,bloom:o.bloom}),g=Pc(Fc),_=[],v={},y=(e,t)=>{let n=null,r=performance.now();try{n=t(f)}catch(t){console.error(`[3D realistic] ${e} could not start`,t)}v[e]=Math.round(performance.now()-r),_.push({name:e,layer:n})};y(`trees`,ar),y(`herbs`,Ja),y(`grass`,Ro);let b=null,x=performance.now();try{b=Os(f)}catch(e){console.error(`[3D realistic] surfaces could not start`,e)}v.surfaces=Math.round(performance.now()-x);let S=new Set,C=(e,t,n)=>{try{return t()}catch(t){return S.has(e)||(S.add(e),console.error(`[3D realistic] ${e} failed`,t)),n}},w=f.track(new me({roughness:1,metalness:0}));w.color.setRGB(.07,.11,.04,le);let T=new ke(1,1);T.rotateX(-Math.PI/2);let E=new ie(T,w);E.name=`real.fallbackGround`,E.position.y=-.006,E.receiveShadow=!0,i.add(E);let D=()=>_.find(e=>e.name===`grass`)?.layer??null,O=[],k=null,A=``,j=0;function M(e,t){let n=JSON.stringify((t??[]).map(e=>e.lawn?null:e.shape));if(e===k&&n===A)return!1;k=e,A=n;for(let e of O)i.remove(e),e.geometry.dispose();if(O=[],!b)return!0;let r=b,a=be(e),o=a.glass&&a.glass.triangles>0,s=o?ce(a.solid):a.solid;j=s.triangles+a.cutout.triangles+a.water.triangles+(o?a.glass.triangles:0);let c=(e,t,n,r=!0)=>{let a=Lc(e);if(!a)return;let o=new ie(a,t);o.castShadow=n,o.receiveShadow=r;let s=t.userData?.depthMaterial;s&&(o.customDepthMaterial=s),i.add(o),O.push(o)};return c(s,r.structureOpaque,!0),c(a.cutout,r.structureCutout,!0),c(a.ground,r.paving,!1),c(he(t),r.soil,!1),c(a.water,r.water,!1),o&&c(a.glass,r.glass,!1,!1),l=!0,!0}let N=-1,P=0,F=-1,I=0,L=-100,ee=-1,te=-1,R={},ne=-1,re=0,ae=!1,oe=performance.now()-n,se=-1,ue=null,fe=null,pe=0,ge=new de,_e={camera:a,dt:0,time:0,moving:!1};function ve(){let e=new Set,t=t=>{t&&t.isTexture&&!t.isRenderTargetTexture&&!e.has(t)&&e.add(t)};i.traverse(e=>{let n=e.material;if(n)for(let e of Array.isArray(n)?n:[n]){for(let n of Object.values(e))t(n);let n=e.uniforms;if(n)for(let e in n)t(n[e]?.value)}});for(let t of e)C(`initTexture`,()=>r.initTexture(t),void 0)}function ye(t){let n=m.envDueAt;!n||n<=t||(window.clearTimeout(pe),pe=window.setTimeout(()=>e.invalidate(),n-t+1))}let xe={syncStatic:M,writeScene(e,t){let n=t?.conditions?.currentDay;if(Number.isFinite(n)&&n!==se){se=n,p.uDay.value=n,m.setDay(n);let e=n*2.39996%(Math.PI*2);p.uWindDir.value.set(Math.cos(e),Math.sin(e))}for(let n of _)n.layer&&C(`${n.name}.write`,()=>n.layer.write(e,t),void 0);l=!0},gardenChanged(){l=!0},gardenSettled(){l=!0},boundsChanged(e,t){ue=e,E.scale.set(t,1,t),E.position.x=(e.minX+e.maxX)/2,E.position.z=(e.minZ+e.maxZ)/2,m.setBounds(e),ge.min.set(e.minX-2,-1,e.minZ-2),ge.max.set(e.maxX+2,Math.max(3,(e.maxH??0)+2),e.maxZ+2),h.setClipBox(ge),l=!0},applyLight(e){fe=e,m.setLight(e,ue??{minX:-10,maxX:10,minZ:-10,maxZ:10,maxH:5});let t=m.sun;p.uSunDir.value.copy(m.toSun),p.uSunColor.value.copy(t.color).multiplyScalar(t.intensity),l=!0},setShowShadows(e){m.setShadows(e),l=!0},render(e){let n=g.step(e.now,e.dt,e.moving);p.uWind.value=n.wind,p.uTime.value+=e.dt,_e.dt=re===0?0:e.dt,_e.time=p.uTime.value,_e.moving=e.moving;let i=n.more,o=performance.now(),s=e=>{let t=performance.now();R[e]=Math.max(R[e]??0,t-o),o=t};for(let e of _)e.layer&&(i=C(`${e.name}.frame`,()=>e.layer.frame(_e),!1)||i,s(e.name));if(b&&(i=C(`surfaces.frame`,()=>b.frame(_e),!1)||i),s(`surfaces`),m.frame(a.position,e.now),ye(e.now),s(`sky`),re%30==0){let e=D();E.visible=!e||C(`grass.stats`,()=>e.stats().triangles,0)===0}let c=re-L>=Ic,d=n.wind>.002&&c,f=m.sun.castShadow&&(l||m.sunChanged||d||n.settled||u&&c);r.shadowMap.needsUpdate=f,l=!1,f?(u=!1,L=re):u&&m.sun.castShadow?i=!0:u=!1,m.clearSunChanged();let v=re===0?performance.now():0;r.info.reset(),h.renderScene(),s(f?`sceneWithShadow`:`scene`);let y=r.info.render.calls,x=r.info.render.triangles;return f?(I++,F=y):(N=y,P=x),N<0&&(P=x),h.finish(),s(`post`),v&&(ne=performance.now()-v),re++,ae&&te<0&&(te=performance.now()-t.t0),{more:i,ready:ae}},setSize(e,t){let n=r.getPixelRatio();h.setSize(e*n,t*n)},restore(){m.setDay(p.uDay.value),fe&&xe.applyLight(fe),l=!0,e.invalidate()},async prewarm(){let e=performance.now();m.frame(a.position,performance.now(),!0);let t=r.getRenderTarget();h.bindScene();try{let e=r.compileAsync(i,a);r.setRenderTarget(t),ve(),await e}catch(e){console.warn(`[3D realistic] shader pre-compile failed`,e)}r.setRenderTarget(t),ee=performance.now()-e,ae=!0,l=!0},tune(t){t.resetCpu&&(R={}),m.tune(t),h.tune(t),fe&&xe.applyLight(fe),e.invalidate()},stats(){let e={};for(let t of[`trees`,`herbs`,`grass`]){let n=_.find(e=>e.name===t)?.layer;e[t]=n?C(`${t}.stats`,()=>n.stats(),null):null}e.surfaces=b?C(`surfaces.stats`,()=>({...b.stats(),triangles:j}),null):null;let n=N>=0?N:Math.max(0,F);return{drawCalls:n,triangles:P,shadowMap:m.sun.castShadow?o.shadowMap:0,structureTriangles:j,real:{tier:o.tier,mainCalls:n,mainTriangles:P,shadowCalls:N>=0&&F>=0?Math.max(0,F-N):-1,shadowUpdates:I,envUpdates:m.envUpdates,envMs:+m.envMs.toFixed(2),msaa:h.options.msaa,ao:h.options.aoSamples>0,bloom:h.options.bloom,exposure:+m.exposure.toFixed(3),wind:+g.wind.toFixed(3),layers:e,chunkMs:Math.round(t.chunkMs),buildMs:Math.round(oe),makeMs:v,compileMs:Math.round(ee),firstRenderMs:Math.round(te),firstDrawMs:Math.round(ne),cpu:Object.fromEntries(Object.entries(R).map(([e,t])=>[e,+t.toFixed(1)]))}}},dispose(){c=!0,window.clearTimeout(pe);for(let e of _)e.layer&&C(`${e.name}.dispose`,()=>e.layer.dispose(),void 0);b&&C(`surfaces.dispose`,()=>b.dispose(),void 0);for(let e of O)e.geometry.dispose();O=[],T.dispose(),m.dispose(),h.dispose();for(let e of s)e.dispose()}};return xe}export{Rc as createRealLook,Ce as realTier};