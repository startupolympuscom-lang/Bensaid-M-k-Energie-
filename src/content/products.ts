import { company } from "@/config/company";
import { generatorTypes } from "@/config/catalog";

/** Copy of the /produits page (French). Products and prices: src/config/catalog.ts. */
export const productsPage = {
  metaTitle: "Groupes électrogènes et biomasse : produits et prix",
  metaDescription: `Groupes électrogènes essence, diesel, GPL et inverter de 2 à plus de 200 kVA, chaudières et cogénération biomasse (chaleur et électricité) : les équipements de ${company.name} et leurs prix indicatifs.`,
  eyebrow: "Produits & prix",
  title: "Produire votre propre énergie.",
  intro: `Distributeur d’énergie, ${company.name} fournit les équipements pour produire votre électricité et votre chaleur : des groupes électrogènes de toutes puissances et des solutions biomasse.`,
  nav: [
    { label: "Groupes électrogènes", href: "#groupes-electrogenes" },
    { label: "Options et services", href: "#options" },
    { label: "Biomasse", href: "#biomasse" },
  ],
  generators: {
    id: "groupes-electrogenes",
    eyebrow: "Groupes électrogènes",
    title: "Le courant, quand vous en avez besoin.",
    description: `${generatorTypes.length} familles de groupes, du portable à essence au groupe insonorisé de 200 kVA, pour le secours comme pour la production continue.`,
    quoteHref: "/contact?besoin=groupes-electrogenes#devis",
  },
  sizing: {
    title: "Quelle puissance choisir ?",
    intro: "Ordres de grandeur, à affiner selon vos appareils :",
    rows: [
      { need: "Éclairage, réfrigérateur, télévision", power: "2 à 3,5 kVA" },
      { need: "Maison complète avec climatisation", power: "6 à 10 kVA" },
      { need: "Commerce, atelier", power: "10 à 20 kVA" },
      { need: "PME, hôtel, clinique", power: "30 à 200 kVA" },
    ],
    cta: "Demander un devis",
    ask: "Demander à Mekou",
    askQuestion: "Quelle puissance de groupe électrogène me faut-il ?",
  },
  services: {
    id: "options",
    title: "Options et services",
  },
  biomass: {
    id: "biomasse",
    eyebrow: "Biomasse",
    title: "Chaleur et électricité, à partir de biomasse.",
    description:
      "Nos chaudières et unités de cogénération valorisent les résidus agricoles et forestiers pour produire la chaleur et l’électricité de votre site.",
    flowTitle: "Comment fonctionne la cogénération",
    flow: [
      { title: "Biomasse", description: "Granulés, plaquettes ou résidus agricoles." },
      { title: "Gazéification", description: "La biomasse est transformée en gaz combustible." },
      {
        title: "Moteur-générateur",
        description: "Le gaz alimente un moteur couplé à un alternateur.",
      },
    ],
    outputs: [
      { title: "Électricité", description: "Pour votre site ou votre réseau." },
      { title: "Chaleur", description: "Récupérée pour le chauffage et l’eau chaude." },
    ],
    fuelsTitle: "Combustibles",
    quoteHref: "/contact?besoin=biomasse#devis",
  },
  cta: {
    title: "Besoin d’aide pour choisir ?",
    description:
      "Indiquez-nous votre besoin : notre équipe dimensionne la solution et vous adresse un devis gratuit.",
    cta: { label: "Demander un devis", href: "/contact#devis" },
  },
};
