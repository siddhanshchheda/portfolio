import { AboutAndSayHiSection } from "@/components/AboutAndSayHiSection";
import { DeskThemeProvider } from "@/components/DeskThemeContext";
import { FooterSection } from "@/components/FooterSection";
import { HeroSection } from "@/components/HeroSection";
import { LearningAndFunSection } from "@/components/LearningAndFunSection";
import { Navbar } from "@/components/Navbar";
import { PortfolioMotionShell } from "@/components/PortfolioMotionShell";
import { WorkSection } from "@/components/WorkSection";

export default function Home() {
  return (
    <PortfolioMotionShell>
      <DeskThemeProvider>
        <Navbar />
        <main>
          <HeroSection />
          <WorkSection />
          <LearningAndFunSection />
          <AboutAndSayHiSection />
        </main>
        <FooterSection />
      </DeskThemeProvider>
    </PortfolioMotionShell>
  );
}
