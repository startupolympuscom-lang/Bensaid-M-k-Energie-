import Image from "next/image";
import mekouSolar from "@/assets/mekou/mekou-solar-offer.png";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { mekouAlt, solarSection as s } from "@/content/mekou";

/** Solar offer: Mekou in front of the solar kit, full width. */
export function SolarOffer() {
  const titleId = `${s.id}-title`;
  return (
    <section id={s.id} aria-labelledby={titleId} className="section-pt">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-x-10">
          <Reveal className="lg:col-span-6">
            <SectionEyebrow>{s.eyebrow}</SectionEyebrow>
            <h2 id={titleId} className="type-h2 mt-6 max-w-[16ch]">
              {s.title}
            </h2>
          </Reveal>
          <Reveal delay={90} className="lg:col-span-5 lg:col-start-8">
            <p className="type-lead max-w-[30rem]">{s.description}</p>
            <ButtonLink href={s.cta.href} variant="secondary" size="sm" arrow className="mt-6">
              {s.cta.label}
            </ButtonLink>
          </Reveal>
        </div>

        <Reveal className="mx-[calc(var(--gutter)*-1)] mt-8 sm:mx-0 sm:mt-10 lg:mt-12">
          <Image
            src={mekouSolar}
            alt={mekouAlt.solar}
            quality={85}
            sizes="(min-width: 1440px) 1240px, 100vw"
            className="h-auto w-full"
          />
        </Reveal>
      </div>
    </section>
  );
}
