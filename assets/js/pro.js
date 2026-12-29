(function(){
var root=document.querySelector("[data-actus]");
if(root){
  var track=root.querySelector(".actus-track"),dots=root.querySelector(".actus-dots"),prev=root.querySelector(".actus-prev"),next=root.querySelector(".actus-next");
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var safeUrl=function(u){u=(u||"").trim();return /^(https?:\/\/|mailto:|tel:|[A-Za-z0-9_\-\.\/#?=&%]+$)/.test(u)?u:""};
  var norm=function(p){return (p||"").replace(/^\/+/,"")};
  var el=function(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  var idx=function(){return Math.round(track.scrollLeft/(track.clientWidth||1))};
  var mark=function(){var k=idx();Array.prototype.forEach.call(dots.children,function(d,i){d.classList.toggle("is-on",i===k);d.setAttribute("aria-current",i===k?"true":"false")})};
  var go=function(i){var n=track.children.length;if(!n)return;i=(i+n)%n;track.scrollTo({left:i*track.clientWidth,behavior:reduce?"auto":"smooth"})};
  var build=function(){var n=track.children.length;dots.textContent="";root.classList.toggle("actus-single",n<2);
    for(var i=0;i<n;i++){(function(i){var d=el("button","actus-dot");d.type="button";d.setAttribute("aria-label","Actualité "+(i+1));d.addEventListener("click",function(){go(i)});dots.appendChild(d)})(i)}
    mark()};
  var render=function(list){track.textContent="";
    list.forEach(function(a,i){
      var li=el("li","actus-slide");li.setAttribute("aria-label",(i+1)+" sur "+list.length);
      if(a.image){var f=el("figure","actus-fig"),im=document.createElement("img");im.src=norm(a.image);im.alt=a.alt||a.titre||"";im.loading=i?"lazy":"eager";im.decoding="async";f.appendChild(im);li.appendChild(f)}
      var b=el("div","actus-body");
      if(a.date){var d=new Date(a.date);if(!isNaN(d))b.appendChild(el("p","actus-date",d.toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"})))}
      b.appendChild(el("h3",null,a.titre||""));
      if(a.texte)b.appendChild(el("p",null,a.texte));
      var u=safeUrl(a.lien);if(u){var l=el("a","actus-link",a.lien_texte||"En savoir plus");l.href=u;if(/^https?:/.test(u)){l.target="_blank";l.rel="noopener noreferrer"}b.appendChild(l)}
      li.appendChild(b);track.appendChild(li)});
    track.scrollLeft=0;build()};
  prev.addEventListener("click",function(){go(idx()-1)});next.addEventListener("click",function(){go(idx()+1)});
  var tk=false;track.addEventListener("scroll",function(){if(tk)return;tk=true;requestAnimationFrame(function(){mark();tk=false})},{passive:true});
  root.addEventListener("keydown",function(e){if(e.key==="ArrowLeft"){go(idx()-1)}else if(e.key==="ArrowRight"){go(idx()+1)}});
  addEventListener("resize",function(){track.scrollLeft=idx()*track.clientWidth});
  build();
  fetch(root.getAttribute("data-src")+"?v="+Date.now()).then(function(r){return r.ok?r.json():Promise.reject()})
    .then(function(d){if(d&&Array.isArray(d.actualites)&&d.actualites.length){var l=d.actualites.map(function(a,i){return{a:a,i:i}}).sort(function(x,y){var dx=Date.parse(x.a.date)||0,dy=Date.parse(y.a.date)||0;return dy-dx||x.i-y.i}).map(function(o){return o.a}).slice(0,5);render(l)}}).catch(function(){});
}
var cats=document.querySelectorAll(".px-cat"),slides=document.querySelectorAll(".px-slide"),pcap=document.querySelector(".px-cap");
if(cats.length&&slides.length&&"IntersectionObserver" in window){
  var setP=function(i){slides.forEach(function(s,k){s.classList.toggle("is-on",k===i)});if(pcap)pcap.textContent=cats[i].getAttribute("data-cap")||""};
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting)setP(+x.target.getAttribute("data-i"))})},{rootMargin:"-38% 0px -52% 0px"});
  cats.forEach(function(c){io.observe(c)});
}
})();
