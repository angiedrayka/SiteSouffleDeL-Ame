(function(){
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var body=document.body;

// 1. Apparition progressive (hors éléments pilotés par les animations d'origine)
if(!rm&&'IntersectionObserver' in window){
  var sel='.decorative,.section h2,.section h3,.section h4,.paragraph,.specialist-item,.review-card,.chips li,.faq details,.price-wrapper,.seo-head,.about-local,.seo-footer,.footer-contact h4,.footer-links-wrapper,.rich-text';
  var seen=new Map(),els=[];
  document.querySelectorAll(sel).forEach(function(el){
    if(el.hasAttribute('data-w-id')||el.closest('[data-w-id],.page-overlay,.side-bar-wrapper,.navigation,.hero-heading-wrapper,.w-dyn-hide'))return;
    if(el.parentElement&&el.parentElement.closest('.ss-rv'))return;
    var p=el.parentNode,i=seen.get(p)||0;seen.set(p,i+1);
    el.style.setProperty('--d',Math.min(i,6)*90+'ms');
    el.classList.add('ss-rv');els.push(el);
  });
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('ss-in');io.unobserve(x.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(el){io.observe(el)});
}

// 2. Barre de progression + état de la navigation
var bar=document.getElementById('ss-progress'),ticking=false;
function onScroll(){
  if(ticking)return;ticking=true;
  requestAnimationFrame(function(){
    var h=document.documentElement.scrollHeight-innerHeight,y=scrollY;
    if(bar&&h>0)bar.style.transform='scaleX('+Math.min(y/h,1)+')';
    body.classList.toggle('ss-scrolled',y>40);ticking=false;
  });
}
addEventListener('scroll',onScroll,{passive:true});onScroll();

// 3. Paillettes dorées : trois profondeurs, scintillement, étoiles rares
if(rm)return;
var c=document.getElementById('paillettes');if(!c)return;
var x=c.getContext('2d'),W,H,dpr=Math.min(devicePixelRatio||1,2),P=[];
var cols=[[222,196,150],[187,161,142],[255,246,226],[205,178,138]];
var sprites=cols.map(function(k){var s=document.createElement('canvas');s.width=s.height=64;var g=s.getContext('2d');
  var r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba('+k+',1)');r.addColorStop(.35,'rgba('+k+',.45)');r.addColorStop(1,'rgba('+k+',0)');g.fillStyle=r;g.fillRect(0,0,64,64);return s});
function size(){W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
size();addEventListener('resize',size);
var N=innerWidth<700?26:48;
for(var i=0;i<N;i++){var z=[.45,.75,1][i%3];
  P.push({x:Math.random()*W,y:Math.random()*H,z:z,r:(Math.random()*2.2+1.4)*z*3,vy:(Math.random()*.22+.08)*z,vx:(Math.random()-.5)*.12,p:Math.random()*6.28,s:Math.random()*.02+.008,c:i%4,star:Math.random()<.1});}
var boost=0,ly=scrollY,sy=scrollY;
addEventListener('scroll',function(){boost=Math.min(Math.abs(scrollY-ly),80)/80;ly=scrollY;sy=scrollY},{passive:true});
var on=true;document.addEventListener('visibilitychange',function(){var w=on;on=!document.hidden;if(on&&!w)loop()});
function loop(){if(!on)return;x.clearRect(0,0,W,H);boost*=.93;
 for(var i=0;i<P.length;i++){var q=P[i];q.p+=q.s;q.y+=q.vy+boost*1.4*q.z;q.x+=q.vx+Math.sin(q.p)*.18;
  if(q.x<-20)q.x=W+20;if(q.x>W+20)q.x=-20;
  var yy=(((q.y-sy*.12*q.z)%(H+40))+(H+40))%(H+40)-20;
  var a=(.25+.75*Math.abs(Math.sin(q.p*2)))*(.55+q.z*.35)*(1+boost*.25);
  x.globalAlpha=Math.min(a,1);
  x.drawImage(sprites[q.c],q.x-q.r,yy-q.r,q.r*2,q.r*2);
  if(q.star&&a>.7){var L=q.r*2.2;x.globalAlpha=Math.min((a-.7)*3,1)*.9;x.fillStyle='rgba(235,212,170,1)';x.fillRect(q.x-L,yy-.4,L*2,.8);x.fillRect(q.x-.4,yy-L,.8,L*2)}
 }
 x.globalAlpha=1;requestAnimationFrame(loop)}
loop();
})();