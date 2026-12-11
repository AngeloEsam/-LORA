import { useCallback, useRef, useState } from "react";
import { Instagram, Menu, X } from "lucide-react";
import { brand } from "@/config/brand.config";
import { cn } from "@/lib/cn";
import { useScrolled } from "@/hooks/useScrolled";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { useActiveSection } from "@/hooks/useActiveSection";
import { Wordmark } from "@/components/ui/Wordmark";
import { NavLinkItem } from "@/components/ui/NavLinkItem";
import { IconButton, IconLink } from "@/components/ui/IconButton";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const { sentinelRef, scrolled } = useScrolled<HTMLDivElement>();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useLockBodyScroll(open);
  const active = useActiveSection(brand.nav.map((l) => l.href.slice(1)));

  const solid = scrolled || open;

  return (
    <>
      {/* Scroll sentinel: when it leaves the viewport the navbar becomes solid. */}
      <div ref={sentinelRef} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-8" />

      <a
        href="#main"
        className="sr-only z-[60] bg-ink px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ease-luxe",
          solid ? "bg-paper/90 shadow-[0_1px_0_rgb(var(--color-ink)/0.08)] backdrop-blur-md" : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 transition-[height] duration-500 ease-luxe sm:px-8 md:h-20 lg:px-12">
          <a href="#home" aria-label={`${brand.name} home`} className="text-ink">
            <Wordmark />
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-10">
              {brand.nav.map((l) => (
                <li key={l.href}>
                  <NavLinkItem href={l.href} active={active === l.href.slice(1)}>{l.label}</NavLinkItem>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <IconLink
              label="Instagram"
              href={brand.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex"
            >
              <Instagram size={19} strokeWidth={1.5} />
            </IconLink>

            <IconButton
              ref={toggleRef}
              label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="relative z-50 md:hidden"
            >
              {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
            </IconButton>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={close} toggleRef={toggleRef} />
    </>
  );
}
