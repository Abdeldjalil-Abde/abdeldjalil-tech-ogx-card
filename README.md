# Abdeldjalil Tech OGX: digital business card

React + Vite + Tailwind + Framer Motion. One page, one config file.

## Edit your details
Everything lives in `src/config/site.js`: name, brand, email, WhatsApp number, Facebook, Instagram, portfolio, slogan, page title.
**Replace the two TODO values (email, Instagram) before publishing.**

## Run locally
    npm install
    npm run dev

## Deploy on Vercel
1. Push this folder to GitHub and import it in Vercel (Vite is detected automatically), or run `npx vercel` in the folder.
2. After the first deploy, put the final address in `siteUrl` in `src/config/site.js` (needed for the share preview image), then redeploy.
3. Open the deployed page, scan the QR code on it, and that is the QR you print.

## How the one-tap links work
- **iPhone:** official https links open the installed app (universal links), otherwise the website.
- **Android:** `intent:` links open the app by package name, with the https page as automatic fallback.
- **WhatsApp:** `wa.me` opens WhatsApp or WhatsApp Web by itself on every device.
- **Desktop:** opens the web page in a new tab; email uses `mailto:`.

## Test on real phones (deep links can't be fully checked in a desktop browser)
Open the deployed site on an Android phone and an iPhone, with and without each app installed, and tap every button. Test once from the QR scan and once from inside Instagram/Facebook's in-app browser, which sometimes block app handoff. If the Facebook button doesn't open the app on Android, add your numeric Page ID as `facebookPageId`.
