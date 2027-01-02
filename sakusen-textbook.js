/* 教科書の無料配布モジュール
   - 本人が科目得点を1つ以上有効入力し、部分換算できた場合に、志望先に対応する
     「大阪公立大学受験の教科書」1冊を、登録不要でその場でダウンロードできる。
   - 架空の値が1つでも残る場合は対象外とし、理由を表示する。合格ライン到達・未到達で扱いは変えない。
   - 学域単位募集など専用冊子のない区分は、候補（希望学類の版）から本人が1冊を選ぶ。
   - 原本と照合できていない冊子（verified=false）は配布しない（未配布と表示し、別冊を渡さない）。
   - 入力値・志望区分・個人識別子を外部へ送らない。ダウンロード計測は行わない。
   - ダウンロードは window.SAKUSEN_TEXTBOOK_CONFIG = {enabled:true, base:'配置先URL'}
     が設定された場合だけ有効になる。初期値は無効。 */
(function(){
'use strict';
var BOOKS = window.SAKUSEN_TEXTBOOKS || [];
var MAP = window.SAKUSEN_TEXTBOOK_MAP || {};
var DATA = window.SAKUSEN_DATA || [];
var CONFIG = { enabled: false, base: '' };
try{
  var c = window.SAKUSEN_TEXTBOOK_CONFIG;
  if(c){ if(typeof c.enabled==='boolean') CONFIG.enabled = c.enabled; if(typeof c.base==='string') CONFIG.base = c.base; }
  var oc = window.SAKUSEN_TEXTBOOK_CONFIG_OVERRIDE; /* 設定の上書き（通常は設定しない） */
  if(oc){ if(typeof oc.enabled==='boolean') CONFIG.enabled = oc.enabled; if(typeof oc.base==='string') CONFIG.base = oc.base; }
}catch(e){}

var INELIGIBLE_REASON = '架空の点が残っているため、教科書の配布対象外です。自分の点に入れ替えるか、「自分の得点を入力する（架空例を消す）」を押してください。';

function el(tag, cls, text){ var e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e; }
function $(id){ return document.getElementById(id); }
function bookByFile(f){ for(var i=0;i<BOOKS.length;i++) if(BOOKS[i].file===f) return BOOKS[i]; return null; }

/* 作戦カードの結果表示（条件行）から、現在の志望区分と架空例かどうかを読み取る。
   計算はカード自身が行い、その表示だけを使う（計算の二重実装はしない） */
function cardState(){
  var res = $('sakusen-result');
  if(!res || res.hidden) return { calculated:false };
  var meta = res.querySelector('p.sk-muted');
  if(!meta) return { calculated:false };
  var parts = meta.textContent.split('｜');
  var seg = parts.length >= 3 ? parts[2] : '';
  var m = seg.match(/^(.*)（(.*)）$/);
  if(!m) return { calculated:false };
  var div = null;
  for(var i=0;i<DATA.length;i++){ if(DATA[i].label===m[1] && DATA[i].term===m[2]){ div = DATA[i]; break; } }
  if(!div) return { calculated:false };
  return { calculated:true, division: div, isSample: meta.textContent.indexOf('架空例') !== -1 };
}

var host = null, bodyBox = null, lastKey = '';

function render(){
  if(!host) return;
  var st = cardState();
  var key = !st.calculated ? 'none' : (st.division.id + ':' + (st.isSample ? 'sample' : 'own'));
  if(key === lastKey) return;
  lastKey = key;
  while(bodyBox.firstChild) bodyBox.removeChild(bodyBox.firstChild);

  if(!st.calculated){
    bodyBox.appendChild(el('p','skx-muted','上のメーターで自分の得点を入力して計算すると、志望先に合う教科書をここから受け取れます。会員登録は不要です。'));
    return;
  }
  if(st.isSample){
    var reason = el('p','skx-notice', INELIGIBLE_REASON);
    reason.setAttribute('role','status');
    bodyBox.appendChild(reason);
    return;
  }
  var entry = MAP[st.division.id];
  if(!entry){
    bodyBox.appendChild(el('p','skx-notice','この志望先に対応する教科書は、現在配布していません。'));
    return;
  }
  bodyBox.appendChild(el('p','skx-muted','志望先：' + st.division.label + '（' + st.division.term + '）'));

  var chosen = null;
  var dlArea = el('div');
  function showDownload(book){
    while(dlArea.firstChild) dlArea.removeChild(dlArea.firstChild);
    if(!book || !book.verified){
      dlArea.appendChild(el('p','skx-notice','「' + (book ? book.title : '') + '」は原本の確認が済んでいないため、現在は配布していません。別の冊子を代わりに渡すことはしません。'));
      return;
    }
    dlArea.appendChild(el('p','skx-book','大阪公立大学受験の教科書 ' + book.title + '（全' + book.pages + 'ページ・PDF）'));
    if(CONFIG.enabled){
      var a = el('a','skx-btn skx-primary','教科書をダウンロード（無料）');
      a.href = CONFIG.base + encodeURIComponent(book.file);
      a.setAttribute('download', book.file);
      dlArea.appendChild(a);
      dlArea.appendChild(el('p','skx-note','入力した得点は送信しません。取得したPDFのURLは配信側に記録される場合があります'));
    } else {
      dlArea.appendChild(el('p','skx-notice','配布は準備中です。開始したら、ここで受け取れるようになります。'));
    }
  }

  if(entry.book){
    showDownload(bookByFile(entry.book));
    bodyBox.appendChild(dlArea);
  } else if(entry.candidates){
    bodyBox.appendChild(el('p','skx-muted','この志望先には専用の冊子がありません。希望する学類の版を1冊選んでください。'));
    var list = el('div','skx-candidates');
    entry.candidates.forEach(function(f, i){
      var b = bookByFile(f);
      if(!b) return;
      var lab = el('label','skx-cand');
      var r = el('input'); r.type='radio'; r.name='skx-book-choice'; r.value=f;
      if(i===0){ r.checked = true; chosen = b; }
      r.addEventListener('change', function(){ showDownload(bookByFile(f)); });
      lab.appendChild(r);
      lab.appendChild(el('span',null,'大阪公立大学受験の教科書 ' + b.title));
      list.appendChild(lab);
    });
    bodyBox.appendChild(list);
    bodyBox.appendChild(dlArea);
    showDownload(chosen);
  }
}

function build(){
  host = $('sakusen-textbook');
  if(!host){
    var cardRoot = $('sakusen-card');
    if(!cardRoot) return;
    host = el('div'); host.id = 'sakusen-textbook';
    var ai = $('sakusen-ai');
    if(ai && ai.parentNode === cardRoot.parentNode) cardRoot.parentNode.insertBefore(host, ai.nextSibling);
    else cardRoot.parentNode.insertBefore(host, cardRoot.nextSibling);
  }
  if(host.getAttribute('data-built')) return;
  host.setAttribute('data-built','1');
  var sec = el('div','skx-box');
  sec.appendChild(el('span','skx-eyebrow','特典①｜志望先の教科書'));
  sec.appendChild(el('h3','skx-h','志望先の教科書を無料で受け取る'));
  sec.appendChild(el('p','skx-muted','自分の模試・本番の得点を1つ以上入力して換算できれば、志望先に対応する1冊を無料でダウンロードできます。未受験の科目があってもかまいません。面談や会員登録は条件ではありません。'));
  bodyBox = el('div');
  sec.appendChild(bodyBox);
  host.appendChild(sec);
  render();
  var target = $('sakusen-card');
  if(target && window.MutationObserver){
    var obs = new MutationObserver(function(){ render(); });
    obs.observe(target, { subtree:true, attributes:true, attributeFilter:['hidden'], childList:true, characterData:true });
  }
  document.addEventListener('click', function(){ setTimeout(render, 0); });
}

if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
