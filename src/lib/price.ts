const mad = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });

/** 69000 → "69 000 MAD HT"; null → "Sur devis". */
export function formatPrice(price: number | null): string {
  return price === null ? "Sur devis" : `${mad.format(price)} MAD HT`;
}
