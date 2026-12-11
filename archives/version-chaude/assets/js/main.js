(function(){
// menu mobile
var b=document.querySelector('.burger'),n=document.getElementById('menu');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
// e-mail assemblé côté navigateur (évite la collecte par les robots de spam)
document.querySelectorAll('[data-mail]').forEach(function(el){
  var a=['souffledelame','proton.me'].join('@');var l=document.createElement('a');l.href='mailto:'+a;l.textContent=a;el.appendChild(l)});
// formulaire : anti-spam (pot de miel + délai) et envoi sans rechargement
var f=document.querySelector('[data-form]');
if(f){var t0=Date.now();f.addEventListener('submit',function(ev){
  ev.preventDefault();var st=f.querySelector('.status');
  if(f.elements['_gotcha'].value||Date.now()-t0<3000){return}
  if(f.action.indexOf('VOTRE_ID')>-1){st.textContent='Formulaire non configuré : écrivez-nous par e-mail ou appelez-nous.';return}
  st.textContent='Envoi en cours…';
  fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(function(r){
    if(r.ok){f.reset();st.textContent='Merci ! Nous vous rappellerons rapidement.'}else{st.textContent='Une erreur est survenue, merci de nous écrire par e-mail.'}
  }).catch(function(){st.textContent='Une erreur est survenue, merci de nous écrire par e-mail.'})})}
})();
(function(){
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches,body=document.body;
var els=document.querySelectorAll('.rv');
if(rm||!('IntersectionObserver' in window)){els.forEach(function(x){x.classList.add('in')})}
else{var seen=new Map();els.forEach(function(el){var p=el.parentNode,i=seen.get(p)||0;seen.set(p,i+1);el.style.setProperty('--d',Math.min(i,5)*90+'ms')});
 var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});els.forEach(function(el){io.observe(el)})}
var bar=document.getElementById('ss-progress'),tk=false;
function sc(){if(tk)return;tk=true;requestAnimationFrame(function(){var h=document.documentElement.scrollHeight-innerHeight;if(bar&&h>0)bar.style.transform='scaleX('+Math.min(scrollY/h,1)+')';body.classList.toggle('ss-scrolled',scrollY>40);tk=false})}
addEventListener('scroll',sc,{passive:true});sc();
if(rm)return;
var c=document.getElementById('paillettes');if(!c)return;
var x=c.getContext('2d'),W,H,dpr=Math.min(devicePixelRatio||1,2),P=[];
var cols=[[233,190,110],[201,150,84],[255,238,205],[214,160,90]];
var sp=cols.map(function(k){var s=document.createElement('canvas');s.width=s.height=64;var g=s.getContext('2d');var r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba('+k+',1)');r.addColorStop(.35,'rgba('+k+',.45)');r.addColorStop(1,'rgba('+k+',0)');g.fillStyle=r;g.fillRect(0,0,64,64);return s});
function size(){W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}size();addEventListener('resize',size);
var N=innerWidth<700?26:48;
for(var i=0;i<N;i++){var z=[.45,.75,1][i%3];P.push({x:Math.random()*W,y:Math.random()*H,z:z,r:(Math.random()*2.2+1.4)*z*3,vy:(Math.random()*.22+.08)*z,vx:(Math.random()-.5)*.12,p:Math.random()*6.28,s:Math.random()*.02+.008,c:i%4,star:Math.random()<.1})}
var boost=0,ly=scrollY,sy=scrollY;addEventListener('scroll',function(){boost=Math.min(Math.abs(scrollY-ly),80)/80;ly=scrollY;sy=scrollY},{passive:true});
var on=true;document.addEventListener('visibilitychange',function(){var w=on;on=!document.hidden;if(on&&!w)loop()});
function loop(){if(!on)return;x.clearRect(0,0,W,H);boost*=.93;
 for(var i=0;i<P.length;i++){var q=P[i];q.p+=q.s;q.y+=q.vy+boost*1.4*q.z;q.x+=q.vx+Math.sin(q.p)*.18;if(q.x<-20)q.x=W+20;if(q.x>W+20)q.x=-20;
  var yy=(((q.y-sy*.12*q.z)%(H+40))+(H+40))%(H+40)-20,a=(.25+.75*Math.abs(Math.sin(q.p*2)))*(.55+q.z*.35)*(1+boost*.25);
  x.globalAlpha=Math.min(a,1);x.drawImage(sp[q.c],q.x-q.r,yy-q.r,q.r*2,q.r*2);
  if(q.star&&a>.7){var L=q.r*2.2;x.globalAlpha=Math.min((a-.7)*3,1)*.9;x.fillStyle='rgba(235,200,140,1)';x.fillRect(q.x-L,yy-.4,L*2,.8);x.fillRect(q.x-.4,yy-L,.8,L*2)}}
 x.globalAlpha=1;requestAnimationFrame(loop)}
loop();
})();