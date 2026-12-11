import { brand } from "@/config/brand.config";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { Picture } from "@/components/common/Picture";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function BrandStory() {
  const { eyebrow, headline, body, cta, image, accentImage } = brand.story;
  return (
    <Section id="story" aria-label="Our story">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="relative lg:col-span-6">
          <ParallaxImage image={image} className="aspect-[3/4]" amount={36} sizes="(min-width:1024px) 50vw, 100vw" />
          <div className="absolute -bottom-8 right-4 hidden w-2/5 border-8 border-cream sm:block lg:-right-16">
            <div className="aspect-square overflow-hidden">
              <Picture image={accentImage} sizes="20vw" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-5 lg:col-start-8">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-4 text-[clamp(2.5rem,5.5vw,4.75rem)]">{headline}</h2>
          <p className="mt-8 max-w-md leading-relaxed text-ink/70">{body}</p>
          <ButtonLink href="#signature" variant="ghost" className="mt-10">{cta}</ButtonLink>
        </Reveal>
      </Container>
    </Section>
  );
}
