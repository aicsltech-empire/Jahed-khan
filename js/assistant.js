/* AICSL AI Assistant — real backend chat (Cloudflare Worker /api/v1/assistant/chat).
   No API key in the browser. Replaces the old canned demo answers. */
(function () {
  var API = 'https://aicsl-api.www-aicsltech-empire.workers.dev/api/v1/assistant/chat';
  var history = [];
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ask(message) {
    return fetch(API, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: message, history: history.slice(-6) })
    }).then(function (r) { return r.json(); }).then(function (d) {
      history.push({ role: 'user', content: message });
      if (d && d.reply) history.push({ role: 'assistant', content: d.reply });
      return d;
    });
  }
  function suggestionsHtml(d) {
    if (!d || !d.suggestions || !d.suggestions.length) return '';
    return '<div style="margin-top:8px">' + d.suggestions.map(function (s) {
      return '<a class="btn" style="margin:2px" href="' + esc(s.url) + '">' + esc(s.label) + '</a>';
    }).join('') + '</div>';
  }
  /* Override the in-page demo chat (app.js) with the real backend. */
  window.sendChat = function () {
    var inp = document.getElementById('cin'); if (!inp) return;
    var v = inp.value.trim(); if (!v) return;
    var box = document.getElementById('chat');
    function add(html, cls) { if (!box) return null; box.innerHTML += '<div class="msg ' + cls + '">' + html + '</div>'; box.scrollTop = box.scrollHeight; return box.lastChild; }
    add(esc(v), 'me'); inp.value = '';
    var t = add('Assistant is typing…', 'bot typing');
    ask(v).then(function (d) {
      if (t) t.remove();
      add(esc(d.reply || 'Sorry, please try again.').replace(/\n/g, '<br>') + suggestionsHtml(d), 'bot');
    }).catch(function () {
      if (t) t.remove();
      add('Connection problem. Please send an inquiry or WhatsApp +8801642786027.', 'bot');
    });
  };
  window.chatTask8 = function () {
    var inp = document.getElementById('cin'); if (inp) inp.value = 'Summarise what AICSL can build for my business and the next step.';
    window.sendChat();
  };
  /* Floating real assistant on every page that loads this script. */
  function mount() {
    if (document.getElementById('aicsl-assistant-btn')) return;
    var btn = document.createElement('button');
    btn.id = 'aicsl-assistant-btn'; btn.textContent = 'AI Assistant';
    btn.setAttribute('aria-label', 'Open AICSL AI Assistant');
    btn.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:90;padding:12px 18px;border-radius:999px;border:1px solid #d4af37;background:#d4af37;color:#0a0906;font-weight:800;box-shadow:0 10px 30px #000a';
    var panel = document.createElement('div');
    panel.id = 'aicsl-assistant-panel';
    panel.style.cssText = 'position:fixed;right:16px;bottom:72px;z-index:90;width:min(380px,calc(100vw - 32px));max-height:70vh;display:none;flex-direction:column;border:1px solid #5a4a24;border-radius:18px;background:#0d0b08;color:#f4ecd9;box-shadow:0 24px 60px #000c;overflow:hidden';
    panel.innerHTML = '<div style="padding:14px 16px;border-bottom:1px solid #3a3220"><b>AICSL AI Assistant</b><div style="font-size:12px;opacity:.75">Real assistant — ask about any of our 221 services. A human reviews every inquiry.</div></div>' +
      '<div id="aicsl-assistant-log" style="padding:12px;overflow:auto;flex:1"><div class="msg bot">Hello! I am the AICSL AI Assistant. Tell me about your business or project and I will find the right service for you.</div></div>' +
      '<div style="display:flex;gap:8px;padding:12px;border-top:1px solid #3a3220"><input id="aicsl-assistant-in" placeholder="Type a message…" aria-label="Message to AI Assistant" style="flex:1;padding:11px;border-radius:12px;border:1px solid #453a22;background:#12100b;color:#f4ecd9"><button id="aicsl-assistant-send" class="btn primary">Send</button></div>';
    document.body.appendChild(panel); document.body.appendChild(btn);
    btn.onclick = function () {
      var open = panel.style.display !== 'flex';
      panel.style.display = open ? 'flex' : 'none';
      if (open) document.getElementById('aicsl-assistant-in').focus();
    };
    function send() {
      var inp = document.getElementById('aicsl-assistant-in'), log = document.getElementById('aicsl-assistant-log');
      var v = inp.value.trim(); if (!v) return;
      log.innerHTML += '<div class="msg me">' + esc(v) + '</div>'; inp.value = '';
      log.innerHTML += '<div class="msg bot typing" id="aicsl-assistant-typing">Assistant is typing…</div>';
      log.scrollTop = log.scrollHeight;
      ask(v).then(function (d) {
        var t = document.getElementById('aicsl-assistant-typing'); if (t) t.remove();
        log.innerHTML += '<div class="msg bot">' + esc(d.reply || 'Sorry, please try again.').replace(/\n/g, '<br>') + suggestionsHtml(d) + '</div>';
        log.scrollTop = log.scrollHeight;
      }).catch(function () {
        var t = document.getElementById('aicsl-assistant-typing'); if (t) t.remove();
        log.innerHTML += '<div class="msg bot">Connection problem. Please send an inquiry or WhatsApp +8801642786027.</div>';
      });
    }
    document.getElementById('aicsl-assistant-send').onclick = send;
    document.getElementById('aicsl-assistant-in').addEventListener('keydown', function (e) { if (e.key === 'Enter') send(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
