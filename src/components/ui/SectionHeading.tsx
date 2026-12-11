import { cn } from "@/lib/cn";
import { useInView } from "@/hooks/useInView";
import { RevealWords } from "./RevealWords";

interface Props { eyebrow: string; title: string; className?: string; light?: boolean }

export function SectionHeading({ eyebrow, title, className, light = false }: Props) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={className}>
      <p className={cn("eyebrow", light && "text-champagne")}>{eyebrow}</p>
      <h2 className="mt-4 text-[clamp(2.25rem,5vw,4.25rem)]">
        <RevealWords text={title} active={inView} />
      </h2>
    </div>
  );
}
