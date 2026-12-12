import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { partners } from "@/config/partners";
import { partnersSection as s } from "@/content/home";
import { cn } from "@/lib/cn";

/** Partner logos, shown as they are (original colours), in equal tiles. */
export function Partners() {
  if (!partners.length) return null;
  const titleId = `${s.id}-title`;
  return (
    <section id={s.id} aria-labelledby={titleId} className="section-pt">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-x-10">
        <Reveal className="lg:col-span-5">
          <SectionEyebrow>{s.eyebrow}</SectionEyebrow>
          <h2 id={titleId} className="type-h2 mt-6 max-w-[14ch]">
            {s.title}
          </h2>
          <p className="type-lead mt-6 max-w-[28rem]">{s.description}</p>
        </Reveal>

        <ul
          className={cn(
            "grid grid-cols-2 gap-4 lg:col-span-7 lg:gap-5",
            partners.length > 2 && "sm:grid-cols-3",
          )}
        >
          {partners.map((partner, index) => {
            const tile = (
              <div
                className={cn(
                  "relative aspect-[12/5] overflow-hidden rounded-card",
                  partner.fill === "contain" && "border border-line bg-white",
                )}
              >
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  fill
                  sizes="(min-width: 1024px) 340px, 45vw"
                  className={
                    partner.fill === "cover" ? "object-cover" : "object-contain p-2 sm:p-3"
                  }
                />
              </div>
            );
            return (
              <Reveal as="li" key={partner.name} delay={index * 70}>
                {partner.url ? (
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-card transition-opacity hover:opacity-85"
                  >
                    {tile}
                  </a>
                ) : (
                  tile
                )}
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
