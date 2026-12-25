/* ===== helpers ===== */
const $=i=>document.getElementById(i),R=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),pickR=a=>a[Math.random()*a.length|0],sgn=v=>v<0?-1:1;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const store={get(k){try{return JSON.parse(localStorage.getItem('beastbrawl.'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('beastbrawl.'+k,JSON.stringify(v))}catch(e){}}};
/* ===== sound ===== */
let ac,mute=!!store.get('mute'),mg,nb;
function audio(){if(ac){if(ac.state==='suspended')ac.resume().catch(()=>{});return}try{ac=new(window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mg.gain.value=mute?0:.5;mg.connect(ac.destination);nb=ac.createBuffer(1,ac.sampleRate*.5,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;setInterval(music,60)}catch(e){ac=null}}
function tone(f,f2,d,type,v,t=0){if(!ac||mute)return;const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),s+d);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(mg);o.start(s);o.stop(s+d)}
function noise(d,f,v,t=0){if(!ac||mute)return;const n=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain(),s=ac.currentTime+t;n.buffer=nb;b.type='bandpass';b.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);n.connect(b).connect(g).connect(mg);n.start(s);n.stop(s+d)}
const sfx={coin:()=>{tone(988,988,.06,'square',.07);tone(1319,1319,.14,'square',.07,.06)},star:()=>[784,988,1175,1568].forEach((f,i)=>tone(f,f,.18,'triangle',.25,i*.07)),smash:()=>{noise(.16,2400,.5);tone(300,120,.1,'square',.1)},splash:()=>noise(.4,700,.5),gong:()=>[196,294,392].forEach(f=>tone(f,f*.98,1.4,'sine',.3)),swing:()=>noise(.09,1800,.25),hit:()=>{tone(210,70,.1,'square',.2);noise(.07,900,.4)},big:()=>{tone(150,35,.28,'square',.3);noise(.22,400,.7)},hurt:()=>tone(420,240,.16,'triangle',.3),jump:()=>tone(240,520,.13,'square',.12),orb:()=>tone(880,1320,.05,'square',.05),lvl:()=>[523,659,784,1047].forEach((f,i)=>tone(f,f,.16,'square',.16,i*.08)),pick:()=>[659,988].forEach((f,i)=>tone(f,f,.14,'square',.16,i*.07)),fire:()=>{noise(.35,700,.5);tone(180,600,.3,'sawtooth',.12)},ice:()=>[1400,1900,2500].forEach((f,i)=>tone(f,f*.8,.16,'triangle',.18,i*.04)),zap:()=>{tone(1600,90,.18,'sawtooth',.2);noise(.2,3000,.4)},heal:()=>[440,554,659].forEach((f,i)=>tone(f,f,.2,'triangle',.2,i*.06)),roar:()=>{tone(190,90,.4,'triangle',.4);tone(240,120,.4,'square',.08)},pop:()=>tone(420,980,.09,'sine',.3),warn:()=>tone(700,700,.07,'square',.09)};
const TUNE=[['0.3.5.3.7.5.3.0.','0...0...5...7...'],['7.a.7.5.3.5.3.0.','0...0...3...5...'],['0.0.c.a.7.a.5.3.','0..00...7..75...']];let stp=0,nxt=0;
function music(){if(!ac||mute||!G_.on||G_.paused)return;if(nxt<ac.currentTime)nxt=ac.currentTime+.05;const q=TUNE[(G_.stage||0)%3],sp=G_.boss?.12:.145;while(nxt<ac.currentTime+.2){const i=stp%16,bar=(stp>>4)%4,root=[110,110,130.8,98][bar],t=nxt-ac.currentTime,n=q[0][i],b=q[1][i];if(n!=='.'&&bar!==3|i<8&&n!=='.')tone(root*4*2**(parseInt(n,16)/12),root*4*2**(parseInt(n,16)/12),.11,'square',.035,t);if(b!=='.')tone(root*2**(parseInt(b,16)/12),root*2**(parseInt(b,16)/12)*.98,.16,'triangle',.22,t);if(i%8===4)noise(.08,1500,.12,t);if(i%4===0)tone(120,40,.09,'sine',.25,t);stp++;nxt+=sp}}
/* ===== skills ===== */
const D_=(l,b=1)=>Math.round(b*(1+.3*(l-1))*100);
const SK={
 roll:{n:'Inferno Roll',cd:9,d:'Roll for 3 seconds. Nothing can hurt you.'},
 slash:{n:'Moon Slash',cd:4,d:'Dash in with a wide sword cut.'},
 stomp:{n:'Quake Stomp',cd:6,d:'Leap up, slam down and stun everyone near.'},
 upper:{n:'Fiery Uppercut',cd:5,d:'A burning punch that launches foes.'},
 spear:{n:'Bamboo Javelin',cd:3.5,d:'A throw that goes through every foe.'},
 chi:{n:'Chi Orb',cd:7,d:'A slow orb that keeps on hitting.'},
 thunder:{n:'Thunder Call',cd:8,d:'Lightning hits the closest foes.'},
 whirl:{n:'Whirlwind Kick',cd:7,d:'Spin, pull foes in and keep hitting.'},
 ice:{n:'Frost Breath',cd:8,d:'Freeze everyone in front of you.'},
 dash:{n:'Shadow Dash',cd:3,d:'Blink ahead and cut through foes.'},
 roar:{n:'War Roar',cd:12,d:'Stun foes, then hit harder for 6 seconds.'},
 yuzu:{n:'Meteor Rain',cd:10,d:'Burning rocks crash down around you.'},
 spring:{n:'Healing Spring',cd:14,d:'Stand in the pool to heal.'},
 clone:{n:'Shadow Twin',cd:14,d:'A twin fights beside you.'},
 fur:{n:'Iron Fur',p:1,d:'More health, and hits hurt less.'},
 nibble:{n:'Life Fangs',p:1,d:'Heal a little with every hit.'},
 swift:{n:'Swift Paws',p:1,d:'Run, attack and recharge faster.'},
 cloud:{n:'Cloud Step',p:1,d:'One more jump in the air.'},
 fists:{n:'Heavy Fists',p:1,d:'More damage and critical hits.'}
};
const ACT=Object.keys(SK).filter(k=>!SK[k].p),MAXL=5,SLOTS=5;
/* ===== foes ===== */
const FOE={
 monkey:{n:'Monkey',hp:34,d:7,sp:74,w:18,h:38,xp:11,k:[['swipe',0,34,3],['leap',60,150,2],['banana',80,170,1.2]]},
 rhino:{n:'Rhino',hp:96,d:13,sp:36,w:28,h:44,xp:24,arm:1,k:[['swipe',0,42,2],['charge',45,190,3]]},
 croc:{n:'Croc',hp:62,d:11,sp:50,w:24,h:40,xp:18,k:[['lunge',20,80,3],['swipe',0,36,1]]},
 toad:{n:'Toad',hp:44,d:8,sp:60,w:24,h:36,xp:15,hop:1,k:[['spit',50,170,3],['swipe',0,32,2]]},
 bat:{n:'Bat',hp:26,d:7,sp:66,w:20,h:28,xp:12,fly:1,k:[['swoop',0,140,1]]},
 warlord:{n:'Rhino Warlord',boss:1,hp:560,d:15,sp:42,w:42,h:66,xp:90,arm:1,k:[['swipe',0,60,2],['charge',60,260,3],['slam',0,150,2]]},
 gorilla:{n:'Iron Gorilla',boss:1,hp:720,d:15,sp:60,w:40,h:62,xp:110,arm:1,k:[['swipe',0,62,2],['leap',70,240,3],['boulder',90,260,2],['slam',0,110,1.5]]},
 hydra:{n:'Twin-Headed Croc',boss:1,hp:900,d:15,sp:50,w:42,h:70,xp:140,arm:1,k:[['lunge',30,130,2.5],['volley',60,260,3],['swipe',0,60,1.5],['slam',0,110,1]]}
};
/* ===== state ===== */
let cv=$('cv'),cx=cv.getContext('2d'),VW=420,VH=200,Z=3;
const G_={on:false,paused:true,stage:0,boss:null};
let P_,run,foes=[],shots=[],parts=[],nums=[],orbs=[],props=[],pools=[],rings=[],bolts=[],bits=[],arena=null,cam=0,camY=0,shake=0,stop=0,T_=0,pend=0,endT=0,twin=null,ghosts=[],flashT=0,got=0,stars=0,spot=null;
const inp={l:0,r:0,a:0,jb:0,ab:0};
/* experience needed for the next level; raise either number for slower progress */
const xpNeed=l=>Math.round(16+l*8),XP_RATE=.7;
const mul=()=>run.at*.5,m_=mul;
function maxHP(){return Math.round(110+(run.lvl-1)*8+25*(run.sk.fur||0))}
function power(){let d=10*(1+.07*(run.lvl-1))*1.1*(1+.15*(run.sk.fists||0));if(P_.buff>0)d*=1.35+.05*(run.sk.roar||1);if(!P_.gr)d*=1+.1*(run.sk.cloud||0);return d}
const cdOf=k=>SK[k].cd*(1-.06*(run.sk[k]-1))*(1-.06*(run.sk.swift||0));

/* coins, stars and unlocked areas are kept; level, experience and skills start fresh in every area */
const freshHero=()=>{run.lvl=1;run.xp=0;run.sk={};run.order=[]};
function fresh(){return{char:sel,lvl:1,xp:0,sk:{},order:[],coins:0,open:1,st:{},at:0}}
function save(){store.set('save',run)}
let banT;function banner(h,t=1900){const b=$('ban');b.innerHTML=h;b.classList.add('on');clearTimeout(banT);banT=setTimeout(()=>b.classList.remove('on'),t)}
const show=id=>['title','menu','lvl','map'].forEach(i=>$(i).hidden=i!==id);
function play(i){freshHero();run.at=i;run.char=sel;G_.on=true;G_.paused=false;show('');$('hud').hidden=$('deck').hidden=false;loadLevel(i);G_.stage=L_.w;dropFrames(['panda',...L_.foes.map(f=>f.k),BOSS[i]]);
 foes=[];shots=[];parts=[];nums=[];orbs=[];props=[];pools=[];rings=[];bolts=[];bits=[];ghosts=[];twin=null;arena=null;G_.boss=null;endT=0;got=0;stars=0;pend=0;
 L_.foes.forEach(f=>spawn(f.k,f.x,f.y));spot={x:3*T,y:under(3*T,-300)};revive();layout();cam=P_.x-VW*.4;camY=wantY();buildRing();face();hud();
 banner(`${L_.d.n}<small>Area ${i+1}</small>`);save();if(!run.order.length)openCards('Choose a skill')}
function revive(){const cd={};run.order.forEach(k=>cd[k]=0);P_={x:spot.x,y:spot.y,vx:0,vy:0,dir:1,hp:maxHP(),inv:1.5,act:null,combo:0,ct:0,jumps:0,cd,buff:0,at:0,dead:0,gr:1,co:0,safe:{...spot},sq:0};
 shots=[];if(G_.boss){foes=foes.filter(e=>e!==G_.boss);G_.boss=null;arena=null}foes.forEach(e=>{e.x=e.hx;e.y=e.hy;e.st='move';e.on=0;e.cool=1;e.hp=e.max;e.frz=e.stun=e.burn=0})}
/* ===== effects ===== */
function puff(x,y,n,cols,sp=70,g=160,life=.45,sz=2){for(let i=0;i<n;i++){const a=R(0,6.28),v=R(.3,1)*sp;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-20,g,t:0,l:life*R(.6,1.2),c:pickR(cols),s:R(1,sz+1)|0||1})}if(parts.length>420)parts.splice(0,parts.length-420)}
const FIRE=['#fff2a8','#ffa524','#e8402e','#ffd83c'],ICE=['#fff','#a8ecff','#6fc4f0'],DUST=['#d9c2a8','#a88f86'],HITC=['#fff','#ffe14a'],GOO=['#9fe03c','#d8ff8a','#4f9a2c'];
const num=(x,y,v,c,big)=>nums.push({x:x+R(-5,5),y,v:String(v),c,t:0,big});
const ring=(x,y,r,c,flat)=>rings.push({x,y,r,c,t:0,flat});
const quake=v=>{if(!calm)shake=Math.max(shake,v)};
/* ===== damage ===== */
function dmgFoe(e,mulD,o={}){if(e.dead)return;let d=power()*mulD*(o.scale||1),crit=Math.random()<(run.sk.fists?.06+.04*run.sk.fists:0);if(crit)d*=2;if(e.frz>0)d*=1.15;d=Math.max(1,Math.round(d*R(.92,1.08)));
 e.hp-=d;e.fl=.09;num(e.x,e.y-e.h-6,d,crit?'#ffb02e':'#fff',crit||o.big);
 if(run.sk.nibble&&P_.hp>0)P_.hp=Math.min(maxHP(),P_.hp+d*.03*run.sk.nibble);
 if(o.burn)e.burn=3;const b=e.d.boss;if(o.freeze){e.frz=o.freeze*(b?.35:1)}if(o.stun){e.stun=Math.max(e.stun,o.stun*(b?.35:1));if(!b||e.st!=='atk')e.st='move'}e.on=1;
 const dir=o.dir||sgn(e.x-P_.x);if(!o.quiet){e.po=(e.po||0)+1;e.pt=.9}const tough=e.po>4&&!o.stun&&!o.freeze;if(tough&&!(e.tuf>0)){e.tuf=1.5;e.cool=0}if(!b){if(!(e.tuf>0)&&(!e.d.arm||o.heavy)){e.vx=dir*(o.kx??60);if(o.ky)e.vy=-o.ky;if(e.st!=='atk'||o.heavy){e.st='move';e.ht=.28;e.cool=Math.max(e.cool,.2)}}else if(e.st!=='atk')e.vx=dir*20}else e.vx+=dir*8;
 if(!o.quiet){puff(e.x-dir*e.w*.3,e.y-e.h*.55,o.big?12:6,o.cols||HITC,o.big?120:80);o.big?sfx.big():sfx.hit();stop=Math.max(stop,o.big?.07:.035);if(o.big)quake(4)}
 if(e.hp<=0)kill(e,dir)}
function kill(e,dir){e.dead=.001;e.vx=dir*120;e.vy=-190;e.st='ko';puff(e.x,e.y-e.h/2,14,['#ffffff','#ffe05c','#ff9fc4','#9fe8ff'],110,20,.6,3);sfx.pop();run.kills++;const n=e.d.boss?14:4,v=e.d.xp*XP_RATE*(1+.18*mul())/n;for(let i=0;i<n;i++)orbs.push({x:e.x,y:e.y-e.h/2,vx:R(-90,90),vy:R(-170,-60),v,t:0});
 coinBurst(e.x,e.y-e.h/2,e.d.boss?24:3);if(Math.random()<.3)props.push({bun:1,x:e.x,y:e.y-14,vx:0,vy:-120});
 if(e.d.boss){G_.boss=null;arena=null;L_.boss.won=1;quake(10);stop=.25;flashT=.2;sfx.roar();banner('Victory!',2200);sfx.lvl();ring(e.x,e.y-30,130,'#fff')}}
function hitBox(x0,y0,x1,y1,m,o={},set){let n=0;for(const e of foes){if(e.dead||(set&&set.has(e)))continue;if(e.x+e.w/2>x0&&e.x-e.w/2<x1&&e.y>y0&&e.y-e.h<y1){set&&set.add(e);dmgFoe(e,m,o);n++}}
 for(const p of L_.jars)if(!p.hit&&p.x+9>x0&&p.x-9<x1&&p.y>y0&&p.y-20<y1){p.hit=1;n++;for(let i=0;i<9;i++)bits.push({g:'shard',x:p.x,y:p.y-10,vx:R(-110,110),vy:R(-190,-60),t:0,r:R(0,6)});coinBurst(p.x,p.y-12,4);if(Math.random()<.3)props.push({bun:1,x:p.x,y:p.y-14,vx:0,vy:-130});sfx.smash();quake(2)}
 for(const w of L_.walls)if(!w.hit&&w.x+w.w*T>x0&&w.x<x1&&w.y>y0&&w.y-w.h*T<y1){w.hit=1;n++;for(let a=0;a<w.w;a++)for(let e=0;e<w.h;e++){L_.g[(w.c+a)*ROWS+w.r+e]=0;for(let i=0;i<3;i++)bits.push({g:'plank',x:w.x+(a+.5)*T,y:w.y-(e+.5)*T,vx:R(-120,120),vy:R(-200,-40),t:0,r:R(0,6)})}sfx.big();quake(7);stop=.06}return n}
const coinBurst=(x,y,n)=>{for(let i=0;i<n;i++)orbs.push({c:1,x,y,vx:R(-80,80),vy:R(-190,-90),t:-i*.03})};
const radius=(x,y,r,m,o,set)=>hitBox(x-r,y-r,x+r,y+r*.6,m,o,set);
function hurt(d,from,o={}){const a=P_.act;if(P_.dead||P_.inv>0||(a&&(a.n==='roll'||a.n==='dash'||a.n==='upper'&&a.t<.4||a.n==='stomp')))return false;
 d=Math.max(1,Math.round(d*(1-.07*(run.sk.fur||0))));P_.hp-=d;P_.inv=1.1;P_.fl=.12;puff(P_.x,P_.y-26,8,['#ffe05c','#ffffff'],80);sfx.hurt();quake(5);stop=.05;if(!a||a.atk){P_.act=null;P_.ht=.22;P_.vx=(P_.x<from?-1:1)*110;P_.vy=-90}
 if(P_.hp<=0){P_.hp=0;P_.dead=.001;P_.vy=-170;P_.act=null;stop=.3;sfx.roar()}return true}
/* ===== boss grab: too many head stomps in a row and the boss snatches Bao and hurls him ===== */
const GRAB_AT=5,GRAB_GAP=1.8,GRAB={reach:.25,hold:.95,end:1.35}; // stomps needed, longest pause between them in seconds, and the timing of the move
function stompBoss(e){e.hop=T_-(e.hopT??-9)<GRAB_GAP?e.hop+1:1;e.hopT=T_;if(e.hop<GRAB_AT){if(e.hop>1)num(P_.x,P_.y-58,'x'+e.hop,'#ffe14a',1);if(e.hop===GRAB_AT-1)sfx.warn();return}
 e.hop=0;e.hopT=-9;e.st='grab';e.t=0;e.vx=0;e.stun=e.ht=0;const lo=arena?arena[0]:e.x-150,hi=arena?arena[1]:e.x+150;e.dir=e.x-lo>hi-e.x?-1:1;
 P_.grab={e,x:P_.x,y:P_.y};P_.vx=P_.vy=0;P_.act=null;P_.gr=0;P_.inv=9;sfx.roar();quake(4)}
const angry=e=>e.hop===GRAB_AT-1&&T_-e.hopT<GRAB_GAP;
function grabbed(p,dt){const g=p.grab,e=g.e,k=cl(e.t/GRAB.reach,0,1);inp.jb=inp.ab=0;
 if(e.dead||e.st!=='grab'||!foes.includes(e)){p.grab=null;p.inv=.6;p.vy=-160;return}
 const sh=e.t>GRAB.reach?Math.sin(e.t*34)*2.4:0;p.x=g.x+(e.x+sh-g.x)*k;p.y=g.y+(e.y-e.h-2-g.y)*k;p.spin=k*1.57*e.dir;
 if(e.t>=GRAB.hold){p.grab=null;p.thrown={t:0,d:e.dmg,from:e.x,dir:e.dir};p.vx=e.dir*340;p.vy=-230;p.dir=-e.dir;sfx.swing();puff(p.x,p.y-10,10,['#fff','#ffe05c'],110)}}
function flying(p,dt){const f=p.thrown;f.t+=dt;inp.jb=inp.ab=0;p.spin+=f.dir*13*dt;p.vy+=900*dt;move(p,dt,8,30);if(Math.random()<.7)puff(p.x,p.y-20,1,DUST,25,0,.4,3);
 let w=p.wall;if(arena){const x=p.x;p.x=cl(p.x,arena[0]+10,arena[1]-10);if(p.x!==x)w=1}
 if(w&&!f.hit){f.hit=1;p.vx*=-.3;sfx.hit();quake(6);puff(p.x,p.y-20,12,DUST,120)}else if(w)p.vx=0;
 if(p.gr||p.y>14||f.t>3){p.thrown=null;p.spin=0;p.vy=0;p.inv=0;quake(8);sfx.big();ring(p.x,p.y,46,'#ffe14a',1);puff(p.x,p.y-2,18,DUST,140);hurt(f.d,p.x-p.vx);if(!p.dead)p.ht=.45}}
/* ===== player ===== */
const ATK=[{an:'p1',m:.9,r:44,d:.24,kx:40},{an:'p2',m:1,r:46,d:.26,kx:50},{an:'p3',m:1.7,r:50,d:.34,kx:190,ky:120,big:1,heavy:1}];
function useSkill(k){if(P_.grab||P_.thrown||!G_.on||G_.paused||!run.sk[k]||P_.cd[k]>0||P_.dead||P_.ht>0||(P_.act&&!P_.act.atk))return;const L=run.sk[k],m=1+.3*(L-1),d=P_.dir,a={n:k,t:0,L,m,hit:new Set,k:0};P_.cd[k]=cdOf(k);if(inp.l^inp.r)P_.dir=inp.l?-1:1;
 P_.act=a;
 if(k==='roll'){a.d=3;sfx.swing()}
 if(k==='slash'){a.d=.42;sfx.swing()}
 if(k==='stomp'){a.d=9;P_.vy=-330;sfx.jump()}
 if(k==='upper'){a.d=.62;P_.vy=-345;sfx.fire()}
 if(k==='whirl'){a.d=1.4}
 if(k==='dash'){a.d=.16;sfx.swing();a.x0=P_.x}
 if('spear chi'.includes(k))a.d=.34;
 if(k==='thunder'||k==='yuzu'||k==='spring'||k==='clone')a.d=.4;
 if(k==='ice'){a.d=.6;sfx.ice()}
 if(k==='roar'){a.d=.6;sfx.roar()}}
const fx={ // things that happen once, partway through a skill
 spear(a){const n=a.L>4?3:a.L>2?2:1;for(let i=0;i<n;i++)shots.push({g:'spear',x:P_.x+P_.dir*18,y:P_.y-26-(i-(n-1)/2)*13,vx:P_.dir*330,vy:0,l:.9,r:12,m:1.8*a.m,hit:new Set,o:{big:1,kx:90},face:1});sfx.swing()},
 chi(a){shots.push({g:'orb',x:P_.x+P_.dir*22,y:P_.y-24,vx:P_.dir*85,vy:0,l:2.3,r:20,m:.5*a.m,tick:.15,o:{kx:30,quiet:0}});sfx.zap()},
 thunder(a){foes.filter(e=>!e.dead&&Math.abs(e.x-P_.x)<230&&Math.abs(e.y-P_.y)<150).sort((x,y)=>Math.abs(x.x-P_.x)-Math.abs(y.x-P_.x)).slice(0,3+a.L).forEach((e,i)=>{bolts.push({x:e.x,y:e.y,t:-i*.05,s:R(0,99)});dmgFoe(e,2.2*a.m,{big:1,stun:.5,cols:['#fff','#ffe14a','#a9a4ff'],heavy:1,kx:20})});flashT=.12;sfx.zap()},
 yuzu(a){for(let i=0;i<6+2*a.L;i++)shots.push({g:'yuzu',x:P_.x+R(-115,115)-30,y:P_.y-190-i*24,vx:45,vy:250,l:4,r:10,boom:26,m:1.1*a.m,o:{burn:1,kx:70,ky:60,cols:FIRE}})},
 spring(a){pools.push({x:P_.x,y:under(P_.x,P_.y-2)??P_.y,t:0,l:5,L:a.L,tk:0});sfx.heal()},
 clone(a){twin={x:P_.x-P_.dir*24,y:P_.y,dir:P_.dir,l:6+a.L,m:.7*a.m,t:0,at:0,k:0};puff(P_.x-P_.dir*24,P_.y-20,20,['#5a4a8a','#8a5fd0','#c89cff']);sfx.pick()},
 ice(a){const d=P_.dir;hitBox(d>0?P_.x:P_.x-100,P_.y-52,d>0?P_.x+100:P_.x,P_.y+6,1.2*a.m,{freeze:1.6+.25*a.L,cols:ICE,kx:0,heavy:1})},
 roar(a){radius(P_.x,P_.y,120,a.m,{stun:1.1,kx:190,ky:90,heavy:1,big:1});P_.buff=6;ring(P_.x,P_.y-26,120,'#ffb52e');ring(P_.x,P_.y-26,80,'#fff');quake(7)}
};
function player(dt){const p=P_,mv=(inp.r?1:0)-(inp.l?1:0),sw=run.sk.swift||0,sp=114*(1+.07*sw);
 p.inv-=dt;p.fl-=dt;p.buff-=dt;p.ht=(p.ht||0)-dt;p.ct-=dt;for(const k in p.cd)p.cd[k]-=dt;inp.jb-=dt;inp.ab-=dt;p.at+=dt;
 if(p.dead){p.dead+=dt;p.vx*=.95;p.vy+=900*dt;move(p,dt,8,30);if(p.dead>1.5&&!G_.paused)over();return}
 if(p.grab){grabbed(p,dt);return}if(p.thrown){flying(p,dt);return}
 if(p.hp<maxHP())p.hp=Math.min(maxHP(),p.hp+1*dt);
 const a=p.act;let ctl=1,grav=900;
 if(a){a.t+=dt;
  if(a.atk){ctl=p.gr?.4:.75;const c=ATK[a.i];if(a.t>a.d*.28&&!a.done){a.done=1;const f=p.dir,r=c.r;const n=hitBox(f>0?p.x-4:p.x-r-8,p.y-50,f>0?p.x+r+8:p.x+4,p.y+(p.soft?66:14),c.m,{kx:c.kx,ky:c.ky,big:c.big,heavy:c.heavy,dir:f});if(n&&!p.gr)p.vy=Math.min(p.vy,-60)}if(a.t>=a.d)p.act=null}
  else if(a.n==='roll'){ctl=0;p.vx=p.dir*(205+8*a.L);if(mv)p.dir=mv;a.k-=dt;if(a.k<=0){a.k=.28;a.hit.clear()}radius(p.x,p.y-12,17,1.1*a.m,{kx:120,ky:120,heavy:1},a.hit);if(p.gr&&Math.random()<.5)puff(p.x-p.dir*10,p.y-1,1,DUST,30,40,.4)}
  else if(a.n==='slash'){ctl=0;p.vx=a.t<.14?p.dir*330:0;if(a.t>.08&&!a.done){a.done=1;const f=p.dir;ghosts.push({arc:1,x:p.x+f*14,y:p.y-26,d:f,t:0});if(a.L>2)shots.push({arc:1,x:p.x+f*30,y:p.y-24,vx:f*260,vy:0,l:.7,r:20,m:1.1*a.m,hit:new Set,o:{kx:90}})}if(a.t>.08&&a.t<.26){const f=p.dir;hitBox(f>0?p.x-10:p.x-62,p.y-58,f>0?p.x+62:p.x+10,p.y+6,2.4*a.m,{big:1,kx:140,ky:80,heavy:1},a.hit)}}
  else if(a.n==='stomp'){ctl=.8;if(!a.dn&&(p.vy>-20||a.t>.5)){a.dn=1;p.vy=560}if(a.dn&&!a.land){p.vy=560;if(Math.random()<.8)ghosts.push({img:cur(p),x:p.x,y:p.y,d:p.dir,t:0,c:'#ffe14a'})}if(a.dn&&p.gr&&!a.land){a.land=1;a.t=8.7;const r=62+8*a.L;radius(p.x,p.y,r,2.6*a.m,{stun:1.2,ky:150,kx:60,big:1,heavy:1});ring(p.x,p.y,r,'#ffe14a',1);ring(p.x,p.y,r*.6,'#fff',1);puff(p.x,p.y-2,24,DUST,150);quake(9);sfx.big()}if(a.land){ctl=0;p.vx=0}}
  else if(a.n==='upper'){ctl=.3;p.vx=p.dir*(a.t<.3?80:20);puff(p.x+p.dir*10,p.y-34,2,FIRE,50,-60,.4,3);if(a.t<.4)hitBox(p.x-16+p.dir*10,p.y-64,p.x+16+p.dir*16,p.y,2.8*a.m,{ky:290,kx:40,burn:1,big:1,heavy:1,cols:FIRE},a.hit)}
  else if(a.n==='whirl'){ctl=1;p.vy=Math.min(p.vy,30);grav=120;a.k-=dt;if(a.k<=0){a.k=.15;sfx.swing();radius(p.x,p.y-20,46,.6*a.m,{kx:0,ky:40})}for(const e of foes)if(!e.dead&&!e.d.boss&&Math.abs(e.x-p.x)<95)e.x+=sgn(p.x-e.x)*55*dt}
  else if(a.n==='dash'){ctl=0;grav=0;p.vy=0;p.vx=p.dir*(700+30*a.L);ghosts.push({img:cur(p),x:p.x,y:p.y,d:p.dir,t:0,c:'#8a5fd0'});radius(p.x,p.y-20,20,1.7*a.m,{kx:40,heavy:1,cols:['#c89cff','#fff']},a.hit)}
  else{ctl=p.gr?0:.5;const at=a.n==='ice'?.15:a.n==='roar'?.2:.1;if(a.t>at&&!a.done){a.done=1;fx[a.n](a)}if(a.n==='ice'&&a.t>.1)for(let i=0;i<4;i++)parts.push({x:p.x+p.dir*16,y:p.y-34,vx:p.dir*R(130,230),vy:R(-55,60),g:0,t:0,l:R(.25,.5),c:pickR(ICE),s:R(1,4)|0})}
  if(p.act&&!a.atk&&a.t>=a.d){p.act=null;if(a.n==='dash'){p.vx*=.2;p.inv=Math.max(p.inv,.15)}if(a.n==='roll')p.inv=Math.max(p.inv,.3)}}
 if(p.ht>0)ctl=0;p.hold=(p.hold||0)-dt;if(p.hold>0){ctl=0;p.vx=0;inp.jb=0}
 if(ctl){const t=mv*sp*ctl;p.vx+=(t-p.vx)*Math.min(1,dt*(p.gr?16:9));if(mv&&(!p.act||p.act.n==='whirl'))p.dir=mv}else if(!p.act||p.ht>0)p.vx*=1-3*dt;
 const canJ=!p.act||p.act.atk||p.act.n==='roll'||p.act.n==='whirl';
 if(inp.jb>0&&canJ&&p.ht<=0){if(p.gr||p.co>0){p.vy=-335;p.jumps=1+(run.sk.cloud||0);inp.jb=0;p.co=0;sfx.jump();puff(p.x,p.y,5,DUST,50)}else if(p.jumps>0){p.jumps--;p.vy=-310;inp.jb=0;sfx.jump();puff(p.x,p.y,10,['#dff0f4','#fff'],70);if(p.act&&p.act.atk)p.act=null}}
 if((inp.ab>0||inp.a)&&!p.act&&p.ht<=0){inp.ab=0;const i=p.ct>0?p.combo%3:0;p.combo=i+1;p.ct=.55;let nr=null,nd=62;for(const e of foes)if(!e.dead&&Math.abs(e.x-p.x)<nd&&Math.abs(e.y-p.y)<50){nd=Math.abs(e.x-p.x);nr=e}if(nr)p.dir=sgn(nr.x-p.x);else if(mv)p.dir=mv;p.act={atk:1,i,t:0,d:ATK[i].d/(1+.1*sw),n:'atk'};if(p.gr)p.vx=p.dir*(nr&&nd>26?130:50);sfx.swing()}
 p.vy=Math.min(620,p.vy+grav*dt*(p.vy>0?1.12:1));const air=!p.gr,fv=p.vy;move(p,dt,8,36);p.co-=dt;p.sq+=(0-p.sq)*Math.min(1,dt*12);
 if(p.gr){p.co=.1;if(air&&fv>180){p.sq=.22;puff(p.x,p.y,5,DUST,50)}if(!p.jumps)p.jumps=1+(run.sk.cloud||0);
  /* little steps are hopped automatically */
  if(p.wall&&mv===p.wall&&!p.act){const c=Math.floor((p.x+mv*14)/T),r=Math.round(-p.y/T);if(tile(c,r)===1&&!hard(tile(c,r+1))&&!hard(tile(c,r+2)))p.vy=-225}
  const l=under(p.x-26,p.y-2),q=under(p.x+26,p.y-2);if(l===p.y&&q===p.y&&!arena)p.safe={x:p.x,y:p.y}}
 if(arena){const o=p.x;p.x=cl(p.x,arena[0]+10,arena[1]-10);if(p.x!==o)p.wall=p.dir}
 if(p.act&&p.act.n==='roll'&&p.wall){p.dir=-p.wall;p.act.hit.clear();quake(2)}
 /* bounce on heads */
 if(p.vy>60&&!p.act)for(const e of foes)if(!e.dead&&!(e.bn>T_)&&Math.abs(e.x-p.x)<e.w/2+8&&p.y>e.y-e.h-4&&p.y<e.y-e.h*.45){e.bn=T_+.3;dmgFoe(e,1.3,{big:1,kx:20});p.vy=-290;p.jumps=1+(run.sk.cloud||0);p.inv=Math.max(p.inv,.35);if(e.d.boss&&!e.dead&&!(e.frz>0))stompBoss(e);break}
 if(p.y>14){sfx.splash();for(let i=0;i<16;i++)bits.push({g:'splash',x:p.x+R(-10,10),y:-8,vx:R(-90,90),vy:R(-240,-90),t:0,r:0});if(p.act&&p.act.n==='roll'&&p.act.t<2.9){p.y=0;p.vy=-330;return}p.x=p.safe.x;p.y=p.safe.y;p.vx=p.vy=0;p.act=null;p.inv=2;p.hold=.5;p.gr=1;ring(p.x,p.y-22,34,'#fff');p.hp=Math.max(1,p.hp-maxHP()*.1)}
 for(const q of props)if(!q.got&&q.t>.25&&Math.abs(q.x-p.x)<18&&Math.abs(q.y-p.y)<44){q.got=1;const h=Math.round(maxHP()*.25);p.hp=Math.min(maxHP(),p.hp+h);num(p.x,p.y-60,'+'+h,'#a8f08c',1);sfx.heal()}
 for(const c of L_.coins)if(!c.got&&Math.abs(c.x-p.x)<17&&Math.abs(c.y-p.y+20)<30&&!hidden_(c)){c.got=1;coin(c.x,c.y)}
 for(const s of L_.stars)if(!s.got&&Math.abs(s.x-p.x)<20&&Math.abs(s.y-p.y+20)<34){s.got=1;stars|=1<<s.i;sfx.star();ring(s.x,s.y,44,'#ffe05c');puff(s.x,s.y,20,['#ffe05c','#fff','#ffb02e'],130,60,.7,3);num(s.x,s.y-16,'Star!','#ffe05c',1);gain(4)}
 for(const f of L_.flags)if(!f.up&&Math.abs(f.x-p.x)<20&&Math.abs(f.y-p.y)<50){f.up=1;spot={x:f.x,y:f.y};sfx.pick();num(f.x,f.y-50,'Checkpoint','#a8f08c',1);puff(f.x+10,f.y-30,14,['#ff6f7f','#ffe05c','#fff'],90);p.hp=maxHP()}
 const g=L_.gong;if(g&&!endT&&!G_.boss&&(!L_.boss||L_.boss.won)&&Math.abs(g.x-p.x)<24&&Math.abs(g.y-p.y)<60){endT=1;g.hit=T_;sfx.gong();ring(g.x,g.y-24,70,'#ffd04a');puff(g.x,g.y-24,30,['#ffe05c','#ff9fc4','#9fe8ff','#fff'],160,120,.9,3);banner('Area clear!',2000)}}
const hidden_=c=>false;
function coin(x,y){got++;run.coins++;sfx.coin();puff(x,y,4,['#fff6c8','#ffd84a'],40,0,.3);run.xp+=.05}
function cur(p){const s=sheet(run.char).a,a=p.act,g=(n,i)=>s[n][Math.min(s[n].length-1,i)];
 if(p.dead)return p.dead<.3?s.hurt[0]:s.ko[0];if(p.ht>0||p.grab||p.thrown)return s.hurt[0];
 if(a){const f=a.t/a.d;if(a.atk){const n=ATK[a.i].an;return g(n,f*4.4|0)}
  switch(a.n){case'roll':return s.roll[(a.t*30|0)%16];case'slash':return g('slash',a.t/.42*5|0);case'stomp':return a.land?s.land[0]:a.dn?s.slam[0]:s.tuck[0];case'upper':return g('upper',a.t<.07?0:a.t<.4?1:2);case'whirl':return s.spin[(a.t*22|0)%2];case'dash':return s.p1[1];case'spear':return g('throw',f*3|0);case'roar':return g('roar',f<.25?0:1+(a.t*14|0)%2);case'ice':return g('cast',f<.15?0:1+(a.t*14|0)%2);default:return g('cast',f*3|0)}}
 if(!p.gr&&p.co<=0)return p.vy<0?s.jump[0]:s.fall[0];if(Math.abs(p.vx)>22&&(inp.l||inp.r))return s.run[(p.at*20|0)%12];return s.idle[(p.at*13|0)%12]}
/* ===== foes update ===== */
function spawn(k,x,y){const d=FOE[k],m=mul(),e={k,d,x,y:d.fly?y-62:y,hx:x,hy:d.fly?y-62:y,by:y,on:0,gr:1,vx:0,vy:0,w:d.w,h:d.h,hp:d.hp*(d.boss?.95:1.05)*(1+.17*m),dir:-1,st:'move',t:0,cool:R(.5,1.4),stun:0,frz:0,burn:0,ht:0,fl:0,an:R(0,9),dead:0,ph:R(0,6)};e.max=e.hp;e.dmg=d.d*(d.boss?.9:1.4)*(1+.14*m);foes.push(e);if(d.boss){G_.boss=e;$('boss').hidden=false;$('boss').firstElementChild.textContent=d.n;banner(d.n+'<small>Boss fight</small>');sfx.roar();quake(8)}return e}
const WIND={swipe:.36,charge:.6,leap:.4,banana:.4,boulder:.55,lunge:.42,spit:.45,volley:.6,swoop:.4,slam:.55},ANW={swoop:'fly',spit:'roar',volley:'roar',banana:'throw',boulder:'throw'};
function touchP(e,ex=0,o){if(e.did)return;const p=P_;if(Math.abs(p.x-e.x)<e.w/2+9+ex&&p.y>e.y-e.h-4&&p.y-42<e.y){if(hurt(e.dmg*(o||1),e.x))e.did=1}}
const DO={
 swipe:[.22,(e)=>{e.vx=edge(e,e.dir)?0:e.dir*(e.d.boss?120:80);sfx.swing()},(e)=>{const p=P_,r=e.w/2+(e.d.boss?34:22);if(!e.did&&(p.x-e.x)*e.dir>-8&&Math.abs(p.x-e.x)<r&&p.y>e.y-e.h&&p.y-42<e.y&&hurt(e.dmg,e.x))e.did=1}],
 charge:[1.05,(e)=>{sfx.roar()},(e)=>{e.vx=e.dir*(e.d.boss?250:205);touchP(e,2,1.25);if(Math.random()<.5)puff(e.x-e.dir*12,e.y-1,1,DUST,40,40,.5,3);if(e.wall||edge(e,e.dir)){e.vx=0;e.t=9;e.stun=e.d.boss?.7:1.1;quake(7);sfx.big()}}],
 leap:[2,(e)=>{const dx=cl(P_.x-e.x,-190,190);e.vy=-300;e.vx=dx/.66;sfx.jump();e.air=1},(e)=>{touchP(e,0);if(e.gr&&e.t>.15){e.t=9;e.vx=0;if(e.d.boss)slamAt(e)}}],
 lunge:[.4,(e)=>{sfx.swing()},(e)=>{e.vx=edge(e,e.dir)?0:e.dir*(e.d.boss?300:225)*(1-e.t*1.6);touchP(e,8)}],
 slam:[.4,(e)=>slamAt(e),()=>{}],
 banana:[.3,(e)=>lob(e,'banana',230,6)],boulder:[.35,(e)=>lob(e,'rock',250,12)],
 spit:[.35,(e)=>{lob(e,'acid',210,7);sfx.zap()}],
 volley:[.7,(e)=>{sfx.fire()},(e)=>{if((e.k_||0)<3+(e.hp<e.max/2?2:0)&&e.t>(e.k_||0)*.13){const i=e.k_=(e.k_||0)+1;shots.push({foe:1,g:i%2?'fire':'acid',x:e.x+e.dir*30,y:e.y-(i%2?58:78),vx:e.dir*(120+i*12),vy:-50+i*22,gr:60,l:3,r:9,d:e.dmg*.7})}}],
 swoop:[1.1,(e)=>{e.sx=e.x;e.sy=e.y;e.ty=P_.y-14;e.tx=P_.x+(P_.x-e.x)*.7;sfx.swing()},(e)=>{const f=Math.min(1,e.t/1.05);e.x=e.sx+(e.tx-e.sx)*f;e.y=e.sy+Math.sin(f*Math.PI)*(e.ty-e.sy);e.vx=0;touchP(e,0)}]
};
/* would the next step fall off, or drop too far? */
const edge=(e,d)=>{const g=under(e.x+d*(e.w/2+4),e.y-2);return g===null||g>e.y+T*1.2};
function slamAt(e){quake(9);sfx.big();ring(e.x,e.y,90,'#ffb52e',1);puff(e.x,e.y-2,20,DUST,140);[-1,1].forEach(s=>shots.push({foe:1,g:'wave',x:e.x+s*20,y:e.y-9,vx:s*135,vy:0,l:1.4,r:10,d:e.dmg*.8,gnd:1}))}
function lob(e,g,sp,r){const dx=P_.x-e.x,t=cl(Math.abs(dx)/sp,.45,1);shots.push({foe:1,g,x:e.x+e.dir*10,y:e.y-e.h*.8,vx:dx/t,vy:(P_.y-20-(e.y-e.h*.8))/t-.5*420*t,gr:420,l:3,r,d:e.dmg*(g==='rock'?1.1:.9),spin:g!=='acid',goo:g==='acid'})}
function foe(e,dt){const d=e.d,p=P_;e.an+=dt;e.fl-=dt;e.tuf=(e.tuf||0)-dt;e.pt=(e.pt||0)-dt;if(e.pt<=0)e.po=0;e.ht-=dt;
 if(e.dead){e.dead+=dt;e.vy+=560*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;if(e.dead>.8&&!e.pp){e.pp=1;puff(e.x,e.y-e.h/2,16,['#ffffff','#d8d4e0','#b0acbc'],80,-20,.6,4)}return}
 if(e.st==='grab'){e.t+=dt;e.vx=0;e.vy+=700*dt;move(e,dt,e.w/2-2,e.h*.8);if(e.t>=GRAB.end){e.st='move';e.t=0;e.cool=1.2}return}
 if(e.burn>0){e.burn-=dt;e.bt=(e.bt||0)-dt;if(Math.random()<.3)puff(e.x,e.y-e.h*.6,1,FIRE,20,-80,.5);if(e.bt<=0){e.bt=.5;dmgFoe(e,.25,{quiet:1,kx:0,dir:e.dir});if(e.dead)return}}
 const slow=pools.some(q=>Math.abs(q.x-e.x)<44&&Math.abs(q.y-e.y)<30)?.45:1;
 if(e.frz>0){e.frz-=dt;e.vx=0;if(!d.fly){e.vy+=700*dt;move(e,dt,e.w/2-2,e.h*.8)}if(e.frz<=0){puff(e.x,e.y-e.h/2,12,ICE,100);sfx.ice()}return}
 const air=!d.fly&&!e.gr;if(e.y>14&&!d.fly){kill(e,1);return}
 const near=Math.abs(p.x-e.x)<185&&Math.abs(p.y-e.y)<(d.fly?150:80);if(!e.on){if(near&&!p.dead)e.on=1;else if(e.stun<=0&&e.ht<=0){if(!d.fly){const w=Math.sin(e.an*.7+e.ph);e.vx=Math.abs(w)>.5&&e.gr&&!edge(e,sgn(w))?sgn(w)*d.sp*.35:0;if(e.vx)e.dir=sgn(w);e.vy+=700*dt;move(e,dt,e.w/2-2,e.h*.8)}else e.y=e.hy+Math.sin(e.an*3)*6;return}}else if(Math.abs(p.x-e.x)>330&&!d.boss)e.on=0;
 if(e.stun>0||e.ht>0){e.stun-=dt;e.vy+=700*dt;if(edge(e,sgn(e.vx))&&e.gr)e.vx=0;move(e,dt,e.w/2-2,e.h*.8);e.vx*=1-4*dt;bounds(e);return}
 e.t+=dt;const dx=p.x-e.x,ad=Math.abs(dx),rage=d.boss&&e.hp<e.max/2?.75:1;
 if(e.st==='move'){e.dir=sgn(dx);e.cool-=dt;
  if(d.fly){e.x+=((p.x-e.dir*70)-e.x)*dt*1.1*slow;e.y+=(p.y-70+Math.sin(e.an*3+e.ph)*8-e.y)*dt*3;e.vy=0}
  else if(!air){const want=ad>(e.cool>0?46:26)+(d.boss?14:0)?1:ad<20?-.6:0;if(d.hop){if(want&&e.gr&&e.an%1<dt*1.5&&!edge(e,e.dir*want)&&under(e.x+e.dir*want*44,e.y-30)!==null){e.vy=-170;e.vx=e.dir*want*85*slow}else if(e.gr)e.vx*=.8}else e.vx=e.dir*want*d.sp*slow;if(e.vx&&edge(e,sgn(e.vx)))e.vx=0}
  const busy=foes.filter(f=>!f.dead&&(f.st==='wind'||f.st==='atk')).length;
  if(e.cool<=0&&!air&&!p.dead&&(busy<2||d.boss)){const o=d.k.filter(k=>ad>=k[1]&&ad<=k[2]&&(k[0]!=='leap'||under(p.x,e.y-60)!==null)&&(Math.abs(p.y-e.y)<46||'banana boulder spit volley swoop leap slam'.includes(k[0])));if(o.length){let r=R(0,o.reduce((s,k)=>s+k[3],0));for(const k of o)if((r-=k[3])<=0){e.at=k[0];break}e.st='wind';e.t=0;e.did=0;e.k_=0;e.vx=0;sfx.warn()}}}
 else if(e.st==='wind'){e.vx=0;if(d.fly)e.y+=(p.y-78-e.y)*dt*3;if(e.t>WIND[e.at]*(1.3-.12*m_())*rage){e.st='atk';e.t=0;DO[e.at][1](e)}}
 else if(e.st==='atk'){const q=DO[e.at];if(q[2])q[2](e,dt);if(e.st==='atk'&&e.t>=q[0]){e.st='move';e.t=0;e.vx=0;e.cool=R(.7,1.7)*rage}else if(e.at==='swipe')e.vx*=.9}
 if(!d.fly){e.vy+=700*dt;move(e,dt,e.w/2-2,e.h*.8)}bounds(e);
 if(e.st==='move')for(const f of foes)if(f!==e&&!f.dead&&Math.abs(f.x-e.x)<15&&Math.abs(f.y-e.y)<20)e.x+=(e.x<f.x?-1:1)*26*dt}
function bounds(e){if(arena&&e.d.boss)e.x=cl(e.x,arena[0]+24,arena[1]-24)}
function curF(e){const s=sheet(e.k).a,c=n=>s[n]||s.idle||s.fly;if(e.dead)return s.hurt[0];
 if(e.st==='grab')return e.t<GRAB.reach?s.throw[0]:e.t<GRAB.hold?s.slam[0]:s.throw[e.t<GRAB.hold+.2?1:2];if(e.frz>0)return s.hurt[0];if(e.stun>0||e.ht>0)return s.hurt[0];if(e.d.fly)return s.fly[(e.an*(e.st==='atk'?26:18)|0)%10];
 if(e.st==='wind'){const f=c(ANW[e.at]||'wind');return ANW[e.at]?f[0]:f[(e.t*10|0)%f.length]}
 if(e.st==='atk'){if(e.at==='charge')return s.charge[(e.t*20|0)%8];if(e.at==='leap')return e.gr?s.land[0]:s.jump[0];if(e.at==='slam')return s.land[0];if(e.at==='spit'||e.at==='volley')return s.roar[1+(e.t*12|0)%2];if(ANW[e.at])return s.throw[Math.min(2,1+(e.t*8|0))];const f=s[e.at];return f[Math.min(f.length-1,e.t*8|0)]}
 if(!e.gr)return s.jump[0];if(Math.abs(e.vx)>8)return s.walk[(e.an*(e.d.sp/4.6)|0)%12];return s.idle[(e.an*12|0)%12]}
/* ===== world update ===== */
function update(dt){T_+=dt;
 const B=L_.boss;if(B&&!B.won&&!G_.boss&&P_.x>B.x-150&&!P_.dead){arena=[B.x-190,B.x+120];const z=spawn(BOSS[run.at],B.x+60,B.y);z.on=1;z.hp=z.max*=Math.max(.5,1-.13*(B.lost||0))}
 if(endT){endT+=dt;if(endT>2.8&&!orbs.length&&!pend){finishLevel();return}}
 player(dt);if(!G_.on)return;foes.forEach(e=>foe(e,dt));foes=foes.filter(e=>e.dead<1);
 if(twin){const t=twin;t.l-=dt;t.t+=dt;t.at-=dt;let b=null,bd=170;foes.forEach(e=>{const q=Math.abs(e.x-t.x);if(!e.dead&&q<bd&&Math.abs(e.y-P_.y)<60){bd=q;b=e}});const tx=b?b.x-sgn(b.x-t.x)*24:P_.x-P_.dir*30,dx=tx-t.x;t.mv=Math.abs(dx)>6;if(t.mv&&t.at<.12)t.x+=sgn(dx)*Math.min(Math.abs(dx),150*dt);t.y+=((under(t.x,Math.min(t.y,P_.y)-26)??P_.y)-t.y)*Math.min(1,dt*10);t.dir=b?sgn(b.x-t.x):t.mv?sgn(dx):t.dir;if(b&&bd<40&&t.at<=0){t.at=.36;t.k++;dmgFoe(b,t.m,{kx:40,dir:t.dir,cols:['#c89cff','#fff']})}if(t.l<=0||P_.dead){puff(t.x,t.y-22,18,['#5a4a8a','#c89cff']);twin=null}}
 for(const s of shots){s.l-=dt;s.vy+=(s.gr||0)*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.rt=(s.rt||0)+dt;
  if(s.foe){if(Math.abs(P_.x-s.x)<s.r+7&&s.y>P_.y-46-s.r*.4&&s.y<P_.y+s.r){if(hurt(s.d,s.x))s.l=0;else if(P_.act&&P_.act.n==='roll')s.l=0}
   if(s.gnd){const u=under(s.x+sgn(s.vx)*6,s.y);if(u===null||Math.abs(u-s.y-9)>3)s.l=0}if(!s.gnd&&(s.y>10||hard(tile(Math.floor(s.x/T),Math.floor(-s.y/T))))){s.l=0;puff(s.x,s.y,8,s.goo?GOO:s.g==='fire'?FIRE:DUST,70);if(s.g==='rock'){quake(4);sfx.hit()}}else if(s.gnd&&Math.random()<.5)puff(s.x,s.y+8,1,DUST,40)}
  else{if(s.boom){if(Math.random()<.6)puff(s.x,s.y,1,FIRE,20,-20,.35,3);if(s.y>P_.y-90&&tile(Math.floor(s.x/T),Math.floor(-s.y/T))||s.y>0||foes.some(e=>!e.dead&&Math.abs(e.x-s.x)<e.w/2+6&&s.y>e.y-e.h&&s.y<e.y)){s.l=0;radius(s.x,s.y,s.boom,s.m,s.o);puff(s.x,s.y,16,FIRE,120,60,.45,3);quake(3);sfx.hit()}}
   else if(s.tick){s.k=(s.k||0)-dt;if(s.k<=0){s.k=s.tick;radius(s.x,s.y,s.r,s.m,s.o)}puff(s.x+R(-12,12),s.y+R(-12,12),1,ICE,20,0,.3)}else hitBox(s.x-s.r,s.y-(s.arc?22:7),s.x+s.r,s.y+(s.arc?22:7),s.m,s.o,s.hit)}}
 shots=shots.filter(s=>s.l>0);
 for(const q of pools){q.t+=dt;q.tk-=dt;if(q.tk<=0){q.tk=.5;if(Math.abs(P_.x-q.x)<44&&Math.abs(P_.y-q.y)<40&&!P_.dead&&P_.hp<maxHP()){const h=maxHP()*(3+q.L)/200;P_.hp=Math.min(maxHP(),P_.hp+h);parts.push({x:P_.x+R(-12,12),y:P_.y-40,vx:0,vy:-40,g:0,t:0,l:.7,c:'#ff6f8c',s:3})}}if(Math.random()<.4)parts.push({x:q.x+R(-34,34),y:q.y-3,vx:R(-5,5),vy:R(-40,-20),g:0,t:0,l:.9,c:pickR(['#fff','#d8f4f4','#a8e0e0']),s:2})}
 pools=pools.filter(q=>q.t<q.l);
 for(const o of orbs){o.t+=dt;if(o.t<.45){o.vy+=420*dt;o.x+=o.vx*dt;o.y+=o.vy*dt}else{const dx=P_.x-o.x,dy=P_.y-24-o.y,l=Math.hypot(dx,dy)||1,v=(o.t-.3)*560*dt;if(l<v+10){o.got=1;o.c?coin(o.x,o.y):gain(o.v)}else{o.x+=dx/l*v;o.y+=dy/l*v}}}orbs=orbs.filter(o=>!o.got);
 for(const q of props){q.t=(q.t||0)+dt;q.vy+=600*dt;move(q,dt,5,8);if(q.y>10)q.got=1}props=props.filter(q=>!q.got);
 for(const q of bits){q.t+=dt;q.vy+=620*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.r+=q.vx*dt*.08}bits=bits.filter(q=>q.t<1.1);
 for(const q of parts){q.t+=dt;q.vy+=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;}parts=parts.filter(q=>q.t<q.l);
 [nums,rings,bolts,ghosts].forEach(l=>l.forEach(q=>q.t+=dt));nums=nums.filter(q=>q.t<.7);rings=rings.filter(q=>q.t<.35);bolts=bolts.filter(q=>q.t<.22);ghosts=ghosts.filter(q=>q.t<.2);
 let tx=P_.x-VW*.46+P_.dir*22;if(arena)tx=(arena[0]+arena[1])/2-VW*.46;tx=cl(tx,0,L_.end-VW);cam+=(tx-cam)*Math.min(1,dt*5);const wy=wantY();if(P_.gr||P_.vy>200||P_.y-46<camY-VH+20)camY+=(wy-camY)*Math.min(1,dt*(P_.vy>300?8:4));
 if(pend&&!P_.dead&&!P_.act&&P_.ht<=0&&P_.gr){pend--;openCards('Level up!')}}
/* camY is the world height shown at the bottom edge of the screen */
const wantY=()=>Math.min(6,P_.y+VH*.36);
function gain(v){sfx.orb();run.xp+=v;while(run.xp>=xpNeed(run.lvl)){run.xp-=xpNeed(run.lvl);const o=maxHP();run.lvl++;P_.hp+=maxHP()-o+maxHP()*.12;P_.hp=Math.min(P_.hp,maxHP());pend++;sfx.lvl();ring(P_.x,P_.y-24,60,'#ffe14a');puff(P_.x,P_.y-24,24,['#ffe14a','#fff','#ffa524'],130,0,.6)}}
function finishLevel(){const i=run.at,o=run.st[i]||0;run.st[i]=o|stars;const first=run.open<=i+1;run.open=Math.max(run.open,Math.min(LEVELS.length,i+2));save();$('hud').hidden=$('deck').hidden=true;
 const last=i===LEVELS.length-1;menu(last?'You beat them all!':'Area clear!',`Reached level ${run.lvl}, ${got} coins found`,[last?['See the map',toMap]:['Next area',()=>play(i+1)],...(last?[]:[['Map',toMap]]),['Again',()=>play(i)]],stars)}
/* ===== cards ===== */
function options(){const act=run.order.length,first=!act;let pool=Object.keys(SK).filter(k=>{const l=run.sk[k]||0;if(l>=(k==='cloud'?3:MAXL))return false;if(first)return !SK[k].p;return SK[k].p||l||act<SLOTS});if(opts.length&&pool.length>5)pool=pool.filter(k=>!opts.includes(k));
 const out=[];while(out.length<3&&pool.length){let r=R(0,pool.reduce((s,k)=>s+wt(k),0)),k=pool[0];for(const q of pool)if((r-=wt(q))<=0){k=q;break}out.push(k);pool=pool.filter(q=>q!==k)}return out}
const wt=k=>run.sk[k]?1.5:SK[k].p?.9:1;let opts=[],openAt=0;
function openCards(t){if(t)opts=[];opts=options();if(!opts.length)return;G_.paused=true;$('ban').classList.remove('on');inp.a=inp.l=inp.r=0;clearPad();openAt=performance.now();if(t)$('lt').textContent=t;const sh=$('shuf');sh.hidden=run.coins<20;sh.textContent='Shuffle, 20 coins';const c=$('cards');c.innerHTML='';ANIC=[];
 opts.forEach((k,i)=>{const l=(run.sk[k]||0)+1,b=document.createElement('button');b.className='card'+(SK[k].p?' pas':'');b.innerHTML=`<div class="ic"></div><b>${SK[k].n}</b><em${l>1?' class="up"':''}>${l>1?'Level '+l:'New!'}</em><span>${SK[k].d}</span>`;const pic=clone_(icon(k,run.char));b.firstChild.append(pic);if(SK[k].p)ANIC.push([k,pic]);b.onclick=()=>choose(i);c.append(b)});$('lvl').hidden=false}
function clone_(i){const c=document.createElement('canvas');c.width=i.width;c.height=i.height;c.getContext('2d').drawImage(i,0,0);return c}
function choose(i){if(!opts[i]||performance.now()-openAt<350)return;audio();const k=opts[i],n=!run.sk[k],o=maxHP();run.sk[k]=(run.sk[k]||0)+1;if(k==='fur')P_.hp+=maxHP()-o;if(n&&!SK[k].p){run.order.push(k);P_.cd[k]=0}opts=[];sfx.pick();$('lvl').hidden=true;G_.paused=false;last=0;save();buildRing(n&&k);hud()}
$('shuf').onclick=()=>{if(run.coins<20)return;run.coins-=20;sfx.pick();openCards()};
/* ===== buttons around Attack ===== */
const POS=[[-268,-92],[-240,-150],[-184,-178],[-124,-168],[-66,-162]];let cdEls={};
function mkBtn(id,cls,ic,pos,key,fn,up){const b=document.createElement('button');b.className='b '+cls;if(id)b.id=id;b.append(ic);if(key)b.insertAdjacentHTML('beforeend',`<kbd>${key}</kbd>`);b.style.left=pos[0]+'px';b.style.top=pos[1]+'px';b.tabIndex=-1;
 b.onpointerdown=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}b.classList.add('dn');audio();fn()};b.onpointerup=b.onpointercancel=()=>{b.classList.remove('dn');up&&up()};b.oncontextmenu=e=>e.preventDefault();$('ring').append(b);return b}
const svgUp=()=>{const s=document.createElement('span');s.className='ar';s.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 2 22 13H16V22H8V13H2Z"/></svg>';s.style.pointerEvents='none';return s};
function buildRing(nw){$('ring').innerHTML='';cdEls={};const a=mkBtn('atk','',clone_(icon('attack')),[-180,-72],'J',()=>{inp.ab=.15;inp.a=1},()=>inp.a=0);a.setAttribute('aria-label','Attack');mkBtn('jmp','',svgUp(),[-72,-76],'',()=>inp.jb=.14).setAttribute('aria-label','Jump');
 run.order.forEach((k,i)=>{const b=mkBtn('','sk'+(k===nw?' new':''),clone_(icon(k,run.char)),POS[i],i+1,()=>useSkill(k));b.setAttribute('aria-label',SK[k].n);b.insertAdjacentHTML('beforeend','<s></s>');cdEls[k]=[b.querySelector('s'),b]})}
let turned=false;const pad=$('pad'),sp=pad.children;function clearPad(){sp[0].classList.remove('dn');sp[1].classList.remove('dn')}
function padMove(e){const r=pad.getBoundingClientRect(),l=turned?e.clientY<r.top+r.height/2:e.clientX<r.left+r.width/2;inp.l=l?1:0;inp.r=l?0:1;sp[0].classList.toggle('dn',l);sp[1].classList.toggle('dn',!l)}
pad.onpointerdown=e=>{e.preventDefault();audio();try{pad.setPointerCapture(e.pointerId)}catch(_){}padMove(e)};pad.onpointermove=e=>{if(e.buttons||e.pressure)padMove(e)};pad.onpointerup=pad.onpointercancel=()=>{inp.l=inp.r=0;clearPad()};pad.oncontextmenu=e=>e.preventDefault();
document.addEventListener('touchmove',e=>{if(!e.target.closest('.ov'))e.preventDefault()},{passive:false});
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(!$('lvl').hidden){if('123'.includes(k))choose(+k-1);return}if(k==='p'||k==='escape'){if(G_.on)G_.paused?resume():pause();return}if(!G_.on||G_.paused)return;audio();
 if(k==='arrowleft'||k==='a')inp.l=1;else if(k==='arrowright'||k==='d')inp.r=1;else if(!e.repeat&&(k===' '||k==='arrowup'||k==='w'||k==='k'))inp.jb=.14;else if(k==='j'||k==='z'){if(!e.repeat)inp.ab=.15;inp.a=1}else if(k>='1'&&k<='5'&&k.length===1){if(run.order[k-1])useSkill(run.order[k-1])}else return;e.preventDefault()});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();if(k==='arrowleft'||k==='a')inp.l=0;if(k==='arrowright'||k==='d')inp.r=0;if(k==='j'||k==='z')inp.a=0});
addEventListener('blur',()=>{inp.l=inp.r=inp.a=0;clearPad()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&G_.on&&!G_.paused)pause()});
/* ===== menus ===== */
const starRow=(el,m)=>{el.innerHTML='';for(let i=0;i<3;i++){const c=clone_(G.star);if(m>>i&1)c.className='on';el.append(c)}};
function menu(t,s,btn,st){G_.paused=true;$('mt').textContent=t;$('ms').textContent=s;$('mst').hidden=st===undefined;if(st!==undefined)starRow($('mst'),st);const m=$('mb');m.innerHTML='';btn.forEach((q,i)=>{const e=document.createElement('button');e.className='go'+(i?' alt':'');e.textContent=q[0];e.onclick=()=>{audio();q[1](e)};m.append(e)});show('menu')}
const sndB=()=>[mute?'Sound: off':'Sound: on',e=>{mute=!mute;store.set('mute',mute);if(mg)mg.gain.value=mute?0:.5;e.textContent=mute?'Sound: off':'Sound: on'}];
function pause(){if(!$('lvl').hidden||!$('menu').hidden)return;menu('Paused',matchMedia('(pointer:fine)').matches?'A and D move, Space jumps, J punches, 1 to 5 use skills.':'Jump again in the air to go higher.',[['Play',resume],sndB(),['Restart area',()=>play(run.at)],['Map',toMap]])}
function resume(){if($('menu').hidden||!P_||P_.dead)return;$('menu').hidden=true;G_.paused=false;last=0}
$('pz').onclick=pause;
function over(){if(G_.boss)L_.boss.lost=(L_.boss.lost||0)+1;menu('Knocked out','You keep your skills. Back to your last flag.',[['Try again',()=>{show('');G_.paused=false;revive();last=0}],['Map',toMap]])}
let sel='panda';
function face(){const f=$('face').getContext('2d'),im=sheet(run.char).a.idle[0]();f.clearRect(0,0,116,116);const z=3.5;f.drawImage(im,52-im.ax*z,58+37*z-im.ay*z,im.width/im.res*z,im.height/im.res*z)}
function off(){G_.on=false;G_.paused=true;G_.boss=null;$('hud').hidden=$('deck').hidden=true}
function toTitle(){off();show('title');cam=0;layout()}
const NC=['#7d9c3c','#a8684c','#3f8a8c'];
function toMap(){off();save();show('map');layout();const n=$('nodes');n.innerHTML='';LEVELS.forEach((l,i)=>{const b=document.createElement('button');b.className='nd'+(i===run.open-1&&!run.st[i]?' nx':'');b.disabled=i>=run.open;b.innerHTML=`<b style="background:${NC[l.w]}">${i+1}</b><span>${l.n}</span><div class="st"></div>`;starRow(b.lastChild,run.st[i]||0);b.onclick=()=>{audio();play(i)};n.append(b)});$('mreset').textContent='Start over'}
$('mback').onclick=toTitle;
$('start').onclick=()=>{audio();run.char=sel;run.open>1?toMap():play(0)};
$('mreset').onclick=e=>{if(e.target.textContent==='Start over'){e.target.textContent='Tap again to erase';return}run=fresh();save();toMap()};
