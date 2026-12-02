# Sipology Sodas — Website

Website for **Sipology Sodas** (Sipology Coffeehouse), a mobile dirty soda, lemonade & coffee trailer in Reno, NV.
Built by [Nexora Digital](https://www.nexoradigital.live).

## Stack
Static HTML / CSS / vanilla JS. No build step. Deploys to Vercel as-is.

## Features
- Live **Open now / Closed** status (Reno time, 7:30 AM – 5:00 PM daily)
- **Order menu**: category tabs, search, + / – on every drink, order bag that texts the full order (name + pickup time) to the trailer
- **Mix Lab** drink builder (base, flavors, cream, extras, size) with animated cup, adds straight to the order bag
- **What's your sip?** 3-question quiz
- Seasonal drops (holiday + fall favorites board)
- Reels + photo gallery open in a full-screen story viewer (swipe / arrows / keys, auto-advance, thumbnails)
- Find-us map, directions, event/catering booking form (mailto → sales@sipologysodas.com)
- Instagram, TikTok, Facebook links; mobile quick-action dock; SEO + LocalBusiness schema

## Deploy
1. Push this folder to GitHub repo `sipology`.
2. Import the repo in Vercel → Framework preset **Other** → Deploy.

## Editing
- Menu items: `MENU` array in `script.js`
- Hours: `HOURS` in `script.js` (also update `index.html` text + schema)
- Mix Lab options: `BASES`, `FLAVORS`, `CREAMS`, `EXTRAS` in `script.js`
