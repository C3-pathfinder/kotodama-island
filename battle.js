"use strict";
/* ===== バトル =====  ・がめん（canvas）の えんしゅつ → ・ワザ → ・しんこう の じゅん */
const BIM={},bimg=n=>BIM[n]||(BIM[n]=P(`assets/px/i/${n}.png`),BIM[n].onload=arenaSize,BIM[n]),bgimg=n=>BIM["bg_"+n]||(BIM["bg_"+n]=P(`assets/px/bg/${n}.webp`));
const FLY=["leaf","match","crumb","jelly","ink","mokorin2"],BOSS=["robo","tree","whale","hippo","king"];
// モンスターの ワザの えんしゅつ
const MOVE={mokorin:"wool",mokorin2:"storm",kantera:"lamp",kantera2:"beam",dongura:"drill",dongura2:"meteor",
 bean:"tackle",rabbit:"leafs",pot:"claw",frog:"note",robo:"laser",squirrel:"nuts",leaf:"sting",mush:"stars",fox:"claw",tree:"quake",shell:"claw",penguin:"ice",jelly:"bolt",octo:"water",whale:"wave",
 rock:"tackle",match:"fire",dino:"quake",kaba:"tackle",hippo:"breath",crumb:"dark",squid:"inks",ink:"laser",uni:"ice",king:"erase"};
// おうえんの しゅるい: heal かいふく / hint ヒント / guard まもり / hit こうげき
const ROLE={bean:"heal",rabbit:"heal",jelly:"heal",frog:"heal",uni:"heal",penguin:"heal",mush:"hint",ink:"hint",fox:"hint",crumb:"hint",octo:"hint",king:"hint",dino:"hint",
 pot:"guard",shell:"guard",kaba:"guard",tree:"guard",whale:"guard",robo:"hit",squirrel:"hit",leaf:"hit",rock:"hit",match:"hit",hippo:"hit",squid:"hit"};
const ROLEN={heal:"かいふく",hint:"ヒント",guard:"まもり",hit:"こうげき"};
const roleOf=n=>ROLE[n]||"heal";

let A=null;
const glowC={};
function glow(col){if(glowC[col])return glowC[col];const v=document.createElement("canvas");v.width=v.height=64;const c=v.getContext("2d"),g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,"#ffffff");g.addColorStop(.16,col);g.addColorStop(1,col+"00");c.fillStyle=g;c.fillRect(0,0,64,64);return glowC[col]=v}
function sil(im,col){const v=document.createElement("canvas");v.width=im.naturalWidth||1;v.height=im.naturalHeight||1;const c=v.getContext("2d");c.drawImage(im,0,0);c.globalCompositeOperation="source-in";c.fillStyle=col;c.fillRect(0,0,v.width,v.height);return v}
function actor(n,flip,s){return{n,im:bimg(n),flip,s,s0:s,x:0,y:0,dx:0,dy:0,rot:0,sx:1,sy:1,fl:0,a:1,ph:Math.random()*6,fly:FLY.includes(n),ghost:[],aura:0,gone:0}}
const hOf=a=>(a.im.naturalHeight||90)*a.s,mid=a=>({x:a.x+a.dx,y:a.y+a.dy-hOf(a)*.5});
const tw=(d,f,e)=>new Promise(r=>{if(A)A.tw.push({d,t:0,f:f||(()=>{}),e:e||(x=>x),r})}),nap=d=>tw(d);
const eOut=x=>1-(1-x)**3,eIn=x=>x*x*x,eBack=x=>1+2.7*(x-1)**3+1.7*(x-1)**2,rnd=(a,b)=>a+Math.random()*(b-a);
function arenaSize(){if(!A||!A.cv.isConnected)return;const w=A.cv.clientWidth,h=A.cv.clientHeight,d=Math.min(2,devicePixelRatio||1);A.k=Math.max(.5,Math.min(h/188,w/250));A.cv.width=w*d;A.cv.height=h*d;A.kd=A.k*d;A.W=w/A.k;A.H=h/A.k;
  const g=Math.max(0,A.H-188);const nh=A.foe.im.naturalHeight||90,nw=A.foe.im.naturalWidth||90;A.foe.s=Math.min(A.foe.s0,(A.H-40)/nh,A.W*.46/nw);A.me.s=Math.min(A.me.s0,(A.H-30)/(A.me.im.naturalHeight||90),A.W*.46/(A.me.im.naturalWidth||90));A.me.x=A.W*.25;A.me.y=A.H-9-g*.12;A.foe.x=A.W*.74;A.foe.y=A.H-26-g*.22;if(A.sup){const hw=(A.me.im.naturalWidth||90)*A.me.s*.5;A.me.x=A.W*.28;A.sup.x=Math.max(24,A.me.x-hw-10);A.sup.y=A.me.y+3}}
addEventListener("resize",arenaSize);
function arenaStart(foe,bgn,boss,sup){
  const cv=$("#bcv");A={cv,c:cv.getContext("2d"),t:0,last:performance.now(),tw:[],ps:[],over:[],back:[],txt:[],shake:0,dark:0,flash:0,fcol:"#fff",zoom:1,zx:0,zy:0,spd:1,bg:bgimg(bgn),st,
    me:actor(me(),true,/2$/.test(me())?1.2:1.24),foe:actor(foe,false,boss?(foe==="king"?1.6:1.36):1.24),sup:sup?actor(sup,true,.52):null,amb:[...Array(34)].map(()=>[Math.random(),Math.random(),Math.random()])};
  arenaSize();const my=A;cv.onpointerdown=()=>{my.spd=3};cv.onpointerup=cv.onpointerleave=()=>{my.spd=1};
  const f=now=>{if(A!==my||!cv.isConnected)return;const dt=Math.min(.05,(now-my.last)/1000)*my.spd*(window.TESTSPD||1);my.last=now;tick(dt);render();requestAnimationFrame(f)};requestAnimationFrame(f)}
function tick(dt){
  A.t+=dt;const L=A.tw;A.tw=[];for(const w of L){w.t+=dt;w.f(w.e(Math.min(1,w.t/w.d)));if(w.t>=w.d)w.r();else A.tw.push(w)}
  for(const p of A.ps){p.t+=dt;p.vy+=(p.g||0)*dt;if(p.drag){const q=Math.exp(-p.drag*dt);p.vx*=q;p.vy*=q}p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=(p.vr||0)*dt;if(p.trail&&Math.random()<dt*60)A.ps.push(mk(p.x,p.y,{col:p.trail,life:.35,r:p.r*.8,k:"glow",shrink:1}))}
  A.ps=A.ps.filter(p=>p.t<p.life);if(A.ps.length>700)A.ps.splice(0,A.ps.length-700);
  for(const l of["over","back"]){A[l].forEach(o=>o.t+=dt);A[l]=A[l].filter(o=>o.t<o.d)}
  A.txt.forEach(o=>o.t+=dt);A.txt=A.txt.filter(o=>o.t<o.d);
  A.shake=Math.max(0,A.shake-dt*18);A.flash=Math.max(0,A.flash-dt*3.4);
  for(const a of[A.me,A.foe]){a.fl=Math.max(0,a.fl-dt*4);a.ghost.forEach(g=>g.a-=dt*3.2);a.ghost=a.ghost.filter(g=>g.a>0)
    if(a.aura&&Math.random()<dt*40){const m=mid(a);A.ps.push(mk(m.x+rnd(-34,34),a.y+rnd(-6,4),{col:a.aura,vy:-rnd(30,80),life:.8,r:rnd(3,8),k:"glow",shrink:1}))}}
}
const mk=(x,y,o)=>Object.assign({x,y,vx:0,vy:0,rot:0,t:0,life:.6,r:4,col:"#ffffff",k:"sq"},o);
function burst(x,y,cols,n,sp,o={}){for(let i=0;i<n;i++){const a=Math.random()*6.283,v=sp*rnd(.25,1);A.ps.push(mk(x,y,Object.assign({vx:Math.cos(a)*v,vy:Math.sin(a)*v,col:pick(cols),r:rnd(1.5,4),life:rnd(.35,.8),drag:2.5,vr:rnd(-8,8)},o)))}}
const ring=(x,y,col,R=60,d=.4)=>A.over.push({t:0,d,f:(c,q)=>{c.strokeStyle=col;c.globalAlpha=1-q;c.lineWidth=7*(1-q)+1;c.beginPath();c.ellipse(x,y,R*eOut(q),R*.8*eOut(q),0,0,7);c.stroke()}});
const pop=(s,x,y,col="#fff",size=20)=>A.txt.push({s,x,y,col,size,t:0,d:1.05});

function drawP(c,p){const q=p.t/p.life,r=p.shrink?p.r*(1-q):p.grow?p.r*(1+q*p.grow):p.r;c.globalAlpha=Math.min(1,(1-q)*1.8)*(p.al||1);
  if(p.k==="glow"){c.globalCompositeOperation="lighter";c.drawImage(glow(p.col),p.x-r*2,p.y-r*2,r*4,r*4);c.globalCompositeOperation="source-over";return}
  if(p.k==="cloud"){c.drawImage(glow(p.col),p.x-r*2,p.y-r*2,r*4,r*4);return}
  c.save();c.translate(p.x,p.y);c.rotate(p.rot);c.fillStyle=p.col;
  if(p.k==="sq")c.fillRect(-r/2,-r/2,r,r);
  else if(p.k==="leaf"){c.beginPath();c.moveTo(-r*1.6,0);c.quadraticCurveTo(0,-r*1.3,r*1.6,0);c.quadraticCurveTo(0,r*1.3,-r*1.6,0);c.fill();c.fillStyle="#fff8";c.fillRect(-r,-.4,r*2,.8)}
  else if(p.k==="star"){c.beginPath();for(let i=0;i<10;i++){const a=i*.6283-1.57,R=i%2?r*.45:r;c.lineTo(Math.cos(a)*R,Math.sin(a)*R)}c.fill()}
  else if(p.k==="shard"){c.beginPath();c.moveTo(0,-r*2.4);c.lineTo(r*.8,0);c.lineTo(0,r*2);c.lineTo(-r*.8,0);c.fill();c.fillStyle="#ffffffb0";c.beginPath();c.moveTo(0,-r*2.4);c.lineTo(r*.2,0);c.lineTo(0,r*2);c.lineTo(-r*.8,0);c.fill()}
  else if(p.k==="rock"){c.fillStyle="#2a2030";c.beginPath();for(let i=0;i<7;i++){const a=i*.9,R=r*(1+(i%3)*.16)+1.6;c.lineTo(Math.cos(a)*R,Math.sin(a)*R)}c.fill();c.fillStyle=p.col;c.beginPath();for(let i=0;i<7;i++){const a=i*.9,R=r*(1+(i%3)*.16);c.lineTo(Math.cos(a)*R,Math.sin(a)*R)}c.fill();c.fillStyle="#fff5";c.fillRect(-r*.6,-r*.7,r*.7,r*.35)}
  else if(p.k==="nut"){c.fillStyle="#3a2010";c.beginPath();c.ellipse(0,1,r*1.05,r*1.4,0,0,7);c.fill();c.fillStyle="#d88a3a";c.beginPath();c.ellipse(0,1.6,r*.85,r*1.15,0,0,7);c.fill();c.fillStyle="#f7c070";c.fillRect(-r*.4,0,r*.3,r*.8);c.fillStyle="#6b3e1c";c.beginPath();c.ellipse(0,-r*.6,r*1.1,r*.65,0,0,7);c.fill();c.fillRect(-1,-r*1.7,2,r*.6)}
  else if(p.k==="txt"){c.rotate(-p.rot);c.font=`bold ${r*2}px sans-serif`;c.textAlign="center";c.textBaseline="middle";c.lineWidth=3;c.strokeStyle=p.edge||"#2b204a";c.strokeText(p.s,0,0);c.fillText(p.s,0,0)}
  c.restore()}
function drawA(c,a){
  const im=a.im;if(!im.naturalWidth||a.a<=0)return;const w=im.naturalWidth,h=im.naturalHeight,t=A.t+a.ph,br=Math.sin(t*2.6)*.018,hov=a.fly?Math.sin(t*2.2)*4-7:0;
  const X=a.x+a.dx,Y=a.y+a.dy+hov,S=a.s;
  c.globalAlpha=.32*a.a;c.fillStyle="#0a0818";c.beginPath();const sw=w*S*(a.fly?.3:.4)*(1+a.dy/260);c.ellipse(X,a.y-1,Math.max(4,sw),5,0,0,7);c.fill();
  const put=(src,x,y,al)=>{c.save();c.globalAlpha=al;c.translate(x,y);c.rotate(a.rot);c.scale((a.flip?-1:1)*S*a.sx*(1-br),S*a.sy*(1+br));
    // うえに いくほど ゆらゆら ゆれる（いきている かんじ）
    const n=12,sh=h/n;for(let i=0;i<n;i++){const u=1-i/n,o=Math.sin(t*2.6-i*.35)*1.5*u*u;c.drawImage(src,0,i*sh,w,sh,-w/2+o,-h+i*sh,w,sh+.35)}c.restore()};
  // うしろの ひかり（はいけいから うきあがらせる）
  c.globalCompositeOperation="lighter";c.globalAlpha=.17*a.a;const gw=Math.max(w,h)*S*.95;c.drawImage(glow("#cfe4ff"),X-gw,Y-h*S*.5-gw,gw*2,gw*2);c.globalCompositeOperation="source-over";
  a.ghost.forEach(g=>{if(!a.cy)a.cy=sil(im,"#9fe8ff");put(a.cy,g.x,g.y,g.a*.5)});
  put(im,X,Y,a.a);
  if(a.fl>0){if(!a.wh)a.wh=sil(im,"#ffffff");put(a.wh,X,Y,Math.min(1,a.fl)*a.a)}
  if(a.guard){c.globalAlpha=.35+.15*Math.sin(t*6);c.strokeStyle="#ffe680";c.lineWidth=3;c.beginPath();c.ellipse(X,Y-h*S/2,w*S*.62,h*S*.62,0,0,7);c.stroke()}
}
const AMB=[["#ffd0e6","#fff3a0"],["#c8ff9a","#ffffc0"],["#ffffff","#bff4ff"],["#ffb04a","#ff6a2a"],["#e8d8ff","#ffffff"]];
function render(){
  const{c,W,H,kd}=A;c.setTransform(kd,0,0,kd,0,0);c.imageSmoothingEnabled=false;c.globalAlpha=1;
  const sx=(Math.random()-.5)*A.shake*2,sy=(Math.random()-.5)*A.shake*2;c.save();c.translate(W/2+sx,H*.6+sy);c.scale(A.zoom,A.zoom);c.translate(-W/2-A.zx,-H*.6-A.zy);
  const b=A.bg;if(b.naturalWidth){const s=Math.max((W+16)/b.naturalWidth,(H+10)/b.naturalHeight),w=b.naturalWidth*s,h=b.naturalHeight*s;c.drawImage(b,(W-w)/2+Math.sin(A.t*.25)*4-A.zx*.3,(H-h)*.86,w,h)}else{c.fillStyle=THEME[A.st].gr[0];c.fillRect(-20,-20,W+40,H+40)}
  c.fillStyle="#141a3c";c.globalAlpha=.16;c.fillRect(-20,-20,W+40,H+40);c.globalAlpha=1;
  if(A.dark>0){c.globalAlpha=A.dark;c.fillStyle="#0b0a24";c.fillRect(-60,-60,W+120,H+120);c.globalAlpha=1}
  A.back.forEach(o=>{c.save();o.f(c,o.t/o.d);c.restore()});
  const foeFront=A.foe.dx<-30;(foeFront?[A.me,A.foe]:[A.foe,A.me]).forEach(a=>drawA(c,a));if(A.sup)drawA(c,A.sup);c.globalAlpha=1;
  A.ps.forEach(p=>drawP(c,p));c.globalAlpha=1;
  A.over.forEach(o=>{c.save();o.f(c,o.t/o.d);c.restore()});
  // くうきの つぶ
  const up=A.st>2?-1:1;A.amb.forEach((p,i)=>{const s=.02+p[2]*.03,x=((p[0]+Math.sin(A.t*.6+i)*.02+A.t*s*.5)%1)*W,y=(((p[1]+up*A.t*s)%1)+1)%1*H;c.globalAlpha=.3+.3*Math.sin(A.t*2+i);c.globalCompositeOperation="lighter";const r=1+p[2]*2.4;c.drawImage(glow(AMB[A.st][i%2]),x-r*2,y-r*2,r*4,r*4)});c.globalCompositeOperation="source-over";c.globalAlpha=1;
  c.restore();
  if(!A.vig||A.vig.w!==W){const g=c.createRadialGradient(W/2,H*.5,H*.35,W/2,H*.5,Math.max(W,H)*.66);g.addColorStop(0,"#0a082000");g.addColorStop(1,"#0a082088");A.vig={g,w:W}}
  c.fillStyle=A.vig.g;c.fillRect(0,0,W,H);
  if(A.flash>0){c.globalAlpha=Math.min(.9,A.flash);c.fillStyle=A.fcol;c.fillRect(0,0,W,H);c.globalAlpha=1}
  A.top&&A.top(c,W,H);
  c.textAlign="center";c.textBaseline="middle";c.lineJoin="round";for(const o of A.txt){const q=o.t/o.d,z=q<.15?eBack(q/.15):1;c.save();c.globalAlpha=q>.75?(1-q)*4:1;c.translate(o.x,o.y-q*14);c.scale(z,z);c.rotate(-.06);c.font=`900 ${o.size}px "Hiragino Maru Gothic ProN","BIZ UDPGothic",Meiryo,sans-serif`;c.lineWidth=o.size*.3;c.strokeStyle="#2b1640";c.strokeText(o.s,0,0);c.lineWidth=o.size*.12;c.strokeStyle="#fff";c.strokeText(o.s,0,0);c.fillStyle=o.col;c.fillText(o.s,0,0);c.restore()}
}

/* ===== ワザの えんしゅつ =====  a: だす ほう, b: うける ほう, p: つよさ(1 ふつう / 2 ひっさつ) */
const dirOf=a=>a===A.me?1:-1;
const dim=(v,d=.25)=>{const f=A.dark;return tw(d,q=>A.dark=f+(v-f)*q)};
async function windup(a){const d=dirOf(a);await tw(.2,q=>{a.dx=-d*12*q;a.sy=1-.1*q;a.sx=1+.08*q;a.rot=-d*.06*q},eOut)}
function settle(a){const x=a.dx,y=a.dy,r=a.rot;return tw(.3,q=>{a.dx=x*(1-q);a.dy=y*(1-q);a.rot=r*(1-q);a.sx=1+(a.sx-1)*(1-q);a.sy=1+(a.sy-1)*(1-q)},eOut)}
function cast(a){const d=dirOf(a);return tw(.34,q=>{const s=Math.sin(q*3.14);a.dx=d*10*s;a.sy=1+.1*s;a.sx=1-.05*s;a.rot=d*.07*s})}
async function charge(a,cols,d=.45){const m=mid(a);A.back.push({t:0,d:d+.2,f:(c,q)=>{c.globalCompositeOperation="lighter";const r=30+60*q;c.globalAlpha=.7;c.drawImage(glow(cols[0]),m.x-r,m.y-r,r*2,r*2)}});
  for(let i=0;i<26;i++){const g=Math.random()*6.28,R=rnd(50,90),l=rnd(.25,d);A.ps.push(mk(m.x+Math.cos(g)*R,m.y+Math.sin(g)*R,{vx:-Math.cos(g)*R/l,vy:-Math.sin(g)*R/l,life:l,col:pick(cols),r:rnd(2,5),k:"glow"}))}await nap(d)}
async function dash(a,b,over=.8){const d=dirOf(a),x0=a.dx,x1=(b.x-a.x)*over;let n=0;await tw(.2,q=>{a.dx=x0+(x1-x0)*q;a.dy=-Math.sin(q*3.14)*12;a.rot=d*.12;if(n++%2===0)a.ghost.push({x:a.x+a.dx,y:a.y+a.dy,a:.9})},eIn);for(let i=0;i<8;i++)A.ps.push(mk(a.x+a.dx-d*20,a.y,{vx:-d*rnd(20,90),vy:-rnd(5,40),col:"#e8dcc0",r:rnd(3,7),life:.5,k:"cloud",grow:1,al:.6}))}
async function volley(a,b,o){const m=mid(a),z=mid(b),n=o.n,L=[];cast(a);for(let i=0;i<n;i++){const p=mk(m.x+dirOf(a)*20,m.y,{k:o.k,col:pick(o.cols),r:o.r||6,life:9,rot:rnd(0,6),vr:o.vr===undefined?10:o.vr,s:o.s&&pick(o.s),trail:o.trail,drag:0});A.ps.push(p);
    const tx=z.x+rnd(-16,16),ty=z.y+rnd(-24,24),sx=p.x,sy=p.y,arc=rnd(o.arc||10,(o.arc||10)*2.6)*(o.wild&&i%2?-1:1);
    L.push(tw(.36,q=>{p.x=sx+(tx-sx)*q;p.y=sy+(ty-sy)*q-Math.sin(q*3.14)*arc}).then(()=>{p.life=0;b.fl=.6;A.shake=Math.max(A.shake,3);burst(tx,ty,o.cols,7,110,{k:o.hit||"glow",r:3});sfx("tick")}));await nap(o.gap||.07)}await Promise.all(L)}
async function rain(a,b,o){cast(a);const L=[];for(let i=0;i<o.n;i++){const x=b.x+rnd(-52,52),y=b.y-rnd(4,hOf(b)*.5),p=mk(x-dirOf(a)*70,-30,{k:o.k,col:pick(o.cols),r:rnd(o.r*.7,o.r*1.3),life:9,vr:o.vr||0,rot:o.rot||0,trail:o.trail});A.ps.push(p);const x0=p.x;
    L.push(tw(o.d||.38,q=>{p.x=x0+(x-x0)*q;p.y=-30+(y+30)*q},eIn).then(()=>{p.life=0;A.shake=Math.max(A.shake,o.q||4);b.fl=.5;burst(x,y,o.cols,9,130,{k:"glow",r:4});o.boom&&boom(x,y,o.boom);sfx("tick")}));await nap(o.gap||.08)}await Promise.all(L)}
function boom(x,y,cols,R=34){A.over.push({t:0,d:.45,f:(c,q)=>{c.globalCompositeOperation="lighter";c.globalAlpha=1-q;const r=R*(.4+eOut(q)*1.4);c.drawImage(glow(cols[0]),x-r,y-r,r*2,r*2);c.drawImage(glow("#ffffff"),x-r*.5,y-r*.5,r,r)}});burst(x,y,cols,14,170,{r:4,k:"glow"});burst(x,y,["#5a4a50","#8a7a78"],6,60,{k:"cloud",r:8,grow:1.5,life:.8,al:.5})}
async function pillar(b,cols,o={}){const n=o.n||1;for(let i=0;i<n;i++){const x=b.x+(n>1?(i-(n-1)/2)*34:0),w=o.w||34;A.over.push({t:0,d:.6,f:(c,q)=>{c.globalCompositeOperation="lighter";const h=(b.y+30)*eOut(Math.min(1,q*2.4)),ww=w*(q<.6?1:1-(q-.6)/.4);for(const[k,s]of[[0,1.6],[1%cols.length,1],[2%cols.length,.5]]){const g=c.createLinearGradient(x-ww*s,0,x+ww*s,0);g.addColorStop(0,cols[k]+"00");g.addColorStop(.5,cols[k]+"d0");g.addColorStop(1,cols[k]+"00");c.fillStyle=g;c.fillRect(x-ww*s,b.y-h,ww*s*2,h)}}});
    for(let j=0;j<24;j++)A.ps.push(mk(x+rnd(-w*.7,w*.7),b.y,{vy:-rnd(80,280),vx:rnd(-20,20),col:pick(cols),r:rnd(2,6),life:rnd(.4,.9),k:"glow",g:o.g||0}));A.shake=6;b.fl=.7;sfx("tick");await nap(.13)}await nap(.25)}
async function ray(a,b,cols,w,d=.6){const m=mid(a),z=mid(b),s=dirOf(a),x0=m.x+s*22,x1=z.x+s*A.W*.6,y1=z.y+(z.y-m.y)*.5;
  A.over.push({t:0,d,f:(c,q)=>{const gr=Math.min(1,q*5),ww=w*(q>.75?(1-q)*4:1)*(1+Math.sin(A.t*60)*.12),X=x0+(x1-x0)*gr,Y=m.y+(y1-m.y)*gr;c.globalCompositeOperation="lighter";c.lineCap="round";for(const[k,f,al]of[[0,2.2,.35],[0,1.3,.6],[1,.8,.9],[2,.35,1]]){c.globalAlpha=al;c.strokeStyle=cols[k]||"#ffffff";c.lineWidth=Math.max(.5,ww*f);c.beginPath();c.moveTo(x0,m.y);c.lineTo(X,Y);c.stroke()}
    c.globalAlpha=1;const r=ww*2.2;c.drawImage(glow(cols[0]),x0-r,m.y-r,r*2,r*2);if(gr===1){c.drawImage(glow(cols[0]),z.x-r*1.6,z.y-r*1.6,r*3.2,r*3.2)}}});
  A.shake=7;await tw(d,()=>{b.fl=.28;A.shake=Math.max(A.shake,5);if(Math.random()<.8)A.ps.push(mk(z.x+rnd(-14,14),z.y+rnd(-20,20),{vx:s*rnd(40,220),vy:rnd(-120,120),col:pick(cols),r:rnd(2,5),life:.4,k:"glow"}))})}
function zap(x,y,col="#fff6a0",w=5){const pts=[[x+rnd(-40,40),-10]];const n=8;for(let i=1;i<n;i++)pts.push([pts[0][0]+(x-pts[0][0])*i/n+rnd(-15,15),-10+(y+10)*i/n]);pts.push([x,y]);A.flash=.3;A.fcol="#dff0ff";A.shake=9;sfx("zap");
  A.over.push({t:0,d:.24,f:(c,q)=>{c.globalCompositeOperation="lighter";c.globalAlpha=q<.6||q>.75?1-q*.6:.2;for(const[k,s]of[[w*3,"#5a8cff60"],[w*1.4,col],[w*.5,"#ffffff"]]){c.strokeStyle=s;c.lineWidth=k;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}}});burst(x,y,[col,"#ffffff"],16,190,{k:"glow",r:4})}
function slash(b,n,col="#ffffff"){const z=mid(b);for(let i=0;i<n;i++)A.over.push({t:-i*.07,d:.26,f:(c,q)=>{if(q<0)return;c.globalCompositeOperation="lighter";c.translate(z.x+(i-(n-1)/2)*16,z.y);c.rotate(-.7);const l=72,p=eOut(Math.min(1,q*2)),w=8*(1-q);c.fillStyle=col;c.globalAlpha=1-q*.5;c.beginPath();c.moveTo(0,-l);c.quadraticCurveTo(w,0,0,-l+2*l*p);c.quadraticCurveTo(-w,0,0,-l);c.fill()}})}
const FX={
 async tackle(a,b,p){await windup(a);await dash(a,b);const z=mid(b);boom(z.x-dirOf(a)*12,z.y,["#fff0b0","#ffb84a"]);settle(a)},
 async claw(a,b,p){await windup(a);await dash(a,b,.68);slash(b,3);sfx("slash");await nap(.24);settle(a)},
 async wool(a,b,p){await charge(a,["#bfe8ff","#ffffff"],.3);await volley(a,b,{k:"cloud",cols:["#ffffff","#cdeaff"],n:p>1?16:8,r:11,arc:26,wild:1,hit:"cloud",vr:0,trail:"#bfe8ff"})},
 async storm(a,b,p){dim(.62);await charge(a,["#9fd0ff","#ffffff"],.4);cast(a);for(let i=0;i<34;i++)A.ps.push(mk(b.x+rnd(-90,90),rnd(-6,34),{k:"cloud",col:pick(["#6f86b8","#9fb4e0","#4d5f92"]),r:rnd(12,24),life:1.9,vx:rnd(-14,14)}));
  A.over.push({t:0,d:1.2,f:(c,q)=>{c.strokeStyle="#d8f0ff";c.lineWidth=2;for(let i=0;i<7;i++){c.globalAlpha=.5*Math.sin(q*3.14);const y=b.y-i*16,r=20+i*6;c.beginPath();c.ellipse(b.x+Math.sin(A.t*9+i)*5,y,r,r*.28,0,A.t*12+i,A.t*12+i+4.4);c.stroke()}}});await nap(.35);
  for(let i=0;i<(p>1?6:3);i++){zap(b.x+rnd(-26,26),b.y-rnd(0,hOf(b)*.6));b.fl=1;await nap(.15)}await dim(0)},
 async lamp(a,b,p){await charge(a,["#ffb84a","#fff0a0"],.4);cast(a);await ray(a,b,["#ff9a3a","#ffe08a","#ffffff"],p>1?17:8,.5)},
 async beam(a,b,p){dim(.66);await charge(a,["#ffe27a","#ffffff"],.55);cast(a);A.zoom=1.04;sfx("beam");const m=mid(a);for(let i=0;i<4;i++)setTimeout(()=>A&&ring(m.x+30,m.y,"#ffe9a0",50,.5),i*110);await ray(a,b,["#ffd23f","#fff3b0","#ffffff"],p>1?36:19,.85);A.zoom=1;await dim(0)},
 async drill(a,b,p){await windup(a);let n=0;const d=dirOf(a),x1=(b.x-a.x)*.86,x0=a.dx;sfx("slash");await tw(.42,q=>{a.dx=x0+(x1-x0)*q*q;a.rot=d*q*15;if(n++%2===0)a.ghost.push({x:a.x+a.dx,y:a.y,a:.8});A.ps.push(mk(a.x+a.dx,a.y-rnd(0,60),{k:"leaf",col:pick(["#7ed957","#4fae3a","#c98a4a"]),vx:-d*rnd(30,120),vy:rnd(-70,20),r:4,vr:8,life:.6}))});a.rot=0;boom(mid(b).x,mid(b).y,["#b8f07a","#ffd27a"],p>1?60:36);settle(a)},
 async meteor(a,b,p){dim(.6);await charge(a,["#8ee060","#ffe08a"],.4);A.zoom=1.03;await rain(a,b,{k:"nut",cols:["#ffb04a","#ff7a2a","#ffe08a"],n:p>1?15:7,r:11,vr:5,trail:"#ff8a3a",boom:["#ffa040","#ff6a2a","#ffe08a"],q:9,gap:p>1?.075:.1});A.zoom=1;await dim(0)},
 async leafs(a,b,p){await volley(a,b,{k:"leaf",cols:["#7ed957","#4fae3a","#c8f59a"],n:12,r:6,arc:30,wild:1,gap:.045,hit:"leaf"})},
 async nuts(a,b,p){await volley(a,b,{k:"nut",cols:["#c98a4a","#ffd27a"],n:6,r:6,arc:40,gap:.09})},
 async note(a,b,p){for(let i=0;i<3;i++)setTimeout(()=>A&&ring(mid(a).x,mid(a).y,"#c8f59a",44),i*120);await volley(a,b,{k:"txt",s:["♪","♫","♬"],cols:["#ffe26a","#8af0c0","#ff9ad0"],n:8,r:10,arc:22,vr:0,wild:1})},
 async laser(a,b,p){await charge(a,["#6aff8a","#d0ffd8"],.4);cast(a);sfx("beam");await ray(a,b,["#3dff6a","#b8ffc8","#ffffff"],10,.5)},
 async sting(a,b,p){await windup(a);await volley(a,b,{k:"shard",cols:["#ffe04a","#fff6b0"],n:10,r:4,arc:4,gap:.04,vr:0})},
 async stars(a,b,p){dim(.45);await rain(a,b,{k:"star",cols:["#ffe26a","#d9a8ff","#9ad8ff"],n:10,r:9,vr:7,trail:"#d9a8ff"});await dim(0)},
 async quake(a,b,p){await tw(.24,q=>a.dy=-46*q,eOut);await tw(.13,q=>a.dy=-46*(1-q),eIn);A.shake=14;sfx("boom");burst(a.x,a.y,["#b89a78","#8a6f55"],18,150,{k:"rock",r:4,g:300});for(let i=0;i<5;i++){const x=a.x+(b.x-a.x)*(i+1)/5;burst(x,b.y+4,["#b89a78","#e0c8a0"],7,130,{k:"rock",r:rnd(3,7),g:380,life:.7});A.shake=9;await nap(.07)}pillar(b,["#c98a4a","#ffe0a0"],{w:30});await nap(.3)},
 async ice(a,b,p){dim(.35);await rain(a,b,{k:"shard",cols:["#8fe4ff","#d8f8ff","#5ab8ff"],n:11,r:7,trail:"#aef0ff",gap:.06});ring(b.x,mid(b).y,"#d8f8ff",70);await dim(0)},
 async bolt(a,b,p){dim(.5);cast(a);await nap(.25);for(let i=0;i<3;i++){zap(b.x+rnd(-20,20),b.y-rnd(10,50),"#c8a8ff");b.fl=1;await nap(.14)}await dim(0)},
 async water(a,b,p){await volley(a,b,{k:"glow",cols:["#4ab8ff","#a8e8ff"],n:12,r:9,arc:18,gap:.045,trail:"#4ab8ff"})},
 async wave(a,b,p){dim(.4);cast(a);const s=dirOf(a);A.over.push({t:0,d:1,f:(c,q)=>{const X=a.x+(b.x-a.x)*1.5*eIn(q)*1.1,h=80*Math.sin(Math.min(1,q*1.5)*1.57);for(const[k,o]of[["#1f6fc8e0",0],["#4ab0f0e0",10],["#bfeeffd0",22]]){c.fillStyle=k;c.beginPath();c.moveTo(X-s*120,A.H+5);for(let i=0;i<=12;i++){const u=i/12;c.lineTo(X-s*120+s*150*u,b.y+12-(h-o)*Math.sin(u*2.2)+Math.sin(A.t*16+i)*2)}c.lineTo(X+s*36,A.H+5);c.fill()}}});sfx("wave");await nap(.55);burst(b.x,b.y-30,["#bfeeff","#ffffff","#4ab0f0"],46,240,{r:4,g:260,life:.9});b.fl=1;A.shake=11;await nap(.35);await dim(0)},
 async fire(a,b,p){await volley(a,b,{k:"glow",cols:["#ff7a2a","#ffc04a"],n:5,r:12,arc:16,trail:"#ff6a1a",gap:.1});await pillar(b,["#ff5a1a","#ffb03a","#fff0a0"],{w:30})},
 async breath(a,b,p){dim(.55);await charge(a,["#ff7a2a","#ffd060"],.5);cast(a);sfx("fire");await ray(a,b,["#ff4a10","#ffb03a","#fff6c0"],24,.8);await pillar(b,["#ff5a1a","#ffb03a","#fff0a0"],{n:3});await dim(0)},
 async dark(a,b,p){dim(.6);await charge(a,["#9a5aff","#e0b8ff"],.35);await volley(a,b,{k:"glow",cols:["#8a4aff","#d0a0ff"],n:7,r:12,arc:34,wild:1,trail:"#6a2ae0"});await dim(0)},
 async inks(a,b,p){await volley(a,b,{k:"rock",cols:["#3a2458","#22163a"],n:8,r:7,arc:30,hit:"sq"});const z=mid(b);for(let i=0;i<9;i++)A.ps.push(mk(z.x+rnd(-30,30),z.y+rnd(-30,30),{k:"rock",col:"#2a1a44",r:rnd(5,13),life:.8,vy:14}))},
 async erase(a,b,p){dim(.5);await charge(a,["#ffffff","#a8c8ff"],.45);cast(a);const z=mid(b);sfx("slash");for(let i=0;i<4;i++){A.over.push({t:0,d:.5,f:(c,q)=>{c.translate(z.x,z.y-34+i*22);c.rotate(i%2?.2:-.2);const l=A.W*.8*eOut(Math.min(1,q*2));c.globalAlpha=q>.5?(1-q)*2:1;c.fillStyle="#fff";c.fillRect(-A.W*.4*(i%2?-1:1)-(i%2?l:0),-10,l,20);c.fillStyle="#cfe0ff";c.fillRect(-A.W*.4*(i%2?-1:1)-(i%2?l:0),6,l,4)}});burst(z.x,z.y,["#ffffff","#d8d8e8"],10,150,{r:4,g:200});A.shake=8;b.fl=1;await nap(.13)}await nap(.25);await dim(0)}
};
async function impact(b,p){const z=mid(b),d=b===A.foe?1:-1;b.fl=1.1;A.shake=p>1?17:9;A.flash=p>1?.62:.26;A.fcol="#fff";sfx("hit");boom(z.x,z.y,p>1?["#ffe26a","#ff9a3a","#ffffff"]:["#fff0b0","#ffc85a"],p>1?70:40);ring(z.x,z.y,"#ffffff",p>1?110:64);
  await tw(.34,q=>{const s=Math.sin(q*3.14);b.dx=d*18*s*p*.8;b.rot=d*.12*s;b.sx=1+.1*s;b.sy=1-.1*s});b.dx=b.rot=0;b.sx=b.sy=1}
/* せいかいの もじが ひかりに なって とんでいく */
async function kotodama(txt,a){const m=mid(a),x=A.W*.5,y=A.H*.36;sfx("magic");
  A.over.push({t:0,d:.72,f:(c,q)=>{const u=Math.max(0,(q-.5)/.5),e=u*u,X=x+(m.x-x)*e,Y=y+(m.y-y)*e,z=(q<.25?eBack(q/.25):1)*(1-e*.8),r=62*z;c.globalCompositeOperation="lighter";c.globalAlpha=.9;c.drawImage(glow("#ffd23f"),X-r,Y-r,r*2,r*2);c.globalCompositeOperation="source-over";c.globalAlpha=1;c.translate(X,Y);c.scale(z,z);c.font=`900 ${txt.length>2?38:50}px "Hiragino Maru Gothic ProN","BIZ UDPGothic",Meiryo,sans-serif`;c.textAlign="center";c.textBaseline="middle";c.lineJoin="round";c.lineWidth=9;c.strokeStyle="#c0601a";c.strokeText(txt,0,2);c.lineWidth=5;c.strokeStyle="#fff";c.strokeText(txt,0,0);const g=c.createLinearGradient(0,-24,0,24);g.addColorStop(0,"#fff7b0");g.addColorStop(1,"#ff9a2a");c.fillStyle=g;c.fillText(txt,0,0)}});
  burst(x,y,["#ffe26a","#ffffff"],20,120,{k:"glow",r:4});await nap(.7);a.fl=.8;burst(m.x,m.y,["#ffe26a","#ffffff"],16,130,{k:"glow",r:5})}
/* ひっさつわざの カットイン */
async function cutin(a,name,col="#ff8a2a",dur=1.25){sfx("cutin");const im=a.im,fl=a.flip;const big=A;
  let k=0;big.top=(c,W,H)=>{const q=k,o=q<.18?eOut(q/.18):q>.85?1-(q-.85)/.15:1,h=H*.72*o,cy=H*.5;c.save();c.fillStyle="#0b0a24b0";c.fillRect(0,0,W,H);c.beginPath();c.moveTo(0,cy-h/2+8);c.lineTo(W,cy-h/2-8);c.lineTo(W,cy+h/2-8);c.lineTo(0,cy+h/2+8);c.closePath();c.save();c.clip();
    const g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,"#3a1660");g.addColorStop(.5,col);g.addColorStop(1,"#fff0a0");c.fillStyle=g;c.fillRect(0,0,W,H);c.globalAlpha=.5;c.fillStyle="#fff";for(let i=0;i<26;i++){const y=(i*37%100)/100*H,x=W-((big.t*900+i*173)%(W+160));c.fillRect(x,y,70+i%5*20,1+i%3)}c.globalAlpha=1;
    const s=Math.min(2.4,H*.74/(im.naturalHeight||90),W*.46/(im.naturalWidth||90)),x=W*.24+(1-eOut(Math.min(1,q*4)))*-W*.5+q*14;c.save();c.translate(x,cy+im.naturalHeight*s*.5);c.scale(fl?-s:s,s);c.drawImage(im,-im.naturalWidth/2,-im.naturalHeight);c.restore();c.restore();
    if(q>.16){const z=q<.28?eBack((q-.16)/.12):1,fs=Math.min(34,W*.47/name.length);c.translate(W*.745,cy);c.rotate(-.05);c.scale(z,z);c.font=`900 ${fs}px "Hiragino Maru Gothic ProN","BIZ UDPGothic",Meiryo,sans-serif`;c.textAlign="center";c.textBaseline="middle";c.lineJoin="round";c.lineWidth=fs*.34;c.strokeStyle="#3a1040";c.strokeText(name,0,0);c.lineWidth=fs*.13;c.strokeStyle="#fff";c.strokeText(name,0,0);c.fillStyle="#ffe04a";c.fillText(name,0,0)}c.restore()};
  await tw(dur,q=>k=q);big.top=null;A.flash=.6;A.fcol="#fff"}
/* たおした とき: もじが あふれて、もやもやが はれる */
async function melt(b){const z=mid(b),h=hOf(b);for(let i=0;i<4;i++){b.fl=1.2;await nap(.09)}sfx("down");const S_="あいうえおかきくけこ一二三四五日月山川花123456789";
  await tw(.85,q=>{b.a=1-q;b.sy=1+q*.12;b.fl=.6;if(Math.random()<.8)A.ps.push(mk(b.x+rnd(-36,36),b.y-rnd(0,h),{k:"txt",s:S_[R(0,S_.length-1)],col:pick(["#ffe26a","#ffffff","#9af0ff"]),edge:"#7a4a00",vy:-rnd(30,110),vx:rnd(-20,20),r:rnd(5,9),life:1.1}));if(Math.random()<.7)A.ps.push(mk(b.x+rnd(-36,36),b.y-rnd(0,h),{k:"glow",col:"#fff3a0",vy:-rnd(40,120),r:rnd(3,7),life:.8}))})}

/* ===== しんこう ===== */
let TW=null; // ことだまタワー
const hearts=(n,m=3)=>[...Array(m)].map((_,i)=>img("red_heart",i<n?"":"off")).join("");
function battle(o){
  scene="battle";busy=false;const boss=o.t==="B",foe=o.foe,lv=o.lv,mh=maxHp(),eh=boss?5:o.t==="R"?4:3,sup=(fixTeam(),S.sup);bgm(boss||o.t==="R"?"boss":"battle");
  B={o,foe,lv,eh,eh0:eh,ph:o.t==="T"?TW.ph:mh,mh,n:R(0,1),lock:true,gauge:0,combo:0,best:0,sup,supUsed:!sup,guard:false,arm:false};const b=B;
  bar(`${boss?"ボスバトル！":o.t==="g"?"ケシケシだんと しょうぶ！":o.t==="R"?"シロと しょうぶ！":o.t==="T"?`ことだまタワー ${TW.f}かい`:"バトル！"} ${"★".repeat(lv)+"☆".repeat(3-lv)}`,[["← にげる",()=>{A=null;if(o.t==="T"){towerEnd();return}F.safe=6;stage()}]]);
  view.innerHTML=`<div id="battle"><div id="arena"><canvas id="bcv"></canvas><div id="combo"></div></div>
  <div id="hud"><div class="tag tme"><b>${MON[me()].n} <small>Lv${lvOf()}</small></b><div class="hearts" id="ph"></div></div>
  <div id="acts"><button id="ult"><i id="orbs"></i><span>ひっさつ</span></button>${sup?`<button id="sup">${img(sup)}<span>${ROLEN[roleOf(sup)]}</span></button>`:""}<button id="i_berry">${img("it_berry")}<span></span></button><button id="i_lens">${img("it_lens")}<span></span></button><button id="i_bell">${img("it_bell")}<span></span></button></div>
  <div class="tag tfoe"><b>${MON[foe].n}</b><div class="hearts" id="eh"></div></div></div>
  <div id="q" aria-live="polite"></div><div id="choices"></div></div>`;
  arenaStart(foe,"bg"+(o.t==="T"?R(0,4):st)+(boss?"b":""),boss,sup);showHp();
  $("#ult").onclick=()=>{if(b.lock||b.gauge<3)return;b.arm=!b.arm;sfx("magic");A.me.aura=b.arm?"#ffd23f":0;showHp()};
  if(sup)$("#sup").onclick=()=>useSup(b);
  $("#i_berry").onclick=eat;$("#i_lens").onclick=()=>{if(b.lock||!(S.lens>0)||b.hint)return;S.lens--;save();hint(b);say(T.lens)};$("#i_bell").onclick=()=>{if(b.lock||!(S.bell>0)||b.guard)return;S.bell--;save();b.guard=true;A.me.guard=1;sfx("heal");showHp();say(T.bell)};
  // とうじょう
  $("#q").innerHTML=`<h2>${T.appear(foe)}</h2>`;say(T.appear(foe));
  (async()=>{A.me.dx=-A.W*.5;A.foe.dx=A.W*.5;if(boss){A.dark=.7;A.foe.aura=foe==="king"?"#a8c8ff":foe==="hippo"?"#ff6a2a":"#9a5aff"}
    tw(.55,q=>A.me.dx=-A.W*.5*(1-q),eOut);await tw(boss?.95:.55,q=>A.foe.dx=A.W*.5*(1-q),eOut);if(B!==b)return;
    if(boss){A.shake=14;sfx("boom");await cutin(A.foe,MON[foe].n,"#c0304a",1.35);if(B!==b)return;dim(0);A.foe.aura=0}else{A.foe.dy=0;await tw(.25,q=>A.foe.dy=-14*Math.sin(q*3.14));await nap(.75)}
    if(B===b)ask()})();
}
function showHp(){if(!B||!$("#ph"))return;$("#ph").innerHTML=hearts(B.ph,B.mh);$("#eh").innerHTML=hearts(B.eh,B.eh0);
  const u=$("#ult");u.disabled=B.gauge<3;u.classList.toggle("ready",B.gauge>=3);u.classList.toggle("arm",B.arm);u.lastChild.textContent=B.arm?"じゅんびOK！":"ひっさつ";$("#orbs").innerHTML="●".repeat(B.gauge)+"○".repeat(3-B.gauge);
  if($("#sup"))$("#sup").disabled=B.supUsed;
  for(const[k,dis]of[["berry",B.ph>=B.mh],["lens",B.hint],["bell",B.guard]]){const e=$("#i_"+k);e.lastChild.textContent="×"+(S[k]||0);e.disabled=!(S[k]>0)||dis}}
function healFx(){const m=mid(A.me);sfx("heal");for(let i=0;i<30;i++)A.ps.push(mk(m.x+rnd(-36,36),A.me.y-rnd(0,20),{k:i%3?"glow":"star",col:pick(["#8affa0","#fff6a0","#ffffff"]),vy:-rnd(40,130),r:rnd(3,6),life:rnd(.5,1)}));ring(m.x,m.y,"#8affa0",60)}
function eat(){if(!B||B.lock||!(S.berry>0)||B.ph>=B.mh||B.ph<1)return;S.berry--;B.ph++;save();healFx();showHp();say(T.eat)}
function hint(b){b.hint=true;let n=0;sfx("magic");[...$("#choices").children].filter(x=>x.textContent!==b.q.ans).sort(()=>Math.random()-.5).forEach(x=>{if(n++<2){x.disabled=true;x.classList.add("cut")}});showHp()}
async function useSup(b){
  if(b.lock||b.supUsed)return;const r=roleOf(b.sup);if(r==="heal"&&b.ph>=b.mh||r==="hint"&&b.hint||r==="guard"&&b.guard)return;
  b.supUsed=true;b.lock=true;showHp();say(T.sup(b.sup));sfx("magic");const s=A.sup;pop(ROLEN[r]+"！",s.x+20,s.y-60,"#9af0ff",17);await tw(.4,q=>{s.dy=-30*Math.sin(q*3.14)});
  if(r==="heal"){b.ph++;healFx()}if(r==="guard"){b.guard=true;A.me.guard=1}if(r==="hint")hint(b);
  if(r==="hit"){const x=s.dx;s.flip=true;await FX.stars(A.me,A.foe,1);await impact(A.foe,1);b.eh--;showHp()}
  if(B!==b)return;b.lock=false;showHp();if(b.eh<=0){b.lock=true;await nap(.5);win()}
}
function ask(){
  const b=B;b.hint=false;
  // まちがえた もんだいは すこし あけて もう一度（いまの レベルまでの ものだけ）
  const r=S.review.findIndex(q=>q.lv<=b.lv&&(q.wait=(q.wait||0)-1)<0);
  b.q=r>=0?S.review.splice(r,1)[0]:makeQ(b.lv,b.n++%2?"math":"kanji");
  b.q.opts=shuffle(b.q.opts);save();b.lock=false;showHp();
  $("#q").innerHTML=`<div>${r>=0?"🔁 もういちど！ ":""}${b.q.small}</div><div class="big">${b.q.big}</div>`;
  $("#choices").innerHTML="";
  b.q.opts.forEach(o=>{const e=document.createElement("button");e.textContent=o;e.onclick=()=>answer(o,e);$("#choices").append(e)});
  say(b.q.read);
}
async function answer(o,btn){
  if(B.lock)return;B.lock=true;const b=B,q=b.q,ok=o===q.ans,me_=A.me,fo=A.foe;
  $("#choices").querySelectorAll("button").forEach(x=>{x.disabled=true;x.classList.add(x.textContent===q.ans?"good":"dimm")});
  if(ok){
    const ul=b.arm,p=ul?2:1;b.combo++;b.best=Math.max(b.best,b.combo);const g0=b.gauge;b.gauge=ul?0:Math.min(3,b.gauge+1);b.arm=false;b.eh=Math.max(0,b.eh-p);
    const line=ul?T.ult(me()):T.hit(me());$("#q").innerHTML=`<h2>⭕ ${line}</h2>`;say(line);const talkT=nap(ul?3.6:2.7);
    await kotodama(q.type==="yomi"?q.big[0]:q.ans,me_);if(B!==b)return;
    if(ul){me_.aura=0;await cutin(me_,MON[me()].w)}if(B!==b)return;
    await FX[MOVE[me()]](me_,fo,p);if(B!==b)return;
    pop(ul?"かいしん！":pick(["ズバッ！","ドカン！","バシッ！"]),fo.x,mid(fo).y-24,ul?"#ff5a3a":"#ffd23f",ul?32:24);await impact(fo,p);if(B!==b)return;showHp();
    if(b.combo>=2){const c=$("#combo");c.textContent=`${b.combo}れんぞく！`;c.className="";void c.offsetWidth;c.className="on"}
    await talkT;if(B!==b)return;
    if(!b.eh){await melt(fo);if(B===b)win();return}
    if(b.o.t==="B"&&!b.p2&&b.eh<=2){b.p2=1;const t=b.foe==="king"?T.king2:T.boss2;$("#q").innerHTML=`<h2>${t}</h2>`;say(t);fo.aura=b.foe==="king"?"#a8c8ff":"#ff4a6a";sfx("boom");A.shake=13;await tw(.6,q=>{fo.sx=fo.sy=1+.14*Math.sin(q*3.14)});await nap(1.9);if(B!==b)return}
    if(b.gauge===3&&g0<3&&!S.ultTip){S.ultTip=1;save();$("#q").innerHTML=`<h2>${T.full}</h2>`;say(T.full);showHp();await nap(3.6);if(B!==b)return}
    ask();
  }else{
    btn.classList.add("bad");b.combo=0;S.review.push(Object.assign({},q,{wait:2}));save();
    $("#q").innerHTML=`<div>おしい！ ${MON[b.foe].n}の こうげき！</div><div class="big">${q.big} → ${q.ans}</div><button class="main" id="nx" disabled>つぎへ ▶</button>`;say(T.miss(q.told));
    await FX[MOVE[b.foe]](fo,me_,1);if(B!==b)return;
    if(b.guard){b.guard=false;me_.guard=0;ring(mid(me_).x,mid(me_).y,"#ffe680",80);sfx("heal");pop("ガード！",me_.x,mid(me_).y-20,"#ffe680",24);settle(fo)}
    else{b.ph--;await impact(me_,1)}
    if(B!==b)return;showHp();if(!b.ph)tw(.5,q=>{me_.rot=-.35*q;me_.a=1-.45*q});
    const n=$("#nx");n.disabled=false;n.onclick=()=>{if(B===b)b.ph?ask():lose()};n.focus();
  }
}
function lose(){const o=B.o;B.lock=true;if(o.t==="T")return towerEnd();talk([T.tired(me()),T.again],me(),()=>battle(o))}
function win(){
  const b=B,{o,foe}=b,boss=o.t==="B",isNew=!S.friends.includes(foe),lv0=lvOf(),hp0=maxHp();b.lock=true;sfx(boss?"clear":"win");
  if(isNew)S.friends.push(foe);S.exp=(S.exp||0)+(boss?3:o.t==="R"?2:1);const coin=(boss?10:o.lv+1)+(b.best>=3?2:0);S.coin=(S.coin||0)+coin;
  if(o.t==="T"){TW.ph=b.ph;save();return towerNext(coin,isNew?foe:null)}
  F.wins++;if(o.t!=="w"&&o.t!=="R")o.gone=1;if(o.t==="R")F.sh=1;F.safe=7;
  const first=boss&&S.cleared===st;
  if(boss){S.cleared=Math.max(S.cleared,st+1);delete S.field[st];F.done=1;save()}else saveField();
  const lines=[T.won(foe)];
  if(o.t==="g")lines.push(T.gruntEnd);
  if(isNew){lines.push(T.friend(foe));if(!S.supTip){S.supTip=1;lines.push(T.supTip)}}
  if(!S.sup&&!same(foe,me()))S.sup=foe;
  if(lvOf()>lv0){lines.push(T.up);if(maxHp()>hp0)lines.push(T.heart)}save();
  $("#q").innerHTML=`<h2 class="gain">${img("it_coin")} ＋${coin}　　⭐ けいけん ＋${boss?3:o.t==="R"?2:1}</h2>`;$("#choices").innerHTML="";
  let next=stage;if(boss)next=()=>bossEnd(st,first);else if(o.t==="R")next=()=>{stage();talk(STORY.rivalEnd[st],"p_shiro")};else if(F.wins>=3&&!F.sh)next=()=>{stage();rival()};
  talk(lines,foe,!S.evo&&lvOf()>=EVO?()=>evolve(next):next);
}

/* ===== ことだまタワー（クリアごの おたのしみ） ===== */
function tower(){TW={f:0,ph:maxHp()};bgm("s4");talk([T.tower],"p_koto",()=>towerNext(0))}
function towerNext(coin,neu){TW.f++;const go=()=>{const f=TW.f,lv=f<4?1:f<9?2:3,all=STAGES.flatMap(s=>s.foes);st=Math.min(4,(f-1)%5);if(!F)F=buildField(0);battle({t:"T",lv,foe:f%5?pick(all.filter(x=>!BOSS.includes(x))):BOSS[(f/5-1)%5|0]})};
  if(TW.f>1&&TW.f%3===1&&TW.ph<maxHp()){TW.ph++;sfx("heal")}
  if(TW.f===1)return go();$("#q").innerHTML=`<h2 class="gain">${img("it_coin")} ＋${coin}　つぎは ${TW.f}かい！</h2>`;$("#choices").innerHTML="";const b=document.createElement("button");b.className="main";b.textContent="つぎの かいへ ▶";b.onclick=go;$("#choices").append(b);b.focus()}
function towerEnd(){const f=TW?TW.f:1,best=Math.max(S.tower||0,f-1);const rec=f-1>(S.tower||0);S.tower=best;save();A=null;B=null;talk([rec?T.towerRec:T.towerEnd],"p_koto",world)}
