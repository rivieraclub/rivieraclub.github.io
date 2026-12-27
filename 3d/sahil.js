// Pictures of our own making for the shore and the pool: sand, foam, stone; and the sea's waves, worked out here.
import * as T from './three.module.js';
const pic=async f=>{const r=await fetch(f);if(!r.ok)throw new Error(f);const img=await createImageBitmap(await r.blob()),c=document.createElement('canvas');c.width=img.width;c.height=img.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0);const d=g.getImageData(0,0,c.width,c.height).data;c.width=c.height=1;return{d,w:img.width,h:img.height}};
/* grey pictures stacked in one file -> the channels of one texture */
const stack=(p,n)=>{const w=p.w,h=p.h/n,o=new Uint8Array(w*h*4);for(let k=0;k<4;k++)for(let i=0,s=k*w*h*4;i<w*h;i++)o[i*4+k]=k<n?p.d[s+i*4]:255;return{o,w,h}};
const tex=({o,w,h},an=8,cl=0)=>{const t=new T.DataTexture(o,w,h);t.wrapS=T.RepeatWrapping;t.wrapT=cl?T.ClampToEdgeWrapping:T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=an;t.needsUpdate=true;return t};
export async function sahilPx(){const[b,c,d]=await Promise.all(['qum','kopuk','das'].map(n=>pic(n+'.webp?v=2802')));return{qum:stack(b,3),kop:stack(c,2),das:stack(d,1)}}
export const sahilT=(p,mobile)=>({qum:tex(p.qum,mobile?4:8),kop:tex(p.kop,mobile?4:8),das:tex(p.das,mobile?4:8)});
/* a patch of wind sea that repeats without a seam: slope in x and z, height. The crests are drawn together, the troughs are wide */
export function dalga(n=512,seed=5){let s=seed;const rnd=()=>{s=(s*1664525+1013904223)>>>0;return(s+.5)/4294967296},gs=()=>Math.sqrt(-2*Math.log(rnd()))*Math.cos(6.28318*rnd());
 const fft=(re,im)=>{const L=Math.log2(n),rv=new Uint16Array(n);for(let i=0;i<n;i++){let r=0;for(let b=0;b<L;b++)if(i>>b&1)r|=1<<(L-1-b);rv[i]=r}const C=new Float32Array(n/2),S=new Float32Array(n/2);for(let i=0;i<n/2;i++){C[i]=Math.cos(2*Math.PI*i/n);S[i]=Math.sin(2*Math.PI*i/n)}
  const a=new Float32Array(n),b=new Float32Array(n);const line=(o,st)=>{for(let i=0;i<n;i++){a[rv[i]]=re[o+i*st];b[rv[i]]=im[o+i*st]}for(let m=2;m<=n;m<<=1){const h=m>>1,q=n/m;for(let i=0;i<n;i+=m)for(let k=0;k<h;k++){const c=C[k*q],e=S[k*q],x=a[i+k+h]*c-b[i+k+h]*e,y=a[i+k+h]*e+b[i+k+h]*c;a[i+k+h]=a[i+k]-x;b[i+k+h]=b[i+k]-y;a[i+k]+=x;b[i+k]+=y}}for(let i=0;i<n;i++){re[o+i*st]=a[i];im[o+i*st]=b[i]}};for(let j=0;j<n;j++)line(j*n,1);for(let i=0;i<n;i++)line(i,n)};
 const H=[0,1,2,3].map(()=>new Float32Array(n*n)),kp=5;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=i<n/2?i:i-n,y=j<n/2?j:j-n,k=Math.hypot(x,y);if(k<2||k>n*.36)continue;const dr=(x*.30+y*.954)/k,sp=Math.exp(-1.1*Math.pow(kp/k,2))*Math.pow(k,-1.88)*(.14+.86*Math.pow(Math.abs(dr),2.2)),a=gs()*sp,b=gs()*sp,q=j*n+i;
  /* two pictures in one go: height + i * shift in x ; shift in z */H[0][q]=a+(x/k)*a;H[1][q]=b+(x/k)*b;/* i*i(k/|k|)h = -k/|k| h, sign does not matter for noise */H[2][q]=-(y/k)*b;H[3][q]=(y/k)*a}
 fft(H[0],H[1]);fft(H[2],H[3]);
 const h0=H[0],dx=H[1],dz=H[2];let v=0;for(let i=0;i<n*n;i++)v+=h0[i]*h0[i];v=Math.sqrt(v/n/n);let vd=0;for(let i=0;i<n*n;i++)vd+=dx[i]*dx[i];vd=Math.sqrt(vd/n/n)||1;
 /* draw the crests together: look the height up a little aside */const h=new Float32Array(n*n),A=2.6;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const q=j*n+i;let x=i-dx[q]/vd*A,y=j-dz[q]/vd*A;x=(x+n*2)%n;y=(y+n*2)%n;const X=x|0,Y=y|0,f=x-X,g=y-Y,X1=(X+1)%n,Y1=(Y+1)%n;const a=(h0[Y*n+X]*(1-f)+h0[Y*n+X1]*f)*(1-g)+(h0[Y1*n+X]*(1-f)+h0[Y1*n+X1]*f)*g;h[q]=a/v;h[q]+=.16*Math.max(0,h[q])**2}
 const o=new Uint8Array(n*n*4);let sv=0;const sx=new Float32Array(n*n),sz=new Float32Array(n*n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const q=j*n+i;sx[q]=h[j*n+(i+1)%n]-h[j*n+(i+n-1)%n];sz[q]=h[(j+1)%n*n+i]-h[(j+n-1)%n*n+i];sv+=sx[q]*sx[q]+sz[q]*sz[q]}sv=Math.sqrt(sv/2/n/n);
 for(let q=0;q<n*n;q++){o[q*4]=Math.max(0,Math.min(255,127.5+sx[q]/sv*36));o[q*4+1]=Math.max(0,Math.min(255,127.5+sz[q]/sv*36));o[q*4+2]=Math.max(0,Math.min(255,110+h[q]*34));o[q*4+3]=255}
 return tex({o,w:n,h:n},8)}
