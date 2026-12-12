export type ActivityId =
  "gpl" | "gaz-industriels" | "groupes-electrogenes" | "solaire" | "biomasse" | "services";

export type Activity = {
  id: ActivityId;
  title: string;
  description: string;
  accent: "orange" | "teal";
  /** Optional link to the products page (prices). */
  href?: string;
};

/** The six business lines — shared by the homepage, About page and quote form. */
export const activities: Activity[] = [
  {
    id: "gpl",
    title: "GPL",
    description: "Butane et propane pour les particuliers et les professionnels.",
    accent: "orange",
  },
  {
    id: "gaz-industriels",
    title: "Gaz industriels",
    description: "Oxygène, CO₂, azote, argon et autres gaz techniques.",
    accent: "teal",
  },
  {
    id: "groupes-electrogenes",
    title: "Groupes électrogènes",
    description: "Essence, diesel, GPL et inverter, de 2 à plus de 200 kVA.",
    accent: "orange",
    href: "/produits#groupes-electrogenes",
  },
  {
    id: "solaire",
    title: "Solutions solaires",
    description: "Fourniture et installation de systèmes photovoltaïques et thermiques.",
    accent: "teal",
  },
  {
    id: "biomasse",
    title: "Biomasse",
    description: "Chaudières et cogénération : chaleur et électricité à partir de biomasse.",
    accent: "orange",
    href: "/produits#biomasse",
  },
  {
    id: "services",
    title: "Services & consulting",
    description: "Conseil et accompagnement en solutions énergétiques.",
    accent: "teal",
  },
];

export const sectors: string[] = [
  "Particuliers",
  "Commerces",
  "Hôtellerie & restauration",
  "Industrie",
  "Collectivités",
];
