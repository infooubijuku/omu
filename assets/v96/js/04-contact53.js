(()=>{
 function indicateGrad(){
  if(location.hash!=='#gradConsult53')return;
  const mode=document.querySelector('header.sitebar .modes11 a:first-child');
  mode.href='#grad43';
  mode.removeAttribute('target');
  mode.setAttribute('aria-label','天王寺で通塾　浪人生の料金と指導へ');
 }
 window.addEventListener('hashchange',indicateGrad);
 indicateGrad();
})();
