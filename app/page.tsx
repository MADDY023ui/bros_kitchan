import { IntroLoader } from "@/components/public/IntroLoader";
import { Navbar } from "@/components/public/Navbar";
import { HeroSection } from "@/components/public/HeroSection";
import { AboutSection } from "@/components/public/AboutSection";
import { MenuSection } from "@/components/public/MenuSection";
import { FounderSection } from "@/components/public/FounderSection";
import { ContactFooter } from "@/components/public/ContactFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <IntroLoader />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <FounderSection />
        <ContactFooter />
      </main>
    </div>
  );
}
