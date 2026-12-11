import type { Product } from "@/types";

export const products: Product[] = [
  { id: "paris", name: "Paris Top Handle", description: "A structured top-handle in soft ivory leather with a polished gold clasp.", price: 4200, image: "/images/products/bag-01.webp", category: "Top Handle", badge: "Best Seller" },
  { id: "noir", name: "Noir Hobo", description: "A sculpted shoulder silhouette in smooth black leather. Effortless day to evening.", price: 3600, image: "/images/products/bag-02.webp", category: "Everyday", badge: null },
  { id: "bordeaux", name: "Bordeaux Kelly", description: "Rich burgundy leather with a refined turn-lock closure.", price: 3900, image: "/images/products/bag-03.webp", category: "Top Handle", badge: "New Arrival" },
  { id: "sable", name: "Sable Mini", description: "A compact sand-toned bag with a detachable strap.", price: 3100, image: "/images/products/bag-04.webp", category: "Mini", badge: null },
  { id: "pearl", name: "Pearl Mini", description: "A softly structured mini in pale grey with delicate charm detail.", price: 4800, image: "/images/products/bag-05.webp", category: "Mini", badge: "New Arrival" },
  { id: "camel", name: "Camel Tote", description: "A relaxed everyday tote in warm tan, roomy without losing shape.", price: 3400, image: "/images/products/bag-06.webp", category: "Everyday", badge: null },
];
