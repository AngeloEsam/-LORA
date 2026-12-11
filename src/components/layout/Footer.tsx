import { Instagram, MessageCircle } from "lucide-react";
import { brand } from "@/config/brand.config";
import { whatsappUrl } from "@/lib/whatsapp";
import { Container } from "@/components/common/Container";
import { Wordmark } from "@/components/ui/Wordmark";
import { NavLinkItem } from "@/components/ui/NavLinkItem";

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 bg-ink text-paper">
      <Container className="py-16 sm:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark showTagline />
            <p className="mt-6 max-w-sm font-serif text-2xl leading-snug text-paper/80">{brand.footerStatement}</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <p className="eyebrow text-champagne">Explore</p>
            <ul className="mt-4 space-y-1">
              {brand.nav.map((l) => (
                <li key={l.href}>
                  <NavLinkItem href={l.href}>{l.label}</NavLinkItem>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="eyebrow text-champagne">Contact</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={brand.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-3 transition-colors hover:text-champagne"
                >
                  <Instagram size={18} strokeWidth={1.5} /> {brand.social.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-3 transition-colors hover:text-champagne"
                >
                  <MessageCircle size={18} strokeWidth={1.5} /> WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-16 border-t border-paper/15 pt-6 text-xs text-paper/50">
          © {new Date().getFullYear()} {brand.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
