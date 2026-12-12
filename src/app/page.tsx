import { AboutSection } from "@/components/AboutSection";
import { AskAiSection } from "@/components/AskAiSection";
import { CriteriaSection } from "@/components/CriteriaSection";
import { FaqSection } from "@/components/FaqSection";
import { FooterSection } from "@/components/FooterSection";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { MemoriesSection } from "@/components/MemoriesSection";
import { OcSection } from "@/components/OcSection";
import { PartnersSection } from "@/components/PartnersSection";
import { Preloader } from "@/components/Preloader";
import { RegistrationSection } from "@/components/RegistrationSection";
import { RewardsSection } from "@/components/RewardsSection";
import { ScrollToTop } from "@/components/ScrollToTop";
import { SiteMediaProvider } from "@/components/SiteMediaProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { TeamSessionProvider } from "@/components/TeamSessionProvider";
import { TimelineSection } from "@/components/TimelineSection";
import { VelocityMarqueeSection } from "@/components/VelocityMarqueeSection";
import { loadPreloadedSiteMedia } from "@/lib/media";

export default async function Home() {
  const preloaded = await loadPreloadedSiteMedia();

  return (
    <SiteMediaProvider preloaded={preloaded}>
      <TeamSessionProvider>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Preloader />
        <SmoothScroll />
        <Header />
        <main id="main-content" tabIndex={-1} className="outline-none">
          <HeroSection />
          <AboutSection />
          <CriteriaSection />
          <RegistrationSection />
          <TimelineSection />
          <RewardsSection />
          <VelocityMarqueeSection />
          <MemoriesSection />
          <OcSection />
          <PartnersSection />
          <FaqSection />
          <AskAiSection />
        </main>
        <FooterSection />
        <ScrollToTop />
      </TeamSessionProvider>
    </SiteMediaProvider>
  );
}
