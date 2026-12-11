import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface Props { id?: string; className?: string; children: ReactNode; "aria-label"?: string }

export function Section({ id, className, children, ...rest }: Props) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-20 sm:py-28", className)} {...rest}>
      {children}
    </section>
  );
}
