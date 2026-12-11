import { useEffect, useRef } from "react";
import { MessageCircle, X } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/format";
import { srcSetFor } from "@/lib/srcset";
import { productOrderMessage, whatsappUrl } from "@/lib/whatsapp";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { ButtonLink } from "@/components/ui/Button";

interface Props { product: Product | null; onClose: () => void }

/**
 * Native <dialog>: focus trap, Esc, top layer and focus restore come from the browser.
 * The last product is kept so content doesn't vanish while the dialog closes.
 */
export function ProductModal({ product, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const last = useRef<Product | null>(product);
  if (product) last.current = product;
  const p = last.current;

  useLockBodyScroll(product !== null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (product && !d.open) d.showModal();
    if (!product && d.open) d.close();
  }, [product]);

  if (!p) return null;

  return (
    <dialog
      ref={dialog}
      aria-labelledby="product-modal-title"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto max-h-[92vh] w-[min(960px,94vw)] overflow-y-auto bg-paper p-0 text-ink open:animate-modal backdrop:animate-fadein backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
    >
      <div className="relative grid md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-2 top-2 z-10 inline-flex size-11 items-center justify-center bg-paper/80 text-ink backdrop-blur-sm transition-colors hover:text-cocoa"
        >
          <X size={20} strokeWidth={1.5} />
        </button>

        <div className="aspect-[4/5] bg-cream md:aspect-auto md:min-h-[520px]">
          <img src={p.image} srcSet={srcSetFor(p.image)} sizes="(min-width:768px) 480px, 94vw" alt={p.name} width={800} height={1000} decoding="async" className="h-full w-full object-cover" />
        </div>

        <div className="flex flex-col justify-center p-7 sm:p-10">
          {p.badge && <p className="eyebrow">{p.badge}</p>}
          <h2 id="product-modal-title" className="mt-3 text-4xl sm:text-5xl">{p.name}</h2>
          <p className="mt-2 text-[11px] uppercase tracking-luxe text-cocoa">{p.category}</p>
          <p className="mt-6 font-serif text-3xl">{formatPrice(p.price)}</p>
          <p className="mt-6 leading-relaxed text-ink/70">{p.description}</p>

          <ButtonLink
            href={whatsappUrl(productOrderMessage(p))}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 gap-3"
          >
            <MessageCircle size={18} strokeWidth={1.5} /> Order on WhatsApp
          </ButtonLink>
        </div>
      </div>
    </dialog>
  );
}
