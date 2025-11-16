import HeroSection from "@/components/HeroSection";
import SkillsSection from "@/components/SkillsSection";
import AboutSection from "@/components/AboutSection";
import EducationSection from "@/components/EducationSection";
import ProjectsCentre from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Skip link for keyboard users */}
      <a href="#home" className="skip-link">Skip to content</a>
  <HeroSection />
  <SkillsSection />
  <ProjectsCentre />
  <AboutSection />
  <EducationSection />
  <ContactSection />
  
  {/* Footer */}
  <div className="text-center">
    <p className="text-gray-400 text-sm">Crafted by Abi</p>
  </div>
    </div>
  );
};

export default Index;
