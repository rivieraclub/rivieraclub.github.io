/* A chosen building stays in sight: whatever house stands between it and the eye sinks softly into the ground and comes up again. Every house has a number; a small table says how far each one has gone down. */
import * as T from './three.module.js';
export function endir({SC,bl,py,isq,mobile,calm}){
const N=1024,D=new Float32Array(N),tx=new T.DataTexture(D,N,1,T.RedFormat,T.FloatType);tx.needsUpdate=true;
const Q={no:0,H:[null],k:{value:1},t:{value:tx},n:0},ps=[];
/* a new house: its outline in plan units, its height in metres. All that is built until son() belongs to it */
Q.yeni=(f,h)=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<f.length;i+=2){a=Math.min(a,f[i]);c=Math.max(c,f[i]);b=Math.min(b,f[i+1]);d=Math.max(d,f[i+1])}
 if(Q.H.length>=N){Q.no=0;return}Q.H.push({a:a*SC,b:b*SC,c:c*SC,d:d*SC,h,s:0,w:0});Q.no=Q.H.length-1};
Q.son=()=>{Q.no=0};
const HD='attribute float aq;uniform highp sampler2D qT;uniform float qK;\n',BD=`#include <begin_vertex>
if(aq>.5&&qK>.5){float q_=texelFetch(qT,ivec2(int(aq+.5),0),0).r;if(q_>900.)transformed=vec3(0.);else if(q_>0.){
#ifdef USE_INSTANCING
transformed-=inverse(mat3(instanceMatrix))*vec3(0.,q_,0.);
#else
transformed.y-=q_;
#endif
}}`;
const vs=s=>{s.uniforms.qT=Q.t;s.uniforms.qK=Q.k;s.vertexShader=HD+s.vertexShader.replace('#include <begin_vertex>',BD)};
Q.mat=m=>{const o=m.onBeforeCompile,k=m.customProgramCacheKey;m.onBeforeCompile=(s,r)=>{o?.call(m,s,r);vs(s)};m.customProgramCacheKey=()=>k.call(m)+'q';return m};
/* the same for the shade it throws */
Q.dm=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});Q.dm.onBeforeCompile=vs;Q.dm.customProgramCacheKey=()=>'qd';
Q.geo=(g,ids)=>{const n=new T.BufferGeometry();for(const k in g.attributes)n.setAttribute(k,g.attributes[k]);n.setIndex(g.index);n.boundingSphere=g.boundingSphere;n.setAttribute('aq',new T.InstancedBufferAttribute(new Float32Array(ids),1));return n};
/* the eye looks at the foot of the building, a little to both sides of it, and at the ground just in front */
const pts=(B,x,z,e)=>{ps.length=0;const X=17.8+e,Z=40.8+e,F=40,dx=x-B.x,dz=z-B.z;for(const f of[0,F]){if(Math.abs(dx)>X+f){const s=dx>0?X+f:-X-f;for(let i=0;i<=8;i++)ps.push(B.x+s,B.z-Z+i/4*Z)}if(Math.abs(dz)>Z+f){const s=dz>0?Z+f:-Z-f;for(let i=0;i<=5;i++)ps.push(B.x-X+i/2.5*X,B.z+s)}}};
const kes=(h,x,y,z,m)=>{const a=h.a-m,b=h.b-m,c=h.c+m,d=h.d+m,t=h.h+m,y0=py()+.5;if(x>a&&x<c&&z>b&&z<d&&y<t+8)return 1;
 for(let i=0;i<ps.length;i+=2){const px=ps[i],pz=ps[i+1],dx=x-px||1e-6,dz=z-pz||1e-6,dy=y-y0;let u=(a-px)/dx,v=(c-px)/dx,lo=Math.min(u,v),hi=Math.max(u,v);u=(b-pz)/dz;v=(d-pz)/dz;lo=Math.max(lo,Math.min(u,v),0);hi=Math.min(hi,Math.max(u,v),1);if(lo<hi&&y0+dy*lo<t)return 1}return 0};
let key='',sh=0,mv=0;const TM=mobile?.8:.9;
/* b: chosen building or 0, x y z: where the eye is or is on its way to. Back: 1 while something moves, 2 when the shade has to be drawn again */
Q.step=(dt,b,x,y,z,now)=>{const H=Q.H,k=b?b+'|'+Math.round(x*2)+'|'+Math.round(y*2)+'|'+Math.round(z*2):'';
 if(k!=key){key=k;if(b){const B=bl()[b-1];pts(B,x,z,10);const p0=ps.slice();pts(B,x,z,17);const p1=ps.slice();for(let i=1;i<H.length;i++){const h=H[i],o=h.w;ps.length=0;ps.push(...(o?p1:p0));h.w=kes(h,x,y,z,o?5:1.5)}}else for(let i=1;i<H.length;i++)H[i].w=0;mv=0;for(let i=1;i<H.length;i++)if(H[i].s!=H[i].w)mv=1}
 if(!mv)return 0;let n=0;Q.n=0;for(let i=1;i<H.length;i++){const h=H[i];if(h.s!=h.w){h.s=now||calm?h.w:h.w?Math.min(1,h.s+dt/TM):Math.max(0,h.s-dt/TM);if(h.s!=h.w)n=1}if(h.s)Q.n++;D[i]=h.s>=1?1e3:h.s<=0?0:h.s*h.s*(3-2*h.s)*(h.h+7)}
 tx.needsUpdate=true;mv=n;sh+=dt;if(!n||sh>(isq.ao.value.w>.5?9:mobile?.13:.05)){sh=0;isq.en(Q);return 2}return 1};
/* how much of the ground near each spot is freed: for the soft shade at the foot of the houses */
let id=null;const W=96,md=new Uint8Array(W*W);Q.mask=new T.DataTexture(md,W,W,T.RedFormat);Q.mask.minFilter=Q.mask.magFilter=T.LinearFilter;
Q.pay=()=>{const H=Q.H;if(!id){id=new Uint16Array(W*W);const A=isq.AS*2/W;for(let j=0;j<W;j++)for(let i=0;i<W;i++){const x=isq.AX-isq.AS+(i+.5)*A,z=isq.AZ+isq.AS-(j+.5)*A;let m=60,q=0;for(let k=1;k<H.length;k++){const h=H[k],e=Math.hypot(Math.max(h.a-x,0,x-h.c),Math.max(h.b-z,0,z-h.d));if(e<m){m=e;q=k}}id[j*W+i]=q}}
 let any=0;for(let i=0;i<id.length;i++){const s=id[i]?H[id[i]].s:0;md[i]=s*s*(3-2*s)*255;if(s)any=1}Q.mask.needsUpdate=true;return any};
return Q}
