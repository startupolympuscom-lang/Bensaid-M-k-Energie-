/**
 * ============================================================================
 *  Product catalogue & indicative prices — generators and biomass
 * ============================================================================
 *
 *  Single source of truth for the /produits page, the homepage teaser and
 *  Mekou AI. Edit a price here and it changes everywhere.
 *
 *  ⚠️ PRIX INDICATIFS À VALIDER — the prices below are *suggested* entry
 *  prices ("à partir de"), estimated from Moroccan and European market ranges
 *  observed in late 2026 (distributor price lists and listings). They are in
 *  Moroccan dirhams, excluding VAT, transport, installation and civil works.
 *  Confirm them against your suppliers' price lists before relying on them.
 *
 *  `price: null` is displayed as "Sur devis".
 * ============================================================================
 */

export type CatalogModel = {
  /** e.g. "20 kVA", "50 kWe / 110 kWth". */
  rating: string;
  /** Short qualifier, e.g. "Triphasé", "Démarrage électrique". */
  detail?: string;
  /** Entry price in MAD excluding VAT, or null for "Sur devis". */
  price: number | null;
};

export type GeneratorType = {
  id: string;
  name: string;
  description: string;
  fuel: string;
  powerRange: string;
  phase: string;
  uses: string[];
  models: CatalogModel[];
};

export type BiomassSystem = {
  id: string;
  name: string;
  description: string;
  output: string;
  uses: string[];
  models: CatalogModel[];
};

export type CatalogService = {
  name: string;
  description: string;
  /** Entry price in MAD excluding VAT, or null for "Sur devis". */
  price: number | null;
  /** e.g. "/ an". */
  unit?: string;
};

export const priceNote =
  "Prix indicatifs « à partir de », en dirhams hors taxes (TVA 20 % en sus), hors transport, installation et génie civil. Ils varient selon la marque, les options et la disponibilité : demandez un devis gratuit pour un prix ferme.";

/* -------------------------------------------------------------------------- */
/* Groupes électrogènes                                                        */
/* -------------------------------------------------------------------------- */

export const generatorTypes: GeneratorType[] = [
  {
    id: "portable-essence",
    name: "Portable essence",
    description:
      "Léger et simple à démarrer, pour l’alimentation ponctuelle d’une maison, d’un commerce ou d’un petit chantier.",
    fuel: "Essence",
    powerRange: "2,5 à 8 kVA",
    phase: "Monophasé",
    uses: ["Maison", "Commerce", "Petit chantier"],
    models: [
      { rating: "2,5 kVA", detail: "Démarrage manuel", price: 3900 },
      { rating: "5,5 kVA", detail: "Démarrage manuel", price: 6900 },
      { rating: "8 kVA", detail: "Démarrage électrique", price: 11900 },
    ],
  },
  {
    id: "inverter",
    name: "Inverter silencieux",
    description:
      "Un courant parfaitement stable pour l’électronique sensible (ordinateurs, caisses, télévision), dans un format compact et très silencieux.",
    fuel: "Essence",
    powerRange: "2 à 3,5 kVA",
    phase: "Monophasé",
    uses: ["Électronique", "Camping-car", "Marchés"],
    models: [
      { rating: "2 kVA", detail: "Ultra-compact", price: 5900 },
      { rating: "3,5 kVA", detail: "Démarrage électrique", price: 9900 },
    ],
  },
  {
    id: "bi-carburant-gpl",
    name: "Bi-carburant essence / GPL",
    description:
      "Fonctionne au butane ou au propane en bouteille comme à l’essence : un carburant qui se stocke sans se dégrader, idéal en secours.",
    fuel: "GPL ou essence",
    powerRange: "3,5 à 7,5 kVA",
    phase: "Monophasé",
    uses: ["Secours domestique", "Ferme", "Commerce"],
    models: [
      { rating: "3,5 kVA", detail: "Kit bouteille inclus", price: 7500 },
      { rating: "7,5 kVA", detail: "Démarrage électrique", price: 14900 },
    ],
  },
  {
    id: "diesel-ouvert",
    name: "Diesel châssis ouvert",
    description:
      "Robuste et économique en carburant, conçu pour un usage intensif sur chantier, en atelier ou en exploitation agricole.",
    fuel: "Diesel",
    powerRange: "6 à 15 kVA",
    phase: "Monophasé ou triphasé",
    uses: ["Chantier", "Atelier", "Agriculture"],
    models: [
      { rating: "6 kVA", detail: "Monophasé", price: 14900 },
      { rating: "10 kVA", detail: "Monophasé", price: 24900 },
      { rating: "15 kVA", detail: "Triphasé", price: 32000 },
    ],
  },
  {
    id: "diesel-insonorise",
    name: "Diesel insonorisé",
    description:
      "Groupe capoté pour le secours ou la production continue des entreprises, hôtels, cliniques et immeubles, avec tableau de contrôle et option de démarrage automatique.",
    fuel: "Diesel",
    powerRange: "20 à 200 kVA et plus",
    phase: "Triphasé",
    uses: ["Entreprise", "Hôtel", "Clinique", "Immeuble"],
    models: [
      { rating: "20 kVA", price: 69000 },
      { rating: "30 kVA", price: 85000 },
      { rating: "50 kVA", price: 125000 },
      { rating: "100 kVA", price: 175000 },
      { rating: "200 kVA", price: 290000 },
      { rating: "250 kVA et plus", price: null },
    ],
  },
  {
    id: "gaz-stationnaire",
    name: "Gaz stationnaire (GPL)",
    description:
      "Raccordé à une citerne de propane, il fonctionne sans odeur de gasoil ni stockage de carburant liquide, avec moins de bruit et d’émissions.",
    fuel: "Propane (citerne)",
    powerRange: "10 à 50 kVA",
    phase: "Monophasé ou triphasé",
    uses: ["Villa", "Hôtel", "Site sensible"],
    models: [
      { rating: "10 kVA", detail: "Monophasé", price: 49000 },
      { rating: "20 kVA", detail: "Triphasé", price: 85000 },
      { rating: "50 kVA", detail: "Triphasé", price: null },
    ],
  },
  {
    id: "mobile-remorque",
    name: "Mobile sur remorque",
    description:
      "Groupe diesel insonorisé monté sur remorque routière, prêt à être déplacé d’un chantier ou d’un événement à l’autre.",
    fuel: "Diesel",
    powerRange: "30 à 60 kVA et plus",
    phase: "Triphasé",
    uses: ["Chantier", "Événement", "Location"],
    models: [
      { rating: "30 kVA", price: 115000 },
      { rating: "60 kVA", price: 165000 },
      { rating: "100 kVA et plus", price: null },
    ],
  },
];

export const generatorServices: CatalogService[] = [
  {
    name: "Inverseur de source automatique",
    description: "Le groupe démarre seul en cas de coupure et s’arrête au retour du réseau.",
    price: 8500,
  },
  {
    name: "Installation et mise en service",
    description: "Raccordement, essais en charge et formation de vos équipes.",
    price: null,
  },
  {
    name: "Contrat de maintenance",
    description: "Visites préventives, vidanges, filtres et contrôle des batteries.",
    price: 3000,
    unit: "/ an",
  },
];

/* -------------------------------------------------------------------------- */
/* Biomasse — chaleur et électricité                                           */
/* -------------------------------------------------------------------------- */

export const biomassFuels = [
  "Granulés de bois",
  "Plaquettes forestières",
  "Grignons d’olive",
  "Coques d’amandes et de noix",
];

export const biomassSystems: BiomassSystem[] = [
  {
    id: "cogeneration",
    name: "Cogénération biomasse",
    description:
      "La biomasse est transformée en gaz combustible qui alimente un moteur-générateur : vous produisez votre électricité et récupérez la chaleur du moteur pour le chauffage ou l’eau chaude.",
    output: "Chaleur + électricité",
    uses: ["Exploitation agricole", "Hôtel", "Hammam", "Industrie"],
    models: [
      { rating: "20 kWe / 45 kWth", detail: "Micro-cogénération", price: 690000 },
      { rating: "50 kWe / 110 kWth", price: 1450000 },
      { rating: "100 kWe / 200 kWth", price: 2600000 },
      { rating: "250 kWe et plus", detail: "Sur étude", price: null },
    ],
  },
  {
    id: "chaudiere",
    name: "Chaudière biomasse",
    description:
      "Une chaudière automatique alimentée en granulés ou en résidus agricoles, pour le chauffage, l’eau chaude sanitaire et les besoins de chaleur des procédés.",
    output: "Chaleur",
    uses: ["Villa", "Hammam", "Hôtel", "Serre", "Industrie"],
    models: [
      { rating: "30 kW", detail: "Maison, villa", price: 65000 },
      { rating: "100 kW", detail: "Hammam, hôtel, serre", price: 145000 },
      { rating: "300 kW", detail: "Industrie", price: 320000 },
      { rating: "500 kW et plus", price: null },
    ],
  },
];

export const biomassBenefits = [
  {
    title: "Chaleur et électricité",
    description:
      "Une seule installation couvre vos besoins de chauffage et une partie de votre électricité.",
  },
  {
    title: "Une énergie locale",
    description:
      "Les résidus agricoles de la région, comme les grignons d’olive, deviennent un combustible.",
  },
  {
    title: "Un coût maîtrisé",
    description: "Le prix de la biomasse dépend moins des cours du pétrole et du gaz.",
  },
];

/* -------------------------------------------------------------------------- */

/** Lowest listed price of a model list (for "à partir de …"). */
export function fromPrice(models: CatalogModel[]): number | null {
  const prices = models.map((m) => m.price).filter((p): p is number => p !== null);
  return prices.length ? Math.min(...prices) : null;
}
