import type { AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** Text link with an underline that grows from the left (transform only). */
interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> { active?: boolean }

export function NavLinkItem({ className, children, active = false, ...p }: Props) {
  return (
    <a
      className={cn(
        "group relative inline-block py-2 text-[11px] font-medium uppercase tracking-luxe",
        className,
      )}
      aria-current={active ? "true" : undefined}
      {...p}
    >
      {children}
      <span
        aria-hidden
        className={cn(
          "absolute inset-x-0 bottom-0.5 h-px origin-left bg-current transition-transform duration-500 ease-luxe group-hover:scale-x-100 group-focus-visible:scale-x-100",
          active ? "scale-x-100" : "scale-x-0",
        )}
      />
    </a>
  );
}
