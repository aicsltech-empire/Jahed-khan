(function(){
var ann=document.createElement("div");ann.className="sr-only";
ann.setAttribute("aria-live","polite");ann.id="routeAnnouncer";
document.body.appendChild(ann);
addEventListener("hashchange",function(){setTimeout(function(){
 ann.textContent=document.title;},350)});
function tilt(el,x,y){el.style.setProperty("--ry",(x*10).toFixed(2)+"deg");
 el.style.setProperty("--rx",(-y*8).toFixed(2)+"deg")}
function bind(){var el=document.getElementById("founder3d");
 if(!el||el.__v40)return;el.__v40=1;
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 var raf=0;
 el.addEventListener("pointermove",function(e){if(raf)return;
  raf=requestAnimationFrame(function(){raf=0;var r=el.getBoundingClientRect();
   tilt(el,(e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5)})},{passive:true});
 el.addEventListener("pointerleave",function(){tilt(el,0,0)},{passive:true});
 var kx=0,ky=0;
 el.addEventListener("keydown",function(e){
  if(e.key==="ArrowLeft")kx=Math.max(-.5,kx-.1);
  else if(e.key==="ArrowRight")kx=Math.min(.5,kx+.1);
  else if(e.key==="ArrowUp")ky=Math.max(-.5,ky-.1);
  else if(e.key==="ArrowDown")ky=Math.min(.5,ky+.1);
  else return;e.preventDefault();tilt(el,kx,ky)});}
new MutationObserver(function(){bind()}).observe(document.getElementById("app"),{childList:true});
bind();window.AICSL_V40={founder3d:true}})();

/* ---- V51 backend connection (Jahed authorized 2026-12-06; deployment excluded) ----
   Live Worker: inquiry POST /api/v1/inquiries (Turnstile + honeypot + rate limit).
   Track/support endpoints are NOT live on the Worker yet (404 verified
   2026-12-06) so those stay honestly simulated/local. CORS on the Worker
   allows only https://aicsltech-empire.github.io, so a submission from the
   staged preview origin will be blocked by the browser; the form then falls
   back to the honest NOT SENT simulated flow with mailto. On the deployed
   origin the same code submits for real. */
(function(){
"use strict";
var ENDPOINT="https://aicsl-api.www-aicsltech-empire.workers.dev";
var SITE_KEY="0x4AAAAAAGbptHQPcUJTeHYN"; /* public by design (public/config) */
var token="";
var ALLOWED=(location.hostname==="aicsltech-empire.github.io");
window.AICSL_BACKEND={endpoint:ENDPOINT,connected:true,
  trackLive:false,supportLive:false};
try{
  if(window.AICSL_CONFIG&&AICSL_CONFIG.enquiry){
    AICSL_CONFIG.enquiry.mode="live-worker";
    AICSL_CONFIG.enquiry.endpoint=ENDPOINT;
    AICSL_CONFIG.enquiry.dependency="Connected to live Worker; CORS allows deployed origin only; track/support endpoints not live yet.";
  }
}catch(e){}
function mapService(name){
  var n=(name||"").toLowerCase();
  if(/shop|store|commerce|grocery|retail|pos|marketplace/.test(n))return "Shop & small business website";
  if(/company|portfolio|brand|landing|cms|website redesign|business website/.test(n))return "Company & portfolio website";
  if(/app|mobile|android|ios|pwa/.test(n))return "App development";
  if(/database|data warehouse|etl|pipeline/.test(n))return "Database development";
  if(/ai |ai-|chatbot|machine learning|generative|computer vision|voice ai|recommendation|predictive|agent/.test(n))return "AI services & chatbots";
  if(/monitor|uptime|observability/.test(n))return "System monitoring & uptime watch";
  if(/security|hacking|penetration|cyber/.test(n))return "Ethical hacking & security testing";
  if(/robot|drone|automation hardware/.test(n))return "Robotics consulting & prototypes";
  if(/iot|control system|embedded|sensor/.test(n))return "Control systems & IoT (assessment first)";
  if(/enterprise|erp|government|banking|health|hospital/.test(n))return "Large enterprise system (assessment first)";
  if(/custom ai model|foundation model|llm/.test(n))return "Custom AI model (assessment first)";
  if(/domain|hosting|business setup/.test(n))return "Free domain, hosting & business setup";
  return "Website development (custom)";
}
window.AICSL_BACKEND.mapService=mapService;
function loadTurnstile(form){
  if(form.dataset.ts51)return; form.dataset.ts51="1";
  var box=document.createElement("div");box.id="cots51";
  box.setAttribute("role","group");box.setAttribute("aria-label","Spam check");
  var out=document.getElementById("coout");
  form.insertBefore(box,out||null);
  var note=document.createElement("p");note.className="muted";note.id="cobackend51";
  note.textContent=ALLOWED?"Backend connected: enquiries submit to the live AICSL API (spam check applies). Track/support remain on-device until those endpoints go live.":"Backend connected in code: live submission activates on the deployed site origin (API CORS + spam check). In this preview, submitting saves an honest NOT SENT copy with email option. Track/support remain on-device until those endpoints go live.";
  form.insertBefore(note,box);
  function render(){
    if(window.turnstile&&!box.dataset.done){box.dataset.done="1";
      try{turnstile.render(box,{sitekey:SITE_KEY,
        callback:function(t){token=t;},
        "expired-callback":function(){token="";},
        "error-callback":function(){token="";}});}catch(e){}
    }
  }
  if(!ALLOWED)return;
  if(window.turnstile)render();
  else{var s=document.createElement("script");
    s.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async=true;s.onload=render;s.onerror=function(){};
    document.head.appendChild(s);}
}
var io=("IntersectionObserver" in window)?new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle("playing",e.isIntersecting);});},{threshold:0.15}):null;
function scan51(){
  var f=document.getElementById("coform");if(f)loadTurnstile(f);
  document.querySelectorAll(".ds-anim:not(.io51)").forEach(function(a){a.classList.add("io51");if(io)io.observe(a);else a.classList.add("playing");});
}
var scanQueued=false;
var mo=new MutationObserver(function(){
  if(scanQueued)return;scanQueued=true;
  requestAnimationFrame(function(){scanQueued=false;scan51();});
});
function start(){mo.observe(document.body,{childList:true,subtree:true});scan51();}
if(document.body)start();else document.addEventListener("DOMContentLoaded",start);
document.addEventListener("submit",function(ev){
  var form=ev.target;
  if(!form||form.id!=="coform")return;
  var g=function(id){var e=document.getElementById(id);return e?e.value.trim():"";};
  var nm=g("coname"),em=g("coemail"),sv=g("cosvc"),ms=g("comsg");
  var cs=document.getElementById("coconsent");
  if(!nm||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)||!sv||ms.length<10||!(cs&&cs.checked))return; /* original handler shows validation error */
  ev.preventDefault();ev.stopPropagation();
  if(!ALLOWED){
    if(typeof window.coSubmit21==="function")window.coSubmit21({preventDefault:function(){}});
    var bx=document.getElementById("coout");
    if(bx){var w=document.createElement("div");w.className="err";w.id="cobackenderr51";w.setAttribute("role","alert");
      w.textContent="Preview origin: live backend submission activates on the deployed site. Nothing was received by the server yet — use the email option below.";
      bx.insertBefore(w,bx.firstChild);}
    return;
  }
  var out=document.getElementById("coout");
  if(out)out.innerHTML='<div class="ok" id="cosending51"><b>Sending to AICSL backend…</b></div>';
  var budget=g("cobudget"),timeline=g("cotime");
  var payload={customer_name:nm,customer_email:em,
    service_category:mapService(sv),
    project_description:("Service requested: "+sv+". "+ms).slice(0,5000),
    estimated_budget:budget||undefined,
    preferred_timeline:timeline||undefined,
    privacy_consent:true,
    turnstile_token:token||undefined};
  if(/^https?:$/.test(location.protocol))payload.source_url=location.href.slice(0,500);
  var idem="v51-"+Date.now()+"-"+Math.random().toString(36).slice(2,12);
  var ctrl=("AbortController" in window)?new AbortController():null;
  var timer=ctrl?setTimeout(function(){ctrl.abort();},8000):null;
  fetch(ENDPOINT+"/api/v1/inquiries",{method:"POST",
    headers:{"Content-Type":"application/json","Idempotency-Key":idem},
    body:JSON.stringify(payload),signal:ctrl?ctrl.signal:undefined})
  .then(function(r){return r.json().catch(function(){return{};}).then(function(d){return{status:r.status,data:d};});})
  .then(function(res){
    if(timer)clearTimeout(timer);
    if((res.status===201||res.status===200)&&res.data.reference_number){
      if(out)out.innerHTML='<div class="refbox" id="refout51"><b>Enquiry received by the AICSL backend.</b>'+
        '<p>Your reference number: <b id="refnum51">'+res.data.reference_number+'</b></p>'+
        '<p class="muted">Status: Received (NEW). An enquiry is not a contract; the owner reviews before any acceptance, quotation or deadline.</p></div>';
      return;
    }
    throw new Error((res.data.error&&res.data.error.message)||("HTTP "+res.status));
  })
  .catch(function(err){
    if(timer)clearTimeout(timer);
    /* Honest fallback: run the original simulated NOT SENT flow, labelled. */
    if(typeof window.coSubmit21==="function"){
      window.coSubmit21({preventDefault:function(){}});
    }
    var box=document.getElementById("coout");
    if(box){
      var warn=document.createElement("div");warn.className="err";warn.id="cobackenderr51";
      warn.setAttribute("role","alert");
      warn.textContent="Backend submission did not complete ("+(err&&err.message?err.message:"network error")+"). Nothing was received by the server — use the email option below or retry on the deployed site.";
      box.insertBefore(warn,box.firstChild);
    }
  });
},true);
})();
