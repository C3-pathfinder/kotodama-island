"use strict";
/* ===== もんだいデータ（ここを なおせば もんだいが かわります） =====
   かきかた: 漢字+おくりがな:でる読み,ほかの読み（ほかの読みは まぎらわしい選択肢を さけるため） */
const KANJI=[
"一:いち,ひと,いっ,いつ 二:に,ふた 三:さん,み,みっ 四:よん,よ,し,よっ 五:ご,いつ 六:ろく,む,むっ,ろっ 七:なな,しち,なの 八:はち,や,やっ,よう 九:きゅう,く,ここの 十:じゅう,とお,じっ,と 日:ひ,にち,か,じつ,び 月:つき,げつ,がつ 山:やま,さん 川:かわ,せん 上:うえ,じょう,うわ,かみ,あ,のぼ 下:した,か,げ,しも,さ,くだ,お",
"木:き,もく,ぼく,こ 林:はやし,りん 森:もり,しん 花:はな,か 草:くさ,そう 虫:むし,ちゅう 竹:たけ,ちく 犬:いぬ,けん 土:つち,ど,と 田:た,でん 村:むら,そん 空:そら,くう,あ,から 天:てん,あま,あめ 休む:やす,きゅう 立つ:た,りつ,りっ 大きい:おお,だい,たい",
"水:みず,すい 貝:かい 雨:あめ,う,あま 石:いし,せき,しゃく 青い:あお,せい 白い:しろ,はく,しら,びゃく 小さい:ちい,こ,お,しょう 中:なか,ちゅう,じゅう 右:みぎ,う,ゆう 左:ひだり,さ 目:め,もく,ま 耳:みみ,じ 口:くち,こう,く 手:て,しゅ,た 足:あし,そく,た 人:ひと,じん,にん",
"火:ひ,か,ほ 赤い:あか,せき,しゃく 金:きん,かね,こん,かな 力:ちから,りょく,りき 夕:ゆう,せき 車:くるま,しゃ 男:おとこ,だん,なん 女:おんな,じょ,にょ,め 子:こ,し,す 糸:いと,し 玉:たま,ぎょく 円:えん,まる 町:まち,ちょう 出る:で,しゅつ,だ,すい,しゅっ 入る:はい,にゅう,い 見る:み,けん",
"王:おう 音:おと,おん,ね,いん 学ぶ:まな,がく,がっ 校:こう 字:じ,あざ 文:ぶん,もん,ふみ,も 本:ほん,もと 名:な,めい,みょう 年:とし,ねん 先:さき,せん 生きる:い,せい,しょう,う,は,き,なま 正しい:ただ,せい,しょう,まさ 早い:はや,そう,さっ 気:き,け 百:ひゃく 千:せん,ち"
].map(parseK);
const KANJI2=parseK("海:うみ,かい 星:ほし,せい 雪:ゆき,せつ 春:はる,しゅん 夏:なつ,か 秋:あき,しゅう 冬:ふゆ,とう 朝:あさ,ちょう 昼:ひる,ちゅう 夜:よる,や,よ 魚:さかな,うお,ぎょ 鳥:とり,ちょう 馬:うま,ば 牛:うし,ぎゅう 父:ちち,ふ 母:はは,ぼ 兄:あに,きょう 姉:あね,し 雲:くも,うん 風:かぜ,ふう,かざ");
function parseK(s){return s.split(" ").map(e=>{const[w,r]=e.split(":");return{k:w[0],o:w.slice(1),r:r.split(",")}})}

/* ===== ステージ =====  #かべ .みち S主人公 a,bてき Bボス Nかんばん
   どのステージも a=レベル1 → b=レベル2 → B=レベル3 の じゅんに むずかしくなる */
const LEVEL={a:1,b:2,B:3};
const STAGES=[
{name:"はじまり村",icon:"house_with_garden",pos:[19,70],foes:["bean","pot","robo"],base:"#8ed16b",path:"#f3dfae",edge:"#d9bd7d",wall:["deciduous_tree","deciduous_tree","tulip","deciduous_tree","sunflower"],
 map:["############","#S..#....N.#","#.#.#.##.#.#","#...a..#...#","###.##.#.###","#....#...b.#","#.##...#..B#","############"],
 intro:["ここは はじまり村。ケシケシだんが もじと すうじを けしてしまった！","もんだいに せいかいすると ワザが だせるよ。さあ、いこう！"],
 sign:"たしざんは、一のくらいから けいさんしよう。10に なったら くりあがり！",end:"村の かんばんに もじが もどった！ みんな おおよろこび！"},
{name:"ざわざわ森",icon:"evergreen_tree",pos:[36,36],foes:["mush","leaf","tree"],base:"#4fa35c",path:"#d8c48e",edge:"#a8925c",wall:["evergreen_tree","evergreen_tree","deciduous_tree","mushroom","evergreen_tree","wood"],
 map:["############","#...#...#.B#","#.#...#...##","#.##.##.#..#","#..a..#.##.#","##.##...b..#","#S..N#.###.#","############"],
 intro:["ざわざわ森に ついた。はっぱの おとが ざわざわ…。","もりの なかまたちも、もじを けされて こまっているみたい。"],
 sign:"ひきざんで ひけないときは、となりから 10 かりてこよう！",end:"もりの きに なまえが もどった！ とりたちが うたいだした！"},
{name:"きらきら海岸",icon:"palm_tree",pos:[53,74],foes:["shell","jelly","whale"],base:"#4cc3e6",path:"#ffeab8",edge:"#fff8e2",wall:["","palm_tree","","","umbrella_on_ground","","spiral_shell",""],
 map:["############","#S.#....#..#","#..#.##.a..#","##...#..##.#","#N.#...#...#","#..b.#...#.#","##...##.#.B#","############"],
 intro:["うみだ！ すなはまが きらきら ひかっている。","ボスは とっても つよいよ。おちついて いこう！"],
 sign:"3けたの けいさんも、くらいごとに わければ かんたん！",end:"なみの おとと いっしょに、かずが かえってきた！"},
{name:"もくもく火山",icon:"volcano",pos:[67,33],foes:["rock","match","hippo"],base:"#7a4a48",path:"#e9b98c",edge:"#b97a58",wall:["rock","volcano","rock","fire","rock"],
 map:["############","#....#..a..#","#.##...##..#","#.#N.#....##","#...##.##..#","##.b...#.#.#","#S..#....#B#","############"],
 intro:["もくもく火山は あつい！ けむりが もくもく。","あせを ふいて、さあ しゅっぱつ！"],
 sign:"わりざんは 九九で かんがえよう。12わる3は、3かける なにが 12？",end:"かざんが しずかになって、にじが かかった！"},
{name:"ケシケシ城",icon:"castle",pos:[85,60],foes:["crumb","ink","king"],base:"#6a5a9c",path:"#d9cdf0",edge:"#a897d0",wall:["brick","brick","brick","candle","brick"],
 map:["############","#....B....N#","#.##.#.##..#","#..#...#..##","##.a.#...b.#","#..#.##.#..#","#.....S....#","############"],
 intro:["ついに ケシケシ城！ もじを けした はんにんが ここに いる。","いままで おぼえた ことを ぜんぶ つかおう！"],
 sign:"このさき ボス！ まちがえても だいじょうぶ。なんども ちょうせんしよう！",end:"ケシキング「ごめんね。ぼくだけ もじが よめなくて、さみしかったんだ…」"}];

const MON={
mokorin:{n:"モコリン",w:"もこもこアタック",d:"ふわふわの けの ヒツジ"},
kantera:{n:"カンテラ丸",w:"ぴかぴかビーム",d:"のんびりやの カメ"},
dongura:{n:"ドングラ",w:"ころころドリル",d:"せなかが ちくちく ハリネズミ"},
bean:{n:"ピヨタマ",d:"うまれたての げんきな ヒヨコ"},pot:{n:"ニャンゴロ",d:"おひるねが すきな ネコ"},robo:{n:"ガラクタン",d:"むかしの がらくた ロボット"},
mush:{n:"フクロン",d:"よるも めが ぱっちり"},leaf:{n:"ハバチン",d:"はちみつが だいすき"},tree:{n:"ネボグマ",d:"いつも ねぼうする クマ"},
shell:{n:"チョキガニン",d:"じゃんけんは いつも チョキ"},jelly:{n:"クラゲンチョ",d:"うみの なかを ふわふわ"},whale:{n:"ザブクジラ",d:"おおきな しおを ふきあげる"},
rock:{n:"ドスコイノシ",d:"まっすぐ はしる イノシシ"},match:{n:"コウモリン",d:"さかさまで ねむる"},hippo:{n:"モクドラゴ",d:"かざんに すむ りゅう"},
crumb:{n:"オバケシ",d:"おどかすのが すき"},ink:{n:"ピコピコン",d:"そらから きた ふしぎな こ"},king:{n:"ケシキング",d:"ケシケシだんの おうさま"},hero:{n:"きみ"}};
const PARTNERS=["mokorin","kantera","dongura"];
const src=n=>`assets/img/${n}.webp`;
const img=(n,cls="",attr="")=>`<img src="${src(n)}" class="${cls}" alt="${MON[n]?MON[n].n:""}" draggable="false" ${attr}>`;
const im=(n,x,y,s,cls="")=>`<image href="${src(n)}" x="${x}" y="${y}" width="${s}" height="${s}" class="${cls}"/>`;

/* ===== ほぞん・おと・こえ ===== */
const KEY="kotodama-save";
const fresh=()=>({partner:null,cleared:0,friends:[],beat:{},review:[],mode:"tap",sound:true,voice:true});
let S=fresh();
try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||"{}"));S.review=S.review.filter(q=>q.lv)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let ac;
function beep(notes,type="triangle"){
  if(!S.sound)return;
  try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();
  notes.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.11;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.2)})}catch(e){}
}
// ぶんしょう → おんせいファイルめい（voice/xxxxxxxx.mp3）
function vid(t){let h=0x811c9dc5;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),0x01000193)>>>0;return h.toString(16).padStart(8,"0")}
const player=new Audio();let sayNo=0;
function say(t){
  const no=++sayNo;player.pause();if(window.speechSynthesis)speechSynthesis.cancel();
  if(!S.voice||!t)return;
  const alt=()=>{if(no!==sayNo||!window.speechSynthesis)return;const u=new SpeechSynthesisUtterance(t);u.lang="ja-JP";speechSynthesis.speak(u)};
  player.onerror=alt;player.src=`assets/voice/${vid(t)}.mp3`;
  player.play().catch(e=>{if(e.name==="NotSupportedError")alt()});
}
const T={ // うごく ぶんしょう（おんせいも ここから つくる）
  join:p=>`${MON[p].n}が あいぼうに なった！ よろしくね！`,
  hit:p=>`せいかい！ ${MON[p].n}の ${MON[p].w}！`,
  miss:a=>`おしい！ こたえは、${a}。`,
  tired:p=>`${MON[p].n}は つかれちゃった。でも だいじょうぶ、すこし やすめば げんきに なるよ！`,
  again:"もういっかい ちょうせんだ！",
  won:f=>`やった！ ${MON[f].n}に かった！`,
  friend:f=>`${MON[f].n}が なかまに なった！ ずかんに のったよ。`,
  shard:i=>`ことだまの カケラを てにいれた！ つぎは ${STAGES[i+1].name}だ！`,
  boss:"ボスだ！ さきに ほかの モンスター 2ひきに かとう！",
  yomi:"この かんじの よみかたは？",
  kaki:e=>`${e.r[0]+e.o}、の かんじは どれ？`,
  open:["ここは ことだま島。もじと すうじの ちからで みんな なかよく くらしていた。","ところが あるひ、ケシケシだんが 島じゅうの もじと すうじを けしてしまった！","とりもどせるのは きみだけ。いっしょに いく あいぼうを えらぼう！"],
  reset:"いままでの きろくと なかまが ぜんぶ きえるよ。ほんとうに さいしょから やりなおす？",
  restart:"どこから やりなおす？",
  end:"おめでとう！ 島に もじと すうじが もどった！"};

/* ===== もんだい ===== */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
// けいさんは おんせいと あわせるため、いつも おなじ くみあわせを つくる
const POOL=(()=>{
  let s=20261227;const rnd=()=>(s=(Math.imul(s,1103515245)+12345)&0x7fffffff)/0x7fffffff,r=(a,b)=>a+Math.floor(rnd()*(b-a+1));
  const make=(n,f)=>{const m=new Map();while(m.size<n){const v=f();if(v)m.set(v.join(),v)}return[...m.values()]};
  const add=c=>()=>{const a=r(11,88),b=r(11,88);return a+b<100&&(a%10+b%10>9)===c?[a,b]:null};
  const sub=c=>()=>{const a=r(21,99),b=r(11,88);return a-b>1&&(a%10<b%10)===c?[a,b]:null};
  const three=plus=>()=>{let a="",b="";for(let i=0;i<3;i++){const x=r(i?0:1,9),y=r(i?0:1,9);if(plus?x+y>9:x<y||(!i&&x===y))return null;a+=x;b+=y}return[+a,+b]};
  const table=(x0,x1,f)=>{const o=[];for(let x=x0;x<=x1;x++)for(let y=2;y<=9;y++){const v=f(x,y);if(v)o.push(v)}return o};
  return{add:make(40,add(false)),sub:make(40,sub(false)),addC:make(40,add(true)),subC:make(40,sub(true)),add3:make(40,three(true)),sub3:make(40,three(false)),
    mulE:table(2,5,(x,y)=>[x,y]),mulH:table(6,9,(x,y)=>[x,y]),div:table(2,9,(x,y)=>x*y>9?[x*y,x]:null)}})();
const MATH={1:["add","sub","mulE"],2:["addC","subC","add3","sub3"],3:["div","mulH","addC","subC","add3","sub3"]};
const OP={add:["＋","たす"],sub:["－","ひく"],mul:["×","かける"],div:["÷","わる"]};
function mathQ(type,[a,b]){
  const k=type.slice(0,3),[op,word]=OP[k],ans=k==="add"?a+b:k==="sub"?a-b:k==="mul"?a*b:a/b;
  const near=k==="mul"?[a,-a,b,-b,1,-1,2]:k==="div"?[1,-1,2,-2,3]:type.endsWith("3")?[1,-1,10,-10,100,-100]:[1,-1,10,-10,2,-2];
  const w=new Set();for(const n of shuffle(near))if(ans+n>0&&w.size<3)w.add(ans+n);
  for(let n=3;w.size<3;n++)w.add(ans+n);
  return{id:type+a+"_"+b,type,a,b,small:"こたえは どれ？",big:`${a} ${op} ${b}`,read:`${a} ${word} ${b} は、いくつ？`,ans:String(ans),told:String(ans),opts:[ans,...w].map(String)};
}
function kanjiQ(e,pool,yomi=Math.random()<.5){
  const paren=e.o?`<span class="ok">（${e.o}）</span>`:"",others=shuffle(pool).filter(x=>x.k!==e.k),told=e.r[0]+e.o;
  if(yomi){
    const w=new Set();for(const x of others)if(w.size<3&&!e.r.includes(x.r[0]))w.add(x.r[0]);
    return{id:"y"+e.k,type:"yomi",small:e.o?"かんじの ぶぶんの よみかたは？":T.yomi,big:e.k+paren,read:T.yomi,ans:e.r[0],told,opts:[e.r[0],...w]};
  }
  const w=others.filter(x=>!x.r.includes(e.r[0])).slice(0,3).map(x=>x.k);
  return{id:"k"+e.k,type:"kaki",small:"かんじは どれ？",big:e.r[0]+paren,read:T.kaki(e),ans:e.k,told,opts:[e.k,...w]};
}
const KLV={1:[...KANJI[0],...KANJI[1]],2:[...KANJI[2],...KANJI[3]],3:KANJI[4]};
function kanjiFor(lv){
  if(lv===3&&Math.random()<.3)return kanjiQ(pick(KANJI2),KANJI2);
  const old=lv===3?KLV[2]:KLV[lv-1],use=old&&Math.random()<(lv===3?.4:.2)?old:KLV[lv];
  return kanjiQ(pick(use),lv===1?KLV[1]:KLV[lv].concat(old));
}
let recent=[];
function makeQ(lv,kind){
  let q;for(let i=0;i<30;i++){
    if(kind==="math"){if(!B.bag||!B.bag.length)B.bag=shuffle(MATH[lv]);const t=B.bag.pop();q=mathQ(t,pick(POOL[t]))}else q=kanjiFor(lv);
    if(!recent.includes(q.id))break}
  recent=[q.id,...recent].slice(0,20);q.lv=lv;return q;
}
// おんせいを つくるための ぶんしょう いちらん
function allTexts(){
  const t=[...T.open,T.again,T.boss,T.yomi,T.reset,T.restart,T.end],told=new Set();
  PARTNERS.forEach(p=>t.push(T.join(p),T.hit(p),T.tired(p)));
  STAGES.forEach((s,i)=>{t.push(...s.intro,s.sign,s.end);if(i<4)t.push(T.shard(i));s.foes.forEach(f=>t.push(T.won(f),T.friend(f)))});
  for(const k in POOL)POOL[k].forEach(p=>{const q=mathQ(k,p);t.push(q.read);told.add(q.told)});
  [...KANJI.flat(),...KANJI2].forEach(e=>{t.push(T.kaki(e));told.add(e.r[0]+e.o)});
  told.forEach(a=>t.push(T.miss(a)));return[...new Set(t)];
}

/* ===== がめん ===== */
const $=s=>document.querySelector(s),view=$("#view");
let scene="title",st=0,hero,walk=0,B=null,busy=false;
function bar(title,btns=[]){
  const b=$("#bar");b.innerHTML=`<b>${title}</b>`;
  btns.concat([[S.sound?"🔊 おと":"🔇 おと",()=>{S.sound=!S.sound;save();bar(title,btns)}],[S.voice?"🗣 こえ：あり":"🗣 こえ：なし",()=>{S.voice=!S.voice;save();say("");bar(title,btns)}]])
  .forEach(([t,f])=>{const e=document.createElement("button");e.textContent=t;e.onclick=f;b.append(e)});
}
function talk(lines,face,done){
  busy=true;let i=0;const d=$("#dlg");$("#dface").innerHTML=img(face,"bob");
  const show=()=>{$("#dtext").textContent=lines[i];say(lines[i])};
  $("#dnext").onclick=()=>{beep([520]);if(++i<lines.length)show();else{d.classList.remove("on");busy=false;say("");done&&done()}};
  d.classList.add("on");show();$("#dnext").focus();
}
function choice(text,opts){ // opts: [ことば, うごき, めだたせる]
  busy=true;walk++;const d=$("#ask"),box=$("#abtns");$("#atext").textContent=text;box.innerHTML="";say(text);
  opts.forEach(([t,f,main])=>{const b=document.createElement("button");b.textContent=t;if(main)b.className="main";
    b.onclick=()=>{d.classList.remove("on");busy=false;say("");beep([520]);f&&f()};box.append(b)});
  d.classList.add("on");box.querySelector(".main").focus();
}
function askReset(){choice(T.reset,[["やめる",null,true],["ぜんぶ けして さいしょから",resetAll]])}
function resetAll(){S=Object.assign(fresh(),{mode:S.mode,sound:S.sound,voice:S.voice});save();title();opening()}
function askRestart(){choice(T.restart,[["やめる",null,true],["この ステージの さいしょから",()=>{S.beat[st]=[];save();hero=find("S");stage()}],["ゲームの さいしょから",askReset]])}
function title(){
  scene="title";bar("");
  view.innerHTML=`<div class="center"><h1>ことだま島の<br>ぼうけん</h1><div class="row">${PARTNERS.map(p=>img(p,"bob",'width="150" height="150"')).join("")}</div><div class="row">${S.partner?'<button class="main" id="go">つづきから ▶</button><button id="new">🔄 さいしょから</button>':'<button class="main" id="go">ぼうけんに でかける ▶</button>'}</div><small class="credit">イラスト: Fluent Emoji © Microsoft (MIT License)　こえ: Amazon Polly</small></div>`;
  $("#go").onclick=()=>{beep([520,660,780]);S.partner?world():opening()};
  if($("#new"))$("#new").onclick=askReset;
}
function opening(){talk(T.open,"hero",choose)}
function choose(){
  scene="choose";bar("あいぼうを えらぼう");
  view.innerHTML=`<div class="center"><h2 class="white">だれと いく？</h2><div class="row">${PARTNERS.map(p=>`<button class="card" data-p="${p}">${img(p,"bob")}<b>${MON[p].n}</b><small>${MON[p].d}</small></button>`).join("")}</div></div>`;
  view.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{S.partner=b.dataset.p;if(!S.friends.includes(S.partner))S.friends.push(S.partner);save();beep([520,660,780,1040]);talk([T.join(S.partner)],S.partner,world)});
}
function world(){
  scene="world";walk++;B=null;
  bar("ことだま島 ちず",[["📖 ずかん",dex],["🤝 あいぼう",choose],["🔄 さいしょから",askReset]]);
  const pts=STAGES.map(s=>`${s.pos[0]*9},${s.pos[1]*6}`).join(" ");
  view.innerHTML=`<div id="world"><svg viewBox="0 0 900 600" preserveAspectRatio="none"><defs><radialGradient id="sea"><stop offset="0" stop-color="#7fe0f2"/><stop offset="1" stop-color="#2f9fd8"/></radialGradient><linearGradient id="isl" x2="1" y2=".3"><stop offset="0" stop-color="#a7e07c"/><stop offset=".5" stop-color="#7cc96a"/><stop offset=".72" stop-color="#c99a72"/><stop offset="1" stop-color="#a493cf"/></linearGradient></defs>
  <rect width="900" height="600" fill="url(#sea)"/><g fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="5" stroke-linecap="round"><path d="M40 60q14-12 28 0t28 0M780 70q14-12 28 0t28 0M50 560q14-12 28 0t28 0M800 565q14-12 28 0t28 0M420 40q14-12 28 0t28 0"/></g>
  <path id="land" d="M60 400C20 250 150 110 320 90C450 60 560 60 680 80C830 100 890 230 865 380C850 520 720 550 580 560C420 580 330 560 230 555C130 550 80 500 60 400Z" fill="#fbe7b2" stroke="#ffffff90" stroke-width="16"/><path d="M85 395C50 265 170 135 325 115C450 85 560 85 675 105C805 125 860 235 838 370C825 490 710 520 640 470C560 430 450 430 400 500C340 545 300 530 235 530C150 525 100 480 85 395Z" fill="url(#isl)"/>
  <polyline points="${pts}" fill="none" stroke="#fff8e0" stroke-width="12" stroke-dasharray="2 24" stroke-linecap="round"/>
  ${[["evergreen_tree",220,150],["evergreen_tree",400,120],["evergreen_tree",250,250],["deciduous_tree",110,290],["tulip",260,470],["cherry_blossom",105,470],["palm_tree",400,480],["palm_tree",590,475],["rock",680,110],["rock",530,150],["candle",800,280],["cloud",700,30],["cloud",60,110]].map(d=>im(d[0],d[1],d[2],d[0]==="cloud"?100:62)).join("")}</svg>
  ${STAGES.map((s,i)=>`<button class="node ${i===S.cleared?"now":""}" data-s="${i}" ${i>S.cleared?"disabled":""} style="left:${s.pos[0]}%;top:${s.pos[1]}%">${img(s.icon)}<span>${s.name}</span>${i<S.cleared?img("star","mk"):i>S.cleared?img("locked","mk"):""}</button>`).join("")}</div>`;
  view.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{st=+b.dataset.s;beep([520,660]);hero=find("S");stage();if(!(S.beat[st]||[]).length)talk(STAGES[st].intro,S.partner)});
}
function dex(){
  scene="dex";const ids=Object.keys(MON).filter(m=>m!=="hero"),n=ids.filter(m=>S.friends.includes(m)).length;
  bar(`ずかん ${n} / ${ids.length}`,[["← もどる",world]]);
  view.innerHTML=`<div class="row">${ids.map(m=>{const h=S.friends.includes(m);return`<div class="card ${h?"":"unknown"}"><img src="${src(m)}" alt="${h?MON[m].n:"？？？"}"><b>${h?MON[m].n:"？？？"}</b><small>${h?MON[m].d:""}</small></div>`}).join("")}</div>`;
}

/* ===== マップ ===== */
const find=c=>{const m=STAGES[st].map;for(let y=0;y<8;y++){const x=m[y].indexOf(c);if(x>=0)return{x,y}}};
function cell(x,y){const c=(STAGES[st].map[y]||"")[x]||"#";return"abB".includes(c)&&(S.beat[st]||[]).includes(c)?".":c}
const solid=c=>"#abBN".includes(c);
function path(from,to){ // さいごのマスだけは てき・かんばんでも よい
  const q=[from],prev={[from.x+","+from.y]:null};
  while(q.length){const p=q.shift();if(p.x===to.x&&p.y===to.y){const r=[];let k=p;while(prev[k.x+","+k.y]){r.unshift(k);k=prev[k.x+","+k.y]}return r}
    for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const n={x:p.x+dx,y:p.y+dy},key=n.x+","+n.y,c=cell(n.x,n.y);
      if(key in prev||c==="#"||solid(c)&&!(n.x===to.x&&n.y===to.y))continue;prev[key]=p;q.push(n)}}
  return null}
function mapSvg(){
  const s=STAGES[st];let road="",deco="",mons="",hit="";
  for(let y=0;y<8;y++)for(let x=0;x<12;x++){
    const c=cell(x,y),X=x*64,Y=y*64,cx=X+32,cy=Y+32,h=(x*7+y*13+x*y*3)%101;
    if(c!=="#"){road+=`M${cx} ${cy}h.1`;if(cell(x+1,y)!=="#")road+=`M${cx} ${cy}h64`;if(cell(x,y+1)!=="#")road+=`M${cx} ${cy}v64`;
      if(cell(x+1,y)!=="#"&&cell(x,y+1)!=="#"&&cell(x+1,y+1)!=="#")road+=`M${cx} ${cy}l64 64M${cx+64} ${cy}l-64 64`}
    else{const d=s.wall[h%s.wall.length],big=/tree|volcano|brick/.test(d),z=d==="brick"?64:big?82:46;
      if(!d)deco+=`<path d="M${X+12} ${Y+24}q10-10 20 0t20 0M${X+16} ${Y+44}q8-8 16 0t16 0" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/>`;
      else deco+=(d==="brick"?"":`<ellipse cx="${cx}" cy="${Y+58}" rx="${big?22:15}" ry="6" fill="#1c1c3a" opacity=".2"/>`)+im(d,cx-z/2,Y+62-z+(d==="brick"?2:0),z)}
    if(c==="N")mons+=im("placard",X+2,Y-4,62);
    const f="abB".indexOf(c);if(f>=0){const z=f===2?88:66;mons+=`<ellipse cx="${cx}" cy="${Y+57}" rx="${z/3}" ry="7" fill="#1c1c3a" opacity=".25"/>${im(s.foes[f],cx-z/2,Y+58-z,z,"bob")}<g>${[...Array(f+1)].map((_,i)=>im("star",cx-9*(f+1)+i*18,Y+56,18)).join("")}</g>`}
    hit+=`<rect class="tile" data-x="${x}" data-y="${y}" x="${X}" y="${Y}" width="64" height="64" fill="transparent"/>`}
  return`<svg id="map" viewBox="0 0 768 512"><defs><clipPath id="rc"><rect width="768" height="512" rx="26"/></clipPath><pattern id="tex" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M10 20l4-8l4 8M42 50l4-8l4 8" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></pattern></defs><g clip-path="url(#rc)"><rect width="768" height="512" fill="${s.base}"/><rect width="768" height="512" fill="url(#tex)"/>
  <path d="${road}" stroke="#1c1c3a" stroke-opacity=".18" stroke-width="66" stroke-linecap="round" transform="translate(0 5)"/><path d="${road}" stroke="${s.edge}" stroke-width="66" stroke-linecap="round"/><path d="${road}" stroke="${s.path}" stroke-width="54" stroke-linecap="round"/>${deco}${mons}
  <g id="hero"><ellipse cx="32" cy="57" rx="20" ry="6" fill="#1c1c3a" opacity=".3"/><g class="bob"><path d="M25 44v11M39 44v11" stroke="#3b5b9a" stroke-width="8" stroke-linecap="round"/><path d="M21 36L13 45M43 36L51 45" stroke="#ffc43d" stroke-width="6" stroke-linecap="round"/><path d="M22 28h20l5 20q-15 6-30 0z" fill="#ff6b4a"/><path d="M21 32q11 7 22 0" stroke="#2fa7a0" stroke-width="6" fill="none" stroke-linecap="round"/>${im("hero",10,-14,44)}</g></g>${hit}</g></svg>`}
function stage(){
  scene="map";B=null;const s=STAGES[st];
  bar(`${st+1}. ${s.name}`,[["🗺 ちず",world],["🔄 やりなおす",askRestart],[S.mode==="tap"?"👆 タップいどう":"🎮 じゅうじキー",()=>{walk++;S.mode=S.mode==="tap"?"pad":"tap";save();stage()}]]);
  view.innerHTML=`<div id="mapwrap">${mapSvg()}</div>
  <p id="hint">${S.mode==="tap"?"いきたい ばしょや モンスターを タップしよう":"やじるしで あるこう（キーボードの ← ↑ ↓ → も つかえるよ）"}</p>
  ${S.mode==="pad"?'<div id="pad"><i></i><button data-d="0,-1" aria-label="うえ">▲</button><i></i><button data-d="-1,0" aria-label="ひだり">◀</button><button data-d="0,1" aria-label="した">▼</button><button data-d="1,0" aria-label="みぎ">▶</button></div>':""}`;
  place();
  if(S.mode==="tap")view.querySelectorAll(".tile").forEach(t=>t.onclick=()=>go({x:+t.dataset.x,y:+t.dataset.y}));
  view.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{const[a,c]=b.dataset.d.split(",").map(Number);step(hero.x+a,hero.y+c)});
}
const place=()=>{const h=$("#hero");if(h)h.style.transform=`translate(${hero.x*64}px,${hero.y*64}px)`};
function step(x,y){ // すすめたら true
  if(busy||scene!=="map")return false;const c=cell(x,y);
  if(c==="#")return false;
  if(c==="N"){talk([STAGES[st].sign],S.partner);return false}
  if("abB".includes(c)){
    if(c==="B"&&(S.beat[st]||[]).length<2){talk([T.boss],S.partner);return false}
    battle(c);return false}
  hero={x,y};place();return true}
function go(to){
  if(busy)return;const p=path(hero,to),id=++walk;if(!p)return;
  const next=()=>{if(id!==walk||!p.length||scene!=="map")return;const n=p.shift();if(step(n.x,n.y))setTimeout(next,170)};next()}

/* ===== バトル ===== */
const SKY=[["#7fd0ff","#e4f8ff","#9bdc77","#6fbf57"],["#8fd9c0","#eafbe0","#6fbb62","#3f8f4e"],["#58c4f5","#d8f6ff","#ffe6a8","#f3cf80"],["#ff9d6b","#ffe1ad","#b97558","#8c4f42"],["#5a4a9c","#c9a6e8","#9484c6","#6a5a9c"]];
function backdrop(){
  const[a,b,g,g2]=SKY[st],P=[
   [["sun",640,20,90],["cloud",90,30,120],["cloud",420,50,90],["house_with_garden",330,130,110],["deciduous_tree",20,110,130],["deciduous_tree",700,120,120],["tulip",440,205,40],["sunflower",250,200,50]],
   [["cloud",560,20,100],["evergreen_tree",-10,70,180],["evergreen_tree",120,110,130],["deciduous_tree",330,105,130],["evergreen_tree",590,80,170],["evergreen_tree",710,110,130],["mushroom",290,200,45],["wood",500,195,52]],
   [["sun",80,20,90],["cloud",300,30,110],["cloud",620,50,90],["palm_tree",-10,80,170],["palm_tree",690,90,150],["umbrella_on_ground",340,150,90],["spiral_shell",500,215,38]],
   [["cloud",70,30,110],["cloud",560,20,130],["volcano",280,40,220],["rock",30,160,80],["rock",700,150,90],["fire",560,190,45]],
   [["crescent_moon",640,20,80],["castle",280,20,230],["star",90,40,30],["star",200,80,20],["star",560,60,24],["candle",60,150,80],["candle",660,150,80]]][st];
  const sea=st===2?'<rect y="180" width="800" height="70" fill="#38b3de"/><path d="M0 200q20-10 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="4"/>':`<path d="M0 220Q130 120 280 200T560 180T800 200V400H0Z" fill="${g2}" opacity=".55"/>`;
  return`<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="bs" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/></linearGradient><linearGradient id="bg" x2="0" y2="1"><stop offset="0" stop-color="${g}"/><stop offset="1" stop-color="${g2}"/></linearGradient></defs><rect width="800" height="400" fill="url(#bs)"/>${sea}<path d="M0 235Q200 215 400 230T800 225V400H0Z" fill="url(#bg)"/>${P.map(p=>im(...p)).join("")}<g fill="#fff" opacity=".28"><ellipse cx="200" cy="350" rx="150" ry="26"/><ellipse cx="600" cy="335" rx="150" ry="26"/></g></svg>`}
const hearts=n=>[0,1,2].map(i=>img("red_heart",i<n?"":"off")).join("");
function battle(c){
  walk++;scene="battle";const foe=STAGES[st].foes["abB".indexOf(c)],lv=LEVEL[c];
  B={c,foe,lv,eh:3,ph:3,n:R(0,1),lock:false};
  bar(`${c==="B"?"ボスバトル！":"バトル！"} ${"★".repeat(lv)+"☆".repeat(3-lv)}`,[["← にげる",stage]]);
  view.innerHTML=`<div id="battle"><div id="arena">${backdrop()}<div class="fighter me"><div class="tag">${MON[S.partner].n}<div class="hearts" id="ph"></div></div><div class="act" id="me"><div class="flip">${img(S.partner,"bob")}</div></div></div><div class="fighter foe"><div class="tag">${MON[foe].n}<div class="hearts" id="eh"></div></div><div class="act" id="foe"><div class="noflip">${img(foe,"bob")}</div></div></div></div><div id="q" aria-live="polite"></div><div id="choices"></div></div>`;
  beep([330,440,330,550],"square");ask();
}
function ask(){
  $("#ph").innerHTML=hearts(B.ph);$("#eh").innerHTML=hearts(B.eh);
  // まちがえた もんだいは すこし あけて もう一度（いまの レベルまでの ものだけ）
  const r=S.review.findIndex(q=>q.lv<=B.lv&&(q.wait=(q.wait||0)-1)<0);
  B.q=r>=0?S.review.splice(r,1)[0]:makeQ(B.lv,B.n++%2?"math":"kanji");
  B.q.opts=shuffle(B.q.opts);save();B.lock=false;
  $("#q").innerHTML=`<div>${r>=0?"🔁 もういちど！ ":""}${B.q.small}</div><div class="big">${B.q.big}</div>`;
  $("#choices").innerHTML="";
  B.q.opts.forEach(o=>{const b=document.createElement("button");b.textContent=o;b.onclick=()=>answer(o,b);$("#choices").append(b)});
  say(B.q.read);
}
function anim(sel,cls){const e=$(sel);e.classList.remove("atkR","atkL","hit");void e.offsetWidth;e.classList.add(cls)}
function fx(right){document.querySelectorAll(".fx").forEach(e=>e.remove());$("#arena").insertAdjacentHTML("beforeend",img(right?"glowing_star":"fire","fx "+(right?"flyR":"flyL"))+img("collision","fx boom",`style="left:${right?64:14}%"`))}
function answer(o,btn){
  if(B.lock)return;B.lock=true;const b=B,q=b.q,ok=o===q.ans,later=(f,t)=>setTimeout(()=>{if(B===b)f()},t);
  $("#choices").querySelectorAll("button").forEach(x=>{x.disabled=true;if(x.textContent===q.ans)x.classList.add("good")});
  fx(ok);
  if(ok){
    b.eh--;anim("#me","atkR");anim("#foe","hit");beep([660,880,1100]);
    $("#q").innerHTML=`<h2>⭕ ${T.hit(S.partner)}</h2>`;later(()=>$("#eh").innerHTML=hearts(b.eh),700);say(T.hit(S.partner));
    later(b.eh?ask:win,3000);
  }else{
    btn.classList.add("bad");b.ph--;anim("#foe","atkL");anim("#me","hit");beep([260,200],"sawtooth");
    S.review.push(Object.assign({},q,{wait:2}));save();later(()=>$("#ph").innerHTML=hearts(b.ph),700);
    $("#q").innerHTML=`<div>おしい！ ${MON[b.foe].n}の こうげき！</div><div class="big">${q.big} → ${q.ans}</div><button class="main" id="nx">つぎへ ▶</button>`;
    say(T.miss(q.told));
    $("#nx").onclick=()=>{if(B===b)b.ph?ask():lose()};$("#nx").focus();
  }
}
function lose(){const c=B.c;talk([T.tired(S.partner),T.again],S.partner,()=>battle(c))}
function win(){
  const{c,foe}=B,isNew=!S.friends.includes(foe);beep([520,660,780,1040,1300]);
  (S.beat[st]=S.beat[st]||[]).push(c);if(isNew)S.friends.push(foe);
  const first=c==="B"&&S.cleared===st;
  if(c==="B"){S.beat[st]=[];S.cleared=Math.max(S.cleared,st+1)}
  save();
  const lines=[T.won(foe)];
  if(c==="B")lines.push(STAGES[st].end);
  if(isNew)lines.push(T.friend(foe));
  if(first&&st<4)lines.push(T.shard(st));
  talk(lines,foe,c!=="B"?stage:st===4?ending:world);
}
function ending(){
  scene="end";B=null;bar("おめでとう！");
  view.innerHTML=`<div class="center"><h1>おめでとう！</h1><h2 class="white">島に もじと すうじが もどった！</h2><div class="row">${["party_popper",S.partner,"hero","king","trophy"].map(m=>img(m,"bob",'width="130" height="130"')).join("")}</div><p style="font-size:1.3rem;line-height:1.8">ケシキングも ともだちに なって、<br>みんなで もじの べんきょうを はじめたよ。</p><button class="main" id="ok">ちずへ もどる</button></div>`;
  say(T.end);$("#ok").onclick=world;
}
addEventListener("keydown",e=>{
  if(busy)return;const d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
  if(d&&scene==="map"&&S.mode==="pad"){e.preventDefault();step(hero.x+d[0],hero.y+d[1])}
  if(scene==="battle"&&/^[1-4]$/.test(e.key)){const b=$("#choices").children[e.key-1];if(b&&!b.disabled)b.click()}
});
title();
