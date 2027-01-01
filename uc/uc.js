/* üç binanın ətrafında dönmə: hazır kadrlar barmaqla və ya siçanla çevrilir. Birinci şəkil HTML-dədir, kadrlar gəlməsə belə qalır.
   Bölmə yaxınlaşmayınca heç nə yüklənmir; bölmə görünəndə 9 kadr, qalanı yalnız adam çevirəndə gəlir. Adi şəkil kimi yüklənir (iPhone). */
{const N=61,$i=id=>document.getElementById(id),ev=$i('uc'),don=$i('uc-d'),lov=$i('uc-l'),im=$i('uc-k'),V='?v=20270101u',
T={az:['Sağa və ya sola çəkin','Üç binanın ətrafında dönmə','Görüntü layihənin 3D modelindən çəkilib. Ətrafdakı binaların fasadı, bitkilər, maşınlar və səma təsəvvür üçündür.'],ru:['Проведите вправо или влево','Поворот вокруг трёх корпусов','Изображение создано по 3D-модели проекта. Фасады соседних зданий, растения, машины и небо показаны для наглядности.'],en:['Swipe left or right','Turn around the three buildings','Rendered from the project’s 3D model. The façades of neighbouring buildings, plants, cars and the sky are for illustration.']};
const yaz=()=>{const t=T[document.documentElement.lang]||T.az;$i('uc-y').textContent=t[0];don.setAttribute('aria-label',t[1]);im.alt=t[1];$i('uc-q').textContent=t[2]};yaz();new MutationObserver(yaz).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
let cx=null;try{cx=lov.getContext('2d',{alpha:false})}catch{}
const mq=q=>window.matchMedia?matchMedia(q):{matches:false},dik=mq('(max-aspect-ratio:1/1)'),sakit=mq('(prefers-reduced-motion:reduce)').matches;
let ILK,qov,K=[],hal=[],nov=0,yol=0,hedef,indi,suret=0,son_k=-1,sehv=[],say=0,tut=false,isl=false,tox=false,basladi=false,evv=0;
const hedd=v=>Math.max(0,Math.min(N-1,v));
/* çevirəndə əvvəl hər dördüncü, sonra aralar: dönmə tez işləyir, get-gedə rəvanlaşır */
function novbeti(){if(!tox){for(let d=0;d<=4;d++)for(const i of[ILK+d,ILK-d])if(i>=0&&i<N&&!hal[i])return i;return -1}const g=Math.round(hedef);for(const a of[4,2,1]){let e=-1;for(let i=0;i<N;i++)if(!hal[i]&&(i-ILK)%a==0&&(e<0||Math.abs(i-g)<Math.abs(e-g)))e=i;if(e>=0)return e}return -1}
function yukle(){if(!cx||!basladi)return;while(yol<3){const i=novbeti();if(i<0)return;hal[i]=1;yol++;const m=new Image(),v=nov;m.decoding='async';
 const bit=ok=>{if(v!=nov)return;yol--;if(ok){K[i]=m;hal[i]=2;ev.classList.add('doner');ciz()}else{hal[i]=3;sehv[i]=(sehv[i]||0)+1;if(sehv[i]<3)setTimeout(()=>{if(v==nov){hal[i]=0;yukle()}},2500)}yukle()};
 m.onload=()=>{if(m.decode)m.decode().then(()=>bit(1),()=>bit(m.naturalWidth>0));else bit(1)};m.onerror=()=>bit(0);m.src=qov+String(i).padStart(2,'0')+'.webp'+V}}
function sifirla(){nov++;yol=0;K=[];hal=[];sehv=[];son_k=-1;don.classList.remove('hazir');ILK=dik.matches?16:35;hedef=indi=ILK;suret=0;qov='uc/'+(dik.matches?'p/':'w/');ciz();yukle()}
function gozle(){if(tox||sakit)return;if(![1,2,3,4].every(d=>K[ILK+d])){if(++say<60)setTimeout(gozle,400);return}const r=don.getBoundingClientRect();if(document.hidden||r.bottom<innerHeight*.3||r.top>innerHeight*.6){if(++say<400)setTimeout(gozle,400);return}
 hedef=ILK+4;oyat();setTimeout(()=>{if(!tox&&!tut){hedef=ILK;oyat()}},950)}
function ciz(){const m=Math.round(indi);let i=-1;for(let d=0;d<N&&i<0;d++)i=K[m-d]?m-d:K[m+d]?m+d:-1;
 if(i>=0&&i!=son_k&&cx&&(tox||isl)){const s=K[i];try{if(lov.width!=s.naturalWidth){lov.width=s.naturalWidth;lov.height=s.naturalHeight}cx.drawImage(s,0,0);son_k=i;don.classList.add('hazir')}catch{}}
 ev.style.setProperty('--yer',(indi/(N-1)*100).toFixed(2)+'%')}
function addim(t){const dt=Math.min(48,t-evv||16)/16.7;evv=t;if(!tut){hedef=hedd(hedef+suret*dt);suret*=Math.pow(.91,dt);if(hedef<=0||hedef>=N-1)suret=0}
 indi+=(hedef-indi)*(1-Math.pow(sakit?.2:.8,dt));if(Math.abs(hedef-indi)<.004&&Math.abs(suret)<.004&&!tut){indi=hedef;suret=0;isl=false;son_k=-1;isl=true;ciz();isl=false;don.setAttribute('aria-valuenow',Math.round(indi))}else{ciz();const m=Math.round(indi),y=Math.sign(hedef-indi)||1;for(let d=1;d<=3;d++){const s=K[m+y*d];if(s&&s.decode)s.decode().catch(()=>{})}requestAnimationFrame(addim)}}
function oyat(){if(!isl){isl=true;evv=performance.now();requestAnimationFrame(addim)}}
function toxun(){if(tox)return;tox=true;ev.classList.add('toxundu');basladi=true;yukle()}
let x0=0,h0=0,son=0,sonT=0;const px=()=>Math.max(4,don.clientWidth/52);   /* sağa çəkəndə binalar da sağa gedir */
don.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'&&e.button||tut)return;tut=e.pointerId+1;x0=son=e.clientX;sonT=e.timeStamp;h0=hedef=indi;suret=0;don.classList.add('tut')});
don.addEventListener('pointermove',e=>{if(tut!==e.pointerId+1)return;const k=px(),dt=Math.max(1,e.timeStamp-sonT);if(!tox&&Math.abs(e.clientX-x0)<=6)return;toxun();try{don.setPointerCapture(e.pointerId)}catch{}
 hedef=hedd(h0+(e.clientX-x0)/k);suret=suret*.6+(e.clientX-son)/k/dt*16.7*.4;son=e.clientX;sonT=e.timeStamp;oyat()});
const burax=e=>{if(tut!==e.pointerId+1)return;tut=false;don.classList.remove('tut');if(e.type=='pointercancel'||e.timeStamp-sonT>90||sakit)suret=0;suret=Math.max(-1.1,Math.min(1.1,suret));if(tox)oyat()};
for(const n of['pointerup','pointercancel'])addEventListener(n,burax);
don.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();toxun();hedef=hedd(hedef-e.deltaX/26);suret=0;oyat()},{passive:false});
don.addEventListener('keydown',e=>{const d={ArrowRight:2,ArrowLeft:-2,Home:-N,End:N}[e.key];if(!d)return;e.preventDefault();toxun();suret=0;hedef=hedd(hedef+d);oyat()});
don.addEventListener('dragstart',e=>e.preventDefault());
if(dik.addEventListener)dik.addEventListener('change',sifirla);else if(dik.addListener)dik.addListener(sifirla);
sifirla();
if(window.IntersectionObserver){const o=new IntersectionObserver(q=>{if(q.some(x=>x.isIntersecting)){o.disconnect();basladi=true;yukle();gozle()}},{threshold:.15});o.observe(don)}else{basladi=true;yukle()}
}
