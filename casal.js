// O casal do logo em movimento. Tudo é função do tempo t, sem biblioteca: articulações por cinemática inversa.
(()=>{
const AM='#ffd84a',PI=Math.PI,L=(a,b,u)=>a+(b-a)*u,K=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),io=u=>u<.5?2*u*u:1-2*(1-u)*(1-u),fora=u=>1-(1-u)**3,mola=u=>u>=1?1:1-Math.exp(-6*u)*Math.cos(11*u),sino=u=>Math.sin(PI*u);
const junta=(a,b,l1,l2,d)=>{let x=b[0]-a[0],y=b[1]-a[1],D=Math.hypot(x,y)||1,m=(l1+l2)*.999;if(D>m){x*=m/D;y*=m/D;D=m}D=Math.max(D,Math.abs(l1-l2)+1);const q=(l1*l1-l2*l2+D*D)/(2*D),h=Math.sqrt(Math.max(0,l1*l1-q*q))*d,n=Math.hypot(x,y)||1;return[[a[0]+x/n*q-y/n*h,a[1]+y/n*q+x/n*h],[a[0]+x,a[1]+y]]};
let EX=0;
// Peças medidas no desenho do logo, em pixels da imagem original. Braço 64+48, perna 64+60; tronco dele 79, dela 98
const ombro=s=>{const t=s.tor||79;return[s.x+Math.sin(s.lean)*t,s.y-Math.cos(s.lean)*t]};
const fixa=(J,b,j,w)=>w?[[L(J[0][0],j[0],w),L(J[0][1],j[1],w)],[L(J[1][0],b[0],w),L(J[1][1],b[1],w)]]:J;
function braco(c,a,b,w,d,corte,j0,jw){const[j,f]=fixa(junta(a,b,64,48,d),b,j0,jw);w+=EX;const go=k=>{c.beginPath();c.moveTo(L(a[0],j[0],k),L(a[1],j[1],k));c.lineTo(...j);c.lineTo(...f);c.stroke()};if(corte&&!EX){c.save();c.globalCompositeOperation='destination-out';c.lineCap='butt';c.lineWidth=w+9;go(.62);c.restore()}c.lineWidth=w;go(0)}
function cone(c,a,b,r,q){const x=b[0]-a[0],y=b[1]-a[1],D=Math.hypot(x,y)||1,u=-y/D,v=x/D;r+=EX/2;q+=EX/2;c.beginPath();c.moveTo(a[0]+u*r,a[1]+v*r);c.lineTo(b[0]+u*q,b[1]+v*q);c.lineTo(b[0]-u*q,b[1]-v*q);c.lineTo(a[0]-u*r,a[1]-v*r);c.closePath();c.fill();for(const[p,z]of[[a,r],[b,q]]){c.beginPath();c.arc(p[0],p[1],z,0,7);c.fill()}}
// Desenha uma pessoa: s = {x,y do quadril, lean, rot, gx, f:[pés], m:[mãos], vx, vy}
function pessoa(c,s,ela){const S=ombro(s),T=s.sent||0,sn=Math.sin(s.lean),cs=Math.cos(s.lean),P=(x,y)=>[S[0]+x*cs-y*sn,S[1]+x*sn+y*cs],h=[S[0]+(ela?13:16)+s.lean*26+T*18,S[1]-(ela?46:48)+T*20+(s.cab||0)];c.save();c.lineCap=c.lineJoin='round';
 if(s.rot||s.gx!==1){const cy=s.y-30;c.translate(s.x,cy);c.rotate(s.rot);c.scale(Math.abs(s.gx)<.5?.5*(s.gx<0?-1:1):s.gx,1);c.translate(-s.x,-cy)}
 const q=[[s.x+3,s.y],[s.x-(ela?9:2),s.y+(ela?0:4)]],jw=s.jw||0,jo=s.jo||[],J=[0,1].map(n=>fixa(junta(q[n],s.f[n],64,60,-1),s.f[n],jo[n],jw)),pe=n=>{const[j,f]=J[n];cone(c,q[n],j,ela?13:16,ela?12:14.5);cone(c,j,f,ela?12:14.5,ela?10.5:12.5)},mao=n=>braco(c,S,s.m[n],ela?22:23.5,n?1-2*K(S[1]+30-s.m[n][1],0,50):1,s.corte&&!n,jo[n+2],jw),forma=()=>{c.fill();if(EX){c.lineWidth=EX;c.stroke()}};
 pe(1);
 if(ela){pe(0);mao(1);
  // vestido: o corpete acompanha o tronco e a barra acompanha as coxas, como no logo
  const u=(a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],D=Math.hypot(x,y)||1;return[x/D,y/D]},A=u(q[0],J[0][0]),B=u(q[1],J[1][0]),v=Math.max(-20,Math.min(20,-s.vx*.025)),up=Math.max(-12,Math.min(18,s.vy*.025)),H=[s.x,s.y],k=Math.max(0,Math.min(1,A[0]*1.3)),bk=1-T,
   hf=[H[0]+A[0]*56+A[1]*17,H[1]+A[1]*56-A[0]*17],un=[L(hf[0]-8,H[0]+A[0]*31-A[1]*11,k),L(hf[1]+2,H[1]+A[1]*31+A[0]*12,k)],m1=[H[0]-10+v*.6,H[1]+L(48,34,k)-up*.5],hb=[H[0]+B[0]*39-B[1]*44*bk+v,H[1]+L(B[1]*39+B[0]*37,6,T)-up];
  const Z=Math.max(T,Math.max(0,Math.min(1,(B[0]-.1)*1.8))*k),bl=(a,x,y)=>{a[0]=L(a[0],H[0]+x,Z);a[1]=L(a[1],H[1]+y,Z)},tx=A[0]*50+A[1]*15,ty=A[1]*50-A[0]*15;bl(hf,tx,ty);bl(un,A[0]*42-A[1]*11,A[1]*42+A[0]*11);bl(m1,4,14);bl(hb,-24,12);
  c.beginPath();c.moveTo(...P(-21,24));c.lineTo(...P(-22,-2));c.quadraticCurveTo(...P(-16,-10),...P(0,-11));c.lineTo(...P(20,-10));c.quadraticCurveTo(...P(30,-4),...P(31,14));c.bezierCurveTo(...P(40,26),...P(35,38),...P(24,42));c.quadraticCurveTo(...P(20,52),...P(19,63));c.quadraticCurveTo(...P(21,68),L(P(24,70)[0],hf[0],.2),L(P(24,70)[1],hf[1],.2));c.lineTo(...hf);c.lineTo(...un);c.quadraticCurveTo(L(un[0],m1[0],.5),L(Math.max(un[1],m1[1])+2,L(un[1],m1[1],.5),Z),m1[0],m1[1]);c.quadraticCurveTo(L(m1[0],hb[0],.5),m1[1]+1,hb[0],hb[1]);c.quadraticCurveTo(H[0]-L(37,31,Z)+v*.4,H[1]-L(14,10,Z),...P(-27,57));c.quadraticCurveTo(...P(-21,46),...P(-21,24));c.closePath();forma()}
 else{const D=Math.hypot(J[0][0][0]-q[0][0],J[0][0][1]-q[0][1])||1,k=Math.max(0,Math.min(1,((J[0][0][0]-q[0][0])/D-.45)*2.4))*(1-T),lx=L(22,27,k),corpo=()=>{c.beginPath();c.moveTo(...P(-21,27));c.lineTo(...P(-20,0));c.quadraticCurveTo(...P(-14,-12),...P(0,-12));c.lineTo(...P(18,-11));c.quadraticCurveTo(...P(33,-8),...P(34,10));c.lineTo(...P(26,72));c.quadraticCurveTo(...P(24,107),...P(0,107));c.quadraticCurveTo(...P(-lx,105),...P(-lx,80));c.closePath()};
  if(!EX&&k>.05){c.save();c.globalCompositeOperation='destination-out';c.lineWidth=17*k;corpo();c.stroke();c.restore()}mao(1);corpo();forma();pe(0)}
 mao(0);
 // cabeça e cabelo
 if(ela){const vx=Math.max(-20,Math.min(26,s.vx*.035)),vy=Math.max(-34,Math.min(30,s.vy*.04)),t=(x,y,w)=>[h[0]+x-vx*w,h[1]+y-vy*w+T*w*14];c.beginPath();c.moveTo(...t(-7,-27,0));c.bezierCurveTo(...t(-22,-23,.1),...t(-25,-10,.2),...t(-31,1,.4));c.quadraticCurveTo(...t(-38,12,.7),...t(-49,15,1));c.quadraticCurveTo(...t(-40,26,.7),...t(-20,28,.3));c.lineTo(...t(-6,26,0));c.closePath();forma()}
 c.beginPath();c.arc(h[0],h[1],28+EX/2,0,7);c.fill();
 c.restore()}
// Um salto do ponto A ao ponto B entre t0 e t1. Agacha antes, encolhe no ar e amortece na chegada
function salto(t,A,B,t0,t1,alt,tor){const u=K(t,t0,t1),r=u>0&&u<1?1:0,d=B[0]>=A[0]?1:-1,pre=t<t0?sino(K(t,t0-.26,t0+.08)):0,q=t-t1,cai=q>=0?Math.exp(-7*q)*Math.cos(13*q):0,ag=pre*.3+Math.max(-.05,cai*.34)*(t1>t0?1:0),s=sino(u),x=L(A[0],B[0],u),y=L(A[1],B[1],u)-alt*4*u*(1-u),resp=Math.sin(t*3.2)*1.5*(1-r);
 return{tor,x:x+ag*4*d,y:y-135*(1-ag)-resp,lean:(s*.2+ag*.5)*d,rot:0,gx:1,ar:s,ag,px:x,py:y,chao:L(A[1],B[1],u),vx:r?(B[0]-A[0])/(t1-t0):0,vy:r?((B[1]-A[1])-alt*4*(1-2*u))/(t1-t0):0,f:[[x+19+s*22*d,y-13-s*46],[x-19-s*20,y-13-s*20]]}}
// Mãos: a de trás dela segura a da frente dele, quando alcança
function maos(e,h,o={}){const a=ombro(e),b=ombro(h),D=Math.hypot(a[0]-b[0],a[1]-b[1]),j=o.solta?0:K(228-D,0,24),M=[(a[0]+b[0])/2,(a[1]+b[1])/2+24+34*(1-Math.min(1,D/210))+(o.alto||0)];
 const mis=(p,q)=>[L(p[0],q[0],j),L(p[1],q[1],j)],ae=e.ar,ah=h.ar,ap=o.aponta??1;
 const lg=o.solta?0:K(D,235,300),ux=(b[0]-a[0])/D,uy=(b[1]-a[1])/D,vai=(p,x,y,k,w=lg)=>[L(p[0],x+ux*k,w),L(p[1],y+uy*k,w)];e.m=[[a[0]+L(34,110,ap)+ae*(1-ap)*66,a[1]+L(106,-30,ap)-ae*L(136,20,ap)],mis(vai([a[0]-52-ae*40,a[1]+88-ae*130],a[0],a[1]+8,116),M)];h.m=[mis(vai([b[0]+44+ah*52,b[1]+94-ah*140],b[0],b[1]+8,-108,L(o.solta?0:1,lg,ah)),M),[b[0]-46-ah*52,b[1]+92-ah*124]];h.junto=j;return[e,h]}
// Pose do logo medida no desenho: X é o centro do degrau dela, chao(x) a altura do piso. w mistura com o movimento
function logo(e,h,X,chao,w,t=0){if(w<=0)return;const b=Math.sin(t*3)*1.6,m=(s,q)=>{for(const k of['x','y','lean'])s[k]=L(s[k],q[k],w);s.f=s.f.map((p,i)=>[L(p[0],q.f[i][0],w),L(p[1],q.f[i][1],w)]);s.m=s.m.map((p,i)=>[L(p[0],q.m[i][0],w),L(p[1],q.m[i][1],w)])},y=chao(X),yh=chao(X-285),mao=[X-136,(y-165+yh-218)/2+28+b];
 m(e,{x:X-54,y:y-67+b,lean:0,f:[[X-10,y-11],[X-112,Math.min(y+39,chao(X-112)-11)]],m:[[X+53,y-184+b*2],mao]});m(h,{x:X-249,y:yh-139+b,lean:0,f:[[X-169,chao(X-169)-12],[X-286,yh-13]],m:[mao,[X-315,yh-139+b]]});h.junto=L(h.junto||0,1,w);if(Math.abs(yh-y-137)<25){e.jw=h.jw=w;e.jo=[[X-3,y-60],[X-83,y-15],[X+16,y-161],[X-107,y-139]];h.jo=[[X-188,yh-124],[X-261,yh-66],[X-180,yh-210],[X-299,yh-184]]}}
// Começo do mês: os dois sentados no chão, de cabeça baixa, abraçando os joelhos
function triste(e,h,X,chao,w,t=0){if(w<=0)return;const b=Math.sin(t*2)*1.5;for(const[s,x,k]of[[e,X-78,0],[h,X-222,2]]){const g=chao(x),q={x,y:g-(s===h?28:20),lean:.36,f:[[x+82,g-13],[x+70,g-13]],m:[[x+76,g-62+k],[x+66,g-54+k]]};for(const i of['x','y','lean'])s[i]=L(s[i],q[i],w);s.f=s.f.map((p,i)=>[L(p[0],q.f[i][0],w),L(p[1],q.f[i][1],w)]);s.m=s.m.map((p,i)=>[L(p[0],q.m[i][0],w),L(p[1],q.m[i][1],w)]);s.sent=w;s.cab=b*w;s.corte=w>.6}h.junto=0}
// Nuvem com chuva em cima dos dois; some quando a primeira conta é paga
function nuvem(c,x,y,a,t,cor){if(a<=0)return;c.save();c.globalAlpha=a;c.fillStyle=c.strokeStyle=cor;c.beginPath();for(const[u,v,q]of[[-62,7,30],[-22,-14,42],[30,-8,36],[66,11,26]]){c.moveTo(x+u+q,y+v);c.arc(x+u,y+v,q,0,7)}c.rect(x-62,y,128,37);c.fill();c.lineCap='round';c.lineWidth=7;for(let k=0;k<6;k++){const f=(t*1.5+k*.37)%1,u=x-70+k*28,v=y+58+f*74;c.globalAlpha=a*sino(.12+f*.8);c.beginPath();c.moveTo(u,v);c.lineTo(u-5,v+20);c.stroke()}c.restore()}
function casal(c,e,h){c.fillStyle=c.strokeStyle=c.cor||AM;pessoa(c,h,false);c.save();c.globalCompositeOperation='destination-out';EX=12;pessoa(c,e,true);EX=0;c.restore();pessoa(c,e,true);if(h.junto>.85&&h.gx===1&&!h.rot){const S=ombro(h);c.save();c.lineCap=c.lineJoin='round';const[j,f]=fixa(junta(S,h.m[0],64,48,1),h.m[0],h.jo?.[2],h.jw||0);c.lineWidth=23.5;c.beginPath();c.moveTo(L(j[0],f[0],.35),L(j[1],f[1],.35));c.lineTo(...f);c.stroke();c.beginPath();c.arc(f[0],f[1],12.5,0,7);c.fill();c.restore()}}
const cor=c=>c;
function coracao(c,x,y,r){c.beginPath();c.moveTo(x,y+r*.95);c.bezierCurveTo(x-r*1.5,y+r*.05,x-r*1.1,y-r*.95,x-r*.5,y-r*.95);c.bezierCurveTo(x-r*.18,y-r*.95,x,y-r*.7,x,y-r*.5);c.bezierCurveTo(x,y-r*.7,x+r*.18,y-r*.95,x+r*.5,y-r*.95);c.bezierCurveTo(x+r*1.1,y-r*.95,x+r*1.5,y+r*.05,x,y+r*.95);c.fill()}
const rnd=n=>{const x=Math.sin(n*127.1+11.7)*43758.5453;return x-Math.floor(x)};

// ---- Cena de tela cheia
const PX=139,SOB=68,topo=i=>-SOB*Math.max(0,i),TIPOS=['puxa','giro','juntos','escorrega','danca'];
function roteiro(p,n,forca){const fim=p===n,tipo=fim?'fim':TIPOS[(forca??p-1)%5];
 const R={puxa:{e:[.3,.74,64],h:[1.02,1.44,58],T:2.35},giro:{e:[.42,1.06,170],h:[1.3,1.7,60],T:2.6},juntos:{e:[.36,.92,120],h:[.4,.96,112],T:2.05},escorrega:{e:[.3,.72,60],h:[.98,1.38,50],T:3},danca:{e:[.3,.74,64],h:[1,1.42,58],T:3},fim:{e:[.3,.76,70],h:[1.02,1.42,64],T:5.9}}[tipo];const ini=p===1&&!fim?1.5:0,D=a=>[a[0]+ini,a[1]+ini,a[2]];return{tipo,fim,p,n,ini,T:R.T+ini,e:D(R.e),h:D(R.h),pousa:R.e[1]+ini}}
function pose(R,t){const{p,n,tipo,fim}=R,E0=[(p-1)*PX-30,topo(p-1)],E1=[p*PX+(fim?125:-30),topo(p)],H0=[(p-3)*PX+28,topo(p-3)],H1=fim?[(p-1)*PX,topo(p-1)]:[(p-2)*PX+28,topo(p-2)],H2=[p*PX+14,topo(p)];
 const e=salto(t,E0,E1,...R.e,98),h=fim&&t>1.5?salto(t,H1,H2,1.56,1.94,60):salto(t,H0,H1,...R.h),o={};o.aponta=1-.75*e.ar;
 if(tipo==='giro'){const u=K(t,...R.e);e.rot=2*PI*io(u);if(u>0&&u<1){o.solta=1;e.f[0][1]-=sino(u)*18;e.f[1][1]-=sino(u)*30}const i=sino(K(t,.12,.62));h.y+=i*34;h.lean+=i*.22;if(t>.4&&t<1)h.ar=Math.max(h.ar,sino(K(t,.4,1)))*.9}
 if(tipo==='juntos')o.alto=-70*e.ar;
 if(tipo==='escorrega'){const u=K(t,1.38,2.2),w=u>0&&u<1?1-u*u*u:0;if(w){const z=Math.sin(u*PI*5);h.lean+=-.42*w*Math.abs(Math.cos(u*PI*1.2))+z*.12*w;h.x-=18*w;h.f[0]=[h.px+20,h.py-30*w-z*14*w];h.gira=u*PI*7;h.w=w;e.lean+=.2*w;e.x+=7*w}}
 if(tipo==='danca'){const u=io(K(t,1.62,2.5));if(u>0&&u<1){e.gx=Math.cos(u*PI*4);o.gira=K(sino(u),0,.35);o.aponta=.05;e.f[1][1]-=18*sino(u)}}
 let toque=0;
 if(fim){const u=K(t,2.38,2.9),pre=sino(K(t,2.14,2.44)),y=150*4*u*(1-u)*.62,q=t-2.9,am=q>0?Math.exp(-7*q)*Math.cos(13*q)*.3:0;for(const s of[e,h]){s.y+=(pre*.3+am)*136-y;s.py-=y;s.f=s.f.map(([a,b],i)=>[a,b-y-(i?22:8)*sino(u)]);s.ar=Math.max(s.ar,sino(u))}
  o.alcanca=sino(K(t,2.34,3.02));toque=K(t,2.6,2.64);
  const ab=io(K(t,3.15,3.6));for(const[s,d]of[[e,-14],[h,14]]){s.x+=ab*d;s.f=s.f.map(([a,b])=>[a+ab*d,b])}e.gx=Math.cos(ab*PI);e.lean+=ab*.1;h.lean+=ab*.1;o.abraco=ab;for(let i=0;i<2;i++){const a=4+i*.62,v=K(t,a,a+.42),z=44*4*v*(1-v);for(const s of[e,h]){s.y-=z;s.f=s.f.map(([a,b],j)=>[a,b-z-(j?14:0)*sino(v)])}o.festa=Math.max(o.festa||0,sino(K(t,3.9,5.25)))}}
 maos(e,h,o);
 if(o.gira){const m=o.gira,a=ombro(e),b=ombro(h);e.m=[[L(e.m[0][0],a[0]+70,m),L(e.m[0][1],a[1]-88,m)],[L(e.m[1][0],a[0]-70,m),L(e.m[1][1],a[1]-88,m)]];h.m=[[L(h.m[0][0],b[0]+76,m),L(h.m[0][1],b[1]-84,m)],[L(h.m[1][0],b[0]-76,m),L(h.m[1][1],b[1]-84,m)]];h.junto=0}
 if(h.w){const b=ombro(h);const g=Math.PI-.15+Math.sin(h.gira)*.95,v=K(h.w,0,.35);h.m[1]=[L(h.m[1][0],b[0]+Math.cos(g)*104,v),L(h.m[1][1],b[1]+8+Math.sin(g)*104,v)]}
 if(o.alcanca){const m=o.alcanca,C=[p*PX+70,topo(p)-600];for(const s of[e,h]){const a=ombro(s);s.m[0]=[L(s.m[0][0],C[0]+(s===e?20:-20),m),L(s.m[0][1],C[1],m)];s.m[1]=[L(s.m[1][0],a[0]-60,m),L(s.m[1][1],a[1]-150,m)]}}
 if(o.abraco){const m=o.abraco,f=o.festa||0,a=ombro(e),b=ombro(h),v=x=>2*e.x-x,mx=(s,i,x,y,w)=>s.m[i]=[L(s.m[i][0],x,w),L(s.m[i][1],y,w)];h.junto=0;e.corte=true;mx(h,0,e.x+6,e.y-34,m);mx(e,0,v(b[0]-2),b[1]+26,m);mx(h,1,b[0]-34,b[1]+104,m);mx(e,1,a[0]-34,a[1]+104,m);mx(h,1,b[0]-84,b[1]-92,f);mx(e,1,a[0]-84,a[1]-92,f)}
 const fl=i=>x=>topo(Math.round(x/PX));if(!R.ini)logo(e,h,(p-1)*PX,fl(),1-io(K(t,R.ini,R.ini+.2)),t);if(R.ini)triste(e,h,0,fl(),1-io(K(t,.85,1.35)),t);if(!fim)logo(e,h,p*PX,fl(),io(K(t,R.T-.95,R.T-.6)),t);
 return{e,h,toque}}
function pinta(c,f,W,H,R,t,tom){const{e,h,toque}=pose(R,t),{p,n,fim}=R,z0=Math.min(W/540,H/880),z=z0*(fim?L(1,1.1,io(K(t,2.8,3.7)))*L(1,.86,sino(K(t,1.9,3.4))):L(.94,1.04,io(K(t,0,R.T)))),seg=(()=>{let a=0,b=0;for(let k=0;k<9;k++){const o=pose(R,Math.max(0,t+.16-k*.055));a+=o.e.px+o.h.px;b+=(o.e.chao+o.h.chao)}return[a/18,b/18]})(),qx=seg[0]+(fim?0:30),qy=seg[1]-(fim?L(160,205,io(K(t,1.8,2.6))):150);
 const q=t-R.pousa,q2=t-R.h[1],q3=t-2.6,tr=(q>0?Math.exp(-9*q)*Math.sin(q*60)*7:0)+(fim&&q3>0?Math.exp(-6*q3)*Math.sin(q3*70)*11:0);
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);
 const g=c.createRadialGradient(W*.5,H*.46,0,W*.5,H*.46,H*.62);g.addColorStop(0,tom.replace('rgb','rgba').replace(')',`,${.2+.18*K(q,0,.3)+(fim?.2*toque:0)})`));g.addColorStop(1,'rgba(16,20,24,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
 // pontinhos ao fundo, com profundidade
 for(let k=0;k<34;k++){const d=.15+rnd(k)*.35,x=((rnd(k+50)*W*1.3-qx*z*d)%(W*1.2)+W*1.2)%(W*1.2)-W*.1,y=((rnd(k+90)*H-qy*z*d-t*12*d)%H+H)%H;c.fillStyle=`rgba(255,216,74,${.1+d*.5})`;c.beginPath();c.arc(x,y,(1+d*4)*z0,0,7);c.fill()}
 const cena=x=>x.setTransform(z,0,0,z,W/2-qx*z,H*.5-qy*z+tr*z0);cena(c);
 // degraus
 const deg=(i,x,l)=>{const li=q>0&&i===p,dy=(li?14*Math.exp(-7*q)*Math.cos(20*q):0)+(q2>0&&i===(fim?p-1:p-2)?9*Math.exp(-7*q2)*Math.cos(20*q2):0),y=topo(i)+dy,A=700;c.beginPath();c.roundRect(x,y,l,A,[18,18,0,0]);const s=c.createLinearGradient(0,y,0,y+430);s.addColorStop(0,'rgba(255,255,255,.17)');s.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=s;c.fill();
  const u=i<p?1:li?fora(K(q,0,.55)):0;if(u&&i>0){c.save();c.clip();const v=c.createLinearGradient(0,y,0,y+430);v.addColorStop(0,tom);v.addColorStop(1,tom.replace('rgb','rgba').replace(')',',0)'));c.fillStyle=v;c.fillRect(x,y,l,A*u);if(li){c.fillStyle=`rgba(255,255,255,${.75*Math.exp(-6*q)})`;c.fillRect(x,y,l,A*u)}c.restore()}};
 deg(0,-900,900+PX-85);for(let i=Math.max(1,p-6);i<=Math.min(n,p+6);i++)deg(i,i*PX-54,i===n?247:108);
 // coração no último degrau
 const hx=n*PX+70,hy=topo(n)-470-(fim?0:Math.sin(t*2.4)*6),b=fim&&toque?1+.75*(1-mola(K(q3,0,.9)))+.12*Math.max(0,Math.sin(q3*7))*K(q3,.7,1):1+.05*Math.sin(t*5),rr=54*b*(fim&&q3>0?L(1,1.15,K(q3,0,.3)):1);
 if(fim&&q3>0&&q3<.9)for(const a of[0,.14]){const u=K(q3,a,a+.7);c.strokeStyle=`rgba(255,255,255,${.7*(1-u)})`;c.lineWidth=14*(1-u)+1;c.beginPath();c.arc(hx,hy,50+fora(u)*330,0,7);c.stroke()}
 c.save();c.shadowColor=fim&&toque?tom:AM;c.shadowBlur=(fim?40+40*toque:24)*z;c.fillStyle=fim&&toque?tom:AM;coracao(c,hx,hy,rr);c.restore();
 // poeira e faíscas na chegada
 const po=(x,y,q,s,m)=>{if(q<0||q>.75)return;for(let k=0;k<m;k++){const d=k%2?1:-1,v=60+rnd(k+s)*150,u=q/.75;c.fillStyle=`rgba(255,255,255,${.38*(1-u)})`;c.beginPath();c.arc(x+d*(26+v*fora(u)),y-6-rnd(k+s+9)*46*fora(u),(5+rnd(k+s+3)*9)*(1-u*.6),0,7);c.fill()}
  c.lineCap='round';for(let k=0;k<9;k++){const a=-PI*(.08+.84*k/8),u=K(q,0,.42),r1=46+fora(u)*104,r2=r1+34*(1-u);if(u<1){c.strokeStyle=`rgba(255,216,74,${1-u})`;c.lineWidth=7*(1-u)+1;c.beginPath();c.moveTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1*.72);c.lineTo(x+Math.cos(a)*r2,y+Math.sin(a)*r2*.72);c.stroke()}}};
 po(p*PX+(fim?125:-30),topo(p),q,1,12);po(fim?(p-1)*PX:(p-2)*PX+28,topo(fim?p-1:p-2),q2,40,8);if(fim)po(p*PX+14,topo(p),t-1.94,55,8);if(fim)po(p*PX+70,topo(p),t-2.9,70,14);
 if(R.ini)nuvem(c,-140,-330-K(t,.6,1.2)*60,1-K(t,.6,1.15),t,'#7d8791');
 // casal numa camada própria, para o recorte entre braço e corpo igual ao do logo
 const y=f.getContext('2d');y.setTransform(1,0,0,1,0,0);y.clearRect(0,0,W,H);cena(y);y.cor=AM;casal(y,e,h);c.setTransform(1,0,0,1,0,0);c.save();c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=16*z0;c.drawImage(f,0,0);c.restore();cena(c);
 // chuva de corações no fim
 if(fim&&q3>0)for(let k=0;k<76;k++){const a=-PI*rnd(k+7)*1.15+.24,v=260+rnd(k+21)*620,u=q3,x=hx+Math.cos(a)*v*fora(Math.min(1,u/1.5))*.8+Math.sin(u*3+k)*16,y=hy+Math.sin(a)*v*.62*fora(Math.min(1,u/1.1))+230*u*u*(.35+rnd(k+3)*.4),al=1-K(u,2.2,3.1);if(al<=0)continue;c.save();c.translate(x,y);c.rotate(Math.sin(u*4+k)*.6);c.globalAlpha=al;c.fillStyle=[AM,tom,'#fff',AM,'#ff6b5e'][k%5];k%3?coracao(c,0,0,7+rnd(k+60)*11):c.fillRect(-5,-9,10,18*Math.abs(Math.cos(u*7+k))+2);c.restore()}}
let vivo=null;
// Abre a cena: {p,n,titulo,de,para,tom,brl,fimT,fimS}. Um toque pula
function cena(o){vivo?.();const R=roteiro(o.p,o.n,o.tipo),x=document.createElement('div');x.id='cena';x.setAttribute('role','status');x.innerHTML='<canvas></canvas><div class="tx"><b></b><span></span></div><small>Toque para pular</small>';document.body.append(x);
 const cv=x.firstChild,f=document.createElement('canvas'),D=Math.min(2,devicePixelRatio||1),B=x.querySelector('b'),S=x.querySelector('span');let W,H,raf,ok,t0=0,vib=[];
 const mede=()=>{W=cv.width=f.width=Math.round(innerWidth*D);H=cv.height=f.height=Math.round(innerHeight*D)};mede();
 const falta=o.n-o.p,pos=R.fim?2.6:R.pousa;B.textContent=o.titulo;S.textContent=o.brl(o.de);
 const quadro=t=>{const u=K(t,pos,pos+.6);pinta(cv.getContext('2d'),f,W,H,R,t,o.tom);x.classList.toggle('v',t>=pos-.05);if(R.fim&&t>=pos){B.textContent=o.fimT;S.textContent=o.fimS}else S.textContent=(R.fim?'Último degrau':(falta>1?`Faltam ${falta} degraus`:'Falta 1 degrau')+' · '+o.brl(L(o.de,o.para,fora(u))));
  for(const[a,d]of R.fim?[[R.pousa,18],[2.6,[30,40,60]]]:[[R.pousa,18],[R.h[1],10]])if(t>=a&&!vib.includes(a)){vib.push(a);try{navigator.vibrate?.(d)}catch{}}};
 const res=new Promise(r=>ok=r),fecha=()=>{if(!vivo)return;vivo=null;cancelAnimationFrame(raf);removeEventListener('resize',mede);x.classList.add('sai');setTimeout(()=>x.remove(),260);ok()};vivo=fecha;addEventListener('resize',mede);x.onclick=fecha;
 x.quadro=quadro;if(o.parado)return x;
 const l=a=>{t0||=a;const t=(a-t0)/1000;quadro(t);t>=R.T?fecha():raf=requestAnimationFrame(l)};raf=requestAnimationFrame(l);return res}

// ---- Casal pequeno na escada da tela principal
function mini(cv,xa,xb,piso,t,festa,ta,tb){const D=Math.min(3,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight,k=.158*D,u=D/k;if(cv.width!==Math.round(W*D)||cv.height!==Math.round(H*D)){cv.width=Math.round(W*D);cv.height=Math.round(H*D)}const c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);c.setTransform(k,0,0,k,0,0);c.cor=getComputedStyle(cv).color;
 const g=x=>piso(x/u)*u,P=(X,d)=>[X+d,g(X+d)],a=xa*u,b=xb*u,e=salto(t,P(a,-30),P(b,-30),.2,.56,70,98),h=salto(t,P(a,-250),P(b,-250),.38,.74,62);maos(e,h,{aponta:1-.75*e.ar});if(!ta)logo(e,h,a,g,1-io(K(t,0,.16)));logo(e,h,b,g,io(K(t,.84,1.06)));if(ta)triste(e,h,a,g,1-io(K(t,0,.2)));if(tb){const w=io(K(t,.8,1.08));triste(e,h,b,g,w);c.save();nuvem(c,b-140,-Math.max(-300,0)+g(b-140)-262,w,.35,c.cor==='rgb(255, 216, 74)'?'#7d8791':'#98a1a9');c.restore()}
 if(festa){const z=festa*70;for(const s of[e,h]){s.y-=z;s.f=s.f.map(([a,b],i)=>[a,b-z-i*12*festa]);s.m=s.m.map(([a,b])=>[a,b-z])}}casal(c,e,h)}
// ---- Logo vivo da entrada, nas medidas do desenho original: 4 degraus, o casal e o coração
const DG=[[249,684],[388,617],[527,547],[666,413]],BX0=[212,228,612,546];
// folga = espaço em volta para os pulos da abertura não serem cortados
function arte(cv,folga=0){const BX=[BX0[0]-folga,BX0[1]-folga,BX0[2]+2*folga,BX0[3]+2*folga];const q={lit:[1,1,1,1],cor:1,v:0},vis={lit:[1,1,1,1],cor:1},E={tom:AM,pulo:0,treme:0,t:null};let raf=0,ult=0,f=document.createElement('canvas'),fim;
 const mix=(a,b,u)=>`rgb(${[0,1,2].map(i=>Math.round(L(a[i],b[i],u))).join()})`,rgb=x=>x[0]==='#'?[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)):x.match(/\d+/g).map(Number),APAG=[52,58,64];
 function pinta(ag){const D=Math.min(3,devicePixelRatio||1),W=Math.round(cv.clientWidth*D),H=Math.round(cv.clientHeight*D);if(!W||!H)return;if(cv.width!==W||cv.height!==H){cv.width=f.width=W;cv.height=f.height=H}
  const c=cv.getContext('2d'),y=f.getContext('2d'),k=Math.min(W/BX[2],H/BX[3]),ox=(W-BX[2]*k)/2-BX[0]*k+(E.treme?Math.sin(ag/22)*16*E.treme*k:0),oy=(H-BX[3]*k)/2-BX[1]*k,t=E.t??9,tom=rgb(E.tom);
  for(const x of[c,y]){x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.setTransform(k,0,0,k,ox,oy)}
  const A=E.t!=null,sobe=i=>A?sino(K(t,.18+i*.085,.56+i*.085)):0;
  DG.forEach(([x,top],i)=>{const b=sobe(i),h=757-top+b*26;c.fillStyle=A&&b?mix(tom,[255,246,205],b*.85):mix(APAG,tom,vis.lit[i]);c.beginPath();c.roundRect(x,757-h,108,h,[14,14,0,0]);c.fill()});
  // eles pulam do chão até a pose do logo
  const g=x=>x<373?684:x<512?617:547,e=salto(9,[551,547],[551,547],0,.1,0,98),h=salto(9,[331,684],[331,684],0,.1,0);maos(e,h);logo(e,h,581,g,1);if(A){E.pulo=0;const z=[sino(K(t,.34,.78))*62,sino(K(t,.26,.7))*52],ag=sino(K(t,.76,.96))*12;[e,h].forEach((s,n)=>{const d=z[n];s.vy=K(t,.3,.5)*(1-K(t,.5,.75))*-500;s.y-=d-ag;s.f=s.f.map(([a,b],i)=>[a,b-d-(i?1:.4)*d*.25]);s.m=s.m.map(([a,b],i)=>[a,b-(n===0&&i===0?z[0]*1.15:(z[0]+z[1])/2)]);s.jo=s.jo?.map(([a,b])=>[a,b-d+ag*.5])})}
  if(E.pulo)for(const s of[e,h]){const z=E.pulo*58;s.y-=z;s.f=s.f.map(([a,b],i)=>[a,b-z-i*10*E.pulo]);s.m=s.m.map(([a,b])=>[a,b-z]);s.jo=s.jo?.map(([a,b])=>[a,b-z])}
  y.cor=AM;casal(y,e,h);c.setTransform(1,0,0,1,0,0);c.drawImage(f,0,0);c.globalAlpha=1;c.setTransform(k,0,0,k,ox,oy);
  const q3=t-.62,bt=A?1+.34*Math.max(0,sino(K(t,.62,.9)))+.14*sino(K(t,.94,1.18)):1;{if(A&&q3>0&&q3<.7){for(const a of[0,.12]){const w=K(q3,a,a+.55);if(w>0&&w<1){c.strokeStyle=`rgba(255,216,74,${.55*(1-w)})`;c.lineWidth=12*(1-w)+1;c.beginPath();c.arc(720,326,58+fora(w)*130,0,7);c.stroke()}}
    for(let k=0;k<9;k++){const a=-PI*(.02+.96*k/8),w=K(q3,0,.5),R1=78+fora(w)*84;if(w<1){c.fillStyle=`rgba(255,216,74,${1-w})`;coracao(c,720+Math.cos(a)*R1,322+Math.sin(a)*R1,(5+rnd(k)*6)*(1-w*.5))}}}
   c.save();c.shadowColor=E.tom;c.shadowBlur=26*k*vis.cor*(A?K(t,.5,.8):1);c.fillStyle=mix(APAG,tom,vis.cor);coracao(c,720,324,62*bt*(1+.16*E.pulo));c.restore()}}
 function roda(a){const d=Math.min(.05,(a-(ult||a))/1000);ult=a;let vivo=false;q.lit.forEach((v,i)=>{vis.lit[i]+=(v-vis.lit[i])*Math.min(1,d*16);if(Math.abs(v-vis.lit[i])>.01)vivo=true;else vis.lit[i]=v});vis.cor+=(q.cor-vis.cor)*Math.min(1,d*16);if(Math.abs(q.cor-vis.cor)>.01)vivo=true;else vis.cor=q.cor;
  if(E.an){const u=(a-E.a0)/E.an;if(E.a0==null){E.a0=a;vivo=true}else if(u<1){vivo=true;E.pulo=E.tipo==='pula'?Math.sin(u*PI):0;E.treme=E.tipo==='treme'?1-u:0}else{E.an=0;E.pulo=E.treme=0;const k=fim;fim=null;k?.()}}
  if(E.tl!=null){if(E.t0==null)E.t0=a;E.t=(a-E.t0)/1000;if(E.t<E.tl)vivo=true;else{E.t=null;E.tl=null;const k=E.pronto;E.pronto=null;k?.()}}
  pinta(a);raf=vivo?requestAnimationFrame(roda):0;if(!vivo)ult=0}
 const acorda=()=>{if(!raf)raf=requestAnimationFrame(roda)};
 const o={caixa:BX,acende(n,cor=0,tom=AM){q.lit=[0,1,2,3].map(i=>i<n?1:0);q.cor=cor;E.tom=tom;acorda()},anima(tipo,ms){return new Promise(r=>{fim?.();fim=r;E.tipo=tipo;E.an=ms;E.a0=null;acorda()})},abre(s=1.5){return new Promise(r=>{E.t=0;E.tl=s;E.t0=null;E.pronto=r;acorda()})},
  parado(n,cor,tom=AM){q.lit=[0,1,2,3].map(i=>i<n?1:0);vis.lit=[...q.lit];vis.cor=q.cor=cor;E.tom=tom;E.an=0;E.tl=null;E.t=null;pinta(0)},quadro(t){E.t=t;pinta(0)},pinta:()=>{if(!raf)pinta(0)}};
 addEventListener('resize',o.pinta);return o}
window.Casal={arte,_:{logo,casal,salto,maos},cena,mini,passo:.78,fecha:()=>vivo?.(),tipos:TIPOS}})();
