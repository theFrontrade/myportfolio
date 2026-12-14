# theFrontrade — Samuel Adeniyi's portfolio

React 18 + Vite, prerendered to static HTML at build time for SEO.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server on http://localhost:3000 |
| `npm run build` | Client build → SSR build → prerender into `build/` (+ `sitemap.xml`, `robots.txt`) |
| `npm run preview` | Serve the production build locally |
| `npm run images` | Re-generate WebP images, favicons and the OG share image from the source files |

## Editing content

All copy, projects, testimonials and links are in [`src/data.js`](src/data.js).
To add a project: put screenshots in `public/images/project/`, add them to `scripts/optimize-images.mjs`, run `npm run images`, then add an entry to `projects` in `src/data.js`.

## SEO

- Full page HTML is prerendered (`scripts/prerender.mjs`), so crawlers see content without running JS.
- JSON-LD (`Person`, `WebSite`, `ProfilePage`, project `ItemList`), Open Graph + Twitter cards, canonical URL, sitemap with images.
- The site URL comes from `SITE_URL`, falling back to Netlify's `URL` or Vercel's production URL. Set `SITE_URL=https://your-domain` in your host's environment if you use a custom domain.

## Deploy (Netlify)

Build command `npm run build`, publish directory `build`. `public/_headers` sets long-term caching for hashed assets.
