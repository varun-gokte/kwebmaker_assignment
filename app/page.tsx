import HeroSection from "./Hero";
import AboutSection from "./About";
import FeaturesSection from "./Features";
import ProgramsSection from "./Programs";
import FacilitiesSection from "./Facilities";
import ProfessionalsSection from "./Professionals";
import FooterSection from "./Footer";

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
