
(function(){var orig=new WeakMap(),dicts={},dirty=false,loading={};
function lang(){return localStorage.getItem("aicsl34_lang")||"en"}
function ensure(l,cb){if(dicts[l]){cb();return}
 var el=document.getElementById("v38-prose-"+l);
 if(el){try{dicts[l]=JSON.parse(el.textContent)}catch(e){dicts[l]={}}cb();return}
 if(loading[l])return;loading[l]=1;
 var sc=document.createElement("script");sc.src="js/prose-"+l+".js";
 sc.onload=function(){dicts[l]=window["__v38prose_"+l]||{};cb()};
 sc.onerror=function(){dicts[l]={};cb()};document.body.appendChild(sc)}
function apply(){var l=lang();
 if(l==="en"){if(!dirty)return;
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
  while(n=w.nextNode()){if(orig.has(n)&&n.nodeValue!==orig.get(n))n.nodeValue=orig.get(n)}
  dirty=false;return}
 ensure(l,function(){if(lang()!==l)return;var D=dicts[l]||{};
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
  while(n=w.nextNode()){var p=n.parentElement;
   if(!p||/SCRIPT|STYLE|TEXTAREA/.test(p.tagName))continue;
   if(!orig.has(n))orig.set(n,n.nodeValue);
   var src=orig.get(n),t=src.trim(),out=null;
   if(D[t])out=src.replace(t,D[t]);
   else if(t.indexOf("Demo idea: ")===0&&D[t.slice(11)])
     out=src.replace(t.slice(11),D[t.slice(11)]);
   if(out!==null&&n.nodeValue!==out)n.nodeValue=out}
  dirty=true})}
var t=null;function sched(){if(lang()==="en"&&!dirty)return;
 clearTimeout(t);t=setTimeout(apply,140)}
new MutationObserver(sched).observe(document.documentElement,{childList:true,subtree:true});
addEventListener("hashchange",sched);
var _set=window.setLang34;window.setLang34=function(l){
 if(_set)_set(l);else localStorage.setItem("aicsl34_lang",l);apply()};
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",apply):apply();
window.__v38prose={apply:apply}})();
