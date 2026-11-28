import { activities } from "@/content/activities";

/**
 * Mekou — the Bensaid Mek Énergie mascot — and its assistant, Mekou AI.
 * Copy only: facts come from the other content modules so nothing is
 * restated (and nothing is invented) here.
 */

const activity = (id: string) => activities.find((a) => a.id === id)!;

export const mekou = {
  name: "Mekou",
  assistantName: "Mekou AI",
  askLabel: "Demander à Mekou",
  role: "la mascotte de Bensaid Mek Énergie",
};

/** Alt texts — one per picture, reused wherever the picture appears. */
export const mekouAlt = {
  standing: "Mekou, la mascotte de Bensaid Mek Énergie, debout, les mains sur les hanches",
  lpg: "Mekou, la mascotte de Bensaid Mek Énergie, soulève une bouteille de gaz orange",
  couch: "Mekou, assis dans un canapé, commande sa bouteille de gaz depuis son téléphone",
  plug: "Mekou, la mascotte de Bensaid Mek Énergie, brandit une prise électrique",
  solar:
    "Mekou, allongé devant un kit solaire : panneaux solaires, micro-onduleur, batterie de stockage, borne de recharge et pompe à chaleur",
};

/** Homepage: GPL + ordering from home (two cards). */
export const gasEverydaySection = {
  id: "gaz-au-quotidien",
  eyebrow: "Au quotidien",
  title: "Le gaz, simplement.",
  gpl: {
    eyebrow: activity("gpl").title,
    title: "Butane et propane, toute l’année.",
    description: activity("gpl").description,
    cta: { label: "Demander un devis", href: "/contact?besoin=gpl#devis" },
  },
  home: {
    eyebrow: "Commande à domicile",
    title: "Commandez votre gaz sans quitter votre canapé.",
    description:
      "Avec l’application Dispagaz, commandez votre bouteille de GPL depuis chez vous : livraison à domicile ou retrait dans un point Dispagaz.",
    note: "Bientôt sur l’App Store et Google Play",
    cta: { label: "Découvrir l’application", href: "/dispagaz/app" },
  },
};

/** Homepage: solar offer. */
export const solarSection = {
  id: "solaire",
  eyebrow: activity("solaire").title,
  title: "Passez au solaire, en toute simplicité.",
  description: activity("solaire").description,
  cta: { label: "Demander un devis solaire", href: "/contact?besoin=solaire#devis" },
};

/** Section promoting the assistant (homepage, À propos). */
export const askMekouSection = {
  id: "mekou",
  eyebrow: "Mekou AI",
  title: "Une question ? Demandez à Mekou.",
  description:
    "Mekou, la mascotte de Bensaid Mek Énergie, répond à vos questions sur nos activités, l’application Dispagaz ou la façon de nous joindre.",
};

/** Dispagaz landing: customer app spotlight. */
export const dispagazAppSpotlight = {
  id: "application",
  eyebrow: "Application mobile",
  title: "Vos clients commandent leur gaz depuis chez eux.",
  description:
    "Avec l’application Dispagaz, vos clients commandent leur bouteille de GPL en quelques gestes : livraison à domicile ou retrait dans un point Dispagaz, avec le suivi de leur commande.",
  note: "Bientôt sur l’App Store et Google Play",
  cta: { label: "Essayer la démo", href: "/dispagaz/app" },
};

/** Questions offered as one-tap chips. */
export const mekouSuggestions = [
  "Quels sont vos services ?",
  "Comment commander une bouteille de gaz ?",
  "Proposez-vous des panneaux solaires ?",
  "Comment vous contacter ?",
];

/** Chat widget strings. */
export const mekouChat = {
  launcherLabel: "Demander à Mekou",
  title: "Mekou AI",
  subtitle: "L’assistant de Bensaid Mek Énergie",
  welcome:
    "Bonjour ! Je suis Mekou, la mascotte de Bensaid Mek Énergie. Posez-moi vos questions sur nos activités, l’application Dispagaz ou la façon de nous joindre.",
  placeholder: "Écrivez votre question…",
  send: "Envoyer",
  close: "Fermer Mekou AI",
  reset: "Nouvelle conversation",
  thinking: "Mekou réfléchit…",
  error: "Mekou n’a pas pu répondre. Réessayez dans un instant.",
  disclaimer:
    "Mekou répond à partir des informations de ce site et peut se tromper. Pour un devis, contactez notre équipe.",
};
