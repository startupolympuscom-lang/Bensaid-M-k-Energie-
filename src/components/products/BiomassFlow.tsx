import { productsPage } from "@/content/products";

const { flowTitle, flow, outputs } = productsPage.biomass;

function Arrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={22}
      height={22}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4.5 12h14.5" />
      <path d="m13.5 6.5 5.5 5.5-5.5 5.5" />
    </svg>
  );
}

/**
 * How biomass cogeneration works, as an accessible ordered list:
 * biomass → gasification → engine-generator → electricity + heat.
 */
export function BiomassFlow() {
  return (
    <figure className="rounded-banner bg-gray-light p-6 sm:p-10 lg:p-12">
      <figcaption className="font-heading text-lg font-semibold tracking-[-0.01em] text-ink">
        {flowTitle}
      </figcaption>
      <ol className="mt-8 grid gap-10 lg:grid-cols-4 lg:gap-9">
        {flow.map((step, index) => (
          <li key={step.title} className="relative">
            <div className="h-full rounded-card bg-white p-5 lg:p-6">
              <p className="font-heading text-xs font-semibold tracking-[0.2em] text-orange-text">
                {String(index + 1).padStart(2, "0")}
              </p>
              <p className="mt-3 font-heading font-semibold text-ink">{step.title}</p>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-muted">
                {step.description}
              </p>
            </div>
            <Arrow className="absolute -bottom-8 left-1/2 -translate-x-1/2 rotate-90 text-ink-subtle lg:top-1/2 lg:-right-8 lg:bottom-auto lg:left-auto lg:translate-x-0 lg:-translate-y-1/2 lg:rotate-0" />
          </li>
        ))}
        <li className="grid gap-3">
          {outputs.map((output, index) => (
            <div
              key={output.title}
              className={
                index === 0
                  ? "rounded-card border-l-[3px] border-teal bg-white p-5"
                  : "rounded-card border-l-[3px] border-orange bg-white p-5"
              }
            >
              <p className="font-heading font-semibold text-ink">{output.title}</p>
              <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-muted">
                {output.description}
              </p>
            </div>
          ))}
        </li>
      </ol>
    </figure>
  );
}
