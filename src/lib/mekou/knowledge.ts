import { company } from "@/config/company";
import { dispagaz } from "@/config/dispagaz";
import { aboutPage } from "@/content/about";
import { activities, sectors } from "@/content/activities";
import {
  dispagazDistribution,
  dispagazFeatures,
  dispagazHero,
  dispagazSolutions,
} from "@/content/dispagaz";
import { aboutSection, engagementSection } from "@/content/home";
import { mekou } from "@/content/mekou";
import { demoConfig } from "@/data/config";
import { getAddressLine, getEmail, getPhones, isProvided } from "@/lib/company";
import { formatMAD } from "@/lib/dispagaz/format";
import { paymentMethodLabels } from "@/lib/dispagaz/labels";
import { QUOTE_NEEDS } from "@/lib/quote";

/**
 * What Mekou AI knows: the website's own content, gathered from the content
 * modules and src/config (single sources of truth). Nothing here is written
 * by hand, so the assistant stays in sync with the site and can't state
 * anything the site doesn't.
 */

const phones = getPhones();

export const mekouFacts = {
  company: {
    name: company.name,
    tagline: company.tagline,
    description: company.description,
    city: company.address.city,
    addressLine: getAddressLine(),
    phones: phones.map((p) => ({ display: p.display, href: p.href })),
    email: getEmail(),
  },
  about: aboutSection.paragraphs,
  aboutIntro: aboutPage.intro,
  engagement: engagementSection.description,
  activities: activities.map(({ id, title, description }) => ({ id, title, description })),
  sectors,
  values: aboutPage.values.items,
  quote: {
    href: "/contact#devis",
    needs: QUOTE_NEEDS.map((n) => n.label),
  },
  dispagaz: {
    href: "/dispagaz",
    tagline: dispagaz.tagline,
    description: dispagaz.description,
    erp: dispagazHero.description,
    solutions: dispagazSolutions.items.map(({ title, description }) => ({ title, description })),
    features: dispagazFeatures.items.map(({ title, description }) => ({ title, description })),
    distribution: {
      description: dispagazDistribution.description,
      steps: dispagazDistribution.steps.map(({ title, description }) => ({ title, description })),
    },
    demoHref: dispagaz.demoHref,
  },
  app: {
    href: "/dispagaz/app",
    stores: "Bientôt sur l’App Store et Google Play",
    deliveryFee: formatMAD(demoConfig.deliveryFee),
    reservationHours: demoConfig.reservationHours,
    paymentMethods: Object.values(paymentMethodLabels),
  },
  /** Information the site does not give: Mekou says so instead of guessing. */
  notOnSite: [
    ...(getEmail() ? [] : ["l’adresse e-mail"]),
    ...(isProvided(company.address.street) ? [] : ["le numéro et la rue exacts de l’adresse"]),
    "les horaires d’ouverture",
    "les tarifs (ils sont communiqués sur devis)",
    "les zones de livraison",
    "les offres d’emploi",
  ],
};

const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");

/** The same facts as a French document, for the language model. */
export function buildKnowledgeDocument(): string {
  const f = mekouFacts;
  return `# ${f.company.name}

${f.company.description}
Slogan : « ${f.company.tagline} ».

## Présentation
${f.about.join("\n\n")}

${f.aboutIntro.join("\n\n")}

Notre engagement : ${f.engagement}

## Activités (4 métiers)
${list(f.activities.map((a) => `${a.title} : ${a.description}`))}

## Secteurs servis
${list(f.sectors)}

## Valeurs
${list(f.values.map((v) => `${v.title} : ${v.description}`))}

## Contact
- Téléphone : ${f.company.phones.map((p) => `${p.display} (${p.href})`).join(" ou ")}
- Adresse : ${f.company.addressLine}
${f.company.email ? `- E-mail : ${f.company.email}` : ""}
- Demande de devis : formulaire en ligne sur la page Contact (${f.quote.href}). Besoins proposés : ${f.quote.needs.join(", ")}. Le formulaire peut être prérempli : /contact?besoin=gpl#devis, /contact?besoin=gaz-industriels#devis, /contact?besoin=solaire#devis, /contact?besoin=services#devis, /contact?besoin=dispagaz#devis.

## Pages du site
- Accueil : /
- À propos : /a-propos
- Contact et devis : /contact
- Dispagaz (produit) : /dispagaz
- Application Dispagaz (démo) : /dispagaz/app

## Dispagaz®, une solution de ${f.company.name}
${f.dispagaz.description}
${f.dispagaz.tagline}. ${f.dispagaz.erp}

Solutions :
${list(f.dispagaz.solutions.map((s) => `${s.title} : ${s.description}`))}

Fonctionnalités de l’ERP :
${list(f.dispagaz.features.map((s) => `${s.title} : ${s.description}`))}

Distribution automatique : ${f.dispagaz.distribution.description}
${list(f.dispagaz.distribution.steps.map((s) => `${s.title} : ${s.description}`))}

Démonstration de Dispagaz pour les distributeurs : formulaire de devis (${f.dispagaz.demoHref}).

## Application Dispagaz (version de démonstration)
Les particuliers y commandent leur bouteille de GPL depuis chez eux : livraison à domicile ou retrait dans un point Dispagaz (bouteille réservée ${f.app.reservationHours} h, code de retrait). ${f.app.stores} ; en attendant, une version web de démonstration est disponible : ${f.app.href}.
Moyens de paiement proposés dans la démo : ${f.app.paymentMethods.join(", ")}.
Important : c’est une démonstration. Les marques, les prix (par exemple les frais de livraison de ${f.app.deliveryFee}), les points Dispagaz et les paiements y sont fictifs ; aucun paiement réel n’est effectué et aucune commande réelle n’est passée.

## Mekou
${mekou.name} est ${mekou.role}. Il répond aux questions des visiteurs sous le nom « ${mekou.assistantName} ».

## Informations absentes du site
Le site ne précise pas : ${f.notOnSite.join(", ")}. Pour ces sujets, inviter à appeler le ${f.company.phones[0]?.display ?? "service commercial"} ou à utiliser le formulaire de devis.`;
}
