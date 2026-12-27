'use strict';/* Telegram bildirişləri: hansı mərtəbəyə, mənzilə baxıldı, WhatsApp və ya zəng basıldı.
   Ad, telefon və digər şəxsi məlumat toplanmır. #notrack ilə işarələnmiş cihazlar və satış səhifəsi sayılmır. */
{const URL_='https://riviera-tg.nurlan-karimov888.workers.dev',ls={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}}};
if(/#notrack\b/.test(location.hash))ls.set('riv_notrack','1');if(/#track\b/.test(location.hash))ls.set('riv_notrack',null);
if(!ls.get('riv_notrack')&&!navigator.webdriver&&/(^|\.)rivieraresidence\.az$/.test(location.hostname)){
 const t0=Date.now(),mob=matchMedia('(pointer:coarse)').matches||innerWidth<760,back=!!ls.get('riv_seen');ls.set('riv_seen','1');
 let ref='';try{ref=new URLSearchParams(location.search).get('utm_source')||'';if(!ref&&document.referrer){const h=new URL(document.referrer).hostname.replace(/^www\./,'');if(!/rivieraresidence\.az|rivieraclub\.github\.io/.test(h))ref=h}}catch{}
 const floors=[],units=[],acts=[];let calc=false,sent=false,now='';
 const S={1:'-ci',2:'-ci',3:'-cü',4:'-cü',5:'-ci',6:'-cı',7:'-ci',8:'-ci',9:'-cu',10:'-cu',11:'-ci',12:'-ci'},add=(a,v)=>{if(v&&!a.includes(v)&&a.length<20)a.push(v)};
 const post=(o,b)=>{o.mob=mob;o.l=(document.documentElement.lang||'az').slice(0,2);const j=JSON.stringify(o);try{if(b&&navigator.sendBeacon){navigator.sendBeacon(URL_,new Blob([j],{type:'text/plain'}));return}fetch(URL_,{method:'POST',body:j,keepalive:true,headers:{'Content-Type':'text/plain'}}).catch(()=>{})}catch{}};
 const act=k=>{add(acts,k);if(k=='wa'||k=='call'||k=='pdf')post({t:'act',a:k,u:now})};
 window.__iz={mert(b,f){add(floors,`Riviera ${b} · ${f}${S[f]}`)},menz(b,f,u){now=b?`Riviera ${b} · ${f}${S[f]} mərtəbə · №${u}`:'';if(b)add(units,`Riviera ${b} · ${f}${S[f]} mərt. · №${u}`)},pdf(){act('pdf')}};
 document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const h=a.getAttribute('href')||'';if(/wa\.me/.test(h))act('wa');else if(/^tel:/.test(h))act('call');else if(/instagram\.com/.test(h))act('ig')},true);
 if(window.IntersectionObserver){let tm=0;const o=new IntersectionObserver(q=>{clearTimeout(tm);if(q.some(z=>z.isIntersecting))tm=setTimeout(()=>{calc=true},2500)},{threshold:.35}),bax=()=>{o.disconnect();const p=document.getElementById('odenis');if(p)o.observe(p)};new MutationObserver(bax).observe(document.getElementById('ic-sehife'),{childList:true});bax()}
 const visit=()=>{if(sent)return;const sec=Math.round((Date.now()-t0)/1000);if(sec<5)return;sent=true;post({t:'visit',sec,ref,back,floors,units,calc,acts},true)};
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='hidden')visit()});addEventListener('pagehide',visit)}}
