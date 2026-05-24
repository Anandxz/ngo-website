import { BoardMemberCard } from "@/components/BoardMemberCard";
import { InnerPageLayout } from "@/components/InnerPageLayout";
import { aboutSidebarItems } from "@/data/aboutSidebar";
import { getActiveBoardMembers } from "@/lib/boardMembers";

export const revalidate = 300;

export default async function BoardOfDirectorsPage() {
  const boardMembers = await getActiveBoardMembers();

  return (
    <InnerPageLayout
      bannerTitle="Empowering Communities, Transforming Lives"
      sidebarItems={aboutSidebarItems}
      activeSidebarItem="Board of Directors"
    >
      <section className="max-w-[930px]">
        <p className="font-body text-[12px] font-[800] uppercase tracking-[0.24em] text-[#b59a44]">
          Governance
        </p>
        <h2 className="mt-[10px] font-serifDisplay text-[36px] font-[800] leading-[1.05] tracking-[-0.02em] text-[#123f3d] md:text-[48px]">
          Board of Directors
        </h2>

        <div className="mt-[18px]">
          {boardMembers.length > 0 ? (
            boardMembers.map((member) => <BoardMemberCard key={member.id} member={member} />)
          ) : (
            <p className="mt-[28px] rounded-[22px] border border-dashed border-[#b9cac1] bg-[#fbf7ec] px-[20px] py-[28px] text-center font-body text-[15px] font-[700] text-[#40524d]">
              No board members have been added yet.
            </p>
          )}
        </div>
      </section>
    </InnerPageLayout>
  );
}
