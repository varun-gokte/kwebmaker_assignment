import Image from "next/image";
import HeroSection from "./Hero";
import AboutSection from "./About";
import FeaturesSection from "./Features";
import ProgramsSection from "./Programs";
import FacilitiesSection from "./FacilitiesSection";
import ProfessionalsSection from "./ProfessionalsSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <FeaturesSection />   
      <ProgramsSection />
      <ProfessionalsSection />
      <FacilitiesSection />
    </div>
  );
}
