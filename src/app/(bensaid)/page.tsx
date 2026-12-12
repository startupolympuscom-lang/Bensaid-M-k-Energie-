import type { Metadata } from "next";
import gasStorage from "@/assets/images/gas-storage.jpg";
import { About } from "@/components/sections/About";
import { AskMekou } from "@/components/sections/AskMekou";
import { ActivitiesGrid } from "@/components/sections/ActivitiesGrid";
import { CTASection } from "@/components/sections/CTASection";
import { EditorialSplit } from "@/components/sections/EditorialSplit";
import { EquipmentTeaser } from "@/components/sections/EquipmentTeaser";
import { GasEveryday } from "@/components/sections/GasEveryday";
import { Partners } from "@/components/sections/Partners";
import { Hero } from "@/components/sections/Hero";
import { Sectors } from "@/components/sections/Sectors";
import { SolarOffer } from "@/components/sections/SolarOffer";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { activities, sectors } from "@/content/activities";
import {
  aboutSection,
  activitiesSection,
  ctaSection,
  engagementSection,
  hero,
  sectorsSection,
} from "@/content/home";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero {...hero} />

      <ActivitiesGrid
        id={activitiesSection.id}
        eyebrow={activitiesSection.eyebrow}
        title={activitiesSection.title}
        activities={activities}
      />

      <GasEveryday />

      <EquipmentTeaser />

      <SolarOffer />

      <EditorialSplit
        id={engagementSection.id}
        labelledBy={`${engagementSection.id}-title`}
        image={gasStorage}
        imageAlt={engagementSection.image.alt}
        imagePosition="left"
        aspectClassName="aspect-[16/10] sm:aspect-[2/1] lg:aspect-[2.1/1]"
        objectPositionClassName="object-[62%_50%]"
      >
        <SectionEyebrow>{engagementSection.eyebrow}</SectionEyebrow>
        <h2 id={`${engagementSection.id}-title`} className="type-h2 mt-6 max-w-[16ch]">
          {engagementSection.title}
        </h2>
        <p className="type-lead mt-6 max-w-[30rem]">{engagementSection.description}</p>
      </EditorialSplit>

      <Partners />

      <Sectors
        id={sectorsSection.id}
        eyebrow={sectorsSection.eyebrow}
        title={sectorsSection.title}
        sectors={sectors}
      />

      <About {...aboutSection} />

      <AskMekou />

      <CTASection {...ctaSection} />
    </>
  );
}
