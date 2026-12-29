// Downloads the old site's images to assets/raw, then exports 2x WebP + AVIF to public/images
// and writes src/content/images.json. Files you place in assets/raw yourself are kept and used.
import { access, mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SITE = "https://www.geofoods.co.in/";
const RAW = "assets/raw";
const OUT = "public/images";
const files = ["logo4.png", "mangobot1.png", "mangobot2.png", "mangobot3.png", "appbot1.png", "passionbot.png",
  "Guava-PNG-Pic.png", "fruitsplash2.png", "pas_splash.png", "midslider.jpg", "contact.jpg"];
// These contain disease claims and must never be used.
const BANNED = /(applebenfit|mangobenefit)/i;

/** Runs fn over items a few at a time: quick, without hammering the old server. */
async function pool(items, size, fn) {
  const queue = [...items];
  await Promise.all(Array.from({ length: size }, async () => {
    while (queue.length) await fn(queue.shift());
  }));
}
async function get(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
}
async function download(url) {
  const name = decodeURIComponent(path.basename(new URL(url).pathname));
  if (BANNED.test(name)) return;
  const dest = path.join(RAW, name);
  if (await access(dest).then(() => true, () => false)) return console.log("have  ", name);
  try {
    const res = await get(url);
    if (!res.headers.get("content-type")?.startsWith("image/")) throw new Error("not an image");
    await writeFile(dest, Buffer.from(await res.arrayBuffer()));
    console.log("ok    ", name);
  } catch (e) {
    console.warn("FAILED", name, e.message);
  }
}

await mkdir(RAW, { recursive: true });
await mkdir(OUT, { recursive: true });
await pool(files, 4, (f) => download(`${SITE}mimages/slider/${f}`));

// Home slider backgrounds are set in the HTML and stylesheets.
try {
  const found = new Set();
  const collect = (text, base) => {
    for (const m of text.matchAll(/url\(\s*['"]?([^'")]+\.(?:jpe?g|png|webp))/gi)) found.add(new URL(m[1], base).href);
  };
  const html = await (await get(`${SITE}index.html`)).text();
  collect(html, SITE);
  const sheets = [...html.matchAll(/<link[^>]+href=["']([^"']+\.css[^"']*)/gi)]
    .map((m) => new URL(m[1], SITE)).filter((u) => u.host === new URL(SITE).host);
  await pool(sheets, 4, async (u) => {
    try { collect(await (await get(u)).text(), u); } catch (e) { console.warn("FAILED", u.href, e.message); }
  });
  await pool([...found].filter((u) => /slider/i.test(u) && !files.includes(path.basename(u))), 4, download);
} catch (e) {
  console.warn("FAILED index.html", e.message);
}

const manifest = {};
const raws = (await readdir(RAW)).filter((n) => /\.(png|jpe?g|webp)$/i.test(n) && !BANNED.test(n));
await pool(raws, 3, async (f) => {
  try {
    const src = path.join(RAW, f);
    const key = path.parse(f).name.toLowerCase();
    const { width } = await sharp(src).metadata();
    // Small originals are upscaled 2x; large photos are only capped.
    const target = width < 1200 ? width * 2 : Math.min(width, 2400);
    const img = sharp(src).resize({ width: target, kernel: "lanczos3" }).sharpen({ sigma: 0.8 });
    const [info] = await Promise.all([
      img.clone().webp({ quality: 84 }).toFile(path.join(OUT, `${key}.webp`)),
      img.clone().avif({ quality: 60 }).toFile(path.join(OUT, `${key}.avif`)),
    ]);
    manifest[key] = { src: `/images/${key}.webp`, width: info.width, height: info.height };
  } catch (e) {
    console.warn("FAILED convert", f, e.message);
  }
});
await writeFile("src/content/images.json", JSON.stringify(manifest, null, 2) + "\n");
console.log(`${Object.keys(manifest).length} images ready`);
