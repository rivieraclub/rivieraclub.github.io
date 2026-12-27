/* A film shown one frame at a time, in either direction. The mp4 is read as it arrives, its frames are found by the
   file's own tables and given to the browser's decoder; the last few shown frames are kept for going back. */
class Kino{
 constructor(url,opt={}){Object.assign(this,{url,ready:0,n:0,have:0,buf:null,want:0,keep:new Map(),free:[],max:opt.max||30,on:opt.on||(()=>{}),prog:opt.prog||(()=>{}),next:-1,dead:0,last:0,wait:new Set()})}
 static ok(){return 'VideoDecoder' in window&&'EncodedVideoChunk' in window}
 async load(){const r=await fetch(this.url);if(!r.ok)throw Error('film '+r.status);
  if(!r.body||!r.body.getReader){this.buf=new Uint8Array(await r.arrayBuffer());this.have=this.buf.length;await this.open();return}
  const rd=r.body.getReader();let cap=+r.headers.get('content-length')||4e6;this.buf=new Uint8Array(cap);
  for(;;){const{done,value}=await rd.read();if(done)break;if(this.have+value.length>this.buf.length){const b=new Uint8Array(Math.max(this.buf.length*2,this.have+value.length));b.set(this.buf.subarray(0,this.have));this.buf=b}
   this.buf.set(value,this.have);this.have+=value.length;if(!this.n)await this.open();this.prog(this.n?Math.min(1,this.have/this.end):0);this.pump()}
  if(!this.n)throw Error('film tables');this.prog(1);this.pump()}
 /* the tables: where each frame lies, how long it is, which ones stand on their own */
 async open(){const b=this.buf,v=new DataView(b.buffer,b.byteOffset,this.have),u=p=>v.getUint32(p),nm=p=>String.fromCharCode(b[p+4],b[p+5],b[p+6],b[p+7]);
  let p=0,mv=0;while(p+8<=this.have){const s=u(p);if(nm(p)=='moov'){if(p+s>this.have)return;mv=[p+8,p+s];break}if(s<8)throw Error('film');p+=s}if(!mv)return;
  const T={};const go=(a,e)=>{while(a+8<=e){const s=u(a),k=nm(a);if(s<8)break;if(/^(trak|mdia|minf|stbl)$/.test(k))go(a+8,a+s);else T[k]=[a+8,a+s];a+=s}};go(...mv);
  const N=u(T.stsz[0]+8),fix=u(T.stsz[0]+4),size=i=>fix||u(T.stsz[0]+12+i*4),co=T.stco||T.co64,big=!T.stco,C=u(co[0]+4),off=i=>big?u(co[0]+8+i*8)*2**32+u(co[0]+12+i*8):u(co[0]+8+i*4),sc=u(T.stsc[0]+4);
  const S=[];let i=0;for(let c=0,q=0;c<C;c++){while(q+1<sc&&u(T.stsc[0]+8+(q+1)*12)<=c+1)q++;let o=off(c);for(let k=u(T.stsc[0]+12+q*12);k--&&i<N;i++){S.push([o,size(i)]);o+=size(i)}}
  const K=new Uint8Array(N);if(T.stss)for(let k=0,m=u(T.stss[0]+4);k<m;k++)K[u(T.stss[0]+8+k*4)-1]=1;else K.fill(1);
  const e=T.stsd[0]+8,w=v.getUint16(e+32),h=v.getUint16(e+34);let a=e+86,d=null;while(a+8<T.stsd[1]){if(/avcC|vpcC/.test(nm(a))){d=[nm(a),b.slice(a+8,a+u(a))];break}a+=u(a)}
  const x=q=>q.toString(16).padStart(2,'0'),cfg=d[0]=='avcC'?{codec:'avc1.'+x(d[1][1])+x(d[1][2])+x(d[1][3]),description:d[1]}:{codec:'vp09.00.40.08'};
  this.cfg={...cfg,codedWidth:w,codedHeight:h,optimizeForLatency:true};this.w=w;this.h=h;
  let q={supported:false};try{q=await VideoDecoder.isConfigSupported(this.cfg)}catch(_){}if(!q.supported)throw Error('codec '+cfg.codec);
  this.S=S;this.K=K;this.end=S[N-1][0]+S[N-1][1];this.n=N;this.start()}
 start(){this.D?.state!='closed'&&this.D?.close?.();this.D=new VideoDecoder({output:f=>this.got(f),error:e=>{if(++this.dead<4){this.next=-1;this.start();this.pump()}else this.on(-1)}});this.D.configure(this.cfg);this.next=-1;this.wait.clear()}
 got(f){const i=Math.round(f.timestamp/1e4);this.wait.delete(i);let c=this.keep.get(i);if(!c){c=this.free.pop();if(!c&&this.keep.size>=this.max){let far=-1,z=-1;for(const k of this.keep.keys()){const d=Math.abs(k-this.want);if(d>z&&k!=this.last){z=d;far=k}}if(Math.abs(i-this.want)>=z){f.close();return}c=this.keep.get(far);this.keep.delete(far)}
   if(!c){c=document.createElement('canvas');c.width=this.w;c.height=this.h;c.x=c.getContext('2d',{alpha:false})}}
  c.x.drawImage(f,0,0,this.w,this.h);f.close();this.keep.set(i,c);this.dead=0;this.on(i)}
 key(i){while(i>0&&!this.K[i])i--;return i}
 in(i){const s=this.S[i];return s[0]+s[1]<=this.have}
 /* the asked frame, or the nearest one at hand */
 best(){let r=-1,z=1e9;for(const k of this.keep.keys()){const d=Math.abs(k-this.want);if(d<z){z=d;r=k}}return r}
 seek(i){i=Math.max(0,Math.min(this.n-1,i));if(i!=this.want){this.dir=i>this.want?1:-1;this.want=i}this.pump()}
 pump(){if(!this.n||!this.D||this.D.state!='configured')return;const w=this.want,D=this.D;
  /* what is still missing around the asked frame: itself first, then what comes next in the direction of travel */
  let t=-1;if(!this.keep.has(w))t=w;else for(let k=1;k<9;k++){const j=w+k*(this.dir||1);if(j<0||j>=this.n)break;if(!this.keep.has(j)){t=j;break}}
  if(t<0||!this.in(t))return;const k=this.key(t);
  if(this.wait.has(t))return;               /* on its way */
  if(this.next<k||this.next>t){if(this.wait.size>8){D.reset();D.configure(this.cfg);this.wait.clear()}this.next=k}
  const e=Math.min(this.n-1,this.dir<0?t:t+3);while(this.next<=e&&this.in(this.next)&&D.decodeQueueSize<24){const i=this.next++,s=this.S[i];D.decode(new EncodedVideoChunk({type:this.K[i]?'key':'delta',timestamp:i*1e4,data:this.buf.subarray(s[0],s[0]+s[1])}));this.wait.add(i)}
  /* some decoders sit on the last frames until told that no more come */
  clearTimeout(this.tm);this.tm=setTimeout(()=>{if(!this.keep.has(this.want)&&D.state=='configured'&&this.in(this.want)){this.next=-1;D.flush().then(()=>{this.wait.clear();if(!this.keep.has(this.want))this.pump()}).catch(()=>{})}},140)}
}
