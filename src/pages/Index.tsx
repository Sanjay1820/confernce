import { useRef } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import HighlightsSection from "@/components/HighlightsSection";
import SpeakersSection from "@/components/SpeakersSection";
import RegistrationFlow from "@/components/RegistrationFlow";
import Footer from "@/components/Footer";

const Index = () => {
  const registerRef = useRef<HTMLDivElement>(null);

  const scrollToRegister = () => {
    registerRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      <Navbar onRegister={scrollToRegister} />
      <HeroSection onRegister={scrollToRegister} />
      <AboutSection />
      <HighlightsSection />
      <SpeakersSection />
      <div ref={registerRef}>
        <RegistrationFlow />
      </div>
      <Footer />
    </div>
  );
};

export default Index;
