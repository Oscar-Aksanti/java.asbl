import { Hero } from "@/components/sections/hero";
import { MissionSection } from "@/components/sections/mission-section";
import { ProgramsGrid } from "@/components/sections/programs-grid";
import { ValuesGrid } from "@/components/sections/values-grid";
import { NewsGrid } from "@/components/sections/news-grid";
import { PartnersMarquee } from "@/components/sections/partners-marquee";
import { DonCta } from "@/components/sections/don-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <MissionSection />
      <ProgramsGrid />
      <ValuesGrid />
      <NewsGrid />
      <PartnersMarquee />
      <DonCta />
    </>
  );
}
