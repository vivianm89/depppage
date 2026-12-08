// Market Mate app layer: service worker, bottom tab bar, install prompt.
(()=>{
  const secure=location.protocol==='https:'||['localhost','127.0.0.1'].includes(location.hostname);
  if('serviceWorker' in navigator&&secure) addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
  const ic=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const tabs=[
    ['markets.html','Markets',ic('<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8"/>')],
    ['producers.html','Producers',ic('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>')],
    ['seasonal.html','Seasonal',ic('<path d="M5 19C5 10 10 5 20 4c0 10-5 15-14 15z"/><path d="M5 19c3-5 6-8 10-10"/>')],
    ['recipes.html','Recipes',ic('<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 3c0 2 2 2 2 4M14 3c0 2 2 2 2 4"/>')],
    ['community.html','Community',ic('<path d="M5 4h14v12l-5 5H5z"/><path d="M14 21v-5h5"/>')]
  ];
  const page=location.pathname.split('/').pop()||'index.html';
  const here=page==='market.html'?'markets.html':page;
  const bar=document.createElement('nav');
  bar.className='tabbar'; bar.setAttribute('aria-label','App navigation');
  bar.innerHTML=tabs.map(([h,l,i])=>`<a href="${h}"${h===here?' class="on" aria-current="page"':''}>${i}<span>${l}</span></a>`).join('');
  document.body.appendChild(bar);

  // Install prompt (mobile browsers only, once, dismissible)
  const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
  const set=k=>{try{localStorage.setItem(k,'1')}catch{}};
  if(standalone||get('mm-install-dismissed')||innerWidth>900) return;
  let deferred=null;
  const show=(text,label,fn)=>{
    const b=document.createElement('div'); b.className='install-bar';
    b.innerHTML=`<span>${text}</span>${label?`<button type="button" class="install-go">${label}</button>`:''}<button type="button" class="install-x" aria-label="Dismiss">✕</button>`;
    b.querySelector('.install-x').onclick=()=>{set('mm-install-dismissed');b.remove()};
    if(label) b.querySelector('.install-go').onclick=()=>{b.remove();fn&&fn()};
    document.body.appendChild(b);
  };
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;show('Add Market Mate to your home screen','Install',()=>{deferred.prompt();set('mm-install-dismissed')})});
  if(/iphone|ipad|ipod/i.test(navigator.userAgent)) show('Install: tap Share, then “Add to Home Screen”');
})();
