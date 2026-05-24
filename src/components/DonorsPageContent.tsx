import { DonorCategoryList } from "@/components/DonorCategoryList";
import { StakeholdersSidebar } from "@/components/StakeholdersSidebar";
import { groupDonorsByCategory } from "@/lib/donors";

interface DonorsPageContentProps {
  donors: Parameters<typeof groupDonorsByCategory>[0];
}

export function DonorsPageContent({ donors }: DonorsPageContentProps) {
  const groupedDonors = groupDonorsByCategory(donors);
  const leftColumn = groupedDonors.filter((group) => group.category === "UN Agency" || group.category === "Foreign Donors");
  const rightColumn = groupedDonors.filter((group) => group.category === "CSR Corporate Donors" || group.category === "National Donors");

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-[30px] px-[20px] py-[56px] lg:flex-row">
      <StakeholdersSidebar activeItemLabel="Donors" />
      <div className="flex-1 rounded-[34px] border border-[#e6dfce] bg-white px-[22px] pb-[70px] pt-[42px] shadow-[0_24px_70px_rgba(19,35,38,0.06)] lg:px-[44px]">
        <h2 className="text-center font-serifDisplay text-[38px] font-[800] leading-none tracking-[-0.02em] text-[#123f3d] md:text-[50px]">
          Donors
        </h2>

        {donors.length > 0 ? (
          <div className="mt-[48px] grid grid-cols-1 gap-[48px] lg:grid-cols-2 lg:gap-[88px]">
            <div className="space-y-[34px]">
              {leftColumn.map((group) => (
                <DonorCategoryList key={group.category} title={group.category} donors={group.donors} />
              ))}
            </div>
            <div className="space-y-[34px]">
              {rightColumn.map((group) => (
                <DonorCategoryList key={group.category} title={group.category} donors={group.donors} />
              ))}
            </div>
          </div>
        ) : (
          <p className="mt-[48px] text-center font-serifDisplay text-[15px] font-[700] text-black">
            No donors have been added yet.
          </p>
        )}
      </div>
    </section>
  );
}
