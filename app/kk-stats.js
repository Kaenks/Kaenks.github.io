/* Känks usage statistics: random id; the profile name only after an explicit yes (16+), see KK.nameOk */
/* name in the statistics: off by default, asked once, only from 16 on */
KK.nameAge=()=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec((KK.profile()||{}).birth||'');if(!m)return false;return new Date()>=new Date(+m[1]+16,+m[2]-1,+m[3])};
KK.nameOk=()=>KK.get('kk_nameok','')==='1'&&KK.statsOk()&&KK.nameAge();
KK.nameSync=async()=>{};KK.statsWipe=async()=>{};
(()=>{if(!window.KO||!KO.ok()||KO.mock&&!/stats=1/.test(location.search))return;
  /* at most every 10 minutes – loading the server code on every page made the app stutter */
  async function send(){if(!KK.statsOk()||KK.get('kk_onb','')!=='1')return;const er=KK.json('kk_errq',[]);if(!KO.mock&&Date.now()-(+KK.get('kk_stat_at','0')||0)<(er.length?6e4:6e5))return;KK.set('kk_stat_at',String(Date.now()));
    try{const d=await KO.db();if(!KO.authed&&!KO.mock)return;const u='an/u/'+KO.uid,today=KK.day();
      let src={};try{src=JSON.parse(KK.get('kk_src','{}'))||{}}catch(e){}
      const pr=KK.profile()||{},ua=navigator.userAgent||'',plat=/iPhone|iPad|iPod/.test(ua)?'ios':/Android/.test(ua)?'android':/Mac/.test(ua)?'mac':/Windows/.test(ua)?'windows':'other';
      const pwa=!!(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
      const old=await d.get(u);const days=old&&old.lastDay===today?old.days||1:((old&&old.days)||0)+1;
      await d.update(u,{nm:KK.nameOk()?String(pr.name||'').slice(0,24)||null:null,src:src.s||'',txt:(src.txt||'').slice(0,60),age:pr.age||null,lang:KK.lang(),v:KK.VERSION,plat,pwa,first:old&&old.first||Date.now(),last:Date.now(),lastDay:today,days});
      await d.set('an/d/'+today+'/'+KO.uid,true);
      if(er.length){const was=old&&Array.isArray(old.err)?old.err:[];await d.set(u+'/err',was.concat(er).slice(-10));KK.set('kk_errq','[]')}
      const q=KK.json('kk_anq',{});for(const day in q){for(const g in q[day]){await d.inc('an/g/'+day+'/'+g,q[day][g])}}KK.set('kk_anq','{}')}catch(e){console.warn('stats',e)}}
  const go=()=>setTimeout(send,2500);if(document.readyState==='complete')go();else addEventListener('load',go);
  KK.statsSend=send;
  /* a yes or no counts at once; a failed "no" is sent again on the next start */
  KK.nameSync=async()=>{KK.set('kk_nmq','1');const d=await KO.db();if(!KO.authed&&!KO.mock)return;const ok=KK.nameOk();await d.set('an/u/'+KO.uid+'/nm',ok?String((KK.profile()||{}).name||'').slice(0,24)||null:null);KK.set('kk_nmq','0')};
  if(KK.get('kk_nmq','0')==='1')setTimeout(()=>KK.nameSync().catch(()=>{}),3500);
  KK.statsWipe=async()=>{if(KK.get('kk_nameok','')!=='1')return;const d=await KO.db();await d.set('an/u/'+KO.uid+'/nm',null)};
})();
