// Beach things: an open umbrella with eight sagging panels, a closed one, loungers with thick cushions and different backs, towels, a small round table.
import * as T from './three.module.js';
import{Forma,K,formaMat}from'./forma.js?v=2728';
const WD=[.60,.44,.30,K.MATT],WD2=[.52,.37,.25,K.MATT],CU=[.955,.945,.92,K.CLOTH],BS=[.50,.49,.47,K.MATT],PI=Math.PI;
/* open umbrella: r = radius, y = height of the edge */
export function cetir(q=2,{r=1.75,y=2.12,h=.62}={}){const F=new Forma(),n=8,m=q>1?4:2,M=q>1?4:2,sh=[.985,.94,.995,.955,.97,.99,.935,.975];
 const P=(i,j,t,r0,y0,h0)=>{/* i panel, j step in it, t from the top to the edge */const u=j/m,a=(i+u)/n*2*PI,s=4*u*(1-u),R=t*r0*(1-.085*s*t)*(1-(1-Math.cos(PI/n))*0);return[Math.cos(a)*R,y0+h0*(1-Math.pow(t,1.12))-.055*s*Math.sin(Math.min(1,t*1.1)*PI*.55)*t,Math.sin(a)*R]};
 for(let i=0;i<n;i++){const c=[.865*sh[i],.840*sh[i],.780*sh[i],K.SAIL],R=[];for(let k=0;k<=M;k++){const t=.16+.84*k/M,o=[];for(let j=0;j<=m;j++)o.push(P(i,j,t,r,y,h));R.push(o)}F.loft(R,c,{flip:true});
  /* the hanging edge */const E=[R[M],R[M].map((p,j)=>[p[0]*1.004,p[1]-.125+.014*Math.sin((i*m+j)*1.9),p[2]*1.004])];F.loft(E,[c[0]*.97,c[1]*.97,c[2]*.97,K.SAIL],{flip:true});
  /* small cap that lets the wind out */const C=[];for(let k=0;k<=1;k++){const o=[];for(let j=0;j<=m;j++){const p=P(i,j,k?1:.03,r*.27,y+h*.905,.135);o.push(p)}C.push(o)}F.loft(C,c,{flip:true});
  if(q>1){const a=i/n*2*PI,e=[Math.cos(a)*r*.985,y-.012,Math.sin(a)*r*.985],t=[Math.cos(a)*.05,y+h*.86,Math.sin(a)*.05],k=[(e[0]+t[0])/2,(e[1]+t[1])/2-.005,(e[2]+t[2])/2];F.rod(t,e,.010,WD,4);F.rod([Math.cos(a)*.045,y-.13,Math.sin(a)*.045],k,.008,WD,4)}}
 F.geo(new T.CylinderGeometry(.024,.027,y+h+.10,q>1?10:6).translate(0,(y+h+.10)/2,0),WD);F.geo(new T.SphereGeometry(.035,8,6).translate(0,y+h+.12,0),WD);if(q>1)F.geo(new T.CylinderGeometry(.050,.050,.07,10).translate(0,y-.13,0),WD2);
 F.geo(new T.CylinderGeometry(.27,.30,.075,q>1?18:9).translate(0,.03,0),BS);F.geo(new T.CylinderGeometry(.045,.05,.22,8).translate(0,.16,0),BS);return F}
/* closed: the cloth hangs in folds round the pole, tied once */
export function bagli(q=2,{y=2.12,h=.62}={}){const F=new Forma(),n=q>1?32:16,L=[[2.74,.035],[2.55,.085],[2.2,.120],[1.78,.135],[1.60,.082],[1.52,.098],[1.25,.150],[1.02,.165]],R=L.map(([Y,r],i)=>{const o=[];for(let j=0;j<=n;j++){const a=j/n*2*PI,w=1+(i>3&&i<5?.10:.26)*Math.cos(a*8+i*.35)+.06*Math.sin(a*3+i);o.push([Math.cos(a)*r*w,Y+(i==L.length-1?.05*Math.cos(a*8+i*.35):0),Math.sin(a)*r*w])}return o});F.loft(R,(i,j)=>{const k=.90+.08*((j>>1)%2);return[.865*k,.84*k,.78*k,K.SAIL]},{flip:true,ring:true});
 F.geo(new T.CylinderGeometry(.024,.027,y+h+.10,8).translate(0,(y+h+.10)/2,0),WD);F.geo(new T.CylinderGeometry(.27,.30,.075,q>1?18:9).translate(0,.03,0),BS);return F}
/* lounger: head at +x, feet at -x, length 2 m; a = how far the back is raised, radians */
export const ARXA=[.62,.34,.05];
export function sezlonq(q=2,a=.62){const F=new Forma(),hx=.22,c=Math.cos(a),s=Math.sin(a),L=.76;
 for(const z of[-1,1]){F.box(-1,.225,z*.33-.022,1,.29,z*.33+.022,WD);for(const x of[-.90,.88])F.box(x-.028,0,z*.33-.028,x+.028,.23,z*.33+.028,WD2)}F.box(-1,.225,-.33,-.955,.29,.33,WD);F.box(.955,.225,-.33,1,.29,.33,WD);
 if(q>1)for(let i=0;i<9;i++)F.box(-.93+i*.128,.268,-.31,-.93+i*.128+.075,.286,.31,WD2);
 const bk=(x,y)=>[hx+x*c-y*s,.292+x*s+y*c];if(q>1){for(const z of[-.29,.29]){const p=bk(0,0),e=bk(L+.02,0);F.rod([p[0],p[1],z],[e[0],e[1],z],.017,WD,5)}if(a>.2){const p=bk(L*.62,0);for(const z of[-.27,.27])F.rod([p[0],p[1],z],[hx+.62,.27,z],.012,WD2,4)}}
 /* cushion: one soft shape, creased where it folds */const w=.31,t=.088,sec=(x,k=1)=>{const o=[],n=q>1?14:8;for(let j=0;j<=n;j++){const u=j/n*2*PI,e=.42,cx=Math.sign(Math.cos(u))*Math.pow(Math.abs(Math.cos(u)),e),cy=Math.sign(Math.sin(u))*Math.pow(Math.abs(Math.sin(u)),e+.15);o.push([x,cy*t*.5*k+t*.5+.004,cx*w*(.965+.035*k)])}return o};
 const st=q>1?[[-.985,.25],[-.965,.80],[-.90,1.02],[-.70,1.08],[-.50,1.02],[-.462,.62],[-.42,1.02],[-.22,1.08],[-.05,1.02],[-.012,.62],[.03,1.0],[.13,1.0]]:[[-.985,.3],[-.95,1],[.10,1.04]],A=st.map(([x,k])=>sec(x,k).map(p=>[p[0],p[1]+.288,p[2]])),B_=q>1?[[.05,1.0],[.20,1.07],[.36,1.0],[.395,.62],[.435,1.0],[.60,1.07],[.72,1.0],[.755,.78],[.772,.22]]:[[.08,1.03],[.72,1],[.77,.3]],B=B_.map(([x,k])=>sec(x,k).map(p=>{const e=bk(p[0],p[1]);return[e[0],e[1],p[2]]}));
 F.loft([...A,...B],CU,{ring:true});F.fan(A[0],[-1,0,0],CU);F.fan(B[B.length-1],[c,s,0],CU);
 if(q>1){const R=[];for(const[z,r]of[[-.235,.012],[-.225,.045],[-.12,.062],[.12,.062],[.225,.045],[.235,.012]]){const o=[];for(let j=0;j<=10;j++){const u=j/10*2*PI,e=bk(.61+Math.cos(u)*r*1.6,t+.045+Math.sin(u)*r*.78);o.push([e[0],e[1],z])}R.push(o)}F.loft(R,[.93,.915,.885,K.CLOTH],{ring:true,flip:true})}return F}
/* a towel laid over the foot half; its colour comes from each copy */
export function desmal(){const F=new Forma(),R=[],y=.392;for(let i=0;i<=8;i++){const x=-.80+i*.10,o=[];for(let j=0;j<=10;j++){const u=j/10*2-1,z=u*.43,d=Math.max(0,Math.abs(z)-.318),w=.004*Math.sin(x*31+u*5)+.003*Math.sin(x*67);o.push([x+.012*Math.sin(u*4),y+.006+w-d*1.35,Math.sign(z)*Math.min(Math.abs(z),.330+d*.12)])}R.push(o)}F.loft(R,(i,j)=>i==1||i==6?[.80,.80,.80,K.CLOTH]:[1,1,1,K.CLOTH]);return F}
export function stol(q=2){const F=new Forma();F.geo(new T.CylinderGeometry(.215,.215,.028,q>1?20:8).translate(0,.40,0),WD);F.geo(new T.CylinderGeometry(.028,.034,.39,8).translate(0,.2,0),WD2);F.geo(new T.CylinderGeometry(.13,.15,.024,q>1?16:8).translate(0,.018,0),WD2);if(q>1){F.geo(new T.CylinderGeometry(.034,.027,.11,10,1,true).translate(.08,.47,.03),[.82,.88,.88,K.OWN]);F.geo(new T.CylinderGeometry(.031,.026,.075,10).translate(.08,.453,.03),[.93,.62,.28,K.OWN])}return F}
export const DSM=[0x9fb8c4,0xd8c3a0,0xc9d3cf,0xc77b62,0x5f7f93];
export function cimer(ctx){const mat=formaMat(ctx,{id:'cim',env:.85}),q=ctx.mobile?1:2,g={};const L={cetir:()=>cetir(q),bagli:()=>bagli(q),s0:()=>sezlonq(q,ARXA[0]),s1:()=>sezlonq(q,ARXA[1]),s2:()=>sezlonq(q,ARXA[2]),desmal,stol:()=>stol(q)};return{mat,geo:n=>g[n]||(g[n]=L[n]().out())}}
