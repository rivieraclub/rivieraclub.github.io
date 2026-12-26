/* people and bicycles: a few models loaded once, posed on the graphics chip, repeated in other clothes; simple copies far away, none out of view */
import * as T from './three.module.js';
export const adamPx=()=>fetch('adam.dat').then(r=>new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
export function adam({YOL,SC,mobile,lampLit,U,SU,sdT,BIAS,YX,ql,bin}){
const PI=Math.PI,H=new Uint32Array(bin,0,1)[0],M=JSON.parse(new TextDecoder().decode(new Uint8Array(bin,4,H))),B0=4+H,un=v=>({value:v});
let sd=11;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},rr=(a,b)=>a+(b-a)*rnd(),pick=a=>a[(rnd()*a.length)|0];
/* the poses: one row for each frame of each movement, three texels a bone */
const an=M.an,tx=(()=>{const n=an.nc*an.nf*an.nb,a=new Uint16Array(bin,B0+an.o,n*12),t=new T.DataTexture(a,an.nb*3,an.nc*an.nf,T.RGBAFormat,T.HalfFloatType);t.minFilter=t.magFilter=T.NearestFilter;t.needsUpdate=true;return t})();
const SKIN=`attribute vec4 aB,aW,iP,iQ;uniform sampler2D aT;
mat4 bM(float b,int r){int x=int(b+.5)*3;vec4 a=texelFetch(aT,ivec2(x,r),0),c=texelFetch(aT,ivec2(x+1,r),0),d=texelFetch(aT,ivec2(x+2,r),0);return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
mat4 pose(){float f=mod(iQ.x,${an.nf}.),q=floor(f);int o=int(iQ.z+.5)*${an.nf},r0=o+int(q);float k=f-q;mat4 m=(bM(aB.x,r0)*aW.x+bM(aB.y,r0)*aW.y
#ifdef FINE
+bM(aB.z,r0)*aW.z+bM(aB.w,r0)*aW.w
#endif
);
#ifdef FINE
int r1=o+int(mod(q+1.,${an.nf}.));m=m*(1.-k)+(bM(aB.x,r1)*aW.x+bM(aB.y,r1)*aW.y+bM(aB.z,r1)*aW.z+bM(aB.w,r1)*aW.w)*k;
#else
m/=aW.x+aW.y;
#endif
return m;}
vec3 put(vec3 p){p*=iQ.w;return vec3(iP.x+p.x*iP.w+p.z*iP.z,iQ.y+p.y,iP.y-p.x*iP.z+p.z*iP.w);}
vec3 trn(vec3 p){return vec3(p.x*iP.w+p.z*iP.z,p.y,-p.x*iP.z+p.z*iP.w);}
`;
/* nobody is shown very near: a person who would fill about half of the screen melts away, because at that size the face and the clothes are too simple */
const uK=un(1);const mk=fine=>{const m=new T.MeshStandardMaterial({color:0xffffff,roughness:.82,metalness:0,envMapIntensity:.75,side:T.DoubleSide});if(fine)m.defines={...m.defines,FINE:1};m.onBeforeCompile=s=>{s.uniforms.aT=un(tx);s.uniforms.uK=uK;
  s.vertexShader='#define PEOPLE\n'+SKIN+'attribute float aO;attribute vec4 aC,iK;attribute vec2 iL;uniform float uK;varying float vF;varying vec4 vK;vec3 rgb(float c){return vec3(floor(c/65536.),mod(floor(c/256.),256.),mod(c,256.))/255.;}\n'+s.vertexShader
   .replace('#include <beginnormal_vertex>','mat4 pM=pose();vec3 objectNormal=trn(normalize(mat3(pM)*normal));')
   .replace('#include <begin_vertex>',`vec3 transformed=put((pM*vec4(position*2.2,1.)).xyz);vF=smoothstep(.33,.45,uK/max(.5,distance(cameraPosition,vec3(iP.x,iQ.y+.9,iP.y))));{int s=int(aC.w*255.+.5);vec3 c=s==0?rgb(iK.x):s==1?rgb(iK.y):s==2?rgb(iK.z):s==3?rgb(iL.y):s==4?rgb(iK.w):s==6?rgb(iL.x):vec3(1.);vK=vec4(pow(c*aC.rgb,vec3(2.2)),aO);}`);
  s.fragmentShader='varying vec4 vK;varying float vF;\n'+s.fragmentShader.replace('#include <color_fragment>','if(vF>0.&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))<vF)discard;diffuseColor.rgb=vK.rgb*mix(.42,1.,vK.a);')};m.customProgramCacheKey=()=>'adam'+fine;return lampLit(m,'.10',.85)};
const mat=[mk(true),mk(false)];
/* the shade a person throws on the ground: the same body laid flat along the light. Its depth is worked out from the ground alone, so parts that overlap never darken twice */
const mSh=new T.ShaderMaterial({uniforms:{uK,aT:un(tx),sd:SU.sd,sm:SU.sm,uN:U.uN,sdT:un(sdT),uI:un(new T.Matrix4()),uP:un(new T.Matrix4()),vp:un(new T.Vector4())},vertexShader:SKIN+`uniform vec3 sd;uniform float uN,uK;varying vec4 vW;varying float vH,vF;void main(){vF=smoothstep(.33,.45,uK/max(.5,distance(cameraPosition,vec3(iP.x,iQ.y+.9,iP.y))));vec3 p=put((pose()*vec4(position*2.2,1.)).xyz);vec3 d=normalize(sd);d.y=max(d.y,.30);d=mix(d,vec3(.12,1.,.08),uN);float h=max(p.y-iQ.y,0.);p-=d*(h/d.y);p.y=iQ.y+.022;vH=h;vW=vec4(p,iQ.y);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
 fragmentShader:`precision highp sampler2DShadow;uniform mat4 sm,uI,uP;uniform vec4 vp;uniform float uN;uniform sampler2DShadow sdT;varying vec4 vW;varying float vH,vF;void main(){/* from the pixel alone, so every part of the body gives the very same number */vec4 n=uI*vec4((gl_FragCoord.xy-vp.xy)/vp.zw*2.-1.,1.,1.);vec3 r=n.xyz/n.w-cameraPosition;r*=(vW.w+.022-cameraPosition.y)/r.y;vec4 c=uP*vec4(cameraPosition+r,1.);float d=c.z/c.w*.5+.5;gl_FragDepth=clamp(d-(abs(dFdx(d))+abs(dFdy(d)))*7.-2e-6,0.,1.);
 vec4 q=sm*vec4(vW.xyz+vec3(0.,.28,0.),1.);q.xyz/=q.w;float l=q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&q.z<1.?texture(sdT,vec3(q.xy,q.z+${BIAS.toFixed(6)})):1.;float k=mix(.42*l,.18,uN)*(1.-.25*smoothstep(0.,1.8,vH))*(1.-vF);gl_FragColor=vec4(vec3(1.)-k*vec3(1.06,1.,.88),1.);}`,
 blending:T.CustomBlending,blendSrc:T.ZeroFactor,blendDst:T.SrcColorFactor,blendEquation:T.AddEquation,transparent:true,depthWrite:true,depthFunc:T.LessDepth,side:T.DoubleSide,toneMapped:false,fog:false});
/* meshes: five models, near and far, and the far one again as the shade */
const G=new T.Group();G.name='adam';const names=['kisi','qadin','ana','usaq','vel'],MAX=mobile?48:96,SET=names.map(n=>[0,1].map(l=>{const m=M.m[n+l],g=new T.InstancedBufferGeometry(),at=(A,o,k,nm)=>new T.BufferAttribute(new A(bin,B0+o,m.nv*4),4,nm);
 g.setAttribute('position',new T.InterleavedBufferAttribute(new T.InterleavedBuffer(new Int16Array(bin,B0+m.p,m.nv*4),4),3,0,true));const ib=new T.InterleavedBuffer(new Int8Array(bin,B0+m.n,m.nv*4),4);g.setAttribute('normal',new T.InterleavedBufferAttribute(ib,3,0,true));g.setAttribute('aO',new T.InterleavedBufferAttribute(ib,1,3,true));
 g.setAttribute('aC',at(Uint8Array,m.c,4,true));g.setAttribute('aB',at(Uint8Array,m.b,4,false));g.setAttribute('aW',at(Uint8Array,m.w,4,true));g.setIndex(new T.BufferAttribute(new Uint16Array(bin,B0+m.i,m.ni),1));
 const I={};for(const[k,n_]of[['iP',4],['iQ',4],['iK',4],['iL',2]]){const a=I[k]=new T.InstancedBufferAttribute(new Float32Array(MAX*n_),n_);a.setUsage(T.DynamicDrawUsage);g.setAttribute(k,a)}g.instanceCount=0;const o=new T.Mesh(g,mat[l]);o.frustumCulled=false;o.receiveShadow=true;o.raycast=()=>{};o.name='adam-'+n+l;G.add(o);return{o,g,I,n:0}}));
const SH=SET.map(s=>{const f=s[1],g=new T.InstancedBufferGeometry();for(const k of['position','aB','aW'])g.setAttribute(k,f.g.getAttribute(k));g.setIndex(f.g.index);const I={};for(const k of['iP','iQ']){const a=I[k]=new T.InstancedBufferAttribute(new Float32Array(MAX*4),4);a.setUsage(T.DynamicDrawUsage);g.setAttribute(k,a)}g.instanceCount=0;const o=new T.Mesh(g,mSh);o.frustumCulled=false;o.renderOrder=6;o.onBeforeRender=(r,s,c)=>{const u=mSh.uniforms;u.uP.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);u.uI.value.copy(u.uP.value).invert();r.getCurrentViewport(u.vp.value);mSh.uniformsNeedUpdate=true};o.raycast=()=>{};G.add(o);return{o,g,I,n:0}});
/* the soft dark spot right under a body, also where no sun falls */
const DB=(()=>{const g=new T.InstancedBufferGeometry(),q=new T.PlaneGeometry(2,2).rotateX(-PI/2);g.index=q.index;g.setAttribute('position',q.attributes.position);const a=new T.InstancedBufferAttribute(new Float32Array(MAX*8),4),b=new T.InstancedBufferAttribute(new Float32Array(MAX*8),4);for(const v of[a,b])v.setUsage(T.DynamicDrawUsage);g.setAttribute('iP',a);g.setAttribute('iR',b);g.instanceCount=0;
 const o=new T.Mesh(g,new T.ShaderMaterial({vertexShader:'attribute vec4 iP,iR;varying vec2 u;void main(){u=position.xz;vec2 p=u*iR.yz;p.y+=iR.w;gl_Position=projectionMatrix*viewMatrix*vec4(iP.x+p.x*iP.w+p.y*iP.z,iR.x+.016,iP.y-p.x*iP.z+p.y*iP.w,1.);}',fragmentShader:'varying vec2 u;void main(){float d=max(0.,1.-dot(u,u));gl_FragColor=vec4(vec3(1.-.40*d*d),1.);}',blending:T.CustomBlending,blendSrc:T.ZeroFactor,blendDst:T.SrcColorFactor,blendEquation:T.AddEquation,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6,toneMapped:false,fog:false}));o.frustumCulled=false;o.renderOrder=5;o.raycast=()=>{};G.add(o);return{o,g,a,b,n:0}})();
const FT=[[.30,.42,0],[.27,.38,0],[.34,.82,.50],[.20,.28,0],[.20,.95,.05]];
/* the paths, in metres, with the turning added up along them */
const Zk=[138.4,151.6],kecY=(x,z)=>{if(z<Zk[0]-.4||z>Zk[1]+.4)return .115;let k=0;for(const[a,b]of YOL.kec)if(x>a-1&&x<b+1){const d=Math.min(z-Zk[0],Zk[1]-z);k=Math.max(k,Math.min(1,Math.max(0,(d+.25)/.5)))}return .115-.103*k};
function path(p,cl){const P=p.map(q=>[q[0]*SC,q[1]*SC]),n=P.length,X=[],Z=[],st=.4,cum=[0];for(let i=1;i<n;i++)cum.push(cum[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const L=cum[n-1],N=Math.round(L/st),h=L/N;let j=0;for(let i=0;i<=N;i++){const s=Math.min(L-1e-6,i*h);while(cum[j+1]<s)j++;const f=(s-cum[j])/(cum[j+1]-cum[j]);X.push(P[j][0]+(P[j+1][0]-P[j][0])*f);Z.push(P[j][1]+(P[j+1][1]-P[j][1])*f)}
 const F=[],Y=[],g=i=>cl?((i%N)+N)%N:Math.max(0,Math.min(N,i));let pr=0;for(let i=0;i<=N;i++){let a=0,b=0;for(let k=1;k<=4;k++){a+=X[g(i+k)]-X[g(i-k)];b+=Z[g(i+k)]-Z[g(i-k)]}let q=Math.atan2(a,b);if(i){while(q-pr>PI)q-=2*PI;while(pr-q>PI)q+=2*PI}F.push(q);pr=q;Y.push(kecY(X[i]/SC,Z[i]/SC))}
 return{X,Z,F,Y,N,h,L,cl,W:cl?Math.round((F[N]-F[0])/(2*PI))*2*PI:0}}
const o4=[0,0,0,0];function look(p,s){const lap=Math.floor(s/p.L);s-=lap*p.L;const u=s/p.h,i=Math.min(p.N-1,u|0),f=u-i;o4[0]=p.X[i]+(p.X[i+1]-p.X[i])*f;o4[1]=p.Z[i]+(p.Z[i+1]-p.Z[i])*f;o4[2]=p.F[i]+(p.F[i+1]-p.F[i])*f+lap*p.W;o4[3]=p.Y[i]+(p.Y[i+1]-p.Y[i])*f;return o4}
const SK=[0xd9a583,0xcf9873,0xe2b494,0xc08a66],HR=[0x1d1512,0x2a1c14,0x3a281c,0x15110f,0x4a3524,0x6d6660],
 TP=[0xe9e6df,0x32445c,0x8fa3b5,0xb9c3a9,0xc9b79a,0x6f7f6a,0xa9564b,0x40434a,0xd9cfc0,0x5c7f97,0xc98f6b,0x2b2f38],BT=[0x2b3444,0x3f4a5c,0x8d8268,0x26272b,0x6a6e73,0xb7a98d],DR=[0xb7584f,0xe6dccb,0x3f5a73,0x8ea38a,0xd9a6a0,0x2f3547,0xc9b06f],AC=[0x33475c,0x8a9a86,0x9b3f35,0xd8d2c6,0x2a2d33,0xb08a4e],SHO=[0xe8e6e1,0xe8e6e1,0x3a3632,0x8a6c50];
const man=(m,clip,x={})=>({m:names.indexOf(m),c:M.c[clip][0],st:M.c[clip][1],d:0,a:0,ph:rnd()*an.nf,sc:m=='usaq'?rr(.92,1.05):rr(.965,1.035),k:[pick(SK),m=='qadin'?pick(DR):pick(TP),m=='usaq'?pick(BT.slice(0,3)):pick(BT),pick(HR)],l:[pick(AC),pick(SHO)],...x});
/* who walks together; d = metres to the right, a = metres ahead */
const KIND={aile:()=>[man('kisi','ata_yeri',{sc:1,d:-.24,a:0}),man('usaq','usaq_yeri',{sc:1,d:.24,a:0})],
 araba:()=>rnd()<.55?[man('ana','ana_yeri',{d:.42}),man('kisi','kisi_yeri',{d:-.34,a:.1})]:[man('ana','ana_yeri')],
 cut:()=>[man('kisi','kisi_yeri',{d:-.33}),man('qadin','qadin_yeri',{d:.33,a:.05})],
 iki:()=>[man('qadin','qadin_yeri',{d:-.31}),man('qadin','qadin_yeri',{d:.31,a:-.08})],
 dord:()=>[man('kisi','ata_yeri',{sc:1,d:-.24}),man('usaq','usaq_yeri',{sc:1,d:.24}),man('qadin','qadin_yeri',{d:.1,a:-1.5})]};
KIND.bir=()=>{const m=rnd()<.5?'kisi':'qadin';return[man(m,m+'_yeri')]};
const g_=YOL.gez.map(([p,c])=>path(p,c)),vp=path(YOL.velo,1),GR=[],add=(p,dir,v,list)=>{const n=list.length,gap=p.L/n;list.forEach((k,i)=>GR.push({p,dir,v,s:(i+rr(-.28,.28))*gap+3,w:KIND[k](),i:GR.length}))};
const F=mobile?.62:1,cutTo=a=>a.slice(0,Math.max(1,Math.round(a.length*F)));
add(g_[0],1,1.02,cutTo(['aile','araba','cut','bir','dord','iki','araba','bir','aile','cut','bir','araba','iki','dord','bir','cut','aile','bir','cut','araba','dord','iki']));
add(g_[2],-1,1.06,cutTo(['cut','aile','bir','araba','iki','bir']));add(g_[1],-1,1.0,cutTo(['bir','cut','araba']));
for(let i=3;i<6;i++)add(g_[i],i%2?1:-1,1.05,cutTo(['bir','cut']));
add(g_[6],1,1.04,cutTo(['cut','aile','bir','iki','araba','bir','cut','dord','bir','cut']));add(g_[7],-1,1.0,cutTo(['bir','iki','cut','araba','bir','aile','cut','bir','iki']));
/* cyclists keep to the right of the path, all at one pace each way */
KIND.vel=()=>[man('vel','vel',{d:.50,sc:1,l:[pick(AC),pick(SHO)]})];add(vp,1,3.9,cutTo(['vel','vel','vel','vel','vel','vel']));add(vp,-1,3.6,cutTo(['vel','vel','vel','vel','vel']));
/* on the benches nearest to us, and standing in talk by the entrances */
const ST=[];{const near=YOL.bench.map((b,i)=>[Math.hypot(b[0]+8,b[1]-10),b,i]).sort((a,b)=>a[0]-b[0]).slice(0,mobile?18:30).filter((q,i)=>i%3!=1);near.slice(0,mobile?7:14).forEach(([,b],i)=>{const two=i%3==0;for(let k=0;k<(two?2:1);k++){const m=(i+k)%2?'qadin':'kisi',o=two?(k?-.42:.42):(i%2?.3:-.35),fx=Math.sin(b[2]),fz=Math.cos(b[2]);ST.push({x:b[0]*SC+fz*o-fx*.03,z:b[1]*SC-fx*o-fz*.03,f:b[2],y:.10,r:rr(4.5,6.5),q:man(m,m+'_otur',{sc:1})})}})}
for(const[x,z,a]of YOL.dur||[])for(let k=0;k<2;k++){const m=k?'qadin':'kisi',s=k?1:-1;ST.push({x:x*SC+Math.sin(a)*.46*s,z:z*SC+Math.cos(a)*.46*s,f:a+(k?PI:0),y:.10,r:rr(4.6,7),q:man(m,m+'_dur')})}
/* everyone, once a frame */
const fr=new T.Frustum(),pm=new T.Matrix4(),sp=new T.Sphere(new T.Vector3(),1.7);let tm=0;const pos=[0,0,0,0,0];
const hid=g=>ql()>0&&g.i%2==1;
function where(g,q){const s=g.s+g.dir*(g.v*tm+q.a);const b=look(g.p,s),f=b[2]+(g.dir<0?PI:0),c=Math.cos(f),n=Math.sin(f);pos[0]=b[0]-c*q.d;pos[1]=b[1]+n*q.d;pos[2]=f;pos[3]=b[3];/* the outer one of a pair goes a little further in a bend, so the feet still hold */pos[4]=g.v*tm+q.a+q.d*b[2];return pos}
let hpx=900;function draw(cam,H_){hpx=H_;pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);fr.setFromProjectionMatrix(pm);for(const s of SET)s[0].n=s[1].n=0;for(const s of SH)s.n=0;DB.n=0;const K=1.75*H_/(2*Math.tan(cam.fov*PI/360)),c=cam.position;uK.value=K/H_;const big=mobile?150:120,lo=mobile?5:3.4;
 const one=(q,x,z,f,y,k)=>{sp.center.set(x,y+.9,z);if(!fr.intersectsSphere(sp))return;const h=K/Math.max(1,Math.hypot(x-c.x,y+1-c.y,z-c.z));if(h<lo||h>H_*.52)return;const l=h>big?0:1,s=SET[q.m][l];if(s.n>=MAX)return;const j=s.n++,a=s.I.iP.array,b=s.I.iQ.array,e=s.I.iK.array,g=s.I.iL.array,S_=Math.sin(f),C_=Math.cos(f);a[j*4]=x;a[j*4+1]=z;a[j*4+2]=S_;a[j*4+3]=C_;b[j*4]=k;b[j*4+1]=y;b[j*4+2]=q.c;b[j*4+3]=q.sc;for(let i=0;i<4;i++)e[j*4+i]=q.k[i];g[j*2]=q.l[0];g[j*2+1]=q.l[1];
  if(h>(mobile?22:14)&&h<H_*.46&&DB.n<MAX*2){const i=DB.n++*4,u=FT[q.m];DB.a.array.set(a.subarray(j*4,j*4+4),i);DB.b.array[i]=y;DB.b.array[i+1]=u[0]*q.sc;DB.b.array[i+2]=u[1]*q.sc;DB.b.array[i+3]=u[2]}if(h>(mobile?16:9)){const w=SH[q.m];if(w.n<MAX){const i=w.n++;w.I.iP.array.set(a.subarray(j*4,j*4+4),i*4);w.I.iQ.array.set(b.subarray(j*4,j*4+4),i*4)}}};
 for(const g of GR){if(hid(g))continue;for(const q of g.w){const p=where(g,q);let k=(p[4]/(q.st*q.sc)*an.nf+q.ph)%an.nf;if(k<0)k+=an.nf;one(q,p[0],p[1],p[2],p[3],k)}}
 for(const s of ST)one(s.q,s.x,s.z,s.f,s.y,((tm/s.r)*an.nf+s.q.ph)%an.nf);
 DB.g.instanceCount=DB.n;DB.o.visible=DB.n>0;for(const v of[DB.a,DB.b]){v.clearUpdateRanges();v.addUpdateRange(0,DB.n*4);v.needsUpdate=true}
 for(const s of[...SET.flat(),...SH]){s.g.instanceCount=s.n;s.o.visible=s.n>0;if(s.n)for(const k in s.I){const a=s.I[k];a.clearUpdateRanges();a.addUpdateRange(0,s.n*a.itemSize);a.needsUpdate=true}}}
/* is anyone on that half of the crossing now or within the next T seconds */
const KR=[];for(const[p]of[[g_[0]],[vp]]){YOL.kec.forEach(([x0,x1],i)=>{for(const h of[0,1]){const za=h?144.4:137.6,zb=h?152.4:145.6;let a=-1,b=-1;for(let k=0;k<p.N;k++){const x=p.X[k]/SC,z=p.Z[k]/SC;if(x>x0-.3&&x<x1+.3&&z>za&&z<zb){if(a<0)a=k;b=k}}if(a>=0)KR.push({p,i,h,a:a*p.h-1.2,b:b*p.h+1.2})}})}
function busy(i,h,T_){for(const r of KR)if(r.i==i&&r.h==h)for(const g of GR){if(g.p!==r.p||hid(g))continue;const L=r.p.L,s=(((g.s+g.dir*g.v*tm)%L)+L)%L,md=v=>((v%L)+L)%L;if(md(s-r.a)<=r.b-r.a)return true;const d=g.dir>0?md(r.a-s):md(s-r.b);if(d<g.v*T_)return true}return false}
YX.busy=busy;
return{G,step:dt=>{tm+=dt},draw,GR,ST,where,SET,SH,busy,get t(){return tm},set t(v){tm=v},n:()=>GR.reduce((a,g)=>a+g.w.length,0)+ST.length}}
