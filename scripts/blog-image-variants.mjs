/**
 * Writes smaller copies of every blog image (public/blog/**) next to the original: `name-768w.webp` and so on.
 * Cards and post heroes list them in `srcset` (see `imageSrcset` in src/lib/blog.ts) so the browser never shrinks
 * a 1920 px original into a 350 px card, which looks jagged. Runs before `dev` and `build`; skips copies that exist.
 */
import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

/** Keep in step with VARIANT_WIDTHS in src/lib/blog.ts. */
const WIDTHS = [480, 768, 1200];
const root = path.resolve(import.meta.dirname, '../public/blog');
const isVariant = (file) => /-\d+w\.webp$/.test(file);

const files = (await readdir(root, { recursive: true })).filter((f) => /\.(webp|png|jpe?g)$/i.test(f) && !isVariant(f));
let made = 0;
for (const file of files) {
  const src = path.join(root, file);
  const { mtimeMs } = await stat(src);
  const { width = 0 } = await sharp(src).metadata();
  for (const w of WIDTHS.filter((w) => w < width)) {
    const out = src.replace(/\.[a-z]+$/i, `-${w}w.webp`);
    // Up to date unless the original was replaced after the copy was made.
    if (await stat(out).then((s) => s.mtimeMs >= mtimeMs, () => false)) continue;
    await sharp(src).resize(w).webp({ quality: 82 }).toFile(out);
    made++;
  }
}
if (made) console.log(`blog-image-variants: wrote ${made} resized blog image(s)`);
