/* ===== Deine Daten – nur hier ändern ===== */
window.SITE={
  name:'Yunus Celik',
  ort:'Bregenz, Österreich',
  ortEn:'Bregenz, Austria',
  ortTr:'Bregenz, Avusturya',
  // Eigene E-Mail nur für Känks (nicht deine private!). Wird erst im Browser zusammengesetzt, damit Spam-Bots sie schwerer finden.
  mailUser:'kaenks', mailDomain:'proton.me',
  tiktok:'https://www.tiktok.com/@kaenks.app',
  instagram:'https://www.instagram.com/kaenks.app',
  instagramH:'@kaenks.app',
  version:'7.12.2',
  stand:'Dezember 2026'
};
/* ======================================== */
(function(){
  const S=window.SITE;
  // E-Mail erst im Browser zusammenbauen, damit Bots sie nicht einsammeln
  document.querySelectorAll('[data-mail]').forEach(el=>{
    el.textContent='';
    const a=document.createElement('a');a.className='mail';
    a.href='mailto:'+S.mailUser+'@'+S.mailDomain;a.textContent=S.mailUser+'@'+S.mailDomain;
    el.appendChild(a);
  });
  document.querySelectorAll('[data-s]').forEach(el=>{el.textContent=S[el.dataset.s]});
  document.querySelectorAll('[data-href]').forEach(el=>{el.href=S[el.dataset.href]});
  document.querySelectorAll('[data-y]').forEach(el=>{el.textContent=new Date().getFullYear()});
})();
/* Always the newest Känks: throw away old saved versions before anybody taps "play" (also inside Instagram / TikTok) */
(function(){
  if(!window.fetch||!window.Promise)return;
  var S=window.SITE,cur=S.version,done=false;
  var num=function(v){return String(v).split('.').reduce(function(a,x){return a*1000+(+x||0)},0)};
  var ready=fetch('app/version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){
    if(!j||!j.v)return;cur=j.v;
    /* this page itself is old: load it again, once per version */
    if(num(cur)>num(S.version)){var t='';try{t=sessionStorage.getItem('kk_site');sessionStorage.setItem('kk_site',cur)}catch(e){t=cur}
      if(t!==cur){var u=new URL(location.href);u.searchParams.set('v',cur);location.replace(u.href);return}}
    var jobs=[];
    if(window.caches)jobs.push(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('kaenks-')===0&&n!=='kaenks-'+cur}).map(function(n){return caches.delete(n)}))}));
    if(navigator.serviceWorker)navigator.serviceWorker.getRegistration('app/').then(function(r){return r&&r.update()}).catch(function(){});
    return Promise.all(jobs)}).catch(function(){}).then(function(){done=true});
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.origin!==location.origin||a.pathname.indexOf('/app/')<0)return;
    var go=function(){var u=new URL(a.href);u.searchParams.set('v',cur);return u.href};
    if(done||e.metaKey||e.ctrlKey){a.href=go();return}
    e.preventDefault();Promise.race([ready,new Promise(function(r){setTimeout(r,2500)})]).then(function(){location.href=go()})});
})();
