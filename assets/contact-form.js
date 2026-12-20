(function(){
  var f=document.getElementById('contact-form'); if(!f) return;
  var started=Date.now(), status=f.querySelector('.cf-status'), btn=f.querySelector('button[type=submit]');
  var FAIL='Your message didn\u2019t go through. Please copy our address below and email us instead, so nothing gets lost.';
  function say(msg,kind){status.textContent=msg;status.className='cf-status '+(kind||'');}
  f.addEventListener('submit',function(e){
    e.preventDefault();
    f.t.value=String(Date.now()-started);
    if(!f.checkValidity()){f.reportValidity();return;}
    var data={}; new FormData(f).forEach(function(v,k){data[k]=v;}); data.consent=f.consent.checked;
    btn.disabled=true; say('Sending\u2026');
    fetch(f.getAttribute('data-endpoint'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
      .then(function(r){return r.json().catch(function(){return {};}).then(function(j){return {ok:r.ok,j:j};});})
      .then(function(res){
        if(res.ok&&res.j&&res.j.ok){f.reset();say('Thank you. Your message is with our directors, and one of us will reply by email.','ok');}
        else{say((res.j&&res.j.error)?res.j.error+' '+FAIL:FAIL,'err');}
      })
      .catch(function(){say(FAIL,'err');})
      .then(function(){btn.disabled=false;});
  });
})();
