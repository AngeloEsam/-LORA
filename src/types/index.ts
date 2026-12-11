export type ProductBadge = "New Arrival" | "Best Seller" | null;

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  badge: ProductBadge;
}

export interface NavLink { label: string; href: string }

export interface ImageAsset { src: string; alt: string; width: number; height: number }

export interface HeroLabel { text: string; /** percent from left */ x: number; /** percent from top */ y: number; delay: number }

export interface BrandConfig {
  name: string;
  tagline: string;
  slug: string;
  currency: { code: string; locale: string };
  colors: { cream: string; champagne: string; cocoa: string; ink: string; paper: string };
  hero: {
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    image: ImageAsset;
    /** Optional GLB path. When null the hero uses the image fallback. */
    model: string | null;
    labels: HeroLabel[];
  };
  story: { eyebrow: string; headline: string; body: string; cta: string; image: ImageAsset; accentImage: ImageAsset };
  collection: { eyebrow: string; headline: string };
  style: { eyebrow: string; headline: string; images: Array<ImageAsset & { caption: string }> };
  footerStatement: string;
  signature: { eyebrow: string; image: ImageAsset; headline: string; body: string; highlights: string[] };
  gallery: ImageAsset[];
  social: { instagramUrl: string; instagramHandle: string; whatsappNumber: string; /** Placeholders: {brand} {name} {price} */ orderMessage: string };
  nav: NavLink[];
  products: Product[];
}
