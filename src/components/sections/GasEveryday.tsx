import Image from "next/image";
import mekouCouch from "@/assets/mekou/mekou-couch.png";
import mekouLpg from "@/assets/mekou/mekou-lpg.png";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { gasEverydaySection as s, mekouAlt } from "@/content/mekou";

const cardTitle =
  "mt-4 max-w-[15ch] font-heading text-[1.6rem] leading-[1.15] font-semibold tracking-[-0.025em] text-ink sm:text-[1.85rem] lg:text-[2rem]";
const cardEyebrow =
  "font-heading text-[0.6875rem] font-semibold tracking-[0.22em] text-orange-text uppercase sm:text-xs";

/**
 * GPL (Mekou lifting a bottle) and ordering from home (Mekou on his couch),
 * side by side on large screens.
 */
export function GasEveryday() {
  const titleId = `${s.id}-title`;
  return (
    <section id={s.id} aria-labelledby={titleId} className="section-pt">
      <div className="container-page">
        <Reveal>
          <SectionEyebrow>{s.eyebrow}</SectionEyebrow>
          <h2 id={titleId} className="type-h2 mt-6 max-w-[17ch]">
            {s.title}
          </h2>
        </Reveal>

        <div className="mt-11 grid gap-5 lg:mt-14 lg:grid-cols-2">
          <Reveal
            as="article"
            className="relative isolate flex flex-col overflow-hidden rounded-banner bg-gray-light bg-[radial-gradient(60%_62%_at_85%_92%,rgb(255_149_0/0.30),transparent_72%)] sm:min-h-[30rem] lg:min-h-[33rem]"
          >
            <div className="relative z-10 px-7 pt-9 sm:max-w-[60%] sm:px-10 sm:pt-11 lg:px-12 lg:pt-12">
              <p className={cardEyebrow}>{s.gpl.eyebrow}</p>
              <h3 className={cardTitle}>{s.gpl.title}</h3>
              <p className="mt-4 max-w-[26ch] text-[1.0625rem] leading-relaxed text-ink-muted">
                {s.gpl.description}
              </p>
              <ButtonLink href={s.gpl.cta.href} size="sm" arrow className="mt-7">
                {s.gpl.cta.label}
              </ButtonLink>
            </div>
            <Image
              src={mekouLpg}
              alt={mekouAlt.lpg}
              sizes="(min-width: 640px) 240px, 170px"
              className="mt-6 mr-8 h-72 w-auto self-end sm:absolute sm:right-8 sm:bottom-0 sm:mt-0 sm:mr-0 sm:h-[25rem] lg:right-10 lg:h-[27rem]"
            />
          </Reveal>

          <Reveal
            as="article"
            delay={90}
            className="relative isolate flex flex-col overflow-hidden rounded-banner bg-gray-light bg-[radial-gradient(60%_62%_at_85%_95%,rgb(25_182_167/0.26),transparent_72%)] sm:min-h-[30rem] lg:min-h-[33rem]"
          >
            <div className="relative z-10 px-7 pt-9 sm:max-w-[62%] sm:px-10 sm:pt-11 lg:max-w-[60%] lg:px-12 lg:pt-12">
              <p className={cardEyebrow}>{s.home.eyebrow}</p>
              <h3 className={cardTitle}>{s.home.title}</h3>
              <p className="mt-4 max-w-[30ch] text-[1.0625rem] leading-relaxed text-ink-muted">
                {s.home.description}
              </p>
              <ButtonLink href={s.home.cta.href} size="sm" arrow className="mt-7">
                {s.home.cta.label}
              </ButtonLink>
              <p className="mt-3 text-sm text-ink-muted">{s.home.note}</p>
            </div>
            <Image
              src={mekouCouch}
              alt={mekouAlt.couch}
              sizes="(min-width: 1024px) 300px, (min-width: 640px) 320px, 75vw"
              className="mt-4 h-auto w-[78%] max-w-[22rem] self-end sm:absolute sm:right-0 sm:bottom-0 sm:mt-0 sm:w-[44%] lg:w-[48%]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
