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
bean:{n:"ピヨタマ",w:"ぴよぴよアタック",d:"タマゴの カラが おようふく"},pot:{n:"ニャンゴロ",w:"にゃんにゃんクロー",d:"おちゃわんが ベッドの ネコ"},robo:{n:"ガラクタン",w:"がらくたレーザー",d:"がらくたから うまれた ロボット"},
mush:{n:"フクロン",w:"ほしぞらマジック",d:"ほんが だいすきな フクロウ"},leaf:{n:"ハバチン",w:"ちくちくニードル",d:"はっぱの はねで とぶ ハチ"},tree:{n:"ネボグマ",w:"どしーんスタンプ",d:"まるたの うえで ねぼう"},
shell:{n:"チョキガニン",w:"ちょきちょきカット",d:"じゃんけんは いつも チョキ"},jelly:{n:"クラゲンチョ",w:"びりびりボルト",d:"うみの なかを ふわふわ"},whale:{n:"ザブクジラ",w:"ざぶーんウェーブ",d:"ヤシの きの しまが おうち"},
rock:{n:"ドスコイノシ",w:"まっすぐダッシュ",d:"いわの せなかで まっすぐ はしる"},match:{n:"コウモリン",w:"めらめらファイア",d:"ほのおいろの はねで とぶ"},hippo:{n:"モクドラゴ",w:"もくもくブレス",d:"かざんに すむ りゅう"},
crumb:{n:"オバケシ",w:"ひゅーどろマジック",d:"くしゃくしゃの かみの おばけ"},ink:{n:"ピコピコン",w:"ピコピコレーザー",d:"そらから きた ふしぎな こ"},rabbit:{n:"ピョンタロ",w:"よつばトルネード",d:"よつばが だいすきな ウサギ"},frog:{n:"ゲコスケ",w:"けろけろソング",d:"うたが だいすきな カエル"},squirrel:{n:"ドングリス",w:"ころりんナッツ",d:"どんぐりを あつめる リス"},fox:{n:"コンキチ",w:"こんこんスラッシュ",d:"いたずらずきな キツネ"},penguin:{n:"ペタペン",w:"ひえひえアイス",d:"マフラーが じまんの ペンギン"},octo:{n:"スミタコン",w:"ぴゅーぴゅーウォーター",d:"8ぽんあしで おどる タコ"},dino:{n:"クビナガン",w:"のっしのっしプレス",d:"とおくまで みえる きょうりゅう"},kaba:{n:"カバドッシ",w:"どっしりアタック",d:"どっしり ちからもち"},uni:{n:"キラコーン",w:"きらきらクリスタル",d:"すいしょうの つのが ひかる シカ"},squid:{n:"イカスミン",w:"ぺたぺたインク",d:"とんがりぼうしの らくがきイカ"},
king:{n:"ケシキング",w:"おうさまイレイサー",d:"ケシケシだんの おうさま"},hero:{n:"きみ"}};
const PARTNERS=["mokorin","kantera","dongura"];
const src=n=>n.startsWith("p_")?`assets/px/p/${n}.png`:n.startsWith("c_")?`assets/px/c/${n.slice(2)}.png`:`assets/px/i/${n==="berry"?"it_berry":n}.png`;
const img=(n,cls="",attr="")=>n.startsWith("c_")?`<span class="chr ${cls}" style="background-image:url(${src(n)})"></span>`:`<img src="${src(n)}" class="${cls}" alt="${MON[n]?MON[n].n:""}" draggable="false" ${attr}>`;
const im=(n,x,y,s,cls="")=>`<image href="${src(n)}" x="${x}" y="${y}" width="${s}" height="${s}" class="${cls}"/>`;

/* ===== ほぞん・おと・こえ ===== */
const KEY="kotodama-save";
const fresh=()=>({partner:null,cleared:0,friends:[],field:{},evo:false,berry:1,lens:1,bell:1,coin:0,sup:null,fight:null,exp:0,review:[],mode:"tap",sound:true,voice:true});
let S=fresh();
try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||"{}"));S.review=S.review.filter(q=>q.lv)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const lvOf=()=>1+Math.floor((S.exp||0)/3),maxHp=()=>3+(lvOf()>=5)+(lvOf()>=10);
const EVO=7,me=()=>S.fight&&own(S.fight)?S.fight:S.partner&&S.evo?S.partner+"2":S.partner; // バトルに でる モンスター（レベル7で あいぼうが しんか）
const SFX={};function sfx(n){if(!S.sound)return;const a=SFX[n]||(SFX[n]=new Audio(`assets/px/s/${n}.mp3?v=2`));a.currentTime=0;a.play().catch(()=>{})}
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
  fightSet:p=>`${MON[p].n}が バトルに でるよ！`,
  team:"バトルに でる？ それとも、おうえんする？",
  tired:p=>`${MON[p].n}は つかれちゃった。でも だいじょうぶ、すこし やすめば げんきに なるよ！`,
  again:"もういっかい ちょうせんだ！",
  won:f=>`やった！ ${MON[f].n}に かった！`,
  friend:f=>`${MON[f].n}が なかまに なった！ ずかんに のったよ。`,
  boss:"ボスだ！ もっと モンスターに かって、つよくなってから こよう！",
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
  reset:"いままでの きろくと なかまが ぜんぶ きえるよ。ほんとうに さいしょから やりなおす？",
  restart:"どこから やりなおす？"};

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
  const t=[...storyTexts().map(x=>x[0]),T.again,T.boss,...T.grunt,T.gruntEnd,T.chest,T.eat,T.up,T.heart,...T.npc.flat(),T.yomi,T.reset,T.restart],told=new Set();
  PARTNERS.forEach(p=>{t.push(T.glow(p),T.evo(p));[p,p+"2"].forEach(q=>t.push(T.join(q),T.hit(q),T.tired(q)))});
  STAGES.forEach((s,i)=>{t.push(...s.intro,s.sign);s.foes.forEach(f=>t.push(T.won(f),T.friend(f)))});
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
function talk(lines,face,done){ // lines: ことば または [だれ, ことば]
  busy=true;let i=0,tm=0,full="";const d=$("#dlg");F&&(F.path=[]);
  const show=()=>{const l=lines[i],w=Array.isArray(l)?l[0]:null,W=w&&WHO[w],fc=w===null?face:W?W[1]:w,nm=W?W[0]:MON[fc]?MON[fc].n:"";full=w===null?l:l[1];
    $("#dface").innerHTML=fc?img(fc,fc.startsWith("p_")?"port":"bob"):"";$("#dname").textContent=nm;$("#dname").style.display=nm?"":"none";
    const e=$("#dtext");e.textContent=full;say(full);clearInterval(tm);let n=0;const c=[...full];e.innerHTML=`<span></span><span class="hid"></span>`;const[x,y]=e.children;const put=()=>{x.textContent=c.slice(0,n).join("");y.textContent=c.slice(n).join("")};put();tm=setInterval(()=>{n+=1;put();if(n>=c.length)clearInterval(tm)},34);show.more=()=>n<c.length&&(n=c.length,put(),clearInterval(tm),true)};
  $("#dnext").onclick=()=>{if(!window.TESTSPD&&show.more())return;clearInterval(tm);lines[i+1]===T.up?sfx("level"):beep();if(++i<lines.length)show();else{$("#dnext").onclick=null;d.classList.remove("on");busy=false;say("");done&&done()}};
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
  scene="title";B=null;bar("");bgm("title");
  view.innerHTML=`<div id="cut" class="ttl"><img src="assets/px/bg/title.webp" alt=""></div><div class="center front"><h1>ことだま島の<br>ぼうけん</h1><div class="row">${S.partner?'<button class="main" id="go">つづきから ▶</button><button id="new">さいしょから</button>':'<button class="main" id="go">ぼうけんに でかける ▶</button>'}</div><small class="credit">マップ・おんがく: Ninja Adventure (CC0)　アイコン: Fluent Emoji © Microsoft (MIT)　モンスターと はいけい: SDXLで せいさく　こえ: Amazon Polly</small></div>`;
  $("#go").onclick=()=>{beep();S.partner?world():opening()};
  if($("#new"))$("#new").onclick=askReset;
}
function opening(){chain(STORY.op,choose)}
function choose(){
  scene="choose";bar("あいぼうを えらぼう");
  view.innerHTML=`<div class="center"><h2 class="white">だれと いく？</h2><div class="row">${PARTNERS.map(p=>`<button class="card" data-p="${p}">${img(S.evo?p+"2":p,"bob")}<b>${MON[S.evo?p+"2":p].n}</b><small>${MON[S.evo?p+"2":p].d}</small></button>`).join("")}</div></div>`;
  view.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{S.partner=b.dataset.p;S.fight=null;[S.partner,me()].forEach(p=>S.friends.includes(p)||S.friends.push(p));save();beep([520,660,780,1040]);const f=!S.met;S.met=1;save();talk(f?[T.join(me()),...STORY.first]:[T.join(me())],me(),world)});
}
function world(){
  if(F&&scene==="map")saveField();scene="world";B=null;bgm("title");
  bar("ことだま島 ちず",[["🤝 なかま",()=>dex()],["🔄 さいしょから",askReset]]);
  const lt=["ケシくんへ","いつも いっしょに あそんでくれて ありがとう。","もじが よめなくても、だいじょうぶ。","わたしが おしえて あげるから、","あした がっこうで まってるね。コトより"];
  view.innerHTML=`<div id="world"><img id="wmap" src="assets/px/bg/world.webp" alt=""><svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${STAGES.map(s=>s.pos.join()).join(" ")}" fill="none" stroke="#fff8e0" stroke-width="5" vector-effect="non-scaling-stroke" stroke-dasharray="1 13" stroke-linecap="round"/></svg>
  <div id="purse">${img("it_coin")} ${S.coin||0}</div>
  ${S.fin?`<button class="node" id="tw" style="left:50%;top:14%">${img("it_tower")}<span>ことだまタワー${S.tower?` ${S.tower}かい`:""}</span></button>`:""}
  ${S.cleared?`<button id="letter">${img("it_letter")}<span>てがみ ${Math.min(5,S.cleared)}/5</span></button>`:""}
  ${STAGES.map((s,i)=>`<button class="node ${i===S.cleared?"now":""}" data-s="${i}" ${i>S.cleared?"disabled":""} style="left:${s.pos[0]}%;top:${s.pos[1]}%">${img(s.icon)}<span>${s.name}</span>${i<S.cleared?img("star","mk"):i>S.cleared?img("locked","mk"):""}</button>`).join("")}</div>`;
  if($("#tw"))$("#tw").onclick=tower;if($("#letter"))$("#letter").onclick=()=>{$("#atext").innerHTML=`<span class="paper">${lt.map((x,i)=>i<S.cleared?x:"？？？？？？").join("<br>")}</span>`;busy=true;sfx("ok");$("#abtns").innerHTML="";const b=document.createElement("button");b.className="main";b.textContent="とじる";b.onclick=()=>{$("#ask").classList.remove("on");busy=false};$("#abtns").append(b);$("#ask").classList.add("on")};
  view.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{const n=+b.dataset.s,first=!(S.field||{})[n];sfx("ok");enter(n);if(first)talk(STAGES[n].intro,me(),saveField)});
}
function dex(back=world){ // なかま と ずかん: バトルに だす 1ぴき と、おうえんの 1ぴき を えらぶ
  if(scene==="map")saveField();scene="dex";fixTeam();const ids=Object.keys(MON).filter(m=>m!=="hero"),n=ids.filter(own).length,f=me(),u=S.sup;
  bar(`なかま ${n} / ${ids.length}`,[["← もどる",back]]);
  const slot=(m,c,t)=>`<div class="slot ${c}"><em>${t}</em>${m?`<img src="${src(m)}" alt="">`:"<i>？</i>"}<div><b>${m?MON[m].n:"まだ いないよ"}</b><small>${m?(c==="sf"?"ワザ： "+MON[m].w:"とくい： "+ROLEN[roleOf(m)]):"なかまを ふやそう"}</small></div></div>`;
  view.innerHTML=`<div id="team">${slot(f,"sf","⚔️ バトル")}${slot(u,"su","📣 おうえん")}</div><p class="white tip">カードを タップして、バトルに だす なかまと、おうえんする なかまを えらぼう</p><div class="row dex">${ids.map(m=>{const h=own(m),k=m===f?"onf":m===u?"on":"";return`<button class="card ${h?"":"unknown"} ${k}" data-m="${m}" ${h?"":"disabled"}><img src="${src(m)}" alt=""><b>${h?MON[m].n:"？？？"}</b><small>${h?MON[m].d:""}</small>${h?`<em class="r-${roleOf(m)}">${ROLEN[roleOf(m)]}</em>`:""}${k?`<span class="mark">${k==="onf"?"⚔️ バトル":"📣 おうえん"}</span>`:""}</button>`}).join("")}</div>`;
  const redo=t=>{save();sfx("chest");const y=view.scrollTop;dex(back);view.scrollTop=y;say(t)};
  view.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{const m=b.dataset.m,o=[];
    if(m!==f)o.push(["⚔️ バトルに だす",()=>{setFight(m);redo(T.fightSet(m))},true]);
    if(m!==u&&(!same(m,f)||u&&!same(u,m)))o.push(["📣 おうえんに する",()=>{setSup(m);redo(T.supSet(m))},m===f]);
    if(!o.length)return say(T.fightSet(m));
    choice(T.team,[...o,["やめる"]]);$("#atext").innerHTML=`<img class="face" src="${src(m)}" alt=""><span><b>${MON[m].n}</b><br>${T.team}</span>`});
}
/* バトルと おうえんに おなじ モンスターは だせない（しんかまえ・しんかごも おなじ） */
const baseOf=m=>m?m.replace(/2$/,""):"",same=(a,b)=>!!a&&!!b&&baseOf(a)===baseOf(b);
const own=m=>S.friends.includes(m)||PARTNERS.includes(m)||S.evo&&PARTNERS.includes(baseOf(m));
function setFight(m){const old=me();S.fight=m;if(PARTNERS.includes(baseOf(m)))S.partner=baseOf(m);if(same(S.sup,m))S.sup=same(old,m)?null:old}
function setSup(m){if(same(m,me())&&S.sup)setFight(S.sup);S.sup=m}
function fixTeam(){if(S.sup&&(!own(S.sup)||same(S.sup,me())))S.sup=S.friends.find(m=>!same(m,me()))||null}

/* ===== しんか ===== */
function evolve(next){ // しんかの ばめん
  const p=S.partner;scene="evo";B=null;bar("しんか！");
  view.innerHTML=`<div class="center"><div id="evo"><i></i>${img(p,"from")}${img(p+"2","to")}</div></div>`;
  talk([T.glow(p)],p,()=>{busy=true;$("#evo").classList.add("go");sfx("magic");
    setTimeout(()=>{$("#evo").className="done";S.evo=true;if(S.fight===p)S.fight=p+"2";if(S.sup===p)S.sup=p+"2";S.friends.includes(p+"2")||S.friends.push(p+"2");save();sfx("clear");talk([T.evo(p)],p+"2",next)},4200)});
}
const KEYS={ArrowDown:0,ArrowUp:1,ArrowLeft:2,ArrowRight:3,s:0,w:1,a:2,d:3};
addEventListener("keydown",e=>{
  if(busy)return;const d=KEYS[e.key];
  if(d!==undefined&&scene==="map"){e.preventDefault();press(d)}
  if(scene==="battle"&&/^[1-4]$/.test(e.key)){const b=$("#choices").children[e.key-1];if(b&&!b.disabled)b.click()}
});
addEventListener("keyup",e=>{const d=KEYS[e.key];if(d!==undefined)release(d)});
addEventListener("blur",()=>{keys=[]});
