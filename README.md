# Market Mate – updated prototype

Open the folder in VS Code and launch `index.html` with Live Server.

## Pages
- `index.html` – homepage
- `markets.html` – Ireland market map and market list
- `market.html?id=cork` – reusable individual market page
- `producers.html` – producer directory
- `seasonal.html` – seasonal food
- `recipes.html` – recipes
- `events.html` – events with “I’m going” and attendee count

## Easy edits
The market detail content is in `script.js` under `marketData`. Replace the placeholder vendor names, produce and market details with your researched information.

The Events page examples are in `script.js` under `eventExamples`. Replace them with real events.

The photo boxes on individual market pages allow you to select local photos from your computer for a live preview during the prototype demo.

The Ireland map is loaded from Wikimedia Commons when online.

## Easy editing
The main content is now at the very top of `script.js`.

- `MARKETS` = market names, locations, times, vendors, produce, photos and map pin positions.
- `LOCAL_SHOPS` = speciality food shops.
- `eventExamples` near the bottom = events and starting attendance counts.

### Adding permanent photos
Put image files inside the `images` folder, then add the path to the market's `photos` list, for example:

```js
photos: [
  { src: 'images/my-photo.jpg', alt: 'Market photo' }
]
```

The click-to-upload photo boxes are only temporary browser previews and do not save after refresh.


## Community features added
- Market “I’m going” + meetup area on individual market pages.
- Community stories on individual market pages.
- Share a family/cultural recipe on the Recipes page.
- Producer story toggles on the Producers page.
- Community recommendation counts on producers and market vendors.

These prototype interactions use browser localStorage, so they work without a backend/database.


## Seasonal page redesign
The Seasonal Food page now uses the produce photos in `/images`, with four interactive seasons.
Each produce card includes a cooking-use suggestion and links to Markets and Recipes.
A community-focused section connects seasonal eating with local growers, shared food knowledge and local shopping.


## Community Noticeboard
A new `community.html` page lets users share events, producer recommendations, market suggestions, food tips and community stories.
Submitted notes are saved in browser `localStorage` and appear as randomly positioned, coloured and rotated sticky notes on a corkboard-style noticeboard.
Starter notes are included so the page looks active during a prototype demo.


## Mobile app (PWA)
Market Mate is now an installable web app. New files: `manifest.webmanifest`, `sw.js` (offline cache), `pwa.js` (bottom tab bar + install prompt) and `icons/`.
- Test locally with VS Code Live Server (localhost counts as secure), or host free on GitHub Pages / Netlify (HTTPS).
- iPhone: open in Safari, Share, Add to Home Screen. Android: Chrome menu, Install app.
- After editing any file, change `CACHE='market-mate-v1'` in `sw.js` to `v2`, `v3`... so installed copies refresh.
- Images were resized and renamed (lowercase, hyphens); `script.js` paths were updated to match.

## Phone preview
Open `app.html` (Live Server) on a computer to see Market Mate inside a phone frame, with iPhone, Android and small-phone sizes. On a real phone it opens the normal app instead.
