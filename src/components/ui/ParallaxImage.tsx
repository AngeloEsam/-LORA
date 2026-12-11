import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import type { ImageAsset } from "@/types";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { Picture } from "@/components/common/Picture";

interface Props { image: ImageAsset; className?: string; amount?: number; sizes?: string }

/**
 * Subtle scroll parallax. Motion writes the transform straight to the element
 * (no React re-renders); the image is scaled up so the shift never reveals gaps.
 */
export function ParallaxImage({ image, className, amount = 32, sizes }: Props) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-amount, amount]);

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <motion.div style={reduced ? undefined : { y, scale: 1.15 }} className="h-full w-full will-change-transform">
        <Picture image={image} sizes={sizes} />
      </motion.div>
    </div>
  );
}
