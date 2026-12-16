# Andy Cardoza: portfolio

React + Vite, built as separate pages (home and four case studies), pre-rendered to static HTML and hosted on Vercel.

## Commands
| | |
|---|---|
| `npm install` | install dependencies (Node 20 or newer) |
| `npm run images` | make the smaller picture sizes, the manifest, favicon and share images (the build runs this for you) |
| `npm run dev` | local development server (run `npm run images` once first) |
| `npm run build` | production build into `dist/` (images, client bundle, server bundle, pre-rendering) |
| `npm run preview` | serve the built `dist/` locally |

## How it is organised
- `*.html` at the root: one entry per page (title, description and share tags live here). `404.html` is the not-found page.
- `src/pages`: one component per page. `src/sections`: the home page's sections. `src/components`: shared pieces (`Nav`, `CaseTop`, `NextCase`, `Img`).
- `src/styles/main.css`: the site's stylesheet (unchanged from the static version).
- `src/behaviours`: the interactions (copy email, lightbox, sticker physics, fridge dragging, etc.), one module each. They run once per page from `src/App.jsx`.
- `public/img`: **every picture, at the highest resolution available.** `scripts/make-images.mjs` adds smaller WebP sizes next to them; `src/components/Img.jsx` lists the original as the largest option in each `srcset`, so devices download only what they need.
- `public/media`: videos.
- `scripts/prerender.mjs`: writes each page's rendered HTML into `dist/` after the build.

## Deploying on Vercel
Import the GitHub repository; the settings come from `vercel.json` (build command `npm run build`, output `dist`). No environment variables are needed.
To add canonical links, `og:image` and a sitemap, set `SITE_URL` (for example `https://andycardoza.com`) in the Vercel project settings. On Vercel the production URL is also picked up automatically.

## The previous static version
A full copy of the original HTML/CSS/JS site is in `../backups/static-site-2026-12-15/` (outside this folder; not part of the repository).

## Notes
- Spotify: the live card in `src/behaviours/spotifyLive.js` loads only if `<meta name="spotify-client-id">` in `index.html` has a value. Otherwise the plain Spotify embed is used.
- The behaviours are the original scripts kept as they were (they work on the page's markup); React renders the markup.
