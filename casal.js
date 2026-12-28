// O casal do logo em movimento. Tudo é função do tempo t, sem biblioteca: articulações por cinemática inversa.
(()=>{
const AM='#ffd84a',PI=Math.PI,L=(a,b,u)=>a+(b-a)*u,K=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),io=u=>u<.5?2*u*u:1-2*(1-u)*(1-u),fora=u=>1-(1-u)**3,mola=u=>u>=1?1:1-Math.exp(-6*u)*Math.cos(11*u),sino=u=>Math.sin(PI*u);
const junta=(a,b,l1,l2,d)=>{let x=b[0]-a[0],y=b[1]-a[1],D=Math.hypot(x,y)||1,m=(l1+l2)*.999;if(D>m){x*=m/D;y*=m/D;D=m}D=Math.max(D,Math.abs(l1-l2)+1);const q=(l1*l1-l2*l2+D*D)/(2*D),h=Math.sqrt(Math.max(0,l1*l1-q*q))*d,n=Math.hypot(x,y)||1;return[[a[0]+x/n*q-y/n*h,a[1]+y/n*q+x/n*h],[a[0]+x,a[1]+y]]};
let EX=0;
function membro(c,a,b,l,w,d,corte){w+=EX;const[j,f]=junta(a,b,l,l,d),go=k=>{c.beginPath();c.moveTo(L(a[0],j[0],k),L(a[1],j[1],k));c.lineTo(...j);c.lineTo(...f);c.stroke()};if(corte&&!EX){c.save();c.globalCompositeOperation='destination-out';c.lineCap='butt';c.lineWidth=w+9;go(.62);c.restore()}c.lineWidth=w;go(0)}
const ombro=s=>[s.x+Math.sin(s.lean)*84,s.y-Math.cos(s.lean)*84];
// Desenha uma pessoa: s = {x,y do quadril, lean, rot, gx, f:[pés], m:[mãos], vx, vy}
function pessoa(c,s,ela){const S=ombro(s),T=s.sent||0,h=[S[0]+7+s.lean*22+T*20,S[1]-49+T*20+(s.cab||0)];c.save();c.lineCap=c.lineJoin='round';
 if(s.rot||s.gx!==1){const cy=s.y-30;c.translate(s.x,cy);c.rotate(s.rot);c.scale(Math.abs(s.gx)<.5?.5*(s.gx<0?-1:1):s.gx,1);c.translate(-s.x,-cy)}
 const pe=n=>membro(c,[s.x+(n?-6:6),s.y],s.f[n],67,ela?25:30,-1),mao=n=>membro(c,[S[0]+(n?-9:9),S[1]+8],s.m[n],60,ela?20:23,n?1-2*K(S[1]+30-s.m[n][1],0,50):1,s.corte&&!n);
 mao(1);pe(1);if(ela)pe(0);
 // tronco
 const p=(u,v)=>[s.x+Math.sin(s.lean)*u+Math.cos(s.lean)*v,s.y-Math.cos(s.lean)*u+Math.sin(s.lean)*v],a=ela?15:19;c.lineWidth=20+EX;c.beginPath();c.moveTo(...p(80,-a));c.lineTo(...p(80,a));c.lineTo(...p(ela?34:4,ela?8:13));c.lineTo(...p(ela?34:4,ela?-8:-13));c.closePath();c.fill();c.stroke();
 if(ela){const v=Math.max(-26,Math.min(26,-s.vx*.03)),up=Math.max(-16,Math.min(22,s.vy*.03));c.lineWidth=8+EX;c.beginPath();c.moveTo(...p(44,-15));c.lineTo(...p(44,15));c.quadraticCurveTo(...p(14,24),L(s.x+34+v,s.x+40,T),L(s.y+34-up,s.y-26,T));c.quadraticCurveTo(L(s.x+v,s.x+12,T),L(s.y+52-up*.6,s.y+10,T),L(s.x-38+v,s.x-24,T),L(s.y+42-up*1.2,s.y+10,T));c.quadraticCurveTo(...p(10,-24),...p(44,-15));c.closePath();c.fill();c.stroke()}
 else pe(0);
 mao(0);
 // cabeça e cabelo
 c.beginPath();c.arc(h[0],h[1],28+EX/2,0,7);c.fill();
 if(ela){const vx=Math.max(-24,Math.min(30,s.vx*.04)),vy=Math.max(-40,Math.min(34,s.vy*.045));c.lineWidth=5+EX;c.beginPath();c.moveTo(h[0]-12,h[1]-26);c.bezierCurveTo(h[0]-40,h[1]-34,h[0]-52-vx*.5,h[1]-14-vy*.3,h[0]-50-vx,h[1]+34-vy);c.bezierCurveTo(h[0]-40-vx*.6,h[1]+16-vy*.6,h[0]-34,h[1]+2,h[0]-22,h[1]-6);c.closePath();c.stroke();c.fill()}
 c.restore()}
// Um salto do ponto A ao ponto B entre t0 e t1. Agacha antes, encolhe no ar e amortece na chegada
function salto(t,A,B,t0,t1,alt){const u=K(t,t0,t1),r=u>0&&u<1?1:0,d=B[0]>=A[0]?1:-1,pre=t<t0?sino(K(t,t0-.26,t0+.08)):0,q=t-t1,cai=q>=0?Math.exp(-7*q)*Math.cos(13*q):0,ag=pre*.3+Math.max(-.05,cai*.34)*(t1>t0?1:0),s=sino(u),x=L(A[0],B[0],u),y=L(A[1],B[1],u)-alt*4*u*(1-u),resp=Math.sin(t*3.2)*1.5*(1-r);
 return{x:x+ag*4*d,y:y-141*(1-ag)-resp,lean:(s*.2+ag*.5)*d,rot:0,gx:1,ar:s,ag,px:x,py:y,chao:L(A[1],B[1],u),vx:r?(B[0]-A[0])/(t1-t0):0,vy:r?((B[1]-A[1])-alt*4*(1-2*u))/(t1-t0):0,f:[[x+19+s*22*d,y-13-s*46],[x-19-s*20,y-13-s*20]]}}
// Mãos: a de trás dela segura a da frente dele, quando alcança
function maos(e,h,o={}){const a=ombro(e),b=ombro(h),D=Math.hypot(a[0]-b[0],a[1]-b[1]),j=o.solta?0:K(228-D,0,24),M=[(a[0]+b[0])/2,(a[1]+b[1])/2+24+34*(1-Math.min(1,D/210))+(o.alto||0)];
 const mis=(p,q)=>[L(p[0],q[0],j),L(p[1],q[1],j)],ae=e.ar,ah=h.ar,ap=o.aponta??1;
 const lg=o.solta?0:K(D,235,300),ux=(b[0]-a[0])/D,uy=(b[1]-a[1])/D,vai=(p,x,y,k,w=lg)=>[L(p[0],x+ux*k,w),L(p[1],y+uy*k,w)];e.m=[[a[0]+L(34,110,ap)+ae*(1-ap)*66,a[1]+L(106,-30,ap)-ae*L(136,20,ap)],mis(vai([a[0]-52-ae*40,a[1]+88-ae*130],a[0],a[1]+8,116),M)];h.m=[mis(vai([b[0]+44+ah*52,b[1]+94-ah*140],b[0],b[1]+8,-108,L(o.solta?0:1,lg,ah)),M),[b[0]-46-ah*52,b[1]+92-ah*124]];h.junto=j;return[e,h]}
// Pose do logo medida no desenho: X é o centro do degrau dela, chao(x) a altura do piso. w mistura com o movimento
function logo(e,h,X,chao,w,t=0){if(w<=0)return;const b=Math.sin(t*3)*1.6,m=(s,q)=>{for(const k of['x','y','lean'])s[k]=L(s[k],q[k],w);s.f=s.f.map((p,i)=>[L(p[0],q.f[i][0],w),L(p[1],q.f[i][1],w)]);s.m=s.m.map((p,i)=>[L(p[0],q.m[i][0],w),L(p[1],q.m[i][1],w)])},y=chao(X),yh=chao(X-285),mao=[X-138,(y-164+yh-217)/2+40+b];
 m(e,{x:X-56,y:y-78+b,lean:-.03,f:[[X-10,y-13],[X-112,Math.min(y+38,chao(X-112)-13)]],m:[[X+54,y-187+b*2],mao]});m(h,{x:X-246,y:yh-137+b,lean:0,f:[[X-171,chao(X-171)-13],[X-285,yh-13]],m:[mao,[X-315,yh-138+b]]});h.junto=L(h.junto||0,1,w)}
// Começo do mês: os dois sentados no chão, de cabeça baixa, abraçando os joelhos
function triste(e,h,X,chao,w,t=0){if(w<=0)return;const b=Math.sin(t*2)*1.5;for(const[s,x,k]of[[e,X-78,0],[h,X-222,2]]){const g=chao(x),q={x,y:g-19,lean:.36,f:[[x+82,g-13],[x+70,g-13]],m:[[x+76,g-62+k],[x+66,g-54+k]]};for(const i of['x','y','lean'])s[i]=L(s[i],q[i],w);s.f=s.f.map((p,i)=>[L(p[0],q.f[i][0],w),L(p[1],q.f[i][1],w)]);s.m=s.m.map((p,i)=>[L(p[0],q.m[i][0],w),L(p[1],q.m[i][1],w)]);s.sent=w;s.cab=b*w;s.corte=w>.6}h.junto=0}
// Nuvem com chuva em cima dos dois; some quando a primeira conta é paga
function nuvem(c,x,y,a,t,cor){if(a<=0)return;c.save();c.globalAlpha=a;c.fillStyle=c.strokeStyle=cor;c.beginPath();for(const[u,v,q]of[[-62,7,30],[-22,-14,42],[30,-8,36],[66,11,26]]){c.moveTo(x+u+q,y+v);c.arc(x+u,y+v,q,0,7)}c.rect(x-62,y,128,37);c.fill();c.lineCap='round';c.lineWidth=7;for(let k=0;k<6;k++){const f=(t*1.5+k*.37)%1,u=x-70+k*28,v=y+58+f*74;c.globalAlpha=a*sino(.12+f*.8);c.beginPath();c.moveTo(u,v);c.lineTo(u-5,v+20);c.stroke()}c.restore()}
function casal(c,e,h){c.fillStyle=c.strokeStyle=c.cor||AM;pessoa(c,h,false);c.save();c.globalCompositeOperation='destination-out';EX=12;pessoa(c,e,true);EX=0;c.restore();pessoa(c,e,true);if(h.junto>.85&&h.gx===1&&!h.rot){const S=ombro(h);c.save();c.lineCap=c.lineJoin='round';const a=[S[0]+9,S[1]+8],[j,f]=junta(a,h.m[0],60,60,1);c.lineWidth=23;c.beginPath();c.moveTo(L(j[0],f[0],.35),L(j[1],f[1],.35));c.lineTo(...f);c.stroke();c.beginPath();c.arc(f[0],f[1],15,0,7);c.fill();c.restore()}}
const cor=c=>c;
function coracao(c,x,y,r){c.beginPath();c.moveTo(x,y+r*.95);c.bezierCurveTo(x-r*1.5,y+r*.05,x-r*1.1,y-r*.95,x-r*.5,y-r*.95);c.bezierCurveTo(x-r*.18,y-r*.95,x,y-r*.7,x,y-r*.5);c.bezierCurveTo(x,y-r*.7,x+r*.18,y-r*.95,x+r*.5,y-r*.95);c.bezierCurveTo(x+r*1.1,y-r*.95,x+r*1.5,y+r*.05,x,y+r*.95);c.fill()}
const rnd=n=>{const x=Math.sin(n*127.1+11.7)*43758.5453;return x-Math.floor(x)};

// ---- Cena de tela cheia
const PX=139,SOB=68,topo=i=>-SOB*Math.max(0,i),TIPOS=['puxa','giro','juntos','escorrega','danca'];
function roteiro(p,n,forca){const fim=p===n,tipo=fim?'fim':TIPOS[(forca??p-1)%5];
 const R={puxa:{e:[.3,.74,64],h:[1.02,1.44,58],T:2.35},giro:{e:[.42,1.06,170],h:[1.3,1.7,60],T:2.6},juntos:{e:[.36,.92,120],h:[.4,.96,112],T:2.05},escorrega:{e:[.3,.72,60],h:[.98,1.38,50],T:3},danca:{e:[.3,.74,64],h:[1,1.42,58],T:3},fim:{e:[.3,.76,70],h:[1.02,1.42,64],T:5.9}}[tipo];const ini=p===1&&!fim?1.5:0,D=a=>[a[0]+ini,a[1]+ini,a[2]];return{tipo,fim,p,n,ini,T:R.T+ini,e:D(R.e),h:D(R.h),pousa:R.e[1]+ini}}
function pose(R,t){const{p,n,tipo,fim}=R,E0=[(p-1)*PX-30,topo(p-1)],E1=[p*PX+(fim?125:-30),topo(p)],H0=[(p-3)*PX+28,topo(p-3)],H1=fim?[(p-1)*PX,topo(p-1)]:[(p-2)*PX+28,topo(p-2)],H2=[p*PX+14,topo(p)];
 const e=salto(t,E0,E1,...R.e),h=fim&&t>1.5?salto(t,H1,H2,1.56,1.94,60):salto(t,H0,H1,...R.h),o={};o.aponta=1-.75*e.ar;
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
 const g=x=>piso(x/u)*u,P=(X,d)=>[X+d,g(X+d)],a=xa*u,b=xb*u,e=salto(t,P(a,-30),P(b,-30),.2,.56,70),h=salto(t,P(a,-250),P(b,-250),.38,.74,62);maos(e,h,{aponta:1-.75*e.ar});if(!ta)logo(e,h,a,g,1-io(K(t,0,.16)));logo(e,h,b,g,io(K(t,.84,1.06)));if(ta)triste(e,h,a,g,1-io(K(t,0,.2)));if(tb){const w=io(K(t,.8,1.08));triste(e,h,b,g,w);c.save();nuvem(c,b-140,-Math.max(-300,0)+g(b-140)-262,w,.35,c.cor==='rgb(255, 216, 74)'?'#7d8791':'#98a1a9');c.restore()}
 if(festa){const z=festa*70;for(const s of[e,h]){s.y-=z;s.f=s.f.map(([a,b],i)=>[a,b-z-i*12*festa]);s.m=s.m.map(([a,b])=>[a,b-z])}}casal(c,e,h)}
window.Casal={cena,mini,passo:.78,fecha:()=>vivo?.(),tipos:TIPOS}})();
