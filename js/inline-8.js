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
  trackLive:true,supportLive:true};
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
  note.textContent=ALLOWED?"Backend connected: enquiries submit to the live AICSL API (spam check applies). Track/support submit to the live backend.":"Backend connected in code: live submission activates on the deployed site origin (API CORS + spam check). In this preview, submitting saves an honest NOT SENT copy with email option. Track/support submit to the live backend.";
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
  var timer=ctrl?setTimeout(function(){ctrl.abort();},30000):null;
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
      warn.textContent="Backend submission did not complete ("+(err&&err.message?err.message:"network error")+"). It may already have been received by the server — please email www.aicsltech.empire@gmail.com to confirm before submitting again, or use the email option below.";
      box.insertBefore(warn,box.firstChild);
    }
  });
},true);
})();

/* ---- V56 track/support live wiring (Jahed authorised 2026-12-07) ----
   POST /api/v1/track {reference_number,email}
   POST /api/v1/support-tickets {customer_name,contact_email,category,priority,
     message,privacy_consent,turnstile_token,inWebsite:""} + Idempotency-Key.
   Honest fallback if backend not yet deployed / unreachable. */
(function(){
"use strict";
var ENDPOINT="https://aicsl-api.www-aicsltech-empire.workers.dev";
var SITE_KEY="0x4AAAAAAGbptHQPcUJTeHYN";
var ALLOWED=(location.hostname==="aicsltech-empire.github.io");
var tkToken="";var tkWidget=null;var tkBusy=false;var tkIdem="";var tkIdemSig="";
if(window.AICSL_BACKEND){AICSL_BACKEND.trackLive=true;AICSL_BACKEND.supportLive=true;}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function inject(){
  /* V119: Support & FAQ page must carry the real ticket form (was only on workflow page). */
  if(location.hash.indexOf("page=support")>=0&&!document.getElementById("tksubj")&&!document.getElementById("aicsl-support-ticket")){
    var app=document.getElementById("app")||document.querySelector("main");
    if(app){var sec=document.createElement("section");sec.className="wfcard";sec.id="aicsl-support-ticket";
      sec.innerHTML='<h2>Support Ticket</h2><p class="muted">Create a ticket and it goes to the live AICSL backend. Support is available 24/7; response within 24 hours.</p>'+
      '<label for="tksubj">Subject</label><input id="tksubj">'+
      '<label for="tkprio">Priority</label><select id="tkprio"><option>Normal</option><option>High</option><option>Low</option></select>'+
      '<label for="tkmsg">Message</label><textarea id="tkmsg" rows="4"></textarea>'+
      '<p><button class="btn primary" onclick="ticket34()">Create ticket</button></p><div id="tkout"></div>';
      app.appendChild(sec);}
  }
  var tr=document.getElementById("trackref");
  if(tr&&!document.getElementById("trackemail")){
    var d=document.createElement("div");
    d.innerHTML='<label for="trackemail">Email used on the enquiry</label>'+
      '<input id="trackemail" type="email" autocomplete="email" placeholder="you@example.com">'+
      '<p class="muted">Live tracking checks the AICSL backend (reference + email).</p>';
    tr.parentNode.insertBefore(d,tr.nextSibling);
  }
  var sj=document.getElementById("tksubj");
  if(sj&&!document.getElementById("tkname")){
    var d2=document.createElement("div");
    d2.innerHTML='<label for="tkname">Your name</label><input id="tkname" autocomplete="name">'+
      '<label for="tkemail">Contact email</label><input id="tkemail" type="email" autocomplete="email">'+
      '<input id="tkinWebsite" name="inWebsite" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">'+
      '<label><input id="tkconsent" type="checkbox"> I agree to the privacy policy</label>'+
      '<div id="tkts" role="group" aria-label="Spam check"></div>'+
      '<p class="muted">Verify you are human using the spam check below. Tickets submit to the live AICSL backend.</p>';
    sj.parentNode.insertBefore(d2,sj);
    if(ALLOWED){
      var render=function(){var box=document.getElementById("tkts");
        if(window.turnstile&&box&&!box.dataset.done){box.dataset.done="1";
          try{tkWidget=turnstile.render(box,{sitekey:SITE_KEY,
            callback:function(t){tkToken=t;},
            "expired-callback":function(){tkToken="";},
            "error-callback":function(){tkToken="";}});}catch(e){}}};
      if(window.turnstile)render();
      else{var s=document.createElement("script");
        s.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        s.async=true;s.onload=render;document.head.appendChild(s);}
    }
  }
}
var queued=false;
new MutationObserver(function(){if(queued)return;queued=true;
  requestAnimationFrame(function(){queued=false;inject();});})
  .observe(document.body,{childList:true,subtree:true});
inject();
function post(path,payload,idem,timeoutMs){
  var ctrl=("AbortController" in window)?new AbortController():null;
  var timer=ctrl?setTimeout(function(){ctrl.abort();},timeoutMs||15000):null;
  var headers={"Content-Type":"application/json"};
  if(idem)headers["Idempotency-Key"]=idem;
  return fetch(ENDPOINT+path,{method:"POST",headers:headers,
    body:JSON.stringify(payload),signal:ctrl?ctrl.signal:undefined})
  .then(function(r){return r.json().catch(function(){return{};})
    .then(function(d){return{status:r.status,data:d};});})
  .then(function(res){if(timer)clearTimeout(timer);return res;},
        function(err){if(timer)clearTimeout(timer);throw err;});
}
function doTrack(){
  var ref=(document.getElementById("trackref").value||"").trim().toUpperCase();
  var em=(document.getElementById("trackemail")||{}).value||"";
  em=em.trim();
  var out=document.getElementById("trackout");
  if(!ref){out.innerHTML='<p class="err">Enter a reference number first.</p>';return;}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){
    out.innerHTML='<p class="err">Enter the email used on the enquiry to track it live.</p>';return;}
  if(!ALLOWED){
    out.innerHTML='<p class="err" role="alert">Live tracking activates on the deployed site origin. Nothing was checked with the server from this preview.</p>';
    return;}
  out.innerHTML='<p class="muted">Checking AICSL backend…</p>';
  post("/api/v1/track",{reference_number:ref,email:em},null,15000).then(function(res){
    if(res.status===200&&res.data.status){
      out.innerHTML='<div class="refbox"><b>'+esc(res.data.reference_number||ref)+'</b>'+
        '<p>Status: <b>'+esc(res.data.status)+'</b></p>'+
        '<p class="muted">Live status from the AICSL backend. An enquiry is not a contract; the owner reviews before any acceptance.</p></div>';
      return;}
    out.innerHTML='<p class="err" role="alert">No matching request found for that reference and email — or the tracking service is not available yet. Check both and retry, or email www.aicsltech.empire@gmail.com.</p>';
  }).catch(function(){
    out.innerHTML='<p class="err" role="alert">Tracking service unreachable right now. Nothing was checked — retry later or email www.aicsltech.empire@gmail.com.</p>';
  });
}
function doTicket(orig,btn){
  var g=function(id){var e=document.getElementById(id);return e?e.value.trim():"";};
  var sj=g("tksubj"),ms=g("tkmsg"),pr=g("tkprio")||"Normal";
  var nm=g("tkname"),em=g("tkemail");
  var cs=document.getElementById("tkconsent");
  var out=document.getElementById("tkout");
  if(sj.length<3||ms.length<5){
    out.innerHTML='<p class="err">Add a subject (3+ characters) and message (5+ characters).</p>';return;}
  if(nm.length<2||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)||!(cs&&cs.checked)){
    out.innerHTML='<p class="err">Add your name, a valid contact email, and tick privacy consent.</p>';return;}
  if(!ALLOWED){
    if(orig)orig();
    var o2=document.getElementById("tkout");
    if(o2)o2.innerHTML='<p class="err" role="alert">Preview origin: live ticket submission activates on the deployed site. Nothing was received by the server.</p>'+o2.innerHTML;
    return;}
  if(tkBusy)return;
  var tok=tkToken;
  if(!tok&&window.turnstile&&tkWidget!==null){
    try{tok=turnstile.getResponse(tkWidget)||"";}catch(e){tok="";}}
  if(!tok){
    out.innerHTML='<p class="err" role="alert">Please complete the "Verify you are human" spam check first, then press Create ticket again. Your ticket has not been sent yet.</p>';
    return;}
  var sig=[nm,em,pr,sj,ms].join("\n");
  if(sig!==tkIdemSig){tkIdemSig=sig;
    tkIdem="v57-tkt-"+Date.now()+"-"+Math.random().toString(36).slice(2,12);}
  tkBusy=true;if(btn)btn.disabled=true;
  out.innerHTML='<p class="muted">Sending ticket to AICSL backend…</p>';
  var done=function(){tkBusy=false;if(btn)btn.disabled=false;tkToken="";
    if(window.turnstile&&tkWidget!==null){try{turnstile.reset(tkWidget);}catch(e){}}};
  post("/api/v1/support-tickets",{
    customer_name:nm,contact_email:em,category:"Technical",priority:pr,
    message:(sj+" — "+ms).slice(0,5000),privacy_consent:true,
    turnstile_token:tok,inWebsite:g("tkinWebsite")},tkIdem,30000)
  .then(function(res){
    done();
    if((res.status===201||res.status===200)&&res.data.reference_number){
      tkIdem="";tkIdemSig="";
      out.innerHTML='<div class="refbox"><b>Support ticket received by the AICSL backend.</b>'+
        '<p>Your ticket reference: <b>'+esc(res.data.reference_number)+'</b></p>'+
        '<p class="muted">Status: '+esc(res.data.status||"OPEN")+'. Support is available 24/7; response within 24 hours.</p></div>';
      return;}
    out.innerHTML='<p class="err" role="alert">The server did not accept the ticket ('+
      esc((res.data.error&&res.data.error.message)||("HTTP "+res.status))+
      '). Nothing was saved. Please complete the spam check again and retry — your form entries are kept. Or email www.aicsltech.empire@gmail.com.</p>';
  }).catch(function(err){
    done();
    out.innerHTML='<p class="err" role="alert">Backend ticket submission did not complete ('+
      esc(err&&err.message?err.message:"network error")+
      '). It may already have been received by the server. Please complete the spam check again and press Create ticket to retry safely (the same submission key prevents a duplicate), or email www.aicsltech.empire@gmail.com to confirm.</p>';
  });
}
document.addEventListener("click",function(ev){
  var b=ev.target.closest?ev.target.closest("button"):null;
  if(!b)return;
  var oc=b.getAttribute("onclick")||"";
  if(oc.indexOf("track34()")>=0){ev.preventDefault();ev.stopPropagation();inject();doTrack();}
  else if(oc.indexOf("ticket34()")>=0){ev.preventDefault();ev.stopPropagation();inject();
    doTicket(typeof window.ticket34==="function"?window.ticket34:null,b);}
},true);
})();
