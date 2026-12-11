import type { BrandConfig } from "@/types";
import { products } from "@/data/products";

/**
 * Single source of truth for a client's brand.
 * To rebrand: edit this file, src/data/products.ts, and swap images in /public/images.
 * Prices, handle, URL and phone number are PLACEHOLDERS.
 */
export const brand: BrandConfig = {
  name: "ÉLORA",
  tagline: "BAGS · STYLE · ELEGANCE",
  slug: "elora-bags",
  currency: { code: "EGP", locale: "en-EG" },
  colors: {
    cream: "#F5F0E9",
    champagne: "#D6BFA7",
    cocoa: "#6D5142",
    ink: "#30251F",
    paper: "#FCFAF7",
  },
  hero: {
    headline: "Carry Your Style. Define Your Moment.",
    subheadline: "Timeless silhouettes. Modern elegance. Made for every moment.",
    primaryCta: "Explore Collection",
    secondaryCta: "Discover Our Story",
    image: { src: "/images/hero/hero-bag.webp", alt: "ÉLORA ivory top-handle handbag", width: 1600, height: 1137 },
    model: null,
    labels: [
      { text: "Full-grain leather", x: 2, y: 20, delay: 0 },
      { text: "Gold-tone hardware", x: 70, y: 60, delay: 1.4 },
      { text: "Handcrafted finish", x: 6, y: 78, delay: 2.6 },
    ],
  },
  story: {
    eyebrow: "Our Story",
    headline: "Elegance in Every Detail.",
    body: "ÉLORA began with a simple belief: a great bag should feel effortless. Every piece is chosen for its quiet confidence — considered leather, precise hardware and silhouettes that outlast the season.",
    cta: "Discover More",
    image: { src: "/images/lifestyle/story.webp", alt: "Model holding a beige croc-embossed top-handle bag", width: 1354, height: 1800 },
    accentImage: { src: "/images/lifestyle/material.webp", alt: "Close-up of tan leather with a gold turn-lock and contrast stitching", width: 800, height: 800 },
  },
  collection: { eyebrow: "The Collection", headline: "Pieces made to be carried." },
  signature: {
    eyebrow: "Signature Experience",
    image: { src: "/images/banners/signature.webp", alt: "A beige handbag displayed in a bright boutique", width: 1600, height: 800 },
    headline: "The Signature Piece",
    body: "Our most considered design. Structured, balanced and finished by hand, from the first cut to the final stitch.",
    highlights: ["Full-grain leather", "Gold-tone hardware", "Soft suede lining"],
  },
  style: {
    eyebrow: "Style Inspiration",
    headline: "Styled for real life.",
    images: [
      { src: "/images/lifestyle/campaign.webp", alt: "Woman in a beige blazer carrying a tan bag beside stone columns", width: 1600, height: 896, caption: "City mornings" },
      { src: "/images/hero/hero-alt.webp", alt: "Dark brown mini bag on a beige shelf", width: 1080, height: 1080, caption: "Quiet details" },
      { src: "/images/banners/collection.webp", alt: "A group of ÉLORA-style bags in browns, blacks and cream", width: 1408, height: 768, caption: "Every shade, one language" },
    ],
  },
  gallery: [
    { src: "/images/gallery/insta-01.webp", alt: "Woman walking in a long skirt carrying a black structured bag", width: 1024, height: 1024 },
    { src: "/images/gallery/insta-02.webp", alt: "Woman in a white coat holding a tan bag", width: 780, height: 500 },
    { src: "/images/gallery/insta-03.webp", alt: "Black quilted bag with sunglasses on a café table", width: 1248, height: 832 },
    { src: "/images/gallery/insta-04.webp", alt: "Editorial collage of models carrying handbags", width: 1600, height: 900 },
  ],
  footerStatement: "Timeless handbags for women who move with intention.",
  social: {
    instagramUrl: "https://instagram.com/your_brand_here", // PLACEHOLDER
    instagramHandle: "@your_brand_here", // PLACEHOLDER
    whatsappNumber: "201000000000", // PLACEHOLDER: country code, no "+"
    orderMessage: "Hello {brand}! I'd like to order the {name} ({price}). Is it available?",
  },
  nav: [
    { label: "Home", href: "#home" },
    { label: "Collection", href: "#collection" },
    { label: "Our Story", href: "#story" },
    { label: "Contact", href: "#contact" },
  ],
  products,
};
