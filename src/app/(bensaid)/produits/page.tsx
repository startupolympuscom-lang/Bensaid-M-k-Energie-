import type { Metadata } from "next";
import Image from "next/image";
import mekouPlug from "@/assets/mekou/mekou-plug.png";
import { BiomassFlow } from "@/components/products/BiomassFlow";
import { AskMekouButton } from "@/components/mekou/AskMekouButton";
import { ProductCard } from "@/components/products/ProductCard";
import { CTASection } from "@/components/sections/CTASection";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import {
  biomassBenefits,
  biomassFuels,
  biomassSystems,
  generatorServices,
  generatorTypes,
  priceNote,
} from "@/config/catalog";
import { mekouAlt } from "@/content/mekou";
import { productsPage as p } from "@/content/products";
import { pageMetadata } from "@/lib/metadata";
import { formatPrice } from "@/lib/price";

export const metadata: Metadata = pageMetadata({
  title: p.metaTitle,
  description: p.metaDescription,
  path: "/produits",
});

export default function ProductsPage() {
  return (
    <>
      {/* Intro */}
      <section aria-labelledby="produits-title" className="pt-12 sm:pt-16 lg:pt-24">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-7">
            <SectionEyebrow>{p.eyebrow}</SectionEyebrow>
            <h1 id="produits-title" className="type-h1 mt-7 max-w-[14ch]">
              {p.title}
            </h1>
          </div>
          <div className="lg:col-span-5 lg:pt-14">
            <p className="type-lead text-ink-soft">{p.intro}</p>
            <nav aria-label="Sur cette page" className="mt-8">
              <ul className="flex flex-wrap gap-2.5">
                {p.nav.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-flex h-11 items-center rounded-full border border-charcoal/15 px-5 font-heading text-[0.9375rem] font-medium text-ink transition-colors hover:border-charcoal/40"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>

      {/* Generators */}
      <section
        id={p.generators.id}
        aria-labelledby={`${p.generators.id}-title`}
        className="section-pt scroll-mt-24"
      >
        <div className="container-page">
          <Reveal className="relative isolate grid overflow-hidden rounded-banner bg-gray-light bg-[radial-gradient(45%_60%_at_85%_80%,rgb(255_149_0/0.28),transparent_72%)] lg:grid-cols-12 lg:gap-x-10">
            <div className="self-center px-7 pt-10 sm:px-12 sm:pt-14 lg:col-span-7 lg:py-16 lg:pl-16">
              <SectionEyebrow tone="onSurface">{p.generators.eyebrow}</SectionEyebrow>
              <h2 id={`${p.generators.id}-title`} className="type-h2 mt-6 max-w-[15ch]">
                {p.generators.title}
              </h2>
              <p className="type-lead mt-6 max-w-[34rem]">{p.generators.description}</p>
            </div>
            <div className="flex items-end justify-center pt-6 lg:col-span-5 lg:pt-10">
              <Image
                src={mekouPlug}
                alt={mekouAlt.plug}
                sizes="(min-width: 1024px) 280px, 200px"
                className="h-72 w-auto sm:h-80 lg:h-[24rem]"
              />
            </div>
          </Reveal>

          <div className="mt-6 grid gap-5 lg:mt-8 lg:grid-cols-2">
            {generatorTypes.map((type, index) => (
              <Reveal key={type.id} delay={(index % 2) * 70} className="flex">
                <ProductCard
                  id={type.id}
                  name={type.name}
                  description={type.description}
                  specs={[
                    { label: "Carburant", value: type.fuel },
                    { label: "Puissance", value: type.powerRange },
                    { label: "Courant", value: type.phase },
                  ]}
                  models={type.models}
                  uses={type.uses}
                  quoteHref={p.generators.quoteHref}
                  accent={index % 2 ? "teal" : "orange"}
                  className="w-full"
                />
              </Reveal>
            ))}
            <Reveal delay={70} className="flex">
              <div
                aria-labelledby="choisir-title"
                className="flex w-full flex-col rounded-card bg-charcoal p-6 text-white sm:p-8"
              >
                <h3 id="choisir-title" className="type-h3 text-white">
                  {p.sizing.title}
                </h3>
                <p className="mt-3 text-white/70">{p.sizing.intro}</p>
                <dl className="mt-6">
                  {p.sizing.rows.map((row) => (
                    <div
                      key={row.need}
                      className="flex items-baseline justify-between gap-4 border-b border-white/12 py-3.5 last:border-b-0"
                    >
                      <dt className="text-[0.9375rem] text-white/80">{row.need}</dt>
                      <dd className="font-heading font-semibold whitespace-nowrap">{row.power}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  <ButtonLink href={p.generators.quoteHref} variant="light" size="sm" arrow>
                    {p.sizing.cta}
                  </ButtonLink>
                  <AskMekouButton
                    question={p.sizing.askQuestion}
                    className="inline-flex h-11 items-center rounded-full border border-white/25 px-5 font-heading text-[0.9375rem] font-medium text-white transition-colors hover:border-white/60"
                  >
                    {p.sizing.ask}
                  </AskMekouButton>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Options & services */}
          <div id={p.services.id} className="mt-16 scroll-mt-24 lg:mt-20">
            <h3 className="type-h3">{p.services.title}</h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {generatorServices.map((service) => (
                <li key={service.name} className="rounded-card bg-gray-light p-6">
                  <p className="font-heading font-semibold text-ink">{service.name}</p>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">
                    {service.description}
                  </p>
                  <p className="mt-4 text-[0.9375rem] text-ink-muted">
                    {service.price === null ? (
                      <span className="font-medium text-ink">Sur devis</span>
                    ) : (
                      <>
                        À partir de{" "}
                        <span className="font-heading font-semibold whitespace-nowrap text-ink">
                          {formatPrice(service.price)}
                          {service.unit ? ` ${service.unit}` : ""}
                        </span>
                      </>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Biomass */}
      <section
        id={p.biomass.id}
        aria-labelledby={`${p.biomass.id}-title`}
        className="section-pt scroll-mt-24"
      >
        <div className="container-page">
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-x-10">
            <div className="lg:col-span-6">
              <SectionEyebrow>{p.biomass.eyebrow}</SectionEyebrow>
              <h2 id={`${p.biomass.id}-title`} className="type-h2 mt-6 max-w-[16ch]">
                {p.biomass.title}
              </h2>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="type-lead max-w-[30rem]">{p.biomass.description}</p>
              <p className="mt-5 text-sm font-medium text-ink-soft">{p.biomass.fuelsTitle}</p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {biomassFuels.map((fuel) => (
                  <li
                    key={fuel}
                    className="rounded-full bg-gray-light px-3.5 py-1.5 text-sm text-ink-soft"
                  >
                    {fuel}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="mt-10 lg:mt-14">
            <BiomassFlow />
          </Reveal>

          <div className="mt-6 grid gap-5 lg:mt-8 lg:grid-cols-2">
            {biomassSystems.map((system, index) => (
              <Reveal key={system.id} delay={index * 70} className="flex">
                <ProductCard
                  id={system.id}
                  name={system.name}
                  description={system.description}
                  specs={[{ label: "Production", value: system.output }]}
                  models={system.models}
                  uses={system.uses}
                  quoteHref={p.biomass.quoteHref}
                  accent={index ? "teal" : "orange"}
                  className="w-full"
                />
              </Reveal>
            ))}
          </div>

          <ul className="mt-12 grid gap-8 border-t border-line pt-10 sm:grid-cols-3 lg:mt-16">
            {biomassBenefits.map((benefit) => (
              <li key={benefit.title}>
                <p className="font-heading font-semibold text-ink">{benefit.title}</p>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">
                  {benefit.description}
                </p>
              </li>
            ))}
          </ul>

          <p className="mt-12 max-w-[60rem] rounded-card border border-line px-5 py-4 text-sm leading-relaxed text-ink-muted lg:mt-16">
            {priceNote}
          </p>
        </div>
      </section>

      <CTASection {...p.cta} />
    </>
  );
}
