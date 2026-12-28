/* Looking around from one spot. The picture is a cube of six faces. First a tiny one (kicik.js), then six medium faces,
   then sharp tiles only where the visitor looks. The water moves a little: the finished frame is bent where the mask says water.
   Directions: x east, y up, z north; yaw runs clockwise from north. */
{
const $=i=>document.getElementById(i),cv=$('c'),sakit=matchMedia('(prefers-reduced-motion:reduce)').matches;
const R=Math.PI/180,FN='frblud',N=4; // N x N tiles on a face
const AX={f:[[1,0,0],[0,1,0],[0,0,1]],r:[[0,0,-1],[0,1,0],[1,0,0]],b:[[-1,0,0],[0,1,0],[0,0,-1]],l:[[0,0,1],[0,1,0],[-1,0,0]],u:[[1,0,0],[0,0,-1],[0,1,0]],d:[[1,0,0],[0,0,1],[0,-1,0]]};
/* dil və bağlamaq: sayt bu səhifəni pəncərədə açır (#l=0 az, 1 ru, 2 en) */
const DL=Math.max(0,Math.min(2,+new URLSearchParams(location.hash.slice(1)).get('l')||0)),t3=(...a)=>a[DL];
document.documentElement.lang=t3('az','ru','en');document.title=t3('Riviera hovuzu, 360° baxış','Бассейн Riviera, обзор 360°','Riviera pool, 360° view');
{const q=(i,s)=>{$(i).textContent=s};q('ad',t3('Hovuzun cənub tərəfi','Южная сторона бассейна','South side of the pool'));q('bg',t3('Bağla','Закрыть','Close'));q('A',t3('Hovuzun kənarı','У бассейна','By the pool'));q('B',t3('Giriş','Вход','Entrance'));q('h',t3('Ətrafa baxmaq üçün sürüşdürün','Проведите, чтобы осмотреться','Drag to look around'));$('y').firstElementChild.textContent=t3('Görünüş yüklənir','Вид загружается','Loading the view');document.querySelector('.n').textContent=t3('Mebel, bitkilər və ətraf evlər dizayn nümunəsidir.','Мебель, растения и соседние дома показаны как пример дизайна.','Furniture, plants and the houses around are a design example.');$('uz').setAttribute('aria-label',t3('Uzaqlaşdır','Отдалить','Zoom out'));$('yx').setAttribute('aria-label',t3('Yaxınlaşdır','Приблизить','Zoom in'));$('e').alt=t3('Riviera hovuzu, arxada Riviera binaları','Бассейн Riviera, за ним дома Riviera','Riviera pool with the Riviera buildings behind');cv.setAttribute('aria-label',t3('Riviera hovuzunun 360 dərəcə görünüşü. Ətrafa baxmaq üçün sürüşdürün və ya ox düymələrini basın, yaxınlaşdırmaq üçün + və − düymələrini basın.','Бассейн Riviera, обзор 360 градусов. Чтобы осмотреться, проведите или нажимайте стрелки, чтобы приблизить, нажмите + или −.','360 degree view of the Riviera pool. Drag or press the arrow keys to look around, press + or − to zoom.'))}
const bagla=()=>{if(parent!=window)parent.postMessage({rvgez:'bagla'},'*');else location.href='../'};$('bg').onclick=bagla;addEventListener('keydown',e=>{if(e.key=='Escape')bagla()});
const SP={A:{ad:t3('Hovuzun cənub tərəfi','Южная сторона бассейна','South side of the pool'),yaw:2,yawP:-7,pit:4,to:'B',toYaw:-4.1,toPit:-1.5,toAd:t3('Girişə keç','К входу','To the entrance')},B:{ad:t3('Girişin qarşısı','Перед входом','In front of the entrance'),yaw:207,yawP:219,pit:8,to:'A',toYaw:175.9,toPit:-1.5,toAd:t3('Hovuzun kənarına keç','К бассейну','To the pool')}};
let gl=null;try{gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'})}catch{}
const ehtiyat=()=>{cv.hidden=true;$('y').hidden=true;$('h').hidden=true;$('g').hidden=true;document.querySelector('.z').hidden=true;const e=$('e');e.hidden=false;e.src='s/ehtiyat-'+cur+'.jpg'};
let cur='A';
const seç=k=>{for(const q of'AB')$(q).setAttribute('aria-pressed',q==k);$('ad').textContent=SP[k].ad};
if(!gl){ehtiyat();for(const k of'AB')$(k).onclick=()=>{cur=k;seç(k);ehtiyat()}}else{
const telefon=matchMedia('(pointer:coarse)').matches,HAD=telefon?30:90;
/* ---- view ---- */
let yaw=SP.A.yaw,pit=SP.A.pit,zum=1,vy=0,vp=0,W=1,H=1,dpr=1,toxundu=false,anim=null,son=0,ty=0;
const halfV=()=>{const p=H>W;const t=Math.tan((p?45:44)*R)/zum;return p?t:t*H/W}; // tangent of half the height; the long side sees about 90 degrees
const olc=()=>{W=cv.clientWidth||innerWidth;H=cv.clientHeight||innerHeight;dpr=Math.min(devicePixelRatio||1,2);const w=Math.round(W*dpr),h=Math.round(H*dpr);if(cv.width!=w||cv.height!=h||!fbo){cv.width=w;cv.height=h;kadr(w,h)}};
/* ---- programs ---- */
const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.linkProgram(p);return new Proxy({p},{get:(o,k)=>k in o?o[k]:o[k]=gl.getUniformLocation(p,k)})};
let P1,P2,fbo=null,ftex=null,bos;
const qur=()=>{
 // a quad of the cube: aP 0..1 over the tile, T = place on the face, X Y Z axes of the face, M = view
 P1=prog('layout(location=0)in vec2 a;uniform vec4 T;uniform vec3 X,Y,Z,r,u,f;uniform vec2 S;uniform float g;out vec2 q;void main(){vec2 k=T.xy+a*T.zw;vec3 d=X*(k.x*2.-1.)+Y*(1.-k.y*2.)+Z;q=mix(vec2(g),vec2(1.-g),a);float z=dot(d,f);gl_Position=vec4(dot(d,r)/S.x,dot(d,u)/S.y,z-.02,z);}',
  'in vec2 q;out vec4 o;uniform sampler2D s;uniform float al;uniform int m;void main(){vec4 c=texture(s,q);o=m==1?vec4(c.r):vec4(c.rgb,al);}');
 P2=prog('layout(location=0)in vec2 a;out vec2 q;void main(){q=a;gl_Position=vec4(a*2.-1.,0,1);}',
 `in vec2 q;out vec4 o;uniform sampler2D s;uniform vec3 r,u,f;uniform vec2 S;uniform float t,k;
 vec2 dalga(vec2 p){vec2 g=vec2(0);float a=1.;
  g+=vec2(.94,.34)*sin(dot(p,vec2(.94,.34))*2.3+t*1.05);g+=vec2(-.42,.91)*sin(dot(p,vec2(-.42,.91))*3.1-t*1.25+1.7);g+=.72*vec2(.64,-.77)*sin(dot(p,vec2(.64,-.77))*5.3+t*1.7+.6);
  g+=.5*vec2(-.87,-.49)*sin(dot(p,vec2(-.87,-.49))*8.9+t*2.2+2.9);g+=.34*vec2(.17,.98)*sin(dot(p,vec2(.17,.98))*13.7-t*2.8);return g;}
 void main(){vec4 c=texture(s,q);float a=c.a*k;if(a>.01){vec2 n=(q*2.-1.)*S;vec3 d=normalize(f+r*n.x+u*n.y);if(d.y<-.004){float L=1.73/-d.y;vec2 p=d.xz*L;float uz=1./(1.+L*.045);vec2 g=dalga(p*.95+.35*sin(p.yx*.31+t*.21));
   vec3 e=normalize(vec3(p+g*.021*uz,-1.73).xzy+vec3(0,g.y*.0016*L*uz,0));float z=dot(e,f);vec2 v=vec2(dot(e,r),dot(e,u))/z/S*.5+.5;v=clamp(v,vec2(.001),vec2(.999));float b=texture(s,v).a;vec2 w=mix(q,v,min(a,b));vec4 h=texture(s,w);
   float isiq=1.+.085*uz*a*b*(g.x*.6-g.y*.4);c.rgb=mix(c.rgb,h.rgb*isiq,min(1.,a*2.));}}
  o=vec4(c.rgb,1);}`);
 bos=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bos);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.disable(gl.DEPTH_TEST);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false)};
const kadr=(w,h)=>{if(ftex)gl.deleteTexture(ftex);ftex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,ftex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
 fbo=fbo||gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,ftex,0)};
const tex=(im,mip)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,im);if(mip)gl.generateMipmap(gl.TEXTURE_2D);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);if(im.close)im.close();return t};
/* ---- pictures ---- */
let bayt=0;
/* fetch alınmasa, şəkil adi yolla gəlir */
const al=(u,geri)=>al1(u,geri).catch(()=>sekil(u)),al1=async(u,geri)=>{const r=await fetch(u);if(!r.ok)throw Error(u+' '+r.status);let b;if(geri&&r.body&&r.body.getReader){const q=r.body.getReader(),p=[];for(;;){const{done,value}=await q.read();if(done)break;p.push(value);geri(value.length)}b=new Blob(p,{type:'image/webp'})}else b=await r.blob();bayt+=b.size;return sekil(URL.createObjectURL(b))};
const sekil=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>{ok(i);if(u.startsWith('blob:'))setTimeout(()=>URL.revokeObjectURL(u),500)})};i.onerror=no;i.src=u});
const V={};for(const k in SP)V[k]={k,kic:null,orta:{},su:{},daw:new Map(),hal:0};
const cekKicik=async()=>{for(const k in SP){const i=await sekil(KICIK[k]),n=i.height,c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d');V[k].kic={};for(let j=0;j<6;j++){g.drawImage(i,j*n,0,n,n,0,0,n,n);V[k].kic[FN[j]]=tex(c,false)}}};
const cek=(k,goster)=>{const v=V[k];if(v.soz)return v.soz;const cem=ORTA[k];let g=0;const it=n=>{g+=n;if(goster)$('y').lastElementChild.style.setProperty('--f',Math.min(100,g/cem*100)+'%')};
 v.soz=Promise.all([...FN].map(async f=>{v.orta[f]=tex(await al(`s/${k}/${f}.webp`,it),true)}).concat([...'frbld'].map(async f=>{v.su[f]=tex(await al(`s/${k}/su-${f}.webp`),false)}))).then(()=>{v.hal=2});v.soz.catch(()=>{v.soz=null});return v.soz};
/* which sharp tiles are in sight, nearest to the middle first */
let novbe=0,neca=0;
const baza=()=>{const cy=Math.cos(yaw*R),sy=Math.sin(yaw*R),cp=Math.cos(pit*R),sp=Math.sin(pit*R);return{f:[sy*cp,sp,cy*cp],r:[cy,0,-sy],u:[-sy*sp,cp,-cy*sp]}};
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const gorunen=(b,S)=>{const o=[];for(const f of FN){const[X,Y,Z]=AX[f];for(let j=0;j<N;j++)for(let i=0;i<N;i++){let l=1,r=1,t=1,d=1,g=0,en=9;for(let q=0;q<9;q++){const x=(i+(q%3)/2)/N*2-1,y=1-(j+(q/3|0)/2)/N*2,v=[X[0]*x+Y[0]*y+Z[0],X[1]*x+Y[1]*y+Z[1],X[2]*x+Y[2]*y+Z[2]],z=dot(v,b.f),a=dot(v,b.r)/S[0],h=dot(v,b.u)/S[1];if(z>0)g=1;if(a>-z)l=0;if(a<z)r=0;if(h>-z)t=0;if(h<z)d=0;if(q==4)en=z>0?Math.hypot(a/z,h/z):9}if(g&&!(l||r||t||d))o.push([en,f,i,j])}}return o.sort((a,b)=>a[0]-b[0])};
const dawlar=(v,b,S,t)=>{if(v.hal<2)return;const o=gorunen(b,S);let bos=0;for(const[,f,i,j]of o){const id=f+i+j;let d=v.daw.get(id);if(d){d.t=t;continue}if(neca>=(telefon?4:6)||anim&&anim.kec){bos=1;continue}d={t,f,i,j,x:null,a:0};v.daw.set(id,d);neca++;al(`s/${v.k}/${f}${i}${j}.webp`).then(im=>{if(v.daw.get(id)===d){d.x=tex(im,true);d.b=performance.now()}}).catch(()=>{setTimeout(()=>{if(v.daw.get(id)===d)v.daw.delete(id)},3000)}).finally(()=>neca--)}
 let n=0;for(const q of Object.values(V))n+=q.daw.size;if(n>HAD){const l=[];for(const q of Object.values(V))for(const[id,d]of q.daw)if(d.t<t&&d.x)l.push([d.t,q,id,d]);l.sort((a,b)=>a[0]-b[0]);for(const[,q,id,d]of l.slice(0,n-HAD)){gl.deleteTexture(d.x);q.daw.delete(id)}}};
/* ---- drawing ---- */
const uz=(f,T,g)=>{const[X,Y,Z]=AX[f];gl.uniform3fv(P1.X,X);gl.uniform3fv(P1.Y,Y);gl.uniform3fv(P1.Z,Z);gl.uniform4fv(P1.T,T);gl.uniform1f(P1.g,g);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
const cizYer=(v,alfa,now)=>{gl.uniform1i(P1.m,0);const bir=(t,f,T,g,a)=>{gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1f(P1.al,a);uz(f,T,g)};
 gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);gl.colorMask(true,true,true,false);
 for(const f of FN){const t=v.orta[f]||v.kic&&v.kic[f];if(t)bir(t,f,[0,0,1,1],0,alfa)}
 for(const d of v.daw.values())if(d.x&&d.t>=now)bir(d.x,d.f,[d.i/N,d.j/N,1/N,1/N],1/770,alfa*Math.min(1,(performance.now()-d.b)/260))};
const cizSu=v=>{gl.disable(gl.BLEND);gl.colorMask(false,false,false,true);gl.uniform1i(P1.m,1);for(const f in v.su){gl.bindTexture(gl.TEXTURE_2D,v.su[f]);uz(f,[0,0,1,1],0)}gl.colorMask(true,true,true,true)};
const ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,qisa=a=>((a+180)%360+360)%360-180;
/* a step to the other spot: turn towards it, come a little closer, melt over, then turn to what is worth seeing there */
const kec=k=>{if(k==cur&&!anim){don(SP[k]);return}if(anim&&anim.kec)return;const s=SP[cur];cek(k);vy=vp=0;gordu();anim={kec:k,t:performance.now(),y0:yaw,dy:qisa(s.toYaw-yaw),p0:pit,z0:zum,T:sakit?1:Math.max(700,Math.min(1500,Math.abs(qisa(s.toYaw-yaw))*11)),F:sakit?1:750};seç(k)};
const ev=k=>H>W?SP[k].yawP:SP[k].yaw;
const don=s=>{const k=Object.keys(SP).find(q=>SP[q]==s);anim={don:1,t:performance.now(),y0:yaw,dy:qisa(ev(k)-yaw),p0:pit,p1:s.pit,z0:zum,T:sakit?1:2200}};
const addim=now=>{if(!anim)return 0;const a=anim;if(a.don){const u=Math.min(1,(now-a.t)/a.T),e=ease(u);yaw=a.y0+a.dy*e;pit=a.p0+(a.p1-a.p0)*e;zum=a.z0+(1-a.z0)*e;if(u>=1)anim=null;return 0}
 const u=Math.min(1,(now-a.t)/a.T),e=ease(u),s=SP[cur];yaw=a.y0+a.dy*e;pit=a.p0+(1.5-a.p0)*e;zum=a.z0+(1.28-a.z0)*e;if(u<1)return 0;if(V[a.kec].hal<2){a.tf=0;return 0}if(!a.tf)a.tf=now;const w=Math.min(1,(now-a.tf)/a.F);zum=1.28+.16*w;if(w>=1){cur=a.kec;zum=1.06;anim=null;don(SP[cur]);return 0}return w};
let kadrsay=0;
const ciz=now=>{requestAnimationFrame(ciz);if(document.hidden)return;kadrsay++;const herek=anim||tut.size||Math.abs(vy)+Math.abs(vp)>.02;if(!herek&&toxundu&&telefon&&kadrsay%2)return;const dt=Math.min(.05,(now-son)/1000);son=now;olc();
 const w=addim(now);if(!anim&&!tut.size){if(!toxundu&&!sakit&&V[cur].hal==2)yaw+=dt*2.1;yaw+=vy*dt;pit+=vp*dt;const q=Math.exp(-dt*3.6);vy*=q;vp*=q}
 pit=Math.max(-84,Math.min(84,pit));yaw=qisa(yaw);const hv=halfV(),S=[hv*W/H,hv],b=baza(),v=V[cur],y=anim&&anim.kec&&V[anim.kec];
 dawlar(v,b,S,now);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(.05,.09,.13,0);gl.clear(gl.COLOR_BUFFER_BIT);
 gl.useProgram(P1.p);gl.uniform3fv(P1.r,b.r);gl.uniform3fv(P1.u,b.u);gl.uniform3fv(P1.f,b.f);gl.uniform2fv(P1.S,S);cizYer(v,1,now);if(w>0)cizYer(y,w,now);if(!w)cizSu(v);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.disable(gl.BLEND);gl.useProgram(P2.p);gl.bindTexture(gl.TEXTURE_2D,ftex);gl.uniform3fv(P2.r,b.r);gl.uniform3fv(P2.u,b.u);gl.uniform3fv(P2.f,b.f);gl.uniform2fv(P2.S,S);ty+=dt;gl.uniform1f(P2.t,ty);const gg=Math.min(1,(ty-(v.b0??=ty))/1.5);gl.uniform1f(P2.k,sakit||w?0:gg);if(w)v.b0=null;gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 /* the round button that floats over the other spot */
 const s=SP[cur],g=$('g'),cy=Math.cos(s.toPit*R),d=[Math.sin(s.toYaw*R)*cy,Math.sin(s.toPit*R),Math.cos(s.toYaw*R)*cy],z=dot(d,b.f),X=dot(d,b.r)/z/S[0],Y=dot(d,b.u)/z/S[1],var_=z>0&&Math.abs(X)<.96&&Math.abs(Y)<.9&&!(anim&&anim.kec)&&v.hal==2;g.hidden=!var_;if(var_){g.style.transform=`translate(${((X+1)/2*W).toFixed(1)}px,${((1-Y)/2*H).toFixed(1)}px)`;if(g.lastElementChild.textContent!=s.toAd)g.lastElementChild.textContent=s.toAd}};
/* ---- fingers and mouse: one finger turns; with two their middle turns, and only a clear spread or pinch zooms ---- */
const tut=new Map();let iki=null,sx=0,sy=0,st=0;
const pp=()=>2*halfV()/H,cev=(dx,dy)=>{const k=pp()/R*.92;yaw-=dx*k;pit=Math.max(-84,Math.min(84,pit+dy*k));return k},yaxin=(k,x=W/2,y=H/2)=>{const a=pp(),z=zum;zum=Math.max(.86,Math.min(2.6,zum*k));const f=(1-z/zum)*a/R;yaw+=(x-W/2)*f;pit-=(y-H/2)*f};
const gordu=()=>{if(!toxundu){toxundu=true;$('h').classList.add('yox')}};
const ikiBas=()=>{const[a,b]=[...tut.values()];iki={mx:(a.x+b.x)/2,my:(a.y+b.y)/2,x0:(a.x+b.x)/2,y0:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y),d0:Math.hypot(a.x-b.x,a.y-b.y),z:false,t:performance.now()}};
cv.addEventListener('pointerdown',e=>{if(e.button>0)return;try{cv.setPointerCapture(e.pointerId)}catch{}tut.set(e.pointerId,{x:e.clientX,y:e.clientY});gordu();if(!(anim&&anim.kec))anim=null;vy=vp=0;st=e.timeStamp;cv.classList.add('tut');if(tut.size==2)ikiBas();else iki=null});
cv.addEventListener('pointermove',e=>{const p=tut.get(e.pointerId);if(!p||anim&&anim.kec)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
 if(tut.size==2&&iki){const[a,b]=[...tut.values()],mx=(a.x+b.x)/2,my=(a.y+b.y)/2,d=Math.hypot(a.x-b.x,a.y-b.y),n=performance.now();cev(mx-iki.mx,my-iki.my);if(!iki.z){if(Math.abs(d-iki.d0)>26&&Math.abs(d-iki.d0)>1.3*Math.hypot(mx-iki.x0,my-iki.y0))iki.z=true;else if(n-iki.t>500){iki.t=n;iki.d0=d;iki.x0=mx;iki.y0=my}}else yaxin(d/iki.d,mx,my);iki.mx=mx;iki.my=my;iki.d=d;vy=vp=0}
 else if(tut.size==1){const k=cev(dx,dy),dt=Math.max(4,e.timeStamp-st)/1000;st=e.timeStamp;vy+=(-dx*k/dt-vy)*.35;vp+=(dy*k/dt-vp)*.35}});
const burax=e=>{if(!tut.delete(e.pointerId))return;iki=null;if(e.timeStamp-st>70)vy=vp=0;vy=Math.max(-160,Math.min(160,vy));vp=Math.max(-90,Math.min(90,vp));if(!tut.size)cv.classList.remove('tut');else{vy=vp=0}};
for(const t of['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(t,burax);
for(const t of['touchstart','touchmove','gesturestart','gesturechange'])$('s').addEventListener(t,e=>{if(e.target==cv&&e.cancelable)e.preventDefault()},{passive:false});
$('s').addEventListener('wheel',e=>{e.preventDefault();if(anim&&anim.kec)return;anim=null;gordu();const k=e.deltaMode==1?18:1;if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&!e.ctrlKey)cev(-e.deltaX*k,0);else yaxin(Math.exp(-e.deltaY*k*(e.ctrlKey?.010:.0014)),e.clientX,e.clientY)},{passive:false});
const yavas=k=>{gordu();if(anim)return;const z=zum,h=Math.max(.86,Math.min(2.6,zum*k)),t0=performance.now();const g=n=>{const u=Math.min(1,(n-t0)/280);zum=z+(h-z)*ease(u);if(u<1)requestAnimationFrame(g)};requestAnimationFrame(g)};
$('yx').onclick=()=>yavas(1.35);$('uz').onclick=()=>yavas(1/1.35);$('A').onclick=()=>kec('A');$('B').onclick=()=>kec('B');$('g').onclick=()=>kec(SP[cur].to);
cv.addEventListener('keydown',e=>{const s={ArrowLeft:[-55,0],ArrowRight:[55,0],ArrowUp:[0,38],ArrowDown:[0,-38]}[e.key];if(s){e.preventDefault();gordu();if(!anim){vy=s[0]||vy;vp=s[1]||vp}}else if(e.key=='+'||e.key=='=')yavas(1.25);else if(e.key=='-')yavas(.8)});
/* the picture memory can be taken away by the phone: build everything again */
cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',()=>{fbo=ftex=null;for(const k in V)V[k]={k,kic:null,orta:{},su:{},daw:new Map(),hal:0};neca=0;basla(true)});
let isle=false;
const basla=async t=>{qur();W=cv.clientWidth||innerWidth;H=cv.clientHeight||innerHeight;yaw=t?yaw:ev(cur);await cekKicik();if(!isle){isle=true;requestAnimationFrame(ciz)}try{await cek(cur,true)}catch{$('y').firstElementChild.textContent=t3('Şəkil gəlmədi. Bağlayıb yenidən açın','Изображение не загрузилось. Закройте и откройте снова','The picture did not load. Close and open it again');return}$('y').classList.add('yox');if(!toxundu)$('h').classList.remove('yox');setTimeout(()=>cek(SP[cur].to).catch(()=>{}),telefon?2500:600)};
self.BAX={get v(){return{yaw,pit,zum,cur,daw:V[cur].daw.size,hazir:[...V[cur].daw.values()].filter(d=>d.x).length,bayt,anim:!!anim}},qoy(y,p,z=1){toxundu=true;$('h').classList.add('yox');anim=null;vy=vp=0;yaw=y;pit=p;zum=z}};
basla().catch(e=>{console.error(e);ehtiyat()});
}}
