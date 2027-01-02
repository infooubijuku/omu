/* 合格作戦カード 3層UX
   - 第1層：最初の画面は見出しと2入口だけ。入力欄は本人が選んだ後に提示する。
   - 第2層：必要二次点と想定との差を動く図で表示し、必要時だけ今の自学時間を入れて週単位の差を算出する。
     時間計算は逆算メーターの計算をそのまま使い、計算式は変更しない。
     逆算モデルの科目数と、その志望先の実際の筆記科目数が一致する区分だけで算出し、
     一致しない区分は理由を表示してこの画面では算出しない。
   - 第3層：AI作戦カード／ガイドのコピー。コピーは利用者本人の操作だけで、自動送信はしない。
     登録・保存・送信は一切行わない。
   - 入力欄の上部に進捗（入力済み／全必要項目と、残りの項目数・時間の目安）を表示する。
     必要項目の数え方は、カード本体の換算条件に合わせる（未受験の空欄は未入力、0点は入力済み）。
   - 結果では静的な70%表示を動く図へ一本化し、図の直後にAIと「今日の一歩」を置く。
     任意の試算（シナリオ・換算差）は、配点・内訳・出典と同じ詳細領域へ寄せる。
   - 入力値は端末内でのみ計算し、URL・GA4・保存へ送らない。 */
(function(){
'use strict';
var root = document.getElementById('sakusen-card');
if(!root || !window.SAKUSEN_DATA) return;
var DATA = window.SAKUSEN_DATA;
function el(tag, cls, text){ var e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e; }
function fmt(n){ return Number(n.toFixed(2)).toLocaleString('ja-JP',{maximumFractionDigits:2}); }
function r1(n){ return Math.round(n*10)/10; }
function f1(n){ return Number(r1(n).toFixed(1)).toString(); }
function rangeTxt(a,b){ return r1(a)===r1(b) ? f1(a) : f1(a)+'〜'+f1(b); }
function findBtn(text){
  var bs = root.querySelectorAll('button');
  for(var i=0;i<bs.length;i++){ if(bs[i].textContent.indexOf(text)===0) return bs[i]; }
  return null;
}

/* --- 逆算メーターの純粋計算（gyakusan.htmlと同じ計算式） --- */
var TRACKS = {
  bun:       { label: '文学部', border: 60.0, subjects: 2, refMin: 2000, refMax: 3000 },
  ho:        { label: '法学部', border: 57.5, subjects: 2, refMin: 2000, refMax: 3000 },
  sho:       { label: '商・経済学部', border: 60.0, subjects: 2, refMin: 2000, refMax: 3500 },
  gensysbun: { label: '現代システム科学域（文系型）', border: 60.0, subjects: 2, refMin: 2000, refMax: 3500 },
  gensysri:  { label: '現代システム科学域（理系型）', border: 57.5, subjects: 3, refMin: 2000, refMax: 3500 },
  'ri-suugaku':        { label: '理学部 数学科', border: 57.5, subjects: 3, refMin: 2500, refMax: 3500 },
  'ri-butsuri':        { label: '理学部 物理学科', border: 57.5, subjects: 3, refMin: 2500, refMax: 3500 },
  'ri-kagaku':         { label: '理学部 化学科', border: 52.5, subjects: 3, refMin: 2500, refMax: 3500 },
  'ri-seibutsu':       { label: '理学部 生物学科', border: 52.5, subjects: 3, refMin: 2500, refMax: 3500 },
  'ri-chikyu':         { label: '理学部 地球学科', border: 55.0, subjects: 3, refMin: 2500, refMax: 3500 },
  'ri-seibutsukagaku': { label: '理学部 生物化学科', border: 57.5, subjects: 3, refMin: 2500, refMax: 3500 },
  kogaku:    { label: '工学部', border: 57.5, subjects: 3, refMin: 2500, refMax: 4000 },
  nogaku:    { label: '農学部', border: 57.5, subjects: 3, refMin: 2000, refMax: 3500 },
  kango:     { label: '看護学部', border: 55.0, subjects: 2, refMin: 1800, refMax: 3000 },
  juui:      { label: '獣医学科', border: 62.5, subjects: 3, refMin: 4000, refMax: 6000 },
  igaku:     { label: '医学部医学科', border: 67.5, subjects: 4, refMin: 5000, refMax: 7000 }
};
var BASE_WEIGHT = { 1: 20, 2: 35, 3: 45 };
var SCHOOL_COEF = { shinko: 0.7, koritsu: 0.4 };
var MARGIN = 2.5;                        /* 目標上乗せ幅（暫定値として一律+2.5） */
var SETTLE = { 1: 1.5, 2: 2.0, 3: 2.0 }; /* 定着分（高3は合計3.0の内訳として2.0） */
var EXAM_ADD = 1.0;                      /* 実戦分（高3のみ。合計3.0の内訳として1.0） */
var FLOOR_RATE = { 1: 1.5, 2: 2.0, 3: 3.0 }; /* 土台の1日あたり（高3は合計3.0） */
var CAP_H = 12.0;                        /* 1日あたりの現実的な上限の目安 */
var WARN_H = 8.0;                        /* 注意文を出す1日あたりの目安 */
var EPS = 1e-9;                          /* 判定の許容幅（12時間・8時間の両方に適用） */

function schoolYearOf(d) { return (d.getMonth() >= 3) ? d.getFullYear() : d.getFullYear() - 1; }
function daysBetween(a, b) {
  var aa = new Date(a.getFullYear(), a.getMonth(), a.getDate());
  var bb = new Date(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((bb - aa) / 86400000);
}
function addMonths(d, m) {
  var day = d.getDate();
  var t = new Date(d.getFullYear(), d.getMonth() + m, 1);
  var last = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
  t.setDate(Math.min(day, last));
  return t;
}
/* 共通テスト初日（本試験の初日）。公式発表がある年度は発表どおりの日付を使う。
   2027年度（令和9年度）は1月16日、2028年度（令和10年度）は1月15日（大学入試センター）。
   未発表の年度は、実施要項の規則「1月13日以降の最初の土曜日」で仮計算し、
   estimated=true を返して、画面では「見込み」と示す。 */
var EXAM_FIRST_DAY = { 2027: 16, 2028: 15 }; /* 実施する暦年 → 初日の日（1月） */
function examDayInfo(examYear) {
  if (EXAM_FIRST_DAY[examYear]) return { date: new Date(examYear, 0, EXAM_FIRST_DAY[examYear]), estimated: false };
  var d = new Date(examYear, 0, 13);
  while (d.getDay() !== 6) d.setDate(d.getDate() + 1); /* 1月13日以降の最初の土曜日 */
  return { date: d, estimated: true };
}
function examInfoFor(grade, today, yearShift) {
  var sy = schoolYearOf(today);
  var k3sy = sy + (3 - grade) + (yearShift || 0);
  return examDayInfo(k3sy + 1);
}
function examDateFor(grade, today) {
  return examInfoFor(grade, today, 0).date;
}
function studyDaysFor(days, rest, reserve) {
  var weekly = Math.floor(days * rest / 7);
  var rest2 = Math.round((days - weekly) * reserve / 100);
  var sd = days - weekly - rest2;
  return sd < 1 ? 1 : sd;
}
/* 偏差値の帯ごとに1ポイントの重みを変える（上位ほど1ポイントが重い）。
   [その帯の上限, 重み]：50まで等倍、50〜55は1.2倍、55〜60は1.5倍、
   60〜62.5は1.8倍、62.5〜65は2.1倍、65〜67.5は2.5倍、67.5以上は3倍。 */
var GAP_BANDS = [ [50, 1.0], [55, 1.2], [60, 1.5], [62.5, 1.8], [65, 2.1], [67.5, 2.5], [Infinity, 3.0] ];
function weightedGap(dev, border) {
  var eff = 0, lo = dev;
  for (var i = 0; i < GAP_BANDS.length && lo < border; i++) {
    var hi = Math.min(border, GAP_BANDS[i][0]);
    if (hi > lo) { eff += (hi - lo) * GAP_BANDS[i][1]; lo = hi; }
  }
  return eff;
}
/* weightedGap の逆算：今の偏差値 dev から、重み付きで eff ポイント進んだ到達点 */
function invertWeighted(dev, eff) {
  var x = dev, rest = eff;
  for (var i = 0; i < GAP_BANDS.length; i++) {
    if (rest <= 0) break;
    var top = GAP_BANDS[i][0];
    if (x >= top) continue;
    var cap = (top - x) * GAP_BANDS[i][1];
    if (rest <= cap) { x += rest / GAP_BANDS[i][1]; rest = 0; }
    else { rest -= cap; x = top; }
  }
  return x;
}
function policyFor(low, high) {
  if (low > CAP_H + EPS) return 'hard';
  if (high > CAP_H + EPS) return 'lowonly';
  if (high > WARN_H + EPS) return 'warn';
  return 'normal';
}
function round1(x) { return Math.round(x * 10) / 10; }

/* start から exam までを4月1日で区切り、各区間の学年・実効ウェイト・配分率を返す */
function buildSegments(start, exam, grade, today) {
  var syToday = schoolYearOf(today);
  var bounds = [new Date(start.getFullYear(), start.getMonth(), start.getDate())];
  var y = start.getFullYear();
  while (true) {
    var apr = new Date(y, 3, 1);
    if (apr > start && apr < exam) bounds.push(apr);
    if (apr >= exam) break;
    y++;
  }
  bounds.push(new Date(exam.getFullYear(), exam.getMonth(), exam.getDate()));
  var segs = [];
  for (var i = 0; i < bounds.length - 1; i++) {
    var s = bounds[i], e = bounds[i + 1];
    var days = daysBetween(s, e);
    if (days <= 0) continue;
    var g = grade + (schoolYearOf(s) - syToday);
    if (g < 1) g = 1; if (g > 3) g = 3;
    var w = BASE_WEIGHT[g];
    if (i === 0) {
      var syStart = new Date(schoolYearOf(s), 3, 1);
      var syEnd = new Date(schoolYearOf(s) + 1, 3, 1);
      var yearDays = daysBetween(syStart, syEnd);
      w = w * days / yearDays;
    }
    segs.push({ from: s, to: e, days: days, grade: g, weight: w });
  }
  var sum = 0, j;
  for (j = 0; j < segs.length; j++) sum += segs[j].weight;
  for (j = 0; j < segs.length; j++) segs[j].share = sum > 0 ? segs[j].weight / sum : 0;
  return segs;
}

function computeCore(input, today) {
  var track = TRACKS[input.track];
  var border = track.border;
  var target = border + MARGIN;
  var examInfo = examInfoFor(input.grade, today, input.examYearShift || 0);
  var exam = examInfo.date;
  var coefLo = 30 * track.subjects, coefHi = 50 * track.subjects;
  if (track.subjects === 4) { coefLo = 150; coefHi = 250; }
  var effGap = input.dev < target ? weightedGap(input.dev, target) : 0;
  var aTotLo = effGap * coefLo, aTotHi = effGap * coefHi;

  function runFrom(start) {
    var segs = buildSegments(start, exam, input.grade, today);
    var remaining = daysBetween(start, exam);
    var weeks = round1(remaining * 35 / 365);
    function creditFor(total) {
      if (!input.schoolType || input.schoolType === 'none') return 0;
      var c = input.schoolHours * weeks * SCHOOL_COEF[input.schoolType];
      if (c > total * 0.7) c = total * 0.7;
      return Math.round(c);
    }
    var creditLo = creditFor(aTotLo), creditHi = creditFor(aTotHi);
    var aSelfLo = aTotLo - creditLo, aSelfHi = aTotHi - creditHi;
    /* 計画上の区間開始点（到達点の引き継ぎの比較用） */
    var devStartsPlan = [], cumShare = 0;
    segs.forEach(function (sg) {
      devStartsPlan.push(effGap > 0 ? invertWeighted(input.dev, effGap * cumShare) : input.dev);
      cumShare += sg.share;
    });
    var out = [], totLo = 0, totHi = 0, floorTot = 0, settleTot = 0, examTot = 0;
    var startLo = input.dev, startHi = input.dev;
    var prevHard = false, startLoCapped = false;
    segs.forEach(function (sg, idx) {
      var sd = studyDaysFor(sg.days, input.rest, input.reserve);
      var settle = SETTLE[sg.grade] * sd;
      var examAdd = sg.grade === 3 ? EXAM_ADD * sd : 0;
      var floor = settle + examAdd;
      floorTot += floor; settleTot += settle; examTot += examAdd;
      var aLo = aSelfLo * sg.share, aHi = aSelfHi * sg.share;
      var eLo = Math.max(aLo, floor), eHi = Math.max(aHi, floor);
      totLo += eLo; totHi += eHi;
      var pol = policyFor(eLo / sd, eHi / sd);
      var entryLo = startLo, entryHi = startHi;
      var segReach = null, capApplied = false;
      if (pol === 'hard' && segs.length > 1) {
        var avail = CAP_H * sd;
        var rLo = invertWeighted(startLo, avail / coefHi);
        var rHi = invertWeighted(startHi, avail / coefLo);
        var basis = idx === 0 ? 'first' : (prevHard ? 'chained' : (startLoCapped ? 'capped' : 'planned'));
        segReach = { cap: CAP_H, avail: avail, studyDays: sd,
                     devStartLo: startLo, devStartHi: startHi,
                     devStartPlan: devStartsPlan[idx], devLo: rLo, devHi: rHi, basis: basis };
        startLo = rLo; startHi = rHi; startLoCapped = false;
      } else {
        var alloc = effGap * sg.share;
        var avail2 = CAP_H * sd;
        var progLoCap = coefHi > 0 ? (avail2 + creditHi * sg.share) / coefHi : alloc;
        var progLo = Math.min(alloc, progLoCap);
        if (pol === 'lowonly' && progLo < alloc - 1e-12) capApplied = true;
        startLo = invertWeighted(startLo, progLo);
        startHi = invertWeighted(startHi, alloc);
        if (capApplied) startLoCapped = true;
      }
      if (pol === 'hard') prevHard = true;
      out.push({ from: sg.from, to: sg.to, days: sg.days, grade: sg.grade,
                 studyDays: sd, share: sg.share,
                 allocLo: aLo, allocHi: aHi, settle: settle, examAdd: examAdd, floor: floor,
                 effLo: eLo, effHi: eHi, dailyLo: eLo / sd, dailyHi: eHi / sd,
                 policy: pol, segReach: segReach,
                 startLo: entryLo, startHi: entryHi, capApplied: capApplied,
                 devStartPlan: devStartsPlan[idx] });
    });
    return { segments: out, creditLo: creditLo, creditHi: creditHi,
             aSelfLo: aSelfLo, aSelfHi: aSelfHi, aTotLo: aTotLo, aTotHi: aTotHi,
             totalLo: totLo, totalHi: totHi, floorTotal: floorTot,
             settleTotal: settleTot, examTotal: examTot, weeks: weeks, remaining: remaining };
  }

  var main = runFrom(today);
  /* 単一区間（高3開始）で上限を超える場合の「届く目安」（設計 §3.4(a)） */
  var reach = null;
  if (main.segments.length === 1 && main.segments[0].policy === 'hard') {
    var sd0 = main.segments[0].studyDays, avail0 = CAP_H * sd0;
    reach = { cap: CAP_H, avail: avail0, studyDays: sd0,
              devLo: invertWeighted(input.dev, avail0 / coefHi),
              devHi: invertWeighted(input.dev, avail0 / coefLo) };
  }
  /* 共通テスト後の期間（高3のみ。合計には含めない別枠。設計 §3.5） */
  var postCt = null;
  if (input.grade === 3) {
    var pStart = new Date(exam.getFullYear(), exam.getMonth(), exam.getDate() + 2); /* 初日の2日後 */
    var zenki = new Date(exam.getFullYear(), 1, 25); /* 前期日程 2月25日 */
    var pDays = daysBetween(pStart, zenki);
    var pSd = studyDaysFor(pDays, input.rest, input.reserve);
    postCt = { start: pStart, end: new Date(exam.getFullYear(), 1, 24), zenki: zenki,
               days: pDays, studyDays: pSd, guideHours: FLOOR_RATE[3] * pSd };
  }
  var delays = [1, 3].map(function (m) {
    var start = addMonths(today, m);
    if (daysBetween(start, exam) <= 0) return null;
    var r = runFrom(start);
    var last = r.segments[r.segments.length - 1];
    return { months: m, start: start, finalDailyLo: last.dailyLo,
             finalDailyHi: last.dailyHi, policy: last.policy };
  }).filter(Boolean);
  var pos = input.dev < border ? 'below'
          : (input.dev === border ? 'atBorder'
          : (input.dev < target ? 'belowTarget' : 'atTarget'));
  var daysToExam = daysBetween(today, exam);
  return { track: track, exam: exam, examEstimated: examInfo.estimated,
           examState: daysToExam > 0 ? 'future' : (daysToExam === 0 ? 'day1' : (daysToExam === -1 ? 'day2' : 'passed')),
           border: border, target: target,
           gap: border - input.dev, gapTarget: target - input.dev,
           coefLo: coefLo, coefHi: coefHi, effGap: effGap,
           daysTotal: daysToExam,
           totalLo: main.totalLo, totalHi: main.totalHi,
           aTotLo: main.aTotLo, aTotHi: main.aTotHi,
           aSelfLo: main.aSelfLo, aSelfHi: main.aSelfHi,
           creditLo: main.creditLo, creditHi: main.creditHi,
           floorTotal: main.floorTotal, settleTotal: main.settleTotal, examTotal: main.examTotal,
           segments: main.segments, delays: delays, reach: reach, postCt: postCt, pos: pos };
}



/* ---------- 志望先 → 逆算トラック対応と、時間算出の可否 ---------- */
function trackFor(d){
  var g=d.group, label=d.label;
  if(g==='文学部') return 'bun';
  if(g==='法学部') return 'ho';
  if(g==='商学部'||g==='経済学部') return 'sho';
  if(g==='現代システム科学域') return /理・数型/.test(label) ? 'gensysri' : 'gensysbun';
  if(g==='理学部'){
    if(label.indexOf('生物化学科')>=0) return 'ri-seibutsukagaku';
    if(label.indexOf('数学科')>=0) return 'ri-suugaku';
    if(label.indexOf('物理学科')>=0) return 'ri-butsuri';
    if(label.indexOf('化学科')>=0) return 'ri-kagaku';
    if(label.indexOf('生物学科')>=0) return 'ri-seibutsu';
    if(label.indexOf('地球学科')>=0) return 'ri-chikyu';
    return null;
  }
  if(g==='工学部') return 'kogaku';
  if(g==='農学部') return 'nogaku';
  if(g==='獣医学部') return 'juui';
  if(g==='医学部') return label.indexOf('医学科')>=0 ? 'igaku' : null;
  if(g==='看護学部') return 'kango';
  return null;
}
function writtenCount(d){
  return d.niji.filter(function(n){ return !/面接|小論文|口述|書類/.test(n.label); }).length;
}
/* 時間算出の可否と理由を返す */
function hoursAvailability(d){
  var t = trackFor(d);
  if(!t) return { ok:false, reason:'この志望先には逆算メーターの対応モデルがないため、この画面では時間の目安を出しません。' };
  var w = writtenCount(d);
  if(w===0) return { ok:false, reason:'この選抜は筆記の個別試験がない（または書類・面接等で判断する）ため、偏差値からの時間の目安は出しません。' };
  var tr = TRACKS[t];
  if(tr.subjects !== w) return { ok:false, reason:'逆算メーターの「'+tr.label+'」モデルは'+tr.subjects+'科目相当ですが、この志望先の実際の筆記は'+w+'科目で、科目数の整合が未確認のため、この画面では時間の目安を出しません。' };
  return { ok:true, track:t, trackLabel:tr.label };
}

/* ---------- 第1層 ---------- */
var sec1 = document.getElementById('sakusen-input');
var hero = el('div','ux-hero');
hero.appendChild(el('p','sk-eyebrow','合格作戦カード'));
var heroH = el('h3','sk-h','大阪公立大学の二次、あと何点？'); heroH.style.fontSize='24px'; hero.appendChild(heroH);
hero.appendChild(el('p','sk-muted','模試の結果から、二次で必要な点数が見えます。1科目から試せます。得点は保存・送信しません。'));
hero.appendChild(el('p','sk-muted','例：経済学部・前期の架空例です。ほかの得点が同じ場合、英語リーディングが70点から80点になると、必要二次点は303点から295.5点に変わります（二次450点満点・2026年度参考最低点）。'));
var ownEntry = el('button','sk-btn sk-primary','自分の得点を入力する'); ownEntry.type='button'; hero.appendChild(ownEntry);
var sampleEntry = el('button','sk-btn sk-secondary','架空例で体験する'); sampleEntry.type='button'; hero.appendChild(sampleEntry);
var simpleP = el('p'); simpleP.style.cssText = 'margin:10px 0 0;font-size:13px';
var simpleLink = el('a','sk-link','得点率だけで簡単に試算する（簡易メーター）'); simpleLink.href = '#kyori-app'; simpleP.appendChild(simpleLink); hero.appendChild(simpleP);
root.insertBefore(hero, root.firstChild);
/* 冒頭の架空例ボックスは、見出し・説明・架空例ボタンの重複になるため画面に出さない。
   中の「架空例で結果を見てみる」ボタンは、上の架空例の入口から使うためDOMには残す */
var introBox = root.querySelector('.sk-example');
if(introBox) introBox.hidden = true;
if(sec1) sec1.hidden = true;
/* 記述模試（STEP3）の折りたたみも、入口を選ぶまでは出さない */
var writtenDetails = null;
(function(){
  var ds = root.querySelectorAll(':scope > details.sk-optional');
  for(var i=0;i<ds.length;i++){ if(ds[i].querySelector('.sk-box')){ writtenDetails = ds[i]; break; } }
  if(writtenDetails) writtenDetails.hidden = true;
})();
ownEntry.addEventListener('click', function(){
  if(sec1){ sec1.hidden=false; sec1.scrollIntoView({block:'start',behavior:'auto'}); }
  if(writtenDetails) writtenDetails.hidden = false;
});
sampleEntry.addEventListener('click', function(){
  var b = findBtn('架空例で結果を見てみる');
  if(b) b.click();
});
/* 結果画面の「自分の点数で試す」等で入力欄へ戻るときは、第1層の非表示を解除する。
   入口のボタンと区別するため、カード本体のボタンの文言で探す */
var ownBtn = findBtn('自分の得点を入力する（架空例を消す）');
if(ownBtn) ownBtn.addEventListener('click', function(){ if(sec1) sec1.hidden=false; });

/* ---------- 入力の進み具合（進捗） ----------
   必要項目は、カード本体の換算条件（convertScore）と同じ考え方で数える。
   未受験の空欄は未入力、0点は入力済みとして扱う。
   値が範囲外・小数のときは、本体が計算時にエラーとなり結果が出ないため、入力済みに数えない。
   英語はリーディング・リスニングの2項目（免除のときはリーディングだけ）、英語以外は筆記1項目。
   地歴・公民と理科（注4）は、採用に必要な2科目分を2項目とする。
   「全科目そろいました」の表示は、次の3つをすべて満たす場合だけ出す。
   (1) 進捗の項目がすべて「0〜上限の整数」でそろうこと
   (2) 本体の入力検査（validateRaws）と同じ検査で、直すべき欄が1つもないこと。
       本体と同じく、採用されない欄と免除時のリスニング欄も検査の対象にする。
       第2解答だけが入って第1解答が空欄の教科も直すべき欄として扱う
       （理科は基礎科目にチェックがある場合を除く。本体と同じ）
   (3) 本体の calcCT が換算完了と判定すること
   (2)・(3) のどちらかが満たない間は、件数を満点にせず、直す欄を出す。
   直す欄の案内と、残り項目数・時間の概算は、両方あるときは両方出す。
   進捗は表示だけに使い、計算そのものはカード本体が行う。入力値は外部へ送らない。 */
var SECONDS_PER_ITEM = 8; /* 1項目あたりの入力時間の目安（概算）。成績表の目視確認＋タップ・入力・移動を含む想定。
   人の実測は未実施（自動操作の実測は機械の操作時間しか測れず、目視確認の時間が含まれないため根拠に使えない）。
   人の実測ができたら、その結果で差し替える。 */
var progBox = null, progCount = null, progRemain = null, progFill = null;
function findFacSel(){
  if(!sec1) return null;
  var sels = sec1.querySelectorAll('select');
  for(var i=0;i<sels.length;i++){ if(sels[i].querySelector('optgroup')) return sels[i]; }
  return null;
}
function findScoreBox(){
  if(!sec1) return null;
  var first = sec1.querySelector('[data-sk]');
  if(!first) return null;
  var n = first;
  while(n.parentNode && n.parentNode !== sec1) n = n.parentNode;
  return n.parentNode === sec1 ? n : null;
}
/* 0〜上限の整数だけを「入力済み」とする（範囲外・小数は本体が計算時にエラーとなり結果が出ないため） */
function validVal(v, max){
  return v !== null && isFinite(v) && v >= 0 && v <= max && Math.floor(v) === v;
}
/* 現在の入力を、本体の collectRaws と同じ形で読み取る（表示専用） */
function readRaws(d){
  var rd = function(key){
    var i = sec1 ? sec1.querySelector('[data-sk="'+key+'"]') : null;
    if(!i) return null;
    var v = i.value.trim();
    return v === '' ? null : Number(v);
  };
  var raws = {};
  d.ct.forEach(function(s){
    if(s.key === 'eigo'){
      var t = sec1 ? sec1.querySelector('[data-sk="eigoType"]') : null;
      if(t && t.value === 'other'){ raws.eigo = { type: 'other', w: rd('eigoW') }; }
      else {
        var ex = sec1 ? sec1.querySelector('[data-sk="eigoEx"]') : null;
        raws.eigo = { type: 'en', r: rd('eigoR'), l: rd('eigoL'), exempt: !!(ex && ex.checked) };
      }
    } else if(s.key === 'shakaiRika'){
      var kb = sec1 ? sec1.querySelector('[data-sk="srKiso"]') : null;
      raws.shakaiRika = { s1: rd('srS1'), s2: rd('srS2'), r1: rd('srR1'), r2: rd('srR2'), kiso: !!(kb && kb.checked) };
    } else {
      raws[s.key] = rd(s.key);
    }
  });
  return raws;
}
function requiredItems(d, raws){
  var items = [];
  d.ct.forEach(function(s){
    if(s.key === 'eigo'){
      var r = raws.eigo;
      if(r && r.type === 'other'){ items.push(validVal(r.w, 200)); }
      else if(r){
        items.push(validVal(r.r, 100));
        if(!r.exempt) items.push(validVal(r.l, 100));
      } else { items.push(false); }
    } else if(s.key === 'shakaiRika'){
      var q = raws.shakaiRika || { s1: null, s2: null, r1: null, r2: null, kiso: false };
      if(q.kiso){
        /* 基礎科目の場合は地歴・公民を2科目採用する */
        items.push(validVal(q.s1, 100), validVal(q.s2, 100));
      } else {
        var filled = 0;
        [q.s1, q.s2, q.r1, q.r2].forEach(function(v){ if(validVal(v, 100)) filled++; });
        var hasFirst = validVal(q.s1, 100) || validVal(q.r1, 100);
        /* 第1解答科目が入って初めて採用が始まるため、2項目めは第1解答科目がある場合だけ数える */
        items.push(hasFirst, hasFirst && filled >= 2);
      }
    } else {
      items.push(validVal(raws[s.key], s.rawMax));
    }
  });
  return items;
}
/* 本体の入力検査（validateRaws）と同じ検査を行い、直すべき欄を本体と同じ文で返す（表示専用）。
   本体と同じく、今の入力方式で検査される欄は、採用されない欄・免除時のリスニング欄も含めて調べる。
   並びも本体と同じ（科目の順に、範囲の検査→第1解答の検査）にする */
function validateProblems(d, raws){
  var problems = [];
  function chk(v, max, label){
    if(v !== null && (!isFinite(v) || v < 0 || v > max || Math.floor(v) !== v)){
      problems.push(label + 'の得点は0〜' + max + 'の整数で入力してください。');
    }
  }
  d.ct.forEach(function(s){
    if(s.key === 'eigo'){
      var r = raws.eigo;
      if(!r) return;
      if(r.type === 'other') chk(r.w, 200, '外国語（筆記）');
      else { chk(r.r, 100, '英語リーディング'); chk(r.l, 100, '英語リスニング'); }
    } else if(s.key === 'shakaiRika'){
      var q = raws.shakaiRika;
      if(!q) return;
      chk(q.s1, 100, '地歴・公民 第1解答科目'); chk(q.s2, 100, '地歴・公民 第2解答科目');
      chk(q.r1, 100, '理科 第1解答科目'); chk(q.r2, 100, '理科 第2解答科目');
      /* 注4：第1解答が空欄で第2解答だけが入力されている教科は、本体が計算を止めるため直すべき欄として出す。
         理科の第1解答が基礎科目の場合は、地歴・公民を2科目採用するため理科は対象外にする（本体と同じ） */
      if(q.s1 === null && q.s2 !== null) problems.push('地歴・公民：第1解答科目の得点も入力してください。');
      if(!q.kiso && q.r1 === null && q.r2 !== null) problems.push('理科：第1解答科目の得点も入力してください。');
    } else {
      chk(raws[s.key], s.rawMax, s.label);
    }
  });
  return problems;
}
/* 本体の calcCT に現在の入力を渡し、換算が完了するかをそのまま判定に使う（表示専用・計算は変えない） */
function coreCalc(d, raws){
  if(!window.SakusenCore || !window.SakusenCore.calcCT) return null;
  try { return window.SakusenCore.calcCT(d, raws); } catch(e){ return null; }
}
/* 残り時間の目安。60秒未満は秒で出し、残り1項目でも9項目でも同じ「約1分」にならないようにする */
function timeText(rem){
  var sec = rem * SECONDS_PER_ITEM;
  if(sec < 60) return '約' + sec + '秒（入力時間の目安・概算）';
  return Math.round(sec / 60) + '分ほど（入力時間の目安・概算）';
}
function updateProgress(){
  if(!progBox) return;
  var fs = findFacSel();
  var d = fs ? DATA[Number(fs.value)] : null;
  if(!d){ progBox.hidden = true; return; }
  progBox.hidden = false;
  var raws = readRaws(d);
  var items = requiredItems(d, raws);
  var done = 0;
  items.forEach(function(x){ if(x) done++; });
  var total = items.length;
  var problems = validateProblems(d, raws);
  var ct = (total && done >= total) ? coreCalc(d, raws) : null;
  /* 完了は、項目がそろい、本体の入力検査と同じ検査で直すべき欄がなく、本体が換算完了と判定した場合だけ */
  var complete = !!(total && done >= total && problems.length === 0 && ct && ct.complete);
  /* 完了でない間は、項目がそろって見える状態でも件数を満点にせず、バーも満杯にしない */
  var dispDone = complete ? done : Math.min(done, Math.max(0, total - 1));
  progCount.textContent = '入力済み ' + dispDone + ' / ' + total + '項目';
  progFill.style.transform = 'scaleX(' + (total ? (dispDone / total) : 0) + ')';
  if(complete){
    progRemain.textContent = '全科目そろいました。下のボタンで結果を見られます';
    return;
  }
  var parts = [];
  if(problems.length){
    /* 直すべき欄は本体のエラーと同じ文で出す。第1解答の案内もここに含まれる */
    parts.push(problems[0]);
  } else if(ct && !ct.complete){
    parts.push('入力はそろっていますが、換算の条件を満たしていません（未入力：' + ct.missing.join('、') + '）。条件を満たすと結果を見られます');
  }
  var rem = total - done;
  if(rem > 0) parts.push('全科目の試算まで あと' + rem + '項目・' + timeText(rem));
  progRemain.textContent = parts.join('');
}
(function buildProgress(){
  var sb = findScoreBox();
  if(!sec1 || !sb) return;
  progBox = el('div','ux-progress');
  var top = el('div','ux-progress-top');
  progCount = el('span','ux-progress-count','入力済み 0 / 0項目');
  progRemain = el('span','ux-progress-remain','');
  progRemain.setAttribute('role','status'); /* 進捗の変化を画面読み上げにも伝える */
  top.appendChild(progCount); top.appendChild(progRemain); progBox.appendChild(top);
  var bar = el('div','ux-progress-bar'); progFill = el('div','ux-progress-fill'); bar.appendChild(progFill); progBox.appendChild(bar);
  progBox.appendChild(el('p','sk-muted','1科目から試算できます。全科目そろわなくても、下のボタンで今の結果を見られます。未受験の科目は空欄のままにしてください（0点は入力済みとして数えます。範囲外・小数の値は入力済みに数えません）。'));
  sec1.insertBefore(progBox, sb);
  var queued = false;
  function schedule(){ if(queued) return; queued = true; requestAnimationFrame(function(){ queued = false; updateProgress(); }); }
  root.addEventListener('input', schedule);
  root.addEventListener('change', schedule);
  if(window.MutationObserver) new MutationObserver(schedule).observe(sb, { childList: true, subtree: true });
  updateProgress();
})();

/* ---------- 第2層 ---------- */
var sec2 = document.getElementById('sakusen-result');
var layer2 = el('div','ux-layer2');
var chartBox = el('div','ux-chart'); chartBox.hidden = true;
var chartLegend = el('div','ux-legend');
var flagLabel = el('span',null,''); var dotLabel = el('span',null,'');
chartLegend.appendChild(flagLabel); chartLegend.appendChild(dotLabel);
chartBox.appendChild(chartLegend);
var plot = el('div','ux-plot');
var track = el('div','ux-track'); var fill = el('div','ux-fill'); var flag = el('div','ux-flag'); var dot = el('div','ux-dot');
plot.appendChild(track); plot.appendChild(fill); plot.appendChild(flag); plot.appendChild(dot);
chartBox.appendChild(plot);
var scaleRow = el('div','ux-scale'); var scaleMax = el('span',null,''); scaleRow.appendChild(el('span',null,'0点')); scaleRow.appendChild(scaleMax); chartBox.appendChild(scaleRow);
var pctRow = el('label','sk-label'); pctRow.appendChild(el('span',null,'二次で何％取ると仮定するか'));
var pctOut = el('output',null,'70%'); pctOut.style.cssText='font-weight:800;color:#174069;margin-left:8px';
var pctLabelSpan = pctRow.querySelector('span'); pctLabelSpan.appendChild(pctOut);
var pct = el('input','ux-range'); pct.type='range'; pct.min='0'; pct.max='100'; pct.step='1'; pct.value='70';
pctRow.appendChild(pct); chartBox.appendChild(pctRow);
var deltaP = el('p','ux-delta'); var deltaBig = el('strong',null,''); var deltaLbl = el('span',null,'');
deltaP.appendChild(deltaBig); deltaP.appendChild(deltaLbl); chartBox.appendChild(deltaP);
chartBox.appendChild(el('p','sk-muted','参考最低点は2026年度の合格最低点です。この試算は過年度の実績による目安で、今年の合否を示すものではありません。'));
layer2.appendChild(chartBox);

var hoursBox = el('div','ux-hours');
hoursBox.appendChild(el('h4','sk-h4','勉強時間の目安（逆算メーターの計算）'));
var hoursAvail = el('div'); hoursBox.appendChild(hoursAvail);
layer2.appendChild(hoursBox);
if(sec2){
  var det = sec2.querySelector('details.sk-optional');
  if(det) sec2.insertBefore(layer2, det); else sec2.appendChild(layer2);
}

var lastDetail = null;
var uxHours = null; /* {input, result, seg, gap} */

function renderChart(){
  var d = lastDetail;
  if(!d || !d.complete || d.min2026===null || d.min2026===undefined || !(d.nijiTotal>0)){ chartBox.hidden = true; return; }
  chartBox.hidden = false;
  var p = Number(pct.value);
  pctOut.textContent = p+'%';
  var need = Math.max(0, d.min2026 - d.total);
  var second = d.nijiTotal * p / 100;
  var sc = window.SakusenCore ? window.SakusenCore.scenario(d.total, second, d) : null;
  var pos = function(x){ return Math.max(0, Math.min(100, x / d.nijiTotal * 100)) + '%'; };
  /* 二次で満点を取っても参考最低点に届かない場合は、必要点の旗を出さず、不足分を図の中に明示する */
  var unreachable = need > d.nijiTotal;
  if(unreachable){
    flag.style.display = 'none';
    flagLabel.textContent = '二次満点でも届かない';
  } else {
    flag.style.display = '';
    flagLabel.textContent = '必要 ' + fmt(need) + '点';
    flag.style.left = pos(need);
  }
  dotLabel.textContent = '想定 ' + fmt(second) + '点';
  scaleMax.textContent = fmt(d.nijiTotal) + '点';
  dot.style.left = pos(second);
  fill.style.width = pos(second);
  if(sc){
    if(unreachable){ deltaBig.textContent = 'あと' + fmt(need - d.nijiTotal) + '点'; deltaLbl.textContent = '二次で満点を取っても、参考最低点までの不足'; }
    else if(sc.delta > 0){ deltaBig.textContent = '＋' + fmt(sc.delta) + '点'; deltaLbl.textContent = '参考最低点を上回る'; }
    else if(sc.delta === 0){ deltaBig.textContent = '到達'; deltaLbl.textContent = '参考最低点に到達（仮定）'; }
    else { deltaBig.textContent = 'あと' + fmt(-sc.delta) + '点'; deltaLbl.textContent = '参考最低点までの不足'; }
  }
}
pct.addEventListener('input', function(){ renderChart(); renderCardText(); });

/* 時間フォーム（区分ごとに作り直し、入力値は保持する） */
var hoursFormState = null;
function buildHoursForm(d){
  hoursAvail.textContent = '';
  uxHours = null;
  var av = hoursAvailability(d);
  if(!av.ok){
    hoursAvail.appendChild(el('p','sk-muted', av.reason));
    var a = el('a','sk-link','逆算メーターで条件を確認する'); a.href='/gyakusan'; hoursAvail.appendChild(a);
    return;
  }
  var detH = el('details','sk-optional');
  detH.appendChild(el('summary',null,'条件を入れて時間の目安を見る（河合塾 全統記述模試の平均偏差値）'));
  var body = el('div');
  function selField(label, options, cur){
    var l = el('label','sk-label'); l.appendChild(el('span',null,label));
    var s = el('select','sk-input');
    options.forEach(function(o){ var op = el('option',null,o[1]); op.value=o[0]; s.appendChild(op); });
    s.value = cur; l.appendChild(s); body.appendChild(l); return s;
  }
  function numField2(label, ph, cur){
    var l = el('label','sk-label'); l.appendChild(el('span',null,label));
    var i = el('input','sk-input'); i.type='number'; i.placeholder=ph||''; i.value = cur||''; l.appendChild(i); body.appendChild(l); return i;
  }
  var st = hoursFormState || {};
  var gradeSel = selField('学年', [['1','高1'],['2','高2'],['3','高3・既卒']], st.grade || '2');
  var devIn = numField2('二次で使う科目の平均偏差値（河合塾 全統記述模試・35〜80）', '例：45.0', st.dev);
  var restSel = selField('週の休み', [['0','0日'],['1','1日'],['2','2日']], st.rest || '1');
  var reserveSel = selField('予備日', [['0','0%'],['5','5%'],['10','10%']], st.reserve || '5');
  var schoolTypeSel = selField('学校授業の算入', [['none','算入しない'],['shinko','進学校（7割換算）'],['koritsu','公立（4割換算）']], st.schoolType || 'none');
  var schoolHoursIn = numField2('主要科目の授業時間 / 週（算入する場合）', '例：10', st.schoolHours);
  var curIn = numField2('今の自学時間：直近7日間の1日平均（時間）', '例：2', st.currentH);
  var btn = el('button','sk-btn sk-primary','時間の目安を見る'); btn.type='button'; body.appendChild(btn);
  var out = el('div'); body.appendChild(out);
  detH.appendChild(body);
  hoursAvail.appendChild(detH);
  hoursAvail.appendChild(el('p','sk-muted','逆算は河合塾の対応科目の平均偏差値だけを使います。他の模試の偏差値は代入しません。時間と点数の因果換算はしません。'));
  btn.addEventListener('click', function(){
    out.textContent = '';
    try{
      var dev = devIn.value.trim()==='' ? null : Number(devIn.value);
      if(dev===null || !isFinite(dev) || dev<35 || dev>80) throw new Error('平均偏差値は35〜80で入力してください。');
      var schoolHours = schoolHoursIn.value.trim()==='' ? 0 : Number(schoolHoursIn.value);
      if(!isFinite(schoolHours) || schoolHours<0 || schoolHours>40) throw new Error('学校授業時間は0〜40時間で入力してください。');
      var input = { track: av.track, grade: Number(gradeSel.value), dev: dev, rest: Number(restSel.value), reserve: Number(reserveSel.value), schoolType: schoolTypeSel.value, schoolHours: schoolTypeSel.value==='none' ? 0 : schoolHours };
      var result = computeCore(input, new Date());
      var seg = result.segments[0] || null;
      hoursFormState = { grade: gradeSel.value, dev: devIn.value, rest: restSel.value, reserve: reserveSel.value, schoolType: schoolTypeSel.value, schoolHours: schoolHoursIn.value, currentH: curIn.value };
      if(!seg || result.examState !== 'future'){
        uxHours = { input: input, result: result, seg: null, gap: null };
        out.appendChild(el('p','sk-muted','対象年度の試験日を過ぎているため、時間の目安は算出しません。'));
        renderCardText(); return;
      }
      var weekFactor = 7 * seg.studyDays / seg.days;
      var gap = null;
      var cur = curIn.value.trim()==='' ? null : Number(curIn.value);
      if(cur !== null && isFinite(cur) && cur>=0 && cur<=24 && seg.policy !== 'hard'){
        var tLow = seg.dailyLo * weekFactor, tHigh = seg.policy === 'lowonly' ? null : seg.dailyHi * weekFactor;
        gap = { cur: cur, low: Math.max(0, tLow - cur*7), high: tHigh===null ? null : Math.max(0, tHigh - cur*7), targetLow: tLow, targetHigh: tHigh };
      }
      uxHours = { input: input, result: result, seg: seg, gap: gap };
      var big = el('p','sk-big');
      if(seg.policy === 'hard'){
        big.textContent = '要計画見直し';
        out.appendChild(big);
        out.appendChild(el('p','sk-notice','現実的な上限の目安を超えるため、必要時間の数字は出しません。睡眠・健康を守り、目標を組み直してください。'));
      } else {
        big.textContent = (seg.policy === 'lowonly' ? f1(seg.dailyLo) + '時間〜' : rangeTxt(seg.dailyLo, seg.dailyHi) + '時間') + ' / 勉強日';
        out.appendChild(big);
        var wk = el('p',null,'週合計の目安：' + (seg.policy === 'lowonly' ? f1(seg.dailyLo * weekFactor) + '時間〜' : rangeTxt(seg.dailyLo * weekFactor, seg.dailyHi * weekFactor) + '時間') + ' / 週');
        out.appendChild(wk);
        if(gap){
          var g = el('p','ux-delta');
          var gb = el('strong',null,(gap.high === 0 ? '' : gap.low > 0 ? '＋' : '') + (gap.high === null ? f1(gap.low) + '時間〜' : rangeTxt(gap.low, gap.high) + '時間'));
          g.appendChild(gb); g.appendChild(el('span',null,'今の自学（週' + fmt(gap.cur * 7) + '時間）との差 / 週'));
          out.appendChild(g);
          out.appendChild(el('p','sk-muted','1日平均の追加目安：' + (gap.high === null ? f1(gap.low / 7) + '時間〜' : rangeTxt(gap.low / 7, gap.high / 7) + '時間') + '。時間は目安です。足りていれば維持・学習配分の見直しへ。'));
        } else {
          out.appendChild(el('p','sk-muted','今の自学時間（7日平均）を入れると、週単位の差を表示します。'));
        }
        if(seg.policy === 'warn' || seg.policy === 'lowonly'){
          out.appendChild(el('p','sk-notice', seg.policy === 'lowonly' ? '上限側は現実的な目安を超えるため表示しません。' : '時間が大きい試算です。無理な勉強量を勧める数字ではありません。'));
        }
      }
      var dt = result.exam;
      out.appendChild(el('p','sk-muted','偏差値 ' + fmt(input.dev) + ' → 目標 ' + fmt(result.target) + '｜共テ初日 ' + dt.getFullYear() + '/' + (dt.getMonth()+1) + '/' + dt.getDate() + (result.examEstimated ? '（見込み）' : '') + '｜休み週' + input.rest + '日・予備' + input.reserve + '%｜逆算モデル：' + av.trackLabel));
      renderCardText();
    }catch(e){
      out.appendChild(el('p','sk-notice', e.message));
    }
  });
}

/* ---------- 第3層 ---------- */
var layer3 = el('div','sk-box sk-step-panel'); layer3.id = 'sakusen-next'; layer3.hidden = true;
layer3.appendChild(el('span','sk-eyebrow','STEP 3｜次の一歩'));
layer3.appendChild(el('h3','sk-h','自分のAIで今週の勉強計画を立てる'));
layer3.appendChild(el('p','sk-muted','普段使うAIに、桜灯塾式ガイドと今回の作戦カードを貼って計画を立てます。自動送信はしません。'));
var aiBtn = el('button','sk-btn sk-primary','ガイドと作戦カードを用意する'); aiBtn.type='button'; layer3.appendChild(aiBtn);

var aiPanel = el('div'); aiPanel.hidden = true;
aiPanel.appendChild(el('h4','sk-h4','初回だけ：桜灯塾式ガイド'));
aiPanel.appendChild(el('p','sk-muted','普段使うAIで受験専用のチャットを一つ作り、最初にこのガイドを貼ってください。以後は、模試のたびに最新の作戦カードを同じチャットへ貼ります。AIの記憶は保証されないため、必要なら貼り直してください。'));
var copyGuideBtn = el('button','sk-btn sk-secondary','桜灯塾式ガイドをコピー'); copyGuideBtn.type='button'; aiPanel.appendChild(copyGuideBtn);
var guideStatus = el('p','sk-muted'); guideStatus.setAttribute('role','status'); aiPanel.appendChild(guideStatus);
var guideDet = el('details','sk-optional'); guideDet.appendChild(el('summary',null,'ガイドの内容を確認する'));
var guideText = el('textarea','sk-input'); guideText.readOnly = true; guideText.rows = 8; guideText.value = window.SAKURA_GUIDE || '';
guideDet.appendChild(guideText); aiPanel.appendChild(guideDet);
aiPanel.appendChild(el('h4','sk-h4','模試のたび：最新の作戦カード'));
var includeHoursLabel = el('label','sk-check');
var includeHours = el('input'); includeHours.type='checkbox'; includeHours.checked = true;
includeHoursLabel.appendChild(includeHours); includeHoursLabel.appendChild(el('span',null,'勉強時間の情報を含める'));
aiPanel.appendChild(includeHoursLabel);
var cardDet = el('details','sk-optional'); cardDet.appendChild(el('summary',null,'コピーする内容を確認する'));
var cardText = el('textarea','sk-input'); cardText.readOnly = true; cardText.rows = 10;
cardDet.appendChild(cardText); aiPanel.appendChild(cardDet);
var copyCardBtn = el('button','sk-btn sk-primary','今回の作戦カードをコピー'); copyCardBtn.type='button'; aiPanel.appendChild(copyCardBtn);
var copyStatus = el('p','sk-muted'); copyStatus.setAttribute('role','status'); aiPanel.appendChild(copyStatus);
aiPanel.appendChild(el('p','sk-muted','自動送信はしません。貼る内容は自分で確認してください。氏名・学校名・連絡先・成績票画像は不要です。AIで解決できれば相談は不要です。答案そのものの判断や、試しても原因が分からない場合は、AIに「相談準備メモ」を作ってもらえます。入塾前の相談は保護者から、任意です。'));
layer3.appendChild(aiPanel);

if(sec2 && sec2.parentNode) sec2.parentNode.insertBefore(layer3, sec2.nextSibling);
aiBtn.addEventListener('click', function(){ aiPanel.hidden = !aiPanel.hidden; if(!aiPanel.hidden) renderCardText(); });
includeHours.addEventListener('change', renderCardText);

function copyWithFallback(text, detailsEl, area, statusEl, doneMsg){
  function fallback(){
    if(detailsEl) detailsEl.open = true;
    area.focus(); area.select();
    statusEl.textContent = '文章を選択しました。端末のコピー操作をご利用ください。';
  }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(function(){ statusEl.textContent = doneMsg; }, fallback);
  } else fallback();
}
copyGuideBtn.addEventListener('click', function(){
  copyWithFallback(window.SAKURA_GUIDE || '', guideDet, guideText, guideStatus, 'ガイドをコピーしました。自分のAIに貼り付けてください。');
});
copyCardBtn.addEventListener('click', function(){
  renderCardText();
  copyWithFallback(cardText.value, cardDet, cardText, copyStatus, '作戦カードをコピーしました。ご自身で普段のAIに貼り付けてください。');
});

function buildCardText(){
  var d = lastDetail;
  if(!d) return '';
  var lines = [];
  lines.push(d.isSample ? '【架空例・学習計画の試算】' : '【本人入力・学習計画の試算】');
  lines.push('大阪公立大学 ' + d.label + '（' + d.term + '）志望。' + d.year + '年度志望。得点の種類：' + d.provider + '。');
  if(d.provider === '共通テスト本番・自己採点') lines.push('共通テスト本番・自己採点は暫定値です。');
  if(d.complete){
    if(d.min2026 !== null && d.min2026 !== undefined && d.nijiTotal > 0){
      var need = d.min2026 - d.total;
      var p = Number(pct.value);
      var sc = window.SakusenCore ? window.SakusenCore.scenario(d.total, d.nijiTotal * p / 100, d) : null;
      lines.push('共通テスト傾斜換算 ' + fmt(d.total) + '/' + fmt(d.ctTotal) + '点。2026年度参考最低点 ' + fmt(d.min2026) + '/' + fmt(d.full) + '点まで必要二次点 ' + fmt(Math.max(0, need)) + '/' + fmt(d.nijiTotal) + '点。二次' + p + '%を仮定した参考差 ' + (sc ? (sc.delta > 0 ? '＋' : sc.delta < 0 ? '−' : '') + fmt(Math.abs(sc.delta)) : '未算出') + '点。2027年度配点を参考にした過年度の試算で、合否予測・保証ではありません。');
    } else if(d.min2026 !== null && d.min2026 !== undefined && d.nijiTotal === 0){
      var diff = d.total - d.min2026;
      lines.push('共通テスト傾斜換算 ' + fmt(d.total) + '点。この選抜は共通テストのみ、または書類等との総合判断です。2026年度参考最低点 ' + fmt(d.min2026) + '点との差は ' + (diff >= 0 ? '＋' : '−') + fmt(Math.abs(diff)) + '点です。合否の保証ではありません。');
    } else {
      lines.push('共通テスト傾斜換算 ' + fmt(d.total) + '/' + fmt(d.ctTotal) + '点。この区分は2026年度の得点が非公表のため、参考ラインは表示していません。');
    }
  } else {
    lines.push('共通テストは部分入力のため必要二次点は未算出です。入力済み科目の換算は ' + fmt(d.total) + '/' + fmt(d.eligible) + '点。未入力：' + (d.missing || []).join('、') + '。');
  }
  if(includeHours.checked){
    if(uxHours && uxHours.seg){
      var seg = uxHours.seg, inp = uxHours.input, res = uxHours.result;
      lines.push('河合塾 全統記述模試の平均偏差値' + fmt(inp.dev) + '、目標' + fmt(res.target) + '。既存逆算メーターの「' + TRACKS[inp.track].label + '」モデル（経験則）。必要自学時間は' + (seg.policy === 'hard' ? '現実的な上限のため数値を表示せず計画見直し' : (seg.policy === 'lowonly' ? f1(seg.dailyLo) + '時間以上' : rangeTxt(seg.dailyLo, seg.dailyHi) + '時間')) + '/勉強日。休み週' + inp.rest + '日・予備' + inp.reserve + '%。');
      if(uxHours.gap){
        var g = uxHours.gap;
        lines.push('現在の7日平均の自学時間 ' + fmt(g.cur) + '時間/日、追加自学時間の目安 ' + (g.high === null ? f1(g.low) + '時間以上' : rangeTxt(g.low, g.high) + '時間') + '/週。学習日数を同じ期間に換算済み。');
      }
    } else if(uxHours){
      lines.push('必要自学時間は未算出です。');
    } else {
      var fullDiv = DATA.filter(function(x){ return x.id === d.divisionId; })[0];
      var av = hoursAvailability(fullDiv || d);
      lines.push(av.ok ? '必要自学時間は未算出です（時間の条件が未入力）。異なる模試の偏差値を換算しません。' : 'この志望先では時間の目安を算出していません。' + av.reason);
    }
  }
  lines.push('');
  lines.push('【お願い】');
  lines.push('現在の登校・通塾・部活・通学・食事・睡眠、使える時間帯、教材、得意不得意を質問してから、睡眠・健康を削らず時間を確保する7日間の学習計画をつくってください。まず無駄な時間や配分を改善し、得意科目維持も含めてください。不足を埋められない場合は無理を強制せず、目標・配分・開始時期を見直す提案をしてください。今日の具体的な1問・翌日解き直し・週末の振り返りを入れ、何時間で何点伸びるか・合否を断定しないでください。');
  lines.push('参照先：桜灯塾 距離メーター https://oubijuku-omu.com/kyori  逆算メーター https://oubijuku-omu.com/gyakusan');
  lines.push('大阪公立大学2027年度一般選抜要項 https://www.omu.moe/news-files/2026-10-07-b4ebd48d/file-mwine78o.pdf');
  lines.push('2026年度得点実績 https://www.omu.moe/news-files/2026-11-13-e6eb03fb/file-mweckkqm.pdf');
  lines.push('資料を開けない場合は読んだと主張せず、必要な情報を質問してください。');
  return lines.join('\n');
}
function renderCardText(){ cardText.value = buildCardText(); }

/* ---------- 既存カードとの連携 ---------- */
/* 結果の並びを整える：静的な70%表示は動く図へ一本化し、図の直後にAIと「今日の一歩」を置く。
   任意の試算（シナリオ・換算差）は、配点・内訳・出典と同じ詳細領域へ寄せる。
   「入力を見直す」ボタンは、図と結果の間から詳細領域の直前へ移す */
function arrangeResult(){
  if(!sec2) return;
  var resMain = sec2.querySelector('.sk-result');
  if(resMain){ var sn = resMain.querySelector('.sk-num'); if(sn) sn.style.display = 'none'; }
  var dets = sec2.querySelectorAll('details.sk-optional');
  var detEl = null, movable = [];
  for(var i=0;i<dets.length;i++){
    if(layer2.contains(dets[i])) continue;
    var sm = dets[i].querySelector('summary');
    if(sm && sm.textContent.indexOf('配点・内訳') >= 0) detEl = dets[i]; else movable.push(dets[i]);
  }
  if(detEl){
    var old = detEl.querySelectorAll('.ux-moved');
    for(var j=0;j<old.length;j++) old[j].parentNode.removeChild(old[j]);
    var smEl = detEl.querySelector('summary');
    if(smEl) smEl.textContent = '詳しい配点・内訳・出典と任意の試算';
    movable.forEach(function(m){ m.classList.add('ux-moved'); detEl.appendChild(m); });
  }
  var na = sec2.querySelector('.sk-next-toggle');
  if(hoursBox){
    layer2.insertBefore(layer3, hoursBox);
    if(na) layer2.insertBefore(na, hoursBox);
  }
  if(detEl){
    var btns = sec2.querySelectorAll('button');
    for(var k=0;k<btns.length;k++){
      if(/入力を見直す|自分の点数で試す/.test(btns[k].textContent) && !layer2.contains(btns[k])){ sec2.insertBefore(btns[k], detEl); break; }
    }
  }
}
document.addEventListener('sakusen:rendered', function(e){
  lastDetail = e.detail || null;
  uxHours = null;
  pct.value = '70';
  renderChart();
  arrangeResult();
  if(lastDetail){
    var d = DATA.filter(function(x){ return x.id === lastDetail.divisionId; })[0];
    if(d) buildHoursForm(d);
  }
  layer3.hidden = false;
  if(writtenDetails) writtenDetails.hidden = false;
  renderCardText();
});
document.addEventListener('sakusen:invalidated', function(){
  layer3.hidden = true;
  aiPanel.hidden = true;
  lastDetail = null; uxHours = null;
});
})();
