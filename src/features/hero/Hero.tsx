import { useRef } from "react";
import { brand } from "@/config/brand.config";
import { Container } from "@/components/common/Container";
import { ButtonLink } from "@/components/ui/Button";
import { RevealWords } from "@/components/ui/RevealWords";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const { headline, subheadline, primaryCta, secondaryCta } = brand.hero;

  return (
    <section
      id="home"
      ref={section}
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28 sm:pt-32"
    >
      <Container className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow animate-fade" style={{ animationDelay: "0s" }}>{brand.tagline}</p>

          <h1 className="mt-6 text-[clamp(2.6rem,5.4vw,5rem)] leading-[1]">
            <RevealWords text={headline} baseDelay={0.15} />
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-ink/70 animate-fade" style={{ animationDelay: "0.9s" }}>
            {subheadline}
          </p>

          <div className="mt-10 flex flex-wrap gap-3 animate-fade" style={{ animationDelay: "1.1s" }}>
            <ButtonLink href="#collection">{primaryCta}</ButtonLink>
            <ButtonLink href="#story" variant="ghost">{secondaryCta}</ButtonLink>
          </div>
        </div>

        <div className="animate-fade lg:col-span-7" style={{ animationDelay: "0.3s" }}>
          <HeroVisual eventSource={section} />
        </div>
      </Container>

      <div aria-hidden className="absolute bottom-6 left-1/2 hidden h-12 w-px -translate-x-1/2 overflow-hidden bg-ink/15 md:block">
        <span className="block h-full w-full animate-cue bg-ink" />
      </div>
    </section>
  );
}
