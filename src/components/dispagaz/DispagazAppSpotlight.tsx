import Image from "next/image";
import mekouCouch from "@/assets/mekou/mekou-couch.png";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { dispagazAppSpotlight as s, mekouAlt } from "@/content/mekou";

/** Customer app: ordering gas from home (Mekou on his couch). */
export function DispagazAppSpotlight() {
  const titleId = `${s.id}-title`;
  return (
    <section id={s.id} aria-labelledby={titleId} className="section-pt">
      <div className="container-page">
        <Reveal className="relative isolate grid overflow-hidden rounded-banner bg-gray-light bg-[radial-gradient(55%_65%_at_85%_95%,rgb(255_149_0/0.30),transparent_72%)] lg:grid-cols-12 lg:gap-x-10">
          <div className="self-center px-7 pt-10 sm:px-12 sm:pt-14 lg:col-span-6 lg:py-16 lg:pr-0 lg:pl-16">
            <SectionEyebrow tone="accent">{s.eyebrow}</SectionEyebrow>
            <h2 id={titleId} className="type-h2 mt-6 max-w-[16ch] font-bold xl:text-[3rem]">
              {s.title}
            </h2>
            <p className="type-lead mt-6 max-w-[30rem]">{s.description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <ButtonLink href={s.cta.href} variant="accent" arrow>
                {s.cta.label}
              </ButtonLink>
              <p className="text-sm font-medium text-orange-text">{s.note}</p>
            </div>
          </div>
          <div className="flex items-end justify-end pt-8 lg:col-span-6 lg:pt-12">
            <Image
              src={mekouCouch}
              alt={mekouAlt.couch}
              sizes="(min-width: 1024px) 520px, 85vw"
              className="h-auto w-[86%] max-w-[34rem] lg:w-full"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
