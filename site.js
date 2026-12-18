(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var main=$("main");if(!main)return;
// reading progress
var bar=document.createElement("div");bar.id="progress";document.body.appendChild(bar);
var top=document.createElement("button");top.id="toTop";top.type="button";top.setAttribute("aria-label","Back to top");top.textContent="\u2191";document.body.appendChild(top);
top.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"})});
function onScroll(){var h=document.documentElement.scrollHeight-innerHeight;bar.style.width=(h>0?scrollY/h*100:0)+"%";top.classList.toggle("show",scrollY>400)}
addEventListener("scroll",onScroll,{passive:true});onScroll();
// reveal on scroll
var io="IntersectionObserver" in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12}):null;
$$("main > *:not(.eyebrow)").forEach(function(el,i){el.classList.add("reveal");el.style.transitionDelay=Math.min(i*40,300)+"ms";io?io.observe(el):el.classList.add("in")});
// table of contents from h2
var hs=$$("main h2");
if(hs.length>2){var toc=document.createElement("nav");toc.className="toc";toc.setAttribute("aria-label","On this page");
 hs.forEach(function(h,i){h.id=h.id||"s"+(i+1);var a=document.createElement("a");a.href="#"+h.id;a.textContent=h.textContent.replace(/^\d+\.\s*/,"");toc.appendChild(a)});
 var h1=$("main h1");h1.parentNode.insertBefore(toc,h1.nextSibling);
 var links=$$("a",toc),so="IntersectionObserver" in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(l){l.classList.toggle("active",l.getAttribute("href")==="#"+e.target.id)})}})},{rootMargin:"-30% 0px -60% 0px"}):null;
 if(so)hs.forEach(function(h){so.observe(h)});}
// toast + copy email
function toast(t){var d=document.createElement("div");d.className="toast";d.setAttribute("role","status");d.textContent=t;document.body.appendChild(d);requestAnimationFrame(function(){d.classList.add("show")});setTimeout(function(){d.classList.remove("show");setTimeout(function(){d.remove()},300)},2200)}
$$('a[href^="mailto:"]').forEach(function(a){if(a.closest(".form"))return;var b=document.createElement("button");b.type="button";b.className="btn ghost";b.style.marginLeft="10px";b.textContent="Copy";b.addEventListener("click",function(){var m=a.getAttribute("href").slice(7).split("?")[0];(navigator.clipboard?navigator.clipboard.writeText(m):Promise.reject()).then(function(){toast("Email copied")},function(){toast(m)})});a.parentNode.insertBefore(b,a.nextSibling)});
// contact form -> opens user's mail app (no data is sent to any server by this site)
var f=$("#contactForm");
if(f){var msg=$("#msg",f),cnt=$("#cnt",f),err=$(".err",f);
 msg.addEventListener("input",function(){cnt.textContent=msg.value.length+" / 1000"});
 f.addEventListener("submit",function(e){e.preventDefault();err.textContent="";
  if($(".hp",f).value)return; // bot trap
  var clean=function(s){return String(s).replace(/[\u0000-\u001f\u007f<>]/g," ").trim()};
  var n=clean($("#nm",f).value),t=clean($("#tp",f).value),m=clean(msg.value);
  if(n.length<2){err.textContent="Please enter your name.";return}
  if(m.length<10){err.textContent="Please write at least 10 characters.";return}
  if(/password|otp|verification code/i.test(m)){err.textContent="Please do not share passwords or verification codes.";return}
  var url="mailto:"+f.dataset.to+"?subject="+encodeURIComponent("["+t+"] "+n)+"&body="+encodeURIComponent(m+"\n\n\u2014 "+n);
  location.href=url;toast("Opening your mail app\u2026")})}
})();
