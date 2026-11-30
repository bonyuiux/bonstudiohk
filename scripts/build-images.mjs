// Makes every photo size the site asks for, ahead of time, so the site can be plain files on Cloudflare.
// public/images/<name>.jpg  →  public/img/<width>/<name>.webp  (widths in src/lib/image-loader.ts)
// Skips files that are already up to date, so repeat builds are quick.
import sharp from "sharp";
import { readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";

const WIDTHS = [96, 256, 640, 1080, 1600, 2400];
const SRC = "public/images";
const OUT = "public/img";

const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f));
let made = 0;
await Promise.all(
  WIDTHS.map((w) => mkdir(path.join(OUT, String(w)), { recursive: true })),
);
for (const f of files) {
  const src = path.join(SRC, f);
  const srcTime = (await stat(src)).mtimeMs;
  const name = f.replace(/\.[^.]+$/, "");
  await Promise.all(
    WIDTHS.map(async (w) => {
      const out = path.join(OUT, String(w), `${name}.webp`);
      try {
        if ((await stat(out)).mtimeMs >= srcTime) return;
      } catch {}
      await sharp(src).resize({ width: w, withoutEnlargement: true }).webp({ quality: w <= 256 ? 70 : 80 }).toFile(out);
      made++;
    }),
  );
}
console.log(`photos: ${files.length} originals, ${made} sizes made`);
