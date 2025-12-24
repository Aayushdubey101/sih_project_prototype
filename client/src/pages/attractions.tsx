import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { AttractionsSection } from "@/components/attractions-section";
import { CultureSection } from "@/components/culture-section";
import { WildlifeSection } from "@/components/wildlife-section";
import { FestivalsSection } from "@/components/festivals-section";
import { CuisineSection } from "@/components/cuisine-section";

export default function Attractions() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-16">
        <AttractionsSection />
        <CultureSection />
        <WildlifeSection />
        <FestivalsSection />
        <CuisineSection />
      </div>
      <Footer />
    </div>
  );
}