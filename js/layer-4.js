/* V45 per-service full demo SITE engine — 125 tech + 96 industry (24 categories).
   Each service opens a complete standalone-feeling demo site (own header/nav,
   hero, pages, footer, back-to-AICSL) with fully working sample flows.
   Honest Sample/Demo labelling throughout. Zero cost, staged only. */
(function(){
"use strict";
var PHASE=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17];
function E(x){return String(x==null?"":x).replace(/[&<>"']/g,function(c){
 return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}

var INDCATS=[
 {name:"HealthTech & Life Sciences",short:"HealthTech",audience:"clinics, hospitals, pharmacies and health programmes",
  features:["Appointment scheduling","Patient records (example)","Queue and visit tracking","Reminder notifications"],
  deliverables:["Working service workflow","Role-based access plan","Data privacy checklist","Training guide"]},
 {name:"FinTech & Digital Banking",short:"Digital Banking",audience:"banks, microfinance, payment and finance teams",
  features:["Sample account overview","Transfer flow (no real money)","Loan calculator","Fraud alerts (example)"],
  deliverables:["Working service workflow","Security checklist","Audit trail design","Training guide"]},
 {name:"EdTech & Future of Work",short:"EdTech",audience:"schools, training centres and online educators",
  features:["Course catalogue","Lesson progress tracking","Quiz and assessment","Certificates (example)"],
  deliverables:["Working service workflow","Teacher dashboard plan","Learner progress reports","Training guide"]},
 {name:"GovTech & Public Services",short:"GovTech",audience:"public offices, municipalities and citizen services",
  features:["Citizen service catalogue","Application with reference","Status tracking","Notice board"],
  deliverables:["Working service workflow","Accessibility checklist","Audit trail design","Training guide"]},
 {name:"Mobility, Transport & Logistics",short:"Mobility & Logistics",audience:"transport, delivery, fleet and warehouse operators",
  features:["Fleet overview (example)","Dispatch assignment","Route planning","Delivery reports"],
  deliverables:["Working service workflow","Driver workflow plan","Operations dashboard","Training guide"]},
 {name:"Energy, Climate & Sustainability",short:"Energy & Climate",audience:"energy, utility and sustainability teams",
  features:["Generation monitoring","Usage analytics","Carbon reporting (example)","Alert management"],
  deliverables:["Working service workflow","Meter data plan","ESG report template","Training guide"]},
 {name:"Telecom & Connectivity",short:"Telecom",audience:"ISPs, network operators and connectivity providers",
  features:["Plan catalogue","Usage and billing (example)","Voucher management","Network status"],
  deliverables:["Working service workflow","Customer portal plan","Support workflow","Training guide"]},
 {name:"Consumer Products & Smart Devices",short:"Smart Devices",audience:"device makers and smart-home product teams",
  features:["Device companion controls","Firmware update flow","Usage insights","Warranty support"],
  deliverables:["Working service workflow","Companion app plan","Update safety checklist","Training guide"]},
 {name:"Developer Platform & Cloud Services",short:"Developer Platform",audience:"software teams and platform operators",
  features:["API keys (example)","Usage and logs","CI/CD pipeline","Developer docs"],
  deliverables:["Working service workflow","API design plan","Observability checklist","Training guide"]},
 {name:"Semiconductor, Hardware & Electronics",short:"Semiconductor",audience:"electronics makers and hardware teams",
  features:["Component inventory","Design checklist","Testing and QA flow","Order tracking"],
  deliverables:["Working service workflow","BOM template","Test report template","Training guide"]},
 {name:"AgriTech & FoodTech",short:"AgriTech",audience:"farms, fisheries and food supply teams",
  features:["Sensor monitoring (example)","Irrigation scheduling","Weather alerts","Supply tracking"],
  deliverables:["Working service workflow","Sensor plan","Alert workflow","Training guide"]},
 {name:"PropTech & ConstructionTech",short:"PropTech",audience:"property, rental and construction teams",
  features:["Property listings","Viewing booking","Maintenance tickets","Document tracking"],
  deliverables:["Working service workflow","Tenant portal plan","Maintenance workflow","Training guide"]},
 {name:"RetailTech & Commerce Operations",short:"RetailTech",audience:"retailers, wholesalers and commerce operators",
  features:["Point of sale (example)","Inventory and stock alerts","Loyalty and campaigns","Sales reports"],
  deliverables:["Working service workflow","Store operations plan","Stock control checklist","Training guide"]},
 {name:"Media, Entertainment & Creator Economy",short:"Media & Creator",audience:"creators, studios and media businesses",
  features:["Streaming catalogue (example)","Membership plans","Content scheduling","Digital asset library"],
  deliverables:["Working service workflow","Creator portal plan","Publishing workflow","Training guide"]},
 {name:"SpaceTech",short:"SpaceTech",audience:"satellite data users and space-technology teams",
  features:["Imagery analytics (example)","Ground station dashboard","Orbital tracking","Remote sensing reports"],
  deliverables:["Working service workflow","Data pipeline plan","Report template","Training guide"]},
 {name:"BioTech",short:"BioTech",audience:"laboratories and life-science research teams",
  features:["Laboratory workflow (example)","Bioinformatics pipeline","Sample tracking","Research data management"],
  deliverables:["Working service workflow","Lab data checklist","Audit trail design","Training guide"]},
 {name:"Advanced Manufacturing",short:"Manufacturing",audience:"factories and industrial production teams",
  features:["Production dashboard","Machine monitoring","Quality inspection","Maintenance management"],
  deliverables:["Working service workflow","Factory dashboard plan","Quality checklist","Training guide"]},
 {name:"Smart City & Infrastructure",short:"Smart City",audience:"cities, utilities and infrastructure operators",
  features:["City operations dashboard","Traffic monitoring (example)","Waste collection routes","Street lighting control"],
  deliverables:["Working service workflow","Operations centre plan","Alert workflow","Training guide"]},
 {name:"Research, Innovation & Frontier Science",short:"Research & Frontier",audience:"research groups and innovation teams",
  features:["Research projects","Experiment data","Quantum readiness learning","Innovation lab booking"],
  deliverables:["Working service workflow","Research data plan","Lab workflow","Training guide"]},
 {name:"Digital Marketing & Growth",short:"Digital Marketing",audience:"brands and businesses growing online",
  features:["SEO and content growth","Social media scheduling","Ads campaign dashboard","Business messaging (example)"],
  deliverables:["Working service workflow","Growth dashboard plan","Content calendar","Training guide"]},
 {name:"Brand, Content & Communications",short:"Brand & Content",audience:"brands, agencies and communications teams",
  features:["Brand identity system","Content production","Multilingual localisation","Pitch deck and profile"],
  deliverables:["Working service workflow","Brand guidelines plan","Content workflow","Training guide"]},
 {name:"Business Operations & Enterprise Software",short:"Business Operations",audience:"companies digitising internal operations",
  features:["ERP modules (example)","Accounting and invoices","CRM sales pipeline","Document archive"],
  deliverables:["Working service workflow","Operations rollout plan","Data migration checklist","Training guide"]},
 {name:"HRTech & Recruitment",short:"HRTech",audience:"employers, recruiters and HR teams",
  features:["Job portal and applications","HR and payroll (example)","Attendance and leave","Employee training"],
  deliverables:["Working service workflow","HR portal plan","Payroll checklist","Training guide"]},
 {name:"LegalTech & RegTech",short:"LegalTech",audience:"law firms and compliance teams",
  features:["Case and matter management","Contract automation (example)","Compliance tracking","Registration support"],
  deliverables:["Working service workflow","Document workflow plan","Compliance checklist","Training guide"]}];
function catOf(sv){return sv.cat<18?DATA.cats[sv.cat]:INDCATS[sv.cat-18]}
function indSvcOf(slug){
 var list=window.AICSL_INDUSTRIES||[];
 for(var i=0;i<Math.min(96,list.length);i++){
  if(list[i].slug===slug){
   var ci=Math.floor(i/4),raw=list[i];
   return {slug:raw.slug,name:raw.name,cat:18+ci,indIdx:i%4,industry:raw.industry,
    audience:raw.audience,status:"Orderable now",
    concept:raw.name+" for "+raw.audience+" — scoped, designed and built after individual assessment",
    demo:"a complete live service view showing the "+INDCATS[ci].short+" workflow end to end"};
  }
 }
 return null;
}
function svcOf(slug){return DATA.services.find(function(s){return s.slug===slug})||indSvcOf(slug)}
var S=null; /* demo state */
function seed(sv){
 var c=catOf(sv);
 return {slug:sv.slug,cat:sv.cat,page:0,msg:"Welcome to the live service view.",tick:0,
  cart:{},wish:{},qty:{},filter:"All",search:"",sort:"featured",order:null,
  enquiry:[],faq:-1,slide:0,subscribed:false,contactRef:null,
  records:[["Ayesha Rahman","Active",1250],["Tanvir Hasan","Active",980],
   ["Maria Gomez","Trial",0],["John Smith","Active",2100],
   ["Priya Nair","Paused",450],["Omar Farouk","Trial",0]].map(function(r,i){
   return {id:i+1,name:r[0],status:r[1],value:r[2]}}),
  recFilter:"All",recSearch:"",editId:null,invited:[],
  chat:[{who:"ai",text:"Hello! I am the illustrative assistant for "+sv.name+". Ask me about pricing, delivery, support or features."}],
  temp:0.7,summary:"",headline:"",
  range:30,sortKey:"revenue",sortDir:-1,quality:null,
  favs:{},notifs:[["New sample update available",false],["Weekly summary is ready",false],
   ["Security check passed",true]],
  toggles:{notifications:true,dark:true,beta:false},
  stage:0,pipeLog:[],checked:{},replicas:{},restarted:{},
  scanned:false,sevFilter:"All",resolved:{},checks:{},perms:{},quiz:null,
  joints:[45,60,30],grip:false,preset:"Home",cycles:0,tele:0,
  tasks:[],estop:false,interlocks:{gate:true,sensor:true,light:false},
  devices:{},simulate:0,rules:[],acked:{},threshold:70,
  angle:0,zoom:100,hotspot:0,scene:0,colour:"Royal Gold",part:"Standard",
  autorotate:false,xrQuality:"Balanced",
  score:0,moves:0,target:4,level:1,board:[["Ayesha",120],["Tanvir",95],["Maria",80]],
  difficulty:"Normal",scoreAdded:false,
  balance:1250,finSel:0,walletOn:false,amount:50,txnFilter:"All",
  txns:[{label:"Sample top-up",amt:200,dir:"Received"},{label:"Sample bill payment",amt:45,dir:"Sent"},
   {label:"Sample reward points",amt:120,dir:"Received"},{label:"Sample subscription",amt:15,dir:"Sent"}],
  ba:50,grade:"Royal Gold",playing:false,playhead:20,clipSel:0,clipLen:{},
  renderQ:[],renderProg:0,exportFmt:"MP4 \u00b7 1080p",
  protoScreen:0,protoClicks:0,votes:{},observations:[],palette:0,fontScale:100,contrast:null,compOn:false,
  tickets:(SPEC[sv.slug]?SPEC[sv.slug][1]:catOf(sv).features).map(function(x,i){return {id:i+1,subject:x,
   priority:["High","Medium","Low","Medium"][i%4],
   status:["Open","In progress","Open","Resolved"][i%4]}}),
  ticketFilter:"All",kbOpen:-1,helpful:{},down:{},statusTick:0,
  assess:{},planStep:0,compare:{},slot:"",booked:null,recipient:"",bookName:"",bookEmail:"",bookTopic:"",
  simA:50,simB:30,simRuns:0,simResult:null,labSel:0,scenario:"Balanced",risk:{},
  indSel:0,indName:"",indEntries:[],indFilter:"All",indAmt:50,indProg:0,indCode:"",indRef:null,indStep:0,indKind:"",
  brand:sv.name.replace(/ Development| System| Platform| Tools| Support/g,"")+"",
  features:c.features,deliverables:c.deliverables};
}
var PAGES=[["Home","Services","About","Contact"],
 ["Shop","Cart","Checkout","About"],
 ["Home","Explore","Activity","Profile"],
 ["Dashboard","Records","Reports","Settings"],
 ["Assistant","Tools","History","Settings"],
 ["Overview","Explorer","Quality","Reports"],
 ["Overview","Pipeline","Resources","Reports"],
 ["Findings","Checklist","Access","Report"],
 ["Control","Telemetry","Tasks","Safety"],
 ["Devices","Sensors","Rules","Alerts"],
 ["Viewer","Scenes","Configure","Settings"],
 ["Play","Levels","Leaderboard","Settings"],
 ["Wallet","Transfer","History","Safety"],
 ["Studio","Timeline","Render","Deliver"],
 ["Prototype","Research","Design System","Handover"],
 ["Tickets","Knowledge","Status","Report"],
 ["Assess","Roadmap","Training","Book"],
 ["Lab","Scenarios","Readiness","Risk"],
 ["Overview","Appointments","Records","Care"],
 ["Accounts","Transfer","Calculator","Safety"],
 ["Courses","Lesson","Quiz","Progress"],
 ["Services","Apply","Track","Notices"],
 ["Fleet","Dispatch","Routes","Reports"],
 ["Generation","Usage","Carbon","Alerts"],
 ["Plans","Billing","Vouchers","Status"],
 ["Devices","Control","Firmware","Support"],
 ["APIs","Logs","Pipeline","Docs"],
 ["Components","Design","Testing","Orders"],
 ["Overview","Schedule","Alerts","Report"],
 ["Listings","Viewing","Maintenance","Documents"],
 ["Store","Orders","Loyalty","Reports"],
 ["Watch","Membership","Schedule","Assets"],
 ["Imagery","Passes","Tracking","Reports"],
 ["Lab","Pipeline","Samples","Data"],
 ["Production","Machines","Quality","Maintenance"],
 ["City","Traffic","Waste","Lighting"],
 ["Projects","Experiments","Learning","Lab"],
 ["SEO","Social","Ads","Messaging"],
 ["Identity","Production","Localisation","Deck"],
 ["Operations","Invoices","CRM","Documents"],
 ["Jobs","Payroll","Attendance","Training"],
 ["Cases","Contracts","Compliance","Registration"]];
function products(sv){
 var base=["Starter Pack","Pro Bundle","Premium Kit","Essential Set",
  "Deluxe Edition","Smart Combo","Classic Choice","Ultimate Package"];
 var cats=["Popular","New","Popular","Sale","New","Sale","Popular","New"];
 return base.map(function(n,i){return {id:i+1,name:n+" — "+sv.name.split(" ")[0],
  cat:cats[i],price:19+i*14,img:imgSrc(PRODPOOL[(slugHash(sv.slug)+i)%PRODPOOL.length]),rating:(4+(i%10)/10).toFixed(1)}});
}
function money(n){return "$"+Number(n).toFixed(2)}
function cartCount(){return Object.keys(S.cart).reduce(function(a,k){return a+S.cart[k]},0)}
function cartTotal(sv){var p=products(sv);return Object.keys(S.cart).reduce(function(a,k){
 var it=p.find(function(x){return x.id==k});return a+(it?it.price*S.cart[k]:0)},0)}

function header(sv){
 var pages=PAGES[S.cat];
 return '<div class="ds-head" role="group" aria-label="Service view header"><div class="ds-brand"><span class="ds-logo">◆</span>'+
  '<span>'+E(S.brand)+'</span><span class="ds-chip">Live service view</span></div>'+
  '<nav class="ds-nav" aria-label="Service view">'+pages.map(function(p,i){
   return '<button class="ds-navbtn'+(S.page===i?" on":"")+'" data-ds="page" data-arg="'+i+'">'+p+
    (S.cat===1&&i===1?" ("+cartCount()+")":"")+'</button>'}).join("")+'</nav>'+
  '<button class="ds-btn ds-ghost" data-ds="back">← Back to AICSL</button></div>';
}
function footer(sv){
 return '<div class="ds-foot" role="group" aria-label="Service view footer"><div><b>'+E(S.brand)+'</b><p>Interactive service view with illustrative data — '+
  'built by AICSL to show how '+E(sv.name)+' works. No real orders or payments are taken in this view; your project runs on your real data after owner review.</p></div>'+
  '<div class="ds-footcol"><b>Explore</b>'+PAGES[S.cat].map(function(p,i){
   return '<button class="ds-link" data-ds="page" data-arg="'+i+'">'+p+'</button>'}).join("")+'</div>'+
  '<div class="ds-footcol"><b>Stay updated (example)</b>'+
  '<label class="ds-lab">Email<input id="dsNews" type="email" placeholder="you@example.com"></label>'+
  '<button class="ds-btn" data-ds="subscribe">Subscribe</button>'+
  '<button class="ds-btn ds-gold" data-ds="request">Request this service from AICSL</button></div></div>';
}
var POOL=[["city.jpg","app.jpg","datacenter.jpg","ecommerce.jpg"],
 ["ecommerce.jpg","fintech.jpg","city.jpg","agri.jpg"],
 ["app.jpg","xr.jpg","ai.jpg","city.jpg"],
 ["datacenter.jpg","chip.jpg","cyber.jpg","fintech.jpg"],
 ["ai.jpg","chip.jpg","robot.jpg","cyber.jpg"],
 ["chip.jpg","datacenter.jpg","fintech.jpg","ai.jpg"],
 ["datacenter.jpg","cyber.jpg","chip.jpg","city.jpg"],
 ["cyber.jpg","datacenter.jpg","chip.jpg","ai.jpg"],
 ["robot.jpg","industrial.jpg","chip.jpg","ai.jpg"],
 ["chip.jpg","city.jpg","health.jpg","industrial.jpg"],
 ["xr.jpg","ai.jpg","city.jpg","app.jpg"],
 ["xr.jpg","app.jpg","ai.jpg","city.jpg"],
 ["fintech.jpg","chip.jpg","cyber.jpg","datacenter.jpg"],
 ["xr.jpg","app.jpg","city.jpg","ai.jpg"],
 ["app.jpg","city.jpg","xr.jpg","fintech.jpg"],
 ["datacenter.jpg","cyber.jpg","city.jpg","chip.jpg"],
 ["city.jpg","datacenter.jpg","ai.jpg","app.jpg"],
 ["space.jpg","city.jpg","health.jpg","chip.jpg"],
 ["health.jpg","city.jpg","app.jpg","datacenter.jpg"],
 ["fintech.jpg","city.jpg","chip.jpg","cyber.jpg"],
 ["app.jpg","city.jpg","xr.jpg","ai.jpg"],
 ["city.jpg","datacenter.jpg","app.jpg","fintech.jpg"],
 ["industrial.jpg","city.jpg","datacenter.jpg","agri.jpg"],
 ["agri.jpg","city.jpg","industrial.jpg","chip.jpg"],
 ["datacenter.jpg","city.jpg","chip.jpg","app.jpg"],
 ["app.jpg","chip.jpg","city.jpg","xr.jpg"],
 ["datacenter.jpg","chip.jpg","cyber.jpg","ai.jpg"],
 ["chip.jpg","industrial.jpg","datacenter.jpg","cyber.jpg"],
 ["agri.jpg","health.jpg","city.jpg","industrial.jpg"],
 ["city.jpg","industrial.jpg","app.jpg","datacenter.jpg"],
 ["ecommerce.jpg","city.jpg","fintech.jpg","app.jpg"],
 ["xr.jpg","app.jpg","city.jpg","ai.jpg"],
 ["space.jpg","datacenter.jpg","city.jpg","chip.jpg"],
 ["health.jpg","datacenter.jpg","chip.jpg","ai.jpg"],
 ["industrial.jpg","robot.jpg","chip.jpg","datacenter.jpg"],
 ["city.jpg","industrial.jpg","datacenter.jpg","agri.jpg"],
 ["ai.jpg","datacenter.jpg","space.jpg","chip.jpg"],
 ["app.jpg","city.jpg","fintech.jpg","xr.jpg"],
 ["app.jpg","xr.jpg","city.jpg","ai.jpg"],
 ["datacenter.jpg","fintech.jpg","city.jpg","app.jpg"],
 ["city.jpg","app.jpg","fintech.jpg","xr.jpg"],
 ["city.jpg","datacenter.jpg","cyber.jpg","app.jpg"]];
var PRODPOOL=["ecommerce.jpg","agri.jpg","app.jpg",
 "industrial.jpg","city.jpg","fintech.jpg",
 "health.jpg","chip.jpg"];
function slugHash(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}
function imgSrc(f){return (window.__A&&window.__A[f])||('assets/'+f)}
function svcImg(sv){var pool=POOL[sv.cat];var idx=sv.indIdx!=null?sv.indIdx:DATA.services.filter(function(x){return x.cat===sv.cat}).indexOf(sv);return imgSrc(pool[idx%pool.length])}

/* ---- V51 animated subject visual demo (all 221 demo sites) ---- */
var MOTIFS=[["browser window build", "scan"], ["storefront cart", "float"], ["phone app screens", "float"], ["dashboard records", "bars"], ["AI neural nodes", "nodes"], ["data chart", "bars"], ["cloud pipeline", "nodes"], ["security shield scan", "scan"], ["robot arm sweep", "orbit"], ["IoT sensor waves", "pulse"], ["XR orbit viewer", "orbit"], ["game sprite bounce", "float"], ["wallet coin orbit", "orbit"], ["media timeline playhead", "scan"], ["design pen strokes", "scan"], ["support headset pulse", "pulse"], ["consulting growth chart", "bars"], ["frontier atom orbit", "orbit"], ["health heartbeat", "pulse"], ["banking transfer flow", "nodes"], ["education progress", "bars"], ["gov application flow", "scan"], ["mobility route trace", "scan"], ["energy sun rays", "orbit"], ["telecom signal waves", "pulse"], ["consumer device glow", "float"], ["developer code flow", "scan"], ["semiconductor chip traces", "nodes"], ["agri field growth", "bars"], ["property home scan", "scan"], ["retail shelf tags", "float"], ["creator camera record", "pulse"], ["satellite orbit telemetry", "orbit"], ["biotech helix", "pulse"], ["manufacturing gear turn", "orbit"], ["smart city grid", "nodes"], ["research flask bubbles", "float"], ["marketing reach waves", "pulse"], ["brand palette swatches", "float"], ["business operations flow", "nodes"], ["HR people pipeline", "bars"], ["legal scales balance", "float"]];
function animScene(sv){
 var m=MOTIFS[S.cat]||["illustrative visual","float"];
 var paused=S.animPaused?" paused":"";
 var shapes={
  orbit:'<ellipse cx="200" cy="80" rx="150" ry="48" class="ds-anim-ring"/><ellipse cx="200" cy="80" rx="95" ry="30" class="ds-anim-ring"/><circle cx="200" cy="80" r="22" class="ds-anim-core"/><g class="ds-anim-orbit"><circle cx="350" cy="80" r="7" class="ds-anim-dot"/></g><g class="ds-anim-orbit2"><circle cx="295" cy="80" r="5" class="ds-anim-dot"/></g>',
  bars:'<g class="ds-anim-bars"><rect x="70" y="90" width="34" height="50"/><rect x="130" y="65" width="34" height="75"/><rect x="190" y="45" width="34" height="95"/><rect x="250" y="75" width="34" height="65"/><rect x="310" y="35" width="34" height="105"/></g><line x1="50" y1="140" x2="370" y2="140" class="ds-anim-ring"/>',
  pulse:'<polyline points="20,80 90,80 115,35 145,120 170,80 240,80 265,45 290,110 310,80 390,80" class="ds-anim-line"/><circle cx="200" cy="80" r="26" class="ds-anim-ring ds-anim-ping"/>',
  scan:'<rect x="60" y="25" width="280" height="110" rx="10" class="ds-anim-ring"/><line x1="60" y1="25" x2="340" y2="25" class="ds-anim-scanline"/><circle cx="110" cy="60" r="6" class="ds-anim-dot"/><circle cx="200" cy="95" r="6" class="ds-anim-dot"/><circle cx="290" cy="55" r="6" class="ds-anim-dot"/>',
  nodes:'<g class="ds-anim-links"><line x1="80" y1="110" x2="170" y2="45"/><line x1="170" y1="45" x2="270" y2="95"/><line x1="270" y1="95" x2="340" y2="40"/><line x1="80" y1="110" x2="270" y2="95"/></g><circle cx="80" cy="110" r="10" class="ds-anim-dot ds-anim-float"/><circle cx="170" cy="45" r="12" class="ds-anim-dot ds-anim-float2"/><circle cx="270" cy="95" r="10" class="ds-anim-dot ds-anim-float"/><circle cx="340" cy="40" r="8" class="ds-anim-dot ds-anim-float2"/>',
  float:'<circle cx="120" cy="95" r="26" class="ds-anim-ring ds-anim-float"/><rect x="185" y="55" width="52" height="52" rx="10" class="ds-anim-ring ds-anim-float2"/><polygon points="300,45 335,110 265,110" class="ds-anim-ring ds-anim-float"/>'
 };
 return '<div class="ds-anim'+paused+'" role="img" aria-label="Animated illustrative visual: '+E(m[0])+' for '+E(sv.name)+'">'+
  '<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid meet" aria-hidden="true">'+shapes[m[1]]+'</svg>'+
  '<div class="ds-anim-cap"><span>Animated visual — '+E(m[0])+' for '+E(sv.name)+'</span>'+
  '<button class="ds-btn" data-ds="animtoggle">'+(S.animPaused?"Play animation":"Pause animation")+'</button></div></div>';
}

function hero(sv,cta,act){
 var c=catOf(sv);
 return '<section class="ds-hero"><div><span class="ds-chip">'+E(c.short)+' · '+E(sv.status||'Orderable now')+' · Live service view</span>'+
  '<h1>'+E(sv.name)+'</h1><p>'+E(sv.concept)+'.</p><p class="ds-muted">Service view: '+E(sv.demo)+'.</p>'+
  '<div class="ds-row"><button class="ds-btn ds-gold" data-ds="'+act+'">'+cta+'</button>'+
  '<button class="ds-btn" data-ds="page" data-arg="'+(PAGES[S.cat].length-1)+'">'+
  PAGES[S.cat][PAGES[S.cat].length-1]+'</button></div></div>'+
  '<img class="ds-heroimg" style="filter:hue-rotate('+(slugHash(sv.slug)%40-20)+'deg)" src="'+svcImg(sv)+'" alt="'+E(sv.name)+' illustrative visual">'+animScene(sv)+'</section>';
}
function statusBar(){
 return '<div class="ds-status" role="status" aria-live="polite">'+E(S.msg)+
  ' <span class="ds-muted">(action #'+S.tick+')</span></div>';
}
function featGrid(sv){
 return '<section class="ds-sec"><h2>What this service includes</h2><div class="ds-grid">'+
  S.features.map(function(f,i){return '<article class="ds-card"><span class="ds-chip">0'+(i+1)+
   '</span><h3>'+E(f)+'</h3><p>Illustrative scope for '+E(sv.name)+', tailored per project after review.</p>'+
   '<button class="ds-btn" data-ds="enquire" data-arg="'+E(f)+'">Add to enquiry</button></article>'}).join("")+
  '</div>'+(S.enquiry.length?'<p class="ds-ok">Enquiry list: '+E(S.enquiry.join(", "))+
   ' <button class="ds-btn ds-gold" data-ds="page" data-arg="'+(PAGES[S.cat].length-1)+'">Continue</button></p>':"")+'</section>';
}
function faqBlock(){
 var qs=[["Is this a real live site?","This is the live AICSL service view with illustrative data, showing how the service works. Your project is scoped and built on your real data after owner review."],
  ["How do I get this for my business?","Use Request this service; AICSL reviews every enquiry individually. Enquiry is not a contract."],
  ["What does it cost?","Quotation only, decided per project after requirement review."]];
 return '<section class="ds-sec"><h2>Questions</h2>'+qs.map(function(q,i){
  return '<div class="ds-faq"><button class="ds-faqbtn" data-ds="faq" data-arg="'+i+'">'+
   E(q[0])+(S.faq===i?" −":" +")+'</button>'+(S.faq===i?'<p>'+E(q[1])+'</p>':"")+'</div>'}).join("")+'</section>';
}
function contactForm(sv){
 return '<section class="ds-sec"><h2>Contact (illustrative form)</h2>'+
  '<label class="ds-lab">Your name<input id="dsCName" type="text" placeholder="Full name"></label>'+
  '<label class="ds-lab">Email<input id="dsCEmail" type="email" placeholder="you@example.com"></label>'+
  '<label class="ds-lab">Message<textarea id="dsCMsg" rows="3" placeholder="How can we help?"></textarea></label>'+
  '<button class="ds-btn ds-gold" data-ds="contact">Send illustrative message</button>'+
  (S.contactRef?'<p class="ds-ok">Message recorded in this view. Reference: '+S.contactRef+
   ' (nothing was sent from this view).</p>':"")+'</section>';
}
function aboutPage(sv){
 var c=catOf(sv);
 return '<section class="ds-sec"><h2>About this service view</h2><p>'+E(sv.concept)+
  '. Built for: '+E(c.audience)+'.</p><h3>You receive</h3><ul>'+
  S.deliverables.map(function(d){return '<li>'+E(d)+'</li>'}).join("")+'</ul>'+
  '<button class="ds-btn ds-gold" data-ds="request">Request '+E(sv.name)+'</button></section>'+faqBlock();
}

/* ---------- category page bodies ---------- */
function webBody(sv){
 if(S.page===0){
  var slides=["Fast, credible pages that convert visitors into enquiries.",
   "Mobile-first design with clear calls to action.",
   "SEO-ready structure and honest performance."];
  return hero(sv,"See services","page1")+
   '<section class="ds-sec"><h2>Why choose us (example)</h2><p class="ds-slide">'+slides[S.slide]+'</p>'+
   '<div class="ds-row"><button class="ds-btn" data-ds="slide" data-arg="-1">← Previous</button>'+
   '<button class="ds-btn" data-ds="slide" data-arg="1">Next →</button></div></section>'+featGrid(sv);
 }
 if(S.page===1)return '<section class="ds-sec"><h2>Services</h2></section>'+featGrid(sv)+faqBlock();
 if(S.page===2)return aboutPage(sv);
 return contactForm(sv);
}
function shopBody(sv){
 var p=products(sv);
 if(S.page===0){
  var list=p.filter(function(x){return (S.filter==="All"||x.cat===S.filter)&&
   x.name.toLowerCase().indexOf(S.search.toLowerCase())>-1});
  if(S.sort==="low")list=list.slice().sort(function(a,b){return a.price-b.price});
  if(S.sort==="high")list=list.slice().sort(function(a,b){return b.price-a.price});
  if(S.sort==="rating")list=list.slice().sort(function(a,b){return b.rating-a.rating});
  return hero(sv,"View cart ("+cartCount()+")","page1")+
   '<section class="ds-sec"><h2>Shop illustrative products</h2><div class="ds-row">'+
   ["All","Popular","New","Sale"].map(function(f){
    return '<button class="ds-btn'+(S.filter===f?" ds-gold":"")+'" data-ds="filter" data-arg="'+f+'">'+f+'</button>'}).join("")+
   '<label class="ds-lab ds-inline">Search<input id="dsSearch" type="search" value="'+E(S.search)+'" placeholder="Search products"></label>'+
   '<label class="ds-lab ds-inline">Sort<select id="dsSort">'+
   [["featured","Featured"],["low","Price low → high"],["high","Price high → low"],["rating","Top rated"]]
    .map(function(o){return '<option value="'+o[0]+'"'+(S.sort===o[0]?" selected":"")+'>'+o[1]+'</option>'}).join("")+
   '</select></label></div><div class="ds-grid">'+
   (list.length?list.map(function(x){
    return '<article class="ds-card"><img class="ds-prodimg" src="'+x.img+'" alt="'+E(x.name)+' sample product">'+
     '<span class="ds-chip">'+x.cat+'</span><h3>'+E(x.name)+'</h3><p>'+money(x.price)+' · ★ '+x.rating+'</p>'+
     '<div class="ds-row"><button class="ds-btn ds-gold" data-ds="addcart" data-arg="'+x.id+'">Add to cart</button>'+
     '<button class="ds-btn" data-ds="wish" data-arg="'+x.id+'">'+(S.wish[x.id]?"♥ Saved":"♡ Wishlist")+'</button></div></article>'}).join("")
    :'<p>No illustrative products match. <button class="ds-btn" data-ds="filter" data-arg="All">Show all</button></p>')+
   '</div></section>';
 }
 if(S.page===1){
  var ids=Object.keys(S.cart);
  return '<section class="ds-sec"><h2>Your cart (example)</h2>'+
   (ids.length?ids.map(function(k){var x=p.find(function(y){return y.id==k});
    return '<div class="ds-line"><img class="ds-thumb" src="'+x.img+'" alt="">'+
     '<span>'+E(x.name)+' — '+money(x.price)+'</span>'+
     '<button class="ds-btn" aria-label="Decrease quantity" data-ds="qty" data-arg="'+k+':-1">−</button><b>'+S.cart[k]+'</b>'+
     '<button class="ds-btn" aria-label="Increase quantity" data-ds="qty" data-arg="'+k+':1">+</button>'+
     '<button class="ds-btn" data-ds="remove" data-arg="'+k+'">Remove</button></div>'}).join("")+
    '<p><b>Total: '+money(cartTotal(sv))+'</b></p>'+
    '<button class="ds-btn ds-gold" data-ds="page" data-arg="2">Go to checkout</button> '+
    '<button class="ds-btn" data-ds="clearcart">Clear cart</button>'
    :'<p>Cart is empty.</p><button class="ds-btn ds-gold" data-ds="page" data-arg="0">Browse products</button>')+
   '</section>';
 }
 if(S.page===2){
  return '<section class="ds-sec"><h2>Checkout (example)</h2><p>Items: '+cartCount()+
   ' · Total: <b>'+money(cartTotal(sv))+'</b></p>'+
   '<label class="ds-lab">Full name<input id="dsOName" type="text" placeholder="Full name"></label>'+
   '<label class="ds-lab">Address<input id="dsOAddr" type="text" placeholder="Delivery address"></label>'+
   '<label class="ds-lab">Payment method<select id="dsOPay"><option>Cash on delivery (example)</option>'+
   '<option>Card (example)</option><option>bKash / Nagad (details shared privately)</option></select></label>'+
   '<button class="ds-btn ds-gold" data-ds="order">Place illustrative order</button>'+
   (S.order?'<p class="ds-ok">Order recorded in this view. Order reference: '+S.order+
    ' (no payment was taken in this view).</p>':"")+'</section>';
 }
 return aboutPage(sv);
}
function mobileBody(sv){
 var items=S.features.concat(S.deliverables);
 var inner="";
 if(S.page===0)inner='<h3>Home</h3><p>'+E(sv.concept)+'.</p>'+
  items.slice(0,4).map(function(f,i){
   return '<div class="ds-line"><span>'+E(f)+'</span>'+
    '<button class="ds-btn" data-ds="fav" data-arg="'+i+'">'+(S.favs[i]?"♥":"♡")+'</button></div>'}).join("")+
  '<button class="ds-btn ds-gold" data-ds="page" data-arg="1">Explore</button>';
 else if(S.page===1)inner='<h3>Explore</h3>'+
  '<label class="ds-lab">Search<input id="dsSearch" type="search" value="'+E(S.search)+'" placeholder="Search features"></label>'+
  items.filter(function(f){return f.toLowerCase().indexOf(S.search.toLowerCase())>-1})
   .map(function(f){var i=items.indexOf(f);
    return '<div class="ds-line"><span>'+E(f)+'</span>'+
     '<button class="ds-btn" data-ds="fav" data-arg="'+i+'">'+(S.favs[i]?"♥ Saved":"♡ Save")+'</button></div>'}).join("");
 else if(S.page===2)inner='<h3>Activity</h3>'+S.notifs.map(function(n,i){
   return '<div class="ds-line"><span>'+(n[1]?"✓ ":"● ")+E(n[0])+'</span>'+
    (n[1]?"":'<button class="ds-btn" data-ds="read" data-arg="'+i+'">Mark read</button>')+'</div>'}).join("")+
  '<button class="ds-btn" data-ds="readall">Mark all read</button>';
 else inner='<h3>Profile (example)</h3><p>Guest user · '+E(sv.name)+'</p>'+
  Object.keys(S.toggles).map(function(k){
   return '<div class="ds-line"><span>'+k+'</span><button class="ds-btn" data-ds="toggle" data-arg="'+k+'">'+
    (S.toggles[k]?"On":"Off")+'</button></div>'}).join("")+
  '<button class="ds-btn ds-gold" data-ds="request">Request this app</button>';
 return '<section class="ds-sec ds-mobilewrap"><div><span class="ds-chip">'+E(catOf(sv).short)+' · '+E(sv.status||'Orderable now')+' · Live service view</span><h2>'+E(sv.name)+' — app view</h2>'+
  '<p>Tap through the app screens. Everything responds; illustrative data in this view.</p>'+
  '<img class="ds-heroimg" src="'+svcImg(sv)+'" alt="Mobile app viewe app visual">'+animScene(sv)+'</div>'+
  '<div class="ds-phone"><div class="ds-phonehead">'+E(S.brand)+'</div>'+
  '<div class="ds-phonescreen">'+inner+'</div>'+
  '<nav class="ds-phonebar">'+PAGES[2].map(function(p,i){
   return '<button class="'+(S.page===i?"on":"")+'" data-ds="page" data-arg="'+i+'">'+p+'</button>'}).join("")+
  '</nav></div></section>';
}
function saasBody(sv){
 var total=S.records.reduce(function(a,r){return a+r.value},0);
 var active=S.records.filter(function(r){return r.status==="Active"}).length;
 if(S.page===0){
  var max=Math.max.apply(null,S.records.map(function(r){return r.value}).concat([1]));
  return hero(sv,"Open records","page1")+
   '<section class="ds-sec"><div class="ds-grid">'+
   [["Total value (example)",money(total)],["Active records",active],
    ["All records",S.records.length],["Trial records",
     S.records.filter(function(r){return r.status==="Trial"}).length]]
    .map(function(m){return '<article class="ds-card"><span class="ds-chip">'+m[0]+
     '</span><h3>'+m[1]+'</h3></article>'}).join("")+'</div>'+
   '<h3>Value by record</h3>'+S.records.map(function(r){
    return '<div class="ds-bar"><span>'+E(r.name)+'</span><i style="width:'+
     Math.round(r.value/max*100)+'%"></i><b>'+money(r.value)+'</b></div>'}).join("")+'</section>';
 }
 if(S.page===1){
  var list=S.records.filter(function(r){
   return (S.recFilter==="All"||r.status===S.recFilter)&&
    r.name.toLowerCase().indexOf(S.recSearch.toLowerCase())>-1});
  return '<section class="ds-sec"><h2>Records (illustrative CRUD)</h2><div class="ds-row">'+
   ["All","Active","Trial","Paused"].map(function(f){
    return '<button class="ds-btn'+(S.recFilter===f?" ds-gold":"")+'" data-ds="recfilter" data-arg="'+f+'">'+f+'</button>'}).join("")+
   '<label class="ds-lab ds-inline">Search<input id="dsRecSearch" type="search" value="'+E(S.recSearch)+'" placeholder="Search records"></label></div>'+
   '<div class="ds-row"><label class="ds-lab ds-inline">Name<input id="dsRecName" type="text" placeholder="New record name"></label>'+
   '<label class="ds-lab ds-inline">Value<input id="dsRecVal" type="number" placeholder="0"></label>'+
   '<button class="ds-btn ds-gold" data-ds="addrec">'+(S.editId?"Save changes":"Add record")+'</button>'+
   (S.editId?'<button class="ds-btn" data-ds="canceledit">Cancel edit</button>':"")+'</div>'+
   (list.length?list.map(function(r){
    return '<div class="ds-line"><span><b>'+E(r.name)+'</b> · '+r.status+' · '+money(r.value)+'</span>'+
     '<button class="ds-btn" data-ds="editrec" data-arg="'+r.id+'">Edit</button>'+
     '<button class="ds-btn" data-ds="delrec" data-arg="'+r.id+'">Delete</button></div>'}).join("")
    :'<p>No records match.</p>')+'</section>';
 }
 if(S.page===2){
  return '<section class="ds-sec"><h2>Reports (example)</h2><p>Total value '+money(total)+
   ' across '+S.records.length+' records; '+active+' active.</p>'+
   '<button class="ds-btn ds-gold" data-ds="export">Download CSV report</button> '+
   '<button class="ds-btn" data-ds="page" data-arg="1">Manage records</button></section>'+faqBlock();
 }
 return '<section class="ds-sec"><h2>Settings (example)</h2>'+
  Object.keys(S.toggles).map(function(k){
   return '<div class="ds-line"><span>'+k+'</span><button class="ds-btn" data-ds="toggle" data-arg="'+k+'">'+
    (S.toggles[k]?"On":"Off")+'</button></div>'}).join("")+
  '<label class="ds-lab">Invite teammate (example)<input id="dsInvite" type="email" placeholder="teammate@example.com"></label>'+
  '<button class="ds-btn ds-gold" data-ds="invite">Send illustrative invite</button>'+
  (S.invited.length?'<p class="ds-ok">Invited (example): '+E(S.invited.join(", "))+'</p>':"")+'</section>';
}
function aiReply(q,sv){
 q=q.toLowerCase();
 if(/price|cost|quote|budget/.test(q))return "Pricing is quotation-only and decided per project after a requirement review. Use Request this service and AICSL will evaluate honestly.";
 if(/deliver|time|long|deadline/.test(q))return "Timeline depends on scope. After review you receive a written proposal with scope and timeline before any commitment.";
 if(/support|help|maintain/.test(q))return "Support is available 24/7 for enquiries, with response within 24 hours. Project support terms are agreed per project.";
 if(/feature|include|what/.test(q))return sv.name+" includes: "+S.features.join(", ")+".";
 if(/hello|hi|hey/.test(q))return "Hello! Ask me about features, pricing, delivery or support for "+sv.name+".";
 return "Illustrative answer: "+sv.concept+". For a real project, AICSL reviews capability and fit before accepting — enquiry is not a contract.";
}
function aiBody(sv){
 if(S.page===0){
  return hero(sv,"Try suggested prompts","focuschat")+
   '<section class="ds-sec"><h2>Assistant (example)</h2><div class="ds-chat">'+
   S.chat.map(function(m){return '<div class="ds-msg '+m.who+'"><b>'+
    (m.who==="ai"?"Assistant":"You")+':</b> '+E(m.text)+'</div>'}).join("")+'</div>'+
   '<div class="ds-row">'+["What features are included?","What does it cost?",
    "How long does delivery take?","What support is available?"].map(function(q){
    return '<button class="ds-btn" data-ds="prompt" data-arg="'+E(q)+'">'+E(q)+'</button>'}).join("")+'</div>'+
   '<label class="ds-lab">Your message<input id="dsChatIn" type="text" placeholder="Ask about '+E(sv.name)+'"></label>'+
   '<div class="ds-row"><button class="ds-btn ds-gold" data-ds="sendchat">Send</button>'+
   '<button class="ds-btn" data-ds="clearchat">Clear chat</button></div></section>';
 }
 if(S.page===1){
  return '<section class="ds-sec"><h2>AI tools (example)</h2>'+
   '<label class="ds-lab">Text to summarise<textarea id="dsSumIn" rows="4" placeholder="Paste illustrative text here"></textarea></label>'+
   '<button class="ds-btn ds-gold" data-ds="summarise">Summarise</button>'+
   (S.summary?'<p class="ds-ok">Summary: '+E(S.summary)+'</p>':"")+
   '<label class="ds-lab">Topic for headline<input id="dsHeadIn" type="text" placeholder="e.g. online store for a grocery shop"></label>'+
   '<button class="ds-btn ds-gold" data-ds="headline">Generate headline</button>'+
   (S.headline?'<p class="ds-ok">'+E(S.headline)+'</p>':"")+'</section>';
 }
 if(S.page===2){
  return '<section class="ds-sec"><h2>Conversation history (example)</h2>'+
   S.chat.map(function(m){return '<div class="ds-line"><span><b>'+m.who+':</b> '+E(m.text)+'</span></div>'}).join("")+
   '<button class="ds-btn" data-ds="clearchat">Clear history</button></section>';
 }
 return '<section class="ds-sec"><h2>Assistant settings (example)</h2>'+
  '<label class="ds-lab">Creativity (temperature): <b id="dsTempVal">'+S.temp+'</b>'+
  '<input id="dsTemp" type="range" min="0" max="1" step="0.1" value="'+S.temp+'"></label>'+
  Object.keys(S.toggles).map(function(k){
   return '<div class="ds-line"><span>'+k+'</span><button class="ds-btn" data-ds="toggle" data-arg="'+k+'">'+
    (S.toggles[k]?"On":"Off")+'</button></div>'}).join("")+
  '<p class="ds-muted">Responsible AI: illustrative replies only; human review before any real commitment.</p></section>';
}
function dataRows(){
 var base=[["Website",4200,310],["Online store",6800,540],["Mobile app",3900,275],
  ["AI assistant",5100,430],["Dashboard",2900,198],["Automation",3600,260]];
 var f=S.range/30;
 return base.map(function(r){return {name:r[0],revenue:Math.round(r[1]*f),
  orders:Math.round(r[2]*f),conv:(r[2]/r[1]*100).toFixed(1)}});
}
function dataBody(sv){
 var rows=dataRows();
 var tot=rows.reduce(function(a,r){return a+r.revenue},0);
 var ord=rows.reduce(function(a,r){return a+r.orders},0);
 if(S.page===0){
  var max=Math.max.apply(null,rows.map(function(r){return r.revenue}));
  return hero(sv,"Explore data","page1")+
   '<section class="ds-sec"><div class="ds-row"><span>Range:</span>'+
   [7,30,90].map(function(d){return '<button class="ds-btn'+(S.range===d?" ds-gold":"")+
    '" data-ds="range" data-arg="'+d+'">Last '+d+' days</button>'}).join("")+'</div>'+
   '<div class="ds-grid">'+[["Revenue (example)",money(tot)],["Orders",ord],
    ["Avg order",money(ord?tot/ord:0)],["Channels",rows.length]]
    .map(function(m){return '<article class="ds-card"><span class="ds-chip">'+m[0]+
     '</span><h3>'+m[1]+'</h3></article>'}).join("")+'</div>'+
   '<h3>Revenue by channel</h3>'+rows.map(function(r){
    return '<div class="ds-bar"><span>'+r.name+'</span><i style="width:'+
     Math.round(r.revenue/max*100)+'%"></i><b>'+money(r.revenue)+'</b></div>'}).join("")+'</section>';
 }
 if(S.page===1){
  var list=rows.filter(function(r){return r.name.toLowerCase().indexOf(S.search.toLowerCase())>-1})
   .slice().sort(function(a,b){var k=S.sortKey;
    return (typeof a[k]==="string"?a[k].localeCompare(b[k]):a[k]-b[k])*S.sortDir});
  return '<section class="ds-sec"><h2>Data explorer (example)</h2>'+
   '<label class="ds-lab">Search<input id="dsSearch" type="search" value="'+E(S.search)+'" placeholder="Search channels"></label>'+
   '<div class="ds-row">'+[["name","Channel"],["revenue","Revenue"],["orders","Orders"]]
    .map(function(k){return '<button class="ds-btn" data-ds="sort" data-arg="'+k[0]+'">Sort: '+k[1]+
     (S.sortKey===k[0]?(S.sortDir>0?" ↑":" ↓"):"")+'</button>'}).join("")+'</div>'+
   list.map(function(r){return '<div class="ds-line"><span><b>'+r.name+'</b></span><span>'+
    money(r.revenue)+'</span><span>'+r.orders+' orders</span><span>'+r.conv+'% conv.</span></div>'}).join("")+
   '<button class="ds-btn ds-gold" data-ds="export">Download CSV</button></section>';
 }
 if(S.page===2){
  return '<section class="ds-sec"><h2>Data quality (example)</h2>'+
   '<button class="ds-btn ds-gold" data-ds="quality">Run quality checks</button>'+
   (S.quality?S.quality.map(function(q){
    return '<div class="ds-line"><span>'+(q[1]?"✓":"⚠")+' '+E(q[0])+'</span><b>'+E(q[2])+'</b></div>'}).join("")
    :'<p>Checks have not run yet in this service view.</p>')+'</section>';
 }
 return '<section class="ds-sec"><h2>Reports (example)</h2><p>Last '+S.range+
  ' days: revenue '+money(tot)+', orders '+ord+'.</p>'+
  '<div class="ds-row">'+[7,30,90].map(function(d){
   return '<button class="ds-btn'+(S.range===d?" ds-gold":"")+'" data-ds="range" data-arg="'+d+'">'+d+' days</button>'}).join("")+
  '<button class="ds-btn ds-gold" data-ds="export">Download CSV report</button></div></section>'+faqBlock();
}
/* ---- V42 phase 2: per-service subject detail (scenario + items) ---- */
var SPEC={
"cloud-setup-migration":["Migrate a sample shop workload to the cloud",["Web server","Database","File storage","DNS records"]],
"devops-ci-cd":["Release a sample website safely, step by step",["Website build","API tests","Staging deploy","Production release"]],
"server-hosting-management":["Watch and maintain sample hosting",["Web server","Database server","Mail relay","Backup node"]],
"cloud-cost-optimization":["Find wasted sample cloud spend",["Idle instance","Oversized database","Old snapshots","Unused storage"]],
"backup-disaster-recovery":["Prove a sample restore actually works",["Daily backup","Database snapshot","File archive","Restore point"]],
"container-kubernetes-support":["Scale a sample container cluster",["Web pods","API pods","Worker pods","Ingress"]],
"site-reliability-engineering-sre":["Keep a sample service reliable",["API latency","Error budget","On-call rota","Incident channel"]],
"ethical-hacking-security-testing":["Authorised test of a fictional sample target",["Login page","Admin panel","API endpoint","File upload"]],
"website-security-hardening":["Harden a sample business website",["HTTPS headers","Login protection","Software updates","Backups"]],
"vulnerability-assessment":["Prioritise sample weaknesses by risk",["Outdated plugin","Weak password policy","Open port","Missing patch"]],
"security-monitoring-soc-support":["Triage sample security alerts",["Failed logins","Unusual traffic","Malware alert","New device"]],
"incident-response-planning":["Tabletop sample incident, who does what",["Detect","Contain","Eradicate","Recover"]],
"identity-access-management":["Control who can access what",["Admin role","Editor role","Viewer role","Support role"]],
"privacy-compliance-readiness":["Review sample data use (not legal advice)",["Contact form data","Order records","Analytics cookies","Email list"]],
"security-awareness-training":["Teach the team to spot sample attacks",["Phishing email","Password reuse","Suspicious link","Unknown USB device"]],
"robotics-automation":["Run a sample robot cell in the browser",["Robot arm","Gripper","Conveyor","Safety sensor"]],
"control-systems":["Operate a sample machine control panel",["Temperature loop","Pressure gauge","Motor drive","Alarm relay"]],
"industrial-automation-concept":["Plan a sample production line",["Filling station","Labelling station","Inspection camera","Packing station"]],
"warehouse-automation":["Route sample warehouse picking",["Picking robot","Shelf scanner","Packing bench","Charging dock"]],
"drone-software-mission-planning":["Plan a rule-compliant sample drone mission",["Take-off point","Survey waypoint","Photo point","Return home"]],
"computer-vision-for-robotics":["Help a sample robot see and decide",["Camera feed","Object detector","Conveyor item","Reject bin"]],
"human-machine-interface-hmi":["Operator screen for a sample machine",["Start panel","Speed control","Alarm banner","Recipe selector"]],
"digital-twin-for-machines":["Mirror a sample machine in its twin",["Motor twin","Pump twin","Temperature twin","Vibration twin"]],
"iot-dashboard":["All sample devices on one screen",["Temperature sensor","Humidity sensor","Door sensor","Energy meter"]],
"embedded-systems-concept":["Controller inside a sample small device",["Controller board","Temperature probe","Relay output","Display module"]],
"smart-home-building-automation":["Control a sample smart room",["Living room lights","Thermostat","Door lock","Curtain motor"]],
"sensor-data-collection":["Measure and send sample readings",["Temperature","Humidity","Air quality","Water level"]],
"wearable-health-device-software":["Sample wearable trends (no medical claim)",["Step count","Heart-rate trend","Sleep trend","Battery"]],
"edge-computing":["Process sample data close to the device",["Camera node","Gateway","Local processor","Cloud sync"]],
"iot-security-review":["Review sample connected-device risks",["Smart camera","Router","Sensor hub","Firmware version"]],
"ar-product-viewer":["Place sample products in your room view",["Chair model","Table model","Lamp model","Sofa model"]],
"vr-training-experience":["Practise safely in a sample virtual scene",["Safety briefing scene","Equipment scene","Emergency scene","Assessment scene"]],
"virtual-showroom-tour":["Tour a sample showroom remotely",["Entrance","Product wall","Demo corner","Checkout desk"]],
"mixed-reality-work-tools":["Digital guidance over sample real work",["Step 1 overlay","Step 2 overlay","Warning overlay","Checklist overlay"]],
"3d-product-configurator":["Change colours, parts and options live",["Frame","Fabric","Legs","Cushions"]],
"spatial-computing-prototype":["Interfaces in the space around you",["Floating panel","Anchor point","Gesture zone","Shared screen"]],
"2d-3d-game-prototype":["Test the core sample game idea",["Hero character","Coin pickup","Enemy patrol","Level gate"]],
"mobile-game-development":["A sample game experience for phones",["Daily level","Coin shop (example)","Lives","Reward wheel"]],
"gamification-for-business":["Points, badges and challenges that engage",["Points","Badges","Leaderboard","Weekly challenge"]],
"interactive-simulation-serious-game":["Practise decisions in a workflow scenario",["Scenario start","Decision point","Outcome","Debrief"]],
"game-ui-ux":["Menu, HUD and player-flow design",["Main menu","HUD","Pause screen","Settings screen"]],
"multiplayer-live-game-backend":["Lobby and live match state (example)",["Lobby","Match room","Player list","Live score"]],
"blockchain-prototype-proof-of-concept":["Prove a sample ledger concept safely",["Sample block A","Sample block B","Transaction record","Verification step"]],
"smart-contract-development-support":["Condition-based sample contract states",["Draft terms","Condition check","Release step","Audit review"]],
"nft-digital-collectible-platform":["Browse a sample collectible gallery",["Artwork one","Artwork two","Artwork three","Artwork four"]],
"web3-wallet-integration":["Connect a sample wallet — never a seed phrase",["Wallet address (example)","Network choice","Signature request","Session"]],
"token-loyalty-system":["Earn and redeem sample loyalty points",["Welcome points","Purchase points","Referral points","Reward catalogue"]],
"fintech-app-prototype":["Wallet and transfer experience design",["Main balance","Savings pocket","Bill payment","Card controls"]],
"vfx-visual-technology":["Before/after illustrative visual effects grade",["Sky replacement","Clean-up plate","Glow effect","Final grade"]],
"video-editing-post-production":["Cut a sample video on the timeline",["Opening clip","Interview clip","B-roll clip","Closing clip"]],
"motion-graphics-animation":["Animate a sample title and logo",["Logo reveal","Title card","Lower third","End screen"]],
"3d-modeling-product-visualization":["Present a sample product in 3D",["Front view","Side view","Detail view","Studio scene"]],
"cinematography-virtual-production-support":["Plan sample shots and virtual backgrounds",["Wide shot","Close-up","Virtual backdrop","Lighting plan"]],
"photo-retouching-compositing":["Retouch and composite a sample photo",["Skin clean-up","Background swap","Colour balance","Final export"]],
"audio-podcast-production-tools":["Edit a sample podcast episode",["Intro track","Voice track","Music bed","Outro track"]],
"ai-media-workflow":["AI draft to human review to publish",["AI draft","Rights check","Human review","Publish step"]],
"ui-ux-design":["Tap through a clickable sample prototype",["Home screen","Product screen","Checkout screen","Profile screen"]],
"ux-research-usability-testing":["Watch sample users attempt tasks",["Find a product","Complete checkout","Change settings","Contact support"]],
"design-system-brand-ui-kit":["One kit of colour, type and components",["Colour tokens","Type scale","Buttons","Form fields"]],
"product-strategy-mvp-design":["Decide the smallest valuable version",["Core feature","Nice-to-have","Later idea","Success measure"]],
"interaction-motion-design":["Micro-interactions that give feedback",["Button press","Page transition","Loading state","Success tick"]],
"inclusive-accessible-design":["Design usable by more people",["Colour contrast","Keyboard flow","Focus order","Text size"]],
"it-support-help-desk":["Report, prioritise and resolve sample issues",["Printer not working","Email login problem","Slow computer","Software install request"]],
"managed-website-app-care":["Monthly sample care for a website",["Software updates","Backup check","Health scan","Care report"]],
"system-monitoring-uptime-watch":["Watch sample services and alert early",["Website","API service","Database","Email service"]],
"network-setup-support":["Plan a sample office network",["Router","Wi-Fi access points","Switch","Cabling plan"]],
"device-workplace-it-setup":["Prepare sample workplace devices",["Laptop setup","Monitor and dock","Accounts","Security settings"]],
"software-license-asset-management":["Track sample devices and licences",["Laptop fleet","Office licences","Design licences","Server licences"]],
"customer-inquiry-project-intake-system":["Inquiry to reference to owner review",["New inquiry","Reference issued","Owner review","Status tracking"]],
"technology-consulting":["Choose technology with clear reasons",["Current tools","Pain points","Options review","Recommendation"]],
"digital-transformation-planning":["Manual work to digital system, in steps",["Paper records","Spreadsheet stage","System stage","Automation stage"]],
"project-feasibility-assessment":["Check possibility, risk and needs",["Scope clarity","Budget fit","Timeline fit","Risk level"]],
"technical-training-workshops":["Hands-on sample team training",["Lesson one","Guided exercise","Team task","Review session"]],
"ai-automation-training":["Use AI tools safely and effectively",["Prompt basics","Safe data habits","Automation exercise","Review checklist"]],
"research-prototype-lab":["Validate ideas with small experiments",["Hypothesis","Small experiment","Measured result","Next decision"]],
"vendor-tool-selection-support":["Compare sample tools fairly",["Tool A","Tool B","Tool C","Decision criteria"]],
"smart-city-technology-concepts":["City services on one sample dashboard",["Traffic flow","Street lighting","Waste collection","Public notices"]],
"green-climate-tech-software":["Understand sample energy and emissions",["Electricity use","Solar generation","Water use","Emissions estimate"]],
"space-satellite-data-applications":["Satellite/map data concepts — no space claim",["Map layer","Weather layer","Land-use layer","Change detection"]],
"quantum-computing-readiness-education":["Learn quantum concepts — research only",["Qubit idea","Superposition","Entanglement","Readiness path"]],
"bioinformatics-health-tech-software":["Research data workflow — experts required",["Sample dataset","Quality check","Analysis step","Review step"]],
"autonomous-systems-research":["Safe research concepts, human in control",["Sensor input","Decision logic","Safety limits","Human override"]],
"healthtech-hospital-clinic-management-system":["Run a sample clinic day: queue, visits, beds",["Outpatient queue","Doctor schedule","Bed occupancy","Pharmacy counter"]],
"healthtech-telemedicine-platform":["Book and join a sample video visit — no medical advice",["Video visit slot","Waiting room","Visit summary","Follow-up reminder"]],
"healthtech-pharmacy-inventory-pos":["Sell sample medicine stock with expiry watch",["Paracetamol 500mg (example)","Vitamin C (example)","ORS sachets (example)","Antiseptic (example)"]],
"healthtech-patient-appointment-records-portal":["Patient books, tracks and views sample records",["Upcoming appointment","Lab report (example)","Prescription copy","Visit history"]],
"fintech-digital-banking-app-prototype":["Sample banking app — no real money or account",["Main account (example)","Savings pocket","Bill payment","Card controls"]],
"fintech-microfinance-loan-management":["Track sample group loans and instalments",["Group A loan","Group B loan","Weekly instalment","Overdue watch"]],
"fintech-payment-gateway-integration":["Sample checkout payment flow — no real payment",["Card payment (example)","Mobile wallet (example)","Bank transfer (example)","Refund step"]],
"fintech-fraud-detection-dashboard":["Review sample fraud alerts and risk scores",["Unusual location alert","High-value alert","Repeated attempt alert","Device change alert"]],
"edtech-learning-management-system-lms":["Courses, lessons and learner progress",["Mathematics course","English course","Science course","Computer course"]],
"edtech-online-course-exam-platform":["Enrol, learn and sit a sample exam",["Course enrolment","Video lesson","Sample exam","Result sheet"]],
"edtech-school-management-system":["Students, classes, fees and notices",["Class routine","Attendance","Fee collection","Parent notices"]],
"edtech-virtual-classroom-setup":["Live class room with chat and recording",["Live session","Class chat","Whiteboard","Recording library"]],
"govtech-citizen-service-portal":["Citizen applies for a sample public service",["Birth certificate request","Trade licence request","Land record request","Complaint submission"]],
"govtech-digital-document-archive-system":["Scan, index and retrieve sample documents",["Scanned file","Index entry","Search result","Archive box"]],
"govtech-tender-procurement-portal":["Publish and bid on a sample tender",["Tender notice","Bid submission","Evaluation step","Award notice"]],
"govtech-public-grievance-tracking-system":["Report and track a sample public grievance",["Road repair report","Water supply report","Street light report","Waste collection report"]],
"mobility-transport-fleet-tracking-management":["Track sample vehicles on routes",["Truck 01 (example)","Van 02 (example)","Pickup 03 (example)","Motorbike 04 (example)"]],
"mobility-transport-delivery-courier-management":["Parcel booking to doorstep delivery",["Parcel booking","Pickup step","Sorting hub","Doorstep delivery"]],
"mobility-transport-warehouse-management-system":["Receive, store, pick and dispatch sample stock",["Goods receiving","Shelf location","Picking list","Dispatch gate"]],
"mobility-transport-route-planning-optimisation":["Plan shorter sample delivery routes",["Route A stops","Route B stops","Fuel estimate","Time window"]],
"energy-climate-solar-plant-monitoring-dashboard":["Watch sample solar generation live",["Panel array A","Panel array B","Inverter status","Battery charge"]],
"energy-climate-energy-usage-analytics":["Understand sample electricity usage",["Factory load","Office load","Peak hour","Monthly trend"]],
"energy-climate-esg-carbon-reporting":["Build a sample carbon report",["Scope 1 emissions","Scope 2 emissions","Waste record","Water record"]],
"energy-climate-smart-meter-data-platform":["Collect sample smart-meter readings",["Meter 001 (example)","Meter 002 (example)","Daily reading","Tamper alert"]],
"telecom-isp-billing-customer-portal":["Customer plans, bills and payments (example)",["Home plan 20 Mbps","Home plan 50 Mbps","Business plan","Monthly bill"]],
"telecom-network-monitoring-system":["Monitor sample network links and uptime",["Core router","Distribution switch","Fibre link","Wireless link"]],
"telecom-hotspot-voucher-management":["Create and redeem sample Wi-Fi vouchers",["1-hour voucher","1-day voucher","7-day voucher","Monthly voucher"]],
"telecom-tower-site-asset-tracking":["Track sample tower site assets",["Tower structure","Generator","Battery bank","Antenna set"]],
"consumer-products-smart-device-companion-app":["Control sample smart-home devices",["Smart light","Smart fan","Smart plug","Door sensor"]],
"consumer-products-iot-device-management-platform":["Manage a fleet of sample IoT devices",["Device group A","Device group B","Offline device","Battery watch"]],
"consumer-products-firmware-update-system":["Roll out a sample firmware update safely",["Version 1.2 (example)","Beta group","Staged rollout","Rollback plan"]],
"consumer-products-product-support-warranty-portal":["Register warranty and raise sample support",["Warranty registration","Support ticket","Service centre","Spare part request"]],
"developer-platform-api-platform-developer-portal":["API keys, docs and usage for developers",["API key (example)","Rate limit","Usage chart","API reference"]],
"developer-platform-cloud-cost-optimisation":["Find sample cloud cost savings",["Compute cost","Storage cost","Idle resource","Savings suggestion"]],
"developer-platform-ci-cd-pipeline-setup":["Build, test and deploy sample code",["Build step","Test step","Stage step","Deploy step"]],
"developer-platform-observability-log-platform":["Search sample logs and trace errors",["Error log","Warning log","Trace view","Alert rule"]],
"semiconductor-hardware-pcb-design-support":["Plan a sample PCB from schematic to fab",["Schematic","Board layout","Bill of materials","Fabrication file"]],
"semiconductor-hardware-embedded-firmware-development":["Write and flash sample device firmware",["Sensor driver","Motor control","OTA update","Debug log"]],
"semiconductor-hardware-hardware-testing-qa-system":["Test sample boards and record results",["Power test","Signal test","Burn-in test","Final inspection"]],
"semiconductor-hardware-component-inventory-management":["Track sample electronic components",["Microcontroller stock","Resistor stock","Capacitor stock","Connector stock"]],
"agritech-smart-farm-monitoring":["Watch sample farm sensors and conditions",["Soil moisture","Temperature","Rain gauge","Water level"]],
"agritech-fish-pond-management-system":["Manage a sample fish pond day to day",["Feeding schedule","Water quality","Fish growth","Harvest plan"]],
"agritech-crop-advisory-weather-alerts":["Weather alerts and sample crop advice",["Rain alert","Heat alert","Pest watch","Fertiliser timing"]],
"agritech-food-supply-chain-tracking":["Track sample food from farm to buyer",["Harvest lot","Cold storage","Transport step","Buyer delivery"]],
"proptech-property-listing-rental-platform":["Browse sample rental listings",["2-bed flat (example)","3-bed flat (example)","Shop space (example)","Office space (example)"]],
"proptech-construction-project-management":["Track a sample construction project",["Foundation stage","Structure stage","Finishing stage","Handover stage"]],
"proptech-building-maintenance-system":["Raise and resolve sample maintenance jobs",["Lift service","Water pump repair","Electrical check","Cleaning schedule"]],
"proptech-land-plot-management":["Manage sample land plots and documents",["Plot A record","Plot B record","Mutation status","Tax record"]],
"retailtech-retail-pos-inventory-system":["Sell sample products and watch stock levels",["Rice 5kg (example)","Cooking oil 1L (example)","Tea pack (example)","Soap bar (example)"]],
"retailtech-wholesale-order-management":["Wholesale orders from quote to dispatch",["Bulk order A","Bulk order B","Delivery challan","Payment due watch"]],
"retailtech-loyalty-campaign-platform":["Reward sample customers with points and offers",["Gold member","Silver member","Points balance","Campaign offer"]],
"retailtech-price-comparison-platform":["Compare sample prices across sellers",["Seller A price","Seller B price","Seller C price","Best deal watch"]],
"media-entertainment-video-streaming-platform":["Browse and play sample videos",["Documentary (example)","Drama series (example)","Kids show (example)","Live event (example)"]],
"media-entertainment-creator-membership-platform":["Fans join sample membership tiers",["Free tier","Supporter tier","Premium tier","Exclusive post"]],
"media-entertainment-content-management-scheduling":["Plan and schedule sample content",["Video post","Photo post","Story post","Live session"]],
"media-entertainment-digital-asset-management":["Organise sample media files and rights",["Video master","Photo set","Audio track","Licence record"]],
"spacetech-satellite-imagery-analytics":["Analyse satellite images",["Crop area image","Coastline image","City growth image","Flood watch image"]],
"spacetech-ground-station-data-dashboard":["Watch satellite passes and data",["Pass schedule","Antenna status","Data download","Signal quality"]],
"spacetech-orbital-tracking-visualisation":["Track orbits — visualisation",["Satellite A (example)","Satellite B (example)","Debris watch","Ground track"]],
"spacetech-remote-sensing-reports":["Build sample land and water reports",["Land use report","Water body report","Vegetation report","Change detection"]],
"biotech-laboratory-information-system":["Run a sample laboratory workflow",["Sample intake","Test queue","Result entry","Report release"]],
"biotech-bioinformatics-data-pipeline":["Process sample sequence data step by step",["Raw reads (example)","Quality check","Alignment step","Variant summary"]],
"biotech-sample-specimen-tracking":["Track sample specimens from intake to storage",["Specimen A (example)","Specimen B (example)","Cold storage","Chain of custody"]],
"biotech-research-data-management":["Organise sample research datasets",["Dataset A","Dataset B","Metadata record","Access request"]],
"advanced-manufacturing-factory-production-dashboard":["Watch sample production lines live",["Line 1 output","Line 2 output","Shift target","Downtime watch"]],
"advanced-manufacturing-machine-monitoring-alerts":["Monitor sample machines and alerts",["CNC machine","Packing machine","Compressor","Conveyor belt"]],
"advanced-manufacturing-quality-inspection-system":["Inspect sample products and record defects",["Visual check","Dimension check","Defect log","Rework queue"]],
"advanced-manufacturing-maintenance-management-system":["Plan sample machine maintenance",["Preventive service","Breakdown job","Spare parts","Service history"]],
"smart-city-smart-city-operations-dashboard":["City operations at a glance — sample data",["Traffic flow","Utility status","Public reports","Emergency watch"]],
"smart-city-traffic-monitoring-system":["Monitor sample road traffic",["Main road junction","Bridge approach","Market street","School zone"]],
"smart-city-waste-collection-management":["Plan sample waste collection routes",["Route A bins","Route B bins","Truck schedule","Missed pickup"]],
"smart-city-street-lighting-control-system":["Control sample street lights",["Main road lights","Park lights","Market lights","Bridge lights"]],
"research-innovation-research-project-platform":["Manage sample research projects",["Project Alpha","Project Beta","Milestone plan","Funding watch"]],
"research-innovation-experiment-data-management":["Record sample experiment data",["Experiment 01","Experiment 02","Measurement set","Result note"]],
"research-innovation-quantum-readiness-education":["Learn quantum basics with sample lessons",["Qubit lesson","Superposition lesson","Entanglement lesson","Quantum careers"]],
"research-innovation-innovation-lab-management":["Book sample lab equipment and space",["3D printer","Electronics bench","Meeting room","Prototype shelf"]],
"digital-marketing-seo-content-growth-system":["Grow sample search traffic with content",["Keyword plan","Blog article","Landing page","Backlink watch"]],
"digital-marketing-social-media-management":["Schedule sample social posts",["Facebook post (example)","Instagram post (example)","Video short (example)","Community reply"]],
"digital-marketing-ads-campaign-dashboard":["Track sample ad campaigns and spend",["Search campaign","Social campaign","Video campaign","Retargeting"]],
"digital-marketing-whatsapp-business-automation":["Sample business messaging flows — nothing is sent",["Welcome message","Order update","Appointment reminder","Support reply"]],
"brand-content-brand-identity-design":["Build a sample brand identity system",["Logo concept","Colour palette","Typography","Brand guidelines"]],
"brand-content-content-production-system":["Produce sample content from brief to publish",["Article draft","Video script","Design asset","Publish step"]],
"brand-content-multilingual-localisation":["Localise sample content into other languages",["English source","Bengali version","Arabic version","Spanish version"]],
"brand-content-pitch-deck-company-profile":["Build a sample pitch deck and profile",["Company story","Services slide","Market slide","Contact slide"]],
"business-operations-erp-business-management-suite":["Run sample company operations in one suite",["Inventory module","Sales module","Purchase module","Reports module"]],
"business-operations-accounting-invoice-software":["Create sample invoices and track payments",["Invoice 001 (example)","Invoice 002 (example)","Expense record","Tax summary"]],
"business-operations-crm-sales-pipeline":["Move sample deals through the pipeline",["New lead","Qualified lead","Proposal sent","Deal won"]],
"business-operations-document-digitisation-archive":["Digitise and archive sample documents",["Scanned contract","Indexed file","Search result","Archive box"]],
"hrtech-recruitment-job-portal":["Post sample jobs and review applications",["Sales executive (example)","Computer operator (example)","Driver (example)","Accountant (example)"]],
"hrtech-hr-payroll-management":["Sample payroll run — no real salary payment",["Employee record","Salary sheet","Deduction record","Payslip (example)"]],
"hrtech-attendance-leave-system":["Track sample attendance and leave",["Daily attendance","Leave request","Overtime record","Monthly summary"]],
"hrtech-employee-training-platform":["Train sample employees with courses",["Safety course","Computer course","Customer care","Leadership basics"]],
"legaltech-case-matter-management":["Manage sample legal cases and hearings",["Case file A","Case file B","Hearing date","Client update"]],
"legaltech-contract-document-automation":["Generate sample contract documents",["Service agreement","Rental agreement","NDA template","Employment letter"]],
"legaltech-compliance-tracking-system":["Track sample compliance deadlines",["Licence renewal","Tax filing","Audit task","Policy review"]],
"legaltech-registration-trademark-support":["Sample registration and trademark steps",["Name clearance","Application draft","Filing step","Certificate watch"]]
};
function spec(sv){return SPEC[sv.slug]||[sv.concept,S.features]}
function items(sv){return spec(sv)[1]}
function itemVal(sv,i){return 40+((slugHash(sv.slug)+i*17)%55)}
function scenarioBar(sv){return '<p class="ds-muted ds-scenario">Workflow scenario: '+E(spec(sv)[0])+
 ' · Interactive view with illustrative data; your project runs on your real data after owner review.</p>'}

function cloudBody(sv){
 var it=items(sv);
 if(S.page===0)return hero(sv,"Run pipeline","page1")+scenarioBar(sv)+
  '<section class="ds-sec"><div class="ds-grid">'+
  [["Uptime (example)","99.9%"],["Deploys this week",12+S.stage],["Monthly cost (example)",money(184)],
   ["Open checks",it.filter(function(x){return !S.checked[x]}).length]]
   .map(function(m){return '<article class="ds-card"><span class="ds-chip">'+m[0]+'</span><h3>'+m[1]+'</h3></article>'}).join("")+
  '</div><h3>Workload</h3>'+it.map(function(x,i){
   return '<div class="ds-line"><span><b>'+E(x)+'</b> · load '+itemVal(sv,i)+'%'+
    (S.checked[x]?" · ✓ checked":"")+'</span>'+
    '<button class="ds-btn" data-ds="checkitem" data-arg="'+E(x)+'">'+(S.checked[x]?"Checked ✓":"Run check")+'</button></div>'}).join("")+'</section>';
 if(S.page===1){
  var stages=["Build","Test","Stage","Deploy"];
  return '<section class="ds-sec"><h2>Release pipeline (example)</h2>'+scenarioBar(sv)+
   '<div class="ds-grid">'+stages.map(function(st,i){
    return '<article class="ds-stage'+(S.stage>i?" done":S.stage===i?" now":"")+'"><span class="ds-chip">Step '+(i+1)+
     '</span><h3>'+st+'</h3><p>'+(S.stage>i?"✓ Completed (example)":S.stage===i?"Ready to run":"Waiting")+'</p></article>'}).join("")+'</div>'+
   '<div class="ds-row"><button class="ds-btn ds-gold" data-ds="runstage">'+
    (S.stage>=4?"Pipeline complete ✓":"Run next step")+'</button>'+
   '<button class="ds-btn" data-ds="runall">Run all steps</button>'+
   '<button class="ds-btn" data-ds="resetpipe">Reset pipeline</button></div>'+
   (S.pipeLog.length?S.pipeLog.map(function(l){return '<div class="ds-line"><span>'+E(l)+'</span></div>'}).join("")
    :'<p>No pipeline runs yet in this service view.</p>')+'</section>';
 }
 if(S.page===2){
  var list=it.filter(function(x){return x.toLowerCase().indexOf(S.search.toLowerCase())>-1});
  return '<section class="ds-sec"><h2>Resources (example)</h2>'+
   '<label class="ds-lab">Search<input id="dsSearch" type="search" value="'+E(S.search)+'" placeholder="Search resources"></label>'+
   list.map(function(x){var r=S.replicas[x]||2;
    return '<div class="ds-line"><span><b>'+E(x)+'</b> · replicas '+r+
     (S.restarted[x]?" · restarted ✓":"")+'</span>'+
     '<button class="ds-btn" data-ds="scale" data-arg="'+E(x)+':-1">Scale −</button>'+
     '<button class="ds-btn" data-ds="scale" data-arg="'+E(x)+':1">Scale +</button>'+
     '<button class="ds-btn" data-ds="restart" data-arg="'+E(x)+'">Restart</button></div>'}).join("")+'</section>';
 }
 return '<section class="ds-sec"><h2>Reports (example)</h2><p>Last '+S.range+
  ' days: deploys '+(12+S.stage)+', sample cost '+money(S.range*6)+', uptime 99.9% (example).</p>'+
  '<div class="ds-row">'+[7,30,90].map(function(d){
   return '<button class="ds-btn'+(S.range===d?" ds-gold":"")+'" data-ds="range" data-arg="'+d+'">'+d+' days</button>'}).join("")+
  '<button class="ds-btn ds-gold" data-ds="export">Download CSV report</button></div></section>'+faqBlock();
}
function cyberBody(sv){
 var it=items(sv),sevs=["High","Medium","Low","Medium"];
 if(S.page===0){
  var list=it.map(function(x,i){return {x:x,sev:sevs[i]}})
   .filter(function(f){return S.sevFilter==="All"||f.sev===S.sevFilter});
  return hero(sv,"Open checklist","page1")+scenarioBar(sv)+
   '<section class="ds-sec"><h2>Findings (fictional sample)</h2>'+
   '<div class="ds-row"><button class="ds-btn ds-gold" data-ds="scan">'+
    (S.scanned?"Re-run sample scan":"Run sample scan")+'</button>'+
   ["All","High","Medium","Low"].map(function(f){
    return '<button class="ds-btn'+(S.sevFilter===f?" ds-gold":"")+'" data-ds="sevfilter" data-arg="'+f+'">'+f+'</button>'}).join("")+'</div>'+
   (S.scanned?list.map(function(f){
     return '<div class="ds-line"><span><b>'+E(f.x)+'</b> · <span class="ds-sev '+f.sev+'">'+f.sev+'</span>'+
      (S.resolved[f.x]?" · ✓ resolved (example)":"")+'</span>'+
      '<button class="ds-btn" data-ds="resolve" data-arg="'+E(f.x)+'">'+
      (S.resolved[f.x]?"Reopen":"Mark resolved")+'</button></div>'}).join("")
    :'<p>Run the sample scan to list fictional findings. No real system is tested.</p>')+'</section>';
 }
 if(S.page===1){
  var done=it.filter(function(x){return S.checks[x]}).length;
  return '<section class="ds-sec"><h2>Hardening checklist (example)</h2><p>Progress: '+done+'/'+it.length+
   ' ('+Math.round(done/it.length*100)+'%)</p>'+
   it.map(function(x){return '<div class="ds-line"><span>'+(S.checks[x]?"✓ ":"○ ")+E(x)+'</span>'+
    '<button class="ds-btn" data-ds="checktoggle" data-arg="'+E(x)+'">'+(S.checks[x]?"Undo":"Mark done")+'</button></div>'}).join("")+
   '<button class="ds-btn ds-gold" data-ds="page" data-arg="3">See report</button></section>';
 }
 if(S.page===2){
  var acts=["View","Edit","Admin"];
  return '<section class="ds-sec"><h2>Access matrix (example)</h2>'+scenarioBar(sv)+
   it.map(function(role){return '<div class="ds-line"><span><b>'+E(role)+'</b></span>'+
    acts.map(function(a){var k=role+":"+a,on=S.perms[k];
     return '<button class="ds-btn'+(on?" ds-gold":"")+'" data-ds="perm" data-arg="'+E(k)+'">'+a+(on?" ✓":"")+'</button>'}).join("")+
    '</div>'}).join("")+'<p class="ds-muted">Least-privilege sample: grant only what each role needs.</p></section>';
 }
 var res=it.filter(function(x){return S.resolved[x]}).length;
 return '<section class="ds-sec"><h2>Report (example)</h2><p>Findings resolved '+res+'/'+it.length+
  ' · checklist '+it.filter(function(x){return S.checks[x]}).length+'/'+it.length+' done.</p>'+
  '<button class="ds-btn ds-gold" data-ds="export">Download CSV report</button>'+
  '<h3>Spot the phish (sample quiz)</h3><p>An email says “Urgent: verify your password at this link now.” What do you do?</p>'+
  '<div class="ds-row"><button class="ds-btn" data-ds="quiz" data-arg="wrong">Click and enter password</button>'+
  '<button class="ds-btn" data-ds="quiz" data-arg="right">Do not click — report it</button></div>'+
  (S.quiz?'<p class="ds-ok">'+E(S.quiz)+'</p>':"")+'</section>'+faqBlock();
}
function robotBody(sv){
 var it=items(sv);
 if(S.page===0)return hero(sv,"Open telemetry","page1")+scenarioBar(sv)+
  '<section class="ds-sec"><h2>Control panel — no real hardware connected</h2>'+
  ["Base joint","Shoulder joint","Elbow joint"].map(function(j,i){
   return '<label class="ds-lab">'+j+': <b id="dsJointVal'+i+'">'+S.joints[i]+'°</b>'+
    '<input id="dsJoint'+i+'" type="range" min="0" max="180" step="1" value="'+S.joints[i]+'"></label>'}).join("")+
  '<p>Position readout: base '+S.joints[0]+'° · shoulder '+S.joints[1]+'° · elbow '+S.joints[2]+
  '° · gripper '+(S.grip?"closed":"open")+' · preset '+E(S.preset)+'</p>'+
  '<div class="ds-row"><button class="ds-btn ds-gold" data-ds="grip">'+(S.grip?"Open gripper":"Close gripper")+'</button>'+
  ["Home","Pick","Place"].map(function(p){return '<button class="ds-btn" data-ds="preset" data-arg="'+p+'">Move to '+p+'</button>'}).join("")+
  '</div></section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Telemetry</h2>'+scenarioBar(sv)+
  it.map(function(x,i){var v=(itemVal(sv,i)+S.tele*7)%100;
   return '<div class="ds-bar"><span>'+E(x)+'</span><i style="width:'+v+'%"></i><b>'+v+'%</b></div>'}).join("")+
  '<p>Cycles completed (example): '+S.cycles+'</p>'+
  '<div class="ds-row"><button class="ds-btn ds-gold" data-ds="runcycle">Run one cycle</button>'+
  '<button class="ds-btn" data-ds="refreshtele">Refresh telemetry</button></div></section>';
 if(S.page===2)return '<section class="ds-sec"><h2>Task queue (example)</h2>'+
  '<label class="ds-lab">New task<input id="dsTaskIn" type="text" placeholder="e.g. Move box to shelf B"></label>'+
  '<div class="ds-row"><button class="ds-btn ds-gold" data-ds="addtask">Add task</button>'+
  '<button class="ds-btn" data-ds="runtask">Run next task</button>'+
  '<button class="ds-btn" data-ds="cleartasks">Clear completed</button></div>'+
  (S.tasks.length?S.tasks.map(function(t,i){
    return '<div class="ds-line"><span>'+(t.done?"✓ ":"○ ")+E(t.name)+'</span>'+
     '<button class="ds-btn" data-ds="deltask" data-arg="'+i+'">Remove</button></div>'}).join("")
   :'<p>Queue is empty. Add a sample task above.</p>')+'</section>';
 return '<section class="ds-sec"><h2>Safety</h2>'+
  '<p>Status: '+(S.estop?"⛔ E-STOP active — motion halted in this view — no real hardware connected":"✓ Ready in this view — no real hardware connected")+'</p>'+
  '<div class="ds-row"><button class="ds-btn ds-gold" data-ds="estop">'+(S.estop?"E-stop active":"Press E-STOP")+'</button>'+
  '<button class="ds-btn" data-ds="resetestop">Reset after check</button></div>'+
  Object.keys(S.interlocks).map(function(k){
   return '<div class="ds-line"><span>Interlock: '+k+'</span>'+
    '<button class="ds-btn" data-ds="interlock" data-arg="'+k+'">'+(S.interlocks[k]?"On":"Off")+'</button></div>'}).join("")+
  '<p class="ds-muted">Real machinery needs certified safety design and human supervision.</p></section>';
}
function iotBody(sv){
 var it=items(sv);
 if(S.page===0)return hero(sv,"View sensors","page1")+scenarioBar(sv)+
  '<section class="ds-sec"><h2>Devices (example)</h2>'+
  it.map(function(x,i){var on=S.devices[x]!==false;
   return '<div class="ds-line"><span><b>'+E(x)+'</b> · '+(on?"online":"offline")+' · signal '+itemVal(sv,i)+'%</span>'+
    '<button class="ds-btn" data-ds="device" data-arg="'+E(x)+'">'+(on?"Turn off":"Turn on")+'</button></div>'}).join("")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Sensor readings</h2>'+
  it.map(function(x,i){var v=(itemVal(sv,i)+S.simulate*9)%100;
   return '<div class="ds-bar"><span>'+E(x)+'</span><i style="width:'+v+'%"></i><b>'+v+'</b></div>'}).join("")+
  '<button class="ds-btn ds-gold" data-ds="simulate">Simulate new reading</button>'+
  '<p class="ds-muted">Simulated values only — no real device is connected.</p></section>';
 if(S.page===2)return '<section class="ds-sec"><h2>Automation rules (example)</h2>'+
  '<label class="ds-lab">When reading goes above: <b id="dsThreshVal">'+S.threshold+'</b>'+
  '<input id="dsThresh" type="range" min="0" max="100" step="1" value="'+S.threshold+'"></label>'+
  '<label class="ds-lab">Then<select id="dsRuleAct"><option>Send alert</option><option>Turn device off</option><option>Log event</option></select></label>'+
  '<button class="ds-btn ds-gold" data-ds="addrule">Add rule</button>'+
  (S.rules.length?S.rules.map(function(r,i){
    return '<div class="ds-line"><span>Above '+r.t+' → '+E(r.a)+'</span>'+
     '<button class="ds-btn" data-ds="delrule" data-arg="'+i+'">Delete rule</button></div>'}).join("")
   :'<p>No rules yet. Add a sample rule above.</p>')+'</section>';
 return '<section class="ds-sec"><h2>Alerts (example)</h2>'+
  it.map(function(x,i){return '<div class="ds-line"><span>'+(S.acked[x]?"✓ ":"● ")+E(x)+
    ' reading '+(itemVal(sv,i)+S.simulate*9)%100+'</span>'+
    (S.acked[x]?"":'<button class="ds-btn" data-ds="ack" data-arg="'+E(x)+'">Acknowledge</button>')+'</div>'}).join("")+
  '<button class="ds-btn ds-gold" data-ds="ackall">Acknowledge all</button></section>';
}
function xrBody(sv){
 var it=items(sv);
 if(S.page===0)return hero(sv,"Open scenes","page1")+scenarioBar(sv)+
  '<section class="ds-sec"><h2>Spatial viewer (concept)</h2>'+
  '<div class="ds-viewer"><img src="'+svcImg(sv)+'" alt="'+E(sv.name)+' sample spatial visual" '+
   'style="transform:rotateY('+S.angle+'deg) scale('+(S.zoom/100)+')"></div>'+
  '<label class="ds-lab">Rotate: <b id="dsAngleVal">'+S.angle+'°</b>'+
  '<input id="dsAngle" type="range" min="-60" max="60" step="1" value="'+S.angle+'"></label>'+
  '<label class="ds-lab">Zoom: <b id="dsZoomVal">'+S.zoom+'%</b>'+
  '<input id="dsZoom" type="range" min="60" max="160" step="1" value="'+S.zoom+'"></label>'+
  '<div class="ds-row">'+it.map(function(x,i){
   return '<button class="ds-btn'+(S.hotspot===i?" ds-gold":"")+'" data-ds="hotspot" data-arg="'+i+'">Hotspot: '+E(x)+'</button>'}).join("")+'</div>'+
  '<p class="ds-ok">Selected: '+E(it[S.hotspot])+' — detail for '+E(sv.name)+'.</p></section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Scenes / tour (example)</h2>'+
  '<p>Scene '+(S.scene+1)+' of '+it.length+': <b>'+E(it[S.scene])+'</b></p>'+
  '<div class="ds-grid">'+it.map(function(x,i){
   return '<article class="ds-card"><img class="ds-prodimg" src="'+imgSrc(POOL[S.cat][i%POOL[S.cat].length])+
    '" alt="'+E(x)+' sample scene"><h3>'+E(x)+'</h3>'+
    '<button class="ds-btn'+(S.scene===i?" ds-gold":"")+'" data-ds="scene" data-arg="'+i+'">Open scene</button></article>'}).join("")+'</div>'+
  '<div class="ds-row"><button class="ds-btn" data-ds="tour" data-arg="-1">← Previous scene</button>'+
  '<button class="ds-btn ds-gold" data-ds="tour" data-arg="1">Next scene →</button></div></section>';
 if(S.page===2){
  var cols=[["Royal Gold","#c9a227"],["Cream","#f3ead2"],["Charcoal","#333333"],["Deep Green","#1f5c3d"]];
  var parts=["Standard","Premium","Deluxe"];
  var est=499+parts.indexOf(S.part)*200;
  return '<section class="ds-sec"><h2>Configure (example)</h2>'+scenarioBar(sv)+
   '<h3>Colour: '+E(S.colour)+'</h3><div class="ds-row">'+cols.map(function(c){
    return '<button class="ds-swatch'+(S.colour===c[0]?" on":"")+'" style="background:'+c[1]+
     '" aria-label="Colour '+c[0]+'" data-ds="colour" data-arg="'+c[0]+'"></button>'}).join("")+'</div>'+
   '<h3>Option: '+E(S.part)+'</h3><div class="ds-row">'+parts.map(function(p){
    return '<button class="ds-btn'+(S.part===p?" ds-gold":"")+'" data-ds="part" data-arg="'+p+'">'+p+'</button>'}).join("")+'</div>'+
   '<p>Sample estimate: <b>'+money(est)+'</b> (illustration only — real work is quotation-only).</p>'+
   '<button class="ds-btn ds-gold" data-ds="enquire" data-arg="'+E(S.colour+" / "+S.part)+'">Add configuration to enquiry</button>'+
   (S.enquiry.length?'<p class="ds-ok">Enquiry list: '+E(S.enquiry.join(", "))+'</p>':"")+'</section>';
 }
 return '<section class="ds-sec"><h2>Settings (example)</h2>'+
  '<label class="ds-lab">Quality<select id="dsQuality">'+
  ["Balanced","High","Performance"].map(function(q){
   return '<option'+(S.xrQuality===q?" selected":"")+'>'+q+'</option>'}).join("")+'</select></label>'+
  '<div class="ds-line"><span>Auto-rotate</span><button class="ds-btn" data-ds="autorotate">'+
   (S.autorotate?"On":"Off")+'</button></div>'+
  Object.keys(S.toggles).map(function(k){
   return '<div class="ds-line"><span>'+k+'</span><button class="ds-btn" data-ds="toggle" data-arg="'+k+'">'+
    (S.toggles[k]?"On":"Off")+'</button></div>'}).join("")+'</section>'+faqBlock();
}
function gameBody(sv){
 var it=items(sv);
 if(S.page===0)return hero(sv,"See levels","page1")+scenarioBar(sv)+
  '<section class="ds-sec"><h2>Playable sample — tap the gold target</h2>'+
  '<p>Score: <b>'+S.score+'</b> · Moves: '+S.moves+' · Level '+S.level+' · Difficulty '+E(S.difficulty)+'</p>'+
  '<div class="ds-targets">'+[0,1,2,3,4,5,6,7,8].map(function(i){
   return '<button class="ds-target'+(S.target===i?" on":"")+'" data-ds="hit" data-arg="'+i+
    '" aria-label="Target cell '+(i+1)+'">'+(S.target===i?"◆":"·")+'</button>'}).join("")+'</div>'+
  '<div class="ds-row"><button class="ds-btn" data-ds="resetgame">Reset game</button>'+
  '<button class="ds-btn ds-gold" data-ds="page" data-arg="2">Leaderboard</button></div></section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Levels (example)</h2>'+
  it.map(function(x,i){return '<div class="ds-line"><span><b>Level '+(i+1)+': '+E(x)+'</b>'+
   (S.level===i+1?" · current":"")+'</span>'+
   '<button class="ds-btn" data-ds="level" data-arg="'+(i+1)+'">Play level '+(i+1)+'</button></div>'}).join("")+'</section>';
 if(S.page===2){
  var board=S.board.slice().sort(function(a,b){return b[1]-a[1]});
  return '<section class="ds-sec"><h2>Leaderboard (example)</h2>'+
   board.map(function(r,i){return '<div class="ds-line"><span>#'+(i+1)+' '+E(r[0])+'</span><b>'+r[1]+' pts</b></div>'}).join("")+
   '<label class="ds-lab">Your name<input id="dsPlayer" type="text" placeholder="Player name"></label>'+
   '<button class="ds-btn ds-gold" data-ds="addscore">Add my score ('+S.score+' pts)</button>'+
   (S.scoreAdded?'<p class="ds-ok">Sample score added to the leaderboard.</p>':"")+'</section>';
 }
 return '<section class="ds-sec"><h2>Settings (example)</h2>'+
  '<label class="ds-lab">Difficulty<select id="dsDifficulty">'+
  ["Easy","Normal","Hard"].map(function(d){
   return '<option'+(S.difficulty===d?" selected":"")+'>'+d+'</option>'}).join("")+'</select></label>'+
  Object.keys(S.toggles).map(function(k){
   return '<div class="ds-line"><span>'+k+'</span><button class="ds-btn" data-ds="toggle" data-arg="'+k+'">'+
    (S.toggles[k]?"On":"Off")+'</button></div>'}).join("")+'</section>'+faqBlock();
}

/* ---- V43 phase 3 bodies ---- */
function finBody(sv){
 var it=items(sv);
 if(S.page===0)return hero(sv,"Make a sample transfer","page1")+scenarioBar(sv)+
  '<section class="ds-sec"><div class="ds-grid">'+
  [["Balance (example)",money(S.balance)],["Loyalty points (example)",480+S.txns.length*10],
   ["Transactions",S.txns.length],["Wallet",S.walletOn?"Connected (example)":"Not connected"]]
   .map(function(m){return '<article class="ds-card"><span class="ds-chip">'+m[0]+'</span><h3>'+m[1]+'</h3></article>'}).join("")+
  '</div><p class="ds-muted">No real money, wallet or crypto is involved — sample figures only.</p>'+
  it.map(function(x,i){return '<div class="ds-line"><span><b>'+E(x)+'</b> · sample value '+money(itemVal(sv,i)*10)+
   (S.finSel===i?" · selected":"")+'</span>'+
   '<button class="ds-btn" data-ds="finsel" data-arg="'+i+'">View</button></div>'}).join("")+
  '<p class="ds-ok">Selected: '+E(it[S.finSel])+' — detail for '+E(sv.name)+'.</p>'+
  '<button class="ds-btn ds-gold" data-ds="wallet">'+(S.walletOn?"Disconnect sample wallet":"Connect sample wallet")+'</button></section>';
 if(S.page===1){
  var fee=Math.max(0.5,S.amount*0.01);
  return '<section class="ds-sec"><h2>Sample transfer / points move</h2>'+scenarioBar(sv)+
   '<p>Balance (example): <b>'+money(S.balance)+'</b> (no real money moves in this view).</p>'+
   '<label class="ds-lab">Recipient (example)<input id="dsRecipient" type="text" value="'+E(S.recipient)+'" placeholder="Recipient name"></label>'+
   '<label class="ds-lab">Amount<input id="dsAmount" type="number" value="'+S.amount+'"></label>'+
   '<div class="ds-row">'+[10,50,100].map(function(a){
    return '<button class="ds-btn'+(S.amount===a?" ds-gold":"")+'" data-ds="quickamt" data-arg="'+a+'">'+money(a)+'</button>'}).join("")+'</div>'+
   '<p id="dsFee">Estimated sample fee: '+money(fee)+' · Total: '+money(S.amount+fee)+'</p>'+
   '<button class="ds-btn ds-gold" data-ds="sendtx">Send sample transfer</button></section>';
 }
 if(S.page===2){
  var list=S.txns.filter(function(t){return (S.txnFilter==="All"||t.dir===S.txnFilter)&&
   t.label.toLowerCase().indexOf(S.search.toLowerCase())>-1});
  return '<section class="ds-sec"><h2>History (example)</h2><div class="ds-row">'+
   ["All","Sent","Received"].map(function(f){
    return '<button class="ds-btn'+(S.txnFilter===f?" ds-gold":"")+'" data-ds="txnfilter" data-arg="'+f+'">'+f+'</button>'}).join("")+
   '<label class="ds-lab ds-inline">Search<input id="dsSearch" type="search" value="'+E(S.search)+'" placeholder="Search history"></label></div>'+
   (list.length?list.map(function(t){return '<div class="ds-line"><span>'+E(t.label)+'</span><b>'+
     (t.dir==="Sent"?"−":"+")+money(t.amt)+'</b></div>'}).join(""):'<p>No sample entries match.</p>')+
   '<button class="ds-btn ds-gold" data-ds="export">Download CSV statement (example)</button></section>';
 }
 return '<section class="ds-sec"><h2>Safety (example)</h2>'+
  '<p class="ds-ok">Never share a seed phrase or password — AICSL will never ask for one.</p>'+
  it.map(function(x){return '<div class="ds-line"><span>'+(S.checks[x]?"✓ ":"○ ")+'Reviewed: '+E(x)+'</span>'+
   '<button class="ds-btn" data-ds="checktoggle" data-arg="'+E(x)+'">'+(S.checks[x]?"Undo":"Mark reviewed")+'</button></div>'}).join("")+
  Object.keys(S.toggles).map(function(k){
   return '<div class="ds-line"><span>'+k+'</span><button class="ds-btn" data-ds="toggle" data-arg="'+k+'">'+
    (S.toggles[k]?"On":"Off")+'</button></div>'}).join("")+'</section>'+faqBlock();
}
function mediaBody(sv){
 var it=items(sv);
 var filt=S.grade==="Natural"?"saturate(1)":S.grade==="Cinematic"?"saturate(1.3) contrast(1.15)":"sepia(.35) saturate(1.2)";
 if(S.page===0)return hero(sv,"Open timeline","page1")+scenarioBar(sv)+
  '<section class="ds-sec"><h2>Before / after (sample grade: '+E(S.grade)+')</h2>'+
  '<div class="ds-viewer"><img id="dsBAImg" src="'+svcImg(sv)+'" alt="'+E(sv.name)+' sample media visual" '+
   'style="filter:grayscale('+(100-S.ba)+'%) '+filt+'"></div>'+
  '<label class="ds-lab">Before ← → After: <b id="dsBAVal">'+S.ba+'%</b>'+
  '<input id="dsBA" type="range" min="0" max="100" step="1" value="'+S.ba+'"></label>'+
  '<div class="ds-row">'+["Natural","Royal Gold","Cinematic"].map(function(g){
   return '<button class="ds-btn'+(S.grade===g?" ds-gold":"")+'" data-ds="grade" data-arg="'+g+'">'+g+' grade</button>'}).join("")+
  '<button class="ds-btn ds-gold" data-ds="playpause">'+(S.playing?"Pause preview":"Play preview")+'</button></div>'+
  '<p>Preview '+(S.playing?"playing":"paused")+' at '+S.playhead+'% (example).</p></section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Timeline (example)</h2>'+scenarioBar(sv)+
  '<div class="ds-timeline">'+it.map(function(x,i){
   var len=S.clipLen[x]||(18+i*6);
   return '<button class="ds-clip'+(S.clipSel===i?" on":"")+'" style="flex:'+len+'" data-ds="clip" data-arg="'+i+'">'+
    E(x)+' · '+len+'s</button>'}).join("")+'</div>'+
  '<p>Selected clip: <b>'+E(it[S.clipSel])+'</b> · length '+(S.clipLen[it[S.clipSel]]||(18+S.clipSel*6))+'s</p>'+
  '<div class="ds-row"><button class="ds-btn" data-ds="trim" data-arg="-2">Trim −2s</button>'+
  '<button class="ds-btn" data-ds="trim" data-arg="2">Extend +2s</button>'+
  '<button class="ds-btn ds-gold" data-ds="playpause">'+(S.playing?"Pause":"Play")+'</button></div>'+
  '<label class="ds-lab">Playhead: <b id="dsPlayVal">'+S.playhead+'%</b>'+
  '<input id="dsPlayhead" type="range" min="0" max="100" step="1" value="'+S.playhead+'"></label>'+
  it.map(function(x){return '<div class="ds-line"><span>Layer: '+E(x)+'</span>'+
   '<button class="ds-btn" data-ds="checktoggle" data-arg="'+E(x)+'">'+(S.checks[x]?"Hidden":"Visible")+'</button></div>'}).join("")+'</section>';
 if(S.page===2)return '<section class="ds-sec"><h2>Render queue (example)</h2>'+
  '<label class="ds-lab">Export preset<select id="dsExportFmt">'+
  ["MP4 · 1080p","MP4 · 4K","WebM · 720p","Audio · WAV"].map(function(f){
   return '<option'+(S.exportFmt===f?" selected":"")+'>'+f+'</option>'}).join("")+'</select></label>'+
  it.map(function(x){return '<div class="ds-line"><span><b>'+E(x)+'</b></span>'+
   '<button class="ds-btn" data-ds="addrender" data-arg="'+E(x)+'">Add to render queue</button></div>'}).join("")+
  '<h3>Queue ('+S.renderQ.length+')</h3>'+
  (S.renderQ.length?S.renderQ.map(function(x,i){
    return '<div class="ds-bar"><span>'+E(x)+'</span><i style="width:'+
     (i===0?S.renderProg:0)+'%"></i><b>'+(i===0?S.renderProg:0)+'%</b></div>'}).join("")
   :'<p>Queue is empty. Add a sample item above.</p>')+
  '<div class="ds-row"><button class="ds-btn ds-gold" data-ds="runrender">Render next (example)</button>'+
  '<button class="ds-btn" data-ds="clearrender">Clear queue</button></div></section>';
 return '<section class="ds-sec"><h2>Deliver (example)</h2>'+scenarioBar(sv)+
  '<p>Preset: <b>'+E(S.exportFmt)+'</b> · grade '+E(S.grade)+' · queue '+S.renderQ.length+' item(s).</p>'+
  '<div class="ds-row"><button class="ds-btn ds-gold" data-ds="export">Download delivery list (CSV)</button>'+
  '<button class="ds-btn" data-ds="request">Request '+E(sv.name)+'</button></div></section>'+featGrid(sv)+faqBlock();
}
function uxBody(sv){
 var it=items(sv);
 var pals=[["Royal Gold","#c9a227","#141007"],["Cream","#f3ead2","#333333"],
  ["Deep Green","#1f5c3d","#ffffff"],["Charcoal","#333333","#f3ead2"]];
 if(S.page===0)return hero(sv,"Open research","page1")+scenarioBar(sv)+
  '<section class="ds-sec ds-mobilewrap"><div><h2>Clickable prototype (example)</h2>'+
  '<p>Screen '+(S.protoScreen+1)+' of '+it.length+': <b>'+E(it[S.protoScreen])+'</b> · prototype taps '+S.protoClicks+'</p>'+
  '<div class="ds-row"><button class="ds-btn" data-ds="protoscreen" data-arg="-1">← Previous screen</button>'+
  '<button class="ds-btn ds-gold" data-ds="protoscreen" data-arg="1">Next screen →</button></div>'+
  it.map(function(x,i){return '<div class="ds-line"><span>'+E(x)+(S.protoScreen===i?" · current":"")+'</span>'+
   '<button class="ds-btn" data-ds="protoscreen" data-arg="=' + i + '">Open</button></div>'}).join("")+'</div>'+
  '<div class="ds-phone"><div class="ds-phonehead">'+E(S.brand)+'</div><div class="ds-phonescreen">'+
  '<h3>'+E(it[S.protoScreen])+'</h3><p>Sample screen for '+E(sv.name)+'.</p>'+
  '<button class="ds-btn ds-gold" data-ds="protoclick">Primary action (example)</button>'+
  '<button class="ds-btn" data-ds="fav" data-arg="'+S.protoScreen+'">'+(S.favs[S.protoScreen]?"♥ Saved":"♡ Save screen")+'</button>'+
  '</div></div></section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Usability tasks (example)</h2>'+scenarioBar(sv)+
  it.map(function(x){var v=S.votes[x]||{done:0,stuck:0};
   return '<div class="ds-line"><span><b>'+E(x)+'</b> · completed '+v.done+' · struggled '+v.stuck+'</span>'+
    '<button class="ds-btn" data-ds="vote" data-arg="'+E(x)+':done">Completed</button>'+
    '<button class="ds-btn" data-ds="vote" data-arg="'+E(x)+':stuck">Struggled</button></div>'}).join("")+
  '<label class="ds-lab">Observation<input id="dsObsIn" type="text" placeholder="What did the sample user do?"></label>'+
  '<button class="ds-btn ds-gold" data-ds="addobs">Add observation</button>'+
  (S.observations.length?S.observations.map(function(o){
    return '<div class="ds-line"><span>'+E(o)+'</span></div>'}).join(""):'<p>No observations yet.</p>')+'</section>';
 if(S.page===2)return '<section class="ds-sec"><h2>Design system (example)</h2>'+
  '<h3>Palette: '+pals[S.palette][0]+'</h3><div class="ds-row">'+pals.map(function(p,i){
   return '<button class="ds-swatch'+(S.palette===i?" on":"")+'" style="background:'+p[1]+
    '" aria-label="Palette '+p[0]+'" data-ds="palette" data-arg="'+i+'"></button>'}).join("")+'</div>'+
  '<div class="ds-card" id="dsCompPrev" style="font-size:'+S.fontScale+'%"><h3>Component preview</h3>'+
  '<p>Sample card in '+pals[S.palette][0]+'.</p>'+
  '<button class="ds-btn" style="background:'+pals[S.palette][1]+';color:'+pals[S.palette][2]+
  '" data-ds="comp">'+(S.compOn?"Primary action ✓":"Primary action")+'</button></div>'+
  '<label class="ds-lab">Text size: <b id="dsFontVal">'+S.fontScale+'%</b>'+
  '<input id="dsFont" type="range" min="80" max="140" step="5" value="'+S.fontScale+'"></label>'+
  '<button class="ds-btn ds-gold" data-ds="contrast">Check contrast (example)</button>'+
  (S.contrast?'<p class="ds-ok">'+E(S.contrast)+'</p>':"")+'</section>';
 return '<section class="ds-sec"><h2>Handover (example)</h2>'+
  S.deliverables.map(function(d){return '<div class="ds-line"><span>'+(S.checks[d]?"✓ ":"○ ")+E(d)+'</span>'+
   '<button class="ds-btn" data-ds="checktoggle" data-arg="'+E(d)+'">'+(S.checks[d]?"Undo":"Mark ready")+'</button></div>'}).join("")+
  '<div class="ds-row"><button class="ds-btn ds-gold" data-ds="export">Download handover list (CSV)</button>'+
  '<button class="ds-btn" data-ds="request">Request '+E(sv.name)+'</button></div></section>'+faqBlock();
}
function supportBody(sv){
 var it=items(sv);
 if(S.page===0){
  var list=S.tickets.filter(function(t){return (S.ticketFilter==="All"||t.status===S.ticketFilter)&&
   t.subject.toLowerCase().indexOf(S.search.toLowerCase())>-1});
  return hero(sv,"Knowledge base","page1")+scenarioBar(sv)+
   '<section class="ds-sec"><h2>Tickets (example)</h2><div class="ds-row">'+
   ["All","Open","In progress","Resolved"].map(function(f){
    return '<button class="ds-btn'+(S.ticketFilter===f?" ds-gold":"")+'" data-ds="ticketfilter" data-arg="'+f+'">'+f+'</button>'}).join("")+
   '<label class="ds-lab ds-inline">Search<input id="dsSearch" type="search" value="'+E(S.search)+'" placeholder="Search tickets"></label></div>'+
   (list.length?list.map(function(t){
     return '<div class="ds-line"><span><b>#'+t.id+' '+E(t.subject)+'</b> · '+t.priority+' · '+t.status+'</span>'+
      '<button class="ds-btn" data-ds="advticket" data-arg="'+t.id+'">'+
      (t.status==="Resolved"?"Reopen":"Advance status")+'</button></div>'}).join("")
    :'<p>No sample tickets match.</p>')+
   '<h3>New sample ticket</h3>'+
   '<label class="ds-lab">Subject<input id="dsTicketIn" type="text" placeholder="Describe the sample issue"></label>'+
   '<label class="ds-lab">Priority<select id="dsPrio"><option>Low</option><option selected>Medium</option><option>High</option></select></label>'+
   '<button class="ds-btn ds-gold" data-ds="newticket">Create sample ticket</button></section>';
 }
 if(S.page===1){
  var arts=it.concat(S.features);
  return '<section class="ds-sec"><h2>Knowledge base (example)</h2>'+
   '<label class="ds-lab">Search<input id="dsSearch" type="search" value="'+E(S.search)+'" placeholder="Search articles"></label>'+
   arts.filter(function(a){return a.toLowerCase().indexOf(S.search.toLowerCase())>-1})
    .map(function(a){var i=arts.indexOf(a);
     return '<div class="ds-faq"><button class="ds-faqbtn" data-ds="kbopen" data-arg="'+i+'">'+
      E(a)+(S.kbOpen===i?" −":" +")+'</button>'+
      (S.kbOpen===i?'<p>Sample guidance for '+E(a)+' — steps are tailored per project.</p>'+
       '<button class="ds-btn" data-ds="helpful" data-arg="'+E(a)+'">'+
       (S.helpful[a]?"Helpful ✓":"Mark helpful")+'</button>':"")+'</div>'}).join("")+'</section>';
 }
 if(S.page===2)return '<section class="ds-sec"><h2>Service status</h2>'+scenarioBar(sv)+
  it.map(function(x,i){var up=!S.down[x];var pct=up?97+(itemVal(sv,i)%3):82;
   return '<div class="ds-line"><span><b>'+E(x)+'</b> · '+(up?"Operational":"Incident (example)")+
    ' · uptime '+pct+'%</span>'+
    '<button class="ds-btn" data-ds="incident" data-arg="'+E(x)+'">'+(up?"Simulate incident":"Resolve incident")+'</button></div>'}).join("")+
  '<p>Last check #'+S.statusTick+' (example).</p>'+
  '<button class="ds-btn ds-gold" data-ds="refreshstatus">Refresh status</button></section>';
 var open=S.tickets.filter(function(t){return t.status!=="Resolved"}).length;
 return '<section class="ds-sec"><h2>Monthly report (example)</h2>'+
  '<p>Tickets '+S.tickets.length+' · open '+open+' · resolved '+(S.tickets.length-open)+
  ' · last '+S.range+' days.</p>'+
  '<div class="ds-row">'+[7,30,90].map(function(d){
   return '<button class="ds-btn'+(S.range===d?" ds-gold":"")+'" data-ds="range" data-arg="'+d+'">'+d+' days</button>'}).join("")+
  '<button class="ds-btn ds-gold" data-ds="export">Download CSV report</button></div></section>'+faqBlock();
}
function consultBody(sv){
 var it=items(sv);
 if(S.page===0){
  var ans=Object.keys(S.assess).length;
  var score=ans?Math.round(it.reduce(function(a,x){return a+(S.assess[x]||0)},0)/(it.length*2)*100):0;
  return hero(sv,"See roadmap","page1")+scenarioBar(sv)+
   '<section class="ds-sec"><h2>Readiness assessment (example)</h2>'+
   '<p>Answered '+ans+'/'+it.length+' · readiness score <b>'+score+'%</b>'+
   (ans===it.length?" · "+(score>=75?"Ready to plan":score>=40?"Getting ready":"Start with foundations"):"")+'</p>'+
   it.map(function(x){return '<div class="ds-line"><span><b>'+E(x)+'</b></span>'+
    [["Yes",2],["Partly",1],["No",0]].map(function(o){
     return '<button class="ds-btn'+(S.assess[x]===o[1]?" ds-gold":"")+'" data-ds="assess" data-arg="'+E(x)+':'+o[1]+'">'+o[0]+'</button>'}).join("")+
    '</div>'}).join("")+
   '<button class="ds-btn" data-ds="resetassess">Reset assessment</button></section>';
 }
 if(S.page===1)return '<section class="ds-sec"><h2>Roadmap (example)</h2>'+scenarioBar(sv)+
  '<div class="ds-grid">'+it.map(function(x,i){
   return '<article class="ds-stage'+(S.planStep>i?" done":S.planStep===i?" now":"")+'"><span class="ds-chip">Step '+(i+1)+
    '</span><h3>'+E(x)+'</h3><p>'+(S.planStep>i?"✓ Done (example)":S.planStep===i?"Current step":"Upcoming")+'</p>'+
    '<button class="ds-btn" data-ds="comparevote" data-arg="'+E(x)+'">Priority vote ('+(S.compare[x]||0)+')</button></article>'}).join("")+'</div>'+
  '<div class="ds-row"><button class="ds-btn ds-gold" data-ds="planstep">'+
   (S.planStep>=it.length?"Roadmap complete ✓ — restart":"Complete current step")+'</button>'+
  '<button class="ds-btn" data-ds="export">Download roadmap (CSV)</button></div></section>';
 if(S.page===2){
  var lessons=it.concat(S.deliverables);
  var done=lessons.filter(function(x){return S.checks[x]}).length;
  return '<section class="ds-sec"><h2>Training modules (example)</h2><p>Progress '+done+'/'+lessons.length+'</p>'+
   lessons.map(function(x){return '<div class="ds-line"><span>'+(S.checks[x]?"✓ ":"○ ")+E(x)+'</span>'+
    '<button class="ds-btn" data-ds="checktoggle" data-arg="'+E(x)+'">'+(S.checks[x]?"Undo":"Mark complete")+'</button></div>'}).join("")+'</section>';
 }
 return '<section class="ds-sec"><h2>Book a sample session</h2>'+
  '<label class="ds-lab">Your name<input id="dsBookName" type="text" value="'+E(S.bookName)+'" placeholder="Full name"></label>'+
  '<label class="ds-lab">Email<input id="dsBookEmail" type="email" value="'+E(S.bookEmail)+'" placeholder="you@example.com"></label>'+
  '<label class="ds-lab">Topic<select id="dsTopic">'+it.map(function(x){
   return '<option'+(S.bookTopic===x?" selected":"")+'>'+E(x)+'</option>'}).join("")+'</select></label>'+
  '<h3>Choose a sample time slot</h3><div class="ds-row">'+
  ["Sat 10:00","Sat 14:00","Sun 11:00","Mon 16:00"].map(function(t){
   return '<button class="ds-btn'+(S.slot===t?" ds-gold":"")+'" data-ds="slot" data-arg="'+t+'">'+t+'</button>'}).join("")+'</div>'+
  '<button class="ds-btn ds-gold" data-ds="book">Book sample session</button>'+
  (S.booked?'<p class="ds-ok">Booking recorded in this view: '+E(S.booked)+' (nothing was sent from this view).</p>':"")+
  '</section>'+faqBlock();
}
function frontierBody(sv){
 var it=items(sv);
 var planned='<p class="ds-muted">Orderable now — concept assessment first. No capability, '+
  'hardware or regulated-service claim is made.</p>';
 if(S.page===0)return hero(sv,"Explore scenarios","page1")+scenarioBar(sv)+
  '<section class="ds-sec"><h2>Concept lab</h2>'+planned+
  '<label class="ds-lab">Adoption level: <b id="dsSimAVal">'+S.simA+'</b>'+
  '<input id="dsSimA" type="range" min="0" max="100" step="1" value="'+S.simA+'"></label>'+
  '<label class="ds-lab">Readiness level: <b id="dsSimBVal">'+S.simB+'</b>'+
  '<input id="dsSimB" type="range" min="0" max="100" step="1" value="'+S.simB+'"></label>'+
  '<button class="ds-btn ds-gold" data-ds="runsim">Run simulation</button>'+
  (S.simResult?'<p class="ds-ok">'+E(S.simResult)+'</p>':'<p>No simulation run yet.</p>')+
  it.map(function(x,i){return '<div class="ds-line"><span><b>'+E(x)+'</b>'+(S.labSel===i?" · focus":"")+'</span>'+
   '<button class="ds-btn" data-ds="labsel" data-arg="'+i+'">Focus</button></div>'}).join("")+'</section>';
 if(S.page===1){
  var mult=S.scenario==="Conservative"?0.6:S.scenario==="Ambitious"?1.4:1;
  return '<section class="ds-sec"><h2>Scenarios (example)</h2>'+planned+
   '<div class="ds-row">'+["Conservative","Balanced","Ambitious"].map(function(sc){
    return '<button class="ds-btn'+(S.scenario===sc?" ds-gold":"")+'" data-ds="scenario" data-arg="'+sc+'">'+sc+'</button>'}).join("")+'</div>'+
   it.map(function(x,i){var v=Math.min(100,Math.round(itemVal(sv,i)*mult));
    return '<div class="ds-bar"><span>'+E(x)+'</span><i style="width:'+v+'%"></i><b>'+v+'</b></div>'}).join("")+
   '<button class="ds-btn ds-gold" data-ds="enquire" data-arg="'+E(S.scenario+" scenario")+'">Add scenario to enquiry</button>'+
   (S.enquiry.length?'<p class="ds-ok">Enquiry list: '+E(S.enquiry.join(", "))+'</p>':"")+'</section>';
 }
 if(S.page===2){
  var done=it.filter(function(x){return S.checks[x]}).length;
  return '<section class="ds-sec"><h2>Readiness checklist (example)</h2>'+planned+
   '<p>Readiness: '+done+'/'+it.length+' ('+Math.round(done/it.length*100)+'%)</p>'+
   it.map(function(x){return '<div class="ds-line"><span>'+(S.checks[x]?"✓ ":"○ ")+E(x)+'</span>'+
    '<button class="ds-btn" data-ds="checktoggle" data-arg="'+E(x)+'">'+(S.checks[x]?"Undo":"Mark ready")+'</button></div>'}).join("")+'</section>';
 }
 var risks=it.filter(function(x){return S.risk[x]}).length;
 return '<section class="ds-sec"><h2>Risk review (example)</h2>'+planned+
  '<p>Flagged risks: '+risks+'/'+it.length+' · level '+(risks>=3?"High":risks>=1?"Medium":"Low")+'</p>'+
  it.map(function(x){return '<div class="ds-line"><span>'+(S.risk[x]?"⚠ ":"○ ")+E(x)+'</span>'+
   '<button class="ds-btn" data-ds="risktoggle" data-arg="'+E(x)+'">'+(S.risk[x]?"Clear flag":"Flag risk")+'</button></div>'}).join("")+
  '<div class="ds-row"><button class="ds-btn ds-gold" data-ds="export">Download risk review (CSV)</button>'+
  '<button class="ds-btn" data-ds="request">Request '+E(sv.name)+'</button></div></section>'+faqBlock();
}

/* ---- V44 industry phase 1 bodies ---- */
function indNote(){return '<p class="ds-muted">Orderable now — scoped and built after individual assessment; an enquiry is not a contract. '+
 'Interactive view with illustrative data; your project runs on your real data after owner review.</p>'}
function indMetrics(pairs){return '<div class="ds-grid">'+pairs.map(function(m){
 return '<article class="ds-card"><span class="ds-chip">'+m[0]+'</span><h3>'+m[1]+'</h3></article>'}).join("")+'</div>'}
function indItems(sv,verb,unit){var it=items(sv);
 return it.map(function(x,i){return '<div class="ds-line"><span><b>'+E(x)+'</b> · '+unit+' '+itemVal(sv,i)+
  (S.indSel===i?" · selected":"")+'</span>'+
  '<button class="ds-btn" data-ds="indsel" data-arg="'+i+'">'+verb+'</button></div>'}).join("")+
  '<p class="ds-ok">Selected: '+E(it[S.indSel])+' — detail for '+E(sv.name)+'.</p>'}
function indForm(label,ph,btn,kinds){
 return '<label class="ds-lab">'+label+'<input id="dsIndIn" type="text" value="'+E(S.indName)+'" placeholder="'+ph+'"></label>'+
  '<label class="ds-lab">Type<select id="dsIndKind">'+kinds.map(function(k){
   return '<option'+(S.indKind===k?" selected":"")+'>'+E(k)+'</option>'}).join("")+'</select></label>'+
  '<button class="ds-btn ds-gold" data-ds="indadd">'+btn+'</button>'+
  (S.indRef?'<p class="ds-ok">Recorded (example). Reference: '+S.indRef+' — nothing was sent from this view.</p>':"")+
  (S.indEntries.length?S.indEntries.map(function(x){
   return '<div class="ds-line"><span>'+E(x)+'</span></div>'}).join(""):'<p>No sample entries yet.</p>')}
function indSearch(sv,verb){var it=items(sv);
 var list=it.filter(function(x){return x.toLowerCase().indexOf(S.search.toLowerCase())>-1});
 return '<label class="ds-lab">Search<input id="dsSearch" type="search" value="'+E(S.search)+'" placeholder="Search sample items"></label>'+
  (list.length?list.map(function(x){return '<div class="ds-line"><span>'+(S.checks[x]?"✓ ":"○ ")+'<b>'+E(x)+'</b></span>'+
   '<button class="ds-btn" data-ds="checktoggle" data-arg="'+E(x)+'">'+(S.checks[x]?"Undo":verb)+'</button></div>'}).join("")
   :'<p>No sample items match.</p>')}
function indBars(sv,unit){return items(sv).map(function(x,i){var v=itemVal(sv,i);
 return '<div class="ds-bar"><span>'+E(x)+'</span><i style="width:'+v+'%"></i><b>'+v+unit+'</b></div>'}).join("")}
function indReport(sv,title){
 return '<section class="ds-sec"><h2>'+title+' (example)</h2>'+indNote()+
  '<p>Entries recorded: '+S.indEntries.length+' · items reviewed: '+
  items(sv).filter(function(x){return S.checks[x]}).length+'/'+items(sv).length+
  ' · last '+S.range+' days.</p><div class="ds-row">'+[7,30,90].map(function(d){
   return '<button class="ds-btn'+(S.range===d?" ds-gold":"")+'" data-ds="range" data-arg="'+d+'">'+d+' days</button>'}).join("")+
  '<button class="ds-btn ds-gold" data-ds="export">Download CSV report</button>'+
  '<button class="ds-btn" data-ds="request">Request '+E(sv.name)+'</button></div></section>'+faqBlock()}
function healthBody(sv){
 var note='<p class="ds-ok">Sample only — this demo gives no medical advice, diagnosis or treatment.</p>';
 if(S.page===0)return hero(sv,"Book appointment","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+note+indMetrics([["Patients today (example)",42+S.indEntries.length],
   ["Queue waiting",6],["Beds free (example)",12],["Appointments booked",S.indEntries.length]])+
   indItems(sv,"View","load")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Book a sample appointment</h2>'+scenarioBar(sv)+note+
  indForm("Patient name (example)","Full name","Book sample appointment",items(sv))+
  '<h3>Choose a sample time slot</h3><div class="ds-row">'+
  ["Sat 10:00","Sat 14:00","Sun 11:00","Mon 16:00"].map(function(t){
   return '<button class="ds-btn'+(S.slot===t?" ds-gold":"")+'" data-ds="indslot" data-arg="'+t+'">'+t+'</button>'}).join("")+
  '</div>'+(S.slot?'<p class="ds-ok">Slot selected: '+E(S.slot)+' (example).</p>':"")+'</section>';
 if(S.page===2)return '<section class="ds-sec"><h2>Records (example)</h2>'+note+
  indSearch(sv,"Mark reviewed")+'</section>';
 return '<section class="ds-sec"><h2>Care reminders (example)</h2>'+note+
  Object.keys(S.toggles).map(function(k){
   return '<div class="ds-line"><span>'+k+' reminders</span><button class="ds-btn" data-ds="toggle" data-arg="'+k+'">'+
    (S.toggles[k]?"On":"Off")+'</button></div>'}).join("")+'</section>'+featGrid(sv)+faqBlock();
}
function bankBody(sv){
 var note='<p class="ds-ok">Sample only — no real money, account, loan or payment is involved.</p>';
 if(S.page===0)return hero(sv,"Make sample transfer","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+note+indMetrics([["Sample balance",money(S.balance)],
   ["Transactions",S.txns.length],["Alerts (example)",2],["Entries",S.indEntries.length]])+
   indItems(sv,"View","score")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Sample transfer</h2>'+scenarioBar(sv)+note+
  '<p>Balance (example): <b>'+money(S.balance)+'</b> (example).</p>'+
  '<label class="ds-lab">Recipient (example)<input id="dsRecipient" type="text" value="'+E(S.recipient)+'" placeholder="Recipient name"></label>'+
  '<label class="ds-lab">Amount<input id="dsAmount" type="number" value="'+S.amount+'"></label>'+
  '<div class="ds-row">'+[10,50,100].map(function(a){
   return '<button class="ds-btn'+(S.amount===a?" ds-gold":"")+'" data-ds="quickamt" data-arg="'+a+'">'+money(a)+'</button>'}).join("")+'</div>'+
  '<p id="dsFee">Estimated sample fee: '+money(Math.max(0.5,S.amount*0.01))+'</p>'+
  '<button class="ds-btn ds-gold" data-ds="sendtx">Send sample transfer</button>'+
  S.txns.slice(0,4).map(function(t){return '<div class="ds-line"><span>'+E(t.label)+'</span><b>'+
   (t.dir==="Sent"?"−":"+")+money(t.amt)+'</b></div>'}).join("")+'</section>';
 if(S.page===2){
  var monthly=Math.round(S.indAmt*100*1.12/12);
  return '<section class="ds-sec"><h2>Loan calculator (sample estimate)</h2>'+note+
   '<label class="ds-lab">Loan amount: <b id="dsIndAmtVal">'+money(S.indAmt*100)+'</b>'+
   '<input id="dsIndAmt" type="range" min="10" max="200" step="5" value="'+S.indAmt+'"></label>'+
   '<p>Estimated monthly instalment over 12 months: <b>'+money(monthly)+'</b> (sample only, not an offer).</p>'+
   indForm("Applicant name (example)","Full name","Record sample application",items(sv))+'</section>';
 }
 return '<section class="ds-sec"><h2>Safety (example)</h2>'+note+
  '<p class="ds-ok">Never share a PIN, password or one-time code — AICSL will never ask for one.</p>'+
  indSearch(sv,"Mark reviewed")+'</section>'+faqBlock();
}
function eduBody(sv){
 if(S.page===0)return hero(sv,"Open lesson","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+indMetrics([["Courses (example)",items(sv).length],
   ["Learners",128],["Lessons done",S.indProg+"%"],["Entries",S.indEntries.length]])+
   indItems(sv,"View course","learners")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Lesson player (example)</h2>'+scenarioBar(sv)+
  '<p>Now learning: <b>'+E(items(sv)[S.indSel])+'</b> · progress '+S.indProg+'%</p>'+
  '<div class="ds-bar"><span>Progress</span><i style="width:'+S.indProg+'%"></i><b>'+S.indProg+'%</b></div>'+
  '<div class="ds-row"><button class="ds-btn ds-gold" data-ds="indprog" data-arg="Lesson">Complete next part</button>'+
  '<button class="ds-btn" data-ds="indsel" data-arg="'+((S.indSel+1)%items(sv).length)+'">Next course</button></div>'+
  indForm("Learner name (example)","Full name","Enrol sample learner",items(sv))+'</section>';
 if(S.page===2)return '<section class="ds-sec"><h2>Sample quiz</h2>'+
  '<p>Question: what does a good password look like?</p><div class="ds-row">'+
  '<button class="ds-btn" data-ds="indquiz" data-arg="wrong">Your birthday</button>'+
  '<button class="ds-btn" data-ds="indquiz" data-arg="right">Long and unique phrase</button>'+
  '<button class="ds-btn" data-ds="indquiz" data-arg="wrong">123456</button></div>'+
  (S.quiz?'<p class="ds-ok">'+E(S.quiz)+'</p>':"<p>Choose an answer.</p>")+
  indSearch(sv,"Mark complete")+'</section>';
 return indReport(sv,"Learner progress report");
}
function govBody(sv){
 if(S.page===0)return hero(sv,"Apply for a service","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+indMetrics([["Services (example)",items(sv).length],
   ["Applications",S.indEntries.length],["In review",3],["Completed (example)",18]])+
   indItems(sv,"View service","requests")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Apply (example)</h2>'+scenarioBar(sv)+
  indForm("Citizen name (example)","Full name","Submit sample application",items(sv))+'</section>';
 if(S.page===2){
  var stages=["Submitted","In review","Verified","Completed"];
  return '<section class="ds-sec"><h2>Track application (example)</h2>'+
   '<p>Reference: <b>'+(S.indRef||"apply first to get a sample reference")+'</b></p>'+
   '<div class="ds-grid">'+stages.map(function(st,i){
    return '<article class="ds-stage'+(S.indStep>i?" done":S.indStep===i?" now":"")+'"><span class="ds-chip">Step '+(i+1)+
     '</span><h3>'+st+'</h3><p>'+(S.indStep>i?"✓ Done (example)":S.indStep===i?"Current step":"Waiting")+'</p></article>'}).join("")+'</div>'+
   '<button class="ds-btn ds-gold" data-ds="indstep" data-arg="Application">Advance status (example)</button></section>';
 }
 return '<section class="ds-sec"><h2>Notices (example)</h2>'+indSearch(sv,"Mark read")+
  '</section>'+featGrid(sv)+faqBlock();
}

function mobilityBody(sv){
 if(S.page===0)return hero(sv,"Dispatch a job","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+indMetrics([["Vehicles / units (example)",items(sv).length],
   ["Jobs today",24+S.indEntries.length],["On time (example)","92%"],["Entries",S.indEntries.length]])+
   indItems(sv,"Track","load %")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Dispatch (example)</h2>'+scenarioBar(sv)+
  indForm("Job / parcel reference (example)","e.g. Parcel for Dhaka","Assign sample job",items(sv))+'</section>';
 if(S.page===2)return '<section class="ds-sec"><h2>Route plan (example)</h2>'+
  indBars(sv,"%")+
  '<p>Optimisation progress: '+S.indProg+'%</p>'+
  '<button class="ds-btn ds-gold" data-ds="indprog" data-arg="Route optimisation">Optimise routes (example)</button>'+
  indSearch(sv,"Mark planned")+'</section>';
 return indReport(sv,"Operations report");
}
function energyBody(sv){
 if(S.page===0)return hero(sv,"See usage","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+indMetrics([["Generation today (example)","1,240 kWh"],
   ["Battery",S.indProg+"%"],["Alerts",2],["Entries",S.indEntries.length]])+
   indBars(sv,"%")+indItems(sv,"View","output")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Usage analytics (example)</h2>'+scenarioBar(sv)+
  '<div class="ds-row">'+[7,30,90].map(function(d){
   return '<button class="ds-btn'+(S.range===d?" ds-gold":"")+'" data-ds="range" data-arg="'+d+'">'+d+' days</button>'}).join("")+'</div>'+
  '<p>Showing last '+S.range+' days (sample data).</p>'+indBars(sv," kWh")+
  '<button class="ds-btn ds-gold" data-ds="export">Download usage CSV</button></section>';
 if(S.page===2){
  var co2=Math.round(S.indAmt*0.42);
  return '<section class="ds-sec"><h2>Carbon report (sample estimate)</h2>'+
   '<label class="ds-lab">Electricity use: <b id="dsIndAmtVal">'+(S.indAmt*10)+' kWh</b>'+
   '<input id="dsIndAmt" type="range" min="10" max="200" step="5" value="'+S.indAmt+'"></label>'+
   '<p>Estimated emissions: <b>'+co2+' kg CO₂e</b> (sample factor, not an audited report).</p>'+
   indForm("Site name (example)","Factory / office name","Record sample report",items(sv))+'</section>';
 }
 return '<section class="ds-sec"><h2>Alerts (example)</h2>'+indSearch(sv,"Acknowledge")+
  '</section>'+featGrid(sv)+faqBlock();
}
function telecomBody(sv){
 if(S.page===0)return hero(sv,"See billing","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+indMetrics([["Plans / assets (example)",items(sv).length],
   ["Customers",860],["Uptime (example)","99.5%"],["Entries",S.indEntries.length]])+
   indItems(sv,"View","users")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Billing (example)</h2>'+scenarioBar(sv)+
  '<p>Current bill (example): <b>'+money(24+S.indEntries.length)+'</b> — no real payment in this view.</p>'+
  indForm("Customer name (example)","Full name","Record sample payment",items(sv))+'</section>';
 if(S.page===2)return '<section class="ds-sec"><h2>Vouchers (example)</h2>'+
  '<p>Generated voucher: <b>'+(S.indCode||"none yet")+'</b></p>'+
  '<div class="ds-row"><button class="ds-btn ds-gold" data-ds="indcode" data-arg="Voucher">Generate sample voucher</button>'+
  '<button class="ds-btn" data-ds="indprog" data-arg="Voucher batch">Prepare voucher batch</button></div>'+
  '<p>Batch progress: '+S.indProg+'%</p>'+indSearch(sv,"Mark active")+'</section>';
 return '<section class="ds-sec"><h2>Network status</h2>'+
  items(sv).map(function(x,i){var up=!S.down[x];
   return '<div class="ds-line"><span><b>'+E(x)+'</b> · '+(up?"Operational":"Incident (example)")+'</span>'+
    '<button class="ds-btn" data-ds="incident" data-arg="'+E(x)+'">'+(up?"Simulate incident":"Resolve incident")+'</button></div>'}).join("")+
  '<button class="ds-btn ds-gold" data-ds="refreshstatus">Refresh status</button>'+
  '<p>Last check #'+S.statusTick+' (example).</p></section>'+faqBlock();
}
function consumerBody(sv){
 if(S.page===0)return hero(sv,"Control devices","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+indMetrics([["Devices (example)",items(sv).length],
   ["Online",items(sv).length-1],["Battery watch",1],["Entries",S.indEntries.length]])+
   indItems(sv,"View device","battery %")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Device control (example)</h2>'+scenarioBar(sv)+
  items(sv).map(function(x){var on=S.devices[x]!==false;
   return '<div class="ds-line"><span><b>'+E(x)+'</b> · '+(on?"On":"Off")+'</span>'+
    '<button class="ds-btn" data-ds="device" data-arg="'+E(x)+'">'+(on?"Turn off":"Turn on")+'</button></div>'}).join("")+
  '<label class="ds-lab">Brightness / level: <b id="dsIndAmtVal">'+S.indAmt+'%</b>'+
  '<input id="dsIndAmt" type="range" min="0" max="100" step="5" value="'+S.indAmt+'"></label></section>';
 if(S.page===2)return '<section class="ds-sec"><h2>Firmware update (example)</h2>'+
  '<p>Update progress: '+S.indProg+'% — staged rollout with rollback plan.</p>'+
  '<div class="ds-bar"><span>Update</span><i style="width:'+S.indProg+'%"></i><b>'+S.indProg+'%</b></div>'+
  '<button class="ds-btn ds-gold" data-ds="indprog" data-arg="Firmware update">Roll out next stage</button>'+
  indSearch(sv,"Mark updated")+'</section>';
 return '<section class="ds-sec"><h2>Warranty & support (example)</h2>'+
  indForm("Owner name (example)","Full name","Register sample warranty",items(sv))+
  '</section>'+faqBlock();
}

function devBody(sv){
 if(S.page===0)return hero(sv,"See logs","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+indMetrics([["API calls today (example)","48,200"],
   ["Error rate","0.4%"],["Deploys",12+S.indStep],["Entries",S.indEntries.length]])+
   indItems(sv,"View","usage")+
   '<p>Sample API key: <b>'+(S.indCode||"not generated")+'</b></p>'+
   '<button class="ds-btn ds-gold" data-ds="indcode" data-arg="API key">Generate sample API key</button></section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Logs (example)</h2>'+scenarioBar(sv)+
  indSearch(sv,"Mark investigated")+
  '<div class="ds-row">'+["All","Errors","Warnings"].map(function(f){
   return '<button class="ds-btn'+(S.indFilter===f?" ds-gold":"")+'" data-ds="indfilter" data-arg="'+f+'">'+f+'</button>'}).join("")+
  '</div><p>Log filter: '+E(S.indFilter)+' (example).</p></section>';
 if(S.page===2){
  var stages=["Build","Test","Stage","Deploy"];
  return '<section class="ds-sec"><h2>Pipeline (example)</h2>'+
   '<div class="ds-grid">'+stages.map(function(st,i){
    return '<article class="ds-stage'+(S.indStep>i?" done":S.indStep===i?" now":"")+'"><span class="ds-chip">Step '+(i+1)+
     '</span><h3>'+st+'</h3><p>'+(S.indStep>i?"✓ Completed (example)":S.indStep===i?"Ready to run":"Waiting")+'</p></article>'}).join("")+'</div>'+
   '<button class="ds-btn ds-gold" data-ds="indstep" data-arg="Pipeline">Run next step (example)</button></section>';
 }
 return '<section class="ds-sec"><h2>Developer docs (example)</h2>'+
  indForm("Developer name (example)","Full name","Request sample access",items(sv))+
  '</section>'+featGrid(sv)+faqBlock();
}
function semiBody(sv){
 if(S.page===0)return hero(sv,"Open design checklist","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+indMetrics([["Components / stages (example)",items(sv).length],
   ["Stock alerts",2],["Test pass rate (example)","96%"],["Entries",S.indEntries.length]])+
   indItems(sv,"View","stock")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Design checklist (example)</h2>'+scenarioBar(sv)+
  indSearch(sv,"Mark done")+'</section>';
 if(S.page===2)return '<section class="ds-sec"><h2>Testing & QA (example)</h2>'+
  '<p>Test run progress: '+S.indProg+'%</p>'+
  '<div class="ds-bar"><span>Tests</span><i style="width:'+S.indProg+'%"></i><b>'+S.indProg+'%</b></div>'+
  '<button class="ds-btn ds-gold" data-ds="indprog" data-arg="Hardware test run">Run next test stage</button>'+
  indBars(sv,"%")+'</section>';
 return '<section class="ds-sec"><h2>Orders (example)</h2>'+
  indForm("Order reference (example)","e.g. PCB batch 12","Record sample order",items(sv))+
  '<button class="ds-btn" data-ds="export">Download CSV report</button></section>'+faqBlock();
}
function agriBody(sv){
 var slug=sv.slug||"";
 var cfg=slug.indexOf("fish-pond")>=0?{cta:"Plan feeding",areas:"Ponds / areas (example)",metric:["Dissolved oxygen","6.4 mg/L"],sched:"Feeding & water-quality schedule (example)",level:"Feed level",form:["Pond name (example)","e.g. North pond","Save feeding schedule"],report:"Pond growth & harvest report"}
 :slug.indexOf("crop-advisory")>=0?{cta:"Check alerts",areas:"Regions / areas (example)",metric:["Rain risk","40%"],sched:"Advisory & alert schedule (example)",level:"Alert threshold",form:["Region name (example)","e.g. Cumilla region","Save advisory schedule"],report:"Crop advisory report"}
 :slug.indexOf("food-supply")>=0?{cta:"Track batches",areas:"Batches / routes (example)",metric:["Batches in transit","12"],sched:"Dispatch & tracking schedule (example)",level:"Load level",form:["Batch reference (example)","e.g. Batch 12","Save tracking schedule"],report:"Food supply-chain report"}
 :{cta:"Plan irrigation",areas:"Sensors / areas (example)",metric:["Soil moisture","58%"],sched:"Irrigation schedule (example)",level:"Water level",form:["Plot name (example)","e.g. North plot","Save irrigation schedule"],report:"Harvest & supply report"};
 if(S.page===0)return hero(sv,cfg.cta,"page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+indMetrics([[cfg.areas,items(sv).length],
   cfg.metric,["Alerts",2],["Entries",S.indEntries.length]])+
   indBars(sv,"%")+indItems(sv,"View","reading")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>'+cfg.sched+'</h2>'+scenarioBar(sv)+
  '<label class="ds-lab">'+cfg.level+': <b id="dsIndAmtVal">'+S.indAmt+'%</b>'+
  '<input id="dsIndAmt" type="range" min="0" max="100" step="5" value="'+S.indAmt+'"></label>'+
  indForm(cfg.form[0],cfg.form[1],cfg.form[2],items(sv))+'</section>';
 if(S.page===2)return '<section class="ds-sec"><h2>Alerts (example)</h2>'+
  items(sv).map(function(x){return '<div class="ds-line"><span>'+(S.acked[x]?"\u2713 ":"\u26a0 ")+'<b>'+E(x)+'</b> alert</span>'+
   '<button class="ds-btn" data-ds="ack" data-arg="'+E(x)+'">'+(S.acked[x]?"Acknowledged":"Acknowledge")+'</button></div>'}).join("")+
  '<button class="ds-btn ds-gold" data-ds="ackall">Acknowledge all</button></section>';
 return indReport(sv,cfg.report);
}
function propBody(sv){
 if(S.page===0)return hero(sv,"Book a viewing","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+indMetrics([["Listings / units (example)",items(sv).length],
   ["Viewings booked",S.indEntries.length],["Open jobs",3],["Entries",S.indEntries.length]])+
   indItems(sv,"View","interest")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Book a viewing (example)</h2>'+scenarioBar(sv)+
  indForm("Visitor name (example)","Full name","Book sample viewing",items(sv))+
  '<h3>Choose a sample time slot</h3><div class="ds-row">'+
  ["Sat 10:00","Sat 14:00","Sun 11:00","Mon 16:00"].map(function(t){
   return '<button class="ds-btn'+(S.slot===t?" ds-gold":"")+'" data-ds="indslot" data-arg="'+t+'">'+t+'</button>'}).join("")+
  '</div>'+(S.slot?'<p class="ds-ok">Slot selected: '+E(S.slot)+' (example).</p>':"")+'</section>';
 if(S.page===2)return '<section class="ds-sec"><h2>Maintenance jobs (example)</h2>'+
  indSearch(sv,"Mark resolved")+'</section>';
 return '<section class="ds-sec"><h2>Documents (example)</h2>'+
  indForm("Document name (example)","e.g. Rental agreement","Record sample document",items(sv))+
  '<button class="ds-btn" data-ds="export">Download CSV report</button></section>'+faqBlock();
}

/* ---- V45 industry phase 2 bodies ---- */
function retailBody(sv){
 var note='<p class="ds-ok">Sample only — no real sale, payment or stock movement.</p>';
 if(S.page===0)return hero(sv,"Take a sample order","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+note+indMetrics([["Products (example)",items(sv).length],
   ["Orders today",18+S.indEntries.length],["Low stock alerts",2],["Entries",S.indEntries.length]])+
   indItems(sv,"View product","stock")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Sample order / POS</h2>'+scenarioBar(sv)+note+
  indForm("Customer name (example)","Full name","Record sample order",items(sv))+
  '<label class="ds-lab">Discount: <b id="dsIndAmtVal">'+S.indAmt+'%</b>'+
  '<input id="dsIndAmt" type="range" min="0" max="50" step="5" value="'+S.indAmt+'"></label></section>';
 if(S.page===2)return '<section class="ds-sec"><h2>Loyalty & campaigns (example)</h2>'+note+
  '<p>Generated offer code: <b>'+(S.indCode||"none yet")+'</b></p>'+
  '<button class="ds-btn ds-gold" data-ds="indcode" data-arg="Offer code">Generate sample offer code</button>'+
  indSearch(sv,"Mark enrolled")+'</section>';
 return indReport(sv,"Sales report");
}
function mediaCreatorBody(sv){
 var note='<p class="ds-ok">Sample only — no real streaming, membership or payment.</p>';
 if(S.page===0)return hero(sv,"Play sample content","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+note+indMetrics([["Titles (example)",items(sv).length],
   ["Viewers today",420],["Members (example)",86+S.indEntries.length],["Entries",S.indEntries.length]])+
   indItems(sv,"Watch","views")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Membership (example)</h2>'+scenarioBar(sv)+note+
  indForm("Member name (example)","Full name","Join sample membership",items(sv))+
  '<p>Playback progress: '+S.indProg+'%</p>'+
  '<button class="ds-btn ds-gold" data-ds="indprog" data-arg="Sample playback">Play next part</button></section>';
 if(S.page===2)return '<section class="ds-sec"><h2>Content schedule (example)</h2>'+
  indSearch(sv,"Mark scheduled")+
  '<h3>Choose a sample publish slot</h3><div class="ds-row">'+
  ["Sat 10:00","Sat 14:00","Sun 11:00","Mon 16:00"].map(function(t){
   return '<button class="ds-btn'+(S.slot===t?" ds-gold":"")+'" data-ds="indslot" data-arg="'+t+'">'+t+'</button>'}).join("")+
  '</div>'+(S.slot?'<p class="ds-ok">Slot selected: '+E(S.slot)+' (example).</p>':"")+'</section>';
 return '<section class="ds-sec"><h2>Asset library (example)</h2>'+note+
  indForm("Asset name (example)","e.g. Promo video master","Record sample asset",items(sv))+
  '<button class="ds-btn" data-ds="export">Download CSV report</button></section>'+faqBlock();
}
function spaceBody(sv){
 var note='<p class="ds-ok">Illustrative data — no real satellite, imagery or ground station.</p>';
 if(S.page===0)return hero(sv,"Analyse sample imagery","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+note+indMetrics([["Images / objects (example)",items(sv).length],
   ["Passes today",6],["Reports",S.indEntries.length],["Entries",S.indEntries.length]])+
   indBars(sv,"%")+indItems(sv,"View","coverage")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Passes & analysis</h2>'+scenarioBar(sv)+note+
  '<p>Analysis progress: '+S.indProg+'%</p>'+
  '<div class="ds-bar"><span>Analysis</span><i style="width:'+S.indProg+'%"></i><b>'+S.indProg+'%</b></div>'+
  '<button class="ds-btn ds-gold" data-ds="indprog" data-arg="Imagery analysis">Run next analysis stage</button>'+
  indForm("Area name (example)","e.g. Coastal district","Request sample analysis",items(sv))+'</section>';
 if(S.page===2)return '<section class="ds-sec"><h2>Tracking</h2>'+note+
  indSearch(sv,"Mark tracked")+'</section>';
 return indReport(sv,"Remote sensing report");
}
function bioBody(sv){
 var note='<p class="ds-ok">Sample research workflow only — no medical advice, diagnosis or treatment.</p>';
 if(S.page===0)return hero(sv,"Open lab queue","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+note+indMetrics([["Samples / datasets",items(sv).length],
   ["In queue",9],["Completed (example)",34+S.indEntries.length],["Entries",S.indEntries.length]])+
   indItems(sv,"View","load")+'</section>';
 if(S.page===1){
  var stages=["Intake","Quality check","Analysis","Report"];
  return '<section class="ds-sec"><h2>Pipeline (example)</h2>'+scenarioBar(sv)+note+
   '<div class="ds-grid">'+stages.map(function(st,i){
    return '<article class="ds-stage'+(S.indStep>i?" done":S.indStep===i?" now":"")+'"><span class="ds-chip">Step '+(i+1)+
     '</span><h3>'+st+'</h3><p>'+(S.indStep>i?"✓ Completed (example)":S.indStep===i?"Ready to run":"Waiting")+'</p></article>'}).join("")+'</div>'+
   '<button class="ds-btn ds-gold" data-ds="indstep" data-arg="Lab pipeline">Run next step (example)</button></section>';
 }
 if(S.page===2)return '<section class="ds-sec"><h2>Samples (example)</h2>'+note+
  indForm("Sample ID (example)","e.g. SPEC-001","Record sample specimen",items(sv))+
  indSearch(sv,"Mark stored")+'</section>';
 return indReport(sv,"Research data report");
}

function mfgBody(sv){
 if(S.page===0)return hero(sv,"See machines","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+indMetrics([["Lines / machines (example)",items(sv).length],
   ["Output today",1240+S.indEntries.length],["Quality pass (example)","97%"],["Entries",S.indEntries.length]])+
   indBars(sv,"%")+indItems(sv,"View","output")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Machine status</h2>'+scenarioBar(sv)+
  items(sv).map(function(x){var up=!S.down[x];
   return '<div class="ds-line"><span><b>'+E(x)+'</b> · '+(up?"Running":"Stopped (example)")+'</span>'+
    '<button class="ds-btn" data-ds="incident" data-arg="'+E(x)+'">'+(up?"Simulate stop":"Restart machine")+'</button></div>'}).join("")+
  '<button class="ds-btn ds-gold" data-ds="refreshstatus">Refresh status</button>'+
  '<p>Last check #'+S.statusTick+' (example).</p></section>';
 if(S.page===2)return '<section class="ds-sec"><h2>Quality inspection (example)</h2>'+
  '<p>Inspection progress: '+S.indProg+'%</p>'+
  '<div class="ds-bar"><span>Inspection</span><i style="width:'+S.indProg+'%"></i><b>'+S.indProg+'%</b></div>'+
  '<button class="ds-btn ds-gold" data-ds="indprog" data-arg="Quality inspection">Inspect next batch</button>'+
  indSearch(sv,"Mark passed")+'</section>';
 return '<section class="ds-sec"><h2>Maintenance (example)</h2>'+
  indForm("Machine / job (example)","e.g. Packing machine service","Record sample job",items(sv))+
  '<button class="ds-btn" data-ds="export">Download CSV report</button></section>'+faqBlock();
}
function cityBody(sv){
 var note='<p class="ds-ok">Sample city data — no real city system is controlled.</p>';
 if(S.page===0)return hero(sv,"See traffic","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+note+indMetrics([["Zones / services (example)",items(sv).length],
   ["Reports today",26+S.indEntries.length],["Alerts",3],["Entries",S.indEntries.length]])+
   indBars(sv,"%")+indItems(sv,"View","load")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Traffic (example)</h2>'+scenarioBar(sv)+note+
  indSearch(sv,"Mark reviewed")+
  '<div class="ds-row">'+["All","Busy","Clear"].map(function(f){
   return '<button class="ds-btn'+(S.indFilter===f?" ds-gold":"")+'" data-ds="indfilter" data-arg="'+f+'">'+f+'</button>'}).join("")+
  '</div><p>Traffic filter: '+E(S.indFilter)+' (example).</p></section>';
 if(S.page===2)return '<section class="ds-sec"><h2>Waste collection (example)</h2>'+note+
  indForm("Route / area (example)","e.g. Market area route","Save sample route",items(sv))+
  '<p>Collection progress: '+S.indProg+'%</p>'+
  '<button class="ds-btn ds-gold" data-ds="indprog" data-arg="Waste collection">Complete next route part</button></section>';
 return '<section class="ds-sec"><h2>Street lighting (example)</h2>'+note+
  items(sv).map(function(x){var on=S.devices[x]!==false;
   return '<div class="ds-line"><span><b>'+E(x)+'</b> · '+(on?"On":"Off")+'</span>'+
    '<button class="ds-btn" data-ds="device" data-arg="'+E(x)+'">'+(on?"Turn off":"Turn on")+'</button></div>'}).join("")+
  '<label class="ds-lab">Brightness: <b id="dsIndAmtVal">'+S.indAmt+'%</b>'+
  '<input id="dsIndAmt" type="range" min="0" max="100" step="5" value="'+S.indAmt+'"></label></section>'+faqBlock();
}
function researchBody(sv){
 if(S.page===0)return hero(sv,"Open experiments","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+indMetrics([["Projects / topics (example)",items(sv).length],
   ["Researchers",14],["Milestones done",S.indStep],["Entries",S.indEntries.length]])+
   indItems(sv,"View","progress")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Experiments (example)</h2>'+scenarioBar(sv)+
  indForm("Experiment name (example)","e.g. Sensor trial 03","Record sample experiment",items(sv))+
  indSearch(sv,"Mark analysed")+'</section>';
 if(S.page===2)return '<section class="ds-sec"><h2>Learning check (example)</h2>'+
  '<p>Question: what does a qubit hold?</p><div class="ds-row">'+
  '<button class="ds-btn" data-ds="indquiz" data-arg="wrong">Only 0 or only 1, never both</button>'+
  '<button class="ds-btn" data-ds="indquiz" data-arg="right">A superposition of 0 and 1</button>'+
  '<button class="ds-btn" data-ds="indquiz" data-arg="wrong">A password</button></div>'+
  (S.quiz?'<p class="ds-ok">'+E(S.quiz)+'</p>':"<p>Choose an answer.</p>")+
  '<p>Learning progress: '+S.indProg+'%</p>'+
  '<button class="ds-btn ds-gold" data-ds="indprog" data-arg="Learning module">Complete next lesson part</button></section>';
 return '<section class="ds-sec"><h2>Lab booking (example)</h2>'+
  indForm("Researcher name (example)","Full name","Book sample lab slot",items(sv))+
  '<h3>Choose a sample time slot</h3><div class="ds-row">'+
  ["Sat 10:00","Sat 14:00","Sun 11:00","Mon 16:00"].map(function(t){
   return '<button class="ds-btn'+(S.slot===t?" ds-gold":"")+'" data-ds="indslot" data-arg="'+t+'">'+t+'</button>'}).join("")+
  '</div>'+(S.slot?'<p class="ds-ok">Slot selected: '+E(S.slot)+' (example).</p>':"")+'</section>'+faqBlock();
}
function marketingBody(sv){
 var note='<p class="ds-ok">Sample only — no real ad spend or post, and nothing is sent.</p>';
 if(S.page===0)return hero(sv,"Plan social posts","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+note+indMetrics([["Channels / campaigns",items(sv).length],
   ["Reach (example)","48,200"],["Leads (example)",132+S.indEntries.length],["Entries",S.indEntries.length]])+
   indBars(sv,"%")+indItems(sv,"View","reach")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Social schedule (example)</h2>'+scenarioBar(sv)+note+
  indForm("Post title (example)","e.g. Eid offer post","Schedule sample post",items(sv))+
  indSearch(sv,"Mark scheduled")+'</section>';
 if(S.page===2){
  var clicks=Math.round(S.indAmt*10*2.4);
  return '<section class="ds-sec"><h2>Ads estimate (example)</h2>'+note+
   '<label class="ds-lab">Sample budget: <b id="dsIndAmtVal">'+money(S.indAmt)+'</b>'+
   '<input id="dsIndAmt" type="range" min="10" max="200" step="5" value="'+S.indAmt+'"></label>'+
   '<p>Estimated sample clicks: <b>'+clicks+'</b> (illustration only, not a guarantee).</p>'+
   indForm("Campaign name (example)","e.g. Winter sale","Record sample campaign",items(sv))+'</section>';
 }
 return '<section class="ds-sec"><h2>Business messaging (example)</h2>'+note+
  indForm("Customer name (example)","Full name","Queue sample message",items(sv))+
  '</section>'+featGrid(sv)+faqBlock();
}

function brandContentBody(sv){
 if(S.page===0)return hero(sv,"Open production","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+indMetrics([["Brand assets (example)",items(sv).length],
   ["Projects",8+S.indEntries.length],["Assets approved",21],["Entries",S.indEntries.length]])+
   indItems(sv,"View","readiness")+
   Object.keys(S.toggles).map(function(k){
    return '<div class="ds-line"><span>'+k+' (sample setting)</span><button class="ds-btn" data-ds="toggle" data-arg="'+k+'">'+
     (S.toggles[k]?"On":"Off")+'</button></div>'}).join("")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Content production (example)</h2>'+scenarioBar(sv)+
  indForm("Content title (example)","e.g. Company profile article","Record sample content",items(sv))+
  '<p>Production progress: '+S.indProg+'%</p>'+
  '<button class="ds-btn ds-gold" data-ds="indprog" data-arg="Content production">Complete next stage</button></section>';
 if(S.page===2)return '<section class="ds-sec"><h2>Localisation (example)</h2>'+
  indSearch(sv,"Mark translated")+
  '<div class="ds-row">'+["All","Bengali","Arabic","Spanish"].map(function(f){
   return '<button class="ds-btn'+(S.indFilter===f?" ds-gold":"")+'" data-ds="indfilter" data-arg="'+f+'">'+f+'</button>'}).join("")+
  '</div><p>Language filter: '+E(S.indFilter)+' (example).</p></section>';
 return '<section class="ds-sec"><h2>Deck & profile (example)</h2>'+
  indForm("Deck name (example)","e.g. Investor pitch deck","Record sample deck",items(sv))+
  '<button class="ds-btn" data-ds="export">Download CSV report</button></section>'+faqBlock();
}
function bizBody(sv){
 var note='<p class="ds-ok">Sample only — no real invoice, payment or company record.</p>';
 if(S.page===0)return hero(sv,"Create sample invoice","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+note+indMetrics([["Modules / records",items(sv).length],
   ["Open tasks",12],["Deals in pipeline",7+S.indStep],["Entries",S.indEntries.length]])+
   indItems(sv,"View","activity")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Invoices (example)</h2>'+scenarioBar(sv)+note+
  indForm("Client name (example)","Company name","Create sample invoice",items(sv))+
  '<label class="ds-lab">Invoice amount: <b id="dsIndAmtVal">'+money(S.indAmt*10)+'</b>'+
  '<input id="dsIndAmt" type="range" min="10" max="200" step="5" value="'+S.indAmt+'"></label></section>';
 if(S.page===2){
  var stages=["New lead","Qualified","Proposal","Won"];
  return '<section class="ds-sec"><h2>CRM pipeline (example)</h2>'+note+
   '<div class="ds-grid">'+stages.map(function(st,i){
    return '<article class="ds-stage'+(S.indStep>i?" done":S.indStep===i?" now":"")+'"><span class="ds-chip">Stage '+(i+1)+
     '</span><h3>'+st+'</h3><p>'+(S.indStep>i?"✓ Passed (example)":S.indStep===i?"Current stage":"Waiting")+'</p></article>'}).join("")+'</div>'+
   '<button class="ds-btn ds-gold" data-ds="indstep" data-arg="CRM deal">Advance deal (example)</button></section>';
 }
 return '<section class="ds-sec"><h2>Documents (example)</h2>'+note+
  indSearch(sv,"Mark archived")+'</section>'+featGrid(sv)+faqBlock();
}
function hrBody(sv){
 var note='<p class="ds-ok">Sample only — no real job, salary payment or employee record.</p>';
 if(S.page===0)return hero(sv,"See payroll sample","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+note+indMetrics([["Jobs / records (example)",items(sv).length],
   ["Applications",38+S.indEntries.length],["Employees (example)",64],["Entries",S.indEntries.length]])+
   indItems(sv,"View","interest")+'</section>';
 if(S.page===1){
  var net=Math.round(S.indAmt*100*0.92);
  return '<section class="ds-sec"><h2>Payroll estimate (example)</h2>'+scenarioBar(sv)+note+
   '<label class="ds-lab">Gross salary: <b id="dsIndAmtVal">'+money(S.indAmt*10)+'</b>'+
   '<input id="dsIndAmt" type="range" min="10" max="200" step="5" value="'+S.indAmt+'"></label>'+
   '<p>Estimated net after sample deductions: <b>'+money(net/10)+'</b> (illustration only).</p>'+
   indForm("Employee name (example)","Full name","Record sample payslip",items(sv))+'</section>';
 }
 if(S.page===2)return '<section class="ds-sec"><h2>Attendance & leave (example)</h2>'+note+
  indForm("Employee name (example)","Full name","Record sample leave request",items(sv))+
  indSearch(sv,"Mark present")+'</section>';
 return '<section class="ds-sec"><h2>Training (example)</h2>'+note+
  '<p>Course progress: '+S.indProg+'%</p>'+
  '<div class="ds-bar"><span>Training</span><i style="width:'+S.indProg+'%"></i><b>'+S.indProg+'%</b></div>'+
  '<button class="ds-btn ds-gold" data-ds="indprog" data-arg="Employee training">Complete next module</button>'+
  indSearch(sv,"Mark completed")+'</section>'+faqBlock();
}
function legalBody(sv){
 var note='<p class="ds-ok">Sample workflow only — this demo is not legal advice.</p>';
 if(S.page===0)return hero(sv,"Draft sample contract","page1")+scenarioBar(sv)+
  '<section class="ds-sec">'+indNote()+note+indMetrics([["Cases / documents",items(sv).length],
   ["Hearings this week (example)",4],["Deadlines",6],["Entries",S.indEntries.length]])+
   indItems(sv,"View case","activity")+'</section>';
 if(S.page===1)return '<section class="ds-sec"><h2>Contracts (example)</h2>'+scenarioBar(sv)+note+
  indForm("Party name (example)","Company / person name","Generate sample document",items(sv))+
  '<p>Generated document code: <b>'+(S.indCode||"none yet")+'</b></p>'+
  '<button class="ds-btn ds-gold" data-ds="indcode" data-arg="Document">Generate sample document code</button></section>';
 if(S.page===2)return '<section class="ds-sec"><h2>Compliance (example)</h2>'+note+
  indSearch(sv,"Mark done")+
  '<div class="ds-row">'+[7,30,90].map(function(d){
   return '<button class="ds-btn'+(S.range===d?" ds-gold":"")+'" data-ds="range" data-arg="'+d+'">'+d+' days</button>'}).join("")+
  '</div><p>Showing deadlines in next '+S.range+' days (example).</p></section>';
 return '<section class="ds-sec"><h2>Registration steps (example)</h2>'+note+
  indForm("Business name (example)","e.g. Sample Traders","Record sample application",items(sv))+
  '<button class="ds-btn" data-ds="export">Download CSV report</button></section>'+faqBlock();
}
var BODIES=[webBody,shopBody,mobileBody,saasBody,aiBody,dataBody,cloudBody,cyberBody,robotBody,iotBody,xrBody,gameBody,finBody,mediaBody,uxBody,supportBody,consultBody,frontierBody,healthBody,bankBody,eduBody,govBody,mobilityBody,energyBody,telecomBody,consumerBody,devBody,semiBody,agriBody,propBody,retailBody,mediaCreatorBody,spaceBody,bioBody,mfgBody,cityBody,researchBody,marketingBody,brandContentBody,bizBody,hrBody,legalBody];


/* ---- V51 bespoke per-service workflow (first 6 tech categories) ---- */
var BESPOKE={"business-website-development": ["Homepage enquiry funnel planner", "Primary goal", ["Get enquiries", "Sell a service", "Book consultations"], "Pages planned", "Business name (example)", "Build funnel plan", "funnel plan"], "website-redesign": ["Before/after redesign estimator", "Biggest problem", ["Slow loading", "Dated design", "Low enquiries"], "Pages to redesign", "Current site name (example)", "Estimate redesign scope", "redesign scope"], "web-application-development": ["Workflow state-machine builder", "Workflow type", ["Approval flow", "Booking flow", "Order flow"], "Steps in workflow", "Workflow name (example)", "Generate state map", "state map"], "landing-page-campaign-site": ["Campaign variant tester", "Traffic source", ["Search ads", "Social ads", "Email list"], "Daily visitors expected", "Campaign name (example)", "Project variant result", "variant projection"], "cms-website": ["Editorial publishing queue", "Content type", ["Blog posts", "Product pages", "News updates"], "Items per month", "Section name (example)", "Schedule publishing queue", "publishing queue"], "customer-portal-intranet": ["Portal role-access planner", "User role", ["Customer", "Staff", "Manager"], "Users to onboard", "Department (example)", "Plan role access", "access plan"], "web-performance-technical-seo": ["Speed budget checker", "Page type", ["Homepage", "Product page", "Blog article"], "Target load seconds x10", "Page name (example)", "Check speed budget", "speed budget"], "accessibility-localization": ["Language coverage planner", "Target language", ["Bangla", "Arabic", "Spanish"], "Pages to localise", "Site section (example)", "Plan language coverage", "coverage plan"], "online-store-development": ["Store launch checklist calculator", "Store type", ["Grocery", "Fashion", "Electronics"], "Products to list", "Store name (example)", "Calculate launch scope", "launch scope"], "marketplace-platform": ["Seller commission simulator", "Marketplace type", ["Products", "Services", "Rentals"], "Sellers expected", "Marketplace name (example)", "Simulate commission", "commission model"], "booking-appointment-system": ["Slot capacity planner", "Booking type", ["Clinic visits", "Salon chairs", "Consultations"], "Slots per day", "Business name (example)", "Plan slot capacity", "capacity plan"], "restaurant-retail-pos-system": ["Till shift reconciler", "Outlet type", ["Restaurant", "Retail shop", "Cafe"], "Orders per shift", "Outlet name (example)", "Reconcile sample shift", "shift summary"], "payment-integration-support": ["Checkout method mixer", "Main method", ["Cards", "Mobile banking", "Bank transfer"], "Monthly transactions x10", "Shop name (example)", "Model method mix", "method mix"], "inventory-order-management": ["Reorder point calculator", "Stock type", ["Fast-moving", "Seasonal", "Perishable"], "Units sold per week", "Product name (example)", "Calculate reorder point", "reorder point"], "android-app-development": ["Play release readiness checker", "App type", ["Business app", "Shopping app", "Utility app"], "Screens built", "App name (example)", "Check release readiness", "readiness report"], "ios-app-development": ["App Store review planner", "App type", ["Business app", "Shopping app", "Utility app"], "Screens built", "App name (example)", "Plan review submission", "review plan"], "cross-platform-app": ["Shared-code coverage estimator", "Platforms", ["Android + iOS", "Android + Web", "All three"], "Features planned", "App name (example)", "Estimate shared coverage", "coverage estimate"], "progressive-web-app-pwa": ["Offline capability planner", "Offline need", ["Read-only cache", "Form queue", "Full offline"], "Pages to cache", "App name (example)", "Plan offline mode", "offline plan"], "app-prototype-mvp": ["MVP scope cutter", "Core feature", ["Booking", "Payments", "Chat"], "Features wished", "Product name (example)", "Cut to MVP scope", "MVP scope"], "app-maintenance-release-support": ["Release cadence planner", "Update type", ["Bug fixes", "New features", "OS updates"], "Releases per quarter", "App name (example)", "Plan release cadence", "release plan"], "custom-business-software": ["Manual-process automation mapper", "Process area", ["Invoicing", "Approvals", "Reporting"], "Hours spent weekly", "Process name (example)", "Map automation gain", "automation map"], "saas-product-development": ["Subscription tier designer", "Billing model", ["Monthly", "Annual", "Usage-based"], "Expected customers x10", "Product name (example)", "Design tier structure", "tier structure"], "crm-system": ["Lead pipeline forecaster", "Lead source", ["Website", "Referrals", "Ads"], "Leads per month", "Team name (example)", "Forecast pipeline", "pipeline forecast"], "erp-operations-system": ["Module rollout sequencer", "First module", ["Inventory", "Accounting", "HR"], "Departments involved", "Company name (example)", "Sequence rollout", "rollout sequence"], "api-development-integration": ["Endpoint contract designer", "Integration target", ["Payments", "CRM", "Maps"], "Endpoints needed", "System name (example)", "Draft API contract", "API contract"], "legacy-software-modernization": ["Migration risk scorer", "Legacy type", ["Desktop app", "Old website", "Spreadsheet system"], "Years in use", "System name (example)", "Score migration risk", "risk score"], "desktop-software": ["Offline sync planner", "Work type", ["Data entry", "Design work", "Accounting"], "Devices to sync", "Team name (example)", "Plan device sync", "sync plan"], "ai-chatbot-assistant": ["Answer-quality tuner", "Bot job", ["Support answers", "Lead capture", "Order status"], "Questions per day", "Bot name (example)", "Tune answer quality", "quality setting"], "ai-automation-workflow": ["Automation ROI estimator", "Task type", ["Email sorting", "Data entry", "Report drafting"], "Hours saved weekly", "Workflow name (example)", "Estimate automation ROI", "ROI estimate"], "generative-ai-content-tools": ["Content batch planner", "Content type", ["Product copy", "Social posts", "Blog drafts"], "Pieces per week", "Brand name (example)", "Plan content batch", "batch plan"], "computer-vision": ["Detection threshold tuner", "Detection target", ["Defects", "Faces (example)", "Objects"], "Images per hour x10", "Line name (example)", "Tune detection threshold", "threshold setting"], "voice-ai-speech-tools": ["Call-flow script builder", "Call purpose", ["Booking", "Support", "Survey"], "Call minutes target x10", "Service name (example)", "Build call script", "call script"], "recommendation-system": ["Recommendation blend mixer", "Catalogue type", ["Products", "Articles", "Videos"], "Items in catalogue x10", "Store name (example)", "Mix recommendation blend", "blend recipe"], "predictive-analytics-ml-model": ["Forecast horizon planner", "Forecast target", ["Sales", "Demand", "Churn"], "Months of history", "Dataset name (example)", "Plan forecast model", "model plan"], "ai-agent-systems": ["Agent task-scope limiter", "Agent job", ["Research", "Data entry", "Scheduling"], "Tasks per day", "Agent name (example)", "Set agent scope", "scope limit"], "responsible-ai-review": ["AI risk review scorer", "Use case", ["Chatbot", "Hiring aid", "Content generation"], "Users affected x10", "System name (example)", "Score review risk", "risk review"], "database-development": ["Schema growth planner", "Data type", ["Orders", "Users", "Documents"], "Records per month x100", "Database name (example)", "Plan schema growth", "growth plan"], "data-dashboard-business-intelligence": ["KPI board designer", "Audience", ["Owner", "Sales team", "Operations"], "KPIs to show", "Board name (example)", "Design KPI board", "KPI board"], "data-cleaning-migration": ["Data quality triage", "Problem type", ["Duplicates", "Missing fields", "Wrong formats"], "Rows to clean x100", "Dataset name (example)", "Triage data quality", "triage report"], "data-pipeline-etl": ["Pipeline freshness planner", "Source type", ["Shop system", "Spreadsheets", "API feed"], "Runs per day", "Pipeline name (example)", "Plan pipeline freshness", "freshness plan"], "data-warehouse-lakehouse-planning": ["Storage tier planner", "Data volume", ["Small", "Medium", "Large"], "Months to retain", "Warehouse name (example)", "Plan storage tiers", "tier plan"], "geospatial-map-data-application": ["Map layer planner", "Map use", ["Delivery zones", "Store locator", "Field survey"], "Layers needed", "Area name (example)", "Plan map layers", "layer plan"], "data-governance-quality": ["Access policy planner", "Data sensitivity", ["Public", "Internal", "Confidential"], "Teams with access", "Dataset name (example)", "Draft access policy", "access policy"], "cloud-setup-migration": ["Migration wave planner", "Workload type", ["Website", "Database", "File storage"], "Servers to migrate", "Workload name (example)", "Plan migration waves", "migration plan"], "devops-ci-cd": ["Pipeline stage designer", "Release style", ["On every commit", "Daily release", "Manual approval"], "Pipeline stages", "Repository name (example)", "Design pipeline stages", "pipeline design"], "server-hosting-management": ["Capacity headroom checker", "Server role", ["Web server", "Database server", "Mail server"], "Monthly visitors x100", "Server name (example)", "Check capacity headroom", "capacity report"], "cloud-cost-optimization": ["Idle-resource savings finder", "Cost area", ["Compute", "Storage", "Data transfer"], "Monthly bill units", "Account name (example)", "Find idle savings", "savings estimate"], "backup-disaster-recovery": ["Recovery-time objective setter", "Data type", ["Orders", "Documents", "User accounts"], "Restore hours target", "System name (example)", "Set recovery objective", "recovery objective"], "container-kubernetes-support": ["Replica scaling simulator", "Service type", ["API service", "Worker queue", "Web frontend"], "Requests per minute x10", "Service name (example)", "Simulate replica scaling", "scaling model"], "site-reliability-engineering-sre": ["Error-budget tracker", "Service tier", ["Critical", "Standard", "Internal"], "Uptime target x10", "Service name (example)", "Track error budget", "error budget"], "ethical-hacking-security-testing": ["Authorised test scope planner", "Target type", ["Website", "Mobile app", "Office network"], "Systems in scope", "Target name (example)", "Plan authorised test scope", "test scope"], "website-security-hardening": ["Hardening checklist scorer", "Site type", ["Business site", "Online store", "Customer portal"], "Plugins installed", "Site name (example)", "Score hardening checklist", "hardening score"], "vulnerability-assessment": ["Finding severity triager", "Finding type", ["Outdated software", "Weak settings", "Exposed service"], "Assets scanned", "Asset group (example)", "Triage finding severity", "severity triage"], "security-monitoring-soc-support": ["Alert threshold tuner", "Alert source", ["Login attempts", "File changes", "Network traffic"], "Alerts per day", "Team name (example)", "Tune alert thresholds", "threshold profile"], "incident-response-planning": ["Incident playbook sequencer", "Incident type", ["Account takeover", "Malware alert", "Data exposure"], "Responders on call", "Organisation name (example)", "Sequence response playbook", "response playbook"], "identity-access-management": ["Least-privilege role designer", "Department", ["Sales", "Finance", "Engineering"], "Staff accounts", "Department name (example)", "Design least-privilege roles", "role design"], "privacy-compliance-readiness": ["Data inventory mapper", "Data category", ["Customer records", "Employee records", "Payment data"], "Systems holding data", "Business name (example)", "Map data inventory", "inventory map"], "security-awareness-training": ["Phishing drill planner", "Audience", ["All staff", "Finance team", "Managers"], "Staff to train", "Company name (example)", "Plan phishing drill", "drill plan"], "robotics-automation": ["Pick-cycle time estimator", "Task type", ["Pick and place", "Packing", "Sorting"], "Cycles per hour", "Cell name (example)", "Estimate cycle time", "cycle estimate"], "control-systems": ["Feedback loop tuner", "Loop type", ["Temperature", "Motor speed", "Water level"], "Setpoint level", "Loop name (example)", "Tune feedback loop", "loop setting"], "industrial-automation-concept": ["Line bottleneck finder", "Line stage", ["Feeding", "Assembly", "Inspection"], "Units per shift", "Line name (example)", "Find line bottleneck", "bottleneck report"], "warehouse-automation": ["Robot route planner", "Warehouse zone", ["Receiving", "Storage aisles", "Dispatch"], "Orders per day", "Warehouse name (example)", "Plan robot routes", "route plan"], "drone-software-mission-planning": ["Survey flight planner", "Mission type", ["Field survey", "Roof inspection", "Mapping"], "Area hectares", "Site name (example)", "Plan survey flight", "flight plan"], "computer-vision-for-robotics": ["Grasp-point detector tuner", "Object type", ["Boxes", "Bottles", "Parts"], "Items per minute", "Cell name (example)", "Tune grasp detection", "detection setting"], "human-machine-interface-hmi": ["Operator screen layout planner", "Operator role", ["Line operator", "Supervisor", "Maintenance"], "Screens needed", "Machine name (example)", "Plan screen layout", "layout plan"], "digital-twin-for-machines": ["Twin sensor coverage planner", "Machine type", ["Motor", "Conveyor", "Pump"], "Sensors fitted", "Machine name (example)", "Plan sensor coverage", "coverage plan"], "iot-dashboard": ["Device fleet health board", "Device type", ["Temperature sensors", "Meters", "Trackers"], "Devices online", "Fleet name (example)", "Build fleet health board", "health board"], "embedded-systems-concept": ["Firmware feature budgeter", "Device type", ["Controller", "Sensor node", "Display unit"], "Features planned", "Device name (example)", "Budget firmware features", "feature budget"], "smart-home-building-automation": ["Room automation scene builder", "Space type", ["Home", "Office", "Shop"], "Rooms to automate", "Building name (example)", "Build automation scenes", "scene set"], "sensor-data-collection": ["Sampling interval planner", "Sensor type", ["Temperature", "Humidity", "Air quality"], "Readings per hour", "Site name (example)", "Plan sampling interval", "sampling plan"], "wearable-health-device-software": ["Activity goal tracker designer", "Metric type", ["Steps", "Sleep", "Heart rate"], "Daily goal x100", "Device name (example)", "Design goal tracker", "tracker design"], "edge-computing": ["Edge filter ratio simulator", "Data type", ["Video frames", "Sensor readings", "Machine logs"], "Events per second x10", "Site name (example)", "Simulate edge filtering", "filter model"], "iot-security-review": ["Device exposure scorer", "Device type", ["Camera", "Gateway", "Sensor"], "Devices deployed", "Site name (example)", "Score device exposure", "exposure score"], "ar-product-viewer": ["AR placement scale checker", "Product type", ["Furniture", "Appliance", "Machine"], "Product size cm x10", "Product name (example)", "Check placement scale", "scale check"], "vr-training-experience": ["Training scenario sequencer", "Skill type", ["Safety drill", "Machine operation", "Customer service"], "Trainees per session", "Course name (example)", "Sequence training scenario", "scenario sequence"], "virtual-showroom-tour": ["Tour hotspot planner", "Space type", ["Showroom", "Property", "Exhibition"], "Hotspots planned", "Venue name (example)", "Plan tour hotspots", "hotspot plan"], "mixed-reality-work-tools": ["Overlay task-card designer", "Job type", ["Maintenance", "Inspection", "Assembly"], "Steps per task", "Team name (example)", "Design overlay task cards", "task-card set"], "3d-product-configurator": ["Option combination counter", "Product type", ["Chair", "Vehicle", "Equipment"], "Options per group", "Product name (example)", "Count option combinations", "combination count"], "spatial-computing-prototype": ["Gesture interaction mapper", "Gesture type", ["Pinch select", "Point and tap", "Hand wave"], "Actions to map", "Prototype name (example)", "Map gesture interactions", "gesture map"], "2d-3d-game-prototype": ["Core loop difficulty tuner", "Game type", ["Platformer", "Puzzle", "Racing"], "Levels planned", "Game name (example)", "Tune core-loop difficulty", "difficulty curve"], "mobile-game-development": ["Session length balancer", "Genre", ["Casual puzzle", "Arcade", "Strategy"], "Minutes per session", "Game name (example)", "Balance session length", "session balance"], "gamification-for-business": ["Reward points economy designer", "Behaviour", ["Repeat purchase", "Training completion", "Referrals"], "Points per action x10", "Programme name (example)", "Design points economy", "points economy"], "interactive-simulation-serious-game": ["Decision outcome simulator", "Scenario type", ["Business choices", "Safety choices", "Budget choices"], "Decision rounds", "Scenario name (example)", "Simulate decision outcomes", "outcome simulation"], "game-ui-ux": ["HUD readability checker", "Screen type", ["Gameplay HUD", "Inventory", "Main menu"], "Elements on screen", "Game name (example)", "Check HUD readability", "readability report"], "multiplayer-live-game-backend": ["Matchmaking pool simulator", "Match size", ["2 players", "4 players", "Team match"], "Players online x10", "Game name (example)", "Simulate matchmaking pool", "matchmaking model"], "blockchain-prototype-proof-of-concept": ["Testnet proof-of-concept planner", "Use case", ["Supply tracking", "Record verification", "Loyalty points"], "Records per day x10", "Project name (example)", "Plan testnet proof of concept", "proof-of-concept plan"], "smart-contract-development-support": ["Contract rule checker", "Rule type", ["Release on approval", "Time-locked release", "Multi-approver release"], "Approvers required", "Contract name (example)", "Check contract rules", "rule check"], "nft-digital-collectible-platform": ["Collectible mint planner", "Collection type", ["Art series", "Event passes", "Membership badges"], "Items in collection x10", "Collection name (example)", "Plan sample mint", "mint plan"], "web3-wallet-integration": ["Wallet connection flow tester", "Wallet type", ["Browser wallet", "Mobile wallet", "Hardware wallet"], "Accounts to link", "App name (example)", "Test connection flow", "connection test"], "token-loyalty-system": ["Points-to-token converter", "Reward type", ["Discounts", "Free items", "Member access"], "Points per reward x10", "Programme name (example)", "Convert points model", "conversion model"], "fintech-app-prototype": ["Payment flow simulator", "Payment type", ["Bill payment", "Transfer", "Top-up"], "Daily transactions x10", "App name (example)", "Simulate payment flow", "payment simulation"], "vfx-visual-technology": ["Shot effect layer planner", "Effect type", ["Glow and particles", "Screen replacement", "Environment extension"], "Shots to treat", "Production name (example)", "Plan effect layers", "effect plan"], "video-editing-post-production": ["Edit timeline builder", "Video type", ["Advert", "Tutorial", "Event highlight"], "Clips to edit", "Project name (example)", "Build edit timeline", "timeline plan"], "motion-graphics-animation": ["Animated title designer", "Title style", ["Logo reveal", "Lower third", "Explainer scene"], "Scenes to animate", "Brand name (example)", "Design animated titles", "title design"], "3d-modeling-product-visualization": ["Product turntable planner", "Product type", ["Furniture", "Gadget", "Packaging"], "Angles to render", "Product name (example)", "Plan turntable views", "turntable plan"], "cinematography-virtual-production-support": ["Virtual set shot planner", "Set type", ["Studio backdrop", "City street", "Product stage"], "Camera setups", "Shoot name (example)", "Plan virtual set shots", "shot plan"], "photo-retouching-compositing": ["Retouch pass sequencer", "Photo type", ["Portrait", "Product photo", "Property photo"], "Photos to retouch", "Shoot name (example)", "Sequence retouch passes", "retouch sequence"], "audio-podcast-production-tools": ["Episode loudness balancer", "Content type", ["Interview", "Solo talk", "Panel discussion"], "Episodes to master", "Show name (example)", "Balance episode loudness", "loudness report"], "ai-media-workflow": ["Media pipeline step mapper", "Media type", ["Short video", "Product photos", "Social clips"], "Assets per week x10", "Channel name (example)", "Map media pipeline", "pipeline map"], "ui-ux-design": ["Screen flow wireframer", "Product type", ["Mobile app", "Web dashboard", "Online store"], "Screens to design", "Product name (example)", "Wireframe screen flow", "wireframe set"], "ux-research-usability-testing": ["Usability test planner", "Task type", ["Sign-up flow", "Checkout flow", "Search flow"], "Test participants", "Product name (example)", "Plan usability test", "test plan"], "design-system-brand-ui-kit": ["Component token builder", "Component type", ["Buttons", "Cards", "Forms"], "Components needed", "Brand name (example)", "Build design tokens", "token set"], "product-strategy-mvp-design": ["MVP feature prioritiser", "Audience type", ["Consumers", "Businesses", "Internal team"], "Features proposed", "Product name (example)", "Prioritise MVP features", "priority list"], "interaction-motion-design": ["Micro-interaction timing tuner", "Interaction type", ["Button feedback", "Page transition", "Loading state"], "Interactions to tune", "App name (example)", "Tune interaction timing", "timing profile"], "inclusive-accessible-design": ["Contrast and target checker", "Interface type", ["Website", "Mobile app", "Kiosk screen"], "Screens to check", "Product name (example)", "Check contrast and targets", "accessibility check"], "it-support-help-desk": ["Ticket priority router", "Issue type", ["Cannot log in", "Slow device", "Software error"], "Tickets per day", "Company name (example)", "Route ticket priority", "routing plan"], "managed-website-app-care": ["Update maintenance scheduler", "Platform type", ["Website", "Mobile app", "Online store"], "Updates per month", "Site name (example)", "Schedule maintenance", "maintenance schedule"], "system-monitoring-uptime-watch": ["Uptime alert threshold setter", "Service type", ["Website", "API service", "Customer portal"], "Checks per hour", "Service name (example)", "Set uptime alerts", "alert profile"], "network-setup-support": ["Office network layout planner", "Office size", ["Small office", "Branch office", "Warehouse"], "Devices to connect x10", "Office name (example)", "Plan network layout", "network layout"], "device-workplace-it-setup": ["Workstation setup checklist builder", "Role type", ["Office staff", "Designer", "Support agent"], "Workstations to set up", "Company name (example)", "Build setup checklist", "setup checklist"], "software-license-asset-management": ["Licence renewal tracker", "Software type", ["Office suite", "Design tools", "Security software"], "Licences tracked x10", "Company name (example)", "Track licence renewals", "renewal tracker"], "customer-inquiry-project-intake-system": ["Inquiry triage queue designer", "Inquiry type", ["New project", "Support request", "Partnership"], "Inquiries per week", "Business name (example)", "Design triage queue", "triage queue"], "technology-consulting": ["Technology roadmap builder", "Goal type", ["Reduce manual work", "Grow online sales", "Improve reporting"], "Systems in use", "Company name (example)", "Build technology roadmap", "roadmap"], "digital-transformation-planning": ["Process digitisation sequencer", "Process type", ["Paper forms", "Manual approvals", "Stock records"], "Processes to digitise", "Organisation name (example)", "Sequence digitisation", "digitisation sequence"], "project-feasibility-assessment": ["Feasibility scoring model", "Project type", ["New app", "Automation", "Online store"], "Criteria to score", "Project name (example)", "Score feasibility", "feasibility score"], "technical-training-workshops": ["Workshop curriculum planner", "Audience", ["Beginners", "Office staff", "Technicians"], "Sessions planned", "Course name (example)", "Plan workshop curriculum", "curriculum plan"], "ai-automation-training": ["AI skills session designer", "Skill focus", ["Prompt writing", "Document automation", "Data summaries"], "Learners per session", "Team name (example)", "Design AI skills session", "session design"], "research-prototype-lab": ["Experiment hypothesis tester", "Experiment type", ["Interface concept", "Automation idea", "Data model"], "Trials to run", "Lab project (example)", "Test experiment hypothesis", "experiment result"], "vendor-tool-selection-support": ["Tool comparison scorer", "Tool type", ["Accounting software", "CRM system", "Design tool"], "Tools shortlisted", "Company name (example)", "Score tool comparison", "comparison score"], "smart-city-technology-concepts": ["City sensor coverage modeller", "City service", ["Traffic flow", "Street lighting", "Waste collection"], "Zones to model", "City project (example)", "Model sensor coverage", "coverage model"], "green-climate-tech-software": ["Carbon footprint estimator", "Activity type", ["Office energy", "Deliveries", "Cloud usage"], "Sites included", "Organisation name (example)", "Estimate carbon footprint", "footprint estimate"], "space-satellite-data-applications": ["Satellite imagery request planner", "Imagery use", ["Crop monitoring", "Land change", "Disaster mapping"], "Area square km x10", "Project name (example)", "Plan imagery request", "imagery plan"], "quantum-computing-readiness-education": ["Quantum readiness quiz builder", "Audience", ["Students", "Managers", "Engineers"], "Topics to cover", "Course name (example)", "Build readiness quiz", "quiz set"], "bioinformatics-health-tech-software": ["Sequence data pipeline planner", "Data type", ["Gene sequences", "Protein data", "Lab results"], "Samples per batch x10", "Lab name (example)", "Plan data pipeline", "sequence pipeline plan"], "autonomous-systems-research": ["Autonomy safety case builder", "System type", ["Delivery robot", "Inspection drone", "Warehouse vehicle"], "Scenarios to test", "System name (example)", "Build safety case", "safety case"], "healthtech-hospital-clinic-management-system": ["Ward bed allocation planner", "Department type", ["General ward", "Emergency", "Maternity"], "Beds to allocate", "Facility name (example)", "Allocate sample beds", "bed allocation plan"], "healthtech-telemedicine-platform": ["Video consult session planner", "Consult type", ["Follow-up", "New patient", "Specialist review"], "Sessions per day", "Clinic name (example)", "Plan consult sessions", "session schedule"], "healthtech-pharmacy-inventory-pos": ["Medicine expiry stock checker", "Stock type", ["Tablets", "Syrups", "Injections"], "Items to check x10", "Pharmacy name (example)", "Check expiry stock", "expiry report"], "healthtech-patient-appointment-records-portal": ["Appointment slot finder", "Visit type", ["Doctor visit", "Lab test", "Vaccination"], "Slots per day", "Portal name (example)", "Find appointment slots", "slot list"], "fintech-digital-banking-app-prototype": ["Account opening flow simulator", "Account type", ["Savings", "Current", "Student"], "Applications per day", "Bank name (example)", "Simulate account opening", "account flow simulation"], "fintech-microfinance-loan-management": ["Group loan instalment modeller", "Loan type", ["Group loan", "Individual loan", "Emergency loan"], "Members per group", "Branch name (example)", "Model instalments", "instalment model"], "fintech-payment-gateway-integration": ["Checkout payment route tester", "Payment method", ["Card", "Mobile banking", "Bank transfer"], "Transactions per day x10", "Store name (example)", "Test payment routes", "route test"], "fintech-fraud-detection-dashboard": ["Suspicious transaction triage board", "Alert type", ["Unusual amount", "New device", "Rapid transfers"], "Alerts per day", "Team name (example)", "Triage fraud alerts", "alert triage"], "edtech-learning-management-system-lms": ["Course module release planner", "Course type", ["Recorded", "Live cohort", "Self-paced"], "Modules to release", "Academy name (example)", "Plan module releases", "release plan"], "edtech-online-course-exam-platform": ["Exam question bank balancer", "Exam type", ["MCQ", "Written", "Mixed"], "Questions per exam", "Institute name (example)", "Balance question bank", "exam blueprint"], "edtech-school-management-system": ["Class timetable conflict checker", "Level", ["Primary", "Secondary", "College"], "Classes to schedule", "School name (example)", "Check timetable conflicts", "timetable check"], "edtech-virtual-classroom-setup": ["Live class attendance tracker designer", "Session type", ["Lecture", "Workshop", "Revision"], "Learners per class x10", "Centre name (example)", "Design attendance tracking", "attendance design"], "govtech-citizen-service-portal": ["Citizen service request router", "Service type", ["Certificate", "Licence", "Permit"], "Requests per day", "Office name (example)", "Route service requests", "request routing plan"], "govtech-digital-document-archive-system": ["Archive file indexing planner", "Document type", ["Land records", "Certificates", "Official letters"], "Files to index x10", "Archive name (example)", "Plan file indexing", "indexing plan"], "govtech-tender-procurement-portal": ["Tender bid deadline tracker", "Tender type", ["Works", "Goods", "Services"], "Bids to track", "Organisation name (example)", "Track bid deadlines", "deadline tracker"], "govtech-public-grievance-tracking-system": ["Grievance case ageing monitor", "Case type", ["Service delay", "Billing issue", "Infrastructure"], "Cases per week", "District office (example)", "Monitor case ageing", "ageing report"], "mobility-transport-fleet-tracking-management": ["Vehicle trip assignment board", "Vehicle type", ["Truck", "Van", "Motorbike"], "Vehicles available", "Fleet name (example)", "Assign sample trips", "trip assignment"], "mobility-transport-delivery-courier-management": ["Parcel delivery zone planner", "Parcel type", ["Documents", "Parcels", "Fragile goods"], "Parcels per day x10", "Courier name (example)", "Plan delivery zones", "zone plan"], "mobility-transport-warehouse-management-system": ["Shelf location slotting planner", "Goods type", ["Fast-moving", "Bulky", "Fragile"], "Shelves to slot x10", "Warehouse name (example)", "Plan shelf slotting", "slotting plan"], "mobility-transport-route-planning-optimisation": ["Multi-stop route sequencer", "Route type", ["Delivery round", "Service visits", "Collection round"], "Stops per route", "Company name (example)", "Sequence route stops", "route sequence"], "energy-climate-solar-plant-monitoring-dashboard": ["Solar panel output estimator", "Plant type", ["Rooftop", "Ground-mounted", "Hybrid"], "Panels installed x10", "Site name (example)", "Estimate panel output", "output estimate"], "energy-climate-energy-usage-analytics": ["Building energy waste finder", "Building type", ["Office", "Factory", "School"], "Meters to review", "Building name (example)", "Find energy waste", "waste report"], "energy-climate-esg-carbon-reporting": ["Emission source inventory builder", "Source type", ["Fuel", "Electricity", "Travel"], "Sources to record", "Organisation name (example)", "Build emission inventory", "emission inventory"], "energy-climate-smart-meter-data-platform": ["Meter reading anomaly checker", "Meter type", ["Electricity", "Water", "Gas"], "Readings per day x10", "Utility name (example)", "Check reading anomalies", "anomaly report"], "telecom-isp-billing-customer-portal": ["Broadband plan billing modeller", "Plan type", ["Home", "Business", "Student"], "Subscribers x10", "ISP name (example)", "Model plan billing", "billing model"], "telecom-network-monitoring-system": ["Network link health monitor designer", "Link type", ["Fibre", "Wireless", "Satellite backup"], "Links to monitor", "Provider name (example)", "Design link monitoring", "monitoring design"], "telecom-hotspot-voucher-management": ["Voucher batch planner", "Venue type", ["Cafe", "Hotel", "Campus"], "Vouchers per batch x10", "Venue name (example)", "Plan voucher batches", "voucher batch plan"], "telecom-tower-site-asset-tracking": ["Tower equipment inspection scheduler", "Asset type", ["Antenna", "Generator", "Battery bank"], "Sites to inspect", "Region name (example)", "Schedule site inspections", "inspection schedule"], "consumer-products-smart-device-companion-app": ["Device pairing flow designer", "Device type", ["Smart watch", "Home sensor", "Speaker"], "Devices per user", "Product name (example)", "Design pairing flow", "pairing flow"], "consumer-products-iot-device-management-platform": ["Sensor fleet onboarding planner", "Sensor type", ["Temperature", "Motion", "Air quality"], "Sensors to onboard x10", "Deployment name (example)", "Plan sensor onboarding", "onboarding plan"], "consumer-products-firmware-update-system": ["Firmware rollout wave planner", "Device type", ["Router", "Camera", "Controller"], "Devices per wave x10", "Product line (example)", "Plan rollout waves", "rollout plan"], "consumer-products-product-support-warranty-portal": ["Warranty claim intake designer", "Claim type", ["Repair", "Replacement", "Inspection"], "Claims per week", "Brand name (example)", "Design claim intake", "claim intake design"], "developer-platform-api-platform-developer-portal": ["API key access planner", "Consumer type", ["Partner app", "Internal team", "Public developers"], "Keys to issue x10", "Platform name (example)", "Plan API key access", "key access plan"], "developer-platform-cloud-cost-optimisation": ["Cloud spend category analyser", "Cost area", ["Compute", "Storage", "Bandwidth"], "Services to review", "Account name (example)", "Analyse spend categories", "spend analysis"], "developer-platform-ci-cd-pipeline-setup": ["Build pipeline stage checker", "App type", ["Web app", "Mobile app", "API service"], "Stages in pipeline", "Project name (example)", "Check pipeline stages", "pipeline check"], "developer-platform-observability-log-platform": ["Log alert rule builder", "Signal type", ["Errors", "Slow responses", "Failed jobs"], "Rules to create", "Service name (example)", "Build log alert rules", "alert rule set"], "semiconductor-hardware-pcb-design-support": ["Board component placement planner", "Board type", ["Sensor board", "Controller board", "Power board"], "Components to place x10", "Board name (example)", "Plan component placement", "placement plan"], "semiconductor-hardware-embedded-firmware-development": ["Firmware task timing planner", "Device type", ["Sensor node", "Motor controller", "Display unit"], "Tasks to schedule", "Firmware name (example)", "Plan task timing", "timing plan"], "semiconductor-hardware-hardware-testing-qa-system": ["Board test coverage planner", "Test type", ["Power-on", "Functional", "Burn-in"], "Boards per batch x10", "Lab name (example)", "Plan test coverage", "coverage plan"], "semiconductor-hardware-component-inventory-management": ["Component shortage risk checker", "Component type", ["Chips", "Connectors", "Passives"], "Parts to track x10", "Store name (example)", "Check shortage risk", "shortage report"], "agritech-smart-farm-monitoring": ["Field irrigation schedule planner", "Crop type", ["Rice", "Vegetables", "Maize"], "Plots to irrigate", "Farm name (example)", "Plan irrigation schedule", "irrigation schedule"], "agritech-fish-pond-management-system": ["Pond feeding routine planner", "Fish type", ["Rohu", "Tilapia", "Catfish"], "Ponds to manage", "Farm name (example)", "Plan feeding routine", "feeding routine"], "agritech-crop-advisory-weather-alerts": ["Weather alert advisory builder", "Alert type", ["Heavy rain", "Heat wave", "Pest risk"], "Farmers to reach x10", "Region name (example)", "Build weather advisories", "advisory set"], "agritech-food-supply-chain-tracking": ["Harvest lot traceability planner", "Produce type", ["Vegetables", "Fruit", "Grain"], "Lots per week", "Cooperative name (example)", "Plan lot traceability", "traceability plan"], "proptech-property-listing-rental-platform": ["Rental listing match finder", "Property type", ["Flat", "House", "Shop space"], "Listings to match x10", "Agency name (example)", "Find listing matches", "match list"], "proptech-construction-project-management": ["Construction task dependency planner", "Project type", ["Building", "Road work", "Renovation"], "Tasks to schedule x10", "Project name (example)", "Plan task dependencies", "dependency plan"], "proptech-building-maintenance-system": ["Building repair request scheduler", "Issue type", ["Plumbing", "Electrical", "Lift service"], "Requests per week", "Building name (example)", "Schedule repair requests", "repair schedule"], "proptech-land-plot-management": ["Plot boundary record organiser", "Land type", ["Residential plots", "Agricultural land", "Commercial plots"], "Plots to record x10", "Estate name (example)", "Organise plot records", "plot record set"], "retailtech-retail-pos-inventory-system": ["Counter stock reorder planner", "Store type", ["Grocery", "Clothing", "Electronics"], "Products to review x10", "Shop name (example)", "Plan stock reorders", "reorder plan"], "retailtech-wholesale-order-management": ["Wholesale buyer order consolidator", "Buyer type", ["Retailers", "Distributors", "Institutions"], "Orders to combine", "Wholesaler name (example)", "Consolidate buyer orders", "consolidated order set"], "retailtech-loyalty-campaign-platform": ["Loyalty points campaign designer", "Reward type", ["Points", "Discount voucher", "Free delivery"], "Members to reach x10", "Brand name (example)", "Design loyalty campaign", "campaign design"], "retailtech-price-comparison-platform": ["Price comparison listing matcher", "Product type", ["Phones", "Appliances", "Groceries"], "Listings to compare x10", "Platform name (example)", "Match price listings", "comparison set"], "media-entertainment-video-streaming-platform": ["Streaming catalogue release scheduler", "Content type", ["Series", "Films", "Live shows"], "Titles to schedule", "Channel name (example)", "Schedule catalogue releases", "release schedule"], "media-entertainment-creator-membership-platform": ["Creator membership tier builder", "Tier type", ["Supporter", "Premium", "VIP"], "Members per tier x10", "Creator name (example)", "Build membership tiers", "tier structure"], "media-entertainment-content-management-scheduling": ["Editorial calendar slot planner", "Content type", ["Articles", "Videos", "Podcasts"], "Slots per week", "Publication name (example)", "Plan editorial slots", "editorial calendar"], "media-entertainment-digital-asset-management": ["Media asset tagging organiser", "Asset type", ["Photos", "Video clips", "Audio files"], "Assets to tag x10", "Library name (example)", "Organise asset tags", "tagging plan"], "spacetech-satellite-imagery-analytics": ["Satellite image tile review planner", "Imagery type", ["Land cover", "Flood extent", "Crop health"], "Tiles to review", "Project name (example)", "Plan tile reviews", "tile review plan"], "spacetech-ground-station-data-dashboard": ["Ground pass contact window planner", "Pass type", ["Telemetry", "Image download", "Command uplink"], "Passes per day", "Station name (example)", "Plan contact windows", "contact window plan"], "spacetech-orbital-tracking-visualisation": ["Orbit path visualisation designer", "Object type", ["Satellite", "Debris sample", "Space station"], "Objects to display", "Mission name (example)", "Design orbit visualisation", "visualisation design"], "spacetech-remote-sensing-reports": ["Remote sensing report outline builder", "Report type", ["Land change", "Water bodies", "Urban growth"], "Areas to cover", "Client name (example)", "Build report outline", "report outline"], "biotech-laboratory-information-system": ["Lab test queue organiser", "Test type", ["Blood panel", "Water quality", "Soil sample"], "Tests in queue", "Lab name (example)", "Organise test queue", "queue plan"], "biotech-bioinformatics-data-pipeline": ["Sequence data pipeline stage planner", "Data type", ["DNA reads", "Protein sets", "Sample metadata"], "Datasets to process", "Project name (example)", "Plan pipeline stages", "pipeline stage plan"], "biotech-sample-specimen-tracking": ["Specimen chain-of-custody tracker designer", "Specimen type", ["Blood samples", "Plant samples", "Water samples"], "Specimens per batch", "Facility name (example)", "Design custody tracking", "custody tracker design"], "biotech-research-data-management": ["Research dataset catalogue builder", "Dataset type", ["Experiment results", "Survey data", "Image sets"], "Datasets to catalogue", "Institute name (example)", "Build dataset catalogue", "dataset catalogue"], "advanced-manufacturing-factory-production-dashboard": ["Production line output planner", "Line type", ["Assembly", "Packaging", "Finishing"], "Lines to plan", "Factory name (example)", "Plan line output", "output plan"], "advanced-manufacturing-machine-monitoring-alerts": ["Machine alert threshold designer", "Machine type", ["CNC machine", "Compressor", "Conveyor"], "Machines to monitor", "Plant name (example)", "Design alert thresholds", "threshold design"], "advanced-manufacturing-quality-inspection-system": ["Inspection sampling plan builder", "Product type", ["Garments", "Electronics", "Food packs"], "Units per batch x10", "Factory name (example)", "Build sampling plan", "sampling plan"], "advanced-manufacturing-maintenance-management-system": ["Preventive maintenance scheduler", "Asset type", ["Motors", "Pumps", "Generators"], "Assets to service", "Plant name (example)", "Schedule maintenance", "maintenance schedule"], "smart-city-smart-city-operations-dashboard": ["City service incident board designer", "Service type", ["Roads", "Water supply", "Public lighting"], "Incidents per week", "City name (example)", "Design incident board", "incident board design"], "smart-city-traffic-monitoring-system": ["Junction traffic flow analyser", "Junction type", ["Signalised", "Roundabout", "Highway exit"], "Junctions to review", "City name (example)", "Analyse traffic flow", "flow analysis"], "smart-city-waste-collection-management": ["Waste collection route planner", "Waste type", ["Household", "Commercial", "Recyclables"], "Stops per route x10", "Zone name (example)", "Plan collection routes", "collection route plan"], "smart-city-street-lighting-control-system": ["Street light dimming schedule designer", "Road type", ["Main road", "Residential", "Park paths"], "Lights to control x10", "Area name (example)", "Design dimming schedule", "dimming schedule"], "research-innovation-research-project-platform": ["Research milestone tracker designer", "Project type", ["Lab research", "Field study", "Desk research"], "Milestones to track", "Team name (example)", "Design milestone tracking", "milestone tracker design"], "research-innovation-experiment-data-management": ["Experiment run record organiser", "Experiment type", ["Lab trials", "Field trials", "Simulations"], "Runs to record", "Lab name (example)", "Organise run records", "run record set"], "research-innovation-quantum-readiness-education": ["Quantum concept learning path builder", "Audience type", ["Students", "Engineers", "Managers"], "Lessons in path", "Course name (example)", "Build learning path", "learning path"], "research-innovation-innovation-lab-management": ["Innovation lab equipment booking planner", "Equipment type", ["3D printers", "Test benches", "Meeting pods"], "Bookings per week", "Lab name (example)", "Plan equipment bookings", "booking plan"], "digital-marketing-seo-content-growth-system": ["SEO content topic cluster planner", "Site type", ["Business site", "Online store", "Blog"], "Topics to plan", "Website name (example)", "Plan topic clusters", "topic cluster plan"], "digital-marketing-social-media-management": ["Social post calendar builder", "Platform type", ["Facebook", "Instagram", "LinkedIn"], "Posts per week", "Brand name (example)", "Build post calendar", "post calendar"], "digital-marketing-ads-campaign-dashboard": ["Ads campaign budget allocator", "Campaign type", ["Search ads", "Social ads", "Video ads"], "Budget units x10", "Brand name (example)", "Allocate campaign budget", "budget allocation"], "digital-marketing-whatsapp-business-automation": ["WhatsApp reply flow designer", "Flow type", ["Order updates", "Support replies", "Appointment reminders"], "Messages per day x10", "Business name (example)", "Design reply flows", "reply flow design"], "brand-content-brand-identity-design": ["Brand identity direction explorer", "Brand type", ["Tech startup", "Retail brand", "Service firm"], "Directions to explore", "Brand name (example)", "Explore identity directions", "identity direction set"], "brand-content-content-production-system": ["Content production pipeline planner", "Content type", ["Blog posts", "Short videos", "Case studies"], "Pieces per month", "Team name (example)", "Plan production pipeline", "production pipeline"], "brand-content-multilingual-localisation": ["Localisation language rollout planner", "Content type", ["Website", "App screens", "Documents"], "Pages to localise x10", "Product name (example)", "Plan language rollout", "rollout plan"], "brand-content-pitch-deck-company-profile": ["Pitch deck slide outline builder", "Deck type", ["Investor pitch", "Company profile", "Sales deck"], "Slides to outline", "Company name (example)", "Build slide outline", "slide outline"], "business-operations-erp-business-management-suite": ["ERP module rollout sequencer", "Module type", ["Inventory", "Sales", "HR"], "Modules to roll out", "Company name (example)", "Sequence module rollout", "rollout sequence"], "business-operations-accounting-invoice-software": ["Invoice ageing review planner", "Invoice type", ["Sales invoices", "Service bills", "Recurring bills"], "Invoices to review x10", "Company name (example)", "Plan ageing review", "ageing review"], "business-operations-crm-sales-pipeline": ["Sales pipeline stage designer", "Sales type", ["B2B services", "Retail sales", "Subscriptions"], "Deals in pipeline", "Team name (example)", "Design pipeline stages", "pipeline stage design"], "business-operations-document-digitisation-archive": ["Paper archive scanning planner", "Document type", ["Invoices", "Contracts", "Registers"], "Boxes to scan", "Office name (example)", "Plan archive scanning", "scanning plan"], "hrtech-recruitment-job-portal": ["Job posting shortlist organiser", "Role type", ["Office roles", "Field roles", "Tech roles"], "Applications to review x10", "Company name (example)", "Organise shortlists", "shortlist plan"], "hrtech-hr-payroll-management": ["Payroll run checklist builder", "Staff type", ["Monthly staff", "Daily wage", "Contractors"], "Staff in run x10", "Company name (example)", "Build payroll checklist", "payroll checklist"], "hrtech-attendance-leave-system": ["Leave balance review planner", "Leave type", ["Annual leave", "Sick leave", "Casual leave"], "Staff to review x10", "Company name (example)", "Plan leave review", "leave review"], "hrtech-employee-training-platform": ["Employee training path planner", "Training type", ["Onboarding", "Skills upgrade", "Compliance"], "Courses in path", "Company name (example)", "Plan training paths", "training path plan"], "legaltech-case-matter-management": ["Case matter file organiser", "Matter type", ["Civil cases", "Corporate matters", "Family matters"], "Matters to organise", "Firm name (example)", "Organise matter files", "matter file set"], "legaltech-contract-document-automation": ["Contract template field mapper", "Contract type", ["Service agreement", "NDA", "Employment contract"], "Fields to map", "Firm name (example)", "Map template fields", "field map"], "legaltech-compliance-tracking-system": ["Compliance deadline tracker designer", "Obligation type", ["Licence renewals", "Tax filings", "Annual returns"], "Deadlines to track", "Company name (example)", "Design deadline tracking", "deadline tracker design"], "legaltech-registration-trademark-support": ["Registration document checklist builder", "Registration type", ["Trade licence", "Company registration", "Trademark"], "Documents to prepare", "Business name (example)", "Build document checklist", "document checklist"]};
function bespokePanel(sv){
 var b=BESPOKE[sv.slug];if(!b||S.page!==0)return "";
 if(S.bespOpt==null){S.bespOpt=b[2][0];S.bespRange=40;S.bespIn="";S.bespChk=true;S.bespOut=""}
 return '<section class="ds-sec" id="dsBespoke"><h2>'+E(b[0])+' (example)</h2>'+
 '<p class="ds-muted">Real functional view of '+E(sv.name)+' — try every control exactly as your delivered product will work, then request your own. Illustrative data only, nothing is sent.</p>'+
 '<label class="ds-lab">'+E(b[1])+'<select id="dsBespOpt">'+b[2].map(function(o){
   return '<option'+(S.bespOpt===o?" selected":"")+'>'+E(o)+'</option>'}).join("")+'</select></label>'+
 '<label class="ds-lab">'+E(b[3])+': <b id="dsBespRangeVal">'+S.bespRange+'</b>'+
 '<input id="dsBespRange" type="range" min="0" max="100" step="1" value="'+S.bespRange+'"></label>'+
 '<label class="ds-lab">'+E(b[4])+'<input id="dsBespIn" type="text" value="'+E(S.bespIn)+
 '" placeholder="Type a name"></label>'+
 '<label class="ds-lab"><input id="dsBespChk" type="checkbox"'+(S.bespChk?" checked":"")+
 '> Include follow-up step (example)</label>'+
 '<div class="ds-row"><button class="ds-btn ds-gold" data-ds="besprun">'+E(b[5])+'</button>'+
 '<button class="ds-btn" data-ds="bespreset">Reset workflow</button></div>'+
 (S.bespOut?'<p class="ds-ok" id="dsBespOut">'+E(S.bespOut)+'</p>'
   :'<p id="dsBespOut">No '+E(b[6])+' yet — set the options and run it.</p>')+'</section>';
}

function render(keepFocus){
 var sv=svcOf(S.slug);if(!sv)return;
 document.title=sv.name+" — Live Service View | AICSL";
 var app=document.getElementById("app");
 app.innerHTML='<div class="ds-site" id="dsSite">'+header(sv)+statusBar()+
  BODIES[S.cat](sv)+bespokePanel(sv)+footer(sv)+'</div>';
 if(keepFocus){var el=document.getElementById(keepFocus);
  if(el){el.focus();try{el.setSelectionRange(el.value.length,el.value.length)}catch(e){}}}
 window.scrollTo(0,0);
}
function say(m){S.msg=m;S.tick++}
function val(id){var e=document.getElementById(id);return e?e.value.trim():""}
function downloadCSV(name,rows){
 var csv=rows.map(function(r){return r.map(function(c){
  return '"'+String(c).replace(/"/g,'""')+'"'}).join(",")}).join("\n");
 var a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));
 a.download=name;document.body.appendChild(a);a.click();a.remove();
}
function act(kind,arg){
 var sv=svcOf(S.slug);
 if(kind==="back"){location.hash=(S.cat>=18?"industry=":"service=")+S.slug;return}
 if(kind==="request"){location.hash=(S.cat>=18?"industry=":"service=")+S.slug;return}
 if(kind==="page"){S.page=+arg;say("Opened "+PAGES[S.cat][S.page]+" page of the sample site.")}
 else if(kind==="page1"){S.page=1;say("Opened "+PAGES[S.cat][1]+".")}
 else if(kind==="focuschat"){say("Type a message or tap a suggested prompt below.")}
 else if(kind==="enquire"){if(S.enquiry.indexOf(arg)<0)S.enquiry.push(arg);
  say("Added to enquiry list: "+arg)}
 else if(kind==="faq"){S.faq=(S.faq===+arg?-1:+arg);say(S.faq<0?"Closed answer.":"Opened answer.")}
 else if(kind==="slide"){S.slide=(S.slide+ +arg+3)%3;say("Showing highlight "+(S.slide+1)+" of 3.")}
 else if(kind==="subscribe"){var em=val("dsNews");
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em))say("Please enter a valid email to subscribe (example).");
  else{S.subscribed=true;say("Subscribed (example): "+em)}}
 else if(kind==="contact"){var n=val("dsCName"),e2=val("dsCEmail"),m=val("dsCMsg");
  if(!n||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e2)||!m)say("Please complete name, valid email and message.");
  else{S.contactRef="EXAMPLE-"+Math.floor(100000+Math.random()*900000);
   say("Illustrative message recorded with reference "+S.contactRef)}}
 else if(kind==="filter"){S.filter=arg;say("Showing "+arg+" sample products.")}
 else if(kind==="addcart"){S.cart[arg]=(S.cart[arg]||0)+1;
  say("Added to cart. Cart now has "+cartCount()+" item(s), total "+money(cartTotal(sv))+".")}
 else if(kind==="wish"){S.wish[arg]=!S.wish[arg];
  say(S.wish[arg]?"Saved to wishlist (example).":"Removed from wishlist.")}
 else if(kind==="qty"){var p2=arg.split(":");S.cart[p2[0]]=(S.cart[p2[0]]||0)+ +p2[1];
  if(S.cart[p2[0]]<=0)delete S.cart[p2[0]];
  say("Cart updated: "+cartCount()+" item(s), total "+money(cartTotal(sv))+".")}
 else if(kind==="remove"){delete S.cart[arg];say("Removed from cart. Total "+money(cartTotal(sv))+".")}
 else if(kind==="clearcart"){S.cart={};say("Cart cleared.")}
 else if(kind==="order"){if(!cartCount())say("Your cart is empty — add a sample product first.");
  else if(!val("dsOName")||!val("dsOAddr"))say("Please enter name and delivery address for the illustrative order.");
  else{S.order="EXAMPLE-ORD-"+Math.floor(100000+Math.random()*900000);
   say("Illustrative order placed: "+S.order);S.cart={}}}
 else if(kind==="fav"){S.favs[arg]=!S.favs[arg];
  say(S.favs[arg]?"Saved to favourites (example).":"Removed from favourites.")}
 else if(kind==="read"){S.notifs[+arg][1]=true;say("Notification marked read.")}
 else if(kind==="readall"){S.notifs.forEach(function(n){n[1]=true});say("All notifications marked read.")}
 else if(kind==="toggle"){S.toggles[arg]=!S.toggles[arg];
  say(arg+" is now "+(S.toggles[arg]?"on":"off")+" (sample setting).")}
 else if(kind==="recfilter"){S.recFilter=arg;say("Showing "+arg+" records.")}
 else if(kind==="addrec"){var rn=val("dsRecName"),rv=parseFloat(val("dsRecVal"))||0;
  if(!rn)say("Enter a record name first.");
  else if(S.editId){var r=S.records.find(function(x){return x.id===S.editId});
   r.name=rn;r.value=rv;S.editId=null;say("Record updated: "+rn)}
  else{S.records.push({id:Date.now(),name:rn,status:"Trial",value:rv});
   say("Record added: "+rn+" (example)")}}
 else if(kind==="editrec"){var r2=S.records.find(function(x){return x.id==arg});
  S.editId=r2.id;say("Editing "+r2.name+" — change name/value above, then Save changes.");
  render();var nEl=document.getElementById("dsRecName"),vEl=document.getElementById("dsRecVal");
  if(nEl)nEl.value=r2.name;if(vEl)vEl.value=r2.value;return}
 else if(kind==="canceledit"){S.editId=null;say("Edit cancelled.")}
 else if(kind==="delrec"){S.records=S.records.filter(function(x){return x.id!=arg});
  say("Record deleted (example). "+S.records.length+" records remain.")}
 else if(kind==="invite"){var iv=val("dsInvite");
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(iv))say("Enter a valid teammate email (example).");
  else{S.invited.push(iv);say("Sample invite sent to "+iv)}}
 else if(kind==="export"){downloadCSV("aicsl-sample-report.csv",
   [["name","value"]].concat((S.cat===5?dataRows().map(function(r){return[r.name,r.revenue]})
    :S.cat>=6?items(sv).map(function(x,i){return[x,itemVal(sv,i)]})
    :S.records.map(function(r){return[r.name,r.value]}))));
  say("Sample CSV report downloaded.")}
 else if(kind==="prompt"||kind==="sendchat"){
  var q=kind==="prompt"?arg:val("dsChatIn");
  if(!q)say("Type a message first.");
  else{S.chat.push({who:"you",text:q});S.chat.push({who:"ai",text:aiReply(q,sv)});
   say("Assistant replied (example).")}}
 else if(kind==="clearchat"){S.chat=[{who:"ai",text:"Chat cleared. Ask me about "+sv.name+"."}];
  if(S.page===2)S.page=2;say("Chat cleared (example).")}
 else if(kind==="summarise"){var t=val("dsSumIn");
  if(t.length<20)say("Paste a little more text to summarise (example).");
  else{S.summary=t.split(/[.!?]/).filter(Boolean).slice(0,2).join(". ")+".";
   say("Sample summary created.")}}
 else if(kind==="headline"){var tp=val("dsHeadIn");
  if(!tp)say("Enter a topic first.");
  else{S.headline="“"+tp.charAt(0).toUpperCase()+tp.slice(1)+
   " — built to convert, measured to improve.” (sample headline)";
   say("Sample headline generated.")}}
 else if(kind==="range"){S.range=+arg;say("Showing last "+arg+" days (sample data).")}
 else if(kind==="sort"){if(S.sortKey===arg)S.sortDir*=-1;else{S.sortKey=arg;S.sortDir=-1}
  say("Sorted by "+arg+" "+(S.sortDir>0?"ascending":"descending")+".")}
 else if(kind==="quality"){S.quality=[["Missing values",true,"0 found"],
   ["Duplicate rows",true,"0 found"],["Out-of-range values",false,"2 flagged for review"],
   ["Freshness",true,"updated today (example)"]];
  say("Sample quality checks finished: 3 passed, 1 warning.")}
 else if(kind==="checkitem"){S.checked[arg]=!S.checked[arg];
  say((S.checked[arg]?"Check passed (example): ":"Check reopened: ")+arg)}
 else if(kind==="runstage"){if(S.stage>=4){S.stage=0;S.pipeLog=[];
   say("Pipeline reset — ready to run again (example).")}
  else{S.pipeLog.push(["Build","Test","Stage","Deploy"][S.stage]+" completed (example).");S.stage++;
   say(S.stage>=4?"Pipeline complete — sample release deployed.":"Step done. Next: "+["Build","Test","Stage","Deploy"][S.stage])}}
 else if(kind==="runall"){while(S.stage<4){S.pipeLog.push(["Build","Test","Stage","Deploy"][S.stage]+" completed (example).");S.stage++}
  say("All pipeline steps completed (sample release).")}
 else if(kind==="resetpipe"){S.stage=0;S.pipeLog=[];say("Pipeline reset (example).")}
 else if(kind==="scale"){var sp=arg.split(":");var nm=sp.slice(0,-1).join(":");
  S.replicas[nm]=Math.max(1,Math.min(8,(S.replicas[nm]||2)+ +sp[sp.length-1]));
  say(nm+" scaled to "+S.replicas[nm]+" replicas (example).")}
 else if(kind==="restart"){S.restarted[arg]=true;say(arg+" restarted (example).")}
 else if(kind==="scan"){S.scanned=true;say("Sample scan finished: 4 fictional findings listed.")}
 else if(kind==="sevfilter"){S.sevFilter=arg;say("Showing "+arg+" severity findings (example).")}
 else if(kind==="resolve"){S.resolved[arg]=!S.resolved[arg];
  say((S.resolved[arg]?"Resolved (example): ":"Reopened: ")+arg)}
 else if(kind==="checktoggle"){S.checks[arg]=!S.checks[arg];
  say((S.checks[arg]?"Checklist done: ":"Checklist reopened: ")+arg)}
 else if(kind==="perm"){S.perms[arg]=!S.perms[arg];
  say("Permission "+arg+" "+(S.perms[arg]?"granted":"revoked")+" (example).")}
 else if(kind==="quiz"){S.quiz=arg==="right"?
  "Correct — never enter your password from an urgent email link. Report it.":
  "Not safe — urgent password links are a classic phishing trick. Report instead.";
  say("Quiz answered (example).")}
 else if(kind==="grip"){S.grip=!S.grip;say("Gripper "+(S.grip?"closed":"open")+" (example).")}
 else if(kind==="preset"){S.preset=arg;
  S.joints=arg==="Home"?[45,60,30]:arg==="Pick"?[90,35,70]:[120,50,45];
  say("Moved to "+arg+" preset (example).")}
 else if(kind==="runcycle"){S.cycles++;S.tele++;say("Cycle "+S.cycles+" completed (example).")}
 else if(kind==="refreshtele"){S.tele++;say("Telemetry refreshed (example).")}
 else if(kind==="addtask"){var tn=val("dsTaskIn");
  if(!tn)say("Type a task first.");else{S.tasks.push({name:tn,done:false});say("Task added: "+tn)}}
 else if(kind==="runtask"){var nx=S.tasks.find(function(t){return !t.done});
  if(nx){nx.done=true;S.cycles++;say("Task completed (simulated): "+nx.name)}
  else say("No pending tasks — add one first.")}
 else if(kind==="cleartasks"){var before=S.tasks.length;
  S.tasks=S.tasks.filter(function(t){return !t.done});
  say("Cleared "+(before-S.tasks.length)+" completed task(s).")}
 else if(kind==="deltask"){var rm=S.tasks.splice(+arg,1)[0];
  say("Task removed: "+(rm?rm.name:""))}
 else if(kind==="estop"){S.estop=true;say("E-STOP active — motion halted (example).")}
 else if(kind==="resetestop"){S.estop=false;say("E-stop reset after check (example).")}
 else if(kind==="interlock"){S.interlocks[arg]=!S.interlocks[arg];
  say("Interlock "+arg+" "+(S.interlocks[arg]?"on":"off")+" (example).")}
 else if(kind==="device"){var on=S.devices[arg]!==false;S.devices[arg]=!on;
  say(arg+" turned "+(!on?"on":"off")+" (example).")}
 else if(kind==="simulate"){S.simulate++;say("New simulated reading #"+S.simulate+".")}
 else if(kind==="addrule"){S.rules.push({t:S.threshold,a:val("dsRuleAct")||"Send alert"});
  say("Rule added: above "+S.threshold+" → "+S.rules[S.rules.length-1].a)}
 else if(kind==="delrule"){S.rules.splice(+arg,1);say("Rule deleted (example).")}
 else if(kind==="ack"){S.acked[arg]=true;say("Alert acknowledged: "+arg)}
 else if(kind==="ackall"){items(sv).forEach(function(x){S.acked[x]=true});
  say("All sample alerts acknowledged.")}
 else if(kind==="hotspot"){S.hotspot=+arg;say("Hotspot selected: "+items(sv)[S.hotspot])}
 else if(kind==="scene"){S.scene=+arg;say("Opened scene: "+items(sv)[S.scene])}
 else if(kind==="tour"){S.scene=(S.scene+ +arg+items(sv).length)%items(sv).length;
  say("Tour scene: "+items(sv)[S.scene])}
 else if(kind==="colour"){S.colour=arg;say("Colour set to "+arg+" (example).")}
 else if(kind==="part"){S.part=arg;say("Option set to "+arg+" (example).")}
 else if(kind==="autorotate"){S.autorotate=!S.autorotate;
  if(S.autorotate)S.angle=(S.angle+15)%61;say("Auto-rotate "+(S.autorotate?"on":"off")+" (example).")}
 else if(kind==="hit"){S.moves++;
  if(+arg===S.target){var pts=S.difficulty==="Hard"?25:S.difficulty==="Easy"?5:10;
   S.score+=pts;S.target=(S.target+3+S.moves)%9;say("Hit! +"+pts+" pts. Score "+S.score+".")}
  else say("Miss — tap the gold ◆ target. Moves "+S.moves+".")}
 else if(kind==="resetgame"){S.score=0;S.moves=0;S.target=4;S.scoreAdded=false;
  say("Game reset (example).")}
 else if(kind==="level"){S.level=+arg;S.target=(+arg*2)%9;S.page=0;
  say("Level "+arg+" started (example): "+items(sv)[S.level-1])}
 else if(kind==="addscore"){var pn=val("dsPlayer");
  if(!pn)say("Enter your player name first.");
  else{S.board.push([pn,S.score]);S.scoreAdded=true;
   say("Sample score added for "+pn+": "+S.score+" pts.")}}
 else if(kind==="finsel"){S.finSel=+arg;say("Viewing sample item: "+items(sv)[S.finSel])}
 else if(kind==="wallet"){S.walletOn=!S.walletOn;
  say(S.walletOn?"Wallet view connected (never share a seed phrase).":"Wallet view disconnected.")}
 else if(kind==="quickamt"){S.recipient=val("dsRecipient");S.amount=+arg;say("Sample amount set to "+money(S.amount)+".")}
 else if(kind==="sendtx"){var rc=val("dsRecipient");
  var amt=parseFloat(val("dsAmount"))||S.amount;
  if(!rc)say("Enter a sample recipient first.");
  else if(amt<=0||amt>S.balance)say("Enter an amount within the sample balance.");
  else{S.balance-=amt;S.txns.unshift({label:"Sample transfer to "+rc,amt:amt,dir:"Sent"});
   say("Transfer recorded in this view: "+money(amt)+" to "+rc+" (no real money moved).")}}
 else if(kind==="txnfilter"){S.txnFilter=arg;say("Showing "+arg+" sample entries.")}
 else if(kind==="grade"){S.grade=arg;say("Sample grade set to "+arg+".")}
 else if(kind==="playpause"){S.playing=!S.playing;
  if(S.playing)S.playhead=(S.playhead+10)%101;
  say("Preview "+(S.playing?"playing at "+S.playhead+"%":"paused")+" (example).")}
 else if(kind==="clip"){S.clipSel=+arg;say("Selected clip: "+items(sv)[S.clipSel])}
 else if(kind==="trim"){var cn=items(sv)[S.clipSel];
  S.clipLen[cn]=Math.max(4,(S.clipLen[cn]||(18+S.clipSel*6))+ +arg);
  say(cn+" length now "+S.clipLen[cn]+"s (example).")}
 else if(kind==="addrender"){S.renderQ.push(arg);say("Added to sample render queue: "+arg)}
 else if(kind==="runrender"){if(!S.renderQ.length)say("Render queue is empty — add a sample item first.");
  else{S.renderProg+=50;
   if(S.renderProg>=100){var doneQ=S.renderQ.shift();S.renderProg=0;
    say("Sample render finished: "+doneQ+" ("+S.exportFmt+").")}
   else say("Rendering "+S.renderQ[0]+": "+S.renderProg+"% (example).")}}
 else if(kind==="clearrender"){var nq=S.renderQ.length;S.renderQ=[];S.renderProg=0;
  say("Cleared "+nq+" queued sample render(s).")}
 else if(kind==="protoscreen"){var itx=items(sv);
  S.protoScreen=arg.charAt(0)==="="?+arg.slice(1):(S.protoScreen+ +arg+itx.length)%itx.length;
  say("Prototype screen: "+itx[S.protoScreen])}
 else if(kind==="protoclick"){S.protoClicks++;
  say("Prototype primary action tapped ("+S.protoClicks+") on "+items(sv)[S.protoScreen]+" (example).")}
 else if(kind==="vote"){var vp=arg.split(":");var vn=vp.slice(0,-1).join(":");
  S.votes[vn]=S.votes[vn]||{done:0,stuck:0};S.votes[vn][vp[vp.length-1]]++;
  say("Recorded sample result for "+vn+": "+vp[vp.length-1]+".")}
 else if(kind==="addobs"){var ob=val("dsObsIn");
  if(!ob)say("Type an observation first.");
  else{S.observations.push(ob);say("Observation added (example).")}}
 else if(kind==="palette"){S.palette=+arg;say("Palette selected (example).")}
 else if(kind==="contrast"){var ratios=["12.6:1 — passes AA/AAA (example)","14.1:1 — passes AA/AAA (example)",
   "7.4:1 — passes AA (example)","11.2:1 — passes AA/AAA (example)"];
  S.contrast="Contrast "+ratios[S.palette];say("Sample contrast checked.")}
 else if(kind==="comp"){S.compOn=!S.compOn;say("Component preview action "+(S.compOn?"confirmed ✓":"reset")+" (example).")}
 else if(kind==="ticketfilter"){S.ticketFilter=arg;say("Showing "+arg+" sample tickets.")}
 else if(kind==="newticket"){var ts=val("dsTicketIn");
  if(!ts)say("Describe the sample issue first.");
  else{var nid=S.tickets.length?Math.max.apply(null,S.tickets.map(function(t){return t.id}))+1:1;
   S.tickets.unshift({id:nid,subject:ts,priority:val("dsPrio")||"Medium",status:"Open"});
   say("Sample ticket created: #"+nid+" "+ts)}}
 else if(kind==="advticket"){var tk=S.tickets.find(function(t){return t.id==arg});
  if(tk){tk.status=tk.status==="Open"?"In progress":tk.status==="In progress"?"Resolved":"Open";
   say("Ticket #"+tk.id+" now "+tk.status+" (example).")}}
 else if(kind==="kbopen"){S.kbOpen=(S.kbOpen===+arg?-1:+arg);
  say(S.kbOpen<0?"Closed article.":"Opened sample article.")}
 else if(kind==="helpful"){S.helpful[arg]=!S.helpful[arg];
  say(S.helpful[arg]?"Marked helpful (example).":"Helpful mark removed.")}
 else if(kind==="incident"){S.down[arg]=!S.down[arg];
  say(arg+(S.down[arg]?" incident simulated — alert raised (example).":" resolved — operational (example)."))}
 else if(kind==="refreshstatus"){S.statusTick++;say("Status refreshed (simulated check #"+S.statusTick+").")}
 else if(kind==="assess"){var ap=arg.split(":");var an=ap.slice(0,-1).join(":");
  S.assess[an]=+ap[ap.length-1];say("Assessment updated: "+an+" (example).")}
 else if(kind==="resetassess"){S.assess={};say("Assessment reset (example).")}
 else if(kind==="planstep"){if(S.planStep>=items(sv).length){S.planStep=0;say("Roadmap restarted (example).")}
  else{S.planStep++;say(S.planStep>=items(sv).length?"Roadmap complete (example).":
   "Step done. Current: "+items(sv)[S.planStep])}}
 else if(kind==="comparevote"){S.compare[arg]=(S.compare[arg]||0)+1;
  say("Priority vote added: "+arg+" ("+S.compare[arg]+") (example).")}
 else if(kind==="slot"){S.bookName=val("dsBookName");S.bookEmail=val("dsBookEmail");
  S.bookTopic=val("dsTopic");S.slot=arg;say("Sample time slot selected: "+arg)}
 else if(kind==="book"){var bn=val("dsBookName"),be=val("dsBookEmail");
  if(!bn||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(be))say("Enter name and valid email for the sample booking.");
  else if(!S.slot)say("Choose a sample time slot first.");
  else{S.booked=bn+" · "+(val("dsTopic")||items(sv)[0])+" · "+S.slot;
   say("Sample session booked: "+S.booked)}}
 else if(kind==="labsel"){S.labSel=+arg;say("Lab focus: "+items(sv)[S.labSel])}
 else if(kind==="runsim"){S.simRuns++;
  var out=Math.round((S.simA*0.6+S.simB*0.4));
  S.simResult="Simulation #"+S.simRuns+": projected outcome index "+out+"/100 for "+
   items(sv)[S.labSel]+" (concept only — assessment required).";
  say("Simulation run complete (concept).")}
 else if(kind==="scenario"){S.scenario=arg;say("Scenario set to "+arg+" (example).")}
 else if(kind==="risktoggle"){S.risk[arg]=!S.risk[arg];
  say((S.risk[arg]?"Risk flagged: ":"Risk cleared: ")+arg+" (example).")}
 else if(kind==="indsel"){S.indSel=+arg;say("Viewing sample item: "+items(sv)[S.indSel])}
 else if(kind==="indadd"){var iv2=val("dsIndIn");var ik=val("dsIndKind");
  if(!iv2)say("Enter the details first.");
  else{S.indKind=ik;S.indName=iv2;S.indEntries.unshift(iv2+(ik?" · "+ik:""));
   S.indRef="EXAMPLE-"+Math.floor(100000+Math.random()*900000);
   say("Recorded (example): "+iv2+" — reference "+S.indRef)}}
 else if(kind==="indfilter"){S.indFilter=arg;say("Filter set to "+arg+" (example).")}
 else if(kind==="indprog"){S.indProg=Math.min(100,S.indProg+25);
  say(arg+(S.indProg>=100?" complete (example).":" progress "+S.indProg+"% (example)."))}
 else if(kind==="indcode"){S.indCode="EXAMPLE-"+Math.floor(100000+Math.random()*900000);
  say(arg+" generated: "+S.indCode+" (sample only).")}
 else if(kind==="indstep"){S.indStep=(S.indStep+1)%5;
  say(arg+" status advanced to step "+S.indStep+" of 4 (example).")}
 else if(kind==="indslot"){S.indName=val("dsIndIn");S.slot=arg;say("Sample time slot selected: "+arg)}
 else if(kind==="indquiz"){S.quiz=arg==="right"?
   "Correct — well done (sample quiz)."
   :"Not quite — try another option (sample quiz).";
  say("Quiz answered (example).")}
 else if(kind==="besprun"){var bb=BESPOKE[sv.slug];
  var nm=val("dsBespIn")||"Sample";
  S.bespOut=bb[6].charAt(0).toUpperCase()+bb[6].slice(1)+" for "+nm+": "+S.bespOpt+
   ", level "+S.bespRange+"/100"+(S.bespChk?", follow-up step included":"")+
   " (sample result, reference SAMPLE-"+Math.floor(100000+Math.random()*900000)+").";
  try{localStorage.setItem("aicsl-realview-"+sv.slug,S.bespOut)}catch(e){} say(bb[5]+" complete (example).")}
 else if(kind==="bespreset"){var b2=BESPOKE[sv.slug];
  S.bespOpt=b2[2][0];S.bespRange=40;S.bespIn="";S.bespChk=true;S.bespOut="";
  say("Bespoke workflow reset (example).")}
 else if(kind==="animtoggle"){S.animPaused=!S.animPaused;
  say(S.animPaused?"Animation paused (example).":"Animation playing (example).")}
 else say("Done (example).");
 render();
}
document.addEventListener("click",function(ev){
 var b=ev.target.closest&&ev.target.closest("[data-ds]");
 if(!b||!S)return;act(b.getAttribute("data-ds"),b.getAttribute("data-arg")||"");
});
document.addEventListener("input",function(ev){
 if(!S)return;var id=ev.target.id;
 if(id==="dsSearch"){S.search=ev.target.value;S.tick++;S.msg="Filtering sample results for “"+S.search+"”.";
  render("dsSearch")}
 else if(id==="dsRecSearch"){S.recSearch=ev.target.value;S.tick++;
  S.msg="Filtering records for “"+S.recSearch+"”.";render("dsRecSearch")}
 else if(/^dsJoint\d$/.test(id)){var ji=+id.slice(7);
  S.joints[ji]=parseFloat(ev.target.value);
  var jv=document.getElementById("dsJointVal"+ji);if(jv)jv.textContent=S.joints[ji]+"°";
  S.tick++;S.msg="Joint "+(ji+1)+" at "+S.joints[ji]+"° (example).";
  var st2=document.querySelector(".ds-status");
  if(st2)st2.innerHTML=E(S.msg)+' <span class="ds-muted">(action #'+S.tick+')</span>'}
 else if(id==="dsThresh"){S.threshold=parseFloat(ev.target.value);
  var tv=document.getElementById("dsThreshVal");if(tv)tv.textContent=S.threshold;
  S.tick++;S.msg="Rule threshold set to "+S.threshold+" (example).";
  var st3=document.querySelector(".ds-status");
  if(st3)st3.innerHTML=E(S.msg)+' <span class="ds-muted">(action #'+S.tick+')</span>'}
 else if(id==="dsAngle"||id==="dsZoom"){var isA=id==="dsAngle";
  if(isA)S.angle=parseFloat(ev.target.value);else S.zoom=parseFloat(ev.target.value);
  var av=document.getElementById(isA?"dsAngleVal":"dsZoomVal");
  if(av)av.textContent=ev.target.value+(isA?"°":"%");
  var im=document.querySelector(".ds-viewer img");
  if(im)im.style.transform="rotateY("+S.angle+"deg) scale("+(S.zoom/100)+")";
  S.tick++;S.msg=(isA?"Rotated to "+S.angle+"°":"Zoomed to "+S.zoom+"%")+" (example).";
  var st4=document.querySelector(".ds-status");
  if(st4)st4.innerHTML=E(S.msg)+' <span class="ds-muted">(action #'+S.tick+')</span>'}
 else if(id==="dsAmount"){S.amount=parseFloat(ev.target.value)||0;
  var fee=Math.max(0.5,S.amount*0.01);var fe=document.getElementById("dsFee");
  if(fe)fe.textContent="Estimated sample fee: "+money(fee)+" · Total: "+money(S.amount+fee);
  S.tick++;S.msg="Sample amount "+money(S.amount)+", fee "+money(fee)+".";
  var stA=document.querySelector(".ds-status");
  if(stA)stA.innerHTML=E(S.msg)+' <span class="ds-muted">(action #'+S.tick+')</span>'}
 else if(id==="dsBA"||id==="dsPlayhead"||id==="dsFont"||id==="dsSimA"||id==="dsSimB"){
  var vv=parseFloat(ev.target.value);
  if(id==="dsBA"){S.ba=vv;var bi=document.getElementById("dsBAImg");
   if(bi)bi.style.filter="grayscale("+(100-vv)+"%)"}
  if(id==="dsPlayhead")S.playhead=vv;
  if(id==="dsFont"){S.fontScale=vv;var cp=document.getElementById("dsCompPrev");
   if(cp)cp.style.fontSize=vv+"%"}
  if(id==="dsSimA")S.simA=vv;
  if(id==="dsSimB")S.simB=vv;
  var lab={dsBA:"dsBAVal",dsPlayhead:"dsPlayVal",dsFont:"dsFontVal",dsSimA:"dsSimAVal",dsSimB:"dsSimBVal"}[id];
  var lv=document.getElementById(lab);if(lv)lv.textContent=vv+(id==="dsSimA"||id==="dsSimB"?"":"%");
  S.tick++;S.msg="Sample value set to "+vv+".";
  var stB=document.querySelector(".ds-status");
  if(stB)stB.innerHTML=E(S.msg)+' <span class="ds-muted">(action #'+S.tick+')</span>'}
 else if(id==="dsIndAmt"){S.indAmt=parseFloat(ev.target.value);
  var ilv=document.getElementById("dsIndAmtVal");
  if(ilv)ilv.textContent=S.cat===37?money(S.indAmt):
   (S.cat===39||S.cat===40)?money(S.indAmt*10):
   S.indAmt+(S.cat===19||S.cat===23?"":"%");
  S.tick++;S.msg="Sample value set to "+S.indAmt+".";
  var stI=document.querySelector(".ds-status");
  if(stI)stI.innerHTML=E(S.msg)+' <span class="ds-muted">(action #'+S.tick+')</span>'}
 else if(id==="dsBespRange"){S.bespRange=parseFloat(ev.target.value);
  var bv=document.getElementById("dsBespRangeVal");if(bv)bv.textContent=S.bespRange;
  S.tick++;S.msg="Bespoke level set to "+S.bespRange+" (example).";
  var stB2=document.querySelector(".ds-status");
  if(stB2)stB2.innerHTML=E(S.msg)+' <span class="ds-muted">(action #'+S.tick+')</span>'}
 else if(id==="dsBespIn"){S.bespIn=ev.target.value;S.tick++;
  S.msg="Sample name: "+(S.bespIn||"(empty)")+".";
  var stB3=document.querySelector(".ds-status");
  if(stB3)stB3.innerHTML=E(S.msg)+' <span class="ds-muted">(action #'+S.tick+')</span>'}
 else if(id==="dsTemp"){S.temp=parseFloat(ev.target.value);
  var v=document.getElementById("dsTempVal");if(v)v.textContent=S.temp;
  S.tick++;S.msg="Creativity set to "+S.temp+" (example).";
  var st=document.querySelector(".ds-status");
  if(st)st.innerHTML=E(S.msg)+' <span class="ds-muted">(action #'+S.tick+')</span>'}
});
document.addEventListener("change",function(ev){
 if(!S)return;
 if(ev.target.id==="dsBespOpt"){S.bespOpt=ev.target.value;
  say("Bespoke option: "+S.bespOpt+" (example).");render()}
 else if(ev.target.id==="dsBespChk"){S.bespChk=ev.target.checked;
  say("Follow-up step "+(S.bespChk?"included":"excluded")+" (example).");render()}
 else if(ev.target.id==="dsSort"){S.sort=ev.target.value;say("Sorted sample products: "+S.sort);render()}
 else if(ev.target.id==="dsQuality"){S.xrQuality=ev.target.value;say("Quality set to "+S.xrQuality+" (example).");render()}
 else if(ev.target.id==="dsDifficulty"){S.difficulty=ev.target.value;say("Difficulty set to "+S.difficulty+" (example).");render()}
 else if(ev.target.id==="dsExportFmt"){S.exportFmt=ev.target.value;say("Export preset: "+S.exportFmt+" (example).");render()}
 else if(ev.target.id==="dsPrio"){S.tick++;S.msg="Ticket priority: "+ev.target.value+" (example).";render()}
 else if(ev.target.id==="dsTopic"){S.tick++;S.msg="Booking topic: "+ev.target.value+" (example).";render()}
 else if(ev.target.id==="dsIndKind"){S.indName=val("dsIndIn");S.indKind=ev.target.value;say("Type selected: "+S.indKind+" (example).");render()}
 else if(ev.target.id==="dsRuleAct"){S.tick++;S.msg="Rule action: "+ev.target.value+" (example).";render()}
});
function openDemo(slug,tries){
 var sv=svcOf(slug);
 if(!sv){if(!window.AICSL_INDUSTRIES&&(tries||0)<25){
   setTimeout(function(){openDemo(slug,(tries||0)+1)},120)}return false}
 if(sv.cat<18&&PHASE.indexOf(sv.cat)<0)return false;
 if(!S||S.slug!==slug)S=seed(sv);
 render();return true;
}
function maybeRoute(){
 var p=new URLSearchParams(location.hash.replace("#",""));
 var slug=p.get("demosite");
 if(slug)setTimeout(function(){openDemo(slug)},30);
 else injectButton();
}
function injectButton(){
 setTimeout(function(){
  var p=new URLSearchParams(location.hash.replace("#",""));
  var slug=p.get("service")||p.get("industry");if(!slug)return;
  var sv=svcOf(slug);
  if(!sv){if(p.get("industry")&&!window.AICSL_INDUSTRIES)
   setTimeout(injectButton,200);return}
  if(sv.cat<18&&PHASE.indexOf(sv.cat)<0)return;
  if(document.getElementById("dsOpenBtn"))return;
  var app=document.getElementById("app");if(!app||!app.firstChild)return;
  var banner=document.createElement("section");
  banner.className="panel";banner.id="dsBanner";
  banner.innerHTML='<span class="chip">Live service view — Orderable now</span> '+
   '<b>See '+E(sv.name)+' as a complete working service view</b> '+
   '<button class="btn primary" id="dsOpenBtn">Open full service view</button>';
  app.insertBefore(banner,app.children[1]||null);
  document.getElementById("dsOpenBtn").addEventListener("click",function(){
   location.hash="demosite="+slug});
 },60);
}
addEventListener("hashchange",maybeRoute);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",maybeRoute);
else maybeRoute();
window.AICSL_V45={openDemo:openDemo,phase:PHASE,indCats:INDCATS,
 reset:function(slug){var sv=svcOf(slug);if(!sv)return false;S=seed(sv);render();return true},
 coverage:function(){return DATA.services.filter(function(s){
  return PHASE.indexOf(s.cat)>-1}).length+
  Math.min(96,(window.AICSL_INDUSTRIES||[]).length)},
 indCoverage:function(){return Math.min(96,(window.AICSL_INDUSTRIES||[]).length)}};
window.AICSL_V44=window.AICSL_V45;window.AICSL_V43=window.AICSL_V45;window.AICSL_V42=window.AICSL_V45;window.AICSL_V41=window.AICSL_V45;
})();
