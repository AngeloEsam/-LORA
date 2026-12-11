import { brand } from "@/config/brand.config";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

// Asymmetric 12-col layout; one entry per image in brand.style.images.
const layout = [
  { wrap: "md:col-span-7", ratio: "aspect-[16/10]" },
  { wrap: "md:col-span-5 md:mt-24", ratio: "aspect-square" },
  { wrap: "md:col-span-12", ratio: "aspect-[21/9]" },
];

export function StyleInspiration() {
  const { eyebrow, headline, images } = brand.style;
  return (
    <Section id="style" aria-label="Style inspiration">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={headline} />
        <div className="mt-14 grid gap-4 md:grid-cols-12 md:gap-6">
          {images.map((img, i) => {
            const l = layout[i % layout.length];
            return (
              <Reveal key={img.src} delay={(i % 2) * 0.1} className={l.wrap}>
                <figure>
                  <ParallaxImage image={img} className={l.ratio} amount={26} sizes="(min-width:768px) 60vw, 100vw" />
                  <figcaption className="mt-3 text-[11px] uppercase tracking-luxe text-cocoa">{img.caption}</figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
