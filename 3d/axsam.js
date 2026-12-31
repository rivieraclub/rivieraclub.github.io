/* The neighbours and the evening: deep windows with rooms behind them, balconies, tiled and flat roofs with what stands on them, street light in pools, car lights, evening air. Everything is drawn in code; places and heights come from the page. */
import * as T from './three.module.js';
export function axsam({U,std,lampLit,mobile,SC,Geo,inset,poly,EN}){
let sd=77;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296},rr=(a,b)=>a+(b-a)*rnd(),V2=T.Vector2,col=h=>new T.Color(h);
const HH=`float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float hn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
`;
/* ---------- walls with windows that lie deep in them ---------- */
const WN=`
/* what is lit behind the glass: ceiling, walls, floor, a lamp, something low at the back */
vec3 rm(vec2 h,vec3 r,float w,float y1,float D,float s){
 float tx=((r.x>0.?w:0.)-h.x)/(abs(r.x)<1e-3?1e-3:r.x),ty=((r.y>0.?y1:0.)-h.y)/(abs(r.y)<1e-3?1e-3:r.y),tz=D/r.z,t=min(tz,min(tx,ty));vec3 p=vec3(h,0.)+r*t;
 vec3 a;float lp=0.;if(t==ty){a=r.y>0.?vec3(.86,.80,.72):vec3(.42,.28,.17);if(r.y>0.)lp=smoothstep(.34,.20,length(p.xz-vec2(w*.5,D*.45)))*1.8;}
 else if(t==tz){a=mix(vec3(.66,.55,.43),vec3(.52,.49,.45),s);a*=1.-.72*step(p.y,.85)*step(abs(p.x/w-.42-.2*s),.27);a*=1.-.5*step(abs(p.x/w-.55),.10)*step(abs(p.y-1.75),.32);}else a=vec3(.58,.49,.39);
 float l=length(p-vec3(w*.5,y1-.35,D*.45));return a*(.26+1.15/(1.+l*l*.5))+lp;}
vec3 tone(float k){return k<.62?vec3(1.10,.68,.34):k<.86?vec3(1.05,.78,.50):k<.95?vec3(.98,.86,.68):vec3(.62,.70,.84);}
`;
let kid=0;
function fac(m,body){const id='ax'+(++kid);m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uN:U.uN,uDay:U.uDay});
 s.vertexShader='attribute vec2 fuv;varying vec2 vF;varying vec3 vP,vGn,vWq;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvF=fuv;vP=position;vGn=normal;vWq=(modelMatrix*vec4(position,1.)).xyz;');
 s.fragmentShader='uniform float uN;uniform vec3 uDay;varying vec2 vF;varying vec3 vP,vGn,vWq;\n'+HH+WN+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec3 LC=vec3(0.);float GL=0.;{vec3 N=normalize(vGn),V=normalize(vWq-cameraPosition);${body}}`)
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.10,GL);').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=mix(metalnessFactor,.75,GL);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=LC;')};m.customProgramCacheKey=()=>id;return m}
const HEAD=`vec2 c=floor(vF+1e-4),q=fract(vF+1e-4);float fw=max(fwidth(vF.x),fwidth(vF.y)),nr=1.-smoothstep(.05,.30,fw),pl=floor(dot(vP.xz,N.xz)*.7+.537);vec2 id=vec2(c.x+pl*1.37,c.y*1.3+pl*.71);
 vec3 r=vec3(dot(V.xz,vec2(N.z,-N.x)),V.y,max(-dot(V.xz,N.xz),.16));`;
/* glass fronts behind balconies */
const glass=fac(std(0xffffff,.62,0,{vertexColors:true}),`float fA=(abs(dFdx(vP.y))+abs(dFdy(vP.y)))/max(abs(dFdx(vF.y))+abs(dFdy(vF.y)),1e-6);if(vF.x>-5.){${HEAD}/* which floor: every storey here is a wall of its own */float F=floor((vP.y-q.y*fA)/3.+.61);id=vec2(c.x+pl*1.37,F*1.3+pl*.71);const float CW=3.8,FH=3.9;vec2 p=q*vec2(CW,FH);
 float pier=step(.80,hh(vec2(c.x,pl)));vec3 st=mix(diffuseColor.rgb,vec3(.46,.42,.37),.35);
 {float b=p.x/.145,bi=floor(b),bf=abs(fract(b)-.5),fb=fwidth(b),n1=1.-smoothstep(.25,.9,fb);st*=1.+((hh(vec2(bi,c.x+7.))-.5)*.26)*n1;st*=1.-.55*n1*smoothstep(.44-fb*.5,.5,bf);st*=.92+.16*hn(vec2(p.x*9.,p.y*.7+c.x*3.));}
 st*=mix(.36,1.,smoothstep(1.02,.60,q.y));
 vec4 o=vec4(.05,.05,CW-.05,3.12);vec2 h=p;float k=0.;
 if(pier<.5&&p.x>o.x&&p.x<o.z&&p.y>o.y&&p.y<o.w){h=p+r.xy/r.z*.20;k=h.y>o.w?3.:h.y<o.y?4.:h.x<o.x||h.x>o.z?2.:1.;}
 if(k>1.5)st*=k>2.5?(k>3.5?.80:.30):.52;
 vec3 co=st;
 if(k>.5&&k<1.5){float e=.05+fw*2.2,md=smoothstep(e,.02,min(min(h.x-o.x,o.z-h.x),min(h.y-o.y,o.w-h.y)))+smoothstep(e*.8,.015,abs(h.x-CW*.5));md=clamp(md,0.,1.)*mix(.5,1.,nr);
  float a1=hh(id+17.),a2=hh(id+23.),w1=.30+.95*a1,w2=.25+.80*a2,full=step(.86,hh(id+47.));float cu=max(full,step(.30,hh(id+41.))*max(step(h.x,o.x+w1),step(o.z-w2,h.x)));float fo=.80+.20*sin(h.x*23.+3.*sin(h.x*3.4+a1*9.))*nr;
  vec3 gl=mix(vec3(.25,.27,.28),vec3(.34,.34,.32),hh(id+3.))*(.62+.38*smoothstep(0.,3.,h.y));gl=mix(gl,vec3(.56,.52,.46)*fo,cu*.60);co=mix(gl,vec3(.045,.042,.040),md);GL=(1.-md)*(1.-.55*cu);
  /* flats, not single windows, are lit: two openings belong together */
  vec2 fl=vec2(floor(id.x*.5+.01)*2.3,id.y*1.9);float la=hh(fl+5.),on=step(la,.38*uN);vec3 tn=tone(hh(fl+31.))*(.55+.95*hh(id+13.));
  vec3 rmc=mix(vec3(.62,.55,.46),rm(h,r,CW,3.12,4.6,a2),nr);rmc=mix(rmc,vec3(.50,.45,.38)*fo*(.55+.5*h.y/3.),cu*.72);
  LC=(on*tn*rmc*1.15+(1.-on)*vec3(.004,.006,.010)*uN)*(1.-.9*md)*smoothstep(0.,.55,uN);}
 diffuseColor.rgb=co*mix(1.,.85,uN*(1.-GL));}`);
/* sand-coloured houses: plaster, a stone foot, arches below, doors to the balconies in every third row, small windows between */
const sand=fac(std(0xffffff,.9,0,{vertexColors:true,side:T.DoubleSide}),`
 {float n1=hn(vWq.xy*.31+vWq.z*.27),n2=hn(vec2((vWq.x+vWq.z)*1.7,vWq.y*.45));diffuseColor.rgb*=.90+.13*n1+.07*n2;diffuseColor.rgb*=.70+.30*smoothstep(-1.,8.,vP.y);}
 if(vF.x>-5.){${HEAD}const float CW=4.86,FH=3.7;vec2 p=q*vec2(CW,FH);float ty=mod(c.x+.5,3.),gf=step(c.y,.5),dr=(1.-gf)*step(1.,ty)*step(ty,2.),sm=(1.-gf)*step(2.,ty);
 float w=gf>.5?1.28:dr>.5?.86:sm>.5?.46:.74,y0=gf>.5?.05:dr>.5?.10:sm>.5?1.25:.92,y1=gf>.5?2.86:dr>.5?2.55:2.42;float ar=gf;float X=p.x-CW*.5;
 #define TOP(x) (y1-ar*(w-sqrt(max(w*w-(x)*(x),0.)))*.85)
 float top=TOP(X),in_=step(abs(X),w)*step(y0,p.y)*step(p.y,top);vec3 st=diffuseColor.rgb;
 /* foot of stone, a band above the ground floor, surrounds of lighter stone */
 {float fy=fwidth(p.y),b=smoothstep(.035+fy,.02,abs(p.y-FH+.10))*nr;if(gf>.5){st=mix(st,st*vec3(.86,.83,.80),1.);vec2 u=vec2(p.x/1.21+.5*mod(floor(p.y/.46),2.),p.y/.46),f=abs(fract(u)-.5);st*=1.+(hh(floor(u)+id)-.5)*.13*nr;st*=1.-.34*nr*max(smoothstep(.46,.5,f.y),smoothstep(.485,.5,f.x));st*=1.-.30*b;st*=1.+.18*step(FH-.34,p.y);}
  float rim=step(abs(X),w+.17)*step(y0-.12,p.y)*step(p.y,TOP(clamp(X,-w,w))+.17)*(1.-in_);st=mix(st,st*1.16+.012,rim*nr);
  /* under a balcony and a sill the wall lies in shade */st*=1.-.22*(1.-gf)*smoothstep(.55,.0,abs(p.y-y0+.40)/1.)*step(abs(X),w+.1)*step(p.y,y0);}
 vec3 co=st;if(in_>.5){vec2 h=vec2(X,p.y)+r.xy/r.z*.34;float tp=TOP(clamp(h.x,-w,w));if(h.y>tp)co=st*.30;else if(h.y<y0)co=st*.92;else if(abs(h.x)>w)co=st*(h.x*(N.x+N.z*.6)>0.?.66:.46);else{
   float e=.05+fw*2.6,md=clamp(smoothstep(e,.02,min(w-abs(h.x),min(h.y-y0,tp-h.y)))+smoothstep(e*.8,.015,abs(h.x))*(1.-sm)+smoothstep(e*.7,.012,abs(h.y-(gf>.5?1.95:1.9)))*.8,0.,1.)*mix(.5,1.,nr);
   float a1=hh(id+17.),cu=max(step(.80,hh(id+47.)),step(.35,a1)*step(w*(.35+.45*a1),abs(h.x)));float fo=.82+.18*sin(h.x*25.+a1*9.)*nr;vec3 gl=vec3(.20,.21,.22)*(.6+.4*h.y/3.);gl=mix(gl,vec3(.55,.50,.43)*fo,cu*.62);
   /* wooden shutters, closed here and there */float sh=(1.-gf)*(1.-dr)*step(.84,hh(id+61.));vec3 sw=vec3(.23,.15,.095)*(.75+.35*step(.5,fract(h.y/.09))*nr);
   co=mix(gl,vec3(.12,.075,.048),md);GL=(1.-md)*(1.-.6*cu)*(1.-sh);co=mix(co,sw,sh);
   vec2 fl=vec2(floor(id.x/1.99)*2.3,id.y*1.9);float on=step(hh(fl+5.),(gf>.5?.60:.46)*uN);vec3 tn=tone(hh(fl+31.)*.93)*(.95+1.35*hh(id+13.));
   vec3 rc=mix(vec3(.66,.57,.46),rm(vec2(h.x+CW*.5,h.y),r,CW,2.95,4.2,a1),nr);rc=mix(rc,vec3(.52,.44,.35)*fo,cu*.75);LC=on*tn*rc*1.1*(1.-.9*md)*(1.-sh)*smoothstep(0.,.55,uN);}}
 diffuseColor.rgb=co*mix(1.,.80,uN*(1.-GL));}`);lampLit(sand,'.13',1.0);lampLit(glass,'.12',.7);
/* everything plain: flat roofs get their covering, slabs a warm underside in the evening, all of it steps back when the lights go on */
const plain=fac(std(0xffffff,.82,0,{vertexColors:true}),`float hi=smoothstep(3.,5.,vWq.y);
 if(N.y>.8&&vWq.y>4.6){vec2 g=vWq.xz;float f=max(fwidth(g.x),fwidth(g.y)),n1=hn(g*.17+vWq.y),n2=hn(g*.9),n3=hn(g*23.);vec3 k=diffuseColor.rgb*vec3(.60,.59,.575);k*=.80+.26*n1+.14*n2;k*=1.+(n3-.5)*.34*(1.-smoothstep(.03,.25,f));
  /* sheets of covering, a little water that dried */vec2 u=vec2(g.x/1.9,g.y/7.4+.37*floor(g.x/1.9)),a=abs(fract(u)-.5);float s1=1.-smoothstep(.10,.55,f);k*=1.+(hh(floor(u))-.5)*.10;k*=1.-.26*s1*max(smoothstep(.478,.5,a.x),smoothstep(.494,.5,a.y));k*=1.-.20*smoothstep(.62,.78,hn(g*.11+31.));diffuseColor.rgb=k;}
 else if(N.y<-.5&&vWq.y>2.2){diffuseColor.rgb*=.86;vec2 g=vWq.xz/vec2(3.6,3.6),i=floor(g),f=(fract(g)-.5)*3.6;float on=step(hh(i+floor(vWq.y)*3.7),.42);LC=vec3(1.,.66,.36)*uN*(.030+on*(.16*exp(-dot(f,f)*.55)+.9*smoothstep(.13,.07,length(f))))*step(vWq.y,60.);}
 else if(abs(N.y)<.3&&hi>.5){float s=hn(vec2((vWq.x+vWq.z)*2.3,vWq.y*.22));diffuseColor.rgb*=.90+.13*s;}
 diffuseColor.rgb*=mix(1.,.80,uN*hi);`);lampLit(plain,'.13',.95);for(const m of[glass,sand,plain])EN.mat(m);
/* ---------- roof tiles ---------- */
const tile=std(0xffffff,.86,0,{vertexColors:true});tile.onBeforeCompile=s=>{s.uniforms.uN=U.uN;s.vertexShader='attribute vec2 fuv;varying vec2 vF;varying vec3 vWq,vGn;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvF=fuv;vGn=normal;vWq=(modelMatrix*vec4(position,1.)).xyz;');
 s.fragmentShader='uniform float uN;varying vec2 vF;varying vec3 vWq,vGn;\n'+HH+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float tf=max(fwidth(vF.x),fwidth(vF.y)),t1=1.-smoothstep(.05,.20,tf),t2=1.-smoothstep(.18,1.1,tf);{vec2 u=vec2(vF.x/.30,vF.y/.42),i=floor(u),f=fract(u);float h=hh(i+3.);
  diffuseColor.rgb*=1.+((h-.5)*.36)*t1;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*mix(vec3(1.16,.98,.84),vec3(.80,.86,.94),hh(i*1.7+9.)),.55*t1);
  diffuseColor.rgb*=mix(1.,.52+.62*sqrt(max(0.,1.-pow(abs(f.x-.5)*2.,2.))),t1);diffuseColor.rgb*=1.-.45*smoothstep(.78,1.,f.y)*t1;
  /* courses still show from further off, then only patches of older and newer clay */
  diffuseColor.rgb*=1.-.16*smoothstep(.55,1.,fract(vF.y/1.26))*t2*(1.-t1);diffuseColor.rgb*=1.+(hh(floor(vF/vec2(.9,1.26)))-.5)*.20*t2;float a=hn(vWq.xz*.12),b=hn(vWq.xz*.55+7.),d=hn(vec2(vF.x*1.6,vF.y*.18));diffuseColor.rgb*=.70+.30*a+.18*b+.12*d;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.17,.13),.13*smoothstep(.60,.85,hn(vWq.xz*.33+19.)));}
 diffuseColor.rgb*=mix(1.,.70,uN);`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec3 A=normalize(vec3(vGn.z,0.,-vGn.x)+1e-5);float sx=(fract(vF.x/.30)-.5)*2.;normal=normalize(normal+(viewMatrix*vec4(A,0.)).xyz*sx*.62*t1);}`)};tile.customProgramCacheKey=()=>'axtile';lampLit(tile,'.10',.6);
const rail=std(0x9fb2b4,.05,.1,{transparent:true,opacity:.2,depthWrite:false,side:T.DoubleSide,envMapIntensity:1.3});rail.onBeforeCompile=s=>{s.vertexShader='attribute vec2 fuv;varying vec2 vF;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvF=fuv;');s.fragmentShader='varying vec2 vF;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 {float fy=fwidth(vF.y),fx=fwidth(vF.x),b=1.-smoothstep(.05,.05+fy*1.3,1.-vF.y),e=(1.-smoothstep(.022,.022+fx*1.2,abs(fract(vF.x/1.25)-.5)*1.25-.0))*min(1.,.05/max(fx,1e-3));float k=max(b*min(1.,.10/max(fy,1e-3)),e*.8);diffuseColor=mix(diffuseColor,vec4(.055,.056,.060,.92),clamp(k,0.,1.));}`)};rail.customProgramCacheKey=()=>'axrail';
/* iron railing: bars near, a thin veil from afar */
const iron=std(0x1c1a19,.55,.3,{transparent:true,depthWrite:false,side:T.DoubleSide});iron.onBeforeCompile=s=>{s.vertexShader='varying vec2 vU;varying float vS;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvU=uv;vS=normal.y;');s.fragmentShader='varying vec2 vU;varying float vS;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 {float f=fwidth(vU.x)+1e-4,b=smoothstep(.013+f,.013,abs(fract(vU.x/.115)-.5)*.115),n=1.-smoothstep(.02,.07,f),y=vU.y,fy=fwidth(y)+1e-4,h=max(smoothstep(.05+fy,.05,1.-y),smoothstep(.035+fy,.035,abs(y-.10)));diffuseColor.a=max(mix(.34,b,n),h*.95);}`)};iron.customProgramCacheKey=()=>'axiron';
/* the town further off: floors of windows, some houses nearly dark, some lively */
function block(){const m=std(0xffffff,.9);m.onBeforeCompile=s=>{s.uniforms.uN=U.uN;s.vertexShader='varying vec3 vQ,vB,vNb;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n{vec3 sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vQ=(position+.5)*sc;vB=instanceMatrix[3].xyz;vNb=normal;}');
 s.fragmentShader='uniform float uN;varying vec3 vQ,vB,vNb;\n'+HH+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec3 wl=vec3(0.);{float bh=hh(floor(vB.xz)+.5);diffuseColor.rgb*=mix(1.,.34,uN)*(.84+.26*bh);if(abs(vNb.y)<.4){vec2 q=vec2(abs(vNb.x)>.5?vQ.z:vQ.x,vQ.y)/vec2(3.1,3.3),c=floor(q),f=fract(q);float fw=max(fwidth(q.x),fwidth(q.y)),n=1.-smoothstep(.25,1.,fw);
  float w=smoothstep(.22,.28,f.x)*smoothstep(.78,.72,f.x)*smoothstep(.26,.32,f.y)*smoothstep(.80,.74,f.y);float bal=step(.72,hh(vec2(c.x*.5+bh*9.,3.)));diffuseColor.rgb*=1.-mix(.24,.70*w,n);diffuseColor.rgb*=1.-.34*bal*n*smoothstep(.0,.30,f.y)*smoothstep(1.,.75,f.y);diffuseColor.rgb*=1.-.22*n*smoothstep(.07,.0,f.y);
  float k=hh(c+floor(vB.xz)*1.3+vNb.xz*9.),on=step(k,mix(.02,.05+.26*bh*bh,uN)),t=hh(c*1.7+vB.xz);vec3 tn=t<.6?vec3(1.15,.62,.26):t<.9?vec3(1.05,.76,.46):vec3(.7,.8,1.);wl=tn*uN*mix(.006+.022*bh*bh,w*on*(.45+.8*hh(c+vB.zx)),n);}
  else if(vNb.y>.5){vec2 g=vQ.xz;diffuseColor.rgb*=.66+.20*hn(g*.16+bh*40.)+.12*hn(g*.7);vec2 u=floor(g/5.5);vec2 a=fract(g/5.5);float un=step(.80,hh(u+bh*7.))*step(.25,a.x)*step(a.x,.62)*step(.3,a.y)*step(a.y,.60);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.55,un*(1.-smoothstep(1.5,5.,fwidth(g.x))));}}`).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=wl;').replace('#include <aomap_fragment>','#include <aomap_fragment>\nreflectedLight.indirectSpecular*=mix(1.,.2,uN);reflectedLight.indirectDiffuse*=mix(1.,.55,uN);')};m.customProgramCacheKey=()=>'axblk';return m}
/* ---------- shapes ---------- */
const gT=new Geo(),gP=new Geo(),gR=new Geo(),BX=new T.BoxGeometry(1,1,1),L={},O=new T.Object3D();
const put=(k,x,y,z,ry,sx,sy,sz,c)=>{O.position.set(x,y,z);O.rotation.set(0,ry,0);O.scale.set(sx,sy,sz);O.updateMatrix();(L[k]??=[]).push([O.matrix.clone(),c||new T.Color(1,1,1),EN.no])};
const cW=col(0xd9cfc2),cGr=[0x8d8f90,0xa3a4a3,0x787b7e].map(col),cDk=col(0x55575a),cCl=[0x785446,0x7f5a4a,0x704f42,0x7c5d4f].map(col);
const inP=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a.y>y)!=(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)c=!c}return c};
/* a low wall round a flat roof */
function ring(p,y,h=.55,t=.42,c=cW){const q=inset(p,t);gP.wall(p,y,y+h,c,1e6,1);gP.wall(q.slice().reverse(),y,y+h,c,1e6,1);for(let i=0;i<p.length;i++){const j=(i+1)%p.length,A=p[i],B=p[j],C=q[j],D=q[i];for(const v of[A,B,C,A,C,D])gP.v(v.x,y+h,-v.y,0,1,0,-9,-9,c)}}
/* what stands on it: stair house, cooling units on rails, pipes, vents */
function kit(p,y,n=8,core=1){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const v of p){a=Math.min(a,v.x);c=Math.max(c,v.x);b=Math.min(b,v.y);d=Math.max(d,v.y)}const q=inset(p,2.6),lx=c-a,ly=d-b,al=ly>lx,used=[];const free=(x,z,w,l)=>{for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]])if(!inP(q,x+i*w/2,z+j*l/2))return 0;for(const u of used)if(Math.abs(u[0]-x)<(u[2]+w)/2+.5&&Math.abs(u[1]-z)<(u[3]+l)/2+.5)return 0;used.push([x,z,w,l]);return 1};
 const cx=(a+c)/2,cz=(b+d)/2;if(core)for(const k of ly>38||lx>38?[-.22,.24]:[.1]){const x=al?cx:cx+k*lx,z=al?cz+k*ly:cz,w=al?3.4:5.6,l=al?5.6:3.4;if(free(x,z,w,l)){put('kub',x,y+1.15,-z,0,w,2.3,l,cW);put('kub',x,y+2.36,-z,0,w+.5,.14,l+.5,cGr[1]);put('kub',x+(al?w/2:0),y+.98,-z+(al?0:l/2),0,al?.06:.95,1.95,al?.95:.06,cDk)}}
 for(let i=0,t=0;i<n&&t<n*9;t++){const x=rr(a,c),z=rr(b,d),k=2+(rnd()*3|0),w=al?1.15:k*1.5,l=al?k*1.5:1.15;if(!free(x,z,w,l))continue;i++;for(let j=0;j<k;j++){const o=(j-(k-1)/2)*1.45,X=al?x:x+o,Z=al?z+o:z;put('kub',X,y+.62,-Z,0,.92,.80,1.08,cGr[j%2]);put('fan',X,y+1.03,-Z,0,.74,.05,.74,cDk)}put('kub',x,y+.13,-z,0,al?.10:l+w,.1,al?w+l:.10,cDk)}
 for(let i=0;i<n;i++){const x=rr(a,c),z=rr(b,d);if(free(x,z,.5,.5))put('fan',x,y+.42,-z,0,.36,.85,.36,cGr[0])}
 if(n>5)for(let i=0;i<2;i++){const x=cx+(al?(i?-1:1)*lx*.24:0),z=cz+(al?0:(i?-1:1)*ly*.24),l=(al?ly:lx)*.42;if(inP(q,x,z))put('kub',x,y+.30,-z,0,al?.34:l,.26,al?l:.34,cGr[1])}}
/* clear railing along an edge */
function glassRail(p,y,h=1.02){const q=inset(p,.14);for(let i=0,s=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length],dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy);if(l<.03)continue;const nx=dy/l,nz=dx/l,u=l*SC;for(const[v,Y,U_,W]of[[a,y,s,0],[b,y,s+u,0],[b,y+h,s+u,1],[a,y,s,0],[b,y+h,s+u,1],[a,y+h,s,1]])gR.v(v.x,Y,-v.y,nx,0,nz,U_,W,cW);s+=u}}
/* walls between neighbours' balconies, plants and a table on some of them */
function fins(p,dp,y0,y1,step,c){for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy);if(l<step*1.6)continue;const n=Math.round(l/step),nx=dy/l,ny=-dx/l,ry=Math.atan2(nx,-ny);for(let j=0;j<=n;j++){const t=(j+(j==0?.12:j==n?-.12:0))/n,o=dp/2+.05,x=a.x+dx*t-nx*o,z=a.y+dy*t-ny*o;if(j&&j<n)put('kub',x,(y0+y1)/2,-z,ry,.16,y1-y0,dp-.25,c);
  if(j<n&&rnd()<(mobile?.16:.36)){const g=t+rr(.14,.30)/n*2,X=a.x+dx*g-nx*.62,Z=a.y+dy*g-ny*.62;put('kub',X,y0+.24,-Z,ry,rr(.8,1.5),.42,.38,rnd()<.5?cDk:cGr[1]);put('gul',X,y0+.38,-Z,rr(0,6),rr(.42,.62),rr(.5,.85),rr(.42,.62),new T.Color().setHSL(rr(.22,.30),rr(.30,.45),rr(.16,.26)))}
  if(j<n&&rnd()<.30){const g=t+rr(.55,.75)/n,X=a.x+dx*g-nx*1.0,Z=a.y+dy*g-ny*1.0;put('fan',X,y0+.37,-Z,0,.62,.74,.62,cDk);for(const s of[-1,1])put('kub',X+dx/l*.75*s,y0+.42,-(Z+dy/l*.75*s),ry,.44,.78,.46,cW)}}}}
/* hipped roof of clay tiles over a rectangle; wide ones keep an open terrace in the middle */
function hip(r,e,c,sl=.25,mr=2.3,ov=.75){let[x0,z0,x1,z1]=r;x0-=ov;z0-=ov;x1+=ov;z1+=ov;const hw=Math.min(x1-x0,z1-z0)/2,i=Math.min(hw,mr/(sl*SC)),y=e+i*SC*sl,ln=Math.hypot(i*SC,y-e),o=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],n=[[x0+i,z0+i],[x1-i,z0+i],[x1-i,z1-i],[x0+i,z1-i]],q=1/Math.hypot(1,sl);
 for(let k=0;k<4;k++){const a=o[k],b=o[(k+1)%4],d=n[(k+1)%4],g=n[k],ax=k%2,N=[[0,-1],[1,0],[0,1],[-1,0]][k],U_=p=>p[ax]*SC*(k<2?1:-1),v=(p,Y,w)=>gT.v(p[0],Y,p[1],N[0]*sl*q,q,N[1]*sl*q,U_(p),w,c);v(b,e,ln);v(a,e,ln);v(g,y,0);v(b,e,ln);v(g,y,0);v(d,y,0);
  /* ridge tiles on the hips */const m=[(a[0]+g[0])/2,(a[1]+g[1])/2],dx=(g[0]-a[0]),dz=(g[1]-a[1]),L_=Math.hypot(dx,dz);O.position.set(m[0],(e+y)/2+.07,m[1]);O.rotation.set(-Math.atan2(y-e,L_),Math.atan2(dx,dz),0,'YXZ');O.scale.set(.26,.16,Math.hypot(L_,y-e));O.updateMatrix();(L.kub_??=[]).push([O.matrix.clone(),c.clone().multiplyScalar(.80),EN.no])}
 const f=poly([x0,z0,x1,z0,x1,z1,x0,z1]);gP.wall(f,e-.26,e+.01,cW,1e6,1);gP.cap(f,e-.26,cW,1);
 if(hw-i>.6){const f2=poly([n[0][0],n[0][1],n[1][0],n[1][1],n[2][0],n[2][1],n[3][0],n[3][1]]);gP.wall(f2.slice().reverse(),y-1,y+.02,cW,1e6,1);gP.cap(f2,y-1,cGr[1]);kit(f2,y-1,6,1)}else{const a=x1-x0>z1-z0,l=Math.abs(a?n[1][0]-n[0][0]:n[2][1]-n[1][1]);if(l>1)put('kub_',(x0+x1)/2,y+.05,(z0+z1)/2,0,a?l:.30,.17,a?.30:l,c.clone().multiplyScalar(.80));
  for(let k=0;k<3;k++){const t=rr(-.38,.38)*l,s=rnd()<.5?-1:1,o_=hw*rr(.25,.5)*s,X=(x0+x1)/2+(a?t:o_),Z=(z0+z1)/2+(a?o_:t);put('kub',X,y+.05,Z,0,.85,1.7,.62,cW);put('kub',X,y+.95,Z,0,1.02,.14,.8,cDk)}}}
const M={glass,sand,plain,block,sandRoof:(f,h,i)=>{const c=cCl[i%4],e=h-.62;if(f.length==16){const x0=f[0],z0=f[1],x1=f[2],t=f[5]-f[1],z1=f[13];hip([x0,z0,x0+t,z1],e,c);hip([x0,z0,x1,z0+t],e,c);hip([x0,z1-t,x1,z1],e,c)}else hip([f[0],f[1],f[4],f[5]],e,c);
  /* balconies: every third row of windows, first to third floor */
  const p=poly(f);for(let j=0;j<p.length;j++){const a=p[j],b=p[(j+1)%p.length],dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy);if(l<4.2*.6)continue;const k=Math.max(1,Math.round(l/4.2)),nx=dy/l,ny=-dx/l,ry=Math.atan2(nx,-ny);for(let u=1;u<k;u+=3)for(let fl=1;fl*3.7+3<h-1;fl++){const t=(u+.5)/k,o=.52,x=a.x+dx*t+nx*o,z=a.y+dy*t+ny*o,y=fl*3.7;put('kub',x,y+.0,-z,ry,2.45,.18,1.12,cW);put('dem',x,y+.09,-z,ry,1,1,1);if(rnd()<.35)put('gul',x+dx/l*rr(-.8,.8),y+.12,-z-dy/l*0,rr(0,6),.38,.62,.38,new T.Color().setHSL(rr(.22,.30),.36,.20))}}},
 resi:(p,y0,y1,f,n,ins,tight,pent)=>{if(ins>1&&n>1)for(let i=1;i<n;i++){const y=y0+i*f+.25;glassRail(p,y);fins(p,ins,y,y0+(i+1)*f-.25,7.2,cW)}if(pent)kit(inset(p,pent),y1+2.6,5,0),ring(inset(p,pent),y1+2.6,.35,.3);else ring(p,y1+(tight?.55:.25),.5),kit(p,y1+(tight?.55:.25),5)},
 pb:(slab,i,y,f)=>{const Y=y+f+.35;if(i<6){glassRail(slab,Y);fins(slab,2.1,Y,Y+f-.65,7.4,cW)}else{ring(slab,Y,.50);kit(slab,Y,6)}},
/* ---------- into the scene ---------- */
build(env,bush){for(const m of[tile,rail,iron])EN.mat(m);const add=(g,m,cast)=>{const n=g.p.length/3;if(!n)return;const q=new T.BufferGeometry();for(const[k,a,s]of[['position',g.p,3],['normal',g.n,3],['fuv',g.u,2],['color',g.c,3],['aq',g.b,1]])q.setAttribute(k,new T.Float32BufferAttribute(a,s));const o=new T.Mesh(q,m);o.customDepthMaterial=EN.dm;o.castShadow=cast;o.receiveShadow=true;o.frustumCulled=false;env.add(o);return o};
 add(gT,tile,true);add(gP,plain,true);const rl=add(gR,rail,false);if(rl){rl.renderOrder=2;rl.name='c-axrail'}
 const dem=(()=>{const g=new T.BufferGeometry(),P=[],N=[],W=[],q=(a,b,n)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])*SC;for(const[p,y,u]of[[a,0,0],[b,0,l],[b,1,l],[a,0,0],[b,1,l],[a,1,0]]){P.push(p[0],y,p[1]);N.push(...n);W.push(u,y)}};q([-1.2,.52],[1.2,.52],[0,0,1]);q([1.2,.52],[1.2,-.52],[1,0,0]);q([-1.2,-.52],[-1.2,.52],[-1,0,0]);g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(W,2));return g})();
 const mK=lampLit(std(0xffffff,.8),'.13',.9),mG=lampLit(std(0xffffff,.95,0,{side:T.DoubleSide,vertexColors:true,envMapIntensity:.5}),'.2',.7),dk=(m)=>{const o=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{o?.call(m,s,r);s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=mix(1.,.80,uN);')};const k=m.customProgramCacheKey;m.customProgramCacheKey=()=>k.call(m)+'dk';return m};dk(mK);const mT=tile2();for(const m of[mK,mG,mT])EN.mat(m);
 for(const[k,g,m,cast]of[['kub',BX,mK,true],['kub_',BX,mT,false],['fan',new T.CylinderGeometry(.5,.5,1,10),mK,false],['dem',dem,iron,false],['gul',bush,mG,false]]){const l=L[k];if(!l)continue;const i=new T.InstancedMesh(EN.geo(g,l.map(q=>q[2])),m,l.length);i.customDepthMaterial=EN.dm;l.forEach(([a,c],j)=>{i.setMatrixAt(j,a);i.setColorAt(j,c)});i.castShadow=cast;i.receiveShadow=true;i.frustumCulled=false;i.name='c-ax'+k;if(k=='dem')i.renderOrder=2;env.add(i)}
 M.say={ucbucaq:(gT.p.length+gP.p.length+gR.p.length)/9|0,qutu:Object.fromEntries(Object.entries(L).map(([k,v])=>[k,v.length]))}}};
function tile2(){return lampLit(std(0xffffff,.9),'.10',.6)}
/* ---------- street light ---------- */
/* asphalt: brighter under the lamps, and a soft streak of their light towards the eye */
M.yol=m=>{const o=m.onBeforeCompile,k=m.customProgramCacheKey();m.onBeforeCompile=(s,r)=>{o.call(m,s,r);s.fragmentShader=s.fragmentShader.replace('vec3(1.9,1.0,.42)','vec3(2.2,.99,.30)').replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 if(uN>.02){vec3 v=vGw-cameraPosition;float D=length(v);v/=D;vec2 d=normalize(v.xz+1e-4);float gz=pow(1.-min(1.,abs(v.y)),4.),l=0.;for(int i=1;i<7;i++){float a=float(i);vec2 gu=(vGw.xz+d*(a*a*.75+a*1.3)-gR.xy)/(gR.zw-gR.xy);l+=pow(texture2D(glowT,vec2(gu.x,1.-gu.y)).r,2.2)*(1.05-a*.13);}totalEmissiveRadiance+=vec3(1.5,.80,.34)*l*uN*gz*.085*(.55+.9*nY(vGw.xz*vec2(.8,.8)));}`)};m.customProgramCacheKey=()=>k+'ax';return m};
const PV=`uniform float uH;attribute vec2 aD;attribute vec3 aC;attribute float aS;varying vec3 vC;`,PF=`uniform float uN;varying vec3 vC;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float k=exp(-r*r*14.)*1.5+pow(1.-r,3.)*.42;gl_FragColor=vec4(vC*k*uN,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,uH={value:720},pm=(vertexShader)=>new T.ShaderMaterial({uniforms:{uN:U.uN,uT:U.uT,uH},vertexShader,fragmentShader:PF,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,toneMapped:false});
/* lamps never shrink below a point of light */
M.lamp=(o,px)=>{const m=o.material;m.blending=T.CustomBlending;m.blendSrc=T.OneFactor;m.blendDst=T.OneMinusSrcAlphaFactor;m.onBeforeCompile=s=>{s.uniforms.uH=uH;
 /* from close by the glow is held small and lies over what is behind it, so it stays yellow in front of pink clouds */
 s.vertexShader='uniform float uH;varying float vNr;\n'+s.vertexShader.replace('#include <logdepthbuf_vertex>','vNr=smoothstep(uH*.035,uH*.12,gl_PointSize);gl_PointSize=max(min(gl_PointSize,uH*.035+(gl_PointSize-uH*.035)*.50),'+px.toFixed(1)+');\n#include <logdepthbuf_vertex>');
 s.fragmentShader='varying float vNr;\n'+s.fragmentShader.replace(/}\s*$/,' float aN=gl_FragColor.a;vec3 cN=mix(gl_FragColor.rgb,mix(vec3(1.,.70,.30),vec3(1.,.92,.70),smoothstep(.25,.85,aN)),vNr);gl_FragColor=vec4(cN*aN,aN*vNr*.70);}')};m.customProgramCacheKey=()=>'axl2'+px};
/* cars: white in front, red behind, a patch of light on the road ahead; further out only their lights run along the streets */
M.cars=(env,YX,RD,R)=>{const C=YX.cars,n=C.length*4,g=new T.BufferGeometry(),P=new Float32Array(n*3),D=new Float32Array(n*2),K=new Float32Array(n*3),Z=new Float32Array(n);for(let i=0;i<n;i++){const h=i%4<2;K.set(h?[1.25,1.10,.86]:[1.1,.075,.035],i*3);Z[i]=h?1.5:1.0}
 g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('aD',new T.BufferAttribute(D,2));g.setAttribute('aC',new T.BufferAttribute(K,3));g.setAttribute('aS',new T.BufferAttribute(Z,1));
 const o=new T.Points(g,pm(PV+`void main(){vec4 w=modelMatrix*vec4(position,1.),m=viewMatrix*w;vec3 e=normalize(cameraPosition-w.xyz);float f=smoothstep(-.10,.45,dot(e.xz,aD)+.10*e.y);vC=aC*f;gl_PointSize=clamp(aS*projectionMatrix[1][1]*uH*.5/-m.z,aS*uH*.0062,90.);m.xyz+=vec3(0.,0.,.25);gl_Position=projectionMatrix*m;}`));o.frustumCulled=false;o.renderOrder=6;o.name='c-axisiq';env.add(o);
 const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d'),d=x.createImageData(64,128);for(let j=0;j<128;j++)for(let i=0;i<64;i++){const v=j/127,u=(i-31.5)/32,w=.22+.62*v,k=Math.exp(-Math.pow(u/w,2)*2.6)*Math.min(1,v*9)*Math.pow(1-v,1.5)*1.5;d.data.set([255,255,255,Math.min(255,255*k)],((127-j)*64+i)*4)}x.putImageData(d,0,0);const tx=new T.CanvasTexture(c);
 const bm=new T.MeshBasicMaterial({map:tx,color:0xffd9a0,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-7,polygonOffsetUnits:-7,fog:false}),b=new T.InstancedMesh(new T.PlaneGeometry(5.4,17).rotateX(-Math.PI/2).translate(0,0,-10.6),bm,C.length);b.frustumCulled=false;b.renderOrder=5;b.name='c-axsua';env.add(b);
 const m4=new T.Matrix4(),q4=new T.Quaternion(),Y=new T.Vector3(0,1,0),v3=new T.Vector3(),s3=new T.Vector3(),upd=()=>{uH.value=R.domElement.height;const N=U.uN.value;bm.opacity=.34*N;b.visible=o.visible=N>.03;if(!b.visible)return;C.forEach((r,i)=>{const a=r.a||0,fx=-Math.sin(a),fz=-Math.cos(a),f=r.cl?1:Math.min(1,Math.min(r.t,r.TT-r.t)/2);for(let k=0;k<4;k++){const h=k<2,s=k%2?1:-1,l=h?2.32:-2.36,j=i*4+k;P[j*3]=r.x+(fx*l-fz*s*.62)/SC;P[j*3+1]=h?.66:.86;P[j*3+2]=r.z+(fz*l+fx*s*.62)/SC;D[j*2]=h?fx:-fx;D[j*2+1]=h?fz:-fz;Z[j]=(h?1.5:1.0)*f}
   m4.compose(v3.set(r.x,.05,r.z),q4.setFromAxisAngle(Y,a),s3.set(f,f,f));for(const k of[0,2,4,6,8,10])m4.elements[k]/=SC;b.setMatrixAt(i,m4)});b.instanceMatrix.needsUpdate=true;for(const k of['position','aD','aS'])g.attributes[k].needsUpdate=true};
 const d0=YX.drive;YX.drive=t=>{d0(t);upd()};M.upd=upd;upd();
 /* streets far from the plot */
 {const A=[],B=[],W=[],Cc=[],Q=[];for(const[w,p]of RD)for(let i=1;i<p.length;i++){let[ax,az]=p[i-1],[bx,bz]=p[i];const l=Math.hypot(bx-ax,bz-az);if(p.length>2&&i%6!=1)continue;if(p.length>2){const e=p[Math.min(p.length-1,i+5)];bx=e[0];bz=e[1]}const L_=Math.hypot(bx-ax,bz-az);if(L_<60||w<6.5)continue;const n=Math.round(L_/(mobile?46:27)),nx=-(bz-az)/L_,nz=(bx-ax)/L_,o=w*.24;for(let k=0;k<n;k++){const s=k%2?1:-1,ph=rnd(),v=rr(.8,1.15);const a=[ax+nx*o*s,az+nz*o*s],b_=[bx+nx*o*s,bz+nz*o*s],[f,t]=s>0?[a,b_]:[b_,a];for(const h of[1,0])for(const e of[-1,1]){A.push(f[0],.75,f[1]);B.push(t[0],t[1]);W.push(ph,v*8/L_/SC,h?2/L_:-2/L_,e*.6);Cc.push(...(h?[1.1,.95,.72]:[1.,.07,.03]));Q.push(h?1.5:1.05)}}}
  const g2=new T.BufferGeometry();g2.setAttribute('position',new T.Float32BufferAttribute(A,3));g2.setAttribute('aD',new T.Float32BufferAttribute(B,2));g2.setAttribute('aW',new T.Float32BufferAttribute(W,4));g2.setAttribute('aC',new T.Float32BufferAttribute(Cc,3));g2.setAttribute('aS',new T.Float32BufferAttribute(Q,1));
  const o2=new T.Points(g2,pm(PV+`uniform float uT;attribute vec4 aW;void main(){vec2 d=aD-position.xz;float t=fract(aW.x+uT*aW.y);vec2 u=normalize(d),p=position.xz+d*(t+aW.z)+vec2(-u.y,u.x)*aW.w;vec4 w=modelMatrix*vec4(p.x,position.y,p.y,1.),m=viewMatrix*w;vec3 e=normalize(cameraPosition-w.xyz);float h=aW.z>0.?1.:-1.;float f=smoothstep(-.10,.45,dot(e.xz,u)*h+.10*e.y)*smoothstep(0.,.05,t)*smoothstep(1.,.95,t);
   f*=smoothstep(170.,260.,length(cameraPosition-w.xyz))*smoothstep(205.,250.,length(w.xz-vec2(0.,10.)));vC=aC*f*.85;gl_PointSize=clamp(aS*projectionMatrix[1][1]*uH*.5/-m.z,aS*uH*.0040,24.)*step(.004,f);gl_Position=projectionMatrix*m;}`));o2.frustumCulled=false;o2.renderOrder=6;o2.name='c-axaxin';env.add(o2);M.say.axin=Q.length/4}};
/* ---------- air: from which distance and how fast the haze comes. Both go into one number, the page's own fog value ---------- */
M.hava=(d,n)=>{n=Math.max(0,n*2-1);/* sunset (half) stays as it was */const st=Math.floor(d+130-15*n),L=1150-810*n;return st+L/2000};
M.reng=(c,k,n)=>{n=Math.max(0,n*2-1);const e=n*n*(3-2*n);c.lerp(new T.Color().setRGB(k[1][0]*.026+k[2][0]*.004+.0006,k[1][1]*.034+k[2][1]*.004+.0008,k[1][2]*.056+k[2][2]*.004+.0016),e)};
return M}
