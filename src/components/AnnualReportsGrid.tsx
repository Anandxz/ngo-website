import type { AnnualReport } from "@prisma/client";

import { AnnualReportCard } from "@/components/AnnualReportCard";

interface AnnualReportsGridProps {
  reports: Pick<AnnualReport, "id" | "title" | "yearLabel" | "pdfUrl" | "coverImageUrl">[];
}

export function AnnualReportsGrid({ reports }: AnnualReportsGridProps) {
  if (reports.length === 0) {
    return (
      <p className="mt-[40px] rounded-[22px] bg-[#f7fbf7] px-[22px] py-[18px] text-center font-body text-[15px] font-[700] text-[#42575a]">
        No annual reports have been uploaded yet.
      </p>
    );
  }

  return (
    <div className="mt-[48px] grid grid-cols-1 gap-[26px] md:grid-cols-2 xl:grid-cols-3">
      {reports.map((report) => (
        <AnnualReportCard key={report.id} report={report} />
      ))}
    </div>
  );
}
