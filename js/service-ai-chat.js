/* AICSL V103: each service's own AI panel is a working chat, wired to the real
   backend assistant (Cloudflare Worker /api/v1/assistant/chat, no key in the
   browser). Every question carries that service's own context (name, slug,
   AI type, stack, pipeline steps). The panel answers questions and plans; it
   does not deliver final products or promise price/deadline. Delivery stays
   locked until the owner confirms payment and releases it. On any backend
   error or rate limit it says so honestly and offers inquiry/WhatsApp —
   it never invents an answer. */
(function () {
  "use strict";
  var API = "https://aicsl-api.www-aicsltech-empire.workers.dev/api/v1/assistant/chat";
  var WA = "https://wa.me/8801642786027";

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function clean(s, max) {
    s = String(s || "").replace(/\s+/g, " ").trim();
    return s.length > max ? s.slice(0, max - 1) + "…" : s;
  }
  function slugFromPath() {
    var m = location.pathname.match(/\/(?:seo\/services|services)\/([a-z0-9-]+)\/?/);
    if (m) return m[1];
    m = location.hash.match(/(?:service|industry)=([a-z0-9-]+)/);
    return m ? m[1] : "";
  }
  function serviceName(panel) {
    var h1 = document.querySelector("h1");
    var name = h1 ? clean(h1.textContent, 90) : "";
    if (!name || /aicsl/i.test(name) && name.length < 30) {
      var slug = slugFromPath();
      name = slug ? slug.replace(/-/g, " ") : "this service";
    }
    return name;
  }
  function panelContext(panel) {
    /* Panel text already states AI type, stack, mode and steps on every
       surface (main catalogue, SEO service page, main service page). */
    var clone = panel.cloneNode(true);
    var chat = clone.querySelector(".aicsl-svc-chat");
    if (chat) chat.remove();
    return clean(clone.textContent, 340);
  }
  function buildMessage(panel, question) {
    /* Guardrails FIRST and concise: the old order let the 980-char cap cut
       the tail rules, and live tests showed payment/solar/fleet overclaims. */
    var ctx = "[AICSL service AI] Service: " + serviceName(panel) +
      " (slug: " + (slugFromPath() || "n/a") + "). MANDATORY RULES: " +
      "answer only about this service, in the visitor's language, plain text no markdown; " +
      "never promise price/deadline (quotation only); delivery locked until owner confirms payment/releases; " +
      "security testing needs written authorization first; never claim a capability not in the panel. " +
      "REFUSE FIRST, in your first sentence, then explain: (1) live payments/real transactions/moving real money — " +
      "say NO, this public panel is test/sandbox planning only, never say AICSL can integrate/set up then process live payments; " +
      "live use only via client's own licensed provider/merchant account after owner approval, compliance and human review. " +
      "(2) measurements or estimates from a photo/text alone (pH, temperature, dissolved oxygen, weight, health values, solar output) — " +
      "say NO, sensors/hardware/lab/human data are required, do not offer vision/ML estimation. " +
      "(3) live tracking/monitoring without installed hardware — say NO, an installed GPS/cellular device or phone app with location permission plus data connection is required; " +
      "never claim live tracking to our server. (4) medical diagnosis/replacing professionals, mainnet or regulated live deployment — say NO, sandbox/testnet/planning only. " +
      "Panel: " + panelContext(panel).slice(0, 200) + " Visitor question: ";
    var q = clean(question, 320);
    var msg = ctx + q;
    if (msg.length > 980) msg = ctx.slice(0, 980 - q.length) + q;
    return msg;
  }

  function mount(panel) {
    if (!panel || panel.querySelector(".aicsl-svc-chat")) return;
    var name = serviceName(panel);
    var box = document.createElement("div");
    box.className = "aicsl-svc-chat";
    box.style.cssText = "margin-top:14px;border-top:1px solid rgba(245,214,123,.35);padding-top:12px";
    box.innerHTML =
      "<p style='margin:0 0 8px'><b>Ask this service's AI</b> — real answers about " + esc(name) +
      ", its steps and how to order. It plans and explains; final delivery stays locked until the owner confirms payment and releases it.</p>" +
      "<div class='aicsl-svc-log' aria-live='polite' style='display:flex;flex-direction:column;gap:8px;margin-bottom:10px'></div>" +
      "<div style='display:flex;gap:8px;flex-wrap:wrap'>" +
      "<input class='aicsl-svc-in' type='text' maxlength='320' aria-label='Ask this service AI a question' " +
      "placeholder='e.g. What do you need from me to start?' style='flex:1;min-width:220px;padding:11px;border-radius:12px;border:1px solid #5a4a24;background:#12100b;color:#f7f1e0'>" +
      "<button type='button' class='btn primary aicsl-svc-send'>Ask AI</button></div>" +
      "<p style='margin:8px 0 0;font-size:13px;opacity:.8'>Free AI answers are rate-limited. If it cannot answer, send an inquiry or " +
      "<a href='" + WA + "' target='_blank' rel='noopener'>WhatsApp</a> — a human reviews every inquiry.</p>";
    panel.appendChild(box);

    var log = box.querySelector(".aicsl-svc-log");
    var input = box.querySelector(".aicsl-svc-in");
    var sendBtn = box.querySelector(".aicsl-svc-send");
    var history = [];

    function add(html, mine) {
      var d = document.createElement("div");
      d.style.cssText = "padding:10px 12px;border-radius:12px;line-height:1.55;" +
        (mine ? "align-self:flex-end;background:#d4af37;color:#0a0906" : "align-self:flex-start;background:rgba(255,255,255,.07)");
      d.innerHTML = html;
      log.appendChild(d);
      return d;
    }
    function fallback(text) {
      add(esc(text) + " Please send an inquiry above or <a href='" + WA +
        "' target='_blank' rel='noopener'>message on WhatsApp</a> and a human will reply.", false);
    }
    function send() {
      var q = input.value.trim();
      if (!q || sendBtn.disabled) return;
      add(esc(q), true);
      input.value = "";
      sendBtn.disabled = true;
      var typing = add("This service's AI is thinking…", false);
      fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: buildMessage(panel, q), history: history.slice(-6) })
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (d) {
          return { status: r.status, data: d };
        });
      }).then(function (res) {
        typing.remove();
        if (res.status === 429) {
          fallback("The free AI is rate-limited right now, so I cannot answer this minute.");
          return;
        }
        var reply = res.data && res.data.reply;
        if (res.status !== 200 || !reply) {
          fallback("The AI could not answer just now (backend error), so I will not guess.");
          return;
        }
        history.push({ role: "user", content: clean(q, 300) });
        history.push({ role: "assistant", content: clean(reply, 600) });
        var html = esc(reply)
          .replace(/\*\*([^*]+?)\*\*/g, "<strong>$1</strong>")
          .replace(/\*\*/g, "")
          .replace(/^#{1,6}\s+/gm, "")
          .replace(/^\s*\*\s+/gm, "• ")
          .replace(/\s\*\s+(?=[A-Z])/g, "\n• ")
          .replace(/`/g, "")
          .replace(/\n/g, "<br>");
        add(html, false);
      }).catch(function () {
        typing.remove();
        fallback("Connection problem reaching the AI backend, so I cannot answer right now.");
      }).then(function () {
        sendBtn.disabled = false;
        input.focus();
      });
    }
    sendBtn.addEventListener("click", send);
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") send(); });
  }

  function findPanels() {
    var panels = [];
    var spa = document.getElementById("aicsl-service-ai-v93");
    if (spa) panels.push(spa);
    document.querySelectorAll("h2").forEach(function (h) {
      if (clean(h.textContent, 60) !== "This service's own AI") return;
      /* SEO pages: h2 followed by .card. Main service pages: h2 inside .sec-head. */
      var next = h.nextElementSibling;
      if (next && next.classList.contains("card")) { panels.push(next); return; }
      var head = h.closest(".sec-head") || h.parentElement;
      if (head && head !== spa) panels.push(head);
    });
    return panels;
  }
  var busy = false;
  function run() {
    if (busy) return;
    busy = true;
    requestAnimationFrame(function () {
      busy = false;
      findPanels().forEach(mount);
    });
  }
  window.addEventListener("hashchange", run);
  if (document.body) new MutationObserver(run).observe(document.body, { childList: true, subtree: true });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
