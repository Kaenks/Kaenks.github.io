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
  version:'4.5.1',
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
