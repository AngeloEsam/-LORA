import { cn } from "@/lib/cn";

interface Props {
  text: string;
  className?: string;
  baseDelay?: number;
  step?: number;
  /** When false the words stay hidden; flip to true to play (used with useInView). */
  active?: boolean;
}

/** Line-mask word reveal. CSS-only (transform + opacity), staggered with animation-delay. */
export function RevealWords({ text, className, baseDelay = 0.1, step = 0.08, active = true }: Props) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span key={i} className={cn("inline-block overflow-hidden pb-[0.12em] align-bottom", className)}>
          <span
            className={cn("inline-block", active ? "animate-rise" : "opacity-0")}
            style={active ? { animationDelay: `${baseDelay + i * step}s` } : undefined}
          >
            {word}
            {"\u00A0"}
          </span>
        </span>
      ))}
    </>
  );
}
