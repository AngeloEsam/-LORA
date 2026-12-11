import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { brand } from "@/config/brand.config";
import { cn } from "@/lib/cn";
import { hasWebGL } from "@/lib/webgl";
import { isLowPowerDevice } from "@/hooks/useLowPowerDevice";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { Picture } from "@/components/common/Picture";
import { ErrorBoundary } from "@/components/common/ErrorBoundary";

// The whole three/r3f/drei stack lives in its own chunk, fetched only when 3D is allowed.
const HeroCanvas = lazy(() => import("@/three/HeroCanvas"));

const canRun3D = () => !isLowPowerDevice() && hasWebGL();

interface Props { eventSource: RefObject<HTMLElement> }

export function HeroVisual({ eventSource }: Props) {
  const { image, model, labels } = brand.hero;
  const reduced = usePrefersReducedMotion();
  const [capable] = useState(canRun3D);
  const use3D = capable && !reduced;

  const [mount3D, setMount3D] = useState(false); // delayed until the browser is idle
  const [ready, setReady] = useState(false); // first 3D frames painted
  const [visible, setVisible] = useState(true); // hero on screen
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!use3D) return;
    const start = () => setMount3D(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = (window as Window).setTimeout(start, 400);
    return () => (window as Window).clearTimeout(id);
  }, [use3D]);

  // Stop rendering when the hero scrolls out of view.
  useEffect(() => {
    const el = frame.current;
    if (!el || !use3D) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, [use3D]);

  const onReady = useCallback(() => setReady(true), []);

  return (
    <div className="relative">
      <div
        ref={frame}
        role="img"
        aria-label={image.alt}
        className={cn(
          "relative overflow-hidden shadow-[0_30px_60px_-30px_rgb(var(--color-ink)/0.45)]",
          !use3D && !reduced && "animate-float",
        )}
        style={{ aspectRatio: `${image.width} / ${image.height}` }}
      >
        {/* Static poster: the LCP element, and the fallback for mobile / low power / reduced motion. */}
        <Picture
          image={{ ...image, alt: "" }}
          priority
          sizes="(min-width:1024px) 55vw, 100vw"
          className={cn("absolute inset-0 transition-opacity duration-500", ready ? "opacity-0" : "opacity-100")}
        />

        {use3D && mount3D && (
          <div aria-hidden className="absolute inset-0">
            {/* If the chunk fails to load or WebGL throws, the static poster simply stays. */}
            <ErrorBoundary>
              <Suspense fallback={null}>
                <HeroCanvas image={image} model={model} visible={visible} eventSource={eventSource} onReady={onReady} />
              </Suspense>
            </ErrorBoundary>
          </div>
        )}
      </div>

      {labels.map((l) => (
        <div
          key={l.text}
          aria-hidden
          className="pointer-events-none absolute hidden sm:block"
          style={{ left: `${l.x}%`, top: `${l.y}%` }}
        >
          <div
            className="animate-float flex items-center gap-2 bg-paper/85 px-3 py-2 text-[10px] font-medium uppercase tracking-luxe text-ink backdrop-blur-sm"
            style={{ animationDelay: `${l.delay}s`, animationDuration: "8s" }}
          >
            <span className="size-1.5 rounded-full bg-cocoa" />
            {l.text}
          </div>
        </div>
      ))}
    </div>
  );
}
