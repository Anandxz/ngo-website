import { BeneficiariesBanner } from "@/components/BeneficiariesBanner";
import { BeneficiariesGrid } from "@/components/BeneficiariesGrid";
import { Footer } from "@/components/Footer";
import { HeaderNavbar } from "@/components/HeaderNavbar";
import { StakeholdersSidebar } from "@/components/StakeholdersSidebar";
import { TopContactBar } from "@/components/TopContactBar";

export default function BeneficiariesPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fbf7ec]">
      <TopContactBar />
      <HeaderNavbar />

      <BeneficiariesBanner />

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-[30px] px-[20px] py-[56px] lg:flex-row">
        <StakeholdersSidebar activeItemLabel="Beneficiaries" />
        <div className="flex-1 rounded-[34px] border border-[#e6dfce] bg-white px-[22px] pb-[64px] pt-[42px] shadow-[0_24px_70px_rgba(19,35,38,0.06)] lg:px-[36px]">
          <h2 className="text-center font-serifDisplay text-[38px] font-[800] leading-none tracking-[-0.02em] text-[#123f3d] md:text-[50px]">
            Beneficiaries
          </h2>
          <div className="mx-auto mt-[55px] max-w-[900px]">
            <BeneficiariesGrid />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
