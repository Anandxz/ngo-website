import { Footer } from "@/components/Footer";
import { HeaderNavbar } from "@/components/HeaderNavbar";
import { HomeIntroSection } from "@/components/HomeIntroSection";
import { HeroSlider } from "@/components/HeroSlider";
import { OurReachSection } from "@/components/OurReachSection";
import { ProgrammaticOverviewSection } from "@/components/ProgrammaticOverviewSection";
import { ThematicFocusSection } from "@/components/ThematicFocusSection";
import { TopContactBar } from "@/components/TopContactBar";
import { getActiveHomepageHeroSlides, getActiveHomepageMediaMap } from "@/lib/homepageMedia";

export const revalidate = 300;

export default async function HomePage() {
  const [homepageHeroSlides, homepageMedia] = await Promise.all([
    getActiveHomepageHeroSlides(),
    getActiveHomepageMediaMap()
  ]);
  const heroSlides = homepageHeroSlides.map((slide) => ({
    id: slide.record.slot,
    title: slide.record.title,
    imageSrc: slide.imageSrc,
    imageAlt: slide.record.altText,
    fallbackSrc: slide.fallbackSlide.imageSrc
  }));

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fbf7ec]">
      <TopContactBar />
      <HeaderNavbar />
      <HeroSlider slides={heroSlides} />
      <HomeIntroSection />
      <ThematicFocusSection
        backgroundImageSrc={homepageMedia["thematic-background"]}
        visionIconSrc={homepageMedia["vision-icon"]}
        missionIconSrc={homepageMedia["mission-icon"]}
        valuesIconSrc={homepageMedia["values-icon"]}
      />
      <ProgrammaticOverviewSection
        fundingSourcesChartSrc={homepageMedia["funding-sources-chart"]}
        programSpectrumChartSrc={homepageMedia["program-spectrum-chart"]}
      />
      <OurReachSection
        backgroundImageSrc={homepageMedia["our-reach-background"]}
        biharMapSrc={homepageMedia["bihar-map"]}
        jharkhandMapSrc={homepageMedia["jharkhand-map"]}
      />
      <Footer
        accreditationLogoSrcs={{
          guidestar: homepageMedia["accreditation-guidestar"],
          credibility: homepageMedia["accreditation-credibility"],
          darpan: homepageMedia["accreditation-darpan"]
        }}
      />
    </main>
  );
}
