// Facade of the towers: stone slabs, glass with rooms behind it, clear balcony railings. Reusable: give it the building's size and floor levels.
import * as T from './three.module.js';
export function fasad({U,std,lampLit,mobile,HN,E,O,F0=.17,FH=3.85,BASE=[0,4.03,7.88,11.72],RAIL,PR}){
const v3=a=>`vec3(${a.map(x=>x.toFixed(4)).join()})`;let id=0;
const VX=`#include <begin_vertex>\nvL=position*${v3(E)}+${v3(O)};`;
const NL=`vec3 nL=normalize(cross(dFdx(vL),dFdy(vL)));vec3 aL=abs(nL),fL=fwidth(vL);`;
/* stone: slabs with half offset rows, thin darker joints, a slightly different tone for each slab, faint veins, small pores */
const SF=`
float fh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float fn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(fh(i),fh(i+vec2(1,0)),f.x),mix(fh(i+vec2(0,1)),fh(i+vec2(1,1)),f.x),f.y);}
float jn(float d,float w,float a){return clamp((w-d)/max(a,1e-4)+.5,0.,1.)*min(1.,w*1.6/max(a,1e-4));}
vec3 slab(vec3 c,float u,float y,float hr,float wd,float hj,float seed,float fu,float fy){
 float r=y/hr,ri=floor(r),q=u/wd+.5*mod(ri,2.),qi=floor(q);vec2 id=vec2(qi,ri+seed*7.);
 float a=fh(id+.7),b=fh(id*1.7+9.3),far=smoothstep(.9,.25,max(fu/wd,fy/hr));
 c*=1.+(a-.5)*.115*far;c*=mix(vec3(1.),mix(vec3(1.018,1.,.972),vec3(.985,1.,1.014),b),far);
 float nr=smoothstep(.10,.02,fy);if(nr>0.){vec2 s=vec2(u,y)+id*3.1;float v=fn(vec2(s.x*.55+fn(s*.9)*1.2,s.y*7.))*.6+fn(vec2(s.x*1.3,s.y*19.))*.4;c*=1.+(v-.5)*.10*nr;}
 float n2=smoothstep(.012,.003,fy);if(n2>0.){vec2 s=vec2(u,y);float p=fn(s*vec2(46.,74.));c*=1.-.20*smoothstep(.76,.90,p)*n2;c*=1.+(fn(s*160.)-.5)*.07*n2;}
 float du=abs(fract(q+.5)-.5)*wd,dy=abs(fract(r+.5)-.5)*hr;c*=1.-.42*max(jn(du,.007,fu),hj*jn(dy,.007,fy));
 return c;}
`;
function stone(m){const o=m.onBeforeCompile,k='fs'+(++id);m.onBeforeCompile=(s,r)=>{o?.call(m,s,r);
 s.vertexShader='varying vec3 vL;\n'+s.vertexShader.replace('#include <begin_vertex>',VX);
 s.fragmentShader='varying vec3 vL;\n'+SF+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 {${NL}float lm=dot(diffuseColor.rgb,vec3(.3333));if(lm>.44){
  if(aL.y<.6){float u=aL.x>aL.z?vL.z:vL.x,y=vL.y,fu=aL.x>aL.z?fL.z:fL.x;bool lo=y<${BASE[3].toFixed(2)};float b=y<${(BASE[1]-.15).toFixed(2)}?${BASE[0].toFixed(2)}:y<${(BASE[2]-.15).toFixed(2)}?${BASE[1].toFixed(2)}:${BASE[2].toFixed(2)};
   diffuseColor.rgb=lo?slab(diffuseColor.rgb,u,y-b,.6,1.2,0.,b,fu,fL.y):slab(diffuseColor.rgb,u,y-${F0.toFixed(2)},${(FH/5).toFixed(3)},1.35,1.,3.,fu,fL.y);}
  else{diffuseColor.rgb*=.97+.06*fn(vL.xz*1.7);}
  diffuseColor.rgb=mix(diffuseColor.rgb,dot(diffuseColor.rgb,vec3(.333))*vec3(1.045,1.,.925),.35);}
 }`)};const ck=m.customProgramCacheKey;m.customProgramCacheKey=()=>ck.call(m)+k;return m}
/* same slabs on the retaining walls of the plot (world positions, turned by the plot's angle) */
function wall(m,tilt){const o=m.onBeforeCompile,k='fw'+(++id),c=Math.cos(tilt).toFixed(5),n=Math.sin(tilt).toFixed(5);m.onBeforeCompile=(s,r)=>{o?.call(m,s,r);
 s.vertexShader='varying vec3 vL;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>\n{vec3 g_=(modelMatrix*vec4(position,1.)).xyz;vL=vec3(g_.x*${c}-g_.z*${n},g_.y,g_.x*${n}+g_.z*${c});}`);
 s.fragmentShader='varying vec3 vL;\n'+SF+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 {${NL}if(aL.y<.4)diffuseColor.rgb=slab(diffuseColor.rgb,aL.x>aL.z?vL.z:vL.x,vL.y,.6,1.2,1.,1.,aL.x>aL.z?fL.z:fL.x,fL.y);}`)};const ck=m.customProgramCacheKey;m.customProgramCacheKey=()=>ck.call(m)+k;return m}
/* glass: dark grey-green by day with a pale sky in it, a room behind every opening (ceiling, walls, floor, curtains), some rooms lit in the evening */
const RM=`
vec3 room(vec3 p,vec3 r,vec2 ub,float id,float kd,float N,out float on){
 float fl=floor((p.y-${F0.toFixed(2)})/${FH.toFixed(3)}),y0=fl*${FH.toFixed(3)}+${F0.toFixed(2)},y1=y0+3.05;float a=h2(vec2(id*.137,fl+3.)),b=h2(vec2(id*.291,fl+11.)),c=h2(vec2(id*.173,fl+23.));
 on=N*step(a,kd>1.5?.42:.36);
 float D=kd>1.5?6.:3.6+1.8*b;r.z=max(r.z,.04);p.y=min(p.y,y1-.02);
 float tu=((r.x>0.?ub.y:ub.x)-p.x)/(abs(r.x)<1e-4?1e-4:r.x),ty=((r.y>0.?y1:y0)-p.y)/(abs(r.y)<1e-4?1e-4:r.y),tb=D/r.z,t=min(tb,min(tu,ty));
 vec3 h=vec3(p.xy,0.)+r*t;float w=ub.y-ub.x,hu=(h.x-ub.x)/w,hy=(h.y-y0)/3.05;vec3 al;float lamp=0.;vec2 mid=vec2(.5*(ub.x+ub.y),D*.5);
 if(t==ty){if(r.y>0.){al=vec3(.78,.74,.68);vec2 q=vec2(h.x-mid.x,h.z-mid.y);lamp=smoothstep(.20,.12,length(q))*2.2;float e=min(min(h.x-ub.x,ub.y-h.x),min(h.z,D-h.z));lamp+=.35*smoothstep(.5,.05,abs(e-.25))*step(.5,c);}else al=mix(vec3(.50,.33,.19),vec3(.36,.29,.22),step(.6,b));}
 else{al=mix(vec3(.47,.39,.31),vec3(.58,.54,.48),b);if(t==tb){float s=step(abs(hu-.5),.30)*step(hy,.27);al=mix(al,vec3(.16,.13,.11),s);float f=step(abs(hu-.42-.2*c),.13)*step(abs(hy-.55),.12);al=mix(al,mix(vec3(.10,.12,.12),vec3(.62,.55,.45),c),f*step(.35,c));}else{float s=step(abs(h.z-D*.55),D*.22)*step(hy,.72)*step(.55,c);al=mix(al,vec3(.17,.12,.09),s);}}
 float day=(1.-N)*(.052+.30*exp(-h.z*.95))*(.55+.45*smoothstep(1.,0.,hy));
 vec3 L=vec3(day)*vec3(1.,1.02,1.0);float dl=length(vec3(h.x-mid.x,h.y-y1+.35,h.z-mid.y));float br=(.45+.85*c)*(kd>1.5?.85:1.);
 vec3 wm=mix(vec3(1.,.70,.40),vec3(1.,.80,.56),b);L+=on*br*wm*(.42+1.15/(1.+dl*dl*.9));
 vec3 col=al*L+lamp*wm*on*br*1.3+N*(1.-on)*al*vec3(.010,.012,.018);
 /* curtains just behind the glass */
 float cu=p.x+r.x/r.z*.14,cy=p.y+r.y/r.z*.14,cw=kd>1.5?0.:c<.30?2.:(.16+.22*b),q=min(cu-ub.x-.5,ub.y-.5-cu)/max(w-1.,.3);
 if(q<cw&&cy<y1){float fo=.5+.5*sin(cu*34.+sin(cu*9.)*2.);float sh=c<.30?.62:.93;vec3 cc=mix(vec3(.55,.50,.43),vec3(.68,.66,.62),a)*(.62+.38*fo);
  vec3 cl=cc*((1.-N)*.27+on*br*wm*(.50+.35*smoothstep(0.,1.,hy))+N*(1.-on)*vec3(.012,.014,.02));col=mix(col,cl,sh);}
 return col;}
`;
/* what stands around, caught in a cube; the own houses are added where the ray meets them */
const MIR=PR?`uniform samplerCube prT;uniform float prK;uniform vec3 oB[3],oH;varying vec3 vWp;
float mn_(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec3 mir(vec3 P,vec3 D){vec3 c=textureCube(prT,D).rgb;if(!(c.r+c.g+c.b<1e4&&c.r+c.g+c.b>=0.))c=vec3(0.);c=min(c,vec3(12.));c*=mix(1.,mix(.30,1.,smoothstep(.10,.35,D.y)),uN);
 vec3 iv=1./(abs(D)+1e-5),sg=sign(D);for(int i=0;i<3;i++){vec3 o=P-oB[i],a=-iv*sg*o-iv*oH,b=-iv*sg*o+iv*oH;float t=max(max(a.x,a.y),a.z),e=min(min(b.x,b.y),b.z);if(t<e&&t>1.5){vec3 h=o+D*t;bool X=a.x>a.z;float u=X?h.z:h.x,y=h.y+oH.y;if(a.y>max(a.x,a.z))continue;
  vec2 q=vec2(u/2.6,y/3.5),id=floor(q),f=fract(q);float w=step(.24,f.x)*step(f.x,.78)*step(.14,f.y)*step(f.y,.80),k=h2(id+float(i)*13.+(X?5.:0.));float sh=mix(1.,.55,X==(sD.x*h.x<0.)?1.:0.);
  c=mix(vec3(.50,.47,.43)*sh,vec3(.035,.040,.045),w)*(uDay*.55)+vec3(1.1,.70,.40)*uN*w*step(.66,k)*.16;}}return c;}
`:'';
const MU=s=>{if(PR){Object.assign(s.uniforms,{prT:PR.t,prK:PR.k,oB:PR.b,oH:PR.h,uDay:U.uDay,sD:PR.s});}},MV_='\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;';
function glass(){const m=std(0x262b28,.055,0,{envMapIntensity:1.15,flatShading:true,side:T.DoubleSide});const k='fg'+(++id);
 m.onBeforeCompile=s=>{MU(s);s.uniforms.uN=U.uN;s.vertexShader='attribute vec4 pen;varying vec4 vPn;varying vec3 vL,vRy;\n'+(PR?'varying vec3 vWp;\n':'')+s.vertexShader.replace('#include <begin_vertex>',VX+`vPn=vec4(pen.xy*100.-50.,pen.z,pen.w*5.04115);{vec3 d=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;mat3 b=mat3(modelMatrix);vRy=vec3(dot(d,normalize(b[0])),dot(d,normalize(b[1])),dot(d,normalize(b[2])));}`+(PR?MV_:''));
  s.fragmentShader='uniform float uN;varying vec4 vPn;varying vec3 vL,vRy;\n'+HN+RM+(PR?'uniform vec3 uDay,sD;\n'+MIR:'')+s.fragmentShader
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>\n{vec2 q=vec2(floor(vPn.z*65535.*.37),floor((vL.y-${F0.toFixed(2)})/${FH.toFixed(3)}*2.));normal=normalize(normal+(vec3(h2(q),h2(q+5.),h2(q+9.))-.5)*.030);}`)
  .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\n{float kd=floor(vPn.w+.5);material.specularColor=(abs(kd-2.)<.1||kd>3.5)?vec3(.205,.215,.212):vec3(.095,.102,.100);}')
  .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
  {${PR?`if(prK>.01){vec3 Vw=normalize(vWp-cameraPosition),Nw=inverseTransformDirection(normal,viewMatrix);Nw=normalize(Nw+vec3(mn_(vWp.xy*vec2(.9,.55)+vWp.z*.9),mn_(vWp.xy*vec2(.7,.8)+vWp.z*.7+9.),mn_(vWp.zy*.7+3.))*.011-.0055);if(dot(Nw,Vw)>0.)Nw=-Nw;vec3 M_=mir(vWp,reflect(Vw,Nw));M_=mix(M_,vec3(dot(M_,vec3(.33,.50,.17))),.30);vec3 F_=material.specularColor+(1.-material.specularColor)*pow(1.-abs(dot(Vw,Nw)),5.);reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,M_*F_,prK);}`:''}reflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(1.1,1.05,.95))*.55*(1.-.85*uN);vec3 e=reflectedLight.indirectSpecular;float l=dot(e,vec3(.30,.59,.11));reflectedLight.indirectSpecular=mix(e,l*vec3(.97,1.01,1.0),.50*(1.-.5*uN));}`)
  .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
  {float kd=floor(vPn.w+.5);bool X=kd<2.5;kd-=X?0.:2.;vec3 rd=normalize(vRy);float dn=X?rd.x:rd.z;vec3 r=vec3(X?rd.z:rd.x,rd.y,abs(dn));float on;vec3 c=room(vec3(X?vL.z:vL.x,vL.y,0.),r,vPn.xy,floor(vPn.z*65535.+.5),kd,uN,on);
  float f=1.-pow(1.-clamp(abs(dn),0.,1.),4.);totalEmissiveRadiance+=c*mix(vec3(.86,.93,.90),vec3(1.05,.93,.78),uN)*f;}`)};m.customProgramCacheKey=()=>k;return m}
function rail(){const m=std(0x9fb0aa,.05,0,{transparent:true,opacity:.20,depthWrite:false,envMapIntensity:1.1,flatShading:true,side:T.DoubleSide});const k='fr'+(++id);
 m.onBeforeCompile=s=>{if(PR){MU(s);s.uniforms.uN=U.uN;s.vertexShader='varying vec3 vWp;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>'+MV_);s.fragmentShader='uniform float uN;uniform vec3 uDay,sD;\n'+HN+MIR+s.fragmentShader}
 s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
 ${PR?`if(prK>.01){vec3 Vw=normalize(vWp-cameraPosition),Nw=inverseTransformDirection(normal,viewMatrix);if(dot(Nw,Vw)>0.)Nw=-Nw;vec3 M_=mir(vWp,reflect(Vw,Nw));M_=mix(M_,vec3(dot(M_,vec3(.33,.50,.17))),.25);float F_=.075+.85*pow(1.-abs(dot(Vw,Nw)),4.),a_=F_+.075*(1.-F_);reflectedLight.indirectSpecular=M_*F_/a_;reflectedLight.indirectDiffuse*=.10/a_*.4;reflectedLight.directDiffuse*=.10/a_*.4;diffuseColor.a=min(a_,.95);}else`:''}
 {float f=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);vec3 e=reflectedLight.indirectSpecular;reflectedLight.indirectSpecular=mix(e,vec3(dot(e,vec3(.3,.59,.11))),.55)*3.;diffuseColor.a*=1.+2.6*f;}`)};m.customProgramCacheKey=()=>k;return m}
return{stone,wall,glass,rail}}
