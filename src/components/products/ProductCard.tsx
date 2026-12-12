import type { ReactNode } from "react";
import { TextLink } from "@/components/ui/Button";
import { fromPrice, type CatalogModel } from "@/config/catalog";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/price";

/**
 * A product family: name, entry price, specs, models with their prices and a
 * quote link. Used for generator types and biomass systems.
 */
export function ProductCard({
  id,
  name,
  description,
  specs,
  models,
  uses,
  quoteHref,
  accent = "orange",
  className,
}: {
  id: string;
  name: string;
  description: string;
  specs: { label: string; value: string }[];
  models: CatalogModel[];
  uses: string[];
  quoteHref: string;
  accent?: "orange" | "teal";
  className?: string;
}) {
  const titleId = `${id}-title`;
  const from = fromPrice(models);
  return (
    <article
      id={id}
      aria-labelledby={titleId}
      className={cn(
        "flex scroll-mt-28 flex-col rounded-card border border-line/80 bg-white p-6 shadow-[0_1px_2px_rgb(23_27_29/0.03),0_12px_32px_-18px_rgb(23_27_29/0.10)] sm:p-8",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "block h-[3px] w-8 rounded-full",
          accent === "orange" ? "bg-orange" : "bg-teal",
        )}
      />
      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h3 id={titleId} className="type-h3">
          {name}
        </h3>
        {from !== null ? (
          <p className="text-[0.9375rem] text-ink-muted">
            À partir de{" "}
            <span className="font-heading font-semibold whitespace-nowrap text-ink">
              {formatPrice(from)}
            </span>
          </p>
        ) : null}
      </div>
      <p className="mt-3 text-base leading-relaxed text-ink-muted">{description}</p>

      <dl className="mt-5 flex flex-wrap gap-2">
        {specs.map((spec) => (
          <div
            key={spec.label}
            className="flex gap-1.5 rounded-full bg-gray-light px-3.5 py-1.5 text-sm text-ink-soft"
          >
            <dt className="text-ink-muted">{spec.label} :</dt>
            <dd className="font-medium">{spec.value}</dd>
          </div>
        ))}
      </dl>

      <table className="mt-6 w-full text-left text-[0.9375rem]">
        <caption className="sr-only">Modèles et prix indicatifs — {name}</caption>
        <thead>
          <tr className="border-b border-line text-sm text-ink-muted">
            <th scope="col" className="pb-2.5 font-normal">
              Modèle
            </th>
            <th scope="col" className="pb-2.5 text-right font-normal">
              Prix HT, à partir de
            </th>
          </tr>
        </thead>
        <tbody>
          {models.map((model) => (
            <tr key={model.rating} className="border-b border-line/70 last:border-b-0">
              <th scope="row" className="py-3 pr-4 font-normal">
                <span className="font-heading font-semibold text-ink">{model.rating}</span>
                {model.detail ? (
                  <span className="block text-sm text-ink-muted">{model.detail}</span>
                ) : null}
              </th>
              <td
                className={cn(
                  "py-3 text-right whitespace-nowrap tabular-nums",
                  model.price === null ? "text-ink-muted" : "font-medium text-ink",
                )}
              >
                {formatPrice(model.price)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="mt-5 text-sm text-ink-muted">
        <span className="font-medium text-ink-soft">Idéal pour :</span> {uses.join(" · ")}
      </p>
      <div className="mt-auto pt-6">
        <TextLink href={quoteHref}>
          Demander un devis<span className="sr-only"> — {name}</span>
        </TextLink>
      </div>
    </article>
  );
}

/** Small labelled value used in section headers. */
export function KeyFigure({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-sm text-ink-muted">{label}</dt>
      <dd className="mt-1 font-heading text-xl font-semibold tracking-[-0.02em] text-ink">
        {children}
      </dd>
    </div>
  );
}
