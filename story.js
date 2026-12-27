"use strict";
/* ===== ものがたり =====  1ぎょう = [だれ, ことば]。だれ: "" ナレーション / koto / shiro / king / モンスターの なまえ */
const WHO={koto:["コトばあ","p_koto"],shiro:["シロ","p_shiro"],king:["ケシキング","king"],hero:["きみ","p_hero"],shop:["たびの しょうにん","p_man"]};
const STORY={
op:[["op1",[["","ここは ことだま島。もじと すうじには、ふしぎな ちからが やどっている。"],["","もじが あるから、はなは きれいに さき、うみは あおく ひかるんだ。"]]],
 ["op2",[["","ところが ある よる、ケシケシだんが やってきて、島じゅうの もじと すうじを けしてしまった！"],["","もじが きえると、島の いろまで きえていく…。"]]],
 ["op3",[["koto","きみを まっていたよ。わたしは コト。とうだいの ばんにんさ。"],["koto","もじを よみ、かずを かぞえる。それが ことだまの ちからだよ。"],["koto","さあ、いっしょに いく あいぼうを えらんで おくれ。"]]]],
first:[["koto","いいかい。モンスターに かつと、島に いろが もどってくるよ。"],["koto","みんな、いろを なくして かなしんでいるだけなんだ。ともだちに なって あげておくれ。"]],
rival:[
 [["shiro","まてまて！ ぼくは ケシケシだんの シロ！ もじなんて、ないほうが いいんだぞ！"]],
 [["shiro","また きみか！ もりの ほんは、ぜんぶ まっしろに したぞ。よめない ほんなんて、いらないもん！"]],
 [["shiro","キングさまは、よる ひとりで ふるい てがみを みてるんだ。でも、よめないんだって。"],["shiro","ぼくに かったら、もっと おしえてあげる！"]],
 [["shiro","あついよう…。ねえ、ぼくにも もじを おしえてくれる？ その まえに、しょうぶだ！"]],
 [["shiro","ぼく、きみの みかたに なる！ でも さいごに、ほんきの きみを みせて！"]]],
rivalEnd:[
 [["shiro","ううっ、まけた…。なんで そんなに よめるの？ べ、べつに うらやましくないもん！"]],
 [["shiro","この ほん、ぼく、えだけ みてたんだ。ほんとは、なんて かいてあるのか しりたかったの。"]],
 [["shiro","てがみを やぶって うみに すてたのも、キングさまなんだ。よめなくて、かなしかったんだよ。"]],
 [["shiro","ぼく、じぶんの なまえが よめるように なったよ。シ、ロ。えへへ。"]],
 [["shiro","うん、きみなら だいじょうぶ。キングさまに、てがみを よんで あげて！"]]],
boss:[
 [["","もじの ちからが きえて、ガラクタンが あばれている！"]],
 [["","ほんを けされた ネボグマが、ふきげんに うなっている！"]],
 [["","うみの いろを なくした ザブクジラが、おおなみを おこしている！"]],
 [["","かざんの そこで、モクドラゴが ほのおを はいた！"]],
 [["king","もじなど きらいだ！ よめない ものは、ぜんぶ けしてやる！"],["king","その てがみにも、どうせ わるぐちが かいてあるんだろう！"]]],
end:[
 ["e0",[["","村に いろが もどった！ かんばんの もじも、おまつりの ひかりも もとどおりだ！"],["","やぶれた てがみの きれはしを みつけた。『ケシくんへ』と かいてある。"],["koto","ケシくん…？ その てがみの つづきを、さがして おくれ。"]]],
 ["e1",[["","もりの としょかんの ほんに、もじが もどった！"],["mush","ほう、ほう。これは 2まいめの きれはし。『いつも いっしょに あそんでくれて ありがとう。』"],["mush","やさしい もじだ。だれかが だれかを、とても たいせつに おもって いたんだね。"]]],
 ["e2",[["","あおい うみが もどってきた！ なみが、ちいさな ビンを はこんできた。"],["","なかには 3まいめの きれはし。『もじが よめなくても、だいじょうぶ。』"]]],
 ["e3",[["","かざんが しずかになって、にじが かかった！ モクドラゴが 4まいめを わたしてくれた。"],["","『わたしが おしえて あげるから、』"],["koto","…これは、わたしの じだ。"]]],
 ["e4",[["","さいごの 1まいが みつかった。きみは てがみを こえに だして よんだ。"],["hero","『ケシくんへ。いつも いっしょに あそんでくれて ありがとう。もじが よめなくても、だいじょうぶ。』"],["hero","『わたしが おしえて あげるから、あした がっこうで まってるね。コトより』"],["king","わるぐちじゃ なかった…。コトは、ずっと まっていて くれたのか。"],["koto","いまからでも おそくないよ。いっしょに べんきょうしよう、ケシくん。"]]]],
past:["past",[["koto","むかし、ケシくんと わたしは、いちばんの ともだちだった。"],["koto","てがみを かいたのに、へんじは こなかった。きらわれたと おもって いたんだよ。"],["koto","よめなかったんだね…。おねがい、ケシくんに この てがみを とどけて おくれ。"]]],
fin:["end",[["","おめでとう！ 島に もじと、すうじと、いろが もどった！"],["","がっこうには、きょうも みんなの わらいごえが ひびいている。"],["","ケシキングが さいしょに かいた もじは、『ありがとう』だったよ。"],["koto","きみの ぼうけんは まだまだ つづくよ。ちずに、ことだまタワーが あらわれたからね！"]]]};
Object.assign(T,{
 appear:f=>`${MON[f].n}が あらわれた！`,ult:p=>`せいかい！ ひっさつの、${MON[p].w}！`,sup:f=>`${MON[f].n}が おうえんに きた！`,
 lens:"むしめがねで しらべた！ こたえは、ふたつの うちの どっちかだよ。",bell:"すずの おとが、きみを まもってくれるよ。",
 full:"ことだまが たまった！ ひっさつの ボタンを おすと、すごい ワザが だせるよ！",boss2:"ボスが ほんきを だした！ あと すこしだ！",king2:"まだだ！ ぼくの ほんきを みろ！",
 supTip:"ともだちは バトルで おうえんして くれるよ。ずかんから えらべるんだ。",supSet:f=>`${MON[f].n}を おうえんに えらんだよ！`,
 shop:"いらっしゃい！ コインで どうぐを かって いくかい？",buy:"まいど ありがとう！",poor:"コインが たりないみたい。バトルに かつと もらえるよ。",
 berryD:"きのみ。ハートが ひとつ かいふくするよ。",
 tower:"ことだまタワーへ ようこそ。どこまで のぼれるかな？ 3かい のぼるごとに、ハートが ひとつ もどるよ。",towerRec:"すごい！ しんきろくだよ！",towerEnd:"よく がんばったね。また ちょうせんして おくれ。"});
// おんせいを つくる ぶんしょうと、はなす ひと
function storyTexts(){const o=[],add=l=>l.forEach(([w,t])=>o.push([t,w]));
  STORY.op.forEach(s=>add(s[1]));add(STORY.first);["rival","rivalEnd","boss"].forEach(k=>STORY[k].forEach(add));STORY.end.forEach(s=>add(s[1]));add(STORY.past[1]);add(STORY.fin[1]);
  Object.keys(MON).filter(m=>m!=="hero"&&!/2$/.test(m)&&!PARTNERS.includes(m)).forEach(m=>o.push([T.appear(m),""],[T.sup(m),""],[T.supSet(m),""],[T.fightSet(m),""],[T.hit(m),""],[T.ult(m),""],[T.tired(m),""]));PARTNERS.forEach(p=>[p,p+"2"].forEach(q=>o.push([T.fightSet(q),""],[T.ult(q),""],[T.sup(q),""],[T.supSet(q),""])));
  ["team","lens","bell","full","boss2","supTip"].forEach(k=>o.push([T[k],""]));o.push([T.king2,"king"]);["shop","buy","poor"].forEach(k=>o.push([T[k],"shop"]));["tower","towerRec","towerEnd"].forEach(k=>o.push([T[k],"koto"]));return o}

/* ===== ばめん ===== */
function cut(cg,lines,next){ // 1まいえ ＋ セリフ
  scene="cut";B=null;A=null;$("#bar").innerHTML="";document.body.classList.add("cine");
  view.innerHTML=`<div id="cut" class="${cg}"><img src="assets/px/bg/${cg}.webp" alt=""></div>`;
  talk(lines,"",()=>{document.body.classList.remove("cine");next()})}
function chain(list,next){let i=0;const go=()=>i<list.length?cut(list[i][0],list[i++][1],go):next();go()}
function rival(){const s=st;talk(STORY.rival[s],"p_shiro",()=>encounter({t:"R",foe:STAGES[s].foes[3],lv:s?2:1}))}
function bossEnd(s,first){
  if(!first)return s===4?ending():world();
  bgm("end");const L=[STORY.end[s]];if(s===3)L.push(STORY.past);chain(L,s===4?ending:world)}
function ending(){bgm("end");S.fin=1;save();cut(STORY.fin[0],STORY.fin[1],credits)}
function credits(){scene="end";bar("おめでとう！");
  view.innerHTML=`<div id="cut"><img src="assets/px/bg/op1.webp" alt=""></div><div class="center fin"><h1>おしまい</h1><div class="row">${[me(),...S.friends.filter(f=>f!==me()&&!PARTNERS.includes(f)&&!/2$/.test(f)).slice(-7)].map(m=>img(m,"bob",'width="96" height="96"')).join("")}</div><button class="main" id="ok">ちずへ もどる ▶</button></div>`;
  $("#ok").onclick=world}
/* おみせ */
function shop(say1=T.shop){
  const it=[["berry","きのみ",5,"ハートを 1つ かいふく"],["lens","むしめがね",6,"こたえを 2つに しぼる"],["bell","まもりの すず",8,"こうげきを 1かい ふせぐ"]];
  busy=true;const d=$("#ask"),box=$("#abtns");$("#atext").innerHTML=`<img class="face" src="${src("p_man")}" alt=""><span>${say1}<br><b class="coin">${img("it_coin")} ${S.coin||0} コイン</b></span>`;say(say1);box.innerHTML="";
  it.forEach(([k,n,c,t])=>{const b=document.createElement("button");b.className="item";b.innerHTML=`${img("it_"+k)}<span><b>${n}</b><small>${t}</small></span><em>${c} コイン<small>もっている: ${S[k]||0}</small></em>`;b.onclick=()=>{if((S.coin||0)<c){sfx("bad");return shop(T.poor)}S.coin-=c;S[k]=(S[k]||0)+1;save();sfx("chest");shop(T.buy)};box.append(b)});
  const x=document.createElement("button");x.className="main";x.textContent="やめる";x.onclick=()=>{d.classList.remove("on");busy=false;say("");beep()};box.append(x);d.classList.add("on")}
