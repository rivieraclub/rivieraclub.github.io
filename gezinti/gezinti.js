{
/* the site opens this page over itself and says the language and whether the flat is still for sale */
const HP=new URLSearchParams(location.hash.slice(1)),IN=parent!=window,FREE=HP.get('m')=='1';let L=Math.max(0,Math.min(2,+HP.get('l')||0));
const W={
 bas:['Dənizdən evinizə qədər','От моря до вашей квартиры','From the sea to your home'],bagla:['Bağla','Закрыть','Close'],
 asagi:['Aşağı sürüşdürün, binaya yaxınlaşın','Листайте вниз, чтобы подойти к зданию','Scroll down to come closer'],
 g1:['Riviera 1, giriş','Riviera 1, вход','Riviera 1, the entrance'],g2:['Üç binadan dənizə ən yaxını.','Самый близкий к морю из трёх корпусов.','The closest of the three to the sea.'],
 m1:['10-cu mərtəbədə qonaq otağı','Гостиная на 10 этаже','A living room on the 10th floor'],
 m2:['Mənzil 1020, 65,4 m². Daxili divarlarsız və təmirsiz təhvil verilir.','Квартира 1020, 65,4 м². Передаётся без внутренних стен и отделки.','Apartment 1020, 65.4 m². Handed over without inner walls or finishing.'],
 m3:['Mənzillər daxili divarlarsız və təmirsiz təhvil verilir.','Квартиры передаются без внутренних стен и отделки.','Apartments are handed over without inner walls or finishing.'],
 mb:['Bu mənzilə bax','Посмотреть эту квартиру','See this apartment'],dz:['Dizayn nümunəsi','Пример дизайна','Design example'],
 s1:['Mənzilinizi seçin','Выберите свою квартиру','Find your apartment'],s2:['Üç bina, hər mərtəbənin planı və pəncərədən görünən mənzərə.','Три корпуса, планы каждого этажа и вид из окна.','Three buildings, the plan of every floor and the view from the window.'],
 sb:['Yenidən bax','Посмотреть ещё раз','Watch again'],sec:['Mənzil seç','Выбрать квартиру','Find an apartment'],mert:['mərtəbə','этаж','floor'],
 n:[['Dəniz tərəfdən','Giriş','Mənzilin içi','Axşam'],['Со стороны моря','Вход','В квартире','Вечер'],['From the sea','Entrance','Inside','Evening']],
 ad:{r1:'Riviera 1',r2:'Riviera 2',giris:['Giriş','Вход','Entrance'],f10:FREE?['Mənzil 1020','Квартира 1020','Apartment 1020']:['10-cu mərtəbə','10 этаж','10th floor'],xezer:['Xəzər','Каспий','Caspian Sea']},
 yox:['Bu cihazda gəzinti şəkillərlə göstərilir.','На этом устройстве прогулка показана картинками.','On this device the ride is shown as pictures.']};
const $=s=>document.querySelector(s),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const go=k=>{if(IN)parent.postMessage({rvgez:k},'*');else location.href='../'+(k=='bagla'?'':'#'+k)};
const t=k=>W[k][L],N=361,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,saver=!!navigator.connection?.saveData;
/* the places where the ride rests, in film frames, and how long the page is held there (screens) */
const DUR=[[0,.35],[117,.55],[268,.8],[360,.35]],TEZ=.017;                       /* screens for one frame */
const ph=matchMedia('(max-aspect-ratio:17/20)');let set=ph.matches?'p':'w';
/* scroll place -> film frame */
const PC=[];{let y=0;DUR.forEach(([f,h],i)=>{PC.push([y,f]);y+=h;PC.push([y,f]);if(DUR[i+1])y+=(DUR[i+1][0]-f)*TEZ});PC.H=y}
const frameAt=s=>{for(let i=1;i<PC.length;i++)if(s<=PC[i][0]){const[a,f]=PC[i-1],[b,g]=PC[i];return b==a?g:f+(g-f)*(s-a)/(b-a)}return N-1},placeOf=i=>(PC[i*2][0]+PC[i*2+1][0])/2;
let VH=1;const yol=$('#yol'),size=()=>{const v=innerHeight;if(Math.abs(v-VH)>140||VH==1){const s=VH==1?0:scrollY/VH;VH=v;yol.style.height=(PC.H+1)*VH+'px';if(s>0)scrollTo(0,s*VH)}};
/* words */
const met=$('#metn'),SEC=[[-1,16,()=>`<h2>${t('bas')}</h2><p class="q"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v16M6 14l6 6 6-6"/></svg>${t('asagi')}</p>`],
 [103,122.5,()=>`<h2>${t('g1')}</h2><p>${t('g2')}</p>`],[244,280,()=>`<h2>${t('m1')}</h2><p>${t(FREE?'m2':'m3')}</p>${FREE?`<button type="button" class="l" data-go="m-1-1020">${t('mb')}</button>`:''}`],
 [346,999,()=>`<h2>${t('s1')}</h2><p>${t('s2')}</p><button type="button" class="l" id="yeni">${t('sb')}</button>`]];
SEC.forEach(()=>met.append(document.createElement('section')));
/* floors: height of the eye on the way up -> number */
const MF=f=>{const x=cl(f-110,0,MERTEBE.length-1.001),i=Math.floor(x);return MERTEBE[i]+(MERTEBE[i+1]-MERTEBE[i])*(x-i)},on=$('#on'),tek=$('#tek'),lift=$('#lift');on.innerHTML='<b>0</b><b>1</b>';tek.innerHTML=[0,1,2,3,4,5,6,7,8,9,0].map(d=>`<b>${d}</b>`).join('');
function num(f){const v=MF(f),k=Math.floor(v),r=sm(.6,1,v-k),d=k+r;lift.classList.toggle('iki',v>9.7);tek.style.transform=`translateY(calc(var(--h)*${-d}))`;on.style.transform=`translateY(calc(var(--h)*${v>9.7?-1:0}))`;lift.classList.toggle('var',f>124&&f<204)}
/* names in the picture */
const nis=$('#nisan');let NE=[];function names(){nis.innerHTML='';NE=NISAN[set].map(q=>{const e=document.createElement('div'),s=document.createElement('span'),a=W.ad[q.t];s.textContent=Array.isArray(a)?a[L]:a;e.append(s);nis.append(e);return{e,s:q.s}})}
function place(f){const r=$('#sehne').getBoundingClientRect(),A=set=='p'?648/1404:1440/810,w=Math.max(r.width,r.height*A),h=w/A;for(const{e,s}of NE){let on=0;for(const[a,v]of s)if(f>=a&&f<=a+v.length-1){const i=Math.floor(f),p=v[i-a],q=v[Math.min(v.length-1,i-a+1)],m=f-i,x=(p[0]+(q[0]-p[0])*m-.5)*w+r.width/2,y=(p[1]+(q[1]-p[1])*m-.5)*h+r.height/2;if(x>70&&x<r.width-70&&y>120&&y<r.height*.72){on=1;e.style.transform=`translate(${x}px,${y}px)`}}e.classList.toggle('var',!!on)}}
/* four places to jump to */
const nq=$('#noqte');function dots(){nq.innerHTML=W.n[L].map((n,i)=>`<button type="button" data-i="${i}"><span>${n}</span></button>`).join('')}
let auto=0;function ride(y){cancelAnimationFrame(auto);const a=scrollY,d=y-a,T=calm?0:cl(Math.abs(d)/VH*1100,500,7000),t0=performance.now();if(!T)return scrollTo(0,y);const go=q=>{const k=cl((q-t0)/T,0,1);scrollTo(0,a+d*(k<.5?2*k*k:1-(1-k)*(1-k)*2));if(k<1)auto=requestAnimationFrame(go)};auto=requestAnimationFrame(go)}
for(const k of['wheel','touchstart','keydown'])addEventListener(k,()=>cancelAnimationFrame(auto),{passive:true});
nq.onclick=e=>{const b=e.target.closest('button');if(b)ride(placeOf(+b.dataset.i)*VH)};
met.onclick=e=>{if(e.target.closest('#yeni'))ride(0)};document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){e.preventDefault();go(b.dataset.go)}});addEventListener('keydown',e=>{if(e.key=='Escape')go('bagla')});
/* sharp pictures for the four places */
const iti=$('#iti');let IT=[];function sharp(){iti.innerHTML='';IT=DUR.map(([f],i)=>{const g=new Image();g.alt='';g.decoding='async';g.dataset.s=`k/${set}-${f}.webp`;iti.append(g);return g})}
const need=i=>{const g=IT[i];if(g&&!g.src)g.src=g.dataset.s};
/* the film */
const cv=$('#kadr'),cx=cv.getContext('2d',{alpha:false});let kino=null,shown=-1,film=0;
function draw(){if(!kino||!kino.n)return;const b=kino.best();if(b<0||b==shown)return;if(cv.width!=kino.w){cv.width=kino.w;cv.height=kino.h}cx.drawImage(kino.keep.get(b),0,0);shown=kino.last=b;if(!film){film=1;cv.classList.add('var')}}
function still(){film=0;kino=null;cv.classList.remove('var');iti.classList.add('yavas');$('#yuk').classList.add('bit');IT.forEach((g,i)=>need(i))}
function open(){kino?.D?.state=='configured'&&kino.D.close();film=0;shown=-1;kino=null;if(calm||saver||!Kino.ok())return still();const k=kino=new Kino(`k/${set}.mp4`,{max:matchMedia('(pointer:coarse)').matches?26:40,on:i=>{if(i<0&&kino==k)still()},prog:p=>{$('#yuk').style.transform=`scaleX(${p})`;if(p>=1)$('#yuk').classList.add('bit')}});k.load().catch(e=>{console.warn(e);if(kino==k)still()})}
/* every screen refresh */
let f=0,lastT=0,rest=0;function tick(now){requestAnimationFrame(tick);const dt=Math.min(.05,(now-lastT)/1000);lastT=now;const to=frameAt(cl(scrollY/VH,0,PC.H));f+=(to-f)*(calm?1:1-Math.exp(-dt*9));if(Math.abs(to-f)<.04)f=to;
 if(kino?.n){kino.seek(Math.round(f));draw()}
 let on=-1;DUR.forEach(([q],i)=>{if(Math.abs(q-f)<40)need(i);if(film?Math.abs(q-f)<.3&&(!i||shown==q||shown<0):0)on=i});if(!film){let z=1e9;DUR.forEach(([q],i)=>{const d=Math.abs(q-f);if(d<z){z=d;on=i}})}
 IT.forEach((g,i)=>g.classList.toggle('var',i==on&&g.complete&&g.naturalWidth>0));
 SEC.forEach(([a,b],i)=>met.children[i].classList.toggle('var',f>=a&&f<=b));num(f);place(f);$('#dz').classList.toggle('var',f>202&&f<297);let c=0;DUR.forEach(([q],i)=>{if(f>=q-24)c=i});if(c!=rest||!nq.dataset.k){rest=c;nq.dataset.k=1;[...nq.children].forEach((b,i)=>b.setAttribute('aria-current',i==c))}}
function lang(l){L=l;document.documentElement.lang=['az','ru','en'][l];document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));SEC.forEach((s,i)=>met.children[i].innerHTML=s[2]());dots();delete nq.dataset.k;names()}
ph.addEventListener('change',()=>{set=ph.matches?'p':'w';sharp();names();open()});addEventListener('resize',size);
size();lang(L);sharp();need(0);open();requestAnimationFrame(tick);
}
