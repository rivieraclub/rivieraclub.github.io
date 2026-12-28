/* Light at the end of the picture: a soft glow round lamps, windows and sun glints, light seen in the air
   (sun rays at dawn and sunset, lamps in the evening mist) and a film tone of its own for each time of day.
   Works on the finished picture: three small passes at a quarter of the size and one at full size. */
import*as T from'./three.module.js';
export function isiq({R,U,cam,sunDir,SC,mobile,q=()=>0}){
const uH={value:720},V2=T.Vector2,V3=T.Vector3,un=v=>({value:v}),clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
/* sun height | contrast, colour, gain, vignette | shadows, lights: colour shift | glow: power, from, tint | rays: power, tint */
const A=[
[-14,.22,1.09,.985,.15,[-.010,-.002,.015],[.012,.002,-.010], .46,.62,[1,.82,.60], 0,[1,.7,.4]],
[ -6,.22,1.10,.985,.14,[-.010,-.002,.016],[.013,.002,-.011], .44,.64,[1,.82,.60], 0,[1,.6,.35]],
[ -1,.22,1.11,.985,.12,[-.010,.000,.013],[.015,.000,-.009],  .36,.72,[1,.82,.60],.15,[1,.56,.30]],
[  3,.22,1.12,.98,.10,[-.011,.001,.012],[.014,-.002,-.006],  .30,.84,[1,.86,.66],.20,[1,.66,.36]],
[ 12,.18,1.08,.98,.08,[-.006,.001,.008],[.007,.001,-.004],  .40,.90,[1,.94,.82],.13,[1,.84,.60]],
[ 28,.14,1.07,.98,.06,[-.003,.001,.005],[.004,.001,-.002],  .55,.90,[1,.97,.90],0,[1,.95,.85]],
[ 60,.14,1.07,.98,.06,[-.003,.001,.005],[.004,.001,-.002],  .55,.90,[1,.98,.92],0,[1,1,1]]];
/* morning: clearer air, cooler shadows, paler gold than at sunset */
const AM=[8,.20,1.10,.98,.08,[-.010,.001,.013],[.009,.001,-.005],.27,.86,[1,.93,.78],.15,[1,.84,.58]];
const mix=(p,r,t)=>p.map((v,j)=>Array.isArray(v)?v.map((x,k)=>x+(r[j][k]-x)*t):v+(r[j]-v)*t);
const row=(a,am)=>{a=clamp(a,-14,60);let i=1;while(A[i][0]<a)i++;const k=mix(A[i-1],A[i],(a-A[i-1][0])/(A[i][0]-A[i-1][0]));return am>0?mix(k,AM,am*clamp(1-Math.abs(a-8)/14,0,1)):k};
const u={s:un(null),a:un(null),b:un(null),g:un(null),px:un(new V2()),sun:un(new V3()),asp:un(1),k:un(new T.Vector4()),sh:un(new V3()),hi:un(new V3()),gl:un(new T.Vector4()),gt:un(new V3()),rt:un(new V3()),on:un(1),nt:un(0)};
const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',mat=f=>new T.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:'varying vec2 v;'+f,depthTest:false,depthWrite:false,toneMapped:false,fog:false});
/* 1: the picture at a quarter of its size */
const m1=mat(`uniform sampler2D s;uniform vec2 px;void main(){gl_FragColor=vec4(.25*(texture2D(s,v+px*vec2(-1.,-1.)).rgb+texture2D(s,v+px*vec2(1.,-1.)).rgb+texture2D(s,v+px*vec2(-1.,1.)).rgb+texture2D(s,v+px).rgb),1.);}`);
/* 2: what shines: bright AND brighter than what lies round it, so a white wall or the sky does not glow. alpha: open sky by the sun */
const m2=mat(`uniform sampler2D a;uniform vec4 gl;uniform vec3 sun;uniform float asp;void main(){vec3 c=texture2D(a,v).rgb,m=textureLod(a,v,4.).rgb;float l=max(c.r,max(c.g,c.b)),n=dot(m,vec3(.3,.5,.2));
 float w=smoothstep(gl.y,min(1.,gl.y+.30),l)*smoothstep(gl.z,gl.z+.22,l-n);vec2 d=(v-sun.xy)*vec2(asp,1.);float r=sun.z>0.?smoothstep(.62,.97,dot(c,vec3(.4,.45,.15)))*exp(-dot(d,d)*5.):0.;gl_FragColor=vec4(c*c*w,r);}`);
/* 3: soft rings of growing size, and the sun's light drawn out behind roofs and trees */
const m3=mat(`uniform sampler2D b;uniform vec2 px;uniform vec3 sun;uniform float asp;float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1.,0.)),f.x),mix(hs(i+vec2(0.,1.)),hs(i+1.),f.x),f.y);}
 void main(){vec3 g=vec3(0.);float W[5]=float[5](.36,.28,.18,.08,.03);
 for(int i=0;i<5;i++){float L=float(i);vec2 r=px*4.*exp2(L)*1.1;vec3 t=textureLod(b,v,L).rgb*.2;for(int j=0;j<8;j++){float a=float(j)*.7854+L*.4;t+=textureLod(b,v+vec2(cos(a),sin(a))*r,L).rgb*.1;}g+=t*W[i];}
 float q=0.;if(sun.z>0.){vec2 d=(sun.xy-v)*.92/22.,p=v;float e=1.,w=0.;for(int i=0;i<22;i++){p+=d;q+=textureLod(b,p,1.6).a*e;w+=e;e*=.985;}vec2 h=(v-sun.xy)*vec2(asp,1.);float z=length(h);vec2 n=h/max(z,1e-4);float k=vn(n*1.6+3.)*.55+vn(n*4.1+11.)*.30+vn(n*9.7+5.)*.15,y=vn(n*2.7+20.);
  q=q/w*4.8*(.22+1.35*smoothstep(.42,.80,k))*smoothstep(.45+1.1*y,.05,z)*smoothstep(.02,.22,z)*(1.-.88*smoothstep(.0,.5,textureLod(b,v,1.).a));}gl_FragColor=vec4(sqrt(g),q);}`);
/* 4: all joined; the tone comes last */
const m4=mat(`uniform sampler2D s,g;uniform vec4 k,gl;uniform vec3 sh,hi,gt,rt,sun;uniform float on,asp;void main(){vec3 c=texture2D(s,v).rgb;vec4 b=texture2D(g,v);
 c=1.-(1.-c)*(1.-min(b.rgb*b.rgb*gt*gl.x*3.2,.85));c=1.-(1.-c)*(1.-min(rt*b.a*sun.z,.6));
 float l=dot(c,vec3(.2126,.7152,.0722));c+=sh*(1.-l)*(1.-l)*smoothstep(0.,.10,l)+hi*l*smoothstep(.15,.75,l);c=clamp(c,0.,1.);
 c=mix(c,c*c*(3.-2.*c),k.x);l=dot(c,vec3(.2126,.7152,.0722));c=l+(c-l)*k.y;c*=k.z;vec2 d=(v-.5)*vec2(min(asp,1.4),1.);c*=1.-k.w*smoothstep(.12,1.,dot(d,d)*1.6);
 c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;gl_FragColor=vec4(c,1.);}`);
const quad=new T.Mesh(new T.PlaneGeometry(2,2),m1),sc=new T.Scene(),cm=new T.Camera();quad.frustumCulled=false;sc.add(quad);
let w=0,h=0,own=null,A1,B1,G1,n=0,bad=false;const P={ac:true,say:{}},p=new V3(),f=new V3();
const rt=(x,y,mip,half)=>new T.WebGLRenderTarget(x,y,{depthBuffer:false,type:half?T.HalfFloatType:T.UnsignedByteType,generateMipmaps:mip,minFilter:mip?T.LinearMipmapLinearFilter:T.LinearFilter,magFilter:T.LinearFilter});
const run=(m,t)=>{quad.material=m;R.setRenderTarget(t);R.render(sc,cm)};
/* light: the sun's height in degrees and whether it is before noon */
P.vaxt=(alt,am)=>{const k=row(alt,am);P.k=k;u.k.value.set(k[1],k[2],k[3],k[4]);u.sh.value.fromArray(k[5]);u.hi.value.fromArray(k[6]);u.gl.value.set(k[7],k[8],alt>0?.20:.12,0);u.gt.value.fromArray(k[9]);P.ry=k[10];u.rt.value.fromArray(k[11])};P.vaxt(3,0);
P.son=(TA)=>{if(!P.ac||bad)return;if(!n){const g=R.getContext();for(let i=0;g.getError&&i<9&&g.getError();i++);}const e=R.domElement;if(w!=e.width||h!=e.height){w=e.width;h=e.height;for(const t of[own,A1,B1,G1])t?.dispose();const g=R.getContext(),hf=!!(g.getExtension('EXT_color_buffer_float')||g.getExtension('EXT_color_buffer_half_float')),x=Math.max(8,w>>2),y=Math.max(8,h>>2);own=null;A1=rt(x,y,true,false);B1=rt(x,y,true,hf);G1=rt(x,y,false,false)}
 let src=TA&&TA.n?TA.b:null;if(!src){if(!own){own=new T.FramebufferTexture(w,h);own.minFilter=own.magFilter=T.LinearFilter}R.copyFramebufferToTexture(own);src=own}
 u.s.value=src;u.a.value=A1.texture;u.b.value=B1.texture;u.g.value=G1.texture;u.px.value.set(1/w,1/h);u.asp.value=w/h;
 /* where the sun stands in the picture; rays fade as it leaves it */
 cam.getWorldDirection(f);const s=sunDir(),d=f.dot(s);let z=0;if(P.ry>0&&d>.05){p.copy(cam.position).addScaledVector(s,1000).project(cam);const o=Math.max(Math.abs(p.x),Math.abs(p.y));z=P.ry*clamp((1.9-o)/.9,0,1);u.sun.value.set(p.x*.5+.5,p.y*.5+.5,z)}else u.sun.value.set(.5,.5,0);
 const ac=R.autoClear,ns=R.shadowMap.needsUpdate,t=R.getRenderTarget();R.autoClear=false;R.shadowMap.needsUpdate=false;
 if(q()<2){run(m1,A1);run(m2,B1);run(m3,G1)}else if(!P.bos){P.bos=1;R.setRenderTarget(G1);const c=R.getClearColor(new T.Color()),a=R.getClearAlpha();R.setClearColor(0,0);R.clear();R.setClearColor(c,a)}if(q()<2)P.bos=0;
 run(m4,t);R.autoClear=ac;R.shadowMap.needsUpdate=ns;
 /* once: a machine that cannot do it keeps the plain picture */
 if(++n==3){const g=R.getContext(),er=g.getError?.();if(er){bad=true;console.warn('plain light',er);return}}};
/* ---------- street lamps in the mist: the light a ray of sight gathers on its way through a lamp's cone ---------- */
P.duman=(env,L)=>{const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);g.setAttribute('iL',new T.InstancedBufferAttribute(new Float32Array(L.flat()),4));g.instanceCount=L.length;
 const m=new T.ShaderMaterial({uniforms:{uN:U.uN,uK:un(1)},transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,toneMapped:false,fog:false,
  vertexShader:`attribute vec4 iL;varying vec3 vW,vL;varying float vR;void main(){vec4 o=modelMatrix*vec4(iL.xyz,1.);vL=o.xyz;vR=iL.w*6.6;vec3 c=o.xyz-vec3(0.,iL.w*2.1,0.);vec4 m=viewMatrix*vec4(c,1.);m.xy+=position.xy*vR;vW=(inverse(viewMatrix)*m).xyz;gl_Position=projectionMatrix*m;}`,
  fragmentShader:`uniform float uN,uK;varying vec3 vW,vL;varying float vR;void main(){vec3 o=cameraPosition,d=normalize(vW-o),e=vL-o;float t=dot(e,d),b=dot(e,e)-t*t,q=vR*vR-b;if(q<=0.)discard;q=sqrt(q);float a=max(t-q,.3)-t,z=q,D=sqrt(max(b,0.)+.20),s=0.;if(z<=a)discard;float A=atan(a/D),B=atan(z/D),st=(B-A)/${mobile?'7':'11'}.;
  for(int i=0;i<${mobile?7:11};i++){float x=D*tan(A+st*(float(i)+.5));vec3 p=o+d*(t+x)-vL;float r=length(p),c=-p.y/max(r,.01);s+=(smoothstep(.60,.90,c)*sqrt(r)*1.5+.10)*smoothstep(vR,vR*.30,r)*smoothstep(-.1,.5,p.y+vL.y);}
  s*=st/D*uK*smoothstep(.55,1.,uN)*smoothstep(1.5,9.,length(e));float c_=min(s*.145,.30)*smoothstep(3.,26.,length(e));gl_FragColor=vec4(vec3(1.,.70,.30)*c_,c_*.85);}`});
 const o=new T.Mesh(g,m);o.frustumCulled=false;o.renderOrder=5;o.name='c-axduman';o.onBeforeRender=()=>{};env.add(o);P.dm=o;P.say.fener=L.length};
/* ---------- sun glints: small points on pools, the sea and the glass fronts; each blinks for a moment now and then ---------- */
P.parilti=(S,water,B,tilt,shore)=>{const p=[],m=[],e=[];let sd=11;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},gs=()=>Math.sqrt(-2*Math.log(1-rn()*.9999))*Math.cos(6.28318*rn()),k=mobile?.45:1;
 const add=(x,y,z,nx,ny,nz,w,s)=>{p.push(x,y,z);m.push(nx,ny,nz,s);e.push(w)};
 /* water: spread evenly over whatever lies flat and wears the pool's material */
 const a=new V3(),b=new V3(),c=new V3(),t=[];let sum=0;S.updateMatrixWorld();S.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.material!==water)return;const g=o.geometry,q=g.attributes.position,ix=g.index,n=ix?ix.count:q.count;for(let i=0;i<n;i+=3){const f=j=>ix?ix.getX(i+j):i+j;a.fromBufferAttribute(q,f(0)).applyMatrix4(o.matrixWorld);b.fromBufferAttribute(q,f(1)).applyMatrix4(o.matrixWorld);c.fromBufferAttribute(q,f(2)).applyMatrix4(o.matrixWorld);const u=b.clone().sub(a),v=c.clone().sub(a),r=u.cross(v),A=r.length()/2;if(A<.01||Math.abs(r.y)/(2*A)<.9)continue;sum+=A*(Math.hypot(a.x-10,a.z-10)<110?7:1);t.push([sum,a.clone(),b.clone(),c.clone()])}});
 const N=Math.round(5200*k);if(sum>0)for(let i=0;i<N;i++){const w=rn()*sum;let l=0,h=t.length-1;while(l<h){const j=(l+h)>>1;t[j][0]<w?l=j+1:h=j}const[,A,B_,C]=t[l];let u=rn(),v=rn();if(u+v>1){u=1-u;v=1-v}add(A.x+(B_.x-A.x)*u+(C.x-A.x)*v,A.y+.06,A.z+(B_.z-A.z)*u+(C.z-A.z)*v,gs()*.50,1,gs()*.50,1,.10)}
 for(let i=0;i<5200*k;i++){const x=-560+1160*rn(),d=30+620*Math.pow(rn(),1.6);add(x*SC,-1.2,(shore(x)-d)*SC,gs()*.42,1,gs()*.42,.34,.10)}
 const cs=Math.cos(tilt),sn=Math.sin(tilt);for(const o of B)for(const s of[-1,1])for(let i=0;i<700*k;i++){const x=s*18.2,z=(rn()-.5)*12.5,nx=s,nz=gs()*.10;add(o.x+x*cs+z*sn,5+36*rn(),o.z-x*sn+z*cs,nx*cs+nz*sn,gs()*.10,-nx*sn+nz*cs,1.15,.012)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('aN',new T.Float32BufferAttribute(m,4));g.setAttribute('aW',new T.Float32BufferAttribute(e,1));
 const q_=new T.ShaderMaterial({uniforms:{uT:U.uT,uSd:U.uSd,uN:U.uN,sun:{get value(){return sunDir()}},uH},transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,toneMapped:false,fog:false,
  vertexShader:`uniform float uT,uSd,uN,uH;uniform vec3 sun;attribute vec4 aN;attribute float aW;varying float k;void main(){vec4 w=modelMatrix*vec4(position,1.);float f=dot(position,vec3(3.1,1.7,5.3));vec3 n=normalize(aN.xyz),e=cameraPosition-w.xyz;float D=length(e);e/=D;
   /* each one blinks by itself; more of them where the water would mirror the sun, on glass only where the wall sees both */
   bool wa=aN.w>.05;float c=max(dot(reflect(-sun,wa?vec3(0.,1.,0.):n),e),0.),q=wa?mix(.040,.16,c*c):.026*c*step(0.,dot(n,sun)),h=fract(sin(f*12.9898)*43758.5453),t=abs(1.-2.*fract(h*7.+uT*(.10+.16*h)));
   k=smoothstep(1.-q,1.-q*.35,t)*aW*uSd*(1.-.7*uN)*(aW>.9&&aW<1.1?smoothstep(.18,.55,sun.y):1.)*smoothstep(1500.,500.,D);vec4 m=viewMatrix*w;m.xyz*=.9985;gl_Position=projectionMatrix*m;gl_PointSize=clamp(uH*projectionMatrix[1][1]*.09/D,uH*.0036,uH*.0074)*(.55+.45*k);if(k<.02)gl_Position=vec4(2.,2.,2.,1.);}`,
  fragmentShader:`varying float k;void main(){vec2 p=(gl_PointCoord-.5)*2.;float r=dot(p,p),s=exp(-r*5.)+.55*exp(-abs(p.x*p.y)*60.)*max(0.,1.-r);gl_FragColor=vec4(vec3(1.,.97,.88)*min(1.,s*1.7)*k*.95,1.);}`});
 const o=new T.Points(g,q_);o.frustumCulled=false;o.renderOrder=6;o.name='c-axpar';o.onBeforeRender=()=>{uH.value=h||R.domElement.height};S.add(o);P.pr=o;P.say.par=e.length;P.gece(U.uN.value)};
P.gece=n=>{const on=P.ac&&!bad;if(P.dm)P.dm.visible=on&&n>.55;if(P.pr)P.pr.visible=on&&n<.6&&U.uSd.value>.02};
return P}
