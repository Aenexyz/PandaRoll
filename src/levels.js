/* ===== LEVELS: each strip is [length, ground height, things], all in tiles, y counted up from that ground =====
 c x y w h coins | a x y n coin arc | j x [y] jar | w x w h crate wall | p x y len ledge | s x y star | k x flag | h x text | G x gong | B x boss
 m monkey r rhino o croc t toad b bat: x [y] */
const T=22;
const LEVELS=[
{n:'Bamboo Path',w:0,m:[
 [11,3,[['h',4,'Move'],['c',6,0,4,1]]],
 [9,3,[['h',2,'Jump twice!'],['p',4,2,4],['c',4,2,4,1],['j',8]]],
 [6,5,[['a',1,1,4]]],
 [12,3,[['h',2.5,'Attack!'],['j',3.6],['j',5],['w',8,3,3],['c',8,0,3,3],['s',9,3]]],
 [9,3,[['m',5],['c',2,0,2,1]]],
 [2,0,[['a',-.5,4,3]]],
 [12,3,[['k',1],['p',4,3,4],['c',4,3,4,1],['p',8.5,5,3],['s',9.5,5],['m',9]]],
 [4,5],[4,7,[['j',2]]],
 [10,4,[['a',0,3,4],['m',4],['m',8]]],
 [3,0,[['p',1,4,1],['c',1,4,1,1]]],
 [11,4,[['k',1],['w',5,2,4],['c',5,0,2,4],['t',9]]],
 [7,6,[['p',2,3,3],['s',3,3],['j',5]]],
 [14,3,[['c',2,0,5,2],['G',10]]]]},
{n:'Warlord Hill',w:0,m:[
 [10,3,[['c',4,0,4,2],['j',8]]],
 [7,5,[['m',4]]],[5,7,[['a',0,1,5]]],
 [10,4,[['p',3,3,5],['t',5,3],['c',3,0,5,1],['s',7,3]]],
 [3,0,[['a',0,5,3]]],
 [11,4,[['k',1],['m',5],['m',8],['p',4,3,3],['j',5,3]]],
 [8,4,[['w',2,4,4],['c',2,0,4,4],['s',3.5,4]]],
 [9,3,[['r',6],['c',1,0,3,1]]],
 [3,0,[['p',1,3,1]]],[3,5,[['j',1]]],[3,0,[['p',1,6,1],['c',1,6,1,1]]],
 [10,4,[['k',1],['p',4,3,3],['p',7.5,6,2],['s',8,6],['t',8]]],
 [22,3,[['c',2,0,4,1],['B',13],['G',17]]]]},
{n:'Lantern Steps',w:1,m:[
 [10,3,[['c',4,0,4,1],['b',8]]],
 [5,5,[['j',1],['j',3]]],[5,7,[['c',1,0,3,2]]],
 [4,0,[['p',0,6,2],['p',2.5,4,1.5]]],
 [12,3,[['k',1],['m',6],['b',9],['p',5,3,5],['c',5,3,5,1],['s',7,5]]],
 [9,3,[['w',2,3,5],['c',2,0,3,5],['o',7]]],
 [7,6,[['a',1,1,5],['j',5]]],
 [3,0,[['a',0,7,3]]],
 [11,4,[['k',1],['o',7],['p',3,3,3],['p',6.5,5,3],['s',7.5,5],['m',7.5,5]]],
 [6,6,[['b',3]]],[4,8,[['j',2]]],
 [10,4,[['p',2,3,3],['s',3,0],['t',7],['c',5,0,3,2]]],
 [13,3,[['c',2,0,4,2],['G',9]]]]},
{n:'Festival Fight',w:1,m:[
 [10,3,[['j',5],['j',6.4],['c',7.5,0,2,1]]],
 [8,5,[['o',5],['p',2,3,3],['s',3,3]]],
 [3,0,[['a',0,6,3]]],
 [9,5,[['b',4],['m',7],['c',2,0,4,1]]],
 [6,8,[['j',1],['j',4]]],
 [12,4,[['k',2],['w',5,3,4],['c',5,0,3,4],['r',10]]],
 [4,0,[['p',1,4,2],['c',1,4,2,1]]],
 [10,4,[['t',4],['t',8],['p',3,3,5],['c',3,3,5,1],['p',8.6,6,1.4],['s',8.8,6]]],
 [5,6,[['b',3]]],
 [10,4,[['k',1],['m',5],['o',8],['w',3,1,3],['s',9,0]]],
 [22,3,[['c',2,0,4,1],['B',13],['G',17]]]]},
{n:'Crystal Works',w:2,m:[
 [10,3,[['c',4,0,4,2],['t',8]]],
 [3,0,[['p',1,4,1]]],[4,5,[['j',2]]],[3,0,[['p',1,7,1],['s',1,8]]],
 [11,4,[['k',1],['o',5],['b',8],['p',4,3,4],['c',4,3,4,1]]],
 [8,6,[['r',5]]],[6,8,[['a',0,1,5]]],
 [10,4,[['w',3,4,3],['c',3,0,4,3],['m',8.5],['p',3,4,4],['s',5,4]]],
 [4,0,[['p',1,3,2],['a',0,5,4]]],
 [12,3,[['k',1],['t',5],['o',9],['p',5,3,3],['j',6,3],['p',8.5,5.0,3],['b',9]]],
 [5,5],[5,7,[['j',2],['j',3.5]]],
 [9,4,[['r',5],['s',7.5,3]]],
 [13,3,[['c',2,0,5,2],['G',9]]]]},
{n:'Twin Croc Lair',w:2,m:[
 [10,3,[['c',4,0,4,1],['m',7],['m',9]]],
 [7,5,[['o',4]]],[4,0,[['p',0,6,1.5],['p',2.4,7,1.6],['c',2.4,7,2,1]]],
 [9,5,[['k',1],['b',5],['t',7],['p',3,3,4],['s',4.5,3]]],
 [10,3,[['w',2,5,4],['c',2,0,5,4],['j',8.4]]],
 [9,5,[['r',5],['p',2,3,3],['j',3,3]]],
 [3,0,[['a',0,6,3]]],
 [11,4,[['k',1],['o',5],['o',8],['p',4,3,3],['p',7.4,5,2.6],['s',8.4,5]]],
 [6,7,[['b',3],['c',1,0,4,1]]],
 [10,4,[['r',6],['w',8,1,3],['s',9,0]]],
 [24,3,[['k',2],['c',4,0,4,1],['B',15],['G',19]]]]}
];
const BOSS=['','warlord','','gorilla','','hydra'];
const ROWS=17;
let L_=null;
function loadLevel(i){const d=LEVELS[i],W=d.m.reduce((s,q)=>s+q[0],0),g=new Uint8Array(W*ROWS),o={i,d,W,g,w:d.w,coins:[],jars:[],walls:[],stars:[],flags:[],hints:[],foes:[],gong:null,boss:null,end:W*T,ch:{}};let x0=0;
 const set=(c,r,v)=>{if(c>=0&&c<W&&r>=0&&r<ROWS)g[c*ROWS+r]=v};
 for(const [len,h,it] of d.m){for(let c=0;c<len;c++)for(let r=0;r<h;r++)set(x0+c,r,1);
  for(const q of it||[]){const k=q[0],b=h||0,x=(x0+q[1])*T,Y=y=>-(b+(y||0))*T;
   if(k==='c')for(let a=0;a<q[3];a++)for(let e=0;e<q[4];e++)o.coins.push({x:x+(a+.5)*T,y:Y(q[2]+e)-11});
   else if(k==='a')for(let a=0;a<q[3];a++)o.coins.push({x:x+(a+.5)*T,y:Y(q[2])-11-Math.sin((a+.5)/q[3]*Math.PI)*20});
   else if(k==='p'){const c0=Math.round(x0+q[1]),n=Math.max(1,Math.round(q[3]));for(let a=0;a<n;a++)set(c0+a,b+q[2]-1,2)}
   else if(k==='w'){const c0=x0+q[1],id=o.walls.length;for(let a=0;a<q[2];a++)for(let e=0;e<q[3];e++)set(c0+a,b+e,3);o.walls.push({c:c0,r:b,w:q[2],h:q[3],x,y:Y(0)})}
   else if(k==='j')o.jars.push({x,y:Y(q[2])});else if(k==='s')o.stars.push({x:x+11,y:Y(q[2])-13,i:o.stars.length});
   else if(k==='k')o.flags.push({x,y:Y(0)});else if(k==='h')o.hints.push({x,y:Y(0),t:q[2]});else if(k==='G')o.gong={x,y:Y(0)};
   else if(k==='B')o.boss={x,y:Y(0)};else o.foes.push({k:{m:'monkey',r:'rhino',o:'croc',t:'toad',b:'bat'}[k],x,y:Y(q[2])})}
  x0+=len}
 return L_=o}
const tile=(c,r)=>c<0||c>=L_.W?1:r<0||r>=ROWS?0:L_.g[c*ROWS+r];
const hard=v=>v===1||v===3;
/* top of the first ground at or under a point, or null over water */
function under(x,y){const c=Math.floor(x/T);if(c<0||c>=L_.W)return null;for(let r=Math.min(ROWS-1,Math.ceil(-y/T-.02)-1);r>=0;r--)if(tile(c,r))return -(r+1)*T;return null}
/* move a body and bump it against the tiles */
function move(o,dt,hw,h){o.wall=0;o.x+=o.vx*dt;const d=o.vx>0?1:-1,ex=o.x+d*hw,c=Math.floor(ex/T);if(o.vx)for(let y=o.y-3;y>o.y-h;y-=T*.6)if(hard(tile(c,Math.floor(-y/T)))){o.x=d>0?c*T-hw-.01:(c+1)*T+hw+.01;o.wall=d;break}
 const oy=o.y;o.y+=o.vy*dt;o.gr=0;const a=Math.floor((o.x-hw+3)/T),b=Math.floor((o.x+hw-3)/T);
 if(o.vy>=0){const r=Math.ceil(-o.y/T)-1,top=-(r+1)*T;for(let q=a;q<=b;q++){const v=tile(q,r);if(hard(v)&&o.y-top<16||v===2&&oy<=top+.5){o.y=top;o.vy=0;o.gr=1;o.soft=v===2;break}}}
 else{const r=Math.floor(-(o.y-h)/T);for(let q=a;q<=b;q++)if(hard(tile(q,r))){o.y=-r*T+h+.01;o.vy=0;break}}}
