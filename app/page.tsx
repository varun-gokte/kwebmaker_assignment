import HeroSection from "./Hero";
import AboutSection from "./About";
import FeaturesSection from "./Features";
import ProgramsSection from "./Programs";
import FacilitiesSection from "./FacilitiesSection";
import ProfessionalsSection from "./ProfessionalsSection";
import FooterSection from "./BottomSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <FeaturesSection />   
      <ProgramsSection />
      <ProfessionalsSection />
      <FacilitiesSection />
      <FooterSection />
    </div>
  );
}
