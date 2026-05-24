import type { CaseStudy } from "@prisma/client";

import { CaseStudyCard } from "@/components/CaseStudyCard";

interface CaseStudyGridProps {
  caseStudies: Pick<CaseStudy, "id" | "title" | "slug" | "featuredImageUrl">[];
}

export function CaseStudyGrid({ caseStudies }: CaseStudyGridProps) {
  if (caseStudies.length === 0) {
    return (
      <p className="mt-[34px] rounded-[22px] bg-[#f7fbf7] px-[22px] py-[18px] text-center font-body text-[15px] font-[700] text-[#42575a]">
        No case studies have been added yet.
      </p>
    );
  }

  return (
    <div className="mt-[48px] grid grid-cols-1 gap-[24px] md:grid-cols-2 xl:grid-cols-3">
      {caseStudies.map((caseStudy) => (
        <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} />
      ))}
    </div>
  );
}
