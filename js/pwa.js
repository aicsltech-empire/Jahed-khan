(function(){
  if('serviceWorker' in navigator){
    window.addEventListener('load',function(){
      navigator.serviceWorker.register('sw.js',{scope:'./'}).catch(function(){});
    });
  }
  var deferred=null;
  window.addEventListener('beforeinstallprompt',function(e){
    e.preventDefault();deferred=e;
    if(document.getElementById('aicsl-install'))return;
    var b=document.createElement('button');
    b.id='aicsl-install';b.type='button';b.textContent='Install AICSL App';
    b.setAttribute('aria-label','Install AICSL app');
    b.style.cssText='position:fixed;right:16px;bottom:16px;z-index:9999;padding:12px 18px;border-radius:999px;border:1px solid #d4af37;background:#0a0906;color:#f5d67b;font:700 14px system-ui;box-shadow:0 10px 30px rgba(0,0,0,.5);cursor:pointer';
    b.addEventListener('click',function(){
      if(!deferred)return;
      deferred.prompt();
      deferred.userChoice.then(function(){deferred=null;b.remove();});
    });
    document.body.appendChild(b);
  });
  window.addEventListener('appinstalled',function(){
    var b=document.getElementById('aicsl-install');if(b)b.remove();
  });
})();
