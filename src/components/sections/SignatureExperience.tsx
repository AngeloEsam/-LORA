import { brand } from "@/config/brand.config";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { Picture } from "@/components/common/Picture";
import { Reveal } from "@/components/ui/Reveal";

export function SignatureExperience() {
  const { eyebrow, image, headline, body, highlights } = brand.signature;
  return (
    <Section id="signature" className="bg-ink text-paper" aria-label="Signature piece">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <div className="aspect-[4/3] overflow-hidden">
            <Picture image={image} sizes="(min-width:1024px) 58vw, 100vw" />
          </div>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-5">
          <p className="eyebrow text-champagne">{eyebrow}</p>
          <h2 className="mt-4 text-[clamp(2.5rem,5vw,4.5rem)]">{headline}</h2>
          <p className="mt-6 max-w-md leading-relaxed text-paper/70">{body}</p>

          <ol className="mt-10 divide-y divide-paper/15 border-y border-paper/15">
            {highlights.map((h, i) => (
              <li key={h} className="flex items-baseline gap-6 py-5">
                <span className="font-serif text-sm text-champagne">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-serif text-2xl">{h}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </Section>
  );
}
