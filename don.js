'use strict';
/* Choosing on ready pictures: the three buildings turn, a tap opens one of them, a tap on a floor marks it. The pictures are plain images, a few turns' steps in each file; the outlines are counted from the camera of every step. */
(()=>{
const K=window.FKAM,sakit=matchMedia('(prefers-reduced-motion:reduce)').matches,yig=(u,v)=>'don/'+u+(v||'');
const BL=[0,[10.15,-89.16],[-12.26,8.85],[10.15,106.46]],FL=[0,3.9,7.8,11.65,15.5,19.35,23.2,27.05,30.9,34.75,38.6,42.5,46.6],EN={1:[40.6,17.6],2:[37.8,14.8],3:[37.8,14.8],4:[36.3,13.4],11:[35,12.3],12:[34.6,12.9]},en=f=>EN[f]||[36.2,13.3];
/* a point of the site in the whole picture, in shares of its width and height */
const nok=(d,c,X,Y,Z)=>{const dx=X-c[0],dz=Z-c[2],s=Math.sin(c[3]),k=Math.cos(c[3]),q=dx*s-dz*k;return[.5+(dx*k+dz*s)/q*c[4],.5-((Y-c[1])/q*c[4]-c[5])*d.W/d.H]};
/* the sides of a box that the eye sees, as one outline */
const uz=(c,n,l0,w0,y0,l1,w1,y1,pr)=>{const[X,Z]=BL[n],sx=Math.sign(c[0]-X)||1,sz=Math.sign(c[2]-Z)||1,a=Math.abs(c[0]-X)>w1,z=Math.abs(c[2]-Z)>l1,k=a&&z?[[sx,-sz],[sx,sz],[-sx,sz]]:a?[[sx,-sz],[sx,sz]]:[[-sx,sz],[sx,sz]];return k.map(q=>pr(c,X+q[0]*w0,y0,Z+q[1]*l0)).concat([...k].reverse().map(q=>pr(c,X+q[0]*w1,y1,Z+q[1]*l1)))};
const mert=(c,n,i,pr)=>{let[l,w]=en(i),l0=l,w0=w;if(i>1){const[a,e]=en(i-1);l0=Math.max(l,a);w0=Math.max(w,e)}const[l1,w1]=i==12?[32.2,9.9]:[l,w];return uz(c,n,l0,w0,2+FL[i-1],l1,w1,2+FL[i],pr)},btv=(c,n,pr)=>uz(c,n,40.6,17.6,2,34.6,12.9,48.6,pr);
/* ---------- the glide along the row: steps between two neighbours, ready before they are needed ---------- */
const SR={s:{},yuk(k,v,ver){const d=K[k],i=k+v;if(!d||SR.s[i]||sakit)return;const o=SR.s[i]={im:[],n:0,m:Math.ceil(d.n/d[v].c)};let j=0;const nv=()=>{if(j<o.m)al(j++,0)},al=(q,c)=>{const s=new Image();s.decoding='async';s.onload=()=>{const z=()=>{o.im[q]=s;o.n++;nv()};s.decode?s.decode().then(z,z):z()};s.onerror=()=>setTimeout(()=>c<3?al(q,c+1):0,700*(c+1));s.src=yig(d.ad+'/'+v+String(q).padStart(2,'0')+'.webp',ver)};nv();nv()},
 var(a,b,v){for(let k=Math.floor(Math.min(a,b));k<Math.max(a,b);k++){const o=SR.s['g'+k+(k+1)+v];if(!o||o.n<o.m)return 0}return 1},
 /* the step nearest to place p on the row (1 to 3) */
 kadr(p,v){const h=Math.min(2,Math.max(1,Math.floor(p))),k='g'+h+(h+1),d=K[k],o=SR.s[k+v],u=p-h;let m=0,e=9;for(let i=0;i<d.n;i++){const a=Math.abs(d.u[i]-u);if(a<e){e=a;m=i}}return{d,i:m,s:o.im[m%o.m],sy:Math.floor(m/o.m)*d[v].th}},
 vaxt:(a,b)=>620+380*Math.abs(b-a),yum:x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
/* the picker on the page: outlines over the still, and the glide over it when another building is chosen */
const PK={x:300,y:170,w:800,h:880};
window.FirPik={/* the first picture of the full-screen view, fetched while the page rests */
 ilk(ver){const v=innerWidth<640&&innerWidth<innerHeight?'p':'w',z=K[0],d=z.tel&&v=='p'?K[z.tel]:z,m=Math.ceil(d.n/d[v].c),i=new Image();i.src=yig(d.ad+'/'+v+String(Math.round(d.ilk)%m).padStart(2,'0')+'.webp',ver)},
 mz(b){const d=K[b],c=d.k[d.ilk],r={},pr=(...a)=>{const[u,v]=nok(d,...a);return[((u*d.W-PK.x)/PK.w*1000).toFixed(1),((v*d.H-PK.y)/PK.h*1100).toFixed(1)]};for(let f=1;f<=12;f++)r[f]=mert(c,b,f,pr).map(q=>q.join()).join(' ');return r},
 /* the glide's steps come when the picker is near the screen */
 izle(el,ver){const c=navigator.connection;if(el.__fk||c&&(c.saveData||/2g/.test(c.effectiveType||'')))return;el.__fk=1;const o=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){o.disconnect();SR.yuk('g12','p',ver);SR.yuk('g23','p',ver)}},{rootMargin:'300px'});o.observe(el)},
 kec(el,a,b){const o=el.querySelector('.fkc');if(o)o.remove();if(sakit||!SR.var(a,b,'p'))return 0;const c=document.createElement('canvas'),x=c.getContext('2d'),W=el.clientWidth,H=el.clientHeight,p=Math.min(window.devicePixelRatio||1,2);if(!W||!H)return 0;c.className='fkc';c.width=W*p;c.height=H*p;const k=Math.max(W*p/PK.w,H*p/PK.h),dx=(W*p-PK.w*k)/2,dy=(H*p-PK.h*k)/2,t0=performance.now(),T=SR.vaxt(a,b);el.querySelector('svg').after(c);
  const ad=z=>{if(!c.isConnected)return;const u=Math.min(1,(z-t0)/T),q=SR.kadr(a+(b-a)*SR.yum(Math.max(0,u)),'p'),v=q.d.p,s=1400/q.d.W;x.drawImage(q.s,0,q.sy,v.tw,v.th,dx+(v.x*s-PK.x)*k,dy+(v.y*s-PK.y)*k,v.w*s*k,v.h*s*k);if(u<1)requestAnimationFrame(ad);else{c.classList.add('ged');setTimeout(()=>c.remove(),220)}};ad(t0);return 1}};
/* ---------- the full-screen view ---------- */
window.Firlan=A=>{
const{t,W}=A,$=(s,r=el)=>r.querySelector(s);
const S={f1:['Binaya toxunun','Нажмите на корпус','Tap a building'],fb:['Fırladın və binaya toxunun','Поверните и нажмите на корпус','Turn the view and tap a building'],ff:['Fırladın və mərtəbəyə toxunun','Поверните и нажмите на этаж','Turn the view and tap a floor'],pl:['Plana bax','Открыть план','See the plan'],c3:['Canlı 3D','Живое 3D','Live 3D'],qn:['Baxışı kəsən qonşu binalar gizlədilir','Соседние здания, закрывающие обзор, скрыты','Neighbouring buildings that block the view are hidden'],al:['Binaların fırlanan görüntüsü','Вращающийся вид зданий','Turning view of the buildings']};
const el=document.createElement('div');el.className='fir';el.id='fir';el.hidden=true;el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');
el.innerHTML='<div class="fsh" tabindex="0" role="img"><canvas class="fko"></canvas><canvas class="fkd"></canvas><i class="fdm"></i></div><div class="fnis"></div><i class="fdl"></i><div class="fub"><button type="button" class="d fhb"></button><button type="button" class="d fbg"></button></div><div class="fpn"></div>';
document.body.append(el);
const sh=$('.fsh'),kd=$('.fkd'),ko=$('.fko'),cx=kd.getContext('2d'),nis=$('.fnis'),pn=$('.fpn'),dl=$('.fdl');
/* b: chosen building (0 all), db: whose pictures are on the screen, GL: the glide under way */
let on=0,b=-1,db=-1,GL=null,SN=null,SY=null,f=0,hf=0,kv='',ind=0,hed=0,sur=0,tut=0,isl=0,son=0,gos=-1,tox=0,cw=0,ch=0,gy=0,gh=0,gw=0,gx=0,kec=0;
const dst=n=>{const d=K[n];return d.tel&&kv=='p'?K[d.tel]:d},D=()=>dst(db),mod=(i,n)=>((i%n)+n)%n,hd=v=>{const d=D();return d.dair?v:Math.max(0,Math.min(d.n-1,v))};
const V=()=>D()[kv];
/* ---------- pictures ---------- */
const bos=s=>{if(!s)return;s.ol=1;for(const i of s.im)if(i)i.src='data:,';s.im=[]};
function yukle(id,bi){const d=dst(id),v=d[kv],m=Math.ceil(d.n/v.c),o={id,im:[],n:0,m,ol:0},q=[],bas=mod(Math.round(bi),d.n)%m;
 for(let a=8;a>=1;a/=2)for(let i=0;i<m;i++){const j=(bas+i)%m;if(i%a==0&&!q.includes(j))q.push(j)}
 let k=0;const nv=()=>{if(!o.ol&&k<q.length)al(q[k++],0)},al=(j,c)=>{const s=new Image();s.decoding='async';s.onload=()=>{const z=()=>{if(o.ol)return;o.im[j]=s;o.n++;if(o==SN){xet();ciz(1);if(o.n==1)gelis();if(o.n==Math.min(4,m))isare()}else if(o==SY&&GL&&GL.bit)bitdi();if(o.n==Math.min(4,m)&&id)qon(id);nv()};s.decode?s.decode().then(z,z):z()};s.onerror=()=>{if(!o.ol)setTimeout(()=>c<4?al(j,c+1):nv(),500*(c+1))};s.src=yig(d.ad+'/'+kv+String(j).padStart(2,'0')+'.webp',A.ver)};nv();nv();nv();return o}
const xet=()=>{if(!SN)return;dl.style.transform='scaleX('+SN.n/SN.m+')';dl.classList.toggle('ol',SN.n==SN.m)};
/* the way to the neighbours is made ready once this building can be turned a little */
const qon=n=>{for(const k of n==1?['g12','g23']:n==2?['g12','g23']:['g23','g12'])SR.yuk(k,kv,A.ver)};
/* the nearest step that is already here */
function tap(m){const d=D();if(!SN||SN.id!=db)return-1;for(let e=0;e<=d.n/2+1;e++)for(const i of[m+e,m-e]){if(!d.dair&&(i<0||i>=d.n))continue;const r=mod(i,d.n);if(SN.im[r%SN.m])return r}return-1}
/* ---------- where a point stands in the picture ---------- */
const pr=(c,X,Y,Z)=>{const d=GL&&GL.q?GL.q.d:D(),v=d[kv],[a,e]=nok(d,c,X,Y,Z);return[gx+(a*d.W-v.x)/v.w*gw,gy+(e*d.H-v.y)/v.h*gh]},mer=(c,n,i)=>mert(c,n,i,pr),tam=(c,n)=>btv(c,n,pr);
const icde=(P,x,y)=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,q]=P[i],[e,w]=P[j];if(q>y!=w>y&&x<(e-a)*(y-q)/(w-q)+a)r=!r}return r};
const kam=()=>GL&&GL.q?GL.q.d.k[GL.q.i]:gos<0?null:D().k[gos];
function hara(x,y){const c=kam();if(!c)return 0;for(const e of[0,5,-5,10,-10,16]){if(!b){const Q=[1,2,3].sort((p,q)=>Math.hypot(BL[p][0]-c[0],BL[p][1]-c[2])-Math.hypot(BL[q][0]-c[0],BL[q][1]-c[2]));for(const n of Q)if(icde(tam(c,n),x+e,y)||icde(tam(c,n),x,y+e))return n}else for(let i=12;i;i--)if(icde(mer(c,b,i),x+(Math.abs(e)>5?e:0),y+(Math.abs(e)>5?0:e)))return i}return 0}
/* ---------- drawing ---------- */
const yolla=P=>{cx.beginPath();P.forEach((p,i)=>i?cx.lineTo(...p):cx.moveTo(...p));cx.closePath()};
function ciz(z){if(db<0||!cw)return;const p=kd.width/cw;if(GL&&GL.q){const q=GL.q,v=q.d[kv];cx.setTransform(p,0,0,p,0,0);cx.drawImage(q.s,0,q.sy,v.tw,v.th,gx,gy,gw,gh)}else{const d=D(),v=V(),i=tap(mod(Math.round(ind),d.n));if(i<0||i==gos&&!z)return;gos=i;cx.setTransform(p,0,0,p,0,0);if(gy>0){cx.fillStyle='#0d1722';cx.fillRect(0,0,cw,gy+1)}cx.drawImage(SN.im[i%SN.m],0,Math.floor(i/SN.m)*v.th,v.tw,v.th,gx,gy,gw,gh)}if(db!=b&&!(GL&&GL.q))return;const c=kam();
 if(b){for(const[n,o]of[[hf,.16],[f,.34]])if(n&&(n!=hf||n!=f||o>.2)){yolla(mer(c,b,n));cx.fillStyle='rgba(240,200,130,'+o+')';cx.fill();cx.lineJoin='round';cx.lineWidth=n==f?1.8:1;cx.strokeStyle=n==f?'#ffe3ae':'rgba(255,227,174,.65)';cx.stroke()}}
 else{if(hf){yolla(tam(c,hf));cx.fillStyle='rgba(240,200,130,.14)';cx.fill();cx.lineWidth=1.4;cx.strokeStyle='rgba(255,227,174,.8)';cx.stroke()}
  [...nis.children].forEach((e,j)=>{const[x,y]=pr(c,BL[j+1][0],56,BL[j+1][1]);e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;e.style.visibility=x>4&&x<cw-4?'':'hidden'})}}
function olc(){if(!on)return;const vv=window.visualViewport,st=el.style;if(vv&&vv.scale<=1.01){st.height=vv.height+'px';st.top=vv.offsetTop+'px'}else st.height=st.top='';
 cw=sh.clientWidth;const tamh=sh.clientHeight,p=Math.min(window.devicePixelRatio||1,2),yk=cw<640&&cw<tamh?'p':'w',v=K[db]&&(K[db].tel&&yk=='p'?K[K[db].tel]:K[db])[yk];if(!v||!cw)return;const r=v.w/v.h;
 /* the picture fills the place; on a narrow screen it keeps its whole width and stays on top */
 if(yk=='p'){/* the houses stand just over the panel, whatever the phone's height */gw=cw;gh=cw/r;gx=0;const yer=tamh-pn.offsetHeight;gy=db?Math.min(0,Math.max(-.21*gh,yer-.79*gh)):yer>gh?yer-gh:Math.min(0,Math.max(-.25*gh,yer-.93*gh));gy=Math.round(gy);ch=Math.min(tamh,Math.round(gy+gh))}
 else if((ch=tamh,cw/ch>r)){gw=cw;gh=cw/r;gx=0;gy=(ch-gh)*v.oy}else{gh=ch;gw=ch*r;gy=0;gx=(cw-gw)/2}
 el.classList.toggle('dar',yk=='p');el.style.setProperty('--kh',ch+'px');el.style.setProperty('--gt',Math.max(0,gy)+'px');const w=Math.round(cw*p),h=Math.round(ch*p);if(kd.width!=w||kd.height!=h){kd.width=w;kd.height=h}
 if(yk!=kv){kv=yk;if(GL)bitir();bos(SN);bos(SY);SY=null;db=b;SN=yukle(b,ind);gos=-1;xet()}else ciz(1)}
/* ---------- turning ---------- */
function ad(z){if(!on||db<0){isl=0;return}if(GL){sur_(z);if(isl&&on)requestAnimationFrame(ad);else isl=0;return}const dt=Math.min(48,z-son||16)/16.7;son=z;if(!tut){hed=hd(hed+sur*dt);sur*=Math.pow(.94,dt);/* it comes to rest on a step that was made at full size */if(Math.abs(sur)<.03){sur=0;const a=D().a||1;hed=hd(Math.round(hed/a)*a)}}ind+=(hed-ind)*(1-Math.pow(sakit?.2:.78,dt));if(Math.abs(hed-ind)<.004&&Math.abs(sur)<.004&&!tut){const n=D().n;hed=ind=D().dair?mod(Math.round(hed*1e3)/1e3,n):hed;sur=0;isl=0}ciz();if(isl&&on)requestAnimationFrame(ad);else isl=0}
const oy=()=>{if(!isl){isl=1;son=performance.now();requestAnimationFrame(ad)}};
let x0=0,y0=0,h0=0,xs=0,zs=0,sur0=0;const px=()=>Math.max(5,cw/(D().n*(D().dair?.36:.8)));
sh.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'&&e.button||tut)return;tut=1;x0=xs=e.clientX;y0=e.clientY;zs=e.timeStamp;h0=hed=ind;sur=0;sur0=0;try{sh.setPointerCapture(e.pointerId)}catch{}});
sh.addEventListener('pointermove',e=>{const r=sh.getBoundingClientRect();if(!tut){if(e.pointerType=='mouse'){const h=hara(e.clientX-r.left,e.clientY-r.top);sh.style.cursor=h?'pointer':'grab';if(h!=hf){hf=h;ciz(1)}}return}
 if(Math.abs(e.clientX-x0)>7||Math.abs(e.clientY-y0)>7)tut=2;if(tut<2)return;tox=1;if(GL){bitir();h0=hed=ind;x0=e.clientX}if(hf){hf=0;gos=-1}sh.style.cursor='grabbing';const k=px(),dt=Math.max(1,e.timeStamp-zs);hed=hd(h0-(e.clientX-x0)/k);sur0=sur0*.6-(e.clientX-xs)/k/dt*16.7*.4;xs=e.clientX;zs=e.timeStamp;oy()});
const bur=e=>{if(!tut)return;const q=tut;tut=0;sh.style.cursor='';if(q==1){if(e.type=='pointerup'){const r=sh.getBoundingClientRect(),h=hara(e.clientX-r.left,e.clientY-r.top);if(h)sec(h)}}else{sur=e.type=='pointercancel'||e.timeStamp-zs>90||sakit?0:Math.max(-1.2,Math.min(1.2,sur0))}oy()};
sh.addEventListener('pointerup',bur);sh.addEventListener('pointercancel',bur);sh.addEventListener('pointerleave',()=>{if(!tut&&hf){hf=0;ciz(1)}});
sh.addEventListener('wheel',e=>{e.preventDefault();if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;tox=1;sur=0;hed=hd(hed+e.deltaX/26);oy()},{passive:false});
el.addEventListener('touchmove',e=>{if(!e.target.closest('.fpn'))e.preventDefault()},{passive:false});
sh.addEventListener('keydown',e=>{const d={ArrowRight:2,ArrowLeft:-2}[e.key];if(!d)return;e.preventDefault();tox=1;sur=0;hed=hd(Math.round(hed)+d);oy()});
/* one small sway shows that the picture turns */
let iso=0;function isare(){if(iso||tox||sakit)return;iso=1;const h=hed;hed=hd(h+3);oy();setTimeout(()=>{if(!tox&&!tut){hed=h;oy()}},800)}
/* ---------- along the row to another building: first the present one turns back to the common side, then the eye moves on ---------- */
function sur_(z){const g=GL;if(g.f==1){const u=Math.min(1,(z-g.t0)/g.T1);ind=hed=g.i0+(g.i1-g.i0)*SR.yum(Math.max(0,u));ciz();if(u<1)return;g.f=2;g.t0=z}const u=Math.min(1,Math.max(0,(z-g.t0)/g.T2));g.p=g.a+(g.b-g.a)*SR.yum(u);g.q=SR.kadr(g.p,kv);ciz(1);if(u==1){g.bit=1;if(SY&&SY.n)bitdi();else isl=0}}
function bitdi(){GL=null;bos(SN);SN=SY;SY=null;db=b;ind=hed=K[b].ilk;sur=0;gos=-1;xet();ciz(1)}
function bitir(){if(!GL)return;const s=SY||SN;GL=null;if(SY){bos(SN);SN=SY;SY=null}db=b;ind=hed=K[b].ilk;sur=0;gos=-1;xet();ciz(1)}
function surus(a,n){const g0=GL,d=K[db],i1=d.ilk;let i0=ind;if(!g0||g0.f==1){const m=mod(ind-i1+d.n/2,d.n)-d.n/2;i0=i1+m}bos(SY);SY=yukle(n,K[n].ilk);const p=g0&&g0.f==2?g0.p:a;GL={f:g0&&g0.f==2||Math.abs(i0-i1)<.6?2:1,i0,i1,T1:120+Math.abs(i0-i1)*13,t0:performance.now(),a:p,b:n,p,q:g0&&g0.q||null,T2:SR.vaxt(p,n)};sur=0;oy()}
/* ---------- from all buildings to one and back ---------- */
function gelis(){if(!kec)return;kec=0;requestAnimationFrame(()=>{ko.classList.add('ged');setTimeout(()=>{if(!kec){ko.style.visibility='hidden';ko.classList.remove('ged');ko.style.transform=''}},520)})}
function kopya(n,ev){if(gos<0||!cw)return;ko.width=kd.width;ko.height=kd.height;ko.getContext('2d').drawImage(kd,0,0);ko.classList.remove('ged');ko.style.visibility='';kec=1;const c=kam();let o='50% 45%';if(n&&!b){const[x,y]=pr(c,BL[n][0],24,BL[n][1]);o=x+'px '+y+'px'}ko.style.transformOrigin=o;ko.style.setProperty('--g',n&&ev>0?(n>ev?-34:34)+'%':'0%');ko.style.setProperty('--b',n&&ev>0?1:n?1.7:.72)}
function qur(n){if(n==b)return 0;const ev=b,yer=GL&&GL.f==2?GL.p:ev;if(ev>0&&n&&kv&&SR.var(yer,n,kv)){hf=0;b=n;surus(ev,n);return 0}if(GL)bitir();const y=ev>=0&&gos>=0?D().k[gos][3]:null,e=dst(n);kopya(n,ev);b=db=n;hf=0;gos=-1;let i=e.ilk;if(y!=null){let m=9;e.k.forEach((c,j)=>{const a=Math.abs(Math.atan2(Math.sin(c[3]-y),Math.cos(c[3]-y)));if(a<m){m=a;i=j}})}ind=hed=i;sur=0;kv='';
  nis.innerHTML=n?'':[1,2,3].map(q=>`<span><button type="button" aria-label="Riviera ${q}">${q}</button></span>`).join('');[...nis.querySelectorAll('button')].forEach((q,j)=>q.onclick=()=>sec(j+1));return 1}
const sec=h=>{if(!b)A.get(h,0);else A.get(b,h)};
function panel(){const L_=t(W.mert);sh.setAttribute('aria-label',t(S.al));$('.fbg').textContent=t(W.bagla);const hb=$('.fhb');hb.textContent='← '+t(W.butb);hb.hidden=!b;const c3=A.uc()?`<button type="button" class="d fc3">${t(S.c3)}</button>`:'';
 pn.classList.toggle("hm",!b);pn.innerHTML=b?`<div class="bina-b">${[1,2,3].map(q=>`<button type="button" class="c" data-b="${q}" aria-pressed="${q==b}">Riviera ${q}</button>`).join('')}</div><div class="fbs"><p aria-live="polite">${f?`<b>${L_(f)}</b> ${f>1&&f<12?t(W.nm)(A.say(b,f))+' '+t(W.cst):t(W.tez)}`:t(K[b].n>1?S.ff:W.toxun)}</p></div><div class="mrt" role="group" aria-label="${t(W.mrt)}">${[2,3,4,5,6,7,8,9,10,11].map(q=>`<button type="button" class="c" data-f="${q}" aria-pressed="${q==f}">${q}</button>`).join('')}</div><div class="fdg">${f>1&&f<12?`<button type="button" class="d t fpl">${t(S.pl)}</button>`:''}${c3}</div><p class="fqn">${t(S.qn)}</p>`
 :`<div class="fbs"><h2>${t(W.butb)}</h2><p>${t(K[0].n>1?S.fb:S.f1)}</p></div><div class="bina-b">${[1,2,3].map(q=>`<button type="button" class="c" data-b="${q}">Riviera ${q}</button>`).join('')}</div><div class="fdg">${c3}</div>`;
 pn.querySelectorAll('[data-f]').forEach(q=>q.onclick=()=>sec(+q.dataset.f));pn.querySelectorAll('[data-b]').forEach(q=>q.onclick=()=>A.get(+q.dataset.b,0));const p=$('.fpl',pn),c=$('.fc3',pn);if(p)p.onclick=()=>A.plan(b,f);if(c)c.onclick=()=>A.canli(b,f)}
$('.fhb').onclick=()=>A.get(0,0);$('.fbg').onclick=()=>A.bagla();
const q=()=>requestAnimationFrame(olc);for(const e of['resize','orientationchange'])addEventListener(e,q);if(window.visualViewport)for(const e of['resize','scroll'])visualViewport.addEventListener(e,q);
return{ac(n,i){const y=!on;on=1;el.hidden=false;const yb=n!=b;f=i;const yn=qur(n);panel();if(y||yn){olc();if(y)for(const v of[80,350,900])setTimeout(olc,v)}else ciz(1);if(y)sh.focus({preventScroll:true})},bagla(){if(!on)return;on=0;GL=null;bos(SN);bos(SY);SN=SY=null;b=db=-1;kv='';gos=-1;kec=0;ko.style.visibility='hidden';el.hidden=true},yaz(){if(on)panel()},get on(){return on},get veziyyet(){return{b,db,f,gos,n:SN&&SN.n,m:SN&&SN.m,kv,gl:GL&&GL.f,p:GL&&GL.p,poly:i=>b?mer(kam(),b,i):tam(kam(),i)}},don(i){tox=1;hed=ind=i;gos=-1;ciz(1)}}};
})();
