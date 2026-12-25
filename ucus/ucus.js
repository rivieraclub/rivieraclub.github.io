/* Yuxarıdan uçuş: "Layihə" ilə "Mənzil seçimi" arasındakı bölmə. Ada toxunanda kamera ora enir, saytdakı şəkildə dayanır.
   Fayllar bu qovluqdadır: yuxari = yuxarıdan şəkil, enis/qalxis = uçuş, son = son şəkil, su = tərpənən suyun yeri; p = telefon, l = geniş ekran. */
(()=>{
const gal=document.getElementById('gallery');if(!gal||document.getElementById('ucus'))return;
const DIR='ucus/',L=(window.__lang||'az').slice(0,2),T=(a,r,e)=>L==='ru'?r:L==='en'?e:a;
/* f = faylın adı, b = bina, hz = suyun üfüqü, amp/sc = dalğanın gücü və ölçüsü */
const PL={
 sea:{f:'deniz',t:T('Dəniz tərəfi','Со стороны моря','Sea side'),d:T('Üç bina dənizdən belə görünür.','Так три корпуса видны с моря.','The three buildings as seen from the sea.'),w:1,hz:{p:.6,l:.73},amp:1.3,sc:1.5},
 r1:{f:'r1',b:1,t:'Riviera 1',d:T('Dənizə ən yaxın bina.','Ближайший к морю корпус.','The building closest to the sea.')},
 pool:{f:'hovuz',t:T('Hovuz','Бассейн','Pool'),d:T('Riviera 2-nin girişi önündə.','Перед входом в Riviera 2.','In front of the Riviera 2 entrance.'),w:1,hz:{p:.56,l:.56},amp:1,sc:1},
 r2:{f:'r2',b:2,t:'Riviera 2',d:T('Ortadakı bina, girişinin önündə hovuz.','Средний корпус, перед входом бассейн.','The middle building, with the pool at its entrance.'),w:1,hz:{p:.7,l:.7},amp:.6,sc:2},
 r3:{f:'r3',b:3,t:'Riviera 3',d:T('Sıranın üçüncü binası, ikinci hovuzun yanında.','Третий корпус, рядом со вторым бассейном.','The third building, beside the second pool.')}};
const files=(id,n)=>{const f=PL[id].f;return[`${DIR}enis-${f}-${n}.mp4`,`${DIR}qalxis-${f}-${n}.mp4`,`${DIR}son-${f}-${n}.webp`,PL[id].w&&`${DIR}su-${f}-${n}.png`]};
/* adların yeri: yuxarıdan şəklin eninə və hündürlüyünə görə pay */
const SET={
 p:{w:720,h:1344,pins:{pool:[.5681,.698,'r'],sea:[.483,.152,'c'],r1:[.5362,.5207,'c'],r2:[.4563,.695,'l'],r3:[.5362,.838,'c']}},
 l:{w:1280,h:720,pins:{pool:[.3018,.5635,'c'],sea:[.8823,.4842,'c'],r1:[.4887,.535,'c'],r2:[.2987,.435,'c'],r3:[.1094,.535,'c']}}};

const css=document.createElement('style');css.id='ucus-css';css.textContent=`
#ucus{position:relative;z-index:3;margin-top:clamp(64px,9vw,110px);height:min(100vh,1000px);height:min(100svh,1000px);min-height:540px;overflow:hidden;background:var(--ink);color:var(--stone);border-block:1px solid var(--line);isolation:isolate;scroll-margin-top:0;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
#ucus .uc-m{position:absolute;left:0;top:0;max-width:none}
#ucus .uc-top{opacity:0;transition:opacity .6s}#ucus .uc-top.on{opacity:1}
#ucus video{opacity:0;pointer-events:none}
#ucus .uc-end{width:100%;height:100%;opacity:0;pointer-events:none}
#ucus .uc-sh{position:absolute;inset:0;pointer-events:none;transition:opacity .45s}
#ucus .uc-dim{background:linear-gradient(180deg,rgba(15,26,32,.72),rgba(15,26,32,.2) 24%,rgba(15,26,32,.22) 58%,rgba(15,26,32,.9))}
#ucus .uc-foot{background:linear-gradient(180deg,rgba(15,26,32,.4),transparent 20%,transparent 50%,rgba(15,26,32,.9));opacity:0}
#ucus .uc-u{transition:opacity .35s,visibility .35s}
#ucus[data-s=top] .uc-low,#ucus[data-s=fly] .uc-u,#ucus[data-s=low] .uc-high{opacity:0;visibility:hidden}
#ucus[data-s=fly] .uc-dim,#ucus[data-s=low] .uc-dim{opacity:0}#ucus[data-s=low] .uc-foot{opacity:1}
#ucus .uc-t{position:absolute;left:0;right:0;bottom:0;padding-bottom:clamp(20px,3.4vw,40px);pointer-events:none}
#ucus .uc-t h2{margin:.25em 0 0;text-shadow:0 1px 18px rgba(0,0,0,.45)}
#ucus .uc-t p{margin:.6rem 0 0;font-size:1.06rem;font-weight:300}
#ucus .uc-t small{display:block;margin-top:14px;font-size:.84rem;color:var(--stone-dim)}
#ucus .uc-pin{position:absolute;left:0;top:0;z-index:2;padding:7px 0;min-height:46px;border:0;background:none;white-space:nowrap;display:flex;align-items:center;cursor:pointer}
#ucus .uc-pin i{font:500 .95rem/1 var(--f-body);display:flex;align-items:center;gap:10px;padding:10px 15px 10px 13px;background:rgba(15,26,32,.86);border:1px solid var(--gilt);color:var(--stone);box-shadow:0 6px 22px rgba(0,0,0,.36);transition:background .2s,color .2s}
#ucus .uc-pin i::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--gilt);animation:ucp 2.4s infinite}
#ucus .uc-pin.ld i{background:var(--gilt);color:var(--ink)}#ucus .uc-pin.ld i::before{background:var(--ink)}
@keyframes ucp{0%{box-shadow:0 0 0 0 rgba(210,169,101,.55)}70%,100%{box-shadow:0 0 0 10px rgba(210,169,101,0)}}
#ucus:not(.seen) .uc-pin i::before{animation:none}
#ucus .uc-b{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}
#ucus .uc-b .btn{pointer-events:auto;min-height:48px;background:rgba(15,26,32,.72)}#ucus .uc-b .btn.solid{background:var(--gilt)}
#ucus .btn[hidden]{display:none}
#ucus button:focus-visible{outline:2px solid var(--gilt);outline-offset:3px}
@media(hover:hover){#ucus .uc-pin:hover i{background:var(--gilt);color:var(--ink)}#ucus .uc-b .btn:hover{background:var(--gilt);color:var(--ink)}#ucus .uc-b .btn.solid:hover{background:var(--stone)}}
#ucus .uc-say{position:absolute;left:50%;top:84px;transform:translateX(-50%);z-index:3;width:max-content;max-width:calc(100% - 32px);padding:11px 18px;background:rgba(15,26,32,.94);border:1px solid var(--gilt);font-size:.95rem;text-align:center;opacity:0;transition:opacity .25s;pointer-events:none}
#ucus .uc-say.on{opacity:1}
#ucus .uc-bar{position:absolute;left:0;bottom:0;z-index:3;height:3px;width:0;background:var(--gilt);opacity:0;transition:width .2s,opacity .4s}
@media(max-width:600px){#ucus{height:min(calc(100vh - 40px),900px);height:min(calc(100svh - 24px),900px)}#ucus .uc-high h2{font-size:min(1.72rem,7.2vw)}#ucus .uc-t p{margin-top:.35rem;font-size:1rem}#ucus .uc-t .eyebrow{font-size:.66rem}#ucus .uc-b .btn{letter-spacing:.1em;padding:.72em 1.1em}}
@media(max-height:520px){#ucus{min-height:320px}#ucus .uc-t h2{font-size:1.6rem}#ucus .uc-t .eyebrow{display:none}#ucus .uc-t p{margin-top:.2rem}#ucus .uc-t small{margin-top:8px}#ucus .uc-b{margin-top:10px}#ucus .uc-b .btn{min-height:44px}}
@media(prefers-reduced-motion:reduce){#ucus .uc-pin i::before{animation:none}}`;
document.head.append(css);

const S=document.createElement('section');S.id='ucus';S.dataset.s='top';S.setAttribute('aria-label',T('Layihəyə yuxarıdan baxış','Вид проекта сверху','Aerial view of the project'));
S.innerHTML=`<img class="uc-m uc-top" alt="${T('Üç Riviera binası, həyət, hovuz və dəniz sahili yuxarıdan','Три корпуса Riviera, двор, бассейн и берег моря сверху','The three Riviera buildings, courtyard, pool and beach from above')}">
<video class="uc-m" muted playsinline preload="auto" tabindex="-1" aria-hidden="true"></video><video class="uc-m" muted playsinline preload="auto" tabindex="-1" aria-hidden="true"></video><canvas class="uc-m uc-end" role="img"></canvas>
<div class="uc-sh uc-dim"></div><div class="uc-sh uc-foot"></div>
<div class="uc-u uc-high uc-pins">${Object.entries(PL).map(([id,{t}])=>`<button type="button" class="uc-pin" data-id="${id}"><i>${t}</i></button>`).join('')}</div>
<div class="uc-u uc-high uc-t"><div class="wrap"><div class="eyebrow">${T('Yuxarıdan baxış','Вид сверху','Aerial view')}</div><h2>${T('Layihəyə <em>yuxarıdan</em> baxın','Проект <em>с высоты</em>','See it <em>from above</em>')}</h2><p>${T('Görmək istədiyiniz yerə toxunun.','Нажмите на место, которое хотите увидеть.','Tap a place to fly down to it.')}</p></div></div>
<div class="uc-u uc-low uc-t"><div class="wrap"><h2></h2><p></p><div class="uc-b"><button type="button" class="btn solid uc-go">${T('Mənzilləri göstər','Показать квартиры','See the apartments')}</button><button type="button" class="btn uc-back">${T('Yuxarı qayıt','Вернуться наверх','Back up')}</button></div><small>${T('Vizual görüntüdür.','Визуализация.','Visualisation.')}</small></div></div>
<div class="uc-say" role="status"></div><div class="uc-bar"></div>`;
gal.after(S);

const q=s=>S.querySelector(s),top_=q('.uc-top'),[vD,vU]=S.querySelectorAll('video'),end=q('.uc-end'),pins=[...S.querySelectorAll('.uc-pin')],bar=q('.uc-bar'),sayEl=q('.uc-say'),head=q('.uc-high.uc-t .eyebrow'),h1=q('.uc-high h2'),lowH=q('.uc-low h2'),lowP=q('.uc-low p'),goB=q('.uc-go'),backB=q('.uc-back');
vD.muted=vU.muted=true;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let k,at='pool',state='top',job=0,near=false;
const go=s=>{state=s;S.dataset.s=s},wait=ms=>new Promise(r=>setTimeout(r,ms));
/* ---------- ölçü ---------- */
function cover(w,h){const W=S.clientWidth,H=S.clientHeight,s=Math.max(W/w,H/h);return{x:(W-w*s)/2,y:(H-h*s)/2,w:w*s,h:h*s,W,H}}
function fit(){
 if(!S.clientWidth)return;
 const want=S.clientWidth/S.clientHeight<1?'p':'l';
 if(want!==k&&(state==='top'||state==='low')){k=want;if(near)still();
  if(state==='low'){const n=k;get(at,n).then(r=>{if(n!==k||state!=='low')return;vD.src=r[0];r[1]().then(u=>{if(n===k)vU.src=u}).catch(()=>{});water.use(at,r[2])}).catch(()=>{})}}
 const s=SET[k],c=cover(s.w,s.h),tb=(head.offsetHeight?head:h1).getBoundingClientRect().top-S.getBoundingClientRect().top-8;
 for(const e of[top_,vD,vU]){e.style.width=c.w+'px';e.style.height=c.h+'px';e.style.transform=`translate(${c.x}px,${c.y}px)`}
 for(const b of pins){const[a,d,al]=s.pins[b.dataset.id],w=b.offsetWidth,h=b.offsetHeight;let x=c.x+a*c.w-(al==='c'?w/2:al==='l'?w-6:-6),y=c.y+d*c.h-h/2;
  x=Math.max(12,Math.min(c.W-w-12,x));y=Math.max(70,Math.min(tb-h,y));b.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px)`}
 water.size()}
/* ---------- yükləmə: şəkil bölmə yaxınlaşanda, uçuş yalnız ada toxunanda ---------- */
function still(){top_.classList.remove('on');top_.onload=()=>top_.classList.add('on');top_.src=`${DIR}yuxari-${k}.webp`}
async function file(u,part){const r=await fetch(u);if(!r.ok)throw Error(u);const n=+r.headers.get('content-length')||0;if(!r.body||!n){const b=await r.blob();part(1);return URL.createObjectURL(b)}
 const rd=r.body.getReader(),ch=[];let g=0;for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);g+=value.length;part(Math.min(1,g/n))}return URL.createObjectURL(new Blob(ch,{type:'video/mp4'}))}
const got={},prog={};
/* [enişin ünvanı, qalxışı yükləyən funksiya, son şəkil] */
function get(id,n){const key=id+n;if(got[key])return got[key];prog[key]=0;const f=files(id,n);let up;const upF=()=>up??=file(f[1],()=>{}).catch(e=>{up=null;throw e});
 return got[key]=Promise.all([calm?'':file(f[0],p=>{prog[key]=p}),upF,water.get(id,n)]).catch(e=>{delete got[key];throw e})}
function meter(id){const key=id+k;let on=1;bar.style.opacity=1;(function f(){bar.style.width=8+(prog[key]||0)*92+'%';if(on)requestAnimationFrame(f)})();return()=>{on=0;bar.style.opacity=0;setTimeout(()=>{if(!on)bar.style.width=0},400)}}
/* ---------- uçuş ---------- */
const fade=(e,to,ms)=>{e.getAnimations&&e.getAnimations().forEach(a=>a.cancel());const from=+getComputedStyle(e).opacity;e.style.opacity=to;return ms&&e.animate?e.animate([{opacity:from},{opacity:to}],{duration:ms,easing:'ease-in-out'}).finished.catch(()=>{}):Promise.resolve()};
const firstFrame=v=>new Promise(r=>v.requestVideoFrameCallback?v.requestVideoFrameCallback(()=>r()):v.addEventListener('timeupdate',()=>r(),{once:true}));
const until=(v,lead)=>new Promise(r=>{const t0=performance.now(),f=()=>{if(v.ended||v.currentTime>=(v.duration||3)-lead||performance.now()-t0>9000)r();else setTimeout(f,16)};f()});
async function fly(v,lead){if(calm||!v.src)throw 0;v.currentTime=0;const ff=firstFrame(v);await v.play();await Promise.race([ff,wait(700)]);v.style.opacity=1;return until(v,lead)}
async function down(id){
 if(state!=='top')return;const me=++job,b=pins.find(p=>p.dataset.id===id),n=k;state='wait';b.classList.add('ld');const stop=meter(id);
 let r;try{r=await Promise.race([get(id,n),wait(30000)])}catch(e){}
 stop();b.classList.remove('ld');if(me!==job)return;
 if(!r){state='top';say(T('Görüntü yüklənmədi, bir də toxunun','Не загрузилось, нажмите ещё раз','It didn’t load, tap again'));return}
 at=id;const p=PL[id];lowH.textContent=p.t;lowP.textContent=p.d;goB.hidden=!p.b;end.setAttribute('aria-label',p.t+'. '+p.d);
 if(!calm){if(vD.src!==r[0]){vD.src=r[0];vD.load()}vU.removeAttribute('src');r[1]().then(u=>{if(me===job){vU.src=u;vU.load()}}).catch(()=>{})}
 water.use(id,r[2]);go('fly');
 try{await fly(vD,.7)}catch(e){}
 if(me!==job)return;water.start();await fade(end,1,calm?300:850);if(me!==job)return;
 vD.pause();vD.style.opacity=0;go('low');(goB.hidden?backB:goB).focus({preventScroll:true});fit()}
async function up(){
 if(state!=='low')return;const me=++job;go('fly');await water.calm();
 let ok=1;try{if(!vU.src)throw 0;const p=fly(vU,.05);await Promise.race([p,wait(250)]);fade(end,0,450);await p}catch(e){ok=0}
 if(me!==job)return;if(!ok)await fade(end,0,500);end.style.opacity=0;water.stop();go('top');fit();await wait(120);await fade(vU,0,250);vU.pause();if(state==='top')pins.find(p=>p.dataset.id===at).focus({preventScroll:true})}
/* binanın mənzil seçimini açır */
function flats(){const b=PL[at].b,tab=document.querySelector(`#explore .blocks [data-blk="${b}"]`);if(!tab)return;if(tab.getAttribute('aria-selected')!=='true')tab.click();
 scrollTo({top:scrollY+tab.closest('.blocks').getBoundingClientRect().top-90,behavior:calm?'auto':'smooth'})}
/* ---------- son şəkil, suyu tərpənir ---------- */
const water=(()=>{
 let gl,pr,U,img,run=0,t0=0,zoom=1,g2,one,wk;
 const VS='attribute vec2 p;varying vec2 v;uniform vec4 r;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5)*r.zw+r.xy;gl_Position=vec4(p,0.,1.);}',
 FS=`precision highp float;varying vec2 v;uniform sampler2D a,m;uniform float t,as,hz,am,sc;
 float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){float k=texture2D(m,v).r;float d=clamp((v.y-hz)/(1.-hz),0.,1.);vec2 q=vec2(v.x*as,v.y/(.25+d))*mix(46.,26.,d)*sc;
 float x=n(q+vec2(t*.55,t*.35))+.5*n(q*2.1-vec2(t*.8,-t*.5))-.75,y=n(q*1.1+vec2(9.-t*.4,t*.6))+.5*n(q*2.3+vec2(t*.7,4.))-.75;
 vec2 o=vec2(x/as,y*.8)*(.0025+.006*d)*k*am/sc;vec3 c=texture2D(a,v+o).rgb;float s=pow(max(0.,x+y+.05),3.)*k*(.10+.25*dot(c,vec3(.33)));gl_FragColor=vec4(c+s*vec3(1.,.88,.68),1.);}`;
 function init(){gl=end.getContext('webgl',{alpha:false,powerPreference:'low-power'});if(!gl){g2=end.getContext('2d');return}build();
  end.addEventListener('webglcontextlost',e=>e.preventDefault());end.addEventListener('webglcontextrestored',()=>{build();if(img&&last)use(...last)})}
 function build(){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.bindAttribLocation(pr,0,'p');gl.linkProgram(pr);gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  U=Object.fromEntries(['r','a','m','t','as','hz','am','sc'].map(n=>[n,gl.getUniformLocation(pr,n)]));gl.uniform1i(U.a,0);gl.uniform1i(U.m,1);one=[0,1].map(()=>gl.createTexture())}
 const tex=(u,i)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,one[u]);for(const[p,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,p,v);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i)};
 const pic=u=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=u});
 const none=()=>{const c=document.createElement('canvas');c.width=c.height=2;c.getContext('2d').fillRect(0,0,2,2);return c};
 const getP=(id,n)=>{const f=files(id,n);return Promise.all([pic(f[2]),f[3]?pic(f[3]):none(),id,n])};
 let last;
 function use(id,r){last=[id,r];if(!gl&&!g2)init();img=r[0];wk=r[3];const p=PL[id];if(gl){tex(0,r[0]);tex(1,r[1]);gl.uniform1f(U.hz,p.hz?p.hz[wk]:.5);gl.uniform1f(U.am,p.amp||0);gl.uniform1f(U.sc,p.sc||1)}draw(0)}
 const clock=()=>performance.now()/1000-t0;
 function size(){const d=Math.min(devicePixelRatio||1,2),w=Math.round(S.clientWidth*d),h=Math.round(S.clientHeight*d);if(end.width!==w||end.height!==h){end.width=w;end.height=h}draw(run?clock():0)}
 function draw(t){if(!img||!end.width)return;const s=SET[wk],c=cover(s.w,s.h),q=1/zoom,rx=-c.x/c.w,ry=-c.y/c.h,rw=c.W/c.w,rh=c.H/c.h,x=rx+rw*(1-q)/2,y=ry+rh*(1-q)*.45;
  if(gl){gl.viewport(0,0,end.width,end.height);gl.uniform4f(U.r,x,y,rw*q,rh*q);gl.uniform1f(U.t,t);gl.uniform1f(U.as,s.w/s.h);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
  else g2.drawImage(img,x*img.width,y*img.height,rw*q*img.width,rh*q*img.height,0,0,end.width,end.height)}
 let raf=0;const loop=()=>{raf=0;if(!run||!S.classList.contains('seen'))return;const t=clock();if(run===1)zoom=1+.045*(1-Math.exp(-Math.max(0,t-.7)/9))*(calm?0:1);draw(calm?0:t);if(!calm)raf=requestAnimationFrame(loop)};
 return{get:getP,use,size,wake(){if(run&&!raf)loop()},start(){t0=performance.now()/1000;zoom=1;run=1;if(!raf)loop()},stop(){run=0},
  calm(){return new Promise(r=>{const z=zoom,s=performance.now();run=2;const f=()=>{const u=Math.min(1,(performance.now()-s)/320);zoom=z+(1-z)*u*u*(3-2*u);draw(calm?0:clock());u<1?setTimeout(f,16):r()};f()})}}})();
/* ---------- idarə ---------- */
let sayT;function say(t){clearTimeout(sayT);sayEl.textContent=t;sayEl.classList.add('on');sayT=setTimeout(()=>sayEl.classList.remove('on'),2600)}
q('.uc-pins').addEventListener('click',e=>{const b=e.target.closest('.uc-pin');if(b)down(b.dataset.id)});
backB.addEventListener('click',up);goB.addEventListener('click',flats);
S.addEventListener('keydown',e=>{if(e.key==='Escape')up()});
if('IntersectionObserver'in window){
 new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){near=true;o.disconnect();if(k)still()}},{rootMargin:'900px 0px'}).observe(S);
 new IntersectionObserver(es=>{S.classList.toggle('seen',es[es.length-1].isIntersecting);water.wake()}).observe(S);
}else{near=true;S.classList.add('seen')}
if('ResizeObserver'in window)new ResizeObserver(fit).observe(S);else addEventListener('resize',fit);
document.fonts&&document.fonts.ready.then(fit);
fit();if(near&&!top_.src)still();
})();
