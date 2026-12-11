import { brand } from "@/config/brand.config";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types";

/** wa.me link; optional pre-filled message. */
export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${brand.social.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Fills {brand} {name} {price} in brand.social.orderMessage. */
export function productOrderMessage(product: Product) {
  return brand.social.orderMessage
    .replace(/\{brand\}/g, brand.name)
    .replace(/\{name\}/g, product.name)
    .replace(/\{price\}/g, formatPrice(product.price));
}
