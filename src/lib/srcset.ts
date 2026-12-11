import { IMAGE_VARIANTS } from "./imageVariants";

/** "/x.webp" -> "/x-800.webp 800w, /x.webp 1600w" when a small variant exists, else undefined. */
export function srcSetFor(src: string): string | undefined {
  const full = IMAGE_VARIANTS[src];
  return full ? `${src.replace(/\.webp$/, "-800.webp")} 800w, ${src} ${full}w` : undefined;
}
