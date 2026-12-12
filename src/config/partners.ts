import type { StaticImageData } from "next/image";
import somapLogo from "@/assets/partners/somap.png";
import vivoEnergyLogo from "@/assets/partners/vivo-energy.jpg";

/**
 * Partners shown in the "Nos partenaires" section (homepage) and known by
 * Mekou AI. Originals are at the repository root; web copies live in
 * src/assets/partners.
 *
 * To add a partner: put its logo in src/assets/partners, import it here and
 * add an entry. `fill: "cover"` is for logos delivered on their own colour
 * block (shown edge to edge); "contain" for logos on white.
 * `url` is optional — leave it empty unless it is the partner's official site.
 */
export type Partner = {
  name: string;
  logo: StaticImageData;
  fill: "cover" | "contain";
  url?: string;
};

export const partners: Partner[] = [
  { name: "Vivo Energy", logo: vivoEnergyLogo, fill: "cover" },
  { name: "SOMAP", logo: somapLogo, fill: "contain" },
];
