/* 合格作戦カード（科目別入力）
   - 既存の距離メーター（簡易得点率方式）には触れず、追加モジュールとして動作する。
   - 入力値は端末内でのみ計算する。保存・送信・計測イベント送信は行わない。
   - 配点データは sakusen-data.js（2027年度一般選抜募集要項 別表1・注意事項にもとづく）。
   - 表示切替は window.SAKUSEN_CONFIG（step3: 記述模試の表示、bonus: 追加案内の表示）で制御する。
     初期値は step3 表示・追加案内は非表示。追加案内の文章はこのファイルには含まれず、
     window.SAKUSEN_BONUS_CONTENT が設定された場合だけ表示する。 */
(function(){
'use strict';
var DATA = window.SAKUSEN_DATA || [];
var root = document.getElementById('sakusen-card');
if(!root || !DATA.length) return;
var CONFIG = { step3: true, bonus: false };
try{
  var c = window.SAKUSEN_CONFIG;
  if(c){ if(typeof c.step3==='boolean') CONFIG.step3=c.step3; if(typeof c.bonus==='boolean') CONFIG.bonus=c.bonus; }
  // 設定の上書き（通常は設定しない。追加案内の分岐などを切り替えるために使う）
  var oc = window.SAKUSEN_CONFIG_OVERRIDE;
  if(oc){ if(typeof oc.step3==='boolean') CONFIG.step3=oc.step3; if(typeof oc.bonus==='boolean') CONFIG.bonus=oc.bonus; }
}catch(e){}
/* 追加案内の文章はこのファイルには含まれない。未設定の場合は案内を表示しない */
var BONUS = null;
try{ if(window.SAKUSEN_BONUS_CONTENT) BONUS = window.SAKUSEN_BONUS_CONTENT; }catch(e){}
var $ = function(id){ return document.getElementById(id); };
function el(tag, cls, text){ var e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e; }
function fmt(n){ return Number(n.toFixed(2)).toLocaleString('ja-JP',{maximumFractionDigits:2}); }
function nowrapSpan(text){ var s=document.createElement('span'); s.style.whiteSpace='nowrap'; s.textContent=text; return s; }
function round2(n){ var r = Math.round(n*100)/100; return r===0 ? 0 : r; }

/* ---------- 純粋計算（テスト対象） ---------- */
function adoptNote4(raw){
  // 注4（現代システム科学域・後期）: 地歴・公民と理科（基礎を付していない科目）から2科目を採用する
  var adopted = [];
  if(raw.kiso){
    // 理科の第1解答科目が基礎科目（指定科目でない）場合は、地歴・公民を2科目採用する
    if(raw.s1!==null) adopted.push({label:'地歴・公民 第1解答科目', v:raw.s1});
    if(raw.s2!==null) adopted.push({label:'地歴・公民 第2解答科目', v:raw.s2});
    return adopted;
  }
  var s1=raw.s1, s2=raw.s2, r1=raw.r1, r2=raw.r2;
  if(s1===null && r1===null){
    var rest=[['地歴・公民 第2解答科目',s2],['理科 第2解答科目',r2]].filter(function(x){ return x[1]!==null; });
    rest.sort(function(a,b){ return b[1]-a[1]; });
    rest.slice(0,2).forEach(function(x){ adopted.push({label:x[0], v:x[1]}); });
    return adopted;
  }
  var firstSide;
  if(s1!==null && r1!==null){
    if(s1>r1) firstSide='S';
    else if(r1>s1) firstSide='R';
    else { var s2v=(s2===null?-1:s2), r2v=(r2===null?-1:r2); firstSide = s2v>=r2v ? 'S' : 'R'; }
  } else firstSide = s1!==null ? 'S' : 'R';
  adopted.push({label:(firstSide==='S'?'地歴・公民':'理科')+' 第1解答科目', v: firstSide==='S'? s1 : r1});
  var cand=[];
  if(firstSide==='S'){
    if(s2!==null) cand.push({label:'地歴・公民 第2解答科目', v:s2});
    if(r1!==null) cand.push({label:'理科 第1解答科目', v:r1});
  } else {
    if(r2!==null) cand.push({label:'理科 第2解答科目', v:r2});
    if(s1!==null) cand.push({label:'地歴・公民 第1解答科目', v:s1});
  }
  if(cand.length){ cand.sort(function(a,b){ return b.v-a.v; }); adopted.push(cand[0]); }
  return adopted;
}
function convertScore(subject, raw){
  // raw: 数値 or null（未受験）。eigo は {type:'en',r,l,exempt} または {type:'other',w}、
  // shakaiRika は {s1,s2,r1,r2,kiso} を受け取る
  if(subject.key==='eigo'){
    if(raw===null) return null;
    if(raw.type==='other'){
      if(raw.w===null) return null;
      return { score: raw.w/200*subject.weight, eligible: subject.weight, complete: true };
    }
    if(raw.exempt){
      if(raw.r===null) return null;
      return { score: (raw.r*2)/200*subject.weight, eligible: subject.weight, complete: true };
    }
    if(raw.r===null && raw.l===null) return null;
    var score=0, eligible=0;
    if(raw.r!==null){ score += raw.r*1.5/200*subject.weight; eligible += subject.weight*0.75; }
    if(raw.l!==null){ score += raw.l*0.5/200*subject.weight; eligible += subject.weight*0.25; }
    return { score: score, eligible: eligible, complete: raw.r!==null && raw.l!==null };
  }
  if(subject.key==='shakaiRika'){
    if(raw===null) return null;
    var adopted = adoptNote4(raw);
    if(!adopted.length) return null;
    var sum = adopted.reduce(function(a,x){ return a+x.v; }, 0);
    return {
      score: sum/200*subject.weight,
      eligible: subject.weight*adopted.length/2,
      complete: adopted.length===2,
      detail: '採用した科目：'+adopted.map(function(x){ return x.label+' '+x.v+'点'; }).join('、')
    };
  }
  if(raw===null) return null;
  return { score: raw/subject.rawMax*subject.weight, eligible: subject.weight, complete: true };
}
function calcCT(division, raws){
  var total=0, eligible=0, missing=[], parts=[];
  division.ct.forEach(function(s){
    var v = convertScore(s, raws[s.key]);
    if(v===null){ missing.push(s.label); parts.push({label:s.label, score:null, weight:s.weight}); }
    else {
      total+=v.score; eligible+=v.eligible;
      if(!v.complete) missing.push(s.label+'（一部未入力）');
      parts.push({label:s.label, score:v.score, weight:s.weight, detail:v.detail||null});
    }
  });
  return { total: total, eligible: eligible, missing: missing, parts: parts, complete: missing.length===0 };
}
function scenario(total, second, division){
  if(division.min2026===null || division.min2026===undefined) return null;
  var sum = total + second;
  return {
    sum: sum,
    delta: round2(sum - division.min2026),
    avgDelta: (division.avg2026===null || division.avg2026===undefined) ? null : round2(sum - division.avg2026)
  };
}
function ctOnlyDiff(total, division){
  if(division.min2026===null || division.min2026===undefined) return null;
  return round2(total - division.min2026);
}
function targetFromSD(raw, max, mean, sd, targetDev, inputDev){
  function valid(n,min,maxv){ return n!==null && isFinite(n) && n>=min && n<=maxv; }
  if(!valid(raw,0,max) || !valid(mean,0,max) || !(sd>0) || !valid(targetDev,-100,200)) return {error:'得点・満点・全国平均・標準偏差・目標偏差値を確認してください。'};
  var calcDev = 50 + (raw-mean)*10/sd;
  if(inputDev!==null && inputDev!==undefined && Math.abs(calcDev-inputDev)>0.3){
    return {error:'得点から算出した偏差値（'+fmt(calcDev)+'）と入力した偏差値が一致しません。同回の全国平均・標準偏差・科目・型を確認してください。'};
  }
  var threshold = mean + (targetDev-50)*sd/10;
  var needed = Math.max(0, Math.ceil(threshold-1e-9));
  return { needed: needed, gap: Math.max(0, needed-raw), possible: needed<=max, calcDev: calcDev, threshold: threshold };
}
var KAWAI_FIXTURES = {
  en:{label:'英語', raw:84, dev:52.7, target:57.5, goal:103, goalDev:57.7},
  ma:{label:'数学Ⅱ型', raw:83, dev:52.5, target:57.5, goal:107, goalDev:57.5},
  ja:{label:'国語（現・古・漢型）', raw:79, dev:52.6, target:57.5, goal:91, goalDev:57.9}
};
window.SakusenCore = { convertScore: convertScore, calcCT: calcCT, scenario: scenario, ctOnlyDiff: ctOnlyDiff, targetFromSD: targetFromSD, KAWAI_FIXTURES: KAWAI_FIXTURES, adoptNote4: adoptNote4 };

/* ---------- 画面構築 ---------- */
var state = { division:null, ct:null, isSample:false, sampleEdited:false, sampleFields:{} };

// 先に数値で得られる価値を示す。過年度の固定した架空例、本人の結果とは混ぜない。
var intro = el('div','sk-example');
intro.appendChild(el('p','sk-example-label','一例｜経済学部・前期（架空例）'));
intro.appendChild(el('p',null,'英語リーディングが70点から80点になると、二次で必要な点数は…'));
var flow=el('p','sk-number-flow');
flow.appendChild(el('span',null,'303点'));
flow.appendChild(el('span',null,'→'));
flow.appendChild(el('strong',null,'295.5点'));
intro.appendChild(flow);
intro.appendChild(el('p','sk-muted','二次450点満点。2027年度配点・2026年度の参考最低点で、他の得点が同じと仮定した例です。'));
var sampleBtn = el('button','sk-btn sk-secondary','架空例で結果を見てみる'); sampleBtn.type='button'; intro.appendChild(sampleBtn);
root.appendChild(intro);

var sec1 = el('div','sk-box sk-step-panel'); sec1.id='sakusen-input';
sec1.appendChild(el('span','sk-eyebrow','STEP 1｜科目別得点'));
sec1.appendChild(el('h3','sk-h','志望先と得点を入力'));
sec1.appendChild(el('p','sk-muted','受験済みの科目だけでOK。未受験は空欄、0点は0と入力してください。'));
var ownBtn = el('button','sk-btn sk-secondary','自分の得点を入力する（架空例を消す）'); ownBtn.type='button'; ownBtn.hidden=true; sec1.appendChild(ownBtn);
var yearRow = el('label','sk-label'); yearRow.appendChild(el('span',null,'受験予定年度'));
var yearSel = el('select','sk-input'); ['2028','2027'].forEach(function(y){ var o=el('option',null,y+'年度志望'); o.value=y; yearSel.appendChild(o); });
yearRow.appendChild(yearSel); sec1.appendChild(yearRow);
sec1.appendChild(el('p','sk-muted','2027年1月の本番自己採点は「2027年度志望」、次年度の受験に向けた模試は「2028年度志望」を選んでください。'));
var facRow = el('label','sk-label'); facRow.appendChild(el('span',null,'志望学部・学科・型（2027年度配点参考）'));
var facSel = el('select','sk-input');
var groups=[]; DATA.forEach(function(d){ if(groups.indexOf(d.group)<0) groups.push(d.group); });
groups.forEach(function(g){
  var og=el('optgroup'); og.label=g;
  DATA.forEach(function(d,i){ if(d.group===g){ var o=el('option',null,d.label+'（'+d.term+'）'); o.value=i; og.appendChild(o); } });
  facSel.appendChild(og);
});
facRow.appendChild(facSel); sec1.appendChild(facRow);
var provRow = el('label','sk-label'); provRow.appendChild(el('span',null,'得点の種類（模試・本番自己採点）'));
var provSel = el('select','sk-input');
['河合塾 共通テスト模試','駿台 共通テスト模試','東進 共通テスト体験受験','共通テスト本番・自己採点','その他の本番形式模試'].forEach(function(p){ provSel.appendChild(el('option',null,p)); });
provRow.appendChild(provSel); sec1.appendChild(provRow);
var scoreBox = el('div'); sec1.appendChild(scoreBox);
var inputDetail=el('details','sk-optional');
inputDetail.appendChild(el('summary',null,'選んだ学部の配点を確認する'));
var noteP = el('p','sk-muted'); inputDetail.appendChild(noteP); sec1.appendChild(inputDetail);
var calcBtn = el('button','sk-btn sk-primary','入力した得点で現在地を見る'); calcBtn.type='button'; sec1.appendChild(calcBtn);
var errP = el('p','sk-notice'); errP.setAttribute('role','status'); sec1.appendChild(errP);
root.appendChild(sec1);

var sec2 = el('div','sk-box sk-step-panel'); sec2.id='sakusen-result'; sec2.hidden = true;
sec2.appendChild(el('span','sk-eyebrow','STEP 2｜現在地'));
sec2.appendChild(el('h3','sk-h','合格までの現在地'));
var metaP = el('p','sk-muted'); sec2.appendChild(metaP);
var resBox = el('div','sk-result'); var resLabel=el('span',null,''); var resBig=el('p','sk-big'); var resSub=el('p','sk-muted');
resBox.appendChild(resLabel); resBox.appendChild(resBig); resBox.appendChild(resSub); sec2.appendChild(resBox);
/* 「今日の一歩」はリンク風の折りたたみにする（初期は閉じる。開いた人だけ従来の助言を読む） */
var nextAction=el('details','sk-next-toggle');
var naSummary=el('summary',null,'今日の一歩を読む');
naSummary.style.cssText='color:#B00061;font-weight:700;text-decoration:underline;cursor:pointer;padding:8px 0;font-size:15px';
nextAction.appendChild(naSummary);
var naBody=el('div','sk-next-action'); naBody.style.margin='4px 0 10px';
nextAction.appendChild(naBody);
sec2.appendChild(nextAction);
var fullBox = el('div'); sec2.appendChild(fullBox);
var det = el('details','sk-optional'); var sum = el('summary',null,'詳しい配点・内訳と出典'); det.appendChild(sum);
var brk = el('div'); det.appendChild(brk);
var srcP = el('p','sk-muted','出典：2027年度一般選抜学生募集要項 別表1（印刷32〜43頁）・注意事項（印刷42〜43頁）、2026年度一般選抜得点実績。配点は2027年度の参考値で、2028年度の確定配点ではありません。参考ラインは2026年度の合格最低点で、合否の予測・保証ではありません。');
det.appendChild(srcP);
[['2027年度一般選抜学生募集要項（大学公式PDF）','https://www.omu.moe/news-files/2026-10-07-b4ebd48d/file-mwine78o.pdf'],['2026年度一般選抜得点実績（大学公式PDF）','https://www.omu.moe/news-files/2026-11-13-e6eb03fb/file-mweckkqm.pdf']].forEach(function(x){ var a=el('a','sk-link',x[0]); a.href=x[1]; a.target='_blank'; a.rel='noopener'; det.appendChild(el('br')); det.appendChild(a); });
var resultBack=el('button','sk-btn sk-secondary','入力を見直す'); resultBack.type='button'; sec2.appendChild(resultBack);
sec2.appendChild(det);
resultBack.addEventListener('click',function(){ if(sampleActive()) ownBtn.click(); else sec1.scrollIntoView({block:'start',behavior:'auto'}); });
root.appendChild(sec2);

var sec3 = null, wProv, wRound, wMethod, histBox, fixSel, fRaw, fMax, fGoal, fMean, fSd, fDev, fGoalDev, wExBtn, wCalcBtn, wErr, wRes, wGap, wCtx;
function numField(label, ph){ var l=el('label','sk-label'); l.appendChild(el('span',null,label)); var i=el('input','sk-input'); i.type='number'; i.placeholder=ph||''; i.min='0'; l.appendChild(i); return {wrap:l, input:i}; }
if(CONFIG.step3){
  sec3 = el('div','sk-box');
  sec3.appendChild(el('span','sk-eyebrow','STEP 3｜記述模試'));
  sec3.appendChild(el('h3','sk-h','記述模試であと何点？'));
  sec3.appendChild(el('p','sk-muted','共通テストと記述模試は、主催者が違っても別々に使えます。記述模試の偏差値は、その模試の尺度の中だけで扱い、大学の二次試験の得点に換算しません。公式のドッキング判定を名乗るものでもありません。'));
  var wProvRow = el('label','sk-label'); wProvRow.appendChild(el('span',null,'記述模試の主催者'));
  wProv = el('select','sk-input');
  [['kawai','河合塾'],['sundai','駿台'],['toshin','東進']].forEach(function(p){ var o=el('option',null,p[1]); o.value=p[0]; wProv.appendChild(o); });
  wProvRow.appendChild(wProv); sec3.appendChild(wProvRow);
  var wRoundRow = el('label','sk-label'); wRoundRow.appendChild(el('span',null,'回・科目・型（成績表のとおりに入力）'));
  wRound = el('input','sk-input'); wRound.placeholder='例：第1回・数学・Ⅱ型'; wRoundRow.appendChild(wRound); sec3.appendChild(wRoundRow);
  var wMethodRow = el('label','sk-label'); wMethodRow.appendChild(el('span',null,'目標の出し方'));
  wMethod = el('select','sk-input');
  [['manual','成績表の目標点を入力（3社共通の手入力）'],['sd','同じ回の全国平均・標準偏差から計算'],['deviation','偏差値の差だけを表示（点数に換算しない）'],['historical','河合塾の旧回の実表で確認（2024年度実施・参考例）']].forEach(function(p){ var o=el('option',null,p[1]); o.value=p[0]; wMethod.appendChild(o); });
  wMethodRow.appendChild(wMethod); sec3.appendChild(wMethodRow);
  histBox = el('div'); histBox.hidden=true;
  histBox.appendChild(el('p','sk-notice','2024年度実施 全統記述高2模試の旧回データです。今の模試には使えません。実在の公表表で確認した3例だけを固定表示します。'));
  fixSel = el('select','sk-input');
  [['en','英語 84点 → 目標偏差値57.5'],['ma','数学Ⅱ型 83点 → 目標偏差値57.5'],['ja','現・古・漢型 79点 → 目標偏差値57.5']].forEach(function(p){ var o=el('option',null,p[1]); o.value=p[0]; fixSel.appendChild(o); });
  histBox.appendChild(fixSel); sec3.appendChild(histBox);
  fRaw = numField('今回の得点','例：55'); fMax = numField('満点','例：200');
  fGoal = numField('成績表の目標点、または自分で決めた目標点','例：78');
  fMean = numField('同じ回の全国平均点','例：59.4'); fSd = numField('同じ回の全国標準偏差','例：36');
  fDev = numField('本人の偏差値（成績表）','例：48.8'); fGoalDev = numField('目標偏差値','例：55');
  [fRaw,fMax,fGoal,fMean,fSd,fDev,fGoalDev].forEach(function(f){ sec3.appendChild(f.wrap); });
  wExBtn = el('button','sk-btn sk-secondary','検証例を入れる'); wExBtn.type='button'; sec3.appendChild(wExBtn);
  wCalcBtn = el('button','sk-btn sk-primary','記述模試の目標を確認'); wCalcBtn.type='button'; sec3.appendChild(wCalcBtn);
  wErr = el('p','sk-notice'); wErr.setAttribute('role','status'); sec3.appendChild(wErr);
  wRes = el('div','sk-result'); wRes.hidden=true; wGap=el('p','sk-big'); wCtx=el('p'); wRes.appendChild(wGap); wRes.appendChild(wCtx); sec3.appendChild(wRes);
  var gyroNote = el('div','sk-muted');
  gyroNote.appendChild(el('p',null,'勉強時間の逆算について：河合塾 全統記述模試の対象科目の平均偏差値など、既存の逆算メーターの適用条件を満たす場合だけ、逆算メーターで必要勉強時間を試算できます。駿台・東進の偏差値を河合塾用の計算に代入しません。'));
  var gyroLink = el('a','sk-link','逆算メーターで勉強時間を試算する（条件を満たす場合）'); gyroLink.href='/gyakusan'; gyroNote.appendChild(gyroLink);
  sec3.appendChild(gyroNote);
  var writtenDetails=el('details','sk-optional');
  writtenDetails.appendChild(el('summary',null,'記述模試も受けた方：次の目標点・偏差値を見る'));
  writtenDetails.appendChild(sec3);
  root.appendChild(writtenDetails);
}

/* 追加案内の枠は、文章が設定された場合だけ作る。未設定では枠そのものが存在しない */
var benefit = null, bonusReason = null;
if(BONUS){
  benefit = el('div','sk-box sk-benefit'); benefit.hidden = true;
  benefit.appendChild(el('span','sk-eyebrow', BONUS.eyebrow));
  benefit.appendChild(el('h3','sk-h', BONUS.heading));
  (BONUS.paragraphs || []).forEach(function(t){ benefit.appendChild(el('p',null,t)); });
  if(BONUS.notice) benefit.appendChild(el('p','sk-notice', BONUS.notice));
  root.appendChild(benefit);
  bonusReason = el('div','sk-box sk-benefit-reason'); bonusReason.hidden = true;
  bonusReason.appendChild(el('p','sk-notice', BONUS.ineligibleReason));
  root.appendChild(bonusReason);
}

/* ---------- 入力欄の生成 ---------- */
function genericHint(s){
  if(s.hintOnly) return s.hint || '';
  var base = '';
  if(s.key==='shakai') base = '地歴・公民は1科目です。2科目受験した場合は、第1解答科目の得点を入力してください（注1）。';
  else if(s.key==='rika') base = '理科は「基礎2科目の合計（100点満点）」または「発展1科目」の得点を入力してください。対象科目を2科目受験した場合は第1解答科目の得点です（注1・注2）。';
  if(s.hint) return base ? base + ' ' + s.hint : s.hint;
  return base;
}
function addField(labelText, dataSk, max){
  var l = el('label','sk-label'); l.appendChild(el('span',null,labelText));
  var i = el('input','sk-input'); i.type='number'; i.min='0'; if(max!=null) i.max=String(max); i.placeholder='未受験は空欄'; i.dataset.sk=dataSk;
  l.appendChild(i); return l;
}
function buildScores(){
  scoreBox.textContent='';
  var d = DATA[Number(facSel.value)];
  state.division = d;
  d.ct.forEach(function(s){
    if(s.key==='eigo'){
      var wrap = el('div');
      var tr = el('label','sk-label'); tr.appendChild(el('span',null,'外国語の種類'));
      var tsel = el('select','sk-input'); tsel.dataset.sk='eigoType';
      [['en','英語'],['other','英語以外（独・仏・中・韓）']].forEach(function(p){ var o=el('option',null,p[1]); o.value=p[0]; tsel.appendChild(o); });
      tr.appendChild(tsel); wrap.appendChild(tr);
      var enBox = el('div');
      enBox.appendChild(addField('英語リーディング / 100','eigoR',100));
      enBox.appendChild(addField('英語リスニング / 100','eigoL',100));
      var ex = el('label','sk-check'); var cb=el('input'); cb.type='checkbox'; cb.dataset.sk='eigoEx'; ex.appendChild(cb); ex.appendChild(el('span',null,'リスニング免除（リーディングを200点に換算）')); enBox.appendChild(ex);
      wrap.appendChild(enBox);
      var otherBox = el('div'); otherBox.hidden = true;
      otherBox.appendChild(addField('外国語（筆記）/ 200','eigoW',200));
      wrap.appendChild(otherBox);
      wrap.appendChild(el('p','sk-muted','英語以外の外国語を選んだ場合は「英語以外」を選び、筆記の得点を入力してください。筆記200点を各学部・学科・型の配点に換算します（注3）。'));
      tsel.addEventListener('change', function(){
        enBox.hidden = tsel.value!=='en';
        otherBox.hidden = tsel.value==='en';
        /* 外国語の種類を替えたとき、架空の値が残っている英語の欄は、印だけでなく値も空欄にする。
           本人が入れた英語の点（印が付いていない欄）は消さない。
           これにより、英語に戻したときに架空の値を本人の入力として扱わない */
        ['eigoR','eigoL'].forEach(function(k){
          if(state.sampleFields[k]){
            var inp = scoreBox.querySelector('[data-sk="'+k+'"]');
            if(inp) inp.value = '';
            delete state.sampleFields[k];
          }
        });
        if(state.isSample) state.sampleEdited = true;
        invalidate();
      });
      scoreBox.appendChild(wrap);
    } else if(s.key==='shakaiRika'){
      var w2 = el('div');
      w2.appendChild(addField('地歴・公民 第1解答科目 / 100','srS1',100));
      w2.appendChild(addField('地歴・公民 第2解答科目 / 100','srS2',100));
      w2.appendChild(addField('理科 第1解答科目 / 100','srR1',100));
      w2.appendChild(addField('理科 第2解答科目 / 100','srR2',100));
      var kx = el('label','sk-check'); var kcb=el('input'); kcb.type='checkbox'; kcb.dataset.sk='srKiso'; kx.appendChild(kcb); kx.appendChild(el('span',null,'理科の第1解答科目は基礎科目（指定科目ではありません）')); w2.appendChild(kx);
      w2.appendChild(el('p','sk-muted','採用方法（注4）：地歴・公民と理科の第1解答科目のうち高得点の教科の第1解答科目と、残りの候補（その教科の第2解答科目・もう一方の教科の第1解答科目）のうち高得点のものを採用します。同点の場合は、第2解答科目が高得点の教科の第1解答科目を先に採用します。理科の第1解答科目が基礎科目の場合は、地歴・公民を2科目採用します。結果に、採用した科目と得点を表示します。'));
      scoreBox.appendChild(w2);
    } else {
      scoreBox.appendChild(addField(s.label+' / '+s.rawMax, s.key, s.rawMax));
      var hint = genericHint(s);
      if(hint) scoreBox.appendChild(el('p','sk-muted',hint));
    }
  });
  noteP.textContent = '配点（共通テスト）：'+d.ct.map(function(s){return s.label+' '+s.weight;}).join('・')+' ＝ '+d.ctTotal+'点／二次 '+d.nijiTotal+'点／合計 '+d.full+'点。未受験の科目は空欄のままにしてください（0点とは区別します）。'+(d.note||'');
  calcBtn.disabled = !!d.unconfirmed;
  invalidate();
}
function readRaw(key){
  var i = scoreBox.querySelector('[data-sk="'+key+'"]');
  if(!i) return null;
  var v = i.value.trim();
  return v===''? null : Number(v);
}
function collectRaws(){
  var raws={};
  state.division.ct.forEach(function(s){
    if(s.key==='eigo'){
      var t = scoreBox.querySelector('[data-sk="eigoType"]');
      if(t && t.value==='other'){ raws.eigo = { type:'other', w: readRaw('eigoW') }; }
      else {
        var ex = scoreBox.querySelector('[data-sk="eigoEx"]');
        raws.eigo = { type:'en', r: readRaw('eigoR'), l: readRaw('eigoL'), exempt: !!(ex && ex.checked) };
      }
    } else if(s.key==='shakaiRika'){
      var kb = scoreBox.querySelector('[data-sk="srKiso"]');
      raws.shakaiRika = { s1: readRaw('srS1'), s2: readRaw('srS2'), r1: readRaw('srR1'), r2: readRaw('srR2'), kiso: !!(kb && kb.checked) };
    } else {
      raws[s.key] = readRaw(s.key);
    }
  });
  return raws;
}
function validateRaws(raws){
  var d = state.division;
  function chk(v, max, label){
    if(v!==null && (!isFinite(v) || v<0 || v>max || !Number.isInteger(v))) throw new Error(label+'の得点は0〜'+max+'の整数で入力してください。');
  }
  for(var k in raws){
    var s = null; d.ct.forEach(function(x){ if(x.key===k) s=x; });
    if(!s) continue;
    if(k==='eigo'){
      var r=raws.eigo;
      if(r.type==='other') chk(r.w, 200, '外国語（筆記）');
      else { chk(r.r, 100, '英語リーディング'); chk(r.l, 100, '英語リスニング'); }
    } else if(k==='shakaiRika'){
      var q=raws.shakaiRika;
      chk(q.s1,100,'地歴・公民 第1解答科目'); chk(q.s2,100,'地歴・公民 第2解答科目'); chk(q.r1,100,'理科 第1解答科目'); chk(q.r2,100,'理科 第2解答科目');
      /* 注4：第1解答が空欄で第2解答だけが入力されている教科は、計算を止めて第1解答の入力を促す。
         理科の第1解答が基礎科目の場合は、地歴・公民を2科目採用するため理科は対象外にする */
      if(q.s1===null && q.s2!==null) throw new Error('地歴・公民：第1解答科目の得点も入力してください。');
      if(!q.kiso && q.r1===null && q.r2!==null) throw new Error('理科：第1解答科目の得点も入力してください。');
    } else {
      chk(raws[k], s.rawMax, s.label);
    }
  }
}
function invalidate(){ state.ct=null; sec2.hidden=true; if(benefit) benefit.hidden=true; if(bonusReason) bonusReason.hidden=true; try{ document.dispatchEvent(new CustomEvent('sakusen:invalidated')); }catch(e){} }
function scoreBoxHasInput(){
  var inputs = scoreBox.querySelectorAll('[data-sk]');
  for(var i=0;i<inputs.length;i++){ var it=inputs[i]; if(it.type==='checkbox'){ if(it.checked) return true; } else if(it.tagName==='SELECT'){ if(it.value && it.value!=='en') return true; } else if(it.value && it.value.trim()!=='') return true; }
  return false;
}
/* 架空例の値が1つでも残る間は「架空例」の表示を残す。全て自分の値に置き換えたら表示を外す */
function sampleActive(){ return state.isSample && Object.keys(state.sampleFields).length>0; }
scoreBox.addEventListener('input', function(e){
  var k = e.target && e.target.dataset ? e.target.dataset.sk : null;
  if(state.isSample && k && state.sampleFields[k]){ delete state.sampleFields[k]; state.sampleEdited = true; }
  invalidate();
});
scoreBox.addEventListener('change', function(e){
  var k = e.target && e.target.dataset ? e.target.dataset.sk : null;
  if(state.isSample && (k==='eigoEx' || k==='srKiso')) state.sampleEdited = true;
});
var prevFacValue = facSel.value;
facSel.addEventListener('change', function(){
  if(scoreBoxHasInput() && !window.confirm('志望先を変更すると、入力済みの得点は消えます。変更しますか？')){ facSel.value = prevFacValue; return; }
  state.isSample=false; state.sampleEdited=false; state.sampleFields={};
  buildScores(); prevFacValue = facSel.value; refreshOwnBtn();
});
/* 年度・模試の提供元の変更では入力済みの得点を消さない（結果の表示だけを消す） */
[yearSel, provSel].forEach(function(s){ s.addEventListener('change', function(){ invalidate(); }); });
function refreshOwnBtn(){ ownBtn.hidden = !state.isSample; }

sampleBtn.addEventListener('click', function(){
  // 本人の入力がある場合は、確認なしに上書きしない
  if(scoreBoxHasInput() && !window.confirm('入力済みの得点が、架空の入力例に置き換わります。よろしいですか？')) return;
  // 経済学部・前期の架空例（冒頭の見出し「303点→295.5点」と一致させるため、英語Rは80にする）
  var idx=-1; DATA.forEach(function(d,i){ if(d.id==='keizai-zenki') idx=i; });
  facSel.value = String(idx); buildScores(); prevFacValue = facSel.value;
  // 架空例：国語140、数学（IA60・IIBC50）、地歴・公民（65・55の2科目）、理科60、英語R80/L50、情報80（英語R70のとき必要二次303点、R80で295.5点）
  var vals = { kokugo:140, sugaku1:60, sugaku2:50, shakai1:65, shakai2:55, rika:60, eigoR:80, eigoL:50, joho:80 };
  Object.keys(vals).forEach(function(k){ setVal(k, vals[k]); });
  state.isSample=true; state.sampleEdited=false; state.sampleFields={};
  Object.keys(vals).forEach(function(k){ state.sampleFields[k]=true; });
  refreshOwnBtn();
  calcBtn.click();
});
ownBtn.addEventListener('click', function(){
  if(!window.confirm('架空例と入力中の内容をすべて消して、自分の入力を始めますか？')) return;
  buildScores();
  state.isSample=false; state.sampleEdited=false; state.sampleFields={};
  refreshOwnBtn();
  errP.textContent='自分の入力を始めてください。受験した科目の得点を入力してください（未受験の科目は空欄のままにしてください）。';
  sec1.scrollIntoView({block:'start',behavior:'auto'});
});
function setVal(key,v){ var i=scoreBox.querySelector('[data-sk="'+key+'"]'); if(i) i.value=v; }

calcBtn.addEventListener('click', function(){
  errP.textContent='';
  try{
    if(state.division && state.division.unconfirmed) throw new Error('この区分は現在計算できません。');
    var raws = collectRaws();
    validateRaws(raws);
    var ct = calcCT(state.division, raws);
    if(ct.eligible===0) throw new Error('受験した科目の得点を入力してください。');
    state.ct = ct;
    renderResult(ct);
    sec2.scrollIntoView({block:'start',behavior:'auto'});
  }catch(e){ state.ct=null; errP.textContent=e.message; }
});

function renderResult(ct){
  var d = state.division;
  var sampleNote = sampleActive() ? (state.sampleEdited ? '｜架空例（一部を変更）' : '｜架空例') : '';
  metaP.textContent = yearSel.value+'年度志望｜'+provSel.value+(provSel.value==='共通テスト本番・自己採点'?'（暫定値）':'')+'｜'+d.label+'（'+d.term+'）｜2027年度配点参考'+sampleNote;
  while(resBox.children.length>3) resBox.removeChild(resBox.lastChild);
  resLabel.textContent = ct.complete ? '共通テストの傾斜換算' : '入力済み科目の換算点';
  resBig.textContent = fmt(ct.total)+' / '+fmt(ct.eligible)+' 点';
  resSub.textContent = ct.complete ? '全科目を入力済み。' : '未入力：'+ct.missing.join('、')+'。総点と必要二次点は表示しません。';
  fullBox.textContent='';
  nextAction.open=false;
  naBody.textContent='';
  var actual=provSel.value==='共通テスト本番・自己採点';
  resultBack.textContent = sampleActive() ? '自分の点数で試す（架空例を消す）' : '入力を見直す';
  var naAdvice;
  if(!ct.complete){
    naAdvice=el('p',null,actual?'公式正答で採点した科目を確認し、残りの得点が分かったら追加入力。得点調整があれば公表値で再計算しましょう。':'受験した科目の誤答を1問選び、なぜ間違えたかを書いて翌日に解き直しましょう。次の模試で再び測れます。');
  } else {
    naAdvice=el('p',null,actual?'次に取り組む二次の科目を1つ決めましょう。自己採点は暫定値です。':'受験した科目の誤答を1問選び、翌日に解き直してみましょう。');
  }
  naBody.appendChild(naAdvice);
  if(ct.complete && d.min2026!==null && d.nijiTotal>0){
    var need = d.min2026 - ct.total;
    var h = el('div');
    // 最初の結果は「何点必要か」。共通テストの内訳・計算条件はそのすぐ下に残す。
    resLabel.textContent='二次試験で必要な点数（2026年度参考）';
    if(need<=0){ resBig.textContent='参考最低点に到達済み'; }
    else { resBig.textContent=fmt(need)+' / '+d.nijiTotal+'点'; resBig.appendChild(nowrapSpan('（約'+fmt(100*need/d.nijiTotal)+'%）')); }
    resSub.textContent='共通テスト傾斜換算 '+fmt(ct.total)+' / '+fmt(ct.eligible)+' 点｜2026年度参考最低点 '+fmt(d.min2026)+' / '+d.full+'点';
    if(need>d.nijiTotal) resBig.textContent=fmt(need)+'点必要（二次満点'+d.nijiTotal+'点）';
    // 二次70%の場合の参考ラインとの差も、最初の結果に大きな数字で出す
    var s70 = scenario(ct.total, d.nijiTotal*0.7, d);
    if(s70){
      var s70p = el('p','sk-num');
      if(s70.delta>0){ s70p.textContent='二次70%（'+fmt(d.nijiTotal*0.7)+'点）なら 参考ライン到達 '; s70p.appendChild(nowrapSpan('＋'+fmt(s70.delta)+'点')); }
      else if(s70.delta===0){ s70p.textContent='二次70%（'+fmt(d.nijiTotal*0.7)+'点）なら 参考ラインに到達（差 0点）'; }
      else { s70p.textContent='二次70%（'+fmt(d.nijiTotal*0.7)+'点）でも 参考ラインまで '; s70p.appendChild(nowrapSpan('あと'+fmt(-s70.delta)+'点')); }
      resBox.appendChild(s70p);
    }
    // 注意は隠さない（届かない試算・0以下の試算のときだけ、結果のすぐ下に出す。通常時の得点率は上の大きな数字に含めた）
    if(need>d.nijiTotal || need<=0){
      resBox.appendChild(el('p','sk-muted',
        need>d.nijiTotal ? 'この条件では二次試験で満点を取っても参考最低点に届かない試算です。合否を判断するものではありません。' :
        '二次試験の必要点は0以下の試算です。合格が確定するものではありません。得意科目を維持する計画を選びましょう。'));
    }
    // シナリオ（60%・70%の比較と任意の想定点）は「自分の想定点で試す」に集約し、初期は折りたたむ
    var scenDetails = el('details','sk-optional');
    scenDetails.appendChild(el('summary',null,'自分の想定点で試す（二次60%・70%・任意の点数）'));
    var scenBox = el('div');
    [60,70].forEach(function(pct){
      var b = el('button','sk-btn sk-secondary','二次'+pct+'%なら（'+fmt(d.nijiTotal*pct/100)+'点）'); b.type='button';
      b.addEventListener('click', function(){ showScenario(d.nijiTotal*pct/100, scenOut); });
      scenBox.appendChild(b);
    });
    var custom = numField('二次の想定点 / '+d.nijiTotal, '例：300'); scenBox.appendChild(custom.wrap);
    var sb = el('button','sk-btn sk-primary','参考ラインとの差を見る'); sb.type='button'; scenBox.appendChild(sb);
    var scenOut = el('div'); scenBox.appendChild(scenOut);
    // 想定点を変えたら、古い結果を隠す
    custom.input.addEventListener('input', function(){ scenOut.textContent=''; });
    sb.addEventListener('click', function(){
      var v = custom.input.value.trim()===''? null : Number(custom.input.value);
      if(v===null || !isFinite(v) || v<0 || v>d.nijiTotal){ scenOut.textContent='二次の想定点は0〜'+d.nijiTotal+'点で入力してください。'; return; }
      showScenario(v, scenOut);
    });
    scenDetails.appendChild(scenBox);
    h.appendChild(scenDetails);
    // +10点の換算増分
    var gains=el('details','sk-optional');
    gains.appendChild(el('summary',null,'詳しく：1科目が10点伸びた場合の換算差'));
    var ul = el('ul','sk-list');
    d.ct.forEach(function(s){
      if(s.key==='eigo'){
        /* 外国語は入力方式ごとに分けて、それぞれの換算で出す（注3）。
           リーディングは素点の1.5倍、リスニングは0.5倍を200点満点で換算する。
           免除時はリーディングを2倍にして200点満点で換算する。英語以外は筆記200点を換算する */
        ul.appendChild(el('li',null,'英語リーディング：素点+10で換算 +'+fmt(10*1.5/200*s.weight)+'点'));
        ul.appendChild(el('li',null,'英語リスニング：素点+10で換算 +'+fmt(10*0.5/200*s.weight)+'点'));
        ul.appendChild(el('li',null,'英語（リスニング免除）：リーディング素点+10で換算 +'+fmt(10*2/200*s.weight)+'点'));
        ul.appendChild(el('li',null,'外国語（英語以外・筆記）：素点+10で換算 +'+fmt(10/200*s.weight)+'点'));
      } else {
        var gain;
        if(s.key==='shakaiRika') gain = 10/200*s.weight;
        else gain = 10/s.rawMax*s.weight;
        ul.appendChild(el('li',null,s.label+'：素点+10で換算 +'+fmt(gain)+'点'));
      }
    });
    gains.appendChild(ul);
    gains.appendChild(el('p','sk-muted',actual?'本番の得点を伸ばせるという意味ではありません。模試の差を理解する参考です。':'得点が実際に伸びる予測ではありません。本人が条件を変えた場合の換算です。'));
    h.appendChild(gains);
    fullBox.appendChild(h);
  } else if(ct.complete && d.min2026!==null && d.nijiTotal===0){
    naAdvice.textContent=actual?'募集要項の選抜方法を確認し、書類など必要な準備を進めましょう。自己採点は暫定値です。':'次の模試で受験した科目の誤答を解き直し、同じ配点で測り直しましょう。';
    var diff = ctOnlyDiff(ct.total, d);
    var headText = d.ctOnly
      ? 'この選抜は共通テストのみです。'
      : 'この選抜は個別学力検査等を課さず、大学入学共通テストの成績に加えて調査書・自己推薦書・特別活動要覧等の書類を総合的に判断します。';
    fullBox.appendChild(el('p',null,headText+'2026年度の合格最低点は '+fmt(d.min2026)+' 点でした。'));
    if(diff===0){
      fullBox.appendChild(el('p',null,'換算点は参考ラインに到達しています。維持の目安：同じ条件でこの水準を次回も保つことが目安です。得意科目を維持する計画を選びましょう。'));
    } else {
      fullBox.appendChild(el('p',null,'換算点との差は '+(diff>0?'＋':'−')+fmt(Math.abs(diff))+' 点です（過年度参考・合否の保証ではありません）。'));
    }
  } else if(ct.complete && d.min2026===null){
    naAdvice.textContent='得点非公表の区分です。募集要項で選抜方法を確認し、配点の内訳を学習計画の参考にしましょう。';
    fullBox.appendChild(el('p','sk-muted','この区分は2026年度の合格者得点が非公表のため、必要二次点と参考ラインは表示しません。換算点と配点の内訳だけを確認できます。'));
  }
  brk.textContent='';
  ct.parts.forEach(function(p){
    brk.appendChild(el('p',null,p.label+'：'+(p.score===null?'未入力':fmt(p.score)+' / '+p.weight+'点')+(p.detail?'（'+p.detail+'）':'')));
  });
  d.niji.forEach(function(n){ brk.appendChild(el('p',null,'二次 '+n.label+'：'+n.points+'点')); });
  if(d.note) brk.appendChild(el('p','sk-muted',d.note));
  sec2.hidden=false;
  /* 追加案内：本人の入力で部分換算できれば対象（全科目未受験は除く）。
     架空例・架空値が混ざる間は対象外とし、その理由を表示する。到達・未到達で差別しない。
     文章はこのファイルには含まれず、CONFIG.bonus が有効な場合だけ表示する（初期値は false）。 */
  if(benefit){
    benefit.hidden = !(CONFIG.bonus && !sampleActive() && ct.eligible>0);
    bonusReason.hidden = !(CONFIG.bonus && sampleActive() && ct.eligible>0);
  }
  /* 図の表示への連携：計算結果の要約だけをイベントで渡す（入力値そのものは渡さない） */
  try{
    document.dispatchEvent(new CustomEvent('sakusen:rendered', { detail: {
      divisionId: d.id, label: d.label, term: d.term, group: d.group,
      complete: ct.complete, total: ct.total, eligible: ct.eligible, missing: ct.missing,
      min2026: d.min2026, avg2026: d.avg2026, nijiTotal: d.nijiTotal, ctTotal: d.ctTotal, full: d.full,
      isSample: sampleActive(), provider: provSel.value, year: yearSel.value
    }}));
  }catch(e){}
}
function showScenario(second, out){
  var d = state.division; var ct = state.ct;
  var s = scenario(ct.total, second, d);
  if(!s){ out.textContent=''; return; }
  out.textContent='';
  var box = el('div','sk-result');
  var avgText = '';
  if(s.avgDelta!==null){
    avgText = s.avgDelta<0
      ? '2026年度の合格者平均（'+fmt(d.avg2026)+'点）まであと '+fmt(-s.avgDelta)+' 点。平均は安全圏や保証ではありません。'
      : '2026年度の合格者平均（'+fmt(d.avg2026)+'点）も上回る試算です。';
  }
  if(s.delta>0){
    box.appendChild(el('p','sk-num','参考ライン到達 ＋'+fmt(s.delta)+'点'));
    box.appendChild(el('p',null,'合計 '+fmt(s.sum)+'点 ／ 2026年度参考最低点 '+fmt(d.min2026)+'点'));
    box.appendChild(el('p',null,avgText+'達成を認めたうえで、得意分野を維持しましょう。'));
    box.appendChild(el('p','sk-muted','仮に共通テスト換算が10点下振れした場合の参考差：'+(s.delta-10>=0?'＋':'')+fmt(s.delta-10)+'点（仮定）。合格保証ではありません。'));
  } else if(s.delta===0){
    box.appendChild(el('p','sk-num','参考ラインに到達（差 0点）'));
    box.appendChild(el('p',null,'合計 '+fmt(s.sum)+'点 ／ 2026年度参考最低点 '+fmt(d.min2026)+'点'));
    box.appendChild(el('p',null,'維持の目安：同じ条件でこの水準を保つことが目安です。得意科目を維持する計画を選びましょう。'+avgText));
  } else {
    box.appendChild(el('p','sk-num','参考ラインまで あと'+fmt(-s.delta)+'点'));
    box.appendChild(el('p',null,'合計 '+fmt(s.sum)+'点 ／ 2026年度参考最低点 '+fmt(d.min2026)+'点'));
    box.appendChild(el('p',null,'まず伸ばしたい科目を1つ選び、今週の一歩にしましょう。誤答1問を原因別に分け、翌日に解き直すのが一歩です。'));
    box.appendChild(el('p','sk-muted','今の点数による条件試算で、今後の合否を断定するものではありません。'));
  }
  out.appendChild(box);
}

/* ---------- 記述模試 ---------- */
function shapeWritten(){
  var m = wMethod.value, p = wProv.value;
  wMethod.querySelector('[value="historical"]').disabled = p!=='kawai';
  if(p!=='kawai' && m==='historical'){ wMethod.value='manual'; m='manual'; }
  histBox.hidden = m!=='historical';
  var manual = m==='manual', sd = m==='sd', dev = m==='deviation';
  fRaw.wrap.hidden = !(manual||sd);
  fMax.wrap.hidden = !(manual||sd);
  fGoal.wrap.hidden = !manual;
  fMean.wrap.hidden = !sd; fSd.wrap.hidden = !sd;
  fDev.wrap.hidden = !(sd||dev); fGoalDev.wrap.hidden = !(sd||dev);
  wRes.hidden = true; wErr.textContent='';
}
function clearWritten(){
  wRound.value='';
  [fRaw,fMax,fGoal,fMean,fSd,fDev,fGoalDev].forEach(function(f){ f.input.value=''; });
  wRes.hidden = true; wErr.textContent='';
}
if(CONFIG.step3){
  /* 主催者を変えたら、STEP3の入力と模試名を消す（共通テストの入力は保持する）。提供元別の尺度を混ぜない */
  wProv.addEventListener('change', function(){ clearWritten(); wMethod.value='manual'; shapeWritten(); });
  wMethod.addEventListener('change', shapeWritten);
  /* 入力・回・科目を変えたら、古い結果を消す */
  [wRound, fRaw.input, fMax.input, fGoal.input, fMean.input, fSd.input, fDev.input, fGoalDev.input].forEach(function(inp){
    inp.addEventListener('input', function(){ wRes.hidden = true; });
  });
  fixSel.addEventListener('change', function(){ wRes.hidden = true; });
}
function writtenHasInput(){
  if(wRound.value && wRound.value.trim()!=='') return true;
  return [fRaw,fMax,fGoal,fMean,fSd,fDev,fGoalDev].some(function(f){ return f.input.value && f.input.value.trim()!==''; });
}
function numOf(f){ var v=f.input.value.trim(); return v===''? null : Number(v); }
if(CONFIG.step3){
  wExBtn.addEventListener('click', function(){
    // 本人の入力がある場合は、確認なしに上書きしない
    if(writtenHasInput() && !window.confirm('入力済みの記述模試の内容が、検証例に置き換わります。よろしいですか？')) return;
    var p = wProv.value;
    if(p==='kawai'){ wMethod.value='historical'; fixSel.value='ma'; wRound.value='2024年度実施 全統記述高2（旧回）'; }
    if(p==='sundai'){ wMethod.value='sd'; wRound.value='第1回駿台全国模試（2022年5月・公式成績表の例）数学'; fRaw.input.value=55; fMax.input.value=200; fMean.input.value=59.4; fSd.input.value=36; fDev.input.value=48.8; fGoalDev.input.value=55; }
    if(p==='toshin'){ wMethod.value='manual'; wRound.value='架空例・記述模試 英語'; fRaw.input.value=84; fMax.input.value=200; fGoal.input.value=100; }
    shapeWritten();
  });
  wCalcBtn.addEventListener('click', function(){
    wErr.textContent=''; wRes.hidden=true;
    var m=wMethod.value, p=wProv.value;
    try{
      if(m==='historical'){
        if(p!=='kawai') throw new Error('旧回の実表は河合塾の例だけです。');
        var f = KAWAI_FIXTURES[fixSel.value];
        wGap.textContent = 'あと '+(f.goal-f.raw)+'点';
        wCtx.textContent = '旧回の実例：'+f.label+' '+f.raw+'点（偏差値'+f.dev+'）→ '+f.goal+'点（偏差値'+f.goalDev+'）で、本人が選んだ目標偏差値'+f.target+'以上に到達します。同じ模試・同じ回の中での目標で、大学の二次得点ではありません。今の模試には使えません。';
      } else {
        if(!wRound.value.trim()) throw new Error('模試の回・科目・型を入力してください。');
        var raw=numOf(fRaw), max=numOf(fMax);
        if(m==='manual'){
          var g=numOf(fGoal);
          if(raw===null||max===null||g===null||raw<0||raw>max||g<0||g>max||max<1) throw new Error('得点・満点・目標点を確認してください。');
          wGap.textContent = g>raw ? 'あと '+(g-raw)+'点' : g===raw ? '目標点に到達' : '目標点に到達 ＋'+(raw-g)+'点';
          wCtx.textContent = g===raw ? '本人が成績表から入力した目標点 '+g+' / '+max+' 点に到達しています。維持の目安：同じ模試の条件では、この得点を次回も保つことが目安です。誤答の解き直しを続けて水準を維持しましょう。同じ模試の中での目標で、大学の二次得点ではありません。' : '本人が成績表から入力した目標点 '+g+' / '+max+' 点。今の得点 '+raw+' 点。同じ模試の中での目標で、大学の二次得点ではありません。';
        } else if(m==='deviation'){
          var dv=numOf(fDev), gd=numOf(fGoalDev);
          if(dv===null||gd===null) throw new Error('現在と目標の偏差値を入力してください。');
          wGap.textContent = gd>dv ? '偏差値 あと '+fmt(gd-dv) : gd===dv ? '偏差値の目標に到達' : '偏差値の目標に到達 ＋'+fmt(dv-gd);
          wCtx.textContent = gd===dv ? '目標偏差値に到達しています。維持の目安：次回も同じ水準を保つことが目安です。対応表や平均・標準偏差がないため、点数には換算しません。偏差値は同じ模試・同じ回の尺度の中だけの差です。' : '対応表や平均・標準偏差がないため、点数には換算しません。偏差値は同じ模試・同じ回の尺度の中だけの差です。';
        } else if(m==='sd'){
          var res = targetFromSD(raw, max, numOf(fMean), numOf(fSd), numOf(fGoalDev), numOf(fDev));
          if(res.error) throw new Error(res.error);
          if(!res.possible){ wGap.textContent='この模試の満点では換算不可'; wCtx.textContent='目標偏差値・母集団・科目を確認してください。志望校を諦める判定ではありません。'; }
          else { wGap.textContent = res.gap>0 ? 'あと 約'+res.gap+'点' : '目標点に到達'; wCtx.textContent='同じ模試での目標素点は約'+res.needed+'点です（全国平均・標準偏差の公表値の丸めを含む概算）。'+(res.gap===0?'目標に到達しています。維持の目安として、同じ条件ではこの水準を次回も保ちましょう。':'')+'大学の二次得点の想定にはしません。'; }
        }
      }
      wRes.hidden=false;
    }catch(e){ wErr.textContent=e.message; }
  });
}

buildScores();
if(CONFIG.step3) shapeWritten();
})();

