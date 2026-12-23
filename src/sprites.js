/* ===== CARTOON PAINTER: posed body parts become smooth outlined shapes, baked once per pose ===== */
const hex=h=>(h.length===4&&(h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3]),[1,3,5].map(i=>parseInt(h.substr(i,2),16)));
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t)),css=c=>`rgb(${c})`,mx=(a,b,t)=>css(mix(hex(a),hex(b),t));
const RC={};
const ramp=h=>RC[h]||(RC[h]=[mx(h,'#1c1424',.8),mx(h,'#4a3a7c',.36),h,mx(h,'#fff8e0',.42)]);
const far=h=>RC['f'+h]||(RC['f'+h]=[mx(h,'#1c1424',.84),mx(h,'#2e2450',.55),mx(h,'#2e2450',.34),mx(h,'#2e2450',.22)]);
const flat=h=>RC['_'+h]||(RC['_'+h]=[h,h,h,h]);
const rad=Math.PI/180;let RES=4,OPS=[],OX=0,OY=0,K=1,BB;
function begin(w,h,ox,oy,k=1){OPS=[];K=k;OX=OY=0;BB=[1e9,1e9,-1e9,-1e9]}
const grow=(x,y,r)=>{BB[0]=Math.min(BB[0],x-r);BB[1]=Math.min(BB[1],y-r);BB[2]=Math.max(BB[2],x+r);BB[3]=Math.max(BB[3],y+r)};
const isF=R=>R[0]===R[2];
function ell(x,y,rx,ry,R,rot=0,line=1){x=OX+x*K;y=OY+y*K;rx=Math.max(.3,rx*K);ry=Math.max(.3,ry*K);grow(x,y,Math.max(rx,ry));
  OPS.push({R,line,r:Math.min(rx,ry),p:(g,dx=0,dy=0)=>{g.beginPath();g.ellipse(x+dx,y+dy,rx,ry,rot,0,7)},hi:g=>{g.beginPath();g.ellipse(x-rx*.28,y-ry*.46,rx*.36,ry*.2,rot-.35,0,7)}})}
function cap(ax,ay,bx,by,r0,r1,R,line=1){ax=OX+ax*K;ay=OY+ay*K;bx=OX+bx*K;by=OY+by*K;r0=Math.max(.3,r0*K);r1=Math.max(.3,r1*K);grow(ax,ay,r0);grow(bx,by,r1);const L=Math.hypot(bx-ax,by-ay),a=Math.atan2(by-ay,bx-ax);
  OPS.push({R,line,r:Math.max(r0,r1),p:(g,dx=0,dy=0)=>{g.beginPath();if(L<=Math.abs(r0-r1)){g.arc((r0>r1?ax:bx)+dx,(r0>r1?ay:by)+dy,Math.max(r0,r1),0,7);return}const b=Math.acos((r0-r1)/L);g.arc(ax+dx,ay+dy,r0,a+b,a-b+Math.PI*2);g.arc(bx+dx,by+dy,r1,a-b,a+b);g.closePath()}})}
function poly(pts,R,sh=2){pts=pts.map(p=>[OX+p[0]*K,OY+p[1]*K]);pts.forEach(p=>grow(p[0],p[1],1));
  OPS.push({R,line:0,r:3,p:(g,dx=0,dy=0)=>{g.beginPath();pts.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]+dx,p[1]+dy));g.closePath()}})}
function finish(ol='#1f1728',res){res=res||RES;const m=2.6,c=document.createElement('canvas'),g=c.getContext('2d');c.width=Math.max(2,Math.ceil((BB[2]-BB[0]+m*2)*res));c.height=Math.max(2,Math.ceil((BB[3]-BB[1]+m*2)*res));c.ax=-BB[0]+m;c.ay=-BB[1]+m;c.res=res;g.setTransform(res,0,0,res,c.ax*res,c.ay*res);g.lineJoin=g.lineCap='round';
  if(ol){g.strokeStyle=g.fillStyle=ol;g.lineWidth=2;for(const o of OPS){o.p(g);g.stroke();g.fill()}}
  for(const o of OPS){const R=o.R;if(o.line){o.p(g);g.strokeStyle=R[0];g.lineWidth=1;g.stroke()}
    if(isF(R)||o.r<1.1){o.p(g);g.fillStyle=R[2];g.fill();continue}
    g.save();o.p(g);g.clip();g.fillStyle=R[1];g.fill();const d=Math.min(3.4,o.r*.42);o.p(g,-d*.75,-d*.8);g.fillStyle=R[2];g.fill();if(o.hi&&o.r>3.2){o.hi(g);g.fillStyle=R[3];g.globalAlpha=.3;g.fill()}g.restore()}
  OPS=[];return c}

/* ===== POSES: near arm/elbow, far arm/elbow, near leg/knee, far leg/knee, lean (degrees; 0 = down, + = forward) ===== */
const po=(s,o={})=>{const v=s.split(' ').map(Number);return Object.assign({a:v[0],e:v[1],A:v[2],E:v[3],l:v[4],k:v[5],L:v[6],Q:v[7],n:v[8],y:0,h:0,m:0},o)};
const cyc=(n,f)=>Array.from({length:n},(_,i)=>f(i/n*Math.PI*2,i));
const gait=(amp,lean,arm,e,n=12)=>cyc(n,(t,i)=>{const s=Math.sin(t),c=Math.cos(t);return po([-arm*s+8,e,arm*s+8,e,amp*s+6,-14-amp*1.15*Math.max(0,c),-amp*s+6,-14-amp*1.15*Math.max(0,-c),lean].join(' '),{y:-Math.abs(s)*(amp>38?2:.6),w:t})});
const ANIM={
  idle:cyc(12,(t,i)=>po([28+3*Math.sin(t),92,46+3*Math.sin(t),86,16,-14,-16,-14,4+1.5*Math.sin(t)].join(' '),{by:Math.sin(t)*.7,w:t})),
  run:gait(48,16,52,84),walk:gait(28,6,24,58),
  jump:[po('70 60 110 40 62 -88 4 -40 8',{y:-3})],
  fall:[po('118 34 138 30 34 -50 -18 -44 2',{y:-2})],
  p1:[po('30 100 -30 110 18 -14 -18 -14 -4'),po('20 110 90 2 30 -22 -30 -8 16'),po('20 110 86 8 28 -20 -28 -8 14'),po('28 96 60 60 18 -14 -18 -14 6')],
  p2:[po('-50 90 40 90 14 -14 -22 -14 -8'),po('88 6 10 100 36 -30 -34 -6 24'),po('94 4 10 100 34 -28 -32 -6 22'),po('50 70 40 90 18 -14 -18 -14 8')],
  p3:[po('-20 60 60 60 50 -90 -10 -10 -4'),po('-60 20 70 60 98 0 -14 -8 -26'),po('-60 20 70 60 92 -4 -14 -8 -24'),po('10 60 50 70 40 -60 -14 -12 -4')],
  upper:[po('-30 70 40 90 40 -80 -10 -80 20'),po('168 6 -20 60 20 -40 -14 -30 -8',{y:-1}),po('174 2 -30 50 44 -80 -8 -30 -10',{y:-2})],
  tuck:[po('120 60 130 60 70 -110 58 -110 10',{y:-6})],
  slam:[po('158 10 166 10 10 -6 -4 -6 0',{y:0})],
  land:[po('60 20 -60 -20 60 -100 -50 -40 24')],
  slash:[po('205 30 60 70 20 -20 -20 -14 -10',{s:1}),po('120 10 30 80 40 -34 -36 -8 16',{s:1}),po('62 4 0 80 44 -38 -38 -8 26',{s:1}),po('16 0 0 80 42 -38 -36 -8 26',{s:1})],
  throw:[po('200 60 70 30 20 -16 -22 -14 -12'),po('86 4 -10 60 36 -28 -32 -8 20'),po('50 20 0 60 30 -24 -28 -8 16')],
  cast:[po('-10 110 0 110 24 -20 -24 -14 -8'),po('88 4 80 4 38 -32 -32 -8 14'),po('86 6 78 6 36 -30 -30 -8 12')],
  roar:[po('10 80 30 70 20 -20 -20 -14 14',{h:14}),po('-58 -24 66 40 30 -30 -30 -16 -12',{h:-22,m:1}),po('-64 -20 70 36 30 -30 -30 -16 -14',{h:-26,m:1})],
  spin:[po('90 0 -90 0 84 0 -6 -8 -6',{y:-3}),po('60 60 -50 60 20 -30 0 -30 0',{y:-3})],
  hurt:[po('-30 40 60 40 20 -10 -10 -30 -24',{h:-14,z:1})],
  ko:[po('-120 10 -60 20 60 -50 84 -20 -80',{h:10,z:1})],
  wind:[po('-60 80 60 70 24 -24 -26 -14 -14',{m:.5}),po('-66 84 60 70 26 -26 -26 -14 -17',{m:.8})],
  swipe:[po('100 8 20 90 44 -36 -36 -8 26',{m:1}),po('60 10 20 90 42 -34 -34 -8 28',{m:1})],
  charge:gait(52,44,30,70,8).map(p=>(p.h=16,p)),
  lunge:[po('50 40 70 30 62 -30 -50 -10 38',{m:1,y:-2}),po('50 40 70 30 60 -28 -52 -10 40',{m:0,y:-1})],
  fly:cyc(10,(t,i)=>po('0 0 0 0 20 -50 0 -50 14',{y:0,f:Math.sin(t),w:t}))
};

/* ===== SPECIES ===== */
const C={red:'#d8364a',gold:'#f2b632',bone:'#f3e6c8',blk:'#2c2838',wht:'#f4efe6'};
let hx,hy,ht;
const HS=1.08;
const hp_=(x,y)=>{const c=Math.cos(ht),q=Math.sin(ht);x*=HS;y*=HS;return[hx+x*c-y*q,hy+x*q+y*c]};
const hE=(x,y,rx,ry,R,rot=0,l=1)=>{const p=hp_(x,y);ell(p[0],p[1],rx*HS,ry*HS,R,rot+ht,l)};
const hC=(x,y,x2,y2,a,b,R,l=1)=>{const p=hp_(x,y),q=hp_(x2,y2);cap(p[0],p[1],q[0],q[1],a*HS,b*HS,R,l)};
const dot=(x,y,r,c,ry)=>hE(x,y,r,ry||r,flat(c),0,0);
const INK='#1f1728';
/* big shiny eyes; happy closed ones when dizzy */
let EZ=0,BR=0,SK_='#fff';
const eye=(x,y,r=1.9)=>{r*=.98;if(EZ){hC(x-r,y+.6,x,y-.7,.5,.5,flat(INK),0);hC(x,y-.7,x+r,y+.6,.5,.5,flat(INK),0);return}
  dot(x,y,r*1.02+.45,INK,r*1.2+.45);dot(x,y,r*1.02,'#ffffff',r*1.2);dot(x+r*.26,y+r*.16,r*.66,INK,r*.84);dot(x+r*.5,y-r*.3,r*.26,'#ffffff');
  const q=x<4.4?1:-1,k=BR;hC(x-q*r*1.25,y-r*(1.75+k*.35),x+q*r*1.05,y-r*(1.75-k*.75),.55,.85,flat(INK),0)};
const cheek=()=>{};
const smile=(x,y,w,m)=>{if(m){dot(x,y+.8,w*.8,'#b8405e',w*.72);dot(x,y+1.6,w*.45,'#ff9db4',w*.3)}else{hC(x-w,y,x-w*.4,y+.9,.45,.45,flat(INK),0);hC(x-w*.4,y+.9,x+w*.4,y+.9,.45,.45,flat(INK),0);hC(x+w*.4,y+.9,x+w,y,.45,.45,flat(INK),0)}};
const HEAD={
  panda(p){const k=ramp('#2f2b38'),w=ramp('#ffffff'),r=ramp('#d23c3c'),v=Math.sin((p.w||0)*1.05)*1.6;
    hC(-9,-5,-15,-4+v,1.8,1.2,far('#d23c3c'));hC(-9,-4,-13,-v,1.7,1.1,r);
    hE(5.5,-8.4,3.2,3.1,far('#2f2b38'));hE(-6,-8,3.9,3.7,k);hE(.6,3,12.2,8,w);hE(0,0,11.2,9.6,w,0,0);
    hC(-10,-5.2,9.4,-6,1.4,1.4,r);
    hE(1.8,.4,3,3.5,flat('#2f2b38'),.4,0);hE(8.2,.2,2.2,3.1,flat('#2f2b38'),-.3,0);
    if(EZ){[[1.8,1.5],[8.2,1.2]].forEach(q=>{hC(q[0]-q[1],.9,q[0],-.3,.5,.5,flat('#fff'),0);hC(q[0],-.3,q[0]+q[1],.9,.5,.5,flat('#fff'),0)})}
    else{dot(2.2,.3,1.75,'#ffffff',2);dot(8.3,.2,1.4,'#ffffff',1.75);dot(2.7,.6,1.05,'#3c6b3a',1.35);dot(8.6,.5,.9,'#3c6b3a',1.2);dot(2.8,.7,.62,INK,.8);dot(8.7,.6,.55,INK,.7);dot(3.1,.1,.35,'#ffffff');dot(8.9,0,.3,'#ffffff')}
    dot(5.6,3.1,1.3,INK,.9);smile(5.6,4.6,1.7,p.m);cheek(-1.4,4.4);cheek(9.6,3.8)},
  rhino(p,s){const f=ramp(s.fur),b=ramp('#fff0cc');
    hE(1.5,-8.6,2.1,3,far(s.fur));hE(0,0,10,9,f);hE(6.8,3,6.6,5.4,f);hE(-5,-8,2.7,3.6,f,-.3);dot(-5,-7.6,1.3,'#ffb0c4',1.9);
    hC(11.4,-.6,14.4,-6,2.9,1.3,b);hC(6.6,-4.6,7.6,-7.4,1.8,1,b);
    eye(2.6,-1,2.1);dot(11.8,3,.8,INK);smile(8.6,5,1.9,p.m);cheek(1.8,3.6);
    if(s.crown){for(const q of[-4,0,4])hC(q-1,-9.4,q-1,-13,1.7,.9,ramp('#ffc93c'));hC(-5.6,-9,4,-9.4,1.7,1.7,ramp('#ffc93c'),0);dot(-1,-9.2,1,'#ff5f7a')}},
  monkey(p,s){const f=ramp(s.fur),t=ramp(s.skin);
    hE(-7,.4,4.2,4.4,f);hE(-7.2,.6,2.6,2.8,t,0,0);hC(-1,-8,.6,-11.6,1.8,1,f);hC(-3,-8,-4.4,-11,1.7,1,f);hE(0,-.6,9.2,8.8,f);
    hE(2.2,-1,3.6,4,t,0,0);hE(6.6,-1,3,3.8,t,0,0);hE(5,3.4,5.4,3.9,t,0,0);
    eye(2.4,-1,1.9);eye(7.4,-1.2,1.6);dot(5.8,2.2,.9,'#a8684a',.6);smile(5.4,4,2.2,p.m);cheek(.6,3);cheek(9,2.8);
    if(s.crown){hC(-9,-6.4,8.6,-6.6,1.6,1.6,ramp('#a5342e'));hC(-9,-6,-15,-3,1.5,.8,ramp('#a5342e'));dot(3,-6.8,1.5,'#e0a52e')}},
  croc(p,s){const f=ramp(s.fur),o=(p.m||0)*3.6;
    hC(1,4,11,4.6+o,3.8,2.9,ramp(s.belly));if(o>1)hC(4,3.4,10.6,3+o*.6,1.5,1.3,flat('#d8607c'),0);
    hE(-1,-.4,8.6,8,f);hC(4,.4,12.4,1.4,4.8,3.9,f);hE(9.4,5,1,1.3,flat('#ffffff'),0,0);hE(13,4.6,.9,1.2,flat('#ffffff'),0,0);
    hE(1.4,-5.6,3.6,3.5,f);eye(1.8,-4.6,2.1);dot(14,-1.4,.8,INK);cheek(4.4,1.8);
    [[-3.6,-7],[-7.4,-3.6],[-8.6,.8]].forEach(q=>hE(q[0]-.8,q[1]-.8,2.1,2.1,ramp(s.spike)))},
  toad(p,s){const f=ramp(s.fur),b=ramp(s.belly);
    hE(6.4,-6.8,3.5,3.5,far(s.fur));hE(3,4.6,8.4,4.4,b);hE(0,0,12,8,f);
    hE(-1,-6.8,4.2,4.2,f);eye(-.4,-6.8,2.4);eye(6.8,-6.8,2);
    smile(4.6,1.6,p.m?3.2:4.6,p.m);cheek(-2.4,2.2);cheek(10,1.8);dot(-7.4,-2,1.8,s.spike,1.5);dot(-5,1.4,1.1,s.spike);dot(3,-2.8,1.1,s.spike)},
  bat(p,s){const f=ramp(s.fur);
    hC(4,-5,6,-11.6,3,1.3,far(s.fur));hC(-4,-5,-6,-12,3.4,1.4,f);hC(-4.4,-6.4,-5.6,-10.6,1.5,.7,flat('#ff9db4'),0);
    hE(0,0,8.8,8.2,f);hE(4,2.6,4.4,3.4,ramp('#e8d4ff'),0,0);
    eye(1,-1,2.2);eye(6.6,-1.2,1.8);smile(4.2,3,1.8,p.m);if(!p.m)dot(5.2,4.6,.55,'#ffffff',.9);cheek(-1.6,2.8);cheek(8,2.4)}
};
HEAD.hydra=(p,s)=>{const x=hx,y=hy,t=ht;cap(x-6,y+8,x-5,y-8,4,3.8,far(s.fur));hx-=6;hy-=15;ht-=.16;HEAD.croc({...p,m:p.m?0:.5},s);hx=x;hy=y;ht=t;HEAD.croc(p,s)};

const base={th:5.8,sh:5.6,lr:3.7,to:8.6,tr:7.7,ua:6.3,fa:6.1,ar:3.3,hd:10.6,hf:1.8,k:1,brow:1};
const SP={
  panda:{...base,head:'panda',brow:.3,fat:1,tr:8.8,ar:3.9,lr:4.5,th:7,sh:6.8,ua:8.6,fa:8.4,to:10,hd:11.4,hf:2.4,limb:'#2f2b38',leg:'#2f2b38',fur:'#2f8c86',belly:'#48a89c',lapel:'#f2d9a0',pants:'#34496b',belt:'#d23c3c',fist:'#3a3546',wrap:'#e9dcc0',shoe:'#4a3328'},
  monkey:{...base,head:'monkey',tr:6,ua:7,fa:6.8,ar:2.8,hd:9.8,fur:'#8a5234',limb:'#8a5234',leg:'#8a5234',skin:'#e6bd8c',belly:'#d9ab78',pants:'#6b4f8f',belt:'#e0a52e',fist:'#e0b482',wrap:'#b03c34',tail:'thin'},
  rhino:{...base,head:'rhino',lr:4.5,to:9.4,tr:10.2,ua:7,fa:6.6,ar:4.5,hd:11,hf:4.4,fur:'#76879c',limb:'#76879c',leg:'#76879c',belly:'#a3b0bd',pants:'#8f4a2e',belt:'#d9a53a',fist:'#6a7a8f',wrap:'#5c4234'},
  croc:{...base,head:'croc',lr:3.9,to:8.8,tr:7.9,ua:6.4,fa:6.2,ar:3.4,hd:10.2,hf:2,fur:'#5f9440',limb:'#5f9440',leg:'#5f9440',belly:'#ddd08c',pants:'#3f5478',belt:'#c9932e',fist:'#6fa54c',wrap:'#7a4a30',spike:'#c97a2e',tail:'thick',back:1},
  toad:{...base,head:'toad',th:4.8,sh:4.6,lr:3.9,to:5.8,tr:9.4,ua:5.8,fa:5.6,ar:3.1,hd:9.2,hf:1.8,fur:'#a3607e',limb:'#a3607e',leg:'#a3607e',belly:'#e6cfa0',pants:'#a3607e',fist:'#b5708e',wrap:'#4f7a4a',spike:'#e0b83c'},
  bat:{...base,head:'bat',th:3.4,sh:3.2,lr:2.3,to:5.4,tr:5.4,ua:0,fa:0,ar:0,hd:8.4,fur:'#5f5a8c',limb:'#5f5a8c',leg:'#5f5a8c',belly:'#928cb8',pants:'#5f5a8c',wing:'#a8506a'}
};
SP.warlord={...SP.rhino,k:1.5,fur:'#7f6c94',limb:'#7f6c94',leg:'#7f6c94',belly:'#aa9abc',fist:'#74628a',pants:'#a5342e',belt:'#e0a52e',wrap:'#c9932e',crown:1};
SP.gorilla={...SP.monkey,k:1.55,lr:4.3,to:10,tr:9.8,ua:8.2,fa:8,ar:4.6,hd:9.8,hf:3.6,fur:'#4f5870',limb:'#4f5870',leg:'#4f5870',skin:'#b0b4c0',belly:'#7d869c',fist:'#454d63',pants:'#c97a2e',belt:'#a5342e',wrap:'#a5342e',tail:0,crown:1};
SP.hydra={...SP.croc,head:'hydra',k:1.5,to:10.4,tr:9.4,ar:4.1,lr:4.5,hf:3.4,fur:'#2f857c',limb:'#2f857c',leg:'#2f857c',belly:'#ddd08c',fist:'#3a978d',pants:'#5a3a6b',belt:'#e0a52e',wrap:'#5a3a6b',spike:'#cf5a3a'};

const D=a=>[Math.sin(a*rad),Math.cos(a*rad)];
function limb(x,y,a,e,l1,l2,r,Ru,Rl,Re,foot){
  const d=D(a),m=[x+d[0]*l1,y+d[1]*l1],f=D(a+e),q=[m[0]+f[0]*l2,m[1]+f[1]*l2];
  cap(x,y,m[0],m[1],r*1.08,r,Ru);cap(m[0],m[1],q[0],q[1],r,r*.86,Rl);
  if(foot)ell(q[0]+r*.45,q[1]+r*.25,r*1.35,r*.85,Re);else ell(q[0]+f[0]*r*.5,q[1]+f[1]*r*.5,r*1.36,r*1.28,Re);
  return[q[0],q[1],a+e]}
const reach=(a,e,l1,l2)=>{const d=D(a),f=D(a+e);return d[1]*l1+f[1]*l2};
function drawBody(s,p){
  const lean=p.n*rad,sL=Math.sin(lean),cL=Math.cos(lean);
  let low=Math.max(reach(p.l,p.k,s.th,s.sh),reach(p.L,p.Q,s.th,s.sh))+s.lr,ch=-cL*s.to+s.tr*.9;
  low=Math.max(low,s.tr*.85,ch);const X=-sL*2,Y=-low+(p.y||0);
  const cx=X+sL*s.to,cy=Y-cL*s.to+(p.by||0);
  /* tail */
  if(s.tail==='thin'){const w=Math.sin((p.w||0))*2;let a=[X-3,Y];[[-9,2],[-15,-2+w],[-16,-9+w],[-12,-13+w]].forEach((q,i)=>{const b=[X+q[0],Y+q[1]];cap(a[0],a[1],b[0],b[1],1.9-i*.2,1.7-i*.2,ramp(s.fur),0);a=b})}
  if(s.tail==='thick'){const w=Math.sin((p.w||0))*1.5;cap(X-4,Y,X-14,Y+4+w,5,3,ramp(s.fur));cap(X-14,Y+4+w,X-22,Y+1-w,3,.7,ramp(s.fur),0)}
  if(s.wing){const f=p.f||0,R=far(s.wing),t=-10*f;poly([[cx,cy],[cx+12,cy-12+t],[cx+20,cy-4+t*1.6],[cx+16,cy+5+t],[cx+8,cy+3],[cx+2,cy+7]],R);}
  const fl=far(s.leg),fp=far(s.pants),fa=far(s.limb),fw=far(s.wrap||s.limb),fs=far(s.shoe||s.leg),ff=far(s.fist||s.limb);
  if(!s.wing)limb(cx+3,cy+1.4,p.A,p.E,s.ua,s.fa,s.ar,fa,fw,ff);
  limb(X+2.2,Y,p.L,p.Q,s.th,s.sh,s.lr,fp,fl,fs,1);
  limb(X-1.6,Y,p.l,p.k,s.th,s.sh,s.lr,ramp(s.pants),ramp(s.leg),ramp(s.shoe||s.leg),1);
  if(s.back)[.15,.5,.85].forEach(t=>{const bx=X+(cx-X)*t-cL*s.tr*.8,by=Y+(cy-Y)*t-sL*s.tr*.8;ell(bx-1.4,by-1.2,2.3,2.3,ramp(s.spike))});
  if(s.fat){/* round belly hanging over the belt, with the shirt riding up */
    ell(X-.4,Y+1.6,11,7,ramp(s.pants),lean*.5);cap(X-9.6,Y-.6,X+11,Y+.8,1.5,1.5,ramp(s.belt),0);
    const bx=X+cL*2.6+sL*3.4,by=Y-cL*3.6+sL*2;ell(bx+.6,by+.4,13,10.8,ramp('#ffffff'),lean*.6);ell(bx+7,by+4.4,.9,.8,flat('#8c84a6'),0,0);
    cap(X+sL*8+cL*.6,Y-cL*8+sL*.6,cx,cy,11.6,s.tr,ramp(s.fur));ell(X+sL*8.6+cL*5,Y-cL*9+sL*5,6.4,5.2,ramp(s.belly),lean,0)}
  else cap(X,Y,cx,cy,s.tr*.94,s.tr,ramp(s.fur));
  if(!s.fat)ell((X+cx)/2+cL*s.tr*.34,(Y+cy)/2+sL*2,s.tr*.6,s.to*.62+1,ramp(s.belly),lean,0);
  if(s.sheen)cap(cx-cL*s.tr*.6,cy-sL*s.tr*.6-.5,cx+cL*s.tr*.7,cy+sL*s.tr*.7-.5,2.7,2.4,ramp(s.sheen),0);
  if(s.belt&&!s.fat){ell(X,Y+1,s.tr*.98,s.lr*1.0,ramp(s.pants),lean,0);cap(X-cL*s.tr*.84,Y-1.8-sL*s.tr*.8,X+cL*s.tr*.84,Y-1.8+sL*s.tr*.8,1.1,1.1,ramp(s.belt),0)}
  if(s.scarf){const w=Math.sin((p.w||0)*1.05)*1.5;cap(cx-4,cy-3,cx-14,cy-2+w,1.9,1,ramp(s.scarf));cap(cx-5,cy-4.5,cx+5,cy-3.5,2.3,2.3,ramp(s.scarf))}
  const nk=lean*.7;hx=cx+Math.sin(nk)*s.hd+s.hf;hy=cy-Math.cos(nk)*s.hd;ht=(p.h||0)*rad+lean*.25;
  if(s.lapel){cap(cx+cL*s.tr*.15,cy-3,X+cL*s.tr*.62,Y-2.6,1.1,1.1,ramp(s.lapel),0)}
  EZ=p.z||0;BR=s.brow;HEAD[s.head](p,s);EZ=0;
  if(s.wing){const f=p.f||0,t=-12*f,R=ramp(s.wing);poly([[cx,cy-1],[cx-12,cy-13+t],[cx-24,cy-6+t*1.7],[cx-20,cy+4+t*1.2],[cx-13,cy+1+t*.4],[cx-9,cy+8],[cx-3,cy+4]],R);cap(cx,cy,cx-12,cy-13+t,1.6,1.2,ramp(s.fur));cap(cx-12,cy-13+t,cx-24,cy-6+t*1.7,1.2,.6,ramp(s.fur),0);return}
  if(p.s){const h=[cx-2,cy+1],d=D(p.a),f=D(p.a+p.e),q=[h[0]+d[0]*s.ua+f[0]*s.fa,h[1]+d[1]*s.ua+f[1]*s.fa];cap(q[0]+f[0]*4,q[1]+f[1]*4,q[0]+f[0]*22,q[1]+f[1]*22,2.3,1.7,ramp('#c9d8e2'));cap(q[0]+f[0]*4-f[1]*3.4,q[1]+f[1]*4+f[0]*3.4,q[0]+f[0]*4+f[1]*3.4,q[1]+f[1]*4-f[0]*3.4,1.2,1.2,ramp(C.gold))}
  limb(cx-2.4,cy+1,p.a,p.e,s.ua,s.fa,s.ar,ramp(s.limb),ramp(s.wrap||s.limb),ramp(s.fist||s.limb));
  if(s.pad){ell(cx-2.6,cy-1,s.ar*1.5,s.ar*1.25,ramp(s.pad));cap(cx-3,cy-s.ar*1.2,cx-4,cy-s.ar*2.6,1.6,.4,ramp(C.bone))}
}
/* curled-up rolling ball, 8 rotations */
function drawBall(s,name,t){
  const y=-15,R=(a,r)=>[Math.cos(a+t)*r,y+Math.sin(a+t)*r],e=(a,r,rx,ry,c,l=0)=>{const p=R(a,r);ell(p[0],p[1],rx,ry,ramp(c),a+t,l)},d=(a,r,q,c)=>{const p=R(a,r);ell(p[0],p[1],q,q,flat(c),0,0)};
  if(name==='panda'){e(-1,14,3.6,3.6,'#2f2b38');e(-2.2,14,3.6,3.6,'#2f2b38')}
  ell(0,y,15,15,ramp(name==='panda'?'#ffffff':s.fur));e(1.9,9.4,5.4,8,s.pants);e(2.9,8.8,4.6,6,s.limb);e(.9,9.4,5,6.6,s.leg);e(.5,12,3,3.4,s.fist);
  if(name==='panda'){d(-1.05,6,2.7,'#2f2b38');d(-2.1,6,2.7,'#2f2b38');d(-1,6.2,1.2,'#ffffff');d(-2.15,6.2,1.2,'#ffffff');d(-1.57,2.4,1.4,INK)}
}
function bake(name){
  const s=SP[name],k=s.k,w=Math.ceil(100*k),h=Math.ceil(84*k),ox=Math.round(46*k),oy=Math.round(74*k),o={w,h,ox,oy,a:{}};
  const pl=name==='panda',list=pl?['idle','run','jump','fall','p1','p2','p3','upper','tuck','slam','land','slash','throw','cast','roar','spin','hurt','ko']:name==='bat'?['fly','hurt','ko']:['idle','walk','jump','wind','swipe','throw','charge','lunge','slam','land','roar','hurt','ko'];
  const lz=q=>{const f=()=>f.c||(begin(0,0,0,0,k),q(),f.c=finish());return f};
  for(const n of list)o.a[n]=ANIM[n].map(p=>lz(()=>drawBody(s,p)));
  if(pl)o.a.roll=Array.from({length:16},(_,i)=>lz(()=>drawBall(s,name,i/16*Math.PI*2)));
  return o}
const SHEET={};const sheet=n=>SHEET[n]||(SHEET[n]=bake(n));
const dropFrames=keep=>{for(const n in SHEET)if(!keep.includes(n))delete SHEET[n]};
function tint(im,col){im.tn=im.tn||{};if(!im.tn[col]){const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.ax=im.ax;c.ay=im.ay;c.res=im.res;const x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);im.tn[col]=c}return im.tn[col]}

/* ===== small things and skill icons ===== */
const mini=(w,h,f,k=1)=>{begin(w,h,0,0,k);f();return finish('#1f1728',5)};
const flame=(x,y,s)=>{ell(x,y,4*s,4.6*s,ramp('#ff7a4a'));cap(x-1*s,y-2*s,x+2*s,y-9*s,3*s,.4,ramp('#ff7a4a'),0);ell(x,y+1*s,2.6*s,3*s,ramp('#ffa524'),0,0);ell(x,y+2*s,1.3*s,1.6*s,flat('#fff2a8'),0,0)};
const bolt=(x,y,s,c='#ffe14a')=>poly([[x+3*s,y-10*s],[x-5*s,y+1.5*s],[x-.5*s,y+1.5*s],[x-3*s,y+10*s],[x+6*s,y-2.5*s],[x+1*s,y-2.5*s]],ramp(c),3);
const arrow=(a,col)=>{const d=[Math.cos(a),Math.sin(a)];cap(-d[0]*6,-d[1]*6,d[0]*4,d[1]*4,2,2,ramp(col));poly([[d[0]*10,d[1]*10],[d[0]*3-d[1]*6,d[1]*3+d[0]*6],[d[0]*3+d[1]*6,d[1]*3-d[0]*6]],ramp(col),3)};
const fist=(x,y,c)=>{ell(x,y,6,5.4,ramp(c));for(let i=0;i<4;i++)ell(x+4.4,y-3.9+i*2.6,2.5,1.5,ramp(c));cap(x-2,y+1,x+3,y+2.4,1.7,1.5,ramp(c))};
const I={
  attack:()=>{fist(0,0,'#ffffff');cap(-9,0,-6,0,3.4,3.6,ramp('#ffc93c'))},
  jump:()=>arrow(-Math.PI/2,'#f4efe6'),
  slash:()=>{cap(-3,3,9,-9,2.2,.8,ramp('#c9d8e2'));cap(-6,0,0,6,1.4,1.4,ramp(C.gold));cap(-4,4,-8,8,1.6,1.6,ramp('#8a4b32'))},
  stomp:()=>{ell(0,-2,5.4,6,ramp('#d49a5c'));for(let i=-1;i<2;i++)ell(i*3.8,4,2,2.2,ramp('#ff9db4'));cap(-10,9,-5,7.6,.8,.8,flat('#ffe14a'),0);cap(10,9,5,7.6,.8,.8,flat('#ffe14a'),0);cap(-9,4,-7,1,.7,.7,flat('#ffe14a'),0);cap(9,4,7,1,.7,.7,flat('#ffe14a'),0)},
  upper:()=>{flame(0,-1,1.25);ell(0,5,5,4.4,ramp('#f4efe6'));for(let i=0;i<3;i++)ell(-3+i*3,1.4,1.6,2,ramp('#f4efe6'))},
  spear:()=>{cap(-9,9,5,-5,1.7,1.5,ramp('#5cae4c'));dot2(-5,5);dot2(0,0);poly([[10,-10],[2,-6],[6,-2]],ramp('#e8f0c0'),3)},
  chi:()=>{ell(0,0,9,9,ramp('#2f9fd8'));ell(0,0,6,6,ramp('#7fe0f0'),0,0);ell(-1,-1,3,3,flat('#fff'),0,0)},
  thunder:()=>{ell(-4,-6,4.6,3.4,ramp('#8d86b8'));ell(3,-7,5.4,4,ramp('#a9a4d0'));bolt(0,2,.85)},
  whirl:()=>{[[-7,9],[-3,7.4],[1,5.6],[5,3.6],[8.4,1.6]].forEach((q,i)=>ell(i%2?1:-1,-q[0],q[1],2,ramp(i%2?'#8fe0c8':'#d8fff0')))},
  ice:()=>{for(let i=0;i<3;i++){const a=i*Math.PI/3+.52;cap(-Math.cos(a)*9,-Math.sin(a)*9,Math.cos(a)*9,Math.sin(a)*9,1.3,1.3,ramp('#a8ecff'))}ell(0,0,3,3,ramp('#eafcff'))},
  dash:()=>{for(let i=0;i<3;i++)cap(-10+i*2,-5+i*5,-2+i,-5+i*5,1,1,ramp('#8a5fd0'));poly([[10,0],[0,-8],[3,0],[0,8]],ramp('#c89cff'),3)},
  roar:()=>{ell(-4,0,5.4,6.6,ramp('#ff6f8c'));cap(-6,-5,-3,-5,1,.8,flat('#fff'),0);cap(-6,5,-3,5,1,.8,flat('#fff'),0);[4,7.4,10.4].forEach((x,i)=>{cap(x,-2-i*2.4,x+1,0,.9,.9,ramp('#ffb52e'));cap(x+1,0,x,2+i*2.4,.9,.9,ramp('#ffb52e'))})},
  yuzu:()=>{ell(2,3,6.4,6,ramp('#ffa524'));ell(5,-3.6,2.6,1.4,ramp('#4fa64a'),-.4);cap(-9,-10,-4,-4,.8,1.2,flat('#ffe08a'),0);cap(-3,-11,0,-6,.7,1,flat('#ffe08a'),0)},
  spring:()=>{ell(0,6,10,4.6,ramp('#7a6f88'));ell(0,5,7.4,2.8,ramp('#6fd8d8'),0,0);[-4,0,4].forEach((x,i)=>{cap(x,0,x+1.6,-3,.9,.9,flat('#fff'),0);cap(x+1.6,-3,x,-7+(i%2)*-2,.9,.7,flat('#fff'),0)})},
  clone:()=>{const q=(x,c)=>{ell(x,5.6,5,4.4,ramp(c));ell(x-3,-7,2,2,ramp(c));ell(x+3,-7,2,2,ramp(c));ell(x,-2,5.4,5,ramp(c))};q(4,'#8d6fd8');q(-3,'#f4efe6');ell(-5,-2,1.2,1.5,flat(C.blk),0,0);ell(-1,-2,1.2,1.5,flat(C.blk),0,0)},
  fur:()=>{poly([[0,-11],[9,-7],[8,3],[0,11],[-8,3],[-9,-7]],ramp('#7f8aa6'),2);poly([[0,-8],[0,8],[-6,2],[-6.4,-5]],ramp('#c3cbdc'),2)},
  nibble:()=>{const h=ramp('#ff6f8c');ell(-4.4,-3,5.2,5.2,h);ell(4.4,-3,5.2,5.2,h,0,0);poly([[-9.2,-1],[9.2,-1],[0,10]],h,2);ell(-5,-4.6,1.8,1.8,flat('#ffffff'),0,0)},
  swift:()=>{ell(3,5,7,3.4,ramp(C.red));cap(0,-7,0,3,3.4,3.6,ramp(C.red));cap(-4,8.4,9,8.4,1.2,1.2,ramp('#f4efe6'));cap(-10,-3,-5,-3,.8,.8,flat('#fff'),0);cap(-11,1,-6,1,.8,.8,flat('#fff'),0)},
  cloud:()=>{ell(-5,5,4.4,3.4,ramp('#dff0f4'));ell(4,5,5.4,3.6,ramp('#dff0f4'));ell(0,3.4,4.4,4,ramp('#dff0f4'),0,0);poly([[0,-11],[-6,-4],[6,-4]],ramp('#6fd86a'),3);cap(0,-4,0,-2,2,2,ramp('#6fd86a'),0)},
  fists:()=>{cap(-10,1,-6,1,4,4.4,ramp('#8a4b32'));fist(0,0,'#f2b632')}
};
function dot2(x,y){cap(x-1.6,y-1.6,x+1.6,y+1.6,.6,.6,flat('#2f6b34'),0)}
const IC={};let icon=(...a)=>icon0(...a);function icon0(n,char){const k=n+(char||'');if(IC[k])return IC[k];if(n==='roll'){begin();drawBall(SP[char],char,0);return IC[k]=finish('#1f1728',5)}return IC[k]=mini(28,28,I[n])}
const G={
  banana:mini(16,16,()=>{cap(-4,-3,0,3,1.6,2.4,ramp('#ffd83c'));cap(0,3,5,1,2.4,1,ramp('#ffd83c'),0)}),
  rock:mini(0,0,()=>{ell(0,0,11,10,ramp('#7d7a84'));ell(-3,-3.6,3,1.8,flat('#a5a2ac'),-.4,0);cap(2,1,6,4,.6,.6,flat('#3a3742'),0);cap(2,1,3,-4,.5,.5,flat('#3a3742'),0)}),
  acid:mini(14,14,()=>{ell(0,0,4.4,4.4,ramp('#9fe03c'));ell(-1,-1,1.4,1.4,flat('#f0ffc0'),0,0)}),
  fire:mini(20,22,()=>flame(0,2,.9)),
  yuzu:mini(0,0,()=>{poly([[-3,-24],[-7,-6],[-6,2],[6,2],[7,-6],[3,-16],[0,-10]],ramp('#e8552a'));poly([[-1,-17],[-4,-5],[4,-5],[2,-11]],flat('#ffc23c'));ell(0,1,6.4,6,ramp('#6b4a42'));ell(-2,-1,2,1.4,flat('#ff9a3c'),0,0);cap(1,3,3.4,1,.6,.6,flat('#ff9a3c'),0)}),
  spear:mini(44,12,()=>{cap(-18,0,13,0,1.7,1.5,ramp('#5cae4c'));[-12,-4,4].forEach(x=>cap(x,-1.4,x,1.4,.5,.5,flat('#2f6b34'),0));poly([[20,0],[11,-4],[11,4]],ramp('#e8f0c0'),3)}),
  orb:mini(34,34,()=>{ell(0,0,14,14,ramp('#2f9fd8'));ell(0,0,10,10,ramp('#7fe0f0'),0,0);ell(-1,-1,5.6,5.6,flat('#f4ffff'),0,0)}),
  bun:mini(20,16,()=>{ell(0,1,7,5.4,ramp('#fff1dc'));cap(-1,-3,1,-3,1,1,flat('#d9a87c'),0);cap(-4,0,-2.4,-2.4,.5,.5,flat('#d9a87c'),0);cap(4,0,2.4,-2.4,.5,.5,flat('#d9a87c'),0)}),
  crate:mini(26,26,()=>{poly([[-11,-10],[11,-10],[11,11],[-11,11]],ramp('#a8693c'),2);[-10,0,10].forEach(y=>cap(-10,y,10,y,1.3,1.3,ramp('#c98a50'),0));cap(-10,-9,-10,10,1.3,1.3,ramp('#c98a50'),0);cap(10,-9,10,10,1.3,1.3,ramp('#c98a50'),0)}),
  wave:mini(26,24,()=>{cap(-8,9,0,-4,3,2.4,ramp('#c9a27a'));cap(0,-4,8,9,2.4,3,ramp('#c9a27a'));ell(0,6,7,5,ramp('#e8cfa8'),0,0)})
};


const starPts=(x,y,R,n=5,q=.52,a0=-Math.PI/2)=>Array.from({length:n*2},(_,i)=>{const a=a0+i*Math.PI/n,r=i%2?R*q:R;return[x+Math.cos(a)*r,y+Math.sin(a)*r]});
const paw=(x,y,s,c)=>{ell(x,y+1.4*s,2.6*s,2.1*s,flat(c),0,0);[[-3,-.6],[-1.1,-2.4],[1.1,-2.4],[3,-.6]].forEach(q=>ell(x+q[0]*s,y+q[1]*s,.95*s,1.15*s,flat(c),0,0))};
Object.assign(G,{
  coin:mini(0,0,()=>{ell(0,0,6.6,6.6,ramp('#dd8f1a'));ell(0,0,4.9,4.9,ramp('#f7c232'),0,0);paw(0,0,.95,'#a8661a')}),
  star:mini(0,0,()=>{poly(starPts(0,0,9.4),ramp('#f0a81e'));poly(starPts(-.4,-.6,7.4),flat('#ffd23c'));ell(-2.6,-3,2.2,1.2,flat('#fff0a0'),-.6,0)}),
  jar:mini(0,0,()=>{ell(0,-9.6,9.6,9.8,ramp('#7d5442'));cap(-6,-18.6,6,-18.6,2.1,2.1,ramp('#5f3d30'));cap(-6.4,-20.8,6.4,-20.8,2.2,2.2,ramp('#c8892e'));ell(0,-9,5.6,5,ramp('#fff3d8'),0,0);paw(0,-9,1.05,'#b5562e')}),
  shard:mini(0,0,()=>poly([[-4,2],[0,-4],[5,0],[1,4]],ramp('#7d5442'))),
  plank:mini(0,0,()=>cap(-6,0,6,0,1.8,1.8,ramp('#96522f'))),
  gong:mini(0,0,()=>{cap(-15,0,-15,-44,2.4,2.4,ramp('#a83c30'));cap(15,0,15,-44,2.4,2.4,ramp('#a83c30'));cap(-19,-45,19,-45,2.8,2.8,ramp('#bd4a38'));cap(-19,0,-11,0,2.4,2.4,ramp('#b03c3c'));cap(11,0,19,0,2.4,2.4,ramp('#b03c3c'));cap(-6,-44,-6,-36,.6,.6,flat('#8a5a2a'));cap(6,-44,6,-36,.6,.6,flat('#8a5a2a'));ell(0,-24,13,13,ramp('#f0a81e'));ell(0,-24,10,10,ramp('#ffd04a'),0,0);paw(0,-24.4,1.9,'#d88a14')}),
  splash:mini(0,0,()=>ell(0,0,3,3,ramp('#bfeaff')))
});
const flag=(up)=>mini(0,0,()=>{ell(0,-.5,5,2,ramp('#8d8496'));cap(0,-1,0,-37,1.3,1.1,ramp('#c98a50'));ell(0,-39,2.2,2.2,ramp('#ffc93c'));if(up){poly([[1,-37],[22,-32],[18,-27],[22,-21],[1,-19]],ramp('#cf3f38'));paw(9,-28,1.3,'#ffffff')}else poly([[1,-14],[10,-12],[8,-3],[1,-4]],ramp('#a8a0b4'))});
const FLAG=[flag(0),flag(1)];
