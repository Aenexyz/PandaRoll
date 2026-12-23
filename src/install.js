/* ===== install as an app: full screen, own icon, works offline (only when opened on its own web address) ===== */
{
  const alone=matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  const web=self===top&&location.protocol==='https:'||location.hostname==='localhost';
  if(alone){/* draw under the notch; buttons keep clear of it */document.querySelector('meta[name=viewport]').content+=',viewport-fit=cover';setTimeout(layout,300);screen.orientation?.lock?.('landscape').catch(()=>{})}
  if(web&&'serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
  let ask=null;const b=$('inst'),apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;if(!alone)b.hidden=false});
  addEventListener('appinstalled',()=>{b.hidden=true});
  if(web&&!alone&&(apple||matchMedia('(pointer:coarse)').matches))b.hidden=false;
  b.onclick=async()=>{if(ask){const e=ask;ask=null;e.prompt();const r=await e.userChoice.catch(()=>({}));if(r.outcome==='accepted')b.hidden=true;return}
    $('steps').innerHTML=(apple?['Tap the <b>Share</b> button in the browser','Tap <b>Add to Home Screen</b>','Tap <b>Add</b>, then open Beast Brawl from its icon']:['Open the browser menu','Tap <b>Install app</b> or <b>Add to Home screen</b>','Open Beast Brawl from its icon']).map(s=>`<li>${s}</li>`).join('');$('how').hidden=false};
  $('howok').onclick=()=>{$('how').hidden=true};
}
