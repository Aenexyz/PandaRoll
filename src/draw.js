/* ===== scenery: painted once per world into looping layers ===== */
const BW=640,BHt=250;let BG={};
const TH=[
 {sky:['#c3dbe4','#e2ebd9','#f7efbd'],cl:['#c2d8df','#aec9d3'],p:['#9db2b3','#8fa5a8'],q:['#bccbc4','#b0c1bc'],rock:['#949d9c','#b4bbb6','#7b8586'],ro:'#4d5859',moss:['#8aa93c','#a9c654'],gap:'#2c2738',st:['#7d768e','#86809a','#746d86'],sd:'#575069',sh:'#a49db6',gr:['#5c8a28','#94c234','#c6e25e'],wt:['#6fa8bd','#b4d6de'],leaf:'#7da32e'},
 {sky:['#8d86b4','#d3a9b0','#f6d9a4'],cl:['#b8a3c0','#a18db0'],p:['#8a7a9e','#7c6c92'],q:['#b39cb0','#a58ea6'],rock:['#8b7f92','#ab9eac','#6f6479'],ro:'#433a50',moss:['#b5683c','#d08a4c'],gap:'#2a2134',st:['#75677f','#80728c','#6b5d76'],sd:'#4f4460',sh:'#9d8fa8',gr:['#a34f2c','#dc8433','#f6bd5c'],wt:['#6c6799','#a8a3c8'],leaf:'#cf7a30'},
 {sky:['#9fcbd0','#cfe6dc','#f2f0d0'],cl:['#abd0d3','#94bfc6'],p:['#7fa9ac','#7199a0'],q:['#a5c8c4','#97bcba'],rock:['#7d97a0','#a0b7bb','#647f8a'],ro:'#38505a',moss:['#3f9a86','#62bc9e'],gap:'#1f2a38',st:['#5f7488','#697f94','#566a7e'],sd:'#3f5064',sh:'#8ea3b4',gr:['#237a68','#3fb08e','#8fdcb4'],wt:['#5f86b8','#a4c0dc'],leaf:'#3fa07e'}];
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return[c,c.getContext('2d')]};
const rn=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const h2=(a,b,k=0)=>{const v=Math.sin(a*127.1+b*311.7+k*74.7)*43758.5453;return v-Math.floor(v)};
const E=(g,x,y,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry===undefined?rx:ry,0,0,7);g.fill()};
const PG=(g,p,c)=>{g.fillStyle=c;g.beginPath();p.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.closePath();g.fill()};
const RRc=(g,x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const LN=(g,p,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.stroke()};
const cloudAt=(g,x,y,k,a,b)=>{const S=[[-44,3,13],[-26,-6,16],[-4,-14,21],[20,-6,17],[40,3,13]],f=(c,d)=>{g.fillStyle=c;g.beginPath();S.forEach(q=>{g.moveTo(x+(q[0]+q[2])*k,y+q[1]*k+d);g.arc(x+q[0]*k,y+q[1]*k+d,q[2]*k,0,7)});g.rect(x-50*k,y+3*k+d,97*k,12*k);g.fill()};f(b,0);g.save();g.beginPath();S.forEach(q=>{g.moveTo(x+(q[0]+q[2])*k,y+q[1]*k);g.arc(x+q[0]*k,y+q[1]*k,q[2]*k,0,7)});g.clip();S.forEach(q=>E(g,x+(q[0]-3)*k,y+(q[1]-4)*k,q[2]*k*.94,q[2]*k*.86,a));g.restore();RRc(g,x-66*k,y+9*k,130*k,7*k,4*k,b)};
let bgKey='';
function drawBG(i){const t=TH[i],br=Math.min(2.4,Z),key=[i,VW|0,VH|0,br].join();if(key===bgKey)return;bgKey=key;const r=rn(91+i*37);
 const [s,g]=mkc(VW*br,VH*br);g.scale(br,br);const gd=g.createLinearGradient(0,0,0,VH*.92);t.sky.forEach((c,j)=>gd.addColorStop(j/2,c));g.fillStyle=gd;g.fillRect(0,0,VW,VH);
 const sx=VW*.74,sy=VH*.27;
 E(g,sx,sy,42,42,'#ffffff22');E(g,sx,sy,30,30,'#fffbe04a');
 for(let j=0;j<7;j++){g.globalAlpha=.55+((j*7)%4)*.1;cloudAt(g,VW*(j*.17+.02),VH*(.12+((j*37)%44)/100),.62+((j*13)%5)/9,t.cl[0],t.cl[1])}g.globalAlpha=1;
 const L=()=>{const q=mkc(BW*br,BHt*br);q[1].scale(br,br);return q},wrap=(x,f)=>{for(const o of[-BW,0,BW])f(x+o)};
 const [f,fg]=L(),[m,mg]=L(),b0=BHt;
 /* faceted peaks */
 const peak=(g,x,w,h,c)=>wrap(x,x=>{const p=(a,b)=>[x+a*w,b0-b*h];g.fillStyle=c[0];g.beginPath();g.moveTo(...p(-.62,0));g.quadraticCurveTo(...p(-.2,.55),...p(-.045,.96));g.quadraticCurveTo(...p(0,1.04),...p(.045,.96));g.quadraticCurveTo(...p(.22,.55),...p(.62,0));g.fill();g.fillStyle=c[1];g.beginPath();g.moveTo(...p(.02,1));g.quadraticCurveTo(...p(.2,.58),...p(.62,0));g.lineTo(...p(.2,0));g.quadraticCurveTo(...p(.02,.4),...p(.1,.62));g.quadraticCurveTo(...p(.03,.8),...p(.02,1));g.fill()});
 for(let j=0;j<6;j++)peak(fg,j*107+r()*30,170+r()*60,112+r()*52,t.q);for(let j=0;j<5;j++)peak(fg,j*128+50+r()*30,150+r()*50,74+r()*40,t.p);
 if(i===1)for(let j=0;j<4;j++){const x=j*160+30,q=r()*14;for(let a=0;a<3;a++){const w=54-a*13,y=b0-52-q-a*27;RRc(fg,x-w*.36,y,w*.72,28,2,t.p[0]);PG(fg,[[x-w*.72,y+3],[x-w*.42,y-9],[x+w*.42,y-9],[x+w*.72,y+3]],t.p[1]);E(fg,x,y+14,4,5,'#ffe08a')}}
 /* chunky mossy rocks */
 const rock=(x,w,h)=>{const a=r(),b=r(),c=r();wrap(x,x=>{const P=(u,v)=>[x+u*w,b0-v*h],o=[P(-.52,0),P(-.46,.55),P(-.3,.62+a*.12),P(-.16,.96),P(.14,1),P(.27,.7+b*.14),P(.42,.6),P(.53,0)];mg.lineJoin='round';PG(mg,o,t.rock[0]);PG(mg,[P(-.3,.62+a*.12),P(-.16,.96),P(-.02,.98),P(-.09,.5),P(-.2,.24)],t.rock[1]);PG(mg,[P(-.46,.55),P(-.3,.62+a*.12),P(-.34,.2),P(-.48,.14)],t.rock[1]);PG(mg,[P(.14,1),P(.27,.7+b*.14),P(.3,.24),P(.18,0),P(.1,.5)],t.rock[2]);PG(mg,[P(.42,.6),P(.53,0),P(.38,0),P(.34,.36)],t.rock[2]);
  LN(mg,[P(-.02,.97),P(-.09,.5),P(-.2,.24)],.9,t.ro);LN(mg,[P(.14,1),P(.1,.5),P(.18,.08)],.9,t.ro);LN(mg,[P(-.3,.62+a*.12),P(-.34,.2)],.9,t.ro);LN(mg,[P(.27,.7+b*.14),P(.3,.24)],.9,t.ro);LN(mg,o,1.3,t.ro);
  if(c>.55){const n=[[-.2,.99],[-.02,1.07],[.18,1.03],[.33,.82],[.37,.56],[.31,.72],[.26,.8],[.2,.56],[.15,.8],[.08,.87],[.02,.72],[-.05,.87],[-.11,.83],[-.16,.6],[-.21,.84]].map(q=>P(q[0],q[1])),d=()=>{mg.beginPath();n.forEach((q,i)=>{const z=n[(i+1)%n.length],mxx=(q[0]+z[0])/2,my=(q[1]+z[1])/2;i?mg.quadraticCurveTo(q[0],q[1],mxx,my):mg.moveTo(mxx,my)});mg.quadraticCurveTo(n[0][0],n[0][1],(n[0][0]+n[1][0])/2,(n[0][1]+n[1][1])/2);mg.closePath()};d();mg.fillStyle=t.moss[0];mg.fill();mg.save();mg.clip();mg.translate(-w*.02,-h*.3);d();mg.fillStyle=t.moss[1];mg.fill();mg.restore();d();mg.strokeStyle=t.ro;mg.lineWidth=1.1;mg.stroke()}})};
 for(let j=0;j<9;j++)rock(j*71+r()*20,62+r()*30,66+r()*46);for(let j=0;j<11;j++)rock(j*58+30+r()*20,50+r()*26,34+r()*30);
 if(i===1)for(let j=0;j<8;j++){const x=j*80+20;wrap(x,x=>{mg.strokeStyle='#43344c';mg.lineWidth=.9;mg.beginPath();mg.moveTo(x,74);mg.quadraticCurveTo(x+40,98,x+80,74);mg.stroke();const c=['#c9523a','#d9943a'][j%2];E(mg,x+40,101,13,13,'#ffd98a30');E(mg,x+40,101,9.4,8.4,'#43344c');E(mg,x+40,101,8.4,7.4,c);E(mg,x+38,99.8,3.8,5,'#ffdf9a90');RRc(mg,x+35.5,92,9,2.6,1,'#43344c');RRc(mg,x+35.5,107.6,9,2.6,1,'#43344c')})}
 if(i===2)for(let j=0;j<12;j++){const x=r()*BW,h=30+r()*46,c=[['#8fc4c8','#b4dcdc'],['#9fb0cc','#c4d0e4']][j%2],k=(r()-.5)*24;wrap(x,x=>{const o=[[x-7,b0],[x+k-5,b0-h+9],[x+k,b0-h],[x+k+5,b0-h+10],[x+8,b0]];PG(mg,o,c[0]);PG(mg,[o[0],o[1],o[2],[x-1,b0]],c[1]);LN(mg,o,1.1,t.ro)})}
 for(const q of[[fg,.22],[mg,.2]]){q[0].globalCompositeOperation='source-atop';q[0].fillStyle=t.sky[2];q[0].globalAlpha=q[1];q[0].fillRect(0,0,BW,BHt)}
 BG={s,f,m,t,i}}
function layer(img,par,up){const y=VH+8-(G_.on?up:0)-camY*par*.55-BHt,o=(((cam*par)%BW)+BW)%BW;for(let x=-o;x<VW;x+=BW)cx.drawImage(img,x,y,BW+.5,BHt);if(G_.on){cx.fillStyle=par<.2?BG.t.p[1]:BG.t.rock[2];cx.fillRect(0,y+BHt-.6,VW,VH)}}
/* ===== ground: cobbles and grass, painted in slices as you walk ===== */
const CW=10,CT=ROWS*T;
function chunk(n){const o=L_.ch[n];if(o)return o;const t=TH[L_.w],br=Math.min(3.2,Z),[c,g]=mkc((CW*T+1)*br,(CT+20)*br);g.scale(br,br);g.translate(-n*CW*T,CT);const c0=n*CW-1,c1=c0+CW+2,S=T/2.4,so=v=>v===1||v===2,cob=[];
 g.lineJoin=g.lineCap='round';g.fillStyle=t.gap;for(let a=c0;a<c1;a++)for(let r=0;r<ROWS;r++)if(so(tile(a,r))&&a>=0)g.fillRect(a*T-.3,-(r+1)*T,T+.6,tile(a,r)===2?T*.72:T+.5);
 const ct=(i,j)=>[(i+.5+(h2(i,j)-.5)*.62+(j&1?.25:-.25))*S,-(j+.5+(h2(i,j,1)-.5)*.5)*S*.92];
 for(let i=Math.floor(c0*T/S)-1;i<c1*T/S+1;i++)for(let j=0;j<CT/(S*.92);j++){const q=ct(i,j),v=tile(Math.floor(q[0]/T),Math.floor(-q[1]/T));if(!so(v)||q[0]<0)continue;let p=[[q[0]-9,q[1]-9],[q[0]+9,q[1]-9],[q[0]+9,q[1]+9],[q[0]-9,q[1]+9]];
  for(let di=-2;di<3&&p.length;di++)for(let dj=-2;dj<3;dj++){if(!di&&!dj)continue;const w=ct(i+di,j+dj),nx=w[0]-q[0],ny=w[1]-q[1],l=Math.hypot(nx,ny),m=l/2-.62,o=[];for(let a=0;a<p.length;a++){const A=p[a],C=p[(a+1)%p.length],da=((A[0]-q[0])*nx+(A[1]-q[1])*ny)/l-m,db=((C[0]-q[0])*nx+(C[1]-q[1])*ny)/l-m;if(da<=0)o.push(A);if(da<0!==db<0){const f=da/(da-db);o.push([A[0]+(C[0]-A[0])*f,A[1]+(C[1]-A[1])*f])}}p=o}
  if(p.length>2)cob.push([p,q[0],q[1],i,j])}
 const pa=(p,x=0,y=0)=>{g.beginPath();p.forEach((q,a)=>g[a?'lineTo':'moveTo'](q[0]+x,q[1]+y));g.closePath()};
 g.strokeStyle=g.fillStyle=t.gap;g.lineWidth=2.8;cob.forEach(q=>{pa(q[0]);g.stroke();g.fill()});
 cob.forEach(q=>{const c=t.st[h2(q[3],q[4],5)*3|0];pa(q[0]);g.fillStyle=g.strokeStyle=t.sd;g.lineWidth=.7;g.fill();g.stroke();g.save();g.clip();pa(q[0],-.75,-.95);g.fillStyle=g.strokeStyle=c;g.fill();g.stroke();g.restore();
  const h=q[0].reduce((a,b)=>b[0]+b[1]<a[0]+a[1]?b:a),k=.62;g.strokeStyle=t.sh;g.lineWidth=.75;g.globalAlpha=.8;g.beginPath();g.moveTo(q[1]+(h[0]-q[1])*k-.4,q[2]+(h[1]-q[2])*k+1.8);g.lineTo(q[1]+(h[0]-q[1])*k,q[2]+(h[1]-q[2])*k);g.lineTo(q[1]+(h[0]-q[1])*k+2,q[2]+(h[1]-q[2])*k-.3);g.stroke();g.globalAlpha=1});
 for(let a=Math.max(0,c0);a<c1;a++)for(let r=0;r<ROWS;r++)if(so(tile(a,r))&&h2(a,r,9)>.84){const x=a*T+6+h2(a,r)*10,y=-r*T-8;for(const q of[[-2,0,-.5],[2,-1,.6],[0,2.4,.2]]){g.save();g.translate(x+q[0],y+q[1]);g.rotate(q[2]);E(g,0,0,2.7,1.2,t.gap);E(g,0,0,2.1,.75,t.gr[1]);g.restore()}}
 const top=[];for(let a=c0;a<c1;a++)for(let r=0;r<ROWS;r++)if(a>=0&&so(tile(a,r))&&!so(tile(a,r+1)))top.push([a,-(r+1)*T,so(tile(a-1,r))?0:3,so(tile(a+1,r))?0:3]);
 const gs=(q,k)=>{const x=q[0]*T-q[2]-k,w=T+q[2]+q[3]+2*k;g.beginPath();g.roundRect(x-(q[2]?0:1),q[1]-2.2-k,w+(q[3]?0:1)+(q[2]?0:1),6+2*k,[q[2]?2.5:0,q[3]?2.5:0,q[3]?2.5:0,q[2]?2.5:0]);g.fill();for(let i=0;i<5;i++){const l=1.8+h2(q[0]*5+i,q[1],6)*2.6;g.beginPath();g.ellipse(q[0]*T+2.2+i*4.4,q[1]+3.2,2.6+k,l+k,0,0,7);g.fill()}};
 g.fillStyle='#1f1728';top.forEach(q=>gs(q,.9));g.fillStyle=t.gr[0];top.forEach(q=>gs(q,0));g.fillStyle=t.gr[1];top.forEach(q=>{g.beginPath();g.roundRect(q[0]*T-(q[2]?q[2]-.5:1),q[1]-1.8,T+(q[2]?q[2]-.5:1)+(q[3]?q[3]-.5:1),4,1.5);g.fill();for(let i=0;i<5;i++){g.beginPath();g.ellipse(q[0]*T+2.2+i*4.4,q[1]+1.7,1.9,1+h2(q[0]*5+i,q[1],7)*1.8,0,0,7);g.fill()}});g.fillStyle=t.gr[2];top.forEach(q=>{g.fillRect(q[0]*T-1,q[1]-1.6,T+2,1);for(let i=0;i<2;i++)if(h2(q[0],i,8)>.45){const x=q[0]*T+5+i*10;E(g,x,q[1]+2.2,1.1,.8,'#f4f6d8');E(g,x+2.2,q[1]+1.7,.9,.7,'#f4f6d8')}});
 top.forEach(q=>{const k=h2(q[0],q[1],11),x=q[0]*T+11,y=q[1]-1.4;if(k>.8)for(let i=-1;i<2;i++)PG(g,[[x+i*2-1.1,y],[x+i*3.6,y-4.5-(i?0:2.4)],[x+i*2+1.1,y]],t.gr[i?0:1])});
 return L_.ch[n]=c}
function wallImg(w){if(w.im)return w.im;const m=8,br=Math.min(3.2,Z),[c,g]=mkc((w.w*T+m*2)*br,(w.h*T+m*2)*br);g.scale(br,br);g.translate(m,m);g.lineJoin='round';const WX=w.w*T,WY=w.h*T,nx=Math.max(1,Math.round(w.w/1.5)),ny=Math.max(1,Math.round(w.h/1.5)),a_=WX/nx,b_=WY/ny;RRc(g,-1,-1,WX+2,WY+2,2,'#1f1728');
 for(let a=0;a<nx;a++)for(let e=0;e<ny;e++){const x=a*a_,y=e*b_,d=(a+e)%2,f=5.4;g.save();g.translate(x,y);g.fillStyle='#4a2418';g.fillRect(.5,.5,a_-1,b_-1);g.save();g.beginPath();g.rect(f,f,a_-2*f,b_-2*f);g.clip();for(let q=-6;q<14;q++){const u=q*6.4;LN(g,d?[[u,0],[u+b_,b_]]:[[u+b_,0],[u,b_]],5.2,'#8a4a2c');LN(g,d?[[u-1.2,0],[u+b_-1.2,b_]]:[[u+b_-1.2,0],[u-1.2,b_]],1.2,'#a8623a')}LN(g,d?[[0,b_],[a_,0]]:[[0,0],[a_,b_]],8.6,'#1f1728');LN(g,d?[[0,b_],[a_,0]]:[[0,0],[a_,b_]],7,'#a05a34');g.restore();
  for(const q of[[.8,.8,a_-1.6,f],[.8,b_-f-.8,a_-1.6,f],[.8,f+1.4,f,b_-2*f-2.8],[a_-f-.8,f+1.4,f,b_-2*f-2.8]]){RRc(g,q[0]-.5,q[1]-.5,q[2]+1,q[3]+1,1,'#1f1728');RRc(g,q[0],q[1],q[2],q[3],.8,'#96522f');g.fillStyle='#bd7547';q[2]>q[3]?g.fillRect(q[0]+.6,q[1]+.5,q[2]-1.2,1):g.fillRect(q[0]+.5,q[1]+.6,1,q[3]-1.2)}for(const q of[[3.6,3.6],[a_-3.6,3.6],[3.6,b_-3.6],[a_-3.6,b_-3.6]])E(g,q[0],q[1],.9,.9,'#3a1c14');g.restore()}
 const lf=TH[L_.w].leaf,ld=TH[L_.w].gr[0],vine=(x,y,k)=>{const p=[[x-10,y+4],[x-3,y-1],[x+4,y+2],[x+11,y-3]],q=()=>{g.beginPath();g.moveTo(...p[0]);g.bezierCurveTo(...p[1],...p[2],...p[3]);g.stroke()};g.lineCap='round';g.strokeStyle='#1f1728';g.lineWidth=3;q();g.strokeStyle=ld;g.lineWidth=1.7;q();[[-7,1,-.9],[-1,-1.6,-2.3],[4,2.4,.7],[10,-4,-.5]].forEach((v,i)=>{g.save();g.translate(x+v[0],y+v[1]);g.rotate(v[2]+k);for(const z of[[1.1,'#1f1728'],[0,lf]]){g.fillStyle=z[1];g.beginPath();g.moveTo(-z[0],0);g.quadraticCurveTo(3,-3-z[0],7+z[0]*1.4,0);g.quadraticCurveTo(3,3+z[0],-z[0],0);g.fill()}g.restore()})};
 for(let a=0;a<nx;a++)vine((a+.3+h2(a,w.c)*.5)*a_,0,h2(a,3)*.6);for(let e=0;e<ny;e++){vine(e%2?1:WX-2,(e+.6)*b_,h2(e,5)*.8);if(h2(e,w.c,4)>.35)vine(h2(e,7)*WX*.7+8,(e+1)*b_-1,.3)}
 c.ax=m;c.ay=w.h*T+m;c.res=br;return w.im=c}

/* ===== painted skill pictures: Bao doing each move over a glowing backdrop ===== */
const SKB={roll:['#ff9a3c','#6b1410'],slash:['#8fd4ff','#1c2a6b'],stomp:['#ffc85c','#6b2f10'],upper:['#ffb03c','#7a1010'],spear:['#c4e87a','#1c4a24'],chi:['#9ff4f0','#0f4a5c'],thunder:['#c4b0ff','#241a5c'],whirl:['#b4f4d0','#125048'],ice:['#e0f8ff','#1c4f8a'],dash:['#d8a8ff','#38145c'],roar:['#ffd87a','#8a2c10'],yuzu:['#ff8a4a','#3a0f24'],spring:['#b8f4e4','#1a5a5c'],clone:['#c8a8f4','#2a1a52'],fur:['#d8e4ee','#34445c'],nibble:['#ff9a9a','#5c0f24'],swift:['#d8f48a','#2c5c1c'],cloud:['#ffffff','#3f7fb8'],fists:['#ffe48a','#8a5210']};
const ART={};
/* paint(k) returns the still picture; paint(k,t,canvas) redraws a moving one at time t (always-on skills only) */
function paint(k,t,out){if(!out&&ART[k])return ART[k];const [c,g]=out?[out,out.getContext('2d')]:mkc(180,180),b=SKB[k],S=sheet('panda').a,mv=!!out;t=t||0;g.setTransform(1.8,0,0,1.8,0,0);const q=g.createRadialGradient(50,50,6,50,50,70);q.addColorStop(0,b[0]);q.addColorStop(.42,mx(b[0],b[1],.55));q.addColorStop(1,b[1]);g.fillStyle=q;g.fillRect(0,0,100,100);
 g.globalAlpha=.2;for(let i=0;i<14;i++){const a=i*.449+.2+t*.35,w=.05+h2(i,3)*.07;PG(g,[[50,50],[50+Math.cos(a-w)*90,50+Math.sin(a-w)*90],[50+Math.cos(a+w)*90,50+Math.sin(a+w)*90]],b[0])}g.globalAlpha=1;
 const glow=(col,n,f)=>{g.save();g.shadowColor=col;g.shadowBlur=n*1.8;f();g.restore()},put=(f,x,y,z,o={})=>{let im=typeof f==='function'?f():f;if(o.t)im=tint(im,o.t);g.save();g.translate(x,y);g.rotate(o.r||0);g.scale((o.d||1)*z,z);g.globalAlpha=o.a||1;g.drawImage(im,-im.ax,-im.ay,im.width/im.res,im.height/im.res);g.restore()},
 ring_=(x,y,rx,ry,a,e,w,col,rot=0)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.ellipse(x,y,rx,ry,rot,a,e);g.stroke()},fl=(x,y,s,rot=0)=>{g.save();g.translate(x,y);g.rotate(rot);for(const [z,cl_] of[[1,'#d8341c'],[.72,'#ff8a24'],[.42,'#ffe27a']]){g.fillStyle=cl_;g.beginPath();g.moveTo(0,-20*s*z);g.quadraticCurveTo(9*s*z,-6*s*z,6.5*s*z,3*s*z);g.quadraticCurveTo(0,9*s*z,-6.5*s*z,3*s*z);g.quadraticCurveTo(-8*s*z,-6*s*z,0,-20*s*z);g.fill()}g.restore()},
 zap=(p,w)=>glow('#fff48a',9,()=>{LN(g,p,w,'#ffd83c');LN(g,p,w*.45,'#fffbe0')}),spk=(n,col,s=1)=>{for(let i=0;i<n;i++)E(g,8+h2(i,k.length)*84,8+h2(i,k.length,4)*84,(.8+h2(i,2)*1.6)*s,undefined,col)};
 const D={
 roll(){for(let i=0;i<9;i++){const a=i*.7;fl(50+Math.cos(a)*33,51+Math.sin(a)*33,1.05,a+Math.PI)}glow('#ffd84a',10,()=>put(S.roll[1],50,81,2.35))},
 slash(){put(S.slash[2],36,97,1.75);glow('#7fd4ff',12,()=>{['#2f7fd0','#7fd0ff','#ffffff'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.arc(42,52,46-i*3,-1.35,1.15);g.arc(30+i*2,52,46-i*2,.95,-1.15,true);g.fill()})});spk(9,'#e8faff')},
 stomp(){glow('#ffe27a',10,()=>{ring_(50,86,44,9,0,7,4,'#ffe9a0');ring_(50,86,28,5,0,7,3,'#ffffff')});for(let i=0;i<7;i++){const a=-2.8+i*.42;PG(g,[[50+Math.cos(a)*20,84],[50+Math.cos(a)*50,84+Math.sin(a)*42],[50+Math.cos(a+.13)*28,84]],'#6b3a1c')}put(S.slam[0],50,84,1.6);LN(g,[[26,6],[26,34]],2.4,'#fff4c8');LN(g,[[75,4],[75,38]],2.4,'#fff4c8')},
 upper(){for(let i=0;i<5;i++)fl(30+i*11,92-(i%2)*8,1.6);fl(62,34,2.3);put(S.upper[1],43,112,1.75);glow('#ffd84a',12,()=>fl(56,22,1.2))},
 spear(){for(const y of[24,38,70])LN(g,[[4,y+12],[34,y]],1.8,'#eaffb8');put(S.throw[1],30,104,1.75);glow('#eaffb0',9,()=>put(G.spear,66,34,1.9,{r:-.35}))},
 chi(){put(S.cast[1],28,102,1.75);glow('#a8fff8',16,()=>put(G.orb,70,46,1.6));ring_(70,46,29,9,.3,5.6,2,'#e8ffff',-.5)},
 thunder(){for(const [x,y] of[[22,16],[46,11],[72,15]]){E(g,x,y,19,11,'#4a4480');E(g,x-3,y-3,15,7,'#8d86c4')}zap([[20,22],[14,42],[24,44],[15,72]],4);zap([[80,20],[72,42],[84,46],[76,80]],5);put(S.roar[1],49,104,1.6);zap([[50,18],[44,32],[54,34],[48,46]],3.4)},
 whirl(){put(S.spin[0],47,92,1.6);glow('#c4ffe4',7,()=>{for(let i=0;i<5;i++)ring_(50,88-i*15,16+i*7,4+i*1.3,.4+i,4.6+i,4-i*.3,i%2?'#ffffff':'#7fe0b8')})},
 ice(){put(S.cast[1],22,102,1.7);glow('#ffffff',9,()=>{for(let i=0;i<8;i++){const a=-.75+i*.19,l=26+h2(i,1)*26,x=46,y=52;g.save();g.translate(x,y);g.rotate(a);PG(g,[[6,-1.5],[l*.6,-5],[l,0],[l*.6,4],[6,1.5]],i%2?'#a8e4ff':'#ffffff');g.restore()}});for(let i=0;i<4;i++){const x=58+i*11,y=16+h2(i,5)*22;for(let a=0;a<3;a++)LN(g,[[x-Math.cos(a*1.05)*5,y-Math.sin(a*1.05)*5],[x+Math.cos(a*1.05)*5,y+Math.sin(a*1.05)*5]],1.3,'#fff')}},
 dash(){[[10,.3],[24,.5],[38,.75]].forEach(q=>(put(S.p1[1],q[0],100,1.7,{a:q[1]}),put(S.p1[1],q[0],100,1.7,{t:'#a050ff',a:q[1]*.7})));put(S.p1[1],56,100,1.7);for(const y of[22,44,66,84])LN(g,[[2,y],[26+h2(y,1)*16,y]],2,'#f0d8ff')},
 roar(){put(S.roar[1],30,104,1.8);glow('#fff0a0',8,()=>[14,25,36].forEach((r,i)=>ring_(52,38,r,r,-.75,.75,5-i,i%2?'#ffffff':'#ffe07a')))},
 yuzu(){PG(g,[[0,100],[0,84],[24,77],[52,85],[80,76],[100,83],[100,100]],'#240a18');glow('#ff9a3c',12,()=>{put(G.yuzu,32,58,2.4,{r:.5});put(G.yuzu,72,36,1.7,{r:.5});put(G.yuzu,76,76,1.3,{r:.5})});spk(12,'#ffc86a')},
 spring(){glow('#c8fff4',9,()=>{E(g,50,82,42,13,'#5c4a54');E(g,50,80,37,10,'#4fc8c8')});put(S.land[0],50,86,1.55);E(g,50,86,35,6,'#7fe4e0c0');for(let i=0;i<3;i++){const x=20+i*30;g.strokeStyle='#ffffffc0';g.lineWidth=3;g.beginPath();g.moveTo(x,64);g.bezierCurveTo(x+9,52,x-9,42,x+2,24);g.stroke()}glow('#d8ff9a',7,()=>{for(const [x,y,s] of[[83,24,8],[16,30,5]]){RRc(g,x-s,y-s*.33,s*2,s*.66,1,'#e4ffb8');RRc(g,x-s*.33,y-s,s*.66,s*2,1,'#e4ffb8')}})},
 clone(){glow('#d8a8ff',11,()=>put(S.idle[0],70,96,1.6,{d:-1}));put(S.idle[0],70,96,1.6,{d:-1,t:'#6a2ad0',a:.62});put(S.idle[0],30,103,1.75)},
/* always-on skills: each loops through a tiny scene showing what it does */
 fur(){const T0=1.5,p=mv?t%T0/T0:.3,hit=mv?Math.max(0,1-Math.abs(p-.5)*9):0,z=1+hit*.06;
  g.save();g.translate(50-hit*2,50);g.scale(z,z);g.translate(-50,-50);glow(hit>.1?'#ffe9a0':'#fff',8+hit*12,()=>PG(g,[[50,6],[89,18],[86,58],[50,95],[14,58],[11,18]],'#22303f'));const o=[[50,11],[84,21],[81,56],[50,89],[19,56],[16,21]];PG(g,o,'#8fa3b8');PG(g,[[50,11],[50,89],[19,56],[16,21]],'#c4d2de');PG(g,[[50,24],[71,31],[69,53],[50,73],[31,53],[29,31]],'#4a5f78');RRc(g,45,33,10,30,2,'#ffe07a');RRc(g,36,42,28,10,2,'#ffe07a');
  if(mv){g.save();g.beginPath();o.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.clip();const x=-30+((t*.9)%1.6)*110;PG(g,[[x,0],[x+13,0],[x-17,100],[x-30,100]],'#ffffff70');g.restore()}g.restore();
  if(mv){const a=p<.5?p/.5:(p-.5)/.5,x=p<.5?112-a*34:78+a*40,y=p<.5?8+a*30:38-a*46+a*a*70;put(G.rock,x,y,.85,{r:t*7,a:p<.5?1:1-a*.8});if(hit>0)PG(g,starPts(78,40,6+hit*13,6,.4,t*3),'#fff6c0')}},
 nibble(){const p=t%1.1/1.1,beat=mv?Math.exp(-((p-.12)**2)/.003)+.7*Math.exp(-((p-.34)**2)/.004):0,y0=52,h=(z,c_)=>{g.fillStyle=c_;g.beginPath();g.moveTo(50,50+36*z);g.bezierCurveTo(50-56*z,50-2*z,50-34*z,50-44*z,50,50-17*z);g.bezierCurveTo(50+34*z,50-44*z,50+56*z,50-2*z,50,50+36*z);g.fill()},bite=mv?beat*6:0;
  if(mv)for(let i=0;i<7;i++){const q=(t*.75+i/7)%1,a=i*2.4,d=58*(1-q)+6;g.globalAlpha=Math.min(1,q*4)*(1-q*.5);const x=50+Math.cos(a)*d,y=50+Math.sin(a)*d;E(g,x,y,3.4,3.4,'#ff5a6a');E(g,x-.9,y-1,1.1,1.1,'#ffd0d0')}g.globalAlpha=1;
  g.save();g.translate(50,y0);g.scale(1+beat*.13,1+beat*.13);g.translate(-50,-50);glow('#ff6a7a',14+beat*14,()=>h(1.06,'#3a0a18'));h(.95,'#d42a3c');g.save();g.translate(-3,-4);h(.74,'#f2505c');g.restore();E(g,31,34,7,4.6,'#ffc8c8');PG(g,[[33,46-bite*.4],[43,46-bite*.4],[38,66+bite*.5]],'#fff');PG(g,[[57,46-bite*.4],[67,46-bite*.4],[62,66+bite*.5]],'#fff');g.restore();
  if(mv){const q=(t%1.1)/1.1;g.globalAlpha=1-q;const x=82,y=34-q*24;RRc(g,x-7,y-2.4,14,4.8,1,'#d8ff9a');RRc(g,x-2.4,y-7,4.8,14,1,'#d8ff9a');g.globalAlpha=1}},
 swift(){for(let i=0;i<8;i++){const y=10+i*11.5,l=20+h2(i,2)*26,x=mv?110-((t*190+h2(i,7)*170)%170):2;LN(g,[[x,y],[x+l,y]],2.6,'#f4ffd0')}const f=mv?(t*24|0)%12:2;if(mv)for(let i=3;i>0;i--){const q=S.run[(f+12-i)%12];put(q,57-i*10,95,1.7,{a:.16*(4-i)})}glow('#e8ff9a',9,()=>put(S.run[f],57,95,1.7));if(mv)for(let i=0;i<5;i++){const q=(t*2.2+i/5)%1;g.globalAlpha=.8*(1-q);E(g,40-q*42,92-q*9-i%2*4,2+q*5,2+q*4,'#f8ffe0')}g.globalAlpha=1},
 cloud(){const T0=1.7,p=t%T0/T0,up=mv?(p<.5?Math.sin(p/.5*Math.PI*.5)*26:26+Math.sin((p-.5)/.5*Math.PI*.86)*24-(p-.5)*52):8,second=mv&&p>=.5,drop=mv?p<.5?86:84-12:86,puff_=mv?(p<.5?p/.5:(p-.5)/.5):.2,cy=mv?(second?72:92):86;
  for(let i=0;i<3;i++){const x=(20+i*34+(mv?t*-14:0))%120,w=x<-20?x+140:x;g.globalAlpha=.35;cloudAt(g,w,18+i*22,.26,'#ffffff','#dcecf8');g.globalAlpha=1}
  g.save();g.globalAlpha=mv?1-puff_*.75:1;g.translate(50,cy);g.scale(1+puff_*.35,1-puff_*.35);glow('#fff',10,()=>cloudAt(g,0,0,.56,'#ffffff','#b8d8ec'));g.restore();
  const fall=mv&&p>.84;put(fall?S.fall[0]:S.jump[0],50,(mv?94:88)-up*.62,1.35);const b=mv?(t*26)%22:0;for(const x of[14,86]){const y=36-b*.6;g.globalAlpha=mv?1-b/22:1;PG(g,[[x,y-14],[x-7,y-2],[x-2.6,y-2],[x-2.6,y+10],[x+2.6,y+10],[x+2.6,y-2],[x+7,y-2]],'#ffe07a')}g.globalAlpha=1},
 fists(){const T0=.95,p=mv?t%T0/T0:.45,k=mv?(p<.34?-p/.34*20:p<.44?-20+(p-.34)/.1*28:8*(1-(p-.44)/.56)):0,hit=mv?Math.max(0,1-Math.max(0,p-.42)*3.4)*(p>=.42):1;
  for(let i=0;i<12;i++){const a=i*.5236+(mv?t*.8:0),z=.45+hit*.65;PG(g,[[54+Math.cos(a-.12)*26*z,50+Math.sin(a-.12)*26*z],[54+Math.cos(a)*(i%2?50:41)*z,50+Math.sin(a)*(i%2?50:41)*z],[54+Math.cos(a+.12)*26*z,50+Math.sin(a+.12)*26*z]],'#fff6c0')}
  if(mv&&p>.36&&p<.6)for(const y of[36,50,64])LN(g,[[2,y],[24,y]],2.4,'#fff6c0');glow('#fff',10+hit*8,()=>put(FISTI,47+k,50,3.6+hit*.25));
  if(mv&&hit>0){g.save();g.translate(75,22-(1-hit)*8);g.rotate(-.16);g.globalAlpha=Math.min(1,hit*2);g.font="800 19px 'Baloo 2','Trebuchet MS',sans-serif";g.textAlign='center';g.lineJoin='round';g.lineWidth=5;g.strokeStyle='#5c1810';g.strokeText('x2',0,6);g.fillStyle='#ffd83c';g.fillText('x2',0,6);g.restore();g.globalAlpha=1}}};
 D[k]();const v=g.createRadialGradient(50,50,40,50,50,74);v.addColorStop(0,'#0000');v.addColorStop(1,'#000a');g.fillStyle=v;g.fillRect(0,0,100,100);return out?c:ART[k]=c}
const FISTI=mini(0,0,()=>{cap(-12,0,-7,0,4,4.4,ramp('#d23c3c'));fist(0,0,'#e8a52c')});
icon=(k)=>SKB[k]?paint(k):icon0(k);
/* ===== drawing ===== */
const at=(im,x,y,o)=>{if(!o){cx.drawImage(im,x-im.ax,y-im.ay,im.width/im.res,im.height/im.res);return}cx.save();cx.translate(x,y);if(o.a!==undefined)cx.globalAlpha=o.a;if(o.r)cx.rotate(o.r);cx.scale((o.d<0?-1:1)*(o.sx||1),o.sy||o.sx||1);cx.drawImage(im,-im.ax,-im.ay,im.width/im.res,im.height/im.res);if(o.t){cx.globalAlpha=(o.a??1)*(o.ta??1);cx.drawImage(tint(im,o.t),-im.ax,-im.ay,im.width/im.res,im.height/im.res)}cx.restore()};
function txt(s,x,y,z,c,w){cx.font=`800 ${z}px 'Baloo 2','Trebuchet MS',sans-serif`;cx.textAlign='center';cx.lineJoin='round';cx.strokeStyle='#1f1728';cx.lineWidth=w||z*.26;cx.strokeText(s,x,y);cx.fillStyle=c;cx.fillText(s,x,y)}
function shadow(x,y,w){const g=under(x,y-3);if(g===null)return;const k=cl(1-(g-y)/170,.3,1);cx.fillStyle='#3d245040';cx.beginPath();cx.ellipse(x,g+.5,w*k,2.6*k,0,0,7);cx.fill()}
const RB=['#ffffff','#e4f8ff','#a8e4ff','#6cc4f4','#3a8fdc','#2a62b4'];
function arc(x,y,d,r,k){cx.save();cx.translate(x,y);cx.scale(d,1);cx.lineCap='round';RB.forEach((c,i)=>{cx.strokeStyle=c;cx.lineWidth=3.4*k;cx.beginPath();cx.arc(-i*1.4,0,r-i*2.7,-1.35+i*.06,1.2-i*.06);cx.stroke()});cx.restore()}
function pill(x,y,w,h,f,c,s){cx.fillStyle='#1f1728';cx.beginPath();cx.roundRect(x-w/2-1.2,y-1.2,w+2.4,h+2.4,h);cx.fill();cx.fillStyle=c;cx.beginPath();cx.roundRect(x-w/2,y,Math.max(h*.6,w*cl(f,0,1)),h,h/2);cx.fill();cx.fillStyle='#ffffff66';cx.fillRect(x-w/2+2,y+1,Math.max(0,w*cl(f,0,1)-4),h*.25);if(s)txt(s,x,y+h*.86,h*.98,'#fff',1.6)}
const vis=(x,m=40)=>x>cam-m&&x<cam+VW+m;
function render(){cx.setTransform(Z,0,0,Z,0,0);cx.globalAlpha=1;if(!BG.s)return;cx.drawImage(BG.s,0,0,VW,VH);layer(BG.f,.12,34);layer(BG.m,.4,50);if(!G_.on)return;
 const j=shake>0?shake*.4:0;cx.save();cx.translate(-Math.round(cam*Z)/Z+R(-j,j),Math.round((VH-camY)*Z)/Z+R(-j,j));const t=BG.t;
 const n0=Math.max(0,Math.floor((cam-4)/(CW*T))),n1=Math.min(Math.ceil(L_.W/CW)-1,Math.floor((cam+VW+4)/(CW*T)));
 /* water in the gaps */
 cx.fillStyle=t.wt[0];const wy=x=>-9+Math.sin(x*.09+T_*2.6)*1.6;const x0=Math.floor(cam/8)*8-8;cx.beginPath();cx.moveTo(x0,60);for(let x=x0;x<cam+VW+16;x+=8)cx.lineTo(x,wy(x));cx.lineTo(cam+VW+16,60);cx.fill();cx.strokeStyle=t.wt[1];cx.lineWidth=2.4;cx.beginPath();for(let x=x0;x<cam+VW+16;x+=8)cx[x===x0?'moveTo':'lineTo'](x,wy(x)+1);cx.stroke();
 for(const g of[L_.gong])if(g&&vis(g.x)&&(!L_.boss||L_.boss.won)){at(G.gong,g.x,g.y,{r:g.hit?Math.sin((T_-g.hit)*20)*.05*Math.max(0,1-(T_-g.hit)):0});if(!g.hit){const b=Math.sin(T_*4)*3;PG(cx,[[g.x-7,g.y-64+b],[g.x+7,g.y-64+b],[g.x,g.y-54+b]],'#1f1728');PG(cx,[[g.x-4.4,g.y-62.6+b],[g.x+4.4,g.y-62.6+b],[g.x,g.y-56+b]],'#ffd84a')}}
 for(let n=n0;n<=n1;n++)cx.drawImage(chunk(n),n*CW*T,-CT,CW*T+1,CT+20);for(const k in L_.ch)if(+k<n0-1||+k>n1+1)delete L_.ch[k];
 for(const h of L_.hints)if(vis(h.x)){const y=h.y-80+Math.sin(T_*3)*2,w=h.t.length*7+16;RRc(cx,h.x-w/2-1.6,y-10.6,w+3.2,20.2,9,'#1f1728');PG(cx,[[h.x-6,y+8],[h.x+6,y+8],[h.x,y+17]],'#1f1728');RRc(cx,h.x-w/2,y-9,w,17,8,'#fffaf0');PG(cx,[[h.x-4,y+7],[h.x+4,y+7],[h.x,y+14]],'#fffaf0');cx.font="800 13px 'Baloo 2','Trebuchet MS',sans-serif";cx.textAlign='center';cx.fillStyle='#1f1728';cx.fillText(h.t,h.x,y+4.4)}
 for(const f of L_.flags)if(vis(f.x))at(FLAG[f.up?1:0],f.x,f.y,{sx:1,r:f.up?Math.sin(T_*3)*.02:0});
 for(const w of L_.walls)if(!w.hit&&w.x<cam+VW+20&&w.x+w.w*T>cam-20)at(wallImg(w),w.x,w.y);
 for(const q of pools){const k=Math.min(1,q.t*5,(q.l-q.t)*4);E(cx,q.x,q.y+1,45*k,6,'#6a5a80');E(cx,q.x,q.y,40*k,4.6,'#5cc8d0');E(cx,q.x-8*k,q.y-1,16*k,1.6,'#c4f6f4')}
 for(const p of L_.jars)if(!p.hit&&vis(p.x)){shadow(p.x,p.y,9);at(G.jar,p.x,p.y)}
 for(const c of L_.coins)if(!c.got&&vis(c.x)){const k=Math.cos(T_*3+c.x*.03);at(G.coin,c.x,c.y+Math.sin(T_*3+c.x*.05)*1.2,{sx:Math.max(.25,Math.abs(k)),sy:1})}
 for(const s of L_.stars)if(!s.got&&vis(s.x)){const b=Math.sin(T_*2.6)*2.4;E(cx,s.x,s.y+b,15,15,'#fff3a040');at(G.star,s.x,s.y+b,{sx:1.12+Math.sin(T_*4)*.05,r:Math.sin(T_*2)*.12})}
 for(const q of props)at(G.bun,q.x,q.y-6);
 foes.forEach(e=>!e.dead&&vis(e.x)&&shadow(e.x,e.y,e.w*.62));shadow(P_.x,P_.y,12);if(twin)shadow(twin.x,twin.y,12);
 for(const e of [...foes].sort((a,b)=>(b.d.boss||0)-(a.d.boss||0))){if(e.pp||!vis(e.x,60))continue;const im=curF(e)(),w=e.st==='wind'&&Math.sin(T_*26)>0,jx=e.st==='wind'?Math.sin(T_*50)*.9:0;at(im,e.x+jx,e.y+1-(e.dead?e.h*.4:0),{d:e.dir,...(e.dead?{r:-e.dir*Math.min(1.5,e.dead*4),a:cl((.95-e.dead)*4,0,1)}:{}),...(e.fl>0?{t:'#fff',ta:.8}:e.frz>0?{t:'#8fdcff',ta:.6}:w?{t:'#ffb02e',ta:.35}:{})});
  if(!e.dead){if(e.st!=='wind'&&angry(e))txt('!!',e.x,e.y-e.h-13,19,'#ff5a3c');if(e.st==='wind')txt('!',e.x,e.y-e.h-13,19,'#ffe14a');if(e.stun>0)for(let i=0;i<3;i++){const a=T_*6+i*2.1;PG(cx,starPts(e.x+Math.cos(a)*12,e.y-e.h-7+Math.sin(a)*3,3.6),'#ffd84a')}if(!e.d.boss&&e.hp<e.max)pill(e.x,e.y-e.h-13,26,4,e.hp/e.max,'#d8403a')}}
 const S=sheet(run.char).a;for(const q of ghosts)if(q.img)at(tint(q.img(),q.c),q.x,q.y+1,{d:q.d,a:.5*(1-q.t/.2)});
 if(twin){const w=twin,f=w.at>.1?S[ATK[w.k%3].an][w.at>.26?1:2]:w.mv?S.run[(w.t*20|0)%12]:S.idle[(w.t*13|0)%12];at(f(),w.x,w.y+1,{d:w.dir,a:.85,t:'#8d6fd8',ta:.5})}
 const p=P_,blink=p.inv>0&&!p.dead&&!p.act&&Math.sin(T_*34)>.2;{let d=p.dir;if(p.act&&p.act.n==='whirl'&&(p.act.t*11|0)%2)d=-d;const im=cur(p)(),st=!p.gr&&!p.act?cl(Math.abs(p.vy)/2600,0,.12):0,o={d,sx:1+p.sq-st,sy:1-p.sq+st};if(p.buff>0)at(tint(im,'#ffb52e'),p.x,p.y+2,{...o,sx:o.sx*1.1,sy:o.sy*1.07,a:.7});const q=p.grab||p.thrown?p.spin||0:0;at(im,p.x-Math.sin(q)*22,p.y-21+Math.cos(q)*22,{...o,r:q,a:blink?.45:1,...(p.fl>0?{t:'#fff',ta:.8}:{})})}
 if(p.act&&p.act.n==='roll'){cx.strokeStyle='#ffffffb0';cx.lineWidth=2;for(let i=0;i<3;i++){cx.beginPath();cx.arc(p.x-p.dir*3,p.y-13,17+i*2.5,T_*16+i*2,T_*16+i*2+1);cx.stroke()}}
 if(p.act&&p.act.n==='whirl')for(let i=0;i<4;i++){cx.strokeStyle=i%2?'#ffffffd0':'#8fe8d0d0';cx.lineWidth=3.4;cx.lineCap='round';cx.beginPath();cx.ellipse(p.x,p.y-6-i*11,24+i*5,5,0,T_*15+i*1.5,T_*15+i*1.5+2.6);cx.stroke()}
 if(p.act&&p.act.n==='upper'&&p.act.t<.45)at(G.fire,p.x+p.dir*7,p.y-60,{sx:1.5});
 if(p.dead>.4)for(let i=0;i<4;i++){const a=T_*5+i*1.57;PG(cx,starPts(p.x-p.dir*14+Math.cos(a)*14,p.y-36+Math.sin(a)*4,4),'#ffd84a')}
 for(const q of ghosts)if(q.arc)arc(q.x,q.y,q.d,34+q.t*90,1-q.t/.2);
 for(const s of shots){if(s.arc){arc(s.x,s.y,sgn(s.vx),25,.75);continue}at(G[s.g],s.x,s.y,{d:s.g==='fire'?1:sgn(s.vx),r:s.spin?s.rt*7:s.g==='fire'?(s.vx<0?-1.57:1.57):0,sx:s.g==='orb'?1+Math.sin(T_*18)*.06:1})}
 for(const b of bits)at(G[b.g],b.x,b.y,{r:b.r,a:cl((1.1-b.t)*3,0,1)});
 for(const o of orbs){if(o.c)at(G.coin,o.x,o.y,{sx:.85});else{E(cx,o.x,o.y,4.2,4.2,'#1f1728');E(cx,o.x,o.y,3.1,3.1,'#8fe0ff');E(cx,o.x-.8,o.y-1,1.2,1.2,'#fff')}}
 for(const q of parts){cx.globalAlpha=cl((q.l-q.t)/q.l*1.8,0,1);E(cx,q.x,q.y,q.s*1.05,q.s*1.05,q.c)}cx.globalAlpha=1;
 for(const q of rings){const k=q.t/.35,r=q.r*(1-(1-k)**2);cx.globalAlpha=1-k;cx.strokeStyle=q.c;cx.lineWidth=6*(1-k)+1;cx.beginPath();cx.ellipse(q.x,q.y,r,r*(q.flat?.22:1),0,0,7);cx.stroke()}cx.globalAlpha=1;
 for(const b of bolts){if(b.t<0)continue;const l=[[b.x,b.y]];let x=b.x;for(let y=b.y;y>camY-VH-10;y-=15){x+=Math.sin(b.s+y+(b.t*40|0))*8;l.push([x,y])}LN(cx,l,b.t<.1?8:4,'#ffe14a');LN(cx,l,b.t<.1?3.6:1.6,'#fff')}
 if(!p.dead)pill(p.x,p.y-61,38,7,p.hp/maxHP(),p.hp<maxHP()*.35?'#ffa03c':'#54c43a',Math.ceil(p.hp));
 for(const n of nums){cx.globalAlpha=cl((.75-n.t)*5,0,1);txt(n.v,n.x,n.y-n.t*30,n.big?14:9,n.c)}cx.globalAlpha=1;cx.restore();
 if(flashT>0){cx.fillStyle='#ffffff50';cx.fillRect(0,0,VW,VH)}}
/* ===== HUD ===== */
let hk='',bk='';
function hud(){const b=G_.boss,k=[run.lvl,run.coins,stars].join();$('xp').firstChild.style.width=cl(run.xp/xpNeed(run.lvl)*100,0,100)+'%';
 if(k!==hk){hk=k;$('lv').textContent=run.lvl;$('coins').querySelector('span').textContent=run.coins;const s=$('stars').children;for(let i=0;i<s.length;i++)s[i].className=stars>>i&1?'on':''}
 const q=JSON.stringify(run.sk)+run.char;if(q!==bk){bk=q;const g=$('bag');g.innerHTML='';const ks=[...run.order,...Object.keys(run.sk).filter(k=>SK[k].p)];for(let i=0;i<Math.max(6,ks.length);i++){const e=document.createElement('i');if(!ks[i])e.innerHTML='<svg viewBox="0 0 24 24"><path d="M7 10V8a5 5 0 0 1 10 0v2" fill="none" stroke="#aebce8" stroke-width="2.6"/><rect x="5" y="10" width="14" height="10" rx="2" fill="#aebce8"/></svg>';if(ks[i]){e.className='f'+(SK[ks[i]].p?' p':'');e.append(clone_(icon(ks[i],run.char)))}g.append(e)}}
 $('boss').hidden=!b;if(b)$('boss').querySelector('i').style.width=cl(b.hp/b.max*100,0,100)+'%';
 for(const k in cdEls){const c=P_.cd[k]||0,e=cdEls[k];e[0].style.height=c>0?cl(c/cdOf(k),0,1)*100+'%':'0';e[1].classList.toggle('rd',c<=0)}}
/* ===== layout and loop: always landscape; an upright phone gets the game turned on its side ===== */
let qual=4.6,slow=0;
function layout(){const iw=innerWidth,ih=innerHeight,up=ih>iw,touch=matchMedia('(pointer:coarse)').matches,rt=$('root').style;turned=up&&touch;$('root').classList.toggle('turned',turned);let w=iw,h=ih;
 if(turned){w=ih;h=iw;rt.transform=`translateX(${iw}px) rotate(90deg)`}else if(up){h=Math.min(ih,Math.max(300,Math.round(iw*.58)));rt.transform=`translateY(${(ih-h)/2|0}px)`}else rt.transform='none';rt.width=w+'px';rt.height=h+'px';
 VH=Math.max(204,Math.min(250,w<h*1.5?250:h>600?224:204));let z=h/VH*Math.min(2.5,window.devicePixelRatio||1);z=Math.min(z,qual);const kk=cl(h/400,.84,1.65);$('root').style.setProperty('--k',kk);Z=z;VW=w/h*VH;RES=Math.min(4.2,Math.max(2,Z));cv.width=Math.round(VW*Z);cv.height=Math.round(VH*Z);cv.style.width=w+'px';cv.style.height=h+'px';drawBG(G_.on?L_.w:0);if(L_){L_.ch={};L_.walls.forEach(q=>q.im=null)}if(P_&&G_.on)render()}
addEventListener('resize',layout);
let last=0,acc=0,tt=0;const STEP=1/60;
function titleArt(dt){tt+=dt;if(!calm)cam+=14*dt;camY=6;render();if($('title').hidden)return;const c=$('hero'),g=c.getContext('2d'),a=sheet('panda').a,idle=[...a.idle,...a.idle,...a.idle],q=[...idle,...a.p1,...a.p2,...a.p3,...a.p3.slice(1,3),...idle,...a.slash,...a.slash.slice(2),...idle,a.upper[0],a.upper[1],a.upper[1],a.upper[1],a.upper[2],a.upper[2],...idle,...a.roll,...a.roll],im=q[(calm?0:tt*14|0)%q.length](),z=8.4;g.clearRect(0,0,620,620);E(g,250,590,150,18,'#1f172838');g.drawImage(im,250-im.ax*z,588-im.ay*z,im.width/im.res*z,im.height/im.res*z)}
/* the five always-on cards move while the skill choice is open */
let ANIC=[],anT=0,anL=0;
function animCards(ts){if(ts-anL<30)return;anT+=Math.min(.1,(ts-anL)/1000);anL=ts;for(const q of ANIC)paint(q[0],anT,q[1])}
function frame(ts){requestAnimationFrame(frame);const raw=last?ts-last:16,dt=Math.min(.05,raw/1000)*(last?1:0);last=ts;/* drop the drawing size a little if the device can't keep up */if(raw<200){slow=cl(slow+(raw>27?1:-1),0,90);if(slow>=80&&qual>1.8){slow=0;qual=Math.max(1.8,Math.min(qual,Z)*.75);layout();last=0}}if(!G_.on){titleArt(dt);return}if(G_.paused){if(!calm&&!$('lvl').hidden)animCards(ts);return}
 shake=Math.max(0,shake-dt*26);flashT-=dt;if(stop>0){stop-=dt;render();return}acc+=dt;while(acc>=STEP){acc-=STEP;update(STEP);if(G_.paused||!G_.on||stop>0){acc=0;break}}if(G_.on){render();hud()}}
function boot(d){run=store.get('save');if(!run||!run.st||!run.order){const o=store.get('run');run=fresh();if(o&&o.order&&o.order.length&&o.sk){run.sk=o.sk;run.order=o.order;run.lvl=o.lvl||1;run.open=Math.min(6,(o.stage||0)*2+1)}}
 run.char='panda';$('stars').append(...[0,1,2].map(()=>clone_(G.star)));$('coins').prepend(clone_(G.coin));toTitle();if(d&&d.at!==undefined&&run.order.length){play(d.at);pause()}requestAnimationFrame(frame)}
try{window.claude?.hot?.snapshot?.(()=>G_.on&&run?{at:run.at}:{})}catch(e){}
if(window.claude?.hot?.ready)window.claude.hot.ready(boot);else boot(window.claude?.hot?.data);
