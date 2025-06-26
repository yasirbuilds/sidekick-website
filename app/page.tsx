import { HeroSection } from "@/components/sections/HeroSection";
import TradingPathSection from "@/components/sections/TradingPathSection";
import { FeatureListSection } from "@/components/sections/FeatureListSection";
import { CompanySection } from "@/components/sections/CompanySection";
import BeginnerSection from "@/components/sections/BeginnerSection";
import { AIEngineSection } from "@/components/sections/AIEngineSection";
import { CTASection } from "@/components/sections/CTASection";
import { BlockchainSection } from "@/components/sections/BlockchainSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <TradingPathSection />
      <FeatureListSection />
      <BeginnerSection />
      <CompanySection />
      <AIEngineSection />
      <CTASection />
      <BlockchainSection />
    </div>
  );
}
