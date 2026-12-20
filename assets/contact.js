(function(){
  function done(btn,label){var old=btn.getAttribute('data-label')||btn.textContent;btn.setAttribute('data-label',old);btn.textContent=label;setTimeout(function(){btn.textContent=old;},2200);}
  function fallback(text){var t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();var ok=false;try{ok=document.execCommand('copy');}catch(e){}document.body.removeChild(t);return ok;}
  document.addEventListener('click',function(e){
    var btn=e.target.closest&&e.target.closest('.copy-email');if(!btn)return;
    var text=btn.getAttribute('data-email');
    if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(function(){done(btn,'Copied');},function(){done(btn,fallback(text)?'Copied':'Select and copy');});}
    else{done(btn,fallback(text)?'Copied':'Select and copy');}
  });
})();
