// Kartan: ritar gator, å och dimma på en canvas. Platser, folk och lyktor är vanliga element ovanpå.
window.skapaKarta=function({klick,plats,person,lykta}){
  const G=window.GEO,W=()=>el.clientWidth||360,H=()=>el.clientHeight||600;
  const tillM=(lat,lon)=>[(lon-G.lo)*G.kx,(G.la-lat)*G.ky],tillG=(x,y)=>[G.la-y/G.ky,G.lo+x/G.kx];
  const el=document.createElement('div');el.className='karta';el.tabIndex=0;el.setAttribute('role','application');el.setAttribute('aria-label','Karta över Uppsala. Dra för att flytta, nyp eller plus och minus för att zooma.');
  const c=document.createElement('canvas'),d=document.createElement('canvas'),lager=document.createElement('div');lager.className='lager';el.append(c,d,lager);
  // avkoda linjerna och lägg dem i rutor
  const b=atob(G.v);let i=0;const vi=()=>{let r=0,s=0,x;do{x=b.charCodeAt(i++);r|=(x&127)<<s;s+=7}while(x>127);return(r>>>1)^-(r&1)};
  const R=700,rutor=new Map();while(i<b.length){const n=vi(),p=new Float32Array(n*2);let x=0,y=0,L=0,a=1e9,o=1e9,e=-1e9,f=-1e9;for(let k=0;k<n;k++){const u=vi(),v=vi();x+=u;y+=v;if(k)L+=Math.hypot(u,v);p[k*2]=x;p[k*2+1]=y;a=Math.min(a,x);e=Math.max(e,x);o=Math.min(o,y);f=Math.max(f,y)}
    const lang=L>700?2:L>220?1:0;for(let q=Math.floor(a/R);q<=Math.floor(e/R);q++)for(let w=Math.floor(o/R);w<=Math.floor(f/R);w++){const k=q+','+w;let g=rutor.get(k);if(!g)rutor.set(k,g=[[],[],[]]);g[lang].push(p)}}
  const vy={x:0,y:40,s:.32};let spar=[],nyckel=[],jag=null,mark=[],morkt=false,ram=0;
  const px=(x,y)=>[(x-vy.x)*vy.s+W()/2,(y-vy.y)*vy.s+H()/2],mm=(X,Y)=>[(X-W()/2)/vy.s+vy.x,(Y-H()/2)/vy.s+vy.y];
  const F=()=>morkt?{land:'#2B353A',gron:'#33443B',vag:'#5C6B72',kant:'#232C31',an:'#3D5A68',dim:'32,40,44'}:{land:'#EDEAE0',gron:'#CBD6C3',vag:'#FFFFFF',kant:'#CFC8B8',an:'#A9C2CC',dim:'214,222,221'};
  const vaxt=[];for(let k=0;k<90;k++){const r=(n)=>{const v=Math.sin(k*12.9898+n*78.233)*43758.5453;return v-Math.floor(v)};vaxt.push([(r(1)-.5)*13000,(r(2)-.5)*14000+200,300+r(3)*900,r(4)])}
  function rita(){ram=0;const w=W(),hh=H(),D=Math.min(2,devicePixelRatio||1);for(const k of[c,d])if(k.width!==Math.round(w*D)||k.height!==Math.round(hh*D)){k.width=Math.round(w*D);k.height=Math.round(hh*D)}
    const f=F(),g=c.getContext('2d');g.setTransform(D,0,0,D,0,0);g.fillStyle=f.land;g.fillRect(0,0,w,hh);const s=vy.s;g.setTransform(D*s,0,0,D*s,D*(w/2-vy.x*s),D*(hh/2-vy.y*s));
    g.fillStyle=f.gron;for(const[x,y,a,o]of G.g){g.beginPath();g.ellipse(x,y,a,o,0,0,7);g.fill()}
    g.lineJoin=g.lineCap='round';g.strokeStyle=f.an;g.lineWidth=Math.max(26,3/s);g.beginPath();G.a.forEach(([x,y],k)=>{if(!k)return g.moveTo(x,y);const n=G.a[k+1];n?g.quadraticCurveTo(x,y,(x+n[0])/2,(y+n[1])/2):g.lineTo(x,y)});g.stroke();
    const[a,o]=mm(0,0),[e,q]=mm(w,hh),P=[new Path2D,new Path2D,new Path2D],sedd=new Set,min=s<.06?2:s<.16?1:0;
    for(let u=Math.floor(a/R);u<=Math.floor(e/R);u++)for(let v=Math.floor(o/R);v<=Math.floor(q/R);v++){const t=rutor.get(u+','+v);if(t)for(let l=min;l<3;l++)for(const p of t[l]){if(sedd.has(p))continue;sedd.add(p);P[l].moveTo(p[0],p[1]);for(let k=2;k<p.length;k+=2)P[l].lineTo(p[k],p[k+1])}}
    const br=[3.2,5,8];if(s>.45){g.strokeStyle=f.kant;for(let l=0;l<3;l++){g.lineWidth=br[l]+2/s;g.stroke(P[l])}}g.strokeStyle=f.vag;for(let l=min;l<3;l++){g.lineWidth=Math.max(br[l],[.7,1,1.6][l]/s);g.stroke(P[l])}
    // dimman
    const m=d.getContext('2d');m.setTransform(D,0,0,D,0,0);m.globalCompositeOperation='source-over';m.clearRect(0,0,w,hh);m.fillStyle=`rgba(${f.dim},.7)`;m.fillRect(0,0,w,hh);
    for(const[x,y,r,t]of vaxt){const[X,Y]=px(x,y),Q=r*s;if(X<-Q||Y<-Q||X>w+Q||Y>hh+Q)continue;const z=m.createRadialGradient(X,Y,0,X,Y,Q);z.addColorStop(0,morkt?`rgba(52,64,70,${.3+t*.3})`:`rgba(247,249,248,${.35+t*.35})`);z.addColorStop(1,'rgba(240,244,243,0)');m.fillStyle=z;m.fillRect(X-Q,Y-Q,Q*2,Q*2)}
    m.globalCompositeOperation='destination-out';const hal=(x,y,r)=>{const[X,Y]=px(x,y),Q=Math.max(r*s,7);if(X<-Q||Y<-Q||X>w+Q||Y>hh+Q)return;const z=m.createRadialGradient(X,Y,Q*.35,X,Y,Q);z.addColorStop(0,'rgba(0,0,0,1)');z.addColorStop(1,'rgba(0,0,0,0)');m.fillStyle=z;m.beginPath();m.arc(X,Y,Q,0,7);m.fill()};
    for(const p of nyckel)hal(p[0],p[1],p[2]);for(const p of spar)hal(p[0],p[1],95);if(jag)hal(jag.x,jag.y,130);
    if(jag){const[X,Y]=px(jag.x,jag.y);g.setTransform(D,0,0,D,0,0);if(jag.a){g.fillStyle='rgba(185,130,58,.16)';g.beginPath();g.arc(X,Y,Math.max(0,jag.a*s),0,7);g.fill()}}
    placera()}
  const bes=()=>{if(!ram)ram=requestAnimationFrame(rita)};
  function placera(){const w=W(),hh=H(),s=vy.s,k=Math.max(.62,Math.min(1.25,.62+(s-.12)*.9));for(const m of mark){const[X,Y]=px(m.x,m.y),syn=(m.min||0)<=s&&X>-90&&Y>-60&&X<w+90&&Y<hh+110;m.el.hidden=!syn;if(syn)m.el.style.transform=`translate(${X.toFixed(1)}px,${Y.toFixed(1)}px) scale(${(m.fast?1:k).toFixed(3)})`;m.el.classList.toggle('utantext',!m.fast&&s<(m.txt||0))}}
  const grans=()=>{vy.s=Math.max(.035,Math.min(3,vy.s));vy.x=Math.max(-6300,Math.min(6200,vy.x));vy.y=Math.max(-6400,Math.min(7600,vy.y))};
  function zooma(f,X=W()/2,Y=H()/2){const[x,y]=mm(X,Y);vy.s*=f;grans();vy.x=x-(X-W()/2)/vy.s;vy.y=y-(Y-H()/2)/vy.s;grans();bes()}
  const F2=new Map;let drog=0;
  el.addEventListener('pointerdown',(e)=>{if(e.target.closest('button,a'))return;F2.set(e.pointerId,lok(e));try{el.setPointerCapture(e.pointerId)}catch{}if(F2.size===1)drog=0});
  const lok=(e)=>{const r=el.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  el.addEventListener('pointermove',(e)=>{const p=F2.get(e.pointerId);if(!p)return;const n=lok(e);if(F2.size===1){vy.x-=(n[0]-p[0])/vy.s;vy.y-=(n[1]-p[1])/vy.s;drog+=Math.hypot(n[0]-p[0],n[1]-p[1]);grans();bes()}else{const o=[...F2].find(([k])=>k!==e.pointerId)[1],a=Math.hypot(p[0]-o[0],p[1]-o[1]),q=Math.hypot(n[0]-o[0],n[1]-o[1]);drog=99;if(a>5)zooma(q/a,(n[0]+o[0])/2,(n[1]+o[1])/2);vy.x-=(n[0]-p[0])/2/vy.s;vy.y-=(n[1]-p[1])/2/vy.s}F2.set(e.pointerId,n)});
  const slut=(e)=>{if(!F2.delete(e.pointerId))return;if(e.type==='pointerup'&&!F2.size&&drog<8){const[x,y]=mm(...lok(e));klick(...tillG(x,y))}};el.addEventListener('pointerup',slut);el.addEventListener('pointercancel',slut);
  el.addEventListener('wheel',(e)=>{e.preventDefault();zooma(Math.exp(-e.deltaY*.0016),...lok(e))},{passive:false});
  el.addEventListener('keydown',(e)=>{const k={ArrowLeft:[-60,0],ArrowRight:[60,0],ArrowUp:[0,-60],ArrowDown:[0,60]}[e.key];if(k&&e.target===el){e.preventDefault();vy.x+=k[0]/vy.s;vy.y+=k[1]/vy.s;grans();bes()}else if(e.key==='+')zooma(1.4);else if(e.key==='-')zooma(1/1.4)});
  new ResizeObserver(bes).observe(el);
  return{el,vy,zooma,tillM,
    ga(lat,lon,s,upp=0){const[x,y]=tillM(lat,lon);if(s)vy.s=s;vy.x=x;vy.y=y+upp/vy.s;grans();bes()},
    satt(o){spar=o.spar.map(([a,q])=>tillM(a,q));nyckel=o.nyckel.map((p)=>[...tillM(p.lat,p.lon),p.r]);jag=o.jag?{...Object.fromEntries(['x','y'].map((k,i)=>[k,tillM(o.jag.lat,o.jag.lon)[i]])),a:o.jag.acc||0}:null;morkt=getComputedStyle(document.body).backgroundColor.match(/\d+/g)[0]<100;
      const fok=document.activeElement?.dataset?.mid;mark=o.mark.map((m)=>{const[x,y]=tillM(m.lat,m.lon);m.el.dataset.mid=m.id;return{...m,x,y}});lager.replaceChildren(...mark.map((m)=>m.el));if(fok)lager.querySelector(`[data-mid="${fok}"]`)?.focus();bes()}}};
