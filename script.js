// ============================================================
// MARKET MATE — EASY-TO-EDIT CONTENT
// ============================================================
// Most of the content you will want to change is in these two
// blocks: MARKETS and LOCAL_SHOPS.
//
// To add a market:
// 1. Copy one market object.
// 2. Give it a new id.
// 3. Change the text, vendors, produce and photos.
// 4. Set map.left and map.top to position its pin on the map.
//
// To add a photo permanently:
// 1. Put the image inside the /images folder.
// 2. Add the file path below, e.g. images/my-photo.jpg
// ============================================================

const MARKETS = [
  {
    id: 'english',
    name: 'The English Market',
    shortName: 'English Market',
    location: 'Grand Parade, Cork City',
    day: 'Monday–Saturday',
    dayFilter: 'Saturday',
    time: '8am–6pm',
    intro: 'Cork city centre’s historic covered food market with local and specialist food traders.',
    search: 'english market cork city grand parade local food produce cheese fish bread',
    map: { left: '48%', top: '80%' },
    vendors: [
      { name: 'The Alternative Bread Company', description: 'Artisan breads, pastries and baked goods.' },
      { name: 'The Real Olive Company', description: 'Olives, cheeses and Mediterranean deli products.' },
      { name: 'Mr Bells', description: 'Spices, sauces and international ingredients.' },
      { name: 'Ballycotton Seafood', description: 'Fresh fish and locally sourced seafood.' }
    ],
    produce: ['Fresh vegetables', 'Cheese', 'Fish & seafood', 'Bread & baking', 'Local preserves', 'Seasonal fruit'],
    photos: [
      { src: 'images/english-market-1.jpeg', alt: 'Inside The English Market in Cork' },
      { src: 'images/english-market-2.jpg', alt: 'Trader stalls inside The English Market' },
      { src: 'images/english-market-3.jpg', alt: '' }
    ]
  },
  {
  id: 'marina',

  name: 'Marina Market',

  shortName: 'Marina Market',

  location: 'Centre Park Road, Cork',

  day: 'Monday–Sunday',

  dayFilter: 'Sunday',

  time: '8am–8pm',

  intro: 'A large indoor and outdoor Cork market with food, drink, craft traders and regular events.',

  search: 'marina market cork centre park road food drink events traders',

  map: {
    left: '50%',
    top: '79%'
  },

  vendors: [

    {
      name: 'Oakfire Pizza',
      description: 'Wood-fired pizzas made fresh at the market.'
    },

    {
      name: 'Hana Korean BBQ',
      description: 'Korean BBQ dishes and street food.'
    },

    {
      name: 'Kura Sushi',
      description: 'Fresh sushi and Japanese-style dishes.'
    },

    {
      name: 'Delhi2Cork',
      description: 'Indian dishes and street food.'
    },

    {
      name: 'The Greek',
      description: 'Greek-inspired food and Mediterranean flavours.'
    },

    {
      name: 'MKT Burger',
      description: 'Fresh burgers and loaded sides.'
    },

    {
      name: 'Griolladh',
      description: 'Toasted sandwiches and grilled comfort food.'
    },

    {
      name: 'Dinky Donuts',
      description: 'Fresh mini donuts and sweet treats.'
    }

  ],

  produce: [
    'Street food',
    'Coffee',
    'Baked goods',
    'International food',
    'Local crafts'
  ],

  photos: [

    {
      src: 'images/marina-market.webp',
      alt: 'Inside Marina Market in Cork'
    },

    {
      src: 'images/marina-market-2.webp',
      alt: 'Food traders inside Marina Market'
    },

    {
      src: 'images/marina-market-3.jpg',
      alt: 'Street food available at Marina Market'
    }

  ]

},
{
  id: 'midleton',

  name: 'Midleton Farmers Market',

  shortName: 'Midleton',

  location: 'Market Green, Midleton, Co. Cork',

  day: 'Saturday',

  dayFilter: 'Saturday',

  time: '9am–1:30pm',

  intro: 'One of Ireland’s original farmers markets, bringing together local farmers, growers and artisan food producers every Saturday.',

  search: 'midleton farmers market cork vegetables herbs bread fish smoked salmon pork cheese local food',

  map: {
    left: '52%',
    top: '79%'
  },

  vendors: [

    {
      name: 'Frank Hederman',
      description: 'Smoked salmon, smoked fish, fish pâtés, salads and handmade fishcakes.'
    },

    {
      name: 'Ballymaloe Cookery School',
      description: 'Seasonal organic vegetables, herbs and produce from the Ballymaloe gardens.'
    },

    {
      name: 'Woodside Farm',
      description: 'Free-range pork, bacon and handmade sausages produced locally near Midleton.'
    },

    {
      name: 'Arbutus Bread',
      description: 'Artisan breads including sourdough, focaccia and speciality loaves.'
    },

    {
      name: 'Ardsallagh Goat Farm',
      description: 'Locally produced goat cheeses and other farmhouse cheese products.'
    },

    {
      name: 'Local Growers',
      description: 'Fresh seasonal vegetables, fruit, herbs and other locally grown produce.'
    }

  ],

  produce: [
    'Seasonal vegetables',
    'Fresh herbs',
    'Artisan bread',
    'Smoked fish',
    'Farmhouse cheese',
    'Free-range pork',
    'Jams & preserves',
    'Homemade cakes'
  ],

  photos: [

    {
      src: 'images/midleton-market-1.jpg',
      alt: 'Food stall at Midleton Farmers Market'
    },

    {
      src: 'images/midleton-market-2.jpg',
      alt: 'Local cheeses and artisan produce at Midleton Farmers Market'
    },

    {
      src: 'images/midleton-market-3.jpeg',
      alt: 'Traders and producers at Midleton Farmers Market'
    }

  ]

},
  {
    id: 'galway',
    name: 'Galway Market',
    shortName: 'Galway',
    location: 'Church Lane, Galway',
    day: 'Weekend',
    dayFilter: 'Saturday',
    time: 'Check current listing',
    intro: 'A lively city market with food, crafts and local traders.',
    search: 'galway market church lane food crafts local traders weekend',
    map: { left: '36%', top: '48%' },
    vendors: [
      { name: 'Vendor name 1', description: 'Add the real vendor and what they sell.' },
      { name: 'Vendor name 2', description: 'Add the real vendor and what they sell.' },
      { name: 'Vendor name 3', description: 'Add the real vendor and what they sell.' }
    ],
    produce: ['Seasonal vegetables', 'Baked goods', 'Street food', 'Local crafts'],
    photos: [
      { src: '', alt: 'Add a Galway Market photo' },
      { src: '', alt: 'Add a food photo' },
      { src: '', alt: 'Add a vendor photo' }
    ]
  },
  {
    id: 'dublin',
    name: 'Dublin Farmers Market',
    shortName: 'Dublin',
    location: 'Dublin',
    day: 'Sunday',
    dayFilter: 'Sunday',
    time: 'Example time',
    intro: 'Placeholder market profile for your Dublin research.',
    search: 'dublin farmers market local food produce sunday',
    map: { left: '69%', top: '48%' },
    vendors: [
      { name: 'Vendor name 1', description: 'Add the real vendor and what they sell.' },
      { name: 'Vendor name 2', description: 'Add the real vendor and what they sell.' },
      { name: 'Vendor name 3', description: 'Add the real vendor and what they sell.' }
    ],
    produce: ['Fresh produce', 'Bread', 'Cheese', 'Prepared food'],
    photos: [
      { src: '', alt: 'Add a Dublin market photo' },
      { src: '', alt: 'Add a stall photo' },
      { src: '', alt: 'Add a produce photo' }
    ]
  },
  {
    id: 'limerick',
    name: 'Limerick Milk Market',
    shortName: 'Limerick',
    location: 'Limerick City',
    day: 'Saturday',
    dayFilter: 'Saturday',
    time: 'Check current listing',
    intro: 'A historic market setting with local food and independent traders.',
    search: 'limerick milk market local food produce vendors saturday',
    map: { left: '43%', top: '63%' },
    vendors: [
      { name: 'Vendor name 1', description: 'Add the real vendor and what they sell.' },
      { name: 'Vendor name 2', description: 'Add the real vendor and what they sell.' },
      { name: 'Vendor name 3', description: 'Add the real vendor and what they sell.' }
    ],
    produce: ['Vegetables', 'Meat', 'Fish', 'Baking', 'Speciality foods'],
    photos: [
      { src: '', alt: 'Add a Limerick market photo' },
      { src: '', alt: 'Add a vendor photo' },
      { src: '', alt: 'Add a food photo' }
    ]
  },
  {
    id: 'mahon',
    name: 'Mahon Point Market',
    shortName: 'Mahon Point',
    location: 'Mahon Point, Cork',
    day: 'Thursday',
    dayFilter: 'Thursday',
    time: '10am–2pm',
    intro: 'A weekly Cork market with a range of local food producers.',
    search: 'mahon point market cork local producers thursday',
    map: { left: '51%', top: '80%' },
    vendors: [
      { name: 'Vendor name 1', description: 'Add the real vendor and what they sell.' },
      { name: 'Vendor name 2', description: 'Add the real vendor and what they sell.' },
      { name: 'Vendor name 3', description: 'Add the real vendor and what they sell.' }
    ],
    produce: ['Coffee', 'Spices', 'Dairy', 'Meat', 'Fresh vegetables'],
    photos: [
      { src: '', alt: 'Add a Mahon Point Market photo' },
      { src: '', alt: 'Add a vendor photo' },
      { src: '', alt: 'Add a produce photo' }
    ]
  }
];

const LOCAL_SHOPS = [
  {
    name: "Asian Foods",
    type: "Asian & South Asian",
    icon: "🥢",
    location: "35–37 North Main Street, Cork",
    description: "Asian, Indian, Pakistani and Bangladeshi groceries, spices, fresh produce and halal meat."
  },

  {
    name: "Jia Jia Market",
    type: "East Asian",
    icon: "🍜",
    location: "8–9 Corn Market Street, Cork",
    description: "Asian pantry staples, snacks, drinks and a selection of fresh and frozen foods."
  },

  {
    name: "Istanbul Market",
    type: "Turkish & Middle Eastern",
    icon: "🫒",
    location: "55 North Main Street, Cork",
    description: "Turkish and Middle Eastern groceries, spices, frozen foods and speciality ingredients."
  },

  {
    name: "Inside Africa",
    type: "African & Caribbean",
    icon: "🌍",
    location: "81 Shandon Street, Cork",
    description: "African and Caribbean groceries including yam, garri, fufu, palm oil, spices and other traditional ingredients."
  },

  {
    name: "Mzansi Spot",
    type: "South African",
    icon: "🇿🇦",
    location: "115 Shandon Street, Cork",
    description: "South African groceries, snacks and speciality products."
  },

  {
    name: "Spice Town",
    type: "Indian & Asian",
    icon: "🌶️",
    location: "16 Uam Var Avenue, Bishopstown",
    description: "Indian and Asian pantry staples, snacks, frozen foods and everyday cooking ingredients."
  },

  {
    name: "Alma Lusa",
    type: "Portuguese",
    icon: "🇵🇹",
    location: "Barryscourt Business Park, Carrigtwohill",
    description: "Portuguese groceries including cheeses, olive oils, cured meats, traditional snacks and frozen foods."
  }
];

// ============================================================
// SITE INTERACTIONS — you normally do not need to edit below.
// ============================================================

const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];

const menu=$('#menuBtn');
if(menu) menu.addEventListener('click',()=>$('.links')?.classList.toggle('show'));

const current=(location.pathname.split('/').pop()||'index.html');
$$('.links a').forEach(a=>{if(a.getAttribute('href')===current)a.classList.add('active')});

$$('.awn').forEach(awn=>{
  awn.addEventListener('pointermove',e=>{
    const r=awn.getBoundingClientRect();
    const pct=(e.clientX-r.left)/r.width-.5;
    awn.style.transform=`skewX(${pct*4}deg)`;
  });
  awn.addEventListener('pointerleave',()=>awn.style.transform='');
});

// HOME: dynamic week
const week=$('#weekRow');
if(week){
  const days=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const schedule={4:'Mahon Point',6:'Midleton Farmers Market',0:'Marina Market'};
  week.innerHTML=[0,1,2,3,4,5,6].map(i=>{
    const d=new Date();d.setDate(d.getDate()+i);
    return `<div class="quick"><b>${days[d.getDay()]} ${d.getDate()}</b><span>${schedule[d.getDay()]||'Check local listings'}</span></div>`;
  }).join('');
}

// MARKETS PAGE: build map pins and list from MARKETS above
const marketList=$('#marketList');
const mapPins=$('#mapPins');
const localShopGrid=$('#localShopGrid');

function renderMarkets(){
  if(mapPins){
    mapPins.innerHTML=MARKETS.map(m=>`
      <button class="map-pin" data-id="${m.id}" style="left:${m.map.left};top:${m.map.top}" aria-label="Jump to ${m.name}">
        <span>${m.shortName}</span>
      </button>`).join('');
  }

  if(marketList){
    marketList.innerHTML=MARKETS.map(m=>`
      <a class="market-item" id="market-${m.id}" data-id="${m.id}" data-search="${m.search.toLowerCase()}" data-day="${m.dayFilter}" href="market.html?id=${m.id}">
        <div class="list-card">
          <div><h3>${m.name}</h3><p>${m.location}</p></div>
          <div class="meta">${m.day}<br>${m.time}</div>
        </div>
      </a>`).join('');
  }

  if(localShopGrid){
    localShopGrid.innerHTML=LOCAL_SHOPS.map(s=>`
      <article class="shop-card">
        <div class="shop-icon">${s.icon}</div>
        <div><span class="tag green">${s.type}</span><h3>${s.name}</h3><p><b>${s.location}</b></p><p>${s.description}</p></div>
      </article>`).join('');
  }

  $$('.map-pin').forEach(pin=>pin.addEventListener('click',()=>{
    $$('.map-pin').forEach(p=>p.classList.remove('on'));
    pin.classList.add('on');
    document.querySelector(`#market-${pin.dataset.id}`)?.scrollIntoView({behavior:'smooth',block:'center'});
  }));
}
renderMarkets();

// MARKETS search/filter
const marketSearch=$('#marketSearch');
const marketDay=$('#marketDay');
function filterMarkets(){
  if(!marketSearch)return;
  const q=marketSearch.value.toLowerCase();
  const day=marketDay.value;
  $$('.market-item').forEach(item=>{
    const okText=item.dataset.search.includes(q);
    const okDay=!day||item.dataset.day===day;
    item.classList.toggle('hidden',!(okText&&okDay));
  });
}
marketSearch?.addEventListener('input',filterMarkets);
marketDay?.addEventListener('change',filterMarkets);

// ======================================================
// MAP ZOOM + PAN
// ======================================================

const mapViewport = $('#mapViewport');
const mapZoomLayer = $('#mapZoomLayer');

const zoomInButton = $('#zoomIn');
const zoomOutButton = $('#zoomOut');
const resetMapButton = $('#resetMap');
const zoomCorkButton = $('#zoomCork');

if (mapViewport && mapZoomLayer) {

  let mapScale = 1;

  let mapX = 0;
  let mapY = 0;

  let dragging = false;

  let startX = 0;
  let startY = 0;

  function updateMapTransform() {

  mapZoomLayer.style.transform =
    `translate(${mapX}px, ${mapY}px) scale(${mapScale})`;

  // Keep pins smaller as the map zooms in
  document.querySelectorAll('.map-pin').forEach(pin => {

    const pinScale = 1 / Math.pow(mapScale, 0.9);

    pin.style.transform =
      `translate(-50%, -100%) scale(${pinScale})`;

  });

}


  // ZOOM IN

  zoomInButton?.addEventListener('click', () => {

    mapScale += 0.35;

    if (mapScale > 12) {
      mapScale = 12;
    }

    updateMapTransform();

  });


  // ZOOM OUT

  zoomOutButton?.addEventListener('click', () => {

    mapScale -= 0.35;

    if (mapScale <= 1) {

      mapScale = 1;

      mapX = 0;
      mapY = 0;

    }

    updateMapTransform();

  });


  // RESET MAP

  resetMapButton?.addEventListener('click', () => {

    mapScale = 1;

    mapX = 0;
    mapY = 0;

    updateMapTransform();

  });




  // DRAG MAP

  mapViewport.addEventListener('pointerdown', event => {

    if (mapScale <= 1) return;

    dragging = true;

    startX = event.clientX - mapX;
    startY = event.clientY - mapY;

    mapViewport.setPointerCapture(event.pointerId);

  });


  mapViewport.addEventListener('pointermove', event => {

    if (!dragging) return;

    mapX = event.clientX - startX;
    mapY = event.clientY - startY;

    updateMapTransform();

  });


  mapViewport.addEventListener('pointerup', event => {

    dragging = false;

    if (mapViewport.hasPointerCapture(event.pointerId)) {

      mapViewport.releasePointerCapture(event.pointerId);

    }

  });


  mapViewport.addEventListener('pointercancel', () => {

    dragging = false;

  });


  // MOUSE / TRACKPAD ZOOM

  mapViewport.addEventListener(
    'wheel',
    event => {

      event.preventDefault();

      if (event.deltaY < 0) {

        mapScale += 0.15;

      } else {

        mapScale -= 0.15;

      }


      mapScale = Math.min(
        Math.max(mapScale, 1),
        12
      );


      if (mapScale === 1) {

        mapX = 0;
        mapY = 0;

      }


      updateMapTransform();

    },
    {
      passive: false
    }
  );

}

// MARKET DETAIL PAGE
const marketDetail=$('#marketDetail');
if(marketDetail){
  const id=new URLSearchParams(location.search).get('id')||'english';
  const m=MARKETS.find(x=>x.id===id)||MARKETS[0];

  const vendorHTML=m.vendors.map((v,i)=>`
    <div class="vendor-row">
      <div class="vendor-icon">${i+1}</div>
      <div class="vendor-main"><b>${v.name}</b><span>${v.description}</span><button class="recommend-btn vendor-recommend" type="button" data-key="${m.id}-vendor-${i}" data-base="${12+i*4}">♥ Recommend <span>${12+i*4}</span></button></div>
    </div>`).join('');

  const photoHTML=m.photos.map((p,i)=>{
    if(p.src){
      return `<div class="photo-slot saved-photo"><img src="${p.src}" alt="${p.alt}"></div>`;
    }
    return `<label class="photo-slot">
      <input type="file" accept="image/*" data-photo="${i}">
      <span class="photo-placeholder">＋<small>${p.alt}</small></span>
      <img alt="Temporary uploaded preview">
    </label>`;
  }).join('');

  marketDetail.innerHTML=`
    <div class="page-intro market-head">
      <div class="eyebrow">Market profile</div>
      <h1>${m.name}</h1>
      <p>${m.intro}</p>
      <div class="market-facts"><span>📍 ${m.location}</span><span>📅 ${m.day}</span><span>🕒 ${m.time}</span></div>
    </div>

    <section>
      <div class="section-title"><div><h2>Vendors</h2><p class="sub">Traders and producers you can find at this market.</p></div></div>
      <div class="vendor-list">${vendorHTML}</div>
    </section>

    <section>
      <div class="section-title"><div><h2>What you can get</h2><p class="sub">Food and produce available at this market.</p></div></div>
      <div class="produce-chips">${m.produce.map(p=>`<span>${p}</span>`).join('')}</div>
    </section>

    <section>
      <div class="section-title"><div><h2>Photos</h2><p class="sub">Market, vendor and produce photos.</p></div></div>
      <div class="photo-grid">${photoHTML}</div>
      <p class="photo-note">Tip: permanent photos should be placed in the <b>images</b> folder and added to the market’s <b>photos</b> list at the top of script.js.</p>
    </section>

    <section class="market-community">
      <div class="section-title"><div><div class="eyebrow">Community</div><h2>Going to ${m.name}?</h2><p class="sub">See who else is visiting and meet people who enjoy local food.</p></div></div>
      <div class="market-going-card">
        <div><div class="going-number"><span id="marketGoingCount">18</span> people are going</div><p>Planning to visit this market? Let the community know.</p></div>
        <button class="market-going-btn" id="marketGoingBtn" data-market="${m.id}" type="button">I'm going</button>
      </div>
      <div class="market-meetup">
        <div class="meetup-icon">👋</div>
        <div><span class="tag green">Market Mate meetup</span><h3>Meet other Market Mate members</h3><p>${m.day} · 10:30am · Main entrance</p><small>Look out for the Market Mate sign. This is a prototype meetup example.</small></div>
      </div>
    </section>

    <section class="community-stories-section">
      <div class="section-title"><div><div class="eyebrow">Local voices</div><h2>Community stories</h2><p class="sub">Share memories, recommendations and food traditions connected to this market.</p></div></div>
      <div class="stories-layout">
        <div class="community-posts" id="communityStoryList"></div>
        <form class="community-form" id="communityStoryForm">
          <h3>Share your story</h3>
          <label>Your name<input id="storyName" required maxlength="40" placeholder="First name"></label>
          <label>Your story<textarea id="storyText" required maxlength="280" rows="5" placeholder="What do you enjoy about this market?"></textarea></label>
          <button class="btn" type="submit">Share story</button>
          <p class="form-note">Prototype: stories are saved only in this browser.</p>
        </form>
      </div>
    </section>

    <section class="panel"><div><h2 style="font-size:34px">More ways to connect</h2><p class="sub">Find food events, workshops and community meet-ups.</p></div><a class="btn" href="events.html">See events</a></section>`;

  $$('.photo-slot input').forEach(input=>input.addEventListener('change',()=>{
    const file=input.files?.[0]; if(!file)return;
    const slot=input.closest('.photo-slot'); const img=$('img',slot);
    img.src=URL.createObjectURL(file); slot.classList.add('has-photo');
  }));

  // Community feature 1: market attendance + meetup
  const marketGoingBtn=$('#marketGoingBtn');
  const marketGoingCount=$('#marketGoingCount');
  const marketGoingKey='market-going-'+m.id;
  const baseGoing=18;
  if(marketGoingBtn&&marketGoingCount){
    const alreadyGoing=localStorage.getItem(marketGoingKey)==='yes';
    marketGoingBtn.classList.toggle('saved',alreadyGoing);
    marketGoingBtn.textContent=alreadyGoing?'You’re going ✓':"I'm going";
    marketGoingCount.textContent=baseGoing+(alreadyGoing?1:0);
    marketGoingBtn.addEventListener('click',()=>{
      const going=marketGoingBtn.classList.toggle('saved');
      localStorage.setItem(marketGoingKey,going?'yes':'no');
      marketGoingBtn.textContent=going?'You’re going ✓':"I'm going";
      marketGoingCount.textContent=baseGoing+(going?1:0);
    });
  }

  // Community feature 2: stories
  const storyKey='market-stories-'+m.id;
  const starterStories=[
    {name:'Aoife',text:'I love coming here on Saturday mornings for fresh bread and chatting with the traders.'},
    {name:'Daniel',text:'This is where I discovered a local producer I now buy from every week.'}
  ];

  function getStories(){
    try{return [...starterStories,...JSON.parse(localStorage.getItem(storyKey)||'[]')]}catch{return starterStories}
  }

  function renderStories(){
    const list=$('#communityStoryList');
    if(!list)return;
    list.innerHTML=getStories().map(story=>`<article class="community-post"><div class="community-avatar">${story.name.charAt(0).toUpperCase()}</div><div><b>${story.name}</b><p>${story.text}</p></div></article>`).join('');
  }
  renderStories();
  $('#communityStoryForm')?.addEventListener('submit',e=>{
    e.preventDefault();
    const name=$('#storyName').value.trim();
    const text=$('#storyText').value.trim();
    if(!name||!text)return;
    let saved=[]; try{saved=JSON.parse(localStorage.getItem(storyKey)||'[]')}catch{}
    saved.unshift({name,text});
    localStorage.setItem(storyKey,JSON.stringify(saved.slice(0,8)));
    e.currentTarget.reset();
    renderStories();
  });
}

// PRODUCERS
const producerSearch=$('#producerSearch'); const producerType=$('#producerType');
function filterProducers(){if(!producerSearch)return;const q=producerSearch.value.toLowerCase();const t=producerType.value;$$('.producer-card').forEach(c=>c.classList.toggle('hidden',!(c.dataset.search.includes(q)&&(!t||c.dataset.type===t))))}
producerSearch?.addEventListener('input',filterProducers);producerType?.addEventListener('change',filterProducers);

// Community feature 4: producer stories
$$('.story-toggle').forEach(btn=>btn.addEventListener('click',()=>{
  const story=btn.closest('.producer-card')?.querySelector('.producer-story');
  if(!story)return;
  const open=story.classList.toggle('show');
  btn.textContent=open?'Hide story':'Read their story';
}));

// Community feature 5: recommendations/favourites
$$('.recommend-btn').forEach(btn=>{
  const key='recommend-'+btn.dataset.key;
  const base=Number(btn.dataset.base||0);
  const countEl=btn.querySelector('span');
  const saved=localStorage.getItem(key)==='yes';
  btn.classList.toggle('saved',saved);
  if(countEl)countEl.textContent=base+(saved?1:0);
  btn.addEventListener('click',()=>{
    const nowSaved=btn.classList.toggle('saved');
    localStorage.setItem(key,nowSaved?'yes':'no');
    if(countEl)countEl.textContent=base+(nowSaved?1:0);
  });
});

$$('.fav').forEach(b=>b.addEventListener('click',()=>{b.classList.toggle('saved');b.textContent=b.classList.contains('saved')?'Saved ♥':'Save ♡'}));

// SEASONAL
const seasonal = {
  spring: {
    label: 'Spring',
    range: 'March – May',
    intro: 'Fresh greens, herbs and the first new-season vegetables.',
    produce: [
      {
        name: 'Spinach',
        image: 'images/spinach.jpeg',
        season: 'Spring',
        bestFor: 'Salads, pasta, soups and quick sautés.'
      },
      {
        name: 'New Potatoes',
        image: 'images/potatoes.jpeg',
        season: 'Spring',
        bestFor: 'Boiling, roasting and simple herb salads.'
      },
      {
        name: 'Carrots',
        image: 'images/carrots.jpeg',
        season: 'Spring',
        bestFor: 'Roasting, soups, stews and fresh salads.'
      },
      {
        name: 'Fresh Herbs',
        image: 'images/herbs.webp',
        season: 'Spring',
        bestFor: 'Dressings, sauces, salads and finishing dishes.'
      }
    ]
  },

  summer: {
    label: 'Summer',
    range: 'June – August',
    intro: 'Bright fruit and vegetables for lighter meals and outdoor eating.',
    produce: [
      {
        name: 'Strawberries',
        image: 'images/strawberries.jpg',
        season: 'Summer',
        bestFor: 'Breakfasts, desserts, baking and eating fresh.'
      },
      {
        name: 'Tomatoes',
        image: 'images/tomatoes.jpg',
        season: 'Summer',
        bestFor: 'Salads, pasta sauces, bruschetta and soups.'
      },
      {
        name: 'Peas',
        image: 'images/peas.jpg',
        season: 'Summer',
        bestFor: 'Risotto, pasta, salads and simple side dishes.'
      },
      {
        name: 'Cucumber',
        image: 'images/cucumber.webp',
        season: 'Summer',
        bestFor: 'Salads, sandwiches, pickles and cold dishes.'
      }
    ]
  },

  autumn: {
    label: 'Autumn',
    range: 'September – November',
    intro: 'Comforting produce, orchard fruit and hearty greens.',
    produce: [
      {
        name: 'Pumpkin',
        image: 'images/pumpkin.jpeg',
        season: 'Autumn',
        bestFor: 'Soups, curries, roasting and seasonal baking.'
      },
      {
        name: 'Apples',
        image: 'images/apples.jpg',
        season: 'Autumn',
        bestFor: 'Crumble, baking, breakfast and eating fresh.'
      },
      {
        name: 'Carrots',
        image: 'images/carrots.jpeg',
        season: 'Autumn',
        bestFor: 'Roasting, soups, stews and hearty sides.'
      },
      {
        name: 'Kale',
        image: 'images/kale.jpg',
        season: 'Autumn',
        bestFor: 'Soups, stir-fries, pasta and warm salads.'
      }
    ]
  },

  winter: {
    label: 'Winter',
    range: 'December – February',
    intro: 'Reliable roots, brassicas and vegetables made for warming meals.',
    produce: [
      {
        name: 'Cabbage',
        image: 'images/cabbage.jpeg',
        season: 'Winter',
        bestFor: 'Stews, soups, stir-fries and traditional sides.'
      },
      {
        name: 'Leeks',
        image: 'images/leeks.jpg',
        season: 'Winter',
        bestFor: 'Soups, pies, gratins and creamy pasta dishes.'
      },
      {
        name: 'Potatoes',
        image: 'images/potatoes.jpeg',
        season: 'Winter',
        bestFor: 'Mash, roasting, soups and comforting meals.'
      },
      {
        name: 'Onions',
        image: 'images/onion.jpg',
        season: 'Winter',
        bestFor: 'Soups, sauces, stews and everyday cooking.'
      }
    ]
  }
};

function renderSeason(seasonKey) {
  const grid = $('#seasonGrid');
  const summary = $('#seasonSummary');

  if (!grid) return;

  const season = seasonal[seasonKey];

  grid.innerHTML = season.produce.map(item => `
    <article class="season-produce-card">

      <div class="season-produce-image">
        <img src="${item.image}" alt="${item.name}">
        <span class="season-photo-tag">${item.season}</span>
      </div>

      <div class="season-produce-content">

        <h3>${item.name}</h3>

        <p class="season-best-for">
          ${item.bestFor}
        </p>

        <div class="season-produce-actions">
          <a class="season-link" href="markets.html">
            Find at markets
          </a>

          <a class="season-link secondary" href="recipes.html">
            View recipes
          </a>
        </div>

      </div>

    </article>
  `).join('');

  if (summary) {
    summary.innerHTML = `
      <span class="season-summary-label">${season.label}</span>
      <strong>${season.range}</strong>
      <span>${season.intro}</span>
    `;
  }
}

$$('[data-season]').forEach(tab => {
  tab.addEventListener('click', () => {

    $$('[data-season]').forEach(item =>
      item.classList.remove('active')
    );

    tab.classList.add('active');

    renderSeason(tab.dataset.season);
  });
});

if ($('#seasonGrid')) {
  renderSeason('autumn');
}

// ======================================================
// RECIPES
// ======================================================

// All recipe content is edited here.
// To add another recipe, copy one object and change
// the name, type, image and description.

const RECIPES = [

  {
    name: "Italian Lentil Soup",

    type: "vegetarian",

    image:
      "images/italian-lentil-soup.png",

    description:
      "A traditional New Year dish from Italy, promising prosperity for the year ahead."
  },


  {
    name: "Thai Red Grape Curry",

    type: "family",

    image:
      "images/thai-red-grape-curry.png",

    description:
      "A simple Thai-style curry, perfect for turning a piece of salmon into a midweek meal."
  },


  {
    name:
      "Vegan Gravy with Port & Blackcurrant Jam",

    type: "vegetarian",

    image:
      "images/vegan-gravy-port-blackcurrant-jam.png",

    description:
      "Super tasty and flavoursome, this gravy is just as good as the real thing."
  },


  {
    name:
      "Squid, Chorizo & Roasted Tomato Bruschetta",

    type: "quick",

    image:
      "images/squid-chorizo-tomato-bruschetta.png",

    description:
      "A simple, flavour-packed starter or lunch dish."
  },


  {
    name:
      "Radish & Pink Peppercorn Salad",

    type: "vegetarian",

    image:
      "images/radish-pink-peppercorn-salad.png",

    description:
      "A simple but flavoursome salad, with a punch of pink peppercorn."
  },


  {
    name:
      "Seared Beef with Asparagus Stir-Fry",

    type: "quick",

    image:
      "images/seared-beef-asparagus-stir-fry.png",

    description:
      "A spring recipe designed to make a little luxury go a long way with no sense of scrimping."
  }

];


// ------------------------------------------------------
// FIND ELEMENTS ON RECIPES PAGE
// ------------------------------------------------------

const recipeGrid =
  document.querySelector("#recipeGrid");

const recipeSearch =
  document.querySelector("#recipeSearch");

const recipeFilter =
  document.querySelector("#recipeFilter");


// ------------------------------------------------------
// CREATE RECIPE CARDS
// ------------------------------------------------------

function renderRecipes() {

  // Stop this code running on other pages
  if (!recipeGrid) return;


  // Get current search text
  const searchText =
    recipeSearch
      ? recipeSearch.value
          .toLowerCase()
          .trim()
      : "";


  // Get current category
  const selectedType =
    recipeFilter
      ? recipeFilter.value
      : "all";


  // Filter recipes
  const visibleRecipes =
    RECIPES.filter(recipe => {

      const searchableText =
        (
          recipe.name +
          " " +
          recipe.description +
          " " +
          recipe.type
        ).toLowerCase();


      const matchesSearch =
        searchableText.includes(
          searchText
        );


      const matchesType =
        selectedType === "all" ||
        recipe.type === selectedType;


      return (
        matchesSearch &&
        matchesType
      );

    });


  // If nothing matches
  if (visibleRecipes.length === 0) {

    recipeGrid.innerHTML = `
      <p class="sub">
        No recipes found.
      </p>
    `;

    return;
  }


  // Create recipe cards
  recipeGrid.innerHTML =
    visibleRecipes
      .map(recipe => {

        const label =
          recipe.type
            .charAt(0)
            .toUpperCase() +
          recipe.type.slice(1);


        return `
          <article
            class="recipe"
            data-type="${recipe.type}"
          >

            <div class="recipe-visual">

              <img
                src="${recipe.image}"
                alt="${recipe.name}"
              >

            </div>


            <div class="recipe-content">

              <span class="tag green">
                ${label}
              </span>


              <h3>
                ${recipe.name}
              </h3>


              <p>
                ${recipe.description}
              </p>


              <button
                class="fav"
                type="button"
              >
                Save ♡
              </button>

            </div>

          </article>
        `;

      })
      .join("");


  // Make save buttons interactive
  document
    .querySelectorAll(".fav")
    .forEach(button => {

      button.addEventListener(
        "click",
        () => {

          button.classList.toggle(
            "saved"
          );


          if (
            button.classList.contains(
              "saved"
            )
          ) {

            button.textContent =
              "Saved ♥";

          }

          else {

            button.textContent =
              "Save ♡";

          }

        }
      );

    });

}


// ------------------------------------------------------
// SEARCH
// ------------------------------------------------------

if (recipeSearch) {

  recipeSearch.addEventListener(
    "input",
    renderRecipes
  );

}


// ------------------------------------------------------
// FILTER
// ------------------------------------------------------

if (recipeFilter) {

  recipeFilter.addEventListener(
    "change",
    renderRecipes
  );

}


// ------------------------------------------------------
// LOAD RECIPES WHEN PAGE OPENS
// ------------------------------------------------------

renderRecipes();

// Community feature 3: share a family/cultural recipe
const recipeShareForm=$('#recipeShareForm');
const communityRecipeList=$('#communityRecipeList');
const sharedRecipeKey='market-mate-community-recipes';

function getCommunityRecipes(){
  try{return JSON.parse(localStorage.getItem(sharedRecipeKey)||'[]')}catch{return []}
}

function renderCommunityRecipes(){
  if(!communityRecipeList)return;
  const recipes=getCommunityRecipes();
  if(!recipes.length){
    communityRecipeList.innerHTML=`<article class="community-post empty-post"><div class="community-avatar">🍲</div><div><b>Be the first to share</b><p>Your recipe will appear here during the demo.</p></div></article>`;
    return;
  }
  communityRecipeList.innerHTML=recipes.map(recipe=>`<article class="community-post"><div class="community-avatar">🍴</div><div><span class="tag green">${recipe.origin}</span><b class="community-recipe-name">${recipe.name}</b><p>${recipe.story}</p></div></article>`).join('');
}

renderCommunityRecipes();
recipeShareForm?.addEventListener('submit',e=>{
  e.preventDefault();
  const name=$('#sharedRecipeName').value.trim();
  const origin=$('#sharedRecipeOrigin').value.trim();
  const story=$('#sharedRecipeStory').value.trim();
  if(!name||!origin||!story)return;
  const recipes=getCommunityRecipes();
  recipes.unshift({name,origin,story});
  localStorage.setItem(sharedRecipeKey,JSON.stringify(recipes.slice(0,8)));
  e.currentTarget.reset();
  renderCommunityRecipes();
});

// EVENTS — edit this list when you find real events.
const eventExamples = [

  {
    id: 'cook',
    date: 'Every Thursday',
    title: 'Foodies + New Friends',
    place: 'Different Restaurants',
    text: 'Make new friends over dinner while supporting locally owned restaurants.',
    going: 12,
    ticketUrl: 'https://www.eventbrite.com/e/foodies-new-friends-cork-tickets-1037280001407?aff=ebdssbdestsearch&dsrp_sid=ebf98f4b-d8f6-43af-9089-076de0877507&dsrp_item_id=1976267320756'
  },

  {
    id: 'brunch',
    date: '12 Dec',
    title: 'Christmas Singalong Brunch',
    place: 'Sky Bar Cork - Clancys',
    text: 'Indulge in a delicious spread of brunch favourites while enjoying 90 minutes of bottomless prosecco.',
    going: 27,
    ticketUrl: 'https://www.eventbrite.ie/e/christmas-singalong-brunch-tickets-1994803840987'
  },

  {
    id: 'cake',
    date: '16 Dec',
    title: 'Sip & Frost Christmas Bento Cake Workshop',
    place: 'Aye - Anglesea Street',
    text: 'A guided holiday cake-decorating session accompanied by prosecco.',
    going: 18,
    ticketUrl: 'https://www.eventbrite.com/e/sip-frost-tickets-1985935060225'
  },

  {
    id: 'pasta',
    date: 'Every Tuesday',
    title: 'Fresh Pasta Making Workshop',
    place: 'Don Gregorio',
    text: 'A hands-on workshop learning how to make fresh Italian pasta.',
    going: 13,
    ticketUrl: 'https://www.instagram.com/p/DZNBGoPIxEn/?hl=en'
  },

  {
    id: 'dining',
    date: '30 Dec',
    title: 'Food Lovers Social Dining Meetup',
    place: 'Bocelli Italian Kitchen & Wine Bar - Maylor Street',
    text: 'Small-group evening of Italian food and wine.',
    going: 9,
    ticketUrl: 'https://allevents.in/cork/food-lovers-cork-good-vibes-great-food-new-friends/200031202775518'
  },

  {
    id: 'donut',
    date: 'Dec',
    title: 'Historic Cork Delicious Donut Adventure & Walking Food Tour',
    place: 'Cameron Bakery - Washington Street',
    text: 'Guided walking tastings, pairing local history with artisan donuts and pastries.',
    going: 24,
    ticketUrl: 'https://www.getyourguide.com/en-gb/cork-l1605/cork-delicious-doughnuts-sweet-treats-historic-walking-tour-t486468/?ranking_uuid=c4101c50-c69a-4531-ba63-9e479d3bbdad&referral_redirect=1&q=Cork'
  }

];
const eventsPage = $('#eventsPage');

if (eventsPage) {

  eventsPage.innerHTML = eventExamples
    .map(e => {

      const saved =
        localStorage.getItem('event-' + e.id) === 'yes';

      const count =
        e.going + (saved ? 1 : 0);

      return `
        <article class="event-card">

          <div class="event-date">
            ${e.date}
          </div>

          <div class="awn" style="--c:#E4572E"></div>

          <div class="event-body">

            <span class="tag yellow">
              Event
            </span>

            <h3>
              ${e.title}
            </h3>

            <p>
              <b>${e.place}</b>
            </p>

            <p>
              ${e.text}
            </p>

            <div class="event-actions">

              <button
                class="going-btn ${saved ? 'saved' : ''}"
                data-id="${e.id}"
                data-base="${e.going}"
                type="button"
              >
                ${saved ? 'You’re going ✓' : 'I’m going'}
              </button>

              <a
                class="ticket-btn"
                href="${e.ticketUrl}"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get tickets ↗
              </a>

              <span class="going-count">
                <b>${count}</b> members going
              </span>

            </div>

          </div>

        </article>
      `;

    })
    .join('');


  $$('.going-btn').forEach(btn => {

    btn.addEventListener('click', () => {

      const saved =
        btn.classList.toggle('saved');

      localStorage.setItem(
        'event-' + btn.dataset.id,
        saved ? 'yes' : 'no'
      );

      btn.textContent =
        saved
          ? 'You’re going ✓'
          : 'I’m going';

      const count =
        Number(btn.dataset.base) +
        (saved ? 1 : 0);

      const countElement =
        $('.going-count b', btn.parentElement);

      if (countElement) {
        countElement.textContent = count;
      }

    });

  });

}

// ======================================================
// COMMUNITY NOTICEBOARD
// ======================================================

const communityBoard = $('#communityBoard');
const noticeboardForm = $('#noticeboardForm');
const noticeboardStorageKey = 'market-mate-noticeboard';

const starterNotices = [
  {
    name: 'Emma',
    type: 'Event',
    text: 'There is a local Christmas food market this weekend — bring a friend!',
    x: 7, y: 8, rotate: -5, color: 'notice-pink'
  },
  {
    name: 'Conor',
    type: 'Producer',
    text: 'Try the local bread stall at Midleton. The sourdough is worth going early for.',
    x: 31, y: 12, rotate: 4, color: 'notice-blue'
  },
  {
    name: 'Sofia',
    type: 'Food tip',
    text: 'Roast carrots with honey, herbs and a little chilli — really easy seasonal side.',
    x: 58, y: 7, rotate: 2, color: 'notice-green'
  },
  {
    name: 'Laura',
    type: 'Community',
    text: 'I started going to the market with my neighbour and now it is our Saturday routine.',
    x: 77, y: 16, rotate: 6, color: 'notice-cream'
  },
  {
    name: 'Jamie',
    type: 'Market',
    text: 'Would love to see more small rural markets added around Cork and East Cork.',
    x: 12, y: 47, rotate: -3, color: 'notice-yellow'
  },
  {
    name: 'Marta',
    type: 'Food tip',
    text: 'Soup is the easiest way to use leftover seasonal vegetables before they go to waste.',
    x: 42, y: 48, rotate: 3, color: 'notice-purple'
  },
  {
    name: 'Adam',
    type: 'Producer',
    text: 'The cheese producers are always happy to explain where the food comes from — ask them!',
    x: 70, y: 54, rotate: -4, color: 'notice-pink'
  }
];

function getSavedNotices() {
  try {
    return JSON.parse(localStorage.getItem(noticeboardStorageKey) || '[]');
  } catch {
    return [];
  }
}

function escapeNoticeHTML(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function renderNoticeboard() {
  if (!communityBoard) return;

  const saved = getSavedNotices();
  const notices = [...starterNotices, ...saved];

  communityBoard.innerHTML = notices.map((notice, index) => `
    <article
      class="notice-sticky ${notice.color}"
      style="
        left:${notice.x}%;
        top:${notice.y}%;
        --rotate:${notice.rotate}deg;
      "
    >
      <span class="notice-type">${escapeNoticeHTML(notice.type)}</span>
      <p>${escapeNoticeHTML(notice.text)}</p>
      <span class="notice-author">— ${escapeNoticeHTML(notice.name)}</span>
    </article>
  `).join('');
}

function randomNoticePosition(existingCount) {
  const columns = [
    [5, 16],
    [24, 36],
    [43, 55],
    [62, 74],
    [78, 84]
  ];

  const column = columns[existingCount % columns.length];
  const x = column[0] + Math.random() * (column[1] - column[0]);

  const row = Math.floor(existingCount / columns.length) % 3;
  const rowRanges = [
    [8, 24],
    [38, 53],
    [66, 75]
  ];

  const range = rowRanges[row];

  return {
    x: Math.round(x),
    y: Math.round(range[0] + Math.random() * (range[1] - range[0]))
  };
}

renderNoticeboard();

noticeboardForm?.addEventListener('submit', event => {
  event.preventDefault();

  const name = $('#noticeName')?.value.trim();
  const type = $('#noticeType')?.value;
  const text = $('#noticeText')?.value.trim();

  if (!name || !type || !text) return;

  const saved = getSavedNotices();
  const position = randomNoticePosition(starterNotices.length + saved.length);

  const colors = [
    'notice-yellow',
    'notice-pink',
    'notice-blue',
    'notice-green',
    'notice-cream',
    'notice-purple'
  ];

  const newNotice = {
    name,
    type,
    text,
    x: position.x,
    y: position.y,
    rotate: Math.round(-6 + Math.random() * 12),
    color: colors[Math.floor(Math.random() * colors.length)]
  };

  saved.push(newNotice);

  localStorage.setItem(
    noticeboardStorageKey,
    JSON.stringify(saved.slice(-12))
  );

  noticeboardForm.reset();
  renderNoticeboard();

  communityBoard?.scrollIntoView({
    behavior: 'smooth',
    block: 'center'
  });
});
