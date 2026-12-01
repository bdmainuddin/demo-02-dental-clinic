#!/usr/bin/env node
/** Site #02 image set — dental clinic photography from Unsplash, WebP-encoded locally. */
import sharp from "sharp";
import { writeFile, mkdir, stat, readdir } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public/images");
await mkdir(out, { recursive: true });
const KEY = process.env.UNSPLASH_ACCESS_KEY;
if (!KEY) { console.error("UNSPLASH_ACCESS_KEY required"); process.exit(1); }

async function search(q, n = 10, orientation = "landscape") {
  const r = await fetch(`https://api.unsplash.com/search/photos?query=${encodeURIComponent(q)}&per_page=${n}&orientation=${orientation}`, {
    headers: { Authorization: `Client-ID ${KEY}` },
  });
  if (!r.ok) throw new Error(`unsplash ${r.status}`);
  const j = await r.json();
  return (j.results ?? []).map((x) => x.urls.regular);
}

const clinicShots = await search("modern dental clinic interior", 8, "landscape");
const dentistShots = await search("dentist portrait professional doctor", 8, "portrait");
console.log("clinic:", clinicShots.length, "people:", dentistShots.length);

const targets = [
  { file: "clinic-1.webp", url: clinicShots[0], w: 1280, q: 78, limit: 100 * 1024 },
  { file: "clinic-2.webp", url: clinicShots[1], w: 640, q: 75, limit: 45 * 1024 },
  { file: "hero.webp", url: clinicShots[2], w: 1280, q: 78, limit: 100 * 1024 },
  { file: "og.webp", url: clinicShots[0], w: 1200, h: 630, q: 78, limit: 200 * 1024 },
];
for (let i = 1; i <= 4; i++) {
  targets.push({ file: `doctor-${i}.webp`, url: dentistShots[(i - 1) % dentistShots.length], w: 400, h: 400, q: 76, limit: 45 * 1024 });
}

for (const t of targets) {
  const res = await fetch(t.url);
  if (!res.ok) throw new Error(`download ${t.file} ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  let quality = t.q;
  let webp = await sharp(buf).resize({ width: t.w, ...(t.h ? { height: t.h, fit: "cover" } : {}) }).webp({ quality }).toBuffer();
  while (webp.length > t.limit && quality > 35) {
    quality -= 8;
    webp = await sharp(buf).resize({ width: t.w, ...(t.h ? { height: t.h, fit: "cover" } : {}) }).webp({ quality }).toBuffer();
  }
  if (webp.length > t.limit) {
    const w = Math.round(t.w * 0.8);
    webp = await sharp(buf).resize({ width: w, ...(t.h ? { height: Math.round(t.h * 0.8), fit: "cover" } : {}) }).webp({ quality }).toBuffer();
  }
  await writeFile(join(out, t.file), webp);
}

for (const f of await readdir(out)) {
  const s = await stat(join(out, f));
  const limit = f === "og.webp" ? 200 * 1024 : f === "hero.webp" || f === "clinic-1.webp" ? 100 * 1024 : 45 * 1024;
  if (s.size < 2048 || s.size > limit) throw new Error(`${f} ${s.size} outside budget`);
}
console.log("images: OK", (await readdir(out)).length, "files");
