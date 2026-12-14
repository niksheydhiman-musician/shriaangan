# SHRIAANGAN (श्री आँगन)

Bilingual (English / हिंदी) devotional storefront. Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` and visit http://localhost:8000.

## Deploy on GitHub Pages
1. Create a new empty repository on GitHub (e.g. `shriaangan`).
2. In this folder: `git init && git add . && git commit -m "SHRIAANGAN storefront" && git branch -M main`
3. `git remote add origin https://github.com/YOUR-USERNAME/shriaangan.git && git push -u origin main`
4. On GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save.**
5. After a minute the site is live at `https://YOUR-USERNAME.github.io/shriaangan/`.
6. Replace `YOUR-USERNAME` in `robots.txt` and `sitemap.xml`.

## Where to edit
- `js/data.js`: products, categories, deities, festivals, config (WhatsApp, Instagram, Facebook, shipping fee).
- `js/i18n.js`: every English and Hindi text. Add new keys to both languages.
- `window.HERO_ORBIT` in `js/data.js`: add or remove hero items and adjust their angle, scale, speed, tilt, glow and optional link. Use matching speeds to retain even spacing; add labels in both languages in `js/i18n.js`. Set `hideMobile` for items hidden below 640px.
- `assets/img/`: product images. Replace the sample SVGs with your photos (keep the file names or change `img` in `data.js`). Use JPG/WebP, about 1000×1000, under 150 KB.
- `css/style.css`: colours are CSS variables at the top.

## Not active yet (needs a backend)
- **Orders and payments**: checkout validates the form only. Nothing is sent, stored or charged. Connect Razorpay/Cashfree/PayU plus an order backend (e.g. Supabase or a small server) to go live.
- **Newsletter**: set `CONFIG.newsletterUrl` in `data.js` to an endpoint that accepts `POST {email}`.
- **Accounts and coupons**: need a backend.
- **Policy pages**: shipping, returns, privacy and terms are template text. Write the real ones before launch.
- **Product structured data and per-language URLs (`/en/`, `/hi/`)**: the site uses hash routes, so search engines see mostly the homepage. For strong SEO later, move to a static-site generator such as Astro or Eleventy.

Cart, wishlist and language are kept in the browser's localStorage. No payment or personal data is stored.
