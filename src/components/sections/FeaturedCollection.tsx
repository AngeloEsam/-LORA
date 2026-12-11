import { lazy, Suspense, useCallback, useMemo, useState } from "react";
import { brand } from "@/config/brand.config";
import { cn } from "@/lib/cn";
import type { Product } from "@/types";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProductCard } from "@/features/products/ProductCard";

// Loaded on first open; most visitors never need it.
const ProductModal = lazy(() =>
  import("@/features/products/ProductModal").then((m) => ({ default: m.ProductModal })),
);

const ALL = "All";

export function FeaturedCollection() {
  const { eyebrow, headline } = brand.collection;
  const [category, setCategory] = useState(ALL);
  const [selected, setSelected] = useState<Product | null>(null);

  const categories = useMemo(() => [ALL, ...Array.from(new Set(brand.products.map((p) => p.category)))], []);
  const items = useMemo(
    () => (category === ALL ? brand.products : brand.products.filter((p) => p.category === category)),
    [category],
  );
  const [modalMounted, setModalMounted] = useState(false);
  const close = useCallback(() => setSelected(null), []);
  const select = useCallback((p: Product) => {
    setModalMounted(true);
    setSelected(p);
  }, []);

  return (
    <Section id="collection" className="bg-paper" aria-label="Featured collection">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={headline} />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={c === category}
                onClick={() => setCategory(c)}
                className={cn(
                  "min-h-11 border px-5 text-[11px] font-medium uppercase tracking-luxe transition-colors duration-300 ease-luxe",
                  c === category ? "border-ink bg-ink text-paper" : "border-ink/25 text-ink hover:border-ink",
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="text-[11px] uppercase tracking-luxe text-cocoa">
            {items.length} {items.length === 1 ? "piece" : "pieces"}
          </p>
        </div>

        {/* key remounts the grid so the reveal stagger replays on each filter change */}
        <ul key={category} className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
          {items.map((p, i) => (
            <li key={p.id}>
              <Reveal delay={(i % 3) * 0.08}>
                <ProductCard product={p} onSelect={select} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>

      {modalMounted && (
        <Suspense fallback={null}>
          <ProductModal product={selected} onClose={close} />
        </Suspense>
      )}
    </Section>
  );
}
