// Bump CACHE when you change files, so installed copies refresh.
const CACHE='market-mate-v3';
const SHELL=["./", "community.html", "events.html", "index.html", "manifest.webmanifest", "market-mate-logo.png", "market.html", "markets.html", "producers.html", "recipes.html", "script.js", "seasonal.html", "style.css", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "images/apples.jpg", "images/arbutus-bread.jpg", "images/ardsallagh-cheese.jpg", "images/ballintubber-farm.jpeg", "images/ballycotton-fish.jpeg", "images/cabbage.jpeg", "images/carrots.jpeg", "images/cucumber.webp", "images/english-market-1.jpeg", "images/english-market-2.jpg", "images/english-market-3.jpg", "images/herbs.webp", "images/honey-house.jpg", "images/italian-lentil-soup.png", "images/kale.jpg", "images/leeks.jpg", "images/marina-market-2.webp", "images/marina-market-3.jpg", "images/marina-market.webp", "images/midleton-market-1.jpg", "images/midleton-market-2.jpg", "images/midleton-market-3.jpeg", "images/onion.jpg", "images/peas.jpg", "images/potatoes.jpeg", "images/pumpkin.jpeg", "images/radish-pink-peppercorn-salad.png", "images/seared-beef-asparagus-stir-fry.png", "images/spinach.jpeg", "images/squid-chorizo-tomato-bruschetta.png", "images/strawberries.jpg", "images/thai-red-grape-curry.png", "images/tomatoes.jpg", "images/toonsbridge-dairy.jpeg", "images/vegan-gravy-port-blackcurrant-jam.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  const keep=res=>{if(res&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(CACHE).then(x=>x.put(req,c));}return res};
  const cached=()=>caches.match(req,{ignoreSearch:true});
  if(req.destination==='image'){ // photos: cache first (fast, works offline)
    e.respondWith(cached().then(hit=>hit||fetch(req).then(keep)));
  }else{ // pages, CSS, JS: network first so edits show straight away, cache when offline
    e.respondWith(fetch(req).then(keep).catch(()=>cached().then(hit=>hit||(req.mode==='navigate'?caches.match('index.html'):Response.error()))));
  }
});
