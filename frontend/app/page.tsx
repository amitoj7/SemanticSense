import { ArchitectureDiagram } from "@/components/marketing/architecture-diagram";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { Footer } from "@/components/marketing/footer";
import { IntelligenceOS } from "@/components/marketing/intelligence-os";
import { LandingHero } from "@/components/marketing/landing-hero";
import { ProductShowcase } from "@/components/marketing/product-showcase";
import { ResearchShowcase } from "@/components/marketing/research-showcase";

export default function Home() {
  return (
    <main>
      <LandingHero />
      <IntelligenceOS />
      <FeatureGrid />
      <ProductShowcase />
      <ArchitectureDiagram />
      <ResearchShowcase />
      <Footer />
    </main>
  );
}
