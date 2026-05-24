import { AboutSidebar } from "@/components/AboutSidebar";
import { CaseStudyBanner } from "@/components/CaseStudyBanner";
import { CaseStudyGrid } from "@/components/CaseStudyGrid";
import { Footer } from "@/components/Footer";
import { HeaderNavbar } from "@/components/HeaderNavbar";
import { TopContactBar } from "@/components/TopContactBar";
import { aboutSidebarItems } from "@/data/aboutSidebar";
import { getActiveCaseStudies } from "@/lib/caseStudies";

export const revalidate = 300;

export default async function CaseStudiesPage() {
  const caseStudies = await getActiveCaseStudies();

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fbf7ec]">
      <TopContactBar />
      <HeaderNavbar />
      <CaseStudyBanner />
      <section className="bg-[#fbf7ec]">
        <div className="mx-auto flex max-w-6xl flex-col gap-[30px] px-[20px] py-[56px] lg:flex-row">
          <AboutSidebar items={aboutSidebarItems} activeItemLabel="" />
          <div className="min-h-[530px] flex-1 rounded-[34px] border border-[#e6dfce] bg-white px-[24px] pb-[84px] pt-[42px] shadow-[0_24px_70px_rgba(19,35,38,0.06)] lg:px-[58px]">
            <h1 className="text-center font-serifDisplay text-[38px] font-[800] leading-none tracking-[-0.02em] text-[#123f3d] md:text-[50px]">
              Case Study
            </h1>
            <CaseStudyGrid caseStudies={caseStudies} />
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
