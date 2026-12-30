import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutSection } from "@/components/AboutSection";
import { AskAiSection } from "@/components/AskAiSection";
import { CountryDomSync } from "@/components/CountryDomSync";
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
import { SiteConfigProvider } from "@/components/SiteConfigProvider";
import { SiteMediaProvider } from "@/components/SiteMediaProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { TeamSessionProvider } from "@/components/TeamSessionProvider";
import { TimelineSection } from "@/components/TimelineSection";
import { VelocityMarqueeSection } from "@/components/VelocityMarqueeSection";
import { getSiteConfig } from "@/data/countries";
import { COUNTRIES, isCountryCode } from "@/lib/country";
import { loadPreloadedSiteMedia } from "@/lib/media";

interface CountryPageProps {
  params: Promise<{ country: string }>;
}

export function generateStaticParams() {
  return COUNTRIES.map((country) => ({ country }));
}

export async function generateMetadata({
  params,
}: CountryPageProps): Promise<Metadata> {
  const { country } = await params;
  if (!isCountryCode(country)) {
    return {};
  }
  const config = getSiteConfig(country);

  return {
    title: config.meta.title,
    description: config.meta.description,
    keywords: [...config.meta.keywords],
    alternates: {
      canonical: config.basePath,
    },
    openGraph: {
      title: config.meta.title,
      description: config.meta.description,
      siteName: config.meta.siteName,
      url: config.basePath,
      type: "website",
      images: [
        {
          url: config.logos.plymhack,
          width: 572,
          height: 837,
          alt: config.meta.siteName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: config.meta.title,
      description: config.meta.description,
      images: [config.logos.plymhack],
    },
  };
}

export default async function CountryHomePage({ params }: CountryPageProps) {
  const { country } = await params;
  if (!isCountryCode(country)) {
    notFound();
  }

  const config = getSiteConfig(country);
  const preloaded = await loadPreloadedSiteMedia(country);

  return (
    <div
      data-country={country}
      data-theme-mode={config.themeMode}
      className="country-root min-h-dvh bg-brand-black text-brand-paper"
    >
      <CountryDomSync country={country} themeMode={config.themeMode} />
      {config.themeMode === "comic" ? (
        <div aria-hidden="true" className="site-grain" />
      ) : null}
      <SiteConfigProvider config={config}>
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
              {config.showContact ? <OcSection /> : null}
              <PartnersSection />
              <FaqSection />
              <AskAiSection />
            </main>
            <FooterSection />
            <ScrollToTop />
          </TeamSessionProvider>
        </SiteMediaProvider>
      </SiteConfigProvider>
    </div>
  );
}
