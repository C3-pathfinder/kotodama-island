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

/* ===== ステージ =====  foes: ★2ひき, ★★2ひき, ボス（マップは field.js） */
const STAGES=[
{name:"はじまり村",icon:"house_with_garden",pos:[19,70],foes:["bean","rabbit","pot","frog","robo"],
 intro:["ここは はじまり村。ケシケシだんが もじと すうじを けしてしまった！","もんだいに せいかいすると ワザが だせるよ。さあ、いこう！"],
 sign:"たしざんは、一のくらいから けいさんしよう。10に なったら くりあがり！",end:"村の かんばんに もじが もどった！ みんな おおよろこび！"},
{name:"ざわざわ森",icon:"evergreen_tree",pos:[36,36],foes:["squirrel","leaf","mush","fox","tree"],
 intro:["ざわざわ森に ついた。はっぱの おとが ざわざわ…。","もりの なかまたちも、もじを けされて こまっているみたい。"],
 sign:"ひきざんで ひけないときは、となりから 10 かりてこよう！",end:"もりの きに なまえが もどった！ とりたちが うたいだした！"},
{name:"きらきら海岸",icon:"palm_tree",pos:[53,74],foes:["shell","penguin","jelly","octo","whale"],
 intro:["うみだ！ すなはまが きらきら ひかっている。","ボスは とっても つよいよ。おちついて いこう！"],
 sign:"3けたの けいさんも、くらいごとに わければ かんたん！",end:"なみの おとと いっしょに、かずが かえってきた！"},
{name:"もくもく火山",icon:"volcano",pos:[67,33],foes:["rock","match","dino","kaba","hippo"],
 intro:["もくもく火山は あつい！ けむりが もくもく。","あせを ふいて、さあ しゅっぱつ！"],
 sign:"わりざんは 九九で かんがえよう。12わる3は、3かける なにが 12？",end:"かざんが しずかになって、にじが かかった！"},
{name:"ケシケシ城",icon:"castle",pos:[85,60],foes:["crumb","squid","ink","uni","king"],
 intro:["ついに ケシケシ城！ もじを けした はんにんが ここに いる。","いままで おぼえた ことを ぜんぶ つかおう！"],
 sign:"このさき ボス！ まちがえても だいじょうぶ。なんども ちょうせんしよう！",end:"ケシキング「ごめんね。ぼくだけ もじが よめなくて、さみしかったんだ…」"}];

const MON={
mokorin:{n:"モコリン",w:"もこもこアタック",d:"けが くもで できた こひつじ"},
mokorin2:{n:"モコモクン",w:"くもくもストーム",d:"けが にゅうどうぐもに なった ヒツジ"},
kantera:{n:"カンテラ丸",w:"ぴかぴかビーム",d:"こうらに あかりが ともる カメ"},
kantera2:{n:"トウダイ丸",w:"とうだいフラッシュ",d:"うみの みちを てらす おおガメ"},
dongura:{n:"ドングラ",w:"ころころドリル",d:"せなかで どんぐりを そだてる"},
dongura2:{n:"ドングリオー",w:"どんぐりメテオ",d:"おおきな きを せおう もりの ぬし"},
bean:{n:"ピヨタマ",d:"タマゴの カラが おようふく"},pot:{n:"ニャンゴロ",d:"おちゃわんが ベッドの ネコ"},robo:{n:"ガラクタン",d:"がらくたから うまれた ロボット"},
mush:{n:"フクロン",d:"ほんが だいすきな フクロウ"},leaf:{n:"ハバチン",d:"はっぱの はねで とぶ ハチ"},tree:{n:"ネボグマ",d:"まるたの うえで ねぼう"},
shell:{n:"チョキガニン",d:"じゃんけんは いつも チョキ"},jelly:{n:"クラゲンチョ",d:"うみの なかを ふわふわ"},whale:{n:"ザブクジラ",d:"ヤシの きの しまが おうち"},
rock:{n:"ドスコイノシ",d:"いわの せなかで まっすぐ はしる"},match:{n:"コウモリン",d:"ほのおいろの はねで とぶ"},hippo:{n:"モクドラゴ",d:"かざんに すむ りゅう"},
crumb:{n:"オバケシ",d:"くしゃくしゃの かみの おばけ"},ink:{n:"ピコピコン",d:"そらから きた ふしぎな こ"},rabbit:{n:"ピョンタロ",d:"よつばが だいすきな ウサギ"},frog:{n:"ゲコスケ",d:"うたが だいすきな カエル"},squirrel:{n:"ドングリス",d:"どんぐりを あつめる リス"},fox:{n:"コンキチ",d:"いたずらずきな キツネ"},penguin:{n:"ペタペン",d:"マフラーが じまんの ペンギン"},octo:{n:"スミタコン",d:"8ぽんあしで おどる タコ"},dino:{n:"クビナガン",d:"とおくまで みえる きょうりゅう"},kaba:{n:"カバドッシ",d:"どっしり ちからもち"},uni:{n:"キラコーン",d:"すいしょうの つのが ひかる シカ"},squid:{n:"イカスミン",d:"とんがりぼうしの らくがきイカ"},
king:{n:"ケシキング",d:"ケシケシだんの おうさま"},hero:{n:"きみ"}};
const PARTNERS=["mokorin","kantera","dongura"];
const src=n=>n.startsWith("c_")?`assets/px/c/${n.slice(2)}.png`:`assets/px/i/${n==="berry"?"cherry_blossom":n}.png`;
const img=(n,cls="",attr="")=>n.startsWith("c_")?`<span class="chr ${cls}" style="background-image:url(${src(n)})"></span>`:n==="berry"?`<span class="berry ${cls}">🍎</span>`:`<img src="${src(n)}" class="${cls}" alt="${MON[n]?MON[n].n:""}" draggable="false" ${attr}>`;
const im=(n,x,y,s,cls="")=>`<image href="${src(n)}" x="${x}" y="${y}" width="${s}" height="${s}" class="${cls}"/>`;

/* ===== ほぞん・おと・こえ ===== */
const KEY="kotodama-save";
const fresh=()=>({partner:null,cleared:0,friends:[],field:{},evo:false,berry:1,exp:0,review:[],mode:"tap",sound:true,voice:true});
let S=fresh();
try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||"{}"));S.review=S.review.filter(q=>q.lv)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const lvOf=()=>1+Math.floor((S.exp||0)/3),maxHp=()=>3+(lvOf()>=5)+(lvOf()>=10);
const EVO=7,me=()=>S.partner&&S.evo?S.partner+"2":S.partner; // レベル7で あいぼうが しんか
const SFX={};function sfx(n){if(!S.sound)return;const a=SFX[n]||(SFX[n]=new Audio(`assets/px/s/${n}.mp3`));a.currentTime=0;a.play().catch(()=>{})}
const beep=()=>sfx("ok");
const music=new Audio();music.loop=true;let tune="";
function bgm(n){if(n!==undefined&&n!==tune){tune=n;music.src=`assets/px/b/${n}.mp3`}if(S.sound&&tune)music.play().catch(()=>{});else music.pause()}
document.addEventListener("visibilitychange",()=>{if(document.hidden){music.pause();player.pause()}else bgm()});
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
  boss:"ボスだ！ もっと モンスターに かって、つよくなってから こよう！",
  bossGo:"よく ここまで きたな！ さいごの しょうぶだ！",
  grunt:["ケシケシだん だぞ！ もじを ぜんぶ けしちゃうぞ！","みつけたぞ！ ここは とおさない！","ぼくたちに かてるかな？ しょうぶだ！"],
  gruntEnd:"まいった！ きみ、もんだいが とくいなんだね。",
  chest:"たからばこだ！ きのみを 1こ みつけた！ バトルで つかうと げんきに なるよ。",
  eat:"きのみを たべた！ げんきが もどったよ！",
  up:"レベルアップ！ もっと つよくなった！",
  glow:p=>`あれ？ ${MON[p].n}の からだが ひかりだした！`,
  evo:p=>`おめでとう！ ${MON[p].n}は、${MON[p+"2"].n}に しんかした！`,
  heart:"ハートが ひとつ ふえた！",
  npc:[["くさむらを あるくと、モンスターが とびだすよ。きをつけてね。","ボスは ずっと みぎの したに いるよ。まずは なかまを ふやそう！"],["もりの おくには、たからばこが かくれて いるんだって。"],["すなはまは ひろいねえ。ボスは みぎしたの はまべに いたよ。"],["あついから みずを のんでね。ボスは みぎうえの やまの てっぺんだよ。"],["おしろの まえに、ケシキングが いるよ。きみなら かてる！"]],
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
  const t=[...T.open,T.again,T.boss,T.bossGo,...T.grunt,T.gruntEnd,T.chest,T.eat,T.up,T.heart,...T.npc.flat(),T.yomi,T.reset,T.restart,T.end],told=new Set();
  PARTNERS.forEach(p=>{t.push(T.glow(p),T.evo(p));[p,p+"2"].forEach(q=>t.push(T.join(q),T.hit(q),T.tired(q)))});
  STAGES.forEach((s,i)=>{t.push(...s.intro,s.sign,s.end);if(i<4)t.push(T.shard(i));s.foes.forEach(f=>t.push(T.won(f),T.friend(f)))});
  for(const k in POOL)POOL[k].forEach(p=>{const q=mathQ(k,p);t.push(q.read);told.add(q.told)});
  [...KANJI.flat(),...KANJI2].forEach(e=>{t.push(T.kaki(e));told.add(e.r[0]+e.o)});
  told.forEach(a=>t.push(T.miss(a)));return[...new Set(t)];
}

/* ===== がめん ===== */
const $=s=>document.querySelector(s),view=$("#view");
let scene="title",st=0,B=null,busy=false;
function bar(title,btns=[]){
  const b=$("#bar");b.innerHTML=`<b>${title}</b>`;
  btns.concat([[S.sound?"🔊 おと":"🔇 おと",()=>{S.sound=!S.sound;save();bgm();bar(title,btns)}],[S.voice?"🗣 こえ：あり":"🗣 こえ：なし",()=>{S.voice=!S.voice;save();say("");bar(title,btns)}]])
  .forEach(([t,f])=>{const e=document.createElement("button");e.textContent=t;e.onclick=f;b.append(e)});
}
function talk(lines,face,done){
  busy=true;let i=0;const d=$("#dlg");F&&(F.path=[]);$("#dface").innerHTML=img(face,"bob");
  const show=()=>{$("#dtext").textContent=lines[i];say(lines[i])};
  $("#dnext").onclick=()=>{beep([520]);if(++i<lines.length)show();else{d.classList.remove("on");busy=false;say("");done&&done()}};
  d.classList.add("on");show();$("#dnext").focus();
}
function choice(text,opts){ // opts: [ことば, うごき, めだたせる]
  busy=true;const d=$("#ask"),box=$("#abtns");$("#atext").textContent=text;box.innerHTML="";say(text);
  opts.forEach(([t,f,main])=>{const b=document.createElement("button");b.textContent=t;if(main)b.className="main";
    b.onclick=()=>{d.classList.remove("on");busy=false;say("");beep([520]);f&&f()};box.append(b)});
  d.classList.add("on");box.querySelector(".main").focus();
}
function askReset(){choice(T.reset,[["やめる",null,true],["ぜんぶ けして さいしょから",resetAll]])}
function resetAll(){S=Object.assign(fresh(),{mode:S.mode,sound:S.sound,voice:S.voice});save();title();opening()}
function askRestart(){choice(T.restart,[["やめる",null,true],["この ステージの さいしょから",()=>{enter(st,true)}],["ゲームの さいしょから",askReset]])}
function title(){
  scene="title";bar("");bgm("title");
  view.innerHTML=`<div class="center"><h1>ことだま島の<br>ぼうけん</h1><div class="row">${PARTNERS.map(p=>img(p,"bob",'width="150" height="150"')).join("")}</div><div class="row">${S.partner?'<button class="main" id="go">つづきから ▶</button><button id="new">🔄 さいしょから</button>':'<button class="main" id="go">ぼうけんに でかける ▶</button>'}</div><small class="credit">ドット絵・おんがく: Ninja Adventure (CC0)　アイコン: Fluent Emoji © Microsoft (MIT)　モンスター: オリジナル (SDXL で せいさく)　こえ: Amazon Polly</small></div>`;
  $("#go").onclick=()=>{beep([520,660,780]);S.partner?world():opening()};
  if($("#new"))$("#new").onclick=askReset;
}
function opening(){talk(T.open,"hero",choose)}
function choose(){
  scene="choose";bar("あいぼうを えらぼう");
  view.innerHTML=`<div class="center"><h2 class="white">だれと いく？</h2><div class="row">${PARTNERS.map(p=>`<button class="card" data-p="${p}">${img(S.evo?p+"2":p,"bob")}<b>${MON[S.evo?p+"2":p].n}</b><small>${MON[S.evo?p+"2":p].d}</small></button>`).join("")}</div></div>`;
  view.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{S.partner=b.dataset.p;[S.partner,me()].forEach(p=>S.friends.includes(p)||S.friends.push(p));save();beep([520,660,780,1040]);talk([T.join(me())],me(),world)});
}
function world(){
  if(F&&scene==="map")saveField();scene="world";B=null;bgm("title");
  bar("ことだま島 ちず",[["📖 ずかん",dex],["🤝 あいぼう",choose],["🔄 さいしょから",askReset]]);
  const pts=STAGES.map(s=>`${s.pos[0]*9},${s.pos[1]*6}`).join(" ");
  view.innerHTML=`<div id="world"><svg viewBox="0 0 900 600" preserveAspectRatio="none"><defs><radialGradient id="sea"><stop offset="0" stop-color="#7fe0f2"/><stop offset="1" stop-color="#2f9fd8"/></radialGradient><linearGradient id="isl" x2="1" y2=".3"><stop offset="0" stop-color="#a7e07c"/><stop offset=".5" stop-color="#7cc96a"/><stop offset=".72" stop-color="#c99a72"/><stop offset="1" stop-color="#a493cf"/></linearGradient></defs>
  <rect width="900" height="600" fill="url(#sea)"/><g fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="5" stroke-linecap="round"><path d="M40 60q14-12 28 0t28 0M780 70q14-12 28 0t28 0M50 560q14-12 28 0t28 0M800 565q14-12 28 0t28 0M420 40q14-12 28 0t28 0"/></g>
  <path id="land" d="M60 400C20 250 150 110 320 90C450 60 560 60 680 80C830 100 890 230 865 380C850 520 720 550 580 560C420 580 330 560 230 555C130 550 80 500 60 400Z" fill="#fbe7b2" stroke="#ffffff90" stroke-width="16"/><path d="M85 395C50 265 170 135 325 115C450 85 560 85 675 105C805 125 860 235 838 370C825 490 710 520 640 470C560 430 450 430 400 500C340 545 300 530 235 530C150 525 100 480 85 395Z" fill="url(#isl)"/>
  <polyline points="${pts}" fill="none" stroke="#fff8e0" stroke-width="12" stroke-dasharray="2 24" stroke-linecap="round"/>
  ${[["evergreen_tree",220,150],["evergreen_tree",400,120],["evergreen_tree",250,250],["deciduous_tree",110,290],["tulip",260,470],["cherry_blossom",105,470],["palm_tree",400,480],["palm_tree",590,475],["stone",680,110],["stone",530,150],["candle",800,280],["cloud",700,30],["cloud",60,110]].map(d=>im(d[0],d[1],d[2],d[0]==="cloud"?100:62)).join("")}</svg>
  ${STAGES.map((s,i)=>`<button class="node ${i===S.cleared?"now":""}" data-s="${i}" ${i>S.cleared?"disabled":""} style="left:${s.pos[0]}%;top:${s.pos[1]}%">${img(s.icon)}<span>${s.name}</span>${i<S.cleared?img("star","mk"):i>S.cleared?img("locked","mk"):""}</button>`).join("")}</div>`;
  view.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{const n=+b.dataset.s,first=!(S.field||{})[n];sfx("ok");enter(n);if(first)talk(STAGES[n].intro,me(),saveField)});
}
function dex(){
  scene="dex";const ids=Object.keys(MON).filter(m=>m!=="hero"),n=ids.filter(m=>S.friends.includes(m)).length;
  bar(`ずかん ${n} / ${ids.length}`,[["← もどる",world]]);
  view.innerHTML=`<div class="row dex">${ids.map(m=>{const h=S.friends.includes(m);return`<div class="card ${h?"":"unknown"}"><img src="${src(m)}" alt="${h?MON[m].n:"？？？"}"><b>${h?MON[m].n:"？？？"}</b><small>${h?MON[m].d:""}</small></div>`}).join("")}</div>`;
}

/* ===== バトル ===== */
const hearts=(n,m=3)=>[...Array(m)].map((_,i)=>img("red_heart",i<n?"":"off")).join("");
function battle(o){
  scene="battle";const foe=o.foe,lv=o.lv,mh=maxHp();bgm(o.t==="B"?"boss":"battle");
  B={o,foe,lv,eh:3,ph:mh,mh,n:R(0,1),lock:false};
  bar(`${o.t==="B"?"ボスバトル！":o.t==="g"?"ケシケシだんと しょうぶ！":"バトル！"} ${"★".repeat(lv)+"☆".repeat(3-lv)}`,[["← にげる",()=>{F.safe=6;stage()}]]);
  view.innerHTML=`<div id="battle"><div id="arena"><canvas id="bgc"></canvas><div class="tag tfoe">${MON[foe].n}<div class="hearts" id="eh"></div></div><div class="act foe" id="foe"><div class="noflip">${img(foe,"bob")}</div></div><div class="act me" id="me"><div class="flip">${img(me(),"bob")}</div></div><div class="tag tme">${MON[me()].n} <small>Lv${lvOf()}</small><div class="hearts" id="ph"></div><button id="berry"></button></div></div><div id="q" aria-live="polite"></div><div id="choices"></div></div>`;
  drawArena($("#bgc"));$("#berry").onclick=eat;ask();
}
function showHp(){$("#ph").innerHTML=hearts(B.ph,B.mh);$("#eh").innerHTML=hearts(B.eh);const b=$("#berry");b.textContent=`🍎×${S.berry||0}`;b.disabled=!(S.berry>0)||B.ph>=B.mh}
function eat(){if(!(S.berry>0)||B.ph>=B.mh||B.ph<1)return;S.berry--;B.ph++;save();sfx("heal");showHp();say(T.eat)}
function ask(){
  showHp();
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
function fx(right){document.querySelectorAll(".fx").forEach(e=>e.remove());$("#arena").insertAdjacentHTML("beforeend",img(right?"glowing_star":"fire","fx "+(right?"flyR":"flyL"))+img("collision","fx boom",`style="${right?"left:62%;top:16%":"left:14%;top:52%"}"`))}
function answer(o,btn){
  if(B.lock)return;B.lock=true;const b=B,q=b.q,ok=o===q.ans,later=(f,t)=>setTimeout(()=>{if(B===b)f()},t);
  $("#choices").querySelectorAll("button").forEach(x=>{x.disabled=true;if(x.textContent===q.ans)x.classList.add("good")});
  fx(ok);
  if(ok){
    b.eh--;anim("#me","atkR");anim("#foe","hit");sfx("magic");later(()=>sfx("hit"),600);
    $("#q").innerHTML=`<h2>⭕ ${T.hit(me())}</h2>`;later(showHp,700);say(T.hit(me()));
    later(b.eh?ask:win,3000);
  }else{
    btn.classList.add("bad");b.ph--;anim("#foe","atkL");anim("#me","hit");later(()=>sfx("bad"),600);
    S.review.push(Object.assign({},q,{wait:2}));save();later(showHp,700);
    $("#q").innerHTML=`<div>おしい！ ${MON[b.foe].n}の こうげき！</div><div class="big">${q.big} → ${q.ans}</div><button class="main" id="nx">つぎへ ▶</button>`;
    say(T.miss(q.told));
    $("#nx").onclick=()=>{if(B===b)b.ph?ask():lose()};$("#nx").focus();
  }
}
function lose(){const o=B.o;talk([T.tired(me()),T.again],me(),()=>battle(o))}
function win(){
  const{o,foe}=B,boss=o.t==="B",isNew=!S.friends.includes(foe),lv0=lvOf(),hp0=maxHp();sfx(boss?"clear":"win");
  if(isNew)S.friends.push(foe);S.exp=(S.exp||0)+(boss?3:1);F.wins++;if(o.t!=="w")o.gone=1;F.safe=7;
  const first=boss&&S.cleared===st;
  if(boss){S.cleared=Math.max(S.cleared,st+1);delete S.field[st];F.done=1;save()}else saveField();
  const lines=[T.won(foe)];
  if(o.t==="g")lines.push(T.gruntEnd);
  if(boss)lines.push(STAGES[st].end);
  if(isNew)lines.push(T.friend(foe));
  if(lvOf()>lv0){lines.push(T.up);if(maxHp()>hp0)lines.push(T.heart)}
  if(first&&st<4)lines.push(T.shard(st));
  const next=!boss?stage:st===4?ending:world;
  talk(lines,foe,!S.evo&&lvOf()>=EVO?()=>evolve(next):next);
}
function evolve(next){ // しんかの ばめん
  const p=S.partner;scene="evo";B=null;bar("しんか！");
  view.innerHTML=`<div class="center"><div id="evo"><i></i>${img(p,"from")}${img(p+"2","to")}</div></div>`;
  talk([T.glow(p)],p,()=>{busy=true;$("#evo").classList.add("go");sfx("magic");
    setTimeout(()=>{$("#evo").className="done";S.evo=true;S.friends.includes(p+"2")||S.friends.push(p+"2");save();sfx("clear");talk([T.evo(p)],p+"2",next)},4200)});
}
function ending(){
  scene="end";B=null;bgm("end");bar("おめでとう！");
  view.innerHTML=`<div class="center"><h1>おめでとう！</h1><h2 class="white">島に もじと すうじが もどった！</h2><div class="row">${["party_popper",me(),"hero","king","trophy"].map(m=>img(m,"bob",'width="130" height="130"')).join("")}</div><p style="font-size:1.3rem;line-height:1.8">ケシキングも ともだちに なって、<br>みんなで もじの べんきょうを はじめたよ。</p><button class="main" id="ok">ちずへ もどる</button></div>`;
  say(T.end);$("#ok").onclick=world;
}
const KEYS={ArrowDown:0,ArrowUp:1,ArrowLeft:2,ArrowRight:3,s:0,w:1,a:2,d:3};
addEventListener("keydown",e=>{
  if(busy)return;const d=KEYS[e.key];
  if(d!==undefined&&scene==="map"){e.preventDefault();press(d)}
  if(scene==="battle"&&/^[1-4]$/.test(e.key)){const b=$("#choices").children[e.key-1];if(b&&!b.disabled)b.click()}
});
addEventListener("keyup",e=>{const d=KEYS[e.key];if(d!==undefined)release(d)});
addEventListener("blur",()=>{keys=[]});
