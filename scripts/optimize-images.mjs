// One-off asset pipeline: converts source screenshots/photos to WebP,
// and generates favicons + the social share (Open Graph) image.
// Run with `npm run images`; outputs are committed under public/img.
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = (...p) => path.join(root, "public", ...p);

const projects = {
  rh1: "rh1.png", rh2: "rh2.png", rh3: "rh3.png", rh4: "rh4.png",
  tidmuv1: "tidmuv1.png", tidmuv2: "tidmuv2.png", tidmuv3: "tidmuv3.png", tidmuv4: "tidmuv4.png", tidmuv5: "tidmuv5.png",
  afrotrips: "afrotrips.png", afrotrips1: "afrotrips1.png", afrotrips2: "afrotrips2.png", afrotrips3: "afrotrips3.png",
  devask: "devask.png", devask1: "DevAsk1.png", devask2: "DevAsk2.png",
  zurichat: "zurichat.jpeg", zurichat2: "zurichat2.jpeg", zurichat3: "zurichat3.jpeg",
  metabnb: "metabnb.png", metabnb2: "metabnb2.png", metabnb3: "metabnb3.png", metabnb4: "metabnb4.png",
  "e-commerce": "e-commerce.jpg", "e-commerce2": "e_Commerce2.png", "e-commerce3": "e_commerce3.png",
  "e-commerce4": "e_commerce4.png", "e-commerce5": "e_commerce5.png",
  "currency-convert": "currency_convert.jpg", "currency-convert2": "currency_convert2.png",
  analytics: "analytics.jpg", analytics2: "analytics2.png", analytics3: "analytics3.png", analytics4: "analytics4.png",
  nftlanding: "nftlanding.jpg", nft1: "nft1.png", nft2: "nft2.png",
  userfilter1: "userfilter1.png", userfilter2: "userfilter2.png",
};

const people = {
  daniel: "daniel_testimonial.jpg",
  femi: "femi_testimonials.jpg",
  samson: "testifier_1.jpg",
  martins: "omens.jpg",
};

await mkdir(pub("img", "projects"), { recursive: true });
await mkdir(pub("img", "people"), { recursive: true });

for (const [out, src] of Object.entries(projects)) {
  await sharp(pub("images", "project", src))
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 74 })
    .toFile(pub("img", "projects", `${out}.webp`));
}

for (const [out, src] of Object.entries(people)) {
  await sharp(pub("images", "User", "comment", src))
    .resize(160, 160, { fit: "cover" })
    .webp({ quality: 78 })
    .toFile(pub("img", "people", `${out}.webp`));
}

await sharp(pub("images", "thefrontrade.jpg"))
  .resize(700, 700, { fit: "cover" })
  .webp({ quality: 80 })
  .toFile(pub("img", "samuel-adeniyi.webp"));

// --- Newer client work (sources live in assets-src/, not deployed) ---------
const src = (...p) => path.join(root, "assets-src", ...p);
const work = {
  "tapnob-w-landing": "tapnob-w-landing.png", "tapnob-w-dashboard": "tapnob-w-dashboard.png",
  "cipmn-admin": "cipmn-admin.png", "cipmn-member": "cipmn-member.png", "cipmn-member-calendar": "cipmn-member-calendar.png",
  "mreif-properties": "mreif-properties.png", "mreif-application": "mreif-application.png",
  "mreif-dashboard": "mreif-dashboard.png", "mreif-inspection": "mreif-inspection.png",
  "barbershop-tickets": "barbershop-tickets.png", "barbershop-create": "barbershop-create.png",
};
for (const [out, file] of Object.entries(work)) {
  await sharp(src("projects", file))
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 76 })
    .toFile(pub("img", "projects", `${out}.webp`));
}
// CIPMN ATP: full-desktop screenshots — crop to the page and hide the Next.js dev badge.
for (const name of ["cipmn-atp-dashboard", "cipmn-atp-registration", "cipmn-atp-signin", "cipmn-atp-password"]) {
  const file = src("projects", `${name}.jpg`);
  const patch = await sharp(file).extract({ left: 22, top: 770, width: 70, height: 60 }).toBuffer();
  const cleaned = await sharp(file).composite([{ input: patch, left: 22, top: 846 }]).toBuffer();
  await sharp(cleaned)
    .extract({ left: 11, top: 89, width: 1578, height: 829 })
    .webp({ quality: 78 })
    .toFile(pub("img", "projects", `${name}.webp`));
}
const phones = ["tapnob-m-home-dark", "tapnob-m-home", "tapnob-m-kyc", "tapnob-m-settings"];
for (const name of phones) {
  await sharp(src("projects", `${name}.jpeg`)).webp({ quality: 80 }).toFile(pub("img", "projects", `${name}.webp`));
}

// Phone showcase: three app screens in device frames on a brand gradient.
const frame = async (file, h) => {
  const w = Math.round(h * 0.4611);
  const r = Math.round(w * 0.13), b = Math.round(w * 0.035);
  const screen = await sharp(src("projects", file))
    .resize(w - b * 2, h - b * 2, { fit: "cover", position: "top" })
    .composite([{ input: Buffer.from(`<svg width="${w - b * 2}" height="${h - b * 2}"><rect width="100%" height="100%" rx="${r - b}"/></svg>`), blend: "dest-in" }])
    .png().toBuffer();
  return sharp(Buffer.from(`<svg width="${w}" height="${h}"><rect width="100%" height="100%" rx="${r}" fill="#0d0f14"/></svg>`))
    .composite([{ input: screen, left: b, top: b }]).png().toBuffer();
};
const bg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a1673"/><stop offset="1" stop-color="#5b2fd1"/></linearGradient>
    <radialGradient id="r" cx=".5" cy=".1" r=".8"><stop offset="0" stop-color="#ff8a3d" stop-opacity=".45"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient>
    <filter id="s"><feGaussianBlur stdDeviation="30"/></filter>
  </defs>
  <rect width="1600" height="1000" fill="url(#g)"/>
  <rect width="1600" height="1000" fill="url(#r)"/>
  <circle cx="800" cy="520" r="380" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="2"/>
  <circle cx="800" cy="520" r="470" fill="none" stroke="#fff" stroke-opacity=".07" stroke-width="2" stroke-dasharray="6 14"/>
  <ellipse cx="800" cy="960" rx="560" ry="40" fill="#000" opacity=".35" filter="url(#s)"/>
</svg>`;
const [side1, center, side2] = await Promise.all([frame("tapnob-m-home.jpeg", 760), frame("tapnob-m-home-dark.jpeg", 880), frame("tapnob-m-kyc.jpeg", 760)]);
await sharp(Buffer.from(bg))
  .composite([
    { input: side1, left: 800 - 203 - 330, top: 170 },
    { input: side2, left: 800 + 203 - 20, top: 170 },
    { input: center, left: 800 - 203, top: 80 },
  ])
  .webp({ quality: 82 })
  .toFile(pub("img", "projects", "tapnob-mobile-showcase.webp"));

// --- Favicons -------------------------------------------------------------
const mark = (size, radius) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#FF7A45"/><stop offset="1" stop-color="#E8461E"/></linearGradient></defs>
  <rect width="64" height="64" rx="${radius}" fill="#0C0C0E"/>
  <path d="M18 23 L9 32 L18 41" fill="none" stroke="url(#g)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M46 23 L55 32 L46 41" fill="none" stroke="url(#g)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M37 17 L27 47" fill="none" stroke="#F3F0EA" stroke-width="5" stroke-linecap="round"/>
</svg>`;
await writeFile(pub("favicon.svg"), mark(64, 14).trim());
for (const s of [192, 512]) {
  await sharp(Buffer.from(mark(s, 14))).png().toFile(pub(`logo${s}.png`));
}
await sharp(Buffer.from(mark(180, 0))).png().toFile(pub("apple-touch-icon.png"));

// --- Open Graph image (1200x630) ------------------------------------------
const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <radialGradient id="a" cx="0.82" cy="0.2" r="0.7"><stop offset="0" stop-color="#FF6B3D" stop-opacity=".55"/><stop offset="1" stop-color="#FF6B3D" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx="0.1" cy="1" r="0.6"><stop offset="0" stop-color="#B9A6FF" stop-opacity=".35"/><stop offset="1" stop-color="#B9A6FF" stop-opacity="0"/></radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#fff" stroke-opacity=".05"/></pattern>
  </defs>
  <rect width="1200" height="630" fill="#0C0C0E"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect width="1200" height="630" fill="url(#a)"/>
  <rect width="1200" height="630" fill="url(#b)"/>
  <circle cx="930" cy="315" r="215" fill="none" stroke="#fff" stroke-opacity=".12" stroke-dasharray="4 10"/>
  <circle cx="930" cy="315" r="250" fill="none" stroke="#FF6B3D" stroke-opacity=".35"/>
  <text x="80" y="150" font-family="Menlo, monospace" font-size="24" fill="#FF6B3D" letter-spacing="4">THEFRONTRADE · PORTFOLIO</text>
  <text x="80" y="290" font-family="Helvetica Neue, Arial, sans-serif" font-weight="800" font-size="92" fill="#F3F0EA" letter-spacing="-3">Samuel</text>
  <text x="80" y="385" font-family="Helvetica Neue, Arial, sans-serif" font-weight="800" font-size="92" fill="#F3F0EA" letter-spacing="-3">Adeniyi</text>
  <text x="80" y="460" font-family="Georgia, serif" font-style="italic" font-size="34" fill="#B9A6FF">Frontend &amp; React Native Developer</text>
  <text x="80" y="540" font-family="Helvetica Neue, Arial, sans-serif" font-size="26" fill="#A09D97">Web &amp; mobile apps · React · React Native</text>
</svg>`;
const portrait = await sharp(pub("images", "thefrontrade.jpg"))
  .resize(400, 400, { fit: "cover" })
  .composite([{ input: Buffer.from('<svg width="400" height="400"><circle cx="200" cy="200" r="200"/></svg>'), blend: "dest-in" }])
  .png()
  .toBuffer();
await sharp(Buffer.from(og))
  .composite([{ input: portrait, left: 730, top: 115 }])
  .png({ compressionLevel: 9 })
  .toFile(pub("og-image.png"));

console.log("Images optimised.");
