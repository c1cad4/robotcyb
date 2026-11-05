/* Deployment adapter only: existing login, UI and account lifecycle stay authoritative. */
(()=>{
 const config=window.ROBOTCYB_PUBLIC_CONFIG||{};
 const endpoint=config.apiOrigin;
 let api=null;
 if(endpoint){const u=new URL(endpoint);if(u.protocol!=='https:'||u.hostname!=='api.robotcyb.ai'||u.port||u.username||u.password||u.pathname!=='/'||u.search||u.hash)throw Error('Invalid public API configuration');api=u.origin;}
 const original=window.fetch.bind(window);
 window.robotcybPublicApiReady=Boolean(api);
 window.fetch=(input,init={})=>{
  const u=new URL(typeof input==='string'?input:input.url,location.href);
  if(u.origin===location.origin&&u.pathname.startsWith('/api/')){
   if(!api)return Promise.resolve(new Response(JSON.stringify({error:'platform_offline',message:'Сервер платформы ещё не подключён.'}),{status:503,headers:{'Content-Type':'application/json'}}));
   return original(api+u.pathname+u.search,{...init,credentials:'include',redirect:'error'});
  }
  return original(input,init);
 };
 window.robotcybPublicBootstrap=async()=>{
  if(!api){location.replace('/');throw Error('Platform server not connected');}
  const r=await window.fetch('/api/auth/status',{cache:'no-store'});
  if(!r.ok)throw Error('Authentication service unavailable');
  const s=await r.json();
  if(s.required!==true||s.authenticated!==true||! /^[0-9a-f]{64}$/.test(s.accountKey||'')){location.replace('/');throw Error('Authentication required');}
  await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='/account-context.js';script.dataset.account=s.accountKey;script.dataset.storage='encrypted';script.onload=resolve;script.onerror=reject;document.head.append(script);});
 };
 const statusCopies={
  en:'STATUS: BEYOND REALITY\nCONNECTION: TEMPORARILY LOST\nEVOLUTION: IN PROGRESS\nFROM INFINITY TO ETERNITY ∞',
  ru:'СТАТУС: ЗА ПРЕДЕЛАМИ РЕАЛЬНОСТИ\nСОЕДИНЕНИЕ: ВРЕМЕННО ПОТЕРЯНО\nЭВОЛЮЦИЯ: В ПРОЦЕССЕ\nОТ БЕСКОНЕЧНОСТИ К ВЕЧНОСТИ ∞',
  zh:'状态：超越现实\n连接：暂时中断\n进化：进行中\n从无限到永恒 ∞'
 };
 const syncOfflineStatus=()=>{
  const form=document.querySelector('form');if(api||!form?.querySelector('input[name=password]'))return;
  const p=form.querySelector('p[role=status]');
  if(p){p.textContent=statusCopies[document.documentElement.lang]||statusCopies.en;p.style.whiteSpace='pre-line';}
  form.querySelectorAll('input,button').forEach(e=>e.disabled=true);
 };
 addEventListener('DOMContentLoaded',syncOfflineStatus);
 addEventListener('robotcyb-interface-language',syncOfflineStatus);
})();
