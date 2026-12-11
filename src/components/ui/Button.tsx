import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost";
const base =
  "inline-flex min-h-12 items-center justify-center px-8 text-[11px] font-medium uppercase tracking-luxe " +
  "transition-[color,background-color,border-color,transform] duration-300 ease-luxe active:scale-[0.98]";
const variants: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:bg-cocoa",
  ghost: "border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-paper",
};

type ButtonProps = { variant?: Variant } & ButtonHTMLAttributes<HTMLButtonElement>;
type LinkProps = { variant?: Variant } & AnchorHTMLAttributes<HTMLAnchorElement>;

export function Button({ variant = "primary", className, type = "button", ...p }: ButtonProps) {
  return <button type={type} className={cn(base, variants[variant], className)} {...p} />;
}
export function ButtonLink({ variant = "primary", className, ...p }: LinkProps) {
  return <a className={cn(base, variants[variant], className)} {...p} />;
}
