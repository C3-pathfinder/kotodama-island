"use strict";
/* ===== マップ =====  1もじ = 2×2マス。30もじ×20ぎょう = 60×40マス
 T木(かべ) .じめん =みち "草むら(モンスターが とびだす) ~みず h家(2×2) xいえの つづき o岩や きりかぶ
 Sスタート m★モンスター n★★モンスター g団員 N村の人 Kかんばん C宝箱 Bボス */
const MAPS=[
[
'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
'TT......TTT""""TTTTTT.....C.TT',
'TT.hxhx..TT"m"".TTTT.""""...TT',
'TT.xxxx.N.=====..TTT.""n"".oTT',
'TT..==....=...==..TT.""""..TTT',
'TT.K.======.m..=..T...==..n.TT',
'TThx.=..NT""".g=..o...=.""".TT',
'TTxx.=...T""".======g==.""".TT',
'TT..S=..TTT.m.=...T..=.....TTT',
'TT...=..TTTT..=.o.TT.==TTTTTTT',
'TTTT.=.TTTTT.""m"".TT.=.TTTTTT',
'TT~~~=..TTT..""""".TT.=.."".TT',
'TT~~~==..m...=.TT.....=."n".TT',
'TT~~~.=======g=.T.""..=.""..TT',
'TTC.~..m.TT.=..TT."n".====.TTT',
'TT....."".TT=.TTTT.""..TT=.TTT',
'TTTT.""m".TT==..n......TT=..TT',
'TTTTT.""".TTT.=======g====B.TT',
'TTTTTT.C.TTTTT....o....TT...TT',
'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT'],
[
'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
'TTC..TTT."""".TTTT..n..TTT.CTT',
'TT.""..T.""m"..TT.""""..TT..TT',
'TT."m".....===..T.""n"...g..TT',
'TTT""..T.===.=....====.TT==.TT',
'TTTT.=====T..=T.===.TT.TTT=.TT',
'TT...=.TTTTT.===g=.o.T.TTT=.TT',
'TT.N.=.TTo.TT.=...TT""".T.=.TT',
'TT.K.=.TT.m.T.=TT.T""n"..==.TT',
'TT..S=.T.""".g=TT.."""..T=.TTT',
'TT...=.T.""".TT==.TT..TTT=.TTT',
'TTT.==..TTT..TTT=..TTTTTT==.TT',
'TTTT=.m..TTT..""==.o.""TTT=.TT',
'TT..=="".TTTT."n".==.""n.g=.TT',
'TT.o.="".oTTT.""".T==""TT=..TT',
'TT.m.==.....=====.TT=.TTT=.TTT',
'TT."".=======..T.=g==TTT==.TTT',
'TT."".TTT.m.TTTT.TT.====.TTTTT',
'TTC..TTTTT..TTTTTTT..n.B.TTTTT',
'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT'],
[
'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
'TTTT......TTTTTTTT.....TTTTTTT',
'TTT.."".m..TTTTT..""n"...TTTTT',
'TT..."".o...TT...."""...o..TTT',
'TT.S.....====g=====....""".CTT',
'TT.K.=====..TT....==.g.""n".TT',
'TT.N.=..m..TTTTo...=...""".TTT',
'TTo..=...TTTTTTT...==...TTTTTT',
'TTT..=..TTTTTTTTT.."=="TTTTTTT',
'TTT."=".TTTTC.TTTT."n="TTTTTTT',
'TTT."=m".TTTT..TT..""=..TTTTTT',
'TTTT.==..TTTT.g====..=...TTTTT',
'TTTT..=...TT..=..T====..o.TTTT',
'TTTTT.=.....==..TTT.T==...TTTT',
'TTT...===g===.m.TTTTTT=.n..TTT',
'TT.."".....=.."".TTTTT==...TTT',
'TT."m"".o.T.."m"..TTTTT=.""TTT',
'TTC."".TTTTTT""..TTTTT.==g.BTT',
'TTTT..TTTTTTTTTTTTTTT..""..TTT',
'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT'],
[
'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
'TT..C.TTT.""".TTTT....n.TTTBTT',
'TT....TT..""m..TT..""".TTT.=.T',
'TTT.==....""...T..."n"..TT.=TT',
'TT..=..=====.~~..==""...T..=TT',
'TT.m===...=.~~~~..==..o..g=.TT',
'TT.."=.TT.=.~~~~~..=.TTT==..TT',
'TT."".TTT.g=.~~~~.g=TTT.=.n.TT',
'TTT""..TT..=..~~..==.TT.=="".T',
'TTTT.m..TT.==....==..TTT.=""TT',
'TTo......TT.=.TT.=.o..TT.=.TTT',
'TT.""..=====g.TT.==.."".==.TTT',
'TT."m".=..TT.TTTT.=.""n"=.TTTT',
'TT.""..=...TT~~TT.==""""=..TTT',
'TTT.o.==.m.T~~~~T..=..g==.CTTT',
'TT...==.""..~~~~~..====..TTTTT',
'TT.S==..""m..~~~..n..=.TTTTTTT',
'TT.K.N.."".TT..TT.""..TTTTTTTT',
'TTT....TTTTTTTTTTT."C.TTTTTTTT',
'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT'],
[
'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
'TTC...TTTT..hxHxhx..TTTT...CTT',
'TT.""..TT...xxxxxx...TT."".gTT',
'TT."m"...T....B.....T..""n".TT',
'TTT""..o..TT..==..TT....""..TT',
'TTTT.m.....TT.==.TT..n.o..TTTT',
'TT~~....""..T.g=.T..""....~~TT',
'TT~~~..""m"...==....""n..~~~TT',
'TT~~~...""..o.==.o.."".n.~~~TT',
'TTT~~=========gg=========~~TTT',
'TTTT.=..TTT..===..TTT...=.TTTT',
'TT...=.TTTTT..==.TTTTT..=...TT',
'TT."".=.TTT."".=.."".TT.=."".T',
'TT."m"==.g..""m=.."n".g==."n"T',
'TT."".o=......==......=.o."".T',
'TTT....===...===...====....TTT',
'TT..~m...=====.=====...n.~..TT',
'TT.~~.""....N.==.K..."".~~..TT',
'TTC~~.""."".TT.S.TT"""".~~~CTT',
'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT']];
const MW=60,MH=40,TS=16,NEED=5; // NEED: ボスに いどむのに ひつような しょうり
const P=n=>{const i=new Image();i.src=n;return i},PX={};
"floor nature house water volcano element desert detail".split(" ").forEach(n=>PX[n]=P(`assets/px/t/${n}.png`));
"hero grunt grunt2 old woman boy2 girl man monk".split(" ").forEach(n=>PX["c_"+n]=P(`assets/px/c/${n}.png`));
const monImg=n=>PX["f_"+n]||(PX["f_"+n]=P(`assets/px/f/${n}.png`));
Object.keys(MON).filter(n=>n!=="hero").forEach(monImg);
const loaded=()=>Promise.all(Object.values(PX).map(i=>i.decode().catch(()=>{})));

/* みちや みずの ふちを、まわりの マスに あわせて つなぐ */
const BLOB={nw:[0,0],n:[1,0],ne:[2,0],w:[0,1],c:[1,1],e:[2,1],sw:[0,2],s:[1,2],se:[2,2],inw:[6,2],ine:[5,2],isw:[6,1],ise:[5,1]};
const LAVA={nw:[0,0],n:[2,0],ne:[3,0],w:[0,2],c:[1,1],e:[3,2],sw:[0,3],s:[2,3],se:[3,3],inw:[5,1],ine:[4,1],isw:[5,0],ise:[4,0]};
const COB={nw:[0,0],n:[1,0],ne:[2,0],w:[0,1],c:[1,1],e:[2,1],sw:[0,2],s:[1,2],se:[2,2],inw:[1,1],ine:[1,1],isw:[1,1],ise:[1,1]};
const THEME=[
 {g:["floor",0,12],path:["floor",0,7,BLOB],water:["water",0,6,BLOB],tree:[["nature",0,0]],enc:["nature",7,11],rock:[["nature",2,8],["nature",0,12]],deco:[["nature",0,11],["nature",1,11],["nature",3,11],["nature",6,11],["detail",0,2],["detail",3,2]],fx:"#fff6b0",sky:["#6fc3f0","#8fd4f5","#b4e5f8","#d8f3f5"],hill:"#7fbf6a",gr:["#a9cf5a","#98c04a"]},
 {g:["floor",11,12],path:["floor",11,7,BLOB],water:["water",0,6,BLOB],tree:[["nature",2,0],["nature",2,0],["nature",6,0]],enc:["nature",4,11],rock:[["nature",0,8],["nature",2,8]],deco:[["detail",5,2],["detail",2,2],["detail",6,2],["nature",2,11],["detail",0,2]],fx:"#c8f08a",sky:["#4f9f8a","#6fb795","#95cfa0","#bfe3b0"],hill:"#3f7f55",gr:["#74a83a","#64983a"]},
 {g:["floor",0,5],path:["floor",0,0,BLOB],water:["water",0,0,BLOB],sea:1,tree:[],enc:["nature",9,11],rock:[["desert",10,10],["desert",12,10]],deco:[["detail",11,0],["detail",12,0],["detail",6,0],["detail",3,0]],fx:"#ffffff",sky:["#4fb3ec","#74c8f3","#a2dcf7","#d5f1fa"],hill:"#3f9fd0",gr:["#ffd08a","#f5bd70"]},
 {g:["volcano",2,1],path:["volcano",12,0,COB],water:["volcano",0,10,LAVA],tree:[["nature",16,8]],enc:["volcano",12,4],rock:[["volcano",5,6]],deco:[["volcano",4,5],["volcano",12,5],["volcano",12,6],["volcano",0,7]],fx:"#ffb04a",sky:["#a83a3a","#cf5a3f","#ec8a4a","#f7bd70"],hill:"#5d4450",gr:["#7a8a7c","#67786b"]},
 {g:["floor",11,19],path:["floor",11,14,BLOB],water:["water",13,6,BLOB],tree:[["nature",4,0]],enc:["nature",3,14],rock:[["house",1,19]],deco:[["detail",13,0],["detail",14,0],["nature",9,13],["detail",2,3]],fx:"#d9a8ff",sky:["#3a2f63","#54417f","#77569a","#a477b0"],hill:"#463a63",gr:["#a58a80","#917870"]}];
let F=null; // いまの フィールド
function rng(s){return()=>(s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296}
function buildField(n){
  const rows=MAPS[n].map(r=>r.slice(0,30).padEnd(30,"T")),th=THEME[n],ent=[],at=(x,y)=>(rows[y]||"")[x]||"T",R2=rng(n*77+5);
  const g=[...Array(MH)].map(()=>Array(MW).fill("."));let k=0,npc=0,mon=0;
  const under=(x,y)=>[[1,0],[-1,0],[0,1],[0,-1]].filter(d=>at(x+d[0],y+d[1])==="=").length>1?"=":[[1,0],[-1,0],[0,1],[0,-1]].filter(d=>at(x+d[0],y+d[1])==='"').length>1?'"':".";
  for(let y=0;y<20;y++)for(let x=0;x<30;x++){
    let c=at(x,y);const e="SmngNKCB".includes(c)?c:"";if(e)c=under(x,y);
    if(c==="T"&&th.sea)c="~";
    for(let i=0;i<4;i++)g[y*2+(i>>1)][x*2+(i&1)]=c;
    if(!e)continue;const o={id:n+"_"+(k++),t:e,x:x*2,y:y*2+1,hx:x*2,hy:y*2+1,dir:0,fr:0};
    if(e==="S"){o.start=1}
    if(e==="m"||e==="n"){o.lv=e==="m"?1:2;const f=STAGES[n].foes;o.foe=f[(o.lv-1)*2+(mon++%2)]}
    if(e==="g"){o.lv=2;o.foe=STAGES[n].foes[mon++%4];o.dir=k%2?2:3;o.c=k%2?"grunt":"grunt2";for(const[d,dx,dy]of[[0,0,1],[2,-1,0],[3,1,0],[1,0,-1]])if(under(x,y)==="="&&at(x+dx,y+dy)!=="="&&at(x-dx,y-dy)==="="){o.dir=[1,0,3,2][d]}}
    if(e==="N")o.c=["old","woman","girl","man","monk"][(n+npc)%5],o.line=T.npc[n][npc++%T.npc[n].length];
    if(e==="B"){o.lv=3;o.foe=STAGES[n].foes[4]}
    ent.push(o)}
  // くさむらに モンスターを ふやす（つよさは いちばん ちかい モンスターに あわせる）
  const spots=[];for(let y=0;y<20;y++)for(let x=0;x<30;x++)if(at(x,y)==='"')spots.push([x*2,y*2+1]);
  for(let i=0,add=0;i<200&&add<7;i++){const[x,y]=spots[Math.floor(R2()*spots.length)];
    if(ent.some(o=>Math.abs(o.x-x)+Math.abs(o.y-y)<6))continue;
    const near=ent.filter(o=>o.t==="m"||o.t==="n").sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];
    ent.push({id:n+"_x"+add,t:near.t,lv:near.lv,foe:STAGES[n].foes[(near.lv-1)*2+(add++%2)],x,y,hx:x,hy:y,dir:0,fr:0})}
  const s=ent.find(o=>o.start);return{n,g,rows,th,ent:ent.filter(o=>!o.start),start:{x:s.x,y:s.y},R2}
}
const cellAt=(x,y)=>x<0||y<0||x>=MW||y>=MH?"T":F.g[y][x];
const wall=(x,y)=>"T~hHxo".includes(cellAt(x,y));
const entAt=(x,y)=>F.ent.find(o=>!o.gone&&o.x===x&&o.y===y);
function bake(){
  const cv=document.createElement("canvas");cv.width=MW*TS;cv.height=MH*TS;const c=cv.getContext("2d"),th=F.th,r=F.R2;
  const put=(s,x,y,w=1,h=1)=>c.drawImage(PX[s[0]],s[1]*TS,s[2]*TS,w*TS,h*TS,x*TS,y*TS,w*TS,h*TS);
  const auto=([im,ox,oy,b],x,y,is)=>{for(const[qx,qy,h,v]of[[0,0,"w","n"],[1,0,"e","n"],[0,1,"w","s"],[1,1,"e","s"]]){
    const dx=qx?1:-1,dy=qy?1:-1,H=is(x+dx,y),V=is(x,y+dy),D=is(x+dx,y+dy),t=b[H&&V?(D?"c":"i"+v+h):H?v:V?h:v+h];
    c.drawImage(PX[im],(ox+t[0])*TS+qx*8,(oy+t[1])*TS+qy*8,8,8,x*TS+qx*8,y*TS+qy*8,8,8)}};
  const inb=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH,isP=(x,y)=>!inb(x,y)||F.g[y][x]==="=",isW=(x,y)=>!inb(x,y)||F.g[y][x]==="~";
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){
    const k=F.g[y][x],v=r();put(th.g,x,y);
    if(v<.22&&F.n!==3)put([th.g[0],th.g[1]+1+Math.floor(v*18),th.g[2]],x,y);
    if(k==="=")auto(th.path,x,y,isP);
    if(k==="~"){auto(th.water,x,y,isW);if(F.n!==3&&F.n!==4&&v>.95&&isW(x-1,y)&&isW(x+1,y)&&isW(x,y-1)&&isW(x,y+1))put(["water",11,[1,3,4][Math.floor(v*1000)%3]],x,y)}
    if(k==='"')put(th.enc,x,y);
    if(k==="."&&v>.9&&!entAt(x,y))put(th.deco[Math.floor(v*1000)%th.deco.length],x,y)}
  // 木・岩・いえ（うえから じゅんに かく）
  let hs=0;
  for(let y=0;y<20;y++)for(let x=0;x<30;x++){
    const k=(F.rows[y]||"")[x],v=r();
    if(k==="T"&&!th.sea){c.fillStyle="#0002";c.beginPath();c.ellipse(x*32+16,y*32+29,15,4,0,0,7);c.fill();put(th.tree[Math.floor(v*th.tree.length)],x*2,y*2,2,2)}
    if(k==="o"){const o=th.rock[Math.floor(v*th.rock.length)];put(o,x*2,y*2,2,2)}
    if(k==="h"){if(F.n===4)put(["desert",3,0],x*2+.5,y*2-1,3,5);else{put([["house",0,0],["house",8,0],["house",12,0]][hs++%3],x*2,y*2+1,4,3)}}
    if(k==="H")put(["desert",6,3],x*2,y*2,4,4)}
  if(F.n===4){c.globalCompositeOperation="multiply";c.fillStyle="#b9a4e6";c.fillRect(0,0,cv.width,cv.height);c.globalCompositeOperation="source-over"}
  F.img=cv}

/* ===== うごき ===== */
let cvs,ctx,SC=3,keys=[],camX=0,camY=0,last=0,raf=0,parts=[],flash=0;
const DIRS=[[0,1],[0,-1],[-1,0],[1,0]],WALK=.19;
const saveField=()=>{if(F)(S.field=S.field||{})[F.n]={x:F.h.x,y:F.h.y,done:F.ent.filter(o=>o.gone).map(o=>o.id),wins:F.wins};save()};
function enter(n,restart){
  if(restart&&S.field)delete S.field[n];
  st=n;F=buildField(n);let d=(S.field||{})[n];if(d&&!(d.wins>=0))d=null;F.wins=d?d.wins:0;
  if(d)F.ent.forEach(o=>{if(d.done.includes(o.id))o.gone=1});
  const p=d&&!wall(d.x,d.y)?d:F.start;F.h={x:p.x,y:p.y,px:p.x,py:p.y,dir:0,t:1,fr:0};F.f={x:p.x,y:p.y,px:p.x,py:p.y,left:1};
  F.safe=6;F.path=[];parts=[...Array(26)].map(()=>[Math.random(),Math.random(),Math.random()]);bake();stage()}
function stage(){
  scene="map";B=null;keys=[];const s=STAGES[st];bgm("s"+st);
  bar(`${st+1}. ${s.name}`,[["🗺 ちず",world],["🔄 やりなおす",askRestart],[S.mode==="tap"?"👆 タップ":"🎮 じゅうじキー",()=>{S.mode=S.mode==="tap"?"pad":"tap";F.path=[];save();stage()}]]);
  view.innerHTML=`<div id="fieldwrap"><canvas id="cv"></canvas><div id="goal"></div><div id="place">${s.name}</div>${S.mode==="pad"?'<div id="pad"><button data-d="1" aria-label="うえ">▲</button><button data-d="2" aria-label="ひだり">◀</button><button data-d="3" aria-label="みぎ">▶</button><button data-d="0" aria-label="した">▼</button></div>':""}</div>`;
  cvs=$("#cv");ctx=cvs.getContext("2d");resize();goal();
  if(S.mode==="tap")cvs.onpointerdown=e=>{const r=cvs.getBoundingClientRect();tapTo(Math.floor(((e.clientX-r.left)/SC+camX)/TS),Math.floor(((e.clientY-r.top)/SC+camY)/TS))};
  view.querySelectorAll("[data-d]").forEach(b=>{const d=+b.dataset.d;b.onpointerdown=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}press(d)};b.onpointerup=b.onpointercancel=()=>release(d);b.oncontextmenu=e=>e.preventDefault()});
  cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(loop)}
function goal(){const g=$("#goal");if(g){const n=NEED-F.wins;g.innerHTML=n>0?`👑 ボスまで あと <b>${n}</b> しょう`:"👑 ボスに いどめるよ！"}}
const press=d=>{if(!keys.includes(d))keys.unshift(d);F&&(F.path=[])},release=d=>{keys=keys.filter(k=>k!==d)};
function resize(){if(!cvs||!cvs.isConnected)return;const w=cvs.clientWidth,h=cvs.clientHeight;SC=Math.max(2,Math.round(Math.min(w/(21*TS),h/(11*TS))));cvs.width=Math.ceil(w/SC);cvs.height=Math.ceil(h/SC);cvs.style.setProperty("--sc",SC)}
addEventListener("resize",resize);
function route(to){ // さいごの マスだけは だれか いても よい
  const s=F.h,key=(x,y)=>y*MW+x,q=[[s.x,s.y]],prev=new Map([[key(s.x,s.y),null]]);
  while(q.length){const[x,y]=q.shift();if(x===to.x&&y===to.y){const r=[];let k=key(x,y);while(prev.get(k)!==null){r.unshift([k%MW,Math.floor(k/MW)]);k=prev.get(k)}return r}
    for(const[dx,dy]of DIRS){const a=x+dx,b=y+dy,k=key(a,b);if(prev.has(k)||wall(a,b)||entAt(a,b)&&!(a===to.x&&b===to.y))continue;prev.set(k,key(x,y));q.push([a,b])}}
  return null}
function tapTo(x,y){if(busy||scene!=="map")return;
  let e=F.ent.find(o=>!o.gone&&Math.abs(o.x-x)<=(o.t==="B"?1:0)&&(o.y===y||o.y-1===y));F.path=route(e?{x:e.x,y:e.y}:{x,y})||[]}
function stepTo(d){ // 1マス あるく
  const h=F.h;h.dir=d;const x=h.x+DIRS[d][0],y=h.y+DIRS[d][1];
  if(wall(x,y)){F.path=[];return false}
  const e=entAt(x,y);if(e){F.path=[];touch(e);return false}
  F.f.px=F.f.x;F.f.py=F.f.y;if(h.x!==F.f.x)F.f.left=h.x<F.f.x;F.f.x=h.x;F.f.y=h.y;h.px=h.x;h.py=h.y;h.x=x;h.y=y;h.t=0;h.fr++;return true}
function arrived(){
  const h=F.h;if(F.safe>0)F.safe--;
  for(const o of F.ent)if(o.t==="g"&&!o.gone){ // 団員と めが あった！
    const[dx,dy]=DIRS[o.dir];for(let i=1;i<=4;i++){const x=o.x+dx*i,y=o.y+dy*i;if(wall(x,y))break;if(h.x===x&&h.y===y){F.path=[];keys=[];spotted(o,i-1);return}if(entAt(x,y))break}}
  if(cellAt(h.x,h.y)==='"'&&F.safe<=0&&Math.random()<.09){F.path=[];keys=[];sfx("alert");const lv=F.wins<4?1:2,f=STAGES[st].foes;encounter({foe:f[(lv-1)*2+R(0,1)],lv,t:"w"})}}
function spotted(o,n){busy=true;sfx("alert");o.em=1;let i=0;
  const go=()=>{if(scene!=="map")return;if(i++<n){o.x+=DIRS[o.dir][0];o.y+=DIRS[o.dir][1];o.fr++;setTimeout(go,170)}else{o.em=0;busy=false;touch(o)}};setTimeout(go,650)}
function touch(o){
  keys=[];const l=o.line;
  if(o.t==="m"||o.t==="n")return encounter(o);
  if(o.t==="N"){o.dir=[1,0,3,2][F.h.dir];return talk([l],"c_"+o.c)}
  if(o.t==="K")return talk([STAGES[st].sign],S.partner);
  if(o.t==="C"){o.gone=1;S.berry=(S.berry||0)+1;saveField();sfx("chest");return talk([T.chest],"berry")}
  if(o.t==="g"){o.dir=[1,0,3,2][F.h.dir];return talk([T.grunt[+o.id.split("_")[1]%3]],"c_"+o.c,()=>encounter(o))}
  if(o.t==="B")return F.wins<NEED?talk([T.boss],S.partner):talk([T.bossGo],o.foe,()=>encounter(o))}
function encounter(o){ // がめんが ピカッとして バトルへ
  busy=true;keys=[];const w=document.createElement("div");w.id="wipe";document.body.append(w);bgm(o.t==="B"?"boss":"battle");
  setTimeout(()=>{busy=false;battle(o)},620);setTimeout(()=>w.remove(),1000)}
function update(dt){
  const h=F.h;h.t=Math.min(1,h.t+dt/WALK);
  if(h.t>=1){if(h.mv){h.mv=0;arrived()}
    if(!busy&&scene==="map"){let d=keys[0];if(d===undefined&&F.path.length){const[x,y]=F.path.shift();d=DIRS.findIndex(v=>v[0]===x-h.x&&v[1]===y-h.y)}
      if(d>=0&&stepTo(d))h.mv=1}}
  F.clock=(F.clock||0)+dt;
  if(!busy)for(const o of F.ent)if((o.t==="m"||o.t==="n")&&!o.gone){o.w=(o.w===undefined?Math.random()*2:o.w)-dt;o.mt=Math.min(1,(o.mt===undefined?1:o.mt)+dt/.35);
    if(o.w<=0){o.w=.9+Math.random()*1.8;const[dx,dy]=DIRS[R(0,3)],x=o.x+dx,y=o.y+dy;
      if(Math.abs(x-o.hx)<3&&Math.abs(y-o.hy)<3&&!wall(x,y)&&!entAt(x,y)&&!(x===F.f.x&&y===F.f.y)){if(x===h.x&&y===h.y){if(h.t>=1&&F.safe<=0){touch(o);break}}else{o.ox=o.x;o.oy=o.y;o.x=x;o.y=y;o.mt=0;if(dx)o.right=dx>0}}}}}
function draw(){
  const c=ctx,h=F.h,W=cvs.width,H=cvs.height,L=(a,b,t)=>Math.round((a+(b-a)*t)*TS);c.imageSmoothingEnabled=false;
  const hx=L(h.px,h.x,h.t),hy=L(h.py,h.y,h.t),cl=(v,m)=>m<0?m>>1:Math.max(0,Math.min(m,v));
  camX=cl(hx+8-(W>>1),MW*TS-W);camY=cl(hy+8-(H>>1),MH*TS-H);
  c.fillStyle="#22304a";c.fillRect(0,0,W,H);c.drawImage(F.img,-camX,-camY);
  const t=F.clock||0;
  // みずの きらめき
  for(let y=camY>>4;y<=(camY+H)>>4;y++)for(let x=camX>>4;x<=(camX+W)>>4;x++)if(cellAt(x,y)==="~"&&(x*7+y*11+Math.floor(t*1.6))%23===0){c.fillStyle=F.n===3?"#ffe08a":"#ffffffc0";c.fillRect(x*16+5-camX,y*16+7-camY,5,1);c.fillRect(x*16+7-camX,y*16+9-camY,4,1)}
  const D=[];const sh=(x,y,w)=>{c.fillStyle="#0003";c.beginPath();c.ellipse(x,y,w,2.5,0,0,7);c.fill()};
  const chr=(im,x,y,dir,fr)=>{sh(x+8-camX,y+14-camY,6);c.drawImage(im,dir*16,(fr%4)*16,16,16,x-camX,y-3-camY,16,16)};
  const mon=(n,x,y,right,ph)=>{const im=monImg(n),b=Math.round(Math.abs(Math.sin(t*3.2+ph))*2),X=x+8-camX,Y=y+15-camY;sh(X,Y-1,im.width/3);c.save();c.translate(X,Y-im.height-b);if(right)c.scale(-1,1);c.drawImage(im,-(im.width>>1),0);c.restore()};
  for(const o of F.ent){if(o.gone)continue;const m=o.mt===undefined?1:o.mt,x=m<1?L(o.ox,o.x,m):o.x*16,y=m<1?L(o.oy,o.y,m):o.y*16;if(x<camX-40||x>camX+W+40||y<camY-40||y>camY+H+40)continue;
    D.push([y,()=>{
      if(o.t==="K")c.drawImage(PX.element,0,32,16,16,x-camX,y-camY,16,16);
      else if(o.t==="C")c.drawImage(PX.element,48,16,16,16,x-camX,y-camY,16,16);
      else if(o.c)chr(PX["c_"+o.c],x,y,o.dir,o.em?0:o.fr);
      else mon(o.foe,x,y,o.right,o.hx);
      if(o.em){c.fillStyle="#fff";c.fillRect(x+3-camX,y-17-camY,10,12);c.fillStyle="#e23b3b";c.fillRect(x+7-camX,y-15-camY,2,5);c.fillRect(x+7-camX,y-9-camY,2,2)}
      if(o.t==="B"&&F.wins>=NEED){c.fillStyle="#ffd23f";const b=Math.round(Math.sin(t*5)*2);c.fillRect(x+6-camX,y-32+b-camY,5,3);c.fillRect(x+7-camX,y-29+b-camY,3,2)}}])}
  const f=F.f,fx=L(f.px,f.x,h.t),fy=L(f.py,f.y,h.t);if(f.x!==h.x||f.y!==h.y||h.t<1)D.push([fy-.1,()=>mon(S.partner,fx,fy,!f.left,1)]);
  D.push([hy,()=>chr(PX.c_hero,hx,hy,h.dir,h.t<1?h.fr*2+(h.t>.5?1:0):0)]);
  D.sort((a,b)=>a[0]-b[0]).forEach(d=>d[1]());
  // くさむらでは あしもとが かくれる
  if(cellAt(h.x,h.y)==='"'&&F.n!==3){const e=F.th.enc;c.drawImage(PX[e[0]],e[1]*16,e[2]*16+9,16,7,h.x*16-camX,h.y*16+9-camY,16,7)}
  c.fillStyle=F.th.fx;parts.forEach((p,i)=>{const s=.01+p[2]*.02,up=F.n>2?-1:1,X=((p[0]+Math.sin(t+i)*.01+t*s*.6)%1)*W,Y=(((p[1]+up*t*s)%1)+1)%1*H;c.globalAlpha=.35+.35*Math.sin(t*2+i);c.fillRect(X|0,Y|0,i%3?1:2,i%3?1:2)});c.globalAlpha=1}
function loop(now){if(scene!=="map"||!cvs.isConnected)return;const dt=Math.min(.05,(now-last)/1000);last=now;update(dt);if(scene==="map")draw();raf=requestAnimationFrame(loop)}

/* ===== バトルの はいけい（ドット絵） ===== */
function drawArena(cv){
  const W=cv.width=256,H=cv.height=Math.max(96,Math.min(220,Math.round(256*cv.clientHeight/Math.max(1,cv.clientWidth)))),c=cv.getContext("2d"),th=THEME[st],hz=Math.round(H*.42),r=rng(st+9);c.imageSmoothingEnabled=false;
  th.sky.forEach((k,i)=>{c.fillStyle=k;c.fillRect(0,Math.round(hz*i/4),W,Math.ceil(hz/4)+1);if(i)for(let x=0;x<W;x+=2)c.fillRect(x,Math.round(hz*i/4)-1,1,1)});
  if(st===2){c.fillStyle="#2f8fc8";c.fillRect(0,hz-14,W,14);c.fillStyle="#bfeaff";for(let i=0;i<30;i++)c.fillRect(r()*W|0,hz-13+r()*12|0,6,1)}
  else for(let x=0;x<W;x++){c.fillStyle=th.hill;const y=10+Math.round(Math.sin(x/23)*6+Math.sin(x/9+2)*2);c.fillRect(x,hz-y,1,y)}
  if(st===3){c.fillStyle="#4a3442";for(let i=0;i<34;i++)c.fillRect(128-6-i,hz-40+i,12+i*2,1);c.fillStyle="#ff8a3c";c.fillRect(122,hz-40,12,3);c.fillRect(126,hz-37,3,12)}
  if(st===4)c.drawImage(PX.desert,96,48,64,64,96,hz-60,64,64);
  if(th.tree.length&&st!==3)for(let x=-8;x<W;x+=26){const s=th.tree[0];c.drawImage(PX[s[0]],s[1]*16,s[2]*16,32,32,x,hz-27+(r()*4|0),32,32)}
  if(st===2)for(const x of[4,218])c.drawImage(PX.desert,160,160,32,32,x,hz-24,32,32);
  const n=H-hz;for(let i=0;i<n;i++){c.fillStyle=th.gr[(Math.floor(i*i/40)+i>>2)%2];c.fillRect(0,hz+i,W,1)}
  for(let i=0;i<46;i++){c.fillStyle="#ffffff30";c.fillRect(r()*W|0,hz+4+r()*(n-6)|0,3,1)}
  const pl=(x,y,w,h)=>{c.fillStyle="#0003";c.beginPath();c.ellipse(x,y+2,w,h,0,0,7);c.fill();c.fillStyle=th.gr[1];c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill();c.fillStyle="#ffffff38";c.beginPath();c.ellipse(x,y-1,w-5,h-3,0,0,7);c.fill()};
  pl(188,H*.60,54,9);pl(68,H*.95,62,11)}
