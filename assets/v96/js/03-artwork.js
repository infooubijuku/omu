
(()=>{
 const get=id=>document.getElementById(id);
 const dlg=get("art29"),swap=get("swapArt29");
 function showSource(on){
  get("poster29").hidden=on;get("orig29").hidden=!on;
  swap.textContent=on?'新しい図に戻る':'ブログ掲載図を見る';
  swap.setAttribute('aria-pressed',String(on));
 }
 get("openArt29").addEventListener("click",()=>{showSource(false);dlg.showModal()});
 swap.addEventListener("click",()=>showSource(get("orig29").hidden));
 dlg.addEventListener("click",e=>{if(e.target!==dlg)return;const rect=dlg.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dlg.close()});
 window.addEventListener("hashchange",()=>{if(dlg.open)dlg.close()});
})();
