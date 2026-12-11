import { Instagram } from "lucide-react";
import { brand } from "@/config/brand.config";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { Picture } from "@/components/common/Picture";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function InstagramGallery() {
  const { instagramUrl, instagramHandle } = brand.social;
  return (
    <Section id="instagram" className="bg-paper" aria-label="Instagram gallery">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow={instagramHandle} title="Follow the story." />
          <ButtonLink href={instagramUrl} target="_blank" rel="noopener noreferrer">
            Follow Us
          </ButtonLink>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-4">
          {brand.gallery.map((img, i) => (
            <li key={img.src}>
              <Reveal delay={i * 0.08}>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View on Instagram: ${img.alt}`}
                  className="group relative block aspect-square overflow-hidden"
                >
                  <Picture
                    image={img}
                    sizes="(min-width:1024px) 25vw, 50vw"
                    className="transition-transform duration-[900ms] ease-luxe group-hover:scale-[1.06]"
                  />
                  <span
                    aria-hidden
                    className="absolute inset-0 flex items-center justify-center bg-ink/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <Instagram className="text-paper" size={26} strokeWidth={1.5} />
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
