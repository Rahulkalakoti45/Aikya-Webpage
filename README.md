# Sri Aikya Digital Printing Hub — website (React)

Built with React + Vite. Works on phones, tablets and laptops.

## Change text, services, phone or reviews
Edit **`src/data/site.js`** — every page reads from it.
Service images live in `public/images/`.

## Run it on your computer
```
npm install
npm run dev
```
Then open the address it prints (usually http://localhost:5173).

## Put it live on Netlify
Best: push this folder to GitHub, then in Netlify → your project → **Link repository**.
`netlify.toml` already tells Netlify to run `npm run build` and publish `dist`.

Quick alternative: run `npm run build` and drag the **`dist`** folder onto the
project's Deploys page (Netlify Drop). Don't drag the whole project folder.

## Contact form
Uses Netlify Forms. After the first deploy, open Netlify → **Forms** to see
messages, and turn on email notifications there. If you add a field to
`src/components/ContactForm.jsx`, add it to the hidden form in `index.html` too.

## Old links
`public/_redirects` sends old addresses like `/flex.html` to the new pages,
so links already shared or on Google keep working.

## SEO (Google)
- Every page is pre-rendered to real HTML at build time (`scripts/prerender.mjs`),
  so Google reads the full content straight away.
- Titles, descriptions, canonical links and Google structured data for each page
  are in **`src/data/seo.js`**; local text for each service is in `src/data/site.js`
  (`seoTitle`, `details`).
- `npm run build` also writes `sitemap.xml` and `robots.txt` into `dist/`.
- If you add a service, add it to `services` in `site.js` — it gets its own page,
  sitemap entry and Google data automatically.
