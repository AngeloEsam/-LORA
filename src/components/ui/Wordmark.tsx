import { brand } from "@/config/brand.config";
import { cn } from "@/lib/cn";

interface Props { className?: string; showTagline?: boolean }

export function Wordmark({ className, showTagline = false }: Props) {
  return (
    <span className={cn("inline-flex flex-col leading-none", className)}>
      <span className="font-serif text-[1.65rem] font-medium tracking-[0.28em] sm:text-3xl">{brand.name}</span>
      {showTagline && <span className="mt-2 text-[9px] tracking-luxe text-cocoa">{brand.tagline}</span>}
    </span>
  );
}
