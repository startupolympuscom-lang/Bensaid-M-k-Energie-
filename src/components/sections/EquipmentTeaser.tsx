import Link from "next/link";
import { ButtonArrow, TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { biomassSystems, fromPrice, generatorTypes } from "@/config/catalog";
import { equipmentSection as s } from "@/content/home";
import { formatPrice } from "@/lib/price";

const cogeneration = biomassSystems.find((b) => b.id === "cogeneration")!;
const boiler = biomassSystems.find((b) => b.id === "chaudiere")!;
const generatorsFrom = fromPrice(generatorTypes.flatMap((t) => t.models));

const cards = [
  {
    href: "/produits#groupes-electrogenes",
    title: "Groupes électrogènes",
    lead: `${generatorTypes.length} types, de 2 à plus de 200 kVA`,
    tags: generatorTypes.map((t) => t.name),
    prices: [{ label: "À partir de", value: formatPrice(generatorsFrom) }],
    accent: "bg-orange",
  },
  {
    href: "/produits#biomasse",
    title: "Biomasse",
    lead: "Chaleur et électricité à partir de résidus agricoles et forestiers",
    tags: ["Chaudières biomasse", "Cogénération", "Grignons d’olive", "Granulés de bois"],
    prices: [
      { label: "Chaudières dès", value: formatPrice(fromPrice(boiler.models)) },
      { label: "Cogénération dès", value: formatPrice(fromPrice(cogeneration.models)) },
    ],
    accent: "bg-teal",
  },
];

/** Homepage teaser for the products page (generators + biomass, with entry prices). */
export function EquipmentTeaser() {
  const titleId = `${s.id}-title`;
  return (
    <section id={s.id} aria-labelledby={titleId} className="section-pt">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-x-10">
          <Reveal className="lg:col-span-6">
            <SectionEyebrow>{s.eyebrow}</SectionEyebrow>
            <h2 id={titleId} className="type-h2 mt-6 max-w-[15ch]">
              {s.title}
            </h2>
          </Reveal>
          <Reveal delay={90} className="lg:col-span-5 lg:col-start-8">
            <p className="type-lead max-w-[30rem]">{s.description}</p>
            <TextLink href={s.cta.href} className="mt-6">
              {s.cta.label}
            </TextLink>
          </Reveal>
        </div>

        <ul className="mt-11 grid gap-5 lg:mt-14 lg:grid-cols-2">
          {cards.map((card, index) => (
            <Reveal as="li" key={card.href} delay={index * 90} className="flex">
              <Link
                href={card.href}
                className="group/button flex w-full flex-col rounded-banner bg-gray-light p-7 transition-colors duration-200 hover:bg-line/70 sm:p-10"
              >
                <span
                  aria-hidden="true"
                  className={`block h-[3px] w-8 rounded-full ${card.accent}`}
                />
                <span className="mt-7 flex items-center justify-between gap-4">
                  <span className="font-heading text-[1.6rem] leading-tight font-semibold tracking-[-0.025em] text-ink sm:text-[1.85rem]">
                    {card.title}
                  </span>
                  <ButtonArrow className="h-6 w-6 shrink-0 text-ink" />
                </span>
                <span className="mt-2 text-[1.0625rem] leading-relaxed text-ink-muted">
                  {card.lead}
                </span>
                <span className="mt-6 flex flex-wrap gap-2">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white px-3.5 py-1.5 text-sm text-ink-soft"
                    >
                      {tag}
                    </span>
                  ))}
                </span>
                <span className="mt-auto flex flex-wrap gap-x-10 gap-y-4 pt-8">
                  {card.prices.map((price) => (
                    <span key={price.label} className="block">
                      <span className="block text-sm text-ink-muted">{price.label}</span>
                      <span className="mt-1 block font-heading text-xl font-semibold tracking-[-0.02em] text-ink">
                        {price.value}
                      </span>
                    </span>
                  ))}
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
