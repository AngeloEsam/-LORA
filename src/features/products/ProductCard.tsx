import { memo } from "react";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/format";
import { srcSetFor } from "@/lib/srcset";

interface Props { product: Product; onSelect: (product: Product) => void }

export const ProductCard = memo(function ProductCard({ product, onSelect }: Props) {
  const { name, category, price, image, badge } = product;
  return (
    <article className="group">
      <button
        type="button"
        onClick={() => onSelect(product)}
        aria-label={`Quick view: ${name}`}
        aria-haspopup="dialog"
        className="relative block aspect-[4/5] w-full overflow-hidden bg-paper text-left"
      >
        <img
          src={image}
          srcSet={srcSetFor(image)}
          sizes="(min-width:1024px) 33vw, 50vw"
          alt=""
          width={800}
          height={1000}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-luxe group-hover:scale-[1.06]"
        />
        {badge && (
          <span className="absolute left-3 top-3 bg-ink px-3 py-1.5 text-[9px] font-medium uppercase tracking-luxe text-paper">
            {badge}
          </span>
        )}
        {/* Slides up on hover/focus; always visible on touch devices where hover doesn't exist. */}
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 flex min-h-12 translate-y-full items-center justify-center bg-paper/90 text-[11px] font-medium uppercase tracking-luxe text-ink backdrop-blur-sm transition-transform duration-500 ease-luxe group-hover:translate-y-0 group-focus-within:translate-y-0 [@media(hover:none)]:translate-y-0"
        >
          Quick View
        </span>
      </button>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl leading-tight sm:text-2xl">{name}</h3>
          <p className="mt-1 text-[11px] uppercase tracking-luxe text-cocoa">{category}</p>
        </div>
        <p className="whitespace-nowrap pt-1 text-sm text-ink/80">{formatPrice(price)}</p>
      </div>
    </article>
  );
});
