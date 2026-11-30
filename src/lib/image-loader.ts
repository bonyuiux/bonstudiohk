// next/image loader for the static site on Cloudflare: photos are resized ahead of time by
// scripts/build-images.mjs, so this only picks the right ready-made file.
// Keep WIDTHS in sync with that script and with images.deviceSizes / imageSizes in next.config.ts.
const WIDTHS = [96, 256, 640, 1080, 1600, 2400];

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const m = src.match(/^\/images\/(.+)\.(jpe?g|png)$/i);
  if (!m) return `${src}?w=${width}`; // logos and the video poster are served as they are
  const w = WIDTHS.find((x) => x >= width) ?? WIDTHS[WIDTHS.length - 1];
  return `/img/${w}/${m[1]}.webp`;
}
