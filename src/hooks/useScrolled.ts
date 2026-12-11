import { useEffect, useRef, useState } from "react";

/**
 * True once the page has scrolled past a sentinel at the top of the document.
 * Uses IntersectionObserver instead of a scroll listener (no per-frame work).
 */
export function useScrolled<T extends Element>() {
  const sentinelRef = useRef<T>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { sentinelRef, scrolled };
}
