import { AboutSidebar } from "@/components/AboutSidebar";
import { Footer } from "@/components/Footer";
import { HeaderNavbar } from "@/components/HeaderNavbar";
import { OrganisationFinancialStatusContent } from "@/components/OrganisationFinancialStatusContent";
import { PageHero } from "@/components/PageHero";
import { TopContactBar } from "@/components/TopContactBar";
import { aboutSidebarItems } from "@/data/aboutSidebar";
import { getActiveOrganisationFinancialReports } from "@/lib/organisationFinancialReports";

export const revalidate = 300;

export default async function OrganisationFinancialStatusPage() {
  const reports = await getActiveOrganisationFinancialReports();

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fbf7ec]">
      <TopContactBar />
      <HeaderNavbar />
      <PageHero title="Financial Information" eyebrow="Reports" imageSrc="/images/financial-information-banner.jpg" />

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-[30px] px-[20px] py-[56px] lg:flex-row">
        <AboutSidebar items={aboutSidebarItems} activeItemLabel="" />
        <div className="flex-1 rounded-[34px] border border-[#e6dfce] bg-white px-[22px] pb-[70px] pt-[42px] shadow-[0_24px_70px_rgba(19,35,38,0.06)] lg:px-[44px]">
          <OrganisationFinancialStatusContent reports={reports} />
        </div>
      </section>

      <Footer />
    </main>
  );
}
