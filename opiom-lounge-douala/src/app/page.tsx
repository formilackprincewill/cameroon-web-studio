import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ExperienceHighlights } from "@/components/ExperienceHighlights";
import { OpiomExperience } from "@/components/OpiomExperience";
import { LookupSection } from "@/components/LookupSection";
import { InquirySection } from "@/components/InquirySection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#09090D] text-[#FAF9F6]">
      <Navbar />
      <main>
        <HeroSection />
        <ExperienceHighlights />
        <OpiomExperience />
        <LookupSection />
        <InquirySection />
      </main>
      <Footer />
    </div>
  );
}
