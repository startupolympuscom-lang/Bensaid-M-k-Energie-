import Image from "next/image";
import mekouStanding from "@/assets/mekou/mekou-standing.png";
import { AskMekouButton } from "@/components/mekou/AskMekouButton";
import { buttonClasses } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { askMekouSection as s, mekou, mekouAlt, mekouSuggestions } from "@/content/mekou";

/** Introduces Mekou and opens Mekou AI (optionally with a ready-made question). */
export function AskMekou() {
  const titleId = `${s.id}-title`;
  return (
    <section id={s.id} aria-labelledby={titleId} className="section-pt">
      <div className="container-page">
        <Reveal className="relative isolate grid overflow-hidden rounded-banner bg-gray-light bg-[radial-gradient(55%_65%_at_20%_95%,rgb(255_149_0/0.30),transparent_72%)] lg:grid-cols-12 lg:gap-x-10">
          <div className="order-2 flex items-end justify-center pt-6 lg:order-1 lg:col-span-5 lg:pt-12">
            <Image
              src={mekouStanding}
              alt={mekouAlt.standing}
              sizes="(min-width: 1024px) 260px, 200px"
              className="h-80 w-auto sm:h-96 lg:h-[29rem]"
            />
          </div>
          <div className="order-1 self-center px-7 pt-10 sm:px-12 sm:pt-14 lg:order-2 lg:col-span-7 lg:py-16 lg:pr-16 lg:pl-0">
            <SectionEyebrow tone="onSurface">{s.eyebrow}</SectionEyebrow>
            <h2 id={titleId} className="type-h2 mt-6 max-w-[15ch]">
              {s.title}
            </h2>
            <p className="type-lead mt-5 max-w-[32rem]">{s.description}</p>
            <ul className="mt-7 flex flex-wrap gap-2.5" aria-label="Questions fréquentes">
              {mekouSuggestions.map((q) => (
                <li key={q}>
                  <AskMekouButton
                    question={q}
                    className="rounded-full border border-charcoal/15 bg-white px-4 py-2.5 text-left text-[0.9375rem] leading-snug text-ink transition-colors hover:border-charcoal/40"
                  >
                    {q}
                  </AskMekouButton>
                </li>
              ))}
            </ul>
            <AskMekouButton className={`${buttonClasses("primary", "md")} mt-8`}>
              {mekou.askLabel}
            </AskMekouButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
