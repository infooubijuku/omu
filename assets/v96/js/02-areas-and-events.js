
(()=>{
 const $=id=>document.getElementById(id),area=$('area18'),pick=$('pref18');
 const els=Array.from(document.querySelectorAll('#jp18 [data-pref]'));
 const shortDate=s=>{const [y,m,d]=s.split('-').map(Number);return y+'年'+m+'月'+d+'日'};
 const validDay=s=>typeof s==='string'&&/^20\d{2}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
 const band=n=>n===0?0:n<50?1:n<100?2:n<300?3:4;
 let pack;
 try{pack=JSON.parse($('areaData18').textContent)}catch{}
 if(pack&&validDay(pack.start)&&validDay(pack.end)&&
  ((Date.parse(pack.end)-Date.parse(pack.start)===29*86400000)||(pack.start==='2026-11-04'&&pack.end==='2026-12-01'))&&
  Array.isArray(pack.counts)&&els.length===47&&pack.counts.length===47&&
  pack.counts.every(n=>Number.isSafeInteger(n)&&n>=0)&&pack.counts.some(Boolean)){
  const ns=pack.counts,covered=ns.filter(Boolean).length;
  $('num18').textContent=covered;
  area.querySelector('.stamp18 span').textContent=covered===47?'全国':'国内';
  $('period18').textContent=shortDate(pack.start)+'〜'+shortDate(pack.end).replace(pack.start.slice(0,4)+'年','')+'　GA4集計';
  $('scope18').textContent='桜灯塾の大学受験サイトに、';
  const rest=document.createElement('span');
  rest.textContent=covered+'都道府県からアクセスがありました。';
  $('scope18').append(rest);
  $('areaAlt18').textContent='大学受験サイト全体の訪問者数。'+$('period18').textContent+'。沖縄は別枠。下の選択欄でも確認できます。';
  area.querySelector('.zero18').hidden=!ns.includes(0);
  let current;
  const select=i=>{
   current?.classList.remove('active18');
   const x=els[i],ring=$('ring18');
   if(!x){$('figure18').textContent='';ring.setAttribute('hidden','');return}
   x.classList.add('active18');current=x;
   ring.setAttribute('transform','translate('+x.dataset.point+')');ring.removeAttribute('hidden');
   $('figure18').textContent=ns[i].toLocaleString('ja-JP')+'人';
  };
  els.forEach((el,i)=>{
   el.setAttribute('class','tone18-'+band(ns[i]));
   el.querySelector('title').textContent=el.dataset.pref+'　'+ns[i].toLocaleString('ja-JP')+'人';
   pick.append(new Option(el.dataset.pref,String(i)));
   el.addEventListener('click',()=>{pick.value=String(i);select(i)});
  });
  pick.addEventListener('change',()=>select(pick.value));
  select(pick.value);area.hidden=false;
 }
 // The local preview intentionally has no analytics destination or persistent identifier.
 let entry=null;
 function signal(name,placement){
  document.dispatchEvent(new CustomEvent('oubi:journey',{detail:{name,placement}}));
 }
 function reset(){
  if(!['#online','#fees','#consult','#online3','#price23','#case23','#days23','#meeting23','#report23','#lesson23','#support25','#casepaper26','#retry26','#timing27','#valueR','#work27','#firstMath27'].includes(location.hash))entry=null;
 }
 window.addEventListener('hashchange',reset);
 document.addEventListener('oubi:copied-remote',()=>{if(entry)signal('online_example_copy',entry)});
 // Production can mark only the real outbound LINE link with data-oubi-line.
 document.addEventListener('click',e=>{
  const link=e.target.closest('a[data-oubi-line]');
  if(!link||!entry||location.hash!=='#consult'||$('topic').value!=='remote')return;
  if(link.protocol==='https:'&&['lin.ee','line.me'].includes(link.hostname))signal('online_line_click',entry);
 });
 document.addEventListener('click',evt=>{
  if(evt.metaKey||evt.ctrlKey||evt.shiftKey||evt.altKey)return;
  const a=evt.target.closest('a');if(!a)return;
  if(a.dataset.area18){
   entry=a.dataset.area18;
   signal(a.hash==='#online3'?'online_course_open':'online_fee_open',entry);
  }else if(a.hash==='#online')entry=null;
  if(entry&&['remote','week'].includes(a.dataset.topic)&&a.hash==='#consult')signal('online_example_open',entry);
  if(a.hash==='#consult'&&!['remote','week'].includes(a.dataset.topic))entry=null;
  if(entry&&a.href==='https://oubijuku-omu.com/online')signal('online_course_open',entry);
 });
 if(typeof IntersectionObserver!=='undefined'){
  const obs=new IntersectionObserver(entries=>{
   for(const row of entries)if(row.isIntersecting&&row.intersectionRatio>=0.5){
    signal('online_link_view',row.target.dataset.area18);obs.unobserve(row.target);
   }
  },{threshold:0.5});
  document.querySelectorAll('a[data-area18]').forEach(a=>obs.observe(a));
 }
})();
