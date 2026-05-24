import { Footer } from "@/components/Footer";
import { HeaderNavbar } from "@/components/HeaderNavbar";
import { PageHero } from "@/components/PageHero";
import { PartnerLogoCard } from "@/components/PartnerLogoCard";
import { StakeholdersSidebar } from "@/components/StakeholdersSidebar";
import { TopContactBar } from "@/components/TopContactBar";
import { getActivePartners, groupPartnersByCategory } from "@/lib/partners";

export const revalidate = 300;

export default async function StakeholdersPartnersPage() {
  const partners = await getActivePartners();
  const groupedPartners = groupPartnersByCategory(partners);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fbf7ec]">
      <TopContactBar />
      <HeaderNavbar />
      <PageHero title="Our Partners / Donors" eyebrow="Stakeholders" imageSrc="/images/partners-banner.jpg" />

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-[30px] px-[20px] py-[56px] lg:flex-row">
        <StakeholdersSidebar activeItemLabel="Our Partners" />
        <div className="flex-1 rounded-[34px] border border-[#e6dfce] bg-white px-[22px] pb-[70px] pt-[42px] shadow-[0_24px_70px_rgba(19,35,38,0.06)] lg:px-[44px]">
          <p className="font-body text-[12px] font-[800] uppercase tracking-[0.24em] text-[#b59a44]">
            Institutional support
          </p>
          <h2 className="mt-[10px] font-serifDisplay text-[36px] font-[800] leading-[1.05] tracking-[-0.02em] text-[#123f3d] md:text-[48px]">
            Our Partners / Donors
          </h2>

          <div className="mt-[42px]">
            {groupedPartners.map((group) =>
              group.partners.length > 0 ? (
                <section key={group.category} className="mb-[58px] last:mb-0">
                  <h3 className="font-serifDisplay text-[23px] font-[800] leading-none text-[#9a8f2a]">
                    {group.category}
                  </h3>
                  <div className="mt-[22px] grid grid-cols-1 gap-[18px] min-[420px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
                    {group.partners.map((partner) => (
                      <PartnerLogoCard key={partner.id} partner={partner} />
                    ))}
                  </div>
                </section>
              ) : null
            )}
            {partners.length === 0 ? (
              <p className="rounded-[22px] border border-dashed border-[#b9cac1] bg-[#fbf7ec] px-[20px] py-[28px] text-center font-body text-[15px] font-[700] text-[#40524d]">
                No partners have been added yet.
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
