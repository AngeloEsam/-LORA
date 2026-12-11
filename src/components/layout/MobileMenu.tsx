import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { Instagram } from "lucide-react";
import { brand } from "@/config/brand.config";
import { cn } from "@/lib/cn";

interface Props { open: boolean; onClose: () => void; toggleRef: RefObject<HTMLButtonElement> }

/**
 * Full-screen menu. Always mounted; hidden with visibility + opacity + transform,
 * so it is removed from the tab order when closed and animates on the GPU.
 */
export function MobileMenu({ open, onClose, toggleRef }: Props) {
  const firstLink = useRef<HTMLAnchorElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (open) {
      firstLink.current?.focus();
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
      window.addEventListener("keydown", onKey);
      wasOpen.current = true;
      return () => window.removeEventListener("keydown", onKey);
    }
    if (wasOpen.current) {
      toggleRef.current?.focus();
      wasOpen.current = false;
    }
  }, [open, onClose, toggleRef]);

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Main menu"
      aria-hidden={!open}
      className={cn(
        "fixed inset-0 z-40 flex flex-col bg-cream px-6 pb-10 pt-28 md:hidden",
        "transition-[opacity,visibility,transform] duration-500 ease-luxe",
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0",
      )}
    >
      <nav aria-label="Mobile">
        <ul className="space-y-2">
          {brand.nav.map((l, i) => (
            <li
              key={l.href}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
              className={cn(
                "transition-[opacity,transform] duration-500 ease-luxe",
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
              )}
            >
              <a
                ref={i === 0 ? firstLink : undefined}
                href={l.href}
                onClick={onClose}
                className="block py-2 font-serif text-5xl text-ink transition-colors hover:text-cocoa"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-auto flex items-center justify-between border-t border-ink/10 pt-6">
        <p className="text-[10px] tracking-luxe text-cocoa">{brand.tagline}</p>
        <a
          href={brand.social.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="inline-flex size-11 items-center justify-center"
        >
          <Instagram size={20} strokeWidth={1.5} />
        </a>
      </div>
    </div>
  );
}
