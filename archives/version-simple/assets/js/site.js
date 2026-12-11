(function(){
// Formulaires : envoi via Formspree + anti-spam (champ piège invisible et délai minimal)
var t0=Date.now();
document.addEventListener('submit',function(ev){
  var f=ev.target; if(!f||!f.hasAttribute||!f.hasAttribute('data-ss-form'))return;
  ev.preventDefault(); ev.stopImmediatePropagation();
  var wrap=f.closest('.w-form')||f.parentNode, ok=wrap.querySelector('.w-form-done'), ko=wrap.querySelector('.w-form-fail');
  function show(good){if(ok)ok.style.display=good?'block':'none';if(ko)ko.style.display=good?'none':'block';if(good)f.style.display='none'}
  var hp=f.querySelector('[name=_gotcha]'); if((hp&&hp.value)||Date.now()-t0<2500)return;
  if(f.action.indexOf('VOTRE_ID')>-1){show(false);return}
  fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}})
   .then(function(r){if(r.ok){f.reset();show(true)}else show(false)}).catch(function(){show(false)});
},true);
})();