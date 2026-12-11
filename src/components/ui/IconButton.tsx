import { forwardRef } from "react";
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

const cls =
  "inline-flex size-11 items-center justify-center text-ink transition-colors duration-300 ease-luxe hover:text-cocoa";

interface BtnProps extends ButtonHTMLAttributes<HTMLButtonElement> { label: string; children: ReactNode }

export const IconButton = forwardRef<HTMLButtonElement, BtnProps>(function IconButton(
  { label, className, children, type = "button", ...p },
  ref,
) {
  return (
    <button ref={ref} type={type} aria-label={label} className={cn(cls, className)} {...p}>
      {children}
    </button>
  );
});

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> { label: string; children: ReactNode }

export function IconLink({ label, className, children, ...p }: LinkProps) {
  return (
    <a aria-label={label} className={cn(cls, className)} {...p}>
      {children}
    </a>
  );
}
