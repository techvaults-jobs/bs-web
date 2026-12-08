import { Hero } from "@/components/hero";
import { CtaBand, DivisionFeature, LeadershipSection, ProcessSection, ServicesShowcase } from "@/components/sections";
import { ValuesCarousel } from "@/components/values-carousel";
import { Toaster } from "@/components/ui/sonner";
import { divisions, site } from "@/lib/site";

/** Home — section order follows the Lycka "Trendy" Home 02 layout, adapted to the Group. */
export default function Home() {
  const [soul, south] = divisions;
  return (
    <>
      <Hero />
      <ServicesShowcase />
      <DivisionFeature division={soul} variant="soul" />
      <ProcessSection />
      <DivisionFeature division={south} variant="sand" />
      <CtaBand />
      <ValuesCarousel />
      <LeadershipSection founder={site.founder} />
      <Toaster />
    </>
  );
}
