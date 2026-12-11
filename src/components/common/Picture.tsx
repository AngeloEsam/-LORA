import type { ImageAsset } from "@/types";
import { cn } from "@/lib/cn";
import { srcSetFor } from "@/lib/srcset";

interface Props { image: ImageAsset; priority?: boolean; className?: string; sizes?: string }

// React 18 only accepts the lowercase DOM attribute and warns on `fetchPriority`.
const highPriority = { fetchpriority: "high" } as object;

/** Explicit dimensions (no layout shift); lazy unless flagged critical; srcset when a small variant exists. */
export function Picture({ image, priority = false, className, sizes }: Props) {
  return (
    <img
      src={image.src}
      srcSet={srcSetFor(image.src)}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={cn("h-full w-full object-cover", className)}
      {...(priority ? highPriority : {})}
    />
  );
}
