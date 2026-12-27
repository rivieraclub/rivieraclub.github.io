// Gulls: one small body with wings in two halves. The graphics chip moves the wings; every bird has its own rhythm: a few beats, then a long glide on a slow, banked curve. Also birds standing on the wet sand.
import * as T from './three.module.js';
import{Forma,K,formaMat}from'./forma.js?v=2712';
const wt=[.96,.96,.955,K.MATT],gr=[.70,.725,.75,K.MATT],bk=[.13,.13,.14,K.MATT],or=[.95,.62,.20,K.MATT];
function beden(F,n,m,stand){const P=[...(m?[[-.30,.012,.02],[-.27,.040,.018],[-.215,.050,.020],[-.17,.045,.012]]:[[-.225,.012,.112],[-.20,.038,.112],[-.155,.047,.108],[-.125,.046,.070]]),[-.08,.074,-.004],[.03,.078,-.008],[.13,.052,.004],[.20,.030,.014]],R=P.map(([z,r,y])=>{const o=[];for(let i=0;i<=n;i++){const a=i/n*2*Math.PI;o.push([Math.sin(a)*r,y+Math.cos(a)*r*.92,z])}return o});F.loft(R,(i,j)=>i>3&&(j<n*.2||j>=n*.8)?[.84,.85,.86,K.MATT]:wt,{ring:true});
 {const Y=m?0:.094,Z=m?0:.075;F.loft([[[.0,.028,-.30],[.010,.018,-.30],[0,.008,-.30],[-.010,.018,-.30],[0,.028,-.30]],[[.0,.012,-.355],[.002,.008,-.355],[0,.004,-.355],[-.002,.008,-.355],[0,.012,-.355]]].map(r=>r.map(([x,y,z])=>[x,y+Y,z+Z])),or,{ring:true})}
 if(m)F.loft([[[-.026,.016,.18],[0,.022,.18],[.026,.016,.18]],[[-.070,.012,.315],[0,.016,.33],[.070,.012,.315]]],wt,{e:()=>[0,0,0,0]})}
export function ucan(q=2){const F=new Forma();beden(F,q>1?10:5,1);/* wings: aE = share of the span, side, 1 */
 const n=q>1?10:4,sp=.62;for(const s of[-1,1]){const R=[];for(let i=0;i<=n;i++){const t=i/n,c=t<.42?.150-.012*t:.150*(1-((t-.42)/.62)**1.7),le=-.085-.075*Math.sin(Math.min(1,t/.42)*Math.PI/2)+(t>.42?.235*((t-.42)/.58)**1.45:0),x=s*(.030+t*sp);const cm=.018*(1-t);R.push([[x,.030,le],[x,.030+cm,le+c*.33],[x,.026,le+c]])}
  F.loft(R,(i,j)=>i>=n*.82?bk:i>=n*.72&&j?bk:gr,{flip:s>0,e:(i)=>[i/n,s,1,0]})}return F}
export function duran(){const F=new Forma();beden(F,8,0);for(const s of[-1,1]){F.loft([[[s*.052,.060,-.10],[s*.082,.012,-.09],[s*.060,-.030,-.05]],[[s*.050,.068,.05],[s*.080,.016,.06],[s*.060,-.022,.05]],[[s*.022,.052,.20],[s*.034,.026,.20],[s*.024,.010,.18]],[[s*.006,.034,.33],[s*.010,.026,.33],[s*.006,.020,.32]]],(i)=>i>1?bk:gr,{flip:s<0});F.rod([s*.028,-.055,.01],[s*.030,-.20,.0],.006,or,4);F.box(s*.030-.018,-.205,-.035,s*.030+.018,-.198,.008,or)}
 return F}
const WING=(nm)=>`float ph=iB.x,am=iB.y,ls=aE.x*.64,k=.42*.64;float a1=.16+am*.62*sin(ph)+.05,a2=-.10+am*.80*sin(ph-1.05)-.16*(1.-am);`;
export function qus(ctx){const{U,mobile}=ctx,M=formaMat(ctx,{id:'qus',env:.8,vhead:'attribute vec4 aE;\n#ifdef USE_INSTANCING\nattribute vec4 iB;\n#endif\n',vertex:`
#ifdef USE_INSTANCING
if(aE.z>.5){${WING()}float r=max(ls-k,0.),i_=min(ls,k),t2=a1+a2;float y0=transformed.y-.03,zz=transformed.z;transformed.x=aE.y*(.03+i_*cos(a1)+r*cos(t2)-y0*sin(ls>k?t2:a1));transformed.y=.03+i_*sin(a1)+r*sin(t2)+y0;transformed.z=zz+.05*am*cos(ph)*aE.x;}
#endif
`,vnormal:`
#ifdef USE_INSTANCING
if(aE.z>.5){${WING()}float a=ls>k?a1+a2:a1;float c=cos(a*aE.y),s=sin(a*aE.y);objectNormal.xy=mat2(c,s,-s,c)*objectNormal.xy;}
#endif
`});
 const gl=M.onBeforeCompile;/* low sun shines through the feathers */M.onBeforeCompile=(s,r)=>{gl(s,r);s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n#if NUM_DIR_LIGHTS > 0\nreflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*.10*clamp(dot(-normal,directionalLights[0].direction),0.,1.);\n#endif')};
 let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},rr=(a,b)=>a+(b-a)*rnd();const ug=ucan(mobile?1:2).out();
 /* a loose flock round a centre [x,y,z], r = size of the curves */
 function deste(N,{c,r=40,s=1}){const g=ug.clone(),B=new T.InstancedBufferAttribute(new Float32Array(N*4),4);B.setUsage(T.DynamicDrawUsage);g.setAttribute('iB',B);const o=new T.InstancedMesh(g,M,N);o.castShadow=!mobile;o.frustumCulled=false;o.name='qus';const Q=[];for(let i=0;i<N;i++)Q.push({x:rr(-.8,.8)*r*(i%3?.7:1.4),z:rr(-.6,.6)*r,y:rr(-.25,.5)*r*.35,R:r*rr(.55,1.15),w:rr(.75,1.15)*(i%5==4?-1:1),p:rr(0,6.28),e:rr(.5,.8),f:rr(8.5,10.5),u:rr(0,40),ph:rr(0,6),am:0,s:s*rr(.92,1.08)*1.0});
  const m=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(0,0,0,'YXZ'),v=new T.Vector3(),k=new T.Vector3();let last=null;const pos=(b,t)=>{const V=8.2,a=b.p+b.w*t*V/b.R+.35*Math.sin(t*.11+b.u);return[c[0]+b.x+b.R*Math.cos(a),c[1]+b.y+1.6*Math.sin(t*.17+b.u)+.6*Math.sin(t*.41+b.p),c[2]+b.z+b.R*b.e*Math.sin(a)]};
  o.userData.step=t=>{const dt=last===null?.05:Math.min(.2,Math.max(0,t-last));last=t;Q.forEach((b,i)=>{const p=pos(b,t),a=pos(b,t-.12),z=pos(b,t+.12),h=Math.atan2(-(z[0]-a[0]),-(z[2]-a[2])),h0=Math.atan2(-(p[0]-a[0]),-(p[2]-a[2])),h1=Math.atan2(-(z[0]-p[0]),-(z[2]-p[2]));let d=h1-h0;d=Math.atan2(Math.sin(d),Math.cos(d));const cyc=(t+b.u)%b.f,to=cyc<2.1?1:0;b.am+=(to-b.am)*(1-Math.exp(-dt*2.6));b.ph+=dt*(7.5+2.5*b.am);const up=(z[1]-a[1])/2;q.setFromEuler(e.set(up*.5+.05,h,Math.max(-.75,Math.min(.75,d*5.2))));m.compose(v.set(...p),q,k.set(b.s,b.s,b.s));o.setMatrixAt(i,m);B.setXY(i,b.ph,b.am)});o.instanceMatrix.needsUpdate=true;B.needsUpdate=true};o.userData.step(0);return o}
 /* standing birds: [x,y,z,turn]; y = ground */
 function yerde(L){const g=duran().out();g.setAttribute('iB',new T.InstancedBufferAttribute(new Float32Array(L.length*4),4));if(!g.attributes.aE)g.setAttribute('aE',new T.BufferAttribute(new Float32Array(g.attributes.position.count*4),4));const o=new T.InstancedMesh(g,M,L.length),m=new T.Matrix4();L.forEach(([x,y,z,a],i)=>{m.makeRotationY(a).setPosition(x,y+.205,z);o.setMatrixAt(i,m)});o.castShadow=true;o.name='qus-yerde';return o}
 return{deste,yerde,mat:M}}
