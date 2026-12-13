/* AICSL V271: deferred-layer cache-bust v271 so v36-defer-13 service-specific workflow config propagates. */
window.AICSL_CONFIG=window.AICSL_CONFIG||{enquiry:{mode:"live-worker",endpoint:"https://aicsl-api.www-aicsltech-empire.workers.dev"}};(function(){var queue=["v36-defer-0", "v36-defer-1", "v36-defer-2", "v36-defer-3", "v36-defer-4", "v36-defer-6", "v36-defer-7", "v36-defer-8", "v36-defer-9", "v36-defer-10", "v36-defer-11", "v36-defer-12", "v36-defer-13"],loaded={},loading=false;
function loadOne(id,cb){if(loaded[id]){cb&&cb();return}loaded[id]=1;
 var qi=queue.indexOf(id);if(qi>-1)queue.splice(qi,1);
 if(id==="layer-4"&&!document.getElementById("dsCss")){var lk=document.createElement("link");
  lk.id="dsCss";lk.rel="stylesheet";lk.href="css/demosite.css?v=271";document.head.appendChild(lk)}
 var sc=document.createElement("script");sc.src="js/"+id+".js?v=271";
 sc.onload=function(){cb&&cb()};sc.onerror=function(){cb&&cb()};
 document.body.appendChild(sc)}
var done=false;function loadAll(){if(loading||done)return;loading=true;
 /* demo engine first on demand so #demosite routes render without waiting
    for the whole idle queue */
 loadOne("layer-4",function(){
  (function next(){if(!queue.length){loading=false;done=true;
   /* V47: layers loaded after a route render may have re-rendered the
      page; re-dispatch so route hooks (demo entry button) re-inject */
   if(location.hash.length>1)
    dispatchEvent(new HashChangeEvent("hashchange"));return}
   loadOne(queue.shift(),next)})()})}
window.__v36loadAll=loadAll;window.__v39loadAll=loadAll;window.__v42loadAll=loadAll;window.__v43loadAll=loadAll;window.__v44loadAll=loadAll;window.__v45loadAll=loadAll;window.__v46loadAll=loadAll;window.__v47loadAll=loadAll;window.__v48loadAll=loadAll;window.__v50loadAll=loadAll;
function step(){if(queue.length)loadOne(queue.shift(),function(){
 ("requestIdleCallback"in window?requestIdleCallback(step,{timeout:800}):setTimeout(step,150))})}
addEventListener("hashchange",function(){location.hash.length>1&&loadAll()});
addEventListener("pointerdown",function(){loadAll()},{once:true,capture:true,passive:true});
addEventListener("keydown",function(){loadAll()},{once:true,capture:true});
var lang="en";try{lang=localStorage.getItem("aicsl-lang")||"en"}catch(e){}
if(location.hash.length>1||lang!=="en")loadAll();else{
 /* V47: non-critical feature layers load on demand only — first
    scroll, pointer, key or route change (same pattern as the demo
    engine). Hero + royal + catalogue render first; nothing removed. */
 addEventListener("scroll",function(){loadAll()},{once:true,passive:true})}
function watchImgs(){var imgs=document.querySelectorAll("img[data-src]");
 if(!("IntersectionObserver"in window)){imgs.forEach(function(i){i.src=i.dataset.src;i.removeAttribute("data-src")});return}
 var io=new IntersectionObserver(function(en){en.forEach(function(e){
  if(e.isIntersecting){var i=e.target;i.src=i.dataset.src;i.removeAttribute("data-src");io.unobserve(i)}})},
  {rootMargin:"400px"});
 imgs.forEach(function(i){io.observe(i)})}
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",watchImgs):watchImgs();
new MutationObserver(function(ms){for(var i=0;i<ms.length;i++)
 for(var an=ms[i].addedNodes,j=0;j<an.length;j++)
  if(an[j].nodeType===1&&(an[j].matches&&an[j].matches("img[data-src]")||
   an[j].querySelector&&an[j].querySelector("img[data-src]"))){watchImgs();return}})
 .observe(document.documentElement,{childList:true,subtree:true})})();
