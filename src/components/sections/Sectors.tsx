import Image from "next/image";
import mekouPlug from "@/assets/mekou/mekou-plug.png";
import { EditorialSplit } from "@/components/sections/EditorialSplit";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { mekouAlt } from "@/content/mekou";

type SectorsProps = {
  id?: string;
  eyebrow: string;
  title: string;
  sectors: string[];
};

/**
 * Sectors shown simply as text, separated by thin vertical rules, next to
 * Mekou holding a plug (energy for every need).
 * The leading rule of each wrapped line is clipped by the wrapper, so the
 * separators always sit *between* items whatever the screen width.
 */
export function Sectors({ id = "secteurs", eyebrow, title, sectors }: SectorsProps) {
  const titleId = `${id}-title`;

  return (
    <EditorialSplit
      id={id}
      labelledBy={titleId}
      imagePosition="right"
      visual={
        <div className="relative isolate flex aspect-[4/3] items-end justify-center overflow-hidden rounded-media bg-gray-light bg-[radial-gradient(45%_55%_at_50%_60%,rgb(255_149_0/0.30),transparent_72%)] sm:aspect-[16/9] lg:aspect-[16/10]">
          <Image
            src={mekouPlug}
            alt={mekouAlt.plug}
            sizes="(min-width: 1024px) 380px, 60vw"
            className="h-[88%] w-auto"
          />
        </div>
      }
    >
      <SectionEyebrow>{eyebrow}</SectionEyebrow>
      <h2 id={titleId} className="type-h2 mt-6 max-w-[15ch]">
        {title}
      </h2>
      <div className="mt-8 overflow-hidden lg:mt-10">
        <ul className="-ml-[calc(1rem+1px)] flex flex-wrap gap-y-3.5 text-[1.0625rem] text-ink-soft xl:text-[1.125rem]">
          {sectors.map((sector) => (
            <li key={sector} className="mr-4 border-l border-charcoal/20 pl-4 leading-[1.15]">
              {sector}
            </li>
          ))}
        </ul>
      </div>
    </EditorialSplit>
  );
}
