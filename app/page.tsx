import Image from "next/image";
import HeroSection from "./Hero";
import AboutSection from "./About";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <AboutSection />
    </div>
  );
}
