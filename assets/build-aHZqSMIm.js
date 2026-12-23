import{n as e}from"./index-BJ7OFx-D.js";import{Dt as t,Wt as n}from"./PlanCanvas-DsXpGmlg.js";import{Kt as r,lt as i,rn as a,ut as o}from"./garden-C4qkxLTT.js";import{$t as s,Bt as c,Ht as l,L as u,M as d,N as f,P as p,Qt as m,Rt as h,S as g,Ut as _,V as v,Z as y,Zt as b,_ as x,_t as S,at as C,d as w,dt as ee,f as T,ft as te,jt as E,lt as D,m as O,o as k,st as ne,tt as re,u as A,wt as j}from"./framing-BN5QlIUe.js";import{D as ie,S as M,g as N,p as ae,u as oe,v as P,x as F}from"./worldMaterials-uWg9OdOT.js";import{B as I,H as se,J as ce,N as L,O as R,R as z,V as B,a as le,c as V,d as ue,f as de,h as fe,i as H,j as pe,l as me,m as he,o as ge,p as _e,r as ve,s as ye,u as be,v as xe,y as Se}from"./hedges-BUhTW2-E.js";var Ce=()=>({position:[],normal:[],color:[],wall:[],index:[]}),we=.2,Te={side:.07,top:.06},U=6;function Ee(e,t){return e.flatMap((n,r)=>{let i=e[r+1];if(!i)return[n];let a=Math.max(1,Math.ceil(Math.hypot(i[0]-n[0],i[1]-n[1])/t-.01));return Array.from({length:a},(e,t)=>[n[0]+(i[0]-n[0])*t/a,n[1]+(i[1]-n[1])*t/a])})}var W=(e,t)=>(Ee(e,t).length-1)*(U-1)*2+(U-2)*2,G=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function De(e,t){let n=ve(Ee(e.pts,t),1);if(!n)return[];let r=Math.min(1,e.width,e.height);return n.line.map(([t,i],a)=>{let[o,s]=n.side[a],c=Math.hypot(o,s)||1,l=[o/c,0,s/c],u=e.height+(R(t/1.5+5,i/1.5)-.3)*Te.top*r,d=Math.min(we,e.width*.25,e.height*.25),f=(n,a)=>{let[c,l]=[t+o*n*e.width/2,i+s*n*e.width/2];return e.width/2+R((c+a)/1.1+17,(l-a)/1.1)*Te.side*r},p=(e,n,r)=>[t+o*e*n,r,i+s*e*n],m=e=>[l[0]*e,0,l[2]*e],h=e=>G([l[0]*e,.8,l[2]*e]);return{p:[p(1,f(1,0)-.02,-.05),p(1,f(1,1.7),u-d),p(1,f(1,1.7)-d,u),p(-1,f(-1,1.7)-d,u),p(-1,f(-1,1.7),u-d),p(-1,f(-1,0)-.02,-.05)],n:[m(1),h(1),G([l[0]*.3,1,l[2]*.3]),G([-l[0]*.3,1,-l[2]*.3]),h(-1),m(-1)],askew:c}})}var Oe=[.7,1,1.22,1.22,1,.7],ke=[[0,1,2],[2,3],[3,4,5]];function Ae(e,t,n,r){let i=De(t,n);if(i.length<2)return;let a=e.position.length/3,o=[t.seed*40,t.seed*40,t.seed*40],s=(t,n,i,a,o)=>{let s=R((t[0]+t[1])/1.3+31,(t[2]-t[1])/1.3)*.14;e.position.push(...t),e.normal.push(...n),e.color.push(r[0]*i*(1+s*1.5),r[1]*i*(1+s),r[2]*i*(1-s*.6)),e.wall.push(a,o,-1,99)};i.forEach((t,n)=>{let r=t.p.map(()=>0);for(let e=1;e<U;e++)r[e]=r[e-1]+Math.hypot((t.p[e][0]-t.p[e-1][0])/t.askew,t.p[e][1]-t.p[e-1][1],(t.p[e][2]-t.p[e-1][2])/t.askew);if(ke.forEach((e,a)=>{let[c,l]=a===1?e:[e[1],e[1]],u=i[n-1];u&&(o[a]+=Math.hypot((t.p[c][0]+t.p[l][0]-u.p[c][0]-u.p[l][0])/2,(t.p[c][2]+t.p[l][2]-u.p[c][2]-u.p[l][2])/2));for(let n of e)s(t.p[n],t.n[n],Oe[n],o[a],r[n])}),!n)return;let c=ke.flat().length,[l,u]=[a+(n-1)*c,a+n*c],d=0;for(let t of ke){for(let n=0;n+1<t.length;n++,d++)e.index.push(l+d,l+d+1,u+d,u+d,l+d+1,u+d+1);d++}});for(let t of[0,i.length-1]){let n=i[t],r=i[t?t-1:1],a=G([n.p[0][0]+n.p[5][0]-r.p[0][0]-r.p[5][0],0,n.p[0][2]+n.p[5][2]-r.p[0][2]-r.p[5][2]]),c=e.position.length/3;n.p.forEach((e,t)=>s(e,a,Oe[t]*.95,o[0]+3+(e[0]-n.p[0][0])*a[2]-(e[2]-n.p[0][2])*a[0],e[1]));for(let n=1;n+1<U;n++)e.index.push(c,...t?[c+n,c+n+1]:[c+n+1,c+n])}}function je(e,t,n){let r=De(e,t),i=pe(Math.floor(Math.abs(e.pts[0][0]*31+e.pts[0][1]*17+e.seed*1e4)*100)+3),a=()=>Math.min(.27,e.height*.16,e.width*.3)*(.8+.4*i()),o=[],s=(e,t,n)=>{let r=.02+.05*i();o.push({p:[e[0]+t[0]*r,e[1]+t[1]*r,e[2]+t[2]*r],s:a(),axis:n})},c=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],l=e=>[(e.p[2][0]+e.p[3][0])/2,(e.p[2][2]+e.p[3][2])/2];for(let[e,t]of[[1,2],[4,3]]){let a=n*i();for(let o=0;o+1<r.length;o++){let[u,d]=[r[o],r[o+1]],f=Math.hypot(d.p[t][0]-u.p[t][0],d.p[t][2]-u.p[t][2]),p=a;for(;p<f;p+=n*(.75+.5*i())){let n=p/f,r=i(),a=G(c(c(u.n[e],d.n[e],n),c(u.n[t],d.n[t],n),r)),[o,m]=[l(u),l(d)];s(c(c(u.p[e],d.p[e],n),c(u.p[t],d.p[t],n),r),a,[o[0]+(m[0]-o[0])*n,o[1]+(m[1]-o[1])*n])}a=p-f}}return o}var Me=.874,Ne=.075,Pe=`
float leafRnd(float x, float y) {
  float a = fract(x * 0.1031);
  float b = fract(y * 0.1137);
  float d = a * (b + 33.33) + b * (a + 27.17) + a;
  a = fract(a + d);
  b = fract(b + d * 1.31);
  return fract((a + b) * (a * 7.3 + 3.1) * (b * 5.7 + 11.9));
}
vec4 leavesAt(float u, float v, float px) {
  float x = u / ${Ne};
  float y = v / ${Ne};
  float soft = max(px / ${Ne}, 0.03);
  float upper = -1.0;
  float tone = 0.42;
  float under = 0.42;
  float cover = 0.0;
  float seen = 0.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      float cx = floor(x) + float(i);
      float cy = floor(y) + float(j);
      float one = leafRnd(cx + 71.0, cy + 13.0);
      float two = leafRnd(cx + 7.0, cy + 151.0);
      float turn = (one - 0.5) * 3.6;
      float dx = x - cx - 0.15 - 0.7 * two;
      float dy = y - cy - 0.15 - 0.7 * fract(one * 7.7 + two);
      float to = (dy * cos(turn) + dx * sin(turn)) / 0.95;
      float off = dx * cos(turn) - dy * sin(turn);
      float a = smoothstep(-soft, soft, 0.6 * (1.0 - to * to) - abs(off)) * (abs(to) < 1.0 ? 1.0 : 0.0);
      float order = fract(one * 3.1 + two * 5.3);
      float green = (order > 0.72 ? 1.3 : order > 0.42 ? 1.02 : order > 0.18 ? 0.8 : 0.62) * (off > 0.0 ? 1.05 : 0.93) * (0.88 + 0.12 * to);
      if (a > 0.0 && order > upper) {
        under = mix(under, tone, cover);
        upper = order;
        tone = green;
        cover = a;
        seen = one;
      } else if (a > 0.0) {
        under = mix(under, green, a * 0.5);
      }
    }
  }
  return vec4(mix(under, tone, cover), seen - 0.5, fract(seen * 13.7) - 0.5, fract(seen * 29.3) - 0.5);
}
`,Fe={oak:[`tilia_cordata`,`acer_platanoides`,`quercus_robur`],beech:[`fagus_sylvatica`,`tilia_cordata`,`acer_platanoides`],birch:[`betula_pendula`],spruce:[`picea_abies`],shrub:[`corylus_avellana`]},Ie=new Map;function Le(e){let t=Fe[e.kind]??Fe.oak,n=t[Math.min(t.length-1,Math.floor(e.seed*7919)%t.length)],i=Ie.get(n);if(i===void 0){let e=r(n);Ie.set(n,i=e?{...o(e),bloom:`none`}:null)}return i}var Re=e=>i({foliage_persistence:`woody_deciduous`},e,null),ze=e=>e<14?0:e<50?1:2;function Be(e,t){if(t===0)return e;let n=0,r=e.tubes.flatMap((e,r)=>{let i=e.pts.length===4;if(r>1&&!i||r>0&&i&&++n>(t===1?5:3))return[];let a=i?t===1&&r===0?[0,1,2,3]:[0,2,3]:[0,e.pts.length-1];return[{pts:a.map(t=>e.pts[t]),r:a.map(t=>e.r[t]),sides:r===0?5:3}]});return{...e,tubes:r}}function Ve(e,t,n){let r=t;for(let i=t;i<e.n;i++){let t=i*16,a=e.data[t+15]-Math.floor(e.data[t+15]);if(a>=n)continue;let o=r*16;e.data.copyWithin(o,t,t+16),e.data[o+3]/=Math.sqrt(n),e.data[o+15]=Math.floor(e.data[o+15])+a/n,e.sheet[r]=e.sheet[i],e.variant[r]=e.variant[i],r++}e.n=r}var He=1,K={size:.6,out:.45};function Ue(e,t,n){let r=Array.from({length:e.n},(t,n)=>e.data[n*16+7]<.5?e.data[n*16+3]:0),i=e=>r.reduce((t,n)=>t+(3**Math.max(0,Math.ceil(Math.log(e/n)/Math.log(K.size)))-1)*2,0),a=He;for(;i(a)>n&&a<20;)a*=1.04;let o=O();o.sheets=e.sheets;let s=0;return t.forEach((n,i)=>{for(;s<n;s++){let t=e.data.subarray(s*16,(s+1)*16),n=(i,c,l,u,d)=>{if(r[s]>0&&u>a){let e=[(i-t[4])/t[8],(c-t[5])/t[9],(l-t[6])/t[8]],r=Math.hypot(e[0],e[1],e[2])||1,a=Math.hypot(e[0],e[2])||1,o=[-e[2]/a,0,e[0]/a],f=[-o[2]*e[1]/r,(o[2]*e[0]-o[0]*e[2])/r,o[0]*e[1]/r];for(let e=0;e<3;e++){let t=d*1.7+s+e*Math.PI*2/3,[r,a]=[Math.cos(t)*u*K.out,Math.sin(t)*u*K.out];n(i+o[0]*r+f[0]*a,c+f[1]*a,l+o[2]*r+f[2]*a,u*K.size,d*3+e+1)}return}if((o.n+1)*16>o.data.length){let e=O({n:0,data:new Float32Array(o.data.length*2),sheet:new Int32Array(o.sheet.length*2),variant:new Uint8Array(o.variant.length*2),sheets:[]});e.data.set(o.data),e.sheet.set(o.sheet),e.variant.set(o.variant),Object.assign(o,{data:e.data,sheet:e.sheet,variant:e.variant})}let f=o.n*16;o.data.set(t,f),o.data.set([i,c,l,u],f),o.sheet[o.n]=e.sheet[s],o.variant[o.n]=e.variant[s]+d&3,o.n++};n(t[0],t[1],t[2],t[3],0)}t[i]=o.n}),o}var We={standard:{cut:[1.2,2.5,20],bunch:[.5,1,0]},nicer:{cut:[.7,1.3,20],bunch:[.33,.6,0]}},Ge=`#7d6440`,Ke={x:1e5,z:1e5,r:0,h:0,card:0};function qe(e,t,n,i,a){let s=Ce(),c=r(`carpinus_betulus`);if(!c||!t.length)return s;let l=o(c),d={...l,template:`shrub_clipped`,bloom:`none`,evergreen:!0,foliage:n===`leaf`?l.foliage:Ge},f=new u(d.foliage).toArray(),p=a.nicer?We.nicer:We.standard,m=i,h=t.filter(e=>(m-=W(e.pts,p.cut[2]))>=0);for(let t of h){let n=ze(t.d),r=W(t.pts,p.cut[2]),i=W(t.pts,p.cut[n])-r<=m;i&&(m-=W(t.pts,p.cut[n])-r);let o=i?p.cut[n]:p.cut[2];Ae(s,t,o,f);let c=p.bunch[n]?je(t,o,p.bunch[n]):[];!i||c.length*2>m||(m-=c.length*2,Ye(e,c,t,d,a))}return s}var Je=.35;function Ye(e,t,n,r,i){let a=e.n;for(let o=0;e.n-a<t.length;o++)A(e,{key:`h${n.pts[0].join()},${o}`,template:r.template,cls:`shrub`,look:r,state:`leaf`,x:0,y:0,z:0,w:n.width,h:n.height,seed:n.seed},null,i);e.n=a+t.length;let o=new u(r.foliage).getHex(h),s=e=>[16,8,0].reduce((t,n)=>t+(Math.round((e>>n&255)*Je+(o>>n&255)*(1-Je))<<n),0);t.forEach((t,r)=>{let i=(a+r)*16;e.data.set([...t.p,t.s,t.axis[0],n.height/2,t.axis[1]],i),e.data.set([n.width/2,n.height/2,.12],i+8),e.data[i+12]=s(e.data[i+12])})}function Xe(e,t){let n=e.position.length/3;if(!n)return t;let r=(e,t)=>{let n=new Float32Array(e.length+t.length);return n.set(e),n.set(t,e.length),n},i=new Uint32Array(e.index.length+t.index.length);i.set(e.index);for(let r=0;r<t.index.length;r++)i[e.index.length+r]=t.index[r]+n;return{position:r(e.position,t.position),normal:r(e.normal,t.normal),color:r(e.color,t.color),wind:r(Array(n*2).fill(0),t.wind),index:i,vertices:n+t.vertices,triangles:e.index.length/3+t.triangles}}function Ze(e,t,n,r,i=[],a=0){let o=O(),s=new Map,c=[],l=[],u=[],d=[],f=[],p=[],m=qe(o,i,t,Math.min(a,n),{nicer:r,sprites:s}),h=m.index.length/3+o.n*2,g=m.position.length/3;h&&(d.push({...Ke}),f.push(g),p.push(o.n));let _=d.length;for(let i of e){let e=Le(i);if(!e)continue;let a=e.evergreen?`leaf`:t,m={key:`${i.x.toFixed(1)},${i.z.toFixed(1)}`,template:e.template,cls:i.kind===`shrub`?`shrub`:`tree`,look:e,state:a,x:i.x,y:0,z:i.z,w:i.width,h:i.height,seed:i.seed},_=ze(i.d),v=T(e.template)?x(m,r):null,y=o.n;A(o,m,v,{nicer:r,sprites:s}),Ve(o,y,(r?[1,.85,.6]:[1,.75,.5])[_]);let b=v&&Be(v,_),S=(o.n-y)*2+(b?b.tubes.reduce((e,t)=>e+(t.pts.length-1)*t.sides*2,0):0);if(h+S>n){o.n=y;break}h+=S,g+=b?b.tubes.reduce((e,t)=>e+t.pts.length*t.sides,0):0,d.push({x:i.x,z:i.z,r:i.width/2,h:i.height,card:0}),f.push(g),p.push(o.n),b&&(c.push(b),l.push(m),u.push(a!==`bare`))}let v=Ue(o,p,n-h);for(let e=0,t=0;e<v.n;e++){for(;e>=p[t];)t++;d[t].card=Math.max(d[t].card,v.data[e*16+3])}return{wood:Xe(m,w(c,l,u)),leaves:m.wall,clumps:v,sprites:s,trees:d.length-_,crowns:d,woodEnds:f,clumpEnds:p}}var Qe=[122,121,118],$e=[160,150,130],et=[60,82,88],tt=[74,74,46],nt=[130,124,104],q=[104,124,62],rt=8;function*it(e,t,n){let r=new Uint8Array(t*t*4),i=(n.maxX-n.minX)/t;for(let a=0;a<t;a++){a%rt===rt-1&&(yield);for(let o=0;o<t;o++){let s=(a*t+o)*4,[c,l]=[n.minX+(o+.5)*i,n.minZ+(a+.5)*i],u=e[s]/255,d=e[s+1]/255,f=e[s+2]/255,p=L(.58,.85,d-f),m=L(.15,.4,d-f)*(1-p),h=L(.2,.7,f-d),g=L(.2,.9,Math.min(d,f))*.75,_=R(c/13,l/13),v=R(c/1.9+7,l/1.9),y=1+.09*_+.05*v,b=1+.03*_+.035*v;for(let e=0;e<3;e++){let t=q[e]*y*(e===2?1-.08*_:1);t+=(tt[e]*(1+.12*v)-t)*h,t+=(nt[e]*b-t)*g,t+=($e[e]*b-t)*m,t+=(Qe[e]*b-t)*p,t+=(et[e]-t)*u,r[s+e]=Math.max(0,Math.min(255,Math.round(t)))}r[s+3]=Math.round(255*(1-u)*(1-p)*(1-m)*(1-g)*(1-.7*h))}}return r}async function at(e,t,n,r){if(!e.buildings.length&&!e.ways.length&&!e.areas.length)return null;let i=ue(e,t,n)?.getContext(`2d`,{willReadFrequently:!0});return i?be(it(i.getImageData(0,0,n,n).data,n,t),r):null}var J=[[.38,.8],[.62,1],[.86,.7]],ot=.62,st=.075,ct=1.5,lt=.6,ut={high:3,out:11},dt=.6,Y=128;function ft(e){let t=[],n=[];for(let{ring:r}of e){n.push(t.length/4);let e=r.map(e=>e[0]),i=r.map(e=>e[1]),a=(Math.min(...e)+Math.max(...e))/2,o=(Math.min(...i)+Math.max(...i))/2;t.push(a,o,Math.max(...r.map(e=>Math.hypot(e[0]-a,e[1]-o))),r.length);for(let e of r)t.push(e[0],e[1],0,0)}let r=Math.max(1,Math.ceil(t.length/4/Y)),i=new Float32Array(r*Y*4);return i.set(t),{data:i,at:n,rows:r}}function pt(e,t){let n=new v(e,Y,t,E,y);return n.minFilter=n.magFilter=j,n.generateMipmaps=!1,n.needsUpdate=!0,n}var mt=(e,t)=>[e,t+.4,0,-1],ht=e=>[e.x,e.z,e.r,Math.round(e.h*20)+Math.min(.99,e.card/16)],X=e=>Number.isInteger(e)?e.toFixed(1):String(e),gt=`
uniform vec4 uKeep;
uniform vec2 uKeepTo;
uniform highp sampler2D uRings;
vec4 ringAt(int i) { return texelFetch(uRings, ivec2(i % ${Y}, i / ${Y}), 0); }
${`
bool onFoot() {
  float ox = cameraPosition.x - uKeep.x;
  float oz = cameraPosition.z - uKeep.y;
  float u = abs(ox * uKeepTo.x + oz * uKeepTo.y) - uKeep.z;
  float v = abs(oz * uKeepTo.x - ox * uKeepTo.y) - uKeep.w;
  return cameraPosition.y < ${X(ut.high)} && max(u, v) < ${X(ut.out)};
}
bool tooNear(float x, float z, float r, float h, float card) {
  float ox = x - cameraPosition.x;
  float oy = h * ${X(ot)} - cameraPosition.y;
  float oz = z - cameraPosition.z;
  float d = sqrt(ox * ox + oy * oy + oz * oz);
  return d < r + ${X(ct)} || card * projectionMatrix[1][1] > ${X(st)} * (d - r * 0.8);
}
bool treeHides(float x, float z, float r, float h) {
  float ox = x - cameraPosition.x;
  float oz = z - cameraPosition.z;
  // the crown at three heights, thrown from the camera onto the garden
  for (int i = 0; i < 3; i++) {
    float y = h * (i == 0 ? ${X(J[0][0])} : i == 1 ? ${X(J[1][0])} : ${X(J[2][0])});
    float w = r * (i == 0 ? ${X(J[0][1])} : i == 1 ? ${X(J[1][1])} : ${X(J[2][1])}) * ${X(lt)};
    float down = cameraPosition.y - y;
    if (down < 0.1 || y < ${X(dt)}) continue;
    float k = (cameraPosition.y - ${X(dt)}) / down;
    float gx = cameraPosition.x + ox * k - uKeep.x;
    float gz = cameraPosition.z + oz * k - uKeep.y;
    float u = max(abs(gx * uKeepTo.x + gz * uKeepTo.y) - uKeep.z, 0.0);
    float v = max(abs(gz * uKeepTo.x - gx * uKeepTo.y) - uKeep.w, 0.0);
    if (u * u + v * v < w * w * k * k) return true;
  }
  return false;
}
// a straight line from the camera to one of nine spots of the garden meets the house
bool houseHides(int at, float top) {
  vec4 it = ringAt(at);
  int count = int(it.w + 0.5);
  for (int s = 0; s < 9; s++) {
    float u = (s == 0 || s == 3 || s == 6 ? -0.8 : s == 1 || s == 4 || s == 7 ? 0.0 : 0.8) * uKeep.z;
    float v = (s < 3 ? -0.8 : s < 6 ? 0.0 : 0.8) * uKeep.w;
    float dx = uKeep.x + u * uKeepTo.x - v * uKeepTo.y - cameraPosition.x;
    float dz = uKeep.y + u * uKeepTo.y + v * uKeepTo.x - cameraPosition.z;
    // most houses: the line passes far from it
    float mx = it.x - cameraPosition.x;
    float mz = it.y - cameraPosition.z;
    float t = clamp((mx * dx + mz * dz) / max(dx * dx + dz * dz, 0.0001), 0.0, 1.0);
    float ex = mx - dx * t;
    float ez = mz - dz * t;
    if (ex * ex + ez * ez > it.z * it.z) continue;
    bool within = false;
    vec4 a = ringAt(at + count);
    for (int i = 1; i <= count; i++) {
      vec4 b = ringAt(at + i);
      float ax = a.x - cameraPosition.x;
      float az = a.y - cameraPosition.z;
      float sx = b.x - a.x;
      float sz = b.y - a.y;
      if ((az > 0.0) != (az + sz > 0.0) && ax - sx * az / sz > 0.0) within = !within;
      float det = dx * sz - dz * sx;
      if (abs(det) > 0.000001) {
        float go = (ax * sz - az * sx) / det;
        float on = (ax * dz - az * dx) / det;
        if (go > 0.0 && go < 1.0 && on >= 0.0 && on <= 1.0 && cameraPosition.y + (${X(dt)} - cameraPosition.y) * go < top) return true;
      }
      a = b;
    }
    if (within && cameraPosition.y < top) return true;
  }
  return false;
}
`}
bool stepsAside(vec4 who) { return onFoot() ? false : who.w < 0.0 ? houseHides(int(who.x + 0.5), who.y) : tooNear(who.x, who.y, who.z, floor(who.w) / 20.0, fract(who.w) * 16.0) || treeHides(who.x, who.y, who.z, floor(who.w) / 20.0); }
`,_t=e=>`if (stepsAside(${e})) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }`,vt=()=>({uKeep:{value:new s(0,0,0,0)},uKeepTo:{value:new b(1,0)},uRings:{value:null},uPhoto:{value:null},uPhotoBox:{value:new m(0,0,1)},uPhotoTint:{value:new s(1,1,1,1)},uReach:{value:new s(0,0,70,100)},uContact:{value:null},uBlades:{value:null}}),yt={shade:[1.3,1.24,1.14],foot:.72,window:.42},bt=(e=`gradeColor(col)`)=>`
  gl_FragColor = vec4(${e}, 1.0);
  #include <colorspace_fragment>
  gl_FragColor.rgb = applyFog(gl_FragColor.rgb, length(cameraPosition - vWorld));
`;function xt(e,t){return new c({uniforms:{...e,...t},vertexShader:`
      attribute float aSoft;
      varying vec3 vWorld;
      varying float vSoft;
      void main() {
        vWorld = position;
        vSoft = aSoft;
        gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${M}
      ${F}
      uniform sampler2D uPhoto;
      uniform sampler2D uContact;
      uniform sampler2D uBlades;
      uniform vec3 uPhotoBox;
      uniform vec4 uPhotoTint;
      uniform vec4 uReach;
      varying vec3 vWorld;
      varying float vSoft;
      float pHash(vec2 i) {
        vec3 h = fract(vec3(i.xyx) * 0.1031);
        h += dot(h, h.yzx + 33.33);
        return fract((h.x + h.y) * h.z);
      }
      float pNoise(vec2 q) {
        vec2 i = floor(q), f = fract(q);
        f *= f * (3.0 - 2.0 * f);
        return mix(mix(pHash(i), pHash(i + vec2(1.0, 0.0)), f.x), mix(pHash(i + vec2(0.0, 1.0)), pHash(i + 1.0), f.x), f.y) - 0.5;
      }
      void main() {
        vec2 p = vWorld.xz;
        float step1 = length(fwidth(p));
        vec2 uv = (p - uPhotoBox.xy) * uPhotoBox.z;
        vec4 t = texture2D(uPhoto, uv);
        float dist = length(cameraPosition - vWorld);
        // (from a garden's distance its pixels are wider than the screen's: their differences a little stronger)
        vec3 crisp = t.rgb + (t.rgb - textureLod(uPhoto, uv, 2.0).rgb) * 0.7 * (1.0 - smoothstep(50.0, 110.0, dist)) * smoothstep(7.0, 22.0, dist);
        t.rgb = clamp(crisp, t.rgb * 0.6, t.rgb * 1.5);
        // Right before the viewer one pixel of the photo is a blot as large as a hand: there it gives
        // the colour, and the paving its own grain, each size only while the screen can show it.
        float close = 1.0 - smoothstep(7.0, 22.0, dist);
        if (close > 0.0) {
          t.rgb = mix(t.rgb, textureLod(uPhoto, uv, 2.0).rgb, 0.65 * close);
          float grain = 0.34 * pNoise(p * 95.0) * (1.0 - smoothstep(0.35, 0.9, step1 * 95.0))
            + 0.3 * pNoise(p.yx * 37.0 + 7.0) * (1.0 - smoothstep(0.35, 0.9, step1 * 37.0))
            + 0.16 * pNoise(p * 9.0 + 3.0) + 0.1 * pNoise(p.yx * 1.7);
          t.rgb *= 1.0 + grain * close * (1.0 - 0.6 * t.a);
        }
        vec3 col = t.rgb * uPhotoTint.x * mix(vec3(1.0), uPhotoTint.yzw, t.a);
        // beside the garden the neighbours' green is grass too, not a blurred photo
        float near = (1.0 - smoothstep(5.0, 26.0, dist)) * t.a;
        // (laid as the lawn's close-up layer: the blades run on across the plot line)
        vec2 q = p + 1.3;
        vec4 f = texture2D(uBlades, vec2(cos(1.31) * q.x - sin(1.31) * q.y, sin(1.31) * q.x + cos(1.31) * q.y) / 1.7);
        col = mix(col, f.rgb, min(1.0, f.a * 1.2) * near * 0.6);
        float ao = groundAO(vWorld) * mix(0.3, 1.0, texture2D(uContact, uv).r);
        col *= uSunColor * max(uSunDir.y, 0.0) * lightmapAt(vWorld).r * mix(0.55, 1.0, ao) + uSkyColor * ao;
        ${bt()}
        gl_FragColor.a = smoothstep(0.0, 1.0, vSoft) * (1.0 - smoothstep(uReach.z, uReach.w, length(p - uReach.xy)));
      }
    `,side:2,fog:!1,toneMapped:!1,depthTest:!1,depthWrite:!1,transparent:!1,blending:5,blendEquation:100,blendSrc:204,blendDst:205,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201})}function St(e,t){return new c({uniforms:{...e,uKeep:t.uKeep,uKeepTo:t.uKeepTo,uRings:t.uRings},vertexShader:`
      ${gt}
      attribute vec3 color;
      attribute vec4 aWall;
      attribute vec4 aWho;
      flat varying float vHouse;
      varying vec3 vWorld;
      varying vec3 vN;
      varying vec3 vCol;
      varying vec4 vWall;
      void main() {
        ${_t(`aWho`)}
        vWorld = position;
        vN = normal;
        vCol = color;
        vWall = aWall;
        vHouse = aWho.w < 0.0 ? 1.0 : 0.0;
        gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${M}
      ${F}
      varying vec3 vWorld;
      varying vec3 vN;
      varying vec3 vCol;
      varying vec4 vWall;
      flat varying float vHouse;
      ${Pe}
      void main() {
        vec2 px = fwidth(vWall.xy);
        vec3 n = normalize(vN);
        vec3 col = vCol;
        float hedge = vWall.z < -0.5 ? 1.0 : 0.0;
        if (hedge > 0.5) {
          // its leaves, each with a tone and a lean of its own, as long as the screen can show them
          float blur = max(px.x, px.y);
          float close = 1.0 - smoothstep(0.02, 0.055, blur);
          vec4 leaf = close > 0.0 ? leavesAt(vWall.x, vWall.y, blur) : vec4(1.0);
          float tone = mix(1.0, leaf.x / ${Me.toFixed(3)}, close);
          // (young leaves are yellower, those in the dark bluer)
          col *= tone * mix(vec3(1.0), vec3(1.12, 1.0, 0.84), clamp(tone - 0.8, -0.5, 0.8));
          n = normalize(n + leaf.yzw * 0.6 * close);
        }
        // windows, faint: they give a wall its size; far away their mean tone is left
        if (vWall.z > 0.5 && vWall.y > 0.0 && vWall.y < vWall.z) {
          vec2 f = fract(vWall.xy);
          vec2 e = smoothstep(vec2(0.29, 0.3) - px, vec2(0.29, 0.3) + px, f) * (1.0 - smoothstep(vec2(0.71, 0.78) - px, vec2(0.71, 0.78) + px, f));
          float pane = mix(e.x * e.y, 0.2, smoothstep(0.25, 0.7, max(px.x, px.y)));
          col = mix(col, vec3(0.13, 0.14, 0.15), pane * ${yt.window});
        }
        // less sky at the foot of a wall and under the eaves; the sun is shaded there too
        float under = smoothstep(vWall.w - 1.1, vWall.w - 0.15, vWorld.y);
        float ao = mix(${yt.foot}, 1.0, smoothstep(-0.2, 2.4, vWorld.y)) * (1.0 - 0.35 * under);
        // (a wall and the underside of a roof get light back from the ground before them, a roof does not)
        vec3 hemi = mix(uGroundColor, uSkyColor, (vHouse > 0.5 ? max(n.y, 0.0) : n.y) * 0.5 + 0.5) * mix(vec3(1.0), vec3(${yt.shade.map(e=>e.toFixed(2)).join(`, `)}), vHouse * (1.0 - max(n.y, 0.0)));
        // (light goes round a leaf, and more sky stays in a mass of them than on a wall: as foliageLight has it)
        float lit = max(dot(n, uSunDir) + 0.32 * hedge, 0.0) / (1.0 + 0.32 * hedge);
        col *= uSunColor * lit * sunVisibility(vWorld) * (1.0 - 0.45 * under) + hemi * ao * (1.0 + 0.12 * hedge);
        ${bt(`vHouse > 0.5 ? min(col, 1.0) : gradeColor(col)`)}
      }
    `,fog:!1,toneMapped:!1})}function Ct(e,t,n){let r=N();r.uLodDist.value=1e6;let i=P(r,{a2c:n,world:e});return Object.assign(i.uniforms,{uKeep:t.uKeep,uKeepTo:t.uKeepTo,uRings:t.uRings}),i.vertexShader=i.vertexShader.replace(`void main() {`,`attribute vec4 iWho;\n${gt}\nvoid main() {\n${_t(`iWho`)}`),{material:i,card:r}}var Z={standard:{all:15e3,houses:8e3,hedges:2400,trees:90,woods:60},nicer:{all:3e4,houses:14e3,hedges:5e3,trees:170,woods:120}},wt=90,Tt=20,Et=.7,Dt=80,Q=40,Ot=e=>[[e.minX,e.minZ],[e.maxX,e.minZ],[e.maxX,e.maxZ],[e.minX,e.maxZ]];function*kt(e,t,n){let r=n?Z.nicer:Z.standard,i=se(e.plot),a=i.length?i:Ot(t),o=jt(a),s=yield*le(e.around.buildings,{dist:(e,t)=>Math.max(0,B(a,e,t)),maxTriangles:r.houses,windowsTo:0,undersidesTo:Dt});yield;let c=yield*Se(e,i.length?{minX:o.x,maxX:o.x,minZ:o.z,maxZ:o.z}:t,{nearTo:0,nearMax:0,woodMax:r.woods});yield;let l=c.far.filter(e=>!e.under).map(e=>({x:e.x,z:e.z,height:e.height,width:e.radius*2,kind:e.kind,seed:e.seed,d:Math.max(0,B(a,e.x,e.z))})).sort((e,t)=>e.d-t.d).slice(0,r.trees),u=c.hedges.flatMap(e=>At(e.pts,Tt).map(t=>({pts:t,width:e.width,height:e.height,seed:e.seed,d:Math.min(...xe(t,2).map(e=>Math.max(0,B(a,e.x,e.z))))}))).filter(e=>e.d<wt).sort((e,t)=>e.d-t.d);return{ring:a,middle:[o.x,o.z],houses:s,trees:l,hedges:u}}function At(e,t){let n=e.slice(1).map((t,n)=>Math.hypot(t[0]-e[n][0],t[1]-e[n][1])),r=n.reduce((e,t)=>e+t,0)/Math.max(1,Math.ceil(n.reduce((e,t)=>e+t,0)/t)),i=[[e[0]]],a=r;return n.forEach((t,n)=>{let[o,s]=[e[n],e[n+1]],c=0;for(;t-c>a+.05;){c+=a;let e=[o[0]+(s[0]-o[0])*c/t,o[1]+(s[1]-o[1])*c/t];i[i.length-1].push(e),i.push([e]),a=r}a-=t-c,i[i.length-1].push(s)}),i}function jt(e){let[t,n]=ye(e),r=1/0,i=-1/0,a=1/0,o=-1/0;for(let[s,c]of e){let e=s*t+c*n,l=c*t-s*n;r=Math.min(r,e),i=Math.max(i,e),a=Math.min(a,l),o=Math.max(o,l)}let s=(r+i)/2,c=(a+o)/2;return{x:s*t-c*n,z:s*n+c*t,hx:(i-r)/2,hz:(o-a)/2,cos:t,sin:n}}var Mt=e=>Q+3*e.length;function Nt(e,t,n){let r=I(e,e.map(()=>Et)),i=Array.from({length:Q},(e,r)=>[t[0]+Math.cos(r/Q*Math.PI*2)*n,t[1]+Math.sin(r/Q*Math.PI*2)*n]),a=[...i,...r,...e],o=l.triangulateShape(i.map(e=>new b(...e)),[r.map(e=>new b(...e))]).flat(),s=e.length;for(let e=0;e<s;e++){let t=Q+e,n=Q+(e+1)%s;o.push(t,n,n+s,t,n+s,t+s)}return{position:new Float32Array(a.flatMap(([e,t])=>[e,0,t])),alpha:new Float32Array(a.map((e,t)=>+(t<Q+s))),index:o}}function Pt(e,t,n){let r=_e(n,n),i=r.getContext(`2d`);if(!i)return null;let a=n/(t.maxX-t.minX);i.fillStyle=`#ffffff`,i.fillRect(0,0,n,n),i.fillStyle=i.strokeStyle=`#000000`,i.lineJoin=`round`;for(let n of e.houses.houses){i.beginPath(),n.ring.forEach(([e,n],r)=>r?i.lineTo((e-t.minX)*a,(n-t.minZ)*a):i.moveTo((e-t.minX)*a,(n-t.minZ)*a)),i.closePath(),i.globalAlpha=.6,i.fill(),i.globalAlpha=.13;for(let e of[1.4,3,5+Math.min(15,n.top)*.15])i.lineWidth=e*a,i.stroke()}i.globalAlpha=.2;for(let n of e.hedges)for(let e of[0,.5])i.beginPath(),n.pts.forEach(([e,n],r)=>r?i.lineTo((e-t.minX)*a,(n-t.minZ)*a):i.moveTo((e-t.minX)*a,(n-t.minZ)*a)),i.lineWidth=(n.width+e)*a,i.stroke();for(let n of e.trees){i.globalAlpha=.11;for(let e of[.3,.55,.8,1])i.beginPath(),i.arc((n.x-t.minX)*a,(n.z-t.minZ)*a,n.width/2*e*a,0,Math.PI*2),i.fill()}return i.globalAlpha=1,r}var $=99;function Ft(e,t){let n=new Float32Array(t.length),r=t.slice(),i=new Map;for(let t=0;t*3<r.length;t++)e.info[t*4+3]<$&&!i.has(e.info[t*4])&&i.set(e.info[t*4],t);for(let n=0;n*3<r.length;n++){let a=e.houses[e.info[n*4]];if(e.info[n*4+1]!==H.board||e.info[n*4+3]<$||a.roofFrom===a.roofTo)continue;let[o,s]=e.normal[n*3+1]<0?[.5,.45]:[.6,.22];for(let c=0;c<3;c++)r[n*3+c]=t[a.roofFrom*3+c]*o+t[(i.get(e.info[n*4])??a.roofFrom)*3+c]*s}for(let e=0;e<r.length;e+=3){let t=.2126*r[e]+.7152*r[e+1]+.0722*r[e+2];for(let i=0;i<3;i++)n[e+i]=(t+(r[e+i]-t)*.62)*.86+.03*(1-t)}return n}function It(e){let t=e.position.length/3,n=new Float32Array(t*4);for(let e=0;e<t;e++)n[e*4+3]=$;let r=t=>e.info[t*4+1]===H.plaster||e.info[t*4+1]===H.board;for(let i=0;i+3<t;){let a=e.info[i*4+3];if(!r(i)||a>=$){i++;continue}let o=i+4,s=Math.max(e.uv[i*2],e.uv[i*2+2]),c=Math.min(e.info[i*4+3],e.info[i*4+7]);for(;o+3<t&&r(o)&&e.info[o*4+3]<$&&e.normal[o*3]===e.normal[i*3]&&Math.abs(e.uv[o*2+2]-s)<.001&&s>0;)s=e.uv[o*2],c=Math.min(c,e.info[o*4+3],e.info[o*4+7]),o+=4;let l=e.houses[e.info[i*4]],u=e.info[i*4+1]===H.board||e.info[i*4+2]===0||!l||Math.abs(z(l.ring))/2<28||s<2.4||c<2.2,d=Math.max(1,Math.round((s-.6)/2.7)),f=V(c);for(let t=i;t<o;t++){let r=e.uv[t*2+1];u||(n[t*4]=e.uv[t*2]/s*d,n[t*4+1]=r/c*f,n[t*4+2]=f),n[t*4+3]=e.info[t*4+3]}i=o}return n}function Lt(e,t,n,r,i){let{wood:a}=i,o=e.position.length/3,s=a.position.length/3,c=(e,t)=>{let n=new Float32Array(e.length+t.length);return n.set(e),n.set(t,e.length),n},l=new Float32Array(s*4);for(let e=0;e<s;e++)l[e*4+3]=$;l.set(i.leaves);let u=new Uint32Array(e.index.length+a.index.length);u.set(e.index);for(let t=0;t<a.index.length;t++)u[e.index.length+t]=a.index[t]+o;let d=new Float32Array((o+s)*4);for(let n=0;n<o;n++){let r=e.info[n*4];d.set(mt(t[r],e.houses[r].top),n*4)}for(let e=0,t=0;e<s;e++){for(;e>=i.woodEnds[t];)t++;d.set(ht(i.crowns[t]),(o+e)*4)}return{who:d,position:c(e.position,a.position),normal:c(e.normal,a.normal),color:c(n,a.color),wall:c(r,l),index:u}}var Rt={phone:1024,else:1792},zt={phone:256,else:512},Bt=256,Vt={phone:768,else:1024},Ht=34,Ut=e=>e.conditions?.currentDay??a.currentDay,Wt=1500;function Gt(r,i,a){let o=new AbortController,s=r.high?Z.nicer:Z.standard,c=e().phone,l=new re;l.name=`place`;let y=vt(),b=[],x=e=>(b.push(e),e),w=i,T=null,E=[];async function O(...e){await Promise.all(e.map(e=>r.renderer.compileAsync(e,r.camera,r.scene).catch(()=>{}))),!o.signal.aborted&&(l.add(...e),l.parent||r.scene.add(l),r.invalidate())}let A=(e,t,n)=>{let r=new S(e,t);return r.renderOrder=n,r.matrixAutoUpdate=!1,r},j=A(new f,x(St(r.world,y)),1),M=Ct(r.world,y,r.a2c),N=A(new f,x(M.material),1),P=new Float32Array,F=new Float32Array,I=null;function se(){if(!T||!I)return;let e=Lt(T.houses,E,P,F,I.it),t=new f;t.setAttribute(`position`,new d(e.position,3)),t.setAttribute(`normal`,new d(e.normal,3)),t.setAttribute(`color`,new d(e.color,3)),t.setAttribute(`aWall`,new d(e.wall,4)),t.setAttribute(`aWho`,new d(e.who,4)),t.setIndex(new d(e.index,1)),t.computeBoundingSphere(),j.geometry.dispose(),j.geometry=t,j.visible=e.index.length>0}let L=g(r.high),R=new Map,z=null;async function B(e){if(!z){let e=document.createElement(`canvas`);e.width=e.height=L*2;let t=x(new p(e));t.colorSpace=h,t.premultiplyAlpha=!0,t.minFilter=te,t.magFilter=ee,z={c:e,tex:t},M.card.map.value=t,M.card.uAtlasSize.value=L*2}let{c:t,tex:r}=z;for(let[i,a]of e){if(R.has(i)||R.size>3)continue;let e=await n.ensure(ie(a));if(o.signal.aborted)return;let s=R.size;t.getContext(`2d`)?.drawImage(e.bitmap,(s&1)*L,(s>>1)*L,L,L),R.set(i,s),r.needsUpdate=!0}}function le(e){let t=e.clumps,n=ae(),r=new ne(t.data.slice(0,t.n*16),16,1);[`iA`,`iB`,`iC`,`iD`].forEach((e,t)=>n.setAttribute(e,new D(r,4,t*4)));let i=new Float32Array(t.n*4),a=new Float32Array(t.n*4),o=0,s=0,[c,l]=T.middle;for(let n=0;n<t.n;n++){let r=n*16;for(;n>=e.clumpEnds[o];)o++;a.set(ht(e.crowns[o]),n*4),s=Math.max(s,Math.hypot(t.data[r]-c,t.data[r+1],t.data[r+2]-l)+t.data[r+3]*2);let u=R.get(t.sheets[t.sheet[n]]);if(u===void 0)continue;let d=t.variant[n];i.set([((u&1)+(d&1)/2)/2,(1-(u>>1)+(d>>1)/2)/2,.25,.25],n*4)}n.setAttribute(`iUv`,new C(i,4)),n.setAttribute(`iWho`,new C(a,4)),n.instanceCount=t.n,n.boundingSphere=new _(new m(c,0,l),s),N.geometry.dispose(),N.geometry=n,N.visible=t.n>0}let V=!1;async function ue(){if(!(!T||V)){V=!0;try{for(let e=Re(Ut(w));I?.state!==e;e=Re(Ut(w))){let t=Ze(T.trees,e,s.all-T.houses.index.length/3-Mt(T.ring),r.high,T.hedges,s.hedges);if(await B(t.sprites),o.signal.aborted)return;I={state:e,it:t},le(t),se(),j.parent&&!N.parent&&await O(N),r.invalidate()}}finally{V=!1}}}let H=null;function pe(){if(!H)return;let e=new u(t(Ut(w)));if(H===`painted`){let t=new u().setRGB(q[0]/255,q[1]/255,q[2]/255,h);y.uPhotoTint.value.set(1,e.r*.92/t.r,e.g*.92/t.g,e.b*.92/t.b);return}let n=he(H,[e.r,e.g,e.b]);y.uPhotoTint.value.set(n.gain,...n.green)}async function _e(e){let t=c?Vt.phone:Vt.else,n=await at(a.around,e,t,o.signal);return n&&{sharp:n,w:t,h:t,rect:e,px:null,n:0,mean:`painted`}}async function ve(e,t,n){let i=await n.catch(()=>null);if(o.signal.aborted)return;let s=e.trees.slice(0,I?.it.trees||void 0).map((e,t)=>({id:`${t}`,xM:e.x,yM:e.z,heightM:e.height,crownM:e.width,conifer:e.kind===`spruce`,measured:!0})),l=i?await me(i,{...a.around,trees:s},c?zt.phone:zt.else,o.signal):await _e(t);if(!l)return;let{rect:u}=l,m=u.maxX-u.minX,g=r.renderer.capabilities.getMaxAnisotropy(),_=x(new v(l.sharp,l.w,l.h));_.colorSpace=h,_.anisotropy=Math.min(r.high?8:4,g),_.magFilter=ee,_.minFilter=te,_.generateMipmaps=!0,_.needsUpdate=!0;let b=Pt(e,u,Bt);if(!b)return;let S=x(new p(b));S.colorSpace=``,S.flipY=!1,S.generateMipmaps=!1,S.minFilter=ee;let[C,w]=e.middle,E=Math.min(C-u.minX,u.maxX-C,w-u.minZ,u.maxZ-w)-1,D=Nt(e.ring,e.middle,E),k=new f;if(k.setAttribute(`position`,new d(D.position,3)),k.setAttribute(`aSoft`,new d(D.alpha,1)),k.setIndex(D.index),y.uPhoto.value=_,y.uContact.value=S,y.uBlades.value=oe(Math.min(r.high?8:4,g)),y.uPhotoBox.value.set(u.minX,u.minZ,1/m),y.uReach.value.set(C,w,Math.max(E*.4,E-Ht),E-1),H=l.mean,pe(),r.renderer.initTexture(_),await O(A(x(k),x(xt(r.world,y)),-1.5)),o.signal.aborted||!l.px)return;let ne=T.houses.color.slice();ge(T.houses,l.px,l.n,u,y.uPhotoTint.value.x,ne),P=Ft(T.houses,ne),se(),r.invalidate()}async function ye(){let e=k(w),t=await be(kt(a,e,r.high),o.signal);if(!t||o.signal.aborted)return;T=t;let n=fe(ce(e),t.ring,92),i=de(a,n,c?Rt.phone:Rt.else,o.signal);i.catch(()=>{});let s=jt(t.ring);y.uKeep.value.set(s.x,s.z,s.hx,s.hz),y.uKeepTo.value.set(s.cos,s.sin);let l=ft(t.houses.houses);E=l.at,y.uRings.value=x(pt(l.data,l.rows)),P=Ft(t.houses,t.houses.color),F=It(t.houses),await Promise.race([ue().catch(()=>{}),new Promise(e=>setTimeout(e,Wt))]),!o.signal.aborted&&(I?await O(j,N):(I={state:`leaf`,it:Ze([],`leaf`,0,r.high)},se(),await O(j),I.it.clumps.n>0&&!N.parent&&!o.signal.aborted&&await O(N)),!o.signal.aborted&&await ve(t,n,i))}return ye().catch(()=>{}),{garden(e){w=e,pe(),I&&Re(Ut(e))!==I.state&&ue().catch(()=>{})},dispose(){o.abort(),r.scene.remove(l),j.geometry.dispose(),N.geometry.dispose();for(let e of b)e.dispose()}}}export{Gt as buildPlace};