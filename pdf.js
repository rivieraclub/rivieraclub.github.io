'use strict';/* seçilmiş mənzillərin PDF-i: hər mənzilə bir səhifə */
{const js=()=>window.jspdf?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';s.onload=ok;s.onerror=no;document.head.append(s)});
const sekil=s=>new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=s});
window.pdfVereq=async function(x,{PLAN,ROOMS,PL,t,W,nf}){const w=1240,h=1754,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),yz=(s,a,b,f,r='#18222e',al='left')=>{g.font=f;g.fillStyle=r;g.textAlign=al;g.fillText(s,a,b)},B='600 %px "Cormorant Garamond",Georgia,serif',M='%w %px Mulish,"Segoe UI",sans-serif',bf=n=>B.replace('%',n),mf=(n,q=400)=>M.replace('%w',q).replace('%',n);
 g.fillStyle='#f8f4ec';g.fillRect(0,0,w,h);g.fillStyle='#18222e';g.fillRect(0,0,w,150);yz('RIVIERA',80,98,bf(58),'#fff');yz(t(W.yer),w-80,94,mf(26,600),'#e8dcc4','right');
 yz(t(W.mzl)+' '+x[1],80,262,bf(80));yz('Riviera '+x[0]+', '+t(W.mert)(x[2]),80,312,mf(28),'#5f6368');
 /* mənzilin planı, digər mənzillərsiz; dəniz saytdakı kimi sağda */
 const F=PLAN.B[x[0]].find(q=>q.f==x[2]),u=F.units.find(q=>q.u==x[1]),n=F.img||'plan-'+x[2]+'.webp',im=await sekil('hd/'+n)||await sekil(PL+n);g.fillStyle='#101b21';g.fillRect(80,350,w-160,680);
 if(im&&u){const I=F.W?[0,0,F.W,F.H]:F.vb,sx=im.naturalWidth/I[2],sy=im.naturalHeight/I[3],P=u.polys.map(p=>p.map(q=>[(q[0]-I[0])*sx,(q[1]-I[1])*sy])),X=P.flat().map(q=>q[0]),Y=P.flat().map(q=>q[1]),a=Math.min(...X),b=Math.min(...Y),W_=Math.max(...X)-a,H_=Math.max(...Y)-b,k=Math.min((w-240)/W_,600/H_);
  g.save();g.translate(w/2,690);g.rotate(Math.PI);g.scale(k,k);g.translate(-a-W_/2,-b-H_/2);g.beginPath();for(const p of P){p.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.closePath()}g.save();g.clip();g.drawImage(im,0,0);g.restore();g.lineWidth=4/k;g.strokeStyle='#d6b26a';g.stroke();g.restore()}
 const cd=t(W.cd),S=[[cd[0],nf(x[4])+' m²'],[cd[1],nf(x[5])+' m²'],[cd[2],''+x[3]],[cd[3],x[2]+' / 12'],x[7]?[cd[4],t(W.vl[x[7]])]:0,[cd[5],t(W.odn)],[cd[6],t(W.teh)]].filter(Boolean);let y=1085;
 for(const[a,b]of S){yz(a,80,y,mf(26),'#5f6368');yz(b,430,y,mf(27,700));g.fillStyle='#ddd3c1';g.fillRect(80,y+20,w-160,2);y+=62}
 const satir=(s,f,r)=>{g.font=f;let l='';for(const q of s.split(' ')){if(g.measureText(l+' '+q).width>w-160&&l){yz(l,80,y,f,r);y+=36;l=q}else l=l?l+' '+q:q}yz(l,80,y,f,r);y+=36};y+=6;satir(t(W.girq),mf(24),'#18222e');satir(t(W.pdfq),mf(24),'#5f6368');
 g.fillStyle='#18222e';g.fillRect(0,h-90,w,90);yz('*0747',80,h-34,mf(28,700),'#fff');yz('WhatsApp +994 50 800 07 47',w/2,h-34,mf(26,600),'#fff','center');yz('rivieraresidence.az',w-80,h-34,mf(26,600),'#fff','right');return c};
window.pdfTeklif=async function(A,o){await Promise.all([js(),document.fonts?document.fonts.ready:0]);const d=new window.jspdf.jsPDF({unit:'px',format:[1240,1754],hotfixes:['px_scaling']});
 for(let i=0;i<A.length;i++){if(i)d.addPage([1240,1754]);const c=await window.pdfVereq(A[i],o);d.addImage(c.toDataURL('image/jpeg',.9),'JPEG',0,0,1240,1754)}
 const n='Riviera-'+A.map(x=>x[1]).join('-')+'.pdf',b=d.output('blob'),f=new File([b],n,{type:'application/pdf'});
 if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'Riviera'});return}catch(e){if(e&&e.name=='AbortError')return}}
 const l=document.createElement('a');l.href=URL.createObjectURL(b);l.download=n;document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(l.href),6000)}}
