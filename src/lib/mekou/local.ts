import { mekouFacts as f } from "@/lib/mekou/knowledge";

/**
 * Mekou's built-in answers: a small intent matcher over the site's content.
 * Used when no language model is configured (ANTHROPIC_API_KEY unset) or
 * when the model is unavailable, so the assistant always answers — and only
 * with what the website says.
 */

type Intent = {
  id: string;
  /** Normalised keywords (lowercase, no accents). Multi-word entries count double. */
  keywords: string[];
  answer: () => string;
  /** Small talk: only wins when no real topic matches. */
  weak?: boolean;
};

/** Lowercase, strip accents and punctuation. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’']/g, " ")
    .replace(/[^a-z0-9؀-ۿ\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const phonesLine = () => f.company.phones.map((p) => `[${p.display}](${p.href})`).join(" ou ");
const activity = (id: string) => f.activities.find((a) => a.id === id)!;
const quoteLink = (need?: string) =>
  `[demander un devis](${need ? `/contact?besoin=${need}#devis` : f.quote.href})`;
const appLine = () =>
  `L’application est ${f.app.stores.charAt(0).toLowerCase()}${f.app.stores.slice(1)} ; vous pouvez déjà essayer la [version web de démonstration](${f.app.href}).`;

const intents: Intent[] = [
  {
    id: "safety",
    keywords: [
      "fuite",
      "odeur de gaz",
      "sent le gaz",
      "sens le gaz",
      "ca sent le gaz",
      "odeur",
      "urgence",
      "danger",
      "explosion",
      "incendie",
      "feu",
    ],
    answer: () =>
      `Si vous sentez une odeur de gaz : fermez le robinet de la bouteille, ouvrez les fenêtres, n’allumez ni flamme ni interrupteur, sortez du logement et appelez la Protection civile au 15. Une fois en sécurité, vous pouvez joindre ${f.company.name} au ${phonesLine()}.`,
  },
  {
    id: "price",
    keywords: ["prix", "tarif", "tarifs", "cout", "combien", "devis", "cher"],
    answer: () =>
      `Les tarifs du GPL, des gaz industriels et du solaire sont établis sur devis : vous pouvez ${quoteLink()} ou appeler le ${phonesLine()}. Les groupes électrogènes (à partir de ${f.catalog.generatorsFrom}) et les solutions biomasse ont des prix indicatifs sur la page [Produits et prix](${f.catalog.href}).`,
  },
  {
    id: "hours",
    keywords: [
      "horaires",
      "horaire",
      "heures",
      "ouvert",
      "ouverture",
      "ferme",
      "dimanche",
      "samedi",
    ],
    answer: () =>
      `Les horaires d’ouverture ne sont pas indiqués sur le site. Appelez-nous au ${phonesLine()} pour les connaître. Les distributeurs automatiques Dispagaz, eux, fonctionnent 24h/24, 7j/7.`,
  },
  {
    id: "email",
    keywords: ["email", "e mail", "mail", "courriel", "ecrire"],
    answer: () =>
      f.company.email
        ? `Notre adresse e-mail : ${f.company.email}.`
        : `L’adresse e-mail n’est pas encore indiquée sur le site. Vous pouvez nous appeler au ${phonesLine()} ou utiliser le [formulaire de devis](${f.quote.href}).`,
  },
  {
    id: "jobs",
    keywords: [
      "emploi",
      "recrutement",
      "recrutez",
      "stage",
      "carriere",
      "travailler",
      "cv",
      "candidature",
    ],
    answer: () =>
      `Le site ne publie pas d’offres d’emploi pour le moment. Vous pouvez contacter l’équipe au ${phonesLine()}.`,
  },
  {
    id: "payment",
    keywords: ["paiement", "payer", "carte", "especes", "cash", "portefeuille", "wallet"],
    answer: () =>
      `Dans l’application Dispagaz (démo), les moyens de paiement proposés sont : ${f.app.paymentMethods.join(", ")}. C’est une démonstration : aucun paiement réel n’y est effectué.`,
  },
  {
    id: "address",
    keywords: [
      "adresse",
      "ou etes vous",
      "situe",
      "situes",
      "localisation",
      "agence",
      "bureau",
      "ville",
      "meknes",
    ],
    answer: () =>
      `Nous sommes basés à ${f.company.addressLine}. Pour venir nous voir ou pour un rendez-vous, appelez le ${phonesLine()}.`,
  },
  {
    id: "contact",
    keywords: [
      "contact",
      "contacter",
      "joindre",
      "telephone",
      "tel",
      "appeler",
      "numero",
      "whatsapp",
      "parler",
    ],
    answer: () =>
      `Vous pouvez nous appeler au ${phonesLine()}${f.company.email ? `, nous écrire à ${f.company.email}` : ""} ou remplir le [formulaire de devis](${f.quote.href}).`,
  },
  {
    id: "delivery",
    keywords: [
      "comment commander",
      "commander une bouteille",
      "commander du gaz",
      "commander mon gaz",
      "livraison",
      "livrer",
      "livrez",
      "livre",
      "domicile",
      "chez moi",
      "commander",
      "commande",
      "acheter",
      "a la maison",
      "depuis chez",
    ],
    answer: () =>
      `Avec l’application Dispagaz, vous commandez votre bouteille de GPL depuis chez vous : livraison à domicile ou retrait dans un point Dispagaz. ${appLine()} Les zones de livraison ne sont pas précisées sur le site : appelez le ${phonesLine()} pour vérifier.`,
  },
  {
    id: "vending",
    keywords: [
      "24h",
      "24 24",
      "24 7",
      "distributeur automatique",
      "distributeurs automatiques",
      "automatique",
      "automatiques",
      "nuit",
      "casier",
      "borne",
      "point dispagaz",
      "retrait",
    ],
    answer: () =>
      `${f.dispagaz.distribution.description}\n${f.dispagaz.distribution.steps
        .map((s) => `- **${s.title}** : ${s.description}`)
        .join("\n")}`,
  },
  {
    id: "generators",
    keywords: [
      "groupe electrogene",
      "groupes electrogenes",
      "electrogene",
      "electrogenes",
      "generateur",
      "generatrice",
      "kva",
      "coupure",
      "coupures",
      "secours",
      "inverter",
      "diesel",
      "insonorise",
    ],
    answer: () =>
      `Nous proposons ${f.catalog.generators.length} types de groupes électrogènes :\n${f.catalog.generators
        .map((g) => `- **${g.name}** (${g.powerRange}) : à partir de ${g.from}`)
        .join(
          "\n",
        )}\nDétails et prix sur la page [Produits et prix](/produits#groupes-electrogenes). Prix indicatifs hors taxes ; pour un prix ferme, [demandez un devis](/contact?besoin=groupes-electrogenes#devis).`,
  },
  {
    id: "biomass",
    keywords: [
      "biomasse",
      "cogeneration",
      "chaudiere",
      "chaudieres",
      "granules",
      "pellets",
      "grignons",
      "bois",
      "chauffage",
      "chaleur",
    ],
    answer: () =>
      `Nos solutions biomasse produisent de la chaleur et de l’électricité à partir de ${f.catalog.biomassFuels
        .join(", ")
        .toLowerCase()} :\n${f.catalog.biomass
        .map((b) => `- **${b.name}** (${b.output.toLowerCase()}) : à partir de ${b.from}`)
        .join(
          "\n",
        )}\nDétails sur la page [Produits et prix](/produits#biomasse). Pour dimensionner votre projet, [demandez un devis](/contact?besoin=biomasse#devis).`,
  },
  {
    id: "partners",
    keywords: ["partenaire", "partenaires", "fournisseur", "fournisseurs", "vivo", "somap"],
    answer: () =>
      f.partners.length
        ? `Nos partenaires : ${f.partners.join(" et ")}. Vous les retrouvez dans la section « Nos partenaires » de la [page d’accueil](/#partenaires).`
        : `Les partenaires ne sont pas encore indiqués sur le site. Notre équipe peut vous renseigner au ${phonesLine()}.`,
  },
  {
    id: "dispagaz",
    keywords: [
      "dispagaz",
      "erp",
      "logiciel",
      "distributeur de gpl",
      "distributeurs",
      "gestion",
      "tournees",
      "stock",
    ],
    answer: () =>
      `${f.dispagaz.description} [Découvrir Dispagaz](${f.dispagaz.href}) ou [demander une démo](${f.dispagaz.demoHref}).`,
  },
  {
    id: "app",
    keywords: [
      "application",
      "appli",
      "app",
      "app store",
      "play store",
      "google play",
      "android",
      "iphone",
      "telecharger",
    ],
    answer: () =>
      `L’application Dispagaz permet de commander sa bouteille de GPL en livraison ou en point Dispagaz. ${appLine()}`,
  },
  {
    id: "industrial",
    keywords: [
      "gaz industriels",
      "gaz industriel",
      "gaz techniques",
      "oxygene",
      "azote",
      "argon",
      "co2",
      "soudure",
      "industrie",
    ],
    answer: () =>
      `**${activity("gaz-industriels").title}** : ${activity("gaz-industriels").description} Pour vos besoins, vous pouvez ${quoteLink("gaz-industriels")}.`,
  },
  {
    id: "solar",
    keywords: [
      "solaire",
      "solaires",
      "panneau",
      "panneaux",
      "photovoltaique",
      "thermique",
      "chauffe eau",
      "onduleur",
      "batterie",
      "pompe a chaleur",
      "borne de recharge",
      "energie renouvelable",
    ],
    answer: () =>
      `**${activity("solaire").title}** : ${activity("solaire").description} Décrivez-nous votre projet : vous pouvez ${quoteLink("solaire")} et notre équipe vous recontacte.`,
  },
  {
    id: "consulting",
    keywords: [
      "conseil",
      "consulting",
      "accompagnement",
      "audit",
      "etude",
      "transition energetique",
    ],
    answer: () =>
      `**${activity("services").title}** : ${activity("services").description} Pour en parler, vous pouvez ${quoteLink("services")}.`,
  },
  {
    id: "gpl",
    keywords: [
      "gpl",
      "butane",
      "propane",
      "bouteille",
      "bonbonne",
      "gaz domestique",
      "gaz",
      "cuisine",
    ],
    answer: () =>
      `**${activity("gpl").title}** : ${activity("gpl").description} Les particuliers peuvent commander leur bouteille avec l’application Dispagaz (livraison à domicile ou retrait en point Dispagaz). Pour un besoin professionnel, vous pouvez ${quoteLink("gpl")}.`,
  },
  {
    id: "sectors",
    keywords: [
      "secteurs",
      "secteur",
      "clients",
      "particuliers",
      "professionnels",
      "hotel",
      "hotellerie",
      "restaurant",
      "restauration",
      "commerces",
      "collectivites",
    ],
    answer: () =>
      `Nous accompagnons ${f.sectors.map((s) => s.toLowerCase()).join(", ")} : des solutions pour tous les besoins, du quotidien jusqu’à la transition énergétique.`,
  },
  {
    id: "services",
    keywords: [
      "services",
      "service",
      "activites",
      "activite",
      "metiers",
      "offre",
      "offres",
      "que faites vous",
      "vous faites quoi",
      "proposez",
      "produits",
    ],
    answer: () =>
      `${f.company.name} réunit ${f.activities.length} métiers :\n${f.activities
        .map((a) => `- **${a.title}** : ${a.description}`)
        .join("\n")}\nPour un projet, vous pouvez ${quoteLink()}.`,
  },
  {
    id: "about",
    keywords: [
      "qui etes vous",
      "entreprise",
      "societe",
      "bensaid",
      "presentation",
      "a propos",
      "histoire",
      "valeurs",
    ],
    answer: () => `${f.about[0]} ${f.about[1] ?? ""}\nEn savoir plus : [À propos](/a-propos).`,
  },
  {
    id: "mascot",
    weak: true,
    keywords: [
      "mekou",
      "makou",
      "mascotte",
      "qui es tu",
      "tu es qui",
      "t es qui",
      "ton nom",
      "robot",
      "ia",
      "ai",
    ],
    answer: () =>
      `Je suis Mekou, la mascotte de ${f.company.name}. Sous le nom « Mekou AI », je réponds à vos questions à partir des informations de ce site.`,
  },
  {
    id: "greeting",
    weak: true,
    keywords: [
      "bonjour",
      "salut",
      "salam",
      "bonsoir",
      "coucou",
      "hello",
      "hi",
      "hey",
      "مرحبا",
      "السلام",
    ],
    answer: () =>
      `Bonjour ! Je suis Mekou, la mascotte de ${f.company.name}. Je peux vous parler de nos activités (GPL, gaz industriels, solaire, conseil), de l’application Dispagaz ou de la façon de nous joindre. Que puis-je faire pour vous ?`,
  },
  {
    id: "thanks",
    weak: true,
    keywords: ["merci", "thanks", "thank", "chokran", "shukran", "choukran", "شكرا"],
    answer: () => "Avec plaisir ! N’hésitez pas si vous avez une autre question.",
  },
];

const fallback = () =>
  `Je n’ai pas trouvé cette information sur le site. Notre équipe peut vous répondre au ${phonesLine()}, ou via le [formulaire de devis](${f.quote.href}). Je peux aussi vous parler de nos activités, de l’application Dispagaz ou de la façon de nous joindre.`;

/** Best answer for a question, from the site's content only. */
export function localAnswer(question: string): string {
  const text = ` ${normalize(question)} `;
  if (!text.trim()) return fallback();
  const words = new Set(text.trim().split(" "));

  let best: { intent: Intent; score: number } | null = null;
  for (const intent of intents) {
    let score = 0;
    for (const keyword of intent.keywords) {
      if (keyword.includes(" ")) {
        if (text.includes(` ${keyword} `)) score += 2;
      } else if (words.has(keyword)) {
        score += 1;
      }
    }
    if (intent.weak) score /= 2;
    // Earlier intents win ties: safety, then practical questions, then topics.
    if (score > 0 && (!best || score > best.score)) best = { intent, score };
  }
  return best ? best.intent.answer() : fallback();
}
