// Post-build step: renders the React app to static HTML, injects
// structured data and absolute URLs, and writes sitemap.xml + robots.txt.
import { readFile, writeFile, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { profile, socials, projects, stack } from "../src/data.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = (...p) => path.join(root, "build", ...p);

// Netlify sets URL, Vercel sets VERCEL_PROJECT_PRODUCTION_URL. SITE_URL wins.
const siteUrl = (
  process.env.SITE_URL ||
  process.env.URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "https://samueladeniyi.netlify.app"
).replace(/\/$/, "");

if (!siteUrl) {
  console.warn("[prerender] No SITE_URL set — canonical/OG URLs will be root-relative. Set SITE_URL=https://your-domain for best SEO.");
}

const { render } = await import(pathToFileURL(path.join(root, "build-ssr", "entry-server.js")).href);
const appHtml = render();

const abs = (p) => (/^https?:/.test(p) ? p : `${siteUrl}${p}`);

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: profile.name,
      alternateName: profile.handle,
      jobTitle: profile.role,
      description: profile.tagline,
      url: `${siteUrl}/`,
      image: abs(profile.photo),
      email: `mailto:${profile.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Kaduna", addressCountry: "NG" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Federal University of Technology, Minna" },
      knowsAbout: stack,
      sameAs: socials.map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: `${profile.name} — ${profile.role}`,
      author: { "@id": `${siteUrl}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: `${siteUrl}/`,
      mainEntity: { "@id": `${siteUrl}/#person` },
      isPartOf: { "@id": `${siteUrl}/#website` },
    },
    {
      "@type": "ItemList",
      name: "Selected projects",
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: p.name,
          description: p.desc,
          image: abs(p.images?.[0] ?? "/og-image.png"),
          ...(p.link ? { url: p.link.trim() } : {}),
          creator: { "@id": `${siteUrl}/#person` },
          keywords: p.stack.join(", "),
        },
      })),
    },
  ],
};

let html = await readFile(out("index.html"), "utf8");
html = html
  .replace("<!--app-html-->", appHtml)
  .replace("<!--jsonld-->", `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`)
  .replaceAll("__SITE_URL__", siteUrl);
await writeFile(out("index.html"), html);

const today = new Date().toISOString().slice(0, 10);
await writeFile(
  out("sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
    <image:image><image:loc>${abs(profile.photo)}</image:loc></image:image>
${projects.filter((p) => p.images).map((p) => `    <image:image><image:loc>${abs(p.images[0])}</image:loc></image:image>`).join("\n")}
  </url>
</urlset>
`
);
await writeFile(
  out("robots.txt"),
  `User-agent: *\nAllow: /\n${siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ""}`
);

await rm(path.join(root, "build-ssr"), { recursive: true, force: true });
console.log(`[prerender] Done${siteUrl ? ` for ${siteUrl}` : ""}.`);
