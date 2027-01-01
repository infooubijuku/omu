'use strict';
const $=id=>document.getElementById(id);
const menu=$('menu'),topic=$('topic'),grade=$('grade'),message=$('message'),msg=$('msg');
const topics={general:'大阪公立大学を目指しています。今の成績から、合格に向けてどの科目を伸ばすとよいか相談できますか？',
 trial:'初回の無料体験では、どのような授業を受けられますか？',
 other:'桜灯塾について、一つ質問してもよろしいですか？',
 major:'まだ学部を決めていません。学部選びから相談できますか。',
 study:'勉強する順番が決まらずにいます。今の進め方を相談できますか。',
 math:'数学は解説を読むと分かるのに、家で解き直すと手が止まります。授業と家でどんな練習をすればいいか相談できますか。',
 clock:'英語の模試で最後の長文まで時間が回りません。時間の使い方を相談できますか。',
 reading:'単語は分かっても、長い英文になると途中で読めなくなります。どこから練習したらいいか相談できますか。',
 family:'模試の結果について、家庭でどこまで話すとよいか相談できますか。',
 club:'部活のない曜日に通えますか。試合がある週の勉強の進め方も相談したいです。',
 exam:'推薦の準備をしながら、一般入試の勉強も続けたいです。時間の使い方を相談できますか。',
 fee:'子どもに合う通い方と、月謝や初月にかかる費用を教えていただけますか？',
 remote:'桜灯塾ONLINEでの学習計画と進捗管理、Zoom自習室の利用方法、LINEでの質問について教えていただけますか。',
 week:'高３の桜灯塾ONLINEについて教えてください。授業のない日の勉強や、全科目の進み具合はどのように確認しますか？'
};
// 閲覧した費用例は、本人が選択した相談用の学年から独立して扱う。
let clubFees16=false;

const fromStudent83={
 general:'大阪公立大学を目指したいんだけど、今の成績から何を頑張ればいいか、桜灯塾に聞いてもらえる？',
 trial:'桜灯塾の授業を一度受けてみたい。無料体験の科目や日程を聞いてもらえる？',
 other:'桜灯塾のことで聞きたいことがあるんだけど、一緒に確認してもらえる？',
 major:'大阪公立大学を考えているけど、学部はまだ決めていないよ。得意な科目を生かせる学部について、桜灯塾で聞いてもらえる？',
 study:'受験勉強を何から始めたらいいか迷っているよ。桜灯塾で、今の自分に合う勉強の進め方を聞いてもらえる？',
 math:'数学の解説はわかるのに、自分で解き直すと手が止まるんだ。桜灯塾で、どう練習したらいいか聞いてもらえる？',
 clock:'英語の模試で最後の長文まで時間が足りないよ。桜灯塾で、時間配分の練習の仕方を聞いてもらえる？',
 reading:'英単語は覚えても長文になると読めないよ。桜灯塾で、どんな練習が必要か聞いてもらえる？',
 club:'部活を続けたいから、練習のない日に桜灯塾に通えるか聞いてもらえる？',
 exam:'推薦を考えながら一般入試の準備もしたいよ。桜灯塾で、どちらにどれくらい時間をかければいいか聞いてもらえる？',
 family:'家での受験勉強について一緒に話したいな。桜灯塾で、家庭でできるサポートについて聞いてもらえる？',
 fee:'桜灯塾に通うなら週に何回がいいか、月謝と初月にかかる費用を一緒に確認してもらえる？',
 remote:'自宅で桜灯塾の授業を受けたいんだけど、オンラインの授業や自習室の使い方を聞いてもらえる？',
 week:'桜灯塾の高３のオンライン授業が気になっているよ。授業のない日の勉強もどう進めるか聞いてもらえる？'
};
// The five public categories are independent of the more specific examples on article links.
const types85 = {
 general:'general',study:'study',fee:'fee',trial:'trial',other:'other',
 family:'study',major:'general',exam:'study',club:'fee',remote:'fee',week:'study',reading:'study',clock:'study',math:'study'
};
const prompts85={
 general:'今の成績で、大阪公立大学を目指せますか？',
 study:'大阪公立大学に向けて、何から始めればいいですか？',
 fee:'週に何回通うと、月謝はいくらですか？',
 trial:'無料体験では、どんな授業を受けられますか？',
 other:'気になることを一つ、お聞かせください。',
 major:'志望学部がまだ決まっていなくても大丈夫ですか？',
 exam:'推薦と一般入試の準備は両立できますか？',
 club:'部活を続けながらでも通えますか？',
 family:'家庭では、どう支えたらいいですか？',
 math:'数学の解き直し、どこから始めたらいいですか？',
 clock:'英語の長文を時間内に読み切るには？',
 reading:'長い英文を読めるようになるには？',
 remote:'ONLINEでは自宅での勉強も見てもらえますか？',
 week:'高３のONLINEで、家庭学習はどう変わりますか？'
};
let plan85=null,apply85=false,askedYear85='',from85='general',student86=false,nextGrad86='';
const validYear85=g=>/^(?:[中高][1-3]|浪人生)$/.test(g);
const full85=x=>String(x).replace(/[0-9]/g,d=>String.fromCharCode(d.charCodeAt(0)+65248));
function quote85(k){
 const c=calculators50[k];
 return {key:k,grade:$(c.grade).value,count:$(c.count).value,minute:$(c.minute).value};
}
function valid85(q){
 return q&&['combo','group'].includes(q.key)&&/^[高中][1-3]$/.test(q.grade)&&/^[1-5]$/.test(q.count)&&['120','150','180'].includes(q.minute);
}
function quoteText85(q,student){
 const cost=costs37(q.grade,q.count,q.minute), mix=q.key==='combo';
 const price=yen37(mix?cost.base+cost.extra:cost.fee)+'～';
 const when='週'+full85(q.count)+'回・各'+q.minute+'分';
 const course=mix?'通い放題と集団個別（'+when+'）の併用':'集団個別のみ（'+when+'）';
 const yr=full85(q.grade);
 return student?'桜灯塾の'+yr+'の料金を調べたよ。'+course+'で月額'+price+'みたい。':yr+'の料金について伺います。'+course+'で月額'+price+'と試算しました。';
}
// Keep editable questions apart from changing fee and grade data. No drafts in URLs or outbound links.
const session86=new Map();
function get86(key){
 if(session86.has(key))return session86.get(key);
 try{return sessionStorage.getItem('oubi88.'+key)}catch{return null}
}
function put86(key,value){
 session86.set(key,value);
 try{if(value===null)sessionStorage.removeItem('oubi88.'+key);else sessionStorage.setItem('oubi88.'+key,value)}catch{}
}
function fitText86(el){
 if(!el.clientWidth)return;
 el.style.height='auto';el.style.height=(el.scrollHeight+4)+'px';
}
function grow85(){fitText86(message);fitText86($('copyText53'))}
window.addEventListener('resize',grow85);document.fonts?.ready.then(grow85);
function draftEditor86(ids){
 const [panel,prefix,field,clip,reset,more,status]=ids.map($);
 let key='',base='',toFamily=false,serial=0,manual=null;
 const actions=clip.closest('.buttons86'),caption=clip.querySelector('span');

 function copyLabel(){
  if(toFamily)return '保護者への文例をコピー';
  if(panel.classList.contains('quoted87'))return '試算結果を含む相談文をコピー';
  return '相談文をコピー';
 }
 const text=()=>[prefix.hidden?'':prefix.textContent,field.value.trim()].filter(Boolean).join('\n');
 function update(){
  serial++;manual?.remove();manual=null;
  actions.classList.remove('done87');more.hidden=true;reset.hidden=get86(key)===null;
  caption.textContent=copyLabel();
  clip.disabled=!field.value.trim();
  status.textContent=clip.disabled?'質問を入力してください。':!reset.hidden?'このタブに下書きを保存しました。自動送信はされません。':'自動送信はされません。';
  fitText86(field);
 }
 function set(k,generated,sample,student=false){
  key='text:'+k;toFamily=student;base=sample;
  prefix.hidden=!generated;prefix.textContent=generated;
  const value=get86(key)??base;
  if(field.value!==value)field.value=value;
  update();
 }
 field.addEventListener('input',()=>{put86(key,field.value===base?null:field.value);update()});
 let undo=null;
 reset.addEventListener('click',()=>{
  if(undo&&undo.key===key){
   field.value=undo.value;put86(key,field.value);undo=null;reset.textContent='元の文例に戻す';update();return;
  }
  undo={key,value:field.value};
  put86(key,null);field.value=base;update();reset.hidden=false;reset.textContent='取り消す';
 });
 function discardUndo(){undo=null;reset.textContent='元の文例に戻す'}
 field.addEventListener('input',discardUndo);
 panel.addEventListener('toggle',()=>{if(panel.open)fitText86(field)});
 clip.addEventListener('click',async()=>{
  if(clip.disabled)return;
  manual?.remove();manual=null;
  const t=text(),turn=++serial;
  let ok=false;
  try{await navigator.clipboard.writeText(t);ok=true}catch{}
  if(turn!==serial)return;
  if(!ok){
   const temp=document.createElement('textarea');
   temp.value=t;temp.readOnly=true;temp.className='manual87';temp.setAttribute('aria-label','手動でコピーする全文');
   field.closest('.paper86').after(temp);temp.focus({preventScroll:true});temp.select();
   try{ok=document.execCommand('copy')}catch{}
   if(ok){temp.remove();clip.focus({preventScroll:true})}
   else{manual=temp;fitText86(temp);temp.select()}
  }
  if(turn!==serial)return;
  if(!ok){
   actions.classList.remove('done87');more.hidden=toFamily;
   status.textContent=toFamily?'選択した全文をコピーして、保護者へのメッセージに貼り付けてください。':'選択した全文を手動でコピーしてから、公式LINEを開いてください。';
   return;
  }
  more.hidden=toFamily;
  if(toFamily){status.textContent='コピーしました。保護者へのメッセージに貼り付けてください。';return}
  actions.classList.add('done87');caption.textContent='もう一度コピー';
  status.textContent='コピーしました。LINEのトークに貼り付けて送信してください。';
  more.focus({preventScroll:true});
  const last=panel.classList.contains('quoted87')?$('reply88'):more;
  if(last.getBoundingClientRect().bottom>innerHeight-8)actions.scrollIntoView({block:'nearest'});
 });
 return {set(...args){discardUndo();set(...args)},hasEdit:()=>get86(key)!==null,text};
}
const standard86=draftEditor86(['editor86','intro86','message','clip','reset86','proceed86','msg']);
const grad86=draftEditor86(['gradEdit86','gradIntro86','copyText53','copyGrad53','resetGrad86','proceedGrad86','copied53']);
const editor86=$('editor86'),faculty86=$('faculty53');
function last86(){
 return 'last:'+(student86?'family:':'parent:')+from85+':'+(plan85?.key||'normal');
}
function rememberEntry86(){
 if(standard86.hasEdit())put86(last86(),topic.value);
 else if(get86(last86())===topic.value)put86(last86(),null);
}
function restoreEntry86(){
 const selected=get86(last86());
 if(selected&&[...topic.options].some(o=>o.value===selected)){
  topic.value=selected;compose();
 }
}
message.addEventListener('input',rememberEntry86);
$('reset86').addEventListener('click',rememberEntry86);
const introNote86=$('note83').cloneNode(true);
function openContact85(a,context,prior){
 from85=Object.hasOwn(types85,context)?context:'general';
 const k=a.dataset.plan85;
 plan85=k?quote85(k):null;apply85=!!plan85;
 const feesSource=!!a.closest('#costs')||!!$(location.hash.slice(1))?.closest('#costs')||prior.id==='fees';
 askedYear85=plan85?plan85.grade:feesSource&&selection81.chosen?selection81.grade:'';
 grade.value=contact82.confirmed?contact82.value:'';
 if(plan85){
   from85='fee';saveDetail83();
   $('return').href='#'+calculators50[k].details;
   $('return').textContent='試算に戻る';
   history.replaceState({...history.state,source85:{...plan85,hash:location.hash}},'',location.href);
 }
 topic.value=types85[from85];
 const student=a.dataset.who83==='student';
 const show=student||!!plan85||a.hasAttribute('data-expand86')||['trial','club','clock','reading','math'].includes(from85);
 role85(student,show);
 if(!plan85&&from85==='general')restoreEntry86();
 if(standard86.hasEdit())editor86.open=true;
}
function role85(student,show){
 student86=student;
 $('head85').textContent=student?'保護者に送る文例':'保護者の無料相談';
 if(location.hash==='#consult')document.title=$('head85').textContent+'｜桜灯塾';
 $('leadLine86').hidden=student;
 $('parentInfo86').hidden=student;
 $('parent86').hidden=!student;
 $('student86').hidden=student;
 $('note83').replaceChildren(...introNote86.cloneNode(true).childNodes);
 if(student)$('note83').textContent='入塾前のご相談は保護者の方からのみ承ります。家の方に、聞いてほしいことを伝えましょう。';
 $('topicTitle85').textContent=student?'保護者に伝えたいこと':'相談したいこと';

 $('gradeLabel83').hidden=student;
 $('choices83').classList.toggle('alone83',student);
 editor86.open=!!show;
 compose();
}
function stash85(){
 if(location.hash!=='#consult')return;
 const draft={student:student86,open:editor86.open,topic:topic.value,grade:grade.value,href:$('return').hash,label:$('return').textContent,plan:plan85,include:apply85,club:clubFees16,from:from85,year:askedYear85};
 history.replaceState({...history.state,draft86:draft},'',location.href);
}
function loadAsk85(){
 const draft=history.state?.draft86;
 if(draft){
  if([...topic.options].some(o=>o.value===draft.topic))topic.value=draft.topic;
  if(draft.href?.startsWith('#')&&$(draft.href.slice(1))){
   $('return').href=draft.href;$('return').textContent=draft.label;
  }
  grade.value=contact82.confirmed?contact82.value:draft.grade||'';
  clubFees16=!!draft.club;plan85=valid85(draft.plan)?draft.plan:null;
  apply85=!!plan85&&!!draft.include;
  askedYear85=validYear85(draft.year)?draft.year:'';
  from85=Object.hasOwn(types85,draft.from)?draft.from:'general';
  role85(!!draft.student,draft.open);
 }else{
  if(!plan85&&from85==='general')restoreEntry86();
  role85(student86,editor86.open||standard86.hasEdit());stash85();
 }
 requestAnimationFrame(grow85);
}
$('return').addEventListener('click',e=>{
 if(!plan85||!normalClick80(e)||history.length<2)return;
 e.preventDefault();e.stopPropagation();history.back();
});
function restoreSource85(id,seq){
 const src=history.state?.source85;
 if(!valid85(src)||location.hash!==src.hash||!$(id)?.closest('#fees'))return;
 const c=calculators50[src.key];
 restoreDetail83(src);
 if($(c.panel).hidden)pick34(c.panel);
 $(c.details).open=true;
 const bring=()=>{
  if(serial80!==seq||location.hash!==src.hash)return;
  const anchor=$(src.key+'Ask85');
  anchor.focus({preventScroll:true});
  const top=header80.getBoundingClientRect().bottom+8;
  const delta=Math.max($(c.details).getBoundingClientRect().top-top,anchor.getBoundingClientRect().bottom-innerHeight+42);
  window.scrollBy({top:delta,behavior:'instant'});
 };
 requestAnimationFrame(()=>requestAnimationFrame(bring));
 history.replaceState({...history.state,source85:null},'',location.href);
}
function compose(){
 const student=student86,current=grade.value;
 const eligible=!!plan85&&topic.value==='fee',use=eligible&&apply85;
 const detail=types85[from85]===topic.value?from85:topic.value;
 const remote=['remote','week'].includes(detail);
 const grad=!plan85&&(askedYear85==='浪人生'||(!student&&current==='既卒生'&&!askedYear85));
 $('estimate85').hidden=!eligible;
 if(eligible){
   $('which85').textContent=use?'月謝の試算（自動反映）':'試算は含めません';
   $('omit85').textContent=use?'試算を外す':'試算を入れる';
 }
 const question=$('example85');
 question.textContent=use?'この回数と時間で、うちの子に合いますか？':prompts85[detail];
 if(detail==='general'||grad&&detail==='fee'){
   const parts=grad?['昨年の勉強を、','どこから見直せばいいですか？']:['今の成績で、','大阪公立大学を目指せますか？'];
   question.replaceChildren(...parts.map(text=>{const phrase=document.createElement('span');phrase.textContent=text;return phrase}));
 }
 question.hidden=student;
 if(!student&&detail==='week'){
   question.replaceChildren(...['高３のONLINEで、','家庭学習はどう変わりますか？'].map(text=>{const phrase=document.createElement('span');phrase.textContent=text;return phrase}));
 }
 // For estimate enquiries, show the exact text and the copy action before offering LINE.
 const quoted=use&&!student;
 $('leadLine86').hidden=student||quoted;
 $('consult').classList.toggle('estimateMode87',quoted);
 editor86.classList.toggle('quoted87',quoted);
 $('editorLabel86').hidden=quoted;
 if(quoted)editor86.open=true;
 question.hidden=student||quoted;
 if(!student){
  if(quoted)$('note83').textContent='入塾を決めていなくても、ご相談だけで大丈夫です。';
  else $('note83').replaceChildren(...introNote86.cloneNode(true).childNodes);
 }
 $('feeBack85').href=grad?'#grad43':remote?'#online3':'#costs';
 $('feeBack85').textContent=grad?'浪人生の料金を見る':remote?'ONLINEの料金を見る':'学年別の料金を見る';
 $('editorLabel86').textContent=student?'文例を編集・コピーする':use?'試算を入れた相談文':detail==='trial'?'初回体験の相談文の例':'相談文の例を見る';
 let pre=!student&&current?'現在、'+full85(current)+'の子どもがいます。':'';
 let main=student?fromStudent83[detail]:topics[detail];
 if(!student&&clubFees16&&detail==='club')main='部活のない日に週２回通うとしたら、どの曜日に通えますか。初月の費用も教えてください。';
 if(grad&&['general','fee','study'].includes(detail)){
  if(detail==='fee')main=student?'桜灯塾の浪人生の指導や年間費用を、一緒に聞いてもらえる？':'週６回の授業の進め方と、年間費用の内訳を教えてください。';
  else main=student?'昨年の受験を踏まえて、どう勉強を進めるか一緒に聞いてもらえる？':'昨年の受験を踏まえて、今年はどこから勉強を見直せばよいでしょうか。';
 }else if(detail==='fee'&&askedYear85&&!plan85){
  pre+=student?'桜灯塾の'+full85(askedYear85)+'の料金を調べたよ。':full85(askedYear85)+'の通い方について伺います。';
 }
 const draftId=(student?'family:':'parent:')+detail+(eligible?':'+plan85.key:'');
 if(eligible){
  const withQuote=student?'この通い方が自分に合うか、一緒に聞いてもらえる？':'この通い方が子どもに合うか相談できますか？';
  const withoutQuote=student?'自分に合う通い方と月謝を、桜灯塾に聞いてもらえる？':'子どもに合う通い方と、月謝について相談できますか？';
  const stored=get86('text:'+draftId);
  const oldExample=use?withoutQuote:withQuote;
  main=use?withQuote:withoutQuote;
  if(stored?.startsWith(oldExample)){
   const extra=stored.slice(oldExample.length);
   put86('text:'+draftId,extra?main+extra:null);
  }
  if(use){
   pre+=(pre?'\n':'')+quoteText85(plan85,student);
  }
 }
 $('autoLabel87').hidden=!pre||use;
 $('askLabel87').hidden=!pre;
 standard86.set(draftId,pre,main,student);
}
$('student86').addEventListener('click',()=>{role85(true,true);stash85();window.scrollTo(0,0);topic.focus({preventScroll:true})});
$('parent86').addEventListener('click',()=>{role85(false,!!plan85);stash85();window.scrollTo(0,0);($('leadLine86').hidden?$('head85'):$('openParent85')).focus({preventScroll:true})});
editor86.addEventListener('toggle',stash85);
$('omit85').addEventListener('click',()=>{apply85=!apply85;compose();stash85()});
for(const el of [grade,topic])el.addEventListener('change',()=>{compose();stash85()});
function paintGrad86(){
 const key=faculty86.value,faculty=faculty86.selectedOptions[0].textContent;
 const subject=['medicine','vet'].includes(key)?faculty+'を志望する浪人生の保護者です。':'浪人生の保護者です。';
 const reference=$('gradRates88');
 const terms=key==='other'?'週６回・各２時間～　月額225,200円～':
  key==='medicine'||key==='vet'?'週６回・各３時間　年間約345万円':'';
 reference.hidden=!terms;
 reference.textContent=terms?'目安　'+terms:'';
 const fees=history.state?.gradSource86==='costs';
 const question=fees?'週６回の授業の進め方と、年間費用の内訳を教えてください。':
  '昨年の受験を踏まえて、今年はどこから勉強を見直せばよいでしょうか。';
 grad86.set('gradQuestion88',subject,question);
}
function loadGrad86(){
 const source=nextGrad86||history.state?.gradSource86||'grad43';
 nextGrad86='';
 history.replaceState({...history.state,gradSource86:source},'',location.href);
 const back=$('gradBack86');
 back.href='#'+source;back.textContent=source==='costs'?'浪人生の月謝比較に戻る':'浪人生の料金と指導に戻る';
 faculty86.value=get86('faculty')||'none';if(faculty86.selectedIndex<0)faculty86.value='none';
 paintGrad86();$('gradEdit86').open=grad86.hasEdit()||history.state?.gradOpen86===true;
 requestAnimationFrame(grow85);
}
$('gradEdit86').addEventListener('toggle',()=>{if(location.hash==='#gradConsult53')history.replaceState({...history.state,gradOpen86:$('gradEdit86').open},'',location.href)});
faculty86.addEventListener('change',()=>{put86('faculty',faculty86.value);paintGrad86()});
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href="#consult"]');
 if(!a||a.hasAttribute('data-topic')||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey)return;
 const node=$(location.hash.slice(1));
 if(!node)return;
 const inCosts=node.closest('#costs')&&selection81.grade==='浪人生';
 if(inCosts||node.closest('#grad43')||node.id==='gradConsult53'){
   e.preventDefault();e.stopPropagation();
   if(node.id==='gradConsult53'){window.scrollTo(0,0);return}
   nextGrad86=inCosts?'costs':'grad43';location.hash='#gradConsult53';
 }
},true);


const schedule=["<b class=\"selectedname\">経済学部</b><div><strong>１年</strong><span>森之宮</span></div><div><strong>２年前期</strong><span>森之宮は週２日程度、杉本は週３日程度</span></div><div><strong>２年後期</strong><span>森之宮は週１日程度、杉本は週４日程度</span></div><div><strong>３・４年</strong><span>杉本</span></div>", "<b class=\"selectedname\">商学部</b><div><strong>１年</strong><span>森之宮</span></div><div><strong>２年</strong><span>森之宮は週１〜２日程度、杉本は週３〜４日程度</span></div><div><strong>３・４年</strong><span>杉本</span></div>", "<b class=\"selectedname\">法学部</b><div><strong>１年</strong><span>森之宮</span></div><div><strong>２年</strong><span>森之宮は週１日程度、杉本は週４日程度</span></div><div><strong>３・４年</strong><span>杉本</span></div>", "<b class=\"selectedname\">文学部</b><div><strong>１〜４年</strong><span>森之宮</span></div>", "<b class=\"selectedname\">現代システム科学域（教育福祉学類を除く）</b><div><strong>１年</strong><span>森之宮</span></div><div><strong>２〜４年</strong><span>中百舌鳥</span></div>", "<b class=\"selectedname\">現代システム科学域・教育福祉学類</b><div><strong>１年前期</strong><span>森之宮</span></div><div><strong>１年後期</strong><span>森之宮は週４日、中百舌鳥は週１日</span></div><div><strong>２〜４年</strong><span>中百舌鳥</span></div>", "<b class=\"selectedname\">理学部（生物化学科を除く）</b><div><strong>１・２年</strong><span>森之宮</span></div><div><strong>３・４年</strong><span>杉本</span></div>", "<b class=\"selectedname\">理学部・生物化学科</b><div><strong>１年〜２年前期</strong><span>森之宮</span></div><div><strong>２年後期</strong><span>森之宮は週３日、中百舌鳥は週２日</span></div><div><strong>３・４年</strong><span>中百舌鳥</span></div>", "<b class=\"selectedname\">工学部</b><div><strong>１年</strong><span>森之宮</span></div><div><strong>２〜４年</strong><span>中百舌鳥</span></div>", "<b class=\"selectedname\">農学部</b><div><strong>１年</strong><span>森之宮</span></div><div><strong>２〜４年</strong><span>中百舌鳥</span></div>", "<b class=\"selectedname\">獣医学部</b><div><strong>１年前期</strong><span>森之宮</span></div><div><strong>１年後期</strong><span>森之宮は週４日、りんくうは週１日</span></div><div><strong>２〜６年</strong><span>りんくう</span></div>", "<b class=\"selectedname\">医学部・医学科</b><div><strong>１年前期</strong><span>森之宮は週３日、阿倍野は週２日</span></div><div><strong>１年後期</strong><span>森之宮は週２日、阿倍野は週３日</span></div><div><strong>２〜６年</strong><span>阿倍野</span></div>", "<b class=\"selectedname\">医学部・リハビリテーション学科</b><div><strong>１年</strong><span>森之宮と阿倍野（阿倍野は週１回、午後）</span></div><div><strong>２〜４年</strong><span>森之宮</span></div>", "<b class=\"selectedname\">看護学部</b><div><strong>１年</strong><span>森之宮は週３〜４日程度、阿倍野は週１〜２日程度</span></div><div><strong>２〜４年</strong><span>阿倍野</span></div>", "<b class=\"selectedname\">生活科学部・食栄養学科</b><div><strong>１〜４年</strong><span>森之宮</span></div>", "<b class=\"selectedname\">生活科学部・居住環境学科</b><div><strong>１年</strong><span>森之宮は週３〜４日程度、杉本は週１〜２日程度</span></div><div><strong>２〜４年</strong><span>杉本</span></div>", "<b class=\"selectedname\">生活科学部・人間福祉学科</b><div><strong>１年</strong><span>森之宮</span></div><div><strong>２〜４年</strong><span>杉本</span></div>"];
$('faculty').addEventListener('change',()=>{$('faculty').dataset.chosen='1';$('years').innerHTML=schedule[$('faculty').selectedIndex]});
const findBox=$('term'), hits=$('hits');
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[・\s、。?？【】「」（）()／/の]/g,'')
 .replace(/共テ/g,'共通テスト').replace(/公募推薦|学校長推薦/g,'学校推薦型選抜').replace(/高(?:校)?([123])年?(?:生(?!物(?!理)))?/g,'高$1')
 .replace(/取り組み方|勉強方法|学習方法|勉強仕方/g,'勉強法').replace(/声掛け|声がけ|こえかけ/g,'声かけ').replace(/締め切り|締切り|しめきり/g,'締切')
 .replace(/2次/g,'二次').replace(/保護者向け案内/g,'保護者案内').replace(/試験日程/g,'入試日程');
const content=[];
function addEntry(href,label,category,extra=''){
 content.push({href,label,category,key:norm(label+' '+category+' '+extra)});
}
[
['simulate','共通テストの点数を換算する','一般選抜','共テ 自己採点 シミュレーション 模試 得点 素点 計算 試算 個別 前期 中期 後期 英語 リスニング 換算 数学 理科 地歴公民 国語 情報 ユニーク選抜 高得点選抜 英国型 理数型 英数型 英小論型 経済学部 商学部 文学部 法学部 医学部 医学科 看護学部 医学部 リハビリテーション学科 理学療法学専攻 医学部 リハビリテーション学科 作業療法学専攻 理学部 数学科 理学部 物理学科 理学部 化学科 理学部 生物学科 理学部 生物化学科 理学部 地球学科 工学部 機械工学科 工学部 航空宇宙工学科 工学部 海洋システム工学科 工学部 情報工学科 工学部 電気電子システム工学科 工学部 電子物理工学科 工学部 応用化学科 工学部 化学工学科 工学部 化学バイオ工学科 工学部 マテリアル工学科 工学部 建築学科 工学部 都市学科 農学部 応用生物科学科 農学部 生命機能化学科 農学部 緑地環境科学科 獣医学部 生活科学部 食栄養学科 生活科学部 居住環境学科 生活科学部 人間福祉学科 現代システム科学域 知識情報システム学類 現代システム科学域 環境社会システム学類 現代システム科学域 教育福祉学類 現代システム科学域 心理学類 学域単位'],
['compare','２つの志望先の配点を比べる','一般選抜','比較 くらべる 比べ方 学科 共テ 共通テスト 個別 二次 日程 方式 高得点選抜 ユニーク選抜 英国型 理数型 英数型 英小論型 前期 中期 後期 配点比率 併願 募集人員 数学 英語 面接 2027 経済学部 商学部 文学部 法学部 医学部 医学科 看護学部 医学部 リハビリテーション学科 理学療法学専攻 医学部 リハビリテーション学科 作業療法学専攻 理学部 数学科 理学部 物理学科 理学部 化学科 理学部 生物学科 理学部 生物化学科 理学部 地球学科 工学部 機械工学科 工学部 航空宇宙工学科 工学部 海洋システム工学科 工学部 情報工学科 工学部 電気電子システム工学科 工学部 電子物理工学科 工学部 応用化学科 工学部 化学工学科 工学部 化学バイオ工学科 工学部 マテリアル工学科 工学部 建築学科 工学部 都市学科 農学部 応用生物科学科 農学部 生命機能化学科 農学部 緑地環境科学科 獣医学部 生活科学部 食栄養学科 生活科学部 居住環境学科 生活科学部 人間福祉学科 現代システム科学域 知識情報システム学類 現代システム科学域 環境社会システム学類 現代システム科学域 教育福祉学類 現代システム科学域 心理学類 現代システム科学域 学域単位'],
['subject','学部別の入試科目と配点','入試','科目 配点 入試 学部別の科目'],
['admission','入試日程と出願の準備','入試','出願日程 前期 中期 後期 入試日程 入試情報 手続き いつ 募集要項 一般選抜'], 
['campus','学年で変わる通学先を調べる','キャンパス','通学時間 場所 森之宮 森ノ宮 杉本 中百舌鳥 阿倍野 りんくう'],
['venue','試験当日に行くキャンパスは？','試験会場','受験票 場所 遠方 宿泊 ホテル 前泊'],

['tuition','大阪公立大学の学費はいくら？','大学の学費','費用 入学金 無償化 納付'],
['family','保護者のための受験案内','保護者','親 進学費用 学費 出願 通学 家庭 模試 入学 入試'],
['life','勉強と高校生活','高校生','部活 家庭 学年 高校生 勉強法 テスト 模試'],
['parents','模試の結果を見せてくれないときは？','保護者','親 子ども 高校生 面談 返却 成績 悪い 点数 家庭'],
['club','部活で帰宅は20時。今夜は何をする？','高校生','部活動 クラブ 受験 両立 課題 宿題 時間がない 疲れた 夜'],
['beforetest','定期テスト前、受験勉強は休んでいい？','高校生','中間 期末 考査 試験 勉強法'],
['recommend','学校推薦型選抜','入試情報','出願条件 出願要件 出願資格 評定 評定平均 推薦基準 推薦入試 推薦条件 学校推薦 出願期間 出願日程 締切 いつ 必要書類 選考方法 選抜方法 配点 日程 募集要項 推薦人員 人数 準備 大阪府 地域 受験資格 共通テスト 資格 基準'],
['balance71','推薦と一般入試の両立','学校推薦型選抜','一般選抜 併願'],
['subjects71','科目別の勉強法','勉強法','科目別 教科別 科目ごと 教科ごと 各科目 学習方法 受験勉強 理系 文系'], 
['strategy69','目標まであと20点。どの科目で取る？','合格法','配点から逆算 志望学部 目標点 受験戦略 模試 合格法'],
['study','学年別の学習計画','合格法','復習 学習計画 勉強法 合格法 いつから 高2 高1 高3 浪人 既卒 模試 時間 何から'],
['steps70','勉強の４段階','勉強法','点の取り方 定着 演習 インプット アウトプット 数学 復習 例題 解き直し 勉強の仕方'],
['english70','英語の対策','勉強法','英語対策 長文 英単語 リーディング 共通テスト 二次試験 個別試験 英文'],
['fees','天王寺教室の料金・通い放題','桜灯塾','通塾 授業料 授業費 費用 値段 料金 月謝 体験 個別 指導'],
['online3','ONLINEの料金・指導','桜灯塾','オンライン 授業料 月謝 費用 値段 料金 体験'],
['grad43','浪人生の通塾料金','桜灯塾','浪人 既卒 授業料 月謝 費用 医学部 獣医学部 年間'],
['consult','保護者の無料相談','桜灯塾','相談 体験 問い合わせ 入塾'],
['staff','塾長と講師のご紹介','桜灯塾','指導 医学部生 先生 教師 講師'], 
].forEach(([id,...rest])=>addEntry('#'+id,...rest));
for(const [slug,name,more] of [['shindan','学部・学科診断','未定 選ぶ 迷う 文系 理系'],['kyori','合格までの距離メーター','共通テスト 二次 必要な点数 得点'],['gyakusan','逆算メーター','高1 高2 勉強時間 学習計画']])addEntry('https://oubijuku-omu.com/'+slug,name,'受験ツール',more);
for(const a of document.querySelectorAll('a[data-major]')){
 const n=Number(a.dataset.major);
 addEntry(n===29?'#engineering':a.href,a.textContent,'学部別入試情報','科目 配点 倍率 合格最低点 日程 学部 入試 '+({16:'医学科 医学部医学科',17:'看護',18:'リハビリ 理学療法',19:'リハビリ 作業療法',29:'情報工 前期 中期 共通テスト 二次 配点 共テ 数学 英語',45:'知識情報'}[n]||''));
}
for(const a of document.querySelectorAll('.info a[data-source]')){
 if(a.dataset.source==='34'||a.dataset.source==='39')continue;
 const extra={1:'共テ 休み',4:'共テ 模試 直前 成績 復習',5:'共テ',6:'高2 高校2年生 高二 高校二年生',11:'忘れ物',23:'保護者 親 子供',31:'学費 無償化 大阪府',33:'高1 高2 高一 高二',34:'英語対策 勉強法',39:'学習の４段階 勉強法',38:'志願書 志望動機',40:'配点 共テ',41:'志願書'}[a.dataset.source]||'';
 addEntry(a.href,a.textContent.trim(),a.dataset.unit,extra);
}

const menu71=new Map();
for(const a of document.querySelectorAll('#readerIndex .topics70 a, #readerIndex .more70 a, #readerIndex .other70 a')){
 const url=a.getAttribute('href'),name=a.textContent.trim();
 const group=a.closest('.topic70')?.querySelector('h2')?.textContent || a.closest('.more70>div')?.querySelector('h2')?.textContent || '受験ツール';
 const e=content.find(x=>x.href===url);
 if(e){e.key+=' '+norm(name)+' '+norm(group);e.label=name;e.category=group}
 else addEntry(url,name,group);
 menu71.set(norm(name),url);
}
for(const d of document.querySelectorAll('#subjects71 details[data-tags]')){
 const subject=d.querySelector('b').textContent;
 addEntry('#'+d.id,subject+'の勉強法','科目別の勉強法',d.dataset.tags+' 参考書 おすすめ 教材 問題集 いつから '+(d.id==='learn-math'?'青チャート 標準問題精講 ':'')+subject+'対策 '+subject+' 勉強 学習 受験 対策');
}
addEntry('#border72','共通テストのボーダー','入試情報','ボーダーライン 予想 得点率 共通テスト 何割 河合塾 偏差値');
const keywords71={
 '#study':'何から 何から始める いつから やること 受験 いつ 何をすればいい 学年別 高一 高二 高三 高1から 高2から 高3から 高1の勉強法 高2の勉強法 高3の勉強法 高校生 受験準備 受験勉強 スケジュール',
 '#strategy69':'合格点 必要な点 受験戦略',
 '#parents':'声かけ 模試後の声かけ 模試結果 声をかける 子供 見せてくれない 親の対応 家庭 サポート',
 '#family':'保護者の方へ 保護者向け 保護者ページ 親のサポート 付き添い',
 '#admission':'出願期間 出願締切 出願日 出願手続き 出願方法 出願書類 入試日 入試カレンダー 一般入試 申込期間 何月 試験日 日程出願',
 '#simulate':'得点換算 共通テスト点数換算 換算方法 圧縮 換算点 計算方法',
 '#compare':'志望先の配点比較 配点比較 比較表 学部比較 配点を比較 2つの志望先の配点を比べる',
 '#subject':'科目配点 学部別入試科目 配点一覧 受験科目 入試科目と配点 学部別 配点表',
 '#english70':'単語帳 英文解釈 教材 参考書 おすすめ 問題集 英語 勉強 英語の勉強法 勉強方法 読解 長文読解 英語長文',
 '#steps70':'学習の4段階 4段階 勉強の4段階',
 '#club':'部活両立 部活と勉強 部活と受験勉強',
 '#beforetest':'定期試験 テスト対策 定期テストと受験勉強',
 '#venue':'試験会場と宿泊 ホテル 宿 試験場',
 '#tuition':'授業料 費用 無償 いつ支払う',
 'https://oubijuku-omu.com/kyori':'二次試験 あと何点 必要点 何点必要 二次試験で何点必要',
 'https://oubijuku-omu.com/gyakusan':'逆算メーター 受験計画',
 'https://oubijuku-omu.com/shindan':'学部学科診断 学部診断'
};
const chooser71=$('uni71');
function profile71(){
 document.querySelectorAll('#criteria71 [data-profile]').forEach(p=>p.hidden=p.dataset.profile!==chooser71.value);
}
chooser71.addEventListener('change',profile71);
profile71();
const faculties71=[...chooser71.options].filter(o=>o.value).map(o=>{
 const text=o.textContent.split('（')[0], key=o.value;
 const variants={systems:'知識情報システム 環境社会システム 教育福祉 心理学類',biz:'商業科等対象 商業科 簿記',town:'都市学科',eng:'機械工学 電子物理 応用化学 化学バイオ マテリアル',med:'医学科 医学部医学科',rehab:'リハビリ 理学療法 作業療法',sci:'物理学科 地球学科 生物化学科 化学科 生物学科',agri:'応用生物科学 生命機能化学 緑地環境科学',life:'食栄養 人間福祉 居住環境'};
 return {key,text,terms:[text,...(variants[key]||'').split(' ').filter(Boolean)]};
});
for(const e of content){
 e.key+=' '+norm(keywords71[e.href]||'');
 if(e.href==='#recommend')e.key+=' 法学部 文学部 '+faculties71.flatMap(f=>f.terms).join(' ');
}
function inferFaculty71(){
 const q=norm(findBox.value);
 const matches=faculties71.filter(f=>f.terms.some(t=>q.includes(t)));
 const preferred=matches.find(f=>f.terms.slice(1).some(t=>q.includes(t))&&['town','biz','rehab','med'].includes(f.key));
 const longest=matches.sort((a,b)=>b.text.length-a.text.length)[0];
 if(preferred)return preferred.key;
 if(longest&&matches.filter(x=>x.text===longest.text).length===1)return longest.key;
 return '';
}


const degree73=[{"n":12,"label":"経済学部","g":0,"rows":[["前期","","603.00","925","65.2","3.6","3.1",0],["後期","高得点選抜","393.25","475","82.8","8.1","5.8",1],["後期","ユニーク選抜","324.00","475","68.2","5.7","4.5",1]]},{"n":13,"label":"商学部","g":0,"rows":[["前期","","702.90","1,025","68.6","3.3","2.9",0],["後期","","504.00","600","84.0","6.5","6.5",1]]},{"n":14,"label":"文学部","g":0,"rows":[["前期","","615.00","875","70.3","3.8","3.6",0],["後期","","667.25","875","76.3","11.2","5.3",0]]},{"n":15,"label":"法学部","g":0,"rows":[["前期","","1,097.50","1,550","70.8","2.8","2.6",0],["後期","","313.70","490","64.0","20.3","4.7",0]]},{"n":16,"label":"医学部 医学科","g":1,"rows":[["前期","","1,202.75","1,575","76.4","2.8","2.5",0]]},{"n":18,"label":"医学部 リハビリテーション学科 理学療法学専攻","g":1,"rows":[["前期","","945.50","1,250","75.6","4.8","4.1",0],["後期","","非公表","","","28.5","6.0",0]]},{"n":19,"label":"医学部 リハビリテーション学科 作業療法学専攻","g":1,"rows":[["前期","","899.50","1,250","72.0","3.9","3.0",0],["後期","","非公表","","","21.0","7.5",0]]},{"n":17,"label":"看護学部","g":1,"rows":[["前期","","864.50","1,350","64.0","3.1","2.3",0],["後期","","710.00","1,000","71.0","10.4","2.1",0]]},{"n":20,"label":"理学部 数学科","g":2,"rows":[["前期","","620.50","975","63.6","3.3",null,0],["後期","","841.00","1,025","82.0","20.5","9.1",0]]},{"n":21,"label":"理学部 物理学科","g":2,"rows":[["前期","","615.50","975","63.1","3.3",null,0],["後期","","651.50","800","81.4","15.8","4.7",0]]},{"n":22,"label":"理学部 化学科","g":2,"rows":[["前期","","607.25","975","62.3","2.7",null,0],["後期","","846.55","1,030","82.2","9.2","3.6",0]]},{"n":23,"label":"理学部 生物学科","g":2,"rows":[["前期","","614.00","975","63.0","3.2",null,0],["後期","","759.50","1,000","76.0","19.1","5.9",0]]},{"n":24,"label":"理学部 生物化学科","g":2,"rows":[["前期","","619.50","975","63.5","3.7",null,0],["後期","","842.50","1,050","80.2","11.8","3.2",0]]},{"n":25,"label":"理学部 地球学科","g":2,"rows":[["前期","","605.75","975","62.1","3.0",null,0],["後期","","非公表","","","9.0","3.8",0]]},{"n":26,"label":"工学部 機械工学科","g":3,"rows":[["前期","","804.50","1,220","65.9","3.2",null,0],["中期","","584.08","910","64.2","10.5",null,0]]},{"n":27,"label":"工学部 航空宇宙工学科","g":3,"rows":[["前期","","852.10","1,220","69.8","5.8",null,0],["中期","","631.56","910","69.4","22.8",null,0]]},{"n":28,"label":"工学部 海洋システム工学科","g":3,"rows":[["前期","","792.45","1,220","65.0","3.1",null,0],["中期","","579.54","910","63.7","6.7",null,0]]},{"n":29,"label":"工学部 情報工学科","g":3,"rows":[["前期","","833.55","1,220","68.3","5.6",null,0],["中期","","612.81","910","67.3","22.3",null,0]]},{"n":30,"label":"工学部 電気電子システム工学科","g":3,"rows":[["前期","","809.70","1,220","66.4","2.6",null,0],["中期","","587.46","910","64.6","10.3",null,0]]},{"n":31,"label":"工学部 電子物理工学科","g":3,"rows":[["前期","","793.55","1,220","65.0","2.6",null,0],["中期","","576.87","910","63.4","8.8",null,0]]},{"n":32,"label":"工学部 応用化学科","g":3,"rows":[["前期","","789.55","1,220","64.7","2.9",null,0],["中期","","585.16","910","64.3","16.1",null,0]]},{"n":33,"label":"工学部 化学工学科","g":3,"rows":[["前期","","795.65","1,220","65.2","1.9",null,0],["中期","","563.71","910","61.9","9.9",null,0]]},{"n":34,"label":"工学部 化学バイオ工学科","g":3,"rows":[["前期","","782.45","1,220","64.1","2.9",null,0],["中期","","596.66","910","65.6","17.7",null,0]]},{"n":35,"label":"工学部 マテリアル工学科","g":3,"rows":[["前期","","790.95","1,220","64.8","3.3",null,0],["中期","","558.66","910","61.4","9.7",null,0]]},{"n":36,"label":"工学部 建築学科","g":3,"rows":[["前期","","828.60","1,220","67.9","4.7",null,0],["中期","","662.85","910","72.8","69.3",null,0]]},{"n":37,"label":"工学部 都市学科","g":3,"rows":[["前期","","803.30","1,220","65.8","2.9",null,0],["中期","","624.19","910","68.6","30.3",null,0]]},{"n":38,"label":"農学部 応用生物科学科","g":4,"rows":[["前期","","661.00","1,075","61.5","4.3","3.9",0],["後期","","546.00","925","59.0","7.1","1.5",0]]},{"n":39,"label":"農学部 生命機能化学科","g":4,"rows":[["前期","","688.25","1,075","64.0","4.1","3.4",0],["後期","","734.50","950","77.3","7.6","3.3",0]]},{"n":40,"label":"農学部 緑地環境科学科","g":4,"rows":[["前期","","653.50","1,075","60.8","3.9","3.3",0],["後期","","616.50","750","82.2","5.4","3.4",1]]},{"n":41,"label":"獣医学部","g":4,"rows":[["前期","","1,102.00","1,550","71.1","3.8","3.4",0]]},{"n":42,"label":"生活科学部 食栄養学科","g":5,"rows":[["前期","","639.13","975","65.6","3.9","2.9",0]]},{"n":43,"label":"生活科学部 居住環境学科","g":5,"rows":[["前期","","551.25","825","66.8","2.9","2.6",0]]},{"n":44,"label":"生活科学部 人間福祉学科","g":5,"rows":[["前期","","575.25","825","69.7","4.2","3.3",0]]},{"n":45,"label":"現代システム科学域 知識情報システム学類","g":6,"rows":[["前期","","583.25","950","61.4","3.0","2.7",0]]},{"n":46,"label":"現代システム科学域 環境社会システム学類","g":6,"rows":[["前期","英・国型","630.75","875","72.1","8.6","7.8",0],["前期","理・数型","565.50","825","68.5","4.0","3.7",0]]},{"n":47,"label":"現代システム科学域 教育福祉学類","g":6,"rows":[["前期","","562.25","875","64.3","2.3","2.3",0]]},{"n":48,"label":"現代システム科学域 心理学類","g":6,"rows":[["前期","英・国型","597.20","810","73.7","5.8","5.6",0],["前期","理・数型","560.05","810","69.1","3.5","3.4",0]]},{"n":49,"label":"現代システム科学域 学域単位募集","g":6,"rows":[["前期","英・数型","非公表","","","4.6","4.6",0],["前期","英・国型","非公表","","","9.2","8.6",0],["前期","英・小論型","非公表","","","2.4","2.4",0],["前期","理・数型","非公表","","","7.0","6.0",0],["後期","","728.00","950","76.6","4.1","1.7",0]]}];
const first72=(a)=>content.find(e=>e.href===a);
const day73={'前期':'E','中期':'M','後期':'L'};
const dayPage73={'前期':'#results72','中期':'#mid73','後期':'#late73'};
const extra73={12:['経済学科'],15:['法学科'],16:['医学部医学科','医学科','医学部医','医医'],17:['看護学科','看護'],18:['理学療法','リハビリ'],19:['作業療法','リハビリ'],29:['情報工'],41:['獣医学科','獣医'],45:['知識情報'],49:['学域単位','学域一括']};
const subjects73=[[/数学|青チャート|標準問題精講|数[123ⅰⅱⅲabc]/,'#learn-math'],[/英語|英作文|英単語|英長文|英文解釈/,'#english70'],[/国語|古文|漢文|現代文/,'#learn-japanese'],[/物理/,'#learn-physics'],[/化学/,'#learn-chemistry'],[/生物/,'#learn-biology'],[/地学/,'#learn-earth'],[/歴史|日本史|地理|社会|公民|世界史/,'#learn-society'],[/情報/,'#learn-informatics']];
const byName73=q=>{
 const found=degree73.map(d=>{
  const [dept,...fields]=d.label.split(' ');
  const faculty=dept.replace(/学(部|域)$/,'');
  const head=q.includes(dept)?dept.length:(faculty.length>=2&&q.includes(faculty)?faculty.length:0);
  const options=[...fields,...fields.map(x=>x.replace(/学科$|学類$|学専攻$/,'')),...(extra73[d.n]||[])];
  const sub=Math.max(0,...options.filter(x=>x.length>=2&&q.includes(x)).map(x=>x.length));
  const score=q.includes(norm(d.label))?1000+norm(d.label).length:sub?sub*20+head:head;
  return {d,score};
 });
 const best=Math.max(...found.map(v=>v.score));
 return found.filter(v=>v.score===best).map(v=>v.d);
};
function year73(q){
 const years=[...q.matchAll(/(?:20\d{2}|令和\d{1,2}|r\d{1,2})|(?:^|[^\d])(\d{2})(?=年)/g)].map(m=>m[1]?2000+Number(m[1]):/令和|r/.test(m[0])?2018+Number(m[0].replace(/令和|r/,'')):Number(m[0]));
 return [...new Set(years)];
}
function scoreResults73(q){
 const terms=Object.keys(day73).filter(x=>q.includes(x));
 const term=terms.length===1?terms[0]:'';
 const clean=q.replace(/大阪公立大学|大阪公立大|公立大|大公大|omu|[0-9]{4}年度?/g,'');
 const items=schools74(clean);
 const none=items.length===degree73.length;
 const home=dayPage73[term]||'#results72';
 const names=none?'':items.length===1?items[0].label:items[0].label.split(' ')[0];
 const selectedTypes=['英数型','英国型','理数型','英小論型','ユニーク','高得点'].filter(x=>q.includes(x));
 const matchType=a=>!selectedTypes.length||selectedTypes.some(t=>norm(a[1]).includes(t));
 const wanted=year73(q);
 const wrong=wanted.filter(y=>y!==2026);
 
 if(wrong.length){
  const note=wrong.map(y=>y+'年度').join('・')+'の入試結果は、この教科書に掲載していません。';
  const fallback=items.length===1?'#score'+items[0].n+(term&&items[0].rows.some(r=>r[0]===term)?day73[term]:''):(!none&&items.every(x=>x.g===items[0].g)&&items.some(x=>x.rows.some(r=>r[0]===(term||'前期')))?'#dept'+day73[term||'前期']+items[0].g:home);
  return [{notice:note,label:'2026年度の結果を見る',href:fallback,category:names||'一般選抜'}];
 }
 const real=q.includes('実質倍率');
 const short=q.includes('何割')||q.includes('何%')||q.includes('得点率')||q.includes('何点')||q.includes('どれくらい');
 const summary={href:home,label:'合格最低点・倍率を学部から探す',category:'2026年度　'+(term||'一般選抜')};
 const output=[];
 for(const d of items){
  const rows=d.rows.filter(a=>(!terms.length||terms.includes(a[0]))&&matchType(a));
  if(!rows.length)continue;
  const info=rows.map(([day,type,value,full,percent,rate,actual,ct])=>{
   const p=day+(type?'・'+type:'');
   const pts=full?(ct?'共通テスト ':'総合点 ')+value+' / '+full+'点（'+percent+'%）':'最低点は非公表';
   if(real)return p+'　'+(actual?'実質倍率 '+actual+'倍':'実質倍率の掲載なし');
   return p+'　'+pts+'　志願倍率 '+rate+'倍';
  });
  const url='#score'+d.n+(term?day73[term]:'');
  output.push({label:d.label,category:'学部別入試情報',href:url,info,real,kind:selectedTypes.length?rows[0][1]:''});
 }
 if(!output.length){
  const available=items.length===1?items[0].rows.map(r=>r[0]):[];
  const label=[...new Set(available)].join('・');
  return [{notice:(names||'ご指定の条件')+'の'+(term?term+'の':'指定した方式の')+'結果は掲載していません。',label:label?label+'の結果を見る':'2026年度の入試結果一覧を見る',category:'2026年度',href:label?'#score'+items[0].n:'#results72'}];
 }
 if(none&&!selectedTypes.length){
  if(short)summary.notice='合格最低点の得点率は過去の目安です。志望学科と日程を選んでください。';
  return [summary,...output];
 }
 if(output.length>5&&items.every(d=>d.g===items[0].g)){
  const key=term||'前期';
  output.unshift({label:names+'の結果を一覧で比較する',category:'2026年度　'+key,href:'#dept'+day73[key]+items[0].g});
 }
 if(short&&!real){
   let ranges=[];
   if(items.length>1)for(const day of Object.keys(day73)){
    if(terms.length&&!terms.includes(day))continue;
    const rates=items.flatMap(d=>d.rows.filter(r=>r[0]===day&&r[4]&&matchType(r)).map(r=>Number(r[4])));
    if(rates.length&&!items.some(d=>d.rows.some(r=>r[0]===day&&r[7]&&matchType(r)))){const lo=Math.min(...rates),hi=Math.max(...rates);ranges.push(day+' '+lo.toFixed(1)+(hi===lo?'':'～'+hi.toFixed(1))+'%')}
   }
   output[0].notice=ranges.length?'2026年度 '+names+'の総合点の最低得点率は、'+ranges.join('、')+'です。学科によって異なります。':(items.some(d=>d.rows.some(r=>(!term||r[0]===term)&&r[4]))?'得点率は過去の合格最低点を満点で割った値です。':'この区分の合格最低点は非公表です。');
 }
 return output;
}

// 第75案　目次を共通の入口にし、検索では学年や点数の種類まで絞り込む。
const levels74=['高１','高２','高３・既卒'];
const subjectList74=[
 ['math','数学',/数学|数[123abciv]|青チャート|標準問題精講|二次関数|平方完成|微積|場合数|ベクトル/],
 ['english','英語',/英語|英単語|英文|英作|長文|単語帳|リーディング|英長文/],
 ['japanese','国語',/国語|古典|古文|漢文|現代文/],
 ['physics','物理',/物理|力学|運動方程式/],
 ['chemistry','化学',/化学|モル|中和/],
 ['biology','生物',/生物|遺伝/],
 ['earth','地学',/地学|地層/],
 ['society','地歴・公民',/世界史|日本史|地理|歴史|社会|公民|倫理|政経|政治経済|公共|地歴/],
 ['informatics','情報',/情報|アルゴリズム|プログラミング/]
].map(([id,label,test])=>{const href=id==='english'?'#english70':'#learn-'+id;
 return {id,label,test,href,goals:Array.from($(href.slice(1)).querySelectorAll('.goals73 dd'),el=>el.textContent)}
});
const result74=(href,label,category,blurb='')=>({href,label,category,blurb});
const distance74='https://oubijuku-omu.com/kyori';
const plan74=g=>g?result74('#plan74-'+g,levels74[g-1]+'の学習計画','合格法'):first72('#study');
function learning74(q){
 if(/推薦|総合型|保護者|親|子ども|子供|声かけ|定期テスト|定期試験|中間テスト|期末|部活|クラブ|料金|月謝|通塾|学費|入塾|講師|オンライン|online|学校生活|試験会場|出願|募集要項/.test(q))return null;
 const gr=Number(q.match(/高([123])/)?.[1])||(/浪人|既卒/.test(q)?3:0);
 const stripped=q.replace(/知識情報(?:システム)?(?:学類)?|情報工(?:学科)?|[一-龥]{2,8}学科|現代システム科学域|入試情報/g,'');
 const sub=subjectList74.filter(s=>s.test.test(stripped)).sort((a,b)=>stripped.search(a.test)-stripped.search(b.test));
 const work=/勉強|学習|参考書|問題集|やり方|仕方|教材|苦手|解き方|解けな|読めな|できない|伸びな|上がら|復習|計画|対策|どうすれば|始め|何から|いつから|何を|今から|長文|単語|時間が足り|時間配分|青チャート|標準問題精講|英作|二次関数|解釈|読解|暗記|何したら|間に合|やること|どうしたら|スケジュール|覚え/.test(q);
 const mock=/[abcde]判定|模試.*(悪|失敗|伸び|上がら|振り返|復習|やり直|返って|落ちた|判定|見直)|成績.*(悪|下が|伸び)/.test(q);
 if(/配点|ボーダー|最低点|倍率|何点満点|入試科目|受験科目|換算|入試日程|合格者数|受験者数/.test(q))return null;
 if(mock){
  const out=[result74('#mock74','模試の判定が悪かったら、まずどこを直す？','模試の見直し','間違えた問題を一つ選び、知識・解き方・時間のどこで失点したかを確かめます。')];
  if(sub.length)out.push(result74(sub[0].href,sub[0].label+'の勉強法','科目別の勉強法'));
  return [...out,plan74(gr)];
 }
 if(/共通テスト.*(失敗|しくじ|挽回|逆転|こけ|コケ|うまくいか|悪かった)/.test(q))return null;
 if((work||gr)&&sub.length&&!/何割|何点|必要点|共通テスト.*点数|合格ライン/.test(q)){
  const lessons=sub.map(x=>{
   const english=x.id==='english'&&/長文|読解|リーディング/.test(q);
   const title=english?'英語長文の読み方と時間配分':x.label+'の勉強法';
   const blurb=english?'時間を計らずにもう一度読み、読めない一文があるのか、時間が足りないのかを切り分けます。':gr?x.goals[gr-1]:'教材の使い方と、高１から受験期までの目標を学年別に確認できます。';
   return result74(gr?'#goal74-'+x.id+'-'+gr:x.href,title,gr?levels74[gr-1]+'　科目別の勉強法':'科目別の勉強法',blurb)
  });
  return [...lessons,plan74(gr)];
 }
 if(gr&&(work||/^高[123]$|^浪人生?$|^既卒生?$|模試/.test(q))&&!/勉強時間|逆算メーター|冬|過去問|共通テスト.*(失敗|足りな|取れな)/.test(q))return [plan74(gr),first72('#subjects71')];
 return null;
}
const aliases74={
 12:['経済'],16:['医医','医学部医'],17:['看護'],18:['理療','理学療法'],19:['作療','作業療法'],
 26:['機械工','機械'],27:['航空宇宙','航空'],28:['海洋システム','海洋'],29:['情工','情報工','工学部情報','工情報'],
 30:['電気電子','電電','電気システム'],31:['電子物理','電物'],32:['応化'],33:['化工'],34:['化バイ','化学バイオ'],35:['マテリアル','マテ工'],
 36:['建築'],37:['都市工','工学部都市'],38:['応生'],39:['生命機能'],40:['緑地'],41:['獣医'],42:['食栄養'],43:['居住環境'],44:['人間福祉'],45:['知情','知識情報','現シス情報'],46:['環境社会','環社'],47:['教育福祉','教福'],48:['心理'],49:['学域一括','学域単位']
};
for (const [n,words] of Object.entries(aliases74))extra73[n]=[...(extra73[n]||[]),...words];
function normal74(q){
 return q.replace(/高(?:校)?第?([一二三1-3])年?(?:生(?!物(?!理)))?/g,(_,x)=>'高'+({一:1,二:2,三:3}[x]||x))
 .replace(/共通テストスト/g,'共通テスト').replace(/共通試験|共通テスト試験|共通テ(?!スト)|きょうて/g,'共通テスト')
 .replace(/大阪公立大学|大阪公立大|大阪公大|阪公大|公立大|大公大|omu/g,'')
 .replace(/最低合格点|合格者最低(?:得)?点|最低得点|最低ライン|さいていてん/g,'最低点')
 .replace(/なんてん/g,'何点').replace(/なんわり/g,'何割').replace(/何パーセント|何パー/g,'何%')
 .replace(/個別学力検査|個別試験|個別テスト|二次試験|2次試験/g,'二次')
 .replace(/現シス(?!情報)|現代システム(?!科学域)/g,'現代システム科学域');
}

function schools74(q){
 const key=q.replace(/202[0-9]年度?/g,'').replace(/工学部(?:前期|中期)?情報(?!学|工)/g,'工学部情報工');
 if(/(^|一般選抜)工(?:前期|中期|後期|学部|最低点|配点|何割|何点|倍率)/.test(key)&&!key.includes('工学部'))return degree73.filter(x=>x.g===3);
 if(/(理学部|工学部|農学部|医学部|生活科学部|現代システム科学域|現シス)(情報|数学|物理|化学|生物|地球|都市)(?=学科|学類|前期|中期|後期|最低点|倍率|合格|配点|共通テスト|二次|$)/.test(key)){
  const f=key.match(/(理学部|工学部|農学部|医学部|生活科学部|現代システム科学域|現シス)(情報|数学|物理|化学|生物|地球|都市)/);
  const exact=degree73.filter(d=>d.label.startsWith(f[1].replace('現シス','現代システム科学域')+' '+(f[1]==='現シス'||f[1]==='現代システム科学域'?'知識':'')+f[2])&&!(f[2]==='化学'&&d.n===34));
  if(exact.length===1)return exact;
 }
 return byName73(key);
}
const terms74=q=>Object.keys(day73).filter(k=>q.includes(k));
const type74=q=>['英数型','英国型','理数型','英小論型','ユニーク','高得点'].filter(k=>q.includes(k));
const allowed74=(p,q)=> (!terms74(q).length||terms74(q).some(day=>p.includes(day)))&&(!type74(q).length||type74(q).some(k=>norm(p).includes(k)));
const spec74=(items)=>items.length===degree73.length?'':items.length===1?items[0].label:items[0].label.split(' ')[0];
let allocation74=[];
const n74=x=>x.toLocaleString('ja-JP');
const full74=(items,q)=>{
 const label=spec74(items);
 if(!label)return [result74('#subject','学部・学科を選んで配点を見る','2027年度　一般選抜'),first72('#compare')];
 const year=year73(q);
 const isOld=year.length===1&&year[0]===2026;
 const common=q.includes('共通テスト')&&!/総合|合計/.test(q),secondary=q.includes('二次')&&!/総合|合計/.test(q);
 if(isOld&&!(common||secondary)){
  const prev=items.flatMap(d=>d.rows.filter(r=>allowed74(r[0]+r[1],q)&&r[3]).map(r=>r[0]+(r[1]?'・'+r[1]:'')+'　'+r[3]+'点満点'+(r[7]?'（共通テスト）':'（総合点）')));
  if(prev.length&&new Set(prev).size<5)return [{href:items.length===1?'#score'+items[0].n+(terms74(q).length===1?day73[terms74(q)[0]]:''):'#results72',label,category:'2026年度　満点',info:[...new Set(prev)],head:'2026年度　満点'}];
 }
 if(year.some(y=>y!==2027))return [{...first72('#subject'),label:'2027年度の科目・配点を見る',notice:'この教科書で科目ごとの配点を確認できるのは2027年度です。'}];
 const chosen=allocation74.filter(r=>items.some(d=>d.n===r[0])&&allowed74(r[1],q));
 if(!chosen.length)return [{...first72('#subject'),notice:label+'の指定された日程・方式の配点は掲載していません。'}];
 const rows=chosen.map(r=>r[1]+'　'+(common&&!secondary?'共通テスト '+n74(r[4])+'点満点':secondary&&!common?(r[5]?'二次 '+n74(r[5])+'点満点':'二次の配点なし'):'総合 '+n74(r[6])+'点満点')+(common||secondary?'':'\n'+(r[5]?'共通テスト '+n74(r[4])+'点 ＋ 二次 '+n74(r[5])+'点':'共通テストのみ'))); 
 const uniform=[...new Set(rows)];
 if(items.length>1&&chosen.some((r,i)=>chosen.some((s,j)=>i!==j&&(s[1]===r[1]&&rows[i]!==rows[j])))||uniform.length>5){
  const out=items.map(d=>full74([d],q)[0]).filter(x=>x.info);
  if(out.length)return out;
  return [first72('#subject')];
 }
 const one=items.length===1, href=one&&items[0].n===29?'#engineering':'#compare';
 return [{href,label:label+(one?'の配点':'の配点を比べる'),head:'2027年度　一般選抜の配点',info:uniform,code74:chosen[0][0]},{...result74('#simulate','自分の点数で試す','共通テストの換算'),code74:chosen[0][0]}];
};

function component74(q,items,ct,minimum){
 const picked=spec74(items),days=terms74(q),year=year73(q),wrong=year.filter(y=>y!==2026);
 const label=(picked?picked+'　':'')+days.join('・');
 const head=label.trim()||'一般選抜';
 const which=ct?'共通テスト':'二次試験';
 const separate=which+'単独の最低点';
 const border=result74('#border72','共通テストの予想ボーダーを見る','目標の目安','河合塾が合格の可能性を50％と予想する得点率です。');
 const sim={...result74('#simulate','自分の点数を志望学科の配点に換算する','2027年度　共通テスト'),code74:picked&&items.length===1?items[0].n:null};
 const left=result74('#recover73','二次であと何点必要かを計算する方法','合格法','目標の総合点から、換算後の共通テストの点数を引きます。');
 const tool=result74(distance74,'合格までの距離メーターで試す','二次の目標点');
 const all=items.flatMap(d=>d.rows.filter(r=>allowed74(r[0]+r[1],q)).map(r=>({d,r})));
 if(minimum&&wrong.length)return [{href:'#results72',label:'2026年度の入試結果を見る',category:'一般選抜',notice:wrong.map(x=>x+'年度').join('・')+'の最低点は、この教科書に掲載していません。'}];
 if(!all.length)return scoreResults73(q);
 if(!minimum){
  if(ct&&/換算|圧縮|自己採点|計算/.test(q))return [sim,border];
  if(!ct)return [left,tool,sim];
  return [{...border,category:head,notice:'共通テストの目標は、予想ボーダーを参考にしましょう。総合点の得点率とは別の数字です。'},sim];
 }
 const rows=all.filter(a=>a.r[7]&&a.r[3]);
 if(ct&&rows.length){
  const res=[];
  for(const d of items){
   const rr=rows.filter(a=>a.d===d).map(a=>a.r);
   if(!rr.length)continue;
   res.push({href:'#score'+d.n+day73[rr[0][0]],kind:rr[0][1],label:d.label,head:'2026年度　共通テストの最低点',info:rr.map(r=>r[0]+(r[1]?'・'+r[1]:'')+'　'+r[2]+' / '+r[3]+'点（'+r[4]+'%）')});
  }
  if(rows.length!==all.length)res[0].notice='2026年度に共通テストの最低点を掲載している日程・方式だけを表示します。その他の区分は'+separate+'を掲載していません。';
  return [...res,border];
 }
 const explanation=(!ct&&rows.length===all.length)?'この区分の最低点は共通テストの得点です。二次試験の最低点は掲載していません。':'この教科書には'+separate+'を掲載していません。総合点の最低点からは算出できません。';
 const others=ct?[border,sim]:[left,tool];
 const fallback=items.length===1?'#score'+items[0].n+(days.length===1?day73[days[0]]:''):picked&&items.every(x=>x.g===items[0].g)?'#dept'+day73[days[0]||'前期']+items[0].g:dayPage73[days[0]]||'#results72';
 return [{...others[0],notice:'2026年度　'+head+'\n'+explanation},others[1],result74(fallback,rows.length?'合格最低点・倍率を見る':'総合点の最低点・倍率を見る','2026年度　一般選抜')];
}
function resolve74(q,original){
 const key=normal74(q);
 if(!key||/推薦|総合型|学校長/.test(key))return resultsFor72(q,original);
 if(/学費|通塾|オンライン|料金|月謝|出願|保護者|面談|入会金|体験|授業料/.test(key)&&!/最低|合格点|何点|何割/.test(key))return resultsFor72(q,original);
 const study=learning74(key);
 if(study)return study;
 const ct=key.includes('共通テスト'),secondary=/二次(?!関数)|個別(?!指導)/.test(key);
 const min=/最低|合格点|入試結果|合格ライン/.test(key);
 const full=/何点満点|満点|点満点|配点(?:は|って)?(?:何点|いくつ)?$|何点配点|何点中|配点内訳|配点合計|総配点/.test(key);
 const total=/総合点|合計点|総点|合わせた|合算|あわせて|合計で|合計何点|共通テスト[+＋と]二次(?:合計|合算)|共通テスト[+＋]二次|二次[+＋]共通テスト/.test(key);
 const items=schools74(key);
 const unit=spec74(items);
 const two=/比べ|比較|併願/.test(key);
 if(min&&(ct||secondary)&&!total){
  if(ct&&secondary)return [{...first72('#results72'),notice:'総合点から、共通テストと二次試験それぞれの最低点を求めることはできません。'},first72('#border72'),first72(distance74)];
  return component74(key,items,ct,true);
 }
 if(min&&!/換算|差し引|あと何点|逆算|目標まで/.test(key))return scoreResults73(key);
 if(two&&/配点|日程|科目/.test(key))return [first72('#compare'),first72('#subject')];
 if(full&&!min&&!/倍率|比較|ずつ|換算|科目別|教科別|学部別|英語|数学(?!科)|教科|入試科目|比べ|国語|理科|テスト情報/.test(key)&&(unit||/満点/.test(key)))return full74(items,key);
 if(ct&&/失敗|ミス|悪かった|取れな|とれな|足りな|挽回|逆転|うまくいか|しくじ|こけ|コケ/.test(key)&&!min)return [result74('#recover73','共通テストの後、二次で何点必要かを考える','合格法'),first72('#simulate'),first72(distance74)];
 if(/ボーダー/.test(key)&&!min)return [first72('#border72'),first72('#simulate')];
 if((ct||secondary)&&!total&&!/倍率|合格者数|志願者数|受験者数|入試科目|教科別|満点|配点.*科目/.test(key)&&(min||/何点|何割|何%|得点率|得点目安|目標点|何点必要|必要な点|どれくらい|どのくらい|何点とれば|換算|圧縮|自己採点|どれだけ|受かる|合格目安|点数|足切り/.test(key))){
  if(/足切り/.test(key))return [{...first72('#admission'),notice:'第一段階選抜の条件は志望学科の募集要項で確認してください。'}];
 
  return component74(key,items,ct&&!(secondary&&/あと|必要|挽回|二次で|二次は/.test(key)),min);
 }
 if(/何点満点|総配点/.test(key)&&!/英語|数学(?!科)|理科|国語/.test(key))return full74(items,key);
 if(unit&&/配点|入試科目|受験科目|何が必要|満点/.test(key)&&!/日程変更|換算|比べ|比較/.test(key)){
  if(items.length===1)return [{href:items[0].n===29?'#engineering':'#compare',code74:items[0].n,label:unit+'の科目・配点',category:'2027年度　一般選抜'},first72('#subject')];
  return [first72('#subject'),first72('#compare')];
 }
 if(/合格者数|受験者数|志願者数|募集人員/.test(key)&&!/倍率|最低点|配点/.test(key)&&!year73(key).some(y=>y!==2026)){
   const what=key.match(/合格者数|受験者数|志願者数|募集人員/)[0];
   if(what!=='募集人員'||key.includes('2026')){
    const found=scoreResults73(key);
    if(found.some(x=>x.info))return counts74(found,what,key);
   }
 }
 if(/模試.*判定/.test(key))return [result74('#mock74','模試の答案を次の勉強に生かす','模試の見直し'),first72('#study')];
 if(!original.length&&unit&&items.length===1&&!/最低点|満点|何点|何割|倍率|入試結果|何%|得点率|難易度|合格点|ボーダー|入試成績|受かる|難し|合格ライン|年度|20[0-9]{2}/.test(key)&&key.length<=norm(unit).length){
  return [{href:items[0].n===29?'#engineering':'#compare',label:unit+'の配点',category:'2027年度',code74:items[0].n},result74('#score'+items[0].n,unit+'の合格最低点・倍率','2026年度')];
 }
 return resultsFor72(key,original);
}
function counts74(found,what,q){
 const k=what.slice(0,2);
 const out=found.filter(a=>a.info).map(a=>{
  const rows=[...$(a.href.slice(1)).querySelectorAll('.part73')].filter(p=>allowed74(p.querySelector('h3').textContent,q));
  const info=rows.map(p=>p.querySelector('h3').textContent+'　'+([...p.querySelectorAll('p span')].find(el=>el.textContent.startsWith(k+' '))?.textContent||what+'の掲載なし'));
  return {...a,info,head:'2026年度　'+what,notice:''};
 });
 if(out.length>5&&out.every(r=>r.info.every(t=>t.includes('掲載なし'))))return [{...found[0],label:'募集人員・志願者数・合格者数を確認する',category:'2026年度　一般選抜',notice:'この教科書には、ご指定の区分の'+what+'を掲載していません。',info:null}];
 if(out.length>5)return [{...found[0],label:'学部・学科を選んで'+what+'を見る',category:'2026年度　一般選抜',notice:'',info:null},...out];
 return out;
}

function resultsFor72(q,original){
 const ranked=link=>[first72(link),...original.filter(e=>e.href!==link)].filter(Boolean);
 const subj=subjects73.find(a=>a[0].test(q))?.[1];
 const study=/いつから|何から|なにから|どうやって|どうしたら|何を|どこから|始め|受験勉強|勉強計画|やること|間に合|間にあ|今から|今すべき|今やる|今やれば|どうすれば|いつまで|参考書|おすすめ|お勧め|問題集|教材|青チャート|標準問題精講/.test(q);
 if(/(保護者|親).*学費|学費.*(親|保護者)/.test(q))return ranked('#tuition');
 if(/推薦|総合型|学校長/.test(q)){
  if(/両立|並行|一般(選抜|入試|受験)?と|と一般/.test(q)&&q.includes('推薦'))return [{href:'#balance71',label:'推薦と一般入試の勉強を両立するには',category:'学校推薦型選抜'},first72('#recommend')];
  if(/法学部|文学部/.test(q)&&q.includes('推薦'))return [{...first72('#recommend'),label:'一覧にない学部の推薦を確認する',category:'学校推薦型選抜'}];
  if(/最低点|倍率|何割|何点/.test(q))return [{...first72(q.includes('総合型')?'https://oubijuku-omu.com/articles/sogogata':'#recommend'),notice:'この教科書の合格最低点・倍率は、一般選抜が対象です。'}].filter(x=>x.href);
  return original;
 }
 if(year73(q).length&&!/配点|科目|入試日程|出願|学習|勉強|ボーダー|計画|過去問|推薦|大学生活|共通テスト対策|カレンダー|募集要項/.test(q))return scoreResults73(q);
 if(/ボーダー|共通テスト.*(何割|何%|なんわり)/.test(q)&&!/最低点|倍率/.test(q))return ranked('#border72');
 if(/(二次|個別試験).*(何点|必要点|あといくつ)/.test(q)&&!q.includes('最低点'))return ranked('https://oubijuku-omu.com/kyori');
 if(/最低点|最低得点|最低合格点|倍率|何割|なんわり|何%|なんてん|何点|合格点|合格ライン|受かる|合格者数|志願者数|受験者数|入試結果|入試成績|得点率|難しい|難易度|どれぐらい難|どれくらい難/.test(q)&&!/何点満点|ずつ|どの科目で|模試で失敗|間に合|勉強時間|何点配点/.test(q)){
   const items=scoreResults73(q);
   if(/難し|難易度/.test(q)&&!items[0].notice){items[0].notice='難易度を知るには、過去の最低点と予想ボーダーをあわせて確認しましょう。';items.splice(1,0,first72('#border72'))}
   return items;
 }
 if(/共通テスト.*(失敗|ミス|悪かった|取れな|とれな|足りな|挽回|逆転|うまくいか|しくじ|こけ|コケ)/.test(q))return [{href:'#recover73',label:'共通テストの後、二次で何点必要かを考える',category:'合格法'},first72('#simulate'),first72('https://oubijuku-omu.com/kyori')];
 if(study&&subj&&!/学部|学科|出願|募集|入試日程|学費/.test(q))return ranked(subj);
 if(/参考書|問題集|教材|おすすめ本|お勧め本/.test(q))return ranked('#subjects71');
 if(study&&!/部活|定期|出願|募集|入試日程|学費|保護者|無償|推薦/.test(q))return ranked('#study');
 return original;
}

// 第75案。入試の条件を保ったまま、選んだ記事まで移動する。
const r75=result74;
const grades75=['根拠を説明できるか、正解した問題で確かめます。','時間があれば取れた問題を探し、解く順番を見直します。','配点と答案を並べ、次に伸ばす単元を一つに絞ります。','手が止まった一行を見つけ、教科書の例題まで戻ります。','最初の設問から解き直し、次の２週間の課題を決めます。'];
const paths75=[['edu','教育福祉学類',/教育福祉|教福/],['sea','海洋システム工学科',/海洋/],['city','都市学科',/都市/],['med','医学科',/医学科|医学部医|医医|^医学部(?!リハ)/]];
const isFamily75=q=>/保護者|父親|母親|お母さん|お父さん|親(?!族)|家族|家庭で|息子|娘|子ども|子供|こども|声かけ|声をかけ|声を掛け|なんて言|何て言|見守り/.test(q);
const current75=q=>year73(q).every(y=>y===2027);
const choice75=()=>r75('#choice75','学校推薦型と総合型の違い','2027年度　入試情報','学校長の推薦が必要な学校推薦型と、学科・学類ごとに出願条件が異なる総合型を見比べます。');
const types75=q=>{
 const ao=/総合型|総合選抜|ao入試|^ao$|自己推薦/.test(q), rec=/推薦|学校長|評定平均/.test(q)&&!q.includes('自己推薦');
 const option=paths75.find(x=>x[2].test(q));
 const link=r75(option?'#ao75-'+option[0]:'#ao75',option?option[1]+'の出願条件':'総合型選抜の出願条件・実施学科','2027年度　総合型選抜',option?$('ao75-'+option[0]).querySelector('p').textContent:'教育福祉学類、海洋システム工学科、都市学科、医学科の条件を確認できます。');
 const school=r75('#recommend','学校推薦型選抜の出願条件・評定・日程','2027年度　学校推薦型選抜');
 if(ao&&rec)return [choice75(),school,link];
 if(!current75(q)&&(ao||rec))return [{...choice75(),notice:'この教科書に載っているのは2027年度の出願条件です。志望年度の募集要項を確認してください。'}];
 if(ao){
  if(/倍率|最低点/.test(q))link.notice='この教科書の合格最低点・倍率は一般選抜が対象です。';
  else if(!option&&/学部|学科|学域|学類/.test(q)&&!/実施|対象|どこ|どの|工学部$|医学部$|現代システム科学域$/.test(q))link.notice='2027年度の総合型選抜は４つの学科・学類で実施されました。';
  if(/出願|締切|いつ|日程/.test(q)&&!link.notice)link.notice='2027年度の総合型選抜は出願受付を終了しています。';
  return [link,r75('https://oubijuku-omu.com/articles/sogogata','書類と面接の準備','総合型選抜の対策'),choice75()];
 }
 if(rec&&/一般.*両立|推薦.*両立|両立|併願|並行/.test(q))return [first72('#balance71'),school];
 if(rec&&!/倍率|最低点|小論文|面接|志望理由|実績|学校推薦型選抜準備/.test(q)){
  if(/法学部|文学部/.test(q))school.notice='この案内の学部一覧にない志望先は、大学の募集要項で募集の有無をご確認ください。';
  return [school,choice75()];
 }
 return null;
};
const teach75=q=>{
 const rank=q.match(/([abcde])(?:判定|ランク|評価)/)?.[1];
 const idx='abcde'.indexOf(rank||'-');
 const talk=isFamily75(q);
 const trial=rank||/模試|判定|全統|成績表|実力テスト/.test(q);
 if(talk&&(trial||/声かけ|志望校.*変|志望校.*変更|進路相談/.test(q))){
  const silent=/見せ|言わない|黙|隠|かくす|話してくれ/.test(q);
  const change=/志望校|志望先|進路変更|変える|下げる|あきらめ/.test(q);
  const help=r75(change?'#change75':'#parent75',change?'志望校を変えるか迷ったら':'模試のあと、親はどう声をかける？','保護者の方へ',change?'模試の推移と過去問の得点、決める期限を一緒に確認します。':idx===0||idx===1?'「続けてよかった勉強は何だった？」と、次につながる工夫を聞いてみましょう。':'「一緒に見る？ 今日は聞くだけにする？」と、まず本人の希望を聞きましょう。');
  const hidden=r75('#parents','模試の結果を見せてくれないときは？','保護者の方へ');
  return silent?[hidden,help]:[help,hidden];
 }
 if(trial&&(rank||/模試.*(どう|悪|伸び|改善|復習|見直|間に合|判定|返)|判定.*(悪|下が|上が|不安|見方|対策)|^模試$/.test(q))){
  const g=Number(q.match(/高([123])/)?.[1])||(/浪人|既卒/.test(q)?3:0);
  const lesson=idx>=0?r75('#mock75-'+rank,'模試の'+['Ａ','Ｂ','Ｃ','Ｄ','Ｅ'][idx]+'判定から、今週の勉強を決める','答案の見直し',grades75[idx]):r75('#mock74','模試の判定を次の勉強に生かす','答案の見直し');
  return [lesson,plan74(g),r75('#parent75','模試後の声かけ','保護者の方へ')];
 }
 if(/部活|クラブ|引退/.test(q)&&!/推薦|倍率|入試科目/.test(q)){
  const a=r75('#club','部活と勉強を両立するには','勉強法','練習がある日と休みの日に分けて、学校の課題と復習を組みます。');
  const b=r75('#retire75','部活を引退したら、何から始める？','受験準備','空いた時間で、まず１週間、模試で失点した単元を解き直します。');
  return /引退|やめた|終わった/.test(q)?[b,a]:[a,b];
 }
 if(/物理/.test(q)&&/生物/.test(q)&&/どちら|どっち|選|迷う|悩|おすす|どれ|か生物|か物理/.test(q))
  return [r75('#science75','物理と生物、どちらを選ぶ？','理科の選択','志望先と併願先で使える科目を確認し、演習時間を比べます。'),first72('#subject')];
 if(/リスニング|聞き取れない/.test(q)&&!/配点|換算|何点|満点/.test(q))return [r75('#listen75','リスニングで聞き取れないとき','英語の勉強法','意味を知らない語と、音で気づけなかった語を分けましょう。'),first72('#english70')];
 if(/優先|どちらを先|どっちから|どの科目から/.test(q)&&!/(出願|配点比率)/.test(q))
  return [r75('#strategy69','どの科目を優先する？','配点から逆算','志望学科の配点で換算して、同じ10点が総合点にどう響くかを比べましょう。'),first72('#subjects71')];
 return null;
};
const degreeLink75=(n,term)=>n===29?(term==='中期'?'#engMid75':term==='前期'?'#engEarly75':'#engineering'):'#compare';
const keep75=(items,q)=>{
 const days=terms74(q),day=days.length===1?days[0]:'';
 const depts=schools74(q);
 return items.filter(Boolean).map(prev=>{
   const a={...prev};
   if(a.href==='#engineering')a.href=degreeLink75(29,day);
   if(a.href==='#simulate'||a.href==='#compare'){
    if(!a.code74&&depts.length===1&&!/比較|比べ/.test(q))a.code74=depts[0].n;
    if(a.code74){
     const row=allocation74.find(r=>r[0]===a.code74&&allowed74(r[1],q));
     if(row&&a.href==='#compare')a.href='#cmp75-'+allocation74.indexOf(row);
    }
   }
   if(/^#score\d+([EML])?$/.test(a.href)){
    const num=Number(a.href.match(/\d+/)[0]);
    const d=degree73.find(d=>d.n===num);
    const opts=d?.rows.filter(r=>allowed74(r[0]+r[1],q))||[];
    if(opts.length===1){
      const r=opts[0];a.href='#score'+num+day73[r[0]];
      if(r[1])a.kind=r[1];
    }
   }
   return a;
 });
};
function marks75(q){
 if(!/配点|満点|何点中|何点ですか/.test(q)||/最低|倍率|合格点|入試結果|ボーダー|何割|換算|併願|比較|科目比較|比べ/.test(q)||!current75(q))return null;
 const items=schools74(q),label=spec74(items);
 if(!label)return null;
 const list=allocation74.filter(r=>items.some(d=>d.n===r[0])&&allowed74(r[1],q));
 if(!list.length)return [{...first72('#subject'),notice:label+'には、指定された日程・方式の配点を掲載していません。'}];
 const without=q.replace(/工学部情報(?:工学科|工)?|情報工学科|知識情報システム学類|数学科|物理学科|化学科|生物学科|地球学科|理学療法学専攻|医学科|電気電子システム工学科|入試情報|理科大/g,'');
 const teach=[[/英語|外国語/,'外国語',4,3],[/数学/,'数学',2,1],[/国語/,'国語',0,0],[/理科/,'理科',3,2],[/情報(?:i|1|科目|教科)/,'情報',5,null]].filter(s=>s[0].test(without));
 if(teach.length!==1)return null;
 const [,name,ci,si]=teach[0];
 if(list.some(r=>r[8][6]||r[9][7]))return null;
 if(list.some(r=>list.some(t=>t[1]===r[1]&&(t[8][ci]!==r[8][ci]||t[9][si]!==r[9][si]))))return null;
 const p=x=>x?x+'点':'配点なし';
 const info=[...new Set(list.map(r=>{
  const a=p(r[8][ci]),b=p(r[9][si]);
  const c='共通テスト '+a,v='二次 '+b;
  return r[1]+'　'+(/二次/.test(q)&&!q.includes('共通テスト')?v:q.includes('共通テスト')&&!q.includes('二次')?c:c+' ／ '+v)
 }))];
 const row=list[0],day=terms74(q).length===1?terms74(q)[0]:'';
 return [{label:label+'　'+name+'の配点',href:degreeLink75(row[0],day),head:'2027年度　一般選抜',code74:row[0],info},first72('#subject')];
}
function resolve75(q,orig){
 const key=normal74(q).replace(/共テ/g,'共通テスト').replace(/学習方法/g,'勉強法');
 if(!/通塾|教室|月謝|受講料|入塾|料金|オンライン|online|相談予約/.test(key)){
  const special=types75(key);if(special)return special;
  const learn=teach75(key);if(learn)return learn;
  if(!/推薦|総合型|併願校|志望理由|入学金|学費|会場|宿泊|保護者/.test(key)&&/出願|願書|募集要項|試験日|入試日程|入試いつ/.test(key)){
    const dates=r75('#admission','一般選抜の出願・試験日程','2027年度　前期・中期・後期','ネット登録は１月22日10時から。出願書類は１月25日から２月３日必着です。');
    if(!current75(key)){dates.notice='この教科書の日程は2027年度です。指定年度の最新情報は大学の募集要項で確認してください。';dates.blurb='';}
    return [dates,choice75()];
  }
  if(/情報工|情工/.test(key)&&/知識情報|知情/.test(key)&&/違|比較|比べ|どっち|どちら/.test(key)){
    const mid=key.includes('中期');return [r75(mid?'#duoMid75':'#duo75','情報工学科と知識情報システム学類を比べる','2027年度　配点の比較','情報工学科は二次で数学・理科・英語、知識情報システム学類は数学・英語を使います。')];
  }
  if(!/推薦|総合型/.test(key)){
    const m=marks75(key);if(m)return keep75(m,key);
  }
 }
 return keep75(resolve74(q,orig),key);
}

// 教科書の記事本文は案内リンクや計算フォームと分けて索引化する。
const index91=[];
const gyaku91='https://oubijuku-omu.com/gyakusan';
const textKey91=s=>normal74(norm(s)).replace(/[\u3000.,，：:「」『』!！]/g,'');
function collect91(){
 for(const page of document.querySelectorAll('.page.info:not(#read):not(.detail93)')){
  const title=page.querySelector('h1')?.textContent.trim();
  if(!title)continue;
  const line=e=>e.textContent.replace(/\s+/g,' ').trim();
  const short=s=>s.length>34?s.slice(0,33)+'…':s;
  const flat=['compare','results72','subject','recommend','engineering','campus'].includes(page.id);
  let context=title,lead=page,number=0;
  for(const el of page.querySelectorAll('h1,h2,h3,summary,p,li,dt,dd,figcaption')){
    if(el.closest('.credit,.shelf,.sources,.related,.source91,nav,aside,form,button,footer,.majorindex,.from8,.pick89,select,[hidden],[aria-hidden="true"],.answer75,.focusUnit73,template,a'))continue;
    const fold=el.closest('details');
    if(fold&&!fold.id)continue;
    const text=line(el);
    if(!text||/桜灯塾|無料相談|保護者の相談|塾の案内|入塾/.test(text)||el.querySelector('a,select,button,input,table'))continue;
    const heading=el.matches('h1,h2,h3,summary');
    if(!fold&&el.matches('h2')&&!flat){
      if(!el.id)el.id='part91-'+page.id+'-'+(++number);
      el.classList.add('jump91');
      context=text;lead=el;
    }
    const target=fold||lead;
    const label=target===page?title:fold?line(fold.querySelector('summary')):context;
    const cat=first72('#'+page.id)?.label||title;
    index91.push({id:page.id,href:'#'+target.id,label:short(label),category:target===page?'教科書':short(cat),head:heading?textKey91(text):'',key:textKey91(text),group:textKey91(label+' '+title),text});
  }
 }
}
collect91();
function matches91(words){
 const terms=words.map(textKey91).filter(Boolean);
 if(!terms.length||terms.join('').length<2||terms.some(w=>w.length>45))return [];
 const scores=new Map();
 for(const x of index91){
  if(!terms.every(w=>x.key.includes(w)||x.group.includes(w))||!terms.some(w=>x.key.includes(w)))continue;
  const score=terms.reduce((n,w)=>n+(x.head===w?40:x.head.includes(w)?20:x.key.includes(w)?8:2),0);
  if((scores.get(x.id)?.score||0)>=score)continue;
  let extract='';
  if(!x.head){
    const pos=Math.max(0,x.key.indexOf(terms.find(w=>x.key.includes(w)))-12);
    extract=(pos?'…':'')+x.text.slice(pos,pos+48)+(x.text.length>pos+48?'…':'');
  }
  scores.set(x.id,{score,row:r75(x.href,x.label,x.category,extract)});
 }
 return [...scores.values()].sort((a,b)=>b.score-a.score).slice(0,4).map(x=>x.row);
}
function schoolIntent91(q){
 const k=q.replace(/河合塾|慶應義塾|慶応義塾/g,'');
 if(/桜灯塾|おうびじゅく|通塾|入塾|塾代|塾費|月謝|塾長|塾月額|塾値段|塾いくら|通い放題|塾料金|塾授業料|塾学費|塾費用|受講料|有料体験|無料相談|集団個別|個別指導|天王寺教室|体験授業|入会金|塾について|塾案内/.test(k)||/^塾$/.test(k))return true;
 if(/出願|大学|入試|選抜|無償化|検定料|奨学|授業料免除/.test(k))return false;
 return /(?:オンライン|online)(?:料金|授業料|費用|値段|受講|コース|個別|指導)|(?:料金|授業料|費用)(?:オンライン|online|塾)$|^((?:オンライン|online)|講師(?:紹介)?|マンツーマン|相談予約|保護者相談|問い合わせ|お問い合わせ)$/.test(k);
}
function schoolList91(q){
 const compare=r75('#costs','学年別に通塾とONLINEの月謝を比較','桜灯塾の料金','学年を選ぶと、月謝と初月までの費用がわかります。');
 const school=r75('#school','桜灯塾のご案内','桜灯塾','指導方針・講師・授業・実績・料金・アクセス');
 const fees=first72('#fees'),web=first72('#online3'),grad=first72('#grad43'),ask=first72('#consult');
 if(/体験/.test(q))return [r75('#trialfaq77','体験授業の時間と料金','桜灯塾'),ask];
 if(/相談|問い合|問合/.test(q))return [ask];
 if(/講師|塾長|先生/.test(q))return [first72('#staff')];
 if(/合格実績/.test(q))return [r75('#results','合格実績','桜灯塾')];
 if(/アクセス|行き方|住所/.test(q))return [r75('#access76','天王寺教室へのアクセス','桜灯塾')];
 if(/浪人|既卒/.test(q))return [grad,compare];
 if(/オンライン|online/.test(q)&&!/通塾/.test(q))return [web,compare];
 if(/通塾|通い放題|天王寺|マンツーマン|集団個別/.test(q)&&!/オンライン|online/.test(q))return /中学|高校|高[123]|中[123]|現役|通い放題/.test(q)?[fees,compare]:[fees,compare,grad];
 if(/料金|いくら|費用|価格|塾代|塾費|月額|学費|月謝|値段|授業料|受講料|入会金/.test(q))return /中学|中[123]/.test(q)?[compare,fees]:/高校|高[123]|現役/.test(q)?[compare,fees,web]:[compare,fees,web,grad];
 if(/個別指導|授業|教え方/.test(q))return [r75('#teaching','授業の進め方','桜灯塾'),school];
 if(/入塾/.test(q))return [r75('#faq77','入塾前のよくある質問','桜灯塾'),school,ask];
 return [school,compare,ask];
}
function charges91(k){
 const main=r75('#tuition','大阪公立大学の学費はいくら？','大学の学費　2027年度予定額','年間授業料は535,800円。初年度は入学料と合わせて817,800円または917,800円です（減免前）。');
 const aid=r75('#aid91','授業料の無償化の条件と申請方法','大阪公立大学の学費','府の支援を受けるには、入学後に別途申請します。');
 const resident=r75('#resident91','入学料が282,000円になるのは？','大阪公立大学の学費','本人・父母の住所要件と手続き');
 const extra=r75('#extras91','教材・実習など、ほかに必要な費用は？','大阪公立大学の学費','獣医学部の負担金も確認できます。');
 const rows=/無償|無料|免除|減免|支援|還付/.test(k)?[aid,main,resident]:/府民|府外|在住|住民票|入学料区分/.test(k)?[resident,main,aid]:/実習|負担金|教材|獣医/.test(k)?[extra,main,aid]:/入学金|入学料/.test(k)?[main,resident,aid]:[main,aid];
 if(!current75(k))rows[0]={...rows[0],notice:'掲載額は2027年度の予定額です。ご指定の年度は大学の募集要項をご確認ください。'};
 return rows;
}
function onlyGuide91(e){
 if(!e||e.category==='桜灯塾')return false;
 if(!e.href.startsWith('#'))return true;
 return !!$(e.href.slice(1))?.closest('.page.info');
}
function studySubjects91(k){
 const key=k.replace(/現代文|古文|漢文/g,'国語');
 return subjectList74.filter(x=>key.includes(x.label)&&$('learn-'+x.id)).map(x=>r75('#learn-'+x.id,x.label+'の勉強法','科目別の対策'));
}
function guideList91(q,words,original){
 const k=normal74(q);
 if(/授業料|学費|入学金|入学料|無償化|授業費|実習費|負担金|学納金|納付金|学資|学費免除|府民区分|^(?:大学|大学進学|初年度|年間)?(?:費用|料金(?:表)?|無償|減免|授業料支援|教育費|大阪府民|府民|府外|府内在住|住民票|初年度納入金)$/.test(k))return charges91(k);
 if(/^(?:英語|英文|英単語|長文)?(?:語彙力?|単語帳|単語|ボキャブラリー|英単語)(?:不足|対策|勉強法|覚え方|わからない|がわからない)?$/.test(k)){
   return [r75('#english70','単語で止まって、英語の長文が読めないとき','勉強法　英語','単語帳で復習した翌日、同じ長文をもう一度読んで確かめます。')];
 }
 if(!/推薦|総合型|面接|出願|合格発表/.test(k)&&/入試日程|試験日|入試いつ|試験いつ|(?:前期|中期|後期|共通テスト|二次)(?:は)?(?:いつ|日程|何日)|^一般選抜日程$/.test(k)&&current75(k)){
   return [r75('#exam91','一般選抜の試験日程','2027年度　大阪公立大学','共通テストは１月16・17日。前期は２月25日（医学部医学科は26日も）、中期は３月８日、後期は３月12日です。'),r75('#admission','出願期間と手続き','2027年度　一般選抜'),choice75()];
 }
 if(/^(?:受験|入試|出願)(?:費|費用|にかかる費用)$/.test(k)){
   return [first72('https://oubijuku-omu.com/articles/juken-hiyo'),...charges91(k).slice(0,1)].filter(Boolean);
 }
 const base=resolve75(q,original.filter(onlyGuide91)).filter(onlyGuide91);
 if(base.length)return base;
 return matches91(words);
}


// 学年は、料金の検索結果を開いたときだけ渡す。相談フォームの入力には使わない。
function cleanFee94(value){
 return value.normalize('NFKC').toLowerCase().replace(/[一二三四五六七八九]/g,x=>String('一二三四五六七八九'.indexOf(x)+1))
 .replace(/中学校?|中等学校/g,'中').replace(/高等学校|高校/g,'高').replace(/第(?=[123])/g,'')
 .replace(/([高中])\s*([123])/g,'$1$2').replace(/([高中][123])(?=\d)/g,'$1 ')
 // 授業の「半」と受講期間の「半年」を、区切りを消す前に処理する。
 .replace(/(\d+)\s*時間\s+(?=半年(?!間))/g,'$1時間|')
 .replace(/(\d+)\s*時間\s*(?:と)?半/g,'$1時間30分')
 .replace(/([0-9])[\s、・,／/×]+(?=[0-9])/g,'$1|').replace(/その他(?:の学部|学部)?/g,'他学部').replace(/[、,・\s／/()の？?]/g,'')
 .replace(/入塾金|入塾料|入会料/g,'入会金')
 .replace(/通いほうだい|通い放だい|かよい放題/g,'通い放題')
 .replace(/(?:週|毎週)(?:に)?([0-9]+)度/g,'週$1回')
 .replace(/([0-9])時間と([0-9]+)分/g,'$1時間$2分')
 .replace(/(?:4月(?:から|[〜~～\-])(?:翌年?|来年)?2月(?:まで)?)/g,'11か月');
}
function schoolYears92(q){
 const s=cleanFee94(q);
 const found=[...s.matchAll(/([中高])([123])|浪人|既卒|高卒生?/g)].map(m=>m[1]?m[1]+m[2]:'浪人生');
 return [...new Set(found)];
}
const moneyWord95=s=>/月謝|塾代|塾費|料金|支払|費用|年額|月額|初月|授業料|受講料|入会金|いくら|金額|何円|予算|学費|総額|値段|見積/.test(s);
const schoolWord95=s=>/桜灯塾|おうびじゅく|通塾|塾代|塾料金|塾費|月謝|受講料|通い放題|集団個別|入塾|入会金|体験授業|個別指導/.test(s);
function academy94(q,raw){
 const k=cleanFee94(raw);
 if(schoolWord95(k)||/有料体験/.test(k))return true;
 if(/大阪公立大|大学|入試|奨学|出願|受験料|検定料|入学料|入学金|無償|減免|共通テスト|共テ/.test(k))return false;
 const course=/online|オンライン|マンツーマン/.test(k);
 // 「年間」だけでは料金検索としない。学年・科目・勉強時間の質問を教科書に残す。
 if(!moneyWord95(k)&&!course&&!/塾|受講|相談|問合|総費用/.test(k)&&
    /勉強|学習|計画|両立|スケジュール|過去問|受験準備|模試|部活|対策|復習|自習時間|何をする|何をすれば|合格法|英語|数学|国語|理科|世界史|日本史|物理|化学|生物|古文|漢文/.test(k))return false;
 if(/浪人|既卒|高卒生?/.test(k)&&/受講|週[0-9]|年間|初月|月額|授業料|料金|年額|合計/.test(k)&&!/学費/.test(k))return true;
 if(course&&(moneyWord95(k)||/合計|初月|年間|週\d|見積|試算/.test(k)))return true;
 if(schoolYears92(k).length&&/週\d|初月|入会時|初期費用/.test(k)&&!/勉強|学習|部活|過去問|模試|試験|受験相談|学校|家庭学習|学費/.test(k))return true;
 return school93(q);
}
function learningPlan95(q,raw){
 const s=cleanFee94(raw);
 if(moneyWord95(s)||/授業料|入学金|入学料|募集要項|日程|試験日|出願|選抜|奨学|相談|体験|入試情報|大学生活|履修|部活|何時間|時間配分|時間割|過去問|偏差値|倍率|合格最低点|配点|試験時間|何年分/.test(s))return null;
 if(!/年間|1年で|1年分|計画|スケジュール|1年かけて|1年を通して/.test(s))return null;
 const gs=schoolYears92(s),g=gs[0],age=g==='浪人生'?3:g?.startsWith('高')?Number(g.slice(1)):0;
 if(!age&&!/勉強|学習|受験準備/.test(s))return null;
 if(gs.length>1)return [first72('#study')];
 const base=normal74(q);
 const lesson=learning74(base+(age&&!/高[123]/.test(base)?'高'+age:'')+'学習計画');
 const rows=lesson?.length?lesson:[plan74(age)];
 return /年間|1年分|1年で|1年かけて|1年を通して/.test(s)?rows.map(annualResult95):rows;
}
// 金額は「学年・コース・期間・回数・時間」が一意に決まるときだけ計算する。
// 併用の有無は語の出現順ではなく、どの受講方法を否定したかで判定する。
function course95(s){
 const web=/online|オンライン/.test(s),solo=/マンツーマン|1対1/.test(s);
 const namedPass=s.includes('通い放題'),namedGroup=s.includes('集団個別');
 const act=/(?:必要(?:は|が)?(?:ない|ありません)|(?:予定|つもり|意思|希望)(?:は|が)?(?:ない|ありません)|なし|無し|無い|不要|抜き|断る|除(?:く|き|いて|外)|やめ|辞め|外す|外して|希望せず|せず|せぬ|しな(?:い|く|かっ)|しません|しない|(?:つけ|付け|入れ|加え|受け|受講し|選ば|希望し|取ら|とら|足さ|使わ|利用し|申し込ま|申込ま|頼ま|付け足さ|組み合わせ|併用し|受けたく|つけたく|付けたく|いら|要ら|とりたく|受講したく)(?:ない|無い|ず|ぬ|なく|なかっ|ありません|はありません)|(?:受け|つけ|付け|希望し|入れ|取り|とり|受講し|選び|要り|いり|使い|利用し|申し込み|頼み|足し|加え|併用し|組み合わせ)ません)/;
 const terms=[...s.matchAll(/通い放題|(?:集団)?個別(?:指導|授業)?|併用|組み合わせ|セット/g)];
 let noGroup=false,noPass=false,yesGroup=false,only=false,unknown=false;
 for(let i=0;i<terms.length;i++){
   const token=terms[i],subject=token[0],next=terms[i+1];
   const part=s.slice(token.index+subject.length,next?.index).split(/(?:月謝|料金|金額|初月|年額|月額|費用|授業料|いくら|入会金|有料体験|。)/)[0];
   const negative=act.test(part),alone=/^(?:は|を|に)?(?:のみ|だけ|単独)/.test(part);
   if(subject==='通い放題'){
     if(negative)noPass=true;
     if(alone){only=true;noGroup=true}
   }else{
     if(negative)noGroup=true;
     if(alone&&subject.includes('個別'))noPass=true;
     if(!negative&&/^(?:を|は|も|が)?(?:あり|有り|する|します|希望|つける|付ける|受ける|追加する|申し込む|付き|つき|付|利用する|受講する)/.test(part))yesGroup=true;
   }
   if(!negative&&/ない|なく|ません|ぬ場合|ずに|わから|不明|未定|迷って|検討中|どうするか/.test(part)&&!(subject==='通い放題'&&/時間|回数/.test(part)))unknown=true;
 }
 const doubt=/併用したくないわけ|しないわけ|なしではない|なしじゃない|なしとは限ら|受けないわけ|つけないわけ|併用(?:あり|有り)?(?:か|と|or)(?:併用)?(?:なし|無し)|(?:有無|するかどうか|併用するか|つけるか|付けるか|迷って|まだ決め|未定|わからな|分からな|どっち|どちら|比較|両方|両パターン|ありなし|ありとなし|有り無し|有りと無し)/.test(s);
 const add=/併用|セット|組み合わせ|プラス|個別|追加|付き/.test(s)||/通い放題\+(?!入会金|有料体験|体験)/.test(s);
 const pass=namedPass&&!noPass,group=namedGroup&&!pass;
 const denied=noGroup&&!noPass;
 const mix=!denied&&!noPass&&(pass&&add||/併用|組み合わせ/.test(s));
 const combo=web&&(/通塾/.test(s)||group||pass||solo)||solo&&(group||pass);
 const asking=pass&&(unknown||doubt&&add||noGroup&&(yesGroup||only&&namedGroup&&!act.test(s)));
 const k=combo?'all':web?'web':solo?'solo':asking?'pair':mix?'mix':pass?'pass':group?'group':denied?'pass':'all';
 return {web,pass,solo,group,mix,combo,k,denied,noPass,noGroup,asking};
}
function minutes96(s){
 return s.replace(/(\d+(?:\.\d+)?)(?:時間|h(?:ours?)?)(?:(\d+)分)?/g,
  (_,h,m)=>String(+(+h*60+Number(m||0)).toFixed(4))+'分');
}
// 先に授業、小テスト、全体の枠を分ける。合計に含まれる30分は一度だけ控除する。
function webLesson95(s){
 const test='(?:小テスト|確認テスト|ミニテスト|テスト)';
 const incl='(?:込み|こみ|含めて|含めると|含んで|含む|合わせて|入れて|入れると|もあわせて|含み|込)';
 const isTotal=new RegExp(test+'(?:を|も|時間を|時間も|と)?'+incl+'|合計|トータル|全体で|合わせて|あわせて|計(?:150|180)分');
 let rest=s.replace(/週(?:計|合計)?\d+(?:\.\d+)?時間/g,x=>'~'+x+'~').split('~').map((x,i)=>i%2?x:minutes96(x)).join('');
 let invalid=new RegExp(test+'(?:を|は|が)?(?:なし|無し|不要|抜き|受けない|受けません)').test(rest);
 rest=rest.replace(new RegExp(test+'(?:は|が|に|各|別枠|毎回|:|を|時間は|時間が|時間)?(\\d+(?:\\.\\d+)?)分(?:間)?','g'),(_,m)=>{if(+m!==30)invalid=true;return '小テスト'})
  .replace(new RegExp('(?<![\\d.])30分(?:間)?'+test,'g'),'小テスト')
  .replace(/(120分|150分)(?:\+|と)30分(?!割)/g,'$1')
  .replace(/(?:小テスト|確認テスト|ミニテスト|テスト)(?:を|も|時間を|時間も|と)?(?:含めても|含めた|含めると|含んだ|含め|含む|いれて|足して|あわせて|も含めて|込むと|こみで)/g,'小テスト込み');
 const total=isTotal.test(rest);
 const unit=/(\d+(?:\.\d+)?)分(?!割|野|析|量|配|間隔)/g;
 const slots=[...rest.matchAll(unit)];
 let i=0;
 rest=rest.replace(unit,(_,m,idx)=>{
  const at=i++,pre=rest.slice(slots[at-1]?slots[at-1].index+slots[at-1][0].length:0,idx);
  const post=rest.slice(idx+_.length,slots[at+1]?.index);
  const lesson=/(?:授業|指導)(?:時間)?(?:は|が|のみ|だけ)?$/.test(pre);
  const explicit=isTotal.test(pre)||/^(?:間)?(?:で|に|は)?(?:小テスト|確認テスト|テスト)(?:込み|こみ|含む|含め)/.test(post);
  const combined=explicit||total&&slots.length===1&&!lesson;
  const n=+m-(combined?30:0);
  if(combined&&![120,150].includes(n))invalid=true;
  return n+'分';
 });
 return {rest,invalid};
}
function period94(k){
 if(/初月以外|初月を除|初月を抜|2(?:か|ヶ|カ|ヵ)月目|翌月から|翌月以降|入塾後毎月/.test(k)&&!/年間|年額/.test(k))return 'month';
 const year=/初年度|初年合計|年間|1年分|1年いくら|年額|年計|年総額|年費用|11[かヶカヵ]月/.test(k);
 const first=/初月|初回費用|初期費用|初月分|入塾時|入会時|入塾まで|入会まで|初めに|最初|初期に|初めて払|はじめに|初めての月|初回支払|初回に払|入塾する時|入会する時|入塾するとき|入会するとき|入塾するのに/.test(k);
 const fee=/入会金|(?:有料)?体験(?:授業)?(?:料|代|費|\d+回)?/.test(k);
 const include=/含|入れて|入れると|足して|足す|合わせ|あわせ|合算|合計|総額|全部|全て|すべて|込|こみ|いれて|いれると|ふくめ|ふくむ|プラス|[+]/.test(k);
 const exclude=/(?:入会金|(?:有料)?体験(?:授業)?(?:料|代|費|\d+回分?)?)(?:を|は|も)?(?:含ま(?:ず|ない)|含め(?:ず|ない)|別|除|抜き|なし|無し|入れない|入れず)/.test(k);
 if(year)return 'year';
 if(first||fee&&!exclude&&(include||/入会金.*体験|体験.*入会金/.test(k)&&/いくら|何円/.test(k)))return 'first';
 if(/月額|月謝|毎月|1[かヶカヵ]月|月合計|月いくら|ひと月|月々|月にいくら|月ごと/.test(k))return 'month';
 if(/合計|総額|総費用|トータル/.test(k))return 'total';
 return '';
}
function conditions94(raw){
 const s=cleanFee94(raw),years=schoolYears92(s);
 const input=s.replace(/(?:有料)?体験(?:授業)?(?:を|が|は|も|計|全)?(?:計|全)?\d+回(?:分)?/g,'体験')
  .replace(/(?:[中高][123])(?:年生?)?/g,'|')
  .replace(/(週(?:に|あたり|当たり)?\d+回)(?=\d)/g,'$1|')
  .replace(/(?<![週\d])(?:1回(?:あたり|当たり|につき|毎に|各)?|1コマ)(?=[0-9])/g,'|');
 const online=/online|オンライン/.test(s)?webLesson95(input):{rest:input,invalid:false};
 const rest=online.rest;
 const weekly=[...rest.matchAll(/(?:毎?週|1週間に?)(?:に|あたり|当たり|計)?(\d+(?:\.\d+)?)(?![\d.])(?!(?:時間|分))/g)].map(m=>+m[1]);
 const weeklyTotal=rest.match(/週(?:計|合計)?(\d+(?:\.\d+)?)時間/);
 const stripped=rest.replace(/週(?:計|合計)?\d+(?:\.\d+)?時間/g,'').replace(/(?:毎?週|1週間に?)(?:に|あたり|当たり|計)?\d+(?:\.\d+)?(?:回|コマ)?/g,'|');
 const mins=[...minutes96(stripped).matchAll(/(\d+(?:\.\d+)?)分(?!割|野|析|量|配|間隔)/g)].map(m=>+m[1]);
 if(weeklyTotal)mins.push(+weeklyTotal[1]*60/(weekly[0]||(years[0]==='浪人生'?6:NaN)));
 const unclearW=(!weekly.length&&/(?:^|\D)[2-9]回(?!分割)/.test(rest))||/隔週|月(?:に|計)?\d+回|週何|週数回|週[数何]日|週[^\d計合あ当につ毎]?回|週に何|週十|週[〇○]|週(?:に)?\d+(?:回|日|コマ)?(?:以上|以下|未満|以内|程度|くらい|前後|ほど|[〜~～\-]|[か又と]|または|あるいは|or|から\d)(?!ら通)|回数(?:は|が)?未定|\d+回(?:と|[〜~～\-]|か|または|or)\d+回/.test(rest.replace(/回から(?!\d)/g,'回').replace(/回と(?=\d+(?:時間|分))/g,'回').replace(/回かかる/g,'回'));
 const unclearM=/[十百]([1-9])?分|月\d+(?:時間|分)|何分|何時間|時間(?:は|が)?未定|\d+(?:時間|分)(?:以上|以下|未満|以内|程度|くらい|前後|ほど|[〜~～\-]|か\d|または|又は|あるいは|or|から\d)|\d+(?:[〜~～\-]|か|または|or)\d+(?:分|時間)/.test(rest);
 const badW=unclearW||new Set(weekly).size>1||weekly.some(n=>!Number.isInteger(n)||n<1||n>6);
 const badM=online.invalid||unclearM||new Set(mins).size>1||mins.some(n=>!grid94.includes(n));
 const invalid=badW||badM;
 const count=badW?null:weekly[0],minute=badM?null:mins[0];
 return {s,years,count,minute,invalid,badW,badM,has:!!(weekly.length||mins.length||invalid)};
}

function terms96(a){
 return a.kind==='web'?'週'+fw94(a.w)+'回・授業'+a.m+'分＋小テスト30分':a.terms;
}
function billSearch94(q,raw){
 const {s,years,count:w,minute:m,invalid,has,badM,badW}=conditions94(raw);
 if(/相談|問い合わせ|問合|アクセス|先生|講師紹介|指導内容|入塾条件|指導方針|勉強法/.test(s))return null;
 const {web,pass,solo,group,mix,combo,k,denied,noPass,noGroup}=course95(s);
 const single=(href,title,blurb)=>[r75(href,title,'桜灯塾の料金',blurb)];
 if(/通い放題|併用/.test(s)&&/しないと|しなくては|しなければ|必要(?:です)?か|必須(?:です)?か|条件|可能(?:です)?か|受けられ|できますか|偏差値|校内成績|なしでもいい|なしでいい|しなくて(?:も)?(?:良い|いい|大丈夫)/.test(s)){
   return single('#pass77','通い放題の併用条件','集団個別の併用が必要になる成績の目安を確認できます。');
 }
 const other=/その他|他学部|医学部以外|医学科以外|獣医学部以外|獣医以外|医系以外|文系|経済学部|工学部|法学部|文学部|農学部|商学部|看護学部|理学部/.test(s);
 const medical=!other&&/医学部|獣医|医学科|医獣/.test(s);
 const want=period94(s);
 const explicit=/料金|価格|値段|いくら|費用|金額|何円|授業料|塾代|受講料|見積|試算|計算|どれくらいかか|どのくらいかか/.test(s);
 const entry=/入会金|有料体験|体験料|体験費|体験授業/.test(s);
 if(entry&&!want&&!/毎月/.test(s)){
   if(/体験/.test(s)&&!/入会金/.test(s))return null;
   return single('#enroll32','入会金と有料体験の料金','入塾時だけかかる費用を確認できます。');
 }
 if(!want&&!has&&!(explicit&&(k!=='all'||years.includes('浪人生')&&(other||medical)))&&!/試算|見積|計算|12[カヵヶか]月|半年/.test(s))return null;
 if(!want&&!explicit&&/勉強|学習時間|自習時間|試験時間|部活動|質問対応|授業時間|曜日|時間帯|いつ|何時から|何時間勉強/.test(s))return null;
 if((want==='year'||want==='first')&&/(?:入会金|体験(?:料|代|費|3回分?)?)(?:を|は|も)?(?:含ま(?:ず|ない)|含め(?:ず|ない)|除|抜き|なし|無し|入れない|入れず)/.test(s)){
   return single('#enroll32','入塾時の費用を確認する','入会金と有料体験３回分は必須です。');
 }
 if(/(?:教材費|テキスト代)(?:も|を|まで)?(?:含|込|こみ|入れ)|(?:教材費|テキスト代).*(?:全て|すべて|全部)/.test(s))return single('#costs','教材費を除く月謝を確認する','教材費は別途実費です。');
 const period=want&&want!=='total'?want:'month';
 const grad=years.includes('浪人生');
 if(!has&&period==='month'&&k==='all'&&(!grad||!other&&!medical)&&!/合計|総額|12[カヵヶか]月|半年/.test(s))return null;
 const std=/標準|基本|通常|料金表|月謝例|相場|目安/.test(s);
 const grades=years.length?years:web&&w>=3&&w<=5&&!/中学生|中高一貫/.test(s)?['高3']:[''];
 const output=[];
 const row=(href,title,blurb)=>output.push(r75(href,title,'桜灯塾の料金',blurb));
 for(const g of grades){
   const graduate=g==='浪人生',label=g?gradeLabel80(g)+'　':'';
   const info=(name,target,note)=>row(g?priced92({href:target},g).href:target,label+name,note);
   const choose=(kind,n,t,hint)=>{
     const title=kind==='pair'?'通い放題':kind==='which'?'通塾':allKinds94[kind];
     const target=mount94(spec94(g,kind,period,n||0,t||0,'calc'));
     row(target,label+title+'の'+names94[period]+'を試算',hint);
   };
   const answer=(type,n,t)=>{
     if(!eligible94(g,type,n,t)){info('受講条件を確認する','#costs','学年とコースを選んでください。');return}
     const suffix=period==='year'?'（４月〜翌２月・11か月）':'';
     const href=mount94(spec94(g,type,period,n,t));
     if(type==='all'){
       row(href,label+names94[period],(graduate?'志望学部別':'コース別')+'の金額を確認する'+suffix);return;
     }
     const a=monthly94(g,type,n,t);
     const note=type==='pass'?'　成績により集団個別の併用が必須です。':'';
     const title=label+a.name+'の'+names94[period];
     const terms=terms96(a);
     row(href,title,(terms?terms+'　':'')+a.amount(period)+suffix+note);
   };
   if(/12[カヵヶか]月|半年|(?:^|\D)(?:[2-9]|10)[ヶカヵか]月(?:間|分)?|(?<![高中])(?:[2-6])年(?:間|分)/.test(s.replace(/(?:中|高)[123](?:年生)?/g,'|'))){
     info('受講期間と費用を確認する',graduate?'#grad43':'#costs','年額は４月から翌２月の11か月で試算します。');continue;
   }
   if(graduate){
     if(web||pass||mix||solo||w!=null&&w!==6||invalid||medical&&m!=null&&m!==180){
       info('浪人生の受講条件と料金を確認する','#grad43','週６回の集団個別です。医学部・獣医学部は１回３時間、その他は２時間からです。');continue;
     }
     if(medical)answer('med',6,180);
     else if(other||m===120||m===150){
       if(m||std)answer('other',6,m||120);
       else choose('other',6,0,'１回の授業時間を選んでください。');
     }else if(m===180){answer('med',6,180);answer('other',6,180)}
     else answer('all',0,0);
     continue;
   }
   if(combo||noPass&&noGroup||noGroup&&!pass&&group||noPass&&!group||/マンツーマン(?:は|を)?(?:なし|不要|以外|しない)|(?:online|オンライン)(?:は|を)?(?:なし|不要|以外|しない)/.test(s)){
     info('受講方法を選ぶ','#costs','コースごとの月謝を比較できます。');continue;
   }
   if(k==='web'){
    if(g.startsWith('中')){info('通塾の料金を確認する','#costs','ONLINEは高校生が対象です。');continue}
    const lesson=g==='高3'?150:120;
    if(badM||w!=null&&(w<2||w>5||w!==2&&g&&g!=='高3')||m!=null&&(g?m!==lesson:![120,150].includes(m))){
      info('ONLINEの受講条件を確認する','#online3','高１・高２は週２回・各120分、高３は週２〜５回・各150分。別枠で小テスト30分です。');continue;
    }
    if(!g){choose('web',w,m,'学年を選んでください。');continue}
    if(badW&&g!=='高3'){info('ONLINEの受講条件を確認する','#online3','高１・高２は週２回の授業です。');continue}
    if(g==='高3'&&!w&&(!std||badW)){choose('web',0,150,'週の回数を選んでください。');continue}
    answer('web',w||2,lesson);continue;
   }
   if(k==='solo'){
    if(invalid||w!=null&&w!==1||m!=null&&m!==120||/プロ|社会人/.test(s)){
      info('マンツーマンの授業料を確認する','#soloFees35','講師と回数で費用が変わります。該当する時間単価をご確認ください。');continue;
    }
    if(!g)choose('solo',1,120,'学年を選んでください。');else answer('solo',1,120);
    continue;
   }
   const n=w>=1&&w<=5?w:0,t=m||0;
   if(k==='pair'||k==='pass'&&has&&!denied&&!/週\d+(?:日|回)(?:通|行|利用)|自習/.test(s)){
     choose('pair',n,t,'通い放題のみか、集団個別を併用するかを選んでください。');continue;
   }
   if(k==='all'&&has){
     choose('which',n,t,'集団個別のみか、通い放題と併用するかを選んでください。');continue;
   }
   if(calcKey94(k)){
     if(g&&std&&!has){answer(k,...defaults94(g,k));continue}
     if(!g||!n||!t||invalid){
       const ask=[!g?'学年':'',!n?'週の回数':'',!t?'１回の授業時間':''].filter(Boolean).join('と');
       choose(k,n,t,(n?'週'+fw94(n)+'回。':'')+(t?'各'+t+'分。':'')+ask+'を選んでください。');continue;
     }
     answer(k,n,t);continue;
   }
   if(!g)choose(k,0,0,'学年を選んでください。');else answer(k,0,0);
 }
 return output.length?output:null;
}

const feePaths92=new Map();
function gradeLinks92(){
 const labels=['j1','j2','j3','h1','h2','h3','grad'];
 grades81.forEach((g,i)=>{
  const targets=g==='浪人生'?['costs','grad43']:g.startsWith('高')?['costs','fees','online3']:['costs','fees'];
  for(const id of targets){
   const marker=document.createElement('span');
   marker.id=id+'-'+labels[i];marker.hidden=true;
   $(id).append(marker);
   feePaths92.set('#'+marker.id,{hash:'#'+id,grade:g});
  }
 });
}
function priced92(item,g){
 const key=[...feePaths92].find(([,to])=>to.hash===item.href&&to.grade===g);
 return key?{...item,href:key[0]}:item;
}
function useGrade92(){
 const route=feePaths92.get(location.hash);
 if(route)history.replaceState({...history.state,grade92:route.grade},'',route.hash);
 const grade=history.state?.grade92;
 if(grade&&grades81.includes(grade)&&['#costs','#fees','#online3','#grad43'].includes(location.hash)){
   if(selection81.grade!==grade||!selection81.chosen)switch81(grade,true);
 }
}
function isAcademy92(q){
 const key=q.replace(/河合塾|慶應義塾|慶応義塾/g,'');
 if(/桜灯塾|おうびじゅく|通塾|入塾|月謝|塾代|個別指導|集団個別|通い放題|天王寺教室|体験授業|有料体験|受講料|入会金|塾長|(?:塾.*(?:相談|問い合わせ|授業料|費用|料金|価格|値段|学費|月額|いくら|コース)|(?:相談|料金|授業料|費用)塾$)/.test(key))return true;
 if(/^(?:問(?:い)?合(?:わ)?せ?|お問い合わせ)$/.test(key))return false;
 if(/奨学|jasso|修学支援|大学|入試|受験|共通テスト|出願|選抜|推薦|入学料|入学金|学費|無償|減免|検定料|試験|学部|学域|配点/.test(key))return false;
 if(/(?:online|オンライン|マンツーマン).*(?:月額|料金|授業料|費用|コース|受講|いくら|指導)|(?:料金|授業料|費用|月額).*(?:online|オンライン|マンツーマン)/.test(key))return true;
 if(schoolYears92(key).length&&/料金|月額|授業料|費用|コース|初月|受講|マンツーマン/.test(key))return true;
 return schoolIntent91(key);
}
function academy92(q){
 const years=schoolYears92(q);
 const grade=years.length===1?years[0]:'';
 const price=/料金|いくら|費用|価格|塾代|塾費|月額|学費|月謝|値段|授業料|受講料|入会金|初月|コース|オンライン|online|通塾|通い放題|集団個別|マンツーマン/.test(q);
 if(!years.length||!price||/相談|問合|問い合|体験|講師|塾長|アクセス|先生|合格実績|行き方|住所/.test(q))return schoolList91(q);
 const compare=g=>{
   const label=gradeLabel80(g);
   const name=g==='浪人生'?'浪人生の志望学部別の月謝':g.startsWith('中')?label+'の通塾の月謝':label+'の月謝を比較';
   const sub=g==='浪人生'?'志望学部別の月額と初月の費用':g.startsWith('中')?'通い放題・集団個別・マンツーマンの月額と初月の費用':'通塾とONLINEの月額・初月の費用';
   return priced92(r75('#costs',name,'桜灯塾の料金',sub),g);
 };
 if(years.length>1)return years.map(compare);
 const main=compare(grade);
 if(grade==='浪人生')return [main,priced92(first72('#grad43'),grade)];
 const local=priced92(first72('#fees'),grade);
 const web=priced92(first72('#online3'),grade);
 const isWeb=/online|オンライン/.test(q);
 const isLocal=/天王寺|通塾|集団個別|通い放題|マンツーマン/.test(q);
 if(grade.startsWith('中')){
   if(isWeb)main.blurb='ONLINEは高校生が対象です。中学生の通塾の月謝を確認できます。';
   return [main,local];
 }
 return isWeb&&!isLocal?[web,main]:isLocal&&!isWeb?[main,local]:[main,local,web];
}
// 同じ語を含むページより、その人が次にできることを優先する。
const distinct92=rows=>rows.filter((r,i)=>r&&rows.findIndex(o=>o?.href===r.href)===i).slice(0,3);
function guidance92(q,words,original){
 const k=normal74(q).replace(/共テ(?!スト)/g,'共通テスト');
 const ask=/相談|問(?:い)?合(?:わ)?せ?|連絡先|入試課|窓口|電話番号|聞きたい|聞けば|聞いたら|聞ける|問合先/.test(k);
 const funding=/奨学(?:金|生|きん)?|しょうがくきん|奬学|jasso|ジャッソ|予約採用|在学採用|進学届|給付型|貸与型|修学支援|学費支援|(?:給付|貸与)(?:金|制度)|学費.*払え/.test(k);
 const waiver=/無償|免除|減免|府民|還付/.test(k);
 const cost=/授業料|学費|入学金|入学料|納付|実習費|負担金|減免|無償化|奨学金|学納金|学資/.test(k);
 const past=/過去問|過去入試問題|かこもん|赤本|入試問題|解答例|出題意図/.test(k);
 const english=/英語|英長文|英文|長文|リーディング/.test(k);
 const time=/時間(?:が|は|を|も|に|で)?(?:足り|たり|ない|無い|不足|切れ|配分|かかり|掛かり|オーバー|間に合|終わ)|時間内に.*(?:ない|ず)|時間(?:を)?(?:使いすぎ|使い過ぎ)|時間.*(?:足りな|たりな|足らな|足らん)|時間ぎれ|タイムオーバー|間に合わ|解き(?:きれ|切れ|おわら|終わら)な|読み(?:きれ|切れ|終わら)な|(?:長文|最後|大問|過去問).*?(?:終わら|間に合わ|届か|たどり着け|終えられ)|(?:配分|ペース配分).*(?:迷|難|どう)|(?:解く|読む)(?:のが|が)?遅/.test(k);
 const practice=/対策|演習|練習|復習|やり方|使い方|進め方|解き方|見直|勉強法|解き直|間違|失点|解けない|できない|始め方|いつから|計画|何年分|うまくいか|伸びない|伸び悩/.test(k);
 const admissions=/入試|受験相談|出願|選抜|願書|受験票|必要書類|提出書類|資格|募集要項|大学.*(?:問|相談)|入試課|検定料|試験会場|入学手続|受験上.*配慮/.test(k);
 const scholarship=r75('#scholar92','奨学金はいつ、どこに申し込む？','大阪公立大学の学費','進学前の予約採用は高校で、入学後の在学採用は大学で手続きします。');
 const office=r75('#advice92','出願資格や書類について入試課に相談する','大阪公立大学の入試相談','大学の問い合わせ先と、相談前に用意することを確認できます。');
 const timing=r75('#timing92','過去問で時間が足りないときは？','勉強法　時間配分','時間を計らずに解き直すと、次に変えるのが時間配分か、解き方かがわかります。');
 const eng=r75('#lesson89english','英語の長文を最後まで解けないとき','勉強法　英語の時間配分','最後の長文をもう一度読み、前の大問で使った時間を振り返ります。');
 const work=r75('#club','部活のあと、勉強時間が足りないとき','勉強法　部活と勉強','練習のある日と休みの日に課題を分けます。');
 const papers=r75('https://www.omu.moe/news/2026-10-15-5d486c56.html','過去の入試問題・解答例を見る','大阪公立大学公式','一般選抜の2026・2025・2024年度分。一部非掲載の問題があります。');
 const review=r75('#plan74-3','過去問から逆算して、次の２週間を決める','合格法　高３・浪人生','失点の原因を「知識」「解き方」「時間配分」に分けます。');
 const subject=subjectList74.filter(s=>s.test.test(k)&&!(s.id==='informatics'&&/入試情報|学部情報|情報工|知識情報/.test(k))).map(s=>r75(s.href,s.label+'の勉強法','科目別の対策'));
 if(ask&&(funding||cost)){
   const desk=r75('https://www.omu.ac.jp/contact/shogakukin_form.html','奨学金・授業料減免の問い合わせ窓口','大阪公立大学公式','学生奨学支援室（経済支援担当） 06-6605-2102');
   return [desk,scholarship,charges91(waiver?'無償化':k)[0]];
 }
 if(funding){
   const official=r75('https://www.omu.ac.jp/campus-life/tuition/financial_aid/','奨学金・授業料減免の制度一覧','大阪公立大学公式');
   const aid=charges91('無償化')[0];
   const loan=r75('https://www.omu.ac.jp/campus-life/tuition/financial_aid/schol-jasso/','貸与奨学金の種類と手続き','大阪公立大学公式');
   return distinct92([scholarship,waiver?aid:/貸与|返済|返還/.test(k)?loan:official,waiver?official:aid]);
 }
 if(cost||/獣医.*(?:費用|いくら|初年度)|(?:費用|いくら).*獣医|^大学(?:費用|料金表?)$/.test(k)){
   const rows=charges91(k);
   if(/獣医/.test(k)&&!waiver){
     const vet=r75('#tuition','獣医学部の学費と毎年の負担金','大阪公立大学　2027年度予定額','入学料・授業料に加え、実験機器と実習の負担金が毎年185,000円必要です。');
     if(!current75(k))vet.notice=rows[0].notice;
     return [vet,r75('#extras91','獣医学部の初年度の金額と、ほかに必要な費用','大学の学費'),rows.find(x=>x.href==='#aid91')].filter(Boolean);
   }

   return rows;
 }
 if(ask&&admissions&&!past&&!time)return distinct92([office,/推薦|総合型/.test(k)?choice75():first72('#admission')]);
 if((time||practice)&&/部活|部活動|クラブ|勉強時間|学習時間|宿題|課題/.test(k)&&!/出願|手続き|試験会場/.test(k)){
    if(/定期テスト|中間|期末/.test(k))return [first72('#beforetest'),work];
    return distinct92([work,...subject,first72(gyaku91)]);
 }
 if((time||(past&&/時間$/.test(k)&&!/試験時間|制限時間|開始時間/.test(k)))&&!/出願|提出|手続|会場|乗換|通学|遅刻|申込|試験場|交通|電車|締切/.test(k)){
   if(english)return distinct92([eng,timing,past?papers:first72('#english70')]);
   if(past||/時間配分|模試|試験|解き|解く|共通テスト|二次|大問/.test(k)||subject.length)return distinct92([timing,...subject,past?papers:review]);
   return [eng,work,timing];
 }
 if(past){
   const point=/式が|立式|最初.*一行|手が止ま/.test(k)&&/数学|数[123abc]/.test(k)?r75('#lesson89math','解説を閉じたら、最初の一行に何を書く？','勉強法　数学'):null;
   const listened=/リスニング|聞き取れ/.test(k)?r75('#listen75','英語のリスニングが聞き取れないとき','勉強法　英語'):null;
   const stress=/同じ.*(?:失点|間違)|ミス.*繰り返/.test(k)?r75('#lesson89mock','繰り返す失点を前の答案から探す','模試の復習'):null;
   const special=point||listened||stress;
   if(special)return distinct92([special,review,papers]);
   if(practice||/逆算|解けな|間違え|難し|わからな|分からな|読めな/.test(k)){
     const first=subject.length&&/解けな|わからな|分からな|読めな|式が|伸びな|つまず|苦手/.test(k);
     return distinct92(first?[...subject,review,papers]:[review,...subject,papers]);
   }
   return distinct92([papers,review,...subject]);
 }
 if(ask){
   if(/志望校|志望先|志望学部|志望学科/.test(k))return [r75('#change75','志望校を変えるか迷ったら','保護者の方へ'),first72('#strategy69')];
   if(/模試|判定|成績|勉強|学習|学力|苦手|点数/.test(k)){
     const rank=k.match(/([abcde])判定/);
     const path=rank?'#mock75-'+rank[1]:'#mock74';
     return distinct92([...subject,r75(path,'模試の判定から今週の勉強を決める','学習計画'),first72('#parent75')]);
   }
   return [office,r75('#mock74','模試の結果をもとに勉強の進め方を考える','学習計画')];
 }
 return guideList91(q,words,original);
}
// 料金表と同じ試算を参照する。学費と塾の料金は別の経路で扱う。
// 月謝・初月・年間は、同じ月４週の試算から求める。
const level94=['j1','j2','j3','h1','h2','h3','grad'];
const allKinds94={all:'コース別',pass:'通い放題のみ',mix:'通い放題＋集団個別',group:'集団個別のみ',solo:'マンツーマン',web:'ONLINE',med:'医学部・獣医学部',other:'その他の学部'};
const names94={month:'月額合計',first:'初月までの合計',year:'年間の費用'};
const grid94=[120,150,180];
const calcKey94=k=>k==='mix'?'combo':k==='group'?'group':null;
const fw94=n=>String(n).replace(/[0-9]/g,c=>'０１２３４５６７８９'[c]);
const duration94=m=>m===150?'２時間30分':fw94(m/60)+'時間';
function formatted94(prices,from){
 return prices.map(n=>n.toLocaleString('ja-JP')).join('〜')+'円'+(from?'～':'');
}
function eligible94(g,k,w,m){
 if(!grades81.includes(g)||!Object.hasOwn(allKinds94,k))return false;
 if(g==='浪人生')return (k==='med'&&w===6&&m===180)||(k==='other'&&w===6&&grid94.includes(m))||(k==='all'&&!w&&!m);
 if(k==='med'||k==='other')return false;
 if(k==='all'||k==='pass')return !w&&!m;
 if(k==='solo')return w===1&&m===120;
 if(k==='web')return g.startsWith('高')&&m===(g==='高3'?150:120)&&w>=2&&w<=(g==='高3'?5:2);
 return w>=1&&w<=5&&grid94.includes(m);
}
function defaults94(g,k){
 if(k==='web')return [2,g==='高3'?150:120];
 if(k==='med')return [6,180];
 if(k==='other')return [6,120];
 if(k==='solo')return [1,120];
 const c=calculators50[calcKey94(k)];
 return c?[Number(c.repeat),Number(c.duration(g))]:[0,0];
}
function monthly94(g,k,w,m){
 if(!eligible94(g,k,w,m)||k==='all')throw Error('料金の条件を確認してください');
 const grad=g==='浪人生',c=costs37(grad?'高3':g,w,m);
 const trial=k==='solo'?33000:16500,entrance=c.initial-16500;
 let fees,terms='',formula='';
 const schedule='週'+fw94(w)+'回・各'+m+'分';
 if(grad){
   const base=c.individual+55000;
   fees=[base+2200,base+3300];
   terms='週６回・各'+duration94(m)+'（月'+c.hours+'時間）';
   formula='授業料 '+yen37(c.individual)+' ＋ 固定席の設備費 55,000円 ＋ 施設費 2,200〜3,300円';
 }else if(k==='pass'){
   fees=[c.base];formula='演習授業・自習室を含む定額制です。';
 }else if(k==='mix'){
   fees=[c.base+c.extra];terms='個別は'+schedule;
   formula='通い放題 '+yen37(c.base)+' ＋ 集団個別 '+yen37(c.extra)+'（20％引き）';
 }else if(k==='group'){
   fees=[c.fee];terms=schedule+'（月'+c.hours+'時間）';
   formula=yen37(c.rate)+' × '+c.hours+'時間 ＋ 施設費 2,750円';
 }else if(k==='web'){
   fees=[standardWeb82(g)+(w-2)*40000];terms=schedule;
   formula='月'+c.sessions+'回。授業ごとに別枠で小テスト30分。';
 }else{
   fees=[standardSolo82(g)];terms='学生講師・'+schedule;
   formula='授業料 '+yen37(fees[0]-2750)+' ＋ 施設費 2,750円';
 }
 const from=!grad&&!(k==='web'&&w>2);
 const amount=period=>formatted94(fees.map(n=>period==='month'?n:n*(period==='year'?11:1)+entrance+trial),from);
 return {grade:g,kind:k,w,m,name:allKinds94[k],terms,formula,fees,trial,entrance,amount};
}
// 受講条件だけを保存し、表示する金額は毎回同じ料金表から算出する。
function extras95(values){
 const web=Number(values?.web),other=Number(values?.other);
 return {web:eligible94('高3','web',web,150)&&Number.isInteger(web)?web:2,other:grid94.includes(other)?other:120};
}
function selected95(g,k){
 if(k==='web'&&g==='高3')return [extras95(selection81.rates95).web,150];
 if(k==='other'&&g==='浪人生')return [6,extras95(selection81.rates95).other];
 const key=calcKey94(k),saved=key&&selection81.plans[g]?.[key];
 if(saved&&eligible94(g,k,+saved.count,+saved.minute))return [+saved.count,+saved.minute];
 return defaults94(g,k);
}
function row95(g,k){return monthly94(g,k,...selected95(g,k))}
function applyRates95(g,k,w,m){
 if(!eligible94(g,k,w,m))return;
 const state=extras95(selection81.rates95);
 if(k==='web'&&g==='高3')state.web=w;
 else if(k==='other'&&g==='浪人生')state.other=m;
 else return;
 selection81.rates95=state;
 store81();
}
function ratesTable95(g){
 if(g==='浪人生'){
   const a=row95(g,'other');
   $('noteOther79').textContent='週６回・各'+duration94(a.m)+(a.m===120?'～':'');
   $('sumOther79').textContent=a.m===120?yen37(a.fees[0])+'～':a.amount('month');
   return;
 }
 if(!g.startsWith('高'))return;
 const a=row95(g,'web');
 $('sumWeb79').textContent=a.amount('month');
 $('noteWeb79').textContent=a.terms+'＋小テスト30分';
 $('rowWeb79').href=a.w>2?'#extraFees30':'#online3';
}
function highlight95(id){
 const g=selection81.grade;
 const {web,other}=extras95(selection81.rates95);
 const weekly=$('extraFees30');
 for(const r of weekly.querySelectorAll('tr'))for(const cell of r.cells){
   const on=g==='高3'&&web>2&&cell.cellIndex===web-3;
   cell.classList.toggle('picked82',on);
   if(on)cell.setAttribute('aria-current','true');else cell.removeAttribute('aria-current');
 }
 for(const [index,r] of [...$('byTime53').querySelectorAll('tbody tr')].entries()){
   const on=g==='浪人生'&&grid94[index]===other;
   for(const c of r.cells)c.classList.toggle('picked82',on);
 }
 if(id==='extraFees30')weekly.open=true;
}

// 同じタブで複数の見積もりを比較しても、前後のページで別の条件に入れ替わらないようにする。
function saveComparison95(){
 if(!['#costs','#first82','#pass77','#how76'].includes(location.hash))return;
 const comparison95={grade:selection81.grade,rates:extras95(selection81.rates95)};
 history.replaceState({...history.state,comparison95},'',location.href);
}
function loadComparison95(){
 const saved=history.state?.comparison95;
 if(!['#costs','#first82','#pass77','#how76'].includes(location.hash)||!saved||!grades81.includes(saved.grade))return;
 selection81.rates95=extras95(saved.rates);
 if(selection81.grade!==saved.grade)switch81(saved.grade,true);
 else store81();
}
function restoreSimulator95(id){
 const entry=history.state?.trial95;
 if(!entry||entry.hash!==location.hash||!['estimate32','rule34'].includes(id)||
   !Object.hasOwn(calculators50,entry.key)||calculators50[entry.key].details!==id)return;
 restoreDetail83(entry);
}
function saveSimulator95(){
 const hash=location.hash;
 if(hash!=='#estimate32'&&hash!=='#rule34')return;
 const key=hash==='#estimate32'?'group':'combo',c=calculators50[key];
 const trial95={hash,key,grade:$(c.grade).value,count:$(c.count).value,minute:$(c.minute).value};
 history.replaceState({...history.state,trial95},'',location.href);
}

const standard94=(g,k)=>monthly94(g,k,...defaults94(g,k));
function groupKinds94(g){
 return g==='浪人生'?['med','other']:['pass','mix','group','solo',...(g.startsWith('高')?['web']:[])];
}
function initialRows94(g){
 const rows=[];
 for(const k of groupKinds94(g)){
   const a=(k==='web'||k==='other')?row95(g,k):standard94(g,k);
   rows.push({label:a.name,terms:k==='other'?a.terms+'の例':k==='web'?'週'+fw94(a.w)+'回':a.terms,total:a.amount('first')});
   const key=calcKey94(k),choice=selection81.plans[g]?.[key];
   if(key&&choice){
    const selected=monthly94(g,k,+choice.count,+choice.minute);
    rows.push({label:nameTrial83(key),terms:offer81(g,key).timing,total:selected.amount('first'),custom:true});
   }
 }
 return {entrance:costs37(g,1,120).initial-16500,rows};
}
function spec94(g,k,p,w,m,mode='bill'){
 return {g,k,p,w,m,mode};
}
function ref94(s){
 const key=s.mode==='calc'?'choose94':'bill94';
 return '#'+[key,level94[grades81.indexOf(s.g)]||'pick',s.k,s.p,s.w||0,s.m||0].join('-');
}
function mount94(s){
 const ref=ref94(s),key=ref.slice(1);
 if(!$(key)){
   const marker=document.createElement('span');marker.id=key;$('billKeys93').append(marker);
 }
 return ref;
}
function read94(key){
 const found=key.match(/^(bill94|choose94)-(j[123]|h[123]|grad|pick)-([a-z]+)-(month|first|year)-([0-6])-(0|120|150|180)$/);
 if(found){
  const [,mode,l,k,p,w,m]=found;
  const g=grades81[level94.indexOf(l)]||'';
  if(mode==='choose94'&&(Object.hasOwn(allKinds94,k)||['pair','which'].includes(k)))return spec94(g,k,p,+w,+m,'calc');
  if(eligible94(g,k,+w,+m))return spec94(g,k,p,+w,+m);
 }
 // Keep bookmarked links from the previous preview useful.
 const old=key.match(/^bill93-(j[123]|h[123]|grad)-([a-z]+)([345]?)-(first|year)$/);
 if(old){
  const [,l,k,n,p]=old,g=grades81[level94.indexOf(l)];
  const [w,m]=defaults94(g,k);
  if(eligible94(g,k,+n||w,m))return spec94(g,k,p,+n||w,m);
 }
 return null;
}
function elem94(tag,value){const item=document.createElement(tag);if(value)item.textContent=value;return item}
function link94(href,label){const a=elem94('a',label);a.href=href;return a}
function init94(s){
 const {g,k,p}=s;
 $('billBack93').classList.toggle('backSearch70',!!findBox.value.trim());
 $('billBack93').textContent=findBox.value.trim()?'検索結果に戻る':'学年別の月謝を見る';
 $('billBack93').href=findBox.value.trim()?'#read':'#costs';
 $('billTitle93').textContent='桜灯塾　'+(g?gradeLabel80(g):'料金の試算')+' ｜ '+(p==='year'?'４月〜翌２月の11か月':'月４週で試算');
 $('billHead93').textContent=names94[p]+'例';
 for(const key of ['billRows93','billNote93','billDetail93','billLinks93'])$(key).replaceChildren();
 $('billFold93').open=false;$('billFold93').hidden=s.mode==='calc';
}
// 第95案と同じ試算欄を使う。回答済みの条件は選択し直させない。
function choose94(spec){
 const {g,k,p,w,m}=spec,spot=$('billRows93'),note=$('billNote93'),nav=$('billLinks93');
 const form=elem94('div');form.className='inputs32 inputs94';spot.append(form);
 const restored=history.state?.fields95,values=restored?.hash===location.hash?{...restored}:{};
 const remember=()=>history.replaceState({...history.state,fields95:{...values,hash:location.hash}},'',location.href);
 function paint(focusKey){
  form.replaceChildren();nav.replaceChildren();
  let focus;
  function ask(key,label,options,describe){
   const group=elem94('label',label),sel=elem94('select');
   sel.add(new Option('選択してください',''));
   for(const opt of options)sel.add(new Option(describe(opt),String(opt)));
   const val=options.find(x=>String(x)===String(values[key]));
   sel.value=val==null?'':String(val);group.append(sel);form.append(group);
   if(key===focusKey)focus=sel;
   sel.addEventListener('change',()=>{values[key]=sel.value;remember();paint(key)});
   return val;
  }
  const types=k==='pair'?['pass','mix']:k==='which'?['group','mix']:null;
  const level=g||ask('grade','学年',grades81.slice(k==='web'?3:0,6),gradeLabel80);
  const kind=types?ask('kind','受講方法',types,x=>allKinds94[x]):k;
  const headline=k==='pair'?'通い放題':k==='which'?'通塾':allKinds94[k];
  $('billHead93').textContent=headline+'の'+names94[p]+'を試算';
  let n,t;
  const fixed=[];
  if(kind){
   const defaults=defaults94(level||'高2',kind);
   [n,t]=defaults;
   if(calcKey94(kind)){
     n=w||ask('week','週の回数',[1,2,3,4,5],n=>'週'+fw94(n)+'回');
     t=m||ask('minute','１回の時間',grid94,m=>m+'分');
     if(w)fixed.push('週'+fw94(w)+'回');
     if(m)fixed.push('各'+m+'分');
   }else if(kind==='other'){
     t=m||ask('minute','週６回・１回の時間',grid94,duration94);
   }else if(kind==='web'){
     if(level==='高3')n=w||ask('week','週の回数',[2,3,4,5],n=>'週'+fw94(n)+'回');
     else if(w)n=w;
     if(m)t=m;
     if(level)fixed.push('授業'+defaults[1]+'分＋小テスト30分');
   }
  }
  if(focus)focus.focus({preventScroll:true});
  const missing=Array.from(form.querySelectorAll('select')).filter(x=>!x.value).map(x=>x.parentNode.firstChild.textContent);
  if(missing.length){
   note.textContent=(fixed.length?fixed.join('・')+'。':'')+missing.join('と')+'を選んでください。';return;
  }
  if(!eligible94(level,kind,n,t)){
   note.textContent='この条件での料金は掲載していません。';
   nav.append(link94(kind==='web'?'#online3':'#costs','受講条件を確認する'));return;
  }
  const a=monthly94(level,kind,n,t);
  note.textContent=kind==='pass'?'成績により集団個別の併用が必須です。':terms96(a);
  const unit=p==='month'?'月額':p==='first'?'初月まで':'11か月';
  nav.append(link94(mount94(spec94(level,kind,p,n,t)),unit+' '+a.amount(p)+'　詳細を見る'));

 }
 paint();
}

function paintBill94(id){
 // A newly created fragment can miss native :target on same-document navigation.
 // Clear the fallback on every route, including back, home and non-fee links.
 const keys96=$('billKeys93');
 keys96.querySelector('.current95')?.classList.remove('current95');
 const s=read94(id);if(!s)return;
 mount94(s);
 if(!$(id)){
   const alias96=document.createElement('span');alias96.id=id;keys96.append(alias96);
 }
 $(id).classList.add('current95');
 init94(s);
 $('billLinks93').setAttribute('aria-live',s.mode==='calc'?'polite':'off');
 if(s.mode==='calc'){choose94(s);return}
 const {g,k,p,w,m}=s,key=calcKey94(k),grad=g==='浪人生';
 applyRates95(g,k,w,m);
 if(key){
  const c=calculators50[key];
  restoreDetail83({grade:g,key,count:String(w),minute:String(m)});
  if(!selection81.chosen)sync81(g,true);
 }else if(selection81.grade!==g||!selection81.chosen||k==='web'||k==='other')switch81(g,true);
 const rows=k==='all'?groupKinds94(g).map(kind=>row95(g,kind)):[monthly94(g,k,w,m)];

 const list=elem94('dl');list.className='pairs93';
 const breakdown=$('billDetail93');
 for(const item of rows){
  const div=elem94('div'),dt=elem94('dt',item.name),price=item.amount(p),dd=elem94('dd',price);
  if(item.terms){
   const sub=elem94('span'),pieces=terms96(item).split(/(（月\d+時間）|各\d+分|各[１２３]時間(?:30分)?)/);
   for(const [i,text] of pieces.entries())if(text)sub.append(i%2?elem94('bdi',text):document.createTextNode(text));
   dt.append(sub);
  }
  if(price.length>14)dd.className='long93';div.append(dt,dd);list.append(div);
  breakdown.append(elem94('h3',item.name),elem94('p',item.formula));
  if(p!=='month')breakdown.append(elem94('p','月額 '+item.amount('month')+(p==='year'?' × 11か月':'')+' ＋ 入会金 '+yen37(item.entrance)+' ＋ 有料体験３回 '+yen37(item.trial)));
 }
 const view=$('billRows93');view.append(list);
 if(k==='pass'||rows.some(a=>a.kind==='mix')){
  const a=link94('#pass77','成績により週１回以上の集団個別の併用が必須です（割引あり）。条件を見る');
  a.className='terms93';view.append(a);
 }
 const note=$('billNote93');
 note.textContent=p==='month'?'月額は税込です。入会金・必須の有料体験３回分・教材費は別途必要です。':'入会金と必須の有料体験３回分を含む税込額です。教材費は別途実費です。';
 if(p==='first'&&rows.length===1){
   const a=rows[0];
   note.textContent='翌月からは月額'+a.amount('month')+'。入会金と有料体験３回分は初回のみ。税込・教材費別途。';
 }
 if(grad)note.append(elem94('span','固定席の設備費・通常の施設費を含みます。'+(k!=='med'?'その他の学部の受講時間は最後の模試の判定に応じて決めます。':'')));
 if(p==='year'&&!grad)note.append(elem94('span','同じ月謝で11か月受講した例です。期間や受講回数により変わります。'));
 if(rows.some(a=>['solo','group'].includes(a.kind)))breakdown.append(elem94('p','施設費は月2,750円で試算。実際は月2,200〜3,300円です。'));
 const nav=$('billLinks93');
 if(key)nav.append(link94('#'+calculators50[key].details,'回数・時間を変えて試算する'));
 else if(k==='other')nav.append(link94('#byTime53','受講時間ごとの料金を比べる'));
 else nav.append(link94('#costs',gradeLabel80(g)+'の月謝を比較する'));
 for(const period of ['month','first','year'])if(period!==p)nav.append(link94(mount94({...s,p:period}),names94[period]+'を見る'));
}

// 本文の時間割から、選択した科目と日付を検索にも表示する。
// 年間計画の検索から来たときだけ、同じ学年欄に年間の取り組み例を表示する。
const examples95={
 plan:[
  '春は授業の翌日に例題を解き直し、夏は苦手な単元を復習。秋冬は模試で同じ間違いが減ったか確かめます。',
  '春は志望学部の配点と模試の答案を見比べ、夏は失点の多い単元を復習。秋は既習範囲の過去問を解き、冬に弱点を洗い直します。',
  '春は過去問と模試で失点の原因を探し、夏は苦手な単元を復習。秋は本番の時間で解き、冬は共通テストと二次の演習配分を調整します。'
 ],
 english:['春は主語と動詞を探し、夏は一文ずつ和訳。秋冬は訳の根拠を説明します。','春は文構造を確認。夏は段落を要約し、秋冬は初見の長文で解答の根拠を探します。','春は和訳、夏は英作文を添削後に書き直し、秋冬は時間を計って過去問を解きます。'],
 math:['春は授業の例題、夏はその類題に取り組み、秋冬は自力で最初の式を立てます。','春は例題を復習。夏は解法を選んだ理由を言葉にし、秋冬は初見の問題で試します。','春に苦手分野を絞り、夏は途中式の根拠を確認。秋冬は過去問を時間内に解きます。'],
 japanese:['春は古文の助動詞を覚え、夏は主語を補い、秋冬は短い一節を自力で訳します。','春は段落の要点を整理。夏は本文から根拠を拾い、秋冬は選択肢の誤りを説明します。','春は読み違いを分析。夏は要点を字数内にまとめ、秋冬は大問ごとの時間を計ります。'],
 physics:['春は力を図に描き、夏は正の向きを決めて立式。秋冬は単位まで確かめます。','春は運動方程式、夏は保存則を復習。秋冬は問題ごとに使い分けます。','春は弱点を確認。夏は条件の変化を図示し、秋冬は過去問で式を立て直します。'],
 chemistry:['春は単位、夏は物質量の換算を練習。秋冬は濃度と体積の計算に進みます。','春は反応式を復習。夏は物質量を表にし、秋冬は反応後に余る量を求めます。','春は計算を復習。夏は実験の操作を読み取り、秋冬は過去問で測定値の使い方を説明します。'],
 biology:['春は用語を覚え、夏は図に名称を記入。秋冬は各部の働きを説明します。','春はグラフの軸を確認し、夏は２群を比較。秋冬は結果を一文でまとめます。','春は実験の目的を整理。夏は結果と仮説を区別し、秋冬は過去問の考察を字数内に書きます。'],
 earth:['春は図録で岩石を見分け、夏は地層を観察。秋冬は特徴を自分の言葉で説明します。','春は地質図の記号を確認。夏は出来事を順に並べ、秋冬は根拠を説明します。','春は図の読み方、夏は観測データを復習。秋冬は両方を使って選択肢を絞ります。'],
 society:['春は用語、夏は時期や場所を整理。秋冬は背景を自分の言葉で説明します。','春は年表や統計を読み、夏は前後の変化を比較。秋冬は理由を説明します。','春は知識の穴を埋め、夏は資料を読み比べます。秋冬は時間を計って演習します。'],
 informatics:['春は単位の変換、夏は表の読み取りを練習。秋冬は身近なデータを整理します。','春は条件分岐、夏は繰り返しを学び、秋冬は変数の値を手で追います。','春は基本操作を復習。夏は入出力の条件を整理し、秋冬は共通テスト形式の問題を解きます。']
};
const years95=new Map();
let undoYear95=null;
function setupYears95(){
 for(const [area,items] of Object.entries(examples95)){
  items.forEach((body,i)=>{
   const g=i+1,base=area==='plan'?'plan74-'+g:'goal74-'+area+'-'+g,node=$(base);
   if(!node)return;
   const id='year95-'+area+'-'+g;
   const marker=elem94('span');marker.id=id;marker.hidden=true;
   node.closest('.page').append(marker);
   years95.set(id,{base,node,g,area,body});
  });
 }
}
function annualResult95(item){
 const entry=[...years95].find(([,data])=>'#'+data.base===item.href);
 if(!entry)return item;
 const [id,{g,area,body}]=entry;
 const subject=subjectList74.find(el=>el.id===area);
 const label=subject?subject.label+'の年間学習例':levels74[g-1]+'の年間学習例';
 return {...item,href:'#'+id,label,blurb:subject?body:''};
}
function showYear95(target){
 if(undoYear95){undoYear95();undoYear95=null}
 const rec=years95.get(target?.id);if(!rec)return target;
 const {node,area,g,body}=rec,isPlan=area==='plan';
 const text=isPlan?node.nextElementSibling:node.querySelector('dd');
 const before=[...text.childNodes],head=node.firstChild,old=head.nodeValue;
 if(isPlan)head.nodeValue=levels74[g-1]+'　年間の進め方の例';
 const jump=text.querySelector('a.to93');
 if(jump&&body.includes('過去問')){
   const [first,last]=body.split('過去問');
   text.replaceChildren(first,jump.cloneNode(true),last);
 }else text.textContent=body;
 node.classList.add('annual95');
 undoYear95=()=>{text.replaceChildren(...before);if(isPlan)head.nodeValue=old;node.classList.remove('annual95')};
 return node;
}

const clocks94=new Map();
function setupTimes94(){
 for(const [page,subjects] of Object.entries({
   common93:['social','japanese','reading','listening','science','math1','math2','info'],
   early93:['japanese','science','essay','english','math'],
   middle93:['science','math','english']
 })){
  const el=$(page),prefix=page==='common93'?'ct':page==='early93'?'early':'mid';
  const lead=el.querySelector('.lead93'),original=lead.innerHTML;
  const days=Array.from(el.querySelectorAll('h2'));
  const add=(key,row,date,subject,when)=>{
    const id=prefix+'94-'+key;
    row.id=id;row.classList.add('clock94');
    clocks94.set(id,{page,row,date,subject,when,lead,original});
  };
  const common=page==='common93';
  const date=i=>common?days[i<4?0:1].textContent.split('　').at(-1):lead.querySelector('strong').textContent;
  for(const [i,row] of [...el.querySelectorAll('dl.pairs93>div')].entries()){
    const key=subjects[i],name=key==='reading'?'英語リーディング':row.querySelector('dt').firstChild.textContent;
    const dd=row.querySelector('dd').cloneNode(true);
    dd.querySelectorAll('br').forEach(br=>br.replaceWith('、'));
    const time=dd.textContent.replace(/　/g,' ').replace(/\s+/g,' ').trim();
    const length=common?['','（90分）','（80分）','（解答30分）','','（70分）','（70分）','（60分）'][i]:'';
    add(key,row,date(i),name,time+length);
  }
  if(common)days.forEach((h,i)=>add('day'+(i+1),h,date(i*4),i?'２日目':'１日目',i?'理科・数学①・数学②・情報Ⅰ':'地歴・公民・国語・外国語・英語リスニング'));
 }
 const route=read94(location.hash.slice(1));if(route)mount94(route);
}
function focusClock94(page,node){
 if(!['common93','early93','middle93'].includes(page.id))return;
 const selected=clocks94.get(node.id);
 const data=selected||[...clocks94.values()].find(x=>x.page===page.id);
 if(!data)return;
 page.querySelectorAll('.on94').forEach(x=>x.classList.remove('on94'));
 if(!selected){data.lead.innerHTML=data.original;return}
 const {lead,subject,when,date,row}=selected;
 row.classList.add('on94');
 lead.replaceChildren(elem94('strong',date+'　'+subject),elem94('br'),document.createTextNode(when));
}
function guide94(q){
 const k=normal74(q).replace(/共テ(?!スト)/g,'共通テスト');
 const day=dayGuide94(k);if(day)return day;
 if(/過去問|赤本|かこもん|過去入試問題/.test(k)&&!/何年分|何年ぶん|何年度|公開|掲載|ダウンロード/.test(k)&&/何年生|何年から|何年時|何年で始|なんねんせい|なんねんから|何年の?とき|高[123].*(始め|早い|早すぎ|から解)/.test(k))
  return [guide93('pastGrade94','過去問は何年生から？','勉強法　過去問','高１・高２でも、習った範囲から１問。全範囲を終えたら時間を計って１年分を解きます。')];
 if(!current75(k)||/足り|たりな|不足|切れ|間に合|勉強|自習|時間配分|時間の?使い方|学習|練習|いつから始|集合|追試|入室|遅刻|推薦|総合型|相談|対策|申込|出願|試験場|アクセス|過去問|配点|目標|割れる/.test(k))return null;
 const ct=/共通テスト|大学入学共通|センター試験|リスニング|リーディング/.test(k);
 if(!/時間|時刻|何時|何分|開始|終了|何日|何曜日|いつ|日程|タイムテーブル|日目|なんじ|なんぷん/.test(k))return null;
 const prefix=ct?'ct':/中期/.test(k)?'mid':/前期/.test(k)?'early':'';
 if(!prefix||!ct&&/後期|面接/.test(k)||/試験日程|入試日程/.test(k)&&!ct&&!/試験時間|時間割|時刻/.test(k))return null;
 const list=[];
 const find=key=>{
  const id=prefix+'94-'+key,d=clocks94.get(id);if(!d)return;
  const section=ct?'共通テスト':prefix==='mid'?'工学部中期':'前期';
  list.push(guide93(id,section+'　'+d.subject+'の時間割','2027年度　'+d.date,d.when));
 };
 if(ct&&/情報/.test(k.replace(/時間割情報|日時情報|入試情報|受験情報/g,'')))find('info');
 if(/地歴|地理|日本史|世界史|歴史|公民|社会|政経|政治|倫理|公共/.test(k))find('social');
 if(/国語|現代文|古文|漢文/.test(k.replace(/外国語/g,'')))find('japanese');
 if(/理科|物理|化学|生物|地学/.test(k.replace(/工学部|農学部|理学部/g,'')))find('science');
 if(/小論文/.test(k))find('essay');
 if(/数学|数[12ⅰⅱ一二]|数[ab]/.test(k)){
   if(!ct)find('math');
   else{
     const first=/数(?:学)?[1ⅰ一a]|数(?:学)?①|数学?i(?!i)/.test(k);
     const second=/数(?:学)?[2ⅱ二b]|数(?:学)?②|数学?ii|bc/.test(k);
     if(first||!second)find('math1');if(second||!first)find('math2');
   }
 }
 if(/英語|外国語|リーディング|リスニング|英[lr]|英読|英聴/.test(k)){
   if(!ct)find('english');
   else{
     const listening=/リスニング|英語?l|英聴/.test(k),reading=/リーディング|英語?r|英読/.test(k);
     if(reading||!listening)find('reading');if(listening||!reading)find('listening');
   }
 }
 if(ct&&!list.length){
   if(/[1一]日目|初日/.test(k))find('day1');
   if(/[2二]日目/.test(k))find('day2');
 }
 return list.length?list:null;
}
function dayGuide94(k){
 if(!current75(k))return null;
 const ct=/共通テスト|共テ|センター試験|大学入試センター/.test(k);
 const pdf='https://www.dnc.ac.jp/albums/abm.php?d=753&f=abm00017931.pdf#page=';
 const official=(p,title,text)=>r75(pdf+p,title+'（PDF・'+p+'ページ）','2027年度　大学入試センター公式',text);
 if(ct){
   if(/追試/.test(k))return [official(22,'共通テストの追試験','１月23日（土）・24日（日）。申請方法はこちら。科目別の時刻は追試験の案内で確認してください。')];
   if(/忘れ|紛失|なくした/.test(k)&&/受験票/.test(k))return [official(8,'共通テストの受験票を忘れたとき','試験場本部で仮受験票の交付を受けます。入室に間に合わない場合は試験室の監督者に申し出てください。')];
   if(/何時に集合|集合時刻|集合時間|何時までに|何時集合|入室|何時に行|何時に着/.test(k)&&!/遅刻|何分前|配慮/.test(k)){
     let time=/情報/.test(k)?'情報Ⅰは16:45':/リスニング/.test(k)?'英語リスニングは17:15':/リーディング|外国語/.test(k)?'外国語の筆記は15:05':/国語/.test(k)?'国語は12:45':/数(?:学)?(?:2|ii|二|b)/.test(k)?'数学②は14:45':/数(?:学)?(?:1|i|一|a)/.test(k)?'数学①は12:45':'';
     const multi=/地理|地歴|公民|歴史|日本史|世界史|理科|物理|化学|生物|地学/.test(k);
     const text=time?time+'までに指定の試験室に入室します。':multi?'２科目登録は9:00、１科目登録は10:10までに入室します。':'科目ごとに入室の締切が違います。地歴・公民と理科は２科目登録で9:00、１科目登録で10:10です。';
     return [official(4,'本試験の入室終了時刻',text)];
   }
 }
 if(!ct&&/入試|試験|受験|大阪公立|二次|選抜/.test(k)&&/忘れ物|持ち物|持参物|持ちもの|受験票を忘れ/.test(k))
  return [r75('https://www.omu.moe/news/2026-10-23-8b016fe0.html','入試当日の持ち物と受験上の注意','大阪公立大学公式','受験する選抜の案内を確認してください。一般選抜の注意事項は出願開始時までに掲載予定です。')];
 return null;
}

const admissions93='https://www.omu.moe/news/2026-10-23-0b60dfc2.html';
const exams93='https://www.omu.moe/news/2026-10-07-b4ebd48d.html';
const commonOfficial93='https://www.dnc.ac.jp/kyotsu/shiken_jouhou/r9/';
const guide93=(id,name,subtitle,summary='')=>r75('#'+id,name,subtitle,summary);
function school93(q){
 if(isAcademy92(q))return true;
 if(/^(?:オンライン|online|マンツーマン|既卒|浪人)(?:初月|総額|年額|年間|初年度|合計)/.test(q)&&!/大学|入学金/.test(q))return true;
 if(/大学|入試|共通テスト|授業料無償|奨学|学費|減免|入学料|入学金/.test(q))return false;
 return /初月|初年度|初期費用|年間|年額|合計|総額/.test(q)&&(/オンライン|online|塾|マンツーマン|浪人|既卒/.test(q)||schoolYears92(q).length>0);
}
function newGuide93(q){
 const k=normal74(q).replace(/共テ(?!スト)/g,'共通テスト');
 const common=/共通テスト|大学入学共通|センター試験/.test(k);
 const past=/過去問|赤本|かこもん|過去入試問題/.test(k);
 const english=/英語|英単語|英文|長文|リスニング|リーディング|英作文|外国語/.test(k);
 const ask=/相談|問い合わせ|問合|連絡先|窓口/.test(k);
 const spend=/費用|料金|初年度|年額|年間|実習費|負担金|いくら|学費|授業料|入学料|入学金|合計|総額|総費用|学納金|納入金/.test(k);
 const vet=/獣医/.test(k);
 const first=/初年度|初年|合計|総額|総費用|1年目|入学時|初回|最初|初月|初期/.test(k);
 const year=/年額|年間|毎年|1年分|一年分/.test(k);
 const warnYear=rows=>{
  if(rows.length&&!current75(k))rows[0].notice='このページは2027年度の案内です。ご指定の年度は公式資料をご確認ください。';
  return rows;
 };
 if(!ask&&spend&&!/無償|減免|免除|奨学|支援|受験料|検定料|生活費|家賃|交通費|宿泊|受験費用|一人暮らし/.test(k)){
  if(vet&&(first||year)){
   const vetSum=guide93('extras91','獣医学部の初年度合計（減免前）','2027年度　入学料・授業料・負担金','大阪府民及びその子は1,002,800円、その他の方は1,102,800円。教材費などは別途です。');
   const vetYear=guide93('vetYear93','獣医学部の授業料と負担金','2027年度　年間・減免前','年間720,800円。初年度は入学料が別途必要です。');
   return warnYear(first?[vetSum,vetYear]:[vetYear,vetSum]);
  }
  if((first||year)&&/学費|授業料|大学|入学料|入学金|納入金|学納金|初年度|いくら|費用/.test(q)){
   const rows=charges91(k);
   if(year&&!first)rows[0]=guide93('tuition','年間授業料は535,800円','2027年度　大阪公立大学の学費','減免前。初年度は入学料、獣医学部は毎年185,000円の負担金も必要です。');
   return warnYear(rows);
  }
 }
 const examTime=/試験時間|しけんじかん|時間割|時間表|実施時間|試験時刻|開始時間|開始時刻|終了時間|終了時刻|何時から|何時まで|何時に|何分間|制限時間|所要時間|解答時間|タイムテーブル|時間帯|試験何分/.test(q)||
  (/何分|何時間|何時|時間$/.test(k)&&(/二次|2次|前期|中期|後期|試験|共通テスト|リーディング|リスニング|本番/.test(k)||english&&!/勉強|学習|自習|復習|練習|対策|過去問|1日|毎日/.test(k)));
 const lack=/足り|たりな|不足|足らん|足らな|取れな|とれな|確保|作れな|ない|無い|間に合わ|間にあわ/.test(k);
 const practice=/配分|時間切れ|解き終|読めない|終わらな|早く解|遅い/.test(k);
 const clockRows=[
  guide93('early93','前期の試験時間','2027年度　大阪公立大学','２月25日（木）。教科・方式ごとの時間を確認できます。'),
  guide93('middle93','工学部中期の試験時間','2027年度　大阪公立大学','３月８日（月）。理科・数学・外国語の順です。'),
  guide93('late93','後期の試験時間','2027年度　大阪公立大学','３月12日（金）。志望先ごとに終了時刻が異なります。')
 ];
 const ct=guide93('common93','共通テストの時間割','2027年度　本試験','１月16日（土）・17日（日）の科目別の開始・終了時刻');
 const e=guide93('englishTime93','英語の試験時間','2027年度　大阪公立大学','前期100分、工学部中期60分、理学部化学科後期120分です。');
 const date=guide93('exam91','一般選抜の試験日','2027年度　大阪公立大学');
 if(examTime&&!/1日|毎日|一日/.test(k)&&!ask&&!lack&&!practice&&!/勉強|学習|復習|家庭|授業|自習|開館|窓口|入室|集合|推薦|総合型|追試|出願/.test(k)){
  if(common||/リスニング|リーディング/.test(k)){
   if(english)ct.blurb='英語は１月16日。リーディングは80分、リスニングは機器確認を含む60分（解答30分）。';
   else if(/数学/.test(k))ct.blurb='１月17日。数学①は13:00〜14:10、数学②は15:00〜16:10です。';
   else if(/国語/.test(k))ct.blurb='国語は１月16日 13:00〜14:30（90分）です。';
   else if(/理科|物理|化学|生物|地学/.test(k))ct.blurb='１月17日。２科目登録は9:30、１科目登録は10:40からです。';
   return warnYear(english?[ct,e]:[ct,date]);
  }
  const which=/中期/.test(k)?1:/後期/.test(k)?2:/前期/.test(k)?0:-1;
  if(english){
    if(which===1)return warnYear([clockRows[1],e]);
    if(which===2)return warnYear([clockRows[2],e]);
    return warnYear([e,ct]);
  }
  if(which>=0)return warnYear([clockRows[which],date]);
  if(/二次|2次|一般選抜|数学|理科|国語|小論文|面接|工学部|学域|物理|化学|生物|地学|学部/.test(k))return warnYear(clockRows);
  return warnYear([ct,clockRows[0],date]);
 }
 const load=/勉強|自習|学習|宿題|復習|受験準備|課題|毎日|平日|休日|1日|一日|放課後/.test(k);
 const club=/部活|部活動|クラブ|練習日/.test(k);
 const exam=/過去問|試験|模試|共通テスト|大問|テスト|二次|解答|解く|解き|長文を読む|時間配分/.test(k);
 const free=guide93('lack93','勉強時間が足りないときの優先順位','勉強法　学習計画','今日の締め切りと、次の試験で取り返したい１問から選びます。');
 const englishPlan=guide93('englishPlan93','英語の勉強時間が足りないとき','勉強法　英語','20分で、読めなかった１段落を復習する例です。');
 const hours=guide93('hours93','１日に必要な勉強時間の決め方','勉強法　学習時間','週12時間分の課題を６日で進める例なら、１日平均２時間です。');
 const timing=guide93('timing92','過去問で時間が足りないときは？','勉強法　試験中の時間配分');
 const many=guide93('howMany93','過去問は何年分解く？','勉強法　過去問','まず１年分を解き直し、別の年度で同じ失点が減ったか確かめます。');
 const start=guide93('startPast93','過去問はいつから始める？','勉強法　過去問','志望先が決まったら１年分を見て、習った単元の１問から始めます。');
 const pastOfficial=r75('https://www.omu.moe/news/2026-10-15-5d486c56.html','大学が公開している過去問・解答例','大阪公立大学公式','一般選抜の2026〜2024年度分。一部非掲載の問題があります。');
 if(past&&/何年|何か年|何ヵ年|何カ年|何年度|何回分|なんねん|何個|何冊|何回やる|どれくらい|どのくらい/.test(k)){
   return /掲載|公開|載って|見られ|ダウンロード|あるか|あります/.test(k)?[pastOfficial,many]:[many,pastOfficial];
 }
 if(past&&/いつから|いつ始|何月|始める時期|始め時|開始時期|何年生から|始めたら/.test(k))return [start,many];
 if(!ask&&/何時間|なんじかん|何分勉強|勉強何分|勉強時間目安|勉強時間どれ|どれくらい勉強|何分学習/.test(k)&&(!exam||load)&&!/通学|移動|アクセス|通う/.test(k))return [hours,english?englishPlan:free];
 if(!ask&&!/提出期限|締切|出願|遅刻|乗換|通学|手続|会場|集合|交通|試験場|電車/.test(k)&&/時間|間に合わ|間にあわ/.test(k)&&lack){
  if(club&&!/試験中|本番|大問/.test(k))return [first72('#club'),free].filter(Boolean);
  if((load&&!exam)||/勉強時間|学習時間|自習時間|時間がなくて勉強|勉強する時間|勉強に使える時間/.test(k))return english?[englishPlan,free]:[free,hours];
  if(!exam&&!english&&!subjectList74.some(s=>s.test.test(k)))return [timing,free];
 }
 return null;
}
function related93(q){
 const guide=r75(admissions93,'一般選抜・推薦・入試に関するお知らせ','大阪公立大学公式');
 const desk=r75('https://www.omu.moe/for/examinee/','受験生への案内と入試課の連絡先','大阪公立大学公式');
 const requirements=r75(exams93,'選抜方式別の募集要項','大阪公立大学公式');
 const center=r75(commonOfficial93,'令和９年度の受験案内と最新情報','大学入試センター公式');
 const k=normal74(q);
 if(/共通テスト|共テ|リスニング|大学入試センター/.test(k))return [center,first72('#admission')];
 if(/受験上.*配慮|合理的配慮|障がい|障害|特別措置/.test(k))return [r75('https://www.omu.moe/news/2026-10-14-021e8117.html','受験上の配慮の申請について','大阪公立大学公式'),desk];
 if(/検定料.*(?:返|払戻)|(?:返還|返金).*検定料/.test(k))return [r75('https://www.omu.moe/news/2026-10-20-d32790d8.html','入学検定料の返還申請','大阪公立大学公式'),desk];
 if(/忘れ物|持ち物|遅刻|入室|集合時刻|集合時間|試験当日|体調不良|欠席|注意事項|筆記用具/.test(k))return [r75('https://www.omu.moe/news/2026-10-23-8b016fe0.html','受験上の注意を確認する','大阪公立大学公式'),first72('#venue')||desk];
 if(/会場|試験場|宿泊|持ち物|電車|ホテル|乗り換え|交通|受けられる|受験できる場所/.test(k))return [first72('#venue'),desk];
 if(/入試|選抜|出願|日程|募集|願書|検定料|入学|資格|受験票|欠席|配慮|推薦|面接|総合型|時間割|試験/.test(k))return [requirements,guide];
 if(/過去問|赤本|解答例/.test(k))return [first72('#study'),guide];
 if(/保護者|子ども|模試|判定/.test(k))return [first72('#family'),first72('#study')];
 const sb=subjectList74.find(it=>it.test.test(k));
 if(sb||/学習|勉強|復習|教科|科目|計画/.test(k))return [sb?r75(sb.href,sb.label+'の勉強法','科目別の対策'):first72('#subjects71'),first72('#study')];
 if(/学部|学科|学域|配点|問題|定員|単位/.test(k))return [first72('#subject'),requirements];
 return [guide,desk];
}


function search(){
 saved72=null;

 const words=findBox.value.trim().normalize('NFKC').split(/[\s、,]+/).map(norm).filter(Boolean);
 const active=!!words.length;
 $('answers').hidden=!active;$('erase').hidden=!findBox.value;$('readerIndex').hidden=active;
 hits.replaceChildren();if(!active)return;
 const q=words.join('');
 const target=menu71.get(q);
 const score=e=>{
  let n=words.reduce((v,w)=>v+(norm(e.label)===w?40:norm(e.label).includes(w)?14:norm(e.category).includes(w)?4:1),0);
  if(norm(e.label)===q)n+=100;
  if(e.href===target)n+=250;
  if(e.href==='#recommend'&&/推薦|出願資格|評定/.test(q))n+=35;
  if(e.href==='#admission'&&/出願期間|入試日程/.test(q)&&!q.includes('推薦'))n+=33;
  if(e.href==='#parents'&&q.includes('声かけ'))n+=70;
  if(e.href==='#family'&&q==='保護者')n+=60;
  if(e.href==='#tuition'&&q==='学費')n+=50;
  if(e.href==='#subject'&&q==='配点')n+=65;
  if(e.href==='#english70'&&q.includes('英語')||e.href.startsWith('#learn-')&&norm(e.label).startsWith(words[0]))n+=45;
  if(e.category==='学部別入試情報'&&/配点|科目|倍率|最低点/.test(q)&&words.some(w=>w.length>=2&&norm(e.label).includes(w)))n+=38;
  return n+(e.href.startsWith('#')?1:0);
 };
 const seen71=new Set();
 const matches71=e=>e.href===target||words.every(w=>e.key.includes(w)||e.key.replaceAll(' ','').includes(w)||(/推薦|出願|評定|資格/.test(w)&&e.href==='#recommend'&&w.split(/(学校推薦型選抜|推薦|出願資格|出願期間|出願条件|評定|出願|日程)/).filter(Boolean).every(m=>e.key.includes(m))));
 let list=content.filter(matches71).sort((x,y)=>score(y)-score(x)).filter(r=>{if(seen71.has(r.href))return false;seen71.add(r.href);return true});
 const school91=academy94(q,findBox.value);
 list=school91?(billSearch94(q,findBox.value)||academy92(q).filter(Boolean)):(learningPlan95(q,findBox.value)||guide94(q)||newGuide93(q)||guidance92(q,words,list));
 $('count').textContent=school91?'塾のご案内　'+list.length+'件':list[0]?.notice?'検索のご案内':list.length?(list.some(x=>x.info)&&list.length>5?'合格最低点・倍率':'検索結果　'+list.length+'件'):'一致する記事はありません';
 if(list[0]?.notice){
  const p=document.createElement('p');p.className='notice73';p.textContent=list[0].notice;hits.append(p);
 }
 if(!list.length){
  const p=document.createElement('p');p.className='none70';
  p.textContent='関連する案内から確認できます。';hits.append(p);
  list=related93(q).filter(Boolean).slice(0,2);
 }
 let grouped=null;
 const facultyCount=list.filter(i=>i.category==='学部別入試情報').length;
 const groupMajors=facultyCount>=6&&list.length>facultyCount&&!words.some(w=>w.includes('学科')||w.includes('学類'));
 for(const item of list){
  const a=document.createElement('a');a.className='jump';a.href=item.href;
  if(item.href==='#recommend')a.dataset.faculty71=inferFaculty71();
  if(!item.href.startsWith('#')){a.target='_blank';a.rel='noopener noreferrer'}
  const lines=document.createElement('span'),kind=document.createElement('small');
  kind.textContent=item.category+(item.href.startsWith("#")?"":"　別タブ");lines.append(kind,item.label);a.append(lines);
  if(item.blurb){
   const note=document.createElement('small');note.className='preview74';note.textContent=item.blurb;lines.append(note);
  }
  if(item.code74)a.dataset.pick74=String(item.code74);
  if(item.info){
   kind.textContent=item.head||(item.real?'2026年度　実質倍率':'2026年度　合格最低点 / 満点');if(item.kind)a.dataset.kind=item.kind;
   for(const info of item.info){
    const line=document.createElement('small');line.className='result72';line.textContent=info;lines.append(line);
   }
  }
  if(groupMajors&&item.category==='学部別入試情報'){
   if(!grouped){
    grouped=document.createElement('details');grouped.className='more71';
    const more=document.createElement('summary');more.textContent=(item.info?'学科名から選ぶ':'学部・学科別に見る')+'（'+facultyCount+'件）';grouped.append(more);
   }
   grouped.append(a);
  }else hits.append(a);
 }
 if(grouped)hits.append(grouped);
}
const find11=$('finder');
function set11(active,focus){
 if(!active){findBox.value='';search()}
 if(focus)findBox.focus({preventScroll:true});
}
findBox.addEventListener('keydown',event=>{
 if(event.isComposing)return;
 if(event.key==='Enter'&&findBox.value.trim()){event.preventDefault();search();const a=hits.querySelector('a');if(a)a.focus()}
});
$('cancel70').addEventListener('click',()=>{set11(false,true);window.scrollTo(0,0)});
function guideState70(page){
 const info=page.classList.contains('info');
 if(!info)return;
 const searching=!!findBox.value.trim();
 const section=page.querySelector('.col');
 if(!section)return;
 for(const a of section.querySelectorAll('a.subindex,a.link')){
  if(a.getAttribute('href')!=='#read'&&!['engback8','compback9'].includes(a.id))continue;
  if(a.getAttribute('href')!=='#read'){
    if(['#engineering','#engMid75','#engEarly75'].includes(a.getAttribute('href'))&&page.id==='compare')continue;
    if(page.id==='engineering'&&['#subject','#teaching','#priority76'].includes(a.getAttribute('href')))continue;
  }
  a.setAttribute('href','#read');a.classList.toggle('backSearch70',searching);
  a.textContent=searching?'検索結果に戻る':'教科書の目次に戻る';
 }
}

let saved72=null,returning70=null,step73=null,chosen73='',reveal73=null;
const dayPanes73=Array.from($('results72').querySelectorAll('[data-day]'));
const parts73=[...$('results72').querySelectorAll('.focusUnit73')];
for(const fold of $('results72').querySelectorAll('details.faculty73')){
 fold.addEventListener('toggle',()=>{
  if(!fold.open||!fold.offsetHeight||!$('list73').offsetHeight)return;
  const box=fold.getBoundingClientRect();
  if(box.top<72||box.bottom>innerHeight-12)window.scrollBy({top:box.top-(innerWidth<760?72:96),behavior:'instant'});
 });
}
function show73(node){
 const focus=node.closest('.focusUnit73');
 const term=node.dataset.set||node.closest('[data-day]')?.dataset.day||'前期';
 const type=!!focus;
 const from=step73&&step73.el.hash===location.hash?step73:null;
 $('list73').hidden=type;
 $('focus73').hidden=!type;
 reveal73=null;
 for(const unit of parts73)unit.hidden=unit!==focus;
 if(focus){
  const toDay=node.dataset.set||focus.querySelector('.set73').dataset.set;
  const back=from?.route||dayPage73[toDay];
  $('all72').href=back;
  $('all72').textContent=toDay+'の学部別一覧'+(from?'に戻る':'を見る');
  for(const set of focus.querySelectorAll('.set73')){
   set.style.order=set.dataset.set===toDay?'-1':'0';
   for(const row of set.querySelectorAll('.part73'))row.style.order=chosen73&&row.dataset.k73===chosen73?'-1':'0';
  }
  chosen73='';
  return;
 }
 for(const link of $('results72').querySelectorAll('[data-term73]')){
  if(link.dataset.term73===term)link.setAttribute('aria-current','page');
  else link.removeAttribute('aria-current');
 }
 for(const p of dayPanes73)p.hidden=p.dataset.day!==term;
 const target=node.closest('.faculty73');
 const matrix=dayPanes73.find(p=>!p.hidden);
 const saved=step73&&step73.route===location.hash?step73:null;
 const pick=target||saved?.el.closest('.faculty73')||(term==='中期'?matrix.querySelector('details'):null);
 for(const fold of matrix.querySelectorAll('details'))fold.open=fold===pick;
 if(saved||target)reveal73=saved||{el:target,top:93};
 step73=null;
}

document.addEventListener('click',ev=>{
 const a=ev.target.closest('a[href^="#"]');
 if(!a||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;
 if(a.closest('.matrix73')&&a.matches('.pick73'))step73={el:a,route:location.hash,top:a.getBoundingClientRect().top};
 if(a.dataset.kind)chosen73=a.dataset.kind;
 if(a.closest('#hits'))saved72={a,top:a.getBoundingClientRect().top,query:findBox.value};
 if(a.dataset.faculty71!==undefined){chooser71.value=a.dataset.faculty71;profile71()}
 if(a.matches('.backSearch70')&&a.hash==='#read')returning70=findBox.value;
 if(a.closest('.jour70')&&a.hash==='#read'){set11(false,false);returning70=null}
},true);
findBox.addEventListener('input',search);
$('erase').addEventListener('click',()=>{findBox.value='';search();findBox.focus()});
function navigate74(page,node){
 const age=node.id.match(/^(?:goal74-[a-z]+|plan74)-([123])$/)?.[1];
 const book=page.id==='subjects71'||page.id==='english70', study=page.id==='study';
 if(book){
  for(const a of page.querySelectorAll('.cross74')){
   const box=a.closest('details')||page;
   const highlight=age&&box.contains(node);
   a.href=highlight?'#plan74-'+age:'#study';
   a.textContent=highlight?levels74[age-1]+'の学習計画を見る':'学年別の学習計画を見る';
  }
 }
 if(study||book){
  const back=page.querySelector('.return74');
  if(back)back.remove();
  if(age){
   const prev=saved72?.a?.hash?.match(/^#goal74-([a-z]+)-([123])$/);
   const g=subjectList74.find(x=>x.id===prev?.[1]);
   if(study&&g&&prev[2]===age){
    const a=document.createElement('a');a.className='return74 cross74';a.href=saved72.a.hash;
    a.textContent=levels74[age-1]+'の'+g.label+'の勉強法に戻る';node.nextElementSibling.after(a);
   }else if(study){
    const a=document.createElement('a');a.className='return74 cross74';a.href='#subjects71';a.textContent='科目別の勉強法と学年ごとの目標を見る';node.nextElementSibling.after(a);
   }
  }
 }
}
function sync75(){
 const mid=$('dates8').querySelector('input[value="mid"]').checked;
 const read=$('engineering').querySelector('a[href^="#score29"]');
 read.href=mid?'#score29M':'#score29E';
 read.querySelector('span').textContent='2026年度 '+(mid?'中期':'前期')+'の合格最低点・倍率';
}
$('dates8').addEventListener('change',()=>{
 sync75();
 const mid=$('dates8').querySelector('input[value="mid"]').checked;
 history.replaceState(history.state,'',mid?'#engMid75':'#engEarly75');
});
let jump75=()=>{};
const nav76=document.createElement('nav');
nav76.className='nav76';
nav76.setAttribute('aria-label','桜灯塾のご案内');
nav76.innerHTML='<a href="#home">塾トップ</a><a href="#school">塾案内の目次</a><a href="#read">受験の教科書</a><a href="#fees">天王寺で通塾</a><a href="#online3">ONLINE 料金表</a>';
const menu76=document.createElement('nav');
menu76.className='menu76';
menu76.setAttribute('aria-label','ご案内メニュー');
menu76.innerHTML='<a href="#home">塾トップ</a><a href="#school">塾案内の目次</a>'+[...document.querySelectorAll('#school .index76 a')].map(a=>'<a href="'+a.hash+'">'+a.querySelector('b').textContent+'</a>').join('')+'<a href="#faq77">入塾前のよくある質問</a><a href="#read">大阪公立大学受験の教科書</a><a href="#consult">保護者の無料相談</a>';
function go(focus){
 document.querySelectorAll('details.services[open]').forEach(d=>d.open=false);
 const requested95=location.hash.slice(1),node=showYear95($(requested95))||$('home'),page=node.closest('.page')||$('home');
 if(node.id==='compare46'){pick34('');compareOpen46(true)}
 if(page.id==='fees' && node.closest('.sheet34')){pick34(node.closest('.sheet34').id)}
 if(page.id==='online3'||page.id==='fees'){
  for(let ancestor=node;ancestor&&ancestor!==page;ancestor=ancestor.parentElement){
   if(ancestor.tagName==='DETAILS')ancestor.open=true;
  }
 }
 if(page.id==='read'&&returning70!==null){
  if(findBox.value!==returning70){findBox.value=returning70;search()}
  returning70=null;
 }
 if(page.id==='results72'){
   show73(node);
   const jump=$('score29').querySelector('a.plain11');
   jump.href=node.id==='score29M'?'#engMid75':node.id==='score29E'?'#engEarly75':'#engineering';
   jump.textContent=node.id==='score29M'?'情報工学科の中期の配点を見る':node.id==='score29E'?'情報工学科の前期の配点を見る':'情報工学科の前期・中期の配点を見る';
 }
 if(page.id==='engineering'){
   const day=node.id==='engMid75'?'mid':'early';
   $('dates8').querySelector('input[value="'+day+'"]').checked=true;
   sync75();
 }
 if(page.id==='compare'&&node.classList.contains('mark75'))jump75(node.id);
 if(page.id==='study'){
   for(const a of page.querySelectorAll('.rank75 a')){
    if(a.hash===location.hash)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
   }
 }
 focusClock94(page,node);
 guideState70(page);
 navigate74(page,node);
 if(node.matches('#tuition details,details.more92'))node.open=true;
 if(page.id==='subjects71'||page.id==='recommend'){
   for(const dt of page.querySelectorAll('details[name="lessons71"],#balance71'))dt.open=dt===node||dt.contains(node);
 }

 if(page.id==='venue')page.querySelector('details[name=part11-venue]').open=true;
 if(page.id==='admission')page.querySelector('details[name=part11-admission]').open=true;
 if(page.id==='subject'&&$('faculty').dataset.chosen){
  const idx=$('faculty').selectedIndex;
  const links=Array.from(document.querySelectorAll('.majorindex a[data-campus]'));
  for(const el of links)el.classList.toggle('match',Number(el.dataset.campus)===idx);
  const selected=links.find(el=>Number(el.dataset.campus)===idx);
  if(selected){
   for(const dg of document.querySelectorAll('.majorindex details'))dg.open=dg===selected.closest('details');
   $('interest').textContent='通学先で選んだ「'+$('faculty').value+'」の入試情報に印をつけました。';
   $('interest').hidden=false;
  }
 }
 const sim=node.id==='simulate';
 if(page.id==='compare'){
  $('h10').textContent=sim?'共通テストの点数を換算する':'２つの志望先の配点を比べる';
  $('show9').setAttribute('aria-current',sim?'false':'page');
  $('show10').setAttribute('aria-current',sim?'page':'false');
  $('tool9').setAttribute('aria-label',sim?'共通テストの換算':'配点の比較');
 }
 $('skip').href=sim?'#simulate':'#'+page.id;menu.open=false;
 const homeMenu69=menu.querySelector('nav'),guide69=homeMenu69.querySelector('a[href="#read"]');
 if(page.id==='home'){
  homeMenu69.querySelector('a[href="#home"]').after(guide69);
  guide69.textContent='入試情報・勉強法・合格法';
 }else{
  homeMenu69.querySelector('a[href="#consult"]').before(guide69);
  guide69.textContent='大阪公立大学の入試情報';
 }
 if(page.id==='school'){
   document.querySelector('.sitebar .ask11').before(nav76);
   menu.append(menu76);
   guide78(node); const example=node.closest('details.open76');
   if(example)example.open=true;
   document.title=(node.closest('.part76')?.querySelector('h2')?.textContent||'塾のご案内')+'｜大阪公立大学専門 桜灯塾';
 }else{nav76.remove();menu76.remove()}
 if(page.id==='home')document.title='大阪公立大学専門塾 桜灯塾｜合格までの勉強を逆算する個別指導';
 else if(page.id!=='school') document.title=page.querySelector('h1').textContent+(page.id==='home'?'｜桜灯塾・大阪公立大学受験の教科書':page.id==='read'?'｜桜灯塾':page.classList.contains('info')?'｜大阪公立大学受験の教科書':'｜桜灯塾')+'';
 const mode32=document.querySelector('header.sitebar .modes11 a:first-child');
 const main32=document.querySelector('header.sitebar nav.wide a:last-child');
 if(page.id==='fees'){
  mode32.href='#fees';mode32.removeAttribute('target');mode32.setAttribute('aria-label','天王寺で通塾　料金表へ');
  main32.href='#place32';main32.textContent='教室案内';
 }else{
  mode32.href='https://oubijuku-omu.com/facility';mode32.setAttribute('target','_blank');mode32.setAttribute('aria-label','天王寺で通塾　教室・アクセス（別タブ）');
  main32.href='#fees';main32.textContent='通塾料金';
 }
 document.querySelectorAll('header nav a').forEach(a=>a.hash===location.hash?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
 const bringBack=see8(page,node);if(bringBack){bringBack();return}if(page.id==='results72'&&reveal73){
  const {el,top}=reveal73;
  const to=el.matches('details')?el.querySelector('summary'):el;
  to.focus({preventScroll:true});
  window.scrollBy({top:el.getBoundingClientRect().top-top,behavior:'instant'});reveal73=null;return;
 }
 if(page.id==='read'&&saved72&&saved72.a.isConnected&&saved72.query===findBox.value&&saved72.a.getClientRects().length){
  const a=saved72.a;
  a.focus({preventScroll:true});
  window.scrollBy({top:a.getBoundingClientRect().top-saved72.top,behavior:'instant'});
  return;
 }
 if(focus){ const anchor=(page.id==='bill93'||node.classList.contains('clock94')||sim||page.id==='results72'||node.classList.contains('mark75'))?page:node.matches('.answer75')?$('mock74'):node.matches('.goal74')?(node.closest('details')||page.querySelector('h1')):node.closest('.page')?node:page;anchor.setAttribute('tabindex','-1');anchor.focus({preventScroll:true});
  if(node.matches('.goal74,.plan74,#mock74,.answer75,.aorow75,.reading75')){
    const place74=()=>{
     if(location.hash!=='#'+requested95)return;
     const margin=innerWidth<=760?78:104;
     const upper=anchor.getBoundingClientRect().top-margin;
     const needed=node.matches('.goal74,.answer75')?node.getBoundingClientRect().bottom-innerHeight+30:upper;
     window.scrollBy({top:Math.max(upper,needed),behavior:'instant'});
    };
    place74();requestAnimationFrame(place74);
  }else if(anchor===page)window.scrollTo(0,0);else anchor.scrollIntoView({block:'start'});
 }
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a');
 if(!menu.contains(e.target)||a)menu.open=false;
 const imprint=document.querySelector('.imprint11 details[open]');
 if(imprint&&!imprint.contains(e.target))imprint.open=false;
 if(!a||!a.getAttribute('href')?.startsWith('#'))return;
 if(a.hash==='#gradConsult53'&&location.hash!=='#gradConsult53'){
   nextGrad86=a.closest('#costs')?'costs':'grad43';
 }
 if(a.hash==='#consult'&&location.hash!=='#consult'){
  const prior=$(location.hash.slice(1))?.closest('.page')||$('home');
  const section17=a.closest('#example,#english76,#teaching,#costs,#trial76,#club77,#trialfaq77');
  $('return').href=section17?'#'+section17.id:location.hash||'#home';
  $('return').textContent=({home:'桜灯塾 トップ',school:'塾案内に戻る',fees:'料金に戻る',online3:'ONLINEの案内に戻る',read:'教科書の目次に戻る'})[prior.id]||'読んでいたページに戻る';
  if(section17)$('return').textContent=({example:'通塾の授業と復習に戻る',teaching:'授業の進め方に戻る',english76:'英語の授業例に戻る',costs:'コース・授業料に戻る',trial76:'体験授業・無料相談に戻る',club77:'部活との両立についての回答に戻る',trialfaq77:'体験授業についての回答に戻る'})[section17.id];
  if(prior.id==='online3'&&a.closest('#valueR'))$('return').href='#valueR';
  if(!section17&&$(location.hash.slice(1))?.closest('#costs'))$('return').textContent=location.hash==='#first82'?'初月までの合計に戻る':gradeLabel80(selection81.grade)+'の月謝比較に戻る';
  if(prior.id==='report23')$('return').textContent='学習月報に戻る';
  if(prior.id==='casepaper26')$('return').textContent='料金と指導例に戻る';
  clubFees16=reader8?.href==='#club'&&prior.id==='fees'&&a.dataset.topic!=='remote'&&location.hash!=='#online';
  const contact23=a.dataset.topic||(['online3','report23'].includes(prior.id)?'week':'');
  const context85=contact23||({'#online':'remote','#example':'club','#teaching':'study'}[location.hash])||(reader8?.href==='#club'?'club':prior.id==='fees'||!!$(location.hash.slice(1))?.closest('#costs')?'fee':'general');
  openContact85(a,context85,prior);
 }
 if(a.hash==='#read'&&!a.matches('#return,.from8,#skip,.backSearch70')){set11(false,false)}
 if (a.hash===location.hash){e.preventDefault();go(true)}
});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 if(document.activeElement===findBox&&findBox.value){$('erase').click();return}
 const d=document.querySelector('.services[open],#menu[open]');
 if(d){d.open=false;d.querySelector('summary').focus()}
});
let reader8=null,return8=null;
const levels8=$('level8');
function costs37(grade,count,minutes){
 const rate=grade.endsWith('3')?3500:3000;
 const entrance=grade.startsWith('中')?22000:27500;
 const base=grade==='高3'?69500:59500;
 const sessions=Number(count)*4, hours=sessions*Number(minutes)/60;
 const individual=rate*hours;
 return {rate,base,sessions,hours,individual,fee:individual+2750,extra:individual*8/10,initial:16500+entrance};
}
const yen37=n=>n.toLocaleString('ja-JP')+'円';
function update32(){
 const a=costs37(levels8.value,$('count32').value,$('minute32').value);
 $('month32').textContent=levels8.value+'　月'+a.sessions+'回・計'+a.hours+'時間';
 $('sum32').textContent=yen37(a.fee)+'～';
 showQuote50('group',a.fee);
 $('rule32').textContent=yen37(a.rate)+' × '+a.hours+'時間 ＋ 施設費2,750円';
 $('total32').textContent='初月までの合計例　'+yen37(a.fee+a.initial)+'～';
}
const comboMinutes46=grade=>grade==='高3'?'150':'120';
// Keep the published examples fixed; display a separate estimate only for a changed schedule.
const calculators50={
 combo:{panel:'combo32',details:'rule34',grade:'grade37',count:'count37',minute:'minute37',label:'comboLabel50',repeat:'1',duration:comboMinutes46,refresh:updateCombo37},
 group:{panel:'group34',details:'estimate32',grade:'level8',count:'count32',minute:'minute32',label:'calcLabel50',repeat:'2',duration:()=>'150',refresh:update32}
};
// One choice per tab, and separate trial inputs for each grade and course.
// Store only preset keys. Amounts are always derived from the fee page's formulas.
const grades81=['中1','中2','中3','高1','高2','高3','浪人生'];
const selection81={grade:'高3',plans:{},chosen:false};
const key81='oubi.fees.88';
// Consultation grade can be set only in the optional field, never by the fee table.
// An explicit choice in the consultation form always wins, including opting out.
const contactKey82='oubi.contact.88';

let contact82={};
try{
 const saved=JSON.parse(sessionStorage.getItem(contactKey82));
 if(saved && [...grade.options].some(o=>o.value===saved.value)){
    contact82={value:saved.value,confirmed:saved.confirmed===true};
 }
}catch{}
function saveContact82(value,confirmed){
 contact82={value,confirmed};
 try{sessionStorage.setItem(contactKey82,JSON.stringify(contact82))}catch{}
}
grade.value=contact82.confirmed?contact82.value:'';
grade.addEventListener('change',()=>saveContact82(grade.value,true));
compose();

function nameTrial83(key){return key==='combo'?'併用の試算':'集団個別の試算'}
function firstTotals82(g){return initialRows94(g)}
function standardSolo82(g){return (['高1','高2'].includes(g)?7700:8800)*8+2750}
function standardWeb82(g){return g==='高3'?118000:85800}
function firstPaint82(g){
 const {entrance,rows}=firstTotals82(g);
 $('firstTitle82').textContent=gradeLabel80(g)+'の初月までの合計例';
 const list=$('firstList82');
 list.replaceChildren();
 for(const {label,terms,total,custom} of rows){
   const pair=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');
   if(custom)pair.className='saved82';
   dt.textContent=label;dd.textContent=total;
   if(terms){
    const small=document.createElement('small');small.textContent=terms;dt.append(small);
   }
   pair.append(dt,dd);list.append(pair);
 }
 $('firstFormula82').replaceChildren(...['初月の月謝','＋入会金'+yen37(entrance),'＋有料体験３回分'].map(t=>{const x=document.createElement('span');x.textContent=t;return x}));
 $('firstFees82').textContent=g==='浪人生'?'有料体験３回分は16,500円。固定席の設備費と施設費を含みます。その他の学部は１回２時間を超えた分の授業料が加わります。':'有料体験３回分は16,500円、マンツーマンは33,000円です。集団個別のみ・マンツーマンは施設費を月2,750円で計算しています。';
}
function light82(id){
 document.querySelectorAll('.picked82').forEach(t=>t.classList.remove('picked82'));
 const g=selection81.grade;
 if(g==='浪人生')return;
 const index=[0,0,1,2,2,3][grades81.indexOf(g)];
 if(id==='mixRates82'||id==='combo32'){
   const row=$('passFees35').tBodies[0].rows[index];
   row.cells[0].classList.add('picked82');row.cells[id==='mixRates82'?2:1].classList.add('picked82');
 }else if(id==='groupFees35'){
   for(const cell of document.querySelector('#groupFees35 .gtable37').tBodies[0].rows[index].cells)cell.classList.add('picked82');
 }
}

try{
 const saved=JSON.parse(sessionStorage.getItem(key81));
 if(grades81.includes(saved?.grade)){
  selection81.grade=saved.grade;selection81.chosen=!!saved.chosen;selection81.rates95=extras95(saved.rates95);
  for(const g of grades81.slice(0,-1)){
   for(const [name,c] of Object.entries(calculators50)){
    const choice=saved.plans?.[g]?.[name];
    if(!choice||![...$(c.count).options].some(o=>o.value===choice.count)||![...$(c.minute).options].some(o=>o.value===choice.minute))continue;
    (selection81.plans[g]??={})[name]={count:choice.count,minute:choice.minute};
   }
  }
 }
}catch{}
function store81(){try{sessionStorage.setItem(key81,JSON.stringify(selection81))}catch{}}
let ready81=false;
function remember81(g,key,c,custom){
 if(!ready81)return;
 if(custom)(selection81.plans[g]??={})[key]={count:$(c.count).value,minute:$(c.minute).value};
 else if(selection81.plans[g])delete selection81.plans[g][key];
 store81();
 if(g===selection81.grade){
  showPlans81(g);
  if(location.hash==='#mixRates82'&&key==='combo')labelMix83(g);
 }
}
function offer81(g,key){
 const entry=selection81.plans[g]?.[key];
 if(!entry)return null;
 const cost=costs37(g,entry.count,entry.minute);
 const week=[...$(calculators50[key].count).options].find(o=>o.value===entry.count).textContent;
 return {amount:yen37(key==='combo'?cost.base+cost.extra:cost.fee)+'～',timing:week+'・各'+entry.minute+'分',cost};
}
function showPlans81(g){
 for(const [key,price] of [['combo','plus46'],['group','group46']]){
  const result=offer81(g,key), line=$(key+'81'), table=$(price).closest('tr');
  line.hidden=!result;

  if(result)line.setAttribute('aria-label',nameTrial83(key)+'を開く　'+result.timing+'　'+result.amount);
  $(key+'Table81')?.remove();
  if(result){
   line.querySelector('.time81').textContent=result.timing;
   line.querySelector('b').textContent=result.amount;
   const extra=document.createElement('tr');
   extra.id=key+'Table81';extra.className='comparison81';
   const cell=document.createElement('td');cell.colSpan=2;
   const link=document.createElement('a');link.href='#'+calculators50[key].details;
   link.setAttribute('aria-label',nameTrial83(key)+'を開く　'+result.timing+'　'+result.amount);
   const trial=document.createElement('span');trial.className='trial81';
   trial.append(...[...line.children].map(child=>child.cloneNode(true)));link.append(trial);
   cell.append(link);extra.append(cell);table.after(extra);
  }
 }
 firstPaint82(g);
 const mix=offer81(g,'combo');
 $('try80').textContent=mix?'併用時の試算を見直す':'併用時の月謝を試算する';
 if(mix){
  $('combined79').textContent=gradeLabel80(g)+'の試算（集団個別は'+mix.timing+'）\n通い放題 '+yen37(mix.cost.base)+'\n集団個別 '+yen37(mix.cost.extra)+'（20％引き）\n合計 '+mix.amount;
 }else{
  const mins=comboMinutes46(g), plan=costs37(g,1,mins);
  $('combined79').textContent=gradeLabel80(g)+'の月額例（集団個別は週１回・各'+mins+'分）\n通い放題 '+yen37(plan.base)+'\n集団個別 '+yen37(plan.extra)+'（20％引き）\n合計 '+yen37(plan.base+plan.extra)+'～';
 }
}
function sync81(g,explicit=true){
 if(!grades81.includes(g))return;
 selection81.grade=g;
 if(explicit)selection81.chosen=true;
 store81();
 display79(g);
 if(g!=='浪人生')showPlans81(g);
 if(active80)text80.textContent=gradeLabel80(active80.grade)+'の月謝比較に戻る';
 if(ready81){light82(location.hash.slice(1));paintFees83(location.hash.slice(1))}
}
function switch81(g,explicit=true){
 if(g==='浪人生'){sync81(g,explicit);return}
 if(!gradeTabs47.some(tab=>tab.dataset.grade38===g))return;
 renderGrade47(g);
 $('grade46').value=g;
 for(const [key,c] of Object.entries(calculators50)){
   const saved=selection81.plans[g]?.[key];
   $(c.grade).value=g;
   $(c.count).value=saved?.count||c.repeat;
   $(c.minute).value=saved?.minute||c.duration(g);
 }
 updateCombo37();update32();compareValues46();
 sync81(g,explicit);
}

function showQuote50(key,amount){
 const c=calculators50[key], select=$(c.grade), grade=select.value, count=$(c.count), minutes=$(c.minute);
 const time=c.duration(grade), custom=count.value!==c.repeat||minutes.value!==time;
 remember81(grade,key,c,custom);
 const ref=$(key+'Ref50'), quote=$(key+'Quote50');
 $(c.label).textContent=custom?'月謝の試算':'料金表の月謝例';
 quote.hidden=ref.hidden=!custom;
 $('quotes50').hidden=$('groupQuote50').hidden&&$('comboQuote50').hidden;
 if(!custom)return;
 const normal=costs37(grade,c.repeat,time);
 const countName=count.querySelector('option[value="'+c.repeat+'"]').textContent;
 ref.querySelector('small').textContent=countName+'・'+time+'分';
 $(key+'Reset50').setAttribute('aria-label',countName+'・'+time+'分の月謝例に戻す');
 ref.querySelector('strong').textContent=yen37(key==='combo'?normal.base+normal.extra:normal.fee)+'～';
 quote.querySelector('small').textContent=(key==='combo'?'集団個別 ':'')+count.selectedOptions[0].textContent+'・'+minutes.value+'分';
 quote.querySelector('strong span').textContent=yen37(amount)+'～';
 $('quoteHead50').textContent=select.selectedOptions[0].textContent+'　選択した条件での試算（月額）';
}
for(const [key,c] of Object.entries(calculators50)){
 $(key+'Reset50').addEventListener('click',()=>{
  $(c.count).value=c.repeat;
  $(c.minute).value=c.duration($(c.grade).value);
  c.refresh();
  $(c.count).focus({preventScroll:true});
  $(c.count).scrollIntoView({block:'nearest'});
 });
 $(key+'Quote50').addEventListener('click',()=>{
  pick34(c.panel);
  const panel=$(c.details);
  panel.open=true;
  reach35(panel.querySelector('summary'));
 });
}
$('toPlan50').addEventListener('click',()=>{
 $('toTime50').hidden=false;
 reach35($('plan49'));
});
$('toTime50').addEventListener('click',()=>{
 $('toTime50').hidden=true;
 $('time50').scrollIntoView({block:'start'});
 $('toPlan50').focus({preventScroll:true});
});
const gradeTabs47=Array.from(document.querySelectorAll('#fees .selector38 [role=tab]'));
let activeGrade47='';
function renderGrade47(grade){
 activeGrade47=grade;
 for(const tab of gradeTabs47){
  const selected=tab.dataset.grade38===grade;
  tab.setAttribute('aria-selected',String(selected));
  tab.tabIndex=selected?0:-1;
  $(tab.getAttribute('aria-controls')).hidden=!selected;
 }
 const label=gradeTabs47.find(tab=>tab.dataset.grade38===grade).textContent;
 $('gradeJump40').setAttribute('aria-label',label+'の指導例と月謝例へ');
 $('check38').setAttribute('aria-label',label+'の併用条件と月謝の試算へ');
}
function showExamples46(grade){switch81(grade)}

const custom48=document.createElement('dl');
custom48.className='quoted48';
custom48.setAttribute('aria-label','通い放題と集団個別の併用月額');
custom48.innerHTML='<div><dt>選択した条件での試算<small></small></dt><dd></dd></div><div><dt>標準の月謝例<small></small></dt><dd></dd></div>';
const invoices48=gradeTabs47.map(tab=>{
 const pane=$(tab.getAttribute('aria-controls'));
 const price=pane.querySelector('.with38 .price38');
 const note=pane.querySelector('.notes38');
 return {grade:tab.dataset.grade38,price,amount:price.querySelector('span'),note,original:note.textContent};
});
function reflectPlan48(grade,count,minutes,month){
 custom48.remove();
 for(const item of invoices48){
  const custom=item.grade===grade&&(count!=='1'||minutes!==comboMinutes46(grade));
  item.amount.hidden=custom;
  item.note.textContent=item.original;
  if(!custom)continue;
  const normal=costs37(grade,1,comboMinutes46(grade));
  const [selected,example]=custom48.children;
  selected.querySelector('small').textContent='集団個別 '+$('count37').selectedOptions[0].textContent+'・'+minutes+'分';
  selected.querySelector('dd').textContent=yen37(month)+'～';
  example.querySelector('small').textContent='集団個別 週１回・'+comboMinutes46(grade)+'分';
  example.querySelector('dd').textContent=yen37(normal.base+normal.extra)+'～';
  item.price.after(custom48);
  item.note.textContent='税込・月４週換算。集団個別は'+(grade==='中3'?'１時間3,500円、':'')+'併用割引20％を適用。';
 }
 $('check38').textContent=custom48.isConnected?'併用条件と試算に戻る ↑':'必須条件と月謝の計算を確認する ↑';
}
function updateCombo37(){
 const grade=$('grade37').value, count=$('count37').value, mins=$('minute37').value;
 const a=costs37(grade,count,mins);
 const month=a.base+a.extra;

 $('base37').textContent=yen37(a.base);
 $('extra37').textContent=yen37(a.extra);
 $('span37').textContent='月'+a.sessions+'回・計'+a.hours+'時間';
 $('comboTotal37').textContent=yen37(month)+'～';
 reflectPlan48(grade,count,mins,month);
 showQuote50('combo',month);
 $('comboRule37').textContent='集団個別は１時間'+yen37(a.rate)+' × '+a.hours+'時間の20％引き';
 $('comboFirst37').textContent='初月までの合計例　'+yen37(month+a.initial)+'～';
}

$('grade37').addEventListener('change',e=>showExamples46(e.target.value));
['count37','minute37'].forEach(id=>$(id).addEventListener('change',updateCombo37));
updateCombo37();update32();
function feeGrade8(n){
 if([1,2,3].includes(n))showExamples46('高'+n)
}
levels8.addEventListener('change',e=>showExamples46(e.target.value));
[$('count32'),$('minute32')].forEach(e=>e.addEventListener('change',update32));
function compareValues46(){
 const g=$('grade46').value,mins=comboMinutes46(g);
 const plan=costs37(g,1,mins);

 $('where46').textContent=$('grade46').selectedOptions[0].textContent+'の月額（税込）';
 $('base46').textContent=yen37(plan.base)+'～';
 $('plusNote46').textContent='週１回・'+mins+'分（併用割引20％）';
 $('plus46').textContent=yen37(plan.base+plan.extra)+'～';
 $('group46').textContent=yen37(costs37(g,2,150).fee)+'～';
 $('single46').textContent=yen37(standardSolo82(g))+'～';
}
function compareOpen46(open){
 $('compareBtn46').setAttribute('aria-expanded',String(open));
 $('compare46').hidden=!open;
 if(open){
  compareValues46();
  const r=$('compare46').getBoundingClientRect();
  if(r.bottom>innerHeight-16||r.top<115)window.scrollBy(0,r.top-134);
 }
}
$('compareBtn46').addEventListener('click',()=>{
 const opening=$('compare46').hidden;
 compareOpen46(opening);
 if(!opening&&$('courses32').getBoundingClientRect().top<0)$('courses32').scrollIntoView({block:'start'});
});
$('hint34').addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!$('compare46').hidden){compareOpen46(false);$('compareBtn46').focus()}
});
$('grade46').addEventListener('change',e=>showExamples46(e.target.value));
$('toCombo46').addEventListener('click',()=>{
 pick34('combo32','condition');
});
compareValues46();
const extraFees43=[$('grad43'),$('enroll32')];
extraFees43.forEach(item=>item.addEventListener('toggle',()=>{
 if(!item.open)return;
 extraFees43.forEach(other=>{if(item!==other)other.open=false});
 if(item.id==='grad43'&&['#byTime53','#annual61'].includes(location.hash))return;
 const rc=item.getBoundingClientRect();
 if(rc.bottom>innerHeight-14||rc.top<80)window.scrollBy(0,rc.top-86);
}));
const priceToggles34=[...document.querySelectorAll('#courses32 .row34')];
function pick34(id, mode='silent'){
 const key=priceToggles34.find(btn=>btn.getAttribute('aria-controls')===id);
 if($('backSupport36'))$('backSupport36').hidden=true;
 if(id!=='combo32'){$('rule34').open=false;$('toTime50').hidden=true}
 for(const btn of priceToggles34){
  const yes=btn===key;
  btn.setAttribute('aria-expanded',String(yes));
  $(btn.getAttribute('aria-controls')).hidden=!yes;
 }
 compareOpen46(false);
 $('hint34').hidden=!!key;
 extraFees43.forEach(item=>item.open=false);
 $('openRule34').setAttribute('aria-expanded',String(id==='combo32'));
 if(mode==='silent')return;
 if(mode==='reset'){
  $('courses32').scrollIntoView({block:'start'});
  return;
 }
 if(!key)return;
 const section=$(id);
 const sheetTop=section.getBoundingClientRect().top;
 const activeTop=key.getBoundingClientRect().top;
 if(mode==='condition'){
    const target=$('rule34');
    target.open=true;
    reach35($('comboMust43'));
 }else if(id==='combo32'){
    if($('comboMust43').getBoundingClientRect().bottom>innerHeight || sheetTop<82) window.scrollBy(0,sheetTop-85);
 }else if(sheetTop>innerHeight-205 || activeTop<80){
    const offset=Math.max(94,innerHeight-295);
    window.scrollBy(0,Math.min(activeTop-86,sheetTop-offset));
 }
}
priceToggles34.forEach(btn=>{
 const id=btn.getAttribute('aria-controls');
 btn.addEventListener('click',()=>{
  let opened=btn.getAttribute('aria-expanded')==='true';
  pick34(opened?'':id,opened?'reset':'reveal');
 });
 const area=$(id);
 const close=()=>{pick34('','reset');btn.focus({preventScroll:true})};
 area.querySelector('.close34').addEventListener('click',close);
 area.addEventListener('keydown',e=>{if(e.key==='Escape'&&e.target.tagName!=='SELECT'){e.preventDefault();close()}});
});
$('openRule34').addEventListener('click',()=>pick34('combo32','condition'));
document.querySelectorAll('a[href="#courses32"],a[href="#fees"]').forEach(a=>a.addEventListener('click',()=>{
 if(a.hash!=='#fees'&&a.hash!=='#courses32')return;
 if(a.closest('#consult'))return;
 pick34('');
 if(a.hash===location.hash){window.scrollTo(0,0)}
}));
function reach35(el){
 el.focus({preventScroll:true});
 el.scrollIntoView({block:'start'});
}
document.querySelectorAll('#fees [data-go35]').forEach(btn=>btn.addEventListener('click',()=>{
 const target=$(btn.dataset.go35);
 if(extraFees43.includes(target))extraFees43.forEach(item=>{if(item!==target)item.open=false});
 if(target.tagName==='DETAILS'){
  target.open=true;
  reach35(target.querySelector('summary'));
 }else{
  reach35(target);
 }
}));
document.querySelectorAll('.back35 button').forEach(btn=>btn.addEventListener('click',()=>{
 const sheet=btn.closest('.sheet34');
 const key=priceToggles34.find(b=>b.getAttribute('aria-controls')===sheet.id);
 pick34('','reset');
 key.focus({preventScroll:true});
}));
$('discover35').addEventListener('click',()=>{
 pick34('combo32');
 const sheet=$('combo32');
 sheet.setAttribute('tabindex','-1');
 reach35(sheet);
});
(function(){
 const tabs=gradeTabs47;
 const choose=tab=>{
  if(activeGrade47!==tab.dataset.grade38)showExamples46(tab.dataset.grade38);
 };
 tabs.forEach((b,i)=>{
   b.addEventListener('click',()=>choose(b));
   b.addEventListener('keydown',e=>{
     if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
     e.preventDefault();
     const j=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
     choose(tabs[j]);tabs[j].focus({preventScroll:true});
   });
 });
 document.getElementById('jump38').addEventListener('click',()=>reach35(document.getElementById('process39')));
 const open=document.getElementById('check38');
 open.addEventListener('click',()=>{
  pick34('combo32','condition');
 });
})();
const days35=[...document.querySelectorAll('#fees [data-days35]')];
days35.forEach(btn=>btn.addEventListener('click',()=>{
 days35.forEach(x=>x.setAttribute('aria-pressed',String(btn===x)));
 const visits=Number(btn.dataset.days35)*4;
 $('visits35').textContent='月'+visits+'日';
 $('hours35').textContent=String(visits*2);
}));
const backSupport36=$('backSupport36');
let origin36;
document.querySelectorAll('#fees [data-common36]').forEach(btn=>btn.addEventListener('click',()=>{
 origin36=btn;
 backSupport36.hidden=false;
 backSupport36.textContent='↑ '+btn.dataset.common36+'の詳細に戻る';
 reach35($('support36'));
}));
backSupport36.addEventListener('click',()=>{
 if(origin36&&origin36.offsetHeight)reach35(origin36);
 else pick34('','reset');
 backSupport36.hidden=true;
});
function see8(page,node) {
 const all=document.querySelectorAll('.from8');
 all.forEach(b=>b.hidden=true);
 if(page.id==='home'||page.classList.contains('info')){
  reader8=null;
  $('backFees17').href='#school';
  $('backFees17').textContent='桜灯塾のご案内';
 }
 const clubReader=reader8?.href==='#club';
 if(page.id==='fees'){
  const ask=$('askFees16');
  ask.dataset.topic=clubReader?'club':'fee';
  ask.textContent=clubReader?'部活と通塾の両立を相談する　→':'天王寺教室の無料相談へ　→';
 }
 if(reader8){
  const showBack=b=>{
   if(!b||!b.classList.contains('from8'))return;
   b.href=reader8.href;
   b.textContent=clubReader?'← 部活の記事に戻る':reader8.label;
   b.hidden=false;
  };
  if(page.id==='school'){
   showBack(node.closest('.part76')?.querySelector('.from8')||$('school').querySelector('.from8'));
  }else if(page.id==='online3'){
   showBack($('weekBack20'));
  }else if(['report23','casepaper26'].includes(page.id)){showBack($('readback'+page.id));}else if(page.id==='fees'){
   showBack(page.querySelector('.from8'));
   showBack($('feesReturn16'));
  }else if(page.id==='consult'){
   if($('return').hash!==reader8.href)showBack($('return16'));
   showBack($('resume16'));
  }
 }
 if(return8&&return8.href===location.hash) {
   const place=return8;return8=null;
   return ()=>{
   if(place.href!==location.hash)return;
   const link=place.target;
   if(link&&link.offsetHeight){
    link.focus({preventScroll:true});
    const top=place.width===window.innerWidth?place.y:window.scrollY+link.getBoundingClientRect().top-Math.max(90,Math.min(place.top,window.innerHeight*.7));
    window.scrollTo(0,top);
   }else window.scrollTo(0,place.y);
  };
 }
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a || e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 const active=$(location.hash.slice(1))?.closest('.page')||$('home');
 const dest=$(a.hash.slice(1))?.closest('.page');
 if(a.matches('.from8')&&reader8&&reader8.href===a.hash)return8=reader8;
 if(active.classList.contains('info')&&['school','fees','consult','online3','report23','casepaper26','bill93'].includes(dest?.id)){
  const target=a.closest('.services')?.querySelector('summary')||a;
  reader8={href:location.hash, label:active.id==='read'?(findBox.value.trim()?'検索結果に戻る':'教科書の目次に戻る'):'← 読んでいた記事に戻る',y:window.scrollY,width:window.innerWidth,top:target.getBoundingClientRect().top,target};
 }
 if(['#engineering','#engMid75','#engEarly75'].includes(a.hash)&&a.id!=='compback9'&&!a.matches('#return,.from8')){
  const back=$('engback8');
  back.href=active.id==='school'?'#priority76':active.id==='subject'?'#subject':'#read';
  back.textContent=active.id==='school'?'指導方針の例に戻る':active.id==='subject'?'学部一覧へ戻る':findBox.value?'検索結果に戻る':'教科書の目次に戻る';
 }
 if(a.dataset.grade8&&!activeGrade47)feeGrade8(Number(a.dataset.grade8.slice(1)));
 if(dest?.id==='fees'&&active.id!=='fees'&&active.id!=='consult'){
  const back=$('backFees17'),near=a.closest('#example,#costs,#online3,#report23');
  back.href=near?'#'+near.id:'#school';
  back.textContent=near?.id==='report23'?'月報の見本に戻る':near?.id==='online3'?'ONLINEの料金表に戻る':near?.id==='example'?'通塾の授業と復習に戻る':near?.id==='costs'?'コース・授業料に戻る':'桜灯塾のご案内';
 }

 if(a.id==='return'&&a.hash===reader8?.href)return8=reader8;
},true);

(()=>{
 const rows=[[45,"前期",32,40,500,450,950,"個別は数学250点と英語200点。理科は共通テストで物理・化学・生物・地学から２科目を選びます。",[100,50,100,100,100,50,0],[0,250,0,200,0,0,0,0]],[46,"前期（英・国型）",32,30,475,400,875,"個別は英語と国語が各200点。共通テストの地歴・公民は指定の２グループから各１科目を選びます。",[100,100,100,50,100,25,0],[200,0,0,200,0,0,0,0]],[46,"前期（理・数型）",32,20,425,400,825,"個別は理科と数学が各200点。理科は物理・化学・生物・地学から1科目を選び、基礎も範囲に含む。",[100,50,100,50,100,25,0],[0,200,200,0,0,0,0,0]],[47,"前期",32,30,475,400,875,"個別は英語と小論文が各200点。共通テストの地歴・公民は指定の２グループから各１科目を選びます。 共通テストの数学は「数学Ⅰ」または「数学Ⅰ・数学Ａ」の１科目です。",[100,100,100,50,100,25,0],[0,0,0,200,200,0,0,0]],[48,"前期（英・国型）",32,20,410,400,810,"個別は英語と国語が各200点。共通テストは地歴・公民と理科が各1科目で、情報Ⅰは10点。",[100,50,100,50,100,10,0],[200,0,0,200,0,0,0,0]],[48,"前期（理・数型）",32,10,410,400,810,"個別は理科と数学が各200点。共通テストの理科は1科目で、個別の理科は基礎を含む4科目から1科目を選ぶ。",[100,50,100,50,100,10,0],[0,200,200,0,0,0,0,0]],[49,"前期（英・数型）",33,5,475,450,925,"個別は英語200点、数学250点。共通テストの理科は物理・化学・生物・地学から2科目が必要。 所属する学類は入学後に決まり、希望どおりにならない場合があります。",[100,50,100,100,100,25,0],[0,250,0,200,0,0,0,0]],[49,"前期（英・国型）",33,5,475,400,875,"個別は英語と国語が各200点。共通テストの地歴・公民は指定の２グループから各１科目を選びます。 所属する学類は入学後に決まり、希望どおりにならない場合があります。",[100,100,100,50,100,25,0],[200,0,0,200,0,0,0,0]],[49,"前期（英・小論型）",33,5,475,400,875,"個別は英語と小論文が各200点。共通テストの地歴・公民は指定の２グループから各１科目を選びます。 共通テストの数学は「数学Ⅰ・数学Ａ」と「数学Ⅱ・数学Ｂ・数学Ｃ」の２科目です。 所属する学類は入学後に決まり、希望どおりにならない場合があります。",[100,100,100,50,100,25,0],[0,0,0,200,200,0,0,0]],[49,"前期（理・数型）",33,5,425,400,825,"個別は理科と数学が各200点。共通テストでは地歴・公民と理科を各1科目受ける。 所属する学類は入学後に決まり、希望どおりにならない場合があります。",[100,50,100,50,100,25,0],[0,200,200,0,0,0,0,0]],[49,"後期",33,35,850,100,950,"個別は面接100点。共通テストは地歴・公民と理科から計２科目。理科の第１解答が基礎科目なら地歴・公民を２科目使います。 所属する学類は入学後に決まり、希望どおりにならない場合があります。",[200,0,200,0,200,50,200],[0,0,0,0,0,0,100,0]],[14,"前期",33,125,475,400,875,"個別は英語と国語が各200点。国語には古典探究を含む。共通テストの地歴・公民は2科目が必要。",[100,100,100,50,100,25,0],[200,0,0,200,0,0,0,0]],[14,"後期",33,30,475,400,875,"個別は小論文400点。提示された文章に関する問いに対して、自分の見解を論じる形式。",[100,100,100,50,100,25,0],[0,0,0,0,400,0,0,0]],[15,"前期",34,158,950,600,1550,"個別は国語と英語が各300点。共通テストは地歴・公民が2科目で、合計200点を占める。",[200,200,200,100,200,50,0],[300,0,0,300,0,0,0,0]],[15,"後期",34,25,190,300,490,"個別の小論文は300点で、共通テストの合計190点を上回る。法学・政治学を学ぶ適性や能力を問う。",[40,40,40,20,40,10,0],[0,0,0,0,300,0,0,0]],[12,"前期",34,185,475,450,925,"個別は国語・数学・英語が各150点。数学Bは数列、数学Cはベクトルが出題範囲。",[100,100,100,50,100,25,0],[150,150,0,150,0,0,0,0]],[12,"後期（高得点選抜）",34,35,475,0,475,"出願時に選抜方式を選ぶ。個別学力検査はなく、共通テストの成績で選抜する。詳細は要項44ページ。",[100,100,100,50,100,25,0],[0,0,0,0,0,0,0,0]],[12,"後期（ユニーク選抜）",34,15,475,0,475,"書類も含む総合評価です。調査書・自己推薦書・特別活動要覧等の提出が必要で、対象者には面談もあります。",[100,100,100,50,100,25,0],[0,0,0,0,0,0,0,0]],[13,"前期",34,198,525,500,1025,"個別は国語160点、数学・英語が各170点。共通テストの外国語は150点で、数学は100点。",[100,100,100,50,150,25,0],[160,170,0,170,0,0,0,0]],[13,"後期",34,18,600,0,600,"個別学力検査はなく、共通テストの国語・数学・外国語が各200点。数学は2科目を合わせて200点。",[200,0,200,0,200,0,0],[0,0,0,0,0,0,0,0]],[20,"前期",34,30,475,500,975,"個別の理科は物理・化学・生物・地学から２科目。第２・第３志望の学科の指定科目も確認してください。",[100,50,100,100,100,25,0],[0,200,200,100,0,0,0,0]],[20,"後期",34,10,525,500,1025,"個別は数学のみで500点。共通テストの数学200点と合わせて、数学が計700点を占めます。",[0,0,200,0,300,25,0],[0,500,0,0,0,0,0,0]],[21,"前期",35,52,475,500,975,"個別の理科は物理が必須で、残り１科目を化学・生物・地学から選びます。",[100,50,100,100,100,25,0],[0,200,200,100,0,0,0,0]],[21,"後期",35,17,400,400,800,"共通テストでも物理が必須です。個別は数学100点と物理300点で、英語の個別試験はありません。",[0,0,100,100,200,0,0],[0,100,300,0,0,0,0,0]],[22,"前期",35,60,475,500,975,"個別の理科は物理と化学の両方が必須です。第１志望で指定科目を欠くと全志望学科で判定対象外です。",[100,50,100,100,100,25,0],[0,200,200,100,0,0,0,0]],[22,"後期",35,13,730,300,1030,"共通テストでは物理と化学を受験。個別は英語で、化学基礎・化学を含む内容が問われます。",[100,0,200,300,100,30,0],[0,0,0,300,0,0,0,0]],[23,"前期",35,23,475,500,975,"個別の理科は物理・化学・生物・地学から２科目を選択。生物は必須科目ではありません。",[100,50,100,100,100,25,0],[0,200,200,100,0,0,0,0]],[23,"後期",35,8,600,400,1000,"共通テストの理科は４科目から１科目を選びます。個別は生物基礎・生物のみで400点です。",[0,0,200,200,200,0,0],[0,0,400,0,0,0,0,0]],[24,"前期",35,23,475,500,975,"個別の理科は物理・化学・生物・地学から２科目。化学と生物以外の組み合わせも選べます。",[100,50,100,100,100,25,0],[0,200,200,100,0,0,0,0]],[24,"後期",35,6,850,200,1050,"共通テストの理科２科目で400点。個別の口述試験は化学基礎・化学と生物基礎・生物を含みます。",[100,0,100,400,200,50,0],[0,0,0,0,0,200,0,0]],[25,"前期",35,16,475,500,975,"個別の理科は物理・化学・生物・地学から２科目を選びます。地学の選択は必須ではありません。",[100,50,100,100,100,25,0],[0,200,200,100,0,0,0,0]],[25,"後期",35,4,625,300,925,"個別は口述試験で300点。地球科学に必要な科学的な知識や思考力を問い、高校の地学履修は必須ではありません。",[50,50,150,200,150,25,0],[0,0,0,0,0,300,0,0]],[26,"前期",36,49,620,600,1220,"共通テストの理科は物理・化学・生物から２科目。個別では物理と化学の両方を受験します。",[140,60,130,130,140,20,0],[0,250,200,150,0,0,0,0]],[26,"中期",36,76,310,600,910,"第２・第３志望は同じ第1類の学科からのみ選べます。個別の理科は物理と化学が必須です。",[60,30,75,75,60,10,0],[0,240,240,120,0,0,0,0]],[27,"前期",36,8,620,600,1220,"共通テストの理科は物理・化学・生物から２科目。個別では物理と化学の両方を受験します。",[140,60,130,130,140,20,0],[0,250,200,150,0,0,0,0]],[27,"中期",36,30,310,600,910,"第２・第３志望は同じ第1類の学科からのみ選べます。個別の理科は物理と化学が必須です。",[60,30,75,75,60,10,0],[0,240,240,120,0,0,0,0]],[28,"前期",36,14,620,600,1220,"共通テストの理科は物理・化学・生物から２科目。個別では物理と化学の両方を受験します。",[140,60,130,130,140,20,0],[0,250,200,150,0,0,0,0]],[28,"中期",36,14,310,600,910,"第２・第３志望は同じ第1類の学科からのみ選べます。個別の理科は物理と化学が必須です。",[60,30,75,75,60,10,0],[0,240,240,120,0,0,0,0]],[29,"前期",37,24,620,600,1220,"共通テストの理科は物理・化学・生物から２科目。個別では物理と化学の両方を受験します。",[140,60,130,130,140,20,0],[0,250,200,150,0,0,0,0]],[29,"中期",37,53,310,600,910,"第２・第３志望は同じ第2類の学科からのみ選べます。個別の理科は物理と化学が必須です。",[60,30,75,75,60,10,0],[0,240,240,120,0,0,0,0]],[30,"前期",37,21,620,600,1220,"共通テストの理科は物理・化学・生物から２科目。個別では物理と化学の両方を受験します。",[140,60,130,130,140,20,0],[0,250,200,150,0,0,0,0]],[30,"中期",37,44,310,600,910,"第２・第３志望は同じ第2類の学科からのみ選べます。個別の理科は物理と化学が必須です。",[60,30,75,75,60,10,0],[0,240,240,120,0,0,0,0]],[31,"前期",36,33,620,600,1220,"共通テストの理科は物理・化学・生物から２科目。個別では物理と化学の両方を受験します。",[140,60,130,130,140,20,0],[0,250,200,150,0,0,0,0]],[31,"中期",36,72,310,600,910,"第２・第３志望は同じ第2類の学科からのみ選べます。個別の理科は物理と化学が必須です。",[60,30,75,75,60,10,0],[0,240,240,120,0,0,0,0]],[32,"前期",37,15,620,600,1220,"共通テストの理科は物理・化学・生物から２科目。個別では物理と化学の両方を受験します。",[140,60,130,130,140,20,0],[0,250,200,150,0,0,0,0]],[32,"中期",37,52,310,600,910,"第２・第３志望は同じ第3類の学科からのみ選べます。個別の理科は物理と化学が必須です。",[60,30,75,75,60,10,0],[0,240,240,120,0,0,0,0]],[33,"前期",37,8,620,600,1220,"共通テストの理科は物理・化学・生物から２科目。個別では物理と化学の両方を受験します。",[140,60,130,130,140,20,0],[0,250,200,150,0,0,0,0]],[33,"中期",37,30,310,600,910,"第２・第３志望は同じ第3類の学科からのみ選べます。個別の理科は物理と化学が必須です。",[60,30,75,75,60,10,0],[0,240,240,120,0,0,0,0]],[34,"前期",37,35,620,600,1220,"共通テストの理科は物理・化学・生物から２科目。個別では物理と化学の両方を受験します。",[140,60,130,130,140,20,0],[0,250,200,150,0,0,0,0]],[34,"中期",37,20,310,600,910,"第２・第３志望は同じ第3類の学科からのみ選べます。個別の理科は物理と化学が必須です。",[60,30,75,75,60,10,0],[0,240,240,120,0,0,0,0]],[35,"前期",37,10,620,600,1220,"共通テストの理科は物理・化学・生物から２科目。個別では物理と化学の両方を受験します。",[140,60,130,130,140,20,0],[0,250,200,150,0,0,0,0]],[35,"中期",37,30,310,600,910,"第２・第３志望は同じ第3類の学科からのみ選べます。個別の理科は物理と化学が必須です。",[60,30,75,75,60,10,0],[0,240,240,120,0,0,0,0]],[36,"前期",36,21,620,600,1220,"共通テストの理科は物理・化学・生物から２科目。個別では物理と化学の両方を受験します。",[140,60,130,130,140,20,0],[0,250,200,150,0,0,0,0]],[36,"中期",36,6,310,600,910,"第２・第３志望は同じ第1類の学科からのみ選べます。個別の理科は物理と化学が必須です。",[60,30,75,75,60,10,0],[0,240,240,120,0,0,0,0]],[37,"前期",36,35,620,600,1220,"共通テストの理科は物理・化学・生物から２科目。個別では物理と化学の両方を受験します。",[140,60,130,130,140,20,0],[0,250,200,150,0,0,0,0]],[37,"中期",36,10,310,600,910,"第２・第３志望は同じ第1類の学科からのみ選べます。個別の理科は物理と化学が必須です。",[60,30,75,75,60,10,0],[0,240,240,120,0,0,0,0]],[16,"前期",39,76,675,900,1575,"一般枠75名、大阪府指定医療枠1名。第1段階は共通テスト素点が1000点中700点以上で募集人員の3倍まで。 面接もあり、点数にかかわらず不合格となる場合があります。",[100,50,200,200,100,25,0],[0,300,300,300,0,0,0,0]],[17,"前期",39,85,950,400,1350,"個別は英語200点と、出願時に国語・数学から選ぶ1教科200点。共通テストの理科で地学基礎は選べません。",[200,100,200,200,200,50,0],[0,0,0,200,0,0,0,200]],[17,"後期",39,20,950,50,1000,"個別は面接50点。共通テストは6教科7科目で、理科の基礎科目を使う場合は地学基礎を選べません。",[200,100,200,200,200,50,0],[0,0,0,0,0,0,50,0]],[18,"前期",39,15,850,400,1250,"個別は英語100点と面接300点。面接は個別・集団のいずれか、または両方で実施されます。",[200,100,200,100,200,50,0],[0,0,0,100,0,0,300,0]],[18,"後期",39,2,750,300,1050,"共通テストは理科を含む5教科6科目で、地歴・公民は使いません。個別は面接300点です。",[200,0,200,200,100,50,0],[0,0,0,0,0,0,300,0]],[19,"前期",39,15,850,400,1250,"個別400点のうち面接が300点、英語が100点。共通テストの理科で地学基礎は選べません。",[200,100,200,100,200,50,0],[0,0,0,100,0,0,300,0]],[19,"後期",39,2,650,300,950,"共通テストは国語・数学・外国語・情報の4教科5科目。個別は面接300点です。",[200,0,200,0,200,50,0],[0,0,0,0,0,0,300,0]],[38,"前期",38,30,475,600,1075,"個別は数学200点、理科300点、英語100点。理科は物理・化学・生物から2科目を選びます。",[100,50,100,100,100,25,0],[0,200,300,100,0,0,0,0]],[38,"後期",38,10,725,200,925,"個別は小論文200点。日本語または英語の文章を読み、自然科学の基礎知識や考えを文章で示します。",[100,100,200,200,100,25,0],[0,0,0,0,200,0,0,0]],[39,"前期",38,30,475,600,1075,"個別の数学は数学Ⅲまで含みます。理科は物理・化学・生物から2科目を選び、各150点です。",[100,50,100,100,100,25,0],[0,200,300,100,0,0,0,0]],[39,"後期",38,10,750,200,950,"個別は日本語または英語の文章に基づく小論文200点。共通テストは情報Ⅰが50点です。",[100,100,200,200,100,50,0],[0,0,0,0,200,0,0,0]],[40,"前期",38,30,475,600,1075,"共通テストの理科は地学も選べます。個別の理科は物理・化学・生物の3科目から2科目を選びます。",[100,50,100,100,100,25,0],[0,200,300,100,0,0,0,0]],[40,"後期",38,10,750,0,750,"個別試験はありません。共通テストは地歴・公民を除く5教科7科目で、数学・理科・英語が各200点です。",[100,0,200,200,200,50,0],[0,0,0,0,0,0,0,0]],[41,"前期",38,35,850,700,1550,"個別は数学200点、理科300点、英語200点。理科は物理・化学・生物から2科目を選びます。",[200,100,200,100,200,50,0],[0,200,300,200,0,0,0,0]],[42,"前期",40,35,525,450,975,"共通テストの理科は物理・化学・生物から2科目、個別の理科は同じ3科目から1科目を選びます。",[50,50,150,150,100,25,0],[0,175,175,100,0,0,0,0]],[43,"前期",40,34,525,300,825,"個別は数学と英語が各150点。数学の出題範囲は数学Ⅰ・Ⅱ・Ａ・Ｂ・Ｃです。",[100,100,100,100,100,25,0],[0,150,0,150,0,0,0,0]],[44,"前期",40,30,525,300,825,"個別は英語150点に加え、出願時に国語か数学のどちらか1教科を選びます。選択科目は各150点です。",[100,100,100,100,100,25,0],[0,0,0,150,0,0,0,150]]], names={"12":"経済学部","13":"商学部","14":"文学部","15":"法学部","16":"医学部 医学科","17":"看護学部","18":"医学部 リハビリテーション学科 理学療法学専攻","19":"医学部 リハビリテーション学科 作業療法学専攻","20":"理学部 数学科","21":"理学部 物理学科","22":"理学部 化学科","23":"理学部 生物学科","24":"理学部 生物化学科","25":"理学部 地球学科","26":"工学部 機械工学科","27":"工学部 航空宇宙工学科","28":"工学部 海洋システム工学科","29":"工学部 情報工学科","30":"工学部 電気電子システム工学科","31":"工学部 電子物理工学科","32":"工学部 応用化学科","33":"工学部 化学工学科","34":"工学部 化学バイオ工学科","35":"工学部 マテリアル工学科","36":"工学部 建築学科","37":"工学部 都市学科","38":"農学部 応用生物科学科","39":"農学部 生命機能化学科","40":"農学部 緑地環境科学科","41":"獣医学部","42":"生活科学部 食栄養学科","43":"生活科学部 居住環境学科","44":"生活科学部 人間福祉学科","45":"現代システム科学域 知識情報システム学類","46":"現代システム科学域 環境社会システム学類","47":"現代システム科学域 教育福祉学類","48":"現代システム科学域 心理学類","49":"現代システム科学域 学域単位"},pdf='https://www.omu.moe/news-files/2026-10-07-b4ebd48d/file-mwine78o.pdf#page=';
 allocation74=rows;
 const subjects=[['国語','地歴・公民','数学','理科','外国語','情報','地歴・公民と理科から計２科目'],['国語','数学','理科','英語','小論文','口述試験','面接','国語か数学のどちらか']];
 const label=r=>names[r[0]]+'　'+r[1], n=x=>x.toLocaleString('ja-JP'), ratio=r=>100*r[5]/r[6], pct=x=>x.toFixed(1).replace(/\.0$/,'')+'％';
 const fields=['A','B'].map(k=>({sel:$('major'+k+'9'),term:$('term'+k+'9'),nm:$('name'+k+'9'),date:$('date'+k+'9')}));
 const groups=[['現代システム科学域',[45,46,47,48,49]],['文・法・経済・商',[14,15,12,13]],['理学部',[20,21,22,23,24,25]],['工学部',[27,28,26,36,37,31,29,30,32,33,35,34]],['農学部・獣医学部',[38,39,40,41]],['医学部・看護学部',[16,18,19,17]],['生活科学部',[42,43,44]]];
 function choose(f,id,pos=0){
   f.sel.value=String(id);
   const rr=rows.filter(r=>r[0]===+id);
   f.term.replaceChildren(...rr.map(r=>new Option(r[1],String(rows.indexOf(r)))));
   f.term.selectedIndex=pos;
   f.term.disabled=rr.length===1;
   const name=names[id].split(' ');
   f.nm.innerHTML=(name.length>1?'<small>'+name.slice(0,-1).join(' ')+'</small>':'')+name.at(-1);
 }
 function pick(a,pa,b,pb){
   choose(fields[0],a,pa);choose(fields[1],b,pb);draw();
 }
 const part=(r,g)=>r[8+g].map((x,i)=>x?subjects[g][i]+' '+x+'点':'').filter(Boolean).join('、');
 function details(a,b,same){
   if(same)return 'ＡとＢは同じ選択です。学科か日程を変えると、違いが分かります。';
   if([a,b].every(r=>r[0]===12&&r[1].startsWith('後期'))) return '共通テストは同じ475点ですが、ユニーク選抜では提出書類も評価されます。';
   if([a,b].every(r=>r[0]>=26&&r[0]<=37)&&a[1]!==b[1])return '個別試験はどちらも600点。中期は共通テストの配点が前期の半分になり、個別試験の割合が約49％から約66％に上がります。';
   if([a[0],b[0]].sort().join(',')==='29,45'&&a[1]===b[1])return '個別試験で理科が必要なのは情報工学科です。知識情報システム学類の個別試験は数学と英語です。';
   if([a,b].some(r=>r[0]===47)&&[a,b].some(r=>r[0]===49&&r[1].includes('英・小論')))return '共通テストの数学はどちらも100点。必要な科目数は、教育福祉学類が１科目、学域単位の英・小論型が２科目です。';
   if(a[0]===48&&b[0]===48)return '総点はどちらも810点。個別試験は英語と国語、または理科と数学で、出願する型によって２教科とも変わります。';
   if(a[0]===16||b[0]===16)return '医学科では数学・理科・英語が各300点。面接もあり、学力検査の点数だけでは合否が決まりません。';
   const pctA=ratio(a),pctB=ratio(b);
   if([a,b].some(r=>r[1].includes('ユニーク')))return '経済学部のユニーク選抜では、共通テストの点数に加えて、高校での活動などを示す書類も評価されます。';
   if(a[5]===0||b[5]===0){
     if(a[5]+b[5]===0)return 'どちらも点数が付くのは共通テストです。出願書類や選抜方法にもご注意ください。';
     return (a[5]?'Ｂ':'Ａ')+'は個別試験の配点がありません。'+(a[5]?'Ａ':'Ｂ')+'は個別試験が総点の'+pct(pctA||pctB)+'を占めます。';
   }
   if(Math.abs(pctA-pctB)<.05){
     if(a[9].join()!==b[9].join())return '個別試験の割合は同じですが、試験の内訳が違います。Ａは'+part(a,1)+'。Ｂは'+part(b,1)+'です。';
     return a[8].join()===b[8].join()?'教科別の配点は同じです。指定科目や募集人員も確認してみましょう。':'個別試験の割合は同じです。共通テストの教科ごとの配点に違いがあります。';
   }
   const pr=pctA>pctB?'Ａ':'Ｂ',ot=pr==='Ａ'?'Ｂ':'Ａ';
   const diff=Math.abs(pctA-pctB).toFixed(1).replace(/\.0$/,'');
   return '個別試験が総点に占める割合は、'+pr+'のほうが'+ot+'より約'+diff+'ポイント高くなります。';
 }
 function col9(r,rr){
  const mode=r[1].length>2?r[1].slice(3,-1):'';
  const unit=rr[0][0]===rr[1][0]?'':names[r[0]].split(' ').at(-1);
  return '<span class="group9">'+r[1].slice(0,2)+'</span><small>'+[unit,mode].filter(Boolean).join('<br>')+'</small>';
 }
 function table(caption,rr,body,cla=''){
  return '<table class="t9 '+cla+'"><caption>'+caption+'</caption><thead><tr><th scope="col">'+(cla?'項目':'教科・試験')+'</th>'+rr.map((r,i)=>'<th scope="col"><span aria-hidden="true">'+ 'AB'[i]+col9(r,rr)+'</span><span class="sr">'+label(r)+'</span></th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table>';
 }
 function row(title,data,cls=''){
  return '<tr class="'+cls+'"><th scope="row">'+title+'</th>'+data.map(x=>'<td>'+x+'</td>').join('')+'</tr>';
 }
// Costs of one raw point expressed in units of 1/400 of one OMU point.
// Keeping all totals in integers avoids intermediate floating point rounding.
function plan10(row,mode){
 const [id,term]=row, w=row[8], late=term==='後期', parts={};
 if(mode==='other'&&late&&[38,39,40].includes(id))return null;
 const twoSocial=[12,13,14,15,47].includes(id)||([46,49].includes(id)&&/英・(国|小論)/.test(term));
 const oneScience=[12,13,14,15,17,18,19,43,44,46,47,48].includes(id)||(id===23&&late)||(id===49&&!term.includes('英・数'));
 if(w[0])parts.jp=w[0]*2;
 if(w[1]){
  parts.geo=w[1]*(twoSocial?2:4);
  if(twoSocial)parts.geo2=w[1]*2;
 }
 if(w[2]){
  if(id===47)parts.mathSingle=w[2]*4;
  else parts.ma=parts.mb=w[2]*2;
 }
 if(w[3]){
  parts.sci=w[3]*(oneScience?4:2);
  if(!oneScience)parts.sci2=w[3]*2;
 }
 if(mode==='other')parts.foreign=w[4]*2;
 else if(mode==='ex')parts.r=w[4]*4;
 else {parts.r=w[4]*3;parts.l=w[4]}
 if(w[5])parts.it=w[5]*4;
 if(w[6])parts.pair=w[6]*2;
 return parts;
}
const specs10={
 jp:['国語',200,150],geo:['地歴・公民①',100,70],geo2:['地歴・公民②',100,66],
 ma:['数学ⅠＡ',100,78],mb:['数学ⅡＢＣ',100,62],mathSingle:['数学Ⅰ／ⅠＡ',100,78],
 sci:['理科①',100,81],sci2:['理科②',100,64],pair:['地歴・公民／理科',200,151],
 r:['英語Ｒ',100,80],l:['英語Ｌ',100,60],foreign:['外国語',200,146],it:['情報Ⅰ',100,82]};
const decimal10=t=>String(t/400);
function parse10(value,max){
 const s=String(value??'').trim().replace(/[０-９]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248));
 if(!s)return null;
 if(!/^[0-9]{1,3}$/.test(s)||Number(s)>max)return NaN;
 return Number(s);
}
function result10(plan,vals){
 if(!plan)return {state:'unavailable'};
 let total=0,den=0,raw=0,count=0,needed=0;
 for(const [k,w] of Object.entries(plan)){
  const max=specs10[k][1],val=parse10(vals[k],max);
  if(Number.isNaN(val))return {state:'bad'};
  needed++;
  if(val===null)continue;
  count++;total+=w*val;den+=max*w;raw+=val*(k==='r'&&w&&plan.l===undefined?2:1);
 }
 return {state:count===needed?'all':count?'some':'empty',total,den,raw,count,needed};
}

const saved10=Object.create(null),example10=Object.fromEntries(Object.entries(specs10).map(([k,v])=>[k,String(v[2])]));
let demo10=false,pair10=[],plans10=[],keys10=[];
const using10=()=>demo10?example10:saved10;
function title10(key){
 if(key==='pair')return '地歴・公民と理科<small>採用２科目の合計</small>';
 if(key==='mathSingle')return '数学Ⅰ／ⅠＡ<small>教育福祉の１科目</small>';
 if(key==='r')return '英語Ｒ<small><span class="long10">リーディング</span><span class="short10">読解</span></small>';
 if(key==='l')return '英語Ｌ<small><span class="long10">リスニング</span><span class="short10">聞き取り</span></small>';
 if(key==='geo'||key==='sci')return (key==='geo'?'地歴公民①':'理科①')+'<small>第１解答</small>';
 if(key==='geo2'||key==='sci2')return (key==='geo2'?'地歴公民②':'理科②')+'<small>第２解答</small>';
 return specs10[key][0];
}
function setup10(chosen){
 pair10=chosen;
 const mode=$('lang10').value,old=$('effect10').value;
 plans10=chosen.map(r=>plan10(r,mode));
 keys10=Object.keys(specs10).filter(k=>plans10.some(pl=>pl&&pl[k]));
 const cells=chosen.map((r,i)=>'<th scope="col"><span aria-hidden="true">'+'AB'[i]+col9(r,chosen)+'</span><span class="sr">'+label(r)+'</span></th>').join('');
 const lines=keys10.map((k,i)=>{
  const [name,mx]=specs10[k];
  const box='<label for="v10-'+k+'">'+title10(k)+'</label>';
  const inp='<div class="entry10"><input id="v10-'+k+'" data-name="'+k+'" type="text" autocomplete="off" inputmode="numeric" spellcheck="false" enterkeyhint="'+(i===keys10.length-1?'done':'next')+'" aria-describedby="max10-'+k+' err10-'+k+'"><span id="max10-'+k+'"> / '+mx+'</span></div>';
  return '<tr><th scope="row">'+box+'</th><td>'+inp+'</td><td id="a10-'+k+'"></td><td id="b10-'+k+'"></td></tr><tr class="error10" hidden><td id="err10-'+k+'" colspan="4"></td></tr>';
 }).join('');
 $('weights10').innerHTML=keys10.length?'<table class="grid10"><caption class="sr">共通テストの素点とＡ・Ｂへの換算点</caption><thead><tr><th scope="col">教科</th><th scope="col">素点</th>'+cells+'</tr></thead><tbody>'+lines+'</tbody></table>':'';
 $('sample10').setAttribute('aria-pressed',String(demo10));
 $('sample10').textContent=demo10?'自分の入力に戻る':'記入例を見る';
 $('demo10').hidden=$('back10').hidden=!demo10||!keys10.length;
 $('sample10').hidden=!keys10.length;
 $('hint10').hidden=demo10||!keys10.length;
 $('next10').hidden=!keys10.length;
 const vals=using10();
 for(const [i,k] of keys10.entries()){
   const box=$('v10-'+k);
   box.value=vals[k]??'';
   box.readOnly=demo10;
   box.addEventListener('input',()=>{if(!demo10){saved10[k]=box.value;refresh10()}});
   box.addEventListener('keydown',e=>{
    if(e.key!=='Enter'||e.isComposing)return;
    e.preventDefault();
    if(i+1<keys10.length)$('v10-'+keys10[i+1]).focus();
    else box.blur();
   });
 }
 const tips=[];
 if(keys10.includes('geo')||keys10.includes('sci'))tips.push('①は第１解答科目、②は第２解答科目。基礎を付した理科が使える場合は、２分野の合計を１科目として入力します。');
 if(keys10.includes('mathSingle')&&keys10.includes('ma'))tips.push('教育福祉学類の数学は１科目だけです。ⅠＡを使う場合は、教育福祉の欄にも同じ点数を入力してください。');
 if(keys10.includes('pair'))tips.push('現代システム科学域の後期は、地歴・公民と理科から採用される２科目の合計を別に入力します。選び方は募集要項をご確認ください。<a href="'+pdf+'45" target="_blank" rel="noopener noreferrer">注４を確認 ↗</a>');
 $('inputnote10').innerHTML=tips.join('<br>');
 $('inputnote10').hidden=!tips.length;
 const explain=mode==='en'?'英語はリーディング150点、リスニング50点の比率で換算します。':mode==='ex'?'リスニング免除の場合は、リーディングだけで外国語の配点を換算します。':'英語以外は外国語の筆記試験の素点を使います。';
 $('note10').innerHTML='<p class="tip10">'+explain+'</p>';
 if(plans10.some(x=>!x))$('note10').innerHTML+='<p class="alert10" role="alert">農学部の後期は英語のみです。英語以外の点数では該当する志望先を計算できません。</p>';
 $('effect10').replaceChildren(...keys10.map(k=>new Option({r:'英語Ｒ（読解）',l:'英語Ｌ（聞き取り）',pair:'採用２科目の合計'}[k]||specs10[k][0],k)));
 $('effect10').value=keys10.includes(old)?old:keys10.includes('r')?'r':keys10[0]||'';
 refresh10();
}
function lift10(){
 const k=$('effect10').value;
 if(!k)return;
 const mx=specs10[k][1],val=parse10(using10()[k],mx);
 if(Number.isNaN(val)){$('lift10').textContent='この教科の点数を確認してください。';return}
 const gain=val===null?10:Math.min(10,mx-val);
 $('effect10').nextElementSibling.textContent=gain===0?'は満点です':gain===10?'の素点が10点上がると':'が満点まであと'+gain+'点上がると';
 $('lift10').innerHTML=plans10.map((p,i)=>'<div><b>'+'AB'[i]+'</b> '+(p?(p[k]?(gain?'＋'+decimal10(gain*p[k])+'点':'満点'):'配点なし'):'対象外')+'</div>').join('');
}
function refresh10(){
 const vals=using10();
 $('clear10').hidden=demo10||!Object.values(saved10).some(v=>v.trim()!=='');
 for(const k of keys10){
   const [name,mx]=specs10[k],v=parse10(vals[k],mx),invalid=Number.isNaN(v),inp=$('v10-'+k),err=$('err10-'+k);
   inp.setAttribute('aria-invalid',String(invalid));
   err.textContent=invalid?name+'は０〜'+mx+'の整数で入力してください。':'';
   err.parentElement.hidden=!invalid;
   plans10.forEach((p,i)=>{
     const node=$((i?'b':'a')+'10-'+k);
     node.textContent=!p||!p[k]?'—':invalid?'要確認':v===null?'…':decimal10(v*p[k]);
     node.className=v===null||!p||!p[k]?'na10':'';
   });
 }
 const out=plans10.map(p=>result10(p,vals));
 const results=out.map((r,i)=>{
   const row=pair10[i],tag='AB'[i];
   let copy='',stat='';
   if(r.state==='unavailable'){copy='対象外';stat='英語のみ'}
   if(r.state==='bad'){copy='入力を確認';stat='赤い欄を修正'}
   if(r.state==='empty'){copy='—';stat='共テ '+row[4]+'点満点'}
   if(r.state==='some'){copy=decimal10(r.total)+'<small> / '+decimal10(r.den)+'点</small>';stat='入力分のみ　'+r.count+' / '+r.needed+'欄'}
   if(r.state==='all'){copy=decimal10(r.total)+'<small> / '+row[4]+'点</small>';stat='共テ得点率 '+pct(100*r.total/r.den)}
   return '<div class="one10"><h3>'+tag+'　'+names[row[0]].split(' ').at(-1)+'<small>'+row[1]+'</small></h3><strong>'+copy+'</strong><span>'+stat+'</span></div>';
 });
 let med='';
 const ii=pair10.findIndex(r=>r[0]===16);
 if(ii!==-1){
   const r=out[ii];
   med='<p class="medical10">医学科の第１段階は別計算です。'+(r.state==='all'?(demo10?'記入例の':'入力した')+'素点は<strong>'+r.raw+' / 1,000点</strong>。':'')+'共通テストの素点が700点以上の人から募集人員の３倍までが対象です。<a href="'+pdf+'45" rel="noopener noreferrer" target="_blank">要項43ページ ↗</a></p>';
 }
 $('sum10').innerHTML='<h2>'+(demo10?'記入例の換算結果':'共通テストの換算結果')+'</h2><div class="out10">'+results.join('')+'</div>'+med+'<p class="tip10">共通テストのみの試算です。個別試験の点数は含まず、合否は判定しません。</p>';
 lift10();
}
function toggle10(){
 demo10=!demo10;setup10(pair10);
}
$('effect10').addEventListener('change',lift10);
$('lang10').addEventListener('change',()=>setup10(pair10));
$('sample10').addEventListener('click',toggle10);
$('clear10').addEventListener('click',()=>{
 for(const k of Object.keys(saved10))delete saved10[k];
 setup10(pair10);
 if(keys10.length)$('v10-'+keys10[0]).focus({preventScroll:true});
});

$('jump10').addEventListener('click',()=>{
 $('sum10').focus({preventScroll:true});$('sum10').scrollIntoView({block:'start'});
});
$('back10').addEventListener('click',()=>{
 if(demo10)toggle10();$('sample10').focus({preventScroll:true});$('sample10').scrollIntoView({block:'start'});
});

 function draw(){
  const rr=fields.map(f=>rows[+f.term.value]),[a,b]=rr;
  setup10(rr);
  fields.forEach((f,i)=>f.date.innerHTML=rr[i][1].replace('（','<small>（').replace('）','）</small>'));
  $('another9').hidden=fields[0].term.length===1||(fields[0].term.length===2&&a[0]===b[0]&&a!==b);
  $('another9').textContent=fields[0].term.length>2||a[1].includes('（')?'Ａの別の方式・日程と比べる':'Ａの別日程と比べる';
  $('reset9').hidden=a[0]===29&&a[1]==='前期'&&b[0]===45;
  $('findings9').innerHTML='<span class="sr">Ａ '+label(a)+'、Ｂ '+label(b)+'。</span>'+details(a,b,a===b);
  $('graph9').innerHTML='<div class="legend9"><span>共通テスト</span><span>個別試験</span></div>'+rr.map((r,i)=>{
    const x=Math.round(ratio(r)*10)/10;
    return '<div class="barline9"><b>'+'AB'[i]+'</b><div><div class="reading9"><span><span class="sr">共通テスト</span>'+pct(100-x)+'</span><span><span class="sr">個別試験</span>'+pct(x)+'</span></div><div class="bar9" aria-hidden="true"><i style="width:'+(100-ratio(r))+'%"></i></div></div></div>';
  }).join('');
  $('totals9').innerHTML=table('配点と募集人員',rr,row('共通テスト',rr.map(r=>n(r[4])+'点'))+row('個別試験',rr.map(r=>r[5]?n(r[5])+'点':'配点なし'))+row('総点',rr.map(r=>n(r[6])+'点'),'sum9')+row('募集人員',rr.map(r=>r[3]+'人')),'tot9');
  $('subtable9').innerHTML=subjects.map((names,g)=>{
    let body='';
    names.forEach((subject,i)=>{
     const vals=rr.map(r=>r[8+g][i]||((g&&i===6&&r[0]===16)?'評価あり':'—'));
     if(vals.some(v=>v!=='—'))body+=row(subject,vals,vals[0]!==vals[1]?'delta9':'');
    });
    if(!body)return '<p class="n9">どちらも個別試験の配点はありません。</p>';
    return table(g?'個別試験の内訳（点）':'共通テストの内訳（点）',rr,body+row('合計',rr.map(r=>n(r[4+g])),'sum9'));
  }).join('');
  $('rules9').innerHTML=(a===b?[a]:rr).map((r,i)=>{
    const pages=[r[2]];if(r[0]===12&&r[1].startsWith('後期'))pages.push(44);if(r[0]===49){pages.push(17);if(r[1]==='後期')pages.push(43)}if(r[0]===16)pages.push(43);if(r[1].includes('ユニーク'))pages.push(45);
    const urls=pages.map(p=>'<a href="'+pdf+(p+2)+'" rel="noopener noreferrer" target="_blank">要項 '+p+'ページ ↗</a>').join(' ');
    return '<div class="rule9"><h3><b>'+ (a===b?'Ａ・Ｂ':'AB'[i])+'</b>'+label(r)+'</h3><p>'+r[7]+'</p>'+urls+'</div>';
  }).join('');
 }
 for(const f of fields){
   for(const [text,ids] of groups){
     const g=document.createElement('optgroup');g.label=text;
     ids.forEach(i=>g.append(new Option(names[i],String(i))));
     f.sel.append(g);
   }
   f.sel.addEventListener('change',()=>{choose(f,f.sel.value);draw()});
   f.term.addEventListener('change',draw);
 }
 $('another9').addEventListener('click',()=>{
   const [f,g]=fields, choices=[...f.term.options].filter(o=>o.value!==f.term.value);
   let to=choices[(1+choices.findIndex(o=>o.value===g.term.value))%choices.length];
   if(to){choose(g,f.sel.value,to.index);draw()}
 });
 $('reset9').addEventListener('click',()=>{pick(29,0,45,0);fields[0].sel.focus({preventScroll:true})});
 document.addEventListener('click',e=>{
   const a=e.target.closest('a[href="#compare"],a[href="#simulate"]');
   if(!a || e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   const back=$('compback9');
   const from=a.closest('.page')?.id;
   if(from==='compare'||a.matches('#return,.from8,#skip'))return;
   if(a.classList.contains('engcmp9')){
   const mid=$('dates8').querySelector('input[value="mid"]').checked;
   pick(29,mid?1:0,29,mid?0:1);
 }
   if(from==='read'&&findBox.value.trim()){
     const q=norm(findBox.value);
     const raw=Object.entries(names).filter(([k,x])=>q.includes(norm(x.split(' ').at(-1)))).sort((a,b)=>b[1].split(' ').at(-1).length-a[1].split(' ').at(-1).length);
     const cand=raw.filter(([,x],i)=>!raw.slice(0,i).some(([,y])=>y.includes(x.split(' ').at(-1)))).sort((a,b)=>q.indexOf(a[1].split(' ').at(-1))-q.indexOf(b[1].split(' ').at(-1)));
     if(a.dataset.pick74){
       const k=Number(a.dataset.pick74),rr=rows.filter(r=>r[0]===k);
       const pos=Math.max(0,rr.findIndex(r=>allowed74(r[1],normal74(q))));
       const neighbor=rr.length>1?k:k===45?29:45;
       pick(k,pos,neighbor,rr.length>1&&pos===0?1:0);
     }else if(cand.length){
       const k=+cand[0][0],r=rows.filter(x=>x[0]===k);
       const index=rr=>{const mode=rr.findIndex(x=>x[1].includes('（')&&q.includes(norm(x[1].slice(3,-1))));return mode>=0?mode:Math.max(0,rr.findIndex(x=>q.includes(x[1].slice(0,2))))};
       const pos=index(r);
       if(k===12&&pos>0&&cand.length===1){
          pick(12,pos,12,pos===1?2:1);
       }else
       pick(k,pos,cand.length>1?+cand[1][0]:r.length>1?k:k===45?29:45,cand.length>1?index(rows.filter(x=>x[0]===+cand[1][0])):r.length>1&&pos===0?1:0);
     }
   }
   back.href=from==='engineering'?location.hash:'#read';
   back.textContent=from==='engineering'?'情報工学科の記事へ戻る':findBox.value?'検索結果に戻る':'教科書の目次に戻る';
 });
 const bookmarks75=document.createDocumentFragment();
 for(const id of [...rows.map((r,i)=>'cmp75-'+i),'duo75','duoMid75']){
   const mark=document.createElement('span');mark.id=id;mark.className='mark75';bookmarks75.append(mark);
 }
 $('compare').querySelector('.col').prepend(bookmarks75);
 jump75=id=>{
    if(id==='duo75'||id==='duoMid75')pick(29,id==='duoMid75'?1:0,45,0);
    else{
      const row=rows[Number(id.slice(6))];if(!row)return;
      const n=row[0],rr=rows.filter(r=>r[0]===n),at=rr.indexOf(row);
      const same=rr.findIndex(r=>r!==row&&r[1].slice(0,2)===row[1].slice(0,2));
      const other=same>=0?same:at===0?1:0;
      pick(n,at,rr.length>1?n:n===45?29:45,rr.length>1?other:0);
    }
    $('compback9').href='#read';
 };
 pick(29,0,45,0);$('tool9').hidden=false;
})();

(()=>{
 const radios=[...document.querySelectorAll('input[name="cause17"]')];
 function syncLesson(){
  for(const option of radios){
   const panel=$(option.value+'17');
   panel.hidden=!option.checked;
  }
 }
 radios.forEach(option=>option.addEventListener('change',syncLesson));
 window.addEventListener('pageshow',syncLesson);
 syncLesson();
})();
(()=>{
 const pick=(sel,func)=>{const buttons=[...document.querySelectorAll('['+sel+']')]; for(const b of buttons)b.addEventListener('click',()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));func(b.getAttribute(sel)==='1')})};
 pick('data-math',correct=>{
 $('first23').hidden=correct;$('second23').hidden=!correct;
  $('edgeText26').textContent=correct?'補った部分':'見落とし';

 document.querySelector('.neg23').setAttribute('fill',correct?'#aadbd4':'#f7ccda');
 });



 document.querySelectorAll('.print23').forEach(b=>b.addEventListener('click',()=>window.print()));
})();

if(!location.hash){try{history.replaceState(null,'','#home')}catch{location.hash='home'}}

(()=>{const plans={
450:[165,140,100,'上積みが必要な数学と理科の答案をもう一度見ます。物理で式は書けたのに説明が抜けた問題を、数学と並べて授業で優先します。'],
465:[155,135,100,'予定どおり数学の記述を優先します。理科は苦手な力学に絞り、英語は時間内に解く練習を続けます。'],
480:[145,130,100,'数学は解ける問題を時間内に取り切れるかを確かめます。理科と英語は時間を計った演習を続け、今の得点を保てるかを見ます。']
};
const buttons=[...document.querySelectorAll('[data-recalc]')];
for(const b of buttons)b.addEventListener('click',()=>{
 const n=Number(b.dataset.recalc), [m,r,e,reason]=plans[n];
 if(m+r+e!==855-n)return;
 buttons.forEach(other=>other.setAttribute('aria-pressed',String(other===b)));
 $('ct27').textContent=String(n);$('need27').textContent=String(855-n);
 $('split27').textContent='数学'+m+'点・理科'+r+'点・英語'+e+'点';
 $('reason27').textContent=reason;
});
$('fold27').addEventListener('click',()=>{$('work27').open=false;});
document.querySelectorAll('#examples28 [data-fold28]').forEach(button=>button.addEventListener('click',()=>{
 const d=button.closest('details.panel28');
 d.open=false;
 const focus=d.querySelector('summary');
 focus.focus({preventScroll:true});
 if(d.contains($(location.hash.slice(1))))history.replaceState(history.state,'','#examples28');
 focus.scrollIntoView({block:'center'});
}));
document.querySelectorAll('#examples28 .panel28').forEach(d=>d.addEventListener('toggle',()=>{
 if(!d.open&&d.contains($(location.hash.slice(1))))history.replaceState(history.state,'','#examples28');
}));

})();



















// Course prices in the school guide are based on the same four-week examples as the fee pages.
const radios79=[...document.querySelectorAll('#school input[name="stage79"]')];
const selected79=()=>radios79.find(t=>t.checked)?.value||'高3';
let lastPupil79='高3';
function display79(grade){
 const chosen=radios79.find(t=>t.value===grade);
 if(!chosen)return;
 chosen.checked=true;
 const label=chosen.nextElementSibling.textContent;
 const graduate=grade==='浪人生', high=grade.startsWith('高');
 const contactLink=document.querySelector('#costs .about85');
 contactLink.href=graduate?'#gradConsult53':'#consult';
 contactLink.textContent=graduate?'浪人生の通い方と費用を相談する':'通い方と月謝を無料で相談する';
 $('caption79').textContent=label+'の月謝例';
 $('pupil79').hidden=graduate;
 $('grad79').hidden=!graduate;
 $('fac79').hidden=graduate;
 $('further79').hidden=graduate;
 if(graduate){ratesTable95(grade);firstPaint82(grade);return}
 lastPupil79=grade;
 const mins=comboMinutes46(grade), both=costs37(grade,1,mins), group=costs37(grade,2,150);
 const prices={Pass:both.base, Mix:both.base+both.extra, Group:group.fee, Solo:standardSolo82(grade)};
 for(const [key,value] of Object.entries(prices))$('sum'+key+'79').textContent=yen37(value)+'～';
 $('noteMix79').textContent='個別は週１回・各'+mins+'分';
 $('combined79').textContent=label+'の月額例（集団個別は週１回・各'+mins+'分）\n通い放題 '+yen37(both.base)+'\n集団個別 '+yen37(both.extra)+'（20％引き）\n合計 '+yen37(prices.Mix)+'～';
 $('rowWeb79').hidden=!high;
 $('middle79').hidden=high;
 if(high)ratesTable95(grade);
}
for(const radio of radios79)radio.addEventListener('change',()=>{
 if(!radio.checked)return;
 const viaPanel=['#how76','#pass77'].includes(location.hash);
 for(const id of ['how76','pass77'])$(id).open=false;
 if(viaPanel)history.replaceState(null,'','#costs');

 if(history.state?.grade92)history.replaceState({...history.state,grade92:radio.value},'',location.href);
 switch81(radio.value);
 saveComparison95();
});
// Return context is attached only to a detail reached from the school comparison.
// A normal visit from the home page keeps all original fee controls and navigation.
const header80=document.querySelector('header.sitebar');
const back80=document.createElement('button');
back80.type='button';back80.id='return80';back80.hidden=true;
const text80=document.createElement('span');back80.append(text80);
let pending80=null, active80=null, serial80=0;

// The comparison keeps its own school year. A fee detail also remembers the
// year and schedule that were visible the last time that entry was on screen.
function openPlan83(){
 for(const [key,c] of Object.entries(calculators50)){
  if(!$(c.panel).hidden&&$(c.details).open)return key;
 }
 return '';
}
function saveDetail83(){
 const hash=location.hash, page=$(hash.slice(1))?.closest('.page')?.id;
 if(!active80||active80.dest!==hash||history.state?.from80?.dest!==hash||
    !['fees','online3','casepaper26','report23'].includes(page))return;
 const key=page==='fees'?openPlan83():'';
 const view={hash,grade:selection81.grade,key};
 if(key){
  const c=calculators50[key];
  view.count=$(c.count).value;
  view.minute=$(c.minute).value;
 }
 history.replaceState({...history.state,fees83:view},'',location.href);
}
function restoreDetail83(view){
 if(!grades81.includes(view.grade))return;
 const g=view.grade;
 if(view.key&&Object.hasOwn(calculators50,view.key)&&g!=='浪人生'){
  const c=calculators50[view.key];
  if([...$(c.count).options].some(o=>o.value===view.count)&&
     [...$(c.minute).options].some(o=>o.value===view.minute)){
    const byYear=(selection81.plans[g]??={});
    if(view.count===c.repeat&&view.minute===c.duration(g))delete byYear[view.key];
    else byYear[view.key]={count:view.count,minute:view.minute};
  }
 }
 switch81(g,false);
}
function applyDetail83(view){
 if(!view?.key||!Object.hasOwn(calculators50,view.key))return null;
 const c=calculators50[view.key], detail=$(c.details);
 if($(c.panel).hidden)pick34(c.panel);
 detail.open=true;
 return detail;
}
$('fees').addEventListener('change',e=>{
 if(e.target.matches('select')){saveDetail83();saveSimulator95()}
});
$('fees').addEventListener('click',e=>{
 if(e.target.closest('[role="tab"],#groupReset50,#comboReset50'))saveDetail83();
});
for(const c of Object.values(calculators50)){
 $(c.details).addEventListener('toggle',saveDetail83);
}
function labelMix83(g){
 $('revisit82').textContent=offer81(g,'combo')?'併用の試算を見直す':'併用時の月謝を試算する';
}
function paintFees83(id){
 highlight95(id);
 const g=selection81.grade;
 const mix=id==='mixRates82'&&g!=='浪人生';
 $('revisit82').hidden=!mix;
 $('initialMix83').hidden=!mix;
 $('only51').hidden=mix;
 if(mix){
  labelMix83(g);
  const rule=costs37(g,1,comboMinutes46(g));
  $('mixFirstLabel83').textContent=gradeLabel80(g)+'の併用例　初月までの合計';
  $('mixFirstValue83').textContent=yen37(rule.base+rule.extra+rule.initial)+'～';
 }
 if(id==='soloFees35'&&g!=='浪人生'){
  const idx=['高1','高2'].includes(g)?1:2;
  for(const row of document.querySelector('#soloFees35 table').rows)row.cells[idx].classList.add('picked82');
 }
 const table=document.querySelector('#price23 .ratesR');
 // The graduation year is the default only if the visitor did not select a high school grade.
 const chosen=g.startsWith('高')&&(active80||selection81.chosen)?Number(g.slice(1)):3;
 table.dataset.year83=String(chosen);
 for(const row of table.rows){
  let start=0;
  for(const cell of row.cells){
   const matches=start<=chosen&&chosen<start+cell.colSpan;
   cell.classList.toggle('year83',matches);
   if(cell.scope==='col'){
    if(matches)cell.setAttribute('aria-current','true');else cell.removeAttribute('aria-current');
   }
   start+=cell.colSpan;
  }
 }
}


const allowed80=['extraFees30','mixRates82','combo32','rule34','online3','byTime53','annual61','soloFees35','groupFees35','compare46','estimate32'];
const gradeLabel80=value=>radios79.find(x=>x.value===value)?.nextElementSibling.textContent||'';
// Use a single grade and keep custom hours separate for each course.
gradeLinks92();setupTimes94();setupYears95();
switch81(selection81.grade,selection81.chosen);
ready81=true;
document.querySelectorAll('#rule34 .auto46,#estimate32 .auto46').forEach(p=>p.textContent='回数と時間は、同じタブで学年ごとに保存されます。');
const normalClick80=e=>!e.defaultPrevented&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&e.button===0;
// The button follows the family through related detail pages in the same visit.
// Each history entry knows its distance to the original comparison, including Back/Forward.
const related81=hash=>['fees','online3','report23','casepaper26','gradConsult53','consult'].includes($(hash.slice(1))?.closest('.page')?.id);
const directOnline81=document.querySelector('#online3 .titR a[data-grade8]');
window.addEventListener('click',ev=>{
 const a=ev.target.closest('a[href^="#"]');
 if(!a||!normalClick80(ev)||a.hash===location.hash||a.target==='_blank')return;
 const dest=a.hash;
 const within=a.closest('#costs .routes79');
 if(within&&allowed80.includes(dest.slice(1))){
   const box=a.closest('details');
   pending80={dest,grade:selection81.grade,source:a.id,hash:location.hash,panel:box?.id||'',
    height:innerHeight,width:innerWidth,offset:a.getBoundingClientRect().top,depth:1};
 }else if(active80&&related81(dest)){
   pending80={...active80,dest,depth:active80.depth+1};
 }else return;
 ev.preventDefault();location.hash=dest;
 if(location.hash===dest)visit80();
});
function close80(){
 if(!active80)return;
 const count=active80.depth;
 if(Number.isInteger(count)&&count>=1&&history.length>count)history.go(-count);
 else location.replace('#costs');
}
back80.addEventListener('click',close80);
document.addEventListener('click',e=>{
 if(!active80||!normalClick80(e))return;
 const el=e.target.closest('.close34,details[open]>summary,#compareBtn46');
 if(!el)return;
 const id=location.hash.slice(1), target=$(id);
 const closeSheet=el.matches('.close34')&&el.closest('.sheet34')===target?.closest('.sheet34');
 const closeComparison=el.id==='compareBtn46'&&id==='compare46'&&!$('compare46').hidden;
 const closeSection=el.matches('summary')&&el.parentElement.contains(target);
 if(closeSheet||closeComparison||closeSection){
   e.preventDefault();e.stopPropagation();close80();
 }
},true);
document.addEventListener('keydown',e=>{
 if(!active80||e.key!=='Escape'||e.defaultPrevented||menu.open||document.querySelector('dialog[open],.services[open]')||e.target.closest('input,select,textarea'))return;
 e.preventDefault();e.stopPropagation();close80();
},true);
const lessons89 = Array.from(document.querySelectorAll("details.lesson89"));
function revealPart89(el) {
 const bar=document.querySelector('header.journal').getBoundingClientRect().bottom+12;
 const rect=el.getBoundingClientRect();
 if(!rect.height)return;
 const dy=Math.min(rect.top-bar,Math.max(0,rect.bottom-innerHeight+22));
 if(Math.abs(dy)>1)window.scrollBy({top:dy,behavior:'instant'});
}
function alignLesson89(box){
 const bar=document.querySelector('header.journal').getBoundingClientRect().bottom+10;
 const area=box.getBoundingClientRect(), q=box.querySelector('.ask89').getBoundingClientRect();
 const first=area.height<=innerHeight-bar-8?area.top:q.top;
 const shift=Math.min(first-bar,area.bottom-innerHeight+10);
 if(first<bar||area.bottom>innerHeight-10)window.scrollBy({top:shift,behavior:'instant'});
}
function choose89(box,idx) {
 const buttons=box.querySelectorAll('.pick89 button');
 buttons.forEach((button,i)=>{
   button.setAttribute('aria-pressed',String(i===idx));
   $(button.getAttribute('aria-controls')).hidden=(i!==idx);
 });

}
for(const box of lessons89){
 const pick=box.querySelector('.pick89');
 const head=box.querySelector('summary');
 box.addEventListener('toggle',()=>{
   if(!box.getClientRects().length)return;
   if(box.open)revealPart89(box);else revealPart89(head);
 });
 pick.querySelectorAll('button').forEach((b,i)=>b.addEventListener('click',()=>{
    choose89(box,i);
    alignLesson89(box);
 }));
 box.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&box.open){e.preventDefault();box.open=false;head.focus({preventScroll:true});revealPart89(head)}
 });
}

// Keep links from the previous preview readable without reopening recruitment panels.
const previous90={'#lesson89eng':'#engineering','#lesson89score':'#results72'};
function enterArticle90(){
 const replacement=previous90[location.hash];
 if(replacement)history.replaceState(history.state,'',replacement);
 const node=$(location.hash.slice(1));
 if(node?.matches('details.lesson89'))node.open=true;
}

function visit80(event){
 enterArticle90();
 useGrade92();
 const hash=location.hash, id=hash.slice(1);
 loadComparison95();
 restoreSimulator95(id);
 paintBill94(id);
 if(reader8&&reader8.href===hash&&event&&$(new URL(event.oldURL).hash.slice(1))?.closest('#school'))return8=reader8;
 if(event&&active80&&active80.dest===hash&&history.state?.from80?.dest===hash)return;
 const seq=++serial80;
 if(pending80?.dest===hash){
   history.replaceState({...history.state,from80:pending80},'',location.href);
 }
 pending80=null;
 const from=history.state?.from80, saved=active80;
 const restoring=saved&&hash===saved.hash&&$(saved.source)?.closest('#costs');
 active80=from?.dest===hash&&related81(hash)?from:null;
 if(active80){
   text80.textContent=gradeLabel80(active80.grade)+'の月謝比較に戻る';
   back80.hidden=false;header80.append(back80);
 }else{back80.remove();back80.hidden=true}
 if(restoring&&selection81.grade!==saved.grade)switch81(saved.grade,false);
 const detail83=active80&&history.state?.fees83?.hash===hash?history.state.fees83:null;
 if(detail83)restoreDetail83(detail83);
 directOnline81.href=active80&&selection81.grade!=='浪人生'?'#compare46':'#fees';
 if(!active80&&id==='grad43'&&!restoring)switch81('浪人生');
 if(['groupFees35','combo32','mixRates82'].includes(id)){
   $('estimate32').open=false;$('rule34').open=false;
 }
 light82(id);
 paintFees83(id);
 if(restoring||$(id)?.closest('#school'))display79(selection81.grade);
 go(!!hash);
 if(id==='consult')loadAsk85();
 if(id==='gradConsult53')loadGrad86();
 restoreSource85(id,seq);
 const restoredCalc83=applyDetail83(detail83);
 saveDetail83();
 saveSimulator95();
 saveComparison95();
 if($(id)?.closest('#school')&&selection81.grade!=='浪人生')showPlans81(selection81.grade);
 if(restoring){
   if(saved.panel&&selection81.grade!=='浪人生')$(saved.panel).open=true;
   const item=$(saved.source), usable=item.getClientRects().length>0;
   const fallback=$(({combo81:'rowMix79',group81:'rowGroup79'})[saved.source]);
   const source=usable?item:fallback?.getClientRects().length?fallback:$('costs').querySelector('input:checked');
   const same=(usable||source===fallback)&&innerWidth===saved.width&&innerHeight===saved.height&&selection81.grade===saved.grade;
   const lead=saved.panel&&usable?$(saved.panel):$('costs');
   const restore=()=>{
     if(serial80!==seq||location.hash!==hash)return;
     const margin=header80.getBoundingClientRect().bottom+8;
     const box=source.getBoundingClientRect();
     const desired=same?Math.max(margin,Math.min(saved.offset,innerHeight-box.height-4)):Math.min(innerHeight-60,margin+box.top-lead.getBoundingClientRect().top);
     window.scrollBy({top:box.top-desired,behavior:'instant'});
   };
   source.focus({preventScroll:true});restore();requestAnimationFrame(restore);
   return;
 }
 if(!active80&&!['extraFees30','byTime53','mixRates82','rule34','annual61','compare46','estimate32'].includes(id)){feeArrival78();return}
 const target=restoredCalc83||$(id), anchor=target.matches('details')?target.querySelector('summary'):target;
 const align=()=>{
   if(serial80!==seq||location.hash!==hash||!anchor.getClientRects().length)return;
   if(target.matches('.page')){window.scrollTo({top:0,behavior:'instant'});return}
   const top=header80.getBoundingClientRect().bottom+6;
   window.scrollBy({top:anchor.getBoundingClientRect().top-top,behavior:'instant'});
 };
 anchor.focus({preventScroll:true});align();requestAnimationFrame(align);
}


// 「塾のご案内」から開く詳細だけに適用する。
const panels78=Array.from(document.querySelectorAll('#teaching details.open76,#costs details.open76,#results details.open76,#staff details.open76'));
function guide78(node){
 if((node.id==="pass77"||node.id==="how76")&&selected79()==="浪人生") switch81(lastPupil79);
 const region=node.closest('.part76');
 for(const box of panels78){
   if(node.id==='school'||(box.closest('.part76')===region&&node!==box&&!box.contains(node)))box.open=false;
 }
}
for(const box of panels78){
 const summary=box.querySelector('summary'), area=box.closest('.part76');
 summary.addEventListener('click',ev=>{
  const code='#'+box.id,base='#'+area.id;
  ev.preventDefault();
  if(box.open){
    if(location.hash===code&&history.state?.detail78===box.id){history.back();return}
    box.open=false;
    if(location.hash===code)history.replaceState(null,'',base);
    area.scrollIntoView({block:'start',behavior:'instant'});
    summary.focus({preventScroll:true});
    return;
  }
  if(location.hash===base)history.pushState({detail78:box.id},'',code);
  else if(history.state?.detail78&&area.contains($(location.hash.slice(1))))history.replaceState({detail78:box.id},'',code);
  else {
   if(location.hash!==base)history.replaceState(null,'',base);
   history.pushState({detail78:box.id},'',code);
  }
  go(true);
  summary.focus({preventScroll:true});
 });
}
// The fee page uses both a sticky header and section scroll margins.
// A link from the school index should start with the chosen fee table.
function feeArrival78(){
 const key=location.hash.slice(1);
 if(key!=='groupFees35'&&key!=='soloFees35')return;
 const block=$(key);
 const align=()=>{
   if(location.hash!=='#'+key||!block.getClientRects().length)return;
   const top=document.querySelector('header.sitebar').getBoundingClientRect().bottom;
   window.scrollBy({top:block.getBoundingClientRect().top-top-4,behavior:'instant'});
 };
 align();requestAnimationFrame(align);
}
window.addEventListener('hashchange',visit80);visit80();
