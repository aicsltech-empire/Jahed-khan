/* AICSL V160: floating voice row is flex-none inside an auto-overflow panel and re-mounted if missing (live V159 it was not visible). V159: voice chat beside text chat in the global assistant too (mic input bn-BD/en-US, optional spoken reply, honest fallback), matching service panels. AICSL AI Assistant — real backend chat (Cloudflare Worker /api/v1/assistant/chat).
   No API key in the browser. Replaces the old canned demo answers. */
(function () {
  var API = 'https://aicsl-api.www-aicsltech-empire.workers.dev/api/v1/assistant/chat';
  var history = [];
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var voice = { tts: false, lang: 'en-US' };
  function speakReply(text, bn) {
    if (!voice.tts || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      var cleanText = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 900);
      if (!cleanText) return;
      var u = new SpeechSynthesisUtterance(cleanText);
      u.lang = bn ? 'bn-BD' : (voice.lang || 'en-US');
      window.speechSynthesis.speak(u);
    } catch (e) { /* voice optional; text already shown */ }
  }
  function addVoiceControls(input, sendFn, host) {
    if (!input || !host || host.querySelector('.aicsl-global-voice')) return;
    var row = document.createElement('div');
    row.className = 'aicsl-global-voice';
    row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px';
    row.innerHTML = "<button type='button' class='btn aicsl-global-mic' aria-label='Speak your question'>Speak</button>" +
      "<select class='aicsl-global-lang' aria-label='Voice language' style='padding:11px;border-radius:12px;border:1px solid #5a4a24;background:#12100b;color:#f7f1e0'>" +
      "<option value='en-US'>English voice</option><option value='bn-BD'>\u09ac\u09be\u0982\u09b2\u09be voice</option></select>" +
      "<label style='display:flex;align-items:center;gap:6px;font-size:13px'><input type='checkbox' class='aicsl-global-tts'> Voice reply</label>" +
      "<span class='aicsl-global-voice-note' style='font-size:13px;opacity:.8' aria-live='polite'></span>";
    host.appendChild(row);
    var micBtn = row.querySelector('.aicsl-global-mic');
    var langSel = row.querySelector('.aicsl-global-lang');
    var ttsBox = row.querySelector('.aicsl-global-tts');
    var note = row.querySelector('.aicsl-global-voice-note');
    langSel.addEventListener('change', function () { voice.lang = langSel.value; });
    ttsBox.addEventListener('change', function () { voice.tts = ttsBox.checked; if (!voice.tts && 'speechSynthesis' in window) window.speechSynthesis.cancel(); });
    var Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Rec) {
      micBtn.disabled = true;
      micBtn.title = 'Voice input is not supported in this browser';
      note.textContent = 'Voice input is not supported in this browser - please type your question.';
    } else {
      var rec = null;
      micBtn.addEventListener('click', function () {
        if (rec) { try { rec.stop(); } catch (e) {} return; }
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        rec = new Rec();
        rec.lang = langSel.value || 'en-US';
        voice.lang = rec.lang;
        rec.interimResults = true;
        rec.maxAlternatives = 1;
        micBtn.textContent = 'Listening - tap to stop';
        note.textContent = 'Listening... speak now. Your words will appear in the box.';
        rec.onresult = function (ev) {
          var text = '', finalText = '';
          for (var i = ev.resultIndex; i < ev.results.length; i++) {
            text += ev.results[i][0].transcript;
            if (ev.results[i].isFinal) finalText += ev.results[i][0].transcript;
          }
          input.value = (finalText || text).trim().slice(0, 320);
          if (finalText.trim()) { note.textContent = ''; sendFn(); }
        };
        rec.onerror = function (ev) {
          note.textContent = ev && ev.error === 'not-allowed'
            ? 'Microphone permission was denied - allow it in the browser, or type your question.'
            : 'Voice input could not hear that - please try again or type your question.';
        };
        rec.onend = function () { rec = null; micBtn.textContent = 'Speak'; };
        try { rec.start(); } catch (e) {
          rec = null; micBtn.textContent = 'Speak';
          note.textContent = 'Voice input could not start - please type your question.';
        }
      });
    }
    if (!('speechSynthesis' in window)) {
      ttsBox.disabled = true;
      note.textContent = (note.textContent ? note.textContent + ' ' : '') + 'Voice replies are not supported in this browser.';
    }
  }
  function mountInPageVoice() {
    var inp = document.getElementById('cin');
    if (!inp || inp.dataset.aicslVoice) return;
    inp.dataset.aicslVoice = '1';
    var host = inp.parentElement || document.body;
    addVoiceControls(inp, function () { window.sendChat(); }, host);
  }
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
      speakReply(d.reply || '', /[\u0980-\u09FF]/.test(v));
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
    panel.style.cssText = 'position:fixed;right:16px;bottom:72px;z-index:90;width:min(380px,calc(100vw - 32px));max-height:85vh;display:none;flex-direction:column;overflow-y:auto;border:1px solid #5a4a24;border-radius:18px;background:#0d0b08;color:#f4ecd9;box-shadow:0 24px 60px #000c;overflow:hidden';
    panel.innerHTML = '<div style="padding:14px 16px;border-bottom:1px solid #3a3220"><b>AICSL AI Assistant</b><div style="font-size:12px;opacity:.75">Real assistant — ask about any of our 221 services. A human reviews every inquiry.</div></div>' +
      '<div id="aicsl-assistant-log" style="padding:12px;overflow:auto;flex:1"><div class="msg bot">Hello! I am the AICSL AI Assistant. Tell me about your business or project and I will find the right service for you.</div></div>' +
      '<div id="aicsl-assistant-voice-host" style="padding:8px 12px;flex:none;border-top:1px solid #3a3220"></div>' +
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
        speakReply(d.reply || '', /[\u0980-\u09FF]/.test(v));
        log.scrollTop = log.scrollHeight;
      }).catch(function () {
        var t = document.getElementById('aicsl-assistant-typing'); if (t) t.remove();
        log.innerHTML += '<div class="msg bot">Connection problem. Please send an inquiry or WhatsApp +8801642786027.</div>';
      });
    }
    addVoiceControls(document.getElementById('aicsl-assistant-in'), send, document.getElementById('aicsl-assistant-voice-host'));
    document.getElementById('aicsl-assistant-send').onclick = send;
    document.getElementById('aicsl-assistant-in').addEventListener('keydown', function (e) { if (e.key === 'Enter') send(); });
  }
  function ensureVoice() {
    var host = document.getElementById('aicsl-assistant-voice-host');
    var inp = document.getElementById('aicsl-assistant-in');
    var sendBtn = document.getElementById('aicsl-assistant-send');
    if (host && inp && !host.querySelector('.aicsl-global-voice')) {
      addVoiceControls(inp, function () { if (sendBtn) sendBtn.click(); }, host);
    }
    mountInPageVoice();
  }
  function boot() { mount(); ensureVoice(); }
  if (document.body) new MutationObserver(ensureVoice).observe(document.body, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
