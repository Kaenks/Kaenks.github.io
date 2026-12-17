/* Känks anonymous statistics: who uses the app and where they came from – no names, only a random id */
(()=>{if(!window.KO||!KO.ok()||KO.mock&&!/stats=1/.test(location.search))return;
  /* at most every 10 minutes – loading the server code on every page made the app stutter */
  async function send(){if(!KK.statsOk()||KK.get('kk_onb','')!=='1')return;const er=KK.json('kk_errq',[]);if(!KO.mock&&Date.now()-(+KK.get('kk_stat_at','0')||0)<(er.length?6e4:6e5))return;KK.set('kk_stat_at',String(Date.now()));
    try{const d=await KO.db();if(!KO.authed&&!KO.mock)return;const u='an/u/'+KO.uid,today=KK.day();
      let src={};try{src=JSON.parse(KK.get('kk_src','{}'))||{}}catch(e){}
      const pr=KK.profile()||{},ua=navigator.userAgent||'',plat=/iPhone|iPad|iPod/.test(ua)?'ios':/Android/.test(ua)?'android':/Mac/.test(ua)?'mac':/Windows/.test(ua)?'windows':'other';
      const pwa=!!(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
      const old=await d.get(u);const days=old&&old.lastDay===today?old.days||1:((old&&old.days)||0)+1;
      await d.update(u,{src:src.s||'',txt:(src.txt||'').slice(0,60),age:pr.age||null,lang:KK.lang(),v:KK.VERSION,plat,pwa,first:old&&old.first||Date.now(),last:Date.now(),lastDay:today,days});
      await d.set('an/d/'+today+'/'+KO.uid,true);
      if(er.length){const was=old&&Array.isArray(old.err)?old.err:[];await d.set(u+'/err',was.concat(er).slice(-10));KK.set('kk_errq','[]')}
      const q=KK.json('kk_anq',{});for(const day in q){for(const g in q[day]){await d.inc('an/g/'+day+'/'+g,q[day][g])}}KK.set('kk_anq','{}')}catch(e){console.warn('stats',e)}}
  const go=()=>setTimeout(send,2500);if(document.readyState==='complete')go();else addEventListener('load',go);
  KK.statsSend=send;
})();
