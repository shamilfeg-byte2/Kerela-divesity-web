import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { IntroductionSection } from "@/components/IntroductionSection";
import { AnimalsSection } from "@/components/AnimalsSection";
import { BirdsSection } from "@/components/BirdsSection";
import { ForestsSection } from "@/components/ForestsSection";
import { FloraSection } from "@/components/FloraSection";
import { RiversSection } from "@/components/RiversSection";
import { ConservationSection } from "@/components/ConservationSection";
import { GallerySection } from "@/components/GallerySection";
import { ConclusionSection } from "@/components/ConclusionSection";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <IntroductionSection />
      <AnimalsSection />
      <BirdsSection />
      <ForestsSection />
      <FloraSection />
      <RiversSection />
      <ConservationSection />
      <GallerySection />
      <ConclusionSection />
    </main>
  );
};

export default Index;
